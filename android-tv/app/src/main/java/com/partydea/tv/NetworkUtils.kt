package com.partydea.tv

import java.net.Inet4Address
import java.net.NetworkInterface
import java.util.Collections

object NetworkUtils {
    /**
     * Finds the best active LAN IPv4 address (Wi-Fi or Ethernet) on Android TV / Fire TV.
     */
    fun getLocalIpAddress(): String {
        try {
            val interfaces = Collections.list(NetworkInterface.getNetworkInterfaces())
            var fallback: String? = null
            for (ni in interfaces) {
                if (!ni.isUp || ni.isLoopback) continue
                val name = ni.name.lowercase()
                for (addr in Collections.list(ni.inetAddresses)) {
                    if (addr is Inet4Address && !addr.isLoopbackAddress) {
                        val ip = addr.hostAddress ?: continue
                        if (ip.startsWith("169.254.")) continue
                        if (name.startsWith("wlan") || name.startsWith("eth") || name.startsWith("en")) {
                            return ip
                        }
                        if (fallback == null) fallback = ip
                    }
                }
            }
            if (fallback != null) return fallback
        } catch (_: Exception) {
        }
        return "127.0.0.1"
    }
}
