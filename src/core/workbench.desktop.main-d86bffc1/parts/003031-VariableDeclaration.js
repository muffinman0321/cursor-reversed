var MCk = class extends BYn {
    hasChildren(e) {
      return vOm(e) || e.hasChildren;
    }
    doGetChildren(e) {
      if (vOm(e)) {
        const t = e,
          n = t.getModel().getWatchExpressions(),
          i = t.getViewModel();
        return Promise.all(n.map(r => r.name && !Jxa ? r.evaluate(i.focusedSession, i.focusedStackFrame, "watch").then(() => r) : Promise.resolve(r)));
      }
      return e.getChildren();
    }
  },
  Qrn = class extends sin {
    constructor(e, t, n, i, r, s, o) {
      super(i, r, s), this.expressionRenderer = e, this.menuService = t, this.contextKeyService = n, this.configurationService = o;
    }
    get templateId() {
      return Qrn.ID;
    }
    renderElement(e, t, n) {
      n.elementDisposable.clear(), n.elementDisposable.add(this.configurationService.onDidChangeConfiguration(i => {
        i.affectsConfiguration("debug.showVariableTypes") && super.renderExpressionElement(e.element, e, n);
      })), super.renderExpressionElement(e.element, e, n);
    }
    renderExpression(e, t, n) {
      let i;
      t.type.textContent = "";
      const r = this.configurationService.getValue("debug").showVariableTypes;
      r && e.type ? (i = typeof e.value == "string" ? `${e.name}: ` : e.name, t.type.textContent = e.type + " =") : i = typeof e.value == "string" ? `${e.name} =` : e.name;
      let s;
      e.type ? r ? s = `${e.name}` : s = e.type === e.value ? e.type : `${e.type}` : s = e.value, t.label.set(i, n, s), t.elementDisposable.add(this.expressionRenderer.renderValue(t.value, e, {
        showChanged: !0,
        maxValueLength: ACk,
        colorize: !0,
        session: e.getSession()
      }));
    }
    getInputBoxOptions(e, t) {
      return t ? {
        initialValue: e.value,
        ariaLabel: k(5959, null),
        onFinish: async (n, i) => {
          if (i && n) {
            const r = this.debugService.getViewModel().focusedStackFrame;
            r && (e instanceof Yx || e instanceof KR) && (await e.setExpression(n, r), this.debugService.getViewModel().updateViews());
          }
        }
      } : {
        initialValue: e.name ? e.name : "",
        ariaLabel: k(5960, null),
        placeholder: k(5961, null),
        onFinish: (n, i) => {
          i && n ? (this.debugService.renameWatchExpression(e.getId(), n), Qxa = !0, this.debugService.getViewModel().updateViews(), Qxa = !1) : e.name || this.debugService.removeWatchExpressions(e.getId());
        }
      };
    }
    renderActionBar(e, t) {
      const n = DCk(this.contextKeyService, t),
        i = t,
        r = this.menuService.getMenuActions(Le.DebugWatchContext, n, {
          arg: i,
          shouldForwardArgs: !1
        }),
        {
          primary: s
        } = Pue(r, "inline");
      e.clear(), e.context = i, e.push(s, {
        icon: !0,
        label: !1
      });
    }
  };
Qrn.ID = "watchexpression", Qrn = re([C(1, hu), C(2, Tn), C(3, nu), C(4, Mv), C(5, _a), C(6, qt)], Qrn);
function DCk(e, t) {
  return e.createOverlay([[EGn.key, t.memoryReference !== void 0], [vWe.key, "expression"]]);
}
var PCk = class {
    getWidgetAriaLabel() {
      return k(5962, null);
    }
    getAriaLabel(e) {
      return e instanceof KR ? k(5963, null, e.name, e.value) : k(5964, null, e.name, e.value);
    }
  },
  LCk = class {
    constructor(e) {
      this.debugService = e;
    }
    onDragOver(e, t, n, i, r) {
      if (!(e instanceof vve)) return !1;
      const s = e.elements;
      if (!(s.length > 0 && s[0] instanceof KR)) return !1;
      let o;
      if (n === void 0) o = Aue.After, n = -1;else switch (i) {
        case G3.TOP:
        case G3.CENTER_TOP:
          o = Aue.Before;
          break;
        case G3.CENTER_BOTTOM:
        case G3.BOTTOM:
          o = Aue.After;
          break;
      }
      return {
        accept: !0,
        effect: {
          type: WMe.Move,
          position: o
        },
        feedback: [n]
      };
    }
    getDragURI(e) {
      return !(e instanceof KR) || e === this.debugService.getViewModel().getSelectedExpression()?.expression ? null : e.getId();
    }
    getDragLabel(e) {
      if (e.length === 1) return e[0].name;
    }
    drop(e, t, n, i, r) {
      if (!(e instanceof vve)) return;
      const s = e.elements[0];
      if (!(s instanceof KR)) throw new Error("Invalid dragged element");
      const o = this.debugService.getModel().getWatchExpressions(),
        a = o.indexOf(s);
      let c;
      if (t instanceof KR) {
        switch (c = o.indexOf(t), i) {
          case G3.BOTTOM:
          case G3.CENTER_BOTTOM:
            c++;
            break;
        }
        a < c && c--;
      } else c = o.length - 1;
      this.debugService.moveWatchExpression(s.getId(), c);
    }
    dispose() {}
  };
Ye(class extends Rm {
  constructor() {
    super({
      id: "watch.collapse",
      viewId: tme,
      title: k(5965, null),
      f1: !1,
      icon: Oe.collapseAll,
      precondition: Gbr,
      menu: {
        id: Le.ViewTitle,
        order: 30,
        group: "navigation",
        when: he.equals("view", tme)
      }
    });
  }
  runInView(t, n) {
    n.collapseAll();
  }
});
var _Om = "workbench.debug.viewlet.action.addWatchExpression",
  bOm = k(5966, null);
Ye(class extends vt {
  constructor() {
    super({
      id: _Om,
      title: bOm,
      f1: !1,
      icon: HQS,
      menu: {
        id: Le.ViewTitle,
        group: "navigation",
        when: he.equals("view", tme)
      }
    });
  }
  run(t) {
    t.get(nu).addWatchExpression();
  }
});
var yOm = "workbench.debug.viewlet.action.removeAllWatchExpressions",
  SOm = k(5967, null);
Ye(class extends vt {
  constructor() {
    super({
      id: yOm,
      title: SOm,
      f1: !1,
      icon: UQS,
      precondition: Gbr,
      menu: {
        id: Le.ViewTitle,
        order: 20,
        group: "navigation",
        when: he.equals("view", tme)
      }
    });
  }
  run(t) {
    t.get(nu).removeWatchExpressions();
  }
}), Ye(class extends Rm {
  constructor() {
    super({
      id: htk,
      title: k(5968, null),
      f1: !1,
      viewId: tme,
      precondition: Gbr,
      keybinding: {
        primary: Me.CtrlCmd | Me.Alt | ve.KeyC,
        weight: 200,
        when: he.and(bT.isEqualTo(tme), jbr.negate())
      },
      menu: {
        id: Le.DebugWatchContext,
        order: 20,
        group: "3_modification",
        when: vWe.isEqualTo("expression")
      }
    });
  }
  runInView(t, n, i) {
    const r = t.get(Fu);
    i || (i = n.treeSelection.at(-1)), i && r.writeText(i.name);
  }
});
var NCk = k(5551, null);
XQS(), un(nu, Gxa, 1), un(eyr, Rta, 1), yn.as(Mu.Workbench).registerWorkbenchContribution(jxa, 4), yn.as(Mu.Workbench).registerWorkbenchContribution(Txa, 4), Fl && yn.as(Mu.Workbench).registerWorkbenchContribution(Vxa, 4), yn.as(Mu.Workbench).registerWorkbenchContribution(oxa, 3), yn.as(Mu.Workbench).registerWorkbenchContribution(Wrn, 4), yn.as(Mu.Workbench).registerWorkbenchContribution(Zxa, 4), yn.as(Mu.Workbench).registerWorkbenchContribution(fxa, 4), yn.as(Mu.Workbench).registerWorkbenchContribution(sxa, 4), yn.as(aH.Quickaccess).registerQuickAccessProvider({
  ctor: Exa,
  prefix: dwa,
  contextKey: "inLaunchConfigurationsPicker",
  placeholder: k(5552, null),
  helpEntries: [{
    description: k(5553, null),
    commandId: din,
    commandCenterOrder: 50
  }]
}), yn.as(aH.Quickaccess).registerQuickAccessProvider({
  ctor: gxa,
  prefix: hwa,
  contextKey: "inDebugConsolePicker",
  placeholder: k(5554, null),
  helpEntries: [{
    description: k(5555, null),
    commandId: rwa
  }]
}), vp("editor.contrib.callStack", dCa, 1), vp(Not, cCa, 1), vp(OJt, Cin, 2);
var JM = (e, t, n, i) => {
  Fn.appendMenuItem(Le.CommandPalette, {
    when: he.and(PS, n),
    group: NCk,
    command: {
      id: e,
      title: t,
      category: $Yn,
      precondition: i
    }
  });
};
JM(XRt, HYn), JM(iwa, De(5589, "Terminate Thread"), DS), JM(ZRt, WYn, DS, O_.isEqualTo("stopped")), JM(QRt, GYn, DS, O_.isEqualTo("stopped")), JM(aIm, ptk, DS, he.and(qbr, DS, O_.isEqualTo("stopped"))), JM(JRt, jYn, DS, O_.isEqualTo("stopped")), JM(uin, VYn, DS, he.and(O_.isEqualTo("running"), PJt.toNegated())), JM(fFe, pin, DS, he.or(zae, _Oe)), JM(cEr, owa, DS, he.or(zae, he.and(IGn, _Oe))), JM(QSe, tMt, DS, he.or(zae.toNegated(), _Oe)), JM(eMt, qYn, DS, O_.isEqualTo("stopped")), JM(lEr, De(5590, "Jump to Cursor"), Vbr), JM(lEr, De(5591, "Set Next Statement"), Vbr), JM(bxa.ID, bxa.LABEL, PS), JM(Sxa.ID, Sxa.LABEL, DS), JM(wxa.ID, wxa.LABEL), JM(aEr, De(5592, "Inline Breakpoint")), JM(YGe, awa, he.and(PS, O_.notEqualsTo(Oot(1)))), JM(dEr, yIm, he.and(PS, O_.notEqualsTo(Oot(1)))), JM(din, gtk, he.and(PS, O_.notEqualsTo(Oot(1)))), JM(pIm, ftk), JM(mIm, vtk), JM(gIm, _tk, DS), JM(rwa, wtk), JM(lIm, Ctk), JM(fIm, btk, DS, O_.isEqualTo("stopped")), JM(vIm, ytk, DS, O_.isEqualTo("stopped")), JM(_Im, Stk, DS, O_.isEqualTo("stopped")), JM(bIm, ktk, DS, O_.isEqualTo("stopped"));
var _E = (e, t, n, i, r, s, o = "navigation", a) => {
  Fn.appendMenuItem(e, {
    group: o,
    when: r,
    order: i,
    icon: a,
    command: {
      id: t,
      title: n,
      icon: a,
      precondition: s
    }
  });
};
if (_E(Le.DebugCallStackContext, XRt, HYn, 10, $4.isEqualTo("session"), void 0, "3_modification"), _E(Le.DebugCallStackContext, fFe, pin, 20, $4.isEqualTo("session"), void 0, "3_modification"), _E(Le.DebugCallStackContext, cEr, owa, 21, he.and($4.isEqualTo("session"), IGn, _Oe), void 0, "3_modification"), _E(Le.DebugCallStackContext, QSe, tMt, 30, $4.isEqualTo("session"), void 0, "3_modification"), _E(Le.DebugCallStackContext, uin, VYn, 10, he.and($4.isEqualTo("thread"), he.and(O_.isEqualTo("running"), PJt.toNegated()))), _E(Le.DebugCallStackContext, eMt, qYn, 10, he.and($4.isEqualTo("thread"), O_.isEqualTo("stopped"))), _E(Le.DebugCallStackContext, ZRt, WYn, 20, $4.isEqualTo("thread"), O_.isEqualTo("stopped")), _E(Le.DebugCallStackContext, QRt, GYn, 30, $4.isEqualTo("thread"), O_.isEqualTo("stopped")), _E(Le.DebugCallStackContext, JRt, jYn, 40, $4.isEqualTo("thread"), O_.isEqualTo("stopped")), _E(Le.DebugCallStackContext, iwa, k(5556, null), 10, $4.isEqualTo("thread"), void 0, "termination"), _E(Le.DebugCallStackContext, cIm, k(5557, null), 10, he.and($4.isEqualTo("stackFrame"), pWp), mWp), _E(Le.DebugCallStackContext, rIm, k(5558, null), 20, $4.isEqualTo("stackFrame"), void 0, "3_modification"), _E(Le.DebugVariablesContext, AEr, k(5559, null), 15, EGn, DS, "inline", VSa), _E(Le.DebugVariablesContext, dxm, k(5560, null), 10, he.or(_ta, he.and(NJt, bta)), Ybr.toNegated(), "3_modification"), _E(Le.DebugVariablesContext, hin, lwa, 10, void 0, void 0, "5_cutcopypaste"), _E(Le.DebugVariablesContext, hEr, cwa, 20, NJt, void 0, "5_cutcopypaste"), _E(Le.DebugVariablesContext, swa, uwa, 100, NJt, void 0, "z_commands"), _E(Le.DebugVariablesContext, yCa, k(5561, null), 200, Sta, void 0, "z_commands"), _E(Le.DebugVariablesContext, _Ca, k(5562, null), 210, Kbr, void 0, "z_commands"), _E(Le.DebugVariablesContext, bCa, k(5563, null), 220, yta, void 0, "z_commands"), _E(Le.DebugHoverContext, AEr, k(5564, null), 15, EGn, DS, "inline", VSa), _E(Le.DebugHoverContext, hin, lwa, 10, void 0, void 0, "5_cutcopypaste"), _E(Le.DebugHoverContext, hEr, cwa, 20, NJt, void 0, "5_cutcopypaste"), _E(Le.DebugHoverContext, swa, uwa, 100, NJt, void 0, "z_commands"), _E(Le.DebugHoverContext, yCa, k(5565, null), 200, Sta, void 0, "z_commands"), _E(Le.DebugHoverContext, _Ca, k(5566, null), 210, Kbr, void 0, "z_commands"), _E(Le.DebugHoverContext, bCa, k(5567, null), 220, yta, void 0, "z_commands"), _E(Le.DebugWatchContext, _Om, bOm, 10, void 0, void 0, "3_modification"), _E(Le.DebugWatchContext, uIm, k(5568, null), 20, vWe.isEqualTo("expression"), void 0, "3_modification"), _E(Le.DebugWatchContext, dIm, k(5569, null), 30, he.or(he.and(vWe.isEqualTo("expression"), bta), he.and(vWe.isEqualTo("variable"), _ta)), Ybr.toNegated(), "3_modification"), _E(Le.DebugWatchContext, hin, k(5570, null), 40, he.or(vWe.isEqualTo("expression"), vWe.isEqualTo("variable")), DS, "3_modification"), _E(Le.DebugWatchContext, AEr, k(5571, null), 10, EGn, void 0, "inline", VSa), _E(Le.DebugWatchContext, hIm, k(5572, null), 20, vWe.isEqualTo("expression"), void 0, "inline", $QS), _E(Le.DebugWatchContext, yOm, SOm, 20, void 0, void 0, "z_commands"), _E(Le.NotebookVariablesContext, M2m, D2m, 20, kta), rs.registerKeybindingRule({
  id: hin,
  weight: 200,
  when: he.and(jbr.negate(), he.or(bT.isEqualTo(tme), bT.isEqualTo(Pot))),
  primary: Me.CtrlCmd | ve.KeyC
}), Di) {
  const e = (t, n, i, r, s) => {
    Fn.appendMenuItem(Le.TouchBarContext, {
      command: {
        id: t,
        title: n,
        icon: {
          dark: s
        }
      },
      when: he.and(PS, r),
      group: "9_debug",
      order: i
    });
  };
  e(dEr, yIm, 0, DS.toNegated(), $d.asFileUri("vs/workbench/contrib/debug/browser/media/continue-tb.png")), e(YGe, awa, 1, DS.toNegated(), $d.asFileUri("vs/workbench/contrib/debug/browser/media/run-with-debugging-tb.png")), e(eMt, qYn, 0, O_.isEqualTo("stopped"), $d.asFileUri("vs/workbench/contrib/debug/browser/media/continue-tb.png")), e(uin, VYn, 1, he.and(DS, he.and(O_.isEqualTo("running"), PJt.toNegated())), $d.asFileUri("vs/workbench/contrib/debug/browser/media/pause-tb.png")), e(ZRt, WYn, 2, DS, $d.asFileUri("vs/workbench/contrib/debug/browser/media/stepover-tb.png")), e(QRt, GYn, 3, DS, $d.asFileUri("vs/workbench/contrib/debug/browser/media/stepinto-tb.png")), e(JRt, jYn, 4, DS, $d.asFileUri("vs/workbench/contrib/debug/browser/media/stepout-tb.png")), e(XRt, HYn, 5, DS, $d.asFileUri("vs/workbench/contrib/debug/browser/media/restart-tb.png")), e(QSe, tMt, 6, DS, $d.asFileUri("vs/workbench/contrib/debug/browser/media/stop-tb.png"));
}
Fn.appendMenuItem(Le.EditorTitle, {
  submenu: Le.EditorTitleRun,
  rememberDefaultAction: !0,
  title: De(5593, "Run or Debug..."),
  icon: NQS,
  group: "navigation",
  order: -1
}), Fn.appendMenuItem(Le.MenubarMainMenu, {
  submenu: Le.MenubarDebugMenu,
  title: {
    ...De(5594, "Run"),
    mnemonicTitle: k(5573, null)
  },
  when: he.notEquals("isGlass", !0),
  order: 6
}), Fn.appendMenuItem(Le.MenubarDebugMenu, {
  group: "1_debug",
  command: {
    id: YGe,
    title: k(5574, null)
  },
  order: 1,
  when: PS
}), Fn.appendMenuItem(Le.MenubarDebugMenu, {
  group: "1_debug",
  command: {
    id: dEr,
    title: k(5575, null)
  },
  order: 2,
  when: PS
}), Fn.appendMenuItem(Le.MenubarDebugMenu, {
  group: "1_debug",
  command: {
    id: QSe,
    title: k(5576, null),
    precondition: DS
  },
  order: 3,
  when: PS
}), Fn.appendMenuItem(Le.MenubarDebugMenu, {
  group: "1_debug",
  command: {
    id: XRt,
    title: k(5577, null),
    precondition: DS
  },
  order: 4,
  when: PS
}), Fn.appendMenuItem(Le.MenubarDebugMenu, {
  group: "2_configuration",
  command: {
    id: oEr,
    title: k(5578, null)
  },
  order: 2,
  when: PS
}), Fn.appendMenuItem(Le.MenubarDebugMenu, {
  group: "3_step",
  command: {
    id: ZRt,
    title: k(5579, null),
    precondition: O_.isEqualTo("stopped")
  },
  order: 1,
  when: PS
}), Fn.appendMenuItem(Le.MenubarDebugMenu, {
  group: "3_step",
  command: {
    id: QRt,
    title: k(5580, null),
    precondition: O_.isEqualTo("stopped")
  },
  order: 2,
  when: PS
}), Fn.appendMenuItem(Le.MenubarDebugMenu, {
  group: "3_step",
  command: {
    id: JRt,
    title: k(5581, null),
    precondition: O_.isEqualTo("stopped")
  },
  order: 3,
  when: PS
}), Fn.appendMenuItem(Le.MenubarDebugMenu, {
  group: "3_step",
  command: {
    id: eMt,
    title: k(5582, null),
    precondition: O_.isEqualTo("stopped")
  },
  order: 4,
  when: PS
}), Fn.appendMenuItem(Le.MenubarNewBreakpointMenu, {
  group: "1_breakpoints",
  command: {
    id: aEr,
    title: k(5583, null)
  },
  order: 2,
  when: PS
}), Fn.appendMenuItem(Le.MenubarDebugMenu, {
  group: "4_new_breakpoint",
  title: k(5584, null),
  submenu: Le.MenubarNewBreakpointMenu,
  order: 2,
  when: PS
}), Fn.appendMenuItem(Le.MenubarDebugMenu, {
  group: "z_install",
  command: {
    id: "debug.installAdditionalDebuggers",
    title: k(5585, null)
  },
  order: 1
});
var OCk = yn.as(Am.ViewContainersRegistry).registerViewContainer({
  id: dta,
  title: De(5595, "Debug Console"),
  icon: PTm,
  ctorDescriptor: new uc(s7, [dta, {
    mergeViewWithContainerWhenSingleView: !0
  }]),
  storageId: dta,
  hideIfEmpty: !0,
  order: 2
}, 1, {
  doNotRegisterOpenCommand: !0
});
yn.as(Am.ViewsRegistry).registerViews([{
  id: zR,
  name: De(5596, "Debug Console"),
  containerIcon: PTm,
  canToggleVisibility: !0,
  canMoveView: !0,
  when: PS,
  ctorDescriptor: new uc(eje),
  openCommandActionDescriptor: {
    id: "workbench.debug.action.toggleRepl",
    mnemonicTitle: k(5586, null),
    keybindings: {
      primary: Me.CtrlCmd | Me.Shift | Me.Alt | ve.KeyY
    },
    order: 2
  }
}], OCk);
var Jrn = yn.as(Am.ViewContainersRegistry).registerViewContainer({
    id: PH,
    title: De(5597, "Run and Debug"),
    openCommandActionDescriptor: {
      id: PH,
      mnemonicTitle: k(5587, null),
      keybindings: {
        primary: Me.CtrlCmd | Me.Shift | ve.KeyD
      },
      order: 3
    },
    ctorDescriptor: new uc(zxa),
    icon: LTm,
    alwaysUseContainerInfo: !0,
    order: 3,
    wantsActionToolbar: !0
  }, 0),
  esn = yn.as(Am.ViewsRegistry);
esn.registerViews([{
  id: Pot,
  name: De(5598, "Variables"),
  containerIcon: AQS,
  ctorDescriptor: new uc(fCa),
  order: 10,
  weight: 40,
  canToggleVisibility: !0,
  canMoveView: !0,
  focusCommand: {
    id: "workbench.debug.action.focusVariablesView"
  },
  when: vOe.isEqualTo("default")
}], Jrn), esn.registerViews([{
  id: tme,
  name: De(5599, "Watch"),
  containerIcon: RQS,
  ctorDescriptor: new uc(eAa),
  order: 20,
  weight: 10,
  canToggleVisibility: !0,
  canMoveView: !0,
  focusCommand: {
    id: "workbench.debug.action.focusWatchView"
  },
  when: vOe.isEqualTo("default")
}], Jrn), esn.registerViews([{
  id: TGn,
  name: De(5600, "Call Stack"),
  containerIcon: MQS,
  ctorDescriptor: new uc(hxa),
  order: 30,
  weight: 30,
  canToggleVisibility: !0,
  canMoveView: !0,
  focusCommand: {
    id: "workbench.debug.action.focusCallStackView"
  },
  when: vOe.isEqualTo("default")
}], Jrn), esn.registerViews([{
  id: gSe,
  name: De(5601, "Breakpoints"),
  containerIcon: DQS,
  ctorDescriptor: new uc(nwa),
  order: 40,
  weight: 20,
  canToggleVisibility: !0,
  canMoveView: !0,
  focusCommand: {
    id: "workbench.debug.action.focusBreakpointsView"
  },
  when: he.or(LJt, vOe.isEqualTo("default"), sWp)
}], Jrn), esn.registerViews([{
  id: Wme.ID,
  name: Wme.LABEL,
  containerIcon: LTm,
  ctorDescriptor: new uc(Wme),
  order: 1,
  weight: 40,
  canToggleVisibility: !0,
  when: vOe.isEqualTo("simple")
}], Jrn), esn.registerViews([{
  id: Hbr,
  name: De(5602, "Loaded Scripts"),
  containerIcon: PQS,
  ctorDescriptor: new uc(Kxa),
  order: 35,
  weight: 5,
  canToggleVisibility: !0,
  canMoveView: !0,
  collapsed: !0,
  when: he.and(hWp, vOe.isEqualTo("default"))
}], Jrn), yn.as(Bh.EditorPane).registerEditorPane(ZS.create(nke, nWp, k(5588, null)), [new uc(Fxt)]), Owk(), TB.register(new wCk()), TB.register(new SCk()), TB.register(new CCk()), ls(tQn.ID, tQn, ds.AfterRestored), ls(eQn.ID, eQn, ds.AfterRestored), I(), I(), ms(), W_(), OEe(), we(), ut(), pr(), oc(), Sn(), _h();
var FCk = class {
    constructor(e) {
      this._markerService = e, this.label = k(7606, null), this.onDidChange = e.onMarkerChanged;
    }
    provideDecorations(e) {
      const t = this._markerService.read({
        resource: e,
        severities: ac.Error | ac.Warning
      });
      let n;
      for (const i of t) (!n || i.severity > n.severity) && (n = i);
      if (n) return {
        weight: 100 * n.severity,
        bubble: !0,
        tooltip: t.length === 1 ? k(7607, null) : k(7608, null, t.length),
        letter: t.length < 10 ? t.length.toString() : "9+",
        color: n.severity === ac.Error ? N9e : Hbn
      };
    }
  },
  tAa = class extends Ee {
    constructor(e, t, n) {
      super(), this._markerService = e, this._decorationsService = t, this._configurationService = n, this._provider = this._register(new on()), this._register(this._configurationService.onDidChangeConfiguration(i => {
        i.affectsConfiguration("problems.visibility") && this._updateEnablement();
      })), this._updateEnablement();
    }
    _updateEnablement() {
      const e = this._configurationService.getValue("problems.visibility");
      if (e === void 0) return;
      const t = this._configurationService.getValue("problems"),
        n = e && t.decorations.enabled;
      if (n === this._enabled) {
        (!e || !t.decorations.enabled) && this._provider.clear();
        return;
      }
      if (this._enabled = n, this._enabled) {
        const i = new FCk(this._markerService);
        this._provider.value = this._decorationsService.registerDecorationsProvider(i);
      } else this._provider.value && this._provider.clear();
    }
  };
tAa = re([C(0, tT), C(1, _ae), C(2, qt)], tAa), yn.as(gu.Configuration).registerConfiguration({
  id: "problems",
  order: 101,
  type: "object",
  properties: {
    "problems.decorations.enabled": {
      markdownDescription: k(7609, null, "`#problems.visibility#`"),
      type: "boolean",
      default: !0
    }
  }
}), yn.as(Mu.Workbench).registerWorkbenchContribution(tAa, 3), _h(), ut(), ni(), pr(), I(), ut(), Ui(), W_();
var lf = class {};
lf.MARKERS_PANEL_TOGGLE_LABEL = k(7623, null), lf.MARKERS_PANEL_SHOW_LABEL = De(7668, "Focus Problems (Errors, Warnings, Infos)"), lf.PROBLEMS_PANEL_CONFIGURATION_TITLE = k(7624, null), lf.PROBLEMS_PANEL_CONFIGURATION_AUTO_REVEAL = k(7625, null), lf.PROBLEMS_PANEL_CONFIGURATION_VIEW_MODE = k(7626, null), lf.PROBLEMS_PANEL_CONFIGURATION_SHOW_CURRENT_STATUS = k(7627, null), lf.PROBLEMS_PANEL_CONFIGURATION_COMPARE_ORDER = k(7628, null), lf.PROBLEMS_PANEL_CONFIGURATION_COMPARE_ORDER_SEVERITY = k(7629, null), lf.PROBLEMS_PANEL_CONFIGURATION_COMPARE_ORDER_POSITION = k(7630, null), lf.MARKERS_PANEL_TITLE_PROBLEMS = De(7669, "Problems"), lf.MARKERS_PANEL_NO_PROBLEMS_BUILT = k(7631, null), lf.MARKERS_PANEL_NO_PROBLEMS_ACTIVE_FILE_BUILT = k(7632, null), lf.MARKERS_PANEL_NO_PROBLEMS_FILTERS = k(7633, null), lf.MARKERS_PANEL_ACTION_TOOLTIP_MORE_FILTERS = k(7634, null), lf.MARKERS_PANEL_FILTER_LABEL_SHOW_ERRORS = k(7635, null), lf.MARKERS_PANEL_FILTER_LABEL_SHOW_WARNINGS = k(7636, null), lf.MARKERS_PANEL_FILTER_LABEL_SHOW_INFOS = k(7637, null), lf.MARKERS_PANEL_FILTER_LABEL_EXCLUDED_FILES = k(7638, null), lf.MARKERS_PANEL_FILTER_LABEL_ACTIVE_FILE = k(7639, null), lf.MARKERS_PANEL_ACTION_TOOLTIP_FILTER = k(7640, null), lf.MARKERS_PANEL_ACTION_TOOLTIP_QUICKFIX = k(7641, null), lf.MARKERS_PANEL_FILTER_ARIA_LABEL = k(7642, null), lf.MARKERS_PANEL_FILTER_PLACEHOLDER = k(7643, null), lf.MARKERS_PANEL_FILTER_ERRORS = k(7644, null), lf.MARKERS_PANEL_FILTER_WARNINGS = k(7645, null), lf.MARKERS_PANEL_FILTER_INFOS = k(7646, null), lf.MARKERS_PANEL_SINGLE_ERROR_LABEL = k(7647, null), lf.MARKERS_PANEL_MULTIPLE_ERRORS_LABEL = e => k(7648, null, "" + e), lf.MARKERS_PANEL_SINGLE_WARNING_LABEL = k(7649, null), lf.MARKERS_PANEL_MULTIPLE_WARNINGS_LABEL = e => k(7650, null, "" + e), lf.MARKERS_PANEL_SINGLE_INFO_LABEL = k(7651, null), lf.MARKERS_PANEL_MULTIPLE_INFOS_LABEL = e => k(7652, null, "" + e), lf.MARKERS_PANEL_SINGLE_UNKNOWN_LABEL = k(7653, null), lf.MARKERS_PANEL_MULTIPLE_UNKNOWNS_LABEL = e => k(7654, null, "" + e), lf.MARKERS_PANEL_AT_LINE_COL_NUMBER = (e, t) => k(7655, null, "" + e, "" + t), lf.MARKERS_TREE_ARIA_LABEL_RESOURCE = (e, t, n) => k(7656, null, e, t, n), lf.MARKERS_TREE_ARIA_LABEL_MARKER = e => {
  const t = e.relatedInformation.length ? k(7657, null, e.relatedInformation.length) : "";
  switch (e.marker.severity) {
    case ac.Error:
      return e.marker.source ? k(7658, null, e.marker.message, e.marker.startLineNumber, e.marker.startColumn, t, e.marker.source) : k(7659, null, e.marker.message, e.marker.startLineNumber, e.marker.startColumn, t);
    case ac.Warning:
      return e.marker.source ? k(7660, null, e.marker.message, e.marker.startLineNumber, e.marker.startColumn, t, e.marker.source) : k(7661, null, e.marker.message, e.marker.startLineNumber, e.marker.startColumn, t, t);
    case ac.Info:
      return e.marker.source ? k(7662, null, e.marker.message, e.marker.startLineNumber, e.marker.startColumn, t, e.marker.source) : k(7663, null, e.marker.message, e.marker.startLineNumber, e.marker.startColumn, t);
    default:
      return e.marker.source ? k(7664, null, e.marker.source, e.marker.message, e.marker.startLineNumber, e.marker.startColumn, t, e.marker.source) : k(7665, null, e.marker.message, e.marker.startLineNumber, e.marker.startColumn, t);
  }
}, lf.MARKERS_TREE_ARIA_LABEL_RELATED_INFORMATION = e => k(7666, null, e.message, e.startLineNumber, e.startColumn, _o(e.resource)), lf.SHOW_ERRORS_WARNINGS_ACTION_LABEL = k(7667, null), ms(), we(), M1(), W_(), Op(), Sn(), Ux(), yn.as(gu.Configuration).registerConfiguration({
  ...yAo,
  properties: {
    "problems.autoReveal": {
      description: lf.PROBLEMS_PANEL_CONFIGURATION_AUTO_REVEAL,
      type: "boolean",
      default: !0
    },
    "problems.defaultViewMode": {
      description: lf.PROBLEMS_PANEL_CONFIGURATION_VIEW_MODE,
      type: "string",
      default: "tree",
      enum: ["table", "tree"]
    },
    "problems.showCurrentInStatus": {
      description: lf.PROBLEMS_PANEL_CONFIGURATION_SHOW_CURRENT_STATUS,
      type: "boolean",
      default: !1
    },
    "problems.sortOrder": {
      description: lf.PROBLEMS_PANEL_CONFIGURATION_COMPARE_ORDER,
      type: "string",
      default: "severity",
      enum: ["severity", "position"],
      enumDescriptions: [lf.PROBLEMS_PANEL_CONFIGURATION_COMPARE_ORDER_SEVERITY, lf.PROBLEMS_PANEL_CONFIGURATION_COMPARE_ORDER_POSITION]
    }
  }
});
var kOm = yn.as(Mu.Workbench);
Ye(class extends vt {
  constructor() {
    super({
      id: bm.TOGGLE_MARKERS_VIEW_ACTION_ID,
      title: lf.MARKERS_PANEL_TOGGLE_LABEL
    });
  }
  async run(e) {
    const t = e.get(Oc);
    t.isViewVisible(bm.MARKERS_VIEW_ID) ? t.closeView(bm.MARKERS_VIEW_ID) : t.openView(bm.MARKERS_VIEW_ID, !0);
  }
});
var nAa = class extends Ee {
  constructor(e, t, n) {
    super(), this.markerService = e, this.statusbarService = t, this.configurationService = n, this.markersStatusItem = this._register(this.statusbarService.addEntry(this.getMarkersItem(), "status.problems", 0, 50));
    const i = () => {
      this.markersStatusItemOff = this.statusbarService.addEntry(this.getMarkersItemTurnedOff(), "status.problemsVisibility", 0, 49);
    };
    let r = this.configurationService.getValue("problems.visibility");
    r || i(), this._register(this.markerService.onMarkerChanged(() => {
      this.markersStatusItem.update(this.getMarkersItem());
    })), this._register(this.configurationService.onDidChangeConfiguration(s => {
      s.affectsConfiguration("problems.visibility") && (this.markersStatusItem.update(this.getMarkersItem()), r = this.configurationService.getValue("problems.visibility"), !r && !this.markersStatusItemOff ? i() : r && this.markersStatusItemOff && (this.markersStatusItemOff.dispose(), this.markersStatusItemOff = void 0));
    }));
  }
  getMarkersItem() {
    const e = this.markerService.getStatistics(),
      t = this.getMarkersTooltip(e);
    return {
      name: k(7562, null),
      text: this.getMarkersText(e),
      ariaLabel: t,
      tooltip: t,
      command: "workbench.actions.view.toggleProblems"
    };
  }
  getMarkersItemTurnedOff() {
    this.statusbarService.updateEntryVisibility("status.problemsVisibility", !0);
    const e = "workbench.action.openSettings",
      t = "@id:problems.visibility",
      n = k(7563, null);
    return {
      name: k(7564, null),
      text: "$(whole-word)",
      ariaLabel: n,
      tooltip: n,
      kind: "warning",
      command: {
        title: e,
        arguments: [t],
        id: e
      }
    };
  }
  getMarkersTooltip(e) {
    const t = s => k(7565, null, s),
      n = s => k(7566, null, s),
      i = s => k(7567, null, s),
      r = [];
    return e.errors > 0 && r.push(t(e.errors)), e.warnings > 0 && r.push(n(e.warnings)), e.infos > 0 && r.push(i(e.infos)), r.length === 0 ? k(7568, null) : r.join(", ");
  }
  getMarkersText(e) {
    const t = [];
    return t.push("$(error) " + this.packNumber(e.errors)), t.push("$(warning) " + this.packNumber(e.warnings)), e.infos > 0 && t.push("$(info) " + this.packNumber(e.infos)), t.join(" ");
  }
  packNumber(e) {
    const t = k(7569, null);
    return e > 9999 ? t : e > 999 ? e.toString().charAt(0) + "K" : e.toString();
  }
};
nAa = re([C(0, tT), C(1, CS), C(2, qt)], nAa), kOm.registerWorkbenchContribution(nAa, 3, {
  disableInGlass: !0
});
var iAa = class extends Ee {
  constructor(e, t) {
    super(), this.activityService = e, this.markerService = t, this.activity = this._register(new on()), this._register(this.markerService.onMarkerChanged(() => this.updateBadge())), this.updateBadge();
  }
  updateBadge() {
    const {
        errors: e,
        warnings: t,
        infos: n
      } = this.markerService.getStatistics(),
      i = e + t + n;
    if (i > 0) {
      const r = k(7570, null, i);
      this.activity.value = this.activityService.showViewActivity(bm.MARKERS_VIEW_ID, {
        badge: new SQ(i, () => r)
      });
    } else this.activity.value = void 0;
  }
};
iAa = re([C(0, MB), C(1, tT)], iAa), kOm.registerWorkbenchContribution(iAa, 3, {
  disableInGlass: !0
}), I(), dn(), Uu(), ob(), Hr(), ut(), I(), br(), Ct(), t_(), lc(), Ui(), Ls(), rr(), W_();
function wOm(e, t) {
  return Sl.compare(e.resource, t.resource);
}
function BCk(e, t) {
  const [n] = e.markers,
    [i] = t.markers;
  let r = 0;
  return n && i && (r = ac.compare(n.marker.severity, i.marker.severity)), r === 0 && (r = e.path.localeCompare(t.path) || e.name.localeCompare(t.name)), r;
}
var _je = class vng {
    constructor(t, n) {
      this.id = t, this.resource = n, this._markersMap = new $c(), this._total = 0, this.path = this.resource.fsPath, this.name = _o(this.resource);
    }
    get markers() {
      return this._cachedMarkers || (this._cachedMarkers = [...this._markersMap.values()].flat().sort(vng._compareMarkers)), this._cachedMarkers;
    }
    has(t) {
      return this._markersMap.has(t);
    }
    set(t, n) {
      this.delete(t), iy(n) && (this._markersMap.set(t, n), this._total += n.length, this._cachedMarkers = void 0);
    }
    delete(t) {
      const n = this._markersMap.get(t);
      n && (this._total -= n.length, this._cachedMarkers = void 0, this._markersMap.delete(t));
    }
    get total() {
      return this._total;
    }
    static _compareMarkers(t, n) {
      return ac.compare(t.marker.severity, n.marker.severity) || Sl.compare(t.resource, n.resource) || _t.compareRangesUsingStarts(t.marker, n.marker);
    }
  },
  KN = class {
    constructor(e, t, n = []) {
      this.id = e, this.marker = t, this.relatedInformation = n;
    }
    get resource() {
      return this.marker.resource;
    }
    get range() {
      return this.marker;
    }
    get lines() {
      return this._lines || (this._lines = ry(this.marker.message)), this._lines;
    }
    toString() {
      return JSON.stringify({
        ...this.marker,
        resource: this.marker.resource.path,
        relatedInformation: this.relatedInformation.length ? this.relatedInformation.map(e => ({
          ...e.raw,
          resource: e.raw.resource.path
        })) : void 0
      }, null, "	");
    }
  },
  zct = class extends KN {
    constructor(e, t, n, i, r) {
      super(e.id, e.marker, e.relatedInformation), this.sourceMatches = t, this.codeMatches = n, this.messageMatches = i, this.fileMatches = r;
    }
  },
  UMt = class {
    constructor(e, t, n) {
      this.id = e, this.marker = t, this.raw = n;
    }
  },
  UCk = class {
    constructor() {
      this.cachedSortedResources = void 0, this._onDidChange = new be(), this.onDidChange = this._onDidChange.event, this._total = 0, this.resourcesByUri = new Map();
    }
    get resourceMarkers() {
      return this.cachedSortedResources || (this.cachedSortedResources = [...this.resourcesByUri.values()].sort(BCk)), this.cachedSortedResources;
    }
    reset() {
      const e = new Set();
      for (const t of this.resourcesByUri.values()) e.add(t);
      this.resourcesByUri.clear(), this._total = 0, this._onDidChange.fire({
        removed: e,
        added: new Set(),
        updated: new Set()
      });
    }
    get total() {
      return this._total;
    }
    getResourceMarkers(e) {
      return this.resourcesByUri.get(Sl.getComparisonKey(e, !0)) ?? null;
    }
    setResourceMarkers(e) {
      const t = {
        added: new Set(),
        removed: new Set(),
        updated: new Set()
      };
      for (const [n, i] of e) {
        if (k1r.has(n.scheme)) continue;
        const r = Sl.getComparisonKey(n, !0);
        let s = this.resourcesByUri.get(r);
        if (iy(i)) {
          if (s) t.updated.add(s);else {
            const c = this.id(n.toString());
            s = new _je(c, n.with({
              fragment: null
            })), this.resourcesByUri.set(r, s), t.added.add(s);
          }
          const o = new Map(),
            a = i.map(c => {
              const l = xXe.makeKey(c),
                u = o.get(l) || 0;
              o.set(l, u + 1);
              const h = this.id(s.id, l, u, c.resource.toString());
              let p;
              return c.relatedInformation && (p = c.relatedInformation.map((g, f) => new UMt(this.id(h, g.resource.toString(), g.startLineNumber, g.startColumn, g.endLineNumber, g.endColumn, f), c, g))), new KN(h, c, p);
            });
          this._total -= s.total, s.set(n, a), this._total += s.total;
        } else s && (this._total -= s.total, s.delete(n), this._total += s.total, s.total === 0 ? (this.resourcesByUri.delete(r), t.removed.add(s)) : t.updated.add(s));
      }
      this.cachedSortedResources = void 0, (t.added.size || t.removed.size || t.updated.size) && this._onDidChange.fire(t);
    }
    id(...e) {
      return `${vC(e)}`;
    }
    dispose() {
      this._onDidChange.dispose(), this.resourcesByUri.clear();
    }
  };
I(), Jt(), jg(), OE(), zo(), br(), Ct(), Ag(), Hr(), we(), lc(), bu(), Ir(), Dv(), ut(), ni(), Sn(), dn(), ka(), pN(), yu(), nt(), ao(), Em(), W_(), lo(), Vn(), us(), ul(), di(), TH(), Nc(), Iz(), bd(), $i(), I(), Ky(), ZD(), Ls(), Ui(), gee();
var COm = class {
    constructor(e, t, n) {
      this.globalExpression = $oe(e), this.expressionsByRoot = I6.forUris(i => n.extUri.ignorePathCasing(i));
      for (const i of t) this.expressionsByRoot.set(i.root, {
        root: i.root,
        expression: $oe(i.expression)
      });
    }
    matches(e) {
      const t = this.expressionsByRoot.findSubstr(e);
      if (t) {
        const n = VO(t.root, e);
        if (n && t.expression(n)) return !0;
      }
      return !!this.globalExpression(e.path);
    }
  },
  rAa = class _ng {
    constructor(t, n, i, r, s, o) {
      this.filter = t, this.showWarnings = !1, this.showErrors = !1, this.showInfos = !1, t = t.trim(), this.showWarnings = i, this.showErrors = r, this.showInfos = s;
      const a = Array.isArray(n) ? n : [],
        c = Array.isArray(n) ? khh() : n;
      for (const {
        expression: h
      } of a) for (const p of Object.keys(h)) p.endsWith("/**") || (h[`${jre(p, "/")}/**`] = h[p]);
      const l = t.startsWith("!");
      this.textFilter = {
        text: (l ? J5e(t, "!") : t).trim(),
        negate: l
      };
      const u = khh();
      if (t) {
        const h = A0t(t, ",").map(p => p.trim()).filter(p => !!p.length);
        for (const p of h) if (p.startsWith("!")) {
          const g = J5e(p, "!");
          g && this.setPattern(c, g);
        } else this.setPattern(u, p);
      }
      this.excludesMatcher = new COm(c, a, o), this.includesMatcher = new COm(u, [], o);
    }
    static EMPTY(t) {
      return new _ng("", [], !1, !1, !1, t);
    }
    setPattern(t, n) {
      n[0] === "." && (n = "*" + n), t[`**/${n}/**`] = !0, t[`**/${n}`] = !0;
    }
  };
rAa._filter = Mus, rAa._messageFilter = kee;
var rke = rAa;
I(), ut(), Jt(), Ct(), we(), nt(), Em(), Pve(), W_(), tg(), xu(), lo(), I(), Jt(), zo(), ka(), we(), Ct(), Si(), Ar(), OE();