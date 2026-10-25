var gYS = class {
    getWidgetAriaLabel() {
      return k(8799, null);
    }
    getAriaLabel(e) {
      return e && e instanceof K4 ? k(8800, null, e.label) : "";
    }
    getAriaLevel(e) {
      let t = 1;
      for (; e instanceof K4 && e.parent;) t++, e = e.parent;
      return t;
    }
  },
  Pya = class extends XMe {
    constructor(e, t, n, i, r, s, o) {
      const c = {
        filter: o.createInstance(K1r, t),
        multipleSelectionSupport: !1,
        identityProvider: {
          getId(l) {
            return l.id;
          }
        },
        styleController: l => new H0i(pS(e), l),
        accessibilityProvider: o.createInstance(gYS),
        collapseByDefault: !0,
        horizontalScrolling: !1,
        hideTwistiesOfChildlessElements: !0,
        renderIndentGuides: gvt.None
      };
      super("SettingsTOC", e, new mYS(), [new pYS(s)], c, o, n, i, r), this.style(h0e({
        listBackground: Fh,
        listFocusOutline: cN,
        listActiveSelectionBackground: Fh,
        listActiveSelectionForeground: O1r,
        listFocusAndSelectionBackground: Fh,
        listFocusAndSelectionForeground: O1r,
        listFocusBackground: Fh,
        listFocusForeground: o0m,
        listHoverForeground: o0m,
        listHoverBackground: Fh,
        listInactiveSelectionBackground: Fh,
        listInactiveSelectionForeground: O1r,
        listInactiveFocusBackground: Fh,
        listInactiveFocusOutline: Fh,
        treeIndentGuidesStroke: void 0,
        treeInactiveIndentGuidesStroke: void 0
      }));
    }
  };
Pya = re([C(2, Tn), C(3, fu), C(4, qt), C(5, _a), C(6, wt)], Pya), Gc(), QS(), OC(), L_(), mc(), I$(), Tm(), El(), I(), d0e(), ut(), ka();
var Lya = class extends BV {
  constructor(e, t, n, i, r) {
    super(e, {
      getActions: () => this.getActions()
    }, r, {
      ...t,
      actionRunner: n,
      classNames: e.class,
      anchorAlignmentProvider: () => i7.RIGHT,
      menuAsChild: !0
    }), this.searchWidget = i, this.suggestController = pP.get(this.searchWidget.inputWidget);
  }
  render(e) {
    super.render(e);
  }
  doSearchWidgetAction(e, t) {
    this.searchWidget.setValue(this.searchWidget.getValue().trimEnd() + " " + e), this.searchWidget.focus(), t && this.suggestController && this.suggestController.triggerSuggest();
  }
  createAction(e, t, n, i, r) {
    return {
      id: e,
      label: t,
      tooltip: n,
      class: void 0,
      enabled: !0,
      run: () => {
        this.doSearchWidgetAction(i, r);
      }
    };
  }
  createToggleAction(e, t, n, i) {
    const s = this.searchWidget.getValue().split(" ").includes(i);
    return {
      id: e,
      label: t,
      tooltip: n,
      class: void 0,
      enabled: !0,
      checked: s,
      run: () => {
        if (s) {
          const o = this.searchWidget.getValue().split(" ").filter(a => a !== i).join(" ");
          this.searchWidget.setValue(o);
        } else {
          const o = this.searchWidget.getValue().trimEnd(),
            a = o ? o + " " + i : i;
          this.searchWidget.setValue(a);
        }
        this.searchWidget.focus();
      }
    };
  }
  getActions() {
    return [this.createToggleAction("modifiedSettingsSearch", k(8722, null), k(8723, null), `@${fnn}`), this.createAction("extSettingsSearch", k(8724, null), k(8725, null), `@${R1r}`, !0), this.createAction("featuresSettingsSearch", k(8726, null), k(8727, null), `@${mce}`, !0), this.createAction("tagSettingsSearch", k(8728, null), k(8729, null), `@${gzS}`, !0), this.createAction("langSettingsSearch", k(8730, null), k(8731, null), `@${DGe}`, !0), this.createToggleAction("onlineSettingsSearch", k(8732, null), k(8733, null), "@tag:usesOnlineServices"), this.createToggleAction("policySettingsSearch", k(8734, null), k(8735, null), `@${vnn}`)];
  }
};
Lya = re([C(4, Jo)], Lya), Bg(), _h(), pr(), Xa(), bp(), py();
function Y0m(e) {
  return ba.map(e.children, t => ({
    element: t,
    children: t instanceof K4 ? Y0m(t) : void 0
  }));
}
function fYS(e, t) {
  e.hasElement(t) && e.rerender(t);
}