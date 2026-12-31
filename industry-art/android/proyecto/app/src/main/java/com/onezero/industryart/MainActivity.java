package com.onezero.industryart;

import android.annotation.SuppressLint;
import android.app.Activity;
import android.content.ActivityNotFoundException;
import android.content.Intent;
import android.content.SharedPreferences;
import android.graphics.Color;
import android.graphics.Rect;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.util.Base64;
import android.view.View;
import android.view.WindowManager;
import android.webkit.JavascriptInterface;
import android.webkit.RenderProcessGoneDetail;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;

import androidx.activity.ComponentActivity;
import androidx.activity.OnBackPressedCallback;
import androidx.activity.result.ActivityResult;
import androidx.activity.result.ActivityResultLauncher;
import androidx.activity.result.contract.ActivityResultContracts;
import androidx.core.content.pm.PackageInfoCompat;
import androidx.core.graphics.Insets;
import androidx.core.view.ViewCompat;
import androidx.core.view.WindowCompat;
import androidx.core.view.WindowInsetsCompat;
import androidx.core.view.WindowInsetsControllerCompat;
import androidx.webkit.WebViewAssetLoader;

import org.json.JSONObject;

import java.io.OutputStream;
import java.nio.charset.StandardCharsets;
import java.util.Arrays;
import java.util.Collections;
import java.util.Locale;

/** Hosts the game (a single HTML file in the app assets) and connects it to Android. */
public class MainActivity extends ComponentActivity {

    private static final String ORIGEN = "appassets.androidplatform.net";
    private static final String INICIO = "https://" + ORIGEN + "/assets/index.html";

    private WebView web;
    private FrameLayout raiz;
    private Insets bordes;
    private String navega = "";
    private boolean conTeclado;
    private boolean completa;
    private byte[] porGuardar;
    private ValueCallback<Uri[]> alElegir;
    private ActivityResultLauncher<Intent> crearArchivo;
    private ActivityResultLauncher<Intent> elegirArchivo;
    private RedLocal red;
    private Tienda tienda;

    @SuppressLint("SetJavaScriptEnabled")
    @Override
    protected void onCreate(Bundle estado) {
        super.onCreate(estado);
        Aviso.viva = this;
        avisoPendiente = getIntent() != null ? getIntent().getStringExtra("aviso") : null;
        WindowCompat.setDecorFitsSystemWindows(getWindow(), false);

        SharedPreferences prefs = getSharedPreferences("industryart", MODE_PRIVATE);
        raiz = new FrameLayout(this);
        raiz.setBackgroundColor(prefs.getInt("fondo", 0xFFEFE9D6));
        web = new WebView(this);
        // Es un juego, no una página: sin rebote, sin barras de desplazamiento y sin menú de tecla larga
        web.setOverScrollMode(View.OVER_SCROLL_NEVER);
        web.setVerticalScrollBarEnabled(false);
        web.setHorizontalScrollBarEnabled(false);
        web.setHapticFeedbackEnabled(false);
        web.setBackgroundColor(Color.TRANSPARENT);
        raiz.addView(web, new FrameLayout.LayoutParams(FrameLayout.LayoutParams.MATCH_PARENT, FrameLayout.LayoutParams.MATCH_PARENT));
        setContentView(raiz);

        barrasClaras(prefs.getBoolean("claro", true));
        if (Build.VERSION.SDK_INT >= 28) {
            WindowManager.LayoutParams p = getWindow().getAttributes();
            p.layoutInDisplayCutoutMode = WindowManager.LayoutParams.LAYOUT_IN_DISPLAY_CUTOUT_MODE_SHORT_EDGES;
            getWindow().setAttributes(p);
        }
        // El juego ocupa toda la pantalla y recibe la medida de las barras; solo el teclado achica la vista.
        ViewCompat.setOnApplyWindowInsetsListener(raiz, (v, insets) -> {
            Insets barras = insets.getInsets(WindowInsetsCompat.Type.systemBars() | WindowInsetsCompat.Type.displayCutout());
            Insets teclado = insets.getInsets(WindowInsetsCompat.Type.ime());
            Insets tocable = insets.getInsets(WindowInsetsCompat.Type.tappableElement());
            Insets navegacion = insets.getInsetsIgnoringVisibility(WindowInsetsCompat.Type.navigationBars());
            conTeclado = teclado.bottom > barras.bottom;
            v.setPadding(0, 0, 0, conTeclado ? teclado.bottom : 0);
            bordes = barras;
            // Con gestos, la franja de abajo no recibe toques; con dos o tres botones, sí
            boolean botones = tocable.bottom > 0 || tocable.left > 0 || tocable.right > 0;
            boolean hayBarra = navegacion.bottom > 0 || navegacion.left > 0 || navegacion.right > 0;
            if (botones) navega = "botones";
            else if (hayBarra && !completa) navega = "gestos";
            avisarBordes();
            return WindowInsetsCompat.CONSUMED;
        });

        crearArchivo = registerForActivityResult(new ActivityResultContracts.StartActivityForResult(), this::alCrearArchivo);
        elegirArchivo = registerForActivityResult(new ActivityResultContracts.StartActivityForResult(), this::alElegirArchivo);

        WebSettings ajustes = web.getSettings();
        ajustes.setJavaScriptEnabled(true);
        ajustes.setDomStorageEnabled(true);
        ajustes.setMediaPlaybackRequiresUserGesture(false);
        ajustes.setAllowFileAccess(false);
        ajustes.setAllowContentAccess(true);
        // Respeta el tamaño de letra del teléfono, con un tope para que los botones no se rompan
        ajustes.setTextZoom(Math.max(90, Math.min(130, Math.round(getResources().getConfiguration().fontScale * 100))));

        WebViewAssetLoader cargador = new WebViewAssetLoader.Builder()
                .addPathHandler("/assets/", new WebViewAssetLoader.AssetsPathHandler(this))
                .build();

        web.setWebViewClient(new WebViewClient() {
            @Override
            public WebResourceResponse shouldInterceptRequest(WebView vista, WebResourceRequest pedido) {
                return cargador.shouldInterceptRequest(pedido.getUrl());
            }

            @Override
            public void onPageCommitVisible(WebView vista, String url) {
                avisarBordes();
            }

            @Override
            public void onPageFinished(WebView vista, String url) {
                avisarBordes();
                if (avisoPendiente != null) {
                    String a = avisoPendiente;
                    avisoPendiente = null;
                    vista.postDelayed(() -> accionAviso(a), 2500);
                }
            }

            // Si el sistema cierra el motor web por falta de memoria, el juego se vuelve a abrir en el último guardado
            @Override
            public boolean onRenderProcessGone(WebView vista, RenderProcessGoneDetail detalle) {
                raiz.removeAllViews();
                vista.destroy();
                getIntent().putExtra("limpio", true);
                recreate();
                return true;
            }

            @Override
            public boolean shouldOverrideUrlLoading(WebView vista, WebResourceRequest pedido) {
                Uri destino = pedido.getUrl();
                if (ORIGEN.equals(destino.getHost())) return false;
                abrirFuera(destino);
                return true;
            }
        });

        web.setWebChromeClient(new WebChromeClient() {
            @Override
            public boolean onShowFileChooser(WebView vista, ValueCallback<Uri[]> callback, FileChooserParams parametros) {
                if (alElegir != null) alElegir.onReceiveValue(null);
                alElegir = callback;
                try {
                    elegirArchivo.launch(parametros.createIntent());
                } catch (ActivityNotFoundException e) {
                    alElegir = null;
                    return false;
                }
                return true;
            }
        });

        red = new RedLocal(this, (tipo, a, b) -> web.post(() -> web.evaluateJavascript(
                "window.lanEvento && window.lanEvento(" + JSONObject.quote(tipo) + "," + JSONObject.quote(a) + "," + JSONObject.quote(b) + ")", null)));
        tienda = new Tienda(this, web);
        web.addJavascriptInterface(BuildConfig.COMPLETO ? new Puente() : new PuenteTienda(), "AndroidBridge");

        getOnBackPressedDispatcher().addCallback(this, new OnBackPressedCallback(true) {
            @Override
            public void handleOnBackPressed() {
                web.evaluateJavascript("(window.atrasAndroid && window.atrasAndroid()) ? 1 : 0", resultado -> {
                    if (!"1".equals(resultado)) moveTaskToBack(true);
                });
            }
        });

        // Tras instalar una versión nueva se borra la caché del WebView (no las partidas guardadas)
        // y se carga el juego desde cero, para que todo lo nuevo se aplique.
        boolean versionNueva = false;
        try {
            long codigo = PackageInfoCompat.getLongVersionCode(getPackageManager().getPackageInfo(getPackageName(), 0));
            SharedPreferences preferencias = getSharedPreferences("industryart", MODE_PRIVATE);
            if (preferencias.getLong("version", -1L) != codigo) {
                web.clearCache(true);
                preferencias.edit().putLong("version", codigo).apply();
                versionNueva = true;
            }
        } catch (Exception e) {
            versionNueva = false;
        }

        if (Build.VERSION.SDK_INT >= 26) web.setRendererPriorityPolicy(WebView.RENDERER_PRIORITY_IMPORTANT, true);

        boolean limpio = getIntent().getBooleanExtra("limpio", false);
        getIntent().removeExtra("limpio");
        if (estado != null && !versionNueva && !limpio) web.restoreState(estado);
        else web.loadUrl(INICIO);
    }

    private void avisarBordes() {
        if (web == null || bordes == null) return;
        float d = getResources().getDisplayMetrics().density;
        String js = String.format(Locale.US, "window.ptaBordes&&(ptaBordes(%.1f,%.1f,%.1f,%.1f,'%s'),ptaTeclado(%b))",
                bordes.top / d, bordes.right / d, conTeclado ? 0f : bordes.bottom / d, bordes.left / d, navega, conTeclado);
        web.evaluateJavascript(js, null);
    }

    /** Fondo claro: la hora y la batería se ven oscuras; fondo oscuro: se ven claras. */
    private void barrasClaras(boolean claras) {
        WindowInsetsControllerCompat c = new WindowInsetsControllerCompat(getWindow(), raiz);
        c.setAppearanceLightStatusBars(claras);
    }

    private void pantallaCompleta(boolean si) {
        completa = si;
        WindowInsetsControllerCompat c = new WindowInsetsControllerCompat(getWindow(), raiz);
        c.setSystemBarsBehavior(WindowInsetsControllerCompat.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE);
        if (si) c.hide(WindowInsetsCompat.Type.systemBars());
        else c.show(WindowInsetsCompat.Type.systemBars());
    }

    /** En la oficina en grande, los 200 dp de abajo de cada lado son para la palanca y no para el gesto de «atrás». */
    private void bordesParaJugar(boolean si) {
        if (Build.VERSION.SDK_INT < 29) return;
        if (!si) {
            web.setSystemGestureExclusionRects(Collections.emptyList());
            return;
        }
        float d = getResources().getDisplayMetrics().density;
        int w = web.getWidth(), h = web.getHeight(), alto = Math.round(200 * d), ancho = Math.round(40 * d);
        web.setSystemGestureExclusionRects(Arrays.asList(new Rect(0, h - alto, ancho, h), new Rect(w - ancho, h - alto, w, h)));
    }

    @Override
    protected void onSaveInstanceState(Bundle estado) {
        super.onSaveInstanceState(estado);
        web.saveState(estado);
    }

    @Override
    protected void onPause() {
        web.evaluateJavascript("window.alPausar && window.alPausar()", null);
        web.onPause();
        super.onPause();
    }

    @Override
    protected void onResume() {
        super.onResume();
        web.onResume();
    }

    @Override
    protected void onDestroy() {
        if (Aviso.viva == this) Aviso.viva = null;
        red.destruir();
        tienda.destruir();
        web.destroy();
        super.onDestroy();
    }

    // El estudio en segundo plano (4.1): las acciones de la notificación llegan al juego aunque no esté a la vista
    private String avisoPendiente;

    @Override
    protected void onNewIntent(Intent intent) {
        super.onNewIntent(intent);
        String a = intent.getStringExtra("aviso");
        if (a != null) accionAviso(a);
    }

    void accionAviso(String a) {
        if (!a.matches("[a-z]{2,8}")) return;
        runOnUiThread(() -> web.evaluateJavascript("window.iaBarraAccion && window.iaBarraAccion('" + a + "')", null));
    }

    private void abrirFuera(Uri destino) {
        String esquema = destino == null || destino.getScheme() == null ? "" : destino.getScheme().toLowerCase(java.util.Locale.ROOT);
        if (!esquema.equals("https") && !esquema.equals("mailto") && !esquema.equals("likebook")) return;
        try {
            startActivity(new Intent(Intent.ACTION_VIEW, destino));
        } catch (ActivityNotFoundException ignored) {
        }
    }

    private void pedirArchivo(String nombre, String tipo, byte[] datos) {
        porGuardar = datos;
        Intent intent = new Intent(Intent.ACTION_CREATE_DOCUMENT);
        intent.addCategory(Intent.CATEGORY_OPENABLE);
        intent.setType(tipo == null || tipo.isEmpty() ? "application/octet-stream" : tipo);
        intent.putExtra(Intent.EXTRA_TITLE, nombre);
        try {
            crearArchivo.launch(intent);
        } catch (ActivityNotFoundException e) {
            porGuardar = null;
            avisarGuardado(false);
        }
    }

    private void alCrearArchivo(ActivityResult resultado) {
        byte[] datos = porGuardar;
        porGuardar = null;
        Uri destino = resultado.getData() != null ? resultado.getData().getData() : null;
        if (resultado.getResultCode() != Activity.RESULT_OK || destino == null || datos == null) return;
        boolean ok;
        try (OutputStream salida = getContentResolver().openOutputStream(destino)) {
            if (salida == null) throw new IllegalStateException();
            salida.write(datos);
            ok = true;
        } catch (Exception e) {
            ok = false;
        }
        avisarGuardado(ok);
    }

    private void alElegirArchivo(ActivityResult resultado) {
        if (alElegir == null) return;
        alElegir.onReceiveValue(WebChromeClient.FileChooserParams.parseResult(resultado.getResultCode(), resultado.getData()));
        alElegir = null;
    }

    private void avisarGuardado(boolean ok) {
        web.evaluateJavascript("window.alGuardar && window.alGuardar(" + ok + ")", null);
    }

    /** Functions the game calls through window.AndroidBridge. */
    private class Puente {
        @JavascriptInterface
        public void guardar(String nombre, String tipo, String texto) {
            byte[] datos = texto == null ? new byte[0] : texto.getBytes(StandardCharsets.UTF_8);
            runOnUiThread(() -> pedirArchivo(nombre, tipo, datos));
        }

        @JavascriptInterface
        public void guardarB64(String nombre, String tipo, String base64) {
            byte[] datos;
            try {
                datos = Base64.decode(base64 == null ? "" : base64, Base64.DEFAULT);
            } catch (IllegalArgumentException e) {
                runOnUiThread(() -> avisarGuardado(false));
                return;
            }
            runOnUiThread(() -> pedirArchivo(nombre, tipo, datos));
        }

        /** Colores de arriba y de fondo del diseño actual, para las barras del sistema y el próximo arranque. */
        @JavascriptInterface
        public void barra(int claro, String fondo, String arriba) {
            int color;
            try {
                color = Color.parseColor(fondo);
            } catch (IllegalArgumentException | NullPointerException e) {
                return;
            }
            getSharedPreferences("industryart", MODE_PRIVATE).edit().putInt("fondo", color).putBoolean("claro", claro == 1).apply();
            runOnUiThread(() -> {
                raiz.setBackgroundColor(color);
                barrasClaras(claro == 1);
            });
        }

        @JavascriptInterface
        public void completa(boolean si) {
            runOnUiThread(() -> pantallaCompleta(si));
        }

        @JavascriptInterface
        public void bordesLibres(boolean si) {
            runOnUiThread(() -> bordesParaJugar(si));
        }

        /** Abre el menú de compartir del teléfono con el texto que escribió el jugador. */
        @JavascriptInterface
        public void aviso(String titulo, String texto, String acciones, String rotulos) {
            Aviso.mostrar(MainActivity.this, titulo, texto, acciones.split("\\|"), rotulos.split("\\|"));
        }

        @JavascriptInterface
        public void avisoQuitar() {
            Aviso.quitar(MainActivity.this);
        }

        @JavascriptInterface
        public boolean avisoPermiso() {
            if (Build.VERSION.SDK_INT < 33) return true;
            if (checkSelfPermission("android.permission.POST_NOTIFICATIONS") == android.content.pm.PackageManager.PERMISSION_GRANTED) return true;
            runOnUiThread(() -> requestPermissions(new String[] {"android.permission.POST_NOTIFICATIONS"}, 41));
            return false;
        }

        @JavascriptInterface
        public void compartir(String texto) {
            Intent intent = new Intent(Intent.ACTION_SEND).setType("text/plain").putExtra(Intent.EXTRA_TEXT, texto);
            runOnUiThread(() -> startActivity(Intent.createChooser(intent, null)));
        }

        @JavascriptInterface
        public boolean lanDisponible() {
            return true;
        }

        @JavascriptInterface
        public void lanCrear(String nombre) {
            red.crear(nombre);
        }

        @JavascriptInterface
        public void lanBuscar() {
            red.buscar();
        }

        @JavascriptInterface
        public void lanParar() {
            red.parar();
        }

        @JavascriptInterface
        public void lanUnirse(String destino) {
            red.unirse(destino);
        }

        @JavascriptInterface
        public void lanEnviar(String id, String linea) {
            red.enviar(id, linea);
        }

        @JavascriptInterface
        public void lanCerrar(String id) {
            red.cerrar(id);
        }

        @JavascriptInterface
        public void lanSalir() {
            red.salir();
        }
    }

    /** Lo de la versión gratuita: compras y un anuncio por nivel. */
    private final class PuenteTienda extends Puente {
        @JavascriptInterface
        public void comprar(String sku) {
            tienda.comprar(sku);
        }

        @JavascriptInterface
        public void precios(String lista) {
            tienda.precios(lista);
        }

        @JavascriptInterface
        public void restaurar() {
            tienda.restaurar();
        }

        @JavascriptInterface
        public void anuncio() {
            tienda.anuncio();
        }

        @JavascriptInterface
        public void privacidadAnuncios() {
            tienda.privacidad();
        }
    }
}
