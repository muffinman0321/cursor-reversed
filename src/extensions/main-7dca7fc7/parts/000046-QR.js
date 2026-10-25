QR = $e.makeMessageType("aiserver.v1.CreatePlanResult.Rejected", [], {
      localName: "CreatePlanResult_Rejected"
    }),
    zR = $e.makeMessageType("aiserver.v1.CreatePlanResult.Modified", () => [{
      no: 1,
      name: "new_plan",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "final_todos",
      kind: "message",
      T: RR,
      repeated: !0
    }], {
      localName: "CreatePlanResult_Modified"
    }),
    ZR = $e.makeMessageType("aiserver.v1.CreatePlanStream", []),
    eI = $e.makeMessageType("aiserver.v1.ReadProjectParams", []),
    aI = $e.makeMessageType("aiserver.v1.ReadProjectResult", () => [{
      no: 1,
      name: "plan",
      kind: "scalar",
      T: 9
    }]),
    nI = $e.makeMessageType("aiserver.v1.ReadProjectStream", []),
    oI = $e.makeMessageType("aiserver.v1.UpdateProjectStringReplacement", () => [{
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
    sI = $e.makeMessageType("aiserver.v1.UpdateProjectParams", () => [{
      no: 1,
      name: "string_replacements",
      kind: "message",
      T: oI,
      repeated: !0
    }, {
      no: 2,
      name: "summary",
      kind: "scalar",
      T: 9
    }]),
    tI = $e.makeMessageType("aiserver.v1.UpdateProjectResult", () => [{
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
    rI = $e.makeMessageType("aiserver.v1.UpdateProjectStream", []),
    iI = $e.makeMessageType("aiserver.v1.AskQuestionParams", () => [{
      no: 1,
      name: "title",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "questions",
      kind: "message",
      T: mI,
      repeated: !0
    }, {
      no: 3,
      name: "run_async",
      kind: "scalar",
      T: 8
    }]),
    mI = $e.makeMessageType("aiserver.v1.AskQuestionParams.Question", () => [{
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
      T: lI,
      repeated: !0
    }, {
      no: 4,
      name: "allow_multiple",
      kind: "scalar",
      T: 8
    }], {
      localName: "AskQuestionParams_Question"
    }),
    lI = $e.makeMessageType("aiserver.v1.AskQuestionParams.Option", () => [{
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
    dI = $e.makeMessageType("aiserver.v1.AskQuestionResult", () => [{
      no: 1,
      name: "answers",
      kind: "message",
      T: cI,
      repeated: !0
    }, {
      no: 2,
      name: "is_async",
      kind: "scalar",
      T: 8
    }]),
    cI = $e.makeMessageType("aiserver.v1.AskQuestionResult.Answer", () => [{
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
    TI = $e.makeMessageType("aiserver.v1.AskQuestionStream", () => [{
      no: 1,
      name: "params",
      kind: "message",
      T: iI
    }]),
    _I = $e.makeMessageType("aiserver.v1.SwitchModeParams", () => [{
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
    pI = $e.makeMessageType("aiserver.v1.SwitchModeResult", () => [{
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
    kI = $e.makeMessageType("aiserver.v1.SwitchModeStream", () => [{
      no: 1,
      name: "params",
      kind: "message",
      T: _I
    }]),
    uI = $e.makeMessageType("aiserver.v1.ComputerUseParams", () => [{
      no: 1,
      name: "actions",
      kind: "message",
      T: Fd,
      repeated: !0
    }]),
    gI = $e.makeMessageType("aiserver.v1.ComputerUseResult", () => [{
      no: 1,
      name: "success",
      kind: "message",
      T: Xd,
      oneof: "result"
    }, {
      no: 2,
      name: "error",
      kind: "message",
      T: $d,
      oneof: "result"
    }]),
    EI = $e.makeMessageType("aiserver.v1.ComputerUseStream", () => [{
      no: 1,
      name: "params",
      kind: "message",
      T: uI
    }]),
    vI = $e.makeMessageType("aiserver.v1.WriteShellStdinStream", () => [{
      no: 1,
      name: "params",
      kind: "message",
      T: zd
    }]),
    NI = $e.makeMessageType("aiserver.v1.WebFetchParams", () => [{
      no: 1,
      name: "url",
      kind: "scalar",
      T: 9
    }]),
    fI = $e.makeMessageType("aiserver.v1.WebFetchResult", () => [{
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
    yI = $e.makeMessageType("aiserver.v1.WebFetchStream", () => [{
      no: 1,
      name: "params",
      kind: "message",
      T: NI
    }]),
    SI = $e.makeMessageType("aiserver.v1.ReportBugfixResultsParams", () => [{
      no: 1,
      name: "summary",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "results",
      kind: "message",
      T: bc,
      repeated: !0
    }]),
    RI = $e.makeMessageType("aiserver.v1.ReportBugfixResultsResult", () => [{
      no: 1,
      name: "success",
      kind: "message",
      T: Lc,
      oneof: "result"
    }, {
      no: 2,
      name: "error",
      kind: "message",
      T: Fc,
      oneof: "result"
    }]),
    II = $e.makeMessageType("aiserver.v1.ReportBugfixResultsStream", () => [{
      no: 1,
      name: "params",
      kind: "message",
      T: SI
    }]),
    OI = $e.makeMessageType("aiserver.v1.McpAuthParams", () => [{
      no: 1,
      name: "server_identifier",
      kind: "scalar",
      T: 9
    }]),
    AI = $e.makeMessageType("aiserver.v1.McpAuthResult", () => [{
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
    CI = $e.makeMessageType("aiserver.v1.McpAuthStream", []),
    hI = $e.makeMessageType("aiserver.v1.ConnectScmParams", () => [{
      no: 1,
      name: "github",
      kind: "message",
      T: MI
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
    MI = $e.makeMessageType("aiserver.v1.ConnectScmGithub", () => [{
      no: 1,
      name: "repository",
      kind: "message",
      T: PI
    }, {
      no: 2,
      name: "ghe_application",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    PI = $e.makeMessageType("aiserver.v1.ConnectScmGithubRepository", () => [{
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
    DI = $e.makeMessageType("aiserver.v1.ConnectScmResult", () => [{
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
    bI = $e.makeMessageType("aiserver.v1.ConnectScmStream", [])