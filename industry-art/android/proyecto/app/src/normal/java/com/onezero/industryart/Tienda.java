package com.onezero.industryart;

import android.app.Activity;
import android.webkit.WebView;

import com.android.billingclient.api.AcknowledgePurchaseParams;
import com.android.billingclient.api.BillingClient;
import com.android.billingclient.api.BillingClientStateListener;
import com.android.billingclient.api.BillingFlowParams;
import com.android.billingclient.api.BillingResult;
import com.android.billingclient.api.ConsumeParams;
import com.android.billingclient.api.PendingPurchasesParams;
import com.android.billingclient.api.ProductDetails;
import com.android.billingclient.api.Purchase;
import com.android.billingclient.api.QueryProductDetailsParams;
import com.android.billingclient.api.QueryPurchasesParams;
import com.google.android.gms.ads.AdError;
import com.google.android.gms.ads.AdRequest;
import com.google.android.gms.ads.FullScreenContentCallback;
import com.google.android.gms.ads.LoadAdError;
import com.google.android.gms.ads.MobileAds;
import com.google.android.gms.ads.interstitial.InterstitialAd;
import com.google.android.gms.ads.interstitial.InterstitialAdLoadCallback;
import com.google.android.ump.ConsentInformation;
import com.google.android.ump.ConsentRequestParameters;
import com.google.android.ump.UserMessagingPlatform;

import org.json.JSONArray;
import org.json.JSONException;
import org.json.JSONObject;

import java.util.ArrayList;
import java.util.Collections;
import java.util.List;

/** Compras de Google Play, consentimiento y un anuncio por nivel. La edición completa no lleva nada de esto. */
final class Tienda {
    private final Activity app;
    private final WebView web;
    private final BillingClient tienda;
    private final ConsentInformation permiso;
    private InterstitialAd anuncio;
    private boolean anunciosListos;
    private boolean cargando;
    private boolean pagado;

    Tienda(Activity app, WebView web) {
        this.app = app;
        this.web = web;
        pagado = app.getSharedPreferences("industryart", Activity.MODE_PRIVATE).getBoolean("todo", false);
        tienda = BillingClient.newBuilder(app)
                .enablePendingPurchases(PendingPurchasesParams.newBuilder().enableOneTimeProducts().build())
                .enableAutoServiceReconnection()
                .setListener((r, compras) -> {
                    if (r.getResponseCode() == BillingClient.BillingResponseCode.OK && compras != null) recibir(compras, true, false);
                    else if (r.getResponseCode() == BillingClient.BillingResponseCode.ITEM_ALREADY_OWNED) restaurar();
                    else if (r.getResponseCode() != BillingClient.BillingResponseCode.USER_CANCELED) js("iaTiendaMsg", "error");
                })
                .build();
        permiso = UserMessagingPlatform.getConsentInformation(app);
        conectar(this::restaurar);
        if (!pagado) pedirPermiso();
    }

    // ---------- Compras ----------
    private void conectar(Runnable luego) {
        if (tienda.isReady()) {
            luego.run();
            return;
        }
        tienda.startConnection(new BillingClientStateListener() {
            @Override
            public void onBillingSetupFinished(BillingResult r) {
                if (r.getResponseCode() == BillingClient.BillingResponseCode.OK) luego.run();
            }

            @Override
            public void onBillingServiceDisconnected() {
            }
        });
    }

    void comprar(String sku) {
        if (sku == null || !sku.matches("[a-z0-9_.]{1,60}")) return;
        if (!tienda.isReady()) {
            js("iaTiendaMsg", "sin");
            conectar(() -> { });
            return;
        }
        tienda.queryProductDetailsAsync(pedir(Collections.singletonList(sku)), (r, res) -> {
            List<ProductDetails> l = res.getProductDetailsList();
            if (l.isEmpty()) {
                js("iaTiendaMsg", "sin");
                return;
            }
            app.runOnUiThread(() -> tienda.launchBillingFlow(app, BillingFlowParams.newBuilder()
                    .setProductDetailsParamsList(Collections.singletonList(BillingFlowParams.ProductDetailsParams.newBuilder().setProductDetails(l.get(0)).build()))
                    .build()));
        });
    }

    void precios(String lista) {
        List<String> todos = new ArrayList<>();
        try {
            JSONArray a = new JSONArray(lista);
            for (int i = 0; i < a.length() && i < 400; i++) todos.add(a.getString(i));
        } catch (JSONException e) {
            return;
        }
        conectar(() -> {
            for (int i = 0; i < todos.size(); i += 20) {
                tienda.queryProductDetailsAsync(pedir(todos.subList(i, Math.min(todos.size(), i + 20))), (r, res) -> {
                    JSONObject o = new JSONObject();
                    for (ProductDetails d : res.getProductDetailsList()) {
                        ProductDetails.OneTimePurchaseOfferDetails x = d.getOneTimePurchaseOfferDetails();
                        try {
                            if (x != null) o.put(d.getProductId(), x.getFormattedPrice());
                        } catch (JSONException ignored) {
                        }
                    }
                    if (o.length() > 0) js("iaPrecios", o.toString());
                });
            }
        });
    }

    private static QueryProductDetailsParams pedir(List<String> skus) {
        List<QueryProductDetailsParams.Product> p = new ArrayList<>();
        for (String s : skus) p.add(QueryProductDetailsParams.Product.newBuilder().setProductId(s).setProductType(BillingClient.ProductType.INAPP).build());
        return QueryProductDetailsParams.newBuilder().setProductList(p).build();
    }

    void restaurar() {
        conectar(() -> tienda.queryPurchasesAsync(QueryPurchasesParams.newBuilder().setProductType(BillingClient.ProductType.INAPP).build(), (r, compras) -> {
            if (r.getResponseCode() == BillingClient.BillingResponseCode.OK) recibir(compras, false, true);
        }));
    }

    private void recibir(List<Purchase> compras, boolean nueva, boolean completa) {
        JSONArray skus = new JSONArray();
        boolean todo = false;
        for (Purchase c : compras) {
            if (c.getPurchaseState() != Purchase.PurchaseState.PURCHASED) {
                if (nueva) js("iaTiendaMsg", "espera");
                continue;
            }
            boolean apoyo = false;
            for (String s : c.getProducts()) {
                skus.put(s);
                if (s.startsWith("apoyo_")) apoyo = true;
                if (s.equals("todo")) todo = true;
            }
            // El apoyo se puede repetir (se consume); lo demás queda para siempre
            if (apoyo) tienda.consumeAsync(ConsumeParams.newBuilder().setPurchaseToken(c.getPurchaseToken()).build(), (r, t) -> { });
            else if (!c.isAcknowledged()) tienda.acknowledgePurchase(AcknowledgePurchaseParams.newBuilder().setPurchaseToken(c.getPurchaseToken()).build(), r -> { });
        }
        if (todo || completa) {
            pagado = todo;
            app.getSharedPreferences("industryart", Activity.MODE_PRIVATE).edit().putBoolean("todo", todo).apply();
        }
        try {
            js("iaCompra", new JSONObject().put("skus", skus).put("nueva", nueva ? 1 : 0).put("quita", completa ? 1 : 0).toString());
        } catch (JSONException ignored) {
        }
    }

    // ---------- Anuncios ----------
    private void pedirPermiso() {
        permiso.requestConsentInfoUpdate(app, new ConsentRequestParameters.Builder().build(),
                () -> UserMessagingPlatform.loadAndShowConsentFormIfRequired(app, e -> iniciarAnuncios()),
                e -> iniciarAnuncios());
        if (permiso.canRequestAds()) iniciarAnuncios();
    }

    /** Vuelve a abrir el formulario de privacidad de los anuncios (lo exige Google donde aplica). */
    void privacidad() {
        app.runOnUiThread(() -> UserMessagingPlatform.showPrivacyOptionsForm(app, e -> { }));
    }

    private void iniciarAnuncios() {
        app.runOnUiThread(() -> {
            if (anunciosListos || pagado || !permiso.canRequestAds()) return;
            anunciosListos = true;
            new Thread(() -> MobileAds.initialize(app, s -> app.runOnUiThread(this::cargar))).start();
        });
    }

    private void cargar() {
        if (cargando || anuncio != null || pagado) return;
        cargando = true;
        InterstitialAd.load(app, app.getString(R.string.anuncio_nivel), new AdRequest.Builder().build(), new InterstitialAdLoadCallback() {
            @Override
            public void onAdLoaded(InterstitialAd a) {
                cargando = false;
                anuncio = a;
            }

            @Override
            public void onAdFailedToLoad(LoadAdError e) {
                cargando = false;
            }
        });
    }

    /** Se llama al terminar la página de un nivel. Si no hay anuncio listo (sin conexión), el juego sigue de una vez. */
    void anuncio() {
        app.runOnUiThread(() -> {
            if (pagado || anuncio == null) {
                js("iaAnuncio", "");
                if (anunciosListos) cargar();
                return;
            }
            anuncio.setFullScreenContentCallback(new FullScreenContentCallback() {
                @Override
                public void onAdDismissedFullScreenContent() {
                    fin();
                }

                @Override
                public void onAdFailedToShowFullScreenContent(AdError e) {
                    fin();
                }

                private void fin() {
                    anuncio = null;
                    js("iaAnuncio", "");
                    cargar();
                }
            });
            anuncio.show(app);
        });
    }

    void destruir() {
        tienda.endConnection();
    }

    private void js(String f, String dato) {
        web.post(() -> web.evaluateJavascript("window." + f + " && window." + f + "(" + JSONObject.quote(dato) + ")", null));
    }
}
