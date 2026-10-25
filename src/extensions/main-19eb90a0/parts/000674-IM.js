function IM(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: CM(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: PM(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function xM(e, t, r) {
        return new _M.mr({
          result: EM(e.result, t, r)
        });
      }
      function EM(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: TM(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: AM(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function CM(e, t) {
        return {
          _privacyMode: t,
          output: (0, n.cZ)(e.output, n.po.CODE, "output", t),
          truncation: void 0 !== e.truncation ? pm(e.truncation, t) : void 0,
          matchLimitReached: e.matchLimitReached,
          linesTruncated: e.linesTruncated
        };
      }
      function TM(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new _M.oC({
          output: e.output.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          truncation: void 0 !== e.truncation ? mm(e.truncation) : void 0,
          matchLimitReached: e.matchLimitReached,
          linesTruncated: e.linesTruncated
        });
      }
      function PM(e, t) {
        return {
          _privacyMode: t,
          error: (0, n.cZ)(e.error, n.po.CODE, "error", t)
        };
      }
      function AM(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new _M.hP({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      var JM = r(53996);
      function RM(e, t) {
        return {
          _privacyMode: t,
          path: void 0 !== e.path ? (0, n.cZ)(e.path, n.po.PATH, "path", t) : void 0,
          limit: e.limit
        };
      }
      function BM(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new JM.D8({
          path: e.path?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          limit: e.limit
        });
      }
      function MM(e, t) {
        return {
          _privacyMode: t,
          result: qM(e.result, t)
        };
      }
      function qM(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: NM(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: FM(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function OM(e, t, r) {
        return new JM.pX({
          result: DM(e.result, t, r)
        });
      }
      function DM(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: UM(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: $M(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function NM(e, t) {
        return {
          _privacyMode: t,
          output: (0, n.cZ)(e.output, n.po.PATH, "output", t),
          truncation: void 0 !== e.truncation ? pm(e.truncation, t) : void 0,
          entryLimitReached: e.entryLimitReached
        };
      }
      function UM(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new JM.f5({
          output: e.output.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          truncation: void 0 !== e.truncation ? mm(e.truncation) : void 0,
          entryLimitReached: e.entryLimitReached
        });
      }
      function FM(e, t) {
        return {
          _privacyMode: t,
          error: (0, n.cZ)(e.error, n.po.CODE, "error", t)
        };
      }
      function $M(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new JM.iG({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      var LM = r(39857);
      function jM(e, t) {
        return {
          _privacyMode: t,
          path: (0, n.cZ)(e.path, n.po.PATH, "path", t),
          offset: e.offset,
          limit: e.limit
        };
      }
      function GM(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new LM.cE({
          path: e.path.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          offset: e.offset,
          limit: e.limit
        });
      }
      function zM(e, t) {
        return {
          _privacyMode: t,
          result: HM(e.result, t)
        };
      }
      function HM(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: VM(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: ZM(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function WM(e, t, r) {
        return new LM.Q({
          result: KM(e.result, t, r)
        });
      }
      function KM(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: YM(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: QM(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function VM(e, t) {
        return {
          _privacyMode: t,
          output: (0, n.cZ)(e.output, n.po.CODE, "output", t),
          truncation: void 0 !== e.truncation ? pm(e.truncation, t) : void 0
        };
      }
      function YM(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new LM.yP({
          output: e.output.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          truncation: void 0 !== e.truncation ? mm(e.truncation) : void 0
        });
      }
      function ZM(e, t) {
        return {
          _privacyMode: t,
          error: (0, n.cZ)(e.error, n.po.CODE, "error", t)
        };
      }
      function QM(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new LM.tB({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      var XM = r(43464);
      function eq(e, t) {
        return {
          _privacyMode: t,
          path: (0, n.cZ)(e.path, n.po.PATH, "path", t),
          content: (0, n.cZ)(e.content, n.po.CODE, "content", t)
        };
      }
      function tq(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new XM.VA({
          path: e.path.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          content: e.content.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function rq(e, t) {
        return {
          _privacyMode: t,
          result: nq(e.result, t)
        };
      }
      function nq(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: iq(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: cq(e.value, t)
            };
          case "rejected":
            return {
              case: "rejected",
              value: uq(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function sq(e, t, r) {
        return new XM.hO({
          result: oq(e.result, t, r)
        });
      }
      function oq(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: aq(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: lq(e.value, t, r)
            };
          case "rejected":
            return {
              case: "rejected",
              value: dq(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function iq(e, t) {
        return {
          _privacyMode: t,
          output: (0, n.cZ)(e.output, n.po.CODE, "output", t)
        };
      }
      function aq(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new XM.vu({
          output: e.output.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function cq(e, t) {
        return {
          _privacyMode: t,
          error: (0, n.cZ)(e.error, n.po.CODE, "error", t)
        };
      }
      function lq(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new XM.OD({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function uq(e, t) {
        return {
          _privacyMode: t,
          reason: (0, n.cZ)(e.reason, n.po.CODE, "reason", t)
        };
      }
      function dq(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new XM.Ye({
          reason: e.reason.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      var pq = r(88623);
      function mq(e, t) {
        return {
          _privacyMode: t,
          path: (0, n.cZ)(e.path, n.po.PATH, "path", t),
          toolCallId: e.toolCallId,
          offset: e.offset,
          limit: e.limit,
          encodingHint: e.encodingHint,
          digestOnly: e.digestOnly
        };
      }
      function hq(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new pq.a2({
          path: e.path.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          toolCallId: e.toolCallId,
          offset: e.offset,
          limit: e.limit,
          encodingHint: e.encodingHint,
          digestOnly: e.digestOnly
        });
      }
      function fq(e, t) {
        return {
          _privacyMode: t,
          result: gq(e.result, t)
        };
      }
      function gq(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: vq(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: kq(e.value, t)
            };
          case "rejected":
            return {
              case: "rejected",
              value: xq(e.value, t)
            };
          case "fileNotFound":
            return {
              case: "fileNotFound",
              value: Cq(e.value, t)
            };
          case "permissionDenied":
            return {
              case: "permissionDenied",
              value: Pq(e.value, t)
            };
          case "invalidFile":
            return {
              case: "invalidFile",
              value: Jq(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function yq(e, t, r) {
        return new pq.sV({
          result: wq(e.result, t, r)
        });
      }
      function wq(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: bq(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: Iq(e.value, t, r)
            };
          case "rejected":
            return {
              case: "rejected",
              value: Eq(e.value, t, r)
            };
          case "fileNotFound":
            return {
              case: "fileNotFound",
              value: Tq(e.value, t, r)
            };
          case "permissionDenied":
            return {
              case: "permissionDenied",
              value: Aq(e.value, t, r)
            };
          case "invalidFile":
            return {
              case: "invalidFile",
              value: Rq(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function vq(e, t) {
        return {
          _privacyMode: t,
          path: (0, n.cZ)(e.path, n.po.PATH, "path", t),
          totalLines: e.totalLines,
          fileSize: e.fileSize,
          truncated: e.truncated,
          outputBlobId: e.outputBlobId,
          rangeApplied: e.rangeApplied,
          sha256: e.sha256,
          sizeBytes: e.sizeBytes,
          output: _q(e.output, t)
        };
      }
      function _q(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "content":
            return {
              case: "content",
              value: (0, n.cZ)(e.value, n.po.CODE, "content", t)
            };
          case "data":
            return {
              case: "data",
              value: (0, n.Yz)(e.value, n.po.CODE, "data", t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function bq(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new pq.mE({
          path: e.path.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          totalLines: e.totalLines,
          fileSize: e.fileSize,
          truncated: e.truncated,
          outputBlobId: void 0 !== e.outputBlobId ? e.outputBlobId : void 0,
          rangeApplied: e.rangeApplied,
          sha256: e.sha256,
          sizeBytes: e.sizeBytes,
          output: Sq(e.output, t, r)
        });
      }
      function Sq(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "content":
            return {
              case: "content",
              value: e.value.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              })
            };
          case "data":
            return {
              case: "data",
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
      function kq(e, t) {
        return {
          _privacyMode: t,
          path: (0, n.cZ)(e.path, n.po.PATH, "path", t),
          error: (0, n.cZ)(e.error, n.po.CODE, "error", t)
        };
      }
      function Iq(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new pq.F_({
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
      function xq(e, t) {
        return {
          _privacyMode: t,
          path: (0, n.cZ)(e.path, n.po.PATH, "path", t),
          reason: (0, n.cZ)(e.reason, n.po.CODE, "reason", t)
        };
      }
      function Eq(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new pq.f4({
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
      function Cq(e, t) {
        return {
          _privacyMode: t,
          path: (0, n.cZ)(e.path, n.po.PATH, "path", t)
        };
      }
      function Tq(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new pq.Ko({
          path: e.path.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function Pq(e, t) {
        return {
          _privacyMode: t,
          path: (0, n.cZ)(e.path, n.po.PATH, "path", t)
        };
      }
      function Aq(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new pq.lW({
          path: e.path.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function Jq(e, t) {
        return {
          _privacyMode: t,
          path: (0, n.cZ)(e.path, n.po.PATH, "path", t),
          reason: (0, n.cZ)(e.reason, n.po.CODE, "reason", t)
        };
      }
      function Rq(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new pq.cW({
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
      var Bq = r(82589);
      function Mq(e, t) {
        return {
          _privacyMode: t,
          command: (0, n.cZ)(e.command, n.po.CODE, "command", t),
          workingDirectory: (0, n.cZ)(e.workingDirectory, n.po.PATH, "working_directory", t),
          parsingResult: void 0 !== e.parsingResult ? wk(e.parsingResult, t) : void 0,
          classifierResult: void 0 !== e.classifierResult ? bk(e.classifierResult, t) : void 0,
          toolCallId: e.toolCallId
        };
      }
      function qq(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Bq.C({
          command: e.command.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          workingDirectory: e.workingDirectory.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          parsingResult: void 0 !== e.parsingResult ? vk(e.parsingResult, t, r) : void 0,
          classifierResult: void 0 !== e.classifierResult ? Sk(e.classifierResult, t, r) : void 0,
          toolCallId: e.toolCallId
        });
      }
      function Oq(e, t) {
        return {
          _privacyMode: t,
          allowlisted: e.allowlisted
        };
      }
      function Dq(e, t, r) {
        return new Bq.e({
          allowlisted: e.allowlisted
        });
      }
      var Nq = r(18846);
      function Uq(e, t) {
        return {
          _privacyMode: t,
          toolCallId: e.toolCallId,
          parentConversationId: e.parentConversationId,
          target: void 0 !== e.target ? $q(e.target, t) : void 0,
          conversationContext: e.conversationContext.map(e => function (e, t) {
            return {
              _privacyMode: t,
              role: e.role,
              content: (0, n.cZ)(e.content, n.po.CODE, "content", t),
              position: e.position
            };
          }(e, t))
        };
      }
      function Fq(e, t, r) {
        return new Nq.Th({
          toolCallId: e.toolCallId,
          parentConversationId: e.parentConversationId,
          target: void 0 !== e.target ? Lq(e.target, t, r) : void 0,
          conversationContext: e.conversationContext.map(e => function (e, t, r) {
            const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
              s = r?.enforcing;
            return new Nq.GR({
              role: e.role,
              content: e.content.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              }),
              position: e.position
            });
          }(e, t, r))
        });
      }
      function $q(e, t) {
        return {
          _privacyMode: t,
          action: e.action,
          arguments: e.arguments?.toJson()
        };
      }
      function Lq(e, t, r) {
        return new Nq.RZ({
          action: e.action,
          arguments: void 0 !== e.arguments ? Qu.Struct.fromJson(e.arguments) : void 0
        });
      }
      function jq(e, t) {
        return {
          _privacyMode: t,
          result: Gq(e.result, t)
        };
      }
      function Gq(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: Wq(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: Vq(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function zq(e, t, r) {
        return new Nq.bN({
          result: Hq(e.result, t, r)
        });
      }
      function Hq(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: Kq(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: Yq(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function Wq(e, t) {
        return {
          _privacyMode: t,
          decision: e.decision,
          blockReason: void 0 !== e.blockReason ? (0, n.cZ)(e.blockReason, n.po.CODE, "block_reason", t) : void 0,
          proposedAllowRule: void 0 !== e.proposedAllowRule ? (0, n.cZ)(e.proposedAllowRule, n.po.CODE, "proposed_allow_rule", t) : void 0,
          appliedRules: e.appliedRules.map(e => function (e, t) {
            return {
              _privacyMode: t,
              effect: e.effect,
              text: (0, n.cZ)(e.text, n.po.CODE, "text", t),
              source: e.source
            };
          }(e, t)),
          proposedAllowRuleReplaces: void 0 !== e.proposedAllowRuleReplaces ? (0, n.cZ)(e.proposedAllowRuleReplaces, n.po.CODE, "proposed_allow_rule_replaces", t) : void 0
        };
      }
      function Kq(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Nq.B9({
          decision: e.decision,
          blockReason: e.blockReason?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          proposedAllowRule: e.proposedAllowRule?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          appliedRules: e.appliedRules.map(e => function (e, t, r) {
            const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
              s = r?.enforcing;
            return new Nq.$g({
              effect: e.effect,
              text: e.text.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              }),
              source: e.source
            });
          }(e, t, r)),
          proposedAllowRuleReplaces: e.proposedAllowRuleReplaces?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function Vq(e, t) {
        return {
          _privacyMode: t,
          error: (0, n.cZ)(e.error, n.po.CODE, "error", t)
        };
      }
      function Yq(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Nq.WZ({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      var Zq = r(12544);
      function Qq(e, t) {
        return {
          _privacyMode: t,
          toolCallId: e.toolCallId,
          subagentType: e.subagentType,
          modelId: e.modelId,
          prompt: (0, n.cZ)(e.prompt, n.po.CODE, "prompt", t),
          readonly: e.readonly,
          resumeAgentId: e.resumeAgentId,
          runInBackground: e.runInBackground,
          continuationConfig: void 0 !== e.continuationConfig ? rO(e.continuationConfig, t) : void 0,
          parentConversationId: e.parentConversationId,
          interrupt: e.interrupt,
          mode: e.mode,
          forkAgentId: e.forkAgentId,
          rootParentConversationId: e.rootParentConversationId,
          selectedContext: void 0 !== e.selectedContext ? wb(e.selectedContext, t) : void 0,
          directMetaParentChildSubagent: e.directMetaParentChildSubagent,
          environment: e.environment,
          cloudBaseBranch: e.cloudBaseBranch,
          modelParameters: e.modelParameters.map(e => o_(e, t)),
          credentials: Xq(e.credentials, t)
        };
      }
      function Xq(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "apiKeyCredentials":
            return {
              case: "apiKeyCredentials",
              value: Xv(e.value, t)
            };
          case "azureCredentials":
            return {
              case: "azureCredentials",
              value: t_(e.value, t)
            };
          case "bedrockCredentials":
            return {
              case: "bedrockCredentials",
              value: n_(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function eO(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Zq.Pw({
          toolCallId: e.toolCallId,
          subagentType: e.subagentType,
          modelId: e.modelId,
          prompt: e.prompt.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          readonly: e.readonly,
          resumeAgentId: e.resumeAgentId,
          runInBackground: e.runInBackground,
          continuationConfig: void 0 !== e.continuationConfig ? nO(e.continuationConfig, t, r) : void 0,
          parentConversationId: e.parentConversationId,
          interrupt: e.interrupt,
          mode: e.mode,
          forkAgentId: e.forkAgentId,
          rootParentConversationId: e.rootParentConversationId,
          selectedContext: void 0 !== e.selectedContext ? vb(e.selectedContext, t, r) : void 0,
          directMetaParentChildSubagent: e.directMetaParentChildSubagent,
          environment: e.environment,
          cloudBaseBranch: e.cloudBaseBranch,
          modelParameters: e.modelParameters.map(e => i_(e, t, r)),
          credentials: tO(e.credentials, t, r)
        });
      }
      function tO(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "apiKeyCredentials":
            return {
              case: "apiKeyCredentials",
              value: e_(e.value, t, r)
            };
          case "azureCredentials":
            return {
              case: "azureCredentials",
              value: r_(e.value, t, r)
            };
          case "bedrockCredentials":
            return {
              case: "bedrockCredentials",
              value: s_(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function rO(e, t) {
        return {
          _privacyMode: t,
          idleThreshold: e.idleThreshold,
          maxLoops: e.maxLoops,
          nudgeMessage: e.nudgeMessage,
          escapeMessageTemplate: e.escapeMessageTemplate,
          collectBackgroundChildren: e.collectBackgroundChildren,
          childrenCompletedMessageTemplate: e.childrenCompletedMessageTemplate,
          continuationRoundDelayMs: e.continuationRoundDelayMs
        };
      }
      function nO(e, t, r) {
        return new Zq.N9({
          idleThreshold: e.idleThreshold,
          maxLoops: e.maxLoops,
          nudgeMessage: e.nudgeMessage,
          escapeMessageTemplate: e.escapeMessageTemplate,
          collectBackgroundChildren: e.collectBackgroundChildren,
          childrenCompletedMessageTemplate: e.childrenCompletedMessageTemplate,
          continuationRoundDelayMs: e.continuationRoundDelayMs
        });
      }
      function sO(e, t) {
        return {
          _privacyMode: t,
          result: oO(e.result, t)
        };
      }
      function oO(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: SO(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: IO(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function iO(e, t, r) {
        return new Zq.vS({
          result: aO(e.result, t, r)
        });
      }
      function aO(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: kO(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: xO(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function cO(e, t) {
        return {
          _privacyMode: t,
          agentId: e.agentId,
          timeoutMs: e.timeoutMs
        };
      }
      function lO(e, t, r) {
        return new Zq.TN({
          agentId: e.agentId,
          timeoutMs: e.timeoutMs
        });
      }
      function uO(e, t) {
        return {
          _privacyMode: t,
          result: dO(e.result, t)
        };
      }
      function dO(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "complete":
            return {
              case: "complete",
              value: hO(e.value, t)
            };
          case "stillRunning":
            return {
              case: "stillRunning",
              value: gO(e.value, t)
            };
          case "notFound":
            return {
              case: "notFound",
              value: wO(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: _O(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function pO(e, t, r) {
        return new Zq.zJ({
          result: mO(e.result, t, r)
        });
      }
      function mO(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "complete":
            return {
              case: "complete",
              value: fO(e.value, t, r)
            };
          case "stillRunning":
            return {
              case: "stillRunning",
              value: yO(e.value, t, r)
            };
          case "notFound":
            return {
              case: "notFound",
              value: vO(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: bO(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function hO(e, t) {
        return {
          _privacyMode: t,
          agentId: e.agentId,
          transcriptPath: void 0 !== e.transcriptPath ? (0, n.cZ)(e.transcriptPath, n.po.PATH, "transcript_path", t) : void 0,
          toolCallCount: e.toolCallCount,
          finalMessage: void 0 !== e.finalMessage ? (0, n.cZ)(e.finalMessage, n.po.CODE, "final_message", t) : void 0
        };
      }
      function fO(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Zq.bE({
          agentId: e.agentId,
          transcriptPath: e.transcriptPath?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          toolCallCount: e.toolCallCount,
          finalMessage: e.finalMessage?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function gO(e, t) {
        return {
          _privacyMode: t,
          agentId: e.agentId,
          transcriptPath: void 0 !== e.transcriptPath ? (0, n.cZ)(e.transcriptPath, n.po.PATH, "transcript_path", t) : void 0
        };
      }