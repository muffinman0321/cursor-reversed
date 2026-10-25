function qVv(e) {
  const t = e.trim(),
    n = t[0];
  if (n === '"' || n === "'") {
    const i = t.indexOf(n, 1);
    if (i !== -1) return t.slice(0, i + 1);
  }
  return EYd(t)[0];
}
function zVv(e) {
  const t = qVv(e);
  if (!t) return !1;
  const i = t.replace(/^["']|["']$/g, "").replaceAll("\\", "/").split("/"),
    r = (i[i.length - 1] ?? "").replace(/\.exe$/i, "").toLowerCase();
  return xYd.has(r);
}
function IYd(e, t) {
  if (e.length > t.length) return !1;
  for (let n = 0; n < e.length; n++) if (e[n] !== t[n]) return !1;
  return !0;
}
function KVv(e, t) {
  return e.commandName.localeCompare(t.commandName);
}
function imo(e) {
  const t = new Set(),
    n = [];
  for (const r of e) {
    const s = r.trim();
    if (!s || t.has(s)) continue;
    t.add(s);
    const o = EYd(s),
      a = o[0] ?? s;
    n.push({
      id: s,
      label: s,
      value: s,
      commandName: a,
      tokenCount: o.length,
      indentLevel: 0,
      tokens: o,
      ancestorIds: [s]
    });
  }
  n.sort(KVv);
  for (let r = 0; r < n.length; r++) {
    const s = n[r],
      o = new Set(s.tokens);
    let a,
      c = !1;
    for (let l = 0; l < r; l++) {
      const u = n[l];
      if (u.commandName !== s.commandName || u.tokenCount >= s.tokenCount) continue;
      let h = !0;
      for (const g of u.tokens) if (!o.has(g)) {
        h = !1;
        break;
      }
      if (!h) continue;
      const p = IYd(u.tokens, s.tokens);
      if (a === void 0) {
        a = u, c = p;
        continue;
      }
      if (u.tokenCount > a.tokenCount) {
        a = u, c = p;
        continue;
      }
      u.tokenCount === a.tokenCount && p && !c && (a = u, c = !0);
    }
    a !== void 0 && (s.indentLevel = a.indentLevel + 1, s.ancestorIds = [...a.ancestorIds, s.id]);
  }
  const i = n.filter(r => !n.some(s => s.id !== r.id && s.tokenCount < r.tokenCount && IYd(s.tokens, r.tokens))).map(r => r.id);
  return {
    options: n,
    defaultSelectedOptionIds: i
  };
}
function Pzi(e) {
  return e.split(" ")[0] ?? e;
}
function YVv(e, t) {
  const n = imo(e),
    i = [...n.defaultSelectedOptionIds];
  if (!t || t.length === 0) return {
    defaultSelectedOptionIds: i,
    hasClassifierSuggestions: !1
  };
  const r = [],
    s = new Set();
  for (const a of t) {
    const c = n.options.find(h => h.id === a);
    if (c) {
      r.push(c.id), s.add(Pzi(c.id));
      continue;
    }
    const l = n.options.filter(h => h.id.startsWith(`${a} `) || h.id === a),
      u = n.options.filter(h => a.startsWith(`${h.id} `) || a === h.id);
    if (u.length > 0) {
      const h = u.reduce((p, g) => p.id.length > g.id.length ? p : g);
      r.push(h.id), s.add(Pzi(h.id));
    } else if (l.length > 0) {
      const h = l.reduce((p, g) => p.id.length < g.id.length ? p : g);
      r.push(h.id), s.add(Pzi(h.id));
    }
  }
  if (r.length === 0) return {
    defaultSelectedOptionIds: i,
    hasClassifierSuggestions: !1
  };
  const o = i.filter(a => !s.has(Pzi(a)));
  return {
    defaultSelectedOptionIds: [...new Set([...o, ...r])],
    hasClassifierSuggestions: !0
  };
}
var xYd,
  XVv = W({
    "terminal-allowlist.ts"() {
      "use strict";

      I(), xYd = new Set(["ash", "bash", "csh", "dash", "fish", "ksh", "powershell", "pwsh", "sh", "tcsh", "zsh", "cmd"]);
    }
  });
function Lzi(e) {
  return e.replace(/[^a-zA-Z0-9]/g, "-").replace(/-+/g, "-").replace(/^-+|-+$/g, "");
}
function Nzi(e) {
  let t = encodeURIComponent(e);
  return t = t.replace(/%/g, "_"), t.length > rmo && (t = t.slice(0, rmo)), t;
}
var fFn,
  vFn,
  AYd,
  rmo,
  ZVv = W({
    "workspace-paths.ts"() {
      "use strict";

      I(), fFn = ".cursor/projects", vFn = "agent-transcripts", AYd = "local-experiment-overrides.json", rmo = 200;
    }
  }),
  Il = W({
    "browser.ts"() {
      I(), BWv(), jWv(), ZWv(), QWv(), JWv(), aGv(), lGv(), dGv(), fGv(), yGv(), SGv(), kGv(), EGv(), IGv(), AGv(), OGv(), BGv(), XGv(), QGv(), ejv(), ijv(), ajv(), vVv(), wVv(), yzi(), TVv(), RVv(), VVv(), XVv(), ZVv(), wGv();
    }
  }),
  Q8e = W({
    "repoUtils.js"() {
      "use strict";

      I(), Il();
    }
  });
function smo(e) {
  const t = e.toLowerCase();
  return t === LYd ? bFn : t;
}
function QVv(e) {
  return _Vv(e);
}
function Ozi(e) {
  try {
    const t = new URL(e),
      n = t.pathname.split("/").filter(Boolean),
      i = t.hostname.toLowerCase(),
      r = n.length >= 4 && n[2] === "pull",
      s = i === "bitbucket.org" && n.length >= 4 && n[2] === "pull-requests";
    if (!r && !s) return;
    const o = Number.parseInt(n[3], 10);
    if (!Number.isFinite(o)) return;
    const a = n[0],
      c = n[1];
    return !PYd.test(i) || !cmo.test(a) || !cmo.test(c) ? void 0 : {
      hostname: i,
      owner: a,
      repo: c,
      prNumber: o
    };
  } catch {
    return;
  }
}
function Sw(e) {
  const t = e?.trim();
  if (!t) return "";
  const n = Fq(t);
  if (n !== void 0) {
    const o = n.provider === "github" ? bFn : new URL(n.canonicalUrl).hostname,
      a = n.provider === "github" ? "pull" : "pr";
    return `${o}/${n.owner.toLowerCase()}/${n.repo.toLowerCase()}/${a}/${n.prNumber}`;
  }
  const i = Ozi(t);
  if (!i) return t;
  const r = i.hostname === "bitbucket.org" ? "pull-requests" : "pull";
  return `${smo(i.hostname)}/${i.owner.toLowerCase()}/${i.repo.toLowerCase()}/${r}/${i.prNumber}`;
}
function JVv(e) {
  const t = e.lastIndexOf("pull");
  if (t >= 2) return e.slice(0, t);
  const n = e.lastIndexOf("merge_requests");
  if (n >= 1) {
    const s = e[n - 1] === "-" ? n - 1 : n;
    if (s >= 1) return e.slice(0, s);
  }
  const i = e.lastIndexOf("pullrequest");
  if (i >= 1) return e.slice(0, i);
  const r = e.lastIndexOf("pull-requests");
  if (r >= 2) return e.slice(0, r);
}
function RCt(e) {
  const t = e?.trim();
  if (!t) return;
  const n = Fq(t);
  if (n !== void 0) return iYd(n);
  try {
    const i = new URL(t),
      r = JVv(i.pathname.split("/").filter(Boolean));
    if (r === void 0 || r.length === 0) return;
    const s = [...r],
      o = s.length - 1;
    s[o] = s[o]?.replace(/\.git$/, "") ?? "";
    const a = s.filter(Boolean).join("/");
    return a ? `${i.protocol}//${i.host}/${a}` : void 0;
  } catch {
    return;
  }
}
function omo(e) {
  const t = e?.trim();
  if (!t) return;
  const n = Epo(t);
  if (n !== void 0) return n;
  try {
    const i = new URL(t),
      r = i.pathname.split("/").filter(Boolean);
    if (r.length === 0) return;
    const s = [...r],
      o = s.length - 1,
      a = s[o] ?? "";
    s[o] = a.endsWith(".git") ? a.slice(0, -4) : a;
    const c = s.filter(Boolean).join("/");
    if (!c) return;
    const l = smo(i.hostname),
      u = l === bFn ? c.toLowerCase() : c;
    return `${l}/${u}`;
  } catch {
    return t;
  }
}
function _Fn(e, t) {
  const n = omo(e),
    i = omo(t);
  return !!(n && i && n === i);
}
function RYd(e) {
  const t = Doe(e);
  if (t) try {
    const n = new URL(t),
      i = n.pathname.split("/").filter(Boolean);
    return i.length !== 2 || smo(n.hostname) !== bFn ? void 0 : {
      owner: i[0],
      repo: i[1]
    };
  } catch {
    return;
  }
}
function eqv(e) {
  const t = Doe(e);
  if (t) return Vwn(t);
}
function MYd(e) {
  const {
      repoUrl: t,
      selectedMachineName: n,
      includeSharedAssignmentAllowedLabel: i,
      poolName: r
    } = e,
    s = eqv(t);
  if (!s) {
    const l = Doe(t),
      u = l ? ` "${l}"` : "";
    throw new Error(`Cannot use private worker: unable to determine repository from remote URL${u}. Please ensure this is a valid Git repository URL.`);
  }
  const o = new The({
      key: "repo",
      value: s
    }),
    a = n?.trim();
  if (a) {
    const l = [o, new The({
      key: "name",
      value: a
    })];
    return i && l.push(new The({
      key: amo,
      value: "true"
    })), l;
  }
  const c = r?.trim();
  return c && c.length > 0 ? [o, new The({
    key: "pool",
    value: c
  })] : [o];
}
function DYd(e) {
  const t = e.selectedMachineName.trim();
  return t ? [new The({
    key: "name",
    value: t
  }), new The({
    key: amo,
    value: "true"
  })] : [];
}
var amo,
  PYd,
  cmo,
  bFn,
  LYd,
  N2 = W({
    "githubUtils.js"() {
      "use strict";

      I(), Sc(), Rp(), Q8e(), Il(), amo = "cursor.private_worker.shared_assignment_allowed", PYd = /^[a-z0-9.-]+$/, cmo = /^[A-Za-z0-9_.-]+$/, bFn = "github.com", LYd = "www.github.com";
    }
  });
function yFn(e) {
  return e !== void 0 && OYd.has(e);
}
function NYd(e) {
  return yFn(e) || e === Jp.MULTITASK_SPLIT_PRS;
}
function Fzi(e, t) {
  return `${e}
${t}`;
}
var OYd,
  FYd,
  lmo,
  BYd,
  Bzi = W({
    "composerGitActionStatusService.js"() {
      "use strict";

      I(), gn(), Ct(), we(), nt(), Mn(), Md(), N2(), OYd = new Set([Jp.DIFF_TAB_COMMIT, Jp.DIFF_TAB_COMMIT_AND_PUSH, Jp.DIFF_TAB_PUSH, Jp.DIFF_TAB_CREATE_PR, Jp.DIFF_TAB_FIX_MERGE_CONFLICTS, Jp.DIFF_TAB_CREATE_BRANCH]), FYd = 300 * 1e3, lmo = Zu("composerGitActionStatusService"), BYd = class extends Ee {
        constructor() {
          super(...arguments), this._holds = new Map(), this._releases = this._register(new fo()), this._onDidChangeOngoingGitAction = this._register(new be()), this.onDidChangeOngoingGitAction = this._onDidChangeOngoingGitAction.event;
        }
        getOngoingGitAction(e, t) {
          const n = Sw(t?.prUrl);
          return (n ? this._holds.get(Fzi(e, n))?.reason : void 0) ?? this._holds.get(Fzi(e, ""))?.reason;
        }
        setOngoingGitAction(e, t, n) {
          const i = Fzi(e, Sw(n?.prUrl)),
            r = this._holds.get(i)?.reason !== t;
          this._holds.set(i, {
            composerId: e,
            reason: t
          });
          const s = new We();
          this._releases.set(i, s);
          const o = () => this._clearHolds(e, [i]);
          if (nl(o, FYd, s), n?.releaseWhen) {
            const a = n.releaseWhen(o);
            s.isDisposed ? a.dispose() : s.add(a);
          }
          r && this._onDidChangeOngoingGitAction.fire({
            composerId: e
          });
        }
        clearOngoingGitAction(e, t) {
          this._clearHolds(e, [Fzi(e, Sw(t?.prUrl))]);
        }
        clearAllOngoingGitActions(e) {
          this._clearHolds(e, [...this._holds].filter(([, t]) => t.composerId === e).map(([t]) => t));
        }
        _clearHolds(e, t) {
          let n = !1;
          for (const i of t) this._releases.deleteAndDispose(i), n = this._holds.delete(i) || n;
          n && this._onDidChangeOngoingGitAction.fire({
            composerId: e
          });
        }
      }, un(lmo, BYd, 1, 1);
    }
  });
function tqv(e) {
  const t = e.search(/\S/);
  if (t === -1) return "";
  const n = e.indexOf(`
`, t);
  return e.slice(t, n === -1 ? e.length : n).trimEnd();
}
function nqv(e, t) {
  return e.length <= t ? e : `${e.slice(0, t).trimEnd()}\u2026`;
}
function iqv(e) {
  const t = e || "";
  if (t.length === 0) return "";
  const n = new Zre();
  n.update(t);
  const i = n.digest(),
    r = Wjt.get(i);
  if (r !== void 0) return r;
  const s = t.replace(/<think>(.*?)<\/think>/gs, "$1").replace(/<think>(.*)$/gs, "$1"),
    o = JJc({
      value: s
    }).replace(/\s+/g, " ").trim();
  if (Wjt.size >= $Yd) {
    const a = Wjt.keys().next().value;
    a !== void 0 && Wjt.delete(a);
  }
  return Wjt.set(i, o), o;
}
function Uzi(e, t) {
  const n = dzi(e ?? ""),
    i = tqv(n);
  if (i.length === 0) return;
  const r = t === void 0 ? i : i.slice(0, t * 8 + 128),
    s = iqv(r);
  if (s.length !== 0) return t === void 0 || s.length <= t ? s : nqv(s, t);
}
var UYd,
  $Yd,
  Wjt,
  umo = W({
    "stripMarkdownToPlainText.js"() {
      "use strict";

      I(), Il(), t_(), wSn(), UYd = 280, $Yd = 256, Wjt = new Map();
    }
  });
function Tte(e) {
  if (e) try {
    const t = JSON.parse(e),
      n = GYd.safeParse(t);
    return n.success ? n.data : void 0;
  } catch {
    return;
  }
}
function rqv(e) {
  if (!e) return !1;
  try {
    const t = JSON.parse(e);
    return !!t && typeof t == "object" && t.type === "doc" && Array.isArray(t.content);
  } catch {
    return !1;
  }
}
function HYd(e) {
  const t = () => (e.content ?? []).map(HYd).join("");
  switch (e.type) {
    case "text":
      return e.text ?? "";
    case "hardBreak":
      return `
`;
    case "mention":
    case "mentionNode":
      {
        const n = e.attrs?.label;
        return typeof n != "string" || n.length === 0 ? t() : e.attrs?.mentionTypeRaw === "reference" || n.startsWith("@") ? n : `@${n}`;
      }
    case "commandNode":
      {
        const n = e.attrs?.name;
        return typeof n == "string" && n.length > 0 ? `/${n}` : t();
      }
    default:
      return t();
  }
}
function WYd(e) {
  return Tte(e)?.content.map(HYd).join(`
`);
}
var dmo,
  GYd,
  $zi = W({
    "promptInputRichText.js"() {
      "use strict";

      I(), PM(), dmo = Pe.lazy(() => Pe.object({
        type: Pe.string().optional(),
        text: Pe.string().optional(),
        attrs: Pe.record(Pe.string(), Pe.unknown()).optional(),
        content: Pe.array(dmo).optional()
      }).passthrough()), GYd = Pe.object({
        type: Pe.literal("doc"),
        content: Pe.array(dmo)
      }).passthrough();
    }
  });
function jYd(e, t, n) {
  const i = () => (e.content ?? []).map(r => jYd(r, t, n)).join("");
  switch (e.type) {
    case "text":
      return Array.isArray(e.marks) && e.marks.some(s => s?.type === "code") ? `\`${e.text ?? ""}\`` : e.text ?? "";
    case "hardBreak":
      return `
` + n;
    case "mention":
    case "mentionNode":
      {
        if (t?.skipMentionsAndCommands) return "";
        const r = ZYd.safeParse(e.attrs);
        return r.success ? r.data.rawText && r.data.rawText.length > 0 ? r.data.rawText : r.data.label && r.data.label.length > 0 ? r.data.label : r.data.uuid && r.data.uuid.length > 0 ? `@${r.data.uuid}` : "" : i();
      }
    case "commandNode":
      {
        if (t?.skipMentionsAndCommands) return "";
        const r = QYd.safeParse(e.attrs);
        return r.success ? r.data.name && r.data.name.length > 0 ? `/${r.data.name}` : "/" : i();
      }
    default:
      return i();
  }
}
function Hzi(e) {
  return {
    type: "doc",
    content: [{
      type: "paragraph",
      content: e.length > 0 ? [{
        type: "text",
        text: e
      }] : []
    }]
  };
}
function sqv(e) {
  const t = e.split(/\r\n|\r|\n/);
  for (; t.length > 0 && t[0] === "";) t.shift();
  for (; t.length > 0 && t[t.length - 1] === "";) t.pop();
  return t.length === 0 ? Hzi("") : {
    type: "doc",
    content: t.map(n => ({
      type: "paragraph",
      content: n.length > 0 ? [{
        type: "text",
        text: n
      }] : []
    }))
  };
}
function VYd(e) {
  const t = e.content.at(-1);
  if (t?.type === "paragraph") return t.content ??= [], t;
  const n = {
    type: "paragraph",
    content: []
  };
  return e.content.push(n), n;
}
function Wzi(e, t) {
  if (t.length === 0) return;
  const n = e.at(-1);
  if (n?.type === "text" && typeof n.text == "string") {
    n.text += t;
    return;
  }
  e.push({
    type: "text",
    text: t
  });
}
function qYd(e) {
  const t = e.at(-1);
  return t?.type === "text" && typeof t.text == "string" && /\s$/.test(t.text);
}
function hmo(e) {
  return e.type === "text" ? (e.text ?? "").length > 0 : (e.content ?? []).some(hmo);
}
function oqv(e) {
  const t = [...e.content];
  for (; t.length > 0 && t[0]?.type === "paragraph" && !hmo(t[0]);) t.shift();
  for (; t.length > 0 && t.at(-1)?.type === "paragraph" && !hmo(t.at(-1));) t.pop();
  return {
    ...e,
    content: t.length > 0 ? t : [{
      type: "paragraph",
      content: []
    }]
  };
}
function aqv(e) {
  const t = e.name?.trim() ?? "";
  return {
    type: "commandNode",
    attrs: {
      id: t,
      name: t,
      content: e.content ?? ""
    }
  };
}
function cqv(e) {
  const t = e.name?.trim() || "Untitled Agent",
    n = e.agentId?.trim() || t;
  return {
    type: "mentionNode",
    attrs: {
      id: `past-chat:${n}`,
      uuid: `past-chat:${n}`,
      label: `@${t}`,
      rawText: t,
      mentionTypeRaw: "subagent"
    }
  };
}
function zYd(e) {
  const t = e.trim();
  return {
    type: "mentionNode",
    attrs: {
      id: `subagent:${t}`,
      uuid: `subagent:${t}`,
      label: t,
      rawText: `subagent(${t})`,
      mentionTypeRaw: "subagent"
    }
  };
}
function KYd(e) {
  return e.some(t => t.type && tXd.has(t.type) ? !0 : Array.isArray(t.children) ? KYd(t.children) : !1);
}
function lqv(e) {
  const t = e.data?.relativeWorkspacePath ?? "",
    n = t.split("/").pop() || t || "code",
    i = e.data?.startLineNumber ?? 1,
    r = e.data?.lines?.length ?? 1,
    s = i + r - 1;
  return `@${n}:${i}${s === i ? "" : `-${s}`}`;
}
function pmo(e) {
  const t = [];
  for (const n of e) switch (n.type) {
    case "text":
      t.push({
        type: "text",
        text: n.text ?? ""
      });
      break;
    case "linebreak":
      t.push({
        type: "hardBreak"
      });
      break;
    case "slash-command":
      t.push(aqv({
        name: n.data?.commandName,
        content: n.data?.commandContent
      }));
      break;
    case "past-chat":
      t.push(cqv({
        agentId: n.data?.agentId,
        name: n.data?.name
      }));
      break;
    case "subagent-pill":
      {
        const i = n.data?.subagentName?.trim() || n.data?.label?.trim();
        i && t.push(zYd(i));
        break;
      }
    case "code-chunk":
      t.push({
        type: "text",
        text: lqv(n)
      });
      break;
    default:
      Array.isArray(n.children) && t.push(...pmo(n.children));
      break;
  }
  return t;
}
function uqv(e) {
  if (e?.trimStart().startsWith("{")) try {
    const t = JSON.parse(e),
      n = eXd.safeParse(t);
    if (!n.success) return;
    const i = n.data.root.children;
    if (!KYd(i)) return;
    const r = [];
    for (const s of i) {
      if (s.type === "paragraph") {
        r.push({
          type: "paragraph",
          content: Array.isArray(s.children) ? pmo(s.children) : []
        });
        continue;
      }
      r.push({
        type: "paragraph",
        content: pmo([s])
      });
    }
    return oqv({
      type: "doc",
      content: r
    });
  } catch {
    return;
  }
}
function MCt(e) {
  if (rqv(e)) return e;
  const t = uqv(e);
  return t ? JSON.stringify(t) : e;
}
function YYd(e) {
  const t = vTe(e);
  if (t !== void 0) return t;
  if (!e) return;
  const n = MCt(e);
  if (n !== e) {
    const i = vTe(n);
    if (i !== void 0) return i;
  }
  if (!e.trimStart().startsWith("{")) return e;
  try {
    const r = JSON.parse(e).root;
    if (r && Array.isArray(r.children)) return mmo(r.children);
  } catch {}
  return e;
}
function vTe(e, t) {
  const n = Tte(e);
  return n ? dqv(n, t) : void 0;
}
function dqv(e, t) {
  const n = [];
  return R4s(e, pku, i => {
    n.push(i.prefix + (i.block ? jYd(i.block, t, i.continuationIndent) : ""));
  }), n.join(`
`);
}
function XYd(e) {
  if (e !== void 0 && !(!e.includes('"mention') && !e.includes('"command'))) return vTe(e, {
    skipMentionsAndCommands: !0
  })?.length;
}
function mmo(e) {
  let t = "";
  for (const n of e) {
    if (!n || typeof n != "object") continue;
    const i = n;
    i.type === "text" && typeof i.text == "string" && (t += i.text), Array.isArray(i.children) && (t += mmo(i.children));
  }
  return t;
}
function Gjt(e) {
  if ((e.context?.selectedImages?.length ?? 0) > 0 || (e.context?.selectedVideos?.length ?? 0) > 0) return !1;
  const t = e.text ?? "";
  if (t.trim() === "") return !0;
  if (!t.trimStart().startsWith("{")) return t.trim() === "";
  try {
    const i = JSON.parse(t).root;
    if (i && Array.isArray(i.children)) return mmo(i.children).trim() === "";
    const r = vTe(t);
    if (r !== void 0) return r.trim() === "";
  } catch {}
  return t.trim() === "";
}
function hqv(e, t) {
  return Tte(e) ?? sqv(t);
}
function pqv(e, t, n) {
  const i = Tte(e) ?? Hzi(t),
    r = VYd(i),
    s = r.content ?? (r.content = []);
  s.length > 0 && !qYd(s) && Wzi(s, " ");
  for (const o of n) s.push({
    type: "mentionNode",
    attrs: {
      id: o.id,
      uuid: o.uuid,
      label: o.label,
      rawText: o.rawText,
      plainText: o.plainText,
      mentionType: o.mentionType,
      mentionTypeRaw: o.mentionTypeRaw,
      chipIcon: o.chipIcon,
      secondaryText: o.secondaryText,
      payload: o.payload
    }
  }), Wzi(s, " ");
  return JSON.stringify(i);
}
function mqv(e, t) {
  const n = t.trim();
  if (!n) return e;
  const i = Tte(e);
  if (!i) return e;
  const r = VYd(i),
    s = r.content ?? (r.content = []);
  return s.length > 0 && !qYd(s) && Wzi(s, " "), Wzi(s, n), JSON.stringify(i);
}
var ZYd,
  QYd,
  JYd,
  gmo,
  eXd,
  tXd,
  SF = W({
    "tiptapRichText.js"() {
      "use strict";

      I(), mi(), PM(), $zi(), ZYd = Pe.object({
        label: Pe.string().optional(),
        rawText: Pe.string().optional(),
        uuid: Pe.string().optional()
      }), QYd = Pe.object({
        name: Pe.string().optional()
      }), JYd = Pe.object({
        commandName: Pe.string().optional(),
        commandContent: Pe.string().optional(),
        agentId: Pe.string().optional(),
        name: Pe.string().optional(),
        subagentName: Pe.string().optional(),
        label: Pe.string().optional(),
        relativeWorkspacePath: Pe.string().optional(),
        startLineNumber: Pe.number().optional(),
        lines: Pe.array(Pe.string()).optional()
      }).passthrough(), gmo = Pe.lazy(() => Pe.object({
        type: Pe.string().optional(),
        text: Pe.string().optional(),
        children: Pe.array(gmo).optional(),
        data: JYd.optional()
      }).passthrough()), eXd = Pe.object({
        root: Pe.object({
          children: Pe.array(gmo)
        }).passthrough()
      }).passthrough(), tXd = new Set(["slash-command", "past-chat", "subagent-pill", "code-chunk"]);
    }
  });
function gqv(e) {
  let t = 0;
  for (; t < e.length;) {
    const n = e.indexOf(Gzi, t);
    if (n === -1) return -1;
    const i = e.lastIndexOf(`
`, n - 1) + 1;
    if (e.slice(i, n).trim().length === 0) return n;
    t = n + Gzi.length;
  }
  return -1;
}
function fmo(e) {
  const t = gqv(e);
  if (t === -1) return e;
  const n = e.lastIndexOf(vmo);
  if (n < t + Gzi.length) return e.slice(0, t).trimEnd();
  const i = n + vmo.length;
  return e.slice(0, t).trimEnd() + e.slice(i);
}
var Gzi,
  vmo,
  jzi = W({
    "stripReproductionSteps.js"() {
      "use strict";

      I(), Gzi = "<reproduction_steps>", vmo = "</reproduction_steps>";
    }
  });
function Vzi(e) {
  const t = e.result?.result;
  return t?.case === "success" && t.value.workerBcId.trim() === aXd;
}
function nXd(e) {
  const t = e.result?.result;
  return Vzi(e) && t?.case === "success" && t.value.deliveredAs !== cXd;
}
function fqv(e) {
  switch (e) {
    case bGi.REQUIRED:
      return "required";
    case bGi.DENIED:
      return "denied";
    default:
      return;
  }
}
function vqv(e, t) {
  const n = t?.trim();
  if (n) return n;
  const i = e.trim().split(/\r?\n/, 1)[0]?.trim() ?? "";
  return i.length <= _mo ? i : `${i.slice(0, _mo - 1)}\u2026`;
}
function iXd(e, t, n, i, r = {}) {
  const s = e.clone();
  return s.tool = {
    case: "taskToolCall",
    value: new mtt({
      args: t,
      result: n,
      cloudAgentBcId: i
    })
  }, {
    ...r,
    toolCall: s,
    coordinatorWorker: !0
  };
}
function _qv(e) {
  if (e.tool.case !== "createAgentToolCall") return {
    toolCall: e,
    coordinatorWorker: !1
  };
  const t = e.tool.value,
    n = t.args?.prompt ?? "",
    i = t.result?.result,
    r = i?.case === "success" ? i.value.agentId : void 0,
    s = r?.trim() || t.args?.toolCallId?.trim() || e.toolCallId?.trim() || void 0;
  let o, a;
  return i?.case === "success" ? o = new fhe({
    result: {
      case: "success",
      value: new ptt({
        agentId: r,
        isBackground: !0
      })
    }
  }) : i?.case === "error" && (o = new fhe({
    result: {
      case: "error",
      value: new i2n({
        error: i.value.error
      })
    }
  }), a = fqv(i.value.placementApprovalState)), iXd(e, new Nwt({
    description: vqv(n, t.args?.name),
    prompt: n,
    model: t.args?.model,
    agentId: s,
    environment: coe.CLOUD
  }), o, r, {
    placementApproval: a
  });
}
function bqv(e, t) {
  if (e.tool.case !== "sendToAgentToolCall") return {
    toolCall: e,
    coordinatorWorker: !1
  };
  const n = e.tool.value,
    i = n.args?.message ?? "",
    r = n.result?.result,
    s = n.args?.agentId.trim() ?? "";
  if (Vzi(n)) return {
    toolCall: e,
    coordinatorWorker: !1
  };
  const o = t.parentAgentId?.trim() || void 0,
    a = s === oXd || o !== void 0 && s === o,
    c = a ? void 0 : s || (r?.case === "success" ? r.value.workerBcId.trim() : "") || void 0;
  let l;
  return r?.case === "success" ? l = new fhe({
    result: {
      case: "success",
      value: new ptt({
        agentId: c,
        isBackground: !0,
        backgroundReason: ebe.QUEUED_FOLLOW_UP
      })
    }
  }) : r?.case === "error" && (l = new fhe({
    result: {
      case: "error",
      value: new i2n({
        error: r.value.error
      })
    }
  })), iXd(e, new Nwt({
    description: n.args?.title.trim() || sXd,
    prompt: i,
    agentId: c,
    environment: coe.CLOUD
  }), l, c, a ? {
    targetsParent: a
  } : {});
}
function rXd(e, t = {}) {
  return e.tool.case === "createAgentToolCall" ? _qv(e) : e.tool.case === "sendToAgentToolCall" ? bqv(e, t) : {
    toolCall: e,
    coordinatorWorker: !1
  };
}
var _mo,
  sXd,
  oXd,
  aXd,
  cXd,
  SFn = W({
    "coordinatorAgentTaskProjection.js"() {
      "use strict";

      I(), Sc(), Md(), EWu(), Eq(), _mo = 80, sXd = "Agent follow-up", oXd = "parent", aXd = "mainBot", cXd = "progress";
    }
  });
function qtt(e, t) {
  switch (e) {
    case "fileSelections":
    case "terminalFiles":
      return Ae.revive(t.uri).toString();
    case "selections":
    case "terminalSelections":
      return dXd(t);
    case "selectedDocs":
      return t.docId;
    case "composers":
      return t.composerId;
    case "cursorRules":
      return t.filename;
    case "cursorCommands":
      return t.filename;
    case "selectedImages":
      return t.path;
    case "selectedDocuments":
      return t.uuid;
    case "selectedVideos":
      return t.uuid;
    case "externalLinks":
      return t.url;
    case "gitPRDiffSelections":
      return t.uuid || JSON.stringify({
        prUrl: t.prUrl,
        filePath: t.filePath,
        startLine: t.startLine,
        endLine: t.endLine
      });
    case "selectedPullRequests":
      {
        const n = t;
        return n.url || `pr-${n.number ?? n.id}`;
      }
    case "uiElementSelections":
      return t.xpath;
    case "consoleLogs":
      return t.uuid || JSON.stringify({
        message: t.message,
        timestamp: t.timestamp
      });
    case "subagentSelections":
      return t.name;
    case "browserSelections":
      return t.browserId;
    default:
      {
        const {
          uuid: n,
          ...i
        } = t;
        return JSON.stringify(i);
      }
  }
}
function DCt(e, t, n) {
  return !t && !n ? !0 : !t || !n ? !1 : qtt(e, t) === qtt(e, n);
}
function zS() {
  const e = {};
  return ztt.forEach(t => {
    Uq(t) ? e[t] = [] : e[t] = void 0;
  }), {
    ...e,
    extraContext: [],
    mentions: lXd()
  };
}
function lXd() {
  const e = {};
  return ztt.forEach(t => {
    Uq(t) ? e[t] = {} : e[t] = [];
  }), e;
}
function yqv(e) {
  return {
    ...zS(),
    ...e
  };
}
function qzi(e) {
  if (!e) return !1;
  const t = hXd.some(i => (e[i]?.length ?? 0) > 0),
    n = pXd.some(i => e[i] === !0);
  return t || n;
}
var uXd,
  ztt,
  Uq,
  dXd,
  hXd,
  pXd,
  lL = W({
    "selectedContextData.js"() {
      "use strict";

      I(), Qt(), uXd = ["composers", "selectedCommits", "selectedPullRequests", "gitDiff", "gitDiffFromBranchToMain", "selectedImages", "selectedDocuments", "selectedVideos", "folderSelections", "fileSelections", "terminalFiles", "selections", "terminalSelections", "selectedDocs", "externalLinks", "diffHistory", "cursorRules", "cursorCommands", "uiElementSelections", "consoleLogs", "ideEditorsState", "gitPRDiffSelections", "subagentSelections", "browserSelections"], ztt = uXd, Uq = e => ["selections", "fileSelections", "folderSelections", "selectedDocs", "selectedCommits", "selectedPullRequests", "terminalSelections", "terminalFiles", "externalLinks", "selectedImages", "selectedDocuments", "selectedVideos", "composers", "cursorRules", "cursorCommands", "gitPRDiffSelections", "subagentSelections", "browserSelections"].includes(e), dXd = e => JSON.stringify({
        uri: Ae.revive(e.uri).toString(),
        range: e.range,
        text: e.text
      }), hXd = ["selections", "fileSelections", "folderSelections", "terminalSelections", "terminalFiles", "cursorRules", "cursorCommands", "selectedCommits", "selectedPullRequests", "selectedDocs", "externalLinks", "selectedImages", "selectedDocuments", "selectedVideos", "composers", "symbols", "gitPRDiffSelections", "uiElementSelections", "consoleLogs", "workflows", "subagentSelections", "browserSelections", "extraContext"], pXd = ["gitDiff", "gitDiffFromBranchToMain", "ideEditorsState"];
    }
  });
function Sqv(e) {
  return bmo(e, "agent_id") ?? bmo(e, "task_id");
}
function kqv(e) {
  return bmo(e, "title");
}
function bmo(e, t) {
  if (!e) return;
  const n = wqv(e);
  for (const i of n.split(`
`)) {
    const r = i.trim();
    if (!r.startsWith(`${t}:`)) continue;
    const s = r.slice(t.length + 1).trim();
    if (s.length > 0) return s;
  }
}
function wqv(e) {
  const t = [mXd, gXd];
  for (const n of t) {
    const i = new RegExp(`<${n}>\\s*([\\s\\S]*?)\\s*</${n}>`, "m"),
      r = e.match(i);
    if (r?.[1] !== void 0) return r[1].trim();
  }
  return e.trim();
}
var mXd,
  gXd,
  Cqv = W({
    "metaParentCompletionProtocol.js"() {
      "use strict";

      I(), mXd = "agent_notification", gXd = "task_notification";
    }
  });
function _Te(e) {
  return !e || e.type !== kr.HUMAN || e.isSimulatedMsg !== !0 ? !1 : e.simulatedMsgReason === Jp.BACKGROUND_TASK_COMPLETION;
}
function Tqv(e, t) {
  if (!e) return;
  if (t?.allowTurnDurationFallback !== !1 && e.turnDurationMs !== void 0 && e.turnDurationMs > 0) return e.turnDurationMs;
  if (e.thinkingDurationMs !== void 0 && e.thinkingDurationMs > 0) return e.thinkingDurationMs;
  const n = e.timingInfo;
  if (n) {
    const i = [[n.clientStartTime, n.clientEndTime], [n.serverStartTime, n.serverEndTime], [n.clientStartTime, n.clientSettleTime], [n.serverStartTime, n.serverRequestSentTime]];
    for (const [r, s] of i) if (r !== void 0 && s !== void 0 && s > r) return s - r;
  }
  if (e.stepDurationMs !== void 0 && e.stepDurationMs > 0) return e.stepDurationMs;
}
function Eqv(e, t) {
  let n = 0,
    i = 0,
    r = 0;
  for (const s of e) n += s?.stepDurationMs ?? 0, i += s?.thinkingDurationMs ?? 0, t?.allowTurnDurationFallback !== !1 && (r = Math.max(r, s?.turnDurationMs ?? 0));
  if (n > 0 || i > 0) return Math.max(r, n, i);
  for (let s = e.length - 1; s >= 0; s--) {
    const o = Tqv(e[s], t);
    if (o !== void 0) return o;
  }
}
var kFn = W({
  "turnCollapsing.js"() {
    "use strict";

    I(), Nu(), Md();
  }
});
function Iqv(e) {
  if (!e) return;
  const t = e.indexOf(wmo);
  if (t === -1) return;
  const n = t + wmo.length,
    i = e.indexOf(SXd, n);
  if (i === -1 || i < n) return;
  const r = e.slice(n, i).trim();
  return r.length > 0 ? r : void 0;
}
function xqv(e) {
  const t = Iqv(e);
  return {
    detail: t ?? e,
    hasUserVisibleHighLevelSummary: t !== void 0
  };
}
function ymo(e) {
  const t = e?.trim();
  return t && t.length > 0 ? t : void 0;
}
function Aqv(e) {
  const t = {},
    n = [];
  let i = !1;
  const r = () => {
    if (!i) return;
    const s = n.join(`
`).trim();
    s.length > 0 && (t.detail = s), n.length = 0, i = !1;
  };
  for (const s of e.replace(/\r\n/g, `
`).split(`
`)) {
    const o = s.trimEnd(),
      a = o.match(/^detail:(?:\s*(.*))?$/);
    if (a) {
      r(), i = !0;
      const l = ymo(a[1]);
      l && n.push(l);
      continue;
    }
    const c = o.match(yXd);
    if (c) {
      r();
      const [, l, u] = c,
        h = ymo(u);
      switch (l) {
        case "kind":
          (h === "shell" || h === "subagent") && (t.kind = h);
          break;
        case "status":
          (h === "success" || h === "error" || h === "aborted" || h === "unknown") && (t.status = h);
          break;
        case "reason":
          t.reason = h;
          break;
        case "task_id":
          t.taskId = h;
          break;
        case "tool_call_id":
          t.toolCallId = h;
          break;
        case "agent_id":
          t.agentId = h;
          break;
        case "title":
          t.title = h;
          break;
        case "output_path":
          t.outputPath = h;
          break;
      }
      continue;
    }
    i && n.push(s);
  }
  return r(), t.kind || t.status || t.taskId || t.title || t.detail ? t : void 0;
}
function zzi(e) {
  if (!e || !_Te(e)) return;
  const t = e.text;
  if (!t) return;
  const n = t.match(bXd);
  return n ? Aqv((n[1] ?? "").trim()) : void 0;
}
function Smo(e) {
  const t = zzi(e);
  if (t?.kind !== "subagent" || t.taskId === void 0) return;
  const n = xqv(t.detail);
  return {
    kind: "subagent",
    status: t.status ?? "unknown",
    taskId: t.taskId,
    title: t.title,
    detail: n.detail,
    outputPath: t.outputPath,
    ...(n.hasUserVisibleHighLevelSummary ? {
      hasUserVisibleHighLevelSummary: !0
    } : {})
  };
}
function fXd(e) {
  if (e?.simulatedMessageMetadata?.suppressUIDisplay === !0) return;
  const t = Smo(e);
  if (!t?.detail || t.status === "aborted") return;
  const n = ymo(e?.simulatedMessageMetadata?.title);
  return n !== void 0 ? {
    ...t,
    metadataTitle: n
  } : t;
}
function vXd(e) {
  if (!_Te(e)) return;
  const t = e?.simulatedMessageMetadata?.title,
    n = t?.trim() ? void 0 : Smo(e)?.title ?? kqv(e?.text);
  return Alv({
    metadataTitle: t,
    parsedTitle: n
  });
}
function _Xd(e) {
  const t = zzi(e),
    n = t?.agentId ?? t?.taskId;
  if (!(t?.kind !== "subagent" || t.reason !== "worker_message" || n === void 0)) return {
    agentId: n,
    title: t.title,
    message: t.detail
  };
}
function Kzi(e) {
  if (!_Te(e)) return;
  const t = e?.simulatedMessageMetadata?.taskId?.trim();
  if (t !== void 0 && t.length > 0) return t;
  const n = Smo(e)?.taskId ?? Sqv(e?.text);
  return n && n.length > 0 ? n : void 0;
}
function Rqv(e) {
  const t = e?.match(/^\s*kind:\s*(shell|subagent)\s*$/im)?.[1]?.toLowerCase();
  switch (t) {
    case "shell":
    case "subagent":
      return t;
    default:
      return;
  }
}
function Mqv(e) {
  const t = e?.match(/^\s*status:\s*(success|error|aborted|unknown)\s*$/im)?.[1]?.toLowerCase();
  switch (t) {
    case "success":
    case "error":
    case "aborted":
    case "unknown":
      return t;
    default:
      return;
  }
}
function Dqv(e, t) {
  return _Te(e) ? xlv({
    status: t?.status ?? Mqv(e?.text),
    taskId: t?.taskId
  }) : "Finished";
}
function Yzi(e) {
  if (_Te(e)) return zzi(e)?.kind ?? Rqv(e?.text);
}
function Pqv(e) {
  return Puu(Q3s(Yzi(e)));
}
function Lqv(e) {
  const t = zzi(e);
  return Dqv(e, t);
}
function Nqv(e) {
  const t = e.additionalData?.subagentComposerId?.trim();
  if (t && t.length > 0) return t;
  const n = e.additionalData?.composerData?.composerId?.trim();
  return n && n.length > 0 ? n : void 0;
}
function kmo(e) {
  switch (e?.environment) {
    case coe.CLOUD:
      return "cloud";
    case coe.LOCAL:
      return "local";
    case coe.UNSPECIFIED:
    case void 0:
      return;
    default:
      return;
  }
}
function Oqv(e, t, n) {
  if (t) {
    const i = e.getComposerDataIfLoaded(t)?.name?.trim();
    if (i && i.length > 0) return i;
    const r = e.allComposersData.allComposers.find(s => s.composerId === t)?.name?.trim();
    if (r && r.length > 0) return r;
  }
  return n;
}
function Fqv(e, t) {
  if (!_Te(t) || t?.simulatedMessageMetadata?.suppressUIDisplay === !0) return;
  const n = vXd(t);
  if (n) return n;
  const i = Kzi(t);
  return Oqv(e, i, i);
}
var bXd,
  yXd,
  wmo,
  SXd,
  ybe = W({
    "composerTaskFollowupMessageUtils.js"() {
      "use strict";

      I(), Nu(), Eq(), qm(), uu(), mi(), Cqv(), kFn(), bXd = /<task>([\s\S]*?)<\/task>/im, yXd = /^(kind|status|reason|task_id|tool_call_id|agent_id|title|output_path):(?:\s*(.*))?$/, wmo = "<user_visible_high_level_summary>", SXd = "</user_visible_high_level_summary>";
    }
  }),
  Xzi = {};