function V2f(t, e, n = t.usePrivateWorker) {
  const i = dU(t.repoUrls ?? (t.repoUrl ? [t.repoUrl] : [])),
    r = i[0],
    s = t.transportRepoUrls?.length ? t.transportRepoUrls : UKt(i),
    o = s[0],
    a = t.workspaceBinding;
  if (a !== void 0 && !r) {
    const u = t.cloudTargetKey ?? $ss(a.id);
    return {
      type: "new",
      environment: {
        id: u,
        name: t.environmentName?.trim() || a.displayName,
        cloudTargetKey: u,
        usePrivateWorker: n ?? !0,
        ...z2f(t),
        workspaceBinding: {
          id: a.id,
          displayName: a.displayName
        },
        ...(t.privateWorkspaceIdentifier !== void 0 ? {
          privateWorkspaceIdentifier: t.privateWorkspaceIdentifier
        } : {})
      }
    };
  }
  const l = t.cloudTargetKey ?? (r ? i.length > 1 ? vVt(i) : MCe(r) : void 0),
    c = t.poolName?.trim();
  if (r && l) {
    const u = t.environmentName?.trim() || "",
      d = t.environmentPublicId?.trim() || "";
    return {
      type: "new",
      environment: {
        id: o ?? EO(r),
        name: u,
        cloudTargetKey: l,
        repoUrls: s.length > 0 ? s : void 0,
        usePrivateWorker: n,
        ...(d ? {
          logicalEnvironmentId: d
        } : {}),
        ...(u ? {
          logicalEnvironmentName: u
        } : {}),
        ...(t.environmentRepoConfig !== void 0 ? {
          logicalEnvironmentRepoConfig: t.environmentRepoConfig
        } : {}),
        ...(n === !0 && c ? {
          selectedPoolName: c
        } : {}),
        ...(n === !0 ? z2f(t) : {})
      }
    };
  }
  if (!r && n === !0 && c) {
    const u = Arl(c);
    return {
      type: "new",
      environment: {
        id: u,
        name: c,
        cloudTargetKey: u,
        usePrivateWorker: !0,
        selectedPoolName: c
      }
    };
  }
  return n !== !0 && t.cloudTargetKey?.trim() === eze ? {
    type: "new",
    environment: {
      id: eze,
      name: Wss,
      cloudTargetKey: eze,
      noRepoCloud: !0
    }
  } : {
    type: "existing",
    environment: e
  };
}
function K2f(t) {
  const {
    childTargetEnvironment: e,
    parentTargetEnvironment: n
  } = t;
  return e.type === "existing" && n?.type === "new" && n.environment.usePrivateWorker === !0 ? n : e;
}
function dds(t) {
  return t && cg(t) || void 0;
}
function Y2f(t) {
  if (!(t.filesChanged === void 0 && t.linesAdded === void 0 && t.linesRemoved === void 0)) return {
    totalFiles: t.filesChanged ?? 0,
    totalAdded: t.linesAdded ?? 0,
    totalRemoved: t.linesRemoved ?? 0
  };
}
function X2f(t) {
  if (t.isKilled) return "done";
  switch (t.status) {
    case Io.RUNNING:
    case Io.CREATING:
      return "in_progress";
    case Io.FINISHED:
    case Io.EXPIRED:
      return "done";
    case Io.ERROR:
      return "error";
    case Io.UNSPECIFIED:
    case void 0:
      return "done";
    default:
      {
        const e = t.status;
        return "done";
      }
  }
}
function DA(t) {
  return t === Io.RUNNING || t === Io.CREATING;
}
function Mn0(t, e) {
  return t === Io.CREATING ? !1 : DA(t) ? e : !0;
}
function Dn0(t) {
  switch (t) {
    case Io.FINISHED:
      return "success";
    case Io.ERROR:
      return "error";
    case Io.EXPIRED:
      return "aborted";
    default:
      return;
  }
}
function hds(t) {
  switch (t) {
    case Oh.RUNNING:
    case Oh.WAITING_FOR_BACKGROUND_WORK:
      return Io.RUNNING;
    case Oh.NOT_YET_STARTED:
      return Io.CREATING;
    case Oh.IDLE:
      return Io.FINISHED;
    case Oh.ERROR:
      return Io.ERROR;
    case Oh.ARCHIVED:
      return Io.FINISHED;
    case Oh.EXPIRED:
      return Io.EXPIRED;
    case Oh.UNSPECIFIED:
      return Io.UNSPECIFIED;
    default:
      {
        const e = t;
        return Io.UNSPECIFIED;
      }
  }
}
function HEt(t) {
  return t === Oh.RUNNING || t === Oh.WAITING_FOR_BACKGROUND_WORK;
}
function Nn0(t) {
  return t === Oh.RUNNING;
}
function HKt(t) {
  return DA(t.legacyStatus) ? t.workflowStatus !== Oh.WAITING_FOR_BACKGROUND_WORK : !1;
}
function lvl(t) {
  return DA(t.legacyStatus) ? HKt(t) || t.hasPendingQueueItems : !1;
}
function Ln0(t) {
  return cg(t);
}
function Q2f(t, e) {
  const n = e.fixupModelConfigForCurrentFlag(t),
    i = n.selectedModels?.[0] !== void 0,
    r = !!n.modelName && n.modelName !== "default";
  return i || r ? n : {
    ...n,
    modelName: "default",
    selectedModels: [{
      modelId: "default",
      parameters: []
    }]
  };
}
function On0(t, e, n, i, r, s, o = {}) {
  const {
      unifiedMode: a,
      usePrivateWorker: l,
      initialSubmitMetadata: c,
      isProject: u,
      projectName: d,
      projectAppearance: h,
      firstProjectOnboarding: p
    } = o,
    f = wF(i, t, a);
  u === !0 && (f.isProject = !0, f.name = d?.trim() || "New Project", f.projectAppearance = h, f.projectConversationModel = "sendMessage"), p === !0 && (f.firstProjectOnboarding = !0), f.createdFromBackgroundAgent = {
    bcId: t,
    shouldStreamMessages: !0,
    kickoffMessageId: r
  };
  const g = {
      ...Q_(),
      type: qr.HUMAN,
      text: e,
      richText: n,
      context: SS(s),
      bubbleId: r,
      ...ile(c?.simulatedMsgReason, c?.simulatedMessageMetadata)
    },
    _ = xi(),
    b = {
      ...Q_(),
      type: qr.AI,
      text: "",
      bubbleId: _
    };
  f.conversationMap = {
    [g.bubbleId]: g,
    [b.bubbleId]: b
  }, f.fullConversationHeadersOnly = [_R(g), _R(b)], f.status = "generating", f.generatingBubbleIds = [_], f.cloudAgentStartPhase = "preparing-request";
  const y = yzt(o);
  return f.activeCustomMode = y.activeCustomMode, f.pendingExitedCustomMode = y.pendingExitedCustomMode, f.committedCustomMode = y.committedCustomMode, l !== void 0 && (f.usePrivateWorker = l), f;
}
function n2n(t, e, n = {}) {
  const i = n.modeOverride ?? ZCe(e),
    r = new Qk({
      ...t,
      mode: i
    });
  return {
    conversationAction: new FI({
      action: {
        case: "userMessageAction",
        value: new h6e({
          userMessage: r,
          sendToInteractionListener: !0
        })
      }
    }),
    startingMessageType: SVa.USER_MESSAGE
  };
}
function Z2f(t) {
  const e = t.text || t.richText,
    n = vWk(t.conversationAction),
    i = t.conversationAction?.action,
    r = i?.case === "userMessageAction" ? i.value.userMessage : void 0,
    s = r?.sentByVoiceCall === !0,
    o = r?.replyTo || void 0;
  return {
    id: t.followupId,
    query: e,
    richText: t.richText,
    ...(n ?? {}),
    ...(s && {
      sentByVoiceCall: s
    }),
    ...(o !== void 0 && {
      replyTo: o
    })
  };
}
function J2f(t) {
  for (const e of t.data.capabilities) e instanceof lie && e.setProvidedHandle(t);
}
function cvl(t, e, n) {
  const i = n1(t),
    r = n1(e),
    s = n1(n?.snapshotSourceBranch);
  return i && i !== r ? {
    autoBranch: !1,
    ref: i,
    baseBranch: s && s !== i ? s : r ?? i
  } : {
    autoBranch: !0,
    ref: i ?? r,
    baseBranch: r
  };
}
function uvl(t) {
  return ["Migration context: Cursor could not transfer the local Git state.", ...(t.branchName ? [`Recorded branch: ${JSON.stringify(t.branchName)}.`] : []), ...(t.commitSha ? [`Recorded commit: ${t.commitSha}.`] : []), "Start from the repository default, inspect the remote branch and history if relevant, reconcile them as needed, and continue the transferred conversation."].join(`
`);
}
function Fn0(t, e) {
  return t.length > 0 ? t : e ? [e] : [];
}
function Bn0(t) {
  const e = t.agentBranchName ? t.repoPrs.filter(r => n1(r.branchName) === t.agentBranchName) : [],
    n = e.length > 0 ? e : t.repoPrs,
    i = n.find(r => r.prStatus === nie.PR_STATUS_OPEN || r.prStatus === nie.PR_STATUS_DRAFT) ?? n.find(r => r.prStatus === nie.PR_STATUS_MERGED) ?? n[n.length - 1];
  if (i !== void 0) {
    const r = i.prUrl?.trim();
    return {
      branchName: n1(i.branchName),
      defaultBranch: n1(i.baseBranch),
      prMerged: i.prStatus === nie.PR_STATUS_MERGED,
      source: "pr-row",
      ...(r ? {
        sourcePrUrl: r
      } : {})
    };
  }
  return t.isSingleRepo ? {
    branchName: t.agentBranchName,
    defaultBranch: n1(t.legacyComposerFallback.baseBranch),
    prMerged: t.legacyComposerFallback.isPrMerged === !0 || t.legacyComposerFallback.prStatus === nie.PR_STATUS_MERGED,
    source: "legacy-composer"
  } : {
    prMerged: !1,
    source: "none"
  };
}
var ePf,
  Qpe = L({
    "cloudAgentRepositoryModel.js"() {
      "use strict";

      E(), _a(), Szt(), ju(), Su(), Hu(), Sn(), ta(), S_(), mn0(), wr(), wgl(), FB(), Vg(), ATt(), ZPe(), v4e(), BT(), FO(), fV(), $Et(), iKt(), nS(), ePf = "cloud_agent_migration_resume_kickoff";
    }
  }),
  gle,
  Zpe = L({
    "composerContextServiceTypes.js"() {
      "use strict";

      E(), kt(), gle = Qn("composerContextService");
    }
  });
function i2n(t, e, ...n) {
  tPf && t.debug(e, ...n);
}
var tPf,
  pds,
  Oze,
  plt,
  dvl = L({
    "composerCodeBlockPartialInlineDiffFatesStorageService.js"() {
      "use strict";

      E(), Ve(), ta(), Un(), kt(), er(), g_(), cI(), tPf = !1, pds = Qn("composerCodeBlockPartialInlineDiffFatesStorageService"), Oze = "codeBlockPartialInlineDiffFates", plt = class extends at {
        constructor(t, e) {
          super(), this._storageService = t, this._composerLogService = e;
        }
        async storePartialInlineDiffFates(t, e) {
          if (!t) throw new Error("[composer] composerId is undefined");
          const n = xi(),
            i = {
              fates: e
            };
          return i2n(this._composerLogService, "[composer] storing partial inline diff fates", `${Oze}:${t.slice(0, 4)}:${n.slice(0, 4)}`), await this._storageService.cursorDiskKVSet(`${Oze}:${t}:${n}`, JSON.stringify(i)), n;
        }
        async updatePartialInlineDiffFates(t, e, n) {
          if (!e || !t) throw new Error("[composer] fatesId or composerId is undefined" + JSON.stringify({
            fatesId: e,
            composerId: t
          }));
          i2n(this._composerLogService, "[composer] updating partial inline diff fates", `${Oze}:${t.slice(0, 4)}:${e.slice(0, 4)}`);
          const i = await this.retrievePartialInlineDiffFates(t, e);
          i ? (n(i), await this._storageService.cursorDiskKVSet(`${Oze}:${t}:${e}`, JSON.stringify(i))) : this._composerLogService.error("[composer] No partial inline diff fates found for id", e);
        }
        async retrievePartialInlineDiffFates(t, e) {
          if (!e || !t) throw new Error("[composer] fatesId or composerId is undefined" + JSON.stringify({
            fatesId: e,
            composerId: t
          }));
          i2n(this._composerLogService, "[composer] retrieving partial inline diff fates", `${Oze}:${t.slice(0, 4)}:${e.slice(0, 4)}`);
          const n = await this._storageService.cursorDiskKVGet(`${Oze}:${t}:${e}`);
          if (!n) return;
          const i = JSON.parse(n);
          return i2n(this._composerLogService, "[composer] retrieved partial inline diff fates", {
            data: i
          }), i;
        }
        async deletePartialInlineDiffFates(t, e) {
          if (!e || !t) throw new Error("[composer] fatesId or composerId is undefined" + JSON.stringify({
            fatesId: e,
            composerId: t
          }));
          i2n(this._composerLogService, "[composer] deleting partial inline diff fates", `${Oze}:${t.slice(0, 4)}:${e.slice(0, 4)}`), await this._storageService.cursorDiskKVSet(`${Oze}:${t}:${e}`, void 0);
        }
        async clearComposerPartialInlineDiffFates(t) {
          if (!t) throw new Error("[composer] composerId is undefined");
          return i2n(this._composerLogService, "[composer] clearing all partial inline diff fates for composer", t), this._storageService.cursorDiskKVClearPrefix(`${Oze}:${t}:`).catch(e => {
            this._composerLogService.error(`[composer] Error clearing partial inline diff fates for composer ${t}:`, e);
          });
        }
      }, Ae([la("ComposerCodeBlockPartialInlineDiffFatesStorageService.storePartialInlineDiffFates")], plt.prototype, "storePartialInlineDiffFates", null), Ae([la("ComposerCodeBlockPartialInlineDiffFatesStorageService.updatePartialInlineDiffFates")], plt.prototype, "updatePartialInlineDiffFates", null), Ae([la("ComposerCodeBlockPartialInlineDiffFatesStorageService.retrievePartialInlineDiffFates")], plt.prototype, "retrievePartialInlineDiffFates", null), Ae([la("ComposerCodeBlockPartialInlineDiffFatesStorageService.deletePartialInlineDiffFates")], plt.prototype, "deletePartialInlineDiffFates", null), Ae([la("ComposerCodeBlockPartialInlineDiffFatesStorageService.clearComposerPartialInlineDiffFates")], plt.prototype, "clearComposerPartialInlineDiffFates", null), plt = Ae([F(0, yi), F(1, ES)], plt), Cn(pds, plt, 1);
    }
  }),
  nMe,
  WEt = L({
    "notebookEditorModelResolverService.js"() {
      "use strict";

      E(), kt(), nMe = Qn("INotebookModelResolverService");
    }
  });
function mlt(t, e, n) {
  if (!e?.gitWorktree) return t;
  const i = n.getWorkspace();
  if (i.folders.length === 0) return t;
  const r = i.folders[0].uri,
    s = t.scheme === Mt.file && r.scheme === Mt.file,
    o = t.scheme === Mt.vscodeRemote && r.scheme === Mt.vscodeRemote;
  return !s && !o || t.authority !== r.authority || !t.path.startsWith(r.path) ? t : t.with({
    path: t.path.replace(r.path, e.gitWorktree.worktreePath)
  });
}
function r2n(t, e, n) {
  const i = e.resolveRelativePath(t);
  return mlt(i, n, e);
}
var JCe = L({
  "composerUriUtils.js"() {
    "use strict";

    E(), Yi();
  }
});
function Un0(t, e) {
  return e?.skipSaveParticipants !== void 0 ? e : M0e(t.fsPath) ? {
    ...e,
    skipSaveParticipants: !0
  } : e;
}
var nPf,
  hvl,
  xG,
  Cie,
  Tie = L({
    "composerFileService.js"() {
      "use strict";

      E(), za(), Ve(), Yi(), Sn(), fs(), Un(), kt(), g_(), $o(), y_(), WEt(), iS(), wr(), JCe(), er(), bs(), ID(), Xgl(), cI(), nPf = 500, hvl = 100, xG = Qn("composerFileService"), Cie = class extends at {
        constructor(t, e, n, i, r, s, o, a, l) {
          super(), this._fileService = t, this._editorService = e, this._textFileService = n, this._notebookModelResolverService = i, this._composerEventService = r, this._workspaceContextService = s, this._experimentService = o, this._storageService = a, this._composerLogService = l, this._register(this._fileService.onDidFilesChange(c => {
            this._composerEventService.fireDidFilesChange(c);
          }));
        }
        async createFolder(t) {
          const {
              uri: e,
              composerData: n
            } = t,
            i = this.getURIForComposer(e, n);
          return this._fileService.createFolder(i);
        }
        async createNewFileAndMaybeFolder(t, e, n) {
          const i = this.getURIForComposer(t, e),
            r = await this.exists({
              uri: i,
              composerData: e
            }),
            s = [];
          if (!r) {
            let o = i.fsPath;
            for (; o.length > 0;) {
              const c = o.split("/").slice(0, -1).join("/");
              if (await this.exists({
                uri: st.file(c),
                composerData: e
              })) break;
              s.push({
                uri: st.file(c)
              }), o = c;
            }
            await this._fileService.createFile(i, Ar.fromString(""), {
              overwrite: n
            });
            const a = 10;
            let l = 0;
            for (; !(await this.exists({
              uri: i,
              composerData: e
            })) && l < a;) await new Promise(c => setTimeout(c, nPf)), l++;
            if (l === a) return this._composerLogService.error(`[composer] Failed to create file ${i.toString()} after ${a} attempts`), [];
          }
          return s;
        }
        async writeFile(t) {
          const {
              uri: e,
              composerData: n,
              bufferOrReadableOrStream: i,
              options: r
            } = t,
            s = this.getURIForComposer(e, n);
          return this._fileService.writeFile(s, i, r);
        }
        async deleteFolder(t) {
          const {
              uri: e,
              composerData: n,
              ...i
            } = t,
            r = this.getURIForComposer(e, n);
          if (await this.exists({
            uri: r,
            composerData: n
          })) try {
            await this._fileService.del(r, {
              recursive: !0,
              ...i
            });
          } catch (s) {
            this._composerLogService.error(`Error deleting folder ${r.toString()}:`, s);
          }
        }
        async resolve(t) {
          const {
              uri: e,
              composerData: n,
              options: i
            } = t,
            r = this.getURIForComposer(e, n);
          return this._fileService.resolve(r, i);
        }
        watch(t) {
          const {
              uri: e,
              composerData: n,
              options: i
            } = t,
            r = this.getURIForComposer(e, n);
          return this._fileService.watch(r, i);
        }
        async stat(t) {
          const {
              uri: e,
              composerData: n
            } = t,
            i = this.getURIForComposer(e, n);
          return this._fileService.stat(i);
        }
        async readFile(t) {
          const {
              uri: e,
              composerData: n
            } = t,
            i = this.getURIForComposer(e, n);
          return await this._fileService.readFile(i);
        }
        async exists(t) {
          const {
              uri: e,
              composerData: n,
              traceParent: i
            } = t,
            r = this.getURIForComposer(e, n);
          return pRi({
            traceParent: i,
            name: "ComposerFileService.exists.slow",
            thresholdMs: hvl,
            operation: () => this._fileService.exists(r)
          });
        }
        async getFileExistence(t) {
          const {
              uri: e,
              composerData: n,
              traceParent: i
            } = t,
            r = this.getURIForComposer(e, n);
          try {
            return await pRi({
              traceParent: i,
              name: "ComposerFileService.getFileExistence.slow",
              thresholdMs: hvl,
              operation: () => this._fileService.stat(r)
            }), {
              state: "present"
            };
          } catch (s) {
            const o = aM(s);
            return o === 1 ? {
              state: "missing"
            } : {
              state: "unknown",
              result: o,
              error: s
            };
          }
        }
        async deleteFile(t) {
          const {
              uri: e,
              composerData: n
            } = t,
            i = this.getURIForComposer(e, n);
          this._composerEventService.fireToRemoveDiffs({
            uri: i
          });
          try {
            if (await this.revertFile({
              uri: i,
              composerData: n,
              options: {
                soft: !1
              }
            }), await this.exists({
              uri: i,
              composerData: n
            })) {
              await this._fileService.del(i, {
                recursive: !0
              });
              const s = {
                  resource: i,
                  type: 2
                },
                o = new att([s], !0);
              this._composerEventService.fireDidFilesChange(o);
            }
            const r = this._editorService.findEditors(i);
            for (const s of r) await this._editorService.closeEditor(s);
          } catch (r) {
            this._composerLogService.error(`Error deleting file ${i.toString()}:`, r);
          }
        }
        async deleteNewFileAndMaybeFolder(t, e, n) {
          const i = this.getURIForComposer(t, n);
          if (!n?.newlyCreatedFiles?.find(s => s.uri.toString() === i.toString())) return !1;
          try {
            return await this.deleteFile({
              uri: i,
              composerData: n
            }), this._composerEventService.fireNewFileDeleted({
              composerId: e,
              uri: i
            }), !0;
          } catch (s) {
            return this._composerLogService.error(`Error deleting file ${i.toString()}:`, s), !1;
          }
        }
        async saveFiles(t) {
          const {
            uris: e,
            composerData: n,
            options: i
          } = t;
          await Promise.allSettled(e.map(async r => {
            await this.saveFile({
              uri: this.getURIForComposer(r, n),
              composerData: n,
              options: i
            });
          }));
        }
        async saveFile(t) {
          const {
            uri: e,
            composerData: n,
            options: i
          } = t;
          let r = this.getURIForComposer(e, n);
          r.scheme === Mt.vscodeNotebookCell && (r = zpn(r));
          const s = Un0(r, i),
            o = !0;
          if (r.path.endsWith(".ipynb")) {
            if (!this._notebookModelResolverService.isDirty(r) && !o) return !0;
            let l;
            try {
              return l = await this._notebookModelResolverService.resolve(r), await l.object.save({
                ...s,
                force: o
              });
            } catch (c) {
              return this._composerLogService.error("[composer] Error saving notebook:", c), !1;
            } finally {
              l?.dispose();
            }
          } else return !this._textFileService.isDirty(r) && !o ? !0 : !!(await this._textFileService.save(r, {
            reason: 1,
            force: o,
            ...s
          }));
        }
        async revertFile(t) {
          const {
            uri: e,
            composerData: n,
            options: i
          } = t;
          let r = this.getURIForComposer(e, n);
          if (r.scheme === Mt.vscodeNotebookCell && (r = zpn(r)), r.path.endsWith(".ipynb")) {
            let o;
            try {
              o = await this._notebookModelResolverService.resolve(r), await o.object.revert(i);
            } catch (a) {
              this._composerLogService.error("[composer] Error reverting notebook:", a);
            } finally {
              o?.dispose();
            }
          } else await this._textFileService.revert(r, i);
        }
        getURIForComposer(t, e) {
          return mlt(t, e, this._workspaceContextService);
        }
      }, Ae([la("ComposerFileService.createFolder")], Cie.prototype, "createFolder", null), Ae([la("ComposerFileService.createNewFileAndMaybeFolder")], Cie.prototype, "createNewFileAndMaybeFolder", null), Ae([la("ComposerFileService.writeFile")], Cie.prototype, "writeFile", null), Ae([la("ComposerFileService.deleteFolder")], Cie.prototype, "deleteFolder", null), Ae([la("ComposerFileService.resolve")], Cie.prototype, "resolve", null), Ae([la("ComposerFileService.watch")], Cie.prototype, "watch", null), Ae([la("ComposerFileService.stat")], Cie.prototype, "stat", null), Ae([la("ComposerFileService.readFile")], Cie.prototype, "readFile", null), Ae([la("ComposerFileService.deleteFile")], Cie.prototype, "deleteFile", null), Ae([la("ComposerFileService.deleteNewFileAndMaybeFolder")], Cie.prototype, "deleteNewFileAndMaybeFolder", null), Ae([la("ComposerFileService.saveFiles")], Cie.prototype, "saveFiles", null), Ae([la("ComposerFileService.saveFile")], Cie.prototype, "saveFile", null), Ae([la("ComposerFileService.revertFile")], Cie.prototype, "revertFile", null), Cie = Ae([F(0, Vr), F(1, mr), F(2, lv), F(3, nMe), F(4, Xb), F(5, kr), F(6, Pr), F(7, yi), F(8, ES)], Cie), Cn(xG, Cie, 1);
    }
  }),
  iMe,
  mds,
  Fze = L({
    "composerTextModelService.js"() {
      "use strict";

      E(), Ve(), Pm(), Un(), kt(), wr(), JCe(), iMe = Qn("composerTextModelService"), mds = class extends at {
        constructor(t, e) {
          super(), this._textModelService = t, this._workspaceContextService = e;
        }
        async createModelReference(t, e, n) {
          const i = this.getURIForComposer(t, e);
          return this._textModelService.createModelReference(i, n);
        }
        registerTextModelContentProvider(t, e) {
          return this._textModelService.registerTextModelContentProvider(t, e);
        }
        getURIForComposer(t, e) {
          return mlt(t, e, this._workspaceContextService);
        }
        dispose() {
          super.dispose();
        }
      }, mds = Ae([F(0, zh), F(1, kr)], mds), Cn(iMe, mds, 2);
    }
  });
function iPf(t) {
  return t.replace(/\\/g, "/").replace(/^\//, "");
}
function fds(t) {
  if (!t) return !1;
  const e = iPf(t);
  return e.endsWith(".log") ? oPf.test(e) : !1;
}
function gRi(t, e) {
  const n = e.asRelativePath(t, !1);
  return fds(n);
}
function jn0(t) {
  return fds(t);
}
function $n0(t) {
  if (!t) return !1;
  const e = iPf(t);
  if (fds(e)) return !0;
  const i = e.lastIndexOf(".cursor/debug-");
  return i < 0 ? !1 : fds(e.slice(i));
}
function gds(t) {
  return t.replace(/-/g, "").slice(0, aPf);
}
function rPf(t, e) {
  return st.joinPath(t, ".cursor", `debug-${gds(e)}.log`);
}
function sPf(t, e) {
  return st.joinPath(t, ".cursor", "debug-logs", `debug-${gds(e)}.log`);
}