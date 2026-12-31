package com.onezero.industryart;

import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.os.Build;

/**
 * El estudio en segundo plano (4.1): una notificación con el estado del estudio y botones para jugar sin abrir la app
 * (pasar una semana, un mes o atrapar un chispazo). Sin servicio ni red: si Android cierra la app, el botón la abre.
 */
public final class Aviso extends BroadcastReceiver {
    static final String CANAL = "estudio";
    static final int ID = 4101;
    static final String ACCION = "com.onezero.industryart.AVISO";

    /** La actividad viva (si existe) recibe las acciones; si no, se abre con la acción pendiente. */
    static volatile MainActivity viva;

    @Override
    public void onReceive(Context c, Intent i) {
        String a = i.getStringExtra("a");
        if (a == null) return;
        MainActivity m = viva;
        if (m != null) m.accionAviso(a);
        else {
            Intent abrir = new Intent(c, MainActivity.class).putExtra("aviso", a).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
            try { c.startActivity(abrir); } catch (Exception e) { /* Android 10+ no deja abrir desde atrás: queda la notificación */ }
        }
    }

    private static PendingIntent boton(Context c, String a, int n) {
        Intent i = new Intent(ACCION).setPackage(c.getPackageName()).setClass(c, Aviso.class).putExtra("a", a);
        return PendingIntent.getBroadcast(c, n, i, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
    }

    static void mostrar(Context c, String titulo, String texto, String[] acciones, String[] rotulos) {
        NotificationManager nm = (NotificationManager) c.getSystemService(Context.NOTIFICATION_SERVICE);
        if (nm == null) return;
        Notification.Builder b;
        if (Build.VERSION.SDK_INT >= 26) {
            if (nm.getNotificationChannel(CANAL) == null) {
                NotificationChannel ch = new NotificationChannel(CANAL, c.getString(R.string.app_name), NotificationManager.IMPORTANCE_LOW);
                ch.setShowBadge(false);
                nm.createNotificationChannel(ch);
            }
            b = new Notification.Builder(c, CANAL);
        } else b = new Notification.Builder(c).setPriority(Notification.PRIORITY_LOW);
        Intent abrir = new Intent(c, MainActivity.class).addFlags(Intent.FLAG_ACTIVITY_SINGLE_TOP);
        b.setSmallIcon(R.mipmap.ic_launcher)
                .setContentTitle(titulo)
                .setContentText(texto)
                .setStyle(new Notification.BigTextStyle().bigText(texto))
                .setOnlyAlertOnce(true)
                .setShowWhen(false)
                .setAutoCancel(false)
                .setContentIntent(PendingIntent.getActivity(c, 0, abrir, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE));
        for (int k = 0; k < Math.min(3, Math.min(acciones.length, rotulos.length)); k++)
            b.addAction(new Notification.Action.Builder(null, rotulos[k], boton(c, acciones[k], k + 1)).build());
        try { nm.notify(ID, b.build()); } catch (SecurityException e) { /* sin permiso de notificaciones */ }
    }

    static void quitar(Context c) {
        NotificationManager nm = (NotificationManager) c.getSystemService(Context.NOTIFICATION_SERVICE);
        if (nm != null) nm.cancel(ID);
    }
}
