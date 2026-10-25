var b1e,
  bGf = W({
    "BackgroundNudge.js"() {
      "use strict";

      I(), oGf(), yh(), b1e = {
        stack: {
          k1xSpc: "ui-ufnvkl",
          k7Eaqz: "ui-euugli",
          kzqmXN: "ui-h8yej3",
          kVAEAm: "ui-1n2onr6",
          $$css: !0
        },
        stackWithTab: {
          kHBbk8: "ui-c8icb0",
          "--ui-background-nudge-tab-block-height": "ui-1vmouhm",
          $$css: !0
        },
        shell: {
          k7Eaqz: "ui-euugli",
          $$css: !0
        },
        shellWithTab: {
          kVAEAm: "ui-1n2onr6",
          kY2c9j: "ui-1vjfegm",
          $$css: !0
        },
        tabGap: {
          kAzted: "ui-fdmdrd",
          kzqmXN: "ui-h8yej3",
          kfzvcC: "ui-47corl",
          $$css: !0
        },
        root: {
          kVAEAm: "ui-10l6tqk",
          k87sOh: "ui-13vifvy",
          kCIrl2: "ui-3m8u43",
          krVfgx: "ui-1ey2m1c",
          kbCHJM: "ui-u96u03",
          kY2c9j: "ui-1ja2u2z",
          kB7OPa: "ui-9f619",
          k1xSpc: "ui-78zum5",
          kXwgrk: "ui-dt5ytf",
          kMv6JI: "ui-1acoasx",
          kGuDYH: "ui-1wm8ruf",
          kLWn49: "ui-x6cpbe",
          kb6lSQ: "ui-12oo3zp",
          kMwMTN: "ui-4b2ntj",
          kWkggS: "ui-jbqb8w",
          kEafiO: "ui-972fbf",
          kPef9Z: "ui-1ejq31n",
          kWqL5O: "ui-gfja2r",
          kSWEuD: "ui-11pwa6s",
          kt9PQ7: "ui-1qhh985",
          kfdmCh: "ui-1sy0etr",
          kZ1KPB: "ui-yj58a3",
          k4WBpm: "ui-1b16gh4",
          kaIpWk: "ui-2u8bby",
          kfzvcC: "ui-47corl",
          kfSwDN: "ui-87ps6o",
          $$css: !0
        },
        inner: {
          kB7OPa: "ui-9f619",
          kzQI83: "ui-1iyjqo2",
          kmuXW: "ui-s83m0k",
          kCS8Yb: "ui-dl72j9",
          kAzted: "ui-fdmdrd",
          k7Eaqz: "ui-euugli",
          kzqmXN: "ui-h8yej3",
          k1xSpc: "ui-78zum5",
          kXwgrk: "ui-dt5ytf",
          kjj79g: "ui-13a6bvl",
          kfzvcC: "ui-67bb7w",
          kWkggS: "ui-1fmjivh",
          kaIpWk: "ui-6iuazf",
          $$css: !0
        },
        row: {
          kB7OPa: "ui-9f619",
          k1xSpc: "ui-78zum5",
          kXwgrk: "ui-1q0g3np",
          kwnvtZ: "ui-1a02dak",
          kGNEyG: "ui-6s0dn4",
          kfiyM8: "ui-c26acl",
          k1C7PZ: "ui-17wnvr4",
          kAzted: "ui-fdmdrd",
          kzqmXN: "ui-h8yej3",
          kg3NbH: "ui-negsyr",
          $$css: !0
        },
        text: {
          kMwMTN: "ui-4b2ntj",
          $$css: !0
        },
        button: {
          kysU6D: "ui-jyslct",
          kWkggS: "ui-jbqb8w",
          kEafiO: "ui-972fbf",
          kPef9Z: "ui-1ejq31n",
          kWqL5O: "ui-gfja2r",
          kSWEuD: "ui-11pwa6s",
          kt9PQ7: "ui-1qhh985",
          kfdmCh: "ui-1sy0etr",
          kZ1KPB: "ui-yj58a3",
          k4WBpm: "ui-1b16gh4",
          kLKAdn: "ui-exx8yu",
          kpe85a: "ui-1xpa7k",
          kGO01o: "ui-18d9i69",
          kE3dHu: "ui-1uhho1l",
          keoZOQ: "ui-dj266r",
          km5ZXQ: "ui-1yf7rl7",
          k1K539: "ui-at24cr",
          koQZXg: "ui-j3b58b",
          kMv6JI: "ui-jb2p0i",
          kGuDYH: "ui-1qlqyl8",
          k63SB2: "ui-1pd3egz",
          kLWn49: "ui-15bjb6t",
          kMwMTN: "ui-19aaqeu ui-7gh5u8",
          kkrTdU: "ui-1ypdohk",
          kMnn75: "ui-krqix3",
          kXLuUW: "ui-11njtxf",
          kMeerF: "ui-1k57tk5 ui-4xl6zf",
          k3XXqK: "ui-1t137rt ui-9v5kkp",
          kjBf7l: "ui-1uczgqu ui-88thiw",
          kInvED: "ui-1wfwxd8 ui-13iak60",
          kaIpWk: "ui-2u8bby ui-1f4ar3y",
          $$css: !0
        }
      };
    }
  });
function GNs({
  kind: e,
  loading: t,
  hasError: n
}) {
  const i = e === "delete" ? ["Deleting canvas", "Delete canvas", "Deleted canvas"] : ["Updating canvas", "Update canvas", "Updated canvas"];
  return {
    action: t ? i[0] : n ? i[1] : i[2],
    details: n ? "attempted" : ""
  };
}
var ueu = W({
  "canvas-tool-call.js"() {
    "use strict";

    I();
  }
});
function yGf(e) {
  const t = e.toolName.trim();
  if (!SGf(t)) return;
  const n = t.replace(/^fsd-/i, ""),
    i = e.loading ? "loading" : e.hasError ? "error" : "completed",
    r = deu[n];
  return r ? {
    action: r[i],
    details: ""
  } : {
    action: VNs[n] ?? "Ran FSD MCP",
    details: ""
  };
}
function jNs(e) {
  const t = e?.trim();
  return t === "fsd" || t === "FSD";
}
function SGf(e) {
  return e?.trim()?.toLowerCase().startsWith("fsd-") === !0;
}
function kGf(e, t) {
  if (!jNs(e)) return;
  const i = (t?.trim() ?? "").replace(/^fsd-/i, "");
  return {
    action: VNs[i] ?? "Ran FSD MCP",
    details: ""
  };
}
var VNs,
  deu,
  qNs = W({
    "fsd-mcp-tool-description.js"() {
      "use strict";

      I(), VNs = {
        list_outputs: "Listed FSD outputs",
        record_outputs: "Recorded FSD output",
        update_output: "Updated FSD output",
        supersede_output: "Superseded FSD output",
        dismiss_output: "Dismissed FSD output",
        get_pr_metadata: "Read PR metadata",
        get_pr_comments: "Read PR comments",
        get_pr_ci: "Read PR CI",
        notify: "Sent FSD Slack update",
        set_slack_thread_status: "Updated FSD Slack status",
        start: "Started FSD",
        stop: "Stopped FSD"
      }, deu = {
        start: {
          loading: "Starting FSD",
          completed: "Started FSD",
          error: "Couldn't start FSD"
        },
        stop: {
          loading: "Stopping FSD",
          completed: "Stopped FSD",
          error: "Couldn't stop FSD"
        }
      };
    }
  });
function L_e(e) {
  const t = e.split(/[/\\]/).filter(Boolean);
  return t[t.length - 1] || e;
}
var KFi = W({
  "string.js"() {
    "use strict";

    I();
  }
});
function zNs(e, t) {
  return {
    additions: e.additions + t.additions,
    deletions: e.deletions + t.deletions
  };
}
function wGf() {
  return {
    successfulChangeCount: 0,
    snapshotChangeCount: 0,
    hasMissingStats: !1,
    isDeleted: !1
  };
}
function heu(e, t, n) {
  return t === void 0 || n === void 0 ? !1 : (e.snapshot ? e.snapshot.afterContent = n : e.snapshot = {
    beforeContent: t,
    afterContent: n
  }, e.snapshotChangeCount++, !0);
}
function CGf(e, t) {
  if (e !== void 0) return e;
  if (t !== void 0 && t.length > 0) return "";
}
function TGf(e, t) {
  return !t || e.successfulChangeCount !== 1 ? !1 : (e.singleEditDiffStats = Eql(t), e.singleEditPrecomputedDiff = t, !0);
}
function EGf(e, t, n) {
  if (t === void 0 && n === void 0) return !1;
  const i = {
    additions: t ?? 0,
    deletions: n ?? 0
  };
  return i.additions === 0 && i.deletions === 0 ? !1 : (e.reportedStats = e.reportedStats ? zNs(e.reportedStats, i) : i, !0);
}
function peu(e, t) {
  if (e.successfulChangeCount !== 0) {
    if (e.snapshot && e.snapshotChangeCount === e.successfulChangeCount) return Iql(e.snapshot.beforeContent, e.snapshot.afterContent, t);
    if (e.successfulChangeCount === 1) {
      if (e.singleEditDiffStats) return e.singleEditDiffStats;
      if (e.reportedStats && (e.reportedStats.additions > 0 || e.reportedStats.deletions > 0)) return e.reportedStats;
    }
  }
}
function IGf(e) {
  const t = Date.now() + Z2i;
  let n = {
    additions: 0,
    deletions: 0
  };
  for (const i of e.values()) {
    const r = peu(i, t - Date.now());
    if (!r) return;
    n = zNs(n, r);
  }
  return n.additions > 0 || n.deletions > 0 ? n : void 0;
}
function meu(e, t) {
  return e && e.length > 0 ? e : `__no_path_${t}`;
}
function xGf() {
  return {
    editPaths: new Set(),
    deletePaths: new Set(),
    fileChangeFilesByPath: new Map(),
    fileChangeStatsByPath: new Map()
  };
}
function geu(e, t, n) {
  n && n.length > 0 && !e.fileChangeFilesByPath.has(t) && e.fileChangeFilesByPath.set(t, L_e(n));
}
function feu(e, t, n) {
  let i = e.fileChangeStatsByPath.get(t);
  return i || (i = wGf(), i.path = n && n.length > 0 ? n : void 0, e.fileChangeStatsByPath.set(t, i)), i;
}
function AGf(e, t) {
  const n = meu(t.path, t.index);
  if (e.editPaths.add(n), geu(e, n, t.path), !t.isSuccessful) return;
  const i = feu(e, n, t.path);
  i.successfulChangeCount++;
  const r = CGf(t.beforeContent, t.afterContent),
    s = heu(i, r, t.afterContent),
    o = TGf(i, t.precomputedDiff),
    a = EGf(i, t.linesAdded, t.linesRemoved);
  !s && !o && !a && (i.hasMissingStats = !0);
}
function RGf(e, t) {
  const n = meu(t.path, t.index);
  e.deletePaths.add(n), geu(e, n, t.path);
  const i = feu(e, n, t.path);
  i.successfulChangeCount++, i.isDeleted = !0, heu(i, t.prevContent, "") || (i.hasMissingStats = !0);
}
function MGf(e) {
  return {
    edits: e.editPaths.size,
    deletes: e.deletePaths.size,
    fileChangeFiles: [...e.fileChangeFilesByPath.values()],
    fileChangeStats: IGf(e.fileChangeStatsByPath)
  };
}
function veu(e) {
  const t = xGf();
  for (const n of e) n.kind === "edit" ? AGf(t, n) : RGf(t, n);
  return t;
}
function _eu(e) {
  return MGf(veu(e));
}
function DGf(e, t) {
  const n = e.snapshot !== void 0 && e.snapshotChangeCount === e.successfulChangeCount;
  return {
    stats: t,
    originalContent: n ? e.snapshot?.beforeContent : void 0,
    modifiedContent: n ? e.snapshot?.afterContent : void 0,
    precomputedDiff: e.singleEditPrecomputedDiff,
    isDeleted: e.isDeleted
  };
}
function PGf(e) {
  const t = new Map();
  let n = {
      additions: 0,
      deletions: 0
    },
    i = !1;
  const r = Date.now() + Z2i;
  for (const s of e.fileChangeStatsByPath.values()) {
    const o = peu(s, r - Date.now());
    o ? n = zNs(n, o) : i = !0, s.path && t.set(s.path, DGf(s, o ?? {
      additions: 0,
      deletions: 0
    }));
  }
  return {
    summary: {
      edits: e.editPaths.size,
      deletes: e.deletePaths.size,
      fileChangeFiles: [...e.fileChangeFilesByPath.values()],
      fileChangeStats: !i && (n.additions > 0 || n.deletions > 0) ? n : void 0
    },
    perFile: t
  };
}
function LGf(e) {
  return PGf(veu(e));
}
function NGf(e) {
  return e.map(t => t.kind === "edit" ? `E:${t.path ?? ""}:${t.isSuccessful ? 1 : 0}:${t.beforeContent?.length ?? -1}:${t.afterContent?.length ?? -1}:${t.precomputedDiff ? 1 : 0}:${t.linesAdded ?? -1}:${t.linesRemoved ?? -1}` : `D:${t.path ?? ""}:${t.prevContent?.length ?? -1}`).join("|");
}
var beu = W({
  "file-change-rollup.js"() {
    "use strict";

    I(), j4e(), KFi();
  }
});
function OGf(e) {
  return `${e.providerIdentifier}/${e.toolName || e.name}`;
}
function yeu(e) {
  return e.split(/[/\\]/).filter(Boolean);
}
function KNs(e, t) {
  const n = yeu(e);
  for (let i = 0; i < n.length - 3; i++) if (n[i] === ".cursor" && n[i + 1] === "projects" && n[i + 3] === t) return n.slice(i + 4);
  return null;
}
function FGf(e) {
  const t = e.replace(/\\/g, "/");
  return t.endsWith("/SKILL.md") || t === "SKILL.md" ? Teu.some(n => t.includes(n)) : t.endsWith(".md") && t.includes(".cursor/cloud-skills/");
}
function BGf(e) {
  const t = yeu(e);
  if (t.length < 2) return null;
  const n = e.replace(/\\/g, "/");
  if (n.endsWith("/SKILL.md") || n === "SKILL.md") return t[t.length - 2] ?? null;
  if (n.endsWith(".md") && n.includes(".cursor/cloud-skills/")) {
    const i = t[t.length - 1];
    return i ? i.replace(/\.md$/, "") : null;
  }
  return null;
}
function Seu(e) {
  const t = KNs(e, "terminals");
  return t !== null && t.length === 1 && /^(ext-)?\d+\.txt$/.test(t[0]);
}
function UGf(e) {
  return KNs(e, "agent-transcripts") !== null;
}
function $Gf(e) {
  const t = KNs(e, "agent-tools");
  return t !== null && t.length === 1 && t[0].endsWith(".txt");
}
function keu(e) {
  if (FGf(e)) {
    const t = BGf(e);
    if (t) return {
      loadingAction: "Using",
      completedAction: "Used",
      details: t
    };
  }
  return Seu(e) ? {
    loadingAction: "Reading",
    completedAction: "Read",
    details: "terminal"
  } : UGf(e) ? {
    loadingAction: "Reading",
    completedAction: "Read",
    details: "agent transcript"
  } : null;
}
function CA(e, t) {
  const n = e?.[t];
  return n == null ? "" : typeof n == "string" ? n : typeof n == "number" || typeof n == "boolean" ? String(n) : n.kind && (n.kind.case === "stringValue" || n.kind.case === "numberValue") ? String(n.kind.value ?? "") : "";
}
function Fyt(e, t) {
  return e.length > t ? `${e.slice(0, t - 3)}...` : e;
}
function HGf(e) {
  return e.length === 0 ? e : e[0].toUpperCase() + e.slice(1);
}
function WGf(e, t) {
  switch (e) {
    case "click":
      return {
        action: "Clicked",
        details: CA(t, "element")
      };
    case "mouse_click_xy":
      return {
        action: "Clicked on page",
        details: ""
      };
    case "navigate":
      return {
        action: "Navigated to",
        details: Fyt(CA(t, "url"), 40)
      };
    case "snapshot":
      return {
        action: "Took snapshot",
        details: ""
      };
    case "type":
      {
        const n = Fyt(CA(t, "text"), 20),
          i = CA(t, "element");
        return n && i ? {
          action: "Typed",
          details: `"${n}" into ${i}`
        } : n ? {
          action: "Typed",
          details: `"${n}"`
        } : {
          action: "Typed",
          details: ""
        };
      }
    case "fill":
      {
        const n = Fyt(CA(t, "value"), 20),
          i = CA(t, "element");
        return n && i ? {
          action: "Filled",
          details: `${i} with "${n}"`
        } : n ? {
          action: "Filled",
          details: `"${n}"`
        } : {
          action: "Filled",
          details: ""
        };
      }
    case "scroll":
      {
        const n = CA(t, "direction"),
          i = CA(t, "ref");
        return i && !n ? {
          action: "Scrolled",
          details: `${i} into view`
        } : n ? {
          action: "Scrolled",
          details: n
        } : {
          action: "Scrolled",
          details: ""
        };
      }
    case "tabs":
      return {
        action: "Browser tabs",
        details: ""
      };
    case "cdp":
      return {
        action: "CDP",
        details: Fyt(CA(t, "method"), 40)
      };
    case "wait":
      {
        const n = CA(t, "time"),
          i = CA(t, "text");
        return i ? {
          action: "Waited for",
          details: `"${Fyt(i, 25)}"`
        } : n ? {
          action: "Waited",
          details: `${n}ms`
        } : {
          action: "Waited",
          details: ""
        };
      }
    case "wait_for":
      {
        const n = CA(t, "text");
        return n ? {
          action: "Waited for",
          details: `"${Fyt(n, 25)}"`
        } : {
          action: "Waited",
          details: ""
        };
      }
    case "hover":
      {
        const n = CA(t, "element");
        return n ? {
          action: "Hovered over",
          details: n
        } : {
          action: "Hovered",
          details: ""
        };
      }
    case "drag":
      {
        const n = CA(t, "startElement") || CA(t, "sourceRef"),
          i = CA(t, "endElement") || CA(t, "targetRef");
        return n && i ? {
          action: "Dragged",
          details: `${n} to ${i}`
        } : {
          action: "Dragged",
          details: ""
        };
      }
    case "get_bounding_box":
      return {
        action: "Got bounding box",
        details: CA(t, "element") || CA(t, "ref")
      };
    case "highlight":
      return {
        action: "Highlighted",
        details: CA(t, "element") || CA(t, "ref")
      };
    case "select_option":
      {
        const n = CA(t, "element"),
          i = CA(t, "values");
        return n ? {
          action: "Selected",
          details: `in ${n}`
        } : i ? {
          action: "Selected",
          details: i
        } : {
          action: "Selected option",
          details: ""
        };
      }
    case "press_key":
      return {
        action: "Pressed",
        details: CA(t, "key")
      };
    case "take_screenshot":
      return {
        action: "Took screenshot",
        details: ""
      };
    case "evaluate":
      {
        const n = CA(t, "element");
        return n ? {
          action: "Executed JS on",
          details: n
        } : {
          action: "Executed JS",
          details: ""
        };
      }
    case "close_tab":
      return {
        action: "Closed tab",
        details: ""
      };
    case "new_tab":
      return {
        action: "Opened new tab",
        details: ""
      };
    case "switch_tab":
      return {
        action: "Switched tab",
        details: CA(t, "tabId")
      };
    case "handle_dialog":
      return {
        action: CA(t, "accept") === "true" ? "Accepted dialog" : "Dismissed dialog",
        details: ""
      };
    case "lock":
      return {
        action: CA(t, "action") === "unlock" ? "Unlocked browser" : "Locked browser",
        details: ""
      };
    case "install":
      return {
        action: "Installed browser",
        details: ""
      };
    case "close":
      return {
        action: "Closed browser",
        details: ""
      };
    case "profile_start":
      return {
        action: "Started CPU profiling",
        details: ""
      };
    case "profile_stop":
      return {
        action: "Stopped CPU profiling",
        details: ""
      };
    case "trace_start":
      return {
        action: "Started tracing",
        details: ""
      };
    case "trace_stop":
      return {
        action: "Stopped tracing",
        details: ""
      };
    case "navigate_back":
      return {
        action: "Navigated back",
        details: ""
      };
    case "navigate_forward":
      return {
        action: "Navigated forward",
        details: ""
      };
    case "reload":
      return {
        action: "Reloaded page",
        details: ""
      };
    case "resize":
      {
        const n = CA(t, "width"),
          i = CA(t, "height");
        return n && i ? {
          action: "Resized to",
          details: `${n}x${i}`
        } : {
          action: "Resized window",
          details: ""
        };
      }
    case "console_messages":
      return {
        action: "Checked console logs",
        details: ""
      };
    case "network_requests":
      return {
        action: "Checked network",
        details: ""
      };
    case "file_upload":
      return {
        action: "Uploaded file",
        details: ""
      };
    case "fill_form":
      return {
        action: "Filled form",
        details: ""
      };
    case "search":
      {
        const n = CA(t, "query");
        return n ? {
          action: "Searched",
          details: `"${Fyt(n, 30)}"`
        } : {
          action: "Searched",
          details: ""
        };
      }
    default:
      return {
        action: HGf(e.replace(/_/g, " ")) || "Browser action",
        details: ""
      };
  }
}
function weu(e, t) {
  return e.providerIdentifier?.includes("cursor-ide-browser") === !0 || e.providerIdentifier?.includes("cursor-browser-extension") === !0 || t?.startsWith("browser_") === !0;
}
function GGf(e) {
  if (!e) return;
  const t = e.toolName || e.name,
    n = e.providerIdentifier;
  if (!(!t || !n || weu(e, t) || jNs(n))) return {
    toolName: t,
    serverName: n
  };
}
function Ceu(e) {
  const t = e ?? 0;
  return t <= 0 ? "questions" : t === 1 ? "1 question" : `${t} questions`;
}
var Teu,
  YNs = W({
    "tool-call-description.js"() {
      "use strict";

      I(), qNs(), Teu = [".cursor/skills/", ".cursor/skills-cursor/", ".cursor/cloud-skills/", ".cursor/plugins/", ".claude/skills/", ".claude/plugins/", ".codex/skills/", ".grok/skills/", ".agents/skills/"];
    }
  });
function jGf(e) {
  return e.replace(/^run(?=\s|$)\s*/i, "");
}
function XNs(e) {
  const t = jGf(e?.trim() ?? "");
  return t ? t.charAt(0).toUpperCase() + t.slice(1) : "command";
}
var ZNs = W({
  "shell-command-summary.js"() {
    "use strict";

    I();
  }
});
function VGf(e, t, n) {
  if (n) return {
    action: "Updating",
    details: "to-do list"
  };
  if (!t || t.length === 0) return e.length > 0 ? {
    action: "Cleared",
    details: "to-do list"
  } : {
    action: "Checked",
    details: "to-do list"
  };
  const i = new Map(e.map(c => [c.id, c.status])),
    r = t.filter(c => c.status === "inProgress" && i.get(c.id) !== "inProgress"),
    s = t.filter(c => c.status === "completed" && i.get(c.id) !== "completed"),
    o = t.filter(c => c.status === "pending" && !i.has(c.id)),
    a = t.filter(c => c.status === "cancelled" && i.get(c.id) !== "cancelled");
  if (r.length > 0) return r.length === 1 ? {
    action: "Started to-do",
    details: r[0].content
  } : {
    action: `Started ${r.length} to-dos`,
    details: ""
  };
  if (s.length > 0) {
    const c = t.filter(l => l.status === "completed").length;
    return s.length === 1 ? {
      action: `Completed ${c} of ${t.length}`,
      details: s[0].content
    } : {
      action: `Completed ${c} of ${t.length} to-dos`,
      details: ""
    };
  }
  return o.length > 0 ? o.length === 1 ? {
    action: "Added to-do",
    details: o[0].content
  } : {
    action: `Added ${o.length} to-dos`,
    details: ""
  } : a.length > 0 ? a.length === 1 ? {
    action: "Cancelled to-do",
    details: a[0].content
  } : {
    action: `Cancelled ${a.length} to-dos`,
    details: ""
  } : {
    action: "Checked",
    details: "to-do list"
  };
}
var qGf = W({
  "tool-call-view-model-todo-summary.js"() {
    "use strict";

    I();
  }
});
function Eeu(e, t) {
  return e.length > t ? `${e.slice(0, t - 3)}...` : e;
}
function Ieu(e) {
  return e.replace(/ToolCall$/, "").replace(/([A-Z])/g, " $1").trim();
}
function xeu(e) {
  const t = e?.trim() ?? "";
  return t.length === 0 ? "" : /^[0-9]+$/.test(t) ? "shell" : "agent";
}
function QNs(e) {
  const t = e.questions.length;
  if (t > 0) return t;
  const n = e.answers?.length;
  return n !== void 0 && n > 0 ? n : t;
}
function zGf(e) {
  return e.resourceName ? L_e(e.resourceName) : e.uri ? L_e(e.uri) : e.server ?? "";
}
function JNs(e, t) {
  return VGf(e.previousTodos, e.updatedTodos, t);
}
function W8t(e) {
  return {
    providerIdentifier: e.providerIdentifier ?? "",
    toolName: e.toolName ?? "",
    name: e.rawName ?? ""
  };
}
function KGf(e) {
  const t = W8t(e);
  if (!e.providerIdentifier && !e.toolName && !e.rawName) return {
    action: "MCP",
    details: ""
  };
  const n = t.toolName || t.name;
  if (weu(t, n)) return WGf(n.replace(/^browser_/, ""), YGf(e.args));
  const i = kGf(e.providerIdentifier, n);
  return i || {
    action: "MCP",
    details: OGf(t)
  };
}
function YGf(e) {
  if (e === null || typeof e != "object" || Array.isArray(e)) return;
  const t = {};
  for (const [n, i] of Object.entries(e)) (i == null || typeof i == "string" || typeof i == "number" || typeof i == "boolean") && (t[n] = i);
  return t;
}
function Aeu(e) {
  switch (e.case) {
    case "awaitToolCall":
      {
        const t = xeu(e.taskId),
          n = e.regex?.trim() ?? "";
        return n.length > 0 && t.length > 0 ? {
          action: "Await",
          details: `${n} in ${t}`
        } : n.length > 0 ? {
          action: "Await",
          details: n
        } : {
          action: "Await",
          details: t
        };
      }
    case "readToolCall":
      {
        const t = keu(e.path);
        if (t) return {
          action: t.completedAction,
          details: t.details ?? ""
        };
        if ($Gf(e.path)) return {
          action: "Read",
          details: "tool output"
        };
        const n = L_e(e.path);
        return e.displayRange ? {
          action: "Read",
          details: `${n} L${e.displayRange.startLine}-${e.displayRange.endLine}`
        } : {
          action: "Read",
          details: n
        };
      }
    case "readMcpResourceToolCall":
      return {
        action: "Read",
        details: zGf(e)
      };
    case "grepToolCall":
      {
        const t = e.path ? ` in ${L_e(e.path)}` : "";
        return {
          action: "Grepped",
          details: `${e.pattern}${t}`
        };
      }
    case "globToolCall":
      {
        const t = e.targetDirectory;
        return {
          action: "Glob",
          details: t && t.length > 0 ? `${e.globPattern} in ${L_e(t)}` : e.globPattern
        };
      }
    case "lsToolCall":
      return {
        action: "LS",
        details: L_e(e.path)
      };
    case "shellToolCall":
      return {
        action: "Shell",
        details: XNs(e.description)
      };
    case "editToolCall":
      return {
        action: "Edit",
        details: e.path ? L_e(e.path) : ""
      };
    case "deleteToolCall":
      return {
        action: "Delete",
        details: e.path ? L_e(e.path) : ""
      };
    case "semSearchToolCall":
      return {
        action: "Search",
        details: Eeu(e.query, Reu)
      };
    case "webSearchToolCall":
      return {
        action: "Web Search",
        details: e.searchTerm
      };
    case "generateImageToolCall":
      {
        const t = e.prompt?.trim() ?? "";
        return {
          action: "Generated image",
          details: t ? Eeu(t, Meu) : ""
        };
      }
    case "webFetchToolCall":
      return {
        action: "Web Fetch",
        details: e.url
      };
    case "taskToolCall":
      return {
        action: "Task",
        details: e.description || "subagent"
      };
    case "readLintsToolCall":
      return {
        action: "ReadLints",
        details: ""
      };
    case "readTodosToolCall":
      return {
        action: "Read",
        details: "to-do list"
      };
    case "updateTodosToolCall":
      return JNs(e, !1);
    case "getMcpToolsToolCall":
      return {
        action: "Explored",
        details: "available tools"
      };
    case "mcpToolCall":
      return KGf(e);
    case "askQuestionToolCall":
      {
        const t = Ceu(QNs(e));
        return e.isSettled ? e.isSkipped ? {
          action: "Skipped",
          details: t
        } : {
          action: "Asked",
          details: t
        } : {
          action: "Asking",
          details: "questions"
        };
      }
    case "reflectToolCall":
      {
        const t = e.nextSteps || "";
        return {
          action: "Reflect",
          details: t.length > e2s ? `${t.slice(0, e2s - 3)}...` : t
        };
      }
    case "createPlanToolCall":
    case "computerUseToolCall":
    case "connectScmToolCall":
    case "switchModeToolCall":
    case "mcpAuthToolCall":
    case "replaceEnvToolCall":
    case "setupVmEnvironmentToolCall":
      return {
        action: Ieu(e.case),
        details: ""
      };
    case "unrendered":
      return e.displayOverride ? {
        action: e.displayOverride.action,
        details: e.displayOverride.details
      } : {
        action: Ieu(e.toolCase),
        details: e.detail ?? ""
      };
  }
}
var Reu,
  Meu,
  e2s,
  YFi = W({
    "tool-call-view-model-description.js"() {
      "use strict";

      I(), KFi(), qNs(), ZNs(), YNs(), qGf(), Reu = 40, Meu = 48, e2s = 60;
    }
  });
function t2s(e) {
  const t = e.toolCallVm;
  return t.case === "unrendered" ? t.toolCase : t.case;
}
function Deu(e, t) {
  return Beu.has(e);
}
function XGf(e) {
  return e.outcome.resultCase !== void 0 || e.argsPath !== void 0;
}
function ZGf(e, t, n) {
  return Deu(e) ? !0 : e === "shellToolCall" ? DJl(n) : e === "deleteToolCall" ? LFi(n) : e === "editToolCall" ? LFi(n) && t.case === "editToolCall" && XGf(t) : !1;
}
function G8t(e) {
  return $eu.some(t => e.providerIdentifier.includes(t)) || e.toolName.startsWith("browser_") || e.name.startsWith("browser_");
}
function Peu(e) {
  if (e.type !== "tool-call") return !1;
  const t = e.toolCallVm;
  return t.case !== "mcpToolCall" ? !1 : G8t(W8t(t));
}
function QGf(e) {
  return Ueu.has(e);
}
function JGf(e) {
  return e.case === "deleteToolCall" && e.outcome.resultCase === "success";
}
function Leu(e, t = 100, n = 2) {
  return !(e.length > t || e.split(`
`).length > n || /```|^#{1,6}\s|^\s*[-*]\s|\|.*\|/m.test(e));
}
function ejf(e, t, n) {
  switch (e.type) {
    case "thinking":
      return t && n.groupThinking;
    case "assistant-message":
      return t && n.groupText && Leu(e.message, n.textMaxLength, n.textMaxLines);
    case "tool-call":
      return rjf(e) ? !1 : n.isToolGroupable(t2s(e), e.toolCallVm);
  }
}
function eUe(e) {
  return e.type === "tool-call";
}
function Neu(e) {
  return eUe(e) && e.toolCallVm.case === "awaitToolCall";
}
function tjf(e) {
  return eUe(e) && e.toolCallVm.case === "readToolCall";
}
function njf(e) {
  if (!eUe(e) || e.toolCallVm.case !== "grepToolCall") return !1;
  const t = e.toolCallVm.path;
  return t ? Seu(t) : !1;
}
function ijf(e) {
  return e.type === "assistant-message";
}
function Axn(e) {
  return eUe(e) && e.toolCallVm.case === "shellToolCall";
}
function Rxn(e) {
  return eUe(e) && (e.toolCallVm.case === "editToolCall" || e.toolCallVm.case === "deleteToolCall");
}
function rjf(e) {
  return Rxn(e) && e.approval?.status === "pending";
}
function sjf(e, t, n, i) {
  if (t.type !== "tool-call") return !1;
  const r = Rxn(t),
    s = Axn(t);
  if (n) {
    if (!e.some(({
      step: l
    }) => l.type === "tool-call")) return !1;
    if (e.some(({
      step: l
    }) => eUe(l) && Axn(l)) !== s) return !0;
  }
  return !TWf(i) && e.some(({
    step: a
  }) => eUe(a) && Rxn(a) !== r) ? !0 : !EWf(i) && e.some(({
    step: a
  }) => eUe(a) && Axn(a) !== s);
}
function ojf(e) {
  return eUe(e) && e.toolCallVm.case === "mcpToolCall";
}
function ajf(e) {
  return (e.type === "thinking" || Neu(e) || tjf(e) || njf(e) || Axn(e) || ojf(e)) && !Rxn(e);
}
function Oeu(e) {
  const t = [];
  for (const {
    step: n,
    index: i
  } of e) {
    if (n.type !== "tool-call") continue;
    const r = n.toolCallVm;
    r.case === "editToolCall" ? r.outcome.resultCase === "success" ? t.push({
      kind: "edit",
      path: r.path || void 0,
      index: i,
      beforeContent: n.editToolCallDisplay?.beforeContent ?? r.beforeContent,
      afterContent: n.editToolCallDisplay?.afterContent ?? r.afterContent,
      precomputedDiff: n.editToolCallDisplay?.precomputedDiff,
      linesAdded: r.linesAdded,
      linesRemoved: r.linesRemoved,
      isSuccessful: !0
    }) : t.push({
      kind: "edit",
      path: r.argsPath,
      index: i,
      isSuccessful: !1
    }) : r.case === "deleteToolCall" && JGf(r) && t.push({
      kind: "delete",
      path: r.path || void 0,
      index: i,
      prevContent: r.beforeContent
    });
  }
  return t;
}
function cjf(e) {
  return e.some(({
    step: t
  }) => Rxn(t));
}
function ljf(e, t) {
  const n = [],
    i = [];
  let r = 0,
    s = 0,
    o = 0,
    a = 0,
    c = 0;
  const l = new Map();
  let u = 0,
    h = 0,
    p = 0,
    g,
    f = !1;
  for (const {
    step: y
  } of e) {
    if (y.type === "thinking") {
      y.thinkingDurationMs !== void 0 && (g = (g ?? 0) + y.thinkingDurationMs);
      continue;
    }
    if (y.type === "assistant-message") {
      f = !0;
      continue;
    }
    const w = y.toolCallVm;
    switch (t2s(y)) {
      case "readToolCall":
        {
          const E = w.case === "readToolCall" ? w.path : void 0;
          E && n.push(L_e(E));
          break;
        }
      case "lsToolCall":
        {
          const E = w.case === "lsToolCall" ? w.path : void 0;
          E && i.push(L_e(E));
          break;
        }
      case "globToolCall":
      case "grepToolCall":
      case "semSearchToolCall":
      case "searchConversationsToolCall":
      case "webSearchToolCall":
      case "getMcpToolsToolCall":
        {
          r++;
          break;
        }
      case "fetchToolCall":
      case "webFetchToolCall":
        {
          s++;
          break;
        }
      case "readLintsToolCall":
        {
          o++;
          break;
        }
      case "shellToolCall":
        {
          a++;
          break;
        }
      case "mcpToolCall":
        {
          if (w.case !== "mcpToolCall") break;
          if (G8t(W8t(w))) {
            u++;
            break;
          }
          c++;
          const E = w.serverIdentifier ?? w.providerIdentifier;
          E && l.set(E, (l.get(E) ?? 0) + 1);
          break;
        }
      case "taskToolCall":
        {
          h++;
          break;
        }
      case "generateImageToolCall":
        {
          p++;
          break;
        }
      default:
        break;
    }
  }
  const v = t && cjf(e) ? t(e) : _eu(Oeu(e)),
    b = [...l.entries()].sort(([, y], [, w]) => w - y).map(([y, w]) => ({
      id: y,
      count: w
    }));
  return {
    summary: {
      files: n,
      directories: i,
      searches: r,
      fetches: s,
      lints: o,
      commands: a,
      mcpToolCalls: c,
      mcpServers: b,
      browserActions: u,
      ...v,
      taskCalls: h,
      images: p
    },
    thinkingDurationMs: g,
    hasText: f
  };
}
function n2s(e, t) {
  const n = [...e],
    {
      summary: i,
      thinkingDurationMs: r,
      hasText: s
    } = ljf(n, t);
  return {
    steps: n,
    summary: i,
    thinkingDurationMs: r,
    hasText: s
  };
}
function Mxn(e, t, n) {
  if (e.length === 0) return [];
  const i = e.some(({
      step: u
    }) => u.type === "thinking"),
    r = !i && e.every(({
      step: u
    }) => u.type === "assistant-message" ? !0 : u.type === "tool-call" ? QGf(t2s(u)) : !1),
    s = e.filter(({
      step: u
    }) => u.type === "tool-call").length,
    o = s === 1 && e.some(({
      step: u
    }) => Axn(u)),
    a = r ? Math.max(t, 3) : t;
  if ((o ? s : i ? e.length : s) < a) return e.map(u => ({
    type: "single",
    step: u.step,
    stepIndex: u.index
  }));
  const l = n2s(e, n);
  return [{
    type: "group",
    group: l,
    startIndex: l.steps[0].index
  }];
}
function i2s(e) {
  if (e.length === 0) return [];
  const t = e.filter(({
    step: s
  }) => s.type === "tool-call").length;
  if (t < 2) return e.map(s => ({
    type: "single",
    step: s.step,
    stepIndex: s.index
  }));
  const n = [...e];
  let i;
  for (const {
    step: s
  } of n) s.type === "thinking" && s.thinkingDurationMs !== void 0 && (i = (i ?? 0) + s.thinkingDurationMs);
  return [{
    type: "browser-group",
    group: {
      steps: n,
      summary: {
        files: [],
        directories: [],
        searches: 0,
        fetches: 0,
        lints: 0,
        commands: 0,
        browserActions: t
      },
      thinkingDurationMs: i,
      hasText: !1
    },
    startIndex: n[0].index
  }];
}
function r2s(e, t) {
  if (e.length === 0) return [];
  const n = n2s(e, t),
    i = n.steps.filter(({
      step: s
    }) => s.type === "tool-call").length;
  if (i < Feu) return n.steps.map(s => ({
    type: "single",
    step: s.step,
    stepIndex: s.index
  }));
  const r = {
    ...n,
    summary: {
      ...n.summary,
      waitingActions: i
    }
  };
  return [{
    type: "waiting-group",
    group: r,
    startIndex: r.steps[0].index
  }];
}