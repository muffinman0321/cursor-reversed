tva = re([C(2, Qs), C(3, vT), C(4, iE), C(5, Co), C(6, PC), C(7, m0), C(8, HR), C(9, Gk), C(10, D1), C(11, Xs), C(12, Yo), C(13, zs), C(14, ju), C(15, v_), C(16, $R), C(17, gz), C(18, Jy), C(19, pi), C(20, ei), C(21, Yh), C(22, wt), C(23, c7e), C(24, zr), C(25, m1), C(26, gb)], tva), Ztt(fs.BACKGROUND_COMPOSER, tva), I(), qm(), cB(), rl(), ea(), HVt(), di(), ga(), EC(), c0();
var nva = class extends Gq {
  constructor(e, t, n, i, r, s, o) {
    super(e, t, n), this.aiCodeTrackingService = i, this.workspaceContextService = r, this.composerEventService = s, this._composerLogService = o, this.priority = 1, this.type = fs.AI_CODE_TRACKING, this.name = "Diff Hash Generator", this.schema = {}, this._register(this.composerEventService.onDidFinishAiEditToolCall(async a => {
      a.composerId === this.composerId && a.uri && a.afterContent !== void 0 && (await this.trackSingleEdit(a.composerId, a.uri, a.beforeContent ?? "", a.afterContent).catch(c => this._composerLogService.error("[DiffHashTracker] Error tracking NAL edit:", c)));
    }));
  }
  async trackSingleEdit(e, t, n, i) {
    if (n === i) return;
    const r = this.getComposerHandleIfLoaded(),
      s = r ? this.composerDataService.getComposerData(r) : void 0;
    await this.aiCodeTrackingService.storeGeneratedContent(this.workspaceContextService.asRelativePath(t), n, i, {
      source: a4.COMPOSER,
      composerId: e,
      fileExtension: fD(t.path).slice(1),
      fileName: t.path,
      invocationID: s?.latestChatGenerationUUID,
      model: s?.modelConfig?.modelName
    }, {
      report: !0
    });
  }
};
nva = re([Yfa(), C(2, Qs), C(3, Soe), C(4, ei), C(5, Qy), C(6, gb)], nva), Ztt(fs.AI_CODE_TRACKING, nva), I(), Ct(), qm(), cB(), fv(), pTt(), I(), nt();
var Wym = vn("onlineMetricsService");
rl(), p9(), upe(), Wi(), O0(), hm(), HNe(), EC(), uu(), di(), Vn(), jr(), qE(), t9(), cae(), c0();
var iva = class extends Gq {
  constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f, v) {
    super(e, t, n), this.composerCheckpointService = i, this.onlineMetricsService = r, this.composerUtilsService = s, this.composerCodeBlockService = o, this.fileService = a, this.composerTextModelService = c, this.aiServerConfigService = l, this.composerEventService = u, this.workspaceContextService = h, this.storageService = p, this.environmentService = g, this.privateInferenceEnablementService = f, this._composerLogService = v, this.priority = 1, this.type = fs.ONLINE_METRICS, this.name = "Online Metrics", this.schema = {};
    const b = this.environmentService.isGlass ? It.filter(this.composerEventService.onDidFinishStreamChatForWorkspace, y => y.workspaceIdentifier.id === this.workspaceContextService.getWorkspace().id) : this.composerEventService.onDidFinishStreamChat;
    this._register(b(y => {
      if (!y.isAborted || y.composerId !== this.composerId) return;
      const w = this.buildTrackingParamsFromAbortEvent(y);
      w && this.trackRequest(w);
    }));
  }
  async onComposerDone(e) {
    await this.trackRequest(e);
  }
  buildTrackingParamsFromAbortEvent(e) {
    const {
      composerId: t,
      humanBubbleId: n,
      startTime: i
    } = e;
    if (n) return {
      composerId: t,
      humanBubbleId: n,
      aiBubbleId: "",
      startTime: i,
      parentSpanCtx: oee
    };
  }
  async trackRequest(e) {
    const {
      composerId: t,
      humanBubbleId: n
    } = e;
    if (!(Dc.localMode || !XD(this.privateInferenceEnablementService, "online-metrics") || !this.aiServerConfigService.cachedServerConfig.onlineMetricsConfig?.enabled)) try {
      const r = this.composerDataService.getHandleIfLoaded(t);
      if (!r) return;
      const s = this.composerDataService.getComposerData(r);
      if (!s) return;
      const o = this.composerDataService.getComposerBubbleUntracked(r, n);
      if (!o) return;
      const a = o.requestId;
      if (!a) return;
      const c = this.composerDataService.getNextAiBubbles(r, {
          humanBubbleId: n
        }),
        l = new Map();
      for (const h of c) {
        if (h.codeBlocks) {
          for (const g of h.codeBlocks) if (g.uri && !l.has(g.uri.toString())) {
            const f = this.composerCodeBlockService.getComposerCodeBlock(r, g.uri, g.codeblockId);
            f?.diffId !== void 0 && f.lastAppliedAt !== void 0 && l.set(g.uri.toString(), {
              uri: g.uri,
              firstBubbleId: h.bubbleId
            });
          }
        }
        const p = h.toolFormerData;
        if (p?.tool === ct.EDIT_FILE_V2) {
          const g = p.params,
            f = p.result;
          if (g instanceof ute && f instanceof QPe && g.noCodeblock === !0 && g.relativeWorkspacePath && f.afterContentId) {
            const v = eTt(g.relativeWorkspacePath, this.workspaceContextService, s);
            if (v) {
              const b = v.toString();
              l.has(b) || l.set(b, {
                uri: v,
                firstBubbleId: h.bubbleId,
                noCodeblockData: {
                  beforeContentId: f.beforeContentId
                }
              });
            }
          }
        }
      }
      const u = (await Promise.all(Array.from(l.values()).map(async ({
        uri: h,
        firstBubbleId: p,
        noCodeblockData: g
      }) => {
        if (h.path.endsWith(".ipynb")) return;
        const f = await (async () => {
          if (!(await this.fileService.exists(h))) return {
            case: "contents",
            contents: null
          };
          let y;
          try {
            y = await this.composerTextModelService.createModelReference(h, s, !0);
            const w = y.object;
            return w.textEditorModel.isTooLargeForTokenization() || w.textEditorModel.isTooLargeForSyncing() || w.textEditorModel.getValueLength() > (this.aiServerConfigService.cachedServerConfig.onlineMetricsConfig?.tooBigFileSizeBytes ?? 1e6) ? {
              case: "tooBig"
            } : {
              case: "contents",
              contents: w.textEditorModel.getValue()
            };
          } catch (w) {
            return this._composerLogService.error("[composer] error getting content of file", h, w), {
              case: "contents",
              contents: null
            };
          } finally {
            y?.dispose();
          }
        })();
        if (f.case === "tooBig") return {
          fsPath: h.fsPath,
          startContents: null,
          endContents: null,
          tooBig: !0
        };
        if (g) {
          const b = g.beforeContentId ? await this.storageService.cursorDiskKVGet(g.beforeContentId) : void 0;
          return g.beforeContentId && b === void 0 ? void 0 : {
            fsPath: h.fsPath,
            startContents: b ?? null,
            endContents: f.contents,
            tooBig: !1
          };
        }
        const v = await this.composerCheckpointService.getFileContentsGivenBubbleId(this.composerDataService.getHandleIfLoaded(s.composerId), p, h);
        if (v.case !== "notFound") return {
          fsPath: h.fsPath,
          startContents: v.case === "contents" ? v.contents : (() => {
            const b = v.case;
            return null;
          })(),
          endContents: f.contents,
          tooBig: !1
        };
      }))).filter(h => h !== void 0);
      this.onlineMetricsService.startTrackingRequest({
        requestId: a,
        files: u
      });
    } catch (r) {
      this._composerLogService.error("[OnlineMetricsTracker] Error tracking request:", r);
    }
  }
};
iva = re([C(2, Qs), C(3, Git), C(4, Wym), C(5, HR), C(6, lae), C(7, Mi), C(8, lye), C(9, KS), C(10, Qy), C(11, ei), C(12, _n), C(13, nr), C(14, A1), C(15, gb)], iva), Ztt(fs.ONLINE_METRICS, iva), I(), Sc(), Il(), fm(), I(), Su(), Ov(), ro(), Ct(), we(), Mn(), nt(), lT(), Bv(), Ul(), I(), fm(), Su();
var Gym = "glass",
  o8S = {
    [TJt.UNSPECIFIED]: "pending",
    [TJt.PENDING]: "pending",
    [TJt.CONFIRMING]: "confirming",
    [TJt.PUBLISHED]: "published",
    [TJt.DISMISSED]: "dismissed"
  },
  a8S = {
    [mOe.UNSPECIFIED]: "provisioning",
    [mOe.CREATING_REPO]: "provisioning",
    [mOe.PROVISIONING]: "provisioning",
    [mOe.BUILDING]: "building",
    [mOe.ASSIGNING_URL]: "assigning_url",
    [mOe.READY]: "ready",
    [mOe.FAILED]: "failed"
  };
function jym(e) {
  switch (e) {
    case Qpe.PUBLIC:
      return "public";
    case Qpe.TEAM:
      return "team";
    default:
      return "private";
  }
}
function Vym(e) {
  switch (e) {
    case "public":
      return Qpe.PUBLIC;
    case "team":
      return Qpe.TEAM;
    case "private":
      return Qpe.PRIVATE;
    case void 0:
      return Qpe.UNSPECIFIED;
  }
}
function rva(e, t) {
  return {
    proposalId: e.proposalId,
    kind: e.kind === CJo.UPDATE ? "update" : "create",
    projectDir: e.projectDir,
    slug: e.slug,
    apex: e.apex,
    visibility: jym(e.visibility),
    previewUrl: e.previewUrl,
    targetUrl: e.targetUrl,
    changeSummary: e.changeSummary,
    declaresDatabase: e.declaresDatabase,
    note: e.note,
    status: o8S[e.status] ?? "pending",
    publishId: e.publishId,
    decidedVia: e.decidedVia,
    behindAppsGate: e.access?.kind === "gate",
    teamName: e.teamName === "" ? void 0 : e.teamName,
    publish: t,
    ...(e.kind === CJo.UPDATE && e.updatePreferences !== void 0 ? {
      autoPublish: !e.updatePreferences.requireConfirmationForUpdates
    } : {}),
    ...(e.previewImageArtifactPath === "" ? {} : {
      previewImageArtifactPath: e.previewImageArtifactPath
    })
  };
}
function qym(e) {
  return {
    phase: a8S[e.step] ?? "provisioning",
    url: e.url,
    errorMessage: e.errorMessage,
    ...(e.slug === "" ? {} : {
      currentSlug: e.slug
    })
  };
}
function c8S(e, t, n) {
  const i = e.find(r => r.slug === t.slug);
  if (i !== void 0) return i.url === "" ? i1r(i, i.latestDeployment?.status, n) : {
    ...i1r(i, void 0, n),
    phase: t.phase === "failed" ? "failed" : "ready"
  };
}
function l8S(e) {
  switch (e) {
    case nbr.READY:
      return "ready";
    case nbr.ERROR:
    case nbr.CANCELED:
    case void 0:
      return "failed";
    default:
      return "building";
  }
}
function u8S(e, t) {
  for (const n of e) {
    const i = n.latestDeployment?.bcId === t ? n.latestDeployment : n.deployments.find(r => r.bcId === t);
    if (i !== void 0) return i1r(n, i.status, t);
  }
}
function zym(e) {
  return {
    ...e,
    unpublishedCommitSha: ""
  };
}
function i1r(e, t, n) {
  return {
    slug: e.slug,
    apex: e.apex,
    url: e.url,
    phase: l8S(t),
    visibility: jym(e.visibility),
    behindAppsGate: e.access?.kind === "gate",
    teamName: e.teamName === "" ? void 0 : e.teamName,
    autoPublish: e.updatePreferences?.requireConfirmationForUpdates === !1,
    unpublishedCommitSha: e.latestDeployment?.bcId === n ? e.unpublishedCommitSha : ""
  };
}
var d8S = {
  phase: "unknown",
  url: "",
  errorMessage: ""
};
function sva(e) {
  return e !== void 0 && (e.phase === "ready" || e.phase === "failed" || e.phase === "unknown");
}
function h8S(e) {
  switch (e.status) {
    case "pending":
    case "confirming":
      return !0;
    case "published":
      return e.publishId !== "" && !sva(e.publish);
    case "dismissed":
      return !1;
  }
}
function p8S(e) {
  return e instanceof Wo && e.code === ps.FailedPrecondition && /not (enabled|configured|available)/i.test(Xym(e));
}
function Kym(e) {
  return e instanceof Wo && e.code === ps.NotFound;
}
function m8S(e) {
  return e instanceof Wo && (e.code === ps.NotFound || e.code === ps.PermissionDenied);
}
function Yym(e) {
  return e instanceof Wo ? e.code === ps.NotFound ? "This proposal expired. Ask the agent to propose publishing again." : Xym(e) : e instanceof Error ? e.message : "Publishing failed.";
}
function Xym(e) {
  const t = e.findDetails(Mb)[0]?.details?.detail;
  return t !== void 0 && t !== "" ? t : e.rawMessage;
}
function Zym(e) {
  return e.status === "published" && (e.publish?.phase === "ready" || e.publish?.phase === "unknown");
}
function g8S(e, t) {
  return Zym(e) && t !== void 0 && !t.includes(e.publish?.currentSlug ?? e.slug);
}
function ova(e) {
  return "appId" in e ? {
    appId: e.appId
  } : "bcId" in e ? {
    bcId: e.bcId,
    projectDir: e.projectDir
  } : {
    slug: e.slug,
    apex: e.apex
  };
}
var f8S = 3e3,
  v8S = 3e4,
  _8S = 6e4,
  ava = {
    kind: "loading"
  },
  b8S = Zu("appPublishService"),
  y8S = class extends Ee {
    constructor(e, t, n, i) {
      super(), this._bcId = e, this._client = t, this._focus = n, this._onDidChange = i, this._listed = ava, this._state = ava, this._windowDecisions = new Map(), this._unpublishedSlugs = new Set(), this._watchers = 0, this._listRequested = !0, this._proposalsRequested = !1, this._writeEpoch = 0, this._refreshing = !1, this._poller = this._register(new on());
    }
    get state() {
      return this._state;
    }
    watch(e) {
      if (this._startedAtMs ??= e, this._watchers++, this._listRequested = !0, this._poller.value === void 0) {
        const t = new qq(n => this._tick(n), {
          focusedIntervalMs: f8S,
          unfocusedIntervalMs: v8S,
          maxIntervalMs: _8S,
          focus: this._focus,
          getErrorBackoffMs: n => M7e(n),
          context: rn
        });
        this._poller.value = t, t.start();
      } else this._poller.value.runNow();
      return en(() => {
        this._watchers--, this._watchers === 0 && (this._poller.clear(), this._listed.kind === "listed" && (this._refreshing = !0, this._commit(this._listed)));
      });
    }
    agentTurnEnded() {
      this._proposalsRequested = !0;
      const e = this._listed.kind === "loading" || this._listed.kind === "listed" && (this._listed.app !== void 0 || this._listed.ownerSlugs === void 0);
      this._listRequested ||= e, this._poller.value?.runNow();
    }
    async confirm(e, t) {
      return this._decide(e, "publish", async n => {
        const i = await n.confirmPublishProposal(new T6p({
          proposalId: e,
          slug: t.slug ?? "",
          visibility: Vym(t.visibility),
          via: Gym,
          requireConfirmationForUpdates: t.autoPublish === !0 ? !1 : void 0
        }));
        return i.proposal !== void 0 && this._unpublishedSlugs.delete(i.proposal.slug), i.proposal === void 0 ? void 0 : rva(i.proposal, i.publish === void 0 ? void 0 : qym({
          step: i.publish.step,
          url: i.publish.url,
          errorMessage: "",
          slug: i.publish.slug
        }));
      });
    }
    async updateApp({
      slug: e,
      apex: t
    }, n) {
      let i;
      try {
        const r = await (await this._client()).updateApp(new P6p({
            slug: e,
            apex: t,
            visibility: Vym(n.visibility),
            requireConfirmationForUpdates: n.autoPublish === void 0 ? void 0 : !n.autoPublish
          })),
          s = r.app === void 0 ? void 0 : i1r(r.app, r.app.latestDeployment?.status, this._bcId),
          o = this._knownApp().app;
        i = s === void 0 ? void 0 : {
          ...s,
          phase: o?.slug === s.slug ? o.phase : "ready"
        };
      } catch (r) {
        return {
          kind: "refused",
          message: cva(r)
        };
      }
      return i !== void 0 && this._listed.kind === "listed" && (this._writeEpoch++, this._commit({
        ...this._listed,
        app: i
      })), {
        kind: "decided"
      };
    }
    async unpublish({
      slug: e,
      apex: t
    }) {
      try {
        await (await this._client()).unpublishApp(new D6p({
          slug: e,
          apex: t
        }));
      } catch (n) {
        return {
          kind: "refused",
          message: cva(n)
        };
      }
      if (this._unpublishedSlugs.add(e), this._listed.kind === "listed") {
        this._writeEpoch++;
        const {
          app: n,
          ...i
        } = this._listed;
        this._commit(i);
      }
      return this._listRequested = !0, this._poller.value?.runNow(), {
        kind: "decided"
      };
    }
    async dismiss(e) {
      return this._decide(e, "dismiss", async t => {
        const n = await t.dismissPublishProposal(new E6p({
          proposalId: e,
          via: Gym
        }));
        return n.proposal === void 0 ? void 0 : rva(n.proposal, void 0);
      });
    }
    async _decide(e, t, n) {
      if (this._windowDecisions.get(e)?.kind === "submitting") return {
        kind: "refused",
        message: "A decision on this proposal is already in progress."
      };
      this._setWindowDecision(e, {
        kind: "submitting",
        action: t
      });
      try {
        const i = await n(await this._client());
        return this._windowDecisions.delete(e), i === void 0 ? (this._commit(this._listed), this._poller.value?.runNow()) : this._replaceProposal(i), {
          kind: "decided"
        };
      } catch (i) {
        const r = Yym(i);
        return this._setWindowDecision(e, {
          kind: "refused",
          message: r
        }), this._listRequested = !0, this._poller.value?.runNow(), {
          kind: "refused",
          message: r
        };
      }
    }
    _setWindowDecision(e, t) {
      this._windowDecisions.set(e, t), this._commit(this._listed);
    }
    _replaceProposal(e) {
      this._writeEpoch++;
      const t = this._listed.kind === "listed" ? this._listed.proposals : [],
        n = t.some(i => i.proposalId === e.proposalId) ? t.map(i => i.proposalId === e.proposalId ? e : i) : [e, ...t];
      this._commit({
        kind: "listed",
        proposals: n,
        ...this._knownApp(),
        ...this._knownOwnerSlugs()
      }), this._poller.value?.runNow();
    }
    _needsRead() {
      switch (this._listed.kind) {
        case "loading":
        case "unreachable":
          return !0;
        case "off":
        case "not_owner":
          return this._listRequested || this._proposalsRequested;
        case "listed":
          return this._listRequested || this._proposalsRequested || this._listed.app?.phase === "building" || this._listed.proposals.some(h8S);
      }
    }
    async _tick(e) {
      if (!this._needsRead()) return;
      const t = this._writeEpoch,
        n = this._listRequested,
        i = n || this._knownApp().app?.phase === "building",
        r = this._proposalsRequested;
      this._listRequested = !1, this._proposalsRequested = !1;
      const s = (u, h) => {
        !e.aborted && t === this._writeEpoch && (this._refreshing = h, this._commit(u));
      };
      let o;
      try {
        o = await this._read(i, s);
      } catch (u) {
        throw this._listRequested ||= n, this._proposalsRequested ||= r, u;
      }
      const {
        next: a,
        error: c,
        appError: l
      } = o;
      if (c !== void 0 && (this._listRequested ||= n, this._proposalsRequested ||= r), !(e.aborted || t !== this._writeEpoch)) {
        if (this._refreshing = !1, this._commit(c === void 0 || this._listed.kind !== "listed" ? a : this._listed), c !== void 0) throw c;
        if (l !== void 0) throw l;
      }
    }
    async _read(e, t) {
      const n = await this._client();
      let i;
      try {
        i = await n.listPublishProposals(new C6p({
          bcId: this._bcId
        }));
      } catch (L) {
        return p8S(L) ? {
          next: {
            kind: "off"
          }
        } : m8S(L) ? {
          next: {
            kind: "not_owner"
          }
        } : {
          next: {
            kind: "unreachable"
          },
          error: L
        };
      }
      let r = !1,
        s = !1;
      const o = new Set(),
        a = L => !sva(L) || L?.phase === "unknown" || e && L?.phase === "ready",
        c = async (L, O) => {
          if (L === "" || !a(O)) return O;
          const F = await this._readPublish(n, L, O);
          return (F?.phase === "ready" || F?.phase === "unknown") && F.phase !== O?.phase && (r = !0, s ||= F.phase === "ready", O !== void 0 && !sva(O) && o.add(L)), F;
        },
        l = this._listed.kind === "listed" ? this._listed.proposals : [],
        u = new Map(l.map(L => [L.proposalId, L])),
        h = [];
      for (const L of i.proposals) {
        const O = u.get(L.proposalId)?.publish;
        h.push(rva(L, await c(L.publishId, O)));
      }
      const p = new Set(h.map(L => L.proposalId)),
        g = [];
      for (const L of l) p.has(L.proposalId) || L.status !== "published" && L.status !== "dismissed" || g.push({
        ...L,
        publish: await c(L.publishId, L.publish)
      });
      const f = [...h, ...g],
        v = e || r,
        b = r ? {} : this._knownOwnerSlugs(),
        y = !r && b.ownerSlugs === void 0 && f.some(Zym);
      if (v && !y) {
        const L = this._knownApp(),
          O = s && L.app !== void 0 ? {
            app: zym(L.app)
          } : L;
        t({
          kind: "listed",
          proposals: f,
          ...O,
          ...b
        }, f.length === 0 && L.app === void 0 && this._mayHaveExpiredProposals());
      }
      const {
          app: w,
          ownerSlugs: E,
          error: x
        } = v ? await this._readApps(n, {
          keepKnownOnFailure: !r
        }) : {
          ...this._knownApp(),
          ...b,
          error: void 0
        },
        A = s && w !== void 0 ? zym(w) : w,
        D = f.some(L => o.has(L.publishId) && g8S(L, E)) ? void 0 : E;
      return {
        next: {
          kind: "listed",
          proposals: f,
          ...(A === void 0 ? {} : {
            app: A
          }),
          ...(D === void 0 ? {} : {
            ownerSlugs: D
          })
        },
        appError: x
      };
    }
    _mayHaveExpiredProposals() {
      return this._startedAtMs === void 0 || Date.now() - this._startedAtMs >= Vcl * 1e3;
    }
    _knownApp() {
      return this._listed.kind === "listed" && this._listed.app !== void 0 ? {
        app: this._listed.app
      } : {};
    }
    _knownOwnerSlugs() {
      return this._listed.kind === "listed" && this._listed.ownerSlugs !== void 0 ? {
        ownerSlugs: this._listed.ownerSlugs
      } : {};
    }
    async _readApps(e, {
      keepKnownOnFailure: t
    }) {
      try {
        const n = (await e.listApps(new A6p())).apps.filter(o => !this._unpublishedSlugs.has(o.slug)),
          i = n.map(o => o.slug),
          r = this._knownApp().app;
        return {
          app: u8S(n, this._bcId) ?? (r === void 0 ? void 0 : c8S(n, r, this._bcId)),
          ownerSlugs: i
        };
      } catch (n) {
        return this._listRequested = !0, {
          ...this._knownApp(),
          ...(t ? this._knownOwnerSlugs() : {}),
          error: n
        };
      }
    }
    async _readPublish(e, t, n) {
      try {
        return qym(await e.getPublishStatus(new x6p({
          publishId: t
        })));
      } catch (i) {
        return Kym(i) ? d8S : n;
      }
    }
    _commit(e) {
      this._listed = e, this._state = e.kind === "listed" && (this._refreshing || this._windowDecisions.size > 0 || this._unpublishedSlugs.size > 0) ? {
        ...e,
        ...(this._refreshing ? {
          refreshing: !0
        } : {}),
        proposals: e.proposals.map(t => {
          const n = this._windowDecisions.get(t.proposalId);
          return n === void 0 ? t : {
            ...t,
            windowDecision: n
          };
        }),
        ...(this._unpublishedSlugs.size > 0 ? {
          unpublishedSlugs: [...this._unpublishedSlugs]
        } : {})
      } : e, this._onDidChange();
    }
  };
function cva(e) {
  return Kym(e) ? "This app is no longer published." : Yym(e);
}
var lva = class extends Ee {
  constructor(e, t) {
    super(), this._hostService = t, this._onDidChangeRun = this._register(new be()), this.onDidChangeRun = this._onDidChangeRun.event, this._onDidWriteAppSecrets = this._register(new be()), this.onDidWriteAppSecrets = this._onDidWriteAppSecrets.event, this._runs = this._register(new fo()), this._backendClient = this._register(e.createInstance(fb, {
      service: L6p
    }));
  }
  getRunState(e) {
    return this._runs.get(e)?.state ?? ava;
  }
  watchRun(e, t) {
    return this._run(e).watch(t?.startedAtMs);
  }
  confirmProposal({
    bcId: e,
    proposalId: t,
    edits: n
  }) {
    return this._run(e).confirm(t, n);
  }
  dismissProposal({
    bcId: e,
    proposalId: t
  }) {
    return this._run(e).dismiss(t);
  }
  agentTurnEnded(e) {
    this._runs.get(e)?.agentTurnEnded();
  }
  updateApp({
    bcId: e,
    slug: t,
    apex: n,
    edits: i
  }) {
    return this._run(e).updateApp({
      slug: t,
      apex: n
    }, i);
  }
  unpublishApp({
    bcId: e,
    slug: t,
    apex: n
  }) {
    return this._run(e).unpublish({
      slug: t,
      apex: n
    });
  }
  listAppSecrets(e) {
    return this._secrets(async t => t.listAppSecrets(new b6p({
      scope: ova(e)
    })));
  }
  syncAppSecrets({
    slug: e,
    apex: t
  }) {
    return this._secrets(async n => n.syncAppSecrets(new y6p({
      scope: {
        slug: e,
        apex: t
      }
    })));
  }
  async setAppSecrets({
    secrets: e,
    ...t
  }) {
    const n = await this._secrets(async i => i.setAppSecrets(new v6p({
      scope: ova(t),
      secrets: e.map(({
        name: r,
        value: s
      }) => ({
        name: r,
        value: s
      }))
    })));
    if (n.kind === "listed") {
      const {
        secrets: i,
        refused: r,
        applyNeeded: s
      } = n;
      this._onDidWriteAppSecrets.fire({
        target: t,
        names: e.map(({
          name: o
        }) => o),
        secrets: i,
        refused: r,
        applyNeeded: s
      });
    }
    return n;
  }
  deleteAppSecrets({
    names: e,
    ...t
  }) {
    return this._secrets(async n => n.deleteAppSecrets(new _6p({
      scope: ova(t),
      names: [...e]
    })));
  }
  applyAppSecrets({
    slug: e,
    apex: t
  }) {
    return this._answer(async n => n.applyAppSecrets(new S6p({
      scope: {
        slug: e,
        apex: t
      }
    })), XWv);
  }
  resolveDraftApp({
    bcId: e,
    projectDir: t
  }) {
    return this._answer(async n => n.resolveDraftApp(new f6p({
      bcId: e,
      projectDir: t
    })), ({
      appId: n,
      draft: i
    }) => ({
      kind: "resolved",
      appId: n,
      draft: i
    }));
  }
  _secrets(e) {
    return this._answer(e, KWv);
  }
  async _answer(e, t) {
    try {
      return t(await e(await this._backendClient.get()));
    } catch (n) {
      return YWv(cva(n), n instanceof Wo ? {
        details: n.findDetails(Mb)[0]?.details
      } : void 0);
    }
  }
  _run(e) {
    const t = this._runs.get(e);
    if (t !== void 0) return t;
    const n = new y8S(e, () => this._backendClient.get(), this._hostService, () => this._onDidChangeRun.fire(e));
    return this._runs.set(e, n), n;
  }
};
lva = re([C(0, wt), C(1, ec)], lva), un(b8S, lva, 1, 1), I(), we(), Mn(), nt(), Na(), Vn(), em(), ea(), vB(), I1(), wo(), jr(), Ks(), Vw(), I(), we(), Ya(), sd(), I(), mye(), Wit(), qit();
var S8S = 5,
  k8S = 9e5;
function w8S(e) {
  return e.filter(uva).sort((t, n) => n.lastUpdatedAt - t.lastUpdatedAt).slice(0, S8S).map(t => t.id);
}
function uva(e) {
  return e.isLocal && !e.isArchived && !e.isSubagent;
}
function C8S(e, t, n) {
  if (e.maxMode === !0) return {
    kind: "ineligible",
    reason: "max_mode"
  };
  if (!ufa(e)) return {
    kind: "ineligible",
    reason: "not_single_model"
  };
  const i = e.selectedModels;
  if (i == null || i.length !== 1) return {
    kind: "ineligible",
    reason: "not_single_model"
  };
  const r = i[0];
  if (r === void 0) return {
    kind: "ineligible",
    reason: "not_single_model"
  };
  if (r.modelId === "default") return {
    kind: "eligible"
  };
  if (SKt(r.modelId, n)) return {
    kind: "ineligible",
    reason: "byok"
  };
  const s = t.find(c => c.name === r.modelId);
  if (s === void 0) return {
    kind: "ineligible",
    reason: "unknown_context_window"
  };
  const o = r.parameters?.find(c => c.id === "context")?.value,
    a = T8S(o) ?? s.contextTokenLimit;
  return typeof a != "number" || !Number.isFinite(a) || a <= 0 ? {
    kind: "ineligible",
    reason: "unknown_context_window"
  } : a >= k8S ? {
    kind: "ineligible",
    reason: "context_window_too_large",
    contextTokenLimit: a
  } : {
    kind: "eligible",
    contextTokenLimit: a
  };
}
function T8S(e) {
  if (e === void 0) return;
  const t = /^(\d+(?:\.\d+)?)([kmb])?$/i.exec(e.trim());
  if (t === null) return;
  const n = Number(t[1]),
    i = t[2]?.toLowerCase();
  let r = 1;
  i === "k" ? r = 1e3 : i === "m" ? r = 1e6 : i === "b" && (r = 1e9);
  const s = n * r;
  return Number.isFinite(s) && s > 0 ? s : void 0;
}
function E8S(e) {
  try {
    return I8S(e);
  } catch (t) {
    return e.structuredLogService.error("composer", "Failed to apply application-open recent composer model switch", t instanceof Error ? t : new Error(String(t)), {
      composerId: e.composerDataHandle.composerId,
      nudgeId: e.operation.nudgeId
    }), "retry";
  }
}
function I8S({
  analyticsService: e,
  byokSettings: t,
  composerDataHandle: n,
  ignoreLegacyMaxMode: i,
  isTargetBlocked: r,
  isTargetDisabled: s,
  modelConfigService: o,
  modelNudgesEnabled: a,
  operation: c,
  structuredLogService: l
}) {
  const u = o.fixupModelConfigForCurrentFlag(o.getEffectiveModelConfigForComposer(n)),
    h = wbm(u, i),
    p = h.selectedModels?.[0],
    g = c.targetModelConfig.selectedModels?.[0];
  if (g === void 0) return l.warn("composer", "Application-open recent composer model switch has no target", {
    composerId: n.composerId,
    nudgeId: c.nudgeId
  }), "permanent_skip";
  const f = g.modelId,
    v = o.getAvailableDefaultModels().some(E => E.name === f),
    y = zPo({
      modelNudgesEnabled: a,
      experimentName: c.experimentName
    }) ? KPo({
      experimentName: c.experimentName,
      isAutomaticNudge: !0,
      isTargetBlocked: r,
      isTargetDisabled: s,
      isTargetInCatalog: v
    }) : "user_opt_out";
  if (y !== void 0) return e.trackEvent("model_nudge.skipped", {
    nudgeId: c.nudgeId,
    skipReason: `recent_composer_${y}`,
    placement: "app_open_recent_composer"
  }), l.info("composer", "Skipped application-open recent composer model switch by policy", {
    composerId: n.composerId,
    nudgeId: c.nudgeId,
    reason: y,
    targetModel: f
  }), "permanent_skip";
  if (p !== void 0 && p.modelId === f && Hit(p.parameters, g.parameters) && (h.maxMode ?? !1) === (c.targetModelConfig.maxMode ?? !1)) return e.trackEvent("model_nudge.skipped", {
    nudgeId: c.nudgeId,
    skipReason: "recent_composer_already_on_target",
    placement: "app_open_recent_composer"
  }), l.info("composer", "Skipped application-open recent composer already on target", {
    composerId: n.composerId,
    nudgeId: c.nudgeId,
    targetModel: f
  }), "permanent_skip";
  const w = C8S(h, o.getAvailableDefaultModels(), t);
  return w.kind === "ineligible" ? (e.trackEvent("model_nudge.skipped", {
    nudgeId: c.nudgeId,
    skipReason: `recent_composer_${w.reason}`,
    placement: "app_open_recent_composer"
  }), l.info("composer", "Skipped application-open recent composer model switch", {
    composerId: n.composerId,
    currentModel: p?.modelId ?? h.modelName,
    contextTokenLimit: String(w.contextTokenLimit ?? "unknown"),
    nudgeId: c.nudgeId,
    reason: w.reason,
    targetModel: f
  }), w.reason === "unknown_context_window" ? "retry" : "permanent_skip") : (o.setModelConfigForComposer(n, c.targetModelConfig, void 0, {
    updateGlobalConfig: !1
  }), e.trackEvent("model_nudge.applied", {
    nudgeId: c.nudgeId,
    previousModel: p?.modelId ?? h.modelName,
    targetModel: f,
    trigger: "silent",
    placement: "app_open_recent_composer"
  }), l.info("composer", "Applied application-open recent composer model switch", {
    composerId: n.composerId,
    contextTokenLimit: String(w.contextTokenLimit ?? "unknown"),
    nudgeId: c.nudgeId,
    previousModel: p?.modelId ?? h.modelName,
    targetModel: f
  }), "applied");
}
qit();