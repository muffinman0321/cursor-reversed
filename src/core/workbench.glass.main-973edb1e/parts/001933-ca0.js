async function ca0(t, e, n, i, r, s) {
  const o = fA("settings.autorun.refresh");
  try {
    let a;
    try {
      a = await ayl(e, i);
    } catch (P) {
      if (console.error("[AutorunSettings] Failed to fetch admin settings (network error, no cache available):", {
        error: P instanceof Error ? {
          name: P.name,
          message: P.message,
          stack: P.stack
        } : P
      }), Zhs(o, P, {
        "autorun.settings.error": "fetch_admin_settings_failed",
        "autorun.settings.cache_available": "false"
      }), dyl()) {
        console.warn("[AutorunSettings] Admin settings temporarily unavailable but were previously enforced - keeping existing restrictions");
        const N = oyl(t, e, s);
        j2n({
          ...U2n(),
          ...N
        });
        return;
      }
      a = void 0;
    }
    const l = a?.autoRunControls?.enabled ?? !1;
    OOf(l);
    const c = syl(t),
      u = oyl(t, e, s),
      d = a === void 0 ? void 0 : ia0(a.autoRunControls?.sandboxingControls?.sandboxReadBoundary),
      h = a === void 0 ? void 0 : d === "workspace" ? ra0(a.autoRunControls?.sandboxingControls?.sandboxReadAllowlistPaths) : [],
      p = a?.autoRunControls?.sandboxingControls?.allowUserOverrideSandboxReadAllowlist !== !1;
    let f;
    if (l) {
      const P = a?.autoRunControls?.allowed ?? [],
        M = a?.autoRunControls?.blocked ?? [],
        N = a?.autoRunControls?.enableAllowlistMode ?? !0,
        O = a?.autoRunControls?.enableRunEverything ?? !1,
        U = a?.autoRunControls?.enableSmartAuto ?? O,
        j = r.checkFeatureGate(DOf, {
          disableExposureLog: !0
        }),
        $ = IOf(a, j),
        H = a?.autoRunControls?.sandboxingControls;
      f = {
        isAdminControlled: !0,
        isDisabledByAdmin: !1,
        browserFeatures: u.browserFeatures,
        browserFeaturesVerdict: u.browserFeaturesVerdict,
        allowedCommands: P,
        blockedCommands: M,
        deleteFileProtection: a?.autoRunControls?.deleteFileProtection ?? !1,
        enableAllowlistMode: N,
        enableRunEverything: O,
        enableSmartAuto: U,
        outsideWorkspaceProtection: !0,
        mcpAllowedTools: $,
        mcpToolsProtection: a?.autoRunControls?.disableMcpAutoRun ?? !1,
        playwrightProtection: a?.autoRunControls?.browserProtection || a?.autoRunControls?.disableMcpAutoRun || !1,
        sandboxingControls: H ? {
          sandboxing: oa0(H.sandboxing),
          sandboxNetworking: aa0(H.sandboxNetworking),
          sandboxGit: la0(H.sandboxGit),
          sandboxReadBoundary: d ?? "system",
          sandboxReadAllowlistPaths: h ?? []
        } : void 0,
        adminSandboxReadBoundary: d,
        adminSandboxReadAllowlistPaths: h,
        adminSandboxAllowUserOverrideReadAllowlist: p
      };
    } else f = {
      ...c,
      browserFeatures: u.browserFeatures,
      browserFeaturesVerdict: u.browserFeaturesVerdict,
      adminSandboxReadBoundary: d,
      adminSandboxReadAllowlistPaths: h,
      adminSandboxAllowUserOverrideReadAllowlist: p
    };
    const g = a?.cursorIgnoreControls?.hierarchicalEnabled ?? !1,
      _ = a?.cursorIgnoreControls?.ignoreSymlinks ?? !1;
    if (t.applicationUserPersistentStorage.teamAdminSettings) {
      const P = t.applicationUserPersistentStorage.teamAdminSettings,
        M = {
          ...P,
          cursorIgnore: {
            ...P.cursorIgnore,
            hierarchicalEnabled: g,
            ignoreSymlinks: _
          },
          extensionSigningSettings: {
            verificationEnabled: a?.extensionSigningSettings?.verificationEnabled ?? !1
          },
          extensionInstallCooldownSettings: {
            cooldownHours: a?.extensionInstallCooldownSettings?.cooldownHours ?? 0
          }
        };
      t.setApplicationUserPersistentStorage("teamAdminSettings", M);
    }
    j2n(f), tps(!1);
    const b = a?.workspaceTrustControls?.enabled ?? !1;
    if (b !== hyl && b) {
      const P = "security.workspace.trust.enabled";
      if (n.inspect(P).policyValue === void 0) try {
        await n.updateValue(P, b, 2), hyl = b;
      } catch (N) {
        console.error("Failed to update workspace trust setting:", N), lyl(o, N, {
          "autorun.settings.error": "update_workspace_trust_failed"
        });
      }
    }
    const y = a?.allowedExtensions,
      S = y && y.trim() !== "" ? y : void 0,
      k = rVt,
      w = n.inspect(k);
    if (S !== void 0 && S !== nps) if (w.policyValue === void 0) try {
      const P = JSON.parse(S);
      if (typeof P != "object" || P === null || Array.isArray(P)) throw new Error(`Invalid allowedExtensions format: expected object, got ${Array.isArray(P) ? "array" : typeof P}`);
      const M = P;
      await n.updateValue(k, M, 2), nps = S;
    } catch (P) {
      P instanceof SyntaxError || P instanceof Error && P.message.includes("Invalid allowedExtensions format") ? Zhs(o, P, {
        "autorun.settings.error": "parse_allowed_extensions_failed",
        "allowedExtensions.value": S ? S.substring(0, 100) : "undefined"
      }) : lyl(o, P, {
        "autorun.settings.error": "update_allowed_extensions_failed"
      });
    } else nps = S;
    const I = a?.extensionInstallCooldownSettings?.cooldownHours,
      A = I !== void 0 && I > 0 ? I : void 0;
    if (A !== void 0) {
      const P = Cil,
        M = n.inspect(P),
        N = typeof M.userValue == "number" ? M.userValue : void 0;
      if (!(A === ips && N === A)) if (M.policyValue === void 0) try {
        await n.updateValue(P, A, 2), ips = A;
      } catch (U) {
        lyl(o, U, {
          "autorun.settings.error": "update_install_cooldown_hours_failed"
        });
      } else ips = A;
    }
  } finally {
    o.end();
  }
}
function xOf(t, e, n, i, r, s) {
  const o = () => ca0(t, e, i, n, r, s),
    a = () => {
      const c = oyl(t, e, s);
      j2n({
        ...U2n(),
        ...c
      });
    };
  ROf(o), a(), o(), e.addLoginChangedListener(async () => {
    j2n({
      ...U2n(),
      browserFeatures: !1,
      browserFeaturesVerdict: "loading"
    }), tps(!0), await new Promise(c => setTimeout(c, 500)), o();
  }), s.onDidChange(() => {
    a(), o();
  }), t.createScoped({}).onChangeEffect({
    deps: [() => t.applicationUserPersistentStorage.composerState.yoloCommandAllowlist, () => t.applicationUserPersistentStorage.composerState.yoloCommandDenylist, () => t.applicationUserPersistentStorage.composerState.yoloDeleteFileDisabled, () => t.applicationUserPersistentStorage.composerState.yoloOutsideWorkspaceDisabled, () => t.applicationUserPersistentStorage.composerState.yoloEnableRunEverything, () => t.applicationUserPersistentStorage.composerState.mcpAllowedTools, () => t.applicationUserPersistentStorage.composerState.yoloMcpToolsDisabled, () => t.applicationUserPersistentStorage.composerState.playwrightProtection],
    onChange: () => {
      dyl() || (j2n({
        ...syl(t),
        browserFeatures: !1,
        browserFeaturesVerdict: "loading"
      }), tps(!0)), o();
    }
  });
}
function kR() {
  return U2n();
}
function cyl(t) {
  return !t.isAdminControlled;
}
async function AOf() {
  pyl && (await pyl());
}
function ROf(t) {
  pyl = t;
}
function POf() {
  return {
    settings: U2n(),
    isLoading: LOf()
  };
}
function uyl(t) {
  return t ? $2n.SANDBOX_MODE : $2n.ALLOWLIST_MODE;
}
function MOf(t) {
  return t ? $2n.RUN_EVERYTHING_SANDBOX_AVAILABLE : $2n.RUN_EVERYTHING_SANDBOX_UNAVAILABLE;
}
async function Jhs(t) {
  const {
    prettyDialogService: e,
    reactiveStorageService: n,
    sandboxAvailable: i
  } = t;
  if (n.applicationUserPersistentStorage.composerState.doNotShowFullYoloModeWarningAgain === !0) return "confirmed";
  const s = await e.openDialog({
    title: "Enable Run Everything?",
    message: MOf(i),
    dialogIcon: yt.warning,
    dialogIconColor: "var(--vscode-notificationsWarningIcon-foreground)",
    primaryButton: {
      id: myl,
      label: "Enable Run Everything"
    },
    cancelButton: {
      id: gyl,
      label: "Cancel"
    },
    extraButtons: [{
      id: fyl,
      label: i ? "Use Sandbox instead" : "Use Allowlist instead",
      type: "secondary"
    }]
  });
  return s === myl ? (n.setApplicationUserPersistentStorage("composerState", "doNotShowFullYoloModeWarningAgain", !0), "confirmed") : s === fyl ? "switch-to-safer" : "cancelled";
}
async function eps(t) {
  return (await t.prettyDialogService.openDialog({
    title: "Leave Ask Every Time?",
    message: _yl,
    dialogIcon: yt.info,
    dialogIconColor: "var(--cursor-text-secondary)",
    primaryButton: {
      id: vyl,
      label: "Continue"
    },
    cancelButton: {
      id: gyl,
      label: "Cancel"
    }
  })) === vyl ? "confirmed" : "cancelled";
}
var DOf,
  Yg,
  NOf,
  U2n,
  j2n,
  LOf,
  tps,
  dyl,
  OOf,
  hyl,
  nps,
  ips,
  pyl,
  $2n,
  myl,
  fyl,
  gyl,
  vyl,
  _yl,
  x$ = L({
    "autorunSettingsValues.js"() {
      "use strict";

      E(), Mu(), _i(), g_(), bi(), sp(), By(), pOf(), vYt(), vs(), wOf(), Qhs(), DOf = "mcp_settings_overhaul", Yg = {
        ASK_EVERY_TIME: "ask_every_time",
        YOLO: "yolo",
        YOLO_WITH_SANDBOX: "yolo_with_sandbox",
        SMART_AUTO: "smart_auto",
        SMART_AUTO_WITH_SANDBOX: "smart_auto_with_sandbox",
        FULL_YOLO: "full_yolo"
      }, NOf = {
        isAdminControlled: !1,
        isDisabledByAdmin: !0,
        browserFeatures: !1,
        browserFeaturesVerdict: "loading",
        allowedCommands: [],
        blockedCommands: [],
        deleteFileProtection: !0,
        outsideWorkspaceProtection: !0,
        enableAllowlistMode: !0,
        enableRunEverything: !1,
        enableSmartAuto: !0,
        mcpAllowedTools: [],
        mcpToolsProtection: !0,
        playwrightProtection: !1
      }, [U2n, j2n] = Yt(NOf, {
        equals: Jh
      }), [LOf, tps] = Yt(!0), [dyl, OOf] = Yt(!1), hyl = void 0, nps = void 0, ips = void 0, $2n = {
        SANDBOX_MODE: "Commands run in a protected sandbox that limits access to your files, network, and git. You can allowlist specific commands to run with full access when needed. Be cautious of potential prompt injection risks.",
        ALLOWLIST_MODE: "Only commands you've added to your allowlist will run automatically. Other commands will require user approval. Be cautious of potential prompt injection risks.",
        RUN_EVERYTHING_SANDBOX_AVAILABLE: "This allows the agent to execute any tool or shell command without approval. A prompt injection or a malicious tool could delete files or exfiltrate secrets from your machine. We recommend using Sandbox.",
        RUN_EVERYTHING_SANDBOX_UNAVAILABLE: "This allows the agent to execute any tool or shell command without approval. A prompt injection or a malicious tool could delete files or exfiltrate secrets from your machine. We recommend using Allowlist."
      }, myl = "enable-run-everything", fyl = "use-safer-mode", gyl = "cancel", vyl = "leave-ask-every-time", _yl = "Ask Every Time will disappear from this menu after you switch away from it. Allowlist auto-runs tools that are already in your allowlist, including MCP tools. If you want every shell command to keep asking for approval, keep your shell allowlist empty. With an empty shell allowlist, shell commands still ask every time and Cursor skips shell allowlist parsing.";
    }
  }),
  FOf,
  byl,
  _Yt,
  yyl = L({
    "appLayoutContextKeys.js"() {
      "use strict";

      E(), Vi(), FOf = "cursor.browserTabEnabled", byl = new pn(FOf, !1, "Whether the browser tab is enabled"), _Yt = ft.equals(byl.key, !0);
    }
  });
function V4(t) {
  return "type" in t && t.type === "folder";
}
var BOf,
  UOf,
  z4e,
  PP,
  sTe = L({
    "browserAutomationService.js"() {
      "use strict";

      E(), Ng(), qt(), Ve(), Qc(), ta(), ds(), Vi(), Un(), kt(), Gs(), er(), id(), jp(), yyl(), BOf = Ge.object({
        url: Ge.string().min(1),
        title: Ge.string().catch(""),
        favicon: Ge.string().catch(""),
        visitCount: Ge.number().catch(1),
        lastVisited: Ge.number().catch(0)
      }), UOf = Ge.array(BOf), z4e = gl("browserAutomationService"), PP = class extends at {
        constructor(t, e, n, i, r, s) {
          super(), this.commandService = t, this.notificationService = e, this.storageService = n, this.extensionService = i, this.contextKeyService = r, this.lifecycleService = s, this._onNavigateRequest = this._register(new Ze()), this.onNavigateRequest = this._onNavigateRequest.event, this._onDevToolsRequest = this._register(new Ze()), this.onDevToolsRequest = this._onDevToolsRequest.event, this._pendingDevToolsRequest = !1, this._onDidAddBookmark = this._register(new Ze()), this.onDidAddBookmark = this._onDidAddBookmark.event, this._onDidRemoveBookmark = this._register(new Ze()), this.onDidRemoveBookmark = this._onDidRemoveBookmark.event, this._onDidReorderBookmarks = this._register(new Ze()), this.onDidReorderBookmarks = this._onDidReorderBookmarks.event, this._onDidChangeBookmarkBar = this._register(new Ze()), this.onDidChangeBookmarkBar = this._onDidChangeBookmarkBar.event, this._onDidChangeBookmarkBarVisible = this._register(new Ze()), this.onDidChangeBookmarkBarVisible = this._onDidChangeBookmarkBarVisible.event, this._onDidChangeHistory = this._register(new Ze()), this.onDidChangeHistory = this._onDidChangeHistory.event, this._settableEnabled = Sc("BrowserAutomationService.enabled", !0), this.enabled = this._settableEnabled, this._enabledContextKey = byl.bindTo(this.contextKeyService), this._enabledContextKey.set(this._settableEnabled.get()), this.tabState = Sc("BrowserAutomationService.tabState", void 0);
        }
        getStorageKey(t, e) {
          return t ? `browserAutomation.${t}.${e}` : `browserAutomation.${e}`;
        }
        getLastUrl(t) {
          return this.storageService.get(this.getStorageKey(t, "lastUrl"), 1);
        }
        saveLastUrl(t, e) {
          this.storageService.store(this.getStorageKey(e, "lastUrl"), t, 1, 1);
        }
        getSavedZoomLevel(t) {
          const e = this.storageService.getNumber(this.getStorageKey(t, "zoomLevel"), 1);
          return e !== void 0 ? e : void 0;
        }
        saveZoomLevel(t, e) {
          this.storageService.store(this.getStorageKey(e, "zoomLevel"), t, 1, 1);
        }
        getHostZoomLevel(t) {
          const e = this.storageService.get(PP.STORAGE_KEY_HOST_ZOOM, 0);
          if (e) try {
            const n = JSON.parse(e);
            return typeof n[t] == "number" ? n[t] : void 0;
          } catch {
            return;
          }
        }
        saveHostZoomLevel(t, e) {
          const n = this.storageService.get(PP.STORAGE_KEY_HOST_ZOOM, 0);
          let i = {};
          if (n) try {
            i = JSON.parse(n);
          } catch {
            i = {};
          }
          e === 0 ? delete i[t] : i[t] = e, this.storageService.store(PP.STORAGE_KEY_HOST_ZOOM, JSON.stringify(i), 0, 1);
        }
        getBookmarkBarItems(t = 1) {
          const e = this.storageService.get(PP.STORAGE_KEY_BOOKMARKS, t);
          if (!e) return [];
          try {
            const n = JSON.parse(e);
            return Array.isArray(n) ? n : [];
          } catch {
            return [];
          }
        }
        saveBookmarkBarItems(t, e = 1) {
          this.saveItems(t, e), this._onDidChangeBookmarkBar.fire();
        }
        createBookmarkFolder(t, e = 1) {
          return {
            type: "folder",
            id: xi(),
            name: t,
            children: []
          };
        }
        getBookmarks(t = 1) {
          const e = this.getBookmarkBarItems(t),
            n = [];
          for (const i of e) V4(i) ? n.push(...i.children) : n.push(i);
          return n;
        }
        addBookmark(t, e, n, i, r = 1) {
          const s = this.getBookmarkBarItems(r);
          if (this.getBookmarks(r).findIndex(l => l.url === t) === -1) {
            const l = {
              url: t,
              title: e,
              favicon: n,
              timestamp: Date.now(),
              customName: i
            };
            s.push(l), this.saveItems(s, r), this._onDidAddBookmark.fire(l), this._onDidChangeBookmarkBar.fire();
          }
        }
        removeBookmark(t, e = 1) {
          const n = this.getBookmarkBarItems(e);
          let i = !1;
          const r = n.filter(s => !V4(s) && s.url === t ? (i = !0, !1) : !0).map(s => {
            if (V4(s)) {
              const o = s.children.filter(a => a.url !== t);
              if (o.length !== s.children.length) return i = !0, {
                ...s,
                children: o
              };
            }
            return s;
          });
          i && (this.saveItems(r, e), this._onDidRemoveBookmark.fire(t), this._onDidChangeBookmarkBar.fire());
        }
        reorderBookmarks(t, e = 1) {
          const i = this.getBookmarkBarItems(e).filter(V4),
            r = new Set();
          for (const a of i) for (const l of a.children) r.add(l.url);
          const s = t.filter(a => !r.has(a.url)),
            o = [...s, ...i];
          this.saveItems(o, e), this._onDidReorderBookmarks.fire(s);
        }
        isBookmarked(t, e = 1) {
          return this.getBookmarkBarItems(e).some(i => V4(i) ? i.children.some(r => r.url === t) : i.url === t);
        }
        renameBookmark(t, e, n = 1) {
          const i = this.getBookmarkBarItems(n);
          let r;
          const s = i.map(o => {
            if (!V4(o) && o.url === t) return r = {
              ...o,
              customName: e
            }, r;
            if (V4(o)) {
              const a = o.children.map(l => l.url === t ? (r = {
                ...l,
                customName: e
              }, r) : l);
              if (r) return {
                ...o,
                children: a
              };
            }
            return o;
          });
          r && (this.saveItems(s, n), this._onDidAddBookmark.fire(r), this._onDidChangeBookmarkBar.fire());
        }
        moveBookmarkToFolder(t, e, n, i = 0) {
          const r = this.getBookmarkBarItems(i),
            {
              items: s,
              bookmark: o,
              sourceFolderId: a,
              sourceChildIndex: l
            } = this.findAndRemoveBookmark(r, t);
          if (!o || n !== void 0 && a === e && l === n) return;
          let c = !1;
          const u = s.map(d => {
            if (V4(d) && d.id === e) {
              const h = [...d.children];
              if (n !== void 0) {
                let p = n;
                a === e && l !== void 0 && l < p && p--, h.splice(Math.min(p, h.length), 0, o);
              } else h.push(o);
              return c = !0, {
                ...d,
                children: h
              };
            }
            return d;
          });
          c && this.saveBookmarkBarItems(u, i);
        }
        moveBookmarkToBarAt(t, e, n = 0) {
          const i = this.getBookmarkBarItems(n),
            {
              items: r,
              bookmark: s
            } = this.findAndRemoveBookmark(i, t);
          if (!s) return;
          const o = i.findIndex(c => !V4(c) && c.url === t);
          let a = e;
          o >= 0 && o < e && a--;
          const l = [...r];
          l.splice(Math.min(a, l.length), 0, s), this.saveBookmarkBarItems(l, n);
        }
        reorderBarItem(t, e, n = 0) {
          if (t === e || t + 1 === e) return;
          const i = this.getBookmarkBarItems(n);
          if (t < 0 || t >= i.length) return;
          const r = [...i],
            [s] = r.splice(t, 1),
            o = e > t ? e - 1 : e;
          r.splice(o, 0, s), this.saveBookmarkBarItems(r, n);
        }
        renameFolder(t, e, n = 0) {
          const i = this.getBookmarkBarItems(n);
          let r = !1;
          const s = i.map(o => V4(o) && o.id === t ? (r = !0, {
            ...o,
            name: e
          }) : o);
          r && this.saveBookmarkBarItems(s, n);
        }
        deleteFolder(t, e = 0) {
          const n = this.getBookmarkBarItems(e),
            i = [];
          for (const r of n) V4(r) && r.id === t ? i.push(...r.children) : i.push(r);
          this.saveBookmarkBarItems(i, e);
        }
        findAndRemoveBookmark(t, e) {
          let n, i, r;
          const s = [];
          for (const o of t) if (!V4(o)) o.url === e ? n = o : s.push(o);else {
            const a = [];
            for (let l = 0; l < o.children.length; l++) {
              const c = o.children[l];
              c.url === e ? (n = c, i = o.id, r = l) : a.push(c);
            }
            s.push({
              ...o,
              children: a
            });
          }
          return {
            items: s,
            bookmark: n,
            sourceFolderId: i,
            sourceChildIndex: r
          };
        }
        saveItems(t, e) {
          this.storageService.store(PP.STORAGE_KEY_BOOKMARKS, JSON.stringify(t), e, 1);
        }
        getIsBookmarkBarVisible(t = 0) {
          return this.storageService.getBoolean(PP.STORAGE_KEY_BOOKMARK_BAR_VISIBLE, t, !1);
        }
        setIsBookmarkBarVisible(t, e = 0) {
          this.storageService.store(PP.STORAGE_KEY_BOOKMARK_BAR_VISIBLE, t, e, 1), this._onDidChangeBookmarkBarVisible.fire();
        }
        getHistory() {
          const t = this.storageService.get(PP.STORAGE_KEY_HISTORY, 0);
          if (!t) return [];
          try {
            const e = UOf.safeParse(JSON.parse(t));
            return e.success ? e.data.filter(n => n.url.length <= PP.MAX_HISTORY_URL_LENGTH).map(n => ({
              ...n,
              title: n.title.slice(0, PP.MAX_HISTORY_TITLE_LENGTH),
              favicon: n.favicon.length <= PP.MAX_HISTORY_FAVICON_LENGTH ? n.favicon : ""
            })) : [];
          } catch {
            return [];
          }
        }
        addHistoryEntry(t, e, n) {
          if (!t || t.length > PP.MAX_HISTORY_URL_LENGTH) return;
          const i = (e || t).slice(0, PP.MAX_HISTORY_TITLE_LENGTH),
            r = n.length <= PP.MAX_HISTORY_FAVICON_LENGTH ? n : "",
            s = this.getHistory(),
            o = s.findIndex(a => a.url === t);
          if (o !== -1) {
            const a = s[o];
            a.visitCount += 1, a.lastVisited = Date.now(), e && (a.title = i), n && (a.favicon = r), s.splice(o, 1), s.unshift(a);
          } else {
            const a = {
              url: t,
              title: i,
              favicon: r,
              visitCount: 1,
              lastVisited: Date.now()
            };
            s.unshift(a);
          }
          s.length > PP.MAX_HISTORY_ENTRIES && (s.sort((a, l) => l.lastVisited - a.lastVisited), s.length = PP.MAX_HISTORY_ENTRIES), this.storageService.store(PP.STORAGE_KEY_HISTORY, JSON.stringify(s), 0, 1), this._onDidChangeHistory.fire();
        }
        removeHistoryEntry(t) {
          const e = this.getHistory(),
            n = e.filter(i => i.url !== t);
          n.length !== e.length && (this.storageService.store(PP.STORAGE_KEY_HISTORY, JSON.stringify(n), 0, 1), this._onDidChangeHistory.fire());
        }
        clearHistory() {
          this.storageService.store(PP.STORAGE_KEY_HISTORY, JSON.stringify([]), 0, 1), this._onDidChangeHistory.fire();
        }
        clearLastUrls() {
          const t = ".lastUrl";
          for (const e of this.storageService.keys(1, 1)) e.startsWith("browserAutomation.") && e.endsWith(t) && this.storageService.remove(e, 1);
        }
        requestNavigation(t, e) {
          this._onNavigateRequest.fire({
            url: t,
            targetBrowserId: e
          });
        }
        requestDevToolsOpen() {
          this._pendingDevToolsRequest = !0, this._onDevToolsRequest.fire();
        }
        hasPendingDevToolsRequest() {
          return this._pendingDevToolsRequest;
        }
        clearPendingDevToolsRequest() {
          this._pendingDevToolsRequest = !1;
        }
      }, PP.STORAGE_KEY_LAST_URL = "browserAutomation.lastUrl", PP.STORAGE_KEY_ZOOM_LEVEL = "browserAutomation.zoomLevel", PP.STORAGE_KEY_HOST_ZOOM = "browserAutomation.hostZoomLevels", PP.STORAGE_KEY_BOOKMARKS = "browserAutomation.bookmarks", PP.STORAGE_KEY_HISTORY = "browserAutomation.history", PP.STORAGE_KEY_BOOKMARK_BAR_VISIBLE = "browserAutomation.bookmarkBarVisible", PP.MAX_HISTORY_ENTRIES = 500, PP.MAX_HISTORY_URL_LENGTH = 2048, PP.MAX_HISTORY_TITLE_LENGTH = 1024, PP.MAX_HISTORY_FAVICON_LENGTH = 4096, PP = Ae([F(0, sr), F(1, $r), F(2, yi), F(3, nd), F(4, Dr), F(5, Cp)], PP), Cn(z4e, PP, 1, 1);
    }
  }),
  rme,
  Vx,
  jOf,
  A$,
  wle = L({
    "configurationResolver.js"() {
      "use strict";

      E(), bi(), kt(), rme = Qn("configurationResolverService"), Vx = (t => (t.Unknown = "unknown", t.Env = "env", t.Config = "config", t.Command = "command", t.Input = "input", t.ExtensionInstallFolder = "extensionInstallFolder", t.WorkspaceFolder = "workspaceFolder", t.Cwd = "cwd", t.WorkspaceFolderBasename = "workspaceFolderBasename", t.UserHome = "userHome", t.LineNumber = "lineNumber", t.ColumnNumber = "columnNumber", t.SelectedText = "selectedText", t.File = "file", t.FileWorkspaceFolder = "fileWorkspaceFolder", t.FileWorkspaceFolderBasename = "fileWorkspaceFolderBasename", t.RelativeFile = "relativeFile", t.RelativeFileDirname = "relativeFileDirname", t.FileDirname = "fileDirname", t.FileExtname = "fileExtname", t.FileBasename = "fileBasename", t.FileBasenameNoExtension = "fileBasenameNoExtension", t.FileDirnameBasename = "fileDirnameBasename", t.ExecPath = "execPath", t.ExecInstallFolder = "execInstallFolder", t.PathSeparator = "pathSeparator", t.PathSeparatorAlias = "/", t))(Vx || {}), jOf = Object.values(Vx).filter(t => typeof t == "string"), A$ = class extends uD {
        constructor(t, e) {
          super(e), this.variable = t;
        }
      };
    }
  }),
  Syl,
  dMe,
  bYt = L({
    "configurationResolverExpression.js"() {
      "use strict";

      E(), PT(), Ri(), Syl = class Cvu {
        constructor(e) {
          this.locations = new Map(), typeof e == "string" ? (this.stringRoot = !0, this.root = {
            value: e
          }) : (this.stringRoot = !1, this.root = structuredClone(e));
        }
        static parse(e) {
          if (e instanceof Cvu) return e;
          const n = new Cvu(e);
          return n.applyPlatformSpecificKeys(), n.parseObject(n.root), n;
        }
        applyPlatformSpecificKeys() {
          const e = this.root,
            n = La ? "windows" : vr ? "osx" : n_ ? "linux" : void 0;
          n === void 0 || !e || typeof e != "object" || !e.hasOwnProperty(n) || (Object.keys(e[n]).forEach(i => e[i] = e[n][i]), delete e.windows, delete e.osx, delete e.linux);
        }
        parseVariable(e, n) {
          if (e[n] !== "$" || e[n + 1] !== "{") return;
          let i = n + 2,
            r = 1;
          for (; i < e.length;) {
            if (e[i] === "{") r++;else if (e[i] === "}" && (r--, r === 0)) break;
            i++;
          }
          if (r !== 0) return;
          const s = e.slice(n, i + 1),
            o = e.substring(n + 2, i),
            a = o.indexOf(":");
          return a === -1 ? {
            replacement: {
              id: s,
              name: o,
              inner: o
            },
            end: i
          } : {
            replacement: {
              id: s,
              inner: o,
              name: o.slice(0, a),
              arg: o.slice(a + 1)
            },
            end: i
          };
        }
        parseObject(e) {
          if (!(typeof e != "object" || e === null)) {
            if (Array.isArray(e)) {
              for (let n = 0; n < e.length; n++) {
                const i = e[n];
                typeof i == "string" ? this.parseString(e, n, i) : this.parseObject(i);
              }
              return;
            }
            for (const [n, i] of Object.entries(e)) typeof i == "string" ? this.parseString(e, n, i) : this.parseObject(i);
          }
        }
        parseString(e, n, i) {
          let r = 0;
          for (; r < i.length;) {
            const s = i.indexOf("${", r);
            if (s === -1) break;
            const o = this.parseVariable(i, s);
            if (o) {
              const a = this.locations.get(o.replacement.id) || {
                locations: [],
                replacement: o.replacement
              };
              a.locations.push({
                object: e,
                propertyName: n
              }), this.locations.set(o.replacement.id, a), r = o.end + 1;
            } else r = s + 2;
          }
        }
        unresolved() {
          return ip.map(ip.filter(this.locations.values(), e => e.resolved === void 0), e => e.replacement);
        }
        resolved() {
          return ip.map(ip.filter(this.locations.values(), e => !!e.resolved), e => [e.replacement, e.resolved]);
        }
        resolve(e, n) {
          typeof n != "object" && (n = {
            value: String(n)
          });
          const i = this.locations.get(e.id);
          if (i) {
            if (n.value !== void 0) for (const {
              object: r,
              propertyName: s
            } of i.locations || []) {
              const o = r[s].replaceAll(e.id, n.value);
              r[s] = o;
            }
            i.resolved = n;
          }
        }
        toObject() {
          return this.stringRoot ? this.root.value : this.root;
        }
      }, Syl.VARIABLE_LHS = "${", dMe = Syl;
    }
  });
function $Of(t) {
  return t.checkFeatureGate(kyl, {
    disableExposureLog: !0
  });
}
var kyl,
  wyl = L({
    "triggersNamingGate.js"() {
      "use strict";

      E(), kyl = "glass_triggers_naming";
    }
  }),
  HOf = L({
    "parse.js"() {
      E(), pz();
    }
  });
function r1(t) {
  return C6o(qOf, t);
}
function H2n(t) {
  return q6o(Tyl, t);
}
function ua0(t) {
  return z6o(zOf, t);
}
function W2n(t) {
  return V6o(VOf, t);
}
function rps() {
  return K6o(KOf);
}
function da0(t) {
  return Y6o(YOf, t);
}
function eVe(t, e) {
  return new XOf({
    type: "array",
    element: t,
    ...Tp(e)
  });
}
function P2(t, e) {
  const n = {
    type: "object",
    shape: t ?? {},
    ...Tp(e)
  };
  return new aps(n);
}
function ha0(t, e) {
  return new aps({
    type: "object",
    shape: t,
    catchall: da0(),
    ...Tp(e)
  });
}
function WOf(t, e) {
  return new aps({
    type: "object",
    shape: t,
    catchall: rps(),
    ...Tp(e)
  });
}
function pa0(t, e) {
  return new QOf({
    type: "union",
    options: t,
    ...Tp(e)
  });
}
function Cyl(t, e, n) {
  return new ZOf({
    type: "union",
    options: e,
    discriminator: t,
    ...Tp(n)
  });
}
function sps(t, e, n) {
  return new JOf({
    type: "record",
    keyType: t,
    valueType: e,
    ...Tp(n)
  });
}
function yYt(t, e) {
  const n = Array.isArray(t) ? Object.fromEntries(t.map(i => [i, i])) : t;
  return new e6f({
    type: "enum",
    entries: n,
    ...Tp(e)
  });
}
function hMe(t, e) {
  return new t6f({
    type: "literal",
    values: Array.isArray(t) ? t : [t],
    ...Tp(e)
  });
}
function ma0(t) {
  return new n6f({
    type: "transform",
    transform: t
  });
}
function o5(t) {
  return new i6f({
    type: "optional",
    innerType: t
  });
}
function ops(t) {
  return new r6f({
    type: "optional",
    innerType: t
  });
}
function fa0(t) {
  return new s6f({
    type: "nullable",
    innerType: t
  });
}
function ga0(t) {
  return o5(fa0(t));
}
function va0(t, e) {
  return new o6f({
    type: "catch",
    innerType: t,
    catchValue: typeof e == "function" ? e : () => e
  });
}
function _a0(t, e) {
  return new a6f({
    type: "pipe",
    in: t,
    out: e
  });
}
function GOf(t, e = {}) {
  return J6o(l6f, t, e);
}
var MV,
  qOf,
  Tyl,
  zOf,
  VOf,
  KOf,
  YOf,
  XOf,
  aps,
  QOf,
  ZOf,
  JOf,
  e6f,
  t6f,
  n6f,
  i6f,
  r6f,
  s6f,
  o6f,
  a6f,
  l6f,
  Eyl = L({
    "schemas.js"() {
      E(), pz(), Sy(), HOf(), MV = Na("ZodMiniType", (t, e) => {
        if (!t._zod) throw new Error("Uninitialized schema in ZodMiniType.");
        z0.init(t, e), t.def = e, t.type = e.type, t.parse = (n, i) => Rti(t, n, i, {
          callee: t.parse
        }), t.safeParse = (n, i) => Mti(t, n, i), t.parseAsync = async (n, i) => Pti(t, n, i, {
          callee: t.parseAsync
        }), t.safeParseAsync = async (n, i) => mSr(t, n, i), t.check = (...n) => t.clone({
          ...e,
          checks: [...(e.checks ?? []), ...n.map(i => typeof i == "function" ? {
            _zod: {
              check: i,
              def: {
                check: "custom"
              },
              onattach: []
            }
          } : i)]
        }, {
          parent: !0
        }), t.with = t.check, t.clone = (n, i) => Fke(t, n, i), t.brand = () => t, t.register = (n, i) => (n.add(t, i), t), t.apply = n => n(t);
      }), qOf = Na("ZodMiniString", (t, e) => {
        j9t.init(t, e), MV.init(t, e);
      }), Tyl = Na("ZodMiniNumber", (t, e) => {
        Lti.init(t, e), MV.init(t, e);
      }), zOf = Na("ZodMiniNumberFormat", (t, e) => {
        MSr.init(t, e), Tyl.init(t, e);
      }), VOf = Na("ZodMiniBoolean", (t, e) => {
        Oti.init(t, e), MV.init(t, e);
      }), KOf = Na("ZodMiniUnknown", (t, e) => {
        NSr.init(t, e), MV.init(t, e);
      }), YOf = Na("ZodMiniNever", (t, e) => {
        LSr.init(t, e), MV.init(t, e);
      }), XOf = Na("ZodMiniArray", (t, e) => {
        OSr.init(t, e), MV.init(t, e);
      }), aps = Na("ZodMiniObject", (t, e) => {
        FSr.init(t, e), MV.init(t, e), vE(t, "shape", () => e.shape);
      }), QOf = Na("ZodMiniUnion", (t, e) => {
        $mn.init(t, e), MV.init(t, e);
      }), ZOf = Na("ZodMiniDiscriminatedUnion", (t, e) => {
        BSr.init(t, e), MV.init(t, e);
      }), JOf = Na("ZodMiniRecord", (t, e) => {
        jSr.init(t, e), MV.init(t, e);
      }), e6f = Na("ZodMiniEnum", (t, e) => {
        $Sr.init(t, e), MV.init(t, e), t.options = Object.values(e.entries);
      }), t6f = Na("ZodMiniLiteral", (t, e) => {
        HSr.init(t, e), MV.init(t, e);
      }), n6f = Na("ZodMiniTransform", (t, e) => {
        WSr.init(t, e), MV.init(t, e);
      }), i6f = Na("ZodMiniOptional", (t, e) => {
        Fti.init(t, e), MV.init(t, e);
      }), r6f = Na("ZodMiniExactOptional", (t, e) => {
        GSr.init(t, e), MV.init(t, e);
      }), s6f = Na("ZodMiniNullable", (t, e) => {
        qSr.init(t, e), MV.init(t, e);
      }), o6f = Na("ZodMiniCatch", (t, e) => {
        zSr.init(t, e), MV.init(t, e);
      }), a6f = Na("ZodMiniPipe", (t, e) => {
        VSr.init(t, e), MV.init(t, e);
      }), l6f = Na("ZodMiniCustom", (t, e) => {
        YSr.init(t, e), MV.init(t, e);
      });
    }
  }),
  ba0 = L({
    "checks.js"() {
      E(), pz();
    }
  }),
  c6f = L({
    "iso.js"() {
      E(), pz(), Eyl();
    }
  }),
  ya0 = L({
    "coerce.js"() {
      E(), pz(), Eyl();
    }
  }),
  u6f = L({
    "external.js"() {
      E(), pz(), HOf(), Eyl(), ba0(), pz(), Hti(), b6o(), c6f(), c6f(), ya0();
    }
  }),
  oIt = L({
    "index.js"() {
      E(), u6f(), u6f();
    }
  });
function Sa0(t) {
  const e = Iyl.safeParse(t);
  return e.success ? e.data : void 0;
}
function lps(t) {
  if (t === void 0 || t.trim() === "") return {};
  const e = g6f(t);
  if (!cps(e) || !cps(e.mcpServers)) throw new h2i("not_an_object", "Expected an object with a mcpServers field.");
  return Object.fromEntries(Object.entries(e.mcpServers).map(([n, i]) => [n, v6f(n, i)]));
}
function ka0(t) {
  return JSON.stringify({
    mcpServers: t
  }, null, 2);
}