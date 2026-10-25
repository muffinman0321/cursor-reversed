le = e => e.startsWith("warning:") || e.startsWith("error:") ? e.split(`
`).slice(1).join(`
`) : e,
  xn = (e, t) => {
    let n = le(e);
    return n.startsWith("fatal:") ? [] : [...n.split(`
`).map(o => {
      let a = o.trim().split(" ");
      return {
        working: a[0],
        file: a.slice(1).join(" ").trim()
      };
    }).map(o => {
      let a = o.file.replace(/^"|"$/g, ""),
        s = "";
      try {
        s = a.split(".").slice(-1)[0];
      } catch {}
      return a.endsWith("/") && (s = "folder"), {
        name: a,
        icon: `fig://icon?type=${s}&color=ff0000&badge=${o.working}`,
        description: "Changed tracked files",
        priority: t.some(r => r.includes(a)) ? 50 : 100
      };
    })];
  },
  nt = (e = {}) => t => {
    let {
        insertWithoutRemotes: n = !1
      } = e,
      i = le(t);
    if (i.startsWith("fatal:")) return [];
    let o = new Set();
    return i.split(`
`).filter(a => !a.trim().startsWith("HEAD")).map(a => {
      let s = a.trim(),
        r = a.match(/\S+/g);
      if (r && r.length > 1) {
        if (r[0] === "*") return a.includes("HEAD detached") ? null : {
          name: a.replace("*", "").trim(),
          description: "Current branch",
          priority: 100,
          icon: "\u2B50\uFE0F"
        };
        r[0] === "+" && (s = a.replace("+", "").trim());
      }
      let l = "Branch";
      n && s.startsWith("remotes/") && (s = s.slice(s.indexOf("/", 8) + 1), l = "Remote branch");
      let c = s.indexOf(" ");
      return c !== -1 && (s = s.slice(0, c)), {
        name: s,
        description: l,
        icon: "fig://icon?type=git",
        priority: 75
      };
    }).filter(a => !a || o.has(a.name) ? !1 : (o.add(a.name), !0));
  },
  h = {
    commits: {
      script: ["git", "--no-optional-locks", "log", "--oneline"],
      postProcess: function (e) {
        let t = le(e);
        return t.startsWith("fatal:") ? [] : t.split(`
`).map(n => ({
          name: n.substring(0, 7),
          icon: "fig://icon?type=node",
          description: n.substring(7)
        }));
      }
    },
    aliases: {
      script: ["git", "--no-optional-locks", "config", "--get-regexp", "^alias."],
      cache: {
        strategy: "stale-while-revalidate"
      },
      postProcess: e => {
        let t = e.split(`
`).map(i => {
            let [o, ...a] = i.slice(6).split(" "),
              s = a.join(" ");
            return {
              name: o,
              description: `Alias for '${s}'`,
              icon: "fig://icon?type=commandkey"
            };
          }),
          n = new Set();
        return t.filter(i => n.has(i.name) ? !1 : (n.add(i.name), !0));
      }
    },
    revs: {
      script: ["git", "rev-list", "--all", "--oneline"],
      postProcess: function (e) {
        let t = le(e);
        return t.startsWith("fatal:") ? [] : t.split(`
`).map(n => ({
          name: n.substring(0, 7),
          icon: "fig://icon?type=node",
          description: n.substring(7)
        }));
      }
    },
    stashes: {
      script: ["git", "--no-optional-locks", "stash", "list"],
      postProcess: function (e) {
        let t = le(e);
        return t.startsWith("fatal:") ? [] : t.split(`
`).map(n => ({
          name: n.split(":").slice(2).join(":"),
          insertValue: n.split(":")[0],
          icon: "fig://icon?type=node"
        }));
      }
    },
    treeish: {
      script: ["git", "--no-optional-locks", "diff", "--cached", "--name-only"],
      postProcess: function (e, t) {
        let n = le(e);
        return n.startsWith("fatal:") ? [] : n.split(`
`).map(i => ({
          name: i,
          insertValue: (t.includes("--") ? "" : "-- ") + i,
          icon: "fig://icon?type=file",
          description: "Staged file"
        }));
      }
    },
    remoteLocalBranches: {
      script: ["git", "--no-optional-locks", "branch", "-a", "--no-color", "--sort=-committerdate"],
      postProcess: nt({
        insertWithoutRemotes: !0
      })
    },
    localBranches: {
      script: ["git", "--no-optional-locks", "branch", "--no-color", "--sort=-committerdate"],
      postProcess: nt({
        insertWithoutRemotes: !0
      })
    },
    localOrRemoteBranches: {
      custom: async (e, t) => {
        let n = nt({
          insertWithoutRemotes: !0
        });
        return e.includes("-r") ? n?.((await t({
          command: "git",
          args: ["--no-optional-locks", "-r", "--no-color", "--sort=-committerdate"]
        })).stdout, e) : n?.((await t({
          command: "git",
          args: ["--no-optional-locks", "branch", "--no-color", "--sort=-committerdate"]
        })).stdout, e);
      }
    },
    remotes: {
      script: ["git", "--no-optional-locks", "remote", "-v"],
      postProcess: function (e) {
        let t = e.split(`
`).reduce((n, i) => {
          let o = i.split("	"),
            a = o[0],
            s = o[1].split(" ")[0];
          return n[a] = s, n;
        }, {});
        return Object.keys(t).map(n => {
          let i = t[n],
            o = "box";
          return i.includes("github.com") && (o = "github"), i.includes("gitlab.com") && (o = "gitlab"), i.includes("heroku.com") && (o = "heroku"), {
            name: n,
            icon: `fig://icon?type=${o}`,
            description: "Remote"
          };
        });
      }
    },
    tags: {
      script: ["git", "--no-optional-locks", "tag", "--list", "--sort=-committerdate"],
      postProcess: function (e) {
        return e.split(`
`).map(t => ({
          name: t,
          icon: "\u{1F3F7}\uFE0F"
        }));
      }
    },
    files_for_staging: {
      script: ["git", "--no-optional-locks", "status", "--short"],
      postProcess: (e, t) => {
        let n = le(e);
        if (n.startsWith("fatal:")) return [];
        let i = n.split(`
`).map(s => {
            let r = ["M", "A"].includes(s.charAt(0));
            s = s.trim();
            let l = s.split(" ");
            return {
              working: l[0],
              file: l.slice(1).join(" ").trim(),
              alreadyAdded: r
            };
          }),
          o = n.split(`
`).map(s => s.slice(0, s.lastIndexOf("/") + 1).trim().split(" ").slice(1).join(" ").trim()),
          a = [];
        if (o.length >= 2) {
          let s = o[0],
            r = 1;
          for (let l = 1; l < o.length; l++) o[l].includes(s) && l + 1 !== o.length ? r++ : (r >= 2 && a.push(s), r = 1), s = o[l];
        }
        return i = i.filter(s => {
          let r = s.file.replace(/^"|"$/g, "");
          return !t.some(l => l === r || l.endsWith("*") && r.startsWith(l.slice(0, -1)) || l.startsWith("*") && r.endsWith(l.slice(1)));
        }), [...a.map(s => ({
          name: s + "*",
          description: "Wildcard",
          icon: "fig://icon?type=asterisk"
        })), ...i.map(s => {
          let r = s.file.replace(/^"|"$/g, ""),
            l = "";
          try {
            l = r.split(".").slice(-1)[0];
          } catch {}
          r.endsWith("/") && (l = "folder");
          let c = s.alreadyAdded ? 50 : 100;
          return {
            name: r,
            icon: `fig://icon?type=${l}&color=ff0000&badge=${s.working}`,
            description: "Changed file",
            priority: c
          };
        })];
      }
    },
    getStagedFiles: {
      script: ["bash", "-c", "git --no-optional-locks status --short | sed -ne '/^M /p' -e '/A /p'"],
      postProcess: xn
    },
    getUnstagedFiles: {
      script: ["git", "--no-optional-locks", "diff", "--name-only"],
      splitOn: `
`
    },
    getChangedTrackedFiles: {
      script: function (e) {
        return e.includes("--staged") || e.includes("--cached") ? ["bash", "-c", "git --no-optional-locks status --short | sed -ne '/^M /p' -e '/A /p'"] : ["bash", "-c", "git --no-optional-locks status --short | sed -ne '/M /p' -e '/A /p'"];
      },
      postProcess: xn
    }
  }