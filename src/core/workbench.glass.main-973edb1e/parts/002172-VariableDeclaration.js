var NTl,
  LTl,
  WIt,
  GIt = L({
    "MentionNode.js"() {
      "use strict";

      E(), Rt(), UA(), _W(), UY(), qn(), Lt(), NTl = "background-color: var(--ai-input-mention-background, var(--cursor-bg-blue-secondary)); color: var(--cursor-text-link)", LTl = "background-color: var(--ai-input-mention-background, var(--cursor-bg-yellow-secondary)); color: var(--cursor-text-yellow-primary)", WIt = class Fdy extends _qe {
        static getType() {
          return "mention";
        }
        static clone(e) {
          const n = new Fdy(e.__mention, e.__contextIntent, e.__text, e.__key, e.typeaheadType, e.metadata, e.storedKey, e.source);
          return n.__presentationFileIconVariant = e.__presentationFileIconVariant, n;
        }
        static importJSON(e) {
          const n = d9e(e.mentionName, e.contextIntent ? vvn.fromJsonString(e.contextIntent) : void 0, void 0, e.typeaheadType, void 0, e.storedKey, void 0, e.source, e.text);
          if (e.typeaheadType === ro.folder && e.text) {
            const i = e.text.endsWith("/") ? e.text.slice(0, -1).replace(/^@/, "") : e.text.replace(/^@/, "");
            n.setTextContent(i);
          } else if (e.typeaheadType === ro.file || e.typeaheadType === ro.terminal || e.typeaheadType === ro.terminal_selection || e.typeaheadType === ro.link || e.typeaheadType === ro.mcp_attachment || e.typeaheadType === ro.git_diff || e.typeaheadType === ro.git_pr || e.typeaheadType === ro.current_pr || e.typeaheadType === ro.browser || e.typeaheadType === ro.agent_store) {
            let i = e.text ? e.text.replace(/^@/, "") : e.text;
            e.typeaheadType === ro.git_diff && i && (i = i.replace(/\s*\(Diff with Main\)\s*$/i, ""), n.metadata = n.metadata ?? {}, n.metadata.hoverText = n.metadata.hoverText ?? "Diff with Main"), n.setTextContent(i);
          } else n.setTextContent(e.text);
          return n.setFormat(e.format), n.setDetail(e.detail), n.setMode(e.mode), n.setStyle(e.style), n.metadata = e.metadata, e.typeaheadType && (n.typeaheadType = e.typeaheadType), n;
        }
        constructor(e, n, i, r, s, o, a, l) {
          const c = dMr(s),
            u = i ?? (s === ro.folder || s === ro.file || s === ro.terminal || s === ro.terminal_selection || s === ro.git_diff || s === ro.link || s === ro.mcp_attachment || s === ro.browser || s === ro.agent_store ? e : (c ? "/" : "@") + e);
          super(u, r), this.storedKey = a ?? this.__key, this.__mention = e, this.__contextIntent = n, this.metadata = o, this.typeaheadType = s, this.source = l, this.__presentationFileIconVariant = "seti";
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
        setContextIntent(e) {
          const n = this.getWritable();
          n.__contextIntent = e;
        }
        getContextIntent() {
          return this.getLatest().__contextIntent;
        }
        setPresentationFileIconVariant(e) {
          const n = this.getWritable();
          return n.__presentationFileIconVariant = e, n;
        }
        updateDOM(e, n, i) {
          return e.__presentationFileIconVariant !== this.__presentationFileIconVariant ? !0 : super.updateDOM(e, n, i);
        }
        createDOM(e) {
          const n = dMr(this.typeaheadType),
            i = Rb1(this.typeaheadType),
            r = ufh(this.typeaheadType),
            s = Pb1(this.typeaheadType),
            o = this.typeaheadType === ro.folder,
            a = this.typeaheadType === ro.file,
            l = this.typeaheadType === "ui-element",
            c = this.typeaheadType === ro.terminal || this.typeaheadType === ro.terminal_selection,
            u = this.typeaheadType === ro.link,
            d = this.typeaheadType === ro.mcp_attachment,
            h = this.typeaheadType === ro.git_diff || this.typeaheadType === "diffs",
            p = super.createDOM(e);
          if (this.source === "editor.cmdk") return p.style.cssText = n ? LTl : NTl, p.className = "mention mention-plain", p.setAttribute("contenteditable", "false"), p.textContent = this.getTextContent(), p;
          if (p.style.cssText = n ? LTl : NTl, p.className = "mention", p.setAttribute("contenteditable", "false"), o && (p.textContent = "", p.appendChild(Dle("codicon-folder-two", this.__mention))), a) {
            const T = zjt({
              filenameOrExt: this.__mention,
              preferred: this.__presentationFileIconVariant
            });
            if (T.variant !== "seti") p.textContent = "", p.appendChild(M10({
              fileName: this.__mention,
              iconName: T.iconName,
              iconStyle: T.style,
              iconColor: T.color
            }));else if (D10()) {
              let A = this.metadata?.iconClasses;
              (!A || !Array.isArray(A)) && (A = ["file-icon"]);
              const P = document.createElement("span");
              P.className = ["monaco-icon-label", "mention-file-icon", "mention-file-icon-theme", "height-override-important", ...A].join(" "), p.textContent = "", p.appendChild(mKf(P, this.__mention));
            } else p.textContent = "", p.appendChild(Dle("codicon-file", this.__mention));
          }
          if (l) {
            const I = (this.__text !== void 0 ? this.__text : this.__mention).match(/<\s*([a-zA-Z0-9-]+)/),
              A = I ? `<${I[1]}>` : this.__text && !this.__text.startsWith("<") ? this.__text : "<element>";
            p.textContent = "";
            const P = Dle("codicon-inspect", A, "mention-ui-element"),
              M = P.firstChild;
            M.setAttribute("data-mention-name", this.__mention), M.setAttribute("data-mention-key", this.__key), M.setAttribute("data-typeahead-type", "ui-element"), p.appendChild(P);
          }
          if (c && (p.textContent = "", p.appendChild(Dle("codicon-terminal", this.__mention))), u) if (p.textContent = "", this.__mention.startsWith("file://") && this.__mention.toLowerCase().endsWith(".pdf")) {
            const I = this.__mention.replace(/^file:\/\//, "");
            p.appendChild(Dle("codicon-file-pdf", I));
          } else {
            let I = this.__mention.replace(/^https?:\/\//, "").replace(/\/$/, "");
            p.appendChild(Dle("codicon-link", I));
          }
          if (d && (p.textContent = "", p.appendChild(Dle("codicon-attach", this.__mention))), h && (p.textContent = "", p.appendChild(Dle("codicon-git-branch", this.__mention))), this.typeaheadType === ro.doc && (p.textContent = "", p.appendChild(Dle("codicon-book", this.__mention))), this.typeaheadType === ro.playwright_mcp && (p.textContent = "", p.appendChild(Dle("codicon-globe", this.__mention))), this.typeaheadType === ro.browser && (p.textContent = "", p.appendChild(Dle("codicon-globe", this.__mention, "mention-browser-selection"))), this.typeaheadType === ro.agent_store && (p.textContent = "", p.appendChild(Dle("codicon-package", this.__mention))), this.typeaheadType === "console-log" && (p.textContent = "", p.appendChild(Dle("codicon-terminal", this.__mention))), this.typeaheadType === "browser-changes") {
            const T = this.__text || this.__mention;
            p.textContent = "", p.appendChild(Dle("codicon-inspect", T, "mention-browser-changes"));
          }
          if (this.typeaheadType === ro.pr_diff && (p.textContent = "", p.appendChild(Dle("codicon-git-pull-request", this.__mention))), (this.typeaheadType === ro.git_pr || this.typeaheadType === ro.current_pr) && (p.textContent = "", p.appendChild(Dle("codicon-git-pull-request", this.__mention))), this.typeaheadType) {
            const T = hKf(this.typeaheadType),
              I = P10(T);
            if (I) for (const [A, P] of Object.entries(I)) p.style[A] = P;
            (T === ro.link || T === ro.file || T === ro.folder || T === ro.cursor_command || T === ro.pr_diff || T === ro.git_pr || T === ro.current_pr || T === ro.mcp_attachment || T === "cursor_skill" || T === "subagent" || T === ro.playwright_mcp || T === ro.agent_store) && p.classList.add("mention-clickable"), p.setAttribute("data-mention-name", this.__mention), p.setAttribute("data-mention-key", this.__key), p.setAttribute("data-typeahead-type", T);
          }
          return p;
        }
        exportDOM() {
          const e = document.createElement("span"),
            n = this.typeaheadType,
            i = n === ro.folder || n === ro.file || n === ro.terminal || n === ro.terminal_selection || n === ro.git_diff || n === ro.agent_store ? `@${this.__text}` : this.__text;
          if (e.setAttribute("data-mention-key", this.storedKey), e.setAttribute("data-lexical-mention", "true"), e.setAttribute("data-mention-name", this.__mention), this.typeaheadType) {
            const r = hKf(this.typeaheadType);
            e.setAttribute("data-typeahead-type", r);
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
            e.setAttribute("data-mention-metadata", o);
          }
          return e.textContent = i, {
            element: e
          };
        }
        getTextContent() {
          const e = this.typeaheadType;
          return e === "ui-element" ? this.__mention : e === "browser-changes" ? this.metadata?.llmText ?? this.__mention : e === ro.mcp_attachment ? this.metadata?.hoverText ?? this.__mention : this.typeaheadType === ro.folder || this.typeaheadType === ro.file || this.typeaheadType === ro.terminal || this.typeaheadType === ro.terminal_selection || this.typeaheadType === ro.git_diff || this.typeaheadType === ro.git_pr || this.typeaheadType === ro.current_pr || this.typeaheadType === ro.agent_store ? `@${this.__text}` : super.getTextContent();
        }
        isSegmented() {
          return !1;
        }
        static importDOM() {
          return {
            span: e => e.hasAttribute("data-lexical-mention") ? {
              conversion: R10,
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
  N10 = L({
    "checkbox.css"() {}
  }),
  fKf,
  eye,
  vMn = L({
    "checkbox.js"() {
      "use strict";

      E(), ut(), ut(), ut(), ut(), ut(), ut(), _i(), N10(), fKf = Ct("<div role=checkbox>"), eye = t => {
        const e = vt(() => t.size || "medium"),
          n = i => {
            (i.key === " " || i.key === "Enter") && (i.preventDefault(), t.onChange(!t.value));
          };
        return (() => {
          var i = fKf();
          return td(r => {
            t.elementRef && t.elementRef(r);
          }, i), i.addEventListener("keydown", r => {
            t.tabFocusable && n(r);
          }), i.addEventListener("click", r => {
            r.stopPropagation(), t.onChange(!t.value);
          }), Wn(r => {
            var s = `cursor-setting-value-checkbox codicon codicon-check${t.value ? " checked" : ""} ${e()} ${t.highlightedBorder ? "highlighted-border" : ""} ${t.noBackground ? "no-background" : ""} ${t.filled ? "filled" : ""} outline-hidden`,
              o = t.value,
              a = t.ariaLabel,
              l = t.ariaLabelledBy,
              c = t.ariaDescribedBy,
              u = t.style,
              d = t.tabFocusable ? 0 : void 0;
            return s !== r.e && Lr(i, r.e = s), o !== r.t && So(i, "aria-checked", r.t = o), a !== r.a && So(i, "aria-label", r.a = a), l !== r.o && So(i, "aria-labelledby", r.o = l), c !== r.i && So(i, "aria-describedby", r.i = c), r.n = Ka(i, u, r.n), d !== r.s && So(i, "tabindex", r.s = d), r;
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
function ja(t, e) {
  const [n, i] = Yt(t.get(e));
  return Zn(t.sub(e, () => i(() => t.get(e)))), n;
}
var o_ = L({
  "jotaiSolidBridge.js"() {
    "use strict";

    E(), _i();
  }
});
function tye(t = null) {
  const [e, n] = Yt(t);
  return [e, o => {
    n(() => o);
  }, () => {
    n(() => null);
  }, () => {
    n(o => o ? null : t);
  }];
}
function gKf(t, e, n = 100, i = () => !1) {
  const r = as();
  let s,
    o = !1;
  const a = c => {
      const u = t();
      u && (u.contains(c.target) || e(c));
    },
    l = () => {
      s !== void 0 && (clearTimeout(s), s = void 0), o && r.window?.document && (r.window.document.removeEventListener("mouseup", a), o = !1);
    };
  return jn(() => {
    if (i()) {
      l();
      return;
    }
    const c = () => {
      r.window?.document && (r.window.document.addEventListener("mouseup", a), o = !0);
    };
    l(), tu(() => {
      n > 0 ? s = setTimeout(c, n) : c();
    }), Zn(l);
  }), l;
}
var nye = L({
    "hooks.js"() {
      "use strict";

      E(), _i(), Vo();
    }
  }),
  L10 = L({
    "menu.css"() {}
  });
function gMi(t) {
  return SF.fromLeftTopRightBottom(t.left, t.top, t.right, t.bottom);
}
function vKf(t) {
  return CKf[t] ?? t;
}
function _Kf(t) {
  return TKf[t] ?? t;
}
function O10(t, e, n) {
  let i = t;
  const r = kKf[i] ?? "top",
    s = e.above >= n.height,
    o = e.below >= n.height;
  r === "top" ? !o && (s || e.above > e.below) && (i = vKf(i)) : r === "bottom" && !s && (o || e.below > e.above) && (i = vKf(i));
  const a = wKf[i] ?? "left",
    l = e.left >= n.width,
    c = e.right >= n.width;
  return a === "left" ? !c && (l || e.left > e.right) && (i = _Kf(i)) : a === "right" && !l && (c || e.right > e.left) && (i = _Kf(i)), i;
}
function Dvs(t, e, n) {
  let i = t.x,
    r = t.y;
  switch (e) {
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
function F10(t) {
  switch (t) {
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
function B10(t, e) {
  const n = Math.max(e.left, 0),
    i = Math.max(e.right, 0),
    r = Math.max(e.top, 0),
    s = Math.max(e.bottom, 0);
  return SF.fromLeftTopRightBottom(t.left + n, t.top + r, t.right - i, t.bottom - s);
}
function U10(t, e, n) {
  return {
    above: t.y - e.top - n,
    below: e.bottom - t.y - n,
    left: t.x - e.left - n,
    right: e.right - t.x - n
  };
}
function j10(t, e, n, i, r) {
  const s = Dvs(t, i, e),
    o = SF.fromLeftTopWidthHeight(s.x, s.y, e.width, e.height),
    a = n.withMargin(-r),
    l = o.moveToBeContainedIn(a);
  return {
    x: t.x + (l.left - s.x),
    y: t.y + (l.top - s.y)
  };
}
function $10(t, e, n, i, r) {
  const s = Dvs(t, r, e),
    {
      rect: o,
      direction: a,
      margin: l
    } = n;
  if (a === "horizontal") {
    if (s.x < o.right + l) return {
      ...t,
      x: o.left - l - e.width + (t.x - s.x)
    };
    if (s.x + e.width > o.left - l) return {
      ...t,
      x: o.right + l + (t.x - s.x)
    };
  } else if (a === "vertical") {
    const c = o.top - i.top - l,
      u = i.bottom - o.bottom - l,
      d = c >= e.height,
      h = u >= e.height;
    return h && !d || h && d && u >= c || !h && !d && u >= c ? {
      ...t,
      y: o.bottom + l + (t.y - s.y)
    } : {
      ...t,
      y: o.top - l - e.height + (t.y - s.y)
    };
  }
  return t;
}
function H10(t, e, n, i, r) {
  const s = Dvs(t, r, e),
    {
      rect: o,
      margin: a
    } = n,
    l = o.left - i.left,
    c = i.right - o.right,
    u = o.top - i.top,
    d = i.bottom - o.bottom;
  return l >= e.width + a * 2 ? {
    ...t,
    x: o.left - a - e.width + (t.x - s.x)
  } : c >= e.width + a * 2 ? {
    ...t,
    x: o.right + a + (t.x - s.x)
  } : u >= e.height + a * 2 ? {
    ...t,
    y: o.top - a - e.height + (t.y - s.y)
  } : d >= e.height + a * 2 ? {
    ...t,
    y: o.bottom + a + (t.y - s.y)
  } : t;
}
function W10(t, e, n, i, r) {
  const s = Dvs(t, r, e),
    o = SF.fromLeftTopWidthHeight(s.x, s.y, e.width, e.height),
    a = n.withMargin(i);
  return o.intersect(a) !== void 0;
}
function G10(t, e) {
  const {
    menuRect: n,
    overflowRect: i,
    isRelative: r,
    parentRect: s,
    marginToOverflow: o,
    anchor: a
  } = t;
  let {
    position: l
  } = t;
  const c = {
    ...l
  };
  r && s && (c.x += s.left, c.y += s.top);
  const u = U10(c, i, o),
    d = {
      width: n.width,
      height: n.height
    },
    h = O10(a, u, d);
  let p = j10(c, d, i, h, o),
    f = 0,
    g = !0;
  for (; g && f < SKf;) {
    g = !1, f++;
    for (const _ of e) if (W10(p, d, _.rect, _.margin, h)) {
      const b = {
        ...p
      };
      _.direction === "horizontal" || _.direction === "vertical" ? p = $10(p, d, _, i, h) : p = H10(p, d, _, i, h), (b.x !== p.x || b.y !== p.y) && (g = !0);
    }
  }
  return r && s && (p = {
    x: p.x - s.left,
    y: p.y - s.top
  }), {
    position: p,
    anchor: h
  };
}
var bKf,
  OTl,
  yKf,
  SKf,
  kKf,
  wKf,
  CKf,
  TKf,
  EKf = L({
    "positioningUtils.js"() {
      "use strict";

      E(), gCt(), bKf = 2548, OTl = 2, yKf = 300, SKf = 10, kKf = {
        top: "top",
        bottom: "bottom",
        left: "center",
        right: "center",
        "top-left": "top",
        "top-right": "top",
        "bottom-left": "bottom",
        "bottom-right": "bottom"
      }, wKf = {
        top: "center",
        bottom: "center",
        left: "left",
        right: "right",
        "top-left": "left",
        "top-right": "right",
        "bottom-left": "left",
        "bottom-right": "right"
      }, CKf = {
        top: "bottom",
        bottom: "top",
        "top-left": "bottom-left",
        "top-right": "bottom-right",
        "bottom-left": "top-left",
        "bottom-right": "top-right",
        left: "left",
        right: "right"
      }, TKf = {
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
function q10(t) {
  const e = as(),
    [n, i] = Yt(void 0),
    [r, s] = Yt(t.positioningProps.anchor ?? "top-left"),
    o = vt(() => {
      const l = e.window,
        c = t.positioningProps.overflowRoot ?? l.document.body,
        u = SF.fromLeftTopWidthHeight(0, 0, l.innerWidth, l.innerHeight),
        d = gMi(c?.getBoundingClientRect() ?? new DOMRect(0, 0, 0, 0)),
        p = !t.positioningProps.overflowRoot || c === l.document.body || c === l.document.documentElement || c === l.document.scrollingElement ? u : d.intersect(u) ?? u,
        f = e.workbenchLayoutService?.getWorkbenchInsets?.(),
        g = {
          left: f?.left ?? 0,
          right: f?.right ?? 0,
          top: f?.top ?? 0,
          bottom: f?.bottom ?? 0
        };
      return B10(p, g);
    }),
    a = () => {
      const l = t.position();
      if (!l) {
        i(void 0);
        return;
      }
      const c = t.positioningProps.preventOverflow ?? !0,
        u = t.positioningProps.anchor ?? "top-left",
        d = t.positioningProps.isRelative ?? !1,
        h = t.positioningProps.marginToOverflowRoot ?? OTl,
        p = t.positioningProps.marginToNonBlockingRoot ?? OTl,
        f = t.positioningProps.nonBlockingDirection ?? "vertical";
      if (!c) {
        i(l), s(u);
        return;
      }
      const g = t.menuRef(),
        _ = g?.getBoundingClientRect(),
        b = _ ? gMi(_) : SF.fromLeftTopWidthHeight(0, 0, 0, 0),
        y = [];
      if (t.positioningProps.nonBlockingRoot) {
        const T = e.window,
          I = typeof t.positioningProps.nonBlockingRoot == "string" ? T.document.querySelector(t.positioningProps.nonBlockingRoot)?.getBoundingClientRect() : t.positioningProps.nonBlockingRoot.getBoundingClientRect();
        I && y.push({
          rect: gMi(I),
          direction: f,
          margin: p
        });
      }
      const S = t.additionalCollisionRects?.() ?? [];
      for (const T of S) y.push({
        rect: gMi(T),
        direction: void 0,
        margin: p
      });
      const k = d && g?.parentElement ? gMi(g.parentElement.getBoundingClientRect()) : void 0,
        w = G10({
          position: l,
          anchor: u,
          menuRect: b,
          overflowRect: o(),
          isRelative: d,
          parentRect: k,
          marginToOverflow: h
        }, y);
      i(w.position), s(w.anchor);
    };
  return tu(() => {
    const l = t.menuRef();
    if (!l) return;
    const c = new ResizeObserver(() => {
      a();
    });
    c.observe(l), Zn(() => c.disconnect());
  }), jn(q_(() => [t.position(), t.positioningProps.anchor], a)), {
    actualPosition: n,
    actualAnchor: r,
    recalculate: a
  };
}
var z10 = L({
  "useMenuPosition.js"() {
    "use strict";

    E(), _i(), gCt(), Vo(), EKf();
  }
});
function SVe(t) {
  const e = as();
  let n,
    i = !1;
  const r = vt(() => t.additionalCollisionRects?.() ?? []),
    {
      actualPosition: s,
      actualAnchor: o
    } = q10({
      position: () => t.position,
      menuRef: () => n,
      additionalCollisionRects: r,
      positioningProps: t
    });
  jn(() => {
    t.reactiveCloser && i && t.close();
  }), tu(() => {
    i = !0, t.reactiveCloser !== void 0 && (e.uiOverlayService.incrementComposerDropdownMenuOpenCount(), Zn(() => {
      e.uiOverlayService.decrementComposerDropdownMenuOpenCount();
    }));
  }), jn(() => {
    t.shouldAutoFocus && n?.focus();
  }), jn(() => {
    const l = t.close,
      c = u => {
        u.key === "Escape" && (u.preventDefault(), u.stopPropagation(), l());
      };
    e.window.document.addEventListener("keydown", c), Zn(() => {
      e.window.document.removeEventListener("keydown", c);
    });
  }), gKf(() => n, l => {
    if (!l || !t.strictNonBlockingRoot && t.nonBlockingRoot && (typeof t.nonBlockingRoot == "string" ? e.window.document.querySelector(t.nonBlockingRoot) : t.nonBlockingRoot)?.contains(l.target)) return;
    if (t.allowedOutsideClickElements) for (const u of t.allowedOutsideClickElements) {
      const d = e.window.document.querySelectorAll(u);
      if (Array.from(d).some(p => p.contains(l.target))) return;
    }
    if (t.preventClickOutsideClose?.()) return;
    n?.querySelector(".toolcall-human-review-menu")?.getAttribute?.("data-blocking-run-command") === "true" || t.close(!0);
  }, yKf);
  const a = (() => {
    var l = FTl();
    return td(c => {
      t.setRef?.(c), n = c;
    }, l), Sbe(l, p1(t, {
      get class() {
        return (t.animationType === "scale" ? "scale-in-fast" : t.animationType === "fade" ? "fade-in-fast" : "") + (t.class ? ` ${t.class}` : "");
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
          position: t.isRelative ? "absolute" : "fixed",
          visibility: s() ? "visible" : "hidden",
          top: s() ? `${s().y}px` : void 0,
          left: s() ? `${s().x}px` : void 0,
          transform: F10(o()) || void 0,
          "transform-origin": o().replace("-", " "),
          width: typeof t.width == "number" ? `${t.width}px` : t.width,
          height: typeof t.height == "number" ? `${t.height}px` : t.height,
          "box-shadow": "0px 16px 23px 0px rgba(0, 0, 0, 0.10)",
          padding: "2px",
          gap: "0px",
          "z-index": bKf + (t.zIndexModifier ?? 0),
          ...(typeof t.style == "string" ? {} : t.style ?? {})
        };
      }
    }), !1, !0), je(l, () => t.children), l;
  })();
  return [Ie(Bt, {
    get when() {
      return t.shouldUseBackdrop ?? !1;
    },
    get children() {
      var l = FTl();
      return l.addEventListener("click", () => t.close()), Wn(c => Ka(l, {
        "z-index": 100 + (t.zIndexModifier ?? 0) - 1,
        position: "fixed",
        top: 0,
        left: 0,
        bottom: 0,
        right: 0,
        ...(t.shouldShadeOverlay ? {
          "background-color": "rgba(0, 0, 0, 0.3)"
        } : {})
      }, c)), l;
    }
  }), Ie(Bt, {
    get when() {
      return t.shouldMountInPortal;
    },
    fallback: a,
    get children() {
      return Ie(Rxn, {
        get mount() {
          return t.portalRoot ?? e.portalElement;
        },
        children: a
      });
    }
  })];
}
var FTl,
  _Mn = L({
    "menu.js"() {
      "use strict";

      E(), ut(), ut(), ut(), ut(), ut(), ut(), ut(), ut(), _i(), ut(), Vo(), nye(), L10(), EKf(), z10(), FTl = Ct("<div>");
    }
  });
function Nvs(t) {
  const e = as(),
    n = Hp(),
    [i, r, s] = tye(),
    [o, a] = Yt(null),
    l = ja(n, BTl),
    c = k => {
      n.set(BTl, k);
    },
    u = ja(n, UTl),
    d = k => {
      n.set(UTl, k);
    };
  let h,
    p = [];
  const f = () => {
      h !== void 0 && (e.window.clearTimeout(h), h = void 0);
    },
    g = k => {
      if (!k.isConnected) return !1;
      const w = k.getBoundingClientRect();
      return Number.isFinite(w.left) && Number.isFinite(w.top) && Number.isFinite(w.right) && Number.isFinite(w.bottom) && (w.width > 0 || w.height > 0);
    },
    _ = (k, w) => {
      let T, I, A;
      typeof k == "object" && "target" in k ? (T = k.target, I = k.content, A = k.width) : (T = k, I = w), f();
      const P = () => {
          if (!g(T)) {
            b();
            return;
          }
          const N = T.getBoundingClientRect(),
            O = t?.position ?? $u.LEFT,
            U = typeof O == "function" ? O() : O,
            j = t?.anchorAlignment ?? "center",
            $ = t?.offsetY ?? 0;
          let H = 0,
            W = 0;
          switch (U) {
            case $u.LEFT:
              H = N.left - 4, W = N.top + N.height / 2;
              break;
            case $u.RIGHT:
              H = N.right + 4, W = N.top + N.height / 2;
              break;
            case $u.ABOVE:
              j === "start" ? H = N.left : j === "end" ? H = N.right : H = N.left + N.width / 2, W = N.top + $;
              break;
            case $u.BELOW:
              j === "start" ? H = N.left : j === "end" ? H = N.right : H = N.left + N.width / 2, W = N.bottom + $;
              break;
          }
          r({
            x: H,
            y: W
          }), a(I), c(T), d(A ?? t?.width);
        },
        M = t?.delay ?? 0;
      M > 0 ? h = e.window.setTimeout(P, M) : P();
    },
    b = () => {
      f(), s(), a(null), c(null), d(void 0), p.forEach(k => k.dispose()), p.length = 0;
    };
  Zn(() => {
    b();
  }), jn(() => {
    const k = l(),
      w = i();
    !k || !w || g(k) || b();
  });
  const y = k => {
    const w = t?.anchorAlignment ?? "center";
    switch (k) {
      case $u.LEFT:
        return "right";
      case $u.RIGHT:
        return "left";
      case $u.ABOVE:
        return w === "start" ? "bottom-left" : w === "end" ? "bottom-right" : "bottom";
      case $u.BELOW:
        return w === "start" ? "top-left" : w === "end" ? "top-right" : "top";
      default:
        return "left";
    }
  };
  return {
    showMenuHover: _,
    hideMenuHover: b,
    MenuHoverPortal: () => {
      const k = () => {
          const T = t?.position ?? $u.LEFT;
          return typeof T == "function" ? T() : T;
        },
        w = vt(() => {
          if (!i()) return "left";
          const I = k();
          return y(I);
        });
      return Ie(Bt, {
        get when() {
          return Kr(() => !!(i() && o()))() && l();
        },
        get children() {
          return Ie(Rxn, {
            get mount() {
              return e.portalElement;
            },
            get children() {
              return Ie(SVe, {
                get position() {
                  return i();
                },
                close: b,
                width: "auto",
                get anchor() {
                  return w();
                },
                nonBlockingRoot: null,
                nonBlockingDirection: "vertical",
                animationType: "fade",
                zIndexModifier: 2,
                shouldMountInPortal: !1,
                get style() {
                  return {
                    "border-radius": "6px",
                    padding: "0px",
                    "background-color": "transparent",
                    border: "none",
                    "box-shadow": "0 2px 8px var(--vscode-widget-shadow)",
                    "max-width": t?.compact === !1 ? "700px" : "400px",
                    "font-size": t?.compact === !1 ? "13px" : "12px",
                    "line-height": t?.compact === !1 ? "19px" : "16px"
                  };
                },
                class: "workbench-hover-container composer-thinking-hover-tooltip",
                get children() {
                  return Ie(Bt, {
                    get when() {
                      return typeof o() == "string";
                    },
                    get fallback() {
                      return Ie(Bt, {
                        get when() {
                          return o() instanceof HTMLElement;
                        },
                        get fallback() {
                          return Ie(Bt, {
                            get when() {
                              return typeof o() == "function";
                            },
                            get fallback() {
                              return (() => {
                                var T = Lvs();
                                return je(T, o), Wn(I => (I = u() ?? void 0) != null ? T.style.setProperty("width", I) : T.style.removeProperty("width")), T;
                              })();
                            },
                            get children() {
                              var T = IKf();
                              return td(I => {
                                jn(() => {
                                  const A = o();
                                  if (typeof A == "function") {
                                    I.replaceChildren(), p.forEach(N => N.dispose()), p.length = 0;
                                    const P = document.createElement("div");
                                    P.classList.add("hover-contents");
                                    const M = u();
                                    M && (P.style.width = M), p.push(mC(A, P, e.instantiationService)), I.appendChild(P);
                                  }
                                });
                              }, T), T;
                            }
                          });
                        },
                        get children() {
                          var T = Lvs();
                          return td(I => {
                            jn(() => {
                              const A = o();
                              I.replaceChildren(), A instanceof HTMLElement && I.appendChild(A);
                            });
                          }, T), Wn(I => (I = u() ?? void 0) != null ? T.style.setProperty("width", I) : T.style.removeProperty("width")), T;
                        }
                      });
                    },
                    get children() {
                      var T = Lvs();
                      return je(T, o), Wn(I => (I = u() ?? void 0) != null ? T.style.setProperty("width", I) : T.style.removeProperty("width")), T;
                    }
                  });
                }
              });
            }
          });
        }
      });
    }
  };
}
var Lvs,
  IKf,
  BTl,
  UTl,
  jTl = L({
    "useMenuHover.js"() {
      "use strict";

      E(), ut(), ut(), ut(), ut(), ut(), ut(), Fm(), _i(), ut(), x0(), nx(), o_(), nye(), _Mn(), Lvs = Ct("<div class=hover-contents>"), IKf = Ct("<div>"), BTl = ys(null), UTl = ys(void 0);
    }
  });
function H1(t, e, n = globalThis) {
  const i = n.requestAnimationFrame(s => {
      t(s), r.dispose();
    }),
    r = On(() => {
      n.cancelAnimationFrame(i), e?.delete(r);
    });
  return e?.add(r), r;
}
var CR = L({
  "async.js"() {
    "use strict";

    E(), Ve();
  }
});
function V10(t) {
  const e = {
    get suppressAutoScroll() {
      return t.suppressAutoScroll;
    },
    get scrollElementIntoView() {
      return t.scrollElementIntoView;
    }
  };
  return Ie(xKf.Provider, {
    value: e,
    get children() {
      return t.children;
    }
  });
}
var xKf,
  K10 = L({
    "scrollableContext.js"() {
      "use strict";

      E(), ut(), _i(), xKf = L3();
    }
  }),
  AKf = L({
    "scrollableDiv.css"() {}
  });