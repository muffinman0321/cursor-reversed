8038(e, t, r) {
      "use strict";

      r.d(t, {
        Nh: () => Zt,
        O4: () => E
      });
      var n = r(61165),
        o = r(78880);
      const s = "2025-11-25",
        i = [s, "2025-06-18", "2025-03-26", "2024-11-05", "2024-10-07"],
        a = "io.modelcontextprotocol/related-task",
        l = "2.0",
        c = n.Ie(e => null !== e && ("object" == typeof e || "function" == typeof e)),
        u = n.KC([n.Yj(), n.ai().int()]),
        d = n.Yj(),
        p = (n._H({
          ttl: n.KC([n.ai(), n.ch()]).optional(),
          pollInterval: n.ai().optional()
        }), n.Ik({
          ttl: n.ai().optional()
        })),
        h = n.Ik({
          taskId: n.Yj()
        }),
        m = n._H({
          progressToken: u.optional(),
          [a]: h.optional()
        }),
        f = n.Ik({
          _meta: m.optional()
        }),
        g = f.extend({
          task: p.optional()
        }),
        y = n.Ik({
          method: n.Yj(),
          params: f.loose().optional()
        }),
        v = n.Ik({
          _meta: m.optional()
        }),
        w = n.Ik({
          method: n.Yj(),
          params: v.loose().optional()
        }),
        b = n._H({
          _meta: m.optional()
        }),
        _ = n.KC([n.Yj(), n.ai().int()]),
        S = n.Ik({
          jsonrpc: n.eu(l),
          id: _,
          ...y.shape
        }).strict(),
        x = n.Ik({
          jsonrpc: n.eu(l),
          ...w.shape
        }).strict(),
        k = n.Ik({
          jsonrpc: n.eu(l),
          id: _,
          result: b
        }).strict(),
        T = e => k.safeParse(e).success;
      var E;
      !function (e) {
        e[e.ConnectionClosed = -32e3] = "ConnectionClosed", e[e.RequestTimeout = -32001] = "RequestTimeout", e[e.ParseError = -32700] = "ParseError", e[e.InvalidRequest = -32600] = "InvalidRequest", e[e.MethodNotFound = -32601] = "MethodNotFound", e[e.InvalidParams = -32602] = "InvalidParams", e[e.InternalError = -32603] = "InternalError", e[e.UrlElicitationRequired = -32042] = "UrlElicitationRequired";
      }(E || (E = {}));
      const C = n.Ik({
          jsonrpc: n.eu(l),
          id: _.optional(),
          error: n.Ik({
            code: n.ai().int(),
            message: n.Yj(),
            data: n.L5().optional()
          })
        }).strict(),
        I = e => C.safeParse(e).success,
        A = n.KC([S, x, k, C]),
        P = (n.KC([k, C]), b.strict()),
        M = v.extend({
          requestId: _.optional(),
          reason: n.Yj().optional()
        }),
        R = w.extend({
          method: n.eu("notifications/cancelled"),
          params: M
        }),
        O = n.Ik({
          src: n.Yj(),
          mimeType: n.Yj().optional(),
          sizes: n.YO(n.Yj()).optional(),
          theme: n.k5(["light", "dark"]).optional()
        }),
        D = n.Ik({
          icons: n.YO(O).optional()
        }),
        N = n.Ik({
          name: n.Yj(),
          title: n.Yj().optional()
        }),
        F = N.extend({
          ...N.shape,
          ...D.shape,
          version: n.Yj(),
          websiteUrl: n.Yj().optional(),
          description: n.Yj().optional()
        }),
        L = n.E$(n.Ik({
          applyDefaults: n.zM().optional()
        }), n.g1(n.Yj(), n.L5())),
        U = n.vk(e => e && "object" == typeof e && !Array.isArray(e) && 0 === Object.keys(e).length ? {
          form: {}
        } : e, n.E$(n.Ik({
          form: L.optional(),
          url: c.optional()
        }), n.g1(n.Yj(), n.L5()).optional())),
        B = n._H({
          list: c.optional(),
          cancel: c.optional(),
          requests: n._H({
            sampling: n._H({
              createMessage: c.optional()
            }).optional(),
            elicitation: n._H({
              create: c.optional()
            }).optional()
          }).optional()
        }),
        $ = n._H({
          list: c.optional(),
          cancel: c.optional(),
          requests: n._H({
            tools: n._H({
              call: c.optional()
            }).optional()
          }).optional()
        }),
        q = n.Ik({
          experimental: n.g1(n.Yj(), c).optional(),
          sampling: n.Ik({
            context: c.optional(),
            tools: c.optional()
          }).optional(),
          elicitation: U.optional(),
          roots: n.Ik({
            listChanged: n.zM().optional()
          }).optional(),
          tasks: B.optional()
        }),
        j = f.extend({
          protocolVersion: n.Yj(),
          capabilities: q,
          clientInfo: F
        }),
        J = y.extend({
          method: n.eu("initialize"),
          params: j
        }),
        z = n.Ik({
          experimental: n.g1(n.Yj(), c).optional(),
          logging: c.optional(),
          completions: c.optional(),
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
          tasks: $.optional()
        }),
        H = b.extend({
          protocolVersion: n.Yj(),
          capabilities: z,
          serverInfo: F,
          instructions: n.Yj().optional()
        }),
        W = w.extend({
          method: n.eu("notifications/initialized"),
          params: v.optional()
        }),
        G = y.extend({
          method: n.eu("ping"),
          params: f.optional()
        }),
        Y = n.Ik({
          progress: n.ai(),
          total: n.lq(n.ai()),
          message: n.lq(n.Yj())
        }),
        V = n.Ik({
          ...v.shape,
          ...Y.shape,
          progressToken: u
        }),
        K = w.extend({
          method: n.eu("notifications/progress"),
          params: V
        }),
        Z = f.extend({
          cursor: d.optional()
        }),
        X = y.extend({
          params: Z.optional()
        }),
        Q = b.extend({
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
        re = b.extend({
          task: te
        }),
        ne = v.merge(te),
        oe = w.extend({
          method: n.eu("notifications/tasks/status"),
          params: ne
        }),
        se = y.extend({
          method: n.eu("tasks/get"),
          params: f.extend({
            taskId: n.Yj()
          })
        }),
        ie = b.merge(te),
        ae = y.extend({
          method: n.eu("tasks/result"),
          params: f.extend({
            taskId: n.Yj()
          })
        }),
        le = (b.loose(), X.extend({
          method: n.eu("tasks/list")
        })),
        ce = Q.extend({
          tasks: n.YO(te)
        }),
        ue = y.extend({
          method: n.eu("tasks/cancel"),
          params: f.extend({
            taskId: n.Yj()
          })
        }),
        de = b.merge(te),
        pe = n.Ik({
          uri: n.Yj(),
          mimeType: n.lq(n.Yj()),
          _meta: n.g1(n.Yj(), n.L5()).optional()
        }),
        he = pe.extend({
          text: n.Yj()
        }),
        me = n.Yj().refine(e => {
          try {
            return atob(e), !0;
          } catch {
            return !1;
          }
        }, {
          message: "Invalid Base64 string"
        }),
        fe = pe.extend({
          blob: me
        }),
        ge = n.k5(["user", "assistant"]),
        ye = n.Ik({
          audience: n.YO(ge).optional(),
          priority: n.ai().min(0).max(1).optional(),
          lastModified: o.w$({
            offset: !0
          }).optional()
        }),
        ve = n.Ik({
          ...N.shape,
          ...D.shape,
          uri: n.Yj(),
          description: n.lq(n.Yj()),
          mimeType: n.lq(n.Yj()),
          annotations: ye.optional(),
          _meta: n.lq(n._H({}))
        }),
        we = n.Ik({
          ...N.shape,
          ...D.shape,
          uriTemplate: n.Yj(),
          description: n.lq(n.Yj()),
          mimeType: n.lq(n.Yj()),
          annotations: ye.optional(),
          _meta: n.lq(n._H({}))
        }),
        be = X.extend({
          method: n.eu("resources/list")
        }),
        _e = Q.extend({
          resources: n.YO(ve)
        }),
        Se = X.extend({
          method: n.eu("resources/templates/list")
        }),
        xe = Q.extend({
          resourceTemplates: n.YO(we)
        }),
        ke = f.extend({
          uri: n.Yj()
        }),
        Te = ke,
        Ee = y.extend({
          method: n.eu("resources/read"),
          params: Te
        }),
        Ce = b.extend({
          contents: n.YO(n.KC([he, fe]))
        }),
        Ie = w.extend({
          method: n.eu("notifications/resources/list_changed"),
          params: v.optional()
        }),
        Ae = ke,
        Pe = y.extend({
          method: n.eu("resources/subscribe"),
          params: Ae
        }),
        Me = ke,
        Re = y.extend({
          method: n.eu("resources/unsubscribe"),
          params: Me
        }),
        Oe = v.extend({
          uri: n.Yj()
        }),
        De = w.extend({
          method: n.eu("notifications/resources/updated"),
          params: Oe
        }),
        Ne = n.Ik({
          name: n.Yj(),
          description: n.lq(n.Yj()),
          required: n.lq(n.zM())
        }),
        Fe = n.Ik({
          ...N.shape,
          ...D.shape,
          description: n.lq(n.Yj()),
          arguments: n.lq(n.YO(Ne)),
          _meta: n.lq(n._H({}))
        }),
        Le = X.extend({
          method: n.eu("prompts/list")
        }),
        Ue = Q.extend({
          prompts: n.YO(Fe)
        }),
        Be = f.extend({
          name: n.Yj(),
          arguments: n.g1(n.Yj(), n.Yj()).optional()
        }),
        $e = y.extend({
          method: n.eu("prompts/get"),
          params: Be
        }),
        qe = n.Ik({
          type: n.eu("text"),
          text: n.Yj(),
          annotations: ye.optional(),
          _meta: n.g1(n.Yj(), n.L5()).optional()
        }),
        je = n.Ik({
          type: n.eu("image"),
          data: me,
          mimeType: n.Yj(),
          annotations: ye.optional(),
          _meta: n.g1(n.Yj(), n.L5()).optional()
        }),
        Je = n.Ik({
          type: n.eu("audio"),
          data: me,
          mimeType: n.Yj(),
          annotations: ye.optional(),
          _meta: n.g1(n.Yj(), n.L5()).optional()
        }),
        ze = n.Ik({
          type: n.eu("tool_use"),
          name: n.Yj(),
          id: n.Yj(),
          input: n.g1(n.Yj(), n.L5()),
          _meta: n.g1(n.Yj(), n.L5()).optional()
        }),
        He = n.Ik({
          type: n.eu("resource"),
          resource: n.KC([he, fe]),
          annotations: ye.optional(),
          _meta: n.g1(n.Yj(), n.L5()).optional()
        }),
        We = ve.extend({
          type: n.eu("resource_link")
        }),
        Ge = n.KC([qe, je, Je, We, He]),
        Ye = n.Ik({
          role: ge,
          content: Ge
        }),
        Ve = b.extend({
          description: n.Yj().optional(),
          messages: n.YO(Ye)
        }),
        Ke = w.extend({
          method: n.eu("notifications/prompts/list_changed"),
          params: v.optional()
        }),
        Ze = n.Ik({
          title: n.Yj().optional(),
          readOnlyHint: n.zM().optional(),
          destructiveHint: n.zM().optional(),
          idempotentHint: n.zM().optional(),
          openWorldHint: n.zM().optional()
        }),
        Xe = n.Ik({
          taskSupport: n.k5(["required", "optional", "forbidden"]).optional()
        }),
        Qe = n.Ik({
          ...N.shape,
          ...D.shape,
          description: n.Yj().optional(),
          inputSchema: n.Ik({
            type: n.eu("object"),
            properties: n.g1(n.Yj(), c).optional(),
            required: n.YO(n.Yj()).optional()
          }).catchall(n.L5()),
          outputSchema: n.Ik({
            type: n.eu("object"),
            properties: n.g1(n.Yj(), c).optional(),
            required: n.YO(n.Yj()).optional()
          }).catchall(n.L5()).optional(),
          annotations: Ze.optional(),
          execution: Xe.optional(),
          _meta: n.g1(n.Yj(), n.L5()).optional()
        }),
        et = X.extend({
          method: n.eu("tools/list")
        }),
        tt = Q.extend({
          tools: n.YO(Qe)
        }),
        rt = b.extend({
          content: n.YO(Ge).default([]),
          structuredContent: n.g1(n.Yj(), n.L5()).optional(),
          isError: n.zM().optional()
        }),
        nt = (rt.or(b.extend({
          toolResult: n.L5()
        })), g.extend({
          name: n.Yj(),
          arguments: n.g1(n.Yj(), n.L5()).optional()
        })),
        ot = y.extend({
          method: n.eu("tools/call"),
          params: nt
        }),
        st = w.extend({
          method: n.eu("notifications/tools/list_changed"),
          params: v.optional()
        }),
        it = n.Ik({
          autoRefresh: n.zM().default(!0),
          debounceMs: n.ai().int().nonnegative().default(300)
        }),
        at = n.k5(["debug", "info", "notice", "warning", "error", "critical", "alert", "emergency"]),
        lt = f.extend({
          level: at
        }),
        ct = y.extend({
          method: n.eu("logging/setLevel"),
          params: lt
        }),
        ut = v.extend({
          level: at,
          logger: n.Yj().optional(),
          data: n.L5()
        }),
        dt = w.extend({
          method: n.eu("notifications/message"),
          params: ut
        }),
        pt = n.Ik({
          name: n.Yj().optional()
        }),
        ht = n.Ik({
          hints: n.YO(pt).optional(),
          costPriority: n.ai().min(0).max(1).optional(),
          speedPriority: n.ai().min(0).max(1).optional(),
          intelligencePriority: n.ai().min(0).max(1).optional()
        }),
        mt = n.Ik({
          mode: n.k5(["auto", "required", "none"]).optional()
        }),
        ft = n.Ik({
          type: n.eu("tool_result"),
          toolUseId: n.Yj().describe("The unique identifier for the corresponding tool call."),
          content: n.YO(Ge).default([]),
          structuredContent: n.Ik({}).loose().optional(),
          isError: n.zM().optional(),
          _meta: n.g1(n.Yj(), n.L5()).optional()
        }),
        gt = n.gM("type", [qe, je, Je]),
        yt = n.gM("type", [qe, je, Je, ze, ft]),
        vt = n.Ik({
          role: ge,
          content: n.KC([yt, n.YO(yt)]),
          _meta: n.g1(n.Yj(), n.L5()).optional()
        }),
        wt = g.extend({
          messages: n.YO(vt),
          modelPreferences: ht.optional(),
          systemPrompt: n.Yj().optional(),
          includeContext: n.k5(["none", "thisServer", "allServers"]).optional(),
          temperature: n.ai().optional(),
          maxTokens: n.ai().int(),
          stopSequences: n.YO(n.Yj()).optional(),
          metadata: c.optional(),
          tools: n.YO(Qe).optional(),
          toolChoice: mt.optional()
        }),
        bt = y.extend({
          method: n.eu("sampling/createMessage"),
          params: wt
        }),
        _t = b.extend({
          model: n.Yj(),
          stopReason: n.lq(n.k5(["endTurn", "stopSequence", "maxTokens"]).or(n.Yj())),
          role: ge,
          content: gt
        }),
        St = b.extend({
          model: n.Yj(),
          stopReason: n.lq(n.k5(["endTurn", "stopSequence", "maxTokens", "toolUse"]).or(n.Yj())),
          role: ge,
          content: n.KC([yt, n.YO(yt)])
        }),
        xt = n.Ik({
          type: n.eu("boolean"),
          title: n.Yj().optional(),
          description: n.Yj().optional(),
          default: n.zM().optional()
        }),
        kt = n.Ik({
          type: n.eu("string"),
          title: n.Yj().optional(),
          description: n.Yj().optional(),
          minLength: n.ai().optional(),
          maxLength: n.ai().optional(),
          format: n.k5(["email", "uri", "date", "date-time"]).optional(),
          default: n.Yj().optional()
        }),
        Tt = n.Ik({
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
        It = n.Ik({
          type: n.eu("string"),
          title: n.Yj().optional(),
          description: n.Yj().optional(),
          enum: n.YO(n.Yj()),
          enumNames: n.YO(n.Yj()).optional(),
          default: n.Yj().optional()
        }),
        At = n.KC([Et, Ct]),
        Pt = n.Ik({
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
        Mt = n.Ik({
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
        Rt = n.KC([Pt, Mt]),
        Ot = n.KC([It, At, Rt]),
        Dt = n.KC([Ot, xt, kt, Tt]),
        Nt = g.extend({
          mode: n.eu("form").optional(),
          message: n.Yj(),
          requestedSchema: n.Ik({
            type: n.eu("object"),
            properties: n.g1(n.Yj(), Dt),
            required: n.YO(n.Yj()).optional()
          })
        }),
        Ft = g.extend({
          mode: n.eu("url"),
          message: n.Yj(),
          elicitationId: n.Yj(),
          url: n.Yj().url()
        }),
        Lt = n.KC([Nt, Ft]),
        Ut = y.extend({
          method: n.eu("elicitation/create"),
          params: Lt
        }),
        Bt = v.extend({
          elicitationId: n.Yj()
        }),
        $t = w.extend({
          method: n.eu("notifications/elicitation/complete"),
          params: Bt
        }),
        qt = b.extend({
          action: n.k5(["accept", "decline", "cancel"]),
          content: n.vk(e => null === e ? void 0 : e, n.g1(n.Yj(), n.KC([n.Yj(), n.ai(), n.zM(), n.YO(n.Yj())])).optional())
        }),
        jt = n.Ik({
          type: n.eu("ref/resource"),
          uri: n.Yj()
        }),
        Jt = n.Ik({
          type: n.eu("ref/prompt"),
          name: n.Yj()
        }),
        zt = f.extend({
          ref: n.KC([Jt, jt]),
          argument: n.Ik({
            name: n.Yj(),
            value: n.Yj()
          }),
          context: n.Ik({
            arguments: n.g1(n.Yj(), n.Yj()).optional()
          }).optional()
        }),
        Ht = y.extend({
          method: n.eu("completion/complete"),
          params: zt
        });
      const Wt = b.extend({
          completion: n._H({
            values: n.YO(n.Yj()).max(100),
            total: n.lq(n.ai().int()),
            hasMore: n.lq(n.zM())
          })
        }),
        Gt = n.Ik({
          uri: n.Yj().startsWith("file://"),
          name: n.Yj().optional(),
          _meta: n.g1(n.Yj(), n.L5()).optional()
        }),
        Yt = y.extend({
          method: n.eu("roots/list"),
          params: f.optional()
        }),
        Vt = b.extend({
          roots: n.YO(Gt)
        }),
        Kt = w.extend({
          method: n.eu("notifications/roots/list_changed"),
          params: v.optional()
        });
      n.KC([G, J, Ht, ct, $e, Le, be, Se, Ee, Pe, Re, ot, et, se, ae, le, ue]), n.KC([R, K, W, Kt, oe]), n.KC([P, _t, St, qt, Vt, ie, ce, re]), n.KC([G, bt, Ut, Yt, se, ae, le, ue]), n.KC([R, K, dt, De, Ie, st, Ke, oe, $t]), n.KC([P, H, Wt, Ve, Ue, _e, xe, Ce, rt, tt, ie, ce, re]);
      class Zt extends Error {
        constructor(e, t, r) {
          super(`MCP error ${e}: ${t}`), this.code = e, this.data = r, this.name = "McpError";
        }
        static fromError(e, t, r) {
          if (e === E.UrlElicitationRequired && r) {
            const e = r;
            if (e.elicitations) return new Xt(e.elicitations, t);
          }
          return new Zt(e, t, r);
        }
      }
      class Xt extends Zt {
        constructor(e, t = `URL elicitation${e.length > 1 ? "s" : ""} required`) {
          super(E.UrlElicitationRequired, t, {
            elicitations: e
          });
        }
        get elicitations() {
          return this.data?.elicitations ?? [];
        }
      }
      r.d(t, ["$9", 0, Ut, "EV", 0, a, "GU", 0, Wt, "HM", 0, Ve, "Iu", 0, i, "K1", 0, _t, "LW", 0, I, "Mg", 0, re, "O$", 0, xe, "OR", 0, A, "Ql", 0, se, "Rk", 0, H, "Sc", 0, ie, "Sq", 0, R, "TF", 0, rt, "WT", 0, tt, "Yu", 0, Ue, "_r", 0, K, "a5", 0, ce, "aE", 0, s, "bZ", 0, e => g.safeParse(e).success, "br", 0, Ke, "cv", 0, _e, "eK", 0, e => J.safeParse(e).success, "fH", 0, st, "gH", 0, de, "gd", 0, ue, "hh", 0, Ie, "ig", 0, T, "ki", 0, oe, "lg", 0, e => x.safeParse(e).success, "n_", 0, qt, "oQ", 0, ae, "tC", 0, G, "u9", 0, bt, "ve", 0, Ce, "vo", 0, e => S.safeParse(e).success, "wR", 0, P, "wU", 0, e => W.safeParse(e).success, "xI", 0, it, "zR", 0, le]);
    },
    16317(e, t, r) {
      "use strict";

      var n = r(23404);
      const {
        __extends: o,
        __assign: s,
        __rest: i,
        __decorate: a,
        __param: l,
        __esDecorate: c,
        __runInitializers: u,
        __propKey: d,
        __setFunctionName: p,
        __metadata: h,
        __awaiter: m,
        __generator: f,
        __exportStar: g,
        __createBinding: y,
        __values: v,
        __read: w,
        __spread: b,
        __spreadArrays: _,
        __spreadArray: S,
        __await: x,
        __asyncGenerator: k,
        __asyncDelegator: T,
        __asyncValues: E,
        __makeTemplateObject: C,
        __importStar: I,
        __importDefault: A,
        __classPrivateFieldGet: P,
        __classPrivateFieldSet: M,
        __classPrivateFieldIn: R,
        __addDisposableResource: O,
        __disposeResources: D,
        __rewriteRelativeImportExtension: N
      } = n;
      r.d(t, ["Ju", 0, v, "YH", 0, f, "__importDefault", 0, A, "sH", 0, m]);
    },
    82590(e, t, r) {
      "use strict";

      r.d(t, {
        G: () => s
      });
      var n = r(98517);
      const o = n.ZS.arrayToEnum(["invalid_type", "invalid_literal", "custom", "invalid_union", "invalid_union_discriminator", "invalid_enum_value", "unrecognized_keys", "invalid_arguments", "invalid_return_type", "invalid_date", "invalid_string", "too_small", "too_big", "invalid_intersection_types", "not_multiple_of", "not_finite"]);
      class s extends Error {
        get errors() {
          return this.issues;
        }
        constructor(e) {
          super(), this.issues = [], this.addIssue = e => {
            this.issues = [...this.issues, e];
          }, this.addIssues = (e = []) => {
            this.issues = [...this.issues, ...e];
          };
          const t = new.target.prototype;
          Object.setPrototypeOf ? Object.setPrototypeOf(this, t) : this.__proto__ = t, this.name = "ZodError", this.issues = e;
        }
        format(e) {
          const t = e || function (e) {
              return e.message;
            },
            r = {
              _errors: []
            },
            n = e => {
              for (const o of e.issues) if ("invalid_union" === o.code) o.unionErrors.map(n);else if ("invalid_return_type" === o.code) n(o.returnTypeError);else if ("invalid_arguments" === o.code) n(o.argumentsError);else if (0 === o.path.length) r._errors.push(t(o));else {
                let e = r,
                  n = 0;
                for (; n < o.path.length;) {
                  const r = o.path[n];
                  n === o.path.length - 1 ? (e[r] = e[r] || {
                    _errors: []
                  }, e[r]._errors.push(t(o))) : e[r] = e[r] || {
                    _errors: []
                  }, e = e[r], n++;
                }
              }
            };
          return n(this), r;
        }
        static assert(e) {
          if (!(e instanceof s)) throw new Error(`Not a ZodError: ${e}`);
        }
        toString() {
          return this.message;
        }
        get message() {
          return JSON.stringify(this.issues, n.ZS.jsonStringifyReplacer, 2);
        }
        get isEmpty() {
          return 0 === this.issues.length;
        }
        flatten(e = e => e.message) {
          const t = {},
            r = [];
          for (const n of this.issues) if (n.path.length > 0) {
            const r = n.path[0];
            t[r] = t[r] || [], t[r].push(e(n));
          } else r.push(e(n));
          return {
            formErrors: r,
            fieldErrors: t
          };
        }
        get formErrors() {
          return this.flatten();
        }
      }
      s.create = e => new s(e), r.d(t, ["eq", 0, o]);
    },
    98517(e, t, r) {
      "use strict";

      var n, o;
      r.d(t, {
        ZS: () => n
      }), function (e) {
        e.assertEqual = e => {}, e.assertIs = function (e) {}, e.assertNever = function (e) {
          throw new Error();
        }, e.arrayToEnum = e => {
          const t = {};
          for (const r of e) t[r] = r;
          return t;
        }, e.getValidEnumValues = t => {
          const r = e.objectKeys(t).filter(e => "number" != typeof t[t[e]]),
            n = {};
          for (const e of r) n[e] = t[e];
          return e.objectValues(n);
        }, e.objectValues = t => e.objectKeys(t).map((function (e) {
          return t[e];
        })), e.objectKeys = "function" == typeof Object.keys ? e => Object.keys(e) : e => {
          const t = [];
          for (const r in e) Object.prototype.hasOwnProperty.call(e, r) && t.push(r);
          return t;
        }, e.find = (e, t) => {
          for (const r of e) if (t(r)) return r;
        }, e.isInteger = "function" == typeof Number.isInteger ? e => Number.isInteger(e) : e => "number" == typeof e && Number.isFinite(e) && Math.floor(e) === e, e.joinValues = function (e, t = " | ") {
          return e.map(e => "string" == typeof e ? `'${e}'` : e).join(t);
        }, e.jsonStringifyReplacer = (e, t) => "bigint" == typeof t ? t.toString() : t;
      }(n || (n = {})), function (e) {
        e.mergeShapes = (e, t) => ({
          ...e,
          ...t
        });
      }(o || (o = {}));
      const s = n.arrayToEnum(["string", "nan", "number", "integer", "float", "boolean", "date", "bigint", "symbol", "function", "undefined", "null", "array", "object", "unknown", "promise", "void", "never", "map", "set"]);
      r.d(t, ["CR", 0, e => {
        switch (typeof e) {
          case "undefined":
            return s.undefined;
          case "string":
            return s.string;
          case "number":
            return Number.isNaN(e) ? s.nan : s.number;
          case "boolean":
            return s.boolean;
          case "function":
            return s.function;
          case "bigint":
            return s.bigint;
          case "symbol":
            return s.symbol;
          case "object":
            return Array.isArray(e) ? s.array : null === e ? s.null : e.then && "function" == typeof e.then && e.catch && "function" == typeof e.catch ? s.promise : "undefined" != typeof Map && e instanceof Map ? s.map : "undefined" != typeof Set && e instanceof Set ? s.set : "undefined" != typeof Date && e instanceof Date ? s.date : s.object;
          default:
            return s.unknown;
        }
      }, "Zp", 0, s]);
    }