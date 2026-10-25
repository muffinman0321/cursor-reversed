var DYm,
  NYm,
  LYm,
  OYm,
  FYm,
  BYm,
  UYm,
  jYm,
  $Ym,
  HYm,
  WYm,
  GYm,
  qYm,
  zYm,
  VYm,
  KYm,
  YYm,
  XYm,
  QYm,
  ZYm = L({
    "composerMigrations.js"() {
      "use strict";

      E(), Szt(), og(), rns(), Vg(), Su(), cG(), Ef(), mTt(), Lu(), ta(), BZa(), wr(), DYm = {
        version: 1,
        check: t => t._v === 0,
        migrate: async (t, e) => {
          let n = t,
            i;
          n.latestCheckpoint && (i = await e.composerCheckpointStorageService.storeCheckpoint(t.composerId, n.latestCheckpoint), i || e.composerLogService?.error("Failed to store latest checkpoint in migration"));
          const r = [];
          for (const o of n.conversation) {
            const a = o;
            let l, c;
            a.checkpoint && (l = await e.composerCheckpointStorageService.storeCheckpoint(t.composerId, a.checkpoint), l || e.composerLogService?.error("Failed to store checkpoint in migration")), a.afterCheckpoint && (c = await e.composerCheckpointStorageService.storeCheckpoint(t.composerId, a.afterCheckpoint), c || e.composerLogService?.error("Failed to store afterCheckpoint in migration"));
            const u = {
              ...o,
              checkpointId: l,
              afterCheckpointId: c,
              _v: 1
            };
            "checkpoint" in u && delete u.checkpoint, "afterCheckpoint" in u && delete u.afterCheckpoint, r.push(u);
          }
          const s = {
            ...t,
            latestCheckpointId: i,
            conversation: r,
            _v: 1
          };
          return "latestCheckpoint" in s && delete s.latestCheckpoint, s;
        }
      }, NYm = {
        version: 2,
        check: t => t._v === 1,
        migrate: async (t, e) => {
          let n = t;
          const i = e.composerLogService;
          n.conversation = n.conversation.map(p => Sns(p, i));
          const r = {},
            o = n.capabilities.find(p => p.type === lo.TOOL_FORMER)?.data,
            a = MEk(o?.bubbleDataMap || "{}", i),
            l = {},
            c = {};
          for (const p of n.conversation) {
            const f = p.codeBlocks || [];
            for (let g = 0; g < f.length; g++) {
              const _ = f[g];
              if (_.unregistered === !0) continue;
              const b = `${_.uri.toString()}!${_.version}`;
              c[b] = {
                bubbleId: p.bubbleId,
                codeBlockIdx: g
              };
            }
          }
          if (n.codeBlockData) for (const p in n.codeBlockData) {
            const f = n.codeBlockData[p];
            for (const g of f) {
              const _ = `${g.uri.toString()}!${g.version}`,
                b = c[_];
              if (b !== void 0) {
                const y = `${g.uri.toString()}!${g.version}!${b.codeBlockIdx}`;
                l[y] = {
                  content: g.content,
                  languageId: g.languageId
                };
              }
            }
          }
          for (const p of n.conversation) {
            const f = {
              ...p,
              _v: 2
            };
            if (p.bubbleId in a && (f.toolFormerData = a[p.bubbleId]), f.codeBlocks && f.codeBlocks.length > 0) for (let g = 0; g < f.codeBlocks.length; g++) {
              const _ = f.codeBlocks[g];
              if (!_.unregistered) {
                const b = _,
                  y = `${_.uri.toString()}!${_.version}!${_.codeBlockIdx}`,
                  S = {
                    ...b,
                    _v: 1
                  };
                y in l ? (S.content = l[y].content, l[y].languageId !== void 0 && (S.languageId = l[y].languageId)) : (e.composerLogService?.error("[composerMigrations] Code block not found in codeBlockContentMap", y), S.content = ""), f.codeBlocks[g] = S;
              }
            }
            await e.composerMessageStorageService.storeMessage(n.composerId, f), r[p.bubbleId] = f;
          }
          const u = {};
          if (n.codeBlockData) {
            const p = {};
            for (const f in n.codeBlockData) {
              const g = n.codeBlockData[f];
              p[f] = new Set();
              for (const _ of g) {
                const y = `${_.uri.toString()}!${_.version}`;
                c[y] === void 0 && (p[f].add(_.version), e.composerLogService?.warn(`[composerMigrations] Code block not found in uriVersionToBlockInfo, removing: ${y}`));
              }
            }
            for (const f in n.codeBlockData) {
              const g = n.codeBlockData[f],
                _ = p[f];
              u[f] = [];
              let b = 0;
              const y = new Map();
              for (let S = 0; S < g.length; S++) if (_.has(S)) b++;else {
                const k = S - b;
                y.set(S, k);
              }
              for (const S of g) {
                const k = S.version;
                if (_.has(k)) continue;
                const T = `${S.uri.toString()}!${k}`,
                  I = c[T],
                  A = y.get(k);
                let P;
                (S.originalModelDiffWrtV0 || S.newModelDiffWrtV0) && (P = await e.composerCodeBlockDiffStorageService.storeDiff(n.composerId, {
                  originalModelDiffWrtV0: S.originalModelDiffWrtV0 || [],
                  newModelDiffWrtV0: S.newModelDiffWrtV0 || []
                })), delete S.originalModelDiffWrtV0, delete S.newModelDiffWrtV0, u[f].push({
                  ...S,
                  _v: 1,
                  version: A,
                  bubbleId: I.bubbleId,
                  codeBlockIdx: I.codeBlockIdx,
                  diffId: P
                });
              }
            }
          }
          const d = n.conversation.map(p => _R(p)),
            h = {
              ...n,
              fullConversationHeadersOnly: d,
              conversationMap: r,
              codeBlockData: u,
              _v: 2
            };
          return delete h.conversation, h;
        }
      }, LYm = {
        version: 3,
        check: t => t._v === 2,
        migrate: async (t, e) => {
          const n = t,
            i = {};
          for (const l in n.codeBlockData) {
            const c = n.codeBlockData[l];
            i[l] = [];
            for (const u of c) {
              const {
                  isChained: d,
                  _v: h,
                  ...p
                } = u,
                f = {
                  ...p,
                  _v: 2,
                  chainedInfo: void 0
                };
              if (d) {
                let g;
                for (let _ = u.version - 1; _ >= 0; _--) {
                  const b = c[_];
                  if (b?.diffId !== void 0) {
                    g = b.version;
                    break;
                  }
                }
                g !== void 0 && (f.chainedInfo = {
                  chainedFromVersion: g
                });
              }
              i[l].push(f);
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
      }, OYm = {
        version: 4,
        check: t => t._v === 3,
        migrate: async (t, e) => {
          const n = t;
          let i;
          const r = n.fullConversationHeadersOnly;
          for (let o = r.length - 1; o >= 0; o--) {
            const a = r[o],
              l = n.conversationMap[a.bubbleId];
            if (!l) break;
            if (l.toolFormerData && l.toolFormerData.tool === St.TODO_WRITE && l.toolFormerData.params?.todos) {
              i = l.toolFormerData.params.todos.map(c => new lM(c));
              break;
            }
          }
          return {
            ...n,
            todos: i,
            _v: 4
          };
        }
      }, FYm = {
        version: 5,
        check: t => t._v === 4,
        migrate: async (t, e) => ({
          ...t,
          _v: 5
        })
      }, BYm = {
        version: 6,
        check: t => t._v === 5,
        migrate: async (t, e) => {
          const n = t,
            i = {};
          for (const o in n.codeBlockData) {
            const a = n.codeBlockData[o];
            i[o] = {};
            for (const l of a) {
              const c = xi();
              i[o][l.version] = c;
            }
          }
          const r = {};
          for (const o in n.codeBlockData) {
            const a = n.codeBlockData[o];
            if (a.length !== 0) {
              r[o] = {};
              for (const l of a) {
                const c = i[o][l.version];
                i[o][l.version] = c;
                let u;
                if (l.chainedInfo) {
                  const f = i[l.uri.toString()][l.chainedInfo.chainedFromVersion];
                  f && (u = {
                    chainedFromCodeblockId: f
                  });
                }
                const d = {
                  ...l,
                  _v: 3,
                  codeblockId: c,
                  chainedInfo: u,
                  fromSubagentCodeBlockInfo: void 0,
                  createdAt: l.version,
                  lastAppliedAt: l.isNotApplied ? -1 : l.version
                };
                r[o][c] = d;
                const h = f => {
                    f.codeBlocks = f.codeBlocks?.map(g => g.uri?.toString() === o && g.version === l.version ? {
                      ...g,
                      _v: 2,
                      codeblockId: c,
                      version: void 0
                    } : g), f.toolFormerData?.tool === St.EDIT_FILE && f.toolFormerData.additionalData !== void 0 && (f.toolFormerData.additionalData.codeblockId = c), f._v = 3;
                  },
                  p = l.bubbleId;
                if (n.conversationMap[p]) {
                  const f = n.conversationMap[p];
                  h(f), await e.composerMessageStorageService.storeMessage(n.composerId, f);
                } else await e.composerMessageStorageService.updateMessage(n.composerId, p, h);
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
      }, UYm = {
        version: 7,
        check: t => t._v === 6,
        migrate: async (t, e) => {
          const n = t,
            i = {},
            r = n.originalModelLines;
          if (r) for (const c in r) {
            const d = r[c].join(`
`);
            let h,
              p = 1 / 0;
            const f = n.codeBlockData[c];
            if (f) for (const g in f) {
              const _ = f[g];
              _.createdAt < p && (p = _.createdAt, h = _.bubbleId);
            }
            h && (i[c] = {
              content: d,
              firstEditBubbleId: h,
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
      }, jYm = {
        version: 8,
        check: t => t._v === 7,
        migrate: async (t, e) => {
          const n = t,
            i = n.unifiedMode === "edit" ? "agent" : n.unifiedMode;
          return {
            ...n,
            unifiedMode: i,
            _v: 8
          };
        }
      }, $Ym = {
        version: 9,
        check: t => t._v === 8,
        migrate: async (t, e) => {
          const n = t,
            i = e.modelConfigService.getModelConfig("composer").modelName,
            r = e.modelConfigService.getModelConfig("composer").maxMode;
          return {
            ...n,
            modelConfig: {
              modelName: i,
              maxMode: r
            },
            _v: 9
          };
        }
      }, HYm = {
        version: 10,
        check: t => t._v === 9,
        migrate: async (t, e) => {
          const n = t,
            i = crypto.getRandomValues(new Uint8Array(32));
          return {
            ...n,
            speculativeSummarizationEncryptionKey: i,
            _v: 10
          };
        }
      }, WYm = {
        version: 11,
        check: t => t._v === 10,
        migrate: async (t, e) => {
          const n = t;
          let i;
          try {
            const s = new UD(e.storageService, n.composerId),
              o = await s.getLatestCheckpointPointer();
            if (o) {
              const a = Yp(),
                l = await s.getBlob(a, o);
              l && (i = mg.fromBinary(l), e.composerLogService?.info("[composerMigrations] V11: Loaded conversationState from blob store checkpoint", {
                composerId: n.composerId,
                turns: i.turns?.length ?? 0,
                fileStates: Object.keys(i.fileStatesV2 ?? {}).length
              }));
            }
          } catch (s) {
            e.composerLogService?.warn("[composerMigrations] V11: Failed to load checkpoint from blob store", {
              composerId: n.composerId,
              error: s
            });
          }
          return i || (i = new mg()), {
            ...n,
            conversationState: i,
            _v: 11
          };
        }
      }, GYm = {
        version: 12,
        check: t => t._v === 11,
        migrate: async (t, e) => ({
          ...t,
          _v: 12
        })
      }, qYm = {
        version: 13,
        check: t => t._v === 12,
        migrate: async (t, e) => ({
          ...t,
          _v: 13,
          queueItems: []
        })
      }, zYm = {
        version: 14,
        check: t => t._v === 13,
        migrate: async (t, e) => ({
          ...t,
          _v: 14,
          activeBranch: void 0,
          branches: []
        })
      }, VYm = {
        version: 15,
        check: t => t._v === 14,
        migrate: async (t, e) => {
          const n = [...(t.activeBranch ? [t.activeBranch] : []), ...(t.branches ?? [])].filter(s => typeof s?.branchName == "string" && s.branchName.length > 0).filter((s, o, a) => a.findIndex(l => l.branchName === s.branchName) === o).map(s => ({
            branchName: s.branchName,
            lastInteractionAt: Number.isFinite(s.lastInteractionAt) ? s.lastInteractionAt : 0
          })).sort((s, o) => o.lastInteractionAt - s.lastInteractionAt);
          let i;
          if (n.length === 0) i = [];else {
            const s = t.workspaceIdentifier ? Y9(t.workspaceIdentifier) : void 0;
            if (e.gitContextService && s && Kl(s)) {
              const o = await e.gitContextService.getGitRoot(s.uri.fsPath).catch(() => {});
              o ? i = [{
                repoPath: o,
                branches: n
              }] : i = void 0;
            } else i = void 0;
          }
          const r = {
            ...t,
            _v: 15,
            trackedGitRepos: i
          };
          return delete r.activeBranch, delete r.branches, r;
        }
      }, KYm = {
        version: 16,
        check: t => t._v === 15,
        migrate: async (t, e) => ({
          ...t,
          _v: 16
        })
      }, YYm = {
        version: 17,
        check: t => t._v === 16,
        migrate: async (t, e) => ({
          ...t,
          _v: 17
        })
      }, XYm = {
        version: 18,
        check: t => t._v === 17,
        migrate: async (t, e) => ({
          ...t,
          _v: 18,
          committedCustomMode: mYm({
            activeCustomMode: t.activeCustomMode,
            pendingExitedCustomMode: t.pendingExitedCustomMode
          }),
          pendingExitedCustomMode: null
        })
      }, QYm = [DYm, NYm, LYm, OYm, FYm, BYm, UYm, jYm, $Ym, HYm, WYm, GYm, qYm, zYm, VYm, KYm, YYm, XYm];
    }
  }),
  UZa = L({
    "solidExports.js"() {
      "use strict";

      E(), _i();
    }
  }),
  pTt,
  GT,
  Oqe,
  JYm,
  gns,
  tat = L({
    "composerNotificationService.js"() {
      "use strict";

      E(), qt(), Un(), kt(), Ss(), UZa(), pTt = Qn("composerNotificationService"), GT = (t => (t.MCP = "mcp", t.NetworkAccess = "network_access", t.GitHubAuth = "github_auth", t.ModeNudge = "mode_nudge", t.NoInlineDiffsSuggestion = "no_inline_diffs_suggestion", t.PluginSuggestion = "plugin_suggestion", t))(GT || {}), Oqe = {
        INFO: 300,
        ACTION: 600,
        WARN: 900
      }, JYm = 1e3, gns = class {
        constructor(t) {
          this.analyticsService = t, this._onAcceptNotification = new Ze(), this.onAcceptNotification = this._onAcceptNotification.event, [this.notification_reactive, this.setNotification] = Yt();
        }
        hasHigherOrEqualPriority(t, e) {
          return t === void 0 ? !0 : e === void 0 ? !1 : t >= e;
        }
        showNotification(t) {
          this.pendingNotification !== void 0 && !this.hasHigherOrEqualPriority(t.priority, this.pendingNotification.priority) || (this.pendingNotification = t, this.debounceTimeout !== void 0 && clearTimeout(this.debounceTimeout), this.debounceTimeout = setTimeout(() => {
            this.flushPendingNotification();
          }, JYm));
        }
        flushPendingNotification() {
          this.debounceTimeout = void 0;
          const t = this.pendingNotification;
          if (this.pendingNotification = void 0, t === void 0) return;
          const e = this.notification_reactive();
          e !== void 0 && !this.hasHigherOrEqualPriority(t.priority, e.priority) || this.setNotification(t);
        }
        dismissNotification() {
          const t = this.notification_reactive();
          t && t.type !== "plugin_suggestion" && this.analyticsService.trackEvent("composer_notification.dismissed", {
            type: t.type
          }), this.clearPendingState(), this.setNotification(void 0);
        }
        clearNotification(t) {
          this.clearPendingState(t);
          const e = this.notification_reactive();
          (t === void 0 || e?.type === t) && this.setNotification(void 0);
        }
        clearPendingState(t) {
          (t === void 0 || this.pendingNotification?.type === t) && (this.debounceTimeout !== void 0 && (clearTimeout(this.debounceTimeout), this.debounceTimeout = void 0), this.pendingNotification = void 0);
        }
        getCurrentNotification() {
          return this.notification_reactive();
        }
        acceptNotification() {
          this.notification_reactive() !== void 0 && this._onAcceptNotification.fire();
        }
      }, gns = Ae([F(0, Zr)], gns), Cn(pTt, gns, 1);
    }
  });
function DEk(t) {
  return t.type === "ai-bubble";
}
function vns(t) {
  if (!t || t.type !== qr.HUMAN || t.isSimulatedMsg !== !0) return !1;
  const e = t.simulatedMsgReason;
  if (e === void 0) return !0;
  switch (e) {
    case Ou.UNSPECIFIED:
      return !0;
    case Ou.PLAN_EXECUTION:
      return !1;
    case Ou.COMMIT_REMINDER:
    case Ou.AGENT_STORE_CONFLICT:
    case Ou.BACKGROUND_TASK_COMPLETION:
    case Ou.USER_SENT_TO_SUBAGENT:
    case Ou.USER_INTERRUPTED_SUBAGENT:
    case Ou.USER_QUEUED_TO_SUBAGENT:
    case Ou.INTERACTION_RESPONSE:
      return !0;
    case Ou.DIFF_TAB_COMMIT:
    case Ou.DIFF_TAB_COMMIT_AND_PUSH:
    case Ou.DIFF_TAB_PUSH:
    case Ou.DIFF_TAB_CREATE_PR:
    case Ou.DIFF_TAB_FIX_MERGE_CONFLICTS:
    case Ou.BABYSIT_PR_IN_CLOUD:
    case Ou.APPLY_LOCALLY:
    case Ou.CHECKOUT_BRANCH:
    case Ou.DIFF_TAB_UPDATE_BRANCH:
    case Ou.DIFF_TAB_CREATE_BRANCH:
    case Ou.CI_PANEL_INVESTIGATE_FAILURE:
    case Ou.PR_TAB_BUGBOT_FIX:
    case Ou.RUN_BUGBOT_REVIEW:
    case Ou.RUN_SECURITY_REVIEW:
    case Ou.MULTITASK:
    case Ou.MULTITASK_SPLIT_PRS:
    case Ou.BUILD_IN_PARALLEL:
    case Ou.MARKDOWN_PROMPT_BUTTON:
    case Ou.USER_QUICK_ACTION:
      return !1;
    case Ou.FSD_APPLY_FINDING:
    case Ou.FSD_UNDO_FINDING:
    case Ou.FSD_START:
    case Ou.FSD_PR_INTERRUPT:
      return !1;
    case Ou.SUBSCRIPTION:
    case Ou.GOAL_CONTINUATION:
      return !1;
    case Ou.PROJECT_KICKOFF:
      return !1;
    default:
      return e;
  }
}
function eXm(t, e, n) {
  const i = [];
  let r = 0,
    s = !1;
  const o = t.length;
  for (let a = 0; a < o; a++) {
    const l = t[a],
      c = e(l);
    if (c === qr.HUMAN) {
      const u = n?.(l) ?? !1;
      s && !u && (r++, s = !1);
    } else c === qr.AI && (s = !0);
    i.push(r);
  }
  return i;
}
function NEk(t, e, n) {
  const i = [];
  let r = 0;
  const s = eXm(t, e, n),
    o = t.length;
  for (let a = 0; a < o; a++) {
    const l = t[a],
      c = e(l),
      u = s[a] ?? 0,
      d = a === o - 1 || s[a + 1] !== u;
    c === qr.HUMAN ? (i.push({
      type: "human",
      message: l,
      flatIndex: r,
      pairIndex: u,
      originalIndex: a,
      isLastInTurn: d
    }), r++) : c === qr.AI && (i.push({
      type: "ai-bubble",
      message: l,
      flatIndex: r,
      pairIndex: u,
      originalIndex: a,
      isLastInTurn: d
    }), r++);
  }
  return i;
}
var vTi = L({
  "messageGrouping.js"() {
    "use strict";

    E(), ju(), Su();
  }
});
function jZa(t) {
  return iXm.test(t.replace(/[\\/]+/g, "/"));
}
var $Za,
  tXm,
  nXm,
  iXm,
  HZa = L({
    "visualizationPaths.js"() {
      "use strict";

      E(), _a(), Da(), $Za = "[a-z0-9](?:[a-z0-9-]{0,62}[a-z0-9])?\\.html", tXm = NI(`${dve}/${R1r}`), nXm = `\\/(?:${NI(hti)}|${NI(pti)})\\/[^/]+\\/${NI(mti)}`, iXm = new RegExp(`(?:^(?:file:)?${tXm}|${nXm})\\/visualizations\\/${$Za}$`, "i");
    }
  });
function LEk(t) {
  if (!t?.params || typeof t.params != "object") return;
  const e = t.params;
  return e.relativeWorkspacePath ?? e.targetFile;
}
function OEk(t) {
  return t.replace(/[\\/]+/g, "/");
}
function rXm(t) {
  if (!t) return;
  const e = OEk(t);
  if (M0e(e)) return "canvas";
  if (jZa(e)) return "visualization";
}
function nat(t) {
  return rXm(t) !== void 0;
}
function sXm(t) {
  if (t && !(t.tool !== St.EDIT_FILE && t.tool !== St.EDIT_FILE_V2 && t.tool !== St.DELETE_FILE)) return rXm(LEk(t));
}
function FEk(t) {
  return sXm(t) !== void 0;
}
var Fqe = L({
    "internalAgentToolsFileUtils.js"() {
      "use strict";

      E(), Lu(), HZa(), ID();
    }
  }),
  oXm = {};
fa(oXm, {
  getUserPlansDir: () => fbe,
  isPlanFile: () => hX,
  parsePlanUriString: () => Gae
});
function Gae(t) {
  const e = /^[a-zA-Z]:[/\\]/.test(t),
    n = /^[a-zA-Z][a-zA-Z0-9+.-]*:\/\//.test(t);
  return e && !n || t.startsWith("/") && !n ? st.file(t) : st.parse(t);
}
function fbe(t) {
  return js(t, ".cursor", "plans");
}
function hX(t, e) {
  if (t.scheme === Mt.cursorPlan) return !0;
  const n = t.path.toLowerCase();
  return n.endsWith(".plan.md") ? !!(n.includes("/.cursor/plans/") || e && Iu.isEqualOrParent(t, e)) : !1;
}
var BB = L({
  "planFileUtils.js"() {
    "use strict";

    E(), Sn(), Yi(), Rr();
  }
});
function BEk(t) {
  const e = new Date(t || 0),
    n = new Date(),
    i = new Date(n);
  i.setDate(i.getDate() - 1);
  const r = new Date(n.getTime() - 10080 * 60 * 1e3);
  return e.toDateString() === n.toDateString() ? "Today" : e.toDateString() === i.toDateString() ? "Yesterday" : e > r ? "This week" : "Older";
}
function UEk(t, e, n, i) {
  const r = l => {
      if (i?.has(l.composerId)) return !0;
      const c = e.getHandleIfLoaded(l.composerId),
        u = c ? e.getPendingUserDecisionGroup(c) : [];
      return l?.hasBlockingPendingActions || u.some(h => h.clientSideTool === St.RUN_TERMINAL_COMMAND_V2) ? !0 : c ? e.getIsBlockingUserDecision(c) : !1;
    },
    s = l => l ? !!e.getComposerDataIfLoaded(l)?.applied : !1,
    a = e.getComposerDataIfLoaded(t.composerId)?.subComposerIds ?? [];
  if (s(t.composerId)) return !1;
  for (const l of a) if (s(l)) return !1;
  if (t.hasBlockingPendingActions || r(t)) return !0;
  if (a.length >= 1) for (const l of a) {
    const c = ws(() => e.allComposersData.allComposers.find(u => u.composerId === l));
    if (c && r(c)) return !0;
  }
  return !1;
}
function jEk(t) {
  const e = new Set(),
    n = new Set(t.loadedComposers.ids);
  return ws(() => {
    for (const i of t.allComposersData.allComposers) {
      const r = i.composerId;
      if (n.has(r)) {
        const s = t.getHandleIfLoaded(r);
        s && t.getIsBlockingUserDecision(s) && e.add(r);
      } else i.hasBlockingPendingActions && e.add(r);
    }
  }), e;
}
function aXm(t, e) {
  try {
    const n = e.getComposerDataIfLoaded(t.composerId);
    return !n || n.status === "aborted" ? !1 : n.status === "generating" ? !0 : Object.values(n.codeBlockData ?? {}).some(r => Object.values(r).some(s => s.status === "applying" && !s.isNotApplied));
  } catch {
    return !1;
  }
}
function lXm(t) {
  return `bubble-${t.composerId}-${t.bubbleId}`;
}
function sxn(t) {
  const e = al().document.getElementById(lXm(t));
  e && e.focus();
}
async function iat(t, e = "global") {
  const n = t.diffDecorationVisibilityService.getNoInlineDiffsSetting(),
    i = t.storageService.getBoolean(yns, -1, !1);
  if (!n && !i) {
    if (e === "composer") {
      const r = t.composerDataService.selectedComposerId;
      if (!r) return;
      t.storageService.store(yns, !0, -1, 0), t.composerNotificationService.showNotification({
        type: GT.NoInlineDiffsSuggestion,
        composerId: r,
        priority: Oqe.ACTION
      });
      return;
    }
    t.storageService.store(yns, !0, -1, 0), t.notificationService.prompt(ii.Info, "Disable Inline Diffs: Enable auto-keep to have changes be updated automatically. You can also do this later in Cursor Settings.", [{
      label: "Enable auto-keep",
      run: () => {
        t.diffDecorationVisibilityService.setNoInlineDiffsSetting(!0);
      }
    }]);
  }
}
function WZa(t) {
  const e = t.activeGroup;
  if (!e) return null;
  const n = t.findGroup({
      direction: 2
    }, e),
    i = t.findGroup({
      direction: 3
    }, e),
    r = t.findGroup({
      direction: 1
    }, e),
    o = hSt([n, i, r]);
  if (o) return o;
  const a = hSt(t.mainPart.getGroups(1).filter(l => l.id !== e.id));
  return a || null;
}
function cXm() {
  let t = "abcdefghijklmnopqrstuvwxyz",
    e = "";
  for (let n = 0; n < 10; n++) e += t.charAt(Math.floor(Math.random() * t.length));
  return e;
}
function uXm(t) {
  return [...t].sort((e, n) => {
    const i = e.lastUpdatedAt ?? e.createdAt;
    return (n.lastUpdatedAt ?? n.createdAt) - i;
  });
}
function $Ek(t) {
  if (t.unifiedMode === void 0) {
    const e = t;
    t.unifiedMode = e.isAgentic ? "agent" : e.forceMode ?? "edit";
  }
  return t.unifiedMode === "background" && (t.unifiedMode = "agent"), t.forceMode === void 0 && (t.forceMode = t.unifiedMode === "chat" ? "chat" : "edit"), t;
}
function _ns(t, e = !1) {
  const n = Math.floor((Date.now() - t) / 1e3);
  return n < 60 ? "Now" : n < 3600 ? `${Math.floor(n / 60)}m${e ? " ago" : ""}` : n < 86400 ? `${Math.floor(n / 3600)}h${e ? " ago" : ""}` : n < 604800 ? `${Math.floor(n / 86400)}d${e ? " ago" : ""}` : n < 2592e3 ? `${Math.floor(n / 604800)}w${e ? " ago" : ""}` : n < 31536e3 ? `${Math.floor(n / 2592e3)}mo${e ? " ago" : ""}` : `${Math.floor(n / 31536e3)}y${e ? " ago" : ""}`;
}
function bns(t) {
  if (t.startedAtMs !== void 0) return t.startedAtMs;
  if (t.createdAt) {
    const n = new Date(t.createdAt).getTime();
    if (Number.isFinite(n)) return n;
  }
  const e = t.timingInfo;
  if (e) return e.clientSettleTime ?? e.clientEndTime ?? e.serverEndTime ?? void 0;
}
function _Ti(t) {
  switch (t) {
    case St.READ_SEMSEARCH_FILES:
      return "readSemsearchFilesParams";
    case St.RIPGREP_SEARCH:
      return "ripgrepSearchParams";
    case St.RIPGREP_RAW_SEARCH:
      return "ripgrepRawSearchParams";
    case St.FILE_SEARCH:
      return "fileSearchParams";
    case St.RUN_TERMINAL_COMMAND_V2:
      return "runTerminalCommandV2Params";
    case St.FETCH_RULES:
      return "fetchRulesParams";
    case St.READ_FILE:
      return "readFileParams";
    case St.LIST_DIR:
      return "listDirParams";
    case St.EDIT_FILE:
      return "editFileParams";
    case St.SEMANTIC_SEARCH_FULL:
      return "semanticSearchFullParams";
    case St.DELETE_FILE:
      return "deleteFileParams";
    case St.REAPPLY:
      return "reapplyParams";
    case St.WEB_SEARCH:
      return "webSearchParams";
    case St.WEB_FETCH:
      return "webFetchParams";
    case St.MCP:
      return "mcpParams";
    case St.GET_MCP_TOOLS:
      return "getMcpToolsParams";
    case St.SEARCH_SYMBOLS:
      return "searchSymbolsParams";
    case St.KNOWLEDGE_BASE:
      return "knowledgeBaseParams";
    case St.BACKGROUND_COMPOSER_FOLLOWUP:
      return "backgroundComposerFollowupParams";
    case St.FETCH_PULL_REQUEST:
      return "fetchPullRequestParams";
    case St.DEEP_SEARCH:
      return "deepSearchParams";
    case St.CREATE_DIAGRAM:
      return "createDiagramParams";
    case St.UNSPECIFIED:
    case St.AWAIT:
      return;
    case St.FIX_LINTS:
      return "fixLintsParams";
    case St.READ_LINTS:
      return "readLintsParams";
    case St.GO_TO_DEFINITION:
      return "gotodefParams";
    case St.TASK:
    case St.AWAIT_TASK:
      return;
    case St.TODO_READ:
      return "todoReadParams";
    case St.TODO_WRITE:
      return "todoWriteParams";
    case St.EDIT_FILE_V2:
      return "editFileV2Params";
    case St.LIST_DIR_V2:
      return "listDirV2Params";
    case St.READ_FILE_V2:
      return "readFileV2Params";
    case St.GLOB_FILE_SEARCH:
      return "globFileSearchParams";
    case St.LIST_MCP_RESOURCES:
      return "listMcpResourcesParams";
    case St.READ_MCP_RESOURCE:
      return "readMcpResourceParams";
    case St.CALL_MCP_TOOL:
      return "callMcpToolParams";
    case St.CREATE_PLAN:
      return "createPlanParams";
    case St.READ_PROJECT:
      return "readProjectParams";
    case St.UPDATE_PROJECT:
      return "updateProjectParams";
    case St.TASK_V2:
      return "taskV2Params";
    case St.APPLY_AGENT_DIFF:
      return "applyAgentDiffParams";
    case St.ASK_QUESTION:
      return "askQuestionParams";
    case St.SWITCH_MODE:
      return "switchModeParams";
    case St.COMPUTER_USE:
      return "computerUseParams";
    case St.GENERATE_IMAGE:
      return;
    case St.WRITE_SHELL_STDIN:
      return "writeShellStdinParams";
    case St.RECORD_SCREEN:
      return "recordScreenParams";
    case St.REPORT_BUGFIX_RESULTS:
      return "reportBugfixResultsParams";
    case St.AI_ATTRIBUTION:
      return;
    case St.MCP_AUTH:
      return "mcpAuthParams";
    case St.CONNECT_SCM:
      return "connectScmParams";
    case St.REFLECT:
      return;
    case St.SEND_TO_USER:
      return;
    default:
      {
        const e = t;
        return;
      }
  }
}
function bTi(t) {
  switch (t) {
    case St.READ_SEMSEARCH_FILES:
      return "readSemsearchFilesResult";
    case St.RIPGREP_SEARCH:
      return "ripgrepSearchResult";
    case St.RIPGREP_RAW_SEARCH:
      return "ripgrepRawSearchResult";
    case St.FILE_SEARCH:
      return "fileSearchResult";
    case St.RUN_TERMINAL_COMMAND_V2:
      return "runTerminalCommandV2Result";
    case St.FETCH_RULES:
      return "fetchRulesResult";
    case St.READ_FILE:
      return "readFileResult";
    case St.LIST_DIR:
      return "listDirResult";
    case St.EDIT_FILE:
      return "editFileResult";
    case St.SEMANTIC_SEARCH_FULL:
      return "semanticSearchFullResult";
    case St.DELETE_FILE:
      return "deleteFileResult";
    case St.REAPPLY:
      return "reapplyResult";
    case St.WEB_SEARCH:
      return "webSearchResult";
    case St.WEB_FETCH:
      return "webFetchResult";
    case St.MCP:
      return "mcpResult";
    case St.GET_MCP_TOOLS:
      return "getMcpToolsResult";
    case St.SEARCH_SYMBOLS:
      return "searchSymbolsResult";
    case St.KNOWLEDGE_BASE:
      return "knowledgeBaseResult";
    case St.BACKGROUND_COMPOSER_FOLLOWUP:
      return "backgroundComposerFollowupResult";
    case St.FETCH_PULL_REQUEST:
      return "fetchPullRequestResult";
    case St.DEEP_SEARCH:
      return "deepSearchResult";
    case St.CREATE_DIAGRAM:
      return "createDiagramResult";
    case St.UNSPECIFIED:
    case St.AWAIT:
      return;
    case St.FIX_LINTS:
      return "fixLintsResult";
    case St.READ_LINTS:
      return "readLintsResult";
    case St.GO_TO_DEFINITION:
      return "gotodefResult";
    case St.TASK:
    case St.AWAIT_TASK:
      return;
    case St.TODO_READ:
      return "todoReadResult";
    case St.TODO_WRITE:
      return "todoWriteResult";
    case St.EDIT_FILE_V2:
      return "editFileV2Result";
    case St.LIST_DIR_V2:
      return "listDirV2Result";
    case St.READ_FILE_V2:
      return "readFileV2Result";
    case St.GLOB_FILE_SEARCH:
      return "globFileSearchResult";
    case St.LIST_MCP_RESOURCES:
      return "listMcpResourcesResult";
    case St.READ_MCP_RESOURCE:
      return "readMcpResourceResult";
    case St.CALL_MCP_TOOL:
      return "callMcpToolResult";
    case St.CREATE_PLAN:
      return "createPlanResult";
    case St.READ_PROJECT:
      return "readProjectResult";
    case St.UPDATE_PROJECT:
      return "updateProjectResult";
    case St.TASK_V2:
      return "taskV2Result";
    case St.APPLY_AGENT_DIFF:
      return "applyAgentDiffResult";
    case St.ASK_QUESTION:
      return "askQuestionResult";
    case St.SWITCH_MODE:
      return "switchModeResult";
    case St.GENERATE_IMAGE:
      return "generateImageResult";
    case St.COMPUTER_USE:
      return "computerUseResult";
    case St.WRITE_SHELL_STDIN:
      return "writeShellStdinResult";
    case St.RECORD_SCREEN:
      return "recordScreenResult";
    case St.REPORT_BUGFIX_RESULTS:
      return "reportBugfixResultsResult";
    case St.AI_ATTRIBUTION:
      return "aiAttributionResult";
    case St.MCP_AUTH:
      return "mcpAuthResult";
    case St.CONNECT_SCM:
      return "connectScmResult";
    case St.REFLECT:
      return;
    case St.SEND_TO_USER:
      return;
    default:
      {
        const e = t;
        return;
      }
  }
}
function RKA(t) {}
function GZa(t) {
  const e = t.children[t.children.length - 1];
  e?.type === "text" && (e.text ?? "") === " " || t.children.push({
    type: "text",
    version: 1,
    detail: 0,
    format: 0,
    mode: "normal",
    style: "",
    text: " "
  });
}
function HEk(t) {
  const e = t.children.length,
    n = t.children[e - 1];
  if (!(n?.type === "text" && (n.text ?? "") === " ")) return 0;
  const r = t.children[e - 2];
  return r?.type === "text" && r.detail === 1 && r.mode === "segmented" && (r.text ?? "") === "" ? 2 : r?.type === "mention" ? 1 : 0;
}
function WEk(t, e, n) {
  if (!e) return t ?? oxn({
    mentions: [],
    baseText: n
  });
  try {
    const i = t ? JSON.parse(t) : void 0;
    if (!i?.root?.children || !Array.isArray(i.root.children)) return oxn({
      mentions: [],
      baseText: n
    });
    let r = [...i.root.children].reverse().find(d => d?.type === "paragraph");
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
      a = HEk(s),
      l = a > 0,
      c = Math.max(0, o.length - a),
      u = o[c - 1];
    return u?.type === "text" ? u.text = `${u.text ?? ""}${e}` : o.splice(c, 0, {
      type: "text",
      version: 1,
      detail: 0,
      format: 0,
      mode: "normal",
      style: "",
      text: e
    }), l && GZa(s), JSON.stringify(i);
  } catch {
    return oxn({
      mentions: [],
      baseText: n
    });
  }
}