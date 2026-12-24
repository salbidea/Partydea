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
 * Downloads the latest APK from GitHub Releases and triggers Android TV's package installer.
 */
class AppUpdater(
    private val activity: Activity,
    private val onProgress: (Int, String) -> Unit
) {
    private val executor = Executors.newSingleThreadExecutor()

    fun downloadAndInstall(apkUrl: String) {
        executor.execute {
            try {
                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O &&
                    !activity.packageManager.canRequestPackageInstalls()
                ) {
                    onProgress(0, "Activa 'Instalar apps desconocidas' para Partydea y vuelve a pulsar Instalar.")
                    activity.runOnUiThread {
                        val intent = Intent(
                            Settings.ACTION_MANAGE_UNKNOWN_APP_SOURCES,
                            Uri.parse("package:${activity.packageName}")
                        )
                        activity.startActivity(intent)
                    }
                    return@execute
                }

                onProgress(5, "Conectando con GitHub Releases...")
                val updateDir = File(activity.cacheDir, "updates").apply { mkdirs() }
                val outFile = File(updateDir, "Partydea-update.apk")
                if (outFile.exists()) outFile.delete()

                var currentUrl = apkUrl
                var redirects = 0
                var conn: HttpURLConnection
                while (true) {
                    conn = URL(currentUrl).openConnection() as HttpURLConnection
                    conn.instanceFollowRedirects = true
                    conn.connectTimeout = 15000
                    conn.readTimeout = 30000
                    conn.setRequestProperty("User-Agent", "Partydea-AndroidTV")
                    val code = conn.responseCode
                    if (code in 300..399 && redirects < 6) {
                        val loc = conn.getHeaderField("Location") ?: break
                        conn.disconnect()
                        currentUrl = loc
                        redirects++
                    } else {
                        break
                    }
                }

                if (conn.responseCode !in 200..299) {
                    onProgress(0, "Error descargando APK (HTTP ${conn.responseCode})")
                    return@execute
                }

                val total = conn.contentLengthLong
                var downloaded = 0L
                val buf = ByteArray(16384)

                conn.inputStream.use { input ->
                    FileOutputStream(outFile).use { output ->
                        while (true) {
                            val read = input.read(buf)
                            if (read <= 0) break
                            output.write(buf, 0, read)
                            downloaded += read
                            if (total > 0) {
                                val pct = ((downloaded * 100) / total).toInt()
                                onProgress(pct, "Descargando actualización... $pct%")
                            } else {
                                onProgress(50, "Descargando actualización... (${downloaded / 1024} KB)")
                            }
                        }
                    }
                }
                conn.disconnect()

                onProgress(100, "Descarga completa. Abriendo instalador...")
                activity.runOnUiThread {
                    val uri = FileProvider.getUriForFile(
                        activity,
                        "${activity.packageName}.fileprovider",
                        outFile
                    )
                    val intent = Intent(Intent.ACTION_VIEW).apply {
                        setDataAndType(uri, "application/vnd.android.package-archive")
                        addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
                        addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION)
                    }
                    activity.startActivity(intent)
                }
            } catch (e: Exception) {
                onProgress(0, "Error al actualizar: ${e.message ?: "desconocido"}")
            }
        }
    }
}
