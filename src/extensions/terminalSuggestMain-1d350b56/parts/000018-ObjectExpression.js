{
    name: "pack.preferBitmapTips",
    description: 'When selecting which commits will receive bitmaps, prefer a commit at the tip of any reference that is a suffix of any value of this configuration over any other commits in the "selection window"'
  }, {
    name: "pack.threads",
    description: "Specifies the number of threads to spawn when searching for best delta matches. This requires that git-pack-objects[1] be compiled with pthreads otherwise this option is ignored with a warning. This is meant to reduce packing time on multiprocessor machines. The required amount of memory for the delta search window is however multiplied by the number of threads. Specifying 0 will cause Git to auto-detect the number of CPU's and set the number of threads accordingly"
  }, {
    name: "pack.useBitmaps",
    description: "When true, git will use pack bitmaps (if available) when packing to stdout (e.g., during the server side of a fetch). Defaults to true. You should not generally need to turn this off unless you are debugging pack bitmaps"
  }, {
    name: "pack.useSparse",
    description: "When true, git will default to using the '--sparse' option in 'git pack-objects' when the '--revs' option is present. This algorithm only walks trees that appear in paths that introduce new objects. This can have significant performance benefits when computing a pack to send a small change. However, it is possible that extra objects are added to the pack-file if the included commits contain certain types of direct renames. Default is `true`"
  }, {
    name: "pack.window",
    description: "The size of the window used by git-pack-objects[1] when no window size is given on the command line. Defaults to 10"
  }, {
    name: "pack.windowMemory",
    description: 'The maximum size of memory that is consumed by each thread in git-pack-objects[1] for pack window memory when no limit is given on the command line. The value can be suffixed with "k", "m", or "g". When left unconfigured (or set explicitly to 0), there will be no limit'
  }, {
    name: "pack.writeBitmapHashCache",
    description: `When true, git will include a "hash cache" section in the bitmap index (if one is written). This cache can be used to feed git's delta heuristics, potentially leading to better deltas between bitmapped and non-bitmapped objects (e.g., when serving a fetch between an older, bitmapped pack and objects that have been pushed since the last gc). The downside is that it consumes 4 bytes per object of disk space. Defaults to true`
  }, {
    name: "pack.writeBitmapLookupTable",
    description: 'When true, Git will include a "lookup table" section in the bitmap index (if one is written). This table is used to defer loading individual bitmaps as late as possible. This can be beneficial in repositories that have relatively large bitmap indexes. Defaults to false'
  }, {
    name: "pack.writeBitmaps",
    description: "This is a deprecated synonym for `repack.writeBitmaps`",
    deprecated: !0,
    hidden: !0
  }, {
    name: "pack.writeReverseIndex",
    description: "When true, git will write a corresponding .rev file (see: gitformat-pack[5]) for each new packfile that it writes in all places except for git-fast-import[1] and in the bulk checkin mechanism. Defaults to false"
  }, {
    name: "pager.<cmd>",
    insertValue: "pager.{cursor}",
    description: "If the value is boolean, turns on or off pagination of the output of a particular Git subcommand when writing to a tty. Otherwise, turns on pagination for the subcommand using the pager specified by the value of `pager.<cmd>`. If `--paginate` or `--no-pager` is specified on the command line, it takes precedence over this option. To disable pagination for all commands, set `core.pager` or `GIT_PAGER` to `cat`"
  }, {
    name: "pretty.<name>",
    insertValue: "pretty.{cursor}",
    description: 'Alias for a --pretty= format string, as specified in git-log[1]. Any aliases defined here can be used just as the built-in pretty formats could. For example, running `git config pretty.changelog "format:* %H %s"` would cause the invocation `git log --pretty=changelog` to be equivalent to running `git log "--pretty=format:* %H %s"`. Note that an alias with the same name as a built-in format will be silently ignored'
  }, {
    name: "protocol.<name>.allow",
    insertValue: "protocol.{cursor}.allow",
    description: "Set a policy to be used by protocol `<name>` with clone/fetch/push commands. See `protocol.allow` above for the available policies"
  }, {
    name: "protocol.allow",
    description: "If set, provide a user defined default policy for all protocols which don't explicitly have a policy (`protocol.<name>.allow`). By default, if unset, known-safe protocols (http, https, git, ssh, file) have a default policy of `always`, known-dangerous protocols (ext) have a default policy of `never`, and all other protocols have a default policy of `user`. Supported policies:"
  }, {
    name: "protocol.version",
    description: "If set, clients will attempt to communicate with a server using the specified protocol version. If the server does not support it, communication falls back to version 0. If unset, the default is `2`. Supported versions:"
  }, {
    name: "pull.ff",
    description: "By default, Git does not create an extra merge commit when merging a commit that is a descendant of the current commit. Instead, the tip of the current branch is fast-forwarded. When set to `false`, this variable tells Git to create an extra merge commit in such a case (equivalent to giving the `--no-ff` option from the command line). When set to `only`, only such fast-forward merges are allowed (equivalent to giving the `--ff-only` option from the command line). This setting overrides `merge.ff` when pulling"
  }, {
    name: "pull.octopus",
    description: "The default merge strategy to use when pulling multiple branches at once"
  }, {
    name: "pull.rebase",
    description: 'When true, rebase branches on top of the fetched branch, instead of merging the default branch from the default remote when "git pull" is run. See "branch.<name>.rebase" for setting this on a per-branch basis'
  }, {
    name: "pull.twohead",
    description: "The default merge strategy to use when pulling a single branch"
  }, {
    name: "push.autoSetupRemote",
    description: "If set to \"true\" assume `--set-upstream` on default push when no upstream tracking exists for the current branch; this option takes effect with push.default options 'simple', 'upstream', and 'current'. It is useful if by default you want new branches to be pushed to the default remote (like the behavior of 'push.default=current') and you also want the upstream tracking to be set. Workflows most likely to benefit from this option are 'simple' central workflows where all branches are expected to have the same name on the remote"
  }, {
    name: "push.default",
    description: "Defines the action `git push` should take if no refspec is given (whether from the command-line, config, or elsewhere). Different values are well-suited for specific workflows; for instance, in a purely central workflow (i.e. the fetch source is equal to the push destination), `upstream` is probably what you want. Possible values are:"
  }, {
    name: "push.followTags",
    description: "If set to true enable `--follow-tags` option by default. You may override this configuration at time of push by specifying `--no-follow-tags`"
  }, {
    name: "push.gpgSign",
    description: "May be set to a boolean value, or the string 'if-asked'. A true value causes all pushes to be GPG signed, as if `--signed` is passed to git-push[1]. The string 'if-asked' causes pushes to be signed if the server supports it, as if `--signed=if-asked` is passed to 'git push'. A false value may override a value from a lower-priority config file. An explicit command-line flag always overrides this config option"
  }, {
    name: "push.negotiate",
    description: `If set to "true", attempt to reduce the size of the packfile sent by rounds of negotiation in which the client and the server attempt to find commits in common. If "false", Git will rely solely on the server's ref advertisement to find commits in common`
  }, {
    name: "push.pushOption",
    description: "When no `--push-option=<option>` argument is given from the command line, `git push` behaves as if each <value> of this variable is given as `--push-option=<value>`"
  }, {
    name: "push.recurseSubmodules",
    description: "Make sure all submodule commits used by the revisions to be pushed are available on a remote-tracking branch. If the value is 'check' then Git will verify that all submodule commits that changed in the revisions to be pushed are available on at least one remote of the submodule. If any commits are missing, the push will be aborted and exit with non-zero status. If the value is 'on-demand' then all submodules that changed in the revisions to be pushed will be pushed. If on-demand was not able to push all necessary revisions it will also be aborted and exit with non-zero status. If the value is 'no' then default behavior of ignoring submodules when pushing is retained. You may override this configuration at time of push by specifying '--recurse-submodules=check|on-demand|no'. If not set, 'no' is used by default, unless 'submodule.recurse' is set (in which case a 'true' value means 'on-demand')"
  }, {
    name: "push.useBitmaps",
    description: 'If set to "false", disable use of bitmaps for "git push" even if `pack.useBitmaps` is "true", without preventing other git operations from using bitmaps. Default is true'
  }, {
    name: "push.useForceIfIncludes",
    description: 'If set to "true", it is equivalent to specifying `--force-if-includes` as an option to git-push[1] in the command line. Adding `--no-force-if-includes` at the time of push overrides this configuration setting'
  }, {
    name: "rebase.abbreviateCommands",
    description: "If set to true, `git rebase` will use abbreviated command names in the todo list resulting in something like this:"
  }, {
    name: "rebase.autoSquash",
    description: "If set to true enable `--autosquash` option by default"
  }, {
    name: "rebase.autoStash",
    description: "When set to true, automatically create a temporary stash entry before the operation begins, and apply it after the operation ends. This means that you can run rebase on a dirty worktree. However, use with care: the final stash application after a successful rebase might result in non-trivial conflicts. This option can be overridden by the `--no-autostash` and `--autostash` options of git-rebase[1]. Defaults to false"
  }, {
    name: "rebase.backend",
    description: "Default backend to use for rebasing. Possible choices are 'apply' or 'merge'. In the future, if the merge backend gains all remaining capabilities of the apply backend, this setting may become unused"
  }, {
    name: "rebase.forkPoint",
    description: "If set to false set `--no-fork-point` option by default"
  }, {
    name: "rebase.instructionFormat",
    description: "A format string, as specified in git-log[1], to be used for the todo list during an interactive rebase. The format will automatically have the long commit hash prepended to the format"
  }, {
    name: "rebase.missingCommitsCheck",
    description: 'If set to "warn", git rebase -i will print a warning if some commits are removed (e.g. a line was deleted), however the rebase will still proceed. If set to "error", it will print the previous warning and stop the rebase, \'git rebase --edit-todo\' can then be used to correct the error. If set to "ignore", no checking is done. To drop a commit without warning or error, use the `drop` command in the todo list. Defaults to "ignore"'
  }, {
    name: "rebase.rescheduleFailedExec",
    description: "Automatically reschedule `exec` commands that failed. This only makes sense in interactive mode (or when an `--exec` option was provided). This is the same as specifying the `--reschedule-failed-exec` option"
  }, {
    name: "rebase.stat",
    description: "Whether to show a diffstat of what changed upstream since the last rebase. False by default"
  }, {
    name: "rebase.updateRefs",
    description: "If set to true enable `--update-refs` option by default"
  }, {
    name: "receive.advertiseAtomic",
    description: "By default, git-receive-pack will advertise the atomic push capability to its clients. If you don't want to advertise this capability, set this variable to false"
  }, {
    name: "receive.advertisePushOptions",
    description: "When set to true, git-receive-pack will advertise the push options capability to its clients. False by default"
  }, {
    name: "receive.autogc",
    description: 'By default, git-receive-pack will run "git-gc --auto" after receiving data from git-push and updating refs. You can stop it by setting this variable to false'
  }, {
    name: "receive.certNonceSeed",
    description: 'By setting this variable to a string, `git receive-pack` will accept a `git push --signed` and verifies it by using a "nonce" protected by HMAC using this string as a secret key'
  }, {
    name: "receive.certNonceSlop",
    description: 'When a `git push --signed` sent a push certificate with a "nonce" that was issued by a receive-pack serving the same repository within this many seconds, export the "nonce" found in the certificate to `GIT_PUSH_CERT_NONCE` to the hooks (instead of what the receive-pack asked the sending side to include). This may allow writing checks in `pre-receive` and `post-receive` a bit easier. Instead of checking `GIT_PUSH_CERT_NONCE_SLOP` environment variable that records by how many seconds the nonce is stale to decide if they want to accept the certificate, they only can check `GIT_PUSH_CERT_NONCE_STATUS` is `OK`'
  }, {
    name: "receive.denyCurrentBranch",
    description: 'If set to true or "refuse", git-receive-pack will deny a ref update to the currently checked out branch of a non-bare repository. Such a push is potentially dangerous because it brings the HEAD out of sync with the index and working tree. If set to "warn", print a warning of such a push to stderr, but allow the push to proceed. If set to false or "ignore", allow such pushes with no message. Defaults to "refuse"'
  }, {
    name: "receive.denyDeleteCurrent",
    description: "If set to true, git-receive-pack will deny a ref update that deletes the currently checked out branch of a non-bare repository"
  }, {
    name: "receive.denyDeletes",
    description: "If set to true, git-receive-pack will deny a ref update that deletes the ref. Use this to prevent such a ref deletion via a push"
  }, {
    name: "receive.denyNonFastForwards",
    description: "If set to true, git-receive-pack will deny a ref update which is not a fast-forward. Use this to prevent such an update via a push, even if that push is forced. This configuration variable is set when initializing a shared repository"
  }, {
    name: "receive.fsck.<msg-id>",
    insertValue: "receive.fsck.{cursor}",
    description: "Acts like `fsck.<msg-id>`, but is used by git-receive-pack[1] instead of git-fsck[1]. See the `fsck.<msg-id>` documentation for details"
  }, {
    name: "receive.fsck.skipList",
    description: "Acts like `fsck.skipList`, but is used by git-receive-pack[1] instead of git-fsck[1]. See the `fsck.skipList` documentation for details"
  }, {
    name: "receive.fsckObjects",
    description: "If it is set to true, git-receive-pack will check all received objects. See `transfer.fsckObjects` for what's checked. Defaults to false. If not set, the value of `transfer.fsckObjects` is used instead"
  }, {
    name: "receive.hideRefs",
    description: "This variable is the same as `transfer.hideRefs`, but applies only to `receive-pack` (and so affects pushes, but not fetches). An attempt to update or delete a hidden ref by `git push` is rejected"
  }, {
    name: "receive.keepAlive",
    description: "After receiving the pack from the client, `receive-pack` may produce no output (if `--quiet` was specified) while processing the pack, causing some networks to drop the TCP connection. With this option set, if `receive-pack` does not transmit any data in this phase for `receive.keepAlive` seconds, it will send a short keepalive packet. The default is 5 seconds; set to 0 to disable keepalives entirely"
  }, {
    name: "receive.maxInputSize",
    description: "If the size of the incoming pack stream is larger than this limit, then git-receive-pack will error out, instead of accepting the pack file. If not set or set to 0, then the size is unlimited"
  }, {
    name: "receive.procReceiveRefs",
    description: 'This is a multi-valued variable that defines reference prefixes to match the commands in `receive-pack`. Commands matching the prefixes will be executed by an external hook "proc-receive", instead of the internal `execute_commands` function. If this variable is not defined, the "proc-receive" hook will never be used, and all commands will be executed by the internal `execute_commands` function'
  }, {
    name: "receive.shallowUpdate",
    description: "If set to true, .git/shallow can be updated when new refs require new shallow roots. Otherwise those refs are rejected"
  }, {
    name: "receive.unpackLimit",
    description: "If the number of objects received in a push is below this limit then the objects will be unpacked into loose object files. However if the number of received objects equals or exceeds this limit then the received pack will be stored as a pack, after adding any missing delta bases. Storing the pack from a push can make the push operation complete faster, especially on slow filesystems. If not set, the value of `transfer.unpackLimit` is used instead"
  }, {
    name: "receive.updateServerInfo",
    description: "If set to true, git-receive-pack will run git-update-server-info after receiving data from git-push and updating refs"
  }, {
    name: "remote.<name>.fetch",
    insertValue: "remote.{cursor}.fetch",
    description: 'The default set of "refspec" for git-fetch[1]. See git-fetch[1]'
  }, {
    name: "remote.<name>.mirror",
    insertValue: "remote.{cursor}.mirror",
    description: "If true, pushing to this remote will automatically behave as if the `--mirror` option was given on the command line"
  }, {
    name: "remote.<name>.partialclonefilter",
    insertValue: "remote.{cursor}.partialclonefilter",
    description: "The filter that will be applied when fetching from this promisor remote. Changing or clearing this value will only affect fetches for new commits. To fetch associated objects for commits already present in the local object database, use the `--refetch` option of git-fetch[1]"
  }, {
    name: "remote.<name>.promisor",
    insertValue: "remote.{cursor}.promisor",
    description: "When set to true, this remote will be used to fetch promisor objects"
  }, {
    name: "remote.<name>.proxy",
    insertValue: "remote.{cursor}.proxy",
    description: "For remotes that require curl (http, https and ftp), the URL to the proxy to use for that remote. Set to the empty string to disable proxying for that remote"
  }, {
    name: "remote.<name>.proxyAuthMethod",
    insertValue: "remote.{cursor}.proxyAuthMethod",
    description: "For remotes that require curl (http, https and ftp), the method to use for authenticating against the proxy in use (probably set in `remote.<name>.proxy`). See `http.proxyAuthMethod`"
  }, {
    name: "remote.<name>.prune",
    insertValue: "remote.{cursor}.prune",
    description: "When set to true, fetching from this remote by default will also remove any remote-tracking references that no longer exist on the remote (as if the `--prune` option was given on the command line). Overrides `fetch.prune` settings, if any"
  }, {
    name: "remote.<name>.pruneTags",
    insertValue: "remote.{cursor}.pruneTags",
    description: "When set to true, fetching from this remote by default will also remove any local tags that no longer exist on the remote if pruning is activated in general via `remote.<name>.prune`, `fetch.prune` or `--prune`. Overrides `fetch.pruneTags` settings, if any"
  }, {
    name: "remote.<name>.push",
    insertValue: "remote.{cursor}.push",
    description: 'The default set of "refspec" for git-push[1]. See git-push[1]'
  }, {
    name: "remote.<name>.pushurl",
    insertValue: "remote.{cursor}.pushurl",
    description: "The push URL of a remote repository. See git-push[1]"
  }, {
    name: "remote.<name>.receivepack",
    insertValue: "remote.{cursor}.receivepack",
    description: "The default program to execute on the remote side when pushing. See option --receive-pack of git-push[1]"
  }, {
    name: "remote.<name>.skipDefaultUpdate",
    insertValue: "remote.{cursor}.skipDefaultUpdate",
    description: "If true, this remote will be skipped by default when updating using git-fetch[1] or the `update` subcommand of git-remote[1]"
  }, {
    name: "remote.<name>.skipFetchAll",
    insertValue: "remote.{cursor}.skipFetchAll",
    description: "If true, this remote will be skipped by default when updating using git-fetch[1] or the `update` subcommand of git-remote[1]"
  }, {
    name: "remote.<name>.tagOpt",
    insertValue: "remote.{cursor}.tagOpt",
    description: "Setting this value to --no-tags disables automatic tag following when fetching from remote <name>. Setting it to --tags will fetch every tag from remote <name>, even if they are not reachable from remote branch heads. Passing these flags directly to git-fetch[1] can override this setting. See options --tags and --no-tags of git-fetch[1]"
  }, {
    name: "remote.<name>.uploadpack",
    insertValue: "remote.{cursor}.uploadpack",
    description: "The default program to execute on the remote side when fetching. See option --upload-pack of git-fetch-pack[1]"
  }, {
    name: "remote.<name>.url",
    insertValue: "remote.{cursor}.url",
    description: "The URL of a remote repository. See git-fetch[1] or git-push[1]"
  }, {
    name: "remote.<name>.vcs",
    insertValue: "remote.{cursor}.vcs",
    description: "Setting this to a value <vcs> will cause Git to interact with the remote with the git-remote-<vcs> helper"
  }, {
    name: "remote.pushDefault",
    description: "The remote to push to by default. Overrides `branch.<name>.remote` for all branches, and is overridden by `branch.<name>.pushRemote` for specific branches"
  }, {
    name: "remotes.<group>",
    insertValue: "remotes.{cursor}",
    description: 'The list of remotes which are fetched by "git remote update <group>". See git-remote[1]'
  }, {
    name: "repack.cruftThreads",
    description: "Parameters used by git-pack-objects[1] when generating a cruft pack and the respective parameters are not given over the command line. See similarly named `pack.*` configuration variables for defaults and meaning"
  }, {
    name: "repack.packKeptObjects",
    description: "If set to true, makes `git repack` act as if `--pack-kept-objects` was passed. See git-repack[1] for details. Defaults to `false` normally, but `true` if a bitmap index is being written (either via `--write-bitmap-index` or `repack.writeBitmaps`)"
  }, {
    name: "repack.updateServerInfo",
    description: "If set to false, git-repack[1] will not run git-update-server-info[1]. Defaults to true. Can be overridden when true by the `-n` option of git-repack[1]"
  }, {
    name: "repack.useDeltaBaseOffset",
    description: 'By default, git-repack[1] creates packs that use delta-base offset. If you need to share your repository with Git older than version 1.4.4, either directly or via a dumb protocol such as http, then you need to set this option to "false" and repack. Access from old Git versions over the native protocol are unaffected by this option'
  }, {
    name: "repack.useDeltaIslands",
    description: "If set to true, makes `git repack` act as if `--delta-islands` was passed. Defaults to `false`"
  }, {
    name: "repack.writeBitmaps",
    description: 'When true, git will write a bitmap index when packing all objects to disk (e.g., when `git repack -a` is run). This index can speed up the "counting objects" phase of subsequent packs created for clones and fetches, at the cost of some disk space and extra time spent on the initial repack. This has no effect if multiple packfiles are created. Defaults to true on bare repos, false otherwise'
  }, {
    name: "rerere.autoUpdate",
    description: "When set to true, `git-rerere` updates the index with the resulting contents after it cleanly resolves conflicts using previously recorded resolution. Defaults to false"
  }, {
    name: "rerere.enabled",
    description: 'Activate recording of resolved conflicts, so that identical conflict hunks can be resolved automatically, should they be encountered again. By default, git-rerere[1] is enabled if there is an `rr-cache` directory under the `$GIT_DIR`, e.g. if "rerere" was previously used in the repository'
  }, {
    name: "revert.reference",
    description: "Setting this variable to true makes `git revert` behave as if the `--reference` option is given"
  }, {
    name: "safe.bareRepository",
    description: "Specifies which bare repositories Git will work with. The currently supported values are:"
  }, {
    name: "safe.directory",
    description: "These config entries specify Git-tracked directories that are considered safe even if they are owned by someone other than the current user. By default, Git will refuse to even parse a Git config of a repository owned by someone else, let alone run its hooks, and this config setting allows users to specify exceptions, e.g. for intentionally shared repositories (see the `--shared` option in git-init[1])"
  }, {
    name: "sendemail.forbidSendmailVariables",
    description: 'To avoid common misconfiguration mistakes, git-send-email[1] will abort with a warning if any configuration options for "sendmail" exist. Set this variable to bypass the check'
  }, {
    name: "sendemail.identity",
    description: "A configuration identity. When given, causes values in the 'sendemail.<identity>' subsection to take precedence over values in the 'sendemail' section. The default identity is the value of `sendemail.identity`"
  }, {
    name: "sendemail.signedoffcc",
    description: "Deprecated alias for `sendemail.signedoffbycc`",
    deprecated: !0,
    hidden: !0
  }, {
    name: "sendemail.smtpBatchSize",
    description: "Number of messages to be sent per connection, after that a relogin will happen. If the value is 0 or undefined, send all messages in one connection. See also the `--batch-size` option of git-send-email[1]"
  }, {
    name: "sendemail.smtpEncryption",
    description: "See git-send-email[1] for description. Note that this setting is not subject to the 'identity' mechanism"
  }, {
    name: "sendemail.smtpReloginDelay",
    description: "Seconds wait before reconnecting to smtp server. See also the `--relogin-delay` option of git-send-email[1]"
  }, {
    name: "sendemail.smtpsslcertpath",
    description: "Path to ca-certificates (either a directory or a single file). Set it to an empty string to disable certificate verification"
  }, {
    name: "sendemail.xmailer",
    description: "See git-send-email[1] for description"
  }, {
    name: "sequence.editor",
    description: "Text editor used by `git rebase -i` for editing the rebase instruction file. The value is meant to be interpreted by the shell when it is used. It can be overridden by the `GIT_SEQUENCE_EDITOR` environment variable. When not configured the default commit message editor is used instead"
  }, {
    name: "sendemail.<identity>.forbidSendmailVariables",
    insertValue: "sendemail.{cursor}.forbidSendmailVariables",
    description: 'To avoid common misconfiguration mistakes, git-send-email[1] will abort with a warning if any configuration options for "sendmail" exist. Set this variable to bypass the check'
  }, {
    name: "sendemail.<identity>.signedoffcc",
    insertValue: "sendemail.{cursor}.signedoffcc",
    description: "Deprecated alias for `sendemail.signedoffbycc`",
    deprecated: !0,
    hidden: !0
  }, {
    name: "sendemail.<identity>.smtpBatchSize",
    insertValue: "sendemail.{cursor}.smtpBatchSize",
    description: "Number of messages to be sent per connection, after that a relogin will happen. If the value is 0 or undefined, send all messages in one connection. See also the `--batch-size` option of git-send-email[1]"
  }, {
    name: "sendemail.<identity>.smtpEncryption",
    insertValue: "sendemail.{cursor}.smtpEncryption",
    description: "See git-send-email[1] for description. Note that this setting is not subject to the 'identity' mechanism"
  }, {
    name: "sendemail.<identity>.smtpReloginDelay",
    insertValue: "sendemail.{cursor}.smtpReloginDelay",
    description: "Seconds wait before reconnecting to smtp server. See also the `--relogin-delay` option of git-send-email[1]"
  }, {
    name: "sendemail.<identity>.smtpsslcertpath",
    insertValue: "sendemail.{cursor}.smtpsslcertpath",
    description: "Path to ca-certificates (either a directory or a single file). Set it to an empty string to disable certificate verification"
  }, {
    name: "sendemail.<identity>.xmailer",
    insertValue: "sendemail.{cursor}.xmailer",
    description: "See git-send-email[1] for description"
  }, {
    name: "sequence.<identity>.editor",
    insertValue: "sequence.{cursor}.editor",
    description: "Text editor used by `git rebase -i` for editing the rebase instruction file. The value is meant to be interpreted by the shell when it is used. It can be overridden by the `GIT_SEQUENCE_EDITOR` environment variable. When not configured the default commit message editor is used instead"
  }, {
    name: "showBranch.default",
    description: "The default set of branches for git-show-branch[1]. See git-show-branch[1]"
  }, {
    name: "sparse.expectFilesOutsideOfPatterns",
    description: "Typically with sparse checkouts, files not matching any sparsity patterns are marked with a SKIP_WORKTREE bit in the index and are missing from the working tree. Accordingly, Git will ordinarily check whether files with the SKIP_WORKTREE bit are in fact present in the working tree contrary to expectations. If Git finds any, it marks those paths as present by clearing the relevant SKIP_WORKTREE bits. This option can be used to tell Git that such present-despite-skipped files are expected and to stop checking for them"
  }, {
    name: "splitIndex.maxPercentChange",
    description: "When the split index feature is used, this specifies the percent of entries the split index can contain compared to the total number of entries in both the split index and the shared index before a new shared index is written. The value should be between 0 and 100. If the value is 0 then a new shared index is always written, if it is 100 a new shared index is never written. By default the value is 20, so a new shared index is written if the number of entries in the split index would be greater than 20 percent of the total number of entries. See git-update-index[1]"
  }, {
    name: "splitIndex.sharedIndexExpire",
    description: 'When the split index feature is used, shared index files that were not modified since the time this variable specifies will be removed when a new shared index file is created. The value "now" expires all entries immediately, and "never" suppresses expiration altogether. The default value is "2.weeks.ago". Note that a shared index file is considered modified (for the purpose of expiration) each time a new split-index file is either created based on it or read from it. See git-update-index[1]'
  }, {
    name: "ssh.variant",
    description: "By default, Git determines the command line arguments to use based on the basename of the configured SSH command (configured using the environment variable `GIT_SSH` or `GIT_SSH_COMMAND` or the config setting `core.sshCommand`). If the basename is unrecognized, Git will attempt to detect support of OpenSSH options by first invoking the configured SSH command with the `-G` (print configuration) option and will subsequently use OpenSSH options (if that is successful) or no options besides the host and remote command (if it fails)"
  }, {
    name: "stash.showIncludeUntracked",
    description: "If this is set to true, the `git stash show` command will show the untracked files of a stash entry. Defaults to false. See description of 'show' command in git-stash[1]"
  }, {
    name: "stash.showPatch",
    description: "If this is set to true, the `git stash show` command without an option will show the stash entry in patch form. Defaults to false. See description of 'show' command in git-stash[1]"
  }, {
    name: "stash.showStat",
    description: "If this is set to true, the `git stash show` command without an option will show diffstat of the stash entry. Defaults to true. See description of 'show' command in git-stash[1]"
  }, {
    name: "status.aheadBehind",
    description: "Set to true to enable `--ahead-behind` and false to enable `--no-ahead-behind` by default in git-status[1] for non-porcelain status formats. Defaults to true"
  }, {
    name: "status.branch",
    description: "Set to true to enable --branch by default in git-status[1]. The option --no-branch takes precedence over this variable"
  }, {
    name: "status.displayCommentPrefix",
    description: "If set to true, git-status[1] will insert a comment prefix before each output line (starting with `core.commentChar`, i.e. `#` by default). This was the behavior of git-status[1] in Git 1.8.4 and previous. Defaults to false"
  }, {
    name: "status.relativePaths",
    description: "By default, git-status[1] shows paths relative to the current directory. Setting this variable to `false` shows paths relative to the repository root (this was the default for Git prior to v1.5.4)"
  }, {
    name: "status.renameLimit",
    description: "The number of files to consider when performing rename detection in git-status[1] and git-commit[1]. Defaults to the value of diff.renameLimit"
  }, {
    name: "status.renames",
    description: 'Whether and how Git detects renames in git-status[1] and git-commit[1] . If set to "false", rename detection is disabled. If set to "true", basic rename detection is enabled. If set to "copies" or "copy", Git will detect copies, as well. Defaults to the value of diff.renames'
  }, {
    name: "status.short",
    description: "Set to true to enable --short by default in git-status[1]. The option --no-short takes precedence over this variable"
  }, {
    name: "status.showStash",
    description: "If set to true, git-status[1] will display the number of entries currently stashed away. Defaults to false"
  }, {
    name: "status.showUntrackedFiles",
    description: "By default, git-status[1] and git-commit[1] show files which are not currently tracked by Git. Directories which contain only untracked files, are shown with the directory name only. Showing untracked files means that Git needs to lstat() all the files in the whole repository, which might be slow on some systems. So, this variable controls how the commands displays the untracked files. Possible values are:"
  }, {
    name: "status.submoduleSummary",
    description: "Defaults to false. If this is set to a non zero number or true (identical to -1 or an unlimited number), the submodule summary will be enabled and a summary of commits for modified submodules will be shown (see --summary-limit option of git-submodule[1]). Please note that the summary output command will be suppressed for all submodules when `diff.ignoreSubmodules` is set to 'all' or only for those submodules where `submodule.<name>.ignore=all`. The only exception to that rule is that status and commit will show staged submodule changes. To also view the summary for ignored submodules you can either use the --ignore-submodules=dirty command-line option or the 'git submodule summary' command, which shows a similar output but does not honor these settings"
  }, {
    name: "submodule.<name>.active",
    insertValue: "submodule.{cursor}.active",
    description: "Boolean value indicating if the submodule is of interest to git commands. This config option takes precedence over the submodule.active config option. See gitsubmodules[7] for details"
  }, {
    name: "submodule.<name>.branch",
    insertValue: "submodule.{cursor}.branch",
    description: "The remote branch name for a submodule, used by `git submodule update --remote`. Set this option to override the value found in the `.gitmodules` file. See git-submodule[1] and gitmodules[5] for details"
  }