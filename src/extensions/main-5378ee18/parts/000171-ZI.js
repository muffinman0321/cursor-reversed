function ZI(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: aI(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: GI(e.value, t, r)
            };
          case "rejected":
            return {
              case: "rejected",
              value: cI(e.value, t, r)
            };
          case "permissionDenied":
            return {
              case: "permissionDenied",
              value: dI(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function XI(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? KC(e.args, t) : void 0,
          result: void 0 !== e.result ? YI(e.result, t) : void 0,
          description: e.description
        };
      }
      function QI(e, t, r) {
        return new HI.nz({
          args: void 0 !== e.args ? ZC(e.args, t, r) : void 0,
          result: void 0 !== e.result ? KI(e.result, t, r) : void 0,
          description: e.description
        });
      }
      var eA = r(41834),
        tA = r(38036);
      function rA(e, t) {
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
      function nA(e, t, r) {
        return new tA.d({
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
      function oA(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? iA(e.args, t) : void 0,
          result: void 0 !== e.result ? lA(e.result, t) : void 0
        };
      }
      function sA(e, t, r) {
        return new eA.WJ({
          args: void 0 !== e.args ? aA(e.args, t, r) : void 0,
          result: void 0 !== e.result ? uA(e.result, t, r) : void 0
        });
      }
      function iA(e, t) {
        return {
          _privacyMode: t,
          command: br(e.command, Vt.CODE, "command", t),
          timeout: e.timeout
        };
      }
      function aA(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new eA.TI({
          command: e.command.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          timeout: e.timeout
        });
      }
      function lA(e, t) {
        return {
          _privacyMode: t,
          result: cA(e.result, t)
        };
      }
      function cA(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: pA(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: mA(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function uA(e, t, r) {
        return new eA.To({
          result: dA(e.result, t, r)
        });
      }
      function dA(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: hA(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: fA(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function pA(e, t) {
        return {
          _privacyMode: t,
          output: br(e.output, Vt.CODE, "output", t),
          truncation: void 0 !== e.truncation ? rA(e.truncation, t) : void 0,
          fullOutputPath: void 0 !== e.fullOutputPath ? br(e.fullOutputPath, Vt.PATH, "full_output_path", t) : void 0
        };
      }
      function hA(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new eA.XL({
          output: e.output.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          truncation: void 0 !== e.truncation ? nA(e.truncation) : void 0,
          fullOutputPath: e.fullOutputPath?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      function mA(e, t) {
        return {
          _privacyMode: t,
          error: br(e.error, Vt.CODE, "error", t),
          truncation: void 0 !== e.truncation ? rA(e.truncation, t) : void 0,
          fullOutputPath: void 0 !== e.fullOutputPath ? br(e.fullOutputPath, Vt.PATH, "full_output_path", t) : void 0
        };
      }
      function fA(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new eA.eC({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          truncation: void 0 !== e.truncation ? nA(e.truncation) : void 0,
          fullOutputPath: e.fullOutputPath?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      var gA = r(82628);
      function yA(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? wA(e.args, t) : void 0,
          result: void 0 !== e.result ? _A(e.result, t) : void 0
        };
      }
      function vA(e, t, r) {
        return new gA.EN({
          args: void 0 !== e.args ? bA(e.args, t, r) : void 0,
          result: void 0 !== e.result ? xA(e.result, t, r) : void 0
        });
      }
      function wA(e, t) {
        return {
          _privacyMode: t,
          path: br(e.path, Vt.PATH, "path", t),
          edits: e.edits.map(e => function (e, t) {
            return {
              _privacyMode: t,
              oldText: br(e.oldText, Vt.CODE, "old_text", t),
              newText: br(e.newText, Vt.CODE, "new_text", t)
            };
          }(e, t))
        };
      }
      function bA(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new gA.$V({
          path: e.path.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          edits: e.edits.map(e => function (e, t, r) {
            const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
              o = r?.enforcing;
            return new gA.mR({
              oldText: e.oldText.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: o
              }),
              newText: e.newText.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: o
              })
            });
          }(e, t, r))
        });
      }
      function _A(e, t) {
        return {
          _privacyMode: t,
          result: SA(e.result, t)
        };
      }
      function SA(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: TA(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: CA(e.value, t)
            };
          case "rejected":
            return {
              case: "rejected",
              value: AA(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function xA(e, t, r) {
        return new gA.nX({
          result: kA(e.result, t, r)
        });
      }
      function kA(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: EA(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: IA(e.value, t, r)
            };
          case "rejected":
            return {
              case: "rejected",
              value: PA(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function TA(e, t) {
        return {
          _privacyMode: t,
          output: br(e.output, Vt.CODE, "output", t),
          diff: br(e.diff, Vt.CODE, "diff", t),
          patch: br(e.patch, Vt.CODE, "patch", t),
          firstChangedLine: e.firstChangedLine
        };
      }
      function EA(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new gA.Bz({
          output: e.output.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          diff: e.diff.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          patch: e.patch.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          firstChangedLine: e.firstChangedLine
        });
      }
      function CA(e, t) {
        return {
          _privacyMode: t,
          error: br(e.error, Vt.CODE, "error", t)
        };
      }
      function IA(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new gA.uX({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      function AA(e, t) {
        return {
          _privacyMode: t,
          reason: br(e.reason, Vt.CODE, "reason", t)
        };
      }
      function PA(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new gA.AM({
          reason: e.reason.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      var MA = r(78639);
      function RA(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? DA(e.args, t) : void 0,
          result: void 0 !== e.result ? FA(e.result, t) : void 0
        };
      }
      function OA(e, t, r) {
        return new MA.h1({
          args: void 0 !== e.args ? NA(e.args, t, r) : void 0,
          result: void 0 !== e.result ? UA(e.result, t, r) : void 0
        });
      }
      function DA(e, t) {
        return {
          _privacyMode: t,
          pattern: br(e.pattern, Vt.PATH, "pattern", t),
          path: void 0 !== e.path ? br(e.path, Vt.PATH, "path", t) : void 0,
          limit: e.limit
        };
      }
      function NA(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new MA.YE({
          pattern: e.pattern.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          path: e.path?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          limit: e.limit
        });
      }
      function FA(e, t) {
        return {
          _privacyMode: t,
          result: LA(e.result, t)
        };
      }
      function LA(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: $A(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: jA(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function UA(e, t, r) {
        return new MA.k4({
          result: BA(e.result, t, r)
        });
      }
      function BA(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: qA(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: JA(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function $A(e, t) {
        return {
          _privacyMode: t,
          output: br(e.output, Vt.PATH, "output", t),
          truncation: void 0 !== e.truncation ? rA(e.truncation, t) : void 0,
          resultLimitReached: e.resultLimitReached
        };
      }
      function qA(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new MA.mZ({
          output: e.output.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          truncation: void 0 !== e.truncation ? nA(e.truncation) : void 0,
          resultLimitReached: e.resultLimitReached
        });
      }
      function jA(e, t) {
        return {
          _privacyMode: t,
          error: br(e.error, Vt.CODE, "error", t)
        };
      }
      function JA(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new MA.xD({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      var zA = r(64772);
      function HA(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? GA(e.args, t) : void 0,
          result: void 0 !== e.result ? VA(e.result, t) : void 0
        };
      }
      function WA(e, t, r) {
        return new zA.Os({
          args: void 0 !== e.args ? YA(e.args, t, r) : void 0,
          result: void 0 !== e.result ? ZA(e.result, t, r) : void 0
        });
      }
      function GA(e, t) {
        return {
          _privacyMode: t,
          pattern: br(e.pattern, Vt.CODE, "pattern", t),
          path: void 0 !== e.path ? br(e.path, Vt.PATH, "path", t) : void 0,
          glob: void 0 !== e.glob ? br(e.glob, Vt.PATH, "glob", t) : void 0,
          ignoreCase: e.ignoreCase,
          literal: e.literal,
          context: e.context,
          limit: e.limit
        };
      }
      function YA(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new zA.NQ({
          pattern: e.pattern.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          path: e.path?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          glob: e.glob?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          ignoreCase: e.ignoreCase,
          literal: e.literal,
          context: e.context,
          limit: e.limit
        });
      }
      function VA(e, t) {
        return {
          _privacyMode: t,
          result: KA(e.result, t)
        };
      }
      function KA(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: QA(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: tP(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function ZA(e, t, r) {
        return new zA.xS({
          result: XA(e.result, t, r)
        });
      }
      function XA(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: eP(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: rP(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function QA(e, t) {
        return {
          _privacyMode: t,
          output: br(e.output, Vt.CODE, "output", t),
          truncation: void 0 !== e.truncation ? rA(e.truncation, t) : void 0,
          matchLimitReached: e.matchLimitReached,
          linesTruncated: e.linesTruncated
        };
      }
      function eP(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new zA.N1({
          output: e.output.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          truncation: void 0 !== e.truncation ? nA(e.truncation) : void 0,
          matchLimitReached: e.matchLimitReached,
          linesTruncated: e.linesTruncated
        });
      }
      function tP(e, t) {
        return {
          _privacyMode: t,
          error: br(e.error, Vt.CODE, "error", t)
        };
      }
      function rP(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new zA.AM({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      var nP = r(35733);
      function oP(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? iP(e.args, t) : void 0,
          result: void 0 !== e.result ? lP(e.result, t) : void 0
        };
      }
      function sP(e, t, r) {
        return new nP.Tf({
          args: void 0 !== e.args ? aP(e.args, t, r) : void 0,
          result: void 0 !== e.result ? uP(e.result, t, r) : void 0
        });
      }
      function iP(e, t) {
        return {
          _privacyMode: t,
          path: void 0 !== e.path ? br(e.path, Vt.PATH, "path", t) : void 0,
          limit: e.limit
        };
      }
      function aP(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new nP.ag({
          path: e.path?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          limit: e.limit
        });
      }
      function lP(e, t) {
        return {
          _privacyMode: t,
          result: cP(e.result, t)
        };
      }
      function cP(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: pP(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: mP(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function uP(e, t, r) {
        return new nP.G6({
          result: dP(e.result, t, r)
        });
      }
      function dP(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: hP(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: fP(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function pP(e, t) {
        return {
          _privacyMode: t,
          output: br(e.output, Vt.PATH, "output", t),
          truncation: void 0 !== e.truncation ? rA(e.truncation, t) : void 0,
          entryLimitReached: e.entryLimitReached
        };
      }
      function hP(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new nP.e6({
          output: e.output.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          truncation: void 0 !== e.truncation ? nA(e.truncation) : void 0,
          entryLimitReached: e.entryLimitReached
        });
      }
      function mP(e, t) {
        return {
          _privacyMode: t,
          error: br(e.error, Vt.CODE, "error", t)
        };
      }
      function fP(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new nP.XJ({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      var gP = r(26880);
      function yP(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? wP(e.args, t) : void 0,
          result: void 0 !== e.result ? _P(e.result, t) : void 0
        };
      }
      function vP(e, t, r) {
        return new gP.oT({
          args: void 0 !== e.args ? bP(e.args, t, r) : void 0,
          result: void 0 !== e.result ? xP(e.result, t, r) : void 0
        });
      }
      function wP(e, t) {
        return {
          _privacyMode: t,
          path: br(e.path, Vt.PATH, "path", t),
          offset: e.offset,
          limit: e.limit
        };
      }
      function bP(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new gP.tC({
          path: e.path.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          offset: e.offset,
          limit: e.limit
        });
      }
      function _P(e, t) {
        return {
          _privacyMode: t,
          result: SP(e.result, t)
        };
      }
      function SP(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: TP(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: CP(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function xP(e, t, r) {
        return new gP.z1({
          result: kP(e.result, t, r)
        });
      }
      function kP(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: EP(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: IP(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function TP(e, t) {
        return {
          _privacyMode: t,
          output: br(e.output, Vt.CODE, "output", t),
          truncation: void 0 !== e.truncation ? rA(e.truncation, t) : void 0
        };
      }
      function EP(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new gP.ni({
          output: e.output.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          truncation: void 0 !== e.truncation ? nA(e.truncation) : void 0
        });
      }
      function CP(e, t) {
        return {
          _privacyMode: t,
          error: br(e.error, Vt.CODE, "error", t)
        };
      }
      function IP(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new gP.oS({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      var AP = r(75377);
      function PP(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? RP(e.args, t) : void 0,
          result: void 0 !== e.result ? DP(e.result, t) : void 0
        };
      }
      function MP(e, t, r) {
        return new AP.xP({
          args: void 0 !== e.args ? OP(e.args, t, r) : void 0,
          result: void 0 !== e.result ? FP(e.result, t, r) : void 0
        });
      }
      function RP(e, t) {
        return {
          _privacyMode: t,
          path: br(e.path, Vt.PATH, "path", t),
          content: br(e.content, Vt.CODE, "content", t)
        };
      }
      function OP(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new AP.w0({
          path: e.path.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          content: e.content.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      function DP(e, t) {
        return {
          _privacyMode: t,
          result: NP(e.result, t)
        };
      }
      function NP(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: UP(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: $P(e.value, t)
            };
          case "rejected":
            return {
              case: "rejected",
              value: jP(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function FP(e, t, r) {
        return new AP.gY({
          result: LP(e.result, t, r)
        });
      }
      function LP(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: BP(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: qP(e.value, t, r)
            };
          case "rejected":
            return {
              case: "rejected",
              value: JP(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function UP(e, t) {
        return {
          _privacyMode: t,
          output: br(e.output, Vt.CODE, "output", t)
        };
      }
      function BP(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new AP.qb({
          output: e.output.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      function $P(e, t) {
        return {
          _privacyMode: t,
          error: br(e.error, Vt.CODE, "error", t)
        };
      }
      function qP(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new AP.jE({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      function jP(e, t) {
        return {
          _privacyMode: t,
          reason: br(e.reason, Vt.CODE, "reason", t)
        };
      }
      function JP(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new AP.Fe({
          reason: e.reason.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      var zP = r(76476);
      function HP(e, t) {
        return {
          _privacyMode: t,
          toolCallId: e.toolCallId,
          action: WP(e.action, t)
        };
      }
      function WP(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "createPr":
            return {
              case: "createPr",
              value: VP(e.value, t)
            };
          case "updatePr":
            return {
              case: "updatePr",
              value: ZP(e.value, t)
            };
          case "postComment":
            return {
              case: "postComment",
              value: QP(e.value, t)
            };
          case "resolveComment":
            return {
              case: "resolveComment",
              value: tM(e.value, t)
            };
          case "getCiStatus":
            return {
              case: "getCiStatus",
              value: nM(e.value, t)
            };
          case "setPrStatus":
            return {
              case: "setPrStatus",
              value: sM(e.value, t)
            };
          case "mergePr":
            return {
              case: "mergePr",
              value: aM(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function GP(e, t, r) {
        return new zP.Xd({
          toolCallId: e.toolCallId,
          action: YP(e.action, t, r)
        });
      }
      function YP(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "createPr":
            return {
              case: "createPr",
              value: KP(e.value, t, r)
            };
          case "updatePr":
            return {
              case: "updatePr",
              value: XP(e.value, t, r)
            };
          case "postComment":
            return {
              case: "postComment",
              value: eM(e.value, t, r)
            };
          case "resolveComment":
            return {
              case: "resolveComment",
              value: rM(e.value, t, r)
            };
          case "getCiStatus":
            return {
              case: "getCiStatus",
              value: oM(e.value, t, r)
            };
          case "setPrStatus":
            return {
              case: "setPrStatus",
              value: iM(e.value, t, r)
            };
          case "mergePr":
            return {
              case: "mergePr",
              value: lM(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function VP(e, t) {
        return {
          _privacyMode: t,
          title: br(e.title, Vt.CODE, "title", t),
          body: br(e.body, Vt.CODE, "body", t),
          baseBranch: void 0 !== e.baseBranch ? br(e.baseBranch, Vt.PATH, "base_branch", t) : void 0,
          draft: e.draft,
          branchName: br(e.branchName, Vt.PATH, "branch_name", t),
          addLabels: e.addLabels.map(e => br(e, Vt.PATH, "add_labels", t)),
          repoUrl: void 0 !== e.repoUrl ? br(e.repoUrl, Vt.PATH, "repo_url", t) : void 0,
          skipBranchPrefixCheck: e.skipBranchPrefixCheck,
          stackOnPrNumber: e.stackOnPrNumber
        };
      }
      function KP(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new zP.$3({
          title: e.title.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          body: e.body.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          baseBranch: e.baseBranch?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          draft: e.draft,
          branchName: e.branchName.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          addLabels: e.addLabels.map(e => e.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })),
          repoUrl: e.repoUrl?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          skipBranchPrefixCheck: e.skipBranchPrefixCheck,
          stackOnPrNumber: e.stackOnPrNumber
        });
      }
      function ZP(e, t) {
        return {
          _privacyMode: t,
          prUrl: e.prUrl,
          title: void 0 !== e.title ? br(e.title, Vt.CODE, "title", t) : void 0,
          body: void 0 !== e.body ? br(e.body, Vt.CODE, "body", t) : void 0,
          baseBranch: void 0 !== e.baseBranch ? br(e.baseBranch, Vt.PATH, "base_branch", t) : void 0,
          branchName: void 0 !== e.branchName ? br(e.branchName, Vt.PATH, "branch_name", t) : void 0,
          addLabels: e.addLabels.map(e => br(e, Vt.PATH, "add_labels", t)),
          removeLabels: e.removeLabels.map(e => br(e, Vt.PATH, "remove_labels", t)),
          repoUrl: void 0 !== e.repoUrl ? br(e.repoUrl, Vt.PATH, "repo_url", t) : void 0,
          stackOnPrNumber: e.stackOnPrNumber,
          clearStack: e.clearStack,
          draft: e.draft
        };
      }
      function XP(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new zP.YP({
          prUrl: e.prUrl,
          title: e.title?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          body: e.body?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          baseBranch: e.baseBranch?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          branchName: e.branchName?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          addLabels: e.addLabels.map(e => e.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })),
          removeLabels: e.removeLabels.map(e => e.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })),
          repoUrl: e.repoUrl?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          stackOnPrNumber: e.stackOnPrNumber,
          clearStack: e.clearStack,
          draft: e.draft
        });
      }