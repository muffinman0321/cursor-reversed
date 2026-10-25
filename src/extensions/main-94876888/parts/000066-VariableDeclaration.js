const Cd = Rl({
        jsonrpc: Vl(dd),
        id: xd.optional(),
        error: Rl({
          code: yl().int(),
          message: Yu(),
          data: Tl().optional()
        })
      }).strict(),
      Ad = (Ml([Td, Id, Pd, Cd]), Ml([Pd, Cd]), Ed.strict()),
      Rd = Sd.extend({
        requestId: xd.optional(),
        reason: Yu().optional()
      }),
      $d = kd.extend({
        method: Vl("notifications/cancelled"),
        params: Rd
      }),
      Nd = Rl({
        src: Yu(),
        mimeType: Yu().optional(),
        sizes: Cl(Yu()).optional(),
        theme: zl(["light", "dark"]).optional()
      }),
      Md = Rl({
        icons: Cl(Nd).optional()
      }),
      Jd = Rl({
        name: Yu(),
        title: Yu().optional()
      }),
      jd = Jd.extend({
        ...Jd.shape,
        ...Md.shape,
        version: Yu(),
        websiteUrl: Yu().optional(),
        description: Yu().optional()
      }),
      Dd = Fl(Rl({
        applyDefaults: bl().optional()
      }), Ul(Yu(), Tl())),
      Fd = cd(e => e && "object" == typeof e && !Array.isArray(e) && 0 === Object.keys(e).length ? {
        form: {}
      } : e, Fl(Rl({
        form: Dd.optional(),
        url: pd.optional()
      }), Ul(Yu(), Tl()).optional())),
      qd = $l({
        list: pd.optional(),
        cancel: pd.optional(),
        requests: $l({
          sampling: $l({
            createMessage: pd.optional()
          }).optional(),
          elicitation: $l({
            create: pd.optional()
          }).optional()
        }).optional()
      }),
      Ud = $l({
        list: pd.optional(),
        cancel: pd.optional(),
        requests: $l({
          tools: $l({
            call: pd.optional()
          }).optional()
        }).optional()
      }),
      Bd = Rl({
        experimental: Ul(Yu(), pd).optional(),
        sampling: Rl({
          context: pd.optional(),
          tools: pd.optional()
        }).optional(),
        elicitation: Fd.optional(),
        roots: Rl({
          listChanged: bl().optional()
        }).optional(),
        tasks: qd.optional()
      }),
      zd = vd.extend({
        protocolVersion: Yu(),
        capabilities: Bd,
        clientInfo: jd
      }),
      Ld = bd.extend({
        method: Vl("initialize"),
        params: zd
      }),
      Vd = Rl({
        experimental: Ul(Yu(), pd).optional(),
        logging: pd.optional(),
        completions: pd.optional(),
        prompts: Rl({
          listChanged: bl().optional()
        }).optional(),
        resources: Rl({
          subscribe: bl().optional(),
          listChanged: bl().optional()
        }).optional(),
        tools: Rl({
          listChanged: bl().optional()
        }).optional(),
        tasks: Ud.optional()
      }),
      Kd = Ed.extend({
        protocolVersion: Yu(),
        capabilities: Vd,
        serverInfo: jd,
        instructions: Yu().optional()
      }),
      Wd = kd.extend({
        method: Vl("notifications/initialized"),
        params: Sd.optional()
      }),
      Hd = bd.extend({
        method: Vl("ping"),
        params: vd.optional()
      }),
      Yd = Rl({
        progress: yl(),
        total: Yl(yl()),
        message: Yl(Yu())
      }),
      Zd = Rl({
        ...Sd.shape,
        ...Yd.shape,
        progressToken: hd
      }),
      Gd = kd.extend({
        method: Vl("notifications/progress"),
        params: Zd
      }),
      Xd = vd.extend({
        cursor: md.optional()
      }),
      Qd = bd.extend({
        params: Xd.optional()
      }),
      ep = Ed.extend({
        nextCursor: md.optional()
      }),
      tp = zl(["working", "input_required", "completed", "failed", "cancelled"]),
      rp = Rl({
        taskId: Yu(),
        status: tp,
        ttl: Ml([yl(), kl()]),
        createdAt: Yu(),
        lastUpdatedAt: Yu(),
        pollInterval: Yl(yl()),
        statusMessage: Yl(Yu())
      }),
      np = Ed.extend({
        task: rp
      }),
      sp = Sd.merge(rp),
      op = kd.extend({
        method: Vl("notifications/tasks/status"),
        params: sp
      }),
      ip = bd.extend({
        method: Vl("tasks/get"),
        params: vd.extend({
          taskId: Yu()
        })
      }),
      ap = Ed.merge(rp),
      cp = bd.extend({
        method: Vl("tasks/result"),
        params: vd.extend({
          taskId: Yu()
        })
      }),
      up = (Ed.loose(), Qd.extend({
        method: Vl("tasks/list")
      })),
      lp = ep.extend({
        tasks: Cl(rp)
      }),
      dp = bd.extend({
        method: Vl("tasks/cancel"),
        params: vd.extend({
          taskId: Yu()
        })
      }),
      pp = (Ed.merge(rp), Rl({
        uri: Yu(),
        mimeType: Yl(Yu()),
        _meta: Ul(Yu(), Tl()).optional()
      })),
      fp = pp.extend({
        text: Yu()
      }),
      hp = Yu().refine(e => {
        try {
          return atob(e), !0;
        } catch {
          return !1;
        }
      }, {
        message: "Invalid Base64 string"
      }),
      mp = pp.extend({
        blob: hp
      }),
      gp = zl(["user", "assistant"]),
      yp = Rl({
        audience: Cl(gp).optional(),
        priority: yl().min(0).max(1).optional(),
        lastModified: ku({
          offset: !0
        }).optional()
      }),
      _p = Rl({
        ...Jd.shape,
        ...Md.shape,
        uri: Yu(),
        description: Yl(Yu()),
        mimeType: Yl(Yu()),
        annotations: yp.optional(),
        _meta: Yl($l({}))
      }),
      vp = Rl({
        ...Jd.shape,
        ...Md.shape,
        uriTemplate: Yu(),
        description: Yl(Yu()),
        mimeType: Yl(Yu()),
        annotations: yp.optional(),
        _meta: Yl($l({}))
      }),
      wp = Qd.extend({
        method: Vl("resources/list")
      }),
      bp = ep.extend({
        resources: Cl(_p)
      }),
      Sp = Qd.extend({
        method: Vl("resources/templates/list")
      }),
      kp = ep.extend({
        resourceTemplates: Cl(vp)
      }),
      Ep = vd.extend({
        uri: Yu()
      }),
      xp = Ep,
      Tp = bd.extend({
        method: Vl("resources/read"),
        params: xp
      }),
      Ip = Ed.extend({
        contents: Cl(Ml([fp, mp]))
      }),
      Pp = kd.extend({
        method: Vl("notifications/resources/list_changed"),
        params: Sd.optional()
      }),
      Op = Ep,
      Cp = bd.extend({
        method: Vl("resources/subscribe"),
        params: Op
      }),
      Ap = Ep,
      Rp = bd.extend({
        method: Vl("resources/unsubscribe"),
        params: Ap
      }),
      $p = Sd.extend({
        uri: Yu()
      }),
      Np = kd.extend({
        method: Vl("notifications/resources/updated"),
        params: $p
      }),
      Mp = Rl({
        name: Yu(),
        description: Yl(Yu()),
        required: Yl(bl())
      }),
      Jp = Rl({
        ...Jd.shape,
        ...Md.shape,
        description: Yl(Yu()),
        arguments: Yl(Cl(Mp)),
        _meta: Yl($l({}))
      }),
      jp = Qd.extend({
        method: Vl("prompts/list")
      }),
      Dp = ep.extend({
        prompts: Cl(Jp)
      }),
      Fp = vd.extend({
        name: Yu(),
        arguments: Ul(Yu(), Yu()).optional()
      }),
      qp = bd.extend({
        method: Vl("prompts/get"),
        params: Fp
      }),
      Up = Rl({
        type: Vl("text"),
        text: Yu(),
        annotations: yp.optional(),
        _meta: Ul(Yu(), Tl()).optional()
      }),
      Bp = Rl({
        type: Vl("image"),
        data: hp,
        mimeType: Yu(),
        annotations: yp.optional(),
        _meta: Ul(Yu(), Tl()).optional()
      }),
      zp = Rl({
        type: Vl("audio"),
        data: hp,
        mimeType: Yu(),
        annotations: yp.optional(),
        _meta: Ul(Yu(), Tl()).optional()
      }),
      Lp = Rl({
        type: Vl("tool_use"),
        name: Yu(),
        id: Yu(),
        input: Ul(Yu(), Tl()),
        _meta: Ul(Yu(), Tl()).optional()
      }),
      Vp = Rl({
        type: Vl("resource"),
        resource: Ml([fp, mp]),
        annotations: yp.optional(),
        _meta: Ul(Yu(), Tl()).optional()
      }),
      Kp = Ml([Up, Bp, zp, _p.extend({
        type: Vl("resource_link")
      }), Vp]),
      Wp = Rl({
        role: gp,
        content: Kp
      }),
      Hp = Ed.extend({
        description: Yu().optional(),
        messages: Cl(Wp)
      }),
      Yp = kd.extend({
        method: Vl("notifications/prompts/list_changed"),
        params: Sd.optional()
      }),
      Zp = Rl({
        title: Yu().optional(),
        readOnlyHint: bl().optional(),
        destructiveHint: bl().optional(),
        idempotentHint: bl().optional(),
        openWorldHint: bl().optional()
      }),
      Gp = Rl({
        taskSupport: zl(["required", "optional", "forbidden"]).optional()
      }),
      Xp = Rl({
        ...Jd.shape,
        ...Md.shape,
        description: Yu().optional(),
        inputSchema: Rl({
          type: Vl("object"),
          properties: Ul(Yu(), pd).optional(),
          required: Cl(Yu()).optional()
        }).catchall(Tl()),
        outputSchema: Rl({
          type: Vl("object"),
          properties: Ul(Yu(), pd).optional(),
          required: Cl(Yu()).optional()
        }).catchall(Tl()).optional(),
        annotations: Zp.optional(),
        execution: Gp.optional(),
        _meta: Ul(Yu(), Tl()).optional()
      }),
      Qp = Qd.extend({
        method: Vl("tools/list")
      }),
      ef = ep.extend({
        tools: Cl(Xp)
      }),
      tf = Ed.extend({
        content: Cl(Kp).default([]),
        structuredContent: Ul(Yu(), Tl()).optional(),
        isError: bl().optional()
      }),
      rf = (tf.or(Ed.extend({
        toolResult: Tl()
      })), wd.extend({
        name: Yu(),
        arguments: Ul(Yu(), Tl()).optional()
      })),
      nf = bd.extend({
        method: Vl("tools/call"),
        params: rf
      }),
      sf = kd.extend({
        method: Vl("notifications/tools/list_changed"),
        params: Sd.optional()
      }),
      of = (Rl({
        autoRefresh: bl().default(!0),
        debounceMs: yl().int().nonnegative().default(300)
      }), zl(["debug", "info", "notice", "warning", "error", "critical", "alert", "emergency"])),
      af = vd.extend({
        level: of
      }),
      cf = bd.extend({
        method: Vl("logging/setLevel"),
        params: af
      }),
      uf = Sd.extend({
        level: of,
        logger: Yu().optional(),
        data: Tl()
      }),
      lf = kd.extend({
        method: Vl("notifications/message"),
        params: uf
      }),
      df = Rl({
        name: Yu().optional()
      }),
      pf = Rl({
        hints: Cl(df).optional(),
        costPriority: yl().min(0).max(1).optional(),
        speedPriority: yl().min(0).max(1).optional(),
        intelligencePriority: yl().min(0).max(1).optional()
      }),
      ff = Rl({
        mode: zl(["auto", "required", "none"]).optional()
      }),
      hf = Rl({
        type: Vl("tool_result"),
        toolUseId: Yu().describe("The unique identifier for the corresponding tool call."),
        content: Cl(Kp).default([]),
        structuredContent: Rl({}).loose().optional(),
        isError: bl().optional(),
        _meta: Ul(Yu(), Tl()).optional()
      }),
      mf = jl("type", [Up, Bp, zp]),
      gf = jl("type", [Up, Bp, zp, Lp, hf]),
      yf = Rl({
        role: gp,
        content: Ml([gf, Cl(gf)]),
        _meta: Ul(Yu(), Tl()).optional()
      }),
      _f = wd.extend({
        messages: Cl(yf),
        modelPreferences: pf.optional(),
        systemPrompt: Yu().optional(),
        includeContext: zl(["none", "thisServer", "allServers"]).optional(),
        temperature: yl().optional(),
        maxTokens: yl().int(),
        stopSequences: Cl(Yu()).optional(),
        metadata: pd.optional(),
        tools: Cl(Xp).optional(),
        toolChoice: ff.optional()
      }),
      vf = bd.extend({
        method: Vl("sampling/createMessage"),
        params: _f
      }),
      wf = Ed.extend({
        model: Yu(),
        stopReason: Yl(zl(["endTurn", "stopSequence", "maxTokens"]).or(Yu())),
        role: gp,
        content: mf
      }),
      bf = Ed.extend({
        model: Yu(),
        stopReason: Yl(zl(["endTurn", "stopSequence", "maxTokens", "toolUse"]).or(Yu())),
        role: gp,
        content: Ml([gf, Cl(gf)])
      }),
      Sf = Rl({
        type: Vl("boolean"),
        title: Yu().optional(),
        description: Yu().optional(),
        default: bl().optional()
      }),
      kf = Rl({
        type: Vl("string"),
        title: Yu().optional(),
        description: Yu().optional(),
        minLength: yl().optional(),
        maxLength: yl().optional(),
        format: zl(["email", "uri", "date", "date-time"]).optional(),
        default: Yu().optional()
      }),
      Ef = Rl({
        type: zl(["number", "integer"]),
        title: Yu().optional(),
        description: Yu().optional(),
        minimum: yl().optional(),
        maximum: yl().optional(),
        default: yl().optional()
      }),
      xf = Rl({
        type: Vl("string"),
        title: Yu().optional(),
        description: Yu().optional(),
        enum: Cl(Yu()),
        default: Yu().optional()
      }),
      Tf = Rl({
        type: Vl("string"),
        title: Yu().optional(),
        description: Yu().optional(),
        oneOf: Cl(Rl({
          const: Yu(),
          title: Yu()
        })),
        default: Yu().optional()
      }),
      If = Rl({
        type: Vl("string"),
        title: Yu().optional(),
        description: Yu().optional(),
        enum: Cl(Yu()),
        enumNames: Cl(Yu()).optional(),
        default: Yu().optional()
      }),
      Pf = Ml([xf, Tf]),
      Of = Ml([Rl({
        type: Vl("array"),
        title: Yu().optional(),
        description: Yu().optional(),
        minItems: yl().optional(),
        maxItems: yl().optional(),
        items: Rl({
          type: Vl("string"),
          enum: Cl(Yu())
        }),
        default: Cl(Yu()).optional()
      }), Rl({
        type: Vl("array"),
        title: Yu().optional(),
        description: Yu().optional(),
        minItems: yl().optional(),
        maxItems: yl().optional(),
        items: Rl({
          anyOf: Cl(Rl({
            const: Yu(),
            title: Yu()
          }))
        }),
        default: Cl(Yu()).optional()
      })]),
      Cf = Ml([If, Pf, Of]),
      Af = Ml([Cf, Sf, kf, Ef]),
      Rf = Ml([wd.extend({
        mode: Vl("form").optional(),
        message: Yu(),
        requestedSchema: Rl({
          type: Vl("object"),
          properties: Ul(Yu(), Af),
          required: Cl(Yu()).optional()
        })
      }), wd.extend({
        mode: Vl("url"),
        message: Yu(),
        elicitationId: Yu(),
        url: Yu().url()
      })]),
      $f = bd.extend({
        method: Vl("elicitation/create"),
        params: Rf
      }),
      Nf = Sd.extend({
        elicitationId: Yu()
      }),
      Mf = kd.extend({
        method: Vl("notifications/elicitation/complete"),
        params: Nf
      }),
      Jf = Ed.extend({
        action: zl(["accept", "decline", "cancel"]),
        content: cd(e => null === e ? void 0 : e, Ul(Yu(), Ml([Yu(), yl(), bl(), Cl(Yu())])).optional())
      }),
      jf = Rl({
        type: Vl("ref/resource"),
        uri: Yu()
      }),
      Df = Rl({
        type: Vl("ref/prompt"),
        name: Yu()
      }),
      Ff = vd.extend({
        ref: Ml([Df, jf]),
        argument: Rl({
          name: Yu(),
          value: Yu()
        }),
        context: Rl({
          arguments: Ul(Yu(), Yu()).optional()
        }).optional()
      }),
      qf = bd.extend({
        method: Vl("completion/complete"),
        params: Ff
      });
    const Uf = Ed.extend({
        completion: $l({
          values: Cl(Yu()).max(100),
          total: Yl(yl().int()),
          hasMore: Yl(bl())
        })
      }),
      Bf = Rl({
        uri: Yu().startsWith("file://"),
        name: Yu().optional(),
        _meta: Ul(Yu(), Tl()).optional()
      }),
      zf = bd.extend({
        method: Vl("roots/list"),
        params: vd.optional()
      }),
      Lf = Ed.extend({
        roots: Cl(Bf)
      }),
      Vf = kd.extend({
        method: Vl("notifications/roots/list_changed"),
        params: Sd.optional()
      });
    Ml([Hd, Ld, qf, cf, qp, jp, wp, Sp, Tp, Cp, Rp, nf, Qp, ip, cp, up, dp]), Ml([$d, Gd, Wd, Vf, op]), Ml([Ad, wf, bf, Jf, Lf, ap, lp, np]), Ml([Hd, vf, $f, zf, ip, cp, up, dp]), Ml([$d, Gd, lf, Np, Pp, sf, Yp, op, Mf]), Ml([Ad, Kd, Uf, Hp, Dp, bp, kp, Ip, tf, ef, ap, lp, np]);
    Error;
    const Kf = "custom";
    var Wf;
    Wf || (Wf = {});
    const Hf = function (e) {
        return Jc(el, e);
      }().superRefine((e, t) => {
        if (!URL.canParse(e)) return t.addIssue({
          code: Kf,
          message: "URL must be parseable",
          fatal: !0
        }), Co;
      }).refine(e => {
        const t = new URL(e);
        return "javascript:" !== t.protocol && "data:" !== t.protocol && "vbscript:" !== t.protocol;
      }, {
        message: "URL cannot use javascript:, data:, or vbscript: scheme"
      }),
      Yf = $l({
        resource: Yu().url(),
        authorization_servers: Cl(Hf).optional(),
        jwks_uri: Yu().url().optional(),
        scopes_supported: Cl(Yu()).optional(),
        bearer_methods_supported: Cl(Yu()).optional(),
        resource_signing_alg_values_supported: Cl(Yu()).optional(),
        resource_name: Yu().optional(),
        resource_documentation: Yu().optional(),
        resource_policy_uri: Yu().url().optional(),
        resource_tos_uri: Yu().url().optional(),
        tls_client_certificate_bound_access_tokens: bl().optional(),
        authorization_details_types_supported: Cl(Yu()).optional(),
        dpop_signing_alg_values_supported: Cl(Yu()).optional(),
        dpop_bound_access_tokens_required: bl().optional()
      }),
      Zf = $l({
        issuer: Yu(),
        authorization_endpoint: Hf,
        token_endpoint: Hf,
        registration_endpoint: Hf.optional(),
        scopes_supported: Cl(Yu()).optional(),
        response_types_supported: Cl(Yu()),
        response_modes_supported: Cl(Yu()).optional(),
        grant_types_supported: Cl(Yu()).optional(),
        token_endpoint_auth_methods_supported: Cl(Yu()).optional(),
        token_endpoint_auth_signing_alg_values_supported: Cl(Yu()).optional(),
        service_documentation: Hf.optional(),
        revocation_endpoint: Hf.optional(),
        revocation_endpoint_auth_methods_supported: Cl(Yu()).optional(),
        revocation_endpoint_auth_signing_alg_values_supported: Cl(Yu()).optional(),
        introspection_endpoint: Yu().optional(),
        introspection_endpoint_auth_methods_supported: Cl(Yu()).optional(),
        introspection_endpoint_auth_signing_alg_values_supported: Cl(Yu()).optional(),
        code_challenge_methods_supported: Cl(Yu()).optional(),
        client_id_metadata_document_supported: bl().optional()
      }),
      Gf = (Rl({
        ...$l({
          issuer: Yu(),
          authorization_endpoint: Hf,
          token_endpoint: Hf,
          userinfo_endpoint: Hf.optional(),
          jwks_uri: Hf,
          registration_endpoint: Hf.optional(),
          scopes_supported: Cl(Yu()).optional(),
          response_types_supported: Cl(Yu()),
          response_modes_supported: Cl(Yu()).optional(),
          grant_types_supported: Cl(Yu()).optional(),
          acr_values_supported: Cl(Yu()).optional(),
          subject_types_supported: Cl(Yu()),
          id_token_signing_alg_values_supported: Cl(Yu()),
          id_token_encryption_alg_values_supported: Cl(Yu()).optional(),
          id_token_encryption_enc_values_supported: Cl(Yu()).optional(),
          userinfo_signing_alg_values_supported: Cl(Yu()).optional(),
          userinfo_encryption_alg_values_supported: Cl(Yu()).optional(),
          userinfo_encryption_enc_values_supported: Cl(Yu()).optional(),
          request_object_signing_alg_values_supported: Cl(Yu()).optional(),
          request_object_encryption_alg_values_supported: Cl(Yu()).optional(),
          request_object_encryption_enc_values_supported: Cl(Yu()).optional(),
          token_endpoint_auth_methods_supported: Cl(Yu()).optional(),
          token_endpoint_auth_signing_alg_values_supported: Cl(Yu()).optional(),
          display_values_supported: Cl(Yu()).optional(),
          claim_types_supported: Cl(Yu()).optional(),
          claims_supported: Cl(Yu()).optional(),
          service_documentation: Yu().optional(),
          claims_locales_supported: Cl(Yu()).optional(),
          ui_locales_supported: Cl(Yu()).optional(),
          claims_parameter_supported: bl().optional(),
          request_parameter_supported: bl().optional(),
          request_uri_parameter_supported: bl().optional(),
          require_request_uri_registration: bl().optional(),
          op_policy_uri: Hf.optional(),
          op_tos_uri: Hf.optional(),
          client_id_metadata_document_supported: bl().optional()
        }).shape,
        ...Zf.pick({
          code_challenge_methods_supported: !0
        }).shape
      }), Rl({
        access_token: Yu(),
        id_token: Yu().optional(),
        token_type: Yu(),
        expires_in: function (e) {
          return function (e, t) {
            return new e({
              type: "number",
              coerce: !0,
              checks: [],
              ...Ii(t)
            });
          }(gl, e);
        }().optional(),
        scope: Yu().optional(),
        refresh_token: Yu().optional()
      }).strip()),
      Xf = (Rl({
        error: Yu(),
        error_description: Yu().optional(),
        error_uri: Yu().optional()
      }), Hf.optional().or(Vl("").transform(() => {}))),
      Qf = Rl({
        redirect_uris: Cl(Hf),
        token_endpoint_auth_method: Yu().optional(),
        grant_types: Cl(Yu()).optional(),
        response_types: Cl(Yu()).optional(),
        client_name: Yu().optional(),
        client_uri: Hf.optional(),
        logo_uri: Xf,
        scope: Yu().optional(),
        contacts: Cl(Yu()).optional(),
        tos_uri: Xf,
        policy_uri: Yu().optional(),
        jwks_uri: Hf.optional(),
        jwks: function (e) {
          return new e({
            type: "any"
          });
        }(El).optional(),
        software_id: Yu().optional(),
        software_version: Yu().optional(),
        software_statement: Yu().optional()
      }).strip(),
      eh = Rl({
        client_id: Yu(),
        client_secret: Yu().optional(),
        client_id_issued_at: yl().optional(),
        client_secret_expires_at: yl().optional()
      }).strip();
    Qf.merge(eh), Rl({
      error: Yu(),
      error_description: Yu().optional()
    }).strip(), Rl({
      token: Yu(),
      token_type_hint: Yu().optional()
    }).strip();
    class th extends Error {
      constructor(e, t) {
        super(e), this.errorUri = t, this.name = this.constructor.name;
      }
      toResponseObject() {
        const e = {
          error: this.errorCode,
          error_description: this.message
        };
        return this.errorUri && (e.error_uri = this.errorUri), e;
      }
      get errorCode() {
        return this.constructor.errorCode;
      }
    }
    class rh extends th {}
    rh.errorCode = "invalid_request";
    class nh extends th {}
    nh.errorCode = "invalid_client";
    class sh extends th {}
    sh.errorCode = "invalid_grant";
    class oh extends th {}
    oh.errorCode = "unauthorized_client";
    class ih extends th {}
    ih.errorCode = "unsupported_grant_type";
    class ah extends th {}
    ah.errorCode = "invalid_scope";
    class ch extends th {}
    ch.errorCode = "access_denied";
    class uh extends th {}
    uh.errorCode = "server_error";
    class lh extends th {}
    lh.errorCode = "temporarily_unavailable";
    class dh extends th {}
    dh.errorCode = "unsupported_response_type";
    class ph extends th {}
    ph.errorCode = "unsupported_token_type";
    class fh extends th {}
    fh.errorCode = "invalid_token";
    class hh extends th {}
    hh.errorCode = "method_not_allowed";
    class mh extends th {}
    mh.errorCode = "too_many_requests";
    class gh extends th {}
    gh.errorCode = "invalid_client_metadata";
    class yh extends th {}
    yh.errorCode = "insufficient_scope";
    class _h extends th {}
    _h.errorCode = "invalid_target";
    rh.errorCode, nh.errorCode, sh.errorCode, oh.errorCode, ih.errorCode, ah.errorCode, ch.errorCode, uh.errorCode, lh.errorCode, dh.errorCode, ph.errorCode, fh.errorCode, hh.errorCode, mh.errorCode, gh.errorCode, yh.errorCode, _h.errorCode;
    Error;
    async function vh(e, t, r = fetch) {
      const n = await Sh(e, "oauth-protected-resource", r, {
        protocolVersion: t?.protocolVersion,
        metadataUrl: t?.resourceMetadataUrl
      });
      if (!n || 404 === n.status) throw await n?.body?.cancel(), new Error("Resource server does not implement OAuth 2.0 Protected Resource Metadata.");
      if (!n.ok) throw await n.body?.cancel(), new Error(`HTTP ${n.status} trying to load well-known OAuth protected resource metadata.`);
      return Yf.parse(await n.json());
    }
    async function wh(e, t, r = fetch) {
      try {
        return await r(e, {
          headers: t
        });
      } catch (n) {
        if (n instanceof TypeError) return t ? wh(e, void 0, r) : void 0;
        throw n;
      }
    }
    async function bh(e, t, r = fetch) {
      const n = {
        "MCP-Protocol-Version": t
      };
      return await wh(e, n, r);
    }
    async function Sh(e, t, r, n) {
      const s = new URL(e),
        o = n?.protocolVersion ?? ud;
      let i;
      if (n?.metadataUrl) i = new URL(n.metadataUrl);else {
        const e = function (e, t = "", r = {}) {
          return t.endsWith("/") && (t = t.slice(0, -1)), r.prependPathname ? `${t}/.well-known/${e}` : `/.well-known/${e}${t}`;
        }(t, s.pathname);
        i = new URL(e, n?.metadataServerUrl ?? s), i.search = s.search;
      }
      let a = await bh(i, o, r);
      if (!n?.metadataUrl && function (e, t) {
        return !e || e.status >= 400 && e.status < 500 && "/" !== t;
      }(a, s.pathname)) {
        const e = new URL(`/.well-known/${t}`, s);
        a = await bh(e, o, r);
      }
      return a;
    }
    r(2573);
    var kh = r(6768),
      Eh = (r(4152), r(7223), r(8881)),
      xh = r(738),
      Th = r(8088),
      Ih = r(9175),
      Ph = r(1219);
    function Oh(e) {
      return (0, be.KR)(e);
    }
    class Ch {
      constructor(e) {
        this.page = e;
      }
    }
    function Ah(e, t, r) {
      const n = `Invalid ${t} response`;
      return Oh(e).error(`${n}: ${JSON.stringify(r)}`), {
        kind: "invalid_response",
        items: [],
        message: n
      };
    }
    function Rh(e, t, r = "distribution", n = []) {
      (0, Ee.FM)(e, t, r, ["commands_version:v2", `mcp_version:${(0, Ee.XP)()}`, ...n]);
    }