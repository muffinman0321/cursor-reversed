function Yua(e, t, n) {
  try {
    const i = AFb(t);
    e.trackEvent("glass.prompt.attachment_attempted", {
      method: n.method,
      outcome: n.outcome ?? "attached",
      typeBucket: i.typeBucket,
      sizeBucket: i.sizeBucket,
      ...(n.rejectReason ? {
        rejectReason: n.rejectReason
      } : {})
    });
  } catch (i) {
    Vr(i);
  }
}
I(), Ul(), Tu(), Ks(), jr(), Wi(), tr(), di(), Ec(), L2e();
import { useMemo as y_S } from "./react-runtime/react/esm-index-production.js";
function Xua(e) {
  const t = Ou(e, nr),
    n = Ou(e, Mi),
    {
      workspace: i
    } = SHe(),
    r = Ou(i, ec),
    s = qi(zr),
    o = Ou(e, pi),
    a = Ou(e, ei),
    c = Ou(e, ql);
  return y_S(() => ({
    environmentService: t,
    fileService: n,
    hostService: r,
    experimentService: s,
    notificationService: o,
    workspaceContextService: a,
    pathService: c
  }), [t, n, r, s, o, a, c]);
}
Ec();
var flm = (e, t) => (t = Symbol[e]) ? t : Symbol.for("Symbol." + e),
  vlm = e => {
    throw TypeError(e);
  },
  S_S = (e, t, n) => {
    if (t != null) {
      typeof t != "object" && typeof t != "function" && vlm("Object expected");
      var i, r;
      n && (i = t[flm("asyncDispose")]), i === void 0 && (i = t[flm("dispose")], n && (r = i)), typeof i != "function" && vlm("Object not disposable"), r && (i = function () {
        try {
          r.call(this);
        } catch (s) {
          return Promise.reject(s);
        }
      }), e.push([n, i, t]);
    } else n && e.push([n]);
    return t;
  },
  k_S = (e, t, n) => {
    var i = typeof SuppressedError == "function" ? SuppressedError : function (o, a, c, l) {
        return l = Error(c), l.name = "SuppressedError", l.error = o, l.suppressed = a, l;
      },
      r = o => t = n ? new i(o, t, "An error was suppressed during disposal") : (n = !0, o),
      s = o => {
        for (; o = e.pop();) try {
          var a = o[1] && o[1].call(o[2]);
          if (o[0]) return Promise.resolve(a).then(s, c => (r(c), s()));
        } catch (c) {
          r(c);
        }
        if (n) throw t;
      };
    return s();
  },
  w_S = ['<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" viewBox="0 0 96 96">', '<rect width="96" height="96" rx="12" fill="#2f3136"/>', '<path d="M30 62h36L55 48l-8 10-6-7-11 11z" fill="#8b949e"/>', '<circle cx="37" cy="36" r="6" fill="#8b949e"/>', "</svg>"].join(""),
  _lm = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(w_S)}`;
function pqn(e) {
  e.startsWith("blob:") && URL.revokeObjectURL(e);
}
function pCr(e, t, n = Date.now(), i = {}) {
  return e.map((r, s) => ({
    id: `${t}-${n}-${s}`,
    url: i.previewUrlForFile?.(r) ?? URL.createObjectURL(r),
    alt: r.name,
    file: r
  }));
}
function Zua(e) {
  for (const t of e) pqn(t.url);
}
function Qua(e) {
  return e.length === 0 ? e : [];
}
function C_S(e) {
  return {
    id: e.uuid,
    name: e.filename,
    url: vYt(e.path, e.loadedAt)
  };
}
function blm(e, t, n) {
  const i = Ae.file(t.path);
  return {
    ...e,
    url: vYt(t.path, t.loadedAt),
    alt: _o(i) || e.alt,
    file: n
  };
}
function T_S(e, t) {
  return e.filter(n => n.id !== t);
}
function E_S(e, t, n) {
  const i = e ?? [],
    r = i.findIndex(o => o.uuid === t);
  if (r === -1) return [...i, n];
  const s = i.slice();
  return s[r] = n, s;
}
async function I_S(e, t) {
  const n = await TFo(e),
    [i] = await EFo([n], t);
  return i;
}
async function x_S(e, t = {}) {
  const n = t.normalizeImageFile ?? TFo,
    i = [];
  for (const r of e) {
    if (!Qor(r)) {
      t.includeConversionPreviewImages === !0 && E$e(r) && wFo(r) && i.push({
        kind: "requires-conversion-preview",
        file: r
      });
      continue;
    }
    try {
      i.push({
        kind: "browser-previewable",
        file: await n(r)
      });
    } catch (s) {
      t.onNormalizationError?.(r, s);
    }
  }
  return i;
}
function Jua(e) {
  return {
    ...C_S(e),
    attachment: e
  };
}
function A_S(e, t, n = Nue) {
  if (AYo(e, t) !== "too_large") return;
  const i = n(e);
  return i ? Ae.file(i) : void 0;
}
function R_S(e) {
  const t = [],
    n = [],
    i = [];
  for (const r of e) {
    const s = EYo(r);
    s === "image" ? t.push(r) : s === "document" ? n.push(r) : s === "video" && i.push(r);
  }
  return {
    imageFiles: t,
    documentFiles: n,
    videoFiles: i
  };
}
function M_S(e) {
  const t = e.data.context;
  return {
    selectedImages: (t?.selectedImages ?? []).map(n => n.uuid),
    selectedDocuments: (t?.selectedDocuments ?? []).map(n => n.uuid),
    selectedVideos: (t?.selectedVideos ?? []).map(n => n.uuid)
  };
}
function D_S(e, t) {
  t("selectedImages", e.selectedImages), t("selectedDocuments", e.selectedDocuments), t("selectedVideos", e.selectedVideos);
}
function P_S(e, t, n, i, r) {
  var s = [];
  try {
    const c = S_S(s, t !== void 0 ? e.getAgent(t) : void 0);
    if (!c) {
      let u;
      try {
        u = n.composerDataHandle;
      } catch {
        return;
      }
      return !u || r !== void 0 && u.composerId !== r ? void 0 : i(u);
    }
    const l = c.composerDataHandle;
    return r !== void 0 && l.composerId !== r ? void 0 : i(l);
  } catch (c) {
    var o = c,
      a = !0;
  } finally {
    k_S(s, o, a);
  }
}
function L_S({
  targetComposerDataHandle: e,
  loadedHandle: t,
  chatImage: n,
  composerContextService: i
}) {
  if (t) {
    i.addContext({
      composerHandle: t,
      contextType: "selectedImages",
      value: n
    });
    return;
  }
  e.setData("context", "selectedImages", r => [...(r ?? []), n]);
}
function N_S(e, t, n) {
  return ZR((i, r) => P_S(e, t, n, i, r), [e, t, n]);
}
function O_S(e, t, n = {}) {
  const [i, r] = glm([]),
    s = xat(i);
  s.current = i;
  const o = n.shouldPersistImages ?? !0,
    a = n.agentWorkspace ?? t,
    c = n.oversizeVideoMentionPromptInputRef,
    [l, u] = glm([]),
    h = xat(l);
  h.current = l;
  const p = e.header?.id,
    g = xat(new Map()),
    f = xat(new Set()),
    v = xat(0),
    b = xat(0),
    y = xat(new Set()),
    w = xat(!1),
    E = Ou(t, Yo),
    x = Ou(a, UZ),
    A = qi(Qs),
    M = qi($f),
    D = Ou(t, Gn),
    L = Xua(a),
    O = Xua(a),
    F = Xua(a),
    H = tlm(a, p),
    B = pu({
      composerContextService: x,
      composerDataService: A,
      documentVsServices: F,
      imageVsServices: L,
      importResource: H,
      videoVsServices: O
    }),
    G = N_S(M, p, e);
  mlm(() => (w.current = !1, () => {
    w.current = !0, Zua(s.current), f.current.clear(), g.current.clear();
  }), []);
  const j = ZR((Be, dt) => {
      b.current += 1, r(et => et.length === 0 && Be.length === 0 ? et : (Zua(et), Be)), f.current.clear();
      for (const et of Be) f.current.add(et.id);
      if (g.current.clear(), dt) for (const [et, Qe] of dt) g.current.set(et, Qe);
    }, []),
    q = ZR(Be => {
      f.current.delete(Be), g.current.delete(Be), r(dt => {
        const et = dt.find(Qe => Qe.id === Be);
        return et && pqn(et.url), T_S(dt, Be);
      });
    }, []),
    z = ZR((Be, dt) => {
      if (Be.length === 0 || w.current) return [];
      const et = pCr(Be.map(Qe => Qe.file), dt, void 0, {
        previewUrlForFile: Qe => Qor(Qe) ? URL.createObjectURL(Qe) : _lm
      });
      r(Qe => [...Qe, ...et]);
      for (const Qe of et) f.current.add(Qe.id);
      return et;
    }, []),
    Y = ZR(async (Be, dt) => {
      if (!f.current.has(Be) || w.current) return !1;
      const et = s.current.find(lt => lt.id === Be);
      if (!et) return !1;
      let Qe = et.file;
      try {
        Qe = await Jor(dt, B.current.imageVsServices.fileService);
      } catch (lt) {
        return D.error("[usePromptAttachments] Failed to read converted image preview:", lt), !1;
      }
      return !f.current.has(Be) || w.current ? !1 : (r(lt => lt.map(xe => xe.id !== Be ? xe : (pqn(xe.url), blm(xe, dt, Qe)))), !0);
    }, [B, D]),
    Z = ZR(async (Be, dt, et = {}) => {
      const Qe = G(Ot => Ot.composerId);
      if (!o || !Qe || w.current) return;
      const {
        composerContextService: lt,
        composerDataService: xe,
        imageVsServices: rt
      } = B.current;
      let Ue;
      try {
        Ue = await I_S(Be, rt);
      } catch (Ot) {
        D.error("[usePromptAttachments] Failed to persist prompt image:", Ot);
      }
      const mt = s.current.find(Ot => Ot.id === dt)?.file;
      if (mt !== void 0 && mt !== Be) return;
      if (!Ue) {
        et.replacePreviewWhenSaved === !0 && !w.current && q(dt);
        return;
      }
      if (w.current || !f.current.has(dt)) return;
      const at = g.current.get(dt),
        Je = {
          ...Ue,
          uuid: at ?? Ue.uuid
        };
      if (g.current.set(dt, Je.uuid), G(Ot => {
        if (at !== void 0) {
          Ot.setData("context", "selectedImages", Wt => E_S(Wt, at, Je));
          return;
        }
        const Tt = xe.getHandleIfLoaded(Qe);
        L_S({
          targetComposerDataHandle: Ot,
          loadedHandle: Tt,
          chatImage: Je,
          composerContextService: lt
        });
      }, Qe), et.replacePreviewWhenSaved !== !0) return Je;
      let ht = Be;
      try {
        ht = await Jor(Je, rt.fileService);
      } catch (Ot) {
        D.error("[usePromptAttachments] Failed to read converted image preview:", Ot);
      }
      return !f.current.has(dt) || w.current || s.current.find(Ot => Ot.id === dt)?.file !== Be || r(Ot => Ot.map(Tt => Tt.id !== dt ? Tt : (pqn(Tt.url), blm(Tt, Je, ht)))), Je;
    }, [B, D, q, o, G]),
    X = ZR(async (Be, dt) => {
      const et = b.current,
        Qe = await x_S(Be, {
          includeConversionPreviewImages: o
        });
      if (Qe.length === 0 || w.current || b.current !== et) return;
      const lt = pCr(Qe.map(xe => xe.file), dt, void 0, {
        previewUrlForFile: xe => Qor(xe) ? URL.createObjectURL(xe) : _lm
      });
      r(xe => [...xe, ...lt]);
      for (const [xe, rt] of lt.entries()) {
        const Ue = Qe[xe];
        if (Ue && (Yua(E, rt.file, {
          method: dt
        }), f.current.add(rt.id), o)) {
          const mt = Z(rt.file, rt.id, {
            replacePreviewWhenSaved: Ue.kind === "requires-conversion-preview"
          }).catch(() => {});
          y.current.add(mt), mt.finally(() => y.current.delete(mt));
        }
      }
    }, [E, Z, o]),
    K = ZR(async () => {
      for (; y.current.size > 0;) await Promise.allSettled([...y.current]);
    }, []),
    Q = ZR((Be, dt) => {
      const et = s.current.map(Qe => Qe.id !== Be ? Qe : (pqn(Qe.url), {
        ...Qe,
        url: URL.createObjectURL(dt),
        file: dt
      }));
      s.current = et, r(et);
    }, []),
    te = ZR(async (Be, dt) => {
      const et = s.current.find(rt => rt.id === Be);
      if (!et) return;
      const Qe = et.file,
        lt = TMv(dt.bytes, Qe.name);
      if (Q(Be, lt), !o) return;
      const xe = Z(lt, Be);
      y.current.add(xe);
      try {
        if (!(await xe) && !w.current && f.current.has(Be) && s.current.find(Ue => Ue.id === Be)?.file === lt) throw Q(Be, Qe), new Error("Failed to persist annotated image");
      } finally {
        y.current.delete(xe);
      }
    }, [Z, Q, o]),
    ee = qi(Qy);
  mlm(() => {
    const Be = G(et => et.composerId);
    if (!Be) return;
    const dt = ee.onDidRequestAppendImages(et => {
      et.composerId === Be && X(et.files, "drop");
    });
    return () => dt.dispose();
  }, [ee, G, X]);
  const ne = ZR((Be, dt, et) => {
      if (dt.length === 0) return;
      const {
        composerContextService: Qe,
        composerDataService: lt
      } = B.current;
      G(xe => {
        const rt = lt.getHandleIfLoaded(xe.composerId);
        if (!rt) {
          const Ue = xe.data.context?.[Be] ?? [],
            mt = new Set(dt);
          xe.setData("context", {
            ...xe.data.context,
            [Be]: Ue.filter(at => !mt.has(at.uuid))
          });
          return;
        }
        for (const Ue of dt) {
          const at = (rt.data.context?.[Be] ?? []).findIndex(Je => Je.uuid === Ue);
          at < 0 || Qe.removeContext({
            composerHandle: rt,
            contextType: Be,
            index: at
          });
        }
      }, et);
    }, [B, G]),
    oe = ZR(async (Be, dt) => {
      const et = G(at => at.composerId);
      if (!et || w.current) return;
      const {
          composerContextService: Qe,
          composerDataService: lt,
          documentVsServices: xe
        } = B.current,
        rt = b.current,
        Ue = await SOp(Be, et, xe);
      if (dt !== void 0 && Yua(E, Be, {
        method: dt
      }), !Ue || w.current || b.current !== rt) return Ue;
      const mt = lt.getHandleIfLoaded(et);
      return mt && Qe.addContext({
        composerHandle: mt,
        contextType: "selectedDocuments",
        value: Ue
      }), Ue;
    }, [B, E, G]),
    ce = ZR(async (Be, dt) => {
      const et = G(Ot => Ot.composerId);
      if (!et || w.current) return;
      const {
          composerContextService: Qe,
          composerDataService: lt,
          importResource: xe,
          videoVsServices: rt
        } = B.current,
        Ue = b.current,
        mt = c?.current?.editor,
        at = mt ? A_S(Be, rt) : void 0,
        Je = at ? void 0 : await xYo(Be, et, rt);
      if (dt !== void 0) {
        const Ot = Je ? void 0 : at ? "too_large" : AYo(Be, rt) ?? "other";
        Yua(E, Be, Ot === void 0 ? {
          method: dt
        } : {
          method: dt,
          outcome: "rejected",
          rejectReason: Ot
        });
      }
      if (mt && at) {
        const {
          fileService: Ot,
          workspaceContextService: Tt
        } = rt;
        (await Wua(mt, [at], Ot, Ht => Tt.asRelativePath(Ht), {
          importResource: xe
        })) > 0 && c?.current?.focus();
        return;
      }
      if (!Je || w.current || b.current !== Ue) return;
      const ht = lt.getHandleIfLoaded(et);
      ht && Qe.addContext({
        composerHandle: ht,
        contextType: "selectedVideos",
        value: Je
      }), u(Ot => [...Ot, Jua(Je)]);
    }, [B, E, c, G]),
    le = ZR(Be => {
      u(dt => dt.filter(et => et.id !== Be)), ne("selectedVideos", [Be]);
    }, [ne]),
    ue = ZR(async Be => {
      const dt = b.current,
        et = [],
        Qe = G(xe => xe.composerId);
      if (!Qe || w.current) return et;
      const {
        videoVsServices: lt
      } = B.current;
      for (const xe of Be) {
        const rt = await xYo(xe, Qe, lt);
        if (w.current || b.current !== dt) return et;
        rt && et.push(rt);
      }
      return et;
    }, [B, G]),
    de = ZR(Be => {
      Be.length === 0 || w.current || u(dt => [...dt, ...Be.map(Jua)]);
    }, []),
    pe = ZR(Be => {
      u(dt => dt.length === 0 && Be.length === 0 ? dt : Be.map(Jua));
    }, []),
    fe = ZR((Be, dt) => {
      const {
        imageFiles: et,
        documentFiles: Qe,
        videoFiles: lt
      } = R_S(Be);
      for (const xe of Qe) oe(xe, dt);
      for (const xe of lt) ce(xe, dt);
      et.length > 0 && X(et, dt);
    }, [X, ce, oe]),
    me = ZR(Be => {
      fe(Array.from(Be), "select");
    }, [fe]),
    Ce = ZR((Be, dt = "drop") => {
      X(Be, dt);
    }, [X]),
    ye = ZR((Be, dt = "drop") => {
      fe(Be, dt);
    }, [fe]),
    ke = ZR(Be => {
      X(Array.from(Be), "select");
    }, [X]),
    Re = ZR(Be => {
      const dt = g.current.get(Be);
      q(Be), dt && ne("selectedImages", [dt]);
    }, [ne, q]),
    Ne = ZR(() => {
      b.current += 1;
      const Be = [...s.current],
        dt = h.current.map(et => et.attachment);
      return r(Qua), Zua(Be), f.current.clear(), g.current.clear(), u(Qua), {
        images: Be,
        videos: dt
      };
    }, []),
    Ke = ZR(() => {
      const Be = Ne(),
        dt = G(M_S) ?? {
          selectedImages: [],
          selectedDocuments: [],
          selectedVideos: []
        };
      return D_S(dt, ne), Be;
    }, [Ne, ne, G]),
    qe = ZR(() => Ne(), [Ne]),
    je = ZR(() => [...Ne().images], [Ne]),
    it = ZR((Be, dt) => {
      const et = pCr(Be, "restore"),
        Qe = dt?.flatMap((lt, xe) => {
          if (!lt) return [];
          const rt = et[xe];
          return rt ? [[rt.id, lt]] : [];
        }) ?? [];
      j(et, Qe);
    }, [j]),
    Ge = ZR(async (Be, dt) => {
      const et = G(at => at.composerId),
        Qe = ++v.current;
      if (Be.length === 0) return j([]), !0;
      const lt = await Promise.all(Be.map(async at => {
          try {
            return {
              kind: "restored",
              file: await Jor(at, B.current.imageVsServices.fileService),
              contextUuid: at.uuid
            };
          } catch (Je) {
            return D.error("[usePromptAttachments] Failed to restore image:", Je), {
              kind: "missing",
              contextUuid: at.uuid
            };
          }
        })),
        xe = lt.flatMap(at => at.kind === "missing" ? [at.contextUuid] : []);
      if (w.current || v.current !== Qe) return !1;
      xe.length > 0 && ne("selectedImages", xe, et);
      const rt = lt.filter(at => at.kind === "restored"),
        Ue = pCr(rt.map(at => at.file), "restore"),
        mt = dt?.preserveContextUuids ? Ue.map((at, Je) => [at.id, rt[Je].contextUuid]) : void 0;
      return j(Ue, mt), !0;
    }, [B, D, ne, j, G]),
    Xe = ZR(async () => {
      const Be = G(et => ({
        images: et.data.context?.selectedImages ?? [],
        videos: et.data.context?.selectedVideos ?? []
      }));
      if (!Be) {
        j([]), u(Qua);
        return;
      }
      !(await Ge(Be.images, {
        preserveContextUuids: !0
      })) || w.current || pe(Be.videos);
    }, [j, Ge, pe, G]);
  return {
    images: i,
    videos: l,
    handleImageDrop: Ce,
    handleAttachmentDrop: ye,
    handleImageSelect: ke,
    handleAttachmentSelect: me,
    handleImageRemove: Re,
    handleVideoRemove: le,
    clearImages: je,
    clearAttachments: qe,
    clearAttachmentsWithContext: Ke,
    appendPreparedImagesLocally: z,
    removeVisibleImagePreview: q,
    replaceVisibleImagePreviewWithSavedImage: Y,
    restoreImagesFromFiles: it,
    restoreImagesFromPersistedChatImages: Ge,
    restoreImagesFromComposerContext: Xe,
    restoreAttachmentsFromComposerContext: Xe,
    restoreVideosFromPersistedChatVideos: pe,
    saveVideoAttachmentFiles: ue,
    appendVideoAttachments: de,
    waitForPendingImagePersists: K,
    replaceAnnotatedPromptImage: te
  };
}
Mrt(), Ec(), I();
import { useMemo as F_S } from "./react-runtime/react/esm-index-production.js";
I();
function B_S(e) {
  if (e) switch (e.case) {
    case "cursor_command":
      return e.content;
    case "subagent":
      return e.prompt;
    case "cursor_skill":
    case "menu_action":
    case "create_skill_from_query":
    case "slash_action":
      return;
    default:
      {
        const t = e;
        return;
      }
  }
}
function U_S(e) {
  if (e === void 0 || e.length === 0) return;
  const t = new Set(),
    n = [];
  for (const i of e) {
    const r = i.trim();
    if (r.length === 0) continue;
    const s = r.toLowerCase();
    t.has(s) || (t.add(s), n.push(r));
  }
  return n.length > 0 ? n : void 0;
}
function $_S(e) {
  const t = e.commandName ?? e.name,
    n = e.name.trim(),
    i = U_S([...(e.searchAliases ?? []), ...(t !== e.name && n.length > 0 ? [n] : [])]);
  return {
    id: e.id,
    name: t,
    displayName: t !== e.name ? e.name : void 0,
    searchAliases: i,
    searchKeywords: e.searchKeywords,
    description: e.description,
    content: B_S(e.payload),
    type: e.type,
    scope: e.scope,
    slashSubject: e.slashSubject,
    pluginAttribution: e.pluginAttribution,
    sectionTitle: e.sectionTitle,
    lastUsedTime: e.lastUsedTime,
    legacyMruRank: e.legacyMruRank,
    tooltip: e.tooltip,
    tooltipPath: e.tooltipPath,
    tooltipTitle: e.tooltipTitle,
    authorshipLabel: e.authorshipLabel,
    sourceUri: e.sourceUri,
    leadingIcon: e.leadingIcon,
    trailingText: e.trailingText,
    badgeAppearance: e.badgeAppearance
  };
}
function H_S(e, t) {
  const {
    additionalActions: n
  } = t ?? {};
  return F_S(() => {
    const i = e.map($_S);
    return n && n.length > 0 && i.push(...n), i;
  }, [e, n]);
}
I(), mi();
import { c as W_S } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as ylm } from "./react-runtime/react/esm-index-production.js";
I(), ro();
import { c as G_S } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as j_S, useEffectEvent as V_S } from "./react-runtime/react/esm-index-production.js";
function Slm(e, t) {
  const n = G_S(5),
    i = V_S(e);
  let r;
  n[0] !== t || n[1] !== i ? (r = () => {
    if (t === null) return;
    const o = rn.setInterval(() => i(), t);
    return () => rn.clearInterval(o);
  }, n[0] = t, n[1] = i, n[2] = r) : r = n[2];
  let s;
  n[3] !== t ? (s = [t], n[3] = t, n[4] = s) : s = n[4], j_S(r, s);
}
I();
import { c as q_S } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as klm, useRef as z_S, useState as K_S } from "./react-runtime/react/esm-index-production.js";
I();
var Y_S = class {
  constructor() {
    this.range = null, this.isCommitting = !1, this.queuedCommit = null, this.suppressAdopt = !1, this.unarmed = !1, this.pendingSealed = !1, this.finalizedPrefix = "", this.base = null;
  }
  commit(e, t, n) {
    if (this.unarmed) return;
    const i = {
      promptInput: e,
      text: t,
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
    promptInput: e,
    text: t,
    kind: n
  }) {
    const i = e?.editor;
    if (!i) return;
    this.base === null && (this.base = i.getJSON());
    const r = {
        type: "text",
        text: t
      },
      s = n === "final" ? i.chain().focus() : i.chain();
    this.isCommitting = !0;
    try {
      if (this.range === null && !this.suppressAdopt && (this.range = X_S(i, t)), this.suppressAdopt = !1, this.range !== null) s.insertContentAt(this.range, r).run();else {
        const o = i.state.selection.from,
          a = J_S(i, o, t) ? " " : "";
        s.insertContentAt({
          from: o,
          to: o
        }, {
          type: "text",
          text: a + t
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
      this.reset(e);
      return;
    }
    n === "segment" && (this.finalizedPrefix = t), this.pendingSealed || mCr(i, Q_S(this.range, t, this.finalizedPrefix));
  }
  clearPending(e) {
    this.pendingSealed = !0;
    const t = e?.editor;
    t && mCr(t, null);
  }
  reset(e) {
    const t = e?.editor;
    t && mCr(t, null), this.range = null, this.queuedCommit = null, this.suppressAdopt = !0, this.unarmed = !1, this.pendingSealed = !1, this.finalizedPrefix = "", this.base = null;
  }
  discard(e) {
    const t = e?.editor;
    t && mCr(t, null), t && this.base !== null && t.chain().setContent(this.base).focus("end").setMeta("addToHistory", !1).run(), this.reset(e), this.unarmed = !0;
  }
};
function X_S(e, t) {
  if (t.length === 0) return null;
  const n = Z_S(e.state.doc);
  if (n === null) return null;
  const i = Math.min(t.length, n.text.length);
  for (let r = i; r >= 3; r--) {
    const s = n.text.slice(n.text.length - r);
    if (t.startsWith(s)) return {
      from: n.from + (n.text.length - r),
      to: n.to
    };
  }
  return null;
}
function Z_S(e) {
  let t = e.content.size;
  for (; t > 1 && e.textBetween(t - 1, t) === "";) t--;
  if (t <= 1) return null;
  let n = t;
  for (; n > 1 && e.textBetween(n - 1, n) !== "";) n--;
  const i = e.textBetween(n, t);
  return i.length === 0 ? null : {
    from: n,
    to: t,
    text: i
  };
}
function Q_S(e, t, n) {
  return t.startsWith(n) ? t.length === n.length ? null : {
    from: e.from + n.length,
    to: e.to
  } : e;
}
function mCr(e, t) {
  const n = e.commands;
  if (t === null) {
    n.clearVoicePendingRange?.();
    return;
  }
  n.setVoicePendingRange?.(t);
}
function J_S(e, t, n) {
  if (t <= 1) return !1;
  const i = e.state.doc.textBetween(t - 1, t);
  return i ? !/\s/.test(i) && !/^\s/.test(n) : !1;
}
I(), ea();
import { c as ebS } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as tbS, useEffectEvent as wlm, useId as nbS, useRef as ibS } from "./react-runtime/react/esm-index-production.js";
var rbS = {
    status: "idle"
  },
  Aat = new Map();
function sbS(e) {
  const t = Symbol(e),
    n = Aat.get(e) ?? {
      instances: new Set(),
      writer: void 0
    };
  return n.instances.add(t), n.writer === void 0 && (n.writer = t), Aat.set(e, n), t;
}
function obS(e, t) {
  const n = Aat.get(e);
  n === void 0 || !n.instances.has(t) || (n.writer = t);
}
function abS(e, t) {
  return Aat.get(e)?.writer === t;
}
function cbS(e, t, n) {
  const i = Aat.get(t);
  if (i !== void 0) {
    if (i.instances.delete(n), i.writer === n && (i.writer = void 0), i.instances.size > 0) {
      queueMicrotask(() => {
        const r = Aat.get(t);
        r === void 0 || r.writer !== void 0 || (r.writer = r.instances.values().next().value);
      });
      return;
    }
    Aat.delete(t), e.getState().ownerId === t && queueMicrotask(() => {
      if (Aat.has(t)) return;
      const {
        status: r,
        ownerId: s
      } = e.getState();
      s === t && (r === "recording" || r === "requesting_permission" || r === "processing") && e.cancel();
    });
  }
}
function lbS(e) {
  const t = ebS(55),
    n = e?.enabled !== !1,
    i = nbS(),
    r = e?.ownerId ?? i,
    s = qi(vLe);
  let o;
  t[0] !== n || t[1] !== s ? (o = ne => {
    if (!n) return ubS;
    const oe = s.onStateChanged(ne);
    return () => oe.dispose();
  }, t[0] = n, t[1] = s, t[2] = o) : o = t[2];
  const a = o;
  let c;
  t[3] !== n || t[4] !== s ? (c = () => n ? {
    ...s.getState()
  } : rbS, t[3] = n, t[4] = s, t[5] = c) : c = t[5];
  const u = Hen(a, c);
  let h;
  t[6] !== e ? (h = ne => {
    e?.onTranscriptCommit?.(ne);
  }, t[6] = e, t[7] = h) : h = t[7];
  const p = wlm(h);
  let g;
  t[8] !== e ? (g = () => {
    e?.onSubmitRequested?.();
  }, t[8] = e, t[9] = g) : g = t[9];
  const f = wlm(g),
    v = ibS(void 0);
  let b;
  t[10] !== r ? (b = ne => ne === void 0 ? !1 : ne.ownerId === r, t[10] = r, t[11] = b) : b = t[11];
  const y = b;
  let w;
  t[12] !== n || t[13] !== f || t[14] !== p || t[15] !== r || t[16] !== s ? (w = () => {
    if (!n) return;
    const ne = sbS(r);
    v.current = ne;
    const oe = () => abS(r, ne),
      ce = [s.onTranscriptCommit(le => {
        le.ownerId !== r || !oe() || p(le);
      }), s.onSubmitRequested(le => {
        le.ownerId !== r || !oe() || f();
      })];
    return () => {
      for (const le of ce) le.dispose();
      v.current = void 0, cbS(s, r, ne);
    };
  }, t[12] = n, t[13] = f, t[14] = p, t[15] = r, t[16] = s, t[17] = w) : w = t[17];
  let E;
  t[18] !== n || t[19] !== r || t[20] !== s ? (E = [s, n, r], t[18] = n, t[19] = r, t[20] = s, t[21] = E) : E = t[21], tbS(w, E);
  const x = y(u),
    A = n && x && u.status === "recording",
    M = n && x && u.status === "processing",
    D = n && x && u.status === "requesting_permission";
  let L;
  t[22] !== A || t[23] !== s ? (L = A ? s.getMediaStream() : void 0, t[22] = A, t[23] = s, t[24] = L) : L = t[24];
  const O = L,
    F = e?.keywordDetectionEnabled === !0;
  let H;
  t[25] !== n || t[26] !== F || t[27] !== r || t[28] !== s ? (H = async ne => {
    if (!n) return;
    const oe = v.current;
    oe !== void 0 && obS(r, oe), await s.start({
      ownerId: r,
      keywordDetectionEnabled: F,
      holdToTalk: ne
    });
  }, t[25] = n, t[26] = F, t[27] = r, t[28] = s, t[29] = H) : H = t[29];
  const B = H;
  let G;
  t[30] !== B ? (G = () => B(!1), t[30] = B, t[31] = G) : G = t[31];
  const j = G;
  let q;
  t[32] !== B ? (q = () => B(!0), t[32] = B, t[33] = q) : q = t[33];
  const z = q;
  let Y;
  t[34] !== y || t[35] !== s ? (Y = async () => {
    y(s.getState()) && (await s.releaseHold());
  }, t[34] = y, t[35] = s, t[36] = Y) : Y = t[36];
  const Z = Y;
  let X;
  t[37] !== y || t[38] !== s ? (X = async () => {
    y(s.getState()) && (await s.stop());
  }, t[37] = y, t[38] = s, t[39] = X) : X = t[39];
  const K = X;
  let Q;
  t[40] !== y || t[41] !== s ? (Q = async () => {
    y(s.getState()) && (await s.cancel());
  }, t[40] = y, t[41] = s, t[42] = Q) : Q = t[42];
  const te = Q;
  let ee;
  return t[43] !== te || t[44] !== D || t[45] !== M || t[46] !== A || t[47] !== r || t[48] !== Z || t[49] !== j || t[50] !== z || t[51] !== K || t[52] !== O || t[53] !== u ? (ee = {
    voiceState: u,
    isRecording: A,
    isProcessing: M,
    isActivating: D,
    stream: O,
    start: j,
    startHold: z,
    releaseHold: Z,
    stop: K,
    cancel: te,
    ownerId: r
  }, t[43] = te, t[44] = D, t[45] = M, t[46] = A, t[47] = r, t[48] = Z, t[49] = j, t[50] = z, t[51] = K, t[52] = O, t[53] = u, t[54] = ee) : ee = t[54], ee;
}
function ubS() {}
function dbS(e, t) {
  const n = q_S(45),
    i = t?.onSubmitRequested !== void 0,
    [r] = K_S(hbS);
  let s;
  n[0] !== r || n[1] !== e ? (s = X => r.commit(e.current, X.text, X.kind), n[0] = r, n[1] = e, n[2] = s) : s = n[2];
  const o = s,
    a = t?.enabled,
    c = t?.ownerId,
    l = t?.onSubmitRequested;
  let u;
  n[3] !== o || n[4] !== i || n[5] !== a || n[6] !== c || n[7] !== l ? (u = {
    enabled: a,
    ownerId: c,
    keywordDetectionEnabled: i,
    onTranscriptCommit: o,
    onSubmitRequested: l
  }, n[3] = o, n[4] = i, n[5] = a, n[6] = c, n[7] = l, n[8] = u) : u = n[8];
  const {
    isRecording: h,
    isProcessing: p,
    isActivating: g,
    stream: f,
    start: v,
    startHold: b,
    releaseHold: y,
    stop: w,
    cancel: E,
    ownerId: x
  } = lbS(u);
  let A, M;
  n[9] !== r || n[10] !== e ? (A = () => () => r.reset(e.current), M = [r, e], n[9] = r, n[10] = e, n[11] = A, n[12] = M) : (A = n[11], M = n[12]), klm(A, M);
  const D = z_S(!1);
  let L, O;
  n[13] !== r || n[14] !== h || n[15] !== e ? (L = () => {
    h && !D.current && r.reset(e.current), !h && D.current && r.clearPending(e.current), D.current = h;
  }, O = [h, r, e], n[13] = r, n[14] = h, n[15] = e, n[16] = L, n[17] = O) : (L = n[16], O = n[17]), klm(L, O);
  let F;
  n[18] !== r || n[19] !== e || n[20] !== v ? (F = async () => {
    r.reset(e.current), await v();
  }, n[18] = r, n[19] = e, n[20] = v, n[21] = F) : F = n[21];
  const H = F;
  let B;
  n[22] !== r || n[23] !== e || n[24] !== b ? (B = async () => {
    r.reset(e.current), await b();
  }, n[22] = r, n[23] = e, n[24] = b, n[25] = B) : B = n[25];
  const G = B;
  let j;
  n[26] !== r || n[27] !== e || n[28] !== w ? (j = async () => {
    r.clearPending(e.current), await w();
  }, n[26] = r, n[27] = e, n[28] = w, n[29] = j) : j = n[29];
  const q = j;
  let z;
  n[30] !== r || n[31] !== e || n[32] !== E ? (z = async () => {
    r.discard(e.current), await E();
  }, n[30] = r, n[31] = e, n[32] = E, n[33] = z) : z = n[33];
  const Y = z;
  let Z;
  return n[34] !== Y || n[35] !== g || n[36] !== p || n[37] !== h || n[38] !== x || n[39] !== y || n[40] !== H || n[41] !== G || n[42] !== q || n[43] !== f ? (Z = {
    isRecording: h,
    isProcessing: p,
    isActivating: g,
    stream: f,
    start: H,
    startHold: G,
    releaseHold: y,
    stop: q,
    cancel: Y,
    ownerId: x
  }, n[34] = Y, n[35] = g, n[36] = p, n[37] = h, n[38] = x, n[39] = y, n[40] = H, n[41] = G, n[42] = q, n[43] = f, n[44] = Z) : Z = n[44], Z;
}
function hbS() {
  return new Y_S();
}
function pbS(e, t) {
  const n = W_S(36),
    [i, r] = ylm(!1),
    {
      isRecording: s,
      isProcessing: o,
      isActivating: a,
      stream: c,
      start: l,
      startHold: u,
      releaseHold: h,
      stop: p,
      cancel: g,
      ownerId: f
    } = dbS(e, t);
  let v;
  n[0] !== e ? (v = () => {
    e.current?.focus();
  }, n[0] = e, n[1] = v) : v = n[1];
  const b = v;
  let y;
  n[2] !== b || n[3] !== l ? (y = () => {
    b(), l();
  }, n[2] = b, n[3] = l, n[4] = y) : y = n[4];
  const w = y;
  let E;
  n[5] !== b || n[6] !== u ? (E = () => {
    b(), u();
  }, n[5] = b, n[6] = u, n[7] = E) : E = n[7];
  const x = E;
  let A;
  n[8] !== b || n[9] !== h ? (A = () => {
    b(), h();
  }, n[8] = b, n[9] = h, n[10] = A) : A = n[10];
  const M = A;
  let D;
  n[11] !== b || n[12] !== p ? (D = () => {
    b(), p();
  }, n[11] = b, n[12] = p, n[13] = D) : D = n[13];
  const L = D;
  let O;
  n[14] !== g || n[15] !== b ? (O = () => {
    b(), g();
  }, n[14] = g, n[15] = b, n[16] = O) : O = n[16];
  const F = O;
  let H;
  n[17] === Symbol.for("react.memo_cache_sentinel") ? (H = Q => {
    r(Q.trim().length > 0);
  }, n[17] = H) : H = n[17];
  const B = H;
  let G;
  n[18] === Symbol.for("react.memo_cache_sentinel") ? (G = {
    startMs: null,
    seconds: 0
  }, n[18] = G) : G = n[18];
  const [j, q] = ylm(G);
  !s && j.startMs !== null && q({
    startMs: null,
    seconds: 0
  });
  let z;
  n[19] === Symbol.for("react.memo_cache_sentinel") ? (z = () => {
    const Q = Date.now();
    q(te => {
      const ee = te.startMs ?? Q;
      return {
        startMs: ee,
        seconds: Math.floor((Q - ee) / 1e3)
      };
    });
  }, n[19] = z) : z = n[19], Slm(z, s ? 250 : null);
  const Y = s ? j.seconds : 0;
  let Z;
  n[20] !== Y ? (Z = h1e(Y), n[20] = Y, n[21] = Z) : Z = n[21];
  const X = Z;
  let K;
  return n[22] !== F || n[23] !== w || n[24] !== M || n[25] !== x || n[26] !== L || n[27] !== i || n[28] !== a || n[29] !== o || n[30] !== s || n[31] !== X || n[32] !== p || n[33] !== c || n[34] !== f ? (K = {
    isRecording: s,
    isProcessing: o,
    isActivating: a,
    hasContent: i,
    stream: c,
    recordingDuration: X,
    handleMicClick: w,
    handleMicHoldStart: x,
    handleMicHoldEnd: M,
    handleStopClick: L,
    handleCancelClick: F,
    handleEditorChange: B,
    stopVoice: p,
    voiceOwnerId: f
  }, n[22] = F, n[23] = w, n[24] = M, n[25] = x, n[26] = L, n[27] = i, n[28] = a, n[29] = o, n[30] = s, n[31] = X, n[32] = p, n[33] = c, n[34] = f, n[35] = K) : K = n[35], K;
}
I();
var mbS = ["plan", "debug", "multitask", "chat"],
  Clm = (e, t) => {
    const n = hSr(e, t);
    if (n !== void 0) return n === _sa.id ? _sa : g9y(n);
  },
  Tlm = e => mbS.flatMap(t => {
    const n = Clm(t, e);
    return n ? [n] : [];
  }),
  gbS = e => Tlm(e).map(t => ({
    id: t.id,
    label: t.label,
    icon: t.icon,
    color: t.color,
    placeholder: t.placeholder,
    description: t.description
  })),
  fbS = "ui-prompt-input-mode-chip";
I(), mi(), a_();
import { createElement as Elm } from "./react-runtime/react/esm-index-production.js";
function vbS(e) {
  const {
    selectedMode: t,
    onModeSelect: n,
    onModeApply: i,
    focus: r,
    sectionTitle: s = "Modes",
    idPrefix: o = "glass-mode-",
    resolveLeadingIcon: a,
    modeOptions: c
  } = e;
  return Tlm(c).map(u => ({
    id: `${o}${u.id}`,
    name: u.label,
    description: u.description,
    type: "action",
    sectionTitle: s,
    tooltip: () => Elm(bCo, {
      title: m9y(u.label),
      description: u.description
    }),
    leadingIcon: a?.(u) ?? Elm(ki, {
      name: u.icon,
      size: 12,
      color: u.color
    }),
    onAction: () => {
      n(t === u.id ? void 0 : u.id), r?.();
    },
    onPasteApply: i ? () => i(u.id) : void 0
  }));
}
Lp(), wi(), jc(), Wi(), nt(), tr(), lo(), Vn(), wz(), I(), vEe();
import { useCallback as _bS } from "./react-runtime/react/esm-index-production.js";
function bbS(e, t) {
  return _bS(() => {
    e === void 0 || e.header.source !== "cloud" || aKt(e.header.id) || t.recordPendingCloudModelOverride(e.header.id, e.composerDataHandle.data.modelConfig);
  }, [e, t]);
}
fB(), L1(), rrr(), di(), jr(), ea(), rEe(), nne(), NC(), I(), di(), T9n(), ine(), Tu(), NC(), nne(), z1t(), I();
function eda(e, t) {
  try {
    return e.get(t);
  } catch {
    return;
  }
}
function ybS(e, t) {
  return {
    commandService: e.commandService,
    environmentService: e.workbenchEnvironmentService,
    openerService: t,
    workspaceContextService: e.workspaceContextService,
    canvasMentionProvider: e.instantiationService.invokeFunction(n => eda(n, A1t)),
    notificationService: e.notificationService
  };
}