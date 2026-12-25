// ===== Oficio 3.1: un objeto por sección y piezas de la colección dibujadas una por una =====
const OFCUE = "M-14 1.500Q-18 0 -16 -4Q-14.500 -7 -14 -12Q-12 -21 -3 -24Q3 -27 2 -35Q9 -30 10 -23Q16 -18 15.500 -9Q15.500 -5 17.500 -2Q18 1.500 13 2Q10 1 8 3Q5 5.500 1 2.500Q-3 1 -6 3Q-10 4.500 -14 1.500ZM-20 -1Q-18.500 1.500 -21 2.300Q-24.500 2 -23.500 -.5Q-22 -2.500 -20 -1Z";
const ofOjos = (f, t) => `<ellipse cx="-4" cy="-8" rx="3.400" ry="4" fill="${f}"/><ellipse cx="5.400" cy="-8.600" rx="3.400" ry="4" fill="${f}"/><circle cx="-3" cy="-7.400" r="1.600" fill="${t}"/><circle cx="6.400" cy="-8" r="1.600" fill="${t}"/>`;
// El objeto de cada sección: Estudio, Obras, Talento, Mundo, Negocio y Salón
const OFSEC = [
  '<path d="M9 29L32 7L57 28L52 31V53H14V31Z"/><path d="M43 17V8h6v14" class="s"/><path d="M28 53V39h10v14" class="q"/><path d="M19 34h5v5h-5zM43 34h5v5h-5z" class="q"/>',
  '<path d="M9 27H57V53H9Z"/><path d="M7 25L54 11L56 18L9.500 32Z" class="s"/><path d="M17 22.500l7 5M29 19l7 5M41 15.500l7 5" class="l"/><path d="M15 38H50M15 45H38" class="p"/>',
  '<path d="M7 36Q2 14 31 12Q60 13 55 32Q32 22 7 36Z" class="s"/><path d="M31 12l3 -7" class="l"/><path d="M7 36Q32 22 55 32L54 37Q32 28 9 41Z"/><path d="M21 53L47 41" class="l"/><path d="M45 38l11 -4q-1 8 -8 11Z"/>',
  '<path d="M6 34L40 15L46 26L12 44Z" class="s"/><path d="M40 13L53 6L60 20L47 28Z"/><path d="M4 33L9 31L15 43L10 46Z"/><path d="M28 34L20 55M31 33L42 55" class="l"/>',
  '<path d="M5 41Q14 37 14 35V21Q15 9 29 9Q43 9 44 21V35Q44 37 53 41Q42 47 29 47Q15 47 5 41Z"/><path d="M14 32Q29 37 44 32" class="k"/><circle cx="52" cy="46" r="8.500" class="s"/><path d="M52 41v10M49 43.500q3 -2.500 6 0" class="l"/>',
  '<path d="M17 8H49Q50 32 33 36Q16 32 17 8Z" class="s"/><path d="M17 13H8Q8 26 20 27M49 13H58Q58 26 46 27M33 36V46" class="l"/><path d="M21 46H45V53H21Z"/><path d="M27 15q-1 7 3 11" class="l"/>',
];
const ofSec = (i) => `<svg viewBox="0 0 66 58" fill="var(--bgt)"><style>.pd-n .s{fill:var(--sec);stroke:var(--bgt);stroke-width:2.200;stroke-linejoin:round}.pd-n .q{fill:var(--bg)}.pd-n .l{fill:none;stroke:var(--bgt);stroke-width:2.800;stroke-linecap:round;stroke-linejoin:round}.pd-n .p{fill:none;stroke:var(--bg);stroke-width:2.500}.pd-n .k{fill:none;stroke:var(--sec);stroke-width:4}</style>${OFSEC[i] || ""}</svg>`;
// Mascotas, estelas, títulos, marcos, peinados y decoración: cada una con su dibujo
const OFT = 'stroke="#15121d" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"';
const OFMAS = {
  tinta: () => `<g transform="translate(-1 14)"><path d="${OFCUE}" fill="#15121d" stroke="#fffdf4" stroke-width="1.500"/>${ofOjos("#fffdf4", "#15121d")}</g>`,
  perro: () => `<g ${OFT}><path d="M-15 12Q-24 9 -21 0Q-17 2 -16 6Z" fill="#a5652a"/><path d="M-14 17Q-17 0 -5 -7Q-4 -18 6 -19Q14 -20 16 -14L24 -10Q25 -5 19 -5L13 -4Q11 6 13 17H7L4 7L1 17Z" fill="#a5652a"/><path d="M2 -18Q-7 -18 -7 -6Q-4 -1 1 -6Q5 -11 2 -18Z" fill="#5e3516"/><path d="M9 -17Q15 -17 15 -13Q12 -10 8 -13Z" fill="#f3e3c8" stroke="none"/></g><circle cx="12" cy="-13.500" r="1.600"/>`,
  cuervo: () => `<g ${OFT}><path d="M-24 11L-9 2Q-7 -13 6 -15Q15 -15 16 -8L27 -4L15 -1Q13 12 -2 12Q-11 13 -24 11Z" fill="#23232e"/><path d="M16 -8L27 -4L15 -1Q13 -4 16 -8Z" fill="#ffb02e"/><path d="M-10 6Q0 8 6 -3" stroke="#6c6c86" fill="none"/><path d="M-1 12v6m-3 0h6M6 11v7m-3 0h6" fill="none"/></g><circle cx="10" cy="-8.500" r="2.200" fill="#fff"/><circle cx="10.600" cy="-8.500" r="1"/>`,
  zorro: () => `<g ${OFT}><path d="M-10 14Q-29 15 -26 -2Q-23 -11 -15 -8Q-19 0 -8 5Z" fill="#e0702a"/><path d="M-26 -2Q-23 -11 -15 -8Q-17 -5 -17 -2Q-22 -4 -26 -2Z" fill="#fff3e2"/><path d="M-11 17Q-13 3 -3 -3L-3 -19L5 -12L14 -19L15 -7L25 -1Q16 6 9 5Q9 11 11 17Z" fill="#e0702a"/><path d="M25 -1Q16 6 9 5Q12 0 17 -1Z" fill="#fff3e2"/></g><path d="M7 -6q3 -2 5 1" ${OFT} fill="none"/>`,
  tortuga: () => `<g ${OFT}><path d="M13 5Q17 -8 24 -7Q30 -5 27 1Q22 9 13 10Z" fill="#8fbf6a"/><path d="M-19 9L-22 16H-14L-12 10ZM6 9L7 16H15L13 9Z" fill="#8fbf6a"/><path d="M-22 10Q-20 -13 -2 -13Q15 -13 17 10Q-2 14 -22 10Z" fill="#4f8a4a"/><path d="M-8 -12L-11 -2L-3 5L6 -2L3 -12M-11 -2L-20 1M6 -2L15 1M-3 5V11.500" fill="none" stroke="#c9b26a"/></g><circle cx="24" cy="-2.500" r="1.500"/>`,
  robot: () => `<g ${OFT}><path d="M-13 -11L10 -15L15 -11L14 4L-10 6Z" fill="#f4f2ea"/><path d="M10 -15L9 1L14 4M9 1L-13 4" fill="none" stroke-width="1.200"/><path d="M-9 6L12 4L13 14L-7 16Z" fill="#c9d2de"/><path d="M-9 8L-17 3M13 6L21 1M-3 -13L-6 -20" fill="none"/><circle cx="-6.500" cy="-21" r="2" fill="#e8312f"/><path d="M-3 16v3M7 15v3" fill="none"/></g><path d="M-8 -6l5 -.7v4.500l-5 .6ZM1 -7.200l5 -.7v4.500l-5 .6Z" fill="#1a8f9c"/>`,
  pez: () => `<g ${OFT}><path d="M-14 3L-27 -6L-24 4L-28 13Z" fill="#ffd98a"/><path d="M-15 3Q0 -12 21 1Q24 3 21 5Q0 14 -15 3Z" fill="#3dbfb0"/><path d="M2 -4Q-6 -22 -15 -20Q-11 -12 -7 -2ZM1 8Q-3 19 -11 18Q-9 12 -6 8Z" fill="#ffd98a"/><path d="M11 -3Q7 2 11 7" fill="none"/></g><circle cx="16" cy="1" r="1.800"/>`,
  dragon: () => `<g ${OFT}><path d="M-9 13Q-27 18 -26 3L-29 -1L-21 0Q-21 9 -9 6Z" fill="#c4202c"/><path d="M-6 -2Q-19 -20 -27 -12L-21 -10L-22 -4L-15 -6L-13 2Z" fill="#ffc53d"/><path d="M-10 17Q-13 4 -3 -2Q-1 -13 8 -14L6 -21L12 -15L18 -19L17 -12L27 -6Q26 0 17 0L11 1Q8 8 11 17H4L2 11L-3 17Z" fill="#c4202c"/><path d="M4 0Q0 7 3 11" stroke="#ffc53d" fill="none"/></g><circle cx="14" cy="-9" r="1.700" fill="#fff"/><path d="M22 -5h.1" ${OFT}/>`,
};
const OFPIE = {
  tit: (c) => `<g ${OFT}><path d="M-20 8L-27 17L-13 15ZM20 8L27 17L13 15Z" fill="#8f7a4a"/><path d="M-23 -8Q0 -14 23 -8V10Q0 4 -23 10Z" fill="${c}"/><path d="M-14 1Q0 -3 14 1" fill="none" stroke="#fffdf4"/></g>`,
  marco: (c) => `<g ${OFT}><path d="M-22 -18L22 -16L20 17L-21 16Z" fill="${c}"/><path d="M-14 -11L15 -9.500L13.500 10L-13 9Z" fill="#fffdf4"/><path d="M-13 9L-4 -1L2 5L7 0L13.500 8" fill="none"/></g>`,
  est: (c) => `<path d="M-25 13Q-14 16 -10 5T8 -4" stroke="${c}" stroke-width="6" fill="none" stroke-linecap="round" stroke-dasharray=".1 9"/><path d="M8 -4Q15 -7 17 -15" stroke="${c}" stroke-width="9" fill="none" stroke-linecap="round" stroke-dasharray=".1 12"/><path d="M19 -17q6 -2 6 4q-2 5 -7 3q-4 -4 1 -7Z" fill="${c}" ${OFT}/>`,
  es: (c) => `<g ${OFT}><path d="M-11 2Q-11 18 1 18Q12 17 12 4L17 8L12 9Z" fill="#f3d9b8"/><path d="M-21 0Q-10 -3 -10 -8Q-9 -20 3 -19Q14 -18 13 -6Q16 -2 23 0Q0 6 -21 0Z" fill="${c}"/><path d="M-10 -6Q2 -2 13 -6" fill="none" stroke="#fffdf4"/></g>`,
  de: (c) => `<g ${OFT}><path d="M-9 6H11L8 18H-6Z" fill="${c}"/><path d="M1 6Q-1 -6 -13 -11Q-15 0 1 6Q0 -10 9 -19Q16 -7 1 6Q9 -4 20 -4Q17 5 1 6Z" fill="#4f8a4a"/></g>`,
};
const ofPieza = (o) => {
  const c = o.c || "#c8553a",
    f = o.t == "mas" ? OFMAS[o.k] : OFPIE[o.t];
  return f ? `<svg viewBox="-30 -24 60 46" aria-hidden="true">${f(c)}</svg>` : "";
};
