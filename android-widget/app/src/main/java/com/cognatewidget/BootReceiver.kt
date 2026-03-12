package com.cognatewidget

import android.content.BroadcastReceiver
import android.content.Context
import android.content.Intent

/**
 * Re-schedules hourly widget updates after device reboot.
 */
class BootReceiver : BroadcastReceiver() {
    override fun onReceive(context: Context, intent: Intent) {
        if (intent.action == Intent.ACTION_BOOT_COMPLETED) {
            WidgetUpdateWorker.schedule(context)
        }
    }
}
