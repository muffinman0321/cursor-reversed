vv = ws.makeMessageType("agent.v1.GlobToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: gv
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: kv
      }])