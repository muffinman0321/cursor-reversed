{
    name: "http.<url>.proxySSLCertPasswordProtected",
    insertValue: "http.{cursor}.proxySSLCertPasswordProtected",
    description: "Enable Git's password prompt for the proxy SSL certificate. Otherwise OpenSSL will prompt the user, possibly many times, if the certificate or private key is encrypted. Can be overridden by the `GIT_PROXY_SSL_CERT_PASSWORD_PROTECTED` environment variable"
  }, {
    name: "http.<url>.proxySSLKey",
    insertValue: "http.{cursor}.proxySSLKey",
    description: "The pathname of a file that stores a private key to use to authenticate with an HTTPS proxy. Can be overridden by the `GIT_PROXY_SSL_KEY` environment variable"
  }, {
    name: "http.<url>.saveCookies",
    insertValue: "http.{cursor}.saveCookies",
    description: "If set, store cookies received during requests to the file specified by http.cookieFile. Has no effect if http.cookieFile is unset"
  }, {
    name: "http.<url>.schannelCheckRevoke",
    insertValue: "http.{cursor}.schannelCheckRevoke",
    description: 'Used to enforce or disable certificate revocation checks in cURL when http.sslBackend is set to "schannel". Defaults to `true` if unset. Only necessary to disable this if Git consistently errors and the message is about checking the revocation status of a certificate. This option is ignored if cURL lacks support for setting the relevant SSL option at runtime'
  }, {
    name: "http.<url>.schannelUseSSLCAInfo",
    insertValue: "http.{cursor}.schannelUseSSLCAInfo",
    description: "As of cURL v7.60.0, the Secure Channel backend can use the certificate bundle provided via `http.sslCAInfo`, but that would override the Windows Certificate Store. Since this is not desirable by default, Git will tell cURL not to use that bundle by default when the `schannel` backend was configured via `http.sslBackend`, unless `http.schannelUseSSLCAInfo` overrides this behavior"
  }, {
    name: "http.<url>.sslBackend",
    insertValue: "http.{cursor}.sslBackend",
    description: 'Name of the SSL backend to use (e.g. "openssl" or "schannel"). This option is ignored if cURL lacks support for choosing the SSL backend at runtime'
  }, {
    name: "http.<url>.sslCAInfo",
    insertValue: "http.{cursor}.sslCAInfo",
    description: "File containing the certificates to verify the peer with when fetching or pushing over HTTPS. Can be overridden by the `GIT_SSL_CAINFO` environment variable"
  }, {
    name: "http.<url>.sslCAPath",
    insertValue: "http.{cursor}.sslCAPath",
    description: "Path containing files with the CA certificates to verify the peer with when fetching or pushing over HTTPS. Can be overridden by the `GIT_SSL_CAPATH` environment variable"
  }, {
    name: "http.<url>.sslCert",
    insertValue: "http.{cursor}.sslCert",
    description: "File containing the SSL certificate when fetching or pushing over HTTPS. Can be overridden by the `GIT_SSL_CERT` environment variable"
  }, {
    name: "http.<url>.sslCertPasswordProtected",
    insertValue: "http.{cursor}.sslCertPasswordProtected",
    description: "Enable Git's password prompt for the SSL certificate. Otherwise OpenSSL will prompt the user, possibly many times, if the certificate or private key is encrypted. Can be overridden by the `GIT_SSL_CERT_PASSWORD_PROTECTED` environment variable"
  }, {
    name: "http.<url>.sslKey",
    insertValue: "http.{cursor}.sslKey",
    description: "File containing the SSL private key when fetching or pushing over HTTPS. Can be overridden by the `GIT_SSL_KEY` environment variable"
  }, {
    name: "http.<url>.sslTry",
    insertValue: "http.{cursor}.sslTry",
    description: "Attempt to use AUTH SSL/TLS and encrypted data transfers when connecting via regular FTP protocol. This might be needed if the FTP server requires it for security reasons or you wish to connect securely whenever remote FTP server supports it. Default is false since it might trigger certificate verification errors on misconfigured servers"
  }, {
    name: "http.<url>.sslVerify",
    insertValue: "http.{cursor}.sslVerify",
    description: "Whether to verify the SSL certificate when fetching or pushing over HTTPS. Defaults to true. Can be overridden by the `GIT_SSL_NO_VERIFY` environment variable"
  }, {
    name: "http.<url>.sslVersion",
    insertValue: "http.{cursor}.sslVersion",
    description: "The SSL version to use when negotiating an SSL connection, if you want to force the default. The available and default version depend on whether libcurl was built against NSS or OpenSSL and the particular configuration of the crypto library in use. Internally this sets the 'CURLOPT_SSL_VERSION' option; see the libcurl documentation for more details on the format of this option and for the ssl version supported. Currently the possible values of this option are:"
  }, {
    name: "http.<url>.userAgent",
    insertValue: "http.{cursor}.userAgent",
    description: "The HTTP USER_AGENT string presented to an HTTP server. The default value represents the version of the client Git such as git/1.7.1. This option allows you to override this value to a more common value such as Mozilla/4.0. This may be necessary, for instance, if connecting through a firewall that restricts HTTP connections to a set of common USER_AGENT strings (but not including those like git/1.7.1). Can be overridden by the `GIT_HTTP_USER_AGENT` environment variable"
  }, {
    name: "http.<url>.version",
    insertValue: "http.{cursor}.version",
    description: "Use the specified HTTP protocol version when communicating with a server. If you want to force the default. The available and default version depend on libcurl. Currently the possible values of this option are:"
  }, {
    name: "i18n.commitEncoding",
    description: "Character encoding the commit messages are stored in; Git itself does not care per se, but this information is necessary e.g. when importing commits from emails or in the gitk graphical history browser (and possibly at other places in the future or in other porcelains). See e.g. git-mailinfo[1]. Defaults to 'utf-8'"
  }, {
    name: "i18n.logOutputEncoding",
    description: "Character encoding the commit messages are converted to when running 'git log' and friends"
  }, {
    name: "imap.authMethod",
    description: "Specify authenticate method for authentication with IMAP server. If Git was built with the NO_CURL option, or if your curl version is older than 7.34.0, or if you're running git-imap-send with the `--no-curl` option, the only supported method is 'CRAM-MD5'. If this is not set then 'git imap-send' uses the basic IMAP plaintext LOGIN command"
  }, {
    name: "imap.folder",
    description: 'The folder to drop the mails into, which is typically the Drafts folder. For example: "INBOX.Drafts", "INBOX/Drafts" or "[Gmail]/Drafts". Required'
  }, {
    name: "imap.host",
    description: "A URL identifying the server. Use an `imap://` prefix for non-secure connections and an `imaps://` prefix for secure connections. Ignored when imap.tunnel is set, but required otherwise"
  }, {
    name: "imap.pass",
    description: "The password to use when logging in to the server"
  }, {
    name: "imap.port",
    description: "An integer port number to connect to on the server. Defaults to 143 for imap:// hosts and 993 for imaps:// hosts. Ignored when imap.tunnel is set"
  }, {
    name: "imap.preformattedHTML",
    description: "A boolean to enable/disable the use of html encoding when sending a patch. An html encoded patch will be bracketed with <pre> and have a content type of text/html. Ironically, enabling this option causes Thunderbird to send the patch as a plain/text, format=fixed email. Default is `false`"
  }, {
    name: "imap.sslverify",
    description: "A boolean to enable/disable verification of the server certificate used by the SSL/TLS connection. Default is `true`. Ignored when imap.tunnel is set"
  }, {
    name: "imap.tunnel",
    description: "Command used to setup a tunnel to the IMAP server through which commands will be piped instead of using a direct network connection to the server. Required when imap.host is not set"
  }, {
    name: "imap.user",
    description: "The username to use when logging in to the server"
  }, {
    name: "includeIf.<condition>.path",
    insertValue: "includeIf.{cursor}.path",
    description: 'Special variables to include other configuration files. See the "CONFIGURATION FILE" section in the main git-config[1] documentation, specifically the "Includes" and "Conditional Includes" subsections'
  }, {
    name: "index.recordEndOfIndexEntries",
    description: `Specifies whether the index file should include an "End Of Index Entry" section. This reduces index load time on multiprocessor machines but produces a message "ignoring EOIE extension" when reading the index using Git versions before 2.20. Defaults to 'true' if index.threads has been explicitly enabled, 'false' otherwise`
  }, {
    name: "index.recordOffsetTable",
    description: `Specifies whether the index file should include an "Index Entry Offset Table" section. This reduces index load time on multiprocessor machines but produces a message "ignoring IEOT extension" when reading the index using Git versions before 2.20. Defaults to 'true' if index.threads has been explicitly enabled, 'false' otherwise`
  }, {
    name: "index.sparse",
    description: "When enabled, write the index using sparse-directory entries. This has no effect unless `core.sparseCheckout` and `core.sparseCheckoutCone` are both enabled. Defaults to 'false'"
  }, {
    name: "index.threads",
    description: "Specifies the number of threads to spawn when loading the index. This is meant to reduce index load time on multiprocessor machines. Specifying 0 or 'true' will cause Git to auto-detect the number of CPU's and set the number of threads accordingly. Specifying 1 or 'false' will disable multithreading. Defaults to 'true'"
  }, {
    name: "index.version",
    description: "Specify the version with which new index files should be initialized. This does not affect existing repositories. If `feature.manyFiles` is enabled, then the default is 4"
  }, {
    name: "init.defaultBranch",
    description: "Allows overriding the default branch name e.g. when initializing a new repository"
  }, {
    name: "init.templateDir",
    description: 'Specify the directory from which templates will be copied. (See the "TEMPLATE DIRECTORY" section of git-init[1].)'
  }, {
    name: "instaweb.browser",
    description: "Specify the program that will be used to browse your working repository in gitweb. See git-instaweb[1]"
  }, {
    name: "instaweb.httpd",
    description: "The HTTP daemon command-line to start gitweb on your working repository. See git-instaweb[1]"
  }, {
    name: "instaweb.local",
    description: "If true the web server started by git-instaweb[1] will be bound to the local IP (127.0.0.1)"
  }, {
    name: "instaweb.modulePath",
    description: "The default module path for git-instaweb[1] to use instead of /usr/lib/apache2/modules. Only used if httpd is Apache"
  }, {
    name: "instaweb.port",
    description: "The port number to bind the gitweb httpd to. See git-instaweb[1]"
  }, {
    name: "interactive.diffFilter",
    description: "When an interactive command (such as `git add --patch`) shows a colorized diff, git will pipe the diff through the shell command defined by this configuration variable. The command may mark up the diff further for human consumption, provided that it retains a one-to-one correspondence with the lines in the original diff. Defaults to disabled (no filtering)"
  }, {
    name: "interactive.singleKey",
    description: "In interactive commands, allow the user to provide one-letter input with a single key (i.e., without hitting enter). Currently this is used by the `--patch` mode of git-add[1], git-checkout[1], git-restore[1], git-commit[1], git-reset[1], and git-stash[1]. Note that this setting is silently ignored if portable keystroke input is not available; requires the Perl module Term::ReadKey"
  }, {
    name: "log.abbrevCommit",
    description: "If true, makes git-log[1], git-show[1], and git-whatchanged[1] assume `--abbrev-commit`. You may override this option with `--no-abbrev-commit`"
  }, {
    name: "log.date",
    description: "Set the default date-time mode for the 'log' command. Setting a value for log.date is similar to using 'git log''s `--date` option. See git-log[1] for details"
  }, {
    name: "log.decorate",
    description: "Print out the ref names of any commits that are shown by the log command. If 'short' is specified, the ref name prefixes 'refs/heads/', 'refs/tags/' and 'refs/remotes/' will not be printed. If 'full' is specified, the full ref name (including prefix) will be printed. If 'auto' is specified, then if the output is going to a terminal, the ref names are shown as if 'short' were given, otherwise no ref names are shown. This is the same as the `--decorate` option of the `git log`"
  }, {
    name: "log.diffMerges",
    description: "Set default diff format to be used for merge commits. See `--diff-merges` in git-log[1] for details. Defaults to `separate`"
  }, {
    name: "log.excludeDecoration",
    description: "Exclude the specified patterns from the log decorations. This is similar to the `--decorate-refs-exclude` command-line option, but the config option can be overridden by the `--decorate-refs` option"
  }, {
    name: "log.follow",
    description: "If `true`, `git log` will act as if the `--follow` option was used when a single <path> is given. This has the same limitations as `--follow`, i.e. it cannot be used to follow multiple files and does not work well on non-linear history"
  }, {
    name: "log.graphColors",
    description: "A list of colors, separated by commas, that can be used to draw history lines in `git log --graph`"
  }, {
    name: "log.initialDecorationSet",
    description: "By default, `git log` only shows decorations for certain known ref namespaces. If 'all' is specified, then show all refs as decorations"
  }, {
    name: "log.mailmap",
    description: "If true, makes git-log[1], git-show[1], and git-whatchanged[1] assume `--use-mailmap`, otherwise assume `--no-use-mailmap`. True by default"
  }, {
    name: "log.showRoot",
    description: "If true, the initial commit will be shown as a big creation event. This is equivalent to a diff against an empty tree. Tools like git-log[1] or git-whatchanged[1], which normally hide the root commit will now show it. True by default"
  }, {
    name: "log.showSignature",
    description: "If true, makes git-log[1], git-show[1], and git-whatchanged[1] assume `--show-signature`"
  }, {
    name: "lsrefs.unborn",
    description: 'May be "advertise" (the default), "allow", or "ignore". If "advertise", the server will respond to the client sending "unborn" (as described in gitprotocol-v2[5]) and will advertise support for this feature during the protocol v2 capability advertisement. "allow" is the same as "advertise" except that the server will not advertise support for this feature; this is useful for load-balanced servers that cannot be updated atomically (for example), since the administrator could configure "allow", then after a delay, configure "advertise"'
  }, {
    name: "mailinfo.scissors",
    description: 'If true, makes git-mailinfo[1] (and therefore git-am[1]) act by default as if the --scissors option was provided on the command-line. When active, this features removes everything from the message body before a scissors line (i.e. consisting mainly of ">8", "8<" and "-")'
  }, {
    name: "mailmap.blob",
    description: "Like `mailmap.file`, but consider the value as a reference to a blob in the repository. If both `mailmap.file` and `mailmap.blob` are given, both are parsed, with entries from `mailmap.file` taking precedence. In a bare repository, this defaults to `HEAD:.mailmap`. In a non-bare repository, it defaults to empty"
  }, {
    name: "mailmap.file",
    description: "The location of an augmenting mailmap file. The default mailmap, located in the root of the repository, is loaded first, then the mailmap file pointed to by this variable. The location of the mailmap file may be in a repository subdirectory, or somewhere outside of the repository itself. See git-shortlog[1] and git-blame[1]"
  }, {
    name: "maintenance.<task>.enabled",
    insertValue: "maintenance.{cursor}.enabled",
    description: "This boolean config option controls whether the maintenance task with name `<task>` is run when no `--task` option is specified to `git maintenance run`. These config values are ignored if a `--task` option exists. By default, only `maintenance.gc.enabled` is true"
  }, {
    name: "maintenance.<task>.schedule",
    insertValue: "maintenance.{cursor}.schedule",
    description: 'This config option controls whether or not the given `<task>` runs during a `git maintenance run --schedule=<frequency>` command. The value must be one of "hourly", "daily", or "weekly"'
  }, {
    name: "maintenance.auto",
    description: "This boolean config option controls whether some commands run `git maintenance run --auto` after doing their normal work. Defaults to true"
  }, {
    name: "maintenance.commit-graph.auto",
    description: "This integer config option controls how often the `commit-graph` task should be run as part of `git maintenance run --auto`. If zero, then the `commit-graph` task will not run with the `--auto` option. A negative value will force the task to run every time. Otherwise, a positive value implies the command should run when the number of reachable commits that are not in the commit-graph file is at least the value of `maintenance.commit-graph.auto`. The default value is 100"
  }, {
    name: "maintenance.incremental-repack.auto",
    description: "This integer config option controls how often the `incremental-repack` task should be run as part of `git maintenance run --auto`. If zero, then the `incremental-repack` task will not run with the `--auto` option. A negative value will force the task to run every time. Otherwise, a positive value implies the command should run when the number of pack-files not in the multi-pack-index is at least the value of `maintenance.incremental-repack.auto`. The default value is 10"
  }, {
    name: "maintenance.loose-objects.auto",
    description: "This integer config option controls how often the `loose-objects` task should be run as part of `git maintenance run --auto`. If zero, then the `loose-objects` task will not run with the `--auto` option. A negative value will force the task to run every time. Otherwise, a positive value implies the command should run when the number of loose objects is at least the value of `maintenance.loose-objects.auto`. The default value is 100"
  }, {
    name: "maintenance.strategy",
    description: "This string config option provides a way to specify one of a few recommended schedules for background maintenance. This only affects which tasks are run during `git maintenance run --schedule=X` commands, provided no `--task=<task>` arguments are provided. Further, if a `maintenance.<task>.schedule` config value is set, then that value is used instead of the one provided by `maintenance.strategy`. The possible strategy strings are:"
  }, {
    name: "man.<tool>.cmd",
    insertValue: "man.{cursor}.cmd",
    description: "Specify the command to invoke the specified man viewer. The specified command is evaluated in shell with the man page passed as argument. (See git-help[1].)"
  }, {
    name: "man.<tool>.path",
    insertValue: "man.{cursor}.path",
    description: "Override the path for the given tool that may be used to display help in the 'man' format. See git-help[1]"
  }, {
    name: "man.viewer",
    description: "Specify the programs that may be used to display help in the 'man' format. See git-help[1]"
  }, {
    name: "merge.<driver>.driver",
    insertValue: "merge.{cursor}.driver",
    description: "Defines the command that implements a custom low-level merge driver. See gitattributes[5] for details"
  }, {
    name: "merge.<driver>.name",
    insertValue: "merge.{cursor}.name",
    description: "Defines a human-readable name for a custom low-level merge driver. See gitattributes[5] for details"
  }, {
    name: "merge.<driver>.recursive",
    insertValue: "merge.{cursor}.recursive",
    description: "Names a low-level merge driver to be used when performing an internal merge between common ancestors. See gitattributes[5] for details"
  }, {
    name: "merge.autoStash",
    description: "When set to true, automatically create a temporary stash entry before the operation begins, and apply it after the operation ends. This means that you can run merge on a dirty worktree. However, use with care: the final stash application after a successful merge might result in non-trivial conflicts. This option can be overridden by the `--no-autostash` and `--autostash` options of git-merge[1]. Defaults to false"
  }, {
    name: "merge.branchdesc",
    description: "In addition to branch names, populate the log message with the branch description text associated with them. Defaults to false"
  }, {
    name: "merge.conflictStyle",
    description: 'Specify the style in which conflicted hunks are written out to working tree files upon merge. The default is "merge", which shows a `<<<<<<<` conflict marker, changes made by one side, a `=======` marker, changes made by the other side, and then a `>>>>>>>` marker. An alternate style, "diff3", adds a `|||||||` marker and the original text before the `=======` marker. The "merge" style tends to produce smaller conflict regions than diff3, both because of the exclusion of the original text, and because when a subset of lines match on the two sides they are just pulled out of the conflict region. Another alternate style, "zdiff3", is similar to diff3 but removes matching lines on the two sides from the conflict region when those matching lines appear near either the beginning or end of a conflict region'
  }, {
    name: "merge.defaultToUpstream",
    description: "If merge is called without any commit argument, merge the upstream branches configured for the current branch by using their last observed values stored in their remote-tracking branches. The values of the `branch.<current branch>.merge` that name the branches at the remote named by `branch.<current branch>.remote` are consulted, and then they are mapped via `remote.<remote>.fetch` to their corresponding remote-tracking branches, and the tips of these tracking branches are merged. Defaults to true"
  }, {
    name: "merge.directoryRenames",
    description: 'Whether Git detects directory renames, affecting what happens at merge time to new files added to a directory on one side of history when that directory was renamed on the other side of history. If merge.directoryRenames is set to "false", directory rename detection is disabled, meaning that such new files will be left behind in the old directory. If set to "true", directory rename detection is enabled, meaning that such new files will be moved into the new directory. If set to "conflict", a conflict will be reported for such paths. If merge.renames is false, merge.directoryRenames is ignored and treated as false. Defaults to "conflict"'
  }, {
    name: "merge.ff",
    description: "By default, Git does not create an extra merge commit when merging a commit that is a descendant of the current commit. Instead, the tip of the current branch is fast-forwarded. When set to `false`, this variable tells Git to create an extra merge commit in such a case (equivalent to giving the `--no-ff` option from the command line). When set to `only`, only such fast-forward merges are allowed (equivalent to giving the `--ff-only` option from the command line)"
  }, {
    name: "merge.guitool",
    description: "Controls which merge tool is used by git-mergetool[1] when the -g/--gui flag is specified. The list below shows the valid built-in values. Any other value is treated as a custom merge tool and requires that a corresponding mergetool.<guitool>.cmd variable is defined"
  }, {
    name: "merge.log",
    description: "In addition to branch names, populate the log message with at most the specified number of one-line descriptions from the actual commits that are being merged. Defaults to false, and true is a synonym for 20"
  }, {
    name: "merge.renameLimit",
    description: "The number of files to consider in the exhaustive portion of rename detection during a merge. If not specified, defaults to the value of diff.renameLimit. If neither merge.renameLimit nor diff.renameLimit are specified, currently defaults to 7000. This setting has no effect if rename detection is turned off"
  }, {
    name: "merge.renames",
    description: 'Whether Git detects renames. If set to "false", rename detection is disabled. If set to "true", basic rename detection is enabled. Defaults to the value of diff.renames'
  }, {
    name: "merge.renormalize",
    description: 'Tell Git that canonical representation of files in the repository has changed over time (e.g. earlier commits record text files with CRLF line endings, but recent ones use LF line endings). In such a repository, Git can convert the data recorded in commits to a canonical form before performing a merge to reduce unnecessary conflicts. For more information, see section "Merging branches with differing checkin/checkout attributes" in gitattributes[5]'
  }, {
    name: "merge.stat",
    description: "Whether to print the diffstat between ORIG_HEAD and the merge result at the end of the merge. True by default"
  }, {
    name: "merge.suppressDest",
    description: 'By adding a glob that matches the names of integration branches to this multi-valued configuration variable, the default merge message computed for merges into these integration branches will omit "into <branch name>" from its title'
  }, {
    name: "merge.tool",
    description: "Controls which merge tool is used by git-mergetool[1]. The list below shows the valid built-in values. Any other value is treated as a custom merge tool and requires that a corresponding mergetool.<tool>.cmd variable is defined"
  }, {
    name: "merge.verbosity",
    description: "Controls the amount of output shown by the recursive merge strategy. Level 0 outputs nothing except a final error message if conflicts were detected. Level 1 outputs only conflicts, 2 outputs conflicts and file changes. Level 5 and above outputs debugging information. The default is level 2. Can be overridden by the `GIT_MERGE_VERBOSITY` environment variable"
  }, {
    name: "merge.verifySignatures",
    description: "If true, this is equivalent to the --verify-signatures command line option. See git-merge[1] for details"
  }, {
    name: "mergetool.<tool>.cmd",
    insertValue: "mergetool.{cursor}.cmd",
    description: "Specify the command to invoke the specified merge tool. The specified command is evaluated in shell with the following variables available: 'BASE' is the name of a temporary file containing the common base of the files to be merged, if available; 'LOCAL' is the name of a temporary file containing the contents of the file on the current branch; 'REMOTE' is the name of a temporary file containing the contents of the file from the branch being merged; 'MERGED' contains the name of the file to which the merge tool should write the results of a successful merge"
  }, {
    name: "mergetool.<tool>.hideResolved",
    insertValue: "mergetool.{cursor}.hideResolved",
    description: "Allows the user to override the global `mergetool.hideResolved` value for a specific tool. See `mergetool.hideResolved` for the full description"
  }, {
    name: "mergetool.<tool>.path",
    insertValue: "mergetool.{cursor}.path",
    description: "Override the path for the given tool. This is useful in case your tool is not in the PATH"
  }, {
    name: "mergetool.<tool>.trustExitCode",
    insertValue: "mergetool.{cursor}.trustExitCode",
    description: "For a custom merge command, specify whether the exit code of the merge command can be used to determine whether the merge was successful. If this is not set to true then the merge target file timestamp is checked and the merge assumed to have been successful if the file has been updated, otherwise the user is prompted to indicate the success of the merge"
  }, {
    name: "mergetool.hideResolved",
    description: "During a merge Git will automatically resolve as many conflicts as possible and write the 'MERGED' file containing conflict markers around any conflicts that it cannot resolve; 'LOCAL' and 'REMOTE' normally represent the versions of the file from before Git's conflict resolution. This flag causes 'LOCAL' and 'REMOTE' to be overwriten so that only the unresolved conflicts are presented to the merge tool. Can be configured per-tool via the `mergetool.<tool>.hideResolved` configuration variable. Defaults to `false`"
  }, {
    name: "mergetool.keepBackup",
    description: "After performing a merge, the original file with conflict markers can be saved as a file with a `.orig` extension. If this variable is set to `false` then this file is not preserved. Defaults to `true` (i.e. keep the backup files)"
  }, {
    name: "mergetool.keepTemporaries",
    description: "When invoking a custom merge tool, Git uses a set of temporary files to pass to the tool. If the tool returns an error and this variable is set to `true`, then these temporary files will be preserved, otherwise they will be removed after the tool has exited. Defaults to `false`"
  }, {
    name: "mergetool.meld.hasOutput",
    description: "Older versions of `meld` do not support the `--output` option. Git will attempt to detect whether `meld` supports `--output` by inspecting the output of `meld --help`. Configuring `mergetool.meld.hasOutput` will make Git skip these checks and use the configured value instead. Setting `mergetool.meld.hasOutput` to `true` tells Git to unconditionally use the `--output` option, and `false` avoids using `--output`"
  }, {
    name: "mergetool.meld.useAutoMerge",
    description: "When the `--auto-merge` is given, meld will merge all non-conflicting parts automatically, highlight the conflicting parts and wait for user decision. Setting `mergetool.meld.useAutoMerge` to `true` tells Git to unconditionally use the `--auto-merge` option with `meld`. Setting this value to `auto` makes git detect whether `--auto-merge` is supported and will only use `--auto-merge` when available. A value of `false` avoids using `--auto-merge` altogether, and is the default value"
  }, {
    name: "mergetool.prompt",
    description: "Prompt before each invocation of the merge resolution program"
  }, {
    name: "mergetool.vimdiff.layout",
    description: "The vimdiff backend uses this variable to control how its split windows look like. Applies even if you are using Neovim (`nvim`) or gVim (`gvim`) as the merge tool. See BACKEND SPECIFIC HINTS section"
  }, {
    name: "mergetool.writeToTemp",
    description: "Git writes temporary 'BASE', 'LOCAL', and 'REMOTE' versions of conflicting files in the worktree by default. Git will attempt to use a temporary directory for these files when set `true`. Defaults to `false`"
  }, {
    name: "notes.<name>.mergeStrategy",
    insertValue: "notes.{cursor}.mergeStrategy",
    description: 'Which merge strategy to choose when doing a notes merge into refs/notes/<name>. This overrides the more general "notes.mergeStrategy". See the "NOTES MERGE STRATEGIES" section in git-notes[1] for more information on the available strategies'
  }, {
    name: "notes.displayRef",
    description: "The (fully qualified) refname from which to show notes when showing commit messages. The value of this variable can be set to a glob, in which case notes from all matching refs will be shown. You may also specify this configuration variable several times. A warning will be issued for refs that do not exist, but a glob that does not match any refs is silently ignored"
  }, {
    name: "notes.mergeStrategy",
    description: 'Which merge strategy to choose by default when resolving notes conflicts. Must be one of `manual`, `ours`, `theirs`, `union`, or `cat_sort_uniq`. Defaults to `manual`. See "NOTES MERGE STRATEGIES" section of git-notes[1] for more information on each strategy'
  }, {
    name: "notes.rewrite.<command>",
    insertValue: "notes.rewrite.{cursor}",
    description: 'When rewriting commits with <command> (currently `amend` or `rebase`) and this variable is set to `true`, Git automatically copies your notes from the original to the rewritten commit. Defaults to `true`, but see "notes.rewriteRef" below'
  }, {
    name: "notes.rewriteMode",
    description: 'When copying notes during a rewrite (see the "notes.rewrite.<command>" option), determines what to do if the target commit already has a note. Must be one of `overwrite`, `concatenate`, `cat_sort_uniq`, or `ignore`. Defaults to `concatenate`'
  }, {
    name: "notes.rewriteRef",
    description: "When copying notes during a rewrite, specifies the (fully qualified) ref whose notes should be copied. The ref may be a glob, in which case notes in all matching refs will be copied. You may also specify this configuration several times"
  }, {
    name: "pack.allowPackReuse",
    description: "When true, and when reachability bitmaps are enabled, pack-objects will try to send parts of the bitmapped packfile verbatim. This can reduce memory and CPU usage to serve fetches, but might result in sending a slightly larger pack. Defaults to true"
  }, {
    name: "pack.compression",
    description: 'An integer -1..9, indicating the compression level for objects in a pack file. -1 is the zlib default. 0 means no compression, and 1..9 are various speed/size tradeoffs, 9 being slowest. If not set, defaults to core.compression. If that is not set, defaults to -1, the zlib default, which is "a default compromise between speed and compression (currently equivalent to level 6)"'
  }, {
    name: "pack.deltaCacheLimit",
    description: "The maximum size of a delta, that is cached in git-pack-objects[1]. This cache is used to speed up the writing object phase by not having to recompute the final delta result once the best match for all objects is found. Defaults to 1000. Maximum value is 65535"
  }, {
    name: "pack.deltaCacheSize",
    description: "The maximum memory in bytes used for caching deltas in git-pack-objects[1] before writing them out to a pack. This cache is used to speed up the writing object phase by not having to recompute the final delta result once the best match for all objects is found. Repacking large repositories on machines which are tight with memory might be badly impacted by this though, especially if this cache pushes the system into swapping. A value of 0 means no limit. The smallest size of 1 byte may be used to virtually disable this cache. Defaults to 256 MiB"
  }, {
    name: "pack.depth",
    description: "The maximum delta depth used by git-pack-objects[1] when no maximum depth is given on the command line. Defaults to 50. Maximum value is 4095"
  }, {
    name: "pack.indexVersion",
    description: "Specify the default pack index version. Valid values are 1 for legacy pack index used by Git versions prior to 1.5.2, and 2 for the new pack index with capabilities for packs larger than 4 GB as well as proper protection against the repacking of corrupted packs. Version 2 is the default. Note that version 2 is enforced and this config option ignored whenever the corresponding pack is larger than 2 GB"
  }, {
    name: "pack.island",
    description: 'An extended regular expression configuring a set of delta islands. See "DELTA ISLANDS" in git-pack-objects[1] for details'
  }, {
    name: "pack.islandCore",
    description: 'Specify an island name which gets to have its objects be packed first. This creates a kind of pseudo-pack at the front of one pack, so that the objects from the specified island are hopefully faster to copy into any pack that should be served to a user requesting these objects. In practice this means that the island specified should likely correspond to what is the most commonly cloned in the repo. See also "DELTA ISLANDS" in git-pack-objects[1]'
  }, {
    name: "pack.packSizeLimit",
    description: "The maximum size of a pack. This setting only affects packing to a file when repacking, i.e. the git:// protocol is unaffected. It can be overridden by the `--max-pack-size` option of git-repack[1]. Reaching this limit results in the creation of multiple packfiles"
  }