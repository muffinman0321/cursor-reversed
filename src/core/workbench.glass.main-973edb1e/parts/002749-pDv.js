function pDv(t) {
  const e = oFw(25),
    {
      autoRun: n
    } = t,
    i = Qe(ia);
  if (n.isRunEverythingMode) return null;
  const r = n.settings.isAdminControlled,
    s = r ? " (controlled by admin)" : "";
  let o;
  e[0] !== n.settings ? (o = cyl(n.settings), e[0] = n.settings, e[1] = o) : o = e[1];
  const a = !o,
    l = `Prevent Agent from deleting files automatically${s}`,
    c = n.settings.deleteFileProtection ?? !1;
  let u;
  e[2] !== r || e[3] !== i ? (u = S => {
    r || i.setApplicationUserPersistentStorage("composerState", k => ({
      ...k,
      yoloDeleteFileDisabled: S
    }));
  }, e[2] = r, e[3] = i, e[4] = u) : u = e[4];
  let d;
  e[5] !== r || e[6] !== c || e[7] !== u ? (d = iDs(GA, {
    checked: c,
    disabled: r,
    onCheckedChange: u
  }), e[5] = r, e[6] = c, e[7] = u, e[8] = d) : d = e[8];
  let h;
  e[9] !== l || e[10] !== d ? (h = iDs(Ys.Entry, {
    description: l,
    id: dMf,
    label: "File-Deletion Protection",
    children: d
  }), e[9] = l, e[10] = d, e[11] = h) : h = e[11];
  const p = `Prevent Agent from creating or modifying files outside of the workspace automatically${a ? " (controlled by admin)" : ""}`,
    f = n.settings.outsideWorkspaceProtection ?? !0;
  let g;
  e[12] !== a || e[13] !== i ? (g = S => {
    a || i.setApplicationUserPersistentStorage("composerState", k => ({
      ...k,
      yoloOutsideWorkspaceDisabled: S
    }));
  }, e[12] = a, e[13] = i, e[14] = g) : g = e[14];
  let _;
  e[15] !== a || e[16] !== f || e[17] !== g ? (_ = iDs(GA, {
    checked: f,
    disabled: a,
    onCheckedChange: g
  }), e[15] = a, e[16] = f, e[17] = g, e[18] = _) : _ = e[18];
  let b;
  e[19] !== _ || e[20] !== p ? (b = iDs(Ys.Entry, {
    description: p,
    id: e_l,
    label: "External-File Protection",
    children: _
  }), e[19] = _, e[20] = p, e[21] = b) : b = e[21];
  let y;
  return e[22] !== b || e[23] !== h ? (y = lFw(aFw, {
    children: [h, b]
  }), e[22] = b, e[23] = h, e[24] = y) : y = e[24], y;
}
var mDv = L({
  "agents-auto-run-protections.react.js"() {
    "use strict";

    E(), Rt(), Ja(), x$(), UO(), ZKe(), Nc();
  }
});
function cFw(t) {
  const e = t === Yg.SMART_AUTO || t === Yg.SMART_AUTO_WITH_SANDBOX;
  return {
    isInAllowlistMode: t === Yg.YOLO || t === Yg.YOLO_WITH_SANDBOX || e,
    isInAutoMode: e,
    isRunEverythingMode: t === Yg.FULL_YOLO
  };
}
function uFw({
  isInAutoMode: t,
  isRunEverythingMode: e
}) {
  return !t && !e;
}
function dFw(t) {
  return fic.some(e => e.id === t);
}
function hFw(t) {
  switch (t) {
    case .85:
      return "Small";
    case 1:
      return "Default";
    case 1.15:
      return "Large";
    case 1.3:
      return "Extra Large";
    default:
      return t;
  }
}
function pFw(t) {
  return t === "system" || t === "workspace";
}
function mFw(t) {
  return [...new Set(t.map(e => e.trim()).filter(Boolean))];
}
function mic(t, e) {
  switch (t) {
    case "dashboard":
      return "admin dashboard";
    case "adminRemotePermissionsFile":
    case "adminLocalPermissionsFile":
    case "adminPermissionsFile":
      return "admin-configured file";
    case "userPermissionsFile":
      return `~/${e ?? ".cursor"}/permissions.json`;
    case "repoSandboxJson":
      return ".cursor/sandbox.json";
    case "userSandboxJson":
      return `~/${e ?? ".cursor"}/sandbox.json`;
    case "ide":
      return "local IDE settings";
  }
}
function rDs(t, e) {
  return t === "ide" ? "" : ` \u2014 current setting is from ${mic(t, e)}`;
}
function fFw(t, e) {
  switch (t) {
    case Yg.ASK_EVERY_TIME:
      return "Ask Every Time";
    case Yg.YOLO:
      return "Allowlist";
    case Yg.YOLO_WITH_SANDBOX:
      return "Allowlist (with Sandbox)";
    case Yg.SMART_AUTO:
      return "Auto-Review";
    case Yg.SMART_AUTO_WITH_SANDBOX:
      return "Auto-Review (with Sandbox)";
    case Yg.FULL_YOLO:
      return e ? "Run Everything (Unsandboxed)" : "Run Everything";
    default:
      return "Ask Every Time";
  }
}
function gFw(t) {
  switch (t) {
    case Yg.ASK_EVERY_TIME:
      return "Agent will ask for approval before running tools.";
    case Yg.YOLO:
      return "Commands that are allowlisted will run automatically.";
    case Yg.YOLO_WITH_SANDBOX:
      return "Many commands will run automatically inside the sandbox, and you can also allowlist other actions.";
    case Yg.SMART_AUTO:
      return "A classifier will run for each action and decide whether it's safe to execute this command. Allowlists are still respected.";
    case Yg.SMART_AUTO_WITH_SANDBOX:
      return "Many commands will run automatically inside the sandbox, and a classifier will run for the actions that cannot run in the sandbox. Allowlists are still respected.";
    case Yg.FULL_YOLO:
      return "All commands will run without approval, classification or sandboxing.";
    default:
      return "";
  }
}
function vFw(t) {
  return t === Yg.ASK_EVERY_TIME || t === Yg.YOLO || t === Yg.YOLO_WITH_SANDBOX || t === Yg.SMART_AUTO || t === Yg.SMART_AUTO_WITH_SANDBOX || t === Yg.FULL_YOLO;
}
function _Fw(t) {
  const e = t.trim();
  if (!e) return {
    valid: !1,
    error: "Entry cannot be empty"
  };
  if ((e.match(/:/g) || []).length !== 1) return {
    valid: !1,
    error: "Entry must specify both a server and a tool separated by a colon (format: server:tool, server:*, *:tool, or *:*)"
  };
  const i = e.indexOf(uIt),
    r = e.substring(0, i),
    s = e.substring(i + 1);
  if (!r || !s) return {
    valid: !1,
    error: "Both server and tool parts must be non-empty"
  };
  if (r !== UM) {
    const o = oTe(r);
    if (!o.valid) return {
      valid: !1,
      error: `Server name: ${o.error}`
    };
  }
  if (s !== UM) {
    const o = oTe(s);
    if (!o.valid) return {
      valid: !1,
      error: `Tool name: ${o.error}`
    };
  }
  return {
    valid: !0
  };
}
function bFw(t) {
  const e = new Set(),
    n = [];
  for (const i of t) {
    const r = _Fw(i);
    if (!r.valid) {
      n.push(`"${i}": ${r.error}`);
      continue;
    }
    const s = Zl0(i);
    s && e.add(s);
  }
  return {
    tools: [...e],
    errors: n
  };
}
function yFw(t) {
  const e = new Set(),
    n = [];
  for (const i of t) {
    const r = i.trim().toLowerCase();
    if (r) {
      if (r === "*" || SDv.test(r)) {
        e.add(r);
        continue;
      }
      n.push(`"${i}": Invalid domain format`);
    }
  }
  return {
    domains: [...e],
    errors: n
  };
}
var fic,
  fDv,
  gDv,
  vDv,
  _Dv,
  bDv,
  gic,
  yDv,
  SDv,
  h9i = L({
    "agents-config.helpers.js"() {
      "use strict";

      E(), x$(), ePn(), fic = [{
        id: "last-used",
        label: "Last Used"
      }, {
        id: "cloud",
        label: "Cloud"
      }, {
        id: "local",
        label: "Local"
      }, {
        id: "new-worktree",
        label: "New Worktree"
      }, {
        id: "shared-pool",
        label: "Remote Machines"
      }, {
        id: "remote-control",
        label: "Remote Control"
      }], fDv = [{
        value: "queue",
        label: "Send After Current Message"
      }, {
        value: "stop-and-send",
        label: "Send Right Away"
      }], gDv = [{
        value: "auto",
        label: "Auto"
      }, {
        value: "always",
        label: "Always"
      }, {
        value: "never",
        label: "Never"
      }], vDv = [{
        value: "user_config_only",
        label: "sandbox.json Only"
      }, {
        value: "user_config_with_defaults",
        label: "sandbox.json + Defaults"
      }, {
        value: "allow_all",
        label: "Allow All"
      }], _Dv = [{
        value: "system",
        label: "System"
      }, {
        value: "workspace",
        label: "Workspace"
      }], bDv = "Choose how Agents run tools like command execution, MCP, and file writes.", gic = "https://cursor.com/docs/agent/security/run-modes", yDv = ["cd", "pwd", "ls", "cat", "head", "tail", "dirname", "basename", "which", "file", "stat", "du", "df", "grep", "wc", "sort", "uniq", "cut", "rg", "echo", "printf", "date", "sleep", "whoami", "id", "uname", "printenv", "git status", "git diff", "git log", "git show", "docker ps", "docker images", "docker logs", "docker inspect", "docker compose ps", "docker compose logs", "docker compose config"], SDv = /^(\*\.)?[a-z0-9]([a-z0-9-]*[a-z0-9])?(\.[a-z0-9]([a-z0-9-]*[a-z0-9])?)*$/;
    }
  });
import { useState as SFw } from "./react-runtime/react/esm-index-production.js";
function kDv(t) {
  const {
      persistedValue: e,
      isFocused: n,
      onReseed: i
    } = t,
    [r, s] = SFw(e);
  r !== e && (s(e), n || i(e));
}
var wDv = L({
  "useReseedSettingsInputDraft.react.js"() {
    "use strict";

    E();
  }
});
import { useState as vic } from "./react-runtime/react/esm-index-production.js";
import { jsx as p9i, jsxs as CDv } from "./react-runtime/react/esm-jsx-runtime-production.js";
function kFw(t) {
  return t.replaceAll(`\r
`, `
`).split(`
`).map(e => e.trim()).filter(e => e.length > 0);
}
function wFw({
  ariaLabel: t,
  elementName: e,
  elements: n,
  onCommit: i,
  placeholder: r,
  disabled: s = !1
}) {
  const o = n.join(`
`),
    [a, l] = vic(o),
    [c, u] = vic(!1);
  kDv({
    persistedValue: o,
    isFocused: c,
    onReseed: l
  });
  const d = () => {
    u(!1);
    const h = i(kFw(a));
    l(h.join(`
`));
  };
  return p9i(Fu.Root, {
    disabled: s,
    layout: "textarea",
    size: "lg",
    children: p9i(Fu.Textarea, {
      "aria-label": t,
      autoResize: !0,
      maxRows: 8,
      minRows: 4,
      onBlur: d,
      onChange: h => l(h.currentTarget.value),
      onFocus: () => u(!0),
      placeholder: r ?? `Add ${e}...`,
      spellCheck: !1,
      value: a
    })
  });
}
function CFw({
  existing: t,
  candidates: e
}) {
  const n = [];
  for (const i of e) {
    const r = i.trim();
    r.length > 0 && !t.includes(r) && !n.includes(r) && n.push(r);
  }
  return n;
}
function m9i({
  elementName: t,
  elements: e,
  onChange: n,
  placeholder: i,
  showPlaceholderWhenPopulated: r,
  disabled: s = !1
}) {
  const [o, a] = vic(""),
    l = () => {
      const u = o.trim();
      if (u.length === 0 || e.includes(u)) {
        a("");
        return;
      }
      n([...e, u]), a("");
    },
    c = e.length === 0 || r === !0;
  return CDv("div", {
    ...{
      0: {
        className: "glass-78zum5 glass-1a02dak glass-6s0dn4 glass-1nhvcw1 glass-11twubx glass-h8yej3 glass-euugli glass-193iq5w glass-9f619 glass-f6zju3 glass-g31tg3 glass-cnij5n glass-43mhey glass-mkeg23 glass-1y0btm7 glass-qz0629 glass-1egrocn glass-1043rbw glass-1ciwos8"
      },
      1: {
        className: "glass-78zum5 glass-1a02dak glass-6s0dn4 glass-1nhvcw1 glass-11twubx glass-h8yej3 glass-euugli glass-193iq5w glass-9f619 glass-f6zju3 glass-g31tg3 glass-cnij5n glass-43mhey glass-mkeg23 glass-1y0btm7 glass-qz0629 glass-1egrocn glass-1043rbw glass-1ciwos8 glass-197sbye glass-47corl"
      }
    }[!!s << 0],
    children: [e.map(u => CDv("span", {
      className: "glass-3nfvp2 glass-6s0dn4 glass-11twubx glass-2lah0s glass-193iq5w glass-b3r6kr glass-493x5y glass-g31tg3 glass-b6dno7 glass-43mhey glass-mkeg23 glass-1y0btm7 glass-13747pv glass-1e1y6u3 glass-19aaqeu glass-1wm8ruf glass-spwq11",
      children: [p9i("span", {
        className: "glass-b3r6kr glass-lyipyv glass-uxw1ft",
        children: u
      }), s ? null : p9i(co, {
        "aria-label": `Remove ${u}`,
        frame: "content",
        icon: "close",
        onClick: () => n(e.filter(d => d !== u)),
        size: "sm",
        variant: "ghost"
      })]
    }, u)), p9i("input", {
      className: "glass-1iyjqo2 glass-s83m0k glass-1f8j2c9 glass-euugli glass-193iq5w glass-mll18r glass-9f619 glass-ng3xce glass-c342km glass-jbqb8w glass-1wd3ewq glass-1wm8ruf glass-spwq11 glass-1a2a7pz glass-exx8yu glass-g31tg3 glass-18d9i69 glass-43mhey",
      "aria-label": `Add ${t}`,
      disabled: s,
      onChange: u => {
        const d = u.target.value;
        if (!d.includes(",")) {
          a(d);
          return;
        }
        const h = d.split(","),
          p = h.pop() ?? "",
          f = CFw({
            existing: e,
            candidates: h
          });
        f.length > 0 && n([...e, ...f]), a(p);
      },
      onKeyDown: u => {
        if (u.key === "Enter") {
          u.preventDefault(), l();
          return;
        }
        if (u.key === "Escape") {
          a("");
          return;
        }
        u.key === "Backspace" && o === "" && e.length > 0 && (u.preventDefault(), n(e.slice(0, -1)));
      },
      placeholder: c ? i ?? `Add ${t}...` : "",
      type: "text",
      value: o
    })]
  });
}
var TDv = L({
  "settingsTagEditor.react.js"() {
    "use strict";

    E(), Rt(), wDv();
  }
});
function _ic(t) {
  const e = t.trim();
  return e.toLowerCase().startsWith(sDs) && e.length > sDs.length ? e.slice(sDs.length) : void 0;
}
var sDs,
  EDv = L({
    "computerUseApproval.js"() {
      "use strict";

      E(), jCe(), sDs = `${cul}:app/`;
    }
  });
import { c as udt } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as qA, Fragment as f9i, jsxs as fen } from "./react-runtime/react/esm-jsx-runtime-production.js";
function TFw(t) {
  const e = udt(18),
    {
      autoRun: n,
      trackSettingChange: i,
      hideComputerUseApps: r
    } = t,
    s = r === void 0 ? !1 : r,
    o = _l("sandbox_read_control_portal");
  let a;
  e[0] !== n.isInAutoMode || e[1] !== n.isRunEverythingMode ? (a = uFw({
    isInAutoMode: n.isInAutoMode,
    isRunEverythingMode: n.isRunEverythingMode
  }), e[0] = n.isInAutoMode, e[1] = n.isRunEverythingMode, e[2] = a) : a = e[2];
  const l = a,
    c = n.sandboxOptionsVisible && (n.displayedMode === Yg.YOLO_WITH_SANDBOX || n.displayedMode === Yg.SMART_AUTO_WITH_SANDBOX);
  let u;
  e[3] !== n || e[4] !== c ? (u = c ? qA(EFw, {
    autoRun: n
  }) : null, e[3] = n, e[4] = c, e[5] = u) : u = e[5];
  let d;
  e[6] !== n || e[7] !== s || e[8] !== o || e[9] !== i ? (d = n.isInAllowlistMode ? fen(f9i, {
    children: [qA(IFw, {
      autoRun: n
    }), qA(xFw, {
      autoRun: n,
      trackSettingChange: i
    }), qA(AFw, {
      autoRun: n
    }), qA(RFw, {
      autoRun: n,
      hideComputerUseApps: s
    }), qA(PFw, {
      autoRun: n
    }), o ? qA(MFw, {
      autoRun: n,
      trackSettingChange: i
    }) : null]
  }) : null, e[6] = n, e[7] = s, e[8] = o, e[9] = i, e[10] = d) : d = e[10];
  let h;
  e[11] !== n || e[12] !== l ? (h = l ? fen(f9i, {
    children: [qA(DFw, {
      autoRun: n
    }), qA(pDv, {
      autoRun: n
    })]
  }) : null, e[11] = n, e[12] = l, e[13] = h) : h = e[13];
  let p;
  return e[14] !== u || e[15] !== d || e[16] !== h ? (p = fen(f9i, {
    children: [u, d, h]
  }), e[14] = u, e[15] = d, e[16] = h, e[17] = p) : p = e[17], p;
}
function EFw(t) {
  const e = udt(7),
    {
      autoRun: n
    } = t;
  if (n.adminNetworkState !== "none") {
    const s = n.adminNetworkState === "disabled" ? "Sandboxed network access is disabled by your admin." : "Sandboxed network access is controlled by your admin. You can still edit allowed/denied domains in sandbox.json in your workspace, but admin policy takes precedence.";
    let o;
    return e[0] !== s ? (o = qA(Ys.Entry, {
      description: s,
      label: "Auto-Run Network Access"
    }), e[0] = s, e[1] = o) : o = e[1], o;
  }
  let i;
  e[2] !== n ? (i = s => {
    s !== null && n.setSandboxNetworkDefault(s);
  }, e[2] = n, e[3] = i) : i = e[3];
  let r;
  return e[4] !== n.sandboxNetworkDefault || e[5] !== i ? (r = qA(Ys.Entry, {
    description: "Control which network requests are allowed when commands run in the sandbox. Edit allowed/denied domains in sandbox.json in your workspace.",
    label: "Auto-Run Network Access",
    children: qA(F1, {
      onValueChange: i,
      options: vDv,
      placement: "bottom-end",
      value: n.sandboxNetworkDefault
    })
  }), e[4] = n.sandboxNetworkDefault, e[5] = i, e[6] = r) : r = e[6], r;
}
function IFw(t) {
  const e = udt(5),
    {
      autoRun: n
    } = t,
    i = Qe(ia);
  if (!_l("smart_allowlist_required")) return null;
  let s;
  e[0] !== i ? (s = a => {
    i.setApplicationUserPersistentStorage("composerState", "smartAllowlistEnabled", a);
  }, e[0] = i, e[1] = s) : s = e[1];
  let o;
  return e[2] !== n.storedSmartAllowlistEnabled || e[3] !== s ? (o = qA(Ys.Entry, {
    description: "Use AI-powered command classification to intelligently match commands against allowlist patterns and suggest sandbox modes",
    id: "smart-allowlist-toggle",
    label: "Smart Allowlist",
    children: qA(GA, {
      checked: n.storedSmartAllowlistEnabled,
      onCheckedChange: s
    })
  }), e[2] = n.storedSmartAllowlistEnabled, e[3] = s, e[4] = o) : o = e[4], o;
}
function xFw(t) {
  const e = udt(26),
    {
      autoRun: n,
      trackSettingChange: i
    } = t,
    r = Qe(ia);
  let s;
  e[0] !== n.canEditTerminalAllowlist || e[1] !== r ? (s = y => {
    n.canEditTerminalAllowlist && r.setApplicationUserPersistentStorage("composerState", "yoloCommandAllowlist", y);
  }, e[0] = n.canEditTerminalAllowlist, e[1] = r, e[2] = s) : s = e[2];
  const o = s;
  let a;
  e[3] !== n.terminalAllowlist ? (a = new Set(n.terminalAllowlist), e[3] = n.terminalAllowlist, e[4] = a) : a = e[4];
  const l = a;
  let c;
  e[5] !== l ? (c = yDv.filter(y => !l.has(y)), e[5] = l, e[6] = c) : c = e[6];
  const u = c;
  let d;
  e[7] !== n.dataFolderName || e[8] !== n.terminalAllowlistSource ? (d = rDs(n.terminalAllowlistSource, n.dataFolderName), e[7] = n.dataFolderName, e[8] = n.terminalAllowlistSource, e[9] = d) : d = e[9];
  const h = `Commands that can run automatically${d}`,
    p = !n.canEditTerminalAllowlist;
  let f;
  e[10] !== n.terminalAllowlist || e[11] !== o || e[12] !== p ? (f = qA(m9i, {
    disabled: p,
    elementName: "command",
    elements: n.terminalAllowlist,
    onChange: o,
    placeholder: "Add commands...",
    showPlaceholderWhenPopulated: !0
  }), e[10] = n.terminalAllowlist, e[11] = o, e[12] = p, e[13] = f) : f = e[13];
  let g;
  e[14] !== n.canEditTerminalAllowlist || e[15] !== n.terminalAllowlist || e[16] !== o || e[17] !== u || e[18] !== i ? (g = n.canEditTerminalAllowlist && u.length > 0 ? fen("div", {
    className: "glass-78zum5 glass-dt5ytf glass-1dbef6d glass-6wyluh glass-euugli",
    children: [qA("div", {
      className: "glass-78zum5 glass-1a02dak glass-pkkfsy glass-euugli",
      children: u.map(y => qA(Fn, {
        onClick: () => o([...n.terminalAllowlist, y]),
        rootStyle: n2t.suggestionButton,
        size: "sm",
        variant: "outline",
        children: `+ ${y}`
      }, y))
    }), qA("div", {
      className: "glass-78zum5 glass-6s0dn4 glass-ehausa glass-1nhvcw1",
      children: qA(Fn, {
        onClick: () => {
          i("command_allowlist_add_suggestions", "auto_run", u.length), o([...n.terminalAllowlist, ...u]);
        },
        rootStyle: n2t.addSuggestionsButton,
        size: "sm",
        variant: "secondary",
        children: "Add Suggestions"
      })
    })]
  }) : null, e[14] = n.canEditTerminalAllowlist, e[15] = n.terminalAllowlist, e[16] = o, e[17] = u, e[18] = i, e[19] = g) : g = e[19];
  let _;
  e[20] !== f || e[21] !== g ? (_ = fen("div", {
    className: "glass-78zum5 glass-dt5ytf glass-euugli glass-h8yej3",
    children: [f, g]
  }), e[20] = f, e[21] = g, e[22] = _) : _ = e[22];
  let b;
  return e[23] !== h || e[24] !== _ ? (b = qA(f9i, {
    children: qA(Ys.Entry, {
      align: "top",
      description: h,
      id: lMf,
      label: "Command Allowlist",
      trailingStyle: n2t.fullWidthTrailing,
      children: _
    })
  }), e[23] = h, e[24] = _, e[25] = b) : b = e[25], b;
}
function AFw(t) {
  const e = udt(20),
    {
      autoRun: n
    } = t,
    i = Qe(ia),
    r = n.settings.isAdminControlled;
  let s;
  e[0] !== n.commandDenylist || e[1] !== n.settings.blockedCommands || e[2] !== r ? (s = r ? n.settings.blockedCommands ?? [] : n.commandDenylist, e[0] = n.commandDenylist, e[1] = n.settings.blockedCommands, e[2] = r, e[3] = s) : s = e[3];
  const o = s;
  if (o.length === 0) return null;
  let a;
  e[4] !== r ? (a = r ? null : fen("p", {
    className: "glass-1e1y6u3 glass-mkeg23 glass-1y0btm7 glass-1w54iyz glass-1vm07il glass-12l4cra glass-1wm8ruf glass-dj266r glass-1yf7rl7 glass-1vnbkiq glass-j3b58b glass-13ly8rp glass-1jkygx glass-1xlntvz glass-1o7kk3e",
    children: ["\u26A0\uFE0F ", qA("strong", {
      children: "Deprecated Feature:"
    }), " The command denylist is often bypassable, providing a false sense of security. Consider using the allowlist approach instead for better security."]
  }), e[4] = r, e[5] = a) : a = e[5];
  const l = `Commands that can't run automatically${r ? " (controlled by admin)" : " - DEPRECATED"}`,
    c = `Command Denylist${r ? "" : " (Deprecated)"}`;
  let u;
  e[6] !== r || e[7] !== i ? (u = f => {
    r || i.setApplicationUserPersistentStorage("composerState", "yoloCommandDenylist", f);
  }, e[6] = r, e[7] = i, e[8] = u) : u = e[8];
  let d;
  e[9] !== o || e[10] !== r || e[11] !== u ? (d = qA("div", {
    className: "glass-euugli glass-h8yej3",
    children: qA(m9i, {
      disabled: r,
      elementName: "command",
      elements: o,
      onChange: u
    })
  }), e[9] = o, e[10] = r, e[11] = u, e[12] = d) : d = e[12];
  let h;
  e[13] !== l || e[14] !== c || e[15] !== d ? (h = qA(Ys.Entry, {
    align: "top",
    description: l,
    id: cMf,
    label: c,
    trailingStyle: n2t.fullWidthTrailing,
    children: d
  }), e[13] = l, e[14] = c, e[15] = d, e[16] = h) : h = e[16];
  let p;
  return e[17] !== a || e[18] !== h ? (p = fen(f9i, {
    children: [a, h]
  }), e[17] = a, e[18] = h, e[19] = p) : p = e[19], p;
}
function RFw(t) {
  const e = udt(23),
    {
      autoRun: n,
      hideComputerUseApps: i
    } = t,
    r = Qe(ia),
    s = Qe($r),
    o = _l("mac_computer_use");
  let a;
  e[0] !== o || e[1] !== i ? (a = _ => i && o && _ic(_) !== void 0, e[0] = o, e[1] = i, e[2] = a) : a = e[2];
  const l = a;
  let c;
  e[3] !== n.dataFolderName || e[4] !== n.mcpAllowlistSource ? (c = rDs(n.mcpAllowlistSource, n.dataFolderName), e[3] = n.dataFolderName, e[4] = n.mcpAllowlistSource, e[5] = c) : c = e[5];
  const u = `MCP tools that can run automatically. Format: 'server:tool', 'server:*' for all tools from a server, '*:tool' for a tool from any server, or *:* for all tools from all servers${c}`,
    d = n.isMcpAllowlistDisabled;
  let h;
  if (e[6] !== n.mcpAllowlist || e[7] !== l) {
    let _;
    e[9] !== l ? (_ = b => !l(b), e[9] = l, e[10] = _) : _ = e[10], h = n.mcpAllowlist.filter(_), e[6] = n.mcpAllowlist, e[7] = l, e[8] = h;
  } else h = e[8];
  let p;
  e[11] !== n.isMcpAllowlistDisabled || e[12] !== l || e[13] !== s || e[14] !== r ? (p = _ => {
    if (n.isMcpAllowlistDisabled) return;
    const {
      tools: b,
      errors: y
    } = bFw(_);
    y.length > 0 && s.warn(`Invalid MCP allowlist entries removed:
${y.join(`
`)}`), r.setApplicationUserPersistentStorage("composerState", "mcpAllowedTools", S => [...(S ?? []).filter(l), ...b]);
  }, e[11] = n.isMcpAllowlistDisabled, e[12] = l, e[13] = s, e[14] = r, e[15] = p) : p = e[15];
  let f;
  e[16] !== n.isMcpAllowlistDisabled || e[17] !== h || e[18] !== p ? (f = qA("div", {
    className: "glass-euugli glass-h8yej3",
    children: qA(m9i, {
      disabled: d,
      elementName: "server:tool",
      elements: h,
      onChange: p,
      placeholder: "Add MCP tools...",
      showPlaceholderWhenPopulated: !0
    })
  }), e[16] = n.isMcpAllowlistDisabled, e[17] = h, e[18] = p, e[19] = f) : f = e[19];
  let g;
  return e[20] !== u || e[21] !== f ? (g = qA(Ys.Entry, {
    align: "top",
    description: u,
    id: uMf,
    label: "MCP Allowlist",
    trailingStyle: n2t.fullWidthTrailing,
    children: f
  }), e[20] = u, e[21] = f, e[22] = g) : g = e[22], g;
}
function PFw(t) {
  const e = udt(6),
    {
      autoRun: n
    } = t,
    i = Qe(ia),
    r = Qe($r);
  let s;
  e[0] !== r || e[1] !== i ? (s = a => {
    const {
      domains: l,
      errors: c
    } = yFw(a);
    return c.length > 0 && r.warn(`Invalid domain allowlist entries removed:
${c.join(`
`)}`), i.setApplicationUserPersistentStorage("composerState", "webFetchDomainAllowlist", l), l;
  }, e[0] = r, e[1] = i, e[2] = s) : s = e[2];
  let o;
  return e[3] !== n.webFetchDomainAllowlist || e[4] !== s ? (o = qA(Ys.Entry, {
    align: "top",
    description: "Domains that Agent can fetch from automatically. Use '*' for all domains, '*.example.com' for wildcard subdomains.",
    label: "Fetch Domain Allowlist",
    trailingStyle: n2t.fullWidthTrailing,
    children: qA("div", {
      className: "glass-euugli glass-h8yej3",
      children: qA(wFw, {
        ariaLabel: "Edit Fetch Domain Allowlist, one domain per line",
        elementName: "domain",
        elements: n.webFetchDomainAllowlist,
        onCommit: s,
        placeholder: `example.com
*.example.com`
      })
    })
  }), e[3] = n.webFetchDomainAllowlist, e[4] = s, e[5] = o) : o = e[5], o;
}
function MFw(t) {
  const e = udt(16),
    {
      autoRun: n,
      trackSettingChange: i
    } = t,
    r = Qe(yi),
    s = qO(r, "agentReadAllowlist") ?? [],
    o = n.sandboxReadAllowlist ?? s,
    {
      isAdminForced: a
    } = TOf({
      localAllowlist: o,
      adminBoundary: n.settings.adminSandboxReadBoundary,
      adminAllowlist: n.settings.adminSandboxReadAllowlistPaths
    }),
    l = n.sandboxReadAllowlistSource === void 0;
  let c;
  e[0] !== n.dataFolderName || e[1] !== n.sandboxReadAllowlistSource || e[2] !== a ? (c = a ? " (your team's allowlist also applies)" : rDs(n.sandboxReadAllowlistSource ?? "ide", n.dataFolderName), e[0] = n.dataFolderName, e[1] = n.sandboxReadAllowlistSource, e[2] = a, e[3] = c) : c = e[3];
  const d = `File paths and glob patterns agents can read without approval${c}`;
  let h;
  e[4] === Symbol.for("react.memo_cache_sentinel") ? (h = ["read allowlist", "file read allowlist", "path allowlist", "read access"], e[4] = h) : h = e[4];
  const p = !l;
  let f;
  e[5] !== l || e[6] !== r || e[7] !== i ? (f = b => {
    if (!l) return;
    const y = mFw(b);
    gg(r, "agentReadAllowlist", y), i("read_allowlist_size", "auto_run", y.length);
  }, e[5] = l, e[6] = r, e[7] = i, e[8] = f) : f = e[8];
  let g;
  e[9] !== o || e[10] !== p || e[11] !== f ? (g = qA("div", {
    className: "glass-euugli glass-h8yej3",
    children: qA(m9i, {
      disabled: p,
      elementName: "path pattern",
      elements: o,
      onChange: f,
      placeholder: "Add paths or globs (for example, /tmp/*)",
      showPlaceholderWhenPopulated: !0
    })
  }), e[9] = o, e[10] = p, e[11] = f, e[12] = g) : g = e[12];
  let _;
  return e[13] !== d || e[14] !== g ? (_ = qA(Ys.Entry, {
    align: "top",
    description: d,
    id: Zvl,
    label: "Read Allowlist",
    searchAliases: h,
    trailingStyle: n2t.fullWidthTrailing,
    children: g
  }), e[13] = d, e[14] = g, e[15] = _) : _ = e[15], _;
}
function DFw(t) {
  const e = udt(10),
    {
      autoRun: n
    } = t,
    i = Qe(ia),
    r = n.settings.isAdminControlled,
    s = `Prevent Agent from automatically running MCP tools${r ? " (controlled by admin)" : ""}`,
    o = n.settings.mcpToolsProtection ?? !0;
  let a;
  e[0] !== r || e[1] !== i ? (a = u => {
    r || i.setApplicationUserPersistentStorage("composerState", d => ({
      ...d,
      yoloMcpToolsDisabled: u
    }));
  }, e[0] = r, e[1] = i, e[2] = a) : a = e[2];
  let l;
  e[3] !== r || e[4] !== o || e[5] !== a ? (l = qA(GA, {
    checked: o,
    disabled: r,
    onCheckedChange: a
  }), e[3] = r, e[4] = o, e[5] = a, e[6] = l) : l = e[6];
  let c;
  return e[7] !== s || e[8] !== l ? (c = qA(Ys.Entry, {
    description: s,
    id: hMf,
    label: "MCP Tools Protection",
    children: l
  }), e[7] = s, e[8] = l, e[9] = c) : c = e[9], c;
}
var n2t,
  NFw = L({
    "agents-auto-run-allowlists.react.js"() {
      "use strict";

      E(), Rt(), VJ(), Ja(), wu(), Qhs(), x$(), UO(), mDv(), h9i(), ZKe(), TDv(), pN(), Nc(), Gs(), EDv(), er(), n2t = {
        fullWidthTrailing: {
          kzQI83: "glass-1iyjqo2",
          kmuXW: "glass-s83m0k",
          kCS8Yb: "glass-1l7klhg",
          kjj79g: "glass-1nhvcw1",
          kzqmXN: "glass-h8yej3",
          ks0D6T: "glass-1x1rfll",
          $$css: !0
        },
        suggestionButton: {
          kAzted: "glass-e0957l",
          kLKAdn: "glass-1nn3v0j",
          kwRFfy: "glass-1bjonze",
          kGO01o: "glass-1120s5i",
          kZCmMZ: "glass-1pixwil",
          kaIpWk: "glass-1sxf85j",
          kVAM5u: "glass-qz0629",
          kGuDYH: "glass-1wm8ruf",
          kLWn49: "glass-1d3mw78",
          kMwMTN: "glass-19aaqeu glass-7gh5u8",
          kWkggS: "glass-jbqb8w glass-qjnua1",
          $$css: !0
        },
        addSuggestionsButton: {
          kwRFfy: "glass-19bzwdx",
          kZCmMZ: "glass-v853mj",
          kGuDYH: "glass-1wm8ruf",
          kLWn49: "glass-1d3mw78",
          kMwMTN: "glass-19aaqeu glass-7gh5u8",
          kWkggS: "glass-jbqb8w glass-qjnua1",
          kGVxlE: "glass-u624df",
          $$css: !0
        }
      };
    }
  });
import { c as LFw } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as bic } from "./react-runtime/react/esm-jsx-runtime-production.js";
function OFw(t) {
  const e = LFw(17),
    {
      label: n,
      description: i,
      expanded: r,
      onExpandedChange: s,
      searchAliases: o
    } = t;
  let a;
  e[0] !== r || e[1] !== s ? (a = () => {
    s(!r);
  }, e[0] = r, e[1] = s, e[2] = a) : a = e[2];
  const l = a,
    c = i == null ? "center" : "top";
  let u;
  e[3] !== l ? (u = g => {
    (g.key === "Enter" || g.key === " ") && (g.preventDefault(), g.stopPropagation(), l());
  }, e[3] = l, e[4] = u) : u = e[4];
  const d = i == null ? oDs.trailingCenter : oDs.trailingTop,
    h = r ? "chevron-up" : "chevron-down";
  let p;
  e[5] !== h ? (p = bic("span", {
    className: "glass-78zum5 glass-6s0dn4 glass-l56j7k",
    "aria-hidden": "true",
    children: bic($t, {
      color: "secondary",
      name: h
    })
  }), e[5] = h, e[6] = p) : p = e[6];
  let f;
  return e[7] !== i || e[8] !== r || e[9] !== n || e[10] !== o || e[11] !== c || e[12] !== u || e[13] !== d || e[14] !== p || e[15] !== l ? (f = bic(Ys.Entry, {
    align: c,
    "aria-expanded": r,
    description: i,
    label: n,
    layout: "row",
    onClick: l,
    onKeyDown: u,
    role: "button",
    rootStyle: oDs.row,
    searchAliases: o,
    tabIndex: 0,
    trailingStyle: d,
    children: p
  }), e[7] = i, e[8] = r, e[9] = n, e[10] = o, e[11] = c, e[12] = u, e[13] = d, e[14] = p, e[15] = l, e[16] = f) : f = e[16], f;
}
var oDs,
  FFw = L({
    "settings-disclosure-row.react.js"() {
      "use strict";

      E(), Rt(), oDs = {
        row: {
          kkrTdU: "glass-1ypdohk",
          kwnvtZ: "glass-ozqiw3",
          kOIVth: "glass-1oot3zn glass-1wkan8h glass-8habty",
          kLKAdn: "glass-1t8xvyj glass-u2orfq glass-15f78b",
          kpe85a: "glass-1jkygx glass-pbmc8k glass-1vz2x3s",
          kGO01o: "glass-usxwy5 glass-ueli80 glass-dn9iv1",
          kE3dHu: "glass-1o7kk3e glass-gpln3p glass-va5nc8",
          kWkggS: "glass-jbqb8w glass-qjnua1 glass-10co6l2",
          k3XXqK: "glass-1t137rt",
          $$css: !0
        },
        trailingTop: {
          kSGwAc: "glass-qcrz7y",
          $$css: !0
        },
        trailingCenter: {
          kSGwAc: "glass-amitd3",
          $$css: !0
        }
      };
    }
  });
import { c as yic } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as IDv } from "./react-runtime/react/esm-index-production.js";
import { jsx as ore, Fragment as BFw, jsxs as Sic } from "./react-runtime/react/esm-jsx-runtime-production.js";
function UFw({
  isAdminControlled: t,
  sandboxOptionsVisible: e
}) {
  return vOf(t, e);
}
function jFw(t) {
  const e = yic(28),
    {
      autoRun: n,
      trackSettingChange: i,
      hideComputerUseApps: r
    } = t,
    [s, o] = IDv(!1),
    [a, l] = IDv(n.isInAutoMode);
  a !== n.isInAutoMode && (l(n.isInAutoMode), n.isInAutoMode || o(!1));
  const c = _l("sandbox_read_control_portal");
  let u;
  e[0] !== n ? (u = ore(WFw, {
    autoRun: n
  }), e[0] = n, e[1] = u) : u = e[1];
  const d = u;
  let h;
  e[2] !== n || e[3] !== r || e[4] !== i ? (h = ore(TFw, {
    autoRun: n,
    trackSettingChange: i,
    hideComputerUseApps: r
  }), e[2] = n, e[3] = r, e[4] = i, e[5] = h) : h = e[5];
  const p = h;
  let f;
  e[6] !== n ? (f = ore(HFw, {
    autoRun: n
  }), e[6] = n, e[7] = f) : f = e[7];
  let g;
  e[8] === Symbol.for("react.memo_cache_sentinel") ? (g = ["sandbox"], e[8] = g) : g = e[8];
  let _;
  e[9] !== n ? (_ = n.isAutoRunEditable ? ore(F1, {
    onValueChange: w => {
      w !== null && vFw(w) && n.setAutoRunMode(w);
    },
    options: qFw(n),
    placement: "bottom-end",
    value: n.displayedMode
  }) : null, e[9] = n, e[10] = _) : _ = e[10];
  let b;
  e[11] !== d || e[12] !== f || e[13] !== _ ? (b = ore(Ys.Entry, {
    align: "top",
    description: d,
    id: Kvl,
    label: f,
    searchAliases: g,
    trailingStyle: xDv.runModeControl,
    children: _
  }), e[11] = d, e[12] = f, e[13] = _, e[14] = b) : b = e[14];
  let y;
  e[15] !== n || e[16] !== c || e[17] !== i ? (y = c && !n.isRunEverythingMode ? ore($Fw, {
    autoRun: n,
    trackSettingChange: i
  }) : null, e[15] = n, e[16] = c, e[17] = i, e[18] = y) : y = e[18];
  let S;
  e[19] !== s || e[20] !== n || e[21] !== c || e[22] !== p ? (S = n.isInAutoMode ? Sic(BFw, {
    children: [ore(pDv, {
      autoRun: n
    }), ore(OFw, {
      description: c ? "You can configure Shell, MCP, Fetch, and Read allowlists for Auto mode. However, Auto works well without these." : "You can configure Shell, MCP and Fetch allowlists for Auto mode. However, Auto works well without these.",
      expanded: s,
      label: "Allowlist Options",
      onExpandedChange: o,
      searchAliases: ["allowlist", "shell allowlist", "mcp allowlist", "fetch allowlist", ...(c ? ["read allowlist"] : []), "auto configuration"]
    }), s ? ore(Ys.Preview, {
      children: ore("div", {
        className: "glass-e0pwq glass-sxj2vf glass-loaips glass-78zum5 glass-dt5ytf glass-v5sl7z glass-1qaq26d glass-exx8yu glass-1jkygx glass-cnij5n glass-1o7kk3e",
        children: p
      })
    }) : null]
  }) : p, e[19] = s, e[20] = n, e[21] = c, e[22] = p, e[23] = S) : S = e[23];
  let k;
  return e[24] !== b || e[25] !== y || e[26] !== S ? (k = ore(Cg, {
    title: "Execution and Approvals",
    children: Sic(Ys.Root, {
      accessibleLabel: "Execution and Approvals",
      children: [b, y, S]
    })
  }), e[24] = b, e[25] = y, e[26] = S, e[27] = k) : k = e[27], k;
}
function $Fw(t) {
  const e = yic(19),
    {
      autoRun: n,
      trackSettingChange: i
    } = t,
    r = Qe(yi),
    s = qO(r, "agentReadBoundary") ?? "system",
    o = n.sandboxReadBoundary ?? s;
  let a;
  e[0] !== n.settings.adminSandboxReadBoundary || e[1] !== o ? (a = COf(o, n.settings.adminSandboxReadBoundary), e[0] = n.settings.adminSandboxReadBoundary, e[1] = o, e[2] = a) : a = e[2];
  const {
      boundary: l,
      isAdminForcedWorkspace: c
    } = a,
    u = n.sandboxReadBoundarySource !== void 0,
    d = c || u;
  let h;
  e[3] !== n.dataFolderName || e[4] !== n.sandboxReadBoundarySource || e[5] !== c ? (h = c ? " (controlled by admin)" : rDs(n.sandboxReadBoundarySource ?? "ide", n.dataFolderName), e[3] = n.dataFolderName, e[4] = n.sandboxReadBoundarySource, e[5] = c, e[6] = h) : h = e[6];
  const f = `Control whether agents can read files outside the workspace without approval${h}`;
  let g;
  e[7] === Symbol.for("react.memo_cache_sentinel") ? (g = ["read access", "agent read access", "file read access", "read boundary", "workspace read", "system read"], e[7] = g) : g = e[7];
  let _;
  e[8] !== d || e[9] !== r || e[10] !== i ? (_ = S => {
    S !== null && (d || !pFw(S) || (gg(r, "agentReadBoundary", S), i("file_read_access", "auto_run", S)));
  }, e[8] = d, e[9] = r, e[10] = i, e[11] = _) : _ = e[11];
  let b;
  e[12] !== d || e[13] !== l || e[14] !== _ ? (b = ore(F1, {
    disabled: d,
    onValueChange: _,
    options: _Dv,
    placement: "bottom-end",
    value: l
  }), e[12] = d, e[13] = l, e[14] = _, e[15] = b) : b = e[15];
  let y;
  return e[16] !== f || e[17] !== b ? (y = ore(Ys.Entry, {
    description: f,
    id: Qvl,
    label: "Read Access",
    searchAliases: g,
    children: b
  }), e[16] = f, e[17] = b, e[18] = y) : y = e[18], y;
}