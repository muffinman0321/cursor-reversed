var lFs,
  Vev = W({
    "EnvironmentToolCallView.js"() {
      "use strict";

      I(), NEn(), mw(), Lxn(), Yse(), lFs = 2e4;
    }
  });
import { jsx as vq, jsxs as cAn, Fragment as qev } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as oBi } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as zev } from "./react-runtime/react/esm-index-production.js";
function Kev() {
  return aou.base;
}
function Yev({
  dimmed: e,
  status: t
}) {
  return {
    item: [uFs.base, t === "pending" ? uFs.pending : null],
    label: cou.base,
    indicator: lou.base,
    content: [lAn.base, t === "in_progress" ? lAn.inProgress : null, e && t === "in_progress" ? lAn.dimmedInProgress : null, t === "completed" || t === "cancelled" ? lAn.finished : null]
  };
}
function Xev() {
  return {
    container: uou.base,
    header: dou.base,
    headerLeft: hou.base,
    headerTitle: pou.base,
    headerCount: mou.base,
    body: gou.base
  };
}
function oou(e) {
  switch (e) {
    case "in_progress":
    case "completed":
    case "cancelled":
    case "pending":
      return e;
    default:
      return "pending";
  }
}
function Zev(e) {
  const t = oBi(5),
    {
      status: n
    } = e;
  switch (n) {
    case "in_progress":
      {
        let i;
        return t[0] === Symbol.for("react.memo_cache_sentinel") ? (i = vq(ki, {
          name: "arrow-circle-right",
          size: 14,
          color: "secondary"
        }), t[0] = i) : i = t[0], i;
      }
    case "completed":
      {
        let i;
        return t[1] === Symbol.for("react.memo_cache_sentinel") ? (i = vq(ki, {
          name: "check-circle",
          size: 14,
          color: "tertiary"
        }), t[1] = i) : i = t[1], i;
      }
    case "cancelled":
      {
        let i;
        return t[2] === Symbol.for("react.memo_cache_sentinel") ? (i = vq(ki, {
          name: "x-circle",
          size: 14,
          color: "tertiary"
        }), t[2] = i) : i = t[2], i;
      }
    case "pending":
      {
        let i;
        return t[3] === Symbol.for("react.memo_cache_sentinel") ? (i = vq(ki, {
          name: "circle-dashed",
          size: 14,
          color: "quaternary"
        }), t[3] = i) : i = t[3], i;
      }
    default:
      {
        let i;
        return t[4] === Symbol.for("react.memo_cache_sentinel") ? (i = vq(ki, {
          name: "circle-dashed",
          size: 14,
          color: "quaternary"
        }), t[4] = i) : i = t[4], i;
      }
  }
}
function Qev(e) {
  const t = oBi(27),
    {
      todo: n,
      isDimmed: i
    } = e;
  let r, s, o, a, c;
  if (t[0] !== i || t[1] !== n.status) {
    a = oou(n.status);
    const b = Yev({
      dimmed: i === !0,
      status: a
    });
    s = qr({
      rootClass: "ui-todo-item",
      stylexStyles: b.item,
      className: ri(a === "pending" && "ui-todo-item--pending", a === "completed" && "ui-todo-item--completed", a === "cancelled" && "ui-todo-item--cancelled", i && "ui-todo-item--dimmed")
    }), o = Pn(b.label), r = Pn(b.indicator), c = qr({
      rootClass: "ui-todo-item__content",
      stylexStyles: b.content,
      className: a === "in_progress" ? "ui-todo-item__content--in-progress" : void 0
    }), t[0] = i, t[1] = n.status, t[2] = r, t[3] = s, t[4] = o, t[5] = a, t[6] = c;
  } else r = t[2], s = t[3], o = t[4], a = t[5], c = t[6];
  const l = c,
    u = `todo-${n.id}`;
  let h;
  t[7] !== a ? (h = vq(Zev, {
    status: a
  }), t[7] = a, t[8] = h) : h = t[8];
  let p;
  t[9] !== r.className || t[10] !== r.style || t[11] !== h ? (p = vq("div", {
    className: r.className,
    style: r.style,
    children: h
  }), t[9] = r.className, t[10] = r.style, t[11] = h, t[12] = p) : p = t[12];
  let g;
  t[13] !== l.className || t[14] !== l.style || t[15] !== n.content ? (g = vq("span", {
    className: l.className,
    style: l.style,
    children: n.content
  }), t[13] = l.className, t[14] = l.style, t[15] = n.content, t[16] = g) : g = t[16];
  let f;
  t[17] !== o.className || t[18] !== o.style || t[19] !== p || t[20] !== g ? (f = cAn("div", {
    className: o.className,
    style: o.style,
    children: [p, g]
  }), t[17] = o.className, t[18] = o.style, t[19] = p, t[20] = g, t[21] = f) : f = t[21];
  let v;
  return t[22] !== s.className || t[23] !== s.style || t[24] !== u || t[25] !== f ? (v = vq("li", {
    id: u,
    className: s.className,
    style: s.style,
    children: f
  }), t[22] = s.className, t[23] = s.style, t[24] = u, t[25] = f, t[26] = v) : v = t[26], v;
}
function Jev(e) {
  const t = oBi(10),
    {
      todos: n,
      dimmedTodoIds: i
    } = e;
  if (n.length === 0) return null;
  let r;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (r = qr({
    rootClass: "ui-todo-list",
    stylexStyles: Kev()
  }), t[0] = r) : r = t[0];
  const s = r,
    o = s.className,
    a = s.style;
  let c;
  if (t[1] !== i || t[2] !== n) {
    let u;
    t[4] !== i ? (u = h => vq(Qev, {
      todo: h,
      isDimmed: i?.has(h.id)
    }, h.id), t[4] = i, t[5] = u) : u = t[5], c = n.map(u), t[1] = i, t[2] = n, t[3] = c;
  } else c = t[3];
  let l;
  return t[6] !== s.className || t[7] !== s.style || t[8] !== c ? (l = vq("ul", {
    className: o,
    style: a,
    children: c
  }), t[6] = s.className, t[7] = s.style, t[8] = c, t[9] = l) : l = t[9], l;
}
function etv(e) {
  const t = oBi(24),
    {
      todos: n,
      dimmedTodoIds: i,
      defaultExpanded: r
    } = e,
    s = r === void 0 ? !0 : r,
    [o, a] = zev(s);
  let c, l, u, h, p, g;
  if (t[0] === Symbol.for("react.memo_cache_sentinel")) {
    const O = Xev();
    c = qr({
      rootClass: "ui-todo-list-container",
      stylexStyles: O.container
    }), l = Pn(O.header), h = Pn(O.headerLeft), p = qr({
      rootClass: "ui-todo-list-header__title",
      stylexStyles: O.headerTitle
    }), u = Pn(O.headerCount), g = Pn(O.body), t[0] = c, t[1] = l, t[2] = u, t[3] = h, t[4] = p, t[5] = g;
  } else c = t[0], l = t[1], u = t[2], h = t[3], p = t[4], g = t[5];
  const f = g;
  let v;
  t[6] !== n ? (v = n.filter(ntv), t[6] = n, t[7] = v) : v = t[7];
  const b = v.length;
  let y;
  t[8] === Symbol.for("react.memo_cache_sentinel") ? (y = () => {
    a(ttv);
  }, t[8] = y) : y = t[8];
  const w = y;
  if (n.length === 0) return null;
  const E = o ? "chevron-down" : "chevron-right";
  let x;
  t[9] !== E ? (x = vq(ki, {
    name: E,
    size: 12,
    color: "secondary"
  }), t[9] = E, t[10] = x) : x = t[10];
  let A;
  t[11] !== b || t[12] !== n.length ? (A = b > 0 ? cAn("span", {
    children: [b, " of ", n.length, " Done"]
  }) : cAn(qev, {
    children: ["To-dos", " ", vq("span", {
      className: u.className,
      style: u.style,
      children: n.length
    })]
  }), t[11] = b, t[12] = n.length, t[13] = A) : A = t[13];
  let M;
  t[14] !== x || t[15] !== A ? (M = vq("button", {
    type: "button",
    className: l.className,
    style: l.style,
    onClick: w,
    children: vq("div", {
      className: h.className,
      style: h.style,
      children: cAn("div", {
        className: p.className,
        style: p.style,
        children: [x, A]
      })
    })
  }), t[14] = x, t[15] = A, t[16] = M) : M = t[16];
  let D;
  t[17] !== i || t[18] !== o || t[19] !== n ? (D = o && vq("div", {
    className: f.className,
    style: f.style,
    children: vq(Jev, {
      todos: n,
      dimmedTodoIds: i
    })
  }), t[17] = i, t[18] = o, t[19] = n, t[20] = D) : D = t[20];
  let L;
  return t[21] !== M || t[22] !== D ? (L = cAn("div", {
    className: c.className,
    style: c.style,
    children: [M, D]
  }), t[21] = M, t[22] = D, t[23] = L) : L = t[23], L;
}
function ttv(e) {
  return !e;
}
function ntv(e) {
  const t = oou(e.status);
  return t === "completed" || t === "cancelled";
}
var aou,
  uFs,
  cou,
  lou,
  lAn,
  uou,
  dou,
  hou,
  pou,
  mou,
  gou,
  itv = W({
    "todo-list.js"() {
      "use strict";

      I(), Ac(), Tf(), ip(), yh(), aou = {
        base: {
          keoZOQ: "ui-dj266r",
          km5ZXQ: "ui-1yf7rl7",
          k1K539: "ui-at24cr",
          koQZXg: "ui-j3b58b",
          kLKAdn: "ui-exx8yu",
          kpe85a: "ui-1xpa7k",
          kGO01o: "ui-18d9i69",
          kE3dHu: "ui-1uhho1l",
          kH6xsr: "ui-3ct3a4",
          k1xSpc: "ui-78zum5",
          kXwgrk: "ui-dt5ytf",
          kOIVth: "ui-1dbef6d",
          $$css: !0
        }
      }, uFs = {
        base: {
          kVAEAm: "ui-1n2onr6",
          k1xSpc: "ui-78zum5",
          kGNEyG: "ui-1cy8zhl",
          kOIVth: "ui-11twubx",
          kLKAdn: "ui-exx8yu",
          kpe85a: "ui-1xpa7k",
          kGO01o: "ui-18d9i69",
          kE3dHu: "ui-1uhho1l",
          kKVMdj: "ui-hqbpk2",
          k44tkh: "ui-gyzkii",
          kyAemX: "ui-1yruv16",
          kWV6AL: "ui-1u6ievf",
          $$css: !0
        },
        pending: {
          kMwMTN: "ui-1e4uaio",
          $$css: !0
        }
      }, cou = {
        base: {
          k1xSpc: "ui-78zum5",
          kGNEyG: "ui-1cy8zhl",
          kOIVth: "ui-ehausa",
          kkrTdU: "ui-t0e3qv",
          kMwMTN: "ui-19aaqeu",
          kzQI83: "ui-1iyjqo2",
          kmuXW: "ui-s83m0k",
          kCS8Yb: "ui-1t1x2f9",
          $$css: !0
        }
      }, lou = {
        base: {
          k1xSpc: "ui-78zum5",
          kGNEyG: "ui-6s0dn4",
          kjj79g: "ui-l56j7k",
          kmuXW: "ui-2lah0s",
          kzqmXN: "ui-ek66a6",
          kZKoxP: "ui-fflwv",
          $$css: !0
        }
      }, lAn = {
        base: {
          kzQI83: "ui-1iyjqo2",
          kmuXW: "ui-s83m0k",
          kCS8Yb: "ui-1t1x2f9",
          kfSwDN: "ui-1hx0egp",
          kkrTdU: "ui-1ed109x",
          kGuDYH: "ui-fc7y3v",
          kLWn49: "ui-1yxxptd",
          kMwMTN: "ui-19aaqeu",
          $$css: !0
        },
        inProgress: {
          kMwMTN: "ui-1wd3ewq",
          $$css: !0
        },
        dimmedInProgress: {
          kMwMTN: "ui-1heor9g",
          $$css: !0
        },
        finished: {
          kMnn75: "ui-5lhwog",
          kMwMTN: "ui-1e4uaio",
          $$css: !0
        }
      }, uou = {
        base: {
          kWkggS: "ui-flfp0o",
          kEafiO: "ui-178xt8z",
          kWqL5O: "ui-s1s249",
          kt9PQ7: "ui-so031l",
          kZ1KPB: "ui-e0pwq",
          kPef9Z: "ui-13fuv20",
          kSWEuD: "ui-32b0ac",
          kfdmCh: "ui-1q0q8m5",
          k4WBpm: "ui-19ypqd9",
          kLZC3w: "ui-1w002xl",
          k26BEO: "ui-1ppb01f",
          kL6WhQ: "ui-1g95lbd",
          kaZRDh: "ui-fektcw",
          kB7OPa: "ui-9f619",
          kaIpWk: "ui-1m7fhj7",
          kXHlph: "ui-6ikm8r",
          kORKVm: "ui-10wlt62",
          $$css: !0
        }
      }, dou = {
        base: {
          kysU6D: "ui-jyslct",
          kEafiO: "ui-972fbf",
          kWqL5O: "ui-gfja2r",
          kt9PQ7: "ui-1qhh985",
          kZ1KPB: "ui-yj58a3",
          kPef9Z: "ui-1ejq31n",
          kSWEuD: "ui-11pwa6s",
          kfdmCh: "ui-1sy0etr",
          k4WBpm: "ui-1b16gh4",
          kWkggS: "ui-jbqb8w",
          keoZOQ: "ui-dj266r",
          km5ZXQ: "ui-1yf7rl7",
          k1K539: "ui-at24cr",
          koQZXg: "ui-j3b58b",
          k1xSpc: "ui-78zum5",
          kGNEyG: "ui-6s0dn4",
          kjj79g: "ui-1qughib",
          kOIVth: "ui-ehausa",
          kXHlph: "ui-6ikm8r",
          kORKVm: "ui-10wlt62",
          kB7OPa: "ui-9f619",
          kzqmXN: "ui-h8yej3",
          kZKoxP: "ui-170hpbr",
          kLKAdn: "ui-exx8yu",
          kpe85a: "ui-1jkygx",
          kGO01o: "ui-18d9i69",
          kE3dHu: "ui-1o7kk3e",
          kkrTdU: "ui-1ypdohk",
          k1ekBW: "ui-19991ni",
          kIyJzY: "ui-7pq1vu",
          kAMwcw: "ui-1bt1wk1",
          kMv6JI: "ui-jb2p0i",
          kGuDYH: "ui-1qlqyl8",
          kKX8nH: "ui-1t35e8",
          k63SB2: "ui-1pd3egz",
          kLWn49: "ui-15bjb6t",
          kMwMTN: "ui-1heor9g",
          kSiTet: "ui-1hc1fzr ui-1o7uuvo",
          $$css: !0
        }
      }, hou = {
        base: {
          k1xSpc: "ui-78zum5",
          kGNEyG: "ui-6s0dn4",
          kOIVth: "ui-pkkfsy",
          kmuXW: "ui-s83m0k",
          ks0D6T: "ui-1cxeki3",
          $$css: !0
        }
      }, pou = {
        base: {
          kMwMTN: "ui-19aaqeu",
          kGuDYH: "ui-fc7y3v",
          kLWn49: "ui-1yxxptd",
          k1xSpc: "ui-78zum5",
          kGNEyG: "ui-6s0dn4",
          kOIVth: "ui-pkkfsy",
          $$css: !0
        }
      }, mou = {
        base: {
          kMwMTN: "ui-4b2ntj",
          $$css: !0
        }
      }, gou = {
        base: {
          kLKAdn: "ui-13ly8rp",
          kpe85a: "ui-10cfkro",
          kGO01o: "ui-1xlntvz",
          kE3dHu: "ui-193t4r6",
          $$css: !0
        }
      };
    }
  });
import { jsx as fou } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as rtv } from "./react-runtime/react/esm-compiler-runtime-production.js";
function stv(e) {
  return e === "inProgress" ? "in_progress" : e;
}
function otv(e) {
  const t = rtv(7),
    {
      hasError: n,
      loading: i,
      vm: r
    } = e;
  if (i || n || !r.todos || r.todos.length === 0) {
    const a = i ? "Reading to-dos" : n ? "Failed to read to-dos" : "Read to-dos";
    let c;
    return t[0] !== i || t[1] !== a ? (c = fou(r0, {
      action: a,
      loading: i
    }), t[0] = i, t[1] = a, t[2] = c) : c = t[2], c;
  }
  let s;
  t[3] !== r.todos ? (s = r.todos.map(atv), t[3] = r.todos, t[4] = s) : s = t[4];
  let o;
  return t[5] !== s ? (o = fou(etv, {
    todos: s
  }), t[5] = s, t[6] = o) : o = t[6], o;
}
function atv(e) {
  return {
    ...e,
    status: stv(e.status)
  };
}
var ctv = W({
  "ReadTodosToolCallView.js"() {
    "use strict";

    I(), Yse(), itv();
  }
});
import { jsx as oSt, jsxs as vou } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as _ou } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { Fragment as ltv } from "./react-runtime/react/esm-index-production.js";
function bou(e) {
  const t = _ou(10),
    {
      answer: n,
      prompt: i,
      skipped: r
    } = e,
    s = r === void 0 ? !1 : r;
  let o;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (o = [zV.root, dFs.question], t[0] = o) : o = t[0];
  let a;
  t[1] !== i ? (a = oSt(nB, {
    normalized: !0,
    stylexStyles: o,
    children: i
  }), t[1] = i, t[2] = a) : a = t[2];
  let c;
  t[3] === Symbol.for("react.memo_cache_sentinel") ? (c = {
    0: {
      className: "ui-104kibb ui-1gzmk7r ui-1ua5tub ui-b3r6kr ui-1wd3ewq ui-1hx0egp ui-126k92a ui-13faqbe"
    },
    1: {
      className: "ui-104kibb ui-1gzmk7r ui-1ua5tub ui-b3r6kr ui-1hx0egp ui-126k92a ui-13faqbe ui-19aaqeu ui-1k4tb9n"
    }
  }, t[3] = c) : c = t[3];
  const l = c[!!s << 0];
  let u;
  t[4] !== n || t[5] !== l ? (u = oSt("div", {
    ...l,
    children: n
  }), t[4] = n, t[5] = l, t[6] = u) : u = t[6];
  let h;
  return t[7] !== a || t[8] !== u ? (h = vou("div", {
    className: "ui-78zum5 ui-dt5ytf ui-11twubx ui-euugli",
    children: [a, u]
  }), t[7] = a, t[8] = u, t[9] = h) : h = t[9], h;
}
function you(e) {
  const t = _ou(24),
    {
      variant: n,
      items: i,
      skippedQuestionPrompts: r,
      skipTooltip: s
    } = e;
  let o, a, c, l, u, h, p, g, f;
  if (t[0] !== i || t[1] !== s || t[2] !== r || t[3] !== n) {
    f = Symbol.for("react.early_return_sentinel");
    e: {
      const w = n === "skipped" ? (r === void 0 ? [] : r).map(htv) : i.map(dtv);
      if (w.length === 0) {
        f = null;
        break e;
      }
      a = Qu.Root, h = "agent-transcript-ask-question-card", p = "bubble", g = n === "skipped" ? s : void 0, o = Qu.Content, c = "none", l = dFs.content, u = w.map(utv);
    }
    t[0] = i, t[1] = s, t[2] = r, t[3] = n, t[4] = o, t[5] = a, t[6] = c, t[7] = l, t[8] = u, t[9] = h, t[10] = p, t[11] = g, t[12] = f;
  } else o = t[4], a = t[5], c = t[6], l = t[7], u = t[8], h = t[9], p = t[10], g = t[11], f = t[12];
  if (f !== Symbol.for("react.early_return_sentinel")) return f;
  let v;
  t[13] !== o || t[14] !== c || t[15] !== l || t[16] !== u ? (v = oSt(o, {
    inset: c,
    rootStyle: l,
    children: u
  }), t[13] = o, t[14] = c, t[15] = l, t[16] = u, t[17] = v) : v = t[17];
  let b;
  return t[18] !== a || t[19] !== h || t[20] !== p || t[21] !== g || t[22] !== v ? (b = oSt(a, {
    dataTestId: h,
    surface: p,
    title: g,
    children: v
  }), t[18] = a, t[19] = h, t[20] = p, t[21] = g, t[22] = v, t[23] = b) : b = t[23], b;
}
function utv(e, t) {
  return vou(ltv, {
    children: [t > 0 ? oSt(_Ns, {
      spacing: "none"
    }) : null, e]
  }, e.key);
}
function dtv(e) {
  return oSt(bou, {
    prompt: e.questionPrompt,
    answer: e.selectedAnswers.join(", ")
  }, e.questionPrompt);
}
function htv(e) {
  return oSt(bou, {
    prompt: e,
    skipped: !0,
    answer: "Skipped"
  }, e);
}
var dFs,
  ptv = W({
    "AgentTranscriptAskQuestionCard.js"() {
      "use strict";

      I(), xX(), cG(), Ade(), yNs(), dFs = {
        content: {
          kLKAdn: "ui-1t8xvyj",
          kpe85a: "ui-1jkygx",
          kGO01o: "ui-2lprc",
          kE3dHu: "ui-1o7kk3e",
          kOIVth: "ui-1oot3zn",
          kGuDYH: "ui-n99oxs",
          $$css: !0
        },
        question: {
          k63SB2: "ui-1yl5bsf",
          kMwMTN: "ui-19aaqeu",
          k7Eaqz: "ui-euugli",
          kHjlTd: "ui-j0a0fe",
          kTgw9: "ui-13faqbe",
          $$css: !0
        }
      };
    }
  });
import { jsx as aBi } from "./react-runtime/react/esm-jsx-runtime-production.js";
function mtv(e) {
  switch (e) {
    case "neutral":
      return wG.fillColorNeutral;
    case "foreground":
      return wG.fillColorForeground;
    case "secondary":
      return wG.fillColorSecondary;
    case "primary":
      return wG.fillColorPrimary;
    case "yellow":
      return wG.fillColorYellow;
    case "red":
      return wG.fillColorRed;
  }
}
function gtv(e) {
  switch (e) {
    case "primary":
      return wG.segmentColorPrimary;
    case "blue":
      return wG.segmentColorBlue;
    case "yellow":
      return wG.segmentColorYellow;
    case "green":
      return wG.segmentColorGreen;
    case "magenta":
      return wG.segmentColorMagenta;
    case "red":
      return wG.segmentColorRed;
    case "cyan":
      return wG.segmentColorCyan;
    case "orange":
      return wG.segmentColorOrange;
  }
}
function ftv({
  value: e = 0,
  color: t = "primary",
  indeterminate: n = !1,
  segments: i,
  fillStyle: r,
  className: s,
  style: o,
  ref: a,
  variant: c,
  size: l,
  ...u
}) {
  if (i && i.length > 0) {
    const f = i.reduce((E, x) => E + x.value, 0),
      v = Math.min(1, Math.max(0, f)),
      b = {
        className: "ui-h8yej3 ui-wbbb81 ui-6ikm8r ui-10wlt62 ui-1n2onr6 ui-1bl94mz ui-1cpjm7i ui-1hmns74 ui-2hztxu ui-1y3wzot ui-1682cnc ui-1rmj1tg ui-szcg87 ui-ytzyjz ui-xyica1 ui-78zum5 ui-1qjc9v5 ui-137clkk ui-59yu97 ui-15ozc13"
      };
    let y = 0;
    const w = i.map(E => {
      const x = Math.min(1, Math.max(0, E.value));
      if (x <= 0) return null;
      const A = `${E.color}-${y}-${x}`;
      y += x;
      const M = Pn(wG.segment, gtv(E.color));
      return aBi("div", {
        className: ri("ui-progress-bar-segment", M.className),
        "data-color": E.color,
        style: {
          ...M.style,
          flexGrow: x
        },
        title: E.label
      }, A);
    });
    return aBi(P8t, {
      ref: a,
      ...u,
      value: Math.round(v * 100),
      className: ri("ui-progress", b.className, "ui-progress-bar", "ui-progress-bar--segmented", s),
      style: {
        ...b.style,
        ...o
      },
      children: w
    });
  }
  const h = Math.min(1, Math.max(0, e)),
    p = {
      className: "ui-h8yej3 ui-wbbb81 ui-6ikm8r ui-10wlt62 ui-1n2onr6 ui-1bl94mz ui-1cpjm7i ui-1hmns74 ui-2hztxu ui-1y3wzot ui-1682cnc ui-1rmj1tg ui-szcg87 ui-ytzyjz ui-xyica1"
    },
    g = Pn(wG.fill, n && wG.fillIndeterminate, mtv(t), r);
  return aBi(P8t, {
    ref: a,
    ...u,
    value: n ? null : Math.round(h * 100),
    "data-color": t,
    "aria-busy": n || void 0,
    className: ri("ui-progress", p.className, "ui-progress-bar", n && "ui-progress-bar--indeterminate", s),
    style: {
      ...p.style,
      ...o
    },
    children: aBi(NLs, {
      className: ri("ui-progress-bar-fill", g.className),
      style: n ? g.style : {
        ...g.style,
        width: "100%",
        transform: `translateX(${(h - 1) * 100}%)`
      }
    })
  });
}
var wG,
  vtv = W({
    "ProgressBar.js"() {
      "use strict";

      I(), Ac(), Tf(), LLs(), O8f(), wG = {
        fill: {
          kVAEAm: "ui-10l6tqk",
          kY2c9j: "ui-1vjfegm",
          k87sOh: "ui-13vifvy",
          kLqNvP: "ui-1o0tod",
          kzqmXN: "ui-h8yej3",
          kZKoxP: "ui-5yr21d",
          kaIpWk: "ui-1bl94mz",
          k1ekBW: "ui-11xpdln ui-4wkmsb",
          kIyJzY: "ui-1bqoo3p",
          kAMwcw: "ui-6tor67",
          k6sLGO: "ui-1so62im",
          $$css: !0
        },
        fillIndeterminate: {
          kzqmXN: "ui-1bm8l82 ui-ie2s74",
          k1ekBW: "ui-13b0p5u",
          kIyJzY: "ui-1mq3mr6",
          kAMwcw: "ui-wji4o3",
          k6sLGO: "ui-1n5prqt",
          kKVMdj: "ui-nyt1tc ui-1aquc0h",
          k44tkh: "ui-1bg3qbz",
          kyAemX: "ui-12y52ut",
          ko0y90: "ui-a4qsjk",
          kSiTet: "ui-fp8ul4",
          $$css: !0
        },
        fillColorNeutral: {
          kWkggS: "ui-196v5v7",
          $$css: !0
        },
        fillColorForeground: {
          kWkggS: "ui-mak4db",
          $$css: !0
        },
        fillColorSecondary: {
          kWkggS: "ui-12h2ipy",
          $$css: !0
        },
        fillColorPrimary: {
          kWkggS: "ui-1gxx7xa",
          $$css: !0
        },
        fillColorYellow: {
          kWkggS: "ui-4bbodi",
          $$css: !0
        },
        fillColorRed: {
          kWkggS: "ui-16kho9k",
          $$css: !0
        },
        segment: {
          kVAEAm: "ui-1n2onr6",
          kZKoxP: "ui-5yr21d",
          kaIpWk: "ui-13isjzs",
          kmuXW: "ui-2lah0s",
          kCS8Yb: "ui-1r8uery",
          k1ekBW: "ui-16wom5 ui-4wkmsb",
          kIyJzY: "ui-1bqoo3p",
          kAMwcw: "ui-6tor67",
          k6sLGO: "ui-td9dk2",
          $$css: !0
        },
        segmentColorPrimary: {
          kWkggS: "ui-1gxx7xa",
          $$css: !0
        },
        segmentColorBlue: {
          kWkggS: "ui-1umq2ss",
          $$css: !0
        },
        segmentColorYellow: {
          kWkggS: "ui-kl83d3",
          $$css: !0
        },
        segmentColorGreen: {
          kWkggS: "ui-5hnh3p",
          $$css: !0
        },
        segmentColorMagenta: {
          kWkggS: "ui-15l5r52",
          $$css: !0
        },
        segmentColorRed: {
          kWkggS: "ui-16kho9k",
          $$css: !0
        },
        segmentColorCyan: {
          kWkggS: "ui-nqskf",
          $$css: !0
        },
        segmentColorOrange: {
          kWkggS: "ui-1402xq3",
          $$css: !0
        }
      };
    }
  });
import { jsx as lJe, jsxs as _tv } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as cBi } from "./react-runtime/react/esm-compiler-runtime-production.js";
function Sou(e) {
  const t = cBi(31),
    {
      color: n,
      radius: i,
      value: r
    } = e,
    s = n ?? Wve["--cursor-text-secondary"],
    o = i + 1,
    a = i - kou,
    c = o * 2 + hFs + 2,
    l = c / 2,
    u = (r * 360 - 90) * (Math.PI / 180),
    h = l + a * Math.cos(u),
    p = l + a * Math.sin(u),
    g = r > .5 ? 1 : 0,
    f = `M ${l} ${l} L ${l} ${l - a} A ${a} ${a} 0 ${g} 1 ${h} ${p} Z`;
  let v, b, y, w, E, x, A, M;
  t[0] !== c || t[1] !== r ? (v = {
    className: "ui-1lliihq ui-2lah0s"
  }, b = c, y = c, w = `0 0 ${c} ${c}`, E = "true", x = "", A = r, M = ri("ui-progress-pie-svg", v.className), t[0] = c, t[1] = r, t[2] = v, t[3] = b, t[4] = y, t[5] = w, t[6] = E, t[7] = x, t[8] = A, t[9] = M) : (v = t[2], b = t[3], y = t[4], w = t[5], E = t[6], x = t[7], A = t[8], M = t[9]);
  const D = `color-mix(in srgb, ${s} 60%, transparent)`;
  let L;
  t[10] !== l || t[11] !== o || t[12] !== D ? (L = lJe("circle", {
    cx: l,
    cy: l,
    r: o,
    fill: "none",
    stroke: D,
    strokeWidth: hFs
  }), t[10] = l, t[11] = o, t[12] = D, t[13] = L) : L = t[13];
  let O;
  t[14] !== l || t[15] !== s || t[16] !== r || t[17] !== f || t[18] !== a ? (O = r >= 1 ? lJe("circle", {
    cx: l,
    cy: l,
    r: a,
    fill: s
  }) : r > 0 ? lJe("path", {
    d: f,
    fill: s
  }) : null, t[14] = l, t[15] = s, t[16] = r, t[17] = f, t[18] = a, t[19] = O) : O = t[19];
  let F;
  return t[20] !== v.style || t[21] !== b || t[22] !== O || t[23] !== y || t[24] !== w || t[25] !== E || t[26] !== x || t[27] !== A || t[28] !== M || t[29] !== L ? (F = _tv("svg", {
    width: b,
    height: y,
    viewBox: w,
    "aria-hidden": E,
    "data-progress-pie-visual": x,
    "data-progress-value": A,
    className: M,
    style: v.style,
    children: [L, O]
  }), t[20] = v.style, t[21] = b, t[22] = O, t[23] = y, t[24] = w, t[25] = E, t[26] = x, t[27] = A, t[28] = M, t[29] = L, t[30] = F) : F = t[30], F;
}
function btv(e) {
  const t = cBi(35);
  let n, i, r, s, o, a, c;
  t[0] !== e ? ({
    value: a,
    radius: c,
    color: i,
    className: n,
    style: o,
    ref: r,
    ...s
  } = e, t[0] = e, t[1] = n, t[2] = i, t[3] = r, t[4] = s, t[5] = o, t[6] = a, t[7] = c) : (n = t[1], i = t[2], r = t[3], s = t[4], o = t[5], a = t[6], c = t[7]);
  const l = a === void 0 ? 0 : a,
    u = c === void 0 ? 5 : c,
    h = Math.min(1, Math.max(0, l));
  let p, g, f, v, b, y;
  t[8] !== h || t[9] !== n || t[10] !== r || t[11] !== s ? (g = {
    className: "ui-78zum5 ui-6s0dn4 ui-l56j7k ui-2lah0s"
  }, p = P8t, f = r, v = s, t[18] !== h ? (b = Math.round(h * 100), t[18] = h, t[19] = b) : b = t[19], y = ri("ui-progress", g.className, "ui-progress-pie", n), t[8] = h, t[9] = n, t[10] = r, t[11] = s, t[12] = p, t[13] = g, t[14] = f, t[15] = v, t[16] = b, t[17] = y) : (p = t[12], g = t[13], f = t[14], v = t[15], b = t[16], y = t[17]);
  let w;
  t[20] !== g.style || t[21] !== o ? (w = {
    ...g.style,
    ...o
  }, t[20] = g.style, t[21] = o, t[22] = w) : w = t[22];
  let E;
  t[23] !== h || t[24] !== i || t[25] !== u ? (E = lJe(Sou, {
    color: i,
    radius: u,
    value: h
  }), t[23] = h, t[24] = i, t[25] = u, t[26] = E) : E = t[26];
  let x;
  return t[27] !== p || t[28] !== f || t[29] !== v || t[30] !== b || t[31] !== y || t[32] !== w || t[33] !== E ? (x = lJe(p, {
    ref: f,
    ...v,
    value: b,
    className: y,
    style: w,
    children: E
  }), t[27] = p, t[28] = f, t[29] = v, t[30] = b, t[31] = y, t[32] = w, t[33] = E, t[34] = x) : x = t[34], x;
}
function ytv(e) {
  const t = cBi(7),
    {
      value: n,
      radius: i,
      color: r
    } = e,
    s = n === void 0 ? 0 : n,
    o = i === void 0 ? 5 : i,
    a = Math.min(1, Math.max(0, s));
  let c, l, u;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (c = {
    className: "ui-78zum5 ui-6s0dn4 ui-l56j7k ui-2lah0s"
  }, l = "true", u = ri("ui-progress", c.className, "ui-progress-pie"), t[0] = c, t[1] = l, t[2] = u) : (c = t[0], l = t[1], u = t[2]);
  let h;
  return t[3] !== a || t[4] !== r || t[5] !== o ? (h = lJe("span", {
    "aria-hidden": l,
    className: u,
    style: c.style,
    children: lJe(Sou, {
      color: r,
      radius: o,
      value: a
    })
  }), t[3] = a, t[4] = r, t[5] = o, t[6] = h) : h = t[6], h;
}
function Stv(e) {
  const t = cBi(12);
  let n, i, r, s, o;
  if (t[0] !== e) {
    const {
      value: h,
      size: p,
      className: g,
      ref: f,
      variant: v,
      color: b,
      indeterminate: y,
      ...w
    } = e;
    s = h, o = p, n = g, i = f, r = w, t[0] = e, t[1] = n, t[2] = i, t[3] = r, t[4] = s, t[5] = o;
  } else n = t[1], i = t[2], r = t[3], s = t[4], o = t[5];
  const a = s === void 0 ? 0 : s,
    l = wou[o === void 0 ? "sm" : o];
  let u;
  return t[6] !== n || t[7] !== i || t[8] !== r || t[9] !== l || t[10] !== a ? (u = lJe(btv, {
    ref: i,
    value: a,
    radius: l,
    className: n,
    ...r
  }), t[6] = n, t[7] = i, t[8] = r, t[9] = l, t[10] = a, t[11] = u) : u = t[11], u;
}
var hFs,
  kou,
  wou,
  Cou = W({
    "ProgressPie.js"() {
      "use strict";

      I(), R6e(), Tf(), LLs(), hFs = 1.5, kou = 1, wou = {
        xs: 4,
        sm: 5,
        md: 7,
        lg: 10
      };
    }
  });
import { jsx as pFs } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as ktv } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { forwardRef as wtv } from "./react-runtime/react/esm-index-production.js";
var xx,
  uAn = W({
    "Progress.js"() {
      "use strict";

      I(), vtv(), Cou(), dFi(), xx = wtv(function (t, n) {
        const i = ktv(9);
        switch (t.variant) {
          case "bar":
            {
              let r;
              return i[0] !== t || i[1] !== n ? (r = pFs(ftv, {
                ...t,
                ref: n
              }), i[0] = t, i[1] = n, i[2] = r) : r = i[2], r;
            }
          case "pie":
            {
              let r;
              return i[3] !== t || i[4] !== n ? (r = pFs(Stv, {
                ...t,
                ref: n
              }), i[3] = t, i[4] = n, i[5] = r) : r = i[5], r;
            }
          case "ring":
          case void 0:
            {
              let r;
              return i[6] !== t || i[7] !== n ? (r = pFs(Y8f, {
                ...t,
                ref: n
              }), i[6] = t, i[7] = n, i[8] = r) : r = i[8], r;
            }
          default:
            return t;
        }
      });
    }
  });
import { jsx as oUe, jsxs as lBi } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as Ctv } from "./react-runtime/react/esm-compiler-runtime-production.js";
function Tou(e, t) {
  e.stopPropagation(), t?.();
}
function Eou(e, t) {
  return e && t ? `${e} on ${t}` : e ?? t;
}
function Ttv(e, t, n, i) {
  switch (e) {
    case "failed":
      return `${t} connection failed`;
    case "skipped":
      return `Skipped connecting ${t}`;
    case "connecting":
      return n ? `Connecting ${t} for ${n}...` : `Connecting ${t}...`;
    case "connected":
      return i ? `${t} is already connected` : `${t} is connected`;
    case "canceled":
      return `Canceled connecting ${t}`;
    case "pending":
      return n ? `Connect ${t} for ${n}` : `Connect ${t}`;
    default:
      return e;
  }
}
function Etv(e, t, n, i, r) {
  return e === "failed" ? r ? `Couldn't connect ${t}: ${r}` : `Couldn't connect ${t}` : n ? `Connect ${t} for ${Eou(n, i)} so the agent can review pull requests and access the requested repository.` : i ? `Connect ${t} on ${i} so the agent can review pull requests and access repositories on that instance.` : `Connect ${t} so the agent can review pull requests and access your repositories.`;
}
function Iou(e) {
  const t = Ctv(47),
    {
      state: n,
      githubRepo: i,
      gheApplication: r,
      providerLabel: s,
      instanceHost: o,
      alreadyConnected: a,
      failureReason: c,
      onSkip: l,
      onConnect: u
    } = e,
    h = s === void 0 ? "GitHub" : s,
    p = a === void 0 ? !1 : a,
    g = h === "GitHub",
    f = g && r ? "GitHub Enterprise" : h,
    v = n === "connecting",
    b = n === "pending" || v || n === "failed",
    y = (n === "pending" || n === "connecting") && u != null;
  let w, E, x, A, M, D, L, O;
  if (t[0] !== p || t[1] !== i || t[2] !== o || t[3] !== g || t[4] !== f || t[5] !== y || t[6] !== n) {
    const z = Eou(i, o);
    A = Qu.Root, x = Qu.Header, D = "flat", L = !y;
    const Y = g ? "github" : "source-control";
    t[15] !== Y ? (O = oUe(Qu.HeaderLeading, {
      children: oUe(Qu.HeaderIcon, {
        color: "primary",
        children: oUe(RX, {
          "aria-hidden": !0,
          name: Y,
          size: "sm",
          glyphSize: 13
        })
      })
    }), t[15] = Y, t[16] = O) : O = t[16], E = Qu.HeaderContent, w = Qu.HeaderTitle, M = Ttv(n, f, z, p), t[0] = p, t[1] = i, t[2] = o, t[3] = g, t[4] = f, t[5] = y, t[6] = n, t[7] = w, t[8] = E, t[9] = x, t[10] = A, t[11] = M, t[12] = D, t[13] = L, t[14] = O;
  } else w = t[7], E = t[8], x = t[9], A = t[10], M = t[11], D = t[12], L = t[13], O = t[14];
  let F;
  t[17] !== w || t[18] !== M ? (F = oUe(w, {
    children: M
  }), t[17] = w, t[18] = M, t[19] = F) : F = t[19];
  let H;
  t[20] !== c || t[21] !== i || t[22] !== o || t[23] !== f || t[24] !== b || t[25] !== n ? (H = b ? oUe(Qu.HeaderDescription, {
    lineClamp: 2,
    children: Etv(n, f, i, o, c)
  }) : null, t[20] = c, t[21] = i, t[22] = o, t[23] = f, t[24] = b, t[25] = n, t[26] = H) : H = t[26];
  let B;
  t[27] !== E || t[28] !== F || t[29] !== H ? (B = lBi(E, {
    children: [F, H]
  }), t[27] = E, t[28] = F, t[29] = H, t[30] = B) : B = t[30];
  let G;
  t[31] !== x || t[32] !== D || t[33] !== L || t[34] !== O || t[35] !== B ? (G = lBi(x, {
    variant: D,
    paddingBottom: L,
    children: [O, B]
  }), t[31] = x, t[32] = D, t[33] = L, t[34] = O, t[35] = B, t[36] = G) : G = t[36];
  let j;
  t[37] !== v || t[38] !== f || t[39] !== u || t[40] !== l || t[41] !== y ? (j = y ? oUe(Qu.Footer, {
    secondaryAction: l ? oUe(Sr, {
      onClick: z => Tou(z, l),
      children: "Skip"
    }) : void 0,
    primaryAction: oUe(Sr, {
      variant: "primary",
      onClick: z => Tou(z, u),
      children: v ? lBi("span", {
        className: "ui-3nfvp2 ui-6s0dn4 ui-11twubx",
        children: [oUe(xx, {
          variant: "ring",
          indeterminate: !0,
          size: "sm"
        }), "Connecting..."]
      }) : `Connect ${f}`
    })
  }) : null, t[37] = v, t[38] = f, t[39] = u, t[40] = l, t[41] = y, t[42] = j) : j = t[42];
  let q;
  return t[43] !== A || t[44] !== G || t[45] !== j ? (q = lBi(A, {
    children: [G, j]
  }), t[43] = A, t[44] = G, t[45] = j, t[46] = q) : q = t[46], q;
}
var xou = W({
  "AgentTranscriptConnectScmCard.js"() {
    "use strict";

    I(), Ade(), lyt(), pw(), uAn();
  }
});
import { jsx as Aou } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as Itv } from "./react-runtime/react/esm-compiler-runtime-production.js";
function mFs(e) {
  const t = Itv(25);
  let n, i, r, s, o;
  t[0] !== e ? ({
    collapsed: o,
    className: i,
    style: s,
    children: n,
    ...r
  } = e, t[0] = e, t[1] = n, t[2] = i, t[3] = r, t[4] = s, t[5] = o) : (n = t[1], i = t[2], r = t[3], s = t[4], o = t[5]);
  const a = o === void 0 ? !1 : o;
  let c, l, u;
  if (t[6] !== i || t[7] !== a) {
    l = {
      0: {
        className: "ui-rvj5dj ui-1tu4anv ui-pv8u57 ui-1qn9uv2 ui-4wkmsb ui-g3p6pi ui-ptf4uz"
      },
      1: {
        className: "ui-rvj5dj ui-pv8u57 ui-1qn9uv2 ui-4wkmsb ui-g3p6pi ui-ptf4uz ui-ihq33y"
      }
    }[!!a << 0];
    let v;
    t[11] === Symbol.for("react.memo_cache_sentinel") ? (v = {
      className: "ui-6ikm8r ui-10wlt62 ui-2lwn1j"
    }, t[11] = v) : v = t[11], c = v, u = ri("ui-collapsible-content-view", l.className, i), t[6] = i, t[7] = a, t[8] = c, t[9] = l, t[10] = u;
  } else c = t[8], l = t[9], u = t[10];
  let h;
  t[12] !== l.style || t[13] !== s ? (h = {
    ...l.style,
    ...s
  }, t[12] = l.style, t[13] = s, t[14] = h) : h = t[14];
  const p = a || void 0;
  let g;
  t[15] !== n || t[16] !== c.className || t[17] !== c.style ? (g = Aou("div", {
    className: c.className,
    style: c.style,
    children: n
  }), t[15] = n, t[16] = c.className, t[17] = c.style, t[18] = g) : g = t[18];
  let f;
  return t[19] !== r || t[20] !== u || t[21] !== h || t[22] !== p || t[23] !== g ? (f = Aou("div", {
    className: u,
    style: h,
    "data-collapsed": p,
    ...r,
    children: g
  }), t[19] = r, t[20] = u, t[21] = h, t[22] = p, t[23] = g, t[24] = f) : f = t[24], f;
}
var gFs = W({
  "CollapsibleContent.js"() {
    "use strict";

    I(), Tf();
  }
});
import { jsx as O_e, jsxs as fFs } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as xtv } from "./react-runtime/react/esm-compiler-runtime-production.js";