function mFh(e, t, n = e.usePrivateWorker) {
  const i = gB(e.repoUrls ?? (e.repoUrl ? [e.repoUrl] : [])),
    r = i[0],
    s = e.transportRepoUrls?.length ? e.transportRepoUrls : Z1t(i),
    o = s[0],
    a = e.workspaceBinding;
  if (a !== void 0 && !r) {
    const u = e.cloudTargetKey ?? wc_(a.id);
    return {
      type: "new",
      environment: {
        id: u,
        name: e.environmentName?.trim() || a.displayName,
        cloudTargetKey: u,
        usePrivateWorker: n ?? !0,
        ...pFh(e),
        workspaceBinding: {
          id: a.id,
          displayName: a.displayName
        },
        ...(e.privateWorkspaceIdentifier !== void 0 ? {
          privateWorkspaceIdentifier: e.privateWorkspaceIdentifier
        } : {})
      }
    };
  }
  const c = e.cloudTargetKey ?? (r ? i.length > 1 ? agh(i) : Sqt(r) : void 0),
    l = e.poolName?.trim();
  if (r && c) {
    const u = e.environmentName?.trim() || "",
      h = e.environmentPublicId?.trim() || "";
    return {
      type: "new",
      environment: {
        id: o ?? Doe(r),
        name: u,
        cloudTargetKey: c,
        repoUrls: s.length > 0 ? s : void 0,
        usePrivateWorker: n,
        ...(h ? {
          logicalEnvironmentId: h
        } : {}),
        ...(u ? {
          logicalEnvironmentName: u
        } : {}),
        ...(e.environmentRepoConfig !== void 0 ? {
          logicalEnvironmentRepoConfig: e.environmentRepoConfig
        } : {}),
        ...(n === !0 && l ? {
          selectedPoolName: l
        } : {}),
        ...(n === !0 ? pFh(e) : {})
      }
    };
  }
  if (!r && n === !0 && l) {
    const u = Cc_(l);
    return {
      type: "new",
      environment: {
        id: u,
        name: l,
        cloudTargetKey: u,
        usePrivateWorker: !0,
        selectedPoolName: l
      }
    };
  }
  return n !== !0 && e.cloudTargetKey?.trim() === qnt ? {
    type: "new",
    environment: {
      id: qnt,
      name: lgh,
      cloudTargetKey: qnt,
      noRepoCloud: !0
    }
  } : {
    type: "existing",
    environment: t
  };
}
function gFh(e) {
  const {
    childTargetEnvironment: t,
    parentTargetEnvironment: n
  } = e;
  return t.type === "existing" && n?.type === "new" && n.environment.usePrivateWorker === !0 ? n : t;
}
function kir(e) {
  return e && a0(e) || void 0;
}
function fFh(e) {
  if (!(e.filesChanged === void 0 && e.linesAdded === void 0 && e.linesRemoved === void 0)) return {
    totalFiles: e.filesChanged ?? 0,
    totalAdded: e.linesAdded ?? 0,
    totalRemoved: e.linesRemoved ?? 0
  };
}
function vFh(e) {
  if (e.isKilled) return "done";
  switch (e.status) {
    case yo.RUNNING:
    case yo.CREATING:
      return "in_progress";
    case yo.FINISHED:
    case yo.EXPIRED:
      return "done";
    case yo.ERROR:
      return "error";
    case yo.UNSPECIFIED:
    case void 0:
      return "done";
    default:
      {
        const t = e.status;
        return "done";
      }
  }
}
function mT(e) {
  return e === yo.RUNNING || e === yo.CREATING;
}
function cM_(e, t) {
  return e === yo.CREATING ? !1 : mT(e) ? t : !0;
}
function lM_(e) {
  switch (e) {
    case yo.FINISHED:
      return "success";
    case yo.ERROR:
      return "error";
    case yo.EXPIRED:
      return "aborted";
    default:
      return;
  }
}
function wir(e) {
  switch (e) {
    case _d.RUNNING:
    case _d.WAITING_FOR_BACKGROUND_WORK:
      return yo.RUNNING;
    case _d.NOT_YET_STARTED:
      return yo.CREATING;
    case _d.IDLE:
      return yo.FINISHED;
    case _d.ERROR:
      return yo.ERROR;
    case _d.ARCHIVED:
      return yo.FINISHED;
    case _d.EXPIRED:
      return yo.EXPIRED;
    case _d.UNSPECIFIED:
      return yo.UNSPECIFIED;
    default:
      {
        const t = e;
        return yo.UNSPECIFIED;
      }
  }
}
function Pit(e) {
  return e === _d.RUNNING || e === _d.WAITING_FOR_BACKGROUND_WORK;
}
function uM_(e) {
  return e === _d.RUNNING;
}
function nKt(e) {
  return mT(e.legacyStatus) ? e.workflowStatus !== _d.WAITING_FOR_BACKGROUND_WORK : !1;
}
function _Fh(e) {
  return mT(e.legacyStatus) ? nKt(e) || e.hasPendingQueueItems : !1;
}
function dM_(e) {
  return a0(e);
}
function bFh(e, t) {
  const n = t.fixupModelConfigForCurrentFlag(e),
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
function hM_(e, t, n, i, r, s, o = {}) {
  const {
      unifiedMode: a,
      usePrivateWorker: c,
      initialSubmitMetadata: l,
      isProject: u,
      projectName: h,
      projectAppearance: p,
      firstProjectOnboarding: g
    } = o,
    f = Q5(i, e, a);
  u === !0 && (f.isProject = !0, f.name = h?.trim() || "New Project", f.projectAppearance = p, f.projectConversationModel = "sendMessage"), g === !0 && (f.firstProjectOnboarding = !0), f.createdFromBackgroundAgent = {
    bcId: e,
    shouldStreamMessages: !0,
    kickoffMessageId: r
  };
  const v = {
      ...Ef(),
      type: kr.HUMAN,
      text: t,
      richText: n,
      context: PI(s),
      bubbleId: r,
      ...xZ(l?.simulatedMsgReason, l?.simulatedMessageMetadata)
    },
    b = zn(),
    y = {
      ...Ef(),
      type: kr.AI,
      text: "",
      bubbleId: b
    };
  f.conversationMap = {
    [v.bubbleId]: v,
    [y.bubbleId]: y
  }, f.fullConversationHeadersOnly = [jE(v), jE(y)], f.status = "generating", f.generatingBubbleIds = [b], f.cloudAgentStartPhase = "preparing-request";
  const w = Ego(o);
  return f.activeCustomMode = w.activeCustomMode, f.pendingExitedCustomMode = w.pendingExitedCustomMode, f.committedCustomMode = w.committedCustomMode, c !== void 0 && (f.usePrivateWorker = c), f;
}
function iKt(e, t, n = {}) {
  const i = n.modeOverride ?? cpe(t),
    r = new o0({
      ...e,
      mode: i
    });
  return {
    conversationAction: new T1({
      action: {
        case: "userMessageAction",
        value: new CLe({
          userMessage: r,
          sendToInteractionListener: !0
        })
      }
    }),
    startingMessageType: bdo.USER_MESSAGE
  };
}
function yFh(e) {
  const t = e.text || e.richText,
    n = Mb_(e.conversationAction),
    i = e.conversationAction?.action,
    r = i?.case === "userMessageAction" ? i.value.userMessage : void 0,
    s = r?.sentByVoiceCall === !0,
    o = r?.replyTo || void 0;
  return {
    id: e.followupId,
    query: t,
    richText: e.richText,
    ...(n ?? {}),
    ...(s && {
      sentByVoiceCall: s
    }),
    ...(o !== void 0 && {
      replyTo: o
    })
  };
}
function SFh(e) {
  for (const t of e.data.capabilities) t instanceof Gq && t.setProvidedHandle(e);
}
function cDo(e, t, n) {
  const i = FC(e),
    r = FC(t),
    s = FC(n?.snapshotSourceBranch);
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
function lDo(e) {
  return ["Migration context: Cursor could not transfer the local Git state.", ...(e.branchName ? [`Recorded branch: ${JSON.stringify(e.branchName)}.`] : []), ...(e.commitSha ? [`Recorded commit: ${e.commitSha}.`] : []), "Start from the repository default, inspect the remote branch and history if relevant, reconcile them as needed, and continue the transferred conversation."].join(`
`);
}
function pM_(e, t) {
  return e.length > 0 ? e : t ? [t] : [];
}
function mM_(e) {
  const t = e.agentBranchName ? e.repoPrs.filter(r => FC(r.branchName) === e.agentBranchName) : [],
    n = t.length > 0 ? t : e.repoPrs,
    i = n.find(r => r.prStatus === Oq.PR_STATUS_OPEN || r.prStatus === Oq.PR_STATUS_DRAFT) ?? n.find(r => r.prStatus === Oq.PR_STATUS_MERGED) ?? n[n.length - 1];
  if (i !== void 0) {
    const r = i.prUrl?.trim();
    return {
      branchName: FC(i.branchName),
      defaultBranch: FC(i.baseBranch),
      prMerged: i.prStatus === Oq.PR_STATUS_MERGED,
      source: "pr-row",
      ...(r ? {
        sourcePrUrl: r
      } : {})
    };
  }
  return e.isSingleRepo ? {
    branchName: e.agentBranchName,
    defaultBranch: FC(e.legacyComposerFallback.baseBranch),
    prMerged: e.legacyComposerFallback.isPrMerged === !0 || e.legacyComposerFallback.prStatus === Oq.PR_STATUS_MERGED,
    source: "legacy-composer"
  } : {
    prMerged: !1,
    source: "none"
  };
}
var kFh,
  lpe = W({
    "cloudAgentRepositoryModel.js"() {
      "use strict";

      I(), Sc(), BFn(), Nu(), Md(), Rp(), Qt(), eo(), Kw(), jR_(), di(), TMo(), cB(), If(), PVt(), fEe(), pNe(), iT(), pH(), Wbe(), E6n(), b1t(), N2(), kFh = "cloud_agent_migration_resume_kickoff";
    }
  }),
  UZ,
  oae = W({
    "composerContextServiceTypes.js"() {
      "use strict";

      I(), nt(), UZ = vn("composerContextService");
    }
  });
function rKt(e, t, ...n) {
  wFh && e.debug(t, ...n);
}
var wFh,
  Cir,
  $Ne,
  u$e,
  uDo = W({
    "composerCodeBlockPartialInlineDiffFatesStorageService.js"() {
      "use strict";

      I(), we(), eo(), Mn(), nt(), Vn(), fv(), c0(), wFh = !1, Cir = vn("composerCodeBlockPartialInlineDiffFatesStorageService"), $Ne = "codeBlockPartialInlineDiffFates", u$e = class extends Ee {
        constructor(e, t) {
          super(), this._storageService = e, this._composerLogService = t;
        }
        async storePartialInlineDiffFates(e, t) {
          if (!e) throw new Error("[composer] composerId is undefined");
          const n = zn(),
            i = {
              fates: t
            };
          return rKt(this._composerLogService, "[composer] storing partial inline diff fates", `${$Ne}:${e.slice(0, 4)}:${n.slice(0, 4)}`), await this._storageService.cursorDiskKVSet(`${$Ne}:${e}:${n}`, JSON.stringify(i)), n;
        }
        async updatePartialInlineDiffFates(e, t, n) {
          if (!t || !e) throw new Error("[composer] fatesId or composerId is undefined" + JSON.stringify({
            fatesId: t,
            composerId: e
          }));
          rKt(this._composerLogService, "[composer] updating partial inline diff fates", `${$Ne}:${e.slice(0, 4)}:${t.slice(0, 4)}`);
          const i = await this.retrievePartialInlineDiffFates(e, t);
          i ? (n(i), await this._storageService.cursorDiskKVSet(`${$Ne}:${e}:${t}`, JSON.stringify(i))) : this._composerLogService.error("[composer] No partial inline diff fates found for id", t);
        }
        async retrievePartialInlineDiffFates(e, t) {
          if (!t || !e) throw new Error("[composer] fatesId or composerId is undefined" + JSON.stringify({
            fatesId: t,
            composerId: e
          }));
          rKt(this._composerLogService, "[composer] retrieving partial inline diff fates", `${$Ne}:${e.slice(0, 4)}:${t.slice(0, 4)}`);
          const n = await this._storageService.cursorDiskKVGet(`${$Ne}:${e}:${t}`);
          if (!n) return;
          const i = JSON.parse(n);
          return rKt(this._composerLogService, "[composer] retrieved partial inline diff fates", {
            data: i
          }), i;
        }
        async deletePartialInlineDiffFates(e, t) {
          if (!t || !e) throw new Error("[composer] fatesId or composerId is undefined" + JSON.stringify({
            fatesId: t,
            composerId: e
          }));
          rKt(this._composerLogService, "[composer] deleting partial inline diff fates", `${$Ne}:${e.slice(0, 4)}:${t.slice(0, 4)}`), await this._storageService.cursorDiskKVSet(`${$Ne}:${e}:${t}`, void 0);
        }
        async clearComposerPartialInlineDiffFates(e) {
          if (!e) throw new Error("[composer] composerId is undefined");
          return rKt(this._composerLogService, "[composer] clearing all partial inline diff fates for composer", e), this._storageService.cursorDiskKVClearPrefix(`${$Ne}:${e}:`).catch(t => {
            this._composerLogService.error(`[composer] Error clearing partial inline diff fates for composer ${e}:`, t);
          });
        }
      }, re([Zs("ComposerCodeBlockPartialInlineDiffFatesStorageService.storePartialInlineDiffFates")], u$e.prototype, "storePartialInlineDiffFates", null), re([Zs("ComposerCodeBlockPartialInlineDiffFatesStorageService.updatePartialInlineDiffFates")], u$e.prototype, "updatePartialInlineDiffFates", null), re([Zs("ComposerCodeBlockPartialInlineDiffFatesStorageService.retrievePartialInlineDiffFates")], u$e.prototype, "retrievePartialInlineDiffFates", null), re([Zs("ComposerCodeBlockPartialInlineDiffFatesStorageService.deletePartialInlineDiffFates")], u$e.prototype, "deletePartialInlineDiffFates", null), re([Zs("ComposerCodeBlockPartialInlineDiffFatesStorageService.clearComposerPartialInlineDiffFates")], u$e.prototype, "clearComposerPartialInlineDiffFates", null), u$e = re([C(0, _n), C(1, gb)], u$e), un(Cir, u$e, 1);
    }
  }),
  XG,
  aae = W({
    "notebookEditorModelResolverService.js"() {
      "use strict";

      I(), nt(), XG = vn("INotebookModelResolverService");
    }
  });
function d$e(e, t, n) {
  if (!t?.gitWorktree) return e;
  const i = n.getWorkspace();
  if (i.folders.length === 0) return e;
  const r = i.folders[0].uri,
    s = e.scheme === ft.file && r.scheme === ft.file,
    o = e.scheme === ft.vscodeRemote && r.scheme === ft.vscodeRemote;
  return !s && !o || e.authority !== r.authority || !e.path.startsWith(r.path) ? e : e.with({
    path: e.path.replace(r.path, t.gitWorktree.worktreePath)
  });
}
function eTt(e, t, n) {
  const i = t.resolveRelativePath(e);
  return d$e(i, n, t);
}
var cae = W({
  "composerUriUtils.js"() {
    "use strict";

    I(), hi();
  }
});
function gM_(e, t) {
  return t?.skipSaveParticipants !== void 0 ? t : Vue(e.fsPath) ? {
    ...t,
    skipSaveParticipants: !0
  } : t;
}
var CFh,
  dDo,
  pz,
  mz,
  ine = W({
    "composerFileService.js"() {
      "use strict";

      I(), Fo(), we(), hi(), Qt(), Wi(), Mn(), nt(), fv(), $i(), Dg(), aae(), EC(), di(), cae(), Vn(), Ks(), S2(), ZMo(), c0(), CFh = 500, dDo = 100, pz = vn("composerFileService"), mz = class extends Ee {
        constructor(e, t, n, i, r, s, o, a, c) {
          super(), this._fileService = e, this._editorService = t, this._textFileService = n, this._notebookModelResolverService = i, this._composerEventService = r, this._workspaceContextService = s, this._experimentService = o, this._storageService = a, this._composerLogService = c, this._register(this._fileService.onDidFilesChange(l => {
            this._composerEventService.fireDidFilesChange(l);
          }));
        }
        async createFolder(e) {
          const {
              uri: t,
              composerData: n
            } = e,
            i = this.getURIForComposer(t, n);
          return this._fileService.createFolder(i);
        }
        async createNewFileAndMaybeFolder(e, t, n) {
          const i = this.getURIForComposer(e, t),
            r = await this.exists({
              uri: i,
              composerData: t
            }),
            s = [];
          if (!r) {
            let o = i.fsPath;
            for (; o.length > 0;) {
              const l = o.split("/").slice(0, -1).join("/");
              if (await this.exists({
                uri: Ae.file(l),
                composerData: t
              })) break;
              s.push({
                uri: Ae.file(l)
              }), o = l;
            }
            await this._fileService.createFile(i, Ai.fromString(""), {
              overwrite: n
            });
            const a = 10;
            let c = 0;
            for (; !(await this.exists({
              uri: i,
              composerData: t
            })) && c < a;) await new Promise(l => setTimeout(l, CFh)), c++;
            if (c === a) return this._composerLogService.error(`[composer] Failed to create file ${i.toString()} after ${a} attempts`), [];
          }
          return s;
        }
        async writeFile(e) {
          const {
              uri: t,
              composerData: n,
              bufferOrReadableOrStream: i,
              options: r
            } = e,
            s = this.getURIForComposer(t, n);
          return this._fileService.writeFile(s, i, r);
        }
        async deleteFolder(e) {
          const {
              uri: t,
              composerData: n,
              ...i
            } = e,
            r = this.getURIForComposer(t, n);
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
        async resolve(e) {
          const {
              uri: t,
              composerData: n,
              options: i
            } = e,
            r = this.getURIForComposer(t, n);
          return this._fileService.resolve(r, i);
        }
        watch(e) {
          const {
              uri: t,
              composerData: n,
              options: i
            } = e,
            r = this.getURIForComposer(t, n);
          return this._fileService.watch(r, i);
        }
        async stat(e) {
          const {
              uri: t,
              composerData: n
            } = e,
            i = this.getURIForComposer(t, n);
          return this._fileService.stat(i);
        }
        async readFile(e) {
          const {
              uri: t,
              composerData: n
            } = e,
            i = this.getURIForComposer(t, n);
          return await this._fileService.readFile(i);
        }
        async exists(e) {
          const {
              uri: t,
              composerData: n,
              traceParent: i
            } = e,
            r = this.getURIForComposer(t, n);
          return C6n({
            traceParent: i,
            name: "ComposerFileService.exists.slow",
            thresholdMs: dDo,
            operation: () => this._fileService.exists(r)
          });
        }
        async getFileExistence(e) {
          const {
              uri: t,
              composerData: n,
              traceParent: i
            } = e,
            r = this.getURIForComposer(t, n);
          try {
            return await C6n({
              traceParent: i,
              name: "ComposerFileService.getFileExistence.slow",
              thresholdMs: dDo,
              operation: () => this._fileService.stat(r)
            }), {
              state: "present"
            };
          } catch (s) {
            const o = ZO(s);
            return o === 1 ? {
              state: "missing"
            } : {
              state: "unknown",
              result: o,
              error: s
            };
          }
        }
        async deleteFile(e) {
          const {
              uri: t,
              composerData: n
            } = e,
            i = this.getURIForComposer(t, n);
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
                o = new $9e([s], !0);
              this._composerEventService.fireDidFilesChange(o);
            }
            const r = this._editorService.findEditors(i);
            for (const s of r) await this._editorService.closeEditor(s);
          } catch (r) {
            this._composerLogService.error(`Error deleting file ${i.toString()}:`, r);
          }
        }
        async deleteNewFileAndMaybeFolder(e, t, n) {
          const i = this.getURIForComposer(e, n);
          if (!n?.newlyCreatedFiles?.find(s => s.uri.toString() === i.toString())) return !1;
          try {
            return await this.deleteFile({
              uri: i,
              composerData: n
            }), this._composerEventService.fireNewFileDeleted({
              composerId: t,
              uri: i
            }), !0;
          } catch (s) {
            return this._composerLogService.error(`Error deleting file ${i.toString()}:`, s), !1;
          }
        }
        async saveFiles(e) {
          const {
            uris: t,
            composerData: n,
            options: i
          } = e;
          await Promise.allSettled(t.map(async r => {
            await this.saveFile({
              uri: this.getURIForComposer(r, n),
              composerData: n,
              options: i
            });
          }));
        }
        async saveFile(e) {
          const {
            uri: t,
            composerData: n,
            options: i
          } = e;
          let r = this.getURIForComposer(t, n);
          r.scheme === ft.vscodeNotebookCell && (r = UFt(r));
          const s = gM_(r, i),
            o = !0;
          if (r.path.endsWith(".ipynb")) {
            if (!this._notebookModelResolverService.isDirty(r) && !o) return !0;
            let c;
            try {
              return c = await this._notebookModelResolverService.resolve(r), await c.object.save({
                ...s,
                force: o
              });
            } catch (l) {
              return this._composerLogService.error("[composer] Error saving notebook:", l), !1;
            } finally {
              c?.dispose();
            }
          } else return !this._textFileService.isDirty(r) && !o ? !0 : !!(await this._textFileService.save(r, {
            reason: 1,
            force: o,
            ...s
          }));
        }
        async revertFile(e) {
          const {
            uri: t,
            composerData: n,
            options: i
          } = e;
          let r = this.getURIForComposer(t, n);
          if (r.scheme === ft.vscodeNotebookCell && (r = UFt(r)), r.path.endsWith(".ipynb")) {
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
        getURIForComposer(e, t) {
          return d$e(e, t, this._workspaceContextService);
        }
      }, re([Zs("ComposerFileService.createFolder")], mz.prototype, "createFolder", null), re([Zs("ComposerFileService.createNewFileAndMaybeFolder")], mz.prototype, "createNewFileAndMaybeFolder", null), re([Zs("ComposerFileService.writeFile")], mz.prototype, "writeFile", null), re([Zs("ComposerFileService.deleteFolder")], mz.prototype, "deleteFolder", null), re([Zs("ComposerFileService.resolve")], mz.prototype, "resolve", null), re([Zs("ComposerFileService.watch")], mz.prototype, "watch", null), re([Zs("ComposerFileService.stat")], mz.prototype, "stat", null), re([Zs("ComposerFileService.readFile")], mz.prototype, "readFile", null), re([Zs("ComposerFileService.deleteFile")], mz.prototype, "deleteFile", null), re([Zs("ComposerFileService.deleteNewFileAndMaybeFolder")], mz.prototype, "deleteNewFileAndMaybeFolder", null), re([Zs("ComposerFileService.saveFiles")], mz.prototype, "saveFiles", null), re([Zs("ComposerFileService.saveFile")], mz.prototype, "saveFile", null), re([Zs("ComposerFileService.revertFile")], mz.prototype, "revertFile", null), mz = re([C(0, Mi), C(1, hn), C(2, tm), C(3, XG), C(4, Qy), C(5, ei), C(6, zr), C(7, _n), C(8, gb)], mz), un(pz, mz, 1);
    }
  }),
  lye,
  Tir,
  HNe = W({
    "composerTextModelService.js"() {
      "use strict";

      I(), we(), jl(), Mn(), nt(), di(), cae(), lye = vn("composerTextModelService"), Tir = class extends Ee {
        constructor(e, t) {
          super(), this._textModelService = e, this._workspaceContextService = t;
        }
        async createModelReference(e, t, n) {
          const i = this.getURIForComposer(e, t);
          return this._textModelService.createModelReference(i, n);
        }
        registerTextModelContentProvider(e, t) {
          return this._textModelService.registerTextModelContentProvider(e, t);
        }
        getURIForComposer(e, t) {
          return d$e(e, t, this._workspaceContextService);
        }
        dispose() {
          super.dispose();
        }
      }, Tir = re([C(0, wc), C(1, ei)], Tir), un(lye, Tir, 2);
    }
  });
function TFh(e) {
  return e.replace(/\\/g, "/").replace(/^\//, "");
}
function Eir(e) {
  if (!e) return !1;
  const t = TFh(e);
  return t.endsWith(".log") ? EFh.test(t) : !1;
}
function x6n(e, t) {
  const n = t.asRelativePath(e, !1);
  return Eir(n);
}
function fM_(e) {
  return Eir(e);
}
function vM_(e) {
  if (!e) return !1;
  const t = TFh(e);
  if (Eir(t)) return !0;
  const i = t.lastIndexOf(".cursor/debug-");
  return i < 0 ? !1 : Eir(t.slice(i));
}
function Iir(e) {
  return e.replace(/-/g, "").slice(0, IFh);
}
function _M_(e, t) {
  return Ae.joinPath(e, ".cursor", `debug-${Iir(t)}.log`);
}
function bM_(e, t) {
  return Ae.joinPath(e, ".cursor", "debug-logs", `debug-${Iir(t)}.log`);
}