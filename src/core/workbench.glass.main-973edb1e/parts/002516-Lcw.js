function Lcw({
  shell: t,
  listboxId: e,
  onDismiss: n,
  onOpenPluginDetails: i,
  triggerRef: r,
  modeItems: s,
  onModeSelect: o,
  onOpenModelPicker: a,
  modelRowDescription: l,
  filePickerMode: c,
  onFilePick: u,
  buildSlashSections: d,
  mcpServers: h,
  mcpConnectProgressByServerId: p,
  onMCPServerToggle: f,
  onMCPServerAction: g,
  onOpenMCPSettings: _
}) {
  const [b, y] = gcv(""),
    [S, k] = gcv("root"),
    w = Pcw(null),
    T = uJt(() => {
      const pe = r.current,
        me = pe?.ownerDocument.activeElement;
      (me === pe?.ownerDocument.body || me === pe?.ownerDocument.documentElement || me?.closest("[data-composer-anchor-tray-overlay]") !== null) && pe?.focus(), n();
    }, [n, r]),
    I = b.trim().length > 0,
    A = uJt(() => {
      k("mcps"), y("");
    }, []),
    P = uJt(() => {
      k("customModes"), y("");
    }, []),
    M = uJt(() => {
      k("root"), y("");
    }, []),
    N = eEe(() => {
      const pe = piv[c];
      return {
        id: "plus-file-or-folder",
        name: pe,
        searchAliases: pe === "Files" ? ["File"] : void 0,
        type: "command",
        suppressTooltip: !0,
        icon: tre($t, {
          color: "tertiary",
          name: "paperclip",
          size: "sm"
        }),
        onSelect: () => {
          u();
        }
      };
    }, [c, u]),
    O = eEe(() => (s ?? []).filter(pe => pe.source !== "custom"), [s]),
    U = eEe(() => (s ?? []).filter(pe => pe.source === "custom"), [s]),
    j = U.length > 0,
    $ = h !== void 0,
    H = eEe(() => {
      const pe = O.map(me => ({
        id: `plus-mode-${me.id}`,
        name: me.label,
        description: me.description,
        type: "mode",
        icon: me.icon ? tre($t, {
          color: me.color ?? "primary",
          name: me.icon,
          size: "sm"
        }) : tre($t, {
          color: "tertiary",
          name: "cube",
          size: "sm"
        }),
        trayTrailing: rzl,
        onSelect: () => {
          o?.(me.id);
        }
      }));
      return j && pe.push({
        id: ycv,
        name: "More",
        type: "action",
        icon: tre($t, {
          color: "tertiary",
          name: "plus-circle",
          size: "sm"
        }),
        trayTrailing: tre($t, {
          color: "tertiary",
          name: "chevron-right",
          size: "sm"
        }),
        isNavigationRow: !0,
        closeOnSelect: !1,
        onSelect: P
      }), pe;
    }, [O, j, o, P]),
    W = eEe(() => {
      const pe = [N];
      return a !== void 0 && pe.push({
        id: "plus-model",
        name: "Model",
        description: l,
        type: "command",
        suppressTooltip: !0,
        icon: tre($t, {
          color: "tertiary",
          name: "cube-transparent",
          size: "sm"
        }),
        onSelect: () => {
          a();
        }
      }), $ && pe.push({
        id: "plus-mcps",
        name: "MCP",
        type: "action",
        icon: tre($t, {
          color: "tertiary",
          name: "logo-mcp",
          size: "sm"
        }),
        trayTrailing: tre($t, {
          color: "tertiary",
          name: "chevron-right",
          size: "sm"
        }),
        isNavigationRow: !0,
        closeOnSelect: !1,
        onSelect: A
      }), pe;
    }, [N, $, l, a, A]),
    z = eEe(() => [...H, ...W], [H, W]),
    K = Ocw(S, h, b),
    G = Fcw(h),
    Y = Bcw({
      view: S,
      hasMcpServers: $,
      matchedMcpServers: K,
      mcpConnectProgressByServerId: p,
      onMCPServerToggle: f,
      onMCPServerAction: g,
      onDismiss: T,
      mcpCollisionSets: G
    }),
    Q = Ucw(S, U, b, o),
    X = jcw({
      view: S,
      isSearching: I,
      query: b,
      buildSlashSections: d,
      mcpServers: h,
      builtInModes: O,
      filePickerRow: N,
      mcpConnectProgressByServerId: p,
      onMCPServerToggle: f,
      onMCPServerAction: g,
      onDismiss: T,
      mcpCollisionSets: G
    }),
    ee = S === "mcps" ? Y : S === "customModes" ? Q : I ? X : z,
    te = eEe(() => `${S}\0${I ? "search" : "root"}\0${b}\0${ee.map(pe => pe.id).join("\0")}`, [I, b, ee, S]),
    ie = eEe(() => GLn(S === "root" && !I ? [H, W] : [ee]), [I, H, W, ee, S]),
    re = S === "mcps" && K.length === 0 ? "No MCPs Found" : S === "customModes" && Q.length === 0 ? "No Modes Found" : S === "root" && I && X.length === 0 ? "No Matches Found" : void 0,
    se = uJt(pe => {
      pe.onSelect(), pe.closeOnSelect !== !1 && T();
    }, [T]),
    oe = uJt(pe => {
      const me = ee[pe];
      me !== void 0 && se(me);
    }, [se, ee]),
    {
      selectedIndex: le,
      isKeyboardNav: ce,
      activeDescendantId: ae,
      setSelectedFromPointer: de
    } = Miw({
      handleRef: w,
      itemCount: ee.length,
      resetKey: te,
      initialSelectedIndex: null,
      listboxId: e,
      onActivateIndex: oe
    }),
    ue = uJt(pe => {
      if (pe.key === "Escape") {
        pe.preventDefault(), S === "root" ? T() : (pe.stopPropagation(), M());
        return;
      }
      const me = VY() ? pe.metaKey : pe.ctrlKey;
      if (pe.key === "Enter" && me) {
        if (pe.preventDefault(), le !== null) {
          const fe = ee[le];
          fe !== void 0 && $Wl(fe)?.onSelect();
        }
        return;
      }
      w.current?.onKeyDown(pe.nativeEvent) && pe.preventDefault();
    }, [T, M, ee, le, S]);
  return tre(mcv, {
    ariaLabel: "Add agents, context, tools",
    closeOnOutsideClick: !0,
    header: tre(Eiw, {
      activeDescendantId: ae,
      "aria-label": S === "mcps" ? "Search MCPs" : S === "customModes" ? "Search custom modes" : "Search skills, context, chats",
      autoFocus: !0,
      expanded: ie.itemCount > 0 || re !== void 0,
      listboxId: e,
      onBack: S === "root" ? void 0 : M,
      onKeyDown: ue,
      onValueChange: y,
      placeholder: S === "mcps" ? "Search MCPs..." : S === "customModes" ? "Search custom modes..." : "Search skills, context, chats...",
      trailing: S === "mcps" && _ ? tre(Fn, {
        frame: "content",
        onClick: () => {
          _(), T();
        },
        size: "sm",
        tabIndex: -1,
        tone: "secondary",
        variant: "text",
        trailingIcon: "arrow-right-up",
        children: "Manage"
      }) : void 0,
      value: b
    }, S),
    isKeyboardNav: ce,
    isProtectedDismissTarget: pe => r.current?.contains(pe) === !0,
    listboxId: e,
    model: ie,
    onDismiss: T,
    onItemSelect: se,
    onOpenPluginDetails: i,
    onSelectedIndexChange: de,
    resetScrollKey: te,
    selectedIndex: le,
    shell: t,
    statusFlush: S === "root",
    statusText: re
  });
}
function Ocw(t, e, n) {
  return eEe(() => t === "mcps" && e !== void 0 ? vcv(e, n.trim().toLowerCase()) : [], [e, n, t]);
}
function Fcw(t) {
  return eEe(() => ({
    duplicateVisibleNames: Lpl(t ?? []),
    ambiguousVisibleSourceKeys: Opl(t ?? [])
  }), [t]);
}
function Bcw({
  view: t,
  hasMcpServers: e,
  matchedMcpServers: n,
  mcpConnectProgressByServerId: i,
  onMCPServerToggle: r,
  onMCPServerAction: s,
  onDismiss: o,
  mcpCollisionSets: a
}) {
  return eEe(() => t !== "mcps" || !e ? [] : n.map(l => _cv(l, {
    mcpConnectProgressByServerId: i,
    onMCPServerToggle: r,
    onMCPServerAction: s,
    onDismiss: o
  }, a)), [e, n, a, i, o, s, r, t]);
}
function Ucw(t, e, n, i) {
  return eEe(() => {
    if (t !== "customModes") return [];
    const r = n.trim().toLowerCase(),
      s = r.length === 0 ? e : e.filter(a => a.label.toLowerCase().includes(r)),
      o = [];
    for (const a of s) o.push({
      id: `plus-mode-${a.id}`,
      name: a.label,
      description: a.description,
      type: "mode",
      icon: tre(Lne, {
        size: "sm",
        value: a.badgeAppearance
      }),
      trayRowActions: a.trayRowActions,
      trayTrailing: rzl,
      onSelect: () => {
        i?.(a.id);
      }
    });
    return o;
  }, [e, i, n, t]);
}
function jcw({
  view: t,
  isSearching: e,
  query: n,
  buildSlashSections: i,
  mcpServers: r,
  builtInModes: s,
  filePickerRow: o,
  mcpConnectProgressByServerId: a,
  onMCPServerToggle: l,
  onMCPServerAction: c,
  onDismiss: u,
  mcpCollisionSets: d
}) {
  return eEe(() => {
    if (t !== "root" || !e) return [];
    const h = i(n, {
      anchoredTrayMode: !0,
      origin: "plus"
    });
    let p = GLn(h.map(g => g.items)).rows.map(g => g.item);
    const f = ize(n);
    if (r !== void 0) {
      const g = vcv(r, f).map(k => _cv(k, {
          mcpConnectProgressByServerId: a,
          onMCPServerToggle: l,
          onMCPServerAction: c,
          onDismiss: u
        }, d)),
        _ = new Set(s.map(k => k.label.toLowerCase())),
        b = k => _.has(k.name.toLowerCase()) && (k.type === "mode" || k.sectionTitle === "Modes"),
        y = p.filter(b),
        S = p.filter(k => !b(k));
      p = [...y, ...g, ...S];
    }
    return [o.name, ...(o.searchAliases ?? [])].some(g => g.toLowerCase().includes(f)) && p.push(o), p;
  }, [s, i, o, e, d, a, r, u, c, l, n, t]);
}
var nzl,
  bcv,
  ycv,
  izl,
  rzl,
  $cw = L({
    "PlusMenuAnchoredTray.react.js"() {
      "use strict";

      E(), nf(), Rt(), TIs(), qLn(), Iiw(), Diw(), lp(), xIs(), ERn(), fcv(), fiv(), nzl = {
        mcpStatusWarning: {
          kMwMTN: "glass-1izesbo",
          $$css: !0
        },
        mcpStatusError: {
          kMwMTN: "glass-1jh5svw",
          $$css: !0
        }
      }, bcv = {
        default: null,
        warning: nzl.mcpStatusWarning,
        error: nzl.mcpStatusError
      }, ycv = "plus-custom-modes", izl = ["user", "workspace", "team", "plugin", "extension"], rzl = null;
    }
  });
import { useCallback as Hcw } from "./react-runtime/react/esm-index-production.js";
import { jsx as Wcw } from "./react-runtime/react/esm-jsx-runtime-production.js";
function Scv({
  listboxId: t,
  triggerRef: e,
  fileInputRef: n,
  promptInputRef: i,
  modeItems: r,
  onModeSelect: s,
  onOpenModelPicker: o,
  modelRowDescription: a,
  filePickerMode: l,
  mcpServers: c,
  mcpConnectProgressByServerId: u,
  onMCPServerToggle: d,
  onMCPServerAction: h,
  onOpenMCPSettings: p,
  onOpenPluginDetails: f
}) {
  return Hcw((g, _, b) => Wcw(Lcw, {
    buildSlashSections: b,
    filePickerMode: l,
    listboxId: t,
    mcpConnectProgressByServerId: u,
    mcpServers: c,
    modeItems: r,
    modelRowDescription: a,
    onDismiss: _,
    onFilePick: () => n.current?.click(),
    onMCPServerAction: h,
    onMCPServerToggle: d,
    onModeSelect: y => {
      s?.(y), i?.current?.editor?.commands.focus("end");
    },
    onOpenMCPSettings: p,
    onOpenModelPicker: o,
    onOpenPluginDetails: f,
    shell: g,
    triggerRef: e
  }), [n, l, t, u, c, r, a, h, d, s, p, o, f, i, e]);
}
var kcv = L({
  "usePlusTrayRenderer.react.js"() {
    "use strict";

    E(), $cw();
  }
});
function szl({
  event: t,
  editor: e,
  selectedIndex: n,
  menu: i,
  shouldConsumeTabForIndent: r,
  setSelectedIndex: s
}) {
  const o = i.kind === "anchored" ? i.model.itemCount : V9k(i.sections, i.expandedSections, i.isSearching);
  if (Y6p({
    event: t,
    editor: e,
    shouldConsumeTabForIndent: r,
    visibleItemCount: o
  })) return !0;
  if (o <= 0) return !1;
  if (i.kind === "anchored") return Gcw({
    event: t,
    model: i.model,
    selectedIndex: n,
    setSelectedIndex: s
  });
  const a = dqr(t);
  if (a !== null) return t.preventDefault(), s(CLa(n, a, o)), !0;
  if (t.key !== "Enter" && (t.key !== "Tab" || t.shiftKey)) return !1;
  if (t.preventDefault(), n === null) return !0;
  const l = apf(i.sections, i.expandedSections, {
    isSearching: i.isSearching,
    index: n
  });
  if (l?.kind === "item") Iiv(l.item, t);else if (l?.kind === "showMore") {
    const c = new Set(i.expandedSections);
    c.add(l.sectionExpansionKey), i.setExpandedSections(c);
  }
  return !0;
}
function Gcw({
  event: t,
  model: e,
  selectedIndex: n,
  setSelectedIndex: i
}) {
  const r = e.itemCount;
  if (r <= 0) return !1;
  const s = FWl({
    event: t,
    itemCount: r,
    selectedIndex: n
  });
  if (s.kind === "navigate") return t.preventDefault(), i(s.nextIndex), !0;
  if (s.kind === "activate") {
    t.preventDefault();
    const o = e.rows[s.index]?.item;
    return o !== void 0 && Iiv(o, t), !0;
  }
  return t.key === "Enter" || t.key === "Tab" && !t.shiftKey ? (t.preventDefault(), !0) : !1;
}
var wcv = L({
  "handlePromptInputSuggestionKeyDown.js"() {
    "use strict";

    E(), UWl(), lp(), Rt(), xIs();
  }
});
function qcw() {
  return globalThis.performance?.now() ?? Date.now();
}
var ozl,
  Ccv = L({
    "menuAccessTelemetry.js"() {
      "use strict";

      E(), ozl = class {
        constructor(t, e = qcw) {
          this.emit = t, this.now = e, this.session = null;
        }
        get isSelected() {
          return this.session?.selected ?? !1;
        }
        get availableSources() {
          return this.session === null ? [] : [...this.session.availableSources];
        }
        begin() {
          this.session === null && (this.session = {
            startedAtMs: this.now(),
            lastElapsedMs: 0,
            availableSources: new Set(),
            hadUsableRow: !1,
            selected: !1
          }, this.emitSafely({
            kind: "access_started"
          }));
        }
        observeSources(t, e) {
          const n = this.session;
          if (n === null) return;
          n.hadUsableRow ||= e;
          const i = this.elapsedMs();
          for (const r of t) n.availableSources.has(r) || (n.availableSources.add(r), this.emitSafely({
            kind: "source_available",
            source: r,
            timeToFirstUsableMs: i
          }));
        }
        select() {
          this.session !== null && (this.session.selected = !0);
        }
        elapsedMs() {
          const t = this.session;
          return t === null ? 0 : (t.lastElapsedMs = Math.max(t.lastElapsedMs, this.now() - t.startedAtMs, 0), t.lastElapsedMs);
        }
        end() {
          const t = this.session;
          if (t === null) return;
          const e = this.elapsedMs();
          this.session = null;
          const n = t.selected ? "selected" : t.hadUsableRow ? "abandoned" : "closed_without_items";
          this.emitSafely({
            kind: "access_completed",
            outcome: n,
            durationMs: e,
            hadUsableRow: t.hadUsableRow,
            availableSources: [...t.availableSources]
          });
        }
        abort() {
          this.session = null;
        }
        emitSafely(t) {
          try {
            this.emit(t);
          } catch {}
        }
      };
    }
  });
function azl(t) {
  return !Rcv.has(t);
}
function zcw(t) {
  const e = Ecv(t);
  return e !== void 0 && azl(e);
}
function Tcv(t) {
  return Qsl(t)?.type;
}
function Ecv(t) {
  switch (t) {
    case "file":
    case "code":
    case "folder":
    case "doc":
    case "browser":
    case "terminal":
    case "branch":
    case "mcp":
    case "subagent":
    case "mode":
    case "skill":
    case "command":
    case "action":
    case "reference":
    case "canvas":
      return t;
    case "chat":
      return "past_chat";
    case "cursorRule":
      return "cursor_rule";
    case "clipboard":
      return;
    default:
      return t;
  }
}
function Icv(t) {
  const e = t.query.trim(),
    n = t.anchoredTrayMode ? t.sections.flatMap(l => l.items.map(c => ({
      kind: "item",
      item: c
    }))) : Aos(t.sections, t.expandedSections, {
      isSearching: t.query.length > 0
    }),
    i = [],
    r = new Set(),
    s = new Map();
  let o = 0;
  for (const l of n) {
    if (l.kind !== "item") continue;
    const c = Tcv(l.item);
    if (c !== void 0) {
      const u = Ecv(c);
      u !== void 0 && r.add(u), s.has(l.item.id) || s.set(l.item.id, o), i.length < Acv && i.push({
        type: c,
        rank: o
      });
    } else l.item.type === "action" && r.add("action");
    o++;
  }
  return {
    itemCount: t.sections.reduce((l, c) => {
      let u = 0;
      for (const d of c.items) Tcv(d) !== void 0 && u++;
      return l + u;
    }, 0),
    visibleItemCount: o,
    visibleItems: i,
    availableSources: r,
    rankByItemId: s,
    queryLength: e.length
  };
}
function Vcw() {
  return globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}
var xcv,
  Acv,
  Rcv,
  Pcv,
  lzl = L({
    "mentionMenuTelemetry.js"() {
      "use strict";

      E(), lp(), Ccv(), xcv = "mention-menu-alpha-v2", Acv = 20, Rcv = new Set(["mode", "action", "branch", "browser", "mcp"]), Pcv = class {
        constructor(t, e) {
          this.emit = t, this.session = null, this.accessTracker = new ozl(n => this.emitSafely(n), e);
        }
        handleOpenChange(t, e) {
          try {
            this.handleOpenChangeUnsafe(t, e);
          } catch {
            this.abortSession();
          }
        }
        update(t) {
          try {
            this.updateUnsafe(t);
          } catch {
            this.abortSession();
          }
        }
        notifySelect(t, e, n) {
          try {
            this.notifySelectUnsafe(t, e, n);
          } catch {
            this.abortSession();
          }
        }
        dispose() {
          try {
            this.endSession();
          } catch {
            this.abortSession();
          }
        }
        handleOpenChangeUnsafe(t, e) {
          if (!t) {
            this.endSession();
            return;
          }
          if (this.session !== null) return;
          const n = Icv(e),
            i = {
              sessionId: Vcw(),
              queryChangeCount: 0,
              lastRawQuery: e.query,
              lastRanked: n,
              lastMode: e.mode,
              openedEmitted: !1,
              typedResult: {
                kind: "not_typed"
              }
            };
          this.session = i, this.accessTracker.begin(), this.accessTracker.observeSources(n.availableSources, n.visibleItemCount > 0), this.observeTypedResult(i), this.maybeEmitOpened();
        }
        updateUnsafe(t) {
          const e = this.session;
          e !== null && (t.query !== e.lastRawQuery && (e.lastRawQuery = t.query, e.queryChangeCount++), e.lastRanked = Icv(t), e.lastMode = t.mode, this.accessTracker.observeSources(e.lastRanked.availableSources, e.lastRanked.visibleItemCount > 0), this.observeTypedResult(e), this.maybeEmitOpened());
        }
        observeTypedResult(t) {
          const e = t.typedResult;
          if (e.kind === "emitted" || t.lastRanked.queryLength === 0) return;
          const n = this.accessTracker.elapsedMs(),
            i = e.kind === "waiting" ? e.typedAtMs : n,
            r = [...t.lastRanked.availableSources].find(azl);
          if (r === void 0) {
            t.typedResult = {
              kind: "waiting",
              typedAtMs: i
            };
            return;
          }
          t.typedResult = {
            kind: "emitted"
          }, this.emitSafely({
            kind: "typed_result",
            outcome: "result",
            source: r,
            timeSinceTypedMs: n - i
          });
        }
        notifySelectUnsafe(t, e, n) {
          const i = this.session;
          if (i === null || this.accessTracker.isSelected) return;
          if (this.updateUnsafe(n), !i.openedEmitted) {
            this.accessTracker.select();
            return;
          }
          this.accessTracker.select();
          const r = i.lastRanked;
          this.emitSafely({
            kind: "selected",
            ...this.sharedFields(i),
            itemType: t.type,
            rank: r.rankByItemId.get(t.id) ?? -1,
            queryLength: r.queryLength,
            queryChangeCount: i.queryChangeCount,
            timeToSelectMs: this.accessTracker.elapsedMs(),
            selectionMethod: e
          });
        }
        maybeEmitOpened() {
          const t = this.session;
          t === null || t.openedEmitted || t.lastRanked.visibleItemCount !== 0 && (t.openedEmitted = !0, this.emitSafely({
            kind: "opened",
            ...this.sharedFields(t)
          }));
        }
        endSession() {
          const t = this.session;
          if (this.session = null, t === null) return;
          const e = this.accessTracker.elapsedMs();
          if (t.typedResult.kind === "waiting" && this.emitSafely({
            kind: "typed_result",
            outcome: "no_result",
            timeSinceTypedMs: e - t.typedResult.typedAtMs
          }), t.openedEmitted && !this.accessTracker.isSelected) {
            const n = JSON.stringify([...this.accessTracker.availableSources]);
            this.emitSafely({
              kind: "abandoned",
              ...this.sharedFields(t),
              queryLength: t.lastRanked.queryLength,
              queryChangeCount: t.queryChangeCount,
              openDurationMs: e,
              availableSourcesJson: n
            });
          }
          this.accessTracker.end();
        }
        sharedFields(t) {
          const e = t.lastRanked;
          return {
            sessionId: t.sessionId,
            rankerVersion: xcv,
            scope: t.lastMode,
            itemCount: e.itemCount,
            visibleItemCount: e.visibleItemCount,
            visibleItemTypesJson: JSON.stringify(e.visibleItems)
          };
        }
        abortSession() {
          this.session = null, this.accessTracker.abort();
        }
        emitSafely(t) {
          try {
            this.emit(t);
          } catch {}
        }
      };
    }
  });
import { useCallback as czl, useEffect as uzl, useMemo as Kcw, useRef as Mcv } from "./react-runtime/react/esm-index-production.js";
function Ycw(t) {
  const {
      onEvent: e,
      isOpen: n,
      query: i,
      mode: r,
      anchoredTrayMode: s,
      sections: o,
      expandedSections: a
    } = t,
    l = jo(e),
    c = Mcv(null);
  c.current === null && e !== void 0 && (c.current = new Pcv(_ => {
    l.current?.(_);
  }));
  const u = c.current,
    d = jo({
      sections: o,
      expandedSections: a,
      query: i,
      mode: r,
      anchoredTrayMode: s
    }),
    h = Mcv(!1);
  uzl(() => {
    u?.handleOpenChange(n, d.current);
  }, [n, d, u]), uzl(() => {
    n && u?.update({
      sections: o,
      expandedSections: a,
      query: i,
      mode: r,
      anchoredTrayMode: s
    });
  }, [s, a, n, r, i, o, u]), uzl(() => () => {
    c.current?.dispose();
  }, []);
  const p = czl(_ => {
      const b = h.current ? "click" : "keyboard";
      h.current = !1, u?.notifySelect(_, b, d.current);
    }, [d, u]),
    f = czl(() => {
      h.current = !0;
    }, []),
    g = czl(() => {
      h.current = !1;
    }, []);
  return Kcw(() => {
    if (u !== null) return {
      notifySelect: p,
      markPointerSelection: f,
      resetPointerSelection: g
    };
  }, [f, p, g, u]);
}
var Xcw = L({
  "useMentionMenuTelemetry.js"() {
    "use strict";

    E(), Rt(), lzl();
  }
});
import { jsx as Dcv } from "./react-runtime/react/esm-jsx-runtime-production.js";
function Qcw({
  id: t,
  onSelect: e
}) {
  return {
    id: t,
    name: "Back",
    type: "action",
    icon: Dcv($t, {
      color: "tertiary",
      name: "arrow-left",
      size: "sm"
    }),
    trayTrailing: Dcv(yWe, {
      shortcut: "ESC",
      size: "sm"
    }),
    isNavigationRow: !0,
    closeOnSelect: !1,
    onSelect: e
  };
}
var Zcw = L({
  "createPromptInputTrayBackRow.react.js"() {
    "use strict";

    E(), Rt();
  }
});
function Jcw(t, e) {
  return t !== void 0 && t.anchoredTrayMode === e.anchoredTrayMode && t.resolveChip === e.resolveChip && t.renderPastChatTooltip === e.renderPastChatTooltip && t.renderPastChatIcon === e.renderPastChatIcon && t.resolveMentionTooltip === e.resolveMentionTooltip;
}
function dzl() {
  let t = new WeakMap(),
    e;
  const n = {
    current: void 0
  };
  return {
    onMentionSelect: n,
    beginBuild: (i, r) => {
      n.current = r, Jcw(e, i) || (e = i, t = new WeakMap());
    },
    resolveRow: ({
      item: i,
      highlightQuery: r,
      buildBase: s,
      applyHighlights: o
    }) => {
      const a = t.get(i);
      if (a !== void 0) return a.highlightQuery !== r && (a.highlightQuery = r, a.row = r.length === 0 ? a.base : o(a.base)), a.row;
      const l = s(),
        c = r.length === 0 ? l : o(l);
      return t.set(i, {
        base: l,
        highlightQuery: r,
        row: c
      }), c;
    }
  };
}
var Ncv = L({
  "mentionMenuRowCache.js"() {
    "use strict";

    E();
  }
});
import { jsx as cce } from "./react-runtime/react/esm-jsx-runtime-production.js";
function euw({
  label: t,
  tone: e
}) {
  return cce("span", {
    "data-mcp-status-tone": e,
    ...Ma($5i.mcpStatus, Ucv[e]),
    children: t
  });
}
function tuw({
  fileName: t,
  isAnchoredTray: e
}) {
  const n = AWe();
  return cce(I4, {
    name: t,
    size: e ? wxa : n !== "seti" ? k_i : Bcv
  });
}
function nuw(t, e, n, i) {
  if (t.insertAsSlashCommand) return cce($t, {
    name: "git-branch"
  });
  if (j5i(t)) {
    const s = i?.(t);
    if (s !== void 0) return s;
  }
  if (t.menuIcon) return cce($t, {
    name: t.menuIcon
  });
  const r = e(djr(t));
  if (r.icon.kind === "cursor") return cce($t, {
    name: r.icon.name
  });
  if (r.icon.kind === "image") {
    const s = t.iconSrc ?? r.icon.src;
    return n ? cce(w_i, {
      fallback: cce($t, {
        name: "logo-mcp",
        size: "sm"
      }),
      src: s
    }) : cce(ajr, {
      src: s,
      statusDot: r.statusDot
    });
  }
  return cce(tuw, {
    fileName: r.icon.fileName,
    isAnchoredTray: n
  });
}
function j5i(t) {
  return t.payload?.case === "pastChatSelection";
}
function Lcv(t) {
  return t.payload?.case === "pastChatSelection" && t.payload.isSideChat === !0;
}
function hzl(t) {
  return t.type === "canvas" && t.payload?.case === "canvasSelection";
}
function iuw(t) {
  return j5i(t) && !Lcv(t) || hzl(t);
}
function ruw(t, e) {
  switch (e) {
    case "all":
      return t;
    case "files_and_folders":
      return t.filter(n => n.type === "file" || n.type === "code" || n.type === "folder");
    case "docs":
      return t.filter(n => n.type === "doc");
    case "browser":
      return t.filter(n => n.type === "browser");
    case "terminals":
      return t.filter(n => n.type === "terminal");
    case "past_chats":
      return t.filter(j5i);
    case "canvases":
      return t.filter(hzl);
    case "branch_diff_main":
      return [];
    default:
      {
        const n = e;
        throw new Error(`Unhandled mention menu mode: ${n}`);
      }
  }
}
function Ocv(t) {
  switch (t) {
    case "all":
      return "Mentions";
    case "files_and_folders":
      return "Files & Folders";
    case "docs":
      return "Docs";
    case "terminals":
      return "Terminals";
    case "past_chats":
      return "Past Chats";
    case "canvases":
      return "Canvas";
    case "branch_diff_main":
      return "Branch (Diff with Main)";
    case "browser":
      return "Browser";
    default:
      {
        const e = t;
        throw new Error(`Unhandled mention menu mode title: ${e}`);
      }
  }
}
function suw(t, e = {}) {
  return t === "all" ? e.isForced === !0 ? e : void 0 : {
    ...e,
    scope: t
  };
}
function Fcv(t, e) {
  return t.length > 0 ? [{
    title: e,
    items: t
  }] : [];
}
function pzl(t) {
  return {
    id: t.id,
    name: t.name,
    searchAliases: t.searchAliases,
    description: t.description,
    icon: t.icon,
    trayTrailing: t.trailing,
    type: "action",
    isNavigationRow: !0,
    closeOnSelect: !1,
    onSelect: t.onSelect
  };
}
function mzl(t) {
  return t === "branch" || t === "browser";
}
function ouw(t) {
  return [...t.filter(e => e.type === "mcp"), ...t.filter(e => e.type !== "mcp")];
}
function auw(t) {
  let e = 0;
  for (; e < t.length && t[e].type === "mcp";) e++;
  for (; e < t.length && mzl(t[e].type);) e++;
  return e;
}
function luw(t, e, n, i, r = M_e, s, o = {}, a) {
  const l = o.showPastChatMentions !== !1,
    c = l ? t : t.filter(S => !j5i(S)),
    u = s?.current,
    d = ruw(c, n),
    h = o.anchoredTrayMode ? e.trim() : "",
    p = S => {
      if (h.length === 0 || S === void 0) return;
      const k = _Da({
        text: S,
        query: h
      });
      return k.length > 0 ? k : void 0;
    },
    f = o.rowCache ?? dzl();
  f.beginBuild({
    anchoredTrayMode: o.anchoredTrayMode === !0,
    resolveChip: r,
    renderPastChatTooltip: u,
    renderPastChatIcon: o.renderPastChatIcon,
    resolveMentionTooltip: a?.current
  }, i.onMentionSelect);
  const g = S => {
      const k = j5i(S),
        w = Lcv(S),
        T = hzl(S),
        I = S.type === "mcp",
        A = o.anchoredTrayMode === !0 && S.lastUsedTime !== void 0 && S.lastUsedTime > 0 ? ewn(new Date(S.lastUsedTime), {
          longDateAfterDays: 30
        }) : void 0;
      let P, M;
      if (k) {
        const U = w ? "Side Chat" : S.parentName;
        P = U === void 0 ? A : A ? `${A} \u2219 ${U}` : U;
      } else T ? P = A : I && o.anchoredTrayMode === !0 ? (P = Ncs(S.mcpSource), M = S.secondaryText !== void 0 ? cce(euw, {
        label: S.secondaryText,
        tone: S.mcpStatusTone ?? "tertiary"
      }) : void 0) : I ? P = S.secondaryText ?? S.description : P = S.description ?? S.secondaryText;
      const N = I && o.anchoredTrayMode === !0 ? () => cce(Dat, {
          description: Fpl(S.description, S.mcpVisibleName ?? S.label),
          path: Ncs(S.mcpSource),
          preserveTitle: !0,
          title: S.label || "MCP server"
        }) : void 0,
        O = k && u ? () => u(S) : o.anchoredTrayMode === !0 ? a?.current?.(S) ?? N : void 0;
      return {
        id: S.id,
        name: S.label,
        description: P,
        searchAliases: T ? ["canvas"] : void 0,
        labelMatch: void 0,
        descriptionMatch: void 0,
        icon: nuw(S, r, o.anchoredTrayMode === !0, o.renderPastChatIcon),
        type: "mention",
        lastUsedTime: S.lastUsedTime,
        trayTrailing: M,
        trayRowActions: S.trayRowActions,
        tooltipWidth: S.type === "file" || S.type === "folder" || S.type === "code" ? "wide" : void 0,
        payload: {
          _tag: Zsl,
          mentionItem: S
        },
        ...(O ? {
          tooltip: O
        } : {}),
        onSelect: () => f.onMentionSelect.current?.(S)
      };
    },
    _ = S => ({
      ...S,
      labelMatch: p(S.name),
      descriptionMatch: p(S.description)
    }),
    b = S => f.resolveRow({
      item: S,
      highlightQuery: h,
      buildBase: () => g(S),
      applyHighlights: _
    });
  if (o.anchoredTrayMode) {
    const S = `anchored-tray-mentions-${n}`;
    if (n !== "all") return e.trim().length > 0 && d.length === 0 ? [] : [{
      id: S,
      title: "",
      items: [Qcw({
        id: vzl,
        onSelect: () => i.onCategorySelect("all")
      }), ...d.map(b)]
    }];
    const k = [{
        row: pzl({
          id: Wcv,
          name: "Chats",
          searchAliases: ["Past"],
          icon: cce($t, {
            name: "chat-bubbles"
          }),
          trailing: cce($t, {
            color: "tertiary",
            name: "chevron-right",
            size: "sm"
          }),
          onSelect: () => i.onCategorySelect("past_chats")
        }),
        enabled: l
      }, {
        row: pzl({
          id: Gcv,
          name: "Canvas",
          icon: cce($t, {
            name: "brush"
          }),
          trailing: cce($t, {
            color: "tertiary",
            name: "chevron-right",
            size: "sm"
          }),
          onSelect: () => i.onCategorySelect("canvases")
        }),
        enabled: !0
      }].filter(N => N.enabled).map(N => N.row),
      w = e.trim().length === 0 ? k : Los(k, e),
      T = ouw(d),
      I = o.heldOrder === void 0 ? T : Dnv({
        entries: T,
        order: o.heldOrder,
        idOf: N => N.id
      }),
      A = [...I.filter(N => mzl(N.type)).map(b), ...w];
    if (e.trim().length === 0) {
      const N = I.filter(O => !mzl(O.type) && !iuw(O)).slice(0, qcv).map(b);
      return [{
        id: S,
        title: "",
        items: A
      }, ...(N.length > 0 ? [{
        id: `${S}-additional`,
        title: "",
        items: N
      }] : [])];
    }
    const P = I.map(b);
    if (w.length === 0) return P.length > 0 ? [{
      id: S,
      title: "",
      items: P
    }] : [];
    const M = auw(I);
    return [{
      id: S,
      title: "",
      items: [...P.slice(0, M), ...w, ...P.slice(M)]
    }];
  }
  if (e.length === 0) {
    const S = $cv.filter(w => w.id === Hcv ? l : !0).map(w => pzl({
      id: w.id,
      name: w.label,
      icon: cce($t, {
        name: w.iconName
      }),
      onSelect: () => i.onCategorySelect(w.mode)
    }));
    if (n === "all") {
      const w = d.slice(0, jcv).map(b);
      return [...(w.length > 0 ? [{
        id: fzl,
        title: "",
        items: w
      }] : []), {
        id: gzl,
        title: "",
        items: S
      }];
    }
    const k = d.map(b);
    return Fcv(k, Ocv(n));
  }
  const y = d.map(b);
  return y.length === 0 ? [] : Fcv(y, "Results");
}
var Bcv,
  $5i,
  Ucv,
  jcv,
  fzl,
  gzl,
  $cv,
  Hcv,
  Wcv,
  Gcv,
  vzl,
  qcv,
  cuw = L({
    "buildMentionMenuSections.react.js"() {
      "use strict";

      E(), nf(), Rt(), Zcw(), qLn(), ERn(), lp(), Ncv(), Bcv = 18, $5i = {
        mcpStatus: {
          khDVqt: "glass-uxw1ft",
          $$css: !0
        },
        mcpStatusWarning: {
          kMwMTN: "glass-1izesbo",
          $$css: !0
        },
        mcpStatusError: {
          kMwMTN: "glass-1jh5svw",
          $$css: !0
        },
        mcpStatusTertiary: {
          kMwMTN: "glass-4b2ntj",
          $$css: !0
        }
      }, Ucv = {
        warning: $5i.mcpStatusWarning,
        error: $5i.mcpStatusError,
        tertiary: $5i.mcpStatusTertiary
      }, jcv = 3, fzl = "mention-menu-empty-top", gzl = "mention-menu-empty-categories", $cv = [{
        id: "files-and-folders",
        label: "Files & Folders",
        mode: "files_and_folders",
        iconName: "folder"
      }, {
        id: "past-chats",
        label: "Past Chats",
        mode: "past_chats",
        iconName: "chat-bubbles"
      }], Hcv = "past-chats", Wcv = "anchored-tray-browse-past-chats", Gcv = "anchored-tray-browse-canvases", vzl = "anchored-tray-back", qcv = 10;
    }
  });
import { useCallback as Uye, useDeferredValue as uuw, useLayoutEffect as zcv, useMemo as H5i, useRef as Oxs, useState as _zl } from "./react-runtime/react/esm-index-production.js";
function duw(t, e) {
  return t === "all" && e.length === 0 ? new Set([fzl, gzl]) : new Set();
}
function huw(t, e, n) {
  if (t.isDestroyed) return;
  const {
    state: i
  } = t;
  let r;
  i.doc.descendants((o, a) => r !== void 0 ? !1 : o.type.name === Vcv && o.attrs.uuid === e ? (r = a, !1) : !0);
  const s = r === void 0 ? null : i.doc.nodeAt(r);
  r === void 0 || !s || t.view.dispatch(i.tr.setNodeMarkup(r, void 0, {
    ...s.attrs,
    rawText: n.rawText,
    payload: n.payload
  }).setMeta("addToHistory", !1));
}
function puw(t, e) {
  return t.length === e.length && t.every((n, i) => n === e[i]);
}
function muw(t, e, n) {
  if (t.kind === "top" || t.query === e || n === null) return t;
  const i = n.rows.map(r => r.item.id);
  return {
    ...t,
    index: Math.max(0, Math.min(t.index, i.length - 1)),
    order: i,
    query: e
  };
}
function fuw(t, e) {
  if (t.kind === "top") return 0;
  if (e === null) return t.index;
  if (e.itemCount === 0) return 0;
  const n = t.order[t.index],
    i = e.rows.findIndex(r => r.item.id === n);
  return i === -1 ? Math.min(t.index, e.itemCount - 1) : i;
}