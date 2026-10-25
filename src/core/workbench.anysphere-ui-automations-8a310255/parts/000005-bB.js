function bB(r) {
  const e = Dpi(16);
  let a, s, l, u;
  e[0] !== r ? ({
    size: s,
    title: l,
    variant: u,
    ...a
  } = r, e[0] = r, e[1] = a, e[2] = s, e[3] = l, e[4] = u) : (a = e[1], s = e[2], l = e[3], u = e[4]);
  const p = s === void 0 ? 24 : s,
    m = l === void 0 ? "Microsoft Teams" : l,
    g = (u === void 0 ? "monochrome" : u) === "brand",
    _ = g ? void 0 : "currentColor",
    k = g ? "#5059C9" : void 0;
  let x;
  e[5] !== k ? (x = sVn("path", {
    fillRule: "evenodd",
    clipRule: "evenodd",
    d: "M15.5 5A3 3 0 0 1 14 7.599V7.5a2 2 0 0 0-2-2H9.541A3 3 0 1 1 15.5 5Zm6.25 1a2 2 0 1 1-4 0 2 2 0 0 1 4 0Zm-3.294 11.732A3.25 3.25 0 0 0 23 14.75v-4.361a.889.889 0 0 0-.889-.889h-3.879c.17.294.268.636.268 1V17c0 .248-.015.492-.044.732ZM8.169 19.5A5 5 0 0 0 17.5 17v-6.5a1 1 0 0 0-1-1H14v8a2 2 0 0 1-2 2H8.169Z",
    fill: k
  }), e[5] = k, e[6] = x) : x = e[6];
  const C = g ? "#7B83EB" : void 0;
  let E;
  e[7] !== C ? (E = sVn("path", {
    fillRule: "evenodd",
    clipRule: "evenodd",
    d: "M1 17.5v-10a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H2a1 1 0 0 1-1-1Zm6.75-6.75H9.5v-1.5h-5v1.5h1.75v4.75h1.5v-4.75Z",
    fill: C
  }), e[7] = C, e[8] = E) : E = e[8];
  let A;
  return e[9] !== a || e[10] !== p || e[11] !== _ || e[12] !== x || e[13] !== E || e[14] !== m ? (A = Fpi("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 24 24",
    width: p,
    height: p,
    fill: _,
    role: "img",
    "aria-label": m,
    ...a,
    children: [x, E]
  }), e[9] = a, e[10] = p, e[11] = _, e[12] = x, e[13] = E, e[14] = m, e[15] = A) : A = e[15], A;
}
var jY = Te({
  "MicrosoftTeamsIcon.tsx"() {
    "use strict";

    i(bB, "MicrosoftTeamsIcon");
  }
});
function xQn(r) {
  const e = Opi(10);
  let a, s, l;
  e[0] !== r ? ({
    size: s,
    title: l,
    ...a
  } = r, e[0] = r, e[1] = a, e[2] = s, e[3] = l) : (a = e[1], s = e[2], l = e[3]);
  const u = s === void 0 ? 24 : s,
    p = l === void 0 ? "Notion" : l;
  let m, b;
  e[4] === Symbol.for("react.memo_cache_sentinel") ? (m = cVn("path", {
    d: "M6.017 4.313l55.333 -4.087c6.797 -0.583 8.543 -0.19 12.817 2.917l17.663 12.443c2.913 2.14 3.883 2.723 3.883 5.053v68.243c0 4.277 -1.553 6.807 -6.99 7.193L24.467 99.967c-4.08 0.193 -6.023 -0.39 -8.16 -3.113L3.3 79.94c-2.333 -3.113 -3.3 -5.443 -3.3 -8.167V11.113c0 -3.497 1.553 -6.413 6.017 -6.8z",
    fill: "#fff"
  }), b = cVn("path", {
    fillRule: "evenodd",
    clipRule: "evenodd",
    d: "M61.35 0.227l-55.333 4.087C1.553 4.7 0 7.617 0 11.113v60.66c0 2.723 0.967 5.053 3.3 8.167l13.007 16.913c2.137 2.723 4.08 3.307 8.16 3.113l64.257 -3.89c5.433 -0.387 6.99 -2.917 6.99 -7.193V20.64c0 -2.21 -0.873 -2.847 -3.443 -4.733L74.167 3.143c-4.273 -3.107 -6.02 -3.5 -12.817 -2.917zM25.92 19.523c-5.247 0.353 -6.437 0.433 -9.417 -1.99L8.927 11.507c-0.77 -0.78 -0.383 -1.753 1.557 -1.947l53.193 -3.887c4.467 -0.39 6.793 1.167 8.54 2.527l9.123 6.61c0.39 0.197 1.36 1.36 0.193 1.36l-54.933 3.307 -0.68 0.047zM19.803 88.3V30.367c0 -2.53 0.777 -3.697 3.103 -3.893L86 22.78c2.14 -0.193 3.107 1.167 3.107 3.693v57.547c0 2.53 -0.39 4.67 -3.883 4.863l-60.377 3.5c-3.493 0.193 -5.043 -0.97 -5.043 -4.083zm59.6 -54.827c0.387 1.75 0 3.5 -1.75 3.7l-2.91 0.577v42.773c-2.527 1.36 -4.853 2.137 -6.797 2.137 -3.107 0 -3.883 -0.973 -6.21 -3.887l-19.03 -29.94v28.967l6.02 1.363s0 3.5 -4.857 3.5l-13.39 0.777c-0.39 -0.78 0 -2.723 1.357 -3.11l3.497 -0.97v-38.3L30.48 40.667c-0.39 -1.75 0.58 -4.277 3.3 -4.473l14.367 -0.967 19.8 30.327v-26.83l-5.047 -0.58c-0.39 -2.143 1.163 -3.7 3.103 -3.89l13.4 -0.78z",
    fill: "#000"
  }), e[4] = m, e[5] = b) : (m = e[4], b = e[5]);
  let g;
  return e[6] !== a || e[7] !== u || e[8] !== p ? (g = zpi("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 100 100",
    width: u,
    height: u,
    role: "img",
    "aria-label": p,
    ...a,
    children: [m, b]
  }), e[6] = a, e[7] = u, e[8] = p, e[9] = g) : g = e[9], g;
}
var Q3i = Te({
  "NotionIcon.tsx"() {
    "use strict";

    i(xQn, "NotionIcon");
  }
});
function Sme(r) {
  const e = Bpi(13);
  let a, s, l, u;
  e[0] !== r ? ({
    size: s,
    title: l,
    variant: u,
    ...a
  } = r, e[0] = r, e[1] = a, e[2] = s, e[3] = l, e[4] = u) : (a = e[1], s = e[2], l = e[3], u = e[4]);
  const p = s === void 0 ? 24 : s,
    m = l === void 0 ? "PagerDuty" : l,
    g = (u === void 0 ? "monochrome" : u) === "brand",
    _ = g ? void 0 : "currentColor",
    k = g ? "#06AC38" : void 0;
  let x;
  e[5] !== k ? (x = C8t("g", {
    transform: "translate(-2.23 0)",
    children: C8t("path", {
      d: "M15.59 0H5.65v16.08h3.56V3.39h6.12c2.37 0 4.23 1.28 4.23 3.86 0 2.47-1.67 3.97-4.23 3.97H12.1v3.21h3.56c4.49 0 7.15-2.93 7.15-7.1C22.81 2.97 20.28 0 15.59 0zM5.65 20.4h3.56V24H5.65z",
      fill: k
    })
  }), e[5] = k, e[6] = x) : x = e[6];
  let C;
  return e[7] !== a || e[8] !== p || e[9] !== _ || e[10] !== x || e[11] !== m ? (C = C8t("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 24 24",
    width: p,
    height: p,
    fill: _,
    role: "img",
    "aria-label": m,
    ...a,
    children: x
  }), e[7] = a, e[8] = p, e[9] = _, e[10] = x, e[11] = m, e[12] = C) : C = e[12], C;
}
var oIe = Te({
  "PagerDutyIcon.tsx"() {
    "use strict";

    i(Sme, "PagerDutyIcon");
  }
});
function Eme(r) {
  const e = qpi(12);
  let a, s, l, u;
  e[0] !== r ? ({
    size: s,
    title: l,
    variant: u,
    ...a
  } = r, e[0] = r, e[1] = a, e[2] = s, e[3] = l, e[4] = u) : (a = e[1], s = e[2], l = e[3], u = e[4]);
  const p = s === void 0 ? 24 : s,
    m = l === void 0 ? "Sentry" : l,
    g = (u === void 0 ? "monochrome" : u) === "brand" ? "#6E47AE" : "currentColor";
  let _;
  e[5] !== g ? (_ = lVn("path", {
    fill: g,
    d: "m23.663 19.246-9.72-16.71C13.497 1.798 12.749 1.5 12 1.5s-1.495.444-1.943 1.036l-3.14 5.471.748.444a14.735 14.735 0 0 1 5.682 5.619c1.197 2.071 1.944 4.288 2.094 6.656h-2.243a13.066 13.066 0 0 0-1.794-5.621c-1.047-2.07-2.692-3.697-4.785-4.88l-.749-.443-2.99 5.028.747.444c1.944 1.182 3.29 3.104 3.589 5.323H2.281c-.149 0-.3-.148-.3-.148s-.148-.148 0-.296l1.348-2.367c-.449-.442-1.048-.74-1.646-.886L.337 19.247c-.449.74-.449 1.479 0 2.219.448.738 1.046 1.034 1.943 1.034h6.879v-.886c0-1.627-.449-3.106-1.196-4.586-.599-1.182-1.496-2.07-2.542-2.808l1.047-1.924c1.347 1.034 2.543 2.218 3.439 3.698 1.047 1.773 1.496 3.697 1.496 5.619v.886h5.831v-.886c0-2.957-.747-5.916-2.392-8.577-1.197-2.368-3.141-4.289-5.385-5.768L11.7 3.424c.152-.149.3-.149.3-.149.15 0 .15 0 .299.148l9.721 16.709c.148.146 0 .296 0 .296s-.15.148-.3.148h-2.243v1.775h2.243c.896.147 1.495-.148 1.943-.886.449-.739.449-1.479 0-2.219z"
  }), e[5] = g, e[6] = _) : _ = e[6];
  let k;
  return e[7] !== a || e[8] !== p || e[9] !== _ || e[10] !== m ? (k = lVn("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 24 24",
    width: p,
    height: p,
    role: "img",
    "aria-label": m,
    ...a,
    children: _
  }), e[7] = a, e[8] = p, e[9] = _, e[10] = m, e[11] = k) : k = e[11], k;
}
var sIe = Te({
  "SentryIcon.tsx"() {
    "use strict";

    i(Eme, "SentryIcon");
  }
});
function nP(r) {
  const e = Upi(22);
  let a, s, l, u;
  e[0] !== r ? ({
    size: s,
    title: l,
    variant: u,
    ...a
  } = r, e[0] = r, e[1] = a, e[2] = s, e[3] = l, e[4] = u) : (a = e[1], s = e[2], l = e[3], u = e[4]);
  const p = s === void 0 ? 24 : s,
    m = l === void 0 ? "Slack" : l,
    g = (u === void 0 ? "monochrome" : u) === "brand",
    _ = g ? void 0 : "currentColor",
    k = g ? "#E01E5A" : void 0;
  let x;
  e[5] !== k ? (x = mTe("path", {
    d: "M27.2 80c0 7.3-5.9 13.2-13.2 13.2C6.7 93.2.8 87.3.8 80c0-7.3 5.9-13.2 13.2-13.2h13.2V80zm6.6 0c0-7.3 5.9-13.2 13.2-13.2 7.3 0 13.2 5.9 13.2 13.2v33c0 7.3-5.9 13.2-13.2 13.2-7.3 0-13.2-5.9-13.2-13.2V80z",
    fill: k
  }), e[5] = k, e[6] = x) : x = e[6];
  const C = g ? "#36C5F0" : void 0;
  let E;
  e[7] !== C ? (E = mTe("path", {
    d: "M47 27c-7.3 0-13.2-5.9-13.2-13.2C33.8 6.5 39.7.6 47 .6c7.3 0 13.2 5.9 13.2 13.2V27H47zm0 6.7c7.3 0 13.2 5.9 13.2 13.2 0 7.3-5.9 13.2-13.2 13.2H13.9C6.6 60.1.7 54.2.7 46.9c0-7.3 5.9-13.2 13.2-13.2H47z",
    fill: C
  }), e[7] = C, e[8] = E) : E = e[8];
  const A = g ? "#2EB67D" : void 0;
  let $;
  e[9] !== A ? ($ = mTe("path", {
    d: "M99.9 46.9c0-7.3 5.9-13.2 13.2-13.2 7.3 0 13.2 5.9 13.2 13.2 0 7.3-5.9 13.2-13.2 13.2H99.9V46.9zm-6.6 0c0 7.3-5.9 13.2-13.2 13.2-7.3 0-13.2-5.9-13.2-13.2V13.8C66.9 6.5 72.8.6 80.1.6c7.3 0 13.2 5.9 13.2 13.2v33.1z",
    fill: A
  }), e[9] = A, e[10] = $) : $ = e[10];
  const I = g ? "#ECB22E" : void 0;
  let R;
  e[11] !== I ? (R = mTe("path", {
    d: "M80.1 99.8c7.3 0 13.2 5.9 13.2 13.2 0 7.3-5.9 13.2-13.2 13.2-7.3 0-13.2-5.9-13.2-13.2V99.8h13.2zm0-6.6c-7.3 0-13.2-5.9-13.2-13.2 0-7.3 5.9-13.2 13.2-13.2h33.1c7.3 0 13.2 5.9 13.2 13.2 0 7.3-5.9 13.2-13.2 13.2H80.1z",
    fill: I
  }), e[11] = I, e[12] = R) : R = e[12];
  let M;
  return e[13] !== a || e[14] !== p || e[15] !== $ || e[16] !== R || e[17] !== _ || e[18] !== x || e[19] !== E || e[20] !== m ? (M = Gpi("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 127 127",
    width: p,
    height: p,
    fill: _,
    role: "img",
    "aria-label": m,
    ...a,
    children: [x, E, $, R]
  }), e[13] = a, e[14] = p, e[15] = $, e[16] = R, e[17] = _, e[18] = x, e[19] = E, e[20] = m, e[21] = M) : M = e[21], M;
}
var yB = Te({
    "SlackIcon.tsx"() {
      "use strict";

      i(nP, "SlackIcon");
    }
  }),
  CQn = Te({
    "index.ts"() {
      "use strict";

      nIe();
    }
  }),
  SQn,
  exi = Te({
    "inline-mirror.stylex.ts"() {
      "use strict";

      SQn = {
        root: {
          km0Bbg: "ui-ngwomw",
          $$css: !0
        }
      };
    }
  });
function STt(r) {
  var e,
    a,
    s = "";
  if (typeof r == "string" || typeof r == "number") s += r;else if (typeof r == "object") if (Array.isArray(r)) {
    var l = r.length;
    for (e = 0; e < l; e++) r[e] && (a = STt(r[e])) && (s && (s += " "), s += a);
  } else for (a in r) r[a] && (s && (s += " "), s += a);
  return s;
}
function Ame() {
  for (var r, e, a = 0, s = "", l = arguments.length; a < l; a++) (r = arguments[a]) && (e = STt(r)) && (s && (s += " "), s += e);
  return s;
}
var ETt = Te({
  "clsx.mjs"() {
    i(STt, "r"), i(Ame, "clsx");
  }
});
function Wr(...r) {
  return Ame(r);
}
var td = Te({
  "cn.ts"() {
    "use strict";

    ETt(), i(Wr, "cn");
  }
});
function Ne({
  rootClass: r,
  stylexStyles: e,
  className: a,
  style: s
}) {
  const l = _n(e);
  return {
    className: Wr(r, l.className, a),
    style: {
      ...l.style,
      ...s
    }
  };
}