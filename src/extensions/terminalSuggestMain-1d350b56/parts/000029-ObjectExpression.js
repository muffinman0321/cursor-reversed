{
      name: "rebase",
      description: "Reapply commits on top of another base tip",
      options: [{
        name: "--onto",
        description: "Starting point at which to create the new commits. If the --onto option is not specified, the starting point is <upstream>. May be any valid commit, and not just an existing branch name. As a special case, you may use 'A...B' as a shortcut for the merge base of A and B if there is exactly one merge base. You can leave out at most one of A and B, in which case it defaults to HEAD",
        args: {
          name: "newbase",
          generators: h.commits
        }
      }, {
        name: "--keep-base",
        description: "Set the starting point at which to create the new commits to the merge base of <upstream> <branch>. Running git rebase --keep-base <upstream> <branch> is equivalent to running git rebase --onto <upstream>\u2026\u200B <upstream>. This option is useful in the case where one is developing a feature on top of an upstream branch. While the feature is being worked on, the upstream branch may advance and it may not be the best idea to keep rebasing on top of the upstream but to keep the base commit as-is. Although both this option and --fork-point find the merge base between <upstream> and <branch>, this option uses the merge base as the starting point on which new commits will be created, whereas --fork-point uses the merge base to determine the set of commits which will be rebased"
      }, {
        name: "--continue",
        description: "Restart the rebasing process after having resolved a merge conflict"
      }, {
        name: "--abort",
        description: "Abort the rebase operation and reset HEAD to the original branch. If <branch> was provided when the rebase operation was started, then HEAD will be reset to <branch>. Otherwise HEAD will be reset to where it was when the rebase operation was started"
      }, {
        name: "--quit",
        description: "Abort the rebase operation but HEAD is not reset back to the original branch. The index and working tree are also left unchanged as a result. If a temporary stash entry was created using --autostash, it will be saved to the stash list"
      }, {
        name: "--apply",
        description: "Use applying strategies to rebase (calling git-am internally). This option may become a no-op in the future once the merge backend handles everything the apply one does"
      }, {
        name: "--empty",
        description: "How to handle commits that are not empty to start and are not clean cherry-picks of any upstream commit, but which become empty after rebasing (because they contain a subset of already upstream changes). With drop (the default), commits that become empty are dropped. With keep, such commits are kept. With ask (implied by --interactive), the rebase will halt when an empty commit is applied allowing you to choose whether to drop it, edit files more, or just commit the empty changes. Other options, like --exec, will use the default of drop unless -i/--interactive is explicitly specified. Note that commits which start empty are kept (unless --no-keep-empty is specified), and commits which are clean cherry-picks (as determined by git log --cherry-mark ...) are detected and dropped as a preliminary step (unless --reapply-cherry-picks is passed)",
        args: {
          isOptional: !0,
          suggestions: ["drop", "keep", "ask"]
        }
      }, {
        name: "--no-keep-empty",
        description: "Do not keep commits that start empty before the rebase (i.e. that do not change anything from its parent) in the result. The default is to keep commits which start empty, since creating such commits requires passing the --allow-empty override flag to git commit, signifying that a user is very intentionally creating such a commit and thus wants to keep it. Usage of this flag will probably be rare, since you can get rid of commits that start empty by just firing up an interactive rebase and removing the lines corresponding to the commits you don\u2019t want. This flag exists as a convenient shortcut, such as for cases where external tools generate many empty commits and you want them all removed. For commits which do not start empty but become empty after rebasing, see the --empty flag"
      }, {
        name: "--keep-empty",
        description: "Keep commits that start empty before the rebase (i.e. that do not change anything from its parent) in the result. The default is to keep commits which start empty, since creating such commits requires passing the --allow-empty override flag to git commit, signifying that a user is very intentionally creating such a commit and thus wants to keep it. Usage of this flag will probably be rare, since you can get rid of commits that start empty by just firing up an interactive rebase and removing the lines corresponding to the commits you don\u2019t want. This flag exists as a convenient shortcut, such as for cases where external tools generate many empty commits and you want them all removed. For commits which do not start empty but become empty after rebasing, see the --empty flag"
      }, {
        name: "--reapply-cherry-picks",
        description: "Reapply all clean cherry-picks of any upstream commit instead of preemptively dropping them. (If these commits then become empty after rebasing, because they contain a subset of already upstream changes, the behavior towards them is controlled by the --empty flag). By default (or if --no-reapply-cherry-picks is given), these commits will be automatically dropped. Because this necessitates reading all upstream commits, this can be expensive in repos with a large number of upstream commits that need to be read. --reapply-cherry-picks allows rebase to forgo reading all upstream commits, potentially improving performance"
      }, {
        name: "--no-reapply-cherry-picks",
        description: "Do not reapply all clean cherry-picks of any upstream commit instead of preemptively dropping them"
      }, {
        name: "--allow-empty-message",
        description: "No-op. Rebasing commits with an empty message used to fail and this option would override that behavior, allowing commits with empty messages to be rebased. Now commits with an empty message do not cause rebasing to halt"
      }, {
        name: "--skip",
        description: "Restart the rebasing process by skipping the current patch"
      }, {
        name: "--edit-todo",
        description: "Edit the todo list during an interactive rebase"
      }, {
        name: "--show-current-patch",
        description: "Show the current patch in an interactive rebase or when rebase is stopped because of conflicts. This is the equivalent of git show REBASE_HEAD"
      }, {
        name: ["-m", "--merge"],
        description: "Use merging strategies to rebase. When the recursive (default) merge strategy is used, this allows rebase to be aware of renames on the upstream side. This is the default. Note that a rebase merge works by replaying each commit from the working branch on top of the <upstream> branch. Because of this, when a merge conflict happens, the side reported as ours is the so-far rebased series, starting with <upstream>, and theirs is the working branch. In other words, the sides are swapped"
      }, {
        name: ["-s", "--strategy"],
        isRepeatable: !0,
        description: "Use the given merge strategy. If there is no -s option git merge-recursive is used instead. This implies --merge. Because git rebase replays each commit from the working branch on top of the <upstream> branch using the given strategy, using the ours strategy simply empties all patches from the <branch>, which makes little sense",
        args: {
          name: "strategy",
          isVariadic: !0,
          suggestions: ["resolve", "recursive", "octopus", "ours", "subtree"]
        }
      }, {
        name: ["-X", "--strategy-option"],
        description: "Pass the <strategy-option> through to the merge strategy. This implies --merge and, if no strategy has been specified, -s recursive. Note the reversal of ours and theirs as noted above for the -m option",
        args: {
          name: "option",
          suggestions: ["ours", "theirs", "patience", "diff-algorithm", "diff-algorithm=patience", "diff-algorithm=minimal", "diff-algorithm=histogram", "diff-algorithm=myers", "ignore-space-change", "ignore-all-space", "ignore-space-at-eol", "ignore-cr-at-eol", "renormalize", "no-renormalize", "no-renames", "find-renames", "subtree"]
        }
      }, {
        name: "--rerere-autoupdate",
        description: "Allow the rerere mechanism to update the index with the result of auto-conflict resolution if possible"
      }, {
        name: "--no-rerere-autoupdate",
        description: "Allow the rerere mechanism to update the index with the result of auto-conflict resolution if possible"
      }, {
        name: ["-S", "--gpg-sign"],
        description: "GPG-sign commits. The keyid argument is optional and defaults to the committer identity; if specified, it must be stuck to the option without a space. --no-gpg-sign is useful to countermand both commit.gpgSign configuration variable, and earlier --gpg-sign",
        args: {
          name: "keyid",
          isOptional: !0
        }
      }, {
        name: "--no-gpg-sign",
        description: "Do not GPG-sign commits.--no-gpg-sign is useful to countermand both commit.gpgSign configuration variable, and earlier --gpg-sign"
      }, {
        name: ["-q", "--quiet"],
        description: "Be quiet. Implies --no-stat"
      }, {
        name: ["-v", "--verbose"],
        description: "Be verbose. Implies --stat"
      }, {
        name: "--stat",
        description: "Show a diffstat of what changed upstream since the last rebase. The diffstat is also controlled by the configuration option rebase.stat"
      }, {
        name: ["-n", "--no-stat"],
        description: "Do not show a diffstat as part of the rebase process"
      }, {
        name: "--no-verify",
        description: "This option bypasses the pre-rebase hook. See also githooks[5]"
      }, {
        name: "--verify",
        description: "Allows the pre-rebase hook to run, which is the default. This option can be used to override --no-verify. See also githooks[5]"
      }, {
        name: "-C",
        description: "Ensure at least <n> lines of surrounding context match before and after each change. When fewer lines of surrounding context exist they all must match. By default no context is ever ignored. Implies --apply",
        args: {
          name: "n"
        }
      }, {
        name: ["--no-ff", "--force-rebase", "-f"],
        description: "Individually replay all rebased commits instead of fast-forwarding over the unchanged ones. This ensures that the entire history of the rebased branch is composed of new commits. You may find this helpful after reverting a topic branch merge, as this option recreates the topic branch with fresh commits so it can be remerged successfully without needing to 'revert the reversion' (see the revert-a-faulty-merge How-To for details)"
      }, {
        name: "--fork-point",
        description: "Use reflog to find a better common ancestor between <upstream> and <branch> when calculating which commits have been introduced by <branch>. When --fork-point is active, fork_point will be used instead of <upstream> to calculate the set of commits to rebase, where fork_point is the result of git merge-base --fork-point <upstream> <branch> command (see git-merge-base[1]). If fork_point ends up being empty, the <upstream> will be used as a fallback. If <upstream> is given on the command line, then the default is --no-fork-point, otherwise the default is --fork-point. If your branch was based on <upstream> but <upstream> was rewound and your branch contains commits which were dropped, this option can be used with --keep-base in order to drop those commits from your branch"
      }, {
        name: "--no-fork-point",
        description: "Do not use reflog to find a better common ancestor between <upstream> and <branch> when calculating which commits have been introduced by <branch>. When --fork-point is active, fork_point will be used instead of <upstream> to calculate the set of commits to rebase, where fork_point is the result of git merge-base --fork-point <upstream> <branch> command (see git-merge-base[1]). If fork_point ends up being empty, the <upstream> will be used as a fallback. If <upstream> is given on the command line, then the default is --no-fork-point, otherwise the default is --fork-point. If your branch was based on <upstream> but <upstream> was rewound and your branch contains commits which were dropped, this option can be used with --keep-base in order to drop those commits from your branch"
      }, {
        name: "--ignore-whitespace",
        description: "Ignore whitespace differences when trying to reconcile differences. Currently, each backend implements an approximation of this behavior: apply backend: When applying a patch, ignore changes in whitespace in context lines. Unfortunately, this means that if the 'old' lines being replaced by the patch differ only in whitespace from the existing file, you will get a merge conflict instead of a successful patch application. merge backend: Treat lines with only whitespace changes as unchanged when merging. Unfortunately, this means that any patch hunks that were intended to modify whitespace and nothing else will be dropped, even if the other side had no changes that conflicted"
      }, {
        name: "--whitespace",
        description: "This flag is passed to the git apply program (see git-apply[1]) that applies the patch. Implies --apply",
        args: {
          name: "option"
        }
      }, {
        name: "--committer-date-is-author-date",
        description: "Instead of using the current time as the committer date, use the author date of the commit being rebased as the committer date. This option implies --force-rebase"
      }, {
        name: ["--ignore-date", "--reset-author-date"],
        description: "Instead of using the author date of the original commit, use the current time as the author date of the rebased commit. This option implies --force-rebase"
      }, {
        name: "--signoff",
        description: "Add a Signed-off-by trailer to all the rebased commits. Note that if --interactive is given then only commits marked to be picked, edited or reworded will have the trailer added"
      }, {
        name: ["-i", "--interactive"],
        description: "Make a list of the commits which are about to be rebased. Let the user edit that list before rebasing. This mode can also be used to split commits (see SPLITTING COMMITS below). The commit list format can be changed by setting the configuration option rebase.instructionFormat. A customized instruction format will automatically have the long commit hash prepended to the format"
      }, {
        name: ["-r", "--rebase-merges"],
        description: "By default, a rebase will simply drop merge commits from the todo list, and put the rebased commits into a single, linear branch. With --rebase-merges, the rebase will instead try to preserve the branching structure within the commits that are to be rebased, by recreating the merge commits. Any resolved merge conflicts or manual amendments in these merge commits will have to be resolved/re-applied manually. By default, or when no-rebase-cousins was specified, commits which do not have <upstream> as direct ancestor will keep their original branch point, i.e. commits that would be excluded by git-log[1]'s --ancestry-path option will keep their original ancestry by default. If the rebase-cousins mode is turned on, such commits are instead rebased onto <upstream> (or <onto>, if specified). The --rebase-merges mode is similar in spirit to the deprecated --preserve-merges but works with interactive rebases, where commits can be reordered, inserted and dropped at will. It is currently only possible to recreate the merge commits using the recursive merge strategy; Different merge strategies can be used only via explicit exec git merge -s <strategy> [...] commands",
        args: {
          name: "mode",
          isOptional: !0,
          suggestions: ["rebase-cousins", "no-rebase-cousins"]
        }
      }, {
        name: ["-x", "--exec"],
        insertValue: "-x '{cursor}'",
        description: "Append 'exec <cmd>' after each line creating a commit in the final history. <cmd> will be interpreted as one or more shell commands. Any command that fails will interrupt the rebase, with exit code 1. You may execute several commands by either using one instance of --exec with several commands: git rebase -i --exec 'cmd1 && cmd2 && ...' or by giving more than one --exec: git rebase -i --exec 'cmd1' --exec 'cmd2' --exec ... If --autosquash is used, 'exec' lines will not be appended for the intermediate commits, and will only appear at the end of each squash/fixup series. This uses the --interactive machinery internally, but it can be run without an explicit --interactive",
        args: {
          name: "cmd"
        }
      }, {
        name: "--root",
        description: "Rebase all commits reachable from <branch>, instead of limiting them with an <upstream>. This allows you to rebase the root commit(s) on a branch. When used with --onto, it will skip changes already contained in <newbase> (instead of <upstream>) whereas without --onto it will operate on every change. When used together with both --onto and --preserve-merges, all root commits will be rewritten to have <newbase> as parent instead"
      }, {
        name: "--autosquash",
        description: "When the commit log message begins with 'squash! \u2026\u200B' (or 'fixup! \u2026\u200B'), and there is already a commit in the todo list that matches the same ..., automatically modify the todo list of rebase -i so that the commit marked for squashing comes right after the commit to be modified, and change the action of the moved commit from pick to squash (or fixup). A commit matches the ... if the commit subject matches, or if the ... refers to the commit\u2019s hash. As a fall-back, partial matches of the commit subject work, too. The recommended way to create fixup/squash commits is by using the --fixup/--squash options of git-commit[1]"
      }, {
        name: "--no-autosquash",
        description: "When the commit log message begins with 'squash! \u2026' (or 'fixup! \u2026'), and there is already a commit in the todo list that matches the same ..., automatically modify the todo list of rebase -i so that the commit marked for squashing comes right after the commit to be modified, and change the action of the moved commit from pick to squash (or fixup). A commit matches the ... if the commit subject matches, or if the ... refers to the commit\u2019s hash. As a fall-back, partial matches of the commit subject work, too. The recommended way to create fixup/squash commits is by using the --fixup/--squash options of git-commit[1]"
      }, {
        name: "--autostash",
        description: "Automatically create a temporary stash entry before the operation begins, and apply it after the operation ends. This means that you can run rebase on a dirty worktree. However, use with care: the final stash application after a successful rebase might result in non-trivial conflicts"
      }, {
        name: "--no-autostash",
        description: "Do not automatically create a temporary stash entry before the operation begins, and apply it after the operation ends. This means that you can run rebase on a dirty worktree. However, use with care: the final stash application after a successful rebase might result in non-trivial conflicts"
      }, {
        name: "--reschedule-failed-exec",
        description: "Automatically reschedule exec commands that failed. This only makes sense in interactive mode (or when an --exec option was provided)"
      }, {
        name: "--no-reschedule-failed-exec",
        description: "Do not automatically reschedule exec commands that failed. This only makes sense in interactive mode (or when an --exec option was provided)"
      }],
      args: [{
        name: "base",
        generators: h.localBranches,
        suggestions: [{
          name: "-",
          description: "Use the last ref as the base"
        }],
        filterStrategy: "fuzzy",
        isOptional: !0
      }, {
        name: "new base",
        generators: h.localBranches,
        filterStrategy: "fuzzy",
        isOptional: !0
      }]
    }, {
      name: "add",
      description: "Add file contents to the index",
      options: Sn,
      args: {
        name: "pathspec",
        isVariadic: !0,
        isOptional: !0,
        generators: [h.files_for_staging, {
          template: "folders"
        }]
      }
    }, {
      name: "stage",
      description: "Add file contents to the staging area",
      options: Sn,
      args: {
        name: "pathspec",
        isVariadic: !0,
        isOptional: !0,
        generators: h.files_for_staging
      }
    }, {
      name: "status",
      description: "Show the working tree status",
      options: [{
        name: ["-s", "--short"],
        description: "Give the output in the short-format"
      }, {
        name: ["-v", "--verbose"],
        description: "Be verbose"
      }, {
        name: ["-b", "--branch"],
        description: "Show branch information"
      }, {
        name: "--show-stash",
        description: "Show stash information"
      }, {
        name: "--porcelain",
        description: "Give the output in the short-format",
        args: {
          name: "version",
          isOptional: !0
        }
      }, {
        name: "--ahead-behind",
        description: "Display full ahead/behind values"
      }, {
        name: "--no-ahead-behind",
        description: "Do not display full ahead/behind values"
      }, {
        name: "--column",
        description: "Display full ahead/behind values",
        args: {
          name: "options",
          description: "Defaults to always",
          isOptional: !0
        }
      }, {
        name: "--no-column",
        description: "Do not display untracked files in columns",
        args: {
          name: "options",
          description: "Defaults to never",
          isOptional: !0
        }
      }, {
        name: "--long",
        description: "Show status in long format (default)"
      }, {
        name: ["-z", "--null"],
        description: "Terminate entries with NUL"
      }, {
        name: ["-u", "--untracked-files"],
        description: "Show untracked files",
        args: {
          isOptional: !0,
          suggestions: [{
            name: "all",
            description: "(Default)"
          }, {
            name: "normal"
          }, {
            name: "no"
          }]
        }
      }, {
        name: "--ignore-submodules",
        description: "Ignore changes to submodules when looking for changes",
        args: {
          name: "when",
          isOptional: !0,
          suggestions: [{
            name: "all",
            description: "(Default)"
          }, {
            name: "dirty"
          }, {
            name: "untracked"
          }, {
            name: "none"
          }]
        }
      }, {
        name: "--ignored",
        description: "Show ignored files",
        args: {
          isOptional: !0,
          suggestions: [{
            name: "traditional",
            description: "(Default)"
          }, {
            name: "matching"
          }, {
            name: "no"
          }]
        }
      }, {
        name: "--no-renames",
        description: "Do not detect renames"
      }, {
        name: "--renames",
        description: "Turn on rename detection regardless of user configuration"
      }, {
        name: "--find-renames",
        description: "Turn on rename detection, optionally setting the similarity threshold",
        args: {
          name: "n",
          isOptional: !0
        }
      }],
      args: {
        name: "pathspec",
        isVariadic: !0,
        isOptional: !0,
        generators: h.files_for_staging
      }
    }, {
      name: "clean",
      description: "Shows which files would be removed from working directory",
      options: [{
        name: "-d",
        description: "Normally, when no <path> is specified, git clean will not recurse into untracked directories to avoid removing too much. Specify -d to have it recurse into such directories as well. If any paths are specified, -d is irrelevant; all untracked files matching the specified paths (with exceptions for nested git directories mentioned under --force) will be removed"
      }, {
        name: ["-f", "--force"],
        description: "If the Git configuration variable clean.requireForce is not set to false, git clean will refuse to delete files or directories unless given -f or -i"
      }, {
        name: ["-i", "--interactive"],
        description: "Show what would be done and clean files interactively"
      }, {
        name: ["-n", "--dry-run"],
        description: "Don\u2019t actually remove anything, just show what would be done"
      }, {
        name: ["-q", "--quiet"],
        description: "Be quiet, only report errors, but not the files that are successfully removed"
      }, {
        name: ["-e", "--exclude"],
        description: "Use the given exclude pattern in addition to the standard ignore rules",
        args: {
          name: "pattern"
        }
      }, {
        name: "-x",
        description: "Don\u2019t use the standard ignore rules (see gitignore(5)), but still use the ignore rules given with -e options from the command line. This allows removing all untracked files, including build products. This can be used (possibly in conjunction with git restore or git reset) to create a pristine working directory to test a clean build"
      }, {
        name: "-X",
        description: "Remove only files ignored by Git. This may be useful to rebuild everything from scratch, but keep manually created files"
      }],
      args: {
        name: "path",
        template: "filepaths"
      }
    }, {
      name: "revert",
      description: "Create new commit that undoes all of the changes made in <commit>, then apply it to the current branch",
      args: {
        name: "commit",
        isOptional: !0,
        generators: h.commits
      }
    }, {
      name: "ls-remote",
      description: "List references in a remote repository"
    }, {
      name: "push",
      description: "Update remote refs",
      options: [{
        name: "--all",
        description: "Push all branches (i.e. refs under refs/heads/); cannot be used with other <refspec>"
      }, {
        name: "--prune",
        description: "Remove remote branches that don't have a local counterpart"
      }, {
        name: "--mirror",
        description: "Instead of naming each ref to push, specifies that all refs under refs/ be mirrored to the remote repository"
      }, {
        name: ["-n", "--dry-run"],
        description: "Do everything except actually send the updates"
      }, {
        name: "--porcelain",
        description: "Produce machine-readable output. The output status line for each ref will be tab-separated and sent to stdout instead of stderr"
      }, {
        name: ["-d", "--delete"],
        description: "All listed refs are deleted from the remote repository. This is the same as prefixing all refs with a colon"
      }, {
        name: "--tags",
        description: "All refs under refs/tags are pushed, in addition to refspecs explicitly listed on the command line"
      }, {
        name: "--follow-tags",
        description: "Push all the refs that would be pushed without this option, and also push annotated tags in refs/tags that are missing from the remote but are pointing at commit-ish that are reachable from the refs being pushed. This can also be specified with configuration variable push.followTags"
      }, {
        name: "--signed",
        description: "GPG-sign the push request to update refs on the receiving side, to allow it to be checked by the hooks and/or be logged. If false or --no-signed, no signing will be attempted. If true or --signed, the push will fail if the server does not support signed pushes. If set to if-asked, sign if and only if the server supports signed pushes. The push will also fail if the actual call to gpg --sign fails. See git-receive-pack(1) for the details on the receiving end",
        args: {
          isOptional: !0,
          suggestions: ["true", "false", "if-asked"]
        }
      }, {
        name: "--no-signed",
        description: "GPG-sign the push request to update refs on the receiving side, to allow it to be checked by the hooks and/or be logged. If false or --no-signed, no signing will be attempted. If true or --signed, the push will fail if the server does not support signed pushes. If set to if-asked, sign if and only if the server supports signed pushes. The push will also fail if the actual call to gpg --sign fails. See git-receive-pack(1) for the details on the receiving end"
      }, {
        name: "--atomic",
        description: "Use an atomic transaction on the remote side if available. Either all refs are updated, or on error, no refs are updated. If the server does not support atomic pushes the push will fail"
      }, {
        name: "--no-atomic",
        description: "Use an atomic transaction on the remote side if available. Either all refs are updated, or on error, no refs are updated. If the server does not support atomic pushes the push will fail"
      }, {
        name: ["-f", "--force"],
        description: "Usually, the command refuses to update a remote ref that is not an ancestor of the local ref used to overwrite it. Also, when --force-with-lease option is used, the command refuses to update a remote ref whose current value does not match what is expected. This flag disables these checks, and can cause the remote repository to lose commits; use it with care"
      }, {
        name: "--repo",
        requiresSeparator: !0,
        description: "This option is equivalent to the <repository> argument. If both are specified, the command-line argument takes precedence",
        args: {
          name: "repository"
        }
      }, {
        name: ["-u", "--set-upstream"],
        description: "For every branch that is up to date or successfully pushed, add upstream (tracking) reference, used by argument-less git-pull(1) and other commands"
      }, {
        name: "--thin",
        description: "These options are passed to git-send-pack(1). A thin transfer significantly reduces the amount of sent data when the sender and receiver share many of the same objects in common. The default is --thin"
      }, {
        name: "--no-thin",
        description: "These options are passed to git-send-pack(1). A thin transfer significantly reduces the amount of sent data when the sender and receiver share many of the same objects in common. The default is --thin"
      }, {
        name: ["-q", "--quiet"],
        description: "Suppress all output, including the listing of updated refs, unless an error occurs. Progress is not reported to the standard error stream"
      }, {
        name: ["-v", "--verbose"],
        description: "Run verbosely"
      }, {
        name: "--progress",
        description: "Progress status is reported on the standard error stream by default when it is attached to a terminal, unless -q is specified. This flag forces progress status even if the standard error stream is not directed to a terminal"
      }, {
        name: "--no-recurse-submodules",
        description: "May be used to make sure all submodule commits used by the revisions to be pushed are available on a remote-tracking branch. If check is used Git will verify that all submodule commits that changed in the revisions to be pushed are available on at least one remote of the submodule. If any commits are missing the push will be aborted and exit with non-zero status. If on-demand is used all submodules that changed in the revisions to be pushed will be pushed. If on-demand was not able to push all necessary revisions it will also be aborted and exit with non-zero status. If only is used all submodules will be recursively pushed while the superproject is left unpushed. A value of no or using --no-recurse-submodules can be used to override the push.recurseSubmodules configuration variable when no submodule recursion is required"
      }, {
        name: "--recurse-submodules",
        requiresSeparator: !0,
        description: "May be used to make sure all submodule commits used by the revisions to be pushed are available on a remote-tracking branch. If check is used Git will verify that all submodule commits that changed in the revisions to be pushed are available on at least one remote of the submodule. If any commits are missing the push will be aborted and exit with non-zero status. If on-demand is used all submodules that changed in the revisions to be pushed will be pushed. If on-demand was not able to push all necessary revisions it will also be aborted and exit with non-zero status. If only is used all submodules will be recursively pushed while the superproject is left unpushed. A value of no or using --no-recurse-submodules can be used to override the push.recurseSubmodules configuration variable when no submodule recursion is required",
        args: {
          suggestions: ["check", "on-demand", "only", "no"]
        }
      }, {
        name: "--verify",
        description: "Turn on the pre-push hook. The default is --verify, giving the hook a chance to prevent the push. With"
      }, {
        name: "--no-verify",
        description: "Turn off the pre-push hook. The default is --verify, giving the hook a chance to prevent the push. With"
      }, {
        name: ["-4", "--ipv4"],
        description: "Use IPv4 addresses only, ignoring IPv6 addresses"
      }, {
        name: ["-6", "--ipv6"],
        description: "Use IPv6 addresses only, ignoring IPv4 addresses"
      }, {
        name: ["-o", "--push-option"],
        description: "Transmit the given string to the server, which passes them to the pre-receive as well as the post-receive hook. The given string must not contain a NUL or LF character. When multiple --push-option=<option> are given, they are all sent to the other side in the order listed on the command line. When no --push-option=<option> is given from the command line, the values of configuration variable push.pushOption are used instead",
        args: {
          name: "option"
        }
      }, {
        name: ["--receive-pack", "--exec"],
        description: "Path to the git-receive-pack program on the remote end. Sometimes useful when pushing to a remote repository over ssh, and you do not have the program in a directory on the default $PATH",
        args: {
          name: "git-receive-pack"
        }
      }, {
        name: "--no-force-with-lease",
        description: "Cancel all the previous --force-with-lease on the command line"
      }, {
        name: "--force-with-lease",
        description: "Protect the named ref (alone), if it is going to be updated, by requiring its current value to be the same as the specified value <expect> (which is allowed to be different from the remote-tracking branch we have for the refname, or we do not even have to have such a remote-tracking branch when this form is used). If <expect> is the empty string, then the named ref must not already exist",
        args: {
          name: "refname[:expect]",
          isOptional: !0
        }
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
    }