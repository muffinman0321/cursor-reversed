function nC(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new j.vq({
          absPath: e.absPath.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          childrenDirs: e.childrenDirs.map(e => nC(e, t, r)),
          childrenFiles: e.childrenFiles.map(e => function (e, t, r) {
            const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
              o = r?.enforcing;
            return new j.ur({
              name: e.name.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: o
              }),
              terminalMetadata: void 0 !== e.terminalMetadata ? dC(e.terminalMetadata, t, r) : void 0
            });
          }(e, t, r)),
          childrenWereProcessed: e.childrenWereProcessed,
          fullSubtreeExtensionCounts: Object.fromEntries(e.fullSubtreeExtensionCounts.entries()),
          numFiles: e.numFiles
        });
      }
      function oC(e, t) {
        return {
          _privacyMode: t,
          path: br(e.path, Vt.PATH, "path", t),
          error: br(e.error, Vt.CODE, "error", t)
        };
      }
      function sC(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new j.uj({
          path: e.path.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      function iC(e, t) {
        return {
          _privacyMode: t,
          path: br(e.path, Vt.PATH, "path", t),
          reason: br(e.reason, Vt.CODE, "reason", t)
        };
      }
      function aC(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new j.k2({
          path: e.path.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          reason: e.reason.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      function lC(e, t) {
        return {
          _privacyMode: t,
          directoryTreeRoot: void 0 !== e.directoryTreeRoot ? rC(e.directoryTreeRoot, t) : void 0
        };
      }
      function cC(e, t, r) {
        return new j.ze({
          directoryTreeRoot: void 0 !== e.directoryTreeRoot ? nC(e.directoryTreeRoot, t, r) : void 0
        });
      }
      function uC(e, t) {
        return {
          _privacyMode: t,
          cwd: void 0 !== e.cwd ? br(e.cwd, Vt.PATH, "cwd", t) : void 0,
          lastCommands: e.lastCommands.map(e => pC(e, t)),
          lastModifiedMs: e.lastModifiedMs,
          currentCommand: void 0 !== e.currentCommand ? pC(e.currentCommand, t) : void 0
        };
      }
      function dC(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new j.Y$({
          cwd: e.cwd?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          lastCommands: e.lastCommands.map(e => hC(e, t, r)),
          lastModifiedMs: e.lastModifiedMs,
          currentCommand: void 0 !== e.currentCommand ? hC(e.currentCommand, t, r) : void 0
        });
      }
      function pC(e, t) {
        return {
          _privacyMode: t,
          command: br(e.command, Vt.CODE, "command", t),
          exitCode: e.exitCode,
          timestampMs: e.timestampMs,
          durationMs: e.durationMs
        };
      }
      function hC(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new j.Sf({
          command: e.command.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          exitCode: e.exitCode,
          timestampMs: e.timestampMs,
          durationMs: e.durationMs
        });
      }
      var mC = r(14151);
      function fC(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? YE(e.args, t) : void 0,
          result: void 0 !== e.result ? KE(e.result, t) : void 0
        };
      }
      function gC(e, t, r) {
        return new mC.q({
          args: void 0 !== e.args ? VE(e.args, t, r) : void 0,
          result: void 0 !== e.result ? XE(e.result, t, r) : void 0
        });
      }
      var yC = r(34175);
      function vC(e, t) {
        return {
          _privacyMode: t,
          name: e.name,
          providerIdentifier: e.providerIdentifier,
          toolName: e.toolName,
          description: br(e.description, Vt.CODE, "description", t),
          inputSchema: e.inputSchema?.toJson(),
          inputSchemaJson: e.inputSchemaJson,
          outputSchemaJson: e.outputSchemaJson,
          annotationsJson: e.annotationsJson,
          metaJson: void 0 !== e.metaJson ? br(e.metaJson, Vt.CODE, "meta_json", t) : void 0
        };
      }
      function wC(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new yC.gd({
          name: e.name,
          providerIdentifier: e.providerIdentifier,
          toolName: e.toolName,
          description: e.description.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          inputSchema: void 0 !== e.inputSchema ? M.Value.fromJson(e.inputSchema) : void 0,
          inputSchemaJson: e.inputSchemaJson,
          outputSchemaJson: e.outputSchemaJson,
          annotationsJson: e.annotationsJson,
          metaJson: e.metaJson?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      function bC(e, t) {
        return {
          _privacyMode: t,
          serverName: e.serverName,
          serverIdentifier: e.serverIdentifier,
          folderPath: void 0 !== e.folderPath ? br(e.folderPath, Vt.PATH, "folder_path", t) : void 0,
          serverUseInstructions: void 0 !== e.serverUseInstructions ? br(e.serverUseInstructions, Vt.CODE, "server_use_instructions", t) : void 0,
          tools: e.tools.map(e => function (e, t) {
            return {
              _privacyMode: t,
              toolName: e.toolName,
              definitionPath: void 0 !== e.definitionPath ? br(e.definitionPath, Vt.PATH, "definition_path", t) : void 0,
              description: e.description,
              inputSchema: e.inputSchema?.toJson(),
              inputSchemaJson: e.inputSchemaJson,
              annotationsJson: e.annotationsJson
            };
          }(e, t)),
          plugin: e.plugin,
          marketplace: e.marketplace,
          pluginDbId: e.pluginDbId,
          marketplaceId: e.marketplaceId
        };
      }
      function _C(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new yC.UC({
          serverName: e.serverName,
          serverIdentifier: e.serverIdentifier,
          folderPath: e.folderPath?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          serverUseInstructions: e.serverUseInstructions?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          tools: e.tools.map(e => function (e, t, r) {
            const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
              o = r?.enforcing;
            return new yC.E$({
              toolName: e.toolName,
              definitionPath: e.definitionPath?.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: o
              }),
              description: e.description,
              inputSchema: void 0 !== e.inputSchema ? M.Value.fromJson(e.inputSchema) : void 0,
              inputSchemaJson: e.inputSchemaJson,
              annotationsJson: e.annotationsJson
            });
          }(e, t, r)),
          plugin: e.plugin,
          marketplace: e.marketplace,
          pluginDbId: e.pluginDbId,
          marketplaceId: e.marketplaceId
        });
      }
      function SC(e, t) {
        return {
          _privacyMode: t,
          enabled: e.enabled,
          workspaceProjectDir: br(e.workspaceProjectDir, Vt.PATH, "workspace_project_dir", t),
          mcpDescriptors: e.mcpDescriptors.map(e => bC(e, t))
        };
      }
      function xC(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new yC.Is({
          enabled: e.enabled,
          workspaceProjectDir: e.workspaceProjectDir.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          mcpDescriptors: e.mcpDescriptors.map(e => _C(e, t, r))
        });
      }
      function kC(e, t) {
        return {
          _privacyMode: t,
          enabled: e.enabled,
          mcpDescriptors: e.mcpDescriptors.map(e => bC(e, t))
        };
      }
      function TC(e, t, r) {
        return new yC.U_({
          enabled: e.enabled,
          mcpDescriptors: e.mcpDescriptors.map(e => _C(e, t, r))
        });
      }
      function EC(e, t) {
        return {
          _privacyMode: t,
          serverIdentifier: e.serverIdentifier,
          toolCallId: e.toolCallId
        };
      }
      function CC(e, t, r) {
        return new We.QZ({
          serverIdentifier: e.serverIdentifier,
          toolCallId: e.toolCallId
        });
      }
      function IC(e, t) {
        return {
          _privacyMode: t,
          result: AC(e.result, t)
        };
      }
      function AC(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: RC(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: DC(e.value, t)
            };
          case "rejected":
            return {
              case: "rejected",
              value: FC(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function PC(e, t, r) {
        return new We.wT({
          result: MC(e.result, t, r)
        });
      }
      function MC(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: OC(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: NC(e.value, t, r)
            };
          case "rejected":
            return {
              case: "rejected",
              value: LC(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function RC(e, t) {
        return {
          _privacyMode: t,
          serverIdentifier: e.serverIdentifier
        };
      }
      function OC(e, t, r) {
        return new We.Ib({
          serverIdentifier: e.serverIdentifier
        });
      }
      function DC(e, t) {
        return {
          _privacyMode: t,
          error: br(e.error, Vt.CODE, "error", t)
        };
      }
      function NC(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new We.vP({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      function FC(e, t) {
        return {
          _privacyMode: t,
          reason: br(e.reason, Vt.CODE, "reason", t)
        };
      }
      function LC(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new We.P2({
          reason: e.reason.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      function UC(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? EC(e.args, t) : void 0,
          result: void 0 !== e.result ? IC(e.result, t) : void 0
        };
      }
      function BC(e, t, r) {
        return new We.NX({
          args: void 0 !== e.args ? CC(e.args) : void 0,
          result: void 0 !== e.result ? PC(e.result, t, r) : void 0
        });
      }
      function $C(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? EC(e.args, t) : void 0
        };
      }
      function qC(e, t) {
        return {
          _privacyMode: t,
          result: jC(e.result, t)
        };
      }
      function jC(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "approved":
            return {
              case: "approved",
              value: HC(e.value, t)
            };
          case "rejected":
            return {
              case: "rejected",
              value: GC(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function JC(e, t, r) {
        return new We.h({
          result: zC(e.result, t, r)
        });
      }
      function zC(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "approved":
            return {
              case: "approved",
              value: WC(e.value, t, r)
            };
          case "rejected":
            return {
              case: "rejected",
              value: YC(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function HC(e, t) {
        return {
          _privacyMode: t
        };
      }
      function WC(e, t, r) {
        return new We.D5({});
      }
      function GC(e, t) {
        return {
          _privacyMode: t,
          reason: br(e.reason, Vt.CODE, "reason", t)
        };
      }
      function YC(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new We.OI({
          reason: e.reason.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      var VC = r(11197);
      function KC(e, t) {
        return {
          _privacyMode: t,
          name: e.name,
          args: new Map(Object.entries(e.args).map(([e, t]) => [e, t.toJson()])),
          toolCallId: e.toolCallId,
          providerIdentifier: e.providerIdentifier,
          toolName: e.toolName,
          smartModeApproval: void 0 !== e.smartModeApproval ? Hf(e.smartModeApproval, t) : void 0,
          smartModeApprovalOnly: e.smartModeApprovalOnly,
          skipApproval: e.skipApproval,
          serverIdentifier: e.serverIdentifier,
          symbolicPathArguments: e.symbolicPathArguments.map(e => function (e, t) {
            return {
              _privacyMode: t,
              path: br(e.path, Vt.PATH, "path", t),
              sha256: e.sha256,
              sizeBytes: e.sizeBytes
            };
          }(e, t)),
          argumentsRepaired: e.argumentsRepaired
        };
      }
      function ZC(e, t, r) {
        return new VC.E_({
          name: e.name,
          args: Object.fromEntries(Array.from(e.args.entries()).map(([e, t]) => [e, M.Value.fromJson(t)])),
          toolCallId: e.toolCallId,
          providerIdentifier: e.providerIdentifier,
          toolName: e.toolName,
          smartModeApproval: void 0 !== e.smartModeApproval ? Wf(e.smartModeApproval, t, r) : void 0,
          smartModeApprovalOnly: e.smartModeApprovalOnly,
          skipApproval: e.skipApproval,
          serverIdentifier: e.serverIdentifier,
          symbolicPathArguments: e.symbolicPathArguments.map(e => function (e, t, r) {
            const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
              o = r?.enforcing;
            return new VC.n({
              path: e.path.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: o
              }),
              sha256: e.sha256,
              sizeBytes: e.sizeBytes
            });
          }(e, t, r)),
          argumentsRepaired: e.argumentsRepaired
        });
      }
      function XC(e, t) {
        return {
          _privacyMode: t,
          text: br(e.text, Vt.CODE, "text", t),
          outputLocation: void 0 !== e.outputLocation ? Jf(e.outputLocation, t) : void 0
        };
      }
      function QC(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new VC.zN({
          text: e.text.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          outputLocation: void 0 !== e.outputLocation ? zf(e.outputLocation, t, r) : void 0
        });
      }
      function eI(e, t) {
        return {
          _privacyMode: t,
          data: _r(e.data, Vt.CODE, "data", t),
          mimeType: e.mimeType
        };
      }
      function tI(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new VC.do({
          data: e.data.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          mimeType: e.mimeType
        });
      }
      function rI(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "text":
            return {
              case: "text",
              value: XC(e.value, t)
            };
          case "image":
            return {
              case: "image",
              value: eI(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function nI(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "text":
            return {
              case: "text",
              value: QC(e.value, t, r)
            };
          case "image":
            return {
              case: "image",
              value: tI(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function oI(e, t) {
        return {
          _privacyMode: t,
          body: br(e.body, Vt.CODE, "body", t)
        };
      }
      function sI(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new VC.Kp({
          body: e.body.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      function iI(e, t) {
        return {
          _privacyMode: t,
          content: e.content.map(e => function (e, t) {
            return {
              _privacyMode: t,
              content: rI(e.content, t)
            };
          }(e, t)),
          isError: e.isError,
          structuredContent: e.structuredContent?.toJson(),
          systemReminders: e.systemReminders.map(e => oI(e, t))
        };
      }
      function aI(e, t, r) {
        return new VC.QW({
          content: e.content.map(e => function (e, t, r) {
            return new VC._Z({
              content: nI(e.content, t, r)
            });
          }(e, t, r)),
          isError: e.isError,
          structuredContent: void 0 !== e.structuredContent ? M.Struct.fromJson(e.structuredContent) : void 0,
          systemReminders: e.systemReminders.map(e => sI(e, t, r))
        });
      }
      function lI(e, t) {
        return {
          _privacyMode: t,
          reason: br(e.reason, Vt.CODE, "reason", t),
          isReadonly: e.isReadonly
        };
      }
      function cI(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new VC.xo({
          reason: e.reason.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          isReadonly: e.isReadonly
        });
      }
      function uI(e, t) {
        return {
          _privacyMode: t,
          error: br(e.error, Vt.CODE, "error", t),
          isReadonly: e.isReadonly
        };
      }
      function dI(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new VC.HQ({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          isReadonly: e.isReadonly
        });
      }
      function pI(e, t) {
        return {
          _privacyMode: t,
          server: e.server
        };
      }
      function hI(e, t, r) {
        return new VC.kj({
          server: e.server
        });
      }
      function mI(e, t) {
        return {
          _privacyMode: t,
          result: fI(e.result, t)
        };
      }
      function fI(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: vI(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: bI(e.value, t)
            };
          case "rejected":
            return {
              case: "rejected",
              value: SI(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function gI(e, t, r) {
        return new VC.kP({
          result: yI(e.result, t, r)
        });
      }
      function yI(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: wI(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: _I(e.value, t, r)
            };
          case "rejected":
            return {
              case: "rejected",
              value: xI(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function vI(e, t) {
        return {
          _privacyMode: t,
          resources: e.resources.map(e => function (e, t) {
            return {
              _privacyMode: t,
              uri: br(e.uri, Vt.PATH, "uri", t),
              name: e.name,
              description: void 0 !== e.description ? br(e.description, Vt.CODE, "description", t) : void 0,
              mimeType: e.mimeType,
              server: e.server,
              annotations: new Map(Object.entries(e.annotations).map(([e, r]) => [e, br(r, Vt.CODE, "annotations", t)]))
            };
          }(e, t))
        };
      }
      function wI(e, t, r) {
        return new VC.T2({
          resources: e.resources.map(e => function (e, t, r) {
            const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
              o = r?.enforcing;
            return new VC.X2({
              uri: e.uri.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: o
              }),
              name: e.name,
              description: e.description?.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: o
              }),
              mimeType: e.mimeType,
              server: e.server,
              annotations: Object.fromEntries(Array.from(e.annotations.entries()).map(([e, r]) => [e, r.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: o
              })]))
            });
          }(e, t, r))
        });
      }
      function bI(e, t) {
        return {
          _privacyMode: t,
          error: br(e.error, Vt.CODE, "error", t)
        };
      }
      function _I(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new VC.w2({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      function SI(e, t) {
        return {
          _privacyMode: t,
          reason: br(e.reason, Vt.CODE, "reason", t)
        };
      }
      function xI(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new VC.Is({
          reason: e.reason.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      function kI(e, t) {
        return {
          _privacyMode: t,
          server: e.server,
          uri: br(e.uri, Vt.PATH, "uri", t),
          downloadPath: void 0 !== e.downloadPath ? br(e.downloadPath, Vt.PATH, "download_path", t) : void 0,
          toolCallId: e.toolCallId,
          smartModeApproval: void 0 !== e.smartModeApproval ? Hf(e.smartModeApproval, t) : void 0
        };
      }
      function TI(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new VC.DI({
          server: e.server,
          uri: e.uri.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          downloadPath: e.downloadPath?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          toolCallId: e.toolCallId,
          smartModeApproval: void 0 !== e.smartModeApproval ? Wf(e.smartModeApproval, t, r) : void 0
        });
      }
      function EI(e, t) {
        return {
          _privacyMode: t,
          result: CI(e.result, t)
        };
      }
      function CI(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: PI(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: DI(e.value, t)
            };
          case "rejected":
            return {
              case: "rejected",
              value: FI(e.value, t)
            };
          case "notFound":
            return {
              case: "notFound",
              value: UI(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function II(e, t, r) {
        return new VC.ZD({
          result: AI(e.result, t, r)
        });
      }
      function AI(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: RI(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: NI(e.value, t, r)
            };
          case "rejected":
            return {
              case: "rejected",
              value: LI(e.value, t, r)
            };
          case "notFound":
            return {
              case: "notFound",
              value: BI(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function PI(e, t) {
        return {
          _privacyMode: t,
          uri: br(e.uri, Vt.PATH, "uri", t),
          name: e.name,
          description: void 0 !== e.description ? br(e.description, Vt.CODE, "description", t) : void 0,
          mimeType: e.mimeType,
          annotations: new Map(Object.entries(e.annotations).map(([e, r]) => [e, br(r, Vt.CODE, "annotations", t)])),
          downloadPath: void 0 !== e.downloadPath ? br(e.downloadPath, Vt.PATH, "download_path", t) : void 0,
          outputLocation: void 0 !== e.outputLocation ? Jf(e.outputLocation, t) : void 0,
          metaJson: void 0 !== e.metaJson ? br(e.metaJson, Vt.CODE, "meta_json", t) : void 0,
          content: MI(e.content, t)
        };
      }
      function MI(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "text":
            return {
              case: "text",
              value: br(e.value, Vt.CODE, "text", t)
            };
          case "blob":
            return {
              case: "blob",
              value: _r(e.value, Vt.CODE, "blob", t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function RI(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new VC.KZ({
          uri: e.uri.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          name: e.name,
          description: e.description?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          mimeType: e.mimeType,
          annotations: Object.fromEntries(Array.from(e.annotations.entries()).map(([e, r]) => [e, r.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })])),
          downloadPath: e.downloadPath?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          outputLocation: void 0 !== e.outputLocation ? zf(e.outputLocation, t, r) : void 0,
          metaJson: e.metaJson?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          content: OI(e.content, t, r)
        });
      }
      function OI(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "text":
            return {
              case: "text",
              value: e.value.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: o
              })
            };
          case "blob":
            return {
              case: "blob",
              value: e.value.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: o
              })
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function DI(e, t) {
        return {
          _privacyMode: t,
          uri: br(e.uri, Vt.PATH, "uri", t),
          error: br(e.error, Vt.CODE, "error", t)
        };
      }
      function NI(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new VC.Jx({
          uri: e.uri.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      function FI(e, t) {
        return {
          _privacyMode: t,
          uri: br(e.uri, Vt.PATH, "uri", t),
          reason: br(e.reason, Vt.CODE, "reason", t)
        };
      }
      function LI(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new VC.Dh({
          uri: e.uri.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          reason: e.reason.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      function UI(e, t) {
        return {
          _privacyMode: t,
          uri: br(e.uri, Vt.PATH, "uri", t)
        };
      }
      function BI(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new VC.ov({
          uri: e.uri.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      var $I = r(47103);
      function qI(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? pI(e.args, t) : void 0,
          result: void 0 !== e.result ? mI(e.result, t) : void 0
        };
      }
      function jI(e, t, r) {
        return new $I.c({
          args: void 0 !== e.args ? hI(e.args) : void 0,
          result: void 0 !== e.result ? gI(e.result, t, r) : void 0
        });
      }
      function JI(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? kI(e.args, t) : void 0,
          result: void 0 !== e.result ? EI(e.result, t) : void 0
        };
      }
      function zI(e, t, r) {
        return new $I.$({
          args: void 0 !== e.args ? TI(e.args, t, r) : void 0,
          result: void 0 !== e.result ? II(e.result, t, r) : void 0
        });
      }
      var HI = r(6060);
      function WI(e, t) {
        return {
          _privacyMode: t,
          error: br(e.error, Vt.CODE, "error", t),
          readToolDefReminder: br(e.readToolDefReminder, Vt.CODE, "read_tool_def_reminder", t),
          systemReminders: e.systemReminders.map(e => oI(e, t))
        };
      }
      function GI(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new HI.jZ({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          readToolDefReminder: e.readToolDefReminder.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          systemReminders: e.systemReminders.map(e => sI(e, t, r))
        });
      }
      function YI(e, t) {
        return {
          _privacyMode: t,
          result: VI(e.result, t)
        };
      }
      function VI(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: iI(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: WI(e.value, t)
            };
          case "rejected":
            return {
              case: "rejected",
              value: lI(e.value, t)
            };
          case "permissionDenied":
            return {
              case: "permissionDenied",
              value: uI(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function KI(e, t, r) {
        return new HI.QN({
          result: ZI(e.result, t, r)
        });
      }