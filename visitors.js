function squirrelArt() {
  return `<g data-tail=""><path d="M-9 5Q-22 9-27-6Q-32-20-43-19Q-37-24-31-19Q-37-32-48-28Q-37-40-24-30Q-14-23-17-10Q-21 0-9 0Z" fill="#747d7c" stroke="#b6bab0" stroke-width="2"/><path d="M-12 4q-13-2-12-16t-10-15" fill="none" stroke="#a7ada6" stroke-width="2"/></g>
  <path d="M-18 4Q-19-9-8-12Q4-15 10-7l4-8 4 1 1 7q8 0 12 7l-7 5-11-1Q-2 13-15 8Z" fill="#7b8581" stroke="#4e5957" stroke-width="1.1"/>
  <path d="M-12 5q12 6 24-3l12 1q-8 8-16 8l-18-1" fill="#d0cec0"/>
  <path class="forepaw" d="m6 3 8 5 6-2m-34-4-2 7 8 1" fill="none" stroke="#59605a" stroke-width="3.1" stroke-linecap="round"/>
  <circle cx="21" cy="-4" r="1.9" fill="#222b2b"/><circle cx="21.5" cy="-4.6" r=".55" fill="#fff"/><circle cx="28" cy="0" r="1.7" fill="#404a47"/>`;
}
function crowArt() {
  return `<g class="farwing" fill="#27323a"><path d="M1-3Q-1-18-23-38Q-30-42-25-32l-6-6q-2 4 6 16l-8-9q-2 8 13 21l-7-4q2 8 22 15Z"/></g>
  <path d="m-12 1-22-6-6 2 2 7 24 6z" fill="#242b31"/>
  <g stroke="#293032" fill="none" stroke-width="2" stroke-linecap="round"><path class="stride1" d="m0 5-2 8 2 4 6 0m-6 0-4 1"/><path class="stride2" d="m9 4 1 8 3 4 5-1m-5 1-3 2"/></g>
  <path d="M-23-1Q-17-14 2-13l12-2 7 8Q19 4 9 9q-19 7-32-10Z" fill="#303a42"/><path d="M-20-2Q-10-14 6-10L-1-3l-18 8z" fill="#424e58"/>
  <g class="crowhead"><path d="M3-6q4-17 15-16 10 0 12 10l-2 8-9 2L6 3Z" fill="#252e35"/><path d="M26-14q12 0 18 5l-16 2z" fill="#242a2d"/><path d="m28-13 12 3-12-1" fill="#637079"/><circle cx="23" cy="-14" r="2" fill="#141a1b"/><circle cx="23.6" cy="-14.7" r=".65" fill="#d4dce0"/></g>
  <g class="nearwing"><path d="M5-5Q-1-17-22-28l-11-6 6 11-7-6q1 8 12 18l-8-4q2 7 17 14l-7-1q7 8 22 5Z" fill="#37444e"/><path d="m-25-23 18 18m-18-12 15 13m-10-6 10 7" stroke="#53616d" stroke-width="1.4" fill="none"/></g>`;
}
function poseCrow(a, clock, side) {
  const walking = a.walk && a.phase === "move" && !a.retreat;
  const stride = walking ? Math.sin(clock * 13) : 0,
    wing = a.flight;
  const flap = Math.sin(clock * 13.8);
  const looking =
    a.phase === "rest" && ["look", "walkEnd", "landing"].includes(a.node);
  a.head.setAttribute(
    "transform",
    `rotate(${looking ? -8 + 5 * Math.sin(clock * 2.9) : 0} 12 -7)`,
  );
  a.feet.forEach((foot, i) =>
    foot.setAttribute(
      "transform",
      `rotate(${(i ? -1 : 1) * stride * 30 - wing * 55} ${i ? 9 : 0} 5)`,
    ),
  );
  a.wings.forEach((w, i) => {
    w.setAttribute("opacity", wing);
    const span = side
      ? 0.25 + flap * 0.85
      : (i ? 1 : -1) * (0.32 + 0.68 * Math.abs(flap));
    w.setAttribute("transform", `scale(1 ${span})`);
  });
}
