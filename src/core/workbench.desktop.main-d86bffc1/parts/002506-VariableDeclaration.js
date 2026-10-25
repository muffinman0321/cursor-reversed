var zJt,
  Lna = class p8a extends vt {
    constructor() {
      super({
        id: p8a.ID,
        title: p8a.LABEL,
        precondition: _T.toNegated(),
        toggled: {
          condition: W$e,
          title: k(3255, null),
          icon: _yr,
          mnemonicTitle: k(3256, null)
        },
        icon: _yr,
        category: Kn.View,
        metadata: {
          description: k(3257, null)
        },
        f1: !0,
        keybinding: [{
          weight: 200,
          primary: Me.CtrlCmd | Me.Alt | ve.KeyB,
          when: _T.toNegated()
        }],
        menu: [{
          id: Le.LayoutControlMenuSubmenu,
          group: "0_workbench_layout",
          order: 1
        }, {
          id: Le.MenubarAppearanceMenu,
          group: "2_workbench_layout",
          order: 2
        }]
      });
    }
    async run(t, n) {
      const i = t.get(Vc),
        r = t.get(UC),
        s = t.get(Yo),
        o = t.get(Hh),
        a = t.get(nr),
        c = t.get(Wn);
      if (a.isGlass) {
        await c.executeCommand("glass.togglePanel");
        return;
      }
      const l = t.get(_n),
        u = t.get(zr),
        h = t.get(Fne);
      let p = "other";
      n && n.source ? p = n.source : n === void 0 && (p = "keyboard_shortcut");
      const g = i.isVisible("workbench.parts.auxiliarybar"),
        f = aI(l, u);
      g ? (f ? await h.hideChatEditorGroup() : i.setPartHidden(!0, "workbench.parts.auxiliarybar"), s.trackEvent("ai_pane.closed", {
        source: p
      }), s.trackEvent("ai_pane.state_changed", {
        isOpen: !1,
        source: p
      })) : (s.trackEvent("ai_pane.opened", {
        source: p
      }), s.trackEvent("ai_pane.state_changed", {
        isOpen: !0,
        source: p
      }), f ? await h.ensureChatVisibleOrCreate() : (i.setPartHidden(!1, "workbench.parts.auxiliarybar"), r.getActivePaneComposite(2) || (await o.createComposer({
        view: "pane",
        unifiedMode: "agent",
        openInNewTab: !0
      }))));
    }
  };
Lna.ID = "workbench.action.toggleAuxiliaryBar", Lna.LABEL = De(3258, "Toggle Secondary Side Bar Visibility");
var KJt = Lna;
Ye(KJt), Ye(class extends vt {
  constructor() {
    super({
      id: "aichat.close-sidebar",
      title: {
        value: "Hide Chat",
        original: "Hide Chat"
      },
      category: Kn.View,
      precondition: he.and(W$e, _T.toNegated()),
      f1: !0
    });
  }
  async run(e) {
    const t = e.get(Vc),
      n = e.get(Yo),
      i = e.get(_n),
      r = e.get(zr),
      s = e.get(Fne);
    aI(i, r) ? await s.hideChatEditorGroup() : t.setAuxiliaryBarHiddenWithoutClosingComposite(!0), n.trackEvent("ai_pane.closed", {
      source: "menu"
    }), n.trackEvent("ai_pane.state_changed", {
      isOpen: !1,
      source: "menu"
    });
  }
}), Ye((zJt = class extends vt {
  constructor() {
    super({
      id: zJt.ID,
      title: zJt.LABEL,
      category: Kn.View,
      f1: !0,
      precondition: _T.toNegated()
    });
  }
  async run(e) {
    const t = e.get(UC),
      n = e.get(Vc);
    if (e.get(nr).isGlass) return;
    n.isVisible("workbench.parts.auxiliarybar") || n.setPartHidden(!1, "workbench.parts.auxiliarybar"), t.getActivePaneComposite(2)?.focus();
  }
}, zJt.ID = "workbench.action.focusAuxiliaryBar", zJt.LABEL = De(3259, "Focus into Secondary Side Bar"), zJt)), Fn.appendMenuItems([{
  id: Le.ViewContainerTitleContext,
  item: {
    group: "3_workbench_layout_move",
    command: {
      id: KJt.ID,
      title: De(3260, "Hide Secondary Side Bar")
    },
    when: he.and(W$e, he.equals("viewContainerLocation", Unt(2))),
    order: 2
  }
}]), Ye(class extends VJt {
  constructor() {
    super({
      id: "workbench.action.previousAuxiliaryBarView",
      title: De(3261, "Previous Secondary Side Bar View"),
      category: Kn.View,
      f1: !0
    }, 2, -1);
  }
}), Ye(class extends VJt {
  constructor() {
    super({
      id: "workbench.action.nextAuxiliaryBarView",
      title: De(3262, "Next Secondary Side Bar View"),
      category: Kn.View,
      f1: !0
    }, 2, 1);
  }
}), I(), Si(), ut(), hh();
var wWe = Fi("panel-left", Oe.panelFrame, k(3159, null)),
  Cyr = Fi("panel-left-off", Oe.panelFrame, k(3160, null)),
  CWe = Fi("panel-right", Oe.panelFrame, k(3161, null)),
  Tyr = Fi("panel-right-off", Oe.panelFrame, k(3162, null));
I(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), ti(), Ve(), Jt(), ro(), qn(), Ui(), ut(), nt(), AF(), di(), I();
var Nna = {
  "default-agent": {
    agentsVisible: !0,
    chatVisible: !0,
    editorsVisible: !0,
    panelVisible: !1,
    sidebarVisible: !1,
    sidebarLocation: "left",
    panelMaximized: !1
  },
  "default-editor": {
    agentsVisible: !1,
    chatVisible: !0,
    editorsVisible: !0,
    panelVisible: !1,
    sidebarVisible: !0,
    sidebarLocation: "right",
    panelMaximized: !1
  }
};
Frt(), ho(), I(), ut(), sd();
var ojp = "cursor/agentLayout.quickMenu.customLayouts",
  YGn = "cursor/agentLayout.quickMenu.lastSelectedLayoutId";
function aMy(e, t = !1) {
  const n = !t;
  return {
    ...e.state,
    chatVisible: !0,
    agentsVisible: !1,
    ...(e.id === "default-agent" ? {
      sidebarVisible: n ? !0 : e.state.sidebarVisible
    } : {}),
    editorsVisible: n
  };
}
function ajp(e, t, n) {
  const i = t ?? "default-editor",
    r = e.find(a => a.id === i),
    s = ph(n, "autoHideEditorWhenEmpty"),
    o = r ? aMy(r, s) : void 0;
  return {
    preferredLayoutId: i,
    layout: r,
    autoHideEditorWhenEmpty: s,
    firstOpenLayoutState: o
  };
}
function cjp(e) {
  return {
    ...e,
    partWidths: {}
  };
}
var Eyr = [{
  id: "default-agent",
  name: k(2948, null),
  state: cjp(Nna["default-agent"]),
  type: "default"
}, {
  id: "default-editor",
  name: k(2949, null),
  state: cjp(Nna["default-editor"]),
  type: "default"
}, {
  id: "default-zen",
  name: k(2950, null),
  state: {
    agentsVisible: !1,
    chatVisible: !1,
    editorsVisible: !0,
    panelVisible: !1,
    sidebarVisible: !1,
    sidebarLocation: "left",
    partWidths: {},
    panelMaximized: !1
  },
  type: "default"
}, {
  id: "default-browser",
  name: k(2951, null),
  state: {
    agentsVisible: !1,
    chatVisible: !0,
    editorsVisible: !0,
    panelVisible: !1,
    sidebarVisible: !1,
    sidebarLocation: "left",
    partWidths: {},
    panelMaximized: !1
  },
  type: "default"
}];
I(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), ti();
var cMy = Et('<div><div class=layout-preview-icon__wrapper><div class=layout-preview-icon__inner><svg width=14 height=5 viewBox="0 0 18 6"fill=none class="layout-preview-icon__bubble layout-preview-icon__bubble--top"><path opacity=0.55 d="M16.541 5.69629L14.835 4.5H1.5C0.671573 4.5 2.41598e-08 3.82843 0 3V1.5C0 0.671573 0.671573 2.41596e-08 1.5 0H16.5C17.3284 0 18 0.671573 18 1.5V3C18 3.82843 17.3284 4.5 16.5 4.5H16.541V5.69629Z"fill=white></path></svg><svg width=14 height=5 viewBox="0 0 18 6"fill=none class="layout-preview-icon__bubble layout-preview-icon__bubble--bottom"><path opacity=0.55 d="M16.541 5.69629L14.835 4.5H1.5C0.671573 4.5 2.41598e-08 3.82843 0 3V1.5C0 0.671573 0.671573 2.41596e-08 1.5 0H16.5C17.3284 0 18 0.671573 18 1.5V3C18 3.82843 17.3284 4.5 16.5 4.5H16.541V5.69629Z"fill=white></path></svg><div class=layout-preview-icon__pill>'),
  lMy = Et('<div><div class=layout-preview-icon__wrapper><div class="layout-preview-icon__inner layout-preview-icon__inner--editor"><div class=layout-preview-icon__editor-sidebar><div class=layout-preview-icon__editor-sidebar-line></div><div class=layout-preview-icon__editor-sidebar-line></div><div class=layout-preview-icon__editor-sidebar-line></div></div><div class=layout-preview-icon__editor-content><div class=layout-preview-icon__editor-panel></div><div class=layout-preview-icon__editor-chat>'),
  ljp = Et("<div>"),
  ujp = Et("<div class=layout-preview-icon__editor-token>"),
  uMy = Et("<div class=layout-preview-icon__editor-chat-line><div class=layout-preview-icon__editor-chat-token>"),
  dMy = Et('<div class="layout-preview-icon__dynamic-panel layout-preview-icon__dynamic-panel--agents"><div class=layout-preview-icon__dynamic-agents-bubble></div><div class="layout-preview-icon__dynamic-agents-bubble layout-preview-icon__dynamic-agents-bubble--reply">'),
  djp = Et('<div class="layout-preview-icon__dynamic-panel layout-preview-icon__dynamic-panel--sidebar"><div class=layout-preview-icon__dynamic-sidebar-line></div><div class="layout-preview-icon__dynamic-sidebar-line layout-preview-icon__dynamic-sidebar-line--indent"></div><div class="layout-preview-icon__dynamic-sidebar-line layout-preview-icon__dynamic-sidebar-line--indent">'),
  hMy = Et('<div class=layout-preview-icon__dynamic-maximized-chat><div class=layout-preview-icon__dynamic-chat-line></div><div class="layout-preview-icon__dynamic-chat-line layout-preview-icon__dynamic-chat-line--short"></div><div class=layout-preview-icon__dynamic-chat-line>'),
  pMy = Et("<div class=layout-preview-icon__dynamic-editor>"),
  mMy = Et("<div class=layout-preview-icon__dynamic-terminal><div class=layout-preview-icon__dynamic-terminal-prompt><div class=layout-preview-icon__dynamic-terminal-prompt-char></div><div class=layout-preview-icon__dynamic-terminal-command></div></div><div class=layout-preview-icon__dynamic-terminal-output>"),
  gMy = Et('<div class="layout-preview-icon__dynamic-panel layout-preview-icon__dynamic-panel--chat"><div class=layout-preview-icon__dynamic-chat-line></div><div class="layout-preview-icon__dynamic-chat-line layout-preview-icon__dynamic-chat-line--short">'),
  fMy = Et('<div><div class=layout-preview-icon__wrapper><div class="layout-preview-icon__inner layout-preview-icon__inner--dynamic"><div class=layout-preview-icon__dynamic-center>');
function vMy(e) {
  const t = () => e.size === "large" ? "layout-preview-icon--large" : "";
  return (() => {
    var n = cMy();
    return Dn(() => Ki(n, `layout-preview-icon__container ${t()} ${e.class ?? ""}`)), n;
  })();
}
var hjp = [[{
    width: "5px",
    color: "#31AF85"
  }, {
    width: "2px",
    color: "#7C818E"
  }, {
    width: "2px",
    color: "#DFAF49"
  }], [{
    width: "12px",
    color: "#7C818E"
  }], [{
    width: "5px",
    color: "#31AF85"
  }, {
    width: "2px",
    color: "#ED4E71"
  }, {
    width: "2px",
    color: "#7C818E"
  }], [{
    width: "5px",
    color: "#31AF85"
  }, {
    width: "2px",
    color: "#7C818E"
  }, {
    width: "2px",
    color: "#DFAF49"
  }]],
  _My = [{
    width: "12px"
  }, {
    width: "9px"
  }];
function pjp(e) {
  const t = () => e.size === "large" ? "layout-preview-icon--large" : "";
  return (() => {
    var n = lMy(),
      i = n.firstChild,
      r = i.firstChild,
      s = r.firstChild,
      o = s.nextSibling,
      a = o.firstChild,
      c = a.nextSibling;
    return Fe(a, _e(Nm, {
      each: hjp,
      children: (l, u) => (() => {
        var h = ljp();
        return Fe(h, _e(Nm, {
          each: l,
          children: p => (() => {
            var g = ujp();
            return Dn(f => {
              var v = p.width,
                b = p.color;
              return v !== f.e && ((f.e = v) != null ? g.style.setProperty("width", v) : g.style.removeProperty("width")), b !== f.t && ((f.t = b) != null ? g.style.setProperty("background-color", b) : g.style.removeProperty("background-color")), f;
            }, {
              e: void 0,
              t: void 0
            }), g;
          })()
        })), Dn(() => Ki(h, `layout-preview-icon__editor-row ${u() > 0 ? `layout-preview-icon__editor-row--indent-${u()}` : ""}`)), h;
      })()
    })), Fe(c, _e(Nm, {
      each: _My,
      children: l => (() => {
        var u = uMy(),
          h = u.firstChild;
        return Dn(p => (p = l.width) != null ? h.style.setProperty("width", p) : h.style.removeProperty("width")), u;
      })()
    })), Dn(() => Ki(n, `layout-preview-icon__container layout-preview-icon__container--editor ${t()} ${e.class ?? ""}`)), n;
  })();
}
function bMy(e) {
  const t = e.partWidths;
  if (!t) return {
    agents: e.agentsVisible ? 1 : 0,
    sidebar: e.sidebarVisible ? .6 : 0,
    center: 2,
    chat: e.chatVisible && e.editorsVisible ? 1 : 0
  };
  let n = 0;
  return e.agentsVisible && t.agents && (n += t.agents), e.sidebarVisible && t.sidebar && (n += t.sidebar), e.editorsVisible && t.editors && (n += t.editors), e.chatVisible && e.editorsVisible && t.chat && (n += t.chat), n === 0 ? {
    agents: e.agentsVisible ? 1 : 0,
    sidebar: e.sidebarVisible ? .6 : 0,
    center: 2,
    chat: e.chatVisible && e.editorsVisible ? 1 : 0
  } : {
    agents: e.agentsVisible && t.agents ? t.agents / n : 0,
    sidebar: e.sidebarVisible && t.sidebar ? t.sidebar / n : 0,
    center: e.editorsVisible && t.editors ? t.editors / n : .5,
    chat: e.chatVisible && e.editorsVisible && t.chat ? t.chat / n : 0
  };
}
function yMy(e) {
  const t = () => e.size === "large" ? "layout-preview-icon--large" : "",
    n = () => e.layoutState.sidebarVisible && e.layoutState.sidebarLocation === "left",
    i = () => e.layoutState.sidebarVisible && e.layoutState.sidebarLocation === "right",
    r = () => bMy(e.layoutState);
  return (() => {
    var s = fMy(),
      o = s.firstChild,
      a = o.firstChild,
      c = a.firstChild;
    return Fe(a, _e(Dt, {
      get when() {
        return e.layoutState.agentsVisible;
      },
      get children() {
        var l = dMy();
        return Dn(u => (u = r().agents) != null ? l.style.setProperty("flex", u) : l.style.removeProperty("flex")), l;
      }
    }), c), Fe(a, _e(Dt, {
      get when() {
        return n();
      },
      get children() {
        var l = djp();
        return Dn(u => (u = r().sidebar) != null ? l.style.setProperty("flex", u) : l.style.removeProperty("flex")), l;
      }
    }), c), Fe(c, _e(Dt, {
      get when() {
        return !e.layoutState.editorsVisible && e.layoutState.chatVisible;
      },
      get children() {
        return hMy();
      }
    }), null), Fe(c, _e(Dt, {
      get when() {
        return e.layoutState.editorsVisible;
      },
      get children() {
        var l = pMy();
        return Fe(l, _e(Nm, {
          each: hjp,
          children: (u, h) => (() => {
            var p = ljp();
            return Fe(p, _e(Nm, {
              each: u,
              children: g => (() => {
                var f = ujp();
                return Dn(v => {
                  var b = g.width,
                    y = g.color;
                  return b !== v.e && ((v.e = b) != null ? f.style.setProperty("width", b) : f.style.removeProperty("width")), y !== v.t && ((v.t = y) != null ? f.style.setProperty("background-color", y) : f.style.removeProperty("background-color")), v;
                }, {
                  e: void 0,
                  t: void 0
                }), f;
              })()
            })), Dn(() => Ki(p, `layout-preview-icon__editor-row ${h() > 0 ? `layout-preview-icon__editor-row--indent-${h()}` : ""}`)), p;
          })()
        })), l;
      }
    }), null), Fe(c, _e(Dt, {
      get when() {
        return e.layoutState.panelVisible;
      },
      get children() {
        return mMy();
      }
    }), null), Fe(a, _e(Dt, {
      get when() {
        return i();
      },
      get children() {
        var l = djp();
        return Dn(u => (u = r().sidebar) != null ? l.style.setProperty("flex", u) : l.style.removeProperty("flex")), l;
      }
    }), null), Fe(a, _e(Dt, {
      get when() {
        return e.layoutState.chatVisible && e.layoutState.editorsVisible;
      },
      get children() {
        var l = gMy();
        return Dn(u => (u = r().chat) != null ? l.style.setProperty("flex", u) : l.style.removeProperty("flex")), l;
      }
    }), null), Dn(l => {
      var u = `layout-preview-icon__container ${t()} ${e.class ?? ""}`,
        h = r().center;
      return u !== l.e && Ki(s, l.e = u), h !== l.t && ((l.t = h) != null ? c.style.setProperty("flex", h) : c.style.removeProperty("flex")), l;
    }, {
      e: void 0,
      t: void 0
    }), s;
  })();
}
function SMy(e) {
  return _e(Dt, {
    get when() {
      return e.layoutState;
    },
    get fallback() {
      return _e(pjp, e);
    },
    children: t => _e(yMy, Fk(e, {
      get layoutState() {
        return t();
      }
    }))
  });
}
var kMy = Et("<div class=layout-switcher-overlay__separator>"),
  wMy = Et("<div class=layout-switcher-overlay><div class=layout-switcher-overlay__backdrop></div><div class=layout-switcher-overlay__container>"),
  mjp = Et("<div><div class=layout-switcher-overlay__icon-wrapper></div><span class=layout-switcher-overlay__label>"),
  CMy = Et('<div class="layout-preview-icon__container layout-preview-icon--large"><div class="layout-preview-icon__wrapper layout-preview-icon__wrapper--window"><div class="layout-preview-icon__inner layout-preview-icon__inner--window"><div class=layout-preview-icon__window-stack><div class="layout-preview-icon__window-frame layout-preview-icon__window-frame--back"></div><div class="layout-preview-icon__window-frame layout-preview-icon__window-frame--front"><div class=layout-preview-icon__window-titlebar></div><div class=layout-preview-icon__window-content><svg class=layout-preview-icon__cursor-logo viewBox="-30 -66 583 665"fill=none><path d=M457.43,125.94L244.42,2.96c-6.84-3.95-15.28-3.95-22.12,0L9.3,125.94c-5.75,3.32-9.3,9.46-9.3,16.11v247.99c0,6.65,3.55,12.79,9.3,16.11l213.01,122.98c6.84,3.95,15.28,3.95,22.12,0l213.01-122.98c5.75-3.32,9.3-9.46,9.3-16.11v-247.99c0-6.65-3.55-12.79-9.3-16.11h-.01ZM444.05,151.99l-205.63,356.16c-1.39,2.4-5.06,1.42-5.06-1.36v-233.21c0-4.66-2.49-8.97-6.53-11.31L24.87,145.67c-2.4-1.39-1.42-5.06,1.36-5.06h411.26c5.84,0,9.49,6.33,6.57,11.39h-.01Z fill="rgba(60, 60, 70, 0.6)">'),
  TMy = 112,
  EMy = 40,
  IMy = 17,
  gjp = 2;
function fjp(e) {
  const t = Nna[e];
  return {
    agentsVisible: t.agentsVisible,
    chatVisible: t.chatVisible,
    editorsVisible: t.editorsVisible,
    panelVisible: t.panelVisible,
    sidebarVisible: t.sidebarVisible,
    sidebarLocation: t.sidebarLocation,
    partWidths: {}
  };
}
var Iyr = [{
  id: "default-agent",
  name: k(3163, null),
  state: fjp("default-agent"),
  type: "default"
}, {
  id: "default-editor",
  name: k(3164, null),
  state: fjp("default-editor"),
  type: "default"
}];
function xMy(e) {
  const t = xr(),
    [n, i] = $t([]),
    [r, s] = $t([]),
    [o, a] = $t(0),
    [c, l] = $t(!1);
  let u;
  const h = () => {
      if (rb) try {
        const A = Zfe.serviceIds.get("nativeHostService");
        return A ? t.instantiationService.invokeFunction(M => M.get(A)) : void 0;
      } catch {
        return;
      }
    },
    p = A => {
      const D = rn.innerWidth - EMy - (A ? IMy : 0) + 16,
        L = Math.floor(D / TMy);
      return Math.max(gjp, L);
    };
  il(async () => {
    let A = [];
    if (u = h(), u) {
      const K = ua().vscodeWindowId;
      A = (await u.getWindows({
        includeAuxiliaryWindows: !1
      })).filter(te => !Fph(te) && te.id !== K).map(te => ({
        id: te.id,
        name: RMy(te)
      }));
    }
    const M = vjp(t.storageService),
      D = t.workspaceContextService.getWorkbenchState() === 1,
      L = A.length > 0,
      O = p(L),
      F = D ? [...Iyr] : [...Iyr, ...M],
      H = Math.min(gjp, F.length),
      B = Math.max(0, O - H),
      G = Math.min(A.length, B),
      j = A.slice(0, G),
      q = Math.max(H, O - G),
      z = Math.min(F.length, q),
      Y = F.slice(0, z);
    i(j), s(Y);
    const Z = LMy(t.workbenchLayoutService, Y),
      X = Y.findIndex(K => K.id === Z);
    X >= 0 ? a(j.length + X) : a(j.length > 0 && Y.length === 0 ? 0 : j.length);
  });
  const g = () => n().length + r().length,
    f = () => o() < n().length,
    v = () => {
      if (f()) return n()[o()];
    },
    b = () => {
      if (!f()) return r()[o() - n().length];
    };
  il(() => {
    const A = D => {
        if (D.key === "Escape") {
          D.preventDefault(), D.stopPropagation(), e.onClose(!1);
          return;
        }
        if (D.key === "Tab" || D.key === "ArrowRight" || D.key === "ArrowLeft") {
          D.preventDefault(), D.stopPropagation();
          const L = g();
          if (L === 0) return;
          D.shiftKey || D.key === "ArrowLeft" ? a(O => (O - 1 + L) % L) : a(O => (O + 1) % L);
        }
        D.key === "Enter" && (D.preventDefault(), D.stopPropagation(), y());
      },
      M = D => {
        const O = navigator.platform.toLowerCase().includes("mac") ? !D.metaKey : !D.ctrlKey,
          F = !D.altKey;
        O && F && l(!0);
      };
    rn.document.addEventListener("keydown", A, !0), rn.document.addEventListener("keyup", M, !0), Rn(() => {
      rn.document.removeEventListener("keydown", A, !0), rn.document.removeEventListener("keyup", M, !0);
    });
  });
  const y = () => {
    const A = v();
    if (A && u) {
      u.focusWindow({
        targetWindowId: A.id
      }), e.onClose(!1);
      return;
    }
    const M = b();
    M ? e.onClose(!0, M.id) : e.onClose(!1);
  };
  sn(() => {
    c() && y();
  });
  const w = A => {
      const M = n()[A];
      M && u && (u.focusWindow({
        targetWindowId: M.id
      }), e.onClose(!1));
    },
    E = A => {
      const M = r()[A];
      M && e.onClose(!0, M.id);
    },
    x = () => {
      e.onClose(!1);
    };
  return _e(y0t, {
    get mount() {
      return rn.document.body;
    },
    get children() {
      var A = wMy(),
        M = A.firstChild,
        D = M.nextSibling;
      return M.addEventListener("click", x), Fe(D, _e(Dt, {
        get when() {
          return n().length > 0;
        },
        get children() {
          return [_e(Nm, {
            get each() {
              return n();
            },
            children: (L, O) => (() => {
              var F = mjp(),
                H = F.firstChild,
                B = H.nextSibling;
              return F.addEventListener("click", () => w(O())), Fe(H, _e(AMy, {})), Fe(B, () => L.name), Dn(() => Ki(F, `layout-switcher-overlay__tile ${O() === o() ? "is-selected" : ""}`)), F;
            })()
          }), kMy()];
        }
      }), null), Fe(D, _e(Nm, {
        get each() {
          return r();
        },
        children: (L, O) => (() => {
          var F = mjp(),
            H = F.firstChild,
            B = H.nextSibling;
          return F.addEventListener("click", () => E(O())), Fe(H, (() => {
            var G = Wr(() => L.id === "default-agent");
            return () => G() ? _e(vMy, {
              size: "large"
            }) : Wr(() => L.id === "default-editor")() ? _e(pjp, {
              size: "large"
            }) : _e(SMy, {
              size: "large",
              get layoutState() {
                return PMy(L.state);
              }
            });
          })()), Fe(B, () => L.name), Dn(() => Ki(F, `layout-switcher-overlay__tile ${O() + n().length === o() ? "is-selected" : ""}`)), F;
        })()
      }), null), A;
    }
  });
}
function AMy() {
  return CMy();
}
function RMy(e) {
  const t = e.workspace;
  if (hp(t)) return _o(t.uri) || k(3165, null);
  if (mk(t)) return _o(t.configPath).replace(/\.code-workspace$/i, "") || k(3166, null);
  const n = e.title.split(" \u2014 ");
  return n.length >= 2 ? n.length > 2 ? n[n.length - 2] : n[0] : e.title || k(3167, null);
}
function vjp(e) {
  const t = e.get(ojp, -1);
  if (!t) return [];
  try {
    const n = JSON.parse(t);
    if (!Array.isArray(n)) return [];
    const i = new Set(),
      r = new Set();
    for (const o of Iyr) i.add(o.id), r.add(o.name.toLowerCase());
    const s = [];
    for (const o of n) {
      const a = MMy(o);
      if (!a) continue;
      const c = a.name.toLowerCase();
      i.has(a.id) || r.has(c) || (i.add(a.id), r.add(c), s.push(a));
    }
    return s;
  } catch {
    return [];
  }
}
function MMy(e) {
  if (!e || typeof e != "object") return;
  const t = e;
  if (typeof t.id != "string" || typeof t.name != "string" || typeof t.state != "object" || !t.state) return;
  const n = t.state,
    i = n.sidebarLocation === "right" ? "right" : "left";
  return {
    id: t.id,
    name: t.name,
    state: {
      agentsVisible: !!n.agentsVisible,
      chatVisible: !!n.chatVisible,
      editorsVisible: !!(n.editorsVisible ?? !0),
      panelVisible: !!n.panelVisible,
      sidebarVisible: !!n.sidebarVisible,
      sidebarLocation: i,
      partWidths: DMy(n.partWidths)
    },
    type: "custom"
  };
}
function DMy(e) {
  if (!e || typeof e != "object") return;
  const t = e,
    n = {
      agents: XGn(t.agents),
      chat: XGn(t.chat),
      editors: XGn(t.editors),
      panel: XGn(t.panel),
      sidebar: XGn(t.sidebar)
    };
  return Object.values(n).some(r => r !== void 0) ? n : void 0;
}
function XGn(e) {
  if (typeof e == "number" && Number.isFinite(e) && e > 0) return Math.round(e);
  if (typeof e == "string") {
    const t = Number(e);
    if (!Number.isNaN(t) && Number.isFinite(t) && t > 0) return Math.round(t);
  }
}
function PMy(e) {
  return {
    agentsVisible: e.agentsVisible,
    chatVisible: e.chatVisible,
    editorsVisible: e.editorsVisible,
    panelVisible: e.panelVisible,
    sidebarVisible: e.sidebarVisible,
    sidebarLocation: e.sidebarLocation,
    partWidths: e.partWidths
  };
}
function LMy(e, t) {
  const n = NMy(e);
  for (const i of t) if (OMy(i.state, n)) return i.id;
}
function NMy(e) {
  const t = e.isVisible("workbench.parts.unifiedsidebar"),
    n = e.isVisible("workbench.parts.auxiliarybar"),
    i = e.isVisible("workbench.parts.editor", rn),
    r = e.isVisible("workbench.parts.panel"),
    s = e.isVisible("workbench.parts.sidebar"),
    a = e.getSideBarPosition() === 0 ? "right" : "left";
  return {
    agentsVisible: t,
    chatVisible: n,
    editorsVisible: i,
    panelVisible: r,
    sidebarVisible: s,
    sidebarLocation: a
  };
}
function OMy(e, t) {
  return e.agentsVisible === t.agentsVisible && e.chatVisible === t.chatVisible && e.editorsVisible === t.editorsVisible && e.panelVisible === t.panelVisible && e.sidebarVisible === t.sidebarVisible && e.sidebarLocation === t.sidebarLocation;
}
async function _jp(e, t, n, i, r, s, o) {
  const a = vjp(i),
    l = [...Iyr, ...a].find(p => p.id === e);
  if (!l) return;
  const h = s.activeEditor instanceof bb;
  i.store(YGn, l.id, -1, 0), await BMy(l.state, t, n, i, r, o), h && (await FMy(s));
}
async function FMy(e) {
  const t = e.getEditors(0);
  for (const {
    editor: n,
    groupId: i
  } of t) if (!(n instanceof bb)) {
    await e.openEditor(n, {
      preserveFocus: !1
    }, i);
    return;
  }
}
async function BMy(e, t, n, i, r, s) {
  const o = t.isVisible("workbench.parts.unifiedsidebar"),
    a = s ? !1 : e.agentsVisible;
  if (o !== a && t.setPartHidden(!a, "workbench.parts.unifiedsidebar"), t.isVisible("workbench.parts.auxiliarybar") !== e.chatVisible && (await n.executeCommand(KJt.ID)), t.isVisible("workbench.parts.editor", rn) !== e.editorsVisible) {
    const p = !e.editorsVisible;
    await t.setUnifiedMaximizeState(p, {
      skipHideSidebar: !0
    });
  }
  t.isVisible("workbench.parts.panel") !== e.panelVisible && (await n.executeCommand(qJt.ID)), t.isVisible("workbench.parts.sidebar") !== e.sidebarVisible && (await n.executeCommand(fj.ID)), await r.setUnifiedSidebarLocation(e.sidebarLocation), e.partWidths && UMy(e, t);
}
function UMy(e, t) {
  const n = e.partWidths;
  if (n) {
    if (n.agents && e.agentsVisible) {
      const i = t.getSize("workbench.parts.unifiedsidebar");
      t.setSize("workbench.parts.unifiedsidebar", {
        width: n.agents,
        height: i.height
      });
    }
    if (n.chat && e.chatVisible) {
      const i = t.getSize("workbench.parts.auxiliarybar");
      t.setSize("workbench.parts.auxiliarybar", {
        width: n.chat,
        height: i.height
      });
    }
    if (n.editors && e.editorsVisible) {
      const i = t.getSize("workbench.parts.editor");
      t.setSize("workbench.parts.editor", {
        width: n.editors,
        height: i.height
      });
    }
    if (n.panel && e.panelVisible) {
      const i = t.getSize("workbench.parts.panel");
      t.setSize("workbench.parts.panel", {
        width: n.panel,
        height: i.height
      });
    }
    if (n.sidebar && e.sidebarVisible) {
      const i = t.getSize("workbench.parts.sidebar");
      t.setSize("workbench.parts.sidebar", {
        width: n.sidebar,
        height: i.height
      });
    }
  }
}
var $My = Fi("menuBar", Oe.layoutMenubar, k(3022, null)),
  HMy = Fi("panel-bottom", Oe.layoutPanel, k(3023, null)),
  WMy = Fi("statusBar", Oe.layoutStatusbar, k(3024, null)),
  GMy = Fi("panel-align-left", Oe.layoutPanelLeft, k(3025, null)),
  jMy = Fi("panel-align-right", Oe.layoutPanelRight, k(3026, null)),
  VMy = Fi("panel-align-center", Oe.layoutPanelCenter, k(3027, null)),
  qMy = Fi("panel-align-justify", Oe.layoutPanelJustify, k(3028, null)),
  zMy = Fi("quickInputAlignmentTop", Oe.arrowUp, k(3029, null)),
  KMy = Fi("quickInputAlignmentCenter", Oe.circle, k(3030, null)),
  YMy = Fi("fullscreen", Oe.screenFull, k(3031, null)),
  XMy = Fi("centerLayoutIcon", Oe.layoutCentered, k(3032, null)),
  ZMy = Fi("zenMode", Oe.target, k(3033, null)),
  QMy = "workbench.action.toggleActivityBarVisibility";
Ye(class extends vt {
  constructor() {
    super({
      id: "workbench.action.toggleCenteredLayout",
      title: {
        ...De(3108, "Toggle Centered Layout"),
        mnemonicTitle: k(3034, null)
      },
      precondition: _T.toNegated(),
      category: Kn.View,
      f1: !0,
      toggled: Icr,
      menu: [{
        id: Le.MenubarAppearanceMenu,
        group: "1_toggle_view",
        order: 3
      }]
    });
  }
  run(e) {
    const t = e.get(Vc),
      n = e.get(ys);
    t.centerMainEditorLayout(!t.isMainEditorLayoutCentered()), n.activeGroup.focus();
  }
});
var bjp = "workbench.sideBar.location",
  yjp = class extends vt {
    constructor(e, t, n) {
      super({
        id: e,
        title: t,
        f1: !1
      }), this.position = n;
    }
    async run(e) {
      const t = e.get(Vc),
        n = e.get(qt);
      if (t.getSideBarPosition() !== this.position) return n.updateValue(bjp, GTe(this.position));
    }
  },
  Sjp = class cJm extends yjp {
    constructor() {
      super(cJm.ID, De(3109, "Move Primary Side Bar Right"), 1);
    }
  };
Sjp.ID = "workbench.action.moveSideBarRight";
var kjp = Sjp,
  wjp = class lJm extends yjp {
    constructor() {
      super(lJm.ID, De(3110, "Move Primary Side Bar Left"), 0);
    }
  };
wjp.ID = "workbench.action.moveSideBarLeft";
var Cjp = wjp;
Ye(kjp), Ye(Cjp);
var Ona = class uJm extends vt {
  static getLabel(t) {
    return t.getSideBarPosition() === 0 ? k(3036, null) : k(3037, null);
  }
  constructor() {
    super({
      id: uJm.ID,
      title: De(3111, "Toggle Primary Side Bar Position"),
      category: Kn.View,
      f1: !0
    });
  }
  async run(t) {
    const n = t.get(Vc),
      i = t.get(qt),
      r = t.get(_n),
      o = n.getSideBarPosition() === 0 ? "right" : "left",
      a = o === "left" ? "right" : "left";
    r.store($v.SIDEBAR_LOCATION, a, 1, 1), r.store($v.SIDEBAR_LOCATION_AGENT_OVERRIDE, a, -1, 0), await i.updateValue(bjp, o, 8);
  }
};
Ona.ID = "workbench.action.toggleSidebarPosition", Ona.LABEL = k(3035, null);
var Gxt = Ona;
Ye(Gxt);
var Fna = class m8a extends vt {
  constructor() {
    super({
      id: m8a.ID,
      title: m8a.LABEL,
      icon: Oe.minimize,
      toggled: {
        condition: he.equals(ype.key, !0),
        title: k(3038, null),
        icon: Oe.maximize
      },
      category: Kn.View,
      f1: !1,
      keybinding: {
        weight: 200,
        primary: Me.CtrlCmd | Me.Alt | ve.KeyE
      },
      metadata: {
        description: k(3039, null)
      }
    });
  }
  async run(t, n) {
    const i = t.get(Vc),
      r = t.get(ei),
      s = t.get(Tn),
      o = t.get(Yo);
    if (r.getWorkbenchState() === 1) return;
    const l = !(s.getContextKeyValue(ype.key) === !0),
      u = n?.source ?? "keybinding";
    o.trackEvent("agent_layout.chat_size_toggle", {
      isMaximized: l,
      triggeredVia: u
    }), await i.toggleUnifiedMaximizeState();
  }
};
Fna.ID = "workbench.action.maximizeChatSize", Fna.LABEL = De(3112, "Maximize Chat Size");
var xyr = Fna;
Ye(xyr);
var Tjp = class dJm extends vt {
  constructor() {
    super({
      id: dJm.ID,
      title: De(3113, "Toggle Inline Diffs"),
      category: Kn.View,
      f1: !0,
      metadata: {
        description: k(3040, null)
      }
    });
  }
  async run(t) {
    const n = t.get(jhe),
      i = n.getNoInlineDiffsSetting();
    n.setNoInlineDiffsSetting(!i);
  }
};
Tjp.ID = "workbench.action.toggleInlineDiffs";
var JMy = Tjp;
Ye(JMy);
var Ejp = Fi("configure-layout-icon", Oe.layout, k(3041, null));
Fn.appendMenuItem(Le.LayoutControlMenu, {
  submenu: Le.LayoutControlMenuSubmenu,
  title: k(3042, null),
  icon: Ejp,
  group: "1_workbench_layout",
  when: he.equals("config.workbench.layoutControl.type", "menu")
});
var Ijp = class hJm extends vt {
  constructor() {
    super({
      id: hJm.ID,
      title: De(3114, "Open Layout Settings Menu"),
      icon: Oe.settings,
      f1: !1
    });
  }
  async run(t, n) {
    n && (n.preventDefault(), n.stopPropagation());
  }
};
Ijp.ID = "workbench.action.openLayoutSettingsMenu";
var Ayr = Ijp;
Ye(Ayr);
var xjp = class pJm extends vt {
  constructor() {
    super({
      id: pJm.ID,
      title: De(3115, "Open Cursor Settings"),
      icon: Oe.settingsGear,
      f1: !1
    });
  }
  async run(t) {
    await t.get(Wn).executeCommand(cR);
  }
};
xjp.ID = "workbench.action.openAgentLayoutQuickMenu";
var jxt = xjp;
Ye(jxt);
var Ajp = class mJm extends vt {
  constructor() {
    super({
      id: mJm.ID,
      title: De(3116, "Switch Layout"),
      category: Kn.View,
      f1: !0,
      keybinding: {
        weight: 200,
        primary: Me.CtrlCmd | Me.Alt | ve.Tab
      }
    });
  }
  async run(t) {
    const n = t.get(wt),
      i = t.get(Vc),
      r = t.get(Wn),
      s = t.get(_n),
      o = t.get(LN),
      a = t.get(m1),
      c = t.get(hn);
    if (a.layoutSwitcherOpen.value) return;
    const l = rn.document.createElement("div");
    rn.document.body.appendChild(l);
    let u = !1;
    const h = async (g, f) => {
        u || (u = !0, g && f && (await _jp(f, i, r, s, o, c)), a.setLayoutSwitcherOpen(!1), p.dispose(), l.remove());
      },
      p = IS(() => _e(xMy, {
        onClose: h
      }), l, n);
    a.setLayoutSwitcherOpen(!0);
  }
};
Ajp.ID = "workbench.action.openLayoutSwitcher";
var eDy = Ajp;
Ye(eDy), Fn.appendMenuItem(Le.MenubarAppearanceMenu, {
  group: "3_workbench_layout_move",
  command: {
    id: Gxt.ID,
    title: k(3043, null)
  },
  when: he.notEquals("config.workbench.sideBar.location", "right"),
  order: 2
}), Fn.appendMenuItem(Le.MenubarAppearanceMenu, {
  group: "3_workbench_layout_move",
  command: {
    id: Gxt.ID,
    title: k(3044, null)
  },
  when: he.equals("config.workbench.sideBar.location", "right"),
  order: 2
}), Ye(class extends vt {
  constructor() {
    super({
      id: "workbench.action.toggleEditorVisibility",
      title: {
        ...De(3117, "Toggle Editor Area Visibility"),
        mnemonicTitle: k(3045, null)
      },
      category: Kn.View,
      f1: !0,
      toggled: HBo,
      precondition: he.and(_T.toNegated(), he.or(p2e.isEqualTo("center"), Crt.notEqualsTo("bottom")))
    });
  }
  async run(e) {
    const t = e.get(Vc),
      n = e.get(Fne),
      i = t.isVisible("workbench.parts.editor", rn),
      r = t.isVisible("workbench.parts.panel");
    if (i && (await n.ensureChatVisibleOrCreate()), t.setPartHidden(i, "workbench.parts.editor", rn), !i) {
      const s = t.isVisible("workbench.parts.panel");
      !r && s && t.setPartHidden(!0, "workbench.parts.panel");
    }
  }
}), Fn.appendMenuItem(Le.MenubarViewMenu, {
  group: "2_appearance",
  title: k(3046, null),
  submenu: Le.MenubarAppearanceMenu,
  when: he.notEquals(nI.key, !0),
  order: 1
});
var Bna = class gJm extends vt {
  constructor() {
    super({
      id: gJm.ID,
      title: De(3118, "Toggle Primary Side Bar Visibility"),
      precondition: _T.toNegated(),
      toggled: {
        condition: xye,
        title: k(3048, null),
        mnemonicTitle: k(3049, null)
      },
      metadata: {
        description: k(3050, null)
      },
      category: Kn.View,
      f1: !0,
      keybinding: {
        weight: 200,
        when: _T.toNegated(),
        primary: Me.CtrlCmd | ve.KeyB
      },
      menu: [{
        id: Le.LayoutControlMenuSubmenu,
        group: "0_workbench_layout",
        order: 0
      }, {
        id: Le.MenubarAppearanceMenu,
        group: "2_workbench_layout",
        order: 1
      }]
    });
  }
  run(t) {
    const n = t.get(Vc);
    n.setPartHidden(n.isVisible("workbench.parts.sidebar"), "workbench.parts.sidebar");
  }
};