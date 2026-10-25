function $kk(e, t) {
  const [n, i] = $t(null),
    r = {
      root: null,
      rootMargin: "0px",
      threshold: .01,
      ...t
    };
  return sn(() => {
    const s = n();
    if (!s) return;
    let o = !1;
    const a = new IntersectionObserver(c => {
      c.some(l => l.isIntersecting) && !o && (o = !0, e(), a.disconnect());
    }, r);
    a.observe(s), Rn(() => {
      a.disconnect();
    });
  }), i;
}
var Hkk = Et('<div class=scm-review-actions-container><div class=scm-review-run-split><button class="scm-review-run-wide scm-review-run-split-main"type=button></button><div class=scm-review-run-split-chevron-wrapper>'),
  Wkk = Et("<div><div class=scm-review-live-status role=status aria-live=polite>Reviewing your changes..."),
  Gkk = Et('<div class=scm-review-footer><div class=scm-review-footer-buttons><button class=scm-review-footer-secondary type=button title="Fix All Issues in Chat">Fix All Issues'),
  jkk = Et("<div><div class=scm-review-status-header role=status></div><ul class=scm-review-results role=list>"),
  Vkk = Et("<div class=scm-review-root><div class=scm-review-content>"),
  qkk = Et("<span class=scm-review-stop-unified><span class=scm-review-stop-square>"),
  zkk = Et("<span class=scm-review-button-content><span class=scm-review-button-label>Reviewing"),
  Kkk = Et("<span class=scm-review-button-content><span></span><span class=scm-review-button-label>"),
  Ykk = Et('<span title="No issues found"><span class=scm-review-text-full>No issues found</span><span class=scm-review-text-medium>No issues found</span><span class=scm-review-text-short>No issues found</span><span class=scm-review-text-minimal>No issues found'),
  Xkk = Et("<div class=scm-review-live-status role=status>"),
  Zkk = Et("<span><span class=scm-review-text-full>Review changes against <!> branch for issues.</span><span class=scm-review-text-medium>Review changes against <!>.</span><span class=scm-review-text-short>Review diffs vs. <!>.</span><span class=scm-review-text-minimal>Review diffs."),
  S2m = Et("<span>"),
  Qkk = Et("<ul class=scm-review-bug-list role=list>"),
  Jkk = Et("<li><button class=scm-review-file-header type=button><span class=scm-review-leading-icon></span><span class=scm-review-file-name>"),
  ewk = Et("<li class=scm-review-bug-item tabindex=0><div class=scm-review-bug-indent></div><div class=scm-review-bug-content><div class=scm-review-bug-desc-with-fix><div class=scm-review-bug-desc>"),
  twk = Et("<code class=scm-review-inline-code>");
function nwk() {
  const e = xr(),
    t = SEt(),
    n = Ffr(),
    [i, r] = $t(!1),
    [s, o] = $t(0),
    [a, c] = $t([]),
    [l, u] = $t(new Set()),
    [h, p] = $t(null),
    [g, f] = $t(null),
    [v, b] = $t(!1),
    y = "main",
    [w, E] = $t(y),
    [x, A] = $t(void 0),
    [M, D] = $t(void 0),
    [L, O] = $t(!1),
    [F, H] = $t(!1),
    B = $kk(() => {
      ASS(e);
    });
  il(() => {
    RSS(e);
    const de = e.inlineDiffService.onDidAcceptDiff(async Re => {
        const Ne = Re.composerMetadata?.composerId ?? "",
          Ke = e.composerDataService.getHandleIfLoaded(Ne);
        if (!Ke) return;
        const qe = bqn(e.composerDataService, Ke);
        if (qe.length === 0) return;
        const je = await e.aiCodeEventTrackingService.collectDiffMetadata(Ne, Re.inlineDiff, Re, Re.requestId);
        je && oum(e, qe, je), sum(e.composerDataService, Ke);
      }),
      pe = e.inlineDiffService.onDidAcceptPartialDiff(async Re => {
        const Ne = Re.diffInfo.composerMetadata?.composerId ?? "",
          Ke = e.composerDataService.getHandleIfLoaded(Ne);
        if (!Ke) return;
        const qe = bqn(e.composerDataService, Ke);
        if (qe.length === 0) return;
        const je = await e.aiCodeEventTrackingService.collectDiffMetadata(Ne, Re.inlineDiff, Re.diffInfo, Re.requestId);
        je && oum(e, qe, je), sum(e.composerDataService, Ke);
      }),
      fe = e.inlineDiffService.onDidRejectPartialDiff(async Re => {
        const Ne = Re.diffInfo.composerMetadata?.composerId ?? "",
          Ke = e.composerDataService.getHandleIfLoaded(Ne);
        if (!Ke) return;
        const qe = bqn(e.composerDataService, Ke);
        if (qe.length === 0) return;
        const je = await e.aiCodeEventTrackingService.collectDiffMetadata(Ne, Re.inlineDiff, Re.diffInfo);
        je && aum(e, qe, je);
      }),
      me = e.inlineDiffService.onDidRejectDiff(async Re => {
        const Ne = Re.composerMetadata?.composerId ?? "",
          Ke = e.composerDataService.getHandleIfLoaded(Ne);
        if (!Ke) return;
        const qe = bqn(e.composerDataService, Ke);
        if (qe.length === 0) return;
        const je = await e.aiCodeEventTrackingService.collectDiffMetadata(Ne, Re.inlineDiff, Re);
        je && aum(e, qe, je);
      }),
      ke = (e.environmentService.isGlass ? It.filter(e.composerEventService.onDidFinishStreamChatForWorkspace, Re => Re.workspaceIdentifier.id === e.workspaceContextService.getWorkspace().id) : e.composerEventService.onDidFinishStreamChat)(async Re => {
        const Ne = Re.composerId,
          Ke = e.composerDataService.getHandleIfLoaded(Ne);
        if (!Ke) return;
        const qe = bqn(e.composerDataService, Ke);
        if (qe.length !== 0) for (const je of Re.diffEvents) {
          const it = e.composerCodeBlockService.getInlineDiff(Ke, je.uri);
          if (!it || !je.codeblockId) continue;
          const Ge = je.diffInfo,
            Xe = await e.aiCodeEventTrackingService.collectDiffMetadata(je.composerId, it, Ge, je.generationUUID);
          Xe && MSS(e, qe, Xe);
        }
      });
    Rn(() => {
      de.dispose(), pe.dispose(), ke.dispose(), fe.dispose(), me.dispose();
    });
  }), il(() => {
    (async () => {
      try {
        const pe = await e.gitContextService.getDefaultBranch({
          withoutOrigin: !0
        });
        E(pe || y);
      } catch {}
    })();
  });
  const G = He(() => !i() && a().length === 0 && F() === !0 && L() === !1),
    j = de => l().has(de),
    q = de => {
      u(pe => {
        const fe = new Set(pe);
        return fe.has(de) ? fe.delete(de) : fe.add(de), fe;
      });
    },
    z = async (de, pe, fe) => {
      i() || (H(!1), c([]), o(0), cum(e, "run_button"), await iAt(e, {
        instructionText: de,
        deepReview: fe,
        onBugs: me => {
          c(me), DSS(e, me.length);
        },
        onProgress: me => o(me),
        inBackgroundSubsidized: !1,
        where: {
          location: "allWorkspaces",
          source: {
            kind: "workingTree",
            ...(pe ? {
              baseRef: pe
            } : {})
          }
        }
      }));
    },
    Y = (de, pe, fe) => {
      if (i()) {
        e.instantiationService.invokeFunction(Ce => Ce.get(ESe)).cancel();
        return;
      }
      NSS(e, "run_button"), z(de, pe, fe);
    };
  sn(() => {
    if (!n()) return;
    const de = e.instantiationService.invokeFunction(me => me.get(ESe)),
      pe = de.getSnapshot();
    pe && (c(pe.bugs), r(pe.isRunning), o(pe.progress ?? 0), A(pe.sourceKind), D(pe.composerId), O(pe.everHadBugs === !0), H(pe.state === "completed" && (pe.progress ?? 0) >= 100));
    const fe = de.onDidChange(me => {
      if (!me) {
        c([]), r(!1), o(0), O(!1), H(!1);
        return;
      }
      c(me.bugs), r(me.isRunning), o(me.progress ?? 0), O(me.everHadBugs === !0), H(me.state === "completed" && (me.progress ?? 0) >= 100), A(me.sourceKind), D(me.composerId);
    });
    Rn(() => fe.dispose());
  });
  const Z = (de, pe, fe, me) => {
      const Ce = e.composerDataService.selectedComposerHandle,
        ye = Ce ? e.composerDataService.getComposerData(Ce) : void 0;
      if (!eTt(de, e.workspaceContextService, ye)) {
        PSS(e, {
          cause: "sidebar_open",
          ...(me?.id ? {
            bugId: me.id
          } : {}),
          ...(e.cursorAuthenticationService.reactivePrivacyMode() ? {} : {
            file: de,
            description: me?.description,
            locations: me?.locations?.map(Ke => ({
              file: Ke.file,
              startLine: Ke.startLine,
              endLine: Ke.endLine
            }))
          })
        });
        return;
      }
      const Re = Rbe(e.workspaceContextService, de) ?? eMe(de).replace(/^\//, ""),
        Ne = e.composerDataService.selectedComposerId;
      if (Ne) {
        const Ke = e.editorService.activeEditor;
        if (Ke instanceof z4 && Ke.composerId === Ne) {
          const qe = new CustomEvent("bugbot-scroll-to-file", {
            detail: {
              file: Re,
              startLine: fe,
              endLine: fe
            }
          });
          window.dispatchEvent(qe), lum(e, Ne);
        } else lum(e, Ne), e.reviewChangesService.openOrUpdateReviewChangesEditor(Ne, {
          fromBugbot: !0,
          scrollToFile: Re,
          scrollToLine: fe
        });
      }
    },
    X = async de => {
      uum(e);
      const pe = await e.composerService.handleBugBotDeeplink(de, void 0, {
        fromEditor: !0
      });
      dum(e, {
        composer_id: pe,
        bug_id: de.id,
        bug_category: de.category,
        bug_severity: de.severity,
        bug_confidence: de.confidence
      });
    },
    K = de => {
      if (!de) {
        console.warn("Cannot dismiss bug without id");
        return;
      }
      const pe = a().find(me => me.id === de);
      hum(e, {
        bug_id: de,
        bug_category: pe?.category,
        bug_severity: pe?.severity,
        bug_confidence: pe?.confidence
      }), e.instantiationService.invokeFunction(me => me.get(ESe)).dismissBug(de);
    },
    Q = async () => {
      pum(e);
      const de = await e.composerService.handleBugBotFixAll(a());
    },
    te = He(() => {
      const de = new Map();
      for (const pe of a()) {
        const fe = pe.locations?.[0]?.file ?? "Unknown file";
        de.has(fe) || de.set(fe, []), de.get(fe).push(pe);
      }
      for (const [, pe] of de.entries()) pe.sort((fe, me) => {
        const Ce = fe.locations && fe.locations[0] && typeof fe.locations[0].startLine == "number" ? fe.locations[0].startLine : Number.MAX_SAFE_INTEGER,
          ye = me.locations && me.locations[0] && typeof me.locations[0].startLine == "number" ? me.locations[0].startLine : Number.MAX_SAFE_INTEGER;
        return Ce - ye;
      });
      return de;
    }),
    ee = He(() => {
      const de = x();
      if (de === "workingTree" || de === "branch") return "(Diff with Main Branch)";
      if (de === "singleCommit") return "(Latest Commit)";
      if (de === "pendingDiffs" || de === "allAgentChanges") {
        const pe = M();
        return pe ? `In Chat: ${e.composerDataService.getComposerTitle(pe)}` : "In Chat";
      }
      return "(Diff with Main Branch)";
    }),
    ne = He(() => {
      const de = a().length,
        pe = de === 1 ? "Issue" : "Issues";
      return `Found ${String(de)} Potential ${pe} ${ee()}`;
    }),
    [oe, ce] = $t(null),
    [le, ue] = $t(null);
  return (() => {
    var de = Vkk(),
      pe = de.firstChild;
    return ou(B, de), Fe(pe, _e(Dt, {
      get when() {
        return i() || a().length === 0;
      },
      get children() {
        var fe = Hkk(),
          me = fe.firstChild,
          Ce = me.firstChild,
          ye = Ce.nextSibling;
        return Ce.addEventListener("click", () => {
          Y();
        }), Ce.addEventListener("mouseleave", () => b(!1)), Ce.addEventListener("mouseenter", () => b(!0)), Fe(Ce, (() => {
          var ke = Wr(() => !!i());
          return () => ke() ? (() => {
            var Re = zkk(),
              Ne = Re.firstChild;
            return Fe(Re, _e(Dt, {
              get when() {
                return v();
              },
              get fallback() {
                return _e(lda, {
                  get progress() {
                    return s();
                  },
                  class: "scm-review-spinner-large scm-review-spinner-neutral"
                });
              },
              get children() {
                return qkk();
              }
            }), Ne), Re;
          })() : (() => {
            var Re = Kkk(),
              Ne = Re.firstChild,
              Ke = Ne.nextSibling;
            return Fe(Ke, () => G() ? "Review Again" : "Find Issues"), Dn(() => Ki(Ne, `${Ft.asClassName(Oe.bugbot)} !text-[14px]`)), Re;
          })();
        })()), Fe(ye, _e(Sum, {
          onRun: (ke, Re, Ne, Ke) => {
            Y(Re, Ne, Ke);
          },
          get isRunning() {
            return i();
          },
          get progress() {
            return s();
          },
          variant: "scm"
        })), Dn(ke => {
          var Re = !n(),
            Ne = !n(),
            Ke = i() ? "true" : "false",
            qe = n() ? i() ? "Stop Review" : "Agent Review" : "Agent Review Disabled";
          return Re !== ke.e && me.classList.toggle("scm-review-run-split-disabled", ke.e = Re), Ne !== ke.t && (Ce.disabled = ke.t = Ne), Ke !== ke.a && Bs(Ce, "aria-busy", ke.a = Ke), qe !== ke.o && Bs(Ce, "title", ke.o = qe), ke;
        }, {
          e: void 0,
          t: void 0,
          a: void 0,
          o: void 0
        }), fe;
      }
    }), null), Fe(pe, _e(Dt, {
      get when() {
        return Wr(() => !!i())() && a().length < 1;
      },
      get fallback() {
        return _e(Dt, {
          get when() {
            return Wr(() => !i())() && a().length === 0;
          },
          get children() {
            var fe = Xkk();
            return Fe(fe, _e(Dt, {
              get when() {
                return G();
              },
              get fallback() {
                return (() => {
                  var me = Zkk(),
                    Ce = me.firstChild,
                    ye = Ce.firstChild,
                    ke = ye.nextSibling,
                    Re = ke.nextSibling,
                    Ne = Ce.nextSibling,
                    Ke = Ne.firstChild,
                    qe = Ke.nextSibling,
                    je = qe.nextSibling,
                    it = Ne.nextSibling,
                    Ge = it.firstChild,
                    Xe = Ge.nextSibling,
                    Be = Xe.nextSibling;
                  return Fe(Ce, w, ke), Fe(Ne, w, qe), Fe(it, w, Xe), Dn(() => Bs(me, "title", `Review changes against ${w()} branch for issues.`)), me;
                })();
              },
              get children() {
                return Ykk();
              }
            }), null), Fe(fe, _e(bv, {
              get codicon() {
                return Oe.question;
              },
              onClick: () => {
                LSS(e), e.openerService.open("https://cursor.com/docs/agent/review#agent-review", {
                  openExternal: !0
                });
              },
              hintText: "Learn more about Agent Review",
              class: "scm-review-help-icon",
              size: 16
            }), null), fe;
          }
        });
      },
      get children() {
        return Wkk();
      }
    }), null), Fe(pe, _e(Dt, {
      get when() {
        return Wr(() => !i())() && a().length > 0;
      },
      get children() {
        var fe = Gkk(),
          me = fe.firstChild,
          Ce = me.firstChild;
        return Fe(me, _e(Od, {
          variant: "outline",
          onClick: () => {
            OSS(e, "review_again_button"), cum(e, "review_again_button"), z();
          },
          hintText: "Review Again",
          class: "scm-review-footer-outline",
          children: "Review Again"
        }), Ce), Ce.addEventListener("click", Q), fe;
      }
    }), null), Fe(pe, _e(Dt, {
      get when() {
        return a().length > 0;
      },
      get children() {
        var fe = jkk(),
          me = fe.firstChild,
          Ce = me.nextSibling;
        return Fe(me, ne), Fe(Ce, _e(Nm, {
          get each() {
            return Array.from(te().entries());
          },
          children: ([ye, ke]) => {
            const Re = ye.startsWith("/") ? ye : `${e.workspaceContextService.getWorkspace().folders[0]?.uri.fsPath ?? ""}/${ye}`,
              Ne = ke[0],
              Ke = Ne?.locations?.[0];
            return (() => {
              var qe = Jkk(),
                je = qe.firstChild,
                it = je.firstChild,
                Ge = it.nextSibling;
              return je.addEventListener("click", () => {
                ce(ye), ue(null), Ke && Z(ye, Ke.startLine, Ke.endLine, Ne);
              }), je.addEventListener("mouseleave", () => f(null)), je.addEventListener("mouseenter", () => f(ye)), Bs(je, "title", ye), it.addEventListener("click", Xe => {
                h() === ye && (Xe.stopPropagation(), q(ye));
              }), it.addEventListener("mouseleave", () => p(null)), it.addEventListener("mouseenter", () => p(ye)), Fe(it, _e(Dt, {
                get when() {
                  return g() === ye || !t();
                },
                get fallback() {
                  return _e(Epe, {
                    fileName: ye,
                    get uri() {
                      return Ae.file(Re);
                    },
                    get workspaceContextService() {
                      return e.workspaceContextService;
                    },
                    get modelService() {
                      return e.modelService;
                    },
                    get languageService() {
                      return e.languageService;
                    },
                    innerClass: "scm-review-file-icon-override"
                  });
                },
                get children() {
                  var Xe = S2m();
                  return Dn(() => Ki(Xe, `${Ft.asClassName(j(ye) ? Oe.chevronRight : Oe.chevronDown)}`)), Xe;
                }
              })), Fe(Ge, ye), Fe(qe, _e(Dt, {
                get when() {
                  return !j(ye);
                },
                get children() {
                  var Xe = Qkk();
                  return Fe(Xe, _e(Nm, {
                    each: ke,
                    children: Be => {
                      const dt = Be.locations?.[0];
                      return (() => {
                        var et = ewk(),
                          Qe = et.firstChild,
                          lt = Qe.nextSibling,
                          xe = lt.firstChild,
                          rt = xe.firstChild;
                        return et.addEventListener("keydown", Ue => {
                          (Ue.key === "Enter" || Ue.key === " ") && (Ue.preventDefault(), Be.id && (ue(Be.id), ce(null)), dt && (Z(dt.file, dt.startLine, dt.endLine, Be), window.dispatchEvent(new CustomEvent("bugbot-select-issue", {
                            detail: {
                              bugId: Be.id,
                              file: dt.file,
                              startLine: dt.startLine
                            }
                          }))));
                        }), et.addEventListener("click", () => {
                          Be.id && (ue(Be.id), ce(null)), dt && (Z(dt.file, dt.startLine, dt.endLine, Be), window.dispatchEvent(new CustomEvent("bugbot-select-issue", {
                            detail: {
                              bugId: Be.id,
                              file: dt.file,
                              startLine: dt.startLine
                            }
                          })));
                        }), Fe(rt, () => Be.title ?? iwk(Be.description)), Fe(xe, _e(Od, {
                          variant: "text",
                          onClick: Ue => {
                            Ue.stopPropagation(), X(Be);
                          },
                          hintText: "Fix with Agent",
                          class: "scm-review-bug-fix-button",
                          children: "Fix"
                        }), null), Fe(lt, _e(bv, {
                          get codicon() {
                            return Oe.xTwo;
                          },
                          onClick: Ue => {
                            Ue.stopPropagation(), K(Be.id);
                          },
                          hintText: "Dismiss Issue",
                          class: "scm-review-bug-action-icon-button"
                        }), null), Dn(Ue => {
                          var mt = Be.id !== void 0 && le() === Be.id,
                            at = dt ? `${dt.file}:${dt.startLine}-${dt.endLine}` : void 0;
                          return mt !== Ue.e && et.classList.toggle("scm-review-bug-item-selected", Ue.e = mt), at !== Ue.t && Bs(et, "title", Ue.t = at), Ue;
                        }, {
                          e: void 0,
                          t: void 0
                        }), et;
                      })();
                    }
                  })), Xe;
                }
              }), null), Dn(() => je.classList.toggle("scm-review-file-header-selected", oe() === ye)), qe;
            })();
          }
        })), fe;
      }
    }), null), de;
  })();
}
function iwk(e) {
  const n = e.split("`").map((i, r) => ({
    code: r % 2 === 1,
    value: i
  }));
  return _e(Nm, {
    each: n,
    children: i => i.code ? (() => {
      var r = twk();
      return Fe(r, () => i.value), r;
    })() : (() => {
      var r = S2m();
      return Fe(r, () => i.value), r;
    })()
  });
}
var rwk = (e, t) => IS(() => _e(nwk, {}), e, t),
  Wct = class extends KI {
    constructor(e, t, n, i, r, s, o, a, c, l) {
      const u = {
        ...e,
        showActions: ijn.Default,
        minimumBodySize: Wct.DEFAULT_MINIMUM_BODY_SIZE
      };
      super(u, t, n, i, r, s, o, a, c, l), this.instantiationService = o, this.solidRendering = this._register(new on());
    }
    renderBody(e) {
      super.renderBody(e), e.classList.add("scm-review-container"), this.solidRendering.value = rwk(e, this.instantiationService), this.installAutoSizing(e);
    }
    installAutoSizing(e) {
      if (this.orientation !== Ap.VERTICAL) return;
      const t = e.querySelector(".scm-review-content");
      if (!t) return;
      const n = () => {
        const i = Math.max(Wct.DEFAULT_MINIMUM_BODY_SIZE, Math.ceil(t.getBoundingClientRect().height)),
          r = this.viewDescriptorService.getViewContainerByViewId(this.id),
          s = r ? this.viewDescriptorService.getViewContainerModel(r)?.visibleViewDescriptors.length ?? 0 : 0;
        this.minimumBodySize = i, this.maximumBodySize = s > 1 ? i : Number.POSITIVE_INFINITY;
      };
      n(), this.contentResizeObserver?.disconnect(), this.contentResizeObserver = new ResizeObserver(() => {
        n();
      }), this.contentResizeObserver.observe(t);
    }
    dispose() {
      this.contentResizeObserver?.disconnect(), this.contentResizeObserver = void 0, this.solidRendering.clear(), super.dispose();
    }
  };
Wct.ID = iat, Wct.TITLE = De(9139, "Review"), Wct.DEFAULT_MINIMUM_BODY_SIZE = 68, Wct = re([C(1, Yr), C(2, Jo), C(3, qt), C(4, Tn), C(5, ah), C(6, wt), C(7, zs), C(8, Gr), C(9, _a)], Wct), I(), qn(), Jt(), Cse(), C6(), Ky(), kg(), we(), Ya(), Ar(), ut(), Sn(), dn(), ka(), yu(), nt(), ao(), Em(), lo(), oc(), us(), bd(), cE(), eG(), ep(), Rb(), ni(), gn(), Qt(), wi(), zo(), br(), Si(), bp(), I(), Ct(), Ui(), we(), Jt(), eF(), cE(), TH(), QMe(), $i(), B0(), nt(), ka(), dn(), wi(), ao(), ni(), zo(), tg(), us(), Em(), Sn(), gn(), Ag(), Wi(), Ky(), I();
function k2m(e) {
  if (n7(e)) return `repo:${e.provider.id}`;
  if (wIe(e)) return `input:${e.repository.provider.id}`;
  if (uOe(e)) return `actionButton:${e.repository.provider.id}`;
  if (DH(e)) return `resourceGroup:${e.provider.id}/${e.id}`;
  if (lSe(e)) {
    const t = e.resourceGroup;
    return `resource:${t.provider.id}/${t.id}/${e.sourceUri.toString()}`;
  } else if (vot(e)) {
    const t = e.context;
    return `folder:${t.provider.id}/${t.id}/$FOLDER/${e.uri.toString()}`;
  } else throw new Error("Invalid tree element");
}
function swk(e, t, n, i) {
  return n7(e) ? n > 1 && e !== i : DH(e) || vot(e) ? !1 : (t?.expanded ?? []).indexOf(k2m(e)) === -1;
}
I(), we(), Ui(), Fnt(), Ls(), Sn(), cE();
var k7 = (e => (e.List = "list", e.Tree = "tree", e))(k7 || {}),
  gje = (e => (e.Path = "path", e.Name = "name", e.Status = "status", e))(gje || {}),
  owk = class {
    constructor(e, t) {
      this.viewMode = e, this.viewSortKey = t;
    }
    compare(e, t) {
      if (n7(e)) {
        if (!n7(t)) throw new Error("Invalid comparison");
        return 0;
      }
      if (wIe(e)) return -1;
      if (wIe(t)) return 1;
      if (uOe(e)) return -1;
      if (uOe(t)) return 1;
      if (DH(e)) return DH(t) ? 0 : -1;
      if (this.viewMode() === "list") {
        if (this.viewSortKey() === "name") {
          const c = _o(e.sourceUri),
            l = _o(t.sourceUri);
          return eNe(c, l);
        }
        if (this.viewSortKey() === "status") {
          const c = e.decorations.tooltip ?? "",
            l = t.decorations.tooltip ?? "";
          if (c !== l) return k5(c, l);
        }
        const o = e.sourceUri.fsPath,
          a = t.sourceUri.fsPath;
        return vBn(o, a);
      }
      const n = $z.isResourceNode(e),
        i = $z.isResourceNode(t);
      if (n !== i) return n ? -1 : 1;
      const r = $z.isResourceNode(e) ? e.name : _o(e.sourceUri),
        s = $z.isResourceNode(t) ? t.name : _o(t.sourceUri);
      return eNe(r, s);
    }
  },
  GIa = class extends Ee {
    constructor(e, t, n) {
      super(), this.viewMode = e, this.configurationService = t, this.scmViewService = n;
    }
    limitRenderedChildren(e) {
      const t = this.configurationService.getValue("scm.maxRenderedResources");
      return typeof t == "number" && t > 0 && e.length > t ? e.slice(0, t) : e;
    }
    async getChildren(e) {
      const t = this.scmViewService.visibleRepositories.length,
        n = this.configurationService.getValue("scm.showActionButton") === !0,
        i = this.configurationService.getValue("scm.alwaysShowRepositories") === !0;
      if (SQo(e) && (t > 1 || i)) return this.scmViewService.visibleRepositories;
      if (SQo(e) && t === 1 && !i || n7(e)) {
        const r = [];
        e = n7(e) ? e : this.scmViewService.visibleRepositories[0];
        const s = e.provider.actionButton.get(),
          o = e.provider.groups;
        return e.input.visible && r.push(e.input), n && s && r.push({
          type: "actionButton",
          repository: e,
          button: s
        }), (o.some(c => c.resources.length > 0) || t === 1 && (!n || !s)) && r.push(...o), r;
      } else if (DH(e)) {
        if (this.viewMode() === "list") return this.limitRenderedChildren(e.resources);
        if (this.viewMode() === "tree") {
          const r = [];
          for (const s of e.resourceTree.root.children) r.push(s.element && s.childrenCount === 0 ? s.element : s);
          return this.limitRenderedChildren(r);
        }
      } else if (vot(e)) {
        const r = [];
        for (const s of e.children) r.push(s.element && s.childrenCount === 0 ? s.element : s);
        return this.limitRenderedChildren(r);
      }
      return [];
    }
    getParent(e) {
      if (vot(e)) {
        if (e.parent === e.context.resourceTree.root) return e.context;
        if (e.parent) return e.parent;
        throw new Error("Invalid element passed to getParent");
      } else if (lSe(e)) {
        if (this.viewMode() === "list") return e.resourceGroup;
        const n = e.resourceGroup.resourceTree.getNode(e.sourceUri)?.parent;
        if (!n) throw new Error("Invalid element passed to getParent");
        return n === e.resourceGroup.resourceTree.root ? e.resourceGroup : n;
      } else {
        if (wIe(e)) return e.repository;
        if (DH(e)) {
          const t = this.scmViewService.visibleRepositories.find(n => n.provider === e.provider);
          if (!t) throw new Error("Invalid element passed to getParent");
          return t;
        } else throw new Error("Unexpected call to getParent");
      }
    }
    hasChildren(e) {
      if (SQo(e)) return this.scmViewService.visibleRepositories.length !== 0;
      if (n7(e)) return !0;
      if (wIe(e)) return !1;
      if (uOe(e)) return !1;
      if (DH(e)) return !0;
      if (lSe(e)) return !1;
      if ($z.isResourceNode(e)) return e.childrenCount > 0;
      throw new Error("hasChildren not implemented.");
    }
  };
GIa = re([C(1, qt), C(2, O8)], GIa), bd(), ut(), Vn(), Nc(), KP(), Gl(), Cc(), qn(), Ls(), XC(), e9t(), lo(), ap(), xu(), Hr(), $ft(), Si(), Ar(), I(), we(), Ya(), Jt(), cE(), QMe(), ka(), wi(), zo(), rf(), ID(), ni(), dn(), ao(), ap(), yu(), Ff();
var w2m = class extends fA {
    constructor(e) {
      super(), this.getSelectedRepositories = e;
    }
    async runAction(e, t) {
      if (!(e instanceof iv)) return super.runAction(e, t);
      const n = this.getSelectedRepositories().map(r => r.provider),
        i = n.some(r => r === t) ? n : [t];
      await e.run(...i);
    }
  },
  Gct = class {
    constructor(e, t, n, i, r, s, o, a, c, l) {
      this.toolbarMenuId = e, this.actionViewItemProvider = t, this.commandService = n, this.contextKeyService = i, this.contextMenuService = r, this.hoverService = s, this.keybindingService = o, this.menuService = a, this.scmViewService = c, this.telemetryService = l;
    }
    get templateId() {
      return Gct.TEMPLATE_ID;
    }
    renderTemplate(e) {
      e.classList.contains("monaco-tl-contents") && e.parentElement.parentElement.querySelector(".monaco-tl-twistie").classList.add("force-twistie");
      const t = Ze(e, ze(".scm-provider")),
        n = Ze(t, ze(".label")),
        i = this.hoverService.setupManagedHover(dh("mouse"), n, "", {}),
        r = Ze(n, ze("span.name")),
        s = Ze(n, ze("span.description")),
        o = Ze(t, ze(".actions")),
        a = new MI(o, {
          actionViewItemProvider: this.actionViewItemProvider,
          resetMenu: this.toolbarMenuId
        }, this.menuService, this.contextKeyService, this.contextMenuService, this.keybindingService, this.commandService, this.telemetryService),
        c = Ze(t, ze(".count")),
        l = new $ue(c, {}, kve),
        u = a.onDidChangeDropdownVisibility(p => t.classList.toggle("active", p)),
        h = T_(i, u, a);
      return {
        label: n,
        labelCustomHover: i,
        name: r,
        description: s,
        countContainer: c,
        count: l,
        toolBar: a,
        elementDisposables: new We(),
        templateDisposable: h
      };
    }
    renderElement(e, t, n, i) {
      const r = n7(e) ? e : e.element;
      n.name.textContent = r.provider.name, r.provider.rootUri ? (n.labelCustomHover.update(`${r.provider.label}: ${r.provider.rootUri.fsPath}`), n.description.textContent = r.provider.label) : (n.labelCustomHover.update(r.provider.label), n.description.textContent = "");
      let s = [],
        o = [],
        a = [];
      const c = () => {
        n.toolBar.setActions([...s, ...o], a);
      };
      n.elementDisposables.add(aw((h, p) => {
        s = (r.provider.statusBarCommands.read(h) ?? []).map(f => p.add(new h5p(f, this.commandService))), c();
      })), n.elementDisposables.add(Kc(h => {
        const p = r.provider.count.read(h) ?? p5p(r.provider);
        n.countContainer.setAttribute("data-count", String(p)), n.count.setCount(p);
      }));
      const l = this.scmViewService.menus.getRepositoryMenus(r.provider),
        u = this.toolbarMenuId === Le.SCMTitle ? l.titleMenu.menu : l.repositoryMenu;
      n.elementDisposables.add(kQo(u, (h, p) => {
        o = h, a = p, c();
      })), n.toolBar.context = r.provider;
    }
    renderCompressedElements() {
      throw new Error("Should never happen since node is incompressible");
    }
    disposeElement(e, t, n) {
      n.elementDisposables.clear();
    }
    disposeTemplate(e) {
      e.elementDisposables.dispose(), e.templateDisposable.dispose(), e.count.dispose();
    }
  };
Gct.TEMPLATE_ID = "repository", Gct = re([C(2, Wn), C(3, Tn), C(4, Jo), C(5, _a), C(6, Yr), C(7, hu), C(8, O8), C(9, jh)], Gct), yC(), x4(), mm(), P5(), tr(), IXe(), rf(), hi(), pN(), d1(), ul(), hR(), ID(), Lr(), mA(), yu(), I(), we(), Ya(), Qt(), ut(), ni(), nt(), $i(), cE(), rZt();
var fje = class {
  constructor(e, t) {
    this._scmService = e, this._activityService = t;
  }
  static getMultiDiffSourceUri(e, t) {
    return Ae.from({
      scheme: fje._scheme,
      query: JSON.stringify({
        repositoryUri: e,
        groupId: t
      })
    });
  }
  static parseUri(e) {
    if (e.scheme !== fje._scheme) return;
    let t;
    try {
      t = JSON.parse(e.query);
    } catch {
      return;
    }
    if (typeof t != "object" || t === null) return;
    const {
      repositoryUri: n,
      groupId: i
    } = t;
    if (!(typeof n != "string" || typeof i != "string")) return {
      repositoryUri: Ae.parse(n),
      groupId: i
    };
  }
  canHandleUri(e) {
    return fje.parseUri(e) !== void 0;
  }
  async resolveDiffSource(e) {
    const {
        repositoryUri: t,
        groupId: n
      } = fje.parseUri(e),
      i = await g9e(Yp(this, this._scmService.onDidAddRepository, () => [...this._scmService.repositories].find(a => a.provider.rootUri?.toString() === t.toString()))),
      r = await g9e(Yp(this, i.provider.onDidChangeResourceGroups, () => i.provider.groups.find(a => a.id === n))),
      o = Yp(this._activityService.onDidChangeActivity, () => [...this._activityService.getViewContainerActivities("workbench.view.scm")]).map(a => !a.some(c => c.badge instanceof nen));
    return await g9e(o, a => a), new awk(r, i);
  }
};
fje._scheme = "scm-multi-diff-source", fje = re([C(0, H0), C(1, MB)], fje);
var awk = class {
    constructor(e, t) {
      this._group = e, this._repository = t, this._resources = Yp(this._group.onDidChangeResources, () => this._group.resources.map(n => new GEt(n.multiDiffEditorOriginalUri, n.multiDiffEditorModifiedUri, n.sourceUri))), this.resources = new f3t(this._resources), this.contextKeys = {
        scmResourceGroup: this._group.id,
        scmProvider: this._repository.provider.contextValue
      };
    }
  },
  KZn = class extends Ee {
    constructor(e, t) {
      super(), this._register(t.registerResolver(e.createInstance(fje)));
    }
  };
KZn.ID = "workbench.contrib.scmMultiDiffSourceResolver", KZn = re([C(0, wt), C(1, n7n)], KZn);
var C2m = class ung extends vt {
  static async openMultiFileDiffEditor(t, n, i, r, s) {
    if (!i) return;
    const o = fje.getMultiDiffSourceUri(i.toString(), r);
    return await t.openEditor({
      label: n,
      multiDiffSource: o,
      options: s
    });
  }
  constructor() {
    super({
      id: "_workbench.openScmMultiDiffEditor",
      title: De(7862, "Open Changes"),
      f1: !1
    });
  }
  async run(t, n) {
    const i = t.get(hn);
    await ung.openMultiFileDiffEditor(i, n.title, Ae.revive(n.repositoryUri), n.resourceGroupId);
  }
};
nLe(), EXt(), Ya(), b$(), Hp();
function cwk(e, t) {
  if (!t) return [void 0, void 0];
  if (!t.label) return [LE(t), void 0];
  const n = _o(e),
    i = t.label,
    r = i.length - n.length,
    s = LE(t.score);
  if (i === n) return [s, void 0];
  const o = [],
    a = [];
  for (const c of s) c.start > r ? o.push({
    start: c.start - r,
    end: c.end - r
  }) : c.end < r ? a.push(c) : (o.push({
    start: 0,
    end: c.end - r
  }), a.push({
    start: c.start,
    end: r
  }));
  return [o, a];
}
var jct = class {
  constructor(e, t, n) {
    this.commandService = e, this.contextMenuService = t, this.notificationService = n, this.actionButtons = new Map();
  }
  get templateId() {
    return jct.TEMPLATE_ID;
  }
  renderTemplate(e) {
    e.parentElement.parentElement.querySelector(".monaco-tl-twistie").classList.add("force-no-twistie"), e.parentElement.parentElement.classList.add("cursor-default", "force-no-hover");
    const t = Ze(e, ze(".button-container")),
      n = new Iwk(t, this.contextMenuService, this.commandService, this.notificationService);
    return {
      actionButton: n,
      disposable: Ee.None,
      templateDisposable: n
    };
  }
  renderElement(e, t, n, i) {
    n.disposable.dispose();
    const r = new We(),
      s = e.element;
    n.actionButton.setButton(e.element.button), this.actionButtons.set(s, n.actionButton), r.add({
      dispose: () => this.actionButtons.delete(s)
    }), n.disposable = r;
  }
  renderCompressedElements() {
    throw new Error("Should never happen since node is incompressible");
  }
  focusActionButton(e) {
    this.actionButtons.get(e)?.focus();
  }
  disposeElement(e, t, n) {
    n.disposable.dispose();
  }
  disposeTemplate(e) {
    e.disposable.dispose(), e.templateDisposable.dispose();
  }
};
jct.DEFAULT_HEIGHT = 28, jct.TEMPLATE_ID = "actionButton", jct = re([C(0, Wn), C(1, Jo), C(2, pi)], jct);