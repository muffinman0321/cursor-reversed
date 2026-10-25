function Sum(e) {
  const t = xr(),
    [n, i, r] = yae(),
    [s, o, a] = yae(),
    [c, l, u] = yae(),
    h = Ug(),
    p = $a(h, mum),
    g = fe => h.set(mum, fe),
    f = $a(h, gum),
    v = fe => h.set(gum, fe),
    b = $a(h, fum),
    y = fe => h.set(fum, fe),
    w = $a(h, vum),
    E = fe => h.set(vum, fe),
    x = $a(h, _um),
    A = fe => h.set(_um, fe),
    {
      showHover: M,
      hideHover: D
    } = SB(0),
    L = (fe, me) => {
      M({
        content: me,
        target: fe.currentTarget,
        appearance: {
          showPointer: !0,
          compact: !0
        },
        position: {
          hoverPosition: Al.RIGHT
        },
        additionalClasses: ["chat-hover-tooltip"]
      });
    },
    O = fe => ({
      onFocus: me => L(me, fe),
      onBlur: D,
      onMouseEnter: me => L(me, fe),
      onMouseLeave: D
    }),
    F = Rh(t.storageService, "bugbotDeepReviewDefault");
  Rn(() => F.dispose());
  const [H] = tIe(F),
    B = $a(h, bum),
    G = fe => h.set(bum, fe);
  sn(() => {
    H(), G(void 0);
  });
  const j = () => B() ?? H() ?? !1,
    q = fe => G(fe),
    z = He(() => {
      const fe = b();
      return fe.length === 0 ? [{
        id: "no-branches",
        title: "No branches",
        isDisabled: !0
      }] : fe.map(me => ({
        id: `branch-${me}`,
        title: me,
        showType: f() === me ? "check" : void 0,
        onClick: () => {
          e.isRunning || (v(me), a());
        },
        isDisabled: e.isRunning,
        closeMenuOnClick: !0
      }));
    }),
    Y = He(() => [{
      id: "approach-quick",
      title: "Quick",
      showType: j() ? void 0 : "check",
      onClick: () => {
        e.isRunning || (q(!1), u());
      },
      isDisabled: e.isRunning,
      closeMenuOnClick: !0,
      ...O("Balance quality and speed")
    }, {
      id: "approach-deep",
      title: "Deep",
      showType: j() ? "check" : void 0,
      onClick: () => {
        e.isRunning || (q(!0), u());
      },
      isDisabled: e.isRunning,
      closeMenuOnClick: !0,
      ...O("Thorough, higher-cost analysis")
    }]);
  let Z, X;
  const K = () => {
      const fe = [];
      Z && fe.push(Z);
      const me = Z?.closest(".bugbot-review-popup");
      return me && me.querySelectorAll(".bugbot-mode-cell, .bugbot-deep-review-row").forEach(ye => fe.push(ye)), X && fe.push(X), fe;
    },
    Q = fe => {
      if (fe.key === "Escape") {
        fe.preventDefault(), fe.stopPropagation(), ee();
        return;
      }
      const me = document.activeElement,
        Ce = me === Z;
      if (fe.key === "ArrowDown" || fe.key === "ArrowUp") {
        if (Ce) return;
        const ye = K();
        if (ye.length === 0) return;
        let ke = ye.indexOf(me);
        ke === -1 && (ke = ye.findIndex(Ne => Ne.contains(me) || me.contains(Ne))), fe.preventDefault(), fe.stopPropagation();
        let Re;
        fe.key === "ArrowDown" ? Re = ke === -1 ? 0 : (ke + 1) % ye.length : Re = ke === -1 ? ye.length - 1 : (ke - 1 + ye.length) % ye.length, ye[Re]?.focus();
      }
      if (fe.key === "Enter" || fe.key === " ") {
        if (me?.classList.contains("bugbot-mode-cell")) fe.preventDefault(), fe.stopPropagation(), me.click();else if (me?.classList.contains("bugbot-deep-review-row")) {
          fe.preventDefault(), fe.stopPropagation();
          const ye = me.querySelector(".bugbot-branch-trigger");
          if (ye) {
            const ke = ye.getBoundingClientRect();
            le(ke);
          }
        }
      }
    },
    te = (fe, me) => {
      if (fe.key === "Escape") {
        fe.preventDefault(), fe.stopPropagation(), ee();
        return;
      }
      if (fe.key === "ArrowDown" || fe.key === "ArrowUp") {
        fe.preventDefault(), fe.stopPropagation();
        const Ce = me.closest(".bugbot-menu-section");
        if (!Ce) return;
        const ye = Array.from(Ce.querySelectorAll(".bugbot-mode-cell"));
        if (ye.length === 0) return;
        const ke = ye.indexOf(me);
        let Re;
        fe.key === "ArrowDown" ? Re = (ke + 1) % ye.length : Re = (ke - 1 + ye.length) % ye.length, ye[Re]?.focus();
      }
      if (fe.key === "Enter" || fe.key === " ") {
        fe.preventDefault(), fe.stopPropagation(), me.click();
        const Ce = me.querySelector(".bugbot-branch-trigger");
        if (Ce && !e.isRunning) {
          ne();
          const ye = Ce.getBoundingClientRect();
          ce(ye);
        }
      }
      if (fe.key === "ArrowRight") {
        const Ce = me.querySelector(".bugbot-branch-trigger");
        if (Ce && !e.isRunning) {
          fe.preventDefault(), fe.stopPropagation(), me.click(), ne();
          const ye = Ce.getBoundingClientRect();
          ce(ye);
        }
      }
    },
    ee = () => {
      A(!1), r(), a(), u();
    },
    ne = async () => {
      try {
        const [fe, me] = await Promise.all([t.gitContextService.getAllBranchNames({
            sortBy: "committerdate",
            includeRemotes: !1
          }).then(ye => ye ?? []), t.gitContextService.getDefaultBranch({
            withoutOrigin: !0
          }).catch(() => {})]),
          Ce = [];
        me !== void 0 && Ce.push(me);
        for (const ye of fe) ye !== me && Ce.push(ye);
        y(Ce.slice(0, 12)), !f() && me && v(me);
      } catch {}
    },
    oe = (fe, me, Ce, ye, ke) => {
      Ce() && ye();
      const Re = fe.left + fe.width - me,
        Ne = Math.max(8, Math.min(Re, window.innerWidth - me - 8)),
        Ke = fe.bottom + 4;
      ke({
        x: Ne,
        y: Ke
      });
    },
    ce = fe => {
      oe(fe, 200, s, a, o);
    },
    le = fe => {
      oe(fe, 140, c, u, l);
    },
    ue = fe => {
      c() ? u() : le(fe);
    },
    de = fe => {
      if (fe.preventDefault(), fe.stopPropagation(), !e.isRunning) if (g("workingTree"), ne(), s()) a();else {
        const me = fe.currentTarget.getBoundingClientRect();
        ce(me);
      }
    },
    pe = fe => ({
      type: "radio",
      name: "bugbot-scope",
      tabindex: -1,
      get checked() {
        return p() === fe;
      },
      onClick: me => {
        e.isRunning && (me.preventDefault(), me.stopPropagation());
      },
      onChange: () => {
        e.isRunning || g(fe);
      }
    });
  return [(() => {
    var fe = $SS(),
      me = fe.firstChild;
    return fe.addEventListener("mousedown", Ce => {
      if (Ce.preventDefault(), Ce.stopPropagation(), n()) {
        ee();
        return;
      }
      const ye = Ce.currentTarget.getBoundingClientRect(),
        ke = 320,
        Re = ye.left + ye.width / 2 - ke / 2,
        Ne = Math.max(8, Math.min(Re, window.innerWidth - ke - 8)),
        Ke = ye.bottom + 6;
      i({
        x: Ne,
        y: Ke
      }), ne();
    }), Dn(() => Ki(me, Ft.asClassName(Oe.chevronDown))), fe;
  })(), _e(Dt, {
    get when() {
      return n();
    },
    children: fe => _e(iSe, {
      animationType: "none",
      get position() {
        return fe();
      },
      onWheel: gCr,
      allowedOutsideClickElements: [".mentions-menu"],
      onClose: ee,
      get sections() {
        return [{
          type: "custom",
          content: (() => {
            var me = VSS(),
              Ce = me.firstChild,
              ye = Ce.firstChild,
              ke = Ce.nextSibling,
              Re = ke.nextSibling,
              Ne = Re.firstChild;
            ou(qe => {
              requestAnimationFrame(() => {
                Z?.focus();
              });
            }, me), me.addEventListener("keydown", Q), ye.addEventListener("input", qe => E(qe.currentTarget.value)), ye.addEventListener("wheel", gCr);
            var Ke = Z;
            return typeof Ke == "function" ? ou(Ke, ye) : Z = ye, Fe(ke, _e(Dt, {
              get when() {
                return (e.variant ?? "editor") === "editor";
              },
              get children() {
                return [(() => {
                  var qe = HSS();
                  return Fe(qe, _e(yum, {
                    get isRunning() {
                      return e.isRunning;
                    },
                    get deepReview() {
                      return j();
                    },
                    onToggle: ue
                  })), qe;
                })(), WSS(), (() => {
                  var qe = GSS(),
                    je = qe.firstChild,
                    it = je.firstChild,
                    Ge = it.firstChild,
                    Xe = je.nextSibling,
                    Be = Xe.firstChild,
                    dt = Be.firstChild;
                  return je.addEventListener("keydown", et => te(et, et.currentTarget)), je.addEventListener("click", () => {
                    e.isRunning || g("agent");
                  }), Boe(Ge, Fk(() => pe("agent")), !1, !1), Xe.addEventListener("keydown", et => te(et, et.currentTarget)), Xe.addEventListener("click", et => {
                    e.isRunning || et.target.closest(".bugbot-branch-trigger") || g("workingTree");
                  }), Boe(dt, Fk(() => pe("workingTree")), !1, !1), Fe(Xe, _e(uda, {
                    get text() {
                      return f() ?? "main";
                    },
                    get disabled() {
                      return e.isRunning;
                    },
                    onMouseDown: de
                  }), null), Dn(et => {
                    var Qe = e.isRunning ? -1 : 0,
                      lt = e.isRunning,
                      xe = e.isRunning ? -1 : 0,
                      rt = e.isRunning;
                    return Qe !== et.e && Bs(je, "tabindex", et.e = Qe), lt !== et.t && Bs(je, "data-disabled", et.t = lt), xe !== et.a && Bs(Xe, "tabindex", et.a = xe), rt !== et.o && Bs(Xe, "data-disabled", et.o = rt), et;
                  }, {
                    e: void 0,
                    t: void 0,
                    a: void 0,
                    o: void 0
                  }), qe;
                })()];
              }
            }), null), Fe(ke, _e(Dt, {
              get when() {
                return (e.variant ?? "editor") === "scm";
              },
              get children() {
                var qe = jSS(),
                  je = qe.firstChild,
                  it = je.firstChild;
                return Fe(qe, _e(yum, {
                  get isRunning() {
                    return e.isRunning;
                  },
                  get deepReview() {
                    return j();
                  },
                  onToggle: ue
                }), je), je.addEventListener("keydown", Ge => te(Ge, Ge.currentTarget)), je.addEventListener("click", Ge => {
                  e.isRunning || Ge.target.closest(".bugbot-branch-trigger") || g("workingTree");
                }), Fe(je, _e(uda, {
                  get text() {
                    return f() ?? "main";
                  },
                  get disabled() {
                    return e.isRunning;
                  },
                  onMouseDown: de
                }), null), Dn(Ge => {
                  var Xe = e.isRunning ? -1 : 0,
                    Be = e.isRunning;
                  return Xe !== Ge.e && Bs(je, "tabindex", Ge.e = Xe), Be !== Ge.t && Bs(je, "data-disabled", Ge.t = Be), Ge;
                }, {
                  e: void 0,
                  t: void 0
                }), qe;
              }
            }), null), Ne.addEventListener("mouseleave", () => A(!1)), Ne.addEventListener("mouseenter", () => A(!0)), Fe(Ne, _e(Od, {
              setRef: qe => {
                X = qe;
              },
              variant: "primary",
              onClick: () => {
                const qe = (e.variant ?? "editor") === "scm" ? "workingTree" : p(),
                  je = e.isRunning;
                e.onRun(qe, w().trim() || void 0, qe === "workingTree" ? f() : void 0, j()), je || ee();
              },
              class: "bugbot-submit-btn",
              get leftContent() {
                return Wr(() => !!e.isRunning)() ? _e(Dt, {
                  get when() {
                    return x();
                  },
                  get fallback() {
                    return _e(lda, {
                      get progress() {
                        return e.progress;
                      },
                      class: "scm-review-spinner-large scm-review-spinner-neutral"
                    });
                  },
                  get children() {
                    return qSS();
                  }
                }) : void 0;
              },
              get children() {
                return e.isRunning ? "Reviewing" : "Find Issues";
              }
            })), Dn(() => ye.disabled = e.isRunning), Dn(() => ye.value = w()), me;
          })()
        }];
      }
    })
  }), _e(Dt, {
    get when() {
      return s();
    },
    children: fe => _e(iSe, {
      animationType: "none",
      get position() {
        return fe();
      },
      width: 200,
      onWheel: gCr,
      onClose: a,
      get sections() {
        return [{
          type: "items",
          items: z()
        }];
      },
      maxHeight: 300
    })
  }), _e(Dt, {
    get when() {
      return c();
    },
    children: fe => _e(iSe, {
      animationType: "none",
      get position() {
        return fe();
      },
      width: 140,
      onWheel: gCr,
      onClose: u,
      get sections() {
        return [{
          type: "items",
          items: Y()
        }];
      }
    })
  })];
}
var zSS = Et("<div><div class=editor-bugbot-run-btn><span>"),
  KSS = Et("<span class=editor-bugbot-stop-unified><span class=editor-bugbot-stop-square>");
function YSS(e) {
  const t = xr(),
    n = t.instantiationService.invokeFunction(p => p.get(ESe)),
    i = n.getSnapshot(),
    [r, s] = $t(i?.isRunning === !0),
    [o, a] = $t(i?.progress ?? 0),
    [c, l] = $t(!1),
    u = He(() => r() ? "Stop review" : "Start Agent Review");
  il(() => {
    const p = n.onDidChange(f => {
        s(!!f?.isRunning), a(f?.progress ?? 0);
      }),
      g = n.getSnapshot();
    s(!!g?.isRunning), a(g?.progress ?? 0), Rn(() => p.dispose());
  });
  const h = (p = "agent", g, f, v, b) => {
    if (r()) {
      n.cancel();
      return;
    }
    try {
      const w = e.entrypoint ?? "review_changes",
        E = v ? `${w}_expanded` : w;
      t.analyticsService.trackEvent("bug_bot.run_ide_bug_finder", {
        entrypoint: E
      });
    } catch {}
    a(0);
    const y = p === "agent" ? {
      kind: "allAgentChanges"
    } : {
      kind: "workingTree",
      ...(f ? {
        baseRef: f
      } : {})
    };
    iAt(t, {
      inBackgroundSubsidized: !1,
      where: {
        location: "allWorkspaces",
        source: y
      },
      ...(e.opts || {}),
      ...(g !== void 0 ? {
        instructionText: g
      } : {}),
      ...(b !== void 0 ? {
        deepReview: b
      } : {}),
      onProgress: w => {
        a(w), e.opts?.onProgress?.(w);
      }
    });
  };
  return (() => {
    var p = zSS(),
      g = p.firstChild,
      f = g.firstChild;
    return f.addEventListener("mouseleave", () => l(!1)), f.addEventListener("mouseenter", () => l(!0)), Fe(f, _e(Od, {
      variant: "outline",
      onClick: v => {
        v.preventDefault(), h("agent");
      },
      iconClass: "!text-[12px]",
      get hintText() {
        return u();
      },
      get class() {
        return `editor-bugbot-run-btn-main ${r() ? "is-running" : ""}`;
      },
      get leftContent() {
        return Wr(() => !!r())() ? _e(Dt, {
          get when() {
            return c();
          },
          get fallback() {
            return _e(lda, {
              get progress() {
                return o();
              },
              class: "editor-bugbot-spinner"
            });
          },
          get children() {
            return KSS();
          }
        }) : void 0;
      },
      get children() {
        return r() ? "Reviewing" : "Find Issues";
      }
    })), Fe(g, _e(Sum, {
      onRun: (v, b, y, w) => h(v, b, y, !0, w),
      get isRunning() {
        return r();
      },
      get progress() {
        return o();
      }
    }), null), Dn(() => Ki(p, `editor-bugbot-run-btn-container ${e.class || ""}`)), p;
  })();
}
$N(), Jw(), bL(), kB(), SH(), iIt(), I(), ti(), eh(), dB(), I();
function dda(e, t) {
  const n = [{
    id: "fix_in_chat",
    label: "Fix with Agent",
    onClick: t?.onFixInChat
  }, {
    id: "dismiss",
    label: "Dismiss",
    onClick: t?.onDismiss
  }, {
    id: "thumbs_up",
    label: "Thumbs Up",
    icon: "thumbsup",
    iconOnly: !0,
    position: "right",
    togglable: !0,
    pressed: t?.thumbsState === "up",
    pressedClass: "bugbot-thumbs-up-pressed",
    onClick: t?.onThumbsUp
  }, {
    id: "thumbs_down",
    label: "Thumbs Down",
    icon: "thumbsdown",
    iconOnly: !0,
    position: "right",
    togglable: !0,
    pressed: t?.thumbsState === "down",
    pressedClass: "bugbot-thumbs-down-pressed",
    onClick: t?.onThumbsDown
  }];
  return {
    id: e.id,
    locations: e.locations.map(i => ({
      file: i.file,
      startLine: i.startLine,
      endLine: i.endLine,
      codeLines: i.codeLines
    })),
    title: e.title ?? "Agent Review",
    description: e.description,
    source: "bugbot",
    confidence: e.confidence,
    category: e.category,
    severity: e.severity,
    actions: n,
    metadata: {
      bugReport: e
    }
  };
}
function XSS(e, t, n) {
  const i = e.locations?.find(s => typeof s.file == "string" && s.file.length > 0);
  if (!i) return;
  const r = Rbe(n, i.file);
  if (r) return t.find(s => {
    const o = s.goToFileUri ?? s.modifiedUri ?? s.originalUri;
    return o ? wnt(n, o) === r : !1;
  });
}
function ZSS(e, t, n, i, r, s) {
  return {
    thumbsState: i().get(e.id) ?? null,
    onFixInChat: async () => {
      uum(n);
      const o = await n.composerService.handleBugBotDeeplink(e, void 0, {
        fromEditor: !0
      });
      e.id && dum(n, {
        composer_id: o,
        bug_id: e.id,
        bug_category: e.category,
        bug_severity: e.severity,
        bug_confidence: e.confidence
      });
    },
    onDismiss: () => {
      e.id && hum(n, {
        bug_id: e.id,
        bug_category: e.category,
        bug_severity: e.severity,
        bug_confidence: e.confidence
      });
      try {
        const o = n.instantiationService.invokeFunction(a => a.get(ESe));
        e.id && o.dismissBug(e.id);
      } catch (o) {
        console.error("Failed to dismiss bug:", o);
      }
      t.removeComment(e.id);
    },
    onThumbsUp: async () => {
      const a = i().get(e.id) === "up" ? null : "up",
        c = new Map(i());
      c.set(e.id, a), r(c), t.removeComment(e.id);
      const l = dda(e, {
        ...s(),
        thumbsState: a
      });
      if (t.addComment(l), a === "up") try {
        await (await n.instantiationService.invokeFunction(p => p.get(ju)).aiClient()).recordIdeBugReaction({
          bugId: e.id,
          reaction: "thumbsUp"
        });
      } catch (u) {
        console.error("Failed to record thumbs up:", u);
      }
    },
    onThumbsDown: async () => {
      const a = i().get(e.id) === "down" ? null : "down",
        c = new Map(i());
      c.set(e.id, a), r(c), t.removeComment(e.id);
      const l = dda(e, {
        ...s(),
        thumbsState: a
      });
      if (t.addComment(l), a === "down") try {
        await (await n.instantiationService.invokeFunction(p => p.get(ju)).aiClient()).recordIdeBugReaction({
          bugId: e.id,
          reaction: "thumbsDown"
        });
      } catch (u) {
        console.error("Failed to record thumbs down:", u);
      }
    }
  };
}
function QSS(e) {
  const {
      vs: t,
      bugsList: n,
      resources: i,
      isBugbotEnabled: r
    } = e,
    [s, o] = $t(new Map()),
    a = (c, l) => {
      const u = () => ZSS(c, l, t, s, o, u);
      return u();
    };
  sn(() => {
    const c = r(),
      l = n(),
      u = i();
    if (!c || u.length === 0) {
      for (const g of u) {
        const f = g.comments.get();
        for (const v of f) v.source === "bugbot" && g.removeComment(v.id);
      }
      return;
    }
    const h = new Set();
    for (const g of u) {
      const f = g.comments.get();
      for (const v of f) v.source === "bugbot" && h.add(v.id);
    }
    const p = new Set(l.map(g => g.id));
    for (const g of u) {
      const f = g.comments.get();
      for (const v of f) v.source === "bugbot" && !p.has(v.id) && g.removeComment(v.id);
    }
    for (const g of l) {
      if (h.has(g.id)) continue;
      const f = XSS(g, u, t.workspaceContextService);
      if (!f) continue;
      const v = s().get(g.id) ?? null,
        b = dda(g, {
          thumbsState: v,
          ...a(g, f)
        });
      f.addComment(b);
    }
  });
}
X_p(), I(), Qt(), dB(), z7n();
async function JSS(e, t, n, i, r, s) {
  if (t.length === 0) return e;
  const o = new Map();
  for (const p of e) {
    const g = p.goToFileUri || p.modifiedUri || p.originalUri,
      f = g ? wnt(n, g) : void 0;
    f && o.set(f, p);
  }
  const a = t.filter(p => !o.has(p)),
    c = n.getWorkspace().folders || [],
    l = await Promise.all(a.map(async p => {
      for (const g of c) {
        const f = Ae.joinPath(g.uri, p);
        let v = !1;
        try {
          v = await i.exists(f);
        } catch {
          v = !1;
        }
        if (v) {
          const b = new fne({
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
            rel: p,
            item: b
          };
        }
      }
    })),
    u = new Map();
  for (const p of l) p && u.set(p.rel, p.item);
  const h = [];
  for (const p of t) {
    const g = o.get(p);
    if (g) {
      h.push(g);
      continue;
    }
    const f = u.get(p);
    f && h.push(f);
  }
  return h;
}
I(), Ve(), Ve(), Ve(), Ve(), Ve(), ti(), Rb(), xo(), we(), Qt(), wi(), yZ(), qp(), dB(), ho(), cE(), Jw(), Elr(), kB(), Sae();
var ekS = Et('<div class=commit-dropdown-menu><div><textarea class=commit-message-textarea placeholder="Commit message..."></textarea><div></div></div><div><div><div class=review-changes-selectable-cell></div></div><div></div><div><div>'),
  tkS = Et("<div>"),
  nkS = Et("<span class=review-changes-path-prefix><span class=review-changes-path-prefix-inner>"),
  ikS = Et("<div class=review-changes-selectable-cell><span class=review-changes-file-name>"),
  rkS = Et("<div class=diff-review-primary-actions>"),
  skS = 7e3;
function okS(e) {
  const n = (e instanceof Error ? e.message : String(e)).toLowerCase();
  return n.includes("please tell me who you are") || n.includes("user.name") || n.includes("user.email") || n.includes("author identity unknown");
}
function akS(e, t, n) {
  let i;
  return Promise.race([e.finally(() => clearTimeout(i)), new Promise((r, s) => {
    i = setTimeout(() => s(new Error(n)), t);
  })]);
}
function ckS(e, t) {
  return (wnt(e, t) ?? t.path).replace(/^\//, "").replace(/\/$/, "");
}
function lkS(e) {
  const t = Math.max(e.lastIndexOf("/"), e.lastIndexOf("\\"));
  return t >= 0 ? e.slice(t + 1) : e;
}
function hda() {
  const e = new Date(),
    t = e.getFullYear().toString() + "-" + (e.getMonth() + 1).toString().padStart(2, "0") + "-" + e.getDate().toString().padStart(2, "0"),
    n = Math.random().toString(36).substring(2, 6);
  return `${t}-${n}`;
}
function ukS(e) {
  const t = xr(),
    [n, i] = $t(!1);
  return _e(Od, {
    variant: "primary",
    onClick: async () => {
      i(!0);
      try {
        const s = t.instantiationService.invokeFunction(c => c.get(H0)),
          o = Array.from(s.repositories)[0];
        if (!o || !o.provider.rootUri) throw new Error("No repository found");
        await t.instantiationService.invokeFunction(c => c.get(Wn)).executeCommand("git.push", o.provider), e.onPushComplete(), t.analyticsService.trackEvent("diff_review.push_clicked");
      } catch (s) {
        const o = s instanceof Error ? s.message : String(s);
        t.notificationService.error(`Failed to push: ${o}`), console.error("[ReviewChangesPane] Push failed:", s);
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
function dkS(e) {
  return _e(Od, {
    variant: "primary",
    get onClick() {
      return e.handleCreatePr;
    },
    children: "Create PR"
  });
}
function hkS(e) {
  return _e(Od, {
    variant: "primary",
    disabled: !0,
    get disabledHintText() {
      return e.disabledHintText;
    },
    children: "Commit"
  });
}