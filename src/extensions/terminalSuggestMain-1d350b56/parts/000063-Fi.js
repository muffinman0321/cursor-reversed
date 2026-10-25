async function Fi(e, t, n, i, o, a, s, r, l, c, d) {
  let m = {
    filesRequested: !1,
    foldersRequested: !1,
    hasCurrentArg: !1,
    items: []
  };
  for (let g of e) {
    let f = Dt(g);
    if (f) for (let u of f) {
      let b = z() ? n.find(p => (typeof p.label == "string" ? p.label : p.label.label).match(new RegExp(`${u}(\\.[^ ]+)?$`))) : n.find(p => (typeof p.label == "string" ? p.label : p.label.label) === u);
      if (!b || d && d.isCancellationRequested) continue;
      if (o === 0) {
        if (b.kind !== Q.TerminalCompletionItemKind.Alias) {
          let p = Es(g);
          m.items.push(ke(t.cursorPosition, i, {
            label: {
              label: u,
              description: p
            },
            kind: Q.TerminalCompletionItemKind.Method
          }, p, b.detail));
        }
        continue;
      }
      let y = z() ? n.filter(p => u === Pt(p.definitionCommand ?? (typeof p.label == "string" ? p.label : p.label.label))) : n.filter(p => u === (p.definitionCommand ?? (typeof p.label == "string" ? p.label : p.label.label)));
      if (!(z() ? y.some(p => l.startsWith(`${Pt(typeof p.label == "string" ? p.label : p.label.label)} `)) : y.some(p => l.startsWith(`${typeof p.label == "string" ? p.label : p.label.label} `)))) continue;
      let k = b.definitionCommand ? Ze.find(p => p.name === b.definitionCommand) : g;
      if (!k) continue;
      let w = await Ss(k, t, i, a, s, r, c, d);
      m.hasCurrentArg ||= !!w?.hasCurrentArg, w && (m.filesRequested ||= w.filesRequested, m.foldersRequested ||= w.foldersRequested, m.fileExtensions ||= w.fileExtensions, w.items && m.items.push(...w.items));
    }
  }
  return m;
}
async function Ss(e, t, n, i, o, a, s, r) {
  let l = !1,
    c = !1,
    d,
    m = xi(t.commandLine, {}, t.cursorPosition);
  if (!m || !i) return;
  let g = {
      environmentVariables: o,
      currentWorkingDirectory: i.fsPath,
      sshPrefix: "",
      currentProcess: a
    },
    f = await Ni(m, g, e, s),
    u = [],
    b = await Is(m, f, n, t, i, o, u, s);
  if (!r?.isCancellationRequested) return b && (l = b.filesRequested, c = b.foldersRequested, d = b.fileExtensions), {
    filesRequested: l,
    foldersRequested: c,
    fileExtensions: d,
    hasCurrentArg: !!f.currentArg,
    items: u
  };
}
async function Is(e, t, n, i, o, a, s, r) {
  let l = !1,
    c = !1,
    d,
    m = async (g, f, u) => {
      if (f === Q.TerminalCompletionItemKind.Argument && u?.currentArg?.generators) {
        let k = u.currentArg.generators,
          p = {
            figState: {
              buffer: i.commandLine,
              cursorLocation: i.cursorPosition,
              cwd: o?.fsPath ?? null,
              processUserIsIn: null,
              sshContextString: null,
              aliases: {},
              environmentVariables: a,
              shellContext: {
                currentWorkingDirectory: o?.fsPath,
                environmentVariables: As(a)
              }
            },
            parserResult: u,
            generatorStates: [],
            command: e,
            visibleState: "hidden_until_keypress",
            lastInsertedSuggestion: null,
            justInserted: !1,
            selectedIndex: 0,
            suggestions: [],
            hasChangedIndex: !1,
            historyModeEnabled: !1,
            fuzzySearchEnabled: !1,
            userFuzzySearchEnabled: !1
          },
          I = Mi(p, r).triggerGenerators(u, r);
        for (let x of I) for (let T of (await x?.request) ?? []) {
          if (T.type === "file" && (l = !0, c = !0, d = T._internal?.fileExtensions), T.type === "folder" && (c = !0), !T.name) continue;
          let F = Dt(T);
          if (F) for (let Ki of F) s.push(ke(i.cursorPosition, n, {
            label: Ki
          }, void 0, typeof T == "string" ? T : T.description, f));
        }
        for (let x of k) if (x.template) {
          let T = Array.isArray(x.template) ? x.template : [x.template];
          for (let F of T) F === "filepaths" ? l = !0 : F === "folders" && (c = !0);
        }
      }
      if (!g) return {
        filesRequested: l,
        foldersRequested: c
      };
      let b = f === Q.TerminalCompletionItemKind.Flag ? u?.passedOptions.map(k => k.name).flat() : void 0;
      function y(k, w) {
        if (b?.includes(k)) return;
        let p = f,
          O = u?.annotations.at(-1)?.type;
        O === "subcommand_arg" ? typeof w == "object" && "args" in w && Ye(w.args ?? []).length > 0 && (p = Q.TerminalCompletionItemKind.Option) : O === "option_arg" && (p = Q.TerminalCompletionItemKind.OptionValue);
        let I;
        if (typeof w == "object" && "args" in w) {
          let x = Ye(w.args);
          x.every(T => !!T?.name) && x.length > 0 && (I = " " + x.map(T => {
            let F = `<${T.name}>`;
            return T?.isOptional && (F = `[${F}]`), F;
          }).join(" "));
        }
        s.push(ke(i.cursorPosition, n, {
          label: I ? {
            label: k,
            detail: I
          } : k
        }, void 0, typeof w == "string" ? w : w.description, p));
      }
      if (Array.isArray(g)) for (let k of g) {
        let w = Dt(k);
        if (w?.length) for (let p of w) y(p, k);
      } else for (let [k, w] of Object.entries(g)) y(k, w);
    };
  return t.suggestionFlags & 4 && (await m(t.currentArg?.suggestions, Q.TerminalCompletionItemKind.Argument, t)), t.suggestionFlags & 1 && (await m(t.completionObj.subcommands, Q.TerminalCompletionItemKind.Method)), t.suggestionFlags & 2 && (await m(t.completionObj.options, Q.TerminalCompletionItemKind.Flag, t)), {
    filesRequested: l,
    foldersRequested: c,
    fileExtensions: d
  };
}
function As(e) {
  return Object.entries(e).map(([t, n]) => ({
    key: t,
    value: n
  }));
}
function Es(e) {
  return "description" in e ? e.description ?? "" : "";
}
function Dt(e) {
  if (typeof e == "string") return [e];
  if (typeof e.name == "string") return [e.name];
  if (!(!Array.isArray(e.name) || e.name.length === 0)) return e.name;
}
var qi = e => e.replace(/\r\n/g, `
`).replace(/\x1b\[\?25h/g, "").replace(/^\n+/, "").replace(/\n+$/, ""),
  Ct = async (e, t = z() ? 2e4 : 5e3) => {
    let n = [e.command, ...e.args].join(" ");
    try {
      console.debug(`About to run shell command '${n}'`);
      let i = await di(Math.max(t, e.timeout ?? 0), Zn(e.command, e.args, {
          env: e.env,
          cwd: e.cwd,
          timeout: e.timeout
        })),
        o = qi(i.stdout),
        a = qi(i.stderr);
      return i.exitCode !== 0 && console.warn(`Command ${n} exited with exit code ${i.exitCode}: ${a}`), {
        status: i.exitCode,
        stdout: o,
        stderr: a
      };
    } catch (i) {
      throw console.error(`Error running shell command '${n}'`, {
        err: i
      }), i;
    }
  },
  zi = e => Ct(e);
function Ui(e, t) {
  return new Promise(n => setTimeout(() => n(t), e));
}
var Gi = [{
    name: "--cli-data-dir",
    description: "Directory where CLI metadata should be stored",
    isRepeatable: !0,
    args: {
      name: "cli_data_dir",
      isOptional: !0
    }
  }, {
    name: "--log-to-file",
    description: "Log to a file in addition to stdout. Used when running as a service",
    hidden: !0,
    isRepeatable: !0,
    args: {
      name: "log_to_file",
      isOptional: !0,
      template: "filepaths"
    }
  }, {
    name: "--log",
    description: "Log level to use",
    isRepeatable: !0,
    args: {
      name: "log",
      isOptional: !0,
      suggestions: ["trace", "debug", "info", "warn", "error", "critical", "off"]
    }
  }, {
    name: "--telemetry-level",
    description: "Sets the initial telemetry level",
    hidden: !0,
    isRepeatable: !0,
    args: {
      name: "telemetry_level",
      isOptional: !0,
      suggestions: ["off", "crash", "error", "all"]
    }
  }, {
    name: "--verbose",
    description: "Print verbose output (implies --wait)"
  }, {
    name: "--disable-telemetry",
    description: "Disable telemetry for the current command, even if it was previously accepted as part of the license prompt or specified in '--telemetry-level'"
  }, {
    name: ["-h", "--help"],
    description: "Print help"
  }],
  Os = {
    ...fe,
    name: "code-tunnel",
    description: "Create a tunnel that's accessible on vscode.dev from anywhere.",
    subcommands: [...Se, Te],
    options: [...oe, ...ae("code-tunnel"), ...se("code-tunnel"), ...S, ...xe]
  },
  Je = Os;
var Ps = {
    ...Je,
    name: "code-tunnel-insiders",
    description: "Create a tunnel that's accessible on vscode.dev from anywhere, with insider features.",
    subcommands: [...Se, Te],
    options: [...oe, ...ae("code-tunnel-insiders"), ...se("code-tunnel-insiders"), ...S, ...xe, ...Gi]
  },
  ji = Ps;
var ht = (a => (a.Bash = "bash", a.Fish = "fish", a.Zsh = "zsh", a.PowerShell = "pwsh", a.Python = "python", a))(ht || {}),
  Nt = z(),
  Hi = new Map(),
  Rt = new Map(),
  Qe,
  Ze = [Mt, Ft, fe, Je, ji, qt, zt, ...Object.values(rt)],
  Ds = new Map([["bash", Jn], ["zsh", ii], ["fish", ei], ["pwsh", ti]]);
async function Cs(e, t) {
  let n = Hi.get(e);
  if (n) return n;
  if (!e) return;
  let i = Rt.get(e);
  if (i) return i;
  let o = (async () => {
    try {
      let a = {
          encoding: "utf-8",
          shell: e
        },
        r = (await Ds.get(e)?.(a, t))?.map(l => typeof l == "string" ? {
          label: l
        } : l);
      return Hi.set(e, r), r;
    } catch (a) {
      console.error("Error fetching builtin commands:", a);
      return;
    } finally {
      Rt.delete(e);
    }
  })();
  return Rt.set(e, o), o;
}
async function Rs(e) {
  Qe = new je(), e.subscriptions.push(Qe);
  let t = process.env;
  e.subscriptions.push(X.window.registerTerminalCompletionProvider({
    id: "terminal-suggest",
    async provideTerminalCompletions(n, i, o) {
      if (t = n.shellIntegration?.env?.value ?? process.env, o.isCancellationRequested) {
        console.debug("#terminalCompletions token cancellation requested");
        return;
      }
      let a = "shell" in n.state ? n.state.shell : void 0,
        s = Ms(a);
      if (!s) {
        console.debug("#terminalCompletions No shell type found for terminal");
        return;
      }
      let r = await Qe.getExecutablesInPath(n.shellIntegration?.env?.value),
        l = (await Cs(s, r?.labels)) ?? [];
      if (!r?.completionResources) {
        console.debug("#terminalCompletions No commands found in path");
        return;
      }
      let c = [...l, ...r.completionResources],
        d = Ns(i.commandLine, i.cursorPosition),
        m = Nt ? "\\" : "/",
        g = si(i, s),
        f = await Promise.race([$i(Ze, i, c, d, g, n.shellIntegration?.cwd, _s(t), n.name, o), Ui(300, void 0)]);
      if (f) {
        if (n.shellIntegration?.env) {
          let u = f.items.find(b => b.label === "~");
          u && n.shellIntegration.env?.value?.HOME && (u.documentation = Ue(X.Uri.file(n.shellIntegration.env.value.HOME), m, X.TerminalCompletionItemKind.Folder), u.kind = X.TerminalCompletionItemKind.Folder);
        }
        return f.cwd && (f.filesRequested || f.foldersRequested) ? new X.TerminalCompletionList(f.items, {
          filesRequested: f.filesRequested,
          foldersRequested: f.foldersRequested,
          fileExtensions: f.fileExtensions,
          cwd: f.cwd,
          env: n.shellIntegration?.env?.value
        }) : f.items;
      }
    }
  }, "/", "\\")), await Kn(e, t, Qe);
}
async function Vi(e, t) {
  if (t) try {
    let n;
    Nt ? (n = e.lastIndexOf("\\"), n === -1 && (n = e.lastIndexOf("/"))) : n = e.lastIndexOf("/");
    let i = n === -1 ? "" : e.slice(0, n),
      o = Bi.resolve(t?.fsPath, i);
    if ((await Wi.stat(o)).isDirectory()) return t.with({
      path: o
    });
  } catch {}
}
function Ns(e, t) {
  if (e.trim() === "" || t < e.length && /\S/.test(e[t])) return "";
  let i = e.slice(0, t).match(/(\S+)\s*$/);
  return i ? i[0] : "";
}
function Ye(e) {
  return Array.isArray(e) ? e : [e];
}
async function $i(e, t, n, i, o, a, s, r, l, c) {
  let d = [],
    m = !1,
    g = !1,
    f = !1,
    u,
    b = t.commandLine.slice(0, t.cursorPosition + 1);
  if (Nt) {
    let w = b.indexOf(" "),
      p = w === -1 ? b.length : w,
      O = b.lastIndexOf(".", p);
    O > 0 && (b = b.substring(0, O) + b.substring(w));
  }
  let y = await Fi(e, t, n, i, o, a, s, r, b, c ?? {
    executeCommand: zi,
    executeCommandTimeout: Ct
  }, l);
  if (y && (f ||= y.hasCurrentArg, m ||= y.filesRequested, g ||= y.foldersRequested, u = y.fileExtensions, y.items && d.push(...y.items)), o === 0) {
    let w = new Set(d.map(p => typeof p.label == "string" ? p.label : p.label.label));
    for (let p of n) {
      let O = typeof p.label == "string" ? p.label : p.label.label;
      if (!w.has(O)) d.push(ke(t.cursorPosition, i, p, p.detail, p.documentation, X.TerminalCompletionItemKind.Method)), w.add(O);else {
        let I = d.find(T => (typeof T.label == "string" ? T.label : T.label.label) === O);
        if (!I) continue;
        let x = Ls(I, p);
        x && (x.kind = X.TerminalCompletionItemKind.Method, d.splice(d.indexOf(I), 1, x));
      }
    }
    m = !0, g = !0;
  } else !d.length && !m && !g && !f && t.allowFallbackCompletions && (m = !0, g = !0);
  let k;
  return a && (m || g) && (k = await Vi(i, a)), {
    items: d,
    filesRequested: m,
    foldersRequested: g,
    fileExtensions: u,
    cwd: k
  };
}
function Ls(e, t) {
  let n = typeof t.label == "object" && t.label.detail !== void 0 ? 1 : 0;
  if (n += typeof t.label == "object" && t.label.description !== void 0 ? 2 : 0, n += t.documentation ? typeof t.documentation == "string" ? 2 : 3 : 0, n > 0 && (n -= typeof e.label == "object" && e.label.detail !== void 0 ? 1 : 0, n -= typeof e.label == "object" && e.label.description !== void 0 ? 2 : 0, n -= e.documentation ? typeof e.documentation == "string" ? 2 : 3 : 0, n >= 0)) return {
    ...t,
    replacementIndex: e.replacementIndex,
    replacementLength: e.replacementLength
  };
}
function _s(e) {
  let t = {};
  for (let [n, i] of Object.entries(e ?? process.env)) typeof i == "string" && (t[n] = i);
  return e || Xi(t), t;
}
function Ms(e) {
  switch (e) {
    case "bash":
      return "bash";
    case "zsh":
      return "zsh";
    case "pwsh":
      return "pwsh";
    case "fish":
      return "fish";
    case "python":
      return "python";
    default:
      return;
  }
}
function Xi(e, ...t) {
  let n = t.reduce((a, s) => (a[s] = !0, a), {}),
    i = [/^ELECTRON_.$/, /^VSCODE_(?!(PORTABLE|SHELL_LOGIN|ENV_REPLACE|ENV_APPEND|ENV_PREPEND)).$/, /^SNAP(|_.*)$/, /^GDK_PIXBUF_.$/];
  Object.keys(e).filter(a => !n[a]).forEach(a => {
    for (let s = 0; s < i.length; s++) if (a.search(i[s]) !== -1) {
      delete e[a];
      break;
    }
  });
}
0 && (module.exports = {
  TerminalShellType,
  activate,
  asArray,
  availableSpecs,
  getCompletionItemsFromSpecs,
  resolveCwdFromPrefix,
  sanitizeProcessEnvironment
});