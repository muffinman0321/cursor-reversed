var tJd,
  nJd,
  iJd,
  rJd,
  sJd,
  oJd,
  aJd,
  cJd,
  lJd,
  uJd,
  dJd,
  hJd,
  pJd,
  mJd,
  gJd,
  fJd,
  vJd,
  _Jd,
  bJd,
  yJd = W({
    "composerMigrations.js"() {
      "use strict";

      I(), BFn(), qm(), SKi(), If(), Md(), y8(), Np(), ent(), uu(), eo(), Dgo(), di(), tJd = {
        version: 1,
        check: e => e._v === 0,
        migrate: async (e, t) => {
          let n = e,
            i;
          n.latestCheckpoint && (i = await t.composerCheckpointStorageService.storeCheckpoint(e.composerId, n.latestCheckpoint), i || t.composerLogService?.error("Failed to store latest checkpoint in migration"));
          const r = [];
          for (const o of n.conversation) {
            const a = o;
            let c, l;
            a.checkpoint && (c = await t.composerCheckpointStorageService.storeCheckpoint(e.composerId, a.checkpoint), c || t.composerLogService?.error("Failed to store checkpoint in migration")), a.afterCheckpoint && (l = await t.composerCheckpointStorageService.storeCheckpoint(e.composerId, a.afterCheckpoint), l || t.composerLogService?.error("Failed to store afterCheckpoint in migration"));
            const u = {
              ...o,
              checkpointId: c,
              afterCheckpointId: l,
              _v: 1
            };
            "checkpoint" in u && delete u.checkpoint, "afterCheckpoint" in u && delete u.afterCheckpoint, r.push(u);
          }
          const s = {
            ...e,
            latestCheckpointId: i,
            conversation: r,
            _v: 1
          };
          return "latestCheckpoint" in s && delete s.latestCheckpoint, s;
        }
      }, nJd = {
        version: 2,
        check: e => e._v === 1,
        migrate: async (e, t) => {
          let n = e;
          const i = t.composerLogService;
          n.conversation = n.conversation.map(g => FKi(g, i));
          const r = {},
            o = n.capabilities.find(g => g.type === fs.TOOL_FORMER)?.data,
            a = MYv(o?.bubbleDataMap || "{}", i),
            c = {},
            l = {};
          for (const g of n.conversation) {
            const f = g.codeBlocks || [];
            for (let v = 0; v < f.length; v++) {
              const b = f[v];
              if (b.unregistered === !0) continue;
              const y = `${b.uri.toString()}!${b.version}`;
              l[y] = {
                bubbleId: g.bubbleId,
                codeBlockIdx: v
              };
            }
          }
          if (n.codeBlockData) for (const g in n.codeBlockData) {
            const f = n.codeBlockData[g];
            for (const v of f) {
              const b = `${v.uri.toString()}!${v.version}`,
                y = l[b];
              if (y !== void 0) {
                const w = `${v.uri.toString()}!${v.version}!${y.codeBlockIdx}`;
                c[w] = {
                  content: v.content,
                  languageId: v.languageId
                };
              }
            }
          }
          for (const g of n.conversation) {
            const f = {
              ...g,
              _v: 2
            };
            if (g.bubbleId in a && (f.toolFormerData = a[g.bubbleId]), f.codeBlocks && f.codeBlocks.length > 0) for (let v = 0; v < f.codeBlocks.length; v++) {
              const b = f.codeBlocks[v];
              if (!b.unregistered) {
                const y = b,
                  w = `${b.uri.toString()}!${b.version}!${b.codeBlockIdx}`,
                  E = {
                    ...y,
                    _v: 1
                  };
                w in c ? (E.content = c[w].content, c[w].languageId !== void 0 && (E.languageId = c[w].languageId)) : (t.composerLogService?.error("[composerMigrations] Code block not found in codeBlockContentMap", w), E.content = ""), f.codeBlocks[v] = E;
              }
            }
            await t.composerMessageStorageService.storeMessage(n.composerId, f), r[g.bubbleId] = f;
          }
          const u = {};
          if (n.codeBlockData) {
            const g = {};
            for (const f in n.codeBlockData) {
              const v = n.codeBlockData[f];
              g[f] = new Set();
              for (const b of v) {
                const w = `${b.uri.toString()}!${b.version}`;
                l[w] === void 0 && (g[f].add(b.version), t.composerLogService?.warn(`[composerMigrations] Code block not found in uriVersionToBlockInfo, removing: ${w}`));
              }
            }
            for (const f in n.codeBlockData) {
              const v = n.codeBlockData[f],
                b = g[f];
              u[f] = [];
              let y = 0;
              const w = new Map();
              for (let E = 0; E < v.length; E++) if (b.has(E)) y++;else {
                const x = E - y;
                w.set(E, x);
              }
              for (const E of v) {
                const x = E.version;
                if (b.has(x)) continue;
                const M = `${E.uri.toString()}!${x}`,
                  D = l[M],
                  L = w.get(x);
                let O;
                (E.originalModelDiffWrtV0 || E.newModelDiffWrtV0) && (O = await t.composerCodeBlockDiffStorageService.storeDiff(n.composerId, {
                  originalModelDiffWrtV0: E.originalModelDiffWrtV0 || [],
                  newModelDiffWrtV0: E.newModelDiffWrtV0 || []
                })), delete E.originalModelDiffWrtV0, delete E.newModelDiffWrtV0, u[f].push({
                  ...E,
                  _v: 1,
                  version: L,
                  bubbleId: D.bubbleId,
                  codeBlockIdx: D.codeBlockIdx,
                  diffId: O
                });
              }
            }
          }
          const h = n.conversation.map(g => jE(g)),
            p = {
              ...n,
              fullConversationHeadersOnly: h,
              conversationMap: r,
              codeBlockData: u,
              _v: 2
            };
          return delete p.conversation, p;
        }
      }, iJd = {
        version: 3,
        check: e => e._v === 2,
        migrate: async (e, t) => {
          const n = e,
            i = {};
          for (const c in n.codeBlockData) {
            const l = n.codeBlockData[c];
            i[c] = [];
            for (const u of l) {
              const {
                  isChained: h,
                  _v: p,
                  ...g
                } = u,
                f = {
                  ...g,
                  _v: 2,
                  chainedInfo: void 0
                };
              if (h) {
                let v;
                for (let b = u.version - 1; b >= 0; b--) {
                  const y = l[b];
                  if (y?.diffId !== void 0) {
                    v = y.version;
                    break;
                  }
                }
                v !== void 0 && (f.chainedInfo = {
                  chainedFromVersion: v
                });
              }
              i[c].push(f);
            }
          }
          const {
            codeBlockData: r,
            _v: s,
            ...o
          } = n;
          return {
            ...o,
            codeBlockData: i,
            subComposerIds: [],
            _v: 3
          };
        }
      }, rJd = {
        version: 4,
        check: e => e._v === 3,
        migrate: async (e, t) => {
          const n = e;
          let i;
          const r = n.fullConversationHeadersOnly;
          for (let o = r.length - 1; o >= 0; o--) {
            const a = r[o],
              c = n.conversationMap[a.bubbleId];
            if (!c) break;
            if (c.toolFormerData && c.toolFormerData.tool === ct.TODO_WRITE && c.toolFormerData.params?.todos) {
              i = c.toolFormerData.params.todos.map(l => new Dx(l));
              break;
            }
          }
          return {
            ...n,
            todos: i,
            _v: 4
          };
        }
      }, sJd = {
        version: 5,
        check: e => e._v === 4,
        migrate: async (e, t) => ({
          ...e,
          _v: 5
        })
      }, oJd = {
        version: 6,
        check: e => e._v === 5,
        migrate: async (e, t) => {
          const n = e,
            i = {};
          for (const o in n.codeBlockData) {
            const a = n.codeBlockData[o];
            i[o] = {};
            for (const c of a) {
              const l = zn();
              i[o][c.version] = l;
            }
          }
          const r = {};
          for (const o in n.codeBlockData) {
            const a = n.codeBlockData[o];
            if (a.length !== 0) {
              r[o] = {};
              for (const c of a) {
                const l = i[o][c.version];
                i[o][c.version] = l;
                let u;
                if (c.chainedInfo) {
                  const f = i[c.uri.toString()][c.chainedInfo.chainedFromVersion];
                  f && (u = {
                    chainedFromCodeblockId: f
                  });
                }
                const h = {
                  ...c,
                  _v: 3,
                  codeblockId: l,
                  chainedInfo: u,
                  fromSubagentCodeBlockInfo: void 0,
                  createdAt: c.version,
                  lastAppliedAt: c.isNotApplied ? -1 : c.version
                };
                r[o][l] = h;
                const p = f => {
                    f.codeBlocks = f.codeBlocks?.map(v => v.uri?.toString() === o && v.version === c.version ? {
                      ...v,
                      _v: 2,
                      codeblockId: l,
                      version: void 0
                    } : v), f.toolFormerData?.tool === ct.EDIT_FILE && f.toolFormerData.additionalData !== void 0 && (f.toolFormerData.additionalData.codeblockId = l), f._v = 3;
                  },
                  g = c.bubbleId;
                if (n.conversationMap[g]) {
                  const f = n.conversationMap[g];
                  p(f), await t.composerMessageStorageService.storeMessage(n.composerId, f);
                } else await t.composerMessageStorageService.updateMessage(n.composerId, g, p);
              }
            }
          }
          return {
            ...n,
            codeBlockData: r,
            conversationMap: n.conversationMap,
            _v: 6
          };
        }
      }, aJd = {
        version: 7,
        check: e => e._v === 6,
        migrate: async (e, t) => {
          const n = e,
            i = {},
            r = n.originalModelLines;
          if (r) for (const l in r) {
            const h = r[l].join(`
`);
            let p,
              g = 1 / 0;
            const f = n.codeBlockData[l];
            if (f) for (const v in f) {
              const b = f[v];
              b.createdAt < g && (g = b.createdAt, p = b.bubbleId);
            }
            p && (i[l] = {
              content: h,
              firstEditBubbleId: p,
              isNewlyCreated: !1,
              newlyCreatedFolders: []
            });
          }
          const {
            _v: s,
            originalModelLines: o,
            ...a
          } = n;
          return {
            ...a,
            originalFileStates: i,
            _v: 7
          };
        }
      }, cJd = {
        version: 8,
        check: e => e._v === 7,
        migrate: async (e, t) => {
          const n = e,
            i = n.unifiedMode === "edit" ? "agent" : n.unifiedMode;
          return {
            ...n,
            unifiedMode: i,
            _v: 8
          };
        }
      }, lJd = {
        version: 9,
        check: e => e._v === 8,
        migrate: async (e, t) => {
          const n = e,
            i = t.modelConfigService.getModelConfig("composer").modelName,
            r = t.modelConfigService.getModelConfig("composer").maxMode;
          return {
            ...n,
            modelConfig: {
              modelName: i,
              maxMode: r
            },
            _v: 9
          };
        }
      }, uJd = {
        version: 10,
        check: e => e._v === 9,
        migrate: async (e, t) => {
          const n = e,
            i = crypto.getRandomValues(new Uint8Array(32));
          return {
            ...n,
            speculativeSummarizationEncryptionKey: i,
            _v: 10
          };
        }
      }, dJd = {
        version: 11,
        check: e => e._v === 10,
        migrate: async (e, t) => {
          const n = e;
          let i;
          try {
            const s = new AN(t.storageService, n.composerId),
              o = await s.getLatestCheckpointPointer();
            if (o) {
              const a = Vh(),
                c = await s.getBlob(a, o);
              c && (i = ig.fromBinary(c), t.composerLogService?.info("[composerMigrations] V11: Loaded conversationState from blob store checkpoint", {
                composerId: n.composerId,
                turns: i.turns?.length ?? 0,
                fileStates: Object.keys(i.fileStatesV2 ?? {}).length
              }));
            }
          } catch (s) {
            t.composerLogService?.warn("[composerMigrations] V11: Failed to load checkpoint from blob store", {
              composerId: n.composerId,
              error: s
            });
          }
          return i || (i = new ig()), {
            ...n,
            conversationState: i,
            _v: 11
          };
        }
      }, hJd = {
        version: 12,
        check: e => e._v === 11,
        migrate: async (e, t) => ({
          ...e,
          _v: 12
        })
      }, pJd = {
        version: 13,
        check: e => e._v === 12,
        migrate: async (e, t) => ({
          ...e,
          _v: 13,
          queueItems: []
        })
      }, mJd = {
        version: 14,
        check: e => e._v === 13,
        migrate: async (e, t) => ({
          ...e,
          _v: 14,
          activeBranch: void 0,
          branches: []
        })
      }, gJd = {
        version: 15,
        check: e => e._v === 14,
        migrate: async (e, t) => {
          const n = [...(e.activeBranch ? [e.activeBranch] : []), ...(e.branches ?? [])].filter(s => typeof s?.branchName == "string" && s.branchName.length > 0).filter((s, o, a) => a.findIndex(c => c.branchName === s.branchName) === o).map(s => ({
            branchName: s.branchName,
            lastInteractionAt: Number.isFinite(s.lastInteractionAt) ? s.lastInteractionAt : 0
          })).sort((s, o) => o.lastInteractionAt - s.lastInteractionAt);
          let i;
          if (n.length === 0) i = [];else {
            const s = e.workspaceIdentifier ? GCe(e.workspaceIdentifier) : void 0;
            if (t.gitContextService && s && hp(s)) {
              const o = await t.gitContextService.getGitRoot(s.uri.fsPath).catch(() => {});
              o ? i = [{
                repoPath: o,
                branches: n
              }] : i = void 0;
            } else i = void 0;
          }
          const r = {
            ...e,
            _v: 15,
            trackedGitRepos: i
          };
          return delete r.activeBranch, delete r.branches, r;
        }
      }, fJd = {
        version: 16,
        check: e => e._v === 15,
        migrate: async (e, t) => ({
          ...e,
          _v: 16
        })
      }, vJd = {
        version: 17,
        check: e => e._v === 16,
        migrate: async (e, t) => ({
          ...e,
          _v: 17
        })
      }, _Jd = {
        version: 18,
        check: e => e._v === 17,
        migrate: async (e, t) => ({
          ...e,
          _v: 18,
          committedCustomMode: NQd({
            activeCustomMode: e.activeCustomMode,
            pendingExitedCustomMode: e.pendingExitedCustomMode
          }),
          pendingExitedCustomMode: null
        })
      }, bJd = [tJd, nJd, iJd, rJd, sJd, oJd, aJd, cJd, lJd, uJd, dJd, hJd, pJd, mJd, gJd, fJd, vJd, _Jd];
    }
  }),
  Pgo = W({
    "solidExports.js"() {
      "use strict";

      I(), ti();
    }
  }),
  Qtt,
  jw,
  WLe,
  SJd,
  DKi,
  r7e = W({
    "composerNotificationService.js"() {
      "use strict";

      I(), Ct(), Mn(), nt(), ea(), Pgo(), Qtt = vn("composerNotificationService"), jw = (e => (e.MCP = "mcp", e.NetworkAccess = "network_access", e.GitHubAuth = "github_auth", e.ModeNudge = "mode_nudge", e.NoInlineDiffsSuggestion = "no_inline_diffs_suggestion", e.PluginSuggestion = "plugin_suggestion", e))(jw || {}), WLe = {
        INFO: 300,
        ACTION: 600,
        WARN: 900
      }, SJd = 1e3, DKi = class {
        constructor(e) {
          this.analyticsService = e, this._onAcceptNotification = new be(), this.onAcceptNotification = this._onAcceptNotification.event, [this.notification_reactive, this.setNotification] = $t();
        }
        hasHigherOrEqualPriority(e, t) {
          return e === void 0 ? !0 : t === void 0 ? !1 : e >= t;
        }
        showNotification(e) {
          this.pendingNotification !== void 0 && !this.hasHigherOrEqualPriority(e.priority, this.pendingNotification.priority) || (this.pendingNotification = e, this.debounceTimeout !== void 0 && clearTimeout(this.debounceTimeout), this.debounceTimeout = setTimeout(() => {
            this.flushPendingNotification();
          }, SJd));
        }
        flushPendingNotification() {
          this.debounceTimeout = void 0;
          const e = this.pendingNotification;
          if (this.pendingNotification = void 0, e === void 0) return;
          const t = this.notification_reactive();
          t !== void 0 && !this.hasHigherOrEqualPriority(e.priority, t.priority) || this.setNotification(e);
        }
        dismissNotification() {
          const e = this.notification_reactive();
          e && e.type !== "plugin_suggestion" && this.analyticsService.trackEvent("composer_notification.dismissed", {
            type: e.type
          }), this.clearPendingState(), this.setNotification(void 0);
        }
        clearNotification(e) {
          this.clearPendingState(e);
          const t = this.notification_reactive();
          (e === void 0 || t?.type === e) && this.setNotification(void 0);
        }
        clearPendingState(e) {
          (e === void 0 || this.pendingNotification?.type === e) && (this.debounceTimeout !== void 0 && (clearTimeout(this.debounceTimeout), this.debounceTimeout = void 0), this.pendingNotification = void 0);
        }
        getCurrentNotification() {
          return this.notification_reactive();
        }
        acceptNotification() {
          this.notification_reactive() !== void 0 && this._onAcceptNotification.fire();
        }
      }, DKi = re([C(0, Yo)], DKi), un(Qtt, DKi, 1);
    }
  });
function DYv(e) {
  return e.type === "ai-bubble";
}
function Lgo(e) {
  if (!e || e.type !== kr.HUMAN || e.isSimulatedMsg !== !0) return !1;
  const t = e.simulatedMsgReason;
  if (t === void 0) return !0;
  switch (t) {
    case Jp.UNSPECIFIED:
      return !0;
    case Jp.PLAN_EXECUTION:
      return !1;
    case Jp.COMMIT_REMINDER:
    case Jp.AGENT_STORE_CONFLICT:
    case Jp.BACKGROUND_TASK_COMPLETION:
    case Jp.USER_SENT_TO_SUBAGENT:
    case Jp.USER_INTERRUPTED_SUBAGENT:
    case Jp.USER_QUEUED_TO_SUBAGENT:
    case Jp.INTERACTION_RESPONSE:
      return !0;
    case Jp.DIFF_TAB_COMMIT:
    case Jp.DIFF_TAB_COMMIT_AND_PUSH:
    case Jp.DIFF_TAB_PUSH:
    case Jp.DIFF_TAB_CREATE_PR:
    case Jp.DIFF_TAB_FIX_MERGE_CONFLICTS:
    case Jp.BABYSIT_PR_IN_CLOUD:
    case Jp.APPLY_LOCALLY:
    case Jp.CHECKOUT_BRANCH:
    case Jp.DIFF_TAB_UPDATE_BRANCH:
    case Jp.DIFF_TAB_CREATE_BRANCH:
    case Jp.CI_PANEL_INVESTIGATE_FAILURE:
    case Jp.PR_TAB_BUGBOT_FIX:
    case Jp.RUN_BUGBOT_REVIEW:
    case Jp.RUN_SECURITY_REVIEW:
    case Jp.MULTITASK:
    case Jp.MULTITASK_SPLIT_PRS:
    case Jp.BUILD_IN_PARALLEL:
    case Jp.MARKDOWN_PROMPT_BUTTON:
    case Jp.USER_QUICK_ACTION:
      return !1;
    case Jp.FSD_APPLY_FINDING:
    case Jp.FSD_UNDO_FINDING:
    case Jp.FSD_START:
    case Jp.FSD_PR_INTERRUPT:
      return !1;
    case Jp.SUBSCRIPTION:
    case Jp.GOAL_CONTINUATION:
      return !1;
    case Jp.PROJECT_KICKOFF:
      return !1;
    default:
      return t;
  }
}
function PYv(e, t, n) {
  const i = [];
  let r = 0,
    s = !1;
  const o = e.length;
  for (let a = 0; a < o; a++) {
    const c = e[a],
      l = t(c);
    if (l === kr.HUMAN) {
      const u = n?.(c) ?? !1;
      s && !u && (r++, s = !1);
    } else l === kr.AI && (s = !0);
    i.push(r);
  }
  return i;
}
function LYv(e, t, n) {
  const i = [];
  let r = 0;
  const s = PYv(e, t, n),
    o = e.length;
  for (let a = 0; a < o; a++) {
    const c = e[a],
      l = t(c),
      u = s[a] ?? 0,
      h = a === o - 1 || s[a + 1] !== u;
    l === kr.HUMAN ? (i.push({
      type: "human",
      message: c,
      flatIndex: r,
      pairIndex: u,
      originalIndex: a,
      isLastInTurn: h
    }), r++) : l === kr.AI && (i.push({
      type: "ai-bubble",
      message: c,
      flatIndex: r,
      pairIndex: u,
      originalIndex: a,
      isLastInTurn: h
    }), r++);
  }
  return i;
}
var PKi = W({
  "messageGrouping.js"() {
    "use strict";

    I(), Nu(), Md();
  }
});
function Ngo(e) {
  return CJd.test(e.replace(/[\\/]+/g, "/"));
}
var Ogo,
  kJd,
  wJd,
  CJd,
  Fgo = W({
    "visualizationPaths.js"() {
      "use strict";

      I(), Sc(), Ls(), Ogo = "[a-z0-9](?:[a-z0-9-]{0,62}[a-z0-9])?\\.html", kJd = KC(`${Ise}/${cEi}`), wJd = `\\/(?:${KC(lEi)}|${KC(uEi)})\\/[^/]+\\/${KC(Lms)}`, CJd = new RegExp(`(?:^(?:file:)?${kJd}|${wJd})\\/visualizations\\/${Ogo}$`, "i");
    }
  });
function NYv(e) {
  if (!e?.params || typeof e.params != "object") return;
  const t = e.params;
  return t.relativeWorkspacePath ?? t.targetFile;
}
function OYv(e) {
  return e.replace(/[\\/]+/g, "/");
}
function TJd(e) {
  if (!e) return;
  const t = OYv(e);
  if (Vue(t)) return "canvas";
  if (Ngo(t)) return "visualization";
}
function Jtt(e) {
  return TJd(e) !== void 0;
}
function EJd(e) {
  if (e && !(e.tool !== ct.EDIT_FILE && e.tool !== ct.EDIT_FILE_V2 && e.tool !== ct.DELETE_FILE)) return TJd(NYv(e));
}
function FYv(e) {
  return EJd(e) !== void 0;
}
var GLe = W({
    "internalAgentToolsFileUtils.js"() {
      "use strict";

      I(), uu(), Fgo(), S2();
    }
  }),
  IJd = {};
rc(IJd, {
  getUserPlansDir: () => Loe,
  isPlanFile: () => jq,
  parsePlanUriString: () => gZ
});
function gZ(e) {
  const t = /^[a-zA-Z]:[/\\]/.test(e),
    n = /^[a-zA-Z][a-zA-Z0-9+.-]*:\/\//.test(e);
  return t && !n || e.startsWith("/") && !n ? Ae.file(e) : Ae.parse(e);
}
function Loe(e) {
  return Zr(e, ".cursor", "plans");
}
function jq(e, t) {
  if (e.scheme === ft.cursorPlan) return !0;
  const n = e.path.toLowerCase();
  return n.endsWith(".plan.md") ? !!(n.includes("/.cursor/plans/") || t && Sl.isEqualOrParent(e, t)) : !1;
}
var wF = W({
  "planFileUtils.js"() {
    "use strict";

    I(), Qt(), hi(), Ui();
  }
});
function BYv(e) {
  const t = new Date(e || 0),
    n = new Date(),
    i = new Date(n);
  i.setDate(i.getDate() - 1);
  const r = new Date(n.getTime() - 10080 * 60 * 1e3);
  return t.toDateString() === n.toDateString() ? "Today" : t.toDateString() === i.toDateString() ? "Yesterday" : t > r ? "This week" : "Older";
}
function UYv(e, t, n, i) {
  const r = c => {
      if (i?.has(c.composerId)) return !0;
      const l = t.getHandleIfLoaded(c.composerId),
        u = l ? t.getPendingUserDecisionGroup(l) : [];
      return c?.hasBlockingPendingActions || u.some(p => p.clientSideTool === ct.RUN_TERMINAL_COMMAND_V2) ? !0 : l ? t.getIsBlockingUserDecision(l) : !1;
    },
    s = c => c ? !!t.getComposerDataIfLoaded(c)?.applied : !1,
    a = t.getComposerDataIfLoaded(e.composerId)?.subComposerIds ?? [];
  if (s(e.composerId)) return !1;
  for (const c of a) if (s(c)) return !1;
  if (e.hasBlockingPendingActions || r(e)) return !0;
  if (a.length >= 1) for (const c of a) {
    const l = yr(() => t.allComposersData.allComposers.find(u => u.composerId === c));
    if (l && r(l)) return !0;
  }
  return !1;
}
function $Yv(e) {
  const t = new Set(),
    n = new Set(e.loadedComposers.ids);
  return yr(() => {
    for (const i of e.allComposersData.allComposers) {
      const r = i.composerId;
      if (n.has(r)) {
        const s = e.getHandleIfLoaded(r);
        s && e.getIsBlockingUserDecision(s) && t.add(r);
      } else i.hasBlockingPendingActions && t.add(r);
    }
  }), t;
}
function xJd(e, t) {
  try {
    const n = t.getComposerDataIfLoaded(e.composerId);
    return !n || n.status === "aborted" ? !1 : n.status === "generating" ? !0 : Object.values(n.codeBlockData ?? {}).some(r => Object.values(r).some(s => s.status === "applying" && !s.isNotApplied));
  } catch {
    return !1;
  }
}
function AJd(e) {
  return `bubble-${e.composerId}-${e.bubbleId}`;
}
function iVt(e) {
  const t = ua().document.getElementById(AJd(e));
  t && t.focus();
}
async function s7e(e, t = "global") {
  const n = e.diffDecorationVisibilityService.getNoInlineDiffsSetting(),
    i = e.storageService.getBoolean(OKi, -1, !1);
  if (!n && !i) {
    if (t === "composer") {
      const r = e.composerDataService.selectedComposerId;
      if (!r) return;
      e.storageService.store(OKi, !0, -1, 0), e.composerNotificationService.showNotification({
        type: jw.NoInlineDiffsSuggestion,
        composerId: r,
        priority: WLe.ACTION
      });
      return;
    }
    e.storageService.store(OKi, !0, -1, 0), e.notificationService.prompt(_i.Info, "Disable Inline Diffs: Enable auto-keep to have changes be updated automatically. You can also do this later in Cursor Settings.", [{
      label: "Enable auto-keep",
      run: () => {
        e.diffDecorationVisibilityService.setNoInlineDiffsSetting(!0);
      }
    }]);
  }
}
function Bgo(e) {
  const t = e.activeGroup;
  if (!t) return null;
  const n = e.findGroup({
      direction: 2
    }, t),
    i = e.findGroup({
      direction: 3
    }, t),
    r = e.findGroup({
      direction: 1
    }, t),
    o = oDe([n, i, r]);
  if (o) return o;
  const a = oDe(e.mainPart.getGroups(1).filter(c => c.id !== t.id));
  return a || null;
}
function RJd(e) {
  return [...e].sort((t, n) => {
    const i = t.lastUpdatedAt ?? t.createdAt;
    return (n.lastUpdatedAt ?? n.createdAt) - i;
  });
}
function HYv(e) {
  if (e.unifiedMode === void 0) {
    const t = e;
    e.unifiedMode = t.isAgentic ? "agent" : t.forceMode ?? "edit";
  }
  return e.unifiedMode === "background" && (e.unifiedMode = "agent"), e.forceMode === void 0 && (e.forceMode = e.unifiedMode === "chat" ? "chat" : "edit"), e;
}
function LKi(e, t = !1) {
  const n = Math.floor((Date.now() - e) / 1e3);
  return n < 60 ? "Now" : n < 3600 ? `${Math.floor(n / 60)}m${t ? " ago" : ""}` : n < 86400 ? `${Math.floor(n / 3600)}h${t ? " ago" : ""}` : n < 604800 ? `${Math.floor(n / 86400)}d${t ? " ago" : ""}` : n < 2592e3 ? `${Math.floor(n / 604800)}w${t ? " ago" : ""}` : n < 31536e3 ? `${Math.floor(n / 2592e3)}mo${t ? " ago" : ""}` : `${Math.floor(n / 31536e3)}y${t ? " ago" : ""}`;
}
function NKi(e) {
  if (e.startedAtMs !== void 0) return e.startedAtMs;
  if (e.createdAt) {
    const n = new Date(e.createdAt).getTime();
    if (Number.isFinite(n)) return n;
  }
  const t = e.timingInfo;
  if (t) return t.clientSettleTime ?? t.clientEndTime ?? t.serverEndTime ?? void 0;
}
function HFn(e) {
  switch (e) {
    case ct.READ_SEMSEARCH_FILES:
      return "readSemsearchFilesParams";
    case ct.RIPGREP_SEARCH:
      return "ripgrepSearchParams";
    case ct.RIPGREP_RAW_SEARCH:
      return "ripgrepRawSearchParams";
    case ct.FILE_SEARCH:
      return "fileSearchParams";
    case ct.RUN_TERMINAL_COMMAND_V2:
      return "runTerminalCommandV2Params";
    case ct.FETCH_RULES:
      return "fetchRulesParams";
    case ct.READ_FILE:
      return "readFileParams";
    case ct.LIST_DIR:
      return "listDirParams";
    case ct.EDIT_FILE:
      return "editFileParams";
    case ct.SEMANTIC_SEARCH_FULL:
      return "semanticSearchFullParams";
    case ct.DELETE_FILE:
      return "deleteFileParams";
    case ct.REAPPLY:
      return "reapplyParams";
    case ct.WEB_SEARCH:
      return "webSearchParams";
    case ct.WEB_FETCH:
      return "webFetchParams";
    case ct.MCP:
      return "mcpParams";
    case ct.GET_MCP_TOOLS:
      return "getMcpToolsParams";
    case ct.SEARCH_SYMBOLS:
      return "searchSymbolsParams";
    case ct.KNOWLEDGE_BASE:
      return "knowledgeBaseParams";
    case ct.BACKGROUND_COMPOSER_FOLLOWUP:
      return "backgroundComposerFollowupParams";
    case ct.FETCH_PULL_REQUEST:
      return "fetchPullRequestParams";
    case ct.DEEP_SEARCH:
      return "deepSearchParams";
    case ct.CREATE_DIAGRAM:
      return "createDiagramParams";
    case ct.UNSPECIFIED:
    case ct.AWAIT:
      return;
    case ct.FIX_LINTS:
      return "fixLintsParams";
    case ct.READ_LINTS:
      return "readLintsParams";
    case ct.GO_TO_DEFINITION:
      return "gotodefParams";
    case ct.TASK:
    case ct.AWAIT_TASK:
      return;
    case ct.TODO_READ:
      return "todoReadParams";
    case ct.TODO_WRITE:
      return "todoWriteParams";
    case ct.EDIT_FILE_V2:
      return "editFileV2Params";
    case ct.LIST_DIR_V2:
      return "listDirV2Params";
    case ct.READ_FILE_V2:
      return "readFileV2Params";
    case ct.GLOB_FILE_SEARCH:
      return "globFileSearchParams";
    case ct.LIST_MCP_RESOURCES:
      return "listMcpResourcesParams";
    case ct.READ_MCP_RESOURCE:
      return "readMcpResourceParams";
    case ct.CALL_MCP_TOOL:
      return "callMcpToolParams";
    case ct.CREATE_PLAN:
      return "createPlanParams";
    case ct.READ_PROJECT:
      return "readProjectParams";
    case ct.UPDATE_PROJECT:
      return "updateProjectParams";
    case ct.TASK_V2:
      return "taskV2Params";
    case ct.APPLY_AGENT_DIFF:
      return "applyAgentDiffParams";
    case ct.ASK_QUESTION:
      return "askQuestionParams";
    case ct.SWITCH_MODE:
      return "switchModeParams";
    case ct.COMPUTER_USE:
      return "computerUseParams";
    case ct.GENERATE_IMAGE:
      return;
    case ct.WRITE_SHELL_STDIN:
      return "writeShellStdinParams";
    case ct.RECORD_SCREEN:
      return "recordScreenParams";
    case ct.REPORT_BUGFIX_RESULTS:
      return "reportBugfixResultsParams";
    case ct.AI_ATTRIBUTION:
      return;
    case ct.MCP_AUTH:
      return "mcpAuthParams";
    case ct.CONNECT_SCM:
      return "connectScmParams";
    case ct.REFLECT:
      return;
    case ct.SEND_TO_USER:
      return;
    default:
      {
        const t = e;
        return;
      }
  }
}
function WFn(e) {
  switch (e) {
    case ct.READ_SEMSEARCH_FILES:
      return "readSemsearchFilesResult";
    case ct.RIPGREP_SEARCH:
      return "ripgrepSearchResult";
    case ct.RIPGREP_RAW_SEARCH:
      return "ripgrepRawSearchResult";
    case ct.FILE_SEARCH:
      return "fileSearchResult";
    case ct.RUN_TERMINAL_COMMAND_V2:
      return "runTerminalCommandV2Result";
    case ct.FETCH_RULES:
      return "fetchRulesResult";
    case ct.READ_FILE:
      return "readFileResult";
    case ct.LIST_DIR:
      return "listDirResult";
    case ct.EDIT_FILE:
      return "editFileResult";
    case ct.SEMANTIC_SEARCH_FULL:
      return "semanticSearchFullResult";
    case ct.DELETE_FILE:
      return "deleteFileResult";
    case ct.REAPPLY:
      return "reapplyResult";
    case ct.WEB_SEARCH:
      return "webSearchResult";
    case ct.WEB_FETCH:
      return "webFetchResult";
    case ct.MCP:
      return "mcpResult";
    case ct.GET_MCP_TOOLS:
      return "getMcpToolsResult";
    case ct.SEARCH_SYMBOLS:
      return "searchSymbolsResult";
    case ct.KNOWLEDGE_BASE:
      return "knowledgeBaseResult";
    case ct.BACKGROUND_COMPOSER_FOLLOWUP:
      return "backgroundComposerFollowupResult";
    case ct.FETCH_PULL_REQUEST:
      return "fetchPullRequestResult";
    case ct.DEEP_SEARCH:
      return "deepSearchResult";
    case ct.CREATE_DIAGRAM:
      return "createDiagramResult";
    case ct.UNSPECIFIED:
    case ct.AWAIT:
      return;
    case ct.FIX_LINTS:
      return "fixLintsResult";
    case ct.READ_LINTS:
      return "readLintsResult";
    case ct.GO_TO_DEFINITION:
      return "gotodefResult";
    case ct.TASK:
    case ct.AWAIT_TASK:
      return;
    case ct.TODO_READ:
      return "todoReadResult";
    case ct.TODO_WRITE:
      return "todoWriteResult";
    case ct.EDIT_FILE_V2:
      return "editFileV2Result";
    case ct.LIST_DIR_V2:
      return "listDirV2Result";
    case ct.READ_FILE_V2:
      return "readFileV2Result";
    case ct.GLOB_FILE_SEARCH:
      return "globFileSearchResult";
    case ct.LIST_MCP_RESOURCES:
      return "listMcpResourcesResult";
    case ct.READ_MCP_RESOURCE:
      return "readMcpResourceResult";
    case ct.CALL_MCP_TOOL:
      return "callMcpToolResult";
    case ct.CREATE_PLAN:
      return "createPlanResult";
    case ct.READ_PROJECT:
      return "readProjectResult";
    case ct.UPDATE_PROJECT:
      return "updateProjectResult";
    case ct.TASK_V2:
      return "taskV2Result";
    case ct.APPLY_AGENT_DIFF:
      return "applyAgentDiffResult";
    case ct.ASK_QUESTION:
      return "askQuestionResult";
    case ct.SWITCH_MODE:
      return "switchModeResult";
    case ct.GENERATE_IMAGE:
      return "generateImageResult";
    case ct.COMPUTER_USE:
      return "computerUseResult";
    case ct.WRITE_SHELL_STDIN:
      return "writeShellStdinResult";
    case ct.RECORD_SCREEN:
      return "recordScreenResult";
    case ct.REPORT_BUGFIX_RESULTS:
      return "reportBugfixResultsResult";
    case ct.AI_ATTRIBUTION:
      return "aiAttributionResult";
    case ct.MCP_AUTH:
      return "mcpAuthResult";
    case ct.CONNECT_SCM:
      return "connectScmResult";
    case ct.REFLECT:
      return;
    case ct.SEND_TO_USER:
      return;
    default:
      {
        const t = e;
        return;
      }
  }
}
function kcC(e) {}
function Ugo(e) {
  const t = e.children[e.children.length - 1];
  t?.type === "text" && (t.text ?? "") === " " || e.children.push({
    type: "text",
    version: 1,
    detail: 0,
    format: 0,
    mode: "normal",
    style: "",
    text: " "
  });
}
function WYv(e) {
  const t = e.children.length,
    n = e.children[t - 1];
  if (!(n?.type === "text" && (n.text ?? "") === " ")) return 0;
  const r = e.children[t - 2];
  return r?.type === "text" && r.detail === 1 && r.mode === "segmented" && (r.text ?? "") === "" ? 2 : r?.type === "mention" ? 1 : 0;
}
function GYv(e, t, n) {
  if (!t) return e ?? rVt({
    mentions: [],
    baseText: n
  });
  try {
    const i = e ? JSON.parse(e) : void 0;
    if (!i?.root?.children || !Array.isArray(i.root.children)) return rVt({
      mentions: [],
      baseText: n
    });
    let r = [...i.root.children].reverse().find(h => h?.type === "paragraph");
    r || (r = {
      type: "paragraph",
      version: 1,
      format: "",
      indent: 0,
      direction: "ltr",
      children: []
    }, i.root.children.push(r)), Array.isArray(r.children) || (r.children = []);
    const s = r,
      o = s.children,
      a = WYv(s),
      c = a > 0,
      l = Math.max(0, o.length - a),
      u = o[l - 1];
    return u?.type === "text" ? u.text = `${u.text ?? ""}${t}` : o.splice(l, 0, {
      type: "text",
      version: 1,
      detail: 0,
      format: 0,
      mode: "normal",
      style: "",
      text: t
    }), c && Ugo(s), JSON.stringify(i);
  } catch {
    return rVt({
      mentions: [],
      baseText: n
    });
  }
}