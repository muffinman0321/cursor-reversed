{
      name: "restore",
      description: "Restore working tree files",
      options: [{
        name: ["-s", "--source"],
        description: "Restore the working tree files with the content from the given tree",
        args: {
          name: "tree"
        }
      }, {
        name: ["-p", "--patch"],
        description: "Interactively select hunks in the difference between the restore source and the restore location"
      }, {
        name: ["-W", "--worktree"],
        description: "Use the worktree as the restore location"
      }, {
        name: ["-S", "--staged"],
        description: "Use staging as the restore location"
      }, {
        name: ["-q", "--quiet"],
        description: "Quiet, suppress feedback messages"
      }, {
        name: "--progress",
        description: "Progress status is reported on the standard error stream by default when it is attached to a terminal"
      }, {
        name: "--no-progress",
        description: "Disable progress status reporting"
      }, {
        name: ["-2", "--ours"],
        description: "When restoring paths from the index, check out stage #2 (ours) for unmerged paths",
        exclusiveOn: ["--theirs"]
      }, {
        name: ["-3", "--theirs"],
        description: "When re out paths from the index, check out stage #3 (theirs) for unmerged paths",
        exclusiveOn: ["--ours"]
      }, {
        name: ["-m", "--merge"],
        description: "When restoring files on the working tree from the index, recreate the conflicted merge in the unmerged paths"
      }, {
        name: "--conflict",
        description: "The same as --merge option, but changes the way the conflicting hunks are presented",
        args: {
          name: "style",
          suggestions: ["merge", "diff3"]
        }
      }, {
        name: "--ignore-unmerged",
        description: "When restoring files on the working tree from the index, do not abort the operation if there are unmerged entries",
        exclusiveOn: ["--ours", "--theirs", "--merge", "--conflict"]
      }, {
        name: "--ignore-skip-worktree-bits",
        description: "In sparse checkout mode, by default is to only update entries matched by <pathspec> and sparse patterns in $GIT_DIR/info/sparse-checkout"
      }, {
        name: "--recurse-submodules",
        description: "If <pathspec> names an active submodule and the restore location includes the working tree, the submodule will only be updated if this option is given, in which case its working tree will be restored to the commit recorded in the superproject, and any local modifications overwritten",
        exclusiveOn: ["--no-recurse-submodules"]
      }, {
        name: "--no-recurse-submodules",
        description: "Submodules working trees will not be updated",
        exclusiveOn: ["--recurse-submodules"]
      }, {
        name: "--overlay",
        description: "In overlay mode, the command never removes files when restoring",
        exclusiveOn: ["--no-overlay"]
      }, {
        name: "--no-overlay",
        description: "In no-overlay mode, tracked files that do not appear in the --source tree are removed, to make them match <tree> exactly",
        exclusiveOn: ["--overlay"]
      }, {
        name: "--pathspec-from-file",
        description: "Pathspec is passed in <file> instead of commandline args. If <file> is exactly - then standard input is used",
        args: {
          name: "file",
          template: "filepaths"
        }
      }, {
        name: "--pathspec-file-nul",
        description: "Only meaningful with --pathspec-from-file. Pathspec elements are separated with NUL character and all other characters are taken literally (including newlines and quotes)"
      }, {
        name: "--",
        description: "Do not interpret any more arguments as options"
      }],
      args: {
        name: "pathspec",
        isOptional: !0,
        isVariadic: !0,
        generators: h.files_for_staging
      }
    }, {
      name: "switch",
      description: "Switch branches",
      options: [{
        name: ["-c", "--create"],
        description: "Create a new branch named <new-branch> starting at <start-point> before switching to the branch",
        args: [{
          name: "new branch"
        }, {
          name: "start point",
          isOptional: !0,
          generators: h.commits
        }]
      }, {
        name: ["-C", "--force-create"],
        description: "Similar to --create except that if <new-branch> already exists it will be reset to <start-point>",
        args: [{
          name: "new branch"
        }, {
          name: "start point",
          isOptional: !0,
          generators: h.commits
        }]
      }, {
        name: ["-d", "--detach"],
        description: "Switch to a commit for inspection and discardable experiments"
      }, {
        name: "--guess",
        description: "If <branch> is not found but there does exist a tracking branch in exactly one remote (call it <remote>) with a matching name"
      }, {
        name: "--no-guess",
        description: "Disable --guess"
      }, {
        name: ["-f", "--force"],
        description: "An alias for --discard-changes",
        isDangerous: !0
      }, {
        name: "--discard-changes",
        description: "Proceed even if the index or the working tree differs from HEAD. Both the index and working tree are restored to match the switching target",
        isDangerous: !0
      }, {
        name: ["-m", "--merge"],
        description: "If you have local modifications to one or more files that are different between the current branch and the branch to which you are switching, the command refuses to switch branches in order to preserve your modifications in context"
      }, {
        name: "--conflict",
        description: "The same as --merge option above, but changes the way the conflicting hunks are presented, overriding the merge.conflictStyle configuration variable",
        args: {
          name: "style",
          suggestions: ["merge", "diff3"],
          default: "merge"
        }
      }, {
        name: ["-q", "--quiet"],
        description: "Quiet, suppress feedback messages"
      }, {
        name: "--progress",
        description: "Progress status is reported on the standard error stream by default when it is attached to a terminal"
      }, {
        name: "--no-progress",
        description: "Disable progress status reporting"
      }, {
        name: ["-t", "--track"],
        exclusiveOn: ["--no-track"],
        description: "When creating a new branch, set up 'upstream' configuration",
        args: [{
          name: "branch",
          generators: h.localBranches,
          filterStrategy: "fuzzy"
        }, {
          name: "start point",
          isOptional: !0,
          generators: h.commits
        }]
      }, {
        name: "--no-track",
        exclusiveOn: ["--track", "-t"],
        description: "Do not set up 'upstream' configuration, even if the branch.autoSetupMerge configuration variable is true",
        args: [{
          generators: h.localBranches,
          filterStrategy: "fuzzy"
        }, {
          isOptional: !0,
          generators: h.localBranches,
          filterStrategy: "fuzzy"
        }]
      }, {
        name: "--orphan",
        description: "Create a new orphan branch, named <new-branch>",
        args: {
          name: "new branch"
        }
      }, {
        name: "--ignore-other-worktrees",
        description: "Git switch refuses when the wanted ref is already checked out by another worktree"
      }, {
        name: "--recurse-submodules",
        exclusiveOn: ["--no-recurse-submodules"],
        description: "Updates the content of all active submodules according to the commit recorded in the superproject"
      }, {
        name: "--no-recurse-submodules",
        exclusiveOn: ["--recurse-submodules"],
        description: "Submodules working trees will not be updated"
      }],
      args: [{
        name: "branch name",
        description: "Branch or commit to switch to",
        generators: h.localBranches,
        filterStrategy: "fuzzy",
        suggestions: [{
          name: "-",
          description: "Switch to the last used branch",
          icon: "fig://icon?type=git"
        }]
      }, {
        name: "start point",
        isOptional: !0,
        generators: h.commits
      }]
    }, {
      name: "worktree",
      description: "Manage multiple working trees",
      subcommands: [{
        name: "add",
        description: "Create <path> and checkout <commit-ish> into it",
        options: [{
          name: ["-f", "--force"],
          description: "By default, add refuses to create a new working tree when <commit-ish> is a branch name and is already checked out by another working tree, or if <path> is already assigned to some working tree but is missing (for instance, if <path> was deleted manually). This option overrides these safeguards. To add a missing but locked working tree path, specify --force twice"
        }, {
          name: ["-d", "--detach"],
          description: 'With add, detach HEAD in the new working tree. See "DETACHED HEAD" in git-checkout[1]'
        }, {
          name: "--checkout",
          description: 'By default, add checks out <commit-ish>, however, --no-checkout can be used to suppress checkout in order to make customizations, such as configuring sparse-checkout. See "Sparse checkout" in git-read-tree[1]'
        }, {
          name: "--lock",
          description: "Keep the working tree locked after creation. This is the equivalent of git worktree lock after git worktree add, but without a race condition"
        }, {
          name: ["-b", "-B"],
          description: "With add, create a new branch named <new-branch> starting at <commit-ish>, and check out <new-branch> into the new working tree. If <commit-ish> is omitted, it defaults to HEAD. By default, -b refuses to create a new branch if it already exists. -B overrides this safeguard, resetting <new-branch> to <commit-ish>",
          args: {
            name: "new-branch"
          }
        }]
      }, {
        name: "list",
        description: "List details of each working tree",
        options: [{
          name: "--porcelain",
          description: "With list, output in an easy-to-parse format for scripts. This format will remain stable across Git versions and regardless of user configuration. See below for details"
        }, {
          name: ["-v", "--verbose"],
          description: "With list, output additional information about worktrees (see below)"
        }, {
          name: "--expire",
          description: "With list, annotate missing working trees as prunable if they are older than <time>",
          args: {
            name: "time"
          }
        }]
      }, {
        name: "lock",
        description: "If a working tree is on a portable device or network share which is not always mounted, lock it to prevent its administrative files from being pruned automatically",
        args: {
          name: "worktree",
          description: "Working trees can be identified by path, either relative or absolute"
        },
        options: [{
          name: "--reason",
          description: "With lock or with add --lock, an explanation <reason> why the working tree is locked",
          args: {
            name: "reason"
          }
        }]
      }, {
        name: "move",
        description: "Move a working tree to a new location",
        args: [{
          name: "worktree",
          description: "Working trees can be identified by path, either relative or absolute"
        }, {
          name: "new-path",
          template: "filepaths"
        }],
        options: [{
          name: ["-f", "--force"],
          description: "Move refuses to move a locked working tree unless --force is specified twice. If the destination is already assigned to some other working tree but is missing (for instance, if <new-path> was deleted manually), then --force allows the move to proceed; use --force twice if the destination is locked"
        }]
      }, {
        name: "prune",
        description: "Prune working tree information in $GIT_DIR/worktrees",
        options: [{
          name: ["-n", "--dry-run"],
          description: "With prune, do not remove anything; just report what it would remove"
        }, {
          name: ["-v", "--verbose"],
          description: "With prune, report all removals"
        }, {
          name: "--expire",
          description: "With prune, only expire unused working trees older than <time>",
          args: {
            name: "time"
          }
        }]
      }, {
        name: "remove",
        description: "Remove a working tree",
        args: {
          name: "worktree",
          description: "Working trees can be identified by path, either relative or absolute"
        },
        options: [{
          name: ["-f", "--force"],
          description: "Remove refuses to remove an unclean working tree unless --force is used. To remove a locked working tree, specify --force twice"
        }]
      }, {
        name: "repair",
        description: "Repair working tree administrative files, if possible, if they have become corrupted or outdated due to external factors",
        args: {
          name: "path",
          template: "filepaths"
        }
      }, {
        name: "unlock",
        description: "Unlock a working tree, allowing it to be pruned, moved or deleted",
        args: {
          name: "worktree",
          description: "Working trees can be identified by path, either relative or absolute"
        }
      }]
    }, {
      name: "apply",
      description: "Apply a patch to files and/or to the index",
      options: [{
        name: "--exclude",
        description: "Don't apply changes matching the given path",
        args: {
          name: "path"
        }
      }, {
        name: "--include",
        description: "Apply changes matching the given path",
        args: {
          name: "path"
        }
      }, {
        name: "-p",
        description: "Remove <num> leading slashes from traditional diff paths",
        args: {
          name: "num"
        }
      }, {
        name: "--no-add",
        description: "Ignore additions made by the patch"
      }, {
        name: "--stat",
        description: "Instead of applying the patch, output diffstat for the input"
      }, {
        name: "--numstat",
        description: "Show number of added and deleted lines in decimal notation"
      }, {
        name: "--summary",
        description: "Instead of applying the patch, output a summary for the input"
      }, {
        name: "--check",
        description: "Instead of applying the patch, see if the patch is applicable"
      }, {
        name: "--index",
        description: "Make sure the patch is applicable to the current index"
      }, {
        name: ["-N", "--intent-to-add"],
        description: "Mark new files with `git add --intent-to-add`"
      }, {
        name: "--cached",
        description: "Apply a patch without touching the working tree"
      }, {
        name: "--unsafe-paths",
        description: "Accept a patch that touches outside the working area"
      }, {
        name: "--apply",
        description: "Also apply the patch (use with --stat/--summary/--check)"
      }, {
        name: ["-3", "--3way"],
        description: "Attempt three-way merge if a patch does not apply"
      }, {
        name: "--build-fake-ancestor",
        description: "Build a temporary index based on embedded index information",
        args: {
          name: "file"
        }
      }, {
        name: "-z",
        description: "Paths are separated with NUL character"
      }, {
        name: "-C",
        description: "Ensure at least <n> lines of context match",
        args: {
          name: "n"
        }
      }, {
        name: "--whitespace",
        description: "Detect new or modified lines that have whitespace errors",
        args: {
          name: "action",
          suggestions: [{
            name: "nowarn",
            description: "Turns off the trailing whitespace warning"
          }, {
            name: "warn",
            description: "Outputs warnings for a few such errors, but applies the patch as-is (default)"
          }, {
            name: "fix",
            description: "Outputs warnings for a few such errors, and applies the patch after fixing them"
          }, {
            name: "error",
            description: "Outputs warnings for a few such errors, and refuses to apply the patch"
          }, {
            name: "error-all",
            description: "Similar to `error` but shows all errors"
          }]
        }
      }, {
        name: ["--ignore-space-change", "--ignore-whitespace"],
        description: "Ignore changes in whitespace when finding context"
      }, {
        name: ["-R", "--reverse"],
        description: "Apply the patch in reverse"
      }, {
        name: "--unidiff-zero",
        description: "Don't expect at least one line of context"
      }, {
        name: "--reject",
        description: "Leave the rejected hunks in corresponding *.rej files"
      }, {
        name: "--allow-overlap",
        description: "Allow overlapping hunks"
      }, {
        name: ["-v", "--verbose"],
        description: "Be verbose"
      }, {
        name: "--inaccurate-eof",
        description: "Tolerate incorrectly detected missing new-line at the end of file"
      }, {
        name: "--recount",
        description: "Do not trust the line counts in the hunk headers"
      }, {
        name: "--directory",
        description: "Prepend <root> to all filenames",
        args: {
          name: "root"
        }
      }],
      args: {
        name: "patch",
        isVariadic: !0
      }
    }, {
      name: "daemon",
      description: "A really simple server for Git repositories",
      args: {
        name: "directory",
        description: "A directory to add to the whitelist of allowed directories. Unless --strict-paths is specified this will also include subdirectories of each named directory",
        isVariadic: !0
      },
      options: [{
        name: "--strict-paths",
        description: 'Match paths exactly (i.e. don\u2019t allow "/foo/repo" when the real path is "/foo/repo.git" or "/foo/repo/.git") and don\u2019t do user-relative paths.  git daemon will refuse to start when this option is enabled and no whitelist is specified'
      }, {
        name: "--base-path",
        description: "Remap all the path requests as relative to the given path",
        requiresSeparator: !0,
        args: {
          name: "path",
          template: "folders"
        }
      }, {
        name: "--base-path-relaxed",
        description: "If --base-path is enabled and repo lookup fails, with this option git daemon will attempt to lookup without prefixing the base path. This is useful for switching to --base-path usage, while still allowing the old paths"
      }, {
        name: "--interpolated-path",
        requiresSeparator: !0,
        description: "To support virtual hosting, an interpolated path template can be used to dynamically construct alternate paths. The template supports %H for the target hostname as supplied by the client but converted to all lowercase, %CH for the canonical hostname, %IP for the server\u2019s IP address, %P for the port number, and %D for the absolute path of the named repository. After interpolation, the path is validated against the directory whitelist",
        args: {
          name: "path-template"
        }
      }, {
        name: "--export-all",
        description: "Allow pulling from all directories that look like Git repositories (have the objects and refs subdirectories), even if they do not have the git-daemon-export-ok file"
      }, {
        name: "--inetd",
        description: "Have the server run as an inetd service",
        exclusiveOn: ["--pid-file", "--user", "--group"]
      }, {
        name: "--listen",
        description: "Listen on a specific IP address or hostname. IP addresses can be either an IPv4 address or an IPv6 address if supported. If IPv6 is not supported, then --listen=hostname is also not supported and --listen must be given an IPv4 address. Can be given more than once. Incompatible with --inetd option",
        requiresSeparator: !0,
        args: {
          name: "host_or_ipaddr"
        }
      }, {
        name: "--port",
        description: "Listen on an alternative port. Incompatible with --inetd option",
        requiresSeparator: !0,
        args: {
          name: "port"
        }
      }, {
        name: "--init-timeout",
        description: "Timeout (in seconds) between the moment the connection is established and the client request is received (typically a rather low value, since that should be basically immediate)",
        requiresSeparator: !0,
        args: {
          name: "timeout"
        }
      }, {
        name: "--max-connections",
        description: "Maximum number of concurrent clients, defaults to 32. Set it to zero for no limit",
        requiresSeparator: !0,
        args: {
          name: "maximum"
        }
      }, {
        name: "--syslog",
        description: "Short for --log-destination=syslog"
      }, {
        name: "--log-destination",
        description: "Send log messages to the specified destination. Note that this option does not imply --verbose, thus by default only error conditions will be logged. The default destination is syslog if --inetd or --detach is specified, otherwise stderr",
        requiresSeparator: !0,
        args: {
          name: "destination",
          suggestions: [{
            name: "stderr",
            description: "Write to standard error. Note that if --detach is specified, the process disconnects from the real standard error, making this destination effectively equivalent to none"
          }, {
            name: "syslog",
            description: "Write to syslog, using the git-daemon identifier"
          }, {
            name: "none",
            description: "Disable all logging"
          }]
        }
      }, {
        name: "--user-path",
        description: "Allow ~user notation to be used in requests. When specified with no parameter, requests to git://host/~alice/foo is taken as a request to access foo repository in the home directory of user alice. If --user-path=some-path is specified, the same request is taken as a request to access the some-path/foo repository in the home directory of user alice",
        requiresSeparator: !0,
        args: {
          name: "path",
          template: "folders"
        }
      }, {
        name: "--verbose",
        description: "Log details about the incoming connections and requested files"
      }, {
        name: "--detach",
        description: "Detach from the shell. Implies --syslog"
      }, {
        name: "--pid-file",
        description: "Save the process id in the provided file",
        requiresSeparator: !0,
        args: {
          name: "file",
          template: "filepaths"
        },
        exclusiveOn: ["--inetd"]
      }, {
        name: "--user",
        description: "Change daemon\u2019s uid and gid before entering the service loop. When only --user is given without --group, the primary group ID for the user is used. The values of the option are given to getpwnam(3) and getgrnam(3) and numeric IDs are not supported",
        requiresSeparator: !0,
        exclusiveOn: ["--inetd"],
        args: {
          name: "user"
        }
      }, {
        name: "--group",
        description: "Change daemon\u2019s gid before entering the service loop. The value of this option is given to getgrnam(3) and numeric IDs are not supported",
        exclusiveOn: ["--inetd"]
      }, {
        name: "--enable",
        description: "Enable the service site-wide per default",
        requiresSeparator: !0,
        args: {
          name: "service",
          suggestions: Fe
        }
      }, {
        name: "--disable",
        description: "Disable the service site-wide per default. Note that a service disabled site-wide can still be enabled per repository if it is marked overridable and the repository enables the service with a configuration item",
        requiresSeparator: !0,
        args: {
          name: "service",
          suggestions: Fe
        }
      }, {
        name: "--allow-override",
        description: "Allow overriding the site-wide default with per repository configuration. By default, all the services may be overridden",
        requiresSeparator: !0,
        args: {
          name: "service",
          suggestions: Fe
        }
      }, {
        name: "--forbid-override",
        description: "Forbid overriding the site-wide default with per repository configuration. By default, all the services may be overridden",
        requiresSeparator: !0,
        args: {
          name: "service",
          suggestions: Fe
        }
      }, {
        name: "--informative-errors",
        description: 'When informative errors are turned on, git-daemon will report more verbose errors to the client, differentiating conditions like "no such repository" from "repository not exported". This is more convenient for clients, but may leak information about the existence of unexported repositories. When informative errors are not enabled, all errors report "access denied" to the client',
        exclusiveOn: ["--no-informative-errors"]
      }, {
        name: "--no-informative-errors",
        description: "Turn off informative errors. This option is the default. See --informative-errors for more information",
        exclusiveOn: ["--informative-errors"]
      }, {
        name: "--access-hook",
        description: `Every time a client connects, first run an external command specified by the <path> with service name (e.g. "upload-pack"), path to the repository, hostname (%H), canonical hostname (%CH), IP address (%IP), and TCP port (%P) as its command-line arguments. The external command can decide to decline the service by exiting with a non-zero status (or to allow it by exiting with a zero status). It can also look at the $REMOTE_ADDR and $REMOTE_PORT environment variables to learn about the requestor when making this decision.

The external command can optionally write a single line to its standard output to be sent to the requestor as an error message when it declines the service`,
        requiresSeparator: !0,
        args: {
          name: "path",
          template: "filepaths"
        }
      }]
    }