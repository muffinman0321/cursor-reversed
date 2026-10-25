function w$y(e) {
  const t = Ug();
  t.set(uoa, !1), t.set(doa, 0), t.set(hoa, void 0), t.set(poa, void 0);
  const n = $a(t, uoa),
    i = de => t.set(uoa, de),
    r = $a(t, doa),
    s = de => t.set(doa, de),
    o = xr(),
    {
      composerService: a,
      scmService: c,
      commandService: l,
      viewsService: u,
      workspaceContextService: h,
      instantiationService: p
    } = o,
    {
      location: g
    } = Gfr(),
    {
      currentComposer: f
    } = $Ie(e.composerDataHandle),
    {
      showHover: v,
      hideHover: b
    } = SB(500),
    y = He(() => Ae.parse(e.file)),
    w = He(() => ldl(o, e.composerDataHandle())),
    E = He(() => f().createdFromBackgroundAgent?.bcId),
    x = $a(t, hoa),
    A = de => t.set(hoa, de),
    M = He(() => {
      const de = E();
      if (de) return o.backgroundComposerDataService.data.backgroundComposers.find(pe => pe.bcId === de);
    });
  sn(() => {
    const de = E();
    if (!de) {
      A(void 0);
      return;
    }
    const fe = M()?.diffChangesHash;
    let me = !1,
      Ce;
    const ye = o.composerLogService,
      ke = o.backgroundComposerCachedDetailsStorageService;
    (async (Ne = 10) => {
      for (let Ke = 0; Ke < Ne; Ke++) {
        if (me) return;
        try {
          const qe = await ke.getCachedDetails(de);
          if (!me && fe === qe?.diffChangesHash && qe?.detailedDiff) {
            A(qe.detailedDiff);
            return;
          }
        } catch (qe) {
          ye.error(`Failed to fetch background composer cached details (attempt ${Ke + 1}/${Ne}):`, qe);
        }
        if (me) return;
        await new Promise(qe => {
          Ce = setTimeout(qe, 100);
        });
      }
    })(), Rn(() => {
      me = !0, Ce !== void 0 && (clearTimeout(Ce), Ce = void 0);
    });
  });
  const [D] = tIe(o.diffChangeSourceRegistry.descriptorsObservable),
    L = He(() => {
      D();
      const de = e.composerDataHandle(),
        pe = y().toString();
      return o.composerCodeBlockService.getAllPendingDiffDescriptors(de).filter(fe => fe.uri.toString() === pe);
    }),
    O = He(() => E() ? !1 : L().length > 0),
    F = g8n(),
    H = He(() => !F()),
    B = He(() => L()[0]),
    G = He(() => {
      const de = y().toString();
      return L().filter(me => me.uri.toString() === de).flatMap(me => (me.changes ?? []).map(Ce => ({
        startLineNumber: me.currentRange.startLineNumber + Ce.addedRange.startLineNumber - 1
      }))).sort((me, Ce) => me.startLineNumber - Ce.startLineNumber);
    });
  sn(() => {
    G(), y(), s(0);
  });
  const j = $a(t, poa),
    q = de => t.set(poa, de);
  sn(() => {
    let de = !1;
    const pe = x();
    if (!pe) {
      q(void 0);
      return;
    }
    const fe = y(),
      me = o.workspaceContextService.asRelativePath(fe),
      Ce = Ne => {
        let Ke = Ne.startsWith("/") ? Ne.substring(1) : Ne;
        return Ke.startsWith("workspace/") && (Ke = Ke.substring(Ke.indexOf("/") + 1)), Ke = Ke.replace(/\\/g, "/"), Ke;
      },
      ye = Ce(me),
      ke = Ce(fe.path);
    (async () => {
      if (pe.diff?.diffs) for (const Ne of pe.diff.diffs) {
        if (de) return;
        const Ke = Ne.to !== "/dev/null" ? Ne.to : Ne.from,
          qe = Ce(Ke);
        if (qe === ye || qe === ke) {
          q({
            added: Ne.added,
            removed: Ne.removed
          });
          return;
        }
      }
      if (pe.submoduleDiffs) {
        for (const Ne of pe.submoduleDiffs) if (Ne.diff?.diffs) for (const Ke of Ne.diff.diffs) {
          if (de) return;
          const qe = Ke.to !== "/dev/null" ? Ke.to : Ke.from,
            je = Ne.relativePath ? `${Ne.relativePath}/${qe}` : qe,
            it = Ce(je);
          if (it === ye || it === ke) {
            q({
              added: Ke.added,
              removed: Ke.removed
            });
            return;
          }
        }
      }
      de || q(void 0);
    })(), Rn(() => {
      de = !0;
    });
  });
  const z = He(() => {
      const de = j();
      if (de) return de;
      const fe = L().filter(ye => ye.uri.toString() === y().toString());
      if (fe.length === 0) return {
        added: 0,
        removed: 0
      };
      let me = 0,
        Ce = 0;
      for (const ye of fe) for (const ke of ye.changes ?? []) me += ke.addedRange.endLineNumberExclusive - ke.addedRange.startLineNumber, Ce += ke.removedLinesOriginalRange.endLineNumberExclusive - ke.removedLinesOriginalRange.startLineNumber;
      return {
        added: me,
        removed: Ce
      };
    }),
    Y = p$y(),
    Z = He(() => {
      const de = y();
      Y();
      const pe = c.getRepository(de);
      if (pe) {
        for (const fe of pe.provider.groups) if (fe.id === "workingTree" || fe.id === "untracked") {
          const me = fe.resources.find(Ce => Ce.sourceUri.toString() === de.toString());
          if (me) return me;
        }
      }
    }),
    X = He(() => O() ? !1 : Z() !== void 0),
    K = async de => {
      de.stopPropagation();
      const pe = Z();
      if (pe) try {
        await l.executeCommand("git.stage", pe);
      } catch (fe) {
        o.composerLogService.error("Failed to stage file:", fe);
      }
    },
    Q = He(() => {
      const de = O(),
        pe = E(),
        fe = z(),
        me = e.getFileChangedInfo();
      return de || pe ? fe.added > 0 || fe.removed > 0 ? fe : me && (me.added > 0 || me.removed > 0) ? me : fe : me && (me.added > 0 || me.removed > 0) ? me : {
        added: 0,
        removed: 0
      };
    }),
    te = de => {
      i(!0);
      const pe = o.workspaceContextService.asRelativePath(y());
      v({
        target: de.currentTarget,
        content: pe
      });
    },
    ee = () => {
      i(!1), b();
    },
    ne = async de => {
      try {
        if (!h.isInsideWorkspace(de) || !u.isViewVisible("workbench.explorer.fileView")) return;
        const pe = p.invokeFunction(me => me.get(tk)),
          fe = u.getViewWithId("workbench.explorer.fileView");
        fe && (fe.setExpanded(!0), await pe.select(de, "force"));
      } catch (pe) {
        o.composerLogService.error("Failed to reveal file in explorer:", pe);
      }
    },
    oe = de => {
      const pe = G();
      let fe;
      if (pe.length > 0) {
        const me = r();
        fe = pe[me % pe.length].startLineNumber, s((me + 1) % pe.length);
      } else {
        const me = B()?.changes?.[0];
        me && (fe = (B()?.currentRange.startLineNumber ?? 1) + me.addedRange.startLineNumber - 1);
      }
      C$y(o, y(), fe !== void 0 ? {
        startLineNumber: fe
      } : void 0, de.altKey, g() === "editor");
    },
    ce = de => {
      if (!de.defaultPrevented) {
        if (de.stopPropagation(), de.metaKey || de.ctrlKey) {
          oe(de);
          return;
        }
        if (w()) {
          const pe = f().createdFromBackgroundAgent?.bcId;
          o.analyticsService.trackEvent("review_changes.opened", {
            entrypoint: "composer_toolbar_file_list",
            composer_id: f().composerId
          }), o.reviewChangesService.openOrUpdateReviewChangesEditor(f().composerId, {
            fromBackgroundAgent: pe !== void 0 ? {
              bcId: pe
            } : void 0,
            scrollToFile: y().toString()
          }), ne(y());
        } else oe(de);
      }
    },
    le = He(() => {
      const de = a.shouldShowAcceptReject(f().composerId, y());
      if (O() && H() || de) return "acceptReject";
      if (X()) return "stage";
    }),
    ue = YYe(() => _e(Dt, {
      get when() {
        return le();
      },
      get children() {
        var de = k$y();
        return de.style.setProperty("transition", "opacity 0.1s ease-in-out"), de.style.setProperty("align-items", "center"), de.style.setProperty("padding-right", "2px"), de.style.setProperty("flex-shrink", "0"), de.style.setProperty("display", "flex"), Fe(de, _e(Dt, {
          get when() {
            return le() === "acceptReject";
          },
          get fallback() {
            return _e(bv, {
              get codicon() {
                return Oe.add;
              },
              iconClass: "!text-[12px]",
              onClick: K,
              hintText: "Stage File"
            });
          },
          get children() {
            return [_e(bv, {
              get codicon() {
                return Oe.xTwo;
              },
              iconClass: "!text-[16px]",
              onClick: async pe => {
                pe.stopPropagation();
                const fe = L();
                for (const me of fe) await o.diffChangeSourceRegistry.reject(me.id, {
                  close: !0
                });
              },
              hintText: "Reject"
            }), _e(Dt, {
              get when() {
                return !F();
              },
              get children() {
                return _e(bv, {
                  get codicon() {
                    return Oe.checkTwo;
                  },
                  iconClass: "!text-[9px]",
                  onClick: async pe => {
                    pe.stopPropagation();
                    const fe = L();
                    for (const me of fe) await o.diffChangeSourceRegistry.accept(me.id);
                  },
                  hintText: "Accept"
                });
              }
            })];
          }
        })), Dn(pe => (pe = n() ? 1 : 0) != null ? de.style.setProperty("opacity", pe) : de.style.removeProperty("opacity")), de;
      }
    }));
  return _e(S$y, {
    get filePath() {
      return y().fsPath;
    },
    get displayName() {
      return e.displayName;
    },
    get added() {
      return Q().added;
    },
    get removed() {
      return Q().removed;
    },
    onClick: ce,
    onMouseEnter: te,
    onMouseLeave: ee,
    get rightContent() {
      return ue();
    }
  });
}
function C$y(e, t, n, i, r, s) {
  if (n) {
    $go({
      uri: t,
      range: {
        positionLineNumber: n.startLineNumber,
        positionColumn: 1,
        selectionStartLineNumber: n.startLineNumber,
        selectionStartColumn: 1
      },
      text: ""
    }, e, {
      openToSide: i,
      preferNeighboringGroup: r,
      composerId: s
    });
    return;
  }
  $Ct(t, e, {
    openToSide: i,
    preferNeighboringGroup: r,
    composerId: s
  });
}
I(), ti(), Yy(), ho(), I(), E1(), Np(), Qt(), Ui(), y8();
function MQp(e) {
  return !e || e.length === 0 ? [] : t7e.deserialize(e).split(`
`);
}
async function DQp(e, t, n) {
  return n === void 0 || n.length === 0 ? void 0 : (await e.getBlob(t, n)) ?? n;
}
async function T$y(e, t, n) {
  if (t.length === 0 && n.length === 0) return {
    added: 0,
    removed: 0
  };
  if (t.length === 0) return {
    added: n.length,
    removed: 0
  };
  if (n.length === 0) return {
    added: 0,
    removed: t.length
  };
  if (t.length === n.length) {
    let o = !1;
    for (let a = 0; a < t.length; a++) if (t[a] !== n[a]) {
      o = !0;
      break;
    }
    if (!o) return {
      added: 0,
      removed: 0
    };
  }
  const i = await e.computeLinesDiff(t, n, {
    ignoreTrimWhitespace: !0,
    computeMoves: !1,
    maxComputationTimeMs: 2e3
  });
  let r = 0,
    s = 0;
  for (const o of i.changes) r += o.modified.endLineNumberExclusive - o.modified.startLineNumber, s += o.original.endLineNumberExclusive - o.original.startLineNumber;
  return {
    added: r,
    removed: s
  };
}
async function E$y(e, t, n, i, r) {
  const s = e.data,
    o = s.conversationState.fileStatesV2;
  let a = 0,
    c = 0;
  const l = {},
    u = new AN(r, s.composerId),
    h = Vh(),
    g = Object.keys(o).map(async v => {
      const y = rN(Ae.file(v), n, i).toString(),
        w = o[v],
        [E, x] = await Promise.all([DQp(u, h, w.initialContent), DQp(u, h, w.content)]),
        A = MQp(E),
        M = MQp(x),
        {
          added: D,
          removed: L
        } = await T$y(t, A, M);
      return {
        uriString: y,
        added: D,
        removed: L
      };
    }),
    f = await Promise.all(g);
  for (const {
    uriString: v,
    added: b,
    removed: y
  } of f) (b > 0 || y > 0) && (l[v] = {
    added: b,
    removed: y
  }, a += b, c += y);
  return {
    totalAdded: a,
    totalRemoved: c,
    perFileChangedInfo: l
  };
}
async function I$y({
  composerDataHandle: e,
  composerCodeBlockService: t,
  editorWorkerService: n,
  remoteAuthority: i,
  localScheme: r,
  storageService: s
}) {
  if (e.data.isNAL) return E$y(e, n, i, r, s);
  const a = t.getCodeBlockFileUris(e);
  if (a.length === 0) return {
    totalAdded: 0,
    totalRemoved: 0,
    perFileChangedInfo: {}
  };
  const c = t.getAllInlineDiffs(e);
  let l = 0,
    u = 0;
  const h = {},
    p = new Set();
  for (const f of c) {
    const v = f.uri.toString();
    p.add(v);
    let b = 0,
      y = 0;
    for (const w of f.changes ?? []) b += w.addedRange.endLineNumberExclusive - w.addedRange.startLineNumber, y += w.removedLinesOriginalRange.endLineNumberExclusive - w.removedLinesOriginalRange.startLineNumber;
    h[v] || (h[v] = {
      added: 0,
      removed: 0
    }), h[v].added += b, h[v].removed += y, l += b, u += y;
  }
  const g = a.map(f => Ae.parse(f)).filter(f => !p.has(f.toString()));
  if (g.length > 0) {
    const f = g.map(b => t.getCodeBlockDiffStats(e, b)),
      v = await Promise.all(f);
    for (let b = 0; b < g.length; b++) {
      const y = g[b].toString(),
        w = v[b];
      (w.added > 0 || w.removed > 0) && (h[y] = {
        added: w.added,
        removed: w.removed
      }, l += w.added, u += w.removed);
    }
  }
  return {
    totalAdded: l,
    totalRemoved: u,
    perFileChangedInfo: h
  };
}
E1();
function x$y(e) {
  const t = xr(),
    n = Bk(t.inlineDiffService.inlineDiffs),
    i = He(() => {
      const o = e().data;
      if (o.isNAL) {
        const c = o.conversationState.fileStatesV2;
        return Object.keys(c).map(l => {
          const u = c[l].content ? av(c[l].content) : "";
          return `${l}:${u}`;
        }).join("|");
      }
      const a = Object.entries(o.codeBlockData ?? {});
      return a.length === 0 ? "" : a.map(([c, l]) => {
        const u = Object.keys(l ?? {}).length;
        return `${c}:${u}`;
      }).join("|");
    }),
    [r, s] = $t({});
  return sn(() => {
    i(), n();
    const o = e();
    let a = !1;
    I$y({
      composerDataHandle: o,
      composerCodeBlockService: t.composerCodeBlockService,
      editorWorkerService: t.editorWorkerService,
      remoteAuthority: t.workbenchEnvironmentService.remoteAuthority ?? void 0,
      localScheme: t.pathService.defaultUriScheme,
      storageService: t.storageService
    }).then(c => {
      a || s(c?.perFileChangedInfo ?? {});
    }).catch(() => {
      a || s({});
    }), Rn(() => {
      a = !0;
    });
  }), r;
}
I(), Ve(), Ve(), Ve(), ti(), Si(), ga(), Qt(), xae(), ho(), qEe(), bL(), kEt(), CC();
var A$y = Et("<span>"),
  R$y = Et('<span class="text-[10px] tabular-nums inline-flex gap-0.5">'),
  M$y = Et("<div class=composer-file-list-item><div><span>");
function D$y(e) {
  const t = xr(),
    {
      currentComposer: n
    } = $Ie(e.composerDataHandle),
    {
      composerService: i
    } = t,
    {
      location: r
    } = Gfr(),
    s = He(() => Ae.parse(e.cellUris[0])),
    o = He(() => {
      const y = s().fsPath;
      return du(y);
    }),
    [a, c] = $t(!1),
    [l] = tIe(t.diffChangeSourceRegistry.descriptorsObservable),
    u = He(() => {
      let y = 0,
        w = 0;
      const E = e.composerDataHandle(),
        x = t.composerCodeBlockService.getRelevantComposerIds(E),
        A = l().filter(M => {
          const D = M.metadata?.composerId;
          return D !== void 0 && x.has(D);
        });
      for (const M of e.cellUris) {
        const D = Ae.parse(M),
          L = A.filter(O => O.uri.toString() === D.toString());
        for (const O of L) for (const F of O.changes ?? []) y += F.addedRange.endLineNumberExclusive - F.addedRange.startLineNumber, w += F.removedLinesOriginalRange.endLineNumberExclusive - F.removedLinesOriginalRange.startLineNumber;
      }
      return {
        added: y,
        removed: w
      };
    }),
    h = He(() => {
      const y = u();
      return y.added > 0 || y.removed > 0;
    }),
    p = He(() => {
      for (const y of e.cellUris) {
        const w = Ae.parse(y);
        if (i.shouldShowAcceptReject(n().composerId, w)) return !0;
      }
      return !1;
    }),
    g = y => {
      if (y.defaultPrevented) return;
      const w = s();
      $Ct(w, t, {
        openToSide: y.altKey,
        preferNeighboringGroup: r() === "editor"
      });
    },
    f = y => {
      y.stopPropagation();
      const w = e.composerDataHandle();
      for (const E of e.cellUris) {
        const x = Ae.parse(E),
          A = t.composerCodeBlockService.getLastAppliedCodeBlockId(w, x);
        i.accept(n().composerId, x, A);
      }
    },
    v = y => {
      y.stopPropagation();
      const w = e.composerDataHandle();
      for (const E of e.cellUris) {
        const x = Ae.parse(E),
          A = t.composerCodeBlockService.getLastAppliedCodeBlockId(w, x);
        i.reject(n().composerId, x, A);
      }
    },
    b = SEt();
  return (() => {
    var y = M$y(),
      w = y.firstChild,
      E = w.firstChild;
    return y.addEventListener("click", g), y.addEventListener("mouseleave", () => c(!1)), y.addEventListener("mouseenter", () => c(!0)), y.style.setProperty("display", "flex"), y.style.setProperty("align-items", "center"), y.style.setProperty("justify-content", "space-between"), y.style.setProperty("gap", "4px"), y.style.setProperty("cursor", "pointer"), y.style.setProperty("border-radius", "4px"), y.style.setProperty("padding", "1.5px 4px"), y.style.setProperty("padding-right", "6px"), y.style.setProperty("height", "20px"), w.style.setProperty("display", "flex"), w.style.setProperty("align-items", "center"), w.style.setProperty("gap", "4px"), w.style.setProperty("min-width", "0"), w.style.setProperty("flex", "1"), Fe(w, _e(Dt, {
      get when() {
        return b();
      },
      get children() {
        var x = A$y();
        return x.style.setProperty("margin-right", "-4px"), x.style.setProperty("scale", "0.9"), x.style.setProperty("height", "14px"), x.style.setProperty("display", "flex"), x.style.setProperty("align-items", "center"), Fe(x, _e(Epe, {
          get fileName() {
            return s().fsPath;
          },
          get workspaceContextService() {
            return t.workspaceContextService;
          },
          get modelService() {
            return t.modelService;
          },
          get languageService() {
            return t.languageService;
          },
          height: 14
        })), x;
      }
    }), E), E.style.setProperty("font-size", "12px"), E.style.setProperty("white-space", "nowrap"), E.style.setProperty("overflow", "hidden"), E.style.setProperty("text-overflow", "ellipsis"), E.style.setProperty("line-height", "120%"), E.style.setProperty("color", "var(--vscode-input-foreground)"), Fe(E, o), Fe(w, _e(Dt, {
      get when() {
        return h();
      },
      get children() {
        var x = R$y();
        return Fe(x, _e(loa, {
          get added() {
            return u().added;
          },
          get removed() {
            return u().removed;
          },
          lints: 0
        })), x;
      }
    }), null), Fe(y, _e(oYo, {
      noTransition: !0,
      outerContainerStyle: {
        "align-items": "center"
      },
      forceGap: 4,
      get children() {
        return [_e(Dt, {
          get when() {
            return p();
          },
          get children() {
            return _e(bv, {
              get codicon() {
                return Oe.close;
              },
              get style() {
                return {
                  ...HIe(),
                  visibility: a() ? "visible" : "hidden"
                };
              },
              onClick: v,
              hintText: "Reject all cells"
            });
          }
        }), _e(Dt, {
          get when() {
            return p();
          },
          get children() {
            return _e(bv, {
              get codicon() {
                return Oe.check;
              },
              get style() {
                return {
                  ...HIe(),
                  visibility: a() ? "visible" : "hidden"
                };
              },
              onClick: f,
              hintText: "Accept all cells"
            });
          }
        })];
      }
    }), null), y;
  })();
}
var P$y = Et("<div>"),
  L$y = Et("<div class=composer-file-list>");
function N$y(e) {
  const t = xr(),
    n = x$y(e.composerDataHandle),
    [i, r] = $t(ua()?.innerHeight ?? 800);
  il(() => {
    const u = ua();
    if (!u) return;
    const h = () => r(u.innerHeight);
    u.addEventListener("resize", h), Rn(() => {
      u.removeEventListener("resize", h);
    });
  });
  const [s] = tIe(t.diffChangeSourceRegistry.descriptorsObservable),
    o = He(() => (s(), t.composerCodeBlockService.hasPendingDiffs(e.composerDataHandle()))),
    a = He(() => e.groupedFiles.notebookGroups),
    c = He(() => e.groupedFiles.standaloneFiles),
    l = He(() => XKp(c()));
  return (() => {
    var u = P$y();
    return u.style.setProperty("padding", "2px 4px 4px 4px"), u.style.setProperty("contain", "paint"), Fe(u, _e(sot, {
      useResizeObserver: !0,
      get maxHeight() {
        return i() * .5;
      },
      contentStyle: {
        display: "flex",
        "flex-direction": "column"
      },
      children: h => (() => {
        var p = L$y(),
          g = h;
        return typeof g == "function" ? ou(g, p) : h = p, Fe(p, _e(Nm, {
          get each() {
            return Object.values(a());
          },
          children: f => _e(D$y, {
            get composerDataHandle() {
              return e.composerDataHandle;
            },
            cellUris: f,
            get hasPendingEdits() {
              return o();
            }
          })
        }), null), Fe(p, _e(Nm, {
          get each() {
            return c();
          },
          children: f => _e(w$y, {
            get composerDataHandle() {
              return e.composerDataHandle;
            },
            file: f,
            getFileChangedInfo: () => n()[f],
            get displayName() {
              return l()[f];
            }
          })
        }), null), p;
      })()
    })), u;
  })();
}
I(), mi();
import { jsx as Jjn, jsxs as moa } from "./react-runtime/react/esm-jsx-runtime-production.js";
function O$y({
  onKeepQueuing: e,
  onOpenSettings: t
}) {
  return Jjn(Ah.Root, {
    className: "ui-tray--steer-nux",
    "data-queue-steer-nux": "true",
    children: moa(Ah.Banner, {
      inlineActions: !0,
      children: [moa(Ah.BannerContent, {
        children: [Jjn(Ah.BannerTitle, {
          children: "Steer New Messages?"
        }), Jjn(Ah.BannerDescription, {
          children: "Steering sends new messages to Agent while it works, without stopping it. Open Settings to turn it on."
        })]
      }), moa(Ah.BannerActions, {
        children: [Jjn(Sr, {
          "aria-label": "Keep Queuing New Messages",
          className: "queue-tray__steer-nux-dismiss",
          onClick: e,
          variant: "text",
          children: "Keep Queuing"
        }), Jjn(Sr, {
          "aria-label": "Open New Message Settings",
          className: "queue-tray__steer-nux-open-settings",
          onClick: t,
          rounded: !0,
          tone: "monochrome",
          variant: "primary",
          children: "Open Settings"
        })]
      })]
    })
  });
}
var PQp = Et("<div class=composer-toolbar-queue-item-list>"),
  F$y = Et("<div class=composer-toolbar-queue-item><div><div>"),
  B$y = Et('<div class="composer-toolbar-queue-item-drop-indicator before">'),
  U$y = Et('<div class="anysphere-icon-button flex !w-auto items-center cursor-pointer whitespace-nowrap select-none text-white ![color:var(--vscode-editor-foreground,white)]"><span></span><span aria-hidden=true>'),
  $$y = Et("<div data-queue-action=edit>"),
  H$y = Et("<div data-queue-action=send>"),
  W$y = Et("<div data-queue-action=menu>"),
  G$y = Et("<div><div data-queue-action=remove>"),
  j$y = Et('<div class="composer-toolbar-queue-item-drop-indicator after">'),
  V$y = Et("<div class=composer-toolbar-queue-item-wrapper><div><div></div><div>"),
  q$y = Et('<svg class=composer-toolbar-background-job-cursor-icon viewBox="0 0 468 532"aria-hidden=true><path d=M444.05,151.99l-205.63,356.16c-1.39,2.4-5.06,1.42-5.06-1.36v-233.21c0-4.66-2.49-8.97-6.53-11.31L24.87,145.67c-2.4-1.39-1.42-5.06,1.36-5.06h411.26c5.84,0,9.49,6.33,6.57,11.39Z fill=none stroke=currentColor stroke-width=28 stroke-linejoin=round>'),
  z$y = Et("<div class=composer-toolbar-background-job-item-list>"),
  goa = Et("<span>"),
  K$y = Et('<div class="composer-toolbar-background-job-item composer-toolbar-background-job-item-clickable"><div class=composer-toolbar-background-job-item-icon></div><div><div class=composer-toolbar-background-job-item-text></div></div><div class=composer-toolbar-background-job-item-actions>'),
  eVn = Et("<div>"),
  Y$y = Et("<div><div><div><div><span></span><div></div></div></div><div>"),
  LQp = Et("<div><div><div class=composer-toolbar-section-header><div><span></span><div class=composer-toolbar-section-header-label>"),
  X$y = Et("<div id=composer-toolbar-section>"),
  Z$y = Et("<span class=cursor-pointer> File"),
  Q$y = Et("<span> File<!> edited"),
  J$y = Et("<span> File"),
  eHy = Et("<span>Running Terminal Command"),
  tHy = Et("<span>Waiting for Review"),
  nHy = Et("<span>Waiting for Approval"),
  iHy = Et("<div class=composer-toolbar-section-header><div><div class=composer-toolbar-section-header-label>"),
  rHy = Et("<div><div><div>"),
  sHy = VI(O$y),
  Pen = () => ({
    margin: "0",
    "font-size": "12px",
    "flex-shrink": 0,
    "white-space": "nowrap",
    "text-overflow": "ellipsis",
    overflow: "hidden",
    "flex-basis": 0,
    "flex-grow": 1
  }),
  skr = (e = !1, t) => ({
    "text-wrap": "nowrap",
    "text-overflow": "ellipsis",
    overflow: "hidden",
    "flex-grow": 1,
    "flex-basis": 0,
    display: "inline-flex",
    "align-items": "center",
    "flex-wrap": "nowrap",
    gap: "4px",
    padding: "4px 8px",
    cursor: e ? "pointer" : "default",
    ...(t ? {
      "min-width": t
    } : {})
  }),
  foa = {
    generating: {
      label: "Generating",
      loading: !0
    },
    applying: {
      label: "Applying",
      loading: !0
    },
    running: {
      label: "Running Capabilities",
      loading: !0
    },
    cancelled: {
      label: "Stopped",
      loading: !1
    },
    completed: {
      label: "Completed",
      loading: !1
    }
  };
function oHy(e) {
  return _e(sot, {
    useResizeObserver: !0,
    maxHeight: 200,
    style: {
      "padding-bottom": "3px"
    },
    contentStyle: {
      display: "flex",
      "flex-direction": "column",
      gap: "4px"
    },
    innerContainerStyle: {
      "min-height": "unset"
    },
    scrollingDirection: "vertical",
    nonReactiveElementOptions: {
      alwaysConsumeMouseWheel: !0
    },
    children: t => (() => {
      var n = PQp(),
        i = t;
      return typeof i == "function" ? ou(i, n) : t = n, Fe(n, _e(Nm, {
        get each() {
          return e.items;
        },
        children: r => {
          const s = () => {
            const o = r.questionCount;
            return o > 0 ? `Question responses queued (${o} ${o === 1 ? "question" : "questions"})` : "Question responses queued";
          };
          return (() => {
            var o = F$y(),
              a = o.firstChild,
              c = a.firstChild;
            return Fe(o, _e(AQp, {
              isEmpty: !0,
              isLoading: !1,
              class: "composer-toolbar-queue-item-indicator"
            }), a), a.style.setProperty("display", "flex"), a.style.setProperty("align-items", "center"), a.style.setProperty("flex", "1"), a.style.setProperty("min-width", "0"), Fe(c, s), Dn(l => Oa(c, {
              ...Pen(),
              color: "var(--vscode-input-placeholderForeground)"
            }, l)), o;
          })();
        }
      })), n;
    })()
  });
}