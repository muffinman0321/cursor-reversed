Cit = class Duy extends P3r {
        constructor() {
          super(...arguments), this.type = "mark";
        }
        static create(e = {}) {
          const n = typeof e == "function" ? e() : e;
          return new Duy(n);
        }
        static handleExit({
          editor: e,
          mark: n
        }) {
          const {
              tr: i
            } = e.state,
            r = e.state.selection.$from;
          if (r.pos === r.end()) {
            const o = r.marks();
            if (!!!o.find(c => c?.type.name === n.name)) return !1;
            const l = o.find(c => c?.type.name === n.name);
            return l && i.removeStoredMark(l), i.insertText(" ", r.pos), e.view.dispatch(i), !0;
          }
          return !1;
        }
        configure(e) {
          return super.configure(e);
        }
        extend(e) {
          const n = typeof e == "function" ? e() : e;
          return super.extend(n);
        }
      }, hkh = class {
        constructor(t) {
          this.find = t.find, this.handler = t.handler;
        }
      }, pkh = (t, e, n) => {
        if (voa(e)) return [...t.matchAll(e)];
        const i = e(t, n);
        return i ? i.map(r => {
          const s = [r.text];
          return s.index = r.index, s.input = t, s.data = r.data, r.replaceWith && (r.text.includes(r.replaceWith) || console.warn('[tiptap warn]: "pasteRuleMatch.replaceWith" must be part of "pasteRuleMatch.text".'), s.push(r.replaceWith)), s;
        }) : [];
      }, Udi = null, mkh = t => {
        var e;
        const n = new ClipboardEvent("paste", {
          clipboardData: new DataTransfer()
        });
        return (e = n.clipboardData) == null || e.setData("text/html", t), n;
      }, jdi = class {
        constructor(t, e) {
          this.splittableMarks = [], this.editor = e, this.baseExtensions = t, this.extensions = koa(t), this.schema = j1h(this.extensions, e), this.setupExtensions();
        }
        get commands() {
          return this.extensions.reduce((t, e) => {
            const n = {
                name: e.name,
                options: e.options,
                storage: this.editor.extensionStorage[e.name],
                editor: this.editor,
                type: Toa(e.name, this.schema)
              },
              i = Lb(e, "addCommands", n);
            return i ? {
              ...t,
              ...i()
            } : t;
          }, {});
        }
        get plugins() {
          const {
            editor: t
          } = this;
          return Soa([...this.extensions].reverse()).flatMap(i => {
            const r = {
                name: i.name,
                options: i.options,
                storage: this.editor.extensionStorage[i.name],
                editor: t,
                type: Toa(i.name, this.schema)
              },
              s = [],
              o = Lb(i, "addKeyboardShortcuts", r);
            let a = {};
            if (i.type === "mark" && Lb(i, "exitable", r) && (a.ArrowRight = () => Cit.handleExit({
              editor: t,
              mark: i
            })), o) {
              const h = Object.fromEntries(Object.entries(o()).map(([p, f]) => [p, () => f({
                editor: t
              })]));
              a = {
                ...a,
                ...h
              };
            }
            const l = S01(a);
            s.push(l);
            const c = Lb(i, "addInputRules", r);
            if (q1h(i, t.options.enableInputRules) && c) {
              const h = c();
              if (h && h.length) {
                const p = B01({
                    editor: t,
                    rules: h
                  }),
                  f = Array.isArray(p) ? p : [p];
                s.push(...f);
              }
            }
            const u = Lb(i, "addPasteRules", r);
            if (q1h(i, t.options.enablePasteRules) && u) {
              const h = u();
              if (h && h.length) {
                const p = H01({
                  editor: t,
                  rules: h
                });
                s.push(...p);
              }
            }
            const d = Lb(i, "addProseMirrorPlugins", r);
            if (d) {
              const h = d();
              s.push(...h);
            }
            return s;
          });
        }
        get attributes() {
          return O1h(this.extensions);
        }
        get nodeViews() {
          const {
              editor: t
            } = this,
            {
              nodeExtensions: e
            } = t1n(this.extensions);
          return Object.fromEntries(e.filter(n => !!Lb(n, "addNodeView")).map(n => {
            const i = this.attributes.filter(l => l.type === n.name),
              r = {
                name: n.name,
                options: n.options,
                storage: this.editor.extensionStorage[n.name],
                editor: t,
                type: Oz(n.name, this.schema)
              },
              s = Lb(n, "addNodeView", r);
            if (!s) return [];
            const o = s();
            if (!o) return [];
            const a = (l, c, u, d, h) => {
              const p = Ldi(l, i);
              return o({
                node: l,
                view: c,
                getPos: u,
                decorations: d,
                innerDecorations: h,
                editor: t,
                extension: n,
                HTMLAttributes: p
              });
            };
            return [n.name, a];
          }));
        }
        get markViews() {
          const {
              editor: t
            } = this,
            {
              markExtensions: e
            } = t1n(this.extensions);
          return Object.fromEntries(e.filter(n => !!Lb(n, "addMarkView")).map(n => {
            const i = this.attributes.filter(a => a.type === n.name),
              r = {
                name: n.name,
                options: n.options,
                storage: this.editor.extensionStorage[n.name],
                editor: t,
                type: kit(n.name, this.schema)
              },
              s = Lb(n, "addMarkView", r);
            if (!s) return [];
            const o = (a, l, c) => {
              const u = Ldi(a, i);
              return s()({
                mark: a,
                view: l,
                inline: c,
                editor: t,
                extension: n,
                HTMLAttributes: u,
                updateAttributes: d => {
                  X01(a, t, d);
                }
              });
            };
            return [n.name, o];
          }));
        }
        setupExtensions() {
          const t = this.extensions;
          this.editor.extensionStorage = Object.fromEntries(t.map(e => [e.name, e.storage])), t.forEach(e => {
            var n;
            const i = {
              name: e.name,
              options: e.options,
              storage: this.editor.extensionStorage[e.name],
              editor: this.editor,
              type: Toa(e.name, this.schema)
            };
            e.type === "mark" && ((n = V3(Lb(e, "keepOnSplit", i))) == null || n) && this.splittableMarks.push(e.name);
            const r = Lb(e, "onBeforeCreate", i),
              s = Lb(e, "onCreate", i),
              o = Lb(e, "onUpdate", i),
              a = Lb(e, "onSelectionUpdate", i),
              l = Lb(e, "onTransaction", i),
              c = Lb(e, "onFocus", i),
              u = Lb(e, "onBlur", i),
              d = Lb(e, "onDestroy", i);
            r && this.editor.on("beforeCreate", r), s && this.editor.on("create", s), o && this.editor.on("update", o), a && this.editor.on("selectionUpdate", a), l && this.editor.on("transaction", l), c && this.editor.on("focus", c), u && this.editor.on("blur", u), d && this.editor.on("destroy", d);
          });
        }
      }, jdi.resolve = koa, jdi.sort = Soa, jdi.flatten = C3r, fkh = {}, x3r(fkh, {
        ClipboardTextSerializer: () => Noa,
        Commands: () => Loa,
        Delete: () => Ooa,
        Drop: () => Foa,
        Editable: () => Boa,
        FocusEvents: () => joa,
        Keymap: () => $oa,
        Paste: () => Hoa,
        Tabindex: () => Woa,
        TextDirection: () => Goa,
        focusEventsPluginKey: () => Uoa
      }), P0 = class Nuy extends P3r {
        constructor() {
          super(...arguments), this.type = "extension";
        }
        static create(e = {}) {
          const n = typeof e == "function" ? e() : e;
          return new Nuy(n);
        }
        configure(e) {
          return super.configure(e);
        }
        extend(e) {
          const n = typeof e == "function" ? e() : e;
          return super.extend(n);
        }
      }, Noa = P0.create({
        name: "clipboardTextSerializer",
        addOptions() {
          return {
            blockSeparator: void 0
          };
        },
        addProseMirrorPlugins() {
          return [new J1({
            key: new lk("clipboardTextSerializer"),
            props: {
              clipboardTextSerializer: () => {
                const {
                    editor: t
                  } = this,
                  {
                    state: e,
                    schema: n
                  } = t,
                  {
                    doc: i,
                    selection: r
                  } = e,
                  {
                    ranges: s
                  } = r,
                  o = Math.min(...s.map(u => u.$from.pos)),
                  a = Math.max(...s.map(u => u.$to.pos)),
                  l = woa(n);
                return $1h(i, {
                  from: o,
                  to: a
                }, {
                  ...(this.options.blockSeparator !== void 0 ? {
                    blockSeparator: this.options.blockSeparator
                  } : {}),
                  textSerializers: l
                });
              }
            }
          })];
        }
      }), Loa = P0.create({
        name: "commands",
        addCommands() {
          return {
            ...jRe
          };
        }
      }), Ooa = P0.create({
        name: "delete",
        onUpdate({
          transaction: t,
          appendedTransactions: e
        }) {
          var n, i, r;
          const s = () => {
            var o, a, l, c;
            if ((c = (l = (a = (o = this.editor.options.coreExtensionOptions) == null ? void 0 : o.delete) == null ? void 0 : a.filterTransaction) == null ? void 0 : l.call(a, t)) != null ? c : t.getMeta("y-sync$")) return;
            const u = D1h(t.before, [t, ...e]);
            G1h(u).forEach(p => {
              u.mapping.mapResult(p.oldRange.from).deletedAfter && u.mapping.mapResult(p.oldRange.to).deletedBefore && u.before.nodesBetween(p.oldRange.from, p.oldRange.to, (f, g) => {
                const _ = g + f.nodeSize - 2,
                  b = p.oldRange.from <= g && _ <= p.oldRange.to;
                this.editor.emit("delete", {
                  type: "node",
                  node: f,
                  from: g,
                  to: _,
                  newFrom: u.mapping.map(g),
                  newTo: u.mapping.map(_),
                  deletedRange: p.oldRange,
                  newRange: p.newRange,
                  partial: !b,
                  editor: this.editor,
                  transaction: t,
                  combinedTransform: u
                });
              });
            });
            const h = u.mapping;
            u.steps.forEach((p, f) => {
              var g, _;
              if (p instanceof cUt) {
                const b = h.slice(f).map(p.from, -1),
                  y = h.slice(f).map(p.to),
                  S = h.invert().map(b, -1),
                  k = h.invert().map(y),
                  w = (g = u.doc.nodeAt(b - 1)) == null ? void 0 : g.marks.some(I => I.eq(p.mark)),
                  T = (_ = u.doc.nodeAt(y)) == null ? void 0 : _.marks.some(I => I.eq(p.mark));
                this.editor.emit("delete", {
                  type: "mark",
                  mark: p.mark,
                  from: p.from,
                  to: p.to,
                  deletedRange: {
                    from: S,
                    to: k
                  },
                  newRange: {
                    from: b,
                    to: y
                  },
                  partial: !!(T || w),
                  editor: this.editor,
                  transaction: t,
                  combinedTransform: u
                });
              }
            });
          };
          (r = (i = (n = this.editor.options.coreExtensionOptions) == null ? void 0 : n.delete) == null ? void 0 : i.async) == null || r ? setTimeout(s, 0) : s();
        }
      }), Foa = P0.create({
        name: "drop",
        addProseMirrorPlugins() {
          return [new J1({
            key: new lk("tiptapDrop"),
            props: {
              handleDrop: (t, e, n, i) => {
                this.editor.emit("drop", {
                  editor: this.editor,
                  event: e,
                  slice: n,
                  moved: i
                });
              }
            }
          })];
        }
      }), Boa = P0.create({
        name: "editable",
        addProseMirrorPlugins() {
          return [new J1({
            key: new lk("editable"),
            props: {
              editable: () => this.editor.options.editable
            }
          })];
        }
      }), Uoa = new lk("focusEvents"), joa = P0.create({
        name: "focusEvents",
        addProseMirrorPlugins() {
          const {
            editor: t
          } = this;
          return [new J1({
            key: Uoa,
            props: {
              handleDOMEvents: {
                focus: (e, n) => {
                  t.isFocused = !0;
                  const i = t.state.tr.setMeta("focus", {
                    event: n
                  }).setMeta("addToHistory", !1);
                  return e.dispatch(i), !1;
                },
                blur: (e, n) => {
                  t.isFocused = !1;
                  const i = t.state.tr.setMeta("blur", {
                    event: n
                  }).setMeta("addToHistory", !1);
                  return e.dispatch(i), !1;
                }
              }
            }
          })];
        }
      }), $oa = P0.create({
        name: "keymap",
        addKeyboardShortcuts() {
          const t = () => this.editor.commands.first(({
              commands: o
            }) => [() => o.undoInputRule(), () => o.command(({
              tr: a
            }) => {
              const {
                  selection: l,
                  doc: c
                } = a,
                {
                  empty: u,
                  $anchor: d
                } = l,
                {
                  pos: h,
                  parent: p
                } = d,
                f = d.parent.isTextblock && h > 0 ? a.doc.resolve(h - 1) : d,
                g = f.parent.type.spec.isolating,
                _ = d.pos - d.parentOffset,
                b = g && f.parent.childCount === 1 ? _ === d.pos : kS.atStart(c).from === h;
              return !u || !p.type.isTextblock || p.textContent.length || !b || b && d.parent.type.name === "paragraph" ? !1 : o.clearNodes();
            }), () => o.deleteSelection(), () => o.joinBackward(), () => o.selectNodeBackward()]),
            e = () => this.editor.commands.first(({
              commands: o
            }) => [() => o.deleteSelection(), () => o.deleteCurrentNode(), () => o.joinForward(), () => o.selectNodeForward()]),
            i = {
              Enter: () => this.editor.commands.first(({
                commands: o
              }) => [() => o.newlineInCode(), () => o.createParagraphNear(), () => o.liftEmptyBlock(), () => o.splitBlock()]),
              "Mod-Enter": () => this.editor.commands.exitCode(),
              Backspace: t,
              "Mod-Backspace": t,
              "Shift-Backspace": t,
              Delete: e,
              "Mod-Delete": e,
              "Mod-a": () => this.editor.commands.selectAll()
            },
            r = {
              ...i
            },
            s = {
              ...i,
              "Ctrl-h": t,
              "Alt-Backspace": t,
              "Ctrl-d": e,
              "Ctrl-Alt-Backspace": e,
              "Alt-Delete": e,
              "Alt-d": e,
              "Ctrl-a": () => this.editor.commands.selectTextblockStart(),
              "Ctrl-e": () => this.editor.commands.selectTextblockEnd()
            };
          return S3r() || R1h() ? s : r;
        },
        addProseMirrorPlugins() {
          return [new J1({
            key: new lk("clearDocument"),
            appendTransaction: (t, e, n) => {
              if (t.some(g => g.getMeta("composition"))) return;
              const i = t.some(g => g.docChanged) && !e.doc.eq(n.doc),
                r = t.some(g => g.getMeta("preventClearDocument"));
              if (!i || r) return;
              const {
                  empty: s,
                  from: o,
                  to: a
                } = e.selection,
                l = kS.atStart(e.doc).from,
                c = kS.atEnd(e.doc).to;
              if (s || !(o === l && a === c) || !Odi(n.doc)) return;
              const h = n.tr,
                p = b3r({
                  state: n,
                  transaction: h
                }),
                {
                  commands: f
                } = new Fdi({
                  editor: this.editor,
                  state: p
                });
              if (f.clearNodes(), !!h.steps.length) return h;
            }
          })];
        }
      }), Hoa = P0.create({
        name: "paste",
        addProseMirrorPlugins() {
          return [new J1({
            key: new lk("tiptapPaste"),
            props: {
              handlePaste: (t, e, n) => {
                this.editor.emit("paste", {
                  editor: this.editor,
                  event: e,
                  slice: n
                });
              }
            }
          })];
        }
      }), Woa = P0.create({
        name: "tabindex",
        addProseMirrorPlugins() {
          return [new J1({
            key: new lk("tabindex"),
            props: {
              attributes: () => this.editor.isEditable ? {
                tabindex: "0"
              } : {}
            }
          })];
        }
      }), Goa = P0.create({
        name: "textDirection",
        addOptions() {
          return {
            direction: void 0
          };
        },
        addGlobalAttributes() {
          if (!this.options.direction) return [];
          const {
            nodeExtensions: t
          } = t1n(this.extensions);
          return [{
            types: t.filter(e => e.name !== "text").map(e => e.name),
            attributes: {
              dir: {
                default: this.options.direction,
                parseHTML: e => {
                  const n = e.getAttribute("dir");
                  return n && (n === "ltr" || n === "rtl" || n === "auto") ? n : this.options.direction;
                },
                renderHTML: e => e.dir ? {
                  dir: e.dir
                } : {}
              }
            }
          }];
        },
        addProseMirrorPlugins() {
          return [new J1({
            key: new lk("textDirection"),
            props: {
              attributes: () => {
                const t = this.options.direction;
                return t ? {
                  dir: t
                } : {};
              }
            }
          })];
        }
      }), gkh = class TGn {
        constructor(e, n, i = !1, r = null) {
          this.currentNode = null, this.actualDepth = null, this.isBlock = i, this.resolvedPos = e, this.editor = n, this.currentNode = r;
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
          var e;
          return (e = this.actualDepth) != null ? e : this.resolvedPos.depth;
        }
        get pos() {
          return this.resolvedPos.pos;
        }
        get content() {
          return this.node.content;
        }
        set content(e) {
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
          }, e);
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
          const e = this.resolvedPos.start(this.resolvedPos.depth - 1),
            n = this.resolvedPos.doc.resolve(e);
          return new TGn(n, this.editor);
        }
        get before() {
          let e = this.resolvedPos.doc.resolve(this.from - (this.isBlock ? 1 : 2));
          return e.depth !== this.depth && (e = this.resolvedPos.doc.resolve(this.from - 3)), new TGn(e, this.editor);
        }
        get after() {
          let e = this.resolvedPos.doc.resolve(this.to + (this.isBlock ? 2 : 1));
          return e.depth !== this.depth && (e = this.resolvedPos.doc.resolve(this.to + 3)), new TGn(e, this.editor);
        }
        get children() {
          const e = [];
          return this.node.content.forEach((n, i) => {
            const r = n.isBlock && !n.isTextblock,
              s = n.isAtom && !n.isText,
              o = this.pos + i + (s ? 0 : 1);
            if (o < 0 || o > this.resolvedPos.doc.nodeSize - 2) return;
            const a = this.resolvedPos.doc.resolve(o);
            if (!r && a.depth <= this.depth) return;
            const l = new TGn(a, this.editor, r, r ? n : null);
            r && (l.actualDepth = this.depth + 1), e.push(new TGn(a, this.editor, r, r ? n : null));
          }), e;
        }
        get firstChild() {
          return this.children[0] || null;
        }
        get lastChild() {
          const e = this.children;
          return e[e.length - 1] || null;
        }
        closest(e, n = {}) {
          let i = null,
            r = this.parent;
          for (; r && !i;) {
            if (r.node.type.name === e) if (Object.keys(n).length > 0) {
              const s = r.node.attrs,
                o = Object.keys(n);
              for (let a = 0; a < o.length; a += 1) {
                const l = o[a];
                if (s[l] !== n[l]) break;
              }
            } else i = r;
            r = r.parent;
          }
          return i;
        }
        querySelector(e, n = {}) {
          return this.querySelectorAll(e, n, !0)[0] || null;
        }
        querySelectorAll(e, n = {}, i = !1) {
          let r = [];
          if (!this.children || this.children.length === 0) return r;
          const s = Object.keys(n);
          return this.children.forEach(o => {
            i && r.length > 0 || (o.node.type.name === e && s.every(l => n[l] === o.node.attrs[l]) && r.push(o), !(i && r.length > 0) && (r = r.concat(o.querySelectorAll(e, n, i))));
          }), r;
        }
        setAttribute(e) {
          const {
            tr: n
          } = this.editor.state;
          n.setNodeMarkup(this.from, void 0, {
            ...this.node.attrs,
            ...e
          }), this.editor.view.dispatch(n);
        }
      }, vkh = `.ProseMirror {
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