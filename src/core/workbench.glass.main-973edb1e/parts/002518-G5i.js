async function G5i(t, e, n, i, r = {}) {
  let s = 0;
  for (const o of e) {
    const a = n2(o).toLowerCase();
    if (Dzl(o) || (r.includeVideoAttachments ?? !1) && Uxs.has(a) || r.includeConversionImageAttachments === !0 && huv.has(a)) continue;
    let l = !1;
    try {
      l = (await n.resolve(o)).isDirectory;
    } catch {}
    if (t.isDestroyed) return s;
    let c;
    try {
      c = r.importResource ? await r.importResource(o, t) : o;
    } catch (p) {
      if (Ra(p)) break;
      throw p;
    }
    if (t.isDestroyed) return s;
    if (c === void 0) continue;
    const u = fus(c),
      d = Ta(c),
      h = fus(Dc(c));
    if (l) {
      const p = i(c),
        f = {
          id: `folder:${u}`,
          label: d,
          rawText: u,
          type: "folder",
          description: h,
          payload: p !== void 0 ? {
            case: "folderSelection",
            relativePath: p
          } : void 0
        };
      LGe(t, f);
    } else {
      const p = {
        id: `file:${c.toString()}`,
        label: d,
        rawText: r.useFilenameAsRawText ? d : u,
        type: "file",
        description: h,
        payload: {
          case: "fileSelection",
          uri: EV(c.toJSON())
        }
      };
      LGe(t, p), r.onFileMentionInserted?.(o, p);
    }
    s++;
  }
  return s;
}
function Lzl(t, e) {
  const n = new Map();
  if (e) for (const i of t) {
    const r = koe(i);
    r && n.set(Iu.getComparisonKey(st.file(r)), i);
  }
  return {
    useFilenameAsRawText: e !== void 0,
    onFileMentionInserted: (i, r) => {
      const s = n.get(Iu.getComparisonKey(i));
      s !== void 0 && e?.(s, i, r);
    }
  };
}
function juw(t, e, n, i = koe) {
  const r = new Set(e.filter(s => uOn(s, void 0, n)).map(i).filter(s => s !== void 0 && s !== ""));
  return t.filter(s => !r.has(s.fsPath));
}
function cuv(t, e) {
  const n = e.includeConversionImageAttachments,
    i = e.includeDocumentAttachments,
    r = e.includeVideoAttachments,
    s = e.importResource,
    o = e.onNativeFileMentionInserted,
    {
      workspace: a
    } = ox(),
    l = ji(a, Vr),
    c = ji(a, kr),
    u = Mzl(async h => {
      const p = t.current?.editor;
      if (!p) return;
      const f = Z2r(h);
      if (f.length === 0) return;
      const g = Array.from(h.dataTransfer?.files ?? []),
        _ = juw(f.map(y => y.resource).filter(y => y !== void 0), g, {
          includeConversionImageAttachments: n,
          includeDocumentAttachments: i,
          includeVideoAttachments: r
        });
      (await G5i(p, _, l, y => c.getWorkspaceFolder(y) ? c.asRelativePath(y) : void 0, {
        includeConversionImageAttachments: n,
        includeVideoAttachments: r,
        importResource: s,
        ...Lzl(g, o)
      })) > 0 && t.current?.focus();
    }, [l, s, n, i, r, o, t, c]);
  return {
    handleFileDrop: Mzl(h => u(h.nativeEvent), [u]),
    handleFileDropFromNativeEvent: u
  };
}
function uuv(t, e, n) {
  const i = n.includeDocumentAttachments,
    r = n.includeVideoAttachments,
    s = n.getEditor,
    o = n.importResource,
    a = n.onNativeFileMentionInserted,
    {
      workspace: l
    } = ox(),
    c = ji(l, Vr),
    u = ji(l, kr),
    d = Mzl(h => {
      if (!e) return;
      const p = s?.() ?? t.current?.editor,
        f = [],
        g = [];
      for (const _ of Array.from(h)) {
        const b = koe(_),
          y = b ? st.file(b) : void 0;
        uOn(_, y, {
          includeDocumentAttachments: i,
          includeVideoAttachments: r
        }) ? f.push(_) : y && !Bxs(_, y) && g.push(y);
      }
      if (g.length > 0 && p && G5i(p, g, c, _ => u.asRelativePath(_), {
        importResource: o,
        ...Lzl(Array.from(h), a)
      }).then(_ => {
        _ > 0 && t.current?.focus();
      }), f.length > 0) {
        const _ = new DataTransfer();
        for (const b of f) _.items.add(b);
        e(_.files);
      }
    }, [c, s, o, i, r, a, e, t, u]);
  return e ? d : void 0;
}
var duv,
  Uxs,
  huv,
  yRt = L({
    "use-file-drop-mentions.react.js"() {
      "use strict";

      E(), Rt(), bi(), Rr(), Sn(), dO(), fs(), wr(), LJ(), Axt(), N4e(), Nc(), nBe(), duv = new Set([".png", ".jpg", ".jpeg", ".gif", ".webp", ".bmp", ".ico", ".svg", ".tif", ".tiff", ".avif"]), Uxs = new Set([".mp4", ".webm", ".mov", ".mkv", ".avi", ".wmv", ".m4v", ".mpeg", ".mpg"]), huv = new Set([".heic", ".heif"]);
    }
  });
import { useCallback as $uw } from "./react-runtime/react/esm-index-production.js";
function Huw(t, e) {
  let n;
  const i = $l(() => {
    n = t.notify({
      severity: ii.Info,
      message: `Copying ${e} to the remote machine. It's added to the prompt when the copy finishes.`,
      progress: {
        infinite: !0
      },
      sticky: !0,
      closeNotificationOnToastDismiss: !0
    });
  }, puv);
  return On(() => {
    i.dispose(), n?.close();
  });
}
function Wuw(t) {
  return t.scheme === Mt.vscodeRemote && v2(t.authority) === void 0;
}
async function Guw(t, e, n) {
  const i = t(),
    r = e.scheme === Mt.file ? i?.workspaceContextService.getWorkspace() : void 0;
  if (!i || !r?.folders.some(c => Wuw(c.uri))) return e;
  const s = Ta(e),
    o = Huw(i.notificationService, s);
  let a;
  try {
    const c = await jZk(r, i.pathService);
    a = js(c, xi(), s), await i.fileService.copy(e, a);
  } catch (c) {
    i.notificationService.error(`Couldn't copy ${s} to the remote machine: ${Gg(c)}`);
    return;
  } finally {
    o.dispose();
  }
  const l = t();
  if (n.isDestroyed || l?.workspaceContextService !== i.workspaceContextService || l.agentId !== i.agentId) throw i.notificationService.info(`Copied ${s} to ${fus(a)}. It wasn't added because the prompt changed before the copy finished.`), new Mc();
  return a;
}
function jxs(t, e) {
  const n = Np(t, Vr),
    i = Np(t, yd),
    r = Np(t, kr),
    {
      workspace: s
    } = ox(),
    o = ji(s, $r),
    l = jo(n && i && r ? {
      agentId: e,
      fileService: n,
      pathService: i,
      workspaceContextService: r,
      notificationService: o
    } : void 0);
  return $uw((c, u) => Guw(() => l.current, c, u), [l]);
}
var puv,
  $xs = L({
    "use-agent-readable-resource.react.js"() {
      "use strict";

      E(), Rt(), Xn(), mp(), nT(), bi(), Ve(), Yi(), Rr(), ta(), fs(), Gs(), wr(), N4e(), sh(), A2(), Nc(), nBe(), puv = 500;
    }
  });
import { c as quw } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useSyncExternalStore as zuw } from "./react-runtime/react/esm-index-production.js";
function muv(t) {
  return "value" in t ? t.value : t.nonReactive();
}
function YO(t) {
  const e = quw(6);
  let n;
  e[0] !== t ? (n = s => {
    const o = t.event(s);
    return () => o.dispose();
  }, e[0] = t, e[1] = n) : n = e[1];
  let i;
  e[2] !== t ? (i = () => muv(t), e[2] = t, e[3] = i) : i = e[3];
  let r;
  return e[4] !== t ? (r = () => muv(t), e[4] = t, e[5] = r) : r = e[5], zuw(n, i, r);
}
var Wut = L({
  "use-listenable-property-value.react.js"() {
    "use strict";

    E();
  }
});
import { useEffect as fuv, useMemo as Vuw, useRef as Kuw, useState as Yuw } from "./react-runtime/react/esm-index-production.js";
function guv(t, e, n) {
  const i = Vuw(() => t.getExperimentParamProperty(e, n), [t, e, n]);
  return YO(i);
}
function vuv(t, e, n) {
  const [i, r] = Yuw(null);
  return fuv(() => {
    if (e.length === 0) {
      r(null);
      return;
    }
    if (!n) return;
    let s = !1;
    const o = () => {
        !s && t.isInitializedForIdentity(e) && r(e);
      },
      a = t.onDidRefreshStatsigIdentity(o);
    return Promise.all([t.whenStartupRefreshComplete(), t.whenAuthChangeRefreshComplete()]).then(o), o(), () => {
      s = !0, a.dispose();
    };
  }, [t, e, n]), e.length > 0 && i === e;
}
function _uv({
  experimentName: t,
  paramName: e,
  exposureIdentity: n
}) {
  return n === void 0 ? `${t}:${e}` : `${t}:${e}:${n}`;
}
function buv(t, e, n, i, r) {
  const s = guv(t, e, n),
    o = Kuw(new Set()),
    a = _uv({
      experimentName: e,
      paramName: String(n),
      exposureIdentity: r
    });
  return fuv(() => {
    !i || o.current.has(a) || (o.current.add(a), t.getExperimentParam(e, n, {
      disableExposureLog: !1
    }));
  }, [t, e, n, a, i]), s;
}
function Xuw(t, e, n, i, r) {
  const s = buv(t, e, n, i, r);
  return i && s === !0;
}
var Ozl = L({
  "experimentReactHooks.js"() {
    "use strict";

    E(), Wut();
  }
});
import { c as Fzl } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as Quw, useRef as Zuw } from "./react-runtime/react/esm-index-production.js";
function dJt(t, e) {
  const n = Qe(Pr);
  return guv(n, t, e);
}
function DR(t, e) {
  const n = Fzl(4),
    i = Qe(Pr);
  let r;
  return n[0] !== t || n[1] !== i || n[2] !== e ? (r = i.getDynamicConfigParamProperty(t, e), n[0] = t, n[1] = i, n[2] = e, n[3] = r) : r = n[3], YO(r);
}
function Bzl(t, e) {
  const n = Fzl(4),
    i = Qe(Pr);
  let r;
  return n[0] !== i || n[1] !== t || n[2] !== e ? (r = i.getLayerParamProperty(t, e), n[0] = i, n[1] = t, n[2] = e, n[3] = r) : r = n[3], YO(r);
}
function ADe(t, e) {
  const n = Qe(AO);
  return vuv(n, t, e);
}
function LKe(t, e, n, i) {
  const r = Qe(Pr);
  return buv(r, t, e, n, i);
}
function dOn(t, e, n, i) {
  const r = LKe(t, e, n, i);
  return n && r === !0;
}
function Juw(t, e, n, i) {
  const r = Fzl(12),
    s = Qe(Pr),
    o = Bzl(t, e);
  let a;
  r[0] === Symbol.for("react.memo_cache_sentinel") ? (a = new Set(), r[0] = a) : a = r[0];
  const l = Zuw(a),
    c = String(e);
  let u;
  r[1] !== i || r[2] !== t || r[3] !== c ? (u = _uv({
    experimentName: t,
    paramName: c,
    exposureIdentity: i
  }), r[1] = i, r[2] = t, r[3] = c, r[4] = u) : u = r[4];
  const d = u;
  let h, p;
  return r[5] !== s || r[6] !== d || r[7] !== n || r[8] !== t || r[9] !== e ? (h = () => {
    !n || l.current.has(d) || (l.current.add(d), s.getLayerParam(t, e, {
      disableExposureLog: !1
    }));
  }, p = [s, t, e, d, n], r[5] = s, r[6] = d, r[7] = n, r[8] = t, r[9] = e, r[10] = h, r[11] = p) : (h = r[10], p = r[11]), Quw(h, p), o;
}
var hOn = L({
  "use-experiment.react.js"() {
    "use strict";

    E(), CF(), Ozl(), bs(), Wut(), Nc(), Ozl();
  }
});
import { useMemo as edw } from "./react-runtime/react/esm-index-production.js";
function q5i(t) {
  const e = Qe(BPi),
    n = YO(e.variant),
    i = Bzl("model_picker_experiments", "effort_first_compact_model_ids"),
    r = LNg(n),
    s = edw(() => FNg({
      active: r && !t.isRestrictedModelPicker,
      compactModelIds: i
    }), [i, r, t.isRestrictedModelPicker]);
  return {
    isEffortFirstActive: r,
    presentation: s
  };
}
var z5i = L({
  "use-effort-first-model-picker-presentation.react.js"() {
    "use strict";

    E(), Kle(), vgs(), hOn(), Wut(), Nc();
  }
});
function V5i() {
  return La ? D("glassRevealInWindows", "Reveal in File Explorer") : vr ? D("glassRevealInMac", "Reveal in Finder") : D("glassOpenContainer", "Open Containing Folder");
}
function Hxs(t) {
  const e = t.scheme;
  return e === Mt.file || e === Mt.vscodeUserData;
}
function hJt(t) {
  if (t) try {
    return st.parse(t, !0);
  } catch {
    return;
  }
}
function Uzl(t) {
  const e = hJt(t);
  return e !== void 0 && Hxs(e);
}
var pJt,
  jzl,
  yuv,
  mJt = L({
    "glass-reveal-file-in-os.js"() {
      "use strict";

      E(), Yi(), Ri(), Sn(), Lt(), pJt = "revealFileInOS", jzl = D("glass.binaryFileNotSupported", "Binary file is not supported"), yuv = D("glass.pdfTooLargeToPreview", "PDF is too large to preview in Cursor (25 MB limit)");
    }
  });
function Suv({
  sourceUri: t,
  commandService: e,
  onShowSource: n
}) {
  const i = [];
  return t === void 0 || (i.push({
    id: "show-source",
    label: "View Source",
    icon: "file",
    runOnModifiedClick: !0,
    onSelect: n
  }), Hxs(t) && i.push({
    id: "reveal-in-os",
    label: V5i(),
    icon: "folder-open",
    onSelect: () => {
      e.executeCommand(pJt, t);
    }
  })), i;
}
var kuv = L({
  "file-source-tray-actions.js"() {
    "use strict";

    E(), mJt();
  }
});
function tdw() {
  return vr || La ? D("glass.revealInMarketplace", "Reveal in Marketplace") : D("glass.openInMarketplace", "Open in Marketplace");
}
function $zl(t, e) {
  return {
    id: "open-in-marketplace",
    label: tdw(),
    icon: "extensions",
    dismissTrayOnSelect: !0,
    onSelect: () => {
      e(t);
    }
  };
}
var Hzl = L({
  "plugin-marketplace-tray-action.js"() {
    "use strict";

    E(), Ri(), Lt();
  }
});
function ndw(t, e) {
  if (t.pluginId !== void 0) return [$zl(t.pluginId, e)];
}
function idw(t, e, n) {
  if (t.type !== "file" && t.type !== "code") return;
  const i = M_e(djr(t)).action,
    r = ge0(i, e.workspaceContextService);
  if (r !== void 0) return Suv({
    sourceUri: r,
    commandService: n,
    onShowSource: () => KAf(i, e)
  });
}
var rdw = L({
  "mention-source-actions.js"() {
    "use strict";

    E(), Rt(), BEt(), kuv(), Hzl();
  }
});
function sdw(t) {
  if (t.type === "skill") {
    if (KRn(t.content)) return {
      kind: "plugin-capability"
    };
    if (t.sourceUri !== void 0 && t.sourceUri.length > 0) try {
      return {
        kind: "file",
        uri: st.parse(t.sourceUri, !0)
      };
    } catch {}
    return {
      kind: "unresolvable"
    };
  }
}
function odw(t) {
  return {
    id: t.id,
    name: t.name,
    content: t.content ?? "",
    type: t.type
  };
}
function adw(t) {
  const e = PAf(t.content)?.pluginId;
  if (e !== void 0) return e;
  if (t.slashSubject?.scope === "plugin") return Uqm(t.slashSubject.scopeId);
}
function ldw(t, e, n) {
  const i = odw(t);
  if (tRi(i) === void 0) return;
  const r = sdw(t),
    s = r !== void 0 ? adw(t) : void 0,
    o = s !== void 0 ? [$zl(s, n)] : [],
    a = r?.kind === "file" ? r.uri : void 0,
    l = r?.kind === "plugin-capability" ? void 0 : a ?? Se0(i, e),
    c = Suv({
      sourceUri: l,
      commandService: e.commandService,
      onShowSource: () => {
        if (a !== void 0) {
          e.commandService.executeCommand(Wbe, {
            uri: a.toJSON()
          });
          return;
        }
        _gl(i, e);
      }
    }),
    [u, ...d] = c;
  return u === void 0 ? o : [u, ...o, ...d];
}
var cdw = L({
  "skill-source-actions.js"() {
    "use strict";

    E(), zo(), Sn(), BEt(), Bm(), ZAi(), kuv(), Hzl();
  }
});
import { c as udw } from "./react-runtime/react/esm-compiler-runtime-production.js";
function ddw(t, e) {
  if (t === e) return !0;
  if (t.size !== e.size) return !1;
  for (const [n, i] of t) if (e.get(n) !== i) return !1;
  return !0;
}
function hdw(t) {
  if (t === void 0) return Wxs;
  const e = new Map();
  for (const n of t.getAllRulesCached()) {
    const i = t.getRuleUriByFilename(n.filename);
    i !== void 0 && e.set(n.filename, i);
  }
  return e.size === 0 ? Wxs : e;
}
function pdw(t, e) {
  if (t.sourceUri !== void 0 && t.sourceUri.length > 0) return t;
  const n = tRi({
      id: t.id,
      name: t.name,
      content: t.content ?? "",
      type: t.type
    }),
    i = n === void 0 ? void 0 : e[n.kind].get(n.filename);
  return i === void 0 ? t : {
    ...t,
    sourceUri: i.toString()
  };
}
function wuv(t, e) {
  return t.map(n => {
    if (n.trayRowActions !== void 0) return n;
    let i = !1,
      r;
    return Object.defineProperty({
      ...n
    }, "trayRowActions", {
      configurable: !0,
      enumerable: !0,
      get: () => (i || (i = !0, r = e(n)), r)
    });
  });
}
function mdw(t) {
  const e = udw(25),
    n = jh(iu),
    i = jh(eb),
    r = jh(el),
    s = jh(jC),
    {
      cursorRulesService: o,
      cursorCommandsService: a
    } = t,
    l = jo(t);
  let c;
  e[0] !== o ? (c = () => hdw(o), e[0] = o, e[1] = c) : c = e[1];
  let u;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (u = {
    isEqual: ddw
  }, e[2] = u) : u = e[2];
  const d = Lp(o?.onDidChangeRules, c, u);
  let h;
  e[3] !== a ? (h = () => a?.getCommandSourceUrisCached() ?? Wxs, e[3] = a, e[4] = h) : h = e[4];
  const p = Lp(a?.onDidChangeCommands, h);
  let f;
  e[5] !== n || e[6] !== s || e[7] !== i || e[8] !== l || e[9] !== p || e[10] !== d ? (f = I => {
    const {
      workspaceContextService: A,
      cursorRulesService: P,
      cursorCommandsService: M,
      userHomeUri: N,
      fileExists: O,
      onOpenPluginMarketplace: U
    } = l.current;
    if (!(!n || !i || !P || !M)) return ldw(pdw(I, {
      skill: d,
      command: p
    }), {
      commandService: n,
      cursorRulesService: P,
      cursorCommandsService: M,
      openerService: i,
      environmentService: s,
      workspaceContextService: A,
      userHomeUri: N,
      fileExists: O
    }, U);
  }, e[5] = n, e[6] = s, e[7] = i, e[8] = l, e[9] = p, e[10] = d, e[11] = f) : f = e[11];
  const g = f;
  let _;
  e[12] !== n || e[13] !== s || e[14] !== r || e[15] !== i || e[16] !== l ? (_ = I => {
    const {
        workspaceContextService: A,
        onOpenPluginMarketplace: P
      } = l.current,
      M = ndw(I, P);
    if (M !== void 0) return M;
    if (!(!n || !i || !A || !r)) return idw(I, {
      commandService: n,
      environmentService: s,
      openerService: i,
      workspaceContextService: A,
      notificationService: r
    }, n);
  }, e[12] = n, e[13] = s, e[14] = r, e[15] = i, e[16] = l, e[17] = _) : _ = e[17];
  const b = _;
  let y;
  e[18] !== g ? (y = I => wuv(I, g), e[18] = g, e[19] = y) : y = e[19];
  const S = y;
  let k;
  e[20] !== b ? (k = I => I !== void 0 ? wuv(I, b) : I, e[20] = b, e[21] = k) : k = e[21];
  const w = k;
  let T;
  return e[22] !== w || e[23] !== S ? (T = {
    decorateSlashCommands: S,
    decorateMentionItems: w
  }, e[22] = w, e[23] = S, e[24] = T) : T = e[24], T;
}
var Wxs,
  fdw = L({
    "use-composer-tray-row-actions.react.js"() {
      "use strict";

      E(), _I(), Rt(), BEt(), Dp(), xc(), Bb(), rdw(), cdw(), Yn(), w_(), Wxs = new Map();
    }
  });
import { useCallback as gdw } from "./react-runtime/react/esm-index-production.js";
function K5i() {
  const {
    workspace: t
  } = ox();
  return gdw(e => {
    const n = e !== void 0 ? {
      kind: "detail",
      pluginId: e
    } : qds("plugins");
    n !== void 0 && tr0(t, n);
  }, [t]);
}
var Y5i = L({
    "use-open-glass-plugin-details.react.js"() {
      "use strict";

      E(), zbe(), nBe();
    }
  }),
  Cuv,
  pOn,
  Wzl,
  Gzl,
  qzl = L({
    "slashTeamRanking.js"() {
      "use strict";

      E(), kt(), Cuv = "cursor.slashTeamRanking.v1", pOn = "slash-frecency", Wzl = 720 * 60 * 1e3, Gzl = gl("slashTeamRankingService");
    }
  }),
  Gxs,
  Tuv,
  Euv,
  zzl,
  qxs,
  Vzl = L({
    "slashUsage.js"() {
      "use strict";

      E(), kt(), Gxs = "cursor.slashUsage.v1", Tuv = "slash-usage", Euv = 1, zzl = 300, qxs = gl("slashUsageService");
    }
  });
import { c as vdw } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as _dw } from "./react-runtime/react/esm-index-production.js";
function bdw(t) {
  const e = vdw(15),
    n = cN(),
    i = Qe(qxs),
    r = Qe(Gzl);
  let s;
  e[0] !== i ? (s = () => i.getSnapshot(), e[0] = i, e[1] = s) : s = e[1];
  const o = Lp(i.onDidChange, s);
  let a;
  e[2] !== r ? (a = () => r.getSnapshot(), e[2] = r, e[3] = a) : a = e[3];
  const l = Lp(r.onDidChange, a);
  let c, u;
  e[4] !== t || e[5] !== r ? (c = () => {
    if (!t) return;
    const h = r.activate();
    return () => h.dispose();
  }, u = [t, r], e[4] = t, e[5] = r, e[6] = c, e[7] = u) : (c = e[6], u = e[7]), _dw(c, u);
  let d;
  e: {
    if (!t) {
      d = void 0;
      break e;
    }
    let h;
    if (e[8] !== l.scores || e[9] !== o) {
      h = new Map();
      for (const [g, _] of l.scores) h.set(g, {
        teamPrior: _
      });
      for (const [g, _] of o.state.entries) h.set(g, {
        ...h.get(g),
        local: _
      });
      e[8] = l.scores, e[9] = o, e[10] = h;
    } else h = e[10];
    const p = o.revision + l.revision;
    let f;
    e[11] !== h || e[12] !== n || e[13] !== p ? (f = {
      evidenceRevision: p,
      rankingTimestampMs: n,
      evidenceBySubjectKey: h
    }, e[11] = h, e[12] = n, e[13] = p, e[14] = f) : f = e[14], d = f;
  }
  return d;
}
var ydw = L({
  "use-slash-menu-ranking-context.react.js"() {
    "use strict";

    E(), MP(), qzl(), Vzl(), Yn(), w_();
  }
});
import { c as Sdw } from "./react-runtime/react/esm-compiler-runtime-production.js";
function Iuv(t) {
  const e = Sdw(8),
    {
      config: n,
      rankingEnabled: i,
      rowActions: r
    } = t,
    s = K5i();
  let o;
  e[0] !== n || e[1] !== s ? (o = {
    ...n,
    onOpenPluginDetails: s
  }, e[0] = n, e[1] = s, e[2] = o) : o = e[2];
  const a = o,
    l = bdw(i),
    {
      decorateMentionItems: c,
      decorateSlashCommands: u
    } = mdw(r);
  let d;
  return e[3] !== c || e[4] !== u || e[5] !== l || e[6] !== a ? (d = {
    anchoredTrays: a,
    decorateMentionItems: c,
    decorateSlashCommands: u,
    slashRankingContext: l
  }, e[3] = c, e[4] = u, e[5] = l, e[6] = a, e[7] = d) : d = e[7], d;
}
var xuv = L({
  "use-glass-composer-trays.react.js"() {
    "use strict";

    E(), fdw(), Y5i(), ydw();
  }
});
import { useDeferredValue as kdw } from "./react-runtime/react/esm-index-production.js";
function Auv(t) {
  const e = kdw(Gm(t?.mentionFilesLoading)),
    n = Gm(t?.mentionRefresh);
  return {
    pendingStatusText: e === !0 ? "Loading files\u2026" : void 0,
    refresh: n
  };
}
var Ruv = L({
  "use-mention-source-status.react.js"() {
    "use strict";

    E(), aut();
  }
});
import { createElement as Puv, useCallback as Kzl, useEffect as wdw, useMemo as Cdw } from "./react-runtime/react/esm-index-production.js";
function Tdw(t, e) {
  const n = Cdw(() => t === void 0 ? new yus(e) : void 0, [t, e]);
  wdw(() => () => n?.dispose(), [n]);
  const i = Kzl((c, u, d) => t !== void 0 ? t.getMentionItems(c, u, d) : n?.getMentionItems({
      query: c,
      cancellationToken: u,
      strategy: d?.strategy,
      scope: d?.scope,
      onAuthoritativePartial: d?.onAuthoritativePartial
    }) ?? Promise.resolve([]), [t, n]),
    r = Kzl(c => cxf(c, async u => t !== void 0 ? t.resolvePastChatTranscript?.(u) : (await n?.resolvePastChatTranscript(u))?.toJSON()), [t, n]),
    s = jh(oa),
    o = Kzl(c => {
      const u = c.payload;
      if (u?.case !== "pastChatSelection") return;
      const d = s?.agents.value.find(h => h.id === u.agentId);
      return d !== void 0 && jf(d) ? Puv(Edw, {
        header: d
      }) : void 0;
    }, [s]),
    {
      pendingStatusText: a,
      refresh: l
    } = Auv(t);
  return {
    getMentionItems: i,
    resolvePastChatSelection: r,
    renderPastChatIcon: o,
    pendingStatusText: a,
    refresh: l
  };
}
function Edw({
  header: t
}) {
  const e = Gm(t.projectAppearance),
    n = Gm(t.projectIcon);
  return Puv(Lne, {
    size: "sm",
    value: LCe({
      appearance: e,
      generatedIcon: n
    })
  });
}
var Idw = L({
  "use-edit-input-mention-source.react.js"() {
    "use strict";

    E(), lp(), Rt(), ul(), aut(), vfl(), ufl(), ZB(), Nc(), Ruv();
  }
});
import { useCallback as zxs, useEffect as xdw, useRef as fJt, useState as Adw } from "./react-runtime/react/esm-index-production.js";
function Rdw(t, e) {
  const n = new Map(e.map(o => [o.id, o])),
    i = new Set(t.map(o => o.id)),
    r = t.map(o => Yzl(o, n.get(o.id))),
    s = e.filter(o => !i.has(o.id));
  return Xzl(t, [...r, ...s]);
}
function Yzl(t, e) {
  return e === void 0 || Muv(t, e) ? t : e;
}
function Muv(t, e) {
  if (t === e) return !0;
  if (typeof t != "object" || typeof e != "object" || t === null || e === null || Array.isArray(t) !== Array.isArray(e)) return !1;
  const n = Object.entries(t),
    i = new Map(Object.entries(e));
  return n.length === i.size && n.every(([r, s]) => i.has(r) && Muv(s, i.get(r)));
}
function Xzl(t, e) {
  return e.length === t.length && e.every((n, i) => n === t[i]) ? t : e;
}
function Pdw(t, e) {
  return e.length === 0 ? t : t?.filter(n => cus(e, n));
}
function Mdw(t, e, n) {
  const i = e.filter(l => n.includes(l.type)),
    r = new Map(i.map(l => [l.id, l])),
    s = t.filter(l => !n.includes(l.type) || r.has(l.id)).map(l => Yzl(l, r.get(l.id))),
    o = new Set(s.map(l => l.id)),
    a = i.filter(l => !o.has(l.id));
  return Xzl(t, [...s, ...a]);
}
function Ddw({
  shown: t,
  ranked: e
}) {
  const n = new Map(t.map(i => [i.id, i]));
  return Xzl(t, e.map(i => {
    const r = n.get(i.id);
    return r === void 0 ? i : Yzl(r, i);
  }));
}
function Qzl(t, e, n) {
  return e === t.mentionItems && n === t.isMentionItemsLoading ? t : {
    ...t,
    mentionItems: e,
    isMentionItemsLoading: n
  };
}
function Ndw(t, e) {
  switch (e.type) {
    case "unavailable":
      return {
        mentionItems: void 0,
        isMentionItemsLoading: !1,
        query: "",
        scope: void 0
      };
    case "reset":
      return t.mentionItems?.length === 0 && !t.isMentionItemsLoading && t.query === "" && t.scope === void 0 ? t : {
        mentionItems: [],
        isMentionItemsLoading: !1,
        query: "",
        scope: void 0
      };
    case "start":
      {
        const n = t.scope === e.scope && t.query.length > 0 && e.query.length > 0 && e.query !== t.query && (e.query.startsWith(t.query) || t.query.startsWith(e.query)),
          i = e.keepRows && t.scope === e.scope;
        return {
          ...t,
          mentionItems: i ? t.mentionItems : n ? Pdw(t.mentionItems, e.query) : [],
          isMentionItemsLoading: !0,
          query: e.query,
          scope: e.scope
        };
      }
    case "initial":
      return Qzl(t, Rdw(t.mentionItems ?? [], e.items), !0);
    case "partial":
      {
        const n = Mdw(t.mentionItems ?? [], e.items, e.owns);
        return n.length === 0 ? t : Qzl(t, n, t.isMentionItemsLoading);
      }
    case "final":
      return Qzl(t, Ddw({
        shown: t.mentionItems ?? [],
        ranked: e.items
      }), !1);
    case "failure":
    case "cancel":
      return t.isMentionItemsLoading ? {
        ...t,
        isMentionItemsLoading: !1
      } : t;
    default:
      {
        const n = e;
        return t;
      }
  }
}
function Duv(t) {
  const [e, n] = Adw(() => ({
      mentionItems: t ? [] : void 0,
      isMentionItemsLoading: !1,
      query: "",
      scope: void 0
    })),
    i = fJt(e),
    r = zxs(f => {
      const g = Ndw(i.current, f);
      g !== i.current && (i.current = g, n(g));
    }, []),
    s = fJt(""),
    o = fJt(void 0),
    a = fJt(!1),
    l = fJt(void 0),
    c = fJt(0),
    u = fJt(void 0),
    d = zxs(() => {
      const f = u.current;
      f && (u.current = void 0, f.cancellationTokenSource.dispose(!0), r({
        type: "cancel"
      }));
    }, [r]),
    h = zxs((f, g) => {
      const _ = g?.scope;
      if (s.current = f, o.current = _, a.current = !0, l.current = void 0, !t) {
        r({
          type: "unavailable"
        });
        return;
      }
      const b = HRn(f);
      if (g?.isForced !== !0 && u.current !== void 0 && HRn(u.current.query) === b && u.current.scope === _) return;
      d();
      const y = ++c.current;
      r({
        type: "start",
        query: b,
        scope: _,
        keepRows: g?.refresh?.keepRows === !0
      });
      const S = new Al();
      u.current = {
        query: f,
        scope: _,
        cancellationTokenSource: S
      };
      let k = !1;
      const w = new Set(),
        T = {
          strategy: "fast",
          ...(_ === void 0 ? {} : {
            scope: _
          })
        },
        I = () => c.current !== y || S.token.isCancellationRequested;
      t(f, S.token, T).then(A => {
        I() || k || r({
          type: "initial",
          items: A.filter(P => !w.has(P.type))
        });
      }).catch(() => {}), t(f, S.token, {
        strategy: "full",
        ...(_ === void 0 ? {} : {
          scope: _
        }),
        onAuthoritativePartial: (A, P) => {
          if (!(I() || k)) {
            for (const M of P) w.add(M);
            r({
              type: "partial",
              items: [...A],
              owns: P
            });
          }
        }
      }).then(A => {
        I() || (k = !0, l.current = {
          normalizedQuery: b,
          scope: _
        }, r({
          type: "final",
          items: A
        }));
      }).catch(() => {
        I() || (k = !0, r({
          type: "failure"
        }));
      }).finally(() => {
        const A = c.current === y;
        u.current?.cancellationTokenSource === S && (u.current = void 0), A && !k && r({
          type: "cancel"
        }), S.dispose();
      });
    }, [d, r, t]);
  xdw(() => {
    if (d(), l.current = void 0, !t) {
      c.current++, r({
        type: "unavailable"
      });
      return;
    }
    if (r({
      type: "reset"
    }), a.current) {
      const f = o.current;
      h(s.current, f === void 0 ? void 0 : {
        scope: f
      });
    }
    return () => {
      d();
    };
  }, [d, r, t, h]);
  const p = zxs((f, g) => {
    const _ = g?.scope,
      b = HRn(f),
      y = l.current;
    if (g?.isForced !== !0 && y?.normalizedQuery === b && y.scope === _) {
      s.current = f, o.current = _;
      return;
    }
    h(f, g);
  }, [h]);
  return {
    mentionItems: e.mentionItems,
    isMentionItemsLoading: e.isMentionItemsLoading,
    handleMentionQueryChange: p
  };
}
var Nuv = L({
  "use-mentions.react.js"() {
    "use strict";

    E(), fo(), xEt();
  }
});
function Ldw(t, e, n, i = Ut) {
  return X5i.register(t, e, n, i);
}
function Odw(t = Ut) {
  return X5i.getFocusedTargetInWindow(t);
}
function Luv(t, e = Ut) {
  return X5i.getDefaultPromptTarget(t, e);
}
function Fdw(t = Ut) {
  return X5i.cycleFocusedTargetInWindow(t);
}
var Ouv,
  Fuv,
  Buv,
  X5i,
  Vxs = L({
    "focused-model-picker-target.js"() {
      "use strict";

      E(), Ns(), Ouv = ["plan", "edit", "main"], Fuv = ["main", "edit"], Buv = class {
        constructor() {
          this._registrations = [];
        }
        register(t, e, n, i = Ut) {
          const r = {
            composerId: t,
            windowId: Dse(i),
            kind: e,
            target: n
          };
          return this._registrations.push(r), () => {
            const s = this._registrations.indexOf(r);
            s !== -1 && this._registrations.splice(s, 1);
          };
        }
        getFocusedTargetInWindow(t) {
          const e = Dse(t);
          for (const n of Ouv) for (let i = this._registrations.length - 1; i >= 0; i--) {
            const r = this._registrations[i];
            if (r.windowId === e && r.kind === n && r.target.isFocused()) return r.target;
          }
        }
        getDefaultPromptTarget(t, e = Ut) {
          const n = Dse(e);
          for (const i of Fuv) for (let r = this._registrations.length - 1; r >= 0; r--) {
            const s = this._registrations[r];
            if (s.composerId === t && s.windowId === n && s.kind === i) return s.target;
          }
        }
        cycleFocusedTargetInWindow(t) {
          const e = this.getFocusedTargetInWindow(t);
          return e ? (e.cycleHotkeyParameter(), !0) : !1;
        }
      }, X5i = new Buv();
    }
  });
import { useEffect as Bdw } from "./react-runtime/react/esm-index-production.js";
function Zzl({
  composerId: t,
  kind: e,
  enabled: n = !0,
  isFocused: i,
  isOpen: r = !1,
  onCycleHotkeyParameter: s,
  onOpen: o
}) {
  const a = jo(i),
    l = jo(r),
    c = jo(s),
    u = jo(o);
  Bdw(() => {
    if (!(!t || !n)) return Ldw(t, e, {
      open: () => u.current(),
      cycleHotkeyParameter: () => c.current(),
      isFocused: () => a.current() || l.current
    });
  }, [t, n, a, l, e, c, u]);
}
var Jzl = L({
  "use-model-picker-target.react.js"() {
    "use strict";

    E(), Rt(), Vxs();
  }
});
import { useEffect as Udw } from "./react-runtime/react/esm-index-production.js";
function Uuv(t, e) {
  Udw(() => {
    if (!t) {
      e.setCursorInList(!1);
      return;
    }
    const n = K6p(t, i => {
      e.setCursorInList(i);
    });
    return () => {
      n(), e.setCursorInList(!1);
    };
  }, [t, e]);
}
var juv = L({
  "use-prompt-cursor-in-list.react.js"() {
    "use strict";

    E(), Rt();
  }
});
function mOn(t, e, n) {
  try {
    const i = usg(e);
    t.trackEvent("glass.prompt.attachment_attempted", {
      method: n.method,
      outcome: n.outcome ?? "attached",
      typeBucket: i.typeBucket,
      sizeBucket: i.sizeBucket,
      ...(n.rejectReason ? {
        rejectReason: n.rejectReason
      } : {})
    });
  } catch (i) {
    Sr(i);
  }
}
function jdw(t, e) {
  const n = {
    totalCount: t.length + e,
    imageCount: 0,
    documentCount: 0,
    videoCount: e,
    otherCount: 0
  };
  for (const i of t) {
    const r = usg(i).typeBucket;
    n[$uv[r]] += 1;
  }
  return n;
}
function $dw(t, e) {
  try {
    const n = jdw(e.files, e.extraVideoCount ?? 0);
    if (n.totalCount === 0 && e.mentionCount === 0) return;
    t.trackEvent("glass.prompt.attachments_submitted", {
      entrypoint: e.entrypoint,
      isCloud: e.isCloud,
      ...n,
      mentionCount: e.mentionCount
    });
  } catch (n) {
    Sr(n);
  }
}
var $uv,
  eVl = L({
    "attachment-telemetry.js"() {
      "use strict";

      E(), bi(), Axt(), $uv = {
        image: "imageCount",
        document: "documentCount",
        video: "videoCount",
        other: "otherCount"
      };
    }
  });
import { useMemo as Hdw } from "./react-runtime/react/esm-index-production.js";
function Q5i(t) {
  const e = ji(t, cs),
    n = ji(t, Vr),
    {
      workspace: i
    } = ox(),
    r = ji(i, Ec),
    s = Qe(Pr),
    o = ji(t, $r),
    a = ji(t, kr),
    l = ji(t, yd);
  return Hdw(() => ({
    environmentService: e,
    fileService: n,
    hostService: r,
    experimentService: s,
    notificationService: o,
    workspaceContextService: a,
    pathService: l
  }), [e, n, r, s, o, a, l]);
}
var tVl = L({
  "use-image-persistence-services.react.js"() {
    "use strict";

    E(), bd(), sh(), bs(), ao(), fs(), Gs(), wr(), Nc(), nBe();
  }
});
import { useCallback as gN, useEffect as Huv, useRef as SRt, useState as Wuv } from "./react-runtime/react/esm-index-production.js";
function Z5i(t) {
  t.startsWith("blob:") && URL.revokeObjectURL(t);
}
function Kxs(t, e, n = Date.now(), i = {}) {
  return t.map((r, s) => ({
    id: `${e}-${n}-${s}`,
    url: i.previewUrlForFile?.(r) ?? URL.createObjectURL(r),
    alt: r.name,
    file: r
  }));
}
function nVl(t) {
  for (const e of t) Z5i(e.url);
}
function iVl(t) {
  return t.length === 0 ? t : [];
}
function Wdw(t) {
  return {
    id: t.uuid,
    name: t.filename,
    url: SPn(t.path, t.loadedAt)
  };
}
function Guv(t, e, n) {
  const i = st.file(e.path);
  return {
    ...t,
    url: SPn(e.path, e.loadedAt),
    alt: Ta(i) || t.alt,
    file: n
  };
}
function Gdw(t, e) {
  return t.filter(n => n.id !== e);
}
function qdw(t, e, n) {
  const i = t ?? [],
    r = i.findIndex(o => o.uuid === e);
  if (r === -1) return [...i, n];
  const s = i.slice();
  return s[r] = n, s;
}
function quv(t) {
  return t.some(e => lfs(e.file));
}
async function zuv(t, e) {
  const n = await Vkl(t),
    [i] = await aPi([n], e);
  return i;
}
async function Vuv(t, e = {}) {
  const n = e.normalizeImageFile ?? Vkl,
    i = [];
  for (const r of t) {
    if (!cfs(r)) {
      e.includeConversionPreviewImages === !0 && Rlt(r) && lfs(r) && i.push({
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
      e.onNormalizationError?.(r, s);
    }
  }
  return i;
}
function rVl(t) {
  return {
    ...Wdw(t),
    attachment: t
  };
}
function zdw(t, e, n = koe) {
  if (sRl(t, e) !== "too_large") return;
  const i = n(t);
  return i ? st.file(i) : void 0;
}
function Kuv(t) {
  const e = [],
    n = [],
    i = [];
  for (const r of t) {
    const s = nRl(r);
    s === "image" ? e.push(r) : s === "document" ? n.push(r) : s === "video" && i.push(r);
  }
  return {
    imageFiles: e,
    documentFiles: n,
    videoFiles: i
  };
}
function Vdw(t) {
  const e = t.data.context;
  return {
    selectedImages: (e?.selectedImages ?? []).map(n => n.uuid),
    selectedDocuments: (e?.selectedDocuments ?? []).map(n => n.uuid),
    selectedVideos: (e?.selectedVideos ?? []).map(n => n.uuid)
  };
}
function Kdw(t, e) {
  e("selectedImages", t.selectedImages), e("selectedDocuments", t.selectedDocuments), e("selectedVideos", t.selectedVideos);
}