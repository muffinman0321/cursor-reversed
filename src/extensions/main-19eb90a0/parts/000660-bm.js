function bm(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: km(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: xm(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function Sm(e, t) {
        return {
          _privacyMode: t,
          output: (0, n.cZ)(e.output, n.po.CODE, "output", t),
          truncation: void 0 !== e.truncation ? pm(e.truncation, t) : void 0,
          fullOutputPath: void 0 !== e.fullOutputPath ? (0, n.cZ)(e.fullOutputPath, n.po.PATH, "full_output_path", t) : void 0
        };
      }
      function km(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new um.XL({
          output: e.output.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          truncation: void 0 !== e.truncation ? mm(e.truncation) : void 0,
          fullOutputPath: e.fullOutputPath?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function Im(e, t) {
        return {
          _privacyMode: t,
          error: (0, n.cZ)(e.error, n.po.CODE, "error", t),
          truncation: void 0 !== e.truncation ? pm(e.truncation, t) : void 0,
          fullOutputPath: void 0 !== e.fullOutputPath ? (0, n.cZ)(e.fullOutputPath, n.po.PATH, "full_output_path", t) : void 0
        };
      }
      function xm(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new um.eC({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          truncation: void 0 !== e.truncation ? mm(e.truncation) : void 0,
          fullOutputPath: e.fullOutputPath?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      var Em = r(82628);
      function Cm(e, t) {
        return {
          _privacyMode: t,
          oldText: (0, n.cZ)(e.oldText, n.po.CODE, "old_text", t),
          newText: (0, n.cZ)(e.newText, n.po.CODE, "new_text", t)
        };
      }
      function Tm(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Em.mR({
          oldText: e.oldText.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          newText: e.newText.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function Pm(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? Jm(e.args, t) : void 0,
          result: void 0 !== e.result ? Bm(e.result, t) : void 0
        };
      }
      function Am(e, t, r) {
        return new Em.EN({
          args: void 0 !== e.args ? Rm(e.args, t, r) : void 0,
          result: void 0 !== e.result ? qm(e.result, t, r) : void 0
        });
      }
      function Jm(e, t) {
        return {
          _privacyMode: t,
          path: (0, n.cZ)(e.path, n.po.PATH, "path", t),
          edits: e.edits.map(e => Cm(e, t))
        };
      }
      function Rm(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Em.$V({
          path: e.path.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          edits: e.edits.map(e => Tm(e, t, r))
        });
      }
      function Bm(e, t) {
        return {
          _privacyMode: t,
          result: Mm(e.result, t)
        };
      }
      function Mm(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: Dm(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: Um(e.value, t)
            };
          case "rejected":
            return {
              case: "rejected",
              value: $m(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function qm(e, t, r) {
        return new Em.nX({
          result: Om(e.result, t, r)
        });
      }
      function Om(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: Nm(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: Fm(e.value, t, r)
            };
          case "rejected":
            return {
              case: "rejected",
              value: Lm(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function Dm(e, t) {
        return {
          _privacyMode: t,
          output: (0, n.cZ)(e.output, n.po.CODE, "output", t),
          diff: (0, n.cZ)(e.diff, n.po.CODE, "diff", t),
          patch: (0, n.cZ)(e.patch, n.po.CODE, "patch", t),
          firstChangedLine: e.firstChangedLine
        };
      }
      function Nm(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Em.Bz({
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
      function Um(e, t) {
        return {
          _privacyMode: t,
          error: (0, n.cZ)(e.error, n.po.CODE, "error", t)
        };
      }
      function Fm(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Em.uX({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function $m(e, t) {
        return {
          _privacyMode: t,
          reason: (0, n.cZ)(e.reason, n.po.CODE, "reason", t)
        };
      }
      function Lm(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Em.AM({
          reason: e.reason.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      var jm = r(78639);
      function Gm(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? Hm(e.args, t) : void 0,
          result: void 0 !== e.result ? Km(e.result, t) : void 0
        };
      }
      function zm(e, t, r) {
        return new jm.h1({
          args: void 0 !== e.args ? Wm(e.args, t, r) : void 0,
          result: void 0 !== e.result ? Ym(e.result, t, r) : void 0
        });
      }
      function Hm(e, t) {
        return {
          _privacyMode: t,
          pattern: (0, n.cZ)(e.pattern, n.po.PATH, "pattern", t),
          path: void 0 !== e.path ? (0, n.cZ)(e.path, n.po.PATH, "path", t) : void 0,
          limit: e.limit
        };
      }
      function Wm(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new jm.YE({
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
      function Km(e, t) {
        return {
          _privacyMode: t,
          result: Vm(e.result, t)
        };
      }
      function Vm(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: Qm(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: eh(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function Ym(e, t, r) {
        return new jm.k4({
          result: Zm(e.result, t, r)
        });
      }
      function Zm(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: Xm(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: th(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function Qm(e, t) {
        return {
          _privacyMode: t,
          output: (0, n.cZ)(e.output, n.po.PATH, "output", t),
          truncation: void 0 !== e.truncation ? pm(e.truncation, t) : void 0,
          resultLimitReached: e.resultLimitReached
        };
      }
      function Xm(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new jm.mZ({
          output: e.output.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          truncation: void 0 !== e.truncation ? mm(e.truncation) : void 0,
          resultLimitReached: e.resultLimitReached
        });
      }
      function eh(e, t) {
        return {
          _privacyMode: t,
          error: (0, n.cZ)(e.error, n.po.CODE, "error", t)
        };
      }
      function th(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new jm.xD({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      var rh = r(64772);
      function nh(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? oh(e.args, t) : void 0,
          result: void 0 !== e.result ? ah(e.result, t) : void 0
        };
      }
      function sh(e, t, r) {
        return new rh.Os({
          args: void 0 !== e.args ? ih(e.args, t, r) : void 0,
          result: void 0 !== e.result ? lh(e.result, t, r) : void 0
        });
      }
      function oh(e, t) {
        return {
          _privacyMode: t,
          pattern: (0, n.cZ)(e.pattern, n.po.CODE, "pattern", t),
          path: void 0 !== e.path ? (0, n.cZ)(e.path, n.po.PATH, "path", t) : void 0,
          glob: void 0 !== e.glob ? (0, n.cZ)(e.glob, n.po.PATH, "glob", t) : void 0,
          ignoreCase: e.ignoreCase,
          literal: e.literal,
          context: e.context,
          limit: e.limit
        };
      }
      function ih(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new rh.NQ({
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
      function ah(e, t) {
        return {
          _privacyMode: t,
          result: ch(e.result, t)
        };
      }
      function ch(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: dh(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: mh(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function lh(e, t, r) {
        return new rh.xS({
          result: uh(e.result, t, r)
        });
      }
      function uh(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: ph(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: hh(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function dh(e, t) {
        return {
          _privacyMode: t,
          output: (0, n.cZ)(e.output, n.po.CODE, "output", t),
          truncation: void 0 !== e.truncation ? pm(e.truncation, t) : void 0,
          matchLimitReached: e.matchLimitReached,
          linesTruncated: e.linesTruncated
        };
      }
      function ph(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new rh.N1({
          output: e.output.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          truncation: void 0 !== e.truncation ? mm(e.truncation) : void 0,
          matchLimitReached: e.matchLimitReached,
          linesTruncated: e.linesTruncated
        });
      }
      function mh(e, t) {
        return {
          _privacyMode: t,
          error: (0, n.cZ)(e.error, n.po.CODE, "error", t)
        };
      }
      function hh(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new rh.AM({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      var fh = r(35733);
      function gh(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? wh(e.args, t) : void 0,
          result: void 0 !== e.result ? _h(e.result, t) : void 0
        };
      }
      function yh(e, t, r) {
        return new fh.Tf({
          args: void 0 !== e.args ? vh(e.args, t, r) : void 0,
          result: void 0 !== e.result ? Sh(e.result, t, r) : void 0
        });
      }
      function wh(e, t) {
        return {
          _privacyMode: t,
          path: void 0 !== e.path ? (0, n.cZ)(e.path, n.po.PATH, "path", t) : void 0,
          limit: e.limit
        };
      }
      function vh(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new fh.ag({
          path: e.path?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          limit: e.limit
        });
      }
      function _h(e, t) {
        return {
          _privacyMode: t,
          result: bh(e.result, t)
        };
      }
      function bh(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: Ih(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: Eh(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function Sh(e, t, r) {
        return new fh.G6({
          result: kh(e.result, t, r)
        });
      }
      function kh(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: xh(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: Ch(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function Ih(e, t) {
        return {
          _privacyMode: t,
          output: (0, n.cZ)(e.output, n.po.PATH, "output", t),
          truncation: void 0 !== e.truncation ? pm(e.truncation, t) : void 0,
          entryLimitReached: e.entryLimitReached
        };
      }
      function xh(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new fh.e6({
          output: e.output.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          truncation: void 0 !== e.truncation ? mm(e.truncation) : void 0,
          entryLimitReached: e.entryLimitReached
        });
      }
      function Eh(e, t) {
        return {
          _privacyMode: t,
          error: (0, n.cZ)(e.error, n.po.CODE, "error", t)
        };
      }
      function Ch(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new fh.XJ({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      var Th = r(26880);
      function Ph(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? Jh(e.args, t) : void 0,
          result: void 0 !== e.result ? Bh(e.result, t) : void 0
        };
      }
      function Ah(e, t, r) {
        return new Th.oT({
          args: void 0 !== e.args ? Rh(e.args, t, r) : void 0,
          result: void 0 !== e.result ? qh(e.result, t, r) : void 0
        });
      }
      function Jh(e, t) {
        return {
          _privacyMode: t,
          path: (0, n.cZ)(e.path, n.po.PATH, "path", t),
          offset: e.offset,
          limit: e.limit
        };
      }
      function Rh(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Th.tC({
          path: e.path.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          offset: e.offset,
          limit: e.limit
        });
      }
      function Bh(e, t) {
        return {
          _privacyMode: t,
          result: Mh(e.result, t)
        };
      }
      function Mh(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: Dh(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: Uh(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function qh(e, t, r) {
        return new Th.z1({
          result: Oh(e.result, t, r)
        });
      }
      function Oh(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: Nh(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: Fh(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function Dh(e, t) {
        return {
          _privacyMode: t,
          output: (0, n.cZ)(e.output, n.po.CODE, "output", t),
          truncation: void 0 !== e.truncation ? pm(e.truncation, t) : void 0
        };
      }
      function Nh(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Th.ni({
          output: e.output.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          truncation: void 0 !== e.truncation ? mm(e.truncation) : void 0
        });
      }
      function Uh(e, t) {
        return {
          _privacyMode: t,
          error: (0, n.cZ)(e.error, n.po.CODE, "error", t)
        };
      }
      function Fh(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Th.oS({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      var $h = r(75377);
      function Lh(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? Gh(e.args, t) : void 0,
          result: void 0 !== e.result ? Hh(e.result, t) : void 0
        };
      }
      function jh(e, t, r) {
        return new $h.xP({
          args: void 0 !== e.args ? zh(e.args, t, r) : void 0,
          result: void 0 !== e.result ? Kh(e.result, t, r) : void 0
        });
      }
      function Gh(e, t) {
        return {
          _privacyMode: t,
          path: (0, n.cZ)(e.path, n.po.PATH, "path", t),
          content: (0, n.cZ)(e.content, n.po.CODE, "content", t)
        };
      }
      function zh(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new $h.w0({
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
      function Hh(e, t) {
        return {
          _privacyMode: t,
          result: Wh(e.result, t)
        };
      }
      function Wh(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: Yh(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: Qh(e.value, t)
            };
          case "rejected":
            return {
              case: "rejected",
              value: ef(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function Kh(e, t, r) {
        return new $h.gY({
          result: Vh(e.result, t, r)
        });
      }
      function Vh(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: Zh(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: Xh(e.value, t, r)
            };
          case "rejected":
            return {
              case: "rejected",
              value: tf(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function Yh(e, t) {
        return {
          _privacyMode: t,
          output: (0, n.cZ)(e.output, n.po.CODE, "output", t)
        };
      }
      function Zh(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new $h.qb({
          output: e.output.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function Qh(e, t) {
        return {
          _privacyMode: t,
          error: (0, n.cZ)(e.error, n.po.CODE, "error", t)
        };
      }
      function Xh(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new $h.jE({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function ef(e, t) {
        return {
          _privacyMode: t,
          reason: (0, n.cZ)(e.reason, n.po.CODE, "reason", t)
        };
      }
      function tf(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new $h.Fe({
          reason: e.reason.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      var rf = r(76476);
      function nf(e, t) {
        return {
          _privacyMode: t,
          toolCallId: e.toolCallId,
          action: sf(e.action, t)
        };
      }
      function sf(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "createPr":
            return {
              case: "createPr",
              value: cf(e.value, t)
            };
          case "updatePr":
            return {
              case: "updatePr",
              value: uf(e.value, t)
            };
          case "postComment":
            return {
              case: "postComment",
              value: pf(e.value, t)
            };
          case "resolveComment":
            return {
              case: "resolveComment",
              value: hf(e.value, t)
            };
          case "getCiStatus":
            return {
              case: "getCiStatus",
              value: gf(e.value, t)
            };
          case "setPrStatus":
            return {
              case: "setPrStatus",
              value: wf(e.value, t)
            };
          case "mergePr":
            return {
              case: "mergePr",
              value: _f(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function of(e, t, r) {
        return new rf.Xd({
          toolCallId: e.toolCallId,
          action: af(e.action, t, r)
        });
      }
      function af(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "createPr":
            return {
              case: "createPr",
              value: lf(e.value, t, r)
            };
          case "updatePr":
            return {
              case: "updatePr",
              value: df(e.value, t, r)
            };
          case "postComment":
            return {
              case: "postComment",
              value: mf(e.value, t, r)
            };
          case "resolveComment":
            return {
              case: "resolveComment",
              value: ff(e.value, t, r)
            };
          case "getCiStatus":
            return {
              case: "getCiStatus",
              value: yf(e.value, t, r)
            };
          case "setPrStatus":
            return {
              case: "setPrStatus",
              value: vf(e.value, t, r)
            };
          case "mergePr":
            return {
              case: "mergePr",
              value: bf(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function cf(e, t) {
        return {
          _privacyMode: t,
          title: (0, n.cZ)(e.title, n.po.CODE, "title", t),
          body: (0, n.cZ)(e.body, n.po.CODE, "body", t),
          baseBranch: void 0 !== e.baseBranch ? (0, n.cZ)(e.baseBranch, n.po.PATH, "base_branch", t) : void 0,
          draft: e.draft,
          branchName: (0, n.cZ)(e.branchName, n.po.PATH, "branch_name", t),
          addLabels: e.addLabels.map(e => (0, n.cZ)(e, n.po.PATH, "add_labels", t)),
          repoUrl: void 0 !== e.repoUrl ? (0, n.cZ)(e.repoUrl, n.po.PATH, "repo_url", t) : void 0,
          skipBranchPrefixCheck: e.skipBranchPrefixCheck,
          stackOnPrNumber: e.stackOnPrNumber
        };
      }
      function lf(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new rf.$3({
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
      function uf(e, t) {
        return {
          _privacyMode: t,
          prUrl: e.prUrl,
          title: void 0 !== e.title ? (0, n.cZ)(e.title, n.po.CODE, "title", t) : void 0,
          body: void 0 !== e.body ? (0, n.cZ)(e.body, n.po.CODE, "body", t) : void 0,
          baseBranch: void 0 !== e.baseBranch ? (0, n.cZ)(e.baseBranch, n.po.PATH, "base_branch", t) : void 0,
          branchName: void 0 !== e.branchName ? (0, n.cZ)(e.branchName, n.po.PATH, "branch_name", t) : void 0,
          addLabels: e.addLabels.map(e => (0, n.cZ)(e, n.po.PATH, "add_labels", t)),
          removeLabels: e.removeLabels.map(e => (0, n.cZ)(e, n.po.PATH, "remove_labels", t)),
          repoUrl: void 0 !== e.repoUrl ? (0, n.cZ)(e.repoUrl, n.po.PATH, "repo_url", t) : void 0,
          stackOnPrNumber: e.stackOnPrNumber,
          clearStack: e.clearStack,
          draft: e.draft
        };
      }
      function df(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new rf.YP({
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
      function pf(e, t) {
        return {
          _privacyMode: t,
          prUrl: e.prUrl,
          branchName: void 0 !== e.branchName ? (0, n.cZ)(e.branchName, n.po.PATH, "branch_name", t) : void 0,
          body: (0, n.cZ)(e.body, n.po.CODE, "body", t),
          repoUrl: void 0 !== e.repoUrl ? (0, n.cZ)(e.repoUrl, n.po.PATH, "repo_url", t) : void 0,
          inReplyTo: e.inReplyTo,
          path: void 0 !== e.path ? (0, n.cZ)(e.path, n.po.PATH, "path", t) : void 0,
          line: e.line,
          startLine: e.startLine,
          side: e.side,
          replyToReference: e.replyToReference
        };
      }
      function mf(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new rf.ex({
          prUrl: e.prUrl,
          branchName: e.branchName?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          body: e.body.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          repoUrl: e.repoUrl?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          inReplyTo: e.inReplyTo,
          path: e.path?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          line: e.line,
          startLine: e.startLine,
          side: e.side,
          replyToReference: e.replyToReference
        });
      }
      function hf(e, t) {
        return {
          _privacyMode: t,
          prUrl: e.prUrl,
          branchName: void 0 !== e.branchName ? (0, n.cZ)(e.branchName, n.po.PATH, "branch_name", t) : void 0,
          commentId: e.commentId,
          repoUrl: void 0 !== e.repoUrl ? (0, n.cZ)(e.repoUrl, n.po.PATH, "repo_url", t) : void 0,
          commentReference: e.commentReference
        };
      }
      function ff(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new rf.ix({
          prUrl: e.prUrl,
          branchName: e.branchName?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          commentId: e.commentId,
          repoUrl: e.repoUrl?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          commentReference: e.commentReference
        });
      }
      function gf(e, t) {
        return {
          _privacyMode: t,
          prUrl: e.prUrl,
          branchName: void 0 !== e.branchName ? (0, n.cZ)(e.branchName, n.po.PATH, "branch_name", t) : void 0,
          repoUrl: void 0 !== e.repoUrl ? (0, n.cZ)(e.repoUrl, n.po.PATH, "repo_url", t) : void 0
        };
      }
      function yf(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new rf.DU({
          prUrl: e.prUrl,
          branchName: e.branchName?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          repoUrl: e.repoUrl?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function wf(e, t) {
        return {
          _privacyMode: t,
          prUrl: e.prUrl,
          branchName: void 0 !== e.branchName ? (0, n.cZ)(e.branchName, n.po.PATH, "branch_name", t) : void 0,
          repoUrl: void 0 !== e.repoUrl ? (0, n.cZ)(e.repoUrl, n.po.PATH, "repo_url", t) : void 0,
          status: e.status
        };
      }