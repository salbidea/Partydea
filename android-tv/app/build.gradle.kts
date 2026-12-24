plugins {
    id("com.android.application")
    id("org.jetbrains.kotlin.android")
}

android {
    namespace = "com.partydea.tv"
    compileSdk = 34

    defaultConfig {
        applicationId = "com.partydea.tv"
        minSdk = 23
        targetSdk = 34
        versionCode = (project.findProperty("APP_VERSION_CODE") as String?)?.toIntOrNull() ?: 1
        versionName = (project.findProperty("APP_VERSION_NAME") as String?) ?: "1.0.0"
    }

    signingConfigs {
        create("ciRelease") {
            val ksPath = System.getenv("KEYSTORE_PATH")
            if (!ksPath.isNullOrBlank() && file(ksPath).exists()) {
                storeFile = file(ksPath)
                if (ksPath.endsWith(".p12", ignoreCase = true) || ksPath.endsWith(".pfx", ignoreCase = true)) {
                    storeType = "PKCS12"
                }
                storePassword = System.getenv("KEYSTORE_PASSWORD") ?: "partydea123"
                keyAlias = System.getenv("KEY_ALIAS") ?: "partydea"
                keyPassword = System.getenv("KEY_PASSWORD") ?: "partydea123"
            }
        }
    }

    buildTypes {
        release {
            isMinifyEnabled = false
            // Use CI release keystore if provided, otherwise fall back to debug signing so APK is always installable via Downloader!
            val ksPath = System.getenv("KEYSTORE_PATH")
            signingConfig = if (!ksPath.isNullOrBlank() && file(ksPath).exists()) {
                signingConfigs.getByName("ciRelease")
            } else {
                signingConfigs.getByName("debug")
            }
            proguardFiles(
                getDefaultProguardFile("proguard-android-optimize.txt"),
                "proguard-rules.pro"
            )
        }
    }

    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }
    kotlinOptions {
        jvmTarget = "17"
    }
}

dependencies {
    implementation("androidx.core:core-ktx:1.13.1")
    implementation("androidx.appcompat:appcompat:1.7.0")
}
