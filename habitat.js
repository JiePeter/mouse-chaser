/* Habitat landmarks use the same identities in both projections.
   Coordinates denote foot contact, or the center of a concealed entrance. */
const sites = {
  den: { side: [82, 104], top: [134, 68] },
  bark: { side: [88, 174], top: [142, 100] },
  trunk: { side: [60, 320], top: [152, 140] },
  roots: { side: [76, 381], top: [171, 164] },
  nuts: { side: [204, 369], top: [230, 170] },
  cache: { side: [110, 392], top: [184, 180] },
  landing: { side: [555, 347], top: [516, 260] },
  look: { side: [613, 354], top: [566, 272] },
  walkEnd: { side: [686, 359], top: [628, 283] },
  canopy: { side: [235, -75], top: [182, -74] },
  high: { side: [390, 115], top: [362, 76] },
  twig: { side: [522, 248], top: [545, 136] },
  seeds: { side: [636, 371], top: [555, 296] },
  husks: { side: [665, 377], top: [580, 307] },
  spring: { side: [810, 317], top: [793, 263] },
  margin: { side: [745, 338], top: [716, 280] },
  litter: { side: [303, 365], top: [309, 349] },
  lip: { side: [345, 368], top: [349, 352] },
  grass: { side: [483, 366], top: [443, 322] },
  log: { side: [280, 337], top: [280, 291] },
  hollow: { side: [331, 332], top: [323, 277] },
};
const species = {
  gray: {
    name: "东部灰松鼠",
    type: "mouse",
    speed: 118,
    route: [
      "den",
      "bark",
      "trunk",
      "roots",
      "nuts",
      "cache",
      "roots",
      "trunk",
      "bark",
      "den",
    ],
  },
  crow: {
    name: "美洲乌鸦",
    type: "bird",
    speed: 178,
    route: ["canopy", "high", "landing", "look", "walkEnd", "high", "canopy"],
  },
  chickadee: {
    name: "黑顶山雀",
    type: "bird",
    speed: 210,
    route: ["canopy", "high", "seeds", "twig", "high", "canopy"],
  },
  junco: {
    name: "暗眼灯草鹀",
    type: "bird",
    speed: 163,
    route: [
      "canopy",
      "twig",
      "husks",
      "seeds",
      "husks",
      "margin",
      "spring",
      "twig",
      "canopy",
    ],
  },
  chipmunk: {
    name: "东部花栗鼠",
    type: "mouse",
    speed: 215,
    route: ["log", "hollow", "grass", "seeds", "grass", "hollow", "log"],
  },
  deermouse: {
    name: "鹿鼠",
    type: "mouse",
    speed: 154,
    route: [
      "litter",
      "lip",
      "grass",
      "husks",
      "margin",
      "spring",
      "grass",
      "lip",
      "litter",
    ],
  },
};
const phaseNames = { dawn: "晨光", day: "白昼", dusk: "暮色", night: "夜间" };
function localPhase(date = new Date()) {
  const hour = date.getHours();
  if (hour < 5 || hour >= 20) return "night";
  if (hour < 8) return "dawn";
  return hour < 17 ? "day" : "dusk";
}
function habitatArt(view) {
  const pos = (id) => sites[id][view];
  const [sx, sy] = pos("spring"),
    [fx, fy] = pos("seeds"),
    [lx, ly] = pos("litter");
  const rnd = dailyRandom(104);
  let rear = "",
    cover = "";
  if (view === "side") {
    rear += `<path d="M-35 462Q45 335 50 242Q68 156 37 19L5-24H94Q85 76 112 123Q158 141 217 131L304 115Q355 103 392 114L416 104L397 119Q355 116 308 127L221 148Q155 160 112 154Q98 239 88 309L72 371 102 405 65 397 26 460Z" fill="#665d46"/><path d="M80 154Q72 257 53 331M84 75l13 56m53 13q60 1 112-16" stroke="#928267" stroke-width="4" fill="none" stroke-linecap="round"/>`;
    for (const [x, y, z] of [
      [16, 12, 1.6],
      [92, 20, 1.35],
      [165, -4, 1.4],
      [247, 4, 1],
      [113, 76, 0.72],
      [1192, 32, 1.4],
      [1135, 2, 1.1],
    ])
      rear += crown(x, y, z, greens[2], x + 61);
  } else
    rear +=
      use("log", ...pos("high"), 0.78, -20) +
      use("log", ...pos("twig"), 0.55, 12);
  const [dx, dy] = pos("den"),
    [cx, cy] = pos("cache"),
    [nx, ny] = pos("nuts");
  if (view === "top")
    rear += `<path d="M134 66Q134 123 171 164l22 14" stroke="#88775d" stroke-width="15" fill="none" stroke-linecap="round"/>`;
  rear += `<ellipse cx="${dx}" cy="${dy}" rx="12" ry="17" fill="#494536" stroke="#84745c" stroke-width="3"/><path d="M${cx - 12} ${cy + 2}q9-6 24 0" stroke="#9d8960" stroke-width="2.2" fill="none"/><g id="cache-mound" opacity="0" transform="translate(${cx} ${cy})"><path d="M-12 2q8-9 19-4l8 5z" fill="#aa9062"/><ellipse cx="6" cy="0" rx="2" ry="1" fill="#837555"/></g>`;
  for (let i = 0; i < 5; i++) {
    const x = nx + (rnd() - 0.5) * 38,
      y = ny + (rnd() - 0.5) * 14;
    rear += `<g transform="translate(${x} ${y}) rotate(${rnd() * 85 - 40})"><ellipse rx="3" ry="4" fill="#aa7648"/><path d="M-4-1q-1-5 6-4l2 3z" fill="#70593c"/></g>`;
  }
  rear += `<g transform="translate(${sx} ${sy})"><path d="M-8-4q17-22 48-28t56 18q16 18-15 24t-77-3z" fill="#9eaf83"/><path d="M-5-3q15-18 51-23t49 17q7 13-18 17T-5-3Z" fill="#80b9b4"/><path d="M18 0q18 6 32 2m8-12q15 4 23 1" fill="none" stroke="#c2e3cf" stroke-width="2.4"/>${use("stone", 45, -32, 1.05, -5)}${use("stone", 65, -29, 0.71, 18)}<path d="M49-27q-5 3-5 11l-4 3m13-13q-4 5-4 12" stroke="#dbefe0" fill="none" stroke-width="2.2" stroke-linecap="round"/><ellipse class="ripple" cx="44" cy="-11" rx="9" ry="2.4" fill="none" stroke="#d7e9ce"/></g>`;
  rear += `<g transform="translate(${fx} ${fy})"><path d="M-39 4Q-20-14 12-7t47 11q-5 12-44 11T-39 4" fill="#b7ab78"/>`;
  for (let i = 0; i < 32; i++) {
    let x = rnd() * 78 - 29,
      y = rnd() * 15 - 3;
    rear += `<ellipse cx="${x}" cy="${y}" rx="${1.8 + rnd() * 1.6}" ry="1.4" transform="rotate(-28 ${x} ${y})" fill="${i % 3 ? "#8b6c45" : "#e3ca8f"}"/>`;
  }
  rear += "</g>";
  cover += `<g transform="translate(${lx} ${ly})"><path d="M-55 5Q-42-14-14-16t49 10l8 13q-31 11-98-2" fill="#8b804f"/><ellipse cx="19" cy="0" rx="16" ry="7" fill="#584d38"/>`;
  for (let i = 0; i < 30; i++) {
    cover += `<g style="--leaf-gold:${["#ac925c", "#c59b64", "#b9a765", "#9a915a"][i % 4]}">${use("fallen", rnd() * 73 - 52, rnd() * 20 - 8, 0.37 + rnd() * 0.28, rnd() * 170 - 85)}</g>`;
  }
  return [rear, cover + "</g>"];
}
function atmosphere() {
  const rnd = randomizer(620);
  let stars = "",
    rain = "";
  for (let i = 0; i < 42; i++)
    stars += `<circle cx="${rnd() * 1200}" cy="${rnd() * 147}" r="${0.6 + rnd()}" fill="#fff5ce"/>`;
  for (let i = 0; i < 72; i++)
    rain += `<path d="M${rnd() * 1220} ${rnd() * 550 - 90}l-3 9"/>`;
  return [
    `<g class="stars">${stars}</g>`,
    `<g class="rain" stroke="#c4e0dd" stroke-width="1.3" opacity=".64">${rain}</g>`,
  ];
}
