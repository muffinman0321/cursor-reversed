xae = W({
    "solidObservable.js"() {
      "use strict";

      I(), ti();
    }
  }),
  n7n,
  GEt,
  Vop,
  rZt = W({
    "multiDiffSourceResolverService.js"() {
      "use strict";

      I(), ii(), we(), nt(), n7n = vn("multiDiffSourceResolverService"), GEt = class {
        constructor(e, t, n, i, r, s, o) {
          if (this.originalUri = e, this.modifiedUri = t, this.goToFileUri = n, this.contextKeys = i, this.status = r, this.originalContents = s, this.modifiedContents = o, !e && !t) throw new ld("Invalid arguments");
        }
        getKey() {
          return JSON.stringify([this.modifiedUri?.toString(), this.originalUri?.toString()]);
        }
      }, Vop = class {
        constructor() {
          this._resolvers = new Set();
        }
        registerResolver(e) {
          if (this._resolvers.has(e)) throw new ld("Duplicate resolver");
          return this._resolvers.add(e), en(() => this._resolvers.delete(e));
        }
        resolve(e) {
          for (const t of this._resolvers) if (t.canHandleUri(e)) return t.resolveDiffSource(e);
          return Promise.resolve(void 0);
        }
      };
    }
  }),
  lUo,
  qop = W({
    "conversations_connectweb.js"() {
      "use strict";

      I(), Ovo(), yi(), lUo = {
        typeName: "aiserver.v1.ConversationsService",
        methods: {
          getCommitMetrics: {
            name: "GetCommitMetrics",
            I: Lvo,
            O: Nvo,
            kind: se.Unary
          },
          getCommitMetricsByFilePath: {
            name: "GetCommitMetricsByFilePath",
            I: Vnh,
            O: Nvo,
            kind: se.Unary
          }
        }
      };
    }
  }),
  i7n,
  zop,
  Kop,
  uUo,
  dUo,
  r7n,
  sZt,
  hUo,
  pUo,
  s7n,
  o7n,
  Yop,
  Xop,
  Zop,
  mUo,
  Qop,
  gUo,
  Jop,
  fUo,
  eap,
  tap,
  vUo,
  _Uo,
  bUo,
  yUo,
  nap,
  SUo,
  iap,
  kUo = W({
    "customer_evals_pb.js"() {
      "use strict";

      I(), yi(), Fx(), i7n = S.makeEnum("aiserver.v1.CustomerEvalStaticMetricKey", [{
        no: 0,
        name: "CUSTOMER_EVAL_STATIC_METRIC_KEY_UNSPECIFIED",
        localName: "UNSPECIFIED"
      }, {
        no: 1,
        name: "CUSTOMER_EVAL_STATIC_METRIC_KEY_TOOL_CALL_COUNT",
        localName: "TOOL_CALL_COUNT"
      }]), zop = S.makeMessageType("aiserver.v1.CustomerEvalOwner", () => [{
        no: 1,
        name: "user_id",
        kind: "scalar",
        T: 5,
        oneof: "owner"
      }, {
        no: 2,
        name: "team_id",
        kind: "scalar",
        T: 5,
        oneof: "owner"
      }]), Kop = S.makeMessageType("aiserver.v1.CustomerEvalAbsoluteTimeWindow", () => [{
        no: 1,
        name: "start_at",
        kind: "message",
        T: Mr
      }, {
        no: 2,
        name: "end_at",
        kind: "message",
        T: Mr
      }]), uUo = S.makeMessageType("aiserver.v1.CustomerEvalAutomationSelector", () => [{
        no: 1,
        name: "automation_id",
        kind: "scalar",
        T: 9
      }]), dUo = S.makeMessageType("aiserver.v1.CustomerEvalCreatedByUsersSelector", () => [{
        no: 1,
        name: "user_ids",
        kind: "scalar",
        T: 5,
        repeated: !0
      }]), r7n = S.makeMessageType("aiserver.v1.CustomerEvalSelector", () => [{
        no: 1,
        name: "automation",
        kind: "message",
        T: uUo,
        oneof: "source"
      }, {
        no: 4,
        name: "created_by_users",
        kind: "message",
        T: dUo,
        oneof: "source"
      }, {
        no: 2,
        name: "time_window",
        kind: "message",
        T: Kop
      }, {
        no: 3,
        name: "environment_public_ids",
        kind: "scalar",
        T: 9,
        repeated: !0
      }]), sZt = S.makeMessageType("aiserver.v1.CustomerEvalSchedule", () => [{
        no: 1,
        name: "cron",
        kind: "scalar",
        T: 9
      }]), hUo = S.makeMessageType("aiserver.v1.CustomerEvalJudgedMetric", () => [{
        no: 1,
        name: "name",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "min",
        kind: "scalar",
        T: 1
      }, {
        no: 3,
        name: "max",
        kind: "scalar",
        T: 1
      }, {
        no: 4,
        name: "prompt",
        kind: "scalar",
        T: 9
      }]), pUo = S.makeMessageType("aiserver.v1.CustomerEvalStaticMetric", () => [{
        no: 1,
        name: "key",
        kind: "enum",
        T: S.getEnumType(i7n)
      }]), s7n = S.makeMessageType("aiserver.v1.CustomerEvalMetric", () => [{
        no: 1,
        name: "judged",
        kind: "message",
        T: hUo,
        oneof: "metric"
      }, {
        no: 2,
        name: "static",
        kind: "message",
        T: pUo,
        oneof: "metric"
      }]), o7n = S.makeMessageType("aiserver.v1.CustomerEvalDefinition", () => [{
        no: 1,
        name: "customer_eval_definition_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "revision",
        kind: "scalar",
        T: 5
      }, {
        no: 3,
        name: "name",
        kind: "scalar",
        T: 9
      }, {
        no: 4,
        name: "description",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 5,
        name: "owner",
        kind: "message",
        T: zop
      }, {
        no: 6,
        name: "target_spec",
        kind: "message",
        T: r7n
      }, {
        no: 7,
        name: "ownership_scope",
        kind: "enum",
        T: S.getEnumType(nz)
      }, {
        no: 8,
        name: "environment_public_ids",
        kind: "scalar",
        T: 9,
        repeated: !0
      }, {
        no: 9,
        name: "schedule",
        kind: "message",
        T: sZt,
        opt: !0
      }, {
        no: 10,
        name: "metrics",
        kind: "message",
        T: s7n,
        repeated: !0
      }]), Yop = S.makeMessageType("aiserver.v1.CustomerEvalCap", () => [{
        no: 1,
        name: "max_judged_spawns",
        kind: "scalar",
        T: 5
      }]), Xop = S.makeMessageType("aiserver.v1.CustomerEvalMetricAggregate", () => [{
        no: 1,
        name: "name",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "avg",
        kind: "scalar",
        T: 1
      }, {
        no: 3,
        name: "failure_count",
        kind: "scalar",
        T: 5
      }, {
        no: 4,
        name: "reason",
        kind: "scalar",
        T: 9,
        opt: !0
      }]), Zop = S.makeMessageType("aiserver.v1.CustomerEvalRunSnapshot", () => [{
        no: 1,
        name: "metrics",
        kind: "message",
        T: Xop,
        repeated: !0
      }]), mUo = S.makeMessageType("aiserver.v1.CreateCustomerEvalDefinitionRequest", () => [{
        no: 1,
        name: "name",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "description",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 3,
        name: "automation_id",
        kind: "scalar",
        T: 9
      }, {
        no: 4,
        name: "environment_public_ids",
        kind: "scalar",
        T: 9,
        repeated: !0
      }, {
        no: 5,
        name: "metrics",
        kind: "message",
        T: s7n,
        repeated: !0
      }, {
        no: 6,
        name: "schedule",
        kind: "message",
        T: sZt,
        opt: !0
      }, {
        no: 7,
        name: "team_id",
        kind: "scalar",
        T: 5,
        opt: !0
      }, {
        no: 8,
        name: "target_spec",
        kind: "message",
        T: r7n,
        opt: !0
      }]), Qop = S.makeMessageType("aiserver.v1.CreateCustomerEvalDefinitionResponse", () => [{
        no: 1,
        name: "definition",
        kind: "message",
        T: o7n
      }]), gUo = S.makeMessageType("aiserver.v1.UpdateCustomerEvalDefinitionScheduleRequest", () => [{
        no: 1,
        name: "definition_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "schedule",
        kind: "message",
        T: sZt,
        opt: !0
      }, {
        no: 3,
        name: "team_id",
        kind: "scalar",
        T: 5,
        opt: !0
      }]), Jop = S.makeMessageType("aiserver.v1.UpdateCustomerEvalDefinitionScheduleResponse", () => [{
        no: 1,
        name: "definition",
        kind: "message",
        T: o7n
      }]), fUo = S.makeMessageType("aiserver.v1.TriggerCustomerEvalRunRequest", () => [{
        no: 1,
        name: "definition_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "run_id",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 3,
        name: "team_id",
        kind: "scalar",
        T: 5,
        opt: !0
      }, {
        no: 4,
        name: "cap",
        kind: "message",
        T: Yop,
        opt: !0
      }]), eap = S.makeMessageType("aiserver.v1.TriggerCustomerEvalRunResponse", () => [{
        no: 1,
        name: "definition_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "run_id",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "workflow_id",
        kind: "scalar",
        T: 9
      }, {
        no: 4,
        name: "temporal_run_id",
        kind: "scalar",
        T: 9
      }]), tap = S.makeMessageType("aiserver.v1.GetCustomerEvalRunAggregatesRequest", () => [{
        no: 1,
        name: "run_id",
        kind: "scalar",
        T: 9,
        oneof: "target"
      }, {
        no: 2,
        name: "latest_for_definition_id",
        kind: "scalar",
        T: 9,
        oneof: "target"
      }, {
        no: 3,
        name: "team_id",
        kind: "scalar",
        T: 5,
        opt: !0
      }]), vUo = S.makeMessageType("aiserver.v1.GetCustomerEvalRunAggregatesResponse", () => [{
        no: 1,
        name: "run_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "definition_id",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "status",
        kind: "scalar",
        T: 9
      }, {
        no: 4,
        name: "snapshot",
        kind: "message",
        T: Zop
      }, {
        no: 5,
        name: "selected_count",
        kind: "scalar",
        T: 5,
        opt: !0
      }, {
        no: 6,
        name: "started_at",
        kind: "message",
        T: Mr
      }, {
        no: 7,
        name: "completed_at",
        kind: "message",
        T: Mr,
        opt: !0
      }]), _Uo = S.makeMessageType("aiserver.v1.GetCustomerEvalDefinitionRequest", () => [{
        no: 1,
        name: "definition_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "team_id",
        kind: "scalar",
        T: 5,
        opt: !0
      }]), bUo = S.makeMessageType("aiserver.v1.GetCustomerEvalDefinitionResponse", () => [{
        no: 1,
        name: "definition",
        kind: "message",
        T: o7n
      }, {
        no: 2,
        name: "viewer_can_edit",
        kind: "scalar",
        T: 8
      }]), yUo = S.makeMessageType("aiserver.v1.ListCustomerEvalDefinitionsRequest", () => [{
        no: 1,
        name: "team_id",
        kind: "scalar",
        T: 5,
        opt: !0
      }]), nap = S.makeMessageType("aiserver.v1.ListCustomerEvalDefinitionsResponse", () => [{
        no: 1,
        name: "definitions",
        kind: "message",
        T: o7n,
        repeated: !0
      }]), SUo = S.makeMessageType("aiserver.v1.ListCustomerEvalRunsRequest", () => [{
        no: 1,
        name: "definition_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "team_id",
        kind: "scalar",
        T: 5,
        opt: !0
      }, {
        no: 3,
        name: "limit",
        kind: "scalar",
        T: 5,
        opt: !0
      }, {
        no: 4,
        name: "cursor",
        kind: "scalar",
        T: 9,
        opt: !0
      }]), iap = S.makeMessageType("aiserver.v1.ListCustomerEvalRunsResponse", () => [{
        no: 1,
        name: "runs",
        kind: "message",
        T: vUo,
        repeated: !0
      }, {
        no: 2,
        name: "next_cursor",
        kind: "scalar",
        T: 9,
        opt: !0
      }]);
    }
  }),
  Tc,
  Ndr,
  EH = W({
    "origin_common_pb.js"() {
      "use strict";

      I(), yi(), Tc = S.makeMessageType("origin.v1.ClientRepoIdentifier", () => [{
        no: 1,
        name: "org",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "name",
        kind: "scalar",
        T: 9
      }]), Ndr = S.makeMessageType("origin.v1.GithubRepoIdentifier", () => [{
        no: 1,
        name: "owner",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "repo",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "enterprise_id",
        kind: "scalar",
        T: 9,
        opt: !0
      }]);
    }
  }),
  rap,
  yHe,
  jEt,
  wUo,
  sap,
  oap,
  Hye,
  a7n,
  aap,
  cap,
  lap,
  CUo,
  uap,
  TUo,
  Odr,
  dap,
  hap,
  pap,
  map,
  gap,
  fap,
  vap,
  _ap,
  bap,
  yap,
  EUo,
  Sap,
  kap,
  wap,
  Cap,
  Tap,
  Eap,
  Iap,
  xap,
  Aap,
  Rap,
  Dap,
  Pap,
  Lap,
  Nap,
  Oap,
  Fap,
  Bap,
  oZt,
  Uap,
  $ap,
  Hap,
  Wap,
  Dpe,
  Gap,
  jap,
  Vap,
  qap,
  zap,
  Kap,
  Yap,
  Xap,
  Zap,
  Qap,
  Jap,
  c7n,
  ecp,
  tcp,
  ncp,
  icp,
  rcp,
  scp,
  ocp,
  Fdr,
  Bdr,
  IUo,
  acp,
  ccp,
  lcp,
  Ppe,
  ucp,
  dcp,
  hcp,
  pcp,
  mcp,
  gcp,
  fcp,
  vcp,
  _cp,
  bcp,
  ycp,
  Scp,
  kcp,
  wcp,
  Ccp