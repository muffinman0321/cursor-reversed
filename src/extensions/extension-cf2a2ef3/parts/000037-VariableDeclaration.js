var vn = fn(Me => {
  "use strict";

  var us = Me && Me.__importDefault || function (x) {
    return x && x.__esModule ? x : {
      default: x
    };
  };
  Object.defineProperty(Me, "__esModule", {
    value: !0
  });
  var hs = us(gn());
  function bn(x, T) {
    let N = x.src[T - 1],
      k = x.src[T],
      O = x.src[T + 1];
    if (k !== "$") return {
      can_open: !1,
      can_close: !1
    };
    let E = !1,
      F = !1;
    return N !== "$" && N !== "\\" && (N === void 0 || yn(N) || !xn(N)) && (E = !0), O !== "$" && (O == null || yn(O) || !xn(O)) && (F = !0), {
      can_open: E,
      can_close: F
    };
  }
  function yn(x) {
    return /^\s$/u.test(x);
  }
  function xn(x) {
    return /^[\w\d]$/u.test(x);
  }
  function wn(x, T) {
    let N = x.src[T - 1],
      k = x.src[T],
      O = x.src[T + 1],
      E = x.src[T + 2];
    return k === "$" && N !== "$" && N !== "\\" && O === "$" && E !== "$" ? {
      can_open: !0,
      can_close: !0
    } : {
      can_open: !1,
      can_close: !1
    };
  }
  function ms(x, T) {
    if (x.src[x.pos] !== "$") return !1;
    let N = x.tokens.at(-1);
    if (N?.type === "html_inline" && /^<\w+.+[^/]>$/.test(N.content)) return !1;
    let k = bn(x, x.pos);
    if (!k.can_open) return T || (x.pending += "$"), x.pos += 1, !0;
    let O = x.pos + 1,
      E = O,
      F;
    for (; (E = x.src.indexOf("$", E)) !== -1;) {
      for (F = E - 1; x.src[F] === "\\";) F -= 1;
      if ((E - F) % 2 == 1) break;
      E += 1;
    }
    if (E === -1) return T || (x.pending += "$"), x.pos = O, !0;
    if (E - O === 0) return T || (x.pending += "$$"), x.pos = O + 1, !0;
    if (k = bn(x, E), !k.can_close) return T || (x.pending += "$"), x.pos = O, !0;
    if (!T) {
      let Q = x.push("math_inline", "math", 0);
      Q.markup = "$", Q.content = x.src.slice(O, E);
    }
    return x.pos = E + 1, !0;
  }
  function ds(x, T, N, k) {
    let O = !1,
      E = x.bMarks[T] + x.tShift[T],
      F = x.eMarks[T];
    if (E + 2 > F || x.src.slice(E, E + 2) !== "$$") return !1;
    E += 2;
    let Q = x.src.slice(E, F),
      $ = [...Q.matchAll(/\$\$/g)];
    if ($.length === 1 && $[0].index === Q.length - 2) Q = Q.trim().slice(0, -2), O = !0;else if ($.length > 1) return !1;
    if (k) return !0;
    let j, K, t0;
    for (K = T; !O && (K++, !(K >= N || (E = x.bMarks[K] + x.tShift[K], F = x.eMarks[K], E < F && x.tShift[K] < x.blkIndent)));) x.src.slice(E, F).trim().slice(-2) === "$$" ? (t0 = x.src.slice(0, F).lastIndexOf("$$"), j = x.src.slice(E, t0), O = !0) : x.src.slice(E, F).trim().includes("$$") && (t0 = x.src.slice(0, F).trim().indexOf("$$"), j = x.src.slice(E, t0), O = !0);
    x.line = K + 1;
    let y0 = x.push("math_block", "math", 0);
    return y0.block = !0, y0.content = (Q && Q.trim() ? Q + `
` : "") + x.getLines(T + 1, K, x.tShift[T], !0) + (j && j.trim() ? j : ""), y0.map = [T, x.line], y0.markup = "$$", !0;
  }
  function fs(x, T, N, k) {
    let O = x.bMarks[T] + x.tShift[T],
      E = x.eMarks[T];
    if (!x.src.slice(O, E).match(/^\s*\\begin\s*\{([^{}]+)\}/)) return !1;
    if (T > 0) {
      let Y = x.bMarks[T - 1] + x.tShift[T - 1],
        l0 = x.eMarks[T - 1],
        r0 = x.src.slice(Y, l0);
      if (!/^\s*$/.test(r0)) return !1;
    }
    if (k) return !0;
    let $ = [],
      j = T,
      K,
      t0 = !1;
    e: for (; !t0 && !(j >= N); j++) {
      let Y = x.bMarks[j] + x.tShift[j],
        l0 = x.eMarks[j];
      if (Y < l0 && x.tShift[j] < x.blkIndent) break;
      let r0 = x.src.slice(Y, l0);
      for (let d0 of r0.matchAll(/(\\begin|\\end)\s*\{([^{}]+)\}/g)) if (d0[1] === "\\begin") $.push(d0[2].trim());else if (d0[1] === "\\end" && ($.pop(), !$.length)) {
        K = x.src.slice(Y, l0), t0 = !0;
        break e;
      }
    }
    x.line = j + 1;
    let y0 = x.push("math_block", "math", 0);
    return y0.block = !0, y0.content = (x.getLines(T, j, x.tShift[T], !0) + (K ?? "")).trim(), y0.map = [T, x.line], y0.markup = "$$", !0;
  }
  function ps(x, T) {
    var N, k, O, E, F;
    if (x.src.slice(x.pos, x.pos + 2) !== "$$") return !1;
    if (E = wn(x, x.pos), !E.can_open) return T || (x.pending += "$$"), x.pos += 2, !0;
    for (N = x.pos + 2, k = N; (k = x.src.indexOf("$$", k)) !== -1;) {
      for (F = k - 1; x.src[F] === "\\";) F -= 1;
      if ((k - F) % 2 == 1) break;
      k += 2;
    }
    return k === -1 ? (T || (x.pending += "$$"), x.pos = N, !0) : k - N === 0 ? (T || (x.pending += "$$$$"), x.pos = N + 2, !0) : (E = wn(x, k), E.can_close ? (T || (O = x.push("math_block", "math", 0), O.block = !0, O.markup = "$$", O.content = x.src.slice(N, k)), x.pos = k + 2, !0) : (T || (x.pending += "$$"), x.pos = N, !0));
  }
  function gs(x, T) {
    let N = x.src.slice(x.pos);
    if (!/^\n\\begin/.test(N)) return !1;
    if (x.pos += 1, T) return !0;
    let k = N.split(/\n/g).slice(1),
      O,
      E = [];
    e: for (var F = 0; F < k.length; ++F) {
      let j = k[F];
      for (let K of j.matchAll(/(\\begin|\\end)\s*\{([^{}]+)\}/g)) if (K[1] === "\\begin") E.push(K[2].trim());else if (K[1] === "\\end" && (E.pop(), !E.length)) {
        O = F;
        break e;
      }
    }
    if (typeof O > "u") return !1;
    let Q = k.slice(0, O + 1).reduce((j, K) => j + K.length, 0) + O + 1,
      $ = x.push("math_inline_bare_block", "math", 0);
    return $.block = !0, $.markup = "$$", $.content = N.slice(1, Q), x.pos = x.pos + Q, !0;
  }
  function kn(x, T, N, k) {
    let O = x.tokens;
    for (let E = O.length - 1; E >= 0; E--) {
      let F = O[E],
        Q = [];
      if (F.type !== "html_block") continue;
      let $ = F.content;
      for (let j of $.matchAll(k)) {
        if (!j.groups) continue;
        let K = j.groups.html_before_math,
          t0 = j.groups.math,
          y0 = j.groups.html_after_math;
        K && Q.push({
          ...F,
          type: "html_block",
          map: null,
          content: K
        }), t0 && Q.push({
          ...F,
          type: T,
          map: null,
          content: t0,
          markup: N,
          block: !0,
          tag: "math"
        }), y0 && Q.push({
          ...F,
          type: "html_block",
          map: null,
          content: y0
        });
      }
      Q.length > 0 && O.splice(E, 1, ...Q);
    }
    return !0;
  }
  function tt(x) {
    return x.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#039;");
  }
  function bs(x, T) {
    let N = T?.katex ?? hs.default,
      k = T?.enableBareBlocks,
      O = T?.enableMathBlockInHtml,
      E = T?.enableMathInlineInHtml,
      F = T?.enableFencedBlocks;
    x.inline.ruler.after("escape", "math_inline", ms), x.inline.ruler.after("escape", "math_inline_block", ps), k && x.inline.ruler.before("text", "math_inline_bare_block", gs), x.block.ruler.after("blockquote", "math_block", (Y, l0, r0, d0) => k && fs(Y, l0, r0, d0) ? !0 : ds(Y, l0, r0, d0), {
      alt: ["paragraph", "reference", "blockquote", "list"]
    });
    let Q = /(?<html_before_math>[\s\S]*?)\$\$(?<math>[\s\S]+?)\$\$(?<html_after_math>(?:(?!\$\$[\s\S]+?\$\$)[\s\S])*)/gm,
      $ = /(?<html_before_math>[\s\S]*?)\$(?<math>.*?)\$(?<html_after_math>(?:(?!\$.*?\$)[\s\S])*)/gm;
    O && x.core.ruler.push("math_block_in_html_block", Y => kn(Y, "math_block", "$$", Q)), E && x.core.ruler.push("math_inline_in_html_block", Y => kn(Y, "math_inline", "$", $));
    let j = Y => {
        let l0 = /\\begin\{(align|equation|gather|cd|alignat)\}/ig.test(Y);
        try {
          return N.renderToString(Y, {
            ...T,
            displayMode: l0
          });
        } catch (r0) {
          return T?.throwOnError && console.log(r0), `<span class="katex-error" title="${tt(Y)}">${tt(r0 + "")}</span>`;
        }
      },
      K = (Y, l0) => {
        let r0 = Y[l0].content,
          ee = r0.length > 2 && r0[0] === "`" && r0[r0.length - 1] === "`" ? r0.slice(1, -1) : r0;
        return j(ee);
      },
      t0 = Y => {
        try {
          return `<p class="katex-block">${N.renderToString(Y, {
            ...T,
            displayMode: !0
          })}</p>`;
        } catch (l0) {
          return T?.throwOnError && console.log(l0), `<p class="katex-block katex-error" title="${tt(Y)}">${tt(l0 + "")}</p>`;
        }
      },
      y0 = (Y, l0) => t0(Y[l0].content) + `
`;
    if (x.renderer.rules.math_inline = K, x.renderer.rules.math_inline_block = y0, x.renderer.rules.math_inline_bare_block = y0, x.renderer.rules.math_block = y0, F) {
      let Y = "math",
        l0 = x.renderer.rules.fence;
      x.renderer.rules.fence = function (r0, d0, ee, ne, j0) {
        let C0 = r0[d0];
        return C0.info.trim().toLowerCase() === Y && F ? t0(C0.content) + `
` : l0?.call(this, r0, d0, ee, ne, j0) || "";
      };
    }
  }
  Me.default = bs;
});
var ws = {};
os(ws, {
  activate: () => xs
});
module.exports = cs(ws);
var pe = as(require("vscode")),
  ys = "markdown.math";
function xs(x) {
  function T() {
    return pe.workspace.getConfiguration("markdown").get("math.enabled", !0);
  }
  function N() {
    return pe.workspace.getConfiguration("markdown").get("math.macros", {});
  }
  return pe.workspace.onDidChangeConfiguration(k => {
    k.affectsConfiguration(ys) && pe.commands.executeCommand("markdown.api.reloadPlugins");
  }, void 0, x.subscriptions), {
    extendMarkdownIt(k) {
      if (T()) {
        let O = vn().default,
          E = N(),
          F = {
            enableFencedBlocks: !0,
            globalGroup: !0,
            macros: {
              ...E
            }
          };
        return k.core.ruler.push("reset-katex-macros", () => {
          F.macros = {
            ...E
          };
        }), k.use(O, F);
      }
      return k;
    }
  };
}
0 && (module.exports = {
  activate
});