package com.cognatewidget

import android.app.PendingIntent
import android.appwidget.AppWidgetManager
import android.appwidget.AppWidgetProvider
import android.content.ComponentName
import android.content.Context
import android.content.Intent
import android.widget.RemoteViews
import java.util.Calendar

class CognateWidgetProvider : AppWidgetProvider() {

    companion object {
        const val ACTION_NEXT_WORD = "com.cognatewidget.ACTION_NEXT_WORD"
        private const val PREFS_NAME = "cognate_widget_prefs"
        private const val KEY_CURRENT_INDEX = "current_index"
    }

    override fun onEnabled(context: Context) {
        super.onEnabled(context)
        WidgetUpdateWorker.schedule(context)
    }

    override fun onDisabled(context: Context) {
        super.onDisabled(context)
        WidgetUpdateWorker.cancel(context)
    }

    override fun onUpdate(
        context: Context,
        appWidgetManager: AppWidgetManager,
        appWidgetIds: IntArray
    ) {
        WidgetUpdateWorker.schedule(context)
        for (appWidgetId in appWidgetIds) {
            updateWidget(context, appWidgetManager, appWidgetId)
        }
    }

    override fun onReceive(context: Context, intent: Intent) {
        super.onReceive(context, intent)
        if (intent.action == ACTION_NEXT_WORD) {
            advanceWord(context)
            val appWidgetManager = AppWidgetManager.getInstance(context)
            val widgetIds = appWidgetManager.getAppWidgetIds(
                ComponentName(context, CognateWidgetProvider::class.java)
            )
            for (id in widgetIds) {
                updateWidget(context, appWidgetManager, id)
            }
        }
    }

    private fun updateWidget(
        context: Context,
        appWidgetManager: AppWidgetManager,
        appWidgetId: Int
    ) {
        val word = getCurrentWord(context)
        val views = RemoteViews(context.packageName, R.layout.widget_layout)

        views.setTextViewText(R.id.text_hanzi, word.hanzi)
        views.setTextViewText(R.id.text_pinyin, word.pinyin)
        views.setTextViewText(R.id.text_hangul, word.hangul)
        views.setTextViewText(R.id.text_english, word.english)

        // Tap widget to show next word
        val nextIntent = Intent(context, CognateWidgetProvider::class.java).apply {
            action = ACTION_NEXT_WORD
        }
        val pendingIntent = PendingIntent.getBroadcast(
            context, 0, nextIntent,
            PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE
        )
        views.setOnClickPendingIntent(R.id.widget_root, pendingIntent)

        appWidgetManager.updateAppWidget(appWidgetId, views)
    }

    /**
     * Picks a word based on the current hour of day, so it changes every hour.
     * Also uses the day-of-year to cycle through the full list over multiple days.
     */
    private fun getCurrentWord(context: Context): CognateWord {
        val prefs = context.getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE)
        val index = prefs.getInt(KEY_CURRENT_INDEX, getHourBasedIndex())
        return COGNATE_WORDS[index % COGNATE_WORDS.size]
    }

    private fun advanceWord(context: Context) {
        val prefs = context.getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE)
        val current = prefs.getInt(KEY_CURRENT_INDEX, getHourBasedIndex())
        val next = (current + 1) % COGNATE_WORDS.size
        prefs.edit().putInt(KEY_CURRENT_INDEX, next).apply()
    }

    private fun getHourBasedIndex(): Int {
        val cal = Calendar.getInstance()
        val dayOfYear = cal.get(Calendar.DAY_OF_YEAR)
        val hour = cal.get(Calendar.HOUR_OF_DAY)
        return (dayOfYear * 24 + hour) % COGNATE_WORDS.size
    }
}
