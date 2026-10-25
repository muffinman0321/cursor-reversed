p(), le(), Ge(), re(), mr(), be(), oe(), fn(), Op(), yW(), bWe(), AWe(), Ek = {
        composerHeaders: {
          pkColumn: "composerId",
          columns: [{
            name: "workspaceId",
            type: "TEXT"
          }, {
            name: "createdAt",
            type: "INTEGER"
          }, {
            name: "lastUpdatedAt",
            type: "INTEGER"
          }, {
            name: "isArchived",
            type: "INTEGER"
          }, {
            name: "isSubagent",
            type: "INTEGER"
          }, {
            name: "recency",
            type: "INTEGER"
          }, {
            name: "checkpointAt",
            type: "INTEGER"
          }, {
            name: "subagentTypeName",
            type: "TEXT"
          }],
          indexes: [["workspaceId", "isSubagent", "isArchived", "recency"], ["recency", "composerId"]],
          conflictStrategy: "stickyArchiveRecency"
        }
      }, CW = class extends Error {}