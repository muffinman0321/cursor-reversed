z6e = class cXm extends Kxi {
        constructor() {
          super(...arguments), this.type = "mark";
        }
        static create(t = {}) {
          const n = typeof t == "function" ? t() : t;
          return new cXm(n);
        }
        static handleExit({
          editor: t,
          mark: n
        }) {
          const {
              tr: i
            } = t.state,
            r = t.state.selection.$from;
          if (r.pos === r.end()) {
            const o = r.marks();
            if (!!!o.find(l => l?.type.name === n.name)) return !1;
            const c = o.find(l => l?.type.name === n.name);
            return c && i.removeStoredMark(c), i.insertText(" ", r.pos), t.view.dispatch(i), !0;
          }
          return !1;
        }
        configure(t) {
          return super.configure(t);
        }
        extend(t) {
          const n = typeof t == "function" ? t() : t;
          return super.extend(n);
        }
      }, L_l = class {
        constructor(e) {
          this.find = e.find, this.handler = e.handler;
        }
      }, N_l = (e, t, n) => {
        if (abs(t)) return [...e.matchAll(t)];
        const i = t(e, n);
        return i ? i.map(r => {
          const s = [r.text];
          return s.index = r.index, s.input = e, s.data = r.data, r.replaceWith && (r.text.includes(r.replaceWith) || console.warn('[tiptap warn]: "pasteRuleMatch.replaceWith" must be part of "pasteRuleMatch.text".'), s.push(r.replaceWith)), s;
        }) : [];
      }, d0n = null, O_l = e => {
        var t;
        const n = new ClipboardEvent("paste", {
          clipboardData: new DataTransfer()
        });
        return (t = n.clipboardData) == null || t.setData("text/html", e), n;
      }, h0n = class {
        constructor(e, t) {
          this.splittableMarks = [], this.editor = t, this.baseExtensions = e, this.extensions = hbs(e), this.schema = cvl(this.extensions, t), this.setupExtensions();
        }
        get commands() {
          return this.extensions.reduce((e, t) => {
            const n = {
                name: t.name,
                options: t.options,
                storage: this.editor.extensionStorage[t.name],
                editor: this.editor,
                type: gbs(t.name, this.schema)
              },
              i = Kf(t, "addCommands", n);
            return i ? {
              ...e,
              ...i()
            } : e;
          }, {});
        }
        get plugins() {
          const {
            editor: e
          } = this;
          return dbs([...this.extensions].reverse()).flatMap(i => {
            const r = {
                name: i.name,
                options: i.options,
                storage: this.editor.extensionStorage[i.name],
                editor: e,
                type: gbs(i.name, this.schema)
              },
              s = [],
              o = Kf(i, "addKeyboardShortcuts", r);
            let a = {};
            if (i.type === "mark" && Kf(i, "exitable", r) && (a.ArrowRight = () => z6e.handleExit({
              editor: e,
              mark: i
            })), o) {
              const p = Object.fromEntries(Object.entries(o()).map(([g, f]) => [g, () => f({
                editor: e
              })]));
              a = {
                ...a,
                ...p
              };
            }
            const c = Nrf(a);
            s.push(c);
            const l = Kf(i, "addInputRules", r);
            if (pvl(i, e.options.enableInputRules) && l) {
              const p = l();
              if (p && p.length) {
                const g = Qrf({
                    editor: e,
                    rules: p
                  }),
                  f = Array.isArray(g) ? g : [g];
                s.push(...f);
              }
            }
            const u = Kf(i, "addPasteRules", r);
            if (pvl(i, e.options.enablePasteRules) && u) {
              const p = u();
              if (p && p.length) {
                const g = nsf({
                  editor: e,
                  rules: p
                });
                s.push(...g);
              }
            }
            const h = Kf(i, "addProseMirrorPlugins", r);
            if (h) {
              const p = h();
              s.push(...p);
            }
            return s;
          });
        }
        get attributes() {
          return rvl(this.extensions);
        }
        get nodeViews() {
          const {
              editor: e
            } = this,
            {
              nodeExtensions: t
            } = V6t(this.extensions);
          return Object.fromEntries(t.filter(n => !!Kf(n, "addNodeView")).map(n => {
            const i = this.attributes.filter(c => c.type === n.name),
              r = {
                name: n.name,
                options: n.options,
                storage: this.editor.extensionStorage[n.name],
                editor: e,
                type: e8(n.name, this.schema)
              },
              s = Kf(n, "addNodeView", r);
            if (!s) return [];
            const o = s();
            if (!o) return [];
            const a = (c, l, u, h, p) => {
              const g = a0n(c, i);
              return o({
                node: c,
                view: l,
                getPos: u,
                decorations: h,
                innerDecorations: p,
                editor: e,
                extension: n,
                HTMLAttributes: g
              });
            };
            return [n.name, a];
          }));
        }
        get markViews() {
          const {
              editor: e
            } = this,
            {
              markExtensions: t
            } = V6t(this.extensions);
          return Object.fromEntries(t.filter(n => !!Kf(n, "addMarkView")).map(n => {
            const i = this.attributes.filter(a => a.type === n.name),
              r = {
                name: n.name,
                options: n.options,
                storage: this.editor.extensionStorage[n.name],
                editor: e,
                type: V6e(n.name, this.schema)
              },
              s = Kf(n, "addMarkView", r);
            if (!s) return [];
            const o = (a, c, l) => {
              const u = a0n(a, i);
              return s()({
                mark: a,
                view: c,
                inline: l,
                editor: e,
                extension: n,
                HTMLAttributes: u,
                updateAttributes: h => {
                  usf(a, e, h);
                }
              });
            };
            return [n.name, o];
          }));
        }
        setupExtensions() {
          const e = this.extensions;
          this.editor.extensionStorage = Object.fromEntries(e.map(t => [t.name, t.storage])), e.forEach(t => {
            var n;
            const i = {
              name: t.name,
              options: t.options,
              storage: this.editor.extensionStorage[t.name],
              editor: this.editor,
              type: gbs(t.name, this.schema)
            };
            t.type === "mark" && ((n = wR(Kf(t, "keepOnSplit", i))) == null || n) && this.splittableMarks.push(t.name);
            const r = Kf(t, "onBeforeCreate", i),
              s = Kf(t, "onCreate", i),
              o = Kf(t, "onUpdate", i),
              a = Kf(t, "onSelectionUpdate", i),
              c = Kf(t, "onTransaction", i),
              l = Kf(t, "onFocus", i),
              u = Kf(t, "onBlur", i),
              h = Kf(t, "onDestroy", i);
            r && this.editor.on("beforeCreate", r), s && this.editor.on("create", s), o && this.editor.on("update", o), a && this.editor.on("selectionUpdate", a), c && this.editor.on("transaction", c), l && this.editor.on("focus", l), u && this.editor.on("blur", u), h && this.editor.on("destroy", h);
          });
        }
      }, h0n.resolve = hbs, h0n.sort = dbs, h0n.flatten = Hxi, F_l = {}, Vxi(F_l, {
        ClipboardTextSerializer: () => Cbs,
        Commands: () => Tbs,
        Delete: () => Ebs,
        Drop: () => Ibs,
        Editable: () => xbs,
        FocusEvents: () => Rbs,
        Keymap: () => Mbs,
        Paste: () => Dbs,
        Tabindex: () => Pbs,
        TextDirection: () => Lbs,
        focusEventsPluginKey: () => Abs
      }), SS = class lXm extends Kxi {
        constructor() {
          super(...arguments), this.type = "extension";
        }
        static create(t = {}) {
          const n = typeof t == "function" ? t() : t;
          return new lXm(n);
        }
        configure(t) {
          return super.configure(t);
        }
        extend(t) {
          const n = typeof t == "function" ? t() : t;
          return super.extend(n);
        }
      }, Cbs = SS.create({
        name: "clipboardTextSerializer",
        addOptions() {
          return {
            blockSeparator: void 0
          };
        },
        addProseMirrorPlugins() {
          return [new Db({
            key: new Xy("clipboardTextSerializer"),
            props: {
              clipboardTextSerializer: () => {
                const {
                    editor: e
                  } = this,
                  {
                    state: t,
                    schema: n
                  } = e,
                  {
                    doc: i,
                    selection: r
                  } = t,
                  {
                    ranges: s
                  } = r,
                  o = Math.min(...s.map(u => u.$from.pos)),
                  a = Math.max(...s.map(u => u.$to.pos)),
                  c = pbs(n);
                return lvl(i, {
                  from: o,
                  to: a
                }, {
                  ...(this.options.blockSeparator !== void 0 ? {
                    blockSeparator: this.options.blockSeparator
                  } : {}),
                  textSerializers: c
                });
              }
            }
          })];
        }
      }), Tbs = SS.create({
        name: "commands",
        addCommands() {
          return {
            ...Qve
          };
        }
      }), Ebs = SS.create({
        name: "delete",
        onUpdate({
          transaction: e,
          appendedTransactions: t
        }) {
          var n, i, r;
          const s = () => {
            var o, a, c, l;
            if ((l = (c = (a = (o = this.editor.options.coreExtensionOptions) == null ? void 0 : o.delete) == null ? void 0 : a.filterTransaction) == null ? void 0 : c.call(a, e)) != null ? l : e.getMeta("y-sync$")) return;
            const u = tvl(e.before, [e, ...t]);
            hvl(u).forEach(g => {
              u.mapping.mapResult(g.oldRange.from).deletedAfter && u.mapping.mapResult(g.oldRange.to).deletedBefore && u.before.nodesBetween(g.oldRange.from, g.oldRange.to, (f, v) => {
                const b = v + f.nodeSize - 2,
                  y = g.oldRange.from <= v && b <= g.oldRange.to;
                this.editor.emit("delete", {
                  type: "node",
                  node: f,
                  from: v,
                  to: b,
                  newFrom: u.mapping.map(v),
                  newTo: u.mapping.map(b),
                  deletedRange: g.oldRange,
                  newRange: g.newRange,
                  partial: !y,
                  editor: this.editor,
                  transaction: e,
                  combinedTransform: u
                });
              });
            });
            const p = u.mapping;
            u.steps.forEach((g, f) => {
              var v, b;
              if (g instanceof Gvt) {
                const y = p.slice(f).map(g.from, -1),
                  w = p.slice(f).map(g.to),
                  E = p.invert().map(y, -1),
                  x = p.invert().map(w),
                  A = (v = u.doc.nodeAt(y - 1)) == null ? void 0 : v.marks.some(D => D.eq(g.mark)),
                  M = (b = u.doc.nodeAt(w)) == null ? void 0 : b.marks.some(D => D.eq(g.mark));
                this.editor.emit("delete", {
                  type: "mark",
                  mark: g.mark,
                  from: g.from,
                  to: g.to,
                  deletedRange: {
                    from: E,
                    to: x
                  },
                  newRange: {
                    from: y,
                    to: w
                  },
                  partial: !!(M || A),
                  editor: this.editor,
                  transaction: e,
                  combinedTransform: u
                });
              }
            });
          };
          (r = (i = (n = this.editor.options.coreExtensionOptions) == null ? void 0 : n.delete) == null ? void 0 : i.async) == null || r ? setTimeout(s, 0) : s();
        }
      }), Ibs = SS.create({
        name: "drop",
        addProseMirrorPlugins() {
          return [new Db({
            key: new Xy("tiptapDrop"),
            props: {
              handleDrop: (e, t, n, i) => {
                this.editor.emit("drop", {
                  editor: this.editor,
                  event: t,
                  slice: n,
                  moved: i
                });
              }
            }
          })];
        }
      }), xbs = SS.create({
        name: "editable",
        addProseMirrorPlugins() {
          return [new Db({
            key: new Xy("editable"),
            props: {
              editable: () => this.editor.options.editable
            }
          })];
        }
      }), Abs = new Xy("focusEvents"), Rbs = SS.create({
        name: "focusEvents",
        addProseMirrorPlugins() {
          const {
            editor: e
          } = this;
          return [new Db({
            key: Abs,
            props: {
              handleDOMEvents: {
                focus: (t, n) => {
                  e.isFocused = !0;
                  const i = e.state.tr.setMeta("focus", {
                    event: n
                  }).setMeta("addToHistory", !1);
                  return t.dispatch(i), !1;
                },
                blur: (t, n) => {
                  e.isFocused = !1;
                  const i = e.state.tr.setMeta("blur", {
                    event: n
                  }).setMeta("addToHistory", !1);
                  return t.dispatch(i), !1;
                }
              }
            }
          })];
        }
      }), Mbs = SS.create({
        name: "keymap",
        addKeyboardShortcuts() {
          const e = () => this.editor.commands.first(({
              commands: o
            }) => [() => o.undoInputRule(), () => o.command(({
              tr: a
            }) => {
              const {
                  selection: c,
                  doc: l
                } = a,
                {
                  empty: u,
                  $anchor: h
                } = c,
                {
                  pos: p,
                  parent: g
                } = h,
                f = h.parent.isTextblock && p > 0 ? a.doc.resolve(p - 1) : h,
                v = f.parent.type.spec.isolating,
                b = h.pos - h.parentOffset,
                y = v && f.parent.childCount === 1 ? b === h.pos : lb.atStart(l).from === p;
              return !u || !g.type.isTextblock || g.textContent.length || !y || y && h.parent.type.name === "paragraph" ? !1 : o.clearNodes();
            }), () => o.deleteSelection(), () => o.joinBackward(), () => o.selectNodeBackward()]),
            t = () => this.editor.commands.first(({
              commands: o
            }) => [() => o.deleteSelection(), () => o.deleteCurrentNode(), () => o.joinForward(), () => o.selectNodeForward()]),
            i = {
              Enter: () => this.editor.commands.first(({
                commands: o
              }) => [() => o.newlineInCode(), () => o.createParagraphNear(), () => o.liftEmptyBlock(), () => o.splitBlock()]),
              "Mod-Enter": () => this.editor.commands.exitCode(),
              Backspace: e,
              "Mod-Backspace": e,
              "Shift-Backspace": e,
              Delete: t,
              "Mod-Delete": t,
              "Mod-a": () => this.editor.commands.selectAll()
            },
            r = {
              ...i
            },
            s = {
              ...i,
              "Ctrl-h": e,
              "Alt-Backspace": e,
              "Ctrl-d": t,
              "Ctrl-Alt-Backspace": t,
              "Alt-Delete": t,
              "Alt-d": t,
              "Ctrl-a": () => this.editor.commands.selectTextblockStart(),
              "Ctrl-e": () => this.editor.commands.selectTextblockEnd()
            };
          return Bxi() || Qfl() ? s : r;
        },
        addProseMirrorPlugins() {
          return [new Db({
            key: new Xy("clearDocument"),
            appendTransaction: (e, t, n) => {
              if (e.some(v => v.getMeta("composition"))) return;
              const i = e.some(v => v.docChanged) && !t.doc.eq(n.doc),
                r = e.some(v => v.getMeta("preventClearDocument"));
              if (!i || r) return;
              const {
                  empty: s,
                  from: o,
                  to: a
                } = t.selection,
                c = lb.atStart(t.doc).from,
                l = lb.atEnd(t.doc).to;
              if (s || !(o === c && a === l) || !c0n(n.doc)) return;
              const p = n.tr,
                g = Oxi({
                  state: n,
                  transaction: p
                }),
                {
                  commands: f
                } = new l0n({
                  editor: this.editor,
                  state: g
                });
              if (f.clearNodes(), !!p.steps.length) return p;
            }
          })];
        }
      }), Dbs = SS.create({
        name: "paste",
        addProseMirrorPlugins() {
          return [new Db({
            key: new Xy("tiptapPaste"),
            props: {
              handlePaste: (e, t, n) => {
                this.editor.emit("paste", {
                  editor: this.editor,
                  event: t,
                  slice: n
                });
              }
            }
          })];
        }
      }), Pbs = SS.create({
        name: "tabindex",
        addProseMirrorPlugins() {
          return [new Db({
            key: new Xy("tabindex"),
            props: {
              attributes: () => this.editor.isEditable ? {
                tabindex: "0"
              } : {}
            }
          })];
        }
      }), Lbs = SS.create({
        name: "textDirection",
        addOptions() {
          return {
            direction: void 0
          };
        },
        addGlobalAttributes() {
          if (!this.options.direction) return [];
          const {
            nodeExtensions: e
          } = V6t(this.extensions);
          return [{
            types: e.filter(t => t.name !== "text").map(t => t.name),
            attributes: {
              dir: {
                default: this.options.direction,
                parseHTML: t => {
                  const n = t.getAttribute("dir");
                  return n && (n === "ltr" || n === "rtl" || n === "auto") ? n : this.options.direction;
                },
                renderHTML: t => t.dir ? {
                  dir: t.dir
                } : {}
              }
            }
          }];
        },
        addProseMirrorPlugins() {
          return [new Db({
            key: new Xy("textDirection"),
            props: {
              attributes: () => {
                const e = this.options.direction;
                return e ? {
                  dir: e
                } : {};
              }
            }
          })];
        }
      }), B_l = class Van {
        constructor(t, n, i = !1, r = null) {
          this.currentNode = null, this.actualDepth = null, this.isBlock = i, this.resolvedPos = t, this.editor = n, this.currentNode = r;
        }
        get name() {
          return this.node.type.name;
        }
        get node() {
          return this.currentNode || this.resolvedPos.node();
        }
        get element() {
          return this.editor.view.domAtPos(this.pos).node;
        }
        get depth() {
          var t;
          return (t = this.actualDepth) != null ? t : this.resolvedPos.depth;
        }
        get pos() {
          return this.resolvedPos.pos;
        }
        get content() {
          return this.node.content;
        }
        set content(t) {
          let n = this.from,
            i = this.to;
          if (this.isBlock) {
            if (this.content.size === 0) {
              console.error(`You can\u2019t set content on a block node. Tried to set content on ${this.name} at ${this.pos}`);
              return;
            }
            n = this.from + 1, i = this.to - 1;
          }
          this.editor.commands.insertContentAt({
            from: n,
            to: i
          }, t);
        }
        get attributes() {
          return this.node.attrs;
        }
        get textContent() {
          return this.node.textContent;
        }
        get size() {
          return this.node.nodeSize;
        }
        get from() {
          return this.isBlock ? this.pos : this.resolvedPos.start(this.resolvedPos.depth);
        }
        get range() {
          return {
            from: this.from,
            to: this.to
          };
        }
        get to() {
          return this.isBlock ? this.pos + this.size : this.resolvedPos.end(this.resolvedPos.depth) + (this.node.isText ? 0 : 1);
        }
        get parent() {
          if (this.depth === 0) return null;
          const t = this.resolvedPos.start(this.resolvedPos.depth - 1),
            n = this.resolvedPos.doc.resolve(t);
          return new Van(n, this.editor);
        }
        get before() {
          let t = this.resolvedPos.doc.resolve(this.from - (this.isBlock ? 1 : 2));
          return t.depth !== this.depth && (t = this.resolvedPos.doc.resolve(this.from - 3)), new Van(t, this.editor);
        }
        get after() {
          let t = this.resolvedPos.doc.resolve(this.to + (this.isBlock ? 2 : 1));
          return t.depth !== this.depth && (t = this.resolvedPos.doc.resolve(this.to + 3)), new Van(t, this.editor);
        }
        get children() {
          const t = [];
          return this.node.content.forEach((n, i) => {
            const r = n.isBlock && !n.isTextblock,
              s = n.isAtom && !n.isText,
              o = this.pos + i + (s ? 0 : 1);
            if (o < 0 || o > this.resolvedPos.doc.nodeSize - 2) return;
            const a = this.resolvedPos.doc.resolve(o);
            if (!r && a.depth <= this.depth) return;
            const c = new Van(a, this.editor, r, r ? n : null);
            r && (c.actualDepth = this.depth + 1), t.push(new Van(a, this.editor, r, r ? n : null));
          }), t;
        }
        get firstChild() {
          return this.children[0] || null;
        }
        get lastChild() {
          const t = this.children;
          return t[t.length - 1] || null;
        }
        closest(t, n = {}) {
          let i = null,
            r = this.parent;
          for (; r && !i;) {
            if (r.node.type.name === t) if (Object.keys(n).length > 0) {
              const s = r.node.attrs,
                o = Object.keys(n);
              for (let a = 0; a < o.length; a += 1) {
                const c = o[a];
                if (s[c] !== n[c]) break;
              }
            } else i = r;
            r = r.parent;
          }
          return i;
        }
        querySelector(t, n = {}) {
          return this.querySelectorAll(t, n, !0)[0] || null;
        }
        querySelectorAll(t, n = {}, i = !1) {
          let r = [];
          if (!this.children || this.children.length === 0) return r;
          const s = Object.keys(n);
          return this.children.forEach(o => {
            i && r.length > 0 || (o.node.type.name === t && s.every(c => n[c] === o.node.attrs[c]) && r.push(o), !(i && r.length > 0) && (r = r.concat(o.querySelectorAll(t, n, i))));
          }), r;
        }
        setAttribute(t) {
          const {
            tr: n
          } = this.editor.state;
          n.setNodeMarkup(this.from, void 0, {
            ...this.node.attrs,
            ...t
          }), this.editor.view.dispatch(n);
        }
      }, U_l = `.ProseMirror {
  position: relative;
}

.ProseMirror {
  word-wrap: break-word;
  white-space: pre-wrap;
  white-space: break-spaces;
  -webkit-font-variant-ligatures: none;
  font-variant-ligatures: none;
  font-feature-settings: "liga" 0; /* the above doesn't seem to work in Edge */
}

.ProseMirror [contenteditable="false"] {
  white-space: normal;
}

.ProseMirror [contenteditable="false"] [contenteditable="true"] {
  white-space: pre-wrap;
}

.ProseMirror pre {
  white-space: pre-wrap;
}

img.ProseMirror-separator {
  display: inline !important;
  border: none !important;
  margin: 0 !important;
  width: 0 !important;
  height: 0 !important;
}

.ProseMirror-gapcursor {
  display: none;
  pointer-events: none;
  position: absolute;
  margin: 0;
}

.ProseMirror-gapcursor:after {
  content: "";
  display: block;
  position: absolute;
  top: -2px;
  width: 20px;
  border-top: 1px solid black;
  animation: ProseMirror-cursor-blink 1.1s steps(2, start) infinite;
}

@keyframes ProseMirror-cursor-blink {
  to {
    visibility: hidden;
  }
}

.ProseMirror-hideselection *::selection {
  background: transparent;
}

.ProseMirror-hideselection *::-moz-selection {
  background: transparent;
}

.ProseMirror-hideselection * {
  caret-color: transparent;
}

.ProseMirror-focused .ProseMirror-gapcursor {
  display: block;
}`