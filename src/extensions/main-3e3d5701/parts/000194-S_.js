function S_(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: x_(e.value, t, r)
            };
          case "fileNotFound":
            return {
              case: "fileNotFound",
              value: I_(e.value, t, r)
            };
          case "notFile":
            return {
              case: "notFile",
              value: C_(e.value, t, r)
            };
          case "permissionDenied":
            return {
              case: "permissionDenied",
              value: A_(e.value, t, r)
            };
          case "fileBusy":
            return {
              case: "fileBusy",
              value: M_(e.value, t, r)
            };
          case "rejected":
            return {
              case: "rejected",
              value: O_(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: D_(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function k_(e, t) {
        return {
          _privacyMode: t,
          path: bt(e.path, Ye.PATH, "path", t),
          deletedFile: bt(e.deletedFile, Ye.PATH, "deleted_file", t),
          fileSize: e.fileSize,
          prevContent: bt(e.prevContent, Ye.CODE, "prev_content", t)
        };
      }
      function x_(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new g_.fl({
          path: e.path.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          deletedFile: e.deletedFile.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          fileSize: e.fileSize,
          prevContent: e.prevContent.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function E_(e, t) {
        return {
          _privacyMode: t,
          path: bt(e.path, Ye.PATH, "path", t)
        };
      }
      function I_(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new g_.n0({
          path: e.path.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function T_(e, t) {
        return {
          _privacyMode: t,
          path: bt(e.path, Ye.PATH, "path", t),
          actualType: e.actualType
        };
      }
      function C_(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new g_.LX({
          path: e.path.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          actualType: e.actualType
        });
      }
      function P_(e, t) {
        return {
          _privacyMode: t,
          path: bt(e.path, Ye.PATH, "path", t),
          clientVisibleError: bt(e.clientVisibleError, Ye.CODE, "client_visible_error", t),
          isReadonly: e.isReadonly
        };
      }
      function A_(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new g_.QG({
          path: e.path.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          clientVisibleError: e.clientVisibleError.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          isReadonly: e.isReadonly
        });
      }
      function R_(e, t) {
        return {
          _privacyMode: t,
          path: bt(e.path, Ye.PATH, "path", t)
        };
      }
      function M_(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new g_.vX({
          path: e.path.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function J_(e, t) {
        return {
          _privacyMode: t,
          path: bt(e.path, Ye.PATH, "path", t),
          reason: bt(e.reason, Ye.CODE, "reason", t)
        };
      }
      function O_(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new g_.iq({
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
      function B_(e, t) {
        return {
          _privacyMode: t,
          path: bt(e.path, Ye.PATH, "path", t),
          error: bt(e.error, Ye.CODE, "error", t)
        };
      }
      function D_(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new g_.GU({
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
      var q_ = r(50565);
      function N_(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? y_(e.args, t) : void 0,
          result: void 0 !== e.result ? v_(e.result, t) : void 0
        };
      }
      function F_(e, t, r) {
        return new q_.Y({
          args: void 0 !== e.args ? w_(e.args, t, r) : void 0,
          result: void 0 !== e.result ? b_(e.result, t, r) : void 0
        });
      }
      var U_ = r(55525);
      function L_(e, t) {
        return {
          _privacyMode: t,
          toolCallId: e.toolCallId,
          prUrl: e.prUrl,
          addLabels: e.addLabels.map(e => bt(e, Ye.PATH, "add_labels", t)),
          removeLabels: e.removeLabels.map(e => bt(e, Ye.PATH, "remove_labels", t))
        };
      }
      function $_(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new U_.TR({
          toolCallId: e.toolCallId,
          prUrl: e.prUrl,
          addLabels: e.addLabels.map(e => e.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })),
          removeLabels: e.removeLabels.map(e => e.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }))
        });
      }
      function j_(e, t) {
        return {
          _privacyMode: t,
          result: G_(e.result, t)
        };
      }
      function G_(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: H_(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: V_(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function z_(e, t, r) {
        return new U_.xc({
          result: W_(e.result, t, r)
        });
      }
      function W_(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: K_(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: Y_(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function H_(e, t) {
        return {
          _privacyMode: t,
          prUrl: e.prUrl,
          prNumber: e.prNumber,
          message: bt(e.message, Ye.CODE, "message", t)
        };
      }
      function K_(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new U_.dT({
          prUrl: e.prUrl,
          prNumber: e.prNumber,
          message: e.message.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function V_(e, t) {
        return {
          _privacyMode: t,
          error: bt(e.error, Ye.CODE, "error", t)
        };
      }
      function Y_(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new U_.M2({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function Q_(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? L_(e.args, t) : void 0,
          result: void 0 !== e.result ? j_(e.result, t) : void 0
        };
      }
      function X_(e, t, r) {
        return new U_.Kn({
          args: void 0 !== e.args ? $_(e.args, t, r) : void 0,
          result: void 0 !== e.result ? z_(e.result, t, r) : void 0
        });
      }
      var Z_ = r(6450);
      function eb(e, t) {
        return {
          _privacyMode: t,
          path: bt(e.path, Ye.PATH, "path", t),
          streamContent: void 0 !== e.streamContent ? bt(e.streamContent, Ye.CODE, "stream_content", t) : void 0
        };
      }
      function tb(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Z_.g$({
          path: e.path.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          streamContent: e.streamContent?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function rb(e, t) {
        return {
          _privacyMode: t,
          result: nb(e.result, t)
        };
      }
      function nb(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: ib(e.value, t)
            };
          case "fileNotFound":
            return {
              case: "fileNotFound",
              value: cb(e.value, t)
            };
          case "readPermissionDenied":
            return {
              case: "readPermissionDenied",
              value: ub(e.value, t)
            };
          case "writePermissionDenied":
            return {
              case: "writePermissionDenied",
              value: pb(e.value, t)
            };
          case "rejected":
            return {
              case: "rejected",
              value: hb(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: gb(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function sb(e, t, r) {
        return new Z_.Kc({
          result: ob(e.result, t, r)
        });
      }
      function ob(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: ab(e.value, t, r)
            };
          case "fileNotFound":
            return {
              case: "fileNotFound",
              value: lb(e.value, t, r)
            };
          case "readPermissionDenied":
            return {
              case: "readPermissionDenied",
              value: db(e.value, t, r)
            };
          case "writePermissionDenied":
            return {
              case: "writePermissionDenied",
              value: mb(e.value, t, r)
            };
          case "rejected":
            return {
              case: "rejected",
              value: fb(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: yb(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function ib(e, t) {
        return {
          _privacyMode: t,
          path: bt(e.path, Ye.PATH, "path", t),
          linesAdded: e.linesAdded,
          linesRemoved: e.linesRemoved,
          diffString: void 0 !== e.diffString ? bt(e.diffString, Ye.CODE, "diff_string", t) : void 0,
          beforeFullFileContent: void 0 !== e.beforeFullFileContent ? bt(e.beforeFullFileContent, Ye.CODE, "before_full_file_content", t) : void 0,
          afterFullFileContent: bt(e.afterFullFileContent, Ye.CODE, "after_full_file_content", t),
          message: void 0 !== e.message ? bt(e.message, Ye.CODE, "message", t) : void 0
        };
      }
      function ab(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Z_.SG({
          path: e.path.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          linesAdded: e.linesAdded,
          linesRemoved: e.linesRemoved,
          diffString: e.diffString?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          beforeFullFileContent: e.beforeFullFileContent?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          afterFullFileContent: e.afterFullFileContent.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          message: e.message?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function cb(e, t) {
        return {
          _privacyMode: t,
          path: bt(e.path, Ye.PATH, "path", t)
        };
      }
      function lb(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Z_.kF({
          path: e.path.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function ub(e, t) {
        return {
          _privacyMode: t,
          path: bt(e.path, Ye.PATH, "path", t)
        };
      }
      function db(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Z_.nF({
          path: e.path.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function pb(e, t) {
        return {
          _privacyMode: t,
          path: bt(e.path, Ye.PATH, "path", t),
          error: bt(e.error, Ye.CODE, "error", t),
          isReadonly: e.isReadonly
        };
      }
      function mb(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Z_.uK({
          path: e.path.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          isReadonly: e.isReadonly
        });
      }
      function hb(e, t) {
        return {
          _privacyMode: t,
          path: bt(e.path, Ye.PATH, "path", t),
          reason: bt(e.reason, Ye.CODE, "reason", t)
        };
      }
      function fb(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Z_.pl({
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
      function gb(e, t) {
        return {
          _privacyMode: t,
          path: bt(e.path, Ye.PATH, "path", t),
          error: bt(e.error, Ye.CODE, "error", t),
          modelVisibleError: void 0 !== e.modelVisibleError ? bt(e.modelVisibleError, Ye.CODE, "model_visible_error", t) : void 0
        };
      }
      function yb(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Z_.F({
          path: e.path.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          modelVisibleError: e.modelVisibleError?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function wb(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? eb(e.args, t) : void 0,
          result: void 0 !== e.result ? rb(e.result, t) : void 0
        };
      }
      function vb(e, t, r) {
        return new Z_.T6({
          args: void 0 !== e.args ? tb(e.args, t, r) : void 0,
          result: void 0 !== e.result ? sb(e.result, t, r) : void 0
        });
      }
      function _b(e, t) {
        return {
          _privacyMode: t,
          streamContentDelta: bt(e.streamContentDelta, Ye.CODE, "stream_content_delta", t)
        };
      }
      function bb(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Z_.fw({
          streamContentDelta: e.streamContentDelta.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      var Sb = r(21819);
      function kb(e, t) {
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
      function xb(e, t, r) {
        return new Sb.wd({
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
      function Eb(e, t) {
        return {
          _privacyMode: t,
          result: Ib(e.result, t)
        };
      }
      function Ib(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: Pb(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: Rb(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function Tb(e, t, r) {
        return new Sb.K2({
          result: Cb(e.result, t, r)
        });
      }
      function Cb(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: Ab(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: Mb(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function Pb(e, t) {
        return {
          _privacyMode: t,
          summary: bt(e.summary, Ye.CODE, "summary", t),
          agentCount: e.agentCount,
          writtenPaths: e.writtenPaths.map(e => bt(e, Ye.PATH, "written_paths", t)),
          unavailableBcIds: e.unavailableBcIds
        };
      }
      function Ab(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Sb.gD({
          summary: e.summary.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          agentCount: e.agentCount,
          writtenPaths: e.writtenPaths.map(e => e.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })),
          unavailableBcIds: e.unavailableBcIds
        });
      }
      function Rb(e, t) {
        return {
          _privacyMode: t,
          error: bt(e.error, Ye.CODE, "error", t)
        };
      }
      function Mb(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Sb.XH({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function Jb(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? kb(e.args, t) : void 0,
          result: void 0 !== e.result ? Eb(e.result, t) : void 0
        };
      }
      function Ob(e, t, r) {
        return new Sb.H({
          args: void 0 !== e.args ? xb(e.args) : void 0,
          result: void 0 !== e.result ? Tb(e.result, t, r) : void 0
        });
      }
      var Bb = r(31489);
      function Db(e, t) {
        return {
          _privacyMode: t,
          url: e.url,
          toolCallId: e.toolCallId
        };
      }
      function qb(e, t, r) {
        return new Bb.UM({
          url: e.url,
          toolCallId: e.toolCallId
        });
      }
      function Nb(e, t) {
        return {
          _privacyMode: t,
          result: Fb(e.result, t)
        };
      }
      function Fb(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: $b(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: Gb(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function Ub(e, t, r) {
        return new Bb.uN({
          result: Lb(e.result, t, r)
        });
      }
      function Lb(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: jb(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: zb(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function $b(e, t) {
        return {
          _privacyMode: t,
          url: e.url,
          content: bt(e.content, Ye.CODE, "content", t),
          statusCode: e.statusCode,
          contentType: e.contentType
        };
      }
      function jb(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Bb.Uk({
          url: e.url,
          content: e.content.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          statusCode: e.statusCode,
          contentType: e.contentType
        });
      }
      function Gb(e, t) {
        return {
          _privacyMode: t,
          url: e.url,
          error: bt(e.error, Ye.CODE, "error", t)
        };
      }
      function zb(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Bb.fk({
          url: e.url,
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      var Wb = r(98320);
      function Hb(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? Db(e.args, t) : void 0,
          result: void 0 !== e.result ? Nb(e.result, t) : void 0
        };
      }
      function Kb(e, t, r) {
        return new Wb.b({
          args: void 0 !== e.args ? qb(e.args) : void 0,
          result: void 0 !== e.result ? Ub(e.result, t, r) : void 0
        });
      }
      function Vb(e, t) {
        return {
          _privacyMode: t,
          description: bt(e.description, Ye.CODE, "description", t),
          filePath: void 0 !== e.filePath ? bt(e.filePath, Ye.PATH, "file_path", t) : void 0,
          referenceImagePaths: e.referenceImagePaths.map(e => bt(e, Ye.PATH, "reference_image_paths", t)),
          aspectRatio: e.aspectRatio
        };
      }
      function Yb(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new W.u7({
          description: e.description.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          filePath: e.filePath?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          referenceImagePaths: e.referenceImagePaths.map(e => e.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })),
          aspectRatio: e.aspectRatio
        });
      }
      function Qb(e, t) {
        return {
          _privacyMode: t,
          result: Xb(e.result, t)
        };
      }
      function Xb(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: tS(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: nS(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function Zb(e, t, r) {
        return new W.k4({
          result: eS(e.result, t, r)
        });
      }
      function eS(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: rS(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: sS(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function tS(e, t) {
        return {
          _privacyMode: t,
          filePath: bt(e.filePath, Ye.PATH, "file_path", t),
          imageData: bt(e.imageData, Ye.CODE, "image_data", t)
        };
      }
      function rS(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new W.gS({
          filePath: e.filePath.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          imageData: e.imageData.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function nS(e, t) {
        return {
          _privacyMode: t,
          error: bt(e.error, Ye.CODE, "error", t)
        };
      }
      function sS(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new W.Ly({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function oS(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? Vb(e.args, t) : void 0,
          result: void 0 !== e.result ? Qb(e.result, t) : void 0
        };
      }
      function iS(e, t, r) {
        return new W.r9({
          args: void 0 !== e.args ? Yb(e.args, t, r) : void 0,
          result: void 0 !== e.result ? Zb(e.result, t, r) : void 0
        });
      }
      function aS(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? Vb(e.args, t) : void 0,
          toolCallId: e.toolCallId
        };
      }
      function cS(e, t, r) {
        return new W.Uj({
          args: void 0 !== e.args ? Yb(e.args, t, r) : void 0,
          toolCallId: e.toolCallId
        });
      }
      function lS(e, t) {
        return {
          _privacyMode: t,
          result: uS(e.result, t)
        };
      }
      function uS(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "approved":
            return {
              case: "approved",
              value: mS(e.value, t)
            };
          case "rejected":
            return {
              case: "rejected",
              value: fS(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function dS(e, t, r) {
        return new W.vW({
          result: pS(e.result, t, r)
        });
      }
      function pS(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "approved":
            return {
              case: "approved",
              value: hS(e.value, t, r)
            };
          case "rejected":
            return {
              case: "rejected",
              value: gS(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function mS(e, t) {
        return {
          _privacyMode: t,
          description: bt(e.description, Ye.CODE, "description", t)
        };
      }
      function hS(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new W.l3({
          description: e.description.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function fS(e, t) {
        return {
          _privacyMode: t,
          reason: bt(e.reason, Ye.CODE, "reason", t)
        };
      }
      function gS(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new W.Uq({
          reason: e.reason.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      var yS = r(92093);
      function wS(e, t) {
        return {
          _privacyMode: t,
          prompt: bt(e.prompt, Ye.CODE, "prompt", t),
          filePath: void 0 !== e.filePath ? bt(e.filePath, Ye.PATH, "file_path", t) : void 0,
          imagePath: void 0 !== e.imagePath ? bt(e.imagePath, Ye.PATH, "image_path", t) : void 0,
          referenceImagePaths: e.referenceImagePaths.map(e => bt(e, Ye.PATH, "reference_image_paths", t)),
          durationSeconds: e.durationSeconds,
          aspectRatio: e.aspectRatio,
          resolution: e.resolution,
          lastFramePath: void 0 !== e.lastFramePath ? bt(e.lastFramePath, Ye.PATH, "last_frame_path", t) : void 0
        };
      }
      function vS(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new yS.sb({
          prompt: e.prompt.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          filePath: e.filePath?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          imagePath: e.imagePath?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          referenceImagePaths: e.referenceImagePaths.map(e => e.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })),
          durationSeconds: e.durationSeconds,
          aspectRatio: e.aspectRatio,
          resolution: e.resolution,
          lastFramePath: e.lastFramePath?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function _S(e, t) {
        return {
          _privacyMode: t,
          result: bS(e.result, t)
        };
      }
      function bS(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: xS(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: IS(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function SS(e, t, r) {
        return new yS.gl({
          result: kS(e.result, t, r)
        });
      }
      function kS(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: ES(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: TS(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function xS(e, t) {
        return {
          _privacyMode: t,
          filePath: bt(e.filePath, Ye.PATH, "file_path", t),
          durationSeconds: e.durationSeconds
        };
      }
      function ES(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new yS.e4({
          filePath: e.filePath.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          durationSeconds: e.durationSeconds
        });
      }
      function IS(e, t) {
        return {
          _privacyMode: t,
          error: bt(e.error, Ye.CODE, "error", t)
        };
      }
      function TS(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new yS.do({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function CS(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? wS(e.args, t) : void 0,
          result: void 0 !== e.result ? _S(e.result, t) : void 0
        };
      }
      function PS(e, t, r) {
        return new yS.jm({
          args: void 0 !== e.args ? vS(e.args, t, r) : void 0,
          result: void 0 !== e.result ? SS(e.result, t, r) : void 0
        });
      }
      var AS = r(62379);
      function RS(e, t) {
        return {
          _privacyMode: t,
          server: e.server,
          toolName: e.toolName,
          pattern: e.pattern,
          toolCallId: e.toolCallId
        };
      }