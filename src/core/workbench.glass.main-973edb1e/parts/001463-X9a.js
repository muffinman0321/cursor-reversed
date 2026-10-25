function X9a({
  rules: t,
  fallbackPresentation: e
}) {
  return {
    resolve(n) {
      try {
        const i = new URL(n);
        if (i.protocol !== "http:" && i.protocol !== "https:") return;
        const r = i.hostname.toLowerCase();
        for (const s of t) if (eck(r, s.domain.toLowerCase())) return s.presentation;
        return e;
      } catch {
        return;
      }
    }
  };
}
var tck = L({
  "createStaticRichLinkPresentationProvider.js"() {
    "use strict";

    E();
  }
});
function nck(t) {
  const e = {};
  for (const n of t) e[n.type] = (i, r, s) => new oGp(i, r, s, n);
  return P0.create({
    name: "cachedNodeViews",
    addOptions() {
      return {
        nodeConfigs: t
      };
    },
    onBeforeCreate() {
      const n = this.editor.options;
      n.editorProps = {
        ...n.editorProps,
        nodeViews: {
          ...n.editorProps?.nodeViews,
          ...e
        }
      };
    }
  });
}
function ick(t) {
  return {
    name: "cached-node-views",
    extensions: [nck(t.nodes)]
  };
}
function rck(t) {
  return {
    type: "codeBlock",
    getCacheKey: e => `${e.attrs.language || ""}:${e.textContent}`,
    render: (e, n) => {
      const i = e.attrs.language || null;
      return t(e.textContent, i, n);
    }
  };
}
var rGp,
  sGp,
  HTn,
  oGp,
  sck = L({
    "CachedNodeViewPlugin.js"() {
      "use strict";

      E(), Dy(), rGp = Object.defineProperty, sGp = (t, e, n) => e in t ? rGp(t, e, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: n
      }) : t[e] = n, HTn = (t, e, n) => sGp(t, typeof e != "symbol" ? e + "" : e, n), oGp = class {
        constructor(t, e, n, i) {
          HTn(this, "dom"), HTn(this, "lastCacheKey"), HTn(this, "config"), HTn(this, "view"), HTn(this, "getPos"), this.config = i, this.view = e, this.getPos = n, this.lastCacheKey = this.getCacheKey(t), this.dom = i.render(t, {
            node: t,
            view: e,
            getPos: n
          });
        }
        getCacheKey(t) {
          return this.config.getCacheKey ? this.config.getCacheKey(t) : t.textContent;
        }
        update(t) {
          if (t.type.name !== this.config.type) return !1;
          const e = this.getCacheKey(t);
          if (e === this.lastCacheKey) return !0;
          this.lastCacheKey = e;
          const n = this.config.render(t, {
            node: t,
            view: this.view,
            getPos: this.getPos
          });
          return this.dom.replaceWith(n), this.dom = n, !0;
        }
        destroy() {
          this.config.onDestroy?.(this.dom);
        }
        stopEvent() {
          return !1;
        }
        ignoreMutation() {
          return !0;
        }
      };
    }
  });
import { jsx as ock } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as ack } from "./react-runtime/react/esm-compiler-runtime-production.js";
function aGp() {
  return tba("link");
}
function lck() {
  return Zwt.icon;
}
function cck() {
  return Zwt.cursorIcon;
}
function uck() {
  return Zwt.codicon;
}
function dck() {
  return Zwt.showFileIcons;
}
function hck() {
  return Zwt.monacoIconLabel;
}
function pck() {
  return Zwt.inlineCodeSyntax;
}
function mck() {
  return Zwt.inlineCodeText;
}
function eot(t) {
  return t.startsWith("http://") || t.startsWith("https://") || t.startsWith("mailto:") || t.startsWith("tel:") ? !1 : !!(t.startsWith("file://") || t.startsWith("/") || t.startsWith("./") || t.startsWith("../") || /\.(ts|tsx|js|jsx|py|rs|go|java|c|cpp|h|hpp|css|scss|html|json|yaml|yml|toml|md|sql|proto|sh|bash|zsh)$/i.test(t) || t.includes("/") && !t.includes("://") || !t.includes("://") && !t.includes(" ") && /^[\w.-]+$/.test(t));
}
function fck(t) {
  const e = t.replace(/^file:\/\//, ""),
    n = e.split("/");
  return n[n.length - 1] || e;
}
function lGp(t) {
  const e = t.replace(/^file:\/\//, ""),
    n = e.split("/").filter(Boolean);
  if (n.length <= 2) return e;
  const i = n[n.length - 1];
  return `\u2026/${n[n.length - 2]}/${i}`;
}
function gck(t) {
  const e = ack(15),
    {
      href: n,
      text: i,
      abbreviate: r,
      onClick: s
    } = t,
    o = r === void 0 ? !0 : r;
  let a;
  e: {
    if (!o) {
      a = i;
      break e;
    }
    if (i === n || i.replace(/^file:\/\//, "") === n) {
      let _;
      e[0] !== n ? (_ = lGp(n), e[0] = n, e[1] = _) : _ = e[1], a = _;
      break e;
    }
    if (i.length <= 40) {
      a = i;
      break e;
    }
    if (eot(i)) {
      let _;
      e[2] !== i ? (_ = lGp(i), e[2] = i, e[3] = _) : _ = e[3], a = _;
      break e;
    }
    a = i;
  }
  const l = a;
  let c;
  e[4] !== n ? (c = fck(n), e[4] = n, e[5] = c) : c = e[5];
  const u = c;
  let d;
  e[6] === Symbol.for("react.memo_cache_sentinel") ? (d = yr({
    rootClass: "ui-citation-link",
    stylexStyles: aGp()
  }), e[6] = d) : d = e[6];
  const h = d;
  let p;
  e[7] !== n || e[8] !== s ? (p = _ => {
    s && (_.preventDefault(), _.stopPropagation(), s(n));
  }, e[7] = n, e[8] = s, e[9] = p) : p = e[9];
  const f = p;
  let g;
  return e[10] !== l || e[11] !== u || e[12] !== f || e[13] !== n ? (g = ock("button", {
    type: "button",
    className: h.className,
    style: h.style,
    title: n,
    onClick: f,
    "data-href": n,
    "data-filename": u,
    children: l
  }), e[10] = l, e[11] = u, e[12] = f, e[13] = n, e[14] = g) : g = e[14], g;
}
var Zwt,
  LKr = L({
    "CitationLink.js"() {
      "use strict";

      E(), skn(), Zu(), Zwt = {
        icon: {
          k1xSpc: "ui-1rg5ohu",
          kXLuUW: "ui-xymvpz",
          km5ZXQ: "ui-r0t2fk",
          $$css: !0
        },
        cursorIcon: {
          k1xSpc: "ui-3nfvp2",
          kGNEyG: "ui-6s0dn4",
          kjj79g: "ui-l56j7k",
          kzqmXN: "ui-15vhz18",
          kZKoxP: "ui-lzyvqe",
          kXLuUW: "ui-xymvpz",
          km5ZXQ: "ui-r0t2fk",
          kVQacm: "ui-1rea2x4",
          k3aq6I: "ui-1m2fbaf",
          $$css: !0
        },
        codicon: {
          kXLuUW: "ui-xymvpz",
          kpe85a: "ui-vipilk",
          k3aq6I: "ui-1n84xhb",
          $$css: !0
        },
        showFileIcons: {
          k1xSpc: "ui-1rg5ohu",
          k4mN81: "ui-cwn45a",
          k9OqR7: "ui-advhij",
          k5vRlq: "ui-1f6s7ln",
          $$css: !0
        },
        monacoIconLabel: {
          k1xSpc: "ui-1rg5ohu",
          kXLuUW: "ui-xymvpz",
          kzqmXN: "ui-rqk1uk",
          kZKoxP: "ui-1nb25p5",
          kLWn49: "ui-1ksnp83",
          kP1sEF: "ui-1fhgk32",
          $$css: !0
        },
        inlineCodeSyntax: {
          kGuDYH: "ui-gxxoiu",
          kb6lSQ: "ui-12oo3zp",
          k33iCy: "ui-lshs6z",
          kzqmXN: "ui-nalus7",
          k1xSpc: "ui-t0psk2",
          $$css: !0
        },
        inlineCodeText: {
          kMwMTN: "ui-l1v4ol",
          kkrTdU: "ui-1ypdohk",
          kMnn75: "ui-ujl8zx",
          kmVMDM: "ui-i2nhp4 ui-13iqwor",
          kcSHmL: "ui-g830sg",
          kMv6JI: "ui-jb2p0i",
          kGuDYH: "ui-1qlqyl8",
          k63SB2: "ui-1pd3egz",
          khDVqt: "ui-eaf4i8",
          kTgw9: "ui-1lldw8n",
          kHjlTd: "ui-j0a0fe",
          k33iCy: "ui-npuxes",
          kSiTet: "ui-1hc1fzr ui-1f2zl9v",
          $$css: !0
        }
      };
    }
  }),
  Q9a,
  vck = L({
    "richLink.stylex.js"() {
      "use strict";

      E(), Q9a = {
        anchor: {
          k1xSpc: "ui-t0psk2",
          kUOVxO: "ui-1iyyiug",
          k8WAf4: "ui-11jd7i5",
          kg3NbH: "ui-1bfovwe",
          kaIpWk: "ui-1e1y6u3",
          keMLs9: "ui-yh5bb9",
          kPmA4f: "ui-19bzpp3",
          kMwMTN: "ui-l1v4ol",
          kWkggS: "ui-jbqb8w ui-yrwzsf ui-wk1sgf",
          kGVxlE: "ui-23750h",
          kMeerF: "ui-1k57tk5",
          k3XXqK: "ui-1t137rt",
          kMnn75: "ui-krqix3 ui-1ubmc1d ui-1mqgifo",
          khDVqt: "ui-eaf4i8",
          kHjlTd: "ui-j0a0fe",
          kTgw9: "ui-13faqbe",
          k63SB2: "ui-1yl5bsf",
          kkrTdU: "ui-1ypdohk",
          k1ekBW: "ui-s2xxs2",
          kIyJzY: "ui-7pq1vu",
          kAMwcw: "ui-6tor67",
          "--markdown-inline-code-bg": "ui-xpcyif",
          "--markdown-inline-code-radius": "ui-htr15d",
          "--markdown-inline-code-padding-block": "ui-1kzln4z",
          "--markdown-inline-code-padding-inline": "ui-1sonb58",
          $$css: !0
        },
        status: {
          kVAEAm: "ui-10l6tqk",
          kzqmXN: "ui-1i1rx1s",
          kZKoxP: "ui-jm9jq1",
          keoZOQ: "ui-1y332i5",
          k71WvV: "ui-jn30re",
          k1K539: "ui-1jyxor1",
          keTefX: "ui-1hb08if",
          kLKAdn: "ui-exx8yu",
          kwRFfy: "ui-yri2b",
          kGO01o: "ui-18d9i69",
          kZCmMZ: "ui-1c1uobl",
          kXHlph: "ui-6ikm8r",
          kORKVm: "ui-10wlt62",
          kMcinP: "ui-zpqnlu",
          khDVqt: "ui-uxw1ft",
          kEafiO: "ui-972fbf",
          ke9TFa: "ui-10w94by",
          kt9PQ7: "ui-1qhh985",
          k2ei4v: "ui-14e42zd",
          $$css: !0
        }
      };
    }
  });
function _ck(t) {
  const {
    raw: e,
    text: n
  } = t;
  return typeof e != "string" || typeof n != "string" || n === "" ? null : e === n ? "bare" : e === `<${n}>` ? "angle" : null;
}
function cGp(t) {
  if (t.type === "text") return t.marks?.find(e => e.type === "link" && (e.attrs?.autolink === "bare" || e.attrs?.autolink === "angle"));
}
function bck(t, e) {
  return t?.attrs?.href === e.attrs?.href && t?.attrs?.autolink === e.attrs?.autolink;
}
function yck(t, e) {
  return e === t || e === `http://${t}` || e === `mailto:${t}`;
}
function Sck(t, e) {
  const n = t.map(o => o.text ?? "").join(""),
    i = o => (o.marks ?? []).filter(a => a.type !== "link"),
    r = i(t[0]);
  return !t.every(o => JSON.stringify(i(o)) === JSON.stringify(r)) || !yck(n, e.attrs?.href) ? t : [{
    type: "text",
    text: e.attrs?.autolink === "angle" ? `<${n}>` : n,
    ...(r.length > 0 ? {
      marks: r
    } : {})
  }];
}
function uGp(t) {
  const e = t.content;
  if (!e) return;
  const n = [];
  let i = 0;
  for (; i < e.length;) {
    const r = e[i],
      s = cGp(r);
    if (!s) {
      uGp(r), n.push(r), i++;
      continue;
    }
    let o = i + 1;
    for (; o < e.length && bck(cGp(e[o]), s);) o++;
    n.push(...Sck(e.slice(i, o), s)), i = o;
  }
  t.content = n;
}
var dGp = L({
  "autolinkSource.js"() {
    "use strict";

    E();
  }
});
function Z9a(t, e, n = !1) {
  const i = typeof e.href == "string" ? e.href : void 0,
    r = i && t.detectFilePaths ? t.isCitation?.(i, i) ?? eot(i) : !1;
  return UT(t.HTMLAttributes, n ? {
    ...e,
    class: null,
    "data-citation": null
  } : e, r && !n ? {
    class: hGp.className,
    "data-citation": "true"
  } : {});
}
function kck(t, e) {
  const n = e.createElement("span");
  n.className = yn(tGh()).className ?? "", n.dataset.richLinkIcon = t.name, n.setAttribute("aria-hidden", "true");
  const i = e.createElement("i");
  return i.className = yn(fia("base", t.color, void 0)).className ?? "", i.style.fontSize = zW.fontSize, i.style.setProperty("--icon-size", zW["--icon-size"]), i.style.setProperty("--cursor-icon-content", `"${ane(t.name)}"`), i.dataset.iconName = t.name, i.setAttribute("aria-hidden", "true"), n.appendChild(i), n;
}
function wck(t, e, n) {
  const i = yn(Q9a.anchor).className?.split(/\s+/).filter(Boolean) ?? [];
  let r, s;
  return o => {
    if (!o) {
      r?.remove(), r = void 0, s?.remove(), s = void 0, t.classList.remove(...i), delete t.dataset.richLinkAnchor, t.removeAttribute("tabindex"), delete e.dataset.richLinkLabel;
      return;
    }
    t.classList.add(...i), t.dataset.richLinkAnchor = "", t.tabIndex = 0, e.dataset.richLinkLabel = "";
    const a = kck(o.icon, n);
    if (r ? r.replaceWith(a) : t.insertBefore(a, e), r = a, !o.statusLabel) {
      s?.remove(), s = void 0;
      return;
    }
    if (!s) {
      s = n.createElement("span");
      const l = yn(Q9a.status);
      s.className = l.className ?? "", Object.assign(s.style, l.style), s.dataset.richLinkStatus = "", s.setAttribute("contenteditable", "false"), s.setAttribute("aria-live", "polite"), t.appendChild(s);
    }
    s.setAttribute("aria-label", o.statusLabel), s.textContent = `, ${o.statusLabel}`;
  };
}
var hGp,
  OKr,
  pGp,
  mGp = L({
    "CitationLinkMark.js"() {
      "use strict";

      E(), Za(), Dy(), czr(), vck(), xd(), skn(), Cfi(), Mkt(), dGp(), LKr(), Zu(), jHe(), hGp = yr({
        rootClass: "ui-citation-link",
        stylexStyles: aGp()
      }), OKr = lzr.extend({
        name: "link",
        addOptions() {
          return {
            ...this.parent?.(),
            HTMLAttributes: {},
            detectFilePaths: !0,
            protocols: ["http", "https", "mailto", "file"],
            openOnClick: !1
          };
        },
        addAttributes() {
          return {
            ...this.parent?.(),
            href: {
              default: null
            },
            target: {
              default: null
            },
            rel: {
              default: null
            },
            class: {
              default: null
            },
            "data-citation": {
              default: null
            },
            autolink: {
              default: null,
              parseHTML: () => null,
              renderHTML: () => ({})
            }
          };
        },
        parseMarkdown: (t, e) => e.applyMark("link", e.parseInline(t.tokens ?? []), {
          href: t.href,
          title: t.title || null,
          autolink: _ck(t)
        }),
        renderHTML({
          HTMLAttributes: t
        }) {
          return ["a", Z9a(this.options, t), 0];
        },
        addKeyboardShortcuts() {
          return {
            "Mod-k": () => this.editor.commands.toggleLink({
              href: ""
            })
          };
        }
      }), pGp = OKr.extend({
        renderHTML({
          HTMLAttributes: t
        }) {
          const e = Qoe(typeof t.href == "string" ? t.href : void 0),
            n = e !== void 0 && this.options.richLinkPresentationProvider.resolve(e) !== void 0;
          return ["a", Z9a(this.options, t, n), 0];
        },
        addMarkView() {
          const t = this.options;
          return ({
            HTMLAttributes: e,
            view: n
          }) => {
            const i = n.dom.ownerDocument,
              r = i.createElement("a"),
              s = Qoe(typeof e.href == "string" ? e.href : void 0),
              o = s === void 0 ? void 0 : t.richLinkPresentationProvider.resolve(s),
              a = s === void 0 ? r : i.createElement("span"),
              l = s ? wck(r, a, i) : void 0,
              c = a !== r,
              u = h => {
                if (h.key !== "Enter" || h.repeat) return;
                h.preventDefault(), h.stopPropagation();
                const p = Qoe(r.getAttribute("href") ?? "");
                if (p !== void 0) {
                  if (t.onLinkClick) {
                    t.onLinkClick(p);
                    return;
                  }
                  t.onCitationClick && r.classList.contains("ui-citation-link") && t.onCitationClick(p);
                }
              };
            for (const [h, p] of Object.entries(Z9a(t, e, o !== void 0))) p != null && r.setAttribute(h, String(p));
            c && (r.appendChild(a), l?.(o));
            const d = s ? t.richLinkPresentationProvider.subscribe?.(s, () => {
              const h = t.richLinkPresentationProvider.resolve(s);
              l?.(h);
            }) ?? (() => {}) : () => {};
            return r.addEventListener("keydown", u), {
              dom: r,
              contentDOM: a,
              ignoreMutation: h => h.type === "attributes" && (h.target === r || h.target === a) || c && h.target !== a && !a.contains(h.target),
              destroy: () => {
                d(), r.removeEventListener("keydown", u);
              }
            };
          };
        }
      });
    }
  });
function fGp(t) {
  return "button" in t && "clientX" in t && "clientY" in t;
}
function Cck(t) {
  return "key" in t;
}
function FKr(t) {
  if (!t || typeof t != "object" || !("nodeType" in t)) return;
  const e = t;
  return e.nodeType === Node.ELEMENT_NODE ? e : e.parentElement ?? void 0;
}
function Tck(t) {
  const e = t.getBoundingClientRect();
  return {
    x: e.left,
    y: e.bottom
  };
}
function gGp(t, e) {
  const n = Qoe(t);
  return n ? {
    href: n,
    anchor: e
  } : void 0;
}
function vGp({
  onLinkContextMenu: t,
  getHref: e,
  getLinkElement: n
}) {
  let i;
  const r = s => {
    if (s) return n ? n(s) : s;
  };
  return {
    mousedown(s, o) {
      if (!fGp(o)) return !1;
      const a = o.button === 0 && o.ctrlKey && VY();
      if (o.button !== 2 && !a) return i = void 0, !1;
      const l = r(FKr(o.target));
      return !l || !t || !Qoe(e(l)) ? !1 : (i = {
        doc: s.state.doc,
        linkElement: l,
        selection: s.state.selection
      }, o.preventDefault(), !0);
    },
    contextmenu(s, o) {
      if (!fGp(o)) return !1;
      const a = r(FKr(o.target)),
        l = a ? e(a) : void 0,
        c = l !== void 0 ? gGp(l, {
          x: o.clientX,
          y: o.clientY
        }) : void 0;
      if (!t) return i = void 0, !1;
      if (!c) return i = void 0, l !== void 0 ? (o.preventDefault(), o.stopPropagation(), !0) : !1;
      const u = i;
      return i = void 0, u?.doc === s.state.doc && u.linkElement === a && s.dispatch(s.state.tr.setSelection(u.selection)), o.preventDefault(), o.stopPropagation(), t(c), !0;
    },
    keydown(s, o) {
      if (!Cck(o) || o.repeat) return !1;
      const a = o.key === "ContextMenu",
        l = o.key === "F10" && o.shiftKey;
      if (!a && !l || !t) return !1;
      const c = r(FKr(o.target)),
        u = c ? e(c) : void 0;
      if (!c || u === void 0) return !1;
      o.preventDefault(), o.stopPropagation();
      const d = gGp(u, Tck(c));
      return d && t(d), !0;
    }
  };
}
var _Gp = L({
  "link-context-menu.js"() {
    "use strict";

    E(), JRe(), Mkt();
  }
});
function bGp(t, e) {
  const n = [],
    {
      onlyFilePaths: i = !0,
      shouldLinkify: r,
      onLinkClick: s
    } = e;
  return t.descendants((o, a) => {
    if (o.isText && o.marks.some(l => l.type.name === "code")) {
      const l = o.text || "";
      $Si.lastIndex = 0;
      let c = $Si.exec(l);
      for (; c !== null;) {
        const [u, d, h] = c,
          p = a + c.index;
        let f = !0;
        if (r ? f = r(h, d) : i && (f = eot(h)), !f) {
          c = $Si.exec(l);
          continue;
        }
        const g = {
          start: p,
          end: p + u.length,
          linkText: d,
          href: h,
          openBracketStart: p,
          openBracketEnd: p + 1,
          textStart: p + 1,
          textEnd: p + 1 + d.length,
          closeBracketStart: p + 1 + d.length,
          closeBracketEnd: p + 1 + d.length + 2,
          closeParenStart: p + u.length - 1,
          closeParenEnd: p + u.length
        };
        n.push(kA.inline(g.openBracketStart, g.openBracketEnd, {
          class: J9a.className
        })), n.push(kA.inline(g.textStart, g.textEnd, {
          class: yGp.className,
          "data-href": h,
          title: h
        })), n.push(kA.inline(g.closeBracketStart, g.closeParenEnd, {
          class: J9a.className
        })), c = $Si.exec(l);
      }
    }
    return !0;
  }), mM.create(t, n);
}
var J9a,
  yGp,
  $Si,
  eBa,
  SGp = L({
    "InlineCodeLinkPlugin.js"() {
      "use strict";

      E(), Za(), Dy(), wE(), She(), LKr(), Zu(), pne(), R0(), J9a = yn(pck()), yGp = yr({
        rootClass: "ui-inline-code-link-text",
        stylexStyles: mck()
      }), $Si = /(?<!\\)\[([^\]]+)\]\(((?:[^()]|\([^)]*\))+)\)/g, eBa = P0.create({
        name: "inlineCodeLink",
        addOptions() {
          return {
            onlyFilePaths: !0,
            shouldLinkify: void 0,
            onLinkClick: void 0
          };
        },
        addProseMirrorPlugins() {
          const t = this.options;
          return [new J1({
            key: new lk("inlineCodeLink"),
            state: {
              init(e, {
                doc: n
              }) {
                return bGp(n, t);
              },
              apply(e, n) {
                return e.docChanged ? bGp(e.doc, t) : n;
              }
            },
            props: {
              decorations(e) {
                return this.getState(e);
              },
              handleClick(e, n, i) {
                const r = i.target;
                if (r.classList.contains("ui-inline-code-link-text")) {
                  const s = r.getAttribute("data-href");
                  if (s && t.onLinkClick) return i.preventDefault(), i.stopPropagation(), t.onLinkClick(s), !0;
                }
                return !1;
              }
            }
          })];
        }
      });
    }
  });
function Eck(t) {
  const e = t.createElement("span"),
    n = yn(lck());
  return e.className = n.className ?? "", Object.assign(e.style, n.style), e;
}
function Ick(t, e, n) {
  const i = e.createElement("span"),
    r = yn(cck());
  i.className = r.className ?? "", Object.assign(i.style, r.style);
  const s = t.replace(/^file:\/\//, ""),
    o = /[/\\]$/.test(s);
  let a = o ? "folder" : "file",
    l = "outline",
    c;
  if (!o) {
    const h = zjt({
      filenameOrExt: s,
      preferred: n
    });
    h.variant !== "seti" ? (a = h.iconName, l = h.style, c = h.color) : c = U5r(s).semanticColor;
  }
  const u = e.createElement("i"),
    d = yr({
      rootClass: "ui-icon",
      stylexStyles: fia(12, void 0, void 0),
      className: "cursor-icon"
    });
  return u.className = d.className, Object.assign(u.style, d.style), u.style.fontSize = `${12 / 14}em`, u.style.setProperty("--icon-size", "1em"), u.style.setProperty("--cursor-icon-content", `"${ane(a, l)}"`), c !== void 0 && (u.style.color = NSn(c)), u.dataset.iconName = a, u.setAttribute("aria-hidden", "true"), i.appendChild(u), i;
}
function xck(t, e) {
  const n = Eck(e);
  if (t.includes("folder-icon")) {
    const r = e.createElement("span"),
      s = yr({
        rootClass: "ui-citation-link-codicon",
        stylexStyles: uck(),
        className: uBr("folder")
      });
    r.className = s.className, Object.assign(r.style, s.style), n.appendChild(r);
  } else {
    const r = e.createElement("span"),
      s = yr({
        rootClass: "ui-citation-link-show-file-icons",
        stylexStyles: dck(),
        className: "show-file-icons"
      });
    r.className = s.className, Object.assign(r.style, s.style);
    const o = e.createElement("span"),
      a = yr({
        rootClass: "ui-citation-link-monaco-icon-label",
        stylexStyles: hck(),
        className: ["monaco-icon-label", ...t].join(" ")
      });
    o.className = a.className, Object.assign(o.style, a.style), r.appendChild(o), n.appendChild(r);
  }
  return n;
}
function Ack(t) {
  return t === "/" || t === "\\";
}
function Rck(t) {
  return t.createElement("wbr");
}
function kGp(t, e) {
  const n = [],
    i = new Set(),
    {
      iconProvider: r,
      fileIconVariant: s,
      richLinkPresentationProvider: o,
      checkIsCitation: a
    } = e,
    l = s !== void 0 && s !== "seti";
  return t.descendants((c, u) => {
    if (!c.isText) return;
    const d = c.marks.find(_ => _.type.name === "link");
    if (!d) return;
    const h = typeof d.attrs.href == "string" ? d.attrs.href : void 0;
    if (!h) return;
    const p = Qoe(h);
    if (p !== void 0 && o?.resolve(p) !== void 0 || !a(h, c.text ?? h)) return;
    if ((l || r) && !i.has(u)) {
      if (i.add(u), s !== void 0 && s !== "seti") n.push(kA.widget(u, _ => Ick(h, _.dom.ownerDocument, s), {
        side: -1,
        key: `citation-icon-${u}`,
        marks: c.marks
      }));else if (r) {
        const _ = r(h);
        _.length > 0 && n.push(kA.widget(u, b => xck(_, b.dom.ownerDocument), {
          side: -1,
          key: `citation-icon-${u}`,
          marks: c.marks
        }));
      }
    }
    const g = c.text ?? "";
    for (let _ = 0; _ < g.length - 1; _++) Ack(g[_]) && n.push(kA.widget(u + _ + 1, b => Rck(b.dom.ownerDocument), {
      side: 1,
      key: `citation-break-${u}-${_}`,
      marks: c.marks
    }));
  }), mM.create(t, n);
}
function Pck(t) {
  const {
      iconProvider: e,
      fileIconVariant: n,
      richLinkPresentationProvider: i,
      isCitation: r,
      onCitationClick: s,
      onLinkClick: o,
      onLinkContextMenu: a
    } = t,
    l = r ?? (d => eot(d)),
    c = d => {
      if (!d.closest("[data-rte-prose-boundary]")) return d.closest("a[href]") ?? void 0;
    },
    u = vGp({
      onLinkContextMenu: a,
      getHref: d => d.closest("a[href]")?.getAttribute("href") ?? void 0,
      getLinkElement: c
    });
  return P0.create({
    name: "citationLinkDecorations",
    addProseMirrorPlugins() {
      return [new J1({
        key: wGp,
        state: {
          init(d, {
            doc: h
          }) {
            return kGp(h, {
              iconProvider: e,
              fileIconVariant: n,
              richLinkPresentationProvider: i,
              checkIsCitation: l
            });
          },
          apply(d, h) {
            return d.docChanged ? kGp(d.doc, {
              iconProvider: e,
              fileIconVariant: n,
              richLinkPresentationProvider: i,
              checkIsCitation: l
            }) : h;
          }
        },
        props: {
          decorations(d) {
            return this.getState(d);
          },
          handleClick(d, h, p) {
            const f = p.target;
            if (!f || !("nodeType" in f) || f.nodeType !== 1) return !1;
            const g = c(f);
            if (!g) return !1;
            const _ = Qoe(g.getAttribute("href") ?? "");
            return _ === void 0 ? (p.preventDefault(), p.stopPropagation(), !0) : o ? (p.preventDefault(), p.stopPropagation(), o(_), !0) : s && g.classList.contains("ui-citation-link") ? (p.preventDefault(), p.stopPropagation(), s(_), !0) : !1;
          },
          handleDOMEvents: u
        }
      })];
    }
  });
}
function Mck(t, e) {
  const n = Qoe(t);
  return n === void 0 || !URL.canParse(n) ? !1 : e.includes(new URL(n).protocol.slice(0, -1));
}
function BKr(t = {}) {
  const {
      detectFilePaths: e = !0,
      detectLinksInCode: n = !0,
      isCitation: i,
      onCitationClick: r,
      onLinkClick: s,
      onLinkContextMenu: o,
      iconProvider: a,
      fileIconVariant: l,
      richLinkPresentationProvider: c,
      openOnClick: u = !1,
      protocols: d = ["http", "https", "mailto", "file"]
    } = t,
    h = {
      detectFilePaths: e,
      isCitation: i,
      openOnClick: u,
      protocols: d
    },
    f = [c ? pGp.configure({
      ...h,
      onCitationClick: r,
      onLinkClick: s,
      richLinkPresentationProvider: c
    }) : OKr.configure(h)];
  return n && f.push(eBa.configure({
    onlyFilePaths: e,
    shouldLinkify: i ?? (e ? g => eot(g) || Mck(g, d) : void 0),
    onLinkClick: s ?? r
  })), (a || l !== void 0 && l !== "seti" || c || r || s || o) && f.push(Pck({
    iconProvider: a,
    fileIconVariant: l,
    richLinkPresentationProvider: c,
    isCitation: i,
    onCitationClick: r,
    onLinkClick: s,
    onLinkContextMenu: o
  })), {
    name: "citationLink",
    extensions: f
  };
}
var wGp,
  Dck = L({
    "index.js"() {
      "use strict";

      E(), Za(), Dy(), wE(), She(), F5r(), xd(), Mkt(), Wmi(), _Gp(), LKr(), mGp(), SGp(), R0(), Zu(), jHe(), uka(), pne(), wGp = new lk("citationLinkDecorations");
    }
  });
function UKr(t) {
  return t.replace(IGp, `
`);
}
function CGp(t) {
  return UKr(t).split(`
`);
}
function Nck(t) {
  return CGp(t).map(n => ({
    tokens: n.length > 0 ? [{
      text: n
    }] : []
  }));
}
function Lck(t, e) {
  let n = "";
  for (const i of t) {
    if (i.text.includes(`
`)) return !1;
    n += i.text;
  }
  return n === e;
}
function Ock(t, e) {
  return !e || e.length === 0 ? t.length > 0 ? [{
    text: t
  }] : [] : Lck(e, t) ? e : t.length > 0 ? [{
    text: t
  }] : [];
}
function Fck(t, e) {
  return t.map((n, i) => ({
    tokens: Ock(n, e[i]?.tokens)
  }));
}
function Bck(t, e) {
  const n = CGp(t),
    i = Fck(n, e),
    r = [];
  let s = 0;
  for (let o = 0; o < n.length; o += 1) {
    const a = i[o] ? i[o].tokens : [];
    for (const l of a) {
      const c = l.text.length;
      if (c === 0) continue;
      const u = [];
      if (l.color && u.push(`color: ${l.color}`), l.fontStyle) {
        l.fontStyle & 1 && u.push("font-style: italic"), l.fontStyle & 2 && u.push("font-weight: bold");
        const d = [];
        l.fontStyle & 4 && d.push("underline"), l.fontStyle & 8 && d.push("line-through"), d.length > 0 && u.push(`text-decoration: ${d.join(" ")}`);
      }
      (u.length > 0 || l.tokenClass) && r.push({
        from: s,
        to: s + c,
        ...(u.length > 0 ? {
          style: u.join("; ")
        } : {}),
        ...(l.tokenClass ? {
          tokenClass: l.tokenClass
        } : {})
      }), s += c;
    }
    o < n.length - 1 && (s += 1);
  }
  return r;
}
function tBa(t, e) {
  return `${e ?? ""}:${t}`;
}
function Uck(t) {
  const e = new Set();
  return t.descendants(n => {
    if (n.type.name !== $Kr) return !0;
    const i = n.attrs.language ?? null;
    return e.add(tBa(UKr(n.textContent), i)), !1;
  }), e;
}
function jck(t, e, n) {
  if (t.size <= e) return;
  let i = t.size - e;
  for (const r of [...t.keys()]) {
    if (i <= 0) break;
    n.has(r) || (t.delete(r), i -= 1);
  }
}
function TGp(t, e) {
  const n = [],
    {
      shouldHighlight: i,
      tokenCache: r,
      requestTokenization: s
    } = e;
  let o = !1;
  return t.descendants((a, l) => {
    if (a.type.name !== $Kr) return !0;
    const c = a.attrs.language ?? null,
      u = UKr(a.textContent);
    if (i && !i(u, c)) return !1;
    const d = tBa(u, c),
      h = r.get(d);
    if (!h) return o = !0, !1;
    r.delete(d), r.set(d, h);
    const p = Bck(u, h);
    for (const f of p) n.push(kA.inline(l + 1 + f.from, l + 1 + f.to, {
      ...(f.style ? {
        style: f.style
      } : {}),
      ...(f.tokenClass ? {
        class: f.tokenClass
      } : {})
    }));
    return !1;
  }), o && s(t), mM.create(t, n);
}
function $ck(t) {
  const {
    tokenizer: e,
    shouldHighlight: n,
    maxCacheEntries: i = EGp,
    asyncDebounceMs: r = 0
  } = t;
  return P0.create({
    name: "codeBlockHighlighting",
    addProseMirrorPlugins() {
      const s = new Map(),
        o = new Map();
      let a = null,
        l = null,
        c = !1,
        u = null;
      const d = () => {
          !a || c || (c = !0, queueMicrotask(() => {
            c = !1, a && a.dispatch(a.state.tr.setMeta(HSi, {
              refresh: !0
            }));
          }));
        },
        h = () => {
          u !== null && (clearTimeout(u), u = null);
        },
        p = () => {
          h();
          for (const S of o.values()) S.abort();
          o.clear(), s.clear();
        },
        f = () => {
          jck(s, i, a ? Uck(a.state.doc) : new Set());
        },
        g = (S, k, w) => {
          if (o.has(S)) return;
          const T = new AbortController();
          o.set(S, T), Promise.resolve(e.tokenize(k, w, {
            signal: T.signal
          })).then(A => {
            T.signal.aborted || (s.set(S, A), f(), d());
          }).catch(() => {
            T.signal.aborted || (s.set(S, Nck(k)), f(), d());
          }).finally(() => {
            o.get(S) === T && o.delete(S);
          });
        },
        _ = S => {
          S.descendants(k => {
            if (k.type.name !== $Kr) return !0;
            const w = k.attrs.language ?? null,
              T = UKr(k.textContent);
            if (n && !n(T, w)) return !1;
            const I = tBa(T, w);
            return s.has(I) || o.has(I) || g(I, T, w), !1;
          });
        },
        b = S => {
          if (r <= 0) {
            _(S);
            return;
          }
          u === null && (u = setTimeout(() => {
            u = null, a && _(a.state.doc);
          }, r));
        };
      return [new J1({
        key: HSi,
        state: {
          init(S, k) {
            return {
              decorations: TGp(k.doc, {
                shouldHighlight: n,
                tokenCache: s,
                requestTokenization: b
              })
            };
          },
          apply(S, k, w, T) {
            const I = S.getMeta(HSi);
            return !S.docChanged && !I?.refresh ? k : {
              decorations: TGp(T.doc, {
                shouldHighlight: n,
                tokenCache: s,
                requestTokenization: b
              })
            };
          }
        },
        props: {
          decorations(S) {
            return HSi.getState(S)?.decorations ?? null;
          }
        },
        view(S) {
          return a = S, l = e.onDidChange?.(() => {
            p(), d();
          }) ?? null, b(S.state.doc), {
            destroy() {
              l?.dispose(), l = null, a = null, p();
            }
          };
        }
      })];
    }
  });
}
function jKr(t) {
  return {
    name: "code-block-highlight",
    extensions: [$ck(t)]
  };
}
var $Kr,
  EGp,
  IGp,
  HSi,
  Hck = L({
    "CodeBlockHighlightPlugin.js"() {
      "use strict";

      E(), wE(), She(), R0(), pne(), Dy(), $Kr = "codeBlock", EGp = 100, IGp = /\r\n/g, HSi = new lk("codeBlockHighlighting");
    }
  }),
  FGt,
  Wck = L({
    "rte-page-ink.stylex.js"() {
      "use strict";

      E(), FGt = {
        ink: "var(--rte-page-ink, var(--cursor-text-primary))",
        inkSecondary: "var(--rte-page-ink-secondary, var(--cursor-text-secondary))",
        inkTertiary: "var(--rte-page-ink-tertiary, var(--cursor-text-tertiary))",
        hairlineSubtle: "var(--rte-page-hairline-subtle, var(--cursor-stroke-tertiary))",
        hairline: "var(--rte-page-hairline, var(--cursor-stroke-secondary))",
        fill: "var(--rte-page-fill, var(--cursor-bg-secondary))"
      };
    }
  });
import { jsxs as Gck, jsx as xGp } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as qck } from "./react-runtime/react/esm-compiler-runtime-production.js";
function zck(t) {
  const e = qck(2),
    {
      message: n
    } = t;
  let i;
  return e[0] !== n ? (i = Gck("div", {
    className: "ui-1j6dyjg ui-1d3mw78 ui-1rrbmv7",
    children: ["Could not render: ", n]
  }), e[0] = n, e[1] = i) : i = e[1], i;
}
function Vck(t, e) {
  let n;
  try {
    n = JSON.parse(t);
  } catch (i) {
    return {
      ok: !1,
      message: i instanceof Error ? i.message : "invalid JSON"
    };
  }
  return e(n) ? {
    ok: !0,
    value: n
  } : {
    ok: !1,
    message: "the data does not fit this block"
  };
}
function AGp(t) {
  if (SP(t)) try {
    return FGp.has(new URL(t).protocol) ? t : void 0;
  } catch {
    return;
  }
}
function RGp(t) {
  try {
    const e = new URL(t);
    return e.protocol === "https:" || e.protocol === "http:" || e.protocol === "data:";
  } catch {
    return !1;
  }
}
function tot(t, e) {
  return function ({
    source: i
  }) {
    const r = Vck(i, t);
    return r.ok ? xGp(e, {
      data: r.value
    }) : xGp(zck, {
      message: r.message
    });
  };
}