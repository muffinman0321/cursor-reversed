var Ial,
  xal,
  Nbe,
  lgf,
  _$k = L({
    "environment-jsonc.js"() {
      "use strict";

      E(), Ial = 256, xal = /-?(?:0|[1-9][0-9]*)(?:\.[0-9]+)?(?:[eE][+-]?[0-9]+)?/y, Nbe = class extends Error {
        constructor(t, e) {
          super(t), this.kind = t, this.offset = e;
        }
      }, lgf = class {
        constructor(t) {
          this.text = t, this.position = 0, t.charCodeAt(0) === 65279 && (this.position = 1);
        }
        parseDocument() {
          const t = this.parseValue(0);
          if (this.skipTrivia(), this.position < this.text.length) throw new Nbe("syntax", this.position);
          return t;
        }
        skipTrivia() {
          const t = this.text;
          for (; this.position < t.length;) {
            const e = t[this.position];
            if (e === " " || e === "	" || e === `
` || e === "\r") this.position++;else if (e === "/" && t[this.position + 1] === "/") for (this.position += 2; this.position < t.length && t[this.position] !== `
` && t[this.position] !== "\r";) this.position++;else if (e === "/" && t[this.position + 1] === "*") {
              const n = t.indexOf("*/", this.position + 2);
              if (n === -1) throw new Nbe("syntax", this.position);
              this.position = n + 2;
            } else return;
          }
        }
        parseValue(t) {
          switch (this.skipTrivia(), this.text[this.position]) {
            case "{":
              return this.parseObject(t + 1);
            case "[":
              return this.parseArray(t + 1);
            case '"':
              return this.parseString();
            case "t":
              return this.parseKeyword("true", !0);
            case "f":
              return this.parseKeyword("false", !1);
            case "n":
              return this.parseKeyword("null", null);
            default:
              return this.parseNumber();
          }
        }
        parseObject(t) {
          if (t > Ial) throw new Nbe("too-deep", this.position);
          this.position++;
          const e = {};
          for (;;) {
            if (this.skipTrivia(), this.text[this.position] === "}") return this.position++, e;
            if (this.text[this.position] !== '"') throw new Nbe("syntax", this.position);
            const n = this.parseString();
            if (this.skipTrivia(), this.text[this.position] !== ":") throw new Nbe("syntax", this.position);
            this.position++;
            const i = this.parseValue(t);
            Object.defineProperty(e, n, {
              value: i,
              writable: !0,
              enumerable: !0,
              configurable: !0
            }), this.skipTrivia();
            const r = this.text[this.position];
            if (r === ",") this.position++;else if (r !== "}") throw new Nbe("syntax", this.position);
          }
        }
        parseArray(t) {
          if (t > Ial) throw new Nbe("too-deep", this.position);
          this.position++;
          const e = [];
          for (;;) {
            if (this.skipTrivia(), this.text[this.position] === "]") return this.position++, e;
            e.push(this.parseValue(t)), this.skipTrivia();
            const n = this.text[this.position];
            if (n === ",") this.position++;else if (n !== "]") throw new Nbe("syntax", this.position);
          }
        }
        parseString() {
          const t = this.position;
          let e = t + 1;
          for (; e < this.text.length;) {
            const n = this.text[e];
            if (n === "\\") e += 2;else {
              if (n === '"') break;
              e++;
            }
          }
          if (e >= this.text.length) throw new Nbe("syntax", t);
          this.position = e + 1;
          try {
            return JSON.parse(this.text.slice(t, this.position));
          } catch {
            throw new Nbe("syntax", t);
          }
        }
        parseKeyword(t, e) {
          if (!this.text.startsWith(t, this.position)) throw new Nbe("syntax", this.position);
          return this.position += t.length, e;
        }
        parseNumber() {
          xal.lastIndex = this.position;
          const t = xal.exec(this.text);
          if (t === null) throw new Nbe("syntax", this.position);
          return this.position += t[0].length, Number(t[0]);
        }
      };
    }
  });
function b$k(t) {
  const e = t.build,
    n = typeof e == "object" && e !== null && "dockerfileContents" in e ? e.dockerfileContents : void 0;
  return typeof n == "string" && n.trim().length > 0 ? n : null;
}
function cgf(t) {
  const e = v$k(t);
  return e === void 0 ? null : {
    snapshotId: typeof e.snapshot == "string" ? e.snapshot : null,
    installCommand: typeof e.install == "string" ? e.install : null,
    startCommand: typeof e.start == "string" ? e.start : null,
    dockerfileContents: b$k(e)
  };
}
function y$k(t, e) {
  return !t || !e ? !1 : cgf(e)?.snapshotId === t;
}
function pas({
  environments: t,
  normalizeRepoUrl: e,
  repoUrls: n,
  setupRunSnapshotId: i
}) {
  if (t === void 0 || n.length === 0) return;
  const r = new Set(n.map(o => e(o)).filter(Boolean));
  return t.filter(o => r.has(e(o.repoUrl)) && y$k(i, o.environmentJson)).reduce((o, a) => o === void 0 || ugf(a) >= ugf(o) ? a : o, void 0);
}
function ugf(t) {
  const e = t.updatedAtMs ?? t.createdAtMs ?? 0;
  return typeof e == "bigint" ? Number(e) : e;
}
var S$k = L({
  "env-saved-state.js"() {
    "use strict";

    E(), _$k();
  }
});
function k$k({
  isBlocked: t,
  isDirty: e,
  isSettingUp: n,
  isSaved: i,
  isSaveReady: r,
  needsBuild: s = !1,
  generalizedEnvSetupEnabled: o = !1
}) {
  return t ? {
    label: "Agent blocked",
    shouldShimmer: !1,
    tone: "warning",
    tooltipLabel: "The agent needs your help before setup can continue. Complete or skip the blocking tasks to keep going."
  } : s ? {
    label: "Needs build",
    shouldShimmer: !1,
    tone: "warning",
    tooltipLabel: "These scripts have not been tested in an environment build. Ask the agent to create a new build."
  } : e ? {
    label: "Unsaved",
    shouldShimmer: !1,
    tone: n ? "neutral" : "warning",
    tooltipLabel: "You have unsaved environment changes. Save again to update the snapshot."
  } : i ? {
    label: "Up to date",
    shouldShimmer: !1,
    tone: "success",
    tooltipLabel: o ? "Environment is up to date. If you've made manual changes to the environment, ask the agent to create a new build." : "Snapshot is up to date with the current environment. You can still make changes and save again at any time, including from Terminal or Desktop."
  } : r ? {
    label: "Ready to save",
    shouldShimmer: !1,
    tone: "success",
    tooltipLabel: "Environment is ready to save. You can still make changes before saving."
  } : {
    label: "Setting up",
    shouldShimmer: !0,
    tone: "neutral",
    tooltipLabel: "Agent is setting up the environment. You can still add secrets or update network access. Install scripts will be available after the first snapshot is created."
  };
}
function w$k({
  environmentName: t,
  repositoryLabel: e
}) {
  const n = t?.trim();
  return n && n.length > 0 ? n : e;
}
var C$k = L({
  "env-pane-header.js"() {
    "use strict";

    E();
  }
});
import { jsxs as mie, jsx as t5, Fragment as Aal } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as Ral } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as dgf, useRef as T$k, useId as E$k, useLayoutEffect as I$k } from "./react-runtime/react/esm-index-production.js";
function x$k(t) {
  if (t.length <= Pal) return t;
  const e = t.every(o => o.status === "completed"),
    n = t.findIndex(o => o.status === "in_progress"),
    i = t.findIndex(o => o.status === "pending"),
    r = n !== -1 ? n : i;
  let s = 0;
  return e ? s = t.length - mas : r !== -1 && (s = Math.max(Math.min(t.length - mas, r - 1), 0)), t.slice(s, s + mas);
}
function A$k(t) {
  const e = t.filter(o => o.status !== "cancelled"),
    n = e.filter(o => o.status === "in_progress"),
    i = e.filter(o => o.status === "completed").length,
    r = e.length,
    s = x$k(e);
  return {
    activeTodos: e,
    displayTodos: s,
    inProgressTodo: n.at(-1),
    completedCount: i,
    totalActiveTodos: r,
    allCompleted: r > 0 && i === r,
    remainingTodosCount: e.length - s.length,
    progressPercentage: r === 0 ? 0 : i / r
  };
}
function R$k(t) {
  const e = Ral(9),
    {
      status: n
    } = t,
    i = n !== "in_progress",
    r = i ? ygf : "var(--cursor-text-primary)",
    s = i ? .4 : 1;
  let o;
  e[0] !== r || e[1] !== s ? (o = {
    color: r,
    display: "block",
    flexShrink: 0,
    opacity: s
  }, e[0] = r, e[1] = s, e[2] = o) : o = e[2];
  let a;
  e[3] === Symbol.for("react.memo_cache_sentinel") ? (a = t5("title", {
    children: "Todo status"
  }), e[3] = a) : a = e[3];
  let l;
  e[4] !== n ? (l = n === "in_progress" ? mie(Aal, {
    children: [t5("circle", {
      cx: "6",
      cy: "6",
      fill: "currentColor",
      r: "6"
    }), mie("g", {
      fill: "none",
      stroke: "var(--cursor-bg-editor)",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      strokeWidth: "1",
      children: [t5("path", {
        d: "M4 6H8"
      }), t5("path", {
        d: "M6.2 4.2L8 6L6.2 7.8"
      })]
    })]
  }) : mie(Aal, {
    children: [t5("circle", {
      cx: "6",
      cy: "6",
      fill: "none",
      r: "5.5",
      stroke: "currentColor",
      strokeWidth: "1"
    }), n === "completed" ? t5("path", {
      d: "M3.75 6.25L5.25 7.75L8.25 4.25",
      fill: "none",
      stroke: "currentColor",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      strokeWidth: "1"
    }) : null]
  }), e[4] = n, e[5] = l) : l = e[5];
  let c;
  return e[6] !== o || e[7] !== l ? (c = mie("svg", {
    "aria-hidden": !0,
    height: "12",
    viewBox: "0 0 12 12",
    width: "12",
    style: o,
    children: [a, l]
  }), e[6] = o, e[7] = l, e[8] = c) : c = e[8], c;
}
function P$k(t) {
  const e = Ral(8),
    {
      allCompleted: n,
      remainingCount: i,
      todos: r
    } = t;
  let s;
  e[0] !== r ? (s = r.map(M$k), e[0] = r, e[1] = s) : s = e[1];
  let o;
  e[2] !== n || e[3] !== i ? (o = i > 0 ? mie("div", {
    className: "cursor-ui-78zum5 cursor-ui-1cy8zhl cursor-ui-17d4w8g cursor-ui-1kip9ok cursor-ui-5hsz1j cursor-ui-a3vuyk cursor-ui-10e4vud",
    children: [t5("div", {
      className: "cursor-ui-78zum5 cursor-ui-6s0dn4 cursor-ui-l56j7k cursor-ui-lup9mm cursor-ui-1kky2od cursor-ui-2lah0s cursor-ui-1nbrn3g cursor-ui-ti2d7y cursor-ui-if65rj cursor-ui-o5v014",
      children: "+"
    }), mie("span", {
      ...{
        0: {
          className: "cursor-ui-1iyjqo2 cursor-ui-euugli cursor-ui-1hx0egp cursor-ui-1ed109x cursor-ui-ewv1ur cursor-ui-1d3mw78 cursor-ui-1nbrn3g cursor-ui-j0a0fe"
        },
        1: {
          className: "cursor-ui-1iyjqo2 cursor-ui-euugli cursor-ui-1hx0egp cursor-ui-1ed109x cursor-ui-ewv1ur cursor-ui-1d3mw78 cursor-ui-1nbrn3g cursor-ui-j0a0fe cursor-ui-5lhwog cursor-ui-byyjgo"
        }
      }[!!n << 0],
      children: [i, " more"]
    })]
  }) : null, e[2] = n, e[3] = i, e[4] = o) : o = e[4];
  let a;
  return e[5] !== s || e[6] !== o ? (a = mie("div", {
    className: "cursor-ui-78zum5 cursor-ui-dt5ytf cursor-ui-883omv cursor-ui-1ghz6dp cursor-ui-exx8yu cursor-ui-1xpa7k cursor-ui-wib8y2 cursor-ui-1uhho1l",
    children: [s, o]
  }), e[5] = s, e[6] = o, e[7] = a) : a = e[7], a;
}
function M$k(t) {
  return mie("div", {
    className: "cursor-ui-78zum5 cursor-ui-1cy8zhl cursor-ui-17d4w8g cursor-ui-1kip9ok cursor-ui-5hsz1j cursor-ui-a3vuyk cursor-ui-10e4vud",
    children: [t5("div", {
      className: "cursor-ui-78zum5 cursor-ui-6s0dn4 cursor-ui-l56j7k cursor-ui-lup9mm cursor-ui-1kky2od cursor-ui-2lah0s",
      children: t5(R$k, {
        status: t.status
      })
    }), t5("span", {
      ...{
        0: {
          className: "cursor-ui-1iyjqo2 cursor-ui-euugli cursor-ui-1hx0egp cursor-ui-1ed109x cursor-ui-ewv1ur cursor-ui-1d3mw78 cursor-ui-1nbrn3g cursor-ui-j0a0fe"
        },
        2: {
          className: "cursor-ui-1iyjqo2 cursor-ui-euugli cursor-ui-1hx0egp cursor-ui-1ed109x cursor-ui-ewv1ur cursor-ui-1d3mw78 cursor-ui-j0a0fe cursor-ui-1wd3ewq"
        },
        1: {
          className: "cursor-ui-1iyjqo2 cursor-ui-euugli cursor-ui-1hx0egp cursor-ui-1ed109x cursor-ui-ewv1ur cursor-ui-1d3mw78 cursor-ui-1nbrn3g cursor-ui-j0a0fe cursor-ui-5lhwog cursor-ui-byyjgo"
        },
        3: {
          className: "cursor-ui-1iyjqo2 cursor-ui-euugli cursor-ui-1hx0egp cursor-ui-1ed109x cursor-ui-ewv1ur cursor-ui-1d3mw78 cursor-ui-j0a0fe cursor-ui-1wd3ewq cursor-ui-5lhwog cursor-ui-byyjgo"
        }
      }[(t.status === "in_progress") << 1 | (t.status === "completed") << 0],
      children: t.content
    })]
  }, t.id);
}
function D$k(t) {
  const e = Ral(56),
    {
      executionLabel: n,
      title: i,
      todos: r,
      variant: s,
      checkedOut: o,
      sticky: a,
      redoControl: l,
      actionControl: c
    } = t,
    u = s === void 0 ? "glass" : s,
    d = o === void 0 ? !1 : o,
    h = a === void 0 ? !1 : a,
    [p, f] = $he(!1),
    [g, _] = dgf(!1),
    b = T$k(null),
    y = E$k(),
    [S, k] = dgf(1);
  let w;
  e[0] !== r ? (w = A$k(r), e[0] = r, e[1] = w) : w = e[1];
  const T = w,
    I = Math.max(1, S - bgf),
    A = I + _gf,
    P = T.inProgressTodo === void 0 ? T.completedCount > 0 ? `${T.completedCount} of ${T.totalActiveTodos} To-dos Completed` : `${T.totalActiveTodos} To-dos` : `${T.inProgressTodo.content}, ${T.completedCount + 1} of ${T.totalActiveTodos}`;
  let M, N;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (M = () => {
    const re = b.current;
    if (re === null) return;
    const se = () => k(re.offsetHeight);
    se();
    const oe = re.ownerDocument.defaultView?.ResizeObserver;
    if (oe === void 0) return;
    const le = new oe(se);
    return le.observe(re), () => le.disconnect();
  }, N = [], e[2] = M, e[3] = N) : (M = e[2], N = e[3]), I$k(M, N);
  let O;
  e[4] !== d || e[5] !== u ? (O = Cc(Lbe.header, Lbe.headerVariant(u === "glass"), d && Lbe.headerCheckedOut), e[4] = d, e[5] = u, e[6] = O) : O = e[6];
  let U;
  e[7] !== u ? (U = Cc(Lbe.headerContent, Lbe.headerContentVariant(u === "glass")), e[7] = u, e[8] = U) : U = e[8];
  let j;
  e[9] !== n ? (j = t5("span", {
    className: "cursor-ui-2lah0s cursor-ui-k50ysn cursor-ui-68av9p",
    children: n
  }), e[9] = n, e[10] = j) : j = e[10];
  let $;
  e[11] === Symbol.for("react.memo_cache_sentinel") ? ($ = t5("span", {
    className: "cursor-ui-3nfvp2 cursor-ui-2lah0s",
    "aria-hidden": !0,
    children: t5($t, {
      name: "list-todo",
      size: 16
    })
  }), e[11] = $) : $ = e[11];
  let H;
  e[12] !== i ? (H = t5("span", {
    className: "cursor-ui-euugli cursor-ui-101abm8 cursor-ui-ryxfnj cursor-ui-1nbrn3g cursor-ui-lyipyv cursor-ui-68av9p cursor-ui-uxw1ft",
    children: i
  }), e[12] = i, e[13] = H) : H = e[13];
  let W;
  e[14] !== H || e[15] !== U || e[16] !== j ? (W = mie("div", {
    ...U,
    children: [j, $, H]
  }), e[14] = H, e[15] = U, e[16] = j, e[17] = W) : W = e[17];
  let z;
  e[18] !== c ? (z = c === void 0 ? null : t5("div", {
    className: "cursor-ui-1n2onr6 cursor-ui-78zum5 cursor-ui-2lah0s cursor-ui-6s0dn4 cursor-ui-l56j7k",
    children: c
  }), e[18] = c, e[19] = z) : z = e[19];
  let K;
  e[20] !== W || e[21] !== z || e[22] !== O ? (K = mie("div", {
    ...O,
    ref: b,
    children: [W, z]
  }), e[20] = W, e[21] = z, e[22] = O, e[23] = K) : K = e[23];
  let G;
  e[24] !== S || e[25] !== h || e[26] !== u ? (G = Cc(Lbe.bottom, Lbe.bottomOffset(S), u === "glass" && h && Lbe.pinnedUnderlay), e[24] = S, e[25] = h, e[26] = u, e[27] = G) : G = e[27];
  let Y;
  e[28] !== y || e[29] !== A || e[30] !== p || e[31] !== I || e[32] !== g || e[33] !== P || e[34] !== f || e[35] !== T.activeTodos.length || e[36] !== T.allCompleted || e[37] !== T.completedCount || e[38] !== T.displayTodos || e[39] !== T.inProgressTodo || e[40] !== T.progressPercentage || e[41] !== T.remainingTodosCount || e[42] !== T.totalActiveTodos || e[43] !== u ? (Y = T.activeTodos.length > 0 ? mie("div", {
    ...Cc(Lbe.summaryContainer, Lbe.summaryContainerVariant(u === "glass"), !p && Lbe.summaryCollapsedHeight(A)),
    children: [t5("div", {
      ...Cc(Lbe.emptyLine, Lbe.emptyLineHeight(I))
    }), mie("div", {
      ...{
        0: {
          className: "cursor-ui-b3r6kr cursor-ui-l34oae cursor-ui-rok2fi cursor-ui-1rvut6x cursor-ui-z4gly6"
        },
        1: {
          className: "cursor-ui-b3r6kr cursor-ui-rok2fi cursor-ui-1rvut6x cursor-ui-z4gly6 cursor-ui-1rq5m6k"
        }
      }[!!p << 0],
      children: [mie("button", {
        className: "cursor-ui-jyslct cursor-ui-jbqb8w cursor-ui-972fbf cursor-ui-gfja2r cursor-ui-1qhh985 cursor-ui-yj58a3 cursor-ui-9f619 cursor-ui-1ypdohk cursor-ui-78zum5 cursor-ui-6s0dn4 cursor-ui-17d4w8g cursor-ui-1lkextc cursor-ui-1ghz6dp cursor-ui-1717udv cursor-ui-h8yej3 cursor-ui-19aaqeu cursor-ui-jb2p0i cursor-ui-1b2ts6l cursor-ui-dpxx8g cursor-ui-1hc1fzr cursor-ui-18uuni6 cursor-ui-1a2a7pz cursor-ui-33oy4v cursor-ui-1g40iwv cursor-ui-1e1y6u3",
        "aria-controls": y,
        "aria-expanded": p,
        "aria-label": `Plan progress: ${P}`,
        onClick: re => {
          re.stopPropagation(), f(N$k);
        },
        onMouseEnter: () => _(!0),
        onMouseLeave: () => _(!1),
        type: "button",
        children: [t5("span", {
          className: "cursor-ui-78zum5 cursor-ui-6s0dn4 cursor-ui-l56j7k cursor-ui-1kky2od cursor-ui-2lah0s",
          children: g || p ? t5("span", {
            ...{
              0: {
                className: "cursor-ui-78zum5 cursor-ui-1nbrn3g cursor-ui-ti2d7y cursor-ui-2lah0s cursor-ui-1bndym7 cursor-ui-wcsmn1 cursor-ui-x6bhzk cursor-ui-z4gly6 cursor-ui-xiu2 cursor-ui-w8ag78 cursor-ui-n0cd8s cursor-ui-10e4vud"
              },
              1: {
                className: "cursor-ui-78zum5 cursor-ui-1nbrn3g cursor-ui-ti2d7y cursor-ui-2lah0s cursor-ui-1bndym7 cursor-ui-wcsmn1 cursor-ui-x6bhzk cursor-ui-z4gly6 cursor-ui-xiu2 cursor-ui-w8ag78 cursor-ui-n0cd8s cursor-ui-10e4vud cursor-ui-1iffjtl"
              }
            }[!!p << 0],
            children: t5($t, {
              "aria-hidden": !0,
              name: "chevron-right",
              size: 16
            })
          }) : T.allCompleted ? t5("span", {
            className: "cursor-ui-3nfvp2 cursor-ui-19aaqeu",
            children: t5($t, {
              "aria-hidden": !0,
              name: "check-circle",
              size: 16
            })
          }) : t5(Fhp, {
            radius: 4,
            value: T.progressPercentage
          })
        }), T.inProgressTodo === void 0 ? t5("span", {
          className: "cursor-ui-19aaqeu cursor-ui-68av9p cursor-ui-uxw1ft",
          children: P
        }) : mie(Aal, {
          children: [t5("span", {
            className: "cursor-ui-19aaqeu cursor-ui-1iyjqo2 cursor-ui-s83m0k cursor-ui-euugli cursor-ui-101abm8 cursor-ui-ryxfnj cursor-ui-lyipyv cursor-ui-68av9p cursor-ui-uxw1ft",
            children: T.inProgressTodo.content
          }), mie("span", {
            className: "cursor-ui-4b2ntj cursor-ui-2lah0s cursor-ui-68av9p cursor-ui-uxw1ft",
            children: [T.completedCount + 1, "/", T.totalActiveTodos]
          })]
        })]
      }), p ? t5("div", {
        className: "cursor-ui-b3r6kr cursor-ui-jbqb8w",
        id: y,
        children: t5(P$k, {
          allCompleted: T.allCompleted,
          remainingCount: T.remainingTodosCount,
          todos: T.displayTodos
        })
      }) : null]
    })]
  }) : null, e[28] = y, e[29] = A, e[30] = p, e[31] = I, e[32] = g, e[33] = P, e[34] = f, e[35] = T.activeTodos.length, e[36] = T.allCompleted, e[37] = T.completedCount, e[38] = T.displayTodos, e[39] = T.inProgressTodo, e[40] = T.progressPercentage, e[41] = T.remainingTodosCount, e[42] = T.totalActiveTodos, e[43] = u, e[44] = Y) : Y = e[44];
  let Q;
  e[45] === Symbol.for("react.memo_cache_sentinel") ? (Q = {
    0: {
      className: "cursor-ui-10l6tqk cursor-ui-dsb8wn cursor-ui-u96u03 cursor-ui-3m8u43 cursor-ui-1qx5ct2 cursor-ui-j4g6bo cursor-ui-6scme3 cursor-ui-47corl cursor-ui-1vjfegm cursor-ui-19991ni cursor-ui-13dflua cursor-ui-z4gly6 cursor-ui-1larqbn"
    },
    1: {
      className: "cursor-ui-10l6tqk cursor-ui-dsb8wn cursor-ui-u96u03 cursor-ui-3m8u43 cursor-ui-1qx5ct2 cursor-ui-j4g6bo cursor-ui-6scme3 cursor-ui-47corl cursor-ui-1vjfegm cursor-ui-19991ni cursor-ui-13dflua cursor-ui-z4gly6 cursor-ui-1larqbn cursor-ui-g01cxk"
    }
  }, e[45] = Q) : Q = e[45];
  const X = Q[!h << 0];
  let ee;
  e[46] !== X ? (ee = t5("div", {
    ...X
  }), e[46] = X, e[47] = ee) : ee = e[47];
  let te;
  e[48] !== G || e[49] !== Y || e[50] !== ee ? (te = mie("div", {
    ...G,
    children: [Y, ee]
  }), e[48] = G, e[49] = Y, e[50] = ee, e[51] = te) : te = e[51];
  let ie;
  return e[52] !== l || e[53] !== K || e[54] !== te ? (ie = mie("div", {
    className: "cursor-ui-1n2onr6 cursor-ui-78zum5 cursor-ui-dt5ytf cursor-ui-xhr3t",
    "data-plan-execution-card": "",
    children: [l, K, te]
  }), e[52] = l, e[53] = K, e[54] = te, e[55] = ie) : ie = e[55], ie;
}
function N$k(t) {
  return !t;
}
var hgf,
  pgf,
  mgf,
  fgf,
  ggf,
  vgf,
  _gf,
  bgf,
  Pal,
  mas,
  Uat,
  ygf,
  Lbe,
  L$k = L({
    "PlanExecutionCard.js"() {
      "use strict";

      E(), Rt(), Aol(), H4(), hgf = {
        kg3NbH: "cursor-ui-30g6up",
        kWkggS: "cursor-ui-18gyud7 cursor-ui-1j2k28p",
        $$css: !0
      }, pgf = {
        k8WAf4: "cursor-ui-1giekp1",
        $$css: !0
      }, mgf = {
        keoZOQ: "cursor-ui-1gkbulp",
        kAzted: "cursor-ui-82snj4",
        "--plan-execution-header-height": "cursor-ui-1iset56",
        $$css: !0
      }, fgf = {
        kzqmXN: "cursor-ui-5lhr3w",
        kUOVxO: "cursor-ui-vlecxo",
        kWkggS: "cursor-ui-1fvhpy6 cursor-ui-1j2k28p",
        $$css: !0
      }, ggf = {
        kZKoxP: "cursor-ui-16ye13r",
        $$css: !0
      }, vgf = {
        kZKoxP: "cursor-ui-16ye13r",
        $$css: !0
      }, _gf = 33.3, bgf = 4, Pal = 9, mas = Pal - 1, Uat = "color-mix(in srgb, var(--cursor-stroke-primary) 30%, var(--cursor-stroke-secondary))", ygf = "var(--vscode-foreground, var(--cursor-text-primary))", Lbe = {
        header: {
          kVAEAm: "cursor-ui-1n2onr6",
          kY2c9j: "cursor-ui-htitgo",
          k1xSpc: "cursor-ui-78zum5",
          kGNEyG: "cursor-ui-6s0dn4",
          kjj79g: "cursor-ui-1qughib",
          kOIVth: "cursor-ui-167g77z",
          kAzted: "cursor-ui-21xpn4",
          kIxVMA: "cursor-ui-1cartw4",
          ksF3WI: "cursor-ui-1sarufa",
          kYm2EN: "cursor-ui-1jsxy9",
          kqGeR4: "cursor-ui-1urvxhu",
          kEafiO: "cursor-ui-178xt8z",
          kWqL5O: "cursor-ui-s1s249",
          kt9PQ7: "cursor-ui-so031l",
          kZ1KPB: "cursor-ui-e0pwq",
          kPef9Z: "cursor-ui-13fuv20",
          kSWEuD: "cursor-ui-32b0ac",
          kfdmCh: "cursor-ui-1q0q8m5",
          k4WBpm: "cursor-ui-19ypqd9",
          kLZC3w: "cursor-ui-2kampu cursor-ui-1p4j8si",
          k26BEO: "cursor-ui-hnkhp4 cursor-ui-187alvo",
          kL6WhQ: "cursor-ui-1jfuf7k cursor-ui-1qyl5ef",
          kaZRDh: "cursor-ui-1l09f48 cursor-ui-10aknu6",
          k1ekBW: "cursor-ui-ts7igz",
          kIyJzY: "cursor-ui-1g2r6go",
          kAMwcw: "cursor-ui-z4gly6",
          $$css: !0
        },
        headerVariant: t => [hgf, {
          "--plan-execution-hover-border": (t ? Uat : Ope["--cursor-stroke-primary"]) != null ? "cursor-ui-165ctgr" : t ? Uat : Ope["--cursor-stroke-primary"],
          $$css: !0
        }, {
          "--x-paddingInline": (e => typeof e == "number" ? e + "px" : e ?? void 0)(t ? "calc(var(--conversation-glass-corner-rule, 11px) - 1px)" : "8px"),
          "--x---plan-execution-hover-border": (t ? Uat : Ope["--cursor-stroke-primary"]) != null ? t ? Uat : Ope["--cursor-stroke-primary"] : void 0,
          "--x-1e2mv7m": (t ? "color-mix(in srgb, var(--glass-chat-bubble-background, var(--cursor-bg-input)) 60%, var(--cursor-bg-editor))" : "color-mix(in srgb, var(--cursor-bg-input) 96%, var(--cursor-bg-editor))") ?? void 0
        }],
        headerCheckedOut: {
          kSiTet: "cursor-ui-byyjgo",
          $$css: !0
        },
        headerContent: {
          k1xSpc: "cursor-ui-78zum5",
          k7Eaqz: "cursor-ui-euugli",
          kzQI83: "cursor-ui-1iyjqo2",
          kGNEyG: "cursor-ui-6s0dn4",
          kOIVth: "cursor-ui-17d4w8g",
          kGuDYH: "cursor-ui-nz8xg5",
          kLWn49: "cursor-ui-1s40n5t",
          kMwMTN: "cursor-ui-19aaqeu",
          $$css: !0
        },
        headerContentVariant: t => [pgf, {
          "--x-paddingBlock": (e => typeof e == "number" ? e + "px" : e ?? void 0)(t ? "8px" : "7px")
        }],
        bottom: {
          kVAEAm: "cursor-ui-1n2onr6",
          kY2c9j: "cursor-ui-1vjfegm",
          $$css: !0
        },
        bottomOffset: t => [mgf, {
          "--x-marginTop": (e => typeof e == "number" ? e + "px" : e ?? void 0)(`-${t}px`),
          "--x-minHeight": (e => typeof e == "number" ? e + "px" : e ?? void 0)(`${t}px`),
          "--x---plan-execution-header-height": `${t}px` != null ? `${t}px` : void 0
        }],
        pinnedUnderlay: {
          kkS91: "cursor-ui-1x4fsev",
          k3DiCg: "cursor-ui-twaucc",
          km8f2m: "cursor-ui-kk1bqk",
          kPB484: "cursor-ui-1x5np5k",
          kxmVGU: "cursor-ui-y5mcqj",
          kEoFBp: "cursor-ui-1hmns74",
          kgeoSG: "cursor-ui-1cpjm7i",
          kFcpXp: "cursor-ui-1h5trzc",
          k5Ofw7: "cursor-ui-rnkxd5",
          kgzTxl: "cursor-ui-1epwkjl",
          kDoRe: "cursor-ui-14rd50k",
          kNctxI: "cursor-ui-1qddspw",
          kloYau: "cursor-ui-2q1x1w",
          kUfP38: "cursor-ui-1pg4vwx",
          kDVEDD: "cursor-ui-i4xitw",
          kwXMNM: "cursor-ui-1j6awrg",
          k5JduY: "cursor-ui-1s928wv",
          kv0HGH: "cursor-ui-gmhms5",
          kH8cDV: "cursor-ui-1oqcqab",
          kLxBhq: "cursor-ui-nbmjs6",
          $$css: !0
        },
        summaryContainer: {
          kVAEAm: "cursor-ui-1n2onr6",
          k1xSpc: "cursor-ui-78zum5",
          kXwgrk: "cursor-ui-dt5ytf",
          kOIVth: "cursor-ui-xhr3t",
          kg3NbH: "cursor-ui-dqyycr",
          kB7OPa: "cursor-ui-9f619",
          kzqmXN: "cursor-ui-h8yej3",
          k7Eaqz: "cursor-ui-t7fyls",
          kVQacm: "cursor-ui-b3r6kr",
          kIxVMA: "cursor-ui-1cartw4",
          ksF3WI: "cursor-ui-1sarufa",
          kYm2EN: "cursor-ui-1jsxy9",
          kqGeR4: "cursor-ui-1urvxhu",
          kEafiO: "cursor-ui-178xt8z",
          kWqL5O: "cursor-ui-s1s249",
          kt9PQ7: "cursor-ui-so031l",
          kZ1KPB: "cursor-ui-e0pwq",
          kPef9Z: "cursor-ui-13fuv20",
          kSWEuD: "cursor-ui-32b0ac",
          kfdmCh: "cursor-ui-1q0q8m5",
          k4WBpm: "cursor-ui-19ypqd9",
          kLZC3w: "cursor-ui-2kampu cursor-ui-1p4j8si",
          k26BEO: "cursor-ui-hnkhp4 cursor-ui-187alvo",
          kL6WhQ: "cursor-ui-1jfuf7k cursor-ui-1qyl5ef",
          kaZRDh: "cursor-ui-1l09f48 cursor-ui-10aknu6",
          k1ekBW: "cursor-ui-ts7igz",
          kIyJzY: "cursor-ui-1g2r6go",
          kAMwcw: "cursor-ui-z4gly6",
          $$css: !0
        },
        summaryContainerVariant: t => [fgf, {
          "--plan-execution-hover-border": (t ? Uat : Ope["--cursor-stroke-primary"]) != null ? "cursor-ui-165ctgr" : t ? Uat : Ope["--cursor-stroke-primary"],
          $$css: !0
        }, {
          "--x-width": (e => typeof e == "number" ? e + "px" : e ?? void 0)(t ? "auto" : "100%"),
          "--x-marginInline": (e => typeof e == "number" ? e + "px" : e ?? void 0)(t ? "var(--conversation-glass-corner-rule, 0px)" : 0),
          "--x---plan-execution-hover-border": (t ? Uat : Ope["--cursor-stroke-primary"]) != null ? t ? Uat : Ope["--cursor-stroke-primary"] : void 0,
          "--x-bcbnzo": (t ? "color-mix(in srgb, var(--glass-chat-bubble-background, var(--cursor-bg-input)) 60%, var(--cursor-bg-editor))" : "var(--cursor-bg-input)") ?? void 0,
          "--x-1e2mv7m": (t ? "var(--glass-chat-bubble-background, var(--cursor-bg-input))" : "color-mix(in srgb, var(--cursor-bg-input) 96%, var(--cursor-bg-editor))") ?? void 0
        }],
        summaryCollapsedHeight: t => [ggf, {
          "--x-height": (e => typeof e == "number" ? e + "px" : e ?? void 0)(`${t}px`)
        }],
        emptyLine: {
          kmuXW: "cursor-ui-2lah0s",
          kSiTet: "cursor-ui-g01cxk",
          $$css: !0
        },
        emptyLineHeight: t => [vgf, {
          "--x-height": (e => typeof e == "number" ? e + "px" : e ?? void 0)(`${t}px`)
        }]
      };
    }
  }),
  Sgf,
  kgf,
  wgf,
  Cgf,
  Tgf,
  O$k = L({
    "plan-execution-card-model.js"() {
      "use strict";

      E(), Sgf = ({
        inParallel: t
      }) => t ? "Build Plan in Parallel" : "Build", kgf = ({
        explicitTitle: t,
        resolvedTitle: e
      }) => t?.trim() || e?.trim() || "Plan", wgf = ({
        explicitTitle: t
      }) => (t?.trim() ?? "") === "", Cgf = t => {
        switch (t) {
          case "pending":
          case "in_progress":
          case "completed":
          case "cancelled":
            return t;
          default:
            return "pending";
        }
      }, Tgf = (t, e) => ({
        id: t.id !== void 0 && t.id.length > 0 ? t.id : `todo:${e}`,
        content: t.content ?? "",
        status: Cgf(t.status ?? "")
      });
    }
  });
import { jsxs as QB, jsx as n0, Fragment as F$k } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as lEt } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as Obe, useRef as LPe, useEffect as cze, useCallback as B$k, useContext as U$k, createContext as j$k } from "./react-runtime/react/esm-index-production.js";
function Mal(t) {
  const e = U$k(Dal);
  if (e === null) throw new Error(`${t} must be used within AddPlugin.Root or AddPlugin.Flow`);
  return e;
}
function Egf(t) {
  const e = lEt(18),
    {
      plugin: n,
      interactionActive: i,
      step: r,
      defaultStep: s,
      onStepChange: o,
      onClose: a,
      sharepointConnectEnabled: l,
      children: c
    } = t,
    u = i === void 0 ? !0 : i,
    d = l === void 0 ? !1 : l,
    [h, p] = UW(r, s ?? "scope", o, "AddPlugin.Flow"),
    [f, g] = Obe(void 0),
    [_, b] = Obe(!1);
  let y;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (y = new Map(), e[0] = y) : y = e[0];
  const S = LPe(y);
  let k;
  e[1] === Symbol.for("react.memo_cache_sentinel") ? (k = O => {
    const U = S.current;
    return U.set(O, (U.get(O) ?? 0) + 1), () => {
      const j = U.get(O) ?? 0;
      j <= 1 ? U.delete(O) : U.set(O, j - 1);
    };
  }, e[1] = k) : k = e[1];
  const w = k;
  let T;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (T = O => S.current.has(O), e[2] = T) : T = e[2];
  const I = T;
  let A;
  e[3] !== n ? (A = Dyi(n), e[3] = n, e[4] = A) : A = e[4];
  let P;
  e[5] !== f || e[6] !== _ || e[7] !== u || e[8] !== a || e[9] !== n || e[10] !== p || e[11] !== d || e[12] !== h || e[13] !== A ? (P = {
    plugin: n,
    variablesSchema: A,
    interactionActive: u,
    step: h,
    setStep: p,
    registerStep: w,
    hasStep: I,
    confirmedSaveContext: f,
    setConfirmedSaveContext: g,
    close: a,
    descriptionExpanded: _,
    setDescriptionExpanded: b,
    sharepointConnectEnabled: d
  }, e[5] = f, e[6] = _, e[7] = u, e[8] = a, e[9] = n, e[10] = p, e[11] = d, e[12] = h, e[13] = A, e[14] = P) : P = e[14];
  const M = P;
  let N;
  return e[15] !== c || e[16] !== M ? (N = n0(Dal.Provider, {
    value: M,
    children: c
  }), e[15] = c, e[16] = M, e[17] = N) : N = e[17], N;
}
function $$k(t) {
  const e = lEt(10),
    {
      plugin: n,
      step: i,
      defaultStep: r,
      onStepChange: s,
      onClose: o,
      children: a,
      ref: l
    } = t;
  let c;
  e[0] !== a || e[1] !== l ? (c = n0("div", {
    ref: l,
    "data-component": "add-plugin-flow",
    children: a
  }), e[0] = a, e[1] = l, e[2] = c) : c = e[2];
  let u;
  return e[3] !== r || e[4] !== o || e[5] !== s || e[6] !== n || e[7] !== i || e[8] !== c ? (u = n0(Egf, {
    plugin: n,
    step: i,
    defaultStep: r,
    onStepChange: s,
    onClose: o,
    children: c
  }), e[3] = r, e[4] = o, e[5] = s, e[6] = n, e[7] = i, e[8] = c, e[9] = u) : u = e[9], u;
}
function H$k(t) {
  const e = lEt(26),
    {
      plugin: n,
      open: i,
      defaultOpen: r,
      onOpenChange: s,
      step: o,
      defaultStep: a,
      onStepChange: l,
      portalContainer: c,
      sharepointConnectEnabled: u,
      children: d
    } = t,
    h = u === void 0 ? !1 : u,
    p = LPe(null),
    [f, g] = Obe(r ?? !1),
    _ = i ?? f,
    [b, y] = Obe(0);
  let S;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (S = () => {
    p.current?.close();
  }, e[0] = S) : S = e[0];
  const k = S;
  let w;
  e[1] !== s || e[2] !== i ? (w = ($, H) => {
    s?.($, H), i === void 0 && !H.isCanceled && g($);
  }, e[1] = s, e[2] = i, e[3] = w) : w = e[3];
  const T = w;
  let I;
  e[4] === Symbol.for("react.memo_cache_sentinel") ? (I = $ => {
    $ || y(W$k);
  }, e[4] = I) : I = e[4];
  const A = I;
  let P;
  e[5] === Symbol.for("react.memo_cache_sentinel") ? (P = n0(K_e.Backdrop, {}), e[5] = P) : P = e[5];
  let M;
  e[6] === Symbol.for("react.memo_cache_sentinel") ? (M = n0("div", {
    className: "cursor-ui-10l6tqk cursor-ui-omnu4r cursor-ui-n5hqff",
    children: n0(K_e.Close, {
      render: n0(co, {
        icon: "close",
        variant: "ghost",
        size: "sm",
        "aria-label": "Close"
      })
    })
  }), e[6] = M) : M = e[6];
  let N;
  e[7] !== d ? (N = n0(K_e.Viewport, {
    children: QB(K_e.Popup, {
      "aria-label": "Add Plugins",
      initialFocus: !1,
      stylexStyles: gas.popup,
      children: [M, n0("div", {
        "data-component": "add-plugin-body",
        className: "cursor-ui-yamay9 cursor-ui-yfqnmn cursor-ui-1l90r2v cursor-ui-nm25rq",
        children: d
      })]
    })
  }), e[7] = d, e[8] = N) : N = e[8];
  let O;
  e[9] !== c || e[10] !== N ? (O = QB(K_e.Portal, {
    container: c,
    children: [P, N]
  }), e[9] = c, e[10] = N, e[11] = O) : O = e[11];
  let U;
  e[12] !== a || e[13] !== b || e[14] !== l || e[15] !== n || e[16] !== _ || e[17] !== h || e[18] !== o || e[19] !== O ? (U = n0(Egf, {
    plugin: n,
    interactionActive: _,
    step: o,
    defaultStep: a,
    onStepChange: l,
    onClose: k,
    sharepointConnectEnabled: h,
    children: O
  }, b), e[12] = a, e[13] = b, e[14] = l, e[15] = n, e[16] = _, e[17] = h, e[18] = o, e[19] = O, e[20] = U) : U = e[20];
  let j;
  return e[21] !== r || e[22] !== T || e[23] !== i || e[24] !== U ? (j = n0(K_e.Root, {
    open: i,
    defaultOpen: r,
    onOpenChange: T,
    onOpenChangeComplete: A,
    actionsRef: p,
    children: U
  }), e[21] = r, e[22] = T, e[23] = i, e[24] = U, e[25] = j) : j = e[25], j;
}
function W$k(t) {
  return t + 1;
}
function Igf() {
  const t = lEt(9),
    [e, n] = Obe("idle"),
    [i, r] = Obe(0),
    s = LPe(null);
  let o;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (o = () => {
    s.current !== null && (window.clearInterval(s.current), s.current = null);
  }, t[0] = o) : o = t[0];
  const a = o;
  let l, c;
  t[1] === Symbol.for("react.memo_cache_sentinel") ? (l = () => a, c = [a], t[1] = l, t[2] = c) : (l = t[1], c = t[2]), cze(l, c);
  let u;
  t[3] === Symbol.for("react.memo_cache_sentinel") ? (u = () => {
    a(), n("loading"), r(Mgf), s.current = window.setInterval(() => {
      r(G$k);
    }, Dgf);
  }, t[3] = u) : u = t[3];
  const d = u;
  let h;
  t[4] === Symbol.for("react.memo_cache_sentinel") ? (h = () => {
    a(), n("completing"), r(100);
  }, t[4] = h) : h = t[4];
  const p = h;
  let f;
  t[5] === Symbol.for("react.memo_cache_sentinel") ? (f = () => {
    a(), n("idle"), r(0);
  }, t[5] = f) : f = t[5];
  const g = f;
  let _;
  return t[6] !== e || t[7] !== i ? (_ = {
    phase: e,
    progressPercent: i,
    begin: d,
    complete: p,
    reset: g
  }, t[6] = e, t[7] = i, t[8] = _) : _ = t[8], _;
}
function G$k(t) {
  if (t >= fas) return t;
  const e = fas - t,
    n = Math.max(.7, e * .12);
  return Math.min(fas, t + n);
}