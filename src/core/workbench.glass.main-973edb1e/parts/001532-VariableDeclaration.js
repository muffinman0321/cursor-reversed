var MXr,
  DXr,
  Z8a,
  J8a,
  EEn,
  c0i,
  u0i,
  d0i,
  NXr,
  h0i = L({
    "contextScopedHistoryWidget.js"() {
      "use strict";

      E(), rna(), Bgk(), Jnt(), Oa(), Vi(), NT(), Lt(), Ve(), qn(), MXr = new pn("suggestWidgetVisible", !1, D(2067, null)), DXr = "historyNavigationWidgetFocus", Z8a = "historyNavigationForwardsEnabled", J8a = "historyNavigationBackwardsEnabled", EEn = void 0, c0i = [], u0i = class extends NPr {
        constructor(t, e, n, i) {
          super(t, e, n);
          const r = this._register(i.createScoped(this.element));
          this._register(Q8a(r, this));
        }
      }, u0i = Ae([F(3, Dr)], u0i), d0i = class extends pui {
        constructor(t, e, n, i) {
          super(t, e, n);
          const r = this._register(i.createScoped(this.inputBox.element));
          this._register(Q8a(r, this.inputBox));
        }
      }, d0i = Ae([F(3, Dr)], d0i), NXr = class extends X8a {
        constructor(t, e, n, i, r = !1) {
          super(t, e, r, n);
          const s = this._register(i.createScoped(this.inputBox.element));
          this._register(Q8a(s, this.inputBox));
        }
      }, NXr = Ae([F(3, Dr)], NXr), Ga.registerCommandAndKeybindingRule({
        id: "history.showPrevious",
        weight: 200,
        when: ft.and(ft.has(DXr), ft.equals(J8a, !0), ft.not("isComposing"), MXr.isEqualTo(!1)),
        primary: Xe.UpArrow,
        secondary: [dt.Alt | Xe.UpArrow],
        handler: t => {
          EEn?.showPreviousValue();
        }
      }), Ga.registerCommandAndKeybindingRule({
        id: "history.showNext",
        weight: 200,
        when: ft.and(ft.has(DXr), ft.equals(Z8a, !0), ft.not("isComposing"), MXr.isEqualTo(!1)),
        primary: Xe.DownArrow,
        secondary: [dt.Alt | Xe.DownArrow],
        handler: t => {
          EEn?.showNextValue();
        }
      });
    }
  });
function p0i(t) {
  return t.lookupKeybinding("history.showPrevious")?.getElectronAccelerator() === "Up" && t.lookupKeybinding("history.showNext")?.getElectronAccelerator() === "Down";
}
var LXr = L({
  "historyWidgetKeybindingHint.js"() {
    "use strict";

    E();
  }
});
function aZp(t, e, n) {
  const i = !!e.match(/\n/);
  if (n && i && n.selectionStart > 0) {
    t.stopPropagation();
    return;
  }
}
function lZp(t, e, n) {
  const i = !!e.match(/\n/);
  if (n && i && n.selectionEnd < n.value.length) {
    t.stopPropagation();
    return;
  }
}