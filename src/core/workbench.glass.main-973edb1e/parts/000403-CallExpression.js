E(), qn(), B3(), EZ(), voe(), iT(), FT(), rna(), Jnt(), n2r(), mRe(), N6e(), OPr(), DHe(), gu(), ho(), Xn(), vs(), na(), hu(), qt(), hF(), Ve(), aF(), Z_1(), Lt(), lR(), Qc(), gD(), jph = class extends H1t {
        constructor(t) {
          super(t.elements.map(e => e.element)), this.data = t;
        }
        set context(t) {
          this.data.context = t;
        }
        get context() {
          return this.data.context;
        }
      }, $ph = class {
        constructor(t, e) {
          this.modelProvider = t, this.dnd = e, this.disposables = new Pt(), this.autoExpandDisposable = this.disposables.add(new ei());
        }
        getDragURI(t) {
          return this.dnd.getDragURI(t.element);
        }
        getDragLabel(t, e) {
          if (this.dnd.getDragLabel) return this.dnd.getDragLabel(t.map(n => n.element), e);
        }
        onDragStart(t, e) {
          this.dnd.onDragStart?.(cna(t), e);
        }
        onDragOver(t, e, n, i, r, s = !0) {
          const o = this.dnd.onDragOver(cna(t), e && e.element, n, i, r),
            a = this.autoExpandNode !== e;
          if (a && (this.autoExpandDisposable.clear(), this.autoExpandNode = e), typeof e > "u") return o;
          if (a && typeof o != "boolean" && o.autoExpand && (this.autoExpandDisposable.value = $l(() => {
            const h = this.modelProvider(),
              p = h.getNodeLocation(e);
            h.isCollapsed(p) && h.setCollapsed(p, !1), this.autoExpandNode = void 0;
          }, 500)), typeof o == "boolean" || !o.accept || typeof o.bubble > "u" || o.feedback) {
            if (!s) {
              const h = typeof o == "boolean" ? o : o.accept,
                p = typeof o == "boolean" ? void 0 : o.effect;
              return {
                accept: h,
                effect: p,
                feedback: [n]
              };
            }
            return o;
          }
          if (o.bubble === 1) {
            const h = this.modelProvider(),
              p = h.getNodeLocation(e),
              f = h.getParentNodeLocation(p),
              g = h.getNode(f),
              _ = f && h.getListIndex(f);
            return this.onDragOver(t, g, _, i, r, !1);
          }
          const l = this.modelProvider(),
            c = l.getNodeLocation(e),
            u = l.getListIndex(c),
            d = l.getListRenderCount(c);
          return {
            ...o,
            feedback: Cte(u, u + d)
          };
        }
        drop(t, e, n, i, r) {
          this.autoExpandDisposable.clear(), this.autoExpandNode = void 0, this.dnd.drop(cna(t), e && e.element, n, i, r);
        }
        onDragEnd(t) {
          this.dnd.onDragEnd?.(t);
        }
        dispose() {
          this.disposables.dispose(), this.dnd.dispose();
        }
      }, BPr = class {
        constructor(t) {
          this.delegate = t;
        }
        getHeight(t) {
          return this.delegate.getHeight(t.element);
        }
        getTemplateId(t) {
          return this.delegate.getTemplateId(t.element);
        }
        hasDynamicHeight(t) {
          return !!this.delegate.hasDynamicHeight && this.delegate.hasDynamicHeight(t.element);
        }
        setDynamicHeight(t, e) {
          this.delegate.setDynamicHeight?.(t.element, e);
        }
      }, Hph = class dso {
        static lift(e) {
          return e instanceof dso ? e : new dso(e);
        }
        static empty(e = 0) {
          return new dso({
            focus: [],
            selection: [],
            expanded: Object.create(null),
            scrollTop: e
          });
        }
        constructor(e) {
          if (this.focus = new Set(e.focus), this.selection = new Set(e.selection), e.expanded instanceof Array) {
            this.expanded = Object.create(null);
            for (const n of e.expanded) this.expanded[n] = 1;
          } else this.expanded = e.expanded;
          this.expanded = e.expanded, this.scrollTop = e.scrollTop;
        }
        toJSON() {
          return {
            focus: Array.from(this.focus),
            selection: Array.from(this.selection),
            expanded: this.expanded,
            scrollTop: this.scrollTop
          };
        }
      }, una = (t => (t.None = "none", t.OnHover = "onHover", t.Always = "always", t))(una || {}), Wph = class {
        constructor(t, e = []) {
          this._elements = e, this.disposables = new Pt(), this.onDidChange = sn.forEach(t, n => this._elements = n, this.disposables);
        }
        get elements() {
          return this._elements;
        }
        dispose() {
          this.disposables.dispose();
        }
      }, dna = class ivu {
        constructor(e, n, i, r, s, o = {}) {
          this.renderer = e, this.model = n, this.activeNodes = r, this.renderedIndentGuides = s, this.renderedElements = new Map(), this.renderedNodes = new Map(), this.indent = ivu.DefaultIndent, this.hideTwistiesOfChildlessElements = !1, this.shouldRenderIndentGuides = !1, this.activeIndentNodes = new Set(), this.disposables = new Pt(), this.indentGuidesDisposable = this.disposables.add(new ei()), this.templateId = e.templateId, this.updateOptions(o), sn.map(i, a => a.node)(this.onDidChangeNodeTwistieState, this, this.disposables), e.onDidChangeTwistieState?.(this.onDidChangeTwistieState, this, this.disposables);
        }
        updateOptions(e = {}) {
          if (typeof e.indent < "u") {
            const n = R1(e.indent, 0, 40);
            if (n !== this.indent) {
              this.indent = n;
              for (const [i, r] of this.renderedNodes) this.renderTreeElement(i, r);
            }
          }
          if (typeof e.renderIndentGuides < "u") {
            const n = e.renderIndentGuides !== "none";
            if (n !== this.shouldRenderIndentGuides) {
              this.shouldRenderIndentGuides = n;
              for (const [i, r] of this.renderedNodes) this._renderIndentGuides(i, r);
              if (this.indentGuidesDisposable.clear(), n) {
                const i = new Pt();
                this.activeNodes.onDidChange(this._onDidChangeActiveNodes, this, i), this.indentGuidesDisposable.value = i, this._onDidChangeActiveNodes(this.activeNodes.elements);
              }
            }
          }
          typeof e.hideTwistiesOfChildlessElements < "u" && (this.hideTwistiesOfChildlessElements = e.hideTwistiesOfChildlessElements);
        }
        renderTemplate(e) {
          const n = gr(e, wi(".monaco-tl-row")),
            i = gr(n, wi(".monaco-tl-indent")),
            r = gr(n, wi(".monaco-tl-twistie")),
            s = gr(n, wi(".monaco-tl-contents")),
            o = this.renderer.renderTemplate(s);
          return {
            container: e,
            indent: i,
            twistie: r,
            indentGuidesDisposable: at.None,
            templateData: o
          };
        }
        renderElement(e, n, i, r) {
          this.renderedNodes.set(e, i), this.renderedElements.set(e.element, e), this.renderTreeElement(e, i), this.renderer.renderElement(e, n, i.templateData, r);
        }
        disposeElement(e, n, i, r) {
          i.indentGuidesDisposable.dispose(), this.renderer.disposeElement?.(e, n, i.templateData, r), typeof r == "number" && (this.renderedNodes.delete(e), this.renderedElements.delete(e.element));
        }
        disposeTemplate(e) {
          this.renderer.disposeTemplate(e.templateData);
        }
        onDidChangeTwistieState(e) {
          const n = this.renderedElements.get(e);
          n && this.onDidChangeNodeTwistieState(n);
        }
        onDidChangeNodeTwistieState(e) {
          const n = this.renderedNodes.get(e);
          n && (this._onDidChangeActiveNodes(this.activeNodes.elements), this.renderTreeElement(e, n));
        }
        renderTreeElement(e, n) {
          const i = ivu.DefaultIndent + (e.depth - 1) * this.indent;
          n.twistie.style.paddingLeft = `${i}px`, n.indent.style.width = `${i + this.indent - 16}px`, e.collapsible ? n.container.setAttribute("aria-expanded", String(!e.collapsed)) : n.container.removeAttribute("aria-expanded"), n.twistie.classList.remove(...ni.asClassNameArray(yt.treeItemExpanded));
          let r = !1;
          this.renderer.renderTwistie && (r = this.renderer.renderTwistie(e.element, n.twistie)), e.collapsible && (!this.hideTwistiesOfChildlessElements || e.visibleChildrenCount > 0) ? (r || n.twistie.classList.add(...ni.asClassNameArray(yt.treeItemExpanded)), n.twistie.classList.add("collapsible"), n.twistie.classList.toggle("collapsed", e.collapsed)) : n.twistie.classList.remove("collapsible", "collapsed"), this._renderIndentGuides(e, n);
        }
        _renderIndentGuides(e, n) {
          if (ay(n.indent), n.indentGuidesDisposable.dispose(), !this.shouldRenderIndentGuides) return;
          const i = new Pt();
          for (;;) {
            const r = this.model.getNodeLocation(e),
              s = this.model.getParentNodeLocation(r);
            if (!s) break;
            const o = this.model.getNode(s),
              a = wi(".indent-guide", {
                style: `width: ${this.indent}px`
              });
            this.activeIndentNodes.has(o) && a.classList.add("active"), n.indent.childElementCount === 0 ? n.indent.appendChild(a) : n.indent.insertBefore(a, n.indent.firstElementChild), this.renderedIndentGuides.add(o, a), i.add(On(() => this.renderedIndentGuides.delete(o, a))), e = o;
          }
          n.indentGuidesDisposable = i;
        }
        _onDidChangeActiveNodes(e) {
          if (!this.shouldRenderIndentGuides) return;
          const n = new Set();
          e.forEach(i => {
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
          this.renderedNodes.clear(), this.renderedElements.clear(), Bc(this.disposables);
        }
      }, dna.DefaultIndent = 8, Gph = dna, hna = class {
        constructor(t, e, n) {
          this._keyboardNavigationLabelProvider = t, this._filter = e, this._defaultFindVisibility = n, this._totalCount = 0, this._matchCount = 0, this._findMatchType = 0, this._findMode = 0, this._pattern = "", this._lowercasePattern = "", this.disposables = new Pt();
        }
        get totalCount() {
          return this._totalCount;
        }
        get matchCount() {
          return this._matchCount;
        }
        set findMatchType(t) {
          this._findMatchType = t;
        }
        get findMatchType() {
          return this._findMatchType;
        }
        set findMode(t) {
          this._findMode = t;
        }
        get findMode() {
          return this._findMode;
        }
        set pattern(t) {
          this._pattern = t, this._lowercasePattern = t.toLowerCase();
        }
        filter(t, e) {
          let n = 1;
          if (this._filter) {
            const s = this._filter.filter(t, e);
            if (typeof s == "boolean" ? n = s ? 1 : 0 : fui(s) ? n = H8t(s.visibility) : n = s, n === 0) return !1;
          }
          if (this._totalCount++, !this._pattern) return this._matchCount++, {
            data: ene.Default,
            visibility: n
          };
          const i = this._keyboardNavigationLabelProvider.getKeyboardNavigationLabel(t),
            r = Array.isArray(i) ? i : [i];
          for (const s of r) {
            const o = s && s.toString();
            if (typeof o > "u") return {
              data: ene.Default,
              visibility: n
            };
            let a;
            if (this._findMatchType === 1 ? a = eb1(this._lowercasePattern, o.toLowerCase()) : a = jnt(this._pattern, this._lowercasePattern, 0, o, o.toLowerCase(), 0, {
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
          return this._findMode === 1 ? typeof this._defaultFindVisibility == "number" ? this._defaultFindVisibility : this._defaultFindVisibility ? this._defaultFindVisibility(t) : 2 : {
            data: ene.Default,
            visibility: n
          };
        }
        reset() {
          this._totalCount = 0, this._matchCount = 0;
        }
        dispose() {
          Bc(this.disposables);
        }
      }, qph = class extends fhe {
        constructor(t, e, n) {
          super({
            icon: t.icon,
            title: t.title,
            isChecked: t.isChecked,
            inputActiveOptionBorder: e.inputActiveOptionBorder,
            inputActiveOptionForeground: e.inputActiveOptionForeground,
            inputActiveOptionBackground: e.inputActiveOptionBackground,
            hoverDelegate: n
          }), this.id = t.id;
        }
      }, zph = class {
        constructor(t) {
          this.stateMap = new Map(t.map(e => [e.id, {
            ...e
          }]));
        }
        states() {
          return Array.from(this.stateMap.values());
        }
        get(t) {
          const e = this.stateMap.get(t);
          if (e === void 0) throw new Error(`No state found for toggle id ${t}`);
          return e.isChecked;
        }
        set(t, e) {
          const n = this.stateMap.get(t);
          if (n === void 0) throw new Error(`No state found for toggle id ${t}`);
          return n.isChecked === e ? !1 : (n.isChecked = e, !0);
        }
      }, Vph = {
        inputBoxStyles: Lph,
        toggleStyles: MPr,
        listFilterWidgetBackground: void 0,
        listFilterWidgetNoMatchesOutline: void 0,
        listFilterWidgetOutline: void 0,
        listFilterWidgetShadow: void 0
      }, L6e = (t => (t[t.Highlight = 0] = "Highlight", t[t.Filter = 1] = "Filter", t))(L6e || {}), W8t = (t => (t[t.Fuzzy = 0] = "Fuzzy", t[t.Contiguous = 1] = "Contiguous", t))(W8t || {}), Kph = class extends at {
        constructor(t, e, n, i, r = [], s) {
          super(), this.tree = e, this.elements = wv(".monaco-tree-type-filter", [wv(".monaco-tree-type-filter-input@findInput"), wv(".monaco-tree-type-filter-actionbar@actionbar")]), this.toggles = [], this._onDidDisable = this._register(new Ze()), this.onDidDisable = this._onDidDisable.event, t.appendChild(this.elements.root), this._register(On(() => this.elements.root.remove()));
          const o = s?.styles ?? Vph;
          o.listFilterWidgetBackground && (this.elements.root.style.backgroundColor = o.listFilterWidgetBackground), o.listFilterWidgetShadow && (this.elements.root.style.boxShadow = `0 0 8px 2px ${o.listFilterWidgetShadow}`);
          const a = this._register(yHe());
          this.toggles = r.map(h => this._register(new qph(h, o.toggleStyles, a))), this.onDidToggleChange = sn.any(...this.toggles.map(h => sn.map(h.onChange, () => ({
            id: h.id,
            isChecked: h.checked
          }))));
          const l = s?.history || [];
          this.findInput = this._register(new pui(this.elements.findInput, n, {
            label: D(31, null),
            placeholder: i,
            additionalToggles: this.toggles,
            showCommonFindToggles: !1,
            inputBoxStyles: o.inputBoxStyles,
            toggleStyles: o.toggleStyles,
            history: new Set(l)
          })), this.actionbar = this._register(new cR(this.elements.actionbar));
          const c = this._register(new Yf(this.findInput.inputBox.inputElement, "keydown")),
            u = sn.chain(c.event, h => h.map(p => new tv(p)));
          this._register(u(h => {
            if (h.equals(3)) {
              h.preventDefault(), h.stopPropagation(), this.findInput.inputBox.addToHistory(), this.tree.domFocus();
              return;
            }
            if (h.equals(18)) {
              h.preventDefault(), h.stopPropagation(), this.findInput.inputBox.isAtLastInHistory() || this.findInput.inputBox.isNowhereInHistory() ? (this.findInput.inputBox.addToHistory(), this.tree.domFocus()) : this.findInput.inputBox.showNextValue();
              return;
            }
            if (h.equals(16)) {
              h.preventDefault(), h.stopPropagation(), this.findInput.inputBox.showPreviousValue();
              return;
            }
          }));
          const d = this._register(new rl("close", D(32, null), "codicon codicon-close", !0, () => this.dispose()));
          this.actionbar.push(d, {
            icon: !0,
            label: !1
          }), this.onDidChangeValue = this.findInput.onDidChange;
        }
        get value() {
          return this.findInput.inputBox.value;
        }
        set value(t) {
          this.findInput.inputBox.value = t;
        }
        setToggleState(t, e) {
          const n = this.toggles.find(i => i.id === t);
          n && (n.checked = e);
        }
        setPlaceHolder(t) {
          this.findInput.inputBox.setPlaceHolder(t);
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
        showMessage(t) {
          this.findInput.showMessage(t);
        }
        clearMessage() {
          this.findInput.clearMessage();
        }
        async dispose() {
          this._onDidDisable.fire(), this.elements.root.classList.add("disabled"), await pd(300), super.dispose();
        }
      }, Yph = class {
        constructor(t, e, n, i = {}) {
          this.tree = t, this.filter = e, this.contextViewProvider = n, this.options = i, this._pattern = "", this.previousPattern = "", this._onDidChangePattern = new Ze(), this.onDidChangePattern = this._onDidChangePattern.event, this._onDidChangeOpenState = new Ze(), this.onDidChangeOpenState = this._onDidChangeOpenState.event, this.enabledDisposables = new Pt(), this.disposables = new Pt(), this.toggles = new zph(i.toggles ?? []), this._placeholder = i.placeholder ?? D(33, null);
        }
        get pattern() {
          return this._pattern;
        }
        get placeholder() {
          return this._placeholder;
        }
        set placeholder(t) {
          this._placeholder = t, this.widget?.setPlaceHolder(t);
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
          }), this.widget = new Kph(this.tree.getHTMLElement(), this.tree, this.contextViewProvider, this.placeholder, this.toggles.states(), {
            ...this.options,
            history: this._history
          }), this.enabledDisposables.add(this.widget), this.widget.onDidChangeValue(this.onDidChangeValue, this, this.enabledDisposables), this.widget.onDidDisable(this.close, this, this.enabledDisposables), this.widget.onDidToggleChange(this.onDidToggleChange, this, this.enabledDisposables), this.widget.focus(), this.widget.value = this.previousPattern, this.widget.select(), this._onDidChangeOpenState.fire(!0);
        }
        close() {
          this.widget && (this.tree.updateOptions({
            paddingTop: 0
          }), this._history = this.widget.getHistory(), this.widget = void 0, this.enabledDisposables.clear(), this.previousPattern = this.pattern, this.onDidChangeValue(""), this.tree.domFocus(), this._onDidChangeOpenState.fire(!1));
        }
        onDidChangeValue(t) {
          this._pattern = t, this._onDidChangePattern.fire(t), this.filter.pattern = t, this.applyPattern(t);
        }
        onDidToggleChange(t) {
          this.toggles.set(t.id, t.isChecked);
        }
        updateToggleState(t, e) {
          this.toggles.set(t, e), this.widget?.setToggleState(t, e);
        }
        renderMessage(t, e) {
          t ? this.tree.options.showNotFoundMessage ?? !0 ? this.widget?.showMessage({
            type: 2,
            content: e ?? D(34, null)
          }) : this.widget?.showMessage({
            type: 2
          }) : this.widget?.clearMessage();
        }
        alertResults(t) {
          R8(t ? D(36, null, t) : D(35, null));
        }
        dispose() {
          this._history = void 0, this._onDidChangePattern.dispose(), this.enabledDisposables.dispose(), this.disposables.dispose();
        }
      }, pna = class extends Yph {
        constructor(t, e, n, i = {}) {
          const r = i.defaultFindMode ?? 0,
            s = i.defaultFindMatchType ?? 0,
            o = [{
              id: "mode",
              icon: yt.listFilter,
              title: D(39, null),
              isChecked: r === 1
            }, {
              id: "matchType",
              icon: yt.searchFuzzy,
              title: D(40, null),
              isChecked: s === 0
            }];
          e.findMatchType = s, e.findMode = r, super(t, e, n, {
            ...i,
            toggles: o
          }), this.filter = e, this._onDidChangeMode = new Ze(), this.onDidChangeMode = this._onDidChangeMode.event, this._onDidChangeMatchType = new Ze(), this.onDidChangeMatchType = this._onDidChangeMatchType.event, this.disposables.add(this.tree.onDidChangeModel(() => {
            this.isOpened() && (this.pattern.length !== 0 && this.tree.refilter(), this.render());
          })), this.disposables.add(this.tree.onWillRefilter(() => this.filter.reset()));
        }
        get mode() {
          return this.toggles.get("mode") ? 1 : 0;
        }
        set mode(t) {
          if (t === this.mode) return;
          const e = t === 1;
          this.updateToggleState("mode", e), this.placeholder = D(e ? 37 : 38, null), this.filter.findMode = t, this.tree.refilter(), this.render(), this._onDidChangeMode.fire(t);
        }
        get matchType() {
          return this.toggles.get("matchType") ? 0 : 1;
        }
        set matchType(t) {
          t !== this.matchType && (this.updateToggleState("matchType", t === 0), this.filter.findMatchType = t, this.tree.refilter(), this.render(), this._onDidChangeMatchType.fire(t));
        }
        updateOptions(t = {}) {
          t.defaultFindMode !== void 0 && (this.mode = t.defaultFindMode), t.defaultFindMatchType !== void 0 && (this.matchType = t.defaultFindMatchType);
        }
        applyPattern(t) {
          this.tree.refilter(), t && this.tree.focusNext(0, !0, void 0, n => !ene.isDefault(n.filterData));
          const e = this.tree.getFocus();
          if (e.length > 0) {
            const n = e[0];
            this.tree.getRelativeTop(n) === null && this.tree.reveal(n, .5);
          }
          this.render();
        }
        shouldAllowFocus(t) {
          return !this.isOpened() || !this.pattern || this.filter.totalCount > 0 && this.filter.matchCount <= 1 ? !0 : !ene.isDefault(t.filterData);
        }
        onDidToggleChange(t) {
          t.id === "mode" ? this.mode = t.isChecked ? 1 : 0 : t.id === "matchType" && (this.matchType = t.isChecked ? 0 : 1);
        }
        render() {
          const e = this.filter.matchCount === 0 && this.filter.totalCount > 0 && this.pattern.length > 0;
          this.renderMessage(e), this.pattern.length && this.alertResults(this.filter.matchCount);
        }
      }, Xph = class {
        constructor(t = []) {
          this.stickyNodes = t;
        }
        get count() {
          return this.stickyNodes.length;
        }
        equal(t) {
          return dm(this.stickyNodes, t.stickyNodes, tb1);
        }
        contains(t) {
          return this.stickyNodes.some(e => e.node.element === t.element);
        }
        lastNodePartiallyVisible() {
          if (this.count === 0) return !1;
          const t = this.stickyNodes[this.count - 1];
          if (this.count === 1) return t.position !== 0;
          const e = this.stickyNodes[this.count - 2];
          return e.position + e.height !== t.position;
        }
        animationStateChanged(t) {
          if (!dm(this.stickyNodes, t.stickyNodes, Uph) || this.count === 0) return !1;
          const e = this.stickyNodes[this.count - 1],
            n = t.stickyNodes[t.count - 1];
          return e.position !== n.position;
        }
      }, Qph = class {
        constrainStickyScrollNodes(t, e, n) {
          for (let i = 0; i < t.length; i++) {
            const r = t[i];
            if (r.position + r.height > n || i >= e) return t.slice(0, i);
          }
          return t;
        }
      }, mna = class extends at {
        constructor(t, e, n, i, r, s = {}) {
          super(), this.tree = t, this.model = e, this.view = n, this.treeDelegate = r, this.maxWidgetViewRatio = .4;
          const o = this.validateStickySettings(s);
          this.stickyScrollMaxItemCount = o.stickyScrollMaxItemCount, this.stickyScrollDelegate = s.stickyScrollDelegate ?? new Qph(), this.paddingTop = s.paddingTop ?? 0, this._widget = this._register(new Zph(n.getScrollableElement(), n, t, i, r, s.accessibilityProvider)), this.onDidChangeHasFocus = this._widget.onDidChangeHasFocus, this.onContextMenu = this._widget.onContextMenu, this._register(n.onDidScroll(() => this.update())), this._register(n.onDidChangeContentHeight(() => this.update())), this._register(t.onDidChangeCollapseState(() => this.update())), this._register(e.onDidSpliceRenderedNodes(a => {
            const l = this._widget.state;
            if (!l) return;
            if (a.deleteCount > 0 && l.stickyNodes.some(d => !this.model.has(this.model.getNodeLocation(d.node)))) {
              this.update();
              return;
            }
            l.stickyNodes.some(d => {
              const h = this.model.getListIndex(this.model.getNodeLocation(d.node));
              return h >= a.start && h < a.start + a.deleteCount && l.contains(d.node);
            }) && this._widget.rerender();
          })), this.update();
        }
        get height() {
          return this._widget.height;
        }
        get count() {
          return this._widget.count;
        }
        getNode(t) {
          return this._widget.getNode(t);
        }
        getNodeAtHeight(t) {
          let e;
          if (t === 0 ? e = this.view.firstVisibleIndex : e = this.view.indexAt(t + this.view.scrollTop), !(e < 0 || e >= this.view.length)) return this.view.element(e);
        }
        update() {
          const t = this.getNodeAtHeight(this.paddingTop);
          if (!t || this.tree.scrollTop <= this.paddingTop) {
            this._widget.setState(void 0);
            return;
          }
          const e = this.findStickyState(t);
          this._widget.setState(e);
        }
        findStickyState(t) {
          const e = [];
          let n = t,
            i = 0,
            r = this.getNextStickyNode(n, void 0, i);
          for (; r && (e.push(r), i += r.height, !(e.length <= this.stickyScrollMaxItemCount && (n = this.getNextVisibleNode(r), !n)));) r = this.getNextStickyNode(n, r.node, i);
          const s = this.constrainStickyNodes(e);
          return s.length ? new Xph(s) : void 0;
        }
        getNextVisibleNode(t) {
          return this.getNodeAtHeight(t.position + t.height);
        }
        getNextStickyNode(t, e, n) {
          const i = this.getAncestorUnderPrevious(t, e);
          if (i && !(i === t && (!this.nodeIsUncollapsedParent(t) || this.nodeTopAlignsWithStickyNodesBottom(t, n)))) return this.createStickyScrollNode(i, n);
        }
        nodeTopAlignsWithStickyNodesBottom(t, e) {
          const n = this.getNodeIndex(t),
            i = this.view.getElementTop(n),
            r = e;
          return this.view.scrollTop === i - r;
        }
        createStickyScrollNode(t, e) {
          const n = this.treeDelegate.getHeight(t),
            {
              startIndex: i,
              endIndex: r
            } = this.getNodeRange(t),
            s = this.calculateStickyNodePosition(r, e, n);
          return {
            node: t,
            position: s,
            height: n,
            startIndex: i,
            endIndex: r
          };
        }
        getAncestorUnderPrevious(t, e = void 0) {
          let n = t,
            i = this.getParentNode(n);
          for (; i;) {
            if (i === e) return n;
            n = i, i = this.getParentNode(n);
          }
          if (e === void 0) return n;
        }
        calculateStickyNodePosition(t, e, n) {
          let i = this.view.getRelativeTop(t);
          if (i === null && this.view.firstVisibleIndex === t && t + 1 < this.view.length) {
            const l = this.treeDelegate.getHeight(this.view.element(t)),
              c = this.view.getRelativeTop(t + 1);
            i = c ? c - l / this.view.renderHeight : null;
          }
          if (i === null) return e;
          const r = this.view.element(t),
            s = this.treeDelegate.getHeight(r),
            a = i * this.view.renderHeight + s;
          return e + n > a && e <= a ? a - n : e;
        }
        constrainStickyNodes(t) {
          if (t.length === 0) return [];
          const e = this.view.renderHeight * this.maxWidgetViewRatio,
            n = t[t.length - 1];
          if (t.length <= this.stickyScrollMaxItemCount && n.position + n.height <= e) return t;
          const i = this.stickyScrollDelegate.constrainStickyScrollNodes(t, this.stickyScrollMaxItemCount, e);
          if (!i.length) return [];
          const r = i[i.length - 1];
          if (i.length > this.stickyScrollMaxItemCount || r.position + r.height > e) throw new Error("stickyScrollDelegate violates constraints");
          return i;
        }
        getParentNode(t) {
          const e = this.model.getNodeLocation(t),
            n = this.model.getParentNodeLocation(e);
          return n ? this.model.getNode(n) : void 0;
        }
        nodeIsUncollapsedParent(t) {
          const e = this.model.getNodeLocation(t);
          return this.model.getListRenderCount(e) > 1;
        }
        getNodeIndex(t) {
          const e = this.model.getNodeLocation(t);
          return this.model.getListIndex(e);
        }
        getNodeRange(t) {
          const e = this.model.getNodeLocation(t),
            n = this.model.getListIndex(e);
          if (n < 0) throw new Error("Node not found in tree");
          const i = this.model.getListRenderCount(e),
            r = n + i - 1;
          return {
            startIndex: n,
            endIndex: r
          };
        }
        nodePositionTopBelowWidget(t) {
          const e = [];
          let n = this.getParentNode(t);
          for (; n;) e.push(n), n = this.getParentNode(n);
          let i = 0;
          for (let r = 0; r < e.length && r < this.stickyScrollMaxItemCount; r++) i += this.treeDelegate.getHeight(e[r]);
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
        updateOptions(t = {}) {
          if (t.paddingTop !== void 0 && (this.paddingTop = t.paddingTop), t.stickyScrollMaxItemCount !== void 0) {
            const e = this.validateStickySettings(t);
            this.stickyScrollMaxItemCount !== e.stickyScrollMaxItemCount && (this.stickyScrollMaxItemCount = e.stickyScrollMaxItemCount, this.update());
          }
        }
        validateStickySettings(t) {
          let e = 7;
          return typeof t.stickyScrollMaxItemCount == "number" && (e = Math.max(t.stickyScrollMaxItemCount, 1)), {
            stickyScrollMaxItemCount: e
          };
        }
        setModel(t) {
          this.model = t;
        }
      }