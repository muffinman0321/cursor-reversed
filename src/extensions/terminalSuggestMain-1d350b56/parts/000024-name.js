name: "git",
    description: "The stupid content tracker",
    generateSpec: async (e, t) => {
      let {
          stdout: n
        } = await t({
          command: "git",
          args: ["help", "-a"]
        }),
        i = n.trim().split(`
`),
        o = i.findIndex(s => s.match(/external commands/i)),
        a = [];
      for (let s = o + 1; s < i.length; s += 1) {
        let r = i[s].trim();
        if (!r) break;
        let l = r.split(/\s+/)[0];
        a.push(l);
      }
      return {
        name: "git",
        subcommands: a.map(s => ({
          name: s,
          ...(Qo[s] ?? {
            description: `Run git-${s}`
          })
        }))
      };
    },
    args: {
      name: "alias",
      description: "Custom user defined git alias",
      parserDirectives: {
        alias: async (e, t) => {
          let {
            stdout: n,
            status: i
          } = await t({
            command: "git",
            args: ["config", "--get", `alias.${e}`]
          });
          if (i !== 0) throw new Error("Failed parsing alias");
          return n;
        }
      },
      isOptional: !0,
      generators: h.aliases
    },
    options: [{
      name: "--version",
      description: "Output version"
    }, {
      name: "--help",
      description: "Output help"
    }, {
      name: "-C",
      args: {
        name: "path",
        template: "folders"
      },
      description: "Run as if git was started in <path>"
    }, {
      name: "-c",
      insertValue: "-c {cursor}",
      description: "Pass a config parameter to the command",
      args: {
        name: "name=value"
      }
    }, {
      name: "--exec-path",
      args: {
        name: "path",
        isOptional: !0,
        template: "folders"
      },
      description: "Get or set GIT_EXEC_PATH for core Git programs"
    }, {
      name: "--html-path",
      description: "Print Git\u2019s HTML documentation path"
    }, {
      name: "--man-path",
      description: "Print the manpath for this version of Git"
    }, {
      name: "--info-path",
      description: "Print the info path documenting this version of Git"
    }, {
      name: ["-p", "--paginate"],
      description: "Pipe output into `less` or custom $PAGER"
    }, {
      name: "--no-pager",
      description: "Do not pipe Git output into a pager"
    }, {
      name: "--no-replace-objects",
      description: "Do not use replacement refs"
    }, {
      name: "--no-optional-locks",
      description: "Do not perform optional operations that require lock files"
    }, {
      name: "--bare",
      description: "Treat the repository as a bare repository"
    }, {
      name: "--git-dir",
      args: {
        name: "path",
        template: "folders"
      },
      description: "Set the path to the repository dir (`.git`)"
    }, {
      name: "--work-tree",
      args: {
        name: "path",
        template: "folders"
      },
      description: "Set working tree path"
    }, {
      name: "--namespace",
      args: {
        name: "name"
      },
      description: "Set the Git namespace"
    }]