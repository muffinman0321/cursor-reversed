var re = {
    trigger: (e, t) => e.length === 0 || t.length === 0 && e.length > 0,
    custom: async (e, t) => {
      let n = e[e.length - 1];
      if (n.length === 0) return [];
      let {
        stdout: i
      } = await t({
        command: "apt",
        args: ["list"]
      });
      return i.trim().split(`
`).filter(o => o.startsWith(n)).map(o => o.replace(/\/.*/, "")).map(o => ({
        name: o,
        description: "Package",
        icon: "\u{1F4E6}",
        priority: 50
      }));
    }
  },
  tt = {
    script: ["apt", "list", "--installed"],
    postProcess: function (e) {
      return e.trim().split(`
`).map(t => ({
        name: t.substring(0, t.indexOf("/")),
        description: "Package",
        icon: "\u{1F4E6}"
      }));
    }
  },
  Xo = {
    script: ["apt", "list", "--upgradable"],
    postProcess: function (e) {
      return e.trim().split(`
`).map(t => ({
        name: t.substring(0, t.indexOf("/")),
        description: "Package",
        icon: "\u{1F4E6}"
      }));
    }
  },
  C = [{
    name: "-y",
    description: "Assume yes to all prompts",
    exclusiveOn: ["--assume-no"]
  }, {
    name: "--assume-no",
    description: "Assume no to all prompts",
    exclusiveOn: ["-y"]
  }],
  ee = [{
    name: ["-d", "--download-only"],
    description: "For any operation that would download packages, download them, but do nothing else"
  }, {
    name: "--no-download",
    description: "Do not download packages, attempt to use already downloaded packages"
  }],
  G = [{
    name: ["-s", "--simulate"],
    description: "Simulate running this command and show it's output, without actually changing anything"
  }],
  Ko = {
    name: "apt",
    description: "Package manager for Debian-based Linux distributions",
    subcommands: [{
      name: "update",
      description: "Update the package database",
      options: [...C]
    }, {
      name: "upgrade",
      description: "Install all available upgrades",
      args: {
        name: "package",
        description: "Package(s) to upgrade",
        isVariadic: !0,
        isOptional: !0,
        generators: Xo
      },
      options: [...ee, ...C, ...G]
    }, {
      name: "full-upgrade",
      description: "Install available upgrades, removing currently installed packages if needed to upgrade the system as a whole",
      options: [...ee, ...C, ...G]
    }, {
      name: "install",
      description: "Install package(s)",
      args: {
        name: "package",
        description: "The package you want to install",
        isVariadic: !0,
        generators: [re, K({
          extensions: ["deb"]
        })]
      },
      options: [...ee, ...C, ...G, {
        name: "--reinstall",
        description: "Reinstall the package if it is already installed"
      }, {
        name: ["-f", "--fix-broken"],
        description: "Attempt to fix broken packages"
      }]
    }, {
      name: "reinstall",
      description: "Reinstall package(s)",
      args: {
        name: "package",
        description: "The package you want to reinstall",
        isVariadic: !0,
        generators: tt
      },
      options: [...C, ...G]
    }, {
      name: "remove",
      description: "Remove package(s)",
      args: {
        name: "package",
        description: "The package you want to remove",
        isVariadic: !0,
        generators: tt
      },
      options: [...C, ...G, {
        name: ["-f", "--fix-broken"],
        description: "Attempt to fix broken packages"
      }]
    }, {
      name: "purge",
      description: "Remove package(s) and their configuration files",
      args: {
        name: "package",
        description: "The package you want to purge",
        isVariadic: !0,
        generators: tt
      },
      options: [...C, ...G]
    }, {
      name: ["autoremove", "auto-remove"],
      description: "Remove unused packages",
      options: [...C, ...G]
    }, {
      name: "list",
      description: "List packages",
      options: [{
        name: "--installed",
        description: "List installed packages"
      }, {
        name: "--upgradable",
        description: "List upgradable packages"
      }]
    }, {
      name: "search",
      description: "Search for packages",
      args: {
        name: "query",
        description: "The query to search for"
      },
      options: [...C]
    }, {
      name: "show",
      description: "Show package details",
      args: {
        name: "package",
        description: "The package you want to show",
        generators: re
      }
    }, {
      name: "satisfy",
      description: "Satisfy package dependencies",
      args: {
        name: "package",
        description: "The package you want to satisfy",
        isVariadic: !0,
        generators: re
      },
      options: [...ee, ...C, ...G]
    }, {
      name: "clean",
      description: "Remove downloaded package files",
      options: [...C, ...G]
    }, {
      name: "edit-sources",
      description: "Edit the list of package sources",
      options: [...C]
    }, {
      name: "source",
      description: "Fetch package source files",
      args: {
        name: "package",
        description: "The package you want to get source files for",
        isVariadic: !0,
        generators: re
      },
      options: [...ee, ...C, ...G, {
        name: "--compile",
        description: "Compile the package to a binary using dpkg-buildpackage"
      }, {
        name: "--only-source"
      }, {
        name: "--host-architecture",
        description: "The architecture to build for",
        args: {
          name: "architecture",
          description: "The architecture to build for"
        }
      }]
    }, {
      name: "build-dep",
      description: "Install/remove packages in an attempt to satisfy the build dependencies for a source package",
      args: {
        name: "package",
        description: "The package you want to build dependencies for",
        generators: re
      },
      options: [...ee, ...C, ...G, {
        name: "--host-architecture",
        description: "The architecture to build for",
        args: {
          name: "architecture",
          description: "The architecture to build for"
        }
      }, {
        name: "--only-source"
      }]
    }, {
      name: "download",
      description: "Download package binary into the current directory",
      args: {
        name: "package",
        description: "The package you want to download",
        generators: re
      },
      options: [...ee, ...C]
    }, {
      name: ["autoclean", "auto-clean"],
      description: "Like clean, but only removes package files that can no longer be downloaded",
      options: [...ee, ...C, ...G]
    }, {
      name: "changelog",
      description: "Show the changelog for a package",
      args: {
        name: "package",
        description: "The package you want to show the changelog for",
        generators: re,
        isVariadic: !0
      },
      options: [...ee, ...C]
    }],
    options: [{
      name: ["-h", "--help"],
      description: "Print help message and exit",
      isPersistent: !0,
      priority: 40
    }, {
      name: ["-v", "--version"],
      description: "Print version information and exit",
      isPersistent: !0,
      priority: 40
    }]
  },
  wn = Ko;
var Yo = {
    name: "grep",
    description: "Matches patterns in input text. Supports simple patterns and regular expressions",
    args: [{
      name: "search pattern",
      suggestCurrentToken: !0
    }, {
      name: "file",
      template: "filepaths"
    }],
    options: [{
      name: "--help",
      description: "Print a usage message briefly summarizing these command-line options and the bug-reporting address, then exit"
    }, {
      name: ["-E", "--extended-regexp"],
      description: "Interpret PATTERN as an extended regular expression (-E is specified by POSIX.)"
    }, {
      name: ["-F", "--fixed-string"],
      description: "Interpret PATTERN as a list of fixed strings, separated by newlines, any of which is to be matched. (-F is specified by POSIX.)"
    }, {
      name: ["-G", "--basic-regexp"],
      description: "Interpret PATTERN as a basic regular expression (BRE, see below). This is the default"
    }, {
      name: ["-e", "--regexp"],
      description: "Use PATTERN as the pattern. This can be used to specify multiple search patterns, or to protect a pattern beginning with a hyphen (-). (-e is specified by POSIX.)",
      args: {
        name: "pattern"
      }
    }, {
      name: ["-i", "--ignore-case", "-y"],
      description: "Ignore case distinctions in both the PATTERN and the input files. (-i is specified by POSIX.)"
    }, {
      name: ["-v", "--invert-match"],
      description: "Invert the sense of matching, to select non-matching lines. (-v is specified by POSIX.)"
    }, {
      name: ["-w", "--word-regexp"],
      description: "Select only those lines containing matches that form whole words. The test is that the matching substring must either be at the beginning of the line, or preceded by a non-word constituent character. Similarly, it must be either at the end of the line or followed by a non-word constituent character. Word-constituent characters are letters, digits, and the underscore"
    }, {
      name: ["-x", "--line-regexp"],
      description: "Select only those matches that exactly match the whole line. (-x is specified by POSIX.)"
    }, {
      name: ["-c", "--count"],
      description: "Suppress normal output; instead print a count of matching lines for each input file. With the -v, --invert-match option, count non-matching lines. (-c is specified by POSIX.)"
    }, {
      name: "--color",
      description: "Surround the matched (non-empty) strings, matching lines, context lines, file names, line numbers, byte offsets, and separators (for fields and groups of context lines) with escape sequences to display them in color on the terminal. The colors are defined by the environment variable GREP_COLORS. The deprecated environment variable GREP_COLOR is still supported, but its setting does not have priority",
      args: {
        name: "WHEN",
        default: "auto",
        suggestions: ["never", "always", "auto"]
      }
    }, {
      name: ["-L", "--files-without-match"],
      exclusiveOn: ["-l", "--files-with-matches"],
      description: "Suppress normal output; instead print the name of each input file from which no output would normally have been printed. The scanning will stop on the first match"
    }, {
      name: ["-l", "--files-with-matches"],
      exclusiveOn: ["-L", "--files-without-match"],
      description: "Suppress normal output; instead print the name of each input file from which output would normally have been printed. The scanning will stop on the first match. (-l is specified by POSIX.)"
    }, {
      name: ["-m", "--max-count"],
      description: "Stop reading a file after NUM matching lines. If the input is standard input from a regular file, and NUM matching lines are output, grep ensures that the standard input is positioned to just after the last matching line before exiting, regardless of the presence of trailing context lines. This enables a calling process to resume a search. When grep stops after NUM matching lines, it outputs any trailing context lines. When the -c or --count option is also used, grep does not output a count greater than NUM. When the -v or --invert-match option is also used, grep stops after outputting NUM non-matching lines",
      args: {
        name: "NUM"
      }
    }, {
      name: ["-o", "--only-matching"],
      description: "Print only the matched (non-empty) parts of a matching line, with each such part on a separate output line"
    }, {
      name: ["-q", "--quiet", "--silent"],
      description: "Quiet; do not write anything to standard output. Exit immediately with zero status if any match is found, even if an error was detected. Also see the -s or --no-messages option. (-q is specified by POSIX.)"
    }, {
      name: ["-s", "--no-messages"],
      description: "Suppress error messages about nonexistent or unreadable files. Portability note: unlike GNU grep, 7th Edition Unix grep did not conform to POSIX, because it lacked -q and its -s option behaved like GNU grep's -q option. USG -style grep also lacked -q but its -s option behaved like GNU grep. Portable shell scripts should avoid both -q and -s and should redirect standard and error output to /dev/null instead. (-s is specified by POSIX.)"
    }, {
      name: ["-b", "--byte-offset"],
      description: "Print the 0-based byte offset within the input file before each line of output. If -o (--only-matching) is specified, print the offset of the matching part itself"
    }, {
      name: ["-H", "--with-filename"],
      description: "Print the file name for each match. This is the default when there is more than one file to search"
    }, {
      name: ["-h", "--no-filename"],
      description: "Suppress the prefixing of file names on output. This is the default when there is only one file (or only standard input) to search"
    }, {
      name: "--label",
      description: "Display input actually coming from standard input as input coming from file LABEL. This is especially useful when implementing tools like zgrep, e.g., gzip -cd foo.gz | grep --label=foo -H something",
      args: {
        name: "LABEL"
      }
    }, {
      name: ["-n", "--line-number"],
      description: "Prefix each line of output with the 1-based line number within its input file. (-n is specified by POSIX.)"
    }, {
      name: ["-T", "--initial-tab"],
      description: "Make sure that the first character of actual line content lies on a tab stop, so that the alignment of tabs looks normal. This is useful with options that prefix their output to the actual content: -H,-n, and -b. In order to improve the probability that lines from a single file will all start at the same column, this also causes the line number and byte offset (if present) to be printed in a minimum size field width"
    }, {
      name: ["-u", "--unix-byte-offsets"],
      description: "Report Unix-style byte offsets. This switch causes grep to report byte offsets as if the file were a Unix-style text file, i.e., with CR characters stripped off. This will produce results identical to running grep on a Unix machine. This option has no effect unless -b option is also used; it has no effect on platforms other than MS-DOS and MS -Windows"
    }, {
      name: "--null",
      description: "Output a zero byte (the ASCII NUL character) instead of the character that normally follows a file name. For example, grep -lZ outputs a zero byte after each file name instead of the usual newline. This option makes the output unambiguous, even in the presence of file names containing unusual characters like newlines. This option can be used with commands like find -print0, perl -0, sort -z, and xargs -0 to process arbitrary file names, even those that contain newline characters"
    }, {
      name: ["-A", "--after-context"],
      description: "Print num lines of trailing context after each match",
      args: {
        name: "NUM"
      }
    }, {
      name: ["-B", "--before-context"],
      description: "Print num lines of leading context before each match. See also the -A and -C options",
      args: {
        name: "NUM"
      }
    }, {
      name: ["-C", "--context"],
      description: "Print NUM lines of output context. Places a line containing a group separator (--) between contiguous groups of matches. With the -o or --only-matching option, this has no effect and a warning is given",
      args: {
        name: "NUM"
      }
    }, {
      name: ["-a", "--text"],
      description: "Treat all files as ASCII text. Normally grep will simply print ``Binary file ... matches'' if files contain binary characters. Use of this option forces grep to output lines matching the specified pattern"
    }, {
      name: "--binary-files",
      description: "Controls searching and printing of binary files",
      args: {
        name: "value",
        default: "binary",
        suggestions: [{
          name: "binary",
          description: "Search binary files but do not print them"
        }, {
          name: "without-match",
          description: "Do not search binary files"
        }, {
          name: "text",
          description: "Treat all files as text"
        }]
      }
    }, {
      name: ["-D", "--devices"],
      description: "Specify the demanded action for devices, FIFOs and sockets",
      args: {
        name: "action",
        default: "read",
        suggestions: [{
          name: "read",
          description: "Read as if they were normal files"
        }, {
          name: "skip",
          description: "Devices will be silently skipped"
        }]
      }
    }, {
      name: ["-d", "--directories"],
      description: "Specify the demanded action for directories",
      args: {
        name: "action",
        default: "read",
        suggestions: [{
          name: "read",
          description: "Directories are read in the same manner as normal files"
        }, {
          name: "skip",
          description: "Silently ignore the directories"
        }, {
          name: "recurse",
          description: "Read directories recursively"
        }]
      }
    }, {
      name: "--exclude",
      description: "Note that --exclude patterns take priority over --include patterns, and if no --include pattern is specified, all files are searched that are not excluded. Patterns are matched to the full path specified, not only to the filename component",
      args: {
        name: "GLOB",
        isOptional: !0
      }
    }, {
      name: "--exclude-dir",
      description: "If -R is specified, only directories matching the given filename pattern are searched.  Note that --exclude-dir patterns take priority over --include-dir patterns",
      isRepeatable: !0,
      args: {
        name: "dir",
        template: "folders",
        isOptional: !0
      }
    }, {
      name: "-I",
      description: "Ignore binary files. This option is equivalent to --binary-file=without-match option"
    }, {
      name: "--include",
      description: "If specified, only files matching the given filename pattern are searched. Note that --exclude patterns take priority over --include patterns. Patterns are matched to the full path specified, not only to the filename component",
      args: {
        name: "GLOB",
        isOptional: !0
      }
    }, {
      name: "--include-dir",
      description: "If -R is specified, only directories matching the given filename pattern are searched. Note that --exclude-dir patterns take priority over --include-dir patterns",
      args: {
        name: "dir",
        template: "folders",
        isOptional: !0
      }
    }, {
      name: ["-R", "-r", "--recursive"],
      description: "Recursively search subdirectories listed"
    }, {
      name: "--line-buffered",
      description: "Force output to be line buffered. By default, output is line buffered when standard output is a terminal and block buffered otherwise"
    }, {
      name: ["-U", "--binary"],
      description: "Search binary files, but do not attempt to print them"
    }, {
      name: ["-J", "-bz2decompress"],
      description: "Decompress the bzip2(1) compressed file before looking for the text"
    }, {
      name: ["-V", "--version"],
      description: "Print version number of grep to the standard output stream"
    }, {
      name: ["-P", "--perl-regexp"],
      description: "Interpret pattern as a Perl regular expression"
    }, {
      name: ["-f", "--file"],
      description: "Obtain patterns from FILE, one per line. The empty file contains zero patterns, and therefore matches nothing. (-f is specified by POSIX.)",
      args: {
        name: "FILE",
        template: "filepaths"
      }
    }],
    additionalSuggestions: [{
      name: "-RIn",
      description: "Search for a pattern [R]ecursively in the current directory, showing matching line [n]umbers, [I]gnoring non-text files",
      insertValue: "-RI{cursor}"
    }, {
      name: "-Hn",
      description: "Print file name with the corresponding line number (n) for each match",
      insertValue: "-H{cursor}"
    }]
  },
  vn = Yo;
var Zo = {
    name: "find",
    description: "Walk a file hierarchy",
    args: [{
      name: "path",
      isOptional: !0,
      isVariadic: !0,
      template: ["folders"]
    }, {
      name: "expression",
      description: "Composition of primaries and operands",
      isOptional: !0,
      isVariadic: !0
    }],
    options: [{
      name: "-E",
      description: "Interpret regular expressions followed by -regex and -iregex primaries as extended"
    }, {
      name: "-H",
      description: "Cause the file information and file type returned for each symbolic link specified to be those referenced by the link",
      exclusiveOn: ["-L", "-P"]
    }, {
      name: "-L",
      description: "Cause the file information and file type returned for each symbolic link to be those of the file referenced by the link",
      exclusiveOn: ["-H", "-P"]
    }, {
      name: "-P",
      description: "Cause the file information and file type returned for each symbolic link to be those for the link itself",
      exclusiveOn: ["-H", "-L"]
    }, {
      name: "-X",
      description: "Permit find to be safely used in conjunction with xargs"
    }, {
      name: "-d",
      description: "Cause find to perform a depth-first traversal"
    }, {
      name: "-f",
      description: "Specify a file hierarch for find to traverse",
      args: {
        name: "path"
      }
    }, {
      name: "-s",
      description: "Cause find to traverse the file hierarchies in lexicographical order"
    }, {
      name: "-x",
      description: "Prevent find from descending into directories that have a device number different than that of the file from which the descent began"
    }]
  },
  kn = Zo;
function Jo(...e) {}