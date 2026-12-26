package com.partydea.tv

import android.content.Context
import android.os.SystemClock
import android.util.Base64
import org.json.JSONObject
import java.io.ByteArrayOutputStream
import java.io.DataInputStream
import java.io.File
import java.io.InputStream
import java.io.OutputStream
import java.net.ServerSocket
import java.net.Socket
import java.net.URLDecoder
import java.security.MessageDigest
import java.util.concurrent.ConcurrentHashMap
import java.util.concurrent.Executors
import java.util.concurrent.atomic.AtomicInteger

/**
 * Embedded Zero-Dependency HTTP + RFC-6455 WebSocket Server for Android TV.
 * Serves the exact same web/ assets, /api/info, /api/storage, and /ws relay as server.py,
 * giving phones on local Wi-Fi <10ms latency with zero external servers!
 */
class PartyServer(
    private val context: Context,
    private val port: Int = 8080,
    private val appVersion: String = "1.0.0",
    private val appVersionCode: Int = 1
) {
    private val wsMagic = "258EAFA5-E914-47DA-95CA-C5AB0DC85B11"
    private val executor = Executors.newCachedThreadPool()
    private val storageFile = File(context.filesDir, "partydea_storage.json")
    private val storageLock = Any()

    private val tvClients = ConcurrentHashMap<String, WsClient>()
    private val mobileClients = ConcurrentHashMap<String, WsClient>()
    private val idCounter = AtomicInteger(1)

    @Volatile
    private var running = false
    private var serverSocket: ServerSocket? = null

    fun start() {
        if (running) return
        running = true
        executor.execute {
            try {
                val ss = ServerSocket(port)
                ss.reuseAddress = true
                serverSocket = ss
                while (running) {
                    val sock = try {
                        ss.accept()
                    } catch (_: Exception) {
                        break
                    }
                    sock.tcpNoDelay = true
                    executor.execute { handleSocket(sock) }
                }
            } catch (_: Exception) {
            }
        }
    }

    fun stop() {
        running = false
        try {
            serverSocket?.close()
        } catch (_: Exception) {
        }
        tvClients.values.forEach { it.close() }
        mobileClients.values.forEach { it.close() }
        tvClients.clear()
        mobileClients.clear()
    }

    private fun handleSocket(sock: Socket) {
        try {
            sock.soTimeout = 15000
            val input = sock.getInputStream()
            val output = sock.getOutputStream()

            val headerBytes = ByteArrayOutputStream()
            val buf = ByteArray(1)
            var matched = 0
            while (headerBytes.size() < 65536) {
                val r = input.read(buf)
                if (r <= 0) {
                    sock.close()
                    return
                }
                val b = buf[0]
                headerBytes.write(b.toInt())
                matched = when {
                    matched == 0 && b == '\r'.code.toByte() -> 1
                    matched == 1 && b == '\n'.code.toByte() -> 2
                    matched == 2 && b == '\r'.code.toByte() -> 3
                    matched == 3 && b == '\n'.code.toByte() -> 4
                    b == '\r'.code.toByte() -> 1
                    else -> 0
                }
                if (matched == 4) break
            }

            val rawHeader = headerBytes.toString("ISO-8859-1")
            val lines = rawHeader.split("\r\n")
            if (lines.isEmpty()) {
                sock.close()
                return
            }
            val firstParts = lines[0].split(" ")
            val method = firstParts.getOrNull(0)?.uppercase() ?: "GET"
            val rawPath = firstParts.getOrNull(1) ?: "/"
            val pathOnly = URLDecoder.decode(rawPath.substringBefore("?"), "UTF-8")

            val headers = HashMap<String, String>()
            for (i in 1 until lines.size) {
                val line = lines[i]
                val idx = line.indexOf(':')
                if (idx > 0) {
                    headers[line.substring(0, idx).trim().lowercase()] =
                        line.substring(idx + 1).trim()
                }
            }

            if (headers["upgrade"]?.equals("websocket", ignoreCase = true) == true && pathOnly == "/ws") {
                handleWebSocket(sock, input, output, headers)
                return
            }

            val contentLength = headers["content-length"]?.toIntOrNull() ?: 0
            val bodyBytes = if (contentLength > 0) {
                val data = ByteArray(contentLength)
                DataInputStream(input).readFully(data)
                data
            } else {
                ByteArray(0)
            }

            handleHttp(sock, output, method, pathOnly, bodyBytes, headers)
        } catch (_: Exception) {
            try {
                sock.close()
            } catch (_: Exception) {
            }
        }
    }

    private fun handleHttp(
        sock: Socket,
        out: OutputStream,
        method: String,
        path: String,
        body: ByteArray,
        headers: Map<String, String> = emptyMap()
    ) {
        try {
            if (method == "OPTIONS") {
                sendHttp(out, "204 No Content", "text/plain", ByteArray(0))
                return
            }

            if (path == "/api/info") {
                val lanIp = NetworkUtils.getLocalIpAddress()
                val cfg = readAssetConfig()
                val info = JSONObject().apply {
                    put("appName", cfg.optString("appName", "Partydea"))
                    put("version", appVersion)
                    put("versionCode", appVersionCode)
                    put("githubRepo", cfg.optString("githubRepo", "salbidea/Partydea"))
                    put("discordInvite", cfg.optString("discordInvite", "https://discord.gg/A4yjngb2B"))
                    put("suggestionsWebhook", cfg.optString("suggestionsWebhook", ""))
                    put("lanIp", lanIp)
                    put("port", port)
                    put("joinUrl", "http://$lanIp:$port/play")
                    put("platform", "android-tv")
                }
                sendHttp(out, "200 OK", "application/json; charset=utf-8", info.toString().toByteArray(Charsets.UTF_8))
                return
            }

            if (path == "/api/storage") {
                if (method == "GET") {
                    val data = readStorageText()
                    sendHttp(out, "200 OK", "application/json; charset=utf-8", data.toByteArray(Charsets.UTF_8))
                    return
                } else if (method == "POST") {
                    val saved = writeStorageText(String(body, Charsets.UTF_8))
                    sendHttp(out, "200 OK", "application/json; charset=utf-8", saved.toByteArray(Charsets.UTF_8))
                    return
                }
            }

            val rel = when (path) {
                "/", "/tv", "/tv/" -> "tv/index.html"
                "/play", "/play/", "/mobile", "/mobile/" -> "mobile/index.html"
                else -> path.trimStart('/')
            }

            if (rel.contains("..")) {
                sendHttp(out, "403 Forbidden", "text/plain", "Forbidden".toByteArray())
                return
            }

            val assetBytes = try {
                context.assets.open("web/$rel").use { it.readBytes() }
            } catch (_: Exception) {
                null
            }

            if (assetBytes == null) {
                sendHttp(out, "404 Not Found", "text/plain; charset=utf-8", "Not Found".toByteArray())
                return
            }

            val mime = guessMime(rel)
            val rangeHdr = headers["range"]
            if (rangeHdr != null && rangeHdr.startsWith("bytes=")) {
                val spec = rangeHdr.removePrefix("bytes=").substringBefore(",")
                val parts = spec.split("-")
                val total = assetBytes.size
                val start = parts.getOrNull(0)?.toIntOrNull()?.coerceIn(0, (total - 1).coerceAtLeast(0)) ?: 0
                val end = parts.getOrNull(1)?.toIntOrNull()?.coerceIn(start, (total - 1).coerceAtLeast(0)) ?: (total - 1)
                val slice = assetBytes.copyOfRange(start, end + 1)
                val header = buildString {
                    append("HTTP/1.1 206 Partial Content\r\n")
                    append("Content-Type: ").append(mime).append("\r\n")
                    append("Content-Length: ").append(slice.size).append("\r\n")
                    append("Content-Range: bytes ").append(start).append("-").append(end).append("/").append(total).append("\r\n")
                    append("Accept-Ranges: bytes\r\n")
                    append("Cache-Control: no-cache\r\n")
                    append("Access-Control-Allow-Origin: *\r\n")
                    append("Connection: close\r\n\r\n")
                }
                out.write(header.toByteArray(Charsets.UTF_8))
                if (slice.isNotEmpty()) out.write(slice)
                out.flush()
                return
            }

            sendHttp(out, "200 OK", mime, assetBytes)
        } finally {
            try {
                sock.close()
            } catch (_: Exception) {
            }
        }
    }

    private fun handleWebSocket(
        sock: Socket,
        input: InputStream,
        output: OutputStream,
        headers: Map<String, String>
    ) {
        val key = headers["sec-websocket-key"] ?: run {
            sock.close()
            return
        }
        val sha1 = MessageDigest.getInstance("SHA-1").digest((key + wsMagic).toByteArray(Charsets.UTF_8))
        val accept = Base64.encodeToString(sha1, Base64.NO_WRAP)
        val handshake = "HTTP/1.1 101 Switching Protocols\r\n" +
            "Upgrade: websocket\r\n" +
            "Connection: Upgrade\r\n" +
            "Sec-WebSocket-Accept: $accept\r\n\r\n"
        output.write(handshake.toByteArray(Charsets.UTF_8))
        output.flush()
        sock.soTimeout = 0

        val clientId = "c${idCounter.getAndIncrement()}"
        val client = WsClient(clientId, sock, output)
        val dis = DataInputStream(input)
        val fragBuf = ByteArrayOutputStream()
        var fragOpcode = -1

        try {
            while (client.alive) {
                val b1 = dis.readUnsignedByte()
                val b2 = dis.readUnsignedByte()
                val fin = (b1 and 0x80) != 0
                val opcode = b1 and 0x0F
                val masked = (b2 and 0x80) != 0
                var length = (b2 and 0x7F).toLong()
                if (length == 126L) {
                    length = dis.readUnsignedShort().toLong()
                } else if (length == 127L) {
                    length = dis.readLong()
                }
                val maskKey = if (masked) ByteArray(4).also { dis.readFully(it) } else null
                val payload = ByteArray(length.toInt()).also { if (length > 0) dis.readFully(it) }
                if (masked && maskKey != null) {
                    for (i in payload.indices) {
                        payload[i] = (payload[i].toInt() xor maskKey[i and 3].toInt()).toByte()
                    }
                }

                when (opcode) {
                    0x8 -> {
                        client.sendFrame(0x8, ByteArray(0))
                        break
                    }
                    0x9 -> {
                        client.sendFrame(0xA, payload)
                        continue
                    }
                    0xA -> continue
                }

                if (opcode != 0x0) {
                    fragOpcode = opcode
                    fragBuf.reset()
                }
                fragBuf.write(payload)

                if (fin && fragOpcode == 0x1) {
                    val text = fragBuf.toString("UTF-8")
                    fragBuf.reset()
                    fragOpcode = -1
                    try {
                        val json = JSONObject(text)
                        routeWsMessage(client, json)
                    } catch (_: Exception) {
                    }
                }
            }
        } catch (_: Exception) {
        } finally {
            client.alive = false
            unregister(client)
            client.close()
        }
    }

    private fun routeWsMessage(client: WsClient, msg: JSONObject) {
        val type = msg.optString("type")
        val nowMs = SystemClock.elapsedRealtime()

        if (type == "ping") {
            client.sendJson(JSONObject().apply {
                put("type", "pong")
                put("t", msg.opt("t"))
                put("serverTs", nowMs)
            })
            return
        }

        if (type == "hello") {
            val role = msg.optString("role", "mobile")
            client.role = role
            if (role == "tv") {
                tvClients[client.id] = client
            } else {
                mobileClients[client.id] = client
                // Mobiles ping every 3.5s; close silent/dropped sockets after 12s so player becomes offline
                client.setIdleTimeout(12000)
            }
            client.sendJson(JSONObject().apply {
                put("type", "welcome")
                put("clientId", client.id)
                put("role", role)
                put("serverTs", nowMs)
            })
            if (role == "mobile") {
                sendToTvs(JSONObject().apply {
                    put("type", "mobile_connected")
                    put("clientId", client.id)
                    if (!msg.isNull("token")) put("token", msg.optString("token"))
                    put("serverTs", nowMs)
                })
            } else if (role == "tv") {
                broadcastMobiles(JSONObject().apply {
                    put("type", "tv_ready")
                    put("serverTs", nowMs)
                })
            }
            return
        }

        if (client.role == "mobile") {
            msg.put("clientId", client.id)
            msg.put("serverTs", nowMs)
            val pid = msg.optString("playerId", "")
            if (pid.isNotEmpty()) client.playerId = pid
            sendToTvs(msg)
        } else if (client.role == "tv") {
            val targetId = msg.optString("toClientId", "")
            if (targetId.isNotEmpty()) {
                val mc = mobileClients[targetId]
                if (mc != null) {
                    if (type == "joined_ok" && msg.has("playerId")) {
                        mc.playerId = msg.optString("playerId")
                    }
                    mc.sendJson(msg)
                }
            } else {
                broadcastMobiles(msg)
            }
        }
    }

    private fun unregister(client: WsClient) {
        if (client.role == "tv") {
            tvClients.remove(client.id)
        } else if (client.role == "mobile") {
            val removed = mobileClients.remove(client.id)
            if (removed != null) {
                sendToTvs(JSONObject().apply {
                    put("type", "mobile_disconnected")
                    put("clientId", client.id)
                    if (client.playerId != null) put("playerId", client.playerId)
                    put("serverTs", SystemClock.elapsedRealtime())
                })
            }
        }
    }

    private fun sendToTvs(msg: JSONObject) {
        tvClients.values.forEach { it.sendJson(msg) }
    }

    private fun broadcastMobiles(msg: JSONObject) {
        mobileClients.values.forEach { it.sendJson(msg) }
    }

    private fun readAssetConfig(): JSONObject {
        return try {
            val text = context.assets.open("web/config.json").bufferedReader().use { it.readText() }
            JSONObject(text)
        } catch (_: Exception) {
            JSONObject()
        }
    }

    private fun readStorageText(): String = synchronized(storageLock) {
        if (storageFile.exists()) {
            try {
                return storageFile.readText(Charsets.UTF_8)
            } catch (_: Exception) {
            }
        }
        return """{"settings":{},"customContent":{"buzz":[],"impostor":[],"most_likely":[],"pinturillo":[],"drink":[]},"suggestions":[]}"""
    }

    private fun writeStorageText(newJson: String): String = synchronized(storageLock) {
        try {
            val existing = JSONObject(readStorageText())
            val incoming = JSONObject(newJson)
            val keys = incoming.keys()
            while (keys.hasNext()) {
                val k = keys.next()
                existing.put(k, incoming.get(k))
            }
            val text = existing.toString()
            storageFile.writeText(text, Charsets.UTF_8)
            text
        } catch (_: Exception) {
            readStorageText()
        }
    }

    private fun sendHttp(out: OutputStream, status: String, contentType: String, body: ByteArray) {
        val header = buildString {
            append("HTTP/1.1 ").append(status).append("\r\n")
            append("Content-Type: ").append(contentType).append("\r\n")
            append("Content-Length: ").append(body.size).append("\r\n")
            append("Accept-Ranges: bytes\r\n")
            append("Cache-Control: no-cache, no-store, must-revalidate\r\n")
            append("Access-Control-Allow-Origin: *\r\n")
            append("Access-Control-Allow-Methods: GET, POST, OPTIONS\r\n")
            append("Access-Control-Allow-Headers: Content-Type\r\n")
            append("Connection: close\r\n\r\n")
        }
        out.write(header.toByteArray(Charsets.UTF_8))
        if (body.isNotEmpty()) out.write(body)
        out.flush()
    }

    private fun guessMime(path: String): String = when {
        path.endsWith(".html") -> "text/html; charset=utf-8"
        path.endsWith(".css") -> "text/css; charset=utf-8"
        path.endsWith(".js") -> "application/javascript; charset=utf-8"
        path.endsWith(".json") -> "application/json; charset=utf-8"
        path.endsWith(".svg") -> "image/svg+xml"
        path.endsWith(".png") -> "image/png"
        path.endsWith(".jpg") || path.endsWith(".jpeg") -> "image/jpeg"
        path.endsWith(".mp3") -> "audio/mpeg"
        path.endsWith(".wav") -> "audio/wav"
        path.endsWith(".ogg") -> "audio/ogg"
        else -> "application/octet-stream"
    }

    private class WsClient(
        val id: String,
        private val sock: Socket,
        private val out: OutputStream
    ) {
        @Volatile
        var alive = true
        var role = "unknown"
        var playerId: String? = null
        private val lock = Any()

        fun sendJson(obj: JSONObject) {
            if (!alive) return
            val bytes = obj.toString().toByteArray(Charsets.UTF_8)
            sendFrame(0x1, bytes)
        }

        fun sendFrame(opcode: Int, payload: ByteArray) {
            if (!alive) return
            val header = ByteArrayOutputStream()
            header.write(0x80 or (opcode and 0x0F))
            val len = payload.size
            when {
                len < 126 -> header.write(len)
                len < 65536 -> {
                    header.write(126)
                    header.write((len shr 8) and 0xFF)
                    header.write(len and 0xFF)
                }
                else -> {
                    header.write(127)
                    val l = len.toLong()
                    for (shift in 56 downTo 0 step 8) {
                        header.write(((l shr shift) and 0xFF).toInt())
                    }
                }
            }
            synchronized(lock) {
                try {
                    out.write(header.toByteArray())
                    if (payload.isNotEmpty()) out.write(payload)
                    out.flush()
                } catch (_: Exception) {
                    alive = false
                }
            }
        }

        fun setIdleTimeout(ms: Int) {
            try {
                sock.soTimeout = ms
            } catch (_: Exception) {
            }
        }

        fun close() {
            alive = false
            try {
                sock.close()
            } catch (_: Exception) {
            }
        }
    }
}
