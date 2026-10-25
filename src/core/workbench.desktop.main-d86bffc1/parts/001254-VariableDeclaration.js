var DSu,
  w$t,
  TUe,
  EUe,
  PSu,
  x6i,
  b4s,
  $Je,
  y4s,
  A6i,
  R6i,
  rEv,
  sEv,
  C$t = W({
    "index.js"() {
      I(), QTv(), N6e(), fk(), DSu = 500, w$t = class zan {
        constructor(t, n) {
          this.items = t, this.eventCount = n;
        }
        popEvent(t, n) {
          if (this.eventCount == 0) return null;
          let i = this.items.length;
          for (;; i--) if (this.items.get(i - 1).selection) {
            --i;
            break;
          }
          let r, s;
          n && (r = this.remapping(i, this.items.length), s = r.maps.length);
          let o = t.tr,
            a,
            c,
            l = [],
            u = [];
          return this.items.forEach((h, p) => {
            if (!h.step) {
              r || (r = this.remapping(i, p + 1), s = r.maps.length), s--, u.push(h);
              return;
            }
            if (r) {
              u.push(new TUe(h.map));
              let g = h.step.map(r.slice(s)),
                f;
              g && o.maybeStep(g).doc && (f = o.mapping.maps[o.mapping.maps.length - 1], l.push(new TUe(f, void 0, void 0, l.length + u.length))), s--, f && r.appendMap(f, s);
            } else o.maybeStep(h.step);
            if (h.selection) return a = r ? h.selection.map(r.slice(s)) : h.selection, c = new zan(this.items.slice(0, i).append(u.reverse().concat(l)), this.eventCount - 1), !1;
          }, this.items.length, 0), {
            remaining: c,
            transform: o,
            selection: a
          };
        }
        addTransform(t, n, i, r) {
          let s = [],
            o = this.eventCount,
            a = this.items,
            c = !r && a.length ? a.get(a.length - 1) : null;
          for (let u = 0; u < t.steps.length; u++) {
            let h = t.steps[u].invert(t.docs[u]),
              p = new TUe(t.mapping.maps[u], h, n),
              g;
            (g = c && c.merge(p)) && (p = g, u ? s.pop() : a = a.slice(0, a.length - 1)), s.push(p), n && (o++, n = void 0), r || (c = p);
          }
          let l = o - i.depth;
          return l > PSu && (a = JTv(a, l), o -= l), new zan(a.append(s), o);
        }
        remapping(t, n) {
          let i = new Zfs();
          return this.items.forEach((r, s) => {
            let o = r.mirrorOffset != null && s - r.mirrorOffset >= t ? i.maps.length - r.mirrorOffset : void 0;
            i.appendMap(r.map, o);
          }, t, n), i;
        }
        addMaps(t) {
          return this.eventCount == 0 ? this : new zan(this.items.append(t.map(n => new TUe(n))), this.eventCount);
        }
        rebased(t, n) {
          if (!this.eventCount) return this;
          let i = [],
            r = Math.max(0, this.items.length - n),
            s = t.mapping,
            o = t.steps.length,
            a = this.eventCount;
          this.items.forEach(p => {
            p.selection && a--;
          }, r);
          let c = n;
          this.items.forEach(p => {
            let g = s.getMirror(--c);
            if (g == null) return;
            o = Math.min(o, g);
            let f = s.maps[g];
            if (p.step) {
              let v = t.steps[g].invert(t.docs[g]),
                b = p.selection && p.selection.map(s.slice(c + 1, g));
              b && a++, i.push(new TUe(f, v, b));
            } else i.push(new TUe(f));
          }, r);
          let l = [];
          for (let p = n; p < o; p++) l.push(new TUe(s.maps[p]));
          let u = this.items.slice(0, r).append(l).append(i),
            h = new zan(u, a);
          return h.emptyItemCount() > DSu && (h = h.compress(this.items.length - i.length)), h;
        }
        emptyItemCount() {
          let t = 0;
          return this.items.forEach(n => {
            n.step || t++;
          }), t;
        }
        compress(t = this.items.length) {
          let n = this.remapping(0, t),
            i = n.maps.length,
            r = [],
            s = 0;
          return this.items.forEach((o, a) => {
            if (a >= t) r.push(o), o.selection && s++;else if (o.step) {
              let c = o.step.map(n.slice(i)),
                l = c && c.getMap();
              if (i--, l && n.appendMap(l, i), c) {
                let u = o.selection && o.selection.map(n.slice(i));
                u && s++;
                let h = new TUe(l.invert(), c, u),
                  p,
                  g = r.length - 1;
                (p = r.length && r[g].merge(h)) ? r[g] = p : r.push(h);
              }
            } else o.map && i--;
          }, this.items.length, 0), new zan(V$.from(r.reverse()), s);
        }
      }, w$t.empty = new w$t(V$.empty, 0), TUe = class wXm {
        constructor(t, n, i, r) {
          this.map = t, this.step = n, this.selection = i, this.mirrorOffset = r;
        }
        merge(t) {
          if (this.step && t.step && !t.selection) {
            let n = t.step.merge(this.step);
            if (n) return new wXm(n.getMap().invert(), n, this.selection);
          }
        }
      }, EUe = class {
        constructor(e, t, n, i, r) {
          this.done = e, this.undone = t, this.prevRanges = n, this.prevTime = i, this.prevComposition = r;
        }
      }, PSu = 20, x6i = !1, b4s = null, $Je = new Xy("history"), y4s = new Xy("closeHistory"), A6i = I6i(!1, !0), R6i = I6i(!0, !0), rEv = I6i(!1, !1), sEv = I6i(!0, !1);
    }
  }),
  HJe = W({
    "index.js"() {
      I();
    }
  });
function oEv(e, t) {
  const n = e.nodes.paragraph;
  if (!n) return null;
  const i = [];
  for (const r of t.split(`
`)) {
    const s = r.length === 0 ? n.createAndFill() : n.createAndFill(null, e.text(r));
    if (!s) return null;
    i.push(s);
  }
  return i;
}
function aEv(e, t, n) {
  const i = n.replace(/\r\n/g, `
`);
  if (i.length !== 0) {
    if (i.includes(`
`)) {
      const r = oEv(t, i);
      if (r) {
        e.replaceSelection(new gm(jd.fromArray(r), 1, 1)).scrollIntoView();
        return;
      }
    }
    e.insertText(i).scrollIntoView();
  }
}
function cEv(e, t) {
  if (t.length === 0) return !1;
  const n = e.state.tr;
  return aEv(n, e.state.schema, t), e.dispatch(n.setMeta("uiEvent", "paste")), !0;
}
var lEv = W({
  "insertPlainTextIntoEditor.js"() {
    "use strict";

    I(), HJe(), KCn(), Kve();
  }
});
import { jsxs as uEv, jsx as PRn } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as LSu } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as dEv, useEffect as hEv, useId as pEv, cloneElement as mEv } from "./react-runtime/react/esm-index-production.js";
function gEv(e) {
  const t = e.trim();
  return t ? /^[a-z0-9_\s-]+$/.test(t) ? t.split(/[\s_-]+/).filter(Boolean).map(n => OSu[n] ?? n.charAt(0).toUpperCase() + n.slice(1)).join(" ") : t : "";
}
function fEv(e) {
  if (!rsv(e.type)) return null;
  const t = e.description?.trim().replace(/^#+\s*/, "") ?? "",
    n = e.path?.trim(),
    i = e.authorshipLabel?.trim(),
    r = Pn(qY.root, NSu.root),
    s = {
      className: "ui-1wd3ewq"
    },
    o = {
      className: "ui-4b2ntj ui-1yn0g08"
    },
    a = {
      className: "ui-19aaqeu"
    };
  return uEv("span", {
    className: r.className,
    style: r.style,
    children: [PRn("span", {
      className: ri("ui-slash-menu__structured-tooltip-title", s.className),
      style: s.style,
      children: gEv(e.title)
    }), n ? PRn("span", {
      className: ri("ui-slash-menu__structured-tooltip-path", o.className),
      style: o.style,
      children: n
    }) : null, i ? PRn("span", {
      className: ri("ui-slash-menu__structured-tooltip-author", o.className),
      style: o.style,
      children: `Created by ${i}`
    }) : null, t.length > 0 ? PRn("span", {
      className: ri("ui-slash-menu__structured-tooltip-description", a.className),
      style: a.style,
      children: t
    }) : null]
  });
}
function vEv(e) {
  switch (e) {
    case "Shift":
    case "Control":
    case "Alt":
    case "Meta":
    case "CapsLock":
    case "NumLock":
    case "ScrollLock":
    case "Fn":
    case "FnLock":
    case "Hyper":
    case "Super":
    case "OS":
      return !0;
    default:
      return !1;
  }
}
function S4s(e) {
  return e instanceof Element ? e.closest(".ProseMirror") != null || e.closest(".agent-prompt-input-root") != null : !1;
}
function _Ev(e, t) {
  if (e.getAttribute("data-command-chip-tooltip") === t) return !0;
  for (const n of e.querySelectorAll("[data-command-chip-tooltip]")) if (n.getAttribute("data-command-chip-tooltip") === t) return !0;
  return !1;
}
function bEv(e) {
  const t = LSu(3),
    [n, i] = dEv(!1);
  let r, s;
  return t[0] !== e ? (r = () => {
    const o = () => {
        i(!0);
      },
      a = u => {
        u.isComposing || vEv(u.key) || !S4s(u.target) && !S4s(document.activeElement) || o();
      },
      c = u => {
        S4s(u.target) && o();
      },
      l = u => {
        const h = u.target;
        if (!(h instanceof Element)) return;
        const p = h.closest(".ui-prompt-input-command-chip");
        if (p == null || !_Ev(p, e)) return;
        const g = "relatedTarget" in u ? u.relatedTarget : null;
        g instanceof Node && p.contains(g) || i(!1);
      };
    return document.addEventListener("keydown", a, !0), document.addEventListener("beforeinput", c, !0), document.addEventListener("input", c, !0), document.addEventListener("pointerleave", l, !0), document.addEventListener("mouseleave", l, !0), () => {
      document.removeEventListener("keydown", a, !0), document.removeEventListener("beforeinput", c, !0), document.removeEventListener("input", c, !0), document.removeEventListener("pointerleave", l, !0), document.removeEventListener("mouseleave", l, !0);
    };
  }, s = [e], t[0] = e, t[1] = r, t[2] = s) : (r = t[1], s = t[2]), hEv(r, s), n;
}
function yEv(e) {
  const t = LSu(13),
    {
      type: n,
      title: i,
      description: r,
      path: s,
      authorshipLabel: o,
      children: a
    } = e;
  let c;
  t[0] !== o || t[1] !== r || t[2] !== s || t[3] !== i || t[4] !== n ? (c = fEv({
    type: n,
    title: i,
    description: r,
    path: s,
    authorshipLabel: o
  }), t[0] = o, t[1] = r, t[2] = s, t[3] = i, t[4] = n, t[5] = c) : c = t[5];
  const l = c,
    u = pEv(),
    h = bEv(u);
  if (l == null) return a;
  let p;
  t[6] !== a || t[7] !== u ? (p = mEv(a, {
    "data-command-chip-tooltip": u
  }), t[6] = a, t[7] = u, t[8] = p) : p = t[8];
  let g;
  return t[9] !== l || t[10] !== h || t[11] !== p ? (g = PRn(U4t, {
    content: l,
    disabled: h,
    interactive: !1,
    children: p
  }), t[9] = l, t[10] = h, t[11] = p, t[12] = g) : g = t[12], g;
}
var NSu,
  OSu,
  SEv = W({
    "prompt-input-command-chip-tooltip.js"() {
      "use strict";

      I(), Ac(), cG(), Tf(), wcu(), $4t(), NSu = {
        root: {
          k1xSpc: "ui-78zum5",
          kXwgrk: "ui-dt5ytf",
          kOIVth: "ui-137clkk",
          $$css: !0
        }
      }, OSu = {
        ai: "AI",
        api: "API",
        aws: "AWS",
        ce: "CE",
        cd: "CD",
        ci: "CI",
        cli: "CLI",
        css: "CSS",
        db: "DB",
        emfile: "EMFILE",
        gcp: "GCP",
        github: "GitHub",
        grpc: "gRPC",
        html: "HTML",
        http: "HTTP",
        ide: "IDE",
        ios: "iOS",
        json: "JSON",
        mcp: "MCP",
        oom: "OOM",
        pr: "PR",
        rpc: "RPC",
        s3: "S3",
        sdk: "SDK",
        sql: "SQL",
        ssh: "SSH",
        ui: "UI",
        uri: "URI",
        url: "URL",
        ux: "UX",
        xss: "XSS",
        yaml: "YAML"
      };
    }
  });
function FSu(e) {
  return e.storage;
}
function BSu(e, t) {
  return FSu(e)[t];
}
function USu(e, t, n) {
  const i = FSu(e),
    r = i[t];
  return r !== void 0 ? r : (i[t] = n, n);
}
var M6i = W({
  "tiptap-storage.js"() {
    "use strict";

    I();
  }
});
import { jsx as LRn } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as kEv } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { memo as wEv } from "./react-runtime/react/esm-index-production.js";
function CEv() {
  return Y6t(HSu);
}
var $Su,
  HSu,
  TEv = W({
    "CommandChipNodeView.js"() {
      "use strict";

      I(), Ac(), D0e(), fAn(), Tf(), SEv(), klu(), _Je(), M6i(), kAn(), $Su = "ui-prompt-input-command-chip", HSu = wEv(function (t) {
        const n = kEv(38),
          {
            node: i,
            editor: r
          } = t;
        let s, o, a, c, l, u;
        if (n[0] !== r || n[1] !== i.attrs.authorshipLabel || n[2] !== i.attrs.badgeAppearance || n[3] !== i.attrs.content || n[4] !== i.attrs.description || n[5] !== i.attrs.displayName || n[6] !== i.attrs.id || n[7] !== i.attrs.name || n[8] !== i.attrs.sourceUri || n[9] !== i.attrs.tooltipPath || n[10] !== i.attrs.type) {
          const D = BSu(r, $_e),
            {
              onCommandChipClick: L,
              isCommandChipClickable: O
            } = D ?? {};
          s = {
            id: i.attrs.id ?? "",
            name: i.attrs.name ?? "",
            displayName: typeof i.attrs.displayName == "string" ? i.attrs.displayName : void 0,
            content: i.attrs.content ?? "",
            type: i.attrs.type ?? void 0,
            description: i.attrs.description ?? void 0,
            tooltipPath: i.attrs.tooltipPath ?? void 0,
            authorshipLabel: i.attrs.authorshipLabel ?? void 0,
            badgeAppearance: vJe(i.attrs.badgeAppearance),
            sourceUri: typeof i.attrs.sourceUri == "string" && i.attrs.sourceUri.length > 0 ? i.attrs.sourceUri : void 0
          }, a = Elu(s, L, O);
          const F = ri(a ? "ui-prompt-input-command-chip__label ui-prompt-input-command-chip__label--clickable" : "ui-prompt-input-command-chip__label", Pn(TPe.label, a && TPe.labelClickable, !s.badgeAppearance && TPe.plainLabelBox).className);
          o = H => {
            H.preventDefault(), H.stopPropagation(), L(s);
          }, c = F, l = s.badgeAppearance ? void 0 : "", u = S3s(s), n[0] = r, n[1] = i.attrs.authorshipLabel, n[2] = i.attrs.badgeAppearance, n[3] = i.attrs.content, n[4] = i.attrs.description, n[5] = i.attrs.displayName, n[6] = i.attrs.id, n[7] = i.attrs.name, n[8] = i.attrs.sourceUri, n[9] = i.attrs.tooltipPath, n[10] = i.attrs.type, n[11] = s, n[12] = o, n[13] = a, n[14] = c, n[15] = l, n[16] = u;
        } else s = n[11], o = n[12], a = n[13], c = n[14], l = n[15], u = n[16];
        let h;
        n[17] !== c || n[18] !== l || n[19] !== u ? (h = LRn("span", {
          className: c,
          "data-command-chip-plain": l,
          children: u
        }), n[17] = c, n[18] = l, n[19] = u, n[20] = h) : h = n[20];
        const p = h;
        let g;
        n[21] !== s.badgeAppearance || n[22] !== p ? (g = s.badgeAppearance ? LRn(ylu, {
          appearance: s.badgeAppearance,
          children: p
        }) : p, n[21] = s.badgeAppearance, n[22] = p, n[23] = g) : g = n[23];
        const f = g;
        let v;
        n[24] === Symbol.for("react.memo_cache_sentinel") ? (v = ri($Su, Pn(TPe.root).className), n[24] = v) : v = n[24];
        const b = a ? "button" : void 0,
          y = a ? o : void 0,
          w = s.displayName ?? s.name,
          E = s.type ?? "";
        let x;
        n[25] !== f ? (x = LRn("span", {
          children: f
        }), n[25] = f, n[26] = x) : x = n[26];
        let A;
        n[27] !== s.authorshipLabel || n[28] !== s.description || n[29] !== s.tooltipPath || n[30] !== E || n[31] !== x || n[32] !== w ? (A = LRn(yEv, {
          authorshipLabel: s.authorshipLabel,
          description: s.description,
          path: s.tooltipPath,
          title: w,
          type: E,
          children: x
        }), n[27] = s.authorshipLabel, n[28] = s.description, n[29] = s.tooltipPath, n[30] = E, n[31] = x, n[32] = w, n[33] = A) : A = n[33];
        let M;
        return n[34] !== A || n[35] !== b || n[36] !== y ? (M = LRn(f_t, {
          as: "span",
          className: v,
          contentEditable: !1,
          "data-type": "command",
          role: b,
          onClick: y,
          children: A
        }), n[34] = A, n[35] = b, n[36] = y, n[37] = M) : M = n[37], M;
      });
    }
  });
function EEv(e) {
  var t;
  const {
      char: n,
      allowSpaces: i,
      allowToIncludeChar: r,
      allowedPrefixes: s,
      startOfLine: o,
      $position: a
    } = e,
    c = i && !r,
    l = ssf(n),
    u = new RegExp(`\\s${l}$`),
    h = o ? "^" : "",
    p = r ? "" : l,
    g = c ? new RegExp(`${h}${l}.*?(?=\\s${p}|$)`, "gm") : new RegExp(`${h}(?:^)?${l}[^\\s${p}]*`, "gm"),
    f = ((t = a.nodeBefore) == null ? void 0 : t.isText) && a.nodeBefore.text;
  if (!f) return null;
  const v = a.pos - f.length,
    b = Array.from(f.matchAll(g)).pop();
  if (!b || b.input === void 0 || b.index === void 0) return null;
  const y = b.input.slice(Math.max(0, b.index - 1), b.index),
    w = new RegExp(`^[${s?.join("")}\0]?$`).test(y);
  if (s !== null && !w) return null;
  const E = v + b.index;
  let x = E + b[0].length;
  return c && u.test(f.slice(x - 1, x + 1)) && (b[0] += " ", x += 1), E < a.pos && x >= a.pos ? {
    range: {
      from: E,
      to: x
    },
    query: b[0].slice(n.length),
    text: b[0]
  } : null;
}
function WSu({
  pluginKey: e = GSu,
  editor: t,
  char: n = "@",
  allowSpaces: i = !1,
  allowToIncludeChar: r = !1,
  allowedPrefixes: s = [" "],
  startOfLine: o = !1,
  decorationTag: a = "span",
  decorationClass: c = "suggestion",
  decorationContent: l = "",
  decorationEmptyClass: u = "is-empty",
  command: h = () => null,
  items: p = () => [],
  render: g = () => ({}),
  allow: f = () => !0,
  findSuggestionMatch: v = EEv
}) {
  let b;
  const y = g?.(),
    w = () => {
      const M = t.state.selection.$anchor.pos,
        D = t.view.coordsAtPos(M),
        {
          top: L,
          right: O,
          bottom: F,
          left: H
        } = D;
      try {
        return new DOMRect(H, L, O - H, F - L);
      } catch {
        return null;
      }
    },
    E = (M, D) => D ? () => {
      const L = e.getState(t.state),
        O = L?.decorationId,
        F = M.dom.querySelector(`[data-decoration-id="${O}"]`);
      return F?.getBoundingClientRect() || null;
    } : w;
  function x(M, D) {
    var L;
    try {
      const F = e.getState(M.state),
        H = F?.decorationId ? M.dom.querySelector(`[data-decoration-id="${F.decorationId}"]`) : null,
        B = {
          editor: t,
          range: F?.range || {
            from: 0,
            to: 0
          },
          query: F?.query || null,
          text: F?.text || null,
          items: [],
          command: G => h({
            editor: t,
            range: F?.range || {
              from: 0,
              to: 0
            },
            props: G
          }),
          decorationNode: H,
          clientRect: E(M, H)
        };
      (L = y?.onExit) == null || L.call(y, B);
    } catch {}
    const O = M.state.tr.setMeta(D, {
      exit: !0
    });
    M.dispatch(O);
  }
  const A = new Db({
    key: e,
    view() {
      return {
        update: async (M, D) => {
          var L, O, F, H, B, G, j;
          const q = (L = this.key) == null ? void 0 : L.getState(D),
            z = (O = this.key) == null ? void 0 : O.getState(M.state),
            Y = q.active && z.active && q.range.from !== z.range.from,
            Z = !q.active && z.active,
            X = q.active && !z.active,
            K = !Z && !X && q.query !== z.query,
            Q = Z || Y && K,
            te = K || Y,
            ee = X || Y && K;
          if (!Q && !te && !ee) return;
          const ne = ee && !Q ? q : z,
            oe = M.dom.querySelector(`[data-decoration-id="${ne.decorationId}"]`);
          b = {
            editor: t,
            range: ne.range,
            query: ne.query,
            text: ne.text,
            items: [],
            command: ce => h({
              editor: t,
              range: ne.range,
              props: ce
            }),
            decorationNode: oe,
            clientRect: E(M, oe)
          }, Q && ((F = y?.onBeforeStart) == null || F.call(y, b)), te && ((H = y?.onBeforeUpdate) == null || H.call(y, b)), (te || Q) && (b.items = await p({
            editor: t,
            query: ne.query
          })), ee && ((B = y?.onExit) == null || B.call(y, b)), te && ((G = y?.onUpdate) == null || G.call(y, b)), Q && ((j = y?.onStart) == null || j.call(y, b));
        },
        destroy: () => {
          var M;
          b && ((M = y?.onExit) == null || M.call(y, b));
        }
      };
    },
    state: {
      init() {
        return {
          active: !1,
          range: {
            from: 0,
            to: 0
          },
          query: null,
          text: null,
          composing: !1
        };
      },
      apply(M, D, L, O) {
        const {
            isEditable: F
          } = t,
          {
            composing: H
          } = t.view,
          {
            selection: B
          } = M,
          {
            empty: G,
            from: j
          } = B,
          q = {
            ...D
          },
          z = M.getMeta(e);
        if (z && z.exit) return q.active = !1, q.decorationId = null, q.range = {
          from: 0,
          to: 0
        }, q.query = null, q.text = null, q;
        if (q.composing = H, F && (G || t.view.composing)) {
          (j < D.range.from || j > D.range.to) && !H && !D.composing && (q.active = !1);
          const Y = v({
              char: n,
              allowSpaces: i,
              allowToIncludeChar: r,
              allowedPrefixes: s,
              startOfLine: o,
              $position: B.$from
            }),
            Z = `id_${Math.floor(Math.random() * 4294967295)}`;
          Y && f({
            editor: t,
            state: O,
            range: Y.range,
            isActive: D.active
          }) ? (q.active = !0, q.decorationId = D.decorationId ? D.decorationId : Z, q.range = Y.range, q.query = Y.query, q.text = Y.text) : q.active = !1;
        } else q.active = !1;
        return q.active || (q.decorationId = null, q.range = {
          from: 0,
          to: 0
        }, q.query = null, q.text = null), q;
      }
    },
    props: {
      handleKeyDown(M, D) {
        var L, O, F, H;
        const {
          active: B,
          range: G
        } = A.getState(M.state);
        if (!B) return !1;
        if (D.key === "Escape" || D.key === "Esc") {
          const q = A.getState(M.state),
            z = (L = b?.decorationNode) != null ? L : null,
            Y = z ?? (q?.decorationId ? M.dom.querySelector(`[data-decoration-id="${q.decorationId}"]`) : null);
          if (((O = y?.onKeyDown) == null ? void 0 : O.call(y, {
            view: M,
            event: D,
            range: q.range
          })) || !1) return !0;
          const X = {
            editor: t,
            range: q.range,
            query: q.query,
            text: q.text,
            items: [],
            command: K => h({
              editor: t,
              range: q.range,
              props: K
            }),
            decorationNode: Y,
            clientRect: Y ? () => Y.getBoundingClientRect() || null : null
          };
          return (F = y?.onExit) == null || F.call(y, X), x(M, e), !0;
        }
        return ((H = y?.onKeyDown) == null ? void 0 : H.call(y, {
          view: M,
          event: D,
          range: G
        })) || !1;
      },
      decorations(M) {
        const {
          active: D,
          range: L,
          decorationId: O,
          query: F
        } = A.getState(M);
        if (!D) return null;
        const H = !F?.length,
          B = [c];
        return H && B.push(u), wx.create(M.doc, [rT.inline(L.from, L.to, {
          nodeName: a,
          class: B.join(" "),
          "data-decoration-id": O,
          "data-decoration-content": l
        })]);
      }
    }
  });
  return A;
}
var GSu,
  jSu = W({
    "index.js"() {
      I(), v1(), Pee(), D_(), fk(), JV(), GSu = new Xy("suggestion");
    }
  });
function IEv({
  editor: e,
  overrideSuggestionOptions: t,
  extensionName: n,
  char: i = "@"
}) {
  const r = new Xy();
  return {
    editor: e,
    char: i,
    pluginKey: r,
    command: ({
      editor: s,
      range: o,
      props: a
    }) => {
      var c, l, u;
      const h = s.view.state.selection.$to.nodeAfter;
      ((c = h?.text) == null ? void 0 : c.startsWith(" ")) && (o.to += 1), s.chain().focus().insertContentAt(o, [{
        type: n,
        attrs: {
          ...a,
          mentionSuggestionChar: i
        }
      }, {
        type: "text",
        text: " "
      }]).run(), (u = (l = s.view.dom.ownerDocument.defaultView) == null ? void 0 : l.getSelection()) == null || u.collapseToEnd();
    },
    allow: ({
      state: s,
      range: o
    }) => {
      const a = s.doc.resolve(o.from),
        c = s.schema.nodes[n];
      return !!a.parent.type.contentMatch.matchType(c);
    },
    ...t
  };
}
function VSu(e) {
  return (e.options.suggestions.length ? e.options.suggestions : [e.options.suggestion]).map(t => IEv({
    editor: e.editor,
    overrideSuggestionOptions: t,
    extensionName: e.name,
    char: t.char
  }));
}
function qSu(e, t) {
  const n = VSu(e),
    i = n.find(r => r.char === t);
  return i || (n.length ? n[0] : null);
}
var zSu,
  xEv = W({
    "index.js"() {
      I(), D_(), KCn(), jSu(), v1(), fk(), Kve(), zSu = k2.create({
        name: "mention",
        priority: 101,
        addOptions() {
          return {
            HTMLAttributes: {},
            renderText({
              node: e,
              suggestion: t
            }) {
              var n, i;
              return `${(n = t?.char) != null ? n : "@"}${(i = e.attrs.label) != null ? i : e.attrs.id}`;
            },
            deleteTriggerWithBackspace: !1,
            renderHTML({
              options: e,
              node: t,
              suggestion: n
            }) {
              var i, r;
              return ["span", t0(this.HTMLAttributes, e.HTMLAttributes), `${(i = n?.char) != null ? i : "@"}${(r = t.attrs.label) != null ? r : t.attrs.id}`];
            },
            suggestions: [],
            suggestion: {}
          };
        },
        group: "inline",
        inline: !0,
        selectable: !1,
        atom: !0,
        addAttributes() {
          return {
            id: {
              default: null,
              parseHTML: e => e.getAttribute("data-id"),
              renderHTML: e => e.id ? {
                "data-id": e.id
              } : {}
            },
            label: {
              default: null,
              parseHTML: e => e.getAttribute("data-label"),
              renderHTML: e => e.label ? {
                "data-label": e.label
              } : {}
            },
            mentionSuggestionChar: {
              default: "@",
              parseHTML: e => e.getAttribute("data-mention-suggestion-char"),
              renderHTML: e => ({
                "data-mention-suggestion-char": e.mentionSuggestionChar
              })
            }
          };
        },
        parseHTML() {
          return [{
            tag: `span[data-type="${this.name}"]`
          }];
        },
        renderHTML({
          node: e,
          HTMLAttributes: t
        }) {
          const n = qSu(this, e.attrs.mentionSuggestionChar);
          if (this.options.renderLabel !== void 0) return console.warn("renderLabel is deprecated use renderText and renderHTML instead"), ["span", t0({
            "data-type": this.name
          }, this.options.HTMLAttributes, t), this.options.renderLabel({
            options: this.options,
            node: e,
            suggestion: n
          })];
          const i = {
            ...this.options
          };
          i.HTMLAttributes = t0({
            "data-type": this.name
          }, this.options.HTMLAttributes, t);
          const r = this.options.renderHTML({
            options: i,
            node: e,
            suggestion: n
          });
          return typeof r == "string" ? ["span", t0({
            "data-type": this.name
          }, this.options.HTMLAttributes, t), r] : r;
        },
        ...bvl({
          nodeName: "mention",
          name: "@",
          selfClosing: !0,
          allowedAttributes: ["id", "label", {
            name: "mentionSuggestionChar",
            skipIfDefault: "@"
          }],
          parseAttributes: e => {
            const t = {},
              n = /(\w+)=(?:"([^"]*)"|'([^']*)')/g;
            let i = n.exec(e);
            for (; i !== null;) {
              const [, r, s, o] = i,
                a = s ?? o;
              t[r === "char" ? "mentionSuggestionChar" : r] = a, i = n.exec(e);
            }
            return t;
          },
          serializeAttributes: e => Object.entries(e).filter(([, t]) => t != null).map(([t, n]) => `${t === "mentionSuggestionChar" ? "char" : t}="${n}"`).join(" ")
        }),
        renderText({
          node: e
        }) {
          const t = {
            options: this.options,
            node: e,
            suggestion: qSu(this, e.attrs.mentionSuggestionChar)
          };
          return this.options.renderLabel !== void 0 ? (console.warn("renderLabel is deprecated use renderText and renderHTML instead"), this.options.renderLabel(t)) : this.options.renderText(t);
        },
        addKeyboardShortcuts() {
          return {
            Backspace: () => this.editor.commands.command(({
              tr: e,
              state: t
            }) => {
              let n = !1;
              const {
                  selection: i
                } = t,
                {
                  empty: r,
                  anchor: s
                } = i;
              if (!r) return !1;
              let o = new pDe(),
                a = 0;
              return t.doc.nodesBetween(s - 1, s, (c, l) => {
                if (c.type.name === this.name) return n = !0, o = c, a = l, !1;
              }), n && e.insertText(this.options.deleteTriggerWithBackspace ? "" : o.attrs.mentionSuggestionChar, a, a + o.nodeSize), n;
            })
          };
        },
        addProseMirrorPlugins() {
          return VSu(this).map(WSu);
        }
      });
    }
  });
function AEv(e) {
  const t = [];
  for (const [n, i] of e.split(`
`).entries()) n > 0 && t.push({
    type: "hardBreak"
  }), i.length > 0 && t.push({
    type: "text",
    text: i
  });
  return t;
}
var REv = W({
  "clipboardPastePill.js"() {
    "use strict";

    I();
  }
});
import { jsx as WJe, jsxs as MEv } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as KSu } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { memo as DEv } from "./react-runtime/react/esm-index-production.js";
function PEv(e) {
  if (e) switch (e.kind) {
    case "single-line-truncated":
      return {
        "--mention-chip-display": "inline-block",
        "--mention-chip-line-range-color": "color-mix(in srgb, currentColor 75%, transparent)",
        "--mention-chip-overflow": "hidden",
        "--mention-chip-text-overflow": "ellipsis",
        "--mention-chip-vertical-align": "top",
        lineHeight: "inherit",
        maxWidth: e.maxWidth,
        whiteSpace: "nowrap"
      };
    default:
      return e.kind;
  }
}
function LEv(...e) {
  const t = {};
  for (const n of e) if (n) for (const [i, r] of Object.entries(n)) typeof r == "string" && (t[i] = r);
  return t;
}
function k4s(e) {
  const t = BSu(e, w4s);
  return {
    mentionChipResolve: t?.mentionChipResolve ?? EPe,
    onMentionChipAction: t?.onMentionChipAction,
    onMentionChipContextMenu: t?.onMentionChipContextMenu,
    readOnlyMentionChrome: t?.readOnlyMentionChrome === !0,
    mentionChipPresentation: t?.mentionChipPresentation
  };
}
function NEv(e) {
  return Y6t(n => {
    const i = KSu(2);
    let r;
    return i[0] !== n ? (r = WJe(YSu, {
      ...n,
      extensionHTMLAttributes: e
    }), i[0] = n, i[1] = r) : r = i[1], r;
  });
}
function OEv(e) {
  const {
    editor: t
  } = e;
  return k4s(t).mentionChipPresentation;
}
function FEv(e) {
  const {
    editor: t
  } = e;
  return k4s(t).mentionChipResolve;
}
function BEv(e) {
  return typeof e == "string" && e.length > 0;
}