E(), qyn(), Gbh(), Asa(), wE(), kdi(), tk1(), She(), T1h(), hit(), xsa(), R0(), ORe(), ek1(), _3r(), pne(), Z1h = Object.defineProperty, x3r = (t, e) => {
        for (var n in e) Z1h(t, n, {
          get: e[n],
          enumerable: !0
        });
      }, Fdi = class {
        constructor(t) {
          this.editor = t.editor, this.rawCommands = this.editor.extensionManager.commands, this.customState = t.state;
        }
        get hasCustomState() {
          return !!this.customState;
        }
        get state() {
          return this.customState || this.editor.state;
        }
        get commands() {
          const {
              rawCommands: t,
              editor: e,
              state: n
            } = this,
            {
              view: i
            } = e,
            {
              tr: r
            } = n,
            s = this.buildProps(r);
          return Object.fromEntries(Object.entries(t).map(([o, a]) => [o, (...c) => {
            const u = a(...c)(s);
            return !r.getMeta("preventDispatch") && !this.hasCustomState && i.dispatch(r), u;
          }]));
        }
        get chain() {
          return () => this.createChain();
        }
        get can() {
          return () => this.createCan();
        }
        createChain(t, e = !0) {
          const {
              rawCommands: n,
              editor: i,
              state: r
            } = this,
            {
              view: s
            } = i,
            o = [],
            a = !!t,
            l = t || r.tr,
            c = () => (!a && e && !l.getMeta("preventDispatch") && !this.hasCustomState && s.dispatch(l), o.every(d => d === !0)),
            u = {
              ...Object.fromEntries(Object.entries(n).map(([d, h]) => [d, (...f) => {
                const g = this.buildProps(l, e),
                  _ = h(...f)(g);
                return o.push(_), u;
              }])),
              run: c
            };
          return u;
        }
        createCan(t) {
          const {
              rawCommands: e,
              state: n
            } = this,
            i = !1,
            r = t || n.tr,
            s = this.buildProps(r, i);
          return {
            ...Object.fromEntries(Object.entries(e).map(([a, l]) => [a, (...c) => l(...c)({
              ...s,
              dispatch: void 0
            })])),
            chain: () => this.createChain(r, i)
          };
        }
        buildProps(t, e = !0) {
          const {
              rawCommands: n,
              editor: i,
              state: r
            } = this,
            {
              view: s
            } = i,
            o = {
              tr: t,
              editor: i,
              view: s,
              state: b3r({
                state: r,
                transaction: t
              }),
              dispatch: e ? () => {} : void 0,
              chain: () => this.createChain(t, e),
              can: () => this.createCan(t),
              get commands() {
                return Object.fromEntries(Object.entries(n).map(([a, l]) => [a, (...c) => l(...c)(o)]));
              }
            };
          return o;
        }
      }, jRe = {}, x3r(jRe, {
        blur: () => J1h,
        clearContent: () => eSh,
        clearNodes: () => tSh,
        command: () => nSh,
        createParagraphNear: () => iSh,
        cut: () => rSh,
        deleteCurrentNode: () => sSh,
        deleteNode: () => oSh,
        deleteRange: () => aSh,
        deleteSelection: () => lSh,
        enter: () => cSh,
        exitCode: () => uSh,
        extendMarkRange: () => dSh,
        first: () => hSh,
        focus: () => pSh,
        forEach: () => mSh,
        insertContent: () => fSh,
        insertContentAt: () => vSh,
        joinBackward: () => ySh,
        joinDown: () => bSh,
        joinForward: () => SSh,
        joinItemBackward: () => kSh,
        joinItemForward: () => wSh,
        joinTextblockBackward: () => CSh,
        joinTextblockForward: () => TSh,
        joinUp: () => _Sh,
        keyboardShortcut: () => ESh,
        lift: () => ISh,
        liftEmptyBlock: () => xSh,
        liftListItem: () => ASh,
        newlineInCode: () => RSh,
        resetAttributes: () => PSh,
        scrollIntoView: () => MSh,
        selectAll: () => DSh,
        selectNodeBackward: () => NSh,
        selectNodeForward: () => LSh,
        selectParentNode: () => OSh,
        selectTextblockEnd: () => FSh,
        selectTextblockStart: () => BSh,
        setContent: () => USh,
        setMark: () => GSh,
        setMeta: () => qSh,
        setNode: () => zSh,
        setNodeSelection: () => VSh,
        setTextDirection: () => KSh,
        setTextSelection: () => YSh,
        sinkListItem: () => XSh,
        splitBlock: () => QSh,
        splitListItem: () => ZSh,
        toggleList: () => JSh,
        toggleMark: () => ekh,
        toggleNode: () => tkh,
        toggleWrap: () => nkh,
        undoInputRule: () => ikh,
        unsetAllMarks: () => rkh,
        unsetMark: () => skh,
        unsetTextDirection: () => okh,
        updateAttributes: () => akh,
        wrapIn: () => lkh,
        wrapInList: () => ckh
      }), J1h = () => ({
        editor: t,
        view: e
      }) => (requestAnimationFrame(() => {
        var n;
        t.isDestroyed || (e.dom.blur(), (n = window?.getSelection()) == null || n.removeAllRanges());
      }), !0), eSh = (t = !0) => ({
        commands: e
      }) => e.setContent("", {
        emitUpdate: t
      }), tSh = () => ({
        state: t,
        tr: e,
        dispatch: n
      }) => {
        const {
            selection: i
          } = e,
          {
            ranges: r
          } = i;
        return n && r.forEach(({
          $from: s,
          $to: o
        }) => {
          t.doc.nodesBetween(s.pos, o.pos, (a, l) => {
            if (a.type.isText) return;
            const {
                doc: c,
                mapping: u
              } = e,
              d = c.resolve(u.map(l)),
              h = c.resolve(u.map(l + a.nodeSize)),
              p = d.blockRange(h);
            if (!p) return;
            const f = Iyn(p);
            if (a.type.isTextblock) {
              const {
                defaultType: g
              } = d.parent.contentMatchAt(d.index());
              e.setNodeMarkup(p.start, g);
            }
            (f || f === 0) && e.lift(p, f);
          });
        }), !0;
      }, nSh = t => e => t(e), iSh = () => ({
        state: t,
        dispatch: e
      }) => Ssa(t, e), rSh = (t, e) => ({
        editor: n,
        tr: i
      }) => {
        const {
            state: r
          } = n,
          s = r.doc.slice(t.from, t.to);
        i.deleteRange(t.from, t.to);
        const o = i.mapping.map(e);
        return i.insert(o, s.content), i.setSelection(new r_(i.doc.resolve(Math.max(o - 1, 0)))), !0;
      }, sSh = () => ({
        tr: t,
        dispatch: e
      }) => {
        const {
            selection: n
          } = t,
          i = n.$anchor.node();
        if (i.content.size > 0) return !1;
        const r = t.selection.$anchor;
        for (let s = r.depth; s > 0; s -= 1) if (r.node(s).type === i.type) {
          if (e) {
            const a = r.before(s),
              l = r.after(s);
            t.delete(a, l).scrollIntoView();
          }
          return !0;
        }
        return !1;
      }, oSh = t => ({
        tr: e,
        state: n,
        dispatch: i
      }) => {
        const r = Oz(t, n.schema),
          s = e.selection.$anchor;
        for (let o = s.depth; o > 0; o -= 1) if (s.node(o).type === r) {
          if (i) {
            const l = s.before(o),
              c = s.after(o);
            e.delete(l, c).scrollIntoView();
          }
          return !0;
        }
        return !1;
      }, aSh = t => ({
        tr: e,
        dispatch: n
      }) => {
        const {
          from: i,
          to: r
        } = t;
        return n && e.delete(i, r), !0;
      }, lSh = () => ({
        state: t,
        dispatch: e
      }) => o3r(t, e), cSh = () => ({
        commands: t
      }) => t.keyboardShortcut("Enter"), uSh = () => ({
        state: t,
        dispatch: e
      }) => ysa(t, e), dSh = (t, e = {}) => ({
        tr: n,
        state: i,
        dispatch: r
      }) => {
        const s = kit(t, i.schema),
          {
            doc: o,
            selection: a
          } = n,
          {
            $from: l,
            from: c,
            to: u
          } = a;
        if (r) {
          const d = Mdi(l, s, e);
          if (d && d.from <= c && d.to >= u) {
            const h = r_.create(o, d.from, d.to);
            n.setSelection(h);
          }
        }
        return !0;
      }, hSh = t => e => {
        const n = typeof t == "function" ? t(e) : t;
        for (let i = 0; i < n.length; i += 1) if (n[i](e)) return !0;
        return !1;
      }, pSh = (t = null, e = {}) => ({
        editor: n,
        view: i,
        tr: r,
        dispatch: s
      }) => {
        e = {
          scrollIntoView: !0,
          ...e
        };
        const o = () => {
          (S3r() || A1h()) && i.dom.focus(), requestAnimationFrame(() => {
            n.isDestroyed || (i.focus(), e?.scrollIntoView && n.commands.scrollIntoView());
          });
        };
        if (i.hasFocus() && t === null || t === !1) return !0;
        if (s && t === null && !_oa(n.state.selection)) return o(), !0;
        const a = x1h(r.doc, t) || n.state.selection,
          l = n.state.selection.eq(a);
        return s && (l || r.setSelection(a), l && r.storedMarks && r.setStoredMarks(r.storedMarks), o()), !0;
      }, mSh = (t, e) => n => t.every((i, r) => e(i, {
        ...n,
        index: r
      })), fSh = (t, e) => ({
        tr: n,
        commands: i
      }) => i.insertContentAt({
        from: n.selection.from,
        to: n.selection.to
      }, t, e), Moa = t => {
        const e = t.childNodes;
        for (let n = e.length - 1; n >= 0; n -= 1) {
          const i = e[n];
          i.nodeType === 3 && i.nodeValue && /^(\n\s\s|\n)$/.test(i.nodeValue) ? t.removeChild(i) : i.nodeType === 1 && Moa(i);
        }
        return t;
      }, gSh = t => !("type" in t), vSh = (t, e, n) => ({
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
          const l = _ => {
              s.emit("contentError", {
                editor: s,
                error: _,
                disableCollaboration: () => {
                  "collaboration" in s.storage && typeof s.storage.collaboration == "object" && s.storage.collaboration && (s.storage.collaboration.isDisabled = !0);
                }
              });
            },
            c = {
              preserveWhitespace: "full",
              ...n.parseOptions
            };
          if (!n.errorOnInvalidContent && !s.options.enableContentCheck && s.options.emitContentError) try {
            Ndi(e, s.schema, {
              parseOptions: c,
              errorOnInvalidContent: !0
            });
          } catch (_) {
            l(_);
          }
          try {
            a = Ndi(e, s.schema, {
              parseOptions: c,
              errorOnInvalidContent: (o = n.errorOnInvalidContent) != null ? o : s.options.enableContentCheck
            });
          } catch (_) {
            return l(_), !1;
          }
          let {
              from: u,
              to: d
            } = typeof t == "number" ? {
              from: t,
              to: t
            } : {
              from: t.from,
              to: t.to
            },
            h = !0,
            p = !0;
          if ((gSh(a) ? a : [a]).forEach(_ => {
            _.check(), h = h ? _.isText && _.marks.length === 0 : !1, p = p ? _.isBlock : !1;
          }), u === d && p) {
            const {
              parent: _
            } = i.doc.resolve(u);
            _.isTextblock && !_.type.spec.code && !_.childCount && (u -= 1, d += 1);
          }
          let g;
          if (h) {
            if (Array.isArray(e)) g = e.map(_ => _.text || "").join("");else if (e instanceof xp) {
              let _ = "";
              e.forEach(b => {
                b.text && (_ += b.text);
              }), g = _;
            } else typeof e == "object" && e && e.text ? g = e.text : g = e;
            i.insertText(g, u, d);
          } else {
            g = a;
            const _ = i.doc.resolve(u),
              b = _.node(),
              y = _.parentOffset === 0,
              S = b.isText || b.isTextblock,
              k = b.content.size > 0;
            y && S && k && (u = Math.max(0, u - 1)), i.replaceWith(u, d, g);
          }
          n.updateSelection && k01(i, i.steps.length - 1, -1), n.applyInputRules && i.setMeta("applyInputRules", {
            from: u,
            text: g
          }), n.applyPasteRules && i.setMeta("applyPasteRules", {
            from: u,
            text: g
          });
        }
        return !0;
      }, _Sh = () => ({
        state: t,
        dispatch: e
      }) => Jbh(t, e), bSh = () => ({
        state: t,
        dispatch: e
      }) => eyh(t, e), ySh = () => ({
        state: t,
        dispatch: e
      }) => fsa(t, e), SSh = () => ({
        state: t,
        dispatch: e
      }) => vsa(t, e), kSh = () => ({
        state: t,
        dispatch: e,
        tr: n
      }) => {
        try {
          const i = hDr(t.doc, t.selection.$from.pos, -1);
          return i == null ? !1 : (n.join(i, 2), e && e(n), !0);
        } catch {
          return !1;
        }
      }, wSh = () => ({
        state: t,
        dispatch: e,
        tr: n
      }) => {
        try {
          const i = hDr(t.doc, t.selection.$from.pos, 1);
          return i == null ? !1 : (n.join(i, 2), e && e(n), !0);
        } catch {
          return !1;
        }
      }, CSh = () => ({
        state: t,
        dispatch: e
      }) => Qbh(t, e), TSh = () => ({
        state: t,
        dispatch: e
      }) => Zbh(t, e), ESh = t => ({
        editor: e,
        view: n,
        tr: i,
        dispatch: r
      }) => {
        const s = w01(t).split(/-(?!$)/),
          o = s.find(c => !["Alt", "Ctrl", "Meta", "Shift"].includes(c)),
          a = new KeyboardEvent("keydown", {
            key: o === "Space" ? " " : o,
            altKey: s.includes("Alt"),
            ctrlKey: s.includes("Ctrl"),
            metaKey: s.includes("Meta"),
            shiftKey: s.includes("Shift"),
            bubbles: !0,
            cancelable: !0
          }),
          l = e.captureTransaction(() => {
            n.someProp("handleKeyDown", c => c(n, a));
          });
        return l?.steps.forEach(c => {
          const u = c.map(i.mapping);
          u && r && i.maybeStep(u);
        }), !0;
      }, ISh = (t, e = {}) => ({
        state: n,
        dispatch: i
      }) => {
        const r = Oz(t, n.schema);
        return MSt(n, r, e) ? tyh(n, i) : !1;
      }, xSh = () => ({
        state: t,
        dispatch: e
      }) => ksa(t, e), ASh = t => ({
        state: e,
        dispatch: n
      }) => {
        const i = Oz(t, e.schema);
        return XS1(i)(e, n);
      }, RSh = () => ({
        state: t,
        dispatch: e
      }) => bsa(t, e), PSh = (t, e) => ({
        tr: n,
        state: i,
        dispatch: r
      }) => {
        let s = null,
          o = null;
        const a = k3r(typeof t == "string" ? t : t.name, i.schema);
        if (!a) return !1;
        a === "node" && (s = Oz(t, i.schema)), a === "mark" && (o = kit(t, i.schema));
        let l = !1;
        return n.selection.ranges.forEach(c => {
          i.doc.nodesBetween(c.$from.pos, c.$to.pos, (u, d) => {
            s && s === u.type && (l = !0, r && n.setNodeMarkup(d, void 0, P1h(u.attrs, e))), o && u.marks.length && u.marks.forEach(h => {
              o === h.type && (l = !0, r && n.addMark(d, d + u.nodeSize, o.create(P1h(h.attrs, e))));
            });
          });
        }), l;
      }, MSh = () => ({
        tr: t,
        dispatch: e
      }) => (e && t.scrollIntoView(), !0), DSh = () => ({
        tr: t,
        dispatch: e
      }) => {
        if (e) {
          const n = new W6e(t.doc);
          t.setSelection(n);
        }
        return !0;
      }, NSh = () => ({
        state: t,
        dispatch: e
      }) => gsa(t, e), LSh = () => ({
        state: t,
        dispatch: e
      }) => _sa(t, e), OSh = () => ({
        state: t,
        dispatch: e
      }) => nyh(t, e), FSh = () => ({
        state: t,
        dispatch: e
      }) => Esa(t, e), BSh = () => ({
        state: t,
        dispatch: e
      }) => Tsa(t, e), USh = (t, {
        errorOnInvalidContent: e,
        emitUpdate: n = !0,
        parseOptions: i = {}
      } = {}) => ({
        editor: r,
        tr: s,
        dispatch: o,
        commands: a
      }) => {
        const {
          doc: l
        } = s;
        if (i.preserveWhitespace !== "full") {
          const c = boa(t, r.schema, i, {
            errorOnInvalidContent: e ?? r.options.enableContentCheck
          });
          return o && s.replaceWith(0, l.content.size, c).setMeta("preventUpdate", !n), !0;
        }
        return o && s.setMeta("preventUpdate", !n), a.insertContentAt({
          from: 0,
          to: l.content.size
        }, t, {
          parseOptions: i,
          errorOnInvalidContent: e ?? r.options.enableContentCheck
        });
      }, jSh = (t, e, n, i = 20) => {
        const r = t.doc.resolve(n);
        let s = i,
          o = null;
        for (; s > 0 && o === null;) {
          const a = r.node(s);
          a?.type.name === e ? o = a : s -= 1;
        }
        return [o, s];
      }, $Sh = (t, e = 500) => {
        let n = "";
        const i = t.parentOffset;
        return t.parent.nodesBetween(Math.max(0, i - e), i, (r, s, o, a) => {
          var l, c;
          const u = ((c = (l = r.type.spec).toText) == null ? void 0 : c.call(l, {
            node: r,
            pos: s,
            parent: o,
            index: a
          })) || r.textContent || "%leaf%";
          n += r.isAtom && !r.isText ? u : u.slice(0, Math.max(0, i - s));
        }), n;
      }, HSh = (t, e) => {
        const {
          $from: n,
          $to: i,
          $anchor: r
        } = t.selection;
        if (e) {
          const s = w3r(a => a.type.name === e)(t.selection);
          if (!s) return !1;
          const o = t.doc.resolve(s.pos + 1);
          return r.pos + 1 === o.end();
        }
        return !(i.parentOffset < i.parent.nodeSize - 2 || n.pos !== i.pos);
      }, WSh = t => {
        const {
          $from: e,
          $to: n
        } = t.selection;
        return !(e.parentOffset > 0 || e.pos !== n.pos);
      }, Doa = class Muy {
        constructor(e) {
          this.position = e;
        }
        static fromJSON(e) {
          return new Muy(e.position);
        }
        toJSON() {
          return {
            position: this.position
          };
        }
      }, GSh = (t, e = {}) => ({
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
          l = kit(t, i.schema);
        if (r) if (o) {
          const c = M1h(i, l);
          n.addStoredMark(l.create({
            ...c,
            ...e
          }));
        } else a.forEach(c => {
          const u = c.$from.pos,
            d = c.$to.pos;
          i.doc.nodesBetween(u, d, (h, p) => {
            const f = Math.max(p, u),
              g = Math.min(p + h.nodeSize, d);
            h.marks.find(b => b.type === l) ? h.marks.forEach(b => {
              l === b.type && n.addMark(f, g, l.create({
                ...b.attrs,
                ...e
              }));
            }) : n.addMark(f, g, l.create(e));
          });
        });
        return F01(i, n, l);
      }, qSh = (t, e) => ({
        tr: n
      }) => (n.setMeta(t, e), !0), zSh = (t, e = {}) => ({
        state: n,
        dispatch: i,
        chain: r
      }) => {
        const s = Oz(t, n.schema);
        let o;
        return n.selection.$anchor.sameParent(n.selection.$head) && (o = n.selection.$anchor.parent.attrs), s.isTextblock ? r().command(({
          commands: a
        }) => Xbh(s, {
          ...o,
          ...e
        })(n) ? !0 : a.clearNodes()).command(({
          state: a
        }) => Xbh(s, {
          ...o,
          ...e
        })(a, i)).run() : (console.warn('[tiptap warn]: Currently "setNode()" only supports text block nodes.'), !1);
      }, VSh = t => ({
        tr: e,
        dispatch: n
      }) => {
        if (n) {
          const {
              doc: i
            } = e,
            r = wit(t, 0, i.content.size),
            s = O1.create(i, r);
          e.setSelection(s);
        }
        return !0;
      }, KSh = (t, e) => ({
        tr: n,
        state: i,
        dispatch: r
      }) => {
        const {
          selection: s
        } = i;
        let o, a;
        return typeof e == "number" ? (o = e, a = e) : e && "from" in e && "to" in e ? (o = e.from, a = e.to) : (o = s.from, a = s.to), r && n.doc.nodesBetween(o, a, (l, c) => {
          l.isText || n.setNodeMarkup(c, void 0, {
            ...l.attrs,
            dir: t
          });
        }), !0;
      }, YSh = t => ({
        tr: e,
        dispatch: n
      }) => {
        if (n) {
          const {
              doc: i
            } = e,
            {
              from: r,
              to: s
            } = typeof t == "number" ? {
              from: t,
              to: t
            } : t,
            o = r_.atStart(i).from,
            a = r_.atEnd(i).to,
            l = wit(r, o, a),
            c = wit(s, o, a),
            u = r_.create(i, l, c);
          e.setSelection(u);
        }
        return !0;
      }, XSh = t => ({
        state: e,
        dispatch: n
      }) => {
        const i = Oz(t, e.schema);
        return JS1(i)(e, n);
      }, QSh = ({
        keepMarks: t = !0
      } = {}) => ({
        tr: e,
        state: n,
        dispatch: i,
        editor: r
      }) => {
        const {
            selection: s,
            doc: o
          } = e,
          {
            $from: a,
            $to: l
          } = s,
          c = r.extensionManager.attributes,
          u = T3r(c, a.node().type.name, a.node().attrs);
        if (s instanceof O1 && s.node.isBlock) return !a.parentOffset || !dit(o, a.pos) ? !1 : (i && (t && K1h(n, r.extensionManager.splittableMarks), e.split(a.pos).scrollIntoView()), !0);
        if (!a.parent.isBlock) return !1;
        const d = l.parentOffset === l.parent.content.size,
          h = a.depth === 0 ? void 0 : C01(a.node(-1).contentMatchAt(a.indexAfter(-1)));
        let p = d && h ? [{
            type: h,
            attrs: u
          }] : void 0,
          f = dit(e.doc, e.mapping.map(a.pos), 1, p);
        if (!p && !f && dit(e.doc, e.mapping.map(a.pos), 1, h ? [{
          type: h
        }] : void 0) && (f = !0, p = h ? [{
          type: h,
          attrs: u
        }] : void 0), i) {
          if (f && (s instanceof r_ && e.deleteSelection(), e.split(e.mapping.map(a.pos), 1, p), h && !d && !a.parentOffset && a.parent.type !== h)) {
            const g = e.mapping.map(a.before()),
              _ = e.doc.resolve(g);
            a.node(-1).canReplaceWith(_.index(), _.index() + 1, h) && e.setNodeMarkup(e.mapping.map(a.before()), h);
          }
          t && K1h(n, r.extensionManager.splittableMarks), e.scrollIntoView();
        }
        return f;
      }, ZSh = (t, e = {}) => ({
        tr: n,
        state: i,
        dispatch: r,
        editor: s
      }) => {
        var o;
        const a = Oz(t, i.schema),
          {
            $from: l,
            $to: c
          } = i.selection,
          u = i.selection.node;
        if (u && u.isBlock || l.depth < 2 || !l.sameParent(c)) return !1;
        const d = l.node(-1);
        if (d.type !== a) return !1;
        const h = s.extensionManager.attributes;
        if (l.parent.content.size === 0 && l.node(-1).childCount === l.indexAfter(-1)) {
          if (l.depth === 2 || l.node(-3).type !== a || l.index(-2) !== l.node(-2).childCount - 1) return !1;
          if (r) {
            let b = xp.empty;
            const y = l.index(-1) ? 1 : l.index(-2) ? 2 : 3;
            for (let A = l.depth - y; A >= l.depth - 3; A -= 1) b = xp.from(l.node(A).copy(b));
            const S = l.indexAfter(-1) < l.node(-2).childCount ? 1 : l.indexAfter(-2) < l.node(-3).childCount ? 2 : 3,
              k = {
                ...T3r(h, l.node().type.name, l.node().attrs),
                ...e
              },
              w = ((o = a.contentMatch.defaultType) == null ? void 0 : o.createAndFill(k)) || void 0;
            b = b.append(xp.from(a.createAndFill(null, w) || void 0));
            const T = l.before(l.depth - (y - 1));
            n.replace(T, l.after(-S), new Eg(b, 4 - y, 0));
            let I = -1;
            n.doc.nodesBetween(T, n.doc.content.size, (A, P) => {
              if (I > -1) return !1;
              A.isTextblock && A.content.size === 0 && (I = P + 1);
            }), I > -1 && n.setSelection(r_.near(n.doc.resolve(I))), n.scrollIntoView();
          }
          return !0;
        }
        const p = c.pos === l.end() ? d.contentMatchAt(0).defaultType : null,
          f = {
            ...T3r(h, d.type.name, d.attrs),
            ...e
          },
          g = {
            ...T3r(h, l.node().type.name, l.node().attrs),
            ...e
          };
        n.delete(l.pos, c.pos);
        const _ = p ? [{
          type: a,
          attrs: f
        }, {
          type: p,
          attrs: g
        }] : [{
          type: a,
          attrs: f
        }];
        if (!dit(n.doc, l.pos, 2)) return !1;
        if (r) {
          const {
              selection: b,
              storedMarks: y
            } = i,
            {
              splittableMarks: S
            } = s.extensionManager,
            k = y || b.$to.parentOffset && b.$from.marks();
          if (n.split(l.pos, 2, _).scrollIntoView(), !k || !r) return !0;
          const w = k.filter(T => S.includes(T.type.name));
          n.ensureMarks(w);
        }
        return !0;
      }, A3r = (t, e) => {
        const n = w3r(o => o.type === e)(t.selection);
        if (!n) return !0;
        const i = t.doc.resolve(Math.max(0, n.pos - 1)).before(n.depth);
        if (i === void 0) return !0;
        const r = t.doc.nodeAt(i);
        return n.node.type === r?.type && bSt(t.doc, n.pos) && t.join(n.pos), !0;
      }, R3r = (t, e) => {
        const n = w3r(o => o.type === e)(t.selection);
        if (!n) return !0;
        const i = t.doc.resolve(n.start).after(n.depth);
        if (i === void 0) return !0;
        const r = t.doc.nodeAt(i);
        return n.node.type === r?.type && bSt(t.doc, i) && t.join(i), !0;
      }, JSh = (t, e, n, i = {}) => ({
        editor: r,
        tr: s,
        state: o,
        dispatch: a,
        chain: l,
        commands: c,
        can: u
      }) => {
        const {
            extensions: d,
            splittableMarks: h
          } = r.extensionManager,
          p = Oz(t, o.schema),
          f = Oz(e, o.schema),
          {
            selection: g,
            storedMarks: _
          } = o,
          {
            $from: b,
            $to: y
          } = g,
          S = b.blockRange(y),
          k = _ || g.$to.parentOffset && g.$from.marks();
        if (!S) return !1;
        const w = w3r(T => z1h(T.type.name, d))(g);
        if (S.depth >= 1 && w && S.depth - w.depth <= 1) {
          if (w.node.type === p) return c.liftListItem(f);
          if (z1h(w.node.type.name, d) && p.validContent(w.node.content) && a) return l().command(() => (s.setNodeMarkup(w.pos, p), !0)).command(() => A3r(s, p)).command(() => R3r(s, p)).run();
        }
        return !n || !k || !a ? l().command(() => u().wrapInList(p, i) ? !0 : c.clearNodes()).wrapInList(p, i).command(() => A3r(s, p)).command(() => R3r(s, p)).run() : l().command(() => {
          const T = u().wrapInList(p, i),
            I = k.filter(A => h.includes(A.type.name));
          return s.ensureMarks(I), T ? !0 : c.clearNodes();
        }).wrapInList(p, i).command(() => A3r(s, p)).command(() => R3r(s, p)).run();
      }, ekh = (t, e = {}, n = {}) => ({
        state: i,
        commands: r
      }) => {
        const {
            extendEmptyMarkRange: s = !1
          } = n,
          o = kit(t, i.schema);
        return Eoa(i, o, e) ? r.unsetMark(o, {
          extendEmptyMarkRange: s
        }) : r.setMark(o, e);
      }, tkh = (t, e, n = {}) => ({
        state: i,
        commands: r
      }) => {
        const s = Oz(t, i.schema),
          o = Oz(e, i.schema),
          a = MSt(i, s, n);
        let l;
        return i.selection.$anchor.sameParent(i.selection.$head) && (l = i.selection.$anchor.parent.attrs), a ? r.setNode(o, l) : r.setNode(s, {
          ...l,
          ...n
        });
      }, nkh = (t, e = {}) => ({
        state: n,
        commands: i
      }) => {
        const r = Oz(t, n.schema);
        return MSt(n, r, e) ? i.lift(r) : i.wrapIn(r, e);
      }, ikh = () => ({
        state: t,
        dispatch: e
      }) => {
        const n = t.plugins;
        for (let i = 0; i < n.length; i += 1) {
          const r = n[i];
          let s;
          if (r.spec.isInputRules && (s = r.getState(t))) {
            if (e) {
              const o = t.tr,
                a = s.transform;
              for (let l = a.steps.length - 1; l >= 0; l -= 1) o.step(a.steps[l].invert(a.docs[l]));
              if (s.text) {
                const l = o.doc.resolve(s.from).marks();
                o.replaceWith(s.from, s.to, t.schema.text(s.text, l));
              } else o.delete(s.from, s.to);
            }
            return !0;
          }
        }
        return !1;
      }, rkh = () => ({
        tr: t,
        dispatch: e
      }) => {
        const {
            selection: n
          } = t,
          {
            empty: i,
            ranges: r
          } = n;
        return i || e && r.forEach(s => {
          t.removeMark(s.$from.pos, s.$to.pos);
        }), !0;
      }, skh = (t, e = {}) => ({
        tr: n,
        state: i,
        dispatch: r
      }) => {
        var s;
        const {
            extendEmptyMarkRange: o = !1
          } = e,
          {
            selection: a
          } = n,
          l = kit(t, i.schema),
          {
            $from: c,
            empty: u,
            ranges: d
          } = a;
        if (!r) return !0;
        if (u && o) {
          let {
            from: h,
            to: p
          } = a;
          const f = (s = c.marks().find(_ => _.type === l)) == null ? void 0 : s.attrs,
            g = Mdi(c, l, f);
          g && (h = g.from, p = g.to), n.removeMark(h, p, l);
        } else d.forEach(h => {
          n.removeMark(h.$from.pos, h.$to.pos, l);
        });
        return n.removeStoredMark(l), !0;
      }, okh = t => ({
        tr: e,
        state: n,
        dispatch: i
      }) => {
        const {
          selection: r
        } = n;
        let s, o;
        return typeof t == "number" ? (s = t, o = t) : t && "from" in t && "to" in t ? (s = t.from, o = t.to) : (s = r.from, o = r.to), i && e.doc.nodesBetween(s, o, (a, l) => {
          if (a.isText) return;
          const c = {
            ...a.attrs
          };
          delete c.dir, e.setNodeMarkup(l, void 0, c);
        }), !0;
      }, akh = (t, e = {}) => ({
        tr: n,
        state: i,
        dispatch: r
      }) => {
        let s = null,
          o = null;
        const a = k3r(typeof t == "string" ? t : t.name, i.schema);
        if (!a) return !1;
        a === "node" && (s = Oz(t, i.schema)), a === "mark" && (o = kit(t, i.schema));
        let l = !1;
        return n.selection.ranges.forEach(c => {
          const u = c.$from.pos,
            d = c.$to.pos;
          let h, p, f, g;
          n.selection.empty ? i.doc.nodesBetween(u, d, (_, b) => {
            s && s === _.type && (l = !0, f = Math.max(b, u), g = Math.min(b + _.nodeSize, d), h = b, p = _);
          }) : i.doc.nodesBetween(u, d, (_, b) => {
            b < u && s && s === _.type && (l = !0, f = Math.max(b, u), g = Math.min(b + _.nodeSize, d), h = b, p = _), b >= u && b <= d && (s && s === _.type && (l = !0, r && n.setNodeMarkup(b, void 0, {
              ..._.attrs,
              ...e
            })), o && _.marks.length && _.marks.forEach(y => {
              if (o === y.type && (l = !0, r)) {
                const S = Math.max(b, u),
                  k = Math.min(b + _.nodeSize, d);
                n.addMark(S, k, o.create({
                  ...y.attrs,
                  ...e
                }));
              }
            }));
          }), p && (h !== void 0 && r && n.setNodeMarkup(h, void 0, {
            ...p.attrs,
            ...e
          }), o && p.marks.length && p.marks.forEach(_ => {
            o === _.type && r && n.addMark(f, g, o.create({
              ..._.attrs,
              ...e
            }));
          }));
        }), l;
      }, lkh = (t, e = {}) => ({
        state: n,
        dispatch: i
      }) => {
        const r = Oz(t, n.schema);
        return qS1(r, e)(n, i);
      }, ckh = (t, e = {}) => ({
        state: n,
        dispatch: i
      }) => {
        const r = Oz(t, n.schema);
        return VS1(r, e)(n, i);
      }, ukh = class {
        constructor() {
          this.callbacks = {};
        }
        on(t, e) {
          return this.callbacks[t] || (this.callbacks[t] = []), this.callbacks[t].push(e), this;
        }
        emit(t, ...e) {
          const n = this.callbacks[t];
          return n && n.forEach(i => i.apply(this, e)), this;
        }
        off(t, e) {
          const n = this.callbacks[t];
          return n && (e ? this.callbacks[t] = n.filter(i => i !== e) : delete this.callbacks[t]), this;
        }
        once(t, e) {
          const n = (...i) => {
            this.off(t, n), e.apply(this, i);
          };
          return this.on(t, n);
        }
        removeAllListeners() {
          this.callbacks = {};
        }
      }, Bdi = class {
        constructor(t) {
          var e;
          this.find = t.find, this.handler = t.handler, this.undoable = (e = t.undoable) != null ? e : !0;
        }
      }, dkh = (t, e) => {
        if (voa(e)) return e.exec(t);
        const n = e(t);
        if (!n) return null;
        const i = [n.text];
        return i.index = n.index, i.input = t, i.data = n.data, n.replaceWith && (n.text.includes(n.replaceWith) || console.warn('[tiptap warn]: "inputRuleMatch.replaceWith" must be part of "inputRuleMatch.text".'), i.push(n.replaceWith)), i;
      }, P3r = class {
        constructor(t = {}) {
          this.type = "extendable", this.parent = null, this.child = null, this.name = "", this.config = {
            name: this.name
          }, this.config = {
            ...this.config,
            ...t
          }, this.name = this.config.name;
        }
        get options() {
          return {
            ...(V3(Lb(this, "addOptions", {
              name: this.name
            })) || {})
          };
        }
        get storage() {
          return {
            ...(V3(Lb(this, "addStorage", {
              name: this.name,
              options: this.options
            })) || {})
          };
        }
        configure(t = {}) {
          const e = this.extend({
            ...this.config,
            addOptions: () => Y1h(this.options, t)
          });
          return e.name = this.name, e.parent = this.parent, e;
        }
        extend(t = {}) {
          const e = new this.constructor({
            ...this.config,
            ...t
          });
          return e.parent = this, this.child = e, e.name = "name" in t ? t.name : e.parent.name, e;
        }
      }