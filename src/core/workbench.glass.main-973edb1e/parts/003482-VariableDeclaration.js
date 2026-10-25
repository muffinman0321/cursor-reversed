var _Ki = class extends at {
  constructor(t, e, n, i, r) {
    super(), this.adminSettingsService = t, this.cursorAuthenticationService = e, this.composerModesService = n, this.reactiveStorageService = i, this.appliedByTeam = this._register(tp(r, "appliedAutoReviewRunModeResetByTeam")), this._register(this.adminSettingsService.onDidChange(() => this.tryApply())), this._register(this.reactiveStorageService.onChangeEffectManuallyDisposed({
      deps: [() => this.composerModesService.canUseModeSmartAutoMode(), () => this.composerModesService.getMode("agent") !== void 0],
      onChange: () => this.tryApply()
    })), this.tryApply();
  }
  tryApply() {
    const t = this.cursorAuthenticationService.getTeamId();
    if (t === void 0) return;
    const e = String(t),
      n = this.appliedByTeam.get(),
      i = this.composerModesService.getMode("agent"),
      r = IoI({
        serverIssuedAtMs: this.adminSettingsService.getAutoReviewRunModeResetIssuedAtMsForCurrentIdentity(),
        appliedIssuedAtMs: n[e],
        smartAutoUsable: this.composerModesService.canUseModeSmartAutoMode(),
        current: i === void 0 ? void 0 : {
          autoRun: i.autoRun,
          fullAutoRun: i.fullAutoRun ?? !1,
          smartModeAutoRun: i.smartModeAutoRun ?? !1
        }
      });
    r.kind !== "noop" && (r.kind === "apply" && (this.composerModesService.setModeAutoRun("agent", !0), this.composerModesService.setModeFullAutoRun("agent", !1), this.composerModesService.setModeSmartModeAutoRun("agent", !0)), this.appliedByTeam.set({
      ...n,
      [e]: r.issuedAtMs
    }, void 0, void 0));
  }
};
_Ki.ID = "composer.autoReviewRunModeReset", _Ki = Ae([F(0, fb), F(1, ts), F(2, hk), F(3, ia), F(4, yi)], _Ki), Wo(_Ki.ID, _Ki, Ho.AfterRestored), E(), kt(), Ve(), Un(), wr(), Sn(), ta(), Gl(), ju(), og(), Lu(), fT(), BRi(), Hl(), eTe(), Tie(), LC(), cI();
var NRb = Qn("oalToolPopulationService");
function xoI(t) {
  const e = [];
  for (const n of t) {
    const i = e[e.length - 1];
    n.type === qr.AI && n.toolResults.length > 0 && i !== void 0 && i.toolResults.length > 0 && i.toolResults[0].modelCallId === n.toolResults[0].modelCallId && i.toolResults[0].modelCallId !== void 0 && i.toolResults[0].modelCallId !== "" ? (i.toolResults.push(...n.toolResults), i.toolResults.sort((r, s) => r.toolIndex - s.toolIndex)) : e.push(n);
  }
  return e;
}
var JGc = class extends at {
  constructor(t, e, n, i, r) {
    super(), this._composerDataService = t, this._composerCodeBlockService = e, this._composerFileService = n, this._workspaceContextService = i, this._composerLogService = r;
  }
  async populateToolResultsForShare(t, e) {
    return xoI(await Promise.all(t.map(async n => {
      if (n.type !== qr.AI) return n;
      if (n.capabilityType !== lo.TOOL_FORMER) return !n.suggestedCodeBlocks || n.suggestedCodeBlocks.length === 0 ? {
        ...n,
        suggestedCodeBlocks: n.codeBlocks?.filter(r => r.uri !== void 0).map(r => ({
          relativeWorkspacePath: this._workspaceContextService.asRelativePath(r.uri)
        })) ?? []
      } : n;
      const i = await this._populateToolResult(n, e);
      return {
        ...n,
        toolResults: i ? [i] : [],
        suggestedCodeBlocks: n.codeBlocks?.filter(r => r.uri !== void 0).map(r => ({
          relativeWorkspacePath: this._workspaceContextService.asRelativePath(r.uri)
        })) ?? []
      };
    })));
  }
  async _populateToolResult(t, e) {
    const n = t.toolFormerData;
    if (!n) return;
    const i = this._composerDataService.getComposerData(e);
    let r, s;
    switch (n.tool) {
      case St.EDIT_FILE_V2:
        {
          if (!n.result || !n.params || !n.additionalData?.codeblockId) {
            r = {
              case: bTi(n.tool),
              value: n.result
            }, s = {
              case: _Ti(n.tool),
              value: n.params
            };
            break;
          }
          const o = n.additionalData.codeblockId;
          let a = this._workspaceContextService.resolveRelativePath(n.params.relativeWorkspacePath);
          const l = this._composerDataService.getComposerData(e);
          l?.gitWorktree && (a = st.parse(MT(l.gitWorktree.worktreePath, a.path)));
          const c = await this._composerCodeBlockService.getCodeBlockOriginalModelLines(e, a, o),
            u = await this._composerCodeBlockService.getCodeBlockNewModelLines(e, a, o);
          r = {
            case: bTi(n.tool),
            value: new U$e({
              ...n.result,
              contentsBeforeEdit: c?.join(`
`) ?? ""
            })
          }, s = {
            case: _Ti(n.tool),
            value: new zde({
              ...n.params,
              contentsAfterEdit: u?.join(`
`) ?? ""
            })
          };
          break;
        }
      case St.READ_FILE_V2:
        {
          if (n.params && (s = {
            case: _Ti(n.tool),
            value: n.params
          }), n.result && (r = {
            case: bTi(n.tool),
            value: n.result
          }), !n.params?.effectiveUri) break;
          const o = st.parse(n.params.effectiveUri);
          if (vzk(o) && r) try {
            const a = {
                path: o.fsPath,
                uuid: xi(),
                dimension: {
                  width: 0,
                  height: 0
                },
                loadedAt: Date.now()
              },
              l = await FRi(a, () => {}, c => this._composerFileService.readFile({
                uri: c,
                composerData: i
              }));
            r.value = new j$e({
              ...r.value,
              images: [l]
            });
          } catch (a) {
            this._composerLogService.error("[oalToolPopulationService] Error generating image protos:", a);
          }
          break;
        }
      default:
        {
          n.tool === St.ASK_QUESTION ? r = {
            case: "askQuestionResult",
            value: n.result instanceof Vde ? n.result : new Vde({
              answers: []
            })
          } : n.result && (r = {
            case: bTi(n.tool),
            value: n.result
          }), n.params && (s = {
            case: _Ti(n.tool),
            value: n.params
          });
          break;
        }
    }
    return new aEr({
      toolCallId: n.toolCallId,
      toolIndex: n.toolIndex,
      modelCallId: n.modelCallId,
      toolName: n.name,
      rawArgs: n.rawArgs,
      toolCall: new Gke({
        tool: n.tool,
        params: s,
        toolCallId: n.toolCallId,
        toolIndex: n.toolIndex,
        modelCallId: n.modelCallId,
        name: n.name
      }),
      result: new O3({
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
JGc = Ae([F(0, no), F(1, Gbe), F(2, xG), F(3, kr), F(4, ES)], JGc), Cn(NRb, JGc, 1), E(), ju(), aI(), _z(), Mu(), mp(), za(), bi(), Ve(), Yi(), Gl(), Rr(), Eo(), Sn(), ta(), ekl(), lf(), yPe(), wPe(), U4(), Js(), Vp(), NB(), Ep(), Un(), kt(), Xf(), Xi(), Ja(), sb(), jm(), xie(), sVe(), xS(), Jy(), pZ(), _a(), Ef(), g_(), wr(), Ss(), jc(), NA(), cMe(), x2(), $o(), bs(), uI(), sU(), IM(), BT(), OE(), xv(), $Xt(), wUl(), g1(), FB(), mTt(), PJ(), eTe(), Zpe(), Vg(), Hl(), iS(), Tie(), ME(), cIt(), t7(), C2(), g0v(), qOn(), E();
async function AoI(t, e, n = 8) {
  const i = new Array(t.length);
  let r = 0;
  const s = Math.min(n, t.length),
    o = Array.from({
      length: s
    }, async () => {
      for (;;) {
        const a = r++;
        if (a >= t.length) return;
        i[a] = await e(t[a]);
      }
    });
  return await Promise.all(o), i;
}
async function RoI(t, e) {
  if (t.isDeleted) return {
    hasConflicts: !1,
    patchedContent: void 0,
    originalContent: void 0,
    finalContent: void 0
  };
  const n = t.isNew ? "" : await e.readWorkspaceContentForUndo(t.path),
    i = await e.gitContextService.generateAndApplyPatch(t.originalContent ?? "", t.finalContent ?? "", n),
    r = /^<<<<<<<\s/m.test(i) && /^=======$/m.test(i) && /^>>>>>>>\s/m.test(i),
    s = n,
    o = t.finalContent;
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
async function PoI(t, e) {
  t.length > 0 && t.some(o => !o.isDeleted) && (await e.gitContextService.waitForGitContextProvider());
  const n = [],
    i = [];
  let r;
  t.some(o => o.isDeleted || o.isRenamed) && (r = await e.gitContextService.getGitDiff());
  const s = r?.map(o => o.to || o.from).filter(o => o !== void 0) || [];
  return await AoI(t, async o => {
    const a = o.path;
    if (o.isDeleted) {
      const l = await e.doesFileHaveLocalChanges(a, o.relativePath, s),
        c = await e.readWorkspaceContentForUndo(a);
      l ? (n.push({
        uri: a,
        isDeleted: !0,
        content: c
      }), i.push({
        uri: a,
        isDeleted: !0,
        isNew: !1,
        isRenamed: !1,
        hasConflicts: !0,
        originalContent: c,
        finalContent: ""
      })) : i.push({
        uri: a,
        isDeleted: !0,
        isNew: !1,
        isRenamed: !1,
        hasConflicts: !1,
        originalContent: c,
        finalContent: ""
      });
    } else if (o.isRenamed && o.renamedFromUri) {
      const l = o.renamedFromPath ?? "",
        c = await e.doesFileHaveLocalChanges(o.renamedFromUri, l, s),
        u = await e.readWorkspaceContentForUndo(o.renamedFromUri),
        d = await e.createPatchForFileWithoutComposer(o),
        h = c || d.hasConflicts;
      c && n.push({
        uri: o.renamedFromUri,
        isDeleted: !0,
        content: u
      }), d.hasConflicts && d.content && n.push({
        uri: a,
        content: d.content
      }), i.push({
        uri: a,
        patchedContent: d.patchedContent,
        originalContent: u,
        finalContent: d.finalContent,
        isDeleted: !1,
        isNew: !1,
        isRenamed: !0,
        renamedFromUri: o.renamedFromUri,
        hasConflicts: h
      });
    } else {
      const l = await e.createPatchForFileWithoutComposer(o);
      l.hasConflicts && l.content && n.push({
        uri: a,
        content: l.content
      }), i.push({
        uri: a,
        patchedContent: l.patchedContent,
        originalContent: l.originalContent,
        finalContent: l.finalContent,
        isDeleted: !1,
        isNew: o.isNew,
        isRenamed: !1,
        hasConflicts: l.hasConflicts
      });
    }
  }, 8), {
    filesWithConflicts: n,
    fileResults: i
  };
}
E();
function LRb(t) {
  return t.startLine === t.endLine ? `${t.file} (line ${t.startLine})` : `${t.file} (lines ${t.startLine}-${t.endLine})`;
}
function eqc(t, e) {
  if (e.length === 0) return t;
  const n = e.map(i => `- ${LRb(i)}`);
  return `${t}

Affected files:
${n.join(`
`)}`;
}
function MoI(t, e) {
  if (e.length === 0) return t;
  const n = e.map(i => `- ${LRb(i)}`);
  return `${t}

Related files (could not be opened):
${n.join(`
`)}
`;
}
zo(), _i(), D1(), Su(), Lu(), Ns(), Xn(), ba(), yy(), eMe(), ds(), ur(), Vi(), Gs(), kc(), Gu(), wu(), er(), Zw(), s_(), j1(), DV(), rp(), uAt(), Rs(), ble(), ao(), bd(), Iv(), jp(), B4e(), qf(), sh(), y_(), FO(), APi(), Bh(), zd(), jB(), ID(), ple(), _J(), flt(), gL(), Ime(), E(), zo(), Su(), Mu(), Ug(), ofs();
function DoI(t) {
  const e = new aa(t.pullRequestState.value),
    n = t.pullRequestState.onChange(i => {
      if (!Mp.isResolved(i)) return;
      const r = e.value,
        s = Mp.isResolved(r) ? r.value?.prUrl?.trim() : void 0,
        o = Mp.isResolved(i) ? i.value?.prUrl?.trim() : void 0;
      s && !o || Mp.isResolved(r) && Mp.isResolved(i) && sfs(r.value, i.value) || e.set(i);
    });
  return {
    pullRequestState: e,
    dispose: () => {
      n.dispose(), t.dispose();
    }
  };
}
function ORb(t) {
  return async e => {
    const i = await (await t.dashboardClient()).resolvePrCreationForge({
      repoUrl: e,
      teamId: t.getTeamId()
    });
    return {
      forge: i.forge === BZr.ORIGIN ? "origin" : "github",
      repoUrl: i.repoUrl || e,
      switched: i.switched
    };
  };
}
async function FRb(t) {
  const e = t.repoUrl?.trim(),
    n = e !== void 0 && ube(e) ? "origin" : "github";
  if (e === void 0 || e === "") return {
    forge: n,
    repoUrl: void 0,
    switched: !1
  };
  try {
    return (await t.resolveViaBackend(e)) ?? {
      forge: n,
      repoUrl: e,
      switched: !1
    };
  } catch {
    return {
      forge: n,
      repoUrl: e,
      switched: !1
    };
  }
}
function NoI(t) {
  const e = /^(?:https:\/\/)?github\.com\/([^/]+)\/([^/]+?)(?:\.git)?\/?$/.exec(t);
  return e ? `${e[1]}/${e[2]}` : void 0;
}
function LoI(t) {
  const e = t.repoUrl?.trim(),
    n = t.branchName?.trim(),
    i = t.baseBranch?.trim(),
    s = (t.forge ?? "github") === "origin",
    o = t.switchedFromRepoUrl?.trim() || void 0,
    a = s && e ? bpe(e) : void 0,
    l = o === void 0 ? void 0 : s ? a && `${a.owner}/${a.name}` : e && NoI(e),
    c = s ? l ? `origin pr create -R ${l}` : "origin pr create" : l ? `gh pr create -R ${l}` : "gh pr create",
    u = n && i && n === i ? "- You are on the default branch. Create a new branch first. Do not commit, push, or open a pull request directly from the default branch." : void 0,
    d = t.options?.draft === !0 ? `- Create the pull request as a draft. Prefer \`${c} --draft\` when creating a new pull request.` : t.options?.draft === !1 ? "- Create the pull request as ready for review (not draft). If an existing pull request is draft, mark it as ready." : "- Create the pull request as a draft unless there is a clear reason to mark it ready immediately.",
    h = t.options?.title ? `- Use this PR title: "${t.options.title}"` : "- Write a concise pull request title.",
    p = t.options?.body ? `- Use this PR body/description:
${t.options.body}` : "- Provide a complete pull request description/body.",
    f = s ? t.enablePrCreationForgeGuidance === !0 ? `- Create the pull request on Cursor Origin (Cursor's PR host \u2014 not the git remote named \`origin\`): use the \`origin\` CLI (e.g. \`${c}\` or \`${c} --draft\`) after pushing, or \`origin pr edit\` to update the existing change if one already exists for this branch.` : `- Create the pull request on Cursor's Origin forge: use the \`origin\` CLI (e.g. \`${c}\` or \`${c} --draft\`) after pushing, or \`origin pr edit\` to update the existing change if one already exists for this branch.` : `- Use the \`gh\` CLI (e.g. \`${c}\` or \`${c} --draft\`) to create the PR after pushing, or \`gh pr edit\` to update the existing PR if one already exists for this branch.`,
    g = t.enablePrCreationForgeGuidance === !0 ? s ? "- Prefer `origin` over `gt`. If you use `gt`, you MUST pass `--origin` so the PR is created on Origin, not GitHub." : "- Prefer `gh` over `gt`. If you use `gt`, you MUST pass `--github` so the PR is created on GitHub, not Origin." : void 0,
    _ = o ? s ? `- The local git remote (${o}) is the GitHub side of a mirrored repository; pull requests for it are created on Origin. Push to the existing remote as usual. The branch mirrors to Origin shortly after the push \u2014 if \`origin\` cannot find the branch yet, wait briefly and retry rather than creating the PR with \`gh\`.${l ? ` Always pass the repository explicitly (\`${c}\`); do not let \`origin\` infer it from the GitHub remote.` : ""}` : `- The local git remote (${o}) is the Origin side of a mirrored repository; pull requests for it are created on GitHub. Push to the existing remote as usual. The branch mirrors to GitHub shortly after the push \u2014 if \`gh\` cannot find the branch yet, wait briefly and retry rather than creating the PR with \`origin\`.${l ? ` Always pass the repository explicitly (\`${c}\`); do not let \`gh\` infer it from the Origin remote.` : ""}` : void 0,
    b = e ? `Repository: ${e}` : "Repository: (discover via `git remote get-url origin`)",
    y = i ? `Base branch: ${i}` : s ? "Base branch: (use the repository default branch \u2014 `origin pr create` defaults to it)" : "Base branch: (use the repository default branch \u2014 discover via `gh repo view --json defaultBranchRef -q .defaultBranchRef.name`)",
    S = n ? `Head branch: ${n}` : "Head branch: (use `git rev-parse --abbrev-ref HEAD`)";
  return ["Create or update a pull request for this branch.", ...(u ? [u] : []), "- Commit and push any intended changes before creating the pull request.", f, ...(g ? [g] : []), ...(_ ? [_] : []), "- Do not stop after committing or pushing; finish by creating or updating the pull request.", "- If the CLI needed to create the pull request is not installed or not signed in, stop after pushing and give the user a compare link instead.", h, p, d, "- Before creating the pull request, check for a PR template (for example PULL_REQUEST_TEMPLATE.md, .github/PULL_REQUEST_TEMPLATE.md, or PULL_REQUEST_TEMPLATE/*.md) and use it if one exists.", "", b, y, S].join(`
`);
}
async function BRb(t) {
  await t.submitMessage(LoI({
    repoUrl: t.repoUrl,
    branchName: t.branchName,
    baseBranch: t.baseBranch,
    options: t.options,
    forge: t.forge,
    enablePrCreationForgeGuidance: t.enablePrCreationForgeGuidance,
    switchedFromRepoUrl: t.switchedFromRepoUrl
  }), {
    simulatedMsgReason: Ou.DIFF_TAB_CREATE_PR
  }), t.startPrBurst?.();
}
function tqc(t) {
  t.cancelPrBurst(t.agentId), t.abortChat();
}
gv(), wms(), kAi(), eXt(), F4(), Fze(), sMe(), AF(), BB(), IZl(), LC(), E(), _i(), D1(), ju(), Lu(), Gl(), ZEt(), _ts();
var bKi = "New chat",
  Xpt = 5;
function OoI() {
  let t = 0;
  return {
    next() {
      return t += 1, t;
    },
    isLatest(e) {
      return e === t;
    }
  };
}
async function FoI(t, e) {
  const n = t.getComposerData(e);
  if (n === void 0) return bKi;
  const i = n.fullConversationHeadersOnly ?? [],
    r = i.length === 0 ? [] : [...Jc(i)],
    s = BoI(r),
    {
      bodies: o
    } = await oYt(t, e, s),
    a = Jc(n.conversationMap);
  return UoI(n, r, l => {
    const c = a[l];
    return c?.isPlaceholder === !0 ? o.get(l) : c ?? o.get(l);
  });
}
function BoI(t) {
  const e = [],
    n = [];
  let i, r;
  for (let o = t.length - 1; o >= 0; o--) {
    const a = t[o];
    i === void 0 && a.type === qr.AI && (i = a.bubbleId), r === void 0 && a.type === qr.HUMAN && (r = a.bubbleId);
    const l = a.grouping?.toolFormerTool;
    if (e.length < Xpt && (l === St.EDIT_FILE || l === St.EDIT_FILE_V2) ? e.push(a.bubbleId) : n.length < Xpt && (l === St.READ_FILE || l === St.READ_FILE_V2) && n.push(a.bubbleId), e.length >= Xpt && n.length >= Xpt && i !== void 0 && r !== void 0) break;
  }
  const s = new Set();
  for (const o of e.reverse()) s.add(o);
  for (const o of n.reverse()) s.add(o);
  return i !== void 0 && s.add(i), r !== void 0 && s.add(r), [...s];
}
function UoI(t, e, n) {
  const r = [];
  try {
    ws(() => {
      for (let o = e.length - 1; o >= 0 && r.length < Xpt; o--) {
        const a = e[o].bubbleId,
          c = n(a)?.toolFormerData;
        if (c) {
          if (c.tool === St.EDIT_FILE) {
            const u = c?.params?.relativeWorkspacePath;
            u && pjn(r, u);
          } else if (c.tool === St.EDIT_FILE_V2) {
            const u = c?.params?.relativeWorkspacePath;
            u && pjn(r, u);
          }
        }
      }
    });
  } catch {}
  if (r.length === 0) try {
    if (t.isNAL) {
      const o = t.conversationState.fileStatesV2;
      for (const a in o) {
        if (r.length >= Xpt) break;
        pjn(r, a);
      }
    } else {
      const o = Object.keys(t.codeBlockData || {});
      for (const a of o) {
        if (r.length >= Xpt) break;
        const l = t.codeBlockData[a];
        l && Object.keys(l).length > 0 && pjn(r, a);
      }
    }
  } catch {}
  if (r.length > 0) return "Edited " + URb(r).join(", ");
  const s = [];
  try {
    ws(() => {
      for (let o = e.length - 1; o >= 0 && s.length < Xpt; o--) {
        const a = e[o].bubbleId,
          c = n(a)?.toolFormerData;
        if (c) {
          if (c.tool === St.READ_FILE) {
            const u = c?.params?.relativeWorkspacePath;
            u && pjn(s, u);
          } else if (c.tool === St.READ_FILE_V2) {
            const u = c?.params?.targetFile;
            u && pjn(s, u);
          }
        }
      }
    });
  } catch {}
  if (s.length > 0) return "Read " + URb(s).join(", ");
  try {
    const o = t.context?.fileSelections ?? [];
    if (o.length > 0) {
      const a = [];
      for (const l of o) {
        const c = l?.uri?.path;
        if (c && a.push(Yu(c)), a.length >= Xpt) break;
      }
      if (a.length > 0) return "Read " + a.join(", ");
    }
  } catch {}
  return ws(() => {
    for (let o = e.length - 1; o >= 0; o--) {
      const a = e[o];
      if (a.type === qr.AI) {
        const l = VCi(n(a.bubbleId)?.text, 60);
        if (l !== void 0) return l;
      }
    }
    for (let o = e.length - 1; o >= 0; o--) {
      const a = e[o];
      if (a.type === qr.HUMAN) {
        const l = VCi(n(a.bubbleId)?.text, 60);
        if (l !== void 0) return l;
      }
    }
    return bKi;
  });
}
function pjn(t, e) {
  t.includes(e) || t.push(e);
}
function URb(t) {
  return t.map(e => Yu(e));
}
$4e(), cI();