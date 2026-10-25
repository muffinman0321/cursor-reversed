var s7a,
  o7a,
  a7a,
  oKp,
  gki,
  aKp,
  lKp,
  bYr,
  gpk,
  yYr = L({
    "index.js"() {
      E(), Dy(), wE(), _6a(), wzr(), R0(), s7a = B6.create({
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
              parseHTML: t => {
                var e, n;
                const i = t.getAttribute("colwidth"),
                  r = i ? i.split(",").map(s => parseInt(s, 10)) : null;
                if (!r) {
                  const s = (e = t.closest("table")) == null ? void 0 : e.querySelectorAll("colgroup > col"),
                    o = Array.from(((n = t.parentElement) == null ? void 0 : n.children) || []).indexOf(t);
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
          HTMLAttributes: t
        }) {
          return ["td", UT(this.options.HTMLAttributes, t), 0];
        }
      }), o7a = B6.create({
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
              parseHTML: t => {
                const e = t.getAttribute("colwidth");
                return e ? e.split(",").map(i => parseInt(i, 10)) : null;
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
          HTMLAttributes: t
        }) {
          return ["th", UT(this.options.HTMLAttributes, t), 0];
        }
      }), a7a = B6.create({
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
          HTMLAttributes: t
        }) {
          return ["tr", UT(this.options.HTMLAttributes, t), 0];
        }
      }), oKp = class {
        constructor(t, e) {
          this.node = t, this.cellMinWidth = e, this.dom = document.createElement("div"), this.dom.className = "tableWrapper", this.table = this.dom.appendChild(document.createElement("table")), t.attrs.style && (this.table.style.cssText = t.attrs.style), this.colgroup = this.table.appendChild(document.createElement("colgroup")), iKp(t, this.colgroup, this.table, e), this.contentDOM = this.table.appendChild(document.createElement("tbody"));
        }
        update(t) {
          return t.type !== this.node.type ? !1 : (this.node = t, iKp(t, this.colgroup, this.table, this.cellMinWidth), !0);
        }
        ignoreMutation(t) {
          const e = t.target,
            n = this.dom.contains(e),
            i = this.contentDOM.contains(e);
          return !!(n && !i && (t.type === "attributes" || t.type === "childList" || t.type === "characterData"));
        }
      }, gki = ({
        editor: t
      }) => {
        const {
          selection: e
        } = t.state;
        if (!mpk(e)) return !1;
        let n = 0;
        const i = N1h(e.ranges[0].$from, s => s.type.name === "table");
        return i?.node.descendants(s => {
          if (s.type.name === "table") return !1;
          ["tableCell", "tableHeader"].includes(s.type.name) && (n += 1);
        }), n === e.ranges.length ? (t.commands.deleteTable(), !0) : !1;
      }, aKp = "", lKp = sKp, bYr = B6.create({
        name: "table",
        addOptions() {
          return {
            HTMLAttributes: {},
            resizable: !1,
            renderWrapper: !1,
            handleWidth: 5,
            cellMinWidth: 25,
            View: oKp,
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
          node: t,
          HTMLAttributes: e
        }) {
          const {
              colgroup: n,
              tableWidth: i,
              tableMinWidth: r
            } = dpk(t, this.options.cellMinWidth),
            s = e.style;
          function o() {
            return s || (i ? `width: ${i}` : `min-width: ${r}`);
          }
          const a = ["table", UT(this.options.HTMLAttributes, e, {
            style: o()
          }), n, ["tbody", 0]];
          return this.options.renderWrapper ? ["div", {
            class: "tableWrapper"
          }, a] : a;
        },
        parseMarkdown: (t, e) => {
          const n = [];
          if (t.header) {
            const i = [];
            t.header.forEach(r => {
              i.push(e.createNode("tableHeader", {}, [{
                type: "paragraph",
                content: e.parseInline(r.tokens)
              }]));
            }), n.push(e.createNode("tableRow", {}, i));
          }
          return t.rows && t.rows.forEach(i => {
            const r = [];
            i.forEach(s => {
              r.push(e.createNode("tableCell", {}, [{
                type: "paragraph",
                content: e.parseInline(s.tokens)
              }]));
            }), n.push(e.createNode("tableRow", {}, r));
          }), e.createNode("table", void 0, n);
        },
        renderMarkdown: (t, e) => lKp(t, e),
        addCommands() {
          return {
            insertTable: ({
              rows: t = 3,
              cols: e = 3,
              withHeaderRow: n = !0
            } = {}) => ({
              tr: i,
              dispatch: r,
              editor: s
            }) => {
              const o = ppk(s.schema, t, e, n);
              if (r) {
                const a = i.selection.from + 1;
                i.replaceSelectionWith(o).scrollIntoView().setSelection(r_.near(i.doc.resolve(a)));
              }
              return !0;
            },
            addColumnBefore: () => ({
              state: t,
              dispatch: e
            }) => SqS(t, e),
            addColumnAfter: () => ({
              state: t,
              dispatch: e
            }) => kqS(t, e),
            deleteColumn: () => ({
              state: t,
              dispatch: e
            }) => CqS(t, e),
            addRowBefore: () => ({
              state: t,
              dispatch: e
            }) => EqS(t, e),
            addRowAfter: () => ({
              state: t,
              dispatch: e
            }) => IqS(t, e),
            deleteRow: () => ({
              state: t,
              dispatch: e
            }) => AqS(t, e),
            deleteTable: () => ({
              state: t,
              dispatch: e
            }) => LqS(t, e),
            mergeCells: () => ({
              state: t,
              dispatch: e
            }) => hOp(t, e),
            splitCell: () => ({
              state: t,
              dispatch: e
            }) => pOp(t, e),
            toggleHeaderColumn: () => ({
              state: t,
              dispatch: e
            }) => M1i("column")(t, e),
            toggleHeaderRow: () => ({
              state: t,
              dispatch: e
            }) => M1i("row")(t, e),
            toggleHeaderCell: () => ({
              state: t,
              dispatch: e
            }) => IOp(t, e),
            mergeOrSplit: () => ({
              state: t,
              dispatch: e
            }) => hOp(t, e) ? !0 : pOp(t, e),
            setCellAttribute: (t, e) => ({
              state: n,
              dispatch: i
            }) => MqS(t, e)(n, i),
            goToNextCell: () => ({
              state: t,
              dispatch: e
            }) => fOp(1)(t, e),
            goToPreviousCell: () => ({
              state: t,
              dispatch: e
            }) => fOp(-1)(t, e),
            fixTables: () => ({
              state: t,
              dispatch: e
            }) => (e && lOp(t), !0),
            setCellSelection: t => ({
              tr: e,
              dispatch: n
            }) => {
              if (n) {
                const i = CO.create(e.doc, t.anchorCell, t.headCell);
                e.setSelection(i);
              }
              return !0;
            }
          };
        },
        addKeyboardShortcuts() {
          return {
            Tab: () => this.editor.commands.goToNextCell() ? !0 : this.editor.can().addRowAfter() ? this.editor.chain().addRowAfter().goToNextCell().run() : !1,
            "Shift-Tab": () => this.editor.commands.goToPreviousCell(),
            Backspace: gki,
            "Mod-Backspace": gki,
            Delete: gki,
            "Mod-Delete": gki
          };
        },
        addProseMirrorPlugins() {
          return [...(this.options.resizable && this.editor.isEditable ? [WqS({
            handleWidth: this.options.handleWidth,
            cellMinWidth: this.options.cellMinWidth,
            defaultCellMinWidth: this.options.cellMinWidth,
            View: this.options.View,
            lastColumnResizable: this.options.lastColumnResizable
          })] : []), ZqS({
            allowTableNodeSelection: this.options.allowTableNodeSelection
          })];
        },
        extendNodeSchema(t) {
          const e = {
            name: t.name,
            options: t.options,
            storage: t.storage
          };
          return {
            tableRole: V3(Lb(t, "tableRole", e))
          };
        }
      }), gpk = P0.create({
        name: "tableKit",
        addExtensions() {
          const t = [];
          return this.options.table !== !1 && t.push(bYr.configure(this.options.table)), this.options.tableCell !== !1 && t.push(s7a.configure(this.options.tableCell)), this.options.tableHeader !== !1 && t.push(o7a.configure(this.options.tableHeader)), this.options.tableRow !== !1 && t.push(a7a.configure(this.options.tableRow)), t;
        }
      });
    }
  }),
  vpk = L({
    "index.js"() {
      E(), yYr();
    }
  }),
  _pk = L({
    "index.js"() {
      E(), yYr();
    }
  }),
  bpk = L({
    "index.js"() {
      E(), yYr();
    }
  });
function ypk(t) {
  return dKp.test(t.trim());
}
function Spk(t, e) {
  const n = [],
    i = new Map(),
    r = t.firstChild,
    s = r != null && r.childCount > 0 && r.firstChild?.type.spec.tableRole === "header_cell",
    o = AB.get(t);
  for (const a of new Set(o.map)) {
    const l = t.nodeAt(a),
      c = l?.type.spec.tableRole;
    if (l == null || c !== "cell" && c !== "header_cell") continue;
    const u = o.findCell(a);
    if (u.left === 0) continue;
    const d = e + 1 + a;
    n.push({
      column: u.left,
      from: d,
      to: d + l.nodeSize
    });
    const h = l.textContent.trim();
    if (!(s && u.top === 0) && !hKp.test(h) && u.right - u.left === 1) {
      const f = ypk(h);
      i.set(u.left, (i.get(u.left) ?? !0) && f);
    }
  }
  return n.filter(a => i.get(a.column) === !0).map(a => kA.node(a.from, a.to, {
    [uKp]: ""
  }));
}
function cKp(t) {
  const e = [];
  return t.descendants((n, i) => n.type.spec.tableRole === "table" ? (e.push(...Spk(n, i)), !1) : !n.isTextblock), mM.create(t, e);
}
var uKp,
  l7a,
  c7a,
  dKp,
  hKp,
  u7a,
  pKp,
  kpk = L({
    "TableNumericColumns.js"() {
      "use strict";

      E(), Dy(), wE(), _6a(), She(), wzr(), pne(), R0(), uKp = "data-rte-numeric", l7a = String.raw`[+\-\u2212\u00b1~\u2248<>\u2264\u2265]?[$\u20ac\u00a3\u00a5\u20b9]?\d(?:[\d,.\s]*\d)?\s?(?:%|pp|pts?|bps|[kmbt]|bn|x|\u00d7|ms|s|h|[kmgt]b)?`, c7a = String.raw`${l7a}(?:(?:\s/\s|\s?[\u2013\u2014]\s?|-|\sto\s)${l7a})?`, dKp = new RegExp(String.raw`^(?:${c7a}|\(${c7a}\))$`, "i"), hKp = /^(?:|[-\u2013\u2014]|n\/?a)$/i, u7a = new lk("tableNumericColumns"), pKp = P0.create({
        name: "tableNumericColumns",
        addProseMirrorPlugins() {
          return [new J1({
            key: u7a,
            state: {
              init: (t, e) => cKp(e.doc),
              apply: (t, e) => t.docChanged ? cKp(t.doc) : e
            },
            props: {
              decorations: t => u7a.getState(t)
            }
          })];
        }
      });
    }
  });
function mKp(t) {
  return t.replace(/\s+/g, " ").trim();
}
function wpk(t) {
  return [t.header ?? [], ...(t.rows ?? [])].map(e => e.map(n => mKp(n.text)));
}
function Cpk(t, e) {
  return (t.content ?? []).map(n => (n.content ?? []).map(i => {
    const r = i.content ?? [],
      s = r.length > 1 ? r.map(o => e.renderChildren(o)).join("") : e.renderChildren(r);
    return mKp(s);
  }));
}
function Tpk(t) {
  const e = [];
  for (const n of t.content ?? []) (n.content ?? []).forEach((i, r) => {
    const s = i.attrs?.markdownAlign;
    e[r] == null && (s === "left" || s === "center" || s === "right") && (e[r] = s);
  });
  return e;
}
function Epk(t, e) {
  if (!e.some(Boolean)) return t;
  const n = t.split(`
`),
    i = n[1]?.split("|").slice(1, -1);
  if (!i) return t;
  const r = i.map((s, o) => {
    const a = s.trim().length;
    switch (e[o]) {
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
function SYr(t = {}) {
  const {
    resizable: e = !0,
    cellMinWidth: n = 50,
    renderWrapper: i = !1
  } = t;
  return {
    name: "table",
    extensions: [vKp.configure({
      resizable: e,
      cellMinWidth: n,
      renderWrapper: i
    }), a7a, fKp, gKp, pKp]
  };
}
var vki,
  fKp,
  gKp,
  vKp,
  Ipk = L({
    "TablePlugin.js"() {
      "use strict";

      E(), yYr(), vpk(), _pk(), bpk(), kpk(), vki = {
        default: null,
        parseHTML: () => null,
        renderHTML: () => ({})
      }, fKp = s7a.extend({
        addAttributes() {
          return {
            ...this.parent?.(),
            markdownAlign: vki
          };
        }
      }), gKp = o7a.extend({
        addAttributes() {
          return {
            ...this.parent?.(),
            markdownAlign: vki
          };
        }
      }), vKp = bYr.extend({
        addAttributes() {
          return {
            ...this.parent?.(),
            markdownSource: vki,
            markdownCells: vki
          };
        },
        parseMarkdown(t, e) {
          const n = bYr.config.parseMarkdown?.(t, e),
            i = t,
            r = i.align ?? [];
          return {
            ...n,
            attrs: {
              ...n.attrs,
              markdownSource: i.raw?.replace(/\n+$/, "") ?? null,
              markdownCells: JSON.stringify(wpk(i))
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
        renderMarkdown(t, e) {
          const {
            markdownSource: n,
            markdownCells: i
          } = t.attrs ?? {};
          return typeof n == "string" && i === JSON.stringify(Cpk(t, e)) ? n : Epk(sKp(t, e).replace(/^\n+|\n+$/g, ""), Tpk(t));
        }
      });
    }
  });
function _ki(t) {
  return t.split(h7a).map(e => ({
    tokens: e.length > 0 ? [{
      text: e
    }] : []
  }));
}
function d7a(t) {
  if (!t) return null;
  const i = (Z_a(t).language.split(yKp, 1)[0] ?? "").trim();
  return i.length > 0 ? i : null;
}
function _Kp(t) {
  return {
    text: t.content,
    color: t.color,
    fontStyle: t.fontStyle,
    tokenClass: t.className
  };
}
function bKp(t, e) {
  return {
    async tokenize(n, i) {
      const r = d7a(i);
      if (!r) return _ki(n);
      const s = n.split(h7a),
        o = await t({
          language: r,
          text: n,
          lineNumbers: s.map((a, l) => l + 1)
        });
      return s.map((a, l) => {
        const c = o.get(l + 1);
        return c === void 0 ? {
          tokens: a.length > 0 ? [{
            text: a
          }] : []
        } : {
          tokens: c.map(_Kp)
        };
      });
    },
    ...(e === void 0 ? {} : {
      onDidChange: e
    })
  };
}
var yKp,
  h7a,
  SKp = L({
    "LineCodeBlockTokenizer.js"() {
      "use strict";

      E(), J_a(), yKp = /\s+|:|,|(?!^)\{|\?/, h7a = /\r\n|\r|\n/;
    }
  });
function p7a(t) {
  return t.map(e => ({
    tokens: e.map(_Kp)
  }));
}
function xpk() {
  return {
    async tokenize(t, e) {
      const n = d7a(e);
      return n ? (await Kjt(n), p7a(i$t(t, n))) : _ki(t);
    }
  };
}
function Apk() {
  const t = o$t(),
    e = async (n, i) => {
      try {
        return await Kjt(i), p7a(i$t(n, i));
      } catch {
        return _ki(n);
      }
    };
  return {
    async tokenize(n, i, r) {
      const s = d7a(i);
      if (!s) return _ki(n);
      if (!t.available) return e(n, s);
      try {
        const o = await t.tokenizeStructured(n, s);
        if (r?.signal?.aborted) throw new Error("aborted");
        return p7a(o);
      } catch {
        return r?.signal?.aborted ? _ki(n) : e(n, s);
      }
    }
  };
}
var Rpk = L({
  "ShikiCodeBlockTokenizer.js"() {
    "use strict";

    E(), Yjt(), qFr(), KFr(), SKp();
  }
});
function Ppk(t) {
  return t;
}
var Mpk = L({
    "index.js"() {
      "use strict";

      E();
    }
  }),
  kKp,
  wKp,
  CKp,
  Dpk = L({
    "index.js"() {
      E(), Dy(), kKp = /(?:^|\s)(!\[(.+|:?)]\((\S+)(?:(?:\s+)["'](\S+)["'])?\))$/, wKp = B6.create({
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
          HTMLAttributes: t
        }) {
          return ["img", UT(this.options.HTMLAttributes, t)];
        },
        parseMarkdown: (t, e) => e.createNode("image", {
          src: t.href,
          title: t.title,
          alt: t.text
        }),
        renderMarkdown: t => {
          var e, n, i, r, s, o;
          const a = (n = (e = t.attrs) == null ? void 0 : e.src) != null ? n : "",
            l = (r = (i = t.attrs) == null ? void 0 : i.alt) != null ? r : "",
            c = (o = (s = t.attrs) == null ? void 0 : s.title) != null ? o : "";
          return c ? `![${l}](${a} "${c}")` : `![${l}](${a})`;
        },
        addNodeView() {
          if (!this.options.resize || !this.options.resize.enabled || typeof document > "u") return null;
          const {
            directions: t,
            minWidth: e,
            minHeight: n,
            alwaysPreserveAspectRatio: i
          } = this.options.resize;
          return ({
            node: r,
            getPos: s,
            HTMLAttributes: o,
            editor: a
          }) => {
            const l = document.createElement("img");
            Object.entries(o).forEach(([d, h]) => {
              if (h != null) switch (d) {
                case "width":
                case "height":
                  break;
                default:
                  l.setAttribute(d, h);
                  break;
              }
            }), l.src = o.src;
            const c = new ykh({
                element: l,
                editor: a,
                node: r,
                getPos: s,
                onResize: (d, h) => {
                  l.style.width = `${d}px`, l.style.height = `${h}px`;
                },
                onCommit: (d, h) => {
                  const p = s();
                  p !== void 0 && this.editor.chain().setNodeSelection(p).updateAttributes(this.name, {
                    width: d,
                    height: h
                  }).run();
                },
                onUpdate: (d, h, p) => d.type === r.type,
                options: {
                  directions: t,
                  min: {
                    width: e,
                    height: n
                  },
                  preserveAspectRatio: i === !0
                }
              }),
              u = c.dom;
            return u.style.visibility = "hidden", u.style.pointerEvents = "none", l.onload = () => {
              u.style.visibility = "", u.style.pointerEvents = "";
            }, c;
          };
        },
        addCommands() {
          return {
            setImage: t => ({
              commands: e
            }) => e.insertContent({
              type: this.name,
              attrs: t
            })
          };
        },
        addInputRules() {
          return [X1h({
            find: kKp,
            type: this.type,
            getAttributes: t => {
              const [,, e, n, i] = t;
              return {
                src: n,
                alt: e,
                title: i
              };
            }
          })];
        }
      }), CKp = wKp;
    }
  });
function TKp(t, e = {}) {
  const n = rLp.extend({
      parseMarkdown: (r, s) => s.createNode("paragraph", void 0, s.parseInline(r.tokens ?? []))
    }),
    i = CKp.extend({
      parseHTML() {
        const r = this.parent?.() ?? [];
        return e.figure ? [{
          tag: "span[data-rte-image]",
          getAttrs: s => {
            const o = s.querySelector("img");
            if (o === null) return !1;
            const a = s.querySelector("[data-rte-image-caption]")?.textContent?.trim(),
              l = s.getAttribute("data-rte-image-src");
            return {
              src: l !== null && l.length > 0 ? l : o.getAttribute("src"),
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
        if (typeof s != "string") return ["img", UT(this.options.HTMLAttributes, r)];
        const o = t(s),
          a = ["img", UT(this.options.HTMLAttributes, r, {
            src: o
          })];
        if (!e.figure) return a;
        const l = r.title,
          c = typeof l == "string" && l.trim().length > 0 ? [["span", {
            "data-rte-image-caption": ""
          }, l]] : [];
        return ["span", {
          "data-rte-image": "",
          "data-rte-image-src": s,
          ...(o.length === 0 ? {
            "data-rte-image-blocked": ""
          } : {})
        }, a, ...c];
      }
    }).configure({
      allowBase64: !0,
      inline: !0
    });
  return [n, i];
}
var Npk = L({
  "RichTextEditorImageExtension.js"() {
    "use strict";

    E(), Dy(), Dpk(), sLp();
  }
});
import { jsx as EKp } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as Lpk } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useRef as m7a, useLayoutEffect as IKp } from "./react-runtime/react/esm-index-production.js";
function kYr(t) {
  const e = Lpk(19),
    {
      scroller: n,
      contentKey: i,
      style: r,
      direction: s
    } = t,
    o = s === void 0 ? "vertical" : s,
    a = m7a(null),
    l = m7a(null),
    c = m7a(null);
  let u, d;
  e[0] !== o || e[1] !== n ? (u = () => {
    const y = a.current,
      S = l.current;
    if (n === null || y === null || S === null) return;
    const k = new LLr({
      viewport: n,
      scrollbar: y,
      thumb: S,
      direction: o
    });
    return k.attach(), c.current = k, () => {
      c.current = null, k.detach(), y.dataset.scrollable = "false";
    };
  }, d = [o, n], e[0] = o, e[1] = n, e[2] = u, e[3] = d) : (u = e[2], d = e[3]), IKp(u, d);
  let h;
  e[4] === Symbol.for("react.memo_cache_sentinel") ? (h = () => {
    c.current?.refresh();
  }, e[4] = h) : h = e[4];
  let p;
  e[5] !== i ? (p = [i], e[5] = i, e[6] = p) : p = e[6], IKp(h, p);
  let f;
  e[7] !== o || e[8] !== r ? (f = yn(lua({
    direction: o,
    orientation: o,
    visibility: "always"
  }), xKp.vars, r), e[7] = o, e[8] = r, e[9] = f) : f = e[9];
  let g;
  e[10] !== o ? (g = yn(cua(o, !1)), e[10] = o, e[11] = g) : g = e[11];
  let _;
  e[12] !== o || e[13] !== g ? (_ = EKp("div", {
    ref: l,
    ...g,
    "data-orientation": o
  }), e[12] = o, e[13] = g, e[14] = _) : _ = e[14];
  let b;
  return e[15] !== o || e[16] !== f || e[17] !== _ ? (b = EKp("div", {
    ref: a,
    ...f,
    "data-orientation": o,
    "data-scrollable": "false",
    role: "presentation",
    "aria-hidden": "true",
    children: _
  }), e[15] = o, e[16] = f, e[17] = _, e[18] = b) : b = e[18], b;
}
var xKp,
  Opk = L({
    "overlay-scrollbar.js"() {
      "use strict";

      E(), Za(), y2(), xIh(), xKp = {
        vars: {
          "--scrollbar-size": "ui-1ekbvf6",
          "--scrollbar-inset": "ui-1logqu4",
          "--scrollbar-thumb-top-offset": "ui-ue8zzd",
          $$css: !0
        }
      };
    }
  });
import { jsxs as f7a, jsx as wYr } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as Fpk } from "./react-runtime/react/esm-compiler-runtime-production.js";
function Bpk() {
  return AKp.base;
}
function Upk() {
  return RKp.base;
}
function jpk() {
  return PKp.base;
}
function $pk() {
  return [MKp.base, Wok()];
}
function Hpk() {
  return DKp.base;
}
function Wpk() {
  return NKp.base;
}
function Gpk(t = "tinted") {
  return [CYr.base, t === "tinted" && CYr.tinted, t === "elevated" && CYr.elevated];
}
function Cg(t) {
  const e = Fpk(22),
    {
      title: n,
      description: i,
      trailing: r,
      children: s,
      bodyClassName: o,
      bodyStyle: a,
      bodyBackground: l
    } = t,
    c = l === void 0 ? "tinted" : l,
    u = n != null || i != null || r != null;
  let d;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (d = yr({
    rootClass: "ui-section",
    stylexStyles: Bpk()
  }), e[0] = d) : d = e[0];
  const h = d;
  let p;
  e[1] === Symbol.for("react.memo_cache_sentinel") ? (p = yn(Upk()), e[1] = p) : p = e[1];
  const f = p;
  let g;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (g = yn(jpk()), e[2] = g) : g = e[2];
  const _ = g;
  let b;
  e[3] === Symbol.for("react.memo_cache_sentinel") ? (b = yr({
    rootClass: "ui-section__title",
    stylexStyles: $pk()
  }), e[3] = b) : b = e[3];
  const y = b;
  let S;
  e[4] === Symbol.for("react.memo_cache_sentinel") ? (S = yn(Hpk()), e[4] = S) : S = e[4];
  const k = S;
  let w;
  e[5] === Symbol.for("react.memo_cache_sentinel") ? (w = yn(Wpk()), e[5] = w) : w = e[5];
  const T = w;
  let I;
  e[6] !== c || e[7] !== o || e[8] !== a ? (I = yr({
    rootClass: "ui-section__body",
    stylexStyles: [Gpk(c), a],
    className: o
  }), e[6] = c, e[7] = o, e[8] = a, e[9] = I) : I = e[9];
  const A = I;
  let P;
  e[10] !== i || e[11] !== u || e[12] !== n || e[13] !== r ? (P = u && f7a("header", {
    className: f.className,
    style: f.style,
    children: [f7a("div", {
      className: _.className,
      style: _.style,
      children: [n != null && wYr("h3", {
        className: y.className,
        style: y.style,
        children: n
      }), r != null && wYr("div", {
        className: k.className,
        style: k.style,
        children: r
      })]
    }), i != null && wYr("p", {
      className: T.className,
      style: T.style,
      children: i
    })]
  }), e[10] = i, e[11] = u, e[12] = n, e[13] = r, e[14] = P) : P = e[14];
  let M;
  e[15] !== A.className || e[16] !== A.style || e[17] !== s ? (M = wYr("div", {
    className: A.className,
    style: A.style,
    children: s
  }), e[15] = A.className, e[16] = A.style, e[17] = s, e[18] = M) : M = e[18];
  let N;
  return e[19] !== M || e[20] !== P ? (N = f7a("section", {
    className: h.className,
    style: h.style,
    children: [P, M]
  }), e[19] = M, e[20] = P, e[21] = N) : N = e[21], N;
}
var AKp,
  RKp,
  PKp,
  MKp,
  DKp,
  NKp,
  CYr,
  qpk = L({
    "section.js"() {
      "use strict";

      E(), Za(), RHp(), Zu(), AKp = {
        base: {
          k1xSpc: "ui-78zum5",
          kXwgrk: "ui-dt5ytf",
          kGNEyG: "ui-1qjc9v5",
          kSGwAc: "ui-kh2ocl",
          kOIVth: "ui-ehausa",
          $$css: !0
        }
      }, RKp = {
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
      }, PKp = {
        base: {
          k1xSpc: "ui-78zum5",
          kGNEyG: "ui-6s0dn4",
          k1C7PZ: "ui-vptqrk",
          khm7nJ: "ui-nz9w4z",
          kjj79g: "ui-1qughib",
          kwnvtZ: "ui-1a02dak",
          $$css: !0
        }
      }, MKp = {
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
      }, DKp = {
        base: {
          k1xSpc: "ui-78zum5",
          kGNEyG: "ui-6s0dn4",
          kmuXW: "ui-2lah0s",
          $$css: !0
        }
      }, NKp = {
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
      }, CYr = {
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
import { jsx as TYr, jsxs as zpk } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as LKp } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { createContext as Vpk, use as Kpk } from "./react-runtime/react/esm-index-production.js";
function OKp(t, e) {
  return t === "outline" ? jKp[e] : UKp[e];
}
function Ypk(t, e) {
  return t === "outline" ? BKp[e] : NRe[e];
}
function Xpk() {
  const t = Kpk(v7a);
  if (t === null) throw new Error("SegmentedControl.Item must be used within SegmentedControl");
  return t;
}
function Qpk(t) {
  const e = LKp(50);
  let n, i, r, s, o, a, l, c, u, d, h, p;
  e[0] !== t ? ({
    value: p,
    defaultValue: s,
    onValueChange: o,
    variant: l,
    size: c,
    rounded: u,
    disabled: d,
    fullWidth: h,
    children: r,
    "aria-label": n,
    "aria-labelledby": i,
    ...a
  } = t, e[0] = t, e[1] = n, e[2] = i, e[3] = r, e[4] = s, e[5] = o, e[6] = a, e[7] = l, e[8] = c, e[9] = u, e[10] = d, e[11] = h, e[12] = p) : (n = e[1], i = e[2], r = e[3], s = e[4], o = e[5], a = e[6], l = e[7], c = e[8], u = e[9], d = e[10], h = e[11], p = e[12]);
  const f = l === void 0 ? "default" : l,
    g = c === void 0 ? "md" : c,
    _ = u === void 0 ? !1 : u,
    b = d === void 0 ? !1 : d,
    y = h === void 0 ? !1 : h;
  let S;
  e[13] !== b || e[14] !== y || e[15] !== _ || e[16] !== g || e[17] !== f ? (S = {
    variant: f,
    size: g,
    rounded: _,
    disabled: b,
    fullWidth: y
  }, e[13] = b, e[14] = y, e[15] = _, e[16] = g, e[17] = f, e[18] = S) : S = e[18];
  const k = S,
    w = _ || void 0;
  let T;
  e[19] === Symbol.for("react.memo_cache_sentinel") ? (T = {
    0: {
      className: "ui-3nfvp2 ui-1qjc9v5 ui-9f619 ui-2lah0s ui-eq5yr9 ui-193iq5w"
    },
    1: {
      className: "ui-3nfvp2 ui-1qjc9v5 ui-9f619 ui-2lah0s ui-193iq5w ui-h8yej3"
    }
  }, e[19] = T) : T = e[19];
  const I = T[!!y << 0],
    A = b || void 0;
  let P;
  e[20] !== _ || e[21] !== g || e[22] !== f ? (P = yn(ZTn.base, ZTn.padded, FKp[g], f === "default" && ZTn.default, f === "outline" && ZTn.outline, _ ? ZTn.rounded : H6e[g]), e[20] = _, e[21] = g, e[22] = f, e[23] = P) : P = e[23];
  let M;
  e[24] !== _ || e[25] !== g || e[26] !== f ? (M = yn(g7a.base, _ ? g7a.rounded : OKp(f, g)), e[24] = _, e[25] = g, e[26] = f, e[27] = M) : M = e[27];
  let N;
  e[28] !== M ? (N = TYr(nWr, {
    "data-component": "segmented-control-indicator",
    ...M
  }), e[28] = M, e[29] = N) : N = e[29];
  let O;
  e[30] !== n || e[31] !== i || e[32] !== r || e[33] !== A || e[34] !== P || e[35] !== N ? (O = zpk(iWr, {
    activateOnFocus: !0,
    "aria-label": n,
    "aria-labelledby": i,
    "data-component": "segmented-control-list",
    "data-disabled": A,
    ...P,
    children: [r, N]
  }), e[30] = n, e[31] = i, e[32] = r, e[33] = A, e[34] = P, e[35] = N, e[36] = O) : O = e[36];
  let U;
  e[37] !== s || e[38] !== o || e[39] !== a || e[40] !== g || e[41] !== O || e[42] !== w || e[43] !== I || e[44] !== p || e[45] !== f ? (U = TYr(JHr, {
    ...a,
    value: p,
    defaultValue: s,
    onValueChange: o,
    "data-component": "segmented-control",
    "data-size": g,
    "data-variant": f,
    "data-rounded": w,
    ...I,
    children: O
  }), e[37] = s, e[38] = o, e[39] = a, e[40] = g, e[41] = O, e[42] = w, e[43] = I, e[44] = p, e[45] = f, e[46] = U) : U = e[46];
  let j;
  return e[47] !== k || e[48] !== U ? (j = TYr(v7a.Provider, {
    value: k,
    children: U
  }), e[47] = k, e[48] = U, e[49] = j) : j = e[49], j;
}
function Zpk(t) {
  const e = LKp(19);
  let n, i, r, s;
  e[0] !== t ? ({
    value: s,
    disabled: r,
    children: n,
    ...i
  } = t, e[0] = t, e[1] = n, e[2] = i, e[3] = r, e[4] = s) : (n = e[1], i = e[2], r = e[3], s = e[4]);
  const o = r === void 0 ? !1 : r,
    a = Xpk(),
    l = a.disabled || o,
    c = a.size,
    u = a.variant,
    d = a.rounded || void 0;
  let h;
  e[5] !== a.fullWidth || e[6] !== a.rounded || e[7] !== a.size || e[8] !== a.variant ? (h = yn(KMr.root, DRe.content, cit.root, a.rounded ? bki.rounded : OKp(a.variant, a.size), Ypk(a.variant, a.size), DRe.size[a.size], a.size === "sm" ? j8.root : DRe.typography[a.size], bki.base, a.variant === "compact" && bki.compact, a.fullWidth && bki.fullWidth), e[5] = a.fullWidth, e[6] = a.rounded, e[7] = a.size, e[8] = a.variant, e[9] = h) : h = e[9];
  let p;
  return e[10] !== n || e[11] !== a.size || e[12] !== a.variant || e[13] !== i || e[14] !== l || e[15] !== d || e[16] !== h || e[17] !== s ? (p = TYr(tWr, {
    ...i,
    value: s,
    disabled: l,
    "data-component": "segmented-control-item",
    "data-size": c,
    "data-variant": u,
    "data-rounded": d,
    ...h,
    children: n
  }), e[10] = n, e[11] = a.size, e[12] = a.variant, e[13] = i, e[14] = l, e[15] = d, e[16] = h, e[17] = s, e[18] = p) : p = e[18], p;
}