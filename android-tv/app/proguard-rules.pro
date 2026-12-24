# Keep JS Bridge methods intact
-keepclassmembers class com.partydea.tv.MainActivity$AndroidBridge {
    @android.webkit.JavascriptInterface <methods>;
}
