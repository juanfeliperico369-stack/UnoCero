// ===== Vida comercial 3 (1.4): certificación y métricas de videojuegos, y el negocio de las series =====
VC.push(
  { id: "cert", m: [2], y0: 1985, et: "pre", co: 0.015, cd: 99, mx: 1, n: (y) => (y < 2000 ? ["Aprobación del fabricante de la consola", "Console maker approval", "Approbation du constructeur", "Aprovação do fabricante do console"] : ["Certificación en las tiendas y consolas", "Store and console certification", "Certification consoles et boutiques", "Certificação nas lojas e consoles"]), d: ["Pruebas técnicas obligatorias antes de salir: menos errores el día del estreno.", "Mandatory technical checks before launch: fewer bugs on day one.", "Tests techniques obligatoires avant la sortie : moins de bugs le premier jour.", "Testes técnicos obrigatórios antes do lançamento: menos bugs no primeiro dia."], ef: (P) => ((P.a = cl((P.a || 50) + ri(1, 3), 0, 100)), (P.c = cl((P.c || 50) + 1, 0, 100)), ["Expectativa", P.E || 50]) },
  { id: "doblaje", m: [1], y0: 1960, et: "pos", co: 0.03, cd: 52, mx: 2, n: () => ["Doblaje y subtítulos para otros países", "Dubbing and subtitles abroad", "Doublage et sous-titres à l'étranger", "Dublagem e legendas para outros países"], d: ["La serie se emite en otros idiomas: nuevos públicos y nuevas ventas.", "The show airs in other languages: new audiences and sales.", "La série passe dans d'autres langues : nouveaux publics.", "A série passa em outros idiomas: novos públicos e vendas."], ef: (P) => (vcFans(vcG(P) / 2e4), vcCobra(P, vcG(P) * (0.05 + R() * 0.08) * vcQ(P))) },
  { id: "sindica", m: [1], y0: 1955, et: "pos", ed: 1, co: 0.005, cd: 999, mx: 1, n: () => ["Venta a otros canales (sindicación)", "Syndication to other channels", "Vente à d'autres chaînes", "Venda para outros canais"], d: ["Las reposiciones dan ingresos durante años.", "Reruns pay for years.", "Les rediffusions rapportent pendant des années.", "As reprises rendem por anos."], ef: (P) => vcCobra(P, vcG(P) * (0.08 + R() * 0.12) * vcQ(P)) },
  { id: "clips", m: [1, 0], y0: 2012, et: "mk", co: 0.01, cd: 8, mx: 4, n: () => ["Escenas cortas en redes", "Short clips on social media", "Extraits courts sur les réseaux", "Cenas curtas nas redes"], d: ["Los mejores momentos circulan solos y traen espectadores.", "The best moments spread and bring viewers.", "Les meilleurs moments circulent et attirent des spectateurs.", "Os melhores momentos circulam e trazem espectadores."], ef: (P) => (vcSube(P, 0.14, 3), vcFans(vcB(P) / 1800)) },
  { id: "podcast", m: [1], y0: 2015, et: "mk", co: 0.01, cd: 26, mx: 2, n: () => ["Pódcast oficial de la serie", "Official companion podcast", "Podcast officiel de la série", "Podcast oficial da série"], d: ["El elenco comenta cada capítulo: los fans se quedan hasta el final.", "The cast discusses each episode: fans stay to the end.", "La troupe commente chaque épisode : les fans restent.", "O elenco comenta cada episódio: os fãs ficam até o fim."], ef: (P) => (vcSube(P, 0.08, 6), vcFans(vcB(P) / 3000)) },
  { id: "reunion", m: [1, 3], y0: 1990, et: "arc", ed: 10, co: 0.04, cd: 260, mx: 1, n: () => ["Reunión del elenco", "Cast reunion special", "Retrouvailles de la troupe", "Reencontro do elenco"], d: ["Un especial con el elenco original: nostalgia y titulares.", "A special with the original cast: nostalgia and headlines.", "Une émission avec la troupe d'origine : nostalgie et gros titres.", "Um especial com o elenco original: nostalgia e manchetes."], ef: (P) => (vcFans(vcG(P) / 1e4), vcCobra(P, vcG(P) * (0.04 + R() * 0.08) * vcQ(P))) },
);

// Métricas de jugadores en la ficha de un videojuego estrenado (solo se muestran: no cambian la partida)
function vcMetH(P) {
  if (!S || !P || P.m != 2 || P.rvo || P.id < 0 || P.st < 3 || vcNow() < 1995) return "";
  const n = (P.vc && P.vc.n) || {},
    precio = vcNow() < 2010 ? 50 : 60,
    tot = Math.round(vcG(P) / precio),
    vivo = (n.vivo | 0) + (n.temp | 0) + (n.evento | 0),
    r1 = cl(0.25 + (P.a || 50) / 250, 0.2, 0.7),
    r30 = cl(0.03 + (P.a || 50) / 600 + vivo * 0.015, 0.02, 0.4),
    mau = Math.round(tot * r30 * Math.exp(-vcEdad(P) / (3 + vivo))),
    t = (e, en, f, p) => `<span translate="no">${tx4(e, en, f, p)}</span>`,
    fila = (a, b) => `<div class="fila"><span>${a}</span><b translate="no">${b}</b></div>`,
    tip = vivo
      ? tx4("Tus actualizaciones mantienen viva a la comunidad.", "Your updates keep the community alive.", "Tes mises à jour font vivre la communauté.", "Suas atualizações mantêm a comunidade viva.")
      : tx4("Sin contenido nuevo los jugadores se van; prueba una actualización o un evento.", "Without new content players leave; try an update or an event.", "Sans contenu nouveau, les joueurs partent ; essaie une mise à jour ou un événement.", "Sem conteúdo novo os jogadores saem; tente uma atualização ou um evento.");
  if (!(tot > 0)) return "";
  return `<div class="c vc-c"><div class="k"><h3 style="margin:0">${t("Métricas de jugadores", "Player metrics", "Statistiques des joueurs", "Métricas de jogadores")}</h3></div>${fila(t("Jugadores en total", "Total players", "Joueurs au total", "Jogadores no total"), nfc(tot))}${fila(t("Vuelven al día siguiente", "Return next day", "Reviennent le lendemain", "Voltam no dia seguinte"), Math.round(r1 * 100) + "%")}${fila(t("Siguen al mes", "Still playing after a month", "Jouent encore après un mois", "Continuam após um mês"), Math.round(r30 * 100) + "%")}${fila(t("Activos este mes", "Active this month", "Actifs ce mois-ci", "Ativos este mês"), nfc(mau))}<div class="m" translate="no">${esc(tip)}</div></div>`;
}
V37.ficha.push((P) => vcMetH(P));
