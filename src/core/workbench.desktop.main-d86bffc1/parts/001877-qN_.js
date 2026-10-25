async function qN_(e, t, n, i, r, s) {
  const o = GT("settings.autorun.refresh");
  try {
    let a;
    try {
      a = await oNo(t, i);
    } catch (O) {
      if (console.error("[AutorunSettings] Failed to fetch admin settings (network error, no cache available):", {
        error: O instanceof Error ? {
          name: O.name,
          message: O.message,
          stack: O.stack
        } : O
      }), Zrr(o, O, {
        "autorun.settings.error": "fetch_admin_settings_failed",
        "autorun.settings.cache_available": "false"
      }), uNo()) {
        console.warn("[AutorunSettings] Admin settings temporarily unavailable but were previously enforced - keeping existing restrictions");
        const H = sNo(e, t, s);
        NKt({
          ...LKt(),
          ...H
        });
        return;
      }
      a = void 0;
    }
    const c = a?.autoRunControls?.enabled ?? !1;
    lUh(c);
    const l = rNo(e),
      u = sNo(e, t, s),
      h = a === void 0 ? void 0 : $N_(a.autoRunControls?.sandboxingControls?.sandboxReadBoundary),
      p = a === void 0 ? void 0 : h === "workspace" ? HN_(a.autoRunControls?.sandboxingControls?.sandboxReadAllowlistPaths) : [],
      g = a?.autoRunControls?.sandboxingControls?.allowUserOverrideSandboxReadAllowlist !== !1;
    let f;
    if (c) {
      const O = a?.autoRunControls?.allowed ?? [],
        F = a?.autoRunControls?.blocked ?? [],
        H = a?.autoRunControls?.enableAllowlistMode ?? !0,
        B = a?.autoRunControls?.enableRunEverything ?? !1,
        G = a?.autoRunControls?.enableSmartAuto ?? B,
        j = r.checkFeatureGate(oUh, {
          disableExposureLog: !0
        }),
        q = eUh(a, j),
        z = a?.autoRunControls?.sandboxingControls;
      f = {
        isAdminControlled: !0,
        isDisabledByAdmin: !1,
        browserFeatures: u.browserFeatures,
        browserFeaturesVerdict: u.browserFeaturesVerdict,
        allowedCommands: O,
        blockedCommands: F,
        deleteFileProtection: a?.autoRunControls?.deleteFileProtection ?? !1,
        enableAllowlistMode: H,
        enableRunEverything: B,
        enableSmartAuto: G,
        outsideWorkspaceProtection: !0,
        mcpAllowedTools: q,
        mcpToolsProtection: a?.autoRunControls?.disableMcpAutoRun ?? !1,
        playwrightProtection: a?.autoRunControls?.browserProtection || a?.autoRunControls?.disableMcpAutoRun || !1,
        sandboxingControls: z ? {
          sandboxing: GN_(z.sandboxing),
          sandboxNetworking: jN_(z.sandboxNetworking),
          sandboxGit: VN_(z.sandboxGit),
          sandboxReadBoundary: h ?? "system",
          sandboxReadAllowlistPaths: p ?? []
        } : void 0,
        adminSandboxReadBoundary: h,
        adminSandboxReadAllowlistPaths: p,
        adminSandboxAllowUserOverrideReadAllowlist: g
      };
    } else f = {
      ...l,
      browserFeatures: u.browserFeatures,
      browserFeaturesVerdict: u.browserFeaturesVerdict,
      adminSandboxReadBoundary: h,
      adminSandboxReadAllowlistPaths: p,
      adminSandboxAllowUserOverrideReadAllowlist: g
    };
    const v = a?.cursorIgnoreControls?.hierarchicalEnabled ?? !1,
      b = a?.cursorIgnoreControls?.ignoreSymlinks ?? !1;
    if (e.applicationUserPersistentStorage.teamAdminSettings) {
      const O = e.applicationUserPersistentStorage.teamAdminSettings,
        F = {
          ...O,
          cursorIgnore: {
            ...O.cursorIgnore,
            hierarchicalEnabled: v,
            ignoreSymlinks: b
          },
          extensionSigningSettings: {
            verificationEnabled: a?.extensionSigningSettings?.verificationEnabled ?? !1
          },
          extensionInstallCooldownSettings: {
            cooldownHours: a?.extensionInstallCooldownSettings?.cooldownHours ?? 0
          }
        };
      e.setApplicationUserPersistentStorage("teamAdminSettings", F);
    }
    NKt(f), esr(!1);
    const y = a?.workspaceTrustControls?.enabled ?? !1;
    if (y !== dNo && y) {
      const O = "security.workspace.trust.enabled";
      if (n.inspect(O).policyValue === void 0) try {
        await n.updateValue(O, y, 2), dNo = y;
      } catch (H) {
        console.error("Failed to update workspace trust setting:", H), aNo(o, H, {
          "autorun.settings.error": "update_workspace_trust_failed"
        });
      }
    }
    const w = a?.allowedExtensions,
      E = w && w.trim() !== "" ? w : void 0,
      x = D0t,
      A = n.inspect(x);
    if (E !== void 0 && E !== tsr) if (A.policyValue === void 0) try {
      const O = JSON.parse(E);
      if (typeof O != "object" || O === null || Array.isArray(O)) throw new Error(`Invalid allowedExtensions format: expected object, got ${Array.isArray(O) ? "array" : typeof O}`);
      const F = O;
      await n.updateValue(x, F, 2), tsr = E;
    } catch (O) {
      O instanceof SyntaxError || O instanceof Error && O.message.includes("Invalid allowedExtensions format") ? Zrr(o, O, {
        "autorun.settings.error": "parse_allowed_extensions_failed",
        "allowedExtensions.value": E ? E.substring(0, 100) : "undefined"
      }) : aNo(o, O, {
        "autorun.settings.error": "update_allowed_extensions_failed"
      });
    } else tsr = E;
    const D = a?.extensionInstallCooldownSettings?.cooldownHours,
      L = D !== void 0 && D > 0 ? D : void 0;
    if (L !== void 0) {
      const O = MSo,
        F = n.inspect(O),
        H = typeof F.userValue == "number" ? F.userValue : void 0;
      if (!(L === nsr && H === L)) if (F.policyValue === void 0) try {
        await n.updateValue(O, L, 2), nsr = L;
      } catch (G) {
        aNo(o, G, {
          "autorun.settings.error": "update_install_cooldown_hours_failed"
        });
      } else nsr = L;
    }
  } finally {
    o.end();
  }
}
function tUh(e, t, n, i, r, s) {
  const o = () => qN_(e, t, i, n, r, s),
    a = () => {
      const l = sNo(e, t, s);
      NKt({
        ...LKt(),
        ...l
      });
    };
  iUh(o), a(), o(), t.addLoginChangedListener(async () => {
    NKt({
      ...LKt(),
      browserFeatures: !1,
      browserFeaturesVerdict: "loading"
    }), esr(!0), await new Promise(l => setTimeout(l, 500)), o();
  }), s.onDidChange(() => {
    a(), o();
  }), e.createScoped({}).onChangeEffect({
    deps: [() => e.applicationUserPersistentStorage.composerState.yoloCommandAllowlist, () => e.applicationUserPersistentStorage.composerState.yoloCommandDenylist, () => e.applicationUserPersistentStorage.composerState.yoloDeleteFileDisabled, () => e.applicationUserPersistentStorage.composerState.yoloOutsideWorkspaceDisabled, () => e.applicationUserPersistentStorage.composerState.yoloEnableRunEverything, () => e.applicationUserPersistentStorage.composerState.mcpAllowedTools, () => e.applicationUserPersistentStorage.composerState.yoloMcpToolsDisabled, () => e.applicationUserPersistentStorage.composerState.playwrightProtection],
    onChange: () => {
      uNo() || (NKt({
        ...rNo(e),
        browserFeatures: !1,
        browserFeaturesVerdict: "loading"
      }), esr(!0)), o();
    }
  });
}
function lE() {
  return LKt();
}
function cNo(e) {
  return !e.isAdminControlled;
}
async function nUh() {
  hNo && (await hNo());
}
function iUh(e) {
  hNo = e;
}
function rUh() {
  return {
    settings: LKt(),
    isLoading: cUh()
  };
}
function lNo(e) {
  return e ? OKt.SANDBOX_MODE : OKt.ALLOWLIST_MODE;
}
function sUh(e) {
  return e ? OKt.RUN_EVERYTHING_SANDBOX_AVAILABLE : OKt.RUN_EVERYTHING_SANDBOX_UNAVAILABLE;
}
async function Qrr(e) {
  const {
    prettyDialogService: t,
    reactiveStorageService: n,
    sandboxAvailable: i
  } = e;
  if (n.applicationUserPersistentStorage.composerState.doNotShowFullYoloModeWarningAgain === !0) return "confirmed";
  const s = await t.openDialog({
    title: "Enable Run Everything?",
    message: sUh(i),
    dialogIcon: Oe.warning,
    dialogIconColor: "var(--vscode-notificationsWarningIcon-foreground)",
    primaryButton: {
      id: pNo,
      label: "Enable Run Everything"
    },
    cancelButton: {
      id: gNo,
      label: "Cancel"
    },
    extraButtons: [{
      id: mNo,
      label: i ? "Use Sandbox instead" : "Use Allowlist instead",
      type: "secondary"
    }]
  });
  return s === pNo ? (n.setApplicationUserPersistentStorage("composerState", "doNotShowFullYoloModeWarningAgain", !0), "confirmed") : s === mNo ? "switch-to-safer" : "cancelled";
}
async function Jrr(e) {
  return (await e.prettyDialogService.openDialog({
    title: "Leave Ask Every Time?",
    message: vNo,
    dialogIcon: Oe.info,
    dialogIconColor: "var(--cursor-text-secondary)",
    primaryButton: {
      id: fNo,
      label: "Continue"
    },
    cancelButton: {
      id: gNo,
      label: "Cancel"
    }
  })) === fNo ? "confirmed" : "cancelled";
}
var oUh,
  Fm,
  aUh,
  LKt,
  NKt,
  cUh,
  esr,
  uNo,
  lUh,
  dNo,
  tsr,
  nsr,
  hNo,
  OKt,
  pNo,
  mNo,
  gNo,
  fNo,
  vNo,
  g9 = W({
    "autorunSettingsValues.js"() {
      "use strict";

      I(), $u(), ti(), fv(), ii(), bu(), Bg(), $4h(), kTt(), Si(), X4h(), Xrr(), oUh = "mcp_settings_overhaul", Fm = {
        ASK_EVERY_TIME: "ask_every_time",
        YOLO: "yolo",
        YOLO_WITH_SANDBOX: "yolo_with_sandbox",
        SMART_AUTO: "smart_auto",
        SMART_AUTO_WITH_SANDBOX: "smart_auto_with_sandbox",
        FULL_YOLO: "full_yolo"
      }, aUh = {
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
      }, [LKt, NKt] = $t(aUh, {
        equals: Wd
      }), [cUh, esr] = $t(!0), [uNo, lUh] = $t(!1), dNo = void 0, tsr = void 0, nsr = void 0, OKt = {
        SANDBOX_MODE: "Commands run in a protected sandbox that limits access to your files, network, and git. You can allowlist specific commands to run with full access when needed. Be cautious of potential prompt injection risks.",
        ALLOWLIST_MODE: "Only commands you've added to your allowlist will run automatically. Other commands will require user approval. Be cautious of potential prompt injection risks.",
        RUN_EVERYTHING_SANDBOX_AVAILABLE: "This allows the agent to execute any tool or shell command without approval. A prompt injection or a malicious tool could delete files or exfiltrate secrets from your machine. We recommend using Sandbox.",
        RUN_EVERYTHING_SANDBOX_UNAVAILABLE: "This allows the agent to execute any tool or shell command without approval. A prompt injection or a malicious tool could delete files or exfiltrate secrets from your machine. We recommend using Allowlist."
      }, pNo = "enable-run-everything", mNo = "use-safer-mode", gNo = "cancel", fNo = "leave-ask-every-time", vNo = "Ask Every Time will disappear from this menu after you switch away from it. Allowlist auto-runs tools that are already in your allowlist, including MCP tools. If you want every shell command to keep asking for approval, keep your shell allowlist empty. With an empty shell allowlist, shell commands still ask every time and Cursor skips shell allowlist parsing.";
    }
  }),
  uUh,
  _No,
  wTt,
  bNo = W({
    "appLayoutContextKeys.js"() {
      "use strict";

      I(), dn(), uUh = "cursor.browserTabEnabled", _No = new Mt(uUh, !1, "Whether the browser tab is enabled"), wTt = he.equals(_No.key, !0);
    }
  });
function gye(e) {
  return "type" in e && e.type === "folder";
}
var dUh,
  hUh,
  CTt,
  GI,
  FKt = W({
    "browserAutomationService.js"() {
      "use strict";

      I(), PM(), Ct(), we(), Ya(), eo(), wi(), dn(), Mn(), nt(), tr(), Vn(), mc(), Nd(), bNo(), dUh = Pe.object({
        url: Pe.string().min(1),
        title: Pe.string().catch(""),
        favicon: Pe.string().catch(""),
        visitCount: Pe.number().catch(1),
        lastVisited: Pe.number().catch(0)
      }), hUh = Pe.array(dUh), CTt = Zu("browserAutomationService"), GI = class extends Ee {
        constructor(e, t, n, i, r, s) {
          super(), this.commandService = e, this.notificationService = t, this.storageService = n, this.extensionService = i, this.contextKeyService = r, this.lifecycleService = s, this._onNavigateRequest = this._register(new be()), this.onNavigateRequest = this._onNavigateRequest.event, this._onDevToolsRequest = this._register(new be()), this.onDevToolsRequest = this._onDevToolsRequest.event, this._pendingDevToolsRequest = !1, this._onDidAddBookmark = this._register(new be()), this.onDidAddBookmark = this._onDidAddBookmark.event, this._onDidRemoveBookmark = this._register(new be()), this.onDidRemoveBookmark = this._onDidRemoveBookmark.event, this._onDidReorderBookmarks = this._register(new be()), this.onDidReorderBookmarks = this._onDidReorderBookmarks.event, this._onDidChangeBookmarkBar = this._register(new be()), this.onDidChangeBookmarkBar = this._onDidChangeBookmarkBar.event, this._onDidChangeBookmarkBarVisible = this._register(new be()), this.onDidChangeBookmarkBarVisible = this._onDidChangeBookmarkBarVisible.event, this._onDidChangeHistory = this._register(new be()), this.onDidChangeHistory = this._onDidChangeHistory.event, this._settableEnabled = Qo("BrowserAutomationService.enabled", !0), this.enabled = this._settableEnabled, this._enabledContextKey = _No.bindTo(this.contextKeyService), this._enabledContextKey.set(this._settableEnabled.get()), this.tabState = Qo("BrowserAutomationService.tabState", void 0);
        }
        getStorageKey(e, t) {
          return e ? `browserAutomation.${e}.${t}` : `browserAutomation.${t}`;
        }
        getLastUrl(e) {
          return this.storageService.get(this.getStorageKey(e, "lastUrl"), 1);
        }
        saveLastUrl(e, t) {
          this.storageService.store(this.getStorageKey(t, "lastUrl"), e, 1, 1);
        }
        getSavedZoomLevel(e) {
          const t = this.storageService.getNumber(this.getStorageKey(e, "zoomLevel"), 1);
          return t !== void 0 ? t : void 0;
        }
        saveZoomLevel(e, t) {
          this.storageService.store(this.getStorageKey(t, "zoomLevel"), e, 1, 1);
        }
        getHostZoomLevel(e) {
          const t = this.storageService.get(GI.STORAGE_KEY_HOST_ZOOM, 0);
          if (t) try {
            const n = JSON.parse(t);
            return typeof n[e] == "number" ? n[e] : void 0;
          } catch {
            return;
          }
        }
        saveHostZoomLevel(e, t) {
          const n = this.storageService.get(GI.STORAGE_KEY_HOST_ZOOM, 0);
          let i = {};
          if (n) try {
            i = JSON.parse(n);
          } catch {
            i = {};
          }
          t === 0 ? delete i[e] : i[e] = t, this.storageService.store(GI.STORAGE_KEY_HOST_ZOOM, JSON.stringify(i), 0, 1);
        }
        getBookmarkBarItems(e = 1) {
          const t = this.storageService.get(GI.STORAGE_KEY_BOOKMARKS, e);
          if (!t) return [];
          try {
            const n = JSON.parse(t);
            return Array.isArray(n) ? n : [];
          } catch {
            return [];
          }
        }
        saveBookmarkBarItems(e, t = 1) {
          this.saveItems(e, t), this._onDidChangeBookmarkBar.fire();
        }
        createBookmarkFolder(e, t = 1) {
          return {
            type: "folder",
            id: zn(),
            name: e,
            children: []
          };
        }
        getBookmarks(e = 1) {
          const t = this.getBookmarkBarItems(e),
            n = [];
          for (const i of t) gye(i) ? n.push(...i.children) : n.push(i);
          return n;
        }
        addBookmark(e, t, n, i, r = 1) {
          const s = this.getBookmarkBarItems(r);
          if (this.getBookmarks(r).findIndex(c => c.url === e) === -1) {
            const c = {
              url: e,
              title: t,
              favicon: n,
              timestamp: Date.now(),
              customName: i
            };
            s.push(c), this.saveItems(s, r), this._onDidAddBookmark.fire(c), this._onDidChangeBookmarkBar.fire();
          }
        }
        removeBookmark(e, t = 1) {
          const n = this.getBookmarkBarItems(t);
          let i = !1;
          const r = n.filter(s => !gye(s) && s.url === e ? (i = !0, !1) : !0).map(s => {
            if (gye(s)) {
              const o = s.children.filter(a => a.url !== e);
              if (o.length !== s.children.length) return i = !0, {
                ...s,
                children: o
              };
            }
            return s;
          });
          i && (this.saveItems(r, t), this._onDidRemoveBookmark.fire(e), this._onDidChangeBookmarkBar.fire());
        }
        reorderBookmarks(e, t = 1) {
          const i = this.getBookmarkBarItems(t).filter(gye),
            r = new Set();
          for (const a of i) for (const c of a.children) r.add(c.url);
          const s = e.filter(a => !r.has(a.url)),
            o = [...s, ...i];
          this.saveItems(o, t), this._onDidReorderBookmarks.fire(s);
        }
        isBookmarked(e, t = 1) {
          return this.getBookmarkBarItems(t).some(i => gye(i) ? i.children.some(r => r.url === e) : i.url === e);
        }
        renameBookmark(e, t, n = 1) {
          const i = this.getBookmarkBarItems(n);
          let r;
          const s = i.map(o => {
            if (!gye(o) && o.url === e) return r = {
              ...o,
              customName: t
            }, r;
            if (gye(o)) {
              const a = o.children.map(c => c.url === e ? (r = {
                ...c,
                customName: t
              }, r) : c);
              if (r) return {
                ...o,
                children: a
              };
            }
            return o;
          });
          r && (this.saveItems(s, n), this._onDidAddBookmark.fire(r), this._onDidChangeBookmarkBar.fire());
        }
        moveBookmarkToFolder(e, t, n, i = 0) {
          const r = this.getBookmarkBarItems(i),
            {
              items: s,
              bookmark: o,
              sourceFolderId: a,
              sourceChildIndex: c
            } = this.findAndRemoveBookmark(r, e);
          if (!o || n !== void 0 && a === t && c === n) return;
          let l = !1;
          const u = s.map(h => {
            if (gye(h) && h.id === t) {
              const p = [...h.children];
              if (n !== void 0) {
                let g = n;
                a === t && c !== void 0 && c < g && g--, p.splice(Math.min(g, p.length), 0, o);
              } else p.push(o);
              return l = !0, {
                ...h,
                children: p
              };
            }
            return h;
          });
          l && this.saveBookmarkBarItems(u, i);
        }
        moveBookmarkToBarAt(e, t, n = 0) {
          const i = this.getBookmarkBarItems(n),
            {
              items: r,
              bookmark: s
            } = this.findAndRemoveBookmark(i, e);
          if (!s) return;
          const o = i.findIndex(l => !gye(l) && l.url === e);
          let a = t;
          o >= 0 && o < t && a--;
          const c = [...r];
          c.splice(Math.min(a, c.length), 0, s), this.saveBookmarkBarItems(c, n);
        }
        reorderBarItem(e, t, n = 0) {
          if (e === t || e + 1 === t) return;
          const i = this.getBookmarkBarItems(n);
          if (e < 0 || e >= i.length) return;
          const r = [...i],
            [s] = r.splice(e, 1),
            o = t > e ? t - 1 : t;
          r.splice(o, 0, s), this.saveBookmarkBarItems(r, n);
        }
        renameFolder(e, t, n = 0) {
          const i = this.getBookmarkBarItems(n);
          let r = !1;
          const s = i.map(o => gye(o) && o.id === e ? (r = !0, {
            ...o,
            name: t
          }) : o);
          r && this.saveBookmarkBarItems(s, n);
        }
        deleteFolder(e, t = 0) {
          const n = this.getBookmarkBarItems(t),
            i = [];
          for (const r of n) gye(r) && r.id === e ? i.push(...r.children) : i.push(r);
          this.saveBookmarkBarItems(i, t);
        }
        findAndRemoveBookmark(e, t) {
          let n, i, r;
          const s = [];
          for (const o of e) if (!gye(o)) o.url === t ? n = o : s.push(o);else {
            const a = [];
            for (let c = 0; c < o.children.length; c++) {
              const l = o.children[c];
              l.url === t ? (n = l, i = o.id, r = c) : a.push(l);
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
        saveItems(e, t) {
          this.storageService.store(GI.STORAGE_KEY_BOOKMARKS, JSON.stringify(e), t, 1);
        }
        getIsBookmarkBarVisible(e = 0) {
          return this.storageService.getBoolean(GI.STORAGE_KEY_BOOKMARK_BAR_VISIBLE, e, !1);
        }
        setIsBookmarkBarVisible(e, t = 0) {
          this.storageService.store(GI.STORAGE_KEY_BOOKMARK_BAR_VISIBLE, e, t, 1), this._onDidChangeBookmarkBarVisible.fire();
        }
        getHistory() {
          const e = this.storageService.get(GI.STORAGE_KEY_HISTORY, 0);
          if (!e) return [];
          try {
            const t = hUh.safeParse(JSON.parse(e));
            return t.success ? t.data.filter(n => n.url.length <= GI.MAX_HISTORY_URL_LENGTH).map(n => ({
              ...n,
              title: n.title.slice(0, GI.MAX_HISTORY_TITLE_LENGTH),
              favicon: n.favicon.length <= GI.MAX_HISTORY_FAVICON_LENGTH ? n.favicon : ""
            })) : [];
          } catch {
            return [];
          }
        }
        addHistoryEntry(e, t, n) {
          if (!e || e.length > GI.MAX_HISTORY_URL_LENGTH) return;
          const i = (t || e).slice(0, GI.MAX_HISTORY_TITLE_LENGTH),
            r = n.length <= GI.MAX_HISTORY_FAVICON_LENGTH ? n : "",
            s = this.getHistory(),
            o = s.findIndex(a => a.url === e);
          if (o !== -1) {
            const a = s[o];
            a.visitCount += 1, a.lastVisited = Date.now(), t && (a.title = i), n && (a.favicon = r), s.splice(o, 1), s.unshift(a);
          } else {
            const a = {
              url: e,
              title: i,
              favicon: r,
              visitCount: 1,
              lastVisited: Date.now()
            };
            s.unshift(a);
          }
          s.length > GI.MAX_HISTORY_ENTRIES && (s.sort((a, c) => c.lastVisited - a.lastVisited), s.length = GI.MAX_HISTORY_ENTRIES), this.storageService.store(GI.STORAGE_KEY_HISTORY, JSON.stringify(s), 0, 1), this._onDidChangeHistory.fire();
        }
        removeHistoryEntry(e) {
          const t = this.getHistory(),
            n = t.filter(i => i.url !== e);
          n.length !== t.length && (this.storageService.store(GI.STORAGE_KEY_HISTORY, JSON.stringify(n), 0, 1), this._onDidChangeHistory.fire());
        }
        clearHistory() {
          this.storageService.store(GI.STORAGE_KEY_HISTORY, JSON.stringify([]), 0, 1), this._onDidChangeHistory.fire();
        }
        clearLastUrls() {
          const e = ".lastUrl";
          for (const t of this.storageService.keys(1, 1)) t.startsWith("browserAutomation.") && t.endsWith(e) && this.storageService.remove(t, 1);
        }
        requestNavigation(e, t) {
          this._onNavigateRequest.fire({
            url: e,
            targetBrowserId: t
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
      }, GI.STORAGE_KEY_LAST_URL = "browserAutomation.lastUrl", GI.STORAGE_KEY_ZOOM_LEVEL = "browserAutomation.zoomLevel", GI.STORAGE_KEY_HOST_ZOOM = "browserAutomation.hostZoomLevels", GI.STORAGE_KEY_BOOKMARKS = "browserAutomation.bookmarks", GI.STORAGE_KEY_HISTORY = "browserAutomation.history", GI.STORAGE_KEY_BOOKMARK_BAR_VISIBLE = "browserAutomation.bookmarkBarVisible", GI.MAX_HISTORY_ENTRIES = 500, GI.MAX_HISTORY_URL_LENGTH = 2048, GI.MAX_HISTORY_TITLE_LENGTH = 1024, GI.MAX_HISTORY_FAVICON_LENGTH = 4096, GI = re([C(0, Wn), C(1, pi), C(2, _n), C(3, Ua), C(4, Tn), C(5, Ed)], GI), un(CTt, GI, 1, 1);
    }
  }),
  _z,
  N1,
  pUh,
  f9,
  tj = W({
    "configurationResolver.js"() {
      "use strict";

      I(), ii(), nt(), _z = vn("configurationResolverService"), N1 = (e => (e.Unknown = "unknown", e.Env = "env", e.Config = "config", e.Command = "command", e.Input = "input", e.ExtensionInstallFolder = "extensionInstallFolder", e.WorkspaceFolder = "workspaceFolder", e.Cwd = "cwd", e.WorkspaceFolderBasename = "workspaceFolderBasename", e.UserHome = "userHome", e.LineNumber = "lineNumber", e.ColumnNumber = "columnNumber", e.SelectedText = "selectedText", e.File = "file", e.FileWorkspaceFolder = "fileWorkspaceFolder", e.FileWorkspaceFolderBasename = "fileWorkspaceFolderBasename", e.RelativeFile = "relativeFile", e.RelativeFileDirname = "relativeFileDirname", e.FileDirname = "fileDirname", e.FileExtname = "fileExtname", e.FileBasename = "fileBasename", e.FileBasenameNoExtension = "fileBasenameNoExtension", e.FileDirnameBasename = "fileDirnameBasename", e.ExecPath = "execPath", e.ExecInstallFolder = "execInstallFolder", e.PathSeparator = "pathSeparator", e.PathSeparatorAlias = "/", e))(N1 || {}), pUh = Object.values(N1).filter(e => typeof e == "string"), f9 = class extends $T {
        constructor(e, t) {
          super(t), this.variable = e;
        }
      };
    }
  }),
  yNo,
  fye,
  TTt = W({
    "configurationResolverExpression.js"() {
      "use strict";

      I(), Ag(), qn(), yNo = class LUa {
        constructor(t) {
          this.locations = new Map(), typeof t == "string" ? (this.stringRoot = !0, this.root = {
            value: t
          }) : (this.stringRoot = !1, this.root = structuredClone(t));
        }
        static parse(t) {
          if (t instanceof LUa) return t;
          const n = new LUa(t);
          return n.applyPlatformSpecificKeys(), n.parseObject(n.root), n;
        }
        applyPlatformSpecificKeys() {
          const t = this.root,
            n = Ho ? "windows" : Di ? "osx" : ff ? "linux" : void 0;
          n === void 0 || !t || typeof t != "object" || !t.hasOwnProperty(n) || (Object.keys(t[n]).forEach(i => t[i] = t[n][i]), delete t.windows, delete t.osx, delete t.linux);
        }
        parseVariable(t, n) {
          if (t[n] !== "$" || t[n + 1] !== "{") return;
          let i = n + 2,
            r = 1;
          for (; i < t.length;) {
            if (t[i] === "{") r++;else if (t[i] === "}" && (r--, r === 0)) break;
            i++;
          }
          if (r !== 0) return;
          const s = t.slice(n, i + 1),
            o = t.substring(n + 2, i),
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
        parseObject(t) {
          if (!(typeof t != "object" || t === null)) {
            if (Array.isArray(t)) {
              for (let n = 0; n < t.length; n++) {
                const i = t[n];
                typeof i == "string" ? this.parseString(t, n, i) : this.parseObject(i);
              }
              return;
            }
            for (const [n, i] of Object.entries(t)) typeof i == "string" ? this.parseString(t, n, i) : this.parseObject(i);
          }
        }
        parseString(t, n, i) {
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
                object: t,
                propertyName: n
              }), this.locations.set(o.replacement.id, a), r = o.end + 1;
            } else r = s + 2;
          }
        }
        unresolved() {
          return ba.map(ba.filter(this.locations.values(), t => t.resolved === void 0), t => t.replacement);
        }
        resolved() {
          return ba.map(ba.filter(this.locations.values(), t => !!t.resolved), t => [t.replacement, t.resolved]);
        }
        resolve(t, n) {
          typeof n != "object" && (n = {
            value: String(n)
          });
          const i = this.locations.get(t.id);
          if (i) {
            if (n.value !== void 0) for (const {
              object: r,
              propertyName: s
            } of i.locations || []) {
              const o = r[s].replaceAll(t.id, n.value);
              r[s] = o;
            }
            i.resolved = n;
          }
        }
        toObject() {
          return this.stringRoot ? this.root.value : this.root;
        }
      }, yNo.VARIABLE_LHS = "${", fye = yNo;
    }
  });
function mUh(e) {
  return e.checkFeatureGate(gUh, {
    disableExposureLog: !0
  });
}
var gUh,
  fUh = W({
    "triggersNamingGate.js"() {
      "use strict";

      I(), gUh = "glass_triggers_naming";
    }
  }),
  vUh = W({
    "parse.js"() {
      I(), p8();
    }
  });
function l_(e) {
  return wzs(yUh, e);
}
function BKt(e) {
  return jzs(kNo, e);
}
function zN_(e) {
  return Vzs(SUh, e);
}
function UKt(e) {
  return qzs(kUh, e);
}
function isr() {
  return zzs(wUh);
}
function KN_(e) {
  return Kzs(CUh, e);
}
function ZNe(e, t) {
  return new TUh({
    type: "array",
    element: e,
    ...qd(t)
  });
}
function eI(e, t) {
  const n = {
    type: "object",
    shape: e ?? {},
    ...qd(t)
  };
  return new osr(n);
}
function YN_(e, t) {
  return new osr({
    type: "object",
    shape: e,
    catchall: KN_(),
    ...qd(t)
  });
}
function _Uh(e, t) {
  return new osr({
    type: "object",
    shape: e,
    catchall: isr(),
    ...qd(t)
  });
}
function XN_(e, t) {
  return new EUh({
    type: "union",
    options: e,
    ...qd(t)
  });
}
function SNo(e, t, n) {
  return new IUh({
    type: "union",
    options: t,
    discriminator: e,
    ...qd(n)
  });
}
function rsr(e, t, n) {
  return new xUh({
    type: "record",
    keyType: e,
    valueType: t,
    ...qd(n)
  });
}
function ETt(e, t) {
  const n = Array.isArray(e) ? Object.fromEntries(e.map(i => [i, i])) : e;
  return new AUh({
    type: "enum",
    entries: n,
    ...qd(t)
  });
}
function vye(e, t) {
  return new RUh({
    type: "literal",
    values: Array.isArray(e) ? e : [e],
    ...qd(t)
  });
}
function ZN_(e) {
  return new MUh({
    type: "transform",
    transform: e
  });
}
function vL(e) {
  return new DUh({
    type: "optional",
    innerType: e
  });
}
function ssr(e) {
  return new PUh({
    type: "optional",
    innerType: e
  });
}
function QN_(e) {
  return new LUh({
    type: "nullable",
    innerType: e
  });
}
function JN_(e) {
  return vL(QN_(e));
}
function e2_(e, t) {
  return new NUh({
    type: "catch",
    innerType: e,
    catchValue: typeof t == "function" ? t : () => t
  });
}
function t2_(e, t) {
  return new OUh({
    type: "pipe",
    in: e,
    out: t
  });
}
function bUh(e, t = {}) {
  return Qzs(FUh, e, t);
}
var $8,
  yUh,
  kNo,
  SUh,
  kUh,
  wUh,
  CUh,
  TUh,
  osr,
  EUh,
  IUh,
  xUh,
  AUh,
  RUh,
  MUh,
  DUh,
  PUh,
  LUh,
  NUh,
  OUh,
  FUh,
  wNo = W({
    "schemas.js"() {
      I(), p8(), Pv(), vUh(), $8 = ko("ZodMiniType", (e, t) => {
        if (!e._zod) throw new Error("Uninitialized schema in ZodMiniType.");
        wS.init(e, t), e.def = t, e.type = t.type, e.parse = (n, i) => mPn(e, n, i, {
          callee: e.parse
        }), e.safeParse = (n, i) => fPn(e, n, i), e.parseAsync = async (n, i) => gPn(e, n, i, {
          callee: e.parseAsync
        }), e.safeParseAsync = async (n, i) => n7i(e, n, i), e.check = (...n) => e.clone({
          ...t,
          checks: [...(t.checks ?? []), ...n.map(i => typeof i == "function" ? {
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
        }), e.with = e.check, e.clone = (n, i) => ahe(e, n, i), e.brand = () => e, e.register = (n, i) => (n.add(e, i), e), e.apply = n => n(e);
      }), yUh = ko("ZodMiniString", (e, t) => {
        Ukt.init(e, t), $8.init(e, t);
      }), kNo = ko("ZodMiniNumber", (e, t) => {
        bPn.init(e, t), $8.init(e, t);
      }), SUh = ko("ZodMiniNumberFormat", (e, t) => {
        y7i.init(e, t), kNo.init(e, t);
      }), kUh = ko("ZodMiniBoolean", (e, t) => {
        yPn.init(e, t), $8.init(e, t);
      }), wUh = ko("ZodMiniUnknown", (e, t) => {
        k7i.init(e, t), $8.init(e, t);
      }), CUh = ko("ZodMiniNever", (e, t) => {
        w7i.init(e, t), $8.init(e, t);
      }), TUh = ko("ZodMiniArray", (e, t) => {
        C7i.init(e, t), $8.init(e, t);
      }), osr = ko("ZodMiniObject", (e, t) => {
        T7i.init(e, t), $8.init(e, t), wC(e, "shape", () => t.shape);
      }), EUh = ko("ZodMiniUnion", (e, t) => {
        zHt.init(e, t), $8.init(e, t);
      }), IUh = ko("ZodMiniDiscriminatedUnion", (e, t) => {
        E7i.init(e, t), $8.init(e, t);
      }), xUh = ko("ZodMiniRecord", (e, t) => {
        x7i.init(e, t), $8.init(e, t);
      }), AUh = ko("ZodMiniEnum", (e, t) => {
        A7i.init(e, t), $8.init(e, t), e.options = Object.values(t.entries);
      }), RUh = ko("ZodMiniLiteral", (e, t) => {
        R7i.init(e, t), $8.init(e, t);
      }), MUh = ko("ZodMiniTransform", (e, t) => {
        M7i.init(e, t), $8.init(e, t);
      }), DUh = ko("ZodMiniOptional", (e, t) => {
        SPn.init(e, t), $8.init(e, t);
      }), PUh = ko("ZodMiniExactOptional", (e, t) => {
        D7i.init(e, t), $8.init(e, t);
      }), LUh = ko("ZodMiniNullable", (e, t) => {
        P7i.init(e, t), $8.init(e, t);
      }), NUh = ko("ZodMiniCatch", (e, t) => {
        L7i.init(e, t), $8.init(e, t);
      }), OUh = ko("ZodMiniPipe", (e, t) => {
        N7i.init(e, t), $8.init(e, t);
      }), FUh = ko("ZodMiniCustom", (e, t) => {
        F7i.init(e, t), $8.init(e, t);
      });
    }
  }),
  n2_ = W({
    "checks.js"() {
      I(), p8();
    }
  }),
  BUh = W({
    "iso.js"() {
      I(), p8(), wNo();
    }
  }),
  i2_ = W({
    "coerce.js"() {
      I(), p8(), wNo();
    }
  }),
  UUh = W({
    "external.js"() {
      I(), p8(), vUh(), wNo(), n2_(), p8(), EPn(), _zs(), BUh(), BUh(), i2_();
    }
  }),
  Jit = W({
    "index.js"() {
      I(), UUh(), UUh();
    }
  });
function r2_(e) {
  const t = CNo.safeParse(e);
  return t.success ? t.data : void 0;
}
function asr(e) {
  if (e === void 0 || e.trim() === "") return {};
  const t = VUh(e);
  if (!csr(t) || !csr(t.mcpServers)) throw new g4n("not_an_object", "Expected an object with a mcpServers field.");
  return Object.fromEntries(Object.entries(t.mcpServers).map(([n, i]) => [n, qUh(n, i)]));
}
function s2_(e) {
  return JSON.stringify({
    mcpServers: e
  }, null, 2);
}