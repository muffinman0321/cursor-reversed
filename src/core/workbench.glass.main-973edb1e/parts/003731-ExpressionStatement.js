Ir({
  id: ptv,
  title: "Focus Adjacent Tile",
  icon: "arrow-up",
  glassCategory: "Agent",
  f1: !1,
  scope: wl.AGENT_WORKSPACE,
  keybindingCategory: Sa.AGENT,
  keybinding: [{
    weight: yk,
    primary: dt.CtrlCmd | dt.Alt | Xe.UpArrow,
    when: vno,
    args: {
      direction: "up"
    }
  }, {
    weight: yk,
    primary: dt.CtrlCmd | dt.Alt | Xe.DownArrow,
    when: vno,
    args: {
      direction: "down"
    }
  }, {
    weight: yk,
    primary: dt.CtrlCmd | dt.Alt | Xe.LeftArrow,
    when: vno,
    args: {
      direction: "left"
    }
  }, {
    weight: yk,
    primary: dt.CtrlCmd | dt.Alt | Xe.RightArrow,
    when: vno,
    args: {
      direction: "right"
    }
  }],
  run: (t, e) => {
    const n = Xxx.safeParse(e);
    n.success && t.get(ll).emit({
      type: "focusAdjacentTileRequested",
      payload: n.data
    });
  }
}), Ir({
  id: mtv,
  title: "Focus Next Tile",
  icon: "arrow-right",
  glassCategory: "Agent",
  f1: !1,
  hidden: !0,
  scope: wl.EMPTY_WORKSPACE,
  keybindingCategory: Sa.AGENT,
  run: t => t.get(ll).emit({
    type: "focusNextTileRequested"
  })
}), Ir({
  id: ftv,
  title: "Focus Previous Tile",
  icon: "arrow-left",
  glassCategory: "Agent",
  f1: !1,
  hidden: !0,
  scope: wl.EMPTY_WORKSPACE,
  keybindingCategory: Sa.AGENT,
  run: t => t.get(ll).emit({
    type: "focusPreviousTileRequested"
  })
}), Ir({
  id: htv,
  title: "Next Agent",
  icon: "arrow-down",
  glassCategory: "Agent",
  f1: !1,
  keybindingCategory: Sa.AGENT,
  keybinding: {
    weight: yk,
    primary: dt.CtrlCmd | dt.Alt | Xe.DownArrow,
    when: ft.and(is.focusInAny.negate(), Ule.negate())
  },
  run: t => {
    plu(t, 1) || t.get(ll).emit({
      type: "nextAgentRequested"
    });
  }
}), Ir({
  id: gtv,
  title: "Previous Agent",
  icon: "arrow-up",
  glassCategory: "Agent",
  f1: !1,
  keybindingCategory: Sa.AGENT,
  keybinding: {
    weight: yk,
    primary: dt.CtrlCmd | dt.Alt | Xe.UpArrow,
    when: ft.and(is.focusInAny.negate(), Ule.negate())
  },
  run: t => {
    plu(t, -1) || t.get(ll).emit({
      type: "previousAgentRequested"
    });
  }
}), Ir({
  id: vtv,
  title: "Next Chat (Direct)",
  icon: "arrow-down",
  glassCategory: "Agent",
  f1: !1,
  keybindingCategory: Sa.AGENT,
  keybinding: {
    weight: yk,
    primary: dt.Alt | Xe.DownArrow,
    when: ft.and(is.focusInAny.negate(), Ule.negate())
  },
  run: t => CQb(t, 1)
}), Ir({
  id: _tv,
  title: "Previous Chat (Direct)",
  icon: "arrow-up",
  glassCategory: "Agent",
  f1: !1,
  keybindingCategory: Sa.AGENT,
  keybinding: {
    weight: yk,
    primary: dt.Alt | Xe.UpArrow,
    when: ft.and(is.focusInAny.negate(), Ule.negate())
  },
  run: t => CQb(t, -1)
}), Ir({
  id: Stv,
  title: "Scroll Agent Panel Down",
  icon: "arrow-down",
  glassCategory: "Agent",
  f1: !1,
  keybindingCategory: Sa.AGENT,
  keybinding: {
    weight: yk,
    primary: dt.CtrlCmd | dt.Shift | Xe.KeyJ
  },
  run: t => t.get(ll).emit({
    type: "agentPanelScrollRequested",
    payload: {
      direction: 1
    }
  })
}), Ir({
  id: ktv,
  title: "Scroll Agent Panel Up",
  icon: "arrow-up",
  glassCategory: "Agent",
  f1: !1,
  keybindingCategory: Sa.AGENT,
  keybinding: {
    weight: yk,
    primary: dt.CtrlCmd | dt.Shift | Xe.KeyK
  },
  run: t => t.get(ll).emit({
    type: "agentPanelScrollRequested",
    payload: {
      direction: -1
    }
  })
}), Ir({
  id: Ttv,
  title: "Jump to Next User Message",
  icon: "arrow-down",
  glassCategory: "Agent",
  f1: !1,
  keybindingCategory: Sa.AGENT,
  keybinding: [{
    weight: yk,
    primary: yQb[0],
    when: fno
  }, {
    weight: yk,
    primary: yQb[1]
  }],
  run: t => t.get(ll).emit({
    type: "jumpToNextUserMessageRequested"
  })
}), Ir({
  id: Etv,
  title: "Jump to Previous User Message",
  icon: "arrow-up",
  glassCategory: "Agent",
  f1: !1,
  keybindingCategory: Sa.AGENT,
  keybinding: [{
    weight: yk,
    primary: bQb[0],
    when: fno
  }, {
    weight: yk,
    primary: bQb[1]
  }],
  run: t => t.get(ll).emit({
    type: "jumpToPrevUserMessageRequested"
  })
}), Ir({
  id: wtv,
  title: "Scroll Agent Panel to Top",
  icon: "arrow-up",
  glassCategory: "Agent",
  f1: !1,
  keybindingCategory: Sa.AGENT,
  keybinding: {
    weight: yk,
    primary: dt.CtrlCmd | dt.Shift | Xe.UpArrow,
    when: fno
  },
  run: t => t.get(ll).emit({
    type: "agentPanelScrollToEdgeRequested",
    payload: {
      direction: -1
    }
  })
}), Ir({
  id: Ctv,
  title: "Scroll Agent Panel to Bottom",
  icon: "arrow-down",
  glassCategory: "Agent",
  f1: !1,
  keybindingCategory: Sa.AGENT,
  keybinding: {
    weight: yk,
    primary: dt.CtrlCmd | dt.Shift | Xe.DownArrow,
    when: fno
  },
  run: t => t.get(ll).emit({
    type: "agentPanelScrollToEdgeRequested",
    payload: {
      direction: 1
    }
  })
}), Ir({
  id: Itv,
  title: "Edit Nearest User Message",
  icon: "pencil",
  glassCategory: "Agent",
  f1: !1,
  keybindingCategory: Sa.AGENT,
  keybinding: {
    weight: yk,
    primary: dt.CtrlCmd | dt.Alt | Xe.KeyM,
    mac: {
      primary: dt.CtrlCmd | dt.Shift | Xe.KeyI
    }
  },
  run: t => t.get(ll).emit({
    type: "editNearestUserMessageRequested"
  })
}), Ir({
  id: Wtv,
  title: "Import Chat",
  icon: "file-plus",
  glassCategory: "Developer",
  keywords: ["import", "chat", "load", "open"],
  f1: {
    when: ft.and(qJ, Sm)
  },
  run: async t => {
    const e = t.get(S7),
      n = t.get(a_),
      i = t.get(el),
      r = t.get(oa),
      s = t.get(ll),
      o = t.get(SU),
      a = t.get(Lc),
      l = await e.showOpenDialog({
        title: "Import Chat",
        filters: [{
          name: "Cursor Chat",
          extensions: ["json"]
        }],
        canSelectFiles: !0,
        availableFileSystems: [Mt.file],
        canSelectMany: !1
      });
    if (!(!l || l.length === 0)) try {
      const u = await n.readFile(l[0]),
        d = JSON.parse(u.value.toString());
      if (d.version !== 1) {
        i.error("Unsupported chat export format");
        return;
      }
      const h = await mKe(e, o);
      if (!h) return;
      try {
        var c = kan();
        const p = c.u(await r.importAgent(d, {
          type: "existing",
          environment: h
        }));
        s.emit({
          type: "selectAgentRequested",
          payload: {
            agentId: p.header.id
          }
        });
      } catch (p) {
        c.e = p;
      } finally {
        c.d();
      }
      i.info(`Chat "${d.name}" imported`);
    } catch (u) {
      a.warn("[glass] Failed to import chat:", u), i.error(`Failed to import chat: ${u instanceof Error ? u.message : "Unknown error"}`);
    }
  }
}), Ir({
  id: Gtv,
  title: "Export Current Chat",
  icon: "desktop-download",
  glassCategory: "Developer",
  keywords: ["export", "chat", "current", "save", "download"],
  f1: {
    when: ft.and(qJ, Sm, D9e)
  },
  run: async t => {
    const e = t.get(Jp).getActiveAgentId();
    if (!e) return;
    const n = t.get(oa),
      i = n.getAgentHeader(e);
    if (!i) return;
    const r = t.get(el),
      s = t.get(S7),
      o = t.get(a_),
      a = t.get(r9),
      l = t.get(Lc);
    if (!kru(i.source)) {
      i.source !== "draft" && r.error(wru(i.source));
      return;
    }
    try {
      await Cru(c => n.writeAgentExport(e, c, o), Iat(i.name.value), {
        fileDialogService: s,
        notificationService: r,
        pathService: a
      });
    } catch (c) {
      l.warn("[glass] Failed to export chat:", c);
    }
  }
}), E(), Oa(), F4(), Ss(), IR(), Av(), s0(), l_(), E(), D$(), rx(), dx(), l_();
function AQb(t) {
  const e = t.get(dh),
    n = e.getActiveTabId();
  if (!n) return;
  const i = e.manager.getTab({
    groupId: Ds,
    tabId: n
  });
  if (i?.kind === Ot.Browser) return i.props.browserId;
}
function GJi(t) {
  const e = AQb(t);
  if (e) return t.get(QS).getView(e);
}
Bm();
var RQb = 250;
Ir({
  id: XJg,
  title: "Reload Browser Tab",
  icon: "refresh",
  glassCategory: "View",
  keywords: ["browser", "reload", "refresh"],
  f1: {
    when: cf.isEqualTo(Ot.Browser)
  },
  scope: wl.AGENT_WORKSPACE,
  keybindingCategory: Sa.BROWSER,
  keybinding: {
    weight: RQb + 5,
    primary: dt.CtrlCmd | Xe.KeyR,
    when: ft.and(cf.isEqualTo(Ot.Browser), ft.not("editorTextFocus"), ft.not("browserViewFocused"), YXt.negate())
  },
  run: t => {
    const e = GJi(t);
    e && (e.reloadIgnoringCache(), t.get(Zr).trackEvent("glass.browser.interaction", {
      action: "hard_reload"
    }));
  }
}), Ir({
  id: YJg,
  title: "Hard Reload Browser Tab",
  icon: "refresh",
  glassCategory: "View",
  keywords: ["browser", "reload", "hard", "refresh", "cache"],
  f1: {
    when: cf.isEqualTo(Ot.Browser)
  },
  scope: wl.AGENT_WORKSPACE,
  keybindingCategory: Sa.BROWSER,
  keybinding: {
    weight: RQb + 5,
    primary: dt.CtrlCmd | dt.Shift | Xe.KeyR,
    when: ft.and(cf.isEqualTo(Ot.Browser), cEi)
  },
  run: t => {
    GJi(t)?.reloadIgnoringCache();
  }
}), E(), Oa(), IR(), Av(), Dw(), s0(), l_(), Bm();
var flu = 250,
  glu = ft.and(ft.has(HMe.key), cf.isEqualTo(Ot.Canvas), ft.has(kRl.key));
Ir({
  id: jHl,
  title: "Canvas: Zoom In",
  icon: "zoom-in",
  glassCategory: "View",
  f1: !1,
  hidden: !0,
  scope: wl.AGENT_WORKSPACE,
  keybindingCategory: Sa.EDITOR_PANEL,
  keybinding: {
    weight: flu,
    primary: dt.CtrlCmd | Xe.Equal,
    secondary: [dt.CtrlCmd | dt.Shift | Xe.Equal, dt.CtrlCmd | Xe.NumpadAdd],
    when: glu
  },
  run: t => {
    t.get(ll).emit({
      type: "canvasZoomRequested",
      payload: {
        action: "zoomIn"
      }
    });
  }
}), Ir({
  id: $Hl,
  title: "Canvas: Zoom Out",
  icon: "zoom-out",
  glassCategory: "View",
  f1: !1,
  hidden: !0,
  scope: wl.AGENT_WORKSPACE,
  keybindingCategory: Sa.EDITOR_PANEL,
  keybinding: {
    weight: flu,
    primary: dt.CtrlCmd | Xe.Minus,
    secondary: [dt.CtrlCmd | dt.Shift | Xe.Minus, dt.CtrlCmd | Xe.NumpadSubtract],
    linux: {
      primary: dt.CtrlCmd | Xe.Minus,
      secondary: [dt.CtrlCmd | Xe.NumpadSubtract]
    },
    when: glu
  },
  run: t => {
    t.get(ll).emit({
      type: "canvasZoomRequested",
      payload: {
        action: "zoomOut"
      }
    });
  }
}), Ir({
  id: HHl,
  title: "Canvas: Reset Zoom",
  icon: "search",
  glassCategory: "View",
  f1: !1,
  hidden: !0,
  scope: wl.AGENT_WORKSPACE,
  keybindingCategory: Sa.EDITOR_PANEL,
  keybinding: {
    weight: flu,
    primary: dt.CtrlCmd | Xe.Digit0,
    secondary: [dt.CtrlCmd | Xe.Numpad0],
    when: glu
  },
  run: t => {
    t.get(ll).emit({
      type: "canvasZoomRequested",
      payload: {
        action: "resetZoom"
      }
    });
  }
}), E(), A_(), E(), Rt(), Ns(), Ve();
import oAx from "./react-runtime/react-dom/esm-client-production.js";
YGs(), E(), Rt(), gdt(), krn(), k$i();
import { c as PQb } from "./react-runtime/react/esm-compiler-runtime-production.js";
E(), Ns(), TJt();
import { useCallback as vlu, useEffect as aAx, useRef as MQb, useState as DQb } from "./react-runtime/react/esm-index-production.js";
var NQb = "cursor.computerUse.getPermissionStatus",
  lAx = "cursor.computerUse.openPermissionSettings",
  LQb = "cursor.computerUse.restartAndGetPermissionStatus",
  cAx = 1e3;
function _lu(t) {
  return t instanceof Error ? t.message : String(t);
}
function uAx(t) {
  const {
      commandService: e,
      hostService: n,
      pollWhileUnfocused: i = !1
    } = t,
    [r, s] = DQb(void 0),
    [o, a] = DQb({
      kind: "checking"
    }),
    l = MQb(0),
    c = MQb(!1),
    u = vlu(async () => {
      const f = l.current + 1;
      l.current = f;
      const g = c.current && Ut.document.hasFocus();
      g && (c.current = !1);
      try {
        const _ = await e.executeCommand(g ? LQb : NQb);
        l.current === f && (s(_ ?? null), a({
          kind: "idle"
        }));
      } catch {}
    }, [e]);
  aAx(() => {
    const f = l.current + 1;
    return l.current = f, e.executeCommand(NQb).then(g => {
      l.current === f && (s(g ?? null), a({
        kind: "idle"
      }));
    }, g => {
      l.current === f && a({
        kind: "error",
        message: _lu(g)
      });
    }), () => {
      l.current += 1;
    };
  }, [e]);
  const d = r?.accessibilityTrusted === !0 && r.screenRecordingGranted === !0;
  CJt({
    hostService: n,
    tick: u,
    intervalMs: cAx,
    enabled: r !== null && !d && o.kind !== "checking" && o.kind !== "openingSettings" && o.kind !== "refreshing",
    ignoreFocus: i
  });
  const h = vlu(async f => {
      const g = l.current + 1;
      l.current = g, a({
        kind: "openingSettings",
        permission: f
      });
      try {
        if (await e.executeCommand(lAx, f), l.current !== g) return;
        c.current = !0, a({
          kind: "idle"
        });
      } catch (_) {
        l.current === g && a({
          kind: "error",
          message: _lu(_)
        });
      }
    }, [e]),
    p = vlu(async () => {
      const f = l.current + 1;
      l.current = f, c.current = !1, a({
        kind: "refreshing"
      });
      try {
        const g = await e.executeCommand(LQb);
        l.current === f && (s(g ?? null), a({
          kind: "idle"
        }));
      } catch (g) {
        l.current === f && a({
          kind: "error",
          message: _lu(g)
        });
      }
    }, [e]);
  return {
    status: r,
    operation: o,
    allGranted: d,
    busy: o.kind === "checking" || o.kind === "openingSettings" || o.kind === "refreshing",
    openSettings: h,
    refresh: p
  };
}
import { jsx as CH, jsxs as hLt, Fragment as dAx } from "./react-runtime/react/esm-jsx-runtime-production.js";
var hAx = 440,
  _no = "Enable Computer Use",
  pAx = "Allow Cursor to use your computer.",
  mAx = "Cursor Computer Use is not available in this build",
  fAx = "Back to Cursor",
  gAx = "Computer Use is ready",
  vAx = "Allow",
  _Ax = "Allowing\u2026",
  bAx = "Ready",
  yAx = [{
    kind: "accessibility",
    icon: "window-pointer-arrow",
    label: "Access app interfaces"
  }, {
    kind: "screenRecording",
    icon: "camera",
    label: "Use screenshots as context"
  }];
function SAx(t) {
  const e = PQb(33);
  let n, i, r;
  e[0] !== t ? ({
    onContinue: i,
    pollWhileUnfocused: r,
    ...n
  } = t, e[0] = t, e[1] = n, e[2] = i, e[3] = r) : (n = e[1], i = e[2], r = e[3]);
  let s;
  e[4] !== n || e[5] !== r ? (s = {
    ...n,
    pollWhileUnfocused: r
  }, e[4] = n, e[5] = r, e[6] = s) : s = e[6];
  const {
    status: o,
    operation: a,
    allGranted: l,
    busy: c,
    openSettings: u,
    refresh: d
  } = uAx(s);
  if (o === null) {
    let y;
    return e[7] === Symbol.for("react.memo_cache_sentinel") ? (y = CH("section", {
      className: "glass-78zum5 glass-dt5ytf glass-1oot3zn glass-h8yej3",
      "aria-label": _no,
      children: CH(Jt, {
        color: "secondary",
        children: mAx
      })
    }), e[7] = y) : y = e[7], y;
  }
  let h;
  e[8] !== c || e[9] !== u || e[10] !== a.kind || e[11] !== a.permission || e[12] !== o ? (h = yAx.map(y => {
    const S = o === void 0 ? void 0 : y.kind === "accessibility" ? o.accessibilityTrusted : o.screenRecordingGranted,
      k = a.kind === "openingSettings" && a.permission === y.kind;
    return hLt("div", {
      "data-computer-use-permissions-row": "",
      className: "glass-6s0dn4 glass-78zum5 glass-1oot3zn glass-1qughib glass-phwom3 glass-h8yej3",
      children: [hLt("div", {
        className: "glass-6s0dn4 glass-78zum5 glass-1oot3zn",
        children: [CH($t, {
          "aria-hidden": !0,
          color: "secondary",
          name: y.icon,
          size: "xl"
        }), CH(Jt, {
          size: "lg",
          weight: "medium",
          children: y.label
        })]
      }), S === !0 ? hLt("span", {
        className: "glass-6s0dn4 glass-3nfvp2 glass-2lah0s glass-11twubx",
        children: [CH($t, {
          "aria-hidden": !0,
          color: "secondary",
          name: "check",
          size: "sm"
        }), CH(Jt, {
          color: "secondary",
          size: "md",
          children: bAx
        })]
      }) : S === void 0 ? CH(Jt, {
        color: "secondary",
        size: "sm",
        children: "Checking\u2026"
      }) : CH(Fn, {
        disabled: c,
        onClick: () => void u(y.kind),
        rounded: !0,
        size: "md",
        variant: "primary",
        children: k ? _Ax : vAx
      })]
    }, y.kind);
  }), e[8] = c, e[9] = u, e[10] = a.kind, e[11] = a.permission, e[12] = o, e[13] = h) : h = e[13];
  let p;
  e[14] !== h ? (p = CH("div", {
    "data-computer-use-permissions-card": "",
    className: "glass-f1vpex glass-1pkpdue glass-9f619 glass-78zum5 glass-dt5ytf glass-1oot3zn glass-15wvsb0 glass-h8yej3",
    children: h
  }), e[14] = h, e[15] = p) : p = e[15];
  let f;
  e[16] !== l || e[17] !== c || e[18] !== a.kind || e[19] !== d || e[20] !== o?.autoRefreshExhausted ? (f = o?.autoRefreshExhausted === !0 && !l ? CH("div", {
    className: "glass-78zum5 glass-13a6bvl",
    children: CH(Fn, {
      disabled: c,
      onClick: () => void d(),
      variant: "secondary",
      children: a.kind === "refreshing" ? "Refreshing\u2026" : "Refresh"
    })
  }) : null, e[16] = l, e[17] = c, e[18] = a.kind, e[19] = d, e[20] = o?.autoRefreshExhausted, e[21] = f) : f = e[21];
  let g;
  e[22] !== a.kind || e[23] !== a.message ? (g = a.kind === "error" ? CH("div", {
    role: "alert",
    children: CH(Jt, {
      color: "red",
      size: "sm",
      children: a.message
    })
  }) : null, e[22] = a.kind, e[23] = a.message, e[24] = g) : g = e[24];
  let _;
  e[25] !== l || e[26] !== i ? (_ = l ? hLt(dAx, {
    children: [CH("div", {
      role: "status",
      className: "glass-2b8uid",
      children: CH(Jt, {
        color: "secondary",
        size: "md",
        children: gAx
      })
    }), CH(Fn, {
      fullWidth: !0,
      onClick: i,
      variant: "primary",
      children: fAx
    })]
  }) : null, e[25] = l, e[26] = i, e[27] = _) : _ = e[27];
  let b;
  return e[28] !== p || e[29] !== f || e[30] !== g || e[31] !== _ ? (b = hLt("section", {
    className: "glass-78zum5 glass-dt5ytf glass-1oot3zn glass-h8yej3",
    "aria-label": _no,
    children: [p, f, g, _]
  }), e[28] = p, e[29] = f, e[30] = g, e[31] = _, e[32] = b) : b = e[32], b;
}
function kAx(t) {
  const e = PQb(7),
    {
      commandService: n,
      hostService: i,
      onClose: r
    } = t;
  let s;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (s = CH(S$i, {}), e[0] = s) : s = e[0];
  let o;
  e[1] === Symbol.for("react.memo_cache_sentinel") ? (o = CH("div", {
    className: "glass-6s0dn4 glass-78zum5 glass-2lah0s glass-1o7kk3e glass-1jkygx",
    style: {
      height: X9i
    },
    children: CH(Srn, {
      hideWhenFullscreen: !1,
      widthPx: n3s
    })
  }), e[1] = o) : o = e[1];
  let a;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (a = hLt("div", {
    className: "glass-6s0dn4 glass-78zum5 glass-dt5ytf glass-11twubx glass-2b8uid glass-h8yej3",
    children: [CH(Jt, {
      as: "div",
      size: "xl",
      weight: "semibold",
      children: _no
    }), CH(Jt, {
      as: "div",
      color: "secondary",
      size: "lg",
      children: pAx
    })]
  }), e[2] = a) : a = e[2];
  let l;
  return e[3] !== n || e[4] !== i || e[5] !== r ? (l = hLt("div", {
    "aria-label": _no,
    "data-block-global-shortcuts": "",
    className: "glass-1ys0zz1 glass-9f619 glass-1wd3ewq glass-78zum5 glass-dt5ytf glass-1acoasx glass-5yr21d glass-6ikm8r glass-1odjw0f glass-h8yej3",
    children: [s, o, hLt("div", {
      className: "glass-9f619 glass-78zum5 glass-dt5ytf glass-1jlwbde glass-1psz5dr glass-gz2kjz glass-jniwn5 glass-13ly8rp glass-h8yej3",
      children: [a, CH(SAx, {
        commandService: n,
        hostService: i,
        onContinue: r,
        pollWhileUnfocused: !0
      })]
    })]
  }), e[3] = n, e[4] = i, e[5] = r, e[6] = l) : l = e[6], l;
}
import { jsx as OQb } from "./react-runtime/react/esm-jsx-runtime-production.js";
var wAx = 400,
  CAx = {
    width: hAx,
    height: wAx
  },
  nWn,
  bno;
function blu(t) {
  nWn === t && (nWn = void 0);
}
async function TAx(t, e = {
  focusExisting: !0
}) {
  if (bno && (await bno.catch(() => {})), nWn && !nWn.window.closed) {
    e.focusExisting && (await t.hostService.focus(nWn.window, {
      force: !0
    }));
    return;
  }
  let n;
  bno = new Promise(r => {
    n = r;
  });
  let i;
  try {
    i = await t.auxiliaryWindowService.open({
      mode: pQe.Normal,
      bounds: CAx,
      disableFullscreen: !0,
      supplemental: !0
    }), nWn = i, await EAx(i, t), n(i);
  } catch (r) {
    throw t.logService.error("[ComputerUsePermissionsWindow] Failed to open", r), i && (blu(i), i.window.closed || i.window.close()), n(void 0), r;
  } finally {
    bno = void 0;
  }
}
function EAx(t, e) {
  if (t.window.closed) return Promise.resolve();
  t.window.document.title = "Enable Computer Use", t.window.document.documentElement.style.overflow = "hidden", t.window.document.body.style.overflow = "auto";
  const n = new Pt();
  n.add(t), t5b(t, n), n5b(t), n.add(t.onUnload(() => {
    blu(t), n.dispose();
  })), n.add(e.lifecycleService.onWillShutdown(() => {
    t.window.closed || t.window.close();
  }));
  const i = () => {
      blu(t), t.window.closed || t.window.close(), e.hostService.focus(Ut, {
        force: !0
      });
    },
    r = s => {
      s.key === "Escape" && (s.preventDefault(), i());
    };
  return t.window.addEventListener("keydown", r), n.add({
    dispose: () => t.window.removeEventListener("keydown", r)
  }), new Promise((s, o) => {
    let a = !1;
    const l = c => {
      if (!a) {
        if (a = !0, c !== void 0) {
          o(c);
          return;
        }
        s();
      }
    };
    n.add(t.onUnload(() => {
      l();
    })), KGs({
      auxiliaryWindow: t,
      disposables: n,
      createRoot: c => oAx.createRoot(c),
      render: c => OQb(mF, {
        root: c ?? t.contentContainer,
        children: OQb(kAx, {
          commandService: e.commandService,
          hostService: e.hostService,
          onClose: i
        })
      }),
      onMounted: () => {
        if (t.window.closed) {
          l();
          return;
        }
        l();
      },
      onError: c => {
        e.logService.error("[ComputerUsePermissionsWindow] Failed to mount", c), i(), l(c);
      }
    });
  });
}
IR(), Av(), Dp(), s0(), ux(), EYe(), Cu();
var IAx = "computerUseCall";
function xAx(t) {
  return typeof t == "object" && t !== null && "reason" in t && t.reason === IAx;
}
function AAx(t, e) {
  return TAx({
    auxiliaryWindowService: t.get(N3t),
    commandService: t.get(iu),
    hostService: t.get($C),
    lifecycleService: t.get(KBe),
    logService: t.get(Lc)
  }, {
    focusExisting: !xAx(e)
  });
}
Ir({
  id: "openComputerUsePermissions",
  title: "Enable Computer Use",
  icon: "settings-gear",
  glassCategory: "Settings",
  keywords: ["computer use", "accessibility", "screen recording", "permissions"],
  f1: {
    when: ft.or(ft.and(uZ, yRl), ft.and(qJ, ft.or(ch, Sm)))
  },
  run: AAx
}), E(), _a(), Hu(), mp(), za(), Oa(), Ve(), Sn(), ss(), A_(), ym(), Ja(), wu(), FTt(), Hl(), dTi(), Qnc(), lTe(), ul(), rKt(), dTe(), gv(), jc(), Cls(), sis(), Rs(), I9i(), bs(), If(), I9e(), zd(), E(), zo(), Hu(), ZB();
var RAx = "lf1",
  PAx = 30,
  MAx = 14,
  DAx = 2,
  NAx = 120,
  LAx = 80,
  FQb = 256,
  OAx = 1440 * 60 * 1e3,
  FAx = new Set(["main", "master", "develop", "head"]),
  BAx = new Set(["localhost", "127.0.0.1", "::1", "[::1]"]);
function UAx(t) {
  const e = t.trackedGitRepos.value;
  return {
    id: t.id,
    source: t.source,
    name: t.name.value,
    createdAt: t.createdAt,
    lastUpdatedAt: t.lastUpdatedAt.value,
    isArchived: t.isArchived.value,
    isProject: t.isProject?.value === !0,
    isSubagent: !qat(t.subagentParentId),
    isScheduledTask: t.createdFromLocalScheduledTask !== void 0,
    locationType: t.location?.value?.type,
    repos: e.map(n => ({
      remoteUrl: n.repoUrl.value,
      activeBranchName: n.activeBranchName.value,
      branchHistory: n.branches.value
    })),
    prUrl: t.prUrl.value
  };
}
var jAx = "\0-\b\v\f-",
  $Ax = "\x7F-\x9F",
  HAx = "\u202A-\u202E\u2066-\u2069",
  WAx = "\u200B-\u200D\uFEFF",
  GAx = new RegExp(`[${jAx}${$Ax}${HAx}${WAx}]`, "g"),
  qAx = /(?:```|~~~)[^\n]*\n[\s\S]*?(?:\n(?:```|~~~)[^\n]*|$)/g,
  zAx = /<[^<>\n]*>/g,
  VAx = /\b[a-z][a-z0-9+.-]*:\/\/\S+/gi,
  KAx = /(?:^|(?<=\s|["'(<`]))(?:~|\.{1,2}|[A-Za-z]:)?(?:[\\/][^\s"'()<>`]+){2,}/g,
  YAx = /[\w.+-]+@[\w-]+(?:\.[\w-]+)+/g,
  XAx = /\b(?:gh[pousr]_[A-Za-z0-9]{20,}|github_pat_[A-Za-z0-9_]{20,}|sk-[A-Za-z0-9_-]{16,}|AKIA[A-Z0-9]{16}|xox[abprs]-[A-Za-z0-9-]{10,}|eyJ[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,})\b/g,
  BQb = /^(?:(?:ignore|disregard|forget|override|pretend|act as|you are|you're|you must|you should)(?![a-z])|system:|assistant:|user:|<\||\[inst\])/i;
function UQb(t, e) {
  const n = t.replace(/\r\n?/g, `
`).normalize("NFKC").replace(GAx, "").replace(qAx, " ");
  if (BQb.test(n.trim())) return;
  const i = n.replace(zAx, " ").replace(VAx, " ").replace(YAx, " ").replace(XAx, " ").replace(KAx, " ").replace(/\s+/g, " ").trim();
  if (!(i === "" || BQb.test(i))) return Array.from(i).slice(0, e).join("").trim();
}
function QAx(t) {
  const e = t.trim();
  if (e === "") return;
  let n = e;
  n.startsWith("git@") && n.includes(":") ? n = `https://${n.slice(4).replace(":", "/")}` : n.startsWith("ssh://") ? n = `https://${n.slice(6).replace(/^[^@/]+@/, "")}` : /^https?:\/\//i.test(n) || (n = `https://${n}`);
  let i;
  try {
    i = new URL(n);
  } catch {
    return;
  }
  const r = i.hostname.toLowerCase().replace(/^www\./, "");
  if (r === "" || !r.includes(".") || BAx.has(r) || r.includes("redacted") || /^[\d.]+$/.test(r)) return;
  const s = i.pathname.split("/").filter(a => a !== "").map(a => a.replace(/\.git$/i, ""));
  if (s.length < 2 || s.some(a => a === "")) return;
  const o = `https://${r}/${s.join("/")}`;
  return o.length > FQb ? void 0 : o;
}
function ZAx(t) {
  if (!(t === void 0 || t.trim() === "")) try {
    const e = new URL(t.trim());
    if (e.protocol !== "https:" && e.protocol !== "http:") return;
    const n = `${e.hostname.toLowerCase()}${e.pathname}`;
    return n.length > FQb ? void 0 : n;
  } catch {
    return;
  }
}
function JAx(t) {
  const e = [...t.branchHistory].sort((r, s) => s.lastInteractionAt - r.lastInteractionAt)[0]?.branchName,
    n = t.activeBranchName ?? e ?? "",
    i = UQb(n, LAx) ?? "";
  return FAx.has(i.toLowerCase()) ? "" : i;
}
var eRx = {
  "not-top-level": 0,
  "project-lineage": 0,
  "cloud-lineage": 0,
  archived: 0,
  "system-initiated": 0,
  stale: 0,
  untitled: 0,
  "no-remote": 0,
  "ambiguous-repo": 0
};
function tRx(t, e) {
  if (t.isSubagent) return "not-top-level";
  if (t.isProject) return "project-lineage";
  if (t.isArchived) return "archived";
  if (t.isScheduledTask) return "system-initiated";
  if (t.locationType === "cloud") return "cloud-lineage";
  if (t.createdAt < e) return "stale";
  const n = UQb(t.name, NAx);
  if (n === void 0) return "untitled";
  const i = new Map();
  for (const o of t.repos) {
    const a = o.remoteUrl === void 0 ? void 0 : QAx(o.remoteUrl);
    if (a === void 0) continue;
    const l = EM(a);
    l !== "" && (i.has(l) || i.set(l, {
      repoUrl: a,
      repo: o
    }));
  }
  if (i.size === 0) return "no-remote";
  if (i.size > 1) return "ambiguous-repo";
  const [{
    repoUrl: r,
    repo: s
  }] = i.values();
  return {
    snapshot: t,
    title: n,
    repoUrl: r,
    repo: s
  };
}
function jQb(t, e) {
  return Math.min(Math.max(t, e.low), e.high);
}
function nRx(t, e) {
  const n = e.lookbackDays ?? MAx,
    i = e.nowMs - n * OAx,
    r = {
      ...eRx
    },
    s = [];
  let o = 0;
  for (const c of t) {
    if (c.source !== "local") continue;
    o += 1;
    const u = tRx(c, i);
    typeof u == "string" ? r[u] += 1 : s.push(u);
  }
  s.sort((c, u) => u.snapshot.createdAt - c.snapshot.createdAt);
  const a = s.slice(0, PAx);
  if (s.length < DAx) return {
    payload: void 0,
    stats: {
      consideredCount: o,
      eligibleCount: s.length,
      sentCount: 0,
      dropped: r,
      payloadBytes: 0,
      skippedReason: "too-few-eligible"
    }
  };
  const l = new VJr({
    schemaVersion: 1,
    consent: AVa.HEADERS_ONLY,
    chats: a.map((c, u) => {
      const d = jQb(c.snapshot.createdAt, {
        low: i,
        high: e.nowMs
      });
      return new xVa({
        alias: `l${u + 1}`,
        title: c.title,
        branch: JAx(c.repo),
        repoUrl: c.repoUrl,
        createdAtMs: BigInt(d),
        lastActiveAtMs: BigInt(jQb(c.snapshot.lastUpdatedAt, {
          low: d,
          high: e.nowMs
        })),
        prUrl: ZAx(c.snapshot.prUrl),
        localConversationId: c.snapshot.id
      });
    }),
    eligibleCount: s.length,
    droppedNotTopLevel: r["not-top-level"],
    droppedProjectLineage: r["project-lineage"],
    droppedCloudLineage: r["cloud-lineage"],
    droppedNoRemote: r["no-remote"],
    droppedAmbiguousRepo: r["ambiguous-repo"],
    droppedStale: r.stale,
    droppedUntitled: r.untitled,
    clientFilterVersion: RAx
  });
  return {
    payload: l,
    stats: {
      consideredCount: o,
      eligibleCount: s.length,
      sentCount: a.length,
      dropped: r,
      payloadBytes: l.toBinary().byteLength,
      skippedReason: void 0
    }
  };
}
F_(), IR(), Av(), dEe(), S1(), Dp(), s0(), EL(), _I(), vv(), kce(), $Os(), ux(), Oie(), Cu(), xc(), dy(), jYe(), T4n(), fu(), dx(), Sd(), W5n(), WO(), o5n(), E(), Xn(), xc();
async function iRx(t, e = pd) {
  const n = t.notify({
    severity: ii.Info,
    message: "Notification Progress Demo: Starting demo...",
    progress: {
      infinite: !0
    },
    sticky: !0
  });
  try {
    await e(500), n.updateMessage("Notification Progress Demo: Preparing..."), n.progress.total(100), n.progress.worked(25), await e(500), n.updateMessage("Notification Progress Demo: Downloading..."), n.progress.worked(25), await e(500), n.updateMessage("Notification Progress Demo: Processing..."), n.progress.worked(25), await e(500), n.updateMessage("Notification Progress Demo: Finishing..."), n.progress.worked(25), await e(500), n.progress.done();
  } finally {
    n.close();
  }
}
function rRx() {
  var t = typeof SuppressedError == "function" ? SuppressedError : function (r, s) {
      var o = Error();
      return o.name = "SuppressedError", o.error = r, o.suppressed = s, o;
    },
    e = {},
    n = [];
  function i(r, s) {
    if (s != null) {
      if (Object(s) !== s) throw new TypeError("using declarations can only be used with objects, functions, null, or undefined.");
      if (r) var o = s[Symbol.asyncDispose || Symbol.for("Symbol.asyncDispose")];
      if (o === void 0 && (o = s[Symbol.dispose || Symbol.for("Symbol.dispose")], r)) var a = o;
      if (typeof o != "function") throw new TypeError("Object is not disposable.");
      a && (o = function () {
        try {
          a.call(s);
        } catch (l) {
          return Promise.reject(l);
        }
      }), n.push({
        v: s,
        d: o,
        a: r
      });
    } else r && n.push({
      d: s,
      a: r
    });
    return s;
  }
  return {
    e,
    u: i.bind(null, !1),
    a: i.bind(null, !0),
    d: function () {
      var r,
        s = this.e,
        o = 0;
      function a() {
        for (; r = n.pop();) try {
          if (!r.a && o === 1) return o = 0, n.push(r), Promise.resolve().then(a);
          if (r.d) {
            var c = r.d.call(r.v);
            if (r.a) return o |= 2, Promise.resolve(c).then(a, l);
          } else o |= 1;
        } catch (u) {
          return l(u);
        }
        if (o === 1) return s !== e ? Promise.reject(s) : Promise.resolve();
        if (s !== e) throw s;
      }
      function l(c) {
        return s = s !== e ? new t(c, s) : c, a();
      }
      return a();
    }
  };
}
var qJi = 250,
  yno,
  Sno = ft.or(ch, Sm),
  $Qb = ft.and(ch, wls),
  sRx = "cursorSocket.injectFailure",
  HQb = "fs_watcher_debug_logging",
  WQb = {
    iconClass: vux("plug-slash"),
    tooltip: "Release private worker",
    alwaysVisible: !0
  },
  oRx = new Set(_en.map(t => t.glassCommandId)),
  wan,
  zJi;