function Ydw(t, e, n, i, r) {
  var s = [];
  try {
    const l = Xuv(s, e !== void 0 ? t.getAgent(e) : void 0);
    if (!l) {
      let u;
      try {
        u = n.composerDataHandle;
      } catch {
        return;
      }
      return !u || r !== void 0 && u.composerId !== r ? void 0 : i(u);
    }
    const c = l.composerDataHandle;
    return r !== void 0 && c.composerId !== r ? void 0 : i(c);
  } catch (l) {
    var o = l,
      a = !0;
  } finally {
    Quv(s, o, a);
  }
}
function Xdw({
  targetComposerDataHandle: t,
  loadedHandle: e,
  chatImage: n,
  composerContextService: i
}) {
  if (e) {
    i.addContext({
      composerHandle: e,
      contextType: "selectedImages",
      value: n
    });
    return;
  }
  t.setData("context", "selectedImages", r => [...(r ?? []), n]);
}
function Qdw(t, e, n) {
  return gN((i, r) => Ydw(t, e, n, i, r), [t, e, n]);
}
function Yuv(t, e, n = {}) {
  const [i, r] = Wuv([]),
    s = SRt(i);
  s.current = i;
  const o = n.shouldPersistImages ?? !0,
    a = n.agentWorkspace ?? e,
    l = n.oversizeVideoMentionPromptInputRef,
    [c, u] = Wuv([]),
    d = SRt(c);
  d.current = c;
  const h = t.header?.id,
    p = SRt(new Map()),
    f = SRt(new Set()),
    g = SRt(0),
    _ = SRt(0),
    b = SRt(new Set()),
    y = SRt(!1),
    S = ji(e, Zr),
    k = ji(a, gle),
    w = Qe(no),
    T = Qe(oa),
    I = ji(e, Ni),
    A = Q5i(a),
    P = Q5i(a),
    M = Q5i(a),
    N = jxs(a, h),
    O = jo({
      composerContextService: k,
      composerDataService: w,
      documentVsServices: M,
      imageVsServices: A,
      importResource: N,
      videoVsServices: P
    }),
    U = Qdw(T, h, t);
  Huv(() => (y.current = !1, () => {
    y.current = !0, nVl(s.current), f.current.clear(), p.current.clear();
  }), []);
  const j = gN((Ce, De) => {
      _.current += 1, r(Re => Re.length === 0 && Ce.length === 0 ? Re : (nVl(Re), Ce)), f.current.clear();
      for (const Re of Ce) f.current.add(Re.id);
      if (p.current.clear(), De) for (const [Re, Me] of De) p.current.set(Re, Me);
    }, []),
    $ = gN(Ce => {
      f.current.delete(Ce), p.current.delete(Ce), r(De => {
        const Re = De.find(Me => Me.id === Ce);
        return Re && Z5i(Re.url), Gdw(De, Ce);
      });
    }, []),
    H = gN((Ce, De) => {
      if (Ce.length === 0 || y.current) return [];
      const Re = Kxs(Ce.map(Me => Me.file), De, void 0, {
        previewUrlForFile: Me => cfs(Me) ? URL.createObjectURL(Me) : aVl
      });
      r(Me => [...Me, ...Re]);
      for (const Me of Re) f.current.add(Me.id);
      return Re;
    }, []),
    W = gN(async (Ce, De) => {
      if (!f.current.has(Ce) || y.current) return !1;
      const Re = s.current.find(Fe => Fe.id === Ce);
      if (!Re) return !1;
      let Me = Re.file;
      try {
        Me = await oPi(De, O.current.imageVsServices.fileService);
      } catch (Fe) {
        return I.error("[usePromptAttachments] Failed to read converted image preview:", Fe), !1;
      }
      return !f.current.has(Ce) || y.current ? !1 : (r(Fe => Fe.map(we => we.id !== Ce ? we : (Z5i(we.url), Guv(we, De, Me)))), !0);
    }, [O, I]),
    z = gN(async (Ce, De, Re = {}) => {
      const Me = U(Je => Je.composerId);
      if (!o || !Me || y.current) return;
      const {
        composerContextService: Fe,
        composerDataService: we,
        imageVsServices: $e
      } = O.current;
      let Le;
      try {
        Le = await zuv(Ce, $e);
      } catch (Je) {
        I.error("[usePromptAttachments] Failed to persist prompt image:", Je);
      }
      const qe = s.current.find(Je => Je.id === De)?.file;
      if (qe !== void 0 && qe !== Ce) return;
      if (!Le) {
        Re.replacePreviewWhenSaved === !0 && !y.current && $(De);
        return;
      }
      if (y.current || !f.current.has(De)) return;
      const Ue = p.current.get(De),
        Pe = {
          ...Le,
          uuid: Ue ?? Le.uuid
        };
      if (p.current.set(De, Pe.uuid), U(Je => {
        if (Ue !== void 0) {
          Je.setData("context", "selectedImages", rt => qdw(rt, Ue, Pe));
          return;
        }
        const it = we.getHandleIfLoaded(Me);
        Xdw({
          targetComposerDataHandle: Je,
          loadedHandle: it,
          chatImage: Pe,
          composerContextService: Fe
        });
      }, Me), Re.replacePreviewWhenSaved !== !0) return Pe;
      let Oe = Ce;
      try {
        Oe = await oPi(Pe, $e.fileService);
      } catch (Je) {
        I.error("[usePromptAttachments] Failed to read converted image preview:", Je);
      }
      return !f.current.has(De) || y.current || s.current.find(Je => Je.id === De)?.file !== Ce || r(Je => Je.map(it => it.id !== De ? it : (Z5i(it.url), Guv(it, Pe, Oe)))), Pe;
    }, [O, I, $, o, U]),
    K = gN(async (Ce, De) => {
      const Re = _.current,
        Me = await Vuv(Ce, {
          includeConversionPreviewImages: o
        });
      if (Me.length === 0 || y.current || _.current !== Re) return;
      const Fe = Kxs(Me.map(we => we.file), De, void 0, {
        previewUrlForFile: we => cfs(we) ? URL.createObjectURL(we) : aVl
      });
      r(we => [...we, ...Fe]);
      for (const [we, $e] of Fe.entries()) {
        const Le = Me[we];
        if (Le && (mOn(S, $e.file, {
          method: De
        }), f.current.add($e.id), o)) {
          const qe = z($e.file, $e.id, {
            replacePreviewWhenSaved: Le.kind === "requires-conversion-preview"
          }).catch(() => {});
          b.current.add(qe), qe.finally(() => b.current.delete(qe));
        }
      }
    }, [S, z, o]),
    G = gN(async () => {
      for (; b.current.size > 0;) await Promise.allSettled([...b.current]);
    }, []),
    Y = gN((Ce, De) => {
      const Re = s.current.map(Me => Me.id !== Ce ? Me : (Z5i(Me.url), {
        ...Me,
        url: URL.createObjectURL(De),
        file: De
      }));
      s.current = Re, r(Re);
    }, []),
    Q = gN(async (Ce, De) => {
      const Re = s.current.find($e => $e.id === Ce);
      if (!Re) return;
      const Me = Re.file,
        Fe = r6p(De.bytes, Me.name);
      if (Y(Ce, Fe), !o) return;
      const we = z(Fe, Ce);
      b.current.add(we);
      try {
        if (!(await we) && !y.current && f.current.has(Ce) && s.current.find(Le => Le.id === Ce)?.file === Fe) throw Y(Ce, Me), new Error("Failed to persist annotated image");
      } finally {
        b.current.delete(we);
      }
    }, [z, Y, o]),
    X = Qe(Xb);
  Huv(() => {
    const Ce = U(Re => Re.composerId);
    if (!Ce) return;
    const De = X.onDidRequestAppendImages(Re => {
      Re.composerId === Ce && K(Re.files, "drop");
    });
    return () => De.dispose();
  }, [X, U, K]);
  const ee = gN((Ce, De, Re) => {
      if (De.length === 0) return;
      const {
        composerContextService: Me,
        composerDataService: Fe
      } = O.current;
      U(we => {
        const $e = Fe.getHandleIfLoaded(we.composerId);
        if (!$e) {
          const Le = we.data.context?.[Ce] ?? [],
            qe = new Set(De);
          we.setData("context", {
            ...we.data.context,
            [Ce]: Le.filter(Ue => !qe.has(Ue.uuid))
          });
          return;
        }
        for (const Le of De) {
          const Ue = ($e.data.context?.[Ce] ?? []).findIndex(Pe => Pe.uuid === Le);
          Ue < 0 || Me.removeContext({
            composerHandle: $e,
            contextType: Ce,
            index: Ue
          });
        }
      }, Re);
    }, [O, U]),
    te = gN(async (Ce, De) => {
      const Re = U(Ue => Ue.composerId);
      if (!Re || y.current) return;
      const {
          composerContextService: Me,
          composerDataService: Fe,
          documentVsServices: we
        } = O.current,
        $e = _.current,
        Le = await psg(Ce, Re, we);
      if (De !== void 0 && mOn(S, Ce, {
        method: De
      }), !Le || y.current || _.current !== $e) return Le;
      const qe = Fe.getHandleIfLoaded(Re);
      return qe && Me.addContext({
        composerHandle: qe,
        contextType: "selectedDocuments",
        value: Le
      }), Le;
    }, [O, S, U]),
    ie = gN(async (Ce, De) => {
      const Re = U(Je => Je.composerId);
      if (!Re || y.current) return;
      const {
          composerContextService: Me,
          composerDataService: Fe,
          importResource: we,
          videoVsServices: $e
        } = O.current,
        Le = _.current,
        qe = l?.current?.editor,
        Ue = qe ? zdw(Ce, $e) : void 0,
        Pe = Ue ? void 0 : await rRl(Ce, Re, $e);
      if (De !== void 0) {
        const Je = Pe ? void 0 : Ue ? "too_large" : sRl(Ce, $e) ?? "other";
        mOn(S, Ce, Je === void 0 ? {
          method: De
        } : {
          method: De,
          outcome: "rejected",
          rejectReason: Je
        });
      }
      if (qe && Ue) {
        const {
          fileService: Je,
          workspaceContextService: it
        } = $e;
        (await G5i(qe, [Ue], Je, Ke => it.asRelativePath(Ke), {
          importResource: we
        })) > 0 && l?.current?.focus();
        return;
      }
      if (!Pe || y.current || _.current !== Le) return;
      const Oe = Fe.getHandleIfLoaded(Re);
      Oe && Me.addContext({
        composerHandle: Oe,
        contextType: "selectedVideos",
        value: Pe
      }), u(Je => [...Je, rVl(Pe)]);
    }, [O, S, l, U]),
    re = gN(Ce => {
      u(De => De.filter(Re => Re.id !== Ce)), ee("selectedVideos", [Ce]);
    }, [ee]),
    se = gN(async Ce => {
      const De = _.current,
        Re = [],
        Me = U(we => we.composerId);
      if (!Me || y.current) return Re;
      const {
        videoVsServices: Fe
      } = O.current;
      for (const we of Ce) {
        const $e = await rRl(we, Me, Fe);
        if (y.current || _.current !== De) return Re;
        $e && Re.push($e);
      }
      return Re;
    }, [O, U]),
    oe = gN(Ce => {
      Ce.length === 0 || y.current || u(De => [...De, ...Ce.map(rVl)]);
    }, []),
    le = gN(Ce => {
      u(De => De.length === 0 && Ce.length === 0 ? De : Ce.map(rVl));
    }, []),
    ce = gN((Ce, De) => {
      const {
        imageFiles: Re,
        documentFiles: Me,
        videoFiles: Fe
      } = Kuv(Ce);
      for (const we of Me) te(we, De);
      for (const we of Fe) ie(we, De);
      Re.length > 0 && K(Re, De);
    }, [K, ie, te]),
    ae = gN(Ce => {
      ce(Array.from(Ce), "select");
    }, [ce]),
    de = gN((Ce, De = "drop") => {
      K(Ce, De);
    }, [K]),
    ue = gN((Ce, De = "drop") => {
      ce(Ce, De);
    }, [ce]),
    pe = gN(Ce => {
      K(Array.from(Ce), "select");
    }, [K]),
    me = gN(Ce => {
      const De = p.current.get(Ce);
      $(Ce), De && ee("selectedImages", [De]);
    }, [ee, $]),
    fe = gN(() => {
      _.current += 1;
      const Ce = [...s.current],
        De = d.current.map(Re => Re.attachment);
      return r(iVl), nVl(Ce), f.current.clear(), p.current.clear(), u(iVl), {
        images: Ce,
        videos: De
      };
    }, []),
    be = gN(() => {
      const Ce = fe(),
        De = U(Vdw) ?? {
          selectedImages: [],
          selectedDocuments: [],
          selectedVideos: []
        };
      return Kdw(De, ee), Ce;
    }, [fe, ee, U]),
    ge = gN(() => fe(), [fe]),
    _e = gN(() => [...fe().images], [fe]),
    Ee = gN((Ce, De) => {
      const Re = Kxs(Ce, "restore"),
        Me = De?.flatMap((Fe, we) => {
          if (!Fe) return [];
          const $e = Re[we];
          return $e ? [[$e.id, Fe]] : [];
        }) ?? [];
      j(Re, Me);
    }, [j]),
    ye = gN(async (Ce, De) => {
      const Re = U(Ue => Ue.composerId),
        Me = ++g.current;
      if (Ce.length === 0) return j([]), !0;
      const Fe = await Promise.all(Ce.map(async Ue => {
          try {
            return {
              kind: "restored",
              file: await oPi(Ue, O.current.imageVsServices.fileService),
              contextUuid: Ue.uuid
            };
          } catch (Pe) {
            return I.error("[usePromptAttachments] Failed to restore image:", Pe), {
              kind: "missing",
              contextUuid: Ue.uuid
            };
          }
        })),
        we = Fe.flatMap(Ue => Ue.kind === "missing" ? [Ue.contextUuid] : []);
      if (y.current || g.current !== Me) return !1;
      we.length > 0 && ee("selectedImages", we, Re);
      const $e = Fe.filter(Ue => Ue.kind === "restored"),
        Le = Kxs($e.map(Ue => Ue.file), "restore"),
        qe = De?.preserveContextUuids ? Le.map((Ue, Pe) => [Ue.id, $e[Pe].contextUuid]) : void 0;
      return j(Le, qe), !0;
    }, [O, I, ee, j, U]),
    Te = gN(async () => {
      const Ce = U(Re => ({
        images: Re.data.context?.selectedImages ?? [],
        videos: Re.data.context?.selectedVideos ?? []
      }));
      if (!Ce) {
        j([]), u(iVl);
        return;
      }
      !(await ye(Ce.images, {
        preserveContextUuids: !0
      })) || y.current || le(Ce.videos);
    }, [j, ye, le, U]);
  return {
    images: i,
    videos: c,
    handleImageDrop: de,
    handleAttachmentDrop: ue,
    handleImageSelect: pe,
    handleAttachmentSelect: ae,
    handleImageRemove: me,
    handleVideoRemove: re,
    clearImages: _e,
    clearAttachments: ge,
    clearAttachmentsWithContext: be,
    appendPreparedImagesLocally: H,
    removeVisibleImagePreview: $,
    replaceVisibleImagePreviewWithSavedImage: W,
    restoreImagesFromFiles: Ee,
    restoreImagesFromPersistedChatImages: ye,
    restoreImagesFromComposerContext: Te,
    restoreAttachmentsFromComposerContext: Te,
    restoreVideosFromPersistedChatVideos: le,
    saveVideoAttachmentFiles: se,
    appendVideoAttachments: oe,
    waitForPendingImagePersists: G,
    replaceAnnotatedPromptImage: Q
  };
}
var sVl,
  oVl,
  Xuv,
  Quv,
  Zuv,
  aVl,
  lVl = L({
    "use-prompt-images.react.js"() {
      "use strict";

      E(), Rt(), Rr(), Sn(), dO(), Zpe(), Hl(), iS(), LJ(), Axt(), ul(), Ss(), Xi(), eVl(), $xs(), yRt(), tVl(), Nc(), sVl = (t, e) => (e = Symbol[t]) ? e : Symbol.for("Symbol." + t), oVl = t => {
        throw TypeError(t);
      }, Xuv = (t, e, n) => {
        if (e != null) {
          typeof e != "object" && typeof e != "function" && oVl("Object expected");
          var i, r;
          n && (i = e[sVl("asyncDispose")]), i === void 0 && (i = e[sVl("dispose")], n && (r = i)), typeof i != "function" && oVl("Object not disposable"), r && (i = function () {
            try {
              r.call(this);
            } catch (s) {
              return Promise.reject(s);
            }
          }), t.push([n, i, e]);
        } else n && t.push([n]);
        return e;
      }, Quv = (t, e, n) => {
        var i = typeof SuppressedError == "function" ? SuppressedError : function (o, a, l, c) {
            return c = Error(l), c.name = "SuppressedError", c.error = o, c.suppressed = a, c;
          },
          r = o => e = n ? new i(o, e, "An error was suppressed during disposal") : (n = !0, o),
          s = o => {
            for (; o = t.pop();) try {
              var a = o[1] && o[1].call(o[2]);
              if (o[0]) return Promise.resolve(a).then(s, l => (r(l), s()));
            } catch (l) {
              r(l);
            }
            if (n) throw e;
          };
        return s();
      }, Zuv = ['<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" viewBox="0 0 96 96">', '<rect width="96" height="96" rx="12" fill="#2f3136"/>', '<path d="M30 62h36L55 48l-8 10-6-7-11 11z" fill="#8b949e"/>', '<circle cx="37" cy="36" r="6" fill="#8b949e"/>', "</svg>"].join(""), aVl = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(Zuv)}`;
    }
  });
function Zdw(t) {
  if (t) switch (t.case) {
    case "cursor_command":
      return t.content;
    case "subagent":
      return t.prompt;
    case "cursor_skill":
    case "menu_action":
    case "create_skill_from_query":
    case "slash_action":
      return;
    default:
      {
        const e = t;
        return;
      }
  }
}
function Jdw(t) {
  if (t === void 0 || t.length === 0) return;
  const e = new Set(),
    n = [];
  for (const i of t) {
    const r = i.trim();
    if (r.length === 0) continue;
    const s = r.toLowerCase();
    e.has(s) || (e.add(s), n.push(r));
  }
  return n.length > 0 ? n : void 0;
}
function Juv(t) {
  const e = t.commandName ?? t.name,
    n = t.name.trim(),
    i = Jdw([...(t.searchAliases ?? []), ...(e !== t.name && n.length > 0 ? [n] : [])]);
  return {
    id: t.id,
    name: e,
    displayName: e !== t.name ? t.name : void 0,
    searchAliases: i,
    searchKeywords: t.searchKeywords,
    description: t.description,
    content: Zdw(t.payload),
    type: t.type,
    scope: t.scope,
    slashSubject: t.slashSubject,
    pluginAttribution: t.pluginAttribution,
    sectionTitle: t.sectionTitle,
    lastUsedTime: t.lastUsedTime,
    legacyMruRank: t.legacyMruRank,
    tooltip: t.tooltip,
    tooltipPath: t.tooltipPath,
    tooltipTitle: t.tooltipTitle,
    authorshipLabel: t.authorshipLabel,
    sourceUri: t.sourceUri,
    leadingIcon: t.leadingIcon,
    trailingText: t.trailingText,
    badgeAppearance: t.badgeAppearance
  };
}
function edv(t) {
  if (t.length === 0) return [];
  const e = [];
  for (const n of t) {
    if (n.type !== "skill") continue;
    const i = n.commandName ?? n.name,
      r = n.slashSubject?.scope === "managed" ? i : void 0,
      s = {
        id: n.id,
        label: n.name,
        ...(n.commandName ? {
          commandName: n.commandName
        } : {}),
        ...(r !== void 0 ? {
          managedSkillId: r
        } : {}),
        ...(n.searchAliases?.length ? {
          searchAliases: n.searchAliases
        } : {}),
        description: n.description,
        ...(n.sourceUri ? {
          sourceUri: n.sourceUri
        } : {}),
        ...(n.badgeAppearance ? {
          badgeAppearance: n.badgeAppearance
        } : {})
      };
    e.push(s);
  }
  return e;
}
function J5i(t, e) {
  const n = e === "autopilot" ? dVl : uVl;
  return t.find(i => n.some(r => r === i.id) && i.managedSkillId === e)?.id;
}
function cVl(t, e) {
  return uVl.some(n => n === t) ? J5i(e, "babysit") ?? J5i(e, "autopilot") ?? t : dVl.some(n => n === t) ? J5i(e, "autopilot") ?? J5i(e, "babysit") ?? t : t;
}
function ehw(t, e) {
  const n = new Set(),
    i = [];
  for (const r of t) {
    const s = cVl(r, e);
    n.has(s) || (n.add(s), i.push(s));
  }
  return i;
}
function thw(t) {
  return J5i(t, "autopilot") !== void 0;
}
function nhw(t) {
  return t?.trim().toLowerCase() === "cloud";
}
function ihw(t) {
  return t.isRemoteControlEnvironment || t.pendingComputeTargetPillKind === "remote-control";
}
function rhw(t) {
  return !t.disableGitActionSlashCommands && !t.submissionDisabled && !t.hasPendingComputeTarget && !t.remoteControlPending;
}
function shw(t) {
  return t.filter(e => !nhw(e.name));
}
function ohw(t, e, n) {
  if (t.length === 0) return [...n];
  const r = e.length > 0 ? new Set(e) : void 0,
    s = [];
  for (const o of t) {
    if (r !== void 0 && o.type === "subagent") {
      const a = o.id.startsWith("subagent-") ? o.id.slice(9) : o.id;
      if (r.has(a)) continue;
    }
    s.push(Juv(o));
  }
  return n.length === 0 ? s : [...s, ...n];
}
var uVl,
  dVl,
  eFi = L({
    "followup-slash-menu-utils.js"() {
      "use strict";

      E(), uVl = ["skill-babysit/SKILL.md", "skill-babysit"], dVl = ["skill-autopilot/SKILL.md", "skill-autopilot"];
    }
  });
import { useMemo as ahw } from "./react-runtime/react/esm-index-production.js";
function hVl(t, e) {
  const {
    additionalActions: n
  } = e ?? {};
  return ahw(() => {
    const i = t.map(Juv);
    return n && n.length > 0 && i.push(...n), i;
  }, [t, n]);
}
var pVl = L({
  "use-slash-commands.react.js"() {
    "use strict";

    E(), eFi();
  }
});
import { c as lhw } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as chw, useEffectEvent as uhw } from "./react-runtime/react/esm-index-production.js";
function RDe(t, e) {
  const n = lhw(5),
    i = uhw(t);
  let r;
  n[0] !== e || n[1] !== i ? (r = () => {
    if (e === null) return;
    const o = Ut.setInterval(() => i(), e);
    return () => Ut.clearInterval(o);
  }, n[0] = e, n[1] = i, n[2] = r) : r = n[2];
  let s;
  n[3] !== e ? (s = [e], n[3] = e, n[4] = s) : s = n[4], chw(r, s);
}
var PDe = L({
  "use-interval.react.js"() {
    "use strict";

    E(), Ns();
  }
});
function dhw(t, e) {
  if (e.length === 0) return null;
  const n = hhw(t.state.doc);
  if (n === null) return null;
  const i = Math.min(e.length, n.text.length);
  for (let r = i; r >= 3; r--) {
    const s = n.text.slice(n.text.length - r);
    if (e.startsWith(s)) return {
      from: n.from + (n.text.length - r),
      to: n.to
    };
  }
  return null;
}
function hhw(t) {
  let e = t.content.size;
  for (; e > 1 && t.textBetween(e - 1, e) === "";) e--;
  if (e <= 1) return null;
  let n = e;
  for (; n > 1 && t.textBetween(n - 1, n) !== "";) n--;
  const i = t.textBetween(n, e);
  return i.length === 0 ? null : {
    from: n,
    to: e,
    text: i
  };
}
function phw(t, e, n) {
  return e.startsWith(n) ? e.length === n.length ? null : {
    from: t.from + n.length,
    to: t.to
  } : t;
}
function Yxs(t, e) {
  const n = t.commands;
  if (e === null) {
    n.clearVoicePendingRange?.();
    return;
  }
  n.setVoicePendingRange?.(e);
}
function mhw(t, e, n) {
  if (e <= 1) return !1;
  const i = t.state.doc.textBetween(e - 1, e);
  return i ? !/\s/.test(i) && !/^\s/.test(n) : !1;
}
var tdv,
  fhw = L({
    "tiptap-voice-inserter.js"() {
      "use strict";

      E(), tdv = class {
        constructor() {
          this.range = null, this.isCommitting = !1, this.queuedCommit = null, this.suppressAdopt = !1, this.unarmed = !1, this.pendingSealed = !1, this.finalizedPrefix = "", this.base = null;
        }
        commit(t, e, n) {
          if (this.unarmed) return;
          const i = {
            promptInput: t,
            text: e,
            kind: n
          };
          if (this.isCommitting) {
            this.queuedCommit = i;
            return;
          }
          try {
            for (this.runCommit(i); this.queuedCommit !== null;) {
              const r = this.queuedCommit;
              this.queuedCommit = null, this.runCommit(r);
            }
          } finally {
            this.queuedCommit = null;
          }
        }
        runCommit({
          promptInput: t,
          text: e,
          kind: n
        }) {
          const i = t?.editor;
          if (!i) return;
          this.base === null && (this.base = i.getJSON());
          const r = {
              type: "text",
              text: e
            },
            s = n === "final" ? i.chain().focus() : i.chain();
          this.isCommitting = !0;
          try {
            if (this.range === null && !this.suppressAdopt && (this.range = dhw(i, e)), this.suppressAdopt = !1, this.range !== null) s.insertContentAt(this.range, r).run();else {
              const o = i.state.selection.from,
                a = mhw(i, o, e) ? " " : "";
              s.insertContentAt({
                from: o,
                to: o
              }, {
                type: "text",
                text: a + e
              }).run(), this.range = {
                from: o + a.length,
                to: 0
              };
            }
          } finally {
            this.isCommitting = !1;
          }
          if (this.range = {
            from: this.range.from,
            to: i.state.selection.from
          }, n === "final") {
            this.reset(t);
            return;
          }
          n === "segment" && (this.finalizedPrefix = e), this.pendingSealed || Yxs(i, phw(this.range, e, this.finalizedPrefix));
        }
        clearPending(t) {
          this.pendingSealed = !0;
          const e = t?.editor;
          e && Yxs(e, null);
        }
        reset(t) {
          const e = t?.editor;
          e && Yxs(e, null), this.range = null, this.queuedCommit = null, this.suppressAdopt = !0, this.unarmed = !1, this.pendingSealed = !1, this.finalizedPrefix = "", this.base = null;
        }
        discard(t) {
          const e = t?.editor;
          e && Yxs(e, null), e && this.base !== null && e.chain().setContent(this.base).focus("end").setMeta("addToHistory", !1).run(), this.reset(t), this.unarmed = !0;
        }
      };
    }
  });
import { c as ghw } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as vhw, useEffectEvent as ndv, useId as _hw, useRef as bhw } from "./react-runtime/react/esm-index-production.js";
function yhw(t) {
  const e = Symbol(t),
    n = Gut.get(t) ?? {
      instances: new Set(),
      writer: void 0
    };
  return n.instances.add(e), n.writer === void 0 && (n.writer = e), Gut.set(t, n), e;
}
function Shw(t, e) {
  const n = Gut.get(t);
  n === void 0 || !n.instances.has(e) || (n.writer = e);
}
function khw(t, e) {
  return Gut.get(t)?.writer === e;
}
function whw(t, e, n) {
  const i = Gut.get(e);
  if (i !== void 0) {
    if (i.instances.delete(n), i.writer === n && (i.writer = void 0), i.instances.size > 0) {
      queueMicrotask(() => {
        const r = Gut.get(e);
        r === void 0 || r.writer !== void 0 || (r.writer = r.instances.values().next().value);
      });
      return;
    }
    Gut.delete(e), t.getState().ownerId === e && queueMicrotask(() => {
      if (Gut.has(e)) return;
      const {
        status: r,
        ownerId: s
      } = t.getState();
      s === e && (r === "recording" || r === "requesting_permission" || r === "processing") && t.cancel();
    });
  }
}
function Chw(t) {
  const e = ghw(55),
    n = t?.enabled !== !1,
    i = _hw(),
    r = t?.ownerId ?? i,
    s = Qe(oCe);
  let o;
  e[0] !== n || e[1] !== s ? (o = ee => {
    if (!n) return Thw;
    const te = s.onStateChanged(ee);
    return () => te.dispose();
  }, e[0] = n, e[1] = s, e[2] = o) : o = e[2];
  const a = o;
  let l;
  e[3] !== n || e[4] !== s ? (l = () => n ? {
    ...s.getState()
  } : idv, e[3] = n, e[4] = s, e[5] = l) : l = e[5];
  const u = VO(a, l);
  let d;
  e[6] !== t ? (d = ee => {
    t?.onTranscriptCommit?.(ee);
  }, e[6] = t, e[7] = d) : d = e[7];
  const h = ndv(d);
  let p;
  e[8] !== t ? (p = () => {
    t?.onSubmitRequested?.();
  }, e[8] = t, e[9] = p) : p = e[9];
  const f = ndv(p),
    g = bhw(void 0);
  let _;
  e[10] !== r ? (_ = ee => ee === void 0 ? !1 : ee.ownerId === r, e[10] = r, e[11] = _) : _ = e[11];
  const b = _;
  let y;
  e[12] !== n || e[13] !== f || e[14] !== h || e[15] !== r || e[16] !== s ? (y = () => {
    if (!n) return;
    const ee = yhw(r);
    g.current = ee;
    const te = () => khw(r, ee),
      ie = [s.onTranscriptCommit(re => {
        re.ownerId !== r || !te() || h(re);
      }), s.onSubmitRequested(re => {
        re.ownerId !== r || !te() || f();
      })];
    return () => {
      for (const re of ie) re.dispose();
      g.current = void 0, whw(s, r, ee);
    };
  }, e[12] = n, e[13] = f, e[14] = h, e[15] = r, e[16] = s, e[17] = y) : y = e[17];
  let S;
  e[18] !== n || e[19] !== r || e[20] !== s ? (S = [s, n, r], e[18] = n, e[19] = r, e[20] = s, e[21] = S) : S = e[21], vhw(y, S);
  const k = b(u),
    w = n && k && u.status === "recording",
    T = n && k && u.status === "processing",
    I = n && k && u.status === "requesting_permission";
  let A;
  e[22] !== w || e[23] !== s ? (A = w ? s.getMediaStream() : void 0, e[22] = w, e[23] = s, e[24] = A) : A = e[24];
  const P = A,
    M = t?.keywordDetectionEnabled === !0;
  let N;
  e[25] !== n || e[26] !== M || e[27] !== r || e[28] !== s ? (N = async ee => {
    if (!n) return;
    const te = g.current;
    te !== void 0 && Shw(r, te), await s.start({
      ownerId: r,
      keywordDetectionEnabled: M,
      holdToTalk: ee
    });
  }, e[25] = n, e[26] = M, e[27] = r, e[28] = s, e[29] = N) : N = e[29];
  const O = N;
  let U;
  e[30] !== O ? (U = () => O(!1), e[30] = O, e[31] = U) : U = e[31];
  const j = U;
  let $;
  e[32] !== O ? ($ = () => O(!0), e[32] = O, e[33] = $) : $ = e[33];
  const H = $;
  let W;
  e[34] !== b || e[35] !== s ? (W = async () => {
    b(s.getState()) && (await s.releaseHold());
  }, e[34] = b, e[35] = s, e[36] = W) : W = e[36];
  const z = W;
  let K;
  e[37] !== b || e[38] !== s ? (K = async () => {
    b(s.getState()) && (await s.stop());
  }, e[37] = b, e[38] = s, e[39] = K) : K = e[39];
  const G = K;
  let Y;
  e[40] !== b || e[41] !== s ? (Y = async () => {
    b(s.getState()) && (await s.cancel());
  }, e[40] = b, e[41] = s, e[42] = Y) : Y = e[42];
  const Q = Y;
  let X;
  return e[43] !== Q || e[44] !== I || e[45] !== T || e[46] !== w || e[47] !== r || e[48] !== z || e[49] !== j || e[50] !== H || e[51] !== G || e[52] !== P || e[53] !== u ? (X = {
    voiceState: u,
    isRecording: w,
    isProcessing: T,
    isActivating: I,
    stream: P,
    start: j,
    startHold: H,
    releaseHold: z,
    stop: G,
    cancel: Q,
    ownerId: r
  }, e[43] = Q, e[44] = I, e[45] = T, e[46] = w, e[47] = r, e[48] = z, e[49] = j, e[50] = H, e[51] = G, e[52] = P, e[53] = u, e[54] = X) : X = e[54], X;
}
function Thw() {}
var idv,
  Gut,
  Ehw = L({
    "use-voice-input.react.js"() {
      "use strict";

      E(), Ss(), Yn(), YG(), idv = {
        status: "idle"
      }, Gut = new Map();
    }
  });
import { c as Ihw } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as rdv, useRef as xhw, useState as Ahw } from "./react-runtime/react/esm-index-production.js";
function Rhw(t, e) {
  const n = Ihw(45),
    i = e?.onSubmitRequested !== void 0,
    [r] = Ahw(Phw);
  let s;
  n[0] !== r || n[1] !== t ? (s = K => r.commit(t.current, K.text, K.kind), n[0] = r, n[1] = t, n[2] = s) : s = n[2];
  const o = s,
    a = e?.enabled,
    l = e?.ownerId,
    c = e?.onSubmitRequested;
  let u;
  n[3] !== o || n[4] !== i || n[5] !== a || n[6] !== l || n[7] !== c ? (u = {
    enabled: a,
    ownerId: l,
    keywordDetectionEnabled: i,
    onTranscriptCommit: o,
    onSubmitRequested: c
  }, n[3] = o, n[4] = i, n[5] = a, n[6] = l, n[7] = c, n[8] = u) : u = n[8];
  const {
    isRecording: d,
    isProcessing: h,
    isActivating: p,
    stream: f,
    start: g,
    startHold: _,
    releaseHold: b,
    stop: y,
    cancel: S,
    ownerId: k
  } = Chw(u);
  let w, T;
  n[9] !== r || n[10] !== t ? (w = () => () => r.reset(t.current), T = [r, t], n[9] = r, n[10] = t, n[11] = w, n[12] = T) : (w = n[11], T = n[12]), rdv(w, T);
  const I = xhw(!1);
  let A, P;
  n[13] !== r || n[14] !== d || n[15] !== t ? (A = () => {
    d && !I.current && r.reset(t.current), !d && I.current && r.clearPending(t.current), I.current = d;
  }, P = [d, r, t], n[13] = r, n[14] = d, n[15] = t, n[16] = A, n[17] = P) : (A = n[16], P = n[17]), rdv(A, P);
  let M;
  n[18] !== r || n[19] !== t || n[20] !== g ? (M = async () => {
    r.reset(t.current), await g();
  }, n[18] = r, n[19] = t, n[20] = g, n[21] = M) : M = n[21];
  const N = M;
  let O;
  n[22] !== r || n[23] !== t || n[24] !== _ ? (O = async () => {
    r.reset(t.current), await _();
  }, n[22] = r, n[23] = t, n[24] = _, n[25] = O) : O = n[25];
  const U = O;
  let j;
  n[26] !== r || n[27] !== t || n[28] !== y ? (j = async () => {
    r.clearPending(t.current), await y();
  }, n[26] = r, n[27] = t, n[28] = y, n[29] = j) : j = n[29];
  const $ = j;
  let H;
  n[30] !== r || n[31] !== t || n[32] !== S ? (H = async () => {
    r.discard(t.current), await S();
  }, n[30] = r, n[31] = t, n[32] = S, n[33] = H) : H = n[33];
  const W = H;
  let z;
  return n[34] !== W || n[35] !== p || n[36] !== h || n[37] !== d || n[38] !== k || n[39] !== b || n[40] !== N || n[41] !== U || n[42] !== $ || n[43] !== f ? (z = {
    isRecording: d,
    isProcessing: h,
    isActivating: p,
    stream: f,
    start: N,
    startHold: U,
    releaseHold: b,
    stop: $,
    cancel: W,
    ownerId: k
  }, n[34] = W, n[35] = p, n[36] = h, n[37] = d, n[38] = k, n[39] = b, n[40] = N, n[41] = U, n[42] = $, n[43] = f, n[44] = z) : z = n[44], z;
}
function Phw() {
  return new tdv();
}
var Mhw = L({
  "use-voice-dictation.react.js"() {
    "use strict";

    E(), fhw(), Ehw();
  }
});
import { c as Dhw } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as sdv } from "./react-runtime/react/esm-index-production.js";
function Xxs(t, e) {
  const n = Dhw(36),
    [i, r] = sdv(!1),
    {
      isRecording: s,
      isProcessing: o,
      isActivating: a,
      stream: l,
      start: c,
      startHold: u,
      releaseHold: d,
      stop: h,
      cancel: p,
      ownerId: f
    } = Rhw(t, e);
  let g;
  n[0] !== t ? (g = () => {
    t.current?.focus();
  }, n[0] = t, n[1] = g) : g = n[1];
  const _ = g;
  let b;
  n[2] !== _ || n[3] !== c ? (b = () => {
    _(), c();
  }, n[2] = _, n[3] = c, n[4] = b) : b = n[4];
  const y = b;
  let S;
  n[5] !== _ || n[6] !== u ? (S = () => {
    _(), u();
  }, n[5] = _, n[6] = u, n[7] = S) : S = n[7];
  const k = S;
  let w;
  n[8] !== _ || n[9] !== d ? (w = () => {
    _(), d();
  }, n[8] = _, n[9] = d, n[10] = w) : w = n[10];
  const T = w;
  let I;
  n[11] !== _ || n[12] !== h ? (I = () => {
    _(), h();
  }, n[11] = _, n[12] = h, n[13] = I) : I = n[13];
  const A = I;
  let P;
  n[14] !== p || n[15] !== _ ? (P = () => {
    _(), p();
  }, n[14] = p, n[15] = _, n[16] = P) : P = n[16];
  const M = P;
  let N;
  n[17] === Symbol.for("react.memo_cache_sentinel") ? (N = Y => {
    r(Y.trim().length > 0);
  }, n[17] = N) : N = n[17];
  const O = N;
  let U;
  n[18] === Symbol.for("react.memo_cache_sentinel") ? (U = {
    startMs: null,
    seconds: 0
  }, n[18] = U) : U = n[18];
  const [j, $] = sdv(U);
  !s && j.startMs !== null && $({
    startMs: null,
    seconds: 0
  });
  let H;
  n[19] === Symbol.for("react.memo_cache_sentinel") ? (H = () => {
    const Y = Date.now();
    $(Q => {
      const X = Q.startMs ?? Y;
      return {
        startMs: X,
        seconds: Math.floor((Y - X) / 1e3)
      };
    });
  }, n[19] = H) : H = n[19], RDe(H, s ? 250 : null);
  const W = s ? j.seconds : 0;
  let z;
  n[20] !== W ? (z = m2e(W), n[20] = W, n[21] = z) : z = n[21];
  const K = z;
  let G;
  return n[22] !== M || n[23] !== y || n[24] !== T || n[25] !== k || n[26] !== A || n[27] !== i || n[28] !== a || n[29] !== o || n[30] !== s || n[31] !== K || n[32] !== h || n[33] !== l || n[34] !== f ? (G = {
    isRecording: s,
    isProcessing: o,
    isActivating: a,
    hasContent: i,
    stream: l,
    recordingDuration: K,
    handleMicClick: y,
    handleMicHoldStart: k,
    handleMicHoldEnd: T,
    handleStopClick: A,
    handleCancelClick: M,
    handleEditorChange: O,
    stopVoice: h,
    voiceOwnerId: f
  }, n[22] = M, n[23] = y, n[24] = T, n[25] = k, n[26] = A, n[27] = i, n[28] = a, n[29] = o, n[30] = s, n[31] = K, n[32] = h, n[33] = l, n[34] = f, n[35] = G) : G = n[35], G;
}