const $ = (id) => document.getElementById(id);
const paths = {
  paw: '<g fill="currentColor" stroke="none"><ellipse cx="5" cy="9" rx="2.4" ry="3.3" transform="rotate(-20 5 9)"/><ellipse cx="10" cy="5" rx="2.4" ry="3.4"/><ellipse cx="16" cy="5.5" rx="2.4" ry="3.3"/><ellipse cx="20" cy="10" rx="2.3" ry="3.1" transform="rotate(20 20 10)"/><path d="M4.8 17q1-3 3.4-5.6 4.1-5 8.2.5l2.3 3.4q3 6-3 5.2-3.2-1.2-5.4-.2-7.1 2.2-5.5-3.3"/></g>',
  help: '<circle cx="12" cy="12" r="9"/><path d="M9.4 9a2.8 2.8 0 1 1 4.1 2.5q-1.5.7-1.5 2.5m0 2.5v.2"/>',
  expand: '<path d="M9 4H4v5m11-5h5v5M4 15v5h5m11-5v5h-5"/>',
  mouse:
    '<path d="M6 15q-3-8 5-9 7-1 10 7l-3 3-8 1q-3 0-4-2Zm0 0q-6 4-4-3"/><circle cx="14" cy="7" r="2.3"/><path d="M17 11h.2"/>',
  bird: '<path d="m2 15 7-1 4-8q4-5 7 1l2 1-3 2q-2 10-13 8zm6 4-1 2m5-3-1 3"/>',
  both: '<path d="M4 6h3q3 0 6 6t5 6h3m-4-3 4 3-4 3M4 18h3q2 0 4-3m3-6q2-3 4-3h3m-4-3 4 3-4 3"/>',
  top: '<path d="m2 10 10-6 10 6-10 6zm2 5 8 5 8-5"/>',
  side: '<path d="m3 18 6-10 5 8 3-5 5 7z"/><circle cx="16" cy="6" r="2"/>',
  pause: '<path stroke-width="3.5" d="M8 5v14M16 5v14"/>',
  play: '<path fill="currentColor" d="m8 5 11 7-11 7z"/>',
  leaf: '<path d="M4 19Q1 6 19 4q0 15-13 13m-2 3 10-11"/>',
};
function icon(name) {
  return `<svg class="icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${paths[name]}</svg>`;
}
const english = document.documentElement.lang === "en";
const labels = {
  操作指南: "Controls",
  投影全屏: "Fullscreen",
  鼠类: "Rodents",
  飞鸟: "Birds",
  混合: "Both",
  俯视: "Overhead",
  窗景: "Window",
  继续观察: "Resume",
  暂停观察: "Pause",
  已暂停: "Paused",
  观察中: "Watching",
  自然来访: "Natural visits",
  等待访客: "Waiting for wildlife",
  晨光: "Dawn",
  白昼: "Day",
  暮色: "Dusk",
  夜间: "Night",
  东部灰松鼠: "Eastern gray squirrel",
  美洲乌鸦: "American crow",
  东部花栗鼠: "Eastern chipmunk",
  鹿鼠: "Deer mouse",
  黑顶山雀: "Black-capped chickadee",
  暗眼灯草鹀: "Dark-eyed junco",
  树洞: "in its den",
  抱干: "on the trunk",
  停步: "resting",
  拾果: "collecting a nut",
  埋果: "burying a nut",
  落地: "landed",
  观察: "looking around",
  步行: "walking",
  攀爬: "climbing",
  林冠外: "out of sight",
  栖枝: "perching",
  拾籽: "collecting seeds",
  翻找: "foraging",
  饮水: "drinking",
  张望: "watching",
  探头: "peeking out",
  叶下: "under leaves",
  洞内: "in its den",
  嗅探: "sniffing",
  警戒: "alert",
  惊飞: "taking flight",
  回避: "seeking cover",
  跳行: "hopping",
  飞行: "flying",
  穿行: "scurrying",
  敲籽: "cracking a seed",
};
const tr = (text) => (english ? (labels[text] ?? text) : text);
$("logo").innerHTML = icon("paw");
$("leaf").innerHTML = icon("leaf");
$("project").innerHTML = icon("expand") + tr("投影全屏");
$("help").innerHTML = icon("help") + tr("操作指南");
const names = {
  mouse: "鼠类",
  bird: "飞鸟",
  both: "混合",
  top: "俯视",
  side: "窗景",
};
let animal = "both",
  view = "side",
  paused = matchMedia("(prefers-reduced-motion: reduce)").matches,
  zoom = 1,
  pan = [0, 0],
  tempo = 1,
  time = 0,
  last = 0;
let follow = [444, 257];
let subjects = [],
  actorsLayer,
  trailLayer,
  trail = [];
let lighting = localPhase(),
  weather = "clear",
  visitor = "auto";
const restActions = {
  den: "树洞",
  bark: "抱干",
  trunk: "抱干",
  roots: "停步",
  nuts: "拾果",
  cache: "埋果",
  landing: "落地",
  look: "观察",
  walkEnd: "观察",
  canopy: "林冠外",
  high: "栖枝",
  twig: "栖枝",
  seeds: "拾籽",
  husks: "翻找",
  spring: "饮水",
  margin: "张望",
  lip: "探头",
  litter: "叶下",
  log: "洞内",
  hollow: "探头",
  grass: "嗅探",
};
const visitingOrders = new Map();
function chooseSpecies(type, previous) {
  if (visitor !== "auto") return visitor;
  if (type === "mouse" && lighting === "night") return "deermouse";
  const cycle =
    type === "bird"
      ? ["crow", "chickadee", "junco"]
      : lighting === "day"
        ? ["gray", "chipmunk"]
        : ["deermouse", "gray", "chipmunk"];
  const key = cycle.join(",");
  if (!visitingOrders.has(key)) {
    for (let i = cycle.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [cycle[i], cycle[j]] = [cycle[j], cycle[i]];
    }
    visitingOrders.set(key, cycle);
  }
  const order = visitingOrders.get(key);
  return order[(order.indexOf(previous) + 1) % order.length];
}
function actorArt(id) {
  if (id === "gray") return squirrelArt();
  if (id === "crow") return crowArt();
  if (species[id].type === "bird") {
    let art = birdMarkup()
      .replaceAll("#ca7850", id === "chickadee" ? "#f5efde" : "#697371")
      .replaceAll("#53746a", id === "chickadee" ? "#343d3b" : "#616e73")
      .replaceAll("#f2d4a1", id === "chickadee" ? "#ddcfac" : "#e3ded2");

    return art;
  }
  let art = $("mouseArt").innerHTML;
  if (id === "deermouse")
    return (
      art +
      '<path d="M-9 5q7 5 16 0" fill="none" stroke="#e1d8bc" stroke-width="2"/>'
    );
  return (
    art.replace(
      /<path data-tail=""[^>]*><\/path>/,
      '<path data-tail="" d="M-10 1Q-20 5-25-6t-14-6q8 1 12 13t18 6" fill="#ac8054"/>',
    ) +
    '<g fill="none" stroke-linecap="round"><path d="M-14-3q8-5 17-1m-17 5q8-4 15-2" stroke="#503d31" stroke-width="1.8"/><path d="M-12-2q7-3 14-1" stroke="#e9cf96" stroke-width="1.3"/></g>'
  );
}
function makeActor(id, index) {
  const profile = species[id],
    node = profile.route[index],
    [x, y] = sites[node][view];
  const g = document.createElementNS(world.namespaceURI, "g");
  actorsLayer.append(g);
  g.innerHTML =
    '<ellipse fill="#384f3c" rx="14" ry="3.5"/><g class="body">' +
    actorArt(id) +
    '<ellipse class="cargo" cx="17" cy="0" rx="3.3" ry="1.8" fill="#d1a559"/></g>';
  return {
    id,
    type: profile.type,
    index,
    node,
    x,
    y,
    g,
    body: g.querySelector(".body"),
    shadow: g.firstElementChild,
    tail: g.querySelector("[data-tail]"),
    head: g.querySelector(".crowhead"),
    feet: [...g.querySelectorAll(".stride1,.stride2")],
    wings: [...g.querySelectorAll(".farwing,.nearwing")],
    paw: g.querySelector(".forepaw"),
    cargo: g.querySelector(".cargo"),
    carrying: false,
    phase: "rest",
    wait: 1.4,
    elapsed: 0,
    duration: 1,
    dir: 1,
    angle: 0,
    alt: 0,
    flight: 0,
    track: 0,
    alert: 0,
    retreat: false,
    cooldown: 0,
    initialLift: 0,
  };
}
function startLeg(a) {
  const route = species[a.id].route;
  if (a.index === route.length - 1) {
    const next = chooseSpecies(a.type, a.id);
    if (next !== a.id) {
      const fresh = makeActor(next, 0);
      a.g.remove();
      Object.assign(a, fresh);
    } else a.index = 0;
  }
  const plan = species[a.id].route;
  let next = a.index + 1;
  // Rain shortens exposed feeding visits. Both routes still lead through their real exit.
  if (weather === "rain" && a.node === "seeds" && a.id === "junco")
    next = plan.lastIndexOf("twig");
  if (weather === "rain" && a.node === "husks" && a.id === "deermouse")
    next = plan.lastIndexOf("grass");
  moveBetween(a, a.node, next);
}
function moveBetween(a, from, next) {
  const plan = species[a.id].route;
  a.node = from;
  a.from = a.node;
  if (a.node === "seeds" && ["chipmunk", "chickadee"].includes(a.id))
    a.carrying = true;
  if (a.id === "gray" && from === "nuts") a.carrying = true;
  a.index = next;
  a.node = plan[next];
  [a.sx, a.sy] = [a.x, a.y];
  [a.tx, a.ty] = sites[a.node][view];
  let dx = a.tx - a.x,
    dy = a.ty - a.y,
    dist = Math.hypot(dx, dy);
  a.hop =
    a.type === "bird" &&
    ["husks", "seeds", "margin", "spring"].includes(a.node) &&
    ["husks", "seeds", "margin", "spring"].includes(a.from);
  a.bend =
    a.type === "mouse" &&
    (a.node === "log" ||
      a.node === "litter" ||
      a.from === "log" ||
      a.from === "litter")
      ? 0
      : (Math.random() - 0.5) * Math.min(dist * 0.24, 46);
  a.duration = Math.max(
    0.32,
    dist / (species[a.id].speed * (0.88 + Math.random() * 0.24)),
  );
  a.walk =
    a.id === "crow" &&
    ["landing", "look", "walkEnd"].includes(from) &&
    ["look", "walkEnd"].includes(a.node);
  a.climb =
    a.id === "gray" &&
    ["den", "bark", "trunk", "roots"].includes(from) &&
    ["den", "bark", "trunk", "roots"].includes(a.node);
  if (a.walk) {
    a.hop = false;
    a.duration = dist / 35;
  }
  if (a.climb) {
    a.bend = 0;
    a.duration = dist / 104;
  }
  a.elapsed = 0;
  a.phase = "move";
  a.dir = dx < 0 ? -1 : 1;
}
function concealed(a) {
  return (
    a.phase === "rest" && ["log", "litter", "canopy", "den"].includes(a.node)
  );
}
function waitAt(a) {
  if (a.id === "gray" && a.node === "cache") return 2.2;
  if (a.id === "gray" && ["bark", "trunk"].includes(a.node)) return 0.32;
  if (a.id === "crow" && a.node === "look") return 2.4;
  if (concealed(a)) return (weather === "rain" ? 5 : 2) + Math.random() * 2;
  if (a.node === "seeds" && a.id === "chickadee") return 0.45;
  if (a.node === "twig" && a.carrying) return 2.6;
  if (a.node === "spring") return 2.1;
  if (a.node === "seeds" && a.id === "chipmunk") return 2.3;
  return 0.55 + Math.random() * 1.5;
}
function step(a, dt) {
  a.cooldown = Math.max(0, a.cooldown - dt);
  if (a.alert > 0) {
    a.alert = Math.max(0, a.alert - dt);
    if (!a.alert) describeVisitors();
    return;
  }
  if (a.phase === "rest") {
    if (a.node === "canopy" && lighting === "night" && visitor === "auto")
      return;
    a.wait -= dt;
    if (a.id === "gray" && a.node === "cache" && a.carrying && a.wait < 0.85) {
      a.carrying = false;
      $("cache-mound").setAttribute("opacity", "1");
    }
    if (a.wait <= 0) {
      if (a.node === "twig" || a.node === "log") a.carrying = false;
      startLeg(a);
      describeVisitors();
    }
    return;
  }
  a.elapsed += dt;
  let p = Math.min(1, a.elapsed / a.duration),
    u = p * p * (3 - 2 * p),
    arc = Math.sin(Math.PI * u);
  let oldX = a.x,
    oldY = a.y;
  a.x = a.sx + (a.tx - a.sx) * u;
  a.y = a.sy + (a.ty - a.sy) * u + a.bend * arc * (view === "side" ? 0.12 : 1);
  if (Math.hypot(a.x - oldX, a.y - oldY) > 0.015)
    a.angle =
      (Math.atan2((a.y - oldY) * a.dir, Math.abs(a.x - oldX)) * 180) / Math.PI;
  if (a.type === "bird") {
    if (weather === "wind" && !a.hop) a.x += Math.sin(Math.PI * p) * 7;
    const lift = Math.sin(Math.PI * p) ** 0.92;
    a.alt = a.hop
      ? 9 *
        Math.abs(
          Math.sin(Math.PI * p * Math.max(1, Math.round(a.duration * 3))),
        )
      : lift *
        (1.23 - 0.46 * p) *
        (view === "side" ? Math.min(62, Math.abs(a.tx - a.sx) * 0.22) : 22);
    if (a.walk) {
      a.alt = 0;
    }
    a.alt += a.initialLift * (1 - u);
    a.flight = a.walk || a.hop ? 0 : Math.min(1, lift * 3.2);
  }
  if (
    a.type === "mouse" &&
    !a.climb &&
    Math.hypot(a.x - oldX, a.y - oldY) > 0.01
  ) {
    a.track += Math.hypot(a.x - oldX, a.y - oldY);
    if (a.track > 15) {
      a.track = 0;
      let mark = document.createElementNS(world.namespaceURI, "path");
      mark.setAttribute("d", "M-2 -2l2 0m1 4 2 0");
      mark.setAttribute(
        "transform",
        `translate(${a.x} ${a.y}) rotate(${a.angle})`,
      );
      mark.setAttribute("stroke", "#776d46");
      mark.setAttribute("stroke-width", "1.6");
      mark.setAttribute("stroke-linecap", "round");
      trailLayer.append(mark);
      trail.push([mark, time]);
    }
  }
  if (p === 1) {
    a.retreat = false;
    a.initialLift = 0;
    a.phase = "rest";
    a.x = a.tx;
    a.y = a.ty;
    if (a.node === "log") a.carrying = false;
    a.wait = waitAt(a);
    describeVisitors();
    a.alt = 0;
    a.flight = 0;
  }
}
function paint(a) {
  let bob =
    a.phase === "rest" ? Math.sin(time * 3) * 0.5 : Math.sin(time * 27) * 0.8;
  a.g.style.visibility = concealed(a) ? "hidden" : "";
  const resting = a.phase === "rest",
    bird = a.type === "bird",
    side = view === "side";
  const feeding =
    resting &&
    (a.node === "seeds" ||
      a.node === "husks" ||
      a.node === "spring" ||
      (a.node === "twig" && a.carrying));
  const beat =
    feeding && !a.alert
      ? Math.max(
          0,
          Math.sin(
            time * (a.node === "spring" ? 3.2 : a.id === "junco" ? 9 : 6),
          ),
        )
      : 0;
  if (resting && bird) bob = 0;
  const groundOffset = side ? (bird ? 12 : 6) : 0;
  a.g.setAttribute("transform", `translate(${a.x} ${a.y})`);
  a.shadow.setAttribute(
    "opacity",
    side && bird && a.y < 290 ? 0 : 0.18 * (1 - a.flight * 0.55),
  );
  a.body.setAttribute(
    "transform",
    `translate(0 ${bob - a.alt - groundOffset + beat * 1.4}) scale(${a.dir} 1) rotate(${(side ? (bird ? a.flight * (-10 + 18 * Math.min(1, a.elapsed / a.duration)) : 0) : a.angle) + beat * (side ? 17 : 5) - (a.alert ? 13 : 0)})`,
  );
  a.cargo.setAttribute("cx", a.node === "twig" && resting ? 3 : 17);
  a.cargo.setAttribute("cy", a.node === "twig" && resting ? 9 : 0);
  if (a.id === "gray") {
    const digging = resting && a.node === "cache";
    const tilt =
      a.climb && side
        ? a.angle
        : digging
          ? 12 + 5 * Math.sin(time * 12)
          : side
            ? 0
            : a.angle;
    a.body.setAttribute(
      "transform",
      `translate(0 ${side ? -7 : 0}) scale(${a.dir} 1) rotate(${tilt})`,
    );
    a.paw.setAttribute(
      "transform",
      `rotate(${digging ? 24 * Math.sin(time * 15) : 0} 7 3)`,
    );
    a.cargo.setAttribute("cx", 26);
    a.cargo.setAttribute("cy", 3);
    a.cargo.setAttribute("rx", 4);
    a.cargo.setAttribute("ry", 3.4);
    if (a.climb) a.shadow.setAttribute("opacity", 0);
  }
  if (a.id === "crow") poseCrow(a, time, side);
  a.cargo.setAttribute("visibility", a.carrying ? "visible" : "hidden");
  if (a.tail) {
    const scurry = a.phase === "move" ? 1 : 0.18;
    a.tail.setAttribute(
      "transform",
      `rotate(${Math.sin(time * (scurry > 0.5 ? 18 : 4)) * scurry * 8} -9 1)`,
    );
  }
  if (a.type === "bird") {
    const layer = a.alt > 15 ? $("air") : actorsLayer;
    if (a.g.parentNode !== layer) layer.append(a.g);
  }
  if (a.type === "bird" && a.id !== "crow")
    poseBird(a.body, a.flight, time, view, a.elapsed / a.duration || 0);
}
function describeVisitors() {
  const names = subjects
    .filter((a) => !concealed(a))
    .map(
      (a) =>
        tr(species[a.id].name) +
        " · " +
        tr(
          a.alert
            ? "警戒"
            : a.retreat
              ? a.type === "bird"
                ? "惊飞"
                : "回避"
              : a.phase === "move" && a.walk
                ? "步行"
                : a.phase === "move" && a.climb
                  ? "攀爬"
                  : a.phase === "move"
                    ? a.type === "bird"
                      ? a.hop
                        ? "跳行"
                        : "飞行"
                      : "穿行"
                    : a.node === "twig" && a.carrying
                      ? "敲籽"
                      : restActions[a.node],
        ),
    );
  $("visiting").textContent =
    tr(phaseNames[lighting]) + "　" + (names.join("　/　") || tr("等待访客"));
}
function drawLandscape() {
  $("stage").dataset.angle = view;
  const [back, front] = view === "top" ? topScene() : sideScene();
  const [resources, cover] = habitatArt(view);
  const [stars, rain] = atmosphere();
  world.innerHTML =
    defs +
    back.replace("<!--night sky-->", stars) +
    resources +
    '<g id="tracks"/><g id="actors"/>' +
    front +
    cover +
    '<g id="air"/>' +
    rain;
  actorsLayer = $("actors");
  trailLayer = $("tracks");
}
function refreshLandscape() {
  const liveLayers = ["actors", "air", "tracks"].map((id) => $(id));
  const mound = $("cache-mound").getAttribute("opacity");
  drawLandscape();
  for (const layer of liveLayers) $(layer.id).replaceWith(layer);
  actorsLayer = $("actors");
  trailLayer = $("tracks");
  $("cache-mound").setAttribute("opacity", mound);
}
function renderScene(previous = []) {
  drawLandscape();
  trail = [];
  subjects = [];
  for (const type of ["mouse", "bird"]) {
    if (animal !== "both" && animal !== type) continue;
    if (visitor !== "auto" && species[visitor].type !== type) continue;
    if (type === "bird" && visitor === "auto" && lighting === "night") continue;
    const old = previous.find((a) => a.type === type);
    const id = old?.id || chooseSpecies(type);
    const initial = type === "bird" ? 1 : id === "deermouse" ? 1 : 2;
    const a = makeActor(id, old?.index ?? initial);
    if (old) {
      a.alert = old.alert;
      a.cooldown = old.cooldown;
      a.retreat = old.retreat;
      a.wait = old.wait;
      a.dir = old.dir;
      a.carrying = old.carrying;
      if (old.phase === "move") {
        [a.x, a.y] = sites[old.from][view];
        moveBetween(a, old.from, old.index);
        a.elapsed = (old.elapsed / old.duration) * a.duration;
        step(a, 0);
      }
    }
    subjects.push(a);
    paint(a);
  }
  if (subjects.length) follow = [subjects[0].x, subjects[0].y];
  camera();
  describeVisitors();
}
function updateVisitors() {
  const choices = Object.entries(species).filter(
    ([, p]) => animal === "both" || p.type === animal,
  );
  if (!choices.some(([id]) => id === visitor)) visitor = "auto";
  $("visitor").innerHTML =
    `<option value="auto">${tr("自然来访")}</option>` +
    choices
      .map(([id, p]) => `<option value="${id}">${tr(p.name)}</option>`)
      .join("");
  $("visitor").value = visitor;
}
function environment() {
  if (localDay() !== landscapeDay) {
    landscapeDay = localDay();
    refreshLandscape();
  }
  const phase = $("light").value === "system" ? localPhase() : $("light").value;
  const changed = lighting !== phase;
  lighting = phase;
  weather = $("weather").value;
  $("stage").dataset.light = lighting;
  $("stage").dataset.weather = weather;
  if (changed && visitor === "auto") {
    // Let visitors finish the trip and change species only under cover.
    if (
      lighting !== "night" &&
      animal !== "mouse" &&
      !subjects.some((a) => a.type === "bird")
    ) {
      const arriving = makeActor(chooseSpecies("bird"), 0);
      subjects.push(arriving);
      paint(arriving);
    }
  }
  describeVisitors();
}
$("light").onchange = $("weather").onchange = environment;
$("visitor").onchange = (e) => {
  visitor = e.target.value;
  pan = [0, 0];
  renderScene();
};
setInterval(environment, 60000);
document.addEventListener("visibilitychange", () => {
  if (!document.hidden) environment();
});
function camera() {
  let box = $("stage").getBoundingClientRect(),
    ratio = box.width / Math.max(1, box.height);
  let w = Math.min(1200, 460 * ratio) / zoom,
    h = Math.min(460, 1200 / ratio) / zoom;
  const clamp = (v, min, max) => Math.max(min, Math.min(max, v));
  let cx = 600,
    cy = 230;
  if (view === "side" && zoom === 1) {
    world.setAttribute("preserveAspectRatio", "xMidYMid meet");
    const frameWidth = Math.max(940, Math.min(1200, 460 * ratio));
    const frameHeight = Math.min(460, Math.max(360, frameWidth / ratio));
    world.setAttribute(
      "viewBox",
      [
        0,
        (460 - frameHeight) * 0.55,
        frameWidth,
        frameHeight,
      ].join(" "),
    );
    return;
  }
  world.setAttribute("preserveAspectRatio", "xMidYMid slice");
  if ((ratio < 1.3 || zoom > 1) && subjects.length) {
    let a = subjects[0];
    const visualY = a.y - a.alt;
    follow[0] = clamp(follow[0], a.x - w * 0.28, a.x + w * 0.28);
    follow[1] = clamp(follow[1], visualY - h * 0.28, visualY + h * 0.28);
    [cx, cy] = follow;
  }
  let x = clamp(cx + pan[0] - w / 2, 0, 1200 - w),
    y = clamp(cy + pan[1] - h / 2, 0, 460 - h);
  world.setAttribute("viewBox", [x, y, w, h].join(" "));
}
function controls() {
  document.body.classList.toggle("resting", paused);
  for (let b of document.querySelectorAll(
    "button[data-animal],button[data-view]",
  )) {
    let v = b.dataset.animal || b.dataset.view;
    b.innerHTML = icon(v) + tr(names[v]);
    b.setAttribute("aria-pressed", v === animal || v === view);
  }
  $("pause").innerHTML = icon(paused ? "play" : "pause");
  $("pause").setAttribute("aria-label", tr(paused ? "继续观察" : "暂停观察"));
  $("status").textContent = tr(paused ? "已暂停" : "观察中");
  $("scale").textContent = Math.round(zoom * 100) + "%";
  $("minus").disabled = zoom <= 1;
  $("plus").disabled = zoom >= 2;
}
document.querySelectorAll("button[data-animal],button[data-view]").forEach(
  (b) =>
    (b.onclick = () => {
      const old = b.dataset.view ? subjects : [];
      if (b.dataset.animal) {
        animal = b.dataset.animal;
        visitor = "auto";
        updateVisitors();
      } else view = b.dataset.view;
      pan = [0, 0];
      renderScene(old);
      controls();
    }),
);
$("pause").onclick = () => {
  paused = !paused;
  controls();
};
$("tempo").oninput = (e) => {
  tempo = e.target.value / 10;
  $("rate").textContent = tempo.toFixed(1) + "×";
};
function magnify(d) {
  zoom = Math.max(1, Math.min(2, zoom + d));
  if (zoom === 1) pan = [0, 0];
  camera();
  controls();
}
$("minus").onclick = () => magnify(-0.25);
$("plus").onclick = () => magnify(0.25);
function disturb(x, y) {
  if (paused) return;
  const flash = document.createElementNS(world.namespaceURI, "circle");
  flash.setAttribute("cx", x);
  flash.setAttribute("cy", y);
  flash.setAttribute("r", 11);
  flash.setAttribute("class", "disturbance");
  world.append(flash);
  setTimeout(() => flash.remove(), 590);
  for (const a of subjects) {
    if (concealed(a) || a.cooldown > 0 || a.retreat) continue;
    const height = view === "side" ? (a.type === "bird" ? 12 : 6) : 0;
    const distance = Math.hypot(a.x - x, a.y - a.alt - height - y);
    if (distance > 146) continue;
    const airborne = a.alt > 5;
    if (distance > 63 && !airborne) {
      a.alert = 0.72;
    } else {
      const route = species[a.id].route;
      let goal =
        a.id === "gray"
          ? a.climb
            ? "bark"
            : "roots"
          : a.id === "crow"
            ? "high"
            : a.id === "chipmunk"
              ? "hollow"
              : a.id === "deermouse"
                ? "lip"
                : a.id === "junco"
                  ? "twig"
                  : "high";
      if (a.id === "gray" && (a.node === "trunk" || a.node === "bark"))
        goal = "bark";
      if (
        Math.hypot(a.x - sites[goal][view][0], a.y - sites[goal][view][1]) < 40
      )
        goal = a.id === "gray" && goal === "roots" ? "trunk" : route.at(-1);
      const carrying = a.carrying;
      a.initialLift = a.alt;
      moveBetween(a, a.node, route.lastIndexOf(goal));
      a.carrying = carrying;
      a.retreat = true;
      a.alert = 0;
      a.hop = false;
      a.duration *= 0.65;
    }
    a.cooldown = 1.2;
    paint(a);
  }
  describeVisitors();
}
let drag;
world.onpointerdown = (e) => {
  if (!e.isPrimary || e.button !== 0) return;
  drag = {
    id: e.pointerId,
    x: e.clientX,
    y: e.clientY,
    pan: [...pan],
    moved: false,
  };
  world.setPointerCapture(e.pointerId);
};
world.onpointermove = (e) => {
  if (!drag || drag.id !== e.pointerId) return;
  const dx = e.clientX - drag.x,
    dy = e.clientY - drag.y;
  if (Math.hypot(dx, dy) > 6) drag.moved = true;
  if (zoom <= 1 || !drag.moved) return;
  const factor = 1 / world.getScreenCTM().a;
  pan = [drag.pan[0] - dx * factor, drag.pan[1] - dy * factor];
  camera();
};
world.onpointerup = (e) => {
  if (!drag || drag.id !== e.pointerId) return;
  const tap =
    !drag.moved && Math.hypot(e.clientX - drag.x, e.clientY - drag.y) <= 6;
  drag = null;
  if (!tap) return;
  const point = new DOMPoint(e.clientX, e.clientY).matrixTransform(
    world.getScreenCTM().inverse(),
  );
  const box = world.viewBox.baseVal;
  if (
    point.x >= box.x &&
    point.x <= box.x + box.width &&
    point.y >= box.y &&
    point.y <= box.y + box.height
  )
    disturb(point.x, point.y);
};
world.onpointercancel = world.onlostpointercapture = (e) => {
  if (drag?.id === e.pointerId) drag = null;
};
const body = document.body;
let timer;
function reveal() {
  if (body.classList.contains("projection")) {
    body.classList.add("show");
    clearTimeout(timer);
    timer = setTimeout(() => body.classList.remove("show"), 1800);
  }
}
function leave() {
  body.classList.remove("projection", "show");
  if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
  camera();
  $("project").focus();
}
async function project() {
  if (body.classList.contains("projection")) return leave();
  body.classList.add("projection");
  try {
    await document.documentElement.requestFullscreen();
  } catch {}
  camera();
  reveal();
}
$("project").onclick = project;
$("exit").onclick = leave;
$("stage").addEventListener("pointermove", reveal);
$("stage").addEventListener("pointerdown", reveal);
document.addEventListener("fullscreenchange", () => {
  if (!document.fullscreenElement && body.classList.contains("projection"))
    leave();
  camera();
});
const dialog = document.querySelector("dialog");
$("help").onclick = () => dialog.showModal();
$("close").onclick = () => dialog.close();
document.onkeydown = (e) => {
  if (
    dialog.open ||
    e.ctrlKey ||
    e.metaKey ||
    e.altKey ||
    e.target.tagName === "INPUT"
  )
    return;
  if (e.key === " " && e.target.tagName !== "BUTTON") {
    e.preventDefault();
    $("pause").click();
  }
  if (e.key === "+" || e.key === "=") magnify(0.25);
  if (e.key === "-") magnify(-0.25);
  if (e.key.toLowerCase() === "f") project();
  if (e.key === "Escape" && body.classList.contains("projection")) leave();
};
function frame(now) {
  let dt = Math.min((now - last) / 1000, 0.05) * tempo;
  last = now;
  if (!paused) {
    time += dt;
    subjects.forEach((a) => {
      step(a, dt);
      paint(a);
    });
    for (const item of trail)
      item[0].setAttribute(
        "opacity",
        Math.max(0, (1 - (time - item[1]) / 3) * 0.42),
      );
    while (trail.length && time - trail[0][1] > 3) trail.shift()[0].remove();
    if ((zoom > 1 || world.clientWidth / world.clientHeight < 1.3) && !drag)
      camera();
  }
  requestAnimationFrame(frame);
}
updateVisitors();
renderScene();
environment();
controls();
new ResizeObserver(camera).observe($("stage"));
requestAnimationFrame(frame);
