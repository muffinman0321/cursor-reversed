{
    name: "core.fsync",
    description: "A comma-separated list of components of the repository that should be hardened via the core.fsyncMethod when created or modified. You can disable hardening of any component by prefixing it with a '-'. Items that are not hardened may be lost in the event of an unclean system shutdown. Unless you have special requirements, it is recommended that you leave this option empty or pick one of `committed`, `added`, or `all`"
  }, {
    name: "core.fsyncMethod",
    description: "A value indicating the strategy Git will use to harden repository data using fsync and related primitives"
  }, {
    name: "core.fsyncObjectFiles",
    description: "This boolean will enable 'fsync()' when writing object files. This setting is deprecated. Use core.fsync instead"
  }, {
    name: "core.gitProxy",
    description: `A "proxy command" to execute (as 'command host port') instead of establishing direct connection to the remote server when using the Git protocol for fetching. If the variable value is in the "COMMAND for DOMAIN" format, the command is applied only on hostnames ending with the specified domain string. This variable may be set multiple times and is matched in the given order; the first match wins`
  }, {
    name: "core.hideDotFiles",
    description: "(Windows-only) If true, mark newly-created directories and files whose name starts with a dot as hidden. If 'dotGitOnly', only the `.git/` directory is hidden, but no other files starting with a dot. The default mode is 'dotGitOnly'"
  }, {
    name: "core.hooksPath",
    description: "By default Git will look for your hooks in the `$GIT_DIR/hooks` directory. Set this to different path, e.g. `/etc/git/hooks`, and Git will try to find your hooks in that directory, e.g. `/etc/git/hooks/pre-receive` instead of in `$GIT_DIR/hooks/pre-receive`"
  }, {
    name: "core.ignoreCase",
    description: 'Internal variable which enables various workarounds to enable Git to work better on filesystems that are not case sensitive, like APFS, HFS+, FAT, NTFS, etc. For example, if a directory listing finds "makefile" when Git expects "Makefile", Git will assume it is really the same file, and continue to remember it as "Makefile"'
  }, {
    name: "core.ignoreStat",
    description: 'If true, Git will avoid using lstat() calls to detect if files have changed by setting the "assume-unchanged" bit for those tracked files which it has updated identically in both the index and working tree'
  }, {
    name: "core.logAllRefUpdates",
    description: 'Enable the reflog. Updates to a ref <ref> is logged to the file "`$GIT_DIR/logs/<ref>`", by appending the new and old SHA-1, the date/time and the reason of the update, but only when the file exists. If this configuration variable is set to `true`, missing "`$GIT_DIR/logs/<ref>`" file is automatically created for branch heads (i.e. under `refs/heads/`), remote refs (i.e. under `refs/remotes/`), note refs (i.e. under `refs/notes/`), and the symbolic ref `HEAD`. If it is set to `always`, then a missing reflog is automatically created for any ref under `refs/`'
  }, {
    name: "core.looseCompression",
    description: "An integer -1..9, indicating the compression level for objects that are not in a pack file. -1 is the zlib default. 0 means no compression, and 1..9 are various speed/size tradeoffs, 9 being slowest. If not set, defaults to core.compression. If that is not set, defaults to 1 (best speed)"
  }, {
    name: "core.multiPackIndex",
    description: "Use the multi-pack-index file to track multiple packfiles using a single index. See git-multi-pack-index[1] for more information. Defaults to true"
  }, {
    name: "core.notesRef",
    description: "When showing commit messages, also show notes which are stored in the given ref. The ref must be fully qualified. If the given ref does not exist, it is not an error but means that no notes should be printed"
  }, {
    name: "core.packedGitLimit",
    description: "Maximum number of bytes to map simultaneously into memory from pack files. If Git needs to access more than this many bytes at once to complete an operation it will unmap existing regions to reclaim virtual address space within the process"
  }, {
    name: "core.packedGitWindowSize",
    description: "Number of bytes of a pack file to map into memory in a single mapping operation. Larger window sizes may allow your system to process a smaller number of large pack files more quickly. Smaller window sizes will negatively affect performance due to increased calls to the operating system's memory manager, but may improve performance when accessing a large number of large pack files"
  }, {
    name: "core.packedRefsTimeout",
    description: "The length of time, in milliseconds, to retry when trying to lock the `packed-refs` file. Value 0 means not to retry at all; -1 means to try indefinitely. Default is 1000 (i.e., retry for 1 second)"
  }, {
    name: "core.pager",
    description: "Text viewer for use by Git commands (e.g., 'less'). The value is meant to be interpreted by the shell. The order of preference is the `$GIT_PAGER` environment variable, then `core.pager` configuration, then `$PAGER`, and then the default chosen at compile time (usually 'less')"
  }, {
    name: "core.precomposeUnicode",
    description: "This option is only used by Mac OS implementation of Git. When core.precomposeUnicode=true, Git reverts the unicode decomposition of filenames done by Mac OS. This is useful when sharing a repository between Mac OS and Linux or Windows. (Git for Windows 1.7.10 or higher is needed, or Git under cygwin 1.7). When false, file names are handled fully transparent by Git, which is backward compatible with older versions of Git"
  }, {
    name: "core.preferSymlinkRefs",
    description: 'Instead of the default "symref" format for HEAD and other symbolic reference files, use symbolic links. This is sometimes needed to work with old scripts that expect HEAD to be a symbolic link'
  }, {
    name: "core.preloadIndex",
    description: "Enable parallel index preload for operations like 'git diff'"
  }, {
    name: "core.protectHFS",
    description: "If set to true, do not allow checkout of paths that would be considered equivalent to `.git` on an HFS+ filesystem. Defaults to `true` on Mac OS, and `false` elsewhere"
  }, {
    name: "core.protectNTFS",
    description: 'If set to true, do not allow checkout of paths that would cause problems with the NTFS filesystem, e.g. conflict with 8.3 "short" names. Defaults to `true` on Windows, and `false` elsewhere'
  }, {
    name: "core.quotePath",
    description: 'Commands that output paths (e.g. \'ls-files\', \'diff\'), will quote "unusual" characters in the pathname by enclosing the pathname in double-quotes and escaping those characters with backslashes in the same way C escapes control characters (e.g. `\\t` for TAB, `\\n` for LF, `\\\\` for backslash) or bytes with values larger than 0x80 (e.g. octal `\\302\\265` for "micro" in UTF-8). If this variable is set to false, bytes higher than 0x80 are not considered "unusual" any more. Double-quotes, backslash and control characters are always escaped regardless of the setting of this variable. A simple space character is not considered "unusual". Many commands can output pathnames completely verbatim using the `-z` option. The default value is true'
  }, {
    name: "core.repositoryFormatVersion",
    description: "Internal variable identifying the repository format and layout version"
  }, {
    name: "core.restrictinheritedhandles",
    description: "Windows-only: override whether spawned processes inherit only standard file handles (`stdin`, `stdout` and `stderr`) or all handles. Can be `auto`, `true` or `false`. Defaults to `auto`, which means `true` on Windows 7 and later, and `false` on older Windows versions"
  }, {
    name: "core.safecrlf",
    description: 'If true, makes Git check if converting `CRLF` is reversible when end-of-line conversion is active. Git will verify if a command modifies a file in the work tree either directly or indirectly. For example, committing a file followed by checking out the same file should yield the original file in the work tree. If this is not the case for the current setting of `core.autocrlf`, Git will reject the file. The variable can be set to "warn", in which case Git will only warn about an irreversible conversion but continue the operation'
  }, {
    name: "core.sharedRepository",
    description: "When 'group' (or 'true'), the repository is made shareable between several users in a group (making sure all the files and objects are group-writable). When 'all' (or 'world' or 'everybody'), the repository will be readable by all users, additionally to being group-shareable. When 'umask' (or 'false'), Git will use permissions reported by umask(2). When '0xxx', where '0xxx' is an octal number, files in the repository will have this mode value. '0xxx' will override user's umask value (whereas the other options will only override requested parts of the user's umask value). Examples: '0660' will make the repo read/write-able for the owner and group, but inaccessible to others (equivalent to 'group' unless umask is e.g. '0022'). '0640' is a repository that is group-readable but not group-writable. See git-init[1]. False by default"
  }, {
    name: "core.sparseCheckout",
    description: 'Enable "sparse checkout" feature. See git-sparse-checkout[1] for more information'
  }, {
    name: "core.sparseCheckoutCone",
    description: `Enables the "cone mode" of the sparse checkout feature. When the sparse-checkout file contains a limited set of patterns, this mode provides significant performance advantages. The "non-cone mode" can be requested to allow specifying more flexible patterns by setting this variable to 'false'. See git-sparse-checkout[1] for more information`
  }, {
    name: "core.splitIndex",
    description: "If true, the split-index feature of the index will be used. See git-update-index[1]. False by default"
  }, {
    name: "core.sshCommand",
    description: "If this variable is set, `git fetch` and `git push` will use the specified command instead of `ssh` when they need to connect to a remote system. The command is in the same form as the `GIT_SSH_COMMAND` environment variable and is overridden when the environment variable is set"
  }, {
    name: "core.symlinks",
    description: "If false, symbolic links are checked out as small plain files that contain the link text. git-update-index[1] and git-add[1] will not change the recorded type to regular file. Useful on filesystems like FAT that do not support symbolic links"
  }, {
    name: "core.trustctime",
    description: "If false, the ctime differences between the index and the working tree are ignored; useful when the inode change time is regularly modified by something outside Git (file system crawlers and some backup systems). See git-update-index[1]. True by default"
  }, {
    name: "core.unsetenvvars",
    description: "Windows-only: comma-separated list of environment variables' names that need to be unset before spawning any other process. Defaults to `PERL5LIB` to account for the fact that Git for Windows insists on using its own Perl interpreter"
  }, {
    name: "core.untrackedCache",
    description: "Determines what to do about the untracked cache feature of the index. It will be kept, if this variable is unset or set to `keep`. It will automatically be added if set to `true`. And it will automatically be removed, if set to `false`. Before setting it to `true`, you should check that mtime is working properly on your system. See git-update-index[1]. `keep` by default, unless `feature.manyFiles` is enabled which sets this setting to `true` by default"
  }, {
    name: "core.useReplaceRefs",
    description: "If set to `false`, behave as if the `--no-replace-objects` option was given on the command line. See git[1] and git-replace[1] for more information"
  }, {
    name: "core.warnAmbiguousRefs",
    description: "If true, Git will warn you if the ref name you passed it is ambiguous and might match multiple refs in the repository. True by default"
  }, {
    name: "core.whitespace",
    description: "A comma separated list of common whitespace problems to notice. 'git diff' will use `color.diff.whitespace` to highlight them, and 'git apply --whitespace=error' will consider them as errors. You can prefix `-` to disable any of them (e.g. `-trailing-space`):"
  }, {
    name: "core.worktree",
    description: "Set the path to the root of the working tree. If `GIT_COMMON_DIR` environment variable is set, core.worktree is ignored and not used for determining the root of working tree. This can be overridden by the `GIT_WORK_TREE` environment variable and the `--work-tree` command-line option. The value can be an absolute path or relative to the path to the .git directory, which is either specified by --git-dir or GIT_DIR, or automatically discovered. If --git-dir or GIT_DIR is specified but none of --work-tree, GIT_WORK_TREE and core.worktree is specified, the current working directory is regarded as the top level of your working tree"
  }, {
    name: "credential.helper",
    description: "Specify an external helper to be called when a username or password credential is needed; the helper may consult external storage to avoid prompting the user for the credentials. This is normally the name of a credential helper with possible arguments, but may also be an absolute path with arguments or, if preceded by `!`, shell commands"
  }, {
    name: "credential.useHttpPath",
    description: 'When acquiring credentials, consider the "path" component of an http or https URL to be important. Defaults to false. See gitcredentials[7] for more information'
  }, {
    name: "credential.username",
    description: "If no username is set for a network authentication, use this username by default. See credential.<context>.* below, and gitcredentials[7]"
  }, {
    name: "credentialCache.ignoreSIGHUP",
    description: "Tell git-credential-cache--daemon to ignore SIGHUP, instead of quitting"
  }, {
    name: "credentialStore.lockTimeoutMS",
    description: "The length of time, in milliseconds, for git-credential-store to retry when trying to lock the credentials file. Value 0 means not to retry at all; -1 means to try indefinitely. Default is 1000 (i.e., retry for 1s)"
  }, {
    name: "credential.<url>.helper",
    insertValue: "credential.{cursor}.helper",
    description: "Specify an external helper to be called when a username or password credential is needed; the helper may consult external storage to avoid prompting the user for the credentials. This is normally the name of a credential helper with possible arguments, but may also be an absolute path with arguments or, if preceded by `!`, shell commands"
  }, {
    name: "credential.<url>.useHttpPath",
    insertValue: "credential.{cursor}.useHttpPath",
    description: 'When acquiring credentials, consider the "path" component of an http or https URL to be important. Defaults to false. See gitcredentials[7] for more information'
  }, {
    name: "credential.<url>.username",
    insertValue: "credential.{cursor}.username",
    description: "If no username is set for a network authentication, use this username by default. See credential.<context>.* below, and gitcredentials[7]"
  }, {
    name: "credentialCache.<url>.ignoreSIGHUP",
    insertValue: "credentialCache.{cursor}.ignoreSIGHUP",
    description: "Tell git-credential-cache--daemon to ignore SIGHUP, instead of quitting"
  }, {
    name: "credentialStore.<url>.lockTimeoutMS",
    insertValue: "credentialStore.{cursor}.lockTimeoutMS",
    description: "The length of time, in milliseconds, for git-credential-store to retry when trying to lock the credentials file. Value 0 means not to retry at all; -1 means to try indefinitely. Default is 1000 (i.e., retry for 1s)"
  }, {
    name: "diff.<driver>.binary",
    insertValue: "diff.{cursor}.binary",
    description: "Set this option to true to make the diff driver treat files as binary. See gitattributes[5] for details"
  }, {
    name: "diff.<driver>.cachetextconv",
    insertValue: "diff.{cursor}.cachetextconv",
    description: "Set this option to true to make the diff driver cache the text conversion outputs. See gitattributes[5] for details"
  }, {
    name: "diff.<driver>.command",
    insertValue: "diff.{cursor}.command",
    description: "The custom diff driver command. See gitattributes[5] for details"
  }, {
    name: "diff.<driver>.textconv",
    insertValue: "diff.{cursor}.textconv",
    description: "The command that the diff driver should call to generate the text-converted version of a file. The result of the conversion is used to generate a human-readable diff. See gitattributes[5] for details"
  }, {
    name: "diff.<driver>.wordRegex",
    insertValue: "diff.{cursor}.wordRegex",
    description: "The regular expression that the diff driver should use to split words in a line. See gitattributes[5] for details"
  }, {
    name: "diff.<driver>.xfuncname",
    insertValue: "diff.{cursor}.xfuncname",
    description: "The regular expression that the diff driver should use to recognize the hunk header. A built-in pattern may also be used. See gitattributes[5] for details"
  }, {
    name: "diff.algorithm",
    description: "Choose a diff algorithm"
  }, {
    name: "diff.autoRefreshIndex",
    description: "When using 'git diff' to compare with work tree files, do not consider stat-only change as changed. Instead, silently run `git update-index --refresh` to update the cached stat information for paths whose contents in the work tree match the contents in the index. This option defaults to true. Note that this affects only 'git diff' Porcelain, and not lower level 'diff' commands such as 'git diff-files'"
  }, {
    name: "diff.colorMoved",
    description: "If set to either a valid `<mode>` or a true value, moved lines in a diff are colored differently, for details of valid modes see '--color-moved' in git-diff[1]. If simply set to true the default color mode will be used. When set to false, moved lines are not colored"
  }, {
    name: "diff.colorMovedWS",
    description: "When moved lines are colored using e.g. the `diff.colorMoved` setting, this option controls the `<mode>` how spaces are treated for details of valid modes see '--color-moved-ws' in git-diff[1]"
  }, {
    name: "diff.context",
    description: "Generate diffs with <n> lines of context instead of the default of 3. This value is overridden by the -U option"
  }, {
    name: "diff.dirstat",
    description: "A comma separated list of `--dirstat` parameters specifying the default behavior of the `--dirstat` option to git-diff[1] and friends. The defaults can be overridden on the command line (using `--dirstat=<param1,param2,...>`). The fallback defaults (when not changed by `diff.dirstat`) are `changes,noncumulative,3`. The following parameters are available:"
  }, {
    name: "diff.external",
    description: 'If this config variable is set, diff generation is not performed using the internal diff machinery, but using the given command. Can be overridden with the `GIT_EXTERNAL_DIFF\' environment variable. The command is called with parameters as described under "git Diffs" in git[1]. Note: if you want to use an external diff program only on a subset of your files, you might want to use gitattributes[5] instead'
  }, {
    name: "diff.guitool",
    description: "Controls which diff tool is used by git-difftool[1] when the -g/--gui flag is specified. This variable overrides the value configured in `merge.guitool`. The list below shows the valid built-in values. Any other value is treated as a custom diff tool and requires that a corresponding difftool.<guitool>.cmd variable is defined"
  }, {
    name: "diff.ignoreSubmodules",
    description: "Sets the default value of --ignore-submodules. Note that this affects only 'git diff' Porcelain, and not lower level 'diff' commands such as 'git diff-files'. 'git checkout' and 'git switch' also honor this setting when reporting uncommitted changes. Setting it to 'all' disables the submodule summary normally shown by 'git commit' and 'git status' when `status.submoduleSummary` is set unless it is overridden by using the --ignore-submodules command-line option. The 'git submodule' commands are not affected by this setting. By default this is set to untracked so that any untracked submodules are ignored"
  }, {
    name: "diff.indentHeuristic",
    description: "Set this option to `false` to disable the default heuristics that shift diff hunk boundaries to make patches easier to read"
  }, {
    name: "diff.interHunkContext",
    description: "Show the context between diff hunks, up to the specified number of lines, thereby fusing the hunks that are close to each other. This value serves as the default for the `--inter-hunk-context` command line option"
  }, {
    name: "diff.mnemonicPrefix",
    description: `If set, 'git diff' uses a prefix pair that is different from the standard "a/" and "b/" depending on what is being compared. When this configuration is in effect, reverse diff output also swaps the order of the prefixes:`
  }, {
    name: "diff.noprefix",
    description: "If set, 'git diff' does not show any source or destination prefix"
  }, {
    name: "diff.orderFile",
    description: "File indicating how to order files within a diff. See the '-O' option to git-diff[1] for details. If `diff.orderFile` is a relative pathname, it is treated as relative to the top of the working tree"
  }, {
    name: "diff.relative",
    description: "If set to 'true', 'git diff' does not show changes outside of the directory and show pathnames relative to the current directory"
  }, {
    name: "diff.renameLimit",
    description: "The number of files to consider in the exhaustive portion of copy/rename detection; equivalent to the 'git diff' option `-l`. If not set, the default value is currently 1000. This setting has no effect if rename detection is turned off"
  }, {
    name: "diff.renames",
    description: `Whether and how Git detects renames. If set to "false", rename detection is disabled. If set to "true", basic rename detection is enabled. If set to "copies" or "copy", Git will detect copies, as well. Defaults to true. Note that this affects only 'git diff' Porcelain like git-diff[1] and git-log[1], and not lower level commands such as git-diff-files[1]`
  }, {
    name: "diff.statGraphWidth",
    description: "Limit the width of the graph part in --stat output. If set, applies to all commands generating --stat output except format-patch"
  }, {
    name: "diff.submodule",
    description: 'Specify the format in which differences in submodules are shown. The "short" format just shows the names of the commits at the beginning and end of the range. The "log" format lists the commits in the range like git-submodule[1] `summary` does. The "diff" format shows an inline diff of the changed contents of the submodule. Defaults to "short"'
  }, {
    name: "diff.suppressBlankEmpty",
    description: "A boolean to inhibit the standard behavior of printing a space before each empty output line. Defaults to false"
  }, {
    name: "diff.tool",
    description: "Controls which diff tool is used by git-difftool[1]. This variable overrides the value configured in `merge.tool`. The list below shows the valid built-in values. Any other value is treated as a custom diff tool and requires that a corresponding difftool.<tool>.cmd variable is defined"
  }, {
    name: "diff.wordRegex",
    description: 'A POSIX Extended Regular Expression used to determine what is a "word" when performing word-by-word difference calculations. Character sequences that match the regular expression are "words", all other characters are *ignorable* whitespace'
  }, {
    name: "diff.wsErrorHighlight",
    description: "Highlight whitespace errors in the `context`, `old` or `new` lines of the diff. Multiple values are separated by comma, `none` resets previous values, `default` reset the list to `new` and `all` is a shorthand for `old,new,context`. The whitespace errors are colored with `color.diff.whitespace`. The command line option `--ws-error-highlight=<kind>` overrides this setting"
  }, {
    name: "difftool.<tool>.cmd",
    insertValue: "difftool.{cursor}.cmd",
    description: "Specify the command to invoke the specified diff tool. The specified command is evaluated in shell with the following variables available: 'LOCAL' is set to the name of the temporary file containing the contents of the diff pre-image and 'REMOTE' is set to the name of the temporary file containing the contents of the diff post-image"
  }, {
    name: "difftool.<tool>.path",
    insertValue: "difftool.{cursor}.path",
    description: "Override the path for the given tool. This is useful in case your tool is not in the PATH"
  }, {
    name: "difftool.prompt",
    description: "Prompt before each invocation of the diff tool"
  }, {
    name: "extensions.objectFormat",
    description: "Specify the hash algorithm to use. The acceptable values are `sha1` and `sha256`. If not specified, `sha1` is assumed. It is an error to specify this key unless `core.repositoryFormatVersion` is 1"
  }, {
    name: "extensions.worktreeConfig",
    description: "If enabled, then worktrees will load config settings from the `$GIT_DIR/config.worktree` file in addition to the `$GIT_COMMON_DIR/config` file. Note that `$GIT_COMMON_DIR` and `$GIT_DIR` are the same for the main working tree, while other working trees have `$GIT_DIR` equal to `$GIT_COMMON_DIR/worktrees/<id>/`. The settings in the `config.worktree` file will override settings from any other config files"
  }, {
    name: "fastimport.unpackLimit",
    description: "If the number of objects imported by git-fast-import[1] is below this limit, then the objects will be unpacked into loose object files. However if the number of imported objects equals or exceeds this limit then the pack will be stored as a pack. Storing the pack from a fast-import can make the import operation complete faster, especially on slow filesystems. If not set, the value of `transfer.unpackLimit` is used instead"
  }, {
    name: "feature.*",
    insertValue: "feature.{cursor}",
    description: "The config settings that start with `feature.` modify the defaults of a group of other config settings. These groups are created by the Git developer community as recommended defaults and are subject to change. In particular, new config options may be added with different defaults"
  }, {
    name: "feature.experimental",
    description: "Enable config options that are new to Git, and are being considered for future defaults. Config settings included here may be added or removed with each release, including minor version updates. These settings may have unintended interactions since they are so new. Please enable this setting if you are interested in providing feedback on experimental features. The new default values are:"
  }, {
    name: "feature.manyFiles",
    description: "Enable config options that optimize for repos with many files in the working directory. With many files, commands such as `git status` and `git checkout` may be slow and these new defaults improve performance:"
  }, {
    name: "fetch.fsck.<msg-id>",
    insertValue: "fetch.fsck.{cursor}",
    description: "Acts like `fsck.<msg-id>`, but is used by git-fetch-pack[1] instead of git-fsck[1]. See the `fsck.<msg-id>` documentation for details"
  }, {
    name: "fetch.fsck.skipList",
    description: "Acts like `fsck.skipList`, but is used by git-fetch-pack[1] instead of git-fsck[1]. See the `fsck.skipList` documentation for details"
  }, {
    name: "fetch.fsckObjects",
    description: "If it is set to true, git-fetch-pack will check all fetched objects. See `transfer.fsckObjects` for what's checked. Defaults to false. If not set, the value of `transfer.fsckObjects` is used instead"
  }, {
    name: "fetch.negotiationAlgorithm",
    description: 'Control how information about the commits in the local repository is sent when negotiating the contents of the packfile to be sent by the server. Set to "consecutive" to use an algorithm that walks over consecutive commits checking each one. Set to "skipping" to use an algorithm that skips commits in an effort to converge faster, but may result in a larger-than-necessary packfile; or set to "noop" to not send any information at all, which will almost certainly result in a larger-than-necessary packfile, but will skip the negotiation step. Set to "default" to override settings made previously and use the default behaviour. The default is normally "consecutive", but if `feature.experimental` is true, then the default is "skipping". Unknown values will cause \'git fetch\' to error out'
  }, {
    name: "fetch.output",
    description: "Control how ref update status is printed. Valid values are `full` and `compact`. Default value is `full`. See section OUTPUT in git-fetch[1] for detail"
  }, {
    name: "fetch.parallel",
    description: "Specifies the maximal number of fetch operations to be run in parallel at a time (submodules, or remotes when the `--multiple` option of git-fetch[1] is in effect)"
  }, {
    name: "fetch.prune",
    description: "If true, fetch will automatically behave as if the `--prune` option was given on the command line. See also `remote.<name>.prune` and the PRUNING section of git-fetch[1]"
  }, {
    name: "fetch.pruneTags",
    description: "If true, fetch will automatically behave as if the `refs/tags/*:refs/tags/*` refspec was provided when pruning, if not set already. This allows for setting both this option and `fetch.prune` to maintain a 1=1 mapping to upstream refs. See also `remote.<name>.pruneTags` and the PRUNING section of git-fetch[1]"
  }, {
    name: "fetch.recurseSubmodules",
    description: "This option controls whether `git fetch` (and the underlying fetch in `git pull`) will recursively fetch into populated submodules. This option can be set either to a boolean value or to 'on-demand'. Setting it to a boolean changes the behavior of fetch and pull to recurse unconditionally into submodules when set to true or to not recurse at all when set to false. When set to 'on-demand', fetch and pull will only recurse into a populated submodule when its superproject retrieves a commit that updates the submodule's reference. Defaults to 'on-demand', or to the value of 'submodule.recurse' if set"
  }, {
    name: "fetch.showForcedUpdates",
    description: "Set to false to enable `--no-show-forced-updates` in git-fetch[1] and git-pull[1] commands. Defaults to true"
  }, {
    name: "fetch.unpackLimit",
    description: "If the number of objects fetched over the Git native transfer is below this limit, then the objects will be unpacked into loose object files. However if the number of received objects equals or exceeds this limit then the received pack will be stored as a pack, after adding any missing delta bases. Storing the pack from a push can make the push operation complete faster, especially on slow filesystems. If not set, the value of `transfer.unpackLimit` is used instead"
  }, {
    name: "fetch.writeCommitGraph",
    description: "Set to true to write a commit-graph after every `git fetch` command that downloads a pack-file from a remote. Using the `--split` option, most executions will create a very small commit-graph file on top of the existing commit-graph file(s). Occasionally, these files will merge and the write may take longer. Having an updated commit-graph file helps performance of many Git commands, including `git merge-base`, `git push -f`, and `git log --graph`. Defaults to false"
  }, {
    name: "filter.<driver>.clean",
    insertValue: "filter.{cursor}.clean",
    description: "The command which is used to convert the content of a worktree file to a blob upon checkin. See gitattributes[5] for details"
  }, {
    name: "filter.<driver>.smudge",
    insertValue: "filter.{cursor}.smudge",
    description: "The command which is used to convert the content of a blob object to a worktree file upon checkout. See gitattributes[5] for details"
  }, {
    name: "format.attach",
    description: "Enable multipart/mixed attachments as the default for 'format-patch'. The value can also be a double quoted string which will enable attachments as the default and set the value as the boundary. See the --attach option in git-format-patch[1]"
  }, {
    name: "format.cc",
    description: "Additional recipients to include in a patch to be submitted by mail. See the --to and --cc options in git-format-patch[1]"
  }, {
    name: "format.coverFromDescription",
    description: "The default mode for format-patch to determine which parts of the cover letter will be populated using the branch's description. See the `--cover-from-description` option in git-format-patch[1]"
  }, {
    name: "format.coverLetter",
    description: `A boolean that controls whether to generate a cover-letter when format-patch is invoked, but in addition can be set to "auto", to generate a cover-letter only when there's more than one patch. Default is false`
  }, {
    name: "format.encodeEmailHeaders",
    description: 'Encode email headers that have non-ASCII characters with "Q-encoding" (described in RFC 2047) for email transmission. Defaults to true'
  }, {
    name: "format.filenameMaxLength",
    description: "The maximum length of the output filenames generated by the `format-patch` command; defaults to 64. Can be overridden by the `--filename-max-length=<n>` command line option"
  }, {
    name: "format.from",
    description: 'Provides the default value for the `--from` option to format-patch. Accepts a boolean value, or a name and email address. If false, format-patch defaults to `--no-from`, using commit authors directly in the "From:" field of patch mails. If true, format-patch defaults to `--from`, using your committer identity in the "From:" field of patch mails and including a "From:" field in the body of the patch mail if different. If set to a non-boolean value, format-patch uses that value instead of your committer identity. Defaults to false'
  }, {
    name: "format.headers",
    description: "Additional email headers to include in a patch to be submitted by mail. See git-format-patch[1]"
  }, {
    name: "format.notes",
    description: "Provides the default value for the `--notes` option to format-patch. Accepts a boolean value, or a ref which specifies where to get notes. If false, format-patch defaults to `--no-notes`. If true, format-patch defaults to `--notes`. If set to a non-boolean value, format-patch defaults to `--notes=<ref>`, where `ref` is the non-boolean value. Defaults to false"
  }, {
    name: "format.numbered",
    description: 'A boolean which can enable or disable sequence numbers in patch subjects. It defaults to "auto" which enables it only if there is more than one patch. It can be enabled or disabled for all messages by setting it to "true" or "false". See --numbered option in git-format-patch[1]'
  }, {
    name: "format.outputDirectory",
    description: "Set a custom directory to store the resulting files instead of the current working directory. All directory components will be created"
  }, {
    name: "format.pretty",
    description: "The default pretty format for log/show/whatchanged command, See git-log[1], git-show[1], git-whatchanged[1]"
  }, {
    name: "format.signature",
    description: 'The default for format-patch is to output a signature containing the Git version number. Use this variable to change that default. Set this variable to the empty string ("") to suppress signature generation'
  }, {
    name: "format.signatureFile",
    description: "Works just like format.signature except the contents of the file specified by this variable will be used as the signature"
  }, {
    name: "format.signOff",
    description: "A boolean value which lets you enable the `-s/--signoff` option of format-patch by default. *Note:* Adding the `Signed-off-by` trailer to a patch should be a conscious act and means that you certify you have the rights to submit this work under the same open source license. Please see the 'SubmittingPatches' document for further discussion"
  }, {
    name: "format.subjectPrefix",
    description: "The default for format-patch is to output files with the '[PATCH]' subject prefix. Use this variable to change that prefix"
  }