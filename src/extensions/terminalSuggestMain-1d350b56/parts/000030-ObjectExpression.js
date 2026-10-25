{
      name: "pull",
      description: "Integrate with another repository",
      options: [{
        name: ["--rebase", "-r"],
        isDangerous: !0,
        description: "Fetch the remote\u2019s copy of current branch and rebases it into the local copy",
        args: {
          isOptional: !0,
          name: "remote",
          generators: h.remotes,
          filterStrategy: "fuzzy",
          suggestions: ["false", "true", "merges", "preserve", "interactive"]
        }
      }, {
        name: "--no-rebase",
        description: "Override earlier --rebase"
      }, {
        name: "--commit",
        description: "Perform the merge and commit the result. This option can be used to override --no-commit"
      }, {
        name: "--no-commit",
        description: "Perform the merge and stop just before creating a merge commit, to give the user a chance to inspect and further tweak the merge result before committing"
      }, {
        name: ["--edit", "-e"],
        description: "Invoke an editor before committing successful mechanical merge to further edit the auto-generated merge message, so that the user can explain and justify the merge"
      }, {
        name: "--no-edit",
        description: "The --no-edit option can be used to accept the auto-generated message (this is generally discouraged). The --edit (or -e) option is still useful if you are giving a draft message with the -m option from the command line and want to edit it in the editor"
      }, {
        name: "--cleanup",
        description: "This option determines how the merge message will be cleaned up before committing. See git-commit[1] for more details. In addition, if the <mode> is given a value of scissors, scissors will be appended to MERGE_MSG before being passed on to the commit machinery in the case of a merge conflict",
        requiresSeparator: !0,
        args: {
          name: "mode",
          suggestions: ["strip", "whitespace", "verbatim", "scissors", "default"]
        }
      }, {
        name: "--ff",
        description: "When possible resolve the merge as a fast-forward (only update the branch pointer to match the merged branch; do not create a merge commit). When not possible (when the merged-in history is not a descendant of the current history), create a merge commit"
      }, {
        name: "--no-ff",
        description: "Create a merge commit in all cases, even when the merge could instead be resolved as a fast-forward"
      }, {
        name: "--ff-only",
        description: "Resolve the merge as a fast-forward when possible. When not possible, refuse to merge and exit with a non-zero status"
      }, {
        name: ["-S", "--gpg-sign"],
        description: "GPG-sign the resulting merge commit. The keyid argument is optional and defaults to the committer identity; if specified, it must be stuck to the option without a space",
        args: {
          name: "keyid",
          isOptional: !0
        }
      }, {
        name: "--no-gpg-sign",
        description: "Is useful to countermand both commit.gpgSign configuration variable, and earlier --gpg-sign"
      }, {
        name: "--log",
        description: "In addition to branch names, populate the log message with one-line descriptions from at most <n> actual commits that are being merged. See also git-fmt-merge-msg[1]",
        args: {
          name: "n",
          isOptional: !0
        }
      }, {
        name: "--no-log",
        description: "Do not list one-line descriptions from the actual commits being merged"
      }, {
        name: "--signoff",
        description: "Add a Signed-off-by trailer by the committer at the end of the commit log message. The meaning of a signoff depends on the project to which you\u2019re committing. For example, it may certify that the committer has the rights to submit the work under the project\u2019s license or agrees to some contributor representation, such as a Developer Certificate of Origin. (See http://developercertificate.org for the one used by the Linux kernel and Git projects.) Consult the documentation or leadership of the project to which you\u2019re contributing to understand how the signoffs are used in that project"
      }, {
        name: "--no-signoff",
        description: "Can be used to countermand an earlier --signoff option on the command line"
      }, {
        name: "--stat",
        description: "Show a diffstat at the end of the merge. The diffstat is also controlled by the configuration option merge.stat"
      }, {
        name: ["-n", "--no-stat"],
        description: "Do not show a diffstat at the end of the merge"
      }, {
        name: "--squash",
        description: "With --squash, --commit is not allowed, and will fail. Produce the working tree and index state as if a real merge happened (except for the merge information), but do not actually make a commit, move the HEAD, or record $GIT_DIR/MERGE_HEAD (to cause the next git commit command to create a merge commit). This allows you to create a single commit on top of the current branch whose effect is the same as merging another branch (or more in case of an octopus)"
      }, {
        name: "--no-squash",
        description: "Perform the merge and commit the result. This option can be used to override --squash"
      }, {
        name: "--no-verify",
        description: "This option bypasses the pre-merge and commit-msg hooks. See also githooks[5]"
      }, {
        name: ["-s", "--strategy"],
        description: "Use the given merge strategy; can be supplied more than once to specify them in the order they should be tried. If there is no -s option, a built-in list of strategies is used instead (git merge-recursive when merging a single head, git merge-octopus otherwise)",
        args: {
          name: "strategy",
          isVariadic: !0,
          suggestions: ["resolve", "recursive", "octopus", "ours", "subtree"]
        }
      }, {
        name: ["-X", "--strategy-option"],
        description: "Pass merge strategy specific option through to the merge strategy",
        args: {
          name: "option",
          suggestions: ["ours", "theirs", "patience", "diff-algorithm", "diff-algorithm=patience", "diff-algorithm=minimal", "diff-algorithm=histogram", "diff-algorithm=myers", "ignore-space-change", "ignore-all-space", "ignore-space-at-eol", "ignore-cr-at-eol", "renormalize", "no-renormalize", "no-renames", "find-renames", "subtree"]
        }
      }, {
        name: "--verify-signatures",
        description: "Verify that the tip commit of the side branch being merged is signed with a valid key, i.e. a key that has a valid uid: in the default trust model, this means the signing key has been signed by a trusted key. If the tip commit of the side branch is not signed with a valid key, the merge is aborted"
      }, {
        name: "--no-verify-signatures",
        description: "Do not verify that the tip commit of the side branch being merged is signed with a valid key"
      }, {
        name: "--summary",
        description: "Synonym to --stat ; this is deprecated and will be removed in the future"
      }, {
        name: "--no-summary",
        description: "Synonym to --no-stat ; this is deprecated and will be removed in the future"
      }, {
        name: ["-q", "--quiet"],
        description: "Operate quietly. Implies --no-progress"
      }, {
        name: ["-v", "--verbose"],
        description: "Be verbose"
      }, {
        name: "--autostash",
        description: "Automatically create a temporary stash entry before the operation begins, and apply it after the operation ends. This means that you can run the operation on a dirty worktree. However, use with care: the final stash application after a successful merge might result in non-trivial conflicts"
      }, {
        name: "--no-autostash",
        description: "Do not automatically create a temporary stash entry before the operation begins, and apply it after the operation ends"
      }, {
        name: "--allow-unrelated-histories",
        description: "By default, git merge command refuses to merge histories that do not share a common ancestor. This option can be used to override this safety when merging histories of two projects that started their lives independently. As that is a very rare occasion, no configuration variable to enable this by default exists and will not be added"
      }, {
        name: "--all",
        description: "Fetch all remotes"
      }, {
        name: ["-a", "--append"],
        description: "Append ref names and object names of fetched refs to the existing contents of .git/FETCH_HEAD"
      }, {
        name: "--atomic",
        description: "Use an atomic transaction to update local refs. Either all refs are updated, or on error, no refs are updated"
      }, {
        name: "--depth",
        requiresSeparator: !0,
        args: {
          name: "depth"
        },
        description: "Limit fetching to the specified number of commits from the tip of each remote branch history"
      }, {
        name: "--deepen",
        requiresSeparator: !0,
        args: {
          name: "depth"
        },
        description: "Similar to --depth, except it specifies the number of commits from the current shallow boundary instead of from the tip of each remote branch history"
      }, {
        name: "--shallow-since",
        requiresSeparator: !0,
        args: {
          name: "date"
        },
        description: "Deepen or shorten the history of a shallow repository to include all reachable commits after <date>"
      }, {
        name: "--shallow-exclude",
        requiresSeparator: !0,
        args: {
          name: "revision"
        },
        description: "Deepen or shorten the history of a shallow repository to exclude commits reachable from a specified remote branch or tag. This option can be specified multiple times"
      }, {
        name: "--unshallow",
        description: "If the source repository is shallow, fetch as much as possible so that the current repository has the same history as the source repository"
      }, {
        name: "--update-shallow",
        description: "By default when fetching from a shallow repository, git fetch refuses refs that require updating .git/shallow"
      }, {
        name: "--negotiation-tip",
        requiresSeparator: !0,
        args: {
          name: "commit|glob",
          generators: h.commits
        },
        description: "By default, Git will report, to the server, commits reachable from all local refs to find common commits in an attempt to reduce the size of the to-be-received packfile"
      }, {
        name: "--dry-run",
        description: "Show what would be done, without making any changes"
      }, {
        name: ["-f", "--force"],
        description: "This option overrides that check"
      }, {
        name: ["-k", "--keep"],
        description: "Keep downloaded pack"
      }, {
        name: ["-p", "--prune"],
        description: "Before fetching, remove any remote-tracking references that no longer exist on the remote"
      }, {
        name: ["-P", "--prune-tags"],
        description: "Before fetching, remove any local tags that no longer exist on the remote if --prune is enabled"
      }, {
        name: "--no-tags",
        description: "By default, tags that point at objects that are downloaded from the remote repository are fetched and stored locally. This option disables this automatic tag following"
      }, {
        name: "--refmap",
        requiresSeparator: !0,
        args: {
          name: "refspec"
        },
        description: "When fetching refs listed on the command line, use the specified refspec (can be given more than once) to map the refs to remote-tracking branches, instead of the values of remote.*.fetch configuration variables for the remote repository"
      }, {
        name: ["-t", "--tags"],
        description: "By default, tags that point at objects that are downloaded from the remote repository are fetched and stored locally. This option disables this automatic tag following"
      }, {
        name: "--recurse-submodules",
        requiresSeparator: !0,
        args: {
          name: "mode",
          isOptional: !0,
          suggestions: ["yes", "on-demand", "no"]
        },
        description: "When fetching refs listed on the command line, use the specified refspec (can be given more than once) to map the refs to remote-tracking branches, instead of the values of remote.*.fetch configuration variables for the remote repository"
      }, {
        name: "--no-recurse-submodules",
        description: "Disable recursive fetching of submodules (this has the same effect as using the --recurse-submodules=no option)"
      }, {
        name: ["-j", "--jobs"],
        args: {
          name: "n"
        },
        description: "Number of parallel children to be used for all forms of fetching"
      }, {
        name: "--set-upstream",
        description: "If the remote is fetched successfully, add upstream (tracking) reference, used by argument-less git-pull[1] and other commands"
      }, {
        name: "--upload-pack",
        args: {
          name: "upload-pack"
        },
        description: "When given, and the repository to fetch from is handled by git fetch-pack, --exec=<upload-pack> is passed to the command to specify non-default path for the command run on the other end"
      }, {
        name: "--progress",
        description: "Progress status is reported on the standard error stream by default when it is attached to a terminal, unless -q is specified"
      }, {
        name: ["-o", "--server-option"],
        args: {
          name: "option"
        },
        description: "Transmit the given string to the server when communicating using protocol version 2. The given string must not contain a NUL or LF character"
      }, {
        name: "--show-forced-updates",
        description: "By default, git checks if a branch is force-updated during fetch. This can be disabled through fetch.showForcedUpdates, but the --show-forced-updates option guarantees this check occurs"
      }, {
        name: "--no-show-forced-updates",
        description: "By default, git checks if a branch is force-updated during fetch. Pass --no-show-forced-updates or set fetch.showForcedUpdates to false to skip this check for performance reasons"
      }, {
        name: ["-4", "--ipv4"],
        description: "Use IPv4 addresses only, ignoring IPv6 addresses"
      }, {
        name: ["-6", "--ipv6"],
        description: "Use IPv6 addresses only, ignoring IPv4 addresses"
      }],
      args: [{
        name: "remote",
        isOptional: !0,
        generators: h.remotes,
        filterStrategy: "fuzzy"
      }, {
        name: "branch",
        isOptional: !0,
        generators: h.localBranches,
        filterStrategy: "fuzzy"
      }]
    }, {
      name: "diff",
      description: "Show changes between commits, commit and working tree, etc",
      options: [{
        name: "--staged",
        description: "Show difference between the files in the staging area and the latest version"
      }, {
        name: "--cached",
        description: "Show difference between staged changes and last commit"
      }, {
        name: "--help",
        description: "Shows different options"
      }, {
        name: "--numstat",
        description: "Shows number of added and deleted lines in decimal notation"
      }, {
        name: "--name-only",
        description: "Show only names of changed files"
      }, {
        name: "--shortstat",
        description: "Output only the last line of the --stat format containing total number of modified files"
      }, {
        name: "--stat",
        description: "Generate a diffstat",
        requiresSeparator: !0,
        args: {
          isOptional: !0,
          name: "[=< width >[,< name-width >[,< count >]]]"
        }
      }, {
        name: "--",
        description: "Separates paths from options for disambiguation purposes",
        args: {
          isVariadic: !0,
          optionsCanBreakVariadicArg: !1,
          template: "filepaths",
          name: "[< path >...]"
        }
      }],
      args: {
        name: "commit or file",
        isOptional: !0,
        isVariadic: !0,
        suggestions: q,
        generators: [h.commits, h.remoteLocalBranches, h.getChangedTrackedFiles]
      }
    }, {
      name: "reset",
      description: "Reset current HEAD to the specified state",
      options: [{
        name: "--keep",
        description: "Safe: files which are different between the current HEAD and the given commit. Will abort if there are uncommitted changes"
      }, {
        name: "--soft",
        description: "Remove the last commit from the current branch, but the file changes will stay in your working tree"
      }, {
        name: "--hard",
        description: "\u26A0\uFE0FWARNING: you will lose all uncommitted changes in addition to the changes introduced in the last commit"
      }, {
        name: "--mixed",
        description: "Keep the changes in your working tree but not on the index"
      }, {
        name: "-N",
        description: "Mark removed paths as intent-to-add",
        dependsOn: ["--mixed"]
      }, {
        name: "--merge",
        description: "Resets the index and updates the files in the working tree that are different between 'commit' and HEAD"
      }, {
        name: ["-q", "--quiet"],
        description: "Be quiet, only report errors",
        exclusiveOn: ["--no-quiet"]
      }, {
        name: "--no-quiet",
        description: "Inverse of --quiet",
        exclusiveOn: ["-q", "--quiet"]
      }, {
        name: "--pathspec-from-file",
        requiresSeparator: !0,
        description: "Pathspec is passed in file <file> instead of commandline args",
        args: {
          name: "file",
          template: ["folders", "filepaths"],
          suggestions: ["-"]
        }
      }, {
        name: "--pathspec-file-nul",
        description: "Pathspec elements are separated with NUL character",
        dependsOn: ["--pathspec-from-file"]
      }, {
        name: ["-p", "--patch"],
        description: "Interactively select hunks in the difference between the index and <tree-ish>"
      }],
      args: {
        isOptional: !0,
        isVariadic: !0,
        suggestions: q,
        generators: [h.treeish, h.commits, h.remoteLocalBranches]
      }
    }, {
      name: "log",
      description: "Show commit logs",
      options: [{
        name: "--follow",
        description: "Show history of given file",
        args: {
          name: "file",
          template: "filepaths"
        }
      }, {
        name: ["-q", "--quiet"],
        description: "Suppress diff output"
      }, {
        name: "--show-signature",
        description: "Check the validity of a signed commit"
      }, {
        name: "--source",
        description: "Show source"
      }, {
        name: "--oneline",
        description: "Show each commit as a single line"
      }, {
        name: ["-p", "-u", "--patch"],
        description: "Display the full diff of each commit"
      }, {
        name: "--stat",
        description: "Include which files were altered and the relative number of lines that were added or deleted from each of them"
      }, {
        name: "--grep",
        description: "Search for commits with a commit message that matches <pattern>",
        requiresSeparator: !0,
        args: {
          name: "pattern"
        }
      }, {
        name: "--author",
        description: "Search for commits by a particular author",
        requiresSeparator: !0,
        args: {
          name: "pattern"
        }
      }],
      args: [{
        name: "since",
        isOptional: !0,
        description: "Commit ID, branch name, HEAD, or revision reference",
        generators: h.commits,
        suggestions: q
      }, {
        name: "until",
        isOptional: !0,
        description: "Commit ID, branch name, HEAD, or revision reference",
        generators: h.commits,
        suggestions: q
      }]
    }, {
      name: "remote",
      description: "Manage remote repository",
      subcommands: [{
        name: "add",
        description: "Add a remote named <name> for the repository at <url>",
        args: [{
          name: "name"
        }, {
          name: "repository url"
        }],
        options: [{
          name: "-t",
          description: "A refspec to track only <branch> is created",
          args: {
            name: "branch"
          }
        }, {
          name: "-m",
          description: "A symbolic-ref refs/remotes/<name>/HEAD is set up to point at remote\u2019s <master> branch",
          args: {
            name: "master"
          }
        }, {
          name: "-f",
          description: "Git fetch <name> is run immediately after the remote information is set up"
        }, {
          name: "--tags",
          description: "Git fetch <name> imports every tag from the remote repository"
        }, {
          name: "--no-tags",
          description: "Git fetch <name> does not import tags from the remote repository"
        }, {
          name: "--mirror",
          requiresSeparator: !0,
          description: "Create fetch or push mirror",
          args: {
            suggestions: ["fetch", "push"]
          }
        }]
      }, {
        name: "set-head",
        description: "Sets or deletes the default branch",
        args: [{
          name: "name",
          generators: h.remotes,
          filterStrategy: "fuzzy"
        }, {
          name: "branch",
          isOptional: !0
        }],
        options: [{
          name: ["--auto", "-a"],
          description: "The remote is queried to determine its HEAD, then the symbolic-ref refs/remotes/<name>/HEAD is set to the same branch"
        }, {
          name: ["--delete", "-d"],
          description: "The symbolic ref refs/remotes/<name>/HEAD is deleted"
        }]
      }, {
        name: "set-branches",
        description: "Changes the list of branches tracked by the named remote. This can be used to track a subset of the available remote branches after the initial setup for a remote",
        options: [{
          name: "--add",
          description: "Instead of replacing the list of currently tracked branches, adds to that list"
        }],
        args: [{
          name: "name",
          generators: h.remotes,
          filterStrategy: "fuzzy"
        }, {
          name: "branch",
          isVariadic: !0
        }]
      }, {
        name: ["rm", "remove"],
        description: "Removes given remote [name]",
        args: {
          name: "remote",
          generators: h.remotes,
          filterStrategy: "fuzzy"
        }
      }, {
        name: "rename",
        description: "Removes given remote [name]",
        args: [{
          name: "old remote",
          generators: h.remotes,
          filterStrategy: "fuzzy"
        }, {
          name: "new remote name"
        }]
      }, {
        name: "get-url",
        description: "Retrieves the URLs for a remote",
        options: [{
          name: "--push",
          description: "Push URLs are queried rather than fetch URLs"
        }, {
          name: "--all",
          description: "All URLs for the remote will be listed"
        }],
        args: {
          name: "name",
          generators: h.remotes,
          filterStrategy: "fuzzy"
        }
      }, {
        name: "set-url",
        description: "Changes the URLs for the remote",
        args: [{
          name: "name",
          generators: h.remotes,
          filterStrategy: "fuzzy"
        }, {
          name: "newurl"
        }, {
          name: "oldurl",
          isOptional: !0
        }],
        options: [{
          name: "--push",
          description: "Push URLs are manipulated instead of fetch URLs"
        }, {
          name: "--add",
          description: "Instead of changing existing URLs, new URL is added"
        }, {
          name: "--delete",
          description: "Instead of changing existing URLs, all URLs matching regex <url> are deleted for remote <name>"
        }]
      }, {
        name: "show",
        description: "Gives some information about the remote [name]",
        args: {
          name: "name",
          isVariadic: !0,
          generators: h.remotes,
          filterStrategy: "fuzzy"
        },
        options: [{
          name: "-n",
          description: "The remote heads are not queried first with git ls-remote <name>; cached information is used instead"
        }]
      }, {
        name: "prune",
        description: "Equivalent to git fetch --prune [name], except that no new references will be fetched",
        args: {
          name: "name",
          isVariadic: !0,
          generators: h.remotes,
          filterStrategy: "fuzzy"
        },
        options: [{
          name: "-n"
        }, {
          name: "--dry-run",
          description: "Report what branches would be pruned, but do not actually prune them"
        }]
      }, {
        name: "update",
        description: "Fetch updates for remotes or remote groups in the repository as defined by remotes.<group>",
        options: [{
          name: ["-p", "--prune"],
          description: ""
        }],
        args: [{
          name: "group",
          isOptional: !0,
          isVariadic: !0
        }, {
          name: "remote",
          isOptional: !0,
          isVariadic: !0
        }]
      }],
      options: [{
        name: ["-v", "--verbose"],
        description: "Be a little more verbose and show remote url after name. NOTE: This must be placed between remote and subcommand"
      }]
    }, {
      name: "fetch",
      description: "Download objects and refs from another repository",
      args: [{
        name: "remote",
        isOptional: !0,
        generators: h.remotes,
        filterStrategy: "fuzzy"
      }, {
        name: "branch",
        isOptional: !0,
        generators: h.localBranches,
        filterStrategy: "fuzzy"
      }, {
        name: "refspec",
        isOptional: !0
      }],
      options: [{
        name: "--all",
        description: "Fetch all remotes"
      }, {
        name: ["-a", "--append"],
        description: "Append ref names and object names of fetched refs to the existing contents of .git/FETCH_HEAD"
      }, {
        name: "--atomic",
        description: "Use an atomic transaction to update local refs. Either all refs are updated, or on error, no refs are updated"
      }, {
        name: "--depth",
        requiresSeparator: !0,
        args: {
          name: "depth"
        },
        description: "Limit fetching to the specified number of commits from the tip of each remote branch history"
      }, {
        name: "--deepen",
        requiresSeparator: !0,
        args: {
          name: "depth"
        },
        description: "Similar to --depth, except it specifies the number of commits from the current shallow boundary instead of from the tip of each remote branch history"
      }, {
        name: "--shallow-since",
        requiresSeparator: !0,
        args: {
          name: "date"
        },
        description: "Deepen or shorten the history of a shallow repository to include all reachable commits after <date>"
      }, {
        name: "--shallow-exclude",
        requiresSeparator: !0,
        args: {
          name: "revision"
        },
        description: "Deepen or shorten the history of a shallow repository to exclude commits reachable from a specified remote branch or tag. This option can be specified multiple times"
      }, {
        name: "--unshallow",
        description: "If the source repository is shallow, fetch as much as possible so that the current repository has the same history as the source repository"
      }, {
        name: "--update-shallow",
        description: "By default when fetching from a shallow repository, git fetch refuses refs that require updating .git/shallow"
      }, {
        name: "--negotiation-tip",
        requiresSeparator: !0,
        args: {
          name: "commit|glob",
          generators: h.commits
        },
        description: "By default, Git will report, to the server, commits reachable from all local refs to find common commits in an attempt to reduce the size of the to-be-received packfile"
      }, {
        name: "--dry-run",
        description: "Show what would be done, without making any changes"
      }, {
        name: "--write-fetch-head",
        description: "Write the list of remote refs fetched in the FETCH_HEAD file directly under $GIT_DIR. This is the default"
      }, {
        name: "--no-write-fetch-head",
        description: "Tells Git not to write the file"
      }, {
        name: ["-f", "--force"],
        description: "This option overrides that check"
      }, {
        name: ["-k", "--keep"],
        description: "Keep downloaded pack"
      }, {
        name: "--multiple",
        description: "Allow several <repository> and <group> arguments to be specified. No <refspec>s may be specified"
      }, {
        name: ["--auto-maintenance", "--auto-gc"],
        description: "Run git maintenance run --auto at the end to perform automatic repository maintenance if"
      }, {
        name: ["--no-auto-maintenance", "--no-auto-gc"],
        description: "Don't run git maintenance run --auto at the end to perform automatic repository maintenance"
      }, {
        name: "--write-commit-graph",
        description: "Write a commit-graph after fetching. This overrides the config setting fetch.writeCommitGraph"
      }, {
        name: "--no-write-commit-graph",
        description: "Don't write a commit-graph after fetching. This overrides the config setting fetch.writeCommitGraph"
      }, {
        name: ["-p", "--prune"],
        description: "Before fetching, remove any remote-tracking references that no longer exist on the remote"
      }, {
        name: ["-P", "--prune-tags"],
        description: "Before fetching, remove any local tags that no longer exist on the remote if --prune is enabled"
      }, {
        name: ["-n", "--no-tags"],
        description: "By default, tags that point at objects that are downloaded from the remote repository are fetched and stored locally. This option disables this automatic tag following"
      }, {
        name: "--refmap",
        requiresSeparator: !0,
        args: {
          name: "refspec"
        },
        description: "When fetching refs listed on the command line, use the specified refspec (can be given more than once) to map the refs to remote-tracking branches, instead of the values of remote.*.fetch configuration variables for the remote repository"
      }, {
        name: ["-t", "--tags"],
        description: "By default, tags that point at objects that are downloaded from the remote repository are fetched and stored locally. This option disables this automatic tag following"
      }, {
        name: "--recurse-submodules",
        requiresSeparator: !0,
        args: {
          name: "mode",
          isOptional: !0,
          suggestions: ["yes", "on-demand", "no"]
        },
        description: "When fetching refs listed on the command line, use the specified refspec (can be given more than once) to map the refs to remote-tracking branches, instead of the values of remote.*.fetch configuration variables for the remote repository"
      }, {
        name: ["-j", "--jobs"],
        args: {
          name: "n"
        },
        description: "Number of parallel children to be used for all forms of fetching"
      }, {
        name: "--no-recurse-submodules",
        description: "Disable recursive fetching of submodules (this has the same effect as using the --recurse-submodules=no option)"
      }, {
        name: "--set-upstream",
        description: "If the remote is fetched successfully, add upstream (tracking) reference, used by argument-less git-pull[1] and other commands"
      }, {
        name: "--submodule-prefix",
        requiresSeparator: !0,
        args: {
          name: "path"
        },
        description: 'Prepend <path> to paths printed in informative messages such as \u201DFetching submodule foo". This option is used internally when recursing over submodules'
      }, {
        name: "--recurse-submodules-default",
        requiresSeparator: !0,
        args: {
          name: "mode",
          isOptional: !0,
          suggestions: ["yes", "on-demand"]
        },
        description: "This option is used internally to temporarily provide a non-negative default value for the --recurse-submodules option"
      }, {
        name: ["-u", "--update-head-ok"],
        description: "By default git fetch refuses to update the head which corresponds to the current branch. This flag disables the check. This is purely for the internal use for git pull to communicate with git fetch, and unless you are implementing your own Porcelain you are not supposed to use it"
      }, {
        name: "--upload-pack",
        args: {
          name: "upload-pack"
        },
        description: "When given, and the repository to fetch from is handled by git fetch-pack, --exec=<upload-pack> is passed to the command to specify non-default path for the command run on the other end"
      }, {
        name: ["-q", "--quiet"],
        description: "Pass --quiet to git-fetch-pack and silence any other internally used git commands. Progress is not reported to the standard error stream"
      }, {
        name: ["-v", "--verbose"],
        description: "Be verbose"
      }, {
        name: "--progress",
        description: "Progress status is reported on the standard error stream by default when it is attached to a terminal, unless -q is specified"
      }, {
        name: ["-o", "--server-option"],
        args: {
          name: "option"
        },
        description: "Transmit the given string to the server when communicating using protocol version 2. The given string must not contain a NUL or LF character"
      }, {
        name: "--show-forced-updates",
        description: "By default, git checks if a branch is force-updated during fetch. This can be disabled through fetch.showForcedUpdates, but the --show-forced-updates option guarantees this check occurs"
      }, {
        name: "--no-show-forced-updates",
        description: "By default, git checks if a branch is force-updated during fetch. Pass --no-show-forced-updates or set fetch.showForcedUpdates to false to skip this check for performance reasons"
      }, {
        name: ["-4", "--ipv4"],
        description: "Use IPv4 addresses only, ignoring IPv6 addresses"
      }, {
        name: ["-6", "--ipv6"],
        description: "Use IPv6 addresses only, ignoring IPv4 addresses"
      }, {
        name: "--stdin",
        description: 'Read refspecs, one per line, from stdin in addition to those provided as arguments. The "tag <name>" format is not supported'
      }]
    }