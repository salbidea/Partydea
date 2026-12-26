#!/usr/bin/env python3
"""
Partydea Local Dev & Party Server (Zero external dependencies, Python 3.8+)
Serves the Smart TV UI (/tv), Mobile Controller (/play), REST API (/api/*),
and ultra-low-latency RFC-6455 WebSocket hub (/ws) on a single port (default 8080).
"""

import base64
import hashlib
import json
import mimetypes
import os
import socket
import struct
import sys
import threading
import time
import urllib.parse
from pathlib import Path

ROOT_DIR = Path(__file__).resolve().parent
WEB_DIR = ROOT_DIR / "web"
DATA_DIR = ROOT_DIR / "data"
DATA_DIR.mkdir(exist_ok=True)
STORAGE_FILE = DATA_DIR / "partydea_storage.json"

WS_MAGIC = "258EAFA5-E914-47DA-95CA-C5AB0DC85B11"

# Ensure common MIME types exist on Windows
mimetypes.add_type("application/javascript", ".js")
mimetypes.add_type("text/css", ".css")
mimetypes.add_type("image/svg+xml", ".svg")
mimetypes.add_type("application/json", ".json")
mimetypes.add_type("audio/mpeg", ".mp3")
mimetypes.add_type("audio/wav", ".wav")
mimetypes.add_type("audio/ogg", ".ogg")


def get_lan_ip() -> str:
    """Detect best local Wi-Fi/LAN IPv4 address for mobile devices to connect."""
    try:
        s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
        s.settimeout(0.5)
        s.connect(("8.8.8.8", 80))
        ip = s.getsockname()[0]
        s.close()
        if ip and not ip.startswith("127."):
            return ip
    except Exception:
        pass
    try:
        hostname = socket.gethostname()
        for info in socket.getaddrinfo(hostname, None, socket.AF_INET):
            ip = info[4][0]
            if not ip.startswith("127.") and not ip.startswith("169.254."):
                return ip
    except Exception:
        pass
    return "127.0.0.1"


def read_config() -> dict:
    cfg_path = WEB_DIR / "config.json"
    try:
        return json.loads(cfg_path.read_text(encoding="utf-8"))
    except Exception:
        return {
            "appName": "Partydea",
            "version": "1.0.0",
            "versionCode": 1,
            "githubRepo": "salbidea/Partydea",
            "suggestionsWebhook": "",
            "port": 8080,
        }


class StorageManager:
    def __init__(self, path: Path):
        self.path = path
        self.lock = threading.Lock()
        self._data = self._load()

    def _load(self) -> dict:
        if self.path.exists():
            try:
                return json.loads(self.path.read_text(encoding="utf-8"))
            except Exception:
                pass
        return {
            "settings": {},
            "customContent": {
                "buzz": [],
                "impostor": [],
                "most_likely": [],
                "pinturillo": [],
                "drink": [],
            },
            "suggestions": [],
        }

    def get_all(self) -> dict:
        with self.lock:
            return json.loads(json.dumps(self._data))

    def save_all(self, new_data: dict) -> dict:
        with self.lock:
            if isinstance(new_data, dict):
                self._data.update(new_data)
                self.path.write_text(
                    json.dumps(self._data, ensure_ascii=False, indent=2),
                    encoding="utf-8",
                )
            return json.loads(json.dumps(self._data))


class WSClient:
    def __init__(self, sock: socket.socket, addr, client_id: str):
        self.sock = sock
        self.addr = addr
        self.id = client_id
        self.role = "unknown"  # "tv" or "mobile"
        self.player_id = None
        self.send_lock = threading.Lock()
        self.alive = True

    def send_json(self, obj: dict):
        if not self.alive:
            return
        try:
            payload = json.dumps(obj, ensure_ascii=False, separators=(",", ":")).encode("utf-8")
            self.send_frame(0x1, payload)
        except Exception:
            self.alive = False

    def send_frame(self, opcode: int, payload: bytes):
        if not self.alive:
            return
        header = bytearray()
        header.append(0x80 | (opcode & 0x0F))
        length = len(payload)
        if length < 126:
            header.append(length)
        elif length < 65536:
            header.append(126)
            header.extend(struct.pack("!H", length))
        else:
            header.append(127)
            header.extend(struct.pack("!Q", length))
        with self.send_lock:
            try:
                self.sock.sendall(bytes(header) + payload)
            except Exception:
                self.alive = False


class PartyHub:
    """Thread-safe WebSocket router connecting TV host and mobile controllers."""

    def __init__(self):
        self.lock = threading.Lock()
        self.tv_clients: dict[str, WSClient] = {}
        self.mobile_clients: dict[str, WSClient] = {}
        self.next_id = 1

    def new_client_id(self) -> str:
        with self.lock:
            cid = f"c{self.next_id}"
            self.next_id += 1
            return cid

    def register(self, client: WSClient, role: str):
        with self.lock:
            client.role = role
            if role == "tv":
                self.tv_clients[client.id] = client
            else:
                self.mobile_clients[client.id] = client

    def unregister(self, client: WSClient):
        notify_tv = False
        cid = client.id
        pid = client.player_id
        with self.lock:
            if client.role == "tv":
                self.tv_clients.pop(cid, None)
            elif client.role == "mobile":
                if cid in self.mobile_clients:
                    self.mobile_clients.pop(cid, None)
                    notify_tv = True
        if notify_tv:
            self.send_to_tvs({
                "type": "mobile_disconnected",
                "clientId": cid,
                "playerId": pid,
                "serverTs": int(time.monotonic() * 1000),
            })

    def send_to_tvs(self, msg: dict):
        with self.lock:
            targets = list(self.tv_clients.values())
        for c in targets:
            c.send_json(msg)

    def send_to_mobile(self, client_id: str, msg: dict):
        with self.lock:
            target = self.mobile_clients.get(client_id)
        if target:
            target.send_json(msg)

    def broadcast_mobiles(self, msg: dict):
        with self.lock:
            targets = list(self.mobile_clients.values())
        for c in targets:
            c.send_json(msg)

    def handle_message(self, client: WSClient, msg: dict):
        mtype = msg.get("type")
        now_ms = int(time.monotonic() * 1000)

        if mtype == "ping":
            client.send_json({"type": "pong", "t": msg.get("t"), "serverTs": now_ms})
            return

        if mtype == "hello":
            role = msg.get("role", "mobile")
            self.register(client, role)
            if role == "mobile":
                try:
                    # Mobiles send a ping every 3.5s; detect dropped/sleep sockets within 12s so offline slots appear!
                    client.sock.settimeout(12.0)
                except Exception:
                    pass
            client.send_json({
                "type": "welcome",
                "clientId": client.id,
                "role": role,
                "serverTs": now_ms,
            })
            if role == "mobile":
                self.send_to_tvs({
                    "type": "mobile_connected",
                    "clientId": client.id,
                    "token": msg.get("token"),
                    "serverTs": now_ms,
                })
            elif role == "tv":
                # Tell any already-connected mobiles that TV is ready so they can re-sync
                self.broadcast_mobiles({"type": "tv_ready", "serverTs": now_ms})
            return

        if client.role == "mobile":
            # Stamp server monotonic ms for fair ultra-fast Buzz / speed races
            msg["clientId"] = client.id
            msg["serverTs"] = now_ms
            if msg.get("playerId"):
                client.player_id = msg.get("playerId")
            self.send_to_tvs(msg)
        elif client.role == "tv":
            target_cid = msg.get("toClientId")
            if target_cid:
                if mtype == "joined_ok" and msg.get("playerId"):
                    with self.lock:
                        mc = self.mobile_clients.get(target_cid)
                        if mc:
                            mc.player_id = msg.get("playerId")
                self.send_to_mobile(target_cid, msg)
            else:
                self.broadcast_mobiles(msg)


def recv_exact(sock: socket.socket, n: int) -> bytes:
    buf = bytearray()
    while len(buf) < n:
        chunk = sock.recv(n - len(buf))
        if not chunk:
            raise ConnectionError("EOF")
        buf.extend(chunk)
    return bytes(buf)


def read_ws_frame(sock: socket.socket):
    """Read one RFC-6455 WebSocket frame. Returns (fin, opcode, payload_bytes)."""
    b1, b2 = recv_exact(sock, 2)
    fin = (b1 & 0x80) != 0
    opcode = b1 & 0x0F
    masked = (b2 & 0x80) != 0
    length = b2 & 0x7F
    if length == 126:
        length = struct.unpack("!H", recv_exact(sock, 2))[0]
    elif length == 127:
        length = struct.unpack("!Q", recv_exact(sock, 8))[0]
    mask_key = recv_exact(sock, 4) if masked else None
    payload = recv_exact(sock, length) if length > 0 else b""
    if masked and mask_key:
        payload = bytes(b ^ mask_key[i & 3] for i, b in enumerate(payload))
    return fin, opcode, payload


def send_http_response(sock: socket.socket, status: str, content_type: str, body: bytes, extra_headers=None):
    headers = [
        f"HTTP/1.1 {status}",
        f"Content-Type: {content_type}",
        f"Content-Length: {len(body)}",
        "Cache-Control: no-cache, no-store, must-revalidate",
        "Access-Control-Allow-Origin: *",
        "Access-Control-Allow-Methods: GET, POST, OPTIONS",
        "Access-Control-Allow-Headers: Content-Type",
        "Connection: close",
    ]
    if extra_headers:
        headers.extend(extra_headers)
    head = ("\r\n".join(headers) + "\r\n\r\n").encode("utf-8")
    sock.sendall(head + body)


class PartyHTTPWSServer:
    def __init__(self, host: str, port: int):
        self.host = host
        self.port = port
        self.hub = PartyHub()
        self.storage = StorageManager(STORAGE_FILE)
        self.config = read_config()
        self.running = False
        self.server_sock = None

    def start(self):
        self.server_sock = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
        self.server_sock.setsockopt(socket.SOL_SOCKET, socket.SO_REUSEADDR, 1)
        self.server_sock.bind((self.host, self.port))
        self.server_sock.listen(64)
        self.running = True

        lan_ip = get_lan_ip()
        print("======================================================")
        print(f"  PARTYDEA SERVER v{self.config.get('version', '1.0.0')}")
        print("======================================================")
        print(f"  Smart TV UI:       http://localhost:{self.port}/tv/")
        print(f"  Smart TV (LAN):    http://{lan_ip}:{self.port}/tv/")
        print(f"  Mobile Controller: http://{lan_ip}:{self.port}/play")
        print("======================================================")
        print("  Abre la URL de Smart TV en Chrome (F11 pantalla completa)")
        print("  Controles PC: Flechas = D-Pad, Enter = OK (mantener >2s = QR), Esc = Atras")
        print("  Pulsa Ctrl+C para detener el servidor.")
        sys.stdout.flush()

        try:
            while self.running:
                try:
                    client_sock, addr = self.server_sock.accept()
                    client_sock.setsockopt(socket.IPPROTO_TCP, socket.TCP_NODELAY, 1)
                    t = threading.Thread(
                        target=self.handle_connection,
                        args=(client_sock, addr),
                        daemon=True,
                    )
                    t.start()
                except OSError:
                    break
        except KeyboardInterrupt:
            pass
        finally:
            self.stop()

    def stop(self):
        self.running = False
        if self.server_sock:
            try:
                self.server_sock.close()
            except Exception:
                pass

    def handle_connection(self, sock: socket.socket, addr):
        try:
            sock.settimeout(15.0)
            raw = bytearray()
            while b"\r\n\r\n" not in raw:
                chunk = sock.recv(4096)
                if not chunk:
                    sock.close()
                    return
                raw.extend(chunk)
                if len(raw) > 65536:
                    sock.close()
                    return

            header_end = raw.index(b"\r\n\r\n")
            header_bytes = bytes(raw[:header_end])
            leftover = bytes(raw[header_end + 4 :])

            lines = header_bytes.decode("iso-8859-1", errors="replace").split("\r\n")
            if not lines or " " not in lines[0]:
                sock.close()
                return
            parts = lines[0].split(" ")
            method = parts[0].upper()
            raw_path = parts[1] if len(parts) > 1 else "/"

            headers = {}
            for line in lines[1:]:
                if ":" in line:
                    k, v = line.split(":", 1)
                    headers[k.strip().lower()] = v.strip()

            parsed = urllib.parse.urlsplit(raw_path)
            path = urllib.parse.unquote(parsed.path)

            # WebSocket upgrade check
            if headers.get("upgrade", "").lower() == "websocket" and path == "/ws":
                self.handle_websocket(sock, addr, headers)
                return

            # Read HTTP request body if Content-Length present
            content_length = int(headers.get("content-length", "0") or "0")
            body = bytearray(leftover)
            while len(body) < content_length:
                chunk = sock.recv(min(8192, content_length - len(body)))
                if not chunk:
                    break
                body.extend(chunk)

            self.handle_http(sock, method, path, bytes(body))
        except Exception:
            try:
                sock.close()
            except Exception:
                pass

    def handle_websocket(self, sock: socket.socket, addr, headers: dict):
        ws_key = headers.get("sec-websocket-key", "")
        if not ws_key:
            sock.close()
            return
        accept = base64.b64encode(
            hashlib.sha1((ws_key + WS_MAGIC).encode("utf-8")).digest()
        ).decode("ascii")
        handshake = (
            "HTTP/1.1 101 Switching Protocols\r\n"
            "Upgrade: websocket\r\n"
            "Connection: Upgrade\r\n"
            f"Sec-WebSocket-Accept: {accept}\r\n\r\n"
        ).encode("utf-8")
        sock.sendall(handshake)
        sock.settimeout(None)

        client = WSClient(sock, addr, self.hub.new_client_id())
        frag_buf = bytearray()
        frag_opcode = None

        try:
            while client.alive:
                fin, opcode, payload = read_ws_frame(sock)
                if opcode == 0x8:  # Close
                    client.send_frame(0x8, b"")
                    break
                elif opcode == 0x9:  # Ping
                    client.send_frame(0xA, payload)
                    continue
                elif opcode == 0xA:  # Pong
                    continue

                if opcode != 0x0:
                    frag_opcode = opcode
                    frag_buf = bytearray(payload)
                else:
                    frag_buf.extend(payload)

                if fin and frag_opcode == 0x1:
                    text = frag_buf.decode("utf-8", errors="replace")
                    frag_buf.clear()
                    frag_opcode = None
                    try:
                        msg = json.loads(text)
                        if isinstance(msg, dict):
                            self.hub.handle_message(client, msg)
                    except json.JSONDecodeError:
                        pass
        except Exception:
            pass
        finally:
            client.alive = False
            self.hub.unregister(client)
            try:
                sock.close()
            except Exception:
                pass

    def handle_http(self, sock: socket.socket, method: str, path: str, body: bytes):
        try:
            if method == "OPTIONS":
                send_http_response(sock, "204 No Content", "text/plain", b"")
                return

            if path == "/api/info":
                lan_ip = get_lan_ip()
                cfg = read_config()
                info = {
                    "appName": cfg.get("appName", "Partydea"),
                    "version": cfg.get("version", "1.0.0"),
                    "versionCode": cfg.get("versionCode", 1),
                    "githubRepo": cfg.get("githubRepo", "salbidea/Partydea"),
                    "discordInvite": cfg.get("discordInvite", "https://discord.gg/A4yjngb2B"),
                    "suggestionsWebhook": cfg.get("suggestionsWebhook", ""),
                    "lanIp": lan_ip,
                    "port": self.port,
                    "joinUrl": f"http://{lan_ip}:{self.port}/play",
                    "platform": "desktop",
                }
                send_http_response(
                    sock,
                    "200 OK",
                    "application/json; charset=utf-8",
                    json.dumps(info, ensure_ascii=False).encode("utf-8"),
                )
                return

            if path == "/api/storage":
                if method == "GET":
                    data = self.storage.get_all()
                    send_http_response(
                        sock,
                        "200 OK",
                        "application/json; charset=utf-8",
                        json.dumps(data, ensure_ascii=False).encode("utf-8"),
                    )
                    return
                elif method == "POST":
                    try:
                        payload = json.loads(body.decode("utf-8"))
                    except Exception:
                        send_http_response(sock, "400 Bad Request", "application/json", b'{"error":"invalid_json"}')
                        return
                    saved = self.storage.save_all(payload)
                    send_http_response(
                        sock,
                        "200 OK",
                        "application/json; charset=utf-8",
                        json.dumps(saved, ensure_ascii=False).encode("utf-8"),
                    )
                    return

            # Route mapping
            if path in ("/", "/tv", "/tv/"):
                rel = "tv/index.html"
            elif path in ("/play", "/play/", "/mobile", "/mobile/"):
                rel = "mobile/index.html"
            else:
                rel = path.lstrip("/")

            target = (WEB_DIR / rel).resolve()
            if not str(target).startswith(str(WEB_DIR.resolve())) or not target.is_file():
                send_http_response(sock, "404 Not Found", "text/plain; charset=utf-8", b"Not Found")
                return

            mime, _ = mimetypes.guess_type(str(target))
            if not mime:
                mime = "application/octet-stream"
            if mime.startswith("text/") or mime in ("application/javascript", "application/json"):
                mime += "; charset=utf-8"

            data = target.read_bytes()
            send_http_response(sock, "200 OK", mime, data)
        finally:
            try:
                sock.close()
            except Exception:
                pass


if __name__ == "__main__":
    cfg = read_config()
    port = int(os.environ.get("PARTYDEA_PORT", cfg.get("port", 8080)))
    server = PartyHTTPWSServer("0.0.0.0", port)
    server.start()
