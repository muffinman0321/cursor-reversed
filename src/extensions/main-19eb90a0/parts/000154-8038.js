8038(e, t, r) {
      "use strict";

      r.d(t, {
        Nh: () => Zt,
        O4: () => E
      });
      var n = r(61165),
        s = r(78880);
      const o = "2025-11-25",
        i = [o, "2025-06-18", "2025-03-26", "2024-11-05", "2024-10-07"],
        a = "io.modelcontextprotocol/related-task",
        c = "2.0",
        l = n.Ie(e => null !== e && ("object" == typeof e || "function" == typeof e)),
        u = n.KC([n.Yj(), n.ai().int()]),
        d = n.Yj(),
        p = (n._H({
          ttl: n.KC([n.ai(), n.ch()]).optional(),
          pollInterval: n.ai().optional()
        }), n.Ik({
          ttl: n.ai().optional()
        })),
        m = n.Ik({
          taskId: n.Yj()
        }),
        h = n._H({
          progressToken: u.optional(),
          [a]: m.optional()
        }),
        f = n.Ik({
          _meta: h.optional()
        }),
        g = f.extend({
          task: p.optional()
        }),
        y = n.Ik({
          method: n.Yj(),
          params: f.loose().optional()
        }),
        w = n.Ik({
          _meta: h.optional()
        }),
        v = n.Ik({
          method: n.Yj(),
          params: w.loose().optional()
        }),
        _ = n._H({
          _meta: h.optional()
        }),
        b = n.KC([n.Yj(), n.ai().int()]),
        S = n.Ik({
          jsonrpc: n.eu(c),
          id: b,
          ...y.shape
        }).strict(),
        k = n.Ik({
          jsonrpc: n.eu(c),
          ...v.shape
        }).strict(),
        I = n.Ik({
          jsonrpc: n.eu(c),
          id: b,
          result: _
        }).strict(),
        x = e => I.safeParse(e).success;
      var E;
      !function (e) {
        e[e.ConnectionClosed = -32e3] = "ConnectionClosed", e[e.RequestTimeout = -32001] = "RequestTimeout", e[e.ParseError = -32700] = "ParseError", e[e.InvalidRequest = -32600] = "InvalidRequest", e[e.MethodNotFound = -32601] = "MethodNotFound", e[e.InvalidParams = -32602] = "InvalidParams", e[e.InternalError = -32603] = "InternalError", e[e.UrlElicitationRequired = -32042] = "UrlElicitationRequired";
      }(E || (E = {}));
      const C = n.Ik({
          jsonrpc: n.eu(c),
          id: b.optional(),
          error: n.Ik({
            code: n.ai().int(),
            message: n.Yj(),
            data: n.L5().optional()
          })
        }).strict(),
        T = e => C.safeParse(e).success,
        P = n.KC([S, k, I, C]),
        A = (n.KC([I, C]), _.strict()),
        J = w.extend({
          requestId: b.optional(),
          reason: n.Yj().optional()
        }),
        R = v.extend({
          method: n.eu("notifications/cancelled"),
          params: J
        }),
        B = n.Ik({
          src: n.Yj(),
          mimeType: n.Yj().optional(),
          sizes: n.YO(n.Yj()).optional(),
          theme: n.k5(["light", "dark"]).optional()
        }),
        M = n.Ik({
          icons: n.YO(B).optional()
        }),
        q = n.Ik({
          name: n.Yj(),
          title: n.Yj().optional()
        }),
        O = q.extend({
          ...q.shape,
          ...M.shape,
          version: n.Yj(),
          websiteUrl: n.Yj().optional(),
          description: n.Yj().optional()
        }),
        D = n.E$(n.Ik({
          applyDefaults: n.zM().optional()
        }), n.g1(n.Yj(), n.L5())),
        N = n.vk(e => e && "object" == typeof e && !Array.isArray(e) && 0 === Object.keys(e).length ? {
          form: {}
        } : e, n.E$(n.Ik({
          form: D.optional(),
          url: l.optional()
        }), n.g1(n.Yj(), n.L5()).optional())),
        U = n._H({
          list: l.optional(),
          cancel: l.optional(),
          requests: n._H({
            sampling: n._H({
              createMessage: l.optional()
            }).optional(),
            elicitation: n._H({
              create: l.optional()
            }).optional()
          }).optional()
        }),
        F = n._H({
          list: l.optional(),
          cancel: l.optional(),
          requests: n._H({
            tools: n._H({
              call: l.optional()
            }).optional()
          }).optional()
        }),
        $ = n.Ik({
          experimental: n.g1(n.Yj(), l).optional(),
          sampling: n.Ik({
            context: l.optional(),
            tools: l.optional()
          }).optional(),
          elicitation: N.optional(),
          roots: n.Ik({
            listChanged: n.zM().optional()
          }).optional(),
          tasks: U.optional()
        }),
        L = f.extend({
          protocolVersion: n.Yj(),
          capabilities: $,
          clientInfo: O
        }),
        j = y.extend({
          method: n.eu("initialize"),
          params: L
        }),
        G = n.Ik({
          experimental: n.g1(n.Yj(), l).optional(),
          logging: l.optional(),
          completions: l.optional(),
          prompts: n.Ik({
            listChanged: n.zM().optional()
          }).optional(),
          resources: n.Ik({
            subscribe: n.zM().optional(),
            listChanged: n.zM().optional()
          }).optional(),
          tools: n.Ik({
            listChanged: n.zM().optional()
          }).optional(),
          tasks: F.optional()
        }),
        z = _.extend({
          protocolVersion: n.Yj(),
          capabilities: G,
          serverInfo: O,
          instructions: n.Yj().optional()
        }),
        H = v.extend({
          method: n.eu("notifications/initialized"),
          params: w.optional()
        }),
        W = y.extend({
          method: n.eu("ping"),
          params: f.optional()
        }),
        K = n.Ik({
          progress: n.ai(),
          total: n.lq(n.ai()),
          message: n.lq(n.Yj())
        }),
        V = n.Ik({
          ...w.shape,
          ...K.shape,
          progressToken: u
        }),
        Y = v.extend({
          method: n.eu("notifications/progress"),
          params: V
        }),
        Z = f.extend({
          cursor: d.optional()
        }),
        Q = y.extend({
          params: Z.optional()
        }),
        X = _.extend({
          nextCursor: d.optional()
        }),
        ee = n.k5(["working", "input_required", "completed", "failed", "cancelled"]),
        te = n.Ik({
          taskId: n.Yj(),
          status: ee,
          ttl: n.KC([n.ai(), n.ch()]),
          createdAt: n.Yj(),
          lastUpdatedAt: n.Yj(),
          pollInterval: n.lq(n.ai()),
          statusMessage: n.lq(n.Yj())
        }),
        re = _.extend({
          task: te
        }),
        ne = w.merge(te),
        se = v.extend({
          method: n.eu("notifications/tasks/status"),
          params: ne
        }),
        oe = y.extend({
          method: n.eu("tasks/get"),
          params: f.extend({
            taskId: n.Yj()
          })
        }),
        ie = _.merge(te),
        ae = y.extend({
          method: n.eu("tasks/result"),
          params: f.extend({
            taskId: n.Yj()
          })
        }),
        ce = (_.loose(), Q.extend({
          method: n.eu("tasks/list")
        })),
        le = X.extend({
          tasks: n.YO(te)
        }),
        ue = y.extend({
          method: n.eu("tasks/cancel"),
          params: f.extend({
            taskId: n.Yj()
          })
        }),
        de = _.merge(te),
        pe = n.Ik({
          uri: n.Yj(),
          mimeType: n.lq(n.Yj()),
          _meta: n.g1(n.Yj(), n.L5()).optional()
        }),
        me = pe.extend({
          text: n.Yj()
        }),
        he = n.Yj().refine(e => {
          try {
            return atob(e), !0;
          } catch {
            return !1;
          }
        }, {
          message: "Invalid Base64 string"
        }),
        fe = pe.extend({
          blob: he
        }),
        ge = n.k5(["user", "assistant"]),
        ye = n.Ik({
          audience: n.YO(ge).optional(),
          priority: n.ai().min(0).max(1).optional(),
          lastModified: s.w$({
            offset: !0
          }).optional()
        }),
        we = n.Ik({
          ...q.shape,
          ...M.shape,
          uri: n.Yj(),
          description: n.lq(n.Yj()),
          mimeType: n.lq(n.Yj()),
          annotations: ye.optional(),
          _meta: n.lq(n._H({}))
        }),
        ve = n.Ik({
          ...q.shape,
          ...M.shape,
          uriTemplate: n.Yj(),
          description: n.lq(n.Yj()),
          mimeType: n.lq(n.Yj()),
          annotations: ye.optional(),
          _meta: n.lq(n._H({}))
        }),
        _e = Q.extend({
          method: n.eu("resources/list")
        }),
        be = X.extend({
          resources: n.YO(we)
        }),
        Se = Q.extend({
          method: n.eu("resources/templates/list")
        }),
        ke = X.extend({
          resourceTemplates: n.YO(ve)
        }),
        Ie = f.extend({
          uri: n.Yj()
        }),
        xe = Ie,
        Ee = y.extend({
          method: n.eu("resources/read"),
          params: xe
        }),
        Ce = _.extend({
          contents: n.YO(n.KC([me, fe]))
        }),
        Te = v.extend({
          method: n.eu("notifications/resources/list_changed"),
          params: w.optional()
        }),
        Pe = Ie,
        Ae = y.extend({
          method: n.eu("resources/subscribe"),
          params: Pe
        }),
        Je = Ie,
        Re = y.extend({
          method: n.eu("resources/unsubscribe"),
          params: Je
        }),
        Be = w.extend({
          uri: n.Yj()
        }),
        Me = v.extend({
          method: n.eu("notifications/resources/updated"),
          params: Be
        }),
        qe = n.Ik({
          name: n.Yj(),
          description: n.lq(n.Yj()),
          required: n.lq(n.zM())
        }),
        Oe = n.Ik({
          ...q.shape,
          ...M.shape,
          description: n.lq(n.Yj()),
          arguments: n.lq(n.YO(qe)),
          _meta: n.lq(n._H({}))
        }),
        De = Q.extend({
          method: n.eu("prompts/list")
        }),
        Ne = X.extend({
          prompts: n.YO(Oe)
        }),
        Ue = f.extend({
          name: n.Yj(),
          arguments: n.g1(n.Yj(), n.Yj()).optional()
        }),
        Fe = y.extend({
          method: n.eu("prompts/get"),
          params: Ue
        }),
        $e = n.Ik({
          type: n.eu("text"),
          text: n.Yj(),
          annotations: ye.optional(),
          _meta: n.g1(n.Yj(), n.L5()).optional()
        }),
        Le = n.Ik({
          type: n.eu("image"),
          data: he,
          mimeType: n.Yj(),
          annotations: ye.optional(),
          _meta: n.g1(n.Yj(), n.L5()).optional()
        }),
        je = n.Ik({
          type: n.eu("audio"),
          data: he,
          mimeType: n.Yj(),
          annotations: ye.optional(),
          _meta: n.g1(n.Yj(), n.L5()).optional()
        }),
        Ge = n.Ik({
          type: n.eu("tool_use"),
          name: n.Yj(),
          id: n.Yj(),
          input: n.g1(n.Yj(), n.L5()),
          _meta: n.g1(n.Yj(), n.L5()).optional()
        }),
        ze = n.Ik({
          type: n.eu("resource"),
          resource: n.KC([me, fe]),
          annotations: ye.optional(),
          _meta: n.g1(n.Yj(), n.L5()).optional()
        }),
        He = we.extend({
          type: n.eu("resource_link")
        }),
        We = n.KC([$e, Le, je, He, ze]),
        Ke = n.Ik({
          role: ge,
          content: We
        }),
        Ve = _.extend({
          description: n.Yj().optional(),
          messages: n.YO(Ke)
        }),
        Ye = v.extend({
          method: n.eu("notifications/prompts/list_changed"),
          params: w.optional()
        }),
        Ze = n.Ik({
          title: n.Yj().optional(),
          readOnlyHint: n.zM().optional(),
          destructiveHint: n.zM().optional(),
          idempotentHint: n.zM().optional(),
          openWorldHint: n.zM().optional()
        }),
        Qe = n.Ik({
          taskSupport: n.k5(["required", "optional", "forbidden"]).optional()
        }),
        Xe = n.Ik({
          ...q.shape,
          ...M.shape,
          description: n.Yj().optional(),
          inputSchema: n.Ik({
            type: n.eu("object"),
            properties: n.g1(n.Yj(), l).optional(),
            required: n.YO(n.Yj()).optional()
          }).catchall(n.L5()),
          outputSchema: n.Ik({
            type: n.eu("object"),
            properties: n.g1(n.Yj(), l).optional(),
            required: n.YO(n.Yj()).optional()
          }).catchall(n.L5()).optional(),
          annotations: Ze.optional(),
          execution: Qe.optional(),
          _meta: n.g1(n.Yj(), n.L5()).optional()
        }),
        et = Q.extend({
          method: n.eu("tools/list")
        }),
        tt = X.extend({
          tools: n.YO(Xe)
        }),
        rt = _.extend({
          content: n.YO(We).default([]),
          structuredContent: n.g1(n.Yj(), n.L5()).optional(),
          isError: n.zM().optional()
        }),
        nt = (rt.or(_.extend({
          toolResult: n.L5()
        })), g.extend({
          name: n.Yj(),
          arguments: n.g1(n.Yj(), n.L5()).optional()
        })),
        st = y.extend({
          method: n.eu("tools/call"),
          params: nt
        }),
        ot = v.extend({
          method: n.eu("notifications/tools/list_changed"),
          params: w.optional()
        }),
        it = n.Ik({
          autoRefresh: n.zM().default(!0),
          debounceMs: n.ai().int().nonnegative().default(300)
        }),
        at = n.k5(["debug", "info", "notice", "warning", "error", "critical", "alert", "emergency"]),
        ct = f.extend({
          level: at
        }),
        lt = y.extend({
          method: n.eu("logging/setLevel"),
          params: ct
        }),
        ut = w.extend({
          level: at,
          logger: n.Yj().optional(),
          data: n.L5()
        }),
        dt = v.extend({
          method: n.eu("notifications/message"),
          params: ut
        }),
        pt = n.Ik({
          name: n.Yj().optional()
        }),
        mt = n.Ik({
          hints: n.YO(pt).optional(),
          costPriority: n.ai().min(0).max(1).optional(),
          speedPriority: n.ai().min(0).max(1).optional(),
          intelligencePriority: n.ai().min(0).max(1).optional()
        }),
        ht = n.Ik({
          mode: n.k5(["auto", "required", "none"]).optional()
        }),
        ft = n.Ik({
          type: n.eu("tool_result"),
          toolUseId: n.Yj().describe("The unique identifier for the corresponding tool call."),
          content: n.YO(We).default([]),
          structuredContent: n.Ik({}).loose().optional(),
          isError: n.zM().optional(),
          _meta: n.g1(n.Yj(), n.L5()).optional()
        }),
        gt = n.gM("type", [$e, Le, je]),
        yt = n.gM("type", [$e, Le, je, Ge, ft]),
        wt = n.Ik({
          role: ge,
          content: n.KC([yt, n.YO(yt)]),
          _meta: n.g1(n.Yj(), n.L5()).optional()
        }),
        vt = g.extend({
          messages: n.YO(wt),
          modelPreferences: mt.optional(),
          systemPrompt: n.Yj().optional(),
          includeContext: n.k5(["none", "thisServer", "allServers"]).optional(),
          temperature: n.ai().optional(),
          maxTokens: n.ai().int(),
          stopSequences: n.YO(n.Yj()).optional(),
          metadata: l.optional(),
          tools: n.YO(Xe).optional(),
          toolChoice: ht.optional()
        }),
        _t = y.extend({
          method: n.eu("sampling/createMessage"),
          params: vt
        }),
        bt = _.extend({
          model: n.Yj(),
          stopReason: n.lq(n.k5(["endTurn", "stopSequence", "maxTokens"]).or(n.Yj())),
          role: ge,
          content: gt
        }),
        St = _.extend({
          model: n.Yj(),
          stopReason: n.lq(n.k5(["endTurn", "stopSequence", "maxTokens", "toolUse"]).or(n.Yj())),
          role: ge,
          content: n.KC([yt, n.YO(yt)])
        }),
        kt = n.Ik({
          type: n.eu("boolean"),
          title: n.Yj().optional(),
          description: n.Yj().optional(),
          default: n.zM().optional()
        }),
        It = n.Ik({
          type: n.eu("string"),
          title: n.Yj().optional(),
          description: n.Yj().optional(),
          minLength: n.ai().optional(),
          maxLength: n.ai().optional(),
          format: n.k5(["email", "uri", "date", "date-time"]).optional(),
          default: n.Yj().optional()
        }),
        xt = n.Ik({
          type: n.k5(["number", "integer"]),
          title: n.Yj().optional(),
          description: n.Yj().optional(),
          minimum: n.ai().optional(),
          maximum: n.ai().optional(),
          default: n.ai().optional()
        }),
        Et = n.Ik({
          type: n.eu("string"),
          title: n.Yj().optional(),
          description: n.Yj().optional(),
          enum: n.YO(n.Yj()),
          default: n.Yj().optional()
        }),
        Ct = n.Ik({
          type: n.eu("string"),
          title: n.Yj().optional(),
          description: n.Yj().optional(),
          oneOf: n.YO(n.Ik({
            const: n.Yj(),
            title: n.Yj()
          })),
          default: n.Yj().optional()
        }),
        Tt = n.Ik({
          type: n.eu("string"),
          title: n.Yj().optional(),
          description: n.Yj().optional(),
          enum: n.YO(n.Yj()),
          enumNames: n.YO(n.Yj()).optional(),
          default: n.Yj().optional()
        }),
        Pt = n.KC([Et, Ct]),
        At = n.Ik({
          type: n.eu("array"),
          title: n.Yj().optional(),
          description: n.Yj().optional(),
          minItems: n.ai().optional(),
          maxItems: n.ai().optional(),
          items: n.Ik({
            type: n.eu("string"),
            enum: n.YO(n.Yj())
          }),
          default: n.YO(n.Yj()).optional()
        }),
        Jt = n.Ik({
          type: n.eu("array"),
          title: n.Yj().optional(),
          description: n.Yj().optional(),
          minItems: n.ai().optional(),
          maxItems: n.ai().optional(),
          items: n.Ik({
            anyOf: n.YO(n.Ik({
              const: n.Yj(),
              title: n.Yj()
            }))
          }),
          default: n.YO(n.Yj()).optional()
        }),
        Rt = n.KC([At, Jt]),
        Bt = n.KC([Tt, Pt, Rt]),
        Mt = n.KC([Bt, kt, It, xt]),
        qt = g.extend({
          mode: n.eu("form").optional(),
          message: n.Yj(),
          requestedSchema: n.Ik({
            type: n.eu("object"),
            properties: n.g1(n.Yj(), Mt),
            required: n.YO(n.Yj()).optional()
          })
        }),
        Ot = g.extend({
          mode: n.eu("url"),
          message: n.Yj(),
          elicitationId: n.Yj(),
          url: n.Yj().url()
        }),
        Dt = n.KC([qt, Ot]),
        Nt = y.extend({
          method: n.eu("elicitation/create"),
          params: Dt
        }),
        Ut = w.extend({
          elicitationId: n.Yj()
        }),
        Ft = v.extend({
          method: n.eu("notifications/elicitation/complete"),
          params: Ut
        }),
        $t = _.extend({
          action: n.k5(["accept", "decline", "cancel"]),
          content: n.vk(e => null === e ? void 0 : e, n.g1(n.Yj(), n.KC([n.Yj(), n.ai(), n.zM(), n.YO(n.Yj())])).optional())
        }),
        Lt = n.Ik({
          type: n.eu("ref/resource"),
          uri: n.Yj()
        }),
        jt = n.Ik({
          type: n.eu("ref/prompt"),
          name: n.Yj()
        }),
        Gt = f.extend({
          ref: n.KC([jt, Lt]),
          argument: n.Ik({
            name: n.Yj(),
            value: n.Yj()
          }),
          context: n.Ik({
            arguments: n.g1(n.Yj(), n.Yj()).optional()
          }).optional()
        }),
        zt = y.extend({
          method: n.eu("completion/complete"),
          params: Gt
        });
      const Ht = _.extend({
          completion: n._H({
            values: n.YO(n.Yj()).max(100),
            total: n.lq(n.ai().int()),
            hasMore: n.lq(n.zM())
          })
        }),
        Wt = n.Ik({
          uri: n.Yj().startsWith("file://"),
          name: n.Yj().optional(),
          _meta: n.g1(n.Yj(), n.L5()).optional()
        }),
        Kt = y.extend({
          method: n.eu("roots/list"),
          params: f.optional()
        }),
        Vt = _.extend({
          roots: n.YO(Wt)
        }),
        Yt = v.extend({
          method: n.eu("notifications/roots/list_changed"),
          params: w.optional()
        });
      n.KC([W, j, zt, lt, Fe, De, _e, Se, Ee, Ae, Re, st, et, oe, ae, ce, ue]), n.KC([R, Y, H, Yt, se]), n.KC([A, bt, St, $t, Vt, ie, le, re]), n.KC([W, _t, Nt, Kt, oe, ae, ce, ue]), n.KC([R, Y, dt, Me, Te, ot, Ye, se, Ft]), n.KC([A, z, Ht, Ve, Ne, be, ke, Ce, rt, tt, ie, le, re]);
      class Zt extends Error {
        constructor(e, t, r) {
          super(`MCP error ${e}: ${t}`), this.code = e, this.data = r, this.name = "McpError";
        }
        static fromError(e, t, r) {
          if (e === E.UrlElicitationRequired && r) {
            const e = r;
            if (e.elicitations) return new Qt(e.elicitations, t);
          }
          return new Zt(e, t, r);
        }
      }
      class Qt extends Zt {
        constructor(e, t = `URL elicitation${e.length > 1 ? "s" : ""} required`) {
          super(E.UrlElicitationRequired, t, {
            elicitations: e
          });
        }
        get elicitations() {
          return this.data?.elicitations ?? [];
        }
      }
      r.d(t, ["$9", 0, Nt, "EV", 0, a, "GU", 0, Ht, "HM", 0, Ve, "Iu", 0, i, "K1", 0, bt, "LW", 0, T, "Mg", 0, re, "O$", 0, ke, "OR", 0, P, "Ql", 0, oe, "Rk", 0, z, "Sc", 0, ie, "Sq", 0, R, "TF", 0, rt, "WT", 0, tt, "Yu", 0, Ne, "_r", 0, Y, "a5", 0, le, "aE", 0, o, "bZ", 0, e => g.safeParse(e).success, "br", 0, Ye, "cv", 0, be, "eK", 0, e => j.safeParse(e).success, "fH", 0, ot, "gH", 0, de, "gd", 0, ue, "hh", 0, Te, "ig", 0, x, "ki", 0, se, "lg", 0, e => k.safeParse(e).success, "n_", 0, $t, "oQ", 0, ae, "tC", 0, W, "u9", 0, _t, "ve", 0, Ce, "vo", 0, e => S.safeParse(e).success, "wR", 0, A, "wU", 0, e => H.safeParse(e).success, "xI", 0, it, "zR", 0, ce]);
    },
    75261(e, t, r) {
      "use strict";

      r.d(t, {
        ss: () => u,
        YB: () => c
      });
      class n {
        diff(e, t, r = {}) {
          let n;
          "function" == typeof r ? (n = r, r = {}) : "callback" in r && (n = r.callback);
          const s = this.castInput(e, r),
            o = this.castInput(t, r),
            i = this.removeEmpty(this.tokenize(s, r)),
            a = this.removeEmpty(this.tokenize(o, r));
          return this.diffWithOptionsObj(i, a, r, n);
        }
        diffWithOptionsObj(e, t, r, n) {
          var s;
          const o = e => (e = this.postProcess(e, r), n ? void setTimeout((function () {
              n(e);
            }), 0) : e),
            i = t.length,
            a = e.length;
          let c = 1,
            l = i + a;
          null != r.maxEditLength && (l = Math.min(l, r.maxEditLength));
          const u = null !== (s = r.timeout) && void 0 !== s ? s : 1 / 0,
            d = Date.now() + u,
            p = [{
              oldPos: -1,
              lastComponent: void 0
            }];
          let m = this.extractCommon(p[0], t, e, 0, r);
          if (p[0].oldPos + 1 >= a && m + 1 >= i) return o(this.buildValues(p[0].lastComponent, t, e));
          let h = -1 / 0,
            f = 1 / 0;
          const g = () => {
            for (let n = Math.max(h, -c); n <= Math.min(f, c); n += 2) {
              let s;
              const c = p[n - 1],
                l = p[n + 1];
              c && (p[n - 1] = void 0);
              let u = !1;
              if (l) {
                const e = l.oldPos - n;
                u = l && 0 <= e && e < i;
              }
              const d = c && c.oldPos + 1 < a;
              if (u || d) {
                if (s = !d || u && c.oldPos < l.oldPos ? this.addToPath(l, !0, !1, 0, r) : this.addToPath(c, !1, !0, 1, r), m = this.extractCommon(s, t, e, n, r), s.oldPos + 1 >= a && m + 1 >= i) return o(this.buildValues(s.lastComponent, t, e)) || !0;
                p[n] = s, s.oldPos + 1 >= a && (f = Math.min(f, n - 1)), m + 1 >= i && (h = Math.max(h, n + 1));
              } else p[n] = void 0;
            }
            c++;
          };
          if (n) !function e() {
            setTimeout((function () {
              if (c > l || Date.now() > d) return n(void 0);
              g() || e();
            }), 0);
          }();else for (; c <= l && Date.now() <= d;) {
            const e = g();
            if (e) return e;
          }
        }
        addToPath(e, t, r, n, s) {
          const o = e.lastComponent;
          return o && !s.oneChangePerToken && o.added === t && o.removed === r ? {
            oldPos: e.oldPos + n,
            lastComponent: {
              count: o.count + 1,
              added: t,
              removed: r,
              previousComponent: o.previousComponent
            }
          } : {
            oldPos: e.oldPos + n,
            lastComponent: {
              count: 1,
              added: t,
              removed: r,
              previousComponent: o
            }
          };
        }
        extractCommon(e, t, r, n, s) {
          const o = t.length,
            i = r.length;
          let a = e.oldPos,
            c = a - n,
            l = 0;
          for (; c + 1 < o && a + 1 < i && this.equals(r[a + 1], t[c + 1], s);) c++, a++, l++, s.oneChangePerToken && (e.lastComponent = {
            count: 1,
            previousComponent: e.lastComponent,
            added: !1,
            removed: !1
          });
          return l && !s.oneChangePerToken && (e.lastComponent = {
            count: l,
            previousComponent: e.lastComponent,
            added: !1,
            removed: !1
          }), e.oldPos = a, c;
        }
        equals(e, t, r) {
          return r.comparator ? r.comparator(e, t) : e === t || !!r.ignoreCase && e.toLowerCase() === t.toLowerCase();
        }
        removeEmpty(e) {
          const t = [];
          for (let r = 0; r < e.length; r++) e[r] && t.push(e[r]);
          return t;
        }
        castInput(e, t) {
          return e;
        }
        tokenize(e, t) {
          return Array.from(e);
        }
        join(e) {
          return e.join("");
        }
        postProcess(e, t) {
          return e;
        }
        get useLongestToken() {
          return !1;
        }
        buildValues(e, t, r) {
          const n = [];
          let s;
          for (; e;) n.push(e), s = e.previousComponent, delete e.previousComponent, e = s;
          n.reverse();
          const o = n.length;
          let i = 0,
            a = 0,
            c = 0;
          for (; i < o; i++) {
            const e = n[i];
            if (e.removed) e.value = this.join(r.slice(c, c + e.count)), c += e.count;else {
              if (!e.added && this.useLongestToken) {
                let n = t.slice(a, a + e.count);
                n = n.map((function (e, t) {
                  const n = r[c + t];
                  return n.length > e.length ? n : e;
                })), e.value = this.join(n);
              } else e.value = this.join(t.slice(a, a + e.count));
              a += e.count, e.added || (c += e.count);
            }
          }
          return n;
        }
      }
      const s = new class extends n {
        constructor() {
          super(...arguments), this.tokenize = i;
        }
        equals(e, t, r) {
          return r.ignoreWhitespace ? (r.newlineIsToken && e.includes("\n") || (e = e.trim()), r.newlineIsToken && t.includes("\n") || (t = t.trim())) : r.ignoreNewlineAtEof && !r.newlineIsToken && (e.endsWith("\n") && (e = e.slice(0, -1)), t.endsWith("\n") && (t = t.slice(0, -1))), super.equals(e, t, r);
        }
      }();
      function o(e, t, r) {
        return s.diff(e, t, r);
      }
      function i(e, t) {
        t.stripTrailingCr && (e = e.replace(/\r\n/g, "\n"));
        const r = [],
          n = e.split(/(\n|\r\n)/);
        n[n.length - 1] || n.pop();
        for (let e = 0; e < n.length; e++) {
          const s = n[e];
          e % 2 && !t.newlineIsToken ? r[r.length - 1] += s : r.push(s);
        }
        return r;
      }
      const a = {
        includeIndex: !0,
        includeUnderline: !0,
        includeFileHeaders: !0
      };
      function c(e, t, r, n, s, i, a) {
        let c;
        c = a ? "function" == typeof a ? {
          callback: a
        } : a : {}, void 0 === c.context && (c.context = 4);
        const l = c.context;
        if (c.newlineIsToken) throw new Error("newlineIsToken may not be used with patch-generation functions, only with diffing functions");
        if (!c.callback) return u(o(r, n, c));
        {
          const {
            callback: e
          } = c;
          o(r, n, Object.assign(Object.assign({}, c), {
            callback: t => {
              const r = u(t);
              e(r);
            }
          }));
        }
        function u(r) {
          if (!r) return;
          function n(e) {
            return e.map((function (e) {
              return " " + e;
            }));
          }
          r.push({
            value: "",
            lines: []
          });
          const o = [];
          let a = 0,
            c = 0,
            u = [],
            p = 1,
            m = 1;
          for (let e = 0; e < r.length; e++) {
            const t = r[e],
              s = t.lines || d(t.value);
            if (t.lines = s, t.added || t.removed) {
              if (!a) {
                const t = r[e - 1];
                a = p, c = m, t && (u = l > 0 ? n(t.lines.slice(-l)) : [], a -= u.length, c -= u.length);
              }
              for (const e of s) u.push((t.added ? "+" : "-") + e);
              t.added ? m += s.length : p += s.length;
            } else {
              if (a) if (s.length <= 2 * l && e < r.length - 2) for (const e of n(s)) u.push(e);else {
                const e = Math.min(s.length, l);
                for (const t of n(s.slice(0, e))) u.push(t);
                const t = {
                  oldStart: a,
                  oldLines: p - a + e,
                  newStart: c,
                  newLines: m - c + e,
                  lines: u
                };
                o.push(t), a = 0, c = 0, u = [];
              }
              p += s.length, m += s.length;
            }
          }
          for (const e of o) for (let t = 0; t < e.lines.length; t++) e.lines[t].endsWith("\n") ? e.lines[t] = e.lines[t].slice(0, -1) : (e.lines.splice(t + 1, 0, "\\ No newline at end of file"), t++);
          return {
            oldFileName: e,
            newFileName: t,
            oldHeader: s,
            newHeader: i,
            hunks: o
          };
        }
      }
      function l(e, t) {
        if (t || (t = a), Array.isArray(e)) {
          if (e.length > 1 && !t.includeFileHeaders) throw new Error("Cannot omit file headers on a multi-file patch. (The result would be unparseable; how would a tool trying to apply the patch know which changes are to which file?)");
          return e.map(e => l(e, t)).join("\n");
        }
        const r = [];
        t.includeIndex && e.oldFileName == e.newFileName && r.push("Index: " + e.oldFileName), t.includeUnderline && r.push("==================================================================="), t.includeFileHeaders && (r.push("--- " + e.oldFileName + (void 0 === e.oldHeader ? "" : "\t" + e.oldHeader)), r.push("+++ " + e.newFileName + (void 0 === e.newHeader ? "" : "\t" + e.newHeader)));
        for (let t = 0; t < e.hunks.length; t++) {
          const n = e.hunks[t];
          0 === n.oldLines && (n.oldStart -= 1), 0 === n.newLines && (n.newStart -= 1), r.push("@@ -" + n.oldStart + "," + n.oldLines + " +" + n.newStart + "," + n.newLines + " @@");
          for (const e of n.lines) r.push(e);
        }
        return r.join("\n") + "\n";
      }
      function u(e, t, r, n, s, o, i) {
        if ("function" == typeof i && (i = {
          callback: i
        }), !(null == i ? void 0 : i.callback)) {
          const a = c(e, t, r, n, s, o, i);
          if (!a) return;
          return l(a, null == i ? void 0 : i.headerOptions);
        }
        {
          const {
            callback: a
          } = i;
          c(e, t, r, n, s, o, Object.assign(Object.assign({}, i), {
            callback: e => {
              a(e ? l(e, i.headerOptions) : void 0);
            }
          }));
        }
      }
      function d(e) {
        const t = e.endsWith("\n"),
          r = e.split("\n").map(e => e + "\n");
        return t ? r.pop() : r.push(r.pop().slice(0, -1)), r;
      }
    },
    99864(e, t, r) {
      "use strict";

      r.d(t, {
        isexe: () => f,
        sync: () => g
      });
      var n = {};
      r.r(n), r.d(n, {
        isexe: () => a,
        sync: () => c
      });
      var s = {};
      r.r(s), r.d(s, {
        isexe: () => d,
        sync: () => p
      });
      var o = r(79896),
        i = r(91943);
      const a = async (e, t = {}) => {
          const {
            ignoreErrors: r = !1
          } = t;
          try {
            return l(await (0, i.stat)(e), t);
          } catch (e) {
            const t = e;
            if (r || "EACCES" === t.code) return !1;
            throw t;
          }
        },
        c = (e, t = {}) => {
          const {
            ignoreErrors: r = !1
          } = t;
          try {
            return l((0, o.statSync)(e), t);
          } catch (e) {
            const t = e;
            if (r || "EACCES" === t.code) return !1;
            throw t;
          }
        },
        l = (e, t) => e.isFile() && u(e, t),
        u = (e, t) => {
          const r = t.uid ?? process.getuid?.(),
            n = t.groups ?? process.getgroups?.() ?? [],
            s = t.gid ?? process.getgid?.() ?? n[0];
          if (void 0 === r || void 0 === s) throw new Error("cannot get uid or gid");
          const o = new Set([s, ...n]),
            i = e.mode,
            a = e.uid,
            c = e.gid,
            l = parseInt("100", 8),
            u = parseInt("010", 8),
            d = l | u;
          return !!(i & parseInt("001", 8) || i & u && o.has(c) || i & l && a === r || i & d && 0 === r);
        },
        d = async (e, t = {}) => {
          const {
            ignoreErrors: r = !1
          } = t;
          try {
            return m(await (0, i.stat)(e), e, t);
          } catch (e) {
            const t = e;
            if (r || "EACCES" === t.code) return !1;
            throw t;
          }
        },
        p = (e, t = {}) => {
          const {
            ignoreErrors: r = !1
          } = t;
          try {
            return m((0, o.statSync)(e), e, t);
          } catch (e) {
            const t = e;
            if (r || "EACCES" === t.code) return !1;
            throw t;
          }
        },
        m = (e, t, r) => e.isFile() && ((e, t) => {
          const {
              pathExt: r = process.env.PATHEXT || ""
            } = t,
            n = r.split(";");
          if (-1 !== n.indexOf("")) return !0;
          for (let t = 0; t < n.length; t++) {
            const r = n[t].toLowerCase(),
              s = e.substring(e.length - r.length).toLowerCase();
            if (r && s === r) return !0;
          }
          return !1;
        })(t, r),
        h = "win32" === (process.env._ISEXE_TEST_PLATFORM_ || process.platform) ? s : n,
        f = h.isexe,
        g = h.sync;
    }