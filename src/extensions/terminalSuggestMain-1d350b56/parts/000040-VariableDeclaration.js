var wa = [{
    name: ["-C", "--dir"],
    args: {
      name: "path",
      template: "folders"
    },
    isPersistent: !0,
    description: "Run as if pnpm was started in <path> instead of the current working directory"
  }, {
    name: ["-w", "--workspace-root"],
    args: {
      name: "workspace"
    },
    isPersistent: !0,
    description: "Run as if pnpm was started in the root of the <workspace> instead of the current working directory"
  }, {
    name: ["-h", "--help"],
    isPersistent: !0,
    description: "Output usage information"
  }, {
    name: ["-v", "--version"],
    description: "Show pnpm's version"
  }],
  va = {
    name: "pnpm",
    description: "Fast, disk space efficient package manager",
    args: {
      name: "Scripts",
      filterStrategy: "fuzzy",
      generators: de,
      isVariadic: !0
    },
    filterStrategy: "fuzzy",
    generateSpec: async (e, t) => {
      let {
        script: n,
        postProcess: i
      } = W;
      return i === void 0 ? void 0 : {
        name: "pnpm",
        subcommands: i((await t({
          command: n[0],
          args: n.slice(1)
        })).stdout, e)?.filter(s => s !== null).map(({
          name: s
        }) => s)?.filter(s => ot.has(s)).map(s => ({
          name: s,
          loadSpec: s,
          icon: "fig://icon?type=package"
        }))
      };
    },
    subcommands: qn,
    options: wa
  },
  zn = va;
var ka = {
    name: "node",
    description: "Run the node interpreter",
    args: {
      name: "node script",
      isScript: !0,
      generators: K({
        extensions: ["mjs", "js", "cjs"],
        editFileSuggestions: {
          priority: 76
        }
      })
    },
    options: [{
      name: ["-e", "--eval=..."],
      insertValue: "-e '{cursor}'",
      description: "Evaluate script",
      args: {}
    }, {
      name: "--watch",
      description: "Watch input files"
    }, {
      name: "--watch-path",
      description: "Specify a watch directory or file",
      args: {
        name: "path",
        template: "filepaths"
      },
      isRepeatable: !0
    }, {
      name: "--watch-preserve-output",
      description: "Disable the clearing of the console when watch mode restarts the process",
      dependsOn: ["--watch", "--watch-path"]
    }, {
      name: "--env-file",
      description: "Specify a file containing environment variables",
      args: {
        name: "path",
        template: "filepaths"
      },
      isRepeatable: !0
    }, {
      name: ["-p", "--print"],
      description: "Evaluate script and print result"
    }, {
      name: ["-c", "--check"],
      description: "Syntax check script without executing"
    }, {
      name: ["-v", "--version"],
      description: "Print Node.js version"
    }, {
      name: ["-i", "--interactive"],
      description: "Always enter the REPL even if stdin does not appear to be a terminal"
    }, {
      name: ["-h", "--help"],
      description: "Print node command line options (currently set)"
    }, {
      name: "--inspect",
      requiresSeparator: !0,
      args: {
        name: "[host:]port",
        isOptional: !0
      },
      description: "Activate inspector on host:port (default: 127.0.0.1:9229)"
    }, {
      name: "--preserve-symlinks",
      description: "Follows symlinks to directories when examining source code and templates for translation strings"
    }],
    generateSpec: async (e, t) => {
      if ((await t({
        command: "bash",
        args: ["-c", "isAdonisJsonPresentCommand"]
      })).status === 0) return {
        name: "node",
        subcommands: [{
          name: "ace",
          description: "Run AdonisJS command-line",
          options: [{
            name: ["-h", "--help"],
            description: "Display AdonisJS Ace help"
          }, {
            name: ["-v", "--version"],
            description: "Display AdonisJS version"
          }],
          subcommands: [{
            name: "build",
            description: "Compile project from Typescript to Javascript. Also compiles the frontend assets if using webpack encore",
            options: [{
              name: ["-prod", "--production"],
              description: "Build for production"
            }, {
              name: "--assets",
              description: "Build frontend assets when webpack encore is installed"
            }, {
              name: "--no-assets",
              description: "Disable building assets"
            }, {
              name: "--ignore-ts-errors",
              description: "Ignore typescript errors and complete the build process"
            }, {
              name: "--tsconfig",
              description: "Path to the TypeScript project configuration file",
              args: {
                name: "path",
                description: "Path to tsconfig.json"
              }
            }, {
              name: "--encore-args",
              requiresSeparator: !0,
              insertValue: "--encore-args='{cursor}'",
              description: "CLI options to pass to the encore command line"
            }, {
              name: "--client",
              args: {
                name: "name"
              },
              description: "Select the package manager to decide which lock file to copy to the build folder"
            }]
          }, {
            name: ["configure", "invoke"],
            description: "Configure a given AdonisJS package",
            args: {
              name: "name",
              description: "Name of the package you want to configure"
            },
            subcommands: [{
              name: "@adonisjs/auth",
              description: "Trigger auto configuring auth package"
            }, {
              name: "@adonisjs/shield",
              description: "Trigger auto configuring shield package"
            }, {
              name: "@adonisjs/redis",
              description: "Trigger auto configuring redis package"
            }, {
              name: "@adonisjs/mail",
              description: "Trigger auto configuring mail package"
            }]
          }, {
            name: "repl",
            description: "Start a new REPL session"
          }, {
            name: "serve",
            description: "Start the AdonisJS HTTP server, along with the file watcher. Also starts the webpack dev server when webpack encore is installed",
            options: [{
              name: "--assets",
              description: "Start webpack dev server when encore is installed"
            }, {
              name: "--no-assets",
              description: "Disable webpack dev server"
            }, {
              name: ["-w", "--watch"],
              description: "Watch for file changes and re-start the HTTP server on change"
            }, {
              name: ["-p", "--poll"],
              description: "Detect file changes by polling files instead of listening to filesystem events"
            }, {
              name: "--node-args",
              requiresSeparator: !0,
              insertValue: "--node-args='{cursor}'",
              description: "CLI options to pass to the node command line"
            }, {
              name: "--encore-args",
              requiresSeparator: !0,
              insertValue: "--encore-args='{cursor}'",
              description: "CLI options to pass to the encore command line"
            }]
          }, {
            name: "db:seed",
            description: "Execute database seeder files",
            options: [{
              name: ["-c", "--connection"],
              description: "Define a custom database connection for the seeders",
              args: {
                name: "name"
              }
            }, {
              name: ["-i", "--interactive"],
              description: "Run seeders in interactive mode"
            }, {
              name: ["-f", "--files"],
              args: {
                name: "file",
                isVariadic: !0,
                template: "filepaths"
              },
              description: "Define a custom set of seeders files names to run"
            }]
          }, {
            name: "dump:rcfile",
            description: "Dump contents of .adonisrc.json file along with defaults"
          }, {
            name: "generate:key",
            description: "Generate a new APP_KEY secret"
          }, {
            name: "generate:manifest",
            description: "Generate ace commands manifest file. Manifest file speeds up commands lookup"
          }, {
            name: "list:routes",
            description: "List application routes"
          }, {
            name: "make:command",
            description: "Make a new ace command"
          }, {
            name: "make:controller",
            description: "Make a new HTTP controller",
            args: {
              name: "name",
              description: "Name of the controller class"
            },
            options: [{
              name: ["-r", "--resource"],
              description: "Add resourceful methods to the controller class"
            }, {
              name: ["-e", "--exact"],
              description: "Create the controller with the exact name as provided"
            }]
          }, {
            name: "make:exception",
            description: "Make a new custom exception class"
          }, {
            name: "make:listener",
            description: "Make a new event listener class"
          }, {
            name: "make:mailer",
            description: "Make a new mailer class",
            args: {
              name: "name",
              description: "Mailer class name"
            }
          }, {
            name: "make:middleware",
            description: "Make a new middleware",
            args: {
              name: "name",
              description: "Middleware class name"
            }
          }, {
            name: "make:migration",
            description: "Make a new migration file",
            args: {
              name: "name",
              description: "Name of the migration file"
            },
            options: [{
              name: "--connection",
              description: "The connection flag is used to lookup the directory for the migration file",
              args: {
                name: "name"
              }
            }, {
              name: "--folder",
              description: "Pre-select a migration directory",
              args: {
                name: "name",
                template: "filepaths"
              }
            }, {
              name: "--create",
              description: "Define the table name for creating a new table",
              args: {
                name: "name"
              }
            }, {
              name: "--table",
              description: "Define the table name for altering an existing table",
              args: {
                name: "name"
              }
            }]
          }, {
            name: "make:model",
            description: "Make a new Lucid model",
            args: {
              name: "name",
              description: "Name of the model class"
            },
            options: [{
              name: ["-m", "--migration"],
              description: "Generate the migration for the model"
            }, {
              name: ["-c", "--controller"],
              description: "Generate the controller for the model"
            }]
          }, {
            name: "make:prldfile",
            description: "Make a new preload file",
            subcommands: [{
              name: "events",
              description: "Make events preload file"
            }]
          }, {
            name: "make:provider",
            description: "Make a new provider class"
          }, {
            name: "make:seeder",
            description: "Make a new Seeder file",
            args: {
              name: "name",
              description: "Name of the seeder class"
            }
          }, {
            name: "make:validator",
            description: "Make a new validator",
            args: {
              name: "name",
              description: "Name of the validator class"
            },
            options: [{
              name: ["-e", "--exact"],
              description: "Create the validator with the exact name as provided"
            }]
          }, {
            name: "make:view",
            description: "Make a new view template",
            args: {
              name: "name",
              description: "Name of the view"
            },
            options: [{
              name: ["-e", "--exact"],
              description: "Create the template file with the exact name as provided"
            }]
          }, {
            name: "migration:rollback",
            description: "Rollback migrations to a given batch number",
            options: [{
              name: ["-c", "--connection"],
              description: "Define a custom database connection",
              args: {
                name: "name"
              }
            }, {
              name: "--force",
              description: "Explicitly force to run migrations in production",
              isDangerous: !0
            }, {
              name: "--dry-run",
              description: "Print SQL queries, instead of running the migrations"
            }, {
              name: "--batch",
              args: {
                name: "number",
                description: "Use 0 to rollback to initial state"
              },
              description: "Define custom batch number for rollback"
            }]
          }, {
            name: "migration:run",
            description: "Run pending migrations",
            options: [{
              name: ["-c", "--connection"],
              description: "Define a custom database connection",
              args: {
                name: "name"
              }
            }, {
              name: "--force",
              description: "Explicitly force to run migrations in production",
              isDangerous: !0
            }, {
              name: "--dry-run",
              description: "Print SQL queries, instead of running the migrations"
            }]
          }, {
            name: "migration:status",
            description: "Check migrations current status"
          }]
        }]
      };
    }
  },
  Un = ka;
var j = {
    name: "version",
    description: "Node version",
    suggestions: [{
      name: "node",
      description: "The latest version of node"
    }, {
      name: "iojs",
      description: "The latest version of io.js"
    }, {
      name: "system",
      description: "System-installed version of node"
    }]
  },
  xa = {
    name: "command",
    isVariadic: !0
  },
  Ta = {
    name: "args",
    isVariadic: !0
  },
  Gn = {
    name: "name"
  },
  Sa = {
    name: "LTS name"
  },
  Ia = {
    name: "color codes",
    description: 'Using format "yMeBg"'
  },
  st = {
    name: "--no-colors",
    description: "Suppress colored output"
  },
  Aa = {
    name: "--no-alias",
    description: "Suppress `nvm alias` output"
  },
  Oe = {
    name: "--silent",
    description: "Silences stdout/stderr output"
  },
  he = {
    name: "--lts",
    description: "Uses automatic LTS (long-term support) alias `lts/*`, if available"
  },
  me = {
    name: "--lts",
    description: "Uses automatic alias for provided LTS line, if available",
    args: Sa
  },
  Ea = {
    name: "nvm",
    description: "Node Package Manager",
    subcommands: [{
      name: "install",
      description: "Download and install a <version>. Uses .nvmrc if available and version is omitted",
      args: {
        ...j,
        isOptional: !0
      },
      options: [{
        name: "-s",
        description: "Skip binary download, install from source only"
      }, {
        name: "--reinstall-packages-from",
        description: "When installing, reinstall packages installed in <version>",
        args: j
      }, {
        ...he,
        description: "When installing, only select from LTS (long-term support) versions"
      }, {
        ...me,
        description: "When installing, only select from versions for a specific LTS line"
      }, {
        name: "--skip-default-packages",
        description: "When installing, skip the default-packages file if it exists"
      }, {
        name: "--latest-npm",
        description: "After installing, attempt to upgrade to the latest working npm on the given node version"
      }, {
        name: "--no-progress",
        description: "Disable the progress bar on any downloads"
      }, {
        name: "--alias",
        description: "After installing, set the alias specified to the version specified. (same as: nvm alias <name> <version>)",
        args: Gn
      }, {
        name: "--default",
        description: "After installing, set default alias to the version specified. (same as: nvm alias default <version>)"
      }]
    }, {
      name: "uninstall",
      description: "Uninstall a version",
      args: j,
      options: [{
        ...he,
        description: "Uninstall using automatic LTS (long-term support) alias `lts/*`, if available"
      }, {
        ...me,
        description: "Uninstall using automatic alias for provided LTS line, if available"
      }]
    }, {
      name: "use",
      description: "Modify PATH to use <version>. Uses .nvmrc if available and version is omitted",
      args: {
        ...j,
        isOptional: !0
      },
      options: [Oe, he, me]
    }, {
      name: "exec",
      description: "Run <command> on <version>. Uses .nvmrc if available and version is omitted",
      args: [{
        ...j,
        isOptional: !0
      }, xa],
      options: [Oe, he, me]
    }, {
      name: "run",
      description: "Run `node` on <version> with <args> as arguments. Uses .nvmrc if available and version is omitted",
      args: [{
        ...j,
        isOptional: !0
      }, Ta],
      options: [Oe, he, me]
    }, {
      name: "current",
      description: "Display currently activated version of Node"
    }, {
      name: "ls",
      description: "List installed versions, matching a given <version> if provided",
      args: j,
      options: [st, Aa]
    }, {
      name: "ls-remote",
      description: "List remote versions available for install, matching a given <version> if provided",
      args: j,
      options: [{
        ...he,
        description: "When listing, only show LTS (long-term support) versions"
      }, {
        ...me,
        description: "When listing, only show versions for a specific LTS line"
      }, st]
    }, {
      name: "version",
      description: "Resolve the given description to a single local version",
      args: j
    }, {
      name: "version-remote",
      description: "Resolve the given description to a single remote version",
      args: j,
      options: [{
        ...he,
        description: "When listing, only show LTS (long-term support) versions"
      }, {
        ...me,
        description: "When listing, only show versions for a specific LTS line"
      }]
    }, {
      name: "deactivate",
      description: "Undo effects of `nvm` on current shell",
      options: [Oe]
    }, {
      name: "alias",
      description: "Show all aliases beginning with <pattern> or Set an alias named <name> pointing to <version>",
      args: [{
        name: "pattern or name",
        description: "Pattern or name"
      }, {
        name: "version",
        isOptional: !0
      }]
    }, {
      name: "unalias",
      description: "Deletes the alias named <name>",
      args: Gn
    }, {
      name: "install-latest-npm",
      description: "Attempt to upgrade to the latest working `npm` on the current node version"
    }, {
      name: "reinstall-packages",
      description: "Reinstall global `npm` packages contained in <version> to current version",
      args: j
    }, {
      name: "unload",
      description: "Unload `nvm` from shell"
    }, {
      name: "which",
      description: "Display path to installed node version. Uses .nvmrc if available and version is omitted",
      args: {
        ...j,
        isOptional: !0
      },
      subcommands: [{
        name: "current"
      }],
      options: [{
        ...Oe,
        description: "Silences stdout/stderr output when a version is omitted"
      }]
    }, {
      name: "cache",
      args: {
        suggestions: [{
          name: "dir",
          description: "Display path to the cache directory for nvm",
          type: "subcommand"
        }, {
          name: "clear",
          description: "Empty cache directory for nvm",
          type: "subcommand"
        }]
      }
    }, {
      name: "set-colors",
      description: 'Set five text colors using format "yMeBg". Available when supported',
      args: Ia
    }],
    options: [{
      name: "--help",
      description: "Show help page"
    }, {
      name: "--version",
      description: "Print out the installed version of nvm"
    }, st]
  },
  jn = Ea;
var lt = D(require("fs/promises")),
  _ = D(require("vscode"));
var Hn = D(require("os"));
function z() {
  return Hn.platform() === "win32";
}
var Wn = D(require("fs/promises"));
function Bn(e, t) {
  return z() ? Pa(t).find(i => e.endsWith(i)) !== void 0 : Oa(e);
}
async function Oa(e) {
  try {
    return ((await Wn.stat(e)).mode & 64) !== 0;
  } catch {
    return !1;
  }
}
function Pa(e) {
  let t = Da,
    n = new Set();
  if (e) for (let [i, o] of Object.entries(e)) o === !0 ? t.push(i) : n.add(i);
  return Array.from(new Set(t)).filter(i => !n.has(i));
}
var Da = [".exe", ".bat", ".cmd", ".com", ".msi", ".ps1", ".vbs", ".js", ".jar", ".py", ".rb", ".pl", ".sh"];
var Vn = D(require("vscode"));
function Ue(e, t, n) {
  let i = e.fsPath;
  return t === "\\" && i.match(/^[a-zA-Z]:\\/) && (i = `${i[0].toUpperCase()}:${i.slice(2)}`), n === Vn.TerminalCompletionItemKind.Folder && (i.endsWith(t) || (i += t)), i;
}
var $n = D(require("fs")),
  Xn = D(require("path")),
  Ge = z(),
  je = class {
    constructor() {
      this._disposables = [];
      Ge && (this._cachedWindowsExeExtensions = _.workspace.getConfiguration("terminal.integrated.suggest").get("windowsExecutableExtensions"), this._disposables.push(_.workspace.onDidChangeConfiguration(t => {
        t.affectsConfiguration("terminal.integrated.suggest.windowsExecutableExtensions") && (this._cachedWindowsExeExtensions = _.workspace.getConfiguration("terminal.integrated.suggest").get("windowsExecutableExtensions"), this._cachedExes = void 0);
      })));
    }
    dispose() {
      for (let t of this._disposables) t.dispose();
    }
    refresh() {
      this._cachedExes = void 0, this._cachedPathValue = void 0;
    }
    async getExecutablesInPath(t = process.env) {
      let n;
      if (Ge) {
        let c = Object.keys(t).find(d => d.toLowerCase() === "path");
        c && (n = t[c]);
      } else n = t.PATH;
      if (n === void 0) return;
      if (this._cachedExes && this._cachedPathValue === n) return this._cachedExes;
      let i = n.split(Ge ? ";" : ":"),
        o = Ge ? "\\" : "/",
        a = [],
        s = new Set();
      for (let c of i) a.push(this._getFilesInPath(c, o, s));
      let r = new Set(),
        l = await Promise.all(a);
      for (let c of l) if (c) for (let d of c) r.add(d);
      return this._cachedPathValue = n, this._cachedExes = {
        completionResources: r,
        labels: s
      }, this._cachedExes;
    }
    async _getFilesInPath(t, n, i) {
      try {
        if (!(await lt.stat(t).then(l => l.isDirectory()).catch(() => !1))) return;
        let a = new Set(),
          s = _.Uri.file(t),
          r = await _.workspace.fs.readDirectory(s);
        for (let [l, c] of r) {
          let d = Ue(_.Uri.joinPath(s, l), n);
          !i.has(l) && c !== _.FileType.Unknown && c !== _.FileType.Directory && (await Bn(d, this._cachedWindowsExeExtensions)) && (a.add({
            label: l,
            documentation: d,
            kind: _.TerminalCompletionItemKind.Method
          }), i.add(l));
        }
        return a;
      } catch {
        return;
      }
    }
  };
async function Kn(e, t, n) {
  let i = new Set(),
    o = t.PATH;
  o && o.split(Xn.delimiter).forEach(s => i.add(s));
  let a = new Set();
  for (let s of i) try {
    if (a.has(s) || !(await lt.stat(s)).isDirectory()) continue;
    let l = $n.watch(s, {
      persistent: !1
    }, () => {
      n && n.refresh();
    });
    a.add(s), e.subscriptions.push(new _.Disposable(() => {
      try {
        l.close(), a.delete(s);
      } catch {}
    }));
  } catch {}
}
var ye = D(require("vscode"));
var Yn = D(require("vscode")),
  Pe = require("node:child_process");
async function Ca(e, t, n) {
  return new Promise((i, o) => {
    let a = (0, Pe.spawn)(e, t, n),
      s = "";
    a.stdout.on("data", r => {
      s += r;
    }), a.on("close", r => {
      r !== 0 ? o(new Error(`process exited with code ${r}`)) : i(s);
    });
  });
}
async function Zn(e, t, n) {
  return new Promise((i, o) => {
    let a = [],
      s = [],
      r = (0, Pe.spawn)(e, t, n);
    r.stdout.on("data", l => a.push(l)), r.stderr.on("data", l => s.push(l)), r.on("error", l => o(l)), r.on("close", l => {
      i({
        stdout: a.join(""),
        stderr: s.join(""),
        exitCode: l ?? -1
      });
    });
  });
}
async function ie(e, t) {
  return new Promise((n, i) => {
    (0, Pe.exec)(e, t, (o, a) => {
      o ? i(o) : n(a);
    });
  });
}
async function be(e, t, n, i) {
  let o = await Ca(e, t, i),
    a = [];
  for (let s of o.split(`
`)) {
    let r = s.match(n);
    if (!r?.groups) continue;
    let l = "",
      c = r.groups.resolved.indexOf(" ");
    c === -1 && (c = r.groups.resolved.length), l = r.groups.resolved.substring(0, c), a.push({
      label: {
        label: r.groups.alias,
        description: r.groups.resolved
      },
      detail: r.groups.resolved,
      kind: Yn.TerminalCompletionItemKind.Alias,
      definitionCommand: l
    });
  }
  return a;
}
async function Jn(e, t) {
  return [...(await Ra(e)), ...(await Na(e, "compgen -b", t))];
}
async function Ra(e) {
  let t = process.platform === "darwin" ? ["-icl", "alias"] : ["-ic", "alias"];
  return be("bash", t, /^alias (?<alias>[a-zA-Z0-9\.:-]+)='(?<resolved>.+)'$/, e);
}
async function Na(e, t, n) {
  let i = await ie(t, e),
    o = r => r && !n?.has(r),
    a = i.split(`
`).filter(o),
    s = [];
  a.find(r => r === ".") && s.push({
    label: ".",
    detail: "Source a file in the current shell",
    kind: ye.TerminalCompletionItemKind.Method
  });
  for (let r of a) if (typeof r == "string") try {
    let c = (await ie(`help ${r}`, e))?.trim()?.split(`
`),
      d = c.splice(1).map(b => b.trim()).join(""),
      m = c?.[0]?.split(" ").slice(1).join(" ").trim(),
      {
        detail: g,
        documentation: f,
        description: u
      } = La(d, m);
    s.push({
      label: {
        label: r,
        description: u
      },
      detail: g,
      documentation: new ye.MarkdownString(f),
      kind: ye.TerminalCompletionItemKind.Method
    });
  } catch (l) {
    console.log(`Error getting info for ${l}`), s.push({
      label: r,
      kind: ye.TerminalCompletionItemKind.Method
    });
  }
  return s;
}
function La(e, t) {
  let n,
    i = "";
  return e && (e = (a => a.split(". ")[0] + ".")(e), n = t, i = e), {
    detail: n,
    documentation: i,
    description: e
  };
}
var we = D(require("vscode"));