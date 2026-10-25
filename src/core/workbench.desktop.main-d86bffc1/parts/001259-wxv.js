function wxv(e) {
  const t = [];
  let n = 0,
    i = 0;
  for (; n < e.length;) {
    const r = e[n],
      s = r.match(cUs);
    if (!s) break;
    const [, o, a, c] = s,
      l = o.length;
    let u = c,
      h = n + 1;
    const p = [r];
    for (; h < e.length;) {
      const g = e[h];
      if (g.match(cUs)) break;
      if (g.trim() === "") p.push(g), u += `
`, h += 1;else if (g.match(Ewu)) p.push(g), u += `
${g.slice(l + 2)}`, h += 1;else break;
    }
    t.push({
      indent: l,
      number: parseInt(a, 10),
      content: u.trim(),
      raw: p.join(`
`)
    }), i = h, n = h;
  }
  return [t, i];
}
function ywu(e, t, n) {
  var i;
  const r = [];
  let s = 0;
  for (; s < e.length;) {
    const o = e[s];
    if (o.indent === t) {
      const a = o.content.split(`
`),
        c = ((i = a[0]) == null ? void 0 : i.trim()) || "",
        l = [];
      c && l.push({
        type: "paragraph",
        raw: c,
        tokens: n.inlineTokens(c)
      });
      const u = a.slice(1).join(`
`).trim();
      if (u) {
        const g = n.blockTokens(u);
        l.push(...g);
      }
      let h = s + 1;
      const p = [];
      for (; h < e.length && e[h].indent > t;) p.push(e[h]), h += 1;
      if (p.length > 0) {
        const g = Math.min(...p.map(v => v.indent)),
          f = ywu(p, g, n);
        l.push({
          type: "list",
          ordered: !0,
          start: p[0].number,
          items: f,
          raw: p.map(v => v.raw).join(`
`)
        });
      }
      r.push({
        type: "list_item",
        raw: o.raw,
        tokens: l
      }), s = h;
    } else s += 1;
  }
  return r;
}
function Cxv(e, t) {
  return e.map(n => {
    if (n.type !== "list_item") return t.parseChildren([n])[0];
    const i = [];
    return n.tokens && n.tokens.length > 0 && n.tokens.forEach(r => {
      if (r.type === "paragraph" || r.type === "list" || r.type === "blockquote" || r.type === "code") i.push(...t.parseChildren([r]));else if (r.type === "text" && r.tokens) {
        const s = t.parseChildren([r]);
        i.push({
          type: "paragraph",
          content: s
        });
      } else {
        const s = t.parseChildren([r]);
        s.length > 0 && i.push(...s);
      }
    }), {
      type: "listItem",
      content: i
    };
  });
}
var Swu,
  kwu,
  wwu,
  eUs,
  tUs,
  c4i,
  fMn,
  Cwu,
  N$t,
  l4i,
  nUs,
  iUs,
  rUs,
  u4i,
  sUs,
  oUs,
  d4i,
  Twu,
  aUs,
  cUs,
  Ewu,
  Iwu,
  lUs,
  uUs,
  O$t,
  xwu,
  dUs,
  hUs,
  Txv,
  F$t = W({
    "index.js"() {
      I(), D_(), Swu = Object.defineProperty, kwu = (e, t) => {
        for (var n in t) Swu(e, n, {
          get: t[n],
          enumerable: !0
        });
      }, wwu = "listItem", eUs = "textStyle", tUs = /^\s*([-+*])\s$/, c4i = k2.create({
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
          HTMLAttributes: e
        }) {
          return ["ul", t0(this.options.HTMLAttributes, e), 0];
        },
        markdownTokenName: "list",
        parseMarkdown: (e, t) => e.type !== "list" || e.ordered ? [] : {
          type: "bulletList",
          content: e.items ? t.parseChildren(e.items) : []
        },
        renderMarkdown: (e, t) => e.content ? t.renderChildren(e.content, `
`) : "",
        markdownOptions: {
          indentsContent: !0
        },
        addCommands() {
          return {
            toggleBulletList: () => ({
              commands: e,
              chain: t
            }) => this.options.keepAttributes ? t().toggleList(this.name, this.options.itemTypeName, this.options.keepMarks).updateAttributes(wwu, this.editor.getAttributes(eUs)).run() : e.toggleList(this.name, this.options.itemTypeName, this.options.keepMarks)
          };
        },
        addKeyboardShortcuts() {
          return {
            "Mod-Shift-8": () => this.editor.commands.toggleBulletList()
          };
        },
        addInputRules() {
          let e = q6t({
            find: tUs,
            type: this.type
          });
          return (this.options.keepMarks || this.options.keepAttributes) && (e = q6t({
            find: tUs,
            type: this.type,
            keepMarks: this.options.keepMarks,
            keepAttributes: this.options.keepAttributes,
            getAttributes: () => this.editor.getAttributes(eUs),
            editor: this.editor
          })), [e];
        }
      }), fMn = k2.create({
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
          HTMLAttributes: e
        }) {
          return ["li", t0(this.options.HTMLAttributes, e), 0];
        },
        markdownTokenName: "list_item",
        parseMarkdown: (e, t) => {
          if (e.type !== "list_item") return [];
          let n = [];
          if (e.tokens && e.tokens.length > 0) if (e.tokens.some(r => r.type === "paragraph")) n = t.parseChildren(e.tokens);else {
            const r = e.tokens[0];
            if (r && r.type === "text" && r.tokens && r.tokens.length > 0) {
              if (n = [{
                type: "paragraph",
                content: t.parseInline(r.tokens)
              }], e.tokens.length > 1) {
                const o = e.tokens.slice(1),
                  a = t.parseChildren(o);
                n.push(...a);
              }
            } else n = t.parseChildren(e.tokens);
          }
          return n.length === 0 && (n = [{
            type: "paragraph",
            content: []
          }]), {
            type: "listItem",
            content: n
          };
        },
        renderMarkdown: (e, t, n) => Sbs(e, t, i => i.parentType === "bulletList" ? "- " : i.parentType === "orderedList" ? `${i.index + 1}. ` : "- ", n),
        addKeyboardShortcuts() {
          return {
            Enter: () => this.editor.commands.splitListItem(this.name),
            Tab: () => this.editor.commands.sinkListItem(this.name),
            "Shift-Tab": () => this.editor.commands.liftListItem(this.name)
          };
        }
      }), Cwu = {}, kwu(Cwu, {
        findListItemPos: () => N$t,
        getNextListDepth: () => l4i,
        handleBackspace: () => u4i,
        handleDelete: () => d4i,
        hasListBefore: () => nUs,
        hasListItemAfter: () => Twu,
        hasListItemBefore: () => iUs,
        listItemHasSubList: () => rUs,
        nextListIsDeeper: () => sUs,
        nextListIsHigher: () => oUs
      }), N$t = (e, t) => {
        const {
            $from: n
          } = t.selection,
          i = e8(e, t.schema);
        let r = null,
          s = n.depth,
          o = n.pos,
          a = null;
        for (; s > 0 && a === null;) r = n.node(s), r.type === i ? a = s : (s -= 1, o -= 1);
        return a === null ? null : {
          $pos: t.doc.resolve(o),
          depth: a
        };
      }, l4i = (e, t) => {
        const n = N$t(e, t);
        if (!n) return !1;
        const [, i] = c_l(t, e, n.$pos.pos + 4);
        return i;
      }, nUs = (e, t, n) => {
        const {
            $anchor: i
          } = e.selection,
          r = Math.max(0, i.pos - 2),
          s = e.doc.resolve(r).node();
        return !(!s || !n.includes(s.type.name));
      }, iUs = (e, t) => {
        var n;
        const {
            $anchor: i
          } = t.selection,
          r = t.doc.resolve(i.pos - 2);
        return !(r.index() === 0 || ((n = r.nodeBefore) == null ? void 0 : n.type.name) !== e);
      }, rUs = (e, t, n) => {
        if (!n) return !1;
        const i = e8(e, t.schema);
        let r = !1;
        return n.descendants(s => {
          s.type === i && (r = !0);
        }), r;
      }, u4i = (e, t, n) => {
        if (e.commands.undoInputRule()) return !0;
        if (e.state.selection.from !== e.state.selection.to) return !1;
        if (!mZe(e.state, t) && nUs(e.state, t, n)) {
          const {
              $anchor: a
            } = e.state.selection,
            c = e.state.doc.resolve(a.before() - 1),
            l = [];
          c.node().descendants((p, g) => {
            p.type.name === t && l.push({
              node: p,
              pos: g
            });
          });
          const u = l.at(-1);
          if (!u) return !1;
          const h = e.state.doc.resolve(c.start() + u.pos + 1);
          return e.chain().cut({
            from: a.start() - 1,
            to: a.end() + 1
          }, h.end()).joinForward().run();
        }
        if (!mZe(e.state, t) || !d_l(e.state)) return !1;
        const i = N$t(t, e.state);
        if (!i) return !1;
        const s = e.state.doc.resolve(i.$pos.pos - 2).node(i.depth),
          o = rUs(t, e.state, s);
        return iUs(t, e.state) && !o ? e.commands.joinItemBackward() : e.chain().liftListItem(t).run();
      }, sUs = (e, t) => {
        const n = l4i(e, t),
          i = N$t(e, t);
        return !i || !n ? !1 : n > i.depth;
      }, oUs = (e, t) => {
        const n = l4i(e, t),
          i = N$t(e, t);
        return !i || !n ? !1 : n < i.depth;
      }, d4i = (e, t) => {
        if (!mZe(e.state, t) || !u_l(e.state, t)) return !1;
        const {
            selection: n
          } = e.state,
          {
            $from: i,
            $to: r
          } = n;
        return !n.empty && i.sameParent(r) ? !1 : sUs(t, e.state) ? e.chain().focus(e.state.selection.from + 4).lift(t).joinBackward().run() : oUs(t, e.state) ? e.chain().joinForward().joinBackward().run() : e.commands.joinItemForward();
      }, Twu = (e, t) => {
        var n;
        const {
            $anchor: i
          } = t.selection,
          r = t.doc.resolve(i.pos - i.parentOffset - 2);
        return !(r.index() === r.parent.childCount - 1 || ((n = r.nodeAfter) == null ? void 0 : n.type.name) !== e);
      }, aUs = SS.create({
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
              editor: e
            }) => {
              let t = !1;
              return this.options.listTypes.forEach(({
                itemName: n
              }) => {
                e.state.schema.nodes[n] !== void 0 && d4i(e, n) && (t = !0);
              }), t;
            },
            "Mod-Delete": ({
              editor: e
            }) => {
              let t = !1;
              return this.options.listTypes.forEach(({
                itemName: n
              }) => {
                e.state.schema.nodes[n] !== void 0 && d4i(e, n) && (t = !0);
              }), t;
            },
            Backspace: ({
              editor: e
            }) => {
              let t = !1;
              return this.options.listTypes.forEach(({
                itemName: n,
                wrapperNames: i
              }) => {
                e.state.schema.nodes[n] !== void 0 && u4i(e, n, i) && (t = !0);
              }), t;
            },
            "Mod-Backspace": ({
              editor: e
            }) => {
              let t = !1;
              return this.options.listTypes.forEach(({
                itemName: n,
                wrapperNames: i
              }) => {
                e.state.schema.nodes[n] !== void 0 && u4i(e, n, i) && (t = !0);
              }), t;
            }
          };
        }
      }), cUs = /^(\s*)(\d+)\.\s+(.*)$/, Ewu = /^\s/, Iwu = "listItem", lUs = "textStyle", uUs = /^(\d+)\.\s$/, O$t = k2.create({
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
              parseHTML: e => e.hasAttribute("start") ? parseInt(e.getAttribute("start") || "", 10) : 1
            },
            type: {
              default: null,
              parseHTML: e => e.getAttribute("type")
            }
          };
        },
        parseHTML() {
          return [{
            tag: "ol"
          }];
        },
        renderHTML({
          HTMLAttributes: e
        }) {
          const {
            start: t,
            ...n
          } = e;
          return t === 1 ? ["ol", t0(this.options.HTMLAttributes, n), 0] : ["ol", t0(this.options.HTMLAttributes, e), 0];
        },
        markdownTokenName: "list",
        parseMarkdown: (e, t) => {
          if (e.type !== "list" || !e.ordered) return [];
          const n = e.start || 1,
            i = e.items ? Cxv(e.items, t) : [];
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
        renderMarkdown: (e, t) => e.content ? t.renderChildren(e.content, `
`) : "",
        markdownTokenizer: {
          name: "orderedList",
          level: "block",
          start: e => {
            const t = e.match(/^(\s*)(\d+)\.\s+/),
              n = t?.index;
            return n !== void 0 ? n : -1;
          },
          tokenize: (e, t, n) => {
            var i;
            const r = e.split(`
`),
              [s, o] = wxv(r);
            if (s.length === 0) return;
            const a = ywu(s, 0, n);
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
              commands: e,
              chain: t
            }) => this.options.keepAttributes ? t().toggleList(this.name, this.options.itemTypeName, this.options.keepMarks).updateAttributes(Iwu, this.editor.getAttributes(lUs)).run() : e.toggleList(this.name, this.options.itemTypeName, this.options.keepMarks)
          };
        },
        addKeyboardShortcuts() {
          return {
            "Mod-Shift-7": () => this.editor.commands.toggleOrderedList()
          };
        },
        addInputRules() {
          let e = q6t({
            find: uUs,
            type: this.type,
            getAttributes: t => ({
              start: +t[1]
            }),
            joinPredicate: (t, n) => n.childCount + n.attrs.start === +t[1]
          });
          return (this.options.keepMarks || this.options.keepAttributes) && (e = q6t({
            find: uUs,
            type: this.type,
            keepMarks: this.options.keepMarks,
            keepAttributes: this.options.keepAttributes,
            getAttributes: t => ({
              start: +t[1],
              ...this.editor.getAttributes(lUs)
            }),
            joinPredicate: (t, n) => n.childCount + n.attrs.start === +t[1],
            editor: this.editor
          })), [e];
        }
      }), xwu = /^\s*(\[([( |x])?\])\s$/, dUs = k2.create({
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
              parseHTML: e => {
                const t = e.getAttribute("data-checked");
                return t === "" || t === "true";
              },
              renderHTML: e => ({
                "data-checked": e.checked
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
          node: e,
          HTMLAttributes: t
        }) {
          return ["li", t0(this.options.HTMLAttributes, t, {
            "data-type": this.name
          }), ["label", ["input", {
            type: "checkbox",
            checked: e.attrs.checked ? "checked" : null
          }], ["span"]], ["div", 0]];
        },
        parseMarkdown: (e, t) => {
          const n = [];
          if (e.tokens && e.tokens.length > 0 ? n.push(t.createNode("paragraph", {}, t.parseInline(e.tokens))) : e.text ? n.push(t.createNode("paragraph", {}, [t.createNode("text", {
            text: e.text
          })])) : n.push(t.createNode("paragraph", {}, [])), e.nestedTokens && e.nestedTokens.length > 0) {
            const i = t.parseChildren(e.nestedTokens);
            n.push(...i);
          }
          return t.createNode("taskItem", {
            checked: e.checked || !1
          }, n);
        },
        renderMarkdown: (e, t) => {
          var n;
          const r = `- [${(n = e.attrs) != null && n.checked ? "x" : " "}] `;
          return Sbs(e, t, r);
        },
        addKeyboardShortcuts() {
          const e = {
            Enter: () => this.editor.commands.splitListItem(this.name),
            "Shift-Tab": () => this.editor.commands.liftListItem(this.name)
          };
          return this.options.nested ? {
            ...e,
            Tab: () => this.editor.commands.sinkListItem(this.name)
          } : e;
        },
        addNodeView() {
          return ({
            node: e,
            HTMLAttributes: t,
            getPos: n,
            editor: i
          }) => {
            const r = document.createElement("li"),
              s = document.createElement("label"),
              o = document.createElement("span"),
              a = document.createElement("input"),
              c = document.createElement("div"),
              l = u => {
                var h, p;
                a.ariaLabel = ((p = (h = this.options.a11y) == null ? void 0 : h.checkboxLabel) == null ? void 0 : p.call(h, u, a.checked)) || `Task item checkbox for ${u.textContent || "empty task item"}`;
              };
            return l(e), s.contentEditable = "false", a.type = "checkbox", a.addEventListener("mousedown", u => u.preventDefault()), a.addEventListener("change", u => {
              if (!i.isEditable && !this.options.onReadOnlyChecked) {
                a.checked = !a.checked;
                return;
              }
              const {
                checked: h
              } = u.target;
              i.isEditable && typeof n == "function" && i.chain().focus(void 0, {
                scrollIntoView: !1
              }).command(({
                tr: p
              }) => {
                const g = n();
                if (typeof g != "number") return !1;
                const f = p.doc.nodeAt(g);
                return p.setNodeMarkup(g, void 0, {
                  ...f?.attrs,
                  checked: h
                }), !0;
              }).run(), !i.isEditable && this.options.onReadOnlyChecked && (this.options.onReadOnlyChecked(e, h) || (a.checked = !a.checked));
            }), Object.entries(this.options.HTMLAttributes).forEach(([u, h]) => {
              r.setAttribute(u, h);
            }), r.dataset.checked = e.attrs.checked, a.checked = e.attrs.checked, s.append(a, o), r.append(s, c), Object.entries(t).forEach(([u, h]) => {
              r.setAttribute(u, h);
            }), {
              dom: r,
              contentDOM: c,
              update: u => u.type !== this.type ? !1 : (r.dataset.checked = u.attrs.checked, a.checked = u.attrs.checked, l(u), !0)
            };
          };
        },
        addInputRules() {
          return [q6t({
            find: xwu,
            type: this.type,
            getAttributes: e => ({
              checked: e[e.length - 1] === "x"
            })
          })];
        }
      }), hUs = k2.create({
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
          HTMLAttributes: e
        }) {
          return ["ul", t0(this.options.HTMLAttributes, e, {
            "data-type": this.name
          }), 0];
        },
        parseMarkdown: (e, t) => t.createNode("taskList", {}, t.parseChildren(e.items || [])),
        renderMarkdown: (e, t) => e.content ? t.renderChildren(e.content, `
`) : "",
        markdownTokenizer: {
          name: "taskList",
          level: "block",
          start(e) {
            var t;
            const n = (t = e.match(/^\s*[-+*]\s+\[([ xX])\]\s+/)) == null ? void 0 : t.index;
            return n !== void 0 ? n : -1;
          },
          tokenize(e, t, n) {
            const i = s => {
                const o = ybs(s, {
                  itemPattern: /^(\s*)([-+*])\s+\[([ xX])\]\s+(.*)$/,
                  extractItemData: a => ({
                    indentLevel: a[1].length,
                    mainContent: a[4],
                    checked: a[3].toLowerCase() === "x"
                  }),
                  createToken: (a, c) => ({
                    type: "taskItem",
                    raw: "",
                    mainContent: a.mainContent,
                    indentLevel: a.indentLevel,
                    checked: a.checked,
                    text: a.mainContent,
                    tokens: n.inlineTokens(a.mainContent),
                    nestedTokens: c
                  }),
                  customNestedParser: i
                }, n);
                return o ? [{
                  type: "taskList",
                  raw: o.raw,
                  items: o.items
                }] : n.blockTokens(s);
              },
              r = ybs(e, {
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
              commands: e
            }) => e.toggleList(this.name, this.options.itemTypeName)
          };
        },
        addKeyboardShortcuts() {
          return {
            "Mod-Shift-9": () => this.editor.commands.toggleTaskList()
          };
        }
      }), Txv = SS.create({
        name: "listKit",
        addExtensions() {
          const e = [];
          return this.options.bulletList !== !1 && e.push(c4i.configure(this.options.bulletList)), this.options.listItem !== !1 && e.push(fMn.configure(this.options.listItem)), this.options.listKeymap !== !1 && e.push(aUs.configure(this.options.listKeymap)), this.options.orderedList !== !1 && e.push(O$t.configure(this.options.orderedList)), this.options.taskItem !== !1 && e.push(dUs.configure(this.options.taskItem)), this.options.taskList !== !1 && e.push(hUs.configure(this.options.taskList)), e;
        }
      });
    }
  }),
  pUs,
  Awu,
  Rwu = W({
    "index.js"() {
      I(), D_(), pUs = k2.create({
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
          HTMLAttributes: e
        }) {
          return ["p", t0(this.options.HTMLAttributes, e), 0];
        },
        parseMarkdown: (e, t) => {
          const n = e.tokens || [];
          return n.length === 1 && n[0].type === "image" ? t.parseChildren([n[0]]) : t.createNode("paragraph", void 0, t.parseInline(n));
        },
        renderMarkdown: (e, t) => !e || !Array.isArray(e.content) ? "" : t.renderChildren(e.content),
        addCommands() {
          return {
            setParagraph: () => ({
              commands: e
            }) => e.setNode(this.name)
          };
        },
        addKeyboardShortcuts() {
          return {
            "Mod-Alt-0": () => this.editor.commands.setParagraph()
          };
        }
      }), Awu = pUs;
    }
  }),
  Mwu,
  Dwu,
  Pwu,
  Exv = W({
    "index.js"() {
      I(), D_(), Mwu = /(?:^|\s)(~~(?!\s+~~)((?:[^~]+))~~(?!\s+~~))$/, Dwu = /(?:^|\s)(~~(?!\s+~~)((?:[^~]+))~~(?!\s+~~))/g, Pwu = z6e.create({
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
            getAttrs: e => e.includes("line-through") ? {} : !1
          }];
        },
        renderHTML({
          HTMLAttributes: e
        }) {
          return ["s", t0(this.options.HTMLAttributes, e), 0];
        },
        markdownTokenName: "del",
        parseMarkdown: (e, t) => t.applyMark("strike", t.parseInline(e.tokens || [])),
        renderMarkdown: (e, t) => `~~${t.renderChildren(e)}~~`,
        addCommands() {
          return {
            setStrike: () => ({
              commands: e
            }) => e.setMark(this.name),
            toggleStrike: () => ({
              commands: e
            }) => e.toggleMark(this.name),
            unsetStrike: () => ({
              commands: e
            }) => e.unsetMark(this.name)
          };
        },
        addKeyboardShortcuts() {
          return {
            "Mod-Shift-s": () => this.editor.commands.toggleStrike()
          };
        },
        addInputRules() {
          return [d_t({
            find: Mwu,
            type: this.type
          })];
        },
        addPasteRules() {
          return [gZe({
            find: Dwu,
            type: this.type
          })];
        }
      });
    }
  }),
  Lwu,
  Ixv = W({
    "index.js"() {
      I(), D_(), Lwu = k2.create({
        name: "text",
        group: "inline",
        parseMarkdown: e => ({
          type: "text",
          text: e.text || ""
        }),
        renderMarkdown: e => e.text || ""
      });
    }
  }),
  Nwu,
  xxv = W({
    "index.js"() {
      I(), D_(), Nwu = z6e.create({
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
            getAttrs: e => e.includes("underline") ? {} : !1
          }];
        },
        renderHTML({
          HTMLAttributes: e
        }) {
          return ["u", t0(this.options.HTMLAttributes, e), 0];
        },
        parseMarkdown(e, t) {
          return t.applyMark(this.name || "underline", t.parseInline(e.tokens || []));
        },
        renderMarkdown(e, t) {
          return `++${t.renderChildren(e)}++`;
        },
        markdownTokenizer: {
          name: "underline",
          level: "inline",
          start(e) {
            return e.indexOf("++");
          },
          tokenize(e, t, n) {
            const r = /^(\+\+)([\s\S]+?)(\+\+)/.exec(e);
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
              commands: e
            }) => e.setMark(this.name),
            toggleUnderline: () => ({
              commands: e
            }) => e.toggleMark(this.name),
            unsetUnderline: () => ({
              commands: e
            }) => e.unsetMark(this.name)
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
  Owu,
  mUs,
  Fwu = W({
    "index.js"() {
      I(), D_(), txv(), nxv(), ixv(), rxv(), sxv(), oxv(), axv(), cxv(), lxv(), J4s(), F$t(), Rwu(), Exv(), Ixv(), xxv(), Mku(), Owu = SS.create({
        name: "starterKit",
        addExtensions() {
          var e, t, n, i;
          const r = [];
          return this.options.bold !== !1 && r.push($ku.configure(this.options.bold)), this.options.blockquote !== !1 && r.push(Nku.configure(this.options.blockquote)), this.options.bulletList !== !1 && r.push(c4i.configure(this.options.bulletList)), this.options.code !== !1 && r.push(Gku.configure(this.options.code)), this.options.codeBlock !== !1 && r.push(qku.configure(this.options.codeBlock)), this.options.document !== !1 && r.push(zku.configure(this.options.document)), this.options.dropcursor !== !1 && r.push(Eku.configure(this.options.dropcursor)), this.options.gapcursor !== !1 && r.push(Iku.configure(this.options.gapcursor)), this.options.hardBreak !== !1 && r.push(Kku.configure(this.options.hardBreak)), this.options.heading !== !1 && r.push(Yku.configure(this.options.heading)), this.options.undoRedo !== !1 && r.push(Rku.configure(this.options.undoRedo)), this.options.horizontalRule !== !1 && r.push(Xku.configure(this.options.horizontalRule)), this.options.italic !== !1 && r.push(twu.configure(this.options.italic)), this.options.listItem !== !1 && r.push(fMn.configure(this.options.listItem)), this.options.listKeymap !== !1 && r.push(aUs.configure((e = this.options) == null ? void 0 : e.listKeymap)), this.options.link !== !1 && r.push(Z4s.configure((t = this.options) == null ? void 0 : t.link)), this.options.orderedList !== !1 && r.push(O$t.configure(this.options.orderedList)), this.options.paragraph !== !1 && r.push(pUs.configure(this.options.paragraph)), this.options.strike !== !1 && r.push(Pwu.configure(this.options.strike)), this.options.text !== !1 && r.push(Lwu.configure(this.options.text)), this.options.underline !== !1 && r.push(Nwu.configure((n = this.options) == null ? void 0 : n.underline)), this.options.trailingNode !== !1 && r.push(Aku.configure((i = this.options) == null ? void 0 : i.trailingNode)), r;
        }
      }), mUs = Owu;
    }
  }),
  Bwu,
  Axv = W({
    "prompt-link.stylex.js"() {
      "use strict";

      I(), Bwu = {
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
function Rxv(e) {
  let t = 0;
  return e.descendants((n, i) => t !== 0 ? !1 : n.isTextblock ? (t = i + 1, !1) : !0), t;
}
function Mxv() {
  return SS.create({
    name: "promptInputLeadingContent",
    addProseMirrorPlugins() {
      return [new Db({
        key: KJe,
        state: {
          init: () => null,
          apply(e, t) {
            const n = e.getMeta(KJe);
            return n === void 0 ? t : n;
          }
        },
        props: {
          decorations(e) {
            const t = KJe.getState(e);
            return t ? wx.create(e.doc, [rT.widget(Rxv(e.doc), t, {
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
function Uwu(e, t) {
  e.isDestroyed || KJe.getState(e.state) === t || e.view.dispatch(e.state.tr.setMeta(KJe, t).setMeta("addToHistory", !1));
}
var KJe,
  Dxv = W({
    "LeadingContentExtension.js"() {
      "use strict";

      I(), D_(), v1(), Pee(), fk(), JV(), KJe = new Xy("promptInputLeadingContent");
    }
  });
function Pxv(e) {
  let t = !1;
  return e.descendants(n => {
    if (t || n.type.name === $_e) return !1;
    if (n.isText && (n.text ?? "").trim().length > 0) return t = !0, !1;
  }), t;
}
function Lxv(e) {
  if (e) switch (e.kind) {
    case "single-line-truncated":
      return "white-space: nowrap";
    default:
      return e.kind;
  }
}
function Nxv(e) {
  let t = null;
  return e.descendants((n, i) => n.isTextblock ? (zEv(n) && (t = {
    pos: i,
    node: n
  }), !1) : !0), t;
}
function $wu(e) {
  return Pxv(e) ? null : Nxv(e);
}
function Oxv(e) {
  return SS.create({
    name: "mentionOnlyPlaceholder",
    addProseMirrorPlugins() {
      return [new Db({
        key: new Xy("mentionOnlyPlaceholder"),
        props: {
          decorations: t => {
            const n = e.getPlaceholder();
            if (!n) return null;
            const i = $wu(t.doc);
            if (!i) return null;
            const r = Lxv(e.getMentionChipPresentation());
            return wx.create(t.doc, [rT.node(i.pos, i.pos + i.node.nodeSize, {
              class: Hwu,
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
var Hwu,
  Fxv = W({
    "MentionOnlyPlaceholderExtension.js"() {
      "use strict";

      I(), D_(), v1(), Pee(), jJe(), _Je(), fk(), JV(), Hwu = "is-editor-mention-only";
    }
  });
function Wwu(e, t) {
  return t?.anchorNode != null && t.focusNode != null && e.dom.contains(t.anchorNode) && e.dom.contains(t.focusNode);
}
function Bxv(e, t, n) {
  const i = e.root.getSelection();
  if (!Wwu(e, i)) return !1;
  if (i.modify(t, n, "lineboundary"), !Wwu(e, i)) return !0;
  const r = n === "backward" ? -1 : 1,
    {
      doc: s,
      selection: o
    } = e.state,
    a = Vg.between(s.resolve(e.posAtDOM(i.anchorNode, i.anchorOffset, r)), s.resolve(e.posAtDOM(i.focusNode, i.focusOffset, r)), r);
  return a.eq(o) || e.dispatch(e.state.tr.setSelection(a).scrollIntoView()), !0;
}
var Uxv = W({
  "promptInputLineBoundary.js"() {
    "use strict";

    I(), v1(), fk();
  }
});
function Gwu(e) {
  const {
    empty: t,
    from: n
  } = e.selection;
  return t && n <= 1;
}
function $xv(e) {
  return e.key === "Escape" && !e.isComposing && !e.ctrlKey && !e.metaKey && !e.altKey && !e.shiftKey;
}