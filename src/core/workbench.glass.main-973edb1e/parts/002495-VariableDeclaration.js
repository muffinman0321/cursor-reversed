var hVg,
  pVg,
  mVg,
  fVg,
  gVg,
  eEs,
  m6i = L({
    "artifactMarkdownComponents.react.js"() {
      "use strict";

      E(), lp(), qt(), vut(), lV0(), hV0(), vV0(), GTs(), d6i(), hVg = new Map([[".mp4", "video/mp4"], [".webm", "video/webm"], [".mov", "video/quicktime"], [".m4v", "video/x-m4v"], [".ogv", "video/ogg"]]), pVg = 256 * 1024 * 1024, mVg = class {
        constructor(t) {
          this._maxTotalBytes = t, this._entries = new Map(), this._totalBytes = 0;
        }
        resolve(t, e, n) {
          const i = this._entries.get(t);
          if (i) return this._entries.delete(t), this._entries.set(t, i), i.url;
          const r = {
            sizeBytes: 0,
            url: n(t).then(s => {
              const o = URL.createObjectURL(new Blob([s], {
                type: e
              }));
              return r.sizeBytes = s.byteLength, this._totalBytes += s.byteLength, this._evictOverBudget(t), o;
            })
          };
          return this._entries.set(t, r), r.url.catch(() => {
            this._entries.get(t) === r && this._entries.delete(t);
          }), r.url;
        }
        _evictOverBudget(t) {
          for (const [e, n] of this._entries) {
            if (this._totalBytes <= this._maxTotalBytes) return;
            e === t || n.sizeBytes === 0 || (this._entries.delete(e), this._totalBytes -= n.sizeBytes, n.url.then(i => URL.revokeObjectURL(i)));
          }
        }
      }, fVg = new mVg(pVg), gVg = 15e3, eEs = _V0(void 0);
    }
  });
import { jsx as vVg, Fragment as xV0, jsxs as AV0 } from "./react-runtime/react/esm-jsx-runtime-production.js";
function RV0({
  deps: t,
  resolution: e,
  trackImpression: n,
  children: i
}) {
  const {
    contextValue: r,
    dialog: s
  } = a_p({
    deps: t,
    resolution: e,
    trackImpression: n
  });
  return AV0(xV0, {
    children: [vVg(Qfp, {
      value: r,
      children: i
    }), s !== void 0 ? vVg(xvp, {
      dialog: s
    }) : null]
  });
}
var PV0 = L({
  "TurnActionsFeedbackBoundary.react.js"() {
    "use strict";

    E(), Rt();
  }
});
import { useMemo as _Vg, useSyncExternalStore as MV0 } from "./react-runtime/react/esm-index-production.js";
import { jsx as tRt } from "./react-runtime/react/esm-jsx-runtime-production.js";
function DV0({
  row: t,
  displayOrder: e,
  session: n,
  scrollRoot: i,
  onSelected: r,
  onPresented: s,
  onOutcome: o,
  markdownServices: a,
  copyText: l,
  withConversationInset: c = !1,
  commentPromptEnabled: u,
  onCommentSubmitted: d,
  onCommentFlowDone: h
}) {
  const {
      parentResponse: p,
      alternateResponse: f,
      phase: g
    } = MV0(n.subscribe, n.getSnapshot, n.getSnapshot),
    _ = _Vg(() => t === void 0 ? void 0 : {
      ...t,
      rowId: `${t.rowId}:response-parent`,
      entry: {
        ...t.entry,
        id: `${t.entry.id}:response-parent`,
        markdown: p,
        isStreaming: g !== "complete"
      }
    }, [g, p, t]),
    b = _Vg(() => t === void 0 ? void 0 : {
      ...t,
      rowId: `${t.rowId}:response-alternate`,
      entry: {
        ...t.entry,
        id: `${t.entry.id}:response-alternate`,
        markdown: f,
        isStreaming: g !== "complete"
      }
    }, [f, g, t]),
    k = tRt(clp, {
      alternateResponse: b === void 0 ? tRt(PMe, {
        codeBlockWordWrap: !0,
        copyText: l,
        finished: g === "complete",
        rawText: f,
        services: a
      }) : tRt(e0n, {
        codeBlockWordWrap: !0,
        children: tRt(ost, {
          insetRow: !1,
          row: b
        })
      }),
      commentPromptEnabled: u,
      displayOrder: e,
      onCommentFlowDone: h,
      onCommentSubmitted: d,
      onOutcome: o,
      onPresented: s,
      onSelected: r,
      parentResponse: _ === void 0 ? tRt(PMe, {
        codeBlockWordWrap: !0,
        copyText: l,
        finished: g === "complete",
        rawText: p,
        services: a
      }) : tRt(e0n, {
        codeBlockWordWrap: !0,
        children: tRt(ost, {
          insetRow: !1,
          row: _
        })
      }),
      scrollRoot: i,
      session: n
    });
  return c ? tRt("div", {
    style: {
      paddingInline: "var(--conversation-text-inset, 0px)",
      boxSizing: "border-box"
    },
    children: k
  }) : k;
}
var NV0 = L({
  "ComposerAssistantResponseComparison.react.js"() {
    "use strict";

    E(), Rt(), g9e();
  }
});
function LV0(t) {
  return "composerApprovalGuardSetting" in t && t.composerApprovalGuardSetting === "externalFileProtection" ? "externalFileProtection" : void 0;
}
function OV0(t, e) {
  return cyl(t) && e !== t0.RUN_EVERYTHING;
}
function FV0(t) {
  t.executeCommand(hP, {
    openTab: "chat",
    idToScrollTo: e_l
  });
}
var bVg = L({
  "composerApprovalGuardSetting.js"() {
    "use strict";

    E(), Rt(), ba(), x$(), UO();
  }
});
function BV0(t) {
  switch (t) {
    case $V.INBOUND:
    case $V.INITIAL_SYNC_PENDING:
    case $V.TRANSITIONING_TO_INBOUND:
    case $V.TRANSITIONING_OUTBOUND_TO_INBOUND:
      return !0;
    case $V.UNSPECIFIED:
    case $V.OUTBOUND:
    case $V.TRANSITIONING_INBOUND_TO_OUTBOUND:
      return !1;
    default:
      return !1;
  }
}
function UV0(t, e) {
  const n = t?.repository;
  if (n === void 0 || !BV0(n.mirrorStatus)) return;
  const i = t?.githubMirrorInfo;
  if (i === void 0 || i.githubRepoUrl === "" || i.githubOwner.toLowerCase() !== e.owner.toLowerCase() || i.githubRepo.toLowerCase() !== e.repo.toLowerCase()) return;
  const r = n.identifier?.org.trim() ?? "",
    s = n.identifier?.name.trim() ?? "";
  if (!(r === "" || s === "")) return {
    originOwner: r,
    originRepo: s
  };
}
function jV0(t) {
  return t instanceof Ts && (t.code === tr.NotFound || t.code === tr.PermissionDenied || t.code === tr.Unauthenticated);
}
function $V0(t) {
  const e = gLn.getFresh(t.githubNodeId);
  if (e !== void 0) return UV0(e.read, t.github);
  gLn.readShared(t.githubNodeId, t.reader);
}
function HV0(t, e) {
  gLn.refreshIfStale(t, e);
}
function WV0(t) {
  return gLn.nextRefreshAtMs(t);
}
function GV0() {
  gLn.invalidate();
}
var yVg,
  tEs,
  SVg,
  kVg,
  gLn,
  wVg = L({
    "githubPullRequestOriginMirror.js"() {
      "use strict";

      E(), Gd(), qle(), Kg(), yVg = 1e4, tEs = 300 * 1e3, SVg = "viewer", kVg = class {
        constructor() {
          this.completed = new Map(), this.lastReadStartedAtMs = new Map(), this.inflight = new Map(), this.generations = new fPe();
        }
        invalidate() {
          this.completed.clear(), this.lastReadStartedAtMs.clear(), this.inflight.clear(), this.generations.clear();
        }
        getFresh(t) {
          const e = this.completed.get(t);
          return e !== void 0 && Date.now() - e.readAtMs < tEs ? e : void 0;
        }
        nextRefreshAtMs(t) {
          const e = this.completed.get(t)?.readAtMs,
            n = this.lastReadStartedAtMs.get(t);
          if (!(e === void 0 && n === void 0)) return Math.max(e ?? 0, n ?? 0) + tEs;
        }
        refreshIfStale(t, e) {
          const n = this.nextRefreshAtMs(t);
          (n === void 0 || Date.now() >= n) && this.readShared(t, e);
        }
        readShared(t, e) {
          const n = this.inflight.get(t);
          if (n !== void 0) return n;
          this.lastReadStartedAtMs.set(t, Date.now());
          const i = this.generations.capture(SVg),
            r = this.fetch(t, e, i);
          return this.inflight.set(t, r), r.then(() => {
            this.inflight.get(t) === r && this.inflight.delete(t);
          }), r;
        }
        async fetch(t, e, n) {
          try {
            const i = await aV(async r => (await e.originClient()).getRepoByGithubMirror(new E3l({
              githubNodeId: t
            }), {
              signal: r
            }), {
              timeoutMs: yVg
            });
            return n.isCurrent() ? (this.completed.set(t, {
              read: i,
              readAtMs: Date.now()
            }), i) : void 0;
          } catch (i) {
            n.isCurrent() && jV0(i) && this.completed.set(t, {
              read: void 0,
              readAtMs: Date.now()
            });
            return;
          }
        }
      }, gLn = new kVg();
    }
  });
function z8l(t) {
  const e = YV0(t);
  if (e !== void 0) return e.provider === "origin" ? zV0(e) : VV0(e) ?? KV0(e);
}
function qV0(t, e) {
  const n = XV0(t);
  if (!n) return;
  const i = `/codebase/${e.originOwner}/${e.originRepo}/pull/${n.number}`;
  return new URL(`${i}${n.search}${n.hash}`, V8l).toString();
}
function zV0(t) {
  const e = `/codebase/${t.owner}/${t.repo}/pull/${t.number}`;
  return new URL(`${e}${t.url.search}${t.url.hash}`, t.cursorPortalOrigin).toString();
}
function VV0(t) {
  const e = RVg.get(`${t.owner.toLowerCase()}/${t.repo.toLowerCase()}`);
  if (!e) return;
  const n = `/codebase/${e.originOwner}/${e.originRepo}/pull/${t.number}`;
  return new URL(`${n}${t.url.search}${t.url.hash}`, t.cursorPortalOrigin).toString();
}
function KV0(t) {
  const e = `/${t.owner}/${t.repo}/pull/${t.number}${t.pathSuffix}`;
  return new URL(`${e}${t.url.search}${t.url.hash}`, TVg).toString();
}
function CVg(t, e = {
  disableExposureLog: !1
}) {
  return t ? t.checkFeatureGate(AVg, {
    disableExposureLog: e.disableExposureLog
  }) : !1;
}
function YV0(t) {
  try {
    const e = new URL(t.trim()),
      n = xVg.get(e.origin);
    if (e.protocol !== "https:" || e.port !== "" || e.username !== "" || e.password !== "" || n === void 0) return;
    for (const i of PVg) {
      const r = i.pattern.exec(e.pathname);
      if (!r) continue;
      const [, s, o, a] = r;
      if (!Number.isSafeInteger(Number(a))) return;
      const l = r[4] ?? "";
      return {
        provider: i.provider,
        owner: s,
        repo: o,
        number: a,
        pathSuffix: l === "/" ? "" : l,
        url: e,
        cursorPortalOrigin: n
      };
    }
    return;
  } catch {
    return;
  }
}
function XV0(t) {
  try {
    const e = new URL(t.trim());
    if (e.protocol !== "http:" && e.protocol !== "https:") return;
    const n = e.hostname.toLowerCase();
    if (n !== "github.com" && n !== "www.github.com") return;
    const i = /^\/([^/]+)\/([^/]+)\/pull\/([1-9]\d*)(\/.*)?$/.exec(e.pathname);
    if (!i) return;
    const [, r, s, o] = i;
    return Number.isSafeInteger(Number(o)) ? {
      owner: r,
      repo: s,
      number: o,
      search: e.search,
      hash: e.hash
    } : void 0;
  } catch {
    return;
  }
}
var V8l,
  TVg,
  EVg,
  IVg,
  xVg,
  AVg,
  RVg,
  PVg,
  MVg = L({
    "githubPullRequestReviewCursorLink.js"() {
      "use strict";

      E(), _a(), V8l = "https://cursor.com", TVg = "https://github.com", [EVg, IVg] = Q1r, xVg = new Map([[`https://${EVg}`, V8l], [`https://${IVg}`, "https://staging.cursor.com"]]), AVg = "cursor_com_review_pages", RVg = new Map([["anysphere/everysphere", {
        originOwner: "anysphere",
        originRepo: "everysphere"
      }]]), PVg = [{
        provider: "github",
        pattern: /^\/github\/pr\/([^/]+)\/([^/]+)\/([1-9]\d*)(\/.*)?$/
      }, {
        provider: "github",
        pattern: /^\/github\/([^/]+)\/([^/]+)\/pull\/([1-9]\d*)(\/.*)?$/
      }, {
        provider: "origin",
        pattern: /^\/pr\/([^/]+)\/([^/]+)\/([1-9]\d*)(\/.*)?$/
      }];
    }
  });
function QV0() {
  return SBe.hasFetched;
}
function K8l(t, e = !1) {
  return SBe.resolveSnapshot(t, e);
}
function DVg() {
  SBe.invalidate();
}
function NVg() {
  DVg(), GV0();
}
function Y8l(t) {
  SBe.fetch(t);
}
function ZV0(t) {
  SBe.setDestination(t);
}
function JV0(t) {
  return t === WCt.EXTERNAL_BROWSER ? {
    openExternal: !0
  } : void 0;
}
function X8l(t) {
  try {
    const n = new URL(t).hostname.toLowerCase();
    if (!iEs.has(n)) return;
    const i = $In(t);
    return i ? {
      owner: i.owner,
      repo: i.repo,
      prNumber: String(i.prNumber)
    } : void 0;
  } catch {
    return;
  }
}
function eK0(t) {
  return T1d + Ft1(t.owner, t.repo, t.prNumber);
}
function AZt(t) {
  switch (t) {
    case "PR_REVIEW_OPEN_DESTINATION_MODE_REVIEW_CURSOR":
    case "reviewCursor":
    case rN.REVIEW_CURSOR:
      return rN.REVIEW_CURSOR;
    case "PR_REVIEW_OPEN_DESTINATION_MODE_GRAPHITE":
    case "graphite":
    case rN.GRAPHITE:
      return rN.GRAPHITE;
    case "PR_REVIEW_OPEN_DESTINATION_MODE_GITHUB":
    case "github":
    case rN.GITHUB:
      return rN.GITHUB;
    case "PR_REVIEW_OPEN_DESTINATION_MODE_UNSPECIFIED":
    case rN.UNSPECIFIED:
    case void 0:
    case null:
      return;
    default:
      return;
  }
}
function tK0(t) {
  const e = AZt(t.userMode);
  if (e !== void 0) return t.openGithubPrLinksInReviewCursor && e === rN.GRAPHITE ? rN.REVIEW_CURSOR : e;
  const n = AZt(t.teamMode);
  return n !== void 0 ? t.openGithubPrLinksInReviewCursor && n === rN.GRAPHITE ? rN.REVIEW_CURSOR : n : t.openGithubPrLinksInReviewCursor ? rN.REVIEW_CURSOR : rN.GITHUB;
}
function LVg(t, e) {
  const n = tf(`github.com/${e.owner}/${e.repo}`);
  for (const i of t.data.value.githubRepos) {
    if (i.gitEnterpriseUuid !== void 0 || tf(i.url) !== n) continue;
    const r = FFe(i.scmRepoNodeId);
    if (r !== void 0) return r;
  }
}
function nK0(t) {
  if (!CVg(t.experimentService)) return;
  const e = LVg(t.cloudEnvironmentTemplateService, t.pullRequestInfo);
  if (e === void 0) return;
  const n = $V0({
    github: {
      owner: t.pullRequestInfo.owner,
      repo: t.pullRequestInfo.repo
    },
    githubNodeId: e,
    reader: t.aiService
  });
  return n === void 0 ? void 0 : qV0(t.prUrl, n);
}
function OVg(t) {
  if (X8l(t.prUrl)) return FVg(t);
}
function FVg(t) {
  const e = t.adminSettingsService.getCached(),
    n = AZt(e.pullRequestPreferences?.prReviewOpenDestination) ?? AZt(e.backgroundAgentSettings?.prReviewOpenDestination),
    i = t.experimentService?.checkFeatureGate("open_github_pr_links_in_review_cursor", {
      disableExposureLog: t.disableExposureLog
    }) ?? !1;
  return tK0({
    userMode: t.userMode,
    teamMode: n,
    openGithubPrLinksInReviewCursor: i
  });
}
function iK0(t) {
  return OVg({
    ...t,
    userMode: SBe.cachedDestination,
    disableExposureLog: !0
  });
}
function rK0(t) {
  const e = t.experimentService;
  if (!CVg(e, {
    disableExposureLog: !0
  }) || !SBe.hasFetched || FVg({
    adminSettingsService: t.adminSettingsService,
    experimentService: e,
    userMode: SBe.cachedDestination,
    disableExposureLog: !0
  }) !== rN.REVIEW_CURSOR) return rUl;
  const i = new Set();
  let r = !1;
  for (const s of t.repoUrls) {
    const o = X1k(s);
    if (o === void 0) continue;
    const a = LVg(t.cloudEnvironmentTemplateService, o);
    a !== void 0 ? i.add(a) : r = !0;
  }
  for (const s of i) HV0(s, t.aiService);
  return {
    githubNodeIds: [...i],
    missingGithubNodeId: r
  };
}
async function Q8l(t) {
  const e = X8l(t.prUrl);
  if (!e) return z8l(t.prUrl) ?? t.prUrl;
  const n = t.userPrPreferencesSnapshot !== void 0 ? t.userPrPreferencesSnapshot.destination : (await SBe.resolve(t.aiService, t.preferStaleUserDestination === !0)).destination,
    i = OVg({
      ...t,
      userMode: n,
      disableExposureLog: !1
    });
  if (i === rN.REVIEW_CURSOR) {
    const r = () => nK0({
        prUrl: t.prUrl,
        pullRequestInfo: e,
        aiService: t.aiService,
        experimentService: t.experimentService,
        cloudEnvironmentTemplateService: t.cloudEnvironmentTemplateService
      }),
      s = r();
    if (s !== void 0) return s;
    const o = t.cloudEnvironmentTemplateService;
    return o.whenGitRepoLookupsSettled !== void 0 && o.lookUpGitReposMissingFromCatalog?.([`github.com/${e.owner}/${e.repo}`]) === !0 ? (await o.whenGitRepoLookupsSettled(), r() ?? t.prUrl) : t.prUrl;
  }
  return i !== rN.GRAPHITE ? t.prUrl : eK0(e);
}
function BVg(t) {
  try {
    return new URL(t).hostname.toLowerCase();
  } catch {
    return;
  }
}
function sK0(t) {
  const e = BVg(t);
  return e === void 0 ? "other" : eUl.has(e) || tUl.has(e) ? "review_cursor" : J8l.has(e) ? "graphite" : iEs.has(e) ? "github" : "other";
}
function UVg(t) {
  const e = BVg(t);
  if (e !== void 0 && (eUl.has(e) || tUl.has(e) || J8l.has(e) || iEs.has(e))) return e;
}
function Z8l(t) {
  try {
    t.analyticsService?.trackEvent("pr_review.preferred_url_opened", {
      destination: sK0(t.openedUrl),
      source: t.source ?? "unknown",
      openOutcome: t.openOutcome,
      usedFallback: t.usedFallback,
      originalUrlHost: UVg(t.originalUrl),
      openedUrlHost: UVg(t.openedUrl)
    });
  } catch {}
}
async function f6i(t) {
  const e = t.openerService !== void 0 ? async (s, o) => {
      await t.openerService.open(s, o);
    } : t.openPullRequestUrl,
    n = z8l(t.prUrl) ?? t.prUrl,
    i = t.userPrPreferencesSnapshot ?? (await K8l(t.aiService, t.preferStaleUserDestination === !0)),
    r = JV0(i.surface);
  try {
    const s = await Q8l({
      prUrl: t.prUrl,
      aiService: t.aiService,
      adminSettingsService: t.adminSettingsService,
      experimentService: t.experimentService,
      preferStaleUserDestination: t.preferStaleUserDestination === !0,
      userPrPreferencesSnapshot: i,
      cloudEnvironmentTemplateService: t.cloudEnvironmentTemplateService
    });
    await e(s, r), Z8l({
      analyticsService: t.analyticsService,
      source: t.analyticsSource,
      originalUrl: t.prUrl,
      openedUrl: s,
      usedFallback: !1,
      openOutcome: "success"
    });
  } catch (s) {
    t.onPreferredOpenError?.(s);
    try {
      await e(n, r), Z8l({
        analyticsService: t.analyticsService,
        source: t.analyticsSource,
        originalUrl: t.prUrl,
        openedUrl: n,
        usedFallback: !0,
        openOutcome: "fallback_success"
      });
    } catch (o) {
      throw Z8l({
        analyticsService: t.analyticsService,
        source: t.analyticsSource,
        originalUrl: t.prUrl,
        openedUrl: n,
        usedFallback: !0,
        openOutcome: "failed"
      }), o;
    }
  }
}
async function nEs(t) {
  const e = t.prUrl.trim();
  if (!e) return;
  let n = e;
  try {
    n = await Q8l({
      prUrl: e,
      aiService: t.aiService,
      adminSettingsService: t.adminSettingsService,
      experimentService: t.experimentService,
      preferStaleUserDestination: t.preferStaleUserDestination ?? !0,
      cloudEnvironmentTemplateService: t.cloudEnvironmentTemplateService
    });
  } catch (i) {
    t.onResolveError?.(i);
  }
  return await t.clipboardService.writeText(n), n;
}
var iEs,
  J8l,
  eUl,
  tUl,
  nUl,
  jVg,
  SBe,
  iUl,
  rUl,
  Ime = L({
    "cloudAgentPullRequestUtils.js"() {
      "use strict";

      E(), _a(), zo(), Mu(), qt(), wVg(), MVg(), nS(), iEs = new Set(["github.com", "www.github.com"]), J8l = new Set(["app.graphite.com", "app.graphite.dev"]), eUl = new Set(Q1r), tUl = new Set(["cursor.com", "staging.cursor.com"]), nUl = {
        destination: void 0,
        surface: void 0
      }, jVg = class {
        constructor() {
          this.value = nUl, this.present = !1, this.fetched = !1, this.generation = 0, this._onDidChangeDestination = new Ze(), this.onDidChangeDestination = this._onDidChangeDestination.event;
        }
        get cachedDestination() {
          return this.value.destination;
        }
        get hasFetched() {
          return this.fetched;
        }
        invalidate() {
          const t = this.value.destination;
          this.value = nUl, this.present = !1, this.fetched = !1, this.inflight = void 0, this.generation += 1, this.fireIfDestinationChanged(t);
        }
        setDestination(t) {
          const e = this.value.destination;
          this.inflight = void 0, this.generation += 1, this.value = {
            ...this.value,
            destination: AZt(t)
          }, this.present = !0, this.fireIfDestinationChanged(e);
        }
        fireIfDestinationChanged(t) {
          this.value.destination !== t && this._onDidChangeDestination.fire();
        }
        async resolveSurface(t) {
          return this.fetched ? (this.fetch(t), this.value.surface) : (await this.fetch(t)).surface;
        }
        async resolveSnapshot(t, e) {
          return e && this.fetched ? (this.fetch(t), this.value) : this.fetch(t);
        }
        async resolve(t, e) {
          return e && this.present ? (this.fetch(t), this.value) : this.fetch(t);
        }
        fetch(t) {
          if (this.inflight) return this.inflight;
          const e = this.value,
            n = this.generation,
            i = (async () => {
              try {
                const r = await t.getBackgroundComposerUserSettings(),
                  s = {
                    destination: AZt(r.prReviewOpenDestination),
                    surface: r.prReviewOpenSurface
                  };
                return this.generation !== n ? this.inflight ? await this.inflight : this.present ? this.value : e : (this.value = s, this.present = !0, this.fetched = !0, this.fireIfDestinationChanged(e.destination), s);
              } catch {
                return this.generation === n && (this.value = e, this.present = !0), e;
              } finally {
                this.generation === n && (this.inflight = void 0);
              }
            })();
          return this.inflight = i, i;
        }
      }, SBe = new jVg(), iUl = SBe.onDidChangeDestination, rUl = {
        githubNodeIds: [],
        missingGithubNodeId: !1
      };
    }
  }),
  rEs,
  g6i,
  sUl,
  oUl,
  aUl,
  lUl,
  cUl,
  sEs,
  RZt,
  vLn,
  oEs,
  uUl,
  _Ln,
  dUl,
  hUl,
  $Vg,
  aEs,
  oK0,
  v6i,
  pUl,
  PZt,
  lEs,
  mUl,
  HVg,
  cEs,
  fUl,
  WVg,
  MZt,
  gUl,
  GVg,
  qVg,
  _ut = L({
    "fileConstants.js"() {
      "use strict";

      E(), Lt(), Vi(), rEs = "revealInExplorer", g6i = "workbench.action.files.revert", sUl = "explorer.openToSide", oUl = "explorer.openWith", aUl = "selectForCompare", lUl = "compareSelected", cUl = "compareFiles", sEs = "workbench.files.action.compareWithSaved", RZt = "copyFilePath", vLn = "copyRelativeFilePath", oEs = "workbench.action.files.saveAs", uUl = xt(7119, "Save As..."), _Ln = "workbench.action.files.save", dUl = xt(7120, "Save"), hUl = "workbench.action.files.saveWithoutFormatting", $Vg = xt(7121, "Save without Formatting"), aEs = "saveAll", oK0 = xt(7122, "Save All"), v6i = "workbench.files.action.saveAllInGroup", pUl = "workbench.action.files.saveFiles", PZt = new pn("groupFocusedInOpenEditors", !1), lEs = new pn("dirtyEditorFocusedInOpenEditors", !1), mUl = new pn("readonlyEditorFocusedInOpenEditors", !1), HVg = new pn("openEditorsSelectedFileOrUntitled", !0), cEs = new pn("resourceSelectedForCompare", !1), fUl = "removeRootFolder", WVg = D(7118, null), MZt = "workbench.action.files.newUntitledFile", gUl = xt(7123, "New Untitled Text File"), GVg = "workbench.action.files.newFile", qVg = "workbench.action.files.newProject";
    }
  });
function DZt({
  addToChat: t,
  open: e = [],
  copy: n = [],
  search: i = [],
  save: r = []
}) {
  return [{
    id: "addToChat",
    items: t === void 0 ? [] : [t]
  }, {
    id: "open",
    items: aK0(e)
  }, {
    id: "copy",
    items: n
  }, {
    id: "search",
    items: i
  }, {
    id: "save",
    items: r
  }].filter(o => o.items.length > 0);
}
function aK0(t) {
  const e = t.find(r => r.id === _6i);
  if (e === void 0) return t;
  const n = t.filter(r => r !== e),
    i = n.findIndex(r => zVg.has(r.id));
  return i === -1 ? t : (n.splice(i, 0, e), n);
}
var uEs,
  _6i,
  zVg,
  bLn = L({
    "linkContextMenuGroups.js"() {
      "use strict";

      E(), uEs = "Open in Browser", _6i = "openInCursorBrowser", zVg = new Set(["openInSystemBrowser", "openExternal"]);
    }
  });
function lK0(t) {
  const e = t.trim();
  return XVg.test(e) ? "html" : QVg.test(e) ? "image" : "other";
}
function kBe(t, e, n) {
  return {
    id: t,
    label: e,
    onSelect: async () => {
      await n();
    }
  };
}
async function cK0(t, e) {
  try {
    const n = Gp.uriToBrowserUri(t).toString(!0),
      i = al(),
      r = new i.Image();
    await new Promise((u, d) => {
      let h = !1;
      const p = g => {
          h || (h = !0, i.clearTimeout(f), r.onload = null, r.onerror = null, g());
        },
        f = i.setTimeout(() => {
          p(() => d(new Error("Timed out loading image")));
        }, JVg);
      r.onload = () => p(() => u()), r.onerror = () => p(() => d(new Error("Failed to load image"))), r.src = n;
    });
    const s = r.naturalWidth,
      o = r.naturalHeight;
    if (s === 0 || o === 0) throw new Error("Failed to rasterize image");
    if (s > _Ul || o > _Ul || s * o > ZVg) {
      e.notificationService.error("Image is too large to copy to the clipboard");
      return;
    }
    const a = i.document.createElement("canvas");
    a.width = s, a.height = o;
    const l = a.getContext("2d");
    if (!l) throw new Error("Failed to rasterize image");
    l.drawImage(r, 0, 0);
    const c = await new Promise((u, d) => {
      a.toBlob(h => h ? u(h) : d(new Error("Failed to convert image to PNG")), "image/png");
    });
    await e.clipboardService.writeImage(new Uint8Array(await c.arrayBuffer())), a.remove();
  } catch {
    e.notificationService.error("Failed to copy image");
  }
}
async function VVg(t) {
  try {
    const e = await t();
    return e ? {
      status: "resolved",
      uri: e
    } : {
      status: "missing"
    };
  } catch (e) {
    return Sr(e), {
      status: "failed"
    };
  }
}
function uK0(t, e, n) {
  const i = t.trim();
  if (i) return kBe("chat.copyPath", LP0(), async () => {
    const r = await VVg(e);
    if (r.status === "resolved" && IMg(r.uri)) {
      await n.commandService.executeCommand(RZt, r.uri);
      return;
    }
    await n.clipboardService.writeText(i);
  });
}
function dK0(t, e, n) {
  if (e.status === "missing") {
    n.info(`File not found: ${t.trim()}`);
    return;
  }
  n.error(`Unable to resolve ${t.trim()}`);
}
async function vUl(t, e) {
  const n = Ta(t),
    i = e.pathService.userHome({
      preferLocal: !0
    }),
    r = await e.fileDialogService.showSaveDialog({
      availableFileSystems: [Mt.file],
      saveLabel: "Download",
      title: "Choose Where to Download",
      defaultUri: js(i, "Downloads", n)
    });
  if (r) try {
    await e.fileService.copy(t, r, !0), e.notificationService.info(`Downloaded ${n} to ${tbe(r.fsPath, i.fsPath)}`);
  } catch (s) {
    e.notificationService.error(`Failed to download ${n}: ${sg(s)}`);
  }
}
function hK0(t) {
  return t.scheme === Mt.file ? t.fsPath : t.toString(!0);
}
async function KVg(t, e) {
  if (t.scheme === Mt.http || t.scheme === Mt.https) return !0;
  const {
    confirmed: n
  } = await e.confirm({
    type: Wa.Warning,
    message: "Open this HTML file in a browser?",
    detail: hK0(t),
    primaryButton: "Open"
  });
  return n;
}
function YVg(t) {
  const {
      pathOrUri: e,
      downloadFile: n,
      addToChat: i,
      resolved: r,
      resolveUri: s,
      services: o
    } = t,
    a = r?.isDirectory ? "folder" : lK0(e),
    l = async (f, g = s) => {
      const _ = await VVg(g);
      if (_.status !== "resolved") {
        dK0(e, _, o.notificationService);
        return;
      }
      await f(_.uri);
    },
    c = t.openFile ?? (() => l(async f => {
      await o.openerService.open(f, {
        fromUserGesture: !0
      });
    })),
    u = [],
    d = [];
  switch (a) {
    case "folder":
      u.push(kBe("openFolder", "Open Folder", c));
      break;
    case "html":
      u.push(kBe("openFile", "Open File", c), kBe(_6i, uEs, () => l(async f => {
        if (await KVg(f, o.dialogService)) {
          if (t.openInCursorBrowser !== void 0) {
            t.openInCursorBrowser(f.toString());
            return;
          }
          await o.commandService.executeCommand("workbench.action.openBrowserEditor", {
            url: f.toString(),
            reuseExistingUrlTab: !0
          });
        }
      })), kBe("openExternal", "Open in External Browser", () => l(async f => {
        if (await KVg(f, o.dialogService)) {
          try {
            o.analyticsService.trackEvent("browser.openedExternal");
          } catch {}
          await o.openerService.open(f, {
            openExternal: !0,
            fromUserGesture: !0
          });
        }
      })));
      break;
    case "image":
      u.push(kBe("openImage", "Open Image", c)), d.push(kBe("copyImage", "Copy Image", () => l(f => cK0(f, o))));
      break;
    case "other":
      u.push(kBe("openFile", "Open File", c));
      break;
    default:
      {
        const f = a;
        throw new Error(`Unhandled file link kind: ${f}`);
      }
  }
  a !== "folder" && r !== void 0 && xMg(r.uri) && u.push(kBe("revealInOs", NP0(), async () => {
    await o.commandService.executeCommand(PMg, r.uri);
  }));
  const h = uK0(e, s, o);
  h && d.push(h);
  const p = [];
  return n && p.push(kBe("downloadFile", "Download", () => l(n, t.resolveDownloadUri))), DZt({
    addToChat: i ? kBe("addToChat", E3n(), () => l(i)) : void 0,
    open: u,
    copy: d,
    save: p
  });
}
var XVg,
  QVg,
  _Ul,
  ZVg,
  JVg,
  eKg = L({
    "fileLinkContextMenu.js"() {
      "use strict";

      E(), qn(), bi(), jx(), Yi(), Rr(), rb(), _ut(), I3n(), bLn(), XVg = /\.(?:html?|xhtml)(?:[?#]|$)/iu, QVg = /\.(?:avif|bmp|gif|ico|jpe?g|png|svg|webp)(?:[?#]|$)/iu, _Ul = 8192, ZVg = 25e6, JVg = 15e3;
    }
  });
function tKg(t) {
  t.event.preventDefault(), t.event.stopPropagation();
  const e = [];
  for (const n of t.sections) {
    e.length > 0 && e.push(new Qh());
    for (const i of n.items) e.push(Cf({
      id: i.id,
      label: i.label,
      run: i.onSelect
    }));
  }
  t.contextMenuService.showContextMenu({
    domForShadowRoot: t.portalElement,
    getActions: () => e,
    getAnchor: () => ({
      x: t.event.clientX,
      y: t.event.clientY
    }),
    layer: 9999
  });
}
function nKg(t, e) {
  const {
    agentId: n,
    absolutePath: i
  } = t;
  return iKg(i.split(/[/\\]/).pop() ?? "", async () => {
    const r = await e.artifactCacheService.fetchArtifactBytes(n, i);
    if (r === void 0) throw new Error("Artifact bytes were unavailable");
    return r.content;
  }, e);
}
function pK0(t, e) {
  return iKg(URL.parse(t)?.pathname.split("/").pop() ?? "", async () => {
    const n = await fetch(t);
    if (!n.ok) throw new Error(`Download failed with status ${n.status}`);
    return new Uint8Array(await n.arrayBuffer());
  }, e);
}
async function iKg(t, e, n) {
  const i = mK0(t).replace(/[^a-z0-9-_.]+/gi, "_").replace(/^\.+/, "") || "download";
  try {
    const r = await e(),
      s = await n.fileDialogService.defaultFilePath(),
      o = await n.fileDialogService.showSaveDialog({
        defaultUri: js(s, i)
      });
    if (!o) return;
    await n.fileService.writeFile(o, Ar.wrap(r));
  } catch {
    n.notificationService.error(`Failed to download ${i}`);
  }
}
function mK0(t) {
  try {
    return decodeURIComponent(t);
  } catch {
    return t;
  }
}
var bUl = L({
  "artifactDownload.js"() {
    "use strict";

    E(), gu(), za(), Rr();
  }
});
function rKg(t, e) {
  const {
    path: n,
    range: i
  } = sKg(t);
  e(n, i);
}
function sKg(t) {
  const e = fCe(t);
  return e ? {
    path: e.path,
    range: WWm(e)
  } : gK0(t) ?? fK0(t) ?? {
    path: t,
    range: void 0
  };
}
function fK0(t) {
  const e = t.trim();
  if (!/^[a-zA-Z][a-zA-Z0-9+.-]*:\/\//.test(e) || /^https?:/i.test(e)) return;
  const n = st.parse(e),
    i = kUl.exec(`#${n.fragment}`),
    r = i?.[1] === void 0 ? void 0 : Number(i[1]);
  if (r === void 0 || !Number.isSafeInteger(r)) return;
  const s = i?.[2] === void 0 ? void 0 : Number(i[2]);
  return {
    path: n.with({
      fragment: ""
    }).toString(),
    range: {
      startLine: r,
      endLine: s !== void 0 && Number.isSafeInteger(s) ? s : r
    }
  };
}
function gK0(t) {
  if (hve(t) === void 0) return;
  const {
      path: e,
      lineSuffix: n
    } = hNo(t.trim()),
    i = kUl.exec(n),
    r = i?.[1] === void 0 ? void 0 : Number(i[1]);
  if (r === void 0 || !Number.isSafeInteger(r)) return {
    path: e,
    range: void 0
  };
  const s = i?.[2] === void 0 ? void 0 : Number(i[2]);
  return {
    path: e,
    range: {
      startLine: r,
      endLine: s !== void 0 && Number.isSafeInteger(s) ? s : r
    }
  };
}
function oKg(t) {
  const e = t.trim();
  if (/^[a-zA-Z]:(?:[\\/]|%5[cC])/.test(e)) try {
    return decodeURIComponent(e);
  } catch {
    return e;
  }
}
function vK0(t) {
  const e = URL.parse(t)?.protocol;
  return e === `${Mt.http}:` || e === `${Mt.https}:`;
}
function yUl(t) {
  return /^[a-zA-Z][a-zA-Z0-9+.-]*:\/\//.test(t) ? t : t.replace(cKg, e => decodeURIComponent(e));
}
function SUl(t, e) {
  const n = dEs(t, e);
  return n === t ? yUl(t) : n;
}
function dEs(t, e) {
  const n = t.trim();
  if (e === void 0 || !n || n.startsWith("#") || n.startsWith("?") || uX(n) !== void 0 || Aj(n) || n.startsWith("~/")) return t;
  try {
    return st.parse(n, !0), t;
  } catch {
    try {
      return new URL(n, e.toString(!0)).toString();
    } catch {
      return t;
    }
  }
}
function aKg(t, e) {
  return lKg(t, e) !== void 0;
}
function lKg(t, e) {
  if (uX(t) !== void 0) return;
  const n = fCe(t);
  if (n !== void 0) return yUl(n.path);
  const i = oKg(t);
  if (i !== void 0) return fCe(i)?.path ?? i;
  try {
    const r = st.parse(dEs(t, e)).scheme;
    return r.length === 0 || r === Mt.file || r === Mt.vscodeRemote ? yUl(t) : void 0;
  } catch {
    return;
  }
}
function _K0({
  activation: t,
  allowCommands: e,
  forcePullRequestExternal: n,
  href: i,
  openAgentFile: r,
  openFile: s,
  openerService: o,
  sourceDocumentUri: a,
  tryOpenPullRequestLink: l
}) {
  const c = uX(i);
  if (c !== void 0 && t?.openExternal === !0 && vK0(i)) {
    wie(o, i.trim(), {
      allowCommands: e,
      openExternal: !0
    });
    return;
  }
  if (c?.kind === "cloud" && c.file && r) {
    const {
      path: g,
      startLine: _,
      endLine: b
    } = c.file;
    r({
      agentId: c.id,
      path: g,
      range: _ === void 0 ? void 0 : {
        startLine: _,
        endLine: b
      }
    });
    return;
  }
  if (c) {
    wie(o, AKt(c), {
      ...(t?.openToSide ? {
        openToSide: !0
      } : {})
    });
    return;
  }
  const u = fCe(i);
  if (u) {
    s(SUl(u.path, a), u.line !== void 0 ? {
      startLine: u.line,
      endLine: u.endLine
    } : void 0, t?.openToSide ? {
      openToSide: !0
    } : void 0);
    return;
  }
  const d = oKg(i);
  if (d !== void 0) {
    const g = fCe(d);
    s(g?.path ?? d, g?.line !== void 0 ? {
      startLine: g.line,
      endLine: g.endLine
    } : void 0, t?.openToSide ? {
      openToSide: !0
    } : void 0);
    return;
  }
  const h = dEs(i, a);
  let p;
  try {
    p = st.parse(h).scheme;
  } catch {
    return;
  }
  if (!p) {
    h.trim() && s(SUl(i, a), void 0, t?.openToSide ? {
      openToSide: !0
    } : void 0);
    return;
  }
  if (p === Mt.file || p === Mt.vscodeRemote) {
    s(SUl(i, a), void 0, t?.openToSide ? {
      openToSide: !0
    } : void 0);
    return;
  }
  const f = () => wie(o, h, {
    allowCommands: e,
    ...(t?.openExternal ? {
      openExternal: !0
    } : {})
  });
  l?.(h, f, n === !0) || f();
}
var kUl,
  cKg,
  yLn = L({
    "openComposerMarkdownLink.js"() {
      "use strict";

      E(), _a(), zo(), Yi(), Gl(), Sn(), R2(), FEt(), kUl = /^(?:#L?|:)(\d+)(?::\d+|\s*-\s*L?(\d+))?$/i, cKg = /%(?:23|24|26|2B|2C|3B|3D|3F|40)/gi;
    }
  });
function uKg(t) {
  return t?.closest(dKg)?.getAttribute(SLn)?.trim() || void 0;
}
function hEs(t) {
  return uKg(t.document.activeElement);
}
var SLn,
  dKg,
  nRt = L({
    "glassFocusedConversation.js"() {
      "use strict";

      E(), SLn = "data-glass-agent-id", dKg = `[${SLn}]`;
    }
  });
function bK0({
  focusedConversationAgentId: t,
  windowAgentId: e,
  activeAgentId: n,
  getComposerIdForAgent: i,
  getEmptyStateDraftComposerId: r
}) {
  if (t !== void 0) return i(t);
  if (e !== void 0) return i(e);
  if (n !== void 0) {
    const s = i(n);
    if (s !== void 0) return s;
  }
  return r();
}
function pEs(t, e) {
  return `${t}::${e}`;
}
function yK0(t) {
  let e;
  for (const n of t ?? []) e = n.target;
  return e;
}
function b6i(t, e, n, i = Ut) {
  return bKe.register(t, e, n, i);
}
function y6i(t) {
  return bKe.getFocusedPromptTarget(t);
}
function but(t) {
  return bKe.getDefaultPromptTarget(t);
}
function SK0(t, e = Ut) {
  const {
    activeElement: n,
    body: i
  } = e.document;
  (n === null || n === i) && but(t)?.focus();
}
function kK0(t, e, n = Ut) {
  return bKe.shouldCancelLeftoverEditOnFollowUpFocus(t, e, n);
}
function hKg() {
  return bKe.getFocusedPromptTargetAcrossComposers();
}
function wK0(t) {
  return bKe.getFocusedPromptTargetInWindow(t);
}
function mEs(t, e = Ut) {
  return bKe.getPromptTargetForWindow(t, e);
}