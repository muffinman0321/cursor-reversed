function Oi_(t, e, n) {
  const i = new Map();
  for (const r of t) {
    const s = Bi_({
        updatedAt: e(r),
        now: n
      }),
      o = i.get(s);
    o ? o.push(r) : i.set(s, [r]);
  }
  return xfc.flatMap(({
    key: r,
    label: s
  }) => {
    const o = i.get(r);
    return o ? [{
      key: r,
      label: s,
      items: o
    }] : [];
  });
}
function Fi_(t) {
  const e = new Date(t);
  if (!Number.isNaN(e.getTime())) return e.setHours(0, 0, 0, 0), e.getTime();
}
function LCC(t, e) {
  const n = Fi_(t),
    i = Fi_(e);
  if (!(n === void 0 || i === void 0)) return n >= i ? 0 : Math.round((i - n) / (1e3 * 60 * 60 * 24));
}
function Bi_({
  updatedAt: t,
  now: e
}) {
  const n = LCC(t, e);
  return n === void 0 || n >= 30 ? "older" : n === 0 ? "today" : n === 1 ? "yesterday" : n < 7 ? "last_7_days" : "last_30_days";
}
var xfc,
  Afc = L({
    "time-buckets.js"() {
      "use strict";

      E(), xfc = [{
        key: "today",
        label: "Today"
      }, {
        key: "yesterday",
        label: "Yesterday"
      }, {
        key: "last_7_days",
        label: "Last 7 Days"
      }, {
        key: "last_30_days",
        label: "Last 30 Days"
      }, {
        key: "older",
        label: "Older"
      }];
    }
  });
import { c as Ui_ } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as Rfc, jsxs as OCC, Fragment as FCC } from "./react-runtime/react/esm-jsx-runtime-production.js";
function ji_(t) {
  const e = Ui_(5),
    {
      visibleChatItems: n,
      isConversationSearchPending: i,
      renderChatItem: r,
      showMoreRow: s
    } = t;
  let o;
  return e[0] !== i || e[1] !== r || e[2] !== s || e[3] !== n ? (o = Rfc(Li_, {
    children: Rfc(BCC, {
      isConversationSearchPending: i,
      renderChatItem: r,
      showMoreRow: s,
      visibleChatItems: n
    })
  }), e[0] = i, e[1] = r, e[2] = s, e[3] = n, e[4] = o) : o = e[4], o;
}
function BCC(t) {
  const e = Ui_(8),
    {
      visibleChatItems: n,
      isConversationSearchPending: i,
      renderChatItem: r,
      showMoreRow: s
    } = t,
    o = cN();
  let a;
  if (e[0] !== i || e[1] !== o || e[2] !== r || e[3] !== s || e[4] !== n) {
    const c = Oi_(n, UCC, o);
    a = c.map((u, d) => {
      const {
        key: h,
        label: p,
        items: f
      } = u;
      return OCC(Rp.Section, {
        heading: p,
        isLoading: d === 0 && i,
        children: [f.map(r), d === c.length - 1 ? s : null]
      }, `agents-${h}`);
    }), e[0] = i, e[1] = o, e[2] = r, e[3] = s, e[4] = n, e[5] = a;
  } else a = e[5];
  let l;
  return e[6] !== a ? (l = Rfc(FCC, {
    children: a
  }), e[6] = a, e[7] = l) : l = e[7], l;
}
function UCC(t) {
  return t.chat.lastUpdatedAt;
}
var jCC = L({
  "bucketed-agents-sections.react.js"() {
    "use strict";

    E(), Rt(), MP(), Afc(), D5s();
  }
});
function R8i(t) {
  return `chat-${t.id}`;
}
function $CC(t) {
  if (!t.prUrl) return [];
  const e = t.prUrl.trim();
  if (!e) return [];
  const n = new Set();
  n.add(e);
  const i = sV(e);
  return i && (n.add(i), n.add(`#${i}`)), Array.from(n);
}
function HCC(t) {
  return [t.name, "open", "chat", "conversation", t.source, ...(x5s(t) ? ["project"] : []), ...(t.isSideChat === !0 ? ["side chat"] : []), ...$CC(t)];
}
function WCC(t, e) {
  return e ? {
    agentChats: t.filter(n => !x5s(n)),
    projectChats: t.filter(x5s)
  } : {
    agentChats: t,
    projectChats: []
  };
}
function $i_(t) {
  return t.snippet ? [t.chat.name, t.snippet] : [t.chat.name];
}
function Hi_(t) {
  return t.reduce((e, n) => e + (n.isArchived === !0 || A5s(n) ? 0 : 1), 0);
}
function GCC({
  chats: t,
  search: e,
  conversationSearchResults: n,
  localResultsAuthoritative: i,
  getPaletteScore: r,
  limit: s
}) {
  if (t.length === 0 || s === 0) return [];
  const o = UwC(e),
    a = t.map(l => {
      const c = HCC(l),
        u = e ? r(R8i(l), e, c) : 1,
        d = o !== void 0 && ci_(l.id, o);
      return {
        chat: l,
        keywords: c,
        metadataScore: d ? Math.max(u, 1) : u,
        nameScore: e ? GwC(l.name, l.prUrl, sV(l.prUrl), e) : 1
      };
    });
  return jwC(zwC({
    candidates: a,
    providerResults: n,
    indexedLocalResultsAuthoritative: i,
    searchActive: e.length > 0,
    limit: s
  }), o);
}
var Wi_ = L({
  "palette-chat-ranking.js"() {
    "use strict";

    E(), zo(), wPt(), P5s();
  }
});
import { c as Gi_ } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as Pfc } from "./react-runtime/react/esm-jsx-runtime-production.js";
function qi_(t) {
  const e = Gi_(12),
    {
      chat: n
    } = t;
  ZAt(n.prUrl);
  const i = jh(oa);
  let r;
  e[0] !== i || e[1] !== n.id ? (r = i?.getAgentHeader(n.id), e[0] = i, e[1] = n.id, e[2] = r) : r = e[2];
  const s = r;
  if (s === void 0) {
    const a = n.isArchived ?? !1;
    let l;
    return e[3] !== n.hasUnreadMessages || e[4] !== n.id || e[5] !== n.source || e[6] !== n.status || e[7] !== a ? (l = Pfc(wBi, {
      hasUnreadMessages: n.hasUnreadMessages,
      id: n.id,
      isArchived: a,
      source: n.source,
      status: n.status
    }), e[3] = n.hasUnreadMessages, e[4] = n.id, e[5] = n.source, e[6] = n.status, e[7] = a, e[8] = l) : l = e[8], l;
  }
  let o;
  return e[9] !== n || e[10] !== s ? (o = Pfc(qCC, {
    chat: n,
    header: s
  }), e[9] = n, e[10] = s, e[11] = o) : o = e[11], o;
}
function qCC(t) {
  const e = Gi_(6),
    {
      chat: n,
      header: i
    } = t,
    r = vFn(i),
    s = n.isArchived ?? !1;
  let o;
  return e[0] !== r || e[1] !== n.hasUnreadMessages || e[2] !== n.status || e[3] !== i || e[4] !== s ? (o = Pfc(ppc, {
    appearance: r,
    hasUnreadMessages: n.hasUnreadMessages,
    header: i,
    isArchived: s,
    status: n.status
  }), e[0] = r, e[1] = n.hasUnreadMessages, e[2] = n.status, e[3] = i, e[4] = s, e[5] = o) : o = e[5], o;
}
var zi_ = L({
  "palette-chat-leading-icon.react.js"() {
    "use strict";

    E(), ul(), C6s(), KV(), Yn(), _Fn(), Pen();
  }
});
import { c as Vi_ } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { memo as zCC } from "./react-runtime/react/esm-index-production.js";
import { jsx as p7e, jsxs as VCC } from "./react-runtime/react/esm-jsx-runtime-production.js";
function Ki_({
  text: t,
  highlights: e
}) {
  return tFe(t, e, "glass-9mox06 glass-1pd3egz");
}
function Yi_(t) {
  const e = Vi_(9),
    {
      text: n,
      highlights: i
    } = t,
    r = rHt(n);
  let s;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (s = Ma(iHt(), h7e.detail, Xi_.agentInlineDetail), e[0] = s) : s = e[0];
  let o;
  e[1] !== i ? (o = i ?? [], e[1] = i, e[2] = o) : o = e[2];
  let a;
  e[3] !== o || e[4] !== n ? (a = p7e(Ki_, {
    highlights: o,
    text: n
  }), e[3] = o, e[4] = n, e[5] = a) : a = e[5];
  let l;
  return e[6] !== r || e[7] !== a ? (l = p7e("span", {
    "data-component": "glass-palette-agent-inline-detail",
    ref: r,
    ...s,
    children: a
  }), e[6] = r, e[7] = a, e[8] = l) : l = e[8], l;
}
var Xi_,
  Qi_,
  KCC = L({
    "palette-chat-row.react.js"() {
      "use strict";

      E(), Rt(), nf(), JOi(), wPt(), P5s(), D5s(), zi_(), Wi_(), x8i(), Xi_ = {
        agentInlineDetail: {
          k7Eaqz: "glass-k3pjcj",
          kMwMTN: "glass-4b2ntj",
          $$css: !0
        }
      }, Qi_ = zCC(function (e) {
        const n = Vi_(27),
          {
            item: i,
            resultIndex: r,
            search: s,
            fallbackTitleHighlights: o,
            onSelectChat: a
          } = e,
          {
            chat: l,
            keywords: c,
            snippet: u,
            snippetHighlights: d,
            title: h,
            titleHighlights: p
          } = i;
        let f;
        n[0] !== l ? (f = x5s(l), n[0] = l, n[1] = f) : f = n[1];
        const g = f;
        let _;
        n[2] !== l.prUrl || n[3] !== g || n[4] !== s ? (_ = g ? void 0 : WwC(l.prUrl, s), n[2] = l.prUrl, n[3] = g, n[4] = s, n[5] = _) : _ = n[5];
        const b = _;
        let y;
        n[6] !== l ? (y = FwC(l), n[6] = l, n[7] = y) : y = n[7];
        const S = y;
        let k;
        n[8] !== l || n[9] !== u ? (k = BwC(l, u), n[8] = l, n[9] = u, n[10] = k) : k = n[10];
        const w = k,
          T = h?.trim() ? h : void 0;
        let I;
        n[11] !== l || n[12] !== w || n[13] !== o || n[14] !== T || n[15] !== i || n[16] !== c || n[17] !== S || n[18] !== a || n[19] !== b || n[20] !== r || n[21] !== d || n[22] !== p ? (I = P => p7e(Rp.Item, {
          keywords: c,
          leading: p7e(qi_, {
            chat: l
          }),
          onSelect: () => a(i, r),
          ref: P?.setNodeRef,
          trailing: p7e(Ifc, {
            lastUpdatedAt: l.lastUpdatedAt
          }),
          value: R8i(l),
          ...P?.listeners,
          ...P?.sourceProps,
          children: VCC("div", {
            ...Ma(h7e.line),
            children: [p7e("span", {
              className: "glass-s83m0k glass-euugli glass-6ikm8r glass-10wlt62 glass-lyipyv glass-uxw1ft",
              children: p7e(Ki_, {
                highlights: p ?? o ?? [],
                text: T ?? l.name
              })
            }), S ? p7e(Jt, {
              className: "glass-2lah0s glass-uxw1ft",
              color: "tertiary",
              "data-component": "glass-palette-side-chat-kind",
              size: "md",
              children: S
            }) : null, b !== void 0 ? p7e(Yi_, {
              highlights: void 0,
              text: b
            }) : w ? p7e(Yi_, {
              highlights: d,
              text: w
            }) : null]
          })
        }), n[11] = l, n[12] = w, n[13] = o, n[14] = T, n[15] = i, n[16] = c, n[17] = S, n[18] = a, n[19] = b, n[20] = r, n[21] = d, n[22] = p, n[23] = I) : I = n[23];
        let A;
        return n[24] !== l.id || n[25] !== I ? (A = p7e(n8l, {
          agentId: l.id,
          children: I
        }), n[24] = l.id, n[25] = I, n[26] = A) : A = n[26], A;
      });
    }
  });
function YCC(t) {
  const e = t === void 0 ? DTe : t;
  return Lp(e.onDidChange, e.getPaletteCommands);
}
function XCC(t, e, n, i) {
  const r = new Map();
  for (const s of lag) r.set(s, []);
  for (const s of t) {
    const o = s.glassCategory;
    o && i(s) && r.get(o)?.push({
      ...s,
      title: n(s),
      run: () => e(s.commandId)
    });
  }
  return Array.from(r.entries()).filter(([, s]) => s.length > 0);
}
function QCC(t, e) {
  return e.score - t.score || e.titleScore - t.titleScore || t.item.title.localeCompare(e.item.title);
}
function Zi_(t) {
  return Ji_.has(t.trim().toLowerCase());
}
var Ji_,
  er_ = L({
    "palette-command-grouping.react.js"() {
      "use strict";

      E(), IR(), w_(), Ji_ = new Set(["agents", "files", "suggested"]);
    }
  });
import { c as Mfc } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { memo as ZCC } from "./react-runtime/react/esm-index-production.js";
import { jsx as WFn, jsxs as JCC } from "./react-runtime/react/esm-jsx-runtime-production.js";
function eTC(t) {
  const e = Mfc(4),
    {
      path: n
    } = t,
    i = rHt(n);
  let r;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (r = [h7e.detail, iHt()], e[0] = r) : r = e[0];
  let s;
  return e[1] !== i || e[2] !== n ? (s = WFn(Jt, {
    color: "tertiary",
    ref: i,
    rootStyle: r,
    size: "md",
    children: n
  }), e[1] = i, e[2] = n, e[3] = s) : s = e[3], s;
}
function Dfc(t) {
  const e = Mfc(8),
    {
      label: n,
      path: i
    } = t;
  let r;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (r = Ma(h7e.line), e[0] = r) : r = e[0];
  let s;
  e[1] !== n ? (s = WFn(Jt, {
    size: "md",
    truncate: !0,
    children: n
  }), e[1] = n, e[2] = s) : s = e[2];
  let o;
  e[3] !== i ? (o = i ? WFn(eTC, {
    path: i
  }) : null, e[3] = i, e[4] = o) : o = e[4];
  let a;
  return e[5] !== s || e[6] !== o ? (a = JCC("div", {
    ...r,
    children: [s, o]
  }), e[5] = s, e[6] = o, e[7] = a) : a = e[7], a;
}
var tr_,
  nr_ = L({
    "palette-file-rows.react.js"() {
      "use strict";

      E(), Rt(), nf(), Sn(), x8i(), tr_ = ZCC(function (e) {
        const n = Mfc(17),
          {
            file: i,
            executeCommand: r,
            withClose: s
          } = e,
          o = i.keywords;
        let a;
        n[0] !== i.label ? (a = WFn(I4, {
          name: i.label,
          size: "lg"
        }), n[0] = i.label, n[1] = a) : a = n[1];
        let l;
        n[2] !== r || n[3] !== i.uriString ? (l = () => r("glass.openFileInStableTab", {
          uri: st.parse(i.uriString)
        }), n[2] = r, n[3] = i.uriString, n[4] = l) : l = n[4];
        let c;
        n[5] !== l || n[6] !== s ? (c = s(l), n[5] = l, n[6] = s, n[7] = c) : c = n[7];
        const u = `file-${i.uriString}`;
        let d;
        n[8] !== i.description || n[9] !== i.label ? (d = WFn(Dfc, {
          label: i.label,
          path: i.description
        }), n[8] = i.description, n[9] = i.label, n[10] = d) : d = n[10];
        let h;
        return n[11] !== i.keywords || n[12] !== a || n[13] !== c || n[14] !== u || n[15] !== d ? (h = WFn(Rp.Item, {
          keywords: o,
          leading: a,
          onSelect: c,
          value: u,
          children: d
        }), n[11] = i.keywords, n[12] = a, n[13] = c, n[14] = u, n[15] = d, n[16] = h) : h = n[16], h;
      });
    }
  });
function tTC(t) {
  return t.isProjectsOnly ? "Search projects..." : t.isAgentsOnly ? t.simplifiedTabs ? "Search chats..." : "Search agents..." : t.isFilesOnly ? "Search files..." : t.isActionsOnly ? "Search actions..." : t.isSettingsOnly ? "Search Cursor settings\u2026" : t.simplifiedTabs ? "Search chats, files, and actions..." : "Search agents, files, and actions...";
}
var nTC = L({
  "palette-search-placeholder.js"() {
    "use strict";

    E();
  }
});
function iTC(t) {
  const e = new Map();
  for (const i of t) {
    if (!i.sourceUri) continue;
    const r = st.parse(i.sourceUri).path.split("/").filter(Boolean),
      s = r.slice(0, r[r.length - 1] === "SKILL.md" ? -2 : -1),
      o = i.name.normalize("NFC").trim().toLowerCase(),
      a = e.get(o);
    a ? a.push({
      id: i.id,
      folders: s
    }) : e.set(o, [{
      id: i.id,
      folders: s
    }]);
  }
  const n = new Map();
  for (const i of e.values()) {
    const r = i[0];
    if (i.length < 2 || r === void 0) continue;
    const s = Math.min(...i.map(({
      folders: a
    }) => a.length)) - 1;
    let o = 0;
    for (; o < s && i.every(({
      folders: a
    }) => a[o] === r.folders[o]);) o++;
    for (const {
      id: a,
      folders: l
    } of i) n.set(a, l.slice(o).join("/"));
  }
  return n;
}
var rTC = L({
  "palette-skill-row-details.js"() {
    "use strict";

    E(), Sn();
  }
});
function ir_(t) {
  return Sg(t) && wNk(t.identifier) && (sTC(t.location) || Zo(t.location) && t.location) && (Dv(t.relativeLocation) || Zo(t.relativeLocation)) && t.version && Zo(t.version);
}
function sTC(t) {
  return t ? Zo(t.path) && Zo(t.scheme) : !1;
}
var P8i,
  GFn,
  N5s,
  Nfc = L({
    "extensionsProfileScannerService.js"() {
      "use strict";

      E(), Xn(), za(), Ve(), qt(), hu(), Sn(), By(), n5(), fs(), kt(), Xi(), s2(), zp(), Eo(), bi(), P8i = class extends Error {
        constructor(t, e) {
          super(t), this.code = e;
        }
      }, GFn = Qn("IExtensionsProfileScannerService"), N5s = class extends at {
        constructor(t, e, n, i, r) {
          super(), this.extensionsLocation = t, this.fileService = e, this.userDataProfilesService = n, this.uriIdentityService = i, this.logService = r, this._onAddExtensions = this._register(new Ze()), this.onAddExtensions = this._onAddExtensions.event, this._onDidAddExtensions = this._register(new Ze()), this.onDidAddExtensions = this._onDidAddExtensions.event, this._onRemoveExtensions = this._register(new Ze()), this.onRemoveExtensions = this._onRemoveExtensions.event, this._onDidRemoveExtensions = this._register(new Ze()), this.onDidRemoveExtensions = this._onDidRemoveExtensions.event, this.resourcesAccessQueueMap = new od();
        }
        scanProfileExtensions(t, e) {
          return this.withProfileExtensions(t, void 0, e);
        }
        async addExtensionsToProfile(t, e, n) {
          const i = [],
            r = [];
          try {
            return await this.withProfileExtensions(e, s => {
              const o = [];
              if (n) o.push(...s);else for (const a of s) t.some(([l]) => Yc(l.identifier, a.identifier) && (l.manifest.version !== a.version || l.location.toString() !== a.location.toString())) ? i.push(a) : o.push(a);
              for (const [a, l] of t) {
                const c = o.findIndex(d => Yc(d.identifier, a.identifier) && d.version === a.manifest.version && d.location.toString() === a.location.toString()),
                  u = {
                    identifier: a.identifier,
                    version: a.manifest.version,
                    location: a.location,
                    metadata: l
                  };
                c === -1 ? (r.push(u), o.push(u)) : o.splice(c, 1, u);
              }
              return r.length && this._onAddExtensions.fire({
                extensions: r,
                profileLocation: e
              }), i.length && this._onRemoveExtensions.fire({
                extensions: i,
                profileLocation: e
              }), o;
            }), r.length && this._onDidAddExtensions.fire({
              extensions: r,
              profileLocation: e
            }), i.length && this._onDidRemoveExtensions.fire({
              extensions: i,
              profileLocation: e
            }), r;
          } catch (s) {
            throw r.length && this._onDidAddExtensions.fire({
              extensions: r,
              error: s,
              profileLocation: e
            }), i.length && this._onDidRemoveExtensions.fire({
              extensions: i,
              error: s,
              profileLocation: e
            }), s;
          }
        }
        async updateMetadata(t, e) {
          const n = [];
          return await this.withProfileExtensions(e, i => {
            const r = [];
            for (const s of i) {
              const o = t.find(([a]) => Yc(a.identifier, s.identifier) && a.manifest.version === s.version);
              o && (s.metadata = {
                ...s.metadata,
                ...o[1]
              }, n.push(s)), r.push(s);
            }
            return r;
          }), n;
        }
        async removeExtensionsFromProfile(t, e) {
          const n = [];
          try {
            await this.withProfileExtensions(e, i => {
              const r = [];
              for (const s of i) t.some(o => Yc(s.identifier, o)) ? n.push(s) : r.push(s);
              return n.length && this._onRemoveExtensions.fire({
                extensions: n,
                profileLocation: e
              }), r;
            }), n.length && this._onDidRemoveExtensions.fire({
              extensions: n,
              profileLocation: e
            });
          } catch (i) {
            throw n.length && this._onDidRemoveExtensions.fire({
              extensions: n,
              error: i,
              profileLocation: e
            }), i;
          }
        }
        async withProfileExtensions(t, e, n) {
          return this.getResourceAccessQueue(t).queue(async () => {
            let i = [],
              r;
            try {
              const s = await this.fileService.readFile(t);
              r = JSON.parse(s.value.toString().trim() || "[]");
            } catch (s) {
              if (aM(s) !== 1) throw s;
              if (this.uriIdentityService.extUri.isEqual(t, this.userDataProfilesService.defaultProfile.extensionsResource) && (r = await this.migrateFromOldDefaultProfileExtensionsLocation()), !r && n?.bailOutWhenFileNotFound) throw new P8i(sg(s), "ERROR_PROFILE_NOT_FOUND");
            }
            if (r) {
              Array.isArray(r) || this.throwInvalidConentError(t);
              let s = !1;
              for (const o of r) {
                ir_(o) || this.throwInvalidConentError(t);
                let a;
                if (Zo(o.relativeLocation) && o.relativeLocation) a = this.resolveExtensionLocation(o.relativeLocation);else if (Zo(o.location)) {
                  this.logService.warn(`Extensions profile: Ignoring extension with invalid location: ${o.location}`);
                  continue;
                } else {
                  a = st.revive(o.location);
                  const c = this.toRelativePath(a);
                  c && (s = !0, o.relativeLocation = c);
                }
                Dv(o.metadata?.hasPreReleaseVersion) && o.metadata?.preRelease && (s = !0, o.metadata.hasPreReleaseVersion = !0);
                const l = o.metadata?.id ?? o.identifier.uuid;
                i.push({
                  identifier: l ? {
                    id: o.identifier.id,
                    uuid: l
                  } : {
                    id: o.identifier.id
                  },
                  location: a,
                  version: o.version,
                  metadata: o.metadata
                });
              }
              s && (await this.fileService.writeFile(t, Ar.fromString(JSON.stringify(r))));
            }
            if (e) {
              i = e(i);
              const s = i.map(o => ({
                identifier: o.identifier,
                version: o.version,
                location: o.location.toJSON(),
                relativeLocation: this.toRelativePath(o.location),
                metadata: o.metadata
              }));
              await this.fileService.writeFile(t, Ar.fromString(JSON.stringify(s)));
            }
            return i;
          });
        }
        throwInvalidConentError(t) {
          throw new P8i(`Invalid extensions content in ${t.toString()}`, "ERROR_INVALID_CONTENT");
        }
        toRelativePath(t) {
          return this.uriIdentityService.extUri.isEqual(this.uriIdentityService.extUri.dirname(t), this.extensionsLocation) ? this.uriIdentityService.extUri.basename(t) : void 0;
        }
        resolveExtensionLocation(t) {
          return this.uriIdentityService.extUri.joinPath(this.extensionsLocation, t);
        }
        async migrateFromOldDefaultProfileExtensionsLocation() {
          return this._migrationPromise || (this._migrationPromise = (async () => {
            const t = this.uriIdentityService.extUri.joinPath(this.userDataProfilesService.defaultProfile.location, "extensions.json"),
              e = this.uriIdentityService.extUri.joinPath(this.extensionsLocation, ".init-default-profile-extensions");
            let n;
            try {
              n = (await this.fileService.readFile(t)).value.toString();
            } catch (r) {
              if (aM(r) === 1) return;
              throw r;
            }
            this.logService.info("Migrating extensions from old default profile location", t.toString());
            let i;
            try {
              const r = JSON.parse(n);
              Array.isArray(r) && r.every(s => ir_(s)) ? i = r : this.logService.warn("Skipping migrating from old default profile locaiton: Found invalid data", r);
            } catch (r) {
              this.logService.error(r);
            }
            if (i) try {
              await this.fileService.createFile(this.userDataProfilesService.defaultProfile.extensionsResource, Ar.fromString(JSON.stringify(i)), {
                overwrite: !1
              }), this.logService.info("Migrated extensions from old default profile location to new location", t.toString(), this.userDataProfilesService.defaultProfile.extensionsResource.toString());
            } catch (r) {
              if (aM(r) === 3) this.logService.info("Migration from old default profile location to new location is done by another window", t.toString(), this.userDataProfilesService.defaultProfile.extensionsResource.toString());else throw r;
            }
            try {
              await this.fileService.del(t);
            } catch (r) {
              aM(r) !== 1 && this.logService.error(r);
            }
            try {
              await this.fileService.del(e);
            } catch (r) {
              aM(r) !== 1 && this.logService.error(r);
            }
            return i;
          })()), this._migrationPromise;
        }
        getResourceAccessQueue(t) {
          let e = this.resourcesAccessQueueMap.get(t);
          return e || (e = new Rke(), this.resourcesAccessQueueMap.set(t, e)), e;
        }
      }, N5s = Ae([F(1, Vr), F(2, dP), F(3, rh), F(4, Ni)], N5s);
    }
  });
function oTC(t, e, n, i) {
  try {
    aTC(t, e, n, i);
  } catch (r) {
    t.error(r?.message ?? r);
  }
  return e;
}
function aTC(t, e, n, i) {
  const r = (s, o, a) => {
    const l = s[o];
    if (Zo(l)) {
      const c = l,
        u = c.length;
      if (u > 1 && c[0] === "%" && c[u - 1] === "%") {
        const d = c.substr(1, u - 2);
        let h = n[d];
        h === void 0 && i && (h = i[d]);
        const p = typeof h == "string" ? h : h?.message,
          f = i?.[d],
          g = typeof f == "string" ? f : f?.message;
        if (!p) {
          g || t.warn(`[${e.name}]: ${D(1976, null, d)}`);
          return;
        }
        if (a && (o === "title" || o === "category") && g && g !== p) {
          const _ = {
            value: p,
            original: g
          };
          s[o] = _;
        } else s[o] = p;
      }
    } else if (Sg(l)) for (const c in l) l.hasOwnProperty(c) && (c === "commands" ? r(l, c, !0) : r(l, c, a));else if (Array.isArray(l)) for (let c = 0; c < l.length; c++) r(l, c, a);
  };
  for (const s in e) e.hasOwnProperty(s) && r(e, s);
}
var lTC = L({
  "extensionNls.js"() {
    "use strict";

    E(), Eo(), Lt();
  }
});
function Lfc(t, e) {
  const n = CEt(t.manifest.publisher, t.manifest.name);
  return {
    id: n,
    identifier: new am(n),
    isBuiltin: t.type === 0,
    isUserBuiltin: t.type === 1 && t.isBuiltin,
    isUnderDevelopment: e,
    extensionLocation: t.location,
    uuid: t.identifier.uuid,
    targetPlatform: t.targetPlatform,
    publisherDisplayName: t.publisherDisplayName,
    preRelease: t.preRelease,
    ...t.manifest
  };
}