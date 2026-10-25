var Po = {
    name: "vim",
    description: "Vi IMproved, a programmer's text editor",
    args: {
      template: "filepaths"
    },
    options: [{
      name: "-v",
      description: "Vi mode (like 'vi')"
    }, {
      name: "-e",
      description: "Ex mode (like 'ex')"
    }, {
      name: "-E",
      description: "Improved Ex mode"
    }, {
      name: "-s",
      description: "Enable silent mode (when in ex mode), or Read Normal mode commands from file",
      args: {
        name: "scriptin",
        template: "filepaths",
        isOptional: !0
      }
    }, {
      name: "-d",
      description: "Diff mode (like 'vimdiff')"
    }, {
      name: "-y",
      description: "Easy mode (like 'evim', modeless)"
    }, {
      name: "-R",
      description: "Readonly mode (like 'view')"
    }, {
      name: "-Z",
      description: "Restricted mode (like 'rvim')"
    }, {
      name: "-m",
      description: "Modifications (writing files) not allowed"
    }, {
      name: "-M",
      description: "Modifications in text not allowed"
    }, {
      name: "-b",
      description: "Binary mode"
    }, {
      name: "-l",
      description: "Lisp mode"
    }, {
      name: "-C",
      description: "Compatible with Vi: 'compatible'"
    }, {
      name: "-N",
      description: "Not fully Vi compatible: 'nocompatible'"
    }, {
      name: "-V",
      description: "Be verbose [level N] [log messages to fname]",
      args: [{
        name: "N"
      }, {
        name: "fname",
        template: "filepaths"
      }]
    }, {
      name: "-D",
      description: "Debugging mode"
    }, {
      name: "-n",
      description: "No swap file, use memory only"
    }, {
      name: "-r",
      description: "Recover crashed session if filename is specified, otherwise list swap files and exit",
      args: {
        name: "filename",
        isOptional: !0,
        template: "filepaths"
      }
    }, {
      name: "-L",
      description: "Same as -r",
      args: {
        name: "filename",
        template: "filepaths"
      }
    }, {
      name: "-T",
      description: "Set terminal type to <terminal>",
      args: {
        name: "terminal"
      }
    }, {
      name: "--not-a-term",
      description: "Skip warning for input/output not being a terminal"
    }, {
      name: "--ttyfail",
      description: "Exit if input or output is not a terminal"
    }, {
      name: "-u",
      description: "Use <vimrc> instead of any .vimrc",
      args: {
        name: "vimrc",
        template: "filepaths"
      }
    }, {
      name: "--noplugin",
      description: "Don't load plugin scripts"
    }, {
      name: "-p",
      description: "Open N tab pages (default: one for each file)",
      args: {
        name: "N",
        isOptional: !0
      }
    }, {
      name: "-o",
      description: "Open N windows (default: one for each file)",
      args: {
        name: "N",
        isOptional: !0
      }
    }, {
      name: "-O",
      description: "Like -o but split vertically",
      args: {
        name: "N",
        isOptional: !0
      }
    }, {
      name: "+",
      description: "Start at end of file, if line number is specified, start at that line",
      args: {
        name: "lnum",
        isOptional: !0
      }
    }, {
      name: "--cmd",
      description: "Execute <command> before loading any vimrc file",
      args: {
        name: "command",
        isCommand: !0
      }
    }, {
      name: "-c",
      description: "Execute <command> after loading the first file",
      args: {
        name: "command"
      }
    }, {
      name: "-S",
      description: "Source file <session> after loading the first file",
      args: {
        name: "session",
        template: "filepaths"
      }
    }, {
      name: "-w",
      description: "Append all typed commands to file <scriptout>",
      args: {
        name: "scriptout",
        template: "filepaths"
      }
    }, {
      name: "-W",
      description: "Write all typed commands to file <scriptout>",
      args: {
        name: "scriptout",
        template: "filepaths"
      }
    }, {
      name: "-x",
      description: "Edit encrypted files"
    }, {
      name: "--startuptime",
      description: "Write startup timing messages to <file>",
      args: {
        name: "file",
        template: "filepaths"
      }
    }, {
      name: "-i",
      description: "Use <viminfo> instead of .viminfo",
      args: {
        name: "viminfo",
        template: "filepaths"
      }
    }, {
      name: "--clean",
      description: "'nocompatible', Vim defaults, no plugins, no viminfo"
    }, {
      name: ["-h", "--help"],
      description: "Print Help message and exit"
    }, {
      name: "--version",
      description: "Print version information and exit"
    }]
  },
  on = Po;
var Do = {
    name: "chmod",
    description: "Change file modes or Access Control Lists",
    args: [{
      name: "mode",
      suggestions: [{
        name: "u+x",
        type: "arg",
        description: "Give execute permission for the user",
        icon: "\u{1F510}"
      }, {
        name: "a+rx",
        type: "arg",
        description: "Adds read and execute permissions for all classes",
        icon: "\u{1F510}"
      }, {
        name: "744",
        type: "arg",
        description: "Sets read, write, and execute permissions for user, and sets read permission for Group and Others",
        icon: "\u{1F510}"
      }, {
        name: "664",
        type: "arg",
        description: "Sets read and write permissions for user and Group, and provides read to Others",
        icon: "\u{1F510}"
      }, {
        name: "777",
        type: "arg",
        description: "\u26A0\uFE0F allows all actions for all users",
        icon: "\u{1F510}"
      }]
    }, {
      template: "filepaths"
    }],
    options: [{
      name: "-f",
      description: "Do not display a diagnostic message if chmod could not modify the mode for file, nor modify the exit status to reflect such failures"
    }, {
      name: "-H",
      description: "If the -R option is specified, symbolic links on the command line are followed and hence unaffected by the command.  (Symbolic links encountered during tree traversal are not followed.)"
    }, {
      name: "-h",
      description: "If the file is a symbolic link, change the mode of the link itself rather than the file that the link points to"
    }, {
      name: "-L",
      description: "If the -R option is specified, all symbolic links are followed"
    }, {
      name: "-P",
      description: "If the -R option is specified, no symbolic links are followed. This is the default"
    }, {
      name: "-R",
      description: "Change the modes of the file hierarchies rooted in the files, instead of just the files themselves. Beware of unintentionally matching the ``..'' hard link to the parent directory when using wildcards like ``.*''"
    }, {
      name: "-v",
      description: "Cause chmod to be verbose, showing filenames as the mode is modified. If the -v flag is specified more than once, the old and new modes of the file will also be printed, in both octal and symbolic notation"
    }]
  },
  an = Do;
var Co = {
    custom: async function (e, t) {
      let n = e.find(a => a.includes(":")),
        i = e.find(a => /^-.*n.*/.test(a)),
        o;
      if (n) {
        let {
          stdout: a
        } = await t({
          command: "bash",
          args: ["-c", "dscl . -list /Groups PrimaryGroupID | tr -s ' '| sort -r"]
        });
        o = a;
      } else {
        let {
          stdout: a
        } = await t({
          command: "bash",
          args: ["-c", "dscl . -list /Users UniqueID | tr -s ' '| sort -r"]
        });
        o = a;
      }
      return o.split(`
`).map(a => a.split(" ")).map(a => ({
        name: i ? a[1] : a[0],
        description: n ? `Group - ${i ? a[0] : `gid: ${a[1]}`}` : `User - ${i ? a[0] : `uid: ${a[1]}`}`,
        icon: n ? "\u{1F465}" : "\u{1F464}",
        priority: 90
      }));
    },
    trigger: ":",
    getQueryTerm: ":"
  },
  Ro = {
    name: "chown",
    description: "Change the user and/or group ownership of a given file, directory, or symbolic link",
    args: [{
      name: "owner[:group] or :group",
      generators: Co
    }, {
      name: "file/directory",
      isVariadic: !0,
      template: ["filepaths", "folders"]
    }],
    options: [{
      name: "-f",
      description: "Don't report any failure to change file owner or group, nor modify the exit status to reflect such failures"
    }, {
      name: "-h",
      description: "If the file is a symbolic link, change the user ID and/or the group ID of the link itself"
    }, {
      name: "-n",
      description: "Interpret user ID and group ID as numeric, avoiding name lookups"
    }, {
      name: "-v",
      description: "Cause chown to be verbose, showing files as the owner is modified"
    }, {
      name: "-R",
      description: "Change the user ID and/or the group ID for the file hierarchies rooted in the files instead of just the files themselves"
    }, {
      name: "-H",
      description: "If the -R option is specified, symbolic links on the command line are followed",
      exclusiveOn: ["-L", "-P"],
      dependsOn: ["-R"]
    }, {
      name: "-L",
      description: "If the -R option is specified, all symbolic links are followed",
      exclusiveOn: ["-H", "-P"],
      dependsOn: ["-R"]
    }, {
      name: "-P",
      description: "If the -R option is specified, no symbolic links are followed",
      exclusiveOn: ["-H", "-L"],
      dependsOn: ["-R"]
    }]
  },
  sn = Ro;
var No = {
    name: "uname",
    description: "Print operating system name",
    options: [{
      name: "-a",
      description: "Print all available system information"
    }, {
      name: "-m",
      description: "Print the machine hardware name"
    }, {
      name: "-n",
      description: "Print the system hostname"
    }, {
      name: "-p",
      description: "Print the machine processor architecture name"
    }, {
      name: "-r",
      description: "Print the operating system release"
    }, {
      name: "-s",
      description: "Print the operating system name"
    }, {
      name: "-v",
      description: "Print the operating system version"
    }]
  },
  rn = No;
var Lo = {
    name: "top",
    description: "Display Linux tasks",
    options: [{
      name: ["-h", "-v"],
      description: "Show library version and usage prompt"
    }, {
      name: "-b",
      description: "Starts top in Batch mode",
      args: {
        name: "operation"
      }
    }, {
      name: "-c",
      description: "Starts top with last remembered c state reversed",
      args: {
        name: "toggle"
      }
    }, {
      name: "-i",
      description: "Starts top with the last remembered 'i' state reversed. When this toggle is Off, tasks that are idled or zombied will not be displayed",
      args: {
        name: "toggle"
      }
    }, {
      name: "-s",
      description: "Starts top with secure mode forced",
      args: {
        name: "delay"
      }
    }, {
      name: "-pid",
      description: "Monitor pids",
      args: {
        name: "process ids",
        isVariadic: !0
      }
    }]
  },
  ln = Lo;
var _o = {
    name: "df",
    description: "Display free disk space",
    args: {
      name: "file or filesystem"
    },
    options: [{
      name: "-a",
      description: "Show all mount points"
    }, {
      name: ["-b", "-P"],
      description: "Use 512-byte blocks (default)",
      exclusiveOn: ["-g", "-k", "-m"]
    }, {
      name: "-g",
      description: "Use 1073741824-byte (1-Gbyte) blocks",
      exclusiveOn: ["-b", "-P", "-m", "-k"]
    }, {
      name: "-m",
      description: "Use 1048576-byte (1-Mbyte) blocks",
      exclusiveOn: ["-b", "-P", "-g", "-k"]
    }, {
      name: "-k",
      description: "Use 1024-byte (1-Kbyte) blocks",
      exclusiveOn: ["-b", "-P", "-g", "-m"]
    }, {
      name: "-H",
      description: '"Human-readable" output, uses base 10 unit suffixes',
      exclusiveOn: ["-h"]
    }, {
      name: "-h",
      description: '"Human-readable" output, uses base 2 unit suffixes',
      exclusiveOn: ["-H"]
    }, {
      name: "-i",
      description: "Include the number of free inodes"
    }, {
      name: "-l",
      description: "Only display information about locally-mounted filesystems"
    }, {
      name: "-n",
      description: "Print out the previously obtained statistics"
    }, {
      name: "-T",
      description: "Only print out statistics for filesystems of the specified types (comma separated)",
      args: {
        name: "filesystem"
      }
    }]
  },
  cn = _o;
var Mo = {
    name: "du",
    description: "Display disk usage statistics",
    options: [{
      name: "-a",
      description: "Display an entry for each file in a file hierarchy",
      exclusiveOn: ["-s", "-d"]
    }, {
      name: "-c",
      description: "Display a grand total"
    }, {
      name: "-H",
      description: "Symbolic links on the command line are followed, symbolic links in file hierarchies are not followed",
      exclusiveOn: ["-L", "-P"]
    }, {
      name: "-h",
      description: '"Human-readable" output.  Use unit suffixes: Byte, Kilobyte, Megabyte, Gigabyte, Terabyte and Petabyte',
      exclusiveOn: ["-k", "-m", "-g"]
    }, {
      name: "-g",
      description: "Display block counts in 1073741824-byte (1-Gbyte) blocks",
      exclusiveOn: ["-k", "-m", "-h"]
    }, {
      name: "-k",
      description: "Display block counts in 1024-byte (1-Kbyte) blocks",
      exclusiveOn: ["-g", "-m", "-h"]
    }, {
      name: "-m",
      description: "Display block counts in 1048576-byte (1-Mbyte) blocks",
      exclusiveOn: ["-g", "-k", "-h"]
    }, {
      name: "-I",
      description: "Ignore files and directories matching the specified mask",
      args: {
        name: "mask"
      }
    }, {
      name: "-L",
      description: "Symbolic links on the command line and in file hierarchies are followed",
      exclusiveOn: ["-H", "-P"]
    }, {
      name: "-r",
      description: "Generate messages about directories that cannot be read, files that cannot be opened, and so on.  This is the default case.  This option exists solely for conformance with X/Open Portability Guide Issue 4 (``XPG4'')"
    }, {
      name: "-P",
      description: "No symbolic links are followed.  This is the default",
      exclusiveOn: ["-H", "-L"]
    }, {
      name: "-d",
      description: "Display an entry for all files and directories depth directories deep",
      exclusiveOn: ["-a", "-s"],
      args: {
        name: "depth",
        suggestions: ["0", "1", "2"]
      }
    }, {
      name: "-s",
      description: "Display an entry for each specified file.  (Equivalent to -d 0)",
      exclusiveOn: ["-a", "-d"]
    }, {
      name: "-x",
      description: "Display an entry for each specified file.  (Equivalent to -d 0)"
    }],
    args: {
      isOptional: !0,
      name: "files",
      isVariadic: !0,
      template: ["filepaths", "folders"]
    }
  },
  dn = Mo;
var Fo = {
    name: "ps",
    description: "Report a snapshot of the current processes",
    options: [{
      name: ["-A", "-e"],
      description: "Select all processes"
    }, {
      name: "-a",
      description: "Select all processes except both session leaders",
      args: {
        name: "getsid"
      }
    }, {
      name: "-d",
      description: "Select all processes except session leaders"
    }, {
      name: "--deselect",
      description: "Select all processes except those that fulfill the specified conditions"
    }, {
      name: "-N",
      description: "Select all processes except those that fulfill the specified conditions (negates the selection)"
    }, {
      name: "--pid",
      description: "Select by process ID",
      args: {
        name: "pidlist"
      }
    }, {
      name: "--ppid",
      description: "Select by parent process ID. This selects the processes with a parent process ID in pidlist",
      args: {
        name: "pidlist"
      }
    }, {
      name: "--sid",
      description: "Select by session ID",
      args: {
        name: "sesslist"
      }
    }, {
      name: "--tty",
      description: "Select by terminal",
      args: {
        name: "ttylist"
      }
    }, {
      name: "U",
      description: "Select by effective user ID (EUID) or name",
      args: {
        name: "userlist"
      }
    }, {
      name: "-U",
      description: "Select by real user ID (RUID) or name",
      args: {
        name: "userlist"
      }
    }, {
      name: "-u",
      description: "Select by effective user ID (EUID) or name",
      args: {
        name: "userlist"
      }
    }, {
      name: "--User",
      description: "Select by real user ID (RUID) or name",
      args: {
        name: "userlist"
      }
    }, {
      name: "--user",
      description: "Select by effective user ID (EUID) or name",
      args: {
        name: "userlist"
      }
    }, {
      name: "-c",
      description: "Show different scheduler information for the -l option"
    }, {
      name: "--context",
      description: "Display security context format (for SE Linux)"
    }, {
      name: "-f",
      description: "Do full-format listing"
    }, {
      name: "-F",
      description: "Extra full format"
    }, {
      name: ["--format", "-o", "o"],
      description: "",
      args: {
        name: "format"
      },
      isRepeatable: !0
    }, {
      name: ["-M", "Z"],
      description: "(for SE Linux)"
    }, {
      name: ["-y", "-l"],
      description: ""
    }, {
      name: "--cols",
      description: "Set screen width",
      args: {
        name: "n"
      }
    }, {
      name: "--columns",
      description: "Set screen width",
      args: {
        name: "n"
      }
    }, {
      name: "--cumulative",
      description: "Include some dead child process data (as a sum with the parent)"
    }, {
      name: "--forest",
      description: "ASCII art process tree"
    }, {
      name: "-H",
      description: "Show process hierarchy (forest)"
    }, {
      name: "--headers",
      description: "Repeat header lines, one per page of output"
    }, {
      name: "-n",
      description: "Set namelist file",
      args: {
        name: "namelist"
      }
    }, {
      name: "--lines",
      description: "Set screen height",
      args: {
        name: "n"
      }
    }, {
      name: ["--no-headers", "--no-heading"],
      description: "Print no header line at all"
    }, {
      name: "--rows",
      description: "Set screen height",
      args: {
        name: "n"
      }
    }, {
      name: "--sort",
      description: "Specify sorting order",
      args: {
        name: "spec"
      }
    }, {
      name: "--width",
      description: "Set screen width",
      args: {
        name: "n"
      }
    }, {
      name: "-L",
      description: "Show threads, possibly with LWP and NLWP columns"
    }, {
      name: "-T",
      description: "Show threads, possibly with SPID column"
    }, {
      name: "--help",
      description: "Print a help message"
    }, {
      name: "--info",
      description: "Print debugging info"
    }, {
      name: "--version",
      description: "Print the procps version"
    }]
  },
  hn = Fo;
function qo(e) {
  let t = e.indexOf(".app/");
  return t === -1 ? "fig://icon?type=gear" : "fig://" + e.slice(0, t + 4);
}
var zo = {
    name: "kill",
    description: "Terminate or signal a process",
    args: {
      name: "pid",
      isVariadic: !0,
      generators: {
        script: ["bash", "-c", "ps axo pid,comm | sed 1d"],
        postProcess: e => e.split(`
`).map(t => {
          let [n, i] = t.trim().split(/\s+/),
            o = i.slice(i.lastIndexOf("/") + 1);
          return {
            name: n,
            description: i,
            displayName: `${n} (${o})`,
            icon: qo(i)
          };
        })
      }
    },
    options: [{
      name: "-s",
      description: "A symbolic signal name specifying the signal to be sent",
      args: {
        name: "signal_name",
        generators: {
          script: ["env", "kill", "-l"],
          postProcess: e => e.match(/\w+/g)?.map(t => ({
            name: t,
            description: `Send ${t} instead of TERM`,
            icon: "fig://icon?type=string"
          }))
        }
      }
    }, {
      name: "-l",
      description: "If no operand is given, list the signal names; otherwise, write the signal name corresponding to exit_status",
      args: {
        name: "exit_status",
        isOptional: !0
      }
    }]
  },
  mn = zo;
var Uo = ["hup", "int", "quit", "ill", "trap", "abrt", "emt", "fpe", "kill", "bus", "segv", "sys", "pipe", "alrm", "urg", "stop", "tstp", "cont", "chld", "ttin", "ttou", "io", "xcpu", "xfsz", "vtalrm", "prof", "winch", "info", "usr1", "usr2"],
  Go = {
    name: "killall",
    description: "Kill processes by name",
    args: {
      name: "process_name",
      isVariadic: !0,
      generators: {
        script: ["bash", "-c", "ps -A -o comm | sort -u"],
        postProcess: e => e.trim().split(`
`).map(t => {
          let n = t.indexOf(".app/"),
            i = n !== -1,
            o = t.slice(t.lastIndexOf("/") + 1),
            a = new Set(o);
          return {
            name: o,
            description: t,
            priority: !["(", "_", "."].some(r => a.has(r)) && i ? 51 : 40,
            icon: i ? "fig://" + t.slice(0, n + 4) : "fig://icon?type=gear"
          };
        })
      }
    },
    options: [{
      name: "-d",
      description: "Be verbose (dry run) and display number of user processes"
    }, {
      name: "-e",
      description: "Use the effective user ID instead of the real user ID for matching processes with -u"
    }, {
      name: "-help",
      description: "Display help and exit"
    }, {
      name: "-I",
      description: "Request confirmation before killing each process"
    }, {
      name: "-l",
      description: "List the names of the available signals and exit"
    }, {
      name: "-m",
      description: "Match the process name as a regular expression"
    }, {
      name: "-v",
      description: "Be verbose"
    }, {
      name: "-s",
      description: "Be verbose (dry run)"
    }, ...Uo.map(e => ({
      name: "-SIG" + e.toUpperCase(),
      description: `Send ${e.toUpperCase()} instead of TERM`
    })), {
      name: "-u",
      description: "Limit potentially matching processes to those belonging to the user",
      args: {
        name: "user",
        generators: {
          script: ["bash", "-c", "dscl . -list /Users | grep -v '^_'"],
          postProcess: e => e.trim().split(`
`).map(t => ({
            name: t,
            icon: "fig://template?badge=\u{1F464}"
          }))
        }
      }
    }, {
      name: "-t",
      description: "Limit matching processes to those running on the specified TTY",
      args: {
        name: "tty"
      }
    }, {
      name: "-c",
      description: "Limit matching processes to those matching the given name",
      args: {
        name: "name"
      }
    }, {
      name: "-q",
      description: "Suppress error message if no processes are matched"
    }, {
      name: "-z",
      description: "Do not skip zombies"
    }]
  },
  pn = Go;