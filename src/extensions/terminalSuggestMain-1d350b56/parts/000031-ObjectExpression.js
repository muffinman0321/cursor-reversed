{
      name: "stash",
      description: "Temporarily stores all the modified tracked files",
      requiresSubcommand: !1,
      subcommands: [{
        name: "push",
        description: "Save your local modifications to a new stash entry and roll them back to HEAD",
        options: [{
          name: ["-p", "--patch"],
          description: "Interactively select hunks from the diff between HEAD and the working tree to be stashed"
        }, {
          name: ["-k", "--keep-index"],
          description: "All changed already added to the index are left intact"
        }, {
          name: ["-u", "--include-untracked"],
          description: "All untracked files are also stashed and then cleaned up"
        }, {
          name: ["-a", "--all"],
          description: "All ignored and untracked files are also stashed"
        }, {
          name: ["-q", "--quiet"],
          description: "Quiet, suppress feedback messages"
        }, {
          name: ["-m", "--message"],
          insertValue: "-m {cursor}",
          description: "Use the given <msg> as the stash message",
          args: {
            name: "message"
          }
        }, {
          name: "--pathspec-from-file",
          description: ""
        }, {
          name: "--",
          description: "Separates pathsec from options for disambiguation purposes"
        }]
      }, {
        name: "show",
        description: "Show the changes recorded in the stash entry as a diff",
        args: {
          name: "stash",
          isOptional: !0,
          generators: h.stashes,
          filterStrategy: "fuzzy"
        }
      }, {
        name: "save",
        description: "Temporarily stores all the modified tracked files",
        options: [{
          name: ["-p", "--patch"],
          description: "Interactively select hunks from the diff between HEAD and the working tree to be stashed"
        }, {
          name: ["-k", "--keep-index"],
          description: "All changed already added to the index are left intact"
        }, {
          name: ["-u", "--include-untracked"],
          description: "All untracked files are also stashed and then cleaned up"
        }, {
          name: ["-a", "--all"],
          description: "All ignored and untracked files are also stashed"
        }, {
          name: ["-q", "--quiet"],
          description: "Quiet, suppress feedback messages"
        }],
        args: {
          name: "message",
          isOptional: !0
        }
      }, {
        name: "pop",
        description: "Restores the most recently stashed files",
        options: [{
          name: "--index",
          description: "Tries to reinstate not only the working tree's changes, but also the index's ones"
        }, {
          name: ["-q", "--quiet"],
          description: "Quiet, suppress feedback messages"
        }],
        args: {
          name: "stash",
          isOptional: !0,
          generators: h.stashes,
          filterStrategy: "fuzzy"
        }
      }, {
        name: "list",
        description: "Lists all stashed changesets"
      }, {
        name: "drop",
        description: "Discards the most recently stashed changeset",
        options: [{
          name: ["-q", "--quiet"],
          description: "Quiet, suppress feedback messages"
        }],
        args: {
          name: "stash",
          isOptional: !0,
          generators: h.stashes,
          filterStrategy: "fuzzy"
        }
      }, {
        name: "clear",
        description: "Remove all the stash entries"
      }, {
        name: "apply",
        description: "Like pop, but do not remove the state from the stash list",
        options: [{
          name: "--index",
          description: "Tries to reinstate not only the working tree's changes, but also the index's ones"
        }, {
          name: ["-q", "--quiet"],
          description: "Quiet, suppress feedback messages"
        }],
        args: {
          name: "stash",
          isOptional: !0,
          generators: h.stashes,
          filterStrategy: "fuzzy"
        }
      }, {
        name: "branch",
        description: "Creates and checks out a new branch named",
        insertValue: "branch {cursor}",
        args: [{
          name: "branch",
          generators: h.localBranches,
          filterStrategy: "fuzzy"
        }, {
          name: "stash",
          isOptional: !0,
          generators: h.stashes,
          filterStrategy: "fuzzy"
        }]
      }, {
        name: "create",
        description: "Creates a stash entry",
        args: {
          name: "message",
          isOptional: !0
        }
      }, {
        name: "store",
        description: "Store a given stash in the stash ref, updating the stash reflog",
        options: [{
          name: ["-m", "--message"],
          insertValue: "-m {cursor}",
          description: "Use the given <msg> as the stash message",
          args: {
            name: "message"
          }
        }, {
          name: ["-q", "--quiet"],
          description: "Quiet, suppress feedback messages"
        }],
        args: [{
          name: "message"
        }, {
          name: "commit",
          generators: h.commits
        }]
      }]
    }, {
      name: "reflog",
      description: "Show history of events with hashes",
      options: [{
        name: "--relative-date",
        description: "Show date info"
      }, {
        name: "--all",
        description: "Show all refs"
      }]
    }, {
      name: "clone",
      description: "Clone a repository into a new directory",
      args: [{
        name: "repository",
        description: "Git library to be cloned"
      }, {
        name: "directory",
        description: "Specify the new directory name or target folder",
        template: "folders",
        isOptional: !0
      }],
      options: [{
        name: ["-l", "--local"],
        description: "Bypasses the normal git aware transport mechanism"
      }, {
        name: "--no-hardlinks",
        description: "Force the cloning process from a repository on a local filesystem to copy the files under the .git/objects directory instead of using hardlinks"
      }, {
        name: ["-s", "--shared"],
        isDangerous: !0,
        description: "Automatically setup .git/objects/info/alternates to share the objects with the source repository"
      }, {
        name: "--dry-run",
        description: "Do nothing; only show what would happen"
      }, {
        name: "--reference",
        description: "If the reference repository is on the local machine, automatically setup",
        args: {
          name: "repository"
        }
      }, {
        name: "--reference-if-able",
        description: "If the reference repository is on the local machine, automatically setup. Non existing directory is skipped with a warning",
        args: {
          name: "repository"
        }
      }, {
        name: "--dissociate",
        description: "Borrow the objects from reference repositories specified with the --reference options only to reduce network transfer, and stop borrowing from them after a clone is made by making necessary local copies of borrowed objects"
      }, {
        name: ["-q", "--quiet"],
        description: "Operate quietly. Progress is not reported to the standard error stream"
      }, {
        name: ["-v", "--verbose"],
        description: "Run verbosely. Does not affect the reporting of progress status to the standard error stream"
      }, {
        name: "--progress",
        description: "Progress status is reported on the standard error stream by default when it is attached to a terminal, unless --quiet is specified. This flag forces progress status even if the standard error stream is not directed to a terminal"
      }, {
        name: "--server-option",
        description: "Transmit the given string to the server when communicating using protocol version 2. The given string must not contain a NUL or LF character. The server\u2019s handling of server options, including unknown ones, is server-specific. When multiple --server-option=<option> are given, they are all sent to the other side in the order listed on the command line",
        requiresSeparator: !0,
        args: {
          name: "option"
        }
      }, {
        name: ["-n", "--no-checkout"],
        description: "No checkout of HEAD is performed after the clone is complete"
      }, {
        name: "--bare",
        description: "Make a bare Git repository. That is, instead of creating <directory> and placing the administrative files in <directory>/.git, make the <directory> itself the $GIT_DIR. This obviously implies the --no-checkout because there is nowhere to check out the working tree. Also the branch heads at the remote are copied directly to corresponding local branch heads, without mapping them to refs/remotes/origin/. When this option is used, neither remote-tracking branches nor the related configuration variables are created"
      }, {
        name: "--sparse",
        description: "Initialize the sparse-checkout file so the working directory starts with only the files in the root of the repository. The sparse-checkout file can be modified to grow the working directory as needed"
      }, {
        name: "--filter",
        description: "Use the partial clone feature and request that the server sends a subset of reachable objects according to a given object filter. When using --filter, the supplied <filter-spec> is used for the partial clone filter. For example, --filter=blob:none will filter out all blobs (file contents) until needed by Git. Also, --filter=blob:limit=<size> will filter out all blobs of size at least <size>. For more details on filter specifications, see the --filter option in git-rev-list[1]",
        requiresSeparator: !0,
        args: {
          name: "filter spec"
        }
      }, {
        name: "--mirror",
        description: "Set up a mirror of the source repository. This implies --bare. Compared to --bare, --mirror not only maps local branches of the source to local branches of the target, it maps all refs (including remote-tracking branches, notes etc.) and sets up a refspec configuration such that all these refs are overwritten by a git remote update in the target repository"
      }, {
        name: ["-o", "--origin"],
        description: "Instead of using the remote name origin to keep track of the upstream repository, use <name>. Overrides clone.defaultRemoteName from the config",
        args: {
          name: "name"
        }
      }, {
        name: ["-b", "--branch"],
        description: "Instead of pointing the newly created HEAD to the branch pointed to by the cloned repository\u2019s HEAD, point to <name> branch instead. In a non-bare repository, this is the branch that will be checked out. --branch can also take tags and detaches the HEAD at that commit in the resulting repository",
        args: {
          name: "branch name"
        }
      }, {
        name: ["-u", "--upload-pack"],
        description: "When given, and the repository to clone from is accessed via ssh, this specifies a non-default path for the command run on the other end",
        args: {
          name: "upload pack"
        }
      }, {
        name: "--template",
        description: "Specify the directory from which templates will be used",
        requiresSeparator: !0,
        args: {
          name: "template directory"
        }
      }, {
        name: ["-c", "--config"],
        description: "Set a configuration variable in the newly-created repository; this takes effect immediately after the repository is initialized, but before the remote history is fetched or any files checked out. The key is in the same format as expected by git-config[1] (e.g., core.eol=true). If multiple values are given for the same key, each value will be written to the config file. This makes it safe, for example, to add additional fetch refspecs to the origin remote. Due to limitations of the current implementation, some configuration variables do not take effect until after the initial fetch and checkout. Configuration variables known to not take effect are: remote.<name>.mirror and remote.<name>.tagOpt. Use the corresponding --mirror and --no-tags options instead",
        args: {
          name: "key=value"
        }
      }, {
        name: "--depth",
        description: "Create a shallow clone with a history truncated to the specified number of commits. Implies --single-branch unless --no-single-branch is given to fetch the histories near the tips of all branches. If you want to clone submodules shallowly, also pass --shallow-submodules",
        args: {
          name: "depth"
        }
      }, {
        name: "--shallow-since",
        description: "Create a shallow clone with a history after the specified time",
        requiresSeparator: !0,
        args: {
          name: "date"
        }
      }, {
        name: "--shallow-exclude",
        description: "Create a shallow clone with a history, excluding commits reachable from a specified remote branch or tag. This option can be specified multiple times",
        requiresSeparator: !0,
        args: {
          name: "revision"
        }
      }, {
        name: "--single-branch",
        description: "Clone only the history leading to the tip of a single branch, either specified by the --branch option or the primary branch remote\u2019s HEAD points at. Further fetches into the resulting repository will only update the remote-tracking branch for the branch this option was used for the initial cloning. If the HEAD at the remote did not point at any branch when --single-branch clone was made, no remote-tracking branch is created"
      }, {
        name: "--no-single-branch",
        description: "Do not clone only the history leading to the tip of a single branch, either specified by the --branch option or the primary branch remote\u2019s HEAD points at. Further fetches into the resulting repository will only update the remote-tracking branch for the branch this option was used for the initial cloning. If the HEAD at the remote did not point at any branch when --single-branch clone was made, no remote-tracking branch is created"
      }, {
        name: "--no-tags",
        description: "Don\u2019t clone any tags, and set remote.<remote>.tagOpt=--no-tags in the config, ensuring that future git pull and git fetch operations won\u2019t follow any tags. Subsequent explicit tag fetches will still work, (see git-fetch[1])"
      }, {
        name: "--recurse-submodules",
        description: "After the clone is created, initialize and clone submodules within based on the provided pathspec. If no pathspec is provided, all submodules are initialized and cloned. This option can be given multiple times for pathspecs consisting of multiple entries",
        args: {
          isOptional: !0,
          name: "pathspec"
        }
      }, {
        name: "--shallow-submodules",
        description: "All submodules which are cloned will be shallow with a depth of 1"
      }, {
        name: "--no-shallow-submodules",
        description: "Disable --shallow-submodules"
      }, {
        name: "--remote-submodules",
        description: "All submodules which are cloned will use the status of the submodule\u2019s remote-tracking branch to update the submodule, rather than the superproject\u2019s recorded SHA-1. Equivalent to passing --remote to git submodule update"
      }, {
        name: "--no-remote-submodules",
        description: "Disable --remote-submodules"
      }, {
        name: ["-j", "--jobs"],
        description: "The number of submodules fetched at the same time. Defaults to the submodule.fetchJobs option",
        args: {
          name: "n",
          isOptional: !0
        }
      }, {
        name: "--separate-git-dir",
        description: "Instead of placing the cloned repository where it is supposed to be, place the cloned repository at the specified directory, then make a filesystem-agnostic Git symbolic link to there. The result is Git repository can be separated from working tree",
        requiresSeparator: !0,
        args: {
          name: "git dir"
        }
      }]
    }, {
      name: "init",
      description: "Create an empty Git repository or reinitialize an existing one",
      args: {
        name: "directory",
        isOptional: !0
      },
      options: [{
        name: ["-q", "--quiet"],
        description: "Only print error and warning messages"
      }, {
        name: "--bare",
        description: "Create a bare repository"
      }, {
        name: "--object-format",
        description: "Specify the given object format",
        args: {
          name: "format",
          suggestions: ["sha1", "sha256"]
        }
      }, {
        name: "--template",
        description: "Specify the directory from which templates will be used",
        args: {
          name: "template_directory",
          template: "folders"
        }
      }, {
        name: "--separate-git-dir",
        description: "Instead of initializing the repository as a directory to either $GIT_DIR or ./.git/, create a text file there containing the path to the actual repository. This file acts as filesystem-agnostic Git symbolic link to the repository",
        args: {
          name: "git dir"
        }
      }, {
        name: ["-b", "--initial-branch"],
        description: "Initial branch for new repo",
        args: {
          isOptional: !0,
          name: "branch-name"
        }
      }, {
        name: "--shared",
        description: "Specify that the Git repository is to be shared amongst several users. This allows users belonging to the same group to push into that repository",
        args: {
          isOptional: !0,
          suggestions: [{
            name: "false",
            description: "Use permissions reported by umask(2)"
          }, {
            name: "true",
            description: "Make the repository group-writable"
          }, {
            name: "umask",
            description: "Use permissions reported by umask(2)"
          }, {
            name: "group",
            description: "Make the repository group-writable"
          }, {
            name: "all",
            description: "Same as group, but make the repository readable by all users"
          }, {
            name: "world",
            description: "Same as group, but make the repository readable by all users"
          }, {
            name: "everybody",
            description: "Same as group, but make the repository readable by all users"
          }, {
            name: "0xxx",
            description: "0xxx is an octal number and each file will have mode 0xxx. 0xxx will override users' umask(2) value (and not only loosen permissions as group and all does)"
          }]
        }
      }]
    }, {
      name: "mv",
      description: "Move or rename a file, a directory, or a symlink",
      args: [{
        name: "source",
        description: "File to move",
        template: "filepaths"
      }, {
        name: "destination",
        description: "Location to move to",
        template: "folders"
      }],
      options: [{
        name: ["-f", "--force"],
        description: "Force renaming or moving of a file even if the target exists"
      }, {
        name: "-k",
        description: "Skip move or rename actions which would lead to an error condition"
      }, {
        name: ["-n", "--dry-run"],
        description: "Do nothing; only show what would happen"
      }, {
        name: ["-v", "--verbose"],
        description: "Report the names of files as they are moved"
      }]
    }, {
      name: "rm",
      description: "Remove files from the working tree and from the index",
      args: {
        isVariadic: !0,
        suggestions: [{
          name: ".",
          description: "Current directory",
          icon: "fig://icon?type=folder"
        }],
        generators: h.files_for_staging
      },
      options: [{
        name: "--",
        description: "Used to separate command-line options from the list of files"
      }, {
        name: "--cached",
        description: "Only remove from the index"
      }, {
        name: ["-f", "--force"],
        description: "Override the up-to-date check"
      }, {
        name: ["-n", "--dry-run"],
        description: "Don\u2019t actually remove any file(s). Instead, just show if they exist in the index and would otherwise be removed by the command"
      }, {
        name: "-r",
        description: "Allow recursive removal"
      }]
    }, {
      name: "bisect",
      description: "Use binary search to find the commit that introduced a bug",
      subcommands: [{
        name: "start",
        description: "Reset bisect state and start bisection",
        args: [{
          name: "bad",
          isOptional: !0,
          generators: h.revs,
          suggestions: q
        }, {
          name: "good",
          isOptional: !0,
          generators: [h.revs, h.revs],
          suggestions: q,
          isVariadic: !0
        }],
        options: [{
          name: "--term-new",
          description: "Specify the alias to mark commits as new during the bisect process",
          args: {
            name: "term",
            description: "Specifying: fixed, would require using git bisect fixed instead of git bisect new"
          }
        }, {
          name: "--term-bad",
          description: "Specify the alias to mark commits as bad during the bisect process",
          args: {
            name: "term",
            description: "Specifying: broken, would require using git bisect broken instead of git bisect bad"
          }
        }, {
          name: "--term-good",
          description: "Specify the alias to mark commits as good during the bisect process",
          args: {
            name: "term",
            description: "Specifying: fixed, would require using git bisect fixed instead of git bisect good"
          }
        }, {
          name: "--term-old",
          description: "Specify the alias to mark commits as old during the bisect process",
          args: {
            name: "term",
            description: "Specifying: broken, would require using git bisect broken instead of git bisect old"
          }
        }, {
          name: "--no-checkout",
          description: "Do not checkout the new working tree at each iteration of the bisection process. Instead just update a special reference named BISECT_HEAD to make it point to the commit that should be tested"
        }, {
          name: "--first-parent",
          description: "Follow only the first parent commit upon seeing a merge commit. In detecting regressions introduced through the merging of a branch, the merge commit will be identified as introduction of the bug and its ancestors will be ignored"
        }, {
          name: "--",
          description: "Stop taking subcommand arguments and options. Starts taking paths to bisect"
        }]
      }, {
        name: "bad",
        description: "Mark commits as bad",
        args: {
          name: "rev",
          isOptional: !0,
          generators: h.revs,
          suggestions: q
        }
      }, {
        name: "new",
        description: "Mark commits as new",
        args: {
          name: "rev",
          isOptional: !0,
          generators: h.revs,
          suggestions: q
        }
      }, {
        name: "old",
        description: "Mark commits as old",
        args: {
          name: "rev",
          isOptional: !0,
          generators: h.revs,
          suggestions: q,
          isVariadic: !0
        }
      }, {
        name: "good",
        description: "Mark commits as good",
        args: {
          name: "rev",
          isOptional: !0,
          generators: h.revs,
          suggestions: q,
          isVariadic: !0
        }
      }, {
        name: "next",
        description: "Find next bisection to test and check it out"
      }, {
        name: "terms",
        description: "Show the terms used for old and new commits (default: bad, good)",
        options: [{
          name: "--term-old",
          description: "You can get just the old (respectively new) term"
        }, {
          name: "--term-good",
          description: "You can get just the old (respectively new) term"
        }]
      }, {
        name: "skip",
        description: "Mark <rev>... untestable revisions",
        args: {
          name: "rev | range",
          isVariadic: !0,
          isOptional: !0,
          generators: h.revs,
          suggestions: q
        }
      }, {
        name: "reset",
        description: "Finish bisection search and go back to commit",
        args: {
          name: "commit",
          isOptional: !0,
          generators: h.commits,
          suggestions: q
        }
      }, {
        name: ["visualize", "view"],
        description: "See the currently remaining suspects in gitk"
      }, {
        name: "replay",
        description: "Replay bisection log",
        args: {
          name: "logfile",
          template: "filepaths"
        }
      }, {
        name: "log",
        description: "Show bisect log"
      }, {
        name: "run",
        description: "Use <cmd>... to automatically bisect",
        args: {
          name: "cmd",
          isVariadic: !0,
          isCommand: !0
        }
      }, {
        name: "help",
        args: {
          name: "Get help text"
        }
      }],
      args: {
        name: "paths",
        template: ["filepaths", "folders"]
      }
    }, {
      name: "grep",
      description: "Print lines matching a pattern"
    }, {
      name: "show",
      description: "Show various types of objects"
    }, {
      name: "branch",
      description: "List, create, or delete branches",
      options: [{
        name: ["-a", "--all"],
        exclusiveOn: ["-r", "--remotes"],
        description: "List both remote-tracking and local branches"
      }, {
        name: ["-d", "--delete"],
        description: "Delete fully merged branch",
        args: {
          generators: h.localOrRemoteBranches,
          isVariadic: !0,
          suggestions: [{
            name: ["-r", "--remotes"],
            description: "Deletes the remote-tracking branches"
          }]
        }
      }, {
        name: "-D",
        description: "Delete branch (even if not merged)",
        args: {
          generators: h.localOrRemoteBranches,
          isVariadic: !0,
          suggestions: [{
            name: ["-r", "--remotes"],
            description: "Deletes the remote-tracking branches"
          }]
        }
      }, {
        name: ["-m", "--move"],
        description: "Move/rename a branch and its reflog",
        args: [{
          generators: h.localBranches,
          filterStrategy: "fuzzy"
        }, {
          generators: h.localBranches,
          filterStrategy: "fuzzy"
        }]
      }, {
        name: "-M",
        description: "Move/rename a branch, even if target exists",
        args: [{
          generators: h.localBranches,
          filterStrategy: "fuzzy"
        }, {
          generators: h.localBranches,
          filterStrategy: "fuzzy"
        }]
      }, {
        name: ["-c", "--copy"],
        description: "Copy a branch and its reflog"
      }, {
        name: "-C",
        description: "Copy a branch, even if target exists"
      }, {
        name: ["-l", "--list"],
        description: "List branch names"
      }, {
        name: "--create-reflog",
        description: "Create the branch's reflog"
      }, {
        name: "--edit-description",
        description: "Edit the description for the branch",
        args: {
          generators: h.localBranches,
          filterStrategy: "fuzzy"
        }
      }, {
        name: ["-f", "--force"],
        description: "Force creation, move/rename, deletion"
      }, {
        name: "--merged",
        description: "Print only branches that are merged",
        args: {
          name: "commit"
        }
      }, {
        name: "--no-merged",
        description: "Print only branches that are not merged",
        args: {
          name: "commit"
        }
      }, {
        name: "--column",
        exclusiveOn: ["--no-column"],
        description: "List branches in columns [=<style>]"
      }, {
        name: "--no-column",
        exclusiveOn: ["--column"],
        description: "Doesn't display branch listing in columns"
      }, {
        name: "--sort",
        description: "Field name to sort on",
        args: {
          name: "key"
        }
      }, {
        name: "--points-at",
        description: "Print only branches of the object",
        args: {
          name: "object"
        }
      }, {
        name: ["-i", "--ignore-case"],
        description: "Sorting and filtering are case insensitive"
      }, {
        name: "--format",
        description: "Format to use for the output",
        args: {
          name: "format"
        }
      }, {
        name: ["-r", "--remotes"],
        exclusiveOn: ["-a", "--all"],
        description: "Lists or deletes (if used with -d) the remote-tracking branches"
      }, {
        name: "--show-current",
        description: "Prints the name of the current branch"
      }, {
        name: ["-v", "--verbose"],
        isRepeatable: 2,
        description: "Shows sha1 and commit subject line for each head, along with relationship to upstream branch when in list mode. If given twice, prints the path of the linked worktree and the name of the upstream branch"
      }, {
        name: ["-q", "--quiet"],
        description: "Suppress non-error messages"
      }, {
        name: "--abbrev",
        description: "Shows the shortest prefix that is at least <n> hexdigits long that uniquely refers the object",
        exclusiveOn: ["--no-abbrev"],
        args: {
          name: "Number"
        }
      }, {
        name: "--no-abbrev",
        exclusiveOn: ["--abbrev"],
        description: "Displays the full sha1s in the output listing"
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
        name: ["-u", "--set-upstream-to"],
        description: "Sets branch to upstream provided",
        args: {
          name: "upstream",
          isOptional: !0,
          generators: h.localBranches,
          filterStrategy: "fuzzy"
        }
      }, {
        name: "--unset-upstream",
        description: "Removes the upstream information",
        args: {
          name: "upstream",
          isOptional: !0,
          generators: h.localBranches,
          filterStrategy: "fuzzy"
        }
      }, {
        name: "--contains",
        description: "Only lists branches which contain the specified commit",
        args: {
          name: "commit",
          isOptional: !0,
          generators: h.commits
        }
      }, {
        name: "--no-contains",
        description: "Only lists branches which don't contain the specified commit",
        args: {
          name: "commit",
          isOptional: !0,
          generators: h.commits
        }
      }, {
        name: "--color",
        description: "Color branches to highlight current, local, and remote-tracking branches",
        exclusiveOn: ["--no-color"],
        args: {
          name: "when",
          isOptional: !0,
          suggestions: ["always", "never", "auto"]
        }
      }, {
        name: "--no-color",
        description: "Turns off branch colors",
        exclusiveOn: ["--color"]
      }]
    }