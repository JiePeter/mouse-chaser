function birdMarkup() {
  const wing = `<path d="M4 1C5-5 1-12-5-17q-4-4-11-6l2 4-5-3 2 5-4-2 2 5-3-1q3 8 15 14Q0 5 4 1Z" fill="#3e625c" stroke="#304d49" stroke-width=".65" stroke-linejoin="round"/>
 <path d="M3 0C1-7-4-13-13-17q1 6 7 12Q-1 0 3 0Z" fill="#789286"/>
 <path d="M-16-16l10 10m-12-7 9 8m-8-4 7 5" fill="none" stroke="#aec0a4" stroke-width=".65" stroke-linecap="round" opacity=".64"/>`;
  const foot = `<path d="M0 0l-1 4.9 1.4 2.6m-.2-.4 4 .4m-4-.4 2.2 1.65m-2.4-1.6-2.2.85" fill="none" stroke="#694f3d" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/>`;
  return `<g data-bird="">
 <g data-bird-tail="">
  <path d="M-8-1-19-4l-2.2.55 2.5 2-2.6.45 3.4 2.1 9.8 1.3Z" fill="#3e5854" stroke="#304b45" stroke-width=".6" stroke-linejoin="round"/>
  <path d="m-19-2.8 10.5 2.4m-10.2-1 10.4 2.2" fill="none" stroke="#7c9486" stroke-width=".55" stroke-linecap="round"/>
 </g>
 <g data-bird-far-foot="" transform="translate(-2 4) scale(.86)">${foot}</g>
 <g data-bird-near-foot="" transform="translate(2 5)">${foot}</g>
 <g data-bird-far-wing="" opacity="0">${wing}</g>
 <g data-bird-side="">
  <path d="M-12 .5q2.9-5.6 12.2-5.7L3-6q2.3-4.6 7.4-4c4.1.6 5.9 4.3 4.7 7.8-.9 2.3-2.8 3.1-4.1 4.8C7.2 8-2.5 9.2-8.6 4.6Z" fill="#f2d4a1" stroke="#496357" stroke-width=".75" stroke-linejoin="round"/>
  <path d="M-12 .6q2.9-5.6 12.2-5.8L3-6q2.3-4.6 7.4-4 4.8.69 5.05 5.2-2.7-1.3-5.1-.8l-2 2.4L1 .9q-4.2 2.9-11.1 1.9Z" fill="#53746a"/>
  <path d="M6.7-3.1q2.7-1.7 5.1-.65 1.9 1 1.4 2.55-.85 1.7-3.35 2.65Q8.3 4.4 4 5.4 7.1 3 6.7-3.1Z" fill="#ca7850"/>
  <path d="M5.4-7q2.5-2.2 5.5-1.15" fill="none" stroke="#9cac8f" stroke-width=".75" stroke-linecap="round"/>
  <path d="m14.9-4.45 4.65 1.58-4.88 1.17" fill="#9a6846" stroke="#64513e" stroke-width=".55" stroke-linejoin="round"/>
  <path d="m15.3-2.95 3.65.05" stroke="#ebbc80" stroke-width=".39" stroke-linecap="round"/>
  <circle cx="11.55" cy="-5.3" r="1.53" fill="#203432"/>
  <circle cx="11.95" cy="-5.84" r=".48" fill="#fcf1cd"/>
 </g>
 <g data-bird-top="" display="none">
  <path d="M-13 0c3.8-4.8 9.5-6.25 15.3-4.3C5.5-7 11.8-6.6 14.2-3q2.2 3.1 0 6C11.8 6.6 5.5 7 2.3 4.3-3.5 6.25-9.2 4.8-13 0Z" fill="#53746a" stroke="#37574d" stroke-width=".75"/>
  <path d="M-9 .15C-4.9-3.2-.9-3.35 3-2 5.5-3.65 9.8-4.8 12.5-2.2 10.8.1 7.7-.35 3.9 1.5-1.7.65-4.6 2.5-9 .15Z" fill="#7e9881"/>
  <path d="M9.2-4.8q3.5-.5 5.2 2.1m-5.2 7.5q3.5.5 5.2-2.1" stroke="#cb895e" stroke-width="1.1" stroke-linecap="round" fill="none"/>
  <path d="m14.65-1.15 4.35 1.15-4.35 1.15" fill="#9a6846" stroke="#64513e" stroke-width=".55" stroke-linejoin="round"/>
  <circle cx="11.75" cy="-3.6" r="1.05" fill="#203432"/>
  <circle cx="11.75" cy="3.6" r="1.05" fill="#203432"/>
  <circle cx="12" cy="-3.9" r=".32" fill="#fcf1cd"/>
  <circle cx="12" cy="3.3" r=".32" fill="#fcf1cd"/>
 </g>
 <g data-bird-folded-wing="">
  <path d="M3.7-.95C1.4-4.8-6.2-4.65-11.3.5L-14 3.6l4.85.15 3.1.25C0 3.5 3.6 1.6 3.7-.95Z" fill="#3e625a" stroke="#36584f" stroke-width=".65" stroke-linejoin="round"/>
  <path d="M1.7-.85Q-2.2-4-8 .3q5.55 1.4 9.7-1.15Z" fill="#759187"/>
  <path d="M-10.6 2.55q4 .6 8.4-1.2m-9.7 2.2q3.8.35 6.65-.65" fill="none" stroke="#a2b095" stroke-width=".6" stroke-linecap="round"/>
 </g>
 <g data-bird-near-wing="" opacity="0">${wing}</g>
 </g>`;
}

const birdPoseParts = new WeakMap();

function poseBird(group, flight, t, view, progress = 0) {
  let parts = birdPoseParts.get(group);
  if (!parts) {
    parts = {
      tail: group.querySelector("[data-bird-tail]"),
      side: group.querySelector("[data-bird-side]"),
      top: group.querySelector("[data-bird-top]"),
      nearFoot: group.querySelector("[data-bird-near-foot]"),
      farFoot: group.querySelector("[data-bird-far-foot]"),
      nearWing: group.querySelector("[data-bird-near-wing]"),
      farWing: group.querySelector("[data-bird-far-wing]"),
      foldedWing: group.querySelector("[data-bird-folded-wing]"),
    };
    birdPoseParts.set(group, parts);
  }

  const fromAbove = view === "top";
  const lift = Math.max(0, Math.min(1, flight));
  const extension = lift * lift * (3 - 2 * lift);
  const cycle = t * 2 * Math.PI * 5.1;
  // Rise on quick wingbeats, glide at the crest, then flare on approach.
  const glide = Math.exp(-(((progress - 0.56) / 0.14) ** 2));
  const flare = Math.exp(-(((progress - 0.88) / 0.1) ** 2));
  const stroke =
    (Math.sin(cycle) * 0.86 + Math.sin(2 * cycle) * 0.14) * (1 - glide) -
    0.36 * glide;
  const spread =
    0.16 + 0.84 * Math.abs(Math.cos(cycle)) * (1 - glide) + 0.72 * glide;
  const nearSpan = fromAbove ? spread : stroke * 0.87 + 0.06;
  const farSpan = fromAbove ? -spread : nearSpan * 0.88;
  const tuck = Math.min(1, lift * 1.15 * (1 - 0.9 * flare));
  const wingOpacity = Math.min(1, extension * 1.65);
  const foldedOpacity = 1 - wingOpacity;

  parts.side.setAttribute("display", fromAbove ? "none" : "inline");
  parts.top.setAttribute("display", fromAbove ? "inline" : "none");
  parts.tail.setAttribute(
    "transform",
    fromAbove
      ? `scale(1 ${0.85 + 0.34 * extension})`
      : `rotate(${(1 - lift) * 7 + (stroke * 3 - flare * 16) * extension} -9 0)`,
  );
  parts.nearFoot.setAttribute(
    "transform",
    `translate(2 5) rotate(${tuck * 86}) scale(${1 - tuck * 0.54})`,
  );
  parts.farFoot.setAttribute(
    "transform",
    `translate(-2 4) rotate(${tuck * 92}) scale(${0.86 - tuck * 0.44})`,
  );
  parts.nearFoot.setAttribute("opacity", fromAbove ? 0 : 1 - tuck * 0.9);
  parts.farFoot.setAttribute("opacity", fromAbove ? 0 : 0.73 - tuck * 0.65);
  parts.nearWing.setAttribute(
    "transform",
    `translate(1 ${fromAbove ? -0.7 : -1}) rotate(${fromAbove ? 5 + stroke * 8 : stroke * 8}) scale(${0.58 + 0.42 * extension} ${nearSpan * extension})`,
  );
  parts.farWing.setAttribute(
    "transform",
    `translate(1 ${fromAbove ? 0.75 : -2.9}) rotate(${fromAbove ? 2 - stroke * 8 : stroke * 8 - 9}) scale(${0.57 + 0.34 * extension} ${farSpan * extension})`,
  );
  parts.nearWing.setAttribute("opacity", wingOpacity);
  parts.farWing.setAttribute("opacity", wingOpacity * (fromAbove ? 1 : 0.76));
  parts.foldedWing.setAttribute(
    "transform",
    fromAbove ? "translate(-.6 .2) scale(1 .87)" : "",
  );
  parts.foldedWing.setAttribute("opacity", foldedOpacity);
}
