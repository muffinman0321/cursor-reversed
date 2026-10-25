{
      name: "checkout",
      description: "Switch branches or restore working tree files",
      options: [{
        name: ["-q", "--quiet"],
        description: "Quiet, suppress feedback messages"
      }, {
        name: "--progress",
        description: "Progress status is reported on the standard error stream by default when it is attached to a terminal, unless --quiet is specified. This flag enables progress reporting even if not attached to a terminal, regardless of --quiet"
      }, {
        name: "--no-progress",
        description: "Disable progress status reporting"
      }, {
        name: ["-f", "--force"],
        description: "When switching branches, proceed even if the index or the working tree differs from HEAD. This is used to throw away local changes"
      }, {
        name: ["-2", "--ours"],
        description: "When checking out paths from the index, check out stage #2 (ours) for unmerged paths"
      }, {
        name: ["-3", "--theirs"],
        description: "When checking out paths from the index, check out stage #3 (theirs) for unmerged paths"
      }, {
        name: "-b",
        description: "Create a new branch named <new_branch> and start it at <start_point>; see git-branch[1] for details",
        args: {
          name: "New Branch"
        }
      }, {
        name: "-B",
        description: "Creates the branch <new_branch> and start it at <start_point>; if it already exists, then reset it to <start_point>. This is equivalent to running 'git branch' with '-f'; see git-branch[1] for details",
        args: {
          name: "New Branch"
        }
      }, {
        name: ["-t", "--track"],
        description: "When creating a new branch, set up 'upstream' configuration"
      }, {
        name: "--no-track",
        description: "Do not set up 'upstream' configuration, even if the branch.autoSetupMerge configuration variable is true"
      }, {
        name: "--guess",
        description: "If <branch> is not found but there does exist a tracking branch in exactly one remote (call it <remote>) with a matching name, treat as equivalent to $ git checkout -b <branch> --track <remote>/<branch>"
      }, {
        name: "--no-guess",
        description: "Disable --guess"
      }, {
        name: "-l",
        description: "Create the new branch\u2019s reflog; see git-branch[1] for details"
      }, {
        name: ["-d", "--detach"],
        description: "Rather than checking out a branch to work on it, check out a commit for inspection and discardable experiments. This is the default behavior of git checkout <commit> when <commit> is not a branch name"
      }, {
        name: "--orphan",
        description: "Create a new orphan branch, named <new_branch>, started from <start_point> and switch to it",
        args: {
          name: "New Branch"
        }
      }, {
        name: "--ignore-skip-worktree-bits",
        description: "In sparse checkout mode, git checkout -- <paths> would update only entries matched by <paths> and sparse patterns in $GIT_DIR/info/sparse-checkout. This option ignores the sparse patterns and adds back any files in <paths>"
      }, {
        name: ["-m", "--merge"],
        description: "When switching branches, if you have local modifications to one or more files that are different between the current branch and the branch to which you are switching, the command refuses to switch branches in order to preserve your modifications in context"
      }, {
        name: "--conflict",
        description: "The same as --merge option above, but changes the way the conflicting hunks are presented, overriding the merge.conflictStyle configuration variable. Possible values are 'merge' (default) and 'diff3' (in addition to what is shown by 'merge' style, shows the original contents)",
        requiresSeparator: !0,
        args: {
          isOptional: !0,
          suggestions: ["merge", "diff3"]
        }
      }, {
        name: ["-p", "--patch"],
        description: "Interactively select hunks in the difference between the <tree-ish> (or the index, if unspecified) and the working tree"
      }, {
        name: "--ignore-other-worktrees",
        description: "Git checkout refuses when the wanted ref is already checked out by another worktree. This option makes it check the ref out anyway. In other words, the ref can be held by more than one worktree"
      }, {
        name: "--overwrite-ignore",
        description: "Silently overwrite ignored files when switching branches. This is the default behavior"
      }, {
        name: "--no-overwrite-ignore",
        description: "Use --no-overwrite-ignore to abort the operation when the new branch contains ignored files"
      }, {
        name: "--recurse-submodules",
        description: "Using --recurse-submodules will update the content of all active submodules according to the commit recorded in the superproject. If local modifications in a submodule would be overwritten the checkout will fail unless -f is used. If nothing (or --no-recurse-submodules) is used, submodules working trees will not be updated. Just like git-submodule[1], this will detach HEAD of the submodule"
      }, {
        name: "--no-recurse-submodules",
        description: "Submodules working trees will not be updated"
      }, {
        name: "--overlay",
        description: "In the default overlay mode, git checkout never removes files from the index or the working tree"
      }, {
        name: "--no-overlay",
        description: "When specifying --no-overlay, files that appear in the index and working tree, but not in <tree-ish> are removed, to make them match <tree-ish> exactly"
      }, {
        name: "--pathspec-from-file",
        description: "Pathspec is passed in <file> instead of commandline args",
        args: {
          name: "file",
          template: "filepaths"
        }
      }, {
        name: "--pathspec-file-nul",
        description: "Only meaningful with --pathspec-from-file"
      }],
      args: [{
        name: "branch, file, tag or commit",
        description: "Branch, file, tag or commit to switch to",
        isOptional: !0,
        filterStrategy: "fuzzy",
        generators: [h.remoteLocalBranches, h.tags, {
          template: ["filepaths", "folders"]
        }],
        suggestions: [{
          name: "-",
          description: "Switch to the last used branch",
          icon: "fig://icon?type=git"
        }, {
          name: "--",
          description: "Do not interpret more arguments as options",
          hidden: !0
        }]
      }, {
        name: "pathspec",
        description: "Limits the paths affected by the operation",
        isOptional: !0,
        isVariadic: !0,
        template: "filepaths"
      }]
    }, {
      name: "cherry-pick",
      description: "Apply the changes introduced by some existing commits",
      args: {
        name: "commit",
        description: "Commits to cherry-pick",
        isVariadic: !0,
        generators: h.commits
      },
      options: [{
        name: "--continue",
        description: "Continue the operation in progress using the information in .git/sequencer"
      }, {
        name: "--skip",
        description: "Skip the current commit and continue with the rest of the sequence"
      }, {
        name: "--quit",
        description: "Forget about the current operation in progress"
      }, {
        name: "--abort",
        description: "Cancel the operation and return to the pre-sequence state"
      }, {
        name: ["-e", "--edit"],
        description: "With this option, git cherry-pick will let you edit the commit message prior to committing"
      }, {
        name: "--cleanup",
        description: "This option determines how the commit message will be cleaned up before being passed on to the commit machinery",
        args: {
          name: "mode",
          description: "Determines how the supplied commit messaged should be cleaned up before committing",
          suggestions: [{
            name: "strip",
            description: "Strip leading and trailing empty lines, trailing whitepace, commentary and collapse consecutive empty lines"
          }, {
            name: "whitespace",
            description: "Same as strip except #commentary is not removed"
          }, {
            name: "verbatim",
            description: "Do not change the message at all"
          }, {
            name: "scissors",
            description: "Same as whitespace except that everything from (and including) the line found below is truncated"
          }, {
            name: "default",
            description: "Same as strip if the message is to be edited. Otherwise whitespace"
          }]
        }
      }, {
        name: "-x",
        description: 'When recording the commit, append a line that says "(cherry picked from commit ...)" to the original commit message in order to indicate which commit this change was cherry-picked from'
      }, {
        name: ["-m", "--mainline"],
        description: "Specifies the parent number (starting from 1) of the mainline and allows cherry-pick to replay the change relative to the specified parent",
        args: {
          name: "parent-number"
        }
      }, {
        name: ["-n", "--no-commit"],
        description: "Applies changes necessary to cherry-pick each named commit to your working tree and the index without making any commit"
      }, {
        name: ["-s", "--signoff"],
        description: "Add a Signed-off-by trailer at the end of the commit message"
      }, {
        name: ["-S", "--gpg-sign"],
        exclusiveOn: ["--no-gpg-sign"],
        description: "GPG-sign commits",
        args: {
          name: "keyid",
          description: "Must be stuck to the option without a space",
          isOptional: !0
        }
      }, {
        name: "--no-gpg-sign",
        exclusiveOn: ["-S", "--gpg-sign"],
        description: "Useful to countermand both commit.gpgSign configuration variable, and earlier --gpg-sign"
      }, {
        name: "--ff",
        description: "If the current HEAD is the same as the parent of the cherry-pick'ed commit, the a fast forward to this commit will be performed"
      }, {
        name: "--allow-empty",
        description: "Allow empty commits to be preserved automatically in a cherry-pick"
      }, {
        name: "--allow-empty-message",
        description: "Allow commits with empty messages to be cherry picked"
      }, {
        name: "--keep-redundant-commits",
        description: "Creates an empty commit object. Implies --allow-empty"
      }, {
        name: "--strategy",
        description: "Use the given merge strategy. Should only be used once",
        args: {
          name: "strategy",
          suggestions: ["resolve", "recursive", "octopus", "ours", "subtree"]
        }
      }, {
        name: ["-X", "--strategy-option"],
        description: "Pass the merge strategy-specific option through to the merge strategy",
        args: {
          name: "option",
          suggestions: ["ours", "theirs", "patience", "diff-algorithm", "diff-algorithm=patience", "diff-algorithm=minimal", "diff-algorithm=histogram", "diff-algorithm=myers", "ignore-space-change", "ignore-all-space", "ignore-space-at-eol", "ignore-cr-at-eol", "renormalize", "no-renormalize", "no-renames", "find-renames", "subtree"]
        }
      }, {
        name: "--rerere-autoupdate",
        exclusiveOn: ["--no-rerere-autoupdate"],
        description: "Allow the rerere mechanism to update the index with the result of auto-conflict resolution if possible"
      }, {
        name: "--no-rerere-autoupdate",
        exclusiveOn: ["--rerere-autoupdate"],
        description: "Do not allow the rerere mechanism to update the index with the result of auto-conflict resolution if possible"
      }]
    }, {
      name: "submodule",
      description: "Initialize, update or inspect submodules",
      subcommands: [{
        name: "add",
        description: "Add the given repository as a submodule at the given path to the changeset to be committed next to the current project",
        options: [{
          name: "-b",
          description: "Branch of repository to add as submodule",
          args: {
            name: "branch"
          }
        }, {
          name: ["-f", "--force"],
          description: "Allow adding an otherwise ignored submodule path"
        }, {
          name: "--name",
          description: "It sets the submodule\u2019s name to the given string instead of defaulting to its path",
          insertValue: "--name '{cursor}'",
          args: {
            name: "name",
            description: "Directory name"
          }
        }, {
          name: "--reference",
          description: "Remote repository to be cloned",
          args: {
            name: "repository",
            description: "Remote repository to be cloned"
          }
        }, {
          name: "--depth",
          description: "Create a shallow clone with a history truncated to the specified number of revisions",
          args: {
            name: "depth",
            description: "Specified number of revisions"
          }
        }, {
          name: "--",
          description: "End of subcommand options"
        }],
        args: [{
          name: "repository"
        }, {
          name: "path",
          isOptional: !0,
          template: "filepaths"
        }]
      }, {
        name: "status",
        description: "Show the status of the submodules",
        options: [{
          name: "--cached",
          description: "Will instead print the SHA-1 recorded in the superproject for each submodule"
        }, {
          name: "--recursive",
          description: "Will recurse into nested submodules, and show their status as well"
        }, {
          name: "--",
          description: "End of subcommand options"
        }],
        args: {
          name: "path",
          isOptional: !0,
          isVariadic: !0,
          template: "filepaths"
        }
      }, {
        name: "init",
        description: "Initialize the submodules recorded in the index",
        options: [{
          name: "--",
          description: "End of subcommand options"
        }],
        args: {
          name: "path",
          isOptional: !0,
          isVariadic: !0,
          template: "filepaths"
        }
      }, {
        name: "deinit",
        description: "Unregister the given submodules",
        options: [{
          name: ["-f", "--force"],
          description: "The submodule\u2019s working tree will be removed even if it contains local modifications"
        }, {
          name: "--all",
          description: "Unregister all submodules in the working tree"
        }, {
          name: "--",
          description: "End of subcommand options"
        }],
        args: {
          name: "path",
          isOptional: !0,
          isVariadic: !0,
          template: "filepaths"
        }
      }, {
        name: "update",
        description: "Update the registered submodules to match what the superproject expects by cloning missing submodules, fetching missing commits in submodules and updating the working tree of the submodules",
        options: [{
          name: "--init",
          description: "Initialize all submodules for which 'git submodule init' has not been called so far before updating"
        }, {
          name: "--remote",
          description: "Instead of using the superproject\u2019s recorded SHA-1 to update the submodule, use the status of the submodule\u2019s remote-tracking branch"
        }, {
          name: ["-N", "--no-fetch"],
          description: "Don\u2019t fetch new objects from the remote site"
        }, {
          name: "--no-recommend-shallow",
          description: "Ignore the suggestions"
        }, {
          name: "--recommend-shallow",
          description: "The initial clone of a submodule will use the recommended submodule.<name>.shallow as provided by the .gitmodules file"
        }, {
          name: ["-f", "--force"],
          description: "Throw away local changes in submodules when switching to a different commit; and always run a checkout operation in the submodule, even if the commit listed in the index of the containing repository matches the commit checked out in the submodule"
        }, {
          name: "--checkout",
          description: "The commit recorded in the superproject will be checked out in the submodule on a detached HEAD"
        }, {
          name: "--rebase",
          description: "The current branch of the submodule will be rebased onto the commit recorded in the superproject"
        }, {
          name: "--merge",
          description: "The commit recorded in the superproject will be merged into the current branch in the submodule"
        }, {
          name: "--reference",
          description: "Remote repository",
          args: {
            name: "repository"
          }
        }, {
          name: "--depth",
          description: "Create a shallow clone with a history truncated to the specified number of revisions",
          args: {
            name: "depth"
          }
        }, {
          name: "--recursive",
          description: "Traverse submodules recursively"
        }, {
          name: "--jobs",
          description: "Clone new submodules in parallel with as many jobs",
          args: {
            name: "n"
          }
        }, {
          name: "--single-branch",
          description: "Clone only one branch during update: HEAD or one specified by --branch"
        }, {
          name: "--no-single-branch",
          description: "Don't clone only one branch during update: HEAD or one specified by --branch"
        }, {
          name: "--",
          description: "End of subcommand options"
        }],
        args: {
          name: "path",
          isOptional: !0,
          isVariadic: !0,
          template: "filepaths"
        }
      }, {
        name: "set-branch",
        description: "Sets the default remote tracking branch for the submodule",
        options: [{
          name: ["-b", "--branch"],
          description: "Branch of repository to add as submodule",
          args: {
            name: "branch",
            description: "Remote branch to be specified"
          }
        }, {
          name: ["-d", "--default"],
          description: "Removes the submodule.<name>.branch configuration key, which causes the tracking branch to default to the remote HEAD"
        }, {
          name: "--",
          description: "End of subcommand options"
        }],
        args: {
          name: "path",
          description: "Path to submodule",
          template: "filepaths"
        }
      }, {
        name: "set-url",
        description: "Sets the URL of the specified submodule to <newurl>",
        options: [{
          name: "--",
          description: "End of command options"
        }],
        args: [{
          name: "path",
          description: "Path to specified submodule",
          template: "filepaths"
        }, {
          name: "newurl",
          description: "New url of submodule"
        }]
      }, {
        name: "summary",
        description: "Show commit summary between the given commit (defaults to HEAD) and working tree/index",
        options: [{
          name: "--cached",
          description: "This command will recurse into the registered submodules, and sync any nested submodules within"
        }, {
          name: "--files",
          description: "Show the series of commits in the submodule between the index of the super project and the working tree of the submodule"
        }, {
          name: "-n",
          description: "Limit the summary size (number of commits shown in total). Giving 0 will disable the summary; a negative number means unlimited (the default). This limit only applies to modified submodules. The size is always limited to 1 for added/deleted/typechanged submodules",
          args: {
            name: "n"
          }
        }, {
          name: "--summary-limit",
          description: "Limit the summary size (number of commits shown in total). Giving 0 will disable the summary; a negative number means unlimited (the default). This limit only applies to modified submodules. The size is always limited to 1 for added/deleted/typechanged submodules",
          args: {
            name: "n"
          }
        }, {
          name: "--",
          description: "Everything after this is an argument"
        }],
        args: [{
          name: "commit",
          isOptional: !0
        }, {
          name: "path",
          isOptional: !0,
          isVariadic: !0,
          template: "filepaths"
        }]
      }, {
        name: "foreach",
        description: "Evaluates an arbitrary shell command in each checked out submodule",
        options: [{
          name: "--recursive",
          description: "This command will recurse into the registered submodules, and sync any nested submodules within"
        }],
        args: {
          name: "command"
        }
      }, {
        name: "sync",
        description: "Synchronizes submodules' remote URL configuration setting to the value specified in .gitmodules",
        options: [{
          name: "--recursive",
          description: "This command will recurse into the registered submodules, and sync any nested submodules within"
        }, {
          name: "--",
          description: "Everything after this is an argument"
        }],
        args: {
          name: "path",
          isOptional: !0,
          isVariadic: !0,
          template: "filepaths"
        }
      }, {
        name: "absorbgitdirs",
        description: "If a git directory of a submodule is inside the submodule, move the git directory of the submodule into its superproject\u2019s $GIT_DIR/modules path and then connect the git directory and its working directory by setting the core.worktree and adding a .git file pointing to the git directory embedded in the superprojects git directory"
      }],
      options: [{
        name: ["-q", "--quiet"],
        description: "Only print error messages"
      }, {
        name: "--cached",
        description: "The commit stored in the index is used instead"
      }]
    }, {
      name: "merge",
      description: "Join two or more development histories together",
      args: {
        name: "branch",
        filterStrategy: "fuzzy",
        generators: h.remoteLocalBranches,
        isVariadic: !0,
        isOptional: !0,
        suggestions: [{
          name: "-",
          description: "Shorthand for the previous branch"
        }]
      },
      options: [{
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
        name: "--progress",
        description: "Turn progress on/off explicitly. If neither is specified, progress is shown if standard error is connected to a terminal. Note that not all merge strategies may support progress reporting"
      }, {
        name: "--no-progress",
        description: "Turn progress on/off explicitly. If neither is specified, progress is shown if standard error is connected to a terminal. Note that not all merge strategies may support progress reporting"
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
        name: "-m",
        description: "Set the commit message to be used for the merge commit (in case one is created). If --log is specified, a shortlog of the commits being merged will be appended to the specified message. The git fmt-merge-msg command can be used to give a good default for automated git merge invocations. The automated message can include the branch description",
        args: {
          name: "message"
        }
      }, {
        name: ["-F", "--file"],
        description: "Read the commit message to be used for the merge commit (in case one is created). If --log is specified, a shortlog of the commits being merged will be appended to the specified message",
        args: {
          name: "file",
          template: "filepaths"
        }
      }, {
        name: "--rerere-autoupdate",
        description: "Allow the rerere mechanism to update the index with the result of auto-conflict resolution if possible"
      }, {
        name: "--no-rerere-autoupdate",
        description: "Do not allow the rerere mechanism to update the index with the result of auto-conflict resolution if possible"
      }, {
        name: "--overwrite-ignore",
        description: "Silently overwrite ignored files from the merge result. This is the default behavior. Use --no-overwrite-ignore to abort"
      }, {
        name: "--no-overwrite-ignore",
        description: "Do not silently overwrite ignored files from the merge result"
      }, {
        name: "--abort",
        description: "Abort the current conflict resolution process, and try to reconstruct the pre-merge state. If an autostash entry is present, apply it to the worktree. If there were uncommitted worktree changes present when the merge started, git merge --abort will in some cases be unable to reconstruct these changes. It is therefore recommended to always commit or stash your changes before running git merge. git merge --abort is equivalent to git reset --merge when MERGE_HEAD is present unless MERGE_AUTOSTASH is also present in which case git merge --abort applies the stash entry to the worktree whereas git reset --merge will save the stashed changes in the stash list"
      }, {
        name: "--quit",
        description: "Forget about the current merge in progress. Leave the index and the working tree as-is. If MERGE_AUTOSTASH is present, the stash entry will be saved to the stash list"
      }, {
        name: "--continue",
        description: "After a git merge stops due to conflicts you can conclude the merge by running git merge --continue (see 'HOW TO RESOLVE CONFLICTS' section below)"
      }]
    }, {
      name: "mergetool",
      description: "Open the git tool to fix conflicts"
    }, {
      name: "tag",
      description: "Create, list, delete or verify a tag object signed with GPG",
      options: [{
        name: ["-l", "--list"],
        description: "List tag names"
      }, {
        name: "-n",
        description: "Print <n> lines of each tag message",
        args: {
          name: "n",
          suggestions: [{
            name: "1"
          }, {
            name: "2"
          }, {
            name: "3"
          }]
        }
      }, {
        name: ["-d", "--delete"],
        description: "Delete tags"
      }, {
        name: ["-v", "--verify"],
        description: "Verify tags"
      }, {
        name: ["-a", "--annotate"],
        description: "Annotated tag, needs a message"
      }, {
        name: ["-m", "--message"],
        insertValue: "-m '{cursor}'",
        description: "Tag message",
        args: {
          name: "message"
        }
      }, {
        name: "--points-at",
        description: "List tags of the given object",
        args: {
          name: "object",
          generators: h.commits,
          suggestions: q
        }
      }],
      args: {
        name: "tagname",
        description: "Select a tag",
        generators: h.tags,
        isOptional: !0
      }
    }