{
      name: "archive",
      description: "Create an archive of files from a named tree",
      args: [{
        name: "tree-ish",
        generators: h.treeish
      }, {
        name: "path",
        template: "filepaths",
        isVariadic: !0,
        isOptional: !0
      }],
      options: [{
        name: "--format",
        description: "Archive format",
        args: {
          name: "fmt",
          suggestions: ["tar", "zip"]
        }
      }, {
        name: "--prefix",
        description: "Prepend prefix to each pathname in the archive",
        args: {
          name: "prefix"
        }
      }, {
        name: "--add-file",
        description: "Add untracked file to archive",
        args: {
          name: "file",
          template: "filepaths"
        }
      }, {
        name: ["-o", "--output"],
        description: "Write the archive to this file",
        args: {
          name: "file",
          template: "filepaths"
        }
      }, {
        name: "--worktree-attributes",
        description: "Read .gitattributes in working directory"
      }, {
        name: ["-v", "--verbose"],
        description: "Report archived files on stderr"
      }, {
        name: "-NUM",
        insertValue: "-",
        description: "Set compression level"
      }, {
        name: ["-l", "--list"],
        description: "List supported archive formats"
      }, {
        name: "--remote",
        description: "Retrieve the archive from remote repository <repo>",
        args: {
          name: "repo"
        }
      }, {
        name: "--exec",
        description: "Path to the remote git-upload-archive command",
        args: {
          name: "command"
        }
      }]
    }, {
      name: "blame",
      args: {
        name: "file",
        template: "filepaths"
      },
      options: [{
        name: "--incremental",
        description: "Show blame entries as we find them, incrementally"
      }, {
        name: "-b",
        description: "Do not show object names of boundary commits (Default: off)"
      }, {
        name: "--root",
        description: "Do not treat root commits as boundaries (Default: off)"
      }, {
        name: "--show-stats",
        description: "Show work cost statistics"
      }, {
        name: "--progress",
        description: "Force progress reporting"
      }, {
        name: "--score-debug",
        description: "Show output score for blame entries"
      }, {
        name: ["-f", "--show-name"],
        description: "Show original filename (Default: auto)"
      }, {
        name: ["-n", "--show-number"],
        description: "Show original linenumber (Default: off)"
      }, {
        name: ["-p", "--porcelain"],
        description: "Show in a format designed for machine consumption"
      }, {
        name: "--line-porcelain",
        description: "Show porcelain format with per-line commit information"
      }, {
        name: "-c",
        description: "Use the same output mode as git-annotate (Default: off)"
      }, {
        name: "-t",
        description: "Show raw timestamp (Default: off)"
      }, {
        name: "-l",
        description: "Show long commit SHA1 (Default: off)"
      }, {
        name: "-s",
        description: "Suppress author name and timestamp (Default: off)"
      }, {
        name: ["-e", "--show-email"],
        description: "Show author email instead of name (Default: off)"
      }, {
        name: "-w",
        description: "Ignore whitespace differences"
      }, {
        name: "--ignore-rev",
        description: "Ignore <rev> when blaming",
        args: {
          name: "rev",
          generators: h.revs
        }
      }, {
        name: "--ignore-revs-file",
        description: "Ignore revisions from <file>",
        args: {
          name: "file",
          template: "filepaths"
        }
      }, {
        name: "--color-lines",
        description: "Color redundant metadata from previous line differently"
      }, {
        name: "--color-by-age",
        description: "Color lines by age"
      }, {
        name: "--minimal",
        description: "Spend extra cycles to find better match"
      }, {
        name: "-S",
        description: "Use revisions from <file> instead of calling git-rev-list",
        args: {
          name: "file",
          template: "filepaths"
        }
      }, {
        name: "--contents",
        description: "Use <file>'s contents as the final image",
        args: {
          name: "file",
          template: "filepaths"
        }
      }, {
        name: "-C",
        insertValue: "-C{cursor}",
        description: "Find line copies within and across files"
      }, {
        name: "-M",
        insertValue: "-M{cursor}",
        description: "Find line movements within and across files"
      }, {
        name: "-L",
        description: "Process only line range <start>,<end> or function :<funcname>",
        args: {
          name: "start,end"
        }
      }, {
        name: "--abbrev",
        requiresSeparator: !0,
        description: "Use <n> digits to display object names",
        args: {
          name: "n",
          isOptional: !0
        }
      }]
    }, {
      name: "commit",
      description: "Record changes to the repository",
      args: {
        name: "pathspec",
        isOptional: !0,
        isVariadic: !0,
        template: "filepaths"
      },
      options: [{
        name: ["-m", "--message"],
        description: "Use the given message as the commit message",
        args: {
          name: "message",
          generators: Jo({
            name: "git commit -m",
            prompt: async ({
              executeCommand: e
            }) => {
              let {
                stdout: t
              } = await e({
                command: "git",
                args: ["log", "--pretty=format:%s", "--abbrev-commit", "--max-count=20"]
              });
              return `Generate a git commit message summary based on this git diff, the "summary" must be no more than 70-75 characters, and it must describe both what the patch changes, as well as why the patch might be necessary.

Here are some examples from the repo:
${t}`;
            },
            message: async ({
              executeCommand: e
            }) => (await e({
              command: "git",
              args: ["diff", "--staged"]
            })).stdout,
            splitOn: `
`
          })
        }
      }, {
        name: ["-a", "--all"],
        description: "Stage all modified and deleted paths"
      }, {
        name: "-am",
        insertValue: "-am '{cursor}'",
        description: "Stage all and use given text as commit message",
        args: {
          name: "message"
        }
      }, {
        name: ["-v", "--verbose"],
        description: "Show unified diff of all file changes"
      }, {
        name: ["-p", "--patch"],
        description: "Use the interactive patch selection interface to chose which changes to commi"
      }, {
        name: ["-C", "--reuse-message"],
        description: "Take an existing commit object, and reuse the log message and the authorship",
        args: {
          name: "commit",
          generators: h.commits
        }
      }, {
        name: ["-c", "--reedit-message"],
        description: "Like -C, but with -c the editor is invoked, so that the user can further edit",
        args: {
          name: "commit",
          generators: h.commits
        }
      }, {
        name: "--fixup",
        description: "Construct a commit message for use with rebase --autosquash. The commit messa",
        args: {
          name: "commit",
          generators: h.commits
        }
      }, {
        name: "--squash",
        description: "Construct a commit message for use with rebase --autosquash. The commit messa",
        args: {
          name: "commit",
          generators: h.commits
        }
      }, {
        name: "--reset-author",
        description: "When used with -C/-c/--amend options, or when committing after a conflicting"
      }, {
        name: "--short",
        description: "When doing a dry-run, give the output in the short-format. See git-status[1]"
      }, {
        name: "--branch",
        description: "Show the branch and tracking info even in short-format"
      }, {
        name: "--porcelain",
        description: "When doing a dry-run, give the output in a porcelain-ready format. See git-st"
      }, {
        name: "--long",
        description: "When doing a dry-run, give the output in the long-format. Implies --dry-run"
      }, {
        name: ["-z", "--null"],
        description: "When showing short or porcelain status output, print the filename verbatim an"
      }, {
        name: ["-F", "--file"],
        description: "Take the commit message from the given file. Use - to read the message from t",
        args: {
          name: "file",
          template: "filepaths"
        }
      }, {
        name: "--author",
        description: "Override the commit author. Specify an explicit author using the standard A U",
        args: {
          name: "author"
        }
      }, {
        name: "--date",
        description: "Override the author date used in the commit",
        args: {
          name: "date"
        }
      }, {
        name: ["-t", "--template"],
        description: "When editing the commit message, start the editor with the contents in the gi",
        args: {
          name: "file",
          template: "filepaths"
        }
      }, {
        name: ["-s", "--signoff"],
        description: "Add a Signed-off-by trailer by the committer at the end of the commit log mes"
      }, {
        name: "--no-signoff",
        description: "Don't add a Signed-off-by trailer by the committer at the end of the commit l"
      }, {
        name: ["-n", "--no-verify"],
        description: "This option bypasses the pre-commit and commit-msg hooks. See also githooks[5]"
      }, {
        name: "--allow-empty",
        description: "Usually recording a commit that has the exact same tree as its sole parent co"
      }, {
        name: "--allow-empty-message",
        description: "Like --allow-empty this command is primarily for use by foreign SCM interface"
      }, {
        name: "--cleanup",
        description: "This option determines how the supplied commit message should be cleaned up b",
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
        name: ["-e", "--edit"],
        description: "The message taken from file with -F, command line with -m, and from commit ob"
      }, {
        name: "--no-edit",
        description: "Use the selected commit message without launching an editor. For example, git"
      }, {
        name: "--amend",
        description: "Replace the tip of the current branch by creating a new commit. The recorded"
      }, {
        name: "--no-post-rewrite",
        description: "Bypass the post-rewrite hook"
      }, {
        name: ["-i", "--include"],
        description: "Before making a commit out of staged contents so far, stage the contents of p"
      }, {
        name: ["-o", "--only"],
        description: "Make a commit by taking the updated working tree contents of the paths specif"
      }, {
        name: "--pathspec-from-file",
        description: "Pathspec is passed in instead of commandline args. If is exactly - then stand",
        args: {
          name: "file",
          template: "filepaths"
        }
      }, {
        name: "--pathspec-file-nul",
        description: "Only meaningful with --pathspec-from-file. Pathspec elements are separated wi"
      }, {
        name: ["-u", "--untracked-files"],
        description: "Show untracked files. The mode parameter is optional (defaults to all), and i",
        args: {
          name: "mode",
          suggestions: ["no", "normal", "all"],
          isOptional: !0
        }
      }, {
        name: ["-q", "--quiet"],
        description: "Suppress commit summary message"
      }, {
        name: "--dry-run",
        description: "Do not create a commit, but show a list of paths that are to be committed, pa"
      }, {
        name: "--status",
        description: "Include the output of git-status[1] in the commit message template when using"
      }, {
        name: "--no-status",
        description: "Do not include the output of git-status[1] in the commit message template whe"
      }, {
        name: ["-S", "--gpg-sign"],
        description: "GPG-sign commits. The keyid argument is optional and defaults to the committe",
        args: {
          name: "keyid",
          isOptional: !0
        }
      }, {
        name: "--no-gpg-sign",
        description: "Dont GPG-sign commits"
      }, {
        name: "--",
        description: "Do not interpret any more arguments as options"
      }]
    }, {
      name: "config",
      description: "Change Git configuration",
      options: [{
        name: "--local",
        description: "Default: write to the repository .git/config file",
        args: {
          isVariadic: !0,
          suggestions: [{
            name: "user.name",
            description: "Set config for username",
            insertValue: "user.name '{cursor}'"
          }, {
            name: "user.email",
            description: "Set config for email",
            insertValue: "user.email '{cursor}'"
          }]
        }
      }, {
        name: "--global",
        description: "For writing options: write to global ~/.gitconfig file rather than the repository .git/config"
      }, {
        name: "--replace-all",
        description: "Default behavior is to replace at most one line. This replaces all lines matc"
      }, {
        name: "--add",
        description: "Adds a new line to the option without altering any existing values. This is t"
      }, {
        name: "--get",
        description: "Get the value for a given key (optionally filtered by a regex matching the va"
      }, {
        name: "--get-all",
        description: "Like get, but returns all values for a multi-valued key"
      }, {
        name: "--get-regexp",
        description: "Like --get-all, but interprets the name as a regular expression and writes ou",
        args: {
          name: "regexp"
        }
      }, {
        name: "--get-urlmatch",
        description: "When given a two-part name section.key, the value for section..key whose part",
        args: [{
          name: "name"
        }, {
          name: "url"
        }]
      }, {
        name: "--system",
        description: "For writing options: write to system-wide $(prefix)/etc/gitconfig rather than"
      }, {
        name: "--worktree",
        description: "Similar to --local except that.git/config.worktree is read from or written to"
      }, {
        name: ["-f", "--file"],
        description: "Use the given config file instead of the one specified by GIT_CONFIG",
        args: {
          name: "config-file",
          template: "filepaths"
        }
      }, {
        name: "--blob",
        description: "Similar to --file but use the given blob instead of a file. E.g. you can use",
        args: {
          name: "blob"
        }
      }, {
        name: "--remove-section",
        description: "Remove the given section from the configuration file"
      }, {
        name: "--rename-section",
        description: "Rename the given section to a new name"
      }, {
        name: "--unset",
        description: "Remove the line matching the key from config file"
      }, {
        name: "--unset-all",
        description: "Remove all lines matching the key from config file"
      }, {
        name: ["-l", "--list"],
        description: "List all variables set in config file, along with their values"
      }, {
        name: "--fixed-value",
        description: "When used with the value-pattern argument, treat value-pattern as an exact st"
      }, {
        name: "--type",
        description: "Git config will ensure that any input or output is valid under the given type",
        args: {
          name: "type",
          suggestions: ["bool", "int", "bool-or-int", "path", "expiry-date", "color"]
        }
      }, {
        name: "--no-type",
        description: "Un-sets the previously set type specifier (if one was previously set). This o"
      }, {
        name: ["-z", "--null"],
        description: "For all options that output values and/or keys, always end values with the nu"
      }, {
        name: "--name-only",
        description: "Output only the names of config variables for --list or --get-regexp"
      }, {
        name: "--show-origin",
        description: "Augment the output of all queried config options with the origin type (file"
      }, {
        name: "--show-scope",
        description: "Similar to --show-origin in that it augments the output of all queried config"
      }, {
        name: "--get-colorbool",
        description: 'Find the color setting for name (e.g. color.diff) and output "true" or "false',
        args: {
          name: "name"
        }
      }, {
        name: "--get-color",
        description: "Find the color configured for name (e.g. color.diff.new) and output it as the",
        args: [{
          name: "name"
        }, {
          name: "default",
          isOptional: !0
        }]
      }, {
        name: ["-e", "--edit"],
        description: "Opens an editor to modify the specified config file; either --system, --globa"
      }, {
        name: "--includes",
        description: "Respect include.* directives in config files when looking up values. Defaults"
      }, {
        name: "--no-includes",
        description: "Respect include.* directives in config files when looking up values. Defaults"
      }, {
        name: "--default",
        description: "When using --get, and the requested variable is not found, behave as if were",
        args: {
          name: "value",
          isOptional: !0
        }
      }],
      args: [{
        name: "setting",
        suggestCurrentToken: !0,
        suggestions: Tn.map(e => ({
          ...e,
          icon: "\u2699\uFE0F"
        })),
        generators: {
          script: ["git", "config", "--get-regexp", ".*"],
          postProcess: e => e.trim().split(`
`).map(t => t.slice(0, t.indexOf(" "))).filter(t => t.startsWith("alias.") || t.startsWith("branch.") || t.startsWith("remote.") || !Tn.find(({
            name: n
          }) => t === n)).map(t => ({
            name: t,
            icon: "\u2699\uFE0F"
          }))
        }
      }, {
        name: "value"
      }]
    }