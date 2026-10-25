{
    name: "add.ignore-errors",
    description: "Tells 'git add' to continue adding files when some files cannot be added due to indexing errors. Equivalent to the `--ignore-errors` option of git-add[1]. `add.ignore-errors` is deprecated, as it does not follow the usual naming convention for configuration variables",
    deprecated: !0,
    hidden: !0
  }, {
    name: "add.interactive.useBuiltin",
    description: "Set to `false` to fall back to the original Perl implementation of the interactive version of git-add[1] instead of the built-in version. Is `true` by default"
  }, {
    name: "advice.addEmbeddedRepo",
    description: "Advice on what to do when you've accidentally added one git repo inside of another"
  }, {
    name: "advice.addEmptyPathspec",
    description: "Advice shown if a user runs the add command without providing the pathspec parameter"
  }, {
    name: "advice.addIgnoredFile",
    description: "Advice shown if a user attempts to add an ignored file to the index"
  }, {
    name: "advice.ambiguousFetchRefspec",
    description: "Advice shown when fetch refspec for multiple remotes map to the same remote-tracking branch namespace and causes branch tracking set-up to fail"
  }, {
    name: "advice.amWorkDir",
    description: "Advice that shows the location of the patch file when git-am[1] fails to apply it"
  }, {
    name: "advice.checkoutAmbiguousRemoteBranchName",
    description: "Advice shown when the argument to git-checkout[1] and git-switch[1] ambiguously resolves to a remote tracking branch on more than one remote in situations where an unambiguous argument would have otherwise caused a remote-tracking branch to be checked out. See the `checkout.defaultRemote` configuration variable for how to set a given remote to used by default in some situations where this advice would be printed"
  }, {
    name: "advice.commitBeforeMerge",
    description: "Advice shown when git-merge[1] refuses to merge to avoid overwriting local changes"
  }, {
    name: "advice.detachedHead",
    description: "Advice shown when you used git-switch[1] or git-checkout[1] to move to the detach HEAD state, to instruct how to create a local branch after the fact"
  }, {
    name: "advice.fetchShowForcedUpdates",
    description: "Advice shown when git-fetch[1] takes a long time to calculate forced updates after ref updates, or to warn that the check is disabled"
  }, {
    name: "advice.ignoredHook",
    description: "Advice shown if a hook is ignored because the hook is not set as executable"
  }, {
    name: "advice.implicitIdentity",
    description: "Advice on how to set your identity configuration when your information is guessed from the system username and domain name"
  }, {
    name: "advice.nestedTag",
    description: "Advice shown if a user attempts to recursively tag a tag object"
  }, {
    name: "advice.pushAlreadyExists",
    description: "Shown when git-push[1] rejects an update that does not qualify for fast-forwarding (e.g., a tag.)"
  }, {
    name: "advice.pushFetchFirst",
    description: "Shown when git-push[1] rejects an update that tries to overwrite a remote ref that points at an object we do not have"
  }, {
    name: "advice.pushNeedsForce",
    description: "Shown when git-push[1] rejects an update that tries to overwrite a remote ref that points at an object that is not a commit-ish, or make the remote ref point at an object that is not a commit-ish"
  }, {
    name: "advice.pushNonFFCurrent",
    description: "Advice shown when git-push[1] fails due to a non-fast-forward update to the current branch"
  }, {
    name: "advice.pushNonFFMatching",
    description: "Advice shown when you ran git-push[1] and pushed 'matching refs' explicitly (i.e. you used ':', or specified a refspec that isn't your current branch) and it resulted in a non-fast-forward error"
  }, {
    name: "advice.pushRefNeedsUpdate",
    description: "Shown when git-push[1] rejects a forced update of a branch when its remote-tracking ref has updates that we do not have locally"
  }, {
    name: "advice.pushUnqualifiedRefname",
    description: "Shown when git-push[1] gives up trying to guess based on the source and destination refs what remote ref namespace the source belongs in, but where we can still suggest that the user push to either refs/heads/* or refs/tags/* based on the type of the source object"
  }, {
    name: "advice.pushUpdateRejected",
    description: "Set this variable to 'false' if you want to disable 'pushNonFFCurrent', 'pushNonFFMatching', 'pushAlreadyExists', 'pushFetchFirst', 'pushNeedsForce', and 'pushRefNeedsUpdate' simultaneously"
  }, {
    name: "advice.resetNoRefresh",
    description: "Advice to consider using the `--no-refresh` option to git-reset[1] when the command takes more than 2 seconds to refresh the index after reset"
  }, {
    name: "advice.resolveConflict",
    description: "Advice shown by various commands when conflicts prevent the operation from being performed"
  }, {
    name: "advice.rmHints",
    description: "In case of failure in the output of git-rm[1], show directions on how to proceed from the current state"
  }, {
    name: "advice.sequencerInUse",
    description: "Advice shown when a sequencer command is already in progress"
  }, {
    name: "advice.skippedCherryPicks",
    description: "Shown when git-rebase[1] skips a commit that has already been cherry-picked onto the upstream branch"
  }, {
    name: "advice.statusAheadBehind",
    description: "Shown when git-status[1] computes the ahead/behind counts for a local ref compared to its remote tracking ref, and that calculation takes longer than expected. Will not appear if `status.aheadBehind` is false or the option `--no-ahead-behind` is given"
  }, {
    name: "advice.statusHints",
    description: "Show directions on how to proceed from the current state in the output of git-status[1], in the template shown when writing commit messages in git-commit[1], and in the help message shown by git-switch[1] or git-checkout[1] when switching branch"
  }, {
    name: "advice.statusUoption",
    description: "Advise to consider using the `-u` option to git-status[1] when the command takes more than 2 seconds to enumerate untracked files"
  }, {
    name: "advice.submoduleAlternateErrorStrategyDie",
    description: 'Advice shown when a submodule.alternateErrorStrategy option configured to "die" causes a fatal error'
  }, {
    name: "advice.submodulesNotUpdated",
    description: "Advice shown when a user runs a submodule command that fails because `git submodule update --init` was not run"
  }, {
    name: "advice.suggestDetachingHead",
    description: "Advice shown when git-switch[1] refuses to detach HEAD without the explicit `--detach` option"
  }, {
    name: "advice.updateSparsePath",
    description: "Advice shown when either git-add[1] or git-rm[1] is asked to update index entries outside the current sparse checkout"
  }, {
    name: "advice.waitingForEditor",
    description: "Print a message to the terminal whenever Git is waiting for editor input from the user"
  }, {
    name: "alias.*",
    insertValue: "alias.{cursor}",
    description: "Command aliases for the git[1] command wrapper - e.g. after defining `alias.last = cat-file commit HEAD`, the invocation `git last` is equivalent to `git cat-file commit HEAD`. To avoid confusion and troubles with script usage, aliases that hide existing Git commands are ignored. Arguments are split by spaces, the usual shell quoting and escaping is supported. A quote pair or a backslash can be used to quote them"
  }, {
    name: "am.keepcr",
    description: "If true, git-am will call git-mailsplit for patches in mbox format with parameter `--keep-cr`. In this case git-mailsplit will not remove `\\r` from lines ending with `\\r\\n`. Can be overridden by giving `--no-keep-cr` from the command line. See git-am[1], git-mailsplit[1]"
  }, {
    name: "am.threeWay",
    description: "By default, `git am` will fail if the patch does not apply cleanly. When set to true, this setting tells `git am` to fall back on 3-way merge if the patch records the identity of blobs it is supposed to apply to and we have those blobs available locally (equivalent to giving the `--3way` option from the command line). Defaults to `false`. See git-am[1]"
  }, {
    name: "apply.ignoreWhitespace",
    description: "When set to 'change', tells 'git apply' to ignore changes in whitespace, in the same way as the `--ignore-space-change` option. When set to one of: no, none, never, false tells 'git apply' to respect all whitespace differences. See git-apply[1]"
  }, {
    name: "apply.whitespace",
    description: "Tells 'git apply' how to handle whitespaces, in the same way as the `--whitespace` option. See git-apply[1]"
  }, {
    name: "blame.blankBoundary",
    description: "Show blank commit object name for boundary commits in git-blame[1]. This option defaults to false"
  }, {
    name: "blame.coloring",
    description: "This determines the coloring scheme to be applied to blame output. It can be 'repeatedLines', 'highlightRecent', or 'none' which is the default"
  }, {
    name: "blame.date",
    description: "Specifies the format used to output dates in git-blame[1]. If unset the iso format is used. For supported values, see the discussion of the `--date` option at git-log[1]"
  }, {
    name: "blame.ignoreRevsFile",
    description: "Ignore revisions listed in the file, one unabbreviated object name per line, in git-blame[1]. Whitespace and comments beginning with `#` are ignored. This option may be repeated multiple times. Empty file names will reset the list of ignored revisions. This option will be handled before the command line option `--ignore-revs-file`"
  }, {
    name: "blame.markIgnoredLines",
    description: "Mark lines that were changed by an ignored revision that we attributed to another commit with a '?' in the output of git-blame[1]"
  }, {
    name: "blame.markUnblamableLines",
    description: "Mark lines that were changed by an ignored revision that we could not attribute to another commit with a '*' in the output of git-blame[1]"
  }, {
    name: "blame.showEmail",
    description: "Show the author email instead of author name in git-blame[1]. This option defaults to false"
  }, {
    name: "blame.showRoot",
    description: "Do not treat root commits as boundaries in git-blame[1]. This option defaults to false"
  }, {
    name: "branch.<name>.description",
    insertValue: "branch.{cursor}.description",
    description: "Branch description, can be edited with `git branch --edit-description`. Branch description is automatically added in the format-patch cover letter or request-pull summary"
  }, {
    name: "branch.<name>.merge",
    insertValue: "branch.{cursor}.merge",
    description: "Defines, together with branch.<name>.remote, the upstream branch for the given branch. It tells 'git fetch'/'git pull'/'git rebase' which branch to merge and can also affect 'git push' (see push.default). When in branch <name>, it tells 'git fetch' the default refspec to be marked for merging in FETCH_HEAD. The value is handled like the remote part of a refspec, and must match a ref which is fetched from the remote given by \"branch.<name>.remote\". The merge information is used by 'git pull' (which at first calls 'git fetch') to lookup the default branch for merging. Without this option, 'git pull' defaults to merge the first refspec fetched. Specify multiple values to get an octopus merge. If you wish to setup 'git pull' so that it merges into <name> from another branch in the local repository, you can point branch.<name>.merge to the desired branch, and use the relative path setting `.` (a period) for branch.<name>.remote"
  }, {
    name: "branch.<name>.mergeOptions",
    insertValue: "branch.{cursor}.mergeOptions",
    description: "Sets default options for merging into branch <name>. The syntax and supported options are the same as those of git-merge[1], but option values containing whitespace characters are currently not supported"
  }, {
    name: "branch.<name>.pushRemote",
    insertValue: "branch.{cursor}.pushRemote",
    description: "When on branch <name>, it overrides `branch.<name>.remote` for pushing. It also overrides `remote.pushDefault` for pushing from branch <name>. When you pull from one place (e.g. your upstream) and push to another place (e.g. your own publishing repository), you would want to set `remote.pushDefault` to specify the remote to push to for all branches, and use this option to override it for a specific branch"
  }, {
    name: "branch.<name>.rebase",
    insertValue: "branch.{cursor}.rebase",
    description: 'When true, rebase the branch <name> on top of the fetched branch, instead of merging the default branch from the default remote when "git pull" is run. See "pull.rebase" for doing this in a non branch-specific manner'
  }, {
    name: "branch.<name>.remote",
    insertValue: "branch.{cursor}.remote",
    description: "When on branch <name>, it tells 'git fetch' and 'git push' which remote to fetch from/push to. The remote to push to may be overridden with `remote.pushDefault` (for all branches). The remote to push to, for the current branch, may be further overridden by `branch.<name>.pushRemote`. If no remote is configured, or if you are not on any branch and there is more than one remote defined in the repository, it defaults to `origin` for fetching and `remote.pushDefault` for pushing. Additionally, `.` (a period) is the current local repository (a dot-repository), see `branch.<name>.merge`'s final note below"
  }, {
    name: "branch.autoSetupMerge",
    description: "Tells 'git branch', 'git switch' and 'git checkout' to set up new branches so that git-pull[1] will appropriately merge from the starting point branch. Note that even if this option is not set, this behavior can be chosen per-branch using the `--track` and `--no-track` options. The valid settings are: `false` -- no automatic setup is done; `true` -- automatic setup is done when the starting point is a remote-tracking branch; `always` -- automatic setup is done when the starting point is either a local branch or remote-tracking branch; `inherit` -- if the starting point has a tracking configuration, it is copied to the new branch; `simple` -- automatic setup is done only when the starting point is a remote-tracking branch and the new branch has the same name as the remote branch. This option defaults to true"
  }, {
    name: "branch.autoSetupRebase",
    description: "When a new branch is created with 'git branch', 'git switch' or 'git checkout' that tracks another branch, this variable tells Git to set up pull to rebase instead of merge (see \"branch.<name>.rebase\"). When `never`, rebase is never automatically set to true. When `local`, rebase is set to true for tracked branches of other local branches. When `remote`, rebase is set to true for tracked branches of remote-tracking branches. When `always`, rebase will be set to true for all tracking branches. See \"branch.autoSetupMerge\" for details on how to set up a branch to track another branch. This option defaults to never"
  }, {
    name: "branch.sort",
    description: 'This variable controls the sort ordering of branches when displayed by git-branch[1]. Without the "--sort=<value>" option provided, the value of this variable will be used as the default. See git-for-each-ref[1] field names for valid values'
  }, {
    name: "browser.<tool>.cmd",
    insertValue: "browser.{cursor}.cmd",
    description: "Specify the command to invoke the specified browser. The specified command is evaluated in shell with the URLs passed as arguments. (See git-web{litdd}browse[1].)"
  }, {
    name: "browser.<tool>.path",
    insertValue: "browser.{cursor}.path",
    description: "Override the path for the given tool that may be used to browse HTML help (see `-w` option in git-help[1]) or a working repository in gitweb (see git-instaweb[1])"
  }, {
    name: "checkout.defaultRemote",
    description: "When you run `git checkout <something>` or `git switch <something>` and only have one remote, it may implicitly fall back on checking out and tracking e.g. `origin/<something>`. This stops working as soon as you have more than one remote with a `<something>` reference. This setting allows for setting the name of a preferred remote that should always win when it comes to disambiguation. The typical use-case is to set this to `origin`"
  }, {
    name: "checkout.guess",
    description: "Provides the default value for the `--guess` or `--no-guess` option in `git checkout` and `git switch`. See git-switch[1] and git-checkout[1]"
  }, {
    name: "checkout.thresholdForParallelism",
    description: "When running parallel checkout with a small number of files, the cost of subprocess spawning and inter-process communication might outweigh the parallelization gains. This setting allows to define the minimum number of files for which parallel checkout should be attempted. The default is 100"
  }, {
    name: "checkout.workers",
    description: "The number of parallel workers to use when updating the working tree. The default is one, i.e. sequential execution. If set to a value less than one, Git will use as many workers as the number of logical cores available. This setting and `checkout.thresholdForParallelism` affect all commands that perform checkout. E.g. checkout, clone, reset, sparse-checkout, etc"
  }, {
    name: "clean.requireForce",
    description: "A boolean to make git-clean do nothing unless given -f, -i or -n. Defaults to true"
  }, {
    name: "clone.defaultRemoteName",
    description: "The name of the remote to create when cloning a repository. Defaults to `origin`, and can be overridden by passing the `--origin` command-line option to git-clone[1]"
  }, {
    name: "clone.filterSubmodules",
    description: "If a partial clone filter is provided (see `--filter` in git-rev-list[1]) and `--recurse-submodules` is used, also apply the filter to submodules"
  }, {
    name: "clone.rejectShallow",
    description: "Reject to clone a repository if it is a shallow one, can be overridden by passing option `--reject-shallow` in command line. See git-clone[1]"
  }, {
    name: "color.advice",
    description: "A boolean to enable/disable color in hints (e.g. when a push failed, see `advice.*` for a list). May be set to `always`, `false` (or `never`) or `auto` (or `true`), in which case colors are used only when the error output goes to a terminal. If unset, then the value of `color.ui` is used (`auto` by default)"
  }, {
    name: "color.advice.hint",
    description: "Use customized color for hints"
  }, {
    name: "color.blame.highlightRecent",
    description: "Specify the line annotation color for `git blame --color-by-age` depending upon the age of the line"
  }, {
    name: "color.blame.repeatedLines",
    description: "Use the specified color to colorize line annotations for `git blame --color-lines`, if they come from the same commit as the preceding line. Defaults to cyan"
  }, {
    name: "color.branch",
    description: "A boolean to enable/disable color in the output of git-branch[1]. May be set to `always`, `false` (or `never`) or `auto` (or `true`), in which case colors are used only when the output is to a terminal. If unset, then the value of `color.ui` is used (`auto` by default)"
  }, {
    name: "color.branch.<slot>",
    insertValue: "color.branch.{cursor}",
    description: "Use customized color for branch coloration. `<slot>` is one of `current` (the current branch), `local` (a local branch), `remote` (a remote-tracking branch in refs/remotes/), `upstream` (upstream tracking branch), `plain` (other refs)"
  }, {
    name: "color.decorate.<slot>",
    insertValue: "color.decorate.{cursor}",
    description: "Use customized color for 'git log --decorate' output. `<slot>` is one of `branch`, `remoteBranch`, `tag`, `stash` or `HEAD` for local branches, remote-tracking branches, tags, stash and HEAD, respectively and `grafted` for grafted commits"
  }, {
    name: "color.diff",
    description: "Whether to use ANSI escape sequences to add color to patches. If this is set to `always`, git-diff[1], git-log[1], and git-show[1] will use color for all patches. If it is set to `true` or `auto`, those commands will only use color when output is to the terminal. If unset, then the value of `color.ui` is used (`auto` by default)"
  }, {
    name: "color.diff.<slot>",
    insertValue: "color.diff.{cursor}",
    description: "Use customized color for diff colorization. `<slot>` specifies which part of the patch to use the specified color, and is one of `context` (context text - `plain` is a historical synonym), `meta` (metainformation), `frag` (hunk header), 'func' (function in hunk header), `old` (removed lines), `new` (added lines), `commit` (commit headers), `whitespace` (highlighting whitespace errors), `oldMoved` (deleted lines), `newMoved` (added lines), `oldMovedDimmed`, `oldMovedAlternative`, `oldMovedAlternativeDimmed`, `newMovedDimmed`, `newMovedAlternative` `newMovedAlternativeDimmed` (See the '<mode>' setting of '--color-moved' in git-diff[1] for details), `contextDimmed`, `oldDimmed`, `newDimmed`, `contextBold`, `oldBold`, and `newBold` (see git-range-diff[1] for details)"
  }, {
    name: "color.grep",
    description: "When set to `always`, always highlight matches. When `false` (or `never`), never. When set to `true` or `auto`, use color only when the output is written to the terminal. If unset, then the value of `color.ui` is used (`auto` by default)"
  }, {
    name: "color.grep.<slot>",
    insertValue: "color.grep.{cursor}",
    description: "Use customized color for grep colorization. `<slot>` specifies which part of the line to use the specified color, and is one of"
  }, {
    name: "color.interactive",
    description: 'When set to `always`, always use colors for interactive prompts and displays (such as those used by "git-add --interactive" and "git-clean --interactive"). When false (or `never`), never. When set to `true` or `auto`, use colors only when the output is to the terminal. If unset, then the value of `color.ui` is used (`auto` by default)'
  }, {
    name: "color.interactive.<slot>",
    insertValue: "color.interactive.{cursor}",
    description: "Use customized color for 'git add --interactive' and 'git clean --interactive' output. `<slot>` may be `prompt`, `header`, `help` or `error`, for four distinct types of normal output from interactive commands"
  }, {
    name: "color.pager",
    description: "A boolean to specify whether `auto` color modes should colorize output going to the pager. Defaults to true; set this to false if your pager does not understand ANSI color codes"
  }, {
    name: "color.push",
    description: "A boolean to enable/disable color in push errors. May be set to `always`, `false` (or `never`) or `auto` (or `true`), in which case colors are used only when the error output goes to a terminal. If unset, then the value of `color.ui` is used (`auto` by default)"
  }, {
    name: "color.push.error",
    description: "Use customized color for push errors"
  }, {
    name: "color.remote",
    description: 'If set, keywords at the start of the line are highlighted. The keywords are "error", "warning", "hint" and "success", and are matched case-insensitively. May be set to `always`, `false` (or `never`) or `auto` (or `true`). If unset, then the value of `color.ui` is used (`auto` by default)'
  }, {
    name: "color.remote.<slot>",
    insertValue: "color.remote.{cursor}",
    description: "Use customized color for each remote keyword. `<slot>` may be `hint`, `warning`, `success` or `error` which match the corresponding keyword"
  }, {
    name: "color.showBranch",
    description: "A boolean to enable/disable color in the output of git-show-branch[1]. May be set to `always`, `false` (or `never`) or `auto` (or `true`), in which case colors are used only when the output is to a terminal. If unset, then the value of `color.ui` is used (`auto` by default)"
  }, {
    name: "color.status",
    description: "A boolean to enable/disable color in the output of git-status[1]. May be set to `always`, `false` (or `never`) or `auto` (or `true`), in which case colors are used only when the output is to a terminal. If unset, then the value of `color.ui` is used (`auto` by default)"
  }, {
    name: "color.status.<slot>",
    insertValue: "color.status.{cursor}",
    description: "Use customized color for status colorization. `<slot>` is one of `header` (the header text of the status message), `added` or `updated` (files which are added but not committed), `changed` (files which are changed but not added in the index), `untracked` (files which are not tracked by Git), `branch` (the current branch), `nobranch` (the color the 'no branch' warning is shown in, defaulting to red), `localBranch` or `remoteBranch` (the local and remote branch names, respectively, when branch and tracking information is displayed in the status short-format), or `unmerged` (files which have unmerged changes)"
  }, {
    name: "color.transport",
    description: "A boolean to enable/disable color when pushes are rejected. May be set to `always`, `false` (or `never`) or `auto` (or `true`), in which case colors are used only when the error output goes to a terminal. If unset, then the value of `color.ui` is used (`auto` by default)"
  }, {
    name: "color.transport.rejected",
    description: "Use customized color when a push was rejected"
  }, {
    name: "color.ui",
    description: "This variable determines the default value for variables such as `color.diff` and `color.grep` that control the use of color per command family. Its scope will expand as more commands learn configuration to set a default for the `--color` option. Set it to `false` or `never` if you prefer Git commands not to use color unless enabled explicitly with some other configuration or the `--color` option. Set it to `always` if you want all output not intended for machine consumption to use color, to `true` or `auto` (this is the default since Git 1.8.4) if you want such output to use color when written to the terminal"
  }, {
    name: "column.branch",
    description: "Specify whether to output branch listing in `git branch` in columns. See `column.ui` for details"
  }, {
    name: "column.clean",
    description: "Specify the layout when list items in `git clean -i`, which always shows files and directories in columns. See `column.ui` for details"
  }, {
    name: "column.status",
    description: "Specify whether to output untracked files in `git status` in columns. See `column.ui` for details"
  }, {
    name: "column.tag",
    description: "Specify whether to output tag listing in `git tag` in columns. See `column.ui` for details"
  }, {
    name: "column.ui",
    description: "Specify whether supported commands should output in columns. This variable consists of a list of tokens separated by spaces or commas:"
  }, {
    name: "commit.cleanup",
    description: "This setting overrides the default of the `--cleanup` option in `git commit`. See git-commit[1] for details. Changing the default can be useful when you always want to keep lines that begin with comment character `#` in your log message, in which case you would do `git config commit.cleanup whitespace` (note that you will have to remove the help lines that begin with `#` in the commit log template yourself, if you do this)"
  }, {
    name: "commit.status",
    description: "A boolean to enable/disable inclusion of status information in the commit message template when using an editor to prepare the commit message. Defaults to true"
  }, {
    name: "commit.template",
    description: "Specify the pathname of a file to use as the template for new commit messages"
  }, {
    name: "commit.verbose",
    description: "A boolean or int to specify the level of verbose with `git commit`. See git-commit[1]"
  }, {
    name: "commitGraph.generationVersion",
    description: "Specifies the type of generation number version to use when writing or reading the commit-graph file. If version 1 is specified, then the corrected commit dates will not be written or read. Defaults to 2"
  }, {
    name: "commitGraph.maxNewFilters",
    description: "Specifies the default value for the `--max-new-filters` option of `git commit-graph write` (c.f., git-commit-graph[1])"
  }, {
    name: "commitGraph.readChangedPaths",
    description: "If true, then git will use the changed-path Bloom filters in the commit-graph file (if it exists, and they are present). Defaults to true. See git-commit-graph[1] for more information"
  }, {
    name: "committer.email",
    description: "The `user.name` and `user.email` variables determine what ends up in the `author` and `committer` field of commit objects. If you need the `author` or `committer` to be different, the `author.name`, `author.email`, `committer.name` or `committer.email` variables can be set. Also, all of these can be overridden by the `GIT_AUTHOR_NAME`, `GIT_AUTHOR_EMAIL`, `GIT_COMMITTER_NAME`, `GIT_COMMITTER_EMAIL` and `EMAIL` environment variables"
  }, {
    name: "completion.commands",
    description: "This is only used by git-completion.bash to add or remove commands from the list of completed commands. Normally only porcelain commands and a few select others are completed. You can add more commands, separated by space, in this variable. Prefixing the command with '-' will remove it from the existing list"
  }, {
    name: "core.abbrev",
    description: 'Set the length object names are abbreviated to. If unspecified or set to "auto", an appropriate value is computed based on the approximate number of packed objects in your repository, which hopefully is enough for abbreviated object names to stay unique for some time. If set to "no", no abbreviation is made and the object names are shown in their full length. The minimum length is 4'
  }, {
    name: "core.alternateRefsCommand",
    description: "When advertising tips of available history from an alternate, use the shell to execute the specified command instead of git-for-each-ref[1]. The first argument is the absolute path of the alternate. Output must contain one hex object id per line (i.e., the same as produced by `git for-each-ref --format='%(objectname)'`)"
  }, {
    name: "core.alternateRefsPrefixes",
    description: "When listing references from an alternate, list only references that begin with the given prefix. Prefixes match as if they were given as arguments to git-for-each-ref[1]. To list multiple prefixes, separate them with whitespace. If `core.alternateRefsCommand` is set, setting `core.alternateRefsPrefixes` has no effect"
  }, {
    name: "core.askPass",
    description: "Some commands (e.g. svn and http interfaces) that interactively ask for a password can be told to use an external program given via the value of this variable. Can be overridden by the `GIT_ASKPASS` environment variable. If not set, fall back to the value of the `SSH_ASKPASS` environment variable or, failing that, a simple password prompt. The external program shall be given a suitable prompt as command-line argument and write the password on its STDOUT"
  }, {
    name: "core.attributesFile",
    description: "In addition to `.gitattributes` (per-directory) and `.git/info/attributes`, Git looks into this file for attributes (see gitattributes[5]). Path expansions are made the same way as for `core.excludesFile`. Its default value is `$XDG_CONFIG_HOME/git/attributes`. If `$XDG_CONFIG_HOME` is either not set or empty, `$HOME/.config/git/attributes` is used instead"
  }, {
    name: "core.autocrlf",
    description: 'Setting this variable to "true" is the same as setting the `text` attribute to "auto" on all files and core.eol to "crlf". Set to true if you want to have `CRLF` line endings in your working directory and the repository has LF line endings. This variable can be set to \'input\', in which case no output conversion is performed'
  }, {
    name: "core.bare",
    description: "If true this repository is assumed to be 'bare' and has no working directory associated with it. If this is the case a number of commands that require a working directory will be disabled, such as git-add[1] or git-merge[1]"
  }, {
    name: "core.bigFileThreshold",
    description: `The size of files considered "big", which as discussed below changes the behavior of numerous git commands, as well as how such files are stored within the repository. The default is 512 MiB. Common unit suffixes of 'k', 'm', or 'g' are supported`
  }, {
    name: "core.checkRoundtripEncoding",
    description: "A comma and/or whitespace separated list of encodings that Git performs UTF-8 round trip checks on if they are used in an `working-tree-encoding` attribute (see gitattributes[5]). The default value is `SHIFT-JIS`"
  }, {
    name: "core.checkStat",
    description: "When missing or is set to `default`, many fields in the stat structure are checked to detect if a file has been modified since Git looked at it. When this configuration variable is set to `minimal`, sub-second part of mtime and ctime, the uid and gid of the owner of the file, the inode number (and the device number, if Git was compiled to use it), are excluded from the check among these fields, leaving only the whole-second part of mtime (and ctime, if `core.trustCtime` is set) and the filesize to be checked"
  }, {
    name: "core.commentChar",
    description: "Commands such as `commit` and `tag` that let you edit messages consider a line that begins with this character commented, and removes them after the editor returns (default '#')"
  }, {
    name: "core.commitGraph",
    description: "If true, then git will read the commit-graph file (if it exists) to parse the graph structure of commits. Defaults to true. See git-commit-graph[1] for more information"
  }, {
    name: "core.compression",
    description: "An integer -1..9, indicating a default compression level. -1 is the zlib default. 0 means no compression, and 1..9 are various speed/size tradeoffs, 9 being slowest. If set, this provides a default to other compression variables, such as `core.looseCompression` and `pack.compression`"
  }, {
    name: "core.createObject",
    description: "You can set this to 'link', in which case a hardlink followed by a delete of the source are used to make sure that object creation will not overwrite existing objects"
  }, {
    name: "core.deltaBaseCacheLimit",
    description: "Maximum number of bytes per thread to reserve for caching base objects that may be referenced by multiple deltified objects. By storing the entire decompressed base objects in a cache Git is able to avoid unpacking and decompressing frequently used base objects multiple times"
  }, {
    name: "core.editor",
    description: "Commands such as `commit` and `tag` that let you edit messages by launching an editor use the value of this variable when it is set, and the environment variable `GIT_EDITOR` is not set. See git-var[1]"
  }, {
    name: "core.eol",
    description: "Sets the line ending type to use in the working directory for files that are marked as text (either by having the `text` attribute set, or by having `text=auto` and Git auto-detecting the contents as text). Alternatives are 'lf', 'crlf' and 'native', which uses the platform's native line ending. The default value is `native`. See gitattributes[5] for more information on end-of-line conversion. Note that this value is ignored if `core.autocrlf` is set to `true` or `input`"
  }, {
    name: "core.excludesFile",
    description: "Specifies the pathname to the file that contains patterns to describe paths that are not meant to be tracked, in addition to `.gitignore` (per-directory) and `.git/info/exclude`. Defaults to `$XDG_CONFIG_HOME/git/ignore`. If `$XDG_CONFIG_HOME` is either not set or empty, `$HOME/.config/git/ignore` is used instead. See gitignore[5]"
  }, {
    name: "core.fileMode",
    description: "Tells Git if the executable bit of files in the working tree is to be honored"
  }, {
    name: "core.filesRefLockTimeout",
    description: "The length of time, in milliseconds, to retry when trying to lock an individual reference. Value 0 means not to retry at all; -1 means to try indefinitely. Default is 100 (i.e., retry for 100ms)"
  }, {
    name: "core.fsmonitor",
    description: "If set to true, enable the built-in file system monitor daemon for this working directory (git-fsmonitor{litdd}daemon[1])"
  }, {
    name: "core.fsmonitorHookVersion",
    description: 'Sets the protocol version to be used when invoking the "fsmonitor" hook'
  }