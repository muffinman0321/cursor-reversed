function bI(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: RE(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: yI(e.value, t, r)
            };
          case "rejected":
            return {
              case: "rejected",
              value: JE(e.value, t, r)
            };
          case "permissionDenied":
            return {
              case: "permissionDenied",
              value: BE(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function SI(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? _E(e.args, t) : void 0,
          result: void 0 !== e.result ? wI(e.result, t) : void 0,
          description: e.description
        };
      }
      function kI(e, t, r) {
        return new fI.nz({
          args: void 0 !== e.args ? bE(e.args, t, r) : void 0,
          result: void 0 !== e.result ? _I(e.result, t, r) : void 0,
          description: e.description
        });
      }
      var xI = r(41834),
        EI = r(38036);
      function II(e, t) {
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
      function TI(e, t, r) {
        return new EI.d({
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
      function CI(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? AI(e.args, t) : void 0,
          result: void 0 !== e.result ? MI(e.result, t) : void 0
        };
      }
      function PI(e, t, r) {
        return new xI.WJ({
          args: void 0 !== e.args ? RI(e.args, t, r) : void 0,
          result: void 0 !== e.result ? OI(e.result, t, r) : void 0
        });
      }
      function AI(e, t) {
        return {
          _privacyMode: t,
          command: bt(e.command, Ye.CODE, "command", t),
          timeout: e.timeout
        };
      }
      function RI(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new xI.TI({
          command: e.command.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          timeout: e.timeout
        });
      }
      function MI(e, t) {
        return {
          _privacyMode: t,
          result: JI(e.result, t)
        };
      }
      function JI(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: DI(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: NI(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function OI(e, t, r) {
        return new xI.To({
          result: BI(e.result, t, r)
        });
      }
      function BI(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: qI(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: FI(e.value, t, r)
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
          output: bt(e.output, Ye.CODE, "output", t),
          truncation: void 0 !== e.truncation ? II(e.truncation, t) : void 0,
          fullOutputPath: void 0 !== e.fullOutputPath ? bt(e.fullOutputPath, Ye.PATH, "full_output_path", t) : void 0
        };
      }
      function qI(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new xI.XL({
          output: e.output.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          truncation: void 0 !== e.truncation ? TI(e.truncation) : void 0,
          fullOutputPath: e.fullOutputPath?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function NI(e, t) {
        return {
          _privacyMode: t,
          error: bt(e.error, Ye.CODE, "error", t),
          truncation: void 0 !== e.truncation ? II(e.truncation, t) : void 0,
          fullOutputPath: void 0 !== e.fullOutputPath ? bt(e.fullOutputPath, Ye.PATH, "full_output_path", t) : void 0
        };
      }
      function FI(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new xI.eC({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          truncation: void 0 !== e.truncation ? TI(e.truncation) : void 0,
          fullOutputPath: e.fullOutputPath?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      var UI = r(82628);
      function LI(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? jI(e.args, t) : void 0,
          result: void 0 !== e.result ? zI(e.result, t) : void 0
        };
      }
      function $I(e, t, r) {
        return new UI.EN({
          args: void 0 !== e.args ? GI(e.args, t, r) : void 0,
          result: void 0 !== e.result ? HI(e.result, t, r) : void 0
        });
      }
      function jI(e, t) {
        return {
          _privacyMode: t,
          path: bt(e.path, Ye.PATH, "path", t),
          edits: e.edits.map(e => function (e, t) {
            return {
              _privacyMode: t,
              oldText: bt(e.oldText, Ye.CODE, "old_text", t),
              newText: bt(e.newText, Ye.CODE, "new_text", t)
            };
          }(e, t))
        };
      }
      function GI(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new UI.$V({
          path: e.path.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          edits: e.edits.map(e => function (e, t, r) {
            const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
              s = r?.enforcing;
            return new UI.mR({
              oldText: e.oldText.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              }),
              newText: e.newText.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              })
            });
          }(e, t, r))
        });
      }
      function zI(e, t) {
        return {
          _privacyMode: t,
          result: WI(e.result, t)
        };
      }
      function WI(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: VI(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: QI(e.value, t)
            };
          case "rejected":
            return {
              case: "rejected",
              value: ZI(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function HI(e, t, r) {
        return new UI.nX({
          result: KI(e.result, t, r)
        });
      }
      function KI(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: YI(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: XI(e.value, t, r)
            };
          case "rejected":
            return {
              case: "rejected",
              value: eT(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function VI(e, t) {
        return {
          _privacyMode: t,
          output: bt(e.output, Ye.CODE, "output", t),
          diff: bt(e.diff, Ye.CODE, "diff", t),
          patch: bt(e.patch, Ye.CODE, "patch", t),
          firstChangedLine: e.firstChangedLine
        };
      }
      function YI(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new UI.Bz({
          output: e.output.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          diff: e.diff.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          patch: e.patch.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          firstChangedLine: e.firstChangedLine
        });
      }
      function QI(e, t) {
        return {
          _privacyMode: t,
          error: bt(e.error, Ye.CODE, "error", t)
        };
      }
      function XI(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new UI.uX({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function ZI(e, t) {
        return {
          _privacyMode: t,
          reason: bt(e.reason, Ye.CODE, "reason", t)
        };
      }
      function eT(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new UI.AM({
          reason: e.reason.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      var tT = r(78639);
      function rT(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? sT(e.args, t) : void 0,
          result: void 0 !== e.result ? iT(e.result, t) : void 0
        };
      }
      function nT(e, t, r) {
        return new tT.h1({
          args: void 0 !== e.args ? oT(e.args, t, r) : void 0,
          result: void 0 !== e.result ? cT(e.result, t, r) : void 0
        });
      }
      function sT(e, t) {
        return {
          _privacyMode: t,
          pattern: bt(e.pattern, Ye.PATH, "pattern", t),
          path: void 0 !== e.path ? bt(e.path, Ye.PATH, "path", t) : void 0,
          limit: e.limit
        };
      }
      function oT(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new tT.YE({
          pattern: e.pattern.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          path: e.path?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          limit: e.limit
        });
      }
      function iT(e, t) {
        return {
          _privacyMode: t,
          result: aT(e.result, t)
        };
      }
      function aT(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: uT(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: pT(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function cT(e, t, r) {
        return new tT.k4({
          result: lT(e.result, t, r)
        });
      }
      function lT(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: dT(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: mT(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function uT(e, t) {
        return {
          _privacyMode: t,
          output: bt(e.output, Ye.PATH, "output", t),
          truncation: void 0 !== e.truncation ? II(e.truncation, t) : void 0,
          resultLimitReached: e.resultLimitReached
        };
      }
      function dT(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new tT.mZ({
          output: e.output.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          truncation: void 0 !== e.truncation ? TI(e.truncation) : void 0,
          resultLimitReached: e.resultLimitReached
        });
      }
      function pT(e, t) {
        return {
          _privacyMode: t,
          error: bt(e.error, Ye.CODE, "error", t)
        };
      }
      function mT(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new tT.xD({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      var hT = r(64772);
      function fT(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? yT(e.args, t) : void 0,
          result: void 0 !== e.result ? vT(e.result, t) : void 0
        };
      }
      function gT(e, t, r) {
        return new hT.Os({
          args: void 0 !== e.args ? wT(e.args, t, r) : void 0,
          result: void 0 !== e.result ? bT(e.result, t, r) : void 0
        });
      }
      function yT(e, t) {
        return {
          _privacyMode: t,
          pattern: bt(e.pattern, Ye.CODE, "pattern", t),
          path: void 0 !== e.path ? bt(e.path, Ye.PATH, "path", t) : void 0,
          glob: void 0 !== e.glob ? bt(e.glob, Ye.PATH, "glob", t) : void 0,
          ignoreCase: e.ignoreCase,
          literal: e.literal,
          context: e.context,
          limit: e.limit
        };
      }
      function wT(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new hT.NQ({
          pattern: e.pattern.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          path: e.path?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          glob: e.glob?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          ignoreCase: e.ignoreCase,
          literal: e.literal,
          context: e.context,
          limit: e.limit
        });
      }
      function vT(e, t) {
        return {
          _privacyMode: t,
          result: _T(e.result, t)
        };
      }
      function _T(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: kT(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: ET(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function bT(e, t, r) {
        return new hT.xS({
          result: ST(e.result, t, r)
        });
      }
      function ST(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: xT(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: IT(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function kT(e, t) {
        return {
          _privacyMode: t,
          output: bt(e.output, Ye.CODE, "output", t),
          truncation: void 0 !== e.truncation ? II(e.truncation, t) : void 0,
          matchLimitReached: e.matchLimitReached,
          linesTruncated: e.linesTruncated
        };
      }
      function xT(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new hT.N1({
          output: e.output.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          truncation: void 0 !== e.truncation ? TI(e.truncation) : void 0,
          matchLimitReached: e.matchLimitReached,
          linesTruncated: e.linesTruncated
        });
      }
      function ET(e, t) {
        return {
          _privacyMode: t,
          error: bt(e.error, Ye.CODE, "error", t)
        };
      }
      function IT(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new hT.AM({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      var TT = r(35733);
      function CT(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? AT(e.args, t) : void 0,
          result: void 0 !== e.result ? MT(e.result, t) : void 0
        };
      }
      function PT(e, t, r) {
        return new TT.Tf({
          args: void 0 !== e.args ? RT(e.args, t, r) : void 0,
          result: void 0 !== e.result ? OT(e.result, t, r) : void 0
        });
      }
      function AT(e, t) {
        return {
          _privacyMode: t,
          path: void 0 !== e.path ? bt(e.path, Ye.PATH, "path", t) : void 0,
          limit: e.limit
        };
      }
      function RT(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new TT.ag({
          path: e.path?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          limit: e.limit
        });
      }
      function MT(e, t) {
        return {
          _privacyMode: t,
          result: JT(e.result, t)
        };
      }
      function JT(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: DT(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: NT(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function OT(e, t, r) {
        return new TT.G6({
          result: BT(e.result, t, r)
        });
      }
      function BT(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: qT(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: FT(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function DT(e, t) {
        return {
          _privacyMode: t,
          output: bt(e.output, Ye.PATH, "output", t),
          truncation: void 0 !== e.truncation ? II(e.truncation, t) : void 0,
          entryLimitReached: e.entryLimitReached
        };
      }
      function qT(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new TT.e6({
          output: e.output.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          truncation: void 0 !== e.truncation ? TI(e.truncation) : void 0,
          entryLimitReached: e.entryLimitReached
        });
      }
      function NT(e, t) {
        return {
          _privacyMode: t,
          error: bt(e.error, Ye.CODE, "error", t)
        };
      }
      function FT(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new TT.XJ({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      var UT = r(26880);
      function LT(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? jT(e.args, t) : void 0,
          result: void 0 !== e.result ? zT(e.result, t) : void 0
        };
      }
      function $T(e, t, r) {
        return new UT.oT({
          args: void 0 !== e.args ? GT(e.args, t, r) : void 0,
          result: void 0 !== e.result ? HT(e.result, t, r) : void 0
        });
      }
      function jT(e, t) {
        return {
          _privacyMode: t,
          path: bt(e.path, Ye.PATH, "path", t),
          offset: e.offset,
          limit: e.limit
        };
      }
      function GT(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new UT.tC({
          path: e.path.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          offset: e.offset,
          limit: e.limit
        });
      }
      function zT(e, t) {
        return {
          _privacyMode: t,
          result: WT(e.result, t)
        };
      }
      function WT(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: VT(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: QT(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function HT(e, t, r) {
        return new UT.z1({
          result: KT(e.result, t, r)
        });
      }
      function KT(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: YT(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: XT(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function VT(e, t) {
        return {
          _privacyMode: t,
          output: bt(e.output, Ye.CODE, "output", t),
          truncation: void 0 !== e.truncation ? II(e.truncation, t) : void 0
        };
      }
      function YT(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new UT.ni({
          output: e.output.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          truncation: void 0 !== e.truncation ? TI(e.truncation) : void 0
        });
      }
      function QT(e, t) {
        return {
          _privacyMode: t,
          error: bt(e.error, Ye.CODE, "error", t)
        };
      }
      function XT(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new UT.oS({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      var ZT = r(75377);
      function eC(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? rC(e.args, t) : void 0,
          result: void 0 !== e.result ? sC(e.result, t) : void 0
        };
      }
      function tC(e, t, r) {
        return new ZT.xP({
          args: void 0 !== e.args ? nC(e.args, t, r) : void 0,
          result: void 0 !== e.result ? iC(e.result, t, r) : void 0
        });
      }
      function rC(e, t) {
        return {
          _privacyMode: t,
          path: bt(e.path, Ye.PATH, "path", t),
          content: bt(e.content, Ye.CODE, "content", t)
        };
      }
      function nC(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new ZT.w0({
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
      function sC(e, t) {
        return {
          _privacyMode: t,
          result: oC(e.result, t)
        };
      }
      function oC(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: cC(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: uC(e.value, t)
            };
          case "rejected":
            return {
              case: "rejected",
              value: pC(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function iC(e, t, r) {
        return new ZT.gY({
          result: aC(e.result, t, r)
        });
      }
      function aC(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: lC(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: dC(e.value, t, r)
            };
          case "rejected":
            return {
              case: "rejected",
              value: mC(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function cC(e, t) {
        return {
          _privacyMode: t,
          output: bt(e.output, Ye.CODE, "output", t)
        };
      }
      function lC(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new ZT.qb({
          output: e.output.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function uC(e, t) {
        return {
          _privacyMode: t,
          error: bt(e.error, Ye.CODE, "error", t)
        };
      }
      function dC(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new ZT.jE({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function pC(e, t) {
        return {
          _privacyMode: t,
          reason: bt(e.reason, Ye.CODE, "reason", t)
        };
      }
      function mC(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new ZT.Fe({
          reason: e.reason.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      var hC = r(76476);
      function fC(e, t) {
        return {
          _privacyMode: t,
          toolCallId: e.toolCallId,
          action: gC(e.action, t)
        };
      }
      function gC(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "createPr":
            return {
              case: "createPr",
              value: vC(e.value, t)
            };
          case "updatePr":
            return {
              case: "updatePr",
              value: bC(e.value, t)
            };
          case "postComment":
            return {
              case: "postComment",
              value: kC(e.value, t)
            };
          case "resolveComment":
            return {
              case: "resolveComment",
              value: EC(e.value, t)
            };
          case "getCiStatus":
            return {
              case: "getCiStatus",
              value: TC(e.value, t)
            };
          case "setPrStatus":
            return {
              case: "setPrStatus",
              value: PC(e.value, t)
            };
          case "mergePr":
            return {
              case: "mergePr",
              value: RC(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function yC(e, t, r) {
        return new hC.Xd({
          toolCallId: e.toolCallId,
          action: wC(e.action, t, r)
        });
      }
      function wC(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "createPr":
            return {
              case: "createPr",
              value: _C(e.value, t, r)
            };
          case "updatePr":
            return {
              case: "updatePr",
              value: SC(e.value, t, r)
            };
          case "postComment":
            return {
              case: "postComment",
              value: xC(e.value, t, r)
            };
          case "resolveComment":
            return {
              case: "resolveComment",
              value: IC(e.value, t, r)
            };
          case "getCiStatus":
            return {
              case: "getCiStatus",
              value: CC(e.value, t, r)
            };
          case "setPrStatus":
            return {
              case: "setPrStatus",
              value: AC(e.value, t, r)
            };
          case "mergePr":
            return {
              case: "mergePr",
              value: MC(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function vC(e, t) {
        return {
          _privacyMode: t,
          title: bt(e.title, Ye.CODE, "title", t),
          body: bt(e.body, Ye.CODE, "body", t),
          baseBranch: void 0 !== e.baseBranch ? bt(e.baseBranch, Ye.PATH, "base_branch", t) : void 0,
          draft: e.draft,
          branchName: bt(e.branchName, Ye.PATH, "branch_name", t),
          addLabels: e.addLabels.map(e => bt(e, Ye.PATH, "add_labels", t)),
          repoUrl: void 0 !== e.repoUrl ? bt(e.repoUrl, Ye.PATH, "repo_url", t) : void 0,
          skipBranchPrefixCheck: e.skipBranchPrefixCheck,
          stackOnPrNumber: e.stackOnPrNumber
        };
      }
      function _C(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new hC.$3({
          title: e.title.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          body: e.body.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          baseBranch: e.baseBranch?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          draft: e.draft,
          branchName: e.branchName.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          addLabels: e.addLabels.map(e => e.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })),
          repoUrl: e.repoUrl?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          skipBranchPrefixCheck: e.skipBranchPrefixCheck,
          stackOnPrNumber: e.stackOnPrNumber
        });
      }
      function bC(e, t) {
        return {
          _privacyMode: t,
          prUrl: e.prUrl,
          title: void 0 !== e.title ? bt(e.title, Ye.CODE, "title", t) : void 0,
          body: void 0 !== e.body ? bt(e.body, Ye.CODE, "body", t) : void 0,
          baseBranch: void 0 !== e.baseBranch ? bt(e.baseBranch, Ye.PATH, "base_branch", t) : void 0,
          branchName: void 0 !== e.branchName ? bt(e.branchName, Ye.PATH, "branch_name", t) : void 0,
          addLabels: e.addLabels.map(e => bt(e, Ye.PATH, "add_labels", t)),
          removeLabels: e.removeLabels.map(e => bt(e, Ye.PATH, "remove_labels", t)),
          repoUrl: void 0 !== e.repoUrl ? bt(e.repoUrl, Ye.PATH, "repo_url", t) : void 0,
          stackOnPrNumber: e.stackOnPrNumber,
          clearStack: e.clearStack,
          draft: e.draft
        };
      }
      function SC(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new hC.YP({
          prUrl: e.prUrl,
          title: e.title?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          body: e.body?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          baseBranch: e.baseBranch?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          branchName: e.branchName?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          addLabels: e.addLabels.map(e => e.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })),
          removeLabels: e.removeLabels.map(e => e.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })),
          repoUrl: e.repoUrl?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          stackOnPrNumber: e.stackOnPrNumber,
          clearStack: e.clearStack,
          draft: e.draft
        });
      }