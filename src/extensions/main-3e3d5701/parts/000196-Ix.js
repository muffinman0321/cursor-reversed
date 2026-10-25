function Ix(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new gx.vq({
          absPath: e.absPath.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          childrenDirs: e.childrenDirs.map(e => Ix(e, t, r)),
          childrenFiles: e.childrenFiles.map(e => function (e, t, r) {
            const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
              s = r?.enforcing;
            return new gx.ur({
              name: e.name.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              }),
              terminalMetadata: void 0 !== e.terminalMetadata ? Ox(e.terminalMetadata, t, r) : void 0
            });
          }(e, t, r)),
          childrenWereProcessed: e.childrenWereProcessed,
          fullSubtreeExtensionCounts: Object.fromEntries(e.fullSubtreeExtensionCounts.entries()),
          numFiles: e.numFiles
        });
      }
      function Tx(e, t) {
        return {
          _privacyMode: t,
          path: bt(e.path, Ye.PATH, "path", t),
          error: bt(e.error, Ye.CODE, "error", t)
        };
      }
      function Cx(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new gx.uj({
          path: e.path.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function Px(e, t) {
        return {
          _privacyMode: t,
          path: bt(e.path, Ye.PATH, "path", t),
          reason: bt(e.reason, Ye.CODE, "reason", t)
        };
      }
      function Ax(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new gx.k2({
          path: e.path.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          reason: e.reason.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function Rx(e, t) {
        return {
          _privacyMode: t,
          directoryTreeRoot: void 0 !== e.directoryTreeRoot ? Ex(e.directoryTreeRoot, t) : void 0
        };
      }
      function Mx(e, t, r) {
        return new gx.ze({
          directoryTreeRoot: void 0 !== e.directoryTreeRoot ? Ix(e.directoryTreeRoot, t, r) : void 0
        });
      }
      function Jx(e, t) {
        return {
          _privacyMode: t,
          cwd: void 0 !== e.cwd ? bt(e.cwd, Ye.PATH, "cwd", t) : void 0,
          lastCommands: e.lastCommands.map(e => Bx(e, t)),
          lastModifiedMs: e.lastModifiedMs,
          currentCommand: void 0 !== e.currentCommand ? Bx(e.currentCommand, t) : void 0
        };
      }
      function Ox(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new gx.Y$({
          cwd: e.cwd?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          lastCommands: e.lastCommands.map(e => Dx(e, t, r)),
          lastModifiedMs: e.lastModifiedMs,
          currentCommand: void 0 !== e.currentCommand ? Dx(e.currentCommand, t, r) : void 0
        });
      }
      function Bx(e, t) {
        return {
          _privacyMode: t,
          command: bt(e.command, Ye.CODE, "command", t),
          exitCode: e.exitCode,
          timestampMs: e.timestampMs,
          durationMs: e.durationMs
        };
      }
      function Dx(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new gx.Sf({
          command: e.command.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          exitCode: e.exitCode,
          timestampMs: e.timestampMs,
          durationMs: e.durationMs
        });
      }
      var qx = r(14151);
      function Nx(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? yx(e.args, t) : void 0,
          result: void 0 !== e.result ? vx(e.result, t) : void 0
        };
      }
      function Fx(e, t, r) {
        return new qx.q({
          args: void 0 !== e.args ? wx(e.args, t, r) : void 0,
          result: void 0 !== e.result ? bx(e.result, t, r) : void 0
        });
      }
      var Ux = r(13342),
        Lx = r(34175);
      function $x(e, t) {
        return {
          _privacyMode: t,
          name: e.name,
          providerIdentifier: e.providerIdentifier,
          toolName: e.toolName,
          description: bt(e.description, Ye.CODE, "description", t),
          inputSchema: e.inputSchema?.toJson(),
          inputSchemaJson: e.inputSchemaJson,
          outputSchemaJson: e.outputSchemaJson,
          annotationsJson: e.annotationsJson,
          metaJson: void 0 !== e.metaJson ? bt(e.metaJson, Ye.CODE, "meta_json", t) : void 0
        };
      }
      function jx(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Lx.gd({
          name: e.name,
          providerIdentifier: e.providerIdentifier,
          toolName: e.toolName,
          description: e.description.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          inputSchema: void 0 !== e.inputSchema ? Ux.Value.fromJson(e.inputSchema) : void 0,
          inputSchemaJson: e.inputSchemaJson,
          outputSchemaJson: e.outputSchemaJson,
          annotationsJson: e.annotationsJson,
          metaJson: e.metaJson?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function Gx(e, t) {
        return {
          _privacyMode: t,
          serverName: e.serverName,
          serverIdentifier: e.serverIdentifier,
          folderPath: void 0 !== e.folderPath ? bt(e.folderPath, Ye.PATH, "folder_path", t) : void 0,
          serverUseInstructions: void 0 !== e.serverUseInstructions ? bt(e.serverUseInstructions, Ye.CODE, "server_use_instructions", t) : void 0,
          tools: e.tools.map(e => function (e, t) {
            return {
              _privacyMode: t,
              toolName: e.toolName,
              definitionPath: void 0 !== e.definitionPath ? bt(e.definitionPath, Ye.PATH, "definition_path", t) : void 0,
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
      function zx(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Lx.UC({
          serverName: e.serverName,
          serverIdentifier: e.serverIdentifier,
          folderPath: e.folderPath?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          serverUseInstructions: e.serverUseInstructions?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          tools: e.tools.map(e => function (e, t, r) {
            const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
              s = r?.enforcing;
            return new Lx.E$({
              toolName: e.toolName,
              definitionPath: e.definitionPath?.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              }),
              description: e.description,
              inputSchema: void 0 !== e.inputSchema ? Ux.Value.fromJson(e.inputSchema) : void 0,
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
      function Wx(e, t) {
        return {
          _privacyMode: t,
          enabled: e.enabled,
          workspaceProjectDir: bt(e.workspaceProjectDir, Ye.PATH, "workspace_project_dir", t),
          mcpDescriptors: e.mcpDescriptors.map(e => Gx(e, t))
        };
      }
      function Hx(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Lx.Is({
          enabled: e.enabled,
          workspaceProjectDir: e.workspaceProjectDir.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          mcpDescriptors: e.mcpDescriptors.map(e => zx(e, t, r))
        });
      }
      function Kx(e, t) {
        return {
          _privacyMode: t,
          enabled: e.enabled,
          mcpDescriptors: e.mcpDescriptors.map(e => Gx(e, t))
        };
      }
      function Vx(e, t, r) {
        return new Lx.U_({
          enabled: e.enabled,
          mcpDescriptors: e.mcpDescriptors.map(e => zx(e, t, r))
        });
      }
      function Yx(e, t) {
        return {
          _privacyMode: t,
          serverIdentifier: e.serverIdentifier,
          toolCallId: e.toolCallId
        };
      }
      function Qx(e, t, r) {
        return new H.QZ({
          serverIdentifier: e.serverIdentifier,
          toolCallId: e.toolCallId
        });
      }
      function Xx(e, t) {
        return {
          _privacyMode: t,
          result: Zx(e.result, t)
        };
      }
      function Zx(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: rE(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: sE(e.value, t)
            };
          case "rejected":
            return {
              case: "rejected",
              value: iE(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function eE(e, t, r) {
        return new H.wT({
          result: tE(e.result, t, r)
        });
      }
      function tE(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: nE(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: oE(e.value, t, r)
            };
          case "rejected":
            return {
              case: "rejected",
              value: aE(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function rE(e, t) {
        return {
          _privacyMode: t,
          serverIdentifier: e.serverIdentifier
        };
      }
      function nE(e, t, r) {
        return new H.Ib({
          serverIdentifier: e.serverIdentifier
        });
      }
      function sE(e, t) {
        return {
          _privacyMode: t,
          error: bt(e.error, Ye.CODE, "error", t)
        };
      }
      function oE(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new H.vP({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function iE(e, t) {
        return {
          _privacyMode: t,
          reason: bt(e.reason, Ye.CODE, "reason", t)
        };
      }
      function aE(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new H.P2({
          reason: e.reason.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function cE(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? Yx(e.args, t) : void 0,
          result: void 0 !== e.result ? Xx(e.result, t) : void 0
        };
      }
      function lE(e, t, r) {
        return new H.NX({
          args: void 0 !== e.args ? Qx(e.args) : void 0,
          result: void 0 !== e.result ? eE(e.result, t, r) : void 0
        });
      }
      function uE(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? Yx(e.args, t) : void 0
        };
      }
      function dE(e, t) {
        return {
          _privacyMode: t,
          result: pE(e.result, t)
        };
      }
      function pE(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "approved":
            return {
              case: "approved",
              value: fE(e.value, t)
            };
          case "rejected":
            return {
              case: "rejected",
              value: yE(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function mE(e, t, r) {
        return new H.h({
          result: hE(e.result, t, r)
        });
      }
      function hE(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "approved":
            return {
              case: "approved",
              value: gE(e.value, t, r)
            };
          case "rejected":
            return {
              case: "rejected",
              value: wE(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function fE(e, t) {
        return {
          _privacyMode: t
        };
      }
      function gE(e, t, r) {
        return new H.D5({});
      }
      function yE(e, t) {
        return {
          _privacyMode: t,
          reason: bt(e.reason, Ye.CODE, "reason", t)
        };
      }
      function wE(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new H.OI({
          reason: e.reason.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      var vE = r(11197);
      function _E(e, t) {
        return {
          _privacyMode: t,
          name: e.name,
          args: new Map(Object.entries(e.args).map(([e, t]) => [e, t.toJson()])),
          toolCallId: e.toolCallId,
          providerIdentifier: e.providerIdentifier,
          toolName: e.toolName,
          smartModeApproval: void 0 !== e.smartModeApproval ? cm(e.smartModeApproval, t) : void 0,
          smartModeApprovalOnly: e.smartModeApprovalOnly,
          skipApproval: e.skipApproval,
          serverIdentifier: e.serverIdentifier,
          symbolicPathArguments: e.symbolicPathArguments.map(e => function (e, t) {
            return {
              _privacyMode: t,
              path: bt(e.path, Ye.PATH, "path", t),
              sha256: e.sha256,
              sizeBytes: e.sizeBytes
            };
          }(e, t)),
          argumentsRepaired: e.argumentsRepaired
        };
      }
      function bE(e, t, r) {
        return new vE.E_({
          name: e.name,
          args: Object.fromEntries(Array.from(e.args.entries()).map(([e, t]) => [e, Ux.Value.fromJson(t)])),
          toolCallId: e.toolCallId,
          providerIdentifier: e.providerIdentifier,
          toolName: e.toolName,
          smartModeApproval: void 0 !== e.smartModeApproval ? lm(e.smartModeApproval, t, r) : void 0,
          smartModeApprovalOnly: e.smartModeApprovalOnly,
          skipApproval: e.skipApproval,
          serverIdentifier: e.serverIdentifier,
          symbolicPathArguments: e.symbolicPathArguments.map(e => function (e, t, r) {
            const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
              s = r?.enforcing;
            return new vE.n({
              path: e.path.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              }),
              sha256: e.sha256,
              sizeBytes: e.sizeBytes
            });
          }(e, t, r)),
          argumentsRepaired: e.argumentsRepaired
        });
      }
      function SE(e, t) {
        return {
          _privacyMode: t,
          text: bt(e.text, Ye.CODE, "text", t),
          outputLocation: void 0 !== e.outputLocation ? im(e.outputLocation, t) : void 0
        };
      }
      function kE(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new vE.zN({
          text: e.text.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          outputLocation: void 0 !== e.outputLocation ? am(e.outputLocation, t, r) : void 0
        });
      }
      function xE(e, t) {
        return {
          _privacyMode: t,
          data: St(e.data, Ye.CODE, "data", t),
          mimeType: e.mimeType
        };
      }
      function EE(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new vE.do({
          data: e.data.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          mimeType: e.mimeType
        });
      }
      function IE(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "text":
            return {
              case: "text",
              value: SE(e.value, t)
            };
          case "image":
            return {
              case: "image",
              value: xE(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function TE(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "text":
            return {
              case: "text",
              value: kE(e.value, t, r)
            };
          case "image":
            return {
              case: "image",
              value: EE(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function CE(e, t) {
        return {
          _privacyMode: t,
          body: bt(e.body, Ye.CODE, "body", t)
        };
      }
      function PE(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new vE.Kp({
          body: e.body.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function AE(e, t) {
        return {
          _privacyMode: t,
          content: e.content.map(e => function (e, t) {
            return {
              _privacyMode: t,
              content: IE(e.content, t)
            };
          }(e, t)),
          isError: e.isError,
          structuredContent: e.structuredContent?.toJson(),
          systemReminders: e.systemReminders.map(e => CE(e, t))
        };
      }
      function RE(e, t, r) {
        return new vE.QW({
          content: e.content.map(e => function (e, t, r) {
            return new vE._Z({
              content: TE(e.content, t, r)
            });
          }(e, t, r)),
          isError: e.isError,
          structuredContent: void 0 !== e.structuredContent ? Ux.Struct.fromJson(e.structuredContent) : void 0,
          systemReminders: e.systemReminders.map(e => PE(e, t, r))
        });
      }
      function ME(e, t) {
        return {
          _privacyMode: t,
          reason: bt(e.reason, Ye.CODE, "reason", t),
          isReadonly: e.isReadonly
        };
      }
      function JE(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new vE.xo({
          reason: e.reason.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          isReadonly: e.isReadonly
        });
      }
      function OE(e, t) {
        return {
          _privacyMode: t,
          error: bt(e.error, Ye.CODE, "error", t),
          isReadonly: e.isReadonly
        };
      }
      function BE(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new vE.HQ({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          isReadonly: e.isReadonly
        });
      }
      function DE(e, t) {
        return {
          _privacyMode: t,
          server: e.server
        };
      }
      function qE(e, t, r) {
        return new vE.kj({
          server: e.server
        });
      }
      function NE(e, t) {
        return {
          _privacyMode: t,
          result: FE(e.result, t)
        };
      }
      function FE(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: $E(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: GE(e.value, t)
            };
          case "rejected":
            return {
              case: "rejected",
              value: WE(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function UE(e, t, r) {
        return new vE.kP({
          result: LE(e.result, t, r)
        });
      }
      function LE(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: jE(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: zE(e.value, t, r)
            };
          case "rejected":
            return {
              case: "rejected",
              value: HE(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function $E(e, t) {
        return {
          _privacyMode: t,
          resources: e.resources.map(e => function (e, t) {
            return {
              _privacyMode: t,
              uri: bt(e.uri, Ye.PATH, "uri", t),
              name: e.name,
              description: void 0 !== e.description ? bt(e.description, Ye.CODE, "description", t) : void 0,
              mimeType: e.mimeType,
              server: e.server,
              annotations: new Map(Object.entries(e.annotations).map(([e, r]) => [e, bt(r, Ye.CODE, "annotations", t)]))
            };
          }(e, t))
        };
      }
      function jE(e, t, r) {
        return new vE.T2({
          resources: e.resources.map(e => function (e, t, r) {
            const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
              s = r?.enforcing;
            return new vE.X2({
              uri: e.uri.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              }),
              name: e.name,
              description: e.description?.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              }),
              mimeType: e.mimeType,
              server: e.server,
              annotations: Object.fromEntries(Array.from(e.annotations.entries()).map(([e, r]) => [e, r.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              })]))
            });
          }(e, t, r))
        });
      }
      function GE(e, t) {
        return {
          _privacyMode: t,
          error: bt(e.error, Ye.CODE, "error", t)
        };
      }
      function zE(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new vE.w2({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function WE(e, t) {
        return {
          _privacyMode: t,
          reason: bt(e.reason, Ye.CODE, "reason", t)
        };
      }
      function HE(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new vE.Is({
          reason: e.reason.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function KE(e, t) {
        return {
          _privacyMode: t,
          server: e.server,
          uri: bt(e.uri, Ye.PATH, "uri", t),
          downloadPath: void 0 !== e.downloadPath ? bt(e.downloadPath, Ye.PATH, "download_path", t) : void 0,
          toolCallId: e.toolCallId,
          smartModeApproval: void 0 !== e.smartModeApproval ? cm(e.smartModeApproval, t) : void 0
        };
      }
      function VE(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new vE.DI({
          server: e.server,
          uri: e.uri.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          downloadPath: e.downloadPath?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          toolCallId: e.toolCallId,
          smartModeApproval: void 0 !== e.smartModeApproval ? lm(e.smartModeApproval, t, r) : void 0
        });
      }
      function YE(e, t) {
        return {
          _privacyMode: t,
          result: QE(e.result, t)
        };
      }
      function QE(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: eI(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: sI(e.value, t)
            };
          case "rejected":
            return {
              case: "rejected",
              value: iI(e.value, t)
            };
          case "notFound":
            return {
              case: "notFound",
              value: cI(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function XE(e, t, r) {
        return new vE.ZD({
          result: ZE(e.result, t, r)
        });
      }
      function ZE(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: rI(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: oI(e.value, t, r)
            };
          case "rejected":
            return {
              case: "rejected",
              value: aI(e.value, t, r)
            };
          case "notFound":
            return {
              case: "notFound",
              value: lI(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function eI(e, t) {
        return {
          _privacyMode: t,
          uri: bt(e.uri, Ye.PATH, "uri", t),
          name: e.name,
          description: void 0 !== e.description ? bt(e.description, Ye.CODE, "description", t) : void 0,
          mimeType: e.mimeType,
          annotations: new Map(Object.entries(e.annotations).map(([e, r]) => [e, bt(r, Ye.CODE, "annotations", t)])),
          downloadPath: void 0 !== e.downloadPath ? bt(e.downloadPath, Ye.PATH, "download_path", t) : void 0,
          outputLocation: void 0 !== e.outputLocation ? im(e.outputLocation, t) : void 0,
          metaJson: void 0 !== e.metaJson ? bt(e.metaJson, Ye.CODE, "meta_json", t) : void 0,
          content: tI(e.content, t)
        };
      }
      function tI(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "text":
            return {
              case: "text",
              value: bt(e.value, Ye.CODE, "text", t)
            };
          case "blob":
            return {
              case: "blob",
              value: St(e.value, Ye.CODE, "blob", t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function rI(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new vE.KZ({
          uri: e.uri.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          name: e.name,
          description: e.description?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          mimeType: e.mimeType,
          annotations: Object.fromEntries(Array.from(e.annotations.entries()).map(([e, r]) => [e, r.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })])),
          downloadPath: e.downloadPath?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          outputLocation: void 0 !== e.outputLocation ? am(e.outputLocation, t, r) : void 0,
          metaJson: e.metaJson?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          content: nI(e.content, t, r)
        });
      }
      function nI(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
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
                enforcing: s
              })
            };
          case "blob":
            return {
              case: "blob",
              value: e.value.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              })
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function sI(e, t) {
        return {
          _privacyMode: t,
          uri: bt(e.uri, Ye.PATH, "uri", t),
          error: bt(e.error, Ye.CODE, "error", t)
        };
      }
      function oI(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new vE.Jx({
          uri: e.uri.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function iI(e, t) {
        return {
          _privacyMode: t,
          uri: bt(e.uri, Ye.PATH, "uri", t),
          reason: bt(e.reason, Ye.CODE, "reason", t)
        };
      }
      function aI(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new vE.Dh({
          uri: e.uri.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          reason: e.reason.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function cI(e, t) {
        return {
          _privacyMode: t,
          uri: bt(e.uri, Ye.PATH, "uri", t)
        };
      }
      function lI(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new vE.ov({
          uri: e.uri.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      var uI = r(47103);
      function dI(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? DE(e.args, t) : void 0,
          result: void 0 !== e.result ? NE(e.result, t) : void 0
        };
      }
      function pI(e, t, r) {
        return new uI.c({
          args: void 0 !== e.args ? qE(e.args) : void 0,
          result: void 0 !== e.result ? UE(e.result, t, r) : void 0
        });
      }
      function mI(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? KE(e.args, t) : void 0,
          result: void 0 !== e.result ? YE(e.result, t) : void 0
        };
      }
      function hI(e, t, r) {
        return new uI.$({
          args: void 0 !== e.args ? VE(e.args, t, r) : void 0,
          result: void 0 !== e.result ? XE(e.result, t, r) : void 0
        });
      }
      var fI = r(6060);
      function gI(e, t) {
        return {
          _privacyMode: t,
          error: bt(e.error, Ye.CODE, "error", t),
          readToolDefReminder: bt(e.readToolDefReminder, Ye.CODE, "read_tool_def_reminder", t),
          systemReminders: e.systemReminders.map(e => CE(e, t))
        };
      }
      function yI(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new fI.jZ({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          readToolDefReminder: e.readToolDefReminder.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          systemReminders: e.systemReminders.map(e => PE(e, t, r))
        });
      }
      function wI(e, t) {
        return {
          _privacyMode: t,
          result: vI(e.result, t)
        };
      }
      function vI(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: AE(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: gI(e.value, t)
            };
          case "rejected":
            return {
              case: "rejected",
              value: ME(e.value, t)
            };
          case "permissionDenied":
            return {
              case: "permissionDenied",
              value: OE(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function _I(e, t, r) {
        return new fI.QN({
          result: bI(e.result, t, r)
        });
      }