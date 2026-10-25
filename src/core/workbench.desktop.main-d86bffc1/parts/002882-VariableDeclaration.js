var G1r = class extends VKn {
  constructor(e, t, n, i) {
    super(e, t, n), this.hoverService = i, this.currentSettingKey = "";
  }
  setValue(e, t) {
    Pl(t) && t.settingKey !== this.currentSettingKey && (this.model.setEditKey("none"), this.model.select(null), this.currentSettingKey = t.settingKey), super.setValue(e);
  }
  isItemNew(e) {
    return !e.key.data && !e.value.data;
  }
  getEmptyItem() {
    return {
      key: {
        type: "string",
        data: ""
      },
      value: {
        type: "boolean",
        data: !1
      },
      removable: !1,
      resetable: !0
    };
  }
  getContainerClasses() {
    return ["setting-list-object-widget"];
  }
  getActionsForItem(e, t) {
    return [];
  }
  isAddButtonVisible() {
    return !1;
  }
  renderHeader() {}
  renderDataOrEditItem(e, t, n) {
    const i = this.renderEdit(e, t);
    return i.setAttribute("role", "listitem"), i;
  }
  renderItem(e, t) {
    const n = PB(".blank-row"),
      i = PB(".blank-row-key");
    return {
      rowElement: n,
      keyElement: i
    };
  }
  renderEdit(e, t) {
    const n = PB(".setting-list-edit-row.setting-list-object-row.setting-item-bool"),
      i = {
        ...e
      },
      r = u => {
        i.value.data = u, this.handleItemChange(e, i, t);
      },
      s = e.keyDescription ? `${e.keyDescription} (${e.key.data})` : e.key.data,
      {
        element: o,
        widget: a
      } = this.renderEditWidget(i.value.data, s, r);
    n.appendChild(o);
    const c = Ze(n, PB(".setting-list-object-value"));
    c.textContent = s;
    const l = {
      rowElement: n,
      keyElement: c,
      valueElement: a.domNode
    };
    return this.addTooltipsToRow(l, e), this.listDisposables.add(Yt(c, On.MOUSE_DOWN, u => {
      u.target.tagName.toLowerCase() !== "a" && (a.checked = !a.checked, r(a.checked)), Xc.stop(u);
    })), n;
  }
  renderEditWidget(e, t, n) {
    const i = new z3({
      icon: Oe.check,
      actionClassName: "setting-value-checkbox",
      isChecked: e,
      title: t,
      ...d9t
    });
    this.listDisposables.add(i);
    const r = PB(".setting-list-object-input");
    return r.classList.add("setting-list-object-input-key-checkbox"), i.domNode.classList.add("setting-value-checkbox"), r.appendChild(i.domNode), this.listDisposables.add(Yt(r, On.MOUSE_DOWN, s => {
      i.checked = !i.checked, n(i.checked), s.stopImmediatePropagation();
    })), {
      widget: i,
      element: r
    };
  }
  addTooltipsToRow(e, t) {
    const n = k(8792, null, t.key.data, t.value.data),
      i = t.keyDescription ?? n,
      {
        rowElement: r,
        keyElement: s,
        valueElement: o
      } = e;
    this.listDisposables.add(this.hoverService.setupDelayedHover(s, {
      content: i
    })), o.setAttribute("aria-label", n), r.setAttribute("aria-label", n);
  }
  getLocalizedStrings() {
    return {
      deleteActionTooltip: k(8793, null),
      resetActionTooltip: k(8794, null),
      editActionTooltip: k(8795, null),
      addButtonLabel: k(8796, null),
      keyHeaderText: k(8797, null),
      valueHeaderText: k(8798, null)
    };
  }
};
G1r = re([C(1, Gr), C(2, Mv), C(3, _a)], G1r);
var YI = ze;
function PKS(e) {
  const t = typeof e.defaultValue == "object" ? e.defaultValue ?? {} : {},
    n = e.isConfigured ? {
      ...t,
      ...e.scopeValue
    } : t;
  return Object.keys(n).filter(i => !!n[i]).map(i => {
    const r = t[i];
    let s;
    if (r === n[i] && e.setting.type === "object" && e.defaultValueSource instanceof Map) {
      const c = e.defaultValueSource.get(`${e.setting.key}.${i}`);
      s = typeof c == "string" ? c : c?.displayName;
    }
    const o = n[i],
      a = typeof o == "boolean" ? void 0 : o.when;
    return {
      value: {
        type: "string",
        data: i
      },
      sibling: a,
      elementType: e.valueType,
      source: s
    };
  });
}
function LKS(e, t) {
  const n = new Set(e);
  return t.forEach(({
    key: i
  }) => n.delete(i.data)), n.size === 0;
}
function zKn(e) {
  if (e.anyOf) return e.anyOf.map(zKn).flat();
  const t = e.enumDescriptions ?? [];
  return (e.enum ?? []).map((n, i) => {
    const r = i < t.length ? t[i] : void 0;
    return {
      value: n,
      description: r
    };
  });
}
function KKn(e) {
  return e.anyOf ? e.anyOf.map(KKn).some(n => n === "enum") ? "enum" : "string" : e.type === "boolean" ? "boolean" : e.type === "string" && Pl(e.enum) && e.enum.length > 0 ? "enum" : "string";
}
function Eya(e, t, n) {
  return e === "boolean" ? {
    type: e,
    data: !!t
  } : e === "enum" ? {
    type: e,
    data: "" + t,
    options: n
  } : {
    type: e,
    data: "" + t
  };
}
function y0m(e) {
  const t = typeof e.defaultValue == "object" ? e.defaultValue ?? {} : {},
    n = typeof e.scopeValue == "object" ? e.scopeValue ?? {} : {},
    i = e.isConfigured ? {
      ...t,
      ...n
    } : e.hasPolicyValue ? e.scopeValue : t,
    {
      objectProperties: r,
      objectPatternProperties: s,
      objectAdditionalProperties: o
    } = e.setting,
    a = Object.entries(s ?? {}).map(([l, u]) => ({
      pattern: new RegExp(l),
      schema: u
    })),
    c = Object.entries(r ?? {}).map(([l, u]) => ({
      value: l,
      description: u.description
    }));
  return Object.keys(i).map(l => {
    const u = t[l];
    let h;
    if (u === i[l] && e.setting.type === "object" && e.defaultValueSource instanceof Map) {
      const b = e.defaultValueSource.get(`${e.setting.key}.${l}`);
      h = typeof b == "string" ? b : b?.displayName;
    }
    if (Pl(r) && l in r) {
      const b = zKn(r[l]);
      return {
        key: {
          type: "enum",
          data: l,
          options: c
        },
        value: Eya(KKn(r[l]), i[l], b),
        keyDescription: r[l].description,
        removable: wf(u),
        resetable: !wf(u),
        source: h
      };
    }
    const p = u === void 0 || Cya(e.setting.key),
      g = !!u && u !== i[l],
      f = a.find(({
        pattern: b
      }) => b.test(l))?.schema;
    if (f) {
      const b = zKn(f);
      return {
        key: {
          type: "string",
          data: l
        },
        value: Eya(KKn(f), i[l], b),
        keyDescription: f.description,
        removable: p,
        resetable: g,
        source: h
      };
    }
    const v = zKn(typeof o == "boolean" ? {} : o ?? {});
    return {
      key: {
        type: "string",
        data: l
      },
      value: Eya(typeof o == "object" ? KKn(o) : "string", i[l], v),
      keyDescription: typeof o == "object" ? o.description : void 0,
      removable: p,
      resetable: g,
      source: h
    };
  }).filter(l => !wf(l.value.data));
}
function NKS(e) {
  const t = typeof e.defaultValue == "object" ? e.defaultValue ?? {} : {},
    n = typeof e.scopeValue == "object" ? e.scopeValue ?? {} : {},
    i = e.isConfigured ? {
      ...t,
      ...n
    } : t,
    {
      objectProperties: r
    } = e.setting,
    s = [];
  for (const o in r) {
    const a = t[o];
    let c;
    if (a === i[o] && e.setting.type === "object" && e.defaultValueSource instanceof Map) {
      const l = e.defaultValueSource.get(o);
      c = typeof l == "string" ? l : l?.displayName;
    }
    s.push({
      key: {
        type: "string",
        data: o
      },
      value: {
        type: "boolean",
        data: !!i[o]
      },
      keyDescription: r[o].description,
      removable: !1,
      resetable: !0,
      source: c
    });
  }
  return s;
}
function OKS(e) {
  return (t, n) => {
    const i = [];
    return e.setting.enum && e.setting.enum.forEach((r, s) => {
      if (!e.setting.uniqueItems || n !== void 0 && r === t[n] || !t.includes(r)) {
        const o = e.setting.enumDescriptions?.[s];
        i.push({
          value: r,
          description: o
        });
      }
    }), i.length > 0 ? {
      type: "enum",
      data: i[0].value,
      options: i
    } : void 0;
  };
}
function FKS(e) {
  const {
      objectProperties: t
    } = e.setting,
    n = Object.keys(t ?? {});
  return i => {
    const r = new Set(i),
      s = [];
    return n.forEach(o => {
      r.has(o) || s.push({
        value: o,
        description: t[o].description
      });
    }), s.length > 0 ? {
      type: "enum",
      data: s[0].value,
      options: s
    } : void 0;
  };
}
function BKS(e) {
  const {
      objectProperties: t,
      objectPatternProperties: n,
      objectAdditionalProperties: i
    } = e.setting,
    r = Object.entries(n ?? {}).map(([s, o]) => ({
      pattern: new RegExp(s),
      schema: o
    }));
  return s => {
    let o;
    Pl(t) && s in t && (o = t[s]);
    const a = o ?? r.find(({
      pattern: c
    }) => c.test(s))?.schema;
    if (Pl(a) ? o = a : Pl(i) && typeof i == "object" && (o = i), Pl(o)) {
      const c = KKn(o);
      if (c === "boolean") return {
        type: c,
        data: o.default ?? !0
      };
      if (c === "enum") {
        const l = zKn(o);
        return {
          type: c,
          data: o.default ?? l[0].value,
          options: l
        };
      } else return {
        type: c,
        data: o.default ?? ""
      };
    }
  };
}
function j1r(e) {
  return e === "number" || e === "integer";
}
function UKS(e, t) {
  const n = {};
  for (const i in t) {
    let r;
    const s = e.setting.objectPatternProperties,
      o = e.setting.objectProperties,
      a = e.setting.objectAdditionalProperties;
    if (o) {
      for (const c in o) if (c === i) {
        r = j1r(o[c].type);
        break;
      }
    }
    if (r === void 0 && s) {
      for (const c in s) if (i.match(c)) {
        r = j1r(s[c].type);
        break;
      }
    }
    r === void 0 && a && typeof a != "boolean" && j1r(a.type) && (r = !0), n[i] = r ? Number(t[i]) : t[i];
  }
  return n;
}
function $KS(e) {
  if (!e.value || !Array.isArray(e.value)) return [];
  if (e.setting.arrayItemType === "enum") {
    let t = [];
    return e.setting.enum && (t = e.setting.enum.map((n, i) => ({
      value: n,
      description: e.setting.enumDescriptions?.[i]
    }))), e.value.map(n => ({
      value: {
        type: "enum",
        data: n,
        options: t
      }
    }));
  } else return e.value.map(t => ({
    value: {
      type: "string",
      data: t
    }
  }));
}
function HKS(e, t) {
  return e.setting.enum && e.setting.uniqueItems ? e.setting.enum.length - t.length > 0 : !0;
}
function S0m(e, t, n) {
  const i = C0m(t);
  return {
    tree: k0m(e, i, n),
    leftoverSettings: i
  };
}
function WKS(e, t, n, i) {
  return [...C0m(e)].filter(s => s.restricted && v0m(s.key, t, n, i).isConfigured);
}
async function GKS(e, t) {
  const n = new Map(),
    i = (o, a, c) => {
      if (!n.has(o)) {
        const l = {
          id: o,
          label: a,
          children: []
        };
        n.set(o, l);
      }
      n.get(o).children.push(c);
    },
    r = async o => {
      const a = o.sections.map(g => g.settings).flat(),
        c = o.extensionInfo.id,
        l = await e.getExtension(c),
        u = l?.displayName ?? l?.name ?? c,
        p = {
          id: o.id && o.id !== c ? o.id : o.title,
          label: o.title,
          order: o.order,
          settings: a
        };
      i(c, u, p);
    },
    s = t.map(o => r(o));
  return Promise.all(s).then(() => {
    const o = [];
    for (const a of n.values()) {
      for (const c of a.children) c.settings?.sort((l, u) => BKn(l.order, u.order));
      if (a.children.length === 1) o.push({
        id: a.id,
        label: a.children[0].label,
        settings: a.children[0].settings
      });else {
        a.children.sort((l, u) => BKn(l.order, u.order));
        const c = a.children.find(l => l.label === a.label);
        if (c && !c.children) {
          const l = a.children.filter(u => u !== c);
          o.push({
            id: a.id,
            label: a.label,
            settings: c.settings,
            children: l
          });
        } else o.push(a);
      }
    }
    return o.sort((a, c) => a.label.localeCompare(c.label)), {
      id: "extensions",
      label: k(8736, null),
      children: o
    };
  });
}
function k0m(e, t, n) {
  let i;
  e.children && (i = e.children.filter(s => s.hide !== !0).map(s => k0m(s, t, n)).filter(s => s.children?.length || s.settings?.length));
  let r;
  if (e.settings && (r = e.settings.map(s => VKS(t, s, n)).flat()), !i && !r) throw new Error(`TOC node has no child groups or settings: ${e.id}`);
  return {
    id: e.id,
    label: e.label,
    children: i,
    settings: r
  };
}
var jKS = [/^settingsSync\..*/, /^sync\..*/, /^workbench.fontAliasing$/];
function VKS(e, t, n) {
  const i = [];
  return e.forEach(r => {
    zKS(r, t) && (i.push(r), e.delete(r));
  }), !i.length && !jKS.some(r => r.test(t)) && n.warn(`Settings pattern "${t}" doesn't match any settings`), i.sort((r, s) => r.key.localeCompare(s.key));
}
var w0m = new Map();
function qKS(e) {
  return e = KC(e).replace(/\\\*/g, ".*"), new RegExp(`^${e}$`, "i");
}
function zKS(e, t) {
  let n = w0m.get(t);
  return n || (n = qKS(t), w0m.set(t, n)), n.test(e.key);
}
function C0m(e) {
  const t = new Set();
  for (const n of e) for (const i of n.sections) for (const r of i.settings) (!r.overrides || !r.overrides.length) && t.add(r);
  return t;
}
var T0m = "settings.text.template",
  E0m = "settings.multilineText.template",
  I0m = "settings.number.template",
  x0m = "settings.enum.template",
  A0m = "settings.bool.template",
  R0m = "settings.array.template",
  M0m = "settings.exclude.template",
  D0m = "settings.include.template",
  P0m = "settings.object.template",
  L0m = "settings.boolObject.template",
  V1r = "settings.complex.template",
  N0m = "settings.complexObject.template",
  O0m = "settings.newExtensions.template",
  F0m = "settings.group.template",
  B0m = "settings.extensionToggle.template";
function KKS(e) {
  e.querySelectorAll(`
		[tabindex="0"],
		input:not([tabindex="-1"]),
		select:not([tabindex="-1"]),
		textarea:not([tabindex="-1"]),
		a:not([tabindex="-1"]),
		button:not([tabindex="-1"]),
		area:not([tabindex="-1"])
	`).forEach(n => {
    n.setAttribute(NS.ELEMENT_FOCUSABLE_ATTR, "true"), n.setAttribute("tabindex", "-1");
  });
}
function YKS(e) {
  e.querySelectorAll(`[${NS.ELEMENT_FOCUSABLE_ATTR}="true"]`).forEach(n => {
    n.removeAttribute(NS.ELEMENT_FOCUSABLE_ATTR), n.setAttribute("tabindex", "0");
  });
}
var NS = class extends Ee {
  constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f) {
    super(), this.settingActions = e, this.disposableActionFactory = t, this._themeService = n, this._contextViewService = i, this._openerService = r, this._instantiationService = s, this._commandService = o, this._contextMenuService = a, this._keybindingService = c, this._configService = l, this._extensionsService = u, this._extensionsWorkbenchService = h, this._productService = p, this._telemetryService = g, this._hoverService = f, this._onDidClickOverrideElement = this._register(new be()), this.onDidClickOverrideElement = this._onDidClickOverrideElement.event, this._onDidChangeSetting = this._register(new be()), this.onDidChangeSetting = this._onDidChangeSetting.event, this._onDidOpenSettings = this._register(new be()), this.onDidOpenSettings = this._onDidOpenSettings.event, this._onDidClickSettingLink = this._register(new be()), this.onDidClickSettingLink = this._onDidClickSettingLink.event, this._onDidFocusSetting = this._register(new be()), this.onDidFocusSetting = this._onDidFocusSetting.event, this._onDidChangeIgnoredSettings = this._register(new be()), this.onDidChangeIgnoredSettings = this._onDidChangeIgnoredSettings.event, this._onDidChangeSettingHeight = this._register(new be()), this.onDidChangeSettingHeight = this._onDidChangeSettingHeight.event, this._onApplyFilter = this._register(new be()), this.onApplyFilter = this._onApplyFilter.event, this.markdownRenderer = s.createInstance(b2, {}), this.ignoredSettings = e_m(O0r(), this._configService), this._register(this._configService.onDidChangeConfiguration(v => {
      this.ignoredSettings = e_m(O0r(), this._configService), this._onDidChangeIgnoredSettings.fire();
    }));
  }
  renderCommonTemplate(e, t, n) {
    t.classList.add("setting-item"), t.classList.add("setting-item-" + n);
    const i = new We(),
      r = Ze(t, YI(NS.CONTENTS_SELECTOR));
    r.classList.add("settings-row-inner-container");
    const s = Ze(r, YI(".setting-item-title")),
      o = Ze(s, YI(".setting-item-cat-label-container")),
      a = Ze(o, YI("span.setting-item-category")),
      c = Ze(o, YI("span.setting-item-label")),
      l = i.add(new xWe(c)),
      u = i.add(this._instantiationService.createInstance(U1r, s)),
      h = Ze(r, YI(".setting-item-description")),
      p = Ze(r, YI(".setting-item-modified-indicator"));
    i.add(this._hoverService.setupDelayedHover(p, {
      content: k(8737, null)
    }));
    const g = Ze(r, YI(".setting-item-value")),
      f = Ze(g, YI("div.setting-item-control")),
      v = Ze(r, YI(".setting-item-deprecation-message")),
      b = Ze(r, YI(".setting-toolbar-container")),
      y = i.add(this.renderSettingToolbar(b)),
      w = {
        toDispose: i,
        elementDisposables: i.add(new We()),
        containerElement: r,
        categoryElement: a,
        labelElement: l,
        descriptionElement: h,
        controlElement: f,
        deprecationWarningElement: v,
        indicatorsLabel: u,
        toolbar: y
      };
    return i.add(Yt(f, On.MOUSE_DOWN, E => E.stopPropagation())), i.add(Yt(s, On.MOUSE_ENTER, E => r.classList.add("mouseover"))), i.add(Yt(s, On.MOUSE_LEAVE, E => r.classList.remove("mouseover"))), w;
  }
  addSettingElementFocusHandler(e) {
    const t = uw(e.containerElement);
    e.toDispose.add(t), e.toDispose.add(t.onDidBlur(() => {
      e.containerElement.classList.contains("focused") && e.containerElement.classList.remove("focused");
    })), e.toDispose.add(t.onDidFocus(() => {
      e.containerElement.classList.add("focused"), e.context && this._onDidFocusSetting.fire(e.context);
    }));
  }
  renderSettingToolbar(e) {
    const t = this._keybindingService.lookupKeybinding(RCm);
    let n = k(8738, null);
    return t && (n += ` (${t && t.getLabel()})`), new yve(e, this._contextMenuService, {
      toggleMenuTitle: n,
      renderDropdownAsChildElement: !tN,
      moreIcon: j5y
    });
  }
  renderSettingElement(e, t, n) {
    const i = e.element;
    i.inspectSelf(), n.context = i, n.toolbar.context = i;
    const r = this.disposableActionFactory(i.setting, i.settingsTarget);
    r.forEach(l => o$(l) && n.elementDisposables.add(l)), n.toolbar.setActions([], [...this.settingActions, ...r]);
    const s = i.setting;
    n.containerElement.classList.toggle("is-configured", i.isConfigured), n.containerElement.setAttribute(NS.SETTING_KEY_ATTR, i.setting.key), n.containerElement.setAttribute(NS.SETTING_ID_ATTR, i.id);
    const o = s.key + (i.isConfigured ? " - Modified" : "");
    if (n.categoryElement.textContent = i.displayCategory ? i.displayCategory + ": " : "", n.elementDisposables.add(this._hoverService.setupDelayedHover(n.categoryElement, {
      content: o
    })), n.labelElement.text = i.displayLabel, n.labelElement.title = o, n.descriptionElement.innerText = "", i.setting.descriptionIsMarkdown) {
      const l = this.renderSettingMarkdown(i, n.containerElement, i.description, n.elementDisposables);
      n.descriptionElement.appendChild(l);
    } else n.descriptionElement.innerText = i.description;
    n.indicatorsLabel.updateScopeOverrides(i, this._onDidClickOverrideElement, this._onApplyFilter), n.elementDisposables.add(this._configService.onDidChangeConfiguration(l => {
      l.affectsConfiguration(Gz) && n.indicatorsLabel.updateScopeOverrides(i, this._onDidClickOverrideElement, this._onApplyFilter);
    }));
    const a = l => this._onDidChangeSetting.fire({
        key: i.setting.key,
        value: l,
        type: n.context.valueType,
        manualReset: !1,
        scope: i.setting.scope
      }),
      c = i.setting.deprecationMessage || "";
    c && i.setting.deprecationMessageIsMarkdown ? (n.deprecationWarningElement.innerText = "", n.deprecationWarningElement.appendChild(this.renderSettingMarkdown(i, n.containerElement, i.setting.deprecationMessage, n.elementDisposables))) : n.deprecationWarningElement.innerText = c, n.deprecationWarningElement.prepend(YI(".codicon.codicon-error")), n.containerElement.classList.toggle("is-deprecated", !!c), this.renderValue(i, n, a), n.indicatorsLabel.updateWorkspaceTrust(i), n.indicatorsLabel.updateSyncIgnored(i, this.ignoredSettings), n.indicatorsLabel.updateDefaultOverrideIndicator(i), n.indicatorsLabel.updatePreviewIndicator(i), n.elementDisposables.add(this.onDidChangeIgnoredSettings(() => {
      n.indicatorsLabel.updateSyncIgnored(i, this.ignoredSettings);
    })), this.updateSettingTabbable(i, n), n.elementDisposables.add(i.onDidChangeTabbable(() => {
      this.updateSettingTabbable(i, n);
    }));
  }
  updateSettingTabbable(e, t) {
    e.tabbable ? YKS(t.containerElement) : KKS(t.containerElement);
  }
  renderSettingMarkdown(e, t, n, i) {
    n = Rya(n);
    const r = this.markdownRenderer.render({
      value: n,
      isTrusted: !0
    }, {
      actionHandler: {
        callback: s => {
          if (s.startsWith("#")) {
            const o = {
              source: e,
              targetKey: s.substring(1)
            };
            this._onDidClickSettingLink.fire(o);
          } else this._openerService.open(s, {
            allowCommands: !0
          }).catch(Vr);
        },
        disposables: i
      },
      asyncRenderCallback: () => {
        const s = t.clientHeight;
        s && this._onDidChangeSettingHeight.fire({
          element: e,
          height: s
        });
      }
    });
    return i.add(r), r.element.classList.add("setting-item-markdown"), j0m(r.element), r.element;
  }
  disposeTemplate(e) {
    e.toDispose.dispose();
  }
  disposeElement(e, t, n, i) {
    n.elementDisposables?.clear();
  }
};
NS.CONTROL_CLASS = "setting-control-focus-target", NS.CONTROL_SELECTOR = "." + NS.CONTROL_CLASS, NS.CONTENTS_CLASS = "setting-item-contents", NS.CONTENTS_SELECTOR = "." + NS.CONTENTS_CLASS, NS.ALL_ROWS_SELECTOR = ".monaco-list-row", NS.SETTING_KEY_ATTR = "data-key", NS.SETTING_ID_ATTR = "data-id", NS.ELEMENT_FOCUSABLE_ATTR = "data-focusable", NS = re([C(2, Gr), C(3, Mv), C(4, zs), C(5, wt), C(6, Wn), C(7, Jo), C(8, Yr), C(9, qt), C(10, Ua), C(11, mh), C(12, Ko), C(13, jh), C(14, _a)], NS);
var Iya = class {
  constructor(e) {
    this._commandService = e, this.templateId = F0m;
  }
  renderTemplate(e) {
    return e.classList.add("group-title"), {
      parent: e,
      toDispose: new We()
    };
  }
  renderElement(e, t, n) {
    n.parent.innerText = "";
    const i = Ze(n.parent, YI("div.settings-group-title-label.settings-row-inner-container"));
    i.classList.add(`settings-group-level-${e.element.level}`), i.textContent = e.element.label, e.element.isFirstGroup && i.classList.add("settings-group-first");
    const r = e.element.label.toLowerCase();
    if (r.includes("cursor") && !r.includes("pyright")) {
      i.textContent = e.element.label + " ";
      const s = document.createElement("a");
      s.textContent = "(full settings here)", s.style.color = "var(--vscode-textLink-foreground)", s.style.cursor = "pointer", s.onclick = () => {
        this._commandService.executeCommand(n0m.ID);
      }, s.target = "_blank", i.appendChild(s);
    }
  }
  disposeTemplate(e) {
    e.toDispose.dispose();
  }
};
Iya = re([C(0, Wn)], Iya);
var xya = class {
  constructor(e) {
    this._commandService = e, this.templateId = O0m;
  }
  renderTemplate(e) {
    const t = new We();
    e.classList.add("setting-item-new-extensions");
    const n = new Kx(e, {
      title: !0,
      ...RI
    });
    t.add(n), t.add(n.onDidClick(() => {
      i.context && this._commandService.executeCommand("workbench.extensions.action.showExtensionsWithIds", i.context.extensionIds);
    })), n.label = k(8739, null), n.element.classList.add("settings-new-extensions-button");
    const i = {
      button: n,
      toDispose: t
    };
    return i;
  }
  renderElement(e, t, n) {
    n.context = e.element;
  }
  disposeTemplate(e) {
    e.toDispose.dispose();
  }
};
xya = re([C(0, Wn)], xya);
var U0m = class G8a extends NS {
  constructor() {
    super(...arguments), this.templateId = V1r;
  }
  renderTemplate(t) {
    const n = this.renderCommonTemplate(null, t, "complex"),
      i = Ze(n.controlElement, YI("a.edit-in-settings-button"));
    i.classList.add(NS.CONTROL_CLASS), i.role = "button";
    const r = YI(".setting-item-validation-message");
    n.containerElement.appendChild(r);
    const s = {
      ...n,
      button: i,
      validationErrorMessageElement: r
    };
    return this.addSettingElementFocusHandler(s), s;
  }
  renderElement(t, n, i) {
    super.renderSettingElement(t, n, i);
  }
  renderValue(t, n, i) {
    const r = IHc(t.setting.key),
      s = k(8741, null, r),
      o = t.setting.isLanguageTagSetting;
    n.button.textContent = o ? s : G8a.EDIT_IN_JSON_LABEL;
    const a = c => {
      o ? this._onApplyFilter.fire(`@${DGe}${r}`) : this._onDidOpenSettings.fire(t.setting.key), c.preventDefault(), c.stopPropagation();
    };
    n.elementDisposables.add(Yt(n.button, On.CLICK, c => {
      a(c);
    })), n.elementDisposables.add(Yt(n.button, On.KEY_DOWN, c => {
      const l = new Cu(c);
      (l.equals(ve.Space) || l.equals(ve.Enter)) && a(c);
    })), this.renderValidations(t, n), o ? n.button.setAttribute("aria-label", s) : n.button.setAttribute("aria-label", `${G8a.EDIT_IN_JSON_LABEL}: ${t.setting.key}`);
  }
  renderValidations(t, n) {
    const i = t.isConfigured && Lfm(t.value, t.setting.type);
    if (i) {
      n.containerElement.classList.add("invalid-input"), n.validationErrorMessageElement.innerText = i;
      return;
    }
    n.containerElement.classList.remove("invalid-input");
  }
};
U0m.EDIT_IN_JSON_LABEL = k(8740, null);