"use strict";

      r.d(t, {
        WCg: () => Mi,
        DDg: () => "local",
        KYw: () => Bi,
        QOY: () => qd,
        YUn: () => Nd,
        kdU: () => md,
        NwZ: () => pc,
        kxb: () => ed,
        e1t: () => ud,
        JJ1: () => Ld,
        ICo: () => Vu,
        xJd: () => h,
        s4m: () => d,
        R3Q: () => m,
        iUy: () => f,
        dBY: () => p,
        QY1: () => Td,
        r6M: () => we.r,
        z4A: () => xa,
        wpN: () => Hu,
        FY4: () => Wu,
        Y__: () => Uu,
        NzK: () => s,
        UDB: () => ee,
        Jwk: () => hd,
        U27: () => ld,
        nSO: () => Au,
        kXx: () => Gd,
        Lsv: () => $d,
        _fm: () => zu,
        gFi: () => Ya,
        V3H: () => zd,
        ALO: () => Kd,
        Iqv: () => Be,
        DuR: () => vd,
        Vwy: () => gd,
        AkQ: () => fd
      });
      var n = r(81958);
      const s = {
          log: () => {},
          increment: () => {},
          distribution: () => {},
          captureException: () => {}
        },
        o = n.Ik({
          command: n.Yj().optional(),
          args: n.YO(n.Yj()).optional(),
          env: n.g1(n.Yj(), n.Yj()).optional(),
          url: n.Yj().optional(),
          headers: n.g1(n.Yj(), n.Yj()).optional(),
          cwd: n.Yj().optional(),
          envFile: n.Yj().optional(),
          auth: n.Ik({
            CLIENT_ID: n.Yj(),
            CLIENT_SECRET: n.Yj().optional(),
            scopes: n.YO(n.Yj()).optional()
          }).optional(),
          enabledTools: n.YO(n.Yj()).optional(),
          placement: n.k5(["server", "client"]).optional(),
          tls: n.Ik({
            caBundle: n.Yj().trim().min(1).max(131072)
          }).optional()
        }),
        i = n.Ik({
          mcpServers: n.g1(n.Yj(), o).optional()
        }),
        a = n.k5(["canvas"]),
        c = n.YO(a).transform(e => [...new Set(e)].sort());
      class l extends Error {
        constructor(e, t) {
          super(`Invalid Claude Code plugin identifier "${t}": ${e}`), this.raw = t, this.name = "CCPluginIdentifierError";
        }
      }
      function u(e) {
        const t = e.trim();
        if (!t) throw new l("Empty identifier", e);
        const r = /^[a-zA-Z0-9_-]+$/,
          n = t.indexOf("@");
        if (n !== t.lastIndexOf("@")) throw new l("Plugin identifier cannot contain multiple @ symbols", e);
        if (-1 === n) {
          if (!r.test(t)) throw new l("Plugin name must contain only alphanumeric characters, dashes, and underscores", e);
          if (t.length > 100) throw new l("Plugin name must be 100 characters or less", e);
          return {
            name: t,
            sourceType: "marketplace",
            marketplace: "claude-plugins-official",
            raw: e
          };
        }
        const s = t.slice(0, n).trim(),
          o = t.slice(n + 1).trim();
        if (!s) throw new l("Missing plugin name before @", e);
        if (!o) throw new l("Missing source after @", e);
        if (!r.test(s)) throw new l("Plugin name must contain only alphanumeric characters, dashes, and underscores", e);
        if (s.length > 100) throw new l("Plugin name must be 100 characters or less", e);
        if (o.startsWith("github:")) {
          const t = o.slice(7).trim();
          if (!t || !/^[a-zA-Z0-9_.-]+\/[a-zA-Z0-9_.-]+$/.test(t)) throw new l("Invalid GitHub repo format, expected 'org/repo' (e.g., 'anthropics/claude-plugins')", e);
          return {
            name: s,
            sourceType: "github",
            githubRepo: t,
            raw: e
          };
        }
        if (o.startsWith("local:")) {
          const t = o.slice(6).trim();
          if (!t) throw new l("Missing path after 'local:'", e);
          return {
            name: s,
            sourceType: "local",
            localPath: t,
            raw: e
          };
        }
        if (o.startsWith("url:")) {
          const t = o.slice(4).trim();
          if (!t) throw new l("Missing Git URL after 'url:'", e);
          try {
            new URL(t);
          } catch {
            throw new l("Invalid Git URL format", e);
          }
          return {
            name: s,
            sourceType: "url",
            gitUrl: t,
            raw: e
          };
        }
        const i = o.indexOf("#");
        let a, c;
        if (-1 !== i ? (a = o.slice(0, i).trim(), c = o.slice(i + 1).trim()) : a = o, !a) throw new l("Missing marketplace name", e);
        if (!r.test(a)) throw new l("Marketplace name must contain only alphanumeric characters, dashes, and underscores", e);
        return {
          name: s,
          sourceType: "marketplace",
          marketplace: a,
          version: c,
          raw: e
        };
      }
      function d(e) {
        if ("claude-plugin" === e.source) return e.sourceInfo.raw;
        if ("user-local" === e.source) {
          return `user-local:${e.sourceInfo.name}`;
        }
        if ("extension" === e.source) {
          const t = e.sourceInfo;
          return `extension:${t.extensionId}:${t.localPath}`;
        }
        const t = e.sourceInfo;
        return `${t.name}-${t.version}`;
      }
      function p(e) {
        return e.sourceInfo.name;
      }
      function m(e) {
        switch (e.source) {
          case "claude-plugin":
          case "cursor-first-party":
          case "cursor-third-party":
            return e.sourceInfo.marketplace;
          case "user-local":
          case "extension":
            return;
          default:
            return;
        }
      }
      function h(e) {
        switch (e.source) {
          case "cursor-first-party":
          case "cursor-third-party":
            return e.sourceInfo.pluginDbId;
          case "claude-plugin":
          case "user-local":
          case "extension":
            return;
          default:
            return;
        }
      }
      function f(e) {
        switch (e.source) {
          case "cursor-first-party":
          case "cursor-third-party":
            return e.sourceInfo.marketplaceDbId;
          case "claude-plugin":
          case "user-local":
          case "extension":
            return;
          default:
            return;
        }
      }
      const g = new Set(["CREDENTIAL", "CREDENTIALS", "KEY", "PASSPHRASE", "PASSWORD", "SECRET", "TOKEN"]);
      function y(e) {
        return function (e) {
          return e.replace(/([a-z\d])([A-Z])/g, "$1_$2").replace(/([A-Z]+)([A-Z][a-z])/g, "$1_$2").replace(/[^a-z\d]+/gi, "_").toUpperCase().split("_").filter(e => e.length > 0);
        }(e).some(e => g.has(e));
      }
      const w = /\$\{(?:env:([A-Z][A-Z0-9_]*)|([A-Z][A-Z0-9_]*)(?::-([^}]*))?)\}/g,
        v = new Set(["CURSOR_PLUGIN_ROOT", "CLAUDE_PLUGIN_ROOT"]),
        _ = new Set(["api", "aws", "db", "dd", "gcp", "http", "https", "id", "mcp", "ssl", "tls", "uri", "url"]);
      function b(e) {
        return e.split("_").filter(e => e.length > 0).map(e => {
          const t = e.toLowerCase();
          return _.has(t) ? e.toUpperCase() : e.charAt(0).toUpperCase() + t.slice(1);
        }).join(" ");
      }
      function S(e, t) {
        if ("string" != typeof e) {
          if (Array.isArray(e)) for (const r of e) S(r, t);else if (null !== e && "object" == typeof e) for (const r of Object.values(e)) S(r, t);
        } else for (const [, r, n, s] of e.matchAll(w)) {
          const e = r ?? n;
          if (void 0 === e || v.has(e) || t.has(e)) continue;
          const o = void 0 === r ? `\${${e}}` : `\${env:${e}}`;
          t.set(e, {
            reference: o,
            defaultValue: s
          });
        }
      }
      function k(e) {
        if (void 0 === e?.mcpServers) return;
        const t = new Map();
        if (S(e.mcpServers, t), 0 === t.size) return;
        const r = {};
        for (const e of [...t.keys()].sort()) {
          const {
            reference: n,
            defaultValue: s
          } = t.get(e);
          r[e] = {
            type: "string",
            title: b(e),
            description: void 0 === s || 0 === s.length ? `Referenced as \`${n}\` in this plugin's MCP configuration.` : `Referenced as \`${n}\` in this plugin's MCP configuration. Defaults to \`${s}\` when left blank.`,
            ...(y(e) ? {
              writeOnly: !0
            } : {})
          };
        }
        return {
          type: "object",
          properties: r
        };
      }
      var x = r(97712),
        E = r(77598),
        I = r(76760),
        T = r(82590);
      const C = new Set(["https://agent-plugins.org/schemas/1.0.0/plugin.schema.json", "https://agent-plugins.org/schemas/1.0.0/mcp.schema.json"]),
        P = /^v?(\d+\.\d+(?:\.\d+)?)$/;
      function A(e) {
        if ("object" != typeof e || null === e || Array.isArray(e)) return;
        const t = e.$schema;
        return "string" == typeof t && t.length > 0 ? t : void 0;
      }
      function R(e) {
        let t;
        try {
          t = new URL(e).pathname.split("/");
        } catch {
          t = e.split("/");
        }
        for (const e of t) {
          const t = P.exec(e);
          if (null !== t) return t[1];
        }
      }
      function M(e) {
        return void 0 === e ? {
          kind: "absent"
        } : C.has(e) ? {
          kind: "supported",
          id: e,
          version: R(e) ?? e
        } : {
          kind: "unsupported",
          id: e
        };
      }
      const J = 10485760,
        O = /^[a-z0-9]([a-z0-9.-]*[a-z0-9])?$/,
        B = [".cursor-plugin/plugin.json", ".claude-plugin/plugin.json", "plugin.json"],
        D = [".cursor-plugin", ".claude-plugin"],
        q = [".cursor-plugin/marketplace.json", ".claude-plugin/marketplace.json"],
        N = n.Ik({
          source: n.eu("github"),
          repo: n.Yj().regex(/^[^/]+\/[^/]+$/, "Must be in owner/repo format"),
          ref: n.Yj().optional(),
          sha: n.Yj().length(40, "SHA must be 40 characters").regex(/^[a-f0-9]+$/, "SHA must be hexadecimal").optional()
        }),
        F = n.Ik({
          source: n.eu("url"),
          url: n.Yj().url().endsWith(".git", "URL must end with .git"),
          ref: n.Yj().optional(),
          sha: n.Yj().length(40, "SHA must be 40 characters").regex(/^[a-f0-9]+$/, "SHA must be hexadecimal").optional()
        }),
        U = n.Ik({
          source: n.eu("git-subdir"),
          url: n.Yj().url().endsWith(".git", "URL must end with .git"),
          path: n.Yj().min(1),
          ref: n.Yj().optional(),
          sha: n.Yj().length(40, "SHA must be 40 characters").regex(/^[a-f0-9]+$/, "SHA must be hexadecimal").optional()
        }),
        L = n.KC([n.Yj(), N, F, U]),
        $ = /^(\d+\.\d+\.\d+(-[0-9A-Za-z.-]+)?|never)$/,
        j = 'Must be a semver version (X.Y.Z) or "never"',
        G = n.Ik({
          cursor: n.Yj().regex($, j).optional(),
          sand: n.Yj().regex($, j).optional()
        });
      const z = n.Ik({
          name: n.Yj().min(1, "Author name is required"),
          email: n.Yj().email().optional()
        }),
        W = n.k5(["string", "number", "integer", "boolean", "object", "array", "null"]),
        H = n.KC([W, n.YO(W).nonempty().superRefine((e, t) => {
          new Set(e).size !== e.length && t.addIssue({
            code: T.eq.custom,
            message: "Schema type arrays must not contain duplicates"
          });
        })]);
      function K(e, t) {
        if (void 0 !== e.required) if (void 0 === e.properties) for (const r of e.required) t.addIssue({
          code: T.eq.custom,
          message: `Required property "${r}" must be declared in properties`,
          path: ["required"]
        });else for (const r of e.required) r in e.properties || t.addIssue({
          code: T.eq.custom,
          message: `Required property "${r}" must be declared in properties`,
          path: ["required"]
        });
        void 0 !== e.minLength && void 0 !== e.maxLength && e.minLength > e.maxLength && t.addIssue({
          code: T.eq.custom,
          message: "minLength must be less than or equal to maxLength",
          path: ["minLength"]
        }), void 0 !== e.minimum && void 0 !== e.maximum && e.minimum > e.maximum && t.addIssue({
          code: T.eq.custom,
          message: "minimum must be less than or equal to maximum",
          path: ["minimum"]
        }), void 0 !== e.exclusiveMinimum && void 0 !== e.exclusiveMaximum && e.exclusiveMinimum >= e.exclusiveMaximum && t.addIssue({
          code: T.eq.custom,
          message: "exclusiveMinimum must be less than exclusiveMaximum",
          path: ["exclusiveMinimum"]
        }), void 0 !== e.minItems && void 0 !== e.maxItems && e.minItems > e.maxItems && t.addIssue({
          code: T.eq.custom,
          message: "minItems must be less than or equal to maxItems",
          path: ["minItems"]
        }), void 0 !== e.minProperties && void 0 !== e.maxProperties && e.minProperties > e.maxProperties && t.addIssue({
          code: T.eq.custom,
          message: "minProperties must be less than or equal to maxProperties",
          path: ["minProperties"]
        });
      }
      const V = n.RZ(() => n.Ik({
        type: H.optional(),
        title: n.Yj().optional(),
        description: n.Yj().optional(),
        format: n.Yj().optional(),
        writeOnly: n.zM().optional(),
        default: n.L5().optional(),
        enum: n.YO(n.bz()).nonempty().optional(),
        const: n.L5().optional(),
        properties: n.g1(n.Yj(), V).optional(),
        required: n.YO(n.Yj()).optional(),
        additionalProperties: n.KC([n.zM(), V]).optional(),
        items: n.KC([V, n.YO(V)]).optional(),
        minLength: n.ai().int().nonnegative().optional(),
        maxLength: n.ai().int().nonnegative().optional(),
        minimum: n.ai().optional(),
        maximum: n.ai().optional(),
        exclusiveMinimum: n.ai().optional(),
        exclusiveMaximum: n.ai().optional(),
        multipleOf: n.ai().positive().optional(),
        minItems: n.ai().int().nonnegative().optional(),
        maxItems: n.ai().int().nonnegative().optional(),
        uniqueItems: n.zM().optional(),
        minProperties: n.ai().int().nonnegative().optional(),
        maxProperties: n.ai().int().nonnegative().optional()
      }).strict().superRefine(K));
      function Y(e) {
        const t = V.superRefine((e, t) => {
          "object" !== e.type && t.addIssue({
            code: T.eq.custom,
            message: 'Plugin variable schemas must declare type "object"',
            path: ["type"]
          });
        }).safeParse(e);
        return t.success ? {
          success: !0,
          data: t.data
        } : t;
      }
      const Q = n.L5().superRefine((e, t) => {
          const r = Y(e);
          if (!r.success) for (const e of r.error.issues) t.addIssue(e);
        }).transform(e => e),
        X = (n.Ik({
          name: n.Yj().min(1).transform(e => e.toLowerCase()).refine(e => O.test(e), "Name must be kebab-case (lowercase alphanumeric with hyphens and periods)"),
          displayName: n.Yj().optional(),
          source: L,
          description: n.Yj().optional(),
          version: n.Yj().optional(),
          author: z.optional(),
          publisher: n.Yj().min(1).optional(),
          homepage: n.Yj().url().optional(),
          repository: n.Yj().url().optional(),
          license: n.Yj().optional(),
          keywords: n.YO(n.Yj()).optional(),
          capabilities: c.optional(),
          logo: n.Yj().optional(),
          category: n.Yj().optional(),
          tags: n.YO(n.Yj()).optional(),
          minClientVersions: G.optional(),
          strict: n.zM().default(!0),
          commands: n.KC([n.Yj(), n.YO(n.Yj())]).optional(),
          agents: n.KC([n.Yj(), n.YO(n.Yj())]).optional(),
          skills: n.KC([n.Yj(), n.YO(n.Yj())]).optional(),
          rules: n.KC([n.Yj(), n.YO(n.Yj())]).optional(),
          hooks: n.KC([n.Yj(), n.g1(n.L5())]).optional(),
          variables: Q.optional(),
          mcpServers: n.KC([n.Yj(), n.g1(n.L5()), n.YO(n.KC([n.Yj(), n.g1(n.L5())]))]).optional()
        }), n.Ik({
          description: n.Yj().optional(),
          version: n.Yj().optional(),
          pluginRoot: n.Yj().optional()
        }), n.Ik({
          name: n.Yj().min(1).regex(O, "Name must be kebab-case (lowercase alphanumeric with hyphens and periods)"),
          displayName: n.Yj().optional(),
          description: n.Yj().optional(),
          version: n.Yj().optional(),
          author: z.optional(),
          publisher: n.Yj().min(1).optional(),
          homepage: n.Yj().url().optional(),
          repository: n.Yj().url().optional(),
          license: n.Yj().optional(),
          logo: n.Yj().optional(),
          keywords: n.YO(n.Yj()).optional(),
          capabilities: c.optional(),
          minClientVersions: G.optional(),
          commands: n.KC([n.Yj(), n.YO(n.Yj())]).optional(),
          agents: n.KC([n.Yj(), n.YO(n.Yj())]).optional(),
          skills: n.KC([n.Yj(), n.YO(n.Yj())]).optional(),
          rules: n.KC([n.Yj(), n.YO(n.Yj())]).optional(),
          hooks: n.KC([n.Yj(), n.g1(n.L5())]).optional(),
          variables: Q.optional(),
          mcpServers: n.KC([n.Yj(), n.g1(n.L5()), n.YO(n.KC([n.Yj(), n.g1(n.L5())]))]).optional()
        }));
      function Z(e) {
        return "object" == typeof e && null !== e && !Array.isArray(e);
      }
      function ee(e) {
        return e.trim().toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]+/g, "-").replace(/-+/g, "-").replace(/^-+|-+$/g, "");
      }
      function te(e, t) {
        if (Z(e) && "string" == typeof e.name) {
          const t = ee(e.name);
          if (t.length > 0) return t;
        }
        return function (e) {
          const t = void 0 !== e.repoName ? ee(e.repoName) : "";
          return t.length > 0 ? t : `cursor-marketplace-${e.fallbackId ?? (0, E.randomUUID)()}`;
        }(t);
      }
      function re(e) {
        if (Z(e) && Z(e.owner)) {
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
      function ne(e) {
        return "string" == typeof e ? e : void 0;
      }
      function se(e) {
        if (!Array.isArray(e)) return;
        const t = e.filter(e => "string" == typeof e);
        return t.length > 0 ? t : void 0;
      }
      function oe(e) {
        return "string" == typeof e ? e : se(e);
      }
      function ie(e) {
        if (!Z(e) || !Z(e.metadata)) return;
        const t = {
          description: ne(e.metadata.description),
          version: ne(e.metadata.version),
          pluginRoot: ne(e.metadata.pluginRoot)
        };
        return void 0 !== t.description || void 0 !== t.version || void 0 !== t.pluginRoot ? t : void 0;
      }
      function ae(e) {
        if (!Z(e)) return;
        const t = ne(e.name);
        if (void 0 === t || 0 === t.length) return;
        const r = ne(e.email);
        return {
          name: t,
          ...(void 0 !== r ? {
            email: r
          } : {})
        };
      }
      function ce(e) {
        if ("string" == typeof e || Z(e)) return e;
        if (Array.isArray(e)) {
          const t = e.filter(e => "string" == typeof e || Z(e));
          return t.length > 0 ? t : void 0;
        }
      }
      function le(e) {
        if ("string" == typeof e || Z(e)) return e;
      }
      function ue(e) {
        if (void 0 === e) return;
        const t = Y(e);
        return t.success ? t.data : void 0;
      }
      function de(e, t) {
        if (!Z(e)) return {
          skippedEntry: {
            index: t,
            error: `Plugin entry at index ${t} is not an object`
          }
        };
        const r = "string" == typeof (n = e.source) ? n : Z(n) ? "github" === n.source && "string" == typeof n.repo && n.repo.length > 0 ? {
          source: "github",
          repo: n.repo,
          ref: ne(n.ref),
          sha: ne(n.sha)
        } : ("url" === n.source || void 0 === n.source) && "string" == typeof n.url && n.url.length > 0 ? {
          source: "url",
          url: n.url,
          ref: ne(n.ref),
          sha: ne(n.sha)
        } : "git-subdir" === n.source && "string" == typeof n.url && n.url.length > 0 && "string" == typeof n.path && n.path.length > 0 ? {
          source: "git-subdir",
          url: n.url,
          path: n.path,
          ref: ne(n.ref),
          sha: ne(n.sha)
        } : "string" == typeof n.repo && n.repo.length > 0 ? {
          source: "github",
          repo: n.repo,
          ref: ne(n.ref),
          sha: ne(n.sha)
        } : void 0 : void 0;
        var n;
        if (void 0 === r) {
          const r = ne(e.name);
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
        const s = ("string" == typeof e.name ? ee(e.name) : "") || function (e) {
          if ("string" == typeof e) {
            const t = ee((0, I.basename)(e));
            return t.length > 0 ? t : void 0;
          }
          if ("github" === e.source) {
            const t = ee(e.repo.split("/").at(-1) ?? "");
            return t.length > 0 ? t : void 0;
          }
          if ("git-subdir" === e.source) {
            const t = ee((0, I.basename)(e.path));
            return t.length > 0 ? t : void 0;
          }
          let t = e.url;
          try {
            t = new URL(e.url).pathname;
          } catch {}
          for (; t.endsWith("/");) t = t.slice(0, -1);
          t.toLowerCase().endsWith(".git") && (t = t.slice(0, -4));
          const r = ee((0, I.basename)(t));
          return r.length > 0 ? r : void 0;
        }(r);
        if (void 0 === s) return {
          skippedEntry: {
            index: t,
            error: `Plugin entry at index ${t} has no usable name`
          }
        };
        const o = c.safeParse(e.capabilities);
        if (void 0 !== e.capabilities && !o.success) return {
          skippedEntry: {
            index: t,
            name: s,
            error: `Plugin entry at index ${t} has invalid capabilities: ${o.error.issues.map(e => `${e.path.join(".")}: ${e.message}`).join(", ")}`
          }
        };
        const i = o.success ? o.data : void 0,
          a = function (e) {
            const t = G.safeParse(e);
            if (t.success && (void 0 !== t.data.cursor || void 0 !== t.data.sand)) return t.data;
          }(e.minClientVersions);
        return {
          entry: {
            name: s,
            displayName: ne(e.displayName),
            source: r,
            description: ne(e.description),
            version: ne(e.version),
            author: ae(e.author),
            publisher: ne(e.publisher),
            homepage: ne(e.homepage),
            repository: ne(e.repository),
            license: ne(e.license),
            keywords: se(e.keywords),
            logo: ne(e.logo),
            category: ne(e.category),
            tags: se(e.tags),
            strict: "boolean" != typeof e.strict || e.strict,
            commands: oe(e.commands),
            agents: oe(e.agents),
            skills: oe(e.skills),
            rules: oe(e.rules),
            hooks: le(e.hooks),
            variables: ue(e.variables),
            mcpServers: ce(e.mcpServers),
            ...(void 0 !== i && {
              capabilities: i
            }),
            ...(void 0 !== a && {
              minClientVersions: a
            })
          }
        };
      }
      function pe(e, t = {}) {
        if (e.length > J) return {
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
        if (!Z(r)) return {
          success: !1,
          error: "Invalid marketplace manifest: expected a JSON object"
        };
        const n = [],
          s = [],
          o = new Set();
        return (Array.isArray(r.plugins) ? r.plugins : []).forEach((e, t) => {
          const r = de(e, t);
          "skippedEntry" in r ? s.push(r.skippedEntry) : o.has(r.entry.name) ? s.push({
            index: t,
            name: r.entry.name,
            error: `Duplicate plugin name "${r.entry.name}" at index ${t}`
          }) : (o.add(r.entry.name), n.push(r.entry));
        }), {
          success: !0,
          data: {
            name: te(r, t),
            owner: re(r),
            description: ne(r.description),
            plugins: n,
            metadata: ie(r),
            skippedPluginEntries: s
          }
        };
      }
      function me(e) {
        if (e.length > J) return {
          success: !1,
          error: "Manifest exceeds maximum size of 10485760 bytes"
        };
        let t;
        try {
          t = JSON.parse(e);
        } catch (e) {
          return {
            success: !1,
            error: `Invalid JSON: ${e instanceof Error ? e.message : "Unknown error"}`
          };
        }
        const r = M(A(t)),
          n = X.safeParse(t);
        return n.success ? {
          success: !0,
          data: n.data,
          ...("unsupported" === r.kind && {
            unrecognizedSchemaId: r.id
          })
        } : {
          success: !1,
          error: `Invalid plugin manifest: ${n.error.errors.map(e => `${e.path.join(".")}: ${e.message}`).join(", ")}`,
          details: n.error
        };
      }
      function he(e, t) {
        if ("string" != typeof e) return null;
        let r = e;
        if (r.startsWith("./") && (r = r.slice(2)), void 0 !== t) {
          let e = t;
          e.startsWith("./") && (e = e.slice(2)), e.endsWith("/") && (e = e.slice(0, -1)), r = `${e}/${r}`;
        }
        return r || ".";
      }
      function fe({
        logo: e,
        owner: t,
        repo: r,
        ref: n,
        basePath: s
      }) {
        if (void 0 === e) return;
        if (e.startsWith("http://") || e.startsWith("https://")) return e;
        let o = e;
        return o.startsWith("./") && (o = o.slice(2)), s && (o = `${s}/${o}`), `https://raw.githubusercontent.com/${t}/${r}/${n}/${o}`;
      }
      function ge(e) {
        return !e.includes("..") && !(0, I.isAbsolute)(e) && !e.includes("://");
      }
      function ye(...e) {
        for (const t of e) if (t.displayName) return t.displayName;
        for (const t of e) if (t.name) return t.name;
        return "";
      }
      new x.Ajv({
        allErrors: !0,
        strict: !1,
        validateSchema: !0
      });
      var we = r(49137),
        ve = r(51455),
        _e = r(40283);
      const be = /\$\{(?:env:([A-Za-z_][A-Za-z0-9_]*)|([^:}]+)(?::-([^}]*))?)\}/g;
      function Se(e, t) {
        return ke(e, "function" == typeof t ? t : function (e) {
          const t = new Map(Object.entries(e).map(([e, t]) => [e.toLowerCase(), t]));
          return r => e[r] ?? t.get(r.toLowerCase());
        }(t));
      }
      function ke(e, t) {
        if ("string" == typeof e) return e.replace(be, (e, r, n, s) => {
          if (void 0 !== r) return t(r) ?? e;
          const o = t(n);
          return void 0 !== o ? o : void 0 !== s ? s : e;
        });
        if (Array.isArray(e)) return e.map(e => ke(e, t));
        if (null !== e && "object" == typeof e) {
          const r = {};
          for (const [n, s] of Object.entries(e)) r[n] = ke(s, t);
          return r;
        }
        return e;
      }
      function xe(e, t) {
        return e.replace(/\$\{CLAUDE_PLUGIN_ROOT\}/g, () => t).replace(/\$\{CURSOR_PLUGIN_ROOT\}/g, () => t);
      }
      const Ee = [".mcp.json", "mcp.json"],
        Ie = new Set(["author", "owner", "source", "metadata"].map(e => e.toLowerCase()));
      function Te(e, t) {
        if (!function (e) {
          return Ie.has(e.toLowerCase());
        }(e)) return !1;
        if ("object" != typeof t || null === t) return !1;
        const r = t;
        switch (e.toLowerCase()) {
          case "author":
          case "owner":
            return "string" == typeof r.name;
          case "source":
            return "string" == typeof r.source || "string" == typeof r.repo || "string" == typeof r.path || "string" == typeof r.ref || "string" == typeof r.sha;
          case "metadata":
            return "string" == typeof r.description || "string" == typeof r.version || "string" == typeof r.pluginRoot;
          default:
            return !1;
        }
      }
      function Ce(e) {
        return "object" == typeof e && null !== e && ("command" in e || "url" in e);
      }
      function Pe(e) {
        const t = void 0 !== e && e.length > 0 ? e.replace(/\/+$/, "") : void 0;
        return Ee.map(e => void 0 !== t ? `${t}/${e}` : e);
      }
      function Ae(e, t, r) {
        if (!e.mcpServers) return e;
        const n = {};
        for (const [r, s] of Object.entries(e.mcpServers)) {
          const e = {
            ...s
          };
          if ("string" == typeof s.command && (e.command = xe(s.command, t)), Array.isArray(s.args) && (e.args = s.args.map(e => "string" == typeof e ? xe(e, t) : e)), s.env && "object" == typeof s.env) {
            const r = {};
            for (const [e, n] of Object.entries(s.env)) r[e] = "string" == typeof n ? xe(n, t) : n;
            e.env = r;
          }
          "string" == typeof s.cwd && (e.cwd = xe(s.cwd, t)), n[r] = e;
        }
        return function (e, t) {
          const r = t?.cloudAgentEnvLookup,
            n = t?.configuredVariables;
          if (void 0 !== r) return Se(e, r);
          const s = new Map(Object.keys(n ?? {}).map(e => [e.toLowerCase(), e]));
          return Se(e, e => {
            const t = process.env[e];
            if (void 0 !== t) return t;
            const r = void 0 !== n && Object.hasOwn(n, e) ? e : s.get(e.toLowerCase()),
              o = void 0 !== r ? n?.[r] : void 0;
            return null != o ? "string" == typeof o ? o : String(o) : void 0;
          });
        }({
          ...e,
          mcpServers: n
        }, r);
      }
      function Re(e, t, r) {
        try {
          const n = (0, _e.qg)(e),
            o = A(n);
          if (void 0 !== o) {
            const e = r?.log ?? s;
            "unsupported" === M(o).kind ? e.log("debug", `mcp.json declares an unrecognized $schema, loading anyway: ${o}`) : function (e, t) {
              if (void 0 === e || void 0 === t) return !1;
              const r = R(e),
                n = R(t);
              return void 0 !== r && void 0 !== n && r !== n;
            }(r?.pluginSchemaId, o) && e.log("debug", `mcp.json $schema ${o} disagrees with plugin.json $schema ${r?.pluginSchemaId}, loading anyway`);
          }
          const a = i.safeParse(n),
            c = !0 === r?.skipExpansion;
          if (a.success && a.data.mcpServers && Object.keys(a.data.mcpServers).length > 0) return c ? a.data : Ae(a.data, t, r);
          const l = {};
          for (const [e, t] of Object.entries(n)) "mcpServers" !== e && !Te(e, t) && Ce(t) && (l[e] = t);
          if (Object.keys(l).length > 0) {
            const e = i.safeParse({
              mcpServers: l
            });
            if (e.success) return c ? e.data : Ae(e.data, t, r);
          }
          return null;
        } catch {
          return null;
        }
      }
      function Me(e, t, r) {
        for (const [n, s] of Object.entries(t)) e.mcpServers[n] = s, e.mcpServerSourcePaths[n] = r;
      }
      async function Je(e, t, r = {}) {
        const n = r.toSourcePath ?? (e => e),
          s = r.installPathForExpansion ?? "",
          o = {
            mcpServers: {},
            mcpServerSourcePaths: {}
          },
          i = async e => {
            const i = e.replace(/^\.\//, "");
            if (!ge(i)) return;
            const a = await t(i);
            if (null === a) return;
            const c = Re(a, s, r.parserOptions);
            c?.mcpServers && Object.keys(c.mcpServers).length > 0 && Me(o, c.mcpServers, n(i));
          },
          a = e => {
            const t = Re(JSON.stringify(e), s, r.parserOptions);
            t?.mcpServers && Object.keys(t.mcpServers).length > 0 && Me(o, t.mcpServers, r.manifestSourcePath ?? "manifest");
          };
        if ("string" == typeof e) await i(e);else if (Array.isArray(e)) for (const t of e) "string" == typeof t ? await i(t) : "object" == typeof t && null !== t && a(t);else "object" == typeof e && null !== e && a(e);
        return o;
      }
      async function Oe(e, t, r, n = {}) {
        const s = n.toSourcePath ?? (e => e),
          o = n.installPathForExpansion ?? "",
          i = n.fallbackFileNames ?? Ee,
          a = n.manifestPrecedence ?? "override",
          c = {},
          l = {};
        for (const t of i) {
          const r = await e(t);
          if (null === r) continue;
          const i = Re(r, o, n.parserOptions);
          if (i?.mcpServers) for (const [e, r] of Object.entries(i.mcpServers)) void 0 === c[e] && (c[e] = r, l[e] = s(t));
        }
        if (void 0 !== t) {
          const i = await Je(t, e, {
            toSourcePath: s,
            manifestSourcePath: r,
            installPathForExpansion: o,
            parserOptions: n.parserOptions
          });
          for (const [e, t] of Object.entries(i.mcpServers)) "fill" === a && void 0 !== c[e] || (c[e] = t, l[e] = i.mcpServerSourcePaths[e]);
        }
        return 0 === Object.keys(c).length ? null : {
          mcpServers: c,
          ...(Object.keys(l).length > 0 && {
            mcpServerSourcePaths: l
          })
        };
      }
      function Be(e, t, r, n, s, o) {
        const i = [],
          a = e.mcpServers;
        if (!a) return i;
        for (const [e, c] of Object.entries(a)) {
          const a = c,
            l = `plugin-${n}-${e}`,
            u = e;
          a.url ? i.push({
            identifier: l,
            name: u,
            marketplace: t,
            marketplaceId: r,
            pluginName: n,
            pluginId: s,
            pluginSource: o,
            type: "streamableHttp",
            url: a.url,
            headers: a.headers,
            auth: a.auth,
            tls: a.tls,
            enabledTools: a.enabledTools,
            placement: a.placement,
            projectManaged: !1,
            pluginManaged: !0
          }) : a.command && i.push({
            identifier: l,
            name: u,
            marketplace: t,
            marketplaceId: r,
            pluginName: n,
            pluginId: s,
            pluginSource: o,
            type: "stdio",
            command: a.command,
            args: a.args ?? [],
            env: a.env ?? {},
            cwd: a.cwd,
            envFile: a.envFile,
            enabledTools: a.enabledTools,
            projectManaged: !1,
            pluginManaged: !0
          });
        }
        return i;
      }
      var De = r(57075),
        qe = r(46466),
        Ne = r(38522),
        Fe = r(90066),
        Ue = r(24434),
        Le = r(79896),
        $e = r(78474);
      const je = require("node:string_decoder");
      var Ge = r(73024),
        ze = r(16928),
        We = r(42613),
        He = r(20181),
        Ke = r(43106),
        Ve = r.t(Ke, 2);
      const Ye = require("node:assert");