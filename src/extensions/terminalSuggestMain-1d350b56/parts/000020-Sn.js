Sn = [{
    name: ["-n", "--dry-run"],
    description: "Don\u2019t actually add the file(s), just show if they exist and/or will be ignored"
  }, {
    name: ["-v", "--verbose"],
    description: "Be verbose"
  }, {
    name: ["-f", "--force"],
    description: "Allow adding otherwise ignored files"
  }, {
    name: ["-i", "--interactive"],
    description: "Add modified contents in the working tree interactively to the index. Optional path arguments may be supplied to limit operation to a subset of the working tree. See \u201CInteractive mode\u201D for details"
  }, {
    name: ["-p", "--patch"],
    description: "Interactively choose hunks of patch between the index and the work tree and add them to the index. This gives the user a chance to review the difference before adding modified contents to the index"
  }, {
    name: ["-e", "--edit"],
    description: "Open the diff vs. the index in an editor and let the user edit it. After the editor was closed, adjust the hunk headers and apply the patch to the index"
  }, {
    name: ["-u", "--update"],
    description: "Update the index just where it already has an entry matching <pathspec>. This removes as well as modifies index entries to match the working tree, but adds no new files"
  }, {
    name: ["-A", "--all", "--no-ignore-removal"],
    description: "Update the index not only where the working tree has a file matching <pathspec> but also where the index already has an entry. This adds, modifies, and removes index entries to match the working tree"
  }, {
    name: ["--no-all", "--ignore-removal"],
    description: "Update the index by adding new files that are unknown to the index and files modified in the working tree, but ignore files that have been removed from the working tree. This option is a no-op when no <pathspec> is used"
  }, {
    name: ["-N", "--intent-to-add"],
    description: "Record only the fact that the path will be added later. An entry for the path is placed in the index with no content. This is useful for, among other things, showing the unstaged content of such files with git diff and committing them with git commit -a"
  }, {
    name: "--refresh",
    description: "Don\u2019t add the file(s), but only refresh their stat() information in the index"
  }, {
    name: "--ignore-errors",
    description: "If some files could not be added because of errors indexing them, do not abort the operation, but continue adding the others. The command shall still exit with non-zero status. The configuration variable add.ignoreErrors can be set to true to make this the default behaviour"
  }, {
    name: "--ignore-missing",
    description: "This option can only be used together with --dry-run. By using this option the user can check if any of the given files would be ignored, no matter if they are already present in the work tree or not"
  }, {
    name: "--no-warn-embedded-repo",
    description: "By default, git add will warn when adding an embedded repository to the index without using git submodule add to create an entry in .gitmodules. This option will suppress the warning (e.g., if you are manually performing operations on submodules)"
  }, {
    name: "--renormalize",
    description: "Apply the 'clean' process freshly to all tracked files to forcibly add them again to the index. This is useful after changing core.autocrlf configuration or the text attribute in order to correct files added with wrong CRLF/LF line endings. This option implies -u"
  }, {
    name: "--chmod",
    description: "Override the executable bit of the added files. The executable bit is only changed in the index, the files on disk are left unchanged",
    requiresSeparator: !0,
    args: {
      suggestions: ["+x", "-x"]
    }
  }, {
    name: "--pathspec-from-file",
    description: "Pathspec is passed in <file> instead of commandline args. If <file> is exactly - then standard input is used. Pathspec elements are separated by LF or CR/LF. Pathspec elements can be quoted as explained for the configuration variable core.quotePath (see git-config[1]). See also --pathspec-file-nul and global --literal-pathspecs",
    args: {
      name: "File",
      description: "File with pathspec",
      template: "filepaths"
    }
  }, {
    name: "--pathspec-file-nul",
    description: "Only meaningful with --pathspec-from-file. Pathspec elements are separated with NUL character and all other characters are taken literally (including newlines and quotes)"
  }, {
    name: "--",
    description: "This option can be used to separate command-line options from the list of files"
  }],
  q = [{
    name: "HEAD",
    icon: "\u{1F53B}",
    description: "The most recent commit"
  }, {
    name: "HEAD~<N>",
    description: "A specific number of commits",
    insertValue: "HEAD~"
  }],
  Qo = {
    open: {
      description: "Open in your browser",
      options: [{
        name: ["-c", "--commit"],
        description: "Open current commit"
      }, {
        name: ["-i", "--issue"],
        description: "Open issues page"
      }, {
        name: ["-s", "--suffix"],
        description: "Append this suffix",
        args: {
          name: "string"
        }
      }, {
        name: ["-p", "--print"],
        description: "Just print the URL"
      }]
    },
    recent: {
      description: "Show recent local branches",
      options: [{
        name: "-n",
        description: "Specify a number of branches to show",
        args: {
          name: "int"
        }
      }]
    },
    flow: {
      description: "Extensions to follow Vincent Driessen's branching model",
      loadSpec: "git-flow"
    }
  },
  Fe = [{
    name: "upload-pack",
    description: "This serves git fetch-pack and git ls-remote clients. It is enabled by default, but a repository can disable it by setting daemon.uploadpack configuration item to false"
  }, {
    name: "upload-archive",
    description: "This serves git archive --remote. It is disabled by default, but a repository can enable it by setting daemon.uploadarch configuration item to true"
  }, {
    name: "receive-pack",
    description: "This serves git send-pack clients, allowing anonymous push. It is disabled by default, as there is no authentication in the protocol (in other words, anybody can push anything into the repository, including removal of refs). This is solely meant for a closed LAN setting where everybody is friendly. This service can be enabled by setting daemon.receivepack configuration item to true"
  }]