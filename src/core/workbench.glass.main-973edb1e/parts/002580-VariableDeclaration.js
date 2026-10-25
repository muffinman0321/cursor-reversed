var eQl = L({
    "availableRemotes.js"() {
      "use strict";

      E(), Rr(), mI();
    }
  }),
  tQl,
  xyv,
  Ayv,
  Ryv,
  Pyv,
  DRs,
  Myv,
  NRs,
  DFi,
  LRs,
  nQl,
  ORs,
  Dyv,
  FRs,
  Nyv,
  iQl,
  BRs,
  URs,
  jRs,
  $Rs,
  rQl,
  Lyv,
  sQl,
  Oyv,
  oQl,
  Fyv,
  aQl,
  lQl,
  HRs,
  Byv,
  WRs,
  Uyv,
  GRs,
  jyv,
  qRs,
  cQl,
  zRs = L({
    "backgroundComposerActions.js"() {
      "use strict";

      E(), ss(), Gu(), $o(), mI(), ds(), Sn(), Ja(), ba(), jB(), Oa(), fs(), wr(), dB(), MTt(), M_(), Vi(), Gs(), vs(), j1(), Wm(), Yis(), QXl(), jc(), OE(), kc(), Iyv(), Ns(), C2(), Hl(), gL(), eQl(), tQl = class Uvu extends ln {
        constructor() {
          super({
            id: Uvu.ID,
            title: {
              value: Uvu.LABEL,
              original: "Switch Cloud Agent Environment"
            },
            precondition: gJ.isEqualTo(!0),
            f1: !0
          });
        }
        async run(e) {
          const n = e.get(Pl),
            i = e.get(ia),
            r = [{
              label: "Development",
              description: "Use development environment",
              picked: i.applicationUserPersistentStorage.backgroundComposerEnv === "dev"
            }, {
              label: "Production",
              description: "Use production environment",
              picked: i.applicationUserPersistentStorage.backgroundComposerEnv === "prod"
            }, {
              label: "Full Local",
              description: "Use full local environment (non-VM running locally)",
              picked: i.applicationUserPersistentStorage.backgroundComposerEnv === "fullLocal"
            }],
            s = n.createQuickPick();
          s.items = r, s.placeholder = "Select background composer environment", s.onDidAccept(async () => {
            const o = s.selectedItems[0];
            o && (s.hide(), i.setApplicationUserPersistentStorage("backgroundComposerEnv", o.label === "Production" ? "prod" : o.label === "Full Local" ? "fullLocal" : "dev"));
          }), s.show();
        }
      }, tQl.ID = "workbench.action.switchBackgroundComposerEnvironment", tQl.LABEL = "Switch Cloud Agent Environment", xyv = class extends ln {
        constructor() {
          super({
            id: "workbench.action.backgroundComposer.openFileDiff",
            title: {
              value: "Open File Diff",
              original: "Open File Diff"
            },
            f1: !1,
            precondition: gJ.isEqualTo(!0)
          });
        }
        run(t, e, n, i, r = !1) {
          const s = e.to === "/dev/null",
            o = e.from === "/dev/null",
            a = T => T === "/dev/null" ? "" : T,
            l = t.get(Vr),
            c = t.get(mr),
            u = t.get(kr),
            d = r ? _2 : void 0,
            h = a(e.from) || a(e.to),
            p = a(e.to) || a(e.from),
            f = T => !i || !T || T.startsWith(i + "/") ? T : `${i}/${T}`,
            g = f(h),
            _ = f(p);
          let b = u.resolveRelativePath(g),
            y = u.resolveRelativePath(_);
          if (s) {
            const T = u.asRelativePath(b),
              I = ZXl(T),
              A = b.with({
                scheme: "git",
                path: `/${I}`,
                query: JSON.stringify({
                  path: b.scheme === "vscode-remote" ? b.path : b.fsPath,
                  ref: i ? "HEAD" : `merge-base-anysphere:${n}...HEAD`
                })
              }),
              P = `${b.path.split("/").pop() ?? ""} (deleted)`;
            c.openEditor({
              resource: A,
              options: {
                revealIfVisible: !0,
                revealIfOpened: !0,
                source: pO.USER,
                preserveFocus: !1
              },
              label: P
            }, d);
            return;
          }
          if (o) {
            const T = `${y.path.split("/").pop() ?? ""} (new)`;
            c.openEditor({
              resource: y,
              options: {
                revealIfVisible: !0,
                revealIfOpened: !0,
                source: pO.USER,
                preserveFocus: !1
              },
              label: T
            }, d);
            return;
          }
          const S = u.asRelativePath(b),
            k = ZXl(S);
          b = b.with({
            scheme: "git",
            path: `/${k}`,
            query: JSON.stringify({
              path: b.scheme === "vscode-remote" ? b.path : b.fsPath,
              ref: i ? "HEAD" : `merge-base-anysphere:${n}...HEAD`
            })
          });
          const w = `${b.path.split("/").pop() ?? ""} (modified)`;
          l.canHandleResource(b).then(T => {
            T && c.openEditor({
              original: {
                resource: b
              },
              modified: {
                resource: y
              },
              options: {
                revealIfVisible: !0,
                revealIfOpened: !0,
                source: pO.USER,
                preserveFocus: !1
              },
              label: w
            }, d);
          });
        }
      }, Ht(xyv), Ayv = class extends ln {
        constructor() {
          super({
            id: "workbench.action.backgroundComposer.showDeletedFileNotification",
            title: {
              value: "Show Deleted File Notification",
              original: "Show Deleted File Notification"
            },
            f1: !1,
            precondition: gJ.isEqualTo(!0)
          });
        }
        run(t, e) {
          t.get($r).info(`File "${e}" has been deleted. This file no longer exists in the workspace.`);
        }
      }, Ht(Ayv), Ryv = class extends ln {
        constructor() {
          super({
            id: "workbench.action.backgroundComposer.openFile",
            title: {
              value: "Open File",
              original: "Open File"
            },
            icon: yt.goToFile,
            f1: !1,
            menu: {
              id: Nt.ViewItemContext,
              when: ft.equals("viewItem", "backgroundComposerFile"),
              group: "inline"
            },
            precondition: gJ.isEqualTo(!0)
          });
        }
        async run(t, e) {
          const n = t.get(kr),
            i = t.get(mr),
            r = t.get($r);
          try {
            let s;
            if (typeof e == "string") s = e;else if ("$treeItemHandle" in e) s = e.$treeItemHandle;else if ("handle" in e) s = e.handle;else {
              r.error("Unable to open file: Invalid context");
              return;
            }
            const o = n.resolveRelativePath(s);
            await i.openEditor({
              resource: o,
              options: {
                revealIfVisible: !0,
                revealIfOpened: !0
              }
            });
          } catch (s) {
            r.error(`Failed to open file: ${s instanceof Error ? s.message : String(s)}`);
          }
        }
      }, Ht(Ryv), Pyv = class extends ln {
        constructor() {
          super({
            id: "workbench.action.backgroundComposer.revertFile",
            title: {
              value: "Revert File",
              original: "Revert File"
            },
            icon: yt.discard,
            f1: !1,
            menu: {
              id: Nt.ViewItemContext,
              when: ft.equals("viewItem", "backgroundComposerFile"),
              group: "inline"
            },
            precondition: gJ.isEqualTo(!0)
          });
        }
        async run(t, e) {
          const n = t.get(XS),
            i = t.get(RA),
            r = t.get(kr),
            s = t.get($r),
            o = t.get(mr),
            a = t.get(sr),
            l = t.get(ob);
          try {
            let c;
            if (typeof e == "string") c = e;else if ("$treeItemHandle" in e) c = e.$treeItemHandle;else if ("handle" in e) c = e.handle;else {
              s.error("Unable to revert file: Invalid context");
              return;
            }
            const u = n.bcIdForThisWindow() ?? i.data.isShowingBcIdInThisWindow;
            if (!u) {
              s.error("Unable to revert file: No background composer found for this window");
              return;
            }
            const d = await n.getBackgroundComposerInfo(u),
              h = Eyv(d);
            if (!h) {
              s.error("Unable to revert file: No base branch or starting commit found");
              return;
            }
            const p = r.resolveRelativePath(c),
              f = o.findEditors(p);
            f.length > 0 && (await o.revert([...f], {
              force: !0
            }));
            const g = r.getWorkspaceFolder(p);
            if (!g) {
              s.error(`Unable to revert file: Cannot determine workspace folder for ${c}`);
              return;
            }
            if (await l.waitForGitContextProvider(), !(await l.revertFile(g.uri.path, ZXl(c), h))) {
              s.error(`Failed to revert file: ${c}`);
              return;
            }
            n.refreshInWindowBackgroundComposerDiffs(), s.info(`Successfully reverted ${c} to original state`);
          } catch (c) {
            s.error(`Failed to revert file: ${c instanceof Error ? c.message : String(c)}`);
          }
        }
      }, Ht(Pyv), DRs = class Oso extends ln {
        constructor() {
          super({
            id: Oso.ID,
            title: {
              value: Oso.LABEL,
              original: Oso.LABEL
            },
            f1: !1,
            icon: yt.copy,
            precondition: gJ.isEqualTo(!0),
            menu: {
              id: Nt.ViewTitle,
              group: "navigation",
              order: 2,
              when: ft.regex("view", new RegExp(`^${Vis}`)),
              isHiddenByDefault: !0
            }
          });
        }
        async run(e) {
          const n = e.get(XS),
            i = e.get(Wf),
            r = e.get($r),
            s = n.bcIdForThisWindow();
          s ? (i.writeText(s), r.info("Request ID copied to clipboard")) : r.error("No Cloud Agent ID found");
        }
      }, DRs.ID = "workbench.action.backgroundComposer.copyRequestIdFromPane", DRs.LABEL = "Copy Request ID", Myv = DRs, Ht(Myv), NRs = class Fso extends ln {
        constructor() {
          super({
            id: Fso.ID,
            title: {
              value: Fso.LABEL,
              original: Fso.LABEL
            },
            precondition: ft.and(gJ.isEqualTo(!0), Xut.negate())
          });
        }
        async run(e, n) {
          const i = e.get(XS),
            r = e.get(r0),
            s = e.get(Pl),
            o = e.get($r),
            a = s.onShow(async p => {
              r.closeDialog();
            }),
            l = Date.now(),
            c = 200,
            u = 800;
          let d = !1,
            h;
          try {
            r.openDialog({
              title: "Applying changes locally\u2026",
              message: "Applying changes locally. This may take a few seconds.",
              primaryButton: {
                id: "loading",
                label: "Applying",
                isLoading: !0
              },
              dialogIcon: yt.cloudTwo,
              dialogIconColor: "var(--cursor-text-primary)",
              dialogParentClass: "!z-[3000] pointer-events-none"
            }), await i.focusEditor(), await i.applyChangesFromBgAgent(n.bcId, n.options);
          } finally {
            r.closeDialog(), a.dispose();
          }
        }
      }, NRs.ID = "workbench.action.backgroundComposer.applyChangesLocally", NRs.LABEL = "Apply Changes Locally", DFi = NRs, Ht(DFi), LRs = class Bso extends ln {
        constructor() {
          super({
            id: Bso.ID,
            title: {
              value: Bso.LABEL,
              original: Bso.LABEL
            },
            precondition: ft.and(gJ.isEqualTo(!0), Xut.negate())
          });
        }
        async run(e, n) {
          const i = e.get(XS),
            r = e.get(RA),
            s = e.get($r),
            o = e.get(r0),
            a = e.get(Pl),
            l = n.convertToLocal ?? !1;
          let c = !1;
          const u = a.onShow(async d => {
            o.closeDialog();
          });
          try {
            o.openDialog({
              title: "Checking out branch\u2026",
              message: "Fetching and switching to the Cloud Agent branch.",
              primaryButton: {
                id: "loading",
                label: "Importing",
                isLoading: !0
              },
              dialogParentClass: "!z-[3000] pointer-events-none",
              dialogIcon: yt.cloudTwo,
              dialogIconColor: "var(--cursor-text-primary)"
            }), c = !0, await i.focusEditor();
            const d = r.data.backgroundComposers.find(h => h.bcId === n.bcId);
            if (!d) {
              s.error("Background Composer not found");
              return;
            }
            await i.checkoutLocally(d, l);
          } finally {
            c && o.closeDialog(), u.dispose();
          }
        }
      }, LRs.ID = "workbench.action.backgroundComposer.checkoutLocally", LRs.LABEL = "Checkout Background Composer Locally", nQl = LRs, Ht(nQl), ORs = class jvu extends ln {
        constructor() {
          super({
            id: jvu.ID,
            title: {
              value: jvu.LABEL,
              original: "Start Cloud Agent Environment Setup"
            },
            category: Zi.Cursor,
            f1: !0,
            precondition: ft.and(gJ.isEqualTo(!0), Xut.negate())
          });
        }
        async run(e) {
          await e.get(oc).open(st.parse("https://cursor.com/onboard"));
        }
      }, ORs.ID = Kis, ORs.LABEL = "Start Cloud Agent Setup", Dyv = ORs, Ht(Dyv), FRs = class Uso extends ln {
        constructor() {
          super({
            id: Uso.ID,
            title: {
              value: Uso.LABEL,
              original: Uso.LABEL
            },
            category: Zi.Cursor,
            f1: !0,
            precondition: ft.and(gJ.isEqualTo(!0), Xut.negate())
          });
        }
        async run(e) {
          await e.get(oc).open(st.parse("https://cursor.com/onboard"));
        }
      }, FRs.ID = Kif, FRs.LABEL = "Restart Cloud Agent Environment Setup", Nyv = FRs, Ht(Nyv), Ht(class extends ln {
        constructor() {
          super({
            id: OTd,
            title: {
              value: "Add model to switcher",
              original: "Add model to switcher"
            },
            f1: !1
          });
        }
        async run(t, e, n) {
          const i = t.get(Ql),
            r = t.get(sr),
            s = (await i.getMultipleModelDetails({
              specificModelField: n
            })).map(o => o.modelName).filter(o => o !== void 0);
          s.push(e), r.executeCommand(Eni, s.join(","), n);
        }
      }), iQl = class extends ln {
        constructor(t, e) {
          super({
            id: t,
            title: {
              value: e,
              original: e
            },
            f1: !1,
            icon: yt.addTwo,
            precondition: gJ.isEqualTo(!0)
          });
        }
        async run(t) {
          const e = t.get(Uy),
            i = t.get(no).selectedComposerId;
          await e.showAndFocus(i, {
            view: "pane"
          });
        }
      }, BRs = class $vu extends iQl {
        constructor() {
          super($vu.ID, $vu.LABEL);
        }
      }, BRs.ID = "workbench.action.backgroundComposer.createNewComposerWithPrevContext", BRs.LABEL = "New Chat", URs = BRs, jRs = class Hvu extends iQl {
        constructor() {
          super(Hvu.ID, Hvu.LABEL);
        }
      }, jRs.ID = "workbench.action.backgroundComposer.createNewComposerTab", jRs.LABEL = "New Tab", $Rs = jRs, Ht(URs), Ht($Rs), Gi.appendMenuItem(Nt.ViewTitle, {
        command: {
          id: URs.ID,
          title: URs.LABEL,
          icon: yt.addTwo
        },
        alt: {
          id: $Rs.ID,
          title: $Rs.LABEL,
          icon: yt.addTwo
        },
        group: "navigation",
        when: ft.regex("view", new RegExp(`^${Vis}`)),
        order: 2
      }), rQl = class Yhy {
        static register() {
          us.registerCommand({
            id: Yhy.ID,
            handler: async (e, n) => {
              const i = e.get(XS);
              try {
                return await i.getBackgroundComposerInfo(n);
              } catch (r) {
                return console.error("[GetBackgroundComposerInfoCommand] Failed to get background composer info:", r), null;
              }
            }
          });
        }
      }, rQl.ID = "composer.getBackgroundComposerInfo", Lyv = rQl, Lyv.register(), sQl = class Xhy {
        static register() {
          us.registerCommand({
            id: Xhy.ID,
            handler: async e => {
              const n = e.get(OC),
                i = e.get(kr);
              try {
                return JXl(n, i).preferred?.url;
              } catch (r) {
                console.error("[GetCurrentWorkspaceRepoUrlCommand] Failed to get current workspace repo URL:", r);
                return;
              }
            }
          });
        }
      }, sQl.ID = "composer.getCurrentWorkspaceRepoUrl", Oyv = sQl, Oyv.register(), oQl = class Qhy {
        static register() {
          us.registerCommand({
            id: Qhy.ID,
            handler: async (e, n) => {
              const i = e.get(r0),
                r = n.expectedRepoUrl.replace("github.com/", ""),
                s = n.currentRepoUrl.replace("github.com/", ""),
                a = n.currentRepoUrl === "no repository open" ? `This background agent is for repository "${r}", but you don't have any repository open.

Please open the correct repository and try again.` : `This background agent is for repository "${r}", but your current workspace is on ${s}.

Please open the correct repository and try again`;
              await i.openDialog({
                title: "Incorrect Repository",
                message: a,
                primaryButton: {
                  id: "open-repo",
                  label: "OK"
                },
                dialogIcon: yt.repoForked,
                dialogIconColor: "var(--vscode-notificationsWarningIcon-foreground)"
              });
            }
          });
        }
      }, oQl.ID = "composer.showBackgroundAgentRepositoryMismatchDialog", Fyv = oQl, Fyv.register(), aQl = class Zhy {
        static register() {
          us.registerCommand({
            id: Zhy.ID,
            handler: async (e, n) => {
              const i = e.get(XS),
                r = typeof n == "string" ? n : n?.bcId;
              if (!r) throw new Error("bcId is required");
              try {
                await i.openBackgroundComposerAsChat(r);
              } catch (s) {
                throw console.error("[OpenBackgroundComposerAsChatCommand] Failed to open background composer as chat:", s), s;
              }
            }
          });
        }
      }, aQl.ID = "composer.openBackgroundComposerAsChat", lQl = aQl, lQl.register(), HRs = class qir extends ln {
        constructor() {
          super({
            id: qir.ID,
            title: {
              value: qir.LABEL,
              original: qir.LABEL
            },
            category: Zi.Cursor,
            f1: !0,
            precondition: ft.and(gJ.isEqualTo(!0), Xut.negate())
          });
        }
        async run(e) {
          const n = e.get(Pl),
            i = e.get(sr),
            s = (await n.input({
              title: qir.LABEL,
              prompt: "Enter a Cloud Agent ID to open",
              placeHolder: "bc-f6ef9ae1-c8fa-421b-bef0-dba60a486acc",
              ignoreFocusLost: !0,
              validateInput: async o => {
                const a = o.trim();
                return a ? a.startsWith("bc-") ? null : 'Cloud Agent ID must start with "bc-".' : "Please enter a Cloud Agent ID.";
              }
            }))?.trim();
          s && (await i.executeCommand(lQl.ID, s));
        }
      }, HRs.ID = "workbench.action.backgroundComposer.openCloudAgentById", HRs.LABEL = "Open Cloud Agent by ID", Byv = HRs, Ht(Byv), WRs = class jso extends ln {
        constructor() {
          super({
            id: jso.ID,
            title: {
              value: jso.LABEL,
              original: jso.LABEL
            },
            f1: !1,
            icon: yt.debugConsole,
            precondition: gJ.isEqualTo(!0),
            menu: {
              id: Nt.ViewTitle,
              group: "0_chatManage",
              order: 2,
              when: ft.regex("view", new RegExp(`^${Vis}`))
            }
          });
        }
        async run() {
          Ut.vscode?.ipcRenderer?.send("vscode:openDevTools");
        }
      }, WRs.ID = "workbench.action.backgroundComposer.openDevTools", WRs.LABEL = "Open DevTools", Uyv = WRs, Ht(Uyv), GRs = class $so extends ln {
        constructor() {
          super({
            id: $so.ID,
            title: {
              value: $so.LABEL,
              original: $so.LABEL
            },
            f1: !1,
            precondition: ft.and(gJ.isEqualTo(!0), XXl),
            keybinding: {
              primary: dt.CtrlCmd | Xe.Period,
              weight: 600
            }
          });
        }
        async run(e) {
          const n = e.get(RA),
            i = n.data.fullScreenWindowBcId;
          if (!i) return;
          const r = n.data.backgroundComposers.find(a => a.bcId === i);
          if (!r) return;
          const s = r.peekContentTab ?? "diffs",
            o = r.isLoaded && !r.peekContentIsLoadingDetailedComposer && !r.peekContentDetailedComposerError;
          s === "diffs" ? n.setData("backgroundComposers", a => a.bcId === i, "peekContentTab", "chat") : s === "chat" && o && n.setData("backgroundComposers", a => a.bcId === i, "peekContentTab", "diffs");
        }
      }, GRs.ID = "workbench.action.backgroundComposer.togglePeekContentTab", GRs.LABEL = "Toggle Between Chat and Diffs", jyv = GRs, Ht(jyv), qRs = class Hso extends ln {
        constructor() {
          super({
            id: Hso.ID,
            title: {
              value: Hso.LABEL,
              original: Hso.LABEL
            },
            f1: !1,
            precondition: ft.and(gJ.isEqualTo(!0), XXl, wyv)
          });
        }
        async run(e, n) {
          const i = e.get(RA),
            r = e.get(XS),
            s = e.get($r),
            o = n.bcId,
            a = n.convertToLocal ?? !1;
          if (o) {
            i.setData("backgroundComposers", l => l.bcId === o, "isCheckingOutLocally", !0);
            try {
              await r.checkoutLocallyFromBcWindow(o, a);
            } catch (l) {
              s.error(`Failed to checkout locally: ${l?.message ?? String(l)}. Do you have changes in submodules?`);
            } finally {
              i.setData("backgroundComposers", l => l.bcId === o, "isCheckingOutLocally", !1);
            }
          }
        }
      }, qRs.ID = "workbench.action.backgroundComposer.checkoutLocallyFromPeekContent", qRs.LABEL = "Checkout Branch Locally", cQl = qRs, Ht(cQl);
    }
  }),
  $yv,
  DCw = L({
    "useBackgroundComposerSupports.js"() {
      "use strict";

      E(), _i(), $yv = () => vt(() => ({
        supportsGit: !0,
        supportsLink: !0,
        supportsCursorRules: !0,
        supportsCursorCommands: !0,
        supportsSkills: !0,
        supportsSubagents: !0,
        supportsNotepads: !0,
        supportsComposers: !0,
        supportsFilesAndFolders: !0,
        supportsFiles: !1,
        supportsTerminal: !0,
        supportsProjects: !0
      }));
    }
  });
function NCw(t) {
  const e = as(),
    [n, i] = Yt(0),
    [r, s] = Yt(null);
  jn(() => {
    const d = r();
    if (!d) return;
    const h = new ResizeObserver(() => {
      i(d.clientHeight);
    });
    h.observe(d), Zn(() => {
      h.disconnect();
    });
  });
  const o = jMn(),
    a = d => {
      if (!d) return [];
      const h = [];
      return (d.diff?.diffs || []).forEach(p => {
        h.push({
          fileDiff: p,
          submodulePath: void 0
        });
      }), (d.submoduleDiffs || []).forEach(p => {
        (p.diff?.diffs || []).forEach(f => {
          h.push({
            fileDiff: {
              ...f,
              from: f.from.startsWith("/") ? f.from : MT(p.relativePath, f.from),
              to: f.to.startsWith("/") ? f.to : MT(p.relativePath, f.to)
            },
            submodulePath: p.relativePath
          });
        });
      }), h;
    },
    l = d => d.to === "/dev/null" ? d.from : d.to,
    c = vt(() => a(t.detailedDiff)),
    u = vt(() => APg(c().map(d => l(d.fileDiff))));
  return Ie(Bt, {
    get when() {
      return t.isFileListExpanded;
    },
    get children() {
      var d = VRs();
      return d.style.setProperty("margin-top", "2px"), d.style.setProperty("background", "color-mix(in srgb, var(--vscode-editor-background) 40%, transparent)"), d.style.setProperty("border-top-left-radius", "4px"), d.style.setProperty("border-top-right-radius", "4px"), d.style.setProperty("contain", "paint"), je(d, Ie(gI, {
        style: {
          height: "100%"
        },
        contentStyle: {
          display: "flex",
          "flex-direction": "column"
        },
        innerContainerStyle: {
          "min-height": "unset"
        },
        scrollingDirection: "vertical",
        nonReactiveElementOptions: {
          alwaysConsumeMouseWheel: !0
        },
        get children() {
          var h = VRs();
          return td(s, h), je(h, Ie(Nu, {
            get each() {
              return c();
            },
            children: p => {
              const f = p.fileDiff,
                g = l(f),
                _ = u()[g] ?? g;
              return (() => {
                var b = Wyv(),
                  y = b.firstChild,
                  S = y.firstChild;
                return b.addEventListener("click", k => {
                  if (k.defaultPrevented) return;
                  const w = t.bcId,
                    T = g;
                  e.backgroundComposerDataService.setData("backgroundComposers", I => I.bcId === w, "peekPendingJumpFullPath", T);
                }), b.style.setProperty("display", "flex"), b.style.setProperty("align-items", "center"), b.style.setProperty("justify-content", "space-between"), b.style.setProperty("gap", "4px"), b.style.setProperty("cursor", "pointer"), b.style.setProperty("border-radius", "4px"), b.style.setProperty("padding", "1.5px 4px"), b.style.setProperty("padding-right", "6px"), b.style.setProperty("height", "20px"), y.style.setProperty("display", "flex"), y.style.setProperty("align-items", "center"), y.style.setProperty("gap", "4px"), y.style.setProperty("min-width", "0"), y.style.setProperty("flex", "1"), je(y, Ie(Bt, {
                  get when() {
                    return o();
                  },
                  get children() {
                    var k = Hyv();
                    return k.style.setProperty("margin-right", "-4px"), k.style.setProperty("scale", "0.9"), k.style.setProperty("height", "14px"), k.style.setProperty("display", "flex"), k.style.setProperty("align-items", "center"), je(k, Ie(AMe, {
                      fileName: g,
                      get workspaceContextService() {
                        return e.workspaceContextService;
                      },
                      get modelService() {
                        return e.modelService;
                      },
                      get languageService() {
                        return e.languageService;
                      },
                      height: 14
                    })), k;
                  }
                }), S), S.style.setProperty("font-size", "12px"), S.style.setProperty("white-space", "nowrap"), S.style.setProperty("overflow", "hidden"), S.style.setProperty("text-overflow", "ellipsis"), S.style.setProperty("line-height", "120%"), S.style.setProperty("color", "var(--vscode-input-foreground)"), je(S, _), b;
              })();
            }
          })), h;
        }
      })), Wn(h => (h = Math.min(n(), 140) + "px") != null ? d.style.setProperty("height", h) : d.style.removeProperty("height")), d;
    }
  });
}