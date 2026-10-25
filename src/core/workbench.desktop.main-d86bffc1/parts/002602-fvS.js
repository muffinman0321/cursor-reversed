function fvS(e) {
  const {
      editor: t,
      suggestionChrome: n,
      slashCommands: i,
      slashRankingContext: r,
      slashMenuVariant: s = "default",
      onSlashMenuTelemetry: o,
      onSlashCommandSelect: a,
      onSlashSessionStart: c,
      onStickySkillAdmit: l,
      pinnedSkillIds: u,
      onToggleSlashMenuSkillPin: h,
      mentionSuggestions: p,
      onMentionMenuTelemetry: g,
      hashMenu: f,
      shouldConsumeTabForIndent: v = !1,
      blockingFollowupTrayActive: b = !1,
      renderPlusTray: y
    } = e,
    w = n.kind,
    E = n.kind === "anchored" ? n.config : void 0,
    x = w === "anchored",
    A = G$t(),
    M = G$t(),
    D = G$t(),
    L = Nua(),
    O = Nua(),
    F = Nua(),
    [H, B] = yua(!1);
  b && H && B(!1);
  const [G, j] = yua(null),
    q = Mcm(null),
    z = pu(v),
    Y = lqn(() => {
      L.setOpen(!1), A.reset();
    }, [L, A]),
    Z = lqn(() => {
      q.current = null, F.setOpen(!1), D.reset();
    }, [F, D]),
    X = lqn(() => B(!1), []),
    K = mvS({
      anchoredTraysEnabled: x,
      closeSlashMenu: Y,
      editor: t,
      onSlashMenuTelemetry: o,
      onSlashCommandSelect: a,
      onStickySkillAdmit: l,
      onToggleSlashMenuSkillPin: h,
      pinnedSkillIds: u,
      slashCommands: i,
      slashExpandedSections: A.expandedSections,
      slashMenuOpen: L.open,
      slashMenuVariant: s,
      slashPosition: A.position,
      slashQuery: A.query,
      slashRankingContext: r,
      slashSession: G
    }),
    Q = zfS({
      anchoredTraysEnabled: x,
      editor: t,
      mentionExpandedSections: M.expandedSections,
      mentionPosition: M.position,
      mentionQuery: M.query,
      mentionSuggestions: p,
      onMentionMenuTelemetry: g,
      setMentionExpandedSections: M.setExpandedSections,
      setMentionPosition: M.setPosition,
      setMentionQuery: M.setQuery
    }),
    te = lqn(() => {
      Q.resetSession(), O.setOpen(!1), M.reset();
    }, [Q, O, M]),
    ee = zaS({
      anchoredTraysEnabled: x,
      closeHashMenu: Z,
      editor: t,
      hashMenu: f,
      hashPosition: D.position,
      hashQuery: D.query
    }),
    ne = pu(() => {
      Y(), j(null), te(), Z(), X();
    }),
    oe = Mcm(w);
  lfS(() => {
    oe.current !== w && (oe.current = w, ne.current());
  }, [w, ne]);
  const ce = pu(K.anchoredModel),
    le = pu(ee.anchoredModel),
    ue = pu(K.sections),
    de = pu(Q.pluginBindings),
    pe = pu(t),
    fe = pu(x),
    me = pu(w),
    Ce = pu(A),
    ye = ftn(() => i === void 0 ? void 0 : {
      isOpen: L.open && (x ? (K.anchoredModel?.itemCount ?? 0) > 0 : K.sections.length > 0),
      onSessionChange: qe => {
        if (qe === null) {
          L.setOpen(!1), j(null);
          return;
        }
        L.open || (j({
          startedAtMs: Date.now()
        }), c?.()), L.setOpen(!0), A.setQuery(qe.query), A.setPosition(qe.anchorPosition), qe.queryChanged && A.setSelectedIndexFromKeyboard(0), O.setOpen(!1), F.setOpen(!1), B(!1);
      },
      onKeyDown: (qe, je) => {
        if (qe.key === "Escape") return !1;
        const it = Ce.current;
        return Sua({
          event: qe,
          editor: pe.current,
          selectedIndex: je.session.selectedIndex,
          menu: fe.current ? {
            kind: "anchored",
            model: ce.current ?? Qcm
          } : {
            kind: "floating",
            sections: ue.current,
            expandedSections: it.expandedSections,
            isSearching: je.session.query.trim().length > 0,
            setExpandedSections: it.setExpandedSections
          },
          shouldConsumeTabForIndent: z.current,
          setSelectedIndex: Ge => je.onSelectedIndexChange(Ge, "keyboard")
        });
      },
      editorA11y: qe => L.open && K.anchoredModel !== null ? {
        expanded: !0,
        listboxId: qe.listboxId,
        activeDescendantId: qe.selectedIndex !== null && qe.selectedIndex >= 0 && qe.selectedIndex < K.anchoredModel.itemCount ? a8s(qe.listboxId, qe.selectedIndex) : void 0
      } : {
        expanded: !1
      },
      renderTray: qe => Oua({
        kind: "slash",
        anchoredMode: x,
        anchor: qe.anchor,
        controls: qe,
        model: K.anchoredModel,
        selectedIndex: qe.session.selectedIndex,
        isKeyboardNav: qe.session.isKeyboardNav,
        onPointerSelectedIndexChange: je => qe.onSelectedIndexChange(je, "pointer"),
        ariaLabel: "Slash commands",
        onItemSelect: je => {
          K.selectSlashItemFromPointer(je), Y();
        },
        onDismiss: () => {
          Y();
        },
        onOpenPluginDetails: E?.onOpenPluginDetails
      })
    }, [x, fe, E?.onOpenPluginDetails, Y, pe, F, O, c, z, i, K, ce, L, ue, A, Ce]),
    ke = ftn(() => p === void 0 ? void 0 : {
      isOpen: O.open && ((Q.anchoredModel?.itemCount ?? 0) > 0 || Q.anchoredStatusText !== void 0 || !x && Q.sections.length > 0),
      onSessionChange: qe => {
        const je = de.current;
        if (qe === null) {
          Q.resetSession(), O.setOpen(!1);
          return;
        }
        const it = O.open;
        O.setOpen(!0), M.setQuery(qe.query), M.setPosition(qe.anchorPosition), L.setOpen(!1), F.setOpen(!1), B(!1), it ? je.onSuggestionUpdate(qe.query, qe.anchorPosition, qe.queryChanged) : je.onSuggestionStart(qe.query, qe.anchorPosition);
      },
      onKeyDown: qe => {
        const je = de.current;
        return qe.key === "Escape" ? je.handleSuggestionKeyDown(qe, pe.current, {
          shouldConsumeTabForIndent: z.current,
          onEscapeBeforeDismiss: () => fe.current && je.returnToRoot()
        }) : je.handleSuggestionKeyDown(qe, pe.current, {
          shouldConsumeTabForIndent: z.current,
          onEscapeBeforeDismiss: () => !1
        });
      },
      editorA11y: qe => O.open && Q.anchoredModel !== null ? {
        expanded: !0,
        listboxId: qe.listboxId,
        activeDescendantId: Q.selectedIndex < Q.anchoredModel.itemCount ? a8s(qe.listboxId, Q.selectedIndex) : void 0
      } : {
        expanded: !1
      },
      renderTray: qe => Oua({
        kind: "mention",
        anchoredMode: x,
        anchor: qe.anchor,
        controls: qe,
        model: Q.anchoredModel,
        statusText: Q.anchoredStatusText,
        resetScrollKey: Q.sections[0]?.id,
        selectedIndex: Q.selectedIndex,
        isKeyboardNav: Q.isKeyboardNav,
        onPointerSelectedIndexChange: Q.selectRowFromPointer,
        ariaLabel: "Mentions",
        onItemSelect: je => {
          Q.selectMentionItemFromPointer(je), je.type !== "action" && te();
        },
        onDismiss: () => {
          te();
        },
        onOpenPluginDetails: void 0
      })
    }, [x, fe, te, pe, F, de, Q, O, M, p, z, L]),
    Re = ftn(() => f === void 0 || !x ? void 0 : {
      isOpen: F.open && ((ee.anchoredModel?.itemCount ?? 0) > 0 || ee.anchoredStatusText !== void 0),
      onSessionChange: qe => {
        if (qe === null) {
          q.current = null, F.setOpen(!1);
          return;
        }
        const je = f.source;
        je !== void 0 && q.current !== je.scopeKey && (q.current = je.scopeKey, je.onRequestItems()), qe.queryChanged && je?.onQueryChange?.(qe.query), F.setOpen(!0), D.setQuery(qe.query), D.setPosition(qe.anchorPosition), qe.queryChanged && D.setSelectedIndexFromKeyboard(0), L.setOpen(!1), O.setOpen(!1), B(!1);
      },
      onKeyDown: (qe, je) => qe.key === "Escape" ? !1 : Sua({
        event: qe,
        editor: pe.current,
        selectedIndex: je.session.selectedIndex,
        menu: {
          kind: "anchored",
          model: le.current ?? Qcm
        },
        shouldConsumeTabForIndent: z.current,
        setSelectedIndex: it => je.onSelectedIndexChange(it, "keyboard")
      }),
      editorA11y: qe => F.open && ee.anchoredModel !== null ? {
        expanded: !0,
        listboxId: qe.listboxId,
        activeDescendantId: qe.selectedIndex !== null && qe.selectedIndex >= 0 && qe.selectedIndex < ee.anchoredModel.itemCount ? a8s(qe.listboxId, qe.selectedIndex) : void 0
      } : {
        expanded: !1
      },
      renderTray: qe => Oua({
        kind: "hash",
        anchoredMode: !0,
        anchor: qe.anchor,
        controls: qe,
        model: ee.anchoredModel,
        statusText: ee.anchoredStatusText,
        selectedIndex: qe.session.selectedIndex,
        isKeyboardNav: qe.session.isKeyboardNav,
        onPointerSelectedIndexChange: je => qe.onSelectedIndexChange(je, "pointer"),
        ariaLabel: "Pull requests",
        onItemSelect: je => {
          je.onSelect();
        },
        onDismiss: () => {
          Z();
        },
        onOpenPluginDetails: void 0
      })
    }, [x, Z, pe, ee, f, le, F, D, O, z, L]),
    Ne = ftn(() => y === void 0 ? void 0 : {
      isOpen: H,
      renderTray: qe => y(qe.anchor, () => {
        X(), qe.onDismiss();
      }, K.buildSections)
    }, [X, H, y, K.buildSections]);
  return {
    suggestionSlots: ftn(() => {
      switch (w) {
        case "anchored":
          return {
            anchorRef: E?.anchorRef,
            surfaceStyle: E?.surfaceStyle,
            ...(ye !== void 0 ? {
              slash: ye
            } : {}),
            ...(ke !== void 0 ? {
              mention: ke
            } : {}),
            ...(Re !== void 0 ? {
              hash: Re
            } : {}),
            ...(Ne !== void 0 ? {
              plus: Ne
            } : {})
          };
        case "none":
          return {};
        default:
          return w;
      }
    }, [E?.anchorRef, E?.surfaceStyle, w, Re, ke, Ne, ye]),
    plusOpen: w === "none" ? !1 : H,
    togglePlus: lqn(() => {
      me.current !== "none" && B(qe => !qe);
    }, [me])
  };
}
function Oua({
  anchoredMode: e,
  anchor: t,
  controls: n,
  model: i,
  statusText: r,
  resetScrollKey: s,
  selectedIndex: o,
  isKeyboardNav: a,
  onPointerSelectedIndexChange: c,
  ariaLabel: l,
  onItemSelect: u,
  onDismiss: h,
  onOpenPluginDetails: p
}) {
  return !e || i === null ? null : gvS(Tcm, {
    ariaLabel: l,
    isKeyboardNav: a,
    listboxId: n.session.listboxId,
    model: i,
    onDismiss: h,
    onItemSelect: u,
    onOpenPluginDetails: p,
    onSelectedIndexChange: c,
    resetScrollKey: s,
    selectedIndex: o,
    shell: t,
    statusText: r
  });
}
I(), mi(), ii(), Ui(), Qt(), pN(), Wi(), di(), vae();
import { useCallback as Fua } from "./react-runtime/react/esm-index-production.js";
s$e(), Ec(), L2e();
var vvS = new Set([".png", ".jpg", ".jpeg", ".gif", ".webp", ".bmp", ".ico", ".svg", ".tif", ".tiff", ".avif"]);
function Bua(e) {
  return vvS.has(o1(e).toLowerCase());
}
function Jcm(e, t) {
  return Qor(e) || (t ? Bua(t) : !1);
}
var Uua = new Set([".mp4", ".webm", ".mov", ".mkv", ".avi", ".wmv", ".m4v", ".mpeg", ".mpg"]),
  _vS = new Set([".heic", ".heif"]);
function $ua(e, t) {
  return e.type.startsWith("video/") || EYo(e) === "video" || (t ? Uua.has(o1(t).toLowerCase()) : !1);
}
function bvS(e, t) {
  const n = o1(e).toLowerCase();
  return Bua(e) || (t.includeVideoAttachments ?? !0) && Uua.has(n);
}
function yvS(e, t, n = {}) {
  return Jcm(e, t) || n.includeConversionImageAttachments === !0 && E$e(e) && wFo(e) ? !0 : $ua(e, t) ? n.includeVideoAttachments ?? !0 : t ? bvS(t, n) : !1;
}
function Hua(e, t, n = {}) {
  return $ua(e, t) ? n.includeVideoAttachments ?? !0 : yvS(e, t, {
    includeConversionImageAttachments: n.includeConversionImageAttachments ?? !0,
    includeVideoAttachments: n.includeVideoAttachments
  }) || (n.includeDocumentAttachments ?? !0) && qfr(e);
}
async function Wua(e, t, n, i, r = {}) {
  let s = 0;
  for (const o of t) {
    const a = o1(o).toLowerCase();
    if (Bua(o) || (r.includeVideoAttachments ?? !1) && Uua.has(a) || r.includeConversionImageAttachments === !0 && _vS.has(a)) continue;
    let c = !1;
    try {
      c = (await n.resolve(o)).isDirectory;
    } catch {}
    if (e.isDestroyed) return s;
    let l;
    try {
      l = r.importResource ? await r.importResource(o, e) : o;
    } catch (g) {
      if (Ia(g)) break;
      throw g;
    }
    if (e.isDestroyed) return s;
    if (l === void 0) continue;
    const u = vRo(l),
      h = _o(l),
      p = vRo(fl(l));
    if (c) {
      const g = i(l),
        f = {
          id: `folder:${u}`,
          label: h,
          rawText: u,
          type: "folder",
          description: p,
          payload: g !== void 0 ? {
            case: "folderSelection",
            relativePath: g
          } : void 0
        };
      D6i(e, f);
    } else {
      const g = {
        id: `file:${l.toString()}`,
        label: h,
        rawText: r.useFilenameAsRawText ? h : u,
        type: "file",
        description: p,
        payload: {
          case: "fileSelection",
          uri: ape(l.toJSON())
        }
      };
      D6i(e, g), r.onFileMentionInserted?.(o, g);
    }
    s++;
  }
  return s;
}
function elm(e, t) {
  const n = new Map();
  if (t) for (const i of e) {
    const r = Nue(i);
    r && n.set(Sl.getComparisonKey(Ae.file(r)), i);
  }
  return {
    useFilenameAsRawText: t !== void 0,
    onFileMentionInserted: (i, r) => {
      const s = n.get(Sl.getComparisonKey(i));
      s !== void 0 && t?.(s, i, r);
    }
  };
}
function SvS(e, t, n, i = Nue) {
  const r = new Set(t.filter(s => Hua(s, void 0, n)).map(i).filter(s => s !== void 0 && s !== ""));
  return e.filter(s => !r.has(s.fsPath));
}
function kvS(e, t) {
  const n = t.includeConversionImageAttachments,
    i = t.includeDocumentAttachments,
    r = t.includeVideoAttachments,
    s = t.importResource,
    o = t.onNativeFileMentionInserted,
    {
      workspace: a
    } = SHe(),
    c = Ou(a, Mi),
    l = Ou(a, ei),
    u = Fua(async p => {
      const g = e.current?.editor;
      if (!g) return;
      const f = Snl(p);
      if (f.length === 0) return;
      const v = Array.from(p.dataTransfer?.files ?? []),
        b = SvS(f.map(w => w.resource).filter(w => w !== void 0), v, {
          includeConversionImageAttachments: n,
          includeDocumentAttachments: i,
          includeVideoAttachments: r
        });
      (await Wua(g, b, c, w => l.getWorkspaceFolder(w) ? l.asRelativePath(w) : void 0, {
        includeConversionImageAttachments: n,
        includeVideoAttachments: r,
        importResource: s,
        ...elm(v, o)
      })) > 0 && e.current?.focus();
    }, [c, s, n, i, r, o, e, l]);
  return {
    handleFileDrop: Fua(p => u(p.nativeEvent), [u]),
    handleFileDropFromNativeEvent: u
  };
}
function wvS(e, t, n) {
  const i = n.includeDocumentAttachments,
    r = n.includeVideoAttachments,
    s = n.getEditor,
    o = n.importResource,
    a = n.onNativeFileMentionInserted,
    {
      workspace: c
    } = SHe(),
    l = Ou(c, Mi),
    u = Ou(c, ei),
    h = Fua(p => {
      if (!t) return;
      const g = s?.() ?? e.current?.editor,
        f = [],
        v = [];
      for (const b of Array.from(p)) {
        const y = Nue(b),
          w = y ? Ae.file(y) : void 0;
        Hua(b, w, {
          includeDocumentAttachments: i,
          includeVideoAttachments: r
        }) ? f.push(b) : w && !$ua(b, w) && v.push(w);
      }
      if (v.length > 0 && g && Wua(g, v, l, b => u.asRelativePath(b), {
        importResource: o,
        ...elm(Array.from(p), a)
      }).then(b => {
        b > 0 && e.current?.focus();
      }), f.length > 0) {
        const b = new DataTransfer();
        for (const y of f) b.items.add(y);
        t(b.files);
      }
    }, [l, s, o, i, r, a, t, e, u]);
  return t ? h : void 0;
}
I(), mi(), gn(), A_(), GS(), ii(), we(), hi(), Ui(), eo(), Wi(), tr(), di(), s$e(), Tu(), UR(), Ec(), L2e();
import { useCallback as CvS } from "./react-runtime/react/esm-index-production.js";
var TvS = 500;
function EvS(e, t) {
  let n;
  const i = nl(() => {
    n = e.notify({
      severity: _i.Info,
      message: `Copying ${t} to the remote machine. It's added to the prompt when the copy finishes.`,
      progress: {
        infinite: !0
      },
      sticky: !0,
      closeNotificationOnToastDismiss: !0
    });
  }, TvS);
  return en(() => {
    i.dispose(), n?.close();
  });
}
function IvS(e) {
  return e.scheme === ft.vscodeRemote && yR(e.authority) === void 0;
}
async function xvS(e, t, n) {
  const i = e(),
    r = t.scheme === ft.file ? i?.workspaceContextService.getWorkspace() : void 0;
  if (!i || !r?.folders.some(l => IvS(l.uri))) return t;
  const s = _o(t),
    o = EvS(i.notificationService, s);
  let a;
  try {
    const l = await dI_(r, i.pathService);
    a = Zr(l, zn(), s), await i.fileService.copy(t, a);
  } catch (l) {
    i.notificationService.error(`Couldn't copy ${s} to the remote machine: ${Rg(l)}`);
    return;
  } finally {
    o.dispose();
  }
  const c = e();
  if (n.isDestroyed || c?.workspaceContextService !== i.workspaceContextService || c.agentId !== i.agentId) throw i.notificationService.info(`Copied ${s} to ${vRo(a)}. It wasn't added because the prompt changed before the copy finished.`), new Ml();
  return a;
}
function tlm(e, t) {
  const n = lst(e, Mi),
    i = lst(e, ql),
    r = lst(e, ei),
    {
      workspace: s
    } = SHe(),
    o = Ou(s, pi),
    c = pu(n && i && r ? {
      agentId: t,
      fileService: n,
      pathService: i,
      workspaceContextService: r,
      notificationService: o
    } : void 0);
  return CvS((l, u) => xvS(() => c.current, l, u), [c]);
}
G_p(), uP(), I();
import { c as AvS } from "./react-runtime/react/esm-compiler-runtime-production.js";
I();
import { c as RvS } from "./react-runtime/react/esm-compiler-runtime-production.js";
mi(), z1t(), I(), mi(), z1t(), I(), I(), hi(), qn(), Qt(), ut();
var nlm = "revealFileInOS",
  q1C = k("glass.binaryFileNotSupported", "Binary file is not supported"),
  z1C = k("glass.pdfTooLargeToPreview", "PDF is too large to preview in Cursor (25 MB limit)");
function MvS() {
  return Ho ? k("glassRevealInWindows", "Reveal in File Explorer") : Di ? k("glassRevealInMac", "Reveal in Finder") : k("glassOpenContainer", "Open Containing Folder");
}
function ilm(e) {
  const t = e.scheme;
  return t === ft.file || t === ft.vscodeUserData;
}
function rlm({
  sourceUri: e,
  commandService: t,
  onShowSource: n
}) {
  const i = [];
  return e === void 0 || (i.push({
    id: "show-source",
    label: "View Source",
    icon: "file",
    runOnModifiedClick: !0,
    onSelect: n
  }), ilm(e) && i.push({
    id: "reveal-in-os",
    label: MvS(),
    icon: "folder-open",
    onSelect: () => {
      t.executeCommand(nlm, e);
    }
  })), i;
}
I(), qn(), ut();
function DvS() {
  return Di || Ho ? k("glass.revealInMarketplace", "Reveal in Marketplace") : k("glass.openInMarketplace", "Open in Marketplace");
}
function slm(e, t) {
  return {
    id: "open-in-marketplace",
    label: DvS(),
    icon: "extensions",
    dismissTrayOnSelect: !0,
    onSelect: () => {
      t(e);
    }
  };
}
function PvS(e, t) {
  if (e.pluginId !== void 0) return [slm(e.pluginId, t)];
}
function LvS(e, t, n) {
  if (e.type !== "file" && e.type !== "code") return;
  const i = EPe(qFs(e)).action,
    r = Ux_(i, t.workspaceContextService);
  if (r !== void 0) return rlm({
    sourceUri: r,
    commandService: n,
    onShowSource: () => u2h(i, t)
  });
}
I(), Il(), Qt(), z1t(), uMo();
function NvS(e) {
  if (e.type === "skill") {
    if (d6n(e.content)) return {
      kind: "plugin-capability"
    };
    if (e.sourceUri !== void 0 && e.sourceUri.length > 0) try {
      return {
        kind: "file",
        uri: Ae.parse(e.sourceUri, !0)
      };
    } catch {}
    return {
      kind: "unresolvable"
    };
  }
}
function OvS(e) {
  return {
    id: e.id,
    name: e.name,
    content: e.content ?? "",
    type: e.type
  };
}
function FvS(e) {
  const t = RNh(e.content)?.pluginId;
  if (t !== void 0) return t;
  if (e.slashSubject?.scope === "plugin") return oYd(e.slashSubject.scopeId);
}
function BvS(e, t, n) {
  const i = OvS(e);
  if (p6n(i) === void 0) return;
  const r = NvS(e),
    s = r !== void 0 ? FvS(e) : void 0,
    o = s !== void 0 ? [slm(s, n)] : [],
    a = r?.kind === "file" ? r.uri : void 0,
    c = r?.kind === "plugin-capability" ? void 0 : a ?? jx_(i, t),
    l = rlm({
      sourceUri: c,
      commandService: t.commandService,
      onShowSource: () => {
        if (a !== void 0) {
          t.commandService.executeCommand(gEe, {
            uri: a.toJSON()
          });
          return;
        }
        m2h(i, t);
      }
    }),
    [u, ...h] = l;
  return u === void 0 ? o : [u, ...o, ...h];
}
var Gua = new Map();
function UvS(e, t) {
  if (e === t) return !0;
  if (e.size !== t.size) return !1;
  for (const [n, i] of e) if (t.get(n) !== i) return !1;
  return !0;
}
function $vS(e) {
  if (e === void 0) return Gua;
  const t = new Map();
  for (const n of e.getAllRulesCached()) {
    const i = e.getRuleUriByFilename(n.filename);
    i !== void 0 && t.set(n.filename, i);
  }
  return t.size === 0 ? Gua : t;
}
function HvS(e, t) {
  if (e.sourceUri !== void 0 && e.sourceUri.length > 0) return e;
  const n = p6n({
      id: e.id,
      name: e.name,
      content: e.content ?? "",
      type: e.type
    }),
    i = n === void 0 ? void 0 : t[n.kind].get(n.filename);
  return i === void 0 ? e : {
    ...e,
    sourceUri: i.toString()
  };
}
function olm(e, t) {
  return e.map(n => {
    if (n.trayRowActions !== void 0) return n;
    let i = !1,
      r;
    return Object.defineProperty({
      ...n
    }, "trayRowActions", {
      configurable: !0,
      enumerable: !0,
      get: () => (i || (i = !0, r = t(n)), r)
    });
  });
}
function WvS(e) {
  const t = RvS(25),
    n = b0(mwr),
    i = b0(vkr),
    r = b0(Uen),
    s = b0(Hoa),
    {
      cursorRulesService: o,
      cursorCommandsService: a
    } = e,
    c = pu(e);
  let l;
  t[0] !== o ? (l = () => $vS(o), t[0] = o, t[1] = l) : l = t[1];
  let u;
  t[2] === Symbol.for("react.memo_cache_sentinel") ? (u = {
    isEqual: UvS
  }, t[2] = u) : u = t[2];
  const h = zx(o?.onDidChangeRules, l, u);
  let p;
  t[3] !== a ? (p = () => a?.getCommandSourceUrisCached() ?? Gua, t[3] = a, t[4] = p) : p = t[4];
  const g = zx(a?.onDidChangeCommands, p);
  let f;
  t[5] !== n || t[6] !== s || t[7] !== i || t[8] !== c || t[9] !== g || t[10] !== h ? (f = D => {
    const {
      workspaceContextService: L,
      cursorRulesService: O,
      cursorCommandsService: F,
      userHomeUri: H,
      fileExists: B,
      onOpenPluginMarketplace: G
    } = c.current;
    if (!(!n || !i || !O || !F)) return BvS(HvS(D, {
      skill: h,
      command: g
    }), {
      commandService: n,
      cursorRulesService: O,
      cursorCommandsService: F,
      openerService: i,
      environmentService: s,
      workspaceContextService: L,
      userHomeUri: H,
      fileExists: B
    }, G);
  }, t[5] = n, t[6] = s, t[7] = i, t[8] = c, t[9] = g, t[10] = h, t[11] = f) : f = t[11];
  const v = f;
  let b;
  t[12] !== n || t[13] !== s || t[14] !== r || t[15] !== i || t[16] !== c ? (b = D => {
    const {
        workspaceContextService: L,
        onOpenPluginMarketplace: O
      } = c.current,
      F = PvS(D, O);
    if (F !== void 0) return F;
    if (!(!n || !i || !L || !r)) return LvS(D, {
      commandService: n,
      environmentService: s,
      openerService: i,
      workspaceContextService: L,
      notificationService: r
    }, n);
  }, t[12] = n, t[13] = s, t[14] = r, t[15] = i, t[16] = c, t[17] = b) : b = t[17];
  const y = b;
  let w;
  t[18] !== v ? (w = D => olm(D, v), t[18] = v, t[19] = w) : w = t[19];
  const E = w;
  let x;
  t[20] !== y ? (x = D => D !== void 0 ? olm(D, y) : D, t[20] = y, t[21] = x) : x = t[21];
  const A = x;
  let M;
  return t[22] !== A || t[23] !== E ? (M = {
    decorateSlashCommands: E,
    decorateMentionItems: A
  }, t[22] = A, t[23] = E, t[24] = M) : M = t[24], M;
}
I(), _Ee(), L2e();
import { useCallback as GvS } from "./react-runtime/react/esm-index-production.js";
function alm() {
  const {
    workspace: e
  } = SHe();
  return GvS(t => {
    const n = t !== void 0 ? {
      kind: "detail",
      pluginId: t
    } : tPo("plugins");
    n !== void 0 && M3h(e, n);
  }, [e]);
}
I(), Mrt();
import { c as jvS } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as VvS } from "./react-runtime/react/esm-index-production.js";
I(), nt();
var qvS = "cursor.slashTeamRanking.v1",
  hqn = "slash-frecency",
  clm = 720 * 60 * 1e3,
  llm = Zu("slashTeamRankingService");
I(), nt();
var jua = "cursor.slashUsage.v1",
  zvS = "slash-usage",
  KvS = 1,
  ulm = 300,
  dlm = Zu("slashUsageService");
function YvS(e) {
  const t = jvS(15),
    n = _lr(),
    i = qi(dlm),
    r = qi(llm);
  let s;
  t[0] !== i ? (s = () => i.getSnapshot(), t[0] = i, t[1] = s) : s = t[1];
  const o = zx(i.onDidChange, s);
  let a;
  t[2] !== r ? (a = () => r.getSnapshot(), t[2] = r, t[3] = a) : a = t[3];
  const c = zx(r.onDidChange, a);
  let l, u;
  t[4] !== e || t[5] !== r ? (l = () => {
    if (!e) return;
    const p = r.activate();
    return () => p.dispose();
  }, u = [e, r], t[4] = e, t[5] = r, t[6] = l, t[7] = u) : (l = t[6], u = t[7]), VvS(l, u);
  let h;
  e: {
    if (!e) {
      h = void 0;
      break e;
    }
    let p;
    if (t[8] !== c.scores || t[9] !== o) {
      p = new Map();
      for (const [v, b] of c.scores) p.set(v, {
        teamPrior: b
      });
      for (const [v, b] of o.state.entries) p.set(v, {
        ...p.get(v),
        local: b
      });
      t[8] = c.scores, t[9] = o, t[10] = p;
    } else p = t[10];
    const g = o.revision + c.revision;
    let f;
    t[11] !== p || t[12] !== n || t[13] !== g ? (f = {
      evidenceRevision: g,
      rankingTimestampMs: n,
      evidenceBySubjectKey: p
    }, t[11] = p, t[12] = n, t[13] = g, t[14] = f) : f = t[14], h = f;
  }
  return h;
}
function XvS(e) {
  const t = AvS(8),
    {
      config: n,
      rankingEnabled: i,
      rowActions: r
    } = e,
    s = alm();
  let o;
  t[0] !== n || t[1] !== s ? (o = {
    ...n,
    onOpenPluginDetails: s
  }, t[0] = n, t[1] = s, t[2] = o) : o = t[2];
  const a = o,
    c = YvS(i),
    {
      decorateMentionItems: l,
      decorateSlashCommands: u
    } = WvS(r);
  let h;
  return t[3] !== l || t[4] !== u || t[5] !== c || t[6] !== a ? (h = {
    anchoredTrays: a,
    decorateMentionItems: l,
    decorateSlashCommands: u,
    slashRankingContext: c
  }, t[3] = l, t[4] = u, t[5] = c, t[6] = a, t[7] = h) : h = t[7], h;
}
I(), a_(), mi(), N_();
import { createElement as hlm, useCallback as Vua, useEffect as ZvS, useMemo as QvS } from "./react-runtime/react/esm-index-production.js";
NRo(), mLh(), Jhe(), Ec(), I();
import { useDeferredValue as JvS } from "./react-runtime/react/esm-index-production.js";
function e_S(e) {
  const t = JvS(lme(e?.mentionFilesLoading)),
    n = lme(e?.mentionRefresh);
  return {
    pendingStatusText: t === !0 ? "Loading files\u2026" : void 0,
    refresh: n
  };
}
function t_S(e, t) {
  const n = QvS(() => e === void 0 ? new Fnr(t) : void 0, [e, t]);
  ZvS(() => () => n?.dispose(), [n]);
  const i = Vua((l, u, h) => e !== void 0 ? e.getMentionItems(l, u, h) : n?.getMentionItems({
      query: l,
      cancellationToken: u,
      strategy: h?.strategy,
      scope: h?.scope,
      onAuthoritativePartial: h?.onAuthoritativePartial
    }) ?? Promise.resolve([]), [e, n]),
    r = Vua(l => SI_(l, async u => e !== void 0 ? e.resolvePastChatTranscript?.(u) : (await n?.resolvePastChatTranscript(u))?.toJSON()), [e, n]),
    s = b0($f),
    o = Vua(l => {
      const u = l.payload;
      if (u?.case !== "pastChatSelection") return;
      const h = s?.agents.value.find(p => p.id === u.agentId);
      return h !== void 0 && Kte(h) ? hlm(n_S, {
        header: h
      }) : void 0;
    }, [s]),
    {
      pendingStatusText: a,
      refresh: c
    } = e_S(e);
  return {
    getMentionItems: i,
    resolvePastChatSelection: r,
    renderPastChatIcon: o,
    pendingStatusText: a,
    refresh: c
  };
}
function n_S({
  header: e
}) {
  const t = lme(e.projectAppearance),
    n = lme(e.projectIcon);
  return hlm(SAn, {
    size: "sm",
    value: hbh({
      appearance: t,
      generatedIcon: n
    })
  });
}
I(), Lr(), Eit();
import { useCallback as hCr, useEffect as i_S, useRef as WAt, useState as r_S } from "./react-runtime/react/esm-index-production.js";
function s_S(e, t) {
  const n = new Map(t.map(o => [o.id, o])),
    i = new Set(e.map(o => o.id)),
    r = e.map(o => qua(o, n.get(o.id))),
    s = t.filter(o => !i.has(o.id));
  return zua(e, [...r, ...s]);
}
function qua(e, t) {
  return t === void 0 || plm(e, t) ? e : t;
}
function plm(e, t) {
  if (e === t) return !0;
  if (typeof e != "object" || typeof t != "object" || e === null || t === null || Array.isArray(e) !== Array.isArray(t)) return !1;
  const n = Object.entries(e),
    i = new Map(Object.entries(t));
  return n.length === i.size && n.every(([r, s]) => i.has(r) && plm(s, i.get(r)));
}
function zua(e, t) {
  return t.length === e.length && t.every((n, i) => n === e[i]) ? e : t;
}
function o_S(e, t) {
  return t.length === 0 ? e : e?.filter(n => xnr(t, n));
}
function a_S(e, t, n) {
  const i = t.filter(c => n.includes(c.type)),
    r = new Map(i.map(c => [c.id, c])),
    s = e.filter(c => !n.includes(c.type) || r.has(c.id)).map(c => qua(c, r.get(c.id))),
    o = new Set(s.map(c => c.id)),
    a = i.filter(c => !o.has(c.id));
  return zua(e, [...s, ...a]);
}
function c_S({
  shown: e,
  ranked: t
}) {
  const n = new Map(e.map(i => [i.id, i]));
  return zua(e, t.map(i => {
    const r = n.get(i.id);
    return r === void 0 ? i : qua(r, i);
  }));
}
function Kua(e, t, n) {
  return t === e.mentionItems && n === e.isMentionItemsLoading ? e : {
    ...e,
    mentionItems: t,
    isMentionItemsLoading: n
  };
}
function l_S(e, t) {
  switch (t.type) {
    case "unavailable":
      return {
        mentionItems: void 0,
        isMentionItemsLoading: !1,
        query: "",
        scope: void 0
      };
    case "reset":
      return e.mentionItems?.length === 0 && !e.isMentionItemsLoading && e.query === "" && e.scope === void 0 ? e : {
        mentionItems: [],
        isMentionItemsLoading: !1,
        query: "",
        scope: void 0
      };
    case "start":
      {
        const n = e.scope === t.scope && e.query.length > 0 && t.query.length > 0 && t.query !== e.query && (t.query.startsWith(e.query) || e.query.startsWith(t.query)),
          i = t.keepRows && e.scope === t.scope;
        return {
          ...e,
          mentionItems: i ? e.mentionItems : n ? o_S(e.mentionItems, t.query) : [],
          isMentionItemsLoading: !0,
          query: t.query,
          scope: t.scope
        };
      }
    case "initial":
      return Kua(e, s_S(e.mentionItems ?? [], t.items), !0);
    case "partial":
      {
        const n = a_S(e.mentionItems ?? [], t.items, t.owns);
        return n.length === 0 ? e : Kua(e, n, e.isMentionItemsLoading);
      }
    case "final":
      return Kua(e, c_S({
        shown: e.mentionItems ?? [],
        ranked: t.items
      }), !1);
    case "failure":
    case "cancel":
      return e.isMentionItemsLoading ? {
        ...e,
        isMentionItemsLoading: !1
      } : e;
    default:
      {
        const n = t;
        return e;
      }
  }
}
function u_S(e) {
  const [t, n] = r_S(() => ({
      mentionItems: e ? [] : void 0,
      isMentionItemsLoading: !1,
      query: "",
      scope: void 0
    })),
    i = WAt(t),
    r = hCr(f => {
      const v = l_S(i.current, f);
      v !== i.current && (i.current = v, n(v));
    }, []),
    s = WAt(""),
    o = WAt(void 0),
    a = WAt(!1),
    c = WAt(void 0),
    l = WAt(0),
    u = WAt(void 0),
    h = hCr(() => {
      const f = u.current;
      f && (u.current = void 0, f.cancellationTokenSource.dispose(!0), r({
        type: "cancel"
      }));
    }, [r]),
    p = hCr((f, v) => {
      const b = v?.scope;
      if (s.current = f, o.current = b, a.current = !0, c.current = void 0, !e) {
        r({
          type: "unavailable"
        });
        return;
      }
      const y = Wzt(f);
      if (v?.isForced !== !0 && u.current !== void 0 && Wzt(u.current.query) === y && u.current.scope === b) return;
      h();
      const w = ++l.current;
      r({
        type: "start",
        query: y,
        scope: b,
        keepRows: v?.refresh?.keepRows === !0
      });
      const E = new So();
      u.current = {
        query: f,
        scope: b,
        cancellationTokenSource: E
      };
      let x = !1;
      const A = new Set(),
        M = {
          strategy: "fast",
          ...(b === void 0 ? {} : {
            scope: b
          })
        },
        D = () => l.current !== w || E.token.isCancellationRequested;
      e(f, E.token, M).then(L => {
        D() || x || r({
          type: "initial",
          items: L.filter(O => !A.has(O.type))
        });
      }).catch(() => {}), e(f, E.token, {
        strategy: "full",
        ...(b === void 0 ? {} : {
          scope: b
        }),
        onAuthoritativePartial: (L, O) => {
          if (!(D() || x)) {
            for (const F of O) A.add(F);
            r({
              type: "partial",
              items: [...L],
              owns: O
            });
          }
        }
      }).then(L => {
        D() || (x = !0, c.current = {
          normalizedQuery: y,
          scope: b
        }, r({
          type: "final",
          items: L
        }));
      }).catch(() => {
        D() || (x = !0, r({
          type: "failure"
        }));
      }).finally(() => {
        const L = l.current === w;
        u.current?.cancellationTokenSource === E && (u.current = void 0), L && !x && r({
          type: "cancel"
        }), E.dispose();
      });
    }, [h, r, e]);
  i_S(() => {
    if (h(), c.current = void 0, !e) {
      l.current++, r({
        type: "unavailable"
      });
      return;
    }
    if (r({
      type: "reset"
    }), a.current) {
      const f = o.current;
      p(s.current, f === void 0 ? void 0 : {
        scope: f
      });
    }
    return () => {
      h();
    };
  }, [h, r, e, p]);
  const g = hCr((f, v) => {
    const b = v?.scope,
      y = Wzt(f),
      w = c.current;
    if (v?.isForced !== !0 && w?.normalizedQuery === y && w.scope === b) {
      s.current = f, o.current = b;
      return;
    }
    p(f, v);
  }, [p]);
  return {
    mentionItems: t.mentionItems,
    isMentionItemsLoading: t.isMentionItemsLoading,
    handleMentionQueryChange: g
  };
}
I(), mi();
import { useEffect as d_S } from "./react-runtime/react/esm-index-production.js";
I(), ro();
var h_S = ["plan", "edit", "main"],
  p_S = ["main", "edit"],
  m_S = class {
    constructor() {
      this._registrations = [];
    }
    register(e, t, n, i = rn) {
      const r = {
        composerId: e,
        windowId: Mfe(i),
        kind: t,
        target: n
      };
      return this._registrations.push(r), () => {
        const s = this._registrations.indexOf(r);
        s !== -1 && this._registrations.splice(s, 1);
      };
    }
    getFocusedTargetInWindow(e) {
      const t = Mfe(e);
      for (const n of h_S) for (let i = this._registrations.length - 1; i >= 0; i--) {
        const r = this._registrations[i];
        if (r.windowId === t && r.kind === n && r.target.isFocused()) return r.target;
      }
    }
    getDefaultPromptTarget(e, t = rn) {
      const n = Mfe(t);
      for (const i of p_S) for (let r = this._registrations.length - 1; r >= 0; r--) {
        const s = this._registrations[r];
        if (s.composerId === e && s.windowId === n && s.kind === i) return s.target;
      }
    }
    cycleFocusedTargetInWindow(e) {
      const t = this.getFocusedTargetInWindow(e);
      return t ? (t.cycleHotkeyParameter(), !0) : !1;
    }
  },
  g_S = new m_S();
function f_S(e, t, n, i = rn) {
  return g_S.register(e, t, n, i);
}
function v_S({
  composerId: e,
  kind: t,
  enabled: n = !0,
  isFocused: i,
  isOpen: r = !1,
  onCycleHotkeyParameter: s,
  onOpen: o
}) {
  const a = pu(i),
    c = pu(r),
    l = pu(s),
    u = pu(o);
  d_S(() => {
    if (!(!e || !n)) return f_S(e, t, {
      open: () => u.current(),
      cycleHotkeyParameter: () => l.current(),
      isFocused: () => a.current() || c.current
    });
  }, [e, n, a, c, t, l, u]);
}
I(), mi();
import { useEffect as __S } from "./react-runtime/react/esm-index-production.js";
function b_S(e, t) {
  __S(() => {
    if (!e) {
      t.setCursorInList(!1);
      return;
    }
    const n = XDv(e, i => {
      t.setCursorInList(i);
    });
    return () => {
      n(), t.setCursorInList(!1);
    };
  }, [e, t]);
}
I(), mi(), Ui(), Qt(), pN(), oae(), rl(), EC(), vae();
import { useCallback as ZR, useEffect as mlm, useRef as xat, useState as glm } from "./react-runtime/react/esm-index-production.js";
N_(), ea(), Xn(), I(), ii();