of = $e.makeMessageType("aiserver.v1.CreatePlanResult.Rejected", [], {
      localName: "CreatePlanResult_Rejected"
    }),
    rf = $e.makeMessageType("aiserver.v1.CreatePlanResult.Modified", () => [{
      no: 1,
      name: "new_plan",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "final_todos",
      kind: "message",
      T: bN,
      repeated: !0
    }], {
      localName: "CreatePlanResult_Modified"
    }),
    tf = $e.makeMessageType("aiserver.v1.CreatePlanStream", []),
    mf = $e.makeMessageType("aiserver.v1.ReadProjectParams", []),
    lf = $e.makeMessageType("aiserver.v1.ReadProjectResult", () => [{
      no: 1,
      name: "plan",
      kind: "scalar",
      T: 9
    }]),
    df = $e.makeMessageType("aiserver.v1.ReadProjectStream", []),
    cf = $e.makeMessageType("aiserver.v1.UpdateProjectStringReplacement", () => [{
      no: 1,
      name: "old_string",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "new_string",
      kind: "scalar",
      T: 9
    }]),
    Tf = $e.makeMessageType("aiserver.v1.UpdateProjectParams", () => [{
      no: 1,
      name: "string_replacements",
      kind: "message",
      T: cf,
      repeated: !0
    }, {
      no: 2,
      name: "summary",
      kind: "scalar",
      T: 9
    }]),
    pf = $e.makeMessageType("aiserver.v1.UpdateProjectResult", () => [{
      no: 1,
      name: "success",
      kind: "scalar",
      T: 8
    }, {
      no: 2,
      name: "updated_plan",
      kind: "scalar",
      T: 9
    }]),
    _f = $e.makeMessageType("aiserver.v1.UpdateProjectStream", []),
    kf = $e.makeMessageType("aiserver.v1.AskQuestionParams", () => [{
      no: 1,
      name: "title",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "questions",
      kind: "message",
      T: uf,
      repeated: !0
    }, {
      no: 3,
      name: "run_async",
      kind: "scalar",
      T: 8
    }]),
    uf = $e.makeMessageType("aiserver.v1.AskQuestionParams.Question", () => [{
      no: 1,
      name: "id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "prompt",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "options",
      kind: "message",
      T: gf,
      repeated: !0
    }, {
      no: 4,
      name: "allow_multiple",
      kind: "scalar",
      T: 8
    }], {
      localName: "AskQuestionParams_Question"
    }),
    gf = $e.makeMessageType("aiserver.v1.AskQuestionParams.Option", () => [{
      no: 1,
      name: "id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "label",
      kind: "scalar",
      T: 9
    }], {
      localName: "AskQuestionParams_Option"
    }),
    Ef = $e.makeMessageType("aiserver.v1.AskQuestionResult", () => [{
      no: 1,
      name: "answers",
      kind: "message",
      T: vf,
      repeated: !0
    }, {
      no: 2,
      name: "is_async",
      kind: "scalar",
      T: 8
    }]),
    vf = $e.makeMessageType("aiserver.v1.AskQuestionResult.Answer", () => [{
      no: 1,
      name: "question_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "selected_option_ids",
      kind: "scalar",
      T: 9,
      repeated: !0
    }, {
      no: 3,
      name: "freeform_text",
      kind: "scalar",
      T: 9,
      opt: !0
    }], {
      localName: "AskQuestionResult_Answer"
    }),
    yf = $e.makeMessageType("aiserver.v1.AskQuestionStream", () => [{
      no: 1,
      name: "params",
      kind: "message",
      T: kf
    }]),
    Sf = $e.makeMessageType("aiserver.v1.SwitchModeParams", () => [{
      no: 1,
      name: "from_mode_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "to_mode_id",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "explanation",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    Rf = $e.makeMessageType("aiserver.v1.SwitchModeResult", () => [{
      no: 1,
      name: "from_mode_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "to_mode_id",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "auto_approved",
      kind: "scalar",
      T: 8
    }, {
      no: 4,
      name: "user_approved",
      kind: "scalar",
      T: 8
    }]),
    If = $e.makeMessageType("aiserver.v1.SwitchModeStream", () => [{
      no: 1,
      name: "params",
      kind: "message",
      T: Sf
    }]),
    Nf = $e.makeMessageType("aiserver.v1.ComputerUseParams", () => [{
      no: 1,
      name: "actions",
      kind: "message",
      T: Yd,
      repeated: !0
    }]),
    ff = $e.makeMessageType("aiserver.v1.ComputerUseResult", () => [{
      no: 1,
      name: "success",
      kind: "message",
      T: sc,
      oneof: "result"
    }, {
      no: 2,
      name: "error",
      kind: "message",
      T: oc,
      oneof: "result"
    }]),
    Of = $e.makeMessageType("aiserver.v1.ComputerUseStream", () => [{
      no: 1,
      name: "params",
      kind: "message",
      T: Nf
    }]),
    hf = $e.makeMessageType("aiserver.v1.WriteShellStdinStream", () => [{
      no: 1,
      name: "params",
      kind: "message",
      T: tc
    }]),
    Af = $e.makeMessageType("aiserver.v1.WebFetchParams", () => [{
      no: 1,
      name: "url",
      kind: "scalar",
      T: 9
    }]),
    Mf = $e.makeMessageType("aiserver.v1.WebFetchResult", () => [{
      no: 1,
      name: "url",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "markdown",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 3,
      name: "error",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    Cf = $e.makeMessageType("aiserver.v1.WebFetchStream", () => [{
      no: 1,
      name: "params",
      kind: "message",
      T: Af
    }]),
    bf = $e.makeMessageType("aiserver.v1.ReportBugfixResultsParams", () => [{
      no: 1,
      name: "summary",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "results",
      kind: "message",
      T: xc,
      repeated: !0
    }]),
    Uf = $e.makeMessageType("aiserver.v1.ReportBugfixResultsResult", () => [{
      no: 1,
      name: "success",
      kind: "message",
      T: Kc,
      oneof: "result"
    }, {
      no: 2,
      name: "error",
      kind: "message",
      T: Yc,
      oneof: "result"
    }]),
    Pf = $e.makeMessageType("aiserver.v1.ReportBugfixResultsStream", () => [{
      no: 1,
      name: "params",
      kind: "message",
      T: bf
    }]),
    Df = $e.makeMessageType("aiserver.v1.McpAuthParams", () => [{
      no: 1,
      name: "server_identifier",
      kind: "scalar",
      T: 9
    }]),
    Lf = $e.makeMessageType("aiserver.v1.McpAuthResult", () => [{
      no: 1,
      name: "success",
      kind: "scalar",
      T: 8
    }, {
      no: 2,
      name: "message",
      kind: "scalar",
      T: 9
    }]),
    Gf = $e.makeMessageType("aiserver.v1.McpAuthStream", []),
    wf = $e.makeMessageType("aiserver.v1.ConnectScmParams", () => [{
      no: 1,
      name: "github",
      kind: "message",
      T: Ff
    }, {
      no: 2,
      name: "provider",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 3,
      name: "provider_instance",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 4,
      name: "reconnect",
      kind: "scalar",
      T: 8,
      opt: !0
    }, {
      no: 5,
      name: "instance_host",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    Ff = $e.makeMessageType("aiserver.v1.ConnectScmGithub", () => [{
      no: 1,
      name: "repository",
      kind: "message",
      T: Bf
    }, {
      no: 2,
      name: "ghe_application",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    Bf = $e.makeMessageType("aiserver.v1.ConnectScmGithubRepository", () => [{
      no: 1,
      name: "owner",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "repo",
      kind: "scalar",
      T: 9
    }]),
    qf = $e.makeMessageType("aiserver.v1.ConnectScmResult", () => [{
      no: 1,
      name: "success",
      kind: "scalar",
      T: 8
    }, {
      no: 2,
      name: "message",
      kind: "scalar",
      T: 9
    }]),
    xf = $e.makeMessageType("aiserver.v1.ConnectScmStream", [])