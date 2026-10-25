var $0m = U0m,
  XKS = class extends $0m {
    constructor() {
      super(...arguments), this.templateId = N0m;
    }
    renderTemplate(e) {
      const t = this.renderCommonTemplate(null, e, "list"),
        n = t.toDispose.add(this._instantiationService.createInstance(W1r, t.controlElement));
      n.domNode.classList.add(NS.CONTROL_CLASS);
      const i = Ze(Ze(t.controlElement, YI(".complex-object-edit-in-settings-button-container")), YI("a.complex-object.edit-in-settings-button"));
      i.classList.add(NS.CONTROL_CLASS), i.role = "button";
      const r = YI(".setting-item-validation-message");
      t.containerElement.appendChild(r);
      const s = {
        ...t,
        button: i,
        validationErrorMessageElement: r,
        objectSettingWidget: n
      };
      return this.addSettingElementFocusHandler(s), s;
    }
    renderValue(e, t, n) {
      const i = y0m(e);
      t.objectSettingWidget.setValue(i, {
        settingKey: e.setting.key,
        showAddButton: !1,
        isReadOnly: !0
      }), t.button.parentElement?.classList.toggle("hide", e.hasPolicyValue), super.renderValue(e, t, n);
    }
  },
  ZKS = class extends NS {
    constructor() {
      super(...arguments), this.templateId = R0m;
    }
    renderTemplate(e) {
      const t = this.renderCommonTemplate(null, e, "list"),
        n = t.containerElement.querySelector(".setting-item-description"),
        i = YI(".setting-item-validation-message");
      n.after(i);
      const r = this._instantiationService.createInstance(qKn, t.controlElement);
      r.domNode.classList.add(NS.CONTROL_CLASS), t.toDispose.add(r);
      const s = {
        ...t,
        listWidget: r,
        validationErrorMessageElement: i
      };
      return this.addSettingElementFocusHandler(s), t.toDispose.add(r.onDidChangeList(o => {
        const a = this.computeNewList(s, o);
        s.onChange?.(a);
      })), s;
    }
    computeNewList(e, t) {
      if (e.context) {
        let n = [];
        if (Array.isArray(e.context.scopeValue) ? n = [...e.context.scopeValue] : Array.isArray(e.context.value) && (n = [...e.context.value]), t.type === "move") {
          const i = t.sourceIndex,
            r = t.targetIndex,
            s = n.splice(i, 1)[0];
          n.splice(r, 0, s);
        } else if (t.type === "remove" || t.type === "reset") n.splice(t.targetIndex, 1);else if (t.type === "change") {
          const i = t.newItem.value.data.toString();
          t.targetIndex > -1 ? n[t.targetIndex] = i : n.push(i);
        } else t.type === "add" && n.push(t.newItem.value.data.toString());
        return e.context.defaultValue && Array.isArray(e.context.defaultValue) && e.context.defaultValue.length === n.length && e.context.defaultValue.join() === n.join() ? void 0 : n;
      }
    }
    renderElement(e, t, n) {
      super.renderSettingElement(e, t, n);
    }
    renderValue(e, t, n) {
      const i = $KS(e),
        r = e.setting.enum ? OKS(e) : void 0;
      t.listWidget.setValue(i, {
        showAddButton: HKS(e, i),
        keySuggester: r
      }), t.context = e, t.elementDisposables.add(en(() => {
        t.listWidget.cancelEdit();
      })), t.onChange = s => {
        if (s && !z1r(e, t, s, !1)) {
          const o = e.setting.arrayItemType,
            a = j1r(o) ? s.map(c => +c) : s;
          n(a);
        } else n(s);
      }, z1r(e, t, i.map(s => s.value.data.toString()), !0);
    }
  },
  H0m = class extends NS {
    renderTemplateWithWidget(e, t) {
      t.domNode.classList.add(NS.CONTROL_CLASS), e.toDispose.add(t);
      const n = e.containerElement.querySelector(".setting-item-description"),
        i = YI(".setting-item-validation-message");
      n.after(i);
      const r = {
        ...e,
        validationErrorMessageElement: i
      };
      return t instanceof G1r ? r.objectCheckboxWidget = t : r.objectDropdownWidget = t, this.addSettingElementFocusHandler(r), r;
    }
    renderElement(e, t, n) {
      super.renderSettingElement(e, t, n);
    }
  },
  QKS = class extends H0m {
    constructor() {
      super(...arguments), this.templateId = P0m;
    }
    renderTemplate(e) {
      const t = this.renderCommonTemplate(null, e, "list"),
        n = this._instantiationService.createInstance(W1r, t.controlElement),
        i = this.renderTemplateWithWidget(t, n);
      return t.toDispose.add(n.onDidChangeList(r => {
        this.onDidChangeObject(i, r);
      })), i;
    }
    onDidChangeObject(e, t) {
      const n = e.objectDropdownWidget;
      if (e.context) {
        const i = Cya(e.context.setting.key),
          r = typeof e.context.defaultValue == "object" ? e.context.defaultValue ?? {} : {},
          s = typeof e.context.scopeValue == "object" ? e.context.scopeValue ?? {} : {},
          o = {
            ...e.context.scopeValue
          },
          a = [];
        if (n.items.forEach((l, u) => {
          (t.type === "change" || t.type === "move") && t.targetIndex === u ? (t.originalItem.key.data !== t.newItem.key.data && i && t.originalItem.key.data in r ? o[t.originalItem.key.data] = null : delete o[t.originalItem.key.data], o[t.newItem.key.data] = t.newItem.value.data, a.push(t.newItem)) : (t.type !== "change" && t.type !== "move" || t.newItem.key.data !== l.key.data) && (o[l.key.data] = l.value.data, a.push(l));
        }), t.type === "remove" || t.type === "reset") {
          const l = t.originalItem.key.data,
            u = t.type === "remove" && i && r[l] === t.originalItem.value.data;
          u ? o[l] = null : delete o[l];
          const h = a.findIndex(g => g.key.data === l),
            p = r[l];
          u || wf(r[l]) && h > -1 ? a.splice(h, 1) : !u && h > -1 && (a[h].value.data = p);
        } else t.type === "add" && (o[t.newItem.key.data] = t.newItem.value.data, a.push(t.newItem));
        Object.entries(o).forEach(([l, u]) => {
          s[l] !== u && r[l] === u && !(i && u === null) && delete o[l];
        });
        const c = Object.keys(o).length === 0 ? void 0 : o;
        e.objectDropdownWidget.setValue(a), e.onChange?.(c);
      }
    }
    renderValue(e, t, n) {
      const i = y0m(e),
        {
          key: r,
          objectProperties: s,
          objectPatternProperties: o,
          objectAdditionalProperties: a
        } = e.setting;
      t.objectDropdownWidget.setValue(i, {
        settingKey: r,
        showAddButton: a === !1 ? !LKS(Object.keys(s ?? {}), i) || Pl(o) : !0,
        keySuggester: FKS(e),
        valueSuggester: BKS(e)
      }), t.context = e, t.elementDisposables.add(en(() => {
        t.objectDropdownWidget.cancelEdit();
      })), t.onChange = c => {
        if (c && !z1r(e, t, c, !1)) {
          const l = UKS(e, c);
          n(l);
        } else n(c);
      }, z1r(e, t, e.value, !0);
    }
  },
  JKS = class extends H0m {
    constructor() {
      super(...arguments), this.templateId = L0m;
    }
    renderTemplate(e) {
      const t = this.renderCommonTemplate(null, e, "list"),
        n = this._instantiationService.createInstance(G1r, t.controlElement),
        i = this.renderTemplateWithWidget(t, n);
      return t.toDispose.add(n.onDidChangeList(r => {
        this.onDidChangeObject(i, r);
      })), i;
    }
    onDidChangeObject(e, t) {
      if (e.context) {
        const n = e.objectCheckboxWidget,
          i = typeof e.context.defaultValue == "object" ? e.context.defaultValue ?? {} : {},
          r = typeof e.context.scopeValue == "object" ? e.context.scopeValue ?? {} : {},
          s = {
            ...e.context.scopeValue
          },
          o = [];
        if (t.type !== "change") {
          console.warn("Unexpected event type", t.type, "for bool object setting", e.context.setting.key);
          return;
        }
        n.items.forEach((c, l) => {
          t.targetIndex === l ? (s[t.newItem.key.data] = t.newItem.value.data, o.push(t.newItem)) : t.newItem.key.data !== c.key.data && (s[c.key.data] = c.value.data, o.push(c));
        }), Object.entries(s).forEach(([c, l]) => {
          r[c] !== l && i[c] === l && delete s[c];
        });
        const a = Object.keys(s).length === 0 ? void 0 : s;
        e.objectCheckboxWidget.setValue(o), e.onChange?.(a), this._onDidFocusSetting.fire(e.context);
      }
    }
    renderValue(e, t, n) {
      const i = NKS(e),
        {
          key: r
        } = e.setting;
      t.objectCheckboxWidget.setValue(i, {
        settingKey: r
      }), t.context = e, t.onChange = s => {
        n(s);
      };
    }
  },
  W0m = class extends NS {
    renderTemplate(e) {
      const t = this.renderCommonTemplate(null, e, "list"),
        n = this._instantiationService.createInstance(this.isExclude() ? MKS : DKS, t.controlElement);
      n.domNode.classList.add(NS.CONTROL_CLASS), t.toDispose.add(n);
      const i = {
        ...t,
        includeExcludeWidget: n
      };
      return this.addSettingElementFocusHandler(i), t.toDispose.add(n.onDidChangeList(r => this.onDidChangeIncludeExclude(i, r))), i;
    }
    onDidChangeIncludeExclude(e, t) {
      if (e.context) {
        let i = function (s) {
          const o = Object.keys(s).sort((c, l) => c.localeCompare(l)),
            a = {};
          for (const c of o) a[c] = s[c];
          return a;
        };
        var n = i;
        const r = {
          ...e.context.scopeValue
        };
        t.type !== "add" && (t.originalItem.value.data.toString() in e.context.defaultValue ? r[t.originalItem.value.data.toString()] = !1 : delete r[t.originalItem.value.data.toString()]), (t.type === "change" || t.type === "add" || t.type === "move") && (t.newItem.value.data.toString() in e.context.defaultValue && !t.newItem.sibling ? delete r[t.newItem.value.data.toString()] : r[t.newItem.value.data.toString()] = t.newItem.sibling ? {
          when: t.newItem.sibling
        } : !0), this._onDidChangeSetting.fire({
          key: e.context.setting.key,
          value: Object.keys(r).length === 0 ? void 0 : i(r),
          type: e.context.valueType,
          manualReset: !1,
          scope: e.context.setting.scope
        });
      }
    }
    renderElement(e, t, n) {
      super.renderSettingElement(e, t, n);
    }
    renderValue(e, t, n) {
      const i = PKS(e);
      t.includeExcludeWidget.setValue(i), t.context = e, t.elementDisposables.add(en(() => {
        t.includeExcludeWidget.cancelEdit();
      }));
    }
  },
  eYS = class extends W0m {
    constructor() {
      super(...arguments), this.templateId = M0m;
    }
    isExclude() {
      return !0;
    }
  },
  tYS = class extends W0m {
    constructor() {
      super(...arguments), this.templateId = D0m;
    }
    isExclude() {
      return !1;
    }
  },
  nYS = wXe({
    inputBackground: F1r,
    inputForeground: B1r,
    inputBorder: ERt
  }),
  G0m = class extends NS {
    constructor() {
      super(...arguments), this.MULTILINE_MAX_HEIGHT = 150;
    }
    renderTemplate(e, t) {
      const n = this.renderCommonTemplate(null, e, "text"),
        i = Ze(n.containerElement, YI(".setting-item-validation-message")),
        r = {
          flexibleHeight: t,
          flexibleWidth: !1,
          flexibleMaxHeight: this.MULTILINE_MAX_HEIGHT,
          inputBoxStyles: nYS
        },
        s = new L5(n.controlElement, this._contextViewService, r);
      n.toDispose.add(s), n.toDispose.add(s.onDidChange(a => {
        o.onChange?.(a);
      })), n.toDispose.add(s), s.inputElement.classList.add(NS.CONTROL_CLASS), s.inputElement.tabIndex = 0;
      const o = {
        ...n,
        inputBox: s,
        validationErrorMessageElement: i
      };
      return this.addSettingElementFocusHandler(o), o;
    }
    renderElement(e, t, n) {
      super.renderSettingElement(e, t, n);
    }
    renderValue(e, t, n) {
      t.onChange = void 0, t.inputBox.value = e.value, t.inputBox.setAriaLabel(e.setting.key), t.onChange = i => {
        q1r(e, t, !1) || n(i);
      }, q1r(e, t, !0);
    }
  },
  iYS = class extends G0m {
    constructor() {
      super(...arguments), this.templateId = T0m;
    }
    renderTemplate(e) {
      const t = super.renderTemplate(e, !1);
      return t.toDispose.add(Xp(t.inputBox.inputElement, On.KEY_DOWN, n => {
        (n.equals(ve.UpArrow) || n.equals(ve.DownArrow)) && n.preventDefault();
      })), t;
    }
  },
  rYS = class extends G0m {
    constructor() {
      super(...arguments), this.templateId = E0m;
    }
    renderTemplate(e) {
      return super.renderTemplate(e, !0);
    }
    renderValue(e, t, n) {
      const i = r => {
        e.value = r, n(r);
      };
      super.renderValue(e, t, i), t.elementDisposables.add(t.inputBox.onDidHeightChange(r => {
        t.containerElement.clientHeight && this._onDidChangeSettingHeight.fire({
          element: e,
          height: t.containerElement.clientHeight
        });
      })), t.inputBox.layout();
    }
  },
  sYS = class extends NS {
    constructor() {
      super(...arguments), this.templateId = x0m;
    }
    renderTemplate(e) {
      const t = this.renderCommonTemplate(null, e, "enum"),
        n = rnl({
          selectBackground: a0m,
          selectForeground: c0m,
          selectBorder: l0m,
          selectListBorder: u0m
        }),
        i = new g6e([], 0, this._contextViewService, n, {
          useCustomDrawn: !(tN && l$.pointerEvents)
        });
      t.toDispose.add(i), i.render(t.controlElement);
      const r = t.controlElement.querySelector("select");
      r && (r.classList.add(NS.CONTROL_CLASS), r.tabIndex = 0), t.toDispose.add(i.onDidSelect(a => {
        o.onChange?.(a.index);
      }));
      const s = t.containerElement.insertBefore(YI(".setting-item-enumDescription"), t.descriptionElement.nextSibling),
        o = {
          ...t,
          selectBox: i,
          selectElement: r,
          enumDescriptionElement: s
        };
      return this.addSettingElementFocusHandler(o), o;
    }
    renderElement(e, t, n) {
      super.renderSettingElement(e, t, n);
    }
    renderValue(e, t, n) {
      const i = e.setting.enumItemLabels ? [...e.setting.enumItemLabels] : [],
        r = e.setting.enumDescriptions ? [...e.setting.enumDescriptions] : [],
        s = [...e.setting.enum],
        o = e.setting.enumDescriptionsAreMarkdown,
        a = new We();
      t.elementDisposables.add(a);
      let c = !1;
      s.includes(e.defaultValue) || (s.unshift(e.defaultValue), r.unshift(""), i.unshift(""), c = !0);
      const l = V0m(String(e.defaultValue)),
        u = s.map(String).map(V0m).map((p, g) => {
          const f = r[g] && (o ? Rya(r[g], !1) : r[g]);
          return {
            text: i[g] ? i[g] : p,
            detail: i[g] ? p : "",
            description: f,
            descriptionIsMarkdown: o,
            descriptionMarkdownActionHandler: {
              callback: v => {
                this._openerService.open(v).catch(Vr);
              },
              disposables: a
            },
            decoratorRight: p === l || c && g === 0 ? k(8742, null) : ""
          };
        });
      t.selectBox.setOptions(u), t.selectBox.setAriaLabel(e.setting.key);
      let h = s.indexOf(e.value);
      h === -1 && (h = 0), t.onChange = void 0, t.selectBox.select(h), t.onChange = p => {
        n(c && p === 0 ? e.defaultValue : s[p]);
      }, t.enumDescriptionElement.innerText = "";
    }
  },
  oYS = wXe({
    inputBackground: iKS,
    inputForeground: rKS,
    inputBorder: sKS
  }),
  aYS = class extends NS {
    constructor() {
      super(...arguments), this.templateId = I0m;
    }
    renderTemplate(e) {
      const t = super.renderCommonTemplate(null, e, "number"),
        n = Ze(t.containerElement, YI(".setting-item-validation-message")),
        i = new L5(t.controlElement, this._contextViewService, {
          type: "number",
          inputBoxStyles: oYS
        });
      t.toDispose.add(i), t.toDispose.add(i.onDidChange(s => {
        r.onChange?.(s);
      })), t.toDispose.add(i), i.inputElement.classList.add(NS.CONTROL_CLASS), i.inputElement.tabIndex = 0;
      const r = {
        ...t,
        inputBox: i,
        validationErrorMessageElement: n
      };
      return this.addSettingElementFocusHandler(r), r;
    }
    renderElement(e, t, n) {
      super.renderSettingElement(e, t, n);
    }
    renderValue(e, t, n) {
      const i = e.valueType === "integer" || e.valueType === "nullable-integer" ? parseInt : parseFloat,
        r = e.valueType === "nullable-integer" || e.valueType === "nullable-number" ? s => s === "" ? null : i(s) : i;
      t.onChange = void 0, t.inputBox.value = typeof e.value == "number" ? e.value.toString() : "", t.inputBox.step = e.valueType.includes("integer") ? "1" : "any", t.inputBox.setAriaLabel(e.setting.key), t.onChange = s => {
        q1r(e, t, !1) || n(r(s));
      }, q1r(e, t, !0);
    }
  },
  cYS = class extends NS {
    constructor() {
      super(...arguments), this.templateId = A0m;
    }
    renderTemplate(e) {
      e.classList.add("setting-item"), e.classList.add("setting-item-bool");
      const t = new We(),
        n = Ze(e, YI(NS.CONTENTS_SELECTOR));
      n.classList.add("settings-row-inner-container");
      const i = Ze(n, YI(".setting-item-title")),
        r = Ze(i, YI("span.setting-item-category")),
        s = Ze(i, YI("span.setting-item-label")),
        o = t.add(new xWe(s)),
        a = this._instantiationService.createInstance(U1r, i),
        c = Ze(n, YI(".setting-item-value-description")),
        l = Ze(c, YI(".setting-item-bool-control")),
        u = Ze(c, YI(".setting-item-description")),
        h = Ze(n, YI(".setting-item-modified-indicator"));
      t.add(this._hoverService.setupDelayedHover(h, {
        content: k(8743, null)
      }));
      const p = Ze(n, YI(".setting-item-deprecation-message")),
        g = new z3({
          icon: Oe.check,
          actionClassName: "setting-value-checkbox",
          isChecked: !0,
          title: "",
          ...d9t
        });
      l.appendChild(g.domNode), t.add(g), t.add(g.onChange(() => {
        b.onChange(g.checked);
      })), t.add(Yt(u, On.MOUSE_DOWN, y => {
        y.target.tagName.toLowerCase() !== "a" && (b.checkbox.checked = !b.checkbox.checked, b.onChange(g.checked)), Xc.stop(y);
      })), g.domNode.classList.add(NS.CONTROL_CLASS);
      const f = Ze(n, YI(".setting-toolbar-container")),
        v = this.renderSettingToolbar(f);
      t.add(v);
      const b = {
        toDispose: t,
        elementDisposables: t.add(new We()),
        containerElement: n,
        categoryElement: r,
        labelElement: o,
        controlElement: l,
        checkbox: g,
        descriptionElement: u,
        deprecationWarningElement: p,
        indicatorsLabel: a,
        toolbar: v
      };
      return this.addSettingElementFocusHandler(b), t.add(Yt(l, "mousedown", y => y.stopPropagation())), t.add(Yt(i, On.MOUSE_ENTER, y => n.classList.add("mouseover"))), t.add(Yt(i, On.MOUSE_LEAVE, y => n.classList.remove("mouseover"))), b;
    }
    renderElement(e, t, n) {
      super.renderSettingElement(e, t, n);
    }
    renderValue(e, t, n) {
      t.onChange = void 0, t.checkbox.checked = e.value, t.checkbox.setTitle(e.setting.key), t.onChange = n;
    }
  },
  lYS = class extends NS {
    constructor() {
      super(...arguments), this.templateId = B0m, this._onDidDismissExtensionSetting = this._register(new be()), this.onDidDismissExtensionSetting = this._onDidDismissExtensionSetting.event;
    }
    renderTemplate(e) {
      const t = super.renderCommonTemplate(null, e, "extension-toggle"),
        n = new Kx(t.containerElement, {
          title: !1,
          ...RI
        });
      n.element.classList.add("setting-item-extension-toggle-button"), n.label = k(8744, null);
      const i = new Kx(t.containerElement, {
        title: !1,
        secondary: !0,
        ...RI
      });
      i.element.classList.add("setting-item-extension-dismiss-button"), i.label = k(8745, null);
      const r = {
        ...t,
        actionButton: n,
        dismissButton: i
      };
      return this.addSettingElementFocusHandler(r), r;
    }
    renderElement(e, t, n) {
      super.renderSettingElement(e, t, n);
    }
    renderValue(e, t, n) {
      t.elementDisposables.clear();
      const i = e.setting.displayExtensionId;
      t.elementDisposables.add(t.actionButton.onDidClick(async () => {
        this._commandService.executeCommand("extension.open", i);
      })), t.elementDisposables.add(t.dismissButton.onDidClick(async () => {
        this._onDidDismissExtensionSetting.fire(i);
      }));
    }
  },
  Aya = class extends Ee {
    constructor(e, t, n) {
      super(), this._instantiationService = e, this._contextMenuService = t, this._contextViewService = n, this._onDidChangeSetting = this._register(new be()), this.settingActions = [new dr("settings.resetSetting", k(8746, null), void 0, void 0, async a => {
        a instanceof Jne && (a.isUntrusted || this._onDidChangeSetting.fire({
          key: a.setting.key,
          value: void 0,
          type: a.setting.type,
          manualReset: !0,
          scope: a.setting.scope
        }));
      }), new Jc(), this._instantiationService.createInstance(IRt), this._instantiationService.createInstance(xRt), this._instantiationService.createInstance(ARt)];
      const i = (a, c) => this.getActionsForSetting(a, c),
        r = a => [],
        s = this._instantiationService.createInstance(lYS, [], r),
        o = [this._instantiationService.createInstance(cYS, this.settingActions, i), this._instantiationService.createInstance(aYS, this.settingActions, i), this._instantiationService.createInstance(ZKS, this.settingActions, i), this._instantiationService.createInstance($0m, this.settingActions, i), this._instantiationService.createInstance(XKS, this.settingActions, i), this._instantiationService.createInstance(iYS, this.settingActions, i), this._instantiationService.createInstance(rYS, this.settingActions, i), this._instantiationService.createInstance(eYS, this.settingActions, i), this._instantiationService.createInstance(tYS, this.settingActions, i), this._instantiationService.createInstance(sYS, this.settingActions, i), this._instantiationService.createInstance(QKS, this.settingActions, i), this._instantiationService.createInstance(JKS, this.settingActions, i), s];
      this.onDidClickOverrideElement = It.any(...o.map(a => a.onDidClickOverrideElement)), this.onDidChangeSetting = It.any(...o.map(a => a.onDidChangeSetting), this._onDidChangeSetting.event), this.onDidDismissExtensionSetting = s.onDidDismissExtensionSetting, this.onDidOpenSettings = It.any(...o.map(a => a.onDidOpenSettings)), this.onDidClickSettingLink = It.any(...o.map(a => a.onDidClickSettingLink)), this.onDidFocusSetting = It.any(...o.map(a => a.onDidFocusSetting)), this.onDidChangeSettingHeight = It.any(...o.map(a => a.onDidChangeSettingHeight)), this.onApplyFilter = It.any(...o.map(a => a.onApplyFilter)), this.allRenderers = [...o, this._instantiationService.createInstance(Iya), this._instantiationService.createInstance(xya)];
    }
    getActionsForSetting(e, t) {
      const n = [];
      return !(e.scope && NIe.includes(e.scope)) && t === 3 && n.push(this._instantiationService.createInstance(RRt, e)), n.length && n.splice(0, 0, new Jc()), n;
    }
    cancelSuggesters() {
      this._contextViewService.hideContextView();
    }
    showContextMenu(e, t) {
      const n = t.querySelector(".monaco-toolbar");
      n && this._contextMenuService.showContextMenu({
        getActions: () => this.settingActions,
        getAnchor: () => n,
        getActionsContext: () => e
      });
    }
    getSettingDOMElementForDOMElement(e) {
      const t = uue(e, NS.CONTENTS_CLASS);
      return t || null;
    }
    getDOMElementsForSettingKey(e, t) {
      return e.querySelectorAll(`[${NS.SETTING_KEY_ATTR}="${t}"]`);
    }
    getKeyForDOMElementInSetting(e) {
      const t = this.getSettingDOMElementForDOMElement(e);
      return t && t.getAttribute(NS.SETTING_KEY_ATTR);
    }
    getIdForDOMElementInSetting(e) {
      const t = this.getSettingDOMElementForDOMElement(e);
      return t && t.getAttribute(NS.SETTING_ID_ATTR);
    }
    dispose() {
      super.dispose(), this.settingActions.forEach(e => {
        o$(e) && e.dispose();
      }), this.allRenderers.forEach(e => {
        o$(e) && e.dispose();
      });
    }
  };
Aya = re([C(0, wt), C(1, Jo), C(2, Mv)], Aya);
function q1r(e, t, n) {
  if (e.setting.validator) {
    const i = e.setting.validator(t.inputBox.value);
    if (i) {
      t.containerElement.classList.add("invalid-input"), t.validationErrorMessageElement.innerText = i;
      const r = k(8747, null);
      return t.inputBox.inputElement.parentElement.setAttribute("aria-label", [r, i].join(" ")), n || _x(r + " " + i), !0;
    } else t.inputBox.inputElement.parentElement.removeAttribute("aria-label");
  }
  return t.containerElement.classList.remove("invalid-input"), !1;
}
function z1r(e, t, n, i) {
  if (t.containerElement.classList.add("invalid-input"), e.setting.validator) {
    const r = e.setting.validator(n);
    if (r && r !== "") {
      t.containerElement.classList.add("invalid-input"), t.validationErrorMessageElement.innerText = r;
      const s = k(8748, null);
      return t.containerElement.setAttribute("aria-label", [e.setting.key, s, r].join(" ")), i || _x(s + " " + r), !0;
    } else t.containerElement.setAttribute("aria-label", e.setting.key), t.containerElement.classList.remove("invalid-input");
  }
  return !1;
}
function j0m(e) {
  for (let t = 0; t < e.childNodes.length; t++) {
    const n = e.childNodes.item(t);
    (n.tagName && n.tagName.toLowerCase()) === "img" ? n.remove() : j0m(n);
  }
}
function Rya(e, t = !0) {
  return e.replace(/`#([^#\s`]+)#`|'#([^#\s']+)#'/g, (n, i, r) => {
    const s = i ?? r,
      o = _0m(s),
      a = `${o.category}: ${o.label}`;
    return t ? `[${a}](#${s} "${s}")` : `"${a}"`;
  });
}
function V0m(e) {
  return e && e.replace(/\n/g, "\\n").replace(/\r/g, "\\r");
}
var K1r = class {
  constructor(e, t) {
    this.viewState = e, this.environmentService = t;
  }
  filter(e, t) {
    if (this.viewState.filterToCategory && e instanceof Jne && !this.settingContainedInGroup(e.setting, this.viewState.filterToCategory)) return !1;
    if (e instanceof Jne && this.viewState.settingsTarget !== 3) {
      const n = !!this.environmentService.remoteAuthority;
      if (!e.matchesScope(this.viewState.settingsTarget, n)) return !1;
    }
    return e instanceof K4 ? typeof e.count == "number" ? e.count > 0 : bR.Recurse : !(e instanceof wya && (this.viewState.tagFilters?.size || this.viewState.filterToCategory));
  }
  settingContainedInGroup(e, t) {
    return t.children.some(n => n instanceof K4 ? this.settingContainedInGroup(e, n) : n instanceof Jne ? n.setting.key === e.key : !1);
  }
};
K1r = re([C(1, nr)], K1r);
var uYS = class extends F0i {
    getTemplateId(e) {
      if (e instanceof K4) return F0m;
      if (e instanceof Jne) return e.valueType === Dy.ExtensionToggle ? B0m : e.isConfigured && Lfm(e.value, e.setting.type) ? V1r : e.valueType === Dy.Boolean ? A0m : e.valueType === Dy.Integer || e.valueType === Dy.Number || e.valueType === Dy.NullableInteger || e.valueType === Dy.NullableNumber ? I0m : e.valueType === Dy.MultilineString ? E0m : e.valueType === Dy.String ? T0m : e.valueType === Dy.Enum ? x0m : e.valueType === Dy.Array ? R0m : e.valueType === Dy.Exclude ? M0m : e.valueType === Dy.Include ? D0m : e.valueType === Dy.Object ? P0m : e.valueType === Dy.BooleanObject ? L0m : e.valueType === Dy.ComplexObject ? N0m : (e.valueType === Dy.LanguageTag, V1r);
      if (e instanceof wya) return O0m;
      throw new Error("unknown element type: " + e);
    }
    hasDynamicHeight(e) {
      return !(e instanceof K4);
    }
    estimateHeight(e) {
      return e instanceof K4 ? 42 : e instanceof Jne && e.valueType === Dy.Boolean ? 78 : 104;
    }
  },
  dYS = class extends bkn {
    isCollapsible(e) {
      return !1;
    }
    setCollapsed(e, t, n) {
      return !1;
    }
  },
  hYS = class {
    constructor(e, t, n) {
      this.configurationService = e, this.languageService = t, this.userDataProfilesService = n;
    }
    getAriaLabel(e) {
      if (e instanceof Jne) {
        const t = [];
        if (t.push(`${e.displayCategory} ${e.displayLabel}.`), e.isConfigured) {
          const r = k(8749, null);
          t.push(r);
        }
        const n = mKS(e, this.configurationService, this.userDataProfilesService, this.languageService);
        n.length && t.push(`${n}.`);
        const i = p6e({
          value: Rya(e.description, !1)
        });
        return i.length && t.push(i), t.join(" ");
      } else return e instanceof K4 ? e.label : e.id;
    }
    getWidgetAriaLabel() {
      return k(8750, null);
    }
  },
  Mya = class extends XMe {
    constructor(e, t, n, i, r, s, o, a, c) {
      super("SettingsTree", e, new uYS(), n, {
        horizontalScrolling: !1,
        supportDynamicHeights: !0,
        scrollToActiveElement: !0,
        identityProvider: {
          getId(l) {
            return l.id;
          }
        },
        accessibilityProvider: new hYS(s, a, c),
        styleController: l => new H0i(pS(e), l),
        filter: o.createInstance(K1r, t),
        smoothScrolling: s.getValue("workbench.list.smoothScrolling"),
        multipleSelectionSupport: !1,
        findWidgetEnabled: !1,
        renderIndentGuides: gvt.None,
        transformOptimization: !1
      }, o, i, r, s), this.getHTMLElement().classList.add("settings-editor-tree"), this.style(h0e({
        listBackground: Fh,
        listActiveSelectionBackground: Fh,
        listActiveSelectionForeground: pd,
        listFocusAndSelectionBackground: Fh,
        listFocusAndSelectionForeground: pd,
        listFocusBackground: Fh,
        listFocusForeground: pd,
        listHoverForeground: pd,
        listHoverBackground: Fh,
        listHoverOutline: Fh,
        listFocusOutline: Fh,
        listInactiveSelectionBackground: Fh,
        listInactiveSelectionForeground: pd,
        listInactiveFocusBackground: Fh,
        listInactiveFocusOutline: Fh,
        treeIndentGuidesStroke: void 0,
        treeInactiveIndentGuidesStroke: void 0
      })), this.disposables.add(s.onDidChangeConfiguration(l => {
        l.affectsConfiguration("workbench.list.smoothScrolling") && this.updateOptions({
          smoothScrolling: s.getValue("workbench.list.smoothScrolling")
        });
      }));
    }
    createModel(e, t) {
      return new dYS(e, t);
    }
  };
Mya = re([C(3, Tn), C(4, fu), C(5, Une), C(6, wt), C(7, gc), C(8, zb)], Mya);
var IRt = class extends dr {
  constructor(e) {
    super(IRt.ID, IRt.LABEL), this.clipboardService = e;
  }
  async run(e) {
    return e && (await this.clipboardService.writeText(e.setting.key)), Promise.resolve(void 0);
  }
};
IRt.ID = "settings.copySettingId", IRt.LABEL = k(8751, null), IRt = re([C(0, Fu)], IRt);
var xRt = class extends dr {
  constructor(e) {
    super(xRt.ID, xRt.LABEL), this.clipboardService = e;
  }
  async run(e) {
    if (e) {
      const t = `"${e.setting.key}": ${JSON.stringify(e.value, void 0, "  ")}`;
      await this.clipboardService.writeText(t);
    }
    return Promise.resolve(void 0);
  }
};
xRt.ID = "settings.copySettingAsJSON", xRt.LABEL = k(8752, null), xRt = re([C(0, Fu)], xRt);
var ARt = class extends dr {
  constructor(e, t) {
    super(ARt.ID, ARt.LABEL), this.clipboardService = e, this.productService = t;
  }
  async run(e) {
    if (e) {
      const t = e.setting.key,
        n = this.productService.urlProtocol,
        i = Ae.from({
          scheme: n,
          authority: i4o,
          path: `/${t}`
        }, !0);
      await this.clipboardService.writeText(i.toString());
    }
    return Promise.resolve(void 0);
  }
};
ARt.ID = "settings.copySettingAsURL", ARt.LABEL = k(8753, null), ARt = re([C(0, Fu), C(1, Ko)], ARt);
var RRt = class extends dr {
  constructor(e, t) {
    super(RRt.ID, RRt.LABEL), this.setting = e, this.configService = t, this._register(It.filter(t.onDidChangeConfiguration, n => n.affectsConfiguration(Gz))(() => this.update())), this.update();
  }
  update() {
    const e = this.configService.getValue(Gz);
    this.checked = e.includes(this.setting.key);
  }
  async run() {
    const e = this.configService.getValue(Gz) ?? [];
    this.checked ? e.splice(e.indexOf(this.setting.key), 1) : e.push(this.setting.key);
    const t = eg(e);
    this.checked ? (await this.configService.updateValue(this.setting.key, this.configService.inspect(this.setting.key).application?.value, 3), await this.configService.updateValue(Gz, t.length ? t : void 0, 3)) : (await this.configService.updateValue(Gz, t.length ? t : void 0, 3), await this.configService.updateValue(this.setting.key, this.configService.inspect(this.setting.key).userLocal?.value, 3));
  }
};
RRt.ID = "settings.applyToAllProfiles", RRt.LABEL = k(8754, null), RRt = re([C(1, Une)], RRt), I(), Jt(), cw(), NV(), Bue(), Ag(), we(), ut(), Sn(), dn(), yu(), nt(), Em(), rf(), oc(), jr();
var q0m = ze,
  Dya = class {
    constructor(e, t) {
      this._viewState = e, this.environmentService = t, this._currentSearchModel = null;
    }
    get settingsTreeRoot() {
      return this._settingsTreeRoot;
    }
    set settingsTreeRoot(e) {
      this._settingsTreeRoot = e, this.update();
    }
    get currentSearchModel() {
      return this._currentSearchModel;
    }
    set currentSearchModel(e) {
      this._currentSearchModel = e, this.update();
    }
    get children() {
      return this._settingsTreeRoot.children;
    }
    update() {
      this._settingsTreeRoot && this.updateGroupCount(this._settingsTreeRoot);
    }
    updateGroupCount(e) {
      e.children.forEach(n => {
        n instanceof K4 && this.updateGroupCount(n);
      });
      const t = e.children.filter(n => n instanceof K4).reduce((n, i) => n + i.count, 0);
      e.count = t + this.getGroupCount(e);
    }
    getGroupCount(e) {
      return e.children.filter(t => {
        if (!(t instanceof Jne) || this._currentSearchModel && !this._currentSearchModel.root.containsSetting(t.setting.key)) return !1;
        const n = !!this.environmentService.remoteAuthority;
        return t.matchesScope(this._viewState.settingsTarget, n) && t.matchesAllTags(this._viewState.tagFilters) && t.matchesAnyFeature(this._viewState.featureFilters) && t.matchesAnyExtension(this._viewState.extensionFilters) && t.matchesAnyId(this._viewState.idFilters);
      }).length;
    }
  };
Dya = re([C(1, nr)], Dya);
var z0m = "settings.toc.entry",
  pYS = class {
    constructor(e) {
      this._hoverService = e, this.templateId = z0m;
    }
    renderTemplate(e) {
      return {
        labelElement: Ze(e, q0m(".settings-toc-entry")),
        countElement: Ze(e, q0m(".settings-toc-count")),
        elementDisposables: new We()
      };
    }
    renderElement(e, t, n) {
      n.elementDisposables.clear();
      const i = e.element,
        r = i.count,
        s = i.label;
      n.labelElement.textContent = s, n.elementDisposables.add(this._hoverService.setupDelayedHover(n.labelElement, {
        content: s
      })), r ? n.countElement.textContent = ` (${r})` : n.countElement.textContent = "";
    }
    disposeTemplate(e) {
      e.elementDisposables.dispose();
    }
  },
  mYS = class {
    getTemplateId(e) {
      return z0m;
    }
    getHeight(e) {
      return 22;
    }
  };
function K0m(e, t) {
  const n = e.children.filter(i => i instanceof K4);
  return ba.map(n, i => {
    const r = i.children.some(s => s instanceof K4);
    return {
      element: i,
      collapsed: void 0,
      collapsible: r,
      children: i instanceof K4 ? K0m(i, t) : void 0
    };
  });
}