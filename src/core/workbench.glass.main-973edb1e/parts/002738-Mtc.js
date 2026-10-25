function Mtc(t, e, n, i) {
  const {
    layoutService: r,
    tabPersistenceService: s,
    commandBridgeService: o,
    workspacesService: a,
    cursorAuthenticationService: l,
    commandService: c
  } = t;
  switch (e.kind) {
    case "noop":
    case "unavailable-store-file":
      return;
    case "plan":
      s.openPlanTab({
        ...e.planRedirect,
        ownerAgentId: n
      });
      return;
    case "terminal":
      return !s.activateTerminalResource({
        terminalId: e.terminalId
      }) && e.transcriptUri !== void 0 ? Mtc(t, {
        kind: "file",
        uri: e.transcriptUri
      }, n, i) : void 0;
    case "canvas":
      s.createCanvasTab({
        canvasPath: e.canvasPath,
        ...(e.scopeToActiveAgent ? {
          ownerAgentId: n,
          sourceAgentId: n,
          sourceResource: e.sourceResource.toString()
        } : {}),
        ...(i?.splitRightInFullscreen === !0 ? {
          splitRightInFullscreen: !0
        } : {})
      });
      return;
    case "directory":
      if (!e.insideWorkspace) {
        Hxs(e.uri) && c.executeCommand(pJt, e.uri);
        return;
      }
      r.getSnapshot().editorPanelDisallowed || (r.setEditorPanelVisibilityForAgent(n, !0), s.activateApp("file", {
        agentId: n
      })), o.emit({
        type: "revealFolderInFileTreeRequested",
        payload: {
          uriString: e.uri.toString(),
          ownerAgentId: n
        }
      });
      return;
    case "file":
      {
        if (r.getSnapshot().editorPanelDisallowed) {
          o.emit({
            type: "openExternalFileInEmptyWorkspaceRequested",
            payload: {
              workspaceIdentifier: eI,
              uri: e.uri.toString(),
              selection: e.selection
            }
          });
          return;
        }
        const u = H4i(e.uri, n);
        if (u !== void 0) {
          const d = Rtc(t.agentRepositoryService, u);
          return iAv({
            tabPersistenceService: s,
            bcId: u,
            label: d,
            ownerAgentId: n,
            uri: e.uri,
            selection: e.selection
          }) ? void 0 : Ptc(e.uri, d);
        }
        if (s.activateFileTab({
          uriString: e.uri.toString(),
          selection: e.selection,
          editorType: e.editorType,
          ownerAgentId: n,
          ...(e.targetIndex !== void 0 ? {
            targetIndex: e.targetIndex
          } : {}),
          ...(i?.preserveFileTreeSidebar ? {
            preserveFileTreeSidebar: !0
          } : {})
        }), U3w(e.uri) && l.userPrivacyModeRawEnum() !== uu.NO_STORAGE) try {
          a.addRecentlyOpened([{
            fileUri: e.uri
          }]).catch(() => {});
        } catch {}
        return;
      }
    default:
      throw new Error("Unexpected Glass open route kind");
  }
}
async function XPs(t, e, n, i, r) {
  const s = i ?? uh,
    {
      tabPersistenceService: o
    } = t,
    a = o.beginEditorPanelOpen(s),
    l = zPs(n, e, {
      ownerAgentId: n.pathOwnerAgentId ?? i
    }),
    c = r === void 0 ? await l : await BAv(r, jAv(t, n, i), l, UAv(o, s, a));
  if (FAv(t, n, c, s, a)) return {
    kind: "superseded"
  };
  if (c.kind === "noop") return {
    kind: "not-found"
  };
  if (c.kind === "unavailable-store-file") return {
    kind: "unavailable-store-file",
    path: c.path
  };
  $4i(t.layoutService, s), n.openEditorPanelFullscreen === !0 && c.kind === "file" && !t.layoutService.getSnapshot().editorPanelDisallowed && t.layoutService.setEditorPanelFullscreen(!0, {
    entrypoint: "service"
  });
  const u = Mtc(t, c, s, {
    ...(n.splitRightInFullscreen === !0 ? {
      splitRightInFullscreen: !0
    } : {}),
    ...(n.preserveFileTreeSidebar ? {
      preserveFileTreeSidebar: !0
    } : {})
  }) ?? (await OAv(t, c, s, a));
  return u ? {
    kind: "agent-file-unplaced",
    ...u
  } : {
    kind: "opened"
  };
}
function j3w(t, e) {
  if (t !== void 0) try {
    S3w({
      prRepositoryService: t,
      prUrl: e
    });
  } catch {}
}
function $3w(t, e, n, i) {
  const {
      agentRepositoryService: r,
      prLifecycleStore: s
    } = t,
    o = {
      branchName: "",
      mergeConflictTarget: {
        kind: "focused"
      },
      ownerAgentId: e,
      prUrl: i,
      repoPath: ""
    };
  try {
    const u = g => s.getLifecycle(g),
      d = [],
      h = n === e ? [e] : [e, n];
    for (const g of h) {
      var a = [];
      try {
        const _ = $Av(a, r.getAgent(g));
        if (!_) continue;
        d.push(...ytc(_.pullRequestStates.value, 0, e, u, {
          sourceAgentId: g
        }));
      } catch (_) {
        var l = _,
          c = !0;
      } finally {
        HAv(a, l, c);
      }
    }
    const p = r.getManagerPrs(e);
    p.kind === "ok" && d.push(...pAv(p.rows, e, u));
    const f = F4i(d).find(g => zRt(g.prUrl, i));
    return f ? {
      ...d6n(f, e),
      prUrl: i
    } : o;
  } catch {
    return o;
  }
}
async function Dtc(t, e) {
  const n = HO(oa),
    i = L9e(t.ownerAgentId, S => n.getAgentHeader(S), {
      activeAgentId: HO(Jp).getActiveAgentId()
    }),
    r = B3w(e),
    s = g3w(e),
    {
      cursorAuthenticationService: o,
      layoutService: a,
      tabPersistenceService: l
    } = r,
    c = dg(e, Vu),
    u = HO(Fv),
    d = t.uri;
  if (d.scheme === Mt.command) return {
    handled: !1
  };
  if (t.forceExternal) return {
    handled: !1
  };
  if (d.scheme === Mt.http || d.scheme === Mt.https) {
    const S = vCe(d.toString());
    if (S !== void 0 && !t.forceExternal) {
      const w = HO($1),
        {
          decision: T
        } = RAv({
          agentRepositoryService: n,
          cloudEnvironmentTemplateService: w
        }, {
          ownerAgentId: i,
          prHref: d.toString(),
          forceExternal: !1
        });
      if (PAv(w, T, d.toString()), T.intercept) {
        const I = dg(e, Ql),
          A = HO(fb),
          P = HO(Pr),
          M = dg(e, eb);
        j3w(YRl(mce), S);
        const N = $3w({
            agentRepositoryService: n,
            prLifecycleStore: HO(xle)
          }, i, t.ownerAgentId, S),
          O = await K8l(I, !0);
        if (O.surface === WCt.EXTERNAL_BROWSER) return await f6i({
          prUrl: S,
          aiService: I,
          adminSettingsService: A,
          experimentService: P,
          cloudEnvironmentTemplateService: w,
          openerService: M,
          userPrPreferencesSnapshot: O
        }), {
          handled: !0,
          text: `Opened pull request in external browser: ${S}`
        };
        $4i(a, i), l.getDismissedPullRequestTabUrls().some(z => zRt(z, S)) && j4i(P) && l.manager.runAsUserOpen(() => l.restorePullRequestTab(S));
        const j = ZXt(S, i),
          $ = l.manager.getTab({
            groupId: Ds,
            tabId: j
          }),
          H = $?.kind === Ot.Pr ? $ : O4i(l.manager.getAllTabs(), {
            prUrl: S,
            ownerAgentId: i
          }),
          W = N3w(S);
        if (H?.kind !== Ot.Pr) l.openPullRequestTab({
          tabId: j,
          props: N,
          label: W,
          preview: !0
        });else {
          const z = l.manager.findGroupIdForTab(H.id) ?? Ds,
            {
              branchName: K,
              mergeConflictTarget: G,
              repoPath: Y,
              ...Q
            } = N,
            X = _x0(H.props.mergeConflictTarget),
            ee = (G === void 0 || G.kind === "focused") && X?.kind === "agent" ? X : G ?? {
              kind: "focused"
            };
          l.manager.replace({
            groupId: z,
            tabId: H.id,
            kind: Ot.Pr,
            props: {
              ...H.props,
              ...Q,
              mergeConflictTarget: ee,
              ...(K ? {
                branchName: K
              } : {}),
              ...(Y ? {
                repoPath: Y
              } : {})
            }
          }), l.manager.setLabel({
            groupId: z,
            tabId: H.id,
            label: W
          }), l.manager.setActive({
            groupId: z,
            tabId: H.id,
            force: !0
          });
        }
        return {
          handled: !0,
          text: `Opened pull request in Glass PR tab: ${S}`
        };
      }
    }
    const k = Kxn(d) && !eof(d, u.getBackendUrl()) && Lh(c, "autoOpenLocalhostUrls");
    if (!t.forceExternal && (k || Lh(c, "glassOpenWebLinksInBrowser"))) {
      const w = t.rawUrl ?? d.toString(!0);
      if ($4i(a, i), t.reuseExistingUrlTab === !0 && l.focusBrowserTabForUrl({
        url: w,
        ownerAgentId: i
      }) !== void 0) return {
        handled: !0,
        text: `Focused web link in Glass browser: ${w}`
      };
      const T = t.fromUserGesture === !1;
      return l.createBrowserTab({
        url: OEi(w),
        focusOmnibar: !1,
        ownerAgentId: i,
        transient: wtc(o),
        openTrigger: "automatic",
        inactive: T,
        preserveFocus: T
      }), {
        handled: !0,
        text: `Opened web link in Glass browser: ${w}`
      };
    }
    return {
      handled: !1
    };
  }
  if (d.scheme === Mt.outputChannel) {
    $4i(a, i);
    const S = d.path.startsWith("/") ? d.path.slice(1) : d.path;
    return S ? (l.showOutputTab(S), {
      handled: !0,
      text: `Opened output channel: ${S}`
    }) : {
      handled: !1
    };
  }
  if (!WAv.has(d.scheme)) return {
    handled: !1
  };
  const {
      uri: h,
      selection: p
    } = O3w(d),
    f = {
      uri: h,
      selection: p
    },
    g = l.beginEditorPanelOpen(i),
    _ = zPs(f, s, {
      ownerAgentId: i
    }),
    b = t.fromUserGesture === !1 ? await _ : await BAv(dg(e, el), jAv(r, f, i), _, UAv(l, i, g));
  if (FAv(r, f, b, i, g)) return {
    handled: !0,
    text: "Did not open resource: a newer open replaced it"
  };
  if (b.kind === "noop") return {
    handled: !0,
    text: "Did not open resource"
  };
  if (b.kind === "unavailable-store-file") return t.fromUserGesture !== !1 && rGg(dg(e, el), b.path, () => Dtc(t, e)), {
    handled: !0,
    text: `Did not open resource. ${iGg(b.path)}`
  };
  $4i(a, i);
  const y = Mtc(r, b, i) ?? (await OAv(r, b, i, g));
  if (y) {
    const S = cXl(y);
    return t.fromUserGesture !== !1 && dg(e, el).info(S), {
      handled: !0,
      text: `Did not open resource. ${S}`
    };
  }
  switch (b.kind) {
    case "plan":
      return {
        handled: !0,
        text: `Opened plan: ${b.planRedirect.title}`
      };
    case "terminal":
      return {
        handled: !0,
        text: `Focused terminal ${b.terminalId}`
      };
    case "canvas":
      return {
        handled: !0,
        text: `Opened canvas: ${b.canvasPath}`
      };
    case "file":
      return {
        handled: !0,
        text: `Opened ${b.uri.toString(!0)}`
      };
    case "directory":
      return {
        handled: !0,
        text: b.insideWorkspace ? `Revealed folder in Files: ${b.uri.toString(!0)}` : `Revealed folder in the OS file manager: ${b.uri.toString(!0)}`
      };
    default:
      return b;
  }
}
async function H3w(t, e) {
  const n = t.uriString.trim();
  if (!n) return "Error: uri is required";
  let i;
  try {
    i = st.parse(n);
  } catch {
    return `Error: could not parse uri: ${n}`;
  }
  if (i.scheme === Mt.command) return "Error: command URIs are not supported for open_resource";
  const r = dg(e, eb),
    s = await Dtc({
      uri: i,
      rawUrl: n,
      ownerAgentId: t.ownerAgentId,
      fromUserGesture: !1
    }, e);
  return s.handled ? s.text : GAv.has(i.scheme) ? (await r.open(i, {
    fromUserGesture: !1,
    allowContributedOpeners: !0,
    ownerAgentId: t.ownerAgentId
  }), `Opened ${i.scheme} via workbench opener`) : `Error: unsupported URI scheme for open_resource: ${i.scheme}`;
}
var Ntc,
  Ltc,
  $Av,
  HAv,
  Otc,
  WAv,
  GAv,
  qAv,
  W4i = L({
    "glass-open-resource.js"() {
      "use strict";

      E(), JG(), Mu(), aI(), qn(), Ns(), Xn(), Yi(), Sn(), wu(), PO(), Sd(), xS(), ul(), vb(), Ime(), Ome(), dTe(), GPs(), gv(), zo(), tKt(), uXl(), jc(), s_(), Jy(), Act(), Rs(), bs(), ptc(), tK(), VPs(), Dp(), Dw(), mJt(), Oie(), xc(), dy(), Bb(), k3w(), fu(), rx(), l_(), Ctc(), DX(), xtc(), JJt(), h6n(), WO(), VPs(), Ntc = (t, e) => (e = Symbol[t]) ? e : Symbol.for("Symbol." + t), Ltc = t => {
        throw TypeError(t);
      }, $Av = (t, e, n) => {
        if (e != null) {
          typeof e != "object" && typeof e != "function" && Ltc("Object expected");
          var i, r;
          n && (i = e[Ntc("asyncDispose")]), i === void 0 && (i = e[Ntc("dispose")], n && (r = i)), typeof i != "function" && Ltc("Object not disposable"), r && (i = function () {
            try {
              r.call(this);
            } catch (s) {
              return Promise.reject(s);
            }
          }), t.push([n, i, e]);
        } else n && t.push([n]);
        return e;
      }, HAv = (t, e, n) => {
        var i = typeof SuppressedError == "function" ? SuppressedError : function (o, a, l, c) {
            return c = Error(l), c.name = "SuppressedError", c.error = o, c.suppressed = a, c;
          },
          r = o => e = n ? new i(o, e, "An error was suppressed during disposal") : (n = !0, o),
          s = o => {
            for (; o = t.pop();) try {
              var a = o[1] && o[1].call(o[2]);
              if (o[0]) return Promise.resolve(a).then(s, l => (r(l), s()));
            } catch (l) {
              r(l);
            }
            if (n) throw e;
          };
        return s();
      }, Otc = new Set([Mt.file, Mt.untitled, Mt.vscodeFileResource, Mt.vscodeRemote, Mt.vscodeRemoteResource, Mt.cursorWorker]), WAv = new Set([...Otc, Mt.vscodeTerminal]), GAv = new Set([Mt.http, Mt.https]), qAv = 3e3;
    }
  }),
  Lc,
  QPs,
  Ftc,
  ZPs,
  Cu = L({
    "glass-log-service.js"() {
      "use strict";

      E(), Un(), kt(), Xi(), Xi(), Lc = Qn("glassLogService"), QPs = class {
        constructor(t) {
          this._logService = t;
        }
        get vscodeService() {
          return this._logService;
        }
        trace(t, ...e) {
          this._logService.trace(t, ...e);
        }
        debug(t, ...e) {
          this._logService.debug(t, ...e);
        }
        info(t, ...e) {
          this._logService.info(t, ...e);
        }
        warn(t, ...e) {
          this._logService.warn(t, ...e);
        }
        error(t, ...e) {
          this._logService.error(t, ...e);
        }
      }, QPs = Ae([F(0, Ni)], QPs), Ftc = Qn("glassLoggerService"), ZPs = class {
        constructor(t) {
          this._loggerService = t;
        }
        get vscodeService() {
          return this._loggerService;
        }
        createLogger(t, e) {
          return typeof t == "string" ? this._loggerService.createLogger(t, e) : this._loggerService.createLogger(t, e);
        }
        getLogger(t) {
          return this._loggerService.getLogger(t);
        }
      }, ZPs = Ae([F(0, gA)], ZPs), Cn(Lc, QPs, 1), Cn(Ftc, ZPs, 1);
    }
  }),
  zX,
  JPs,
  ree = L({
    "glass-alert-dialog-service.js"() {
      "use strict";

      E(), qn(), Ve(), Un(), kt(), Cu(), zX = gl("glassAlertDialogService"), JPs = class {
        constructor(t) {
          this._logService = t, this._delegates = new Map();
        }
        registerWindowDelegate(t, e) {
          return this._delegates.set(t, e), On(() => {
            this._delegates.get(t) === e && this._delegates.delete(t);
          });
        }
        getDelegate() {
          return this._delegates.get(al().vscodeWindowId);
        }
        canShowDialog() {
          return this.getDelegate() !== void 0;
        }
        alert(t) {
          const e = this.getDelegate();
          if (!e) {
            this._logService.error("[GlassAlertDialogService] alert() called but no AlertDialogProvider is bound for this window");
            return;
          }
          e.alert(t);
        }
        dismissAll() {
          this.getDelegate()?.dismissAll();
        }
        async confirm(t) {
          if (!this.canShowDialog()) {
            const n = "Unable to show Glass confirmation dialog because no AlertDialogProvider is bound for this window.";
            throw this._logService.error(`[GlassAlertDialogService] ${n}`), new Error(n);
          }
          const e = {
            label: t.primaryLabel ?? "OK",
            result: !0
          };
          return await this.prompt({
            title: t.title,
            description: t.description,
            ...(t.destructive ? {
              destructiveAction: e
            } : {
              suggestedAction: e
            }),
            regretAction: {
              label: t.regretLabel ?? "Cancel",
              result: !1
            },
            onDismissResult: !1
          });
        }
        prompt(t) {
          return new Promise(e => {
            let n = !1;
            const i = o => {
                n || (n = !0, e(o));
              },
              r = this.getDelegate();
            if (!r) {
              this._logService.error("[GlassAlertDialogService] prompt() called but no AlertDialogProvider is bound for this window; resolving dismiss result"), i(t.onDismissResult);
              return;
            }
            const s = o => o && {
              label: o.label,
              action: ({
                dismiss: a
              }) => {
                i(o.result), a();
              }
            };
            r.alert({
              title: t.title,
              description: t.description,
              suggestedAction: s(t.suggestedAction),
              normalAction: s(t.normalAction),
              destructiveAction: s(t.destructiveAction),
              regretAction: s(t.regretAction),
              onDismissed: () => i(t.onDismissResult)
            });
          });
        }
      }, JPs = Ae([F(0, Lc)], JPs), Cn(zX, JPs, 1, 1);
    }
  });
function zAv(t) {
  return t(eMs) && t(tMs);
}
function VAv(t) {
  return t === void 0 || t.has(eMs) || t.has(tMs);
}
function KAv(t) {
  return t.isAuthenticated && t.privacyMode !== uu.NO_STORAGE;
}
var eMs,
  tMs,
  YAv,
  ten,
  p6n = L({
    "localSubscriptions.js"() {
      "use strict";

      E(), aI(), kt(), eMs = "local_agent_event_subscriptions", tMs = "agent_store_sync_client", YAv = "local_subscription_mint_cache_config", ten = gl("localSubscriptionMailboxService");
    }
  });
import XAv, { useMemo as nMs, useRef as Btc, useEffect as iMs, useState as W3w, useContext as G3w } from "./react-runtime/react/esm-index-production.js";
function rMs(t, e, n) {
  const i = t.slice();
  return i.splice(n < 0 ? i.length + n : n, 0, i.splice(e, 1)[0]), i;
}
function q3w(t, e) {
  return t.reduce((n, i, r) => {
    const s = e.get(i);
    return s && (n[r] = s), n;
  }, Array(t.length));
}
function sMs(t) {
  return t !== null && t >= 0;
}
function z3w(t, e) {
  if (t === e) return !0;
  if (t.length !== e.length) return !1;
  for (let n = 0; n < t.length; n++) if (t[n] !== e[n]) return !1;
  return !0;
}
function V3w(t) {
  return typeof t == "boolean" ? {
    draggable: t,
    droppable: t
  } : t;
}
function K3w(t, e, n) {
  const i = t[e],
    r = t[e - 1],
    s = t[e + 1];
  return !i || !r && !s ? 0 : n < e ? r ? i.left - (r.left + r.width) : s.left - (i.left + i.width) : s ? s.left - (i.left + i.width) : i.left - (r.left + r.width);
}
function Y3w(t, e, n) {
  const i = t[e],
    r = t[e - 1],
    s = t[e + 1];
  return i ? n < e ? r ? i.top - (r.top + r.height) : s ? s.top - (i.top + i.height) : 0 : s ? s.top - (i.top + i.height) : r ? i.top - (r.top + r.height) : 0 : 0;
}
function oMs(t) {
  let {
    children: e,
    id: n,
    items: i,
    strategy: r = Utc,
    disabled: s = !1
  } = t;
  const {
      active: o,
      dragOverlay: a,
      droppableRects: l,
      over: c,
      measureDroppableContainers: u
    } = eqg(),
    d = $Oi(jtc, n),
    h = a.rect !== null,
    p = nMs(() => i.map(T => typeof T == "object" && "id" in T ? T.id : T), [i]),
    f = o != null,
    g = o ? p.indexOf(o.id) : -1,
    _ = c ? p.indexOf(c.id) : -1,
    b = Btc(p),
    y = !z3w(p, b.current),
    S = _ !== -1 && g === -1 || y,
    k = V3w(s);
  mDe(() => {
    y && f && u(p);
  }, [y, p, f, u]), iMs(() => {
    b.current = p;
  }, [p]);
  const w = nMs(() => ({
    activeIndex: g,
    containerId: d,
    disabled: k,
    disableTransforms: S,
    items: p,
    overIndex: _,
    useDragOverlay: h,
    sortedRects: q3w(p, l),
    strategy: r
  }), [g, d, k.draggable, k.droppable, S, p, _, l, h, r]);
  return XAv.createElement($tc.Provider, {
    value: w
  }, e);
}
function X3w(t) {
  let {
    disabled: e,
    index: n,
    node: i,
    rect: r
  } = t;
  const [s, o] = W3w(null),
    a = Btc(n);
  return mDe(() => {
    if (!e && n !== a.current && i.current) {
      const l = r.current;
      if (l) {
        const c = nLn(i.current, {
            ignoreTransform: !0
          }),
          u = {
            x: l.left - c.left,
            y: l.top - c.top,
            scaleX: l.width / c.width,
            scaleY: l.height / c.height
          };
        (u.x || u.y) && o(u);
      }
    }
    n !== a.current && (a.current = n);
  }, [e, n, i, r]), iMs(() => {
    s && o(null);
  }, [s]), s;
}
function aMs(t) {
  let {
    animateLayoutChanges: e = eRv,
    attributes: n,
    disabled: i,
    data: r,
    getNewIndex: s = JAv,
    id: o,
    strategy: a,
    resizeObserverConfig: l,
    transition: c = tRv
  } = t;
  const {
      items: u,
      containerId: d,
      activeIndex: h,
      disabled: p,
      disableTransforms: f,
      sortedRects: g,
      overIndex: _,
      useDragOverlay: b,
      strategy: y
    } = G3w($tc),
    S = Q3w(i, p),
    k = u.indexOf(o),
    w = nMs(() => ({
      sortable: {
        containerId: d,
        index: k,
        items: u
      },
      ...r
    }), [d, r, k, u]),
    T = nMs(() => u.slice(u.indexOf(o)), [u, o]),
    {
      rect: I,
      node: A,
      isOver: P,
      setNodeRef: M
    } = EZt({
      id: o,
      data: w,
      disabled: S.droppable,
      resizeObserverConfig: {
        updateMeasurementsFor: T,
        ...l
      }
    }),
    {
      active: N,
      activatorEvent: O,
      activeNodeRect: U,
      attributes: j,
      setNodeRef: $,
      listeners: H,
      isDragging: W,
      over: z,
      setActivatorNodeRef: K,
      transform: G
    } = zOi({
      id: o,
      data: w,
      attributes: {
        ...iRv,
        ...n
      },
      disabled: S.draggable
    }),
    Y = SW0(M, $),
    Q = !!N,
    X = Q && !f && sMs(h) && sMs(_),
    ee = !b && W,
    te = ee && X ? G : null,
    re = X ? te ?? (a ?? y)({
      rects: g,
      activeNodeRect: U,
      activeIndex: h,
      overIndex: _,
      index: k
    }) : null,
    se = sMs(h) && sMs(_) ? s({
      id: o,
      items: u,
      activeIndex: h,
      overIndex: _
    }) : k,
    oe = N?.id,
    le = Btc({
      activeId: oe,
      items: u,
      newIndex: se,
      containerId: d
    }),
    ce = u !== le.current.items,
    ae = e({
      active: N,
      containerId: d,
      isDragging: W,
      isSorting: Q,
      id: o,
      index: k,
      items: u,
      newIndex: le.current.newIndex,
      previousItems: le.current.items,
      previousContainerId: le.current.containerId,
      transition: c,
      wasDragging: le.current.activeId != null
    }),
    de = X3w({
      disabled: !ae,
      index: k,
      node: A,
      rect: I
    });
  return iMs(() => {
    Q && le.current.newIndex !== se && (le.current.newIndex = se), d !== le.current.containerId && (le.current.containerId = d), u !== le.current.items && (le.current.items = u);
  }, [Q, se, d, u]), iMs(() => {
    if (oe === le.current.activeId) return;
    if (oe != null && le.current.activeId == null) {
      le.current.activeId = oe;
      return;
    }
    const pe = setTimeout(() => {
      le.current.activeId = oe;
    }, 50);
    return () => clearTimeout(pe);
  }, [oe]), {
    active: N,
    activeIndex: h,
    attributes: j,
    data: w,
    rect: I,
    index: k,
    newIndex: se,
    items: u,
    isOver: P,
    isSorting: Q,
    isDragging: W,
    listeners: H,
    node: A,
    overIndex: _,
    over: z,
    setNodeRef: Y,
    setActivatorNodeRef: K,
    setDroppableNodeRef: M,
    setDraggableNodeRef: $,
    transform: de ?? re,
    transition: ue()
  };
  function ue() {
    if (de || ce && le.current.newIndex === k) return nRv;
    if (!(ee && !ITs(O) || !c) && (Q || ae)) return gut.Transition.toString({
      ...c,
      property: Htc
    });
  }
}
function Q3w(t, e) {
  var n, i;
  return typeof t == "boolean" ? {
    draggable: t,
    droppable: !1
  } : {
    draggable: (n = t?.draggable) != null ? n : e.draggable,
    droppable: (i = t?.droppable) != null ? i : e.droppable
  };
}
function Z3w(t) {
  if (!t) return !1;
  const e = t.data.current;
  return !!(e && "sortable" in e && typeof e.sortable == "object" && "containerId" in e.sortable && "items" in e.sortable && "index" in e.sortable);
}
var G4i,
  QAv,
  Utc,
  q4i,
  ZAv,
  jtc,
  $tc,
  JAv,
  eRv,
  tRv,
  Htc,
  nRv,
  iRv,
  J3w,
  nen = L({
    "sortable.esm.js"() {
      E(), nee(), GOi(), G4i = {
        scaleX: 1,
        scaleY: 1
      }, QAv = t => {
        var e;
        let {
          rects: n,
          activeNodeRect: i,
          activeIndex: r,
          overIndex: s,
          index: o
        } = t;
        const a = (e = n[r]) != null ? e : i;
        if (!a) return null;
        const l = K3w(n, o, r);
        if (o === r) {
          const c = n[s];
          return c ? {
            x: r < s ? c.left + c.width - (a.left + a.width) : c.left - a.left,
            y: 0,
            ...G4i
          } : null;
        }
        return o > r && o <= s ? {
          x: -a.width - l,
          y: 0,
          ...G4i
        } : o < r && o >= s ? {
          x: a.width + l,
          y: 0,
          ...G4i
        } : {
          x: 0,
          y: 0,
          ...G4i
        };
      }, Utc = t => {
        let {
          rects: e,
          activeIndex: n,
          overIndex: i,
          index: r
        } = t;
        const s = rMs(e, i, n),
          o = e[r],
          a = s[r];
        return !a || !o ? null : {
          x: a.left - o.left,
          y: a.top - o.top,
          scaleX: a.width / o.width,
          scaleY: a.height / o.height
        };
      }, q4i = {
        scaleX: 1,
        scaleY: 1
      }, ZAv = t => {
        var e;
        let {
          activeIndex: n,
          activeNodeRect: i,
          index: r,
          rects: s,
          overIndex: o
        } = t;
        const a = (e = s[n]) != null ? e : i;
        if (!a) return null;
        if (r === n) {
          const c = s[o];
          return c ? {
            x: 0,
            y: n < o ? c.top + c.height - (a.top + a.height) : c.top - a.top,
            ...q4i
          } : null;
        }
        const l = Y3w(s, r, n);
        return r > n && r <= o ? {
          x: 0,
          y: -a.height - l,
          ...q4i
        } : r < n && r >= o ? {
          x: 0,
          y: a.height + l,
          ...q4i
        } : {
          x: 0,
          y: 0,
          ...q4i
        };
      }, jtc = "Sortable", $tc = XAv.createContext({
        activeIndex: -1,
        containerId: jtc,
        disableTransforms: !1,
        items: [],
        overIndex: -1,
        useDragOverlay: !1,
        sortedRects: [],
        strategy: Utc,
        disabled: {
          draggable: !1,
          droppable: !1
        }
      }), JAv = t => {
        let {
          id: e,
          items: n,
          activeIndex: i,
          overIndex: r
        } = t;
        return rMs(n, i, r).indexOf(e);
      }, eRv = t => {
        let {
          containerId: e,
          isSorting: n,
          wasDragging: i,
          index: r,
          items: s,
          newIndex: o,
          previousItems: a,
          previousContainerId: l,
          transition: c
        } = t;
        return !c || !i || a !== s && r === o ? !1 : n ? !0 : o !== r && e === l;
      }, tRv = {
        duration: 200,
        easing: "ease"
      }, Htc = "transform", nRv = gut.Transition.toString({
        property: Htc,
        duration: 0,
        easing: "linear"
      }), iRv = {
        roleDescription: "sortable"
      }, J3w = [ZD.Down, ZD.Right, ZD.Up, ZD.Left];
    }
  });
function z4i(t) {
  const e = lRv.get(t);
  if (!e) throw new Error(`Unknown property kind: ${t}`);
  return e;
}
function rRv(t) {
  switch (t) {
    case "date":
    case "datetime":
      return new Date();
    case "stringArray":
      return [];
    default:
      return z4i(t).empty;
  }
}
function nK(t) {
  return {
    status: "safe",
    value: t
  };
}
function Wtc(t) {
  switch (typeof t) {
    case "string":
      return "string";
    case "number":
      return Number.isFinite(t) ? "number" : "unsupported";
    case "boolean":
      return "boolean";
    default:
      return t instanceof Date ? t.getUTCHours() !== 0 || t.getUTCMinutes() !== 0 || t.getUTCSeconds() !== 0 || t.getUTCMilliseconds() !== 0 ? "datetime" : "date" : Array.isArray(t) && t.every(e => typeof e == "string") ? "stringArray" : "unsupported";
  }
}
function eNw({
  value: t,
  from: e,
  to: n
}) {
  if (e === n) return nK(t);
  const i = uRv.get(`${e}:${n}`);
  return i ? i.convert(t) : fce;
}
function sRv(t) {
  if (typeof t != "number" || !Number.isFinite(t)) return;
  const e = new Date(t);
  return Number.isNaN(e.getTime()) ? void 0 : e;
}
function Gtc(t) {
  const e = t.getUTCFullYear(),
    n = String(t.getUTCMonth() + 1).padStart(2, "0"),
    i = String(t.getUTCDate()).padStart(2, "0");
  return `${e}-${n}-${i}`;
}
function oRv(t) {
  const e = tNw(t),
    n = String(t.getHours()).padStart(2, "0"),
    i = String(t.getMinutes()).padStart(2, "0");
  return `${e}T${n}:${i}`;
}
function tNw(t) {
  const e = t.getFullYear(),
    n = String(t.getMonth() + 1).padStart(2, "0"),
    i = String(t.getDate()).padStart(2, "0");
  return `${e}-${n}-${i}`;
}
function aRv(t, e) {
  switch (e) {
    case "boolean":
      return String(t);
    case "stringArray":
      return Array.isArray(t) ? t.join(", ") : "";
    case "date":
      return t instanceof Date ? Gtc(t) : String(t ?? "");
    case "datetime":
      return t instanceof Date ? oRv(t).replace("T", " ") : String(t ?? "");
    case "unsupported":
      {
        const n = t instanceof Uint8Array || typeof Buffer < "u" && Buffer.isBuffer(t),
          i = JSON.stringify(t);
        return n ? "Binary data" : i ?? String(t ?? "");
      }
    default:
      return String(t ?? "");
  }
}
var qtc,
  lRv,
  fce,
  cRv,
  uRv,
  dRv = L({
    "frontmatterPropertyTypes.js"() {
      "use strict";

      E(), qtc = [{
        kind: "string",
        label: "Text",
        icon: "paragraph",
        empty: ""
      }, {
        kind: "number",
        label: "Number",
        icon: "binary",
        empty: 0
      }, {
        kind: "boolean",
        label: "Checkbox",
        icon: "check-square",
        empty: !1
      }, {
        kind: "stringArray",
        label: "Tags",
        icon: "tag",
        empty: []
      }, {
        kind: "date",
        label: "Date",
        icon: "calendar",
        empty: void 0
      }, {
        kind: "datetime",
        label: "Date with time",
        icon: "clock",
        empty: void 0
      }], lRv = new Map(qtc.map(t => [t.kind, t])), fce = {
        status: "lossy"
      }, cRv = [{
        from: "number",
        to: "string",
        convert: t => nK(String(t))
      }, {
        from: "boolean",
        to: "string",
        convert: t => nK(String(t))
      }, {
        from: "date",
        to: "string",
        convert: t => nK(t instanceof Date ? Gtc(t) : String(t))
      }, {
        from: "datetime",
        to: "string",
        convert: t => nK(t instanceof Date ? t.toISOString() : String(t))
      }, {
        from: "stringArray",
        to: "string",
        convert: t => Array.isArray(t) ? nK(t.join(", ")) : fce
      }, {
        from: "string",
        to: "number",
        convert: t => {
          if (typeof t == "string" && t.trim() === "") return nK(0);
          const e = Number(t);
          return Number.isFinite(e) ? nK(e) : fce;
        }
      }, {
        from: "date",
        to: "number",
        convert: t => t instanceof Date ? nK(t.getTime()) : fce
      }, {
        from: "datetime",
        to: "number",
        convert: t => t instanceof Date ? nK(t.getTime()) : fce
      }, {
        from: "string",
        to: "boolean",
        convert: t => t === "true" ? nK(!0) : t === "false" || t === "" ? nK(!1) : fce
      }, {
        from: "string",
        to: "stringArray",
        convert: t => typeof t != "string" ? fce : nK(t === "" ? [] : t.split(",").map(e => e.trim()).filter(Boolean))
      }, {
        from: "datetime",
        to: "date",
        convert: t => t instanceof Date ? nK(new Date(Date.UTC(t.getUTCFullYear(), t.getUTCMonth(), t.getUTCDate()))) : fce
      }, {
        from: "string",
        to: "date",
        convert: t => {
          if (typeof t != "string" || t.trim() === "") return fce;
          const e = new Date(t);
          return Number.isNaN(e.getTime()) ? fce : nK(new Date(Date.UTC(e.getUTCFullYear(), e.getUTCMonth(), e.getUTCDate())));
        }
      }, {
        from: "number",
        to: "date",
        convert: t => {
          const e = sRv(t);
          return e ? nK(new Date(Date.UTC(e.getUTCFullYear(), e.getUTCMonth(), e.getUTCDate()))) : fce;
        }
      }, {
        from: "date",
        to: "datetime",
        convert: t => t instanceof Date ? nK(t) : fce
      }, {
        from: "string",
        to: "datetime",
        convert: t => {
          if (typeof t != "string" || t.trim() === "") return fce;
          const e = new Date(t);
          return Number.isNaN(e.getTime()) ? fce : nK(e);
        }
      }, {
        from: "number",
        to: "datetime",
        convert: t => {
          const e = sRv(t);
          return e ? nK(e) : fce;
        }
      }], uRv = new Map(cRv.map(t => [`${t.from}:${t.to}`, t]));
    }
  });
import { useCallback as KKe, useMemo as lMs, useRef as ien } from "./react-runtime/react/esm-index-production.js";
function cMs(t, e, n) {
  return {
    ...t,
    [e]: n
  };
}
function nNw(t, e, n) {
  if (e === n) return t;
  const i = {};
  for (const [r, s] of Object.entries(t)) r === e ? i[n] = s : r !== n && (i[r] = s);
  return i;
}
function iNw(t, e) {
  const n = {};
  for (const [i, r] of Object.entries(t)) i !== e && (n[i] = r);
  return n;
}
function rNw(t, e) {
  const n = {};
  for (const i of e) i in t && (n[i] = t[i]);
  return n;
}
function sNw(t, e, n) {
  const i = {};
  let r = !1;
  for (const [s, o] of Object.entries(t)) if (i[s] = o, s === e) {
    for (const [a, l] of n) a in i || (i[a] = l);
    r = !0;
  }
  if (!r) for (const [s, o] of n) s in i || (i[s] = o);
  return i;
}
function oNw(t, e) {
  switch (e.type) {
    case "set":
    case "add":
      return cMs(t, e.key, e.value);
    case "rename":
      return nNw(t, e.currentKey, e.nextKey);
    case "remove":
      return iNw(t, e.key);
    case "reorder":
      return rNw(t, e.reorderedKeys);
    case "insert_after":
      return sNw(t, e.afterKey, e.entries);
    default:
      return e;
  }
}
function aNw(t, e, n) {
  const i = t[e],
    r = eNw({
      value: i,
      from: Wtc(i),
      to: n
    });
  return r.status === "safe" ? {
    outcome: "applied",
    nextState: cMs(t, e, r.value)
  } : {
    outcome: "needs_confirmation",
    targetKind: n
  };
}
function hRv(t, e) {
  return JSON.stringify({
    [t]: e
  });
}
function lNw(t) {
  try {
    const e = JSON.parse(t);
    if (typeof e != "object" || e === null || Array.isArray(e)) return null;
    const n = Object.entries(e);
    return n.length > 0 ? n : null;
  } catch {
    return null;
  }
}
function cNw(t) {
  const e = t.reduce((i, r) => Math.max(i, r.length), 0),
    n = mRv + fRv + e * gRv + vRv;
  return `${Math.max(_Rv, n)}px`;
}