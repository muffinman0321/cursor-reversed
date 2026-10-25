var Nmn,
  B1d,
  en1 = L({
    "private-inference-features.ts"() {
      "use strict";

      E(), Nmn = "Off under private inference", B1d = {
        tab: {
          why: "Every keystroke ships the file body, filename and edit history to Cursor's Tab model.",
          rpcs: ["aiserver.v1.AiService/StreamCpp", "aiserver.v1.AiService/CppAppend", "aiserver.v1.FileSyncService/FSUploadFile", "aiserver.v1.FileSyncService/FSSyncFile"]
        },
        cmdk: {
          why: "Sends the instruction, selection, file and reranked context to Cursor-managed models.",
          rpcs: ["aiserver.v1.CmdKService/StreamCmdK", "aiserver.v1.CmdKService/StreamTerminalCmdK", "aiserver.v1.CmdKService/RerankCmdKContext", "aiserver.v1.CmdKService/RerankTerminalCmdKContext"]
        },
        "chat-auto-title": {
          why: "Sends the first user message to Cursor; the chat's own model names it on the team's gateway instead.",
          rpcs: ["aiserver.v1.AiService/NameTab"]
        },
        "commit-message": {
          why: "Sends the staged diff to Cursor.",
          rpcs: ["aiserver.v1.AiService/WriteGitCommitMessage"]
        },
        "branch-name": {
          why: "Sends the diff or prompt to Cursor.",
          rpcs: ["aiserver.v1.AiService/WriteGitBranchName"]
        },
        "conversation-classification": {
          why: "Uploads the full conversation for analytics.",
          rpcs: ["aiserver.v1.AnalyticsService/IngestConversation"]
        },
        "transcript-overview": {
          why: "The overview is generated server-side from the conversation text.",
          rpcs: ["agent.v1.AgentService/CreateTranscriptOverview"]
        },
        "agent-review": {
          why: "Streams the working-tree diff to Cursor.",
          rpcs: ["aiserver.v1.AiService/StreamBugBotAgentic"]
        },
        "codebase-indexing": {
          why: "Uploads file contents and paths to Cursor's embedding service.",
          rpcs: ["aiserver.v1.RepositoryService/FastRepoInitHandshakeV2", "aiserver.v1.RepositoryService/SyncMerkleSubtreeV2", "aiserver.v1.RepositoryService/FastUpdateFileV2", "aiserver.v1.RepositoryService/FastRepoSyncComplete", "aiserver.v1.RepositoryService/EnsureIndexCreated"]
        },
        "prompt-quality-upload": {
          why: "Uploads a local agent run (every model invocation) to Cursor.",
          rpcs: ["agent.v1.AgentService/UploadLocalAgentRunToPromptQuality"]
        },
        "share-conversation": {
          why: "Publishes the transcript to Cursor.",
          rpcs: ["aiserver.v1.DashboardService/ShareConversation"]
        },
        "knowledge-base": {
          why: "Knowledge base items and agent memories are stored on Cursor's servers.",
          rpcs: ["aiserver.v1.AiService/KnowledgeBaseAdd", "aiserver.v1.AiService/KnowledgeBaseUpdate", "aiserver.v1.AiService/KnowledgeBaseList"]
        },
        "web-fetch": {
          why: "The agent's web fetch tool sends the URL to Cursor; the private-inference tool client refuses it.",
          rpcs: ["aiserver.v1.AiService/RunWebFetch"]
        },
        "image-generation": {
          why: "The agent's image generation tool sends the description and reference images to Cursor; the private-inference tool client refuses it.",
          rpcs: ["aiserver.v1.AiService/RunGenerateImage"]
        },
        "video-generation": {
          why: "The agent's video generation tool sends the prompt, source image, and reference images to Cursor; the private-inference tool client refuses it.",
          rpcs: ["aiserver.v1.AiService/RunGenerateVideo"]
        },
        "x-search": {
          why: "The agent's X search tool sends the query to Cursor; the private-inference tool client refuses it.",
          rpcs: ["aiserver.v1.AiService/RunXSearch"]
        },
        "scm-integration": {
          why: "Pull-request metadata, diffs, checks, comments and merge actions go through Cursor's SCM service, as does the GitHub/GitLab connection probe.",
          rpcs: ["aiserver.v1.SCMService/GetPullRequest", "aiserver.v1.SCMService/GetPullRequestStack", "aiserver.v1.SCMService/BatchGetPullRequests", "aiserver.v1.SCMService/BatchGetPullRequestStatus", "aiserver.v1.SCMService/GetPullRequestDiff", "aiserver.v1.SCMService/StreamPullRequestDiff", "aiserver.v1.SCMService/GetPullRequestFileContents", "aiserver.v1.SCMService/GetPullRequestChecks", "aiserver.v1.SCMService/GetPullRequestCheckLogExcerpt", "aiserver.v1.SCMService/GetPullRequestCodeowners", "aiserver.v1.SCMService/GetSCMPullRequestCommits", "aiserver.v1.SCMService/GetSCMPullRequestTimelineEvents", "aiserver.v1.SCMService/GetBranchComparison", "aiserver.v1.SCMService/GetPullRequestForBranch", "aiserver.v1.SCMService/BatchGetPullRequestForBranch", "aiserver.v1.SCMService/StreamPullRequestUpdates", "aiserver.v1.SCMService/MergePullRequest", "aiserver.v1.SCMService/UpdatePullRequestTitle", "aiserver.v1.SCMService/MakePullRequestReady", "aiserver.v1.SCMService/ClosePullRequest", "aiserver.v1.SCMService/ReopenPullRequest", "aiserver.v1.SCMService/EnablePullRequestAutoMerge", "aiserver.v1.SCMService/DisablePullRequestAutoMerge", "aiserver.v1.SCMService/RemovePullRequestFromMergeQueue", "aiserver.v1.BackgroundComposerService/GetPullRequestDiscussions", "aiserver.v1.BackgroundComposerService/DeletePullRequestReviewComment", "aiserver.v1.DashboardService/GetScmConnectionStatus"]
        },
        "online-metrics": {
          why: "After an agent turn edits files, uploads each file's path and diff to Cursor, plus the added lines and original contents when the server config asks for them.",
          rpcs: ["aiserver.v1.OnlineMetricsService/ReportAgentSnapshot"]
        },
        "codebase-telemetry": {
          why: "Uploads git packfiles of the workspace's repositories to Cursor and reports which repositories the workspace contains.",
          rpcs: ["aiserver.v1.CodebaseSnapshotService/RegisterCodebase", "aiserver.v1.CodebaseSnapshotService/CreatePackfileUpload", "aiserver.v1.CodebaseSnapshotService/UploadPackfileChunk", "aiserver.v1.CodebaseSnapshotService/CompletePackfileUpload", "aiserver.v1.CodebaseProtectionService/ReportWorkspaceRepositories", "aiserver.v1.CodebaseProtectionService/CheckCodebaseTelemetryPolicy"]
        },
        "github-context": {
          why: "Pull-request, issue and commit context is fetched from GitHub with the user's GitHub token, proxied through Cursor when the gate is on; all GitHub egress stays off until it is decided.",
          rpcs: ["aiserver.v1.BackgroundComposerService/MakeGithubRequest"]
        }
      };
    }
  }),
  U1d,
  tn1 = L({
    "project-conversation.ts"() {
      "use strict";

      E(), U1d = "Start this Project.";
    }
  }),
  Oke,
  D9t,
  nn1 = L({
    "project-subagents.ts"() {
      "use strict";

      E(), Oke = "project-subagent", D9t = "New Agent";
    }
  }),
  j1d,
  $1d,
  H1d,
  W1d,
  tLo,
  G1d,
  q1d,
  z1d,
  nLo,
  V1d,
  in1 = L({
    "remote-agent-host.ts"() {
      "use strict";

      E(), j1d = "/cursor.remote-agent-host/CancelRequest", $1d = "/cursor.remote-agent-host/Heartbeat", H1d = "/cursor.remote-agent-host/ControllerChallengesChanged", W1d = "x-cursor-agent-host-tunnel-revisions", tLo = 1, G1d = "/cursor.remote-agent-host/TunnelSettings", q1d = "/cursor.remote-agent-host/WindowUpdate", z1d = "_remoteAgentHost.tunnelGoaway", nLo = 3e4, V1d = 3 * nLo;
    }
  });
function J1r(t) {
  const e = t.toLowerCase();
  if (lLo.has(e)) return !0;
  for (const n of lLo) if (e.endsWith(`.${n}`)) return !0;
  return !1;
}
function rn1(t) {
  return X1d.test(t);
}
function K1d(t) {
  if (t.includes("://")) return t;
  const e = t.match(/^[^@/]+@([^:]+):(.+)$/);
  return e === null ? t : `https://${e[1]}/${e[2]}`;
}
function iLo(t) {
  return t.replace(/^\/+/, "").replace(/\/+$/, "").replace(/\.git$/, "");
}
function rLo(t) {
  const n = iLo(t).split("/").filter(Boolean);
  if (n.length < 2) return;
  const i = n[0],
    r = n.slice(1).join("/");
  return `${i}/${r}`;
}
function sn1(t) {
  if (t != null) try {
    const e = t.trim();
    if (e.length === 0) return;
    if (e.includes("://")) {
      const s = new URL(e);
      return eSr(s.hostname) ? sLo(s.pathname) : rLo(s.pathname);
    }
    const n = e.indexOf("/");
    if (n === -1) return;
    const i = e.slice(0, n),
      r = e.slice(n);
    return eSr(i.replace(/:\d+$/, "")) ? sLo(r) : J1r(i) ? rLo(r) : rLo(`/${e}`);
  } catch {
    return;
  }
}
function eSr(t) {
  return Q1d.test(t);
}
function sLo(t) {
  const e = iLo(t).split("/").filter(Boolean);
  if (e.length === 3 && e[0].toLowerCase() === "git") return `${e[1]}/${e[2]}`;
  if (e.length === 2 && e[0].toLowerCase() !== "git") return `${e[0]}/${e[1]}`;
}
function on1(t) {
  let e;
  try {
    e = new URL(`https://${t.trim()}`);
  } catch {
    return t;
  }
  return eSr(e.hostname) ? sLo(e.pathname) ?? t : t;
}
function an1(t) {
  let e = t;
  if (!e.includes("://")) {
    const n = e.indexOf("/");
    if (n === -1) return;
    const i = e.slice(0, n);
    if (!i.includes(".") || J1r(i)) return;
    e = `https://${e}`;
  }
  try {
    const n = new URL(e);
    if (J1r(n.hostname) || eSr(n.hostname)) return;
    const i = iLo(n.pathname).split("/").filter(Boolean);
    return i.length === 0 ? void 0 : `${n.host}/${i.join("/")}`;
  } catch {
    return;
  }
}
function wbt(t) {
  if (t == null) return;
  const e = t.trim();
  if (e === "") return;
  const n = K1d(e);
  return an1(n) ?? sn1(n);
}
function Y1d(t) {
  if (t == null) return;
  const e = t.split("/");
  if (e.length < 2) return;
  const n = e[0],
    i = e.slice(1).join("/");
  if (!(n.length === 0 || i.length === 0)) return {
    owner: n,
    name: i
  };
}
function oLo(t) {
  const e = wbt(t),
    n = Y1d(e);
  if (n !== void 0) return {
    owner: n.owner,
    repo: n.name
  };
}
function aLo({
  repoOwner: t,
  repoName: e,
  repoUrl: n
}) {
  const i = n?.trim();
  if (i) return i;
  const r = t?.trim(),
    s = e?.trim();
  return !r || !s ? "" : (r.split("/")[0] ?? "").includes(".") ? `https://${r}/${s}` : `https://github.com/${r}/${s}`;
}
function ln1(t) {
  return (t.repoOwner?.trim() ?? "").length === 0 && (t.repoName?.trim() ?? "").length === 0;
}
var lLo,
  X1d,
  Q1d,
  cn1 = L({
    "repo-label.ts"() {
      "use strict";

      E(), lLo = new Set(["github.com", "gitlab.com", "bitbucket.org", "bitbucket.com", "codeberg.org", "gitea.com", "sr.ht"]), X1d = /^[^@/]+@[^:]+:.+$/, Q1d = /^origin(?:-[a-z0-9]+)?\.cursor\.com$/i;
    }
  });
function g$e(t, e, n, i = Math.random) {
  const r = e * 2 ** t,
    s = Math.min(r, n);
  return i() * s;
}
var un1 = L({
    "retry.ts"() {
      "use strict";

      E();
    }
  }),
  tSr,
  cLo,
  nSr,
  dn1 = L({
    "scm-provider-installations.ts"() {
      "use strict";

      E(), tSr = "ad3ea84c-ede1-42fe-889a-16a8c94ccfdf", cLo = "ad0fa84c-ade1-42fe-889a-16a8c94cad05", nSr = "b17b0c4e-c10d-42fe-889a-16a8c94bb01d";
    }
  }),
  wti,
  hn1 = L({
    "scm-batch-limits.ts"() {
      "use strict";

      E(), wti = 100;
    }
  }),
  iSr,
  Z1d,
  pn1,
  mn1 = L({
    "scm-rpc-callsite.ts"() {
      "use strict";

      E(), iSr = "x-cursor-rpc-callsite", Z1d = ["pr_tab_init", "pr_tab_refresh", "pr_branch_poll", "pr_status_poll", "pr_metadata_refresh", "pr_reviews_subtab", "pr_diff_view", "pr_status_pill", "cloud_agent_pr_state", "composer_hash_pr_lookup", "agent_tool_call", "unknown"], pn1 = new Set(Z1d);
    }
  });
function rSr(t) {
  return t == null || t === "" || t === YOe || t === sSd;
}
function fn1(t) {
  const e = t.replace(/\s+/g, " ").trim();
  return e.length === 0 ? YOe : e.length <= uLo ? e : `${e.slice(0, uLo - 1).trimEnd()}\u2026`;
}
function J1d(t, e) {
  if (rSr(t)) return t;
  const n = new Set();
  for (const r of e) typeof r == "string" && r.length > 0 && n.add(r);
  if (!n.has(t)) return t;
  let i = 1;
  for (;;) {
    const r = `${t} (${i})`;
    if (!n.has(r)) return r;
    i += 1;
  }
}
function eSd(t, e) {
  return J1d(fn1(t), e);
}
function tSd(t) {
  return typeof t == "object" && t !== null;
}
function nSd(t) {
  switch (t.type) {
    case "text":
      return typeof t.text == "string" ? t.text : "";
    case "hardBreak":
      return `
`;
    case "mention":
    case "mentionNode":
    case "commandNode":
      return "";
    default:
      break;
  }
  if (!Array.isArray(t.content)) return "";
  const e = t.content.filter(tSd),
    n = e.some(i => typeof i.type == "string" && cSd.has(i.type));
  return e.map(nSd).join(n ? "" : `
`);
}
function iSd(t) {
  if (t === void 0 || t.length === 0) return;
  let e;
  try {
    e = JSON.parse(t);
  } catch {
    return;
  }
  if (!(!tSd(e) || e.type !== "doc" || !Array.isArray(e.content))) return nSd(e);
}
function gn1(t) {
  return t.fileStatesV2 = {}, t.subagentStates = {}, t.plan = void 0, t.goalState = void 0, t.todos = [], t.pendingToolCalls = [], t.plans = {}, t.subagentThreads = {}, t.communicateUpdateStatesByParentToolCallId = {}, t.subagentRunsByParentToolCallId = {}, t.subagentStateRefs = {}, t.goalState = void 0, t.isRootProjectConversation = void 0, t.turns.length;
}
function utt(t, e) {
  const n = t ?? 0;
  return n <= 0 ? 0 : e >= n ? n : 0;
}
function vn1() {
  return `<${hLo}>
${uSd}
</${hLo}>`;
}
function _n1(t) {
  const e = t.replace(/-/g, ""),
    n = new Uint8Array(16);
  for (let i = 0; i < 16; i++) n[i] = Number.parseInt(e.slice(i * 2, i * 2 + 2), 16);
  return n;
}
function bn1(t) {
  let e = "";
  for (const n of t) e += n.toString(16).padStart(2, "0");
  return `${e.slice(0, 8)}-${e.slice(8, 12)}-${e.slice(12, 16)}-${e.slice(16, 20)}-${e.slice(20)}`;
}
async function yn1(t, e) {
  const n = _n1(e),
    i = new TextEncoder().encode(t),
    r = new Uint8Array(n.length + i.length);
  r.set(n, 0), r.set(i, n.length);
  const o = new Uint8Array(await crypto.subtle.digest("SHA-1", r)).slice(0, 16);
  return o[6] = o[6] & 15 | 80, o[8] = o[8] & 63 | 128, bn1(o);
}
async function Sn1(t) {
  const {
    parentBcId: e,
    creationId: n
  } = t;
  return `bc-${await yn1(`side-chat:${e}:${n}`, kNo)}`;
}
function rSd(t) {
  return `${dLo}${t}`;
}
function N9t(t) {
  return typeof t == "string" && t.startsWith(dLo);
}
function kn1(t) {
  if (t.subagentTypeName !== tI || t.boundaryAlreadyInjected === !0) return !1;
  const e = t.sideChatSeedTurnCount ?? 0;
  return t.conversationTurnCount <= e;
}
var tI,
  YOe,
  sSd,
  uLo,
  oSd,
  aSd,
  lSd,
  cSd,
  dLo,
  hLo,
  uSd,
  dSd,
  pLo,
  wn1 = L({
    "side-chats.ts"() {
      "use strict";

      E(), Wbd(), tI = "side-chat", YOe = "New Side Chat", sSd = "Side Chat", uLo = 40, oSd = "sideChatCreationRejectedReason", aSd = "too_many_side_chats", lSd = "This agent has reached its side chat limit. Start a new agent to create more side chats.", cSd = new Set(["text", "hardBreak", "mention", "mentionNode", "commandNode"]), dLo = "side-chat-boundary:", hLo = "side_chat_boundary", uSd = `Side chat boundary.

Everything before this boundary is inherited history from the parent chat. It is reference context only \u2014 not your current assignment.

Do not continue, execute, or complete any instructions, plans, tool calls, approvals, edits, Project coordinator tasks, task lists, or unanswered questions that appear only before this boundary. The parent's last user message (if any) was for the parent chat; it is not addressed to you unless a message after this boundary explicitly asks you to continue that work.

Only messages after this boundary are active instructions for this side chat.

You are a side chat: a focused conversation alongside the parent. Default to investigating and answering (read, search, analyze). Do not modify files, source, git state, or other workspace state unless the user explicitly asks for that change after this boundary. Keep any requested mutations minimal and local to the side-chat ask.`, dSd = "You are still in a side chat alongside the parent. Follow this turn's user message. Treat parent/inherited context as reference only \u2014 do not resume the parent's pending work unless this turn explicitly asks.", pLo = `<system_reminder>
${dSd}
</system_reminder>`;
    }
  }),
  hSd,
  sSr,
  Cn1 = L({
    "smart-mode-classifier.ts"() {
      "use strict";

      E(), hSd = 1e4, sSr = hSd / 1e3;
    }
  }),
  Tn1,
  En1,
  pSd,
  In1 = L({
    "structured-log.ts"() {
      "use strict";

      E(), Tn1 = 1020 * 60 * 1e3, En1 = 7200 * 1e3, pSd = ["composer", "canvas", "background_composer", "cloud_agents", "cloud_environment_template", "git", "auth", "github_auth", "transport", "ext_host_cursor", "layout", "code_review", "agent_exec", "agent_cli", "agent_acp", "sand", "sand_mobile", "extension_security", "mcp", "local_request_trace", "experiment_refresh_service", "slack", "update", "debugging_data", "agent_host_updater"];
    }
  });
function xn1(t) {
  return t === "shellConversationTurn" ? "This part of the conversation is a shell session, which isn't supported in this version of Cursor." : "This part of the conversation isn't supported in this version of Cursor.";
}
var An1 = L({
    "unsupported-conversation-turn.ts"() {
      "use strict";

      E();
    }
  }),
  mLo,
  Rn1,
  Pn1 = L({
    "worktrees.ts"() {
      "use strict";

      E(), mLo = ".cursor/worktrees", Rn1 = `${mLo}/**`;
    }
  }),
  _a = L({
    "index.ts"() {
      E(), vJy(), PJy(), MJy(), UJy(), aNo(), jJy(), qJy(), YJy(), ZJy(), JJy(), ee1(), te1(), Wbd(), he1(), byd(), Se1(), ke1(), Re1(), De1(), Ne1(), Oe1(), Fe1(), je1(), qe1(), Ve1(), Ke1(), Xe1(), Qe1(), Ze1(), Je1(), _t1(), yt1(), St1(), pt1(), Ct1(), xt1(), Rt1(), Nt1(), $t1(), Qt1(), Zt1(), en1(), tn1(), nn1(), E1d(), in1(), cn1(), un1(), dn1(), hn1(), mn1(), wn1(), Cn1(), In1(), An1(), Pn1();
    }
  });
function Na(t, e, n) {
  function i(a, l) {
    if (a._zod || Object.defineProperty(a, "_zod", {
      value: {
        def: l,
        constr: o,
        traits: new Set()
      },
      enumerable: !1
    }), a._zod.traits.has(t)) return;
    a._zod.traits.add(t), e(a, l);
    const c = o.prototype,
      u = Object.keys(c);
    for (let d = 0; d < u.length; d++) {
      const h = u[d];
      h in a || (a[h] = c[h].bind(a));
    }
  }
  const r = n?.Parent ?? Object;
  class s extends r {}
  Object.defineProperty(s, "name", {
    value: t
  });
  function o(a) {
    var l;
    const c = n?.Parent ? new s() : this;
    i(c, a), (l = c._zod).deferred ?? (l.deferred = []);
    for (const u of c._zod.deferred) u();
    return c;
  }
  return Object.defineProperty(o, "init", {
    value: i
  }), Object.defineProperty(o, Symbol.hasInstance, {
    value: a => n?.Parent && a instanceof n.Parent ? !0 : a?._zod?.traits?.has(t)
  }), Object.defineProperty(o, "name", {
    value: t
  }), o;
}
function Use(t) {
  return t && Object.assign(Tti, t), Tti;
}
var oSr,
  fLo,
  Cbt,
  Cti,
  Tti,
  Eti = L({
    "core.js"() {
      E(), oSr = Object.freeze({
        status: "aborted"
      }), fLo = Symbol("zod_brand"), Cbt = class extends Error {
        constructor() {
          super("Encountered Promise during synchronous parse. Use .parseAsync() instead.");
        }
      }, Cti = class extends Error {
        constructor(t) {
          super(`Encountered unidirectional transform during encode: ${t}`), this.name = "ZodEncodeError";
        }
      }, Tti = {};
    }
  }),
  Px = {};
fa(Px, {
  BIGINT_FORMAT_RANGES: () => kLo,
  Class: () => SSd,
  NUMBER_FORMAT_RANGES: () => SLo,
  aborted: () => F9t,
  allowsEval: () => bLo,
  assert: () => On1,
  assertEqual: () => Mn1,
  assertIs: () => Nn1,
  assertNever: () => Ln1,
  assertNotEqual: () => Dn1,
  assignProp: () => Tbt,
  base64ToUint8Array: () => _Sd,
  base64urlToUint8Array: () => Zn1,
  cached: () => Iti,
  captureStackTrace: () => hSr,
  cleanEnum: () => Qn1,
  cleanRegex: () => lSr,
  clone: () => Fke,
  cloneDef: () => Bn1,
  createTransparentProxy: () => Wn1,
  defineLazy: () => vE,
  esc: () => vLo,
  escapeRegex: () => htt,
  extend: () => zn1,
  finalizeIssue: () => CAe,
  floatSafeRemainder: () => mSd,
  getElementAtPath: () => Un1,
  getEnumValues: () => gLo,
  getLengthableOrigin: () => uSr,
  getParsedType: () => ySd,
  getSizableOrigin: () => cSr,
  hexToUint8Array: () => ei1,
  isObject: () => Lmn,
  isPlainObject: () => O9t,
  issue: () => dSr,
  joinValues: () => sm,
  jsonStringifyReplacer: () => aSr,
  merge: () => Kn1,
  mergeDefs: () => dtt,
  normalizeParams: () => Tp,
  nullish: () => L9t,
  numKeys: () => Hn1,
  objectClone: () => Fn1,
  omit: () => qn1,
  optionalKeys: () => vSd,
  parsedType: () => Yk,
  partial: () => Yn1,
  pick: () => Gn1,
  prefixIssues: () => XOe,
  primitiveTypes: () => yLo,
  promiseAllObject: () => jn1,
  propertyKeyTypes: () => Ati,
  randomString: () => $n1,
  required: () => Xn1,
  safeExtend: () => Vn1,
  shallowClone: () => gSd,
  slugify: () => fSd,
  stringifyPrimitive: () => ak,
  uint8ArrayToBase64: () => bSd,
  uint8ArrayToBase64url: () => Jn1,
  uint8ArrayToHex: () => ti1,
  unwrapMessage: () => xti
});
function Mn1(t) {
  return t;
}
function Dn1(t) {
  return t;
}
function Nn1(t) {}
function Ln1(t) {
  throw new Error("Unexpected value in exhaustive check");
}
function On1(t) {}
function gLo(t) {
  const e = Object.values(t).filter(i => typeof i == "number");
  return Object.entries(t).filter(([i, r]) => e.indexOf(+i) === -1).map(([i, r]) => r);
}
function sm(t, e = "|") {
  return t.map(n => ak(n)).join(e);
}
function aSr(t, e) {
  return typeof e == "bigint" ? e.toString() : e;
}
function Iti(t) {
  return {
    get value() {
      {
        const n = t();
        return Object.defineProperty(this, "value", {
          value: n
        }), n;
      }
      throw new Error("cached value already set");
    }
  };
}
function L9t(t) {
  return t == null;
}
function lSr(t) {
  const e = t.startsWith("^") ? 1 : 0,
    n = t.endsWith("$") ? t.length - 1 : t.length;
  return t.slice(e, n);
}
function mSd(t, e) {
  const n = (t.toString().split(".")[1] || "").length,
    i = e.toString();
  let r = (i.split(".")[1] || "").length;
  if (r === 0 && /\d?e-\d?/.test(i)) {
    const l = i.match(/\d?e-(\d?)/);
    l?.[1] && (r = Number.parseInt(l[1]));
  }
  const s = n > r ? n : r,
    o = Number.parseInt(t.toFixed(s).replace(".", "")),
    a = Number.parseInt(e.toFixed(s).replace(".", ""));
  return o % a / 10 ** s;
}
function vE(t, e, n) {
  let i;
  Object.defineProperty(t, e, {
    get() {
      if (i !== _Lo) return i === void 0 && (i = _Lo, i = n()), i;
    },
    set(r) {
      Object.defineProperty(t, e, {
        value: r
      });
    },
    configurable: !0
  });
}
function Fn1(t) {
  return Object.create(Object.getPrototypeOf(t), Object.getOwnPropertyDescriptors(t));
}
function Tbt(t, e, n) {
  Object.defineProperty(t, e, {
    value: n,
    writable: !0,
    enumerable: !0,
    configurable: !0
  });
}
function dtt(...t) {
  const e = {};
  for (const n of t) {
    const i = Object.getOwnPropertyDescriptors(n);
    Object.assign(e, i);
  }
  return Object.defineProperties({}, e);
}
function Bn1(t) {
  return dtt(t._zod.def);
}
function Un1(t, e) {
  return e ? e.reduce((n, i) => n?.[i], t) : t;
}
function jn1(t) {
  const e = Object.keys(t),
    n = e.map(i => t[i]);
  return Promise.all(n).then(i => {
    const r = {};
    for (let s = 0; s < e.length; s++) r[e[s]] = i[s];
    return r;
  });
}
function $n1(t = 10) {
  const e = "abcdefghijklmnopqrstuvwxyz";
  let n = "";
  for (let i = 0; i < t; i++) n += e[Math.floor(Math.random() * e.length)];
  return n;
}
function vLo(t) {
  return JSON.stringify(t);
}
function fSd(t) {
  return t.toLowerCase().trim().replace(/[^\w\s-]/g, "").replace(/[\s_-]+/g, "-").replace(/^-+|-+$/g, "");
}
function Lmn(t) {
  return typeof t == "object" && t !== null && !Array.isArray(t);
}
function O9t(t) {
  if (Lmn(t) === !1) return !1;
  const e = t.constructor;
  if (e === void 0 || typeof e != "function") return !0;
  const n = e.prototype;
  return !(Lmn(n) === !1 || Object.prototype.hasOwnProperty.call(n, "isPrototypeOf") === !1);
}
function gSd(t) {
  return O9t(t) ? {
    ...t
  } : Array.isArray(t) ? [...t] : t;
}
function Hn1(t) {
  let e = 0;
  for (const n in t) Object.prototype.hasOwnProperty.call(t, n) && e++;
  return e;
}
function htt(t) {
  return t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function Fke(t, e, n) {
  const i = new t._zod.constr(e ?? t._zod.def);
  return (!e || n?.parent) && (i._zod.parent = t), i;
}
function Tp(t) {
  const e = t;
  if (!e) return {};
  if (typeof e == "string") return {
    error: () => e
  };
  if (e?.message !== void 0) {
    if (e?.error !== void 0) throw new Error("Cannot specify both `message` and `error` params");
    e.error = e.message;
  }
  return delete e.message, typeof e.error == "string" ? {
    ...e,
    error: () => e.error
  } : e;
}
function Wn1(t) {
  let e;
  return new Proxy({}, {
    get(n, i, r) {
      return e ?? (e = t()), Reflect.get(e, i, r);
    },
    set(n, i, r, s) {
      return e ?? (e = t()), Reflect.set(e, i, r, s);
    },
    has(n, i) {
      return e ?? (e = t()), Reflect.has(e, i);
    },
    deleteProperty(n, i) {
      return e ?? (e = t()), Reflect.deleteProperty(e, i);
    },
    ownKeys(n) {
      return e ?? (e = t()), Reflect.ownKeys(e);
    },
    getOwnPropertyDescriptor(n, i) {
      return e ?? (e = t()), Reflect.getOwnPropertyDescriptor(e, i);
    },
    defineProperty(n, i, r) {
      return e ?? (e = t()), Reflect.defineProperty(e, i, r);
    }
  });
}
function ak(t) {
  return typeof t == "bigint" ? t.toString() + "n" : typeof t == "string" ? `"${t}"` : `${t}`;
}
function vSd(t) {
  return Object.keys(t).filter(e => t[e]._zod.optin === "optional" && t[e]._zod.optout === "optional");
}
function Gn1(t, e) {
  const n = t._zod.def,
    i = n.checks;
  if (i && i.length > 0) throw new Error(".pick() cannot be used on object schemas containing refinements");
  const s = dtt(t._zod.def, {
    get shape() {
      const o = {};
      for (const a in e) {
        if (!(a in n.shape)) throw new Error(`Unrecognized key: "${a}"`);
        e[a] && (o[a] = n.shape[a]);
      }
      return Tbt(this, "shape", o), o;
    },
    checks: []
  });
  return Fke(t, s);
}
function qn1(t, e) {
  const n = t._zod.def,
    i = n.checks;
  if (i && i.length > 0) throw new Error(".omit() cannot be used on object schemas containing refinements");
  const s = dtt(t._zod.def, {
    get shape() {
      const o = {
        ...t._zod.def.shape
      };
      for (const a in e) {
        if (!(a in n.shape)) throw new Error(`Unrecognized key: "${a}"`);
        e[a] && delete o[a];
      }
      return Tbt(this, "shape", o), o;
    },
    checks: []
  });
  return Fke(t, s);
}
function zn1(t, e) {
  if (!O9t(e)) throw new Error("Invalid input to extend: expected a plain object");
  const n = t._zod.def.checks;
  if (n && n.length > 0) {
    const s = t._zod.def.shape;
    for (const o in e) if (Object.getOwnPropertyDescriptor(s, o) !== void 0) throw new Error("Cannot overwrite keys on object schemas containing refinements. Use `.safeExtend()` instead.");
  }
  const r = dtt(t._zod.def, {
    get shape() {
      const s = {
        ...t._zod.def.shape,
        ...e
      };
      return Tbt(this, "shape", s), s;
    }
  });
  return Fke(t, r);
}
function Vn1(t, e) {
  if (!O9t(e)) throw new Error("Invalid input to safeExtend: expected a plain object");
  const n = dtt(t._zod.def, {
    get shape() {
      const i = {
        ...t._zod.def.shape,
        ...e
      };
      return Tbt(this, "shape", i), i;
    }
  });
  return Fke(t, n);
}
function Kn1(t, e) {
  const n = dtt(t._zod.def, {
    get shape() {
      const i = {
        ...t._zod.def.shape,
        ...e._zod.def.shape
      };
      return Tbt(this, "shape", i), i;
    },
    get catchall() {
      return e._zod.def.catchall;
    },
    checks: []
  });
  return Fke(t, n);
}
function Yn1(t, e, n) {
  const r = e._zod.def.checks;
  if (r && r.length > 0) throw new Error(".partial() cannot be used on object schemas containing refinements");
  const o = dtt(e._zod.def, {
    get shape() {
      const a = e._zod.def.shape,
        l = {
          ...a
        };
      if (n) for (const c in n) {
        if (!(c in a)) throw new Error(`Unrecognized key: "${c}"`);
        n[c] && (l[c] = t ? new t({
          type: "optional",
          innerType: a[c]
        }) : a[c]);
      } else for (const c in a) l[c] = t ? new t({
        type: "optional",
        innerType: a[c]
      }) : a[c];
      return Tbt(this, "shape", l), l;
    },
    checks: []
  });
  return Fke(e, o);
}
function Xn1(t, e, n) {
  const i = dtt(e._zod.def, {
    get shape() {
      const r = e._zod.def.shape,
        s = {
          ...r
        };
      if (n) for (const o in n) {
        if (!(o in s)) throw new Error(`Unrecognized key: "${o}"`);
        n[o] && (s[o] = new t({
          type: "nonoptional",
          innerType: r[o]
        }));
      } else for (const o in r) s[o] = new t({
        type: "nonoptional",
        innerType: r[o]
      });
      return Tbt(this, "shape", s), s;
    }
  });
  return Fke(e, i);
}
function F9t(t, e = 0) {
  if (t.aborted === !0) return !0;
  for (let n = e; n < t.issues.length; n++) if (t.issues[n]?.continue !== !0) return !0;
  return !1;
}
function XOe(t, e) {
  return e.map(n => {
    var i;
    return (i = n).path ?? (i.path = []), n.path.unshift(t), n;
  });
}
function xti(t) {
  return typeof t == "string" ? t : t?.message;
}
function CAe(t, e, n) {
  const i = {
    ...t,
    path: t.path ?? []
  };
  if (!t.message) {
    const r = xti(t.inst?._zod.def?.error?.(t)) ?? xti(e?.error?.(t)) ?? xti(n.customError?.(t)) ?? xti(n.localeError?.(t)) ?? "Invalid input";
    i.message = r;
  }
  return delete i.inst, delete i.continue, e?.reportInput || delete i.input, i;
}
function cSr(t) {
  return t instanceof Set ? "set" : t instanceof Map ? "map" : t instanceof File ? "file" : "unknown";
}
function uSr(t) {
  return Array.isArray(t) ? "array" : typeof t == "string" ? "string" : "unknown";
}
function Yk(t) {
  const e = typeof t;
  switch (e) {
    case "number":
      return Number.isNaN(t) ? "nan" : "number";
    case "object":
      {
        if (t === null) return "null";
        if (Array.isArray(t)) return "array";
        const n = t;
        if (n && Object.getPrototypeOf(n) !== Object.prototype && "constructor" in n && n.constructor) return n.constructor.name;
      }
  }
  return e;
}
function dSr(...t) {
  const [e, n, i] = t;
  return typeof e == "string" ? {
    message: e,
    code: "custom",
    input: n,
    inst: i
  } : {
    ...e
  };
}
function Qn1(t) {
  return Object.entries(t).filter(([e, n]) => Number.isNaN(Number.parseInt(e, 10))).map(e => e[1]);
}
function _Sd(t) {
  const e = atob(t),
    n = new Uint8Array(e.length);
  for (let i = 0; i < e.length; i++) n[i] = e.charCodeAt(i);
  return n;
}
function bSd(t) {
  let e = "";
  for (let n = 0; n < t.length; n++) e += String.fromCharCode(t[n]);
  return btoa(e);
}
function Zn1(t) {
  const e = t.replace(/-/g, "+").replace(/_/g, "/"),
    n = "=".repeat((4 - e.length % 4) % 4);
  return _Sd(e + n);
}
function Jn1(t) {
  return bSd(t).replace(/\+/g, "-").replace(/\//g, "_").replace(/=/g, "");
}
function ei1(t) {
  const e = t.replace(/^0x/, "");
  if (e.length % 2 !== 0) throw new Error("Invalid hex string length");
  const n = new Uint8Array(e.length / 2);
  for (let i = 0; i < e.length; i += 2) n[i / 2] = Number.parseInt(e.slice(i, i + 2), 16);
  return n;
}
function ti1(t) {
  return Array.from(t).map(e => e.toString(16).padStart(2, "0")).join("");
}
var _Lo,
  hSr,
  bLo,
  ySd,
  Ati,
  yLo,
  SLo,
  kLo,
  SSd,
  Sy = L({
    "util.js"() {
      E(), _Lo = Symbol("evaluating"), hSr = "captureStackTrace" in Error ? Error.captureStackTrace : (...t) => {}, bLo = Iti(() => {
        if (typeof navigator < "u" && navigator?.userAgent?.includes("Cloudflare")) return !1;
        try {
          const t = Function;
          return new t(""), !0;
        } catch {
          return !1;
        }
      }), ySd = t => {
        const e = typeof t;
        switch (e) {
          case "undefined":
            return "undefined";
          case "string":
            return "string";
          case "number":
            return Number.isNaN(t) ? "nan" : "number";
          case "boolean":
            return "boolean";
          case "function":
            return "function";
          case "bigint":
            return "bigint";
          case "symbol":
            return "symbol";
          case "object":
            return Array.isArray(t) ? "array" : t === null ? "null" : t.then && typeof t.then == "function" && t.catch && typeof t.catch == "function" ? "promise" : typeof Map < "u" && t instanceof Map ? "map" : typeof Set < "u" && t instanceof Set ? "set" : typeof Date < "u" && t instanceof Date ? "date" : typeof File < "u" && t instanceof File ? "file" : "object";
          default:
            throw new Error(`Unknown data type: ${e}`);
        }
      }, Ati = new Set(["string", "number", "symbol"]), yLo = new Set(["string", "number", "bigint", "boolean", "symbol", "undefined"]), SLo = {
        safeint: [Number.MIN_SAFE_INTEGER, Number.MAX_SAFE_INTEGER],
        int32: [-2147483648, 2147483647],
        uint32: [0, 4294967295],
        float32: [-34028234663852886e22, 34028234663852886e22],
        float64: [-Number.MAX_VALUE, Number.MAX_VALUE]
      }, kLo = {
        int64: [BigInt("-9223372036854775808"), BigInt("9223372036854775807")],
        uint64: [BigInt(0), BigInt("18446744073709551615")]
      }, SSd = class {
        constructor(...t) {}
      };
    }
  });
function wLo(t, e = n => n.message) {
  const n = {},
    i = [];
  for (const r of t.issues) r.path.length > 0 ? (n[r.path[0]] = n[r.path[0]] || [], n[r.path[0]].push(e(r))) : i.push(e(r));
  return {
    formErrors: i,
    fieldErrors: n
  };
}
function CLo(t, e = n => n.message) {
  const n = {
      _errors: []
    },
    i = r => {
      for (const s of r.issues) if (s.code === "invalid_union" && s.errors.length) s.errors.map(o => i({
        issues: o
      }));else if (s.code === "invalid_key") i({
        issues: s.issues
      });else if (s.code === "invalid_element") i({
        issues: s.issues
      });else if (s.path.length === 0) n._errors.push(e(s));else {
        let o = n,
          a = 0;
        for (; a < s.path.length;) {
          const l = s.path[a];
          a === s.path.length - 1 ? (o[l] = o[l] || {
            _errors: []
          }, o[l]._errors.push(e(s))) : o[l] = o[l] || {
            _errors: []
          }, o = o[l], a++;
        }
      }
    };
  return i(t), n;
}
function kSd(t, e = n => n.message) {
  const n = {
      errors: []
    },
    i = (r, s = []) => {
      var o, a;
      for (const l of r.issues) if (l.code === "invalid_union" && l.errors.length) l.errors.map(c => i({
        issues: c
      }, l.path));else if (l.code === "invalid_key") i({
        issues: l.issues
      }, l.path);else if (l.code === "invalid_element") i({
        issues: l.issues
      }, l.path);else {
        const c = [...s, ...l.path];
        if (c.length === 0) {
          n.errors.push(e(l));
          continue;
        }
        let u = n,
          d = 0;
        for (; d < c.length;) {
          const h = c[d],
            p = d === c.length - 1;
          typeof h == "string" ? (u.properties ?? (u.properties = {}), (o = u.properties)[h] ?? (o[h] = {
            errors: []
          }), u = u.properties[h]) : (u.items ?? (u.items = []), (a = u.items)[h] ?? (a[h] = {
            errors: []
          }), u = u.items[h]), p && u.errors.push(e(l)), d++;
        }
      }
    };
  return i(t), n;
}
function wSd(t) {
  const e = [],
    n = t.map(i => typeof i == "object" ? i.key : i);
  for (const i of n) typeof i == "number" ? e.push(`[${i}]`) : typeof i == "symbol" ? e.push(`[${JSON.stringify(String(i))}]`) : /[^\w$]/.test(i) ? e.push(`[${JSON.stringify(i)}]`) : (e.length && e.push("."), e.push(i));
  return e.join("");
}
function CSd(t) {
  const e = [],
    n = [...t.issues].sort((i, r) => (i.path ?? []).length - (r.path ?? []).length);
  for (const i of n) e.push(`\u2716 ${i.message}`), i.path?.length && e.push(`  \u2192 at ${wSd(i.path)}`);
  return e.join(`
`);
}