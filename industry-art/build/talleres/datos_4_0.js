// ===== Talleres 4.0 · datos: deseos, piezas, materiales y preguntas =====
// Cada pieza: [clave, nombre en 4 idiomas, desde, hasta, costo, {deseo: puntos}]. Los puntos van de -2 a 3.
const HYW = {
  ab: ["que abrigue", "warm", "qui tienne chaud", "que aqueça"],
  mo: ["que deje moverse", "easy to move in", "qui laisse bouger", "que deixe se mover"],
  du: ["que dure", "long-lasting", "qui dure", "que dure"],
  lu: ["que se haga notar", "eye-catching", "qui se remarque", "que chame atenção"],
  so: ["que sea discreto", "discreet", "discret", "discreto"],
  ec: ["que salga barato", "affordable", "bon marché", "que saia barato"],
  li: ["que no ensucie el mundo", "clean for the planet", "propre pour la planète", "que não suje o mundo"],
  me: ["que cuente una historia", "with a story to tell", "qui raconte une histoire", "que conte uma história"],
  fa: ["fácil de usar", "easy to use", "facile à utiliser", "fácil de usar"],
  po: ["que se lleve encima", "portable", "qui s'emporte", "portátil"],
  re: ["que se pueda reparar", "repairable", "réparable", "que dê para consertar"],
  si: ["silencioso", "quiet", "silencieux", "silencioso"],
  as: ["que asombre", "amazing", "étonnant", "que surpreenda"],
};
const HYWM = ["ab", "mo", "du", "lu", "so", "ec", "li", "me"],
  HYWT = ["fa", "po", "du", "re", "si", "ec", "li", "as"];
// Deseos que se pelean entre sí: nunca se piden juntos
const HYX = [["lu", "so"], ["ab", "ec"], ["as", "ec"], ["me", "ec"]];
const HYM = {
  cu: [
    ["Arriba", "Top", "Haut", "Parte de cima"],
    [
      ["camisa", ["Camisa", "Shirt", "Chemise", "Camisa"], 0, 9999, 6, { mo: 2, so: 2, ec: 2 }],
      ["corse", ["Corsé", "Corset", "Corset", "Espartilho"], 0, 1915, 12, { lu: 2, mo: -2, me: 1 }],
      ["chaleco", ["Chaleco", "Waistcoat", "Gilet", "Colete"], 0, 9999, 9, { me: 2, lu: 1, mo: 1 }],
      ["chaqueta", ["Chaqueta", "Jacket", "Veste", "Jaqueta"], 0, 9999, 14, { ab: 3, du: 2, so: 1 }],
      ["tunica", ["Túnica", "Tunic", "Tunique", "Túnica"], 0, 9999, 8, { mo: 3, li: 1, ab: 1 }],
      ["sueter", ["Suéter", "Sweater", "Pull", "Suéter"], 1890, 9999, 9, { ab: 3, mo: 2, so: 1 }],
      ["capa", ["Capa", "Cape", "Cape", "Capa"], 0, 9999, 13, { lu: 3, ab: 2, me: 1, mo: -1 }],
      ["piel", ["Segunda piel", "Second skin", "Seconde peau", "Segunda pele"], 2070, 9999, 18, { mo: 3, ab: 2, lu: 1 }],
    ],
  ],
  ba: [
    ["Abajo", "Bottom", "Bas", "Parte de baixo"],
    [
      ["falda", ["Falda", "Skirt", "Jupe", "Saia"], 0, 9999, 9, { lu: 2, me: 1 }],
      ["pantalon", ["Pantalón", "Trousers", "Pantalon", "Calça"], 0, 9999, 9, { mo: 2, du: 2, so: 1 }],
      ["calzon", ["Calzón a la rodilla", "Knee breeches", "Culotte à la française", "Calção até o joelho"], 0, 1830, 7, { mo: 1, me: 2, ec: 1 }],
      ["overol", ["Overol", "Overalls", "Salopette", "Macacão"], 1850, 9999, 11, { du: 3, mo: 2, so: 1 }],
      ["falpan", ["Falda pantalón", "Culottes", "Jupe-culotte", "Saia-calça"], 1885, 9999, 10, { mo: 3, me: 1, lu: 1 }],
      ["malla", ["Malla", "Leggings", "Collant", "Legging"], 1960, 9999, 6, { mo: 3, ec: 1 }],
    ],
  ],
  ma: [
    ["Mangas", "Sleeves", "Manches", "Mangas"],
    [
      ["larga", ["Larga", "Long", "Longue", "Longa"], 0, 9999, 3, { ab: 1, so: 1 }],
      ["corta", ["Corta", "Short", "Courte", "Curta"], 0, 9999, 2, { mo: 1, ec: 1 }],
      ["sin", ["Sin mangas", "Sleeveless", "Sans manches", "Sem mangas"], 0, 9999, 0, { mo: 1, lu: 1, ab: -1 }],
      ["globo", ["Abullonada", "Puffed", "Bouffante", "Bufante"], 0, 9999, 5, { lu: 2, me: 1, so: -1 }],
      ["campana", ["Acampanada", "Bell", "Pagode", "Boca de sino"], 0, 9999, 4, { lu: 1, me: 2 }],
    ],
  ],
  te: [
    ["Tela", "Fabric", "Tissu", "Tecido"],
    [
      ["lino", ["Lino", "Linen", "Lin", "Linho"], 0, 9999, 9, { li: 3, mo: 1, du: 1 }],
      ["lana", ["Lana", "Wool", "Laine", "Lã"], 0, 9999, 12, { ab: 3, du: 2, li: 1 }],
      ["algodon", ["Algodón", "Cotton", "Coton", "Algodão"], 0, 9999, 7, { ec: 2, mo: 2, so: 1 }],
      ["seda", ["Seda", "Silk", "Soie", "Seda"], 0, 9999, 24, { lu: 3, me: 1, ec: -2 }],
      ["cuero", ["Cuero", "Leather", "Cuir", "Couro"], 0, 9999, 20, { du: 3, ab: 1, li: -1 }],
      ["mezclilla", ["Mezclilla", "Denim", "Denim", "Jeans"], 1873, 9999, 10, { du: 3, mo: 1, me: 1, li: -1 }],
      ["rayon", ["Rayón", "Rayon", "Rayonne", "Raiom"], 1905, 9999, 8, { lu: 2, ec: 1, li: -1 }],
      ["nailon", ["Nailon", "Nylon", "Nylon", "Náilon"], 1940, 9999, 7, { mo: 2, du: 1, ec: 1, li: -2 }],
      ["poliester", ["Poliéster", "Polyester", "Polyester", "Poliéster"], 1953, 9999, 4, { ec: 3, du: 2, li: -2 }],
      ["recic", ["Fibra reciclada", "Recycled fibre", "Fibre recyclée", "Fibra reciclada"], 1990, 9999, 8, { li: 3, ec: 1, me: 1 }],
      ["micelio", ["Cuero de hongo", "Mushroom leather", "Cuir de champignon", "Couro de cogumelo"], 2025, 9999, 14, { li: 3, du: 2, me: 1 }],
      ["luz", ["Tejido de luz", "Woven light", "Tissu de lumière", "Tecido de luz"], 2070, 9999, 26, { lu: 3, me: 2, ec: -2 }],
    ],
  ],
  ad: [
    ["Detalle", "Detail", "Détail", "Detalhe"],
    [
      ["nada", ["Ninguno", "None", "Aucun", "Nenhum"], 0, 9999, 0, { so: 2, ec: 1 }],
      ["botones", ["Botones", "Buttons", "Boutons", "Botões"], 0, 9999, 3, { du: 1, so: 1 }],
      ["bordado", ["Bordado", "Embroidery", "Broderie", "Bordado"], 0, 9999, 14, { me: 3, lu: 2, so: -1 }],
      ["cinta", ["Lazo", "Bow", "Nœud", "Laço"], 0, 9999, 4, { lu: 2, me: 1 }],
      ["bolsillos", ["Bolsillos", "Pockets", "Poches", "Bolsos"], 0, 9999, 4, { mo: 2, du: 1 }],
      ["parche", ["Remiendo a la vista", "Visible mending", "Raccommodage visible", "Remendo à vista"], 0, 9999, 2, { me: 3, li: 2, ec: 1 }],
      ["remaches", ["Remaches", "Rivets", "Rivets", "Rebites"], 1873, 9999, 4, { du: 3, so: -1 }],
      ["cierre", ["Cremallera", "Zip", "Fermeture éclair", "Zíper"], 1917, 9999, 4, { mo: 1, du: 1, ec: 1 }],
    ],
  ],
};
const HYT = {
  fo: [
    ["Forma", "Shape", "Forme", "Forma"],
    [
      ["caja", ["Caja", "Box", "Boîte", "Caixa"], 0, 9999, 8, { fa: 1, re: 2, ec: 1 }],
      ["mano", ["De mano", "Handheld", "À main", "De mão"], 0, 9999, 10, { po: 3, fa: 1 }],
      ["mesa", ["De mesa", "Tabletop", "De table", "De mesa"], 0, 9999, 14, { fa: 2, re: 1, du: 1, po: -1 }],
      ["torre", ["Torre", "Tower", "Tour", "Torre"], 0, 9999, 18, { as: 3, du: 1, po: -2 }],
      ["maleta", ["Maleta", "Case", "Valise", "Maleta"], 0, 9999, 12, { po: 2, du: 2 }],
      ["esfera", ["Esfera", "Sphere", "Sphère", "Esfera"], 0, 9999, 16, { as: 2, si: 1, re: -1 }],
      ["ponible", ["Para llevar puesto", "Wearable", "À porter sur soi", "Para vestir"], 0, 9999, 15, { po: 3, as: 1, re: -1 }],
    ],
  ],
  mt: [
    ["Material", "Material", "Matériau", "Material"],
    [
      ["madera", ["Madera", "Wood", "Bois", "Madeira"], 0, 9999, 8, { li: 3, si: 1, re: 1 }],
      ["laton", ["Latón", "Brass", "Laiton", "Latão"], 0, 9999, 16, { as: 2, du: 2, re: 1 }],
      ["hierro", ["Hierro", "Iron", "Fer", "Ferro"], 0, 9999, 10, { du: 3, ec: 1, po: -1 }],
      ["vidrio", ["Vidrio", "Glass", "Verre", "Vidro"], 0, 9999, 14, { as: 2, li: 1, du: -1 }],
      ["baquelita", ["Baquelita", "Bakelite", "Bakélite", "Baquelite"], 1909, 9999, 7, { ec: 2, si: 1, li: -1 }],
      ["aluminio", ["Aluminio", "Aluminium", "Aluminium", "Alumínio"], 1890, 9999, 14, { po: 2, du: 2, li: 1 }],
      ["plastico", ["Plástico", "Plastic", "Plastique", "Plástico"], 1945, 9999, 4, { ec: 3, po: 1, li: -2 }],
      ["recim", ["Material recuperado", "Salvaged parts", "Matériau récupéré", "Material recuperado"], 1970, 9999, 6, { li: 3, ec: 1, re: 2 }],
      ["ceramica", ["Cerámica", "Ceramic", "Céramique", "Cerâmica"], 1980, 9999, 18, { du: 2, as: 1, si: 1 }],
      ["bio", ["Bioplástico", "Bioplastic", "Bioplastique", "Bioplástico"], 2020, 9999, 10, { li: 3, po: 1 }],
      ["memo", ["Metal con memoria", "Memory metal", "Métal à mémoire", "Metal com memória"], 2060, 9999, 22, { du: 3, as: 2, ec: -1 }],
    ],
  ],
  int: [
    ["Cómo se usa", "How you use it", "Comment on s'en sert", "Como se usa"],
    [
      ["palanca", ["Palanca", "Lever", "Levier", "Alavanca"], 0, 9999, 4, { re: 2, du: 1, fa: 1 }],
      ["perilla", ["Perilla", "Dial", "Molette", "Botão giratório"], 0, 9999, 5, { fa: 2, si: 1 }],
      ["teclas", ["Teclas", "Keys", "Touches", "Teclas"], 1868, 9999, 9, { fa: 1, du: 1, as: 1 }],
      ["boton", ["Un solo botón", "One button", "Un seul bouton", "Um só botão"], 1880, 9999, 4, { fa: 3, ec: 1 }],
      ["pantalla", ["Pantalla", "Screen", "Écran", "Tela"], 1950, 9999, 14, { as: 2, fa: 1, re: -1 }],
      ["tacto", ["Táctil", "Touch", "Tactile", "Toque"], 1983, 9999, 13, { fa: 2, as: 2, re: -2 }],
      ["voz", ["Voz", "Voice", "Voix", "Voz"], 2005, 9999, 12, { fa: 3, as: 1, si: -2 }],
      ["gesto", ["Gesto", "Gesture", "Geste", "Gesto"], 2012, 9999, 14, { as: 2, si: 2, fa: 1 }],
    ],
  ],
  en: [
    ["Energía", "Power", "Énergie", "Energia"],
    [
      ["cuerda", ["Cuerda", "Clockwork", "Remontoir", "Corda"], 0, 9999, 6, { li: 2, re: 2, po: 1 }, 1],
      ["manivela", ["Manivela", "Crank", "Manivelle", "Manivela"], 0, 9999, 5, { li: 3, re: 1, du: 1, fa: -1 }, 1],
      ["vapor", ["Vapor", "Steam", "Vapeur", "Vapor"], 1712, 1935, 14, { as: 2, si: -2, li: -1 }, 4],
      ["pila", ["Pila", "Battery", "Pile", "Pilha"], 1800, 9999, 8, { po: 3, si: 2, li: -1 }, 2],
      ["red", ["Enchufe", "Mains power", "Prise", "Tomada"], 1882, 9999, 6, { ec: 2, fa: 2, po: -1 }, 3],
      ["sol", ["Sol", "Solar", "Soleil", "Sol"], 1954, 9999, 13, { li: 3, si: 1, po: 1 }, 1],
      ["litio", ["Batería recargable", "Rechargeable battery", "Batterie rechargeable", "Bateria recarregável"], 1991, 9999, 11, { po: 2, si: 2, fa: 1 }, 3],
      ["cuerpo", ["Calor del cuerpo", "Body heat", "Chaleur du corps", "Calor do corpo"], 2040, 9999, 16, { li: 3, po: 2, si: 1 }, 1],
    ],
  ],
  ex: [
    ["Detalle", "Detail", "Détail", "Detalhe"],
    [
      ["nada", ["Ninguno", "None", "Aucun", "Nenhum"], 0, 9999, 0, { ec: 2 }],
      ["tornillos", ["Tornillos a la vista", "Visible screws", "Vis apparentes", "Parafusos à vista"], 0, 9999, 2, { re: 3, du: 1 }],
      ["manual", ["Manual dibujado", "Illustrated manual", "Manuel illustré", "Manual ilustrado"], 0, 9999, 3, { fa: 2, re: 2 }],
      ["funda", ["Estuche", "Sleeve", "Étui", "Estojo"], 0, 9999, 5, { po: 1, du: 2 }],
      ["grabado", ["Firmas por dentro", "Signatures inside", "Signatures à l'intérieur", "Assinaturas por dentro"], 0, 9999, 6, { as: 2, du: 1 }],
      ["fieltro", ["Fieltro por dentro", "Felt lining", "Doublure de feutre", "Forro de feltro"], 0, 9999, 3, { si: 3 }],
    ],
  ],
};
// Para qué sirve el aparato (no se elige: lo pide el cliente)
const HYF = {
  luz: ["que dé luz", "to give light", "pour éclairer", "para dar luz"],
  voz: ["que lleve la voz lejos", "to carry a voice far", "pour porter la voix au loin", "para levar a voz longe"],
  num: ["que haga cuentas", "to do sums", "pour calculer", "para fazer contas"],
  mem: ["que guarde recuerdos", "to keep memories", "pour garder des souvenirs", "para guardar lembranças"],
  med: ["que mida el tiempo", "to tell the time", "pour mesurer le temps", "para medir o tempo"],
  cui: ["que cuide a alguien", "to look after someone", "pour prendre soin de quelqu'un", "para cuidar de alguém"],
  ver: ["que deje ver lo lejano", "to see far away", "pour voir au loin", "para ver longe"],
  mus: ["que haga música", "to make music", "pour faire de la musique", "para fazer música"],
};
const HYCOL = ["#1c1a22", "#f4efe3", "#b3262e", "#e2703a", "#e8b53a", "#5d8a4a", "#1f7a74", "#2c5aa0", "#5a3d8a", "#c25a8a", "#7a4a2b", "#9aa0a6"];
const HYCOLN = [["Negro", "Black", "Noir", "Preto"], ["Crudo", "Cream", "Écru", "Cru"], ["Rojo", "Red", "Rouge", "Vermelho"], ["Naranja", "Orange", "Orange", "Laranja"], ["Ocre", "Ochre", "Ocre", "Ocre"], ["Verde", "Green", "Vert", "Verde"], ["Verde azul", "Teal", "Bleu canard", "Verde-azulado"], ["Azul", "Blue", "Bleu", "Azul"], ["Morado", "Purple", "Violet", "Roxo"], ["Rosa", "Pink", "Rose", "Rosa"], ["Café", "Brown", "Marron", "Marrom"], ["Gris", "Grey", "Gris", "Cinza"]];
const HYPAT = [["Lisa", "Plain", "Uni", "Liso"], ["Rayas", "Stripes", "Rayures", "Listras"], ["Cuadros", "Checks", "Carreaux", "Xadrez"], ["Puntos", "Dots", "Pois", "Bolinhas"], ["La tuya", "Your own", "La tienne", "A sua"]];
// Quién lo hace: [clave, nombre, nota, costo ×, calidad, alcance, cuidado, oficio, desde]
const HYH = [
  ["manos", ["Tus manos", "Your own hands", "Tes mains", "Suas mãos"], ["Pocas piezas, muy bien hechas.", "Few pieces, very well made.", "Peu de pièces, très bien faites.", "Poucas peças, muito bem feitas."], 1.25, 14, 1, 1, 2, 0],
  ["vecinas", ["Taller del barrio", "Neighbourhood workshop", "Atelier du quartier", "Oficina do bairro"], ["Pagas lo justo y conoces a todos.", "You pay fairly and know everyone.", "Tu paies juste et tu connais tout le monde.", "Você paga o justo e conhece todo mundo."], 1.1, 8, 2, 2, 1, 0],
  ["maquina", ["Máquina propia", "Your own machine", "Ta machine", "Máquina própria"], ["Parejo y rápido, sin sorpresas.", "Even and fast, no surprises.", "Régulier et rapide, sans surprise.", "Uniforme e rápido, sem surpresas."], 0.85, 4, 3, 0, -1, 1804],
  ["lejos", ["Fábrica lejana", "Faraway factory", "Usine lointaine", "Fábrica distante"], ["Baratísimo. No sabes quién lo hizo.", "Dirt cheap. You don't know who made it.", "Très bon marché. Tu ne sais pas qui l'a fait.", "Baratíssimo. Você não sabe quem fez."], 0.55, -4, 5, -2, -1, 1850],
];
// Lo que puedes preguntarle al cliente: solo hay tiempo para una pregunta
const HYQ = [
  [["¿Qué te molesta de lo que usas hoy?", "What bothers you about what you use now?", "Qu'est-ce qui te gêne dans ce que tu as ?", "O que incomoda no que você usa hoje?"], ["Descubre un deseo escondido", "Reveals a hidden wish", "Révèle un souhait caché", "Descobre um desejo escondido"]],
  [["¿Para quién es de verdad?", "Who is it really for?", "C'est pour qui, en vrai ?", "Para quem é de verdade?"], ["Te dice qué deseo pesa más", "Tells you which wish matters most", "Dit quel souhait compte le plus", "Diz qual desejo pesa mais"]],
  [["¿Cuánto puedes pagar?", "How much can you pay?", "Combien peux-tu payer ?", "Quanto você pode pagar?"], ["Sube el presupuesto", "Raises the budget", "Augmente le budget", "Aumenta o orçamento"]],
];
const HYOF = [["pescadora", "fisherwoman", "pêcheuse", "pescadora"], ["cartero", "postman", "facteur", "carteiro"], ["bailarina", "dancer", "danseuse", "bailarina"], ["panadero", "baker", "boulanger", "padeiro"], ["maestra", "teacher", "institutrice", "professora"], ["relojero", "clockmaker", "horloger", "relojoeiro"], ["partera", "midwife", "sage-femme", "parteira"], ["músico", "musician", "musicien", "músico"], ["astrónoma", "astronomer", "astronome", "astrônoma"], ["jardinero", "gardener", "jardinier", "jardineiro"], ["viuda", "widow", "veuve", "viúva"], ["farero", "lighthouse keeper", "gardien de phare", "faroleiro"], ["librera", "bookseller", "libraire", "livreira"], ["boxeador", "boxer", "boxeur", "boxeador"], ["ilusionista", "illusionist", "illusionniste", "ilusionista"], ["cocinero", "cook", "cuisinier", "cozinheiro"]];
const HYNO = "Amara,Tomás,Inés,Yusuf,Lena,Mateo,Aiko,Bruno,Salomé,Kofi,Ximena,Anton,Zahra,Elías,Noa,Iván,Paloma,Omar,Greta,Simón,Leila,Hugo,Marta,Kenji,Alma,Darío,Vera,Emil,Luz,Nadir".split(",");
// Por qué viene: [texto, deseos que suele traer (moda), deseos que suele traer (tecnología)]
const HYPOR = [
  [["Mañana cruza el mar y no sabe si vuelve.", "Tomorrow they cross the sea and may not come back.", "Demain, traversée de la mer, peut-être sans retour.", "Amanhã cruza o mar e não sabe se volta."], ["ab", "du"], ["po", "du"]],
  [["Va a pedir perdón después de once años.", "They are going to apologise after eleven years.", "Des excuses à présenter, après onze ans.", "Vai pedir perdão depois de onze anos."], ["so", "me"], ["fa", "si"]],
  [["Es su primer día en un trabajo que le da miedo.", "It is the first day at a job that scares them.", "Premier jour d'un travail qui fait peur.", "É o primeiro dia num trabalho que dá medo."], ["so", "mo"], ["fa", "po"]],
  [["Se casa por segunda vez con la misma persona.", "They are marrying the same person for the second time.", "Second mariage, avec la même personne.", "Vai se casar pela segunda vez com a mesma pessoa."], ["lu", "me"], ["as", "du"]],
  [["Nadie en su familia ha tenido uno nuevo.", "No one in the family has ever had a new one.", "Personne dans la famille n'en a jamais eu un neuf.", "Ninguém na família jamais teve um novo."], ["ec", "du"], ["ec", "re"]],
  [["Quiere heredarlo cuando llegue el momento.", "They want to pass it on when the time comes.", "Pour le léguer, le moment venu.", "Quer deixar de herança quando chegar a hora."], ["du", "me"], ["du", "re"]],
  [["Trabaja de noche y no quiere despertar a nadie.", "They work nights and don't want to wake anyone.", "Travail de nuit, sans vouloir réveiller personne.", "Trabalha à noite e não quer acordar ninguém."], ["so", "ab"], ["si", "fa"]],
  [["Va a subir a un escenario y le tiemblan las manos.", "They are about to go on stage with shaking hands.", "Une scène l'attend, et ses mains tremblent.", "Vai subir num palco e as mãos tremem."], ["lu", "mo"], ["fa", "as"]],
  [["Vive junto a un río y lo cuida como a un pariente.", "They live by a river and look after it like family.", "Une vie au bord d'une rivière, soignée comme une parente.", "Mora junto a um rio e cuida dele como de um parente."], ["li", "mo"], ["li", "du"]],
  [["Perdió algo parecido y no deja de pensarlo.", "They lost one like it and can't stop thinking about it.", "Un objet semblable a été perdu, et rien ne l'efface.", "Perdeu algo parecido e não para de pensar nisso."], ["me", "so"], ["re", "si"]],
];
// Sucesos entre encargos: [texto, opción, efecto {f fondo, c cuidado, o oficio, r fama}, texto de resultado] ×2
const HYSU = [
  [["Un taller grande copió tu último diseño y lo vende a la mitad.", "A big workshop copied your last design and sells it at half the price.", "Un grand atelier a copié ta dernière création et la vend à moitié prix.", "Uma oficina grande copiou seu último desenho e vende pela metade."],
    ["Publicar cómo se hace el tuyo", "Publish how yours is made", "Publier comment se fait le tien", "Publicar como se faz o seu"], { r: 6, o: 1 }, ["La gente aprende a ver la diferencia.", "People learn to see the difference.", "Les gens apprennent à voir la différence.", "As pessoas aprendem a ver a diferença."],
    ["Bajar el precio también", "Cut your price too", "Baisser ton prix aussi", "Baixar o preço também"], { f: 25, o: -1 }, ["Vendes más y te gusta menos.", "You sell more and like it less.", "Tu vends plus et tu aimes moins.", "Você vende mais e gosta menos."]],
  [["Vuelve un cliente de hace años. Lo tuyo se dañó.", "A client from years ago is back. Your piece broke.", "Une cliente d'il y a des années revient. Ta pièce s'est abîmée.", "Volta um cliente de anos atrás. O seu trabalho estragou."],
    ["Arreglarlo gratis", "Repair it for free", "Réparer gratuitement", "Consertar de graça"], { f: -15, c: 1, r: 5 }, ["Se va contándolo por toda la calle.", "They leave telling the whole street.", "Toute la rue en entend parler.", "Vai embora contando para a rua inteira."],
    ["Venderle uno nuevo", "Sell a new one", "En vendre un neuf", "Vender um novo"], { f: 25, c: -1 }, ["Compra. No vuelve.", "They buy it. They don't return.", "C'est acheté. On ne le revoit plus.", "Compra. Não volta mais."]],
  [["Tu aprendiz lleva tres noches sin dormir para acabar a tiempo.", "Your apprentice hasn't slept for three nights to finish on time.", "Ton apprenti n'a pas dormi depuis trois nuits pour finir à temps.", "Seu aprendiz não dorme há três noites para acabar a tempo."],
    ["Mandarlo a dormir y entregar tarde", "Send them to bed and deliver late", "L'envoyer dormir et livrer en retard", "Mandar dormir e entregar atrasado"], { f: -10, c: 2 }, ["Duerme catorce horas y vuelve con la solución.", "Fourteen hours of sleep later, they come back with the answer.", "Quatorze heures de sommeil, puis la solution.", "Dorme catorze horas e volta com a solução."],
    ["Hacer café", "Make coffee", "Faire du café", "Fazer café"], { f: 15, c: -2 }, ["Llegan a tiempo. En la foto sale con los ojos cerrados.", "You make the deadline. In the photo their eyes are closed.", "C'est livré à l'heure. Sur la photo, ses yeux sont fermés.", "Entregam a tempo. Na foto, ele sai de olhos fechados."]],
  [["Una niña mira por la ventana del taller todas las tardes.", "A girl looks through the workshop window every afternoon.", "Une petite regarde par la fenêtre de l'atelier tous les après-midi.", "Uma menina olha pela janela da oficina todas as tardes."],
    ["Abrirle y darle una herramienta", "Let her in and hand her a tool", "Lui ouvrir et lui donner un outil", "Abrir e dar-lhe uma ferramenta"], { f: -5, o: 2 }, ["Pregunta cosas que tú dejaste de preguntar.", "She asks things you stopped asking.", "Elle pose des questions que tu ne posais plus.", "Ela pergunta coisas que você parou de perguntar."],
    ["Ponerle precio a la visita", "Charge for the visit", "Faire payer la visite", "Cobrar pela visita"], { f: 15, o: -1 }, ["Hay fila los sábados. Ella ya no viene.", "There is a queue on Saturdays. She no longer comes.", "On fait la queue le samedi. Elle ne vient plus.", "Há fila aos sábados. Ela não vem mais."]],
  [["Sobra material, y no poco.", "There is material left over, and plenty of it.", "Il reste de la matière, et pas qu'un peu.", "Sobra material, e não é pouco."],
    ["Hacer algo con las sobras", "Make something from the scraps", "Faire quelque chose avec les restes", "Fazer algo com as sobras"], { f: 10, c: 1 }, ["Las sobras se venden primero.", "The scraps sell first.", "Les restes se vendent en premier.", "As sobras vendem primeiro."],
    ["Botarlo, que estorba", "Throw it out, it's in the way", "Jeter, ça encombre", "Jogar fora, atrapalha"], { c: -1 }, ["El taller queda limpio. Demasiado limpio.", "The workshop is clean. Too clean.", "L'atelier est propre. Trop propre.", "A oficina fica limpa. Limpa demais."]],
  [["Un coleccionista de guantes grises compraría todo tu archivo.", "A collector in grey gloves would buy your whole archive.", "Un collectionneur aux gants gris achèterait toutes tes archives.", "Um colecionador de luvas cinza compraria todo o seu arquivo."],
    ["Decir que no y abrir las ventanas", "Say no and open the windows", "Refuser et ouvrir les fenêtres", "Dizer não e abrir as janelas"], { r: 8, o: 1 }, ["La gente entra a mirar. Alguien copia un botón. Bien.", "People come in to look. Someone copies a button. Good.", "Les gens entrent regarder. Quelqu'un copie un bouton. Tant mieux.", "As pessoas entram para olhar. Alguém copia um botão. Que bom."],
    ["Aceptar el dinero", "Take the money", "Prendre l'argent", "Aceitar o dinheiro"], { f: 60, r: -8, c: -1 }, ["Cuentas los billetes en un cuarto vacío.", "You count the notes in an empty room.", "Tu comptes les billets dans une pièce vide.", "Você conta as notas num quarto vazio."]],
  [["Se dañó la herramienta más vieja del taller.", "The oldest tool in the workshop has broken.", "Le plus vieil outil de l'atelier s'est cassé.", "Quebrou a ferramenta mais velha da oficina."],
    ["Buscar a quien sepa arreglarla", "Find someone who can mend it", "Chercher qui sait la réparer", "Procurar quem saiba consertar"], { f: -20, o: 2 }, ["La arregla una señora de noventa años, sin gafas.", "A ninety-year-old woman mends it, without glasses.", "Une dame de quatre-vingt-dix ans le répare, sans lunettes.", "Uma senhora de noventa anos conserta, sem óculos."],
    ["Comprar una nueva", "Buy a new one", "En acheter un neuf", "Comprar uma nova"], { f: -10, o: -1 }, ["Funciona perfecto. No suena a nada.", "It works perfectly. It sounds like nothing.", "Il marche à merveille. Il ne fait aucun bruit à lui.", "Funciona perfeita. Não tem som nenhum."]],
  [["Un periódico quiere contar tu historia, con unos «ajustes».", "A newspaper wants to tell your story, with a few \"adjustments\".", "Un journal veut raconter ton histoire, avec quelques « retouches ».", "Um jornal quer contar sua história, com uns «ajustes»."],
    ["Contarla como fue", "Tell it as it was", "La raconter telle quelle", "Contar como foi"], { r: 4, c: 1 }, ["Sale en la página doce. La recortan tres personas.", "It runs on page twelve. Three people cut it out.", "Elle paraît en page douze. Trois personnes la découpent.", "Sai na página doze. Três pessoas recortam."],
    ["Dejar que la adornen", "Let them embellish it", "Les laisser l'enjoliver", "Deixar que enfeitem"], { r: 10, c: -1 }, ["Portada. No reconoces a la persona de la que hablan.", "Front page. You don't recognise the person they describe.", "La une. Tu ne reconnais pas la personne dont on parle.", "Capa. Você não reconhece a pessoa de quem falam."]],
];
// Datos poco conocidos de las piezas (se ven al terminar un encargo que las usa)
const HYSAB = {
  lana: ["La lana sigue abrigando mojada: la fibra puede absorber cerca de un tercio de su peso en agua sin sentirse empapada.", "Wool stays warm when wet: the fibre can absorb about a third of its weight in water without feeling soaked.", "La laine tient chaud même mouillée : la fibre absorbe près d'un tiers de son poids en eau sans paraître trempée.", "A lã aquece mesmo molhada: a fibra absorve cerca de um terço do seu peso em água sem parecer encharcada."],
  seda: ["Un solo capullo de gusano de seda puede dar un hilo continuo de cientos de metros.", "A single silkworm cocoon can yield one continuous thread hundreds of metres long.", "Un seul cocon de ver à soie peut donner un fil continu de plusieurs centaines de mètres.", "Um único casulo de bicho-da-seda pode dar um fio contínuo de centenas de metros."],
  lino: ["En Georgia aparecieron fibras de lino silvestre torcidas de hace unos 30.000 años; algunas parecen teñidas.", "Twisted wild flax fibres about 30,000 years old were found in Georgia; some seem to have been dyed.", "En Géorgie, on a trouvé des fibres de lin sauvage torsadées vieilles d'environ 30 000 ans ; certaines semblent teintes.", "Na Geórgia foram achadas fibras de linho selvagem torcidas de cerca de 30.000 anos; algumas parecem tingidas."],
  mezclilla: ["«Denim» viene de «de Nîmes», y «jeans», de Génova: dos ciudades escondidas en un pantalón.", "\"Denim\" comes from \"de Nîmes\" and \"jeans\" from Genoa: two cities hidden in one pair of trousers.", "« Denim » vient de « de Nîmes » et « jeans » de Gênes : deux villes cachées dans un pantalon.", "«Denim» vem de «de Nîmes», e «jeans», de Gênova: duas cidades escondidas numa calça."],
  bolsillos: ["En el siglo XVIII muchas mujeres llevaban los bolsillos aparte, atados a la cintura debajo de la falda.", "In the 18th century many women wore their pockets separately, tied round the waist under the skirt.", "Au XVIIIe siècle, beaucoup de femmes portaient des poches séparées, nouées à la taille sous la jupe.", "No século XVIII muitas mulheres usavam os bolsos separados, amarrados à cintura por baixo da saia."],
  micelio: ["El «cuero» de hongo sale del micelio, la red de hilos que el hongo teje bajo tierra. El hongo que se ve es solo la fruta.", "Mushroom \"leather\" comes from mycelium, the web of threads a fungus weaves underground. The mushroom you see is only the fruit.", "Le « cuir » de champignon vient du mycélium, le réseau de fils tissé sous terre. Le champignon visible n'en est que le fruit.", "O «couro» de cogumelo vem do micélio, a rede de fios que o fungo tece debaixo da terra. O cogumelo que se vê é só o fruto."],
  cierre: ["El cierre moderno de Gideon Sundback tardó en llegar a la ropa: primero se usó en botas y bolsas de tabaco.", "Gideon Sundback's modern zip was slow to reach clothes: it was first used on boots and tobacco pouches.", "La fermeture moderne de Gideon Sundback mit du temps à gagner les vêtements : elle servit d'abord aux bottes et aux blagues à tabac.", "O zíper moderno de Gideon Sundback demorou a chegar às roupas: primeiro foi usado em botas e bolsas de tabaco."],
  teclas: ["El teclado QWERTY es de la década de 1870. La historia de que se hizo para frenar a quien escribe es popular, pero se discute.", "The QWERTY keyboard dates from the 1870s. The story that it was meant to slow typists down is popular but disputed.", "Le clavier QWERTY date des années 1870. On raconte qu'il servait à ralentir les dactylos, mais c'est contesté.", "O teclado QWERTY é da década de 1870. A história de que foi feito para atrasar quem digita é popular, mas discutida."],
  baquelita: ["La baquelita, de Leo Baekeland, fue el primer plástico totalmente sintético. La anunciaban como «el material de los mil usos».", "Leo Baekeland's Bakelite was the first fully synthetic plastic. It was advertised as \"the material of a thousand uses\".", "La bakélite de Leo Baekeland fut le premier plastique entièrement synthétique. On la vantait comme « le matériau aux mille usages ».", "A baquelite, de Leo Baekeland, foi o primeiro plástico totalmente sintético. Era anunciada como «o material dos mil usos»."],
  aluminio: ["A mediados del siglo XIX el aluminio era tan difícil de obtener que se exhibía como metal precioso.", "In the mid-19th century aluminium was so hard to obtain that it was displayed as a precious metal.", "Au milieu du XIXe siècle, l'aluminium était si difficile à obtenir qu'on l'exposait comme un métal précieux.", "Em meados do século XIX o alumínio era tão difícil de obter que era exibido como metal precioso."],
  sol: ["La primera celda solar práctica, de 1954, convertía en electricidad cerca del 6 % de la luz que recibía.", "The first practical solar cell, in 1954, turned about 6% of the light it received into electricity.", "La première cellule solaire pratique, en 1954, transformait environ 6 % de la lumière reçue en électricité.", "A primeira célula solar prática, de 1954, transformava em eletricidade cerca de 6% da luz que recebia."],
  tacto: ["Las pantallas táctiles son más viejas de lo que parece: E. A. Johnson describió una para controlar el tráfico aéreo en los años sesenta.", "Touchscreens are older than they seem: E. A. Johnson described one for air traffic control in the 1960s.", "Les écrans tactiles sont plus vieux qu'on ne croit : E. A. Johnson en décrivit un pour le contrôle aérien dans les années 1960.", "As telas sensíveis ao toque são mais velhas do que parecem: E. A. Johnson descreveu uma para o controle de tráfego aéreo nos anos sessenta."],
};
