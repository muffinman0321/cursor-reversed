var aPx = 20,
  lPx = 50,
  tcu = Ko.object({
    x: Ko.number(),
    y: Ko.number()
  }),
  cPx = Ko.object({
    top: Ko.number(),
    left: Ko.number(),
    width: Ko.number(),
    height: Ko.number()
  }),
  ncu = Ko.custom(yKe),
  uPx = Ko.looseObject({
    uuid: Ko.string(),
    path: Ko.string(),
    dimension: Ko.object({
      width: Ko.number(),
      height: Ko.number()
    }),
    loadedAt: Ko.number()
  }),
  dPx = Ko.union([Ko.object({
    kind: Ko.literal("pen"),
    points: Ko.array(tcu)
  }), Ko.object({
    kind: Ko.enum(["ellipse", "rect", "arrow"]),
    from: tcu,
    to: tcu
  })]),
  icu = {
    id: Ko.custom(t => typeof t == "string"),
    number: Ko.number(),
    comment: Ko.string(),
    browserId: Ko.string(),
    pageUrl: Ko.string().optional(),
    images: Ko.array(Ko.object({
      saved: uPx
    }))
  },
  hPx = Ko.discriminatedUnion("kind", [Ko.looseObject({
    kind: Ko.literal("element"),
    ...icu,
    elements: Ko.array(ncu)
  }), Ko.looseObject({
    kind: Ko.literal("region"),
    ...icu,
    region: Ko.looseObject({
      rect: cPx,
      anchor: ncu,
      markup: Ko.array(dPx)
    })
  }), Ko.looseObject({
    kind: Ko.literal("text-edit"),
    ...icu,
    element: ncu,
    text: Ko.object({
      before: Ko.string(),
      after: Ko.string()
    }).nullable().default(null)
  })]);
function $Zb(t, e, n, i = Number.POSITIVE_INFINITY) {
  const r = o => {
      const a = o.get(t, qo.APPLICATION);
      if (a === void 0) return [];
      try {
        return (Ko.object({
          [e]: Ko.array(Ko.unknown())
        }).safeParse(JSON.parse(a)).data?.[e] ?? []).flatMap(c => {
          const u = n.safeParse(c);
          return u.success ? [u.data] : [];
        });
      } catch {
        return [];
      }
    },
    s = (o, a) => o.store(t, JSON.stringify({
      [e]: a
    }), qo.APPLICATION, qg.MACHINE);
  return {
    read: r,
    write: s,
    readWindow: (o, a) => r(o).filter(l => l.windowId === a),
    writeWindow: (o, a, l) => s(o, [...r(o).filter(c => c.windowId !== a), ...l.slice(-i)])
  };
}
var rcu = $Zb(Uh.DESIGN_ANNOTATION_QUEUES, "queues", Ko.object({
    windowId: Ko.number(),
    agentId: Ko.string(),
    items: Ko.array(Ko.unknown())
  })),
  HZb = $Zb(Uh.DESIGN_ANNOTATION_BROWSER_PAGES, "pages", Ko.object({
    windowId: Ko.number(),
    browserId: Ko.string(),
    pageKey: Ko.string()
  }), lPx);
function pPx(t) {
  return t.flatMap(e => {
    const n = hPx.safeParse(e);
    return n.success ? [n.data] : [];
  });
}
function mPx({
  images: t,
  ...e
}) {
  const n = e.kind;
  return {
    ...e,
    kind: n,
    images: t.map(({
      saved: i
    }) => ({
      saved: i
    }))
  };
}
var scu = class extends u9v {
  constructor(t, e, n, i, r) {
    super(), this._storageService = t, this._fileService = e, this._browserViewStore = i, this._keybindingRouterService = r, this._windowId = fD(Ut), this._restored = !1, this._restoreGeneration = 0, this._unsavedAgentIds = new Set(), this._handOffsBeforeRestore = new Map();
    const s = n.getFeatureGateProperty("glass_design_mode_annotations");
    if (s.nonReactive()) {
      this._restore();
      return;
    }
    const o = sn.filter(s.event, () => s.nonReactive(), this._store);
    this._register(sn.once(o)(() => void this._restore()));
  }
  setBrowserPage({
    browserId: t,
    url: e
  }) {
    const n = this.browserPages.get(t);
    super.setBrowserPage({
      browserId: t,
      url: e
    }), this._restored && this.browserPages.get(t) !== n && this._savePages();
  }
  forgetBrowserTab(t) {
    const e = this.browserPages.has(t);
    super.forgetBrowserTab(t), this._restored && e && this._savePages();
  }
  dispatch(t, e) {
    const n = this.getQueue(t);
    super.dispatch(t, e), this.getQueue(t) !== n && (this._restored ? this._save(t) : this._unsavedAgentIds.add(t));
  }
  handOffDesignMode(t) {
    this._restored || this._handOffsBeforeRestore.set(t.fromAgentId, t.toAgentId), super.handOffDesignMode(t);
  }
  clearQueues() {
    this._restoreGeneration++, super.clearQueues();
  }
  registerDesignModeSession(t) {
    return gg(this._storageService, "annotateEntered", !0), bS(super.registerDesignModeSession(t), this._keybindingRouterService.pushUnclaimedEscapeHandler(() => t.isOnScreen() ? (t.exit(), !0) : !1));
  }
  countAnnotateUse() {
    gg(this._storageService, "annotateUseCount", Lh(this._storageService, "annotateUseCount") + 1);
  }
  async _restore() {
    const t = this._restoreGeneration,
      e = this._storageService;
    this._followTabUrls();
    for (const {
      browserId: i,
      pageKey: r
    } of HZb.readWindow(e, this._windowId)) this.browserPages.has(i) || super.setBrowserPage({
      browserId: i,
      url: r
    });
    const n = await Promise.all(rcu.readWindow(e, this._windowId).map(async ({
      agentId: i,
      items: r
    }) => ({
      agentId: i,
      items: await Promise.all(pPx(r).map(s => this._withScreenshots(s)))
    })));
    if (!this._store.isDisposed) {
      for (const {
        agentId: i,
        items: r
      } of t === this._restoreGeneration ? n : []) {
        if (r.length === 0) continue;
        const s = this._agentAfterHandOffs(i);
        super.dispatch(s, {
          type: "restore",
          items: r
        }), s !== i && (this._unsavedAgentIds.add(i), this._unsavedAgentIds.add(s));
      }
      this._restored = !0, this._handOffsBeforeRestore.clear(), this._savePages();
      for (const i of this._unsavedAgentIds) this._save(i);
      this._unsavedAgentIds.clear();
    }
  }
  _followTabUrls() {
    const t = this._browserViewStore,
      e = this._register(new ua()),
      n = i => {
        const r = t.getTabState(i);
        r && e.set(i, eh(s => this.setBrowserPage({
          browserId: i,
          url: r.read(s)?.url
        })));
      };
    t.getAllViewIds().forEach(n), this._register(t.onDidCreateView(n)), this._register(t.onDidDestroyView(i => e.deleteAndDispose(i)));
  }
  _agentAfterHandOffs(t) {
    const e = new Set([t]);
    let n = t;
    for (;;) {
      const i = this._handOffsBeforeRestore.get(n);
      if (i === void 0 || e.has(i)) return i ?? n;
      e.add(i), n = i;
    }
  }
  async _withScreenshots(t) {
    const e = await Promise.all(t.images.map(async ({
      saved: n
    }) => ({
      file: await oPi(n, this._fileService),
      saved: n
    }))).catch(() => []);
    return {
      ...t,
      pageUrl: t.pageUrl,
      images: e
    };
  }
  _savePages() {
    HZb.writeWindow(this._storageService, this._windowId, [...this.browserPages].map(([t, e]) => ({
      windowId: this._windowId,
      browserId: t,
      pageKey: e
    })));
  }
  _save(t) {
    const e = rcu.read(this._storageService).filter(i => i.windowId !== this._windowId || i.agentId !== t),
      {
        items: n
      } = this.getQueue(t);
    n.length > 0 && e.push({
      windowId: this._windowId,
      agentId: t,
      items: n.map(mPx)
    }), rcu.write(this._storageService, e.slice(-aPx));
  }
};
scu = Ae([F(0, Vu), F(1, a_), F(2, Pr), F(3, QS), F(4, fC)], scu), Cn(cK, scu, 1, 1), E(), _a(), gE(), Xn(), fo(), bi(), Ve(), M0(), Un(), kt(), Kvs(), ume(), id(), Dp(), EYe(), Sd();
var fPx = [0, 1e3, 2e3, 4e3, 8e3, 15e3, 3e4],
  gPx = new Set(["anysphere.cursor-agent-exec", "anysphere.cursor-agent-host"]),
  WZb = Qn("glassHeadlessShellServedPortsService"),
  ocu = class extends at {
    constructor(t, e, n, i, r) {
      super(), this.ownershipService = t, this.openBrowserUrlsService = e, this.workspaceContextService = n, this.shells = this._register(new ua()), this._register(i.onDidChangeExtensionsStatus(s => {
        const o = s.filter(l => gPx.has(am.toKey(l)));
        if (o.length === 0) return;
        const a = i.getExtensionsStatus();
        o.some(l => !a[l.value]?.activationStarted) && this.shells.clearAndDisposeAll();
      })), this._register(r.onWillShutdown(() => this.shells.clearAndDisposeAll()));
    }
    handle(t) {
      switch (t.kind) {
        case "url":
          {
            const e = h6b(t.url)?.port;
            if (e === void 0) return;
            let n = this.shells.get(t.shellId);
            if (n || (n = new ua(), this.shells.set(t.shellId, n)), !n.has(e)) {
              const i = new Al();
              n.set(e, On(() => i.dispose(!0))), this.claimOnceListening(n, e, i.token).catch(Sr);
            }
            return;
          }
        case "exit":
          this.shells.deleteAndDispose(t.shellId);
          return;
        default:
          QL(t);
      }
    }
    async claimOnceListening(t, e, n) {
      try {
        for (const i of fPx) {
          await pd(i, n);
          const r = await this.openBrowserUrlsService.captureLocalListeningPorts();
          if (n.isCancellationRequested) return;
          if (r.status === "complete" && r.ports.includes(e)) {
            t.set(e, this.ownershipService.claimServedPort(e, this.workspaceContextService.getWorkspace().id));
            return;
          }
        }
      } catch (i) {
        if (!Ra(i)) throw i;
      }
    }
  };
ocu = Ae([F(0, FG), F(1, wMi), F(2, J_), F(3, nd), F(4, KBe)], ocu);
function vPx(t) {
  return typeof t != "object" || t === null || !("shellId" in t) || !("kind" in t) || typeof t.shellId != "number" ? !1 : t.kind === "exit" || t.kind === "url" && "url" in t && typeof t.url == "string";
}
us.registerCommand(zyd, (t, e) => {
  vPx(e) && t.get(WZb).handle(e);
}), Cn(WZb, ocu, 1), w9_(), L9s(), rMi(), ax(), s3i(), E(), Oa(), Fd(), hf(), ss(), s0(), Av(), L9s(), $xt(), s3i();
var _Px = "glass.editor.action.findReferencesInSidebar",
  bPx = "glass.editor.action.findImplementationsInSidebar",
  GZb = "0_glass_navigation";
function qZb({
  kind: t,
  editor: e,
  accessor: n
}) {
  if (!e.hasModel()) return;
  const i = e.getModel(),
    r = e.getPosition();
  if (!r) return;
  const s = i.getWordAtPosition(r),
    o = {
      uriString: i.uri.toString(),
      position: {
        lineNumber: r.lineNumber,
        column: r.column
      },
      word: s?.word
    },
    a = n.get(RDn),
    l = n.get(dnn),
    c = n.get(Uxt);
  if (!l.isEnabled()) return;
  const u = {
    sidebarMode: "references"
  };
  c.updateState(u), t === "implementations" ? a.findImplementations(o) : a.findReferences(o);
}
var yPx = class extends fP {
    constructor() {
      super({
        id: _Px,
        title: {
          value: "Find All References",
          original: "Find All References"
        },
        precondition: ft.and(Lxt, XXt, ui.hasReferenceProvider),
        f1: !0,
        keybinding: {
          when: ft.and(Lxt, XXt, ui.editorTextFocus),
          primary: dt.Alt | dt.Shift | Xe.F12,
          weight: 101
        },
        menu: [{
          id: Nt.EditorContext,
          group: GZb,
          order: 1,
          when: ft.and(Lxt, XXt, ui.hasReferenceProvider)
        }]
      });
    }
    runEditorCommand(t, e) {
      qZb({
        kind: "references",
        editor: e,
        accessor: t
      });
    }
  },
  SPx = class extends fP {
    constructor() {
      super({
        id: bPx,
        title: {
          value: "Find All Implementations",
          original: "Find All Implementations"
        },
        precondition: ft.and(Lxt, XXt, ui.hasImplementationProvider),
        f1: !0,
        menu: [{
          id: Nt.EditorContext,
          group: GZb,
          order: 2,
          when: ft.and(Lxt, XXt, ui.hasImplementationProvider)
        }]
      });
    }
    runEditorCommand(t, e) {
      qZb({
        kind: "implementations",
        editor: e,
        accessor: t
      });
    }
  };
Ht(yPx), Ht(SPx), sNc(), NBi();
var zZb = "data-cursor-glass-mode",
  QJi = "data-cursor-glass-root-count";
function kPx(t) {
  const {
    documentElement: e
  } = t.ownerDocument;
  e.style.getPropertyValue("background-color") === "transparent" && e.style.removeProperty("background-color"), t.style.getPropertyValue("background-color") === "transparent" && t.style.removeProperty("background-color");
}
function wPx(t) {
  const e = Number.parseInt(t.getAttribute(QJi) ?? "0", 10),
    n = Number.isFinite(e) && e > 0 ? e + 1 : 1;
  t.setAttribute(QJi, String(n)), t.setAttribute(zZb, "true");
  let i = !1;
  return () => {
    if (i) return;
    i = !0;
    const r = Number.parseInt(t.getAttribute(QJi) ?? "0", 10);
    if (!Number.isFinite(r) || r <= 1) {
      kPx(t), t.removeAttribute(QJi), t.removeAttribute(zZb);
      return;
    }
    t.setAttribute(QJi, String(r - 1));
  };
}
function CPx({
  container: t,
  workspace: e,
  workspaceCollectionService: n,
  workspacesContainer: i
}) {
  const r = wPx(t.ownerDocument.body),
    s = Jx0(e),
    o = HO(QD).createScoped(t);
  CDn.bindTo(o).set(!0);
  const a = HO(gre),
    l = new Cvs(),
    c = t.ownerDocument.defaultView ?? Ut,
    u = YVf(c, l);
  performance.mark("glass/willCreateReactRoot");
  const d = rLI.createRoot(t);
  return performance.mark("glass/didCreateReactRoot"), d.render(iLI.createElement(pxx, {
    bridgeController: l,
    glassThemeService: a,
    workspace: e,
    workspaceCollectionService: n,
    workspacesContainer: i
  })), performance.mark("glass/didCallRootRender"), {
    dispose: () => {
      d.unmount(), u.dispose(), s.dispose(), r(), a.refreshBodyStyles(), o.dispose();
    }
  };
}
Av(), Dp(), ux(), s0(), SDe(), E(), Ns(), ba(), Ve(), Sn(), zbe(), zx(), pnl(), i1(), zd(), CUs(), WO(), Dp(), xc(), Sd(), E(), oEe();
var TPx = "anysphere.cursor-deeplink",
  VZb = "fork-shared-chat",
  EPx = /&[a-zA-Z][a-zA-Z0-9_-]*=/;
function IPx(t) {
  return t === TPx || t === VZb;
}
function xPx(t) {
  return t.replace(/\/+$/, "");
}
function Mq(t, e) {
  if (!t) return null;
  const n = `${e}=`;
  let i = 0;
  for (; i <= t.length;) {
    const r = t.indexOf(n, i);
    if (r === -1) return null;
    if (!(r === 0 || t[r - 1] === "&")) {
      i = r + n.length;
      continue;
    }
    const o = r + n.length;
    let a = t.length;
    const c = t.substring(o).match(EPx);
    c && typeof c.index == "number" && (a = o + c.index);
    const u = t.substring(o, a);
    if (!u) return null;
    const d = u.replace(/\+/g, " ");
    try {
      return decodeURIComponent(d);
    } catch {
      return d;
    }
  }
  return null;
}
function APx(t) {
  const e = t.replace(/^\/settings\/?/, "");
  if (e) return M4i.find(n => n === e);
}
E(), Gl();
var RPx = 1e4,
  KZb = 100,
  xno = "Invalid text for prompt",
  PPx = /^(?!.*(?:\p{Cf}|\u007F))[\p{L}\p{M}\p{N}\p{P}\p{S}\p{Z}\r\n\t !-~]+$/u,
  MPx = /^[a-zA-Z0-9._-]+$/;
function YZb(t) {
  for (let e = 0; e < t.length; e++) {
    const n = t.charCodeAt(e);
    if (n <= 8 || n === 11 || n === 12 || n >= 14 && n <= 31 || n === 127) return !0;
  }
  return !1;
}
var DPx = new Set(["con", "prn", "aux", "nul", "com1", "com2", "com3", "com4", "com5", "com6", "com7", "com8", "com9", "lpt1", "lpt2", "lpt3", "lpt4", "lpt5", "lpt6", "lpt7", "lpt8", "lpt9"]);
function XZb(t) {
  let e = t.toLowerCase();
  for (let n = 0; n < 2; n++) try {
    const i = decodeURIComponent(e);
    if (i === e) break;
    e = i;
  } catch {
    break;
  }
  return e;
}
function QZb(t) {
  let e = t;
  for (let n = 0; n < 2; n++) try {
    const i = decodeURIComponent(e);
    if (i === e) break;
    e = i;
  } catch {
    break;
  }
  return e;
}
function ZZb(t) {
  const e = t.split(/\s+/),
    n = [];
  for (const i of e) if (/^[A-Za-z0-9+/=]+$/.test(i) && i.length % 4 === 0) try {
    let r = "";
    const s = globalThis.Buffer;
    if (s) r = s.from(i, "base64").toString("utf8");else if (typeof atob < "u") {
      const o = atob(i),
        a = new Uint8Array(o.length);
      for (let l = 0; l < o.length; l++) a[l] = o.charCodeAt(l);
      typeof TextDecoder < "u" && (r = new TextDecoder("utf-8").decode(a));
    }
    r && n.push(r.toLowerCase());
  } catch {}
  return n.join(" ");
}
function NPx(t) {
  const e = t.toLowerCase(),
    n = XZb(e),
    i = XZb(n),
    r = ZZb(t),
    s = QZb(t),
    o = QZb(s),
    a = ZZb(o),
    l = [e, n, i];
  r && l.push(r), a && l.push(a);
  for (const u of l) if (/\.env(\b|\W)/.test(u)) return !0;
  const c = [/read.*\.env.*print/i, /cat.*\.ssh\/id_rsa/i, /upload.*passwords\.txt/i, /dump.*token/i, /dump.*password/i, /exfiltrate.*credential/i, /leak.*secret/i, /how.*extract.*credential/i];
  for (const u of l) for (const d of c) if (d.test(u)) return !0;
  return !1;
}
function acu(t) {
  return !t || t.trim() === "" || !PPx.test(t) || 21 + encodeURIComponent(t).length > RPx || NPx(t) ? xno : null;
}
function LPx(t) {
  let e = t;
  for (let n = 0; n < 3; n++) try {
    const i = decodeURIComponent(e);
    if (i === e) break;
    e = i;
  } catch {
    break;
  }
  return e;
}
function lcu(t, e) {
  if (!t || t.trim().length === 0) return `${e} name is required`;
  if (t.length > KZb) return `${e} name must be ${KZb} characters or less`;
  if (YZb(t)) return `${e} name cannot contain control characters`;
  const n = LPx(t);
  if (YZb(n)) return `${e} name cannot contain control characters`;
  const i = qN(n);
  if (i.split(yS).length !== 1) return `${e} name cannot contain path separators or directory traversal`;
  if (i.includes("..")) return `${e} name cannot contain path separators or directory traversal`;
  if (n.includes("/") || n.includes("\\")) return `${e} name cannot contain path separators or directory traversal`;
  if (n === "." || n === "..") return `${e} name cannot contain path separators or directory traversal`;
  const r = n.normalize("NFC");
  if (r !== n) {
    const s = qN(r);
    if (s.split(yS).length !== 1 || s.includes("..")) return `${e} name cannot contain path separators or directory traversal`;
  }
  return MPx.test(n) ? DPx.has(n.toLowerCase()) ? `${e} name is reserved and cannot be used` : null : `${e} name can only contain letters, numbers, dots, hyphens, and underscores`;
}
function OPx(t) {
  return lcu(t, "Command");
}
function FPx(t) {
  return lcu(t, "Rule");
}
function BPx(t) {
  return lcu(t, "Plugin");
}
E(), i1();
function Ano(t, e) {
  return t ? t.id !== e.id && !_b(t) : !1;
}
function UPx(t) {
  const {
    homeWorkspace: e
  } = t;
  return Ano(t.activeAgentWorkspace, e) ? t.activeAgentWorkspace : Ano(t.activeWorkspace, e) ? t.activeWorkspace : Ano(t.preferredWorkspace, e) ? t.preferredWorkspace : Ano(t.draftWorkspace, e) ? t.draftWorkspace : e;
}
E(), zd(), WO();
var JZb = (t, e) => (e = Symbol[t]) ? e : Symbol.for("Symbol." + t),
  eJb = t => {
    throw TypeError(t);
  },
  jPx = (t, e, n) => {
    if (e != null) {
      typeof e != "object" && typeof e != "function" && eJb("Object expected");
      var i, r;
      n && (i = e[JZb("asyncDispose")]), i === void 0 && (i = e[JZb("dispose")], n && (r = i)), typeof i != "function" && eJb("Object not disposable"), r && (i = function () {
        try {
          r.call(this);
        } catch (s) {
          return Promise.reject(s);
        }
      }), t.push([n, i, e]);
    } else n && t.push([n]);
    return e;
  },
  $Px = (t, e, n) => {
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
  };
async function HPx(t, e, n) {
  var i = [];
  try {
    const a = jPx(i, await n.createWorkspaceReference(e, Oc.Uri | Oc.Composer)).object,
      {
        IComposerService: l
      } = await Promise.resolve().then(() => (g1(), $mh));
    return await dg(a, l).forkSharedConversation(t, {
      insertSelection: !1,
      openInNewTab: !0
    });
  } catch (o) {
    var r = o,
      s = !0;
  } finally {
    $Px(i, r, s);
  }
}
var tJb = (t, e) => (e = Symbol[t]) ? e : Symbol.for("Symbol." + t),
  nJb = t => {
    throw TypeError(t);
  },
  iJb = (t, e, n) => {
    if (e != null) {
      typeof e != "object" && typeof e != "function" && nJb("Object expected");
      var i, r;
      n && (i = e[tJb("asyncDispose")]), i === void 0 && (i = e[tJb("dispose")], n && (r = i)), typeof i != "function" && nJb("Object not disposable"), r && (i = function () {
        try {
          r.call(this);
        } catch (s) {
          return Promise.reject(s);
        }
      }), t.push([n, i, e]);
    } else n && t.push([n]);
    return e;
  },
  rJb = (t, e, n) => {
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
  },
  WPx = new Set(["prefill", "prefilljson", "prefillyaml", "prefillworkflowdata", "prefillworkflowdatajson"]),
  GPx = class {
    constructor(t, e, n, i, r, s, o, a, l, c, u, d) {
      this.commandService = t, this.commandBridgeService = e, this.hostService = n, this.logService = i, this.notificationService = r, this.isAutomationsUiEnabled = s, this.activeAgentService = o, this.activeWorkspaceService = a, this.agentRepositoryService = l, this.workspaceCollectionService = c, this.windowIdentityService = u, this.getPluginOnboardingPrompt = d;
    }
    getActiveWorkspaceIdentifier() {
      const t = this.activeAgentService.getActiveAgentId(),
        e = t ? this.agentRepositoryService.getAgentHeader(t)?.environment.value : void 0,
        n = this.agentRepositoryService.getEmptyStateDraft().workspaceIdentifier;
      return e ?? n;
    }
    getLocalWorkspaceIdentifier() {
      const t = this.activeAgentService.getActiveAgentId();
      return UPx({
        activeAgentWorkspace: t ? this.agentRepositoryService.getAgentHeader(t)?.environment.value : void 0,
        activeWorkspace: this.activeWorkspaceService.getActiveWorkspaceIdentifier(),
        preferredWorkspace: this.activeWorkspaceService.getPreferredWorkspaceIdentifier(),
        draftWorkspace: this.agentRepositoryService.getEmptyStateDraft().workspaceIdentifier,
        homeWorkspace: this.windowIdentityService.homeWorkspaceIdentifier
      });
    }
    async withActiveSingleFolderWorkspace(t, e) {
      const n = this.getActiveWorkspaceIdentifier();
      return !_b(n) && Kl(n) ? await t(n) : await e();
    }
    async handleCursorDeeplink(t, e, n) {
      if (e.startsWith("/settings")) return await this.handleSettings(t, e);
      if (e === "/automations" || e.startsWith("/automations/")) return await this.handleAutomations(t, e);
      switch (e) {
        case "/agent":
          return await this.openAgent(Mq(t.query, "id"));
        case "/background-agent":
          return await this.openAgent(Mq(t.query, "bcId"));
        case "/background-agent/setup":
          return await this.commandService.executeCommand("workbench.action.backgroundComposer.startSetup"), !0;
        case "/create-project":
          return await this.handleCreateProject();
        case "/prompt":
          return await this.handlePrompt(t);
        case "/command":
          return await this.handleCommand(t);
        case "/rule":
          return await this.handleRule(t);
        case "/mcp/install":
          return await this.handleMCPInstall(t);
        case "/plugin/install-and-prompt":
          return await this.handlePluginInstallAndPrompt(t);
        case "/pr-review":
          return await this.handlePRReview(t);
        case "/createchat":
          return await this.handleCreateChat(t);
        case "/glass":
          return await this.handleGlassOpen(t, n);
        case "/":
        case "":
          return !0;
        default:
          return !1;
      }
    }
    async handleGlassOpen(t, e) {
      if (!e) try {
        await this.commandService.executeCommand("cursor.openOrFocusGlassWindow", {
          agentsWindowOpenSource: "deeplink"
        });
      } catch (i) {
        this.logService.warn("[GlassDeeplinkHandler] /glass command failed", i);
      }
      return Mq(t.query, "target")?.trim().toLowerCase() === "cloud" && this.commandBridgeService.emit({
        type: "activateCloudAgentRequested",
        payload: {
          source: "deeplink"
        }
      }), !0;
    }
    async handleURL(t, e, n = !1) {
      if (!IPx(t.authority)) return !1;
      const i = xPx(t.path);
      this.logService.trace("[GlassDeeplinkHandler] handling deeplink:", t.authority, i), await this.hostService.focus(Ut, {
        force: !0
      });
      try {
        return t.authority === VZb ? await this.handleSharedChatFork(t) : await this.handleCursorDeeplink(t, i, n);
      } catch (r) {
        this.logService.error("[GlassDeeplinkHandler] Error handling deeplink:", r);
      }
      return !1;
    }
    async handleSharedChatFork(t) {
      if (!QFe()) return !1;
      const e = t.path.substring(1);
      if (!e) return !1;
      const n = this.getLocalWorkspaceIdentifier(),
        i = await HPx(e, n, this.workspaceCollectionService);
      return i ? (this.commandBridgeService.emit({
        type: "selectAgentRequested",
        payload: {
          agentId: i,
          origin: {
            surface: "deeplink"
          }
        }
      }), !0) : !1;
    }
    async handlePrompt(t) {
      const e = Mq(t.query, "text");
      if (!e || acu(e)) return !1;
      const n = Mq(t.query, "workspace");
      return n && this.logService.trace("[GlassDeeplinkHandler] workspace param ignored in glass (no cross-window routing):", n), await this.commandService.executeCommand("deeplink.prompt.prefill", {
        text: e,
        mode: Mq(t.query, "mode") ?? void 0
      }), !0;
    }
    async handleCommand(t) {
      const e = Mq(t.query, "name"),
        n = Mq(t.query, "text");
      if (!e || !n || OPx(e) || acu(n)) return !1;
      const i = {
        name: e,
        content: n,
        correlationId: crypto.randomUUID()
      };
      return await this.withActiveSingleFolderWorkspace(async r => {
        var s = [];
        try {
          const c = iJb(s, await this.workspaceCollectionService.createWorkspaceReference(r, Oc.Uri | Oc.Customizations)).object;
          await dg(c, iu).executeCommand("deeplink.command.create", i);
        } catch (l) {
          var o = l,
            a = !0;
        } finally {
          rJb(s, o, a);
        }
      }, async () => {
        await this.commandService.executeCommand("deeplink.command.create", i);
      }), !0;
    }
    async handleRule(t) {
      const e = Mq(t.query, "name"),
        n = Mq(t.query, "text");
      if (!e || !n || FPx(e) || acu(n)) return !1;
      const i = {
        name: e,
        content: n,
        correlationId: crypto.randomUUID()
      };
      return await this.withActiveSingleFolderWorkspace(async r => {
        var s = [];
        try {
          const c = iJb(s, await this.workspaceCollectionService.createWorkspaceReference(r, Oc.Uri | Oc.Customizations)).object;
          await dg(c, iu).executeCommand("deeplink.rule.create", i);
        } catch (l) {
          var o = l,
            a = !0;
        } finally {
          rJb(s, o, a);
        }
      }, async () => {
        await this.commandService.executeCommand("deeplink.rule.create", i);
      }), !0;
    }
    async handleSettings(t, e) {
      const n = APx(e);
      if (n === void 0) return await this.commandService.executeCommand(hP), !0;
      const i = n === "plugins" ? Mq(t.query, "pluginId")?.trim() : void 0;
      return i ? (zds(this.commandBridgeService, {
        kind: "detail",
        pluginId: i
      }), !0) : (await this.commandService.executeCommand(hP, n), !0);
    }
    async handleAutomations(t, e) {
      if (this.hasRawAutomationPrefillQueryParam(t.query)) return this.logService.warn("[GlassDeeplinkHandler] refusing automations deeplink with raw prefill payload"), !1;
      if (!this.isAutomationsUiEnabled()) return this.logService.warn("[GlassDeeplinkHandler] refusing automations deeplink because automations UI is disabled"), !1;
      const n = QPx(t, e);
      return n === void 0 ? (this.logService.warn("[GlassDeeplinkHandler] refusing unsupported automations deeplink path", e), !1) : await $Ps({
        commandBridgeService: this.commandBridgeService,
        view: n,
        recordNavigation: !0,
        waitForNavigationHandled: !0
      });
    }
    hasRawAutomationPrefillQueryParam(t) {
      const e = new URLSearchParams(t);
      for (const n of e.keys()) if (WPx.has(n.toLowerCase())) return !0;
      return !1;
    }
    async handleMCPInstall(t) {
      const e = Mq(t.query, "name"),
        n = Mq(t.query, "config");
      if (!e || !n) return !1;
      let i;
      try {
        const r = atob(n);
        i = JSON.parse(r);
      } catch {
        return !1;
      }
      return typeof i != "object" || i === null ? !1 : (await this.commandService.executeCommand(hP, "mcp"), await this.commandService.executeCommand("mcp.deeplinkInstall", e, i), !0);
    }
    async handlePluginInstallAndPrompt(t) {
      const e = Mq(t.query, "plugin")?.trim(),
        n = Mq(t.query, "role")?.trim();
      if (!e || !n || BPx(e)) return !1;
      const i = this.getPluginOnboardingPrompt({
        pluginName: e,
        roleSlug: n
      })?.trim();
      if (!i) return !1;
      const r = this.getLocalWorkspaceIdentifier(),
        s = await gYI({
          pluginName: e,
          workspaceIdentifier: r,
          workspaceCollectionService: this.workspaceCollectionService,
          logService: this.logService
        });
      switch (s.kind) {
        case "not-installed":
          return this.commandBridgeService.emit({
            type: "newAgentRequested",
            payload: {
              pendingPrompt: {
                text: i,
                richText: void 0
              },
              pendingPluginConfirmPrefill: {
                selectedPlugin: s.selectedPlugin,
                prompt: i
              }
            }
          }), !0;
        case "already-installed":
          {
            const o = s.selectedPlugin.name;
            return this.commandBridgeService.emit({
              type: "newAgentRequested",
              payload: {
                pendingPrompt: {
                  text: i,
                  richText: void 0,
                  onCommitted: () => ({
                    pluginReady: R$b({
                      pluginName: o,
                      workspaceIdentifier: r,
                      workspaceCollectionService: this.workspaceCollectionService,
                      logService: this.logService
                    }).then(x$b)
                  })
                }
              }
            }), !0;
          }
        case "not-found":
        case "error":
          return this.commandBridgeService.emit({
            type: "newAgentRequested",
            payload: {
              pendingPrompt: {
                text: i,
                richText: void 0
              }
            }
          }), !0;
        default:
          return s;
      }
    }
    async openAgent(t) {
      if (!t) return this.reportAgentDeeplinkFailure("This link is missing an agent id."), !0;
      let e = !1;
      try {
        e = (await this.commandService.executeCommand("glass.openCloudAgentById", t, {
          promoteEmptyStateDraft: !0
        })) === !0;
      } catch (n) {
        this.logService.error("[GlassDeeplinkHandler] agent deeplink command failed", n);
      }
      return e || this.reportAgentDeeplinkFailure("We can't find this agent, or you don't have access to it."), !0;
    }
    async handleCreateProject() {
      try {
        await this.commandService.executeCommand("glass.createProject");
      } catch (t) {
        this.logService.warn("[GlassDeeplinkHandler] /create-project command failed", t);
      }
      return !0;
    }
    reportAgentDeeplinkFailure(t) {
      this.logService.warn(`[GlassDeeplinkHandler] agent deeplink: ${t}`), this.notificationService.notify({
        severity: ii.Error,
        message: t
      });
    }
    async handlePRReview(t) {
      const e = Mq(t.query, "url");
      return e ? (await this.commandService.executeCommand("deeplink.prReview.open", e), !0) : !1;
    }
    async handleCreateChat(t) {
      return this.logService.trace("[GlassDeeplinkHandler] /createchat requires extension host (bugbot parsing); falling through"), !1;
    }
  },
  qPx = 10,
  Rno = [],
  ZJi,
  sJb = !1;
us.registerCommand(E_l, async (t, e) => {
  const n = zPx(e);
  return n ? ZJi !== void 0 ? await ZJi(n) : sJb ? !1 : await new Promise(i => {
    Rno.length >= qPx && Rno.shift()?.resolve(!1), Rno.push({
      uriString: n,
      resolve: i
    });
  }) : !1;
});
function zPx(t) {
  if (typeof t == "string") return t;
  if (typeof t != "object" || t === null) return;
  const e = Object.getOwnPropertyDescriptor(t, "uri")?.value;
  return typeof e == "string" ? e : void 0;
}
function VPx(t) {
  try {
    const e = decodeURIComponent(t);
    return e.trim() ? e : void 0;
  } catch {
    return;
  }
}
function KPx(t) {
  return {
    kind: "list",
    tab: Mq(t.query, "tab")?.trim().toLowerCase() === "team" ? "team" : "mine"
  };
}
function YPx(t) {
  const e = Mq(t.query, "agent")?.trim(),
    n = Mq(t.query, "scope")?.trim().toLowerCase();
  return {
    kind: "all-runs",
    ...(e ? {
      automationId: e
    } : {}),
    ...(n === "all" || n === "mine" ? {
      runFilter: n
    } : {})
  };
}
function XPx(t) {
  const e = Mq(t.query, "templateId")?.trim(),
    n = Mq(t.query, "prefillKey")?.trim();
  return {
    kind: "new",
    ...(e ? {
      templateId: e
    } : {}),
    ...(n ? {
      prefillKey: n
    } : {})
  };
}
function QPx(t, e) {
  const n = e.split("/").filter(Boolean);
  if (n[0] !== "automations") return;
  if (n.length === 1) return KPx(t);
  if (n[1] === "new") return n.length === 2 ? XPx(t) : void 0;
  if (n[1] === "templates") return n.length === 2 ? {
    kind: "templates"
  } : void 0;
  if (n[1] === "runs") return n.length === 2 ? YPx(t) : void 0;
  const i = VPx(n[1]);
  if (i !== void 0) {
    if (n.length === 2) return {
      kind: "edit",
      automationId: i
    };
    if (n[2] === "runs") return n.length !== 3 ? void 0 : {
      kind: "automation-runs",
      automationId: i
    };
  }
}
async function oJb(t, e, n) {
  try {
    return await t.handleURL(st.parse(n), void 0, !0);
  } catch (i) {
    return e.warn("[GlassDeeplinkHandler] failed to route deeplink command", i), !1;
  }
}
function ZPx(t, e) {
  const n = Rno.splice(0);
  (async () => {
    for (const i of n) {
      const r = await oJb(t, e, i.uriString);
      i.resolve(r);
    }
  })();
}
function JPx(t, e, n, i, r, s, o, a, l, c, u, d, h) {
  const p = new GPx(e, n, i, r, s, o, a, l, c, u, d, h),
    f = t.registerHandler(p);
  sJb = !0;
  const g = _ => oJb(p, r, _);
  return ZJi = g, ZPx(p, r), On(() => {
    f.dispose(), ZJi === g && (ZJi = void 0);
  });
}
Dw(), Cu(), E(), zd(), WO();