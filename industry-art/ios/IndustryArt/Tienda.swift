import Foundation
import StoreKit
import WebKit

/// Compras de la App Store (StoreKit 2). Mismo contrato que Tienda.java en Android:
/// el juego pide {comprar: sku} o {restaurar: 1} y recibe iaPrecios, iaCompra o iaTiendaMsg.
/// Los productos se crean en App Store Connect con el id "com.onezero.industryart." + sku.
final class Tienda: NSObject, WKScriptMessageHandler {
    private let prefijo = "com.onezero.industryart."
    private let js: (String) -> Void
    private var escucha: Task<Void, Never>?

    init(js: @escaping (String) -> Void) {
        self.js = js
        super.init()
        escucha = Task { [weak self] in
            for await r in Transaction.updates {
                if case .verified(let t) = r { await self?.entregar(t) }
            }
        }
        Task { [weak self] in
            try? await Task.sleep(nanoseconds: 2_000_000_000)
            await self?.restaurar()
        }
    }

    deinit { escucha?.cancel() }

    func userContentController(_ c: WKUserContentController, didReceive message: WKScriptMessage) {
        guard let d = message.body as? [String: Any] else { return }
        if let sku = d["comprar"] as? String, sku.range(of: "^[a-z0-9_.]{1,60}$", options: .regularExpression) != nil {
            Task { await comprar(sku) }
        } else if d["restaurar"] != nil {
            Task {
                try? await AppStore.sync()
                await restaurar()
            }
        }
    }

    @MainActor private func comprar(_ sku: String) async {
        do {
            guard let p = try await Product.products(for: [prefijo + sku]).first else { return llamar("iaTiendaMsg", "sin") }
            switch try await p.purchase() {
            case .success(.verified(let t)): await entregar(t)
            case .success(.unverified): llamar("iaTiendaMsg", "error")
            case .pending: llamar("iaTiendaMsg", "espera")
            case .userCancelled: break
            @unknown default: break
            }
        } catch {
            llamar("iaTiendaMsg", "error")
        }
    }

    @MainActor private func entregar(_ t: Transaction) async {
        if t.revocationDate == nil { avisar([corto(t.productID)], nueva: true, quita: false) }
        await t.finish()
        if t.revocationDate != nil { await restaurar() }
    }

    @MainActor private func restaurar() async {
        var skus: [String] = []
        for await r in Transaction.currentEntitlements {
            if case .verified(let t) = r, t.revocationDate == nil { skus.append(corto(t.productID)) }
        }
        avisar(skus, nueva: false, quita: true)
    }

    private func corto(_ id: String) -> String { id.hasPrefix(prefijo) ? String(id.dropFirst(prefijo.count)) : id }

    private func avisar(_ skus: [String], nueva: Bool, quita: Bool) {
        let o: [String: Any] = ["skus": skus, "nueva": nueva ? 1 : 0, "quita": quita ? 1 : 0]
        if let d = try? JSONSerialization.data(withJSONObject: o), let s = String(data: d, encoding: .utf8) { llamar("iaCompra", s) }
    }

    private func llamar(_ f: String, _ dato: String) {
        guard let d = try? JSONSerialization.data(withJSONObject: [dato]), let s = String(data: d, encoding: .utf8) else { return }
        js("window.\(f) && window.\(f).apply(null, \(s))")
    }
}
