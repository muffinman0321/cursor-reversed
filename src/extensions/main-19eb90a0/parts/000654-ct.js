function ct(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Fe.tk({
          reason: e.reason,
          detail: e.detail?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function lt(e, t) {
        return {
          _privacyMode: t,
          result: ut(e.result, t)
        };
      }
      function ut(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: ot(e.value, t)
            };
          case "failure":
            return {
              case: "failure",
              value: at(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function dt(e, t, r) {
        return new Fe.a4({
          result: pt(e.result, t, r)
        });
      }
      function pt(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: it(e.value, t, r)
            };
          case "failure":
            return {
              case: "failure",
              value: ct(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function mt(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? nt(e.args, t) : void 0,
          result: void 0 !== e.result ? lt(e.result, t) : void 0
        };
      }
      function ht(e, t, r) {
        return new Fe.LM({
          args: void 0 !== e.args ? st(e.args, t, r) : void 0,
          result: void 0 !== e.result ? dt(e.result, t, r) : void 0
        });
      }
      var ft = r(39129);
      function gt(e, t) {
        return {
          _privacyMode: t,
          currentStep: void 0 !== e.currentStep ? (0, n.cZ)(e.currentStep, n.po.CODE, "current_step", t) : void 0,
          finalSummary: void 0 !== e.finalSummary ? (0, n.cZ)(e.finalSummary, n.po.CODE, "final_summary", t) : void 0,
          completedSubtitle: void 0 !== e.completedSubtitle ? (0, n.cZ)(e.completedSubtitle, n.po.CODE, "completed_subtitle", t) : void 0
        };
      }
      function yt(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new ft.kM({
          currentStep: e.currentStep?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          finalSummary: e.finalSummary?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          completedSubtitle: e.completedSubtitle?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function wt(e, t) {
        return {
          _privacyMode: t,
          currentStep: (0, n.cZ)(e.currentStep, n.po.CODE, "current_step", t),
          messageIndex: e.messageIndex
        };
      }
      function vt(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new ft.Y_({
          currentStep: e.currentStep.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          messageIndex: e.messageIndex
        });
      }
      function _t(e, t) {
        return {
          _privacyMode: t,
          error: (0, n.cZ)(e.error, n.po.CODE, "error", t)
        };
      }
      function bt(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new ft.H6({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function St(e, t) {
        return {
          _privacyMode: t,
          result: kt(e.result, t)
        };
      }
      function kt(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: wt(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: _t(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function It(e, t, r) {
        return new ft.CH({
          result: xt(e.result, t, r)
        });
      }
      function xt(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: vt(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: bt(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function Et(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? gt(e.args, t) : void 0,
          result: void 0 !== e.result ? St(e.result, t) : void 0
        };
      }
      function Ct(e, t, r) {
        return new ft.fd({
          args: void 0 !== e.args ? yt(e.args, t, r) : void 0,
          result: void 0 !== e.result ? It(e.result, t, r) : void 0
        });
      }
      var Tt = r(43643);
      function Pt(e, t) {
        return {
          _privacyMode: t,
          x: e.x,
          y: e.y
        };
      }
      function At(e, t, r) {
        return new Tt.xp({
          x: e.x,
          y: e.y
        });
      }
      function Jt(e, t) {
        return {
          _privacyMode: t,
          toolCallId: e.toolCallId,
          actions: e.actions.map(e => function (e, t) {
            return {
              _privacyMode: t,
              action: qt(e.action, t)
            };
          }(e, t)),
          description: void 0 !== e.description ? (0, n.cZ)(e.description, n.po.CODE, "description", t) : void 0,
          bindUnmappedCharacters: e.bindUnmappedCharacters,
          desktopLeaseActorId: e.desktopLeaseActorId,
          screenshotSettleMs: e.screenshotSettleMs,
          nativeX11Driver: void 0 !== e.nativeX11Driver ? Bt(e.nativeX11Driver, t) : void 0
        };
      }
      function Rt(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Tt.K5({
          toolCallId: e.toolCallId,
          actions: e.actions.map(e => function (e, t, r) {
            return new Tt.ho({
              action: Ot(e.action, t, r)
            });
          }(e, t, r)),
          description: e.description?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          bindUnmappedCharacters: e.bindUnmappedCharacters,
          desktopLeaseActorId: e.desktopLeaseActorId,
          screenshotSettleMs: e.screenshotSettleMs,
          nativeX11Driver: void 0 !== e.nativeX11Driver ? Mt(e.nativeX11Driver, t, r) : void 0
        });
      }
      function Bt(e, t) {
        return {
          _privacyMode: t,
          typingDelayMs: e.typingDelayMs,
          allowFallback: e.allowFallback
        };
      }
      function Mt(e, t, r) {
        return new Tt.AA({
          typingDelayMs: e.typingDelayMs,
          allowFallback: e.allowFallback
        });
      }
      function qt(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "mouseMove":
            return {
              case: "mouseMove",
              value: Dt(e.value, t)
            };
          case "click":
            return {
              case: "click",
              value: Ut(e.value, t)
            };
          case "mouseDown":
            return {
              case: "mouseDown",
              value: $t(e.value, t)
            };
          case "mouseUp":
            return {
              case: "mouseUp",
              value: jt(e.value, t)
            };
          case "drag":
            return {
              case: "drag",
              value: zt(e.value, t)
            };
          case "scroll":
            return {
              case: "scroll",
              value: Wt(e.value, t)
            };
          case "type":
            return {
              case: "type",
              value: Vt(e.value, t)
            };
          case "key":
            return {
              case: "key",
              value: Zt(e.value, t)
            };
          case "wait":
            return {
              case: "wait",
              value: Xt(e.value, t)
            };
          case "screenshot":
            return {
              case: "screenshot",
              value: tr(e.value, t)
            };
          case "cursorPosition":
            return {
              case: "cursorPosition",
              value: nr(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function Ot(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "mouseMove":
            return {
              case: "mouseMove",
              value: Nt(e.value, t, r)
            };
          case "click":
            return {
              case: "click",
              value: Ft(e.value, t, r)
            };
          case "mouseDown":
            return {
              case: "mouseDown",
              value: Lt(e.value, t, r)
            };
          case "mouseUp":
            return {
              case: "mouseUp",
              value: Gt(e.value, t, r)
            };
          case "drag":
            return {
              case: "drag",
              value: Ht(e.value, t, r)
            };
          case "scroll":
            return {
              case: "scroll",
              value: Kt(e.value, t, r)
            };
          case "type":
            return {
              case: "type",
              value: Yt(e.value, t, r)
            };
          case "key":
            return {
              case: "key",
              value: Qt(e.value, t, r)
            };
          case "wait":
            return {
              case: "wait",
              value: er(e.value, t, r)
            };
          case "screenshot":
            return {
              case: "screenshot",
              value: rr(e.value, t, r)
            };
          case "cursorPosition":
            return {
              case: "cursorPosition",
              value: sr(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function Dt(e, t) {
        return {
          _privacyMode: t,
          coordinate: void 0 !== e.coordinate ? Pt(e.coordinate, t) : void 0
        };
      }
      function Nt(e, t, r) {
        return new Tt.Dc({
          coordinate: void 0 !== e.coordinate ? At(e.coordinate) : void 0
        });
      }
      function Ut(e, t) {
        return {
          _privacyMode: t,
          coordinate: void 0 !== e.coordinate ? Pt(e.coordinate, t) : void 0,
          button: e.button,
          count: e.count,
          modifierKeys: e.modifierKeys
        };
      }
      function Ft(e, t, r) {
        return new Tt.vV({
          coordinate: void 0 !== e.coordinate ? At(e.coordinate) : void 0,
          button: e.button,
          count: e.count,
          modifierKeys: e.modifierKeys
        });
      }
      function $t(e, t) {
        return {
          _privacyMode: t,
          button: e.button
        };
      }
      function Lt(e, t, r) {
        return new Tt._3({
          button: e.button
        });
      }
      function jt(e, t) {
        return {
          _privacyMode: t,
          button: e.button
        };
      }
      function Gt(e, t, r) {
        return new Tt.bG({
          button: e.button
        });
      }
      function zt(e, t) {
        return {
          _privacyMode: t,
          path: e.path.map(e => Pt(e, t)),
          button: e.button,
          modifierKeys: e.modifierKeys
        };
      }
      function Ht(e, t, r) {
        return new Tt.RC({
          path: e.path.map(e => At(e)),
          button: e.button,
          modifierKeys: e.modifierKeys
        });
      }
      function Wt(e, t) {
        return {
          _privacyMode: t,
          coordinate: void 0 !== e.coordinate ? Pt(e.coordinate, t) : void 0,
          direction: e.direction,
          amount: e.amount,
          modifierKeys: e.modifierKeys
        };
      }
      function Kt(e, t, r) {
        return new Tt.IC({
          coordinate: void 0 !== e.coordinate ? At(e.coordinate) : void 0,
          direction: e.direction,
          amount: e.amount,
          modifierKeys: e.modifierKeys
        });
      }
      function Vt(e, t) {
        return {
          _privacyMode: t,
          text: (0, n.cZ)(e.text, n.po.CODE, "text", t)
        };
      }
      function Yt(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Tt.hn({
          text: e.text.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function Zt(e, t) {
        return {
          _privacyMode: t,
          key: e.key,
          holdDurationMs: e.holdDurationMs,
          stroke: e.stroke
        };
      }
      function Qt(e, t, r) {
        return new Tt.I8({
          key: e.key,
          holdDurationMs: e.holdDurationMs,
          stroke: e.stroke
        });
      }
      function Xt(e, t) {
        return {
          _privacyMode: t,
          durationMs: e.durationMs
        };
      }
      function er(e, t, r) {
        return new Tt.wm({
          durationMs: e.durationMs
        });
      }
      function tr(e, t) {
        return {
          _privacyMode: t
        };
      }
      function rr(e, t, r) {
        return new Tt.HC({});
      }
      function nr(e, t) {
        return {
          _privacyMode: t
        };
      }
      function sr(e, t, r) {
        return new Tt.oQ({});
      }
      function or(e, t) {
        return {
          _privacyMode: t,
          result: ir(e.result, t)
        };
      }
      function ir(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: lr(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: dr(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function ar(e, t, r) {
        return new Tt.ks({
          result: cr(e.result, t, r)
        });
      }
      function cr(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: ur(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: pr(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function lr(e, t) {
        return {
          _privacyMode: t,
          actionCount: e.actionCount,
          durationMs: e.durationMs,
          screenshot: void 0 !== e.screenshot ? (0, n.cZ)(e.screenshot, n.po.CODE, "screenshot", t) : void 0,
          log: void 0 !== e.log ? (0, n.cZ)(e.log, n.po.CODE, "log", t) : void 0,
          screenshotPath: void 0 !== e.screenshotPath ? (0, n.cZ)(e.screenshotPath, n.po.PATH, "screenshot_path", t) : void 0,
          cursorPosition: void 0 !== e.cursorPosition ? Pt(e.cursorPosition, t) : void 0,
          settleMs: e.settleMs,
          driver: e.driver
        };
      }
      function ur(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Tt.Wd({
          actionCount: e.actionCount,
          durationMs: e.durationMs,
          screenshot: e.screenshot?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          log: e.log?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          screenshotPath: e.screenshotPath?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          cursorPosition: void 0 !== e.cursorPosition ? At(e.cursorPosition) : void 0,
          settleMs: e.settleMs,
          driver: e.driver
        });
      }
      function dr(e, t) {
        return {
          _privacyMode: t,
          error: (0, n.cZ)(e.error, n.po.CODE, "error", t),
          actionCount: e.actionCount,
          durationMs: e.durationMs,
          log: void 0 !== e.log ? (0, n.cZ)(e.log, n.po.CODE, "log", t) : void 0,
          screenshot: void 0 !== e.screenshot ? (0, n.cZ)(e.screenshot, n.po.CODE, "screenshot", t) : void 0,
          screenshotPath: void 0 !== e.screenshotPath ? (0, n.cZ)(e.screenshotPath, n.po.PATH, "screenshot_path", t) : void 0,
          driver: e.driver
        };
      }
      function pr(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Tt.Jb({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          actionCount: e.actionCount,
          durationMs: e.durationMs,
          log: e.log?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          screenshot: e.screenshot?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          screenshotPath: e.screenshotPath?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          driver: e.driver
        });
      }
      function mr(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? Jt(e.args, t) : void 0,
          result: void 0 !== e.result ? or(e.result, t) : void 0
        };
      }
      function hr(e, t, r) {
        return new Tt.t8({
          args: void 0 !== e.args ? Rt(e.args, t, r) : void 0,
          result: void 0 !== e.result ? ar(e.result, t, r) : void 0
        });
      }
      var fr = r(90028);
      function gr(e, t) {
        return {
          _privacyMode: t,
          toolCallId: e.toolCallId,
          reconnect: e.reconnect,
          repoUrl: void 0 !== e.repoUrl ? (0, n.cZ)(e.repoUrl, n.po.PATH, "repo_url", t) : void 0,
          instanceHost: e.instanceHost,
          target: yr(e.target, t)
        };
      }
      function yr(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "github":
            return {
              case: "github",
              value: Er(e.value, t)
            };
          case "gitlab":
            return {
              case: "gitlab",
              value: _r(e.value, t)
            };
          case "bitbucket":
            return {
              case: "bitbucket",
              value: Sr(e.value, t)
            };
          case "azureDevops":
            return {
              case: "azureDevops",
              value: Ir(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function wr(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new fr.fW({
          toolCallId: e.toolCallId,
          reconnect: e.reconnect,
          repoUrl: e.repoUrl?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          instanceHost: e.instanceHost,
          target: vr(e.target, t, r)
        });
      }
      function vr(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "github":
            return {
              case: "github",
              value: Cr(e.value, t, r)
            };
          case "gitlab":
            return {
              case: "gitlab",
              value: br(e.value, t, r)
            };
          case "bitbucket":
            return {
              case: "bitbucket",
              value: kr(e.value, t, r)
            };
          case "azureDevops":
            return {
              case: "azureDevops",
              value: xr(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function _r(e, t) {
        return {
          _privacyMode: t,
          instanceId: e.instanceId
        };
      }
      function br(e, t, r) {
        return new fr.tg({
          instanceId: e.instanceId
        });
      }
      function Sr(e, t) {
        return {
          _privacyMode: t,
          instanceId: e.instanceId
        };
      }
      function kr(e, t, r) {
        return new fr.zO({
          instanceId: e.instanceId
        });
      }
      function Ir(e, t) {
        return {
          _privacyMode: t
        };
      }
      function xr(e, t, r) {
        return new fr.yk({});
      }
      function Er(e, t) {
        return {
          _privacyMode: t,
          repository: void 0 !== e.repository ? Tr(e.repository, t) : void 0,
          gheApplication: e.gheApplication
        };
      }
      function Cr(e, t, r) {
        return new fr.D3({
          repository: void 0 !== e.repository ? Pr(e.repository, t, r) : void 0,
          gheApplication: e.gheApplication
        });
      }
      function Tr(e, t) {
        return {
          _privacyMode: t,
          owner: e.owner,
          repo: e.repo
        };
      }
      function Pr(e, t, r) {
        return new fr.xy({
          owner: e.owner,
          repo: e.repo
        });
      }
      function Ar(e, t) {
        return {
          _privacyMode: t,
          scmTarget: e.scmTarget,
          result: Jr(e.result, t)
        };
      }
      function Jr(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: Mr(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: Or(e.value, t)
            };
          case "rejected":
            return {
              case: "rejected",
              value: Nr(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function Rr(e, t, r) {
        return new fr.TK({
          scmTarget: e.scmTarget,
          result: Br(e.result, t, r)
        });
      }
      function Br(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: qr(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: Dr(e.value, t, r)
            };
          case "rejected":
            return {
              case: "rejected",
              value: Ur(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function Mr(e, t) {
        return {
          _privacyMode: t
        };
      }
      function qr(e, t, r) {
        return new fr.Lz({});
      }
      function Or(e, t) {
        return {
          _privacyMode: t,
          error: (0, n.cZ)(e.error, n.po.CODE, "error", t)
        };
      }
      function Dr(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new fr.sr({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function Nr(e, t) {
        return {
          _privacyMode: t,
          reason: (0, n.cZ)(e.reason, n.po.CODE, "reason", t)
        };
      }
      function Ur(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new fr.Uf({
          reason: e.reason.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function Fr(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? gr(e.args, t) : void 0,
          result: void 0 !== e.result ? Ar(e.result, t) : void 0
        };
      }
      function $r(e, t, r) {
        return new fr.iO({
          args: void 0 !== e.args ? wr(e.args, t, r) : void 0,
          result: void 0 !== e.result ? Rr(e.result, t, r) : void 0
        });
      }
      function Lr(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? gr(e.args, t) : void 0
        };
      }
      function jr(e, t, r) {
        return new fr.$1({
          args: void 0 !== e.args ? wr(e.args, t, r) : void 0
        });
      }
      function Gr(e, t) {
        return {
          _privacyMode: t,
          result: zr(e.result, t)
        };
      }
      function zr(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "approved":
            return {
              case: "approved",
              value: Kr(e.value, t)
            };
          case "rejected":
            return {
              case: "rejected",
              value: Yr(e.value, t)
            };
          case "failed":
            return {
              case: "failed",
              value: Qr(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function Hr(e, t, r) {
        return new fr.qG({
          result: Wr(e.result, t, r)
        });
      }
      function Wr(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "approved":
            return {
              case: "approved",
              value: Vr(e.value, t, r)
            };
          case "rejected":
            return {
              case: "rejected",
              value: Zr(e.value, t, r)
            };
          case "failed":
            return {
              case: "failed",
              value: Xr(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function Kr(e, t) {
        return {
          _privacyMode: t,
          scmTarget: e.scmTarget
        };
      }
      function Vr(e, t, r) {
        return new fr.O9({
          scmTarget: e.scmTarget
        });
      }
      function Yr(e, t) {
        return {
          _privacyMode: t,
          reason: (0, n.cZ)(e.reason, n.po.CODE, "reason", t),
          recordedArgs: void 0 !== e.recordedArgs ? gr(e.recordedArgs, t) : void 0
        };
      }
      function Zr(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new fr.lB({
          reason: e.reason.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          recordedArgs: void 0 !== e.recordedArgs ? wr(e.recordedArgs, t, r) : void 0
        });
      }
      function Qr(e, t) {
        return {
          _privacyMode: t,
          error: (0, n.cZ)(e.error, n.po.CODE, "error", t)
        };
      }
      function Xr(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new fr.ik({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      var en = r(47385);
      function tn(e, t) {
        return {
          _privacyMode: t,
          toolCallId: e.toolCallId,
          agentIds: e.agentIds
        };
      }
      function rn(e, t, r) {
        return new en.D({
          toolCallId: e.toolCallId,
          agentIds: e.agentIds
        });
      }
      function nn(e, t) {
        return {
          _privacyMode: t,
          workers: e.workers.map(e => function (e, t) {
            return {
              _privacyMode: t,
              bcId: e.bcId,
              name: (0, n.cZ)(e.name, n.po.CODE, "name", t),
              lifecycle: e.lifecycle,
              turnInFlight: e.turnInFlight,
              lastTerminalTurnStatus: e.lastTerminalTurnStatus,
              prUrl: e.prUrl,
              lastActivityAtMs: e.lastActivityAtMs
            };
          }(e, t)),
          message: (0, n.cZ)(e.message, n.po.CODE, "message", t)
        };
      }
      function sn(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new en.lC({
          workers: e.workers.map(e => function (e, t, r) {
            const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
              s = r?.enforcing;
            return new en.K2({
              bcId: e.bcId,
              name: e.name.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              }),
              lifecycle: e.lifecycle,
              turnInFlight: e.turnInFlight,
              lastTerminalTurnStatus: e.lastTerminalTurnStatus,
              prUrl: e.prUrl,
              lastActivityAtMs: e.lastActivityAtMs
            });
          }(e, t, r)),
          message: e.message.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function on(e, t) {
        return {
          _privacyMode: t,
          error: (0, n.cZ)(e.error, n.po.CODE, "error", t)
        };
      }
      function an(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new en.Wy({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function cn(e, t) {
        return {
          _privacyMode: t,
          result: ln(e.result, t)
        };
      }
      function ln(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: nn(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: on(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function un(e, t, r) {
        return new en.xX({
          result: dn(e.result, t, r)
        });
      }
      function dn(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: sn(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: an(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function pn(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? tn(e.args, t) : void 0,
          result: void 0 !== e.result ? cn(e.result, t) : void 0
        };
      }
      function mn(e, t, r) {
        return new en.kX({
          args: void 0 !== e.args ? rn(e.args) : void 0,
          result: void 0 !== e.result ? un(e.result, t, r) : void 0
        });
      }
      function hn(e, t) {
        return {
          _privacyMode: t,
          toolCallId: e.toolCallId,
          agentId: e.agentId,
          message: (0, n.cZ)(e.message, n.po.CODE, "message", t),
          delivery: e.delivery,
          title: (0, n.cZ)(e.title, n.po.CODE, "title", t),
          model: e.model,
          trackedTaskKeys: e.trackedTaskKeys
        };
      }
      function fn(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new en.c6({
          toolCallId: e.toolCallId,
          agentId: e.agentId,
          message: e.message.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          delivery: e.delivery,
          title: e.title.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          model: e.model,
          trackedTaskKeys: e.trackedTaskKeys
        });
      }
      function gn(e, t) {
        return {
          _privacyMode: t,
          workerBcId: e.workerBcId,
          deliveredAs: e.deliveredAs,
          message: (0, n.cZ)(e.message, n.po.CODE, "message", t),
          recipient: void 0 !== e.recipient ? wn(e.recipient, t) : void 0
        };
      }
      function yn(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new en.sM({
          workerBcId: e.workerBcId,
          deliveredAs: e.deliveredAs,
          message: e.message.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          recipient: void 0 !== e.recipient ? vn(e.recipient, t, r) : void 0
        });
      }
      function wn(e, t) {
        return {
          _privacyMode: t,
          kind: e.kind,
          id: e.id,
          displayName: (0, n.cZ)(e.displayName, n.po.CODE, "display_name", t)
        };
      }
      function vn(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new en.eJ({
          kind: e.kind,
          id: e.id,
          displayName: e.displayName.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function _n(e, t) {
        return {
          _privacyMode: t,
          error: (0, n.cZ)(e.error, n.po.CODE, "error", t)
        };
      }
      function bn(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new en.Pw({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function Sn(e, t) {
        return {
          _privacyMode: t,
          result: kn(e.result, t)
        };
      }