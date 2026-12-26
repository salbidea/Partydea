package com.partydea.tv

import android.annotation.SuppressLint
import android.os.Bundle
import android.os.Handler
import android.os.Looper
import android.view.KeyEvent
import android.view.View
import android.view.WindowManager
import android.webkit.JavascriptInterface
import android.webkit.WebChromeClient
import android.webkit.WebSettings
import android.webkit.WebView
import android.webkit.WebViewClient
import androidx.appcompat.app.AppCompatActivity
import org.json.JSONObject

/**
 * Fullscreen Android TV / Fire TV Activity hosting Partydea's TV UI inside WebView,
 * running the embedded local Wi-Fi HTTP+WebSocket server, intercepting >2s OK long-press,
 * and bridging native GitHub APK self-updates.
 */
class MainActivity : AppCompatActivity() {

    private lateinit var webView: WebView
    private lateinit var partyServer: PartyServer
    private lateinit var updater: AppUpdater

    private val handler = Handler(Looper.getMainLooper())
    private var okPressed = false
    private var okLongFired = false

    private val okLongPressRunnable = Runnable {
        if (okPressed) {
            okLongFired = true
            sendNativeKey("LONG_OK")
        }
    }

    @SuppressLint("SetJavaScriptEnabled")
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)

        window.addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON)
        hideSystemUi()

        val pkgInfo = packageManager.getPackageInfo(packageName, 0)
        val verName = pkgInfo.versionName ?: "1.0.0"
        val verCode = if (android.os.Build.VERSION.SDK_INT >= 28) {
            pkgInfo.longVersionCode.toInt()
        } else {
            @Suppress("DEPRECATION")
            pkgInfo.versionCode
        }

        partyServer = PartyServer(applicationContext, 8080, verName, verCode)
        partyServer.start()

        updater = AppUpdater(this) { pct, msg ->
            runOnUiThread {
                val safeMsg = JSONObject.quote(msg)
                webView.evaluateJavascript(
                    "window.onPartydeaUpdateProgress && window.onPartydeaUpdateProgress($pct, $safeMsg);",
                    null
                )
            }
        }

        webView = WebView(this).apply {
            setBackgroundColor(0xFF0B0E1E.toInt())
            settings.javaScriptEnabled = true
            settings.domStorageEnabled = true
            settings.mediaPlaybackRequiresUserGesture = false
            settings.cacheMode = WebSettings.LOAD_NO_CACHE
            settings.useWideViewPort = true
            settings.loadWithOverviewMode = true
            webViewClient = WebViewClient()
            webChromeClient = WebChromeClient()
            addJavascriptInterface(AndroidBridge(), "AndroidBridge")
            isFocusable = true
            isFocusableInTouchMode = true
        }

        setContentView(webView)
        webView.requestFocus()
        webView.loadUrl("http://127.0.0.1:8080/tv/")
    }

    override fun onResume() {
        super.onResume()
        hideSystemUi()
        if (::updater.isInitialized) {
            updater.resumePendingIfPermitted()
        }
    }

    override fun onDestroy() {
        handler.removeCallbacks(okLongPressRunnable)
        partyServer.stop()
        webView.destroy()
        super.onDestroy()
    }

    /**
     * Native Smart TV Remote Key Interceptor:
     * Guarantees holding OK / DPAD_CENTER for > 2 seconds ALWAYS opens the QR & Player Slots modal,
     * even if a WebView input or focus quirks would otherwise swallow key repeats!
     */
    override fun dispatchKeyEvent(event: KeyEvent): Boolean {
        val code = event.keyCode
        val isOk = code == KeyEvent.KEYCODE_DPAD_CENTER || code == KeyEvent.KEYCODE_ENTER || code == KeyEvent.KEYCODE_NUMPAD_ENTER

        if (isOk) {
            if (event.action == KeyEvent.ACTION_DOWN) {
                if (event.repeatCount == 0 && !okPressed) {
                    okPressed = true
                    okLongFired = false
                    sendNativeKey("OK_DOWN")
                    handler.postDelayed(okLongPressRunnable, 2000L)
                }
                return true
            } else if (event.action == KeyEvent.ACTION_UP) {
                handler.removeCallbacks(okLongPressRunnable)
                val wasLong = okLongFired
                okPressed = false
                okLongFired = false
                if (!wasLong) {
                    sendNativeKey("OK_UP")
                }
                return true
            }
        }

        if (code == KeyEvent.KEYCODE_BACK && event.action == KeyEvent.ACTION_DOWN) {
            sendNativeKey("BACK")
            return true
        }

        if (event.action == KeyEvent.ACTION_DOWN) {
            when (code) {
                KeyEvent.KEYCODE_DPAD_UP -> { sendNativeKey("UP"); return true }
                KeyEvent.KEYCODE_DPAD_DOWN -> { sendNativeKey("DOWN"); return true }
                KeyEvent.KEYCODE_DPAD_LEFT -> { sendNativeKey("LEFT"); return true }
                KeyEvent.KEYCODE_DPAD_RIGHT -> { sendNativeKey("RIGHT"); return true }
            }
        }

        return super.dispatchKeyEvent(event)
    }

    private fun sendNativeKey(action: String) {
        runOnUiThread {
            webView.evaluateJavascript(
                "window.PartyTVNativeKey && window.PartyTVNativeKey('$action');",
                null
            )
        }
    }

    @Suppress("DEPRECATION")
    private fun hideSystemUi() {
        window.decorView.systemUiVisibility = (
            View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY
                or View.SYSTEM_UI_FLAG_FULLSCREEN
                or View.SYSTEM_UI_FLAG_HIDE_NAVIGATION
                or View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN
                or View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION
                or View.SYSTEM_UI_FLAG_LAYOUT_STABLE
            )
    }

    inner class AndroidBridge {
        @JavascriptInterface
        fun downloadAndInstallApk(apkUrl: String) {
            updater.downloadAndInstall(apkUrl)
        }

        @JavascriptInterface
        fun getPlatform(): String = "android-tv"
    }
}
