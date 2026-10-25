I(), Jt(), cw(), eF(), f$(), jg(), tg(), z1i(), sG(), gXe(), NV(), $U(), Y1i(), GU(), zo(), br(), gn(), Si(), Ar(), lc(), Ct(), Ky(), we(), mA(), iYg(), ut(), Ff(), Ya(), gS(), lrl = class extends vve {
        constructor(e) {
          super(e.elements.map(t => t.element)), this.data = e;
        }
        set context(e) {
          this.data.context = e;
        }
        get context() {
          return this.data.context;
        }
      }, url = class {
        constructor(e, t) {
          this.modelProvider = e, this.dnd = t, this.disposables = new We(), this.autoExpandDisposable = this.disposables.add(new on());
        }
        getDragURI(e) {
          return this.dnd.getDragURI(e.element);
        }
        getDragLabel(e, t) {
          if (this.dnd.getDragLabel) return this.dnd.getDragLabel(e.map(n => n.element), t);
        }
        onDragStart(e, t) {
          this.dnd.onDragStart?.(dps(e), t);
        }
        onDragOver(e, t, n, i, r, s = !0) {
          const o = this.dnd.onDragOver(dps(e), t && t.element, n, i, r),
            a = this.autoExpandNode !== t;
          if (a && (this.autoExpandDisposable.clear(), this.autoExpandNode = t), typeof t > "u") return o;
          if (a && typeof o != "boolean" && o.autoExpand && (this.autoExpandDisposable.value = nl(() => {
            const p = this.modelProvider(),
              g = p.getNodeLocation(t);
            p.isCollapsed(g) && p.setCollapsed(g, !1), this.autoExpandNode = void 0;
          }, 500)), typeof o == "boolean" || !o.accept || typeof o.bubble > "u" || o.feedback) {
            if (!s) {
              const p = typeof o == "boolean" ? o : o.accept,
                g = typeof o == "boolean" ? void 0 : o.effect;
              return {
                accept: p,
                effect: g,
                feedback: [n]
              };
            }
            return o;
          }
          if (o.bubble === 1) {
            const p = this.modelProvider(),
              g = p.getNodeLocation(t),
              f = p.getParentNodeLocation(g),
              v = p.getNode(f),
              b = f && p.getListIndex(f);
            return this.onDragOver(e, v, b, i, r, !1);
          }
          const c = this.modelProvider(),
            l = c.getNodeLocation(t),
            u = c.getListIndex(l),
            h = c.getListRenderCount(l);
          return {
            ...o,
            feedback: s$(u, u + h)
          };
        }
        drop(e, t, n, i, r) {
          this.autoExpandDisposable.clear(), this.autoExpandNode = void 0, this.dnd.drop(dps(e), t && t.element, n, i, r);
        }
        onDragEnd(e) {
          this.dnd.onDragEnd?.(e);
        }
        dispose() {
          this.disposables.dispose(), this.dnd.dispose();
        }
      }, Z1i = class {
        constructor(e) {
          this.delegate = e;
        }
        getHeight(e) {
          return this.delegate.getHeight(e.element);
        }
        getTemplateId(e) {
          return this.delegate.getTemplateId(e.element);
        }
        hasDynamicHeight(e) {
          return !!this.delegate.hasDynamicHeight && this.delegate.hasDynamicHeight(e.element);
        }
        setDynamicHeight(e, t) {
          this.delegate.setDynamicHeight?.(e.element, t);
        }
      }, hps = class vPr {
        static lift(t) {
          return t instanceof vPr ? t : new vPr(t);
        }
        static empty(t = 0) {
          return new vPr({
            focus: [],
            selection: [],
            expanded: Object.create(null),
            scrollTop: t
          });
        }
        constructor(t) {
          if (this.focus = new Set(t.focus), this.selection = new Set(t.selection), t.expanded instanceof Array) {
            this.expanded = Object.create(null);
            for (const n of t.expanded) this.expanded[n] = 1;
          } else this.expanded = t.expanded;
          this.expanded = t.expanded, this.scrollTop = t.scrollTop;
        }
        toJSON() {
          return {
            focus: Array.from(this.focus),
            selection: Array.from(this.selection),
            expanded: this.expanded,
            scrollTop: this.scrollTop
          };
        }
      }, gvt = (e => (e.None = "none", e.OnHover = "onHover", e.Always = "always", e))(gvt || {}), drl = class {
        constructor(e, t = []) {
          this._elements = t, this.disposables = new We(), this.onDidChange = It.forEach(e, n => this._elements = n, this.disposables);
        }
        get elements() {
          return this._elements;
        }
        dispose() {
          this.disposables.dispose();
        }
      }, pps = class mUa {
        constructor(t, n, i, r, s, o = {}) {
          this.renderer = t, this.model = n, this.activeNodes = r, this.renderedIndentGuides = s, this.renderedElements = new Map(), this.renderedNodes = new Map(), this.indent = mUa.DefaultIndent, this.hideTwistiesOfChildlessElements = !1, this.shouldRenderIndentGuides = !1, this.activeIndentNodes = new Set(), this.disposables = new We(), this.indentGuidesDisposable = this.disposables.add(new on()), this.templateId = t.templateId, this.updateOptions(o), It.map(i, a => a.node)(this.onDidChangeNodeTwistieState, this, this.disposables), t.onDidChangeTwistieState?.(this.onDidChangeTwistieState, this, this.disposables);
        }
        updateOptions(t = {}) {
          if (typeof t.indent < "u") {
            const n = H_(t.indent, 0, 40);
            if (n !== this.indent) {
              this.indent = n;
              for (const [i, r] of this.renderedNodes) this.renderTreeElement(i, r);
            }
          }
          if (typeof t.renderIndentGuides < "u") {
            const n = t.renderIndentGuides !== "none";
            if (n !== this.shouldRenderIndentGuides) {
              this.shouldRenderIndentGuides = n;
              for (const [i, r] of this.renderedNodes) this._renderIndentGuides(i, r);
              if (this.indentGuidesDisposable.clear(), n) {
                const i = new We();
                this.activeNodes.onDidChange(this._onDidChangeActiveNodes, this, i), this.indentGuidesDisposable.value = i, this._onDidChangeActiveNodes(this.activeNodes.elements);
              }
            }
          }
          typeof t.hideTwistiesOfChildlessElements < "u" && (this.hideTwistiesOfChildlessElements = t.hideTwistiesOfChildlessElements);
        }
        renderTemplate(t) {
          const n = Ze(t, ze(".monaco-tl-row")),
            i = Ze(n, ze(".monaco-tl-indent")),
            r = Ze(n, ze(".monaco-tl-twistie")),
            s = Ze(n, ze(".monaco-tl-contents")),
            o = this.renderer.renderTemplate(s);
          return {
            container: t,
            indent: i,
            twistie: r,
            indentGuidesDisposable: Ee.None,
            templateData: o
          };
        }
        renderElement(t, n, i, r) {
          this.renderedNodes.set(t, i), this.renderedElements.set(t.element, t), this.renderTreeElement(t, i), this.renderer.renderElement(t, n, i.templateData, r);
        }
        disposeElement(t, n, i, r) {
          i.indentGuidesDisposable.dispose(), this.renderer.disposeElement?.(t, n, i.templateData, r), typeof r == "number" && (this.renderedNodes.delete(t), this.renderedElements.delete(t.element));
        }
        disposeTemplate(t) {
          this.renderer.disposeTemplate(t.templateData);
        }
        onDidChangeTwistieState(t) {
          const n = this.renderedElements.get(t);
          n && this.onDidChangeNodeTwistieState(n);
        }
        onDidChangeNodeTwistieState(t) {
          const n = this.renderedNodes.get(t);
          n && (this._onDidChangeActiveNodes(this.activeNodes.elements), this.renderTreeElement(t, n));
        }
        renderTreeElement(t, n) {
          const i = mUa.DefaultIndent + (t.depth - 1) * this.indent;
          n.twistie.style.paddingLeft = `${i}px`, n.indent.style.width = `${i + this.indent - 16}px`, t.collapsible ? n.container.setAttribute("aria-expanded", String(!t.collapsed)) : n.container.removeAttribute("aria-expanded"), n.twistie.classList.remove(...Ft.asClassNameArray(Oe.treeItemExpanded));
          let r = !1;
          this.renderer.renderTwistie && (r = this.renderer.renderTwistie(t.element, n.twistie)), t.collapsible && (!this.hideTwistiesOfChildlessElements || t.visibleChildrenCount > 0) ? (r || n.twistie.classList.add(...Ft.asClassNameArray(Oe.treeItemExpanded)), n.twistie.classList.add("collapsible"), n.twistie.classList.toggle("collapsed", t.collapsed)) : n.twistie.classList.remove("collapsible", "collapsed"), this._renderIndentGuides(t, n);
        }
        _renderIndentGuides(t, n) {
          if (Hd(n.indent), n.indentGuidesDisposable.dispose(), !this.shouldRenderIndentGuides) return;
          const i = new We();
          for (;;) {
            const r = this.model.getNodeLocation(t),
              s = this.model.getParentNodeLocation(r);
            if (!s) break;
            const o = this.model.getNode(s),
              a = ze(".indent-guide", {
                style: `width: ${this.indent}px`
              });
            this.activeIndentNodes.has(o) && a.classList.add("active"), n.indent.childElementCount === 0 ? n.indent.appendChild(a) : n.indent.insertBefore(a, n.indent.firstElementChild), this.renderedIndentGuides.add(o, a), i.add(en(() => this.renderedIndentGuides.delete(o, a))), t = o;
          }
          n.indentGuidesDisposable = i;
        }
        _onDidChangeActiveNodes(t) {
          if (!this.shouldRenderIndentGuides) return;
          const n = new Set();
          t.forEach(i => {
            const r = this.model.getNodeLocation(i);
            try {
              const s = this.model.getParentNodeLocation(r);
              i.collapsible && i.children.length > 0 && !i.collapsed ? n.add(i) : s && n.add(this.model.getNode(s));
            } catch {}
          }), this.activeIndentNodes.forEach(i => {
            n.has(i) || this.renderedIndentGuides.forEach(i, r => r.classList.remove("active"));
          }), n.forEach(i => {
            this.activeIndentNodes.has(i) || this.renderedIndentGuides.forEach(i, r => r.classList.add("active"));
          }), this.activeIndentNodes = n;
        }
        dispose() {
          this.renderedNodes.clear(), this.renderedElements.clear(), Oo(this.disposables);
        }
      }, pps.DefaultIndent = 8, hrl = pps, mps = class {
        constructor(e, t, n) {
          this._keyboardNavigationLabelProvider = e, this._filter = t, this._defaultFindVisibility = n, this._totalCount = 0, this._matchCount = 0, this._findMatchType = 0, this._findMode = 0, this._pattern = "", this._lowercasePattern = "", this.disposables = new We();
        }
        get totalCount() {
          return this._totalCount;
        }
        get matchCount() {
          return this._matchCount;
        }
        set findMatchType(e) {
          this._findMatchType = e;
        }
        get findMatchType() {
          return this._findMatchType;
        }
        set findMode(e) {
          this._findMode = e;
        }
        get findMode() {
          return this._findMode;
        }
        set pattern(e) {
          this._pattern = e, this._lowercasePattern = e.toLowerCase();
        }
        filter(e, t) {
          let n = 1;
          if (this._filter) {
            const s = this._filter.filter(e, t);
            if (typeof s == "boolean" ? n = s ? 1 : 0 : _kn(s) ? n = mvt(s.visibility) : n = s, n === 0) return !1;
          }
          if (this._totalCount++, !this._pattern) return this._matchCount++, {
            data: LV.Default,
            visibility: n
          };
          const i = this._keyboardNavigationLabelProvider.getKeyboardNavigationLabel(e),
            r = Array.isArray(i) ? i : [i];
          for (const s of r) {
            const o = s && s.toString();
            if (typeof o > "u") return {
              data: LV.Default,
              visibility: n
            };
            let a;
            if (this._findMatchType === 1 ? a = sYg(this._lowercasePattern, o.toLowerCase()) : a = l6e(this._pattern, this._lowercasePattern, 0, o, o.toLowerCase(), 0, {
              firstMatchCanBeWeak: !0,
              boostFullMatch: !0
            }), a) return this._matchCount++, r.length === 1 ? {
              data: a,
              visibility: n
            } : {
              data: {
                label: o,
                score: a
              },
              visibility: n
            };
          }
          return this._findMode === 1 ? typeof this._defaultFindVisibility == "number" ? this._defaultFindVisibility : this._defaultFindVisibility ? this._defaultFindVisibility(e) : 2 : {
            data: LV.Default,
            visibility: n
          };
        }
        reset() {
          this._totalCount = 0, this._matchCount = 0;
        }
        dispose() {
          Oo(this.disposables);
        }
      }, prl = class extends z3 {
        constructor(e, t, n) {
          super({
            icon: e.icon,
            title: e.title,
            isChecked: e.isChecked,
            inputActiveOptionBorder: t.inputActiveOptionBorder,
            inputActiveOptionForeground: t.inputActiveOptionForeground,
            inputActiveOptionBackground: t.inputActiveOptionBackground,
            hoverDelegate: n
          }), this.id = e.id;
        }
      }, mrl = class {
        constructor(e) {
          this.stateMap = new Map(e.map(t => [t.id, {
            ...t
          }]));
        }
        states() {
          return Array.from(this.stateMap.values());
        }
        get(e) {
          const t = this.stateMap.get(e);
          if (t === void 0) throw new Error(`No state found for toggle id ${e}`);
          return t.isChecked;
        }
        set(e, t) {
          const n = this.stateMap.get(e);
          if (n === void 0) throw new Error(`No state found for toggle id ${e}`);
          return n.isChecked === t ? !1 : (n.isChecked = t, !0);
        }
      }, grl = {
        inputBoxStyles: rrl,
        toggleStyles: d9t,
        listFilterWidgetBackground: void 0,
        listFilterWidgetNoMatchesOutline: void 0,
        listFilterWidgetOutline: void 0,
        listFilterWidgetShadow: void 0
      }, D6 = (e => (e[e.Highlight = 0] = "Highlight", e[e.Filter = 1] = "Filter", e))(D6 || {}), OXe = (e => (e[e.Fuzzy = 0] = "Fuzzy", e[e.Contiguous = 1] = "Contiguous", e))(OXe || {}), frl = class extends Ee {
        constructor(e, t, n, i, r = [], s) {
          super(), this.tree = t, this.elements = _u(".monaco-tree-type-filter", [_u(".monaco-tree-type-filter-input@findInput"), _u(".monaco-tree-type-filter-actionbar@actionbar")]), this.toggles = [], this._onDidDisable = this._register(new be()), this.onDidDisable = this._onDidDisable.event, e.appendChild(this.elements.root), this._register(en(() => this.elements.root.remove()));
          const o = s?.styles ?? grl;
          o.listFilterWidgetBackground && (this.elements.root.style.backgroundColor = o.listFilterWidgetBackground), o.listFilterWidgetShadow && (this.elements.root.style.boxShadow = `0 0 8px 2px ${o.listFilterWidgetShadow}`);
          const a = this._register(PV());
          this.toggles = r.map(p => this._register(new prl(p, o.toggleStyles, a))), this.onDidToggleChange = It.any(...this.toggles.map(p => It.map(p.onChange, () => ({
            id: p.id,
            isChecked: p.checked
          }))));
          const c = s?.history || [];
          this.findInput = this._register(new g9t(this.elements.findInput, n, {
            label: k(31, null),
            placeholder: i,
            additionalToggles: this.toggles,
            showCommonFindToggles: !1,
            inputBoxStyles: o.inputBoxStyles,
            toggleStyles: o.toggleStyles,
            history: new Set(c)
          })), this.actionbar = this._register(new pm(this.elements.actionbar));
          const l = this._register(new _p(this.findInput.inputBox.inputElement, "keydown")),
            u = It.chain(l.event, p => p.map(g => new Cu(g)));
          this._register(u(p => {
            if (p.equals(3)) {
              p.preventDefault(), p.stopPropagation(), this.findInput.inputBox.addToHistory(), this.tree.domFocus();
              return;
            }
            if (p.equals(18)) {
              p.preventDefault(), p.stopPropagation(), this.findInput.inputBox.isAtLastInHistory() || this.findInput.inputBox.isNowhereInHistory() ? (this.findInput.inputBox.addToHistory(), this.tree.domFocus()) : this.findInput.inputBox.showNextValue();
              return;
            }
            if (p.equals(16)) {
              p.preventDefault(), p.stopPropagation(), this.findInput.inputBox.showPreviousValue();
              return;
            }
          }));
          const h = this._register(new dr("close", k(32, null), "codicon codicon-close", !0, () => this.dispose()));
          this.actionbar.push(h, {
            icon: !0,
            label: !1
          }), this.onDidChangeValue = this.findInput.onDidChange;
        }
        get value() {
          return this.findInput.inputBox.value;
        }
        set value(e) {
          this.findInput.inputBox.value = e;
        }
        setToggleState(e, t) {
          const n = this.toggles.find(i => i.id === e);
          n && (n.checked = t);
        }
        setPlaceHolder(e) {
          this.findInput.inputBox.setPlaceHolder(e);
        }
        getHistory() {
          return this.findInput.inputBox.getHistory();
        }
        focus() {
          this.findInput.focus();
        }
        select() {
          this.findInput.select(), this.findInput.inputBox.addToHistory(!0);
        }
        showMessage(e) {
          this.findInput.showMessage(e);
        }
        clearMessage() {
          this.findInput.clearMessage();
        }
        async dispose() {
          this._onDidDisable.fire(), this.elements.root.classList.add("disabled"), await $l(300), super.dispose();
        }
      }, vrl = class {
        constructor(e, t, n, i = {}) {
          this.tree = e, this.filter = t, this.contextViewProvider = n, this.options = i, this._pattern = "", this.previousPattern = "", this._onDidChangePattern = new be(), this.onDidChangePattern = this._onDidChangePattern.event, this._onDidChangeOpenState = new be(), this.onDidChangeOpenState = this._onDidChangeOpenState.event, this.enabledDisposables = new We(), this.disposables = new We(), this.toggles = new mrl(i.toggles ?? []), this._placeholder = i.placeholder ?? k(33, null);
        }
        get pattern() {
          return this._pattern;
        }
        get placeholder() {
          return this._placeholder;
        }
        set placeholder(e) {
          this._placeholder = e, this.widget?.setPlaceHolder(e);
        }
        isOpened() {
          return !!this.widget;
        }
        open() {
          if (this.widget) {
            this.widget.focus(), this.widget.select();
            return;
          }
          this.tree.updateOptions({
            paddingTop: 30
          }), this.widget = new frl(this.tree.getHTMLElement(), this.tree, this.contextViewProvider, this.placeholder, this.toggles.states(), {
            ...this.options,
            history: this._history
          }), this.enabledDisposables.add(this.widget), this.widget.onDidChangeValue(this.onDidChangeValue, this, this.enabledDisposables), this.widget.onDidDisable(this.close, this, this.enabledDisposables), this.widget.onDidToggleChange(this.onDidToggleChange, this, this.enabledDisposables), this.widget.focus(), this.widget.value = this.previousPattern, this.widget.select(), this._onDidChangeOpenState.fire(!0);
        }
        close() {
          this.widget && (this.tree.updateOptions({
            paddingTop: 0
          }), this._history = this.widget.getHistory(), this.widget = void 0, this.enabledDisposables.clear(), this.previousPattern = this.pattern, this.onDidChangeValue(""), this.tree.domFocus(), this._onDidChangeOpenState.fire(!1));
        }
        onDidChangeValue(e) {
          this._pattern = e, this._onDidChangePattern.fire(e), this.filter.pattern = e, this.applyPattern(e);
        }
        onDidToggleChange(e) {
          this.toggles.set(e.id, e.isChecked);
        }
        updateToggleState(e, t) {
          this.toggles.set(e, t), this.widget?.setToggleState(e, t);
        }
        renderMessage(e, t) {
          e ? this.tree.options.showNotFoundMessage ?? !0 ? this.widget?.showMessage({
            type: 2,
            content: t ?? k(34, null)
          }) : this.widget?.showMessage({
            type: 2
          }) : this.widget?.clearMessage();
        }
        alertResults(e) {
          Gy(e ? k(36, null, e) : k(35, null));
        }
        dispose() {
          this._history = void 0, this._onDidChangePattern.dispose(), this.enabledDisposables.dispose(), this.disposables.dispose();
        }
      }, gps = class extends vrl {
        constructor(e, t, n, i = {}) {
          const r = i.defaultFindMode ?? 0,
            s = i.defaultFindMatchType ?? 0,
            o = [{
              id: "mode",
              icon: Oe.listFilter,
              title: k(39, null),
              isChecked: r === 1
            }, {
              id: "matchType",
              icon: Oe.searchFuzzy,
              title: k(40, null),
              isChecked: s === 0
            }];
          t.findMatchType = s, t.findMode = r, super(e, t, n, {
            ...i,
            toggles: o
          }), this.filter = t, this._onDidChangeMode = new be(), this.onDidChangeMode = this._onDidChangeMode.event, this._onDidChangeMatchType = new be(), this.onDidChangeMatchType = this._onDidChangeMatchType.event, this.disposables.add(this.tree.onDidChangeModel(() => {
            this.isOpened() && (this.pattern.length !== 0 && this.tree.refilter(), this.render());
          })), this.disposables.add(this.tree.onWillRefilter(() => this.filter.reset()));
        }
        get mode() {
          return this.toggles.get("mode") ? 1 : 0;
        }
        set mode(e) {
          if (e === this.mode) return;
          const t = e === 1;
          this.updateToggleState("mode", t), this.placeholder = k(t ? 37 : 38, null), this.filter.findMode = e, this.tree.refilter(), this.render(), this._onDidChangeMode.fire(e);
        }
        get matchType() {
          return this.toggles.get("matchType") ? 0 : 1;
        }
        set matchType(e) {
          e !== this.matchType && (this.updateToggleState("matchType", e === 0), this.filter.findMatchType = e, this.tree.refilter(), this.render(), this._onDidChangeMatchType.fire(e));
        }
        updateOptions(e = {}) {
          e.defaultFindMode !== void 0 && (this.mode = e.defaultFindMode), e.defaultFindMatchType !== void 0 && (this.matchType = e.defaultFindMatchType);
        }
        applyPattern(e) {
          this.tree.refilter(), e && this.tree.focusNext(0, !0, void 0, n => !LV.isDefault(n.filterData));
          const t = this.tree.getFocus();
          if (t.length > 0) {
            const n = t[0];
            this.tree.getRelativeTop(n) === null && this.tree.reveal(n, .5);
          }
          this.render();
        }
        shouldAllowFocus(e) {
          return !this.isOpened() || !this.pattern || this.filter.totalCount > 0 && this.filter.matchCount <= 1 ? !0 : !LV.isDefault(e.filterData);
        }
        onDidToggleChange(e) {
          e.id === "mode" ? this.mode = e.isChecked ? 1 : 0 : e.id === "matchType" && (this.matchType = e.isChecked ? 0 : 1);
        }
        render() {
          const t = this.filter.matchCount === 0 && this.filter.totalCount > 0 && this.pattern.length > 0;
          this.renderMessage(t), this.pattern.length && this.alertResults(this.filter.matchCount);
        }
      }, _rl = class {
        constructor(e = []) {
          this.stickyNodes = e;
        }
        get count() {
          return this.stickyNodes.length;
        }
        equal(e) {
          return nh(this.stickyNodes, e.stickyNodes, oYg);
        }
        contains(e) {
          return this.stickyNodes.some(t => t.node.element === e.element);
        }
        lastNodePartiallyVisible() {
          if (this.count === 0) return !1;
          const e = this.stickyNodes[this.count - 1];
          if (this.count === 1) return e.position !== 0;
          const t = this.stickyNodes[this.count - 2];
          return t.position + t.height !== e.position;
        }
        animationStateChanged(e) {
          if (!nh(this.stickyNodes, e.stickyNodes, crl) || this.count === 0) return !1;
          const t = this.stickyNodes[this.count - 1],
            n = e.stickyNodes[e.count - 1];
          return t.position !== n.position;
        }
      }, brl = class {
        constrainStickyScrollNodes(e, t, n) {
          for (let i = 0; i < e.length; i++) {
            const r = e[i];
            if (r.position + r.height > n || i >= t) return e.slice(0, i);
          }
          return e;
        }
      }, fps = class extends Ee {
        constructor(e, t, n, i, r, s = {}) {
          super(), this.tree = e, this.model = t, this.view = n, this.treeDelegate = r, this.maxWidgetViewRatio = .4;
          const o = this.validateStickySettings(s);
          this.stickyScrollMaxItemCount = o.stickyScrollMaxItemCount, this.stickyScrollDelegate = s.stickyScrollDelegate ?? new brl(), this.paddingTop = s.paddingTop ?? 0, this._widget = this._register(new yrl(n.getScrollableElement(), n, e, i, r, s.accessibilityProvider)), this.onDidChangeHasFocus = this._widget.onDidChangeHasFocus, this.onContextMenu = this._widget.onContextMenu, this._register(n.onDidScroll(() => this.update())), this._register(n.onDidChangeContentHeight(() => this.update())), this._register(e.onDidChangeCollapseState(() => this.update())), this._register(t.onDidSpliceRenderedNodes(a => {
            const c = this._widget.state;
            if (!c) return;
            if (a.deleteCount > 0 && c.stickyNodes.some(h => !this.model.has(this.model.getNodeLocation(h.node)))) {
              this.update();
              return;
            }
            c.stickyNodes.some(h => {
              const p = this.model.getListIndex(this.model.getNodeLocation(h.node));
              return p >= a.start && p < a.start + a.deleteCount && c.contains(h.node);
            }) && this._widget.rerender();
          })), this.update();
        }
        get height() {
          return this._widget.height;
        }
        get count() {
          return this._widget.count;
        }
        getNode(e) {
          return this._widget.getNode(e);
        }
        getNodeAtHeight(e) {
          let t;
          if (e === 0 ? t = this.view.firstVisibleIndex : t = this.view.indexAt(e + this.view.scrollTop), !(t < 0 || t >= this.view.length)) return this.view.element(t);
        }
        update() {
          const e = this.getNodeAtHeight(this.paddingTop);
          if (!e || this.tree.scrollTop <= this.paddingTop) {
            this._widget.setState(void 0);
            return;
          }
          const t = this.findStickyState(e);
          this._widget.setState(t);
        }
        findStickyState(e) {
          const t = [];
          let n = e,
            i = 0,
            r = this.getNextStickyNode(n, void 0, i);
          for (; r && (t.push(r), i += r.height, !(t.length <= this.stickyScrollMaxItemCount && (n = this.getNextVisibleNode(r), !n)));) r = this.getNextStickyNode(n, r.node, i);
          const s = this.constrainStickyNodes(t);
          return s.length ? new _rl(s) : void 0;
        }
        getNextVisibleNode(e) {
          return this.getNodeAtHeight(e.position + e.height);
        }
        getNextStickyNode(e, t, n) {
          const i = this.getAncestorUnderPrevious(e, t);
          if (i && !(i === e && (!this.nodeIsUncollapsedParent(e) || this.nodeTopAlignsWithStickyNodesBottom(e, n)))) return this.createStickyScrollNode(i, n);
        }
        nodeTopAlignsWithStickyNodesBottom(e, t) {
          const n = this.getNodeIndex(e),
            i = this.view.getElementTop(n),
            r = t;
          return this.view.scrollTop === i - r;
        }
        createStickyScrollNode(e, t) {
          const n = this.treeDelegate.getHeight(e),
            {
              startIndex: i,
              endIndex: r
            } = this.getNodeRange(e),
            s = this.calculateStickyNodePosition(r, t, n);
          return {
            node: e,
            position: s,
            height: n,
            startIndex: i,
            endIndex: r
          };
        }
        getAncestorUnderPrevious(e, t = void 0) {
          let n = e,
            i = this.getParentNode(n);
          for (; i;) {
            if (i === t) return n;
            n = i, i = this.getParentNode(n);
          }
          if (t === void 0) return n;
        }
        calculateStickyNodePosition(e, t, n) {
          let i = this.view.getRelativeTop(e);
          if (i === null && this.view.firstVisibleIndex === e && e + 1 < this.view.length) {
            const c = this.treeDelegate.getHeight(this.view.element(e)),
              l = this.view.getRelativeTop(e + 1);
            i = l ? l - c / this.view.renderHeight : null;
          }
          if (i === null) return t;
          const r = this.view.element(e),
            s = this.treeDelegate.getHeight(r),
            a = i * this.view.renderHeight + s;
          return t + n > a && t <= a ? a - n : t;
        }
        constrainStickyNodes(e) {
          if (e.length === 0) return [];
          const t = this.view.renderHeight * this.maxWidgetViewRatio,
            n = e[e.length - 1];
          if (e.length <= this.stickyScrollMaxItemCount && n.position + n.height <= t) return e;
          const i = this.stickyScrollDelegate.constrainStickyScrollNodes(e, this.stickyScrollMaxItemCount, t);
          if (!i.length) return [];
          const r = i[i.length - 1];
          if (i.length > this.stickyScrollMaxItemCount || r.position + r.height > t) throw new Error("stickyScrollDelegate violates constraints");
          return i;
        }
        getParentNode(e) {
          const t = this.model.getNodeLocation(e),
            n = this.model.getParentNodeLocation(t);
          return n ? this.model.getNode(n) : void 0;
        }
        nodeIsUncollapsedParent(e) {
          const t = this.model.getNodeLocation(e);
          return this.model.getListRenderCount(t) > 1;
        }
        getNodeIndex(e) {
          const t = this.model.getNodeLocation(e);
          return this.model.getListIndex(t);
        }
        getNodeRange(e) {
          const t = this.model.getNodeLocation(e),
            n = this.model.getListIndex(t);
          if (n < 0) throw new Error("Node not found in tree");
          const i = this.model.getListRenderCount(t),
            r = n + i - 1;
          return {
            startIndex: n,
            endIndex: r
          };
        }
        nodePositionTopBelowWidget(e) {
          const t = [];
          let n = this.getParentNode(e);
          for (; n;) t.push(n), n = this.getParentNode(n);
          let i = 0;
          for (let r = 0; r < t.length && r < this.stickyScrollMaxItemCount; r++) i += this.treeDelegate.getHeight(t[r]);
          return i;
        }
        getFocus() {
          return this._widget.getFocus();
        }
        domFocus() {
          this._widget.domFocus();
        }
        focusedLast() {
          return this._widget.focusedLast();
        }
        updateOptions(e = {}) {
          if (e.paddingTop !== void 0 && (this.paddingTop = e.paddingTop), e.stickyScrollMaxItemCount !== void 0) {
            const t = this.validateStickySettings(e);
            this.stickyScrollMaxItemCount !== t.stickyScrollMaxItemCount && (this.stickyScrollMaxItemCount = t.stickyScrollMaxItemCount, this.update());
          }
        }
        validateStickySettings(e) {
          let t = 7;
          return typeof e.stickyScrollMaxItemCount == "number" && (t = Math.max(e.stickyScrollMaxItemCount, 1)), {
            stickyScrollMaxItemCount: t
          };
        }
        setModel(e) {
          this.model = e;
        }
      }