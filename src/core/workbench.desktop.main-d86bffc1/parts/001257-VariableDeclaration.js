var ZIv,
  Eku,
  QIv,
  Iku,
  xku,
  JIv,
  Aku,
  Rku,
  Mku = W({
    "index.js"() {
      I(), D_(), v1(), WIv(), Pee(), XIv(), HJe(), fk(), HIv(), JV(), YIv(), C$t(), ZIv = SS.create({
        name: "characterCount",
        addOptions() {
          return {
            limit: null,
            mode: "textSize",
            textCounter: e => e.length,
            wordCounter: e => e.split(" ").filter(t => t !== "").length
          };
        },
        addStorage() {
          return {
            characters: () => 0,
            words: () => 0
          };
        },
        onBeforeCreate() {
          this.storage.characters = e => {
            const t = e?.node || this.editor.state.doc;
            if ((e?.mode || this.options.mode) === "textSize") {
              const i = t.textBetween(0, t.content.size, void 0, " ");
              return this.options.textCounter(i);
            }
            return t.nodeSize;
          }, this.storage.words = e => {
            const t = e?.node || this.editor.state.doc,
              n = t.textBetween(0, t.content.size, " ", " ");
            return this.options.wordCounter(n);
          };
        },
        addProseMirrorPlugins() {
          let e = !1;
          return [new Db({
            key: new Xy("characterCount"),
            appendTransaction: (t, n, i) => {
              if (e) return;
              const r = this.options.limit;
              if (r == null || r === 0) {
                e = !0;
                return;
              }
              const s = this.storage.characters({
                node: i.doc
              });
              if (s > r) {
                const o = s - r,
                  a = 0,
                  c = o;
                console.warn(`[CharacterCount] Initial content exceeded limit of ${r} characters. Content was automatically trimmed.`);
                const l = i.tr.deleteRange(a, c);
                return e = !0, l;
              }
              e = !0;
            },
            filterTransaction: (t, n) => {
              const i = this.options.limit;
              if (!t.docChanged || i === 0 || i === null || i === void 0) return !0;
              const r = this.storage.characters({
                  node: n.doc
                }),
                s = this.storage.characters({
                  node: t.doc
                });
              if (s <= i || r > i && s > i && s <= r) return !0;
              if (r > i && s > i && s > r || !t.getMeta("paste")) return !1;
              const a = t.selection.$head.pos,
                c = s - i,
                l = a - c,
                u = a;
              return t.deleteRange(l, u), !(this.storage.characters({
                node: t.doc
              }) > i);
            }
          })];
        }
      }), Eku = SS.create({
        name: "dropCursor",
        addOptions() {
          return {
            color: "currentColor",
            width: 1,
            class: void 0
          };
        },
        addProseMirrorPlugins() {
          return [$Iv(this.options)];
        }
      }), QIv = SS.create({
        name: "focus",
        addOptions() {
          return {
            className: "has-focus",
            mode: "all"
          };
        },
        addProseMirrorPlugins() {
          return [new Db({
            key: new Xy("focus"),
            props: {
              decorations: ({
                doc: e,
                selection: t
              }) => {
                const {
                    isEditable: n,
                    isFocused: i
                  } = this.editor,
                  {
                    anchor: r
                  } = t,
                  s = [];
                if (!n || !i) return wx.create(e, []);
                let o = 0;
                this.options.mode === "deepest" && e.descendants((c, l) => {
                  if (c.isText) return;
                  if (!(r >= l && r <= l + c.nodeSize - 1)) return !1;
                  o += 1;
                });
                let a = 0;
                return e.descendants((c, l) => {
                  if (c.isText || !(r >= l && r <= l + c.nodeSize - 1)) return !1;
                  if (a += 1, this.options.mode === "deepest" && o - a > 0 || this.options.mode === "shallowest" && a > 1) return this.options.mode === "deepest";
                  s.push(rT.node(l, l + c.nodeSize, {
                    class: this.options.className
                  }));
                }), wx.create(e, s);
              }
            }
          })];
        }
      }), Iku = SS.create({
        name: "gapCursor",
        addProseMirrorPlugins() {
          return [VIv()];
        },
        extendNodeSchema(e) {
          var t;
          const n = {
            name: e.name,
            options: e.options,
            storage: e.storage
          };
          return {
            allowGapCursor: (t = wR(Kf(e, "allowGapCursor", n))) != null ? t : null
          };
        }
      }), xku = SS.create({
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
          return [new Db({
            key: new Xy("placeholder"),
            props: {
              decorations: ({
                doc: e,
                selection: t
              }) => {
                const n = this.editor.isEditable || !this.options.showOnlyWhenEditable,
                  {
                    anchor: i
                  } = t,
                  r = [];
                if (!n) return null;
                const s = this.editor.isEmpty;
                return e.descendants((o, a) => {
                  const c = i >= a && i <= a + o.nodeSize,
                    l = !o.isLeaf && c0n(o);
                  if ((c || !this.options.showOnlyCurrent) && l) {
                    const u = [this.options.emptyNodeClass];
                    s && u.push(this.options.emptyEditorClass);
                    const h = rT.node(a, a + o.nodeSize, {
                      class: u.join(" "),
                      "data-placeholder": typeof this.options.placeholder == "function" ? this.options.placeholder({
                        editor: this.editor,
                        node: o,
                        pos: a,
                        hasAnchor: c
                      }) : this.options.placeholder
                    });
                    r.push(h);
                  }
                  return this.options.includeChildren;
                }), wx.create(e, r);
              }
            }
          })];
        }
      }), JIv = SS.create({
        name: "selection",
        addOptions() {
          return {
            className: "selection"
          };
        },
        addProseMirrorPlugins() {
          const {
            editor: e,
            options: t
          } = this;
          return [new Db({
            key: new Xy("selection"),
            props: {
              decorations(n) {
                return n.selection.empty || e.isFocused || !e.isEditable || gvl(n.selection) || e.view.dragging ? null : wx.create(n.doc, [rT.inline(n.selection.from, n.selection.to, {
                  class: t.className
                })]);
              }
            }
          })];
        }
      }), Aku = SS.create({
        name: "trailingNode",
        addOptions() {
          return {
            node: void 0,
            notAfter: []
          };
        },
        addProseMirrorPlugins() {
          var e;
          const t = new Xy(this.name),
            n = this.options.node || ((e = this.editor.schema.topNodeType.contentMatch.defaultType) == null ? void 0 : e.name) || "paragraph",
            i = Object.entries(this.editor.schema.nodes).map(([, r]) => r).filter(r => (this.options.notAfter || []).concat(n).includes(r.name));
          return [new Db({
            key: t,
            appendTransaction: (r, s, o) => {
              const {
                  doc: a,
                  tr: c,
                  schema: l
                } = o,
                u = t.getState(o),
                h = a.content.size,
                p = l.nodes[n];
              if (u) return c.insert(h, p.create());
            },
            state: {
              init: (r, s) => {
                const o = s.tr.doc.lastChild;
                return !Tku({
                  node: o,
                  types: i
                });
              },
              apply: (r, s) => {
                if (!r.docChanged || r.getMeta("__uniqueIDTransaction")) return s;
                const o = r.doc.lastChild;
                return !Tku({
                  node: o,
                  types: i
                });
              }
            }
          })];
        }
      }), Rku = SS.create({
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
              state: e,
              dispatch: t
            }) => A6i(e, t),
            redo: () => ({
              state: e,
              dispatch: t
            }) => R6i(e, t)
          };
        },
        addProseMirrorPlugins() {
          return [iEv(this.options)];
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
  Dku,
  exv = W({
    "index.js"() {
      I(), Mku(), Dku = xku;
    }
  }),
  BRn,
  Pku = W({
    "jsx-runtime.js"() {
      I(), BRn = (e, t) => {
        if (e === "slot") return 0;
        if (e instanceof Function) return e(t);
        const {
          children: n,
          ...i
        } = t ?? {};
        if (e === "svg") throw new Error("SVG elements are not supported in the JSX syntax, use the array syntax instead");
        return [e, i, n];
      };
    }
  }),
  Lku,
  Nku,
  txv = W({
    "index.js"() {
      I(), D_(), Pku(), Lku = /^\s*>\s$/, Nku = k2.create({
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
          HTMLAttributes: e
        }) {
          return BRn("blockquote", {
            ...t0(this.options.HTMLAttributes, e),
            children: BRn("slot", {})
          });
        },
        parseMarkdown: (e, t) => t.createNode("blockquote", void 0, t.parseChildren(e.tokens || [])),
        renderMarkdown: (e, t) => {
          if (!e.content) return "";
          const n = ">",
            i = [];
          return e.content.forEach(r => {
            const a = t.renderChildren([r]).split(`
`).map(c => c.trim() === "" ? n : `${n} ${c}`);
            i.push(a.join(`
`));
          }), i.join(`
${n}
`);
        },
        addCommands() {
          return {
            setBlockquote: () => ({
              commands: e
            }) => e.wrapIn(this.name),
            toggleBlockquote: () => ({
              commands: e
            }) => e.toggleWrap(this.name),
            unsetBlockquote: () => ({
              commands: e
            }) => e.lift(this.name)
          };
        },
        addKeyboardShortcuts() {
          return {
            "Mod-Shift-b": () => this.editor.commands.toggleBlockquote()
          };
        },
        addInputRules() {
          return [q6t({
            find: Lku,
            type: this.type
          })];
        }
      });
    }
  }),
  Oku,
  Fku,
  Bku,
  Uku,
  $ku,
  nxv = W({
    "index.js"() {
      I(), D_(), Pku(), Oku = /(?:^|\s)(\*\*(?!\s+\*\*)((?:[^*]+))\*\*(?!\s+\*\*))$/, Fku = /(?:^|\s)(\*\*(?!\s+\*\*)((?:[^*]+))\*\*(?!\s+\*\*))/g, Bku = /(?:^|\s)(__(?!\s+__)((?:[^_]+))__(?!\s+__))$/, Uku = /(?:^|\s)(__(?!\s+__)((?:[^_]+))__(?!\s+__))/g, $ku = z6e.create({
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
            getAttrs: e => e.style.fontWeight !== "normal" && null
          }, {
            style: "font-weight=400",
            clearMark: e => e.type.name === this.name
          }, {
            style: "font-weight",
            getAttrs: e => /^(bold(er)?|[5-9]\d{2,})$/.test(e) && null
          }];
        },
        renderHTML({
          HTMLAttributes: e
        }) {
          return BRn("strong", {
            ...t0(this.options.HTMLAttributes, e),
            children: BRn("slot", {})
          });
        },
        markdownTokenName: "strong",
        parseMarkdown: (e, t) => t.applyMark("bold", t.parseInline(e.tokens || [])),
        renderMarkdown: (e, t) => `**${t.renderChildren(e)}**`,
        addCommands() {
          return {
            setBold: () => ({
              commands: e
            }) => e.setMark(this.name),
            toggleBold: () => ({
              commands: e
            }) => e.toggleMark(this.name),
            unsetBold: () => ({
              commands: e
            }) => e.unsetMark(this.name)
          };
        },
        addKeyboardShortcuts() {
          return {
            "Mod-b": () => this.editor.commands.toggleBold(),
            "Mod-B": () => this.editor.commands.toggleBold()
          };
        },
        addInputRules() {
          return [d_t({
            find: Oku,
            type: this.type
          }), d_t({
            find: Bku,
            type: this.type
          })];
        },
        addPasteRules() {
          return [gZe({
            find: Fku,
            type: this.type
          }), gZe({
            find: Uku,
            type: this.type
          })];
        }
      });
    }
  }),
  Hku,
  Wku,
  Gku,
  ixv = W({
    "index.js"() {
      I(), D_(), Hku = /(^|[^`])`([^`]+)`(?!`)$/, Wku = /(^|[^`])`([^`]+)`(?!`)/g, Gku = z6e.create({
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
          HTMLAttributes: e
        }) {
          return ["code", t0(this.options.HTMLAttributes, e), 0];
        },
        markdownTokenName: "codespan",
        parseMarkdown: (e, t) => t.applyMark("code", [{
          type: "text",
          text: e.text || ""
        }]),
        renderMarkdown: (e, t) => e.content ? `\`${t.renderChildren(e.content)}\`` : "",
        addCommands() {
          return {
            setCode: () => ({
              commands: e
            }) => e.setMark(this.name),
            toggleCode: () => ({
              commands: e
            }) => e.toggleMark(this.name),
            unsetCode: () => ({
              commands: e
            }) => e.unsetMark(this.name)
          };
        },
        addKeyboardShortcuts() {
          return {
            "Mod-e": () => this.editor.commands.toggleCode()
          };
        },
        addInputRules() {
          return [d_t({
            find: Hku,
            type: this.type
          })];
        },
        addPasteRules() {
          return [gZe({
            find: Wku,
            type: this.type
          })];
        }
      });
    }
  }),
  $6i,
  jku,
  Vku,
  qku,
  rxv = W({
    "index.js"() {
      I(), D_(), v1(), fk(), $6i = 4, jku = /^```([a-z]+)?[\s\n]$/, Vku = /^~~~([a-z]+)?[\s\n]$/, qku = k2.create({
        name: "codeBlock",
        addOptions() {
          return {
            languageClassPrefix: "language-",
            exitOnTripleEnter: !0,
            exitOnArrowDown: !0,
            defaultLanguage: null,
            enableTabIndentation: !1,
            tabSize: $6i,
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
              parseHTML: e => {
                var t;
                const {
                  languageClassPrefix: n
                } = this.options;
                if (!n) return null;
                const s = [...(((t = e.firstElementChild) == null ? void 0 : t.classList) || [])].filter(o => o.startsWith(n)).map(o => o.replace(n, ""))[0];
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
          node: e,
          HTMLAttributes: t
        }) {
          return ["pre", t0(this.options.HTMLAttributes, t), ["code", {
            class: e.attrs.language ? this.options.languageClassPrefix + e.attrs.language : null
          }, 0]];
        },
        markdownTokenName: "code",
        parseMarkdown: (e, t) => {
          var n;
          return ((n = e.raw) == null ? void 0 : n.startsWith("```")) === !1 && e.codeBlockStyle !== "indented" ? [] : t.createNode("codeBlock", {
            language: e.lang || null
          }, e.text ? [t.createTextNode(e.text)] : []);
        },
        renderMarkdown: (e, t) => {
          var n;
          let i = "";
          const r = ((n = e.attrs) == null ? void 0 : n.language) || "";
          return e.content ? i = [`\`\`\`${r}`, t.renderChildren(e.content), "```"].join(`
`) : i = `\`\`\`${r}

\`\`\``, i;
        },
        addCommands() {
          return {
            setCodeBlock: e => ({
              commands: t
            }) => t.setNode(this.name, e),
            toggleCodeBlock: e => ({
              commands: t
            }) => t.toggleNode(this.name, "paragraph", e)
          };
        },
        addKeyboardShortcuts() {
          return {
            "Mod-Alt-c": () => this.editor.commands.toggleCodeBlock(),
            Backspace: () => {
              const {
                  empty: e,
                  $anchor: t
                } = this.editor.state.selection,
                n = t.pos === 1;
              return !e || t.parent.type.name !== this.name ? !1 : n || !t.parent.textContent.length ? this.editor.commands.clearNodes() : !1;
            },
            Tab: ({
              editor: e
            }) => {
              var t;
              if (!this.options.enableTabIndentation) return !1;
              const n = (t = this.options.tabSize) != null ? t : $6i,
                {
                  state: i
                } = e,
                {
                  selection: r
                } = i,
                {
                  $from: s,
                  empty: o
                } = r;
              if (s.parent.type !== this.type) return !1;
              const a = " ".repeat(n);
              return o ? e.commands.insertContent(a) : e.commands.command(({
                tr: c
              }) => {
                const {
                    from: l,
                    to: u
                  } = r,
                  g = i.doc.textBetween(l, u, `
`, `
`).split(`
`).map(f => a + f).join(`
`);
                return c.replaceWith(l, u, i.schema.text(g)), !0;
              });
            },
            "Shift-Tab": ({
              editor: e
            }) => {
              var t;
              if (!this.options.enableTabIndentation) return !1;
              const n = (t = this.options.tabSize) != null ? t : $6i,
                {
                  state: i
                } = e,
                {
                  selection: r
                } = i,
                {
                  $from: s,
                  empty: o
                } = r;
              return s.parent.type !== this.type ? !1 : o ? e.commands.command(({
                tr: a
              }) => {
                var c;
                const {
                    pos: l
                  } = s,
                  u = s.start(),
                  h = s.end(),
                  g = i.doc.textBetween(u, h, `
`, `
`).split(`
`);
                let f = 0,
                  v = 0;
                const b = l - u;
                for (let M = 0; M < g.length; M += 1) {
                  if (v + g[M].length >= b) {
                    f = M;
                    break;
                  }
                  v += g[M].length + 1;
                }
                const w = ((c = g[f].match(/^ */)) == null ? void 0 : c[0]) || "",
                  E = Math.min(w.length, n);
                if (E === 0) return !0;
                let x = u;
                for (let M = 0; M < f; M += 1) x += g[M].length + 1;
                return a.delete(x, x + E), l - x <= E && a.setSelection(Vg.create(a.doc, x)), !0;
              }) : e.commands.command(({
                tr: a
              }) => {
                const {
                    from: c,
                    to: l
                  } = r,
                  p = i.doc.textBetween(c, l, `
`, `
`).split(`
`).map(g => {
                    var f;
                    const v = ((f = g.match(/^ */)) == null ? void 0 : f[0]) || "",
                      b = Math.min(v.length, n);
                    return g.slice(b);
                  }).join(`
`);
                return a.replaceWith(c, l, i.schema.text(p)), !0;
              });
            },
            Enter: ({
              editor: e
            }) => {
              if (!this.options.exitOnTripleEnter) return !1;
              const {
                  state: t
                } = e,
                {
                  selection: n
                } = t,
                {
                  $from: i,
                  empty: r
                } = n;
              if (!r || i.parent.type !== this.type) return !1;
              const s = i.parentOffset === i.parent.nodeSize - 2,
                o = i.parent.textContent.endsWith(`

`);
              return !s || !o ? !1 : e.chain().command(({
                tr: a
              }) => (a.delete(i.pos - 2, i.pos), !0)).exitCode().run();
            },
            ArrowDown: ({
              editor: e
            }) => {
              if (!this.options.exitOnArrowDown) return !1;
              const {
                  state: t
                } = e,
                {
                  selection: n,
                  doc: i
                } = t,
                {
                  $from: r,
                  empty: s
                } = n;
              if (!s || r.parent.type !== this.type || !(r.parentOffset === r.parent.nodeSize - 2)) return !1;
              const a = r.after();
              return a === void 0 ? !1 : i.nodeAt(a) ? e.commands.command(({
                tr: l
              }) => (l.setSelection(lb.near(i.resolve(a))), !0)) : e.commands.exitCode();
            }
          };
        },
        addInputRules() {
          return [vbs({
            find: jku,
            type: this.type,
            getAttributes: e => ({
              language: e[1]
            })
          }), vbs({
            find: Vku,
            type: this.type,
            getAttributes: e => ({
              language: e[1]
            })
          })];
        },
        addProseMirrorPlugins() {
          return [new Db({
            key: new Xy("codeBlockVSCodeHandler"),
            props: {
              handlePaste: (e, t) => {
                if (!t.clipboardData || this.editor.isActive(this.type.name)) return !1;
                const n = t.clipboardData.getData("text/plain"),
                  i = t.clipboardData.getData("vscode-editor-data"),
                  r = i ? JSON.parse(i) : void 0,
                  s = r?.mode;
                if (!n || !s) return !1;
                const {
                    tr: o,
                    schema: a
                  } = e.state,
                  c = a.text(n.replace(/\r\n?/g, `
`));
                return o.replaceSelectionWith(this.type.create({
                  language: s
                }, c)), o.selection.$from.parent.type !== this.type && o.setSelection(Vg.near(o.doc.resolve(Math.max(0, o.selection.from - 2)))), o.setMeta("paste", !0), e.dispatch(o), !0;
              }
            }
          })];
        }
      });
    }
  }),
  zku,
  sxv = W({
    "index.js"() {
      I(), D_(), zku = k2.create({
        name: "doc",
        topNode: !0,
        content: "block+",
        renderMarkdown: (e, t) => e.content ? t.renderChildren(e.content, `

`) : ""
      });
    }
  }),
  Kku,
  oxv = W({
    "index.js"() {
      I(), D_(), Kku = k2.create({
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
          HTMLAttributes: e
        }) {
          return ["br", t0(this.options.HTMLAttributes, e)];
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
              commands: e,
              chain: t,
              state: n,
              editor: i
            }) => e.first([() => e.exitCode(), () => e.command(() => {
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
                c = s || r.$to.parentOffset && r.$from.marks();
              return t().insertContent({
                type: this.name
              }).command(({
                tr: l,
                dispatch: u
              }) => {
                if (u && c && o) {
                  const h = c.filter(p => a.includes(p.type.name));
                  l.ensureMarks(h);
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
  Yku,
  axv = W({
    "index.js"() {
      I(), D_(), Yku = k2.create({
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
          return this.options.levels.map(e => ({
            tag: `h${e}`,
            attrs: {
              level: e
            }
          }));
        },
        renderHTML({
          node: e,
          HTMLAttributes: t
        }) {
          return [`h${this.options.levels.includes(e.attrs.level) ? e.attrs.level : this.options.levels[0]}`, t0(this.options.HTMLAttributes, t), 0];
        },
        parseMarkdown: (e, t) => t.createNode("heading", {
          level: e.depth || 1
        }, t.parseInline(e.tokens || [])),
        renderMarkdown: (e, t) => {
          var n;
          const i = (n = e.attrs) != null && n.level ? parseInt(e.attrs.level, 10) : 1,
            r = "#".repeat(i);
          return e.content ? `${r} ${t.renderChildren(e.content)}` : "";
        },
        addCommands() {
          return {
            setHeading: e => ({
              commands: t
            }) => this.options.levels.includes(e.level) ? t.setNode(this.name, e) : !1,
            toggleHeading: e => ({
              commands: t
            }) => this.options.levels.includes(e.level) ? t.toggleNode(this.name, "paragraph", e) : !1
          };
        },
        addKeyboardShortcuts() {
          return this.options.levels.reduce((e, t) => ({
            ...e,
            [`Mod-Alt-${t}`]: () => this.editor.commands.toggleHeading({
              level: t
            })
          }), {});
        },
        addInputRules() {
          return this.options.levels.map(e => vbs({
            find: new RegExp(`^(#{${Math.min(...this.options.levels)},${e}})\\s$`),
            type: this.type,
            getAttributes: {
              level: e
            }
          }));
        }
      });
    }
  }),
  Xku,
  cxv = W({
    "index.js"() {
      I(), D_(), v1(), fk(), Xku = k2.create({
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
          HTMLAttributes: e
        }) {
          return ["hr", t0(this.options.HTMLAttributes, e)];
        },
        markdownTokenName: "hr",
        parseMarkdown: (e, t) => t.createNode("horizontalRule"),
        renderMarkdown: () => "---",
        addCommands() {
          return {
            setHorizontalRule: () => ({
              chain: e,
              state: t
            }) => {
              if (!rsf(t, t.schema.nodes[this.name])) return !1;
              const {
                  selection: n
                } = t,
                {
                  $to: i
                } = n,
                r = e();
              return gvl(n) ? r.insertContentAt(i.pos, {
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
                      $to: c
                    } = o.selection,
                    l = c.end();
                  if (c.nodeAfter) c.nodeAfter.isTextblock ? o.setSelection(Vg.create(o.doc, c.pos + 1)) : c.nodeAfter.isBlock ? o.setSelection(M_.create(o.doc, c.pos)) : o.setSelection(Vg.create(o.doc, c.pos));else {
                    const u = s.schema.nodes[this.options.nextNodeType] || c.parent.type.contentMatch.defaultType,
                      h = u?.create();
                    h && (o.insert(l, h), o.setSelection(Vg.create(o.doc, l + 1)));
                  }
                  o.scrollIntoView();
                }
                return !0;
              }).run();
            }
          };
        },
        addInputRules() {
          return [_vl({
            find: /^(?:---|\u2014-|___\s|\*\*\*\s)$/,
            type: this.type
          })];
        }
      });
    }
  }),
  Zku,
  Qku,
  Jku,
  ewu,
  twu,
  lxv = W({
    "index.js"() {
      I(), D_(), Zku = /(?:^|\s)(\*(?!\s+\*)((?:[^*]+))\*(?!\s+\*))$/, Qku = /(?:^|\s)(\*(?!\s+\*)((?:[^*]+))\*(?!\s+\*))/g, Jku = /(?:^|\s)(_(?!\s+_)((?:[^_]+))_(?!\s+_))$/, ewu = /(?:^|\s)(_(?!\s+_)((?:[^_]+))_(?!\s+_))/g, twu = z6e.create({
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
            getAttrs: e => e.style.fontStyle !== "normal" && null
          }, {
            style: "font-style=normal",
            clearMark: e => e.type.name === this.name
          }, {
            style: "font-style=italic"
          }];
        },
        renderHTML({
          HTMLAttributes: e
        }) {
          return ["em", t0(this.options.HTMLAttributes, e), 0];
        },
        addCommands() {
          return {
            setItalic: () => ({
              commands: e
            }) => e.setMark(this.name),
            toggleItalic: () => ({
              commands: e
            }) => e.toggleMark(this.name),
            unsetItalic: () => ({
              commands: e
            }) => e.unsetMark(this.name)
          };
        },
        markdownTokenName: "em",
        parseMarkdown: (e, t) => t.applyMark("italic", t.parseInline(e.tokens || [])),
        renderMarkdown: (e, t) => `*${t.renderChildren(e)}*`,
        addKeyboardShortcuts() {
          return {
            "Mod-i": () => this.editor.commands.toggleItalic(),
            "Mod-I": () => this.editor.commands.toggleItalic()
          };
        },
        addInputRules() {
          return [d_t({
            find: Zku,
            type: this.type
          }), d_t({
            find: Jku,
            type: this.type
          })];
        },
        addPasteRules() {
          return [gZe({
            find: Qku,
            type: this.type
          }), gZe({
            find: ewu,
            type: this.type
          })];
        }
      });
    }
  });
function uxv(e, t) {
  return e in t || (t[e] = []), t[e];
}
function JSt(e, t, n) {
  t[W6i] && (t[T$t] = !0, t[E$t] = !0), t[G6i] && (t[T$t] = !0, t[j6i] = !0), t[T$t] && (t[E$t] = !0), t[j6i] && (t[E$t] = !0), t[E$t] && (t[V6i] = !0), t[H4s] && (t[V6i] = !0);
  for (const i in t) {
    const r = uxv(i, n);
    r.indexOf(e) < 0 && r.push(e);
  }
}
function dxv(e, t) {
  const n = {};
  for (const i in t) t[i].indexOf(e) >= 0 && (n[i] = !0);
  return n;
}
function soe(e = null) {
  this.j = {}, this.jr = [], this.jd = null, this.t = e;
}