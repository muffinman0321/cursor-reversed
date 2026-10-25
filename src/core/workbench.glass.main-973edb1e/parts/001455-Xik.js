function Xik(t) {
  const e = Kik(31);
  let n, i, r, s;
  e[0] !== t ? ({
    size: i,
    title: r,
    variant: s,
    ...n
  } = t, e[0] = t, e[1] = n, e[2] = i, e[3] = r, e[4] = s) : (n = e[1], i = e[2], r = e[3], s = e[4]);
  const o = i === void 0 ? 24 : i,
    a = r === void 0 ? "SharePoint" : r,
    c = (s === void 0 ? "monochrome" : s) === "brand",
    u = Yik();
  let d;
  if (e[5] !== u) {
    let M;
    e[7] === Symbol.for("react.memo_cache_sentinel") ? (M = /:/g, e[7] = M) : M = e[7], d = u.replace(M, ""), e[5] = u, e[6] = d;
  } else d = e[6];
  const h = `sharepoint-icon-${d}`,
    p = c ? void 0 : "currentColor",
    f = c ? "#036C70" : p;
  let g;
  e[8] !== f ? (g = Gwt("circle", {
    fill: f,
    cx: "1019.333",
    cy: "556",
    r: "556"
  }), e[8] = f, e[9] = g) : g = e[9];
  const _ = c ? "#1A9BA1" : p;
  let b;
  e[10] !== _ ? (b = Gwt("circle", {
    fill: _,
    cx: "1482.667",
    cy: "1065.667",
    r: "509.667"
  }), e[10] = _, e[11] = b) : b = e[11];
  const y = c ? "#37C6D0" : p;
  let S;
  e[12] !== y ? (S = Gwt("circle", {
    fill: y,
    cx: "1088.833",
    cy: "1552.167",
    r: "393.833"
  }), e[12] = y, e[13] = S) : S = e[13];
  let k;
  e[14] !== h || e[15] !== c ? (k = c ? Ujp("linearGradient", {
    id: h,
    gradientUnits: "userSpaceOnUse",
    x1: "177.0788",
    y1: "1551.0284",
    x2: "842.2545",
    y2: "398.9716",
    gradientTransform: "matrix(1 0 0 -1 0 1948)",
    children: [Gwt("stop", {
      offset: "0",
      stopColor: "#058F92"
    }), Gwt("stop", {
      offset: "0.5",
      stopColor: "#038489"
    }), Gwt("stop", {
      offset: "1",
      stopColor: "#026D71"
    })]
  }) : null, e[14] = h, e[15] = c, e[16] = k) : k = e[16];
  const w = c ? `url(#${h})` : p;
  let T;
  e[17] !== w ? (T = Gwt("path", {
    fill: w,
    d: "M84.929,463.333h849.475c46.905,0,84.929,38.024,84.929,84.929v849.475c0,46.905-38.024,84.929-84.929,84.929H84.929c-46.905,0-84.929-38.024-84.929-84.929V548.262C0,501.357,38.024,463.333,84.929,463.333z"
  }), e[17] = w, e[18] = T) : T = e[18];
  const I = c ? "#FFFFFF" : "Canvas";
  let A;
  e[19] !== I ? (A = Gwt("path", {
    fill: I,
    d: "M379.331,962.621c-19.903-13.202-36.528-30.777-48.604-51.384c-11.701-21.542-17.533-45.781-16.912-70.288c-1.042-33.181,10.155-65.586,31.46-91.045c22.388-25.49,51.326-44.366,83.678-54.581c36.871-12.136,75.49-18.116,114.304-17.699c51.043-1.865,102.015,5.272,150.583,21.082v106.567c-21.103-12.784-44.088-22.166-68.11-27.8c-26.065-6.392-52.81-9.597-79.647-9.545c-28.3-1.039-56.419,4.913-81.871,17.329c-19.65,8.475-32.392,27.807-32.433,49.206c-0.08,12.981,4.907,25.481,13.9,34.843c10.622,11.037,23.187,20.021,37.067,26.503c15.444,7.691,38.611,17.916,69.5,30.673c3.401,1.075,6.716,2.407,9.915,3.985c30.401,11.881,59.729,26.344,87.663,43.229c21.154,13.043,38.908,30.924,51.801,52.171c13.218,24.085,19.625,51.315,18.533,78.767c1.509,34.066-8.913,67.591-29.468,94.798c-20.488,25.012-47.88,43.446-78.767,53.005c-36.329,11.387-74.245,16.892-112.312,16.309c-34.154,0.155-68.258-2.635-101.933-8.34c-28.434-4.653-56.182-12.807-82.612-24.279v-112.358c25.264,18.043,53.489,31.529,83.4,39.847c29.81,9.289,60.798,14.251,92.018,14.734c28.895,1.83,57.739-4.291,83.4-17.699c17.976-10.144,28.909-29.358,28.449-49.994c0.12-14.359-5.56-28.158-15.753-38.271c-12.676-12.444-27.352-22.671-43.414-30.256c-18.533-9.267-45.824-21.483-81.871-36.65C432.618,993.951,405.161,979.594,379.331,962.621z"
  }), e[19] = I, e[20] = A) : A = e[20];
  let P;
  return e[21] !== n || e[22] !== o || e[23] !== S || e[24] !== k || e[25] !== T || e[26] !== A || e[27] !== g || e[28] !== b || e[29] !== a ? (P = Ujp("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 1992.333 1946",
    width: o,
    height: o,
    role: "img",
    "aria-label": a,
    ...n,
    children: [g, b, S, k, T, A]
  }), e[21] = n, e[22] = o, e[23] = S, e[24] = k, e[25] = T, e[26] = A, e[27] = g, e[28] = b, e[29] = a, e[30] = P) : P = e[30], P;
}
var Qik = L({
  "SharePointIcon.js"() {
    "use strict";

    E();
  }
});
import { jsx as jjp } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as Zik } from "./react-runtime/react/esm-compiler-runtime-production.js";
function Jik(t) {
  const e = Zik(9);
  let n, i, r;
  e[0] !== t ? ({
    size: i,
    title: r,
    ...n
  } = t, e[0] = t, e[1] = n, e[2] = i, e[3] = r) : (n = e[1], i = e[2], r = e[3]);
  const s = i === void 0 ? 14 : i,
    o = r === void 0 ? "Skill" : r;
  let a;
  e[4] === Symbol.for("react.memo_cache_sentinel") ? (a = jjp("path", {
    d: "M11.2792 5.22188e-05C12.0347 5.22188e-05 12.7183 0.197936 13.33 0.593703C13.9776 0.953491 14.4813 1.45719 14.8411 2.10481C15.2369 2.71645 15.4347 3.40005 15.4347 4.15561V12.7366C15.4347 12.9165 15.3628 13.0784 15.2189 13.2223C15.1109 13.3302 14.967 13.3842 14.7871 13.3842C14.6072 13.3842 14.4633 13.3302 14.3554 13.2223C14.2474 13.0784 14.1935 12.9165 14.1935 12.7366C14.1935 12.5207 14.1215 12.3048 13.9776 12.0889C13.8337 11.8731 13.6358 11.6752 13.384 11.4953C13.1321 11.2794 12.8083 11.1175 12.4125 11.0096C12.0527 10.9016 11.657 10.8477 11.2252 10.8477C10.8295 10.8477 10.4517 10.9016 10.0919 11.0096C9.7321 11.1175 9.40829 11.2794 9.12046 11.4953C8.86861 11.6752 8.67072 11.8731 8.52681 12.0889C8.41887 12.3048 8.3649 12.5207 8.3649 12.7366C8.3649 12.9165 8.29295 13.0784 8.14903 13.2223C8.04109 13.3302 7.89718 13.3842 7.71729 13.3842C7.53739 13.3842 7.37549 13.3302 7.23157 13.2223C7.12363 13.0784 7.06967 12.9165 7.06967 12.7366C7.06967 12.5207 6.99771 12.3048 6.85379 12.0889C6.74586 11.8731 6.54797 11.6752 6.26014 11.4953C6.00829 11.2794 5.70247 11.1175 5.34268 11.0096C4.98289 10.9016 4.58713 10.8477 4.15538 10.8477C3.75961 10.8477 3.36385 10.9016 2.96808 11.0096C2.60829 11.1175 2.30247 11.2794 2.05062 11.4953C1.79877 11.6752 1.60088 11.8731 1.45697 12.0889C1.31305 12.3048 1.24109 12.5207 1.24109 12.7366C1.24109 12.9165 1.18713 13.0784 1.07919 13.2223C0.971254 13.3302 0.827338 13.3842 0.647444 13.3842C0.46755 13.3842 0.305645 13.3302 0.16173 13.2223C0.0537934 13.0784 -0.000174813 12.9165 -0.000174813 12.7366V4.15561C-0.000174813 3.40005 0.179719 2.71645 0.539508 2.10481C0.935275 1.45719 1.43898 0.953491 2.05062 0.593703C2.69824 0.197936 3.39983 5.22188e-05 4.15538 5.22188e-05C4.40723 5.22188e-05 4.65908 0.0180416 4.91094 0.0540204C5.41464 0.161957 5.86438 0.341851 6.26014 0.593703C6.54797 0.809576 6.8358 1.07942 7.12363 1.40323C7.30353 1.65508 7.44744 1.90693 7.55538 2.15878L7.71729 2.48259L7.87919 2.15878C7.98713 1.90693 8.13104 1.65508 8.31094 1.40323C8.56279 1.07942 8.85062 0.809576 9.17443 0.593703C9.5702 0.341851 10.0019 0.161957 10.4697 0.0540204C10.7215 0.0180416 10.9914 5.22188e-05 11.2792 5.22188e-05ZM4.15538 1.24132C3.36385 1.24132 2.68025 1.52915 2.10459 2.10481C1.52893 2.68048 1.24109 3.36407 1.24109 4.15561V10.7937C1.38501 10.5778 1.61887 10.3799 1.94268 10.2001C2.55432 9.80429 3.2739 9.6064 4.10141 9.6064H4.15538C5.01887 9.6064 5.77443 9.80429 6.42205 10.2001C6.70988 10.3799 6.92575 10.5778 7.06967 10.7937V4.15561C7.06967 3.36407 6.78184 2.68048 6.20617 2.10481C5.66649 1.52915 4.98289 1.24132 4.15538 1.24132ZM11.2792 1.24132C10.4517 1.24132 9.75009 1.52915 9.17443 2.10481C8.63475 2.68048 8.3649 3.36407 8.3649 4.15561V10.7937C8.50882 10.5778 8.72469 10.3799 9.01252 10.2001C9.66014 9.80429 10.4157 9.6064 11.2792 9.6064H11.3332C12.1607 9.6064 12.8802 9.80429 13.4919 10.2001C13.8157 10.3799 14.0496 10.5778 14.1935 10.7937V4.15561C14.1935 3.36407 13.9056 2.68048 13.33 2.10481C12.7543 1.52915 12.0707 1.24132 11.2792 1.24132Z",
    fill: "currentColor"
  }), e[4] = a) : a = e[4];
  let l;
  return e[5] !== n || e[6] !== s || e[7] !== o ? (l = jjp("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 16 14",
    width: s,
    height: s,
    role: "img",
    "aria-label": o,
    ...n,
    children: a
  }), e[5] = n, e[6] = s, e[7] = o, e[8] = l) : l = e[8], l;
}
var erk = L({
  "SkillIcon.js"() {
    "use strict";

    E();
  }
});
import { jsx as $jp } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as trk } from "./react-runtime/react/esm-compiler-runtime-production.js";
function nrk(t) {
  const e = trk(9);
  let n, i, r;
  e[0] !== t ? ({
    size: i,
    title: r,
    ...n
  } = t, e[0] = t, e[1] = n, e[2] = i, e[3] = r) : (n = e[1], i = e[2], r = e[3]);
  const s = i === void 0 ? 15 : i,
    o = r === void 0 ? "Subagent" : r;
  let a;
  e[4] === Symbol.for("react.memo_cache_sentinel") ? (a = $jp("path", {
    d: "M7.23193 0.000111687C7.41183 0.000111687 7.55574 0.0720693 7.66368 0.215984C7.8076 0.323922 7.87955 0.449848 7.87955 0.593763V3.77789H12.3049C12.8806 3.77789 13.3843 3.99376 13.8161 4.42551C14.2478 4.82128 14.4637 5.32498 14.4637 5.93662V12.5207C14.4637 13.0964 14.2478 13.6001 13.8161 14.0319C13.3843 14.4636 12.8806 14.6795 12.3049 14.6795H2.15892C1.58326 14.6795 1.07955 14.4636 0.647807 14.0319C0.216061 13.6001 0.000187907 13.0964 0.000187907 12.5207V5.93662C0.000187907 5.32498 0.216061 4.82128 0.647807 4.42551C1.07955 3.99376 1.58326 3.77789 2.15892 3.77789H6.58431V0.593763C6.58431 0.449848 6.63828 0.323922 6.74622 0.215984C6.89013 0.0720693 7.05204 0.000111687 7.23193 0.000111687ZM2.15892 5.01916C1.90707 5.01916 1.69119 5.10911 1.5113 5.289C1.36738 5.4689 1.29543 5.68477 1.29543 5.93662V12.5207C1.29543 12.7726 1.36738 12.9885 1.5113 13.1684C1.69119 13.3123 1.90707 13.3842 2.15892 13.3842H12.3049C12.5568 13.3842 12.7547 13.3123 12.8986 13.1684C13.0785 12.9885 13.1684 12.7726 13.1684 12.5207V5.93662C13.1684 5.68477 13.0785 5.4689 12.8986 5.289C12.7547 5.10911 12.5568 5.01916 12.3049 5.01916H2.15892ZM5.23511 7.55567C5.37902 7.55567 5.50495 7.62763 5.61289 7.77154C5.7568 7.87948 5.82876 8.02339 5.82876 8.20329V10.2541C5.82876 10.398 5.7568 10.5419 5.61289 10.6858C5.50495 10.7938 5.36103 10.8477 5.18114 10.8477C5.03722 10.8477 4.89331 10.7938 4.74939 10.6858C4.64146 10.5419 4.58749 10.398 4.58749 10.2541V8.20329C4.58749 8.02339 4.64146 7.87948 4.74939 7.77154C4.89331 7.62763 5.05521 7.55567 5.23511 7.55567ZM9.28273 7.55567C9.42664 7.55567 9.55257 7.62763 9.66051 7.77154C9.80442 7.87948 9.87638 8.02339 9.87638 8.20329V10.2541C9.87638 10.398 9.80442 10.5419 9.66051 10.6858C9.55257 10.7938 9.40865 10.8477 9.22876 10.8477C9.08484 10.8477 8.94093 10.7938 8.79701 10.6858C8.68908 10.5419 8.63511 10.398 8.63511 10.2541V8.20329C8.63511 8.02339 8.68908 7.87948 8.79701 7.77154C8.94093 7.62763 9.10283 7.55567 9.28273 7.55567Z",
    fill: "currentColor"
  }), e[4] = a) : a = e[4];
  let l;
  return e[5] !== n || e[6] !== s || e[7] !== o ? (l = $jp("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 15 15",
    width: s,
    height: s,
    role: "img",
    "aria-label": o,
    ...n,
    children: a
  }), e[5] = n, e[6] = s, e[7] = o, e[8] = l) : l = e[8], l;
}
var irk = L({
  "SubagentIcon.js"() {
    "use strict";

    E();
  }
});
import { jsx as Hjp, jsxs as rrk } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as srk } from "./react-runtime/react/esm-compiler-runtime-production.js";
function Wjp(t) {
  const e = srk(4);
  let n, i;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (n = Hjp("path", {
    d: "M4.75 2.25v5.5a3.25 3.25 0 0 0 6.5 0v-5.5",
    stroke: "currentColor",
    strokeWidth: "1.2",
    strokeLinecap: "round"
  }), i = Hjp("path", {
    d: "M3.75 13.25h8.5",
    stroke: "currentColor",
    strokeWidth: "1.2",
    strokeLinecap: "round"
  }), e[0] = n, e[1] = i) : (n = e[0], i = e[1]);
  let r;
  return e[2] !== t ? (r = rrk("svg", {
    width: "1em",
    height: "1em",
    viewBox: "0 0 16 16",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
    "aria-hidden": "true",
    ...t,
    children: [n, i]
  }), e[2] = t, e[3] = r) : r = e[3], r;
}
var Gjp = L({
  "TextUnderlineIcon.js"() {
    "use strict";

    E();
  }
});
import { jsx as qjp } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as ork } from "./react-runtime/react/esm-compiler-runtime-production.js";
function zjp(t) {
  const e = ork(9);
  let n, i, r;
  e[0] !== t ? ({
    size: i,
    title: r,
    ...n
  } = t, e[0] = t, e[1] = n, e[2] = i, e[3] = r) : (n = e[1], i = e[2], r = e[3]);
  const s = i === void 0 ? 24 : i,
    o = r === void 0 ? "xAI" : r;
  let a;
  e[4] === Symbol.for("react.memo_cache_sentinel") ? (a = qjp("path", {
    d: "M3 3l7.5 9L3 21h2.25l6-7.2L17.25 21H21l-7.5-9L21 3h-2.25l-6 7.2L6.75 3z"
  }), e[4] = a) : a = e[4];
  let l;
  return e[5] !== n || e[6] !== s || e[7] !== o ? (l = qjp("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 24 24",
    width: s,
    height: s,
    role: "img",
    "aria-label": o,
    fill: "currentColor",
    ...n,
    children: a
  }), e[5] = n, e[6] = s, e[7] = o, e[8] = l) : l = e[8], l;
}
var ark = L({
  "XAIIcon.js"() {
    "use strict";

    E();
  }
});
import { jsx as Aae, jsxs as PGt } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as Vjp } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as v4a, useRef as Kjp, useEffect as lrk } from "./react-runtime/react/esm-index-production.js";
function crk({
  instruction: t
}) {
  return t ? [zwe.description, zwe.instructionDescription] : zwe.description;
}
function urk() {
  return zwe.instructionBody;
}
function drk() {
  return zwe.footer;
}
function hrk() {
  return zwe.trailingActions;
}
function prk() {
  return zwe.doubleConfirm;
}
function mrk() {
  return zwe.doubleConfirmHint;
}
function frk() {
  return zwe.doubleConfirmKeyword;
}
function grk(t) {
  return t?.variant === "secondary" ? {
    tone: t.tone,
    variant: "secondary"
  } : {
    tone: t?.tone ?? "accent",
    variant: "primary"
  };
}
function JVr(t) {
  const e = Vjp(25),
    {
      action: n,
      actionType: i,
      buttonProps: r,
      buttonRef: s,
      helpers: o,
      doubleConfirmText: a,
      doubleConfirmInput: l,
      isAnyLoading: c,
      isSelfLoading: u,
      kbs: d
    } = t;
  if (!n) return null;
  const p = a != null && a !== "" && i === "destructive" && l !== a;
  let f;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (f = yr({
    rootClass: "ui-alert-dialog-action",
    stylexStyles: zwe.actionLoading
  }), e[0] = f) : f = e[0];
  const g = f;
  let _;
  e[1] === Symbol.for("react.memo_cache_sentinel") ? (_ = {
    className: "ui-10l6tqk ui-wa60dl ui-1nrll8i ui-11lhmoz"
  }, e[1] = _) : _ = e[1];
  const b = _;
  let y;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (y = {
    0: {},
    1: {
      className: "ui-g01cxk"
    }
  }, e[2] = y) : y = e[2];
  const S = y[!!u << 0],
    k = u || void 0,
    w = u || void 0,
    T = p || c;
  let I;
  e[3] !== n || e[4] !== o || e[5] !== p ? (I = async () => {
    if (!p) {
      if (!n.action) {
        o.dismiss();
        return;
      }
      try {
        const N = n.action(o);
        N instanceof Promise && (await N);
      } catch (N) {
        const O = N;
        throw o.setIsLoading(!1), O;
      }
    }
  }, e[3] = n, e[4] = o, e[5] = p, e[6] = I) : I = e[6];
  let A;
  e[7] !== u ? (A = u && Aae($t, {
    className: b.className,
    style: b.style,
    name: "loading"
  }), e[7] = u, e[8] = A) : A = e[8];
  let P;
  e[9] !== n.label || e[10] !== S.className || e[11] !== S.style ? (P = Aae("span", {
    className: S.className,
    style: S.style,
    children: n.label
  }), e[9] = n.label, e[10] = S.className, e[11] = S.style, e[12] = P) : P = e[12];
  let M;
  return e[13] !== g.className || e[14] !== g.style || e[15] !== r || e[16] !== s || e[17] !== d || e[18] !== k || e[19] !== w || e[20] !== T || e[21] !== I || e[22] !== A || e[23] !== P ? (M = PGt(Fn, {
    ...r,
    className: g.className,
    style: g.style,
    "data-loading": k,
    "aria-busy": w,
    disabled: T,
    kbs: d,
    ref: s,
    onClick: I,
    size: "md",
    children: [A, P]
  }), e[13] = g.className, e[14] = g.style, e[15] = r, e[16] = s, e[17] = d, e[18] = k, e[19] = w, e[20] = T, e[21] = I, e[22] = A, e[23] = P, e[24] = M) : M = e[24], M;
}
function vrk() {
  return null;
}
function Yjp(t) {
  const e = Vjp(111),
    {
      onDismiss: n,
      isTopOfStack: i,
      title: r,
      description: s,
      descriptionRenderingMode: o,
      presentation: a,
      destructiveAction: l,
      suggestedAction: c,
      normalAction: u,
      regretAction: d,
      focusRegretAction: h
    } = t,
    p = i === void 0 ? !0 : i,
    f = o === void 0 ? "plain" : o,
    g = a === void 0 ? "default" : a,
    _ = h === void 0 ? !1 : h,
    [b, y] = v4a(!0),
    [S, k] = v4a(null),
    [w, T] = v4a("");
  let I;
  e[0] !== n ? (I = () => {
    y(!1), n();
  }, e[0] = n, e[1] = I) : I = e[1];
  const A = I;
  let P;
  e[2] !== A ? (P = Ne => ({
    dismiss: A,
    setIsLoading: tt => {
      k(tt ? Ne : null);
    }
  }), e[2] = A, e[3] = P) : P = e[3];
  const M = P;
  let N;
  e[4] !== n ? (N = Ne => {
    Ne || (y(!1), n());
  }, e[4] = n, e[5] = N) : N = e[5];
  const O = N;
  let U;
  e[6] !== d ? (U = d ?? {
    label: "Cancel"
  }, e[6] = d, e[7] = U) : U = e[7];
  const j = U,
    $ = l?.doubleConfirm?.text,
    H = $ != null && $ !== "",
    W = Kjp(null),
    z = Kjp(null),
    K = S !== null;
  let G;
  e: {
    if (c) {
      let Ne;
      e[8] !== c ? (Ne = {
        action: c,
        type: "suggested"
      }, e[8] = c, e[9] = Ne) : Ne = e[9], G = Ne;
      break e;
    }
    if (l) {
      let Ne;
      e[10] !== l ? (Ne = {
        action: l,
        type: "destructive"
      }, e[10] = l, e[11] = Ne) : Ne = e[11], G = Ne;
      break e;
    }
    if (u) {
      let Ne;
      e[12] !== u ? (Ne = {
        action: u,
        type: "normal"
      }, e[12] = u, e[13] = Ne) : Ne = e[13], G = Ne;
      break e;
    }
    G = void 0;
  }
  const Y = G;
  let Q;
  e[14] !== w || e[15] !== $ || e[16] !== K || e[17] !== M ? (Q = async (Ne, tt) => {
    if (!Ne || K || $ != null && $ !== "" && tt === "destructive" && w !== $) return;
    const gt = M(tt);
    if (!Ne.action) {
      gt.dismiss();
      return;
    }
    try {
      const pt = Ne.action(gt);
      pt instanceof Promise && (await pt);
    } catch (pt) {
      const mt = pt;
      throw gt.setIsLoading(!1), mt;
    }
  }, e[14] = w, e[15] = $, e[16] = K, e[17] = M, e[18] = Q) : Q = e[18];
  const X = Q;
  let ee;
  e[19] !== l || e[20] !== w || e[21] !== $ || e[22] !== K || e[23] !== X ? (ee = Ne => {
    Ne.key !== "Enter" || Ne.nativeEvent.isComposing || Ne.defaultPrevented || K || !l || w !== $ || (Ne.preventDefault(), Ne.stopPropagation(), X(l, "destructive"));
  }, e[19] = l, e[20] = w, e[21] = $, e[22] = K, e[23] = X, e[24] = ee) : ee = e[24];
  const te = ee;
  let ie;
  e[25] !== _ || e[26] !== H || e[27] !== b ? (ie = Ne => {
    if (!(!Ne || !b)) {
      if (H) {
        queueMicrotask(() => {
          W.current?.focus({
            preventScroll: !0
          });
        });
        return;
      }
      (_ ? z.current ?? Ne : Ne).focus({
        preventScroll: !0
      });
    }
  }, e[25] = _, e[26] = H, e[27] = b, e[28] = ie) : ie = e[28];
  const re = ie;
  let se, oe;
  e[29] !== w || e[30] !== $ || e[31] !== j || e[32] !== Y || e[33] !== _ || e[34] !== K || e[35] !== b || e[36] !== p || e[37] !== X ? (se = () => {
    if (!b || !p) return;
    const Ne = tt => {
      if (K || tt.defaultPrevented || tt.key !== "Escape" && tt.key !== "Enter") return;
      const ot = () => {
        tt.preventDefault(), tt.stopPropagation(), tt.stopImmediatePropagation(), X(j, "regret");
      };
      if (tt.key === "Escape") {
        ot();
        return;
      }
      if (tt.isComposing) return;
      const gt = tt.target;
      if (!(gt instanceof HTMLElement && (gt.tagName === "INPUT" || gt.tagName === "TEXTAREA" || gt.tagName === "SELECT" || gt.isContentEditable || gt.closest("button, a[href], [role='button'], [role='link'], [role='menuitem']")))) {
        if (_) {
          if (gt instanceof HTMLElement && gt.closest(Zjp)) return;
          ot();
          return;
        }
        if (Y) {
          if (Y.type === "destructive") {
            const pt = $;
            if (pt != null && pt !== "" && w !== pt) return;
          }
          tt.preventDefault(), tt.stopPropagation(), tt.stopImmediatePropagation(), X(Y.action, Y.type);
        }
      }
    };
    return document.addEventListener("keydown", Ne, !0), () => {
      document.removeEventListener("keydown", Ne, !0);
    };
  }, oe = [w, $, j, Y, _, K, b, p, X], e[29] = w, e[30] = $, e[31] = j, e[32] = Y, e[33] = _, e[34] = K, e[35] = b, e[36] = p, e[37] = X, e[38] = se, e[39] = oe) : (se = e[38], oe = e[39]), lrk(se, oe);
  const le = Y !== void 0 && !_ ? "\u23CE" : void 0,
    ce = u !== void 0 || l !== void 0 || c !== void 0,
    ae = g === "instruction";
  let de;
  e[40] !== s || e[41] !== f || e[42] !== ae ? (de = f === "markdown" && typeof s == "string" ? Aae(hT, {
    customComponents: Xjp,
    generatedChildStyles: ae ? Qjp : void 0,
    normalized: !0,
    size: "md",
    stylexStyles: ae ? zwe.markdownInheritColor : void 0,
    children: s
  }) : s, e[40] = s, e[41] = f, e[42] = ae, e[43] = de) : de = e[43];
  const ue = de;
  let pe;
  e[44] !== ae ? (pe = crk({
    instruction: ae
  }), e[44] = ae, e[45] = pe) : pe = e[45];
  const me = pe;
  let fe;
  e[46] === Symbol.for("react.memo_cache_sentinel") ? (fe = yn(urk()), e[46] = fe) : fe = e[46];
  const be = fe;
  let ge;
  e[47] === Symbol.for("react.memo_cache_sentinel") ? (ge = yn(prk()), e[47] = ge) : ge = e[47];
  const _e = ge;
  let Ee;
  e[48] === Symbol.for("react.memo_cache_sentinel") ? (Ee = yn(mrk()), e[48] = Ee) : Ee = e[48];
  const ye = Ee;
  let Te;
  e[49] === Symbol.for("react.memo_cache_sentinel") ? (Te = yn(frk()), e[49] = Te) : Te = e[49];
  const Ce = Te;
  let De;
  e[50] === Symbol.for("react.memo_cache_sentinel") ? (De = yn(drk()), e[50] = De) : De = e[50];
  const Re = De;
  let Me;
  e[51] === Symbol.for("react.memo_cache_sentinel") ? (Me = yn(hrk()), e[51] = Me) : Me = e[51];
  const Fe = Me,
    we = !K,
    $e = ae ? "instruction" : void 0,
    Le = H ? -1 : 0,
    qe = ae ? "tertiary" : void 0;
  let Ue;
  e[52] !== qe || e[53] !== r ? (Ue = Aae(xr.Title, {
    color: qe,
    children: r
  }), e[52] = qe, e[53] = r, e[54] = Ue) : Ue = e[54];
  let Pe;
  e[55] !== s || e[56] !== me || e[57] !== ae || e[58] !== ue ? (Pe = !ae && s != null && Aae(xr.Description, {
    rootStyle: me,
    children: ue
  }), e[55] = s, e[56] = me, e[57] = ae, e[58] = ue, e[59] = Pe) : Pe = e[59];
  let Oe;
  e[60] !== Ue || e[61] !== Pe ? (Oe = Aae(xr.Header, {
    children: PGt(xr.HeaderLead, {
      children: [Ue, Pe]
    })
  }), e[60] = Ue, e[61] = Pe, e[62] = Oe) : Oe = e[62];
  let Je;
  e[63] !== s || e[64] !== me || e[65] !== ae || e[66] !== ue ? (Je = ae && s != null && Aae(xr.Content, {
    className: be.className,
    style: be.style,
    children: Aae(xr.Description, {
      as: "div",
      rootStyle: me,
      children: ue
    })
  }), e[63] = s, e[64] = me, e[65] = ae, e[66] = ue, e[67] = Je) : Je = e[67];
  let it;
  e[68] !== w || e[69] !== $ || e[70] !== te || e[71] !== H ? (it = H && PGt("div", {
    className: _e.className,
    style: _e.style,
    children: [Aae(Jt, {
      color: "secondary",
      size: "md",
      children: PGt("span", {
        className: ye.className,
        style: ye.style,
        children: ["Please type", " ", Aae("span", {
          className: Ce.className,
          style: Ce.style,
          children: $
        }), " ", "to confirm this operation."]
      })
    }), Aae(ww, {
      "aria-label": "Confirmation input",
      onChange: Ne => T(Ne.target.value),
      onKeyDown: te,
      placeholder: $,
      ref: W,
      size: "lg",
      tabIndex: 0,
      value: w
    })]
  }), e[68] = w, e[69] = $, e[70] = te, e[71] = H, e[72] = it) : it = e[72];
  const rt = Re.className,
    Ke = Re.style;
  let nt;
  e[73] !== j.tone ? (nt = {
    tone: j.tone,
    variant: "ghost"
  }, e[73] = j.tone, e[74] = nt) : nt = e[74];
  let ze;
  e[75] !== M ? (ze = M("regret"), e[75] = M, e[76] = ze) : ze = e[76];
  const ct = S === "regret";
  let ht;
  e[77] !== w || e[78] !== $ || e[79] !== j || e[80] !== K || e[81] !== nt || e[82] !== ze || e[83] !== ct ? (ht = Aae(JVr, {
    action: j,
    actionType: "regret",
    buttonProps: nt,
    buttonRef: z,
    doubleConfirmInput: w,
    doubleConfirmText: $,
    helpers: ze,
    isAnyLoading: K,
    isSelfLoading: ct,
    kbs: "Esc"
  }), e[77] = w, e[78] = $, e[79] = j, e[80] = K, e[81] = nt, e[82] = ze, e[83] = ct, e[84] = ht) : ht = e[84];
  let xe;
  e[85] !== l || e[86] !== w || e[87] !== $ || e[88] !== Y?.type || e[89] !== le || e[90] !== ce || e[91] !== K || e[92] !== S || e[93] !== M || e[94] !== u || e[95] !== c ? (xe = ce && PGt("div", {
    className: Fe.className,
    style: Fe.style,
    children: [Aae(JVr, {
      action: u,
      actionType: "normal",
      buttonProps: {
        tone: u?.tone,
        variant: "ghost"
      },
      doubleConfirmInput: w,
      doubleConfirmText: $,
      helpers: M("normal"),
      isAnyLoading: K,
      isSelfLoading: S === "normal",
      kbs: Y?.type === "normal" ? le : void 0
    }), Aae(JVr, {
      action: l,
      actionType: "destructive",
      buttonProps: {
        tone: l?.tone ?? "danger",
        variant: "primary"
      },
      doubleConfirmInput: w,
      doubleConfirmText: $,
      helpers: M("destructive"),
      isAnyLoading: K,
      isSelfLoading: S === "destructive",
      kbs: Y?.type === "destructive" ? le : void 0
    }), Aae(JVr, {
      action: c,
      actionType: "suggested",
      buttonProps: grk(c),
      doubleConfirmInput: w,
      doubleConfirmText: $,
      helpers: M("suggested"),
      isAnyLoading: K,
      isSelfLoading: S === "suggested",
      kbs: Y?.type === "suggested" ? le : void 0
    })]
  }), e[85] = l, e[86] = w, e[87] = $, e[88] = Y?.type, e[89] = le, e[90] = ce, e[91] = K, e[92] = S, e[93] = M, e[94] = u, e[95] = c, e[96] = xe) : xe = e[96];
  let lt;
  e[97] !== ht || e[98] !== xe ? (lt = Aae(xr.Footer, {
    children: PGt("div", {
      className: rt,
      style: Ke,
      children: [ht, xe]
    })
  }), e[97] = ht, e[98] = xe, e[99] = lt) : lt = e[99];
  let He;
  return e[100] !== re || e[101] !== O || e[102] !== b || e[103] !== we || e[104] !== $e || e[105] !== Le || e[106] !== Oe || e[107] !== Je || e[108] !== it || e[109] !== lt ? (He = PGt(xr, {
    closeOnBackdropClick: we,
    closeOnEscape: !1,
    "data-presentation": $e,
    dialogRootTabIndex: Le,
    initialFocus: -1,
    onOpenChange: O,
    open: b,
    ref: re,
    size: "lg",
    children: [Oe, Je, it, lt]
  }), e[100] = re, e[101] = O, e[102] = b, e[103] = we, e[104] = $e, e[105] = Le, e[106] = Oe, e[107] = Je, e[108] = it, e[109] = lt, e[110] = He) : He = e[110], He;
}
var zwe,
  Xjp,
  Qjp,
  Zjp,
  Jjp = L({
    "alert-dialog.js"() {
      "use strict";

      E(), Za(), Zu(), xd(), Sw(), zz(), HZ(), Ob(), est(), zwe = {
        description: {
          kGuDYH: "ui-fc7y3v",
          kLWn49: "ui-1yxxptd",
          kb6lSQ: "ui-1xte0cv",
          keoZOQ: "ui-1om1abp",
          kHjlTd: "ui-j0a0fe",
          kTgw9: "ui-13faqbe",
          khDVqt: "ui-1fj9vlw",
          $$css: !0
        },
        instructionBody: {
          kAzted: "ui-2lwn1j",
          kfSwDN: "ui-1hx0egp",
          $$css: !0
        },
        instructionDescription: {
          kMwMTN: "ui-1wd3ewq",
          khDVqt: "ui-126k92a",
          kfSwDN: "ui-1hx0egp",
          $$css: !0
        },
        markdownInheritColor: {
          kMwMTN: "ui-1heor9g",
          $$css: !0
        },
        actionLoading: {
          kVAEAm: "ui-j97n3o",
          $$css: !0
        },
        footer: {
          k1xSpc: "ui-78zum5",
          kGNEyG: "ui-6s0dn4",
          kjj79g: "ui-1qughib",
          kOIVth: "ui-ehausa",
          $$css: !0
        },
        trailingActions: {
          k1xSpc: "ui-78zum5",
          kGNEyG: "ui-6s0dn4",
          kOIVth: "ui-pkkfsy",
          $$css: !0
        },
        doubleConfirm: {
          k1xSpc: "ui-78zum5",
          kXwgrk: "ui-dt5ytf",
          kLKAdn: "ui-1t8xvyj",
          kpe85a: "ui-10cfkro",
          kGO01o: "ui-usxwy5",
          kE3dHu: "ui-193t4r6",
          kOIVth: "ui-ehausa",
          $$css: !0
        },
        doubleConfirmHint: {
          kMwMTN: "ui-19aaqeu",
          $$css: !0
        },
        doubleConfirmKeyword: {
          kMwMTN: "ui-1wd3ewq",
          k63SB2: "ui-1yl5bsf",
          $$css: !0
        }
      }, Xjp = {
        img: vrk
      }, Qjp = {
        p: zwe.markdownInheritColor
      }, Zjp = "summary, [role='tab'], [role='checkbox'], [role='switch'], [role='option']";
    }
  });
import { createContext as _rk, useContext as brk } from "./react-runtime/react/esm-index-production.js";
function XGe() {
  const t = brk(eKr);
  if (t === null) throw new Error("useAlertDialog must be used within an <AlertDialogProvider>. Wrap a parent component with <AlertDialogProvider> to fix this.");
  return t;
}
var eKr,
  e$p = L({
    "alert-dialog-context.js"() {
      "use strict";

      E(), eKr = _rk(null);
    }
  });
import { jsx as yrk, jsxs as Srk } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as krk } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useRef as wrk, useState as Crk, useEffect as Trk } from "./react-runtime/react/esm-index-production.js";
function tKr(t) {
  const e = krk(15),
    {
      children: n,
      onStackSizeChange: i
    } = t,
    r = wrk(0);
  let s;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (s = [], e[0] = s) : s = e[0];
  const [o, a] = Crk(s);
  let l, c;
  e[1] !== o.length || e[2] !== i ? (l = () => {
    i?.(o.length);
  }, c = [o.length, i], e[1] = o.length, e[2] = i, e[3] = l, e[4] = c) : (l = e[3], c = e[4]), Trk(l, c);
  let u;
  e[5] === Symbol.for("react.memo_cache_sentinel") ? (u = y => {
    r.current = r.current + 1;
    const S = r.current;
    a(k => [...k, {
      id: S,
      config: y
    }]);
  }, e[5] = u) : u = e[5];
  const d = u;
  let h;
  e[6] === Symbol.for("react.memo_cache_sentinel") ? (h = () => {
    const y = {
      callbacks: null
    };
    a(S => {
      if (y.callbacks === null) {
        y.callbacks = [];
        for (let k = S.length - 1; k >= 0; k--) {
          const w = S[k].config.onDismissed;
          w && y.callbacks.push(w);
        }
      }
      return [];
    });
    for (const S of y.callbacks ?? []) S();
  }, e[6] = h) : h = e[6];
  const p = h;
  let f;
  e[7] === Symbol.for("react.memo_cache_sentinel") ? (f = {
    alert: d,
    dismissAll: p
  }, e[7] = f) : f = e[7];
  const g = f;
  let _;
  if (e[8] !== o) {
    let y;
    e[10] !== o.length ? (y = (S, k) => yrk(Yjp, {
      ...S.config,
      isTopOfStack: k === o.length - 1,
      onDismiss: () => {
        S.config.onDismissed?.(), a(w => w.filter(T => T.id !== S.id));
      }
    }, S.id), e[10] = o.length, e[11] = y) : y = e[11], _ = o.map(y), e[8] = o, e[9] = _;
  } else _ = e[9];
  let b;
  return e[12] !== n || e[13] !== _ ? (b = Srk(eKr.Provider, {
    value: g,
    children: [_, n]
  }), e[12] = n, e[13] = _, e[14] = b) : b = e[14], b;
}
var Erk = L({
  "alert-dialog-provider.js"() {
    "use strict";

    E(), Jjp(), e$p();
  }
});
import * as t$p from "./react-runtime/react/esm-index-production.js";
function n$p() {
  const t = t$p.useContext(nKr);
  if (t === void 0) throw new Error(process.env.NODE_ENV !== "production" ? "Base UI: AvatarRootContext is missing. Avatar parts must be placed within <Avatar.Root>." : N1(13));
  return t;
}
var nKr,
  _4a = L({
    "AvatarRootContext.js"() {
      E(), Mk(), nKr = t$p.createContext(void 0), process.env.NODE_ENV !== "production" && (nKr.displayName = "AvatarRootContext");
    }
  }),
  iKr,
  b4a = L({
    "stateAttributesMapping.js"() {
      E(), iKr = {
        imageLoadingStatus: () => null
      };
    }
  });
import * as y4a from "./react-runtime/react/esm-index-production.js";
import { jsx as Irk } from "./react-runtime/react/esm-jsx-runtime-production.js";
var S4a,
  xrk = L({
    "AvatarRoot.js"() {
      E(), Nm(), _4a(), b4a(), S4a = y4a.forwardRef(function (e, n) {
        const {
            className: i,
            render: r,
            style: s,
            ...o
          } = e,
          [a, l] = y4a.useState("idle"),
          c = {
            imageLoadingStatus: a
          },
          u = y4a.useMemo(() => ({
            imageLoadingStatus: a,
            setImageLoadingStatus: l
          }), [a, l]),
          d = Dm("span", e, {
            state: c,
            ref: n,
            props: o,
            stateAttributesMapping: iKr
          });
        return Irk(nKr.Provider, {
          value: u,
          children: d
        });
      }), process.env.NODE_ENV !== "production" && (S4a.displayName = "AvatarRoot");
    }
  });
import * as Ark from "./react-runtime/react/esm-index-production.js";
function Rrk(t, {
  referrerPolicy: e,
  crossOrigin: n,
  sizes: i,
  srcSet: r
}, s) {
  const o = Ark.useState("idle"),
    a = o[1];
  return Ru(() => {
    if (!s) return eC;
    if (!t && !r) return a("error"), eC;
    let l = !0;
    const c = new window.Image(),
      u = d => () => {
        l && a(d);
      };
    return a("loading"), c.onload = u("loaded"), c.onerror = u("error"), e && (c.referrerPolicy = e), c.crossOrigin = n ?? null, i && (c.sizes = i), r && (c.srcset = r), t && (c.src = t), c.complete && a(c.naturalWidth > 0 ? "loaded" : "error"), () => {
      l = !1;
    };
  }, [s, t, r, i, n, e, a]), o;
}
var Prk = L({
  "useImageLoadingStatus.js"() {
    E(), Kv(), kE();
  }
});
import * as k4a from "./react-runtime/react/esm-index-production.js";
var i$p,
  w4a,
  Mrk = L({
    "AvatarImage.js"() {
      E(), L1(), Kv(), Nm(), _4a(), b4a(), FZ(), Noe(), KRe(), Prk(), i$p = {
        ...iKr,
        ...mne
      }, w4a = k4a.forwardRef(function (e, n) {
        const {
            className: i,
            render: r,
            onLoadingStatusChange: s,
            keepMounted: o = !1,
            style: a,
            sizes: l,
            srcSet: c,
            src: u,
            ...d
          } = e,
          {
            setImageLoadingStatus: h
          } = n$p(),
          [p, f] = Rrk(u, e, !o),
          g = p === "loaded",
          {
            mounted: _,
            transitionStatus: b,
            setMounted: y
          } = VRe(g),
          S = k4a.useRef(null),
          k = k4a.useRef(!0);
        Ru(() => {
          if (!o) return;
          const N = k.current;
          k.current = !1;
          const O = S.current;
          if (!O) return;
          if (!O.complete) {
            f("loading");
            return;
          }
          const U = O.naturalWidth > 0 ? "loaded" : "error";
          f(U), U === "loaded" && N && y(!0);
        }, [o, u, c, l, d.crossOrigin, d.referrerPolicy, r, f, y]);
        const w = o ? {
            "data-loading": p === "loading" ? "" : void 0,
            "data-error": p === "error" ? "" : void 0,
            "aria-hidden": p !== "loaded" || void 0,
            onLoad() {
              f("loaded");
            },
            onError() {
              f("error");
            }
          } : void 0,
          T = Uc(N => {
            s?.(N), h(N);
          });
        Ru(() => {
          p !== "idle" && T(p);
        }, [p, T]), Ru(() => () => h("idle"), [h]), OZ({
          enabled: !g,
          open: g,
          ref: S,
          onComplete() {
            g || y(!1);
          }
        });
        const I = {
            imageLoadingStatus: p,
            transitionStatus: o && b === "ending" ? void 0 : b
          },
          A = o || _,
          P = {};
        l !== void 0 && (P.sizes = l), c !== void 0 && (P.srcSet = c), u !== void 0 && (P.src = u);
        const M = Dm("img", e, {
          state: I,
          ref: [n, S],
          props: [w, d, P],
          stateAttributesMapping: i$p,
          enabled: A
        });
        return A ? M : null;
      }), process.env.NODE_ENV !== "production" && (w4a.displayName = "AvatarImage");
    }
  });
import * as C4a from "./react-runtime/react/esm-index-production.js";