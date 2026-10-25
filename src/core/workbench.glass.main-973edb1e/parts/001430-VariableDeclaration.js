var MWS,
  tNp,
  DWS,
  nNp,
  iNp,
  NWS,
  rNp,
  sNp,
  oNp = L({
    "index.js"() {
      E(), Dy(), wE(), wWS(), She(), PWS(), Twt(), R0(), kWS(), pne(), RWS(), Cwt(), MWS = P0.create({
        name: "characterCount",
        addOptions() {
          return {
            limit: null,
            mode: "textSize",
            textCounter: t => t.length,
            wordCounter: t => t.split(" ").filter(e => e !== "").length
          };
        },
        addStorage() {
          return {
            characters: () => 0,
            words: () => 0
          };
        },
        onBeforeCreate() {
          this.storage.characters = t => {
            const e = t?.node || this.editor.state.doc;
            if ((t?.mode || this.options.mode) === "textSize") {
              const i = e.textBetween(0, e.content.size, void 0, " ");
              return this.options.textCounter(i);
            }
            return e.nodeSize;
          }, this.storage.words = t => {
            const e = t?.node || this.editor.state.doc,
              n = e.textBetween(0, e.content.size, " ", " ");
            return this.options.wordCounter(n);
          };
        },
        addProseMirrorPlugins() {
          let t = !1;
          return [new J1({
            key: new lk("characterCount"),
            appendTransaction: (e, n, i) => {
              if (t) return;
              const r = this.options.limit;
              if (r == null || r === 0) {
                t = !0;
                return;
              }
              const s = this.storage.characters({
                node: i.doc
              });
              if (s > r) {
                const o = s - r,
                  a = 0,
                  l = o;
                console.warn(`[CharacterCount] Initial content exceeded limit of ${r} characters. Content was automatically trimmed.`);
                const c = i.tr.deleteRange(a, l);
                return t = !0, c;
              }
              t = !0;
            },
            filterTransaction: (e, n) => {
              const i = this.options.limit;
              if (!e.docChanged || i === 0 || i === null || i === void 0) return !0;
              const r = this.storage.characters({
                  node: n.doc
                }),
                s = this.storage.characters({
                  node: e.doc
                });
              if (s <= i || r > i && s > i && s <= r) return !0;
              if (r > i && s > i && s > r || !e.getMeta("paste")) return !1;
              const a = e.selection.$head.pos,
                l = s - i,
                c = a - l,
                u = a;
              return e.deleteRange(c, u), !(this.storage.characters({
                node: e.doc
              }) > i);
            }
          })];
        }
      }), tNp = P0.create({
        name: "dropCursor",
        addOptions() {
          return {
            color: "currentColor",
            width: 1,
            class: void 0
          };
        },
        addProseMirrorPlugins() {
          return [SWS(this.options)];
        }
      }), DWS = P0.create({
        name: "focus",
        addOptions() {
          return {
            className: "has-focus",
            mode: "all"
          };
        },
        addProseMirrorPlugins() {
          return [new J1({
            key: new lk("focus"),
            props: {
              decorations: ({
                doc: t,
                selection: e
              }) => {
                const {
                    isEditable: n,
                    isFocused: i
                  } = this.editor,
                  {
                    anchor: r
                  } = e,
                  s = [];
                if (!n || !i) return mM.create(t, []);
                let o = 0;
                this.options.mode === "deepest" && t.descendants((l, c) => {
                  if (l.isText) return;
                  if (!(r >= c && r <= c + l.nodeSize - 1)) return !1;
                  o += 1;
                });
                let a = 0;
                return t.descendants((l, c) => {
                  if (l.isText || !(r >= c && r <= c + l.nodeSize - 1)) return !1;
                  if (a += 1, this.options.mode === "deepest" && o - a > 0 || this.options.mode === "shallowest" && a > 1) return this.options.mode === "deepest";
                  s.push(kA.node(c, c + l.nodeSize, {
                    class: this.options.className
                  }));
                }), mM.create(t, s);
              }
            }
          })];
        }
      }), nNp = P0.create({
        name: "gapCursor",
        addProseMirrorPlugins() {
          return [EWS()];
        },
        extendNodeSchema(t) {
          var e;
          const n = {
            name: t.name,
            options: t.options,
            storage: t.storage
          };
          return {
            allowGapCursor: (e = V3(Lb(t, "allowGapCursor", n))) != null ? e : null
          };
        }
      }), iNp = P0.create({
        name: "placeholder",
        addOptions() {
          return {
            emptyEditorClass: "is-editor-empty",
            emptyNodeClass: "is-empty",
            placeholder: "Write something \u2026",
            showOnlyWhenEditable: !0,
            showOnlyCurrent: !0,
            includeChildren: !1
          };
        },
        addProseMirrorPlugins() {
          return [new J1({
            key: new lk("placeholder"),
            props: {
              decorations: ({
                doc: t,
                selection: e
              }) => {
                const n = this.editor.isEditable || !this.options.showOnlyWhenEditable,
                  {
                    anchor: i
                  } = e,
                  r = [];
                if (!n) return null;
                const s = this.editor.isEmpty;
                return t.descendants((o, a) => {
                  const l = i >= a && i <= a + o.nodeSize,
                    c = !o.isLeaf && Odi(o);
                  if ((l || !this.options.showOnlyCurrent) && c) {
                    const u = [this.options.emptyNodeClass];
                    s && u.push(this.options.emptyEditorClass);
                    const d = kA.node(a, a + o.nodeSize, {
                      class: u.join(" "),
                      "data-placeholder": typeof this.options.placeholder == "function" ? this.options.placeholder({
                        editor: this.editor,
                        node: o,
                        pos: a,
                        hasAnchor: l
                      }) : this.options.placeholder
                    });
                    r.push(d);
                  }
                  return this.options.includeChildren;
                }), mM.create(t, r);
              }
            }
          })];
        }
      }), NWS = P0.create({
        name: "selection",
        addOptions() {
          return {
            className: "selection"
          };
        },
        addProseMirrorPlugins() {
          const {
            editor: t,
            options: e
          } = this;
          return [new J1({
            key: new lk("selection"),
            props: {
              decorations(n) {
                return n.selection.empty || t.isFocused || !t.isEditable || V1h(n.selection) || t.view.dragging ? null : mM.create(n.doc, [kA.inline(n.selection.from, n.selection.to, {
                  class: e.className
                })]);
              }
            }
          })];
        }
      }), rNp = P0.create({
        name: "trailingNode",
        addOptions() {
          return {
            node: void 0,
            notAfter: []
          };
        },
        addProseMirrorPlugins() {
          var t;
          const e = new lk(this.name),
            n = this.options.node || ((t = this.editor.schema.topNodeType.contentMatch.defaultType) == null ? void 0 : t.name) || "paragraph",
            i = Object.entries(this.editor.schema.nodes).map(([, r]) => r).filter(r => (this.options.notAfter || []).concat(n).includes(r.name));
          return [new J1({
            key: e,
            appendTransaction: (r, s, o) => {
              const {
                  doc: a,
                  tr: l,
                  schema: c
                } = o,
                u = e.getState(o),
                d = a.content.size,
                h = c.nodes[n];
              if (u) return l.insert(d, h.create());
            },
            state: {
              init: (r, s) => {
                const o = s.tr.doc.lastChild;
                return !eNp({
                  node: o,
                  types: i
                });
              },
              apply: (r, s) => {
                if (!r.docChanged || r.getMeta("__uniqueIDTransaction")) return s;
                const o = r.doc.lastChild;
                return !eNp({
                  node: o,
                  types: i
                });
              }
            }
          })];
        }
      }), sNp = P0.create({
        name: "undoRedo",
        addOptions() {
          return {
            depth: 100,
            newGroupDelay: 500
          };
        },
        addCommands() {
          return {
            undo: () => ({
              state: t,
              dispatch: e
            }) => Aqr(t, e),
            redo: () => ({
              state: t,
              dispatch: e
            }) => Rqr(t, e)
          };
        },
        addProseMirrorPlugins() {
          return [K$S(this.options)];
        },
        addKeyboardShortcuts() {
          return {
            "Mod-z": () => this.editor.commands.undo(),
            "Shift-Mod-z": () => this.editor.commands.redo(),
            "Mod-y": () => this.editor.commands.redo(),
            "Mod-\u044F": () => this.editor.commands.undo(),
            "Shift-Mod-\u044F": () => this.editor.commands.redo()
          };
        }
      });
    }
  }),
  aNp,
  LWS = L({
    "index.js"() {
      E(), oNp(), aNp = iNp;
    }
  }),
  Zyi,
  lNp = L({
    "jsx-runtime.js"() {
      E(), Zyi = (t, e) => {
        if (t === "slot") return 0;
        if (t instanceof Function) return t(e);
        const {
          children: n,
          ...i
        } = e ?? {};
        if (t === "svg") throw new Error("SVG elements are not supported in the JSX syntax, use the array syntax instead");
        return [t, i, n];
      };
    }
  }),
  cNp,
  uNp,
  OWS = L({
    "index.js"() {
      E(), Dy(), lNp(), cNp = /^\s*>\s$/, uNp = B6.create({
        name: "blockquote",
        addOptions() {
          return {
            HTMLAttributes: {}
          };
        },
        content: "block+",
        group: "block",
        defining: !0,
        parseHTML() {
          return [{
            tag: "blockquote"
          }];
        },
        renderHTML({
          HTMLAttributes: t
        }) {
          return Zyi("blockquote", {
            ...UT(this.options.HTMLAttributes, t),
            children: Zyi("slot", {})
          });
        },
        parseMarkdown: (t, e) => e.createNode("blockquote", void 0, e.parseChildren(t.tokens || [])),
        renderMarkdown: (t, e) => {
          if (!t.content) return "";
          const n = ">",
            i = [];
          return t.content.forEach(r => {
            const a = e.renderChildren([r]).split(`
`).map(l => l.trim() === "" ? n : `${n} ${l}`);
            i.push(a.join(`
`));
          }), i.join(`
${n}
`);
        },
        addCommands() {
          return {
            setBlockquote: () => ({
              commands: t
            }) => t.wrapIn(this.name),
            toggleBlockquote: () => ({
              commands: t
            }) => t.toggleWrap(this.name),
            unsetBlockquote: () => ({
              commands: t
            }) => t.lift(this.name)
          };
        },
        addKeyboardShortcuts() {
          return {
            "Mod-Shift-b": () => this.editor.commands.toggleBlockquote()
          };
        },
        addInputRules() {
          return [n1n({
            find: cNp,
            type: this.type
          })];
        }
      });
    }
  }),
  dNp,
  hNp,
  pNp,
  mNp,
  fNp,
  FWS = L({
    "index.js"() {
      E(), Dy(), lNp(), dNp = /(?:^|\s)(\*\*(?!\s+\*\*)((?:[^*]+))\*\*(?!\s+\*\*))$/, hNp = /(?:^|\s)(\*\*(?!\s+\*\*)((?:[^*]+))\*\*(?!\s+\*\*))/g, pNp = /(?:^|\s)(__(?!\s+__)((?:[^_]+))__(?!\s+__))$/, mNp = /(?:^|\s)(__(?!\s+__)((?:[^_]+))__(?!\s+__))/g, fNp = Cit.create({
        name: "bold",
        addOptions() {
          return {
            HTMLAttributes: {}
          };
        },
        parseHTML() {
          return [{
            tag: "strong"
          }, {
            tag: "b",
            getAttrs: t => t.style.fontWeight !== "normal" && null
          }, {
            style: "font-weight=400",
            clearMark: t => t.type.name === this.name
          }, {
            style: "font-weight",
            getAttrs: t => /^(bold(er)?|[5-9]\d{2,})$/.test(t) && null
          }];
        },
        renderHTML({
          HTMLAttributes: t
        }) {
          return Zyi("strong", {
            ...UT(this.options.HTMLAttributes, t),
            children: Zyi("slot", {})
          });
        },
        markdownTokenName: "strong",
        parseMarkdown: (t, e) => e.applyMark("bold", e.parseInline(t.tokens || [])),
        renderMarkdown: (t, e) => `**${e.renderChildren(t)}**`,
        addCommands() {
          return {
            setBold: () => ({
              commands: t
            }) => t.setMark(this.name),
            toggleBold: () => ({
              commands: t
            }) => t.toggleMark(this.name),
            unsetBold: () => ({
              commands: t
            }) => t.unsetMark(this.name)
          };
        },
        addKeyboardShortcuts() {
          return {
            "Mod-b": () => this.editor.commands.toggleBold(),
            "Mod-B": () => this.editor.commands.toggleBold()
          };
        },
        addInputRules() {
          return [AUt({
            find: dNp,
            type: this.type
          }), AUt({
            find: pNp,
            type: this.type
          })];
        },
        addPasteRules() {
          return [DSt({
            find: hNp,
            type: this.type
          }), DSt({
            find: mNp,
            type: this.type
          })];
        }
      });
    }
  }),
  gNp,
  vNp,
  _Np,
  BWS = L({
    "index.js"() {
      E(), Dy(), gNp = /(^|[^`])`([^`]+)`(?!`)$/, vNp = /(^|[^`])`([^`]+)`(?!`)/g, _Np = Cit.create({
        name: "code",
        addOptions() {
          return {
            HTMLAttributes: {}
          };
        },
        excludes: "_",
        code: !0,
        exitable: !0,
        parseHTML() {
          return [{
            tag: "code"
          }];
        },
        renderHTML({
          HTMLAttributes: t
        }) {
          return ["code", UT(this.options.HTMLAttributes, t), 0];
        },
        markdownTokenName: "codespan",
        parseMarkdown: (t, e) => e.applyMark("code", [{
          type: "text",
          text: t.text || ""
        }]),
        renderMarkdown: (t, e) => t.content ? `\`${e.renderChildren(t.content)}\`` : "",
        addCommands() {
          return {
            setCode: () => ({
              commands: t
            }) => t.setMark(this.name),
            toggleCode: () => ({
              commands: t
            }) => t.toggleMark(this.name),
            unsetCode: () => ({
              commands: t
            }) => t.unsetMark(this.name)
          };
        },
        addKeyboardShortcuts() {
          return {
            "Mod-e": () => this.editor.commands.toggleCode()
          };
        },
        addInputRules() {
          return [AUt({
            find: gNp,
            type: this.type
          })];
        },
        addPasteRules() {
          return [DSt({
            find: vNp,
            type: this.type
          })];
        }
      });
    }
  }),
  jqr,
  bNp,
  yNp,
  SNp,
  UWS = L({
    "index.js"() {
      E(), Dy(), wE(), R0(), jqr = 4, bNp = /^```([a-z]+)?[\s\n]$/, yNp = /^~~~([a-z]+)?[\s\n]$/, SNp = B6.create({
        name: "codeBlock",
        addOptions() {
          return {
            languageClassPrefix: "language-",
            exitOnTripleEnter: !0,
            exitOnArrowDown: !0,
            defaultLanguage: null,
            enableTabIndentation: !1,
            tabSize: jqr,
            HTMLAttributes: {}
          };
        },
        content: "text*",
        marks: "",
        group: "block",
        code: !0,
        defining: !0,
        addAttributes() {
          return {
            language: {
              default: this.options.defaultLanguage,
              parseHTML: t => {
                var e;
                const {
                  languageClassPrefix: n
                } = this.options;
                if (!n) return null;
                const s = [...(((e = t.firstElementChild) == null ? void 0 : e.classList) || [])].filter(o => o.startsWith(n)).map(o => o.replace(n, ""))[0];
                return s || null;
              },
              rendered: !1
            }
          };
        },
        parseHTML() {
          return [{
            tag: "pre",
            preserveWhitespace: "full"
          }];
        },
        renderHTML({
          node: t,
          HTMLAttributes: e
        }) {
          return ["pre", UT(this.options.HTMLAttributes, e), ["code", {
            class: t.attrs.language ? this.options.languageClassPrefix + t.attrs.language : null
          }, 0]];
        },
        markdownTokenName: "code",
        parseMarkdown: (t, e) => {
          var n;
          return ((n = t.raw) == null ? void 0 : n.startsWith("```")) === !1 && t.codeBlockStyle !== "indented" ? [] : e.createNode("codeBlock", {
            language: t.lang || null
          }, t.text ? [e.createTextNode(t.text)] : []);
        },
        renderMarkdown: (t, e) => {
          var n;
          let i = "";
          const r = ((n = t.attrs) == null ? void 0 : n.language) || "";
          return t.content ? i = [`\`\`\`${r}`, e.renderChildren(t.content), "```"].join(`
`) : i = `\`\`\`${r}

\`\`\``, i;
        },
        addCommands() {
          return {
            setCodeBlock: t => ({
              commands: e
            }) => e.setNode(this.name, t),
            toggleCodeBlock: t => ({
              commands: e
            }) => e.toggleNode(this.name, "paragraph", t)
          };
        },
        addKeyboardShortcuts() {
          return {
            "Mod-Alt-c": () => this.editor.commands.toggleCodeBlock(),
            Backspace: () => {
              const {
                  empty: t,
                  $anchor: e
                } = this.editor.state.selection,
                n = e.pos === 1;
              return !t || e.parent.type.name !== this.name ? !1 : n || !e.parent.textContent.length ? this.editor.commands.clearNodes() : !1;
            },
            Tab: ({
              editor: t
            }) => {
              var e;
              if (!this.options.enableTabIndentation) return !1;
              const n = (e = this.options.tabSize) != null ? e : jqr,
                {
                  state: i
                } = t,
                {
                  selection: r
                } = i,
                {
                  $from: s,
                  empty: o
                } = r;
              if (s.parent.type !== this.type) return !1;
              const a = " ".repeat(n);
              return o ? t.commands.insertContent(a) : t.commands.command(({
                tr: l
              }) => {
                const {
                    from: c,
                    to: u
                  } = r,
                  p = i.doc.textBetween(c, u, `
`, `
`).split(`
`).map(f => a + f).join(`
`);
                return l.replaceWith(c, u, i.schema.text(p)), !0;
              });
            },
            "Shift-Tab": ({
              editor: t
            }) => {
              var e;
              if (!this.options.enableTabIndentation) return !1;
              const n = (e = this.options.tabSize) != null ? e : jqr,
                {
                  state: i
                } = t,
                {
                  selection: r
                } = i,
                {
                  $from: s,
                  empty: o
                } = r;
              return s.parent.type !== this.type ? !1 : o ? t.commands.command(({
                tr: a
              }) => {
                var l;
                const {
                    pos: c
                  } = s,
                  u = s.start(),
                  d = s.end(),
                  p = i.doc.textBetween(u, d, `
`, `
`).split(`
`);
                let f = 0,
                  g = 0;
                const _ = c - u;
                for (let T = 0; T < p.length; T += 1) {
                  if (g + p[T].length >= _) {
                    f = T;
                    break;
                  }
                  g += p[T].length + 1;
                }
                const y = ((l = p[f].match(/^ */)) == null ? void 0 : l[0]) || "",
                  S = Math.min(y.length, n);
                if (S === 0) return !0;
                let k = u;
                for (let T = 0; T < f; T += 1) k += p[T].length + 1;
                return a.delete(k, k + S), c - k <= S && a.setSelection(r_.create(a.doc, k)), !0;
              }) : t.commands.command(({
                tr: a
              }) => {
                const {
                    from: l,
                    to: c
                  } = r,
                  h = i.doc.textBetween(l, c, `
`, `
`).split(`
`).map(p => {
                    var f;
                    const g = ((f = p.match(/^ */)) == null ? void 0 : f[0]) || "",
                      _ = Math.min(g.length, n);
                    return p.slice(_);
                  }).join(`
`);
                return a.replaceWith(l, c, i.schema.text(h)), !0;
              });
            },
            Enter: ({
              editor: t
            }) => {
              if (!this.options.exitOnTripleEnter) return !1;
              const {
                  state: e
                } = t,
                {
                  selection: n
                } = e,
                {
                  $from: i,
                  empty: r
                } = n;
              if (!r || i.parent.type !== this.type) return !1;
              const s = i.parentOffset === i.parent.nodeSize - 2,
                o = i.parent.textContent.endsWith(`

`);
              return !s || !o ? !1 : t.chain().command(({
                tr: a
              }) => (a.delete(i.pos - 2, i.pos), !0)).exitCode().run();
            },
            ArrowDown: ({
              editor: t
            }) => {
              if (!this.options.exitOnArrowDown) return !1;
              const {
                  state: e
                } = t,
                {
                  selection: n,
                  doc: i
                } = e,
                {
                  $from: r,
                  empty: s
                } = n;
              if (!s || r.parent.type !== this.type || !(r.parentOffset === r.parent.nodeSize - 2)) return !1;
              const a = r.after();
              return a === void 0 ? !1 : i.nodeAt(a) ? t.commands.command(({
                tr: c
              }) => (c.setSelection(kS.near(i.resolve(a))), !0)) : t.commands.exitCode();
            }
          };
        },
        addInputRules() {
          return [Ioa({
            find: bNp,
            type: this.type,
            getAttributes: t => ({
              language: t[1]
            })
          }), Ioa({
            find: yNp,
            type: this.type,
            getAttributes: t => ({
              language: t[1]
            })
          })];
        },
        addProseMirrorPlugins() {
          return [new J1({
            key: new lk("codeBlockVSCodeHandler"),
            props: {
              handlePaste: (t, e) => {
                if (!e.clipboardData || this.editor.isActive(this.type.name)) return !1;
                const n = e.clipboardData.getData("text/plain"),
                  i = e.clipboardData.getData("vscode-editor-data"),
                  r = i ? JSON.parse(i) : void 0,
                  s = r?.mode;
                if (!n || !s) return !1;
                const {
                    tr: o,
                    schema: a
                  } = t.state,
                  l = a.text(n.replace(/\r\n?/g, `
`));
                return o.replaceSelectionWith(this.type.create({
                  language: s
                }, l)), o.selection.$from.parent.type !== this.type && o.setSelection(r_.near(o.doc.resolve(Math.max(0, o.selection.from - 2)))), o.setMeta("paste", !0), t.dispatch(o), !0;
              }
            }
          })];
        }
      });
    }
  }),
  kNp,
  jWS = L({
    "index.js"() {
      E(), Dy(), kNp = B6.create({
        name: "doc",
        topNode: !0,
        content: "block+",
        renderMarkdown: (t, e) => t.content ? e.renderChildren(t.content, `

`) : ""
      });
    }
  }),
  wNp,
  $WS = L({
    "index.js"() {
      E(), Dy(), wNp = B6.create({
        name: "hardBreak",
        markdownTokenName: "br",
        addOptions() {
          return {
            keepMarks: !0,
            HTMLAttributes: {}
          };
        },
        inline: !0,
        group: "inline",
        selectable: !1,
        linebreakReplacement: !0,
        parseHTML() {
          return [{
            tag: "br"
          }];
        },
        renderHTML({
          HTMLAttributes: t
        }) {
          return ["br", UT(this.options.HTMLAttributes, t)];
        },
        renderText() {
          return `
`;
        },
        renderMarkdown: () => `  
`,
        parseMarkdown: () => ({
          type: "hardBreak"
        }),
        addCommands() {
          return {
            setHardBreak: () => ({
              commands: t,
              chain: e,
              state: n,
              editor: i
            }) => t.first([() => t.exitCode(), () => t.command(() => {
              const {
                selection: r,
                storedMarks: s
              } = n;
              if (r.$from.parent.type.spec.isolating) return !1;
              const {
                  keepMarks: o
                } = this.options,
                {
                  splittableMarks: a
                } = i.extensionManager,
                l = s || r.$to.parentOffset && r.$from.marks();
              return e().insertContent({
                type: this.name
              }).command(({
                tr: c,
                dispatch: u
              }) => {
                if (u && l && o) {
                  const d = l.filter(h => a.includes(h.type.name));
                  c.ensureMarks(d);
                }
                return !0;
              }).run();
            })])
          };
        },
        addKeyboardShortcuts() {
          return {
            "Mod-Enter": () => this.editor.commands.setHardBreak(),
            "Shift-Enter": () => this.editor.commands.setHardBreak()
          };
        }
      });
    }
  }),
  CNp,
  HWS = L({
    "index.js"() {
      E(), Dy(), CNp = B6.create({
        name: "heading",
        addOptions() {
          return {
            levels: [1, 2, 3, 4, 5, 6],
            HTMLAttributes: {}
          };
        },
        content: "inline*",
        group: "block",
        defining: !0,
        addAttributes() {
          return {
            level: {
              default: 1,
              rendered: !1
            }
          };
        },
        parseHTML() {
          return this.options.levels.map(t => ({
            tag: `h${t}`,
            attrs: {
              level: t
            }
          }));
        },
        renderHTML({
          node: t,
          HTMLAttributes: e
        }) {
          return [`h${this.options.levels.includes(t.attrs.level) ? t.attrs.level : this.options.levels[0]}`, UT(this.options.HTMLAttributes, e), 0];
        },
        parseMarkdown: (t, e) => e.createNode("heading", {
          level: t.depth || 1
        }, e.parseInline(t.tokens || [])),
        renderMarkdown: (t, e) => {
          var n;
          const i = (n = t.attrs) != null && n.level ? parseInt(t.attrs.level, 10) : 1,
            r = "#".repeat(i);
          return t.content ? `${r} ${e.renderChildren(t.content)}` : "";
        },
        addCommands() {
          return {
            setHeading: t => ({
              commands: e
            }) => this.options.levels.includes(t.level) ? e.setNode(this.name, t) : !1,
            toggleHeading: t => ({
              commands: e
            }) => this.options.levels.includes(t.level) ? e.toggleNode(this.name, "paragraph", t) : !1
          };
        },
        addKeyboardShortcuts() {
          return this.options.levels.reduce((t, e) => ({
            ...t,
            [`Mod-Alt-${e}`]: () => this.editor.commands.toggleHeading({
              level: e
            })
          }), {});
        },
        addInputRules() {
          return this.options.levels.map(t => Ioa({
            find: new RegExp(`^(#{${Math.min(...this.options.levels)},${t}})\\s$`),
            type: this.type,
            getAttributes: {
              level: t
            }
          }));
        }
      });
    }
  }),
  TNp,
  WWS = L({
    "index.js"() {
      E(), Dy(), wE(), R0(), TNp = B6.create({
        name: "horizontalRule",
        addOptions() {
          return {
            HTMLAttributes: {},
            nextNodeType: "paragraph"
          };
        },
        group: "block",
        parseHTML() {
          return [{
            tag: "hr"
          }];
        },
        renderHTML({
          HTMLAttributes: t
        }) {
          return ["hr", UT(this.options.HTMLAttributes, t)];
        },
        markdownTokenName: "hr",
        parseMarkdown: (t, e) => e.createNode("horizontalRule"),
        renderMarkdown: () => "---",
        addCommands() {
          return {
            setHorizontalRule: () => ({
              chain: t,
              state: e
            }) => {
              if (!G01(e, e.schema.nodes[this.name])) return !1;
              const {
                  selection: n
                } = e,
                {
                  $to: i
                } = n,
                r = t();
              return V1h(n) ? r.insertContentAt(i.pos, {
                type: this.name
              }) : r.insertContent({
                type: this.name
              }), r.command(({
                state: s,
                tr: o,
                dispatch: a
              }) => {
                if (a) {
                  const {
                      $to: l
                    } = o.selection,
                    c = l.end();
                  if (l.nodeAfter) l.nodeAfter.isTextblock ? o.setSelection(r_.create(o.doc, l.pos + 1)) : l.nodeAfter.isBlock ? o.setSelection(O1.create(o.doc, l.pos)) : o.setSelection(r_.create(o.doc, l.pos));else {
                    const u = s.schema.nodes[this.options.nextNodeType] || l.parent.type.contentMatch.defaultType,
                      d = u?.create();
                    d && (o.insert(c, d), o.setSelection(r_.create(o.doc, c + 1)));
                  }
                  o.scrollIntoView();
                }
                return !0;
              }).run();
            }
          };
        },
        addInputRules() {
          return [X1h({
            find: /^(?:---|\u2014-|___\s|\*\*\*\s)$/,
            type: this.type
          })];
        }
      });
    }
  }),
  ENp,
  INp,
  xNp,
  ANp,
  RNp,
  GWS = L({
    "index.js"() {
      E(), Dy(), ENp = /(?:^|\s)(\*(?!\s+\*)((?:[^*]+))\*(?!\s+\*))$/, INp = /(?:^|\s)(\*(?!\s+\*)((?:[^*]+))\*(?!\s+\*))/g, xNp = /(?:^|\s)(_(?!\s+_)((?:[^_]+))_(?!\s+_))$/, ANp = /(?:^|\s)(_(?!\s+_)((?:[^_]+))_(?!\s+_))/g, RNp = Cit.create({
        name: "italic",
        addOptions() {
          return {
            HTMLAttributes: {}
          };
        },
        parseHTML() {
          return [{
            tag: "em"
          }, {
            tag: "i",
            getAttrs: t => t.style.fontStyle !== "normal" && null
          }, {
            style: "font-style=normal",
            clearMark: t => t.type.name === this.name
          }, {
            style: "font-style=italic"
          }];
        },
        renderHTML({
          HTMLAttributes: t
        }) {
          return ["em", UT(this.options.HTMLAttributes, t), 0];
        },
        addCommands() {
          return {
            setItalic: () => ({
              commands: t
            }) => t.setMark(this.name),
            toggleItalic: () => ({
              commands: t
            }) => t.toggleMark(this.name),
            unsetItalic: () => ({
              commands: t
            }) => t.unsetMark(this.name)
          };
        },
        markdownTokenName: "em",
        parseMarkdown: (t, e) => e.applyMark("italic", e.parseInline(t.tokens || [])),
        renderMarkdown: (t, e) => `*${e.renderChildren(t)}*`,
        addKeyboardShortcuts() {
          return {
            "Mod-i": () => this.editor.commands.toggleItalic(),
            "Mod-I": () => this.editor.commands.toggleItalic()
          };
        },
        addInputRules() {
          return [AUt({
            find: ENp,
            type: this.type
          }), AUt({
            find: xNp,
            type: this.type
          })];
        },
        addPasteRules() {
          return [DSt({
            find: INp,
            type: this.type
          }), DSt({
            find: ANp,
            type: this.type
          })];
        }
      });
    }
  });
function qWS(t, e) {
  return t in e || (e[t] = []), e[t];
}
function lGt(t, e, n) {
  e[Hqr] && (e[FCn] = !0, e[BCn] = !0), e[Wqr] && (e[FCn] = !0, e[Gqr] = !0), e[FCn] && (e[BCn] = !0), e[Gqr] && (e[BCn] = !0), e[BCn] && (e[qqr] = !0), e[kOa] && (e[qqr] = !0);
  for (const i in e) {
    const r = qWS(i, n);
    r.indexOf(t) < 0 && r.push(t);
  }
}
function zWS(t, e) {
  const n = {};
  for (const i in e) e[i].indexOf(t) >= 0 && (n[i] = !0);
  return n;
}
function G_e(t = null) {
  this.j = {}, this.jr = [], this.jd = null, this.t = t;
}