var xn = mn(Se => {
  "use strict";

  var es = Se && Se.__importDefault || function (w) {
    return w && w.__esModule ? w : {
      default: w
    };
  };
  Object.defineProperty(Se, "__esModule", {
    value: !0
  });
  var ts = es(dn());
  function fn(w, C) {
    let R = w.src[C - 1],
      k = w.src[C],
      L = w.src[C + 1];
    if (k !== "$") return {
      can_open: !1,
      can_close: !1
    };
    let N = !1,
      _ = !1;
    return R !== "$" && R !== "\\" && (R === void 0 || pn(R) || !gn(R)) && (N = !0), L !== "$" && (L == null || pn(L) || !gn(L)) && (_ = !0), {
      can_open: N,
      can_close: _
    };
  }
  function pn(w) {
    return /^\s$/u.test(w);
  }
  function gn(w) {
    return /^[\w\d]$/u.test(w);
  }
  function bn(w, C) {
    let R = w.src[C - 1],
      k = w.src[C],
      L = w.src[C + 1],
      N = w.src[C + 2];
    return k === "$" && R !== "$" && R !== "\\" && L === "$" && N !== "$" ? {
      can_open: !0,
      can_close: !0
    } : {
      can_open: !1,
      can_close: !1
    };
  }
  function rs(w, C) {
    if (w.src[w.pos] !== "$") return !1;
    let R = w.tokens.at(-1);
    if (R?.type === "html_inline" && /^<\w+.+[^/]>$/.test(R.content)) return !1;
    let k = fn(w, w.pos);
    if (!k.can_open) return C || (w.pending += "$"), w.pos += 1, !0;
    let L = w.pos + 1,
      N = L,
      _;
    for (; (N = w.src.indexOf("$", N)) !== -1;) {
      for (_ = N - 1; w.src[_] === "\\";) _ -= 1;
      if ((N - _) % 2 == 1) break;
      N += 1;
    }
    if (N === -1) return C || (w.pending += "$"), w.pos = L, !0;
    if (N - L === 0) return C || (w.pending += "$$"), w.pos = L + 1, !0;
    if (k = fn(w, N), !k.can_close) return C || (w.pending += "$"), w.pos = L, !0;
    if (!C) {
      let K = w.push("math_inline", "math", 0);
      K.markup = "$", K.content = w.src.slice(L, N);
    }
    return w.pos = N + 1, !0;
  }
  function ns(w, C, R, k) {
    let L = !1,
      N = w.bMarks[C] + w.tShift[C],
      _ = w.eMarks[C];
    if (N + 2 > _ || w.src.slice(N, N + 2) !== "$$") return !1;
    N += 2;
    let K = w.src.slice(N, _),
      G = [...K.matchAll(/\$\$/g)];
    if (G.length === 1 && G[0].index === K.length - 2) K = K.trim().slice(0, -2), L = !0;else if (G.length > 1) return !1;
    if (k) return !0;
    let j, J, t0;
    for (J = C; !L && (J++, !(J >= R || (N = w.bMarks[J] + w.tShift[J], _ = w.eMarks[J], N < _ && w.tShift[J] < w.blkIndent)));) w.src.slice(N, _).trim().slice(-2) === "$$" ? (t0 = w.src.slice(0, _).lastIndexOf("$$"), j = w.src.slice(N, t0), L = !0) : w.src.slice(N, _).trim().includes("$$") && (t0 = w.src.slice(0, _).trim().indexOf("$$"), j = w.src.slice(N, t0), L = !0);
    w.line = J + 1;
    let y0 = w.push("math_block", "math", 0);
    return y0.block = !0, y0.content = (K && K.trim() ? K + `
` : "") + w.getLines(C + 1, J, w.tShift[C], !0) + (j && j.trim() ? j : ""), y0.map = [C, w.line], y0.markup = "$$", !0;
  }
  function ss(w, C, R, k) {
    let L = w.bMarks[C] + w.tShift[C],
      N = w.eMarks[C];
    if (!w.src.slice(L, N).match(/^\s*\\begin\s*\{([^{}]+)\}/)) return !1;
    if (C > 0) {
      let Y = w.bMarks[C - 1] + w.tShift[C - 1],
        l0 = w.eMarks[C - 1],
        r0 = w.src.slice(Y, l0);
      if (!/^\s*$/.test(r0)) return !1;
    }
    if (k) return !0;
    let G = [],
      j = C,
      J,
      t0 = !1;
    e: for (; !t0 && !(j >= R); j++) {
      let Y = w.bMarks[j] + w.tShift[j],
        l0 = w.eMarks[j];
      if (Y < l0 && w.tShift[j] < w.blkIndent) break;
      let r0 = w.src.slice(Y, l0);
      for (let d0 of r0.matchAll(/(\\begin|\\end)\s*\{([^{}]+)\}/g)) if (d0[1] === "\\begin") G.push(d0[2].trim());else if (d0[1] === "\\end" && (G.pop(), !G.length)) {
        J = w.src.slice(Y, l0), t0 = !0;
        break e;
      }
    }
    w.line = j + 1;
    let y0 = w.push("math_block", "math", 0);
    return y0.block = !0, y0.content = (w.getLines(C, j, w.tShift[C], !0) + (J ?? "")).trim(), y0.map = [C, w.line], y0.markup = "$$", !0;
  }
  function ls(w, C) {
    var R, k, L, N, _;
    if (w.src.slice(w.pos, w.pos + 2) !== "$$") return !1;
    if (N = bn(w, w.pos), !N.can_open) return C || (w.pending += "$$"), w.pos += 2, !0;
    for (R = w.pos + 2, k = R; (k = w.src.indexOf("$$", k)) !== -1;) {
      for (_ = k - 1; w.src[_] === "\\";) _ -= 1;
      if ((k - _) % 2 == 1) break;
      k += 2;
    }
    return k === -1 ? (C || (w.pending += "$$"), w.pos = R, !0) : k - R === 0 ? (C || (w.pending += "$$$$"), w.pos = R + 2, !0) : (N = bn(w, k), N.can_close ? (C || (L = w.push("math_block", "math", 0), L.block = !0, L.markup = "$$", L.content = w.src.slice(R, k)), w.pos = k + 2, !0) : (C || (w.pending += "$$"), w.pos = R, !0));
  }
  function is(w, C) {
    let R = w.src.slice(w.pos);
    if (!/^\n\\begin/.test(R)) return !1;
    if (w.pos += 1, C) return !0;
    let k = R.split(/\n/g).slice(1),
      L,
      N = [];
    e: for (var _ = 0; _ < k.length; ++_) {
      let j = k[_];
      for (let J of j.matchAll(/(\\begin|\\end)\s*\{([^{}]+)\}/g)) if (J[1] === "\\begin") N.push(J[2].trim());else if (J[1] === "\\end" && (N.pop(), !N.length)) {
        L = _;
        break e;
      }
    }
    if (typeof L > "u") return !1;
    let K = k.slice(0, L + 1).reduce((j, J) => j + J.length, 0) + L + 1,
      G = w.push("math_inline_bare_block", "math", 0);
    return G.block = !0, G.markup = "$$", G.content = R.slice(1, K), w.pos = w.pos + K, !0;
  }
  function yn(w, C, R, k) {
    let L = w.tokens;
    for (let N = L.length - 1; N >= 0; N--) {
      let _ = L[N],
        K = [];
      if (_.type !== "html_block") continue;
      let G = _.content;
      for (let j of G.matchAll(k)) {
        if (!j.groups) continue;
        let J = j.groups.html_before_math,
          t0 = j.groups.math,
          y0 = j.groups.html_after_math;
        J && K.push({
          ..._,
          type: "html_block",
          map: null,
          content: J
        }), t0 && K.push({
          ..._,
          type: C,
          map: null,
          content: t0,
          markup: R,
          block: !0,
          tag: "math"
        }), y0 && K.push({
          ..._,
          type: "html_block",
          map: null,
          content: y0
        });
      }
      K.length > 0 && L.splice(N, 1, ...K);
    }
    return !0;
  }
  function Qe(w) {
    return w.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#039;");
  }
  function os(w, C) {
    let R = C?.katex ?? ts.default,
      k = C?.enableBareBlocks,
      L = C?.enableMathBlockInHtml,
      N = C?.enableMathInlineInHtml,
      _ = C?.enableFencedBlocks;
    w.inline.ruler.after("escape", "math_inline", rs), w.inline.ruler.after("escape", "math_inline_block", ls), k && w.inline.ruler.before("text", "math_inline_bare_block", is), w.block.ruler.after("blockquote", "math_block", (Y, l0, r0, d0) => k && ss(Y, l0, r0, d0) ? !0 : ns(Y, l0, r0, d0), {
      alt: ["paragraph", "reference", "blockquote", "list"]
    });
    let K = /(?<html_before_math>[\s\S]*?)\$\$(?<math>[\s\S]+?)\$\$(?<html_after_math>(?:(?!\$\$[\s\S]+?\$\$)[\s\S])*)/gm,
      G = /(?<html_before_math>[\s\S]*?)\$(?<math>.*?)\$(?<html_after_math>(?:(?!\$.*?\$)[\s\S])*)/gm;
    L && w.core.ruler.push("math_block_in_html_block", Y => yn(Y, "math_block", "$$", K)), N && w.core.ruler.push("math_inline_in_html_block", Y => yn(Y, "math_inline", "$", G));
    let j = Y => {
        let l0 = /\\begin\{(align|equation|gather|cd|alignat)\}/ig.test(Y);
        try {
          return R.renderToString(Y, {
            ...C,
            displayMode: l0
          });
        } catch (r0) {
          return C?.throwOnError && console.log(r0), `<span class="katex-error" title="${Qe(Y)}">${Qe(r0 + "")}</span>`;
        }
      },
      J = (Y, l0) => {
        let r0 = Y[l0].content,
          ee = r0.length > 2 && r0[0] === "`" && r0[r0.length - 1] === "`" ? r0.slice(1, -1) : r0;
        return j(ee);
      },
      t0 = Y => {
        try {
          return `<p class="katex-block">${R.renderToString(Y, {
            ...C,
            displayMode: !0
          })}</p>`;
        } catch (l0) {
          return C?.throwOnError && console.log(l0), `<p class="katex-block katex-error" title="${Qe(Y)}">${Qe(l0 + "")}</p>`;
        }
      },
      y0 = (Y, l0) => t0(Y[l0].content) + `
`;
    if (w.renderer.rules.math_inline = J, w.renderer.rules.math_inline_block = y0, w.renderer.rules.math_inline_bare_block = y0, w.renderer.rules.math_block = y0, _) {
      let Y = "math",
        l0 = w.renderer.rules.fence;
      w.renderer.rules.fence = function (r0, d0, ee, ne, j0) {
        let C0 = r0[d0];
        return C0.info.trim().toLowerCase() === Y && _ ? t0(C0.content) + `
` : l0?.call(this, r0, d0, ee, ne, j0) || "";
      };
    }
  }
  Se.default = os;
});
var wn = import.meta.url.replace(/katex.js$/, "katex.min.css");
async function ks(w) {
  let C = await w.getRenderer("vscode.markdown-it-renderer");
  if (!C) throw new Error("Could not load 'vscode.markdown-it-renderer'");
  let R = document.createElement("link");
  R.rel = "stylesheet", R.classList.add("markdown-style"), R.href = wn;
  let k = document.createElement("link");
  k.rel = "stylesheet", k.href = wn, document.head.appendChild(k);
  let L = document.createElement("style");
  L.textContent = `
		.katex-error {
			color: var(--vscode-editorError-foreground);
		}
		.katex-block {
			counter-reset: katexEqnNo mmlEqnNo;
		}
	`;
  let N = document.createElement("template");
  N.classList.add("markdown-style"), N.content.appendChild(L), N.content.appendChild(R), document.head.appendChild(N);
  let _ = xn().default,
    K = {};
  C.extendMarkdownIt(G => G.use(_, {
    globalGroup: !0,
    enableBareBlocks: !0,
    enableFencedBlocks: !0,
    macros: K
  }));
}
export { ks as activate };