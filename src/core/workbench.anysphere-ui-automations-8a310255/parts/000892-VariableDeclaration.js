var ILi = mti,
  fti = class dU {
    static initTest(e) {
      const a = dU.compile(e),
        s = new dU(a.expr, a.prog, a.numSubexp, a.longest);
      return s.cond = a.cond, s.prefix = a.prefix, s.prefixUTF8 = a.prefixUTF8, s.prefixComplete = a.prefixComplete, s.prefixRune = a.prefixRune, s;
    }
    static compile(e) {
      return dU.compileImpl(e, Ia.PERL, !1);
    }
    static compilePOSIX(e) {
      return dU.compileImpl(e, Ia.POSIX, !0);
    }
    static compileImpl(e, a, s) {
      let l = $Li.parse(e, a);
      const u = l.maxCap();
      l = ALi.simplify(l);
      const p = ELi.compileRegexp(l),
        m = new dU(e, p, u, s),
        [b, g] = p.prefix();
      return m.prefixComplete = b, m.prefix = g, m.prefixUTF8 = cu.stringToUtf8ByteArray(m.prefix), m.prefix.length > 0 && (m.prefixRune = m.prefix.codePointAt(0)), m.namedGroups = l.namedGroups, m;
    }
    static match(e, a) {
      return dU.compile(e).match(a);
    }
    constructor(e, a, s = 0, l = 0) {
      this.expr = e, this.prog = a, this.numSubexp = s, this.longest = l, this.cond = a.startCond(), this.prefix = null, this.prefixUTF8 = null, this.prefixComplete = !1, this.prefixRune = 0, this.pooled = new ILi();
    }
    numberOfCapturingGroups() {
      return this.numSubexp;
    }
    numberOfInstructions() {
      return this.prog.numInst();
    }
    get() {
      let e;
      do e = this.pooled.get(); while (e && !this.pooled.compareAndSet(e, e.next));
      return e;
    }
    reset() {
      this.pooled.set(null);
    }
    put(e, a) {
      let s = this.pooled.get();
      do s = this.pooled.get(), !a && s && (e = $nn.fromMachine(e), a = !0), e.next !== s && (e.next = s); while (!this.pooled.compareAndSet(s, e));
    }
    toString() {
      return this.expr;
    }
    doExecute(e, a, s, l) {
      let u = this.get(),
        p = !1;
      u ? u.next !== null && (u = $nn.fromMachine(u), p = !0) : (u = $nn.fromRE2(this), p = !0), u.init(l);
      const m = u.match(e, a, s) ? u.submatches() : null;
      return this.put(u, p), m;
    }
    match(e) {
      return this.doExecute(ig.fromUTF16(e), 0, Ia.UNANCHORED, 0) !== null;
    }
    matchWithGroup(e, a, s, l, u) {
      return e instanceof Dee || (e = Sze.utf16(e)), this.matchMachineInput(e, a, s, l, u);
    }
    matchMachineInput(e, a, s, l, u) {
      if (a > s) return [!1, null];
      const p = e.isUTF16Encoding() ? ig.fromUTF16(e.asCharSequence(), 0, s) : ig.fromUTF8(e.asBytes(), 0, s),
        m = this.doExecute(p, a, l, 2 * u);
      return m === null ? [!1, null] : [!0, m];
    }
    matchUTF8(e) {
      return this.doExecute(ig.fromUTF8(e), 0, Ia.UNANCHORED, 0) !== null;
    }
    replaceAll(e, a) {
      return this.replaceAllFunc(e, () => a, 2 * e.length + 1);
    }
    replaceFirst(e, a) {
      return this.replaceAllFunc(e, () => a, 1);
    }
    replaceAllFunc(e, a, s) {
      let l = 0,
        u = 0,
        p = "";
      const m = ig.fromUTF16(e);
      let b = 0;
      for (; u <= e.length;) {
        const g = this.doExecute(m, u, Ia.UNANCHORED, 2);
        if (g === null || g.length === 0) break;
        p += e.substring(l, g[0]), (g[1] > l || g[0] === 0) && (p += a(e.substring(g[0], g[1])), b++), l = g[1];
        const _ = m.step(u) & 7;
        if (u + _ > g[1] ? u += _ : u + 1 > g[1] ? u++ : u = g[1], b >= s) break;
      }
      return p += e.substring(l), p;
    }
    pad(e) {
      if (e === null) return null;
      let a = (1 + this.numSubexp) * 2;
      if (e.length < a) {
        let s = new Array(a).fill(-1);
        for (let l = 0; l < e.length; l++) s[l] = e[l];
        e = s;
      }
      return e;
    }
    allMatches(e, a, s = l => l) {
      let l = [];
      const u = e.endPos();
      a < 0 && (a = u + 1);
      let p = 0,
        m = 0,
        b = -1;
      for (; m < a && p <= u;) {
        const g = this.doExecute(e, p, Ia.UNANCHORED, this.prog.numCap);
        if (g === null || g.length === 0) break;
        let _ = !0;
        if (g[1] === p) {
          g[0] === b && (_ = !1);
          const k = e.step(p);
          k < 0 ? p = u + 1 : p += k & 7;
        } else p = g[1];
        b = g[1], _ && (l.push(s(this.pad(g))), m++);
      }
      return l;
    }
    findUTF8(e) {
      const a = this.doExecute(ig.fromUTF8(e), 0, Ia.UNANCHORED, 2);
      return a === null ? null : e.slice(a[0], a[1]);
    }
    findUTF8Index(e) {
      const a = this.doExecute(ig.fromUTF8(e), 0, Ia.UNANCHORED, 2);
      return a === null ? null : a.slice(0, 2);
    }
    find(e) {
      const a = this.doExecute(ig.fromUTF16(e), 0, Ia.UNANCHORED, 2);
      return a === null ? "" : e.substring(a[0], a[1]);
    }
    findIndex(e) {
      return this.doExecute(ig.fromUTF16(e), 0, Ia.UNANCHORED, 2);
    }
    findUTF8Submatch(e) {
      const a = this.doExecute(ig.fromUTF8(e), 0, Ia.UNANCHORED, this.prog.numCap);
      if (a === null) return null;
      const s = new Array(1 + this.numSubexp).fill(null);
      for (let l = 0; l < s.length; l++) 2 * l < a.length && a[2 * l] >= 0 && (s[l] = e.slice(a[2 * l], a[2 * l + 1]));
      return s;
    }
    findUTF8SubmatchIndex(e) {
      return this.pad(this.doExecute(ig.fromUTF8(e), 0, Ia.UNANCHORED, this.prog.numCap));
    }
    findSubmatch(e) {
      const a = this.doExecute(ig.fromUTF16(e), 0, Ia.UNANCHORED, this.prog.numCap);
      if (a === null) return null;
      const s = new Array(1 + this.numSubexp).fill(null);
      for (let l = 0; l < s.length; l++) 2 * l < a.length && a[2 * l] >= 0 && (s[l] = e.substring(a[2 * l], a[2 * l + 1]));
      return s;
    }
    findSubmatchIndex(e) {
      return this.pad(this.doExecute(ig.fromUTF16(e), 0, Ia.UNANCHORED, this.prog.numCap));
    }
    findAllUTF8(e, a) {
      const s = this.allMatches(ig.fromUTF8(e), a, l => e.slice(l[0], l[1]));
      return s.length === 0 ? null : s;
    }
    findAllUTF8Index(e, a) {
      const s = this.allMatches(ig.fromUTF8(e), a, l => l.slice(0, 2));
      return s.length === 0 ? null : s;
    }
    findAll(e, a) {
      const s = this.allMatches(ig.fromUTF16(e), a, l => e.substring(l[0], l[1]));
      return s.length === 0 ? null : s;
    }
    findAllIndex(e, a) {
      const s = this.allMatches(ig.fromUTF16(e), a, l => l.slice(0, 2));
      return s.length === 0 ? null : s;
    }
    findAllUTF8Submatch(e, a) {
      const s = this.allMatches(ig.fromUTF8(e), a, l => {
        let u = new Array(l.length / 2 | 0).fill(null);
        for (let p = 0; p < u.length; p++) l[2 * p] >= 0 && (u[p] = e.slice(l[2 * p], l[2 * p + 1]));
        return u;
      });
      return s.length === 0 ? null : s;
    }
    findAllUTF8SubmatchIndex(e, a) {
      const s = this.allMatches(ig.fromUTF8(e), a);
      return s.length === 0 ? null : s;
    }
    findAllSubmatch(e, a) {
      const s = this.allMatches(ig.fromUTF16(e), a, l => {
        let u = new Array(l.length / 2 | 0).fill(null);
        for (let p = 0; p < u.length; p++) l[2 * p] >= 0 && (u[p] = e.substring(l[2 * p], l[2 * p + 1]));
        return u;
      });
      return s.length === 0 ? null : s;
    }
    findAllSubmatchIndex(e, a) {
      const s = this.allMatches(ig.fromUTF16(e), a);
      return s.length === 0 ? null : s;
    }
  };
i(fti, "RE2");
var NLi = fti,
  hti = class ate {
    static isUpperCaseAlpha(e) {
      return "A" <= e && e <= "Z";
    }
    static isHexadecimal(e) {
      return "0" <= e && e <= "9" || "A" <= e && e <= "F" || "a" <= e && e <= "f";
    }
    static getUtf8CharSize(e) {
      const a = e.charCodeAt(0);
      return a < 128 ? 1 : a < 2048 ? 2 : a < 65536 ? 3 : 4;
    }
    static translate(e) {
      if (typeof e != "string") return e;
      let a = "",
        s = !1,
        l = e.length;
      l === 0 && (a = "(?:)", s = !0);
      let u = 0;
      for (; u < l;) {
        let p = e[u];
        if (p === "\\") {
          if (u + 1 < l) switch (p = e[u + 1], p) {
            case "\\":
              {
                a += "\\\\", u += 2;
                continue;
              }
            case "c":
              {
                if (u + 2 < l) {
                  let b = e[u + 2];
                  if (ate.isUpperCaseAlpha(b)) {
                    a += "\\x", a += (b.charCodeAt(0) - 64 >> 4).toString(16).toUpperCase(), a += (b.charCodeAt(0) - 64 & 15).toString(16).toUpperCase(), u += 3, s = !0;
                    continue;
                  }
                }
                a += "\\c", u += 2;
                continue;
              }
            case "u":
              {
                if (u + 2 < l) {
                  let b = e[u + 2];
                  if (ate.isHexadecimal(b)) {
                    a += "\\x{" + b, u += 3;
                    for (let g = 0; g < 3 && u < l && (b = e[u], !!ate.isHexadecimal(b)); ++u, ++g) a += b;
                    a += "}", s = !0;
                    continue;
                  } else if (b === "{") {
                    a += "\\x", u += 2, s = !0;
                    continue;
                  }
                }
                a += "\\u", u += 2;
                continue;
              }
            default:
              {
                a += "\\";
                let b = ate.getUtf8CharSize(p);
                a += e.substring(u + 1, u + 1 + b), u += b + 1;
                continue;
              }
          }
        } else if (p === "/") {
          a += "\\/", u += 1, s = !0;
          continue;
        } else if (p === "(" && u + 2 < l && e[u + 1] === "?" && e[u + 2] === "<" && (u + 3 >= l || e[u + 3] !== "=" && e[u + 3] !== "!")) {
          a += "(?P<", u += 3, s = !0;
          continue;
        }
        let m = ate.getUtf8CharSize(p);
        a += e.substring(u, u + m), u += m;
      }
      return s ? a : e;
    }
  };
i(hti, "TranslateRegExpString");
var RLi = hti,
  Yq = class gv {
    static quote(e) {
      return cu.quoteMeta(e);
    }
    static translateRegExp(e) {
      return RLi.translate(e);
    }
    static compile(e, a = 0) {
      let s = e;
      if ((a & gv.CASE_INSENSITIVE) !== 0 && (s = `(?i)${s}`), (a & gv.DOTALL) !== 0 && (s = `(?s)${s}`), (a & gv.MULTILINE) !== 0 && (s = `(?m)${s}`), (a & ~(gv.MULTILINE | gv.DOTALL | gv.CASE_INSENSITIVE | gv.DISABLE_UNICODE_GROUPS | gv.LONGEST_MATCH)) !== 0) throw new _Li("Flags should only be a combination of MULTILINE, DOTALL, CASE_INSENSITIVE, DISABLE_UNICODE_GROUPS, LONGEST_MATCH");
      let l = Ia.PERL;
      (a & gv.DISABLE_UNICODE_GROUPS) !== 0 && (l &= -129);
      const u = new gv(e, a);
      return u.re2Input = NLi.compileImpl(s, l, (a & gv.LONGEST_MATCH) !== 0), u;
    }
    static matches(e, a) {
      return gv.compile(e).matcher(a).matches();
    }
    static initTest(e, a, s) {
      if (e == null) throw new Error("pattern is null");
      if (s == null) throw new Error("re2 is null");
      const l = new gv(e, a);
      return l.re2Input = s, l;
    }
    constructor(e, a) {
      this.patternInput = e, this.flagsInput = a;
    }
    reset() {
      this.re2Input.reset();
    }
    flags() {
      return this.flagsInput;
    }
    pattern() {
      return this.patternInput;
    }
    re2() {
      return this.re2Input;
    }
    matches(e) {
      return this.matcher(e).matches();
    }
    matcher(e) {
      return Array.isArray(e) && (e = Sze.utf8(e)), new vLi(this, e);
    }
    split(e, a = 0) {
      const s = this.matcher(e),
        l = [];
      let u = 0,
        p = 0;
      for (; s.find();) {
        if (p === 0 && s.end() === 0) {
          p = s.end();
          continue;
        }
        if (a > 0 && l.length === a - 1) break;
        if (p === s.start()) {
          if (a === 0) {
            u += 1, p = s.end();
            continue;
          }
        } else for (; u > 0;) l.push(""), u -= 1;
        l.push(s.substring(p, s.start())), p = s.end();
      }
      if (a === 0 && p !== s.inputLength()) {
        for (; u > 0;) l.push(""), u -= 1;
        l.push(s.substring(p, s.inputLength()));
      }
      return (a !== 0 || l.length === 0) && l.push(s.substring(p, s.inputLength())), l;
    }
    toString() {
      return this.patternInput;
    }
    programSize() {
      return this.re2Input.numberOfInstructions();
    }
    groupCount() {
      return this.re2Input.numberOfCapturingGroups();
    }
    namedGroups() {
      return this.re2Input.namedGroups;
    }
    equals(e) {
      return this === e ? !0 : e === null || this.constructor !== e.constructor ? !1 : this.flagsInput === e.flagsInput && this.patternInput === e.patternInput;
    }
  };
i(Yq, "RE2JS"), Ye(Yq, "CASE_INSENSITIVE", 1), Ye(Yq, "DOTALL", 2), Ye(Yq, "MULTILINE", 4), Ye(Yq, "DISABLE_UNICODE_GROUPS", 8), Ye(Yq, "LONGEST_MATCH", 16);
var gti = Yq;
function XC(r, e) {
  if (e !== !0 || r === "") return null;
  try {
    return gti.compile(r, gti.CASE_INSENSITIVE), null;
  } catch (a) {
    return a instanceof Error && a.message !== "" ? a.message : "Invalid regular expression";
  }
}
i(XC, "getRe2RegexValidationError");
var MLi = XC;
function Rnn({
  isEditMode: r,
  isTeamEditableEnabled: e,
  currentScope: a,
  nextScope: s
}) {
  return !e || !r || a === s ? !1 : !oj(a) && oj(s);
}
i(Rnn, "shouldWarnForServiceAccountScopePromotion");
function Tze(r) {
  const {
    triggers: e,
    workflowGitRepo: a,
    workflowGitBranch: s,
    workflowBranchHidden: l,
    selectedWorkflowEnvironmentId: u,
    workflowRepoOptional: p = !1
  } = r;
  if (e.length === 0) return !1;
  let m = !1;
  for (const b of e) {
    if (ng(b.trigger) === null) return !1;
    const g = b.trigger;
    switch (g.kind) {
      case "cron":
        {
          if (m = !0, u1e(g.expression) !== void 0) return !1;
          break;
        }
      case "gitPullRequest":
        {
          const _ = g.repos.length > 0,
            k = g.orgs.length > 0;
          if (!_ && !k || XC(g.commentContains, g.commentContainsIsRegex) !== null) return !1;
          break;
        }
      case "gitPush":
        {
          if (g.repos.length === 0 || !g.branch) return !1;
          break;
        }
      case "gitCiCompleted":
        {
          if (g.repos.length === 0) return !1;
          break;
        }
      case "gitLabel":
        {
          if (g.repos.length === 0) return !1;
          break;
        }
      case "gitIssueComment":
        {
          if (g.repos.length === 0 || XC(g.commentContains, g.commentContainsIsRegex) !== null) return !1;
          break;
        }
      case "gitPullRequestReviewComment":
        {
          if (g.repos.length === 0 || XC(g.commentContains, g.commentContainsIsRegex) !== null) return !1;
          break;
        }
      case "gitPullRequestReview":
        {
          if (g.repos.length === 0 || !g.onApproved && !g.onChangesRequested && !g.onCommented) return !1;
          break;
        }
      case "gitReviewThread":
        {
          if (g.repos.length === 0 || !g.onResolved && !g.onUnresolved) return !1;
          break;
        }
      case "gitWorkflowRun":
        {
          if (g.repos.length === 0) return !1;
          break;
        }
      case "slackMessage":
        {
          if (m = !0, g.channels.length === 0 || XC(g.messageContains, g.messageContainsIsRegex) !== null) return !1;
          if (g.completionReactionMode === "custom") {
            const k = g.completionReactionCustomEmoji?.trim() ?? "",
              x = k.startsWith(":") && k.endsWith(":") ? k.slice(1, -1) : k;
            if (x === "" || !/^[a-z0-9_+-]+$/i.test(x)) return !1;
          }
          break;
        }
      case "slackReactionAdded":
        {
          if (m = !0, g.channels.length === 0) return !1;
          const _ = g.emojiName.trim(),
            k = _.startsWith(":") && _.endsWith(":") ? _.slice(1, -1) : _;
          if (k === "" || !/^[a-z0-9_+-]+$/i.test(k)) return !1;
          break;
        }
      case "microsoftTeamsMessage":
        {
          if (m = !0, g.tenantId.trim() === "" || g.teamIds.length === 0) return !1;
          break;
        }
      case "microsoftTeamsChannelCreated":
        {
          if (m = !0, g.tenantId.trim() === "" || g.teamIds.length === 0) return !1;
          break;
        }
      case "linear":
        {
          if (m = !0, g.event.kind === "unrecognized") return !1;
          break;
        }
      case "slackChannelCreated":
      case "webhook":
      case "pagerduty":
      case "sentry":
        {
          m = !0;
          break;
        }
      default:
        break;
    }
  }
  return !(m && !p && (a === void 0 && u === void 0 || u === void 0 && s.trim() === "" && !l));
}
i(Tze, "areAllTriggersFullyConfigured");
function Mnn({
  isEditMode: r,
  isOwner: e,
  currentScope: a,
  nextScope: s
}) {
  return !r || !e || a === s ? !1 : s === "team_editable_user";
}
i(Mnn, "shouldWarnForUserTeamEditableScopeSelection");
function Pnn({
  isEditMode: r,
  currentScope: e,
  nextScope: a,
  triggers: s
}) {
  return !r || e === a || oj(e) === oj(a) ? !1 : s.some(l => l.trigger.kind === "webhook");
}
i(Pnn, "shouldWarnForWebhookScopeChange");
function bti(r, e) {
  return r.model !== void 0 && r.model !== "" && (e === 0 || r.runMode !== "sameChat");
}
i(bti, "shouldPersistPromptModel");
function yti(r, e) {
  return e > 0 ? r.runMode === "sameChat" ? "sameChat" : "newAgent" : r.runMode;
}
i(yti, "getPromptRunModeToPersist");
function wti(r, e, a, s) {
  const l = a[0];
  return s === !0 && l?.model !== void 0 && l.model.trim() !== "" ? {
    model: l.model,
    ...(l.modelSelection !== void 0 ? {
      modelSelection: l.modelSelection
    } : {})
  } : r.trim() === "" ? {} : {
    model: r,
    ...(e !== void 0 ? {
      modelSelection: e
    } : {})
  };
}
i(wti, "getWorkflowModelToPersist");
function _ti(r) {
  const e = r.trigger;
  switch (e.kind) {
    case "unknown":
      return null;
    case "cron":
      return {
        kind: "cron",
        expression: e.expression || "0 0 * * *"
      };
    case "slackMessage":
      {
        const a = P1e(e),
          s = a.slackCompletionCustomEmoji.trim();
        return {
          kind: "slackMessage",
          channels: [...e.channels],
          messageContains: e.messageContains,
          messageContainsIsRegex: e.messageContainsIsRegex,
          blockUnauthenticatedSlackUsers: a.blockUnauthenticatedSlackUsers,
          topLevelOnly: a.topLevelOnly,
          completionReactionMode: a.slackCompletionModeUi,
          ...(a.slackCompletionModeUi === "custom" && s !== "" ? {
            completionReactionCustomEmoji: `:${s}:`
          } : {})
        };
      }
    default:
      return e;
  }
}
i(_ti, "buildPersistedTriggerDraft");
function $ze(r) {
  const {
      name: e,
      description: a,
      triggers: s,
      workflowActions: l,
      prompts: u,
      selectedModel: p,
      selectedModelSelection: m,
      agentOptions: b,
      memoryEnabled: g,
      disabledDefaultTools: _,
      workflowGitRepo: k,
      workflowGitBranch: x,
      scope: C,
      chainPromptsEnabled: E
    } = r,
    A = u.filter(P => P.text.trim() !== ""),
    $ = wti(p, m, A, E),
    I = A.map((P, j) => {
      const L = yti(P, j);
      return {
        text: P.text,
        ...(P.effortLevel === "hard" ? {
          effortLevel: "hard"
        } : {}),
        ...(E === !0 ? {
          ...(bti(P, j) ? {
            model: P.model,
            ...(P.modelSelection !== void 0 ? {
              modelSelection: P.modelSelection
            } : {})
          } : {}),
          ...(P.isFilter === !0 && j < A.length - 1 ? {
            isFilter: !0
          } : {}),
          ...(L !== void 0 ? {
            runMode: L
          } : {})
        } : {})
      };
    }),
    R = structuredClone(s.map(_ti).filter(P => P !== null)),
    M = structuredClone(l.map(P => P.action).filter(P => P.kind !== "gitPr"));
  return {
    name: e,
    ...(a !== void 0 && a !== "" ? {
      description: a
    } : {}),
    triggers: R,
    actions: M,
    prompts: I,
    ...$,
    ...(b !== void 0 && (b.skipInstall === !0 || b.privateWorkerLabels !== void 0 || (b.environmentPublicId?.trim().length ?? 0) > 0) ? {
      agentOptions: b
    } : {}),
    ...(g !== void 0 ? {
      memoryEnabled: g
    } : {}),
    ...(_ !== void 0 ? {
      disabledDefaultTools: _
    } : {}),
    ...(C !== void 0 ? {
      scope: C
    } : {}),
    ...(k !== void 0 && k !== "" ? {
      gitContext: {
        repos: [k],
        branch: x ?? ""
      }
    } : {})
  };
}
i($ze, "buildMultiTriggerWorkflowDraft");
var PLi = {
    base: {
      kysU6D: "ui-jyslct",
      kEafiO: "ui-972fbf",
      kPef9Z: "ui-1ejq31n",
      kWqL5O: "ui-gfja2r",
      kSWEuD: "ui-11pwa6s",
      kt9PQ7: "ui-1qhh985",
      kfdmCh: "ui-1sy0etr",
      kZ1KPB: "ui-yj58a3",
      k4WBpm: "ui-1b16gh4",
      kWkggS: "ui-jbqb8w",
      kMwMTN: "ui-1heor9g",
      kVVagm: "ui-ln7xf2",
      k9WMMc: "ui-16tdsg8",
      kkrTdU: "ui-1ypdohk",
      kYPGJ8: "ui-tgyt42",
      $$css: !0
    }
  },
  jLi = {
    base: {
      kLKAdn: "ui-1t8xvyj",
      kGO01o: "ui-zofaqt",
      $$css: !0
    }
  };
function vti() {
  return jLi.base;
}
i(vti, "automationsDetailContentStyleForProps");
var LLi = {
  base: {
    k1xSpc: "ui-78zum5",
    kXwgrk: "ui-dt5ytf",
    kOIVth: "ui-1jlwbde",
    $$css: !0
  }
};
function kti() {
  return LLi.base;
}
i(kti, "automationsDetailFormStackStyleForProps");
var DLi = {
  base: {
    kaIpWk: "ui-1m7fhj7",
    kmkexE: "ui-qd5s71",
    $$css: !0
  }
};
function jnn() {
  return DLi.base;
}
i(jnn, "automationsSectionHighlightStyleForProps");
var FLi = {
  base: {
    kmkexE: "ui-xclil",
    kRQVBE: "ui-41d95b",
    k5a05X: "ui-udw3p0",
    kRtwYo: "ui-u2b9fk",
    $$css: !0
  }
};
function Ize() {
  return FLi.base;
}
i(Ize, "automationsSectionStateStyleForProps");
var OLi = {
  base: {
    kMwMTN: "ui-1wd3ewq",
    $$css: !0
  }
};
function xti() {
  return OLi.base;
}
i(xti, "automationsSurfaceStyleForProps");
var zLi = {
  base: {
    k1xSpc: "ui-78zum5",
    kGNEyG: "ui-6s0dn4",
    kjj79g: "ui-1qughib",
    kOIVth: "ui-ehausa",
    keoZOQ: "ui-dj266r",
    km5ZXQ: "ui-1f1oiij",
    k1K539: "ui-198axqt",
    koQZXg: "ui-7cu23a",
    kEafiO: "ui-178xt8z",
    kPef9Z: "ui-13fuv20",
    kLZC3w: "ui-1ys92yt",
    kWqL5O: "ui-s1s249",
    kSWEuD: "ui-32b0ac",
    k26BEO: "ui-3oy5ia",
    kt9PQ7: "ui-so031l",
    kfdmCh: "ui-1q0q8m5",
    kL6WhQ: "ui-f4c8ic",
    kZ1KPB: "ui-e0pwq",
    k4WBpm: "ui-19ypqd9",
    kaZRDh: "ui-14wxl4x",
    kaIpWk: "ui-1043rbw",
    kWkggS: "ui-1xnwcy6",
    kLKAdn: "ui-13ly8rp",
    kpe85a: "ui-1jkygx",
    kGO01o: "ui-1xlntvz",
    kE3dHu: "ui-1o7kk3e",
    $$css: !0
  }
};
function Cti() {
  return zLi.base;
}
i(Cti, "automationsValidationErrorStyleForProps");
var BLi = {
  base: {
    k1xSpc: "ui-3nfvp2",
    kmuXW: "ui-2lah0s",
    kGNEyG: "ui-6s0dn4",
    kjj79g: "ui-l56j7k",
    kaIpWk: "ui-1e1y6u3",
    kLKAdn: "ui-493x5y",
    kpe85a: "ui-14ndyrl",
    kGO01o: "ui-b6dno7",
    kE3dHu: "ui-1e7ydrk",
    kMwMTN: "ui-ku4wcm",
    kDPRdz: "ui-1ycqkp2",
    $$css: !0
  }
};
function Sti() {
  return BLi.base;
}
i(Sti, "automationsValidationErrorDismissStyleForProps");
var qLi = {
  base: {
    kMwMTN: "ui-jz5xfr",
    kGuDYH: "ui-4z9k3i",
    kLWn49: "ui-d4r4e8",
    $$css: !0
  }
};
function Eti() {
  return qLi.base;
}
i(Eti, "automationsValidationErrorMessageStyleForProps");
var ULi = {
    base: {
      kmuXW: "ui-2lah0s",
      $$css: !0
    }
  },
  GLi = {
    base: {
      k1xSpc: "ui-78zum5",
      kXwgrk: "ui-dt5ytf",
      kGNEyG: "ui-1qjc9v5",
      kOIVth: "ui-r9quyo",
      kSGwAc: "ui-kh2ocl",
      $$css: !0
    }
  };
function Ati() {
  return GLi.base;
}
i(Ati, "automationsDashboardSectionsStyleForProps");
function Tti(r) {
  return ng(r)?.startsWith("git_") === !0 || r.kind === "unknown" && r.wireCase === "git";
}
i(Tti, "isGitTriggerDraft");
function Lnn(r) {
  return r === "cron" || r === "slackMessage" || r === "slackReactionAdded" || r === "slackChannelCreated" || r === "linear" || r === "webhook" || r === "pagerduty" || r === "sentry" || r === "microsoftTeamsMessage" || r === "microsoftTeamsChannelCreated";
}
i(Lnn, "isNonGitTriggerKind");
function x0e(r) {
  return Lnn(r.trigger.kind);
}
i(x0e, "isNonGitTrigger");
function Nze(r) {
  return wYt(r);
}
i(Nze, "isGitTriggerState");
var WLi = {
  slack: "Slack",
  microsoft_teams: "Microsoft Teams",
  linear: "Linear",
  pagerduty: "PagerDuty",
  sentry: "Sentry",
  cron: "cron",
  webhook: "webhook"
};
function $ti(r) {
  const e = new Set(),
    a = [];
  for (const s of r) {
    if (!x0e(s)) continue;
    const l = cj(s.trigger);
    if (l === null || l === "git") continue;
    const u = WLi[l];
    e.has(u) || (e.add(u), a.push(u));
  }
  if (a.length === 0) throw new Error("describeNonGitTriggers called with no non-git triggers; check hasNonGitTrigger first");
  return a.length === 1 ? a[0] : a.length === 2 ? `${a[0]} and ${a[1]}` : `${a.slice(0, -1).join(", ")}, and ${a[a.length - 1]}`;
}
i($ti, "describeNonGitTriggers");
var HLi = new Set(["slack", "readSlack"]),
  VLi = "slack";
function Iti(r) {
  return r.some(e => e.action.kind !== "mcp" ? !1 : e.action.server?.name?.trim().toLowerCase() === VLi);
}
i(Iti, "hasSlackMcpAction");
function Dnn(r) {
  if (!(r === void 0 || r.trim() === "")) return /^https?:\/\//i.test(r) ? r.replace(/\/+$/, "") : `https://github.com/${r}`;
}
i(Dnn, "triggerRepoToPromptEditorUrl");
function Nti(r) {
  const e = r.htmlUrl.trim();
  return e !== "" && /^https?:\/\//i.test(e) ? e.replace(/\/+$/, "") : `${r.owner}/${r.name}`;
}
i(Nti, "gitConfigRepoStringFromInstallation");
function Rti(r) {
  const e = r.htmlUrl.trim();
  return e !== "" && /^https?:\/\//i.test(e) ? e.replace(/\/+$/, "") : `https://github.com/${r.owner}/${r.name}`;
}
i(Rti, "promptEditorRepoUrl");
var ZLi = "pending-multi-repo";
function Mti(r) {
  if (r.workflowGitRepo !== void 0) return {
    repoUrl: Rti(r.workflowGitRepo),
    gitRef: r.workflowGitBranch.trim() !== "" ? r.workflowGitBranch : void 0
  };
  for (const e of r.triggers) {
    const a = ng(e.trigger);
    if (a === "git_push" || a === "git_pr") {
      const s = k8(e.trigger),
        l = s.eventType === "push" ? s.repo : s.repos.length === 1 ? s.repos[0] : void 0;
      if (l !== void 0 && l.trim() !== "") return {
        repoUrl: Dnn(l),
        gitRef: s.branch.trim() !== "" ? s.branch : void 0
      };
    }
    if (a === "git_ci_completed") {
      const s = qq(e.trigger),
        l = s.repos.length === 1 ? s.repos[0] : void 0;
      if (l !== void 0 && l.trim() !== "") return {
        repoUrl: Dnn(l),
        gitRef: s.branch.trim() !== "" ? s.branch : void 0
      };
    }
  }
  return {};
}
i(Mti, "getPromptEditorRepoContext");
var KLi = [],
  XLi = new Set(["gitPr"]);
function Fnn(r) {
  const e = new Set();
  for (const s of r.workflowActions) {
    const l = oee(s.action);
    l !== null && e.add(l);
  }
  r.memoryEnabled && e.add("memories");
  const a = Iti(r.workflowActions);
  return r.suggestions.filter(s => !(XLi.has(s.slug) || e.has(s.slug) || r.dismissedSuggestionSlugs.has(s.slug) || a && HLi.has(s.slug)));
}
i(Fnn, "getDisplayToolSuggestions");
function Pti(r) {
  return Fnn(r);
}
i(Pti, "getActionableToolSuggestions");
function jti(r) {
  switch (r) {
    case "ui":
      return "UI";
    case "any":
      return "ANY";
    case "deploy":
      return "DEPLOY";
    default:
      return r;
  }
}
i(jti, "getDeploySpecManagedByValue");
function Lti(r) {
  switch (r) {
    case void 0:
      return "unknown";
    case "unspecified":
    case "ui":
    case "deploy":
    case "any":
      return r;
    default:
      return "unknown";
  }
}
i(Lti, "getAutomationManagedByAnalyticsLabel");
var Dti = {
  environments: [],
  isLoading: !1
};
function Fti(r) {
  return Dti;
}
i(Fti, "useNoopCloudEnvironments");