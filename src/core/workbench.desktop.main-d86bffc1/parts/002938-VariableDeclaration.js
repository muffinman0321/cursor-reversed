var XEm = YEm,
  ZEm = class Itg {
    constructor(t, n, i, r, s) {
      this.view = t, this.debugService = n, this.contextViewService = i, this.hoverService = r, this.labelService = s;
    }
    get templateId() {
      return Itg.ID;
    }
    renderTemplate(t) {
      const n = Object.create(null),
        i = new We(),
        r = Ze(t, HC(".breakpoint"));
      n.icon = HC(".icon"), n.checkbox = vct(i), Ze(r, n.icon), Ze(r, n.checkbox), this.view.breakpointInputFocused.set(!0);
      const s = Ze(r, HC(".inputBoxContainer")),
        o = new L5(s, this.contextViewService, {
          inputBoxStyles: uN
        });
      i.add(o);
      const a = c => {
        n.updating = !0;
        try {
          this.view.breakpointInputFocused.set(!1);
          const l = n.breakpoint.getId();
          c ? (n.type === "condition" && this.debugService.updateDataBreakpoint(l, {
            condition: o.value
          }), n.type === "hitCount" && this.debugService.updateDataBreakpoint(l, {
            hitCondition: o.value
          })) : this.view.renderInputBox(void 0);
        } finally {
          n.updating = !1;
        }
      };
      return i.add(Xp(o.inputElement, "keydown", c => {
        const l = c.equals(ve.Escape),
          u = c.equals(ve.Enter);
        (l || u) && (c.preventDefault(), c.stopPropagation(), a(u));
      })), i.add(Yt(o.inputElement, "blur", () => {
        n.updating || a(!!o.value);
      })), n.inputBox = o, n.elementDisposables = new We(), n.templateDisposables = i, n.templateDisposables.add(n.elementDisposables), n;
    }
    renderElement(t, n, i) {
      i.breakpoint = t, i.type = this.view.inputBoxData?.type || "condition";
      const {
        icon: r,
        message: s
      } = KGe(this.debugService.state, this.debugService.getModel().areBreakpointsActivated(), t, this.labelService, this.debugService.getModel());
      i.icon.className = Ft.asClassName(r), i.elementDisposables.add(this.hoverService.setupManagedHover(dh("mouse"), i.icon, s ?? "")), i.checkbox.checked = t.enabled, i.checkbox.disabled = !0, i.inputBox.value = "";
      let o = "",
        a = "";
      i.type === "condition" ? (i.inputBox.value = t.condition || "", o = k(5459, null), a = k(5460, null)) : i.type === "hitCount" && (i.inputBox.value = t.hitCondition || "", o = k(5461, null), a = k(5462, null)), i.inputBox.setAriaLabel(a), i.inputBox.setPlaceHolder(o), setTimeout(() => {
        i.inputBox.focus(), i.inputBox.select();
      }, 0);
    }
    disposeElement(t, n, i, r) {
      i.elementDisposables.clear();
    }
    disposeTemplate(t) {
      t.templateDisposables.dispose();
    }
  };
ZEm.ID = "databreakpointinput";
var QEm = ZEm,
  JEm = class xtg {
    constructor(t, n, i) {
      this.view = t, this.debugService = n, this.contextViewService = i;
    }
    get templateId() {
      return xtg.ID;
    }
    renderTemplate(t) {
      const n = new We(),
        i = Ze(t, HC(".breakpoint"));
      i.classList.add("exception");
      const r = vct(n);
      Ze(i, r), this.view.breakpointInputFocused.set(!0);
      const s = Ze(i, HC(".inputBoxContainer")),
        o = new L5(s, this.contextViewService, {
          ariaLabel: k(5463, null),
          inputBoxStyles: uN
        });
      n.add(o);
      const a = u => {
        if (!l.currentBreakpoint) return;
        this.view.breakpointInputFocused.set(!1);
        let h = l.currentBreakpoint.condition;
        u && (h = o.value !== "" ? o.value : void 0), this.debugService.setExceptionBreakpointCondition(l.currentBreakpoint, h);
      };
      n.add(Xp(o.inputElement, "keydown", u => {
        const h = u.equals(ve.Escape),
          p = u.equals(ve.Enter);
        (h || p) && (u.preventDefault(), u.stopPropagation(), a(p));
      })), n.add(Yt(o.inputElement, "blur", () => {
        setTimeout(() => {
          a(!0);
        });
      }));
      const c = new We();
      n.add(c);
      const l = {
        inputBox: o,
        checkbox: r,
        templateDisposables: n,
        elementDisposables: new We()
      };
      return l;
    }
    renderElement(t, n, i) {
      const r = t.conditionDescription || k(5464, null);
      i.inputBox.setPlaceHolder(r), i.currentBreakpoint = t, i.checkbox.checked = t.enabled, i.checkbox.disabled = !0, i.inputBox.value = t.condition || "", setTimeout(() => {
        i.inputBox.focus(), i.inputBox.select();
      }, 0);
    }
    disposeElement(t, n, i, r) {
      i.elementDisposables.clear();
    }
    disposeTemplate(t) {
      t.templateDisposables.dispose();
    }
  };
JEm.ID = "exceptionbreakpointinput";
var eIm = JEm,
  ntk = class {
    constructor(e, t) {
      this.debugService = e, this.labelService = t;
    }
    getWidgetAriaLabel() {
      return k(5465, null);
    }
    getRole() {
      return "checkbox";
    }
    isChecked(e) {
      return e.enabled;
    }
    getAriaLabel(e) {
      if (e instanceof Uot) return e.toString();
      const {
          message: t
        } = KGe(this.debugService.state, this.debugService.getModel().areBreakpointsActivated(), e, this.labelService, this.debugService.getModel()),
        n = e.toString();
      return t ? `${n}, ${t}` : n;
    }
  };
function sEr(e, t, n, i, r, s) {
  if (e.uri.scheme === fSe && r.state === 0) return Promise.resolve(void 0);
  const o = e.endLineNumber ? {
    startLineNumber: e.lineNumber,
    endLineNumber: e.endLineNumber,
    startColumn: e.column || 1,
    endColumn: e.endColumn || Sy.MAX_SAFE_SMALL_INTEGER
  } : {
    startLineNumber: e.lineNumber,
    startColumn: e.column || 1,
    endLineNumber: e.lineNumber,
    endColumn: e.column || Sy.MAX_SAFE_SMALL_INTEGER
  };
  return s.openEditor({
    resource: e.uri,
    options: {
      preserveFocus: n,
      selection: o,
      revealIfOpened: !0,
      selectionRevealType: 1,
      pinned: i
    }
  }, t ? cb : f1);
}
function KGe(e, t, n, i, r) {
  const s = e === 3 || e === 2,
    o = n instanceof nme ? FTm : n instanceof Kae ? NTm : n.logMessage ? BSa : HGe;
  if (!n.enabled || !t) return {
    icon: o.disabled,
    message: n.logMessage ? k(5466, null) : k(5467, null)
  };
  const a = u => "message" in n && n.message ? u.concat(", " + n.message) : u;
  if (s && n instanceof Hz && n.pending) return {
    icon: HGe.pending
  };
  if (s && !n.verified) return {
    icon: o.unverified,
    message: "message" in n && n.message ? n.message : n.logMessage ? k(5468, null) : k(5469, null),
    showAdapterUnverifiedMessage: !0
  };
  if (n instanceof nme) return n.supported ? {
    icon: o.regular,
    message: n.message || k(5471, null)
  } : {
    icon: o.unverified,
    message: k(5470, null)
  };
  if (n instanceof Kae) {
    if (!n.supported) return {
      icon: o.unverified,
      message: k(5472, null)
    };
    const u = [];
    return u.push(n.message || k(5473, null)), n.condition && u.push(k(5474, null, n.condition)), n.hitCondition && u.push(k(5475, null, n.hitCondition)), {
      icon: o.regular,
      message: a(u.join(`
`))
    };
  }
  if (n instanceof Lne) {
    if (!n.supported) return {
      icon: o.unverified,
      message: k(5476, null)
    };
    const u = [];
    return n.message ? u.push(n.message) : n.instructionReference ? u.push(k(5477, null, n.instructionReference)) : u.push(k(5478, null)), n.hitCondition && u.push(k(5479, null, n.hitCondition)), {
      icon: o.regular,
      message: a(u.join(`
`))
    };
  }
  let c;
  if (n instanceof Hz && n.triggeredBy && (c = r.getBreakpoints().find(u => u.getId() === n.triggeredBy)), n.logMessage || n.condition || n.hitCondition || c) {
    const u = [];
    let h = n.logMessage ? BSa.regular : OTm.regular;
    return n.supported || (h = BTm, u.push(k(5480, null))), n.logMessage && u.push(k(5481, null, n.logMessage)), n.condition && u.push(k(5482, null, n.condition)), n.hitCondition && u.push(k(5483, null, n.hitCondition)), c && u.push(k(5484, null, `${i.getUriLabel(c.uri, {
      relative: !0
    })}: ${c.lineNumber}`)), {
      icon: h,
      message: a(u.join(`
`))
    };
  }
  const l = "message" in n && n.message ? n.message : n instanceof Hz && i ? i.getUriLabel(n.uri) : k(5485, null);
  return {
    icon: o.regular,
    message: l
  };
}
Ye(class extends vt {
  constructor() {
    super({
      id: "workbench.debug.viewlet.action.addFunctionBreakpointAction",
      title: {
        ...De(5505, "Add Function Breakpoint"),
        mnemonicTitle: k(5486, null)
      },
      f1: !0,
      icon: WQS,
      menu: [{
        id: Le.ViewTitle,
        group: "navigation",
        order: 10,
        when: he.equals("view", gSe)
      }, {
        id: Le.MenubarNewBreakpointMenu,
        group: "1_breakpoints",
        order: 3,
        when: PS
      }]
    });
  }
  async run(e) {
    const t = e.get(nu);
    await e.get(Oc).openView(gSe), t.addFunctionBreakpoint();
  }
});
var tIm = class extends vt {
  async run(e, t) {
    const n = e.get(nu),
      i = n.getViewModel().focusedSession;
    if (!i) return;
    let r;
    t && t.src.type === 1 && (r = `${t.src.address} + ${t.src.bytes}`);
    const s = e.get(Vs),
      o = e.get(pi),
      a = await this.getRange(s, r);
    if (!a) return;
    let c;
    try {
      c = await i.dataBytesBreakpointInfo(a.address, a.bytes);
    } catch (h) {
      o.error(k(5487, null, a.address, h.message));
    }
    if (!c?.dataId) return;
    let l = "write";
    if (c.accessTypes && c.accessTypes?.length > 1) {
      const h = c.accessTypes.map(g => ({
          label: g
        })),
        p = await s.pick(h, {
          placeHolder: k(5488, null)
        });
      if (!p) return;
      l = p.label;
    }
    const u = {
      type: 1,
      ...a
    };
    t && (await n.removeDataBreakpoints(t.getId())), await n.addDataBreakpoint({
      description: c.description,
      src: u,
      canPersist: !0,
      accessTypes: c.accessTypes,
      accessType: l,
      initialSessionData: {
        session: i,
        dataId: c.dataId
      }
    });
  }
  getRange(e, t) {
    return new Promise(n => {
      const i = new We(),
        r = i.add(e.createInputBox());
      r.prompt = k(5489, null), r.placeholder = k(5490, null), t && (r.value = t, r.valueSelection = [0, t.length]), i.add(r.onDidChangeValue(s => {
        const o = this.parseAddress(s, !1);
        r.validationMessage = o?.error;
      })), i.add(r.onDidAccept(() => {
        const s = this.parseAddress(r.value, !0);
        "error" in s ? r.validationMessage = s.error : n(s), r.dispose();
      })), i.add(r.onDidHide(() => {
        n(void 0), i.dispose();
      })), r.ignoreFocusOut = !0, r.show();
    });
  }
  parseAddress(e, t) {
    const n = /^(\S+)\s*(?:([+-])\s*(\S+))?/.exec(e);
    if (!n) return {
      error: k(5491, null)
    };
    const i = u => t ? /^0x[0-9a-f]*|[0-9]*$/i.test(u) : /^0x[0-9a-f]+|[0-9]+$/i.test(u),
      [, r, s = "+", o = "1"] = n;
    for (const u of [r, o]) if (!i(u)) return {
      error: k(5492, null, u)
    };
    if (!t) return;
    const a = BigInt(r),
      c = BigInt(o),
      l = `0x${a.toString(16)}`;
    return s === "-" ? {
      address: l,
      bytes: Number(a - c)
    } : {
      address: l,
      bytes: Number(c)
    };
  }
};
Ye(class extends tIm {
  constructor() {
    super({
      id: "workbench.debug.viewlet.action.addDataBreakpointOnAddress",
      title: {
        ...De(5506, "Add Data Breakpoint at Address"),
        mnemonicTitle: k(5493, null)
      },
      f1: !0,
      icon: GQS,
      menu: [{
        id: Le.ViewTitle,
        group: "navigation",
        order: 11,
        when: he.and(zbr, he.equals("view", gSe))
      }, {
        id: Le.MenubarNewBreakpointMenu,
        group: "1_breakpoints",
        order: 4,
        when: zbr
      }]
    });
  }
}), Ye(class extends tIm {
  constructor() {
    super({
      id: "workbench.debug.viewlet.action.editDataBreakpointOnAddress",
      title: De(5507, "Edit Address..."),
      menu: [{
        id: Le.DebugBreakpointsContext,
        when: he.and(zbr, uWp),
        group: "navigation",
        order: 15
      }]
    });
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: "workbench.debug.viewlet.action.toggleBreakpointsActivatedAction",
      title: De(5508, "Toggle Activate Breakpoints"),
      f1: !0,
      icon: VQS,
      menu: {
        id: Le.ViewTitle,
        group: "navigation",
        order: 20,
        when: he.equals("view", gSe)
      }
    });
  }
  run(e) {
    const t = e.get(nu);
    t.setBreakpointsActivated(!t.getModel().areBreakpointsActivated());
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: "workbench.debug.viewlet.action.removeBreakpoint",
      title: k(5494, null),
      icon: Oe.removeClose,
      menu: [{
        id: Le.DebugBreakpointsContext,
        group: "3_modification",
        order: 10,
        when: qae.notEqualsTo("exceptionBreakpoint")
      }, {
        id: Le.DebugBreakpointsContext,
        group: "inline",
        order: 20,
        when: qae.notEqualsTo("exceptionBreakpoint")
      }]
    });
  }
  async run(e, t) {
    const n = e.get(nu);
    t instanceof Hz ? await n.removeBreakpoints(t.getId()) : t instanceof Kae ? await n.removeFunctionBreakpoints(t.getId()) : t instanceof nme ? await n.removeDataBreakpoints(t.getId()) : t instanceof Lne && (await n.removeInstructionBreakpoints(t.instructionReference, t.offset));
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: "workbench.debug.viewlet.action.removeAllBreakpoints",
      title: {
        ...De(5509, "Remove All Breakpoints"),
        mnemonicTitle: k(5495, null)
      },
      f1: !0,
      icon: jQS,
      menu: [{
        id: Le.ViewTitle,
        group: "navigation",
        order: 30,
        when: he.equals("view", gSe)
      }, {
        id: Le.DebugBreakpointsContext,
        group: "3_modification",
        order: 20,
        when: he.and(LJt, qae.notEqualsTo("exceptionBreakpoint"))
      }, {
        id: Le.MenubarDebugMenu,
        group: "5_breakpoints",
        order: 3,
        when: PS
      }]
    });
  }
  run(e) {
    const t = e.get(nu);
    t.removeBreakpoints(), t.removeFunctionBreakpoints(), t.removeDataBreakpoints(), t.removeInstructionBreakpoints();
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: "workbench.debug.viewlet.action.enableAllBreakpoints",
      title: {
        ...De(5510, "Enable All Breakpoints"),
        mnemonicTitle: k(5496, null)
      },
      f1: !0,
      precondition: PS,
      menu: [{
        id: Le.DebugBreakpointsContext,
        group: "z_commands",
        order: 10,
        when: he.and(LJt, qae.notEqualsTo("exceptionBreakpoint"))
      }, {
        id: Le.MenubarDebugMenu,
        group: "5_breakpoints",
        order: 1,
        when: PS
      }]
    });
  }
  async run(e) {
    await e.get(nu).enableOrDisableBreakpoints(!0);
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: "workbench.debug.viewlet.action.disableAllBreakpoints",
      title: {
        ...De(5511, "Disable All Breakpoints"),
        mnemonicTitle: k(5497, null)
      },
      f1: !0,
      precondition: PS,
      menu: [{
        id: Le.DebugBreakpointsContext,
        group: "z_commands",
        order: 20,
        when: he.and(LJt, qae.notEqualsTo("exceptionBreakpoint"))
      }, {
        id: Le.MenubarDebugMenu,
        group: "5_breakpoints",
        order: 2,
        when: PS
      }]
    });
  }
  async run(e) {
    await e.get(nu).enableOrDisableBreakpoints(!1);
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: "workbench.debug.viewlet.action.reapplyBreakpointsAction",
      title: De(5512, "Reapply All Breakpoints"),
      f1: !0,
      precondition: DS,
      menu: [{
        id: Le.DebugBreakpointsContext,
        group: "z_commands",
        order: 30,
        when: he.and(LJt, qae.notEqualsTo("exceptionBreakpoint"))
      }]
    });
  }
  async run(e) {
    await e.get(nu).setBreakpointsActivated(!0);
  }
}), Ye(class extends Rm {
  constructor() {
    super({
      id: "debug.editBreakpoint",
      viewId: gSe,
      title: k(5498, null),
      icon: Oe.edit,
      precondition: fta,
      menu: [{
        id: Le.DebugBreakpointsContext,
        when: qae.notEqualsTo("functionBreakpoint"),
        group: "navigation",
        order: 10
      }, {
        id: Le.DebugBreakpointsContext,
        group: "inline",
        order: 10
      }]
    });
  }
  async runInView(e, t, n) {
    const i = e.get(nu),
      r = e.get(hn);
    if (n instanceof Hz) {
      const s = await sEr(n, !1, !1, !0, i, r);
      if (s) {
        const o = s.getControl();
        Wp(o) && o.getContribution(Not)?.showBreakpointWidget(n.lineNumber, n.column);
      }
    } else if (n instanceof Kae) {
      const s = e.get(Jo),
        o = [new dr("breakpoint.editCondition", k(5499, null), void 0, !0, async () => t.renderInputBox({
          breakpoint: n,
          type: "condition"
        })), new dr("breakpoint.editCondition", k(5500, null), void 0, !0, async () => t.renderInputBox({
          breakpoint: n,
          type: "hitCount"
        }))],
        a = UYn.get(n.getId());
      a && s.showContextMenu({
        getActions: () => o,
        getAnchor: () => a,
        onHide: () => Oo(o)
      });
    } else t.renderInputBox({
      breakpoint: n,
      type: "condition"
    });
  }
}), Ye(class extends Rm {
  constructor() {
    super({
      id: "debug.editFunctionBreakpoint",
      viewId: gSe,
      title: k(5501, null),
      menu: [{
        id: Le.DebugBreakpointsContext,
        group: "navigation",
        order: 10,
        when: qae.isEqualTo("functionBreakpoint")
      }]
    });
  }
  runInView(e, t, n) {
    t.renderInputBox({
      breakpoint: n,
      type: "name"
    });
  }
}), Ye(class extends Rm {
  constructor() {
    super({
      id: "debug.editFunctionBreakpointHitCount",
      viewId: gSe,
      title: k(5502, null),
      precondition: fta,
      menu: [{
        id: Le.DebugBreakpointsContext,
        group: "navigation",
        order: 20,
        when: he.or(qae.isEqualTo("functionBreakpoint"), qae.isEqualTo("dataBreakpoint"))
      }]
    });
  }
  runInView(e, t, n) {
    t.renderInputBox({
      breakpoint: n,
      type: "hitCount"
    });
  }
}), Ye(class extends Rm {
  constructor() {
    super({
      id: "debug.editBreakpointMode",
      viewId: gSe,
      title: k(5503, null),
      menu: [{
        id: Le.DebugBreakpointsContext,
        group: "navigation",
        order: 20,
        when: he.and(dWp, he.or(qae.isEqualTo("breakpoint"), qae.isEqualTo("exceptionBreakpoint"), qae.isEqualTo("instructionBreakpoint")))
      }]
    });
  }
  async runInView(e, t, n) {
    const i = e.get(nu),
      r = qEm(n),
      s = i.getModel().getBreakpointModes(r),
      o = await e.get(Vs).pick(s.map(a => ({
        label: a.label,
        description: a.description,
        mode: a.mode
      })), {
        placeHolder: k(5504, null)
      });
    if (o) if (r === "source") {
      const a = new Map();
      a.set(n.getId(), {
        mode: o.mode,
        modeLabel: o.label
      }), i.updateBreakpoints(n.originalUri, a, !1);
    } else n instanceof Lne ? (i.removeInstructionBreakpoints(n.instructionReference, n.offset), i.addInstructionBreakpoint({
      ...n.toJSON(),
      mode: o.mode,
      modeLabel: o.label
    })) : n instanceof Uot && (n.mode = o.mode, n.modeLabel = o.label, i.setExceptionBreakpointCondition(n, n.condition));
  }
}), tr(), sf(), Id(), wi(), L_(), Lp(), Sn(), tc(), Op(), bu(), qn(), Gx(), I(), ut(), Ky(), tc(), $i(), VD(), Gl(), El(), we(), Ui(), xu();
async function itk(e) {
  const t = e.get(Vs),
    n = e.get(nu),
    i = e.get(hn),
    r = n.getModel().getSessions(!1),
    s = e.get(yc),
    o = e.get(gc),
    a = e.get(pc),
    c = new We(),
    l = t.createQuickPick({
      useSeparators: !0
    });
  c.add(l), l.matchOnLabel = l.matchOnDescription = l.matchOnDetail = l.sortByLabel = !1, l.placeholder = k(6172, null), l.items = await nIm(l.value, r, i, s, o, a), c.add(l.onDidChangeValue(async () => {
    l.items = await nIm(l.value, r, i, s, o, a);
  })), c.add(l.onDidAccept(() => {
    l.selectedItems[0].accept(), l.hide(), c.dispose();
  })), l.show();
}
async function rtk(e, t, n, i, r, s) {
  const o = [];
  return o.push({
    type: "separator",
    label: e.name
  }), (await e.getLoadedSources()).forEach(c => {
    const l = stk(c, t, n, i, r, s);
    l && o.push(l);
  }), o;
}
async function nIm(e, t, n, i, r, s) {
  const o = [],
    a = await Promise.all(t.map(c => rtk(c, e, n, i, r, s)));
  for (const c of a) for (const l of c) o.push(l);
  return o;
}
function stk(e, t, n, i, r, s) {
  const o = s.getUriBasenameLabel(e.uri),
    a = s.getUriLabel(fl(e.uri)),
    c = kee(t, o, !0),
    l = kee(t, a, !0);
  if (c || l) return {
    label: o,
    description: a === "." ? void 0 : a,
    highlights: {
      label: c ?? void 0,
      description: l ?? void 0
    },
    iconClasses: w1(i, r, e.uri),
    accept: () => {
      e.available && e.openInEditor(n, {
        startLineNumber: 0,
        startColumn: 0,
        endLineNumber: 0,
        endColumn: 0
      });
    }
  };
}
I(), ut(), Ky(), we(), tc(), Op(), wi();
async function otk(e, t) {
  const n = e.get(Vs),
    i = e.get(nu),
    r = e.get(Oc),
    s = e.get(Wn),
    o = new We(),
    a = n.createQuickPick({
      useSeparators: !0
    });
  o.add(a), a.matchOnLabel = a.matchOnDescription = a.matchOnDetail = a.sortByLabel = !1, a.placeholder = k(5838, null);
  const c = iIm(a.value, t, i, r, s);
  a.items = c.picks, a.activeItems = c.activeItems, o.add(a.onDidChangeValue(async () => {
    a.items = iIm(a.value, t, i, r, s).picks;
  })), o.add(a.onDidAccept(() => {
    a.selectedItems[0].accept(), a.hide(), o.dispose();
  })), a.show();
}
function iIm(e, t, n, i, r) {
  const s = [],
    o = [],
    a = n.getViewModel().focusedSession,
    c = n.getModel().getSessions(!1),
    l = [];
  c.forEach(h => {
    h.compact && h.parentSession && o.push(h.parentSession);
  }), c.forEach(h => {
    const p = o.includes(h);
    if (h.parentSession || s.push({
      type: "separator",
      label: p ? h.name : void 0
    }), !p) {
      const g = ctk(h, e, n, i, r);
      g && (s.push(g), h.getId() === a?.getId() && l.push(g));
    }
  }), s.length && s.push({
    type: "separator"
  });
  const u = k(5839, null);
  return s.push({
    label: `$(plus) ${u}`,
    ariaLabel: u,
    accept: () => r.executeCommand(t)
  }), {
    picks: s,
    activeItems: l
  };
}
function atk(e) {
  const t = e.configuration.name.length ? e.configuration.name : e.name,
    n = e.compact ? void 0 : e.parentSession?.configuration.name;
  let i = "",
    r = "";
  return n && (r = k(5840, null, t, n), i = n), {
    label: t,
    description: i,
    ariaLabel: r
  };
}
function ctk(e, t, n, i, r) {
  const s = atk(e),
    o = kee(t, s.label, !0);
  if (o) return {
    label: s.label,
    description: s.description,
    ariaLabel: s.ariaLabel,
    highlights: {
      label: o
    },
    accept: () => {
      n.focusStackFrame(void 0, void 0, e, {
        explicit: !0
      }), i.isViewVisible(zR) || i.openView(zR, !0);
    }
  };
}
UA(), we();
var oEr = "debug.addConfiguration",
  aEr = "editor.debug.action.toggleInlineBreakpoint",
  rIm = "debug.copyStackTrace",
  sIm = "workbench.action.debug.reverseContinue",
  oIm = "workbench.action.debug.stepBack",
  XRt = "workbench.action.debug.restart",
  iwa = "workbench.action.debug.terminateThread",
  ZRt = "workbench.action.debug.stepOver",
  QRt = "workbench.action.debug.stepInto",
  aIm = "workbench.action.debug.stepIntoTarget",
  JRt = "workbench.action.debug.stepOut",
  uin = "workbench.action.debug.pause",
  fFe = "workbench.action.debug.disconnect",
  cEr = "workbench.action.debug.disconnectAndSuspend",
  QSe = "workbench.action.debug.stop",
  cIm = "workbench.action.debug.restartFrame",
  eMt = "workbench.action.debug.continue",
  ltk = "workbench.action.debug.recordStepByStep",
  utk = "workbench.action.debug.stopRecording",
  dtk = "workbench.debug.action.focusRepl",
  lEr = "debug.jumpToCursor",
  uEr = "workbench.action.debug.focusProcess",
  din = "workbench.action.debug.selectandstart",
  rwa = "workbench.action.debug.selectDebugConsole",
  lIm = "workbench.action.debug.selectDebugSession",
  YGe = "workbench.action.debug.start",
  dEr = "workbench.action.debug.run",
  uIm = "debug.renameWatchExpression",
  htk = "debug.copyWatchExpression",
  dIm = "debug.setWatchExpression",
  hIm = "debug.removeWatchExpression",
  pIm = "workbench.action.debug.nextConsole",
  mIm = "workbench.action.debug.prevConsole",
  gIm = "workbench.action.debug.showLoadedScripts",
  fIm = "workbench.action.debug.callStackTop",
  vIm = "workbench.action.debug.callStackBottom",
  _Im = "workbench.action.debug.callStackUp",
  bIm = "workbench.action.debug.callStackDown",
  swa = "debug.addToWatchExpressions",
  hEr = "debug.copyEvaluatePath",
  hin = "workbench.debug.viewlet.action.copyValue",
  $Yn = De(5640, "Debug"),
  HYn = De(5641, "Restart"),
  WYn = De(5642, "Step Over"),
  GYn = De(5643, "Step Into"),
  JxC = De(5644, "Record Step By Step"),
  eAC = De(5645, "Stop Recording"),
  ptk = De(5646, "Step Into Target"),
  jYn = De(5647, "Step Out"),
  VYn = De(5648, "Pause"),
  pin = De(5649, "Disconnect"),
  owa = De(5650, "Disconnect and Suspend"),
  tMt = De(5651, "Stop"),
  qYn = De(5652, "Continue"),
  mtk = De(5653, "Focus Session"),
  gtk = De(5654, "Select and Start Debugging"),
  awa = De(5655, "Start Debugging"),
  yIm = De(5656, "Start Without Debugging"),
  ftk = De(5657, "Focus Next Debug Console"),
  vtk = De(5658, "Focus Previous Debug Console"),
  _tk = De(5659, "Open Loaded Script..."),
  btk = De(5660, "Navigate to Top of Call Stack"),
  ytk = De(5661, "Navigate to Bottom of Call Stack"),
  Stk = De(5662, "Navigate Up Call Stack"),
  ktk = De(5663, "Navigate Down Call Stack"),
  cwa = De(5664, "Copy as Expression"),
  lwa = De(5665, "Copy Value"),
  uwa = De(5666, "Add to Watch"),
  wtk = De(5667, "Select Debug Console"),
  Ctk = De(5668, "Select Debug Session"),
  dwa = "debug ",
  hwa = "debug consoles ";
function Ttk(e) {
  return e && typeof e.sessionId == "string" && typeof e.threadId == "string";
}
async function Tme(e, t, n) {
  const i = e.get(nu);
  let r;
  if (Ttk(t)) {
    const s = i.getModel().getSession(t.sessionId);
    s && (r = s.getAllThreads().find(o => o.getId() === t.threadId));
  } else if (pwa(t)) {
    const s = i.getModel().getSession(t.sessionId);
    if (s) {
      const o = s.getAllThreads();
      r = o.length > 0 ? o[0] : void 0;
    }
  }
  if (!r && (r = i.getViewModel().focusedThread, !r)) {
    const s = i.getViewModel().focusedSession,
      o = s ? s.getAllThreads() : void 0;
    r = o && o.length ? o[0] : void 0;
  }
  r && (await n(r));
}
function Etk(e) {
  return e && typeof e.sessionId == "string" && typeof e.threadId == "string" && typeof e.frameId == "string";
}
function SIm(e, t) {
  if (Etk(t)) {
    const n = e.getModel().getSession(t.sessionId);
    if (n) {
      const i = n.getAllThreads().find(r => r.getId() === t.threadId);
      if (i) return i.getCallStack().find(r => r.getId() === t.frameId);
    }
  } else return e.getViewModel().focusedStackFrame;
}
function pwa(e) {
  return e && typeof e.sessionId == "string";
}
async function kIm(e, t) {
  const n = e.get(nu),
    i = e.get(Oc),
    r = n.getModel().getSessions(!0).filter(a => a.hasSeparateRepl());
  let s = n.getViewModel().focusedSession,
    o = 0;
  if (r.length > 0 && s) {
    for (; s && !s.hasSeparateRepl();) s = s.parentSession;
    if (s) {
      const a = r.indexOf(s);
      t ? o = a === r.length - 1 ? 0 : a + 1 : o = a === 0 ? r.length - 1 : a - 1;
    }
  }
  await n.focusStackFrame(void 0, void 0, r[o], {
    explicit: !0
  }), i.isViewVisible(zR) || (await i.openView(zR, !0));
}
async function wIm(e, t) {
  const n = e.getViewModel().focusedStackFrame;
  if (n) {
    let i = n.thread.getCallStack(),
      r = i.findIndex(o => o.frameId === n.frameId),
      s;
    if (t) {
      if (r >= i.length - 1) if (n.thread.reachedEndOfCallStack) {
        TIm(e);
        return;
      } else await e.getModel().fetchCallstack(n.thread, 20), i = n.thread.getCallStack(), r = i.findIndex(o => o.frameId === n.frameId);
      s = mwa(!0, i, r);
    } else {
      if (r <= 0) {
        CIm(e);
        return;
      }
      s = mwa(!1, i, r);
    }
    s && e.focusStackFrame(s, void 0, void 0, {
      preserveFocus: !1
    });
  }
}
async function CIm(e) {
  const t = e.getViewModel().focusedThread;
  if (t) {
    await e.getModel().fetchCallstack(t);
    const n = t.getCallStack();
    if (n.length > 0) {
      const i = mwa(!1, n, 0);
      i && e.focusStackFrame(i, void 0, void 0, {
        preserveFocus: !1
      });
    }
  }
}
function TIm(e) {
  const t = e.getViewModel().focusedThread;
  t && e.focusStackFrame(t.getTopStackFrame(), void 0, void 0, {
    preserveFocus: !1
  });
}
function mwa(e, t, n) {
  n >= t.length ? n = t.length - 1 : n < 0 && (n = 0);
  let i = n,
    r;
  do if (e ? i === t.length - 1 ? i = 0 : i++ : i === 0 ? i = t.length - 1 : i--, r = t[i], !FJt(r)) return r; while (i !== n);
}
xi.registerCommand({
  id: rIm,
  handler: async (e, t, n) => {
    const i = e.get(Mnt),
      r = e.get(Fu),
      s = e.get(nu),
      o = SIm(s, n);
    if (o) {
      const a = i.getEOL(o.source.uri);
      await r.writeText(o.thread.getCallStack().map(c => c.toString()).join(a));
    }
  }
}), xi.registerCommand({
  id: sIm,
  handler: async (e, t, n) => {
    await Tme(e, n, i => i.reverseContinue());
  }
}), xi.registerCommand({
  id: oIm,
  handler: async (e, t, n) => {
    const i = e.get(Tn);
    Nxt.getValue(i) ? await Tme(e, n, r => r.stepBack("instruction")) : await Tme(e, n, r => r.stepBack());
  }
}), xi.registerCommand({
  id: iwa,
  handler: async (e, t, n) => {
    await Tme(e, n, i => i.terminate());
  }
}), xi.registerCommand({
  id: lEr,
  handler: async e => {
    const n = e.get(nu).getViewModel().focusedStackFrame,
      r = e.get(hn).activeTextEditorControl,
      s = e.get(pi),
      o = e.get(Vs);
    if (n && Wp(r) && r.hasModel()) {
      const a = r.getPosition(),
        c = r.getModel().uri,
        l = n.thread.session.getSourceForUri(c);
      if (l) {
        const h = (await n.thread.session.gotoTargets(l.raw, a.lineNumber, a.column))?.body.targets;
        if (h && h.length) {
          let p = h[0].id;
          if (h.length > 1) {
            const g = h.map(v => ({
                label: v.label,
                _id: v.id
              })),
              f = await o.pick(g, {
                placeHolder: k(5635, null)
              });
            if (!f) return;
            p = f._id;
          }
          return await n.thread.session.goto(n.thread.threadId, p).catch(g => s.warn(g));
        }
      }
    }
    return s.warn(k(5636, null));
  }
}), xi.registerCommand({
  id: fIm,
  handler: async (e, t, n) => {
    const i = e.get(nu);
    TIm(i);
  }
}), xi.registerCommand({
  id: vIm,
  handler: async (e, t, n) => {
    const i = e.get(nu);
    await CIm(i);
  }
}), xi.registerCommand({
  id: _Im,
  handler: async (e, t, n) => {
    const i = e.get(nu);
    wIm(i, !1);
  }
}), xi.registerCommand({
  id: bIm,
  handler: async (e, t, n) => {
    const i = e.get(nu);
    wIm(i, !0);
  }
}), Fn.appendMenuItem(Le.EditorContext, {
  command: {
    id: lEr,
    title: k(5637, null),
    category: $Yn
  },
  when: he.and(Vbr, mn.editorTextFocus),
  group: "debug",
  order: 3
}), rs.registerCommandAndKeybindingRule({
  id: pIm,
  weight: 201,
  when: Lot,
  primary: Me.CtrlCmd | ve.PageDown,
  mac: {
    primary: Me.Shift | Me.CtrlCmd | ve.BracketRight
  },
  handler: async (e, t, n) => {
    kIm(e, !0);
  }
}), rs.registerCommandAndKeybindingRule({
  id: mIm,
  weight: 201,
  when: Lot,
  primary: Me.CtrlCmd | ve.PageUp,
  mac: {
    primary: Me.Shift | Me.CtrlCmd | ve.BracketLeft
  },
  handler: async (e, t, n) => {
    kIm(e, !1);
  }
}), rs.registerCommandAndKeybindingRule({
  id: XRt,
  weight: 200,
  primary: Me.Shift | Me.CtrlCmd | ve.F5,
  when: DS,
  handler: async (e, t, n) => {
    const i = e.get(nu),
      r = e.get(qt);
    let s;
    if (pwa(n) ? s = i.getModel().getSession(n.sessionId) : s = i.getViewModel().focusedSession, s) {
      const o = r.getValue("debug").showSubSessionsInToolBar;
      for (; !o && s.lifecycleManagedByParent && s.parentSession;) s = s.parentSession;
      s.removeReplExpressions(), await i.restartSession(s);
    } else {
      const {
        launch: o,
        name: a
      } = i.getConfigurationManager().selectedConfiguration;
      await i.startDebugging(o, a, {
        noDebug: !1,
        startedByUser: !0
      });
    }
  }
}), rs.registerCommandAndKeybindingRule({
  id: ZRt,
  weight: 200,
  primary: ve.F10,
  when: O_.isEqualTo("stopped"),
  handler: async (e, t, n) => {
    const i = e.get(Tn);
    Nxt.getValue(i) ? await Tme(e, n, r => r.next("instruction")) : await Tme(e, n, r => r.next());
  }
}), xi.registerCommand({
  id: ltk,
  handler: async (e, t, n) => {
    await Tme(e, n, i => i.recordStepByStep(e.get(nu)));
  }
}), xi.registerCommand({
  id: utk,
  handler: async (e, t, n) => {
    e.get(nu).setIsRecording(!1);
  }
});
var EIm = Fl && Ho ? Me.Alt | ve.F11 : ve.F11;
rs.registerCommandAndKeybindingRule({
  id: QRt,
  weight: 210,
  primary: EIm,
  when: O_.notEqualsTo("inactive"),
  handler: async (e, t, n) => {
    const i = e.get(Tn);
    Nxt.getValue(i) ? await Tme(e, n, r => r.stepIn("instruction")) : await Tme(e, n, r => r.stepIn());
  }
}), rs.registerCommandAndKeybindingRule({
  id: JRt,
  weight: 200,
  primary: Me.Shift | ve.F11,
  when: O_.isEqualTo("stopped"),
  handler: async (e, t, n) => {
    const i = e.get(Tn);
    Nxt.getValue(i) ? await Tme(e, n, r => r.stepOut("instruction")) : await Tme(e, n, r => r.stepOut());
  }
}), rs.registerCommandAndKeybindingRule({
  id: uin,
  weight: 202,
  primary: ve.F6,
  when: O_.isEqualTo("running"),
  handler: async (e, t, n) => {
    await Tme(e, n, i => i.pause());
  }
}), rs.registerCommandAndKeybindingRule({
  id: aIm,
  primary: EIm | Me.CtrlCmd,
  when: he.and(qbr, DS, O_.isEqualTo("stopped")),
  weight: 200,
  handler: async (e, t, n) => {
    const i = e.get(Vs),
      r = e.get(nu),
      s = r.getViewModel().focusedSession,
      o = r.getViewModel().focusedStackFrame;
    if (!o || !s) return;
    const a = await e.get(hn).openEditor({
      resource: o.source.uri,
      options: {
        revealIfOpened: !0
      }
    });
    let c;
    if (a) {
      const h = a?.getControl();
      Wp(h) && (c = h);
    }
    const l = new We(),
      u = l.add(i.createQuickPick());
    u.busy = !0, u.show(), l.add(u.onDidChangeActive(([h]) => {
      c && h && h.target.line !== void 0 && (c.revealLineInCenterIfOutsideViewport(h.target.line), c.setSelection({
        startLineNumber: h.target.line,
        startColumn: h.target.column || 1,
        endLineNumber: h.target.endLine || h.target.line,
        endColumn: h.target.endColumn || h.target.column || 1
      }));
    })), l.add(u.onDidAccept(() => {
      u.activeItems.length && s.stepIn(o.thread.threadId, u.activeItems[0].target.id);
    })), l.add(u.onDidHide(() => l.dispose())), s.stepInTargets(o.frameId).then(h => {
      u.busy = !1, h?.length ? u.items = h?.map(p => ({
        target: p,
        label: p.label
      })) : u.placeholder = k(5638, null);
    });
  }
});
async function gwa(e, t, n, i, r) {
  const s = e.get(nu);
  let o;
  pwa(n) ? o = s.getModel().getSession(n.sessionId) : o = s.getViewModel().focusedSession;
  const c = e.get(qt).getValue("debug").showSubSessionsInToolBar;
  for (; !c && o && o.lifecycleManagedByParent && o.parentSession;) o = o.parentSession;
  await s.stopSession(o, i, r);
}