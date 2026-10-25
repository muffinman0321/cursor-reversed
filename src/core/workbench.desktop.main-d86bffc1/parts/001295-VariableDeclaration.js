var z$s,
  K$s,
  Y$s,
  QRu,
  nDn,
  JRu,
  eMu,
  DUi,
  P9v,
  PUi = W({
    "index.js"() {
      I(), D_(), v1(), FUs(), y4i(), fk(), z$s = k2.create({
        name: "tableCell",
        addOptions() {
          return {
            HTMLAttributes: {}
          };
        },
        content: "block+",
        addAttributes() {
          return {
            colspan: {
              default: 1
            },
            rowspan: {
              default: 1
            },
            colwidth: {
              default: null,
              parseHTML: e => {
                var t, n;
                const i = e.getAttribute("colwidth"),
                  r = i ? i.split(",").map(s => parseInt(s, 10)) : null;
                if (!r) {
                  const s = (t = e.closest("table")) == null ? void 0 : t.querySelectorAll("colgroup > col"),
                    o = Array.from(((n = e.parentElement) == null ? void 0 : n.children) || []).indexOf(e);
                  if (o && o > -1 && s && s[o]) {
                    const a = s[o].getAttribute("width");
                    return a ? [parseInt(a, 10)] : null;
                  }
                }
                return r;
              }
            }
          };
        },
        tableRole: "cell",
        isolating: !0,
        parseHTML() {
          return [{
            tag: "td"
          }];
        },
        renderHTML({
          HTMLAttributes: e
        }) {
          return ["td", t0(this.options.HTMLAttributes, e), 0];
        }
      }), K$s = k2.create({
        name: "tableHeader",
        addOptions() {
          return {
            HTMLAttributes: {}
          };
        },
        content: "block+",
        addAttributes() {
          return {
            colspan: {
              default: 1
            },
            rowspan: {
              default: 1
            },
            colwidth: {
              default: null,
              parseHTML: e => {
                const t = e.getAttribute("colwidth");
                return t ? t.split(",").map(i => parseInt(i, 10)) : null;
              }
            }
          };
        },
        tableRole: "header_cell",
        isolating: !0,
        parseHTML() {
          return [{
            tag: "th"
          }];
        },
        renderHTML({
          HTMLAttributes: e
        }) {
          return ["th", t0(this.options.HTMLAttributes, e), 0];
        }
      }), Y$s = k2.create({
        name: "tableRow",
        addOptions() {
          return {
            HTMLAttributes: {}
          };
        },
        content: "(tableCell | tableHeader)*",
        tableRole: "row",
        parseHTML() {
          return [{
            tag: "tr"
          }];
        },
        renderHTML({
          HTMLAttributes: e
        }) {
          return ["tr", t0(this.options.HTMLAttributes, e), 0];
        }
      }), QRu = class {
        constructor(e, t) {
          this.node = e, this.cellMinWidth = t, this.dom = document.createElement("div"), this.dom.className = "tableWrapper", this.table = this.dom.appendChild(document.createElement("table")), e.attrs.style && (this.table.style.cssText = e.attrs.style), this.colgroup = this.table.appendChild(document.createElement("colgroup")), YRu(e, this.colgroup, this.table, t), this.contentDOM = this.table.appendChild(document.createElement("tbody"));
        }
        update(e) {
          return e.type !== this.node.type ? !1 : (this.node = e, YRu(e, this.colgroup, this.table, this.cellMinWidth), !0);
        }
        ignoreMutation(e) {
          const t = e.target,
            n = this.dom.contains(t),
            i = this.contentDOM.contains(t);
          return !!(n && !i && (e.type === "attributes" || e.type === "childList" || e.type === "characterData"));
        }
      }, nDn = ({
        editor: e
      }) => {
        const {
          selection: t
        } = e.state;
        if (!M9v(t)) return !1;
        let n = 0;
        const i = nvl(t.ranges[0].$from, s => s.type.name === "table");
        return i?.node.descendants(s => {
          if (s.type.name === "table") return !1;
          ["tableCell", "tableHeader"].includes(s.type.name) && (n += 1);
        }), n === t.ranges.length ? (e.commands.deleteTable(), !0) : !1;
      }, JRu = "", eMu = ZRu, DUi = k2.create({
        name: "table",
        addOptions() {
          return {
            HTMLAttributes: {},
            resizable: !1,
            renderWrapper: !1,
            handleWidth: 5,
            cellMinWidth: 25,
            View: QRu,
            lastColumnResizable: !0,
            allowTableNodeSelection: !1
          };
        },
        content: "tableRow+",
        tableRole: "table",
        isolating: !0,
        group: "block",
        parseHTML() {
          return [{
            tag: "table"
          }];
        },
        renderHTML({
          node: e,
          HTMLAttributes: t
        }) {
          const {
              colgroup: n,
              tableWidth: i,
              tableMinWidth: r
            } = x9v(e, this.options.cellMinWidth),
            s = t.style;
          function o() {
            return s || (i ? `width: ${i}` : `min-width: ${r}`);
          }
          const a = ["table", t0(this.options.HTMLAttributes, t, {
            style: o()
          }), n, ["tbody", 0]];
          return this.options.renderWrapper ? ["div", {
            class: "tableWrapper"
          }, a] : a;
        },
        parseMarkdown: (e, t) => {
          const n = [];
          if (e.header) {
            const i = [];
            e.header.forEach(r => {
              i.push(t.createNode("tableHeader", {}, [{
                type: "paragraph",
                content: t.parseInline(r.tokens)
              }]));
            }), n.push(t.createNode("tableRow", {}, i));
          }
          return e.rows && e.rows.forEach(i => {
            const r = [];
            i.forEach(s => {
              r.push(t.createNode("tableCell", {}, [{
                type: "paragraph",
                content: t.parseInline(s.tokens)
              }]));
            }), n.push(t.createNode("tableRow", {}, r));
          }), t.createNode("table", void 0, n);
        },
        renderMarkdown: (e, t) => eMu(e, t),
        addCommands() {
          return {
            insertTable: ({
              rows: e = 3,
              cols: t = 3,
              withHeaderRow: n = !0
            } = {}) => ({
              tr: i,
              dispatch: r,
              editor: s
            }) => {
              const o = R9v(s.schema, e, t, n);
              if (r) {
                const a = i.selection.from + 1;
                i.replaceSelectionWith(o).scrollIntoView().setSelection(Vg.near(i.doc.resolve(a)));
              }
              return !0;
            },
            addColumnBefore: () => ({
              state: e,
              dispatch: t
            }) => jAv(e, t),
            addColumnAfter: () => ({
              state: e,
              dispatch: t
            }) => VAv(e, t),
            deleteColumn: () => ({
              state: e,
              dispatch: t
            }) => zAv(e, t),
            addRowBefore: () => ({
              state: e,
              dispatch: t
            }) => YAv(e, t),
            addRowAfter: () => ({
              state: e,
              dispatch: t
            }) => XAv(e, t),
            deleteRow: () => ({
              state: e,
              dispatch: t
            }) => QAv(e, t),
            deleteTable: () => ({
              state: e,
              dispatch: t
            }) => rRv(e, t),
            mergeCells: () => ({
              state: e,
              dispatch: t
            }) => OCu(e, t),
            splitCell: () => ({
              state: e,
              dispatch: t
            }) => FCu(e, t),
            toggleHeaderColumn: () => ({
              state: e,
              dispatch: t
            }) => _Mn("column")(e, t),
            toggleHeaderRow: () => ({
              state: e,
              dispatch: t
            }) => _Mn("row")(e, t),
            toggleHeaderCell: () => ({
              state: e,
              dispatch: t
            }) => ZCu(e, t),
            mergeOrSplit: () => ({
              state: e,
              dispatch: t
            }) => OCu(e, t) ? !0 : FCu(e, t),
            setCellAttribute: (e, t) => ({
              state: n,
              dispatch: i
            }) => tRv(e, t)(n, i),
            goToNextCell: () => ({
              state: e,
              dispatch: t
            }) => UCu(1)(e, t),
            goToPreviousCell: () => ({
              state: e,
              dispatch: t
            }) => UCu(-1)(e, t),
            fixTables: () => ({
              state: e,
              dispatch: t
            }) => (t && DCu(e), !0),
            setCellSelection: e => ({
              tr: t,
              dispatch: n
            }) => {
              if (n) {
                const i = $D.create(t.doc, e.anchorCell, e.headCell);
                t.setSelection(i);
              }
              return !0;
            }
          };
        },
        addKeyboardShortcuts() {
          return {
            Tab: () => this.editor.commands.goToNextCell() ? !0 : this.editor.can().addRowAfter() ? this.editor.chain().addRowAfter().goToNextCell().run() : !1,
            "Shift-Tab": () => this.editor.commands.goToPreviousCell(),
            Backspace: nDn,
            "Mod-Backspace": nDn,
            Delete: nDn,
            "Mod-Delete": nDn
          };
        },
        addProseMirrorPlugins() {
          return [...(this.options.resizable && this.editor.isEditable ? [hRv({
            handleWidth: this.options.handleWidth,
            cellMinWidth: this.options.cellMinWidth,
            defaultCellMinWidth: this.options.cellMinWidth,
            View: this.options.View,
            lastColumnResizable: this.options.lastColumnResizable
          })] : []), SRv({
            allowTableNodeSelection: this.options.allowTableNodeSelection
          })];
        },
        extendNodeSchema(e) {
          const t = {
            name: e.name,
            options: e.options,
            storage: e.storage
          };
          return {
            tableRole: wR(Kf(e, "tableRole", t))
          };
        }
      }), P9v = SS.create({
        name: "tableKit",
        addExtensions() {
          const e = [];
          return this.options.table !== !1 && e.push(DUi.configure(this.options.table)), this.options.tableCell !== !1 && e.push(z$s.configure(this.options.tableCell)), this.options.tableHeader !== !1 && e.push(K$s.configure(this.options.tableHeader)), this.options.tableRow !== !1 && e.push(Y$s.configure(this.options.tableRow)), e;
        }
      });
    }
  }),
  L9v = W({
    "index.js"() {
      I(), PUi();
    }
  }),
  N9v = W({
    "index.js"() {
      I(), PUi();
    }
  }),
  O9v = W({
    "index.js"() {
      I(), PUi();
    }
  });
function F9v(e) {
  return iMu.test(e.trim());
}
function B9v(e, t) {
  const n = [],
    i = new Map(),
    r = e.firstChild,
    s = r != null && r.childCount > 0 && r.firstChild?.type.spec.tableRole === "header_cell",
    o = vF.get(e);
  for (const a of new Set(o.map)) {
    const c = e.nodeAt(a),
      l = c?.type.spec.tableRole;
    if (c == null || l !== "cell" && l !== "header_cell") continue;
    const u = o.findCell(a);
    if (u.left === 0) continue;
    const h = t + 1 + a;
    n.push({
      column: u.left,
      from: h,
      to: h + c.nodeSize
    });
    const p = c.textContent.trim();
    if (!(s && u.top === 0) && !rMu.test(p) && u.right - u.left === 1) {
      const f = F9v(p);
      i.set(u.left, (i.get(u.left) ?? !0) && f);
    }
  }
  return n.filter(a => i.get(a.column) === !0).map(a => rT.node(a.from, a.to, {
    [nMu]: ""
  }));
}
function tMu(e) {
  const t = [];
  return e.descendants((n, i) => n.type.spec.tableRole === "table" ? (t.push(...B9v(n, i)), !1) : !n.isTextblock), wx.create(e, t);
}
var nMu,
  X$s,
  Z$s,
  iMu,
  rMu,
  Q$s,
  sMu,
  U9v = W({
    "TableNumericColumns.js"() {
      "use strict";

      I(), D_(), v1(), FUs(), Pee(), y4i(), JV(), fk(), nMu = "data-rte-numeric", X$s = String.raw`[+\-\u2212\u00b1~\u2248<>\u2264\u2265]?[$\u20ac\u00a3\u00a5\u20b9]?\d(?:[\d,.\s]*\d)?\s?(?:%|pp|pts?|bps|[kmbt]|bn|x|\u00d7|ms|s|h|[kmgt]b)?`, Z$s = String.raw`${X$s}(?:(?:\s/\s|\s?[\u2013\u2014]\s?|-|\sto\s)${X$s})?`, iMu = new RegExp(String.raw`^(?:${Z$s}|\(${Z$s}\))$`, "i"), rMu = /^(?:|[-\u2013\u2014]|n\/?a)$/i, Q$s = new Xy("tableNumericColumns"), sMu = SS.create({
        name: "tableNumericColumns",
        addProseMirrorPlugins() {
          return [new Db({
            key: Q$s,
            state: {
              init: (e, t) => tMu(t.doc),
              apply: (e, t) => e.docChanged ? tMu(e.doc) : t
            },
            props: {
              decorations: e => Q$s.getState(e)
            }
          })];
        }
      });
    }
  });
function oMu(e) {
  return e.replace(/\s+/g, " ").trim();
}
function $9v(e) {
  return [e.header ?? [], ...(e.rows ?? [])].map(t => t.map(n => oMu(n.text)));
}
function H9v(e, t) {
  return (e.content ?? []).map(n => (n.content ?? []).map(i => {
    const r = i.content ?? [],
      s = r.length > 1 ? r.map(o => t.renderChildren(o)).join("") : t.renderChildren(r);
    return oMu(s);
  }));
}
function W9v(e) {
  const t = [];
  for (const n of e.content ?? []) (n.content ?? []).forEach((i, r) => {
    const s = i.attrs?.markdownAlign;
    t[r] == null && (s === "left" || s === "center" || s === "right") && (t[r] = s);
  });
  return t;
}
function G9v(e, t) {
  if (!t.some(Boolean)) return e;
  const n = e.split(`
`),
    i = n[1]?.split("|").slice(1, -1);
  if (!i) return e;
  const r = i.map((s, o) => {
    const a = s.trim().length;
    switch (t[o]) {
      case "left":
        return `:${"-".repeat(a - 1)}`;
      case "right":
        return `${"-".repeat(a - 1)}:`;
      case "center":
        return `:${"-".repeat(Math.max(1, a - 2))}:`;
      default:
        return s.trim();
    }
  });
  return n[1] = `| ${r.join(" | ")} |`, n.join(`
`);
}
function aMu(e = {}) {
  const {
    resizable: t = !0,
    cellMinWidth: n = 50,
    renderWrapper: i = !1
  } = e;
  return {
    name: "table",
    extensions: [uMu.configure({
      resizable: t,
      cellMinWidth: n,
      renderWrapper: i
    }), Y$s, cMu, lMu, sMu]
  };
}
var iDn,
  cMu,
  lMu,
  uMu,
  j9v = W({
    "TablePlugin.js"() {
      "use strict";

      I(), PUi(), L9v(), N9v(), O9v(), U9v(), iDn = {
        default: null,
        parseHTML: () => null,
        renderHTML: () => ({})
      }, cMu = z$s.extend({
        addAttributes() {
          return {
            ...this.parent?.(),
            markdownAlign: iDn
          };
        }
      }), lMu = K$s.extend({
        addAttributes() {
          return {
            ...this.parent?.(),
            markdownAlign: iDn
          };
        }
      }), uMu = DUi.extend({
        addAttributes() {
          return {
            ...this.parent?.(),
            markdownSource: iDn,
            markdownCells: iDn
          };
        },
        parseMarkdown(e, t) {
          const n = DUi.config.parseMarkdown?.(e, t),
            i = e,
            r = i.align ?? [];
          return {
            ...n,
            attrs: {
              ...n.attrs,
              markdownSource: i.raw?.replace(/\n+$/, "") ?? null,
              markdownCells: JSON.stringify($9v(i))
            },
            content: (n.content ?? []).map(s => ({
              ...s,
              content: (s.content ?? []).map((o, a) => r[a] ? {
                ...o,
                attrs: {
                  ...o.attrs,
                  markdownAlign: r[a]
                }
              } : o)
            }))
          };
        },
        renderMarkdown(e, t) {
          const {
            markdownSource: n,
            markdownCells: i
          } = e.attrs ?? {};
          return typeof n == "string" && i === JSON.stringify(H9v(e, t)) ? n : G9v(ZRu(e, t).replace(/^\n+|\n+$/g, ""), W9v(e));
        }
      });
    }
  });
function V9v(e) {
  return e.split(J$s).map(t => ({
    tokens: t.length > 0 ? [{
      text: t
    }] : []
  }));
}
function q9v(e) {
  if (!e) return null;
  const i = (_7l(e).language.split(dMu, 1)[0] ?? "").trim();
  return i.length > 0 ? i : null;
}
function z9v(e) {
  return {
    text: e.content,
    color: e.color,
    fontStyle: e.fontStyle,
    tokenClass: e.className
  };
}
function K9v(e, t) {
  return {
    async tokenize(n, i) {
      const r = q9v(i);
      if (!r) return V9v(n);
      const s = n.split(J$s),
        o = await e({
          language: r,
          text: n,
          lineNumbers: s.map((a, c) => c + 1)
        });
      return s.map((a, c) => {
        const l = o.get(c + 1);
        return l === void 0 ? {
          tokens: a.length > 0 ? [{
            text: a
          }] : []
        } : {
          tokens: l.map(z9v)
        };
      });
    },
    ...(t === void 0 ? {} : {
      onDidChange: t
    })
  };
}
var dMu,
  J$s,
  Y9v = W({
    "LineCodeBlockTokenizer.js"() {
      "use strict";

      I(), b7l(), dMu = /\s+|:|,|(?!^)\{|\?/, J$s = /\r\n|\r|\n/;
    }
  }),
  hMu,
  pMu,
  mMu,
  X9v = W({
    "index.js"() {
      I(), D_(), hMu = /(?:^|\s)(!\[(.+|:?)]\((\S+)(?:(?:\s+)["'](\S+)["'])?\))$/, pMu = k2.create({
        name: "image",
        addOptions() {
          return {
            inline: !1,
            allowBase64: !1,
            HTMLAttributes: {},
            resize: !1
          };
        },
        inline() {
          return this.options.inline;
        },
        group() {
          return this.options.inline ? "inline" : "block";
        },
        draggable: !0,
        addAttributes() {
          return {
            src: {
              default: null
            },
            alt: {
              default: null
            },
            title: {
              default: null
            },
            width: {
              default: null
            },
            height: {
              default: null
            }
          };
        },
        parseHTML() {
          return [{
            tag: this.options.allowBase64 ? "img[src]" : 'img[src]:not([src^="data:"])'
          }];
        },
        renderHTML({
          HTMLAttributes: e
        }) {
          return ["img", t0(this.options.HTMLAttributes, e)];
        },
        parseMarkdown: (e, t) => t.createNode("image", {
          src: e.href,
          title: e.title,
          alt: e.text
        }),
        renderMarkdown: e => {
          var t, n, i, r, s, o;
          const a = (n = (t = e.attrs) == null ? void 0 : t.src) != null ? n : "",
            c = (r = (i = e.attrs) == null ? void 0 : i.alt) != null ? r : "",
            l = (o = (s = e.attrs) == null ? void 0 : s.title) != null ? o : "";
          return l ? `![${c}](${a} "${l}")` : `![${c}](${a})`;
        },
        addNodeView() {
          if (!this.options.resize || !this.options.resize.enabled || typeof document > "u") return null;
          const {
            directions: e,
            minWidth: t,
            minHeight: n,
            alwaysPreserveAspectRatio: i
          } = this.options.resize;
          return ({
            node: r,
            getPos: s,
            HTMLAttributes: o,
            editor: a
          }) => {
            const c = document.createElement("img");
            Object.entries(o).forEach(([h, p]) => {
              if (p != null) switch (h) {
                case "width":
                case "height":
                  break;
                default:
                  c.setAttribute(h, p);
                  break;
              }
            }), c.src = o.src;
            const l = new W_l({
                element: c,
                editor: a,
                node: r,
                getPos: s,
                onResize: (h, p) => {
                  c.style.width = `${h}px`, c.style.height = `${p}px`;
                },
                onCommit: (h, p) => {
                  const g = s();
                  g !== void 0 && this.editor.chain().setNodeSelection(g).updateAttributes(this.name, {
                    width: h,
                    height: p
                  }).run();
                },
                onUpdate: (h, p, g) => h.type === r.type,
                options: {
                  directions: e,
                  min: {
                    width: t,
                    height: n
                  },
                  preserveAspectRatio: i === !0
                }
              }),
              u = l.dom;
            return u.style.visibility = "hidden", u.style.pointerEvents = "none", c.onload = () => {
              u.style.visibility = "", u.style.pointerEvents = "";
            }, l;
          };
        },
        addCommands() {
          return {
            setImage: e => ({
              commands: t
            }) => t.insertContent({
              type: this.name,
              attrs: e
            })
          };
        },
        addInputRules() {
          return [_vl({
            find: hMu,
            type: this.type,
            getAttributes: e => {
              const [,, t, n, i] = e;
              return {
                src: n,
                alt: t,
                title: i
              };
            }
          })];
        }
      }), mMu = pMu;
    }
  });
function Z9v(e, t = {}) {
  const n = Awu.extend({
      parseMarkdown: (r, s) => s.createNode("paragraph", void 0, s.parseInline(r.tokens ?? []))
    }),
    i = mMu.extend({
      parseHTML() {
        const r = this.parent?.() ?? [];
        return t.figure ? [{
          tag: "span[data-rte-image]",
          getAttrs: s => {
            const o = s.querySelector("img");
            if (o === null) return !1;
            const a = s.querySelector("[data-rte-image-caption]")?.textContent?.trim(),
              c = s.getAttribute("data-rte-image-src");
            return {
              src: c !== null && c.length > 0 ? c : o.getAttribute("src"),
              alt: o.getAttribute("alt"),
              title: a !== void 0 && a.length > 0 ? a : o.getAttribute("title")
            };
          }
        }, ...r] : r;
      },
      renderHTML({
        HTMLAttributes: r
      }) {
        const s = r.src;
        if (typeof s != "string") return ["img", t0(this.options.HTMLAttributes, r)];
        const o = e(s),
          a = ["img", t0(this.options.HTMLAttributes, r, {
            src: o
          })];
        if (!t.figure) return a;
        const c = r.title,
          l = typeof c == "string" && c.trim().length > 0 ? [["span", {
            "data-rte-image-caption": ""
          }, c]] : [];
        return ["span", {
          "data-rte-image": "",
          "data-rte-image-src": s,
          ...(o.length === 0 ? {
            "data-rte-image-blocked": ""
          } : {})
        }, a, ...l];
      }
    }).configure({
      allowBase64: !0,
      inline: !0
    });
  return [n, i];
}
var Q9v = W({
  "RichTextEditorImageExtension.js"() {
    "use strict";

    I(), D_(), X9v(), Rwu();
  }
});
import { jsx as gMu } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as J9v } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useRef as eHs, useLayoutEffect as fMu } from "./react-runtime/react/esm-index-production.js";
function e6v(e) {
  const t = J9v(19),
    {
      scroller: n,
      contentKey: i,
      style: r,
      direction: s
    } = e,
    o = s === void 0 ? "vertical" : s,
    a = eHs(null),
    c = eHs(null),
    l = eHs(null);
  let u, h;
  t[0] !== o || t[1] !== n ? (u = () => {
    const w = a.current,
      E = c.current;
    if (n === null || w === null || E === null) return;
    const x = new cMi({
      viewport: n,
      scrollbar: w,
      thumb: E,
      direction: o
    });
    return x.attach(), l.current = x, () => {
      l.current = null, x.detach(), w.dataset.scrollable = "false";
    };
  }, h = [o, n], t[0] = o, t[1] = n, t[2] = u, t[3] = h) : (u = t[2], h = t[3]), fMu(u, h);
  let p;
  t[4] === Symbol.for("react.memo_cache_sentinel") ? (p = () => {
    l.current?.refresh();
  }, t[4] = p) : p = t[4];
  let g;
  t[5] !== i ? (g = [i], t[5] = i, t[6] = g) : g = t[6], fMu(p, g);
  let f;
  t[7] !== o || t[8] !== r ? (f = Pn(Bks({
    direction: o,
    orientation: o,
    visibility: "always"
  }), vMu.vars, r), t[7] = o, t[8] = r, t[9] = f) : f = t[9];
  let v;
  t[10] !== o ? (v = Pn(Uks(o, !1)), t[10] = o, t[11] = v) : v = t[11];
  let b;
  t[12] !== o || t[13] !== v ? (b = gMu("div", {
    ref: c,
    ...v,
    "data-orientation": o
  }), t[12] = o, t[13] = v, t[14] = b) : b = t[14];
  let y;
  return t[15] !== o || t[16] !== f || t[17] !== b ? (y = gMu("div", {
    ref: a,
    ...f,
    "data-orientation": o,
    "data-scrollable": "false",
    role: "presentation",
    "aria-hidden": "true",
    children: b
  }), t[15] = o, t[16] = f, t[17] = b, t[18] = y) : y = t[18], y;
}
var vMu,
  t6v = W({
    "overlay-scrollbar.js"() {
      "use strict";

      I(), Ac(), RM(), n0l(), vMu = {
        vars: {
          "--scrollbar-size": "ui-1ekbvf6",
          "--scrollbar-inset": "ui-1logqu4",
          "--scrollbar-thumb-top-offset": "ui-ue8zzd",
          $$css: !0
        }
      };
    }
  });
import { jsxs as tHs, jsx as LUi } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as n6v } from "./react-runtime/react/esm-compiler-runtime-production.js";
function i6v() {
  return _Mu.base;
}
function r6v() {
  return bMu.base;
}
function s6v() {
  return yMu.base;
}
function o6v() {
  return [SMu.base, lFv()];
}
function a6v() {
  return kMu.base;
}
function c6v() {
  return wMu.base;
}
function l6v(e = "tinted") {
  return [NUi.base, e === "tinted" && NUi.tinted, e === "elevated" && NUi.elevated];
}
function Vv(e) {
  const t = n6v(22),
    {
      title: n,
      description: i,
      trailing: r,
      children: s,
      bodyClassName: o,
      bodyStyle: a,
      bodyBackground: c
    } = e,
    l = c === void 0 ? "tinted" : c,
    u = n != null || i != null || r != null;
  let h;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (h = qr({
    rootClass: "ui-section",
    stylexStyles: i6v()
  }), t[0] = h) : h = t[0];
  const p = h;
  let g;
  t[1] === Symbol.for("react.memo_cache_sentinel") ? (g = Pn(r6v()), t[1] = g) : g = t[1];
  const f = g;
  let v;
  t[2] === Symbol.for("react.memo_cache_sentinel") ? (v = Pn(s6v()), t[2] = v) : v = t[2];
  const b = v;
  let y;
  t[3] === Symbol.for("react.memo_cache_sentinel") ? (y = qr({
    rootClass: "ui-section__title",
    stylexStyles: o6v()
  }), t[3] = y) : y = t[3];
  const w = y;
  let E;
  t[4] === Symbol.for("react.memo_cache_sentinel") ? (E = Pn(a6v()), t[4] = E) : E = t[4];
  const x = E;
  let A;
  t[5] === Symbol.for("react.memo_cache_sentinel") ? (A = Pn(c6v()), t[5] = A) : A = t[5];
  const M = A;
  let D;
  t[6] !== l || t[7] !== o || t[8] !== a ? (D = qr({
    rootClass: "ui-section__body",
    stylexStyles: [l6v(l), a],
    className: o
  }), t[6] = l, t[7] = o, t[8] = a, t[9] = D) : D = t[9];
  const L = D;
  let O;
  t[10] !== i || t[11] !== u || t[12] !== n || t[13] !== r ? (O = u && tHs("header", {
    className: f.className,
    style: f.style,
    children: [tHs("div", {
      className: b.className,
      style: b.style,
      children: [n != null && LUi("h3", {
        className: w.className,
        style: w.style,
        children: n
      }), r != null && LUi("div", {
        className: x.className,
        style: x.style,
        children: r
      })]
    }), i != null && LUi("p", {
      className: M.className,
      style: M.style,
      children: i
    })]
  }), t[10] = i, t[11] = u, t[12] = n, t[13] = r, t[14] = O) : O = t[14];
  let F;
  t[15] !== L.className || t[16] !== L.style || t[17] !== s ? (F = LUi("div", {
    className: L.className,
    style: L.style,
    children: s
  }), t[15] = L.className, t[16] = L.style, t[17] = s, t[18] = F) : F = t[18];
  let H;
  return t[19] !== F || t[20] !== O ? (H = tHs("section", {
    className: p.className,
    style: p.style,
    children: [O, F]
  }), t[19] = F, t[20] = O, t[21] = H) : H = t[21], H;
}
var _Mu,
  bMu,
  yMu,
  SMu,
  kMu,
  wMu,
  NUi,
  u6v = W({
    "section.js"() {
      "use strict";

      I(), Ac(), QEu(), yh(), _Mu = {
        base: {
          k1xSpc: "ui-78zum5",
          kXwgrk: "ui-dt5ytf",
          kGNEyG: "ui-1qjc9v5",
          kSGwAc: "ui-kh2ocl",
          kOIVth: "ui-ehausa",
          $$css: !0
        }
      }, bMu = {
        base: {
          k1xSpc: "ui-78zum5",
          kXwgrk: "ui-dt5ytf",
          kSGwAc: "ui-kh2ocl",
          kLKAdn: "ui-exx8yu",
          kpe85a: "ui-g31tg3",
          kGO01o: "ui-18d9i69",
          kE3dHu: "ui-yab65l",
          kOIVth: "ui-137clkk",
          $$css: !0
        }
      }, yMu = {
        base: {
          k1xSpc: "ui-78zum5",
          kGNEyG: "ui-6s0dn4",
          k1C7PZ: "ui-vptqrk",
          khm7nJ: "ui-nz9w4z",
          kjj79g: "ui-1qughib",
          kwnvtZ: "ui-1a02dak",
          $$css: !0
        }
      }, SMu = {
        base: {
          kGuDYH: "ui-1wm8ruf",
          kLWn49: "ui-spwq11",
          kMwMTN: "ui-19aaqeu",
          keoZOQ: "ui-dj266r",
          km5ZXQ: "ui-1yf7rl7",
          k1K539: "ui-at24cr",
          koQZXg: "ui-j3b58b",
          k63SB2: "ui-20ajya",
          kTgw9: "ui-13faqbe",
          kHjlTd: "ui-1mzt3pk",
          $$css: !0
        }
      }, kMu = {
        base: {
          k1xSpc: "ui-78zum5",
          kGNEyG: "ui-6s0dn4",
          kmuXW: "ui-2lah0s",
          $$css: !0
        }
      }, wMu = {
        base: {
          keoZOQ: "ui-dj266r",
          km5ZXQ: "ui-1yf7rl7",
          k1K539: "ui-at24cr",
          koQZXg: "ui-j3b58b",
          kGuDYH: "ui-1wm8ruf",
          kLWn49: "ui-spwq11",
          kMwMTN: "ui-4b2ntj",
          kTgw9: "ui-13faqbe",
          kHjlTd: "ui-1mzt3pk",
          $$css: !0
        }
      }, NUi = {
        base: {
          k1xSpc: "ui-78zum5",
          kXwgrk: "ui-dt5ytf",
          kSGwAc: "ui-kh2ocl",
          $$css: !0
        },
        tinted: {
          kWkggS: "ui-1ciwos8",
          kaIpWk: "ui-1pkpdue",
          kVQacm: "ui-7giv3",
          $$css: !0
        },
        elevated: {
          kWkggS: "ui-f1vpex",
          kEafiO: "ui-178xt8z",
          kPef9Z: "ui-13fuv20",
          kLZC3w: "ui-1aeic0j",
          kWqL5O: "ui-s1s249",
          kSWEuD: "ui-32b0ac",
          k26BEO: "ui-141kqco",
          kt9PQ7: "ui-so031l",
          kfdmCh: "ui-1q0q8m5",
          kL6WhQ: "ui-17fyfba",
          kZ1KPB: "ui-e0pwq",
          k4WBpm: "ui-19ypqd9",
          kaZRDh: "ui-1arpupx",
          kaIpWk: "ui-1pkpdue",
          kVQacm: "ui-7giv3",
          $$css: !0
        }
      };
    }
  });
import { jsx as OUi, jsxs as d6v } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as CMu } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { createContext as h6v, use as p6v } from "./react-runtime/react/esm-index-production.js";
function TMu(e, t) {
  return e === "outline" ? AMu[t] : xMu[t];
}
function m6v(e, t) {
  return e === "outline" ? IMu[t] : qve[t];
}
function g6v() {
  const e = p6v(iHs);
  if (e === null) throw new Error("SegmentedControl.Item must be used within SegmentedControl");
  return e;
}
function f6v(e) {
  const t = CMu(50);
  let n, i, r, s, o, a, c, l, u, h, p, g;
  t[0] !== e ? ({
    value: g,
    defaultValue: s,
    onValueChange: o,
    variant: c,
    size: l,
    rounded: u,
    disabled: h,
    fullWidth: p,
    children: r,
    "aria-label": n,
    "aria-labelledby": i,
    ...a
  } = e, t[0] = e, t[1] = n, t[2] = i, t[3] = r, t[4] = s, t[5] = o, t[6] = a, t[7] = c, t[8] = l, t[9] = u, t[10] = h, t[11] = p, t[12] = g) : (n = t[1], i = t[2], r = t[3], s = t[4], o = t[5], a = t[6], c = t[7], l = t[8], u = t[9], h = t[10], p = t[11], g = t[12]);
  const f = c === void 0 ? "default" : c,
    v = l === void 0 ? "md" : l,
    b = u === void 0 ? !1 : u,
    y = h === void 0 ? !1 : h,
    w = p === void 0 ? !1 : p;
  let E;
  t[13] !== y || t[14] !== w || t[15] !== b || t[16] !== v || t[17] !== f ? (E = {
    variant: f,
    size: v,
    rounded: b,
    disabled: y,
    fullWidth: w
  }, t[13] = y, t[14] = w, t[15] = b, t[16] = v, t[17] = f, t[18] = E) : E = t[18];
  const x = E,
    A = b || void 0;
  let M;
  t[19] === Symbol.for("react.memo_cache_sentinel") ? (M = {
    0: {
      className: "ui-3nfvp2 ui-1qjc9v5 ui-9f619 ui-2lah0s ui-eq5yr9 ui-193iq5w"
    },
    1: {
      className: "ui-3nfvp2 ui-1qjc9v5 ui-9f619 ui-2lah0s ui-193iq5w ui-h8yej3"
    }
  }, t[19] = M) : M = t[19];
  const D = M[!!w << 0],
    L = y || void 0;
  let O;
  t[20] !== b || t[21] !== v || t[22] !== f ? (O = Pn(lHt.base, lHt.padded, EMu[v], f === "default" && lHt.default, f === "outline" && lHt.outline, b ? lHt.rounded : T0e[v]), t[20] = b, t[21] = v, t[22] = f, t[23] = O) : O = t[23];
  let F;
  t[24] !== b || t[25] !== v || t[26] !== f ? (F = Pn(nHs.base, b ? nHs.rounded : TMu(f, v)), t[24] = b, t[25] = v, t[26] = f, t[27] = F) : F = t[27];
  let H;
  t[28] !== F ? (H = OUi(L5i, {
    "data-component": "segmented-control-indicator",
    ...F
  }), t[28] = F, t[29] = H) : H = t[29];
  let B;
  t[30] !== n || t[31] !== i || t[32] !== r || t[33] !== L || t[34] !== O || t[35] !== H ? (B = d6v(N5i, {
    activateOnFocus: !0,
    "aria-label": n,
    "aria-labelledby": i,
    "data-component": "segmented-control-list",
    "data-disabled": L,
    ...O,
    children: [r, H]
  }), t[30] = n, t[31] = i, t[32] = r, t[33] = L, t[34] = O, t[35] = H, t[36] = B) : B = t[36];
  let G;
  t[37] !== s || t[38] !== o || t[39] !== a || t[40] !== v || t[41] !== B || t[42] !== A || t[43] !== D || t[44] !== g || t[45] !== f ? (G = OUi(M5i, {
    ...a,
    value: g,
    defaultValue: s,
    onValueChange: o,
    "data-component": "segmented-control",
    "data-size": v,
    "data-variant": f,
    "data-rounded": A,
    ...D,
    children: B
  }), t[37] = s, t[38] = o, t[39] = a, t[40] = v, t[41] = B, t[42] = A, t[43] = D, t[44] = g, t[45] = f, t[46] = G) : G = t[46];
  let j;
  return t[47] !== x || t[48] !== G ? (j = OUi(iHs.Provider, {
    value: x,
    children: G
  }), t[47] = x, t[48] = G, t[49] = j) : j = t[49], j;
}
function v6v(e) {
  const t = CMu(19);
  let n, i, r, s;
  t[0] !== e ? ({
    value: s,
    disabled: r,
    children: n,
    ...i
  } = e, t[0] = e, t[1] = n, t[2] = i, t[3] = r, t[4] = s) : (n = t[1], i = t[2], r = t[3], s = t[4]);
  const o = r === void 0 ? !1 : r,
    a = g6v(),
    c = a.disabled || o,
    l = a.size,
    u = a.variant,
    h = a.rounded || void 0;
  let p;
  t[5] !== a.fullWidth || t[6] !== a.rounded || t[7] !== a.size || t[8] !== a.variant ? (p = Pn(gIi.root, Vve.content, a6t.root, a.rounded ? rDn.rounded : TMu(a.variant, a.size), m6v(a.variant, a.size), Vve.size[a.size], a.size === "sm" ? zV.root : Vve.typography[a.size], rDn.base, a.variant === "compact" && rDn.compact, a.fullWidth && rDn.fullWidth), t[5] = a.fullWidth, t[6] = a.rounded, t[7] = a.size, t[8] = a.variant, t[9] = p) : p = t[9];
  let g;
  return t[10] !== n || t[11] !== a.size || t[12] !== a.variant || t[13] !== i || t[14] !== c || t[15] !== h || t[16] !== p || t[17] !== s ? (g = OUi(P5i, {
    ...i,
    value: s,
    disabled: c,
    "data-component": "segmented-control-item",
    "data-size": l,
    "data-variant": u,
    "data-rounded": h,
    ...p,
    children: n
  }), t[10] = n, t[11] = a.size, t[12] = a.variant, t[13] = i, t[14] = c, t[15] = h, t[16] = p, t[17] = s, t[18] = g) : g = t[18], g;
}