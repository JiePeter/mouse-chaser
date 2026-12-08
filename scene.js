const world = document.querySelector("#world");
const shelters = [
  [280, 291],
  [696, 163],
  [606, 375],
  [434, 125],
];
const stream =
  "M 793 -90 C 739 9 953 56 921 151 C 898 217 790 222 818 293 C 841 356 1011 389 973 497";
const defs = `<defs>
<!-- Herb and fallen leaves adapted from Twemoji v2.7.0, CC BY 4.0. See README.md. -->
<g id="herb" transform="translate(-5 -35)"><path fill="var(--leaf-mid,#81a56a)" d="M20.917 22.502c-2.706-.331-3.895-1.852-6.273-4.889 3.039-2.376 4.559-3.565 7.266-3.235 2.71.332 5.25 2.016 6.273 4.889-1.683 2.543-4.557 3.563-7.266 3.235zm-5.959 8.814c-2.549-.187-3.733-1.553-6.098-4.288 2.735-2.364 4.102-3.547 6.652-3.364 2.551.185 5.009 1.644 6.098 4.287-1.459 2.458-4.1 3.548-6.652 3.365zm-6.22-15.707c1.338 1.631 1.191 3.117.898 6.088-2.97-.294-4.456-.44-5.795-2.071-1.339-1.634-1.861-3.935-.898-6.088 2.301-.524 4.456.439 5.795 2.071zm21.116-5.448c-2.435 1.02-4.16.314-7.613-1.097 1.411-3.453 2.118-5.18 4.549-6.203 2.434-1.021 5.378-.826 7.612 1.096-.194 2.944-2.117 5.181-4.548 6.204zM17.103 6.608c.874 2.869-.124 4.742-2.119 8.488-3.745-1.996-5.619-2.994-6.494-5.864-.876-2.872-.315-6.18 2.118-8.49 3.308.561 5.619 2.993 6.495 5.866z"/><path fill="#a1b97b" d="M8.49 9.232c.862 2.828 2.702 3.843 6.338 5.781v-.005c-.07-2.521-2.733-10.876-4.267-14.214C8.172 3.102 7.62 6.381 8.49 9.232zm-5.592 4.429c-.89 2.118-.371 4.362.943 5.965 1.34 1.632 2.826 1.777 5.795 2.071-.997-1.937-4.911-6.388-6.738-8.036z"/><path fill="#678859" d="M21.91 14.378c-2.563-.312-4.077.75-6.808 2.879 1.746.105 8.786.745 13.06 2.037.006-.01.015-.017.021-.027-1.023-2.873-3.563-4.557-6.273-4.889zm-.304 13.565c-1.091-2.637-3.545-4.094-6.094-4.279-2.5-.179-3.87.961-6.498 3.232 2.767-.305 7.905-.87 12.592 1.047z"/><path fill="#a1b97b" d="M22.421 9.137c3.327 1.359 5.043 2.024 7.432 1.024 2.419-1.018 4.332-3.239 4.542-6.16-3.922.761-10.391 4.15-11.974 5.136z"/><path fill="#837753" d="M4.751 35.061c-.584-.091-1.363-.831-1.273-1.416.546-3.562 2.858-12.168 18.298-24.755.458-.375.976-.659 1.364-.212.391.447-.052.95-.498 1.339C9.354 21.587 7.128 30.751 6.619 34.082c-.091.585-1.283 1.067-1.868.979z"/></g>
<g id="fallen" transform="translate(-5 -35)"><path fill="var(--leaf-gold,#bcaa6a)" d="M14 20c0 4.418-2 12.562-13.062 13C3.562 29.125 0 24.418 0 20c0-4.418 2.582-8 7-8s7 3.582 7 8z"/><path fill="#9b8956" d="M7.997 21.582c0-.028.003-.053.003-.082V18h.542c2.93 0 5.449 2.5 5.449 2.5 0-.553-2.157-4.5-5.741-4.5H8V9c0-.552-.448-1-1-1s-1 .448-1 1v7h-.541C1.876 16 .015 19.947.015 20.5c0 0 2.223-2.5 5.152-2.5H6v2.042c0 .393-.02.749-.032 1.12l-.431-.009C1.954 21.083 1.011 24.52 1 25.072c0 0 1.277-1.983 4.206-1.925l.634.013c-.105 1.051-.26 1.993-.453 2.837-1.737.379-3.27 1.81-3.36 2.197 0 0 1.87-.487 2.864-.423C3.401 32.095.938 33 .938 33c.371 0 3.43-.973 5.398-4.45l.379.179c.82.489 1.745 2.217 1.745 2.217.186-.396.138-2.914-1.294-4.241.321-.905.565-1.931.702-3.094 2.711.79 4.223 3.659 4.223 3.659.128-.53-.741-4.749-4.094-5.688z"/><path fill="var(--leaf-gold,#bcaa6a)" d="M15.675 17.283c0 6.339 2.87 18.027 18.745 18.655-3.767-5.56 1.346-12.315 1.346-18.655 0-6.341-3.706-11.48-10.045-11.48-6.341-.001-10.046 5.139-10.046 11.48z"/><path fill="#9b8956" d="M28.296 21.8c4.201-.084 6.034 2.762 6.034 2.762-.017-.793-1.367-5.725-6.511-5.624l-.792.016c-.016-.523-.027-1.058-.027-1.611V15h1.349c4.205 0 7.394 3.023 7.394 3.023 0-.793-2.668-6.023-7.811-6.023H27V1.498c0-.792-.708-1.435-1.5-1.435-.793 0-1.5.643-1.5 1.435V12h-.073c-5.144 0-8.238 5.229-8.238 6.023 0 0 3.616-3.023 7.821-3.023H24v4.435c0 .072.004.14.005.211-4.573 1.502-5.77 7.325-5.589 8.068 0 0 2.062-3.917 5.771-5.163.209 1.724.586 3.239 1.077 4.566-1.843 1.948-1.896 5.322-1.638 5.872 0 0 1.324-2.479 2.503-3.181l.323-.152c2.846 4.915 7.217 6.281 7.746 6.281 0 0-3.507-1.288-5.625-7.495 1.37-.165 4.282.598 4.282.598-.131-.567-2.44-2.723-5.012-3.2-.268-1.197-.484-2.533-.632-4.02l1.085-.02z"/></g>
<linearGradient id="sky" x2="0" y2="1"><stop stop-color="#b6d7d4"/><stop offset="1" stop-color="#f1e7c8"/></linearGradient>
<pattern id="grain" width="93" height="69" patternUnits="userSpaceOnUse"><g fill="#557846" opacity=".21"><ellipse cx="18" cy="12" rx="1.9" ry="1"/><ellipse cx="58" cy="51" rx="2" ry="1.1"/><circle cx="77" cy="20" r="1.2"/></g></pattern>
<g id="fern"><g fill="#598951"><path d="M0 0Q-1-19-4-31Q2-24 1-8Q6-26 18-28Q8-16 2 0Q15-15 25-13Q16-5 2 2Q-14-2-22-15Q-7-12 0 0"/><path d="M-1-4Q-18-12-18-24Q-7-21-1-4" fill="#82a65f"/></g><path d="M0 0q9-16 17-26m-17 25-17-20" stroke="#72984e" stroke-width="1.1" fill="none"/></g>
<g id="reed"><path d="M0 0q-5-17-9-21m10 20 5-29m-6 29q3-11 12-17" stroke="#74894c" stroke-width="2" fill="none"/><path d="m-10-23 2 6m14-15-1 7" stroke="#947246" stroke-width="3.8" stroke-linecap="round"/></g>
<g id="pad"><path d="M0 0 9-3C5-12-15-9-15 0s20 11 24 1Z" fill="#78a97e"/><path d="m-9-3 6 2" stroke="#a9c790" stroke-width="1.2"/></g>
<g id="tuft" fill="none" stroke="#759950" stroke-width="2.1" stroke-linecap="round"><path d="M-6 0q-1-5-4-7m8 7q0-8 3-12m1 11q3-5 6-6"/></g>
<g id="blossom"><g fill="#fff7db"><ellipse cy="-3" rx="2.8" ry="3.6"/><ellipse cx="3" rx="3.7" ry="2.8"/><ellipse cy="3" rx="2.8" ry="3.5"/><ellipse cx="-3" rx="3.5" ry="2.8"/></g><circle r="2.1" fill="#e1a642"/></g>
<g id="stone"><path fill="#526448" opacity=".22" d="M-19 5q20-9 41 2l2 6q-22 8-44 0z"/><path d="m-20 4 8-15 15-4 14 8 4 13-15 6-20-1z" fill="#8d9c83"/><path d="m-20 4 8-15 15-4 9 6-9 11-17 4z" fill="#b9c1a7"/><path d="m-12-11 15-4 9 6-10-2z" fill="#d1d5bb"/></g>
<g id="shroom"><path d="M-2 1v6h4V0" fill="#f8e8bf"/><path d="M-8 1q1-12 9-10 6 1 8 10-8 4-17 0" fill="#bb6745"/><path d="m-3-4 2-1m4 1 2 1" stroke="#ffdda4" stroke-width="2.4"/></g>
<g id="log"><ellipse cy="8" rx="40" ry="12" fill="#506b41" opacity=".25"/><path d="M-30-13 31-11Q44 1 32 13l-64 2q-11-16 2-28" fill="#896643"/><path d="m-27-7 51 2m-54 8 43 2m-28-15 32 1" fill="none" stroke="#b9905d" stroke-width="3" stroke-linecap="round"/><ellipse cx="31" cy="1" rx="8" ry="12" fill="#d5b27c"/><ellipse cx="32" cy="1" rx="4" ry="8" fill="#78593d"/><path d="m-11-9-8-10 4-2 12 11" fill="#8f6c46"/></g>
<g id="mouseArt"><path data-tail="" d="M-9 1C-22 7-30-9-37-2" stroke="#975e4e" stroke-width="2.6" fill="none" stroke-linecap="round"/><ellipse cy="3" rx="15" ry="7" fill="#394b37" opacity=".25"/><ellipse cx="-3" rx="13" ry="8.5" fill="#855d47"/><ellipse cx="-5" cy="-2" rx="9" ry="5" fill="#a67b58"/><path d="M4-6Q13-6 20 1L11 6 4 6" fill="#95694e"/><circle cx="6" cy="-5" r="4.2" fill="#6d4b3c"/><circle cx="6" cy="-5" r="2.3" fill="#ce9a83"/><circle cx="13" cy="-2" r="1.5" fill="#242e26"/><circle cx="19" cy="1" r="1.4" fill="#4b3b32"/></g>
<g id="birdArt"><path d="m-7 1-15-6 4 9 14 3" fill="#344d50"/><ellipse rx="12" ry="8" fill="#d09a60"/><path d="M-10-2q5-10 17-3L1 2-10 4" fill="#577981"/><circle cx="9" cy="-5" r="6.8" fill="#4b6569"/><path d="m15-6 6 2-6 2" fill="#ae8044"/><circle cx="11.5" cy="-6.8" r="1.3" fill="#192d2e"/></g>
</defs>`;
const use = (id, x, y, s = 1, r = 0) =>
  `<use href="#${id}" transform="translate(${x} ${y}) rotate(${r}) scale(${s})"/>`;
function randomizer(seed) {
  return () =>
    (seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 4294967296;
}
function localDay(date = new Date()) {
  return (
    date.getFullYear() * 10000 + (date.getMonth() + 1) * 100 + date.getDate()
  );
}
let landscapeDay = localDay();
function dailyRandom(layer) {
  // Mix adjacent dates and keep each decorative layer independent.
  let seed = landscapeDay ^ layer;
  seed = Math.imul(seed ^ (seed >>> 16), 0x85ebca6b);
  return randomizer(Math.imul(seed ^ (seed >>> 13), 0xc2b2ae35));
}
function crown(x, y, s, palette, seed) {
  const rnd = randomizer(seed),
    [dark, mid, light, accent] = palette;
  let leaves = "";
  for (let i = 0; i < 34; i++) {
    let a = rnd() * 6.28,
      r = Math.sqrt(rnd()) * 32,
      lx = Math.cos(a) * r,
      ly = Math.sin(a) * r * 0.87;
    leaves += `<path transform="translate(${lx} ${ly}) rotate(${rnd() * 150 - 75})" d="M-4 1Q-2-5 4-3Q4 2-4 1" fill="${i % 3 ? accent : dark}" opacity=".65"/>`;
  }
  let lobes = "";
  for (let i = 0; i < 9; i++) {
    let a = i * 0.698;
    lobes += `<circle cx="${Math.cos(a) * 21}" cy="${Math.sin(a) * 18}" r="${17 + rnd() * 7}"/>`;
  }
  return `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="5" cy="12" rx="42" ry="32" fill="#406044" opacity=".21"/><g fill="${dark}" transform="translate(2 5)">${lobes}</g><g fill="${mid}">${lobes}</g><g fill="${light}" transform="translate(-4 -5) scale(.83)">${lobes}</g>${leaves}</g>`;
}
const greens = [
  ["#496e50", "#618d5a", "#79a267", "#a9bc78"],
  ["#6e863e", "#94a950", "#b1bf67", "#d1d487"],
  ["#3e6955", "#59846a", "#749c76", "#9eb88a"],
];
function meadow() {
  const rnd = randomizer(98);
  let s = '<rect width="1200" height="460" fill="#b5cf86"/>';
  for (let i = 0; i < 90; i++) {
    let x = rnd() * 1200,
      y = rnd() * 460,
      w = 20 + rnd() * 100;
    s += `<path d="M${x} ${y}q${w * 0.4} -19 ${w} -5t${w * 0.7} 9q-45 16 -100 8t-60 -12" fill="${i % 2 ? "#c3d894" : "#a6c67a"}" opacity=".52"/>`;
  }
  s += '<rect width="1200" height="460" fill="url(#grain)"/>';
  const ground = dailyRandom(101);
  for (let i = 0; i < 220; i++) {
    s += use(
      "tuft",
      ground() * 1200,
      ground() * 460,
      0.32 + ground() * 0.56,
      ground() * 28 - 14,
    );
  }
  for (let j = 0; j < 25; j++) {
    let x = ground() * 1200,
      y = ground() * 460;
    for (let i = 0; i < 5; i++)
      s += use(
        "blossom",
        x + ground() * 38,
        y + ground() * 19,
        0.35 + ground() * 0.34,
      );
  }
  for (let [width, color] of [
    [126, "#9ab575"],
    [118, "#d7c599"],
    [105, "#f0dbac"],
    [90, "#85bab0"],
    [78, "#93c9bf"],
  ])
    s += `<path d="${stream}" fill="none" stroke="${color}" stroke-width="${width}"/>`;
  s += `<path d="${stream}" fill="none" stroke="#c4e2cb" stroke-width="2.5" stroke-dasharray="18 27 7 40" transform="translate(-22 0)"/><path d="${stream}" fill="none" stroke="#6caca5" stroke-width="3" stroke-dasharray="30 70 12 43" transform="translate(17 0)"/>`;
  [
    [852, 63],
    [869, 67],
    [858, 187],
    [875, 184],
    [950, 135],
    [818, 286],
    [839, 304],
    [970, 369],
  ].forEach(
    ([x, y], i) => (s += use("stone", x, y, 0.28 + (i % 3) * 0.13, i * 15)),
  );
  [
    [849, 81],
    [875, 99],
    [874, 192],
    [780, 274],
    [797, 333],
    [1008, 405],
  ].forEach(
    ([x, y], i) => (s += use("reed", x, y, 0.62 + (i % 2) * 0.16, i * 3 - 8)),
  );
  [
    [901, 139],
    [914, 135],
    [832, 252],
    [838, 245],
  ].forEach(
    ([x, y], i) => (s += use("pad", x, y, i % 2 ? 0.42 : 0.66, i * 26)),
  );
  return s;
}
function vegetation(points) {
  return points
    .map(
      ([x, y], i) =>
        `<g transform="translate(${x} ${y}) rotate(${i % 2 ? 13 : -23}) scale(${0.63 + (i % 3) * 0.13})" style="--leaf-mid:${i % 2 ? "#849f62" : "#759b68"}"><g class="sprig" style="animation-delay:-${i * 0.7}s">${use("herb", 0, 0)}</g>${use("herb", 0, 0, 0.68, -72)}</g>`,
    )
    .join("");
}
function topScene() {
  let s = meadow(),
    front = "";
  const rnd = randomizer(654);
  const groups = [
    [26, 20, 9],
    [199, -25, 6],
    [506, -37, 8],
    [1095, 19, 9],
    [-18, 210, 6],
    [29, 444, 12],
    [300, 477, 6],
    [746, 472, 5],
    [1163, 393, 11],
    [1205, 190, 5],
  ];
  for (const [x, y, n] of groups) {
    for (let i = 0; i < n; i++)
      s += crown(
        x + (rnd() - 0.5) * 175,
        y + (rnd() - 0.5) * 91,
        0.65 + rnd() * 0.9,
        greens[Math.floor(rnd() * 3)],
        i + 53,
      );
  }
  [
    [245, 66],
    [557, 270],
    [1048, 208],
    [134, 345],
    [678, 58],
  ].forEach(([x, y], i) => {
    s +=
      use("stone", x, y, 0.66, i * 12) +
      use("stone", x + 18, y + 9, 0.32, -12) +
      use("tuft", x - 15, y + 11, 0.68);
  });
  [
    [170, 120],
    [369, 371],
    [736, 220],
    [1090, 303],
  ].forEach(
    ([x, y]) =>
      (s +=
        use("shroom", x, y, 0.75, -9) + use("shroom", x + 10, y + 3, 0.48, 12)),
  );
  [
    [90, 68],
    [225, 25],
    [1084, 80],
    [1137, 216],
    [1072, 373],
    [62, 371],
    [256, 450],
    [635, 444],
    [456, 58],
    [161, 274],
  ].forEach(
    ([x, y], i) => (s += use("fern", x, y, 0.65 + (i % 3) * 0.16, i * 12 - 24)),
  );
  shelters.forEach(([x, y], i) => {
    front +=
      i % 2
        ? crown(x, y, 0.77, greens[i % 3], 72 + i)
        : use("log", x, y, 1.03, i ? 16 : -19);
  });
  s += vegetation([
    [120, 75],
    [211, 88],
    [30, 310],
    [251, 302],
    [584, 380],
    [735, 180],
    [867, 60],
    [1080, 317],
    [1116, 234],
    [346, 434],
  ]);
  const leaves = dailyRandom(102);
  [
    [160, 79],
    [278, 319],
    [600, 398],
    [586, 385],
    [755, 196],
    [1040, 331],
    [354, 428],
    [216, 108],
  ].forEach(
    ([x, y], i) =>
      (s += use(
        "fallen",
        x + (leaves() - 0.5) * 53,
        y + (leaves() - 0.5) * 31,
        0.34 + leaves() * 0.24,
        leaves() * 320,
      )),
  );
  return [s, front];
}
function sideScene() {
  let s =
    '<rect width="1200" height="260" fill="url(#sky)"/><!--night sky--><circle class="sun" cx="930" cy="72" r="36" fill="#f8e7b6"/><path class="moon" d="M948 47a26 26 0 1 0 10 40 23 23 0 0 1-10-40" fill="#f4efd0"/><path d="M0 187Q160 42 342 155T737 137T1200 108V460H0" fill="#aac8ac"/><path d="M0 176Q224 238 440 155T850 175T1200 142V460H0" fill="#88aa89"/>';
  s +=
    '<path d="M0 208Q170 175 330 201T684 193T990 190T1200 193v34H0Z" fill="#9eb998"/>';
  const rnd = randomizer(44);
  for (let i = 0; i < 30; i++) {
    let x = i * 45,
      y = 158 + rnd() * 52;
    s +=
      `<path d="M${x} ${y}v66" stroke="#786e4d" stroke-width="9"/>` +
      crown(x, y, 0.75 + rnd() * 0.45, greens[i % 3], i + 1);
  }
  s +=
    '<path d="M0 222Q280 190 565 222T1200 208V460H0" fill="#a9c882"/><path d="M0 253Q260 226 496 248T953 240T1200 235v16q-120 17-247 10t-457 6T0 276" fill="#93c6ba"/><path d="M0 296Q280 265 600 289T1200 278V460H0" fill="#bbd28c"/>';
  for (let i = 0; i < 33; i++) {
    const x = rnd() * 1200,
      y = 245 + Math.sin(x / 80) * 3 + rnd() * 8;
    s += `<path d="M${x} ${y}h${6 + rnd() * 23}" stroke="#c7dcb7" opacity=".53" stroke-width="1.6" stroke-linecap="round"/>`;
  }
  const ground = dailyRandom(103);
  for (let i = 0; i < 150; i++)
    s += use(
      i % 8 ? "tuft" : "blossom",
      ground() * 1200,
      294 + ground() * 166,
      0.4 + ground() * 0.5,
    );
  for (let i = 0; i < 18; i++)
    s += use(
      "fallen",
      ground() * 1200,
      303 + ground() * 150,
      0.3 + ground() * 0.24,
      ground() * 270,
    );
  s +=
    '<path d="M420 339q20-27 28-49l16-47 4 1-5 28q30-16 39-24l22-1 12-5 2 2-13 7-22 2-43 31-8 27-9 29z" fill="#816a4b"/><path d="m450 291 9-12 43-28" stroke="#b49366" stroke-width="2" fill="none"/>';
  s += use("fern", 438, 342, 0.84, -17) + use("fern", 984, 377, 1.1, 9);
  let front = "";
  shelters.forEach(([x], i) => {
    front +=
      i % 2
        ? crown(x, 333, 0.8, greens[i % 3], 83 + i)
        : use("log", x, 337, 1.2, -6);
  });
  s += vegetation([
    [237, 346],
    [580, 354],
    [850, 363],
    [1013, 383],
    [66, 387],
    [437, 343],
  ]);
  return [s, front];
}
