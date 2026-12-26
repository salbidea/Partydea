package com.partydea.tv

import android.app.Activity
import android.content.Intent
import android.net.Uri
import android.os.Build
import android.provider.Settings
import androidx.core.content.FileProvider
import java.io.File
import java.io.FileOutputStream
import java.net.HttpURLConnection
import java.net.URL
import java.util.concurrent.Executors

/**
 * Downloads the latest APK from GitHub Releases and triggers Android TV's package installer cleanly on first click.
 * - Throttles progress callbacks so WebView UI thread is never flooded.
 * - Auto-resumes download immediately after user grants "Install unknown apps" permission.
 * - Flushes & fsyncs APK to a fresh filename before launching PackageInstaller.
 */
class AppUpdater(
    private val activity: Activity,
    private val onProgress: (Int, String) -> Unit
) {
    private val executor = Executors.newSingleThreadExecutor()

    @Volatile
    private var downloading = false

    @Volatile
    private var pendingApkUrl: String? = null

    fun resumePendingIfPermitted() {
        val url = pendingApkUrl ?: return
        if (Build.VERSION.SDK_INT < Build.VERSION_CODES.O || activity.packageManager.canRequestPackageInstalls()) {
            pendingApkUrl = null
            downloadAndInstall(url)
        }
    }

    fun downloadAndInstall(apkUrl: String) {
        if (downloading) return
        executor.execute {
            if (downloading) return@execute
            downloading = true
            try {
                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O &&
                    !activity.packageManager.canRequestPackageInstalls()
                ) {
                    pendingApkUrl = apkUrl
                    downloading = false
                    onProgress(0, "Activa 'Instalar apps desconocidas' para Partydea; al volver se instalará automáticamente.")
                    activity.runOnUiThread {
                        val intent = Intent(
                            Settings.ACTION_MANAGE_UNKNOWN_APP_SOURCES,
                            Uri.parse("package:${activity.packageName}")
                        )
                        activity.startActivity(intent)
                    }
                    return@execute
                }

                pendingApkUrl = null
                onProgress(3, "Conectando con GitHub...")
                val updateDir = File(activity.cacheDir, "updates").apply { mkdirs() }
                // Clean up any stale APKs so cache stays small and PackageInstaller never reads an old FD
                updateDir.listFiles()?.forEach { old ->
                    try { old.delete() } catch (_: Exception) {}
                }
                val outFile = File(updateDir, "Partydea-${System.currentTimeMillis()}.apk")

                var currentUrl = apkUrl
                var redirects = 0
                var conn: HttpURLConnection
                while (true) {
                    conn = URL(currentUrl).openConnection() as HttpURLConnection
                    conn.instanceFollowRedirects = false
                    conn.connectTimeout = 20000
                    conn.readTimeout = 45000
                    conn.setRequestProperty("User-Agent", "Partydea-AndroidTV")
                    conn.setRequestProperty("Accept", "application/octet-stream, application/vnd.android.package-archive, */*")
                    val code = conn.responseCode
                    if (code in 300..399 && redirects < 8) {
                        val loc = conn.getHeaderField("Location") ?: break
                        conn.disconnect()
                        currentUrl = URL(URL(currentUrl), loc).toString()
                        redirects++
                    } else {
                        break
                    }
                }

                val status = conn.responseCode
                if (status !in 200..299) {
                    conn.disconnect()
                    onProgress(0, "Error descargando actualización (HTTP $status)")
                    return@execute
                }

                val total = conn.contentLengthLong
                var downloaded = 0L
                val buf = ByteArray(32768)
                var lastPct = -1
                var lastUiMs = 0L

                conn.inputStream.use { input ->
                    FileOutputStream(outFile).use { output ->
                        while (true) {
                            val read = input.read(buf)
                            if (read <= 0) break
                            output.write(buf, 0, read)
                            downloaded += read
                            val now = System.currentTimeMillis()
                            if (total > 0) {
                                val pct = ((downloaded * 100) / total).toInt().coerceIn(1, 99)
                                if (pct != lastPct && (pct - lastPct >= 2 || now - lastUiMs >= 220L)) {
                                    lastPct = pct
                                    lastUiMs = now
                                    onProgress(pct, "Descargando actualización... $pct%")
                                }
                            } else if (now - lastUiMs >= 300L) {
                                lastUiMs = now
                                onProgress(50, "Descargando actualización... (${downloaded / 1024} KB)")
                            }
                        }
                        output.flush()
                        try { output.fd.sync() } catch (_: Exception) {}
                    }
                }
                conn.disconnect()

                if (!outFile.exists() || outFile.length() < 100_000L) {
                    onProgress(0, "La descarga quedó incompleta. Inténtalo de nuevo.")
                    return@execute
                }

                onProgress(100, "Descarga completa. Abriendo instalador...")
                activity.runOnUiThread {
                    try {
                        val uri = FileProvider.getUriForFile(
                            activity,
                            "${activity.packageName}.fileprovider",
                            outFile
                        )
                        val intent = Intent(Intent.ACTION_VIEW).apply {
                            setDataAndType(uri, "application/vnd.android.package-archive")
                            addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
                            addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION)
                            addFlags(Intent.FLAG_ACTIVITY_CLEAR_TOP)
                        }
                        activity.startActivity(intent)
                    } catch (e: Exception) {
                        onProgress(0, "No se pudo abrir el instalador: ${e.message ?: "error"}")
                    }
                }
            } catch (e: Exception) {
                onProgress(0, "Error al actualizar: ${e.message ?: "desconocido"}")
            } finally {
                downloading = false
            }
        }
    }
}
