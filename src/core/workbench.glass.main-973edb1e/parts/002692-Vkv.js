function Vkv(t) {
  switch (t) {
    case _ye.PUBLIC:
      return "public";
    case _ye.TEAM:
      return "team";
    default:
      return "private";
  }
}
function Kkv(t) {
  switch (t) {
    case "public":
      return _ye.PUBLIC;
    case "team":
      return _ye.TEAM;
    case "private":
      return _ye.PRIVATE;
    case void 0:
      return _ye.UNSPECIFIED;
  }
}
function gZl(t, e) {
  return {
    proposalId: t.proposalId,
    kind: t.kind === J1s.UPDATE ? "update" : "create",
    projectDir: t.projectDir,
    slug: t.slug,
    apex: t.apex,
    visibility: Vkv(t.visibility),
    previewUrl: t.previewUrl,
    targetUrl: t.targetUrl,
    changeSummary: t.changeSummary,
    declaresDatabase: t.declaresDatabase,
    note: t.note,
    status: n0v[t.status] ?? "pending",
    publishId: t.publishId,
    decidedVia: t.decidedVia,
    behindAppsGate: t.access?.kind === "gate",
    teamName: t.teamName === "" ? void 0 : t.teamName,
    publish: e,
    ...(t.kind === J1s.UPDATE && t.updatePreferences !== void 0 ? {
      autoPublish: !t.updatePreferences.requireConfirmationForUpdates
    } : {}),
    ...(t.previewImageArtifactPath === "" ? {} : {
      previewImageArtifactPath: t.previewImageArtifactPath
    })
  };
}
function Ykv(t) {
  return {
    phase: i0v[t.step] ?? "provisioning",
    url: t.url,
    errorMessage: t.errorMessage,
    ...(t.slug === "" ? {} : {
      currentSlug: t.slug
    })
  };
}
function DIw(t, e, n) {
  const i = t.find(r => r.slug === e.slug);
  if (i !== void 0) return i.url === "" ? x2s(i, i.latestDeployment?.status, n) : {
    ...x2s(i, void 0, n),
    phase: e.phase === "failed" ? "failed" : "ready"
  };
}
function NIw(t) {
  switch (t) {
    case O3i.READY:
      return "ready";
    case O3i.ERROR:
    case O3i.CANCELED:
    case void 0:
      return "failed";
    default:
      return "building";
  }
}
function LIw(t, e) {
  for (const n of t) {
    const i = n.latestDeployment?.bcId === e ? n.latestDeployment : n.deployments.find(r => r.bcId === e);
    if (i !== void 0) return x2s(n, i.status, e);
  }
}
function Xkv(t) {
  return {
    ...t,
    unpublishedCommitSha: ""
  };
}
function x2s(t, e, n) {
  return {
    slug: t.slug,
    apex: t.apex,
    url: t.url,
    phase: NIw(e),
    visibility: Vkv(t.visibility),
    behindAppsGate: t.access?.kind === "gate",
    teamName: t.teamName === "" ? void 0 : t.teamName,
    autoPublish: t.updatePreferences?.requireConfirmationForUpdates === !1,
    unpublishedCommitSha: t.latestDeployment?.bcId === n ? t.unpublishedCommitSha : ""
  };
}
function JFi(t) {
  return t !== void 0 && (t.phase === "ready" || t.phase === "failed" || t.phase === "unknown");
}
function OIw(t) {
  switch (t.status) {
    case "pending":
    case "confirming":
      return !0;
    case "published":
      return t.publishId !== "" && !JFi(t.publish);
    case "dismissed":
      return !1;
  }
}
function FIw(t) {
  return t instanceof Ts && t.code === tr.FailedPrecondition && /not (enabled|configured|available)/i.test(Jkv(t));
}
function Qkv(t) {
  return t instanceof Ts && t.code === tr.NotFound;
}
function BIw(t) {
  return t instanceof Ts && (t.code === tr.NotFound || t.code === tr.PermissionDenied);
}
function Zkv(t) {
  return t instanceof Ts ? t.code === tr.NotFound ? "This proposal expired. Ask the agent to propose publishing again." : Jkv(t) : t instanceof Error ? t.message : "Publishing failed.";
}
function Jkv(t) {
  const e = t.findDetails(Mb)[0]?.details?.detail;
  return e !== void 0 && e !== "" ? e : t.rawMessage;
}
function UIw(t) {
  return t.publish !== void 0 && t.publish.url !== "" ? t.publish.url : t.kind === "update" && t.targetUrl !== "" ? t.targetUrl : t.previewUrl;
}
function e0v(t) {
  return t.status === "published" && (t.publish?.phase === "ready" || t.publish?.phase === "unknown");
}
function t0v(t, e) {
  return e0v(t) && e !== void 0 && !e.includes(t.publish?.currentSlug ?? t.slug);
}
var vZl,
  n0v,
  i0v,
  r0v,
  s0v = L({
    "appPublishModel.js"() {
      "use strict";

      E(), Gd(), mPl(), qu(), vZl = "glass", n0v = {
        [rQt.UNSPECIFIED]: "pending",
        [rQt.PENDING]: "pending",
        [rQt.CONFIRMING]: "confirming",
        [rQt.PUBLISHED]: "published",
        [rQt.DISMISSED]: "dismissed"
      }, i0v = {
        [W9e.UNSPECIFIED]: "provisioning",
        [W9e.CREATING_REPO]: "provisioning",
        [W9e.PROVISIONING]: "provisioning",
        [W9e.BUILDING]: "building",
        [W9e.ASSIGNING_URL]: "assigning_url",
        [W9e.READY]: "ready",
        [W9e.FAILED]: "failed"
      }, r0v = {
        phase: "unknown",
        url: "",
        errorMessage: ""
      };
    }
  });
function _Zl(t) {
  return "appId" in t ? {
    appId: t.appId
  } : "bcId" in t ? {
    bcId: t.bcId,
    projectDir: t.projectDir
  } : {
    slug: t.slug,
    apex: t.apex
  };
}
function bZl(t) {
  return Qkv(t) ? "This app is no longer published." : Zkv(t);
}
var o0v,
  a0v,
  l0v,
  A2s,
  OJt,
  c0v,
  R2s,
  P2s = L({
    "appPublishService.js"() {
      "use strict";

      E(), _a(), zo(), Gd(), MIw(), mPl(), qu(), Kg(), Ns(), qt(), Ve(), Un(), kt(), cC(), pf(), bd(), s0v(), o0v = 3e3, a0v = 3e4, l0v = 6e4, A2s = {
        kind: "loading"
      }, OJt = gl("appPublishService"), c0v = class extends at {
        constructor(t, e, n, i) {
          super(), this._bcId = t, this._client = e, this._focus = n, this._onDidChange = i, this._listed = A2s, this._state = A2s, this._windowDecisions = new Map(), this._unpublishedSlugs = new Set(), this._watchers = 0, this._listRequested = !0, this._proposalsRequested = !1, this._writeEpoch = 0, this._refreshing = !1, this._poller = this._register(new ei());
        }
        get state() {
          return this._state;
        }
        watch(t) {
          if (this._startedAtMs ??= t, this._watchers++, this._listRequested = !0, this._poller.value === void 0) {
            const e = new pX(n => this._tick(n), {
              focusedIntervalMs: o0v,
              unfocusedIntervalMs: a0v,
              maxIntervalMs: l0v,
              focus: this._focus,
              getErrorBackoffMs: n => Jqe(n),
              context: Ut
            });
            this._poller.value = e, e.start();
          } else this._poller.value.runNow();
          return On(() => {
            this._watchers--, this._watchers === 0 && (this._poller.clear(), this._listed.kind === "listed" && (this._refreshing = !0, this._commit(this._listed)));
          });
        }
        agentTurnEnded() {
          this._proposalsRequested = !0;
          const t = this._listed.kind === "loading" || this._listed.kind === "listed" && (this._listed.app !== void 0 || this._listed.ownerSlugs === void 0);
          this._listRequested ||= t, this._poller.value?.runNow();
        }
        async confirm(t, e) {
          return this._decide(t, "publish", async n => {
            const i = await n.confirmPublishProposal(new sPl({
              proposalId: t,
              slug: e.slug ?? "",
              visibility: Kkv(e.visibility),
              via: vZl,
              requireConfirmationForUpdates: e.autoPublish === !0 ? !1 : void 0
            }));
            return i.proposal !== void 0 && this._unpublishedSlugs.delete(i.proposal.slug), i.proposal === void 0 ? void 0 : gZl(i.proposal, i.publish === void 0 ? void 0 : Ykv({
              step: i.publish.step,
              url: i.publish.url,
              errorMessage: "",
              slug: i.publish.slug
            }));
          });
        }
        async updateApp({
          slug: t,
          apex: e
        }, n) {
          let i;
          try {
            const r = await (await this._client()).updateApp(new pPl({
                slug: t,
                apex: e,
                visibility: Kkv(n.visibility),
                requireConfirmationForUpdates: n.autoPublish === void 0 ? void 0 : !n.autoPublish
              })),
              s = r.app === void 0 ? void 0 : x2s(r.app, r.app.latestDeployment?.status, this._bcId),
              o = this._knownApp().app;
            i = s === void 0 ? void 0 : {
              ...s,
              phase: o?.slug === s.slug ? o.phase : "ready"
            };
          } catch (r) {
            return {
              kind: "refused",
              message: bZl(r)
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
          slug: t,
          apex: e
        }) {
          try {
            await (await this._client()).unpublishApp(new hPl({
              slug: t,
              apex: e
            }));
          } catch (n) {
            return {
              kind: "refused",
              message: bZl(n)
            };
          }
          if (this._unpublishedSlugs.add(t), this._listed.kind === "listed") {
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
        async dismiss(t) {
          return this._decide(t, "dismiss", async e => {
            const n = await e.dismissPublishProposal(new oPl({
              proposalId: t,
              via: vZl
            }));
            return n.proposal === void 0 ? void 0 : gZl(n.proposal, void 0);
          });
        }
        async _decide(t, e, n) {
          if (this._windowDecisions.get(t)?.kind === "submitting") return {
            kind: "refused",
            message: "A decision on this proposal is already in progress."
          };
          this._setWindowDecision(t, {
            kind: "submitting",
            action: e
          });
          try {
            const i = await n(await this._client());
            return this._windowDecisions.delete(t), i === void 0 ? (this._commit(this._listed), this._poller.value?.runNow()) : this._replaceProposal(i), {
              kind: "decided"
            };
          } catch (i) {
            const r = Zkv(i);
            return this._setWindowDecision(t, {
              kind: "refused",
              message: r
            }), this._listRequested = !0, this._poller.value?.runNow(), {
              kind: "refused",
              message: r
            };
          }
        }
        _setWindowDecision(t, e) {
          this._windowDecisions.set(t, e), this._commit(this._listed);
        }
        _replaceProposal(t) {
          this._writeEpoch++;
          const e = this._listed.kind === "listed" ? this._listed.proposals : [],
            n = e.some(i => i.proposalId === t.proposalId) ? e.map(i => i.proposalId === t.proposalId ? t : i) : [t, ...e];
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
              return this._listRequested || this._proposalsRequested || this._listed.app?.phase === "building" || this._listed.proposals.some(OIw);
          }
        }
        async _tick(t) {
          if (!this._needsRead()) return;
          const e = this._writeEpoch,
            n = this._listRequested,
            i = n || this._knownApp().app?.phase === "building",
            r = this._proposalsRequested;
          this._listRequested = !1, this._proposalsRequested = !1;
          const s = (u, d) => {
            !t.aborted && e === this._writeEpoch && (this._refreshing = d, this._commit(u));
          };
          let o;
          try {
            o = await this._read(i, s);
          } catch (u) {
            throw this._listRequested ||= n, this._proposalsRequested ||= r, u;
          }
          const {
            next: a,
            error: l,
            appError: c
          } = o;
          if (l !== void 0 && (this._listRequested ||= n, this._proposalsRequested ||= r), !(t.aborted || e !== this._writeEpoch)) {
            if (this._refreshing = !1, this._commit(l === void 0 || this._listed.kind !== "listed" ? a : this._listed), l !== void 0) throw l;
            if (c !== void 0) throw c;
          }
        }
        async _read(t, e) {
          const n = await this._client();
          let i;
          try {
            i = await n.listPublishProposals(new rPl({
              bcId: this._bcId
            }));
          } catch (A) {
            return FIw(A) ? {
              next: {
                kind: "off"
              }
            } : BIw(A) ? {
              next: {
                kind: "not_owner"
              }
            } : {
              next: {
                kind: "unreachable"
              },
              error: A
            };
          }
          let r = !1,
            s = !1;
          const o = new Set(),
            a = A => !JFi(A) || A?.phase === "unknown" || t && A?.phase === "ready",
            l = async (A, P) => {
              if (A === "" || !a(P)) return P;
              const M = await this._readPublish(n, A, P);
              return (M?.phase === "ready" || M?.phase === "unknown") && M.phase !== P?.phase && (r = !0, s ||= M.phase === "ready", P !== void 0 && !JFi(P) && o.add(A)), M;
            },
            c = this._listed.kind === "listed" ? this._listed.proposals : [],
            u = new Map(c.map(A => [A.proposalId, A])),
            d = [];
          for (const A of i.proposals) {
            const P = u.get(A.proposalId)?.publish;
            d.push(gZl(A, await l(A.publishId, P)));
          }
          const h = new Set(d.map(A => A.proposalId)),
            p = [];
          for (const A of c) h.has(A.proposalId) || A.status !== "published" && A.status !== "dismissed" || p.push({
            ...A,
            publish: await l(A.publishId, A.publish)
          });
          const f = [...d, ...p],
            g = t || r,
            _ = r ? {} : this._knownOwnerSlugs(),
            b = !r && _.ownerSlugs === void 0 && f.some(e0v);
          if (g && !b) {
            const A = this._knownApp(),
              P = s && A.app !== void 0 ? {
                app: Xkv(A.app)
              } : A;
            e({
              kind: "listed",
              proposals: f,
              ...P,
              ..._
            }, f.length === 0 && A.app === void 0 && this._mayHaveExpiredProposals());
          }
          const {
              app: y,
              ownerSlugs: S,
              error: k
            } = g ? await this._readApps(n, {
              keepKnownOnFailure: !r
            }) : {
              ...this._knownApp(),
              ..._,
              error: void 0
            },
            w = s && y !== void 0 ? Xkv(y) : y,
            I = f.some(A => o.has(A.publishId) && t0v(A, S)) ? void 0 : S;
          return {
            next: {
              kind: "listed",
              proposals: f,
              ...(w === void 0 ? {} : {
                app: w
              }),
              ...(I === void 0 ? {} : {
                ownerSlugs: I
              })
            },
            appError: k
          };
        }
        _mayHaveExpiredProposals() {
          return this._startedAtMs === void 0 || Date.now() - this._startedAtMs >= Vbd * 1e3;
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
        async _readApps(t, {
          keepKnownOnFailure: e
        }) {
          try {
            const n = (await t.listApps(new cPl())).apps.filter(o => !this._unpublishedSlugs.has(o.slug)),
              i = n.map(o => o.slug),
              r = this._knownApp().app;
            return {
              app: LIw(n, this._bcId) ?? (r === void 0 ? void 0 : DIw(n, r, this._bcId)),
              ownerSlugs: i
            };
          } catch (n) {
            return this._listRequested = !0, {
              ...this._knownApp(),
              ...(e ? this._knownOwnerSlugs() : {}),
              error: n
            };
          }
        }
        async _readPublish(t, e, n) {
          try {
            return Ykv(await t.getPublishStatus(new lPl({
              publishId: e
            })));
          } catch (i) {
            return Qkv(i) ? r0v : n;
          }
        }
        _commit(t) {
          this._listed = t, this._state = t.kind === "listed" && (this._refreshing || this._windowDecisions.size > 0 || this._unpublishedSlugs.size > 0) ? {
            ...t,
            ...(this._refreshing ? {
              refreshing: !0
            } : {}),
            proposals: t.proposals.map(e => {
              const n = this._windowDecisions.get(e.proposalId);
              return n === void 0 ? e : {
                ...e,
                windowDecision: n
              };
            }),
            ...(this._unpublishedSlugs.size > 0 ? {
              unpublishedSlugs: [...this._unpublishedSlugs]
            } : {})
          } : t, this._onDidChange();
        }
      }, R2s = class extends at {
        constructor(t, e) {
          super(), this._hostService = e, this._onDidChangeRun = this._register(new Ze()), this.onDidChangeRun = this._onDidChangeRun.event, this._onDidWriteAppSecrets = this._register(new Ze()), this.onDidWriteAppSecrets = this._onDidWriteAppSecrets.event, this._runs = this._register(new ua()), this._backendClient = this._register(t.createInstance(gb, {
            service: fPl
          }));
        }
        getRunState(t) {
          return this._runs.get(t)?.state ?? A2s;
        }
        watchRun(t, e) {
          return this._run(t).watch(e?.startedAtMs);
        }
        confirmProposal({
          bcId: t,
          proposalId: e,
          edits: n
        }) {
          return this._run(t).confirm(e, n);
        }
        dismissProposal({
          bcId: t,
          proposalId: e
        }) {
          return this._run(t).dismiss(e);
        }
        agentTurnEnded(t) {
          this._runs.get(t)?.agentTurnEnded();
        }
        updateApp({
          bcId: t,
          slug: e,
          apex: n,
          edits: i
        }) {
          return this._run(t).updateApp({
            slug: e,
            apex: n
          }, i);
        }
        unpublishApp({
          bcId: t,
          slug: e,
          apex: n
        }) {
          return this._run(t).unpublish({
            slug: e,
            apex: n
          });
        }
        listAppSecrets(t) {
          return this._secrets(async e => e.listAppSecrets(new J2l({
            scope: _Zl(t)
          })));
        }
        syncAppSecrets({
          slug: t,
          apex: e
        }) {
          return this._secrets(async n => n.syncAppSecrets(new ePl({
            scope: {
              slug: t,
              apex: e
            }
          })));
        }
        async setAppSecrets({
          secrets: t,
          ...e
        }) {
          const n = await this._secrets(async i => i.setAppSecrets(new Q2l({
            scope: _Zl(e),
            secrets: t.map(({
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
              target: e,
              names: t.map(({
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
          names: t,
          ...e
        }) {
          return this._secrets(async n => n.deleteAppSecrets(new Z2l({
            scope: _Zl(e),
            names: [...t]
          })));
        }
        applyAppSecrets({
          slug: t,
          apex: e
        }) {
          return this._answer(async n => n.applyAppSecrets(new tPl({
            scope: {
              slug: t,
              apex: e
            }
          })), Iyk);
        }
        resolveDraftApp({
          bcId: t,
          projectDir: e
        }) {
          return this._answer(async n => n.resolveDraftApp(new X2l({
            bcId: t,
            projectDir: e
          })), ({
            appId: n,
            draft: i
          }) => ({
            kind: "resolved",
            appId: n,
            draft: i
          }));
        }
        _secrets(t) {
          return this._answer(t, Tyk);
        }
        async _answer(t, e) {
          try {
            return e(await t(await this._backendClient.get()));
          } catch (n) {
            return Eyk(bZl(n), n instanceof Ts ? {
              details: n.findDetails(Mb)[0]?.details
            } : void 0);
          }
        }
        _run(t) {
          const e = this._runs.get(t);
          if (e !== void 0) return e;
          const n = new c0v(t, () => this._backendClient.get(), this._hostService, () => this._onDidChangeRun.fire(t));
          return this._runs.set(t, n), n;
        }
      }, R2s = Ae([F(0, _n), F(1, Ec)], R2s), Cn(OJt, R2s, 1, 1);
    }
  }),
  e4i,
  yZl = L({
    "agentWindowWorkspaces.js"() {
      "use strict";

      E(), kt(), e4i = gl("glassWorkspacesService");
    }
  });
function jIw(t, e) {
  return h0v.filter(n => t !== void 0 ? (e?.allowedVisibilities ?? []).includes(n.value) : n.value === N4.PUBLIC);
}
function $Iw(t, e) {
  if (!QFe()) return {
    success: !1,
    reason: "Share feature is not available in local mode."
  };
  const n = t.get(no),
    i = t.get(ts),
    r = t.get(fb),
    s = t.get(mr);
  if (!t.get(Pr).checkFeatureGate("shared_chats", {
    disableExposureLog: !1
  })) return {
    success: !1,
    reason: "This feature is not available."
  };
  const a = i.membershipType();
  if (a === Ur.FREE || a === Ur.FREE_TRIAL) return {
    success: !1,
    reason: "Share feature is only available for Pro, Business, and Enterprise users."
  };
  if (i.granularPrivacyModeRawEnum() === uu.NO_STORAGE) return {
    success: !1,
    reason: "Share feature requires data storage. Please adjust your privacy settings to enable sharing."
  };
  const c = r.getCached().sharedConversationSettings,
    u = i.getTeamId();
  if (u !== void 0 && c?.enabled !== !0) return {
    success: !1,
    reason: "Shared conversations are disabled for your team."
  };
  let d = e;
  if (!d) {
    const f = s.activeEditor;
    f instanceof jk && (d = f?.resource?.path);
  }
  d || (d = n.selectedComposerId), d && (d = n.resolveComposerIdToSelected(d));
  const h = d ? n.getComposerDataIfLoaded(d) : void 0;
  if (!h) return {
    success: !1,
    reason: "No chat found to share"
  };
  const p = jIw(u, c);
  return p.length === 0 ? {
    success: !1,
    reason: "No visibility options are available. Please contact your team admin."
  } : {
    success: !0,
    composerId: d,
    composerData: h,
    visibilityOptions: p,
    teamId: u
  };
}
function HIw(t) {
  return t.find(e => e.value === N4.PUBLIC)?.value ?? t[0]?.value ?? N4.PUBLIC;
}
function WIw(t) {
  return t.find(e => e.value === N4.TEAM)?.value ?? t[0]?.value ?? N4.PUBLIC;
}
function GIw(t) {
  return t.some(e => e.value === N4.TEAM) && t.some(e => e.value === N4.PUBLIC);
}
function M2s(t) {
  return t === N4.TEAM ? "Share with team" : "Public link";
}
function FJt(t, e) {
  return t === N4.TEAM ? e ? `Anyone in ${e} can view this transcript.` : "Anyone on your team can view this transcript." : "Anyone with the link can view this transcript.";
}
function t4i(t, e) {
  return t === "private" ? "Only you can view this transcript." : FJt(t === "team" ? N4.TEAM : N4.PUBLIC, e);
}
function qIw(t, e) {
  return e ? t === N4.TEAM ? "team" : "public" : "private";
}
function zIw(t) {
  return t === "team" ? N4.TEAM : N4.PUBLIC;
}
function u0v(t) {
  const e = t.websiteUrl.replace(/\/$/, ""),
    n = encodeURIComponent(t.shareId);
  return t.visibility === N4.PUBLIC ? `${e}/s/${n}` : `${e}/dashboard/shared-chats?shareId=${n}`;
}
function VIw(t) {
  return t instanceof Ts && t.code === tr.NotFound;
}
function KIw(t) {
  if (!(t instanceof Ts) || t.code !== tr.InvalidArgument) return !1;
  if (t.rawMessage.includes(SZl)) return !0;
  try {
    return t.findDetails(Mb).some(e => (e.details?.detail ?? "").includes(SZl));
  } catch {
    return !1;
  }
}
function d0v(t) {
  return t instanceof Error && t.message === "No content to share" ? "Failed to share transcript. Agent conversation is empty." : KIw(t) ? "This chat is too large to share. Try sharing a shorter chat." : "Failed to share transcript. Try again later.";
}
function YIw(t) {
  return t.map(e => {
    const n = cTt(e.toolFormerData);
    let i = e.text;
    return i.trim().length === 0 && n !== void 0 && (i = n.message), {
      ...e,
      text: i,
      toolFormerData: void 0,
      images: [],
      toolResults: e.toolResults?.map(r => ({
        ...r,
        images: []
      })),
      notepads: e.notepads?.map(r => ({
        ...r,
        images: []
      }))
    };
  });
}
var h0v,
  SZl,
  qOn = L({
    "shareChatUtils.js"() {
      "use strict";

      E(), Gd(), Hl(), Rs(), Jy(), $o(), Hm(), Mu(), aI(), qu(), MRt(), Vg(), bs(), pnl(), h0v = [{
        label: "Team",
        value: N4.TEAM,
        description: "All team members can access"
      }, {
        label: "Public",
        value: N4.PUBLIC,
        description: "Anyone with the link can access"
      }], SZl = "Share exceeds content limits";
    }
  });
function kZl(t) {
  const e = t.trim() || "Untitled Chat";
  return e.length <= wZl ? `Share "${e}"` : `Share "${e.slice(0, wZl - 1)}\u2026"`;
}
var wZl,
  p0v = L({
    "shareDialogTitle.js"() {
      "use strict";

      E(), wZl = 28;
    }
  });
function CZl({
  settings: t,
  legacyTerminalEnabled: e,
  sandboxSupported: n,
  sandboxSettingsGateEnabled: i
}) {
  return e || n !== !0 || t.isAdminControlled && t.sandboxingControls?.sandboxing === "disabled" ? !1 : i;
}
var TZl = L({
  "sandboxVisibility.js"() {
    "use strict";

    E();
  }
});
function m0v(t, e) {
  if (!e.modelNudgesEnabled || !e.modelDefaultSwitchOnNewChat) return;
  const n = t.modelName,
    i = n.includes(",") && n.split(",")[0]?.trim() || n;
  if (!(e.modelsWithNoDefaultSwitch.includes(i) || t.maxMode)) return {
    previousModel: n,
    modelToCheck: i
  };
}
function XIw(t, e) {
  if (!(t.saved === "default" || e.includes(t.saved))) return t.newChat === t.saved ? t.saved : void 0;
}
function f0v(t, e) {
  const n = t.modelName?.includes(",") ?? !1,
    i = (t.selectedModels?.length ?? 0) > 1;
  if (!n && !i) return t;
  const r = e.lastSingleModelPreference;
  let o = i ? t.selectedModels[0].modelId : t.modelName.split(",")[0]?.trim() || "default";
  r && r !== "default" ? e.availableModels.includes(r) && (o = r) : r === "default" && (o = "default");
  const a = t.selectedModels?.length ? [t.selectedModels.find(l => l.modelId === o) ?? t.selectedModels[0]] : void 0;
  return {
    ...t,
    modelName: o,
    selectedModels: a
  };
}
var EZl,
  g0v = L({
    "newComposerModelConfig.js"() {
      "use strict";

      E(), EZl = {
        modelName: "default"
      };
    }
  });
function D2s(t) {
  return Yyk(t) ?? "cursor/";
}
var IZl = L({
  "branchNameUtils.js"() {
    "use strict";

    E(), zo();
  }
});
function v0v(t) {
  return t.replace(/[^\p{L}\p{M}\p{N}_]/gu, "");
}
function QIw(t) {
  const e = t.trim();
  if (e.length === 0) return {
    original: "",
    cleaned: ""
  };
  const n = e.split(/\s+/),
    i = n[n.length - 1] ?? "";
  return {
    original: i,
    cleaned: v0v(i).toLowerCase()
  };
}
function _0v(t) {
  const {
    text: e,
    word: n
  } = t;
  if (n.length === 0) return e;
  const i = n.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
    r = new RegExp(`\\s*${i}\\s*$`, "i");
  return e.replace(r, "").trim().replace(/[\s.,;:\u2014\u2013-]+$/u, "");
}
function N2s(t) {
  return Array.isArray(t) ? xZl(t) : xZl(["submit"]);
}
function xZl(t) {
  const n = (Array.isArray(t) ? t : []).filter(i => typeof i == "string" && i.trim().length > 0 && !/\s/.test(i.trim())).map(i => v0v(i.toLowerCase().trim())).filter(i => i.length > 0);
  return Array.from(new Set(n));
}
function AZl(t, e) {
  const {
    original: n,
    cleaned: i
  } = QIw(t);
  return {
    isTrigger: i.length > 0 && e.some(s => s === i),
    original: n,
    cleaned: i
  };
}
var b0v,
  y0v,
  S0v = L({
    "voiceSubmitKeywords.js"() {
      "use strict";

      E(), b0v = 1200, y0v = class {
        constructor(t, e = b0v) {
          this.host = t, this.debounceMs = e, this.state = "idle", this.latestPartialText = "", this.armedTimer = null;
        }
        start() {
          this.clearArmedTimer(), this.latestPartialText = "", this.state = "listening";
        }
        handleTranscript(t, e) {
          if (e === "final") {
            this.handleFinal(t);
            return;
          }
          if (this.state !== "listening" && this.state !== "armed") return;
          this.latestPartialText = t, this.host.commit(t, e);
          const {
            isTrigger: n
          } = AZl(t, N2s(this.host.readKeywords()));
          n ? this.arm() : this.state === "armed" && (this.clearArmedTimer(), this.state = "listening");
        }
        handleFinal(t) {
          if (this.state === "idle" || this.state === "submitted") return;
          this.clearArmedTimer();
          const {
            isTrigger: e,
            original: n
          } = AZl(t, N2s(this.host.readKeywords()));
          if (this.state === "pending-final") {
            this.host.commit(e ? _0v({
              text: t,
              word: n
            }) : t, "final"), this.fireSubmit();
            return;
          }
          if (!e) {
            this.host.commit(t, "final"), this.state = "idle";
            return;
          }
          this.host.commit(_0v({
            text: t,
            word: n
          }), "final"), this.fireSubmit();
        }
        dispose() {
          this.clearArmedTimer(), this.latestPartialText = "", this.state = "idle";
        }
        arm() {
          this.clearArmedTimer(), this.state = "armed", this.armedTimer = setTimeout(() => this.onArmedTimerFire(), this.debounceMs);
        }
        onArmedTimerFire() {
          if (this.armedTimer = null, this.state !== "armed") return;
          const {
            isTrigger: t
          } = AZl(this.latestPartialText, N2s(this.host.readKeywords()));
          if (!t) {
            this.state = "listening";
            return;
          }
          this.state = "pending-final", this.host.stopRecording();
        }
        fireSubmit() {
          this.state = "submitted", this.host.submit();
        }
        clearArmedTimer() {
          this.armedTimer !== null && (clearTimeout(this.armedTimer), this.armedTimer = null);
        }
      };
    }
  });
import { jsx as RZl } from "./react-runtime/react/esm-jsx-runtime-production.js";
function k0v(t) {
  return RZl(qUp, {
    ...I0v,
    ...t,
    source: jh(HG),
    unavailable: RZl(tjp, {})
  });
}
var w0v,
  C0v,
  T0v,
  E0v,
  I0v,
  x0v = L({
    "realtime-voice-transcript.react.js"() {
      "use strict";

      E(), lp(), Rt(), dCs(), pLn(), Nc(), kFg(), WG(), w0v = 1e3, C0v = "composer-messages-container virtualized-composer-messages-scroll-container", T0v = Xal({
        citations: !0,
        contentReferences: !0
      }), E0v = ({
        rows: t,
        label: e,
        scroller: n
      }) => RZl(ljg, {
        className: pi(C0v, n.className),
        gapPx: xZt,
        label: e,
        overscanPx: w0v,
        overscanRows: r6i,
        rows: t,
        style: n.style
      }), I0v = {
        assistantMarkdownPlugins: T0v,
        estimateTurnPx: SFg,
        renderPlane: E0v
      };
    }
  }),
  A0v = {};
fa(A0v, {
  renderVoiceCallTranscript: () => nxw
});
import { useMemo as ZIw } from "./react-runtime/react/esm-index-production.js";
import { jsx as PZl } from "./react-runtime/react/esm-jsx-runtime-production.js";
function JIw(t) {
  const e = Qe(_n);
  return ZIw(() => {
    const n = e.invokeFunction(r => ({
        canvasService: r.get(a5),
        composerDataService: r.get(no),
        composerFileService: r.get(xG),
        notificationService: r.get($r),
        pathService: r.get(yd),
        workspaceContextService: r.get(kr),
        linkServices: {
          commandService: r.get(sr),
          environmentService: r.get(cs),
          openerService: r.get(oc)
        }
      })),
      i = P6i({
        linkServices: n.linkServices,
        openFile: async (r, s, o) => {
          const a = await n.composerDataService.getComposerHandleById(t);
          a !== void 0 && (await V_v({
            canvasService: n.canvasService,
            composerDataHandle: a,
            composerFileService: n.composerFileService,
            instantiationService: e,
            notificationService: n.notificationService,
            openerService: n.linkServices.openerService,
            options: o,
            path: r,
            pathService: n.pathService,
            range: s,
            workspaceContextService: n.workspaceContextService
          }));
        }
      });
    return (r, s) => i.open(r, s);
  }, [t, e]);
}
function exw({
  call: {
    agentId: t,
    callId: e
  }
}) {
  const n = w9g(),
    i = JIw(t);
  return PZl(k0v, {
    agentId: t,
    appearance: n,
    callId: e,
    onLinkClick: i
  });
}
function txw({
  call: t,
  rootWorkspaceServices: e
}) {
  return PZl($It, {
    services: e,
    children: PZl(exw, {
      call: t
    })
  });
}
function nxw(t, e) {
  return R3n(txw, e, t);
}
var ixw = L({
    "composer-realtime-voice-transcript.react.js"() {
      "use strict";

      E(), ds(), kt(), Gs(), kc(), wr(), ao(), sh(), Nc(), lXt(), Mle(), P3n(), Hl(), Tie(), Cut(), IFi(), x0v(), C9g(), Tbv();
    }
  }),
  L2s,
  O2s,
  MZl = L({
    "workerLineTokenization.js"() {
      "use strict";

      E(), Un(), kt(), Xi(), h2s(), L2s = gl("workerLineTokenizationService"), O2s = class {
        constructor(t, e) {
          this.textMateService = t, this.logService = e, this.disabled = !1;
        }
        async tokenizeLines(t, e) {
          if (!this.disabled) try {
            return (await this.textMateService.tokenizeLinesInWorker(t, e)) ?? void 0;
          } catch (n) {
            this.disabled = !0, this.logService.warn("[WorkerLineTokenization] worker failed; tokenizing on the main thread", n);
            return;
          }
        }
      }, O2s = Ae([F(0, BOn), F(1, Ni)], O2s), Cn(L2s, O2s, 1, 1);
    }
  });
function F2s(t) {
  return !t.isBuilt || t.isExtensionDevelopment || t.isDevUser;
}
var B2s = L({
  "settingsDeveloperTools.js"() {
    "use strict";

    E();
  }
});
function o9(t) {
  const e = hyr(t);
  return n_ ? e : e.toLowerCase();
}
function R0v({
  normalizedPath: t,
  normalizedRoot: e
}) {
  return t === e ? !0 : t.startsWith(e + yS);
}
var zOn = L({
  "worktreePathUtils.js"() {
    "use strict";

    E(), JR(), Gl(), Ri();
  }
});
function rxw() {
  return !(/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(YOn.userAgent) || /Macintosh/i.test(YOn.userAgent) && YOn.maxTouchPoints && YOn.maxTouchPoints > 1 || !isSecureContext);
}
function U2s(t, e) {
  return {
    ...t,
    ...e,
    tags: {
      ...t.tags,
      ...e.tags
    },
    onFormOpen: () => {
      e.onFormOpen?.(), t.onFormOpen?.();
    },
    onFormClose: () => {
      e.onFormClose?.(), t.onFormClose?.();
    },
    onSubmitSuccess: (n, i) => {
      e.onSubmitSuccess?.(n, i), t.onSubmitSuccess?.(n, i);
    },
    onSubmitError: n => {
      e.onSubmitError?.(n), t.onSubmitError?.(n);
    },
    onFormSubmitted: () => {
      e.onFormSubmitted?.(), t.onFormSubmitted?.();
    },
    themeDark: {
      ...t.themeDark,
      ...e.themeDark
    },
    themeLight: {
      ...t.themeLight,
      ...e.themeLight
    }
  };
}