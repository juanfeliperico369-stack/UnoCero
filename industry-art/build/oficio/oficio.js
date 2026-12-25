// ===== Oficio 3.1: Tinta en cada sección y piezas de la colección dibujadas una por una =====
const OFCUE = "M-14 1.500Q-18 0 -16 -4Q-14.500 -7 -14 -12Q-12 -21 -3 -24Q3 -27 2 -35Q9 -30 10 -23Q16 -18 15.500 -9Q15.500 -5 17.500 -2Q18 1.500 13 2Q10 1 8 3Q5 5.500 1 2.500Q-3 1 -6 3Q-10 4.500 -14 1.500ZM-20 -1Q-18.500 1.500 -21 2.300Q-24.500 2 -23.500 -.5Q-22 -2.500 -20 -1Z";
const ofOjos = (f, t) => `<ellipse cx="-4" cy="-8" rx="3.400" ry="4" fill="${f}"/><ellipse cx="5.400" cy="-8.600" rx="3.400" ry="4" fill="${f}"/><circle cx="-3" cy="-7.400" r="1.600" fill="${t}"/><circle cx="6.400" cy="-8" r="1.600" fill="${t}"/>`;
// Lo que Tinta lleva puesto en Estudio, Obras, Talento, Mundo, Negocio y Salón
const OFSEC = [
  '<path d="M-14 -20L0 -36L17 -21L13 -20V-15H-10V-19Z"/><path d="M-1 -20v-6h5v6" class="p"/><path d="M24 -2v-17m-5 4l5 -6l5 6" class="l"/>',
  '<path d="M-15 -21H17V-34H-15Z"/><path d="M-16 -35L15 -43L16.500 -37.500L-14.500 -30Z" class="s"/><path d="M-8 -37.200l4 5M0 -39.300l4 5M8 -41.400l4 5" class="l"/><path d="M-10 -26H12" class="p"/>',
  '<path d="M-15 -19Q-18 -31 0 -32Q19 -32 17 -21Q2 -26 -15 -19Z" class="s"/><path d="M0 -32l2 -5" class="l"/><path d="M20 -3L29 -23" class="l"/><path d="M27 -21l2 -9q4 5 1 10Z"/>',
  '<path d="M17 -10L37 -21L34 -28L14 -17Z" class="s"/><path d="M37 -21L43 -23L39 -32L34 -28Z"/><path d="M21 -8L17 2M24 -10L31 2" class="l"/>',
  '<path d="M-17 -19H19V-23H12V-39H-9V-23H-17Z"/><path d="M-9 -27H12" class="k"/><circle cx="27" cy="-5" r="7" class="s"/><path d="M27 -9v8M24.500 -7q2.500 -2 5 0" class="l"/>',
  '<path d="M20 2H34M27 2V-6M20 -20H34Q34 -7 27 -6Q20 -7 20 -20ZM20 -17H15Q15 -11 21 -11M34 -17H39Q39 -11 33 -11" class="s t"/><path d="M-13 -20Q0 -30 14 -20L10 -25Q0 -32 -9 -25Z"/>',
];
const ofSec = (i) => `<svg viewBox="-26 -44 70 50" fill="var(--bgt)"><style>.pd-n .s{fill:var(--sec);stroke:var(--bgt);stroke-width:1.600;stroke-linejoin:round}.pd-n .l{fill:none;stroke:var(--bgt);stroke-width:2.200;stroke-linecap:round;stroke-linejoin:round}.pd-n .p{fill:none;stroke:var(--bg);stroke-width:2}.pd-n .k{stroke:var(--bg);stroke-width:3}</style><path d="${OFCUE}"/>${ofOjos("var(--bg)", "var(--bgt)")}${OFSEC[i] || ""}</svg>`;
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
