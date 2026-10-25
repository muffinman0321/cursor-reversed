function bY0(t) {
  return {
    startLine: Math.min(t.range.selectionStartLineNumber, t.range.positionLineNumber),
    endLine: Math.max(t.range.selectionStartLineNumber, t.range.positionLineNumber)
  };
}
function yY0(t, e, n, i) {
  return typeof i == "string" && i.length > 0 && i.length <= pYg ? `
\`\`\`${t}:${e}:${n}
${i}
\`\`\`
` : `${t}:L${e}-L${n}`;
}
function SY0(t) {
  const e = t?.prUrl?.trim(),
    n = t?.branchName?.trim(),
    i = t?.commitSha?.trim(),
    r = [];
  return e ? r.push(`pr=${e}`) : n && r.push(`branch=${n}`), i && r.push(`commit=${i}`), r.filter(s => !/[\s`]/.test(s)).map(s => ` ${s}`).join("");
}
function kY0(t, e) {
  const n = t.split(/\r?\n/);
  let i = n;
  n.length > KUl && (i = n.slice(0, KUl), i.push("... diff truncated ..."));
  let r = i.join(`
`);
  return r.length > YUl && (r = r.slice(0, YUl) + `
... diff truncated ...`), `
\`\`\`diff${SY0(e)}
${r}
\`\`\`
`;
}
function wY0(t, e) {
  let n = e;
  return n.length > XUl && (n = n.slice(0, XUl) + `
... markdown selection truncated ...`), `
\`\`\`markdown:${t}
${n}
\`\`\`
`;
}
function rYg(t) {
  const e = t.trim();
  return e.length <= kut ? e : `${e.slice(0, kut)}
... chat selection truncated ...`;
}
function sYg(t, e) {
  return `
\`\`\`chat_selection
agent_id: ${t}
selected_text:
${e}
\`\`\`
`;
}
function WUl(t) {
  const e = xi(),
    n = rYg(t.selectedText),
    i = t.labelName ?? "Chat selection";
  return {
    id: e,
    uuid: e,
    label: i,
    rawText: sYg(t.agentId, n),
    mentionType: "chat",
    secondaryText: "Selected text",
    payload: {
      case: "chatSelection",
      agentId: t.agentId,
      selectedText: n
    }
  };
}
function CY0(t, {
  agentId: e,
  selectedText: n
}) {
  var i = [];
  try {
    const o = t.agentRepositoryService.getAgent(e);
    if (!o) return;
    const a = AEs(i, o);
    return WUl({
      agentId: e,
      labelName: o.header.name?.value ?? void 0,
      selectedText: n
    });
  } catch (o) {
    var r = o,
      s = !0;
  } finally {
    REs(i, r, s);
  }
}
function TY0(t) {
  return t.id === void 0 ? t.title : `${t.id}: ${t.title}`;
}
function oYg(t, e) {
  const n = xi(),
    i = e.id === void 0 ? e.title : `${e.id} ${e.title}`;
  return {
    id: n,
    uuid: n,
    label: i,
    secondaryText: i,
    rawText: sYg(t, rYg(TY0(e))),
    mentionType: null,
    mentionTypeRaw: "reference",
    chipIcon: {
      name: _Es(e.status)
    }
  };
}
function aYg(t, e, n) {
  CBe(t, [oYg(e, n)], {
    focusOptions: {
      focusMode: "instant"
    }
  });
}
function EY0(t) {
  return JSON.stringify({
    id: t.id,
    title: t.title,
    status: {
      icon: t.status.icon
    }
  });
}
function IY0(t) {
  if (t) try {
    const e = fYg.safeParse(JSON.parse(t));
    if (!e.success) return;
    const {
      id: n,
      title: i,
      status: r
    } = e.data;
    return {
      id: n,
      title: i,
      status: r
    };
  } catch {
    return;
  }
}
function xY0(t) {
  const e = al(),
    n = e.getSelection(),
    i = FUl(n?.anchorNode ?? null)?.closest(ZUl),
    r = n?.toString().trim() ?? "";
  if (n && i && r && BUl(n, i)) return AY0(t, i, r);
  const s = e.document.activeElement?.closest(`[${MEs}]`),
    o = s?.closest(ZUl)?.getAttribute(A6i),
    a = IY0(s?.getAttribute(MEs) ?? null);
  if (!(!o || !a)) return oYg(o, a);
}
function AY0(t, e, n) {
  const i = e.getAttribute(A6i);
  if (!(!i || !n)) return CY0(t, {
    agentId: i,
    selectedText: n
  });
}
function IEs(t) {
  const e = st.revive(t.uri),
    n = Ta(e),
    i = iR(e, !0, e.scheme !== Mt.file),
    {
      startLine: r,
      endLine: s
    } = bY0(t),
    o = t.uuid ?? xi(),
    a = t.labelName ?? n;
  return {
    id: o,
    uuid: o,
    label: a,
    rawText: yY0(i, r, s, t.rawText),
    mentionType: "code",
    secondaryText: r === s ? `L${r}` : `L${r}-${s}`,
    payload: {
      case: "codeSelection",
      uri: EV(t.uri),
      range: t.range,
      filePath: i,
      fileName: n
    }
  };
}
function lYg(t, e, n) {
  if (!EEs(t)) return;
  const i = Ta(t),
    r = iR(t, !0, t.scheme !== Mt.file);
  return {
    id: n,
    uuid: n,
    label: i,
    rawText: wY0(r, e),
    mentionType: "code",
    secondaryText: "Markdown preview",
    payload: {
      case: "fileSelection",
      uri: EV(t.toJSON())
    }
  };
}
function cYg(t) {
  const e = t.labelName ?? t.filePath.split(/[\\/]/).at(-1) ?? t.filePath,
    n = Math.min(t.startLine, t.endLine),
    i = Math.max(t.startLine, t.endLine),
    r = xi();
  return {
    id: r,
    uuid: r,
    label: e,
    rawText: kY0(t.diffText, t.source),
    mentionType: "code",
    secondaryText: n === i ? `L${n}` : `L${n}-${i}`,
    payload: t.payload
  };
}
function uYg({
  cursorIgnoreService: t,
  fileUri: e,
  filePath: n,
  labelName: i,
  startLine: r,
  endLine: s,
  diffText: o,
  payload: a,
  source: l,
  clearSelection: c
}) {
  if (e && t.shouldBlockUriFromReading(e)) return c(), [];
  const u = cYg({
    filePath: n,
    labelName: i,
    startLine: r,
    endLine: s,
    diffText: o,
    payload: a,
    source: l
  });
  return c(), [u];
}
function RY0(t) {
  if (!(typeof t != "object" || t === null || !("kind" in t))) {
    if (t.kind === "subagent" && "agentId" in t && typeof t.agentId == "string" && t.agentId.trim().length > 0 && "name" in t && typeof t.name == "string") return {
      kind: "subagent",
      agentId: t.agentId,
      name: t.name
    };
    if (t.kind === "pull-request" && "prUrl" in t && typeof t.prUrl == "string" && t.prUrl.trim().length > 0) return {
      kind: "pull-request",
      prUrl: t.prUrl,
      status: "status" in t && gkl(t.status) ? t.status : void 0
    };
    if (t.kind === "link" && "url" in t && typeof t.url == "string" && t.url.trim().length > 0) return {
      kind: "link",
      url: t.url.trim(),
      label: "label" in t && typeof t.label == "string" ? t.label : void 0
    };
  }
}
function PY0(t) {
  switch (t.kind) {
    case "subagent":
      return hYg({
        agentId: t.agentId,
        name: t.name
      });
    case "pull-request":
      {
        const e = vCe(t.prUrl);
        return e === void 0 ? void 0 : _Kg(e, t.status);
      }
    case "link":
      return bKg({
        url: t.url,
        label: t.label
      });
    default:
      return t;
  }
}
function GUl(t, e) {
  const n = RY0(e);
  if (n === void 0) return;
  const i = PY0(n);
  i !== void 0 && CBe(BZt(t), [i], {
    focusOptions: {
      focusMode: "instant"
    }
  });
}
function CBe(t, e, n) {
  if (e.length === 0) return;
  const {
      composerEventService: i,
      composerHandle: r
    } = t,
    s = y6i(r.composerId) ?? but(r.composerId);
  if (s?.insertMentions) {
    n?.focusOptions && s.focus(n.focusOptions), s.insertMentions(e);
    return;
  }
  const o = r.data.text ?? "",
    a = kts(r.data.richText, o, e);
  r.setData({
    text: dX(a) ?? o,
    richText: a
  }), i.fireShouldForceText({
    composerId: r.composerId
  }), s && n?.focusOptions && s.focus(n.focusOptions);
}
function MY0(t, e) {
  const {
    composerEventService: n,
    composerHandle: i
  } = t;
  n.fireDidRequestAppendImages({
    composerId: i.composerId,
    files: e
  }), (y6i(i.composerId) ?? but(i.composerId))?.focus({
    focusMode: "instant"
  });
}
function DY0(t, e) {
  const {
      composerEventService: n,
      composerHandle: i
    } = t,
    r = y6i(i.composerId) ?? but(i.composerId);
  if (r?.insertText) {
    r.focus({
      focusMode: "instant"
    }), r.insertText(e);
    return;
  }
  const s = i.data.text ?? "",
    o = i.data.richText,
    a = Rzm(o && lG(o) ? o : JSON.stringify(bts(s)), e);
  i.setData({
    text: dX(a) ?? s,
    richText: a
  }), n.fireShouldForceText({
    composerId: i.composerId
  }), r?.focus({
    focusMode: "instant"
  });
}
async function dYg(t, e) {
  const n = await yEs(t, {
    instanceId: e
  });
  if (!n?.range) return;
  const i = st.revive(n.uri);
  if (i.scheme !== Mt.vscodeTerminal) return;
  const r = await t.getTerminalFileUriFromResource(i),
    o = (e !== void 0 ? t.getInstanceFromId(e) : t.getInstanceFromResource?.(i) ?? t.getActiveInstance())?.title ?? "Terminal";
  return {
    ...n,
    labelName: o,
    uri: r,
    range: {
      ...n.range,
      selectionStartLineNumber: n.range.selectionStartLineNumber + P9e,
      positionLineNumber: n.range.positionLineNumber + P9e
    }
  };
}
function qUl(t, e) {
  const n = [];
  for (const i of e) {
    const r = st.revive(i.uri);
    if (t.shouldBlockUriFromReading(r)) continue;
    const s = i.uuid ?? xi(),
      o = {
        ...i,
        uuid: s
      };
    n.push(IEs(o));
  }
  return n;
}
function NY0(t, e, n) {
  const i = xi(),
    r = t.title.length > QUl ? `${t.title.slice(0, QUl - 1)}\u2026` : t.title,
    s = t.line === void 0 ? n : `${n}:L${t.line}`;
  return {
    id: i,
    uuid: i,
    label: r,
    rawText: `${s} project board task (id: ${t.cardId}): ${t.title}`,
    mentionType: "code",
    secondaryText: t.line === void 0 ? "Project board" : `L${t.line}`,
    payload: t.line === void 0 ? {
      case: "fileSelection",
      uri: EV(e.toJSON())
    } : {
      case: "codeSelection",
      uri: EV(e.toJSON()),
      range: {
        selectionStartLineNumber: t.line,
        positionLineNumber: t.line
      },
      filePath: n,
      fileName: Ta(e)
    }
  };
}
function LY0(t, e, n) {
  const i = xi();
  let s = t.map(o => `${o.line === void 0 ? "" : `L${o.line} `}(id: ${o.cardId}): ${o.title}`).join(`
`);
  return s.length > kut && (s = s.slice(0, kut) + `
... project tasks truncated ...`), {
    id: i,
    uuid: i,
    label: `${t.length} board tasks`,
    rawText: `
\`\`\`project_tasks:${n}
${s}
\`\`\`
`,
    mentionType: "code",
    secondaryText: Ta(e),
    payload: {
      case: "fileSelection",
      uri: EV(e.toJSON())
    }
  };
}
function OY0(t, e, n, i) {
  if (t !== "file" || !e) return [];
  const r = Gdi();
  if (r.length === 0) return [];
  const o = [...al().document.querySelectorAll('[data-component="file-tab-markdown-preview"]')].find(h => Vc(h) && h.dataset.filePath === e);
  if (!o) return [];
  const a = st.parse(e);
  if (!EEs(a)) return [];
  if (n.shouldBlockUriFromReading(a)) return Y6e(), [];
  const l = i.getModel(a),
    c = h => {
      const p = l?.findMatches(`^\\s*-\\s*id:\\s*${NI(h)}\\s*$`, !1, !0, !1, null, !1, 2) ?? [];
      return p.length === 1 ? p[0].range.startLineNumber : void 0;
    },
    u = r.flatMap(({
      boardId: h,
      cardId: p
    }) => {
      const f = o.querySelectorAll(`[${Eit}="${CSS.escape(h)}"][data-project-card-id="${CSS.escape(p)}"][${LUt}]`),
        g = f.length === 1 ? f[0] : null;
      return Vc(g) ? [{
        cardId: p,
        title: g.getAttribute(o1n) || p,
        line: c(p)
      }] : [];
    });
  if (u.length === 0) return [];
  const d = iR(a, !0, a.scheme !== Mt.file);
  return u.length > PEs ? [LY0(u, a, d)] : u.map(h => NY0(h, a, d));
}
function FY0(t, e) {
  const n = xi(),
    i = NZt(e) ?? "Pull request";
  return {
    id: n,
    uuid: n,
    label: e,
    rawText: `
Pull request: ${i}
${t}
`,
    mentionType: "file",
    secondaryText: "Pull request",
    payload: cjr({
      element: "pull-request",
      xpath: "",
      textContent: e,
      extra: JSON.stringify({
        prUrl: t
      })
    })
  };
}
function BY0(t) {
  const e = xi();
  let i = t.map(({
    prUrl: r,
    title: s
  }) => `Pull request: ${NZt(s) ?? "Pull request"}
${r}`).join(`
`);
  return i.length > kut && (i = i.slice(0, kut) + `
... pull requests truncated ...`), {
    id: e,
    uuid: e,
    label: `${t.length} pull requests`,
    rawText: `
\`\`\`pull_requests
${i}
\`\`\`
`,
    mentionType: "file",
    secondaryText: "Pull requests"
  };
}
function UY0(t) {
  if (t !== "context") return [];
  const e = Gdi();
  if (e.length === 0) return [];
  const n = al().document.querySelectorAll('[data-component="project-prs-surface"]'),
    i = e.flatMap(({
      boardId: r,
      cardId: s
    }) => {
      const o = `[${Eit}="${CSS.escape(r)}"][data-project-card-id="${CSS.escape(s)}"][${LUt}]`,
        a = [...n].flatMap(d => [...d.querySelectorAll(o)]);
      if (a.length !== 1) return [];
      const l = a[0],
        c = vCe(l.getAttribute(qdi) ?? "");
      if (c === void 0) return [];
      const u = l.getAttribute(o1n)?.trim() || "Pull request";
      return [{
        prUrl: c,
        title: u
      }];
    });
  return i.length > PEs ? [BY0(i)] : i.map(({
    prUrl: r,
    title: s
  }) => FY0(r, s));
}
function hYg({
  agentId: t,
  name: e
}) {
  const n = e.trim() || "Agent";
  return {
    id: t,
    uuid: t,
    label: n,
    rawText: `subagent(${t},${n})`,
    mentionType: "subagent",
    mentionTypeRaw: "subagent"
  };
}
function jY0(t) {
  const e = xi();
  let i = t.map(({
    agentId: r,
    name: s
  }) => {
    const o = s.replace(/[\r\n\u0085\u2028\u2029]+/g, " ").replace(/\s+/g, " ").trim() || "Agent";
    return `agent_id=${r}
agent_name=${o}`;
  }).join(`

`);
  return i.length > kut && (i = i.slice(0, kut) + `
... project agents truncated ...`), {
    id: e,
    uuid: e,
    label: `${t.length} agents`,
    rawText: `
\`\`\`project_agents
${i}
\`\`\`
`,
    mentionType: "code",
    secondaryText: "Project agents"
  };
}
function $Y0(t) {
  if (t !== "context") return [];
  const e = Gdi();
  if (e.length === 0) return [];
  const n = al().document.querySelectorAll('[data-component="project-agents-surface"]'),
    i = new Set(),
    r = e.flatMap(({
      boardId: s,
      cardId: o
    }) => {
      const a = `[${Eit}="${CSS.escape(s)}"][data-project-card-id="${CSS.escape(o)}"][${LUt}]`,
        l = [...n].flatMap(h => [...h.querySelectorAll(a)]);
      if (l.length !== 1) return [];
      const c = l[0],
        u = c.getAttribute(qdi)?.trim() ?? "";
      if (u.length === 0 || i.has(u)) return [];
      i.add(u);
      const d = c.getAttribute(o1n)?.trim() || "Agent";
      return [{
        agentId: u,
        name: d
      }];
    });
  return r.length > PEs ? [jY0(r)] : r.map(({
    agentId: s,
    name: o
  }) => hYg({
    agentId: s,
    name: o
  }));
}
function HY0(t, e, n) {
  const i = al().getSelection(),
    r = i?.toString();
  if (!r?.trim()) return;
  const s = i?.anchorNode instanceof Element ? i.anchorNode : i?.anchorNode?.parentElement,
    o = i?.focusNode instanceof Element ? i.focusNode : i?.focusNode?.parentElement,
    a = '[data-component="file-tab-markdown-preview"], [data-component="project-notes-markdown-preview"]',
    l = s?.closest(a),
    c = o?.closest(a);
  if (!l || !c || l !== c) return;
  const u = l.getAttribute("data-component") === "file-tab-markdown-preview",
    d = Vc(l) ? l.dataset.filePath : void 0;
  if (!d || u && (t !== "file" || d !== e)) return;
  const h = st.parse(d);
  if (!n.shouldBlockUriFromReading(h)) return lYg(h, r, xi());
}
async function xEs(t, e) {
  const {
      terminalService: n,
      cursorIgnoreService: i
    } = t,
    r = XKg(e),
    s = QKg(e),
    o = sY0(e);
  if (s) {
    if (!o) return [];
    let T;
    try {
      T = st.from(o.uri, !0);
    } catch {
      return [];
    }
    const I = o.text.trim();
    if (!I || i.shouldBlockUriFromReading(T)) return [];
    const A = lYg(T, I, xi());
    return A ? [A] : [];
  }
  const a = ZKg(e),
    l = HUl(t.tabPersistenceService, e),
    c = l?.activeTab.kind,
    u = l ? bx0(l.activeTab) : void 0;
  if (a !== void 0) {
    const T = await dYg(n, a);
    return T ? qUl(i, [T]) : [];
  }
  const d = (n.getActiveInstance()?.hasFocus ?? !1) || c === "terminal";
  if (!r) {
    const T = t.chatSelectionAddToChatService.collectMention(al());
    if (T) return [T];
  }
  if (d) {
    const T = await dYg(n);
    return T ? qUl(i, [T]) : [];
  }
  if (c === "diff" || c === "pr") {
    const T = t.diffSelectionAddToChatService.collectMentions();
    if (T.length > 0) return [...T];
  }
  const h = xY0(t);
  if (h) return [h];
  const p = HY0(c, u, i);
  if (p) return [p];
  const f = UY0(c);
  if (f.length > 0) return f;
  const g = $Y0(c);
  if (g.length > 0) return g;
  const _ = OY0(c, u, i, t.modelService);
  if (_.length > 0) return _;
  const {
      aiService: b,
      codeEditorService: y
    } = t,
    S = pY0(t, e);
  if (!S) return [];
  let k = [];
  if (r) {
    const T = await SMr(b, r, S);
    k = T ? [T] : [];
  } else if (k = await Cfh(b, y, S), k.length === 0) {
    const T = await SMr(b, void 0, S);
    k = T ? [T] : [];
  }
  return k.length === 0 ? [] : qUl(i, k);
}
async function WY0(t, e) {
  const n = jUl(t),
    i = ZKg(e),
    r = HUl(n.tabPersistenceService, e)?.activeTab.kind,
    s = QKg(e);
  if (!s && i === void 0 && (r === "diff" || r === "pr") && n.diffSelectionAddToChatService.tryExecute() || !s && i === void 0 && !XKg(e) && n.chatSelectionAddToChatService.tryExecute(al())) return;
  const o = BZt(t);
  let a;
  try {
    a = t.get(Uy);
  } catch {
    a = void 0;
  }
  const l = {
      handle: o.composerHandle,
      views: a
    },
    c = await xEs(n, e);
  if (c.length > 0) {
    CBe(o, c, {
      focusOptions: {
        focusMode: "instant"
      }
    }), Y6e();
    return;
  }
  fY0(l.handle, l.views), but(o.composerHandle.composerId)?.focus({
    focusMode: "instant"
  });
}
var zUl,
  VUl,
  AEs,
  REs,
  pYg,
  KUl,
  YUl,
  XUl,
  QUl,
  PEs,
  kut,
  A6i,
  MEs,
  ZUl,
  JUl,
  ejl,
  DEs,
  tjl,
  xLn,
  mYg,
  fYg,
  Zie = L({
    "glassAddToChat.js"() {
      "use strict";

      E(), Rt(), Ng(), qn(), Rr(), Sn(), ta(), Yi(), Da(), Js(), Ep(), wr(), lf(), nce(), vKg(), TKg(), EKg(), IKg(), Act(), jc(), ul(), gv(), zd(), zo(), bEs(), i7(), N4e(), DIf(), x2(), C2(), BT(), wUl(), Zpe(), iS(), KI(), xv(), $Xt(), Sut(), sRt(), nRt(), BKt(), TEs(), zUl = (t, e) => (e = Symbol[t]) ? e : Symbol.for("Symbol." + t), VUl = t => {
        throw TypeError(t);
      }, AEs = (t, e, n) => {
        if (e != null) {
          typeof e != "object" && typeof e != "function" && VUl("Object expected");
          var i, r;
          n && (i = e[zUl("asyncDispose")]), i === void 0 && (i = e[zUl("dispose")], n && (r = i)), typeof i != "function" && VUl("Object not disposable"), r && (i = function () {
            try {
              r.call(this);
            } catch (s) {
              return Promise.reject(s);
            }
          }), t.push([n, i, e]);
        } else n && t.push([n]);
        return e;
      }, REs = (t, e, n) => {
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
      }, pYg = 1e3, KUl = 400, YUl = 12e4, XUl = 1e3, QUl = 40, PEs = 16, kut = 2e4, A6i = "data-project-notes-agent-id", MEs = "data-project-task-chat", ZUl = `[${A6i}]`, JUl = 400, ejl = 120, DEs = 18, tjl = 48e3, xLn = {
        BrowserPreview: "browserPreview",
        Canvas: "canvas"
      }, mYg = {
        [xLn.BrowserPreview]: {
          fence: "browser_element",
          headerLines: ["The user selected this node in the browser preview."]
        },
        [xLn.Canvas]: {
          fence: "canvas_element",
          headerLines: ["The user selected this element in the rendered Cursor Canvas.", "Before doing anything else, if you have not already read the canvas skill, read and follow the Cursor Canvas skill at ~/.cursor/skills-cursor/canvas/SKILL.md.", "Use this selection to identify and update the corresponding React/canvas component in the canvas source file."],
          includeCanvasPath: !0
        }
      }, fYg = Ge.object({
        id: Ge.string().optional(),
        title: Ge.string(),
        status: Ge.object({
          icon: Ge.string()
        })
      });
    }
  });
function GY0(t, e) {
  const n = t.trim();
  if (n === "" || n.startsWith("#")) return;
  const i = YRn(n);
  if (i !== void 0) return {
    kind: "agent",
    agentId: i.id,
    linkText: e.linkText
  };
  if (n.startsWith(`${Mt.cursorAgent}:`)) {
    const a = RKt(st.parse(n));
    if (!(a.kind === "agent-link" && a.target.kind === "project" && a.target.taskId !== void 0)) return;
    const c = a.target.agentId ?? e.hostAgentId;
    return c === void 0 ? void 0 : {
      kind: "projectTask",
      taskId: a.target.taskId,
      projectAgentId: c,
      linkText: e.linkText
    };
  }
  const r = vCe(n);
  if (r !== void 0) return {
    kind: "pullRequest",
    prUrl: r
  };
  const s = Mes(n);
  if (s !== void 0) return {
    kind: "cloudCanvas",
    address: `${s.storeId}/${s.canvasId}`,
    href: n,
    linkText: e.linkText
  };
  const o = URL.parse(n)?.protocol.slice(0, -1).toLowerCase();
  if (!(o !== void 0 && bYg.has(o))) return {
    kind: "link",
    href: n,
    linkText: e.linkText
  };
}
async function oRt(t, e) {
  switch (t.kind) {
    case "pullRequest":
      e.invokeFunction(n => {
        const i = n.get(xle).getLifecycle(t.prUrl);
        GUl(n, {
          kind: "pull-request",
          prUrl: t.prUrl,
          status: "status" in i ? i.status : void 0
        });
      });
      return;
    case "agent":
      e.invokeFunction(n => {
        GUl(n, {
          kind: "subagent",
          agentId: t.agentId,
          name: zY0(n, t.agentId) ?? (t.linkText || "Agent")
        });
      });
      return;
    case "projectTask":
      {
        const n = await e.invokeFunction(i => i.get(sr).executeCommand($Af, {
          agentId: t.projectAgentId,
          taskId: t.taskId
        })).catch(() => {});
        e.invokeFunction(i => aYg(BZt(i), n?.projectAgentId ?? t.projectAgentId, n?.task ?? qY0(t)));
        return;
      }
    case "cloudCanvas":
      {
        const n = await e.invokeFunction(i => i.get(TEt).findCloudCanvas(t.address));
        if (n === void 0) return oRt({
          kind: "link",
          href: t.href,
          linkText: t.linkText
        }, e);
        e.invokeFunction(i => ALn(i, vY0(n)));
        return;
      }
    case "file":
      await VY0(t.uri, t.range, e);
      return;
    case "terminal":
      {
        const n = await e.invokeFunction(i => i.get(uy)).getTerminalFilePathFromResource(t.resource).catch(() => {});
        e.invokeFunction(i => ALn(i, _Y0({
          resource: t.resource,
          title: t.title,
          terminalFilePath: n
        })));
        return;
      }
    case "image":
      {
        const {
          image: n
        } = t;
        let i;
        if ("bytes" in n) i = gYg(n.bytes, n.mediaType, n.name);else {
          const r = e.invokeFunction(o => o.get(Vr)),
            s = await COl(n, {
              fileService: r
            });
          i = gYg(s.bytes, s.mediaType, QP0(n, s.mediaType));
        }
        e.invokeFunction(r => MY0(BZt(r), [i]));
        return;
      }
    case "mention":
      e.invokeFunction(n => ALn(n, t.mention));
      return;
    case "link":
      {
        const n = bKg({
          url: t.href,
          label: t.linkText
        });
        e.invokeFunction(i => n === void 0 ? DY0(BZt(i), t.href) : ALn(i, n));
        return;
      }
    default:
      {
        const n = t;
        throw new Error(`Unhandled Add to Chat target: ${JSON.stringify(n)}`);
      }
  }
}
function qY0(t) {
  const e = t.linkText?.trim(),
    n = {
      icon: "circle"
    };
  return !e || e === t.taskId ? {
    id: void 0,
    title: t.taskId,
    status: n
  } : {
    id: t.taskId,
    title: e,
    status: n
  };
}
function gYg(t, e, n) {
  const i = t.buffer instanceof ArrayBuffer ? new Uint8Array(t.buffer, t.byteOffset, t.byteLength) : new Uint8Array(t);
  return new File([i], n, {
    type: e
  });
}
function zY0(t, e) {
  return t.get(oa).getAgentHeader(e)?.name.value.trim() || void 0;
}
function ALn(t, e) {
  CBe(BZt(t), [e], {
    focusOptions: {
      focusMode: "instant"
    }
  });
}
async function VY0(t, e, n) {
  const {
    fileService: i,
    notificationService: r,
    blocked: s
  } = n.invokeFunction(d => ({
    fileService: d.get(Vr),
    notificationService: d.get($r),
    blocked: d.get(NE).shouldBlockUriFromReading(t)
  }));
  if (s) {
    r.info(D(5267, null, Ta(t)));
    return;
  }
  const o = await i.stat(t);
  if (o.isDirectory) {
    n.invokeFunction(d => {
      const h = gY0(t, d.get(kr));
      h !== void 0 && ALn(d, h);
    });
    return;
  }
  if (e === void 0) {
    n.invokeFunction(d => iYg(d, t));
    return;
  }
  const a = o.size > njl ? void 0 : await i.readFile(t, {
      limits: {
        size: njl
      }
    }).then(d => d.value.toString().split(/\r?\n/)).catch(() => {}),
    l = vYg(e.startLine, a),
    c = Math.max(l, vYg(e.endLine ?? e.startLine, a)),
    u = a?.slice(l - 1, c).join(`
`);
  n.invokeFunction(d => ALn(d, IEs({
    uri: t,
    uuid: xi(),
    range: {
      selectionStartLineNumber: l,
      selectionStartColumn: 1,
      positionLineNumber: c,
      positionColumn: (a?.[c - 1]?.length ?? 0) + 1
    },
    text: u ?? "",
    rawText: u
  })));
}
function vYg(t, e) {
  const n = e === void 0 ? t : Math.max(e.length, 1);
  return Math.min(Math.max(t, 1), n);
}
function _Yg(t, e) {
  return (t instanceof e.Element ? t : t instanceof e.Node ? t.parentElement : null)?.closest("a")?.textContent?.trim() || void 0;
}
var bYg,
  njl,
  RLn = L({
    "transcriptLinkAddToChat.js"() {
      "use strict";

      E(), zo(), Yi(), Rr(), Sn(), ta(), Lt(), ds(), fs(), Gs(), wr(), R2(), ul(), dTe(), x2(), IRn(), xv(), AJ(), Zie(), TKg(), qMg(), Wct(), bYg = new Set([Mt.command, Mt.data, "javascript", "vbscript"]), njl = 5 * 1024 * 1024;
    }
  });
function KY0(t) {
  for (const e of t.childNodes) if (e.nodeType === 3 && (e.textContent ?? "").trim().length > 0) return !0;
  return !1;
}
function YY0(t, e) {
  if (!(t instanceof Element) || !t.closest(`[${F0r}]`) || t.closest(yYg) || KY0(t)) return !1;
  const n = e.getSelection();
  return n === null || n.isCollapsed;
}
var yYg,
  XY0 = L({
    "hostContextMenuDefer.js"() {
      "use strict";

      E(), ba(), yYg = 'img, video, svg, canvas, a[href], button, input, textarea, select, [role="button"]';
    }
  });
function ijl(t, e) {
  return t.lookupKeybinding(e)?.getLabel() ?? void 0;
}
function SYg(t) {
  const e = t.targetWindow.getSelection();
  if (!e || e.rangeCount === 0 || !t.container) return "";
  const n = e.toString().trim();
  if (!n) return "";
  const i = e.getRangeAt(0);
  return t.container.contains(i.commonAncestorContainer) ? n : "";
}
async function kYg(t) {
  const {
    pathOrUri: e,
    commandService: n,
    instantiationService: i
  } = t;
  if (!t.isGlass) {
    const o = await i.invokeFunction(a => AMg(e, a));
    return o ? {
      uri: o,
      instantiationService: i
    } : void 0;
  }
  const r = t.agentReference?.workspaceFactory ? await AG(t.agentReference.workspaceFactory, Oc.Files, tme) : void 0,
    s = await FP0(e, n, r?.instantiationService);
  return s && r ? {
    uri: s,
    instantiationService: r.instantiationService
  } : void 0;
}
async function QY0(t) {
  try {
    const e = await t;
    if (e === void 0) return;
    const n = await e.instantiationService.invokeFunction(i => i.get(Vr)).stat(e.uri);
    return {
      uri: e.uri,
      isDirectory: n.isDirectory
    };
  } catch {
    return;
  }
}
function wYg(t) {
  const e = new AbortController();
  for (const n of IYg) t.targetWindow.addEventListener(n, () => e.abort(), {
    capture: !0,
    signal: e.signal
  });
  ZY0(t).then(n => {
    e.signal.aborted || t.openMenu({
      point: t.point,
      ariaLabel: "File actions",
      sections: n
    });
  }).catch(Sr).finally(() => e.abort());
}
async function ZY0(t) {
  const {
      pathOrUri: e,
      instantiationService: n,
      openFile: i,
      openInCursorBrowser: r,
      resolveClickedFile: s
    } = t,
    {
      path: o,
      range: a
    } = sKg(e);
  let l;
  const c = () => (l ??= kYg(t), l),
    u = s?.(o),
    h = await Xd((async () => {
      try {
        if (u !== void 0 && (await u).kind !== "deferred") return;
      } catch {
        return;
      }
      return QY0(c());
    })(), EYg);
  let p;
  const f = () => (p ??= (async () => {
    const b = await u;
    switch (b?.kind) {
      case "file":
        return b.verifiedFile || (await n.invokeFunction(S => S.get(Vr)).exists(b.uri)) ? {
          uri: b.uri,
          instantiationService: n
        } : void 0;
      case "unplaced":
        return;
      case "deferred":
      case void 0:
        return c();
    }
  })(), p);
  let g;
  t.isGlass ? g = async b => {
    const y = (await c())?.instantiationService ?? n;
    await oRt({
      kind: "file",
      uri: b,
      range: a
    }, y).catch(Sr);
  } : a === void 0 && (g = async b => {
    await t.commandService.executeCommand(YGt, b, {
      useExactResource: !0
    }).catch(Sr);
  });
  const _ = n.invokeFunction(b => ({
    analyticsService: b.get(Zr),
    clipboardService: b.get(Wf),
    commandService: b.get(sr),
    dialogService: b.get(ud),
    fileDialogService: b.get(Zy),
    notificationService: b.get($r),
    openerService: b.get(oc),
    pathService: b.get(yd)
  }));
  return YVg({
    pathOrUri: e,
    openFile: i,
    openInCursorBrowser: r,
    addToChat: g,
    downloadFile: async b => {
      const y = (await f())?.instantiationService ?? n;
      await vUl(b, {
        ..._,
        fileService: y.invokeFunction(S => S.get(Vr))
      });
    },
    resolved: h,
    resolveDownloadUri: async () => (await f())?.uri,
    resolveUri: async () => (await c())?.uri,
    services: _
  });
}
function JY0(t) {
  const e = vCe(t);
  if (e !== void 0) return X8l(t) ? t : e;
}
function eX0(t, e) {
  e.analyticsService.trackEvent("browser.openedExternal"), e.openerService.open(t, {
    openExternal: !0,
    fromUserGesture: !0
  });
}
function tX0(t, e) {
  if (e.openInCursorBrowser !== void 0) {
    e.openInCursorBrowser(t);
    return;
  }
  e.commandService.executeCommand("workbench.action.openBrowserEditor", {
    url: t,
    reuseExistingUrlTab: !0
  });
}
function NEs(t, e) {
  e.clipboardService.writeText(t).then(() => {
    e.isGlass && e.notificationService.notify({
      severity: ii.Info,
      ...AYg
    });
  }).catch(Sr);
}
function nX0(t, e) {
  const n = e.isGlass ? JY0(t) : void 0;
  if (n === void 0) {
    NEs(t, e);
    return;
  }
  e.instantiationService.invokeFunction(i => nEs({
    prUrl: n,
    aiService: i.get(Ql),
    adminSettingsService: i.get(fb),
    experimentService: i.get(Pr),
    cloudEnvironmentTemplateService: i.get($1),
    clipboardService: e.clipboardService,
    onResolveError: Sr
  })).then(i => {
    i !== void 0 && e.notificationService.notify({
      severity: ii.Info,
      ...xYg
    });
  }).catch(Sr);
}
function iX0(t) {
  const e = st.parse(t);
  return e.scheme === Mt.file || e.scheme === Mt.vscodeFileResource ? Gp.uriToFileUri(e).with({
    query: null,
    fragment: null
  }) : void 0;
}
function rX0({
  artifactPath: t,
  src: e,
  localPath: n
}) {
  if (t !== void 0) return {
    kind: "artifact",
    path: t
  };
  if (n !== void 0) return {
    kind: "workspace",
    path: n
  };
  const i = iX0(e);
  return i === void 0 ? void 0 : {
    kind: "local",
    uri: i
  };
}
function LEs(t, e) {
  const {
      instantiationService: n
    } = e,
    i = n.invokeFunction(c => ({
      artifactCacheService: c.get(Zqe),
      clipboardService: c.get(Wf),
      commandService: c.get(sr),
      fileDialogService: c.get(Zy),
      fileService: c.get(Vr),
      notificationService: c.get($r),
      pathService: c.get(yd),
      storageService: c.get(yi),
      isGlass: c.get(cs).isGlass === !0
    })),
    r = (c, u, d) => ({
      id: c,
      label: u,
      onSelect: () => {
        Promise.resolve().then(d).catch(Sr);
      }
    }),
    s = c => i.isGlass ? r("addToChat", E3n(), c) : void 0,
    o = async c => {
      const u = await kYg({
        pathOrUri: c,
        isGlass: i.isGlass,
        agentReference: e.agentReference,
        commandService: i.commandService,
        instantiationService: n
      });
      return u === void 0 && i.notificationService.info(`File not found: ${c}`), u;
    },
    a = async (c, u) => {
      if (c.kind === "local") {
        await oRt({
          kind: "file",
          uri: c.uri,
          range: u
        }, n);
        return;
      }
      const d = await o(c.path);
      d !== void 0 && (await oRt({
        kind: "file",
        uri: d.uri,
        range: u
      }, d.instantiationService));
    },
    l = (c, u) => r("download", "Download", async () => {
      if (c?.kind === "artifact" && e.artifactAgentId !== void 0) return nKg({
        agentId: e.artifactAgentId,
        absolutePath: c.path
      }, i);
      if (c?.kind === "workspace") {
        const d = await o(c.path);
        d !== void 0 && (await vUl(d.uri, d.instantiationService.invokeFunction(h => ({
          fileDialogService: h.get(Zy),
          fileService: h.get(Vr),
          notificationService: h.get($r),
          pathService: h.get(yd)
        }))));
        return;
      }
      return c?.kind === "local" ? vUl(c.uri, i) : pK0(u, i);
    });
  switch (t.kind) {
    case "image":
      {
        const c = {
          src: t.src,
          alt: t.alt,
          path: t.path
        };
        return Nks(PQt({
          services: i,
          source: c
        }), s(() => oRt({
          kind: "image",
          image: c
        }, n)));
      }
    case "video":
      {
        const c = rX0(t);
        return DZt({
          addToChat: c === void 0 ? void 0 : s(() => a(c, void 0)),
          save: [l(c, t.src)]
        });
      }
    case "textArtifact":
      {
        const c = {
            kind: "artifact",
            path: t.artifactPath
          },
          {
            artifactAgentId: u
          } = e;
        return DZt({
          addToChat: s(() => a(c, t.range)),
          copy: u === void 0 ? [] : [r("copyText", "Copy Text", async () => {
            const d = await i.artifactCacheService.fetchArtifactBytes(u, t.artifactPath);
            if (d === void 0) {
              i.notificationService.error("Failed to copy text");
              return;
            }
            const {
              lines: h
            } = $rl(new TextDecoder().decode(d.content), t.range?.startLine, t.range?.endLine);
            NEs(h.join(`
`), i);
          })]
        });
      }
    default:
      {
        const c = t;
        throw new Error(`Unhandled media target: ${JSON.stringify(c)}`);
      }
  }
}
function sX0(t) {
  const e = [{
      id: "copyTable",
      label: "Copy Table",
      onSelect: () => {
        Eba({
          targetWindow: t.targetWindow,
          content: t.table,
          writeText: i => t.clipboardService.writeText(i)
        }), t.analyticsService.trackEvent("composer.copy_table"), t.notificationService.notify({
          message: "Table copied to clipboard",
          severity: ii.Info
        });
      }
    }],
    n = t.copyMessageText;
  return n && e.push({
    id: "copyMessage",
    label: "Copy Message",
    onSelect: () => {
      t.clipboardService.writeText(n), t.analyticsService.trackEvent("composer.copy_message"), t.notificationService.notify({
        message: "Message copied to clipboard",
        severity: ii.Info
      });
    }
  }), [{
    id: "copy",
    items: e
  }];
}
function CYg(t, e) {
  const n = t instanceof e.Element ? t : t instanceof e.Node ? t.parentElement : null;
  if (n === null) return;
  const i = n.closest(`[${c6i}], ${sjl}`),
    r = n.closest("[data-artifact-path]")?.dataset.artifactPath || void 0,
    s = n.closest("video") ?? i?.querySelector("video"),
    o = s?.currentSrc || s?.src;
  if (s && o) return {
    kind: "video",
    src: o,
    artifactPath: r,
    localPath: i?.dataset.localPath || void 0
  };
  const a = n.closest("img") ?? (i?.matches(sjl) ? i.querySelector("img") : null),
    l = a?.currentSrc || a?.src;
  if (a && l) return {
    kind: "image",
    src: l,
    alt: a.alt || void 0,
    path: r
  };
  if (i === null || i.getAttribute(c6i) !== "text" || r === void 0 || SYg({
    targetWindow: e,
    container: i
  }) !== "") return;
  const c = Number.parseInt(i.dataset.artifactStart ?? "", 10),
    u = Number.parseInt(i.dataset.artifactEnd ?? "", 10);
  return {
    kind: "textArtifact",
    artifactPath: r,
    range: Number.isFinite(c) ? {
      startLine: c,
      endLine: Number.isFinite(u) ? u : void 0
    } : void 0
  };
}