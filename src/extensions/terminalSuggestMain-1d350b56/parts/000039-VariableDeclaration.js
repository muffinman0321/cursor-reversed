var da = {
    name: "python",
    description: "Run the python interpreter",
    generateSpec: async (e, t) => {
      if ((await t({
        command: "bash",
        args: ["-c", "cat manage.py | grep -q django"]
      })).status === 0) return {
        name: "python",
        subcommands: [{
          name: "manage.py",
          loadSpec: "django-admin"
        }]
      };
    },
    args: {
      name: "python script",
      isScript: !0,
      generators: K({
        extensions: ["py"],
        editFileSuggestions: {
          priority: 76
        }
      })
    },
    options: [{
      name: "-c",
      insertValue: "-c '{cursor}'",
      description: "Execute the Python code in command. command can be one or more statements separated by newlines, with significant leading whitespace as in normal module code",
      args: {
        name: "command",
        isCommand: !0
      }
    }, {
      name: "-m",
      description: "Module",
      args: {
        name: "python module",
        isModule: "python/",
        suggestions: ["http.server"]
      }
    }, {
      name: ["-?", "-h", "--help"],
      description: "Print a short description of all command line options"
    }, {
      name: ["-V", "--version"],
      description: "Print the Python version number and exit"
    }, {
      name: "-b",
      description: "Issue a warning when comparing bytes or bytearray with str or bytes with int. Issue an error when the option is given twice (-bb)"
    }, {
      name: "-B",
      description: "If given, Python won\u2019t try to write .pyc files on the import of source modules"
    }, {
      name: "--check-hash-based-pycs",
      description: "Control the validation behavior of hash-based .pyc files. See Cached bytecode invalidation",
      args: {
        suggestions: [{
          name: "default"
        }, {
          name: "always"
        }, {
          name: "never"
        }]
      }
    }, {
      name: "-d",
      description: "Turn on parser debugging output (for expert only, depending on compilation options)"
    }, {
      name: "-E",
      description: "Ignore all PYTHON* environment variables, e.g. PYTHONPATH and PYTHONHOME, that might be set"
    }, {
      name: "-i",
      description: "When a script is passed as first argument or the -c option is used, enter interactive mode after executing the script or the command, even when sys.stdin does not appear to be a terminal"
    }, {
      name: "-I",
      description: "Run Python in isolated mode. This also implies -E and -s. In isolated mode sys.path contains neither the script\u2019s directory nor the user\u2019s site-packages directory"
    }, {
      name: "-O",
      description: "Remove assert statements and any code conditional on the value of __debug__"
    }, {
      name: "-OO",
      description: "Do -O and also discard docstrings"
    }, {
      name: "-g",
      description: "Don\u2019t display the copyright and version messages even in interactive mode"
    }, {
      name: "-R",
      description: "Turn on hash randomization. This option only has an effect if the PYTHONHASHSEED environment variable is set to 0, since hash randomization is enabled by default"
    }, {
      name: "-s",
      description: "Don\u2019t add the user site-packages directory to sys.path"
    }, {
      name: "-S",
      description: "Disable the import of the module site and the site-dependent manipulations of sys.path that it entails"
    }, {
      name: "-u",
      description: "Force the stdout and stderr streams to be unbuffered. This option has no effect on the stdin stream"
    }, {
      name: "-v",
      description: "Print a message each time a module is initialized, showing the place (filename or built-in module) from which it is loaded"
    }, {
      name: "-W",
      description: "Warning control. Python\u2019s warning machinery by default prints warning messages to sys.stderr",
      args: {}
    }, {
      name: "-x",
      description: "Skip the first line of the source, allowing use of non-Unix forms of #!cmd. This is intended for a DOS specific hack only"
    }, {
      name: "-X",
      description: "Reserved for various implementation-specific options",
      args: {
        suggestions: [{
          name: "faulthandler"
        }, {
          name: "showrefcount"
        }, {
          name: "tracemalloc"
        }, {
          name: "showalloccount"
        }, {
          name: "importtime"
        }, {
          name: "dev"
        }, {
          name: "utf8"
        }, {
          name: "pycache_prefix=PATH"
        }]
      }
    }]
  },
  Rn = da;
var ha = {
    name: "python3",
    description: "Run the python interpreter",
    generateSpec: async (e, t) => {
      if ((await t({
        command: "bash",
        args: ["-c", "cat manage.py | grep -q django"]
      })).status === 0) return {
        name: "python3",
        subcommands: [{
          name: "manage.py",
          loadSpec: "django-admin"
        }]
      };
    },
    args: {
      name: "python script",
      isScript: !0,
      generators: K({
        extensions: ["py"],
        editFileSuggestions: {
          priority: 76
        }
      })
    },
    options: [{
      name: "-c",
      insertValue: "-c '{cursor}'",
      description: "Execute the Python code in command. command can be one or more statements separated by newlines, with significant leading whitespace as in normal module code",
      args: {
        name: "command",
        isCommand: !0
      }
    }, {
      name: "-m",
      insertValue: "-m '{cursor}'",
      description: "Search sys.path for the named module and execute its contents as the __main__ module",
      args: {
        name: "command",
        isCommand: !0
      }
    }, {
      name: ["-?", "-h", "--help"],
      description: "Print a short description of all command line options"
    }, {
      name: ["-V", "--version"],
      description: "Print the Python version number and exit"
    }, {
      name: "-b",
      description: "Issue a warning when comparing bytes or bytearray with str or bytes with int. Issue an error when the option is given twice (-bb)"
    }, {
      name: "-B",
      description: "If given, Python won\u2019t try to write .pyc files on the import of source modules"
    }, {
      name: "--check-hash-based-pycs",
      description: "Control the validation behavior of hash-based .pyc files. See Cached bytecode invalidation",
      args: {
        suggestions: [{
          name: "default"
        }, {
          name: "always"
        }, {
          name: "never"
        }]
      }
    }, {
      name: "-d",
      description: "Turn on parser debugging output (for expert only, depending on compilation options)"
    }, {
      name: "-E",
      description: "Ignore all PYTHON* environment variables, e.g. PYTHONPATH and PYTHONHOME, that might be set"
    }, {
      name: "-i",
      description: "When a script is passed as first argument or the -c option is used, enter interactive mode after executing the script or the command, even when sys.stdin does not appear to be a terminal"
    }, {
      name: "-I",
      description: "Run Python in isolated mode. This also implies -E and -s. In isolated mode sys.path contains neither the script\u2019s directory nor the user\u2019s site-packages directory"
    }, {
      name: "-O",
      description: "Remove assert statements and any code conditional on the value of __debug__"
    }, {
      name: "-OO",
      description: "Do -O and also discard docstrings"
    }, {
      name: "-g",
      description: "Don\u2019t display the copyright and version messages even in interactive mode"
    }, {
      name: "-R",
      description: "Turn on hash randomization. This option only has an effect if the PYTHONHASHSEED environment variable is set to 0, since hash randomization is enabled by default"
    }, {
      name: "-s",
      description: "Don\u2019t add the user site-packages directory to sys.path"
    }, {
      name: "-S",
      description: "Disable the import of the module site and the site-dependent manipulations of sys.path that it entails"
    }, {
      name: "-u",
      description: "Force the stdout and stderr streams to be unbuffered. This option has no effect on the stdin stream"
    }, {
      name: "-v",
      description: "Print a message each time a module is initialized, showing the place (filename or built-in module) from which it is loaded"
    }, {
      name: "-W",
      description: "Warning control. Python\u2019s warning machinery by default prints warning messages to sys.stderr",
      args: {}
    }, {
      name: "-x",
      description: "Skip the first line of the source, allowing use of non-Unix forms of #!cmd. This is intended for a DOS specific hack only"
    }, {
      name: "-X",
      description: "Reserved for various implementation-specific options",
      args: {
        suggestions: [{
          name: "faulthandler"
        }, {
          name: "showrefcount"
        }, {
          name: "tracemalloc"
        }, {
          name: "showalloccount"
        }, {
          name: "importtime"
        }, {
          name: "dev"
        }, {
          name: "utf8"
        }, {
          name: "pycache_prefix=PATH"
        }]
      }
    }]
  },
  Nn = ha;
var ma = e => e.startsWith("warning:") || e.startsWith("error:") ? e.split(`
`).slice(1).join(`
`) : e,
  pa = {
    script: ["git", "branch", "--no-color"],
    postProcess: function (e) {
      let t = ma(e);
      return t.startsWith("fatal:") ? [] : t.split(`
`).map(n => {
        let i = n.trim(),
          o = n.match(/\S+/g);
        if (o && o.length > 1) {
          if (o[0] == "*") return {
            name: n.replace("*", "").trim(),
            description: "Current branch",
            icon: "\u2B50\uFE0F"
          };
          o[0] == "+" && (i = n.replace("+", "").trim());
        }
        return {
          name: i,
          description: "Branch",
          icon: "fig://icon?type=git"
        };
      });
    }
  },
  ua = {
    script: ["pnpm", "ls"],
    postProcess: function (e) {
      return e.includes("ERR_PNPM") ? [] : e.split(`
`).slice(3).filter(n => !!n && !n.toLowerCase().includes("dependencies") && !n.includes("link:")).map(n => n.replace(/\s/, "@")).map(n => ({
        name: n,
        icon: "fig://icon?type=package"
      }));
    }
  },
  B = {
    name: "--filter",
    args: {
      template: "filepaths",
      name: "Filepath / Package",
      description: "To only select packages under the specified directory, you may specify any absolute path, typically in POSIX format"
    },
    description: `Filtering allows you to restrict commands to specific subsets of packages.
pnpm supports a rich selector syntax for picking packages by name or by relation.
More details: https://pnpm.io/filtering`
  },
  at = [{
    name: "--offline",
    description: "If true, pnpm will use only packages already available in the store. If a package won't be found locally, the installation will fail"
  }, {
    name: "--prefer-offline",
    description: "If true, staleness checks for cached data will be bypassed, but missing data will be requested from the server. To force full offline mode, use --offline"
  }, {
    name: "--ignore-scripts",
    description: "Do not execute any scripts defined in the project package.json and its dependencies"
  }, {
    name: "--reporter",
    description: "Allows you to choose the reporter that will log debug info to the terminal about the installation progress",
    args: {
      name: "Reporter Type",
      suggestions: ["silent", "default", "append-only", "ndjson"]
    }
  }],
  Ln = [{
    name: ["-P", "--save-prod"],
    description: `Pnpm will not install any package listed in devDependencies if the NODE_ENV environment variable is set to production.
Use this flag to instruct pnpm to ignore NODE_ENV and take its production status from this flag instead`
  }, {
    name: ["-D", "--save-dev"],
    description: "Only devDependencies are installed regardless of the NODE_ENV"
  }, {
    name: "--no-optional",
    description: "OptionalDependencies are not installed"
  }, {
    name: "--lockfile-only",
    description: "When used, only updates pnpm-lock.yaml and package.json instead of checking node_modules and downloading dependencies"
  }, {
    name: "--frozen-lockfile",
    description: "If true, pnpm doesn't generate a lockfile and fails to install if the lockfile is out of sync with the manifest / an update is needed or no lockfile is present"
  }, {
    name: "--use-store-server",
    description: "Starts a store server in the background. The store server will keep running after installation is done. To stop the store server, run pnpm server stop"
  }, {
    name: "--shamefully-hoist",
    description: "Creates a flat node_modules structure, similar to that of npm or yarn. WARNING: This is highly discouraged"
  }],
  _n = [{
    name: ["-P", "--save-prod"],
    description: "Install the specified packages as regular dependencies"
  }, {
    name: ["-D", "--save-dev"],
    description: "Install the specified packages as devDependencies"
  }, {
    name: ["-O", "--save-optional"],
    description: "Install the specified packages as optionalDependencies"
  }, {
    name: "--no-save",
    description: "Prevents saving to `dependencies`"
  }, {
    name: ["-E", "--save-exact"],
    description: "Saved dependencies will be configured with an exact version rather than using pnpm's default semver range operator"
  }, {
    name: "--save-peer",
    description: "Using --save-peer will add one or more packages to peerDependencies and install them as dev dependencies"
  }, {
    name: ["--ignore-workspace-root-check", "-W#"],
    description: `Adding a new dependency to the root workspace package fails, unless the --ignore-workspace-root-check or -W flag is used.
For instance, pnpm add debug -W`
  }, {
    name: ["--global", "-g"],
    description: "Install a package globally"
  }, {
    name: "--workspace",
    description: "Only adds the new dependency if it is found in the workspace"
  }, B],
  fa = [{
    name: "add",
    description: "Installs a package and any packages that it depends on. By default, any new package is installed as a production dependency",
    args: {
      name: "package",
      generators: Z,
      debounce: !0,
      isVariadic: !0
    },
    options: [...at, ..._n]
  }, {
    name: ["install", "i"],
    description: `Pnpm install is used to install all dependencies for a project.
In a CI environment, installation fails if a lockfile is present but needs an update.
Inside a workspace, pnpm install installs all dependencies in all the projects.
If you want to disable this behavior, set the recursive-install setting to false`,
    async generateSpec(e) {
      let t = e.filter(n => n.trim() !== "" && !n.startsWith("-")).length > 2;
      return {
        name: "install",
        options: [...at, ...(t ? _n : Ln)]
      };
    },
    args: {
      name: "package",
      isOptional: !0,
      generators: Z,
      debounce: !0,
      isVariadic: !0
    }
  }, {
    name: ["install-test", "it"],
    description: "Runs pnpm install followed immediately by pnpm test. It takes exactly the same arguments as pnpm install",
    options: [...at, ...Ln]
  }, {
    name: ["update", "upgrade", "up"],
    description: `Pnpm update updates packages to their latest version based on the specified range.
When used without arguments, updates all dependencies. You can use patterns to update specific dependencies`,
    args: {
      name: "Package",
      isOptional: !0,
      filterStrategy: "fuzzy",
      generators: W,
      isVariadic: !0
    },
    options: [{
      name: ["--recursive", "-r"],
      description: "Concurrently runs update in all subdirectories with a package.json (excluding node_modules)"
    }, {
      name: ["--latest", "-L"],
      description: "Ignores the version range specified in package.json. Instead, the version specified by the latest tag will be used (potentially upgrading the packages across major versions)"
    }, {
      name: "--global",
      description: "Update global packages"
    }, {
      name: ["-P", "--save-prod"],
      description: "Only update packages in dependencies and optionalDependencies"
    }, {
      name: ["-D", "--save-dev"],
      description: "Only update packages in devDependencies"
    }, {
      name: "--no-optional",
      description: "Don't update packages in optionalDependencies"
    }, {
      name: ["--interactive", "-i"],
      description: "Show outdated dependencies and select which ones to update"
    }, {
      name: "--workspace",
      description: `Tries to link all packages from the workspace. Versions are updated to match the versions of packages inside the workspace.
If specific packages are updated, the command will fail if any of the updated dependencies are not found inside the workspace. For instance, the following command fails if express is not a workspace package: pnpm up -r --workspace express`
    }, B]
  }, {
    name: ["remove", "rm", "uninstall", "un"],
    description: "Removes packages from node_modules and from the project's package.json",
    args: {
      name: "Package",
      filterStrategy: "fuzzy",
      generators: W,
      isVariadic: !0
    },
    options: [{
      name: ["--recursive", "-r"],
      description: `When used inside a workspace, removes a dependency (or dependencies) from every workspace package.
When used not inside a workspace, removes a dependency (or dependencies) from every package found in subdirectories`
    }, {
      name: "--global",
      description: "Remove a global package"
    }, {
      name: ["-P", "--save-prod"],
      description: "Only remove the dependency from dependencies"
    }, {
      name: ["-D", "--save-dev"],
      description: "Only remove the dependency from devDependencies"
    }, {
      name: ["--save-optional", "-O"],
      description: "Only remove the dependency from optionalDependencies"
    }, B]
  }, {
    name: ["link", "ln"],
    description: "Makes the current local package accessible system-wide, or in another location",
    args: [{
      name: "Package",
      filterStrategy: "fuzzy",
      generators: W,
      isVariadic: !0
    }, {
      template: "filepaths"
    }],
    options: [{
      name: ["--dir", "-C"],
      description: "Changes the link location to <dir>"
    }, {
      name: "--global",
      description: "Links the specified package (<pkg>) from global node_modules to the node_nodules of package from where this command was executed or specified via --dir option"
    }]
  }, {
    name: "unlink",
    description: `Unlinks a system-wide package (inverse of pnpm link).
If called without arguments, all linked dependencies will be unlinked.
This is similar to yarn unlink, except pnpm re-installs the dependency after removing the external link`,
    args: [{
      name: "Package",
      filterStrategy: "fuzzy",
      generators: W,
      isVariadic: !0
    }, {
      template: "filepaths"
    }],
    options: [{
      name: ["--recursive", "-r"],
      description: "Unlink in every package found in subdirectories or in every workspace package, when executed inside a workspace"
    }, B]
  }, {
    name: "import",
    description: "Pnpm import generates a pnpm-lock.yaml from an npm package-lock.json (or npm-shrinkwrap.json) file"
  }, {
    name: ["rebuild", "rb"],
    description: "Rebuild a package",
    args: [{
      name: "Package",
      filterStrategy: "fuzzy",
      generators: W,
      isVariadic: !0
    }, {
      template: "filepaths"
    }],
    options: [{
      name: ["--recursive", "-r"],
      description: "This command runs the pnpm rebuild command in every package of the monorepo"
    }, B]
  }, {
    name: "prune",
    description: "Removes unnecessary packages",
    options: [{
      name: "--prod",
      description: "Remove the packages specified in devDependencies"
    }, {
      name: "--no-optional",
      description: "Remove the packages specified in optionalDependencies"
    }]
  }, {
    name: "fetch",
    description: "EXPERIMENTAL FEATURE: Fetch packages from a lockfile into virtual store, package manifest is ignored: https://pnpm.io/cli/fetch",
    options: [{
      name: "--prod",
      description: "Development packages will not be fetched"
    }, {
      name: "--dev",
      description: "Only development packages will be fetched"
    }]
  }, {
    name: "patch",
    description: "This command will cause a package to be extracted in a temporary directory intended to be editable at will",
    args: {
      name: "package",
      generators: ua
    },
    options: [{
      name: "--edit-dir",
      description: "The package that needs to be patched will be extracted to this directory"
    }]
  }, {
    name: "patch-commit",
    args: {
      name: "dir"
    },
    description: "Generate a patch out of a directory"
  }, {
    name: "patch-remove",
    args: {
      name: "package",
      isVariadic: !0
    }
  }],
  ga = [{
    name: ["run", "run-script"],
    description: "Runs a script defined in the package's manifest file",
    args: {
      name: "Scripts",
      filterStrategy: "fuzzy",
      generators: de,
      isVariadic: !0
    },
    options: [{
      name: ["-r", "--recursive"],
      description: `This runs an arbitrary command from each package's "scripts" object. If a package doesn't have the command, it is skipped. If none of the packages have the command, the command fails`
    }, {
      name: "--if-present",
      description: "You can use the --if-present flag to avoid exiting with a non-zero exit code when the script is undefined. This lets you run potentially undefined scripts without breaking the execution chain"
    }, {
      name: "--parallel",
      description: "Completely disregard concurrency and topological sorting, running a given script immediately in all matching packages with prefixed streaming output. This is the preferred flag for long-running processes over many packages, for instance, a lengthy build process"
    }, {
      name: "--stream",
      description: "Stream output from child processes immediately, prefixed with the originating package directory. This allows output from different packages to be interleaved"
    }, B]
  }, {
    name: "exec",
    description: `Execute a shell command in scope of a project.
node_modules/.bin is added to the PATH, so pnpm exec allows executing commands of dependencies`,
    args: {
      name: "Scripts",
      filterStrategy: "fuzzy",
      generators: W,
      isVariadic: !0
    },
    options: [{
      name: ["-r", "--recursive"],
      description: `Execute the shell command in every project of the workspace.
The name of the current package is available through the environment variable PNPM_PACKAGE_NAME (supported from pnpm v2.22.0 onwards)`
    }, {
      name: "--parallel",
      description: "Completely disregard concurrency and topological sorting, running a given script immediately in all matching packages with prefixed streaming output. This is the preferred flag for long-running processes over many packages, for instance, a lengthy build process"
    }, B]
  }, {
    name: ["test", "t", "tst"],
    description: `Runs an arbitrary command specified in the package's test property of its scripts object.
The intended usage of the property is to specify a command that runs unit or integration testing for your program`
  }, {
    name: "start",
    description: `Runs an arbitrary command specified in the package's start property of its scripts object. If no start property is specified on the scripts object, it will attempt to run node server.js as a default, failing if neither are present.
The intended usage of the property is to specify a command that starts your program`
  }],
  ba = [{
    name: "audit",
    description: `Checks for known security issues with the installed packages.
If security issues are found, try to update your dependencies via pnpm update.
If a simple update does not fix all the issues, use overrides to force versions that are not vulnerable.
For instance, if lodash@<2.1.0 is vulnerable, use overrides to force lodash@^2.1.0.
Details at: https://pnpm.io/cli/audit`,
    options: [{
      name: "--audit-level",
      description: "Only print advisories with severity greater than or equal to <severity>",
      args: {
        name: "Audit Level",
        default: "low",
        suggestions: ["low", "moderate", "high", "critical"]
      }
    }, {
      name: "--fix",
      description: "Add overrides to the package.json file in order to force non-vulnerable versions of the dependencies"
    }, {
      name: "--json",
      description: "Output audit report in JSON format"
    }, {
      name: ["--dev", "-D"],
      description: "Only audit dev dependencies"
    }, {
      name: ["--prod", "-P"],
      description: "Only audit production dependencies"
    }, {
      name: "--no-optional",
      description: "Don't audit optionalDependencies"
    }, {
      name: "--ignore-registry-errors",
      description: "If the registry responds with a non-200 status code, the process should exit with 0. So the process will fail only if the registry actually successfully responds with found vulnerabilities"
    }]
  }, {
    name: ["list", "ls"],
    description: `This command will output all the versions of packages that are installed, as well as their dependencies, in a tree-structure.
Positional arguments are name-pattern@version-range identifiers, which will limit the results to only the packages named. For example, pnpm list "babel-*" "eslint-*" semver@5`,
    options: [{
      name: ["--recursive", "-r"],
      description: "Perform command on every package in subdirectories or on every workspace package, when executed inside a workspace"
    }, {
      name: "--json",
      description: "Log output in JSON format"
    }, {
      name: "--long",
      description: "Show extended information"
    }, {
      name: "--parseable",
      description: "Outputs package directories in a parseable format instead of their tree view"
    }, {
      name: "--global",
      description: "List packages in the global install directory instead of in the current project"
    }, {
      name: "--depth",
      description: `Max display depth of the dependency tree.
pnpm ls --depth 0 will list direct dependencies only. pnpm ls --depth -1 will list projects only. Useful inside a workspace when used with the -r option`,
      args: {
        name: "number"
      }
    }, {
      name: ["--dev", "-D"],
      description: "Only list dev dependencies"
    }, {
      name: ["--prod", "-P"],
      description: "Only list production dependencies"
    }, {
      name: "--no-optional",
      description: "Don't list optionalDependencies"
    }, B]
  }, {
    name: "outdated",
    description: "Checks for outdated packages. The check can be limited to a subset of the installed packages by providing arguments (patterns are supported)",
    options: [{
      name: ["--recursive", "-r"],
      description: "Check for outdated dependencies in every package found in subdirectories, or in every workspace package when executed inside a workspace"
    }, {
      name: "--long",
      description: "Print details"
    }, {
      name: "--global",
      description: "List outdated global packages"
    }, {
      name: "--no-table",
      description: "Prints the outdated dependencies in a list format instead of the default table. Good for small consoles"
    }, {
      name: "--compatible",
      description: "Prints only versions that satisfy specifications in package.json"
    }, {
      name: ["--dev", "-D"],
      description: "Only list dev dependencies"
    }, {
      name: ["--prod", "-P"],
      description: "Only list production dependencies"
    }, {
      name: "--no-optional",
      description: "Doesn't check optionalDependencies"
    }]
  }, {
    name: "why",
    description: "Shows all packages that depend on the specified package",
    args: {
      name: "Scripts",
      filterStrategy: "fuzzy",
      generators: W,
      isVariadic: !0
    },
    options: [{
      name: ["--recursive", "-r"],
      description: "Show the dependency tree for the specified package on every package in subdirectories or on every workspace package when executed inside a workspace"
    }, {
      name: "--json",
      description: "Log output in JSON format"
    }, {
      name: "--long",
      description: "Show verbose output"
    }, {
      name: "--parseable",
      description: "Show parseable output instead of tree view"
    }, {
      name: "--global",
      description: "List packages in the global install directory instead of in the current project"
    }, {
      name: ["--dev", "-D"],
      description: "Only display the dependency tree for packages in devDependencies"
    }, {
      name: ["--prod", "-P"],
      description: "Only display the dependency tree for packages in dependencies"
    }, B]
  }],
  Fn = [{
    name: "publish",
    description: `Publishes a package to the registry.
When publishing a package inside a workspace, the LICENSE file from the root of the workspace is packed with the package (unless the package has a license of its own).
You may override some fields before publish, using the publishConfig field in package.json. You also can use the publishConfig.directory to customize the published subdirectory (usually using third party build tools).
When running this command recursively (pnpm -r publish), pnpm will publish all the packages that have versions not yet published to the registry`,
    args: {
      name: "Branch",
      generators: pa
    },
    options: [{
      name: "--tag",
      description: "Publishes the package with the given tag. By default, pnpm publish updates the latest tag",
      args: {
        name: "<tag>"
      }
    }, {
      name: "--dry-run",
      description: "Does everything a publish would do except actually publishing to the registry"
    }, {
      name: "--ignore-scripts",
      description: "Ignores any publish related lifecycle scripts (prepublishOnly, postpublish, and the like)"
    }, {
      name: "--no-git-checks",
      description: "Don't check if current branch is your publish branch, clean, and up-to-date"
    }, {
      name: "--access",
      description: "Tells the registry whether the published package should be public or restricted",
      args: {
        name: "Type",
        suggestions: ["public", "private"]
      }
    }, {
      name: "--force",
      description: "Try to publish packages even if their current version is already found in the registry"
    }, {
      name: "--report-summary",
      description: "Save the list of published packages to pnpm-publish-summary.json. Useful when some other tooling is used to report the list of published packages"
    }, B]
  }, {
    name: ["recursive", "m", "multi", "-r"],
    description: "Runs a pnpm command recursively on all subdirectories in the package or every available workspace",
    options: [{
      name: "--link-workspace-packages",
      description: `Link locally available packages in workspaces of a monorepo into node_modules instead of re-downloading them from the registry. This emulates functionality similar to yarn workspaces.
When this is set to deep, local packages can also be linked to subdependencies.
Be advised that it is encouraged instead to use npmrc for this setting, to enforce the same behaviour in all environments. This option exists solely so you may override that if necessary`,
      args: {
        name: "bool or `deep`",
        suggestions: ["dee["]
      }
    }, {
      name: "--workspace-concurrency",
      description: "Set the maximum number of tasks to run simultaneously. For unlimited concurrency use Infinity",
      args: {
        name: "<number>"
      }
    }, {
      name: "--bail",
      description: "Stops when a task throws an error"
    }, {
      name: "--no-bail",
      description: "Don't stop when a task throws an error"
    }, {
      name: "--sort",
      description: "Packages are sorted topologically (dependencies before dependents)"
    }, {
      name: "--no-sort",
      description: "Disable packages sorting"
    }, {
      name: "--reverse",
      description: "The order of packages is reversed"
    }, B]
  }, {
    name: "server",
    description: "Manage a store server",
    subcommands: [{
      name: "start",
      description: "Starts a server that performs all interactions with the store. Other commands will delegate any store-related tasks to this server",
      options: [{
        name: "--background",
        description: "Runs the server in the background, similar to daemonizing on UNIX systems"
      }, {
        name: "--network-concurrency",
        description: "The maximum number of network requests to process simultaneously",
        args: {
          name: "number"
        }
      }, {
        name: "--protocol",
        description: "The communication protocol used by the server. When this is set to auto, IPC is used on all systems except for Windows, which uses TCP",
        args: {
          name: "Type",
          suggestions: ["auto", "tcp", "ipc"]
        }
      }, {
        name: "--port",
        description: "The port number to use when TCP is used for communication. If a port is specified and the protocol is set to auto, regardless of system type, the protocol is automatically set to use TCP",
        args: {
          name: "port number"
        }
      }, {
        name: "--store-dir",
        description: "The directory to use for the content addressable store",
        args: {
          name: "Path",
          template: "filepaths"
        }
      }, {
        name: "--lock",
        description: "Set to make the package store immutable to external processes while the server is running or not"
      }, {
        name: "--no-lock",
        description: "Set to make the package store mutable to external processes while the server is running or not"
      }, {
        name: "--ignore-stop-requests",
        description: "Prevents you from stopping the server using pnpm server stop"
      }, {
        name: "--ignore-upload-requests",
        description: "Prevents creating a new side effect cache during install"
      }]
    }, {
      name: "stop",
      description: "Stops the store server"
    }, {
      name: "status",
      description: "Prints information about the running server"
    }]
  }, {
    name: "store",
    description: "Managing the package store",
    subcommands: [{
      name: "status",
      description: `Checks for modified packages in the store.
Returns exit code 0 if the content of the package is the same as it was at the time of unpacking`
    }, {
      name: "add",
      description: `Functionally equivalent to pnpm add,
except this adds new packages to the store directly without modifying any projects or files outside of the store`
    }, {
      name: "prune",
      description: `Removes orphan packages from the store.
Pruning the store will save disk space, however may slow down future installations involving pruned packages.
Ultimately, it is a safe operation, however not recommended if you have orphaned packages from a package you intend to reinstall.
Please read the FAQ for more information on unreferenced packages and best practices.
Please note that this is prohibited when a store server is running`
    }, {
      name: "path",
      description: "Returns the path to the active store directory"
    }]
  }, {
    name: "init",
    description: "Creates a basic package.json file in the current directory, if it doesn't exist already"
  }, {
    name: "doctor",
    description: "Checks for known common issues with pnpm configuration"
  }],
  qn = [...fa, ...ba, ...ga, ...Fn],
  Mn = ["add", "exec", "install", "list", "outdated", "publish", "rebuild", "remove", "run", "test", "unlink", "update", "why"],
  ya = qn.filter(e => Array.isArray(e.name) ? e.name.some(t => Mn.includes(t)) : Mn.includes(e.name));
Fn[1].subcommands = ya;