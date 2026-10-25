function P4s(e, t, n) {
  const i = e.type.name;
  if (e.isText) {
    const r = e.text ?? "",
      s = mku(e);
    t.text += s + r + s, t.nonCommandText += s + r + s, r.includes(`
`) && (t.hasLineBreak = !0);
    return;
  }
  if (i === "hardBreak") {
    t.hasLineBreak = !0, t.text += `
`, t.text += n, t.listScaffoldingLength += n.length;
    return;
  }
  if (i === "commandNode") {
    t.commands.push({
      id: e.attrs.id,
      name: e.attrs.name,
      content: e.attrs.content,
      type: e.attrs.type ?? void 0,
      ...(e.attrs.slashSubject ? {
        slashSubject: e.attrs.slashSubject
      } : {}),
      position: t.text.length
    }), t.omitChipText || (t.text += w7t(String(e.attrs.name ?? "")));
    return;
  }
  if (i === "mentionNode") {
    const r = jFs(e.attrs);
    if (!r) return;
    t.mentions.push({
      ...r,
      position: t.text.length
    }), t.omitChipText || (t.text += r.plainText ?? r.rawText ?? r.label);
    return;
  }
  e.forEach(r => {
    P4s(r, t, n);
  });
}
function L4s(e, {
  omitChipText: t = !1
} = {}) {
  const n = {
    text: "",
    nonCommandText: "",
    listScaffoldingLength: 0,
    hasLineBreak: !1,
    commands: [],
    mentions: [],
    omitChipText: t
  };
  let i = !0;
  return R4s(e, M4s, r => {
    i ? i = !1 : (n.text += `
`, n.hasLineBreak = !0), n.text += r.prefix, n.listScaffoldingLength += r.prefix.length, r.block && xIv(r.block, n, r.continuationIndent);
  }), n;
}
function gku(e) {
  return {
    text: e.text,
    hasText: e.nonCommandText.trim().length > 0,
    hasCommands: e.commands.length > 0,
    hasMentions: e.mentions.length > 0,
    hasContentBesidesListScaffolding: e.text.length > e.listScaffoldingLength,
    hasLineBreak: e.hasLineBreak
  };
}
function fku(e) {
  return gku(L4s(e));
}
function AIv(e) {
  const t = L4s(e, {
    omitChipText: !0
  });
  return t.nonCommandText.trim().length > 0 ? t.text : "";
}
function vku(e) {
  const t = L4s(e),
    {
      text: n,
      hasText: i,
      hasCommands: r,
      hasMentions: s
    } = gku(t),
    o = i || r || s ? _ku(e) : void 0;
  return {
    text: n,
    richText: o,
    commands: t.commands,
    mentions: t.mentions,
    hasText: i,
    hasCommands: r,
    hasMentions: s
  };
}
function _ku(e) {
  return JSON.stringify(e.toJSON());
}
var F6i = W({
  "getSubmitDataFromEditor.js"() {
    "use strict";

    I(), pJe(), D4s(), _Je();
  }
});
import { createContext as RIv, useContext as bku } from "./react-runtime/react/esm-index-production.js";
function IUe(e) {
  const t = bku(B6i);
  if (!t) throw new Error(`${e} must be used within PromptInput`);
  return t;
}
function MIv() {
  return bku(B6i);
}
var B6i,
  qJe = W({
    "PromptInputContext.js"() {
      "use strict";

      I(), B6i = RIv(null);
    }
  });
import { jsx as N4s } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as DIv } from "./react-runtime/react/esm-compiler-runtime-production.js";
function PIv(e) {
  const t = DIv(12),
    {
      buttonProps: n,
      disabled: i,
      isOpen: r,
      iconName: s
    } = e,
    o = i === void 0 ? !1 : i,
    a = s === void 0 ? "plus" : s,
    {
      isExpanded: c,
      variant: l
    } = IUe("PromptInput.PlusButton"),
    u = l !== "expanded";
  let h;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (h = N4s(cy, {
    title: "Modes, skills, MCPs and more",
    shortcut: "/"
  }), t[0] = h) : h = t[0];
  const p = r || void 0,
    g = u && !c && O4s.compact;
  let f;
  t[1] !== g ? (f = [O4s.foreground, g], t[1] = g, t[2] = f) : f = t[2];
  let v;
  t[3] !== n || t[4] !== o || t[5] !== a || t[6] !== p || t[7] !== f ? (v = N4s(rp, {
    ...n,
    "aria-label": "Add agents, context, tools",
    "data-compact-visible": !0,
    "data-open": p,
    "data-prompt-input-compact-visible-slot": !0,
    disabled: o,
    icon: a,
    iconSize: "base",
    rootStyle: f,
    rounded: !0,
    size: "md",
    variant: "secondary"
  }), t[3] = n, t[4] = o, t[5] = a, t[6] = p, t[7] = f, t[8] = v) : v = t[8];
  let b;
  return t[9] !== o || t[10] !== v ? (b = N4s(Zh, {
    disabled: o,
    content: h,
    placement: "top",
    sameAxisOnly: !0,
    children: v
  }), t[9] = o, t[10] = v, t[11] = b) : b = t[11], b;
}
var O4s,
  LIv = W({
    "PlusButtonTrigger.js"() {
      "use strict";

      I(), qJe(), C2(), pF(), O4s = {
        foreground: {
          "--ui-button-fg": "ui-1fwx157",
          "--ui-button-fg-hover": "ui-111fdx3",
          $$css: !0
        },
        compact: {
          kayTVb: "ui-9ek82g",
          $$css: !0
        }
      };
    }
  }),
  F4s,
  NIv = W({
    "tab-system.types.js"() {
      "use strict";

      I(), nTn(), F4s = tTn("tab", () => LCs({
        tabId: "string",
        groupId: "string",
        kind: "string",
        props: "record"
      }));
    }
  });
import { jsx as OIv } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as FIv } from "./react-runtime/react/esm-compiler-runtime-production.js";
function BIv(e) {
  const t = FIv(14);
  let n, i, r;
  t[0] !== e ? ({
    children: n,
    rootStyle: r,
    ...i
  } = e, t[0] = e, t[1] = n, t[2] = i, t[3] = r) : (n = t[1], i = t[2], r = t[3]);
  const {
      isDynamicIslandActive: s,
      isExpanded: o,
      variant: a
    } = IUe("PromptInput.CompactVisible"),
    c = a !== "expanded",
    l = a === "dynamic-island";
  let u;
  t[4] !== c || t[5] !== l || t[6] !== s || t[7] !== o || t[8] !== r ? (u = Pn(yku, c && !o && FRn.collapsed, c && o && FRn.expanded, l && FRn.dynamicIsland, l && !s && FRn.dynamicIslandInactive, r), t[4] = c, t[5] = l, t[6] = s, t[7] = o, t[8] = r, t[9] = u) : u = t[9];
  let h;
  return t[10] !== n || t[11] !== i || t[12] !== u ? (h = OIv("span", {
    "data-component": "prompt-input-compact-visible",
    ...i,
    ...u,
    "data-compact-visible": !0,
    "data-prompt-input-compact-visible-slot": !0,
    children: n
  }), t[10] = n, t[11] = i, t[12] = u, t[13] = h) : h = t[13], h;
}
var yku,
  FRn,
  UIv = W({
    "PromptInputCompactVisible.js"() {
      "use strict";

      I(), Ac(), qJe(), yku = {
        "ui--default-marker": "ui--default-marker",
        $$css: !0
      }, FRn = {
        collapsed: {
          kayTVb: "ui-9ek82g",
          $$css: !0
        },
        expanded: {
          kayTVb: "ui-gr9zt7",
          $$css: !0
        },
        dynamicIsland: {
          k1ekBW: "ui-1apppo2 ui-4wkmsb",
          kIyJzY: "ui-g3p6pi",
          kAMwcw: "ui-1ys8gui",
          $$css: !0
        },
        dynamicIslandInactive: {
          ks0D6T: "ui-1m189uc",
          kSiTet: "ui-g01cxk",
          kVQacm: "ui-b3r6kr",
          kfzvcC: "ui-47corl",
          k3aq6I: "ui-1n5d1j9",
          k33iCy: "ui-lshs6z",
          $$css: !0
        }
      };
    }
  });
function $Iv(e = {}) {
  return new Db({
    view(t) {
      return new Sku(t, e);
    }
  });
}
var Sku,
  HIv = W({
    "index.js"() {
      I(), fk(), N6e(), Sku = class {
        constructor(e, t) {
          var n;
          this.editorView = e, this.cursorPos = null, this.element = null, this.timeout = -1, this.width = (n = t.width) !== null && n !== void 0 ? n : 1, this.color = t.color === !1 ? void 0 : t.color || "black", this.class = t.class, this.handlers = ["dragover", "dragend", "drop", "dragleave"].map(i => {
            let r = s => {
              this[i](s);
            };
            return e.dom.addEventListener(i, r), {
              name: i,
              handler: r
            };
          });
        }
        destroy() {
          this.handlers.forEach(({
            name: e,
            handler: t
          }) => this.editorView.dom.removeEventListener(e, t));
        }
        update(e, t) {
          this.cursorPos != null && t.doc != e.state.doc && (this.cursorPos > e.state.doc.content.size ? this.setCursor(null) : this.updateOverlay());
        }
        setCursor(e) {
          e != this.cursorPos && (this.cursorPos = e, e == null ? (this.element.parentNode.removeChild(this.element), this.element = null) : this.updateOverlay());
        }
        updateOverlay() {
          let e = this.editorView.state.doc.resolve(this.cursorPos),
            t = !e.parent.inlineContent,
            n,
            i = this.editorView.dom,
            r = i.getBoundingClientRect(),
            s = r.width / i.offsetWidth,
            o = r.height / i.offsetHeight;
          if (t) {
            let u = e.nodeBefore,
              h = e.nodeAfter;
            if (u || h) {
              let p = this.editorView.nodeDOM(this.cursorPos - (u ? u.nodeSize : 0));
              if (p) {
                let g = p.getBoundingClientRect(),
                  f = u ? g.bottom : g.top;
                u && h && (f = (f + this.editorView.nodeDOM(this.cursorPos).getBoundingClientRect().top) / 2);
                let v = this.width / 2 * o;
                n = {
                  left: g.left,
                  right: g.right,
                  top: f - v,
                  bottom: f + v
                };
              }
            }
          }
          if (!n) {
            let u = this.editorView.coordsAtPos(this.cursorPos),
              h = this.width / 2 * s;
            n = {
              left: u.left - h,
              right: u.left + h,
              top: u.top,
              bottom: u.bottom
            };
          }
          let a = this.editorView.dom.offsetParent;
          this.element || (this.element = a.appendChild(document.createElement("div")), this.class && (this.element.className = this.class), this.element.style.cssText = "position: absolute; z-index: 50; pointer-events: none;", this.color && (this.element.style.backgroundColor = this.color)), this.element.classList.toggle("prosemirror-dropcursor-block", t), this.element.classList.toggle("prosemirror-dropcursor-inline", !t);
          let c, l;
          if (!a || a == document.body && getComputedStyle(a).position == "static") c = -pageXOffset, l = -pageYOffset;else {
            let u = a.getBoundingClientRect(),
              h = u.width / a.offsetWidth,
              p = u.height / a.offsetHeight;
            c = u.left - a.scrollLeft * h, l = u.top - a.scrollTop * p;
          }
          this.element.style.left = (n.left - c) / s + "px", this.element.style.top = (n.top - l) / o + "px", this.element.style.width = (n.right - n.left) / s + "px", this.element.style.height = (n.bottom - n.top) / o + "px";
        }
        scheduleRemoval(e) {
          clearTimeout(this.timeout), this.timeout = setTimeout(() => this.setCursor(null), e);
        }
        dragover(e) {
          if (!this.editorView.editable) return;
          let t = this.editorView.posAtCoords({
              left: e.clientX,
              top: e.clientY
            }),
            n = t && t.inside >= 0 && this.editorView.state.doc.nodeAt(t.inside),
            i = n && n.type.spec.disableDropCursor,
            r = typeof i == "function" ? i(this.editorView, t, e) : i;
          if (t && !r) {
            let s = t.pos;
            if (this.editorView.dragging && this.editorView.dragging.slice) {
              let o = Epl(this.editorView.state.doc, s, this.editorView.dragging.slice);
              o != null && (s = o);
            }
            this.setCursor(s), this.scheduleRemoval(5e3);
          }
        }
        dragend() {
          this.scheduleRemoval(20);
        }
        drop() {
          this.scheduleRemoval(20);
        }
        dragleave(e) {
          this.editorView.dom.contains(e.relatedTarget) || this.setCursor(null);
        }
      };
    }
  }),
  WIv = W({
    "index.js"() {
      I();
    }
  });
function kku(e) {
  return e.isAtom || e.spec.isolating || e.spec.createGapCursor;
}
function GIv(e) {
  for (let t = e.depth; t >= 0; t--) {
    let n = e.index(t),
      i = e.node(t);
    if (n == 0) {
      if (i.type.spec.isolating) return !0;
      continue;
    }
    for (let r = i.child(n - 1);; r = r.lastChild) {
      if (r.childCount == 0 && !r.inlineContent || kku(r.type)) return !0;
      if (r.inlineContent) return !1;
    }
  }
  return !0;
}
function jIv(e) {
  for (let t = e.depth; t >= 0; t--) {
    let n = e.indexAfter(t),
      i = e.node(t);
    if (n == i.childCount) {
      if (i.type.spec.isolating) return !0;
      continue;
    }
    for (let r = i.child(n);; r = r.firstChild) {
      if (r.childCount == 0 && !r.inlineContent || kku(r.type)) return !0;
      if (r.inlineContent) return !1;
    }
  }
  return !0;
}
function VIv() {
  return new Db({
    props: {
      decorations: KIv,
      createSelectionBetween(e, t, n) {
        return t.pos == n.pos && ste.valid(n) ? new ste(n) : null;
      },
      handleClick: qIv,
      handleKeyDown: Cku,
      handleDOMEvents: {
        beforeinput: zIv
      }
    }
  });
}
function U6i(e, t) {
  const n = e == "vert" ? t > 0 ? "down" : "up" : t > 0 ? "right" : "left";
  return function (i, r, s) {
    let o = i.selection,
      a = t > 0 ? o.$to : o.$from,
      c = o.empty;
    if (o instanceof Vg) {
      if (!s.endOfTextblock(n) || a.depth == 0) return !1;
      c = !1, a = i.doc.resolve(t > 0 ? a.after() : a.before());
    }
    let l = ste.findGapCursorFrom(a, t, c);
    return l ? (r && r(i.tr.setSelection(new ste(l))), !0) : !1;
  };
}
function qIv(e, t, n) {
  if (!e || !e.editable) return !1;
  let i = e.state.doc.resolve(t);
  if (!ste.valid(i)) return !1;
  let r = e.posAtCoords({
    left: n.clientX,
    top: n.clientY
  });
  return r && r.inside > -1 && M_.isSelectable(e.state.doc.nodeAt(r.inside)) ? !1 : (e.dispatch(e.state.tr.setSelection(new ste(i))), !0);
}
function zIv(e, t) {
  if (t.inputType != "insertCompositionText" || !(e.state.selection instanceof ste)) return !1;
  let {
      $from: n
    } = e.state.selection,
    i = n.parent.contentMatchAt(n.index()).findWrapping(e.state.schema.nodes.text);
  if (!i) return !1;
  let r = jd.empty;
  for (let o = i.length - 1; o >= 0; o--) r = jd.from(i[o].createAndFill(null, r));
  let s = e.state.tr.replace(n.pos, n.pos, new gm(r, 0, 0));
  return s.setSelection(Vg.near(s.doc.resolve(n.pos + 1))), e.dispatch(s), !1;
}
function KIv(e) {
  if (!(e.selection instanceof ste)) return null;
  let t = document.createElement("div");
  return t.className = "ProseMirror-gapcursor", wx.create(e.doc, [rT.widget(e.selection.head, t, {
    key: "gapcursor"
  })]);
}
var ste,
  wku,
  Cku,
  YIv = W({
    "index.js"() {
      I(), Nxi(), fk(), Kve(), JV(), ste = class Wlt extends lb {
        constructor(t) {
          super(t, t);
        }
        map(t, n) {
          let i = t.resolve(n.map(this.head));
          return Wlt.valid(i) ? new Wlt(i) : lb.near(i);
        }
        content() {
          return gm.empty;
        }
        eq(t) {
          return t instanceof Wlt && t.head == this.head;
        }
        toJSON() {
          return {
            type: "gapcursor",
            pos: this.head
          };
        }
        static fromJSON(t, n) {
          if (typeof n.pos != "number") throw new RangeError("Invalid input for GapCursor.fromJSON");
          return new Wlt(t.resolve(n.pos));
        }
        getBookmark() {
          return new wku(this.anchor);
        }
        static valid(t) {
          let n = t.parent;
          if (n.isTextblock || !GIv(t) || !jIv(t)) return !1;
          let i = n.type.spec.allowGapCursor;
          if (i != null) return i;
          let r = n.contentMatchAt(t.index()).defaultType;
          return r && r.isTextblock;
        }
        static findGapCursorFrom(t, n, i = !1) {
          e: for (;;) {
            if (!i && Wlt.valid(t)) return t;
            let r = t.pos,
              s = null;
            for (let o = t.depth;; o--) {
              let a = t.node(o);
              if (n > 0 ? t.indexAfter(o) < a.childCount : t.index(o) > 0) {
                s = a.child(n > 0 ? t.indexAfter(o) : t.index(o) - 1);
                break;
              } else if (o == 0) return null;
              r += n;
              let c = t.doc.resolve(r);
              if (Wlt.valid(c)) return c;
            }
            for (;;) {
              let o = n > 0 ? s.firstChild : s.lastChild;
              if (!o) {
                if (s.isAtom && !s.isText && !M_.isSelectable(s)) {
                  t = t.doc.resolve(r + s.nodeSize * n), i = !1;
                  continue e;
                }
                break;
              }
              s = o, r += n;
              let a = t.doc.resolve(r);
              if (Wlt.valid(a)) return a;
            }
            return null;
          }
        }
      }, ste.prototype.visible = !1, ste.findFrom = ste.findGapCursorFrom, lb.jsonID("gapcursor", ste), wku = class CXm {
        constructor(t) {
          this.pos = t;
        }
        map(t) {
          return new CXm(t.map(this.pos));
        }
        resolve(t) {
          let n = t.resolve(this.pos);
          return ste.valid(n) ? new ste(n) : lb.near(n);
        }
      }, Cku = Lxi({
        ArrowLeft: U6i("horiz", -1),
        ArrowRight: U6i("horiz", 1),
        ArrowUp: U6i("vert", -1),
        ArrowDown: U6i("vert", 1)
      });
    }
  }),
  XIv = W({
    "index.js"() {
      I();
    }
  });
function Tku({
  types: e,
  node: t
}) {
  return t && Array.isArray(e) && e.includes(t.type) || t?.type === e;
}