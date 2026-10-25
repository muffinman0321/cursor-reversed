function Td(e, t, r) {
        return new ud.h({
          result: Pd(e.result, t, r)
        });
      }
      function Pd(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "approved":
            return {
              case: "approved",
              value: Jd(e.value, t, r)
            };
          case "rejected":
            return {
              case: "rejected",
              value: Bd(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function Ad(e, t) {
        return {
          _privacyMode: t
        };
      }
      function Jd(e, t, r) {
        return new ud.D5({});
      }
      function Rd(e, t) {
        return {
          _privacyMode: t,
          reason: (0, n.cZ)(e.reason, n.po.CODE, "reason", t)
        };
      }
      function Bd(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new ud.OI({
          reason: e.reason.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      var Md = r(11197);
      function qd(e, t) {
        return {
          _privacyMode: t,
          name: e.name,
          args: new Map(Object.entries(e.args).map(([e, t]) => [e, t.toJson()])),
          toolCallId: e.toolCallId,
          providerIdentifier: e.providerIdentifier,
          toolName: e.toolName,
          smartModeApproval: void 0 !== e.smartModeApproval ? d(e.smartModeApproval, t) : void 0,
          smartModeApprovalOnly: e.smartModeApprovalOnly,
          skipApproval: e.skipApproval,
          serverIdentifier: e.serverIdentifier,
          symbolicPathArguments: e.symbolicPathArguments.map(e => function (e, t) {
            return {
              _privacyMode: t,
              path: (0, n.cZ)(e.path, n.po.PATH, "path", t),
              sha256: e.sha256,
              sizeBytes: e.sizeBytes
            };
          }(e, t)),
          argumentsRepaired: e.argumentsRepaired
        };
      }
      function Od(e, t, r) {
        return new Md.E_({
          name: e.name,
          args: Object.fromEntries(Array.from(e.args.entries()).map(([e, t]) => [e, Qu.Value.fromJson(t)])),
          toolCallId: e.toolCallId,
          providerIdentifier: e.providerIdentifier,
          toolName: e.toolName,
          smartModeApproval: void 0 !== e.smartModeApproval ? p(e.smartModeApproval, t, r) : void 0,
          smartModeApprovalOnly: e.smartModeApprovalOnly,
          skipApproval: e.skipApproval,
          serverIdentifier: e.serverIdentifier,
          symbolicPathArguments: e.symbolicPathArguments.map(e => function (e, t, r) {
            const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
              s = r?.enforcing;
            return new Md.n({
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
      function Dd(e, t) {
        return {
          _privacyMode: t,
          result: Nd(e.result, t)
        };
      }
      function Nd(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: tp(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: np(e.value, t)
            };
          case "rejected":
            return {
              case: "rejected",
              value: ap(e.value, t)
            };
          case "permissionDenied":
            return {
              case: "permissionDenied",
              value: lp(e.value, t)
            };
          case "toolNotFound":
            return {
              case: "toolNotFound",
              value: jd(e.value, t)
            };
          case "serverNotFound":
            return {
              case: "serverNotFound",
              value: zd(e.value, t)
            };
          case "approved":
            return {
              case: "approved",
              value: $d(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function Ud(e, t, r) {
        return new Md.iz({
          result: Fd(e.result, t, r)
        });
      }
      function Fd(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: rp(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: sp(e.value, t, r)
            };
          case "rejected":
            return {
              case: "rejected",
              value: cp(e.value, t, r)
            };
          case "permissionDenied":
            return {
              case: "permissionDenied",
              value: up(e.value, t, r)
            };
          case "toolNotFound":
            return {
              case: "toolNotFound",
              value: Gd(e.value, t, r)
            };
          case "serverNotFound":
            return {
              case: "serverNotFound",
              value: Hd(e.value, t, r)
            };
          case "approved":
            return {
              case: "approved",
              value: Ld(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function $d(e, t) {
        return {
          _privacyMode: t
        };
      }
      function Ld(e, t, r) {
        return new Md.Ke({});
      }
      function jd(e, t) {
        return {
          _privacyMode: t,
          name: e.name,
          availableTools: e.availableTools,
          recovery: void 0 !== e.recovery ? op(e.recovery, t) : void 0
        };
      }
      function Gd(e, t, r) {
        return new Md.WV({
          name: e.name,
          availableTools: e.availableTools,
          recovery: void 0 !== e.recovery ? ip(e.recovery, t, r) : void 0
        });
      }
      function zd(e, t) {
        return {
          _privacyMode: t,
          name: e.name,
          availableServers: e.availableServers
        };
      }
      function Hd(e, t, r) {
        return new Md.JL({
          name: e.name,
          availableServers: e.availableServers
        });
      }
      function Wd(e, t) {
        return {
          _privacyMode: t,
          text: (0, n.cZ)(e.text, n.po.CODE, "text", t),
          outputLocation: void 0 !== e.outputLocation ? l(e.outputLocation, t) : void 0
        };
      }
      function Kd(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Md.zN({
          text: e.text.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          outputLocation: void 0 !== e.outputLocation ? u(e.outputLocation, t, r) : void 0
        });
      }
      function Vd(e, t) {
        return {
          _privacyMode: t,
          data: (0, n.Yz)(e.data, n.po.CODE, "data", t),
          mimeType: e.mimeType
        };
      }
      function Yd(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Md.do({
          data: e.data.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          mimeType: e.mimeType
        });
      }
      function Zd(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "text":
            return {
              case: "text",
              value: Wd(e.value, t)
            };
          case "image":
            return {
              case: "image",
              value: Vd(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function Qd(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "text":
            return {
              case: "text",
              value: Kd(e.value, t, r)
            };
          case "image":
            return {
              case: "image",
              value: Yd(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function Xd(e, t) {
        return {
          _privacyMode: t,
          body: (0, n.cZ)(e.body, n.po.CODE, "body", t)
        };
      }
      function ep(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Md.Kp({
          body: e.body.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function tp(e, t) {
        return {
          _privacyMode: t,
          content: e.content.map(e => function (e, t) {
            return {
              _privacyMode: t,
              content: Zd(e.content, t)
            };
          }(e, t)),
          isError: e.isError,
          structuredContent: e.structuredContent?.toJson(),
          systemReminders: e.systemReminders.map(e => Xd(e, t))
        };
      }
      function rp(e, t, r) {
        return new Md.QW({
          content: e.content.map(e => function (e, t, r) {
            return new Md._Z({
              content: Qd(e.content, t, r)
            });
          }(e, t, r)),
          isError: e.isError,
          structuredContent: void 0 !== e.structuredContent ? Qu.Struct.fromJson(e.structuredContent) : void 0,
          systemReminders: e.systemReminders.map(e => ep(e, t, r))
        });
      }
      function np(e, t) {
        return {
          _privacyMode: t,
          error: (0, n.cZ)(e.error, n.po.CODE, "error", t),
          needsAuth: e.needsAuth,
          recovery: void 0 !== e.recovery ? op(e.recovery, t) : void 0,
          httpStatus: e.httpStatus,
          retryAfterMs: e.retryAfterMs,
          notDialed: e.notDialed
        };
      }
      function sp(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Md.Nh({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          needsAuth: e.needsAuth,
          recovery: void 0 !== e.recovery ? ip(e.recovery, t, r) : void 0,
          httpStatus: e.httpStatus,
          retryAfterMs: e.retryAfterMs,
          notDialed: e.notDialed
        });
      }
      function op(e, t) {
        return {
          _privacyMode: t,
          outcome: e.outcome,
          freshInputSchemaJson: void 0 !== e.freshInputSchemaJson ? (0, n.cZ)(e.freshInputSchemaJson, n.po.CODE, "fresh_input_schema_json", t) : void 0,
          availableTools: e.availableTools
        };
      }
      function ip(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Md.qe({
          outcome: e.outcome,
          freshInputSchemaJson: e.freshInputSchemaJson?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          availableTools: e.availableTools
        });
      }
      function ap(e, t) {
        return {
          _privacyMode: t,
          reason: (0, n.cZ)(e.reason, n.po.CODE, "reason", t),
          isReadonly: e.isReadonly
        };
      }
      function cp(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Md.xo({
          reason: e.reason.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          isReadonly: e.isReadonly
        });
      }
      function lp(e, t) {
        return {
          _privacyMode: t,
          error: (0, n.cZ)(e.error, n.po.CODE, "error", t),
          isReadonly: e.isReadonly
        };
      }
      function up(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Md.HQ({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          isReadonly: e.isReadonly
        });
      }
      function dp(e, t) {
        return {
          _privacyMode: t,
          serverIdentifiers: e.serverIdentifiers,
          kickOnly: e.kickOnly,
          refreshPolicy: e.refreshPolicy
        };
      }
      function pp(e, t) {
        return {
          _privacyMode: t,
          result: mp(e.result, t)
        };
      }
      function mp(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: gp(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: wp(e.value, t)
            };
          case "rejected":
            return {
              case: "rejected",
              value: _p(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function hp(e, t, r) {
        return new Md._W({
          result: fp(e.result, t, r)
        });
      }
      function fp(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: yp(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: vp(e.value, t, r)
            };
          case "rejected":
            return {
              case: "rejected",
              value: bp(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function gp(e, t) {
        return {
          _privacyMode: t,
          servers: e.servers.map(e => function (e, t) {
            return {
              _privacyMode: t,
              serverName: e.serverName,
              serverIdentifier: e.serverIdentifier,
              plugin: e.plugin,
              marketplace: e.marketplace,
              tools: e.tools.map(e => ed(e, t)),
              instructions: e.instructions.map(e => rd(e, t)),
              status: e.status,
              errorMessage: void 0 !== e.errorMessage ? (0, n.cZ)(e.errorMessage, n.po.CODE, "error_message", t) : void 0,
              pendingSignIn: e.pendingSignIn
            };
          }(e, t))
        };
      }
      function yp(e, t, r) {
        return new Md.pv({
          servers: e.servers.map(e => function (e, t, r) {
            const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
              s = r?.enforcing;
            return new Md.XE({
              serverName: e.serverName,
              serverIdentifier: e.serverIdentifier,
              plugin: e.plugin,
              marketplace: e.marketplace,
              tools: e.tools.map(e => td(e, t, r)),
              instructions: e.instructions.map(e => nd(e, t, r)),
              status: e.status,
              errorMessage: e.errorMessage?.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              }),
              pendingSignIn: e.pendingSignIn
            });
          }(e, t, r))
        });
      }
      function wp(e, t) {
        return {
          _privacyMode: t,
          error: (0, n.cZ)(e.error, n.po.CODE, "error", t)
        };
      }
      function vp(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Md.Io({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function _p(e, t) {
        return {
          _privacyMode: t,
          reason: (0, n.cZ)(e.reason, n.po.CODE, "reason", t)
        };
      }
      function bp(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Md.GN({
          reason: e.reason.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function Sp(e, t) {
        return {
          _privacyMode: t,
          server: e.server
        };
      }
      function kp(e, t, r) {
        return new Md.kj({
          server: e.server
        });
      }
      function Ip(e, t) {
        return {
          _privacyMode: t,
          result: xp(e.result, t)
        };
      }
      function xp(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: Tp(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: Ap(e.value, t)
            };
          case "rejected":
            return {
              case: "rejected",
              value: Rp(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function Ep(e, t, r) {
        return new Md.kP({
          result: Cp(e.result, t, r)
        });
      }
      function Cp(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: Pp(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: Jp(e.value, t, r)
            };
          case "rejected":
            return {
              case: "rejected",
              value: Bp(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function Tp(e, t) {
        return {
          _privacyMode: t,
          resources: e.resources.map(e => function (e, t) {
            return {
              _privacyMode: t,
              uri: (0, n.cZ)(e.uri, n.po.PATH, "uri", t),
              name: e.name,
              description: void 0 !== e.description ? (0, n.cZ)(e.description, n.po.CODE, "description", t) : void 0,
              mimeType: e.mimeType,
              server: e.server,
              annotations: new Map(Object.entries(e.annotations).map(([e, r]) => [e, (0, n.cZ)(r, n.po.CODE, "annotations", t)]))
            };
          }(e, t))
        };
      }
      function Pp(e, t, r) {
        return new Md.T2({
          resources: e.resources.map(e => function (e, t, r) {
            const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
              s = r?.enforcing;
            return new Md.X2({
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
      function Ap(e, t) {
        return {
          _privacyMode: t,
          error: (0, n.cZ)(e.error, n.po.CODE, "error", t)
        };
      }
      function Jp(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Md.w2({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function Rp(e, t) {
        return {
          _privacyMode: t,
          reason: (0, n.cZ)(e.reason, n.po.CODE, "reason", t)
        };
      }
      function Bp(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Md.Is({
          reason: e.reason.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function Mp(e, t) {
        return {
          _privacyMode: t,
          server: e.server,
          uri: (0, n.cZ)(e.uri, n.po.PATH, "uri", t),
          downloadPath: void 0 !== e.downloadPath ? (0, n.cZ)(e.downloadPath, n.po.PATH, "download_path", t) : void 0,
          toolCallId: e.toolCallId,
          smartModeApproval: void 0 !== e.smartModeApproval ? d(e.smartModeApproval, t) : void 0
        };
      }
      function qp(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Md.DI({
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
          smartModeApproval: void 0 !== e.smartModeApproval ? p(e.smartModeApproval, t, r) : void 0
        });
      }
      function Op(e, t) {
        return {
          _privacyMode: t,
          result: Dp(e.result, t)
        };
      }
      function Dp(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: Fp(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: Gp(e.value, t)
            };
          case "rejected":
            return {
              case: "rejected",
              value: Hp(e.value, t)
            };
          case "notFound":
            return {
              case: "notFound",
              value: Kp(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function Np(e, t, r) {
        return new Md.ZD({
          result: Up(e.result, t, r)
        });
      }
      function Up(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: Lp(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: zp(e.value, t, r)
            };
          case "rejected":
            return {
              case: "rejected",
              value: Wp(e.value, t, r)
            };
          case "notFound":
            return {
              case: "notFound",
              value: Vp(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function Fp(e, t) {
        return {
          _privacyMode: t,
          uri: (0, n.cZ)(e.uri, n.po.PATH, "uri", t),
          name: e.name,
          description: void 0 !== e.description ? (0, n.cZ)(e.description, n.po.CODE, "description", t) : void 0,
          mimeType: e.mimeType,
          annotations: new Map(Object.entries(e.annotations).map(([e, r]) => [e, (0, n.cZ)(r, n.po.CODE, "annotations", t)])),
          downloadPath: void 0 !== e.downloadPath ? (0, n.cZ)(e.downloadPath, n.po.PATH, "download_path", t) : void 0,
          outputLocation: void 0 !== e.outputLocation ? l(e.outputLocation, t) : void 0,
          metaJson: void 0 !== e.metaJson ? (0, n.cZ)(e.metaJson, n.po.CODE, "meta_json", t) : void 0,
          content: $p(e.content, t)
        };
      }
      function $p(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "text":
            return {
              case: "text",
              value: (0, n.cZ)(e.value, n.po.CODE, "text", t)
            };
          case "blob":
            return {
              case: "blob",
              value: (0, n.Yz)(e.value, n.po.CODE, "blob", t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function Lp(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Md.KZ({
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
          outputLocation: void 0 !== e.outputLocation ? u(e.outputLocation, t, r) : void 0,
          metaJson: e.metaJson?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          content: jp(e.content, t, r)
        });
      }
      function jp(e, t, r) {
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
      function Gp(e, t) {
        return {
          _privacyMode: t,
          uri: (0, n.cZ)(e.uri, n.po.PATH, "uri", t),
          error: (0, n.cZ)(e.error, n.po.CODE, "error", t)
        };
      }
      function zp(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Md.Jx({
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
      function Hp(e, t) {
        return {
          _privacyMode: t,
          uri: (0, n.cZ)(e.uri, n.po.PATH, "uri", t),
          reason: (0, n.cZ)(e.reason, n.po.CODE, "reason", t)
        };
      }
      function Wp(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Md.Dh({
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
      function Kp(e, t) {
        return {
          _privacyMode: t,
          uri: (0, n.cZ)(e.uri, n.po.PATH, "uri", t)
        };
      }
      function Vp(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Md.ov({
          uri: e.uri.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      var Yp = r(47103);
      function Zp(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? Sp(e.args, t) : void 0,
          result: void 0 !== e.result ? Ip(e.result, t) : void 0
        };
      }
      function Qp(e, t, r) {
        return new Yp.c({
          args: void 0 !== e.args ? kp(e.args) : void 0,
          result: void 0 !== e.result ? Ep(e.result, t, r) : void 0
        });
      }
      function Xp(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? Mp(e.args, t) : void 0,
          result: void 0 !== e.result ? Op(e.result, t) : void 0
        };
      }
      function em(e, t, r) {
        return new Yp.$({
          args: void 0 !== e.args ? qp(e.args, t, r) : void 0,
          result: void 0 !== e.result ? Np(e.result, t, r) : void 0
        });
      }
      var tm = r(6060);
      function rm(e, t) {
        return {
          _privacyMode: t,
          error: (0, n.cZ)(e.error, n.po.CODE, "error", t),
          readToolDefReminder: (0, n.cZ)(e.readToolDefReminder, n.po.CODE, "read_tool_def_reminder", t),
          systemReminders: e.systemReminders.map(e => Xd(e, t))
        };
      }
      function nm(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new tm.jZ({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          readToolDefReminder: e.readToolDefReminder.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          systemReminders: e.systemReminders.map(e => ep(e, t, r))
        });
      }
      function sm(e, t) {
        return {
          _privacyMode: t,
          result: om(e.result, t)
        };
      }
      function om(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: tp(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: rm(e.value, t)
            };
          case "rejected":
            return {
              case: "rejected",
              value: ap(e.value, t)
            };
          case "permissionDenied":
            return {
              case: "permissionDenied",
              value: lp(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function im(e, t, r) {
        return new tm.QN({
          result: am(e.result, t, r)
        });
      }
      function am(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: rp(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: nm(e.value, t, r)
            };
          case "rejected":
            return {
              case: "rejected",
              value: cp(e.value, t, r)
            };
          case "permissionDenied":
            return {
              case: "permissionDenied",
              value: up(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function cm(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? qd(e.args, t) : void 0,
          result: void 0 !== e.result ? sm(e.result, t) : void 0,
          description: e.description
        };
      }
      function lm(e, t, r) {
        return new tm.nz({
          args: void 0 !== e.args ? Od(e.args, t, r) : void 0,
          result: void 0 !== e.result ? im(e.result, t, r) : void 0,
          description: e.description
        });
      }
      var um = r(41834),
        dm = r(38036);
      function pm(e, t) {
        return {
          _privacyMode: t,
          truncated: e.truncated,
          truncatedBy: e.truncatedBy,
          totalLines: e.totalLines,
          outputLines: e.outputLines,
          outputBytes: e.outputBytes,
          maxLines: e.maxLines,
          maxBytes: e.maxBytes,
          firstLineExceedsLimit: e.firstLineExceedsLimit,
          lastLinePartial: e.lastLinePartial
        };
      }
      function mm(e, t, r) {
        return new dm.d({
          truncated: e.truncated,
          truncatedBy: e.truncatedBy,
          totalLines: e.totalLines,
          outputLines: e.outputLines,
          outputBytes: e.outputBytes,
          maxLines: e.maxLines,
          maxBytes: e.maxBytes,
          firstLineExceedsLimit: e.firstLineExceedsLimit,
          lastLinePartial: e.lastLinePartial
        });
      }
      function hm(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? gm(e.args, t) : void 0,
          result: void 0 !== e.result ? wm(e.result, t) : void 0
        };
      }
      function fm(e, t, r) {
        return new um.WJ({
          args: void 0 !== e.args ? ym(e.args, t, r) : void 0,
          result: void 0 !== e.result ? _m(e.result, t, r) : void 0
        });
      }
      function gm(e, t) {
        return {
          _privacyMode: t,
          command: (0, n.cZ)(e.command, n.po.CODE, "command", t),
          timeout: e.timeout
        };
      }
      function ym(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new um.TI({
          command: e.command.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          timeout: e.timeout
        });
      }
      function wm(e, t) {
        return {
          _privacyMode: t,
          result: vm(e.result, t)
        };
      }
      function vm(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: Sm(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: Im(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function _m(e, t, r) {
        return new um.To({
          result: bm(e.result, t, r)
        });
      }