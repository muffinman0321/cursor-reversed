var Yi = Object.create;
var Re = Object.defineProperty;
var Zi = Object.getOwnPropertyDescriptor;
var Ji = Object.getOwnPropertyNames;
var Qi = Object.getPrototypeOf,
  eo = Object.prototype.hasOwnProperty;
var Lt = (e, t) => {
    for (var n in t) Re(e, n, {
      get: t[n],
      enumerable: !0
    });
  },
  _t = (e, t, n, i) => {
    if (t && typeof t == "object" || typeof t == "function") for (let o of Ji(t)) !eo.call(e, o) && o !== n && Re(e, o, {
      get: () => t[o],
      enumerable: !(i = Zi(t, o)) || i.enumerable
    });
    return e;
  };
var D = (e, t, n) => (n = e != null ? Yi(Qi(e)) : {}, _t(t || !e || !e.__esModule ? Re(n, "default", {
    value: e,
    enumerable: !0
  }) : n, e)),
  to = e => _t(Re({}, "__esModule", {
    value: !0
  }), e);
var Fs = {};
Lt(Fs, {
  TerminalShellType: () => ht,
  activate: () => Rs,
  asArray: () => Ye,
  availableSpecs: () => Ze,
  getCompletionItemsFromSpecs: () => $i,
  resolveCwdFromPrefix: () => Vi,
  sanitizeProcessEnvironment: () => Xi
});
module.exports = to(Fs);
var Wi = D(require("fs/promises")),
  Bi = D(require("path")),
  X = D(require("vscode"));
var no = {
    name: "cd",
    description: "Change the shell working directory",
    args: {
      name: "folder",
      template: "folders",
      suggestions: [{
        name: "-",
        description: "Switch to the last used folder",
        hidden: !0
      }]
    }
  },
  Mt = no;
function K(e) {
  return {
    custom: async (t, n, i) => [{
      type: "file",
      _internal: {
        fileExtensions: e.extensions || []
      }
    }, {
      type: "folder"
    }],
    trigger: (t, n) => !0,
    getQueryTerm: t => t
  };
}
var oe = [{
    name: "-",
    description: "Read from stdin (e.g. 'ps aux | grep code | code -')"
  }, {
    name: ["-d", "--diff"],
    description: "Compare two files with each other",
    args: [{
      name: "file",
      template: "filepaths"
    }, {
      name: "file",
      template: "filepaths"
    }]
  }, {
    name: ["-m", "--merge"],
    description: "Perform a three-way merge by providing paths for two modified versions of a file, the common origin of both modified versions and the output file to save merge results",
    args: [{
      name: "path1",
      template: "filepaths"
    }, {
      name: "path2",
      template: "filepaths"
    }, {
      name: "base",
      template: "filepaths"
    }, {
      name: "result",
      template: "filepaths"
    }]
  }, {
    name: ["-a", "--add"],
    description: "Add folder(s) to the last active window",
    args: {
      name: "folder",
      template: "folders",
      isVariadic: !0
    }
  }, {
    name: ["-g", "--goto"],
    description: "Open a file at the path on the specified line and character position",
    args: {
      name: "file:line[:character]",
      template: "filepaths"
    }
  }, {
    name: ["-n", "--new-window"],
    description: "Force to open a new window"
  }, {
    name: ["-r", "--reuse-window"],
    description: "Force to open a file or folder in an already opened window"
  }, {
    name: ["-w", "--wait"],
    description: "Wait for the files to be closed before returning"
  }, {
    name: "--locale",
    description: "The locale to use (e.g. en-US or zh-TW)",
    args: {
      name: "locale",
      suggestions: [{
        name: "en",
        icon: "\u{1F1FA}\u{1F1F8}",
        description: "English (US)"
      }, {
        name: "zh-CN",
        icon: "\u{1F1E8}\u{1F1F3}",
        description: "Simplified Chinese"
      }, {
        name: "zh-TW",
        icon: "\u{1F1F9}\u{1F1FC}",
        description: "Traditional Chinese"
      }, {
        name: "fr",
        icon: "\u{1F1EB}\u{1F1F7}",
        description: "French"
      }, {
        name: "de",
        icon: "\u{1F1E9}\u{1F1EA}",
        description: "German"
      }, {
        name: "it",
        icon: "\u{1F1EE}\u{1F1F9}",
        description: "Italian"
      }, {
        name: "es",
        icon: "\u{1F1EA}\u{1F1F8}",
        description: "Spanish"
      }, {
        name: "ja",
        icon: "\u{1F1EF}\u{1F1F5}",
        description: "Japanese"
      }, {
        name: "ko",
        icon: "\u{1F1F0}\u{1F1F7}",
        description: "Korean"
      }, {
        name: "ru",
        icon: "\u{1F1F7}\u{1F1FA}",
        description: "Russian"
      }, {
        name: "bg",
        icon: "\u{1F1E7}\u{1F1EC}",
        description: "Bulgarian"
      }, {
        name: "hu",
        icon: "\u{1F1ED}\u{1F1FA}",
        description: "Hungarian"
      }, {
        name: "pt-br",
        icon: "\u{1F1E7}\u{1F1F7}",
        description: "Portuguese (Brazil)"
      }, {
        name: "tr",
        icon: "\u{1F1F9}\u{1F1F7}",
        description: "Turkish"
      }]
    }
  }, {
    name: "--user-data-dir",
    description: "Specifies the directory that user data is kept in. Can be used to open multiple distinct instances of Code",
    args: {
      name: "dir",
      template: "folders"
    }
  }, {
    name: "--profile",
    description: "Opens the provided folder or workspace with the given profile and associates the profile with the workspace. If the profile does not exist, a new empty one is created. A folder or workspace must be provided for the profile to take effect",
    args: {
      name: "settingsProfileName"
    }
  }, {
    name: ["-h", "--help"],
    description: "Print usage"
  }, {
    name: "--locate-shell-integration-path",
    description: "Print the path to the shell integration script for the provided shell",
    args: {
      isOptional: !1,
      name: "shell",
      description: "The shell to locate the integration script for",
      suggestions: ["bash", "fish", "pwsh", "zsh"]
    }
  }],
  ae = e => [{
    name: "--extensions-dir",
    description: "Set the root path for extensions",
    args: {
      name: "dir",
      template: "folders"
    }
  }, {
    name: "--list-extensions",
    description: "List the installed extensions"
  }, {
    name: "--show-versions",
    description: "Show versions of installed extensions, when using --list-extensions"
  }, {
    name: "--category",
    description: "Filters installed extensions by provided category, when using --list-extensions",
    args: {
      name: "category",
      suggestions: ["azure", "data science", "debuggers", "extension packs", "education", "formatters", "keymaps", "language packs", "linters", "machine learning", "notebooks", "programming languages", "scm providers", "snippets", "testing", "themes", "visualization", "other"]
    }
  }, {
    name: "--install-extension",
    description: "Installs or updates an extension. The argument is either an extension id or a path to a VSIX. The identifier of an extension is '${ publisher }.${ name }'. Use '--force' argument to update to latest version. To install a specific version provide '@${version}'. For example: 'vscode.csharp@1.2.3'",
    args: {
      name: "extension-id[@version] | path-to-vsix",
      generators: [et(e), K({
        extensions: ["vsix"]
      })]
    }
  }, {
    name: "--pre-release",
    description: "Installs the pre-release version of the extension, when using --install-extension"
  }, {
    name: "--uninstall-extension",
    description: "Uninstalls an extension",
    args: {
      name: "extension-id",
      generators: et(e)
    }
  }, {
    name: "--enable-proposed-api",
    description: "Enables proposed API features for extensions. Can receive one or more extension IDs to enable individually"
  }],
  se = e => [{
    name: ["-v", "--version"],
    description: "Print version"
  }, {
    name: "--verbose",
    description: "Print verbose output (implies --wait)"
  }, {
    name: "--log",
    description: "Log level to use. Default is 'info' when unspecified",
    args: {
      name: "level",
      default: "info",
      suggestions: ["critical", "error", "warn", "info", "debug", "trace", "off"]
    }
  }, {
    name: ["-s", "--status"],
    description: "Print process usage and diagnostics information"
  }, {
    name: "--prof-startup",
    description: "Run CPU profiler during startup"
  }, {
    name: "--disable-extensions",
    description: "Disable all installed extensions"
  }, {
    name: "--disable-extension",
    description: "Disable an extension",
    args: {
      name: "extension-id",
      generators: et(e)
    }
  }, {
    name: "--sync",
    description: "Turn sync on or off",
    args: {
      name: "sync",
      description: "Whether to enable sync",
      suggestions: ["on", "off"]
    }
  }, {
    name: "--inspect-extensions",
    description: "Allow debugging and profiling of extensions. Check the developer tools for the connection URI",
    args: {
      name: "port"
    }
  }, {
    name: "--inspect-brk-extensions",
    description: "Allow debugging and profiling of extensions with the extension host being paused after start. Check the developer tools for the connection URI",
    args: {
      name: "port"
    }
  }, {
    name: "--disable-gpu",
    description: "Disable GPU hardware acceleration"
  }, {
    name: "--max-memory",
    description: "Max memory size for a window (in Mbytes)",
    args: {
      name: "memory",
      description: "Memory in megabytes"
    }
  }, {
    name: "--telemetry",
    description: "Shows all telemetry events which VS code collects"
  }];
function et(e) {
  return {
    script: [e, "--list-extensions", "--show-versions"],
    postProcess: io
  };
}
function io(e) {
  return e.split(`
`).filter(Boolean).map(n => {
    let [i, o] = n.split("@");
    return {
      name: i,
      type: "option",
      description: `Version: ${o}`
    };
  });
}
var oo = [{
    name: "--access-token",
    description: "An access token to store for authentication",
    isRepeatable: !0,
    args: {
      name: "access_token",
      isOptional: !0
    }
  }, {
    name: "--refresh-token",
    description: "An access token to store for authentication",
    isRepeatable: !0,
    args: {
      name: "refresh_token",
      isOptional: !0
    }
  }, {
    name: "--provider",
    description: "The auth provider to use. If not provided, a prompt will be shown",
    isRepeatable: !0,
    args: {
      name: "provider",
      isOptional: !0,
      suggestions: ["microsoft", "github"]
    }
  }],
  P = [{
    name: ["-h", "--help"],
    description: "Print help"
  }],
  S = [{
    name: "--cli-data-dir",
    description: "Directory where CLI metadata should be stored",
    args: {
      name: "cli_data_dir"
    }
  }, {
    name: "--verbose",
    description: "Print verbose output (implies --wait)"
  }, {
    name: "--log",
    description: "Log level to use",
    isRepeatable: !0,
    args: {
      name: "log",
      isOptional: !0,
      suggestions: ["trace", "debug", "info", "warn", "error", "critical", "off"]
    }
  }],
  xe = [{
    name: "--extensions-dir",
    description: "Set the root path for extensions",
    isRepeatable: !0,
    args: {
      name: "extensions_dir",
      isOptional: !0
    }
  }, {
    name: "--user-data-dir",
    description: "Specifies the directory that user data is kept in. Can be used to open multiple distinct instances of the editor",
    isRepeatable: !0,
    args: {
      name: "user_data_dir",
      isOptional: !0
    }
  }, {
    name: "--use-version",
    description: "Sets the editor version to use for this command. The preferred version can be persisted with `code version use <version>`. Can be 'stable', 'insiders', a version number, or an absolute path to an existing install",
    isRepeatable: !0,
    args: {
      name: "use_version",
      isOptional: !0
    }
  }],
  Te = {
    name: "ext",
    description: "Manage editor extensions",
    subcommands: [{
      name: "list",
      description: "List installed extensions",
      options: [...S, ...P, {
        name: "--category",
        description: "Filters installed extensions by provided category, when using --list-extensions",
        isRepeatable: !0,
        args: {
          name: "category",
          isOptional: !0
        }
      }, {
        name: "--show-versions",
        description: "Show versions of installed extensions, when using --list-extensions"
      }]
    }, {
      name: "install",
      description: "Install an extension",
      options: [...S, ...P, {
        name: "--pre-release",
        description: "Installs the pre-release version of the extension"
      }, {
        name: "--donot-include-pack-and-dependencies",
        description: "Don't include installing pack and dependencies of the extension"
      }, {
        name: "--force",
        description: "Update to the latest version of the extension if it's already installed"
      }],
      args: {
        name: "ext-id | id",
        isVariadic: !0,
        isOptional: !0
      }
    }, {
      name: "uninstall",
      description: "Uninstall an extension",
      options: [...S, ...P],
      args: {
        name: "ext-id | id",
        isVariadic: !0,
        isOptional: !0
      }
    }, {
      name: "update",
      description: "Update the installed extensions",
      options: [...S, ...P]
    }],
    ...S,
    ...xe
  },
  Se = [{
    name: "tunnel",
    description: "Create a tunnel that's accessible on vscode.dev from anywhere. Run`code tunnel --help` for more usage info",
    subcommands: [{
      name: "prune",
      description: "Delete all servers which are currently not running",
      options: [...S, ...P]
    }, {
      name: "kill",
      description: "Stops any running tunnel on the system",
      options: [...S, ...P]
    }, {
      name: "restart",
      description: "Restarts any running tunnel on the system",
      options: [...S, ...P]
    }, {
      name: "status",
      description: "Gets whether there is a tunnel running on the current machine",
      options: [...S, ...P]
    }, {
      name: "rename",
      description: "Rename the name of this machine associated with port forwarding service",
      options: [...S, ...P],
      args: {
        name: "name"
      }
    }, {
      name: "status",
      description: "Print process usage and diagnostics information",
      options: [...S, ...P]
    }, {
      name: "unregister",
      description: "Remove this machine's association with the port forwarding service",
      options: [...S, ...P]
    }, {
      name: "user",
      subcommands: [{
        name: "login",
        description: "Log in to port forwarding service",
        options: [...S, ...P, ...oo]
      }, {
        name: "logout",
        description: "Log out of port forwarding service",
        options: [...S, ...P]
      }, {
        name: "show",
        description: "Show the account that's logged into port forwarding service",
        options: [...S, ...P]
      }, {
        name: "help",
        description: "Print this message or the help of the given subcommand(s)",
        subcommands: [{
          name: "login",
          description: "Log in to port forwarding service"
        }, {
          name: "logout",
          description: "Log out of port forwarding service"
        }, {
          name: "show",
          description: "Show the account that's logged into port forwarding service"
        }, {
          name: "help",
          description: "Print this message or the help of the given subcommand(s)"
        }]
      }]
    }, {
      name: "service",
      description: "(Preview) Manages the tunnel when installed as a system service,",
      subcommands: [{
        name: "install",
        description: "Installs or re-installs the tunnel service on the machine",
        options: [{
          name: "--name",
          description: "Sets the machine name for port forwarding service",
          args: {
            name: "name"
          }
        }, {
          name: "--accept-server-license-terms",
          description: "If set, the user accepts the server license terms and the server will be started without a user prompt"
        }, ...S, ...P]
      }, {
        name: "uninstall",
        description: "Uninstalls and stops the tunnel service",
        options: [...S, ...P]
      }, {
        name: "log",
        description: "Shows logs for the running service",
        options: [...S, ...P]
      }, {
        name: "help",
        description: "Print this message or the help of the given subcommand(s)",
        subcommands: [{
          name: "install",
          description: "Installs or re-installs the tunnel service on the machine"
        }, {
          name: "uninstall",
          description: "Uninstalls and stops the tunnel service"
        }, {
          name: "log",
          description: "Shows logs for the running service"
        }, {
          name: "help",
          description: "Print this message or the help of the given subcommand(s)"
        }]
      }],
      options: [...S, ...P]
    }, {
      name: "help",
      description: "Print this message or the help of the given subcommand(s)",
      subcommands: [{
        name: "prune",
        description: "Delete all servers which are currently not running"
      }, {
        name: "kill",
        description: "Stops any running tunnel on the system"
      }, {
        name: "restart",
        description: "Restarts any running tunnel on the system"
      }, {
        name: "status",
        description: "Gets whether there is a tunnel running on the current machine"
      }, {
        name: "rename",
        description: "Rename the name of this machine associated with port forwarding service"
      }, {
        name: "unregister",
        description: "Remove this machine's association with the port forwarding service"
      }, {
        name: "user",
        subcommands: [{
          name: "login",
          description: "Log in to port forwarding service"
        }, {
          name: "logout",
          description: "Log out of port forwarding service"
        }, {
          name: "show",
          description: "Show the account that's logged into port forwarding service"
        }]
      }, {
        name: "service",
        description: "(Preview) Manages the tunnel when installed as a system service,",
        subcommands: [{
          name: "install",
          description: "Installs or re-installs the tunnel service on the machine"
        }, {
          name: "uninstall",
          description: "Uninstalls and stops the tunnel service"
        }, {
          name: "log",
          description: "Shows logs for the running service"
        }]
      }, {
        name: "help",
        description: "Print this message or the help of the given subcommand(s)"
      }]
    }],
    options: [{
      name: "--install-extension",
      description: "Requests that extensions be preloaded and installed on connecting servers",
      isRepeatable: !0,
      args: {
        name: "install_extension",
        isOptional: !0
      }
    }, {
      name: "--server-data-dir",
      description: "Specifies the directory that server data is kept in",
      isRepeatable: !0,
      args: {
        name: "server_data_dir",
        isOptional: !0
      }
    }, {
      name: "--extensions-dir",
      description: "Set the root path for extensions",
      isRepeatable: !0,
      args: {
        name: "extensions_dir",
        isOptional: !0
      }
    }, {
      name: "--user-data-dir",
      description: "Specifies the directory that user data is kept in. Can be used to open multiple distinct instances of the editor",
      isRepeatable: !0,
      args: {
        name: "user_data_dir",
        isOptional: !0
      }
    }, {
      name: "--use-version",
      description: "Sets the editor version to use for this command. The preferred version can be persisted with `code version use <version>`. Can be 'stable', 'insiders', a version number, or an absolute path to an existing install",
      isRepeatable: !0,
      args: {
        name: "use_version",
        isOptional: !0
      }
    }, {
      name: "--random-name",
      description: "Randomly name machine for port forwarding service"
    }, {
      name: "--no-sleep",
      description: "Prevents the machine going to sleep while this command runs"
    }, {
      name: "--accept-server-license-terms",
      description: "If set, the user accepts the server license terms and the server will be started without a user prompt"
    }, {
      name: "--name",
      description: "Sets the machine name for port forwarding service",
      isRepeatable: !0,
      args: {
        name: "name",
        isOptional: !0
      }
    }, {
      name: ["-h", "--help"],
      description: "Print help"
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
      name: "--verbose",
      description: "Print verbose output (implies --wait)"
    }, {
      name: "--cli-data-dir",
      description: "Directory where CLI metadata should be stored",
      args: {
        name: "cli_data_dir"
      }
    }]
  }, {
    name: "status",
    description: "Print process usage and diagnostics information"
  }, {
    name: "version",
    description: "Changes the version of the editor you're using",
    options: S
  }, {
    name: "help",
    description: "Print this message or the help of the given subcommand(s)",
    subcommands: [{
      name: "tunnel",
      description: "Create a tunnel that's accessible on vscode.dev from anywhere. Run`code tunnel --help` for more usage info",
      subcommands: [{
        name: "prune",
        description: "Delete all servers which are currently not running"
      }, {
        name: "kill",
        description: "Stops any running tunnel on the system"
      }, {
        name: "restart",
        description: "Restarts any running tunnel on the system"
      }, {
        name: "status",
        description: "Gets whether there is a tunnel running on the current machine"
      }, {
        name: "rename",
        description: "Rename the name of this machine associated with port forwarding service"
      }, {
        name: "unregister",
        description: "Remove this machine's association with the port forwarding service"
      }, {
        name: "user",
        subcommands: [{
          name: "login",
          description: "Log in to port forwarding service"
        }, {
          name: "logout",
          description: "Log out of port forwarding service"
        }, {
          name: "show",
          description: "Show the account that's logged into port forwarding service"
        }]
      }, {
        name: "service",
        description: "(Preview) Manages the tunnel when installed as a system service,",
        subcommands: [{
          name: "install",
          description: "Installs or re-installs the tunnel service on the machine"
        }, {
          name: "uninstall",
          description: "Uninstalls and stops the tunnel service"
        }, {
          name: "log",
          description: "Shows logs for the running service"
        }]
      }]
    }, Te, {
      name: "status",
      description: "Print process usage and diagnostics information"
    }, {
      name: "version",
      description: "Changes the version of the editor you're using",
      subcommands: [{
        name: "use",
        description: "Switches the version of the editor in use"
      }, {
        name: "show",
        description: "Shows the currently configured editor version"
      }]
    }, {
      name: "command-shell",
      description: "Runs the control server on process stdin/stdout",
      hidden: !0
    }, {
      name: "update",
      description: "Updates the CLI"
    }, {
      name: "help",
      description: "Print this message or the help of the given subcommand(s)"
    }]
  }],
  ao = {
    name: "code",
    description: "Visual Studio Code",
    args: {
      template: ["filepaths", "folders"],
      isVariadic: !0
    },
    subcommands: Se,
    options: [...oe, ...ae("code"), ...se("code")]
  },
  fe = ao;
var so = {
    ...fe,
    name: "code-insiders",
    description: "Visual Studio Code Insiders",
    options: [...oe, ...ae("code-insiders"), ...se("code-insiders")]
  },
  Ft = so;
var ro = {
    name: "npx",
    description: "Execute binaries from npm packages",
    args: {
      name: "command",
      isCommand: !0,
      generators: {
        script: ["bash", "-c", "until [[ -d node_modules/ ]] || [[ $PWD = '/' ]]; do cd ..; done; ls -1 node_modules/.bin/"],
        postProcess: function (e) {
          return e.split(`
`).map(t => ({
            name: t,
            icon: "fig://icon?type=command",
            loadSpec: t
          }));
        }
      },
      isOptional: !0
    },
    options: [{
      name: ["--package", "-p"],
      description: "Package to be installed",
      args: {
        name: "package"
      }
    }, {
      name: "--cache",
      args: {
        name: "path",
        template: "filepaths"
      },
      description: "Location of the npm cache"
    }, {
      name: "--always-spawn",
      description: "Always spawn a child process to execute the command"
    }, {
      name: "-y",
      description: "Execute npx command without prompting for confirmation"
    }, {
      description: "Skip installation if a package is missing",
      name: "--no-install"
    }, {
      args: {
        name: "path",
        template: "filepaths"
      },
      description: "Path to user npmrc",
      name: "--userconfig"
    }, {
      name: ["--call", "-c"],
      args: {
        name: "script"
      },
      description: "Execute string as if inside `npm run-script`"
    }, {
      name: ["--shell", "-s"],
      description: "Shell to execute the command with, if any",
      args: {
        name: "shell",
        suggestions: [{
          name: "bash"
        }, {
          name: "fish"
        }, {
          name: "zsh"
        }]
      }
    }, {
      args: {
        name: "shell-fallback",
        suggestions: [{
          name: "bash"
        }, {
          name: "fish"
        }, {
          name: "zsh"
        }]
      },
      name: "--shell-auto-fallback",
      description: 'Generate shell code to use npx as the "command not found" fallback'
    }, {
      name: "--ignore-existing",
      description: "Ignores existing binaries in $PATH, or in the localproject. This forces npx to do a temporary install and use the latest version"
    }, {
      name: ["--quiet", "-q"],
      description: "Suppress output from npx itself. Subcommands will not be affected"
    }, {
      name: "--npm",
      args: {
        name: "path to binary",
        template: "filepaths"
      },
      description: "Npm binary to use for internal operations"
    }, {
      args: {},
      description: "Extra node argument when calling a node binary",
      name: ["--node-arg", "-n"]
    }, {
      description: "Show version number",
      name: ["--version", "-v"]
    }, {
      description: "Show help",
      name: ["--help", "-h"]
    }]
  },
  qt = ro;
var lo = {
    name: "Set-Location",
    description: "Change the shell working directory",
    args: {
      name: "folder",
      template: "folders",
      suggestions: [{
        name: "-",
        description: "Go to previous directory in history stack",
        hidden: !0
      }, {
        name: "+",
        description: "Go to next directory in history stack",
        hidden: !0
      }]
    }
  },
  zt = lo;
var rt = {};
Lt(rt, {
  apt: () => wn,
  brew: () => Xt,
  cat: () => Zt,
  chmod: () => an,
  chown: () => sn,
  cp: () => Kt,
  curl: () => un,
  df: () => cn,
  du: () => dn,
  echo: () => Gt,
  find: () => kn,
  git: () => In,
  grep: () => vn,
  head: () => en,
  kill: () => mn,
  killall: () => pn,
  less: () => Jt,
  ls: () => Ut,
  mkdir: () => jt,
  more: () => Qt,
  mv: () => Yt,
  nano: () => nn,
  node: () => Un,
  npm: () => On,
  nvm: () => jn,
  pnpm: () => zn,
  ps: () => hn,
  pwd: () => Vt,
  python: () => Rn,
  python3: () => Nn,
  rm: () => Ht,
  rmdir: () => Wt,
  scp: () => yn,
  ssh: () => bn,
  tail: () => tn,
  top: () => ln,
  touch: () => Bt,
  uname: () => rn,
  vim: () => on,
  wget: () => fn,
  yarn: () => Cn
});
var co = {
    name: "ls",
    description: "List directory contents",
    args: {
      isVariadic: !0,
      template: ["filepaths", "folders"],
      filterStrategy: "fuzzy"
    },
    options: [{
      name: "-@",
      description: "Display extended attribute keys and sizes in long (-l) output"
    }, {
      name: "-1",
      description: "(The numeric digit ``one''.)  Force output to be one entry per line.  This is the default when output is not to a terminal"
    }, {
      name: "-A",
      description: "List all entries except for . and ...  Always set for the super-user"
    }, {
      name: "-a",
      description: "Include directory entries whose names begin with a dot (.)"
    }, {
      name: "-B",
      description: "Force printing of non-printable characters (as defined by ctype(3) and current locale settings) in file names as xxx, where xxx is the numeric value of the character in octal"
    }, {
      name: "-b",
      description: "As -B, but use C escape codes whenever possible"
    }, {
      name: "-C",
      description: "Force multi-column output; this is the default when output is to a terminal"
    }, {
      name: "-c",
      description: "Use time when file status was last changed for sorting (-t) or long printing (-l)"
    }, {
      name: "-d",
      description: "Directories are listed as plain files (not searched recursively)"
    }, {
      name: "-e",
      description: "Print the Access Control List (ACL) associated with the file, if present, in long (-l) output"
    }, {
      name: "-F",
      description: "Display a slash (/) immediately after each pathname that is a directory, an asterisk (*) after each that is executable, an at sign (@) after each symbolic link, an equals sign (=) after each socket, a percent sign (%) after each whiteout, and a vertical bar (|) after each that is a FIFO"
    }, {
      name: "-f",
      description: "Output is not sorted.  This option turns on the -a option"
    }, {
      name: "-G",
      description: "Enable colorized output.  This option is equivalent to defining CLICOLOR in the environment.  (See below.)"
    }, {
      name: "-g",
      description: "This option is only available for compatibility with POSIX; it is used to display the group name in the long (-l) format output (the owner name is suppressed)"
    }, {
      name: "-H",
      description: "Symbolic links on the command line are followed.  This option is assumed if none of the -F, -d, or -l options are specified"
    }, {
      name: "-h",
      description: "When used with the -l option, use unit suffixes: Byte, Kilobyte, Megabyte, Gigabyte, Terabyte and Petabyte in order to reduce the number of digits to three or less using base 2 for sizes"
    }, {
      name: "-i",
      description: "For each file, print the file's file serial number (inode number)"
    }, {
      name: "-k",
      description: "If the -s option is specified, print the file size allocation in kilobytes, not blocks.  This option overrides the environment variable BLOCKSIZE"
    }, {
      name: "-L",
      description: "Follow all symbolic links to final target and list the file or directory the link references rather than the link itself.  This option cancels the -P option"
    }, {
      name: "-l",
      description: "(The lowercase letter ``ell''.)  List in long format.  (See below.)  A total sum for all the file sizes is output on a line before the long listing"
    }, {
      name: "-m",
      description: "Stream output format; list files across the page, separated by commas"
    }, {
      name: "-n",
      description: "Display user and group IDs numerically, rather than converting to a user or group name in a long (-l) output.  This option turns on the -l option"
    }, {
      name: "-O",
      description: "Include the file flags in a long (-l) output"
    }, {
      name: "-o",
      description: "List in long format, but omit the group id"
    }, {
      name: "-P",
      description: "If argument is a symbolic link, list the link itself rather than the object the link references.  This option cancels the -H and -L options"
    }, {
      name: "-p",
      description: "Write a slash (`/') after each filename if that file is a directory"
    }, {
      name: "-q",
      description: "Force printing of non-graphic characters in file names as the character `?'; this is the default when output is to a terminal"
    }, {
      name: "-R",
      description: "Recursively list subdirectories encountered"
    }, {
      name: "-r",
      description: "Reverse the order of the sort to get reverse lexicographical order or the oldest entries first (or largest files last, if combined with sort by size"
    }, {
      name: "-S",
      description: "Sort files by size"
    }, {
      name: "-s",
      description: "Display the number of file system blocks actually used by each file, in units of 512 bytes, where partial units are rounded up to the next integer value.  If the output is to a terminal, a total sum for all the file sizes is output on a line before the listing.  The environment variable BLOCKSIZE overrides the unit size of 512 bytes"
    }, {
      name: "-T",
      description: "When used with the -l (lowercase letter ``ell'') option, display complete time information for the file, including month, day, hour, minute, second, and year"
    }, {
      name: "-t",
      description: "Sort by time modified (most recently modified first) before sorting the operands by lexicographical order"
    }, {
      name: "-u",
      description: "Use time of last access, instead of last modification of the file for sorting (-t) or long printing (-l)"
    }, {
      name: "-U",
      description: "Use time of file creation, instead of last modification for sorting (-t) or long output (-l)"
    }, {
      name: "-v",
      description: "Force unedited printing of non-graphic characters; this is the default when output is not to a terminal"
    }, {
      name: "-W",
      description: "Display whiteouts when scanning directories.  (-S) flag)"
    }, {
      name: "-w",
      description: "Force raw printing of non-printable characters.  This is the default when output is not to a terminal"
    }, {
      name: "-x",
      description: "The same as -C, except that the multi-column output is produced with entries sorted across, rather than down, the columns"
    }, {
      name: "-%",
      description: "Distinguish dataless files and directories with a '%' character in long (-l) output, and don't materialize dataless directories when listing them"
    }, {
      name: "-,",
      description: `When the -l option is set, print file sizes grouped and separated by thousands using the non-monetary separator returned
by localeconv(3), typically a comma or period.  If no locale is set, or the locale does not have a non-monetary separator, this
option has no effect.  This option is not defined in IEEE Std 1003.1-2001 (\u201CPOSIX.1\u201D)`,
      dependsOn: ["-l"]
    }, {
      name: "--color",
      description: "Output colored escape sequences based on when, which may be set to either always, auto, or never",
      requiresSeparator: !0,
      args: {
        name: "when",
        suggestions: [{
          name: ["always", "yes", "force"],
          description: "Will make ls always output color"
        }, {
          name: "auto",
          description: "Will make ls output escape sequences based on termcap(5), but only if stdout is a tty and either the -G flag is specified or the COLORTERM environment variable is set and not empty"
        }, {
          name: ["never", "no", "none"],
          description: "Will disable color regardless of environment variables"
        }]
      }
    }]
  },
  Ut = co;
var ho = {
    custom: async (e, t, n) => e.length < 3 || e[e.length - 1].startsWith("$") ? Object.keys(n.environmentVariables).map(i => ({
      name: `$${i}`,
      type: "arg",
      description: "Environment Variable"
    })) : [],
    trigger: "$"
  },
  mo = {
    name: "echo",
    description: "Write arguments to the standard output",
    args: {
      name: "string",
      isVariadic: !0,
      optionsCanBreakVariadicArg: !1,
      suggestCurrentToken: !0,
      generators: ho
    },
    options: [{
      name: "-n",
      description: "Do not print the trailing newline character"
    }, {
      name: "-e",
      description: "Interpret escape sequences"
    }, {
      name: "-E",
      description: "Disable escape sequences"
    }]
  },
  Gt = mo;