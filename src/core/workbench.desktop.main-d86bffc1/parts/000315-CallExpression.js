I(), zCn(), hgl(), b_s(), v1(), KCn(), gif(), Pee(), zfl(), N6e(), __s(), fk(), Kve(), mif(), Nxi(), JV(), yvl = Object.defineProperty, Vxi = (e, t) => {
        for (var n in t) yvl(e, n, {
          get: t[n],
          enumerable: !0
        });
      }, l0n = class {
        constructor(e) {
          this.editor = e.editor, this.rawCommands = this.editor.extensionManager.commands, this.customState = e.state;
        }
        get hasCustomState() {
          return !!this.customState;
        }
        get state() {
          return this.customState || this.editor.state;
        }
        get commands() {
          const {
              rawCommands: e,
              editor: t,
              state: n
            } = this,
            {
              view: i
            } = t,
            {
              tr: r
            } = n,
            s = this.buildProps(r);
          return Object.fromEntries(Object.entries(e).map(([o, a]) => [o, (...l) => {
            const u = a(...l)(s);
            return !r.getMeta("preventDispatch") && !this.hasCustomState && i.dispatch(r), u;
          }]));
        }
        get chain() {
          return () => this.createChain();
        }
        get can() {
          return () => this.createCan();
        }
        createChain(e, t = !0) {
          const {
              rawCommands: n,
              editor: i,
              state: r
            } = this,
            {
              view: s
            } = i,
            o = [],
            a = !!e,
            c = e || r.tr,
            l = () => (!a && t && !c.getMeta("preventDispatch") && !this.hasCustomState && s.dispatch(c), o.every(h => h === !0)),
            u = {
              ...Object.fromEntries(Object.entries(n).map(([h, p]) => [h, (...f) => {
                const v = this.buildProps(c, t),
                  b = p(...f)(v);
                return o.push(b), u;
              }])),
              run: l
            };
          return u;
        }
        createCan(e) {
          const {
              rawCommands: t,
              state: n
            } = this,
            i = !1,
            r = e || n.tr,
            s = this.buildProps(r, i);
          return {
            ...Object.fromEntries(Object.entries(t).map(([a, c]) => [a, (...l) => c(...l)({
              ...s,
              dispatch: void 0
            })])),
            chain: () => this.createChain(r, i)
          };
        }
        buildProps(e, t = !0) {
          const {
              rawCommands: n,
              editor: i,
              state: r
            } = this,
            {
              view: s
            } = i,
            o = {
              tr: e,
              editor: i,
              view: s,
              state: Oxi({
                state: r,
                transaction: e
              }),
              dispatch: t ? () => {} : void 0,
              chain: () => this.createChain(e, t),
              can: () => this.createCan(e),
              get commands() {
                return Object.fromEntries(Object.entries(n).map(([a, c]) => [a, (...l) => c(...l)(o)]));
              }
            };
          return o;
        }
      }, Qve = {}, Vxi(Qve, {
        blur: () => Svl,
        clearContent: () => kvl,
        clearNodes: () => wvl,
        command: () => Cvl,
        createParagraphNear: () => Tvl,
        cut: () => Evl,
        deleteCurrentNode: () => Ivl,
        deleteNode: () => xvl,
        deleteRange: () => Avl,
        deleteSelection: () => Rvl,
        enter: () => Mvl,
        exitCode: () => Dvl,
        extendMarkRange: () => Pvl,
        first: () => Lvl,
        focus: () => Nvl,
        forEach: () => Ovl,
        insertContent: () => Fvl,
        insertContentAt: () => Uvl,
        joinBackward: () => Wvl,
        joinDown: () => Hvl,
        joinForward: () => Gvl,
        joinItemBackward: () => jvl,
        joinItemForward: () => Vvl,
        joinTextblockBackward: () => qvl,
        joinTextblockForward: () => zvl,
        joinUp: () => $vl,
        keyboardShortcut: () => Kvl,
        lift: () => Yvl,
        liftEmptyBlock: () => Xvl,
        liftListItem: () => Zvl,
        newlineInCode: () => Qvl,
        resetAttributes: () => Jvl,
        scrollIntoView: () => e_l,
        selectAll: () => t_l,
        selectNodeBackward: () => n_l,
        selectNodeForward: () => i_l,
        selectParentNode: () => r_l,
        selectTextblockEnd: () => s_l,
        selectTextblockStart: () => o_l,
        setContent: () => a_l,
        setMark: () => h_l,
        setMeta: () => p_l,
        setNode: () => m_l,
        setNodeSelection: () => g_l,
        setTextDirection: () => f_l,
        setTextSelection: () => v_l,
        sinkListItem: () => __l,
        splitBlock: () => b_l,
        splitListItem: () => y_l,
        toggleList: () => S_l,
        toggleMark: () => k_l,
        toggleNode: () => w_l,
        toggleWrap: () => C_l,
        undoInputRule: () => T_l,
        unsetAllMarks: () => E_l,
        unsetMark: () => I_l,
        unsetTextDirection: () => x_l,
        updateAttributes: () => A_l,
        wrapIn: () => R_l,
        wrapInList: () => M_l
      }), Svl = () => ({
        editor: e,
        view: t
      }) => (requestAnimationFrame(() => {
        var n;
        e.isDestroyed || (t.dom.blur(), (n = window?.getSelection()) == null || n.removeAllRanges());
      }), !0), kvl = (e = !0) => ({
        commands: t
      }) => t.setContent("", {
        emitUpdate: e
      }), wvl = () => ({
        state: e,
        tr: t,
        dispatch: n
      }) => {
        const {
            selection: i
          } = t,
          {
            ranges: r
          } = i;
        return n && r.forEach(({
          $from: s,
          $to: o
        }) => {
          e.doc.nodesBetween(s.pos, o.pos, (a, c) => {
            if (a.type.isText) return;
            const {
                doc: l,
                mapping: u
              } = t,
              h = l.resolve(u.map(c)),
              p = l.resolve(u.map(c + a.nodeSize)),
              g = h.blockRange(p);
            if (!g) return;
            const f = b6t(g);
            if (a.type.isTextblock) {
              const {
                defaultType: v
              } = h.parent.contentMatchAt(h.index());
              t.setNodeMarkup(g.start, v);
            }
            (f || f === 0) && t.lift(g, f);
          });
        }), !0;
      }, Cvl = e => t => e(t), Tvl = () => ({
        state: e,
        dispatch: t
      }) => d_s(e, t), Evl = (e, t) => ({
        editor: n,
        tr: i
      }) => {
        const {
            state: r
          } = n,
          s = r.doc.slice(e.from, e.to);
        i.deleteRange(e.from, e.to);
        const o = i.mapping.map(t);
        return i.insert(o, s.content), i.setSelection(new Vg(i.doc.resolve(Math.max(o - 1, 0)))), !0;
      }, Ivl = () => ({
        tr: e,
        dispatch: t
      }) => {
        const {
            selection: n
          } = e,
          i = n.$anchor.node();
        if (i.content.size > 0) return !1;
        const r = e.selection.$anchor;
        for (let s = r.depth; s > 0; s -= 1) if (r.node(s).type === i.type) {
          if (t) {
            const a = r.before(s),
              c = r.after(s);
            e.delete(a, c).scrollIntoView();
          }
          return !0;
        }
        return !1;
      }, xvl = e => ({
        tr: t,
        state: n,
        dispatch: i
      }) => {
        const r = e8(e, n.schema),
          s = t.selection.$anchor;
        for (let o = s.depth; o > 0; o -= 1) if (s.node(o).type === r) {
          if (i) {
            const c = s.before(o),
              l = s.after(o);
            t.delete(c, l).scrollIntoView();
          }
          return !0;
        }
        return !1;
      }, Avl = e => ({
        tr: t,
        dispatch: n
      }) => {
        const {
          from: i,
          to: r
        } = e;
        return n && t.delete(i, r), !0;
      }, Rvl = () => ({
        state: e,
        dispatch: t
      }) => wxi(e, t), Mvl = () => ({
        commands: e
      }) => e.keyboardShortcut("Enter"), Dvl = () => ({
        state: e,
        dispatch: t
      }) => u_s(e, t), Pvl = (e, t = {}) => ({
        tr: n,
        state: i,
        dispatch: r
      }) => {
        const s = V6e(e, i.schema),
          {
            doc: o,
            selection: a
          } = n,
          {
            $from: c,
            from: l,
            to: u
          } = a;
        if (r) {
          const h = r0n(c, s, t);
          if (h && h.from <= l && h.to >= u) {
            const p = Vg.create(o, h.from, h.to);
            n.setSelection(p);
          }
        }
        return !0;
      }, Lvl = e => t => {
        const n = typeof e == "function" ? e(t) : e;
        for (let i = 0; i < n.length; i += 1) if (n[i](t)) return !0;
        return !1;
      }, Nvl = (e = null, t = {}) => ({
        editor: n,
        view: i,
        tr: r,
        dispatch: s
      }) => {
        t = {
          scrollIntoView: !0,
          ...t
        };
        const o = () => {
          (Bxi() || Zfl()) && i.dom.focus(), requestAnimationFrame(() => {
            n.isDestroyed || (i.focus(), t?.scrollIntoView && n.commands.scrollIntoView());
          });
        };
        if (i.hasFocus() && e === null || e === !1) return !0;
        if (s && e === null && !cbs(n.state.selection)) return o(), !0;
        const a = Xfl(r.doc, e) || n.state.selection,
          c = n.state.selection.eq(a);
        return s && (c || r.setSelection(a), c && r.storedMarks && r.setStoredMarks(r.storedMarks), o()), !0;
      }, Ovl = (e, t) => n => e.every((i, r) => t(i, {
        ...n,
        index: r
      })), Fvl = (e, t) => ({
        tr: n,
        commands: i
      }) => i.insertContentAt({
        from: n.selection.from,
        to: n.selection.to
      }, e, t), kbs = e => {
        const t = e.childNodes;
        for (let n = t.length - 1; n >= 0; n -= 1) {
          const i = t[n];
          i.nodeType === 3 && i.nodeValue && /^(\n\s\s|\n)$/.test(i.nodeValue) ? e.removeChild(i) : i.nodeType === 1 && kbs(i);
        }
        return e;
      }, Bvl = e => !("type" in e), Uvl = (e, t, n) => ({
        tr: i,
        dispatch: r,
        editor: s
      }) => {
        var o;
        if (r) {
          n = {
            parseOptions: s.options.parseOptions,
            updateSelection: !0,
            applyInputRules: !1,
            applyPasteRules: !1,
            ...n
          };
          let a;
          const c = b => {
              s.emit("contentError", {
                editor: s,
                error: b,
                disableCollaboration: () => {
                  "collaboration" in s.storage && typeof s.storage.collaboration == "object" && s.storage.collaboration && (s.storage.collaboration.isDisabled = !0);
                }
              });
            },
            l = {
              preserveWhitespace: "full",
              ...n.parseOptions
            };
          if (!n.errorOnInvalidContent && !s.options.enableContentCheck && s.options.emitContentError) try {
            o0n(t, s.schema, {
              parseOptions: l,
              errorOnInvalidContent: !0
            });
          } catch (b) {
            c(b);
          }
          try {
            a = o0n(t, s.schema, {
              parseOptions: l,
              errorOnInvalidContent: (o = n.errorOnInvalidContent) != null ? o : s.options.enableContentCheck
            });
          } catch (b) {
            return c(b), !1;
          }
          let {
              from: u,
              to: h
            } = typeof e == "number" ? {
              from: e,
              to: e
            } : {
              from: e.from,
              to: e.to
            },
            p = !0,
            g = !0;
          if ((Bvl(a) ? a : [a]).forEach(b => {
            b.check(), p = p ? b.isText && b.marks.length === 0 : !1, g = g ? b.isBlock : !1;
          }), u === h && g) {
            const {
              parent: b
            } = i.doc.resolve(u);
            b.isTextblock && !b.type.spec.code && !b.childCount && (u -= 1, h += 1);
          }
          let v;
          if (p) {
            if (Array.isArray(t)) v = t.map(b => b.text || "").join("");else if (t instanceof jd) {
              let b = "";
              t.forEach(y => {
                y.text && (b += y.text);
              }), v = b;
            } else typeof t == "object" && t && t.text ? v = t.text : v = t;
            i.insertText(v, u, h);
          } else {
            v = a;
            const b = i.doc.resolve(u),
              y = b.node(),
              w = b.parentOffset === 0,
              E = y.isText || y.isTextblock,
              x = y.content.size > 0;
            w && E && x && (u = Math.max(0, u - 1)), i.replaceWith(u, h, v);
          }
          n.updateSelection && Orf(i, i.steps.length - 1, -1), n.applyInputRules && i.setMeta("applyInputRules", {
            from: u,
            text: v
          }), n.applyPasteRules && i.setMeta("applyPasteRules", {
            from: u,
            text: v
          });
        }
        return !0;
      }, $vl = () => ({
        state: e,
        dispatch: t
      }) => Sgl(e, t), Hvl = () => ({
        state: e,
        dispatch: t
      }) => kgl(e, t), Wvl = () => ({
        state: e,
        dispatch: t
      }) => s_s(e, t), Gvl = () => ({
        state: e,
        dispatch: t
      }) => a_s(e, t), jvl = () => ({
        state: e,
        dispatch: t,
        tr: n
      }) => {
        try {
          const i = MIi(e.doc, e.selection.$from.pos, -1);
          return i == null ? !1 : (n.join(i, 2), t && t(n), !0);
        } catch {
          return !1;
        }
      }, Vvl = () => ({
        state: e,
        dispatch: t,
        tr: n
      }) => {
        try {
          const i = MIi(e.doc, e.selection.$from.pos, 1);
          return i == null ? !1 : (n.join(i, 2), t && t(n), !0);
        } catch {
          return !1;
        }
      }, qvl = () => ({
        state: e,
        dispatch: t
      }) => bgl(e, t), zvl = () => ({
        state: e,
        dispatch: t
      }) => ygl(e, t), Kvl = e => ({
        editor: t,
        view: n,
        tr: i,
        dispatch: r
      }) => {
        const s = Frf(e).split(/-(?!$)/),
          o = s.find(l => !["Alt", "Ctrl", "Meta", "Shift"].includes(l)),
          a = new KeyboardEvent("keydown", {
            key: o === "Space" ? " " : o,
            altKey: s.includes("Alt"),
            ctrlKey: s.includes("Ctrl"),
            metaKey: s.includes("Meta"),
            shiftKey: s.includes("Shift"),
            bubbles: !0,
            cancelable: !0
          }),
          c = t.captureTransaction(() => {
            n.someProp("handleKeyDown", l => l(n, a));
          });
        return c?.steps.forEach(l => {
          const u = l.map(i.mapping);
          u && r && i.maybeStep(u);
        }), !0;
      }, Yvl = (e, t = {}) => ({
        state: n,
        dispatch: i
      }) => {
        const r = e8(e, n.schema);
        return mZe(n, r, t) ? wgl(n, i) : !1;
      }, Xvl = () => ({
        state: e,
        dispatch: t
      }) => h_s(e, t), Zvl = e => ({
        state: t,
        dispatch: n
      }) => {
        const i = e8(e, t.schema);
        return uif(i)(t, n);
      }, Qvl = () => ({
        state: e,
        dispatch: t
      }) => l_s(e, t), Jvl = (e, t) => ({
        tr: n,
        state: i,
        dispatch: r
      }) => {
        let s = null,
          o = null;
        const a = Uxi(typeof e == "string" ? e : e.name, i.schema);
        if (!a) return !1;
        a === "node" && (s = e8(e, i.schema)), a === "mark" && (o = V6e(e, i.schema));
        let c = !1;
        return n.selection.ranges.forEach(l => {
          i.doc.nodesBetween(l.$from.pos, l.$to.pos, (u, h) => {
            s && s === u.type && (c = !0, r && n.setNodeMarkup(h, void 0, Jfl(u.attrs, t))), o && u.marks.length && u.marks.forEach(p => {
              o === p.type && (c = !0, r && n.addMark(h, h + u.nodeSize, o.create(Jfl(p.attrs, t))));
            });
          });
        }), c;
      }, e_l = () => ({
        tr: e,
        dispatch: t
      }) => (t && e.scrollIntoView(), !0), t_l = () => ({
        tr: e,
        dispatch: t
      }) => {
        if (t) {
          const n = new E0e(e.doc);
          e.setSelection(n);
        }
        return !0;
      }, n_l = () => ({
        state: e,
        dispatch: t
      }) => o_s(e, t), i_l = () => ({
        state: e,
        dispatch: t
      }) => c_s(e, t), r_l = () => ({
        state: e,
        dispatch: t
      }) => Cgl(e, t), s_l = () => ({
        state: e,
        dispatch: t
      }) => f_s(e, t), o_l = () => ({
        state: e,
        dispatch: t
      }) => g_s(e, t), a_l = (e, {
        errorOnInvalidContent: t,
        emitUpdate: n = !0,
        parseOptions: i = {}
      } = {}) => ({
        editor: r,
        tr: s,
        dispatch: o,
        commands: a
      }) => {
        const {
          doc: c
        } = s;
        if (i.preserveWhitespace !== "full") {
          const l = lbs(e, r.schema, i, {
            errorOnInvalidContent: t ?? r.options.enableContentCheck
          });
          return o && s.replaceWith(0, c.content.size, l).setMeta("preventUpdate", !n), !0;
        }
        return o && s.setMeta("preventUpdate", !n), a.insertContentAt({
          from: 0,
          to: c.content.size
        }, e, {
          parseOptions: i,
          errorOnInvalidContent: t ?? r.options.enableContentCheck
        });
      }, c_l = (e, t, n, i = 20) => {
        const r = e.doc.resolve(n);
        let s = i,
          o = null;
        for (; s > 0 && o === null;) {
          const a = r.node(s);
          a?.type.name === t ? o = a : s -= 1;
        }
        return [o, s];
      }, l_l = (e, t = 500) => {
        let n = "";
        const i = e.parentOffset;
        return e.parent.nodesBetween(Math.max(0, i - t), i, (r, s, o, a) => {
          var c, l;
          const u = ((l = (c = r.type.spec).toText) == null ? void 0 : l.call(c, {
            node: r,
            pos: s,
            parent: o,
            index: a
          })) || r.textContent || "%leaf%";
          n += r.isAtom && !r.isText ? u : u.slice(0, Math.max(0, i - s));
        }), n;
      }, u_l = (e, t) => {
        const {
          $from: n,
          $to: i,
          $anchor: r
        } = e.selection;
        if (t) {
          const s = $xi(a => a.type.name === t)(e.selection);
          if (!s) return !1;
          const o = e.doc.resolve(s.pos + 1);
          return r.pos + 1 === o.end();
        }
        return !(i.parentOffset < i.parent.nodeSize - 2 || n.pos !== i.pos);
      }, d_l = e => {
        const {
          $from: t,
          $to: n
        } = e.selection;
        return !(t.parentOffset > 0 || t.pos !== n.pos);
      }, wbs = class aXm {
        constructor(t) {
          this.position = t;
        }
        static fromJSON(t) {
          return new aXm(t.position);
        }
        toJSON() {
          return {
            position: this.position
          };
        }
      }, h_l = (e, t = {}) => ({
        tr: n,
        state: i,
        dispatch: r
      }) => {
        const {
            selection: s
          } = n,
          {
            empty: o,
            ranges: a
          } = s,
          c = V6e(e, i.schema);
        if (r) if (o) {
          const l = evl(i, c);
          n.addStoredMark(c.create({
            ...l,
            ...t
          }));
        } else a.forEach(l => {
          const u = l.$from.pos,
            h = l.$to.pos;
          i.doc.nodesBetween(u, h, (p, g) => {
            const f = Math.max(g, u),
              v = Math.min(g + p.nodeSize, h);
            p.marks.find(y => y.type === c) ? p.marks.forEach(y => {
              c === y.type && n.addMark(f, v, c.create({
                ...y.attrs,
                ...t
              }));
            }) : n.addMark(f, v, c.create(t));
          });
        });
        return Zrf(i, n, c);
      }, p_l = (e, t) => ({
        tr: n
      }) => (n.setMeta(e, t), !0), m_l = (e, t = {}) => ({
        state: n,
        dispatch: i,
        chain: r
      }) => {
        const s = e8(e, n.schema);
        let o;
        return n.selection.$anchor.sameParent(n.selection.$head) && (o = n.selection.$anchor.parent.attrs), s.isTextblock ? r().command(({
          commands: a
        }) => _gl(s, {
          ...o,
          ...t
        })(n) ? !0 : a.clearNodes()).command(({
          state: a
        }) => _gl(s, {
          ...o,
          ...t
        })(a, i)).run() : (console.warn('[tiptap warn]: Currently "setNode()" only supports text block nodes.'), !1);
      }, g_l = e => ({
        tr: t,
        dispatch: n
      }) => {
        if (n) {
          const {
              doc: i
            } = t,
            r = q6e(e, 0, i.content.size),
            s = M_.create(i, r);
          t.setSelection(s);
        }
        return !0;
      }, f_l = (e, t) => ({
        tr: n,
        state: i,
        dispatch: r
      }) => {
        const {
          selection: s
        } = i;
        let o, a;
        return typeof t == "number" ? (o = t, a = t) : t && "from" in t && "to" in t ? (o = t.from, a = t.to) : (o = s.from, a = s.to), r && n.doc.nodesBetween(o, a, (c, l) => {
          c.isText || n.setNodeMarkup(l, void 0, {
            ...c.attrs,
            dir: e
          });
        }), !0;
      }, v_l = e => ({
        tr: t,
        dispatch: n
      }) => {
        if (n) {
          const {
              doc: i
            } = t,
            {
              from: r,
              to: s
            } = typeof e == "number" ? {
              from: e,
              to: e
            } : e,
            o = Vg.atStart(i).from,
            a = Vg.atEnd(i).to,
            c = q6e(r, o, a),
            l = q6e(s, o, a),
            u = Vg.create(i, c, l);
          t.setSelection(u);
        }
        return !0;
      }, __l = e => ({
        state: t,
        dispatch: n
      }) => {
        const i = e8(e, t.schema);
        return pif(i)(t, n);
      }, b_l = ({
        keepMarks: e = !0
      } = {}) => ({
        tr: t,
        state: n,
        dispatch: i,
        editor: r
      }) => {
        const {
            selection: s,
            doc: o
          } = t,
          {
            $from: a,
            $to: c
          } = s,
          l = r.extensionManager.attributes,
          u = Wxi(l, a.node().type.name, a.node().attrs);
        if (s instanceof M_ && s.node.isBlock) return !a.parentOffset || !L6e(o, a.pos) ? !1 : (i && (e && fvl(n, r.extensionManager.splittableMarks), t.split(a.pos).scrollIntoView()), !0);
        if (!a.parent.isBlock) return !1;
        const h = c.parentOffset === c.parent.content.size,
          p = a.depth === 0 ? void 0 : Brf(a.node(-1).contentMatchAt(a.indexAfter(-1)));
        let g = h && p ? [{
            type: p,
            attrs: u
          }] : void 0,
          f = L6e(t.doc, t.mapping.map(a.pos), 1, g);
        if (!g && !f && L6e(t.doc, t.mapping.map(a.pos), 1, p ? [{
          type: p
        }] : void 0) && (f = !0, g = p ? [{
          type: p,
          attrs: u
        }] : void 0), i) {
          if (f && (s instanceof Vg && t.deleteSelection(), t.split(t.mapping.map(a.pos), 1, g), p && !h && !a.parentOffset && a.parent.type !== p)) {
            const v = t.mapping.map(a.before()),
              b = t.doc.resolve(v);
            a.node(-1).canReplaceWith(b.index(), b.index() + 1, p) && t.setNodeMarkup(t.mapping.map(a.before()), p);
          }
          e && fvl(n, r.extensionManager.splittableMarks), t.scrollIntoView();
        }
        return f;
      }, y_l = (e, t = {}) => ({
        tr: n,
        state: i,
        dispatch: r,
        editor: s
      }) => {
        var o;
        const a = e8(e, i.schema),
          {
            $from: c,
            $to: l
          } = i.selection,
          u = i.selection.node;
        if (u && u.isBlock || c.depth < 2 || !c.sameParent(l)) return !1;
        const h = c.node(-1);
        if (h.type !== a) return !1;
        const p = s.extensionManager.attributes;
        if (c.parent.content.size === 0 && c.node(-1).childCount === c.indexAfter(-1)) {
          if (c.depth === 2 || c.node(-3).type !== a || c.index(-2) !== c.node(-2).childCount - 1) return !1;
          if (r) {
            let y = jd.empty;
            const w = c.index(-1) ? 1 : c.index(-2) ? 2 : 3;
            for (let L = c.depth - w; L >= c.depth - 3; L -= 1) y = jd.from(c.node(L).copy(y));
            const E = c.indexAfter(-1) < c.node(-2).childCount ? 1 : c.indexAfter(-2) < c.node(-3).childCount ? 2 : 3,
              x = {
                ...Wxi(p, c.node().type.name, c.node().attrs),
                ...t
              },
              A = ((o = a.contentMatch.defaultType) == null ? void 0 : o.createAndFill(x)) || void 0;
            y = y.append(jd.from(a.createAndFill(null, A) || void 0));
            const M = c.before(c.depth - (w - 1));
            n.replace(M, c.after(-E), new gm(y, 4 - w, 0));
            let D = -1;
            n.doc.nodesBetween(M, n.doc.content.size, (L, O) => {
              if (D > -1) return !1;
              L.isTextblock && L.content.size === 0 && (D = O + 1);
            }), D > -1 && n.setSelection(Vg.near(n.doc.resolve(D))), n.scrollIntoView();
          }
          return !0;
        }
        const g = l.pos === c.end() ? h.contentMatchAt(0).defaultType : null,
          f = {
            ...Wxi(p, h.type.name, h.attrs),
            ...t
          },
          v = {
            ...Wxi(p, c.node().type.name, c.node().attrs),
            ...t
          };
        n.delete(c.pos, l.pos);
        const b = g ? [{
          type: a,
          attrs: f
        }, {
          type: g,
          attrs: v
        }] : [{
          type: a,
          attrs: f
        }];
        if (!L6e(n.doc, c.pos, 2)) return !1;
        if (r) {
          const {
              selection: y,
              storedMarks: w
            } = i,
            {
              splittableMarks: E
            } = s.extensionManager,
            x = w || y.$to.parentOffset && y.$from.marks();
          if (n.split(c.pos, 2, b).scrollIntoView(), !x || !r) return !0;
          const A = x.filter(M => E.includes(M.type.name));
          n.ensureMarks(A);
        }
        return !0;
      }, qxi = (e, t) => {
        const n = $xi(o => o.type === t)(e.selection);
        if (!n) return !0;
        const i = e.doc.resolve(Math.max(0, n.pos - 1)).before(n.depth);
        if (i === void 0) return !0;
        const r = e.doc.nodeAt(i);
        return n.node.type === r?.type && iZe(e.doc, n.pos) && e.join(n.pos), !0;
      }, zxi = (e, t) => {
        const n = $xi(o => o.type === t)(e.selection);
        if (!n) return !0;
        const i = e.doc.resolve(n.start).after(n.depth);
        if (i === void 0) return !0;
        const r = e.doc.nodeAt(i);
        return n.node.type === r?.type && iZe(e.doc, i) && e.join(i), !0;
      }, S_l = (e, t, n, i = {}) => ({
        editor: r,
        tr: s,
        state: o,
        dispatch: a,
        chain: c,
        commands: l,
        can: u
      }) => {
        const {
            extensions: h,
            splittableMarks: p
          } = r.extensionManager,
          g = e8(e, o.schema),
          f = e8(t, o.schema),
          {
            selection: v,
            storedMarks: b
          } = o,
          {
            $from: y,
            $to: w
          } = v,
          E = y.blockRange(w),
          x = b || v.$to.parentOffset && v.$from.marks();
        if (!E) return !1;
        const A = $xi(M => mvl(M.type.name, h))(v);
        if (E.depth >= 1 && A && E.depth - A.depth <= 1) {
          if (A.node.type === g) return l.liftListItem(f);
          if (mvl(A.node.type.name, h) && g.validContent(A.node.content) && a) return c().command(() => (s.setNodeMarkup(A.pos, g), !0)).command(() => qxi(s, g)).command(() => zxi(s, g)).run();
        }
        return !n || !x || !a ? c().command(() => u().wrapInList(g, i) ? !0 : l.clearNodes()).wrapInList(g, i).command(() => qxi(s, g)).command(() => zxi(s, g)).run() : c().command(() => {
          const M = u().wrapInList(g, i),
            D = x.filter(L => p.includes(L.type.name));
          return s.ensureMarks(D), M ? !0 : l.clearNodes();
        }).wrapInList(g, i).command(() => qxi(s, g)).command(() => zxi(s, g)).run();
      }, k_l = (e, t = {}, n = {}) => ({
        state: i,
        commands: r
      }) => {
        const {
            extendEmptyMarkRange: s = !1
          } = n,
          o = V6e(e, i.schema);
        return fbs(i, o, t) ? r.unsetMark(o, {
          extendEmptyMarkRange: s
        }) : r.setMark(o, t);
      }, w_l = (e, t, n = {}) => ({
        state: i,
        commands: r
      }) => {
        const s = e8(e, i.schema),
          o = e8(t, i.schema),
          a = mZe(i, s, n);
        let c;
        return i.selection.$anchor.sameParent(i.selection.$head) && (c = i.selection.$anchor.parent.attrs), a ? r.setNode(o, c) : r.setNode(s, {
          ...c,
          ...n
        });
      }, C_l = (e, t = {}) => ({
        state: n,
        commands: i
      }) => {
        const r = e8(e, n.schema);
        return mZe(n, r, t) ? i.lift(r) : i.wrapIn(r, t);
      }, T_l = () => ({
        state: e,
        dispatch: t
      }) => {
        const n = e.plugins;
        for (let i = 0; i < n.length; i += 1) {
          const r = n[i];
          let s;
          if (r.spec.isInputRules && (s = r.getState(e))) {
            if (t) {
              const o = e.tr,
                a = s.transform;
              for (let c = a.steps.length - 1; c >= 0; c -= 1) o.step(a.steps[c].invert(a.docs[c]));
              if (s.text) {
                const c = o.doc.resolve(s.from).marks();
                o.replaceWith(s.from, s.to, e.schema.text(s.text, c));
              } else o.delete(s.from, s.to);
            }
            return !0;
          }
        }
        return !1;
      }, E_l = () => ({
        tr: e,
        dispatch: t
      }) => {
        const {
            selection: n
          } = e,
          {
            empty: i,
            ranges: r
          } = n;
        return i || t && r.forEach(s => {
          e.removeMark(s.$from.pos, s.$to.pos);
        }), !0;
      }, I_l = (e, t = {}) => ({
        tr: n,
        state: i,
        dispatch: r
      }) => {
        var s;
        const {
            extendEmptyMarkRange: o = !1
          } = t,
          {
            selection: a
          } = n,
          c = V6e(e, i.schema),
          {
            $from: l,
            empty: u,
            ranges: h
          } = a;
        if (!r) return !0;
        if (u && o) {
          let {
            from: p,
            to: g
          } = a;
          const f = (s = l.marks().find(b => b.type === c)) == null ? void 0 : s.attrs,
            v = r0n(l, c, f);
          v && (p = v.from, g = v.to), n.removeMark(p, g, c);
        } else h.forEach(p => {
          n.removeMark(p.$from.pos, p.$to.pos, c);
        });
        return n.removeStoredMark(c), !0;
      }, x_l = e => ({
        tr: t,
        state: n,
        dispatch: i
      }) => {
        const {
          selection: r
        } = n;
        let s, o;
        return typeof e == "number" ? (s = e, o = e) : e && "from" in e && "to" in e ? (s = e.from, o = e.to) : (s = r.from, o = r.to), i && t.doc.nodesBetween(s, o, (a, c) => {
          if (a.isText) return;
          const l = {
            ...a.attrs
          };
          delete l.dir, t.setNodeMarkup(c, void 0, l);
        }), !0;
      }, A_l = (e, t = {}) => ({
        tr: n,
        state: i,
        dispatch: r
      }) => {
        let s = null,
          o = null;
        const a = Uxi(typeof e == "string" ? e : e.name, i.schema);
        if (!a) return !1;
        a === "node" && (s = e8(e, i.schema)), a === "mark" && (o = V6e(e, i.schema));
        let c = !1;
        return n.selection.ranges.forEach(l => {
          const u = l.$from.pos,
            h = l.$to.pos;
          let p, g, f, v;
          n.selection.empty ? i.doc.nodesBetween(u, h, (b, y) => {
            s && s === b.type && (c = !0, f = Math.max(y, u), v = Math.min(y + b.nodeSize, h), p = y, g = b);
          }) : i.doc.nodesBetween(u, h, (b, y) => {
            y < u && s && s === b.type && (c = !0, f = Math.max(y, u), v = Math.min(y + b.nodeSize, h), p = y, g = b), y >= u && y <= h && (s && s === b.type && (c = !0, r && n.setNodeMarkup(y, void 0, {
              ...b.attrs,
              ...t
            })), o && b.marks.length && b.marks.forEach(w => {
              if (o === w.type && (c = !0, r)) {
                const E = Math.max(y, u),
                  x = Math.min(y + b.nodeSize, h);
                n.addMark(E, x, o.create({
                  ...w.attrs,
                  ...t
                }));
              }
            }));
          }), g && (p !== void 0 && r && n.setNodeMarkup(p, void 0, {
            ...g.attrs,
            ...t
          }), o && g.marks.length && g.marks.forEach(b => {
            o === b.type && r && n.addMark(f, v, o.create({
              ...b.attrs,
              ...t
            }));
          }));
        }), c;
      }, R_l = (e, t = {}) => ({
        state: n,
        dispatch: i
      }) => {
        const r = e8(e, n.schema);
        return sif(r, t)(n, i);
      }, M_l = (e, t = {}) => ({
        state: n,
        dispatch: i
      }) => {
        const r = e8(e, n.schema);
        return aif(r, t)(n, i);
      }, D_l = class {
        constructor() {
          this.callbacks = {};
        }
        on(e, t) {
          return this.callbacks[e] || (this.callbacks[e] = []), this.callbacks[e].push(t), this;
        }
        emit(e, ...t) {
          const n = this.callbacks[e];
          return n && n.forEach(i => i.apply(this, t)), this;
        }
        off(e, t) {
          const n = this.callbacks[e];
          return n && (t ? this.callbacks[e] = n.filter(i => i !== t) : delete this.callbacks[e]), this;
        }
        once(e, t) {
          const n = (...i) => {
            this.off(e, n), t.apply(this, i);
          };
          return this.on(e, n);
        }
        removeAllListeners() {
          this.callbacks = {};
        }
      }, u0n = class {
        constructor(e) {
          var t;
          this.find = e.find, this.handler = e.handler, this.undoable = (t = e.undoable) != null ? t : !0;
        }
      }, P_l = (e, t) => {
        if (abs(t)) return t.exec(e);
        const n = t(e);
        if (!n) return null;
        const i = [n.text];
        return i.index = n.index, i.input = e, i.data = n.data, n.replaceWith && (n.text.includes(n.replaceWith) || console.warn('[tiptap warn]: "inputRuleMatch.replaceWith" must be part of "inputRuleMatch.text".'), i.push(n.replaceWith)), i;
      }, Kxi = class {
        constructor(e = {}) {
          this.type = "extendable", this.parent = null, this.child = null, this.name = "", this.config = {
            name: this.name
          }, this.config = {
            ...this.config,
            ...e
          }, this.name = this.config.name;
        }
        get options() {
          return {
            ...(wR(Kf(this, "addOptions", {
              name: this.name
            })) || {})
          };
        }
        get storage() {
          return {
            ...(wR(Kf(this, "addStorage", {
              name: this.name,
              options: this.options
            })) || {})
          };
        }
        configure(e = {}) {
          const t = this.extend({
            ...this.config,
            addOptions: () => vvl(this.options, e)
          });
          return t.name = this.name, t.parent = this.parent, t;
        }
        extend(e = {}) {
          const t = new this.constructor({
            ...this.config,
            ...e
          });
          return t.parent = this, this.child = t, t.name = "name" in e ? e.name : t.parent.name, t;
        }
      }