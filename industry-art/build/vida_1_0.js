// Vida comercial: lo que la industria real hace con una obra antes y después del estreno.
// Origen: rama claude/industry-art-v40-final (src/mod/z_vida.js), adaptado a la 1.0 definitiva (1.0.1).
// Videojuegos: demo, preventa, beta, parches, expansiones y DLC, temporadas, eSports, suscripción, remasterizaciones.
// Música: sencillo previo, radio, videoclip, listas de reproducción, retos virales, remezclas, vinilo, sincronización, giras y mercancía.
// Libros, cine, series y teatro: bolsillo, audiolibro, libro digital, traducciones, reestrenos, ediciones de colección, formatos y traslados.
ING.vida = "Vida comercial de tus obras";
const vcT = (a) => tx4(a[0], a[1], a[2], a[3]);
const vcNow = () => yr();
const vcG = (P) => Math.max(0, (P.gR || 0) / hoyF(vcNow())) || Math.max(0, P.gross || 0);
const vcB = (P) => Math.max(1, ((P.bud || 0) * hoyF(P.y || vcNow())) / hoyF(vcNow()) || TB(P.m));
const vcMk = (P) => (S.mk[P.m] && S.mk[P.m].c ? S.mk[P.m].c.find((e) => e.id == P.id && e.o < 0) : null);
const vcEdad = (P) => vcNow() - (P.y || vcNow());
const vcQ = (P) => cl(((P.a || 50) + (P.c || 50)) / 160, 0.2, 1.25);
function vcSube(P, du, sem) {
  const e = vcMk(P);
  if (!e) return 0;
  e.u += du;
  if (sem) {
    e.mx = (e.mx || 52) + sem;
    e.minW = Math.max(e.minW || 0, e.s + Math.min(sem, 8));
  }
  return 1;
}
let VCX = null;
// Repetir la misma jugada muchas veces en un año rinde menos; lo viejo vende menos en tiendas y catálogos
function vcFat(id) {
  S.vcA = S.vcA || {};
  const L = (S.vcA[id] = (S.vcA[id] || []).filter((t) => S.t - t < 52));
  return 1 / (1 + 0.12 * L.length);
}
function vcCobra(P, v) {
  if (VCX) v *= VCX.f * (VCX.x.vj ? Math.exp(-vcEdad(P) / 12) : 1);
  v = Math.round(v);
  if (!(v > 0)) return 0;
  gana("vida", v);
  P.earn = (P.earn || 0) + v;
  P.vcG = (P.vcG || 0) + v;
  return v;
}
const vcFans = (n) => {
  n = Math.round(n);
  if (n > 0) S.fans = (S.fans || 0) + n;
  return n;
};
const vcGen = (P, re) => re.test((P.gn || []).join(" "));
// Catálogo: id, medios, años, etapa (pre: lista o en marketing · mk: en cartelera · pos: estrenada · arc: archivo), costo (parte del presupuesto actualizado), espera, máximo
const VCL = [
  // Antes del estreno en cine, series, videojuegos y teatro
  { id: "prueba", m: [0], y0: 1925, et: "pre", co: 0.02, cd: 99, mx: 1, n: () => ["Pase de prueba con público", "Test screening", "Projection test", "Sessão-teste com público"], d: ["Ves la reacción del público y ajustas el montaje.", "You see the audience's reaction and adjust the cut.", "Tu observes la réaction du public et ajustes le montage.", "Você vê a reação do público e ajusta a montagem."], ef: (P) => ((P.a = cl((P.a || 50) + ri(1, 4), 0, 100)), ["Expectativa", P.E || 50]) },
  { id: "panel", m: [0, 1, 2], y0: 1970, et: "pre", co: 0.015, cd: 99, mx: 1, n: () => ["Panel en una convención de fans", "Fan convention panel", "Panel dans une convention de fans", "Painel em convenção de fãs"], d: ["Avances y elenco frente a los fans más entusiastas.", "Previews and cast in front of the keenest fans.", "Extraits et casting devant les fans les plus passionnés.", "Prévias e elenco diante dos fãs mais animados."], ef: (P) => ((P.E = cl((P.E || 50) + 4, 0, 100)), vcFans(vcB(P) / 3000), ["Expectativa", P.E]) },
  { id: "previas", m: [3], y0: 1750, et: "pre", co: 0.01, cd: 99, mx: 1, n: () => ["Funciones de preestreno", "Preview performances", "Avant-premières", "Pré-estreias"], d: ["El elenco ajusta la obra noche a noche antes del estreno oficial.", "The cast polishes the show night after night before opening.", "La troupe peaufine le spectacle avant la première.", "O elenco ajusta a peça noite após noite antes da estreia."], ef: (P) => ((P.a = cl((P.a || 50) + ri(1, 3), 0, 100)), (P.E = cl((P.E || 50) + 2, 0, 100)), ["Expectativa", P.E]) },
  // Videojuegos
  { id: "demo", m: [2], y0: 1988, et: "pre", co: 0.03, cd: 99, mx: 1, n: (y) => (y < 1998 ? ["Demo de prueba (shareware)", "Shareware demo", "Démo shareware", "Demo shareware"] : ["Demo jugable", "Playable demo", "Démo jouable", "Demo jogável"]), d: ["Sube la expectativa si el juego es bueno.", "Raises hype if the game is good.", "Fait monter l'attente si le jeu est bon.", "Aumenta a expectativa se o jogo for bom."], ef: (P) => ((P.E = cl((P.E || 50) + ((P.a || 50) - 50) / 6 + 3, 0, 100)), ["Expectativa", P.E]) },
  { id: "pventa", m: [2, 4, 5], y0: 2000, et: "pre", co: 0.01, cd: 99, mx: 1, n: () => ["Preventa digital", "Digital pre-order", "Précommande numérique", "Pré-venda digital"], d: ["Cobras una parte antes del estreno; si la obra decepciona, llegan reembolsos.", "You collect part of it before release; if it disappoints, refunds come.", "Tu encaisses une partie avant la sortie ; si l'œuvre déçoit, il y a des remboursements.", "Você recebe parte antes da estreia; se decepcionar, vêm reembolsos."], ef: (P) => vcCobra(P, vcB(P) * (0.04 + (P.E || 50) / 900) * (P.m == 2 ? 1.4 : 0.6)) },
  { id: "beta", m: [2], y0: 2008, et: "pre", co: 0.04, cd: 99, mx: 1, n: () => ["Beta abierta", "Open beta", "Bêta ouverte", "Beta aberta"], d: ["Los jugadores prueban antes: menos errores al salir y más comunidad.", "Players test early: fewer bugs at launch and a bigger community.", "Les joueurs testent avant : moins de bugs et plus de communauté.", "Os jogadores testam antes: menos bugs e mais comunidade."], ef: (P) => ((P.a = cl((P.a || 50) + ri(2, 5), 0, 100)), (P.E = cl((P.E || 50) + 2, 0, 100)), vcFans(vcB(P) / 4000)) },
  { id: "crowd", m: [2, 5], y0: 2012, et: "pre", co: 0.005, cd: 99, mx: 1, n: () => ["Micromecenazgo", "Crowdfunding", "Financement participatif", "Financiamento coletivo"], d: ["Tus fans financian parte de la obra a cambio de recompensas.", "Your fans fund part of the work in exchange for rewards.", "Tes fans financent une partie de l'œuvre contre des récompenses.", "Seus fãs financiam parte da obra em troca de recompensas."], ef: (P) => vcCobra(P, vcB(P) * cl(0.05 + (S.fans || 0) / 4e6, 0.05, 0.45) * (0.7 + R() * 0.6)) },
  { id: "parche", m: [2], y0: 1985, et: "pos", co: 0.02, cd: 6, mx: 4, n: (y) => (y < 1998 ? ["Revisión corregida en tiendas", "Revised edition in stores", "Version corrigée en magasin", "Edição revisada nas lojas"] : ["Parche de corrección", "Bug-fix patch", "Correctif", "Patch de correção"]), d: ["Arregla errores: mejora la opinión del público y alarga las ventas.", "Fixes bugs: improves audience opinion and extends sales.", "Corrige des bugs : meilleure opinion et ventes prolongées.", "Corrige bugs: melhora a opinião e prolonga as vendas."], ef: (P) => ((P.a = cl((P.a || 50) + ri(2, 4), 0, 100)), (P.c = cl((P.c || 50) + ri(0, 2), 0, 100)), vcSube(P, 0.12, 3)) },
  { id: "dlc", m: [2], y0: 1985, et: "pos", co: 0.12, cd: 26, mx: 3, n: (y) => (y < 2006 ? ["Expansión en caja", "Boxed expansion pack", "Extension en boîte", "Expansão em caixa"] : ["Contenido descargable (DLC)", "Downloadable content (DLC)", "Contenu téléchargeable (DLC)", "Conteúdo baixável (DLC)"]), d: ["Nuevas misiones o personajes que se venden aparte.", "New missions or characters sold separately.", "Nouvelles missions ou personnages vendus à part.", "Novas missões ou personagens vendidos à parte."], ef: (P) => (vcSube(P, 0.22, 6), vcFans(vcG(P) / 2e4), vcCobra(P, vcG(P) * (0.08 + R() * 0.12) * vcQ(P))) },
  { id: "temp", m: [2], y0: 2017, et: "pos", co: 0.06, cd: 12, mx: 8, n: () => ["Temporada con pase de batalla", "Season with a battle pass", "Saison avec passe de combat", "Temporada com passe de batalha"], d: ["Doce semanas de eventos: ingresos cada semana mientras dure.", "Twelve weeks of events: income every week while it lasts.", "Douze semaines d'événements : revenus chaque semaine.", "Doze semanas de eventos: renda toda semana."], ef: (P) => ((P.vcR = { w: 12, v: Math.round((vcG(P) * (0.01 + R() * 0.012) * vcQ(P)) / 1) }), vcSube(P, 0.15, 12)) },
  { id: "esports", m: [2], y0: 1997, et: "pos", co: 0.05, cd: 26, mx: 6, req: (P) => vcGen(P, /deport|lucha|dispar|estrateg|carrera|battle|arena|shooter|f[uú]tbol|competi|pelea|moba/i), n: () => ["Torneo de eSports", "eSports tournament", "Tournoi d'eSport", "Torneio de eSports"], d: ["Patrocinios y fans para los juegos competitivos.", "Sponsorships and fans for competitive games.", "Sponsors et fans pour les jeux compétitifs.", "Patrocínios e fãs para jogos competitivos."], ef: (P) => (vcSube(P, 0.1, 4), vcFans(vcG(P) / 8000), vcCobra(P, vcG(P) * (0.02 + R() * 0.03))) },
  { id: "mods", m: [2], y0: 1993, et: "pos", co: 0.04, cd: 99, mx: 1, n: () => ["Herramientas para la comunidad", "Community modding tools", "Outils pour la communauté", "Ferramentas para a comunidade"], d: ["La comunidad crea contenido: el juego vende por más tiempo.", "The community creates content: the game sells for longer.", "La communauté crée du contenu : le jeu se vend plus longtemps.", "A comunidade cria conteúdo: o jogo vende por mais tempo."], ef: (P) => ((P.a = cl((P.a || 50) + 1, 0, 100)), vcSube(P, 0.08, 16)) },
  { id: "rebaja", vj: 1, m: [2, 5], y0: 2004, et: "pos", co: 0, cd: 13, mx: 12, n: () => ["Rebaja en tiendas digitales", "Digital store sale", "Soldes numériques", "Promoção nas lojas digitais"], d: ["Precio bajo por una semana: muchas copias, poco margen.", "Low price for a week: many copies, thin margin.", "Prix bas une semaine : beaucoup de copies, peu de marge.", "Preço baixo por uma semana: muitas cópias, pouca margem."], ef: (P) => (vcSube(P, 0.06, 1), vcFans(vcG(P) / 3e4), vcCobra(P, vcG(P) * (0.02 + R() * 0.04) * Math.max(0.3, 1 - 0.08 * ((P.vc && P.vc.n && P.vc.n.rebaja) || 0)))) },
  // Servicio en vivo: el juego sigue creciendo con contenido y servidores; ingresa cada semana y cuesta mantenerlo
  { id: "servi", m: [2], y0: 2009, et: "pos", co: 0.05, cd: 26, mx: 3, req: (P) => !P.vcLS, n: () => ["Convertirlo en servicio en vivo", "Turn it into a live service", "En faire un service en ligne", "Transformar em serviço ao vivo"], d: ["Servidores, eventos y contenido constante: ingresos cada semana mientras haya jugadores, con un costo fijo. Si deja de pagarse, se cierra solo.", "Servers, events and steady content: weekly income while players stay, with a fixed cost. If it stops paying, it shuts down on its own.", "Serveurs, événements et contenu régulier : revenus chaque semaine tant qu'il y a des joueurs, avec un coût fixe. S'il n'est plus rentable, il ferme tout seul.", "Servidores, eventos e conteúdo constante: renda toda semana enquanto houver jogadores, com custo fixo. Se deixar de pagar, fecha sozinho."], ef: (P) => ((P.vcLS = { t0: S.t, mal: 0, g: 0 }), vcSube(P, 0.1, 26), vcFans(vcG(P) / 1.5e4)) },
  { id: "cierre", m: [2], y0: 2009, et: "pos", co: 0, cd: 0, mx: 99, req: (P) => !!P.vcLS, n: () => ["Cerrar los servidores", "Shut down the servers", "Fermer les serveurs", "Desligar os servidores"], d: ["Termina el servicio en vivo y su costo semanal.", "Ends the live service and its weekly cost.", "Met fin au service en ligne et à son coût hebdomadaire.", "Encerra o serviço ao vivo e seu custo semanal."], ef: (P) => (delete P.vcLS, "ok") },
  { id: "susc", vj: 1, m: [2], y0: 2017, et: "pos", co: 0, cd: 999, mx: 1, n: () => ["Acuerdo con un servicio de suscripción", "Subscription service deal", "Accord avec un service d'abonnement", "Acordo com serviço de assinatura"], d: ["Un pago fijo por entrar al catálogo; vende menos por unidad después.", "A flat fee to join the catalog; fewer unit sales afterwards.", "Un paiement fixe pour entrer au catalogue ; moins de ventes ensuite.", "Um pagamento fixo para entrar no catálogo; vende menos depois."], ef: (P) => (vcSube(P, -0.15, 0), vcFans(vcG(P) / 6000), vcCobra(P, vcG(P) * (0.15 + R() * 0.15) * vcQ(P))) },
  { id: "port", m: [2], y0: 1985, et: "pos", ed: 2, co: 0.18, cd: 52, mx: 3, n: (y) => (y < 2005 ? ["Versión para otra consola", "Port to another console", "Portage sur une autre console", "Versão para outro console"] : ["Remasterización para consolas y PC", "Remaster for consoles and PC", "Remasterisation consoles et PC", "Remasterização para consoles e PC"]), d: ["Lleva el juego a plataformas nuevas: otra ola de ventas.", "Brings the game to new platforms: another wave of sales.", "Le jeu arrive sur de nouvelles plateformes : nouvelle vague de ventes.", "Leva o jogo a novas plataformas: outra onda de vendas."], ef: (P) => (vcFans(vcG(P) / 1.5e4), vcCobra(P, vcG(P) * (0.12 + R() * 0.2) * vcQ(P))) },
  { id: "colec", vj: 1, m: [2, 0], y0: 1990, et: "pos", co: 0.03, cd: 99, mx: 1, n: (y) => (y < 1997 ? ["Edición de coleccionista", "Collector's edition", "Édition collector", "Edição de colecionador"] : y < 2016 ? ["Edición de coleccionista en disco", "Collector's disc edition", "Édition collector en disque", "Edição de colecionador em disco"] : ["Edición de coleccionista 4K", "4K collector's edition", "Édition collector 4K", "Edição de colecionador 4K"]), d: ["Caja especial con extras para los fans.", "A special box with extras for fans.", "Coffret spécial avec bonus.", "Caixa especial com extras."], ef: (P) => (vcFans(vcG(P) / 4e4), vcCobra(P, vcG(P) * (0.03 + R() * 0.05) * vcQ(P))) },
  // Música
  { id: "adel", m: [4], y0: 1950, et: "pre", co: 0.02, cd: 99, mx: 1, n: () => ["Sencillo de adelanto", "Lead single", "Single d'avant-première", "Single de lançamento"], d: ["Una canción sale antes para crear ganas del disco.", "One song comes out first to build hype for the record.", "Une chanson sort avant pour donner envie.", "Uma música sai antes para criar expectativa."], ef: (P) => ((P.E = cl((P.E || 50) + ((P.a || 50) - 45) / 7 + 2, 0, 100)), ["Expectativa", P.E]) },
  { id: "sorpresa", m: [4], y0: 2013, et: "pre", co: 0, cd: 99, mx: 1, n: () => ["Lanzamiento sorpresa", "Surprise release", "Sortie surprise", "Lançamento surpresa"], d: ["Sin anuncio: si tienes muchos fans, se vuelve noticia mundial.", "No announcement: with many fans it becomes world news.", "Sans annonce : avec beaucoup de fans, c'est l'événement.", "Sem anúncio: com muitos fãs vira notícia mundial."], ef: (P) => ((P.E = cl((P.E || 50) + ((S.fans || 0) > 2e5 ? 10 : -4), 0, 100)), ["Expectativa", P.E]) },
  { id: "radio", m: [4], y0: 1922, y1: 2040, et: "mk", co: 0.02, cd: 8, mx: 4, n: () => ["Promoción en radio", "Radio promotion", "Promotion radio", "Promoção nas rádios"], d: ["Tus canciones suenan en las emisoras.", "Your songs play on the stations.", "Tes chansons passent à la radio.", "Suas músicas tocam nas rádios."], ef: (P) => (vcSube(P, 0.18, 3), vcFans(vcB(P) / 3000)) },
  { id: "video", m: [4], y0: 1981, et: "mk", co: 0.06, cd: 13, mx: 3, n: (y) => (y < 2005 ? ["Videoclip para la televisión", "Music video for TV", "Clip pour la télévision", "Videoclipe para a TV"] : ["Videoclip en plataformas de video", "Music video on video platforms", "Clip sur les plateformes vidéo", "Videoclipe nas plataformas de vídeo"]), d: ["Una imagen para la canción: más fans y más escuchas.", "A visual for the song: more fans and more plays.", "Une image pour la chanson : plus de fans et d'écoutes.", "Uma imagem para a música: mais fãs e mais plays."], ef: (P) => ((P.a = cl((P.a || 50) + 1, 0, 100)), vcSube(P, 0.28, 4), vcFans(vcB(P) / 1500)) },
  { id: "lista", m: [4], y0: 2010, et: "mk", co: 0.01, cd: 8, mx: 5, n: () => ["Propuesta a listas de reproducción", "Pitch to editorial playlists", "Proposition aux playlists", "Proposta às playlists"], d: ["Si los editores la eligen, la escuchan millones.", "If editors pick it, millions listen.", "Si les éditeurs la choisissent, des millions l'écoutent.", "Se os editores escolherem, milhões ouvem."], ef: (P) => (R() < 0.35 + (P.a || 50) / 250 ? (vcSube(P, 0.42, 6), vcFans(vcB(P) / 800), "ok") : (vcSube(P, 0.05, 0), "no")) },
  { id: "viral", m: [4, 5], y0: 2018, et: "mk", co: 0.02, cd: 10, mx: 4, n: (y, P) => (P && P.m == 5 ? ["Club de lectura en videos cortos", "Short-video book club", "Club de lecture en vidéos courtes", "Clube do livro em vídeos curtos"] : ["Reto de baile en videos cortos", "Short-video dance challenge", "Défi de danse en vidéos courtes", "Desafio de dança em vídeos curtos"]), d: ["Pocas veces funciona; cuando funciona, explota.", "It rarely works; when it does, it explodes.", "Ça marche rarement ; quand ça marche, ça explose.", "Raramente funciona; quando funciona, explode."], ef: (P) => (R() < 0.18 + (S.fans || 0) / 5e6 ? (vcSube(P, 0.9, 10), vcFans(vcB(P) / 250), "ok") : "no") },
  { id: "remix", m: [4], y0: 1975, et: "mk", co: 0.04, cd: 13, mx: 2, n: (y) => (y < 2000 ? ["Remezcla para las discotecas", "Club remix", "Remix pour les clubs", "Remix para as boates"] : ["Remezcla con una colaboración", "Remix with a featured artist", "Remix avec un invité", "Remix com participação"]), d: ["Llega a un público nuevo.", "It reaches a new audience.", "Elle touche un nouveau public.", "Alcança um público novo."], ef: (P) => (vcSube(P, 0.22, 4), vcFans(vcB(P) / 1200)) },
  { id: "vinilo", m: [4], y0: 1948, et: "pos", ed: 1, co: 0.04, cd: 52, mx: 3, ok: (y) => y < 1990 || y >= 2008, n: (y) => (y < 1990 ? ["Edición en vinilo", "Vinyl pressing", "Pressage vinyle", "Prensagem em vinil"] : ["Reedición en vinilo", "Vinyl reissue", "Réédition vinyle", "Reedição em vinil"]), d: ["Los coleccionistas pagan por tenerlo en sus manos.", "Collectors pay to hold it in their hands.", "Les collectionneurs paient pour l'avoir en main.", "Colecionadores pagam para tê-lo nas mãos."], ef: (P) => (vcFans(vcG(P) / 5e4), vcCobra(P, vcG(P) * (0.04 + R() * 0.06) * vcQ(P))) },
  { id: "sync", m: [4], y0: 1930, et: "pos", co: 0.005, cd: 26, mx: 5, n: () => ["Sincronización en cine, series, juegos o anuncios", "Sync licensing for film, TV, games or ads", "Synchronisation au cinéma, séries, jeux ou pubs", "Sincronização em filmes, séries, jogos ou anúncios"], d: ["Ofreces tus canciones a otras producciones; a veces dicen que sí.", "You offer your songs to other productions; sometimes they say yes.", "Tu proposes tes chansons à d'autres productions ; parfois c'est oui.", "Você oferece suas músicas a outras produções; às vezes aceitam."], ef: (P) => (R() < 0.45 + (P.a || 50) / 300 ? (vcFans(vcB(P) / 2000), vcCobra(P, Math.max(vcB(P) * 0.2, vcG(P) * (0.04 + R() * 0.1)))) : "no") },
  { id: "gira", m: [4], y0: 1850, et: "pos", co: 0.1, cd: 52, mx: 4, n: (y) => (y < 1950 ? ["Gira de recitales", "Recital tour", "Tournée de récitals", "Turnê de recitais"] : y < 1970 ? ["Gira de conciertos", "Concert tour", "Tournée de concerts", "Turnê de shows"] : ["Gira por estadios y festivales", "Stadium and festival tour", "Tournée des stades et festivals", "Turnê por estádios e festivais"]), d: ["Entradas, fans y fama; en la música de hoy, la gira es donde se gana.", "Tickets, fans and fame; in today's music, touring is where the money is.", "Billets, fans et renommée ; aujourd'hui, l'argent est dans la tournée.", "Ingressos, fãs e fama; hoje, é na turnê que se ganha."], ef: (P) => (vcFans(vcB(P) / 600), vcCobra(P, vcB(P) * (0.8 + R() * 1.4) * vcQ(P) * cl(0.5 + (S.fans || 0) / 2e6, 0.5, 2.5) * (vcNow() >= 2008 ? 1.4 : 1))) },
  { id: "merch", vj: 1, m: [4, 2, 0], y0: 1960, et: "pos", co: 0.03, cd: 52, mx: 3, n: () => ["Mercancía oficial", "Official merchandise", "Produits dérivés officiels", "Produtos oficiais"], d: ["Camisetas, figuras y carteles.", "T-shirts, figures and posters.", "T-shirts, figurines et affiches.", "Camisetas, bonecos e pôsteres."], ef: (P) => vcCobra(P, vcG(P) * (0.02 + R() * 0.05) * vcQ(P) * cl(0.6 + (S.fans || 0) / 3e6, 0.6, 2)) },
  { id: "aniv", m: [4, 0], y0: 1985, et: "arc", ed: 10, co: 0.05, cd: 260, mx: 2, n: (y, P) => (P && P.m == 0 ? ["Reestreno de aniversario en cines", "Anniversary theatrical re-release", "Ressortie anniversaire en salles", "Relançamento de aniversário nos cinemas"] : ["Edición aniversario remasterizada", "Remastered anniversary edition", "Édition anniversaire remasterisée", "Edição de aniversário remasterizada"]), d: ["Los clásicos vuelven: la nostalgia también vende.", "Classics come back: nostalgia sells too.", "Les classiques reviennent : la nostalgie se vend aussi.", "Os clássicos voltam: a nostalgia também vende."], ef: (P) => (vcFans(vcG(P) / 3e4), vcCobra(P, vcG(P) * (0.05 + R() * 0.1) * vcQ(P))) },
  // Libros
  { id: "bolsillo", m: [5], y0: 1935, et: "pos", ed: 1, co: 0.03, cd: 999, mx: 1, n: () => ["Edición de bolsillo", "Paperback edition", "Édition de poche", "Edição de bolso"], d: ["Barata y en todos los quioscos: muchos lectores nuevos.", "Cheap and in every newsstand: many new readers.", "Bon marché et partout : beaucoup de nouveaux lecteurs.", "Barata e em todas as bancas: muitos leitores novos."], ef: (P) => (vcFans(vcG(P) / 2e4), vcCobra(P, vcG(P) * (0.08 + R() * 0.1) * vcQ(P))) },
  { id: "audio", m: [5], y0: 1955, et: "pos", co: 0.04, cd: 999, mx: 1, n: (y) => (y < 1995 ? ["Audiolibro en discos", "Audiobook on records", "Livre audio sur disques", "Audiolivro em discos"] : ["Audiolibro digital", "Digital audiobook", "Livre audio numérique", "Audiolivro digital"]), d: ["Una voz conocida lo lee; hoy es lo que más crece en los libros.", "A known voice reads it; today it's the fastest-growing book format.", "Une voix connue le lit ; c'est le format qui croît le plus.", "Uma voz conhecida lê; hoje é o formato que mais cresce."], ef: (P) => vcCobra(P, vcG(P) * (0.04 + R() * 0.06) * (vcNow() >= 2015 ? 1.8 : 1) * vcQ(P)) },
  { id: "ebook", m: [5], y0: 2007, et: "pos", co: 0.01, cd: 999, mx: 1, n: () => ["Libro digital", "E-book", "Livre numérique", "Livro digital"], d: ["En lectores electrónicos y teléfonos.", "On e-readers and phones.", "Sur liseuses et téléphones.", "Em leitores digitais e celulares."], ef: (P) => vcCobra(P, vcG(P) * (0.05 + R() * 0.05) * vcQ(P)) },
  { id: "trad", m: [5], y0: 1700, et: "pos", co: 0.05, cd: 52, mx: 4, n: () => ["Venta de traducciones", "Translation rights sale", "Vente des droits de traduction", "Venda de traduções"], d: ["Editoriales de otros países compran tu libro.", "Publishers abroad buy your book.", "Des éditeurs étrangers achètent ton livre.", "Editoras de outros países compram seu livro."], ef: (P) => (vcFans(vcG(P) / 3e4), vcCobra(P, vcG(P) * (0.05 + R() * 0.08) * vcQ(P))) },
  { id: "firmas", m: [5], y0: 1850, et: "pos", co: 0.02, cd: 52, mx: 3, n: () => ["Gira de firmas y ferias del libro", "Signing tour and book fairs", "Tournée de dédicaces et salons", "Turnê de autógrafos e feiras"], d: ["La autora conoce a sus lectores.", "The author meets the readers.", "L'auteur rencontre ses lecteurs.", "O autor conhece os leitores."], ef: (P) => (vcSube(P, 0.15, 3), vcFans(vcB(P) / 900)) },
  // Series y teatro
  { id: "formato", m: [1], y0: 1960, et: "pos", co: 0.01, cd: 104, mx: 3, n: () => ["Venta del formato a otros países", "Format sale abroad", "Vente du format à l'étranger", "Venda do formato para outros países"], d: ["Otros canales hacen su propia versión y te pagan.", "Other channels make their own version and pay you.", "D'autres chaînes font leur version et te paient.", "Outros canais fazem sua versão e te pagam."], ef: (P) => vcCobra(P, Math.max(vcB(P) * 0.15, vcG(P) * (0.05 + R() * 0.1))) },
  { id: "maraton", m: [1], y0: 2010, et: "arc", ed: 2, co: 0.02, cd: 104, mx: 2, n: () => ["Maratón en plataformas", "Streaming binge revival", "Marathon sur les plateformes", "Maratona nas plataformas"], d: ["Una plataforma la recomienda y la descubre otra generación.", "A platform features it and a new generation discovers it.", "Une plateforme la met en avant pour une nouvelle génération.", "Uma plataforma a destaca para uma nova geração."], ef: (P) => (vcFans(vcB(P) / 1500), vcCobra(P, vcG(P) * (0.04 + R() * 0.08) * vcQ(P))) },
  { id: "traslado", m: [3], y0: 1750, et: "mk", co: 0.08, cd: 99, mx: 1, n: () => ["Traslado a una sala más grande", "Transfer to a bigger theater", "Transfert dans une plus grande salle", "Transferência para um teatro maior"], d: ["Si llenas cada noche, caben más espectadores.", "If you sell out every night, more seats.", "Si c'est complet chaque soir, plus de places.", "Se lota toda noite, mais lugares."], ef: (P) => {
      const e = vcMk(P);
      if (e && e.cap) {
        e.cap = Math.round(e.cap * 1.6);
        P.cap = e.cap;
      }
      return vcSube(P, 0.05, 12);
    } },
  { id: "grab", m: [3], y0: 1950, et: "arc", co: 0.06, cd: 999, mx: 1, n: (y) => (y < 2010 ? ["Grabación para cine y televisión", "Filmed for cinema and TV", "Captation pour cinéma et télé", "Gravação para cinema e TV"] : ["Grabación para plataformas", "Filmed for streaming", "Captation pour les plateformes", "Gravação para plataformas"]), d: ["La función queda filmada y se vende a todo el mundo.", "The show is filmed and sold worldwide.", "Le spectacle est filmé et vendu partout.", "O espetáculo é filmado e vendido ao mundo."], ef: (P) => (vcFans(vcB(P) / 2000), vcCobra(P, Math.max(vcB(P) * 0.25, vcG(P) * (0.06 + R() * 0.1)))) },
];
const vcN = (x, P) => vcT(x.n(vcNow(), P));
function vcEtapa(P) {
  if (P.st == 1 || P.st == 2) return "pre";
  if (P.st == 3) return vcMk(P) ? "mk" : "pos";
  if (P.st == 4) return "arc";
  return "";
}
function vcLista(P) {
  const y = vcNow(),
    et = vcEtapa(P);
  if (!et || P.rvo || P.id < 0 || P.sold) return [];
  return VCL.filter((x) => {
    if (!x.m.includes(P.m) || y < x.y0 || (x.y1 && y > x.y1) || (x.ok && !x.ok(y))) return false;
    if (x.req && !x.req(P)) return false;
    const ok = x.et == et || (x.et == "pos" && (et == "mk" || et == "arc")) || (x.et == "arc" && et == "arc");
    if (!ok) return false;
    if (x.ed && vcEdad(P) < x.ed) return false;
    return true;
  });
}
function vcEstado(P, x) {
  const v = P.vc || {},
    n = (v.n && v.n[x.id]) | 0,
    u = v.u && v.u[x.id];
  if (n >= x.mx) return { no: tx4("Ya lo hiciste", "Already done", "Déjà fait", "Já feito") };
  if (u != null && S.t - u < x.cd) return { no: tx4("Disponible en " + (x.cd - (S.t - u)) + " sem", "Available in " + (x.cd - (S.t - u)) + " wk", "Disponible dans " + (x.cd - (S.t - u)) + " sem", "Disponível em " + (x.cd - (S.t - u)) + " sem") };
  return { c: Math.round(vcB(P) * x.co) };
}
function vcH(P) {
  if (!S || !P || P.rvo || P.id < 0 || ![1, 2, 3, 4].includes(P.st)) return "";
  const L = vcLista(P),
    v = P.vc || {},
    hist = (v.h || []).slice(-5).reverse();
  if (!L.length && !hist.length) return "";
  const t = (e, n, f, p) => `<span translate="no">${tx4(e, n, f, p)}</span>`;
  const filas = L.map((x) => {
    const s = vcEstado(P, x),
      puede = !s.no && S.cash >= (s.c || 0);
    return `<div class="fila vc-f"><span><b translate="no">${esc(vcN(x, P))}</b><small class="m" translate="no">${esc(vcT(x.d))}${s.c ? " · " + fm(s.c) : s.no ? "" : " · " + tx4("sin costo", "free", "gratuit", "sem custo")}</small></span><span class="bts">${s.no ? `<span class="m" translate="no">${esc(s.no)}</span>` : bt("vcx", P.id + "|" + x.id, t("Hacer", "Do it", "Lancer", "Fazer"), puede ? "a" : "off")}</span></div>`;
  }).join("");
  return `<div class="c vc-c"><div class="k"><h3 style="margin:0">${t("Vida comercial", "Commercial life", "Vie commerciale", "Vida comercial")}</h3>${P.vcLS ? `<span class="m" translate="no">● ${tx4("En vivo", "Live", "En ligne", "Ao vivo")} · ${tx4("balance", "net", "bilan", "saldo")} ${fm(P.vcLS.g || 0)}</span>` : ""}${P.vcG ? `<span class="m" translate="no">${tx4("Ingresos extra", "Extra income", "Revenus en plus", "Renda extra")}: ${fm(P.vcG)}</span>` : ""}</div><div class="m" translate="no">${esc(tx4(vcEtapa(P) == "pre" ? "Antes del estreno: así se prepara hoy un lanzamiento en esta industria." : "Lo que la industria real hace con una obra ya estrenada.", vcEtapa(P) == "pre" ? "Before release: how a launch is prepared in this industry." : "What the real industry does with a released work.", vcEtapa(P) == "pre" ? "Avant la sortie : comment on prépare un lancement dans cette industrie." : "Ce que l'industrie fait d'une œuvre déjà sortie.", vcEtapa(P) == "pre" ? "Antes da estreia: como se prepara um lançamento nesta indústria." : "O que a indústria faz com uma obra já lançada."))}</div>${P.vcR && P.vcR.w > 0 ? `<div class="fila"><span translate="no">${tx4("Temporada en curso", "Season running", "Saison en cours", "Temporada em andamento")}</span><b translate="no">${fm(P.vcR.v)} · ${P.vcR.w} ${tx4("sem", "wk", "sem", "sem")}</b></div>` : ""}${filas}${hist.length ? `<details class="mas"><summary translate="no">${tx4("Historial", "History", "Historique", "Histórico")} (${(v.h || []).length})</summary>${hist.map((h) => `<div class="fila"><span translate="no">${esc(h[1])}</span><span class="m" translate="no">${h[0]}${h[2] ? " · " + esc(h[2]) : ""}</span></div>`).join("")}</details>` : ""}</div>`;
}
// En la ficha de la obra (det), el panel de vida comercial va al final de la hoja
const det0vc = det;
det = function (id) {
  det0vc(id);
  try {
    const P = pj(id),
      h = vcH(P) + vcMetH(P),
      hj = document.querySelector("#md .hoja");
    if (h && hj) hj.insertAdjacentHTML("beforeend", h);
  } catch (e) {}
};
ACT["vcx"] = (v) => {
  const [id, k] = String(v).split("|"),
    P = pj(+id),
    x = VCL.find((q) => q.id == k);
  if (!P || !x || !vcLista(P).includes(x)) return;
  const s = vcEstado(P, x);
  if (s.no) return toast(s.no);
  if (S.cash < (s.c || 0)) return toast(tx4("Fondos insuficientes", "Not enough funds", "Fonds insuffisants", "Fundos insuficientes"));
  if (s.c) {
    gasta("marketing", s.c);
    P.mkc = (P.mkc || 0) + s.c;
  }
  const c0 = S.cash,
    f0 = S.fans || 0;
  VCX = { x, f: vcFat(x.id) };
  let r;
  try {
    r = x.ef(P);
  } finally {
    VCX = null;
  }
  S.vcA[x.id].push(S.t);
  P.vc = P.vc || { n: {}, u: {}, h: [] };
  P.vc.n[x.id] = (P.vc.n[x.id] | 0) + 1;
  P.vc.u[x.id] = S.t;
  const dc = S.cash - c0,
    df = (S.fans || 0) - f0,
    nom = vcN(x, P);
  let res = r == "no" ? tx4("No funcionó esta vez", "It didn't work this time", "Ça n'a pas marché cette fois", "Não funcionou desta vez") : dc > 0 ? "+" + fm(dc) : Array.isArray(r) ? tx4("Expectativa", "Hype", "Attente", "Expectativa") + " " + Math.round(r[1]) : x.id == "temp" ? fm(P.vcR.v) + " / " + tx4("sem", "wk", "sem", "sem") : tx4("Hecho", "Done", "Fait", "Feito");
  if (df > 0) res += " · +" + nfc(df) + " fans";
  P.vc.h.push([fechaR(S.t), nom, res]);
  if (P.vc.h.length > 30) P.vc.h.shift();
  bit(nom + " · «" + P.n + "» · " + res);
  toast(nom + " · " + res);
  if (typeof sonar == "function" && dc > 0) sonar("estreno");
  det(P.id);
};
on("semana", () => {
  if (!S) return;
  S.pj.forEach((P) => {
    // Servicio en vivo: ingreso que decae con los años de servicio, costo fijo y cierre automático tras 12 semanas en pérdida
    if (P.vcLS) {
      const L = P.vcLS,
        w = S.t - L.t0,
        ing = vcG(P) * 0.0025 * vcQ(P) * Math.exp(-w / 208),
        cos = Math.round(vcB(P) * 0.0012);
      const g = vcCobra(P, ing);
      if (cos > 0) gasta("marketing", cos);
      L.g = (L.g || 0) + g - cos;
      L.mal = g < cos ? (L.mal | 0) + 1 : 0;
      if (L.mal >= 12) {
        delete P.vcLS;
        bit(tx4("Servidores cerrados: «" + P.n + "» ya no pagaba su servicio en vivo", "Servers shut down: «" + P.n + "» no longer paid for its live service", "Serveurs fermés : «" + P.n + "» ne rentabilisait plus son service", "Servidores desligados: «" + P.n + "» já não pagava o serviço ao vivo"));
      }
    }
    if (P.vcR && P.vcR.w > 0) {
      vcCobra(P, P.vcR.v * (0.6 + 0.4 * (P.vcR.w / 12)));
      P.vcR.w--;
      if (!P.vcR.w) delete P.vcR;
    }
  });
});
(() => {
  if (typeof DIC_FR == "undefined") return;
  [["Vida comercial de tus obras", "Vie commerciale de tes œuvres", "Vida comercial das suas obras"]].forEach(([e, f, p]) => {
    if (DIC_FR[e] == null) DIC_FR[e] = f;
    if (DIC_PT[e] == null) DIC_PT[e] = p;
  });
})();
