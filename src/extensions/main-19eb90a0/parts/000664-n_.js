function n_(e, t) {
        return {
          _privacyMode: t,
          accessKey: (0, n.cZ)(e.accessKey, n.po.CREDENTIALS, "access_key", t),
          secretKey: (0, n.cZ)(e.secretKey, n.po.CREDENTIALS, "secret_key", t),
          region: e.region,
          sessionToken: void 0 !== e.sessionToken ? (0, n.cZ)(e.sessionToken, n.po.CREDENTIALS, "session_token", t) : void 0
        };
      }
      function s_(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Qv.R4({
          accessKey: e.accessKey.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          secretKey: e.secretKey.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          region: e.region,
          sessionToken: e.sessionToken?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function o_(e, t) {
        return {
          _privacyMode: t,
          id: e.id,
          value: (0, n.cZ)(e.value, n.po.CODE, "value", t)
        };
      }
      function i_(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Qv.SR({
          id: e.id,
          value: e.value.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      var a_ = r(43081);
      function c_(e, t) {
        return {
          _privacyMode: t,
          query: (0, n.cZ)(e.query, n.po.CODE, "query", t),
          toolCallId: e.toolCallId,
          limit: e.limit
        };
      }
      function l_(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new a_.$m({
          query: e.query.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          toolCallId: e.toolCallId,
          limit: e.limit
        });
      }
      function u_(e, t) {
        return {
          _privacyMode: t,
          result: d_(e.result, t)
        };
      }
      function d_(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: h_(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: g_(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function p_(e, t, r) {
        return new a_.pT({
          result: m_(e.result, t, r)
        });
      }
      function m_(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: f_(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: y_(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function h_(e, t) {
        return {
          _privacyMode: t,
          hits: e.hits.map(e => function (e, t) {
            return {
              _privacyMode: t,
              conversationId: e.conversationId,
              title: (0, n.cZ)(e.title, n.po.CODE, "title", t),
              source: e.source,
              updatedAtMs: e.updatedAtMs,
              snippet: void 0 !== e.snippet ? (0, n.cZ)(e.snippet, n.po.CODE, "snippet", t) : void 0
            };
          }(e, t)),
          truncated: e.truncated,
          partial: e.partial,
          rebuilding: e.rebuilding
        };
      }
      function f_(e, t, r) {
        return new a_.H7({
          hits: e.hits.map(e => function (e, t, r) {
            const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
              s = r?.enforcing;
            return new a_.B$({
              conversationId: e.conversationId,
              title: e.title.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              }),
              source: e.source,
              updatedAtMs: e.updatedAtMs,
              snippet: e.snippet?.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              })
            });
          }(e, t, r)),
          truncated: e.truncated,
          partial: e.partial,
          rebuilding: e.rebuilding
        });
      }
      function g_(e, t) {
        return {
          _privacyMode: t,
          error: (0, n.cZ)(e.error, n.po.CODE, "error", t)
        };
      }
      function y_(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new a_.w$({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      var w_ = r(35133);
      function v_(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? c_(e.args, t) : void 0,
          result: void 0 !== e.result ? u_(e.result, t) : void 0
        };
      }
      function __(e, t, r) {
        return new w_.b({
          args: void 0 !== e.args ? l_(e.args, t, r) : void 0,
          result: void 0 !== e.result ? p_(e.result, t, r) : void 0
        });
      }
      var b_ = r(89582);
      function S_(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "blobId":
            return {
              case: "blobId",
              value: e.value
            };
          case "data":
            return {
              case: "data",
              value: (0, n.Yz)(e.value, n.po.CODE, "data", t)
            };
          case "blobIdWithData":
            return {
              case: "blobIdWithData",
              value: I_(e.value, t)
            };
          case "promptUploadRef":
            return {
              case: "promptUploadRef",
              value: T_(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function k_(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "blobId":
            return {
              case: "blobId",
              value: e.value
            };
          case "data":
            return {
              case: "data",
              value: e.value.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              })
            };
          case "blobIdWithData":
            return {
              case: "blobIdWithData",
              value: x_(e.value, t, r)
            };
          case "promptUploadRef":
            return {
              case: "promptUploadRef",
              value: P_(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function I_(e, t) {
        return {
          _privacyMode: t,
          blobId: e.blobId,
          data: (0, n.Yz)(e.data, n.po.CODE, "data", t)
        };
      }
      function x_(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new b_.q6({
          blobId: e.blobId,
          data: e.data.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function E_(e, t) {
        return {
          _privacyMode: t,
          width: e.width,
          height: e.height
        };
      }
      function C_(e, t, r) {
        return new b_.AI({
          width: e.width,
          height: e.height
        });
      }
      function T_(e, t) {
        return {
          _privacyMode: t,
          uploadId: e.uploadId
        };
      }
      function P_(e, t, r) {
        return new b_.tp({
          uploadId: e.uploadId
        });
      }
      function A_(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "blobId":
            return {
              case: "blobId",
              value: e.value
            };
          case "data":
            return {
              case: "data",
              value: (0, n.Yz)(e.value, n.po.CODE, "data", t)
            };
          case "blobIdWithData":
            return {
              case: "blobIdWithData",
              value: R_(e.value, t)
            };
          case "promptUploadRef":
            return {
              case: "promptUploadRef",
              value: T_(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function J_(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "blobId":
            return {
              case: "blobId",
              value: e.value
            };
          case "data":
            return {
              case: "data",
              value: e.value.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              })
            };
          case "blobIdWithData":
            return {
              case: "blobIdWithData",
              value: B_(e.value, t, r)
            };
          case "promptUploadRef":
            return {
              case: "promptUploadRef",
              value: P_(e.value)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function R_(e, t) {
        return {
          _privacyMode: t,
          blobId: e.blobId,
          data: (0, n.Yz)(e.data, n.po.CODE, "data", t)
        };
      }
      function B_(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new b_.wN({
          blobId: e.blobId,
          data: e.data.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function M_(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "blobId":
            return {
              case: "blobId",
              value: e.value
            };
          case "data":
            return {
              case: "data",
              value: (0, n.Yz)(e.value, n.po.CODE, "data", t)
            };
          case "blobIdWithData":
            return {
              case: "blobIdWithData",
              value: O_(e.value, t)
            };
          case "signedUrl":
            return {
              case: "signedUrl",
              value: N_(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function q_(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "blobId":
            return {
              case: "blobId",
              value: e.value
            };
          case "data":
            return {
              case: "data",
              value: e.value.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              })
            };
          case "blobIdWithData":
            return {
              case: "blobIdWithData",
              value: D_(e.value, t, r)
            };
          case "signedUrl":
            return {
              case: "signedUrl",
              value: U_(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function O_(e, t) {
        return {
          _privacyMode: t,
          blobId: e.blobId,
          data: (0, n.Yz)(e.data, n.po.CODE, "data", t)
        };
      }
      function D_(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new b_.qf({
          blobId: e.blobId,
          data: e.data.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function N_(e, t) {
        return {
          _privacyMode: t,
          url: (0, n.cZ)(e.url, n.po.CREDENTIALS, "url", t),
          key: e.key,
          expiresAtUnixMs: e.expiresAtUnixMs,
          refreshAfterUnixMs: e.refreshAfterUnixMs,
          conversationId: e.conversationId
        };
      }
      function U_(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new b_.tS({
          url: e.url.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          key: e.key,
          expiresAtUnixMs: e.expiresAtUnixMs,
          refreshAfterUnixMs: e.refreshAfterUnixMs,
          conversationId: e.conversationId
        });
      }
      function F_(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "data":
            return {
              case: "data",
              value: (0, n.cZ)(e.value, n.po.CODE, "data", t)
            };
          case "blobId":
            return {
              case: "blobId",
              value: e.value
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function $_(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "data":
            return {
              case: "data",
              value: e.value.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              })
            };
          case "blobId":
            return {
              case: "blobId",
              value: e.value
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function L_(e, t) {
        return {
          _privacyMode: t,
          content: (0, n.cZ)(e.content, n.po.CODE, "content", t),
          fullContentLengthCharCount: e.fullContentLengthCharCount
        };
      }
      function j_(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new b_.zm({
          content: e.content.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          fullContentLengthCharCount: e.fullContentLengthCharCount
        });
      }
      function G_(e, t) {
        return {
          _privacyMode: t,
          content: (0, n.cZ)(e.content, n.po.CODE, "content", t),
          fullContentLengthCharCount: e.fullContentLengthCharCount
        };
      }
      function z_(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new b_.Dw({
          content: e.content.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          fullContentLengthCharCount: e.fullContentLengthCharCount
        });
      }
      function H_(e, t) {
        return {
          _privacyMode: t,
          pluginId: e.pluginId,
          capabilityType: e.capabilityType,
          sourcePath: (0, n.cZ)(e.sourcePath, n.po.PATH, "source_path", t),
          snapshotToken: (0, n.cZ)(e.snapshotToken, n.po.CREDENTIALS, "snapshot_token", t),
          resolvedCommitSha: e.resolvedCommitSha
        };
      }
      function W_(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new b_.iN({
          pluginId: e.pluginId,
          capabilityType: e.capabilityType,
          sourcePath: e.sourcePath.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          snapshotToken: e.snapshotToken.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          resolvedCommitSha: e.resolvedCommitSha
        });
      }
      function K_(e, t) {
        return {
          _privacyMode: t,
          recentAgents: e.recentAgents.map(e => function (e, t) {
            return {
              _privacyMode: t,
              name: e.name,
              path: (0, n.cZ)(e.path, n.po.PATH, "path", t),
              overview: void 0 !== e.overview ? (0, n.cZ)(e.overview, n.po.CODE, "overview", t) : void 0
            };
          }(e, t))
        };
      }
      function V_(e, t, r) {
        return new b_.$k({
          recentAgents: e.recentAgents.map(e => function (e, t, r) {
            const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
              s = r?.enforcing;
            return new b_.nU({
              name: e.name,
              path: e.path.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              }),
              overview: e.overview?.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              })
            });
          }(e, t, r))
        });
      }
      function Y_(e, t) {
        return {
          _privacyMode: t,
          callFrames: e.callFrames.map(e => function (e, t) {
            return {
              _privacyMode: t,
              functionName: void 0 !== e.functionName ? (0, n.cZ)(e.functionName, n.po.CODE, "function_name", t) : void 0,
              url: e.url,
              lineNumber: e.lineNumber,
              columnNumber: e.columnNumber
            };
          }(e, t)),
          rawStackTrace: void 0 !== e.rawStackTrace ? (0, n.cZ)(e.rawStackTrace, n.po.CODE, "raw_stack_trace", t) : void 0
        };
      }
      function Z_(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new b_.C8({
          callFrames: e.callFrames.map(e => function (e, t, r) {
            const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
              s = r?.enforcing;
            return new b_.A2({
              functionName: e.functionName?.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              }),
              url: e.url,
              lineNumber: e.lineNumber,
              columnNumber: e.columnNumber
            });
          }(e, t, r)),
          rawStackTrace: e.rawStackTrace?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function Q_(e, t) {
        return {
          _privacyMode: t,
          filesToCommit: e.filesToCommit.map(e => (0, n.cZ)(e, n.po.PATH, "files_to_commit", t)),
          filesToExcludeFromCommit: e.filesToExcludeFromCommit.map(e => (0, n.cZ)(e, n.po.PATH, "files_to_exclude_from_commit", t)),
          shouldStageAllChanges: e.shouldStageAllChanges,
          createPrDraft: e.createPrDraft,
          filesToCommitWithStatus: e.filesToCommitWithStatus.map(e => tb(e, t)),
          filesToExcludeFromCommitWithStatus: e.filesToExcludeFromCommitWithStatus.map(e => tb(e, t))
        };
      }
      function X_(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new b_.SL({
          filesToCommit: e.filesToCommit.map(e => e.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })),
          filesToExcludeFromCommit: e.filesToExcludeFromCommit.map(e => e.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })),
          shouldStageAllChanges: e.shouldStageAllChanges,
          createPrDraft: e.createPrDraft,
          filesToCommitWithStatus: e.filesToCommitWithStatus.map(e => rb(e, t, r)),
          filesToExcludeFromCommitWithStatus: e.filesToExcludeFromCommitWithStatus.map(e => rb(e, t, r))
        });
      }
      function eb(e, t) {
        return {
          _privacyMode: t
        };
      }
      function tb(e, t) {
        return {
          _privacyMode: t,
          path: (0, n.cZ)(e.path, n.po.PATH, "path", t),
          status: e.status
        };
      }
      function rb(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new b_.f2({
          path: e.path.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          status: e.status
        });
      }
      function nb(e, t) {
        return {
          _privacyMode: t,
          filesToPush: e.filesToPush.map(e => (0, n.cZ)(e, n.po.PATH, "files_to_push", t)),
          createPrDraft: e.createPrDraft
        };
      }
      function sb(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new b_.$y({
          filesToPush: e.filesToPush.map(e => e.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })),
          createPrDraft: e.createPrDraft
        });
      }
      function ob(e, t) {
        return {
          _privacyMode: t,
          baseBranch: e.baseBranch,
          prUrl: e.prUrl
        };
      }
      function ib(e, t) {
        return {
          _privacyMode: t,
          baseBranch: e.baseBranch
        };
      }
      function ab(e, t, r) {
        return new b_.nD({
          baseBranch: e.baseBranch
        });
      }
      function cb(e, t) {
        return {
          _privacyMode: t,
          baseBranch: e.baseBranch
        };
      }
      function lb(e, t, r) {
        return new b_.Kn({
          baseBranch: e.baseBranch
        });
      }
      function ub(e, t) {
        return {
          _privacyMode: t,
          remoteBranch: e.remoteBranch
        };
      }
      function db(e, t, r) {
        return new b_._A({
          remoteBranch: e.remoteBranch
        });
      }
      function pb(e, t) {
        return {
          _privacyMode: t,
          branchContext: void 0 !== e.branchContext ? gb(e.branchContext, t) : void 0,
          pathToTemplateFile: void 0 !== e.pathToTemplateFile ? (0, n.cZ)(e.pathToTemplateFile, n.po.PATH, "path_to_template_file", t) : void 0,
          pathToTemplateDir: void 0 !== e.pathToTemplateDir ? (0, n.cZ)(e.pathToTemplateDir, n.po.PATH, "path_to_template_dir", t) : void 0,
          params: mb(e.params, t)
        };
      }
      function mb(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "commitParams":
            return {
              case: "commitParams",
              value: Q_(e.value, t)
            };
          case "commitAndPushParams":
            return {
              case: "commitAndPushParams",
              value: Q_(e.value, t)
            };
          case "pushParams":
            return {
              case: "pushParams",
              value: nb(e.value, t)
            };
          case "createPrParams":
            return {
              case: "createPrParams",
              value: nb(e.value, t)
            };
          case "createPrWithChangesParams":
            return {
              case: "createPrWithChangesParams",
              value: Q_(e.value, t)
            };
          case "fixMergeConflictsParams":
            return {
              case: "fixMergeConflictsParams",
              value: ob(e.value, t)
            };
          case "babysitPrInCloudParams":
            return {
              case: "babysitPrInCloudParams",
              value: ib(e.value, t)
            };
          case "applyLocallyParams":
            return {
              case: "applyLocallyParams",
              value: ub(e.value, t)
            };
          case "checkoutBranchParams":
            return {
              case: "checkoutBranchParams",
              value: ub(e.value, t)
            };
          case "createBranchAndCommitParams":
            return {
              case: "createBranchAndCommitParams",
              value: Q_(e.value, t)
            };
          case "createBranchCommitAndPushParams":
            return {
              case: "createBranchCommitAndPushParams",
              value: Q_(e.value, t)
            };
          case "updateBranchParams":
            return {
              case: "updateBranchParams",
              value: cb(e.value, t)
            };
          case "createBranchParams":
            return {
              case: "createBranchParams",
              value: eb(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function hb(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new b_.Lv({
          branchContext: void 0 !== e.branchContext ? yb(e.branchContext, t, r) : void 0,
          pathToTemplateFile: e.pathToTemplateFile?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          pathToTemplateDir: e.pathToTemplateDir?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          params: fb(e.params, t, r)
        });
      }
      function fb(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "commitParams":
            return {
              case: "commitParams",
              value: X_(e.value, t, r)
            };
          case "commitAndPushParams":
            return {
              case: "commitAndPushParams",
              value: X_(e.value, t, r)
            };
          case "pushParams":
            return {
              case: "pushParams",
              value: sb(e.value, t, r)
            };
          case "createPrParams":
            return {
              case: "createPrParams",
              value: sb(e.value, t, r)
            };
          case "createPrWithChangesParams":
            return {
              case: "createPrWithChangesParams",
              value: X_(e.value, t, r)
            };
          case "fixMergeConflictsParams":
            return {
              case: "fixMergeConflictsParams",
              value: (n = e.value, new b_.F_({
                baseBranch: n.baseBranch,
                prUrl: n.prUrl
              }))
            };
          case "babysitPrInCloudParams":
            return {
              case: "babysitPrInCloudParams",
              value: ab(e.value)
            };
          case "applyLocallyParams":
            return {
              case: "applyLocallyParams",
              value: db(e.value)
            };
          case "checkoutBranchParams":
            return {
              case: "checkoutBranchParams",
              value: db(e.value)
            };
          case "createBranchAndCommitParams":
            return {
              case: "createBranchAndCommitParams",
              value: X_(e.value, t, r)
            };
          case "createBranchCommitAndPushParams":
            return {
              case: "createBranchCommitAndPushParams",
              value: X_(e.value, t, r)
            };
          case "updateBranchParams":
            return {
              case: "updateBranchParams",
              value: lb(e.value)
            };
          case "createBranchParams":
            return {
              case: "createBranchParams",
              value: (e.value, new b_.$K({}))
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
        var n;
      }
      function gb(e, t) {
        return {
          _privacyMode: t,
          currentBranch: e.currentBranch,
          baseBranch: e.baseBranch,
          agentBranchPrefix: e.agentBranchPrefix
        };
      }
      function yb(e, t, r) {
        return new b_.HE({
          currentBranch: e.currentBranch,
          baseBranch: e.baseBranch,
          agentBranchPrefix: e.agentBranchPrefix
        });
      }