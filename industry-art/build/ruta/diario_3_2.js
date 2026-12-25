
// ===== El diario de hoy y «Tu opinión» 3.2 =====
// Cada día real trae un dato verdadero y un sello. Los sellos no caducan ni se pierden por faltar un día.
const DIA = () => {
  const d = new Date();
  return Math.floor((d.getTime() - d.getTimezoneOffset() * 6e4) / 864e5);
};
const diaNuevo = () => (RT.dia | 0) < DIA();
const diaDato = (d) => VVC[(((d * 17) % VVC.length) + VVC.length) % VVC.length];
const diaFecha = () => {
  try {
    return new Date().toLocaleDateString(CFG.idx || ["es-CO", "en-US", "fr-FR", "pt-BR"][rtL()], { weekday: "long", day: "numeric", month: "long" });
  } catch (e) {
    return "";
  }
};
ACT["diario"] = () => {
  const d = DIA(),
    nuevo = diaNuevo(),
    C = diaDato(d);
  if (nuevo) {
    RT.dia = d;
    RT.sel = (RT.sel | 0) + 1;
  }
  const n = RT.sel | 0,
    h = n ? ((n - 1) % 14) + 1 : 0,
    lleno = nuevo && h == 14,
    e = rtTinta(C.y);
  op(
    `<div class="c rt dia" translate="${rtNo()}"><div class="k"><h2 style="margin:0">${rl("El diario de hoy", "Today's paper", "Le journal du jour", "O jornal de hoje")}</h2><span class="bts">${btx()}</span></div><p class="dia-f">${esc(diaFecha())}</p><article class="dia-n">${vineta(["imprenta", "archivo", "escritorio", "teatro", "radio", "ciudad", "maquina"][d % 7], e, 700 + (d % 90))}<small>${C.y} · ${esc(rtx(C.n))}</small><p>${esc(rtx(C.d))}</p></article><label class="m">${rl("Tus sellos", "Your stamps", "Tes tampons", "Seus selos")} · ${h} / 14</label><div class="dia-s">${Array.from({ length: 14 }, (_, i) => `<i class="${i < h ? "ya" : ""}${i == h - 1 && nuevo ? " hoy" : ""}">${i + 1}</i>`).join("")}</div><p class="m">${lleno ? rl("Álbum completo. Gracias por volver tantos días.", "Album complete. Thank you for coming back so many days.", "Album complet. Merci d'être revenu tant de jours.", "Álbum completo. Obrigado por voltar tantos dias.") : rl("Un sello por día. Si faltas uno, no pierdes ninguno.", "One stamp a day. Skip a day and you lose none.", "Un tampon par jour. Si tu en manques un, tu n'en perds aucun.", "Um selo por dia. Se faltar um dia, não perde nenhum.")}</p><div class="bts">${S ? bt("x", "", rl("Seguir jugando", "Keep playing", "Continuer", "Continuar"), "a") : ""}${bt("opina", "", rl("Tu opinión", "Your opinion", "Ton avis", "Sua opinião"))}</div></div>`,
  );
  if (nuevo) {
    rtGana(lleno ? 150 : 30, rl("Sello del día", "Stamp of the day", "Tampon du jour", "Selo do dia"));
    rtSv();
    if (!S) {
      document.querySelectorAll('.ini-g [data-a="diario"],.ini-g [data-a="opina"]').forEach((x) => x.remove());
      rtPortada();
    }
  }
};
// ---------- Tu opinión: arma un mensaje y tú eliges a quién mandárselo. El juego no envía nada solo. ----------
const OPI = { n: 0, a: "", b: "" };
const opiTxt = () =>
  [
    `INDUSTRY ART ${VERN} · ${rl("mi opinión", "my opinion", "mon avis", "minha opinião")}`,
    OPI.n ? `${rl("Nota", "Rating", "Note", "Nota")}: ${OPI.n}/5` : "",
    OPI.a ? `${rl("Lo que más me gustó", "What I liked most", "Ce que j'ai préféré", "O que mais gostei")}: ${OPI.a}` : "",
    OPI.b ? `${rl("Lo que me confundió o me aburrió", "What confused or bored me", "Ce qui m'a perdu ou ennuyé", "O que me confundiu ou cansou")}: ${OPI.b}` : "",
    `${rl("Días jugados", "Days played", "Jours joués", "Dias jogados")}: ${RT.sel | 0} · ${rl("nivel", "level", "niveau", "nível")} ${rtNivDe(RT.xp)} · ${screen.width}x${screen.height} · ${window.AndroidBridge ? (AndroidBridge.ios ? "iOS" : "Android") : "web"}`,
  ]
    .filter(Boolean)
    .join("\n");
function opiLee() {
  ["a", "b"].forEach((k) => {
    const e = document.getElementById("opi-" + k);
    if (e) OPI[k] = e.value.trim().slice(0, 600);
  });
}
ACT["opina"] = (v) => {
  opiLee();
  if (v) OPI.n = +v;
  const li = [["comunidad", rl("Entrar a la comunidad", "Join the community", "Rejoindre la communauté", "Entrar na comunidade")], ["opinion", rl("Abrir el formulario", "Open the form", "Ouvrir le formulaire", "Abrir o formulário")]].filter((x) => rtUrl(RTENL[x[0]]));
  op(
    `<div class="c rt opi" translate="${rtNo()}"><div class="k"><h2 style="margin:0">${rl("Tu opinión", "Your opinion", "Ton avis", "Sua opinião")}</h2><span class="bts">${btx()}</span></div><p class="m">${rl("Este juego lo hace una sola persona. Dos frases tuyas ayudan más de lo que crees.", "One person makes this game. Two sentences from you help more than you think.", "Ce jeu est fait par une seule personne. Deux phrases de ta part aident beaucoup.", "Este jogo é feito por uma só pessoa. Duas frases suas ajudam mais do que você imagina.")}</p><label class="m">${rl("¿Qué nota le pones?", "How would you rate it?", "Quelle note lui donnes-tu ?", "Que nota você dá?")}</label><div class="chips opi-n">${[1, 2, 3, 4, 5].map((i) => `<button class="ch${OPI.n == i ? " on" : ""}" data-a="opina" data-v="${i}" aria-pressed="${OPI.n == i}">${i}</button>`).join("")}</div><label class="m" for="opi-a">${rl("¿Qué fue lo que más te gustó?", "What did you like most?", "Qu'as-tu préféré ?", "Do que você mais gostou?")}</label><textarea id="opi-a" rows="2" maxlength="600">${esc(OPI.a)}</textarea><label class="m" for="opi-b">${rl("¿En qué momento te confundiste o te aburriste?", "When did you get confused or bored?", "À quel moment t'es-tu perdu ou ennuyé ?", "Em que momento você se confundiu ou cansou?")}</label><textarea id="opi-b" rows="2" maxlength="600">${esc(OPI.b)}</textarea><div class="bts">${bt("opimanda", "", rl("Compartir mi opinión", "Share my opinion", "Partager mon avis", "Compartilhar minha opinião"), "a")}${li.map((x) => `<a class="b" href="${esc(RTENL[x[0]])}" target="_blank" rel="noopener noreferrer">${x[1]}</a>`).join("")}</div><p class="m">${rl("El juego no manda nada por su cuenta: tú eliges a quién se lo envías. Solo se agregan los días jugados, tu nivel y el tamaño de la pantalla.", "The game sends nothing by itself: you choose who gets it. It only adds days played, your level and the screen size.", "Le jeu n'envoie rien tout seul : tu choisis à qui l'envoyer. Il ajoute seulement les jours joués, ton niveau et la taille de l'écran.", "O jogo não envia nada sozinho: você escolhe para quem mandar. Só são incluídos os dias jogados, seu nível e o tamanho da tela.")}</p></div>`,
  );
};
ACT["opimanda"] = () => {
  opiLee();
  const t = opiTxt(),
    B = window.AndroidBridge,
    bien = () => toast(rl("Copiado. Pégalo donde quieras", "Copied. Paste it anywhere", "Copié. Colle-le où tu veux", "Copiado. Cole onde quiser")),
    mano = () => {
      const a = document.createElement("textarea");
      a.value = t;
      a.style.cssText = "position:fixed;opacity:0;left:0;top:0";
      document.body.appendChild(a);
      a.select();
      let ok = false;
      try {
        ok = document.execCommand("copy");
      } catch (e) {}
      a.remove();
      if (ok) bien();
      else guardarNativo("industry-art-opinion.txt", t, "text/plain") || toast(rl("No se pudo copiar", "Could not copy", "Impossible de copier", "Não foi possível copiar"));
    },
    copia = () => {
      try {
        if (navigator.clipboard && navigator.clipboard.writeText && window.isSecureContext) return navigator.clipboard.writeText(t).then(bien, mano);
      } catch (e) {}
      mano();
    };
  if (B && B.compartir) return B.compartir(t);
  if (!B && navigator.share && matchMedia("(pointer:coarse)").matches) return navigator.share({ text: t }).catch((e) => e && e.name != "AbortError" && copia());
  copia();
};
// En la portada va primero; en el estudio, una tira solo si el de hoy está sin leer
const rtPortada32 = rtPortada;
rtPortada = function () {
  const r = rtPortada32.apply(this, arguments),
    g = !S && document.querySelector(".ini-g");
  if (g && !g.querySelector('[data-a="diario"]')) {
    const b = (a, i, t, s, k) => `<button class="b ini-b${k || ""}" data-a="${a}" data-v="" translate="${rtNo()}">${ic(i)}<span><b>${t}</b><small>${s}</small></span></button>`;
    g.insertAdjacentHTML("afterbegin", b("diario", "calendario", rl("El diario de hoy", "Today's paper", "Le journal du jour", "O jornal de hoje"), diaNuevo() ? rl("Un dato nuevo y un sello te esperan", "A new fact and a stamp are waiting", "Un fait nouveau et un tampon t'attendent", "Um fato novo e um selo esperam você") : (RT.sel | 0) + rl(" sellos · vuelve mañana", " stamps · come back tomorrow", " tampons · reviens demain", " selos · volte amanhã"), diaNuevo() ? " dia-hay" : ""));
    g.insertAdjacentHTML("beforeend", b("opina", "fans", rtUrl(RTENL.comunidad) ? rl("Comunidad y opinión", "Community and opinion", "Communauté et avis", "Comunidade e opinião") : rl("Tu opinión", "Your opinion", "Ton avis", "Sua opinião"), rl("Dos frases que mejoran el juego", "Two sentences that improve the game", "Deux phrases qui améliorent le jeu", "Duas frases que melhoram o jogo")));
  }
  return r;
};
// La portada de antes ya quedó programada con la función vieja: se completa aquí
setTimeout(() => rtPortada(), 0);
const pg32 = pg;
pg = function () {
  const r = pg32.apply(this, arguments);
  if (S && !S.taller && !S.over && tab == 0 && !(SUB[0] | 0) && S.t > 3 && diaNuevo() && (!S.tut || S.tutN)) {
    const t = document.querySelector("#main .rt-tira");
    if (t && !document.querySelector(".dia-t")) t.insertAdjacentHTML("afterend", `<button class="dia-t" data-a="diario" data-v="" translate="${rtNo()}">${ic("calendario")}<b>${rl("Llegó el diario de hoy", "Today's paper is here", "Le journal du jour est arrivé", "Chegou o jornal de hoje")}</b><small>${rl("+1 sello", "+1 stamp", "+1 tampon", "+1 selo")}</small></button>`);
  }
  return r;
};
