function TJn({
  elementName: e,
  elements: t,
  onChange: n,
  placeholder: i,
  showPlaceholderWhenPopulated: r,
  disabled: s = !1
}) {
  const [o, a] = vLa(""),
    c = () => {
      const u = o.trim();
      if (u.length === 0 || t.includes(u)) {
        a("");
        return;
      }
      n([...t, u]), a("");
    },
    l = t.length === 0 || r === !0;
  return k9m("div", {
    ...{
      0: {
        className: "glass-78zum5 glass-1a02dak glass-6s0dn4 glass-1nhvcw1 glass-11twubx glass-h8yej3 glass-euugli glass-193iq5w glass-9f619 glass-f6zju3 glass-g31tg3 glass-cnij5n glass-43mhey glass-mkeg23 glass-1y0btm7 glass-qz0629 glass-1egrocn glass-1043rbw glass-1ciwos8"
      },
      1: {
        className: "glass-78zum5 glass-1a02dak glass-6s0dn4 glass-1nhvcw1 glass-11twubx glass-h8yej3 glass-euugli glass-193iq5w glass-9f619 glass-f6zju3 glass-g31tg3 glass-cnij5n glass-43mhey glass-mkeg23 glass-1y0btm7 glass-qz0629 glass-1egrocn glass-1043rbw glass-1ciwos8 glass-197sbye glass-47corl"
      }
    }[!!s << 0],
    children: [t.map(u => k9m("span", {
      className: "glass-3nfvp2 glass-6s0dn4 glass-11twubx glass-2lah0s glass-193iq5w glass-b3r6kr glass-493x5y glass-g31tg3 glass-b6dno7 glass-43mhey glass-mkeg23 glass-1y0btm7 glass-13747pv glass-1e1y6u3 glass-19aaqeu glass-1wm8ruf glass-spwq11",
      children: [CJn("span", {
        className: "glass-b3r6kr glass-lyipyv glass-uxw1ft",
        children: u
      }), s ? null : CJn(rp, {
        "aria-label": `Remove ${u}`,
        frame: "content",
        icon: "close",
        onClick: () => n(t.filter(h => h !== u)),
        size: "sm",
        variant: "ghost"
      })]
    }, u)), CJn("input", {
      className: "glass-1iyjqo2 glass-s83m0k glass-1f8j2c9 glass-euugli glass-193iq5w glass-mll18r glass-9f619 glass-ng3xce glass-c342km glass-jbqb8w glass-1wd3ewq glass-1wm8ruf glass-spwq11 glass-1a2a7pz glass-exx8yu glass-g31tg3 glass-18d9i69 glass-43mhey",
      "aria-label": `Add ${e}`,
      disabled: s,
      onChange: u => {
        const h = u.target.value;
        if (!h.includes(",")) {
          a(h);
          return;
        }
        const p = h.split(","),
          g = p.pop() ?? "",
          f = OLk({
            existing: t,
            candidates: p
          });
        f.length > 0 && n([...t, ...f]), a(g);
      },
      onKeyDown: u => {
        if (u.key === "Enter") {
          u.preventDefault(), c();
          return;
        }
        if (u.key === "Escape") {
          a("");
          return;
        }
        u.key === "Backspace" && o === "" && t.length > 0 && (u.preventDefault(), n(t.slice(0, -1)));
      },
      placeholder: l ? i ?? `Add ${e}...` : "",
      type: "text",
      value: o
    })]
  });
}
uP(), Ec(), tr(), I(), Zbe();
var _La = `${HTo}:app/`;
function FLk(e) {
  const t = e.trim();
  return t.toLowerCase().startsWith(_La) && t.length > _La.length ? t.slice(_La.length) : void 0;
}
Vn();
import { jsx as AT, Fragment as EJn, jsxs as nDt } from "./react-runtime/react/esm-jsx-runtime-production.js";
var iDt = {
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
function BLk(e) {
  const t = Dje(18),
    {
      autoRun: n,
      trackSettingChange: i,
      hideComputerUseApps: r
    } = e,
    s = r === void 0 ? !1 : r,
    o = ST("sandbox_read_control_portal");
  let a;
  t[0] !== n.isInAutoMode || t[1] !== n.isRunEverythingMode ? (a = fLk({
    isInAutoMode: n.isInAutoMode,
    isRunEverythingMode: n.isRunEverythingMode
  }), t[0] = n.isInAutoMode, t[1] = n.isRunEverythingMode, t[2] = a) : a = t[2];
  const c = a,
    l = n.sandboxOptionsVisible && (n.displayedMode === Fm.YOLO_WITH_SANDBOX || n.displayedMode === Fm.SMART_AUTO_WITH_SANDBOX);
  let u;
  t[3] !== n || t[4] !== l ? (u = l ? AT(ULk, {
    autoRun: n
  }) : null, t[3] = n, t[4] = l, t[5] = u) : u = t[5];
  let h;
  t[6] !== n || t[7] !== s || t[8] !== o || t[9] !== i ? (h = n.isInAllowlistMode ? nDt(EJn, {
    children: [AT($Lk, {
      autoRun: n
    }), AT(HLk, {
      autoRun: n,
      trackSettingChange: i
    }), AT(WLk, {
      autoRun: n
    }), AT(GLk, {
      autoRun: n,
      hideComputerUseApps: s
    }), AT(jLk, {
      autoRun: n
    }), o ? AT(VLk, {
      autoRun: n,
      trackSettingChange: i
    }) : null]
  }) : null, t[6] = n, t[7] = s, t[8] = o, t[9] = i, t[10] = h) : h = t[10];
  let p;
  t[11] !== n || t[12] !== c ? (p = c ? nDt(EJn, {
    children: [AT(qLk, {
      autoRun: n
    }), AT(b9m, {
      autoRun: n
    })]
  }) : null, t[11] = n, t[12] = c, t[13] = p) : p = t[13];
  let g;
  return t[14] !== u || t[15] !== h || t[16] !== p ? (g = nDt(EJn, {
    children: [u, h, p]
  }), t[14] = u, t[15] = h, t[16] = p, t[17] = g) : g = t[17], g;
}
function ULk(e) {
  const t = Dje(7),
    {
      autoRun: n
    } = e;
  if (n.adminNetworkState !== "none") {
    const s = n.adminNetworkState === "disabled" ? "Sandboxed network access is disabled by your admin." : "Sandboxed network access is controlled by your admin. You can still edit allowed/denied domains in sandbox.json in your workspace, but admin policy takes precedence.";
    let o;
    return t[0] !== s ? (o = AT(to.Entry, {
      description: s,
      label: "Auto-Run Network Access"
    }), t[0] = s, t[1] = o) : o = t[1], o;
  }
  let i;
  t[2] !== n ? (i = s => {
    s !== null && n.setSandboxNetworkDefault(s);
  }, t[2] = n, t[3] = i) : i = t[3];
  let r;
  return t[4] !== n.sandboxNetworkDefault || t[5] !== i ? (r = AT(to.Entry, {
    description: "Control which network requests are allowed when commands run in the sandbox. Edit allowed/denied domains in sandbox.json in your workspace.",
    label: "Auto-Run Network Access",
    children: AT(_1, {
      onValueChange: i,
      options: yLk,
      placement: "bottom-end",
      value: n.sandboxNetworkDefault
    })
  }), t[4] = n.sandboxNetworkDefault, t[5] = i, t[6] = r) : r = t[6], r;
}
function $Lk(e) {
  const t = Dje(5),
    {
      autoRun: n
    } = e,
    i = qi(Co);
  if (!ST("smart_allowlist_required")) return null;
  let s;
  t[0] !== i ? (s = a => {
    i.setApplicationUserPersistentStorage("composerState", "smartAllowlistEnabled", a);
  }, t[0] = i, t[1] = s) : s = t[1];
  let o;
  return t[2] !== n.storedSmartAllowlistEnabled || t[3] !== s ? (o = AT(to.Entry, {
    description: "Use AI-powered command classification to intelligently match commands against allowlist patterns and suggest sandbox modes",
    id: "smart-allowlist-toggle",
    label: "Smart Allowlist",
    children: AT(eM, {
      checked: n.storedSmartAllowlistEnabled,
      onCheckedChange: s
    })
  }), t[2] = n.storedSmartAllowlistEnabled, t[3] = s, t[4] = o) : o = t[4], o;
}
function HLk(e) {
  const t = Dje(26),
    {
      autoRun: n,
      trackSettingChange: i
    } = e,
    r = qi(Co);
  let s;
  t[0] !== n.canEditTerminalAllowlist || t[1] !== r ? (s = w => {
    n.canEditTerminalAllowlist && r.setApplicationUserPersistentStorage("composerState", "yoloCommandAllowlist", w);
  }, t[0] = n.canEditTerminalAllowlist, t[1] = r, t[2] = s) : s = t[2];
  const o = s;
  let a;
  t[3] !== n.terminalAllowlist ? (a = new Set(n.terminalAllowlist), t[3] = n.terminalAllowlist, t[4] = a) : a = t[4];
  const c = a;
  let l;
  t[5] !== c ? (l = xLk.filter(w => !c.has(w)), t[5] = c, t[6] = l) : l = t[6];
  const u = l;
  let h;
  t[7] !== n.dataFolderName || t[8] !== n.terminalAllowlistSource ? (h = qAr(n.terminalAllowlistSource, n.dataFolderName), t[7] = n.dataFolderName, t[8] = n.terminalAllowlistSource, t[9] = h) : h = t[9];
  const p = `Commands that can run automatically${h}`,
    g = !n.canEditTerminalAllowlist;
  let f;
  t[10] !== n.terminalAllowlist || t[11] !== o || t[12] !== g ? (f = AT(TJn, {
    disabled: g,
    elementName: "command",
    elements: n.terminalAllowlist,
    onChange: o,
    placeholder: "Add commands...",
    showPlaceholderWhenPopulated: !0
  }), t[10] = n.terminalAllowlist, t[11] = o, t[12] = g, t[13] = f) : f = t[13];
  let v;
  t[14] !== n.canEditTerminalAllowlist || t[15] !== n.terminalAllowlist || t[16] !== o || t[17] !== u || t[18] !== i ? (v = n.canEditTerminalAllowlist && u.length > 0 ? nDt("div", {
    className: "glass-78zum5 glass-dt5ytf glass-1dbef6d glass-6wyluh glass-euugli",
    children: [AT("div", {
      className: "glass-78zum5 glass-1a02dak glass-pkkfsy glass-euugli",
      children: u.map(w => AT(Sr, {
        onClick: () => o([...n.terminalAllowlist, w]),
        rootStyle: iDt.suggestionButton,
        size: "sm",
        variant: "outline",
        children: `+ ${w}`
      }, w))
    }), AT("div", {
      className: "glass-78zum5 glass-6s0dn4 glass-ehausa glass-1nhvcw1",
      children: AT(Sr, {
        onClick: () => {
          i("command_allowlist_add_suggestions", "auto_run", u.length), o([...n.terminalAllowlist, ...u]);
        },
        rootStyle: iDt.addSuggestionsButton,
        size: "sm",
        variant: "secondary",
        children: "Add Suggestions"
      })
    })]
  }) : null, t[14] = n.canEditTerminalAllowlist, t[15] = n.terminalAllowlist, t[16] = o, t[17] = u, t[18] = i, t[19] = v) : v = t[19];
  let b;
  t[20] !== f || t[21] !== v ? (b = nDt("div", {
    className: "glass-78zum5 glass-dt5ytf glass-euugli glass-h8yej3",
    children: [f, v]
  }), t[20] = f, t[21] = v, t[22] = b) : b = t[22];
  let y;
  return t[23] !== p || t[24] !== b ? (y = AT(EJn, {
    children: AT(to.Entry, {
      align: "top",
      description: p,
      id: T3h,
      label: "Command Allowlist",
      trailingStyle: iDt.fullWidthTrailing,
      children: b
    })
  }), t[23] = p, t[24] = b, t[25] = y) : y = t[25], y;
}
function WLk(e) {
  const t = Dje(20),
    {
      autoRun: n
    } = e,
    i = qi(Co),
    r = n.settings.isAdminControlled;
  let s;
  t[0] !== n.commandDenylist || t[1] !== n.settings.blockedCommands || t[2] !== r ? (s = r ? n.settings.blockedCommands ?? [] : n.commandDenylist, t[0] = n.commandDenylist, t[1] = n.settings.blockedCommands, t[2] = r, t[3] = s) : s = t[3];
  const o = s;
  if (o.length === 0) return null;
  let a;
  t[4] !== r ? (a = r ? null : nDt("p", {
    className: "glass-1e1y6u3 glass-mkeg23 glass-1y0btm7 glass-1w54iyz glass-1vm07il glass-12l4cra glass-1wm8ruf glass-dj266r glass-1yf7rl7 glass-1vnbkiq glass-j3b58b glass-13ly8rp glass-1jkygx glass-1xlntvz glass-1o7kk3e",
    children: ["\u26A0\uFE0F ", AT("strong", {
      children: "Deprecated Feature:"
    }), " The command denylist is often bypassable, providing a false sense of security. Consider using the allowlist approach instead for better security."]
  }), t[4] = r, t[5] = a) : a = t[5];
  const c = `Commands that can't run automatically${r ? " (controlled by admin)" : " - DEPRECATED"}`,
    l = `Command Denylist${r ? "" : " (Deprecated)"}`;
  let u;
  t[6] !== r || t[7] !== i ? (u = f => {
    r || i.setApplicationUserPersistentStorage("composerState", "yoloCommandDenylist", f);
  }, t[6] = r, t[7] = i, t[8] = u) : u = t[8];
  let h;
  t[9] !== o || t[10] !== r || t[11] !== u ? (h = AT("div", {
    className: "glass-euugli glass-h8yej3",
    children: AT(TJn, {
      disabled: r,
      elementName: "command",
      elements: o,
      onChange: u
    })
  }), t[9] = o, t[10] = r, t[11] = u, t[12] = h) : h = t[12];
  let p;
  t[13] !== c || t[14] !== l || t[15] !== h ? (p = AT(to.Entry, {
    align: "top",
    description: c,
    id: E3h,
    label: l,
    trailingStyle: iDt.fullWidthTrailing,
    children: h
  }), t[13] = c, t[14] = l, t[15] = h, t[16] = p) : p = t[16];
  let g;
  return t[17] !== a || t[18] !== p ? (g = nDt(EJn, {
    children: [a, p]
  }), t[17] = a, t[18] = p, t[19] = g) : g = t[19], g;
}
function GLk(e) {
  const t = Dje(23),
    {
      autoRun: n,
      hideComputerUseApps: i
    } = e,
    r = qi(Co),
    s = qi(pi),
    o = ST("mac_computer_use");
  let a;
  t[0] !== o || t[1] !== i ? (a = b => i && o && FLk(b) !== void 0, t[0] = o, t[1] = i, t[2] = a) : a = t[2];
  const c = a;
  let l;
  t[3] !== n.dataFolderName || t[4] !== n.mcpAllowlistSource ? (l = qAr(n.mcpAllowlistSource, n.dataFolderName), t[3] = n.dataFolderName, t[4] = n.mcpAllowlistSource, t[5] = l) : l = t[5];
  const u = `MCP tools that can run automatically. Format: 'server:tool', 'server:*' for all tools from a server, '*:tool' for a tool from any server, or *:* for all tools from all servers${l}`,
    h = n.isMcpAllowlistDisabled;
  let p;
  if (t[6] !== n.mcpAllowlist || t[7] !== c) {
    let b;
    t[9] !== c ? (b = y => !c(y), t[9] = c, t[10] = b) : b = t[10], p = n.mcpAllowlist.filter(b), t[6] = n.mcpAllowlist, t[7] = c, t[8] = p;
  } else p = t[8];
  let g;
  t[11] !== n.isMcpAllowlistDisabled || t[12] !== c || t[13] !== s || t[14] !== r ? (g = b => {
    if (n.isMcpAllowlistDisabled) return;
    const {
      tools: y,
      errors: w
    } = RLk(b);
    w.length > 0 && s.warn(`Invalid MCP allowlist entries removed:
${w.join(`
`)}`), r.setApplicationUserPersistentStorage("composerState", "mcpAllowedTools", E => [...(E ?? []).filter(c), ...y]);
  }, t[11] = n.isMcpAllowlistDisabled, t[12] = c, t[13] = s, t[14] = r, t[15] = g) : g = t[15];
  let f;
  t[16] !== n.isMcpAllowlistDisabled || t[17] !== p || t[18] !== g ? (f = AT("div", {
    className: "glass-euugli glass-h8yej3",
    children: AT(TJn, {
      disabled: h,
      elementName: "server:tool",
      elements: p,
      onChange: g,
      placeholder: "Add MCP tools...",
      showPlaceholderWhenPopulated: !0
    })
  }), t[16] = n.isMcpAllowlistDisabled, t[17] = p, t[18] = g, t[19] = f) : f = t[19];
  let v;
  return t[20] !== u || t[21] !== f ? (v = AT(to.Entry, {
    align: "top",
    description: u,
    id: I3h,
    label: "MCP Allowlist",
    trailingStyle: iDt.fullWidthTrailing,
    children: f
  }), t[20] = u, t[21] = f, t[22] = v) : v = t[22], v;
}
function jLk(e) {
  const t = Dje(6),
    {
      autoRun: n
    } = e,
    i = qi(Co),
    r = qi(pi);
  let s;
  t[0] !== r || t[1] !== i ? (s = a => {
    const {
      domains: c,
      errors: l
    } = DLk(a);
    return l.length > 0 && r.warn(`Invalid domain allowlist entries removed:
${l.join(`
`)}`), i.setApplicationUserPersistentStorage("composerState", "webFetchDomainAllowlist", c), c;
  }, t[0] = r, t[1] = i, t[2] = s) : s = t[2];
  let o;
  return t[3] !== n.webFetchDomainAllowlist || t[4] !== s ? (o = AT(to.Entry, {
    align: "top",
    description: "Domains that Agent can fetch from automatically. Use '*' for all domains, '*.example.com' for wildcard subdomains.",
    label: "Fetch Domain Allowlist",
    trailingStyle: iDt.fullWidthTrailing,
    children: AT("div", {
      className: "glass-euugli glass-h8yej3",
      children: AT(NLk, {
        ariaLabel: "Edit Fetch Domain Allowlist, one domain per line",
        elementName: "domain",
        elements: n.webFetchDomainAllowlist,
        onCommit: s,
        placeholder: `example.com
*.example.com`
      })
    })
  }), t[3] = n.webFetchDomainAllowlist, t[4] = s, t[5] = o) : o = t[5], o;
}
function VLk(e) {
  const t = Dje(16),
    {
      autoRun: n,
      trackSettingChange: i
    } = e,
    r = qi(_n),
    s = _j(r, "agentReadAllowlist") ?? [],
    o = n.sandboxReadAllowlist ?? s,
    {
      isAdminForced: a
    } = Q4h({
      localAllowlist: o,
      adminBoundary: n.settings.adminSandboxReadBoundary,
      adminAllowlist: n.settings.adminSandboxReadAllowlistPaths
    }),
    c = n.sandboxReadAllowlistSource === void 0;
  let l;
  t[0] !== n.dataFolderName || t[1] !== n.sandboxReadAllowlistSource || t[2] !== a ? (l = a ? " (your team's allowlist also applies)" : qAr(n.sandboxReadAllowlistSource ?? "ide", n.dataFolderName), t[0] = n.dataFolderName, t[1] = n.sandboxReadAllowlistSource, t[2] = a, t[3] = l) : l = t[3];
  const h = `File paths and glob patterns agents can read without approval${l}`;
  let p;
  t[4] === Symbol.for("react.memo_cache_sentinel") ? (p = ["read allowlist", "file read allowlist", "path allowlist", "read access"], t[4] = p) : p = t[4];
  const g = !c;
  let f;
  t[5] !== c || t[6] !== r || t[7] !== i ? (f = y => {
    if (!c) return;
    const w = wLk(y);
    Lv(r, "agentReadAllowlist", w), i("read_allowlist_size", "auto_run", w.length);
  }, t[5] = c, t[6] = r, t[7] = i, t[8] = f) : f = t[8];
  let v;
  t[9] !== o || t[10] !== g || t[11] !== f ? (v = AT("div", {
    className: "glass-euugli glass-h8yej3",
    children: AT(TJn, {
      disabled: g,
      elementName: "path pattern",
      elements: o,
      onChange: f,
      placeholder: "Add paths or globs (for example, /tmp/*)",
      showPlaceholderWhenPopulated: !0
    })
  }), t[9] = o, t[10] = g, t[11] = f, t[12] = v) : v = t[12];
  let b;
  return t[13] !== h || t[14] !== v ? (b = AT(to.Entry, {
    align: "top",
    description: h,
    id: VDo,
    label: "Read Allowlist",
    searchAliases: p,
    trailingStyle: iDt.fullWidthTrailing,
    children: v
  }), t[13] = h, t[14] = v, t[15] = b) : b = t[15], b;
}
function qLk(e) {
  const t = Dje(10),
    {
      autoRun: n
    } = e,
    i = qi(Co),
    r = n.settings.isAdminControlled,
    s = `Prevent Agent from automatically running MCP tools${r ? " (controlled by admin)" : ""}`,
    o = n.settings.mcpToolsProtection ?? !0;
  let a;
  t[0] !== r || t[1] !== i ? (a = u => {
    r || i.setApplicationUserPersistentStorage("composerState", h => ({
      ...h,
      yoloMcpToolsDisabled: u
    }));
  }, t[0] = r, t[1] = i, t[2] = a) : a = t[2];
  let c;
  t[3] !== r || t[4] !== o || t[5] !== a ? (c = AT(eM, {
    checked: o,
    disabled: r,
    onCheckedChange: a
  }), t[3] = r, t[4] = o, t[5] = a, t[6] = c) : c = t[6];
  let l;
  return t[7] !== s || t[8] !== c ? (l = AT(to.Entry, {
    description: s,
    id: A3h,
    label: "MCP Tools Protection",
    children: c
  }), t[7] = s, t[8] = c, t[9] = l) : l = t[9], l;
}
I(), mi();
import { c as zLk } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as bLa } from "./react-runtime/react/esm-jsx-runtime-production.js";
var yLa = {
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
function KLk(e) {
  const t = zLk(17),
    {
      label: n,
      description: i,
      expanded: r,
      onExpandedChange: s,
      searchAliases: o
    } = e;
  let a;
  t[0] !== r || t[1] !== s ? (a = () => {
    s(!r);
  }, t[0] = r, t[1] = s, t[2] = a) : a = t[2];
  const c = a,
    l = i == null ? "center" : "top";
  let u;
  t[3] !== c ? (u = v => {
    (v.key === "Enter" || v.key === " ") && (v.preventDefault(), v.stopPropagation(), c());
  }, t[3] = c, t[4] = u) : u = t[4];
  const h = i == null ? yLa.trailingCenter : yLa.trailingTop,
    p = r ? "chevron-up" : "chevron-down";
  let g;
  t[5] !== p ? (g = bLa("span", {
    className: "glass-78zum5 glass-6s0dn4 glass-l56j7k",
    "aria-hidden": "true",
    children: bLa(ki, {
      color: "secondary",
      name: p
    })
  }), t[5] = p, t[6] = g) : g = t[6];
  let f;
  return t[7] !== i || t[8] !== r || t[9] !== n || t[10] !== o || t[11] !== l || t[12] !== u || t[13] !== h || t[14] !== g || t[15] !== c ? (f = bLa(to.Entry, {
    align: l,
    "aria-expanded": r,
    description: i,
    label: n,
    layout: "row",
    onClick: c,
    onKeyDown: u,
    role: "button",
    rootStyle: yLa.row,
    searchAliases: o,
    tabIndex: 0,
    trailingStyle: h,
    children: g
  }), t[7] = i, t[8] = r, t[9] = n, t[10] = o, t[11] = l, t[12] = u, t[13] = h, t[14] = g, t[15] = c, t[16] = f) : f = t[16], f;
}
uP(), Ec(), lo(), Vn();
import { jsx as hK, Fragment as YLk, jsxs as SLa } from "./react-runtime/react/esm-jsx-runtime-production.js";
function XLk({
  isAdminControlled: e,
  sandboxOptionsVisible: t
}) {
  return j4h(e, t);
}
var ZLk = {
  runModeControl: {
    ks0D6T: "glass-1x1rfll",
    $$css: !0
  }
};
function QLk(e) {
  const t = gLa(28),
    {
      autoRun: n,
      trackSettingChange: i,
      hideComputerUseApps: r
    } = e,
    [s, o] = _9m(!1),
    [a, c] = _9m(n.isInAutoMode);
  a !== n.isInAutoMode && (c(n.isInAutoMode), n.isInAutoMode || o(!1));
  const l = ST("sandbox_read_control_portal");
  let u;
  t[0] !== n ? (u = hK(tNk, {
    autoRun: n
  }), t[0] = n, t[1] = u) : u = t[1];
  const h = u;
  let p;
  t[2] !== n || t[3] !== r || t[4] !== i ? (p = hK(BLk, {
    autoRun: n,
    trackSettingChange: i,
    hideComputerUseApps: r
  }), t[2] = n, t[3] = r, t[4] = i, t[5] = p) : p = t[5];
  const g = p;
  let f;
  t[6] !== n ? (f = hK(eNk, {
    autoRun: n
  }), t[6] = n, t[7] = f) : f = t[7];
  let v;
  t[8] === Symbol.for("react.memo_cache_sentinel") ? (v = ["sandbox"], t[8] = v) : v = t[8];
  let b;
  t[9] !== n ? (b = n.isAutoRunEditable ? hK(_1, {
    onValueChange: A => {
      A !== null && ILk(A) && n.setAutoRunMode(A);
    },
    options: iNk(n),
    placement: "bottom-end",
    value: n.displayedMode
  }) : null, t[9] = n, t[10] = b) : b = t[10];
  let y;
  t[11] !== h || t[12] !== f || t[13] !== b ? (y = hK(to.Entry, {
    align: "top",
    description: h,
    id: HDo,
    label: f,
    searchAliases: v,
    trailingStyle: ZLk.runModeControl,
    children: b
  }), t[11] = h, t[12] = f, t[13] = b, t[14] = y) : y = t[14];
  let w;
  t[15] !== n || t[16] !== l || t[17] !== i ? (w = l && !n.isRunEverythingMode ? hK(JLk, {
    autoRun: n,
    trackSettingChange: i
  }) : null, t[15] = n, t[16] = l, t[17] = i, t[18] = w) : w = t[18];
  let E;
  t[19] !== s || t[20] !== n || t[21] !== l || t[22] !== g ? (E = n.isInAutoMode ? SLa(YLk, {
    children: [hK(b9m, {
      autoRun: n
    }), hK(KLk, {
      description: l ? "You can configure Shell, MCP, Fetch, and Read allowlists for Auto mode. However, Auto works well without these." : "You can configure Shell, MCP and Fetch allowlists for Auto mode. However, Auto works well without these.",
      expanded: s,
      label: "Allowlist Options",
      onExpandedChange: o,
      searchAliases: ["allowlist", "shell allowlist", "mcp allowlist", "fetch allowlist", ...(l ? ["read allowlist"] : []), "auto configuration"]
    }), s ? hK(to.Preview, {
      children: hK("div", {
        className: "glass-e0pwq glass-sxj2vf glass-loaips glass-78zum5 glass-dt5ytf glass-v5sl7z glass-1qaq26d glass-exx8yu glass-1jkygx glass-cnij5n glass-1o7kk3e",
        children: g
      })
    }) : null]
  }) : g, t[19] = s, t[20] = n, t[21] = l, t[22] = g, t[23] = E) : E = t[23];
  let x;
  return t[24] !== y || t[25] !== w || t[26] !== E ? (x = hK(Vv, {
    title: "Execution and Approvals",
    children: SLa(to.Root, {
      accessibleLabel: "Execution and Approvals",
      children: [y, w, E]
    })
  }), t[24] = y, t[25] = w, t[26] = E, t[27] = x) : x = t[27], x;
}
function JLk(e) {
  const t = gLa(19),
    {
      autoRun: n,
      trackSettingChange: i
    } = e,
    r = qi(_n),
    s = _j(r, "agentReadBoundary") ?? "system",
    o = n.sandboxReadBoundary ?? s;
  let a;
  t[0] !== n.settings.adminSandboxReadBoundary || t[1] !== o ? (a = Z4h(o, n.settings.adminSandboxReadBoundary), t[0] = n.settings.adminSandboxReadBoundary, t[1] = o, t[2] = a) : a = t[2];
  const {
      boundary: c,
      isAdminForcedWorkspace: l
    } = a,
    u = n.sandboxReadBoundarySource !== void 0,
    h = l || u;
  let p;
  t[3] !== n.dataFolderName || t[4] !== n.sandboxReadBoundarySource || t[5] !== l ? (p = l ? " (controlled by admin)" : qAr(n.sandboxReadBoundarySource ?? "ide", n.dataFolderName), t[3] = n.dataFolderName, t[4] = n.sandboxReadBoundarySource, t[5] = l, t[6] = p) : p = t[6];
  const f = `Control whether agents can read files outside the workspace without approval${p}`;
  let v;
  t[7] === Symbol.for("react.memo_cache_sentinel") ? (v = ["read access", "agent read access", "file read access", "read boundary", "workspace read", "system read"], t[7] = v) : v = t[7];
  let b;
  t[8] !== h || t[9] !== r || t[10] !== i ? (b = E => {
    E !== null && (h || !kLk(E) || (Lv(r, "agentReadBoundary", E), i("file_read_access", "auto_run", E)));
  }, t[8] = h, t[9] = r, t[10] = i, t[11] = b) : b = t[11];
  let y;
  t[12] !== h || t[13] !== c || t[14] !== b ? (y = hK(_1, {
    disabled: h,
    onValueChange: b,
    options: SLk,
    placement: "bottom-end",
    value: c
  }), t[12] = h, t[13] = c, t[14] = b, t[15] = y) : y = t[15];
  let w;
  return t[16] !== f || t[17] !== y ? (w = hK(to.Entry, {
    description: f,
    id: jDo,
    label: "Read Access",
    searchAliases: v,
    children: y
  }), t[16] = f, t[17] = y, t[18] = w) : w = t[18], w;
}
function eNk({
  autoRun: e
}) {
  const {
    settings: t
  } = e;
  return t.isDisabledByAdmin ? "Run Mode Disabled by Team Admin" : t.isAdminControlled ? t.sandboxingControls?.sandboxing === "enabled" && e.sandboxOptionsVisible ? "Run Mode Controlled by Team Admin (Sandbox Enabled)" : "Run Mode Controlled by Team Admin" : e.permissionsFileConstrainsUnrestrictedMode ? `Run Mode (Enforced by ~/${e.dataFolderName ?? ".cursor"}/permissions.json)` : "Run Mode";
}
function tNk(e) {
  const t = gLa(19),
    {
      autoRun: n
    } = e,
    i = qi(zs);
  let r;
  if (t[0] !== n.dataFolderName || t[1] !== n.displayedMode || t[2] !== n.mcpAllowlistSource || t[3] !== n.permissionsFileApprovalModeSource || t[4] !== n.permissionsFileConstrainsUnrestrictedMode || t[5] !== n.settings.isAdminControlled || t[6] !== n.settings.sandboxingControls?.sandboxing || t[7] !== n.terminalAllowlistSource) {
    const u = [n.permissionsFileApprovalModeSource, n.terminalAllowlistSource, n.mcpAllowlistSource].find(nNk);
    e: {
      if (n.settings.isAdminControlled && u !== void 0) {
        r = `Allowlist controls are set by ${fLa(u, n.dataFolderName)}. Dashboard values apply for auto-run fields omitted by that file.`;
        break e;
      }
      if (!n.settings.isAdminControlled && n.permissionsFileConstrainsUnrestrictedMode) {
        r = `Allowlist and approval behavior are set by ${fLa(u ?? "userPermissionsFile", n.dataFolderName)}. Run Everything is disabled while that file defines allowlists or a restrictive approvalMode.`;
        break e;
      }
      if (n.settings.isAdminControlled && n.settings.sandboxingControls?.sandboxing === "disabled") {
        r = "Sandboxing is disabled by your admin.";
        break e;
      }
      let h;
      t[9] !== n.displayedMode ? (h = ELk(n.displayedMode), t[9] = n.displayedMode, t[10] = h) : h = t[10], r = h;
    }
    t[0] = n.dataFolderName, t[1] = n.displayedMode, t[2] = n.mcpAllowlistSource, t[3] = n.permissionsFileApprovalModeSource, t[4] = n.permissionsFileConstrainsUnrestrictedMode, t[5] = n.settings.isAdminControlled, t[6] = n.settings.sandboxingControls?.sandboxing, t[7] = n.terminalAllowlistSource, t[8] = r;
  } else r = t[8];
  const s = r;
  let o;
  t[11] === Symbol.for("react.memo_cache_sentinel") ? (o = hK("span", {
    className: "glass-dj266r glass-1yf7rl7 glass-at24cr glass-j3b58b",
    children: CLk
  }), t[11] = o) : o = t[11];
  let a;
  t[12] !== s ? (a = s.length > 0 ? hK("span", {
    className: "glass-dj266r glass-1yf7rl7 glass-at24cr glass-j3b58b",
    children: s
  }) : null, t[12] = s, t[13] = a) : a = t[13];
  let c;
  t[14] !== i ? (c = hK("span", {
    className: "glass-dj266r glass-1yf7rl7 glass-at24cr glass-j3b58b",
    children: hK("a", {
      className: "glass-1wd3ewq glass-eztc46 glass-7tzsy9 glass-ujl8zx glass-rys4gj glass-1ypdohk glass-1k57tk5 glass-4xl6zf glass-1t137rt glass-9v5kkp glass-1uczgqu glass-8w47nc glass-1hl8ikr",
      href: y9m,
      onClick: u => {
        u.preventDefault(), i.open(y9m, {
          openExternal: !0
        });
      },
      rel: "noopener noreferrer",
      target: "_blank",
      children: "Learn more"
    })
  }), t[14] = i, t[15] = c) : c = t[15];
  let l;
  return t[16] !== a || t[17] !== c ? (l = SLa("span", {
    className: "glass-78zum5 glass-dt5ytf glass-ehausa",
    children: [o, a, c]
  }), t[16] = a, t[17] = c, t[18] = l) : l = t[18], l;
}
function nNk(e) {
  return e !== void 0 && e !== "dashboard" && e !== "ide";
}
function iNk(e) {
  const {
      settings: t,
      modeAvailability: n,
      sandboxOptionsVisible: i
    } = e,
    r = a => {
      switch (a) {
        case Fm.ASK_EVERY_TIME:
          return t.isAdminControlled || t.isDisabledByAdmin;
        case Fm.YOLO:
          return !n.canUseYoloMode;
        case Fm.YOLO_WITH_SANDBOX:
          return !n.canUseSandboxYoloMode;
        case Fm.SMART_AUTO:
          return !n.canUseSmartAutoMode;
        case Fm.SMART_AUTO_WITH_SANDBOX:
          return !n.canUseSandboxSmartAutoMode;
        case Fm.FULL_YOLO:
          return !n.canUseRunEverythingMode;
        default:
          return a;
      }
    },
    s = a => ({
      value: a,
      label: TLk(a, i),
      disabled: r(a)
    }),
    o = [];
  return e.displayedMode === Fm.ASK_EVERY_TIME && o.push(s(Fm.ASK_EVERY_TIME)), XLk({
    isAdminControlled: t.isAdminControlled,
    sandboxOptionsVisible: i
  }) && o.push(s(Fm.YOLO)), i && o.push(s(Fm.YOLO_WITH_SANDBOX)), o.push(s(G4h({
    enableSmartAuto: !t.isAdminControlled || t.enableSmartAuto,
    canUseSmartAutoMode: n.canUseSmartAutoMode,
    canUseSandboxSmartAutoMode: n.canUseSandboxSmartAutoMode
  }) ?? (i ? Fm.SMART_AUTO_WITH_SANDBOX : Fm.SMART_AUTO))), o.push(s(Fm.FULL_YOLO)), o;
}
I(), mi(), Na(), V2(), p9();
import { c as rNk } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as sNk, useState as w9m } from "./react-runtime/react/esm-index-production.js";
I(), mi(), V2();
import { c as C9m } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as oNk } from "./react-runtime/react/esm-index-production.js";
I(), xo(), V2();
var T9m = 5;
function aNk(e) {
  return e === "MIGRATION_RUNNING" || e === "MIGRATION_DONE" || e === "BANNER_DISMISSED";
}
function cNk(e) {
  return e === "TO_STORE" || e === "TO_HOME";
}
function zAr(e) {
  return typeof e == "number" && Number.isInteger(e) && e >= 0;
}
function E9m(e) {
  if (typeof e != "object" || e === null) return;
  const t = e;
  if (!aNk(t.status) || !cNk(t.direction) || typeof t.storeSourceId != "string" || t.status === "MIGRATION_RUNNING" && t.storeSourceId === "" || !zAr(t.startedAtMs) || !zAr(t.copiedCount) || !zAr(t.totalCount) || !zAr(t.attempts)) return;
  const n = typeof t.lastCode == "string" ? t.lastCode : void 0;
  return {
    status: t.status,
    direction: t.direction,
    storeSourceId: t.storeSourceId,
    startedAtMs: t.startedAtMs,
    copiedCount: t.copiedCount,
    totalCount: t.totalCount,
    attempts: t.attempts,
    ...(n !== void 0 ? {
      lastCode: n
    } : {})
  };
}
function lNk(e) {
  return E9m(e)?.status ?? "NO_MIGRATION";
}
var KAr = {
    kind: "hidden"
  },
  uNk = {
    syncEnabled: !1,
    disabledByTeamAdmin: !1
  };
function dNk(e) {
  const {
    bannerRunStartedAtMs: t,
    devForcedOffer: n,
    marker: i,
    pendingRun: r,
    storeAvailable: s,
    storeSourceId: o
  } = e;
  if (r !== void 0) return {
    kind: "progress",
    direction: r.direction,
    doneCount: 0,
    totalCount: 0,
    startedFromBanner: r.fromBanner
  };
  if (!s || o === void 0) return KAr;
  if (i !== void 0) {
    if (i.status !== "MIGRATION_RUNNING") return KAr;
    if (i.storeSourceId === o) return {
      kind: "progress",
      direction: i.direction,
      doneCount: i.copiedCount,
      totalCount: i.totalCount,
      startedFromBanner: t !== void 0 && i.startedAtMs === t
    };
  }
  const a = n ? uNk : e.account;
  return a === void 0 || a.disabledByTeamAdmin || a.syncEnabled ? KAr : {
    kind: "offer"
  };
}
function hNk(e) {
  const {
    marker: t,
    storeSourceId: n
  } = e;
  return t === void 0 || n === void 0 || t.storeSourceId !== n || t.status !== "MIGRATION_RUNNING" ? !1 : t.attempts < T9m;
}
function pNk(e) {
  const {
      direction: t,
      nowMs: n,
      resuming: i,
      storeSourceId: r,
      totalCount: s
    } = e,
    o = i !== void 0 && i.storeSourceId === r && i.direction === t && i.status === "MIGRATION_RUNNING";
  return {
    status: "MIGRATION_RUNNING",
    direction: t,
    storeSourceId: r,
    startedAtMs: o ? i.startedAtMs : n,
    copiedCount: o ? i.copiedCount : 0,
    totalCount: o ? Math.max(i.totalCount, s) : s,
    attempts: (o ? i.attempts : 0) + 1
  };
}
function mNk(e) {
  const {
    nowMs: t,
    previous: n,
    storeSourceId: i
  } = e;
  return n !== void 0 ? {
    ...n,
    status: "BANNER_DISMISSED"
  } : {
    status: "BANNER_DISMISSED",
    direction: "TO_STORE",
    storeSourceId: i ?? "",
    startedAtMs: t,
    copiedCount: 0,
    totalCount: 0,
    attempts: 0
  };
}
function gNk(e, t) {
  const n = qQ(t),
    i = qQ(e);
  if (n === "" || i === n) return;
  const r = `${n}/`;
  if (!i.startsWith(r)) return;
  const s = i.slice(r.length);
  return s === "" || s.split("/").includes("..") ? void 0 : s;
}
function fNk(e) {
  const t = qQ(e),
    n = t.lastIndexOf("/");
  return n <= 0 ? t : t.slice(0, n);
}
function vNk(e) {
  const {
      destinationRoots: t,
      migratedRelativePaths: n,
      servedSkills: i,
      sourceRoots: r
    } = e,
    s = new Map(),
    o = new Map(),
    a = (h, p, g) => {
      for (const f of p) {
        const v = gNk(h, f);
        if (v !== void 0) return g.set(v, (g.get(v) ?? 0) + 1), !0;
      }
      return !1;
    };
  for (const h of i) {
    const p = fNk(h.filePath);
    a(p, t, s) || a(p, r, o);
  }
  let c = 0,
    l = 0,
    u = 0;
  for (const h of n) {
    const p = s.get(h) ?? 0,
      g = o.get(h) ?? 0;
    p + g === 0 ? c++ : p === 0 ? l++ : p + g > 1 && u++;
  }
  return u > 0 ? {
    ok: !1,
    reason: "duplicated",
    count: u
  } : l > 0 ? {
    ok: !1,
    reason: "not-in-destination",
    count: l
  } : c > 0 ? {
    ok: !1,
    reason: "missing",
    count: c
  } : {
    ok: !0
  };
}
var _Nk = `command:${cR}?${encodeURIComponent(JSON.stringify({
    openTab: "chat",
    idToScrollTo: Yir
  }))}`,
  Xme = {
    offerTitle: "Use your skills with Cloud Agents",
    offerDescription: "Sync your local skills to use them with Cloud Agents. Any changes will update automatically.",
    offerAction: "Sync",
    offerDismiss: "Not now",
    progressTitle: e => e === "TO_STORE" ? "Syncing your skills\u2026" : "Moving your skills back to this machine\u2026",
    progressCancel: "Cancel",
    progressDescription: (e, t) => `${e} of ${t}`,
    syncedToastMessage: `Skills synced. Manage setting [here](${_Nk})`,
    notReady: "Cursor can't sync your skills right now. Try again in a moment.",
    ariaLabel: "Use your skills with Cloud Agents"
  },
  rDt = {
    label: "Sync Skills for Cloud Agents",
    description: "Cursor syncs your local skills so they can be used with Cloud Agents. Turn this off to disable syncing.",
    disabledByTeamAdmin: "Disabled by your team admin.",
    disabledByPrivacyMode: "Unavailable under your privacy mode, which keeps your code off Cursor\u2019s servers.",
    storeUnavailable: "Cursor is still starting up. Try again in a moment.",
    migrationRunning: "Moving your skills. This takes a moment.",
    progressLabel: e => e === "TO_STORE" ? "Syncing" : "Restoring"
  };
I(), Sc(), Ov(), gn(), Ct(), we(), Ya(), wi(), Mn(), nt(), Xn(), tr(), sd(), Vn(), ea(), eh(), I(), ii(), Ct(), we(), Ov(), Mn(), nt(), wo(), tH(), Ks();
var bNk = "private_skills_user_store",
  I9m = {
    status: "loading"
  },
  x9m = {
    status: "unavailable"
  };
function yNk(e) {
  return {
    status: "resolved",
    setting: {
      enabled: e.enabled,
      disabledByTeamAdmin: e.disabledByTeamAdmin,
      disabledByPrivacyMode: e.disabledByPrivacyMode
    }
  };
}