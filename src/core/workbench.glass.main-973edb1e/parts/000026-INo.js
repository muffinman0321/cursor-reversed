function INo(t) {
  try {
    const e = t.includes("://") ? t : `https://${t}`,
      n = new URL(e);
    n.username = "", n.password = "";
    let i = n.pathname.toLowerCase();
    return i.endsWith("/") && (i = i.slice(0, -1)), i.endsWith(".git") && (i = i.slice(0, -4)), `${n.hostname.toLowerCase()}${i}`;
  } catch {
    return t.toLowerCase();
  }
}
function we1(t) {
  try {
    const e = t.includes("://") ? t : `https://${t}`;
    let i = new URL(e).pathname;
    i.endsWith("/") && (i = i.slice(0, -1)), i.endsWith(".git") && (i = i.slice(0, -4));
    const r = i.split("/").filter(Boolean);
    return r[r.length - 1] ?? "workspace";
  } catch {
    return "workspace";
  }
}
function Ce1(t) {
  try {
    const e = t.includes("://") ? t : `https://${t}`,
      n = new URL(e).pathname.split("/").filter(Boolean),
      i = n[0] === "git" ? n[1] : n[0];
    return i === void 0 || i.length === 0 ? void 0 : i;
  } catch {
    return;
  }
}
function Te1(t) {
  try {
    const e = t.includes("://") ? t : `https://${t}`,
      n = new URL(e).pathname.split("/").filter(Boolean),
      i = n.slice(n[0] === "git" ? 1 : 0, -1);
    return i[i.length - 1] === "_git" ? i.slice(0, -1) : i;
  } catch {
    return [];
  }
}
function Ee1(t) {
  let e = t;
  try {
    e = decodeURIComponent(t);
  } catch {}
  return e.replace(/[^A-Za-z0-9._-]+/g, "-").replace(/^[-.]+|-+$/g, "");
}
function Cyd(t, e) {
  return [...Te1(t), e].map(Ee1).filter(n => n.length > 0).join("-");
}
function Ie1(t, e) {
  let n = 3735928559 ^ e,
    i = 1103547991 ^ e;
  for (let r = 0; r < t.length; r++) {
    const s = t.charCodeAt(r);
    n = Math.imul(n ^ s, 2654435761), i = Math.imul(i ^ s, 1597334677);
  }
  return n = Math.imul(n ^ n >>> 16, 2246822507) ^ Math.imul(i ^ i >>> 13, 3266489909), i = Math.imul(i ^ i >>> 16, 2246822507) ^ Math.imul(n ^ n >>> 13, 3266489909), 4294967296 * (2097151 & i) + (n >>> 0);
}
function xe1(t) {
  return [0, 1].map(e => Ie1(t, e).toString(36).padStart(11, "0")).join("");
}
function Ae1(t) {
  const e = INo(t),
    [n, ...i] = e.split("/");
  return n !== void 0 && Iyd.test(n) && i.length === 3 && i[0] === "git" ? [n, ...i.slice(1)].join("/") : e;
}
function Tyd(t, e) {
  const n = xe1(Ae1(e)),
    i = t.slice(0, xNo - n.length - 1).replace(/-+$/, "");
  return i.length === 0 ? n : `${i}-${n}`;
}
function Eyd(t) {
  const e = new Map(t.map(r => [INo(r), r])),
    n = new Map(),
    i = r => {
      const s = e.get(INo(r)) ?? r,
        o = we1(s);
      switch (n.get(s)) {
        case void 0:
          return o;
        case "owner":
          {
            const a = Ce1(s);
            return a === void 0 ? o : `${a}-${o}`;
          }
        case "namespace":
          {
            const a = Cyd(s, o);
            return a.length === 0 || a.length > xNo ? Tyd(a, s) : a;
          }
        case "hashed":
          return Tyd(Cyd(s, o), s);
      }
    };
  for (;;) {
    const r = new Map();
    for (const a of t) {
      const l = i(a);
      r.set(l, (r.get(l) ?? 0) + 1);
    }
    const s = a => (r.get(i(a)) ?? 0) > 1,
      o = xyd.map(([a, l]) => ({
        to: l,
        colliding: t.filter(c => n.get(c) === a && s(c))
      })).find(({
        colliding: a
      }) => a.length > 0);
    if (o === void 0) return i;
    for (const a of o.colliding) n.set(a, o.to);
  }
}
var xNo,
  Iyd,
  xyd,
  Re1 = L({
    "multi-repo-clone-dirs.ts"() {
      "use strict";

      E(), xNo = 128, Iyd = /^origin(-[a-z0-9]+)?\.cursor\.com$/i, xyd = [[void 0, "owner"], ["owner", "namespace"], ["namespace", "hashed"]];
    }
  });
function ANo(t) {
  return t.pluginId !== void 0 && t.pluginId !== null && t.pluginId.length > 0;
}
function Ayd(t) {
  return t.isTeamServer === !0 || t.source === "team";
}
function Pe1(t, e) {
  switch (e) {
    case "plugin":
      return ANo(t);
    case "team":
      return Ayd(t) && !ANo(t);
    case "user":
      return !Ayd(t) && !ANo(t);
  }
}
function RNo(t) {
  const e = t.toLowerCase();
  if (e.endsWith(H1r) && e.length > H1r.length) return {
    baseName: t.slice(0, -H1r.length),
    sourceHint: "plugin"
  };
  if (e.endsWith(W1r) && e.length > W1r.length) return {
    baseName: t.slice(0, -W1r.length),
    sourceHint: "team"
  };
}
function Me1(t) {
  const e = t.trim();
  return e.length === 0 ? "MCP server" : RNo(e)?.baseName || e;
}
function Ryd(t) {
  return t.length === 1 ? t[0] : void 0;
}
function Pyd(t, e) {
  return t.filter(n => n.name.toLowerCase() === e);
}
function Myd(t, e) {
  const n = e.trim();
  if (n.length === 0) return;
  const i = n.toLowerCase(),
    r = Pyd(t, i);
  if (r.length > 0) return Ryd(r);
  const s = RNo(n);
  if (s === void 0) return;
  const o = Pyd(t, s.baseName.toLowerCase());
  if (o.length <= 1) return o[0];
  const a = o.filter(l => Pe1(l, s.sourceHint));
  return Ryd(a);
}
function PNo(t) {
  const e = t?.trim();
  if (e) try {
    return new URL(e).protocol !== "https:" ? void 0 : e;
  } catch {
    return;
  }
}
var H1r,
  W1r,
  De1 = L({
    "cloud-mcp-runtime-identity.ts"() {
      "use strict";

      E(), H1r = "-plugin", W1r = "-team";
    }
  });
function Dyd(t, e) {
  return e === "error" ? t.failedLabel ?? t.runningLabel : e === "running" ? t.runningLabel : t.doneLabel;
}
var Nyd,
  Lyd,
  Ne1 = L({
    "cloud-setup-copy.ts"() {
      "use strict";

      E(), Nyd = {
        prepareEnvironment: {
          runningLabel: "Preparing environment",
          doneLabel: "Prepared environment",
          failedLabel: "Failed to prepare environment"
        },
        createCloudWorkspace: {
          runningLabel: "Creating cloud workspace",
          doneLabel: "Created cloud workspace",
          failedLabel: "Failed to create cloud workspace"
        },
        restoreWorkspaceFiles: {
          runningLabel: "Restoring workspace files",
          doneLabel: "Restored workspace files",
          failedLabel: "Failed to restore workspace files"
        },
        setUpRepository: {
          runningLabel: "Setting up repository",
          doneLabel: "Set up repository",
          failedLabel: "Failed to set up repository"
        },
        startAgentServices: {
          runningLabel: "Starting agent services",
          doneLabel: "Started agent services",
          failedLabel: "Failed to start agent services"
        },
        installDependencies: {
          runningLabel: "Installing dependencies",
          doneLabel: "Installed dependencies",
          failedLabel: "Failed to install dependencies"
        },
        runWorkspaceSetup: {
          runningLabel: "Running workspace setup",
          doneLabel: "Ran workspace setup",
          failedLabel: "Failed to run workspace setup"
        },
        installExtensions: {
          runningLabel: "Installing extensions",
          doneLabel: "Installed extensions",
          failedLabel: "Failed to install extensions"
        },
        provisionSandbox: {
          runningLabel: "Provisioning sandbox",
          doneLabel: "Provisioned sandbox",
          failedLabel: "Failed to provision sandbox"
        },
        completeSetup: {
          runningLabel: "Completing setup",
          doneLabel: "Completed setup",
          failedLabel: "Failed to complete setup"
        },
        dockerBuild: {
          runningLabel: "Building image",
          doneLabel: "Built image",
          failedLabel: "Failed to build image"
        },
        pullDockerImages: {
          runningLabel: "Pulling Docker images",
          doneLabel: "Pulled Docker images",
          failedLabel: "Failed to pull Docker images"
        },
        saveSnapshot: {
          runningLabel: "Saving snapshot for faster startup",
          doneLabel: "Saved snapshot",
          failedLabel: "Failed to save snapshot"
        },
        waitForWorker: {
          runningLabel: "Waiting for a worker",
          doneLabel: "Worker ready",
          failedLabel: "Failed waiting for a worker"
        },
        gitReposSetup: {
          runningLabel: "Setting up repositories",
          doneLabel: "Set up repositories",
          failedLabel: "Failed to set up repositories"
        },
        gitRepoSetup: {
          runningLabel: "Setting up repository",
          doneLabel: "Set up repository",
          failedLabel: "Failed to set up repository"
        }
      }, Lyd = {
        settingUp: "Setting up environment",
        ready: "Environment ready",
        readyWithWarnings: "Environment ready with warnings",
        failed: "Failed to set up environment"
      };
    }
  });
function Oyd(t) {
  const e = t.email?.trim().toLowerCase();
  return e !== void 0 && Byd.includes(e);
}
var MNo,
  Fyd,
  Le1,
  Byd,
  Oe1 = L({
    "commit-identity.ts"() {
      "use strict";

      E(), MNo = "cursoragent@cursor.com", Fyd = "Cursor", Le1 = `Co-authored-by: ${Fyd} <${MNo}>`, Byd = [MNo, "noreply@cursor.com"];
    }
  }),
  yti,
  Fe1 = L({
    "composer.ts"() {
      "use strict";

      E(), yti = 8 * 1024 * 1024;
    }
  });
function Be1(t) {
  switch (t.kind) {
    case "step":
      return "Failed to hydrate conversation step from conversation state.";
    case "toolCall":
      return `Failed to hydrate tool call "${t.toolCase}" from conversation state.`;
    case "unsupportedToolCall":
      return `This tool ("${t.toolCase}") isn't supported in this version of Cursor.`;
    case "userMessage":
      return "Failed to hydrate user message from conversation state.";
    case "turn":
      return "Failed to hydrate conversation turn from conversation state.";
  }
}
function Ue1(t) {
  const {
    subject: e,
    error: n
  } = t;
  return {
    toolName: e.kind === "toolCall" || e.kind === "unsupportedToolCall" ? e.toolCase : "unknown",
    clientVisibleErrorMessage: Be1(e),
    modelVisibleErrorMessage: n instanceof Error ? n.message : String(n)
  };
}
var je1 = L({
  "conversation-hydration-error.ts"() {
    "use strict";

    E();
  }
});
function DNo(t) {
  return typeof t == "string" && t.length > 0;
}
function $e1(t) {
  return typeof t == "object" && t !== null && !Array.isArray(t);
}
function He1(t) {
  return t === void 0 || typeof t == "boolean";
}
function We1(t) {
  return new TextEncoder().encode(t).byteLength;
}
function Ge1(t) {
  if (!(!$e1(t) || typeof t.type != "string")) {
    if (t.type === "listThreads") return {
      type: "listThreads"
    };
    if (!(t.type !== "sendMessage" || !DNo(t.threadId) || typeof t.text != "string" || We1(t.text) > Uyd || !He1(t.force))) return {
      type: "sendMessage",
      threadId: t.threadId,
      text: t.text,
      ...(t.force === void 0 ? {} : {
        force: t.force
      })
    };
  }
}
var Uyd,
  NNo,
  qe1 = L({
    "desktop-bridge.ts"() {
      "use strict";

      E(), Uyd = 256 * 1024, NNo = 200;
    }
  });
function ze1(t) {
  return typeof t == "number" && Number.isInteger(t) && t >= LNo && t <= ONo ? t : G1r;
}
var jyd,
  $yd,
  G1r,
  LNo,
  ONo,
  Ve1 = L({
    "environment-setup.ts"() {
      "use strict";

      E(), jyd = "environment_setup_resume_config", $yd = "max_resume_age_ms", G1r = 10080 * 60 * 1e3, LNo = 3600 * 1e3, ONo = 720 * 60 * 60 * 1e3;
    }
  }),
  Hyd,
  Wyd,
  Ke1 = L({
    "error-codes.ts"() {
      "use strict";

      E(), Hyd = {
        FILE_BINARY_ERROR: "File seems to be binary and cannot be opened as text"
      }, Wyd = Hyd;
    }
  });
function Ye1(t) {
  if (!t) return !1;
  const e = /git version (\d+)\.(\d+)/.exec(t);
  if (!e) return !1;
  const n = Number(e[1]),
    i = Number(e[2]);
  return n > q1r.major || n === q1r.major && i >= q1r.minor;
}
function $de(t) {
  const e = t?.trim().toLowerCase();
  if (e) return /^(?:[0-9a-f]{40}|[0-9a-f]{64})$/.test(e) ? e : void 0;
}
var q1r,
  Xe1 = L({
    "git.ts"() {
      "use strict";

      E(), q1r = {
        major: 2,
        minor: 29
      };
    }
  }),
  Gyd,
  qyd,
  z1r,
  Qe1 = L({
    "git-diff.ts"() {
      "use strict";

      E(), Gyd = 1e4, qyd = 4, z1r = Gyd * qyd;
    }
  }),
  ltt,
  Ze1 = L({
    "glass-perf-vote-config.ts"() {
      "use strict";

      E(), ltt = {
        enabled: !1,
        tagLabel: "Perf vibe check",
        yellowTooltip: "Report slow perf experience",
        redTooltip: "Report disruptive perf experience",
        yellowTitle: "Slow perf",
        redTitle: "Disruptive perf",
        noteSubtitle: "Add a note? (optional)",
        notePlaceholder: "What happened? e.g. switching chats took ~5s"
      };
    }
  }),
  zyd,
  Je1 = L({
    "glass-headless-shell-event.ts"() {
      "use strict";

      E(), zyd = "glass.headlessShellEvent";
    }
  });
function FNo(t) {
  return t.identifier === P9t.identifier && t.serverUrl === P9t.serverUrl;
}
function BNo(t) {
  if (t === void 0) return;
  let e;
  try {
    e = new URL(t);
  } catch {
    return;
  }
  if (!(e.protocol !== "https:" || e.hostname.toLowerCase() !== Qyd || e.port !== "")) return Vyd(t);
}
function Vyd(t) {
  if (t === void 0) return;
  let e;
  try {
    e = new URL(t);
  } catch {
    return;
  }
  return /^\/rest-mcp\/([^/]+)\/mcp\/?$/.exec(e.pathname)?.[1];
}
function et1(t) {
  if (typeof t != "object" || t === null) return {};
  const e = t,
    n = typeof e.cursor_client_id == "string" && e.cursor_client_id.length > 0 ? e.cursor_client_id : void 0;
  let i;
  if (typeof e.cursor_authorization_params == "object" && e.cursor_authorization_params !== null) {
    const r = Object.entries(e.cursor_authorization_params).filter(s => typeof s[1] == "string");
    r.length > 0 && (i = Object.fromEntries(r));
  }
  return {
    ...(n !== void 0 ? {
      clientId: n
    } : {}),
    ...(e.cursor_omit_resource_indicator === !0 ? {
      omitResourceIndicator: !0
    } : {}),
    ...(e.cursor_omit_consent_prompt === !0 ? {
      omitConsentPrompt: !0
    } : {}),
    ...(i !== void 0 ? {
      authorizationParams: i
    } : {}),
    ...(e.cursor_rejects_custom_scheme_redirects === !0 ? {
      rejectsCustomSchemeRedirects: !0
    } : {}),
    ...(e.cursor_unauthenticated_connect === !0 ? {
      unauthenticatedConnect: !0
    } : {}),
    ...(e.cursor_loopback_ipv4 === !0 ? {
      loopbackIpv4: !0
    } : {}),
    ...(e.cursor_backend_only_token_exchange === !0 ? {
      backendOnlyTokenExchange: !0
    } : {})
  };
}
function tt1(t) {
  return qNo.get(t.toLowerCase());
}
function nt1(t) {
  try {
    const e = new URL(t);
    if (e.hostname === "localhost" || e.hostname === "127.0.0.1") return `${e.origin}/agents/mcp/oauth/callback`;
  } catch {}
  return K1r;
}
function it1(t) {
  const e = new URL(ctt);
  return e.port = String(t), e.toString();
}
function rt1(t) {
  const e = t.lastIndexOf(X1r);
  return e === -1 || !u1d.has(t.slice(e + X1r.length)) ? t : t.slice(0, e);
}
function UNo(t) {
  return `${t}://${zNo}${n1d}`;
}
function st1(t) {
  try {
    const e = new URL(t);
    if (e.protocol !== "http:") return !1;
    const n = e.hostname;
    return n === "localhost" || n === "127.0.0.1" || n === "[::1]";
  } catch {
    return !1;
  }
}
function ot1(t) {
  const e = t.redirectUrl ?? ctt;
  if (t.loopbackIpv4 !== !0 || !st1(e)) return e;
  const n = new URL(e);
  return n.hostname = d1d, n.toString();
}
var Kyd,
  jNo,
  P9t,
  $No,
  HNo,
  kbt,
  V1r,
  Yyd,
  Xyd,
  Qyd,
  WNo,
  Zyd,
  Jyd,
  at1,
  lt1,
  GNo,
  qNo,
  e1d,
  ct1,
  t1d,
  zNo,
  n1d,
  i1d,
  r1d,
  K1r,
  s1d,
  ctt,
  o1d,
  a1d,
  Y1r,
  l1d,
  X1r,
  c1d,
  ut1,
  u1d,
  d1d,
  dt1,
  h1d,
  ht1,
  pt1 = L({
    "mcp.ts"() {
      "use strict";

      E(), Kyd = "\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022", jNo = "cursor/requiresConfirmation", P9t = {
        identifier: "cursor-origin",
        serverUrl: "https://api.origin.cursor.com/mcp"
      }, $No = "https://grok.com/connectors-oauth-exchange-code/", HNo = "https://x.com/i/connectors/oauth_callback", kbt = {
        provider: "google-workspace",
        clientRegistration: "static",
        unauthenticatedConnect: !0,
        rejectsCustomSchemeRedirects: !0,
        authorizationParams: {
          access_type: "offline",
          prompt: "select_account consent"
        }
      }, V1r = {
        provider: "x-money",
        clientRegistration: "static",
        rejectsCustomSchemeRedirects: !0,
        unauthenticatedConnect: !1,
        backendOnlyTokenExchange: !0,
        registeredAppRedirectUris: [$No, HNo]
      }, Yyd = {
        provider: "hubspot",
        clientRegistration: "static",
        rejectsCustomSchemeRedirects: !0,
        unauthenticatedConnect: !1,
        backendOnlyTokenExchange: !0
      }, Xyd = "cursor.hostedMcpRouting.reportState", Qyd = "api.cursor.com", WNo = "x-cursor-auth", Zyd = {
        notConnected: "scm_not_connected",
        tokenUnavailable: "scm_token_unavailable",
        tokenRejected: "scm_token_rejected",
        repoNotAccessible: "scm_repo_not_accessible",
        orgBlocked: "scm_org_blocked"
      }, Jyd = {
        originNotEnabled: "origin_not_enabled",
        teamDisabled: "team_disabled",
        admissionRejected: "admission_rejected"
      }, at1 = new Set(Object.values(Zyd)), lt1 = new Set(Object.values(Jyd)), GNo = {
        provider: "grok-connectors",
        clientRegistration: "static",
        rejectsCustomSchemeRedirects: !0,
        unauthenticatedConnect: !1,
        scopes: ["grok-plugins:access", "offline_access"]
      }, qNo = new Map([["gmailmcp.googleapis.com", {
        ...kbt,
        scopes: ["https://www.googleapis.com/auth/gmail.readonly", "https://www.googleapis.com/auth/gmail.compose", "https://www.googleapis.com/auth/gmail.modify"]
      }], ["drivemcp.googleapis.com", {
        ...kbt,
        scopes: ["https://www.googleapis.com/auth/drive.readonly", "https://www.googleapis.com/auth/drive.file"]
      }], ["calendarmcp.googleapis.com", {
        ...kbt,
        scopes: ["https://www.googleapis.com/auth/calendar.events", "https://www.googleapis.com/auth/calendar.calendarlist.readonly", "https://www.googleapis.com/auth/calendar.events.readonly", "https://www.googleapis.com/auth/calendar.events.freebusy"]
      }], ["docsmcp.googleapis.com", {
        ...kbt,
        scopes: ["https://www.googleapis.com/auth/documents"]
      }], ["sheetsmcp.googleapis.com", {
        ...kbt,
        scopes: ["https://www.googleapis.com/auth/spreadsheets"]
      }], ["slidesmcp.googleapis.com", {
        ...kbt,
        scopes: ["https://www.googleapis.com/auth/presentations"]
      }], ["bigquery.googleapis.com", {
        ...kbt,
        scopes: ["https://www.googleapis.com/auth/bigquery"]
      }], ["api.x.com", {
        provider: "x",
        clientRegistration: "static",
        unauthenticatedConnect: !1,
        rejectsCustomSchemeRedirects: !1,
        scopes: ["tweet.read", "users.read", "follows.read", "space.read", "mute.read", "like.read", "list.read", "list.write", "block.read", "block.write", "bookmark.read", "bookmark.write", "dm.read", "dm.write", "developer.billing.write", "developer.write", "offline.access"],
        pinsScopesOverConfiguredScopes: !0
      }], ["mcp.money-dev.x.com", V1r], ["mcp.money-staging.x.com", V1r], ["mcp.money.x.com", V1r], ["connectors-gateway.grok.gcp.mouseion.dev", GNo], ["connectors-gateway.grok.com", GNo], ["mcp.hubspot.com", Yyd], ["setup.shopify.com", {
        provider: "shopify",
        clientRegistration: "static",
        unauthenticatedConnect: !0,
        rejectsCustomSchemeRedirects: !1
      }]]), e1d = "https://gtm-api.corp.anysphere.co", ct1 = new URL(e1d), t1d = new Set([...qNo].filter(([, t]) => t.provider === "google-workspace").map(([t]) => t)), zNo = "anysphere.cursor-mcp", n1d = "/oauth/callback", i1d = "/oauth/return", r1d = `cursor://${zNo}${i1d}`, K1r = "https://www.cursor.com/agents/mcp/oauth/callback", s1d = "grokbot://mcp/oauth/callback", ctt = "http://localhost:8787/callback", o1d = "gb", a1d = "gw", Y1r = "gd", l1d = "xa", X1r = ".t", c1d = [18787, 28787, 31787], ut1 = `${X1r}${Y1r}`, u1d = new Map([[o1d, s1d], [a1d, $No], [Y1r, ctt], [l1d, HNo], ...c1d.map(t => [`${Y1r}${t}`, it1(t)])]), d1d = "127.0.0.1", dt1 = ot1({
        loopbackIpv4: !0
      }), h1d = "/oauth/mcp-client.json", ht1 = `https://cursor.com${h1d}`;
    }
  });
function mt1(t, e) {
  return typeof e == "string" && v1d[t].some(n => n === e);
}
function ft1(t, e = "deb") {
  return p1d.find(n => n.platform !== t || !n.path.includes("/grok-bot-") ? !1 : "linuxPackage" in n ? n.linuxPackage === e : !0);
}
function gt1({
  platform: t,
  linuxPackage: e,
  attribution: n,
  origin: i = m1d
}) {
  const r = ft1(t, e);
  if (r === void 0) return;
  const s = new URL(`${f1d}${r.path}`, i);
  for (const o of ["source", "cta", "surface"]) {
    const a = n[o];
    a !== void 0 && mt1(o, a) && s.searchParams.set(g1d[o], a);
  }
  return s.toString();
}
function vt1({
  os: t,
  arch: e
}) {
  if (!(t === void 0 || e === void 0) && !(e !== "arm64" && e !== "x64")) switch (t) {
    case "darwin":
      return e === "arm64" ? "darwin-arm64" : "darwin-x64";
    case "win32":
      return e === "arm64" ? "win32-arm64" : "win32-x64";
    case "linux":
      return e === "arm64" ? "linux-arm64" : "linux-x64";
    default:
      return;
  }
}
var p1d,
  m1d,
  f1d,
  g1d,
  v1d,
  _t1 = L({
    "grok-bot-download.ts"() {
      "use strict";

      E(), p1d = [{
        path: "/download/stable/darwin-arm64/grok-bot-bd824e1890d8b96f",
        platform: "darwin-arm64"
      }, {
        path: "/download/stable/darwin-x64/grok-bot-101a8917d3e40552",
        platform: "darwin-x64"
      }, {
        path: "/download/stable/win32-x64/grok-bot-cf55d121b6d17368",
        platform: "win32-x64"
      }, {
        path: "/download/stable/win32-arm64/grok-bot-3e9a7c51d0b6f284",
        platform: "win32-arm64"
      }, {
        path: "/download/stable/linux-x64/grok-bot-fb0a830618be0c54",
        platform: "linux-x64",
        linuxPackage: "deb"
      }, {
        path: "/download/stable/linux-x64/grok-bot-6f47c900083d6a0c",
        platform: "linux-x64",
        linuxPackage: "AppImage"
      }, {
        path: "/download/stable/linux-x64/grok-bot-cc18e4e726507b90",
        platform: "linux-x64",
        linuxPackage: "rpm"
      }, {
        path: "/download/stable/linux-arm64/grok-bot-922bf0a2bf7ebaa3",
        platform: "linux-arm64",
        linuxPackage: "deb"
      }, {
        path: "/download/stable/linux-arm64/grok-bot-8719c297a3a85a27",
        platform: "linux-arm64",
        linuxPackage: "AppImage"
      }, {
        path: "/download/stable/linux-arm64/grok-bot-489eca1c3d454930",
        platform: "linux-arm64",
        linuxPackage: "rpm"
      }, {
        path: "/download/stable/darwin-arm64/sand-45887649d6669879",
        platform: "darwin-arm64"
      }], m1d = "https://api2.cursor.sh", f1d = "/updates", g1d = {
        source: "source",
        cta: "cta",
        surface: "surface"
      }, v1d = {
        source: ["bot_onboarding", "dashboard_grok_bot_card", "dashboard_sidebar_cta", "dashboard_team_bots", "glass_account_menu", "glass_topbar_cta", "ide_customize_callout", "in_app_launch_ad", "overview_checklist", "sand_update_required", "web_in_app_launch_ad"],
        cta: ["download"],
        surface: ["editor", "glass", "web"]
      };
    }
  });
function bt1(t, e) {
  const n = {};
  for (const i of t.split(`
`)) {
    const r = i.indexOf(":");
    if (r <= 0) continue;
    const s = i.slice(0, r).trim(),
      o = i.slice(r + 1).trim().split("{gitOrgRepo}").join(e.gitOrgRepo).split("{gitBranch}").join(e.gitBranch);
    !b1d.test(s) || s.toLowerCase() === "user-agent" || !y1d.test(o) || o.includes("{") || (n[s] = o);
  }
  return n;
}
var _1d,
  b1d,
  y1d,
  yt1 = L({
    "local-agent-headers.ts"() {
      "use strict";

      E(), _1d = "CURSOR_LOCAL_AGENT_HEADERS", b1d = /^[!#$%&'*+.^_`|~0-9A-Za-z-]+$/, y1d = /^[\t\x20-\x7e\x80-\xff]*$/;
    }
  }),
  ok,
  St1 = L({
    "main-bot-display-name.ts"() {
      "use strict";

      E(), ok = "Main Bot";
    }
  });
function kt1(t) {
  const e = (t ?? "").trim(),
    n = e.indexOf(VNo);
  if (!(e.startsWith(S1d) && n > 0 && e.endsWith(KNo))) return;
  const r = e.slice(n + VNo.length, e.length - KNo.length).trim();
  return r.length > 0 ? r : void 0;
}
function wt1(t) {
  return kt1(t) !== void 0;
}
var S1d,
  VNo,
  KNo,
  Ct1 = L({
    "mcp-auth-prompted.ts"() {
      "use strict";

      E(), S1d = "Authentication required for ", VNo = "; the user has been prompted (interaction ", KNo = "). Retry the call after they connect.";
    }
  });
function Tt1(t) {
  const e = (t ?? "").trim();
  if (!e.startsWith(YNo) || !e.endsWith(XNo)) return;
  const n = e.slice(YNo.length, e.length - XNo.length).trim();
  return n.length > 0 ? n : void 0;
}
function Et1(t) {
  return Tt1(t) !== void 0;
}
function It1(t) {
  return t.instanceId ? `${t.targetCase}:${t.instanceId}` : t.targetCase;
}
function Sti(t) {
  return k1d[(t ?? "").split(":")[0] ?? ""] ?? "GitHub";
}
var YNo,
  XNo,
  k1d,
  xt1 = L({
    "connect-scm-prompted.ts"() {
      "use strict";

      E(), YNo = "Connect GitHub prompt shown to the user (interaction ", XNo = ")", k1d = {
        github: "GitHub",
        gitlab: "GitLab",
        bitbucket: "Bitbucket",
        azureDevops: "Azure DevOps"
      };
    }
  });
function w1d(t) {
  return `interaction-answer-${t}`;
}
function At1(t) {
  return (t ?? "").startsWith(C1d);
}
var C1d,
  Rt1 = L({
    "open-interaction-answer.ts"() {
      "use strict";

      E(), C1d = "Connected ";
    }
  }),
  N3,
  Pt1,
  KOe,
  Mt1,
  kti,
  Dt1,
  Nt1 = L({
    "onboarding.ts"() {
      "use strict";

      E(), N3 = {
        SOFTWARE_ENGINEER: "Software Engineer",
        DESIGNER: "Designer",
        PRODUCT_MANAGER: "Product Manager",
        RESEARCHER: "Researcher",
        DATA: "Data",
        EDUCATOR: "Educator",
        STUDENT: "Student",
        MARKETER: "Marketer",
        OPERATIONS: "Operations",
        OTHER: "Other..."
      }, Pt1 = [N3.SOFTWARE_ENGINEER, N3.DESIGNER, N3.PRODUCT_MANAGER, N3.RESEARCHER, N3.DATA, N3.EDUCATOR, N3.STUDENT, N3.MARKETER, N3.OPERATIONS, N3.OTHER], KOe = {
        SOFTWARE_ENGINEER: "software-engineer",
        DESIGNER: "designer",
        PRODUCT_MANAGER: "product-manager",
        RESEARCHER: "researcher",
        DATA: "data",
        EDUCATOR: "educator",
        STUDENT: "student",
        MARKETER: "marketer",
        OPERATIONS: "operations",
        OTHER: "other"
      }, Mt1 = {
        [N3.SOFTWARE_ENGINEER]: KOe.SOFTWARE_ENGINEER,
        [N3.DESIGNER]: KOe.DESIGNER,
        [N3.PRODUCT_MANAGER]: KOe.PRODUCT_MANAGER,
        [N3.RESEARCHER]: KOe.RESEARCHER,
        [N3.DATA]: KOe.DATA,
        [N3.EDUCATOR]: KOe.EDUCATOR,
        [N3.STUDENT]: KOe.STUDENT,
        [N3.MARKETER]: KOe.MARKETER,
        [N3.OPERATIONS]: KOe.OPERATIONS,
        [N3.OTHER]: KOe.OTHER
      }, kti = {
        CODING: "coding",
        TASKS: "tasks"
      }, Dt1 = [kti.CODING, kti.TASKS];
    }
  });
function Lt1(t) {
  switch (t.toLowerCase()) {
    case QNo:
      return JNo;
    case ZNo:
      return eLo;
    default:
      return;
  }
}
function Ot1(t) {
  const e = t.toLowerCase();
  return Q1r.some(n => n === e);
}
function Ft1(t, e, n) {
  return `/github/pr/${t}/${e}/${n}`;
}
var QNo,
  ZNo,
  Q1r,
  JNo,
  eLo,
  T1d,
  E1d = L({
    "pull-request-review-links.ts"() {
      "use strict";

      E(), QNo = "review.cursor.com", ZNo = "review.stg.cursor.com", Q1r = [QNo, ZNo], JNo = "cursor.com", eLo = "staging.cursor.com", T1d = "https://app.graphite.com";
    }
  });
function Bt1(t) {
  const e = Mmn.find(n => n.stage === t);
  if (e === void 0) throw new Error(`unknown Origin stage: ${t}`);
  return e;
}
var Mmn,
  Ut1,
  I1d,
  jt1,
  M9t,
  $t1 = L({
    "origin-stages.ts"() {
      "use strict";

      E(), E1d(), Mmn = [{
        stage: "prod",
        gitHost: "origin.cursor.com",
        apiHost: "api.origin.cursor.com",
        internalHost: "origin-prod.internal.cursor.com",
        prIdentityHost: JNo
      }, {
        stage: "staging",
        gitHost: "origin-staging.cursor.com",
        apiHost: "api.origin-staging.cursor.com",
        internalHost: "origin-staging.internal.cursor.com",
        prIdentityHost: eLo
      }, {
        stage: "test",
        gitHost: "origin-test.cursor.com",
        apiHost: "api.origin-test.cursor.com",
        internalHost: "origin-test.internal.cursor.com",
        prIdentityHost: void 0
      }], Ut1 = new Map(Mmn.map(t => [t.gitHost, t.apiHost])), I1d = new Map(Mmn.map(t => [t.apiHost, t.gitHost])), jt1 = new Map(Mmn.map(t => [t.apiHost, t.internalHost])), M9t = new Map(Mmn.flatMap(t => t.prIdentityHost === void 0 ? [] : [[t.prIdentityHost, t.gitHost]]));
    }
  }),
  Z1r,
  Ht1,
  x1d,
  Wt1,
  A1d,
  Gt1,
  R1d,
  qt1,
  P1d,
  zt1,
  M1d,
  Vt1,
  D1d,
  Kt1,
  N1d,
  Yt1,
  L1d,
  Xt1,
  Qt1 = L({
    "permissions.ts"() {
      "use strict";

      E(), Z1r = {
        ReadSpend: "team.spend.read",
        ReadTeamMemberSpend: "team.member_spend.read",
        ReadPrivacyMode: "team.privacy_mode.read",
        ReadSsoConfiguration: "team.sso.read",
        ReadTeamRules: "team.rules.read",
        ManageTeamRules: "team.rules.manage",
        ReadTeamHooks: "team.hooks.read",
        ManageTeamHooks: "team.hooks.manage",
        ReadCommitMetrics: "team.commit_metrics.read",
        ManageDirectoryGroups: "team.directory_groups.manage",
        ManageProtectedGitScopes: "team.protected_git_scopes.manage",
        ReadBackgroundComposers: "team.background_composers.read",
        ListTeamBackgroundComposers: "team.background_composers.list",
        ManageTeamBackgroundComposers: "team.background_composers.manage",
        ManageFullSelfDriving: "team.full_self_driving.manage",
        ManagePublicProfileSettings: "team.public_profile_settings.manage",
        ManageMemberSpendLimits: "team.member_spend_limits.manage",
        ManageTeamMcpServers: "team.mcp_servers.manage",
        ManageScimConfiguration: "team.scim_configuration.manage",
        ManageBillingGroups: "team.billing_groups.manage",
        ReadGroups: "team.groups.read",
        ManageGroups: "team.groups.manage",
        ReadTeamMembers: "team.members.read",
        ManageTeamMembers: "team.members.manage",
        ReadTeamMembership: "team.membership.read",
        ReadTeamInvites: "team.invites.read",
        ManageTeamInvites: "team.invites.manage",
        ManageTeamApiKeys: "team.api_keys.manage",
        ReadTeamRepos: "team.repos.read",
        ManageTeamRepos: "team.repos.manage",
        ReadTeamSettings: "team.settings.read",
        ManageTeamSettings: "team.settings.manage",
        ReadTeamBilling: "team.billing.read",
        ManageTeamBilling: "team.billing.manage",
        ReadAuditLogs: "team.audit_logs.read",
        ReadTeamAnalytics: "team.analytics.read",
        ManageTeamAnalytics: "team.analytics.manage",
        ManageTeamPrivacy: "team.privacy.manage",
        ReadTeamCommands: "team.commands.read",
        ManageTeamCommands: "team.commands.manage",
        ReadBugbot: "team.bugbot.read",
        ManageBugbot: "team.bugbot.manage",
        ReadTeamSharingSettings: "team.sharing_settings.read",
        ManageTeamSharingSettings: "team.sharing_settings.manage",
        ManageTeamBackgroundAgentSettings: "team.background_agent_settings.manage",
        ReadTeamPlugins: "team.plugins.read",
        ManageTeamPlugins: "team.plugins.manage",
        ReadTeamIntegrations: "team.integrations.read",
        ManageTeamIntegrations: "team.integrations.manage",
        ReadDataExports: "team.data_exports.read",
        ReadGithubIdentityMappings: "team.github_identity_mappings.read"
      }, Ht1 = Object.values(Z1r), x1d = {
        ReadMembers: "organization.members.read",
        WriteMembers: "organization.members.write",
        ManageMemberships: "organization.memberships.manage",
        ManageOrganization: "organization.manage",
        ManageTeams: "organization.teams.manage",
        ReadGroups: "organization.groups.read",
        ManageGroups: "organization.groups.manage",
        ManageApiKeys: "organization.api_keys.manage",
        ManageIdentityProviders: "organization.identity_providers.manage",
        ReadSpend: "organization.spend.read",
        ReadAuditLogs: "organization.audit_logs.read",
        ReadBilling: "organization.billing.read",
        ManagePrivateInference: "organization.private_inference.manage"
      }, Wt1 = Object.values(x1d), A1d = {
        ReadAgentStore: "agent_store.read",
        WriteAgentStore: "agent_store.write",
        ShareAgentStore: "agent_store.share"
      }, Gt1 = Object.values(A1d), R1d = {
        ReadAgentStoreShare: "agent_store_share.read"
      }, qt1 = Object.values(R1d), P1d = {
        ReadGrokBotTemplate: "grok_bot_template.read",
        WriteGrokBotTemplate: "grok_bot_template.write",
        ShareGrokBotTemplate: "grok_bot_template.share",
        DeleteGrokBotTemplate: "grok_bot_template.delete"
      }, zt1 = Object.values(P1d), M1d = {
        ManageGrokBotAgent: "grok_bot_agent.manage",
        UseGrokBotAgent: "grok_bot_agent.use",
        ViewGrokBotAgent: "grok_bot_agent.view",
        ShareGrokBotAgent: "grok_bot_agent.share"
      }, Vt1 = Object.values(M1d), D1d = {
        ManageKeyring: "keyring.manage",
        AttachKeyring: "keyring.attach"
      }, Kt1 = Object.values(D1d), N1d = {
        ManageEnvironmentSecurity: "environment.security.manage",
        ManageEnvironmentWorkload: "environment.workload.manage",
        UseEnvironment: "environment.use"
      }, Yt1 = Object.values(N1d), L1d = {
        ReadAgentServeDeployment: "agent_serve_deployment.read",
        DeployAgentServeDeployment: "agent_serve_deployment.deploy",
        ManageAgentServeDeploymentSecrets: "agent_serve_deployment.secrets",
        ManageAgentServeDeploymentAccess: "agent_serve_deployment.manage_access"
      }, Xt1 = Object.values(L1d);
    }
  });
function O1d(t) {
  const e = t?.trim();
  return e || void 0;
}
function F1d(t) {
  const e = [],
    n = new Set(),
    i = r => {
      r !== void 0 && !n.has(r) && (n.add(r), e.push(r));
    };
  for (const r of t) i(O1d(r.publisher?.logoUrl));
  for (const r of t) i(O1d(r.logoUrl));
  return e;
}
function Dmn(t) {
  return F1d(t)[0];
}
var Zt1 = L({
  "plugin-brand-icon.ts"() {
    "use strict";

    E();
  }
});
function Jt1(t) {
  return Object.prototype.hasOwnProperty.call(B1d, t);
}