var zzn = class extends Ee {
  constructor(e, t, n, i, r) {
    super(), this.adminSettingsService = e, this.cursorAuthenticationService = t, this.composerModesService = n, this.reactiveStorageService = i, this.appliedByTeam = this._register(Rh(r, "appliedAutoReviewRunModeResetByTeam")), this._register(this.adminSettingsService.onDidChange(() => this.tryApply())), this._register(this.reactiveStorageService.onChangeEffectManuallyDisposed({
      deps: [() => this.composerModesService.canUseModeSmartAutoMode(), () => this.composerModesService.getMode("agent") !== void 0],
      onChange: () => this.tryApply()
    })), this.tryApply();
  }
  tryApply() {
    const e = this.cursorAuthenticationService.getTeamId();
    if (e === void 0) return;
    const t = String(e),
      n = this.appliedByTeam.get(),
      i = this.composerModesService.getMode("agent"),
      r = Z$S({
        serverIssuedAtMs: this.adminSettingsService.getAutoReviewRunModeResetIssuedAtMsForCurrentIdentity(),
        appliedIssuedAtMs: n[t],
        smartAutoUsable: this.composerModesService.canUseModeSmartAutoMode(),
        current: i === void 0 ? void 0 : {
          autoRun: i.autoRun,
          fullAutoRun: i.fullAutoRun ?? !1,
          smartModeAutoRun: i.smartModeAutoRun ?? !1
        }
      });
    r.kind !== "noop" && (r.kind === "apply" && (this.composerModesService.setModeAutoRun("agent", !0), this.composerModesService.setModeFullAutoRun("agent", !1), this.composerModesService.setModeSmartModeAutoRun("agent", !0)), this.appliedByTeam.set({
      ...n,
      [t]: r.issuedAtMs
    }, void 0, void 0));
  }
};
zzn.ID = "composer.autoReviewRunModeReset", zzn = re([C(0, kw), C(1, Xs), C(2, PC), C(3, Co), C(4, _n)], zzn), ls(zzn.ID, zzn, ds.AfterRestored), I(), nt(), we(), Mn(), di(), Qt(), eo(), ga(), Nu(), qm(), uu(), Cw(), K6n(), rl(), upe(), ine(), CC(), c0();
var tkm = vn("oalToolPopulationService");
function Q$S(e) {
  const t = [];
  for (const n of e) {
    const i = t[t.length - 1];
    n.type === kr.AI && n.toolResults.length > 0 && i !== void 0 && i.toolResults.length > 0 && i.toolResults[0].modelCallId === n.toolResults[0].modelCallId && i.toolResults[0].modelCallId !== void 0 && i.toolResults[0].modelCallId !== "" ? (i.toolResults.push(...n.toolResults), i.toolResults.sort((r, s) => r.toolIndex - s.toolIndex)) : t.push(n);
  }
  return t;
}
var Nva = class extends Ee {
  constructor(e, t, n, i, r) {
    super(), this._composerDataService = e, this._composerCodeBlockService = t, this._composerFileService = n, this._workspaceContextService = i, this._composerLogService = r;
  }
  async populateToolResultsForShare(e, t) {
    return Q$S(await Promise.all(e.map(async n => {
      if (n.type !== kr.AI) return n;
      if (n.capabilityType !== fs.TOOL_FORMER) return !n.suggestedCodeBlocks || n.suggestedCodeBlocks.length === 0 ? {
        ...n,
        suggestedCodeBlocks: n.codeBlocks?.filter(r => r.uri !== void 0).map(r => ({
          relativeWorkspacePath: this._workspaceContextService.asRelativePath(r.uri)
        })) ?? []
      } : n;
      const i = await this._populateToolResult(n, t);
      return {
        ...n,
        toolResults: i ? [i] : [],
        suggestedCodeBlocks: n.codeBlocks?.filter(r => r.uri !== void 0).map(r => ({
          relativeWorkspacePath: this._workspaceContextService.asRelativePath(r.uri)
        })) ?? []
      };
    })));
  }
  async _populateToolResult(e, t) {
    const n = e.toolFormerData;
    if (!n) return;
    const i = this._composerDataService.getComposerData(t);
    let r, s;
    switch (n.tool) {
      case ct.EDIT_FILE_V2:
        {
          if (!n.result || !n.params || !n.additionalData?.codeblockId) {
            r = {
              case: WFn(n.tool),
              value: n.result
            }, s = {
              case: HFn(n.tool),
              value: n.params
            };
            break;
          }
          const o = n.additionalData.codeblockId;
          let a = this._workspaceContextService.resolveRelativePath(n.params.relativeWorkspacePath);
          const c = this._composerDataService.getComposerData(t);
          c?.gitWorktree && (a = Ae.parse(Lw(c.gitWorktree.worktreePath, a.path)));
          const l = await this._composerCodeBlockService.getCodeBlockOriginalModelLines(t, a, o),
            u = await this._composerCodeBlockService.getCodeBlockNewModelLines(t, a, o);
          r = {
            case: WFn(n.tool),
            value: new QPe({
              ...n.result,
              contentsBeforeEdit: l?.join(`
`) ?? ""
            })
          }, s = {
            case: HFn(n.tool),
            value: new ute({
              ...n.params,
              contentsAfterEdit: u?.join(`
`) ?? ""
            })
          };
          break;
        }
      case ct.READ_FILE_V2:
        {
          if (n.params && (s = {
            case: HFn(n.tool),
            value: n.params
          }), n.result && (r = {
            case: WFn(n.tool),
            value: n.result
          }), !n.params?.effectiveUri) break;
          const o = Ae.parse(n.params.effectiveUri);
          if (Gk_(o) && r) try {
            const a = {
                path: o.fsPath,
                uuid: zn(),
                dimension: {
                  width: 0,
                  height: 0
                },
                loadedAt: Date.now()
              },
              c = await z6n(a, () => {}, l => this._composerFileService.readFile({
                uri: l,
                composerData: i
              }));
            r.value = new JPe({
              ...r.value,
              images: [c]
            });
          } catch (a) {
            this._composerLogService.error("[oalToolPopulationService] Error generating image protos:", a);
          }
          break;
        }
      default:
        {
          n.tool === ct.ASK_QUESTION ? r = {
            case: "askQuestionResult",
            value: n.result instanceof dte ? n.result : new dte({
              answers: []
            })
          } : n.result && (r = {
            case: WFn(n.tool),
            value: n.result
          }), n.params && (s = {
            case: HFn(n.tool),
            value: n.params
          });
          break;
        }
    }
    return new sji({
      toolCallId: n.toolCallId,
      toolIndex: n.toolIndex,
      modelCallId: n.modelCallId,
      toolName: n.name,
      rawArgs: n.rawArgs,
      toolCall: new ohe({
        tool: n.tool,
        params: s,
        toolCallId: n.toolCallId,
        toolIndex: n.toolIndex,
        modelCallId: n.modelCallId,
        name: n.name
      }),
      result: new PR({
        tool: n.tool,
        result: r,
        toolCallId: n.toolCallId,
        toolIndex: n.toolIndex,
        modelCallId: n.modelCallId,
        attachments: n.attachments
      }),
      error: n.error
    });
  }
};
Nva = re([C(0, Qs), C(1, lae), C(2, pz), C(3, ei), C(4, gb)], Nva), un(tkm, Nva, 1), I(), Nu(), $I(), J$(), $u(), A_(), Fo(), ii(), we(), hi(), ga(), Ui(), Ir(), Qt(), eo(), GOo(), kd(), Mbe(), UTe(), MN(), rr(), El(), VD(), Gl(), Mn(), nt(), xu(), Xn(), Na(), bp(), em(), _$e(), srt(), JNe(), I1(), Dq(), Sc(), Np(), fv(), di(), ea(), eh(), vB(), mye(), H2(), $i(), Ks(), qE(), t9(), lL(), iT(), WR(), rg(), nZt(), X$o(), Ty(), cB(), ent(), vz(), upe(), oae(), If(), rl(), EC(), ine(), DA(), KKt(), p9(), WI(), I();
var J$S = {
  modelName: "default"
};
function eHS(e, t) {
  if (!t.modelNudgesEnabled || !t.modelDefaultSwitchOnNewChat) return;
  const n = e.modelName,
    i = n.includes(",") && n.split(",")[0]?.trim() || n;
  if (!(t.modelsWithNoDefaultSwitch.includes(i) || e.maxMode)) return {
    previousModel: n,
    modelToCheck: i
  };
}
function tHS(e, t) {
  if (!(e.saved === "default" || t.includes(e.saved))) return e.newChat === e.saved ? e.saved : void 0;
}
function nHS(e, t) {
  const n = e.modelName?.includes(",") ?? !1,
    i = (e.selectedModels?.length ?? 0) > 1;
  if (!n && !i) return e;
  const r = t.lastSingleModelPreference;
  let o = i ? e.selectedModels[0].modelId : e.modelName.split(",")[0]?.trim() || "default";
  r && r !== "default" ? t.availableModels.includes(r) && (o = r) : r === "default" && (o = "default");
  const a = e.selectedModels?.length ? [e.selectedModels.find(c => c.modelId === o) ?? e.selectedModels[0]] : void 0;
  return {
    ...e,
    modelName: o,
    selectedModels: a
  };
}
I();
async function iHS(e, t, n = 8) {
  const i = new Array(e.length);
  let r = 0;
  const s = Math.min(n, e.length),
    o = Array.from({
      length: s
    }, async () => {
      for (;;) {
        const a = r++;
        if (a >= e.length) return;
        i[a] = await t(e[a]);
      }
    });
  return await Promise.all(o), i;
}
async function rHS(e, t) {
  if (e.isDeleted) return {
    hasConflicts: !1,
    patchedContent: void 0,
    originalContent: void 0,
    finalContent: void 0
  };
  const n = e.isNew ? "" : await t.readWorkspaceContentForUndo(e.path),
    i = await t.gitContextService.generateAndApplyPatch(e.originalContent ?? "", e.finalContent ?? "", n),
    r = /^<<<<<<<\s/m.test(i) && /^=======$/m.test(i) && /^>>>>>>>\s/m.test(i),
    s = n,
    o = e.finalContent;
  return r ? {
    hasConflicts: !0,
    content: i,
    patchedContent: i,
    originalContent: s,
    finalContent: o
  } : {
    hasConflicts: !1,
    patchedContent: i,
    originalContent: s,
    finalContent: o
  };
}
async function sHS(e, t) {
  e.length > 0 && e.some(o => !o.isDeleted) && (await t.gitContextService.waitForGitContextProvider());
  const n = [],
    i = [];
  let r;
  e.some(o => o.isDeleted || o.isRenamed) && (r = await t.gitContextService.getGitDiff());
  const s = r?.map(o => o.to || o.from).filter(o => o !== void 0) || [];
  return await iHS(e, async o => {
    const a = o.path;
    if (o.isDeleted) {
      const c = await t.doesFileHaveLocalChanges(a, o.relativePath, s),
        l = await t.readWorkspaceContentForUndo(a);
      c ? (n.push({
        uri: a,
        isDeleted: !0,
        content: l
      }), i.push({
        uri: a,
        isDeleted: !0,
        isNew: !1,
        isRenamed: !1,
        hasConflicts: !0,
        originalContent: l,
        finalContent: ""
      })) : i.push({
        uri: a,
        isDeleted: !0,
        isNew: !1,
        isRenamed: !1,
        hasConflicts: !1,
        originalContent: l,
        finalContent: ""
      });
    } else if (o.isRenamed && o.renamedFromUri) {
      const c = o.renamedFromPath ?? "",
        l = await t.doesFileHaveLocalChanges(o.renamedFromUri, c, s),
        u = await t.readWorkspaceContentForUndo(o.renamedFromUri),
        h = await t.createPatchForFileWithoutComposer(o),
        p = l || h.hasConflicts;
      l && n.push({
        uri: o.renamedFromUri,
        isDeleted: !0,
        content: u
      }), h.hasConflicts && h.content && n.push({
        uri: a,
        content: h.content
      }), i.push({
        uri: a,
        patchedContent: h.patchedContent,
        originalContent: u,
        finalContent: h.finalContent,
        isDeleted: !1,
        isNew: !1,
        isRenamed: !0,
        renamedFromUri: o.renamedFromUri,
        hasConflicts: p
      });
    } else {
      const c = await t.createPatchForFileWithoutComposer(o);
      c.hasConflicts && c.content && n.push({
        uri: a,
        content: c.content
      }), i.push({
        uri: a,
        patchedContent: c.patchedContent,
        originalContent: c.originalContent,
        finalContent: c.finalContent,
        isDeleted: !1,
        isNew: o.isNew,
        isRenamed: !1,
        hasConflicts: c.hasConflicts
      });
    }
  }, 8), {
    filesWithConflicts: n,
    fileResults: i
  };
}
I();
function nkm(e) {
  return e.startLine === e.endLine ? `${e.file} (line ${e.startLine})` : `${e.file} (lines ${e.startLine}-${e.endLine})`;
}
function Ova(e, t) {
  if (t.length === 0) return e;
  const n = t.map(i => `- ${nkm(i)}`);
  return `${e}

Affected files:
${n.join(`
`)}`;
}
function oHS(e, t) {
  if (t.length === 0) return e;
  const n = t.map(i => `- ${nkm(i)}`);
  return `${e}

Related files (could not be opened):
${n.join(`
`)}
`;
}
Il(), ti(), zy(), Md(), uu(), ro(), gn(), xo(), t_(), aye(), wi(), Sn(), dn(), tr(), lo(), tc(), sd(), Vn(), Lk(), sE(), B0(), qZ(), Tp(), wo(), HZ(), jr(), Ul(), ep(), Nd(), Wit(), Vw(), Tu(), Dg(), pH(), tXh(), d0(), Yw(), e9(), S2(), uz(), Bte(), p$e(), cE(), I(), Il(), Md(), $u(), L1(), SFo();
function aHS(e) {
  return async t => {
    const i = await (await e.dashboardClient()).resolvePrCreationForge({
      repoUrl: t,
      teamId: e.getTeamId()
    });
    return {
      forge: i.forge === OVi.ORIGIN ? "origin" : "github",
      repoUrl: i.repoUrl || t,
      switched: i.switched
    };
  };
}
async function cHS(e) {
  const t = e.repoUrl?.trim(),
    n = t !== void 0 && Ujt(t) ? "origin" : "github";
  if (t === void 0 || t === "") return {
    forge: n,
    repoUrl: void 0,
    switched: !1
  };
  try {
    return (await e.resolveViaBackend(t)) ?? {
      forge: n,
      repoUrl: t,
      switched: !1
    };
  } catch {
    return {
      forge: n,
      repoUrl: t,
      switched: !1
    };
  }
}
function lHS(e) {
  const t = /^(?:https:\/\/)?github\.com\/([^/]+)\/([^/]+?)(?:\.git)?\/?$/.exec(e);
  return t ? `${t[1]}/${t[2]}` : void 0;
}
function uHS(e) {
  const t = e.repoUrl?.trim(),
    n = e.branchName?.trim(),
    i = e.baseBranch?.trim(),
    s = (e.forge ?? "github") === "origin",
    o = e.switchedFromRepoUrl?.trim() || void 0,
    a = s && t ? ICt(t) : void 0,
    c = o === void 0 ? void 0 : s ? a && `${a.owner}/${a.name}` : t && lHS(t),
    l = s ? c ? `origin pr create -R ${c}` : "origin pr create" : c ? `gh pr create -R ${c}` : "gh pr create",
    u = n && i && n === i ? "- You are on the default branch. Create a new branch first. Do not commit, push, or open a pull request directly from the default branch." : void 0,
    h = e.options?.draft === !0 ? `- Create the pull request as a draft. Prefer \`${l} --draft\` when creating a new pull request.` : e.options?.draft === !1 ? "- Create the pull request as ready for review (not draft). If an existing pull request is draft, mark it as ready." : "- Create the pull request as a draft unless there is a clear reason to mark it ready immediately.",
    p = e.options?.title ? `- Use this PR title: "${e.options.title}"` : "- Write a concise pull request title.",
    g = e.options?.body ? `- Use this PR body/description:
${e.options.body}` : "- Provide a complete pull request description/body.",
    f = s ? e.enablePrCreationForgeGuidance === !0 ? `- Create the pull request on Cursor Origin (Cursor's PR host \u2014 not the git remote named \`origin\`): use the \`origin\` CLI (e.g. \`${l}\` or \`${l} --draft\`) after pushing, or \`origin pr edit\` to update the existing change if one already exists for this branch.` : `- Create the pull request on Cursor's Origin forge: use the \`origin\` CLI (e.g. \`${l}\` or \`${l} --draft\`) after pushing, or \`origin pr edit\` to update the existing change if one already exists for this branch.` : `- Use the \`gh\` CLI (e.g. \`${l}\` or \`${l} --draft\`) to create the PR after pushing, or \`gh pr edit\` to update the existing PR if one already exists for this branch.`,
    v = e.enablePrCreationForgeGuidance === !0 ? s ? "- Prefer `origin` over `gt`. If you use `gt`, you MUST pass `--origin` so the PR is created on Origin, not GitHub." : "- Prefer `gh` over `gt`. If you use `gt`, you MUST pass `--github` so the PR is created on GitHub, not Origin." : void 0,
    b = o ? s ? `- The local git remote (${o}) is the GitHub side of a mirrored repository; pull requests for it are created on Origin. Push to the existing remote as usual. The branch mirrors to Origin shortly after the push \u2014 if \`origin\` cannot find the branch yet, wait briefly and retry rather than creating the PR with \`gh\`.${c ? ` Always pass the repository explicitly (\`${l}\`); do not let \`origin\` infer it from the GitHub remote.` : ""}` : `- The local git remote (${o}) is the Origin side of a mirrored repository; pull requests for it are created on GitHub. Push to the existing remote as usual. The branch mirrors to GitHub shortly after the push \u2014 if \`gh\` cannot find the branch yet, wait briefly and retry rather than creating the PR with \`origin\`.${c ? ` Always pass the repository explicitly (\`${l}\`); do not let \`gh\` infer it from the Origin remote.` : ""}` : void 0,
    y = t ? `Repository: ${t}` : "Repository: (discover via `git remote get-url origin`)",
    w = i ? `Base branch: ${i}` : s ? "Base branch: (use the repository default branch \u2014 `origin pr create` defaults to it)" : "Base branch: (use the repository default branch \u2014 discover via `gh repo view --json defaultBranchRef -q .defaultBranchRef.name`)",
    E = n ? `Head branch: ${n}` : "Head branch: (use `git rev-parse --abbrev-ref HEAD`)";
  return ["Create or update a pull request for this branch.", ...(u ? [u] : []), "- Commit and push any intended changes before creating the pull request.", f, ...(v ? [v] : []), ...(b ? [b] : []), "- Do not stop after committing or pushing; finish by creating or updating the pull request.", "- If the CLI needed to create the pull request is not installed or not signed in, stop after pushing and give the user a compare link instead.", p, g, h, "- Before creating the pull request, check for a PR template (for example PULL_REQUEST_TEMPLATE.md, .github/PULL_REQUEST_TEMPLATE.md, or PULL_REQUEST_TEMPLATE/*.md) and use it if one exists.", "", y, w, E].join(`
`);
}
async function dHS(e) {
  await e.submitMessage(uHS({
    repoUrl: e.repoUrl,
    branchName: e.branchName,
    baseBranch: e.baseBranch,
    options: e.options,
    forge: e.forge,
    enablePrCreationForgeGuidance: e.enablePrCreationForgeGuidance,
    switchedFromRepoUrl: e.switchedFromRepoUrl
  }), {
    simulatedMsgReason: Jp.DIFF_TAB_CREATE_PR
  }), e.startPrBurst?.();
}
QG(), wor(), F9n(), KYt(), T8(), HNe(), Lit(), ZG(), wF(), I(), Il();
function hHS(e) {
  return cGv(e) ?? "cursor/";
}
CC(), I(), ti(), zy(), Nu(), uu(), ga(), dTt(), umo();
var Kzn = "New chat",
  CGe = 5;
function pHS() {
  let e = 0;
  return {
    next() {
      return e += 1, e;
    },
    isLatest(t) {
      return t === e;
    }
  };
}
async function mHS(e, t) {
  const n = e.getComposerData(t);
  if (n === void 0) return Kzn;
  const i = n.fullConversationHeadersOnly ?? [],
    r = i.length === 0 ? [] : [...xl(i)],
    s = gHS(r),
    {
      bodies: o
    } = await CKt(e, t, s),
    a = xl(n.conversationMap);
  return fHS(n, r, c => {
    const l = a[c];
    return l?.isPlaceholder === !0 ? o.get(c) : l ?? o.get(c);
  });
}
function gHS(e) {
  const t = [],
    n = [];
  let i, r;
  for (let o = e.length - 1; o >= 0; o--) {
    const a = e[o];
    i === void 0 && a.type === kr.AI && (i = a.bubbleId), r === void 0 && a.type === kr.HUMAN && (r = a.bubbleId);
    const c = a.grouping?.toolFormerTool;
    if (t.length < CGe && (c === ct.EDIT_FILE || c === ct.EDIT_FILE_V2) ? t.push(a.bubbleId) : n.length < CGe && (c === ct.READ_FILE || c === ct.READ_FILE_V2) && n.push(a.bubbleId), t.length >= CGe && n.length >= CGe && i !== void 0 && r !== void 0) break;
  }
  const s = new Set();
  for (const o of t.reverse()) s.add(o);
  for (const o of n.reverse()) s.add(o);
  return i !== void 0 && s.add(i), r !== void 0 && s.add(r), [...s];
}
function fHS(e, t, n) {
  const r = [];
  try {
    yr(() => {
      for (let o = t.length - 1; o >= 0 && r.length < CGe; o--) {
        const a = t[o].bubbleId,
          l = n(a)?.toolFormerData;
        if (l) {
          if (l.tool === ct.EDIT_FILE) {
            const u = l?.params?.relativeWorkspacePath;
            u && dnn(r, u);
          } else if (l.tool === ct.EDIT_FILE_V2) {
            const u = l?.params?.relativeWorkspacePath;
            u && dnn(r, u);
          }
        }
      }
    });
  } catch {}
  if (r.length === 0) try {
    if (e.isNAL) {
      const o = e.conversationState.fileStatesV2;
      for (const a in o) {
        if (r.length >= CGe) break;
        dnn(r, a);
      }
    } else {
      const o = Object.keys(e.codeBlockData || {});
      for (const a of o) {
        if (r.length >= CGe) break;
        const c = e.codeBlockData[a];
        c && Object.keys(c).length > 0 && dnn(r, a);
      }
    }
  } catch {}
  if (r.length > 0) return "Edited " + ikm(r).join(", ");
  const s = [];
  try {
    yr(() => {
      for (let o = t.length - 1; o >= 0 && s.length < CGe; o--) {
        const a = t[o].bubbleId,
          l = n(a)?.toolFormerData;
        if (l) {
          if (l.tool === ct.READ_FILE) {
            const u = l?.params?.relativeWorkspacePath;
            u && dnn(s, u);
          } else if (l.tool === ct.READ_FILE_V2) {
            const u = l?.params?.targetFile;
            u && dnn(s, u);
          }
        }
      }
    });
  } catch {}
  if (s.length > 0) return "Read " + ikm(s).join(", ");
  try {
    const o = e.context?.fileSelections ?? [];
    if (o.length > 0) {
      const a = [];
      for (const c of o) {
        const l = c?.uri?.path;
        if (l && a.push(du(l)), a.length >= CGe) break;
      }
      if (a.length > 0) return "Read " + a.join(", ");
    }
  } catch {}
  return yr(() => {
    for (let o = t.length - 1; o >= 0; o--) {
      const a = t[o];
      if (a.type === kr.AI) {
        const c = Uzi(n(a.bubbleId)?.text, 60);
        if (c !== void 0) return c;
      }
    }
    for (let o = t.length - 1; o >= 0; o--) {
      const a = t[o];
      if (a.type === kr.HUMAN) {
        const c = Uzi(n(a.bubbleId)?.text, 60);
        if (c !== void 0) return c;
      }
    }
    return Kzn;
  });
}
function dnn(e, t) {
  e.includes(t) || e.push(t);
}
function ikm(e) {
  return e.map(t => du(t));
}
qit(), c0();