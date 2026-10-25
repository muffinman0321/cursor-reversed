function tx(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: nx(e.value, t, r)
            };
          case "fileNotFound":
            return {
              case: "fileNotFound",
              value: sx(e.value, t, r)
            };
          case "notFile":
            return {
              case: "notFile",
              value: ax(e.value, t, r)
            };
          case "permissionDenied":
            return {
              case: "permissionDenied",
              value: cx(e.value, t, r)
            };
          case "fileBusy":
            return {
              case: "fileBusy",
              value: dx(e.value, t, r)
            };
          case "rejected":
            return {
              case: "rejected",
              value: hx(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: fx(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function rx(e, t) {
        return {
          _privacyMode: t,
          path: br(e.path, Vt.PATH, "path", t),
          deletedFile: br(e.deletedFile, Vt.PATH, "deleted_file", t),
          fileSize: e.fileSize,
          prevContent: br(e.prevContent, Vt.CODE, "prev_content", t)
        };
      }
      function nx(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new VS.fl({
          path: e.path.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          deletedFile: e.deletedFile.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          fileSize: e.fileSize,
          prevContent: e.prevContent.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      function ox(e, t) {
        return {
          _privacyMode: t,
          path: br(e.path, Vt.PATH, "path", t)
        };
      }
      function sx(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new VS.n0({
          path: e.path.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      function ix(e, t) {
        return {
          _privacyMode: t,
          path: br(e.path, Vt.PATH, "path", t),
          actualType: e.actualType
        };
      }
      function ax(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new VS.LX({
          path: e.path.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          actualType: e.actualType
        });
      }
      function lx(e, t) {
        return {
          _privacyMode: t,
          path: br(e.path, Vt.PATH, "path", t),
          clientVisibleError: br(e.clientVisibleError, Vt.CODE, "client_visible_error", t),
          isReadonly: e.isReadonly
        };
      }
      function cx(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new VS.QG({
          path: e.path.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          clientVisibleError: e.clientVisibleError.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          isReadonly: e.isReadonly
        });
      }
      function ux(e, t) {
        return {
          _privacyMode: t,
          path: br(e.path, Vt.PATH, "path", t)
        };
      }
      function dx(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new VS.vX({
          path: e.path.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      function px(e, t) {
        return {
          _privacyMode: t,
          path: br(e.path, Vt.PATH, "path", t),
          reason: br(e.reason, Vt.CODE, "reason", t)
        };
      }
      function hx(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new VS.iq({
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
      function mx(e, t) {
        return {
          _privacyMode: t,
          path: br(e.path, Vt.PATH, "path", t),
          error: br(e.error, Vt.CODE, "error", t)
        };
      }
      function fx(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new VS.GU({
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
      var gx = r(50565);
      function yx(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? KS(e.args, t) : void 0,
          result: void 0 !== e.result ? XS(e.result, t) : void 0
        };
      }
      function vx(e, t, r) {
        return new gx.Y({
          args: void 0 !== e.args ? ZS(e.args, t, r) : void 0,
          result: void 0 !== e.result ? ex(e.result, t, r) : void 0
        });
      }
      var wx = r(55525);
      function bx(e, t) {
        return {
          _privacyMode: t,
          toolCallId: e.toolCallId,
          prUrl: e.prUrl,
          addLabels: e.addLabels.map(e => br(e, Vt.PATH, "add_labels", t)),
          removeLabels: e.removeLabels.map(e => br(e, Vt.PATH, "remove_labels", t))
        };
      }
      function _x(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new wx.TR({
          toolCallId: e.toolCallId,
          prUrl: e.prUrl,
          addLabels: e.addLabels.map(e => e.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })),
          removeLabels: e.removeLabels.map(e => e.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }))
        });
      }
      function Sx(e, t) {
        return {
          _privacyMode: t,
          result: xx(e.result, t)
        };
      }
      function xx(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: Ex(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: Ix(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function kx(e, t, r) {
        return new wx.xc({
          result: Tx(e.result, t, r)
        });
      }
      function Tx(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: Cx(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: Ax(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function Ex(e, t) {
        return {
          _privacyMode: t,
          prUrl: e.prUrl,
          prNumber: e.prNumber,
          message: br(e.message, Vt.CODE, "message", t)
        };
      }
      function Cx(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new wx.dT({
          prUrl: e.prUrl,
          prNumber: e.prNumber,
          message: e.message.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      function Ix(e, t) {
        return {
          _privacyMode: t,
          error: br(e.error, Vt.CODE, "error", t)
        };
      }
      function Ax(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new wx.M2({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      function Px(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? bx(e.args, t) : void 0,
          result: void 0 !== e.result ? Sx(e.result, t) : void 0
        };
      }
      function Mx(e, t, r) {
        return new wx.Kn({
          args: void 0 !== e.args ? _x(e.args, t, r) : void 0,
          result: void 0 !== e.result ? kx(e.result, t, r) : void 0
        });
      }
      var Rx = r(6450);
      function Ox(e, t) {
        return {
          _privacyMode: t,
          path: br(e.path, Vt.PATH, "path", t),
          streamContent: void 0 !== e.streamContent ? br(e.streamContent, Vt.CODE, "stream_content", t) : void 0
        };
      }
      function Dx(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new Rx.g$({
          path: e.path.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          streamContent: e.streamContent?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      function Nx(e, t) {
        return {
          _privacyMode: t,
          result: Fx(e.result, t)
        };
      }
      function Fx(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: Bx(e.value, t)
            };
          case "fileNotFound":
            return {
              case: "fileNotFound",
              value: qx(e.value, t)
            };
          case "readPermissionDenied":
            return {
              case: "readPermissionDenied",
              value: Jx(e.value, t)
            };
          case "writePermissionDenied":
            return {
              case: "writePermissionDenied",
              value: Hx(e.value, t)
            };
          case "rejected":
            return {
              case: "rejected",
              value: Gx(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: Vx(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function Lx(e, t, r) {
        return new Rx.Kc({
          result: Ux(e.result, t, r)
        });
      }
      function Ux(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: $x(e.value, t, r)
            };
          case "fileNotFound":
            return {
              case: "fileNotFound",
              value: jx(e.value, t, r)
            };
          case "readPermissionDenied":
            return {
              case: "readPermissionDenied",
              value: zx(e.value, t, r)
            };
          case "writePermissionDenied":
            return {
              case: "writePermissionDenied",
              value: Wx(e.value, t, r)
            };
          case "rejected":
            return {
              case: "rejected",
              value: Yx(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: Kx(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function Bx(e, t) {
        return {
          _privacyMode: t,
          path: br(e.path, Vt.PATH, "path", t),
          linesAdded: e.linesAdded,
          linesRemoved: e.linesRemoved,
          diffString: void 0 !== e.diffString ? br(e.diffString, Vt.CODE, "diff_string", t) : void 0,
          beforeFullFileContent: void 0 !== e.beforeFullFileContent ? br(e.beforeFullFileContent, Vt.CODE, "before_full_file_content", t) : void 0,
          afterFullFileContent: br(e.afterFullFileContent, Vt.CODE, "after_full_file_content", t),
          message: void 0 !== e.message ? br(e.message, Vt.CODE, "message", t) : void 0
        };
      }
      function $x(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new Rx.SG({
          path: e.path.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          linesAdded: e.linesAdded,
          linesRemoved: e.linesRemoved,
          diffString: e.diffString?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          beforeFullFileContent: e.beforeFullFileContent?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          afterFullFileContent: e.afterFullFileContent.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          message: e.message?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      function qx(e, t) {
        return {
          _privacyMode: t,
          path: br(e.path, Vt.PATH, "path", t)
        };
      }
      function jx(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new Rx.kF({
          path: e.path.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      function Jx(e, t) {
        return {
          _privacyMode: t,
          path: br(e.path, Vt.PATH, "path", t)
        };
      }
      function zx(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new Rx.nF({
          path: e.path.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      function Hx(e, t) {
        return {
          _privacyMode: t,
          path: br(e.path, Vt.PATH, "path", t),
          error: br(e.error, Vt.CODE, "error", t),
          isReadonly: e.isReadonly
        };
      }
      function Wx(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new Rx.uK({
          path: e.path.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          isReadonly: e.isReadonly
        });
      }
      function Gx(e, t) {
        return {
          _privacyMode: t,
          path: br(e.path, Vt.PATH, "path", t),
          reason: br(e.reason, Vt.CODE, "reason", t)
        };
      }
      function Yx(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new Rx.pl({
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
      function Vx(e, t) {
        return {
          _privacyMode: t,
          path: br(e.path, Vt.PATH, "path", t),
          error: br(e.error, Vt.CODE, "error", t),
          modelVisibleError: void 0 !== e.modelVisibleError ? br(e.modelVisibleError, Vt.CODE, "model_visible_error", t) : void 0
        };
      }
      function Kx(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new Rx.F({
          path: e.path.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          modelVisibleError: e.modelVisibleError?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      function Zx(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? Ox(e.args, t) : void 0,
          result: void 0 !== e.result ? Nx(e.result, t) : void 0
        };
      }
      function Xx(e, t, r) {
        return new Rx.T6({
          args: void 0 !== e.args ? Dx(e.args, t, r) : void 0,
          result: void 0 !== e.result ? Lx(e.result, t, r) : void 0
        });
      }
      function Qx(e, t) {
        return {
          _privacyMode: t,
          streamContentDelta: br(e.streamContentDelta, Vt.CODE, "stream_content_delta", t)
        };
      }
      function ek(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new Rx.fw({
          streamContentDelta: e.streamContentDelta.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      var tk = r(21819);
      function rk(e, t) {
        return {
          _privacyMode: t,
          bcIds: e.bcIds,
          sources: e.sources,
          statuses: e.statuses,
          includeTeamWide: e.includeTeamWide,
          includeArchived: e.includeArchived,
          limit: e.limit,
          includeTranscript: e.includeTranscript,
          activeSince: e.activeSince
        };
      }
      function nk(e, t, r) {
        return new tk.wd({
          bcIds: e.bcIds,
          sources: e.sources,
          statuses: e.statuses,
          includeTeamWide: e.includeTeamWide,
          includeArchived: e.includeArchived,
          limit: e.limit,
          includeTranscript: e.includeTranscript,
          activeSince: e.activeSince
        });
      }
      function ok(e, t) {
        return {
          _privacyMode: t,
          result: sk(e.result, t)
        };
      }
      function sk(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: lk(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: uk(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function ik(e, t, r) {
        return new tk.K2({
          result: ak(e.result, t, r)
        });
      }
      function ak(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: ck(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: dk(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function lk(e, t) {
        return {
          _privacyMode: t,
          summary: br(e.summary, Vt.CODE, "summary", t),
          agentCount: e.agentCount,
          writtenPaths: e.writtenPaths.map(e => br(e, Vt.PATH, "written_paths", t)),
          unavailableBcIds: e.unavailableBcIds
        };
      }
      function ck(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new tk.gD({
          summary: e.summary.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          agentCount: e.agentCount,
          writtenPaths: e.writtenPaths.map(e => e.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })),
          unavailableBcIds: e.unavailableBcIds
        });
      }
      function uk(e, t) {
        return {
          _privacyMode: t,
          error: br(e.error, Vt.CODE, "error", t)
        };
      }
      function dk(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new tk.XH({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      function pk(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? rk(e.args, t) : void 0,
          result: void 0 !== e.result ? ok(e.result, t) : void 0
        };
      }
      function hk(e, t, r) {
        return new tk.H({
          args: void 0 !== e.args ? nk(e.args) : void 0,
          result: void 0 !== e.result ? ik(e.result, t, r) : void 0
        });
      }
      var mk = r(31489);
      function fk(e, t) {
        return {
          _privacyMode: t,
          url: e.url,
          toolCallId: e.toolCallId
        };
      }
      function gk(e, t, r) {
        return new mk.UM({
          url: e.url,
          toolCallId: e.toolCallId
        });
      }
      function yk(e, t) {
        return {
          _privacyMode: t,
          result: vk(e.result, t)
        };
      }
      function vk(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: _k(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: xk(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function wk(e, t, r) {
        return new mk.uN({
          result: bk(e.result, t, r)
        });
      }
      function bk(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: Sk(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: kk(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function _k(e, t) {
        return {
          _privacyMode: t,
          url: e.url,
          content: br(e.content, Vt.CODE, "content", t),
          statusCode: e.statusCode,
          contentType: e.contentType
        };
      }
      function Sk(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new mk.Uk({
          url: e.url,
          content: e.content.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          statusCode: e.statusCode,
          contentType: e.contentType
        });
      }
      function xk(e, t) {
        return {
          _privacyMode: t,
          url: e.url,
          error: br(e.error, Vt.CODE, "error", t)
        };
      }
      function kk(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new mk.fk({
          url: e.url,
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      var Tk = r(98320);
      function Ek(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? fk(e.args, t) : void 0,
          result: void 0 !== e.result ? yk(e.result, t) : void 0
        };
      }
      function Ck(e, t, r) {
        return new Tk.b({
          args: void 0 !== e.args ? gk(e.args) : void 0,
          result: void 0 !== e.result ? wk(e.result, t, r) : void 0
        });
      }
      function Ik(e, t) {
        return {
          _privacyMode: t,
          description: br(e.description, Vt.CODE, "description", t),
          filePath: void 0 !== e.filePath ? br(e.filePath, Vt.PATH, "file_path", t) : void 0,
          referenceImagePaths: e.referenceImagePaths.map(e => br(e, Vt.PATH, "reference_image_paths", t)),
          aspectRatio: e.aspectRatio
        };
      }
      function Ak(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new F.u7({
          description: e.description.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          filePath: e.filePath?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          referenceImagePaths: e.referenceImagePaths.map(e => e.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })),
          aspectRatio: e.aspectRatio
        });
      }
      function Pk(e, t) {
        return {
          _privacyMode: t,
          result: Mk(e.result, t)
        };
      }
      function Mk(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: Dk(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: Fk(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function Rk(e, t, r) {
        return new F.k4({
          result: Ok(e.result, t, r)
        });
      }
      function Ok(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: Nk(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: Lk(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function Dk(e, t) {
        return {
          _privacyMode: t,
          filePath: br(e.filePath, Vt.PATH, "file_path", t),
          imageData: br(e.imageData, Vt.CODE, "image_data", t)
        };
      }
      function Nk(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new F.gS({
          filePath: e.filePath.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          imageData: e.imageData.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      function Fk(e, t) {
        return {
          _privacyMode: t,
          error: br(e.error, Vt.CODE, "error", t)
        };
      }
      function Lk(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new F.Ly({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      function Uk(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? Ik(e.args, t) : void 0,
          result: void 0 !== e.result ? Pk(e.result, t) : void 0
        };
      }
      function Bk(e, t, r) {
        return new F.r9({
          args: void 0 !== e.args ? Ak(e.args, t, r) : void 0,
          result: void 0 !== e.result ? Rk(e.result, t, r) : void 0
        });
      }
      function $k(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? Ik(e.args, t) : void 0,
          toolCallId: e.toolCallId
        };
      }
      function qk(e, t, r) {
        return new F.Uj({
          args: void 0 !== e.args ? Ak(e.args, t, r) : void 0,
          toolCallId: e.toolCallId
        });
      }
      function jk(e, t) {
        return {
          _privacyMode: t,
          result: Jk(e.result, t)
        };
      }
      function Jk(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "approved":
            return {
              case: "approved",
              value: Wk(e.value, t)
            };
          case "rejected":
            return {
              case: "rejected",
              value: Yk(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function zk(e, t, r) {
        return new F.vW({
          result: Hk(e.result, t, r)
        });
      }
      function Hk(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "approved":
            return {
              case: "approved",
              value: Gk(e.value, t, r)
            };
          case "rejected":
            return {
              case: "rejected",
              value: Vk(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function Wk(e, t) {
        return {
          _privacyMode: t,
          description: br(e.description, Vt.CODE, "description", t)
        };
      }
      function Gk(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new F.l3({
          description: e.description.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      function Yk(e, t) {
        return {
          _privacyMode: t,
          reason: br(e.reason, Vt.CODE, "reason", t)
        };
      }
      function Vk(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new F.Uq({
          reason: e.reason.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      var Kk = r(92093);
      function Zk(e, t) {
        return {
          _privacyMode: t,
          prompt: br(e.prompt, Vt.CODE, "prompt", t),
          filePath: void 0 !== e.filePath ? br(e.filePath, Vt.PATH, "file_path", t) : void 0,
          imagePath: void 0 !== e.imagePath ? br(e.imagePath, Vt.PATH, "image_path", t) : void 0,
          referenceImagePaths: e.referenceImagePaths.map(e => br(e, Vt.PATH, "reference_image_paths", t)),
          durationSeconds: e.durationSeconds,
          aspectRatio: e.aspectRatio,
          resolution: e.resolution,
          lastFramePath: void 0 !== e.lastFramePath ? br(e.lastFramePath, Vt.PATH, "last_frame_path", t) : void 0
        };
      }
      function Xk(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new Kk.sb({
          prompt: e.prompt.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          filePath: e.filePath?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          imagePath: e.imagePath?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          referenceImagePaths: e.referenceImagePaths.map(e => e.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })),
          durationSeconds: e.durationSeconds,
          aspectRatio: e.aspectRatio,
          resolution: e.resolution,
          lastFramePath: e.lastFramePath?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      function Qk(e, t) {
        return {
          _privacyMode: t,
          result: eT(e.result, t)
        };
      }
      function eT(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: nT(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: sT(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function tT(e, t, r) {
        return new Kk.gl({
          result: rT(e.result, t, r)
        });
      }
      function rT(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: oT(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: iT(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function nT(e, t) {
        return {
          _privacyMode: t,
          filePath: br(e.filePath, Vt.PATH, "file_path", t),
          durationSeconds: e.durationSeconds
        };
      }
      function oT(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new Kk.e4({
          filePath: e.filePath.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          durationSeconds: e.durationSeconds
        });
      }
      function sT(e, t) {
        return {
          _privacyMode: t,
          error: br(e.error, Vt.CODE, "error", t)
        };
      }
      function iT(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new Kk.do({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      function aT(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? Zk(e.args, t) : void 0,
          result: void 0 !== e.result ? Qk(e.result, t) : void 0
        };
      }
      function lT(e, t, r) {
        return new Kk.jm({
          args: void 0 !== e.args ? Xk(e.args, t, r) : void 0,
          result: void 0 !== e.result ? tT(e.result, t, r) : void 0
        });
      }
      var cT = r(62379);
      function uT(e, t) {
        return {
          _privacyMode: t,
          server: e.server,
          toolName: e.toolName,
          pattern: e.pattern,
          toolCallId: e.toolCallId
        };
      }