function pkS(e) {
  const t = xr(),
    {
      showHover: n,
      hideHover: i
    } = SB(800),
    [r, s] = $t(!1),
    [o, a] = $t(""),
    [c, l] = $t(!1),
    [u, h] = $t(!1),
    [p, g] = $t(new Set());
  let f, v;
  const b = D => {
      g(L => {
        const O = new Set(L);
        return O.has(D) ? O.delete(D) : O.add(D), O;
      });
    },
    y = He(() => {
      const D = e.resources;
      if (D.length === 0) return !1;
      const L = p();
      for (const O of D) {
        const F = O.goToFileUri || O.modifiedUri || O.originalUri;
        if (F && !L.has(F.toString())) return !1;
      }
      return !0;
    }),
    w = D => {
      const L = e.resources;
      if (D) {
        const O = new Set();
        for (const F of L) {
          const H = F.goToFileUri || F.modifiedUri || F.originalUri;
          H && O.add(H.toString());
        }
        g(O);
      } else g(new Set());
    },
    E = async () => {
      const D = Array.from(p());
      if (D.length !== 0) {
        l(!0);
        try {
          const L = t.instantiationService.invokeFunction(X => X.get(H0)),
            O = Ae.parse(D[0]),
            F = L.getRepository(O) || Array.from(L.repositories)[0];
          if (!F || !F.provider.rootUri) throw new Error("No repository found");
          const H = F.provider.rootUri,
            G = await t.instantiationService.invokeFunction(X => X.get(oH)).provider?.runCommand(KKi.GetCurrentIndexAndRecentCommits, {
              rawUris: D,
              rootPath: H.path
            });
          if (!G) throw new Error("No contents found");
          const {
            diffs: j,
            previousCommitMessages: q
          } = G;
          if (j.length === 0) throw new Error("No diffs found");
          const z = await t.aiService.getExplicitContext(),
            Y = await t.aiService.generateCommitMessage({
              diffs: j,
              previousCommitMessages: q,
              explicitContext: z
            });
          o().trim().length === 0 && (a(Y), setTimeout(() => {
            v && v.select();
          }, 0)), t.analyticsService.trackEvent("diff_review.commit_ai_generate_click", {
            file_count: D.length
          });
        } catch (L) {
          const O = L instanceof Error ? L.message : String(L);
          t.notificationService.error(`Failed to generate commit message: ${O}`);
        } finally {
          l(!1);
        }
      }
    },
    x = async D => {
      const L = (await t.gitContextService.getCurrentBranch({
        cwd: D
      })) ?? "HEAD";
      if (!(L === "main" || L === "master")) return {
        proceed: !0,
        newBranchCreated: !1
      };
      const F = await t.prettyDialogService.openDialog({
        title: "Commit on Main Branch",
        message: `You're on ${L}. Would you like to create a new branch before committing?`,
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
      if (F === "cancel") return {
        proceed: !1,
        newBranchCreated: !1
      };
      if (F === "commit-on-main") return {
        proceed: !0,
        newBranchCreated: !1
      };
      try {
        const H = await t.gitContextService.executeGitCommand(D, ["diff", "--patch"]);
        let B;
        try {
          const j = t.aiService.generateBranchName({
              diffs: H,
              context: "commit changes",
              conversationId: void 0
            }),
            q = new Promise(Y => {
              setTimeout(() => Y("TIMEOUT"), 1e4);
            }),
            z = await Promise.race([j, q]);
          if (z === "TIMEOUT") B = hda();else {
            const Y = z.replace(/[^a-zA-Z0-9-_/]/g, "-").replace(/-+/g, "-").replace(/^-|-$/g, "").toLowerCase();
            B = Y.length > 0 ? Y : hda();
          }
        } catch {
          B = hda();
        }
        return await t.gitContextService.executeGitCommand(D, ["checkout", "-b", B]), t.notificationService.info(`Switched to branch ${B}`), {
          proceed: !0,
          newBranchCreated: !0
        };
      } catch (H) {
        const B = H instanceof Error ? H.message : String(H);
        return t.notificationService.error(`Failed to create new branch: ${B}`), {
          proceed: !1,
          newBranchCreated: !1
        };
      }
    },
    A = async () => {
      const D = Array.from(p());
      if (D.length === 0) return !1;
      t.analyticsService.trackEvent("diff_review.commit_clicked", {
        file_count: D.length
      });
      const L = o().trim();
      if (!L) return !1;
      h(!0);
      try {
        const O = t.instantiationService.invokeFunction(Z => Z.get(H0)),
          F = Ae.parse(D[0]),
          H = O.getRepository(F) || Array.from(O.repositories)[0];
        if (!H) throw new Error("No repository found");
        const B = H.provider.rootUri?.fsPath;
        if (B) {
          const {
            proceed: Z,
            newBranchCreated: X
          } = await x(B);
          if (!Z) return !1;
          X && t.analyticsService.trackEvent("diff_review.commit_created_new_branch", {
            file_count: D.length
          });
        }
        const G = t.instantiationService.invokeFunction(Z => Z.get(Wn)),
          j = B !== void 0 && t.gitContextService.hasGitContextProvider(),
          q = j ? await ium(t.gitContextService, B) : void 0,
          z = [];
        for (const Z of D) {
          const X = Ae.parse(Z),
            K = O.getRepository(X);
          if (K) {
            for (const Q of K.provider.groups) if (Q.id === "workingTree" || Q.id === "untracked") {
              const te = Q.resources.find(ee => ee.sourceUri.toString() === Z);
              if (te) {
                z.push(te);
                break;
              }
            }
          }
        }
        for (const Z of z) try {
          await G.executeCommand("git.stage", Z);
        } catch (X) {
          console.error("Failed to stage file:", X);
        }
        H.input.setValue(L, !1);
        const Y = H.provider.acceptInputCommand ? G.executeCommand(H.provider.acceptInputCommand.id, ...(H.provider.acceptInputCommand.arguments || [])) : G.executeCommand("git.commit", H.provider);
        return await akS(Y, skS, "Commit operation timed out. Please try again."), j && !ISS({
          headBefore: q,
          headAfter: await ium(t.gitContextService, B)
        }) ? !1 : (e.onCommitComplete(), t.analyticsService.trackEvent("diff_review.dropdown_commit_click", {
          file_count: D.length
        }), s(!1), a(""), !0);
      } catch (O) {
        const F = O instanceof Error ? O.message : String(O);
        return okS(O) ? t.notificationService.error(`Please configure your git user.name and user.email before committing. Run "git config --global user.name 'Your Name'" and "git config --global user.email 'your@email.com'" in your terminal.`) : F.includes("timed out") ? t.notificationService.error("Commit operation timed out. Please try again.") : t.notificationService.error(`Failed to commit: ${F}`), !1;
      } finally {
        h(!1);
      }
    },
    M = async () => {
      (await A()) && e.handleCreatePr && (await e.handleCreatePr());
    };
  return sn(() => {
    const D = e.resources;
    if (D.length > 0) {
      const O = new Set();
      for (const F of D) {
        const H = F.goToFileUri || F.modifiedUri || F.originalUri;
        H && O.add(H.toString());
      }
      g(O);
    }
  }), fep(() => f, () => {
    r() && s(!1);
  }, 100, () => !r()), (() => {
    var D = tkS();
    return D.style.setProperty("position", "relative"), Fe(D, _e(Od, {
      variant: "primary",
      onClick: () => {
        const L = Array.from(p());
        t.analyticsService.trackEvent("diff_review.pane_commit_clicked", {
          file_count: L.length
        }), r() ? s(!1) : (s(!0), E());
      },
      children: "Commit"
    }), null), Fe(D, _e(Dt, {
      get when() {
        return r();
      },
      get children() {
        var L = ekS(),
          O = L.firstChild,
          F = O.firstChild,
          H = F.nextSibling,
          B = O.nextSibling,
          G = B.firstChild,
          j = G.firstChild,
          q = G.nextSibling,
          z = q.nextSibling,
          Y = z.firstChild;
        L.addEventListener("click", K => K.stopPropagation());
        var Z = f;
        typeof Z == "function" ? ou(Z, L) : f = L, L.style.setProperty("position", "absolute"), L.style.setProperty("top", "100%"), L.style.setProperty("right", "0"), L.style.setProperty("margin-top", "4px"), L.style.setProperty("z-index", "1000"), L.style.setProperty("width", "300px"), L.style.setProperty("background-color", "var(--cursor-bg-elevated)"), L.style.setProperty("border-radius", "8px"), L.style.setProperty("box-shadow", "var(--cursor-box-shadow-sm)"), L.style.setProperty("border", "1px solid var(--cursor-stroke-secondary)"), O.style.setProperty("padding", "8px"), O.style.setProperty("gap", "10px"), O.style.setProperty("display", "flex"), O.style.setProperty("flex-direction", "column"), F.addEventListener("input", K => a(K.currentTarget.value));
        var X = v;
        return typeof X == "function" ? ou(X, F) : v = F, H.style.setProperty("display", "flex"), H.style.setProperty("flex-direction", "column"), H.style.setProperty("gap", "6px"), Fe(H, _e(Od, {
          variant: "primary",
          onClick: A,
          style: {
            width: "100%",
            height: "24px"
          },
          get isLoading() {
            return u();
          },
          get disabled() {
            return u() || c() || p().size === 0 || !o().trim();
          },
          children: "Commit"
        }), null), Fe(H, _e(Dt, {
          get when() {
            return e.shouldShowCommitPrButton;
          },
          get children() {
            return _e(Od, {
              variant: "secondary",
              class: "commit-dropdown-pr-button",
              onClick: M,
              get disabled() {
                return u() || c() || p().size === 0 || !o().trim();
              },
              children: "Commit & Open Pull Request"
            });
          }
        }), null), B.style.setProperty("display", "flex"), B.style.setProperty("flex-direction", "column"), B.style.setProperty("padding", "0px 4px"), G.style.setProperty("padding", "4px 0px"), G.style.setProperty("display", "flex"), G.style.setProperty("flex-direction", "column"), j.addEventListener("click", () => w(!y())), Fe(j, _e(z$e, {
          get value() {
            return y();
          },
          onChange: w,
          size: "small"
        }), null), Fe(j, () => `${e.resources.length} File${e.resources.length !== 1 ? "s" : ""}`, null), q.style.setProperty("height", "1px"), q.style.setProperty("background-color", "var(--cursor-stroke-tertiary)"), z.style.setProperty("padding", "4px 0px"), z.style.setProperty("display", "flex"), z.style.setProperty("flex-direction", "column"), z.style.setProperty("gap", "1px"), Y.style.setProperty("max-height", "150px"), Y.style.setProperty("overflow-y", "auto"), Fe(Y, _e(Nm, {
          get each() {
            return e.resources;
          },
          children: K => {
            const Q = K.goToFileUri || K.modifiedUri || K.originalUri;
            if (!Q) return null;
            const te = Q.toString(),
              ee = ckS(t.workspaceContextService, Q),
              ne = lkS(ee),
              oe = ee.slice(0, ee.length - ne.length);
            return (() => {
              var ce = ikS(),
                le = ce.firstChild;
              return ce.addEventListener("mouseleave", () => i()), ce.addEventListener("mouseenter", ue => {
                n({
                  target: ue.currentTarget,
                  content: ee,
                  appearance: {
                    compact: !0,
                    skipFadeInAnimation: !0
                  },
                  position: {
                    hoverPosition: Al.BELOW
                  }
                });
              }), ce.addEventListener("click", () => b(te)), ce.style.setProperty("padding-bottom", "4px"), Fe(ce, _e(z$e, {
                get value() {
                  return p().has(te);
                },
                onChange: () => b(te),
                size: "small",
                style: {
                  "flex-shrink": 0
                }
              }), le), Fe(le, ne), Fe(ce, _e(Dt, {
                when: oe,
                get children() {
                  var ue = nkS(),
                    de = ue.firstChild;
                  return Fe(de, oe), ue;
                }
              }), null), ce;
            })();
          }
        })), Dn(() => F.value = o()), L;
      }
    }), null), D;
  })();
}
function mkS(e) {
  const t = xr(),
    [n, i] = $t(!1),
    [r, s] = $t(!1),
    [o, a] = $t(t.gitContextService.hasGitContextProvider());
  let c = 0;
  const l = async () => {
      const g = t.workspaceContextService.getWorkspace().folders?.[0];
      if (!g) {
        s(!1);
        return;
      }
      const f = ++c;
      try {
        if (!(await t.gitContextService.getCurrentBranch()) || f !== c) {
          s(!1);
          return;
        }
        try {
          await t.gitContextService.executeGitCommand(g.uri.fsPath, ["rev-parse", "--abbrev-ref", "--symbolic-full-name", "@{u}"]);
        } catch (w) {
          if (f !== c) return;
          const E = w instanceof Error ? w.message : typeof w == "string" ? w : "";
          if (/no upstream/i.test(E) || /does not point to a branch/i.test(E) || /no such ref/i.test(E)) {
            s(!0);
            return;
          }
          throw w;
        }
        const b = await t.gitContextService.executeGitCommand(g.uri.fsPath, ["rev-list", "@{u}..HEAD", "--count"]);
        if (f !== c) return;
        const y = Number.parseInt(b.trim(), 10);
        s(Number.isFinite(y) && y > 0);
      } catch {
        f === c && s(!1);
      }
    },
    u = () => {
      s(!0), l();
    },
    h = () => {
      l();
    };
  il(() => {
    const g = t.instantiationService.invokeFunction(w => w.get(H0)),
      f = () => {
        a(t.gitContextService.hasGitContextProvider());
        const w = Array.from(g.repositories)[0];
        if (!w) {
          i(!1), l();
          return;
        }
        const E = w.provider.groups.some(x => (x.id === "workingTree" || x.id === "untracked" || x.id === "merge") && x.resources.length > 0);
        i(E), l();
      };
    f(), l();
    const v = [],
      b = new Map(),
      y = w => {
        const E = new We();
        b.set(w, E), E.add(w.provider.onDidChangeResources(() => {
          f();
        })), v.push(E);
      };
    for (const w of g.repositories) y(w);
    v.push(g.onDidAddRepository(w => {
      y(w), f();
    })), v.push(g.onDidRemoveRepository(w => {
      const E = b.get(w);
      E && (E.dispose(), b.delete(w)), f();
    })), Rn(() => {
      for (const w of v) w.dispose();
      b.clear();
    });
  });
  const p = He(() => TSS(o()));
  return _e(Dt, {
    get when() {
      return !e.hasWorktree && e.mode !== Fg.DiffWithMain && !e.fromBackgroundAgent;
    },
    get children() {
      var g = rkS();
      return Fe(g, _e(Dt, {
        get when() {
          return n();
        },
        get fallback() {
          return _e(Dt, {
            get when() {
              return r();
            },
            get fallback() {
              return _e(Dt, {
                get when() {
                  return e.canCreatePullRequest && !e.isGitOnlyMode;
                },
                get fallback() {
                  return _e(hkS, {
                    get disabledHintText() {
                      return p();
                    }
                  });
                },
                get children() {
                  return _e(Dt, {
                    get when() {
                      return e.handleCreatePr;
                    },
                    get children() {
                      return _e(dkS, {
                        get handleCreatePr() {
                          return e.handleCreatePr;
                        }
                      });
                    }
                  });
                }
              });
            },
            get children() {
              return _e(ukS, {
                onPushComplete: h
              });
            }
          });
        },
        get children() {
          return _e(pkS, {
            get resources() {
              return e.resources;
            },
            get shouldShowCommitPrButton() {
              return e.shouldShowCommitPrButton;
            },
            get handleCreatePr() {
              return e.handleCreatePr;
            },
            onCommitComplete: u
          });
        }
      })), g;
    }
  });
}
Cbp(), Obp(), kHo();
var gkS = Et("<div class=agent-layout-multi-diff-mode-button>"),
  fkS = Et("<span class=agent-layout-multi-diff-badge>Latest"),
  vkS = Et("<span class=agent-layout-multi-diff-badge>"),
  _kS = Et("<span>"),
  bkS = Et('<div class="agent-layout-multi-diff-mode-button agent-layout-multi-diff-mode-button-with-badge">'),
  ykS = Et("<span class=agent-layout-multi-diff-badge-indicator>"),
  SkS = Et('<div class="agent-layout-multi-diff-mode-button agent-layout-multi-diff-mode-button-with-badge non-interactive"><span>'),
  kkS = Et("<div class=diff-review-primary-actions><div class=review-issues-stepper><span class=review-issues-stepper-label>"),
  wkS = Et("<div class=review-changes-quick-action-icons>"),
  CkS = Et("<div class=bugbot-button-container>"),
  TkS = Et("<div class=agent-layout-multi-diff-loading-container>"),
  EkS = Et('<div class="agent-layout-multi-diff-container agent-layout"><div class=agent-layout-multi-diff-mode-switcher><div class=diff-review-leading-actions></div><div class=diff-review-trailing-actions><div class=diff-review-primary-actions></div><div class=agent-layout-multi-diff-ellipsis-button><div class=agent-layout-multi-diff-ellipsis-icon><span></span></div></div></div></div><div class=agent-layout-multi-diff-content-area>');
function IkS(e) {
  let t, n;
  return {
    updateActiveComposer: r => {
      if (r !== t) {
        if (n?.dispose(), t = r, !r) {
          n = void 0;
          return;
        }
        n = e.composerEventService.onDidAiEditFile(s => {
          s.composerId === r && (jq(s.path) || Jtt(s.path.toString()) || e.getCurrentMode() !== Fg.DiffWithMain && e.setMode(Fg.Pending));
        });
      }
    },
    dispose: () => {
      n?.dispose(), n = void 0, t = void 0;
    }
  };
}