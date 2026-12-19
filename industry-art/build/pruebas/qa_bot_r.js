const BOT = {
  esp: 0,
  EST: {
    prudente: { n: 1, nx: 6, cpf: 6, br: 0.85, min: 0.2, caja: 0.3, mk: 1, ag: 6, cines: 0, inf: 1, fest: 1, pel: 0.6 },
    normal: { n: 2, nx: 14, cpf: 4, br: 1, min: 0.2, caja: 0.4, mk: 1, ag: 4, cines: 0, inf: 1, fest: 1 },
    agresiva: { n: 3, nx: 20, cpf: 3, br: 1.6, min: 0.3, caja: 0.5, mk: 2, ag: 2, cines: 1, inf: 1, fest: 1 },
  },
  nueva(o) {
    S = mkGame({
      fn: "Bot",
      pn: "Bot " + o.est,
      sn: "Estudio Bot",
      sp: [1, 0, 3],
      tier: 50,
      tg: "Normal - Normal",
      ind: 3,
      vis: 2,
      pu: 0,
      lg: { s: 8, c: 6, b: 14, t: 3, f: 1 },
      cap: 1,
      y0: o.y0,
      sede: o.sede || 0,
      sd: o.sd,
      esc: 1,
      df: o.df == null ? 1 : o.df,
    });
    S.med = 0;
    BOT.esp = 0;
    S.cash = S.cap0 = Math.round((o.cap || capSug(o.y0)) * ipcR(o.y0));
    S.hist = [S.cash];
    ini(S);
    S.bot = 1;
    S.tp = 1;
    S.cf = 0;
    deudaSemilla(o.df == null ? 1 : o.df, 13);
    return S;
  },
  medio() {
    if (BOT.solo != null && yr() >= MD[BOT.solo][2]) return BOT.solo;
    const y = yr(),
      w = [0.36, 0.14, 0.14, 0.1, 0.12, 0.14].map((p, i) => (y >= MD[i][2] && (i != 1 || y >= 1950) ? p * Math.pow(BOT.roiM(i), 2) : 0)),
      t = sum(w, (x) => x);
    let r = R() * t;
    for (let i = 0; i < 6; i++) {
      r -= w[i];
      if (r <= 0 && w[i]) return i;
    }
    return y >= 1895 ? 0 : 3;
  },
  roiM(m) {
    if (!BOT.rc || BOT.rc.t != S.t) BOT.rc = { t: S.t, v: {} };
    if (BOT.rc.v[m] != null) return BOT.rc.v[m];
    const L = S.pj.filter((p) => p.m == m && p.st == 4 && p.cost > 0).slice(-8);
    return (BOT.rc.v[m] = L.length < 3 ? 1 : cl(sum(L, (p) => (p.earn || 0) + (p.vg || 0)) / sum(L, (p) => p.cost), 0.25, 1.5));
  },
  niv: [0, 0, 0, 0, 0],
  crear(E, forzar) {
    let m = BOT.medio();
    if (E.pel && yr() >= 1895 && m >= 3 && R() < E.pel) m = 0;
    const res =
        banDeuda() * 0.15 +
        sum(
          S.tl.filter((t) => t.ex && !t.ret),
          (t) => sal(t),
        ) *
          0.5,
      r0 = R();
    const presu = (m2) => {
      const tb2 = TB(m2),
        lim2 = Math.max(0, S.cash - res) * (forzar ? 0.8 : S.cash < tb2 * 3 ? Math.max(E.caja, 0.5) : E.caja);
      let b2 = Math.min(E.br * (0.85 + r0 * 0.3), lim2 / (tb2 * 1.45));
      if (m2 == 3) b2 = Math.min(b2, 1.1);
      return b2;
    };
    let br = presu(m);
    if (br < (forzar ? 0.08 : E.min)) {
      const alt = [0, 1, 2, 3, 4, 5]
        .filter((x) => x != m && yr() >= MD[x][2] && (x != 1 || yr() >= 1950) && presu(x) >= E.min)
        .sort((a2, b3) => BOT.roiM(b3) - BOT.roiM(a2));
      if (alt.length && BOT.roiM(alt[0]) >= 0.8) {
        m = alt[0];
        br = presu(m);
      } else return false;
    }
    const tbm = TB(m);
    const gl = sp(MD[m][5]),
      pop = gl.map((g, i) => [i, (S.gd[g] || 50) + R() * 30]).sort((a, b) => b[1] - a[1]);
    W = {
      m,
      g: [pop[0][0]].concat(R() < 0.5 ? [pop[1][0]] : []),
      tone: ri(0, 9),
      pr: 4,
      age: pk([0, 1, 2, 2, 2, 3, 6]),
      cx: ri(1, 3),
      fx: m == 0 ? ri(0, 2) : 0,
      ai: 0,
      ln: 50,
      cs: 3,
      mc: -1,
      ty: [0],
      sb: [],
      tm: [ri(0, DX.tm.length - 1)],
      pa: [ri(0, DX.pa.length - 1)],
      ar: [ri(0, 9)],
      cr: [],
      rl: 1,
      ep: 9,
      cy: -1,
      fk: FKD,
      crew: {},
      nm: ttlR(),
      bv: BVk(br),
    };
    W.crew = eqRec(m, BD());
    if (MD[m][1].some((r) => W.crew[r] == null)) return false;
    const P = producir();
    if (typeof P == "string") return false;
    MD[m][1].forEach((r) => {
      const t = S.tl[P.crew[r]];
      if (t && !t.you) BOT.niv[nivel(t)]++;
    });
    return true;
  },
  lanzar(P, E) {
    const L = MK.map((x, i) => i).filter((i) => mkOk(i) && !([4, 10, 11].includes(i) && P.m != 0));
    let mk = mkBasico(P.m);
    const cr = {};
    L.forEach((i) => {
      cr[i] = mkCost(i, P.m, P) / mkReach(i, P);
    });
    if (E.mk >= 1)
      L.filter((i) => !mk.includes(i))
        .sort((a, b) => cr[a] - cr[b])
        .slice(0, E.mk == 2 ? 9 : 1)
        .forEach((i) => {
          if (mkTot(mk.concat([i]), P) < Math.max(0, S.cash) * 0.25) mk.push(i);
        });
    while (mk.length && mkTot(mk, P) > Math.max(0, S.cash) * 0.5) mk.pop();
    let bk = 2,
      bs = -1000000000;
    for (let k = 2; k <= 12; k++) {
      const t = S.t + k,
        c = compSem(t, P.m),
        s = tempW(t, P.m) - (c.lvl < 0 ? 0.05 : c.peso * 0.06) - k * 0.004;
      if (s > bs) {
        bs = s;
        bk = k;
      }
    }
    PL = { id: P.id, mk, rf: 0, roy: 45, k: bk };
    const c = mkTot(mk, P);
    if (c > S.cash) PL.mk = [];
    gasta("marketing", mkTot(PL.mk, P));
    P.mkc = Math.round(mkTot(PL.mk, P));
    P.mk = PL.mk.slice();
    P.mkh = PL.mk.reduce((x, i) => x + MK[i][2], 0);
    if (P.m == 0 && S.cash > prmC(0, P) * 20) {
      P.pro = [0];
      gasta("marketing", prmC(0, P));
      P.fxh = (P.fxh || 0) + PRM[0][3];
    }
    if (P.m == 0) P.fz = [yr() >= 1976 ? 1 : 0, 1];
    P.rf = 1;
    P.roy = 45;
    P.rt = S.t + PL.k;
    P.cost = P.paid + P.mkc;
    P.E = expect(P, P.mk);
    P.st = 2;
  },
  decidir(E) {
    const w = wk();
    while (S.dlm && S.dlm.length) {
      const d = S.dlm.shift(),
        P = pj(d.id);
      if (P) DIL[d.k][R() < 0.5 ? 1 : 2][1](P);
    }
    if (S.evp != null) {
      const en = (EVT[S.evp] || {}).n;
      evElige(
        S.evp == 4 && S.cash < sal(S.tl[0]) * 20
          ? 1
          : en == "Un gigante quiere comprar parte de tu estudio"
            ? S.cash < 0
              ? 0
              : 1
            : R() < 0.6
              ? 0
              : 1,
      );
    }
    if (S.qb) {
      const o2 = qbOk();
      qbRes(o2.soc ? 2 : o2.res ? 1 : 0);
      BOT.qb = (BOT.qb | 0) + 1;
    }
    if (S.socX) {
      const s2 = S.soc;
      if (s2 && S.cash > socPrecio() * 1.5) {
        capital(-socPrecio());
        S.soc = null;
      } else if (s2 && s2.p + 0.1 < 0.5) {
        s2.p = Math.round((s2.p + 0.1) * 100) / 100;
        s2.pac = 55;
      } else S.over = 2;
      S.socX = 0;
    }
    if (S.junX) {
      if (S.jun) {
        S.jun.pac = 55;
        S.pop = cl(S.pop - 4);
        S.rct = S.t + 52;
      }
      S.junX = 0;
    }
    if (S.hvp) {
      S.hvp = 0;
      const hw = mwAct().find((x) => x.k == "huelga");
      if (hw && S.cash > hacCosto() * 3) {
        gasta("salarios", hacCosto());
        S.hac = hw.h;
      }
    }
    if (S.idq && S.idq.x <= S.t + 6) S.idq = null;
    if (S.atr) atrRes(S.ow.some((x) => x) ? 0 : 1);
    S.cer = [];
    S.gq = [];
    if (S.ys) S.ys.seen = 1;
    if (S.cash < 0 && S.pj.some((p) => p.st >= 1 && p.st <= 3) && banDeuda() < TB(medBase()) * 0.6) {
      const b = banMejor();
      if (b >= 0) {
        const n = Math.min(credLim(b), -S.cash * 1.3 + TB(medBase()) * 0.05);
        if (n > 0) banPresta(b, n, 3, "para llegar al estreno");
      }
    }
    S.pj.forEach((P) => {
      if (P.st == 1) BOT.lanzar(P, E);
    });
    const ult = S.pj.filter((p) => p.st == 4 && p.cost > 0).slice(-12),
      roi = ult.length >= 6 ? sum(ult, (p) => p.earn) / sum(ult, (p) => p.cost) : 1.2;
    const tbm = TB(BOT.medio()),
      act2 = S.pj.filter((p) => p.st < 3).length;
    const nMax =
      S.cash < tbm * 3
        ? 1
        : Math.max(E.n, Math.min(E.nx, Math.floor(Math.max(0, S.cash) / (tbm * E.cpf)), roi < 1.1 ? Math.max(E.n, act2 - 1) : 99));
    if (enProd() >= sedeCap() && SEDE[(S.sdN | 0) + 1] && S.cash > sedeCosto((S.sdN | 0) + 1) * 4 && nMax > sedeCap()) sedeSube();
    if (act2 < nMax && S.cash > 0 && (S.t % 4 == 0 || act2 == 0)) {
      let ok = BOT.crear(E, act2 == 0 && BOT.esp > 26),
        k = 1;
      while (ok && k < 1 + Math.floor(nMax / 6) && act2 + k < nMax) {
        ok = BOT.crear(E);
        k++;
      }
      BOT.esp = k > 1 || ok || act2 > 0 ? 0 : BOT.esp + 1;
    }
    if (S.cand && S.cand.length) {
      let b = 0;
      S.cand.forEach((c, i) => {
        if (c.lv > S.cand[b].lv) b = i;
      });
      stfToma(b);
      S.candV = 0;
    }
    if (w == 12 && E.inf && !S.rcl && (S.stf || []).length < STC[S.sdN | 0] && S.cash > stfBase() * 60) {
      const r = [0, 2, 1, 3, 4].find((q) => !stf(q));
      if (r != null) stfBusca(r, 1);
    }
    if (w == 30 && E.inf) {
      const p = (S.stf || []).find((x) => x.lv < 70 && !x.tw);
      if (p && S.cash > stfBase() * 80) {
        gasta("academia", Math.round(stfBase() * (1 + p.lv / 25)));
        p.tw = 4;
      }
    }
    S.avE = null;
    S.ofA = null;
    S.hrV = 0;
    S.prj = [];
    if (w % 4 == 0) {
      S.rsq = S.rsq || [];
      if (S.rsq.length < teCupo()) {
        const i = TE.findIndex(
          (e, k) => !S.tech[k] && !S.rsq.some((r) => r.i == k) && yr() >= e[0] - 2 && S.cash > tcx(k) * (E.inf ? 20 : 60),
        );
        if (i >= 0) {
          gasta("infra", tcx(i));
          S.rsq.push({ i, w: teSem(i) });
        }
      }
      const f = teFalta(BOT.medio())[0],
        lr = teLicR();
      if (f != null && lr != null && S.cash > tcx(f) * (E.inf ? 10 : 30)) {
        gasta("infra", Math.round(tcx(f) * 0.4));
        S.tech[f] = "l";
      }
    }
    if (E.fest && S.t % 1 == 0) {
      const C = convAct();
      if (C.length) {
        const L = S.pj.filter(convOk).sort((a, b) => (b.E || 50) - (a.E || 50));
        C.forEach((e) => {
          const k = e.n + "@" + yr();
          [0, 2].forEach((i) => {
            if (L[0] && (L[0].br || 1) >= 0.6 && S.cash > TB(L[0].m) * 2) convUsa(k, L[0], i);
          });
        });
      }
    }
    if (w == 2 && E.fest)
      S.pj
        .filter((p) => elg(p) && p.c >= 70 && p.cmp != yr())
        .forEach((p) => {
          const c = Math.round((p.cost || 0) * 0.01);
          if (S.cash > c * 30) {
            gasta("eventos", c);
            p.cmp = yr();
          }
        });
    if (w == 23 && E.fest)
      S.pj.filter(elg).forEach((p) => {
        const i = ri(0, 5),
          c = Math.round((p.cost || 0) * 0.005);
        if (S.cash > c * 50) {
          const L = (S.pst[i] = S.pst[i] || []);
          if (!L.includes(p.id)) {
            L.push(p.id);
            gasta("eventos", c);
          }
        }
      });
    if (w == 1)
      S.tl.forEach((t) => {
        if (t.ex && S.t - (t.uj == null ? -999 : t.uj) > 52) t.ex = 0;
      });
    if (w == 10) {
      if (E.ag)
        CY.map((c, i) => i)
          .filter((i) => !S.ag[i] && !S.ow[i])
          .sort((a, b) => CY[b][2] - CY[a][2])
          .slice(0, 3)
          .forEach((i) => {
            const p = agf(i);
            if (S.cash > p * E.ag) {
              gasta("distribucion", p);
              S.ag[i] = 1;
            }
          });
      if (E.cines) {
        const i = CY.map((c, k) => k)
          .filter((k) => !S.ow[k])
          .sort((a, b) => CY[b][2] - CY[a][2])[0];
        if (i != null && S.cash > thc(i) * 4 && !S.atr) {
          capital(-thc(i));
          S.ow[i] = 1;
        }
      }
      if (E.inf)
        for (let i = 0; i < IX.length; i++) {
          const l = S.inf[i] | 0;
          if (l < 3 && !ixPista(i) && S.cash > px(i, l) * 25) {
            gasta("infra", px(i, l));
            S.inf[i] = l + 1;
            break;
          }
        }
      if (E.inf && yr() >= 1955 && !(S.pq || []).length && S.cash > pqCosto(0) * 15) {
        capital(-pqCosto(0));
        S.pq = [{ r: S.reg, l: 1, y: yr(), f: frList().slice(0, 2) }];
      }
      if (E.inf && Object.keys(S.sds || {}).length < 2 && S.cash > sdCosto(10) * 30) {
        const c2 = [10, 22, 20, 5].find((c) => c != S.sede && !(S.sds || {})[c]);
        if (c2 != null) {
          capital(-sdCosto(c2));
          S.sds = S.sds || {};
          S.sds[c2] = 1;
        }
      }
      if (E.inf && (S.tfa | 0) < 3 && S.cash > tfCosto() * 40) {
        capital(-tfCosto());
        S.tfa = (S.tfa | 0) + 1;
      }
    }
  },
  async correr(o) {
    o = Object.assign({ sd: "BOT-1", y0: 1900, y1: 2150, est: "normal" }, o || {});
    const E = BOT.EST[o.est],
      t0 = performance.now(),
      errs = [],
      yrsI = [],
      asis = {};
    BOT.nueva(o);
    BOT.niv = [0, 0, 0, 0, 0];
    BOT.ar = [0, 0, 0, 0, 0, 0];
    BOT.esp = 0;
    BOT.qb = 0;
    const rx = {},
      rc0 = rvCerrar;
    rvCerrar = function (e) {
      if (e.m == 0 && e.br) {
        const k = Math.floor(e.y / 10) * 10,
          z = (rx[k] = rx[k] || [0, 0, 0]);
        z[0] += e.g / (e.bud / e.br);
        z[1]++;
        z[2] += e.g / e.bud;
      }
      return rc0(e);
    };
    let semanas = 0,
      peorAnio = 0,
      ta = performance.now(),
      nAsis = 0,
      sAsis = 0;
    while (yr() < o.y1 && !S.over) {
      try {
        BOT.decidir(E);
        step();
        semanas++;
      } catch (e) {
        errs.push(
          yr() +
            " S" +
            wk() +
            ": " +
            (e && e.message ? e.message : e) +
            (errs.length
              ? ""
              : " @ " +
                String(e && e.stack)
                  .split("\n")
                  .slice(1, 4)
                  .join(" | ")),
        );
        if (errs.length > 20) break;
      }
      const K = S.mk[0];
      if (K.ar) {
        for (let r = 0; r < 6; r++) {
          BOT.ar[r] += K.ar[r] / Math.max(1, pobR(r, yr()));
        }
        nAsis++;
      }
      if (wk() == 1) {
        const d = performance.now() - ta;
        ta = performance.now();
        peorAnio = Math.max(peorAnio, d);
        yrsI.push({ y: yr(), caja: S.cash, cajaR: S.cash * hoyF(yr()), cls: S.cls, cuota: cuota3().s });
        if (nAsis)
          asis[yr() - 1] = BOT.ar
            .map((x) => Math.round((x / nAsis) * 10000) / 10000)
            .concat([Math.round((S.mk[0].hy.length ? S.mk[0].hy[S.mk[0].hy.length - 1].t : 0) / 100000000) / 10]);
        BOT.ar = [0, 0, 0, 0, 0, 0];
        nAsis = 0;
      }
    }
    const ms = performance.now() - t0,
      F = S.pj.filter((p) => p.m == 0 && p.st == 4 && !p.rr && p.cost > 0),
      mult = F.map((p) => p.gross / p.cost).sort((a, b) => a - b);
    const med = mult.length ? mult[Math.floor(mult.length / 2)] : 0,
      sob5 = mult.length ? mult.filter((x) => x > 5).length / mult.length : 0,
      pier = F.length ? F.filter((p) => p.earn < p.cost).length / F.length : 0;
    const cr = (a, b) => {
      const A = yrsI.find((x) => x.y == a),
        B = yrsI.find((x) => x.y == b);
      return A && B && A.cajaR > 0 && B.cajaR > 0 ? Math.pow(B.cajaR / A.cajaR, 1 / (b - a)) - 1 : null;
    };
    const L = yrsI.filter((x) => x.cajaR > 0),
      crec = L.length > 10 ? Math.pow(L[L.length - 1].cajaR / L[0].cajaR, 1 / (L[L.length - 1].y - L[0].y)) - 1 : null;
    const maxC = S.sh.reduce((a, x) => Math.max(a, Math.max.apply(null, x.s)), 0);
    rvCerrar = rc0;
    let tam = 0;
    try {
      const p = await empaquetar(S);
      tam = p.d.length;
    } catch (e) {
      errs.push("guardado: " + e.message);
    }
    return {
      cajaQuinq: yrsI.filter((x) => x.y % 5 == 0).map((x) => [x.y, Math.round(x.cajaR / 1000000), Math.round(x.cuota * 1000) / 10, x.cls]),
      porMedio: MD.map((x, i) => [
        x[0],
        S.pj.filter((p) => p.m == i && !p.rr).length,
        Math.round(
          (sum(
            S.pj.filter((p) => p.m == i && p.cost),
            (p) => p.gross / p.cost,
          ) /
            Math.max(1, S.pj.filter((p) => p.m == i && p.cost).length)) *
            100,
        ) / 100,
      ]),
      motor: S.mot ? S.mot.n : 0,
      banda: S.band ? (S.band.sep ? "separada" : S.band.r) : "-",
      catalogo: S.pj.filter((p) => p.cat).length,
      sd: o.sd,
      est: o.est,
      y0: o.y0,
      y1: yr(),
      quiebra: S.over ? 1 : 0,
      errores: errs,
      semanas,
      msSemana: semanas ? ms / semanas : 0,
      peorAnioMs: peorAnio,
      msTotal: ms,
      guardadoKB: tam / 1024,
      obras: F.length,
      multMediano: med,
      sobre5: sob5,
      pierden: pier,
      crecReal: crec,
      crec50: cr(o.y0 + 1, o.y0 + 51),
      premios: S.awT,
      premiosPct: S.awT[0] ? S.awT[1] / S.awT[0] : 0,
      aniosMajor: S.ymaj != null ? S.ymaj - o.y0 : null,
      rivalesQuiebran: S.rvq | 0,
      rivalesFusiones: S.rvf | 0,
      rivalesNacen: S.rv.filter((r) => r.nuevo).length,
      rivalesVivos: rvVivos().length,
      eventosDecada: S.evN || {},
      quiebrasBot: BOT.qb | 0,
      socio: S.soc ? Math.round(S.soc.p * 100) : 0,
      puntaje: csc(),
      construcciones: IX.filter((x, i) => cnv(i)).length,
      inventos: Object.keys(S.tech).length,
      parques: (S.pq || []).length,
      cuotaMax: maxC,
      antimonopolio: S.atrN | 0,
      rivalesGTB: Object.keys(rx).map((k) => [
        +k,
        Math.round((rx[k][0] / rx[k][1]) * 100) / 100,
        Math.round((rx[k][2] / rx[k][1]) * 100) / 100,
        rx[k][1],
      ]),
      recorrido: (() => {
        const L = S.pj.filter((p) => p.cv && p.rev && p.vn && p.vn.some((v) => v.g > 0) && p.aw.length);
        return { completas: L.length, ejemplo: L[0] ? L[0].n + " \u00B7 " + L[0].aw[0] : "" };
      })(),
      cajaFinal: S.cash,
      nivelesContratados: BOT.niv.slice(),
      oficina: (S.stf || []).map((x) => STF[x.r][0] + " " + x.lv),
      generacion: S.gen || 1,
      avatar: yo().n + " \u00B7 " + yo().age,
      cajaFinalHoy: S.cash * hoyF(yr()),
      clase: S.cls,
      talentos: S.tl.length,
      asistencia: asis,
      anios: yrsI.filter((x, i) => i % 10 == 0),
    };
  },
  reglas() {
    const ok = [],
      f = (n, c, d) => ok.push([n, !!c, d]);
    f("IPC 1850 = 25", ipc(1850) == 25, ipc(1850));
    f("IPC 1950 = 72,3", ipc(1950) == 72.3, ipc(1950));
    f("IPC 2025 = 967,5", ipc(2025) == 967.5, ipc(2025));
    f("$1 M de 2025 \u2248 $26.000 de 1850", Math.abs(1000000 * ipcR(1850) - 25840) < 500, Math.round(1000000 * ipcR(1850)));
    const P = (y) => Math.round(popu(y) / 1000000);
    f("Poblaci\u00F3n 1850 \u2248 1.262 M", Math.abs(P(1850) - 1262) < 15, P(1850));
    f("Poblaci\u00F3n 1900 \u2248 1.650 M", Math.abs(P(1900) - 1650) < 20, P(1900));
    f("Poblaci\u00F3n 2024 \u2248 8.161 M", Math.abs(P(2024) - 8161) < 50, P(2024));
    f("Pico \u2248 10.300 M hacia 2085", Math.abs(P(2085) - 10303) < 80, P(2085));
    f("2150 escenario medio \u2248 9.600 M", Math.abs(P(2150) - 9600) < 80, P(2150));
    const e = edades(0, 2024);
    f("Edades suman 100 %", Math.abs(e.reduce((a, x) => a + x, 0) - 1) < 1e-9, e);
    const pd = (n) => PD.find((x) => x[0] == n);
    f("Frankenstein libre desde 1922 (vida + 70)", pd("Frankenstein")[5] == 1922, pd("Frankenstein")[5]);
    f("Dr\u00E1cula libre desde 1983", pd("Dr\u00E1cula")[5] == 1983, pd("Dr\u00E1cula")[5]);
    f("Sherlock libre desde 2001", pd("Estudio en escarlata (Sherlock Holmes)")[5] == 2001, 2001);
    f("Poblaci\u00F3n 1700 \u2248 660 M", Math.abs(P(1700) - 664) < 30, P(1700));
    f("Poblaci\u00F3n 2300 entre 4.000 y 12.000 M", P(2300) > 4000 && P(2300) < 12000, P(2300));
    f(
      "Clasificaciones sin cambios (G a N)",
      AG.map((x) => x[0]).join(",") == "G,PG,PG-13,16,NC-17,18,R,X,N",
      AG.map((x) => x[0]).join(","),
    );
    const nd = PD.filter((x) => x[2] >= 1720 && x[5] <= x[2] && !/Leyenda|tradici|Mitolog|Anónimo/i.test(x[1])).map((x) => x[0]);
    f("Obras de autor desde 1720 nacen con derechos", nd.length == 0, nd.join(", "));
    f(
      "Obras de dominio p\u00FAblico con fecha entre 1600 y 2300",
      PD.every((x) => x[2] <= 2300),
      PD.length,
    );
    f("Diccionario ingl\u00E9s completo", Object.keys(ENX).length > 6000, Object.keys(ENX).length);
    return ok;
  },
};
const BOT37 = { tv: 0, sv: 0, pir: 0, inv: 0, cas: 0 };
function botSinPintar(f) {
  const p0 = pg;
  pg = () => {};
  try {
    return f();
  } finally {
    pg = p0;
  }
}
function botPirateria(E) {
  const x = pirS();
  if (yr() >= 2003 && x.est != 5) x.est = 5;
  else if (yr() >= 1980 && yr() < 2003 && sum(x.perdA) > TB(0) * 0.3 && !x.est) x.est = 1;
  const perd = Math.max(sum(x.perdA), (sum(x.perd) * 52) / Math.max(4, wk()));
  if (S.t < x.cd || !pirObras().length || S.cash < pirCosto() * 40 || perd < pirCosto() * 20) return;
  ACT["piro"]();
  const o = x.op;
  let g = 0;
  while (o && !o.fin && o.int > 0 && g++ < 30) {
    const vacio = new Set();
    o.ab.forEach((i) => {
      if (!o.c.some((z) => z.i == i) && !pirVec(i).some((j) => o.c.some((z) => z.i == j))) pirVec(i).forEach((j) => vacio.add(j));
    });
    let best = -1,
      bv = -1;
    for (let i = 0; i < PIRW * PIRH; i++) {
      if (o.ab.includes(i) || vacio.has(i)) continue;
      const v =
        (o.sos.includes(i) ? 100 : 0) +
        sum(
          pirVec(i).filter((j) => o.ab.includes(j) && !o.c.some((z) => z.i == j)),
          (j) => pirVec(j).filter((q) => o.c.some((z) => z.i == q)).length,
        ) +
        R();
      if (v > bv) {
        bv = v;
        best = i;
      }
    }
    if (best < 0) break;
    ACT["pirx"](best);
  }
  BOT37.pir++;
}
function bot37(E) {
  const w = wk(),
    y = yr();
  if (E.inf && y >= 1952 && y >= (BOT37.tvX || 0) && !S.cb.on && S.cash > cbCost() * 3 && S.t > 52) {
    ACT["cbon"]();
    if (S.cb.on) BOT37.tv = y;
  }
  if (S.cb.on) {
    const c = S.cb;
    if (w % 13 == 0) tvAuto(false);
    if (w % 4 == 0) {
      (c.ofPat || []).forEach((p, i) => {
        if ((c.pat || []).length < 4 && c.ult && c.ult.pf[p.f] >= p.meta * 1.05) ACT["tvpa"](i);
      });
      if ((c.ofNot || [])[0] && S.cash > c.ofNot[0].costo * 20) ACT["tvnt"](0);
      const g = TVG.filter((x) => y >= x[2] && cbPa().filter((z) => z == "g:" + x[0]).length >= 4 && tvNivel(x[0]) < 3)[0];
      if (g && S.cash > TB(1) * 0.03 * tvNivel(g[0]) * 30) ACT["tvup"](g[0]);
      if ((c.ofLic || [])[0] && S.cash > c.ofLic[0].p * 25 && (c.ofLic[0].A || 0) >= 60) ACT["tvlic"](0);
    }
    if (w % 2 == 0)
      Object.keys(c.ev || {}).forEach((k) => {
        const x = c.ev[k],
          e = tvEvDe(x.id);
        if (e && !x.own && x.riv == null && S.cash > x.p * 8 && x.p < tvEvValor(e) * 0.9) ACT["tvevb"](k);
      });
    if (c.ult && c.hist && c.hist.length > 52 && sum(c.hist.slice(-52), (h) => h.ing - h.gas) < -cbCost() * 0.5) {
      ACT["tvsell"]();
      BOT37.tvX = y + 10;
    }
  }
  if (E.inf && y >= 2010 && !S.sv.on && S.cash > svCost() * 3) {
    ACT["svon"]();
    if (S.sv.on) BOT37.sv = y;
  }
  if (S.sv.on) {
    const v = S.sv;
    if (w % 8 == 0 && svTitulos().length < 50 && S.cash > TB(0) * 3) ACT["svpaq"](yr() >= 2015 ? 1 : 0);
    if (w == 6 && !(v.lineas || []).length && S.cash > TB(0) * 4) ACT["svlin"](ri(0, SVPROV.length - 1));
    if (w == 20 && (v.reg || []).length < 3) {
      const r = [0, 1, 2, 3, 4, 5].filter((q) => !v.reg.includes(q)).sort((a, b) => SVREG[b] - SVREG[a])[0];
      if (r != null && S.cash > svCost() * 0.8 * SVREG[r] * 4) ACT["svreg"](r);
    }
    if (w == 30 && (v.srv || 1) < 3 && v.sb > 2e6 && S.cash > TB(0) * 6) ACT["svsrv"]();
  }
  if (w % 4 == 1 && E.inf) botPirateria(E);
  if (w == 20 && S.cash > TB(0) * 20) {
    const L = CIA.map((c, i) => ({ c, i, H: (S.ciaH || {})[i] || [] })).filter((x) => y >= x.c[1] && !(ciaFin(x.c) && y >= ciaFin(x.c) - 2) && x.H.length >= 6);
    const sc = (x) => x.H[x.H.length - 1] / Math.max(1, x.H[Math.max(0, x.H.length - 12)]);
    const pos = Object.keys(S.civ || {}).length,
      b = L.filter((x) => !(S.civ || {})[x.i] && x.c[4] <= 0.3).sort((a, b2) => sc(b2) - sc(a))[0];
    if (b && pos < 4) {
      INVP = 5;
      ACT["invb"]("c|" + b.i);
      BOT37.inv++;
    }
    Object.keys(S.civ || {}).forEach((i) => {
      const o = S.civ[i],
        p = (S.cia || {})[i] || 1,
        c = CIA[i];
      const k = p / o.p;
      if (k > 1.5 || k < 0.6 || (ciaFin(c) && y >= ciaFin(c) - 2)) ACT["invs"]("c|" + i + "|1");
    });
  }
  if (w == 40 && E.n >= 3 && casTope() > 0) {
    CASM = Math.round(casTope() * 0.2);
    try {
      ACT["csr"]("rojo");
    } finally {
      CASM = null;
    }
    BOT37.cas++;
  }
}
const botDec37 = BOT.decidir;
BOT.decidir = function (E) {
  botDec37.call(BOT, E);
  botSinPintar(() => bot37(E));
};
window.BOTX = () => ({
  tv: S.cb && S.cb.on ? { desde: BOT37.tv, rank: S.cb.ult ? S.cb.ult.rank : 0, aud: Math.round(S.cb.aud || 0), netoAnual: Math.round(sum((S.cb.hist || []).slice(-52), (h) => h.ing - h.gas)), alc: Math.round((S.cb.alc || 0) * 100) } : null,
  sv: S.sv && S.sv.on ? { desde: BOT37.sv, sb: S.sv.sb, netoSem: Math.round((S.sv.ingS || 0) - (S.sv.costS || 0)), tit: svTitulos().length } : null,
  pir: S.pir37 ? { ops: S.pir37.ops, inc: S.pir37.inc, perdA: Math.round(sum(S.pir37.perdA)) } : null,
  inv: Object.assign({ compras: BOT37.inv }, invCartera()),
  cas: S.casino ? { jug: S.casino.jug, bal: Math.round(S.casino.gan - S.casino.per) } : null,
  hof: S.hof ? { ob: S.hof.ob.length, pr: S.hof.pr.length } : null,
});
