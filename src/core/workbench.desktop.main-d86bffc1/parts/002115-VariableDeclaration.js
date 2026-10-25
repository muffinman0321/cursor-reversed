var uep,
  Clr,
  dep,
  e9o,
  t9o,
  Tlr,
  aj,
  v0 = W({
    "react-bridge.js"() {
      "use strict";

      I(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), mi(), ti(), Jt(), Nbe(), ro(), ii(), we(), qn(), El(), fv(), oXt(), hlr(), Yw(), AW_(), OW_(), Mrt(), HW_(), QW_(), ho(), mEt(), uep = Et("<div>"), hXt(), Clr = !1, dep = 8, e9o = new WeakMap(), t9o = new WeakMap(), Tlr = new WeakMap(), aj = e => {
        const t = gk(WEe),
          n = t?.window;
        let i,
          r,
          s,
          o,
          a = !1,
          c,
          l,
          u;
        const h = () => J5o(Drt.createElement(e.reactComponent, e.reactProps), t?.instantiationService, e.portalRoot),
          p = () => {
            if (!i) return;
            const f = i,
              v = h();
            wlr(() => {
              f.render(v);
            });
          },
          g = f => {
            const v = n ?? f.ownerDocument.defaultView ?? rn,
              b = N5o.get(v),
              y = b ?? (e.sharedRoot === !0 ? lep(v, t?.instantiationService) : void 0);
            y ? (o = y, a = b === void 0, yr(() => {
              s = y.register(e.reactComponent, e.reactProps, f, e.portalRoot), c = e.reactProps, l = e.reactComponent, u = e.portalRoot;
            }), a && Z5o(y)) : (i = X5o.createRoot(f, {
              onUncaughtError: Q5o
            }), e.deferStandaloneInitialRenderUntilMount === !0 ? r = f : yr(() => {
              p(), c = e.reactProps, l = e.reactComponent, u = e.portalRoot;
            }));
          };
        return il(() => {
          !i || !r || yr(() => {
            p(), c = e.reactProps, l = e.reactComponent, u = e.portalRoot;
          });
        }), sn(xv(() => [e.reactComponent, e.reactProps, e.portalRoot], () => {
          const f = e.reactComponent !== l,
            v = !vG_(e.reactProps, c),
            b = e.portalRoot !== u;
          if (f || v || b) if (l = e.reactComponent, c = e.reactProps, u = e.portalRoot, s && o) {
            const y = s,
              w = e.reactComponent,
              E = e.reactProps,
              x = e.portalRoot;
            o.batch(() => {
              y.update(w, E, x);
            }), a && Z5o(o);
          } else p();
        }, {
          defer: !0
        })), Rn(() => {
          if (s) s.dispose(), s = void 0, o = void 0;else if (i) {
            const f = i;
            i = void 0, r = void 0, queueMicrotask(() => {
              f.unmount();
            });
          }
          c = void 0, l = void 0, u = void 0;
        }), (() => {
          var f = uep();
          return ou(v => g(v), f), Dn(v => {
            var b = e.class,
              y = {
                display: "contents",
                ...e.style
              };
            return b !== v.e && Ki(f, v.e = b), v.t = Oa(f, y, v.t), v;
          }, {
            e: void 0,
            t: void 0
          }), f;
        })();
      };
    }
  }),
  yT = W({
    "api.js"() {
      "use strict";

      I(), xy(), xy(), xy(), xy(), xy(), xy(), xy(), xy(), xy(), xy(), xy(), xy(), xy(), xy(), xy(), xy();
    }
  });
function wG_(e) {
  const t = e.textContent;
  if (t !== null) {
    const n = e.getAttribute("data-mention-key") || void 0,
      i = e.getAttribute("data-typeahead-type"),
      r = e.getAttribute("data-mention-metadata");
    let s = e.getAttribute("data-mention-name");
    s || (s = t.startsWith("@") ? t.slice(1) : t);
    let o = t;
    const a = i;
    o.startsWith("@") && (a === Xr.folder || a === Xr.file || a === Xr.terminal || a === Xr.terminal_selection || a === Xr.git_diff || a === Xr.link || a === Xr.mcp_attachment || a === Xr.browser || a === Xr.agent_store) && (o = o.slice(1));
    let c;
    if (r) try {
      c = JSON.parse(r);
    } catch {
      c = void 0;
    }
    const l = new Lrt(s, void 0, o, void 0, a, c, n);
    return l.setMode("segmented").toggleDirectionless(), {
      node: l
    };
  }
  return null;
}
function hep(e) {
  return typeof e == "object" && e !== null && "case" in e ? e.case : e;
}
function CG_(e) {
  if (e === Xr.link || e === Xr.file || e === Xr.cursor_command || e === Xr.pr_diff || e === Xr.git_pr || e === Xr.current_pr || e === Xr.mcp_attachment || e === "cursor_skill" || e === "subagent") return {
    cursor: "pointer"
  };
}
function pep() {
  const e = document.createElement("i");
  return e.className = "codicon codicon-close", e.setAttribute("data-mention-remove", "true"), e.setAttribute("role", "button"), e.setAttribute("tabindex", "0"), e.setAttribute("aria-label", k(11406, null)), e;
}
function QZ(e, t, n) {
  const i = document.createDocumentFragment(),
    r = document.createElement("span");
  r.className = n ? `mention-codicon-wrapper ${n}` : "mention-codicon-wrapper";
  const s = document.createElement("i");
  s.className = `codicon ${e}`;
  const o = document.createElement("span");
  return o.textContent = t, r.appendChild(s), r.appendChild(o), r.appendChild(pep()), i.appendChild(r), i;
}
function mep(e, t) {
  const n = document.createElement("span");
  n.className = "show-file-icons";
  const i = document.createElement("span");
  i.className = "mention-file-wrapper";
  const r = document.createElement("span");
  r.className = "mention-file-icon-container", r.appendChild(e);
  const s = document.createElement("span");
  return s.textContent = t, i.appendChild(r), i.appendChild(s), i.appendChild(pep()), n.appendChild(i), n;
}
function TG_({
  fileName: e,
  iconName: t,
  iconStyle: n,
  iconColor: i
}) {
  const r = document.createElement("i");
  return r.className = "cursor-icon ui-icon mention-file-icon", r.dataset.iconName = t, r.style.setProperty("--cursor-icon-content", `"${Aee(t, n)}"`), r.style.setProperty("--icon-size", "12px"), r.style.color = tEn(i), r.setAttribute("aria-hidden", "true"), mep(r, e);
}
function EG_() {
  const e = ua(),
    t = e.document.querySelector(".monaco-workbench");
  if (t && t instanceof e.HTMLElement) return t.classList.contains("file-icons-enabled");
  const n = e.document.createElement("span");
  n.className = "show-file-icons", n.style.position = "absolute", n.style.width = "0", n.style.height = "0", n.style.overflow = "hidden";
  const i = e.document.createElement("span");
  i.className = "monaco-icon-label file-icon", n.appendChild(i), e.document.body.appendChild(n);
  const r = e.getComputedStyle(i, "::before"),
    s = r.getPropertyValue("background-image"),
    o = r.getPropertyValue("-webkit-mask-image") || r.getPropertyValue("mask-image"),
    a = s !== "" && s !== "none" || o !== "" && o !== "none";
  return e.document.body.removeChild(n), a;
}
function GEe(e, t, n, i, r, s, o, a, c) {
  const l = {
      selection: r || void 0,
      selectedOption: o || void 0
    },
    u = new Lrt(e, t, c, n, i, l, s, a);
  return u.setMode("segmented").toggleDirectionless(), u;
}
function Prt(e) {
  return e instanceof Lrt;
}
var n9o,
  i9o,
  Lrt,
  Nrt = W({
    "MentionNode.js"() {
      "use strict";

      I(), mi(), yT(), i4(), VY(), Jt(), ut(), n9o = "background-color: var(--ai-input-mention-background, var(--cursor-bg-blue-secondary)); color: var(--cursor-text-link)", i9o = "background-color: var(--ai-input-mention-background, var(--cursor-bg-yellow-secondary)); color: var(--cursor-text-yellow-primary)", Lrt = class cZm extends fLe {
        static getType() {
          return "mention";
        }
        static clone(t) {
          const n = new cZm(t.__mention, t.__contextIntent, t.__text, t.__key, t.typeaheadType, t.metadata, t.storedKey, t.source);
          return n.__presentationFileIconVariant = t.__presentationFileIconVariant, n;
        }
        static importJSON(t) {
          const n = GEe(t.mentionName, t.contextIntent ? njt.fromJsonString(t.contextIntent) : void 0, void 0, t.typeaheadType, void 0, t.storedKey, void 0, t.source, t.text);
          if (t.typeaheadType === Xr.folder && t.text) {
            const i = t.text.endsWith("/") ? t.text.slice(0, -1).replace(/^@/, "") : t.text.replace(/^@/, "");
            n.setTextContent(i);
          } else if (t.typeaheadType === Xr.file || t.typeaheadType === Xr.terminal || t.typeaheadType === Xr.terminal_selection || t.typeaheadType === Xr.link || t.typeaheadType === Xr.mcp_attachment || t.typeaheadType === Xr.git_diff || t.typeaheadType === Xr.git_pr || t.typeaheadType === Xr.current_pr || t.typeaheadType === Xr.browser || t.typeaheadType === Xr.agent_store) {
            let i = t.text ? t.text.replace(/^@/, "") : t.text;
            t.typeaheadType === Xr.git_diff && i && (i = i.replace(/\s*\(Diff with Main\)\s*$/i, ""), n.metadata = n.metadata ?? {}, n.metadata.hoverText = n.metadata.hoverText ?? "Diff with Main"), n.setTextContent(i);
          } else n.setTextContent(t.text);
          return n.setFormat(t.format), n.setDetail(t.detail), n.setMode(t.mode), n.setStyle(t.style), n.metadata = t.metadata, t.typeaheadType && (n.typeaheadType = t.typeaheadType), n;
        }
        constructor(t, n, i, r, s, o, a, c) {
          const l = FEi(s),
            u = i ?? (s === Xr.folder || s === Xr.file || s === Xr.terminal || s === Xr.terminal_selection || s === Xr.git_diff || s === Xr.link || s === Xr.mcp_attachment || s === Xr.browser || s === Xr.agent_store ? t : (l ? "/" : "@") + t);
          super(u, r), this.storedKey = a ?? this.__key, this.__mention = t, this.__contextIntent = n, this.metadata = o, this.typeaheadType = s, this.source = c, this.__presentationFileIconVariant = "seti";
        }
        exportJSON() {
          return {
            ...super.exportJSON(),
            text: this.__text,
            mentionName: this.__mention,
            contextIntent: this.__contextIntent?.toJsonString(),
            type: "mention",
            typeaheadType: this.typeaheadType,
            storedKey: this.storedKey,
            version: 1,
            metadata: this.metadata,
            source: this.source
          };
        }
        setContextIntent(t) {
          const n = this.getWritable();
          n.__contextIntent = t;
        }
        getContextIntent() {
          return this.getLatest().__contextIntent;
        }
        setPresentationFileIconVariant(t) {
          const n = this.getWritable();
          return n.__presentationFileIconVariant = t, n;
        }
        updateDOM(t, n, i) {
          return t.__presentationFileIconVariant !== this.__presentationFileIconVariant ? !0 : super.updateDOM(t, n, i);
        }
        createDOM(t) {
          const n = FEi(this.typeaheadType),
            i = xJg(this.typeaheadType),
            r = zul(this.typeaheadType),
            s = AJg(this.typeaheadType),
            o = this.typeaheadType === Xr.folder,
            a = this.typeaheadType === Xr.file,
            c = this.typeaheadType === "ui-element",
            l = this.typeaheadType === Xr.terminal || this.typeaheadType === Xr.terminal_selection,
            u = this.typeaheadType === Xr.link,
            h = this.typeaheadType === Xr.mcp_attachment,
            p = this.typeaheadType === Xr.git_diff || this.typeaheadType === "diffs",
            g = super.createDOM(t);
          if (this.source === "editor.cmdk") return g.style.cssText = n ? i9o : n9o, g.className = "mention mention-plain", g.setAttribute("contenteditable", "false"), g.textContent = this.getTextContent(), g;
          if (g.style.cssText = n ? i9o : n9o, g.className = "mention", g.setAttribute("contenteditable", "false"), o && (g.textContent = "", g.appendChild(QZ("codicon-folder-two", this.__mention))), a) {
            const M = eEn({
              filenameOrExt: this.__mention,
              preferred: this.__presentationFileIconVariant
            });
            if (M.variant !== "seti") g.textContent = "", g.appendChild(TG_({
              fileName: this.__mention,
              iconName: M.iconName,
              iconStyle: M.style,
              iconColor: M.color
            }));else if (EG_()) {
              let L = this.metadata?.iconClasses;
              (!L || !Array.isArray(L)) && (L = ["file-icon"]);
              const O = document.createElement("span");
              O.className = ["monaco-icon-label", "mention-file-icon", "mention-file-icon-theme", "height-override-important", ...L].join(" "), g.textContent = "", g.appendChild(mep(O, this.__mention));
            } else g.textContent = "", g.appendChild(QZ("codicon-file", this.__mention));
          }
          if (c) {
            const D = (this.__text !== void 0 ? this.__text : this.__mention).match(/<\s*([a-zA-Z0-9-]+)/),
              L = D ? `<${D[1]}>` : this.__text && !this.__text.startsWith("<") ? this.__text : "<element>";
            g.textContent = "";
            const O = QZ("codicon-inspect", L, "mention-ui-element"),
              F = O.firstChild;
            F.setAttribute("data-mention-name", this.__mention), F.setAttribute("data-mention-key", this.__key), F.setAttribute("data-typeahead-type", "ui-element"), g.appendChild(O);
          }
          if (l && (g.textContent = "", g.appendChild(QZ("codicon-terminal", this.__mention))), u) if (g.textContent = "", this.__mention.startsWith("file://") && this.__mention.toLowerCase().endsWith(".pdf")) {
            const D = this.__mention.replace(/^file:\/\//, "");
            g.appendChild(QZ("codicon-file-pdf", D));
          } else {
            let D = this.__mention.replace(/^https?:\/\//, "").replace(/\/$/, "");
            g.appendChild(QZ("codicon-link", D));
          }
          if (h && (g.textContent = "", g.appendChild(QZ("codicon-attach", this.__mention))), p && (g.textContent = "", g.appendChild(QZ("codicon-git-branch", this.__mention))), this.typeaheadType === Xr.doc && (g.textContent = "", g.appendChild(QZ("codicon-book", this.__mention))), this.typeaheadType === Xr.playwright_mcp && (g.textContent = "", g.appendChild(QZ("codicon-globe", this.__mention))), this.typeaheadType === Xr.browser && (g.textContent = "", g.appendChild(QZ("codicon-globe", this.__mention, "mention-browser-selection"))), this.typeaheadType === Xr.agent_store && (g.textContent = "", g.appendChild(QZ("codicon-package", this.__mention))), this.typeaheadType === "console-log" && (g.textContent = "", g.appendChild(QZ("codicon-terminal", this.__mention))), this.typeaheadType === "browser-changes") {
            const M = this.__text || this.__mention;
            g.textContent = "", g.appendChild(QZ("codicon-inspect", M, "mention-browser-changes"));
          }
          if (this.typeaheadType === Xr.pr_diff && (g.textContent = "", g.appendChild(QZ("codicon-git-pull-request", this.__mention))), (this.typeaheadType === Xr.git_pr || this.typeaheadType === Xr.current_pr) && (g.textContent = "", g.appendChild(QZ("codicon-git-pull-request", this.__mention))), this.typeaheadType) {
            const M = hep(this.typeaheadType),
              D = CG_(M);
            if (D) for (const [L, O] of Object.entries(D)) g.style[L] = O;
            (M === Xr.link || M === Xr.file || M === Xr.folder || M === Xr.cursor_command || M === Xr.pr_diff || M === Xr.git_pr || M === Xr.current_pr || M === Xr.mcp_attachment || M === "cursor_skill" || M === "subagent" || M === Xr.playwright_mcp || M === Xr.agent_store) && g.classList.add("mention-clickable"), g.setAttribute("data-mention-name", this.__mention), g.setAttribute("data-mention-key", this.__key), g.setAttribute("data-typeahead-type", M);
          }
          return g;
        }
        exportDOM() {
          const t = document.createElement("span"),
            n = this.typeaheadType,
            i = n === Xr.folder || n === Xr.file || n === Xr.terminal || n === Xr.terminal_selection || n === Xr.git_diff || n === Xr.agent_store ? `@${this.__text}` : this.__text;
          if (t.setAttribute("data-mention-key", this.storedKey), t.setAttribute("data-lexical-mention", "true"), t.setAttribute("data-mention-name", this.__mention), this.typeaheadType) {
            const r = hep(this.typeaheadType);
            t.setAttribute("data-typeahead-type", r);
          }
          if (this.metadata) {
            const r = this.metadata,
              s = {
                iconClasses: r.iconClasses || void 0,
                selection: r.selection || void 0,
                selectedOption: void 0,
                hoverText: r.hoverText || void 0,
                uiElementData: r.uiElementData || void 0,
                consoleLogData: r.consoleLogData || void 0,
                prUrl: r.prUrl || void 0,
                filePath: r.filePath || void 0,
                startLine: r.startLine,
                endLine: r.endLine,
                agentStore: r.agentStore || void 0
              },
              o = JSON.stringify(s);
            t.setAttribute("data-mention-metadata", o);
          }
          return t.textContent = i, {
            element: t
          };
        }
        getTextContent() {
          const t = this.typeaheadType;
          return t === "ui-element" ? this.__mention : t === "browser-changes" ? this.metadata?.llmText ?? this.__mention : t === Xr.mcp_attachment ? this.metadata?.hoverText ?? this.__mention : this.typeaheadType === Xr.folder || this.typeaheadType === Xr.file || this.typeaheadType === Xr.terminal || this.typeaheadType === Xr.terminal_selection || this.typeaheadType === Xr.git_diff || this.typeaheadType === Xr.git_pr || this.typeaheadType === Xr.current_pr || this.typeaheadType === Xr.agent_store ? `@${this.__text}` : super.getTextContent();
        }
        isSegmented() {
          return !1;
        }
        static importDOM() {
          return {
            span: t => t.hasAttribute("data-lexical-mention") ? {
              conversion: wG_,
              priority: 1
            } : null
          };
        }
        isTextEntity() {
          return !0;
        }
        isToken() {
          return !0;
        }
      };
    }
  }),
  IG_ = W({
    "checkbox.css"() {}
  }),
  gep,
  z$e,
  Elr = W({
    "checkbox.js"() {
      "use strict";

      I(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), ti(), IG_(), gep = Et("<div role=checkbox>"), z$e = e => {
        const t = He(() => e.size || "medium"),
          n = i => {
            (i.key === " " || i.key === "Enter") && (i.preventDefault(), e.onChange(!e.value));
          };
        return (() => {
          var i = gep();
          return ou(r => {
            e.elementRef && e.elementRef(r);
          }, i), i.addEventListener("keydown", r => {
            e.tabFocusable && n(r);
          }), i.addEventListener("click", r => {
            r.stopPropagation(), e.onChange(!e.value);
          }), Dn(r => {
            var s = `cursor-setting-value-checkbox codicon codicon-check${e.value ? " checked" : ""} ${t()} ${e.highlightedBorder ? "highlighted-border" : ""} ${e.noBackground ? "no-background" : ""} ${e.filled ? "filled" : ""} outline-hidden`,
              o = e.value,
              a = e.ariaLabel,
              c = e.ariaLabelledBy,
              l = e.ariaDescribedBy,
              u = e.style,
              h = e.tabFocusable ? 0 : void 0;
            return s !== r.e && Ki(i, r.e = s), o !== r.t && Bs(i, "aria-checked", r.t = o), a !== r.a && Bs(i, "aria-label", r.a = a), c !== r.o && Bs(i, "aria-labelledby", r.o = c), l !== r.i && Bs(i, "aria-describedby", r.i = l), r.n = Oa(i, u, r.n), h !== r.s && Bs(i, "tabindex", r.s = h), r;
          }, {
            e: void 0,
            t: void 0,
            a: void 0,
            o: void 0,
            i: void 0,
            n: void 0,
            s: void 0
          }), i;
        })();
      };
    }
  });
function $a(e, t) {
  const [n, i] = $t(e.get(t));
  return Rn(e.sub(t, () => i(() => e.get(t)))), n;
}
var b_ = W({
  "jotaiSolidBridge.js"() {
    "use strict";

    I(), ti();
  }
});
function yae(e = null) {
  const [t, n] = $t(e);
  return [t, o => {
    n(() => o);
  }, () => {
    n(() => null);
  }, () => {
    n(o => o ? null : e);
  }];
}
function fep(e, t, n = 100, i = () => !1) {
  const r = xr();
  let s,
    o = !1;
  const a = l => {
      const u = e();
      u && (u.contains(l.target) || t(l));
    },
    c = () => {
      s !== void 0 && (clearTimeout(s), s = void 0), o && r.window?.document && (r.window.document.removeEventListener("mouseup", a), o = !1);
    };
  return sn(() => {
    if (i()) {
      c();
      return;
    }
    const l = () => {
      r.window?.document && (r.window.document.addEventListener("mouseup", a), o = !0);
    };
    c(), il(() => {
      n > 0 ? s = setTimeout(l, n) : l();
    }), Rn(c);
  }), c;
}
var Sae = W({
    "hooks.js"() {
      "use strict";

      I(), ti(), ho();
    }
  }),
  xG_ = W({
    "menu.css"() {}
  });
function i8n(e) {
  return EN.fromLeftTopRightBottom(e.left, e.top, e.right, e.bottom);
}
function vep(e) {
  return Cep[e] ?? e;
}
function _ep(e) {
  return Tep[e] ?? e;
}
function AG_(e, t, n) {
  let i = e;
  const r = kep[i] ?? "top",
    s = t.above >= n.height,
    o = t.below >= n.height;
  r === "top" ? !o && (s || t.above > t.below) && (i = vep(i)) : r === "bottom" && !s && (o || t.below > t.above) && (i = vep(i));
  const a = wep[i] ?? "left",
    c = t.left >= n.width,
    l = t.right >= n.width;
  return a === "left" ? !l && (c || t.left > t.right) && (i = _ep(i)) : a === "right" && !c && (l || t.right > t.left) && (i = _ep(i)), i;
}
function Ilr(e, t, n) {
  let i = e.x,
    r = e.y;
  switch (t) {
    case "top":
      i -= n.width / 2;
      break;
    case "bottom":
      i -= n.width / 2, r -= n.height;
      break;
    case "left":
      r -= n.height / 2;
      break;
    case "right":
      i -= n.width, r -= n.height / 2;
      break;
    case "top-right":
      i -= n.width;
      break;
    case "bottom-left":
      r -= n.height;
      break;
    case "bottom-right":
      i -= n.width, r -= n.height;
      break;
    case "top-left":
    default:
      break;
  }
  return {
    x: i,
    y: r
  };
}
function RG_(e) {
  switch (e) {
    case "top":
      return "translateX(-50%)";
    case "bottom":
      return "translateX(-50%) translateY(-100%)";
    case "left":
      return "translateY(-50%)";
    case "right":
      return "translateX(-100%) translateY(-50%)";
    case "top-right":
      return "translateX(-100%)";
    case "bottom-left":
      return "translateY(-100%)";
    case "bottom-right":
      return "translateX(-100%) translateY(-100%)";
    case "top-left":
    default:
      return "";
  }
}
function MG_(e, t) {
  const n = Math.max(t.left, 0),
    i = Math.max(t.right, 0),
    r = Math.max(t.top, 0),
    s = Math.max(t.bottom, 0);
  return EN.fromLeftTopRightBottom(e.left + n, e.top + r, e.right - i, e.bottom - s);
}
function DG_(e, t, n) {
  return {
    above: e.y - t.top - n,
    below: t.bottom - e.y - n,
    left: e.x - t.left - n,
    right: t.right - e.x - n
  };
}
function PG_(e, t, n, i, r) {
  const s = Ilr(e, i, t),
    o = EN.fromLeftTopWidthHeight(s.x, s.y, t.width, t.height),
    a = n.withMargin(-r),
    c = o.moveToBeContainedIn(a);
  return {
    x: e.x + (c.left - s.x),
    y: e.y + (c.top - s.y)
  };
}
function LG_(e, t, n, i, r) {
  const s = Ilr(e, r, t),
    {
      rect: o,
      direction: a,
      margin: c
    } = n;
  if (a === "horizontal") {
    if (s.x < o.right + c) return {
      ...e,
      x: o.left - c - t.width + (e.x - s.x)
    };
    if (s.x + t.width > o.left - c) return {
      ...e,
      x: o.right + c + (e.x - s.x)
    };
  } else if (a === "vertical") {
    const l = o.top - i.top - c,
      u = i.bottom - o.bottom - c,
      h = l >= t.height,
      p = u >= t.height;
    return p && !h || p && h && u >= l || !p && !h && u >= l ? {
      ...e,
      y: o.bottom + c + (e.y - s.y)
    } : {
      ...e,
      y: o.top - c - t.height + (e.y - s.y)
    };
  }
  return e;
}
function NG_(e, t, n, i, r) {
  const s = Ilr(e, r, t),
    {
      rect: o,
      margin: a
    } = n,
    c = o.left - i.left,
    l = i.right - o.right,
    u = o.top - i.top,
    h = i.bottom - o.bottom;
  return c >= t.width + a * 2 ? {
    ...e,
    x: o.left - a - t.width + (e.x - s.x)
  } : l >= t.width + a * 2 ? {
    ...e,
    x: o.right + a + (e.x - s.x)
  } : u >= t.height + a * 2 ? {
    ...e,
    y: o.top - a - t.height + (e.y - s.y)
  } : h >= t.height + a * 2 ? {
    ...e,
    y: o.bottom + a + (e.y - s.y)
  } : e;
}
function OG_(e, t, n, i, r) {
  const s = Ilr(e, r, t),
    o = EN.fromLeftTopWidthHeight(s.x, s.y, t.width, t.height),
    a = n.withMargin(i);
  return o.intersect(a) !== void 0;
}
function FG_(e, t) {
  const {
    menuRect: n,
    overflowRect: i,
    isRelative: r,
    parentRect: s,
    marginToOverflow: o,
    anchor: a
  } = e;
  let {
    position: c
  } = e;
  const l = {
    ...c
  };
  r && s && (l.x += s.left, l.y += s.top);
  const u = DG_(l, i, o),
    h = {
      width: n.width,
      height: n.height
    },
    p = AG_(a, u, h);
  let g = PG_(l, h, i, p, o),
    f = 0,
    v = !0;
  for (; v && f < Sep;) {
    v = !1, f++;
    for (const b of t) if (OG_(g, h, b.rect, b.margin, p)) {
      const y = {
        ...g
      };
      b.direction === "horizontal" || b.direction === "vertical" ? g = LG_(g, h, b, i, p) : g = NG_(g, h, b, i, p), (y.x !== g.x || y.y !== g.y) && (v = !0);
    }
  }
  return r && s && (g = {
    x: g.x - s.left,
    y: g.y - s.top
  }), {
    position: g,
    anchor: p
  };
}
var bep,
  r9o,
  yep,
  Sep,
  kep,
  wep,
  Cep,
  Tep,
  Eep = W({
    "positioningUtils.js"() {
      "use strict";

      I(), Fet(), bep = 2548, r9o = 2, yep = 300, Sep = 10, kep = {
        top: "top",
        bottom: "bottom",
        left: "center",
        right: "center",
        "top-left": "top",
        "top-right": "top",
        "bottom-left": "bottom",
        "bottom-right": "bottom"
      }, wep = {
        top: "center",
        bottom: "center",
        left: "left",
        right: "right",
        "top-left": "left",
        "top-right": "right",
        "bottom-left": "left",
        "bottom-right": "right"
      }, Cep = {
        top: "bottom",
        bottom: "top",
        "top-left": "bottom-left",
        "top-right": "bottom-right",
        "bottom-left": "top-left",
        "bottom-right": "top-right",
        left: "left",
        right: "right"
      }, Tep = {
        left: "right",
        right: "left",
        "top-left": "top-right",
        "top-right": "top-left",
        "bottom-left": "bottom-right",
        "bottom-right": "bottom-left",
        top: "top",
        bottom: "bottom"
      };
    }
  });
function BG_(e) {
  const t = xr(),
    [n, i] = $t(void 0),
    [r, s] = $t(e.positioningProps.anchor ?? "top-left"),
    o = He(() => {
      const c = t.window,
        l = e.positioningProps.overflowRoot ?? c.document.body,
        u = EN.fromLeftTopWidthHeight(0, 0, c.innerWidth, c.innerHeight),
        h = i8n(l?.getBoundingClientRect() ?? new DOMRect(0, 0, 0, 0)),
        g = !e.positioningProps.overflowRoot || l === c.document.body || l === c.document.documentElement || l === c.document.scrollingElement ? u : h.intersect(u) ?? u,
        f = t.workbenchLayoutService?.getWorkbenchInsets?.(),
        v = {
          left: f?.left ?? 0,
          right: f?.right ?? 0,
          top: f?.top ?? 0,
          bottom: f?.bottom ?? 0
        };
      return MG_(g, v);
    }),
    a = () => {
      const c = e.position();
      if (!c) {
        i(void 0);
        return;
      }
      const l = e.positioningProps.preventOverflow ?? !0,
        u = e.positioningProps.anchor ?? "top-left",
        h = e.positioningProps.isRelative ?? !1,
        p = e.positioningProps.marginToOverflowRoot ?? r9o,
        g = e.positioningProps.marginToNonBlockingRoot ?? r9o,
        f = e.positioningProps.nonBlockingDirection ?? "vertical";
      if (!l) {
        i(c), s(u);
        return;
      }
      const v = e.menuRef(),
        b = v?.getBoundingClientRect(),
        y = b ? i8n(b) : EN.fromLeftTopWidthHeight(0, 0, 0, 0),
        w = [];
      if (e.positioningProps.nonBlockingRoot) {
        const M = t.window,
          D = typeof e.positioningProps.nonBlockingRoot == "string" ? M.document.querySelector(e.positioningProps.nonBlockingRoot)?.getBoundingClientRect() : e.positioningProps.nonBlockingRoot.getBoundingClientRect();
        D && w.push({
          rect: i8n(D),
          direction: f,
          margin: g
        });
      }
      const E = e.additionalCollisionRects?.() ?? [];
      for (const M of E) w.push({
        rect: i8n(M),
        direction: void 0,
        margin: g
      });
      const x = h && v?.parentElement ? i8n(v.parentElement.getBoundingClientRect()) : void 0,
        A = FG_({
          position: c,
          anchor: u,
          menuRect: y,
          overflowRect: o(),
          isRelative: h,
          parentRect: x,
          marginToOverflow: p
        }, w);
      i(A.position), s(A.anchor);
    };
  return il(() => {
    const c = e.menuRef();
    if (!c) return;
    const l = new ResizeObserver(() => {
      a();
    });
    l.observe(c), Rn(() => l.disconnect());
  }), sn(xv(() => [e.position(), e.positioningProps.anchor], a)), {
    actualPosition: n,
    actualAnchor: r,
    recalculate: a
  };
}
var UG_ = W({
  "useMenuPosition.js"() {
    "use strict";

    I(), ti(), Fet(), ho(), Eep();
  }
});
function r8n(e) {
  const t = xr();
  let n,
    i = !1;
  const r = He(() => e.additionalCollisionRects?.() ?? []),
    {
      actualPosition: s,
      actualAnchor: o
    } = BG_({
      position: () => e.position,
      menuRef: () => n,
      additionalCollisionRects: r,
      positioningProps: e
    });
  sn(() => {
    e.reactiveCloser && i && e.close();
  }), il(() => {
    i = !0, e.reactiveCloser !== void 0 && (t.uiOverlayService.incrementComposerDropdownMenuOpenCount(), Rn(() => {
      t.uiOverlayService.decrementComposerDropdownMenuOpenCount();
    }));
  }), sn(() => {
    e.shouldAutoFocus && n?.focus();
  }), sn(() => {
    const c = e.close,
      l = u => {
        u.key === "Escape" && (u.preventDefault(), u.stopPropagation(), c());
      };
    t.window.document.addEventListener("keydown", l), Rn(() => {
      t.window.document.removeEventListener("keydown", l);
    });
  }), fep(() => n, c => {
    if (!c || !e.strictNonBlockingRoot && e.nonBlockingRoot && (typeof e.nonBlockingRoot == "string" ? t.window.document.querySelector(e.nonBlockingRoot) : e.nonBlockingRoot)?.contains(c.target)) return;
    if (e.allowedOutsideClickElements) for (const u of e.allowedOutsideClickElements) {
      const h = t.window.document.querySelectorAll(u);
      if (Array.from(h).some(g => g.contains(c.target))) return;
    }
    if (e.preventClickOutsideClose?.()) return;
    n?.querySelector(".toolcall-human-review-menu")?.getAttribute?.("data-blocking-run-command") === "true" || e.close(!0);
  }, yep);
  const a = (() => {
    var c = s9o();
    return ou(l => {
      e.setRef?.(l), n = l;
    }, c), Boe(c, Fk(e, {
      get class() {
        return (e.animationType === "scale" ? "scale-in-fast" : e.animationType === "fade" ? "fade-in-fast" : "") + (e.class ? ` ${e.class}` : "");
      },
      get style() {
        return {
          "box-sizing": "border-box",
          "border-radius": "6px",
          "background-color": "var(--vscode-dropdown-background)",
          border: "1px solid var(--vscode-dropdown-border)",
          "align-items": "stretch",
          "font-size": "10px",
          display: "flex",
          "flex-direction": "column",
          position: e.isRelative ? "absolute" : "fixed",
          visibility: s() ? "visible" : "hidden",
          top: s() ? `${s().y}px` : void 0,
          left: s() ? `${s().x}px` : void 0,
          transform: RG_(o()) || void 0,
          "transform-origin": o().replace("-", " "),
          width: typeof e.width == "number" ? `${e.width}px` : e.width,
          height: typeof e.height == "number" ? `${e.height}px` : e.height,
          "box-shadow": "0px 16px 23px 0px rgba(0, 0, 0, 0.10)",
          padding: "2px",
          gap: "0px",
          "z-index": bep + (e.zIndexModifier ?? 0),
          ...(typeof e.style == "string" ? {} : e.style ?? {})
        };
      }
    }), !1, !0), Fe(c, () => e.children), c;
  })();
  return [_e(Dt, {
    get when() {
      return e.shouldUseBackdrop ?? !1;
    },
    get children() {
      var c = s9o();
      return c.addEventListener("click", () => e.close()), Dn(l => Oa(c, {
        "z-index": 100 + (e.zIndexModifier ?? 0) - 1,
        position: "fixed",
        top: 0,
        left: 0,
        bottom: 0,
        right: 0,
        ...(e.shouldShadeOverlay ? {
          "background-color": "rgba(0, 0, 0, 0.3)"
        } : {})
      }, l)), c;
    }
  }), _e(Dt, {
    get when() {
      return e.shouldMountInPortal;
    },
    fallback: a,
    get children() {
      return _e(y0t, {
        get mount() {
          return e.portalRoot ?? t.portalElement;
        },
        children: a
      });
    }
  })];
}
var s9o,
  s8n = W({
    "menu.js"() {
      "use strict";

      I(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), ti(), Ve(), ho(), Sae(), xG_(), Eep(), UG_(), s9o = Et("<div>");
    }
  });