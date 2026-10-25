var po = {
    name: "mkdir",
    description: "Make directories",
    args: {
      name: "directory name",
      template: "folders",
      suggestCurrentToken: !0
    },
    options: [{
      name: ["-m", "--mode"],
      description: "Set file mode (as in chmod), not a=rwx - umask",
      args: {
        name: "MODE"
      }
    }, {
      name: ["-p", "--parents"],
      description: "No error if existing, make parent directories as needed"
    }, {
      name: ["-v", "--verbose"],
      description: "Print a message for each created directory"
    }, {
      name: ["-Z", "--context"],
      description: "Set the SELinux security context of each created directory to CTX",
      args: {
        name: "CTX"
      }
    }, {
      name: "--help",
      description: "Display this help and exit"
    }, {
      name: "--version",
      description: "Output version information and exit"
    }]
  },
  jt = po;
var uo = {
    name: "rm",
    description: "Remove directory entries",
    args: {
      isVariadic: !0,
      template: ["folders", "filepaths"]
    },
    options: [{
      name: ["-r", "-R"],
      description: "Recursive. Attempt to remove the file hierarchy rooted in each file argument",
      isDangerous: !0
    }, {
      name: "-P",
      description: "Overwrite regular files before deleting them",
      isDangerous: !0
    }, {
      name: "-d",
      description: "Attempt to remove directories as well as other types of files"
    }, {
      name: "-f",
      description: "\u26A0\uFE0F Attempt to remove the files without prompting for confirmation",
      isDangerous: !0
    }, {
      name: "-i",
      description: "Request confirmation before attempting to remove each file"
    }, {
      name: "-v",
      description: "Be verbose when deleting files"
    }]
  },
  Ht = uo;
var fo = {
    name: "rmdir",
    description: "Remove directories",
    args: {
      isVariadic: !0,
      template: "folders"
    },
    options: [{
      name: "-p",
      description: "Remove each directory of path",
      isDangerous: !0
    }]
  },
  Wt = fo;
var go = {
    name: "touch",
    description: "Change file access and modification times",
    args: {
      name: "file",
      isVariadic: !0,
      template: "folders",
      suggestCurrentToken: !0
    },
    options: [{
      name: "-A",
      description: "Adjust the access and modification time stamps for the file by the specified value",
      args: {
        name: "time",
        description: "[-][[hh]mm]SS"
      }
    }, {
      name: "-a",
      description: "Change the access time of the file"
    }, {
      name: "-c",
      description: "Do not create the file if it does not exist"
    }, {
      name: "-f",
      description: "Attempt to force the update, even if the file permissions do not currently permit it"
    }, {
      name: "-h",
      description: "If the file is a symbolic link, change the times of the link itself rather than the file that the link points to"
    }, {
      name: "-m",
      description: "Change the modification time of the file"
    }, {
      name: "-r",
      description: "Use the access and modifications times from the specified file instead of the current time of day",
      args: {
        name: "file"
      }
    }, {
      name: "-t",
      description: "Change the access and modification times to the specified time instead of the current time of day",
      args: {
        name: "timestamp",
        description: "[[CC]YY]MMDDhhmm[.SS]"
      }
    }]
  },
  Bt = go;
var bo = {
    name: "pwd",
    description: "Return working directory name",
    options: [{
      name: "-L",
      description: "Display the logical current working directory"
    }, {
      name: "-P",
      description: "Display the physical current working directory"
    }]
  },
  Vt = bo;