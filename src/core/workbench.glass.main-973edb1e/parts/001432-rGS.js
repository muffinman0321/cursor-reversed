function rGS(t) {
  const e = [];
  let n = 0,
    i = 0;
  for (; n < t.length;) {
    const r = t[n],
      s = r.match($Oa);
    if (!s) break;
    const [, o, a, l] = s,
      c = o.length;
    let u = l,
      d = n + 1;
    const h = [r];
    for (; d < t.length;) {
      const p = t[d];
      if (p.match($Oa)) break;
      if (p.trim() === "") h.push(p), u += `
`, d += 1;else if (p.match(tLp)) h.push(p), u += `
${p.slice(c + 2)}`, d += 1;else break;
    }
    e.push({
      indent: c,
      number: parseInt(a, 10),
      content: u.trim(),
      raw: h.join(`
`)
    }), i = d, n = d;
  }
  return [e, i];
}
function YNp(t, e, n) {
  var i;
  const r = [];
  let s = 0;
  for (; s < t.length;) {
    const o = t[s];
    if (o.indent === e) {
      const a = o.content.split(`
`),
        l = ((i = a[0]) == null ? void 0 : i.trim()) || "",
        c = [];
      l && c.push({
        type: "paragraph",
        raw: l,
        tokens: n.inlineTokens(l)
      });
      const u = a.slice(1).join(`
`).trim();
      if (u) {
        const p = n.blockTokens(u);
        c.push(...p);
      }
      let d = s + 1;
      const h = [];
      for (; d < t.length && t[d].indent > e;) h.push(t[d]), d += 1;
      if (h.length > 0) {
        const p = Math.min(...h.map(g => g.indent)),
          f = YNp(h, p, n);
        c.push({
          type: "list",
          ordered: !0,
          start: h[0].number,
          items: f,
          raw: h.map(g => g.raw).join(`
`)
        });
      }
      r.push({
        type: "list_item",
        raw: o.raw,
        tokens: c
      }), s = d;
    } else s += 1;
  }
  return r;
}
function sGS(t, e) {
  return t.map(n => {
    if (n.type !== "list_item") return e.parseChildren([n])[0];
    const i = [];
    return n.tokens && n.tokens.length > 0 && n.tokens.forEach(r => {
      if (r.type === "paragraph" || r.type === "list" || r.type === "blockquote" || r.type === "code") i.push(...e.parseChildren([r]));else if (r.type === "text" && r.tokens) {
        const s = e.parseChildren([r]);
        i.push({
          type: "paragraph",
          content: s
        });
      } else {
        const s = e.parseChildren([r]);
        s.length > 0 && i.push(...s);
      }
    }), {
      type: "listItem",
      content: i
    };
  });
}
var XNp,
  QNp,
  ZNp,
  DOa,
  NOa,
  uzr,
  R1i,
  JNp,
  VCn,
  dzr,
  LOa,
  OOa,
  FOa,
  hzr,
  BOa,
  UOa,
  pzr,
  eLp,
  jOa,
  $Oa,
  tLp,
  nLp,
  HOa,
  WOa,
  KCn,
  iLp,
  GOa,
  qOa,
  oGS,
  YCn = L({
    "index.js"() {
      E(), Dy(), XNp = Object.defineProperty, QNp = (t, e) => {
        for (var n in e) XNp(t, n, {
          get: e[n],
          enumerable: !0
        });
      }, ZNp = "listItem", DOa = "textStyle", NOa = /^\s*([-+*])\s$/, uzr = B6.create({
        name: "bulletList",
        addOptions() {
          return {
            itemTypeName: "listItem",
            HTMLAttributes: {},
            keepMarks: !1,
            keepAttributes: !1
          };
        },
        group: "block list",
        content() {
          return `${this.options.itemTypeName}+`;
        },
        parseHTML() {
          return [{
            tag: "ul"
          }];
        },
        renderHTML({
          HTMLAttributes: t
        }) {
          return ["ul", UT(this.options.HTMLAttributes, t), 0];
        },
        markdownTokenName: "list",
        parseMarkdown: (t, e) => t.type !== "list" || t.ordered ? [] : {
          type: "bulletList",
          content: t.items ? e.parseChildren(t.items) : []
        },
        renderMarkdown: (t, e) => t.content ? e.renderChildren(t.content, `
`) : "",
        markdownOptions: {
          indentsContent: !0
        },
        addCommands() {
          return {
            toggleBulletList: () => ({
              commands: t,
              chain: e
            }) => this.options.keepAttributes ? e().toggleList(this.name, this.options.itemTypeName, this.options.keepMarks).updateAttributes(ZNp, this.editor.getAttributes(DOa)).run() : t.toggleList(this.name, this.options.itemTypeName, this.options.keepMarks)
          };
        },
        addKeyboardShortcuts() {
          return {
            "Mod-Shift-8": () => this.editor.commands.toggleBulletList()
          };
        },
        addInputRules() {
          let t = n1n({
            find: NOa,
            type: this.type
          });
          return (this.options.keepMarks || this.options.keepAttributes) && (t = n1n({
            find: NOa,
            type: this.type,
            keepMarks: this.options.keepMarks,
            keepAttributes: this.options.keepAttributes,
            getAttributes: () => this.editor.getAttributes(DOa),
            editor: this.editor
          })), [t];
        }
      }), R1i = B6.create({
        name: "listItem",
        addOptions() {
          return {
            HTMLAttributes: {},
            bulletListTypeName: "bulletList",
            orderedListTypeName: "orderedList"
          };
        },
        content: "paragraph block*",
        defining: !0,
        parseHTML() {
          return [{
            tag: "li"
          }];
        },
        renderHTML({
          HTMLAttributes: t
        }) {
          return ["li", UT(this.options.HTMLAttributes, t), 0];
        },
        markdownTokenName: "list_item",
        parseMarkdown: (t, e) => {
          if (t.type !== "list_item") return [];
          let n = [];
          if (t.tokens && t.tokens.length > 0) if (t.tokens.some(r => r.type === "paragraph")) n = e.parseChildren(t.tokens);else {
            const r = t.tokens[0];
            if (r && r.type === "text" && r.tokens && r.tokens.length > 0) {
              if (n = [{
                type: "paragraph",
                content: e.parseInline(r.tokens)
              }], t.tokens.length > 1) {
                const o = t.tokens.slice(1),
                  a = e.parseChildren(o);
                n.push(...a);
              }
            } else n = e.parseChildren(t.tokens);
          }
          return n.length === 0 && (n = [{
            type: "paragraph",
            content: []
          }]), {
            type: "listItem",
            content: n
          };
        },
        renderMarkdown: (t, e, n) => Poa(t, e, i => i.parentType === "bulletList" ? "- " : i.parentType === "orderedList" ? `${i.index + 1}. ` : "- ", n),
        addKeyboardShortcuts() {
          return {
            Enter: () => this.editor.commands.splitListItem(this.name),
            Tab: () => this.editor.commands.sinkListItem(this.name),
            "Shift-Tab": () => this.editor.commands.liftListItem(this.name)
          };
        }
      }), JNp = {}, QNp(JNp, {
        findListItemPos: () => VCn,
        getNextListDepth: () => dzr,
        handleBackspace: () => hzr,
        handleDelete: () => pzr,
        hasListBefore: () => LOa,
        hasListItemAfter: () => eLp,
        hasListItemBefore: () => OOa,
        listItemHasSubList: () => FOa,
        nextListIsDeeper: () => BOa,
        nextListIsHigher: () => UOa
      }), VCn = (t, e) => {
        const {
            $from: n
          } = e.selection,
          i = Oz(t, e.schema);
        let r = null,
          s = n.depth,
          o = n.pos,
          a = null;
        for (; s > 0 && a === null;) r = n.node(s), r.type === i ? a = s : (s -= 1, o -= 1);
        return a === null ? null : {
          $pos: e.doc.resolve(o),
          depth: a
        };
      }, dzr = (t, e) => {
        const n = VCn(t, e);
        if (!n) return !1;
        const [, i] = jSh(e, t, n.$pos.pos + 4);
        return i;
      }, LOa = (t, e, n) => {
        const {
            $anchor: i
          } = t.selection,
          r = Math.max(0, i.pos - 2),
          s = t.doc.resolve(r).node();
        return !(!s || !n.includes(s.type.name));
      }, OOa = (t, e) => {
        var n;
        const {
            $anchor: i
          } = e.selection,
          r = e.doc.resolve(i.pos - 2);
        return !(r.index() === 0 || ((n = r.nodeBefore) == null ? void 0 : n.type.name) !== t);
      }, FOa = (t, e, n) => {
        if (!n) return !1;
        const i = Oz(t, e.schema);
        let r = !1;
        return n.descendants(s => {
          s.type === i && (r = !0);
        }), r;
      }, hzr = (t, e, n) => {
        if (t.commands.undoInputRule()) return !0;
        if (t.state.selection.from !== t.state.selection.to) return !1;
        if (!MSt(t.state, e) && LOa(t.state, e, n)) {
          const {
              $anchor: a
            } = t.state.selection,
            l = t.state.doc.resolve(a.before() - 1),
            c = [];
          l.node().descendants((h, p) => {
            h.type.name === e && c.push({
              node: h,
              pos: p
            });
          });
          const u = c.at(-1);
          if (!u) return !1;
          const d = t.state.doc.resolve(l.start() + u.pos + 1);
          return t.chain().cut({
            from: a.start() - 1,
            to: a.end() + 1
          }, d.end()).joinForward().run();
        }
        if (!MSt(t.state, e) || !WSh(t.state)) return !1;
        const i = VCn(e, t.state);
        if (!i) return !1;
        const s = t.state.doc.resolve(i.$pos.pos - 2).node(i.depth),
          o = FOa(e, t.state, s);
        return OOa(e, t.state) && !o ? t.commands.joinItemBackward() : t.chain().liftListItem(e).run();
      }, BOa = (t, e) => {
        const n = dzr(t, e),
          i = VCn(t, e);
        return !i || !n ? !1 : n > i.depth;
      }, UOa = (t, e) => {
        const n = dzr(t, e),
          i = VCn(t, e);
        return !i || !n ? !1 : n < i.depth;
      }, pzr = (t, e) => {
        if (!MSt(t.state, e) || !HSh(t.state, e)) return !1;
        const {
            selection: n
          } = t.state,
          {
            $from: i,
            $to: r
          } = n;
        return !n.empty && i.sameParent(r) ? !1 : BOa(e, t.state) ? t.chain().focus(t.state.selection.from + 4).lift(e).joinBackward().run() : UOa(e, t.state) ? t.chain().joinForward().joinBackward().run() : t.commands.joinItemForward();
      }, eLp = (t, e) => {
        var n;
        const {
            $anchor: i
          } = e.selection,
          r = e.doc.resolve(i.pos - i.parentOffset - 2);
        return !(r.index() === r.parent.childCount - 1 || ((n = r.nodeAfter) == null ? void 0 : n.type.name) !== t);
      }, jOa = P0.create({
        name: "listKeymap",
        addOptions() {
          return {
            listTypes: [{
              itemName: "listItem",
              wrapperNames: ["bulletList", "orderedList"]
            }, {
              itemName: "taskItem",
              wrapperNames: ["taskList"]
            }]
          };
        },
        addKeyboardShortcuts() {
          return {
            Delete: ({
              editor: t
            }) => {
              let e = !1;
              return this.options.listTypes.forEach(({
                itemName: n
              }) => {
                t.state.schema.nodes[n] !== void 0 && pzr(t, n) && (e = !0);
              }), e;
            },
            "Mod-Delete": ({
              editor: t
            }) => {
              let e = !1;
              return this.options.listTypes.forEach(({
                itemName: n
              }) => {
                t.state.schema.nodes[n] !== void 0 && pzr(t, n) && (e = !0);
              }), e;
            },
            Backspace: ({
              editor: t
            }) => {
              let e = !1;
              return this.options.listTypes.forEach(({
                itemName: n,
                wrapperNames: i
              }) => {
                t.state.schema.nodes[n] !== void 0 && hzr(t, n, i) && (e = !0);
              }), e;
            },
            "Mod-Backspace": ({
              editor: t
            }) => {
              let e = !1;
              return this.options.listTypes.forEach(({
                itemName: n,
                wrapperNames: i
              }) => {
                t.state.schema.nodes[n] !== void 0 && hzr(t, n, i) && (e = !0);
              }), e;
            }
          };
        }
      }), $Oa = /^(\s*)(\d+)\.\s+(.*)$/, tLp = /^\s/, nLp = "listItem", HOa = "textStyle", WOa = /^(\d+)\.\s$/, KCn = B6.create({
        name: "orderedList",
        addOptions() {
          return {
            itemTypeName: "listItem",
            HTMLAttributes: {},
            keepMarks: !1,
            keepAttributes: !1
          };
        },
        group: "block list",
        content() {
          return `${this.options.itemTypeName}+`;
        },
        addAttributes() {
          return {
            start: {
              default: 1,
              parseHTML: t => t.hasAttribute("start") ? parseInt(t.getAttribute("start") || "", 10) : 1
            },
            type: {
              default: null,
              parseHTML: t => t.getAttribute("type")
            }
          };
        },
        parseHTML() {
          return [{
            tag: "ol"
          }];
        },
        renderHTML({
          HTMLAttributes: t
        }) {
          const {
            start: e,
            ...n
          } = t;
          return e === 1 ? ["ol", UT(this.options.HTMLAttributes, n), 0] : ["ol", UT(this.options.HTMLAttributes, t), 0];
        },
        markdownTokenName: "list",
        parseMarkdown: (t, e) => {
          if (t.type !== "list" || !t.ordered) return [];
          const n = t.start || 1,
            i = t.items ? sGS(t.items, e) : [];
          return n !== 1 ? {
            type: "orderedList",
            attrs: {
              start: n
            },
            content: i
          } : {
            type: "orderedList",
            content: i
          };
        },
        renderMarkdown: (t, e) => t.content ? e.renderChildren(t.content, `
`) : "",
        markdownTokenizer: {
          name: "orderedList",
          level: "block",
          start: t => {
            const e = t.match(/^(\s*)(\d+)\.\s+/),
              n = e?.index;
            return n !== void 0 ? n : -1;
          },
          tokenize: (t, e, n) => {
            var i;
            const r = t.split(`
`),
              [s, o] = rGS(r);
            if (s.length === 0) return;
            const a = YNp(s, 0, n);
            return a.length === 0 ? void 0 : {
              type: "list",
              ordered: !0,
              start: ((i = s[0]) == null ? void 0 : i.number) || 1,
              items: a,
              raw: r.slice(0, o).join(`
`)
            };
          }
        },
        markdownOptions: {
          indentsContent: !0
        },
        addCommands() {
          return {
            toggleOrderedList: () => ({
              commands: t,
              chain: e
            }) => this.options.keepAttributes ? e().toggleList(this.name, this.options.itemTypeName, this.options.keepMarks).updateAttributes(nLp, this.editor.getAttributes(HOa)).run() : t.toggleList(this.name, this.options.itemTypeName, this.options.keepMarks)
          };
        },
        addKeyboardShortcuts() {
          return {
            "Mod-Shift-7": () => this.editor.commands.toggleOrderedList()
          };
        },
        addInputRules() {
          let t = n1n({
            find: WOa,
            type: this.type,
            getAttributes: e => ({
              start: +e[1]
            }),
            joinPredicate: (e, n) => n.childCount + n.attrs.start === +e[1]
          });
          return (this.options.keepMarks || this.options.keepAttributes) && (t = n1n({
            find: WOa,
            type: this.type,
            keepMarks: this.options.keepMarks,
            keepAttributes: this.options.keepAttributes,
            getAttributes: e => ({
              start: +e[1],
              ...this.editor.getAttributes(HOa)
            }),
            joinPredicate: (e, n) => n.childCount + n.attrs.start === +e[1],
            editor: this.editor
          })), [t];
        }
      }), iLp = /^\s*(\[([( |x])?\])\s$/, GOa = B6.create({
        name: "taskItem",
        addOptions() {
          return {
            nested: !1,
            HTMLAttributes: {},
            taskListTypeName: "taskList",
            a11y: void 0
          };
        },
        content() {
          return this.options.nested ? "paragraph block*" : "paragraph+";
        },
        defining: !0,
        addAttributes() {
          return {
            checked: {
              default: !1,
              keepOnSplit: !1,
              parseHTML: t => {
                const e = t.getAttribute("data-checked");
                return e === "" || e === "true";
              },
              renderHTML: t => ({
                "data-checked": t.checked
              })
            }
          };
        },
        parseHTML() {
          return [{
            tag: `li[data-type="${this.name}"]`,
            priority: 51
          }];
        },
        renderHTML({
          node: t,
          HTMLAttributes: e
        }) {
          return ["li", UT(this.options.HTMLAttributes, e, {
            "data-type": this.name
          }), ["label", ["input", {
            type: "checkbox",
            checked: t.attrs.checked ? "checked" : null
          }], ["span"]], ["div", 0]];
        },
        parseMarkdown: (t, e) => {
          const n = [];
          if (t.tokens && t.tokens.length > 0 ? n.push(e.createNode("paragraph", {}, e.parseInline(t.tokens))) : t.text ? n.push(e.createNode("paragraph", {}, [e.createNode("text", {
            text: t.text
          })])) : n.push(e.createNode("paragraph", {}, [])), t.nestedTokens && t.nestedTokens.length > 0) {
            const i = e.parseChildren(t.nestedTokens);
            n.push(...i);
          }
          return e.createNode("taskItem", {
            checked: t.checked || !1
          }, n);
        },
        renderMarkdown: (t, e) => {
          var n;
          const r = `- [${(n = t.attrs) != null && n.checked ? "x" : " "}] `;
          return Poa(t, e, r);
        },
        addKeyboardShortcuts() {
          const t = {
            Enter: () => this.editor.commands.splitListItem(this.name),
            "Shift-Tab": () => this.editor.commands.liftListItem(this.name)
          };
          return this.options.nested ? {
            ...t,
            Tab: () => this.editor.commands.sinkListItem(this.name)
          } : t;
        },
        addNodeView() {
          return ({
            node: t,
            HTMLAttributes: e,
            getPos: n,
            editor: i
          }) => {
            const r = document.createElement("li"),
              s = document.createElement("label"),
              o = document.createElement("span"),
              a = document.createElement("input"),
              l = document.createElement("div"),
              c = u => {
                var d, h;
                a.ariaLabel = ((h = (d = this.options.a11y) == null ? void 0 : d.checkboxLabel) == null ? void 0 : h.call(d, u, a.checked)) || `Task item checkbox for ${u.textContent || "empty task item"}`;
              };
            return c(t), s.contentEditable = "false", a.type = "checkbox", a.addEventListener("mousedown", u => u.preventDefault()), a.addEventListener("change", u => {
              if (!i.isEditable && !this.options.onReadOnlyChecked) {
                a.checked = !a.checked;
                return;
              }
              const {
                checked: d
              } = u.target;
              i.isEditable && typeof n == "function" && i.chain().focus(void 0, {
                scrollIntoView: !1
              }).command(({
                tr: h
              }) => {
                const p = n();
                if (typeof p != "number") return !1;
                const f = h.doc.nodeAt(p);
                return h.setNodeMarkup(p, void 0, {
                  ...f?.attrs,
                  checked: d
                }), !0;
              }).run(), !i.isEditable && this.options.onReadOnlyChecked && (this.options.onReadOnlyChecked(t, d) || (a.checked = !a.checked));
            }), Object.entries(this.options.HTMLAttributes).forEach(([u, d]) => {
              r.setAttribute(u, d);
            }), r.dataset.checked = t.attrs.checked, a.checked = t.attrs.checked, s.append(a, o), r.append(s, l), Object.entries(e).forEach(([u, d]) => {
              r.setAttribute(u, d);
            }), {
              dom: r,
              contentDOM: l,
              update: u => u.type !== this.type ? !1 : (r.dataset.checked = u.attrs.checked, a.checked = u.attrs.checked, c(u), !0)
            };
          };
        },
        addInputRules() {
          return [n1n({
            find: iLp,
            type: this.type,
            getAttributes: t => ({
              checked: t[t.length - 1] === "x"
            })
          })];
        }
      }), qOa = B6.create({
        name: "taskList",
        addOptions() {
          return {
            itemTypeName: "taskItem",
            HTMLAttributes: {}
          };
        },
        group: "block list",
        content() {
          return `${this.options.itemTypeName}+`;
        },
        parseHTML() {
          return [{
            tag: `ul[data-type="${this.name}"]`,
            priority: 51
          }];
        },
        renderHTML({
          HTMLAttributes: t
        }) {
          return ["ul", UT(this.options.HTMLAttributes, t, {
            "data-type": this.name
          }), 0];
        },
        parseMarkdown: (t, e) => e.createNode("taskList", {}, e.parseChildren(t.items || [])),
        renderMarkdown: (t, e) => t.content ? e.renderChildren(t.content, `
`) : "",
        markdownTokenizer: {
          name: "taskList",
          level: "block",
          start(t) {
            var e;
            const n = (e = t.match(/^\s*[-+*]\s+\[([ xX])\]\s+/)) == null ? void 0 : e.index;
            return n !== void 0 ? n : -1;
          },
          tokenize(t, e, n) {
            const i = s => {
                const o = Roa(s, {
                  itemPattern: /^(\s*)([-+*])\s+\[([ xX])\]\s+(.*)$/,
                  extractItemData: a => ({
                    indentLevel: a[1].length,
                    mainContent: a[4],
                    checked: a[3].toLowerCase() === "x"
                  }),
                  createToken: (a, l) => ({
                    type: "taskItem",
                    raw: "",
                    mainContent: a.mainContent,
                    indentLevel: a.indentLevel,
                    checked: a.checked,
                    text: a.mainContent,
                    tokens: n.inlineTokens(a.mainContent),
                    nestedTokens: l
                  }),
                  customNestedParser: i
                }, n);
                return o ? [{
                  type: "taskList",
                  raw: o.raw,
                  items: o.items
                }] : n.blockTokens(s);
              },
              r = Roa(t, {
                itemPattern: /^(\s*)([-+*])\s+\[([ xX])\]\s+(.*)$/,
                extractItemData: s => ({
                  indentLevel: s[1].length,
                  mainContent: s[4],
                  checked: s[3].toLowerCase() === "x"
                }),
                createToken: (s, o) => ({
                  type: "taskItem",
                  raw: "",
                  mainContent: s.mainContent,
                  indentLevel: s.indentLevel,
                  checked: s.checked,
                  text: s.mainContent,
                  tokens: n.inlineTokens(s.mainContent),
                  nestedTokens: o
                }),
                customNestedParser: i
              }, n);
            if (r) return {
              type: "taskList",
              raw: r.raw,
              items: r.items
            };
          }
        },
        markdownOptions: {
          indentsContent: !0
        },
        addCommands() {
          return {
            toggleTaskList: () => ({
              commands: t
            }) => t.toggleList(this.name, this.options.itemTypeName)
          };
        },
        addKeyboardShortcuts() {
          return {
            "Mod-Shift-9": () => this.editor.commands.toggleTaskList()
          };
        }
      }), oGS = P0.create({
        name: "listKit",
        addExtensions() {
          const t = [];
          return this.options.bulletList !== !1 && t.push(uzr.configure(this.options.bulletList)), this.options.listItem !== !1 && t.push(R1i.configure(this.options.listItem)), this.options.listKeymap !== !1 && t.push(jOa.configure(this.options.listKeymap)), this.options.orderedList !== !1 && t.push(KCn.configure(this.options.orderedList)), this.options.taskItem !== !1 && t.push(GOa.configure(this.options.taskItem)), this.options.taskList !== !1 && t.push(qOa.configure(this.options.taskList)), t;
        }
      });
    }
  }),
  zOa,
  rLp,
  sLp = L({
    "index.js"() {
      E(), Dy(), zOa = B6.create({
        name: "paragraph",
        priority: 1e3,
        addOptions() {
          return {
            HTMLAttributes: {}
          };
        },
        group: "block",
        content: "inline*",
        parseHTML() {
          return [{
            tag: "p"
          }];
        },
        renderHTML({
          HTMLAttributes: t
        }) {
          return ["p", UT(this.options.HTMLAttributes, t), 0];
        },
        parseMarkdown: (t, e) => {
          const n = t.tokens || [];
          return n.length === 1 && n[0].type === "image" ? e.parseChildren([n[0]]) : e.createNode("paragraph", void 0, e.parseInline(n));
        },
        renderMarkdown: (t, e) => !t || !Array.isArray(t.content) ? "" : e.renderChildren(t.content),
        addCommands() {
          return {
            setParagraph: () => ({
              commands: t
            }) => t.setNode(this.name)
          };
        },
        addKeyboardShortcuts() {
          return {
            "Mod-Alt-0": () => this.editor.commands.setParagraph()
          };
        }
      }), rLp = zOa;
    }
  }),
  oLp,
  aLp,
  lLp,
  aGS = L({
    "index.js"() {
      E(), Dy(), oLp = /(?:^|\s)(~~(?!\s+~~)((?:[^~]+))~~(?!\s+~~))$/, aLp = /(?:^|\s)(~~(?!\s+~~)((?:[^~]+))~~(?!\s+~~))/g, lLp = Cit.create({
        name: "strike",
        addOptions() {
          return {
            HTMLAttributes: {}
          };
        },
        parseHTML() {
          return [{
            tag: "s"
          }, {
            tag: "del"
          }, {
            tag: "strike"
          }, {
            style: "text-decoration",
            consuming: !1,
            getAttrs: t => t.includes("line-through") ? {} : !1
          }];
        },
        renderHTML({
          HTMLAttributes: t
        }) {
          return ["s", UT(this.options.HTMLAttributes, t), 0];
        },
        markdownTokenName: "del",
        parseMarkdown: (t, e) => e.applyMark("strike", e.parseInline(t.tokens || [])),
        renderMarkdown: (t, e) => `~~${e.renderChildren(t)}~~`,
        addCommands() {
          return {
            setStrike: () => ({
              commands: t
            }) => t.setMark(this.name),
            toggleStrike: () => ({
              commands: t
            }) => t.toggleMark(this.name),
            unsetStrike: () => ({
              commands: t
            }) => t.unsetMark(this.name)
          };
        },
        addKeyboardShortcuts() {
          return {
            "Mod-Shift-s": () => this.editor.commands.toggleStrike()
          };
        },
        addInputRules() {
          return [AUt({
            find: oLp,
            type: this.type
          })];
        },
        addPasteRules() {
          return [DSt({
            find: aLp,
            type: this.type
          })];
        }
      });
    }
  }),
  cLp,
  lGS = L({
    "index.js"() {
      E(), Dy(), cLp = B6.create({
        name: "text",
        group: "inline",
        parseMarkdown: t => ({
          type: "text",
          text: t.text || ""
        }),
        renderMarkdown: t => t.text || ""
      });
    }
  }),
  uLp,
  cGS = L({
    "index.js"() {
      E(), Dy(), uLp = Cit.create({
        name: "underline",
        addOptions() {
          return {
            HTMLAttributes: {}
          };
        },
        parseHTML() {
          return [{
            tag: "u"
          }, {
            style: "text-decoration",
            consuming: !1,
            getAttrs: t => t.includes("underline") ? {} : !1
          }];
        },
        renderHTML({
          HTMLAttributes: t
        }) {
          return ["u", UT(this.options.HTMLAttributes, t), 0];
        },
        parseMarkdown(t, e) {
          return e.applyMark(this.name || "underline", e.parseInline(t.tokens || []));
        },
        renderMarkdown(t, e) {
          return `++${e.renderChildren(t)}++`;
        },
        markdownTokenizer: {
          name: "underline",
          level: "inline",
          start(t) {
            return t.indexOf("++");
          },
          tokenize(t, e, n) {
            const r = /^(\+\+)([\s\S]+?)(\+\+)/.exec(t);
            if (!r) return;
            const s = r[2].trim();
            return {
              type: "underline",
              raw: r[0],
              text: s,
              tokens: n.inlineTokens(s)
            };
          }
        },
        addCommands() {
          return {
            setUnderline: () => ({
              commands: t
            }) => t.setMark(this.name),
            toggleUnderline: () => ({
              commands: t
            }) => t.toggleMark(this.name),
            unsetUnderline: () => ({
              commands: t
            }) => t.unsetMark(this.name)
          };
        },
        addKeyboardShortcuts() {
          return {
            "Mod-u": () => this.editor.commands.toggleUnderline(),
            "Mod-U": () => this.editor.commands.toggleUnderline()
          };
        }
      });
    }
  }),
  dLp,
  mzr,
  VOa = L({
    "index.js"() {
      E(), Dy(), OWS(), FWS(), BWS(), UWS(), jWS(), $WS(), HWS(), WWS(), GWS(), czr(), YCn(), sLp(), aGS(), lGS(), cGS(), oNp(), dLp = P0.create({
        name: "starterKit",
        addExtensions() {
          var t, e, n, i;
          const r = [];
          return this.options.bold !== !1 && r.push(fNp.configure(this.options.bold)), this.options.blockquote !== !1 && r.push(uNp.configure(this.options.blockquote)), this.options.bulletList !== !1 && r.push(uzr.configure(this.options.bulletList)), this.options.code !== !1 && r.push(_Np.configure(this.options.code)), this.options.codeBlock !== !1 && r.push(SNp.configure(this.options.codeBlock)), this.options.document !== !1 && r.push(kNp.configure(this.options.document)), this.options.dropcursor !== !1 && r.push(tNp.configure(this.options.dropcursor)), this.options.gapcursor !== !1 && r.push(nNp.configure(this.options.gapcursor)), this.options.hardBreak !== !1 && r.push(wNp.configure(this.options.hardBreak)), this.options.heading !== !1 && r.push(CNp.configure(this.options.heading)), this.options.undoRedo !== !1 && r.push(sNp.configure(this.options.undoRedo)), this.options.horizontalRule !== !1 && r.push(TNp.configure(this.options.horizontalRule)), this.options.italic !== !1 && r.push(RNp.configure(this.options.italic)), this.options.listItem !== !1 && r.push(R1i.configure(this.options.listItem)), this.options.listKeymap !== !1 && r.push(jOa.configure((t = this.options) == null ? void 0 : t.listKeymap)), this.options.link !== !1 && r.push(MOa.configure((e = this.options) == null ? void 0 : e.link)), this.options.orderedList !== !1 && r.push(KCn.configure(this.options.orderedList)), this.options.paragraph !== !1 && r.push(zOa.configure(this.options.paragraph)), this.options.strike !== !1 && r.push(lLp.configure(this.options.strike)), this.options.text !== !1 && r.push(cLp.configure(this.options.text)), this.options.underline !== !1 && r.push(uLp.configure((n = this.options) == null ? void 0 : n.underline)), this.options.trailingNode !== !1 && r.push(rNp.configure((i = this.options) == null ? void 0 : i.trailingNode)), r;
        }
      }), mzr = dLp;
    }
  }),
  hLp,
  uGS = L({
    "prompt-link.stylex.js"() {
      "use strict";

      E(), hLp = {
        editorLinks: {
          kAgekp: "ui-12eu45j",
          kDYUIR: "ui-11gsd7i",
          kcbr8W: "ui-1c1id9",
          kpRW5u: "ui-18v21cf",
          ku44Au: "ui-186mtjb",
          kmhRol: "ui-1f6wt0i",
          kNwrxu: "ui-1i6gh3w",
          kpi4Jo: "ui-1igiai2",
          kpRqDK: "ui-lehfbl",
          k7LOtC: "ui-un6242",
          kLtTRK: "ui-shriby",
          kQvEAz: "ui-16gsxsm",
          kwnTn8: "ui-yg8d7j",
          k9l3Of: "ui-q1eshi",
          k7E1S2: "ui-15nvkio",
          k1lgGI: "ui-1e9rhse",
          kFnO6l: "ui-c6uu5c",
          kkQHBa: "ui-1dds0ug",
          kf6qP4: "ui-v5eu9k",
          kyFpce: "ui-1tno7k0",
          kSRW7O: "ui-sg5fq0",
          kEDR4U: "ui-15pioch",
          kHHB99: "ui-axuog",
          kL3Q8k: "ui-1oo2veb",
          koUg0y: "ui-1yq9ilu",
          k1XI8E: "ui-1jir2og",
          $$css: !0
        }
      };
    }
  });
function dGS(t) {
  let e = 0;
  return t.descendants((n, i) => e !== 0 ? !1 : n.isTextblock ? (e = i + 1, !1) : !0), e;
}
function hGS() {
  return P0.create({
    name: "promptInputLeadingContent",
    addProseMirrorPlugins() {
      return [new J1({
        key: Rwt,
        state: {
          init: () => null,
          apply(t, e) {
            const n = t.getMeta(Rwt);
            return n === void 0 ? e : n;
          }
        },
        props: {
          decorations(t) {
            const e = Rwt.getState(t);
            return e ? mM.create(t.doc, [kA.widget(dGS(t.doc), e, {
              side: -1,
              key: "prompt-input-leading-content",
              ignoreSelection: !0,
              stopEvent: () => !0
            })]) : null;
          }
        }
      })];
    }
  });
}
function pLp(t, e) {
  t.isDestroyed || Rwt.getState(t.state) === e || t.view.dispatch(t.state.tr.setMeta(Rwt, e).setMeta("addToHistory", !1));
}
var Rwt,
  pGS = L({
    "LeadingContentExtension.js"() {
      "use strict";

      E(), Dy(), wE(), She(), R0(), pne(), Rwt = new lk("promptInputLeadingContent");
    }
  });
function mGS(t) {
  let e = !1;
  return t.descendants(n => {
    if (e || n.type.name === Ghe) return !1;
    if (n.isText && (n.text ?? "").trim().length > 0) return e = !0, !1;
  }), e;
}
function fGS(t) {
  if (t) switch (t.kind) {
    case "single-line-truncated":
      return "white-space: nowrap";
    default:
      return t.kind;
  }
}
function gGS(t) {
  let e = null;
  return t.descendants((n, i) => n.isTextblock ? (NHS(n) && (e = {
    pos: i,
    node: n
  }), !1) : !0), e;
}
function mLp(t) {
  return mGS(t) ? null : gGS(t);
}
function vGS(t) {
  return P0.create({
    name: "mentionOnlyPlaceholder",
    addProseMirrorPlugins() {
      return [new J1({
        key: new lk("mentionOnlyPlaceholder"),
        props: {
          decorations: e => {
            const n = t.getPlaceholder();
            if (!n) return null;
            const i = mLp(e.doc);
            if (!i) return null;
            const r = fGS(t.getMentionChipPresentation());
            return mM.create(e.doc, [kA.node(i.pos, i.pos + i.node.nodeSize, {
              class: fLp,
              "data-placeholder": n,
              ...(r ? {
                style: r
              } : {})
            })]);
          }
        }
      })];
    }
  });
}
var fLp,
  _GS = L({
    "MentionOnlyPlaceholderExtension.js"() {
      "use strict";

      E(), Dy(), wE(), She(), Dst(), ist(), R0(), pne(), fLp = "is-editor-mention-only";
    }
  });
function gLp(t, e) {
  return e?.anchorNode != null && e.focusNode != null && t.dom.contains(e.anchorNode) && t.dom.contains(e.focusNode);
}
function bGS(t, e, n) {
  const i = t.root.getSelection();
  if (!gLp(t, i)) return !1;
  if (i.modify(e, n, "lineboundary"), !gLp(t, i)) return !0;
  const r = n === "backward" ? -1 : 1,
    {
      doc: s,
      selection: o
    } = t.state,
    a = r_.between(s.resolve(t.posAtDOM(i.anchorNode, i.anchorOffset, r)), s.resolve(t.posAtDOM(i.focusNode, i.focusOffset, r)), r);
  return a.eq(o) || t.dispatch(t.state.tr.setSelection(a).scrollIntoView()), !0;
}
var yGS = L({
  "promptInputLineBoundary.js"() {
    "use strict";

    E(), wE(), R0();
  }
});
function vLp(t) {
  const {
    empty: e,
    from: n
  } = t.selection;
  return e && n <= 1;
}
function SGS(t) {
  return t.key === "Escape" && !t.isComposing && !t.ctrlKey && !t.metaKey && !t.altKey && !t.shiftKey;
}