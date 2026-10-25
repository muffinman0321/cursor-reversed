var Ot,
  Dog,
  Nog,
  Log,
  l_ = L({
    "editor-panel-tab-kind.js"() {
      "use strict";

      E(), Ot = (t => (t.Terminal = "terminal", t.Browser = "browser", t.File = "file", t.Gallery = "gallery", t.ColorReference = "colorReference", t.Plan = "plan", t.EnvironmentSetup = "environmentSetup", t.Vnc = "vnc", t.AgentVnc = "agentVnc", t.Diff = "diff", t.AgentChanges = "agentChanges", t.AgentFiles = "agentFiles", t.Output = "output", t.Pr = "pr", t.Canvas = "canvas", t.SideChat = "sideChat", t.AgentChat = "agentChat", t.Context = "context", t.AgentContext = "agentContext", t.Machine = "machine", t.VoiceCallTranscript = "voiceCallTranscript", t.MainBotTasks = "mainBotTasks", t))(Ot || {}), Dog = ["browser", "file"], Nog = [...Dog, "output"], Log = ["browser", "terminal"];
    }
  }),
  DRl,
  NRl,
  LRl,
  Oog,
  Fog,
  RDn,
  c1s,
  s3i = L({
    "glass-references-service.js"() {
      "use strict";

      E(), QXt(), Xn(), qt(), Ve(), Sn(), qc(), Bf(), cCt(), uSt(), Un(), kt(), DRl = (t, e) => (e = Symbol[t]) ? e : Symbol.for("Symbol." + t), NRl = t => {
        throw TypeError(t);
      }, LRl = (t, e) => (n, i) => e(n, i, t), Oog = (t, e, n) => {
        if (e != null) {
          typeof e != "object" && typeof e != "function" && NRl("Object expected");
          var i, r;
          n && (i = e[DRl("asyncDispose")]), i === void 0 && (i = e[DRl("dispose")], n && (r = i)), typeof i != "function" && NRl("Object not disposable"), r && (i = function () {
            try {
              r.call(this);
            } catch (s) {
              return Promise.reject(s);
            }
          }), t.push([n, i, e]);
        } else n && t.push([n]);
        return e;
      }, Fog = (t, e, n) => {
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
      }, RDn = Qn("glassReferencesService"), c1s = class extends at {
        constructor(t, e) {
          super(), this._languageFeaturesService = t, this._textModelService = e, this._requestId = 0, this._onDidChange = this._register(new Ze()), this.onDidChange = this._onDidChange.event;
        }
        get session() {
          return this._session;
        }
        findReferences(t) {
          this._run({
            kind: "references",
            ...t
          });
        }
        findImplementations(t) {
          this._run({
            kind: "implementations",
            ...t
          });
        }
        refresh() {
          const t = this._session?.query;
          t && this._run({
            kind: t.kind,
            uriString: t.uriString,
            position: t.position,
            word: t.word
          });
        }
        clear() {
          ++this._requestId, this._cancelInflight(), this._disposeCurrentModel(), this._session !== void 0 && (this._session = void 0, this._onDidChange.fire());
        }
        _cancelInflight() {
          this._inflight?.cancel(), this._inflight = void 0;
        }
        _disposeCurrentModel() {
          this._session?.state === "loaded" && this._session.model.dispose();
        }
        async _run(t) {
          this._cancelInflight(), this._disposeCurrentModel();
          const e = ++this._requestId,
            n = {
              kind: t.kind,
              uriString: t.uriString,
              position: {
                lineNumber: t.position.lineNumber,
                column: t.position.column
              },
              word: t.word
            };
          this._session = {
            state: "loading",
            query: n
          }, this._onDidChange.fire();
          let i;
          try {
            i = await this._textModelService.createModelReference(st.parse(t.uriString));
          } catch {
            i = void 0;
          }
          if (this._requestId !== e) {
            i?.dispose();
            return;
          }
          if (!i) {
            this._session = {
              state: "error",
              query: n,
              error: "Could not open the file for the selected symbol."
            }, this._onDidChange.fire();
            return;
          }
          let r, s;
          {
            var o = [];
            try {
              const u = Oog(o, i).object.textEditorModel,
                d = rr.lift(t.position),
                h = XE(async p => {
                  const f = t.kind === "implementations" ? await e0i(this._languageFeaturesService.implementationProvider, u, d, !1, p) : await _En(this._languageFeaturesService.referenceProvider, u, d, !0, !1, p);
                  if (!p.isCancellationRequested) return new Zve(f, t.kind === "implementations" ? "Implementations" : "References");
                });
              this._inflight = h;
              try {
                r = await h;
              } catch (p) {
                this._requestId === e && (s = p instanceof Error ? p.message : "Failed to find references.");
              }
            } catch (c) {
              var a = c,
                l = !0;
            } finally {
              Fog(o, a, l);
            }
          }
          if (this._requestId !== e) {
            r?.dispose();
            return;
          }
          if (this._inflight = void 0, s !== void 0) {
            this._session = {
              state: "error",
              query: n,
              error: s
            }, this._onDidChange.fire();
            return;
          }
          if (!r) {
            this._session = void 0, this._onDidChange.fire();
            return;
          }
          this._session = {
            state: "loaded",
            query: n,
            model: r
          }, this._onDidChange.fire();
        }
        dispose() {
          ++this._requestId, this._cancelInflight(), this._disposeCurrentModel(), this._session = void 0, super.dispose();
        }
      }, c1s = Ae([LRl(0, Dd), LRl(1, Bxt)], c1s), Cn(RDn, c1s, 1);
    }
  });
function L9e(t, e, n = {}) {
  const i = t.trim();
  if (!i) return t;
  const r = n.activeAgentId?.trim() || void 0;
  let s = i;
  const o = new Set();
  for (; !o.has(s) && (o.add(s), s !== r);) {
    const a = e(s)?.subagentParentId?.trim();
    if (!a || a === s) break;
    s = a;
  }
  return s;
}
function ORl(t) {
  switch (t.kind) {
    case Ot.File:
    case Ot.Plan:
    case Ot.Pr:
    case Ot.Canvas:
    case Ot.AgentChanges:
    case Ot.AgentFiles:
    case Ot.AgentVnc:
    case Ot.SideChat:
    case Ot.AgentChat:
    case Ot.AgentContext:
    case Ot.Machine:
    case Ot.VoiceCallTranscript:
      return typeof t.props.ownerAgentId == "string";
    case Ot.Browser:
    case Ot.Terminal:
      return t.props.agentControlled === !0;
    default:
      return !1;
  }
}
function $le(t) {
  return t.agentControlled === !0 ? t.ownerAgentId : void 0;
}
function Nx0(t) {
  return t.persistencePolicy === "afterActivation";
}
function Bog(t) {
  return jog.has(t.kind) && typeof t.props.ownerAgentId == "string" && !(t.kind === Ot.Canvas && typeof t.props.sourceAgentId == "string");
}
function Lx0(t) {
  const e = t.ownerAgentId?.trim() || t.fallbackOwnerAgentId?.trim() || void 0;
  return {
    ...(t.agentControlled === !0 ? {
      agentControlled: !0
    } : {}),
    ...(e ? {
      ownerAgentId: e
    } : {})
  };
}
function Uog(t) {
  return t.kind === Ot.Browser && t.props.agentControlled !== !0 && t.props.persistencePolicy !== "afterActivation" && t.props.transient !== !0;
}
function u1s(t, e, n = {}) {
  if (!ORl(t)) switch (t.kind) {
    case Ot.Browser:
    case Ot.Terminal:
      return typeof n.agentWorkspaceGroupKey == "string" && typeof t.props.workspaceGroupKey == "string" ? t.props.workspaceGroupKey === n.agentWorkspaceGroupKey : !0;
    default:
      return !0;
  }
  return (t.kind === Ot.Terminal || t.kind === Ot.Browser) && t.props.agentControlled === !0 && typeof t.props.ownerAgentId != "string" ? !0 : t.props.ownerAgentId === e;
}
var jog,
  DX = L({
    "glass-tab-scope.js"() {
      "use strict";

      E(), l_(), jog = new Set([Ot.File, Ot.Plan, Ot.Canvas]);
    }
  });
function dN(t) {
  const e = t?.trim();
  if (!e) return;
  if (PDn.has(e)) return PDn.get(e);
  let n;
  try {
    const i = new URL(e);
    i.hash = "", i.search = "", i.pathname = i.pathname.replace(/\/+$/, ""), n = i.toString();
  } catch {
    n = e.replace(/\/+$/, "") || void 0;
  }
  return PDn.size >= $og && PDn.clear(), PDn.set(e, n), n;
}
function ZXt(t, e) {
  const n = encodeURIComponent(dN(t) ?? t);
  return e ? `${Rct}${encodeURIComponent(e)}:${n}` : `${Rct}${n}`;
}
function d1s(t) {
  return t.startsWith(Rct);
}
function o3i(t) {
  return `${Hog}${encodeURIComponent(t)}`;
}
function FRl(t) {
  return `${Wog}${encodeURIComponent(t)}`;
}
function Ox0(t) {
  const e = f1s.get(t);
  return e !== void 0 && e > GRl;
}
function BRl(t) {
  const e = t.findIndex(n => Ox0(n.id));
  return e >= 0 ? e : t.length;
}
function Fx0(t, e) {
  const n = f1s.get(e);
  if (n === void 0) return t.length;
  const i = BRl(t);
  let r = 0;
  for (const [s, o] of t.entries()) {
    const a = s < i && o.kind === Ot.Pr ? GRl : f1s.get(o.id);
    a !== void 0 && a < n && (r = s + 1);
  }
  return r;
}
function Bx0({
  isCloud: t,
  hasPullRequestTab: e,
  prefersEnvironmentSetupTab: n,
  prefersProjectAppTab: i = !1,
  changesTabAvailable: r = !0,
  preferChangesAsDefault: s = !0,
  preferredPrTabId: o
}) {
  if (n) return WMe;
  if (o) return o;
  if (t && e) return m1s;
  if (i) return GMe;
  if (!(!r || !s)) return Gog;
}
function h1s(t) {
  return t.automaticDefaultLatched && (t.tabId === $O || t.kind === Ot.Pr);
}
function Ux0(t, e) {
  for (const n of t) if (n.kind === Ot.Pr) {
    if (e === void 0) {
      if (typeof n.props.ownerAgentId == "string") continue;
      return n.id;
    }
    if (u1s(n, e)) return n.id;
  }
}
function p1s(t) {
  return t.kind === Ot.Browser && (t.label ?? "") === MDn && !t.iconUrl?.trim();
}
function URl(t, e) {
  return `${t ?? ""}:${e}`;
}
var Ds,
  jRl,
  $Rl,
  WMe,
  $O,
  m1s,
  Rct,
  $og,
  PDn,
  Hog,
  Wog,
  HVe,
  GMe,
  HRl,
  WVe,
  WRl,
  f1s,
  GRl,
  Gog,
  qog,
  qRl,
  zog,
  MDn,
  Vog,
  Kog,
  rx = L({
    "glass-tab-persistence-constants.js"() {
      "use strict";

      E(), Act(), l_(), DX(), Ds = xRl, jRl = "editorPanel", $Rl = "editorPanelPane", WMe = "stable-environment-setup", $O = "stable-diff", m1s = "stable-pr", Rct = "pr:", $og = 4096, PDn = new Map(), Hog = "side-chat:", Wog = "agent-chat:", HVe = "stable-vnc", GMe = "stable-context", HRl = "stable-main-bot-tasks", WVe = "glass-flat-browser-new-tab", WRl = [GMe, WMe, $O, HVe, WVe], f1s = new Map(WRl.map((t, e) => [t, e])), GRl = WRl.indexOf($O) - .5, Gog = $O, qog = 200, qRl = 50, zog = "stable-browser-session", MDn = "New Tab", Vog = [Ot.Diff, Ot.Output, Ot.Plan, Ot.EnvironmentSetup, Ot.Gallery, Ot.ColorReference, Ot.Context, Ot.Pr, Ot.Vnc], Kog = new Set(Vog);
    }
  });
function jx0(t) {
  return t.find(e => e.scheme === Mt.vscodeRemote)?.authority;
}
function $x0(t, e, n, i) {
  const r = new Pt(),
    s = new Promise((o, a) => {
      r.add(new JE()).cancelAndSet(() => {
        t.healthcheckRemoteExtensionHosts(e, Qog).catch(() => {
          r.isDisposed || a(new Error(Yog));
        });
      }, Xog);
    });
  return r.add(n.onCancellationRequested(() => r.dispose())), Promise.race([i, s]).finally(() => r.dispose());
}
var Yog,
  Xog,
  Qog,
  Hx0 = L({
    "remote-search-liveness.js"() {
      "use strict";

      E(), Xn(), Ve(), Yi(), Yog = "Workspace stopped responding. Search again once it recovers.", Xog = 5e3, Qog = 3e3;
    }
  });
function Wx0(t) {
  const e = t.previewText.split(`
`);
  return t.rangeLocations.map(n => {
    const i = n.preview,
      r = e[i.startLineNumber] ?? "",
      s = i.startLineNumber === i.endLineNumber ? i.endColumn : r.length;
    return {
      lineNumber: n.source.startLineNumber + 1,
      endLineNumber: n.source.endLineNumber + 1,
      startColumn: n.source.startColumn + 1,
      endColumn: Math.max(1, n.source.endColumn + 1),
      previewText: r,
      previewMatchStart: Math.min(i.startColumn, r.length),
      previewMatchEnd: Math.min(s, r.length)
    };
  });
}
function Gx0(t) {
  if (!t) return v1s;
  try {
    const e = JSON.parse(t);
    if (!e || typeof e != "object") return v1s;
    const n = e,
      i = n.searchOptions && typeof n.searchOptions == "object" ? n.searchOptions : void 0;
    return {
      searchQuery: typeof n.searchQuery == "string" ? n.searchQuery : "",
      includePattern: typeof n.includePattern == "string" ? n.includePattern : "",
      excludePattern: typeof n.excludePattern == "string" ? n.excludePattern : "",
      searchHistory: Array.isArray(n.searchHistory) ? n.searchHistory.filter(r => typeof r == "string") : [],
      searchOptions: {
        isCaseSensitive: typeof i?.isCaseSensitive == "boolean" ? i.isCaseSensitive : jxt.searchOptions.isCaseSensitive,
        isWholeWord: typeof i?.isWholeWord == "boolean" ? i.isWholeWord : jxt.searchOptions.isWholeWord,
        isRegExp: typeof i?.isRegExp == "boolean" ? i.isRegExp : jxt.searchOptions.isRegExp
      }
    };
  } catch {
    return v1s;
  }
}
function qx0(t) {
  return t.includePattern.trim().length > 0 || t.excludePattern.trim().length > 0;
}
function zx0(t) {
  return `${t.lineNumber}:${t.startColumn}:${t.endLineNumber}:${t.endColumn}:${t.previewText}`;
}
function Zog(t) {
  const e = Prs(t, ",").map(i => i.trim()).filter(i => i.length > 0);
  if (e.length === 0) return "";
  const n = "*";
  return e.map(i => /[*?{}[\]/\\!.]/.test(i) ? i : n + i + n).join(",");
}
function Vx0(t, e) {
  const n = e.getWorkspace().folders;
  for (const i of n) {
    const r = hD(i.uri, t);
    if (Kx0(r)) return {
      displayPath: n.length > 1 ? `${i.name}/${r}` : r,
      rootRelativePath: r,
      workspaceFolderName: i.name,
      workspaceFolderUriString: i.uri.toString(),
      workspaceFolderIndex: i.index
    };
  }
  throw new Error(`Workspace search result was outside the queried workspace folders: ${t.toString()}`);
}
function Kx0(t) {
  return t !== void 0 && t !== "" && t !== ".." && !t.startsWith("../");
}
function Yx0(t, e) {
  const n = t.workspaceFolderIndex ?? Number.MAX_SAFE_INTEGER,
    i = e.workspaceFolderIndex ?? Number.MAX_SAFE_INTEGER;
  return n !== i ? n - i : (t.rootRelativePath ?? t.displayPath).localeCompare(e.rootRelativePath ?? e.displayPath);
}
function Xx0(t) {
  const e = new Set();
  for (const n of t) n.workspaceFolderUriString && e.add(n.workspaceFolderUriString);
  return e.size > 1;
}
function Qx0({
  results: t,
  collapsedFiles: e,
  uriString: n,
  altKey: i,
  scopeAltKeyToWorkspace: r
}) {
  const s = !(e[n] ?? !1),
    o = {
      ...e
    };
  if (!i) return o[n] = s, o;
  const l = t.find(c => c.uriString === n)?.workspaceFolderUriString;
  for (const c of t) r && c.workspaceFolderUriString !== l || (o[c.uriString] = s);
  return o;
}
function Zx0(t) {
  switch (t) {
    case "connected":
      return;
    case "disconnected":
      return "Workspace is disconnected. Reconnect to search.";
    case "preparing":
      return "Workspace is still connecting. Search will be available when connected.";
    case "reconnecting":
      return "Workspace is reconnecting. Search will be available when connected.";
    case "repairing":
      return "Workspace is repairing the connection. Search will be available when connected.";
  }
}