var Z$o,
  lpr,
  m_p,
  upr = W({
    "glassChatSelectionAddToChat.js"() {
      "use strict";

      I(), mi(), Jt(), we(), Mn(), nt(), Z$o = "button, input, textarea, select, [contenteditable='true']", lpr = Zu("glassChatSelectionAddToChatService"), m_p = class {
        constructor() {
          this._surfaces = new Set();
        }
        register(e) {
          return this._surfaces.add(e), en(() => this._surfaces.delete(e));
        }
        collectMention(e) {
          return this._findSelection(e)?.mention;
        }
        collectSelection(e) {
          const t = this._findSelection(e);
          return t && {
            mention: t.mention,
            insert: () => {
              t.surface.insertMention(t.mention), __t();
            }
          };
        }
        tryExecute(e) {
          const t = this.collectSelection(e);
          return t?.insert(), t !== void 0;
        }
        _findSelection(e) {
          const t = e.getSelection();
          if (!t || t.isCollapsed) return;
          let n;
          for (const r of this._surfaces) r.element.ownerDocument.defaultView === e && atb(t, r.element) && (!n || n.element.contains(r.element)) && (n = r);
          if (!n) return;
          const i = t.toString().trim();
          return i ? {
            surface: n,
            mention: n.createMention(i)
          } : void 0;
        }
      }, un(lpr, m_p, 1, 1);
    }
  }),
  ctb = W({
    "glassPendingPrompt.js"() {
      "use strict";

      I(), SF();
    }
  });
function ltb(e) {
  const t = Xvp(ua());
  if (t) return t;
  const n = e.get($f);
  return kR_(e.get(B8).getActiveAgentId(), i => {
    var r = [];
    try {
      const a = n.getAgent(i);
      if (a === void 0) return;
      const c = eHo(r, a);
      return a.composerDataHandle.data;
    } catch (a) {
      var s = a,
        o = !0;
    } finally {
      tHo(r, s, o);
    }
  });
}
function g_p(e, t) {
  var n = [];
  try {
    if (t === void 0) return;
    const s = e.getAgent(t);
    if (s === void 0) return;
    const o = eHo(n, s);
    return s.composerDataHandle;
  } catch (s) {
    var i = s,
      r = !0;
  } finally {
    tHo(n, i, r);
  }
}
function f_p(e) {
  const t = e.get($f),
    n = ltb(e),
    i = e.get(B8).getActiveAgentId();
  return g_p(t, n) ?? g_p(t, i !== n ? i : void 0) ?? t.getEmptyStateDraft().composerDataHandle;
}
function v_p(e) {
  return e.scheme === ft.file || e.scheme === ft.vscodeRemote;
}
function utb(e, t, n) {
  if (!v_p(e)) return;
  const i = _o(e),
    r = t.asRelativePath(e),
    s = t.asRelativePath(fl(e)),
    o = r || aR(e, !0, e.scheme !== ft.file);
  return {
    id: n,
    uuid: n,
    label: i,
    rawText: o,
    mentionType: "file",
    secondaryText: s || void 0,
    payload: {
      case: "fileSelection",
      uri: ape(e.toJSON())
    }
  };
}
function dtb(e, t) {
  if (!v_p(e)) return;
  const n = t.asRelativePath(e) || aR(e, !0, e.scheme !== ft.file),
    i = zn();
  return {
    id: i,
    uuid: i,
    label: _o(e),
    rawText: n,
    mentionType: "folder",
    secondaryText: n,
    payload: {
      case: "folderSelection",
      relativePath: n
    }
  };
}
function htb(e) {
  const t = OPh(e),
    n = zn();
  return {
    id: n,
    uuid: n,
    label: t.label,
    rawText: t.rawText,
    plainText: t.plainText,
    mentionType: "canvas",
    payload: t.payload
  };
}
function ptb({
  resource: e,
  title: t,
  terminalFilePath: n
}) {
  const i = t || "Terminal",
    r = zn();
  return {
    id: r,
    uuid: r,
    label: i,
    rawText: n || i,
    mentionType: "terminal",
    payload: {
      case: "terminalFile",
      uri: ape(e.toJSON()),
      text: i,
      terminalFilePath: n
    }
  };
}
function mtb(e, t) {
  if (e.get(iP).shouldBlockUriFromReading(t)) return;
  const n = e.get(ei),
    i = zn(),
    r = utb(t, n, i);
  if (!r) return;
  const s = f_p(e);
  FZt(OZt(e), [r]);
  try {
    e.get(UZ).addContext({
      composerHandle: s,
      contextType: "fileSelections",
      value: {
        uri: t,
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
function OZt(e) {
  return {
    composerEventService: e.get(Qy),
    cursorIgnoreService: e.get(iP),
    composerHandle: f_p(e)
  };
}
function gtb(e) {
  return {
    startLine: Math.min(e.range.selectionStartLineNumber, e.range.positionLineNumber),
    endLine: Math.max(e.range.selectionStartLineNumber, e.range.positionLineNumber)
  };
}
function ftb(e, t, n, i) {
  return typeof i == "string" && i.length > 0 && i.length <= S_p ? `
\`\`\`${e}:${t}:${n}
${i}
\`\`\`
` : `${e}:L${t}-L${n}`;
}
function vtb(e) {
  const t = e?.prUrl?.trim(),
    n = e?.branchName?.trim(),
    i = e?.commitSha?.trim(),
    r = [];
  return t ? r.push(`pr=${t}`) : n && r.push(`branch=${n}`), i && r.push(`commit=${i}`), r.filter(s => !/[\s`]/.test(s)).map(s => ` ${s}`).join("");
}
function _tb(e, t) {
  const n = e.split(/\r?\n/);
  let i = n;
  n.length > nHo && (i = n.slice(0, nHo), i.push("... diff truncated ..."));
  let r = i.join(`
`);
  return r.length > iHo && (r = r.slice(0, iHo) + `
... diff truncated ...`), `
\`\`\`diff${vtb(t)}
${r}
\`\`\`
`;
}
function __p(e) {
  const t = e.trim();
  return t.length <= rHo ? t : `${t.slice(0, rHo)}
... chat selection truncated ...`;
}
function b_p(e, t) {
  return `
\`\`\`chat_selection
agent_id: ${e}
selected_text:
${t}
\`\`\`
`;
}
function btb(e) {
  const t = zn(),
    n = __p(e.selectedText),
    i = e.labelName ?? "Chat selection";
  return {
    id: t,
    uuid: t,
    label: i,
    rawText: b_p(e.agentId, n),
    mentionType: "chat",
    secondaryText: "Selected text",
    payload: {
      case: "chatSelection",
      agentId: e.agentId,
      selectedText: n
    }
  };
}
function ytb(e) {
  return e.id === void 0 ? e.title : `${e.id}: ${e.title}`;
}
function Stb(e, t) {
  const n = zn(),
    i = t.id === void 0 ? t.title : `${t.id} ${t.title}`;
  return {
    id: n,
    uuid: n,
    label: i,
    secondaryText: i,
    rawText: b_p(e, __p(ytb(t))),
    mentionType: null,
    mentionTypeRaw: "reference",
    chipIcon: {
      name: Jeb(t.status)
    }
  };
}
function ktb(e, t, n) {
  FZt(e, [Stb(t, n)], {
    focusOptions: {
      focusMode: "instant"
    }
  });
}
function wtb(e) {
  const t = Ae.revive(e.uri),
    n = _o(t),
    i = aR(t, !0, t.scheme !== ft.file),
    {
      startLine: r,
      endLine: s
    } = gtb(e),
    o = e.uuid ?? zn(),
    a = e.labelName ?? n;
  return {
    id: o,
    uuid: o,
    label: a,
    rawText: ftb(i, r, s, e.rawText),
    mentionType: "code",
    secondaryText: r === s ? `L${r}` : `L${r}-${s}`,
    payload: {
      case: "codeSelection",
      uri: ape(e.uri),
      range: e.range,
      filePath: i,
      fileName: n
    }
  };
}
function Ctb(e) {
  const t = e.labelName ?? e.filePath.split(/[\\/]/).at(-1) ?? e.filePath,
    n = Math.min(e.startLine, e.endLine),
    i = Math.max(e.startLine, e.endLine),
    r = zn();
  return {
    id: r,
    uuid: r,
    label: t,
    rawText: _tb(e.diffText, e.source),
    mentionType: "code",
    secondaryText: n === i ? `L${n}` : `L${n}-${i}`,
    payload: e.payload
  };
}
function Ttb(e) {
  if (!(typeof e != "object" || e === null || !("kind" in e))) {
    if (e.kind === "subagent" && "agentId" in e && typeof e.agentId == "string" && e.agentId.trim().length > 0 && "name" in e && typeof e.name == "string") return {
      kind: "subagent",
      agentId: e.agentId,
      name: e.name
    };
    if (e.kind === "pull-request" && "prUrl" in e && typeof e.prUrl == "string" && e.prUrl.trim().length > 0) return {
      kind: "pull-request",
      prUrl: e.prUrl,
      status: "status" in e && pjh(e.status) ? e.status : void 0
    };
    if (e.kind === "link" && "url" in e && typeof e.url == "string" && e.url.trim().length > 0) return {
      kind: "link",
      url: e.url.trim(),
      label: "label" in e && typeof e.label == "string" ? e.label : void 0
    };
  }
}
function Etb(e) {
  switch (e.kind) {
    case "subagent":
      return Atb({
        agentId: e.agentId,
        name: e.name
      });
    case "pull-request":
      {
        const t = fTe(e.prUrl);
        return t === void 0 ? void 0 : t_p(t, e.status);
      }
    case "link":
      return n_p({
        url: e.url,
        label: e.label
      });
    default:
      return e;
  }
}
function y_p(e, t) {
  const n = Ttb(t);
  if (n === void 0) return;
  const i = Etb(n);
  i !== void 0 && FZt(OZt(e), [i], {
    focusOptions: {
      focusMode: "instant"
    }
  });
}
function FZt(e, t, n) {
  if (t.length === 0) return;
  const {
      composerEventService: i,
      composerHandle: r
    } = e,
    s = z$o(r.composerId) ?? K$o(r.composerId);
  if (s?.insertMentions) {
    n?.focusOptions && s.focus(n.focusOptions), s.insertMentions(t);
    return;
  }
  const o = r.data.text ?? "",
    a = pqv(r.data.richText, o, t);
  r.setData({
    text: vTe(a) ?? o,
    richText: a
  }), i.fireShouldForceText({
    composerId: r.composerId
  }), s && n?.focusOptions && s.focus(n.focusOptions);
}
function Itb(e, t) {
  const {
    composerEventService: n,
    composerHandle: i
  } = e;
  n.fireDidRequestAppendImages({
    composerId: i.composerId,
    files: t
  }), (z$o(i.composerId) ?? K$o(i.composerId))?.focus({
    focusMode: "instant"
  });
}
function xtb(e, t) {
  const {
      composerEventService: n,
      composerHandle: i
    } = e,
    r = z$o(i.composerId) ?? K$o(i.composerId);
  if (r?.insertText) {
    r.focus({
      focusMode: "instant"
    }), r.insertText(t);
    return;
  }
  const s = i.data.text ?? "",
    o = i.data.richText,
    a = mqv(o && Tte(o) ? o : JSON.stringify(Hzi(s)), t);
  i.setData({
    text: vTe(a) ?? s,
    richText: a
  }), n.fireShouldForceText({
    composerId: i.composerId
  }), r?.focus({
    focusMode: "instant"
  });
}
function Atb({
  agentId: e,
  name: t
}) {
  const n = t.trim() || "Agent";
  return {
    id: e,
    uuid: e,
    label: n,
    rawText: `subagent(${e},${n})`,
    mentionType: "subagent",
    mentionTypeRaw: "subagent"
  };
}
var Q$o,
  J$o,
  eHo,
  tHo,
  S_p,
  nHo,
  iHo,
  rHo,
  k_p,
  Rtb,
  sHo,
  Mtb,
  Dtb,
  oHo = W({
    "glassAddToChat.js"() {
      "use strict";

      I(), mi(), PM(), Jt(), Ui(), Qt(), eo(), hi(), Ls(), rr(), Gl(), di(), kd(), e_p(), zeb(), c_p(), Xeb(), Qeb(), gst(), eh(), N_(), QG(), Yw(), Il(), etb(), yye(), s$e(), FPh(), H2(), WI(), iT(), X$o(), oae(), EC(), SF(), rg(), nZt(), otb(), upr(), q$o(), HOh(), ctb(), Q$o = (e, t) => (t = Symbol[e]) ? t : Symbol.for("Symbol." + e), J$o = e => {
        throw TypeError(e);
      }, eHo = (e, t, n) => {
        if (t != null) {
          typeof t != "object" && typeof t != "function" && J$o("Object expected");
          var i, r;
          n && (i = t[Q$o("asyncDispose")]), i === void 0 && (i = t[Q$o("dispose")], n && (r = i)), typeof i != "function" && J$o("Object not disposable"), r && (i = function () {
            try {
              r.call(this);
            } catch (s) {
              return Promise.reject(s);
            }
          }), e.push([n, i, t]);
        } else n && e.push([n]);
        return t;
      }, tHo = (e, t, n) => {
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
      }, S_p = 1e3, nHo = 400, iHo = 12e4, rHo = 2e4, k_p = "data-project-notes-agent-id", Rtb = `[${k_p}]`, sHo = {
        BrowserPreview: "browserPreview",
        Canvas: "canvas"
      }, Mtb = {
        [sHo.BrowserPreview]: {
          fence: "browser_element",
          headerLines: ["The user selected this node in the browser preview."]
        },
        [sHo.Canvas]: {
          fence: "canvas_element",
          headerLines: ["The user selected this element in the rendered Cursor Canvas.", "Before doing anything else, if you have not already read the canvas skill, read and follow the Cursor Canvas skill at ~/.cursor/skills-cursor/canvas/SKILL.md.", "Use this selection to identify and update the corresponding React/canvas component in the canvas source file."],
          includeCanvasPath: !0
        }
      }, Dtb = Pe.object({
        id: Pe.string().optional(),
        title: Pe.string(),
        status: Pe.object({
          icon: Pe.string()
        })
      });
    }
  });
function Ptb(e) {
  return {
    button: e.button,
    altKey: e.altKey,
    ctrlKey: e.ctrlKey,
    metaKey: e.metaKey
  };
}
function w_p(e) {
  const t = e.button === 1;
  return {
    metaKey: e.metaKey || Di && t,
    ctrlKey: e.ctrlKey || !Di && t
  };
}
function Ltb(e, t) {
  if (t === void 0) return !1;
  const n = gTe(e);
  return n?.kind === "cloud" && n.view === void 0 && n.id === t;
}
function C_p({
  getHostAgentId: e,
  linkServices: t,
  openAgentFile: n,
  openFile: i,
  openArtifactVideo: r,
  sourceDocumentUri: s
}) {
  return {
    open(o, a) {
      const c = o.trim();
      if (r !== void 0 && $7n(c) && Feb(c)) {
        r(c);
        return;
      }
      const l = a.button === 1 || (Di ? a.metaKey : a.ctrlKey);
      if (!a.altKey && fTe(o) !== void 0) {
        yMo(t, o, w_p(a));
        return;
      }
      let u = !1;
      try {
        const p = Ae.parse(o);
        u = (p.scheme === ft.http || p.scheme === ft.https) && (l || Ltb(o, e?.()));
      } catch {
        return;
      }
      const h = a.altKey || l && !u;
      Geb({
        activation: {
          openExternal: u,
          openToSide: h
        },
        href: o,
        openAgentFile: n,
        openFile: i,
        openerService: t.openerService,
        sourceDocumentUri: s
      });
    }
  };
}
var T_p,
  G7n = W({
    "composerTranscriptLinkNavigation.js"() {
      "use strict";

      I(), hi(), qn(), Qt(), Il(), gH(), NZt(), z1t(), spr(), T_p = {
        button: 0,
        altKey: !1,
        ctrlKey: !1,
        metaKey: !1
      };
    }
  });
import { c as E_p } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useSyncExternalStore as I_p } from "./react-runtime/react/esm-index-production.js";
function j7n() {
  const e = E_p(5),
    t = qi(Xs);
  let n;
  e[0] !== t ? (n = s => (t.addLoginChangedListener(s), () => t.removeLoginChangedListener(s)), e[0] = t, e[1] = n) : n = e[1];
  let i, r;
  return e[2] !== t ? (i = () => t.getCurrentAuthId() ?? "", r = () => t.getCurrentAuthId() ?? "", e[2] = t, e[3] = i, e[4] = r) : (i = e[3], r = e[4]), I_p(n, i, r);
}
function x_p() {
  const e = E_p(5),
    t = qi(Xs);
  let n;
  e[0] !== t ? (n = s => {
    t.addLoginChangedListener(s);
    const o = t.onDidChangeTeamIds(s),
      a = t.onDidChangeActiveTeamId(s);
    return () => {
      t.removeLoginChangedListener(s), o.dispose(), a.dispose();
    };
  }, e[0] = t, e[1] = n) : n = e[1];
  let i, r;
  return e[2] !== t ? (i = () => t.getTeamId(), r = () => t.getTeamId(), e[2] = t, e[3] = i, e[4] = r) : (i = e[3], r = e[4]), I_p(n, i, r);
}
var dpr = W({
  "use-auth-id.react.js"() {
    "use strict";

    I(), wo(), Ec();
  }
});
import { useEffect as Ntb, useRef as A_p, useState as Otb } from "./react-runtime/react/esm-index-production.js";
function R_p(e) {
  const t = A_p(null),
    n = A_p(!0),
    [i] = Otb(() => {
      let r = e;
      const s = () => t.current ??= new bg(r);
      return {
        trigger: (o, a) => n.current ? s().trigger(o, a) : Promise.reject(new Ml()),
        isTriggered: () => t.current?.isTriggered() ?? !1,
        cancel: () => t.current?.cancel(),
        dispose: () => {
          t.current?.dispose(), t.current = null;
        },
        get defaultDelay() {
          return r;
        },
        set defaultDelay(o) {
          r = o, t.current && (t.current.defaultDelay = o);
        }
      };
    });
  return Ntb(() => (n.current = !0, () => {
    n.current = !1, t.current?.dispose(), t.current = null;
  }), []), i;
}
var M_p = W({
  "use-delayer.react.js"() {
    "use strict";

    I(), gn(), ii();
  }
});
function aHo(e, t) {
  const n = [e?.trim(), t?.trim()].filter(i => !!i && i.length > 0);
  return n.length === 0 ? "" : n.join(" ");
}
function Ftb(e) {
  return {
    displayName: aHo(e.firstName, e.lastName),
    pictureUrl: e.profilePictureUrl || void 0,
    teamName: e.teamName?.trim() ?? "",
    authId: e.authId?.trim() ?? "",
    email: e.email?.trim() ?? "",
    numericId: e.userId > 0 ? e.userId : void 0,
    hasActiveMobileSession: e.hasActiveMobileSession,
    createdAt: e.createdAt
  };
}
async function D_p(e, t) {
  if (e.getScopedDashboardProfile !== void 0) {
    const r = await e.getScopedDashboardProfile(t);
    return {
      displayName: aHo(r.firstName, r.lastName),
      pictureUrl: r.pictureUrl || void 0,
      teamName: r.teamName,
      authId: r.authId,
      email: r.email,
      numericId: r.numericId,
      hasActiveMobileSession: r.hasActiveMobileSession,
      createdAt: r.createdAt
    };
  }
  const i = await (await e.dashboardClient()).getMe(new oCt({
    includeMobileAppStatus: t?.includeMobileAppStatus === !0
  }));
  return Ftb(i);
}
async function P_p(e) {
  try {
    return await D_p(e);
  } catch {
    return hpr;
  }
}
function Btb(e) {
  const t = e.trim();
  if (t.length === 0) return "?";
  const n = t.split(/\s+/).filter(i => i.length > 0);
  if (n.length >= 2) {
    const i = n[0][0],
      r = n[n.length - 1][0];
    if (i !== void 0 && r !== void 0) return (i + r).toUpperCase();
  }
  return t.length >= 2 ? t.slice(0, 2).toUpperCase() : t.toUpperCase();
}
var hpr,
  V7n = W({
    "profileUtils.js"() {
      "use strict";

      I(), $u(), hpr = {
        displayName: "",
        pictureUrl: void 0,
        teamName: "",
        authId: "",
        email: "",
        numericId: void 0,
        hasActiveMobileSession: void 0,
        createdAt: void 0
      };
    }
  });
import { createContext as Utb, useCallback as L_p, useEffect as $tb, useRef as N_p, useState as Htb } from "./react-runtime/react/esm-index-production.js";
import { jsx as Wtb } from "./react-runtime/react/esm-jsx-runtime-production.js";
function O_p({
  children: e
}) {
  const t = qi(Xs),
    n = qi(Co),
    i = N_p(0),
    r = N_p(void 0),
    s = L_p((l, u) => {
      const h = u?.trim();
      if (h) return new gjt({
        id: l ?? 0,
        name: h
      });
    }, []),
    [o, a] = Htb(() => {
      const l = t.getTeamId(),
        u = t.getCachedTeam(),
        h = u !== void 0 && u.teamId === l ? new gjt({
          id: u.teamId,
          name: u.name
        }) : void 0;
      return {
        teamId: l,
        team: h
      };
    }),
    c = L_p(async () => {
      r.current?.abort(RCe("Team refresh superseded"));
      const l = new AbortController();
      r.current = l;
      const u = l.signal,
        h = t.getTeamId(),
        p = ++i.current,
        g = async () => {
          let f;
          try {
            const v = await t.getTeamName();
            if (u.aborted || i.current !== p) return;
            f = s(h, v);
          } catch {
            return;
          }
          f !== void 0 && a({
            teamId: h,
            team: f
          });
        };
      if (!t.isAuthenticated() || h === void 0) {
        a({
          teamId: h,
          team: void 0
        });
        return;
      }
      a(f => ({
        teamId: h,
        team: f.team?.id === h ? f.team : void 0
      }));
      try {
        const f = await t.getTeams({
          signal: u
        });
        if (u.aborted || i.current !== p) return;
        vKt(cTt.didLoadTeam);
        const v = f.find(b => b.id === h);
        if (v !== void 0) {
          a({
            teamId: h,
            team: v
          });
          return;
        }
        await g();
      } catch (f) {
        if (u.aborted || i.current !== p || $2(f)) return;
        await g();
      }
    }, [t, s]);
  return $tb(() => {
    c();
    const l = () => {
      c();
    };
    t.addLoginChangedListener(l), t.addSubscriptionChangedListener(l);
    const u = t.onDidChangeTeamIds(l),
      h = n.onChangeEffectManuallyDisposed({
        deps: [() => n.applicationUserPersistentStorage.aiSettings.teamId],
        onChange: l
      });
    return () => {
      t.removeLoginChangedListener(l), t.removeSubscriptionChangedListener(l), u.dispose(), h.dispose(), r.current?.abort(RCe("Team provider disposed"));
    };
  }, [t, n, c]), Wtb(ppr.Provider, {
    value: o,
    children: e
  });
}
var ppr,
  cHo = W({
    "team-context.react.js"() {
      "use strict";

      I(), $u(), ii(), Na(), Bv(), wo(), _Kt(), Ec(), ppr = Utb(null);
    }
  });
import { useContext as Gtb } from "./react-runtime/react/esm-index-production.js";
function F_p() {
  const e = Gtb(ppr);
  if (e === null) throw new Error("useTeam must be used within TeamProvider");
  return e;
}
var lHo = W({
  "use-team.react.js"() {
    "use strict";

    I(), cHo();
  }
});
import { c as jtb } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useSyncExternalStore as Vtb } from "./react-runtime/react/esm-index-production.js";
function B_p(e) {
  return "value" in e ? e.value : e.nonReactive();
}
function Mae(e) {
  const t = jtb(6);
  let n;
  t[0] !== e ? (n = s => {
    const o = e.event(s);
    return () => o.dispose();
  }, t[0] = e, t[1] = n) : n = t[1];
  let i;
  t[2] !== e ? (i = () => B_p(e), t[2] = e, t[3] = i) : i = t[3];
  let r;
  return t[4] !== e ? (r = () => B_p(e), t[4] = e, t[5] = r) : r = t[5], Vtb(n, i, r);
}
var yst = W({
  "use-listenable-property-value.react.js"() {
    "use strict";

    I();
  }
});
import { useEffect as U_p, useMemo as qtb, useRef as ztb, useState as Ktb } from "./react-runtime/react/esm-index-production.js";
function Ytb(e, t, n) {
  const i = qtb(() => e.getExperimentParamProperty(t, n), [e, t, n]);
  return Mae(i);
}
function Xtb(e, t, n) {
  const [i, r] = Ktb(null);
  return U_p(() => {
    if (t.length === 0) {
      r(null);
      return;
    }
    if (!n) return;
    let s = !1;
    const o = () => {
        !s && e.isInitializedForIdentity(t) && r(t);
      },
      a = e.onDidRefreshStatsigIdentity(o);
    return Promise.all([e.whenStartupRefreshComplete(), e.whenAuthChangeRefreshComplete()]).then(o), o(), () => {
      s = !0, a.dispose();
    };
  }, [e, t, n]), t.length > 0 && i === t;
}
function Ztb({
  experimentName: e,
  paramName: t,
  exposureIdentity: n
}) {
  return n === void 0 ? `${e}:${t}` : `${e}:${t}:${n}`;
}
function $_p(e, t, n, i, r) {
  const s = Ytb(e, t, n),
    o = ztb(new Set()),
    a = Ztb({
      experimentName: t,
      paramName: String(n),
      exposureIdentity: r
    });
  return U_p(() => {
    !i || o.current.has(a) || (o.current.add(a), e.getExperimentParam(t, n, {
      disableExposureLog: !1
    }));
  }, [e, t, n, a, i]), s;
}
function Qtb(e, t, n, i, r) {
  const s = $_p(e, t, n, i, r);
  return i && s === !0;
}
var uHo = W({
  "experimentReactHooks.js"() {
    "use strict";

    I(), yst();
  }
});
import { c as H_p } from "./react-runtime/react/esm-compiler-runtime-production.js";
import "./react-runtime/react/esm-index-production.js";
function F2e(e, t) {
  const n = H_p(4),
    i = qi(zr);
  let r;
  return n[0] !== e || n[1] !== i || n[2] !== t ? (r = i.getDynamicConfigParamProperty(e, t), n[0] = e, n[1] = i, n[2] = t, n[3] = r) : r = n[3], Mae(r);
}
function Jtb(e, t) {
  const n = H_p(4),
    i = qi(zr);
  let r;
  return n[0] !== i || n[1] !== e || n[2] !== t ? (r = i.getLayerParamProperty(e, t), n[0] = i, n[1] = e, n[2] = t, n[3] = r) : r = n[3], Mae(r);
}
function enb(e, t, n, i) {
  const r = qi(zr);
  return $_p(r, e, t, n, i);
}
var q7n = W({
  "use-experiment.react.js"() {
    "use strict";

    I(), tH(), uHo(), Ks(), yst(), Ec(), uHo();
  }
});
import { useMemo as tnb } from "./react-runtime/react/esm-index-production.js";
function W_p(e) {
  const t = qi(TUn),
    n = Mae(t.variant),
    i = Jtb("model_picker_experiments", "effort_first_compact_model_ids"),
    r = $up(n),
    s = tnb(() => Wup({
      active: r && !e.isRestrictedModelPicker,
      compactModelIds: i
    }), [i, r, e.isRestrictedModelPicker]);
  return {
    isEffortFirstActive: r,
    presentation: s
  };
}
var G_p = W({
    "use-effort-first-model-picker-presentation.react.js"() {
      "use strict";

      I(), nIe(), lcr(), q7n(), yst(), Ec();
    }
  }),
  nnb = W({
    "spinningLoader.css"() {}
  });
function Sst(e) {
  const t = He(() => {
    const n = e.size ?? 16,
      i = n * .875,
      r = i / 2,
      s = i * .25,
      o = i * .417,
      a = n * .075,
      c = e.startRadius ?? s,
      l = e.endRadius ?? o,
      u = [],
      h = e.spinSpeed === "none";
    for (let g = 0; g < 8; g++) {
      const f = g * 45 - 90,
        v = f * Math.PI / 180,
        b = Math.cos(v),
        y = Math.sin(v);
      let w;
      switch (e.spinSpeed) {
        case "slow":
          w = g * .3;
          break;
        case "fast":
          w = g * .125;
          break;
        case "very-fast":
          w = g * .06;
          break;
        case "none":
          w = 0;
          break;
        case "regular":
        default:
          w = g * .2;
          break;
      }
      u.push({
        index: g,
        angle: f,
        x1: r + b * c,
        y1: r + y * c,
        x2: r + b * l,
        y2: r + y * l,
        animationDelay: `${w}s`,
        opacity: h ? 1 : void 0
      });
    }
    let p;
    switch (e.spinSpeed) {
      case "slow":
        p = "spin-slow";
        break;
      case "fast":
        p = "spin-fast";
        break;
      case "very-fast":
        p = "spin-very-fast";
        break;
      case "none":
        p = "spin-none";
        break;
      case "regular":
      default:
        p = "";
        break;
    }
    return {
      size: n,
      svgSize: i,
      strokeWidth: a,
      lines: u,
      speedClass: p
    };
  });
  return (() => {
    var n = j_p(),
      i = n.firstChild;
    return Fe(i, _e(Nm, {
      get each() {
        return t().lines;
      },
      children: r => (() => {
        var s = V_p();
        return Dn(o => {
          var a = r.x1,
            c = r.y1,
            l = r.x2,
            u = r.y2,
            h = t().strokeWidth,
            p = `spinner-line ${t().speedClass}`,
            g = r.animationDelay,
            f = r.opacity;
          return a !== o.e && Bs(s, "x1", o.e = a), c !== o.t && Bs(s, "y1", o.t = c), l !== o.a && Bs(s, "x2", o.a = l), u !== o.o && Bs(s, "y2", o.o = u), h !== o.i && Bs(s, "stroke-width", o.i = h), p !== o.n && Bs(s, "class", o.n = p), g !== o.s && ((o.s = g) != null ? s.style.setProperty("animation-delay", g) : s.style.removeProperty("animation-delay")), f !== o.h && ((o.h = f) != null ? s.style.setProperty("opacity", f) : s.style.removeProperty("opacity")), o;
        }, {
          e: void 0,
          t: void 0,
          a: void 0,
          o: void 0,
          i: void 0,
          n: void 0,
          s: void 0,
          h: void 0
        }), s;
      })()
    })), Dn(r => {
      var s = `spinning-loader ${e.class ?? ""}`,
        o = {
          ...e.style,
          width: `${t().size}px`,
          height: `${t().size}px`,
          color: e.color
        },
        a = t().svgSize,
        c = t().svgSize,
        l = `0 0 ${t().svgSize} ${t().svgSize}`;
      return s !== r.e && Ki(n, r.e = s), r.t = Oa(n, o, r.t), a !== r.a && Bs(i, "width", r.a = a), c !== r.o && Bs(i, "height", r.o = c), l !== r.i && Bs(i, "viewBox", r.i = l), r;
    }, {
      e: void 0,
      t: void 0,
      a: void 0,
      o: void 0,
      i: void 0
    }), n;
  })();
}
var j_p,
  V_p,
  iIt = W({
    "spinningLoader.js"() {
      "use strict";

      I(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), ti(), nnb(), j_p = Et("<div><svg fill=none xmlns=http://www.w3.org/2000/svg>"), V_p = Et("<svg><line stroke=currentColor stroke-linecap=round></svg>", !1, !0, !1);
    }
  }),
  mpr,
  inb = W({
    "composerMultiDiffContentProvider.js"() {
      "use strict";

      I(), El(), Gl(), mpr = class {
        constructor(e, t, n) {
          this.contents = e, this.languageService = t, this.modelService = n;
        }
        async provideTextContent(e) {
          const t = this.modelService.getModel(e);
          if (t && !t.isDisposed()) return t.setValue(this.contents), t;
          let n = this.languageService.guessLanguageIdByFilepathOrFirstLine(e);
          return n && !n.startsWith("worktree-") && (n = "worktree-" + n), this.modelService.createModel(this.contents, this.languageService.createById(n), e, !1, !1, !1);
        }
      }, mpr = re([C(1, gc), C(2, yc)], mpr);
    }
  }),
  rnb = W({
    "bugbotViewZone.css"() {}
  });
function dHo(e) {
  return e._store?.isDisposed === !0;
}
function q_p(e, t, n) {
  return e === t && !n && !dHo(t);
}
var hHo = W({
  "reviewChangesEditorLifetime.js"() {
    "use strict";

    I();
  }
});
function snb(e) {
  const t = [e.id, e.title ?? "", e.description ?? "", e.source ?? ""],
    n = e.metadata;
  if (n) {
    n.avatarUrl && t.push(String(n.avatarUrl)), n.createdAt && t.push(String(n.createdAt));
    const i = n.threadComments;
    if (i) {
      t.push(`threadCount:${i.length}`);
      for (const r of i) t.push(r.id ?? ""), t.push(r.authorLogin ?? ""), t.push(r.avatarUrl ?? ""), t.push(r.body ?? ""), t.push(r.createdAt ?? "");
    }
  }
  if (e.actions) for (const i of e.actions) t.push(`action:${i.id}:${i.label}:${i.pressed ?? !1}`);
  return t.join("|");
}
function onb(e) {
  const t = [];
  for (const n of e) for (const i of n.locations) t.includes(i.startLine) || t.push(i.startLine);
  return t;
}
function gpr(e, t) {
  if (e.length === 0 || t === 0) return [];
  const n = [];
  for (const o of e) {
    const a = Math.max(1, o - pHo),
      c = Math.min(t, o + pHo);
    n.push({
      start: a,
      end: c
    });
  }
  n.sort((o, a) => o.start - a.start);
  const i = [];
  for (const o of n) if (i.length === 0) i.push(o);else {
    const a = i[i.length - 1];
    o.start <= a.end + 1 ? a.end = Math.max(a.end, o.end) : i.push(o);
  }
  const r = [];
  let s = 1;
  for (const o of i) s < o.start && r.push({
    startLineNumber: s,
    startColumn: 1,
    endLineNumber: o.start - 1,
    endColumn: 1
  }), s = o.end + 1;
  return s <= t && r.push({
    startLineNumber: s,
    startColumn: 1,
    endLineNumber: t,
    endColumn: 1
  }), r;
}