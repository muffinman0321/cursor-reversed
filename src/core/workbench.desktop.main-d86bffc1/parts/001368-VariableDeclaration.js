var MHi,
  DHi,
  yXs,
  SXs,
  DWt,
  ILn,
  PWt,
  LWt,
  NWt,
  X1e = W({
    "contextScopedHistoryWidget.js"() {
      "use strict";

      I(), z1i(), r7v(), sG(), Hr(), dn(), ob(), ut(), we(), Jt(), MHi = new Mt("suggestWidgetVisible", !1, k(2067, null)), DHi = "historyNavigationWidgetFocus", yXs = "historyNavigationForwardsEnabled", SXs = "historyNavigationBackwardsEnabled", DWt = void 0, ILn = [], PWt = class extends q1i {
        constructor(e, t, n, i) {
          super(e, t, n);
          const r = this._register(i.createScoped(this.element));
          this._register(MWt(r, this));
        }
      }, PWt = re([C(3, Tn)], PWt), LWt = class extends g9t {
        constructor(e, t, n, i) {
          super(e, t, n);
          const r = this._register(i.createScoped(this.inputBox.element));
          this._register(MWt(r, this.inputBox));
        }
      }, LWt = re([C(3, Tn)], LWt), NWt = class extends bXs {
        constructor(e, t, n, i, r = !1) {
          super(e, t, r, n);
          const s = this._register(i.createScoped(this.inputBox.element));
          this._register(MWt(s, this.inputBox));
        }
      }, NWt = re([C(3, Tn)], NWt), rs.registerCommandAndKeybindingRule({
        id: "history.showPrevious",
        weight: 200,
        when: he.and(he.has(DHi), he.equals(SXs, !0), he.not("isComposing"), MHi.isEqualTo(!1)),
        primary: ve.UpArrow,
        secondary: [Me.Alt | ve.UpArrow],
        handler: e => {
          DWt?.showPreviousValue();
        }
      }), rs.registerCommandAndKeybindingRule({
        id: "history.showNext",
        weight: 200,
        when: he.and(he.has(DHi), he.equals(yXs, !0), he.not("isComposing"), MHi.isEqualTo(!1)),
        primary: ve.DownArrow,
        secondary: [Me.Alt | ve.DownArrow],
        handler: e => {
          DWt?.showNextValue();
        }
      });
    }
  });
function Pet(e) {
  return e.lookupKeybinding("history.showPrevious")?.getElectronAccelerator() === "Up" && e.lookupKeybinding("history.showNext")?.getElectronAccelerator() === "Down";
}
var OWt = W({
  "historyWidgetKeybindingHint.js"() {
    "use strict";

    I();
  }
});
function M5u(e, t, n) {
  const i = !!t.match(/\n/);
  if (n && i && n.selectionStart > 0) {
    e.stopPropagation();
    return;
  }
}
function D5u(e, t, n) {
  const i = !!t.match(/\n/);
  if (n && i && n.selectionEnd < n.value.length) {
    e.stopPropagation();
    return;
  }
}