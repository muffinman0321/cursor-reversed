class l1 {
        constructor(e = {}) {
          this.options = e, this.toolsByName = new Map(), this.staticToolNames = new Set(), this.descriptionProps = {
            allTools: {}
          }, this.cachedMcpDescriptors = new Map();
        }
        listsFirstInCatalog() {
          return void 0 !== this.options.firstPartyCatalog;
        }
        getExternalCatalogOptions() {
          return this.options.externalCatalog;
        }
        replaceTools({
          dynamicTools: e,
          allTools: t
        }) {
          const r = new Map();
          for (const t of e) r.set(t.name, t);
          let n = new Set();
          if (this.usesDirectToolRecovery()) {
            const r = new Set(e);
            n = new Set(t.filter(e => !r.has(e)).map(e => e.name));
          }
          const o = mY(t),
            s = c1([...r.values()].sort((e, t) => e.name.localeCompare(t.name)), o, this.options.firstPartyCatalog?.useInstructions),
            i = new Map();
          void 0 !== s && i.set("", s), this.toolsByName = r, this.staticToolNames = n, this.descriptionProps = o, this.cachedMcpDescriptors = i;
        }
        isEmpty() {
          return 0 === this.toolsByName.size;
        }
        getTool(e) {
          return this.toolsByName.get(e);
        }
        isStaticTool(e) {
          return this.staticToolNames.has(e);
        }
        usesDirectToolRecovery() {
          return !0 === this.options.directToolRecoveryEnabled;
        }
        getTools() {
          return [...this.toolsByName.values()].sort((e, t) => e.name.localeCompare(t.name));
        }
        getToolNames() {
          return this.getTools().map(e => e.name);
        }
        getDescriptionProps() {
          return this.descriptionProps;
        }
        getMcpDescriptor(e) {
          const t = void 0 === e ? "" : `${e.discoveryToolName}\0${e.invocationToolName}`,
            r = this.cachedMcpDescriptors.get(t);
          if (void 0 !== r) return r;
          const n = c1(this.getTools(), this.descriptionProps, this.options.firstPartyCatalog?.useInstructions);
          return void 0 !== n && this.cachedMcpDescriptors.set(t, n), n;
        }
      }
      function c1(e, t, r) {
        if (0 === e.length) return;
        const n = e.map(e => {
          const r = e.parameters.jsonSchema;
          return new yC.E$({
            toolName: e.name,
            description: i1(e, t),
            ...(void 0 !== r ? {
              inputSchema: M.Value.fromJson(r)
            } : {})
          });
        });
        return new yC.UC({
          serverIdentifier: GW.jnL,
          serverName: GW.jnL,
          serverUseInstructions: a1(e, r),
          tools: n
        });
      }
      function u1(e) {
        return e === GW.jnL;
      }
      function d1(e) {
        let t = e;
        if ("string" == typeof e) try {
          t = JSON.parse(e);
        } catch {
          return;
        }
        if (null === t || "object" != typeof t || Array.isArray(t)) return;
        const r = "namespace" in t ? t.namespace : void 0,
          n = "server" in t ? t.server : void 0,
          o = "toolName" in t ? t.toolName : void 0,
          s = r ?? n;
        return {
          namespace: "string" == typeof s ? s : void 0,
          toolName: "string" == typeof o ? o : void 0,
          arguments: "arguments" in t ? t.arguments : void 0
        };
      }
      function p1(e) {
        if ("string" != typeof e) return e;
        try {
          return JSON.parse(e);
        } catch {
          return;
        }
      }
      const h1 = "Grok Bot's tailnet service isn't available right now, so it couldn't reach this server. This is on Grok Bot's side. Try again in a few minutes.",
        m1 = "Grok Bot couldn't reach your tailnet because your Tailscale connection isn't ready. Open the Tailscale plugin in Grok Bot to reconnect, then try again.",
        f1 = new Map([["egress_unconfigured", h1], ["egress_connect_unconfigured", h1], ["signing_unconfigured", h1], ["egress_unreachable", h1], ["egress_invalid_response", h1], ["egress_credentials_rejected", h1], ["egress_refused", h1], ["tailnet_changed", "Grok Bot couldn't reach this server because the tailnet connected in the Tailscale plugin changed. Open the Tailscale plugin to check which tailnet is connected."], ["host_not_allowed", "Your tailnet didn't let Grok Bot reach this server. Check that your tailnet's access rules allow the Grok Bot device to reach this host and port."], ["host_unreachable", "Grok Bot reached your tailnet, but this server didn't answer. Check that it's running and listening on this port."]]),
        g1 = new Set(["This MCP server is on a private Tailscale network, which Grok Bot can't reach yet. To use it now, expose it with Tailscale Funnel.", "This MCP server is on a private Tailscale network. Connect your tailnet from the Tailscale plugin in Grok Bot, then try again.", "Grok Bot reaches this server through your connected tailnet from your chats. It can't be checked from here.", "This server is on your tailnet. Grok Bot only uses your tailnet for messages you send it, and this turn didn't start from one of your messages, so it can't reach this server now.", m1, ...f1.values()]);
      class y1 {
        static FOLD_CASE = 1;
        static LITERAL = 2;
        static CLASS_NL = 4;
        static DOT_NL = 8;
        static ONE_LINE = 16;
        static NON_GREEDY = 32;
        static PERL_X = 64;
        static UNICODE_GROUPS = 128;
        static WAS_DOLLAR = 256;
        static MATCH_NL = y1.CLASS_NL | y1.DOT_NL;
        static PERL = y1.CLASS_NL | y1.ONE_LINE | y1.PERL_X | y1.UNICODE_GROUPS;
        static POSIX = 0;
        static UNANCHORED = 0;
        static ANCHOR_START = 1;
        static ANCHOR_BOTH = 2;
      }
      class v1 {
        static CODES = new Map([["", 7], ["\b", 8], ["\t", 9], ["\n", 10], ["\v", 11], ["\f", 12], ["\r", 13], [" ", 32], ['"', 34], ["$", 36], ["&", 38], ["(", 40], [")", 41], ["*", 42], ["+", 43], ["-", 45], [".", 46], ["0", 48], ["1", 49], ["2", 50], ["3", 51], ["4", 52], ["5", 53], ["6", 54], ["7", 55], ["8", 56], ["9", 57], [":", 58], ["<", 60], [">", 62], ["?", 63], ["A", 65], ["B", 66], ["C", 67], ["F", 70], ["P", 80], ["Q", 81], ["U", 85], ["Z", 90], ["[", 91], ["\\", 92], ["]", 93], ["^", 94], ["_", 95], ["a", 97], ["b", 98], ["f", 102], ["i", 105], ["m", 109], ["n", 110], ["r", 114], ["s", 115], ["t", 116], ["v", 118], ["x", 120], ["z", 122], ["{", 123], ["|", 124], ["}", 125]]);
        static toUpperCase(e) {
          const t = String.fromCodePoint(e).toUpperCase();
          if (t.length > 1) return e;
          const r = String.fromCodePoint(t.codePointAt(0)).toLowerCase();
          return r.length > 1 || r.codePointAt(0) !== e ? e : t.codePointAt(0);
        }
        static toLowerCase(e) {
          const t = String.fromCodePoint(e).toLowerCase();
          if (t.length > 1) return e;
          const r = String.fromCodePoint(t.codePointAt(0)).toUpperCase();
          return r.length > 1 || r.codePointAt(0) !== e ? e : t.codePointAt(0);
        }
      }
      class w1 {
        SIZE = 3;
        constructor(e) {
          this.data = e;
        }
        getLo(e) {
          return this.data[e * this.SIZE];
        }
        getHi(e) {
          return this.data[e * this.SIZE + 1];
        }
        getStride(e) {
          return this.data[e * this.SIZE + 2];
        }
        get(e) {
          const t = e * this.SIZE;
          return [this.data[t], this.data[t + 1], this.data[t + 2]];
        }
        get length() {
          return this.data.length / this.SIZE;
        }
      }