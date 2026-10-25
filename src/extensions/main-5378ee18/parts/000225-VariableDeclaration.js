const Eee = 10485760,
        Cee = /^[a-z0-9]([a-z0-9.-]*[a-z0-9])?$/,
        Iee = [".cursor-plugin/marketplace.json", ".claude-plugin/marketplace.json"],
        Aee = ys.Ik({
          source: ys.eu("github"),
          repo: ys.Yj().regex(/^[^/]+\/[^/]+$/, "Must be in owner/repo format"),
          ref: ys.Yj().optional(),
          sha: ys.Yj().length(40, "SHA must be 40 characters").regex(/^[a-f0-9]+$/, "SHA must be hexadecimal").optional()
        }),
        Pee = ys.Ik({
          source: ys.eu("url"),
          url: ys.Yj().url().endsWith(".git", "URL must end with .git"),
          ref: ys.Yj().optional(),
          sha: ys.Yj().length(40, "SHA must be 40 characters").regex(/^[a-f0-9]+$/, "SHA must be hexadecimal").optional()
        }),
        Mee = ys.Ik({
          source: ys.eu("git-subdir"),
          url: ys.Yj().url().endsWith(".git", "URL must end with .git"),
          path: ys.Yj().min(1),
          ref: ys.Yj().optional(),
          sha: ys.Yj().length(40, "SHA must be 40 characters").regex(/^[a-f0-9]+$/, "SHA must be hexadecimal").optional()
        }),
        Ree = ys.KC([ys.Yj(), Aee, Pee, Mee]),
        Oee = /^(\d+\.\d+\.\d+(-[0-9A-Za-z.-]+)?|never)$/,
        Dee = 'Must be a semver version (X.Y.Z) or "never"',
        Nee = ys.Ik({
          cursor: ys.Yj().regex(Oee, Dee).optional(),
          sand: ys.Yj().regex(Oee, Dee).optional()
        });
      const Fee = ys.Ik({
          name: ys.Yj().min(1, "Author name is required"),
          email: ys.Yj().email().optional()
        }),
        Lee = ys.k5(["string", "number", "integer", "boolean", "object", "array", "null"]),
        Uee = ys.KC([Lee, ys.YO(Lee).nonempty().superRefine((e, t) => {
          new Set(e).size !== e.length && t.addIssue({
            code: Tee.eq.custom,
            message: "Schema type arrays must not contain duplicates"
          });
        })]);
      function Bee(e, t) {
        if (void 0 !== e.required) if (void 0 === e.properties) for (const r of e.required) t.addIssue({
          code: Tee.eq.custom,
          message: `Required property "${r}" must be declared in properties`,
          path: ["required"]
        });else for (const r of e.required) r in e.properties || t.addIssue({
          code: Tee.eq.custom,
          message: `Required property "${r}" must be declared in properties`,
          path: ["required"]
        });
        void 0 !== e.minLength && void 0 !== e.maxLength && e.minLength > e.maxLength && t.addIssue({
          code: Tee.eq.custom,
          message: "minLength must be less than or equal to maxLength",
          path: ["minLength"]
        }), void 0 !== e.minimum && void 0 !== e.maximum && e.minimum > e.maximum && t.addIssue({
          code: Tee.eq.custom,
          message: "minimum must be less than or equal to maximum",
          path: ["minimum"]
        }), void 0 !== e.exclusiveMinimum && void 0 !== e.exclusiveMaximum && e.exclusiveMinimum >= e.exclusiveMaximum && t.addIssue({
          code: Tee.eq.custom,
          message: "exclusiveMinimum must be less than exclusiveMaximum",
          path: ["exclusiveMinimum"]
        }), void 0 !== e.minItems && void 0 !== e.maxItems && e.minItems > e.maxItems && t.addIssue({
          code: Tee.eq.custom,
          message: "minItems must be less than or equal to maxItems",
          path: ["minItems"]
        }), void 0 !== e.minProperties && void 0 !== e.maxProperties && e.minProperties > e.maxProperties && t.addIssue({
          code: Tee.eq.custom,
          message: "minProperties must be less than or equal to maxProperties",
          path: ["minProperties"]
        });
      }
      const $ee = ys.RZ(() => ys.Ik({
        type: Uee.optional(),
        title: ys.Yj().optional(),
        description: ys.Yj().optional(),
        format: ys.Yj().optional(),
        writeOnly: ys.zM().optional(),
        default: ys.L5().optional(),
        enum: ys.YO(ys.bz()).nonempty().optional(),
        const: ys.L5().optional(),
        properties: ys.g1(ys.Yj(), $ee).optional(),
        required: ys.YO(ys.Yj()).optional(),
        additionalProperties: ys.KC([ys.zM(), $ee]).optional(),
        items: ys.KC([$ee, ys.YO($ee)]).optional(),
        minLength: ys.ai().int().nonnegative().optional(),
        maxLength: ys.ai().int().nonnegative().optional(),
        minimum: ys.ai().optional(),
        maximum: ys.ai().optional(),
        exclusiveMinimum: ys.ai().optional(),
        exclusiveMaximum: ys.ai().optional(),
        multipleOf: ys.ai().positive().optional(),
        minItems: ys.ai().int().nonnegative().optional(),
        maxItems: ys.ai().int().nonnegative().optional(),
        uniqueItems: ys.zM().optional(),
        minProperties: ys.ai().int().nonnegative().optional(),
        maxProperties: ys.ai().int().nonnegative().optional()
      }).strict().superRefine(Bee));
      function qee(e) {
        const t = $ee.superRefine((e, t) => {
          "object" !== e.type && t.addIssue({
            code: Tee.eq.custom,
            message: 'Plugin variable schemas must declare type "object"',
            path: ["type"]
          });
        }).safeParse(e);
        return t.success ? {
          success: !0,
          data: t.data
        } : t;
      }
      const jee = ys.L5().superRefine((e, t) => {
        const r = qee(e);
        if (!r.success) for (const e of r.error.issues) t.addIssue(e);
      }).transform(e => e);
      ys.Ik({
        name: ys.Yj().min(1).transform(e => e.toLowerCase()).refine(e => Cee.test(e), "Name must be kebab-case (lowercase alphanumeric with hyphens and periods)"),
        displayName: ys.Yj().optional(),
        source: Ree,
        description: ys.Yj().optional(),
        version: ys.Yj().optional(),
        author: Fee.optional(),
        publisher: ys.Yj().min(1).optional(),
        homepage: ys.Yj().url().optional(),
        repository: ys.Yj().url().optional(),
        license: ys.Yj().optional(),
        keywords: ys.YO(ys.Yj()).optional(),
        capabilities: xee.optional(),
        logo: ys.Yj().optional(),
        category: ys.Yj().optional(),
        tags: ys.YO(ys.Yj()).optional(),
        minClientVersions: Nee.optional(),
        strict: ys.zM().default(!0),
        commands: ys.KC([ys.Yj(), ys.YO(ys.Yj())]).optional(),
        agents: ys.KC([ys.Yj(), ys.YO(ys.Yj())]).optional(),
        skills: ys.KC([ys.Yj(), ys.YO(ys.Yj())]).optional(),
        rules: ys.KC([ys.Yj(), ys.YO(ys.Yj())]).optional(),
        hooks: ys.KC([ys.Yj(), ys.g1(ys.L5())]).optional(),
        variables: jee.optional(),
        mcpServers: ys.KC([ys.Yj(), ys.g1(ys.L5()), ys.YO(ys.KC([ys.Yj(), ys.g1(ys.L5())]))]).optional()
      }), ys.Ik({
        description: ys.Yj().optional(),
        version: ys.Yj().optional(),
        pluginRoot: ys.Yj().optional()
      }), ys.Ik({
        name: ys.Yj().min(1).regex(Cee, "Name must be kebab-case (lowercase alphanumeric with hyphens and periods)"),
        displayName: ys.Yj().optional(),
        description: ys.Yj().optional(),
        version: ys.Yj().optional(),
        author: Fee.optional(),
        publisher: ys.Yj().min(1).optional(),
        homepage: ys.Yj().url().optional(),
        repository: ys.Yj().url().optional(),
        license: ys.Yj().optional(),
        logo: ys.Yj().optional(),
        keywords: ys.YO(ys.Yj()).optional(),
        capabilities: xee.optional(),
        minClientVersions: Nee.optional(),
        commands: ys.KC([ys.Yj(), ys.YO(ys.Yj())]).optional(),
        agents: ys.KC([ys.Yj(), ys.YO(ys.Yj())]).optional(),
        skills: ys.KC([ys.Yj(), ys.YO(ys.Yj())]).optional(),
        rules: ys.KC([ys.Yj(), ys.YO(ys.Yj())]).optional(),
        hooks: ys.KC([ys.Yj(), ys.g1(ys.L5())]).optional(),
        variables: jee.optional(),
        mcpServers: ys.KC([ys.Yj(), ys.g1(ys.L5()), ys.YO(ys.KC([ys.Yj(), ys.g1(ys.L5())]))]).optional()
      });
      function Jee(e) {
        return "object" == typeof e && null !== e && !Array.isArray(e);
      }
      function zee(e) {
        return e.trim().toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]+/g, "-").replace(/-+/g, "-").replace(/^-+|-+$/g, "");
      }
      function Hee(e, t) {
        if (Jee(e) && "string" == typeof e.name) {
          const t = zee(e.name);
          if (t.length > 0) return t;
        }
        return function (e) {
          const t = void 0 !== e.repoName ? zee(e.repoName) : "";
          return t.length > 0 ? t : `cursor-marketplace-${e.fallbackId ?? (0, Ah.randomUUID)()}`;
        }(t);
      }
      function Wee(e) {
        if (Jee(e) && Jee(e.owner)) {
          const t = "string" == typeof e.owner.name && e.owner.name.trim().length > 0 ? e.owner.name : "Unknown",
            r = "string" == typeof e.owner.email && e.owner.email.trim().length > 0 ? e.owner.email : void 0;
          return {
            name: t,
            ...(void 0 !== r ? {
              email: r
            } : {})
          };
        }
        return {
          name: "Unknown"
        };
      }
      function Gee(e) {
        return "string" == typeof e ? e : void 0;
      }
      function Yee(e) {
        if (!Array.isArray(e)) return;
        const t = e.filter(e => "string" == typeof e);
        return t.length > 0 ? t : void 0;
      }
      function Vee(e) {
        return "string" == typeof e ? e : Yee(e);
      }
      function Kee(e) {
        if (!Jee(e) || !Jee(e.metadata)) return;
        const t = {
          description: Gee(e.metadata.description),
          version: Gee(e.metadata.version),
          pluginRoot: Gee(e.metadata.pluginRoot)
        };
        return void 0 !== t.description || void 0 !== t.version || void 0 !== t.pluginRoot ? t : void 0;
      }
      function Zee(e) {
        if (!Jee(e)) return;
        const t = Gee(e.name);
        if (void 0 === t || 0 === t.length) return;
        const r = Gee(e.email);
        return {
          name: t,
          ...(void 0 !== r ? {
            email: r
          } : {})
        };
      }
      function Xee(e) {
        if ("string" == typeof e || Jee(e)) return e;
        if (Array.isArray(e)) {
          const t = e.filter(e => "string" == typeof e || Jee(e));
          return t.length > 0 ? t : void 0;
        }
      }
      function Qee(e) {
        if ("string" == typeof e || Jee(e)) return e;
      }
      function ete(e) {
        if (void 0 === e) return;
        const t = qee(e);
        return t.success ? t.data : void 0;
      }
      function tte(e, t) {
        if (!Jee(e)) return {
          skippedEntry: {
            index: t,
            error: `Plugin entry at index ${t} is not an object`
          }
        };
        const r = "string" == typeof (n = e.source) ? n : Jee(n) ? "github" === n.source && "string" == typeof n.repo && n.repo.length > 0 ? {
          source: "github",
          repo: n.repo,
          ref: Gee(n.ref),
          sha: Gee(n.sha)
        } : ("url" === n.source || void 0 === n.source) && "string" == typeof n.url && n.url.length > 0 ? {
          source: "url",
          url: n.url,
          ref: Gee(n.ref),
          sha: Gee(n.sha)
        } : "git-subdir" === n.source && "string" == typeof n.url && n.url.length > 0 && "string" == typeof n.path && n.path.length > 0 ? {
          source: "git-subdir",
          url: n.url,
          path: n.path,
          ref: Gee(n.ref),
          sha: Gee(n.sha)
        } : "string" == typeof n.repo && n.repo.length > 0 ? {
          source: "github",
          repo: n.repo,
          ref: Gee(n.ref),
          sha: Gee(n.sha)
        } : void 0 : void 0;
        var n;
        if (void 0 === r) {
          const r = Gee(e.name);
          return {
            skippedEntry: {
              index: t,
              ...(void 0 !== r && r.length > 0 ? {
                name: r
              } : {}),
              error: `Plugin entry at index ${t} has no usable source`
            }
          };
        }
        const o = ("string" == typeof e.name ? zee(e.name) : "") || function (e) {
          if ("string" == typeof e) {
            const t = zee((0, xn.basename)(e));
            return t.length > 0 ? t : void 0;
          }
          if ("github" === e.source) {
            const t = zee(e.repo.split("/").at(-1) ?? "");
            return t.length > 0 ? t : void 0;
          }
          if ("git-subdir" === e.source) {
            const t = zee((0, xn.basename)(e.path));
            return t.length > 0 ? t : void 0;
          }
          let t = e.url;
          try {
            t = new URL(e.url).pathname;
          } catch {}
          for (; t.endsWith("/");) t = t.slice(0, -1);
          t.toLowerCase().endsWith(".git") && (t = t.slice(0, -4));
          const r = zee((0, xn.basename)(t));
          return r.length > 0 ? r : void 0;
        }(r);
        if (void 0 === o) return {
          skippedEntry: {
            index: t,
            error: `Plugin entry at index ${t} has no usable name`
          }
        };
        const s = xee.safeParse(e.capabilities);
        if (void 0 !== e.capabilities && !s.success) return {
          skippedEntry: {
            index: t,
            name: o,
            error: `Plugin entry at index ${t} has invalid capabilities: ${s.error.issues.map(e => `${e.path.join(".")}: ${e.message}`).join(", ")}`
          }
        };
        const i = s.success ? s.data : void 0,
          a = function (e) {
            const t = Nee.safeParse(e);
            if (t.success && (void 0 !== t.data.cursor || void 0 !== t.data.sand)) return t.data;
          }(e.minClientVersions);
        return {
          entry: {
            name: o,
            displayName: Gee(e.displayName),
            source: r,
            description: Gee(e.description),
            version: Gee(e.version),
            author: Zee(e.author),
            publisher: Gee(e.publisher),
            homepage: Gee(e.homepage),
            repository: Gee(e.repository),
            license: Gee(e.license),
            keywords: Yee(e.keywords),
            logo: Gee(e.logo),
            category: Gee(e.category),
            tags: Yee(e.tags),
            strict: "boolean" != typeof e.strict || e.strict,
            commands: Vee(e.commands),
            agents: Vee(e.agents),
            skills: Vee(e.skills),
            rules: Vee(e.rules),
            hooks: Qee(e.hooks),
            variables: ete(e.variables),
            mcpServers: Xee(e.mcpServers),
            ...(void 0 !== i && {
              capabilities: i
            }),
            ...(void 0 !== a && {
              minClientVersions: a
            })
          }
        };
      }
      function rte(e, t = {}) {
        if (e.length > Eee) return {
          success: !1,
          error: "Manifest exceeds maximum size of 10485760 bytes"
        };
        let r;
        try {
          r = JSON.parse(e);
        } catch (e) {
          return {
            success: !1,
            error: `Invalid JSON: ${e instanceof Error ? e.message : "Unknown error"}`
          };
        }
        if (!Jee(r)) return {
          success: !1,
          error: "Invalid marketplace manifest: expected a JSON object"
        };
        const n = [],
          o = [],
          s = new Set();
        return (Array.isArray(r.plugins) ? r.plugins : []).forEach((e, t) => {
          const r = tte(e, t);
          "skippedEntry" in r ? o.push(r.skippedEntry) : s.has(r.entry.name) ? o.push({
            index: t,
            name: r.entry.name,
            error: `Duplicate plugin name "${r.entry.name}" at index ${t}`
          }) : (s.add(r.entry.name), n.push(r.entry));
        }), {
          success: !0,
          data: {
            name: Hee(r, t),
            owner: Wee(r),
            description: Gee(r.description),
            plugins: n,
            metadata: Kee(r),
            skippedPluginEntries: o
          }
        };
      }
      function nte(e, t) {
        if ("string" != typeof e) return null;
        let r = e;
        if (r.startsWith("./") && (r = r.slice(2)), void 0 !== t) {
          let e = t;
          e.startsWith("./") && (e = e.slice(2)), e.endsWith("/") && (e = e.slice(0, -1)), r = `${e}/${r}`;
        }
        return r || ".";
      }
      function ote(e) {
        return !e.includes("..") && !(0, xn.isAbsolute)(e) && !e.includes("://");
      }
      new kee.Ajv({
        allErrors: !0,
        strict: !1,
        validateSchema: !0
      });
      function ste(e, t = !1) {
        const r = e.length;
        let n = 0,
          o = "",
          s = 0,
          i = 16,
          a = 0,
          l = 0,
          c = 0,
          u = 0,
          d = 0;
        function p(t, r) {
          let o = 0,
            s = 0;
          for (; o < t || !r;) {
            let t = e.charCodeAt(n);
            if (t >= 48 && t <= 57) s = 16 * s + t - 48;else if (t >= 65 && t <= 70) s = 16 * s + t - 65 + 10;else {
              if (!(t >= 97 && t <= 102)) break;
              s = 16 * s + t - 97 + 10;
            }
            n++, o++;
          }
          return o < t && (s = -1), s;
        }
        function h() {
          if (o = "", d = 0, s = n, l = a, u = c, n >= r) return s = r, i = 17;
          let t = e.charCodeAt(n);
          if (ite(t)) {
            do {
              n++, o += String.fromCharCode(t), t = e.charCodeAt(n);
            } while (ite(t));
            return i = 15;
          }
          if (ate(t)) return n++, o += String.fromCharCode(t), 13 === t && 10 === e.charCodeAt(n) && (n++, o += "\n"), a++, c = n, i = 14;
          switch (t) {
            case 123:
              return n++, i = 1;
            case 125:
              return n++, i = 2;
            case 91:
              return n++, i = 3;
            case 93:
              return n++, i = 4;
            case 58:
              return n++, i = 6;
            case 44:
              return n++, i = 5;
            case 34:
              return n++, o = function () {
                let t = "",
                  o = n;
                for (;;) {
                  if (n >= r) {
                    t += e.substring(o, n), d = 2;
                    break;
                  }
                  const s = e.charCodeAt(n);
                  if (34 === s) {
                    t += e.substring(o, n), n++;
                    break;
                  }
                  if (92 !== s) {
                    if (s >= 0 && s <= 31) {
                      if (ate(s)) {
                        t += e.substring(o, n), d = 2;
                        break;
                      }
                      d = 6;
                    }
                    n++;
                  } else {
                    if (t += e.substring(o, n), n++, n >= r) {
                      d = 2;
                      break;
                    }
                    switch (e.charCodeAt(n++)) {
                      case 34:
                        t += '"';
                        break;
                      case 92:
                        t += "\\";
                        break;
                      case 47:
                        t += "/";
                        break;
                      case 98:
                        t += "\b";
                        break;
                      case 102:
                        t += "\f";
                        break;
                      case 110:
                        t += "\n";
                        break;
                      case 114:
                        t += "\r";
                        break;
                      case 116:
                        t += "\t";
                        break;
                      case 117:
                        const e = p(4, !0);
                        e >= 0 ? t += String.fromCharCode(e) : d = 4;
                        break;
                      default:
                        d = 5;
                    }
                    o = n;
                  }
                }
                return t;
              }(), i = 10;
            case 47:
              const l = n - 1;
              if (47 === e.charCodeAt(n + 1)) {
                for (n += 2; n < r && !ate(e.charCodeAt(n));) n++;
                return o = e.substring(l, n), i = 12;
              }
              if (42 === e.charCodeAt(n + 1)) {
                n += 2;
                const t = r - 1;
                let s = !1;
                for (; n < t;) {
                  const t = e.charCodeAt(n);
                  if (42 === t && 47 === e.charCodeAt(n + 1)) {
                    n += 2, s = !0;
                    break;
                  }
                  n++, ate(t) && (13 === t && 10 === e.charCodeAt(n) && n++, a++, c = n);
                }
                return s || (n++, d = 1), o = e.substring(l, n), i = 13;
              }
              return o += String.fromCharCode(t), n++, i = 16;
            case 45:
              if (o += String.fromCharCode(t), n++, n === r || !lte(e.charCodeAt(n))) return i = 16;
            case 48:
            case 49:
            case 50:
            case 51:
            case 52:
            case 53:
            case 54:
            case 55:
            case 56:
            case 57:
              return o += function () {
                let t = n;
                if (48 === e.charCodeAt(n)) n++;else for (n++; n < e.length && lte(e.charCodeAt(n));) n++;
                if (n < e.length && 46 === e.charCodeAt(n)) {
                  if (n++, !(n < e.length && lte(e.charCodeAt(n)))) return d = 3, e.substring(t, n);
                  for (n++; n < e.length && lte(e.charCodeAt(n));) n++;
                }
                let r = n;
                if (n < e.length && (69 === e.charCodeAt(n) || 101 === e.charCodeAt(n))) if (n++, (n < e.length && 43 === e.charCodeAt(n) || 45 === e.charCodeAt(n)) && n++, n < e.length && lte(e.charCodeAt(n))) {
                  for (n++; n < e.length && lte(e.charCodeAt(n));) n++;
                  r = n;
                } else d = 3;
                return e.substring(t, r);
              }(), i = 11;
            default:
              for (; n < r && m(t);) n++, t = e.charCodeAt(n);
              if (s !== n) {
                switch (o = e.substring(s, n), o) {
                  case "true":
                    return i = 8;
                  case "false":
                    return i = 9;
                  case "null":
                    return i = 7;
                }
                return i = 16;
              }
              return o += String.fromCharCode(t), n++, i = 16;
          }
        }
        function m(e) {
          if (ite(e) || ate(e)) return !1;
          switch (e) {
            case 125:
            case 93:
            case 123:
            case 91:
            case 34:
            case 58:
            case 44:
            case 47:
              return !1;
          }
          return !0;
        }
        return {
          setPosition: function (e) {
            n = e, o = "", s = 0, i = 16, d = 0;
          },
          getPosition: () => n,
          scan: t ? function () {
            let e;
            do {
              e = h();
            } while (e >= 12 && e <= 15);
            return e;
          } : h,
          getToken: () => i,
          getTokenValue: () => o,
          getTokenOffset: () => s,
          getTokenLength: () => n - s,
          getTokenStartLine: () => l,
          getTokenStartCharacter: () => s - u,
          getTokenError: () => d
        };
      }
      function ite(e) {
        return 32 === e || 9 === e;
      }
      function ate(e) {
        return 10 === e || 13 === e;
      }
      function lte(e) {
        return e >= 48 && e <= 57;
      }
      var cte;
      !function (e) {
        e[e.lineFeed = 10] = "lineFeed", e[e.carriageReturn = 13] = "carriageReturn", e[e.space = 32] = "space", e[e._0 = 48] = "_0", e[e._1 = 49] = "_1", e[e._2 = 50] = "_2", e[e._3 = 51] = "_3", e[e._4 = 52] = "_4", e[e._5 = 53] = "_5", e[e._6 = 54] = "_6", e[e._7 = 55] = "_7", e[e._8 = 56] = "_8", e[e._9 = 57] = "_9", e[e.a = 97] = "a", e[e.b = 98] = "b", e[e.c = 99] = "c", e[e.d = 100] = "d", e[e.e = 101] = "e", e[e.f = 102] = "f", e[e.g = 103] = "g", e[e.h = 104] = "h", e[e.i = 105] = "i", e[e.j = 106] = "j", e[e.k = 107] = "k", e[e.l = 108] = "l", e[e.m = 109] = "m", e[e.n = 110] = "n", e[e.o = 111] = "o", e[e.p = 112] = "p", e[e.q = 113] = "q", e[e.r = 114] = "r", e[e.s = 115] = "s", e[e.t = 116] = "t", e[e.u = 117] = "u", e[e.v = 118] = "v", e[e.w = 119] = "w", e[e.x = 120] = "x", e[e.y = 121] = "y", e[e.z = 122] = "z", e[e.A = 65] = "A", e[e.B = 66] = "B", e[e.C = 67] = "C", e[e.D = 68] = "D", e[e.E = 69] = "E", e[e.F = 70] = "F", e[e.G = 71] = "G", e[e.H = 72] = "H", e[e.I = 73] = "I", e[e.J = 74] = "J", e[e.K = 75] = "K", e[e.L = 76] = "L", e[e.M = 77] = "M", e[e.N = 78] = "N", e[e.O = 79] = "O", e[e.P = 80] = "P", e[e.Q = 81] = "Q", e[e.R = 82] = "R", e[e.S = 83] = "S", e[e.T = 84] = "T", e[e.U = 85] = "U", e[e.V = 86] = "V", e[e.W = 87] = "W", e[e.X = 88] = "X", e[e.Y = 89] = "Y", e[e.Z = 90] = "Z", e[e.asterisk = 42] = "asterisk", e[e.backslash = 92] = "backslash", e[e.closeBrace = 125] = "closeBrace", e[e.closeBracket = 93] = "closeBracket", e[e.colon = 58] = "colon", e[e.comma = 44] = "comma", e[e.dot = 46] = "dot", e[e.doubleQuote = 34] = "doubleQuote", e[e.minus = 45] = "minus", e[e.openBrace = 123] = "openBrace", e[e.openBracket = 91] = "openBracket", e[e.plus = 43] = "plus", e[e.slash = 47] = "slash", e[e.formFeed = 12] = "formFeed", e[e.tab = 9] = "tab";
      }(cte || (cte = {}));
      new Array(20).fill(0).map((e, t) => " ".repeat(t));
      const ute = 200;
      new Array(ute).fill(0).map((e, t) => "\n" + " ".repeat(t)), new Array(ute).fill(0).map((e, t) => "\r" + " ".repeat(t)), new Array(ute).fill(0).map((e, t) => "\r\n" + " ".repeat(t)), new Array(ute).fill(0).map((e, t) => "\n" + "\t".repeat(t)), new Array(ute).fill(0).map((e, t) => "\r" + "\t".repeat(t)), new Array(ute).fill(0).map((e, t) => "\r\n" + "\t".repeat(t));
      var dte;
      function pte(e, t, r = dte.DEFAULT) {
        const n = ste(e, !1),
          o = [];
        let s = 0;
        function i(e) {
          return e ? t => 0 === s && e(t, n.getTokenOffset(), n.getTokenLength(), n.getTokenStartLine(), n.getTokenStartCharacter()) : () => !0;
        }
        function a(e) {
          return e ? t => 0 === s && e(t, n.getTokenOffset(), n.getTokenLength(), n.getTokenStartLine(), n.getTokenStartCharacter(), () => o.slice()) : () => !0;
        }
        function l(e) {
          return e ? () => {
            if (s > 0) s++;else {
              !1 === e(n.getTokenOffset(), n.getTokenLength(), n.getTokenStartLine(), n.getTokenStartCharacter(), () => o.slice()) && (s = 1);
            }
          } : () => !0;
        }
        function c(e) {
          return e ? () => {
            s > 0 && s--, 0 === s && e(n.getTokenOffset(), n.getTokenLength(), n.getTokenStartLine(), n.getTokenStartCharacter());
          } : () => !0;
        }
        const u = l(t.onObjectBegin),
          d = a(t.onObjectProperty),
          p = c(t.onObjectEnd),
          h = l(t.onArrayBegin),
          m = c(t.onArrayEnd),
          f = a(t.onLiteralValue),
          g = i(t.onSeparator),
          y = (w = t.onComment) ? () => 0 === s && w(n.getTokenOffset(), n.getTokenLength(), n.getTokenStartLine(), n.getTokenStartCharacter()) : () => !0,
          v = i(t.onError);
        var w;
        const b = r && r.disallowComments,
          _ = r && r.allowTrailingComma;
        function S() {
          for (;;) {
            const e = n.scan();
            switch (n.getTokenError()) {
              case 4:
                x(14);
                break;
              case 5:
                x(15);
                break;
              case 3:
                x(13);
                break;
              case 1:
                b || x(11);
                break;
              case 2:
                x(12);
                break;
              case 6:
                x(16);
            }
            switch (e) {
              case 12:
              case 13:
                b ? x(10) : y();
                break;
              case 16:
                x(1);
                break;
              case 15:
              case 14:
                break;
              default:
                return e;
            }
          }
        }
        function x(e, t = [], r = []) {
          if (v(e), t.length + r.length > 0) {
            let e = n.getToken();
            for (; 17 !== e;) {
              if (-1 !== t.indexOf(e)) {
                S();
                break;
              }
              if (-1 !== r.indexOf(e)) break;
              e = S();
            }
          }
        }
        function k(e) {
          const t = n.getTokenValue();
          return e ? f(t) : (d(t), o.push(t)), S(), !0;
        }
        function T() {
          switch (n.getToken()) {
            case 3:
              return function () {
                h(), S();
                let e = !0,
                  t = !1;
                for (; 4 !== n.getToken() && 17 !== n.getToken();) {
                  if (5 === n.getToken()) {
                    if (t || x(4, [], []), g(","), S(), 4 === n.getToken() && _) break;
                  } else t && x(6, [], []);
                  e ? (o.push(0), e = !1) : o[o.length - 1]++, T() || x(4, [], [4, 5]), t = !0;
                }
                return m(), e || o.pop(), 4 !== n.getToken() ? x(8, [4], []) : S(), !0;
              }();
            case 1:
              return function () {
                u(), S();
                let e = !1;
                for (; 2 !== n.getToken() && 17 !== n.getToken();) {
                  if (5 === n.getToken()) {
                    if (e || x(4, [], []), g(","), S(), 2 === n.getToken() && _) break;
                  } else e && x(6, [], []);
                  (10 !== n.getToken() ? (x(3, [], [2, 5]), 0) : (k(!1), 6 === n.getToken() ? (g(":"), S(), T() || x(4, [], [2, 5])) : x(5, [], [2, 5]), o.pop(), 1)) || x(4, [], [2, 5]), e = !0;
                }
                return p(), 2 !== n.getToken() ? x(7, [2], []) : S(), !0;
              }();
            case 10:
              return k(!0);
            default:
              return function () {
                switch (n.getToken()) {
                  case 11:
                    const e = n.getTokenValue();
                    let t = Number(e);
                    isNaN(t) && (x(2), t = 0), f(t);
                    break;
                  case 7:
                    f(null);
                    break;
                  case 8:
                    f(!0);
                    break;
                  case 9:
                    f(!1);
                    break;
                  default:
                    return !1;
                }
                return S(), !0;
              }();
          }
        }
        return S(), 17 === n.getToken() ? !!r.allowEmptyContent || (x(4, [], []), !1) : T() ? (17 !== n.getToken() && x(9, [], []), !0) : (x(4, [], []), !1);
      }
      !function (e) {
        e.DEFAULT = {
          allowTrailingComma: !1
        };
      }(dte || (dte = {}));
      var hte, mte;
      !function (e) {
        e[e.None = 0] = "None", e[e.UnexpectedEndOfComment = 1] = "UnexpectedEndOfComment", e[e.UnexpectedEndOfString = 2] = "UnexpectedEndOfString", e[e.UnexpectedEndOfNumber = 3] = "UnexpectedEndOfNumber", e[e.InvalidUnicode = 4] = "InvalidUnicode", e[e.InvalidEscapeCharacter = 5] = "InvalidEscapeCharacter", e[e.InvalidCharacter = 6] = "InvalidCharacter";
      }(hte || (hte = {})), function (e) {
        e[e.OpenBraceToken = 1] = "OpenBraceToken", e[e.CloseBraceToken = 2] = "CloseBraceToken", e[e.OpenBracketToken = 3] = "OpenBracketToken", e[e.CloseBracketToken = 4] = "CloseBracketToken", e[e.CommaToken = 5] = "CommaToken", e[e.ColonToken = 6] = "ColonToken", e[e.NullKeyword = 7] = "NullKeyword", e[e.TrueKeyword = 8] = "TrueKeyword", e[e.FalseKeyword = 9] = "FalseKeyword", e[e.StringLiteral = 10] = "StringLiteral", e[e.NumericLiteral = 11] = "NumericLiteral", e[e.LineCommentTrivia = 12] = "LineCommentTrivia", e[e.BlockCommentTrivia = 13] = "BlockCommentTrivia", e[e.LineBreakTrivia = 14] = "LineBreakTrivia", e[e.Trivia = 15] = "Trivia", e[e.Unknown = 16] = "Unknown", e[e.EOF = 17] = "EOF";
      }(mte || (mte = {}));
      const fte = function (e, t = [], r = dte.DEFAULT) {
        let n = null,
          o = [];
        const s = [];
        function i(e) {
          Array.isArray(o) ? o.push(e) : null !== n && (o[n] = e);
        }
        const a = {
          onObjectBegin: () => {
            const e = {};
            i(e), s.push(o), o = e, n = null;
          },
          onObjectProperty: e => {
            n = e;
          },
          onObjectEnd: () => {
            o = s.pop();
          },
          onArrayBegin: () => {
            const e = [];
            i(e), s.push(o), o = e, n = null;
          },
          onArrayEnd: () => {
            o = s.pop();
          },
          onLiteralValue: i,
          onError: (e, r, n) => {
            t.push({
              error: e,
              offset: r,
              length: n
            });
          }
        };
        return pte(e, a, r), o[0];
      };
      var gte;
      !function (e) {
        e[e.InvalidSymbol = 1] = "InvalidSymbol", e[e.InvalidNumberFormat = 2] = "InvalidNumberFormat", e[e.PropertyNameExpected = 3] = "PropertyNameExpected", e[e.ValueExpected = 4] = "ValueExpected", e[e.ColonExpected = 5] = "ColonExpected", e[e.CommaExpected = 6] = "CommaExpected", e[e.CloseBraceExpected = 7] = "CloseBraceExpected", e[e.CloseBracketExpected = 8] = "CloseBracketExpected", e[e.EndOfFileExpected = 9] = "EndOfFileExpected", e[e.InvalidCommentToken = 10] = "InvalidCommentToken", e[e.UnexpectedEndOfComment = 11] = "UnexpectedEndOfComment", e[e.UnexpectedEndOfString = 12] = "UnexpectedEndOfString", e[e.UnexpectedEndOfNumber = 13] = "UnexpectedEndOfNumber", e[e.InvalidUnicode = 14] = "InvalidUnicode", e[e.InvalidEscapeCharacter = 15] = "InvalidEscapeCharacter", e[e.InvalidCharacter = 16] = "InvalidCharacter";
      }(gte || (gte = {}));
      new Set(["author", "owner", "source", "metadata"].map(e => e.toLowerCase()));
      const yte = require("events");
      var vte = r(79896);
      const wte = require("node:events"),
        bte = require("node:string_decoder");
      var _te = r(16928),
        Ste = r(42613),
        xte = r(20181),
        kte = r(43106),
        Tte = r.t(kte, 2);
      const Ete = require("node:assert");