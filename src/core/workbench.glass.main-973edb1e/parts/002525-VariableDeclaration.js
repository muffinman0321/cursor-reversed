var Mme,
  BKe,
  XO,
  uFi = L({
    "ReviewChangesResource.js"() {
      "use strict";

      E(), ba(), Ve(), Qc(), Sn(), aqt(), lfw(), w3i(), hfw(), WVl(), Mme = class $hy extends BDn {
        constructor(e) {
          if (super(e.originalUri, e.modifiedUri, e.goToFileUri, e.contextKeys, e.status, e.originalContents, e.modifiedContents), this.type = "skeleton", this.args = e, e.linesAdded !== void 0 && e.linesRemoved !== void 0) this.linesAdded = e.linesAdded, this.linesRemoved = e.linesRemoved;else {
            const i = pfw(e.originalContents, e.modifiedContents);
            this.linesAdded = i.linesAdded, this.linesRemoved = i.linesRemoved;
          }
          this.skipInlineDiffSync = e.skipInlineDiffSync ?? !1, this.skipLineCounts = e.skipLineCounts ?? !1, this.renamedFromPath = e.renamedFromPath;
        }
        getKey() {
          return JSON.stringify([this.modifiedUri?.toString(), this.originalUri?.toString()]);
        }
        static revive(e, n, i) {
          const r = e.originalUri ? st.revive(e.originalUri) : void 0,
            s = e.modifiedUri ? st.revive(e.modifiedUri) : void 0,
            o = e.goToFileUri ? st.revive(e.goToFileUri) : void 0,
            a = {
              instantiationService: n,
              composerTextModelService: i,
              originalUri: r,
              modifiedUri: s,
              goToFileUri: o,
              contextKeys: e.contextKeys,
              status: e.status,
              originalContents: e.originalContents,
              modifiedContents: e.modifiedContents,
              linesAdded: e.linesAdded,
              linesRemoved: e.linesRemoved,
              skipLineCounts: e.skipLineCounts,
              renamedFromPath: e.renamedFromPath
            };
          return new $hy(a);
        }
      }, BKe = class Gir extends BDn {
        constructor(e) {
          super(e.originalUri, e.modifiedUri, e.goToFileUri, e.contextKeys, e.status, e.originalContents, e.modifiedContents), this.type = "resource", this._textModelDisposables = new Pt(), this.args = e, this.instantiationService = e.instantiationService, this.composerTextModelService = e.composerTextModelService, this.skipInlineDiffSync = e.skipInlineDiffSync ?? !1, this._skipLineCounts = e.skipLineCounts === !0 && e.linesAdded !== void 0 && e.linesRemoved !== void 0, this._linesAdded = Sc("ReviewChangesResource.linesAdded", 0), this.linesAdded = this._linesAdded, this._linesRemoved = Sc("ReviewChangesResource.linesRemoved", 0), this.linesRemoved = this._linesRemoved, e.linesAdded !== void 0 && e.linesRemoved !== void 0 && (this._linesAdded.set(e.linesAdded, void 0), this._linesRemoved.set(e.linesRemoved, void 0)), this._comments = Sc("ReviewChangesResource.comments", []), this.comments = this._comments, this.hydrate();
        }
        static hydrateSkeleton(e) {
          const n = e.args;
          return new Gir(n);
        }
        static generateScheme(e) {
          const n = this.computeStableHash(e);
          return `${H0r}-${n}-anysphere`;
        }
        static computeStableHash(e) {
          const n = this._hashCache.get(e);
          if (n !== void 0) return this._hashCache.delete(e), this._hashCache.set(e, n), n;
          let i = 2166136261;
          const r = (a, l) => {
            for (let c = a; c < l; c++) i ^= e.charCodeAt(c), i += (i << 1) + (i << 4) + (i << 7) + (i << 8) + (i << 24);
          };
          if (e.length <= Gir.STABLE_HASH_SAMPLE_LIMIT) r(0, e.length);else {
            const a = Gir.STABLE_HASH_SAMPLE_WINDOWS,
              l = Math.floor(Gir.STABLE_HASH_SAMPLE_LIMIT / a),
              c = (e.length - l) / (a - 1);
            for (let u = 0; u < a; u++) {
              const d = Math.round(u * c);
              r(d, Math.min(d + l, e.length));
            }
            for (let u = e.length; u > 0; u = Math.floor(u / 256)) i ^= u & 255, i += (i << 1) + (i << 4) + (i << 7) + (i << 8) + (i << 24);
          }
          const o = (i >>> 0).toString(16).padStart(8, "0");
          if (e.length <= this._hashCacheMaxKeyUnits) for (this._hashCache.set(e, o), this._hashCacheUnits += e.length; this._hashCache.size > this._hashCacheMaxEntries || this._hashCacheUnits > this._hashCacheMaxUnits;) {
            const a = this._hashCache.keys().next();
            if (a.done) break;
            this._hashCache.delete(a.value), this._hashCacheUnits -= a.value.length;
          }
          return o;
        }
        getSkeleton() {
          return new Mme(this.args);
        }
        hydrate() {
          this.originalUri && this._registerURI(this.originalUri, "original"), this.modifiedUri && this._registerURI(this.modifiedUri, "modified"), Promise.all([this.originalModel, this.modifiedModel]).then(([e, n]) => {
            this._updateCounts();
          });
        }
        _registerURI(e, n) {
          const i = e.scheme,
            r = n === "original" ? this.originalContents : this.modifiedContents;
          if ((i.startsWith(H0r) || i === "untitled") && r !== void 0) {
            const a = this.instantiationService.createInstance(uAs, r),
              l = this.composerTextModelService.registerTextModelContentProvider(i, a);
            this._textModelDisposables.add(l);
          }
          const o = this.composerTextModelService.createModelReference(e, void 0).then(async a => this._textModelDisposables.isDisposed ? (a.dispose(), a) : (this._textModelDisposables.add(a), this._textModelDisposables.add(a.object.textEditorModel.onDidChangeContent(() => {
            this._updateCounts();
          })), a));
          n === "original" ? this.originalModel = o : this.modifiedModel = o;
        }
        async _updateCounts() {
          if (!this._skipLineCounts) {
            if (!this.originalModel && this.modifiedModel) {
              try {
                const n = (await this.modifiedModel).object.textEditorModel;
                vf(i => {
                  this._linesAdded.set(n.getLineCount(), i), this._linesRemoved.set(0, i);
                });
              } catch {
                vf(e => {
                  this._linesAdded.set(0, e), this._linesRemoved.set(0, e);
                });
              }
              return;
            }
            if (this.originalModel && !this.modifiedModel) {
              try {
                const n = (await this.originalModel).object.textEditorModel;
                vf(i => {
                  this._linesAdded.set(0, i), this._linesRemoved.set(n.getLineCount(), i);
                });
              } catch {
                vf(e => {
                  this._linesAdded.set(0, e), this._linesRemoved.set(0, e);
                });
              }
              return;
            }
            if (!(!this.originalModel || !this.modifiedModel)) try {
              const e = await this.originalModel,
                n = await this.modifiedModel,
                i = e.object.textEditorModel,
                r = n.object.textEditorModel;
              if (i.getValueLength() === 0) {
                vf(d => {
                  this._linesAdded.set(r.getLineCount(), d), this._linesRemoved.set(0, d);
                });
                return;
              }
              const s = i.getLinesContent(),
                o = r.getLinesContent(),
                l = lpe.getDefault().computeDiff(s, o, {
                  ignoreTrimWhitespace: !1,
                  maxComputationTimeMs: 1e3,
                  computeMoves: !1,
                  skipDiffRefinement: !0
                });
              let c = 0,
                u = 0;
              for (const d of l.changes) {
                const h = d.original.length,
                  p = d.modified.length;
                h === 0 && p > 0 ? c += p : h > 0 && p === 0 ? u += h : h > 0 && p > 0 && (u += h, c += p);
              }
              vf(d => {
                this._linesAdded.set(c, d), this._linesRemoved.set(u, d);
              });
            } catch {
              vf(n => {
                this._linesAdded.set(0, n), this._linesRemoved.set(0, n);
              });
            }
          }
        }
        setComments(e) {
          this._comments.set(e, void 0);
        }
        addComment(e) {
          const n = this._comments.get(),
            i = n.findIndex(r => r.id === e.id);
          if (i >= 0) {
            const r = [...n];
            r[i] = e, this._comments.set(r, void 0);
          } else this._comments.set([...n, e], void 0);
        }
        removeComment(e) {
          const n = this._comments.get();
          this._comments.set(n.filter(i => i.id !== e), void 0);
        }
        clearComments() {
          this._comments.set([], void 0);
        }
        createCommentRenderer(e, n, i, r) {
          if (HVl(e)) return at.None;
          const s = new Fhv({
            comments: this.comments,
            editor: e,
            widget: n,
            githubPRService: i,
            onCommentPosted: r,
            instantiationService: this.instantiationService
          });
          return {
            dispose: () => s.dispose()
          };
        }
        dispose() {
          const e = this.originalUri?.toString(),
            n = this.modifiedUri?.toString();
          this._textModelDisposables.dispose();
        }
        toArgs() {
          return {
            instantiationService: this.instantiationService,
            composerTextModelService: this.composerTextModelService,
            originalUri: this.originalUri,
            modifiedUri: this.modifiedUri,
            goToFileUri: this.goToFileUri,
            contextKeys: this.contextKeys,
            status: this.status,
            originalContents: this.originalContents,
            modifiedContents: this.modifiedContents
          };
        }
      }, BKe.STABLE_HASH_SAMPLE_LIMIT = 2 * 1024 * 1024, BKe.STABLE_HASH_SAMPLE_WINDOWS = 32, BKe._hashCache = new Map(), BKe._hashCacheUnits = 0, BKe._hashCacheMaxEntries = 512, BKe._hashCacheMaxUnits = 16 * 1024 * 1024, BKe._hashCacheMaxKeyUnits = BKe._hashCacheMaxUnits / 2, XO = BKe;
    }
  }),
  dFi,
  Uhv = L({
    "ReviewChangesResourceManager.js"() {
      "use strict";

      E(), qt(), Qc(), uFi(), dFi = class {
        constructor(t, e) {
          this.instantiationService = t, this.composerTextModelService = e, this._onDidChangeResources = new Ze(), this._currentResources = [], this._resourcesMap = new Map(), this._resourcesObservable = qv(this._onDidChangeResources.event, () => this._currentResources), this.resources = new Nvn(this._resourcesObservable), this.contextKeys = {
            appLayoutMultiDiff: !0
          };
        }
        get resourcesObservable() {
          return this._resourcesObservable;
        }
        updateResources(t) {
          const e = new Map(t.map(o => [this._getResourceKey(o), o]));
          let n = !1;
          const i = [],
            r = [],
            s = this._currentResources.filter(o => {
              const a = this._getResourceKey(o);
              return e.has(a) ? !0 : (n = !0, this._resourcesMap.delete(a), i.push(o), !1);
            });
          for (const [o, a] of e) if (!this._resourcesMap.has(o)) {
            n = !0;
            const c = XO.hydrateSkeleton(a);
            this._resourcesMap.set(o, c), s.push(c), r.push(c);
          }
          if (n) {
            for (const o of i) o.dispose();
            this._currentResources = s, this._onDidChangeResources.fire();
          }
          return this._currentResources;
        }
        _getResourceKey(t) {
          return JSON.stringify([t.modifiedUri?.path, t.originalUri?.path]);
        }
        dispose() {
          this._onDidChangeResources.dispose();
          for (const t of this._currentResources) t.dispose();
          this._resourcesMap.clear();
        }
      };
    }
  });
async function mfw(t, e, n, i, r, s) {
  if (e.length === 0) return t;
  const o = new Map();
  for (const h of t) {
    const p = h.goToFileUri || h.modifiedUri || h.originalUri,
      f = p ? NTt(n, p) : void 0;
    f && o.set(f, h);
  }
  const a = e.filter(h => !o.has(h)),
    l = n.getWorkspace().folders || [],
    c = await Promise.all(a.map(async h => {
      for (const p of l) {
        const f = st.joinPath(p.uri, h);
        let g = !1;
        try {
          g = await i.exists(f);
        } catch {
          g = !1;
        }
        if (g) {
          const _ = new Mme({
            instantiationService: r,
            composerTextModelService: s,
            originalUri: f,
            modifiedUri: f,
            goToFileUri: f,
            contextKeys: void 0,
            status: "modified",
            originalContents: void 0,
            modifiedContents: void 0
          });
          return {
            rel: h,
            item: _
          };
        }
      }
    })),
    u = new Map();
  for (const h of c) h && u.set(h.rel, h.item);
  const d = [];
  for (const h of e) {
    const p = o.get(h);
    if (p) {
      d.push(p);
      continue;
    }
    const f = u.get(h);
    f && d.push(f);
  }
  return d;
}
var ffw = L({
  "issuesFoundFallback.js"() {
    "use strict";

    E(), Sn(), $B(), uFi();
  }
});
function gfw(t) {
  const n = (t instanceof Error ? t.message : String(t)).toLowerCase();
  return n.includes("please tell me who you are") || n.includes("user.name") || n.includes("user.email") || n.includes("author identity unknown");
}
function vfw(t, e, n) {
  let i;
  return Promise.race([t.finally(() => clearTimeout(i)), new Promise((r, s) => {
    i = setTimeout(() => s(new Error(n)), e);
  })]);
}
function _fw(t, e) {
  return (NTt(t, e) ?? e.path).replace(/^\//, "").replace(/\/$/, "");
}
function bfw(t) {
  const e = Math.max(t.lastIndexOf("/"), t.lastIndexOf("\\"));
  return e >= 0 ? t.slice(e + 1) : t;
}
function qVl() {
  const t = new Date(),
    e = t.getFullYear().toString() + "-" + (t.getMonth() + 1).toString().padStart(2, "0") + "-" + t.getDate().toString().padStart(2, "0"),
    n = Math.random().toString(36).substring(2, 6);
  return `${e}-${n}`;
}
function yfw(t) {
  const e = as(),
    [n, i] = Yt(!1);
  return Ie(dl, {
    variant: "primary",
    onClick: async () => {
      i(!0);
      try {
        const s = e.instantiationService.invokeFunction(l => l.get(OC)),
          o = Array.from(s.repositories)[0];
        if (!o || !o.provider.rootUri) throw new Error("No repository found");
        await e.instantiationService.invokeFunction(l => l.get(sr)).executeCommand("git.push", o.provider), t.onPushComplete(), e.analyticsService.trackEvent("diff_review.push_clicked");
      } catch (s) {
        const o = s instanceof Error ? s.message : String(s);
        e.notificationService.error(`Failed to push: ${o}`), console.error("[ReviewChangesPane] Push failed:", s);
      } finally {
        i(!1);
      }
    },
    get disabled() {
      return n();
    },
    children: "Push"
  });
}
function Sfw(t) {
  return Ie(dl, {
    variant: "primary",
    get onClick() {
      return t.handleCreatePr;
    },
    children: "Create PR"
  });
}
function kfw(t) {
  return Ie(dl, {
    variant: "primary",
    disabled: !0,
    get disabledHintText() {
      return t.disabledHintText;
    },
    children: "Commit"
  });
}
function wfw(t) {
  const e = as(),
    {
      showHover: n,
      hideHover: i
    } = OF(800),
    [r, s] = Yt(!1),
    [o, a] = Yt(""),
    [l, c] = Yt(!1),
    [u, d] = Yt(!1),
    [h, p] = Yt(new Set());
  let f, g;
  const _ = I => {
      p(A => {
        const P = new Set(A);
        return P.has(I) ? P.delete(I) : P.add(I), P;
      });
    },
    b = vt(() => {
      const I = t.resources;
      if (I.length === 0) return !1;
      const A = h();
      for (const P of I) {
        const M = P.goToFileUri || P.modifiedUri || P.originalUri;
        if (M && !A.has(M.toString())) return !1;
      }
      return !0;
    }),
    y = I => {
      const A = t.resources;
      if (I) {
        const P = new Set();
        for (const M of A) {
          const N = M.goToFileUri || M.modifiedUri || M.originalUri;
          N && P.add(N.toString());
        }
        p(P);
      } else p(new Set());
    },
    S = async () => {
      const I = Array.from(h());
      if (I.length !== 0) {
        c(!0);
        try {
          const A = e.instantiationService.invokeFunction(K => K.get(OC)),
            P = st.parse(I[0]),
            M = A.getRepository(P) || Array.from(A.repositories)[0];
          if (!M || !M.provider.rootUri) throw new Error("No repository found");
          const N = M.provider.rootUri,
            U = await e.instantiationService.invokeFunction(K => K.get(vX)).provider?.runCommand(Dns.GetCurrentIndexAndRecentCommits, {
              rawUris: I,
              rootPath: N.path
            });
          if (!U) throw new Error("No contents found");
          const {
            diffs: j,
            previousCommitMessages: $
          } = U;
          if (j.length === 0) throw new Error("No diffs found");
          const H = await e.aiService.getExplicitContext(),
            W = await e.aiService.generateCommitMessage({
              diffs: j,
              previousCommitMessages: $,
              explicitContext: H
            });
          o().trim().length === 0 && (a(W), setTimeout(() => {
            g && g.select();
          }, 0)), e.analyticsService.trackEvent("diff_review.commit_ai_generate_click", {
            file_count: I.length
          });
        } catch (A) {
          const P = A instanceof Error ? A.message : String(A);
          e.notificationService.error(`Failed to generate commit message: ${P}`);
        } finally {
          c(!1);
        }
      }
    },
    k = async I => {
      const A = (await e.gitContextService.getCurrentBranch({
        cwd: I
      })) ?? "HEAD";
      if (!(A === "main" || A === "master")) return {
        proceed: !0,
        newBranchCreated: !1
      };
      const M = await e.prettyDialogService.openDialog({
        title: "Commit on Main Branch",
        message: `You're on ${A}. Would you like to create a new branch before committing?`,
        cancelButton: {
          id: "cancel",
          label: "Cancel"
        },
        primaryButton: {
          id: "new-branch",
          label: "Create New Branch"
        },
        extraButtons: [{
          id: "commit-on-main",
          label: "Commit on Main",
          type: "secondary"
        }]
      });
      if (M === "cancel") return {
        proceed: !1,
        newBranchCreated: !1
      };
      if (M === "commit-on-main") return {
        proceed: !0,
        newBranchCreated: !1
      };
      try {
        const N = await e.gitContextService.executeGitCommand(I, ["diff", "--patch"]);
        let O;
        try {
          const j = e.aiService.generateBranchName({
              diffs: N,
              context: "commit changes",
              conversationId: void 0
            }),
            $ = new Promise(W => {
              setTimeout(() => W("TIMEOUT"), 1e4);
            }),
            H = await Promise.race([j, $]);
          if (H === "TIMEOUT") O = qVl();else {
            const W = H.replace(/[^a-zA-Z0-9-_/]/g, "-").replace(/-+/g, "-").replace(/^-|-$/g, "").toLowerCase();
            O = W.length > 0 ? W : qVl();
          }
        } catch {
          O = qVl();
        }
        return await e.gitContextService.executeGitCommand(I, ["checkout", "-b", O]), e.notificationService.info(`Switched to branch ${O}`), {
          proceed: !0,
          newBranchCreated: !0
        };
      } catch (N) {
        const O = N instanceof Error ? N.message : String(N);
        return e.notificationService.error(`Failed to create new branch: ${O}`), {
          proceed: !1,
          newBranchCreated: !1
        };
      }
    },
    w = async () => {
      const I = Array.from(h());
      if (I.length === 0) return !1;
      e.analyticsService.trackEvent("diff_review.commit_clicked", {
        file_count: I.length
      });
      const A = o().trim();
      if (!A) return !1;
      d(!0);
      try {
        const P = e.instantiationService.invokeFunction(z => z.get(OC)),
          M = st.parse(I[0]),
          N = P.getRepository(M) || Array.from(P.repositories)[0];
        if (!N) throw new Error("No repository found");
        const O = N.provider.rootUri?.fsPath;
        if (O) {
          const {
            proceed: z,
            newBranchCreated: K
          } = await k(O);
          if (!z) return !1;
          K && e.analyticsService.trackEvent("diff_review.commit_created_new_branch", {
            file_count: I.length
          });
        }
        const U = e.instantiationService.invokeFunction(z => z.get(sr)),
          j = O !== void 0 && e.gitContextService.hasGitContextProvider(),
          $ = j ? await chv(e.gitContextService, O) : void 0,
          H = [];
        for (const z of I) {
          const K = st.parse(z),
            G = P.getRepository(K);
          if (G) {
            for (const Y of G.provider.groups) if (Y.id === "workingTree" || Y.id === "untracked") {
              const Q = Y.resources.find(X => X.sourceUri.toString() === z);
              if (Q) {
                H.push(Q);
                break;
              }
            }
          }
        }
        for (const z of H) try {
          await U.executeCommand("git.stage", z);
        } catch (K) {
          console.error("Failed to stage file:", K);
        }
        N.input.setValue(A, !1);
        const W = N.provider.acceptInputCommand ? U.executeCommand(N.provider.acceptInputCommand.id, ...(N.provider.acceptInputCommand.arguments || [])) : U.executeCommand("git.commit", N.provider);
        return await vfw(W, qhv, "Commit operation timed out. Please try again."), j && !qmw({
          headBefore: $,
          headAfter: await chv(e.gitContextService, O)
        }) ? !1 : (t.onCommitComplete(), e.analyticsService.trackEvent("diff_review.dropdown_commit_click", {
          file_count: I.length
        }), s(!1), a(""), !0);
      } catch (P) {
        const M = P instanceof Error ? P.message : String(P);
        return gfw(P) ? e.notificationService.error(`Please configure your git user.name and user.email before committing. Run "git config --global user.name 'Your Name'" and "git config --global user.email 'your@email.com'" in your terminal.`) : M.includes("timed out") ? e.notificationService.error("Commit operation timed out. Please try again.") : e.notificationService.error(`Failed to commit: ${M}`), !1;
      } finally {
        d(!1);
      }
    },
    T = async () => {
      (await w()) && t.handleCreatePr && (await t.handleCreatePr());
    };
  return jn(() => {
    const I = t.resources;
    if (I.length > 0) {
      const P = new Set();
      for (const M of I) {
        const N = M.goToFileUri || M.modifiedUri || M.originalUri;
        N && P.add(N.toString());
      }
      p(P);
    }
  }), gKf(() => f, () => {
    r() && s(!1);
  }, 100, () => !r()), (() => {
    var I = $hv();
    return I.style.setProperty("position", "relative"), je(I, Ie(dl, {
      variant: "primary",
      onClick: () => {
        const A = Array.from(h());
        e.analyticsService.trackEvent("diff_review.pane_commit_clicked", {
          file_count: A.length
        }), r() ? s(!1) : (s(!0), S());
      },
      children: "Commit"
    }), null), je(I, Ie(Bt, {
      get when() {
        return r();
      },
      get children() {
        var A = jhv(),
          P = A.firstChild,
          M = P.firstChild,
          N = M.nextSibling,
          O = P.nextSibling,
          U = O.firstChild,
          j = U.firstChild,
          $ = U.nextSibling,
          H = $.nextSibling,
          W = H.firstChild;
        A.addEventListener("click", G => G.stopPropagation());
        var z = f;
        typeof z == "function" ? td(z, A) : f = A, A.style.setProperty("position", "absolute"), A.style.setProperty("top", "100%"), A.style.setProperty("right", "0"), A.style.setProperty("margin-top", "4px"), A.style.setProperty("z-index", "1000"), A.style.setProperty("width", "300px"), A.style.setProperty("background-color", "var(--cursor-bg-elevated)"), A.style.setProperty("border-radius", "8px"), A.style.setProperty("box-shadow", "var(--cursor-box-shadow-sm)"), A.style.setProperty("border", "1px solid var(--cursor-stroke-secondary)"), P.style.setProperty("padding", "8px"), P.style.setProperty("gap", "10px"), P.style.setProperty("display", "flex"), P.style.setProperty("flex-direction", "column"), M.addEventListener("input", G => a(G.currentTarget.value));
        var K = g;
        return typeof K == "function" ? td(K, M) : g = M, N.style.setProperty("display", "flex"), N.style.setProperty("flex-direction", "column"), N.style.setProperty("gap", "6px"), je(N, Ie(dl, {
          variant: "primary",
          onClick: w,
          style: {
            width: "100%",
            height: "24px"
          },
          get isLoading() {
            return u();
          },
          get disabled() {
            return u() || l() || h().size === 0 || !o().trim();
          },
          children: "Commit"
        }), null), je(N, Ie(Bt, {
          get when() {
            return t.shouldShowCommitPrButton;
          },
          get children() {
            return Ie(dl, {
              variant: "secondary",
              class: "commit-dropdown-pr-button",
              onClick: T,
              get disabled() {
                return u() || l() || h().size === 0 || !o().trim();
              },
              children: "Commit & Open Pull Request"
            });
          }
        }), null), O.style.setProperty("display", "flex"), O.style.setProperty("flex-direction", "column"), O.style.setProperty("padding", "0px 4px"), U.style.setProperty("padding", "4px 0px"), U.style.setProperty("display", "flex"), U.style.setProperty("flex-direction", "column"), j.addEventListener("click", () => y(!b())), je(j, Ie(eye, {
          get value() {
            return b();
          },
          onChange: y,
          size: "small"
        }), null), je(j, () => `${t.resources.length} File${t.resources.length !== 1 ? "s" : ""}`, null), $.style.setProperty("height", "1px"), $.style.setProperty("background-color", "var(--cursor-stroke-tertiary)"), H.style.setProperty("padding", "4px 0px"), H.style.setProperty("display", "flex"), H.style.setProperty("flex-direction", "column"), H.style.setProperty("gap", "1px"), W.style.setProperty("max-height", "150px"), W.style.setProperty("overflow-y", "auto"), je(W, Ie(Nu, {
          get each() {
            return t.resources;
          },
          children: G => {
            const Y = G.goToFileUri || G.modifiedUri || G.originalUri;
            if (!Y) return null;
            const Q = Y.toString(),
              X = _fw(e.workspaceContextService, Y),
              ee = bfw(X),
              te = X.slice(0, X.length - ee.length);
            return (() => {
              var ie = Whv(),
                re = ie.firstChild;
              return ie.addEventListener("mouseleave", () => i()), ie.addEventListener("mouseenter", se => {
                n({
                  target: se.currentTarget,
                  content: X,
                  appearance: {
                    compact: !0,
                    skipFadeInAnimation: !0
                  },
                  position: {
                    hoverPosition: $u.BELOW
                  }
                });
              }), ie.addEventListener("click", () => _(Q)), ie.style.setProperty("padding-bottom", "4px"), je(ie, Ie(eye, {
                get value() {
                  return h().has(Q);
                },
                onChange: () => _(Q),
                size: "small",
                style: {
                  "flex-shrink": 0
                }
              }), re), je(re, ee), je(ie, Ie(Bt, {
                when: te,
                get children() {
                  var se = Hhv(),
                    oe = se.firstChild;
                  return je(oe, te), se;
                }
              }), null), ie;
            })();
          }
        })), Wn(() => M.value = o()), A;
      }
    }), null), I;
  })();
}
function Cfw(t) {
  const e = as(),
    [n, i] = Yt(!1),
    [r, s] = Yt(!1),
    [o, a] = Yt(e.gitContextService.hasGitContextProvider());
  let l = 0;
  const c = async () => {
      const p = e.workspaceContextService.getWorkspace().folders?.[0];
      if (!p) {
        s(!1);
        return;
      }
      const f = ++l;
      try {
        if (!(await e.gitContextService.getCurrentBranch()) || f !== l) {
          s(!1);
          return;
        }
        try {
          await e.gitContextService.executeGitCommand(p.uri.fsPath, ["rev-parse", "--abbrev-ref", "--symbolic-full-name", "@{u}"]);
        } catch (y) {
          if (f !== l) return;
          const S = y instanceof Error ? y.message : typeof y == "string" ? y : "";
          if (/no upstream/i.test(S) || /does not point to a branch/i.test(S) || /no such ref/i.test(S)) {
            s(!0);
            return;
          }
          throw y;
        }
        const _ = await e.gitContextService.executeGitCommand(p.uri.fsPath, ["rev-list", "@{u}..HEAD", "--count"]);
        if (f !== l) return;
        const b = Number.parseInt(_.trim(), 10);
        s(Number.isFinite(b) && b > 0);
      } catch {
        f === l && s(!1);
      }
    },
    u = () => {
      s(!0), c();
    },
    d = () => {
      c();
    };
  tu(() => {
    const p = e.instantiationService.invokeFunction(y => y.get(OC)),
      f = () => {
        a(e.gitContextService.hasGitContextProvider());
        const y = Array.from(p.repositories)[0];
        if (!y) {
          i(!1), c();
          return;
        }
        const S = y.provider.groups.some(k => (k.id === "workingTree" || k.id === "untracked" || k.id === "merge") && k.resources.length > 0);
        i(S), c();
      };
    f(), c();
    const g = [],
      _ = new Map(),
      b = y => {
        const S = new Pt();
        _.set(y, S), S.add(y.provider.onDidChangeResources(() => {
          f();
        })), g.push(S);
      };
    for (const y of p.repositories) b(y);
    g.push(p.onDidAddRepository(y => {
      b(y), f();
    })), g.push(p.onDidRemoveRepository(y => {
      const S = _.get(y);
      S && (S.dispose(), _.delete(y)), f();
    })), Zn(() => {
      for (const y of g) y.dispose();
      _.clear();
    });
  });
  const h = vt(() => Wmw(o()));
  return Ie(Bt, {
    get when() {
      return !t.hasWorktree && t.mode !== i_.DiffWithMain && !t.fromBackgroundAgent;
    },
    get children() {
      var p = Ghv();
      return je(p, Ie(Bt, {
        get when() {
          return n();
        },
        get fallback() {
          return Ie(Bt, {
            get when() {
              return r();
            },
            get fallback() {
              return Ie(Bt, {
                get when() {
                  return t.canCreatePullRequest && !t.isGitOnlyMode;
                },
                get fallback() {
                  return Ie(kfw, {
                    get disabledHintText() {
                      return h();
                    }
                  });
                },
                get children() {
                  return Ie(Bt, {
                    get when() {
                      return t.handleCreatePr;
                    },
                    get children() {
                      return Ie(Sfw, {
                        get handleCreatePr() {
                          return t.handleCreatePr;
                        }
                      });
                    }
                  });
                }
              });
            },
            get children() {
              return Ie(yfw, {
                onPushComplete: d
              });
            }
          });
        },
        get children() {
          return Ie(wfw, {
            get resources() {
              return t.resources;
            },
            get shouldShowCommitPrButton() {
              return t.shouldShowCommitPrButton;
            },
            get handleCreatePr() {
              return t.handleCreatePr;
            },
            onCommitComplete: u
          });
        }
      })), p;
    }
  });
}
var jhv,
  $hv,
  Hhv,
  Whv,
  Ghv,
  qhv,
  Tfw = L({
    "ReviewChangesCommitButton.js"() {
      "use strict";

      E(), ut(), ut(), ut(), ut(), ut(), _i(), x0(), ba(), Ve(), Sn(), ds(), Kae(), Hm(), $B(), Vo(), gL(), W1(), vMn(), FF(), nye(), uhv(), jhv = Ct('<div class=commit-dropdown-menu><div><textarea class=commit-message-textarea placeholder="Commit message..."></textarea><div></div></div><div><div><div class=review-changes-selectable-cell></div></div><div></div><div><div>'), $hv = Ct("<div>"), Hhv = Ct("<span class=review-changes-path-prefix><span class=review-changes-path-prefix-inner>"), Whv = Ct("<div class=review-changes-selectable-cell><span class=review-changes-file-name>"), Ghv = Ct("<div class=diff-review-primary-actions>"), qhv = 7e3;
    }
  }),
  zVl = L({
    "smartReviewPanel.css"() {}
  });
function Efw(t) {
  return (() => {
    var e = zhv();
    return Wn(n => Ka(e, {
      width: "7px",
      height: "7px",
      "border-radius": "50%",
      background: "var(--vscode-tab-activeForeground)",
      ...t.style
    }, n)), e;
  })();
}
var zhv,
  Ifw = L({
    "AgentContextTabDirtyIndicator.js"() {
      "use strict";

      E(), ut(), ut(), ut(), zhv = Ct("<div>");
    }
  });
function xfw(t) {
  const n = as().textFileService,
    i = Hp();
  i.set(hAs, !1);
  const r = ja(i, hAs),
    s = o => {
      i.set(hAs, o);
    };
  return jn(() => {
    const o = t();
    if (!o) {
      s(!1);
      return;
    }
    const a = () => {
      const c = n.isDirty(o);
      s(c);
    };
    a();
    const l = n.files.onDidChangeDirty(c => {
      c.resource.toString() === o.toString() && a();
    });
    Zn(() => {
      l.dispose();
    });
  }), {
    isDirty: r,
    uri: ws(() => t())
  };
}
var hAs,
  Afw = L({
    "useFileDirtiness.js"() {
      "use strict";

      E(), Fm(), _i(), Vo(), o_(), hAs = ys(!1);
    }
  });
function Rfw(t) {
  const n = as().markerService,
    i = Hp();
  i.set(yOn, []);
  const r = ja(i, yOn),
    s = ja(i, Vhv),
    o = ja(i, Khv),
    a = ja(i, Yhv),
    l = ja(i, Xhv);
  return jn(() => {
    const c = t();
    if (!c) {
      i.set(yOn, []);
      return;
    }
    const u = () => {
      const h = n.read({
        resource: c
      });
      i.set(yOn, h);
    };
    u();
    const d = n.onMarkerChanged(h => {
      h.some(p => p.toString() === c.toString()) && u();
    });
    Zn(() => {
      d.dispose();
    });
  }), {
    markers: r,
    errors: s,
    warnings: o,
    infos: a,
    hints: l,
    uri: t()
  };
}
function Pfw(t) {
  const {
      errors: e,
      warnings: n,
      infos: i,
      hints: r,
      markers: s
    } = Rfw(t),
    [o, a] = Yt({
      errorCount: 0,
      warningCount: 0,
      infoCount: 0,
      hintCount: 0,
      totalCount: 0
    });
  return jn(() => {
    a({
      errorCount: e().length,
      warningCount: n().length,
      infoCount: i().length,
      hintCount: r().length,
      totalCount: s().length
    });
  }), o;
}
var yOn,
  hFi,
  Vhv,
  Khv,
  Yhv,
  Xhv,
  Mfw = L({
    "useFileMarkers.js"() {
      "use strict";

      E(), Fm(), _i(), oT(), Vo(), o_(), yOn = ys([]), hFi = t => ys(e => e(yOn).filter(n => n.severity === t)), Vhv = hFi(Qu.Error), Khv = hFi(Qu.Warning), Yhv = hFi(Qu.Info), Xhv = hFi(Qu.Hint);
    }
  });
function Qhv(t) {
  const e = Hp(),
    n = ja(e, VVl),
    i = ja(e, KVl),
    r = o => e.set(VVl, o),
    s = o => e.set(KVl, o);
  return jn(() => {
    const o = t(),
      a = [],
      l = () => {
        let c = 0,
          u = 0;
        for (const d of o) c += d.linesAdded.get(), u += d.linesRemoved.get();
        Am(() => {
          r(c), s(u);
        });
      };
    l();
    for (const c of o) {
      const u = {
          beginUpdate() {},
          endUpdate() {
            l();
          },
          handlePossibleChange() {},
          handleChange() {}
        },
        d = {
          beginUpdate() {},
          endUpdate() {
            l();
          },
          handlePossibleChange() {},
          handleChange() {}
        };
      c.linesAdded.addObserver(u), c.linesRemoved.addObserver(d), a.push({
        dispose: () => {
          c.linesAdded.removeObserver(u), c.linesRemoved.removeObserver(d);
        }
      });
    }
    Zn(() => {
      a.forEach(c => c.dispose());
    });
  }), {
    linesAdded: n,
    linesRemoved: i
  };
}
var VVl,
  KVl,
  Zhv = L({
    "useResourceLineCounts.js"() {
      "use strict";

      E(), Fm(), _i(), o_(), VVl = ys(0), KVl = ys(0);
    }
  });