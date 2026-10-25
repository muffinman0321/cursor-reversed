function prT(t) {
  const e = drT(4),
    {
      editor: n,
      onClose: i,
      ref: r
    } = t;
  let s;
  return e[0] !== n || e[1] !== i || e[2] !== r ? (s = hrT(W1_, {
    config: c2_,
    editor: n,
    onClose: i,
    ref: r
  }), e[0] = n, e[1] = i, e[2] = r, e[3] = s) : s = e[3], s;
}
var c2_,
  mrT = L({
    "plan-find-bar.react.js"() {
      "use strict";

      E(), Av(), Bm(), G1_(), c2_ = {
        visibleContextKey: ZDi.key,
        nextMatchCommandId: WJg,
        previousMatchCommandId: GJg,
        closeCommandId: HJg,
        nextMatchEvent: "planFindNextMatchRequested",
        previousMatchEvent: "planFindPreviousMatchRequested",
        closeEvent: "planFindCloseRequested",
        dataComponent: "plan-tab-find-bar",
        zIndex: 2
      };
    }
  });
function frT(t, e, n = {}) {
  const i = {
    ...n,
    name: t.name,
    overview: t.overview,
    todos: t.todos.map(r => ({
      id: r.id,
      content: r.content,
      status: r.status,
      dependencies: r.dependencies ? [...r.dependencies] : []
    }))
  };
  return `${jze(i)}

${e}`;
}
function u2_(t) {
  const e = Uze(t),
    n = e || _Ri(t),
    i = n.frontmatter,
    r = (i.todos ?? []).map(o => ({
      id: o.id || crypto.randomUUID(),
      content: o.content,
      status: o.status ?? "pending",
      dependencies: o.dependencies
    })),
    s = {
      ...i,
      name: i.name || "Plan",
      overview: i.overview || "",
      todos: r.map(o => ({
        id: o.id,
        content: o.content,
        status: o.status,
        dependencies: o.dependencies ? [...o.dependencies] : []
      }))
    };
  return {
    frontmatter: s,
    plan: {
      name: s.name,
      overview: s.overview,
      todos: r
    },
    body: n.body
  };
}
var d2_,
  H7s,
  h2_,
  grT = L({
    "plan-tab-content-model.js"() {
      "use strict";

      E(), qt(), Ve(), vv(), sMe(), d2_ = {
        name: "Plan",
        overview: "",
        todos: []
      }, H7s = {
        serializedMarkdown: "",
        plan: d2_,
        body: "",
        bodySourceVersion: 0,
        isDirty: !1,
        isReadonly: !0,
        isLoading: !1,
        error: void 0
      }, h2_ = class extends at {
        constructor(t) {
          super(), this._options = t, this._onDidChangeSnapshot = this._register(new Ze()), this.onDidChangeSnapshot = this._onDidChangeSnapshot.event, this._onDidChangeDirty = this._register(new Ze()), this.onDidChangeDirty = this._onDidChangeDirty.event, this._contentDisposables = this._register(new Pt()), this._modelDisposables = this._register(new Pt()), this._hasStarted = !1, this._loadGeneration = 0, this._bodySourceVersion = 0, this._lastBody = "", this._isLoading = !0, this._isApplyingLocalEdit = !1, this._fallbackSerializedMarkdown = "", this._snapshot = {
            ...H7s,
            plan: {
              name: "Loading...",
              overview: "",
              todos: []
            },
            isReadonly: t.isReadonly,
            isLoading: !0
          };
        }
        get planId() {
          return this._options.planId;
        }
        get isReadonly() {
          return this._snapshot.isReadonly;
        }
        get isDirty() {
          return this._snapshot.isDirty;
        }
        get snapshot() {
          return this._snapshot;
        }
        subscribeSnapshot(t) {
          return this.onDidChangeSnapshot(() => t());
        }
        start() {
          this._hasStarted || (this._hasStarted = !0, this._contentDisposables.add(this._options.agentReference.onDidPlanChange(({
            planId: t
          }) => {
            t === this._options.planId && this._reloadIfModelUriChanged();
          })), this._contentDisposables.add(this._options.textFileService.files.onDidChangeDirty(t => {
            this._modelReference?.uri.toString() === t.resource.toString() && this._emitSnapshot();
          })), this._contentDisposables.add(this._options.fileService.onDidFilesChange(t => {
            const e = this._modelReference?.uri;
            e && t.contains(e, hz.UPDATED, hz.ADDED) && this._reloadFromDiskIfClean();
          })), this.load());
        }
        stop() {
          this._hasStarted = !1, this._loadGeneration++, this._contentDisposables.clear(), this._clearModelReference();
        }
        async load() {
          const t = ++this._loadGeneration;
          this._isLoading = !0, this._error = void 0, this._emitSnapshot();
          try {
            const e = await this._options.agentReference.createPlanContentModelReference(this._options.planId);
            if (t !== this._loadGeneration || !this._hasStarted) {
              e?.modelRef.dispose();
              return;
            }
            if (!e) {
              this._clearModelReference(), await this._loadFallbackContent(t, !0);
              return;
            }
            this._setModelReference(e), this._isLoading = !1, this._fallbackSerializedMarkdown = "", this._error = void 0, this._emitSnapshot("external", !0);
          } catch (e) {
            if (t !== this._loadGeneration || !this._hasStarted) return;
            this._clearModelReference(), await this._loadFallbackContent(t, !0, e);
          }
        }
        updateRichPlan(t, e) {
          if (this._snapshot.isReadonly) return;
          const n = this._modelReference?.modelRef.object.textEditorModel;
          if (!n) return;
          let i;
          try {
            i = u2_(n.getValue()).frontmatter;
          } catch (s) {
            this._error = s, this._emitSnapshot();
            return;
          }
          const r = frT(t, e, i);
          if (r !== n.getValue()) {
            this._isApplyingLocalEdit = !0;
            try {
              n.setValue(r);
            } finally {
              this._isApplyingLocalEdit = !1;
            }
          }
        }
        async save() {
          if (!this._snapshot.isReadonly) try {
            await this._options.agentReference.savePlanContent(this._options.planId), this._error = void 0, this._emitSnapshot();
          } catch (t) {
            throw this._error = t, this._emitSnapshot(), t;
          }
        }
        async revert() {
          const t = this._modelReference?.uri;
          if (t) try {
            await this._options.textFileService.revert(t, {
              force: !0
            }), this._error = void 0, this._emitSnapshot();
          } catch (e) {
            throw this._error = e, this._emitSnapshot(), e;
          }
        }
        async _reloadIfModelUriChanged() {
          const t = ++this._loadGeneration;
          try {
            const e = await this._options.agentReference.createPlanContentModelReference(this._options.planId);
            if (t !== this._loadGeneration || !this._hasStarted) {
              e?.modelRef.dispose();
              return;
            }
            if (!e) {
              this._clearModelReference(), await this._loadFallbackContent(t, !1);
              return;
            }
            if (this._modelReference?.uri.toString() === e.uri.toString()) {
              if (e.modelRef.dispose(), await this._reloadFromDiskIfClean(), t !== this._loadGeneration || !this._hasStarted) return;
              this._isLoading = !1, this._emitSnapshot();
              return;
            }
            this._setModelReference(e), this._isLoading = !1, this._fallbackSerializedMarkdown = "", this._error = void 0, this._emitSnapshot("external", !1);
          } catch (e) {
            if (t !== this._loadGeneration || !this._hasStarted) return;
            this._clearModelReference(), await this._loadFallbackContent(t, !1, e);
          }
        }
        async _reloadFromDiskIfClean() {
          const t = this._modelReference?.uri;
          if (!(!t || this._options.textFileService.isDirty(t))) try {
            await this._options.textFileService.revert(t, {
              force: !0
            });
          } catch {}
        }
        async _loadFallbackContent(t, e, n) {
          try {
            const i = await this._options.agentReference.getPlanContent(this._options.planId);
            if (t !== this._loadGeneration || !this._hasStarted) return;
            if (i === void 0 && n !== void 0) {
              this._fallbackSerializedMarkdown = "", this._isLoading = !1, this._error = n, this._emitSnapshot();
              return;
            }
            this._fallbackSerializedMarkdown = i ?? "", this._isLoading = !1, this._error = void 0, this._emitSnapshot("external", e);
          } catch (i) {
            if (t !== this._loadGeneration || !this._hasStarted) return;
            this._fallbackSerializedMarkdown = "", this._isLoading = !1, this._error = n ?? i, this._emitSnapshot();
          }
        }
        _setModelReference(t) {
          this._clearModelReference(), this._modelReference = t, this._modelDisposables.add(t.modelRef), this._modelDisposables.add(t.modelRef.object.textEditorModel.onDidChangeContent(() => {
            this._emitSnapshot(this._isApplyingLocalEdit ? "local" : "external", !1);
          }));
        }
        _clearModelReference() {
          this._modelReference = void 0, this._modelDisposables.clear();
        }
        _getDirtyState() {
          const t = this._modelReference?.uri;
          return t ? this._options.textFileService.isDirty(t) : !1;
        }
        _getReadonlyState() {
          const t = this._modelReference?.modelRef.object.isReadonly();
          return this._options.isReadonly || t !== !1;
        }
        _getSerializedMarkdown() {
          return this._modelReference?.modelRef.object.textEditorModel.getValue() ?? this._fallbackSerializedMarkdown;
        }
        _computeSnapshot(t, e) {
          const n = this._getSerializedMarkdown();
          try {
            const {
              plan: i,
              body: r
            } = u2_(n);
            return t !== void 0 && ((e || t === "external" && r !== this._lastBody) && this._bodySourceVersion++, this._lastBody = r), {
              serializedMarkdown: n,
              plan: i,
              body: r,
              bodySourceVersion: this._bodySourceVersion,
              isDirty: this._getDirtyState(),
              isReadonly: this._getReadonlyState(),
              isLoading: this._isLoading,
              error: this._error
            };
          } catch (i) {
            return {
              ...H7s,
              serializedMarkdown: n,
              bodySourceVersion: this._bodySourceVersion,
              isDirty: this._getDirtyState(),
              isReadonly: this._getReadonlyState(),
              isLoading: this._isLoading,
              error: i
            };
          }
        }
        _emitSnapshot(t, e = !1) {
          const n = this._snapshot.isDirty;
          this._snapshot = this._computeSnapshot(t, e);
          const i = n !== this._snapshot.isDirty;
          this._onDidChangeSnapshot.fire(this._snapshot), i && this._onDidChangeDirty.fire(this._snapshot.isDirty);
        }
      };
    }
  });
import { useState as vrT } from "./react-runtime/react/esm-index-production.js";
function _rT(t, e) {
  const [n, i] = vrT(t);
  n !== t && (i(t), t || e(!1));
}
var brT = L({
    "use-close-cta-menu-when-disabled.react.js"() {
      "use strict";

      E();
    }
  }),
  p2_ = {};
fa(p2_, {
  PlanTabContent: () => SrT
});
import { useCallback as sH, useEffect as I$i, useMemo as W7s, useRef as TTc, useState as rBn, useSyncExternalStore as yrT } from "./react-runtime/react/esm-index-production.js";
import { jsx as xht, jsxs as m2_ } from "./react-runtime/react/esm-jsx-runtime-production.js";
function SrT(t) {
  const {
      planId: e,
      planTitle: n,
      planAgentId: i
    } = t,
    {
      workspace: r,
      resolvedAgentReference: s
    } = _f(),
    o = i !== void 0 && i !== s.header.id ? i : void 0,
    a = tq(o),
    l = o === void 0 ? s : a.kind === "ready" ? a.agentReference : void 0,
    c = o !== void 0 && a.kind === "loading",
    u = o !== void 0 && a.kind === "error",
    d = Qe(fC),
    {
      isActive: h,
      manager: p,
      groupId: f,
      tabId: g
    } = o$(),
    _ = TTc(null),
    [b, y] = rBn(null),
    S = TTc(null),
    [k, w] = rBn(!1),
    [T, I] = rBn(!1),
    [A, P] = rBn(!1),
    [M, N] = rBn(!1),
    [O, U] = rBn(null),
    {
      latestPlan: j
    } = bTc(l),
    $ = Op(rev),
    H = Op(sev),
    W = Op($Jg),
    z = ji(r, Om),
    K = Qe(ia),
    G = ji(r, Vu),
    Y = LiT({
      composerDataHandle: l?.composerDataHandle,
      modelConfigService: z,
      reactiveStorageService: K,
      storageService: G,
      isPickerOpen: k
    }),
    Q = Y !== void 0,
    X = ji(r, Zr),
    ee = ji(r, Lc),
    te = ji(r, lv),
    ie = ji(r, a_),
    re = sH(fn => {
      U3n(X, "glass_plan_execution", fn);
    }, [X]),
    se = ji(r, J_),
    oe = se.getWorkspace().folders[0]?.name,
    le = ji(r, z4),
    ce = ji(r, eb),
    ae = Qe(Sb),
    de = ji(r, el),
    ue = Qe(Mw),
    pe = ji(r, dh),
    me = Qe(Pr),
    fe = Qe(Kce),
    be = ji(r, _Ee),
    ge = W7s(() => dTl(be), [be]),
    {
      planId: _e,
      isReadonlyPlan: Ee,
      filename: ye
    } = W7s(() => {
      const fn = typeof e == "string" && e.trim().length > 0 ? e : void 0,
        xn = fn ?? j?.planId ?? null;
      let di = j?.readonly ?? !0;
      fn !== void 0 && j?.planId !== fn && (di = !0);
      const Vn = typeof n == "string" && n.trim().length > 0 ? n : j?.title,
        Ti = Vn ? `${Vn}.plan.md` : "plan.md";
      return {
        planId: xn,
        isReadonlyPlan: di,
        filename: Ti
      };
    }, [e, n, j?.planId, j?.readonly, j?.title]),
    {
      buildStatus: Te,
      isStreaming: Ce
    } = YR_(l, _e),
    {
      onAddToChat: De,
      addToChatShortcut: Re
    } = JiT({
      workspace: r,
      planEditorRef: _,
      planId: _e,
      filename: ye,
      isActive: h
    });
  I$i(() => {
    let fn = !1;
    const xn = async () => {
      if (!_e || Ce) {
        fn || P(!1);
        return;
      }
      const Vn = se.getWorkspace().folders[0]?.uri;
      if (!Vn) {
        fn || P(!1);
        return;
      }
      try {
        const Ti = await le.getRegistryEntryById(_e);
        if (fn) return;
        if (!Ti) {
          P(!1);
          return;
        }
        const hi = js(Vn, ".cursor", "plans");
        P(!Iu.isEqualOrParent(Ti.uri, hi));
      } catch (Ti) {
        fn || P(!1), ee.error("[PlanTabContent] Failed to resolve plan workspace location:", Ti);
      }
    };
    if (xn(), !l || !_e) return () => {
      fn = !0;
    };
    const di = l.onDidPlanChange(({
      planId: Vn
    }) => {
      Vn === _e && xn();
    });
    return () => {
      fn = !0, di.dispose();
    };
  }, [le, Ce, ee, _e, l, se]);
  const Me = W7s(() => fn => {
      if (eot(fn)) {
        let xn;
        fn.startsWith("file://") ? xn = fn : fn.startsWith("/") ? xn = `file://${fn}` : xn = se.resolveRelativePath(fn).toString(), ue.setEditorPanelVisibility({
          source: "local-user-intent",
          visible: !0
        }), pe.activateFileTab({
          uriString: xn
        });
        return;
      }
      ce.open(fn, {
        fromUserGesture: !0
      }).catch(xn => {
        ee.error("[PlanTabContent] Error opening link:", fn, xn);
      });
    }, [ee, se, ce, ue, pe]),
    Fe = W7s(() => {
      if (!(!l || !_e)) return new h2_({
        agentReference: l,
        textFileService: te,
        fileService: ie,
        planId: _e,
        isReadonly: Ee
      });
    }, [ie, Ee, _e, l, te]);
  I$i(() => (Fe?.start(), () => {
    Fe?.stop();
  }), [Fe]);
  const we = sH(fn => {
      if (!Fe) return () => {};
      const xn = Fe.subscribeSnapshot(fn);
      return () => xn.dispose();
    }, [Fe]),
    $e = sH(() => Fe?.snapshot ?? H7s, [Fe]),
    Le = yrT(we, $e, $e);
  I$i(() => {
    p.setDirty({
      groupId: f,
      tabId: g,
      dirty: Le.isDirty
    });
  }, [f, p, Le.isDirty, g]);
  const {
      setPendingMode: qe
    } = e6s(),
    {
      canUseCloud: Ue,
      cloudAvailability: Pe,
      selectedTarget: Oe
    } = hp_(l),
    it = me.checkFeatureGate("expose_plan_build_in_cloud_entrypoint", {
      disableExposureLog: !0
    }) && poc(Pe),
    rt = l?.header.source === "local",
    Ke = KAs(l?.composerDataHandle),
    nt = Te !== "complete",
    ze = nt && !Ce && Te !== "active" && _e !== null,
    ht = QWi(l?.header, nt && l?.header.source === "local").some(fn => fn.targetType === "cloud"),
    xe = ht && (Ue || it),
    lt = ze && ht && l?.header.source === "local",
    He = xe || lt,
    {
      ensureCloudGithubAccess: Ne
    } = nnn({
      cloudAvailability: Pe,
      openConnectModalForNoRepo: lt,
      selectedTarget: Oe,
      source: "cloud-agent"
    }),
    tt = sH(async fn => {
      if (!(!_e || !l)) {
        if (qe(void 0), fn === "background" && l.header.source === "local") {
          const xn = () => fe.getMigrationTargetsForAgent(l.header).find(Vn => Vn.targetType === "cloud");
          let di = xn();
          if (di || (await fe.whenMigrationTargetInputsReady(), di = xn()), !di) {
            ee.error("[PlanTabContent] No cloud migration target available for plan build."), CQ_(de);
            return;
          }
          if (!h7l(di.environment) && (it || lt) && !(await Ne()).isAvailable) return;
          X.trackEvent("glass.cloud_agent.submitted", {
            entrypoint: "plan_tab_build_in_cloud"
          }), fe.migrateAgent({
            sourceAgentId: l.header.id,
            targetEnvironment: di.environment,
            targetLabel: di.label,
            planBuild: {
              planId: _e
            },
            entrypoint: "plan_tab_build_in_cloud"
          });
          return;
        }
        l.executePlan({
          planId: _e,
          unifiedMode: fn === "agent" ? "agent" : void 0
        }).catch(xn => {
          ee.error("[PlanTabContent] Failed to execute plan:", xn);
        });
      }
    }, [X, fe, Ne, ee, de, _e, l, qe, it, lt]),
    ot = sH(() => {
      !l || !_e || (qe(void 0), _Fi({
        agentReference: l,
        analyticsService: X,
        entrypoint: "build_in_parallel"
      }), n2_({
        agentReference: l,
        onBuild: () => l.executePlan({
          planId: _e,
          unifiedMode: "multitask",
          skipSubmission: !0
        }),
        submitEventCtx: {
          entry: "click",
          source: "unknown"
        }
      }).catch(fn => {
        ee.error("[PlanTabContent] Failed to start parallel build in multitask mode:", fn);
      }));
    }, [X, ee, _e, l, qe]),
    gt = sH(async (fn, xn) => {
      if (_e) try {
        Fe?.isDirty && (await Fe.save());
        const di = await le.getRegistryEntryById(_e);
        if (!di) return;
        const Vn = fn.map(Ti => ({
          id: Ti.id,
          content: Ti.content,
          status: Ti.status,
          dependencies: Ti.dependencies ? [...Ti.dependencies] : []
        }));
        await le.buildSelectedTodosInNewAgent(di.uri, Vn);
      } catch (di) {
        ee.error("[PlanTabContent] Failed to build selected todos in new agent:", di);
      }
    }, [le, ee, Fe, _e]),
    pt = sH(fn => {
      if (!Fe) return;
      const xn = Fe.snapshot;
      Fe.updateRichPlan({
        ...xn.plan,
        ...fn
      }, xn.body);
    }, [Fe]),
    mt = sH(fn => {
      Fe && Fe.updateRichPlan(Fe.snapshot.plan, fn);
    }, [Fe]),
    bt = sH(() => {
      if (!h || !Fe || Ce) return;
      const fn = Fe.isDirty;
      Fe.save().then(() => {
        if (!fn) return;
        const xn = l?.composerDataHandle.composerId,
          di = l?.composerDataHandle.data.latestChatGenerationUUID;
        X.trackEvent("composer.plan_mode.plan_manually_edited", {
          mode: "rich",
          composerId: xn,
          invocationID: di
        });
      }).catch(xn => {
        ee.error("[PlanTabContent] Failed to save plan:", xn);
      });
    }, [X, h, Ce, ee, Fe, l]),
    It = sH(() => {
      if (!Fe || !_e || Ce) return;
      const fn = se.getWorkspace().folders[0]?.uri;
      fn && (async () => {
        try {
          await Fe.save();
          const xn = await le.getRegistryEntryById(_e);
          if (!xn) return;
          await le.movePlanToWorkspace(xn.uri, fn);
        } catch (xn) {
          ee.error("[PlanTabContent] Failed to save plan to workspace:", xn);
        }
      })();
    }, [le, Ce, ee, _e, Fe, se]),
    Et = sH(() => {
      ae.writeText(Le.serializedMarkdown).then(() => {
        de.notify({
          severity: ii.Info,
          message: "Copied plan markdown to clipboard",
          id: lm.copyPlanMarkdown
        });
      }).catch(fn => {
        ee.error("[PlanTabContent] Failed to copy plan as markdown:", fn);
      });
    }, [ae, ee, de, Le.serializedMarkdown]);
  du("saveActiveEditorRequested", bt);
  const Tt = sH(() => {
    h && _.current?.focus();
  }, [h]);
  du("focusInEditorRequested", Tt);
  const Gt = sH(() => {
    N(!0), S.current?.focusAndSelect();
  }, []);
  du("planFindRequested", Gt, {
    enabled: h
  });
  const jt = sH(() => {
      N(!1), _.current?.focus();
    }, []),
    Ft = sH(fn => {
      _.current = fn, y(fn);
    }, []),
    Wt = sH(fn => {
      U(fn?.viewportElement ?? null);
    }, []);
  I$i(() => {
    const fn = sog.key,
      xn = b?.editor;
    if (!h || !xn) {
      d.setContext(fn, !1);
      return;
    }
    const di = () => {
      d.setContext(fn, xn.view.hasFocus());
    };
    return xn.on("focus", di), xn.on("blur", di), di(), () => {
      xn.off("focus", di), xn.off("blur", di), d.setContext(fn, !1);
    };
  }, [h, d, b, Le.isLoading, Le.bodySourceVersion]);
  const nn = sH(() => (w(!0), !0), []),
    tn = sH(() => b?.editor?.view.hasFocus() ?? !1, [b]),
    gn = sH(() => !1, []);
  Zzl({
    composerId: l?.composerDataHandle.composerId,
    kind: "plan",
    enabled: h && Q && b?.editor !== void 0 && b.editor !== null,
    isFocused: tn,
    isOpen: k,
    onCycleHotkeyParameter: gn,
    onOpen: nn
  });
  const Tn = sH(() => {
    _.current?.focus();
  }, []);
  Y1i(Tn);
  const In = TTc(void 0);
  I$i(() => {
    if (!h || !_e || !l) return;
    const fn = l.composerDataHandle.composerId,
      xn = `${fn}:${_e}`;
    if (In.current === xn) return;
    In.current = xn;
    const di = UB(l.composerDataHandle);
    X.trackEvent("composer.plan_mode.plan_viewed", {
      expanded: !0,
      opened_in_editor: !0,
      composerId: fn,
      invocationID: di?.latestChatGenerationUUID,
      model: di?.modelConfig?.modelName ?? "unknown"
    });
  }, [X, h, _e, l]);
  const en = sH(() => {
    !h || !ze || tt("agent");
  }, [tt, h, ze]);
  du("planBuildRequested", en);
  const wn = sH(() => {
    !h || !ze || I(fn => !fn);
  }, [h, ze]);
  return du("editorPanelCtaMenuRequested", wn), _rT(h && ze, I), m2_("div", {
    "data-component": "plan-tab-content",
    "data-plan-id": _e ?? void 0,
    className: "glass-78zum5 glass-dt5ytf glass-5yr21d glass-b3r6kr glass-fc7y3v glass-12h1iku",
    children: [xht(crT, {
      buildDropdownTooltip: xht(to, {
        shortcut: H,
        title: "Open build menu"
      }),
      buildMainTooltip: xht(to, {
        shortcut: $,
        title: "Build"
      }),
      buildStatus: Te,
      ctaMenuOpen: T,
      filename: ye,
      findInPlanShortcut: W,
      isStreaming: Ce,
      modelPicker: Y ? {
        ...Y,
        open: k,
        onOpenChange: w,
        onInteraction: re
      } : void 0,
      onBuild: tt,
      onBuildParallel: ot,
      onCopyAsMarkdown: Et,
      onCtaMenuOpenChange: I,
      onFind: Gt,
      onSaveToWorkspace: It,
      showCloudBuild: He,
      showSeparateCloudBuildButton: lt,
      showParallelBuild: rt,
      parallelBuildUsesMultitask: Ke,
      showSaveToWorkspace: A,
      workspaceName: oe
    }), m2_("div", {
      className: "glass-1n2onr6 glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-2lwn1j glass-h8yej3 glass-78zum5 glass-dt5ytf",
      children: [M ? xht(prT, {
        editor: b,
        onClose: jt,
        ref: S
      }) : null, xht(Uf, {
        ref: Wt,
        rootStyle: f2_.scroll,
        children: u ? xht(yp, {
          body: "Couldn't load this plan's agent."
        }) : Le.isLoading || c ? xht(e6, {
          label: "Loading plan..."
        }) : xht("div", {
          className: "glass-1qdlnc2 glass-vc5jky glass-11t971q glass-exx8yu glass-gtpwty",
          children: xht(srT, {
            addToChatShortcut: Re,
            bodySourceVersion: Le.bodySourceVersion,
            codeBlockTokenizer: ge,
            editorRef: Ft,
            initialBody: Le.body,
            isEditable: !Le.isReadonly && Te !== "active" && _e !== null,
            isStreaming: Ce,
            onAddToChat: De,
            onBodyChange: mt,
            onBuildSelectedTodos: Ce ? void 0 : gt,
            onLinkClick: Me,
            onPlanChange: pt,
            plan: Le.plan,
            selectionScrollContainer: O
          })
        })
      })]
    })]
  });
}
var f2_,
  krT = L({
    "plan-tab-content.react.js"() {
      "use strict";

      E(), Rt(), Rr(), vv(), Ja(), Sd(), j3n(), pJ(), AF(), IRt(), hMn(), Ss(), bs(), qf(), y_(), Av(), Bm(), ZWi(), $7s(), FUi(), inn(), k1(), Uk(), Jzl(), N7i(), $iT(), trT(), Yn(), S1(), C1e(), ax(), YDe(), Oie(), Cu(), xc(), dy(), Bb(), fu(), a3(), kme(), i2_(), k2t(), mee(), orT(), urT(), Xg(), mrT(), grT(), gce(), brT(), f2_ = {
        scroll: {
          kzQI83: "glass-1iyjqo2",
          kmuXW: "glass-s83m0k",
          kCS8Yb: "glass-1t1x2f9",
          kAzted: "glass-2lwn1j",
          kzqmXN: "glass-h8yej3",
          kZKoxP: "glass-5yr21d",
          $$css: !0
        }
      };
    }
  });
function wrT(t) {
  if (typeof t != "object" || t === null || !("bcId" in t) || !("repoUrl" in t) || !("repoName" in t) || !("readyAtMs" in t) || !("promoEligibleAtMs" in t)) return;
  const {
    bcId: e,
    repoUrl: n,
    repoName: i,
    readyAtMs: r,
    promoEligibleAtMs: s
  } = t;
  if (!(typeof e != "string" || e.length === 0 || typeof n != "string" || typeof i != "string" || typeof r != "number" || typeof s != "number")) return {
    bcId: e,
    repoUrl: n,
    repoName: i,
    readyAtMs: r,
    promoEligibleAtMs: s
  };
}
function CrT(t) {
  if (t === void 0) return sBn;
  try {
    const e = JSON.parse(t);
    if (typeof e != "object" || e === null) return sBn;
    const n = "eligibleSetupRuns" in e ? e.eligibleSetupRuns : void 0,
      i = Array.isArray(n) ? n.map(wrT).filter(r => r !== void 0) : [];
    return {
      isPromoActive: "isCloudEnvironmentSetupPromoActive" in e && e.isCloudEnvironmentSetupPromoActive === !0,
      hasGrantedCredit: "hasGrantedSetupOnboardingCredit" in e && e.hasGrantedSetupOnboardingCredit === !0,
      requiresTeamScopedSave: "requiresTeamScopedSave" in e && e.requiresTeamScopedSave === !0,
      amountCents: TrT("setupOnboardingPromoAmountCents" in e ? e.setupOnboardingPromoAmountCents : void 0),
      eligibleSetupRuns: i
    };
  } catch {
    return sBn;
  }
}
function TrT(t) {
  return typeof t == "number" && Number.isFinite(t) && t > 0 ? t : void 0;
}
function ETc(t) {
  if (t === void 0 || !Number.isFinite(t) || t <= 0) return;
  const e = t / 100,
    n = Number.isInteger(e);
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: n ? 0 : 2,
    maximumFractionDigits: 2
  }).format(e);
}
function G7s(t) {
  return t === void 0 ? "Cloud Agent credits" : `${t} in Cloud Agent credits`;
}
function ErT(t, e) {
  return t.filter(n => n.promoEligibleAtMs <= e);
}
function IrT(t, e) {
  let n;
  for (const i of t) i.promoEligibleAtMs > e && (n = n === void 0 ? i.promoEligibleAtMs : Math.min(n, i.promoEligibleAtMs));
  return n;
}
function xrT({
  amountLabel: t,
  isTeamScoped: e
}) {
  return e ? {
    title: t === void 0 ? "Earn Credits for your team" : `Earn ${t} in Credits`,
    byline: `Finish your setup and earn ${G7s(t)} for your team`,
    actionLabel: "Save Cloud Agent Setup"
  } : {
    title: t === void 0 ? "Earn Credits" : `Earn ${t} in Credits`,
    byline: `Finish your setup and earn ${G7s(t)}`,
    actionLabel: "Save Cloud Agent Setup"
  };
}
function ArT({
  isEnvironmentSavedToTarget: t,
  latestSaveStatus: e,
  saveStarted: n
}) {
  return n ? e === "pending" ? "saving" : e === "success" ? "saved" : e === "error" ? "failed" : t ? "saved" : "failed" : "save";
}
function RrT({
  amountLabel: t,
  hasGrantedCredit: e,
  isTeamScoped: n,
  phase: i,
  repoName: r
}) {
  const s = G7s(t),
    o = n ? "your team's account" : "your account";
  return i === "saving" ? e ? {
    header: `${s} added to ${o}`,
    byline: "Saving your environment\u2026",
    actionLabel: void 0
  } : {
    header: "Saving your environment\u2026",
    byline: "This can take a moment.",
    actionLabel: void 0
  } : i === "saved" ? {
    header: "Environment saved",
    byline: e ? `${s} added to ${o}.` : "Cloud agents can now use this environment.",
    actionLabel: void 0
  } : i === "failed" ? e ? {
    header: `${s} added to ${o}`,
    byline: "Environment save failed \u2014 try saving again.",
    actionLabel: "Save"
  } : {
    header: "Environment save failed",
    byline: "Try saving again.",
    actionLabel: "Save"
  } : {
    header: ITc,
    byline: n ? `Save the ${r} setup for your team and earn ${s} for your team` : `Save your ${r} setup and earn ${s}`,
    actionLabel: "Save"
  };
}
function PrT(t) {
  return `To earn ${G7s(t)} for your team, save this as a team-scoped environment instead of personal.`;
}
function MrT(t, e) {
  return t !== void 0 && e - t < v2_;
}
function g2_({
  eligibleNowRuns: t,
  isPromoActive: e,
  isSidebarDismissed: n,
  isTrayDismissed: i,
  selectedAgentId: r,
  wasSaveStartedForSelectedRun: s
}) {
  const o = r === void 0 ? void 0 : t.find(l => l.bcId === r),
    a = s || e && o !== void 0 && !i;
  return {
    showSidebar: !a && e && t.length > 0 && !n && !i,
    showTray: a,
    trayRun: o
  };
}
function DrT(t) {
  let e;
  for (const n of t) (e === void 0 || n.readyAtMs > e.readyAtMs) && (e = n);
  return e;
}
var sBn,
  ITc,
  v2_,
  oBn = L({
    "environment-setup-promo.js"() {
      "use strict";

      E(), sBn = {
        isPromoActive: !1,
        hasGrantedCredit: !1,
        requiresTeamScopedSave: !1,
        amountCents: void 0,
        eligibleSetupRuns: []
      }, ITc = "Setup is ready to save", v2_ = 10080 * 60 * 1e3;
    }
  });
import { c as xTc } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as NrT, useState as LrT, useSyncExternalStore as OrT } from "./react-runtime/react/esm-index-production.js";
function _2_() {
  q7s.invalidateQueries({
    queryKey: MTc
  });
}
function ATc() {
  const t = xTc(17),
    e = Qe(ts),
    {
      teamId: n
    } = wDe(),
    i = zl(e, FrT);
  let r;
  t[0] !== e ? (r = y => {
    const S = () => {
      q7s.clear(), y();
    };
    return e.addLoginChangedListener(S), () => {
      e.removeLoginChangedListener(S);
    };
  }, t[0] = e, t[1] = r) : r = t[1];
  const s = r;
  let o, a;
  t[2] !== e ? (o = () => e.isAuthenticated(), a = () => e.isAuthenticated(), t[2] = e, t[3] = o, t[4] = a) : (o = t[3], a = t[4]);
  const l = OrT(s, o, a),
    c = n !== void 0 || i !== Ur.FREE,
    u = n ?? "personal";
  let d;
  t[5] !== u ? (d = [...MTc, u], t[5] = u, t[6] = d) : d = t[6];
  let h;
  t[7] !== e || t[8] !== n ? (h = async y => {
    const {
        signal: S
      } = y,
      w = await (await e.dashboardClient()).clientAction(new Qqa({
        action: "getSetupOnboardingPromoState",
        args: n !== void 0 ? {
          teamId: String(n)
        } : {}
      }), {
        signal: S
      });
    return w.success ? CrT(w.errorMessage) : sBn;
  }, t[7] = e, t[8] = n, t[9] = h) : h = t[9];
  const p = c && l;
  let f;
  t[10] !== d || t[11] !== h || t[12] !== p ? (f = {
    queryKey: d,
    queryFn: h,
    enabled: p
  }, t[10] = d, t[11] = h, t[12] = p, t[13] = f) : f = t[13];
  const g = em(f, q7s),
    _ = g.data ?? sBn;
  let b;
  return t[14] !== g.isLoading || t[15] !== _ ? (b = {
    isLoading: g.isLoading,
    state: _
  }, t[14] = g.isLoading, t[15] = _, t[16] = b) : b = t[16], b;
}
function FrT(t) {
  return t.reactiveMembershipType();
}
function RTc(t) {
  const e = xTc(2),
    {
      state: n
    } = ATc(),
    i = PTc(n.eligibleSetupRuns);
  if (!(n.isPromoActive && n.requiresTeamScopedSave && i.some(o => o.bcId === t))) return;
  let s;
  return e[0] !== n.amountCents ? (s = PrT(ETc(n.amountCents)), e[0] = n.amountCents, e[1] = s) : s = e[1], s;
}
function PTc(t) {
  const e = xTc(6),
    [n, i] = LrT(BrT),
    r = IrT(t, n);
  let s, o;
  e[0] !== r ? (s = () => {
    if (r === void 0) return;
    const l = setTimeout(() => {
      i(Date.now());
    }, Math.max(r - Date.now(), 0) + 50);
    return () => {
      clearTimeout(l);
    };
  }, o = [r], e[0] = r, e[1] = s, e[2] = o) : (s = e[1], o = e[2]), NrT(s, o);
  let a;
  return e[3] !== n || e[4] !== t ? (a = ErT(t, n), e[3] = n, e[4] = t, e[5] = a) : a = e[5], a;
}
function BrT() {
  return Date.now();
}
var q7s,
  MTc,
  x$i = L({
    "use-setup-onboarding-promo.react.js"() {
      "use strict";

      E(), xh(), Mu(), Hm(), pf(), Rs(), oBn(), Yn(), zf(), CKe(), q7s = new ece({
        defaultOptions: {
          queries: {
            refetchOnWindowFocus: !0,
            retry: rS(3),
            staleTime: 3e4
          }
        }
      }), MTc = ["glass", "setupOnboardingPromoState"];
    }
  });
function UrT(t, e) {
  t.trackEvent("env_setup.entrypoint_clicked", {
    ...e,
    source: Aht
  });
}
function jrT(t, e) {
  t.trackEvent("env_setup.start_clicked", {
    ...e,
    selectedStartingPoint: "clean",
    source: Aht
  });
}
function z7s(t, e) {
  t.trackEvent("env_setup.surface_viewed", {
    ...e,
    source: Aht
  });
}
function $rT(t, e) {
  t.trackEvent("env_setup.blocking_action_presented", {
    ...e,
    source: Aht
  });
}
function b2_(t, e) {
  t.trackEvent("env_setup.blocking_action_item_completed", {
    ...e,
    source: Aht
  });
}
function HrT(t, e) {
  t.trackEvent("env_setup.continue_without_unblocking_clicked", {
    ...e,
    source: Aht
  });
}
function WrT(t, e) {
  t.trackEvent("env_setup.blocking_action_request_skipped", {
    ...e,
    source: Aht
  });
}
function GrT(t, e) {
  t.trackEvent("env_setup.blocking_action_resolved", {
    ...e,
    source: Aht
  });
}
function qrT(t) {
  if (t.item.key === "secrets") {
    const e = t.entry.actions.filter(n => n.type === "add_secrets" || n.type === "add_test_login");
    return e.length > 0 && e.every(n => n.type === "add_test_login") ? "add_test_login" : "add_secrets";
  }
  return t.item.key === "egress" ? "add_egress_allowlist_domain" : "external_action";
}
var Aht,
  DTc = L({
    "environment-setup-analytics.js"() {
      "use strict";

      E(), Aht = "environment_setup_glass";
    }
  });
import { c as zrT } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as i3, jsxs as FMt, Fragment as y2_ } from "./react-runtime/react/esm-jsx-runtime-production.js";