function CK0(t, e, n = Ut) {
  return bKe.getTargetForWindow(t, e, n);
}
function kLn(t, e) {
  const n = e?.voiceOwnerId;
  if (n) return {
    kind: t,
    supportsSubmitKeywords: t !== "edit",
    voiceOwnerId: n
  };
}
function pKg(t) {
  return kLn("edit", t?.edit?.isFocused() ? t.edit : void 0) ?? kLn("main", t?.main?.isFocused() ? t.main : void 0) ?? kLn("main", t?.main) ?? kLn("edit", t?.edit);
}
function TK0(t, e = Ut) {
  const n = Symbol("tiled-empty-state");
  return wLn.set(n, {
    order: gKg++,
    target: t,
    windowId: Dse(e)
  }), () => {
    wLn.get(n)?.target === t && wLn.delete(n);
  };
}
function mKg() {
  for (const t of wLn.values()) if (t.target.isFocused()) return t.target;
}
function EK0(t) {
  const e = Dse(t);
  for (const n of wLn.values()) if (n.windowId === e && n.target.isFocused()) return n.target;
}
function IK0(t, e = Ut) {
  const n = {
    target: t,
    windowId: Dse(e)
  };
  return fEs.add(n), () => {
    fEs.delete(n);
  };
}
function xK0(t) {
  const e = Dse(t);
  for (const n of fEs) if (n.windowId === e && n.target.isFocused()) return n.target;
}
function AK0(t, e = Ut) {
  const n = kLn("field", xK0(e)) ?? kLn("tiled-empty", EK0(e));
  if (n) return n;
  if (t) {
    const i = bKe.resolveVoicePromptTarget(t, e);
    if (i) return i;
  }
}
var fKg,
  bKe,
  wLn,
  gKg,
  fEs,
  nce = L({
    "focusedPromptTarget.js"() {
      "use strict";

      E(), Ns(), nRt(), fKg = class {
        constructor() {
          this._entriesByKey = new Map(), this._nextOrder = 0;
        }
        register(t, e, n, i = Ut) {
          const r = Dse(i),
            s = pEs(t, r),
            o = this._entriesByKey.get(s),
            a = o?.order ?? this._nextOrder++,
            l = {
              target: n
            },
            c = {
              ...(o?.targets ?? {}),
              [e]: n
            },
            u = {
              ...(o?.registrations ?? {}),
              [e]: [...(o?.registrations[e] ?? []), l]
            };
          return this._entriesByKey.set(s, {
            order: a,
            windowId: r,
            targets: c,
            registrations: u
          }), () => {
            const d = this._entriesByKey.get(s);
            if (!d) return;
            const h = d.registrations[e];
            if (!h?.includes(l)) return;
            const p = h.filter(w => w !== l),
              {
                [e]: f,
                ...g
              } = d.registrations,
              {
                [e]: _,
                ...b
              } = d.targets,
              y = yK0(p),
              S = p.length === 0 ? g : {
                ...g,
                [e]: p
              },
              k = y === void 0 ? b : {
                ...b,
                [e]: y
              };
            if (Object.keys(S).length === 0) {
              this._entriesByKey.delete(s);
              return;
            }
            this._entriesByKey.set(s, {
              order: d.order,
              windowId: d.windowId,
              targets: k,
              registrations: S
            });
          };
        }
        getFocusedPromptTarget(t) {
          const e = this._resolveTargets(t);
          if (e) {
            if (e.edit?.isFocused()) return e.edit;
            if (e.main?.isFocused()) return e.main;
          }
        }
        getDefaultPromptTarget(t) {
          const e = this._resolveTargets(t);
          if (e) return e.main ?? e.edit;
        }
        shouldCancelLeftoverEditOnFollowUpFocus(t, e, n = Ut) {
          const i = this.getTargetForWindow(t, "main", n),
            r = this.getTargetForWindow(t, "edit", n),
            s = r?.agentId ?? i?.agentId,
            o = uKg(e);
          if (o !== void 0 && s !== void 0 && o !== s || i?.isFocused() !== !0) return !1;
          const a = Dse(n);
          for (const l of this._entriesByKey.values()) {
            if (l.windowId !== a) continue;
            const c = l.targets.edit,
              u = l.targets.main;
            if (c?.isFocused() && c !== r || u?.isFocused() && u !== i) return !1;
          }
          return !0;
        }
        getFocusedPromptTargetAcrossComposers() {
          return this._getFocusedPromptTargetFromEntries(this._entriesByKey.values());
        }
        getFocusedPromptTargetInWindow(t) {
          const e = Dse(t);
          return this._getFocusedPromptTargetFromEntries([...this._entriesByKey.values()].filter(n => n.windowId === e));
        }
        _getFocusedPromptTargetFromEntries(t) {
          for (const e of t) {
            if (e.targets.edit?.isFocused()) return e.targets.edit;
            if (e.targets.main?.isFocused()) return e.targets.main;
            if (e.targets.questionnaire?.isFocused()) return e.targets.main ?? e.targets.edit;
          }
        }
        getPromptTargetForWindow(t, e = Ut) {
          const n = pEs(t, Dse(e)),
            i = this._entriesByKey.get(n)?.targets;
          return i?.main ?? i?.edit;
        }
        getTargetForWindow(t, e, n = Ut) {
          const i = pEs(t, Dse(n));
          return this._entriesByKey.get(i)?.targets[e];
        }
        resolveVoicePromptTarget(t, e = Ut) {
          const n = pEs(t, Dse(e)),
            i = this._entriesByKey.get(n)?.targets;
          return pKg(i) ?? pKg(this._resolveTargets(t));
        }
        _resolveTargets(t) {
          const e = `${t}::`;
          let n;
          for (const [i, r] of this._entriesByKey) if (i.startsWith(e) && !(!r.targets.main && !r.targets.edit)) {
            if (r.targets.edit?.isFocused() || r.targets.main?.isFocused()) return r.targets;
            (!n || r.order < n.order) && (n = r);
          }
          return n?.targets;
        }
      }, bKe = new fKg(), wLn = new Map(), gKg = 0, fEs = new Set();
    }
  });
function NZt(t) {
  if (t === void 0) return;
  const e = t.replace(/[\r\n\u0085\u2028\u2029]+/g, " ").trim();
  return e.length > 0 ? e : void 0;
}
var vKg = L({
  "prCommentChatHeaderValue.js"() {
    "use strict";

    E();
  }
});
function _Kg(t, e) {
  const n = lI(t);
  return eTn({
    url: t,
    label: n === void 0 ? "PR" : `#${n.prNumber}`,
    icon: g80(e)
  });
}
function bKg({
  url: t,
  label: e
}) {
  let n;
  try {
    n = new URL(t);
  } catch {
    return;
  }
  if (n.protocol !== "http:" && n.protocol !== "https:") return;
  const i = vCe(t);
  if (i !== void 0) return _Kg(i, void 0);
  const r = hCs(t);
  if (r !== void 0) return eTn({
    url: t,
    label: r.identifier,
    icon: {
      name: "logo-linear"
    }
  });
  const s = RK0(n);
  if (s?.kind === "issue") return eTn({
    url: t,
    label: `#${s.number}`,
    icon: {
      name: "issue",
      color: "secondary"
    }
  });
  if (s?.kind === "commit") return eTn({
    url: t,
    label: s.sha.slice(0, wKg),
    icon: {
      name: "git-commit",
      color: "secondary"
    }
  });
  const o = e?.trim();
  return eTn({
    url: t,
    label: o && o !== t.trim() ? o : cmd(`${n.host}${n.pathname.replace(/\/+$/, "")}`, CKg),
    icon: {
      name: yKg(n.hostname) ? "logo-github" : "link"
    }
  });
}
function yKg(t) {
  return t === "github.com" || t === "www.github.com";
}
function RK0(t) {
  const e = yKg(t.hostname);
  let n = t.pathname.split("/").filter(Boolean);
  if (!e) {
    if (!ZXa(t.hostname) || n[0] !== "codebase") return;
    n = n.slice(1);
  }
  const [,, i, r] = n;
  if (!(n.length !== 4 || r === void 0)) {
    if (i === "issues" && e && SKg.test(r)) return {
      kind: "issue",
      number: r
    };
    if (i === "commit" && kKg.test(r)) return {
      kind: "commit",
      sha: r.toLowerCase()
    };
  }
}
var SKg,
  kKg,
  wKg,
  CKg,
  TKg = L({
    "glassLinkMention.js"() {
      "use strict";

      E(), Rt(), zo(), Da(), vCs(), pCs(), SKg = /^[1-9][0-9]*$/, kKg = /^[0-9a-f]{7,40}$/i, wKg = 7, CKg = 32;
    }
  }),
  gEs,
  EKg = L({
    "agentWindowEditor.js"() {
      "use strict";

      E(), kt(), gEs = Qn("glassEditorService");
    }
  }),
  vEs,
  IKg = L({
    "agentWindowDiffSelectionAddToChat.js"() {
      "use strict";

      E(), kt(), vEs = Qn("glassDiffSelectionAddToChatService");
    }
  });
function _Es(t) {
  return t_e(t.icon) ? t.icon : AKg;
}
function xKg(t) {
  const e = x_i.find(n => n === t.color);
  return e === "default" ? void 0 : e;
}
function PK0(t) {
  return {
    name: _Es(t),
    color: xKg(t) ?? "tertiary"
  };
}
var AKg,
  bEs = L({
    "project-task-status-presentation.js"() {
      "use strict";

      E(), Rt(), AKg = "circle";
    }
  });
async function yEs(t, e = {}) {
  const n = e.onlyExplicit ?? !1,
    i = e.maxLines,
    r = e.instanceId !== void 0 ? t.getInstanceFromId(e.instanceId) : t.activeInstance;
  if (!r) return;
  const s = r.xterm;
  if (!s) return;
  let o, a;
  if (r.hasSelection()) o = r.selection, a = s.selectionRange;else {
    if (n) return;
    const h = r.getContribution(GYt)?.selectedCommand();
    if (!h) return;
    let p = h.executedMarker?.line;
    const f = h.endMarker?.line;
    if (p === void 0 || f === void 0 || p > f) return;
    i && (p = Math.max(f - i, p));
    const g = s.getBufferLines(p - 1, f);
    if (g.length === 0) return;
    o = g.join(`
`), a = new _u(p, 1, f, g[g.length - 1].length);
  }
  if (!o || !a) return;
  const c = `\`\`\`bash
${dyn(o) ?? ""}
\`\`\``,
    u = r.resource,
    d = u ? {
      scheme: u.scheme,
      authority: u.authority,
      path: u.path,
      query: u.query,
      fragment: u.fragment
    } : RKg;
  return {
    text: c,
    rawText: o,
    range: a,
    uri: d
  };
}
var RKg,
  wUl = L({
    "terminalCodeSelection.js"() {
      "use strict";

      E(), wy(), Flt(), BT(), RKg = {
        authority: "",
        fragment: "",
        path: "",
        query: "",
        scheme: "terminal"
      };
    }
  });
function bDe(t) {
  return t.uniqueId || `${t.tagName}-${t.path}`;
}
function S6i(t) {
  return t.hueIndex ?? 0;
}
function MK0(t, e) {
  const n = new Map(e.map(i => [bDe(i), i]));
  return t.flatMap(i => {
    const r = n.get(bDe(i));
    if (r === void 0) return [];
    const s = r.rect,
      o = i.rect;
    return s.top === o.top && s.left === o.left && s.width === o.width && s.height === o.height ? [i] : [{
      ...i,
      rect: {
        ...s
      }
    }];
  });
}
function PKg(t) {
  return `${w6i}${bDe(t)}`;
}
function LZt(t) {
  return typeof t == "number" && Number.isFinite(t);
}
function k6i(t) {
  if (t === null || typeof t != "object") return null;
  const {
    top: e,
    left: n,
    width: i,
    height: r
  } = t;
  return !LZt(e) || !LZt(n) || !LZt(i) || !LZt(r) || i < 0 || r < 0 ? null : {
    top: e,
    left: n,
    width: i,
    height: r
  };
}
function yKe(t) {
  if (t === null || typeof t != "object") return !1;
  const e = t,
    n = (a, l) => typeof a == "string" && a.length <= l,
    i = e.styles;
  if (i === null || typeof i != "object") return !1;
  const r = i,
    s = e.attributes;
  if (!Array.isArray(s) || s.length > IUl || !s.every(a => {
    if (a === null || typeof a != "object") return !1;
    const l = a;
    return n(l.name, TUl) && n(l.value, EUl);
  })) return !1;
  const o = e.componentStack;
  return o !== void 0 && (!Array.isArray(o) || o.length > 64 || !o.every(a => n(a, T6i))) ? !1 : n(e.tagName, CUl) && n(e.id, xUl) && n(e.uniqueId, C6i) && n(e.className, AUl) && n(e.innerText, 1e5) && n(e.path, RUl) && k6i(e.rect) !== null && n(r.color, wBe) && n(r.backgroundColor, wBe) && n(r.fontSize, wBe) && n(r.fontFamily, PUl) && n(r.display, wBe) && n(r.position, wBe) && (e.component === void 0 || n(e.component, T6i)) && (e.framework === void 0 || e.framework === "react" || e.framework === "vue" || e.framework === "svelte") && (e.componentPropsJson === void 0 || n(e.componentPropsJson, 1e5)) && (e.hueIndex === void 0 || LZt(e.hueIndex));
}
function DK0(t) {
  if (!Array.isArray(t) || t.length > yut) return null;
  for (let e = 0; e < t.length; e += 1) if (!(e in t) || !yKe(t[e])) return null;
  return t;
}
function MKg(t) {
  if (t === null || typeof t != "object") return null;
  const e = t,
    n = DK0(e.multiSelectPayloads);
  return typeof e.requestId != "number" || !Number.isFinite(e.requestId) || n === null ? null : {
    requestId: e.requestId,
    elements: n
  };
}
function NK0(t) {
  if (t === null || typeof t != "object") return null;
  const {
    id: e,
    rects: n,
    lastKnownRect: i
  } = t;
  if (typeof e != "string" || e.length === 0 || e.length > C6i || !Array.isArray(n) || n.length > yut) return null;
  const r = [];
  for (let o = 0; o < n.length; o += 1) {
    const a = n[o];
    if (a === null && o in n) {
      r.push(null);
      continue;
    }
    const l = k6i(a);
    if (l === null) return null;
    r.push(l);
  }
  const s = i == null ? null : k6i(i);
  return s === null && i !== void 0 && i !== null ? null : {
    id: e,
    rects: r,
    lastKnownRect: s
  };
}
function LK0(t) {
  if (t === null || typeof t != "object") return null;
  const {
    anchors: e
  } = t;
  if (!Array.isArray(e) || e.length > MUl) return null;
  const n = [];
  for (let i = 0; i < e.length; i += 1) {
    const r = i in e ? NK0(e[i]) : null;
    if (r === null) return null;
    n.push(r);
  }
  return n;
}
function OK0(t) {
  return t.component && t.component.trim().length > 0 ? t.component.trim() : t.tagName.toLowerCase();
}
function FK0(t, e) {
  const n = e?.maxTextLen ?? 30,
    i = e?.maxTotalLen ?? 0;
  let r = (e?.buildBaseLabel ?? OK0)(t);
  const s = (t.innerText || "").replace(/\s+/g, " ").trim();
  return s.length > 0 && s.length <= n ? r += ` "${s}"` : s.length > n && (r += ` "${s.substring(0, n - 3)}..."`), i > 0 && r.length > i && (r = `${r.substring(0, i - 3)}...`), r;
}
var w6i,
  yut,
  CUl,
  TUl,
  EUl,
  IUl,
  xUl,
  C6i,
  AUl,
  RUl,
  wBe,
  PUl,
  T6i,
  MUl,
  DKg = L({
    "picked-element.ts"() {
      "use strict";

      E(), w6i = "design-overlay-", yut = 100, CUl = 128, TUl = 512, EUl = 1e4, IUl = 100, xUl = 1e4, C6i = 1e3, AUl = 2e4, RUl = 2e4, wBe = 1e3, PUl = 2e3, T6i = 1e3, MUl = 100;
    }
  });
function CLn(t) {
  if (t.length === 0) return null;
  let e = -1 / 0,
    n = -1 / 0,
    i = 1 / 0;
  for (const r of t) e = Math.max(e, r.rect.left + r.rect.width), n = Math.max(n, r.rect.top + r.rect.height), i = Math.min(i, r.rect.top);
  return {
    point: {
      x: e,
      y: n
    },
    horizontalAlignment: "end",
    topEdge: i
  };
}
function DUl({
  position: t,
  viewport: e,
  inputSize: n
}) {
  return {
    x: Math.max(iRt, Math.min(t.x, e.width - n.width - iRt)),
    y: Math.max(iRt, Math.min(t.y, e.height - n.height - iRt))
  };
}
function BK0({
  anchor: t,
  viewport: e,
  inputSize: n,
  nudge: i = {
    x: 0,
    y: 0
  }
}) {
  let r;
  switch (t.horizontalAlignment) {
    case "end":
      r = Math.min(t.point.x, e.width - iRt) - n.width;
      break;
    case "center":
      r = t.point.x - n.width / 2;
      break;
    case "start":
      r = t.point.x + NKg;
      break;
  }
  r += i.x;
  let s = t.point.y + NUl + i.y;
  const o = e.height - n.height - iRt;
  if (s > o && t.topEdge !== void 0 && o < t.point.y) {
    const a = t.topEdge - NUl - n.height + i.y;
    a >= iRt && (s = a);
  }
  return DUl({
    position: {
      x: r,
      y: s
    },
    viewport: e,
    inputSize: n
  });
}
var NKg,
  NUl,
  iRt,
  UK0 = L({
    "comment-input-position.ts"() {
      "use strict";

      E(), NKg = 12, NUl = 16, iRt = 8;
    }
  });
function jK0(t, e, n) {
  const i = [...new Set(e)],
    r = [];
  for (const s of i) {
    const o = t.get(s);
    o !== void 0 && o !== n && r.push({
      uid: s,
      fromGroupId: o
    });
  }
  return {
    assign: i,
    evict: r
  };
}
function $K0(t) {
  let e;
  for (const n of t) (e === void 0 || n.promotedAt > e.promotedAt) && (e = n);
  return e?.groupId;
}
var HK0 = L({
  "launch-group-membership.ts"() {
    "use strict";

    E();
  }
});
function OZt(t, e) {
  return `rgba(${t[0]}, ${t[1]}, ${t[2]}, ${e})`;
}
function LKg(t) {
  const e = (t % I6i.length + I6i.length) % I6i.length;
  return I6i[e];
}
function OKg(t) {
  return t <= 0 ? 0 : wEs[(t - 1) % wEs.length];
}
function FKg(t, e) {
  const n = t.x - e.x,
    i = t.y - e.y;
  return Math.sqrt(n * n + i * i);
}
function E6i(t) {
  const e = t[0];
  if (!e) throw new Error("Cannot compute selection bounds without points");
  let n = e.x,
    i = e.x,
    r = e.y,
    s = e.y;
  for (let o = 1; o < t.length; o++) {
    const a = t[o];
    n = Math.min(n, a.x), i = Math.max(i, a.x), r = Math.min(r, a.y), s = Math.max(s, a.y);
  }
  return {
    left: n,
    top: r,
    right: i,
    bottom: s,
    width: i - n,
    height: s - r
  };
}
function BKg(t, e, n) {
  let i = t.left - e,
    r = t.right + e,
    s = t.top - e,
    o = t.bottom + e;
  const a = n - (r - i);
  a > 0 && (i -= a / 2, r += a / 2);
  const l = n - (o - s);
  return l > 0 && (s -= l / 2, o += l / 2), {
    left: i,
    top: s,
    right: r,
    bottom: o
  };
}
function LUl(t, e, n) {
  const i = Math.max(0, Math.floor(t.left)),
    r = Math.max(0, Math.floor(t.top)),
    s = Math.min(e, Math.ceil(t.right)),
    o = Math.min(n, Math.ceil(t.bottom));
  return {
    x: i,
    y: r,
    width: Math.max(1, s - i),
    height: Math.max(1, o - r)
  };
}
function OUl(t, e, n) {
  return LUl(BKg(E6i(t), HKg, WKg), e, n);
}
function WK0(t, e, n) {
  return LUl(BKg(E6i(t), GKg, 0), e, n);
}
function TLn(t, e, n) {
  const i = e.width > 0 ? n.width / e.width : 1,
    r = e.height > 0 ? n.height / e.height : 1;
  return {
    x: t.x * i,
    y: t.y * r
  };
}
function GK0(t, e, n) {
  const i = TLn({
      x: t.x,
      y: t.y
    }, e, n),
    r = TLn({
      x: t.x + t.width,
      y: t.y + t.height
    }, e, n);
  return LUl({
    left: i.x,
    top: i.y,
    right: r.x,
    bottom: r.y
  }, n.width, n.height);
}
function qK0(t) {
  return t !== "idle";
}
function zK0(t, e, n) {
  return {
    points: t.points.map(i => TLn(i, e, n)),
    pinFrozenAt: t.pinFrozenAt ? TLn(t.pinFrozenAt, e, n) : null,
    inputAnchor: t.inputAnchor ? {
      ...t.inputAnchor,
      point: TLn(t.inputAnchor.point, e, n),
      topEdge: t.inputAnchor.topEdge === void 0 ? void 0 : TLn({
        x: 0,
        y: t.inputAnchor.topEdge
      }, e, n).y
    } : null,
    frozenPreviewCropBounds: t.frozenPreviewCropBounds ? GK0(t.frozenPreviewCropBounds, e, n) : null
  };
}
function VK0(t, e) {
  const n = e[0];
  if (n) {
    t.beginPath(), t.moveTo(n.x, n.y);
    for (let i = 1; i < e.length; i++) {
      const r = e[i];
      t.lineTo(r.x, r.y);
    }
  }
}
function UKg(t, e, n, i, r = 1) {
  if (!(e.length < 2)) switch (n) {
    case "box":
      {
        const s = E6i(e);
        t.fillStyle = i.fill, t.strokeStyle = i.stroke, t.lineWidth = qKg * r, t.setLineDash(zKg.map(o => o * r)), t.beginPath(), t.roundRect(s.left, s.top, s.width, s.height, ELn * r), t.fill(), t.stroke(), t.setLineDash([]);
        return;
      }
    case "scribble":
      t.setLineDash([]), t.lineCap = "round", t.lineJoin = "round", t.strokeStyle = i.scribbleStroke, t.lineWidth = VKg * r, VK0(t, e), t.stroke();
      return;
    default:
      {
        const s = n;
        throw new Error(`Unhandled annotation mode: ${s}`);
      }
  }
}
function KK0(t, e) {
  switch (e.kind) {
    case "full-resolution":
      return {
        width: Math.max(1, Math.round(t.width)),
        height: Math.max(1, Math.round(t.height))
      };
    case "max-long-edge":
      {
        const n = Math.max(t.width, t.height),
          i = n > e.maxLongEdgePx ? e.maxLongEdgePx / n : 1;
        return {
          width: Math.max(1, Math.round(t.width * i)),
          height: Math.max(1, Math.round(t.height * i))
        };
      }
    default:
      return e;
  }
}
function YK0(t) {
  const {
    points: e,
    viewportSize: n,
    sourceImageSize: i,
    sizePolicy: r
  } = t;
  if (n.width <= 0 || n.height <= 0) throw new Error("Viewport dimensions must be positive");
  if (i.width <= 0 || i.height <= 0) throw new Error("Source image dimensions must be positive");
  const s = OUl(e, n.width, n.height),
    o = i.width / n.width,
    a = i.height / n.height,
    l = {
      x: s.x * o,
      y: s.y * a,
      width: s.width * o,
      height: s.height * a
    },
    c = KK0(l, r),
    u = c.width / s.width,
    d = c.height / s.height,
    h = e.map(p => ({
      x: (p.x - s.x) * u,
      y: (p.y - s.y) * d
    }));
  return {
    crop: s,
    sourceRect: l,
    outputSize: c,
    outputRect: {
      x: 0,
      y: 0,
      width: c.width,
      height: c.height
    },
    scaledPoints: h,
    strokeScale: (u + d) / 2
  };
}
function XK0(t) {
  const e = t.indexOf(",");
  return e >= 0 ? t.slice(e + 1) : t;
}
function QK0(t) {
  return XK0(t).length * 3 / 4;
}
function ZK0(t, e) {
  switch (e.kind) {
    case "png":
      return {
        dataUrl: t.toDataURL("image/png"),
        mimeType: "image/png"
      };
    case "jpeg":
      {
        let n = "";
        for (const i of e.qualityCandidates) if (n = t.toDataURL("image/jpeg", i), QK0(n) <= e.maxBytes) break;
        return {
          dataUrl: n,
          mimeType: "image/jpeg"
        };
      }
    default:
      return e;
  }
}
function JK0(t) {
  const {
      image: e,
      sourceImageSize: n,
      viewportSize: i,
      points: r,
      mode: s,
      color: o,
      policy: a
    } = t,
    l = YK0({
      points: r,
      viewportSize: i,
      sourceImageSize: n,
      sizePolicy: a.size
    }),
    c = t.createSurface(l.outputSize);
  return c.context.drawImage(e, l.sourceRect.x, l.sourceRect.y, l.sourceRect.width, l.sourceRect.height, l.outputRect.x, l.outputRect.y, l.outputRect.width, l.outputRect.height), UKg(c.context, l.scaledPoints, s, o, l.strokeScale), {
    ...ZK0(c.canvas, a.encoding),
    width: l.outputSize.width,
    height: l.outputSize.height
  };
}
function jKg(t) {
  return typeof t == "string" && t.length <= ILn;
}
function $Kg(t) {
  if (t === null || typeof t != "object") return null;
  const {
    x: e,
    y: n,
    ctrlKey: i,
    metaKey: r
  } = t;
  return LZt(e) && LZt(n) && typeof i == "boolean" && typeof r == "boolean" ? {
    x: e,
    y: n,
    ctrlKey: i,
    metaKey: r
  } : null;
}
function eY0(t) {
  if (t === null || typeof t != "object") return null;
  const {
    kind: e,
    press: n
  } = t;
  if (e === "return") return {
    kind: "return"
  };
  if (e !== "leave") return null;
  if (n === null) return {
    kind: "leave",
    press: null
  };
  const i = $Kg(n);
  return i ? {
    kind: "leave",
    press: i
  } : null;
}
function tY0(t) {
  if (t === null || typeof t != "object") return null;
  const {
    state: e,
    requestId: n,
    press: i,
    trigger: r,
    element: s,
    before: o,
    after: a,
    excerpted: l
  } = t;
  if (typeof n != "number" || !Number.isSafeInteger(n)) return null;
  switch (e) {
    case "began":
    case "rejected":
    case "reverted":
      return {
        state: e,
        requestId: n
      };
    case "pressed":
      {
        const c = $Kg(i);
        return c ? {
          state: e,
          requestId: n,
          press: c
        } : null;
      }
    case "committed":
      {
        const c = eY0(r);
        return c === null || !yKe(s) || !jKg(o) || !jKg(a) || typeof l != "boolean" ? null : {
          state: e,
          requestId: n,
          trigger: c,
          element: s,
          before: o,
          after: a,
          excerpted: l
        };
      }
    default:
      return null;
  }
}
var HKg,
  WKg,
  GKg,
  FZt,
  qKg,
  zKg,
  VKg,
  ELn,
  SEs,
  kEs,
  I6i,
  KKg,
  wEs,
  ILn,
  ice = L({
    "index.ts"() {
      E(), DKg(), UK0(), HK0(), DKg(), HKg = 48, WKg = 120, GKg = 12, FZt = 5, qKg = 2, zKg = [8, 6], VKg = 2.5, ELn = 0, SEs = [{
        name: "blue",
        rgb: [58, 150, 221],
        cssVar: "--cursor-blue"
      }, {
        name: "purple",
        rgb: [155, 89, 182],
        cssVar: "--cursor-purple"
      }, {
        name: "green",
        rgb: [39, 174, 96],
        cssVar: "--cursor-green"
      }, {
        name: "orange",
        rgb: [242, 153, 74],
        cssVar: "--cursor-orange"
      }, {
        name: "cyan",
        rgb: [0, 184, 169],
        cssVar: "--cursor-cyan"
      }, {
        name: "magenta",
        rgb: [219, 68, 134],
        cssVar: "--cursor-magenta"
      }, {
        name: "red",
        rgb: [235, 87, 87],
        cssVar: "--cursor-red"
      }, {
        name: "yellow",
        rgb: [170, 175, 18],
        cssVar: "--cursor-yellow"
      }], kEs = SEs.map(t => t.name), I6i = SEs.map(({
        rgb: t
      }) => ({
        fill: OZt(t, .04),
        stroke: OZt(t, .5),
        scribbleStroke: OZt(t, .92)
      })), KKg = SEs.map(({
        rgb: t
      }) => ({
        border: OZt(t, 1),
        bg: OZt(t, .1),
        hoverBorder: OZt(t, .3),
        hoverBg: OZt(t, .02)
      })), wEs = [1, 2, 3, 4, 5, 6, 7], ILn = 2e3;
    }
  });
function CEs(t, e) {
  return t.hueIndex !== void 0 ? t : e.isNavigation && e.existing.length === 1 ? {
    ...t,
    hueIndex: S6i(e.existing[0])
  } : {
    ...t,
    hueIndex: OKg(e.existing.length)
  };
}
function nY0(t) {
  const e = t.tagName.toLowerCase();
  if (t.component) return `${t.component} \xB7 ${e}`;
  if (t.id) return `${e}#${t.id}`;
  if (t.className) {
    const n = t.className.trim().split(/\s+/)[0];
    if (n) return `${e}.${n}`;
  }
  return e;
}
function iY0(t, e) {
  return FK0(t, {
    ...e,
    buildBaseLabel: nY0
  });
}
var Sut = L({
  "browser-picked-element-types.js"() {
    "use strict";

    E(), ice(), ice();
  }
});
function FUl(t) {
  return Vc(t) ? t : t?.parentElement ?? null;
}
function BUl(t, e) {
  const n = FUl(t.anchorNode),
    i = FUl(t.focusNode);
  return !n || !i || n.closest(UUl) || i.closest(UUl) ? !1 : e.contains(n) && e.contains(i);
}
var UUl,
  rRt,
  YKg,
  sRt = L({
    "glassChatSelectionAddToChat.js"() {
      "use strict";

      E(), Rt(), qn(), Ve(), Un(), kt(), UUl = "button, input, textarea, select, [contenteditable='true']", rRt = gl("glassChatSelectionAddToChatService"), YKg = class {
        constructor() {
          this._surfaces = new Set();
        }
        register(t) {
          return this._surfaces.add(t), On(() => this._surfaces.delete(t));
        }
        collectMention(t) {
          return this._findSelection(t)?.mention;
        }
        collectSelection(t) {
          const e = this._findSelection(t);
          return e && {
            mention: e.mention,
            insert: () => {
              e.surface.insertMention(e.mention), Y6e();
            }
          };
        }
        tryExecute(t) {
          const e = this.collectSelection(t);
          return e?.insert(), e !== void 0;
        }
        _findSelection(t) {
          const e = t.getSelection();
          if (!e || e.isCollapsed) return;
          let n;
          for (const r of this._surfaces) r.element.ownerDocument.defaultView === t && BUl(e, r.element) && (!n || n.element.contains(r.element)) && (n = r);
          if (!n) return;
          const i = e.toString().trim();
          return i ? {
            surface: n,
            mention: n.createMention(i)
          } : void 0;
        }
      }, Cn(rRt, YKg, 1, 1);
    }
  });
function x6i(t) {
  if (t.length === 0) return {
    text: "",
    richText: void 0
  };
  const e = kts(void 0, "", t);
  return {
    text: dX(e) ?? "",
    richText: e
  };
}
var TEs = L({
  "glassPendingPrompt.js"() {
    "use strict";

    E(), KI();
  }
});
function jUl(t) {
  return {
    agentRepositoryService: t.get(oa),
    aiService: t.get(Ql),
    chatSelectionAddToChatService: t.get(rRt),
    codeEditorService: t.get(Xu),
    cursorIgnoreService: t.get(NE),
    diffSelectionAddToChatService: t.get(vEs),
    editorService: t.get(gEs),
    glassActiveAgentService: t.get(Jp),
    modelService: t.get(ld),
    tabPersistenceService: t.get($Ve),
    terminalService: t.get(uy)
  };
}
function rY0(t, e) {
  return {
    ...e,
    aiService: bV(t, Ql),
    codeEditorService: bV(t, Xu),
    cursorIgnoreService: bV(t, NE),
    diffSelectionAddToChatService: bV(t, vEs),
    editorService: bV(t, gEs),
    modelService: bV(t, ld),
    tabPersistenceService: bV(t, $Ve),
    terminalService: bV(t, uy)
  };
}
function XKg(t) {
  if (typeof t == "object" && t !== null && "overrideRange" in t && zt.isIRange(t.overrideRange)) return zt.lift(t.overrideRange);
}
function QKg(t) {
  return typeof t == "object" && t !== null && "markdownPreviewSelection" in t;
}
function sY0(t) {
  if (typeof t == "object" && t !== null && "markdownPreviewSelection" in t && typeof t.markdownPreviewSelection == "object" && t.markdownPreviewSelection !== null && "text" in t.markdownPreviewSelection && typeof t.markdownPreviewSelection.text == "string" && "uri" in t.markdownPreviewSelection && fyr(t.markdownPreviewSelection.uri)) return {
    text: t.markdownPreviewSelection.text,
    uri: t.markdownPreviewSelection.uri
  };
}
function ZKg(t) {
  if (typeof t != "object" || t === null || !("terminalInstanceId" in t)) return;
  const {
    terminalInstanceId: e
  } = t;
  return typeof e == "number" ? e : void 0;
}
function oY0(t) {
  if (!(typeof t != "object" || t === null || !("sourceTab" in t) || typeof t.sourceTab != "object" || t.sourceTab === null || !("groupId" in t.sourceTab) || typeof t.sourceTab.groupId != "string" || !("tabId" in t.sourceTab) || typeof t.sourceTab.tabId != "string")) return {
    groupId: t.sourceTab.groupId,
    tabId: t.sourceTab.tabId
  };
}
function aY0(t) {
  return EV(t);
}
function JKg(t) {
  return mYg[t?.surface ?? xLn.BrowserPreview];
}
function lY0(t, e) {
  const n = JKg(e),
    i = [...n.headerLines, ""];
  n.includeCanvasPath && e?.canvasPath && i.push(`canvas_path: ${e.canvasPath}`), i.push(`tag: ${t.tagName.toLowerCase()}`, `dom_path: ${t.path}`), t.id && i.push(`id: ${t.id}`);
  const r = t.className.trim();
  r.length > 0 && i.push(`class: ${r}`);
  const s = (t.innerText || "").replace(/\s+/g, " ").trim();
  if (s.length > 0) {
    const h = s.length > JUl ? `${s.slice(0, JUl - 3)}...` : s;
    i.push(`visible_text: ${h}`);
  }
  const {
    top: o,
    left: a,
    width: l,
    height: c
  } = t.rect;
  i.push(`bounds_css_px: top=${Math.round(o)} left=${Math.round(a)} width=${Math.round(l)} height=${Math.round(c)}`), t.framework !== void 0 && i.push(`framework: ${t.framework}`), t.component !== void 0 && t.component !== "" && i.push(`component: ${t.component}`), t.componentStack !== void 0 && t.componentStack.length > 0 && i.push(`component_stack: ${t.componentStack.join(" > ")}`);
  const u = t.attributes.filter(h => h.name.length > 0 && !h.name.startsWith("data-cursor-"));
  if (u.length > 0) {
    i.push("attributes:");
    const h = u.slice(0, DEs);
    for (const p of h) {
      let f = p.value;
      f.length > ejl && (f = `${f.slice(0, ejl - 3)}...`), i.push(`  ${p.name}=${f}`);
    }
    u.length > DEs && i.push(`  ... and ${u.length - DEs} more`);
  }
  let d = i.join(`
`);
  return d.length > tjl && (d = d.slice(0, tjl - 40) + `
... ${n.fence} body truncated ...`), d;
}
function cY0(t, e) {
  const n = lY0(t, e),
    {
      fence: i
    } = JKg(e);
  return `
\`\`\`${i}
${n}
\`\`\`
`;
}
function uY0(t, e) {
  const n = t.tagName.toLowerCase(),
    i = xi(),
    r = {
      id: t.id,
      className: t.className,
      attributes: t.attributes,
      styles: t.styles,
      rect: t.rect,
      uniqueId: t.uniqueId,
      componentStack: t.componentStack,
      framework: t.framework
    };
  return {
    id: i,
    uuid: i,
    label: iY0(t, {
      maxTextLen: 20,
      maxTotalLen: 40
    }),
    rawText: cY0(t, e),
    mentionType: "file",
    secondaryText: t.component ?? n,
    payload: cjr({
      element: t.component || n,
      xpath: t.path,
      textContent: t.innerText || "",
      extra: JSON.stringify(r)
    })
  };
}
function $Ul(t, e) {
  const n = uY0(t, e.promptContext),
    i = t.tagName.toLowerCase(),
    r = e.uuid ?? n.uuid,
    o = n.payload?.extra ?? "{}";
  let a = {};
  try {
    const c = JSON.parse(o);
    c && typeof c == "object" && !Array.isArray(c) && (a = c);
  } catch {}
  const l = e.hueIndex;
  return a.hueIndex = l, {
    ...n,
    id: r,
    uuid: r,
    label: t.component || i,
    payload: cjr({
      element: t.component || i,
      xpath: t.path,
      textContent: t.innerText || "",
      extra: JSON.stringify(a)
    })
  };
}
function dY0(t) {
  const e = lG(t);
  if (!e) return new Set();
  const n = new Set(),
    i = r => {
      if (r.type === "mentionNode" || r.type === "mention") {
        const s = r.attrs?.payload ?? void 0;
        if (s && s.case === "uiElement" && typeof s.extra == "string") try {
          const o = JSON.parse(s.extra);
          typeof o.uniqueId == "string" && o.uniqueId.length > 0 && n.add(o.uniqueId);
        } catch {}
      }
      if (Array.isArray(r.content)) for (const s of r.content) i(s);
    };
  for (const r of e.content) i(r);
  return n;
}
function hY0(t, e) {
  if (e.length === 0) return e;
  const n = dY0(t);
  return n.size === 0 ? e : e.filter(i => !n.has(i.uniqueId));
}
function HUl(t, e) {
  const n = oY0(e),
    i = n?.groupId ?? xRl,
    r = n?.tabId ?? t.manager.getGroup(i)?.activeTabId;
  if (!r) return;
  const s = t.manager.getTab({
    groupId: i,
    tabId: r
  });
  if (s) return {
    activeTab: s,
    activeTabId: r
  };
}
function pY0(t, e) {
  const n = HUl(t.tabPersistenceService, e);
  if (n?.activeTab.kind === "file") return t.editorService.getHandle(n.activeTabId)?.getEditorControl();
}
function mY0(t) {
  const e = hEs(al());
  if (e) return e;
  const n = t.get(oa);
  return y2f(t.get(Jp).getActiveAgentId(), i => {
    var r = [];
    try {
      const a = n.getAgent(i);
      if (a === void 0) return;
      const l = AEs(r, a);
      return a.composerDataHandle.data;
    } catch (a) {
      var s = a,
        o = !0;
    } finally {
      REs(r, s, o);
    }
  });
}
function eYg(t, e) {
  var n = [];
  try {
    if (e === void 0) return;
    const s = t.getAgent(e);
    if (s === void 0) return;
    const o = AEs(n, s);
    return s.composerDataHandle;
  } catch (s) {
    var i = s,
      r = !0;
  } finally {
    REs(n, i, r);
  }
}
function fY0(t, e) {
  t.data === void 0 || !(t.data.editingBubbleId !== void 0 || e?.isPrevBubbleFocused(t.composerId)) || t.setData("editingBubbleId", void 0);
}
function tYg(t) {
  const e = t.get(oa),
    n = mY0(t),
    i = t.get(Jp).getActiveAgentId();
  return eYg(e, n) ?? eYg(e, i !== n ? i : void 0) ?? e.getEmptyStateDraft().composerDataHandle;
}
function EEs(t) {
  return t.scheme === Mt.file || t.scheme === Mt.vscodeRemote;
}
function nYg(t, e, n) {
  if (!EEs(t)) return;
  const i = Ta(t),
    r = e.asRelativePath(t),
    s = e.asRelativePath(Dc(t)),
    o = r || iR(t, !0, t.scheme !== Mt.file);
  return {
    id: n,
    uuid: n,
    label: i,
    rawText: o,
    mentionType: "file",
    secondaryText: s || void 0,
    payload: {
      case: "fileSelection",
      uri: EV(t.toJSON())
    }
  };
}
function gY0(t, e) {
  if (!EEs(t)) return;
  const n = e.asRelativePath(t) || iR(t, !0, t.scheme !== Mt.file),
    i = xi();
  return {
    id: i,
    uuid: i,
    label: Ta(t),
    rawText: n,
    mentionType: "folder",
    secondaryText: n,
    payload: {
      case: "folderSelection",
      relativePath: n
    }
  };
}
function vY0(t) {
  const e = MIf(t),
    n = xi();
  return {
    id: n,
    uuid: n,
    label: e.label,
    rawText: e.rawText,
    plainText: e.plainText,
    mentionType: "canvas",
    payload: e.payload
  };
}
function _Y0({
  resource: t,
  title: e,
  terminalFilePath: n
}) {
  const i = e || "Terminal",
    r = xi();
  return {
    id: r,
    uuid: r,
    label: i,
    rawText: n || i,
    mentionType: "terminal",
    payload: {
      case: "terminalFile",
      uri: EV(t.toJSON()),
      text: i,
      terminalFilePath: n
    }
  };
}
function iYg(t, e) {
  if (t.get(NE).shouldBlockUriFromReading(e)) return;
  const n = t.get(kr),
    i = xi(),
    r = nYg(e, n, i);
  if (!r) return;
  const s = tYg(t);
  CBe(BZt(t), [r]);
  try {
    t.get(gle).addContext({
      composerHandle: s,
      contextType: "fileSelections",
      value: {
        uri: e,
        uuid: i,
        addedWithoutMention: !0
      },
      uuid: i,
      shouldShowPreview: !0
    });
  } catch (o) {
    if (!(o instanceof Error) || !o.message.includes("[composer] Composer not found")) throw o;
  }
}
function BZt(t) {
  return {
    composerEventService: t.get(Xb),
    cursorIgnoreService: t.get(NE),
    composerHandle: tYg(t)
  };
}