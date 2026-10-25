function zv(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new ze.fW({
          toolCallId: e.toolCallId,
          reconnect: e.reconnect,
          repoUrl: e.repoUrl?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          instanceHost: e.instanceHost,
          target: Hv(e.target, t, r)
        });
      }
      function Hv(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "github":
            return {
              case: "github",
              value: Qv(e.value, t, r)
            };
          case "gitlab":
            return {
              case: "gitlab",
              value: Gv(e.value, t, r)
            };
          case "bitbucket":
            return {
              case: "bitbucket",
              value: Vv(e.value, t, r)
            };
          case "azureDevops":
            return {
              case: "azureDevops",
              value: Zv(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function Wv(e, t) {
        return {
          _privacyMode: t,
          instanceId: e.instanceId
        };
      }
      function Gv(e, t, r) {
        return new ze.tg({
          instanceId: e.instanceId
        });
      }
      function Yv(e, t) {
        return {
          _privacyMode: t,
          instanceId: e.instanceId
        };
      }
      function Vv(e, t, r) {
        return new ze.zO({
          instanceId: e.instanceId
        });
      }
      function Kv(e, t) {
        return {
          _privacyMode: t
        };
      }
      function Zv(e, t, r) {
        return new ze.yk({});
      }
      function Xv(e, t) {
        return {
          _privacyMode: t,
          repository: void 0 !== e.repository ? ew(e.repository, t) : void 0,
          gheApplication: e.gheApplication
        };
      }
      function Qv(e, t, r) {
        return new ze.D3({
          repository: void 0 !== e.repository ? tw(e.repository, t, r) : void 0,
          gheApplication: e.gheApplication
        });
      }
      function ew(e, t) {
        return {
          _privacyMode: t,
          owner: e.owner,
          repo: e.repo
        };
      }
      function tw(e, t, r) {
        return new ze.xy({
          owner: e.owner,
          repo: e.repo
        });
      }
      function rw(e, t) {
        return {
          _privacyMode: t,
          scmTarget: e.scmTarget,
          result: nw(e.result, t)
        };
      }
      function nw(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: iw(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: lw(e.value, t)
            };
          case "rejected":
            return {
              case: "rejected",
              value: uw(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function ow(e, t, r) {
        return new ze.TK({
          scmTarget: e.scmTarget,
          result: sw(e.result, t, r)
        });
      }
      function sw(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: aw(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: cw(e.value, t, r)
            };
          case "rejected":
            return {
              case: "rejected",
              value: dw(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function iw(e, t) {
        return {
          _privacyMode: t
        };
      }
      function aw(e, t, r) {
        return new ze.Lz({});
      }
      function lw(e, t) {
        return {
          _privacyMode: t,
          error: br(e.error, Vt.CODE, "error", t)
        };
      }
      function cw(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new ze.sr({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      function uw(e, t) {
        return {
          _privacyMode: t,
          reason: br(e.reason, Vt.CODE, "reason", t)
        };
      }
      function dw(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new ze.Uf({
          reason: e.reason.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      function pw(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? jv(e.args, t) : void 0,
          result: void 0 !== e.result ? rw(e.result, t) : void 0
        };
      }
      function hw(e, t, r) {
        return new ze.iO({
          args: void 0 !== e.args ? zv(e.args, t, r) : void 0,
          result: void 0 !== e.result ? ow(e.result, t, r) : void 0
        });
      }
      function mw(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? jv(e.args, t) : void 0
        };
      }
      function fw(e, t, r) {
        return new ze.$1({
          args: void 0 !== e.args ? zv(e.args, t, r) : void 0
        });
      }
      function gw(e, t) {
        return {
          _privacyMode: t,
          result: yw(e.result, t)
        };
      }
      function yw(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "approved":
            return {
              case: "approved",
              value: bw(e.value, t)
            };
          case "rejected":
            return {
              case: "rejected",
              value: Sw(e.value, t)
            };
          case "failed":
            return {
              case: "failed",
              value: kw(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function vw(e, t, r) {
        return new ze.qG({
          result: ww(e.result, t, r)
        });
      }
      function ww(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "approved":
            return {
              case: "approved",
              value: _w(e.value, t, r)
            };
          case "rejected":
            return {
              case: "rejected",
              value: xw(e.value, t, r)
            };
          case "failed":
            return {
              case: "failed",
              value: Tw(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function bw(e, t) {
        return {
          _privacyMode: t,
          scmTarget: e.scmTarget
        };
      }
      function _w(e, t, r) {
        return new ze.O9({
          scmTarget: e.scmTarget
        });
      }
      function Sw(e, t) {
        return {
          _privacyMode: t,
          reason: br(e.reason, Vt.CODE, "reason", t),
          recordedArgs: void 0 !== e.recordedArgs ? jv(e.recordedArgs, t) : void 0
        };
      }
      function xw(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new ze.lB({
          reason: e.reason.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          recordedArgs: void 0 !== e.recordedArgs ? zv(e.recordedArgs, t, r) : void 0
        });
      }
      function kw(e, t) {
        return {
          _privacyMode: t,
          error: br(e.error, Vt.CODE, "error", t)
        };
      }
      function Tw(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new ze.ik({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      var Ew = r(47385);
      function Cw(e, t) {
        return {
          _privacyMode: t,
          toolCallId: e.toolCallId,
          agentIds: e.agentIds
        };
      }
      function Iw(e, t, r) {
        return new Ew.D({
          toolCallId: e.toolCallId,
          agentIds: e.agentIds
        });
      }
      function Aw(e, t) {
        return {
          _privacyMode: t,
          workers: e.workers.map(e => function (e, t) {
            return {
              _privacyMode: t,
              bcId: e.bcId,
              name: br(e.name, Vt.CODE, "name", t),
              lifecycle: e.lifecycle,
              turnInFlight: e.turnInFlight,
              lastTerminalTurnStatus: e.lastTerminalTurnStatus,
              prUrl: e.prUrl,
              lastActivityAtMs: e.lastActivityAtMs
            };
          }(e, t)),
          message: br(e.message, Vt.CODE, "message", t)
        };
      }
      function Pw(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new Ew.lC({
          workers: e.workers.map(e => function (e, t, r) {
            const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
              o = r?.enforcing;
            return new Ew.K2({
              bcId: e.bcId,
              name: e.name.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: o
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
            enforcing: o
          })
        });
      }
      function Mw(e, t) {
        return {
          _privacyMode: t,
          error: br(e.error, Vt.CODE, "error", t)
        };
      }
      function Rw(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new Ew.Wy({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      function Ow(e, t) {
        return {
          _privacyMode: t,
          result: Dw(e.result, t)
        };
      }
      function Dw(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: Aw(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: Mw(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function Nw(e, t, r) {
        return new Ew.xX({
          result: Fw(e.result, t, r)
        });
      }
      function Fw(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: Pw(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: Rw(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function Lw(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? Cw(e.args, t) : void 0,
          result: void 0 !== e.result ? Ow(e.result, t) : void 0
        };
      }
      function Uw(e, t, r) {
        return new Ew.kX({
          args: void 0 !== e.args ? Iw(e.args) : void 0,
          result: void 0 !== e.result ? Nw(e.result, t, r) : void 0
        });
      }
      function Bw(e, t) {
        return {
          _privacyMode: t,
          toolCallId: e.toolCallId,
          agentId: e.agentId,
          message: br(e.message, Vt.CODE, "message", t),
          delivery: e.delivery,
          title: br(e.title, Vt.CODE, "title", t),
          model: e.model,
          trackedTaskKeys: e.trackedTaskKeys
        };
      }
      function $w(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new Ew.c6({
          toolCallId: e.toolCallId,
          agentId: e.agentId,
          message: e.message.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          delivery: e.delivery,
          title: e.title.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          model: e.model,
          trackedTaskKeys: e.trackedTaskKeys
        });
      }
      function qw(e, t) {
        return {
          _privacyMode: t,
          workerBcId: e.workerBcId,
          deliveredAs: e.deliveredAs,
          message: br(e.message, Vt.CODE, "message", t),
          recipient: void 0 !== e.recipient ? Jw(e.recipient, t) : void 0
        };
      }
      function jw(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new Ew.sM({
          workerBcId: e.workerBcId,
          deliveredAs: e.deliveredAs,
          message: e.message.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          recipient: void 0 !== e.recipient ? zw(e.recipient, t, r) : void 0
        });
      }
      function Jw(e, t) {
        return {
          _privacyMode: t,
          kind: e.kind,
          id: e.id,
          displayName: br(e.displayName, Vt.CODE, "display_name", t)
        };
      }
      function zw(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new Ew.eJ({
          kind: e.kind,
          id: e.id,
          displayName: e.displayName.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      function Hw(e, t) {
        return {
          _privacyMode: t,
          error: br(e.error, Vt.CODE, "error", t)
        };
      }
      function Ww(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new Ew.Pw({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      function Gw(e, t) {
        return {
          _privacyMode: t,
          result: Yw(e.result, t)
        };
      }
      function Yw(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: qw(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: Hw(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function Vw(e, t, r) {
        return new Ew.iN({
          result: Kw(e.result, t, r)
        });
      }
      function Kw(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: jw(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: Ww(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function Zw(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? Bw(e.args, t) : void 0,
          result: void 0 !== e.result ? Gw(e.result, t) : void 0
        };
      }
      function Xw(e, t, r) {
        return new Ew.PL({
          args: void 0 !== e.args ? $w(e.args, t, r) : void 0,
          result: void 0 !== e.result ? Vw(e.result, t, r) : void 0
        });
      }
      function Qw(e, t) {
        return {
          _privacyMode: t,
          toolCallId: e.toolCallId,
          agentId: e.agentId,
          mode: e.mode,
          maxTurns: e.maxTurns
        };
      }
      function eb(e, t, r) {
        return new Ew.hA({
          toolCallId: e.toolCallId,
          agentId: e.agentId,
          mode: e.mode,
          maxTurns: e.maxTurns
        });
      }
      function tb(e, t) {
        return {
          _privacyMode: t,
          transcript: br(e.transcript, Vt.CODE, "transcript", t),
          truncated: e.truncated
        };
      }
      function rb(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new Ew.Zd({
          transcript: e.transcript.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          truncated: e.truncated
        });
      }
      function nb(e, t) {
        return {
          _privacyMode: t,
          error: br(e.error, Vt.CODE, "error", t)
        };
      }
      function ob(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new Ew.Yc({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      function sb(e, t) {
        return {
          _privacyMode: t,
          result: ib(e.result, t)
        };
      }
      function ib(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: tb(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: nb(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function ab(e, t, r) {
        return new Ew.rL({
          result: lb(e.result, t, r)
        });
      }
      function lb(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: rb(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: ob(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function cb(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? Qw(e.args, t) : void 0,
          result: void 0 !== e.result ? sb(e.result, t) : void 0
        };
      }
      function ub(e, t, r) {
        return new Ew.wm({
          args: void 0 !== e.args ? eb(e.args) : void 0,
          result: void 0 !== e.result ? ab(e.result, t, r) : void 0
        });
      }
      function db(e, t) {
        return {
          _privacyMode: t,
          toolCallId: e.toolCallId,
          prompt: br(e.prompt, Vt.CODE, "prompt", t),
          name: void 0 !== e.name ? br(e.name, Vt.CODE, "name", t) : void 0,
          model: e.model,
          baseBranch: void 0 !== e.baseBranch ? br(e.baseBranch, Vt.CODE, "base_branch", t) : void 0,
          machineType: e.machineType,
          workerId: e.workerId,
          pool: void 0 !== e.pool ? br(e.pool, Vt.CODE, "pool", t) : void 0,
          labels: new Map(Object.entries(e.labels).map(([e, r]) => [br(e, Vt.CODE, "labels", t), br(r, Vt.CODE, "labels", t)])),
          environmentBuildId: e.environmentBuildId,
          environmentId: e.environmentId,
          repoUrl: void 0 !== e.repoUrl ? br(e.repoUrl, Vt.CODE, "repo_url", t) : void 0,
          trackedTaskKeys: e.trackedTaskKeys
        };
      }
      function pb(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new Ew.NT({
          toolCallId: e.toolCallId,
          prompt: e.prompt.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          name: e.name?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          model: e.model,
          baseBranch: e.baseBranch?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          machineType: e.machineType,
          workerId: e.workerId,
          pool: e.pool?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          labels: Object.fromEntries(Array.from(e.labels.entries()).map(([e, r]) => [e.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }), r.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })])),
          environmentBuildId: e.environmentBuildId,
          environmentId: e.environmentId,
          repoUrl: e.repoUrl?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          trackedTaskKeys: e.trackedTaskKeys
        });
      }
      function hb(e, t) {
        return {
          _privacyMode: t,
          agentId: e.agentId,
          message: br(e.message, Vt.CODE, "message", t)
        };
      }
      function mb(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new Ew.h2({
          agentId: e.agentId,
          message: e.message.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      function fb(e, t) {
        return {
          _privacyMode: t,
          error: br(e.error, Vt.CODE, "error", t),
          placementApprovalState: e.placementApprovalState
        };
      }
      function gb(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new Ew.o3({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          placementApprovalState: e.placementApprovalState
        });
      }
      function yb(e, t) {
        return {
          _privacyMode: t,
          result: vb(e.result, t)
        };
      }
      function vb(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: hb(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: fb(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function wb(e, t, r) {
        return new Ew.$y({
          result: bb(e.result, t, r)
        });
      }
      function bb(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: mb(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: gb(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function _b(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? db(e.args, t) : void 0,
          result: void 0 !== e.result ? yb(e.result, t) : void 0
        };
      }
      function Sb(e, t, r) {
        return new Ew.oV({
          args: void 0 !== e.args ? pb(e.args, t, r) : void 0,
          result: void 0 !== e.result ? wb(e.result, t, r) : void 0
        });
      }
      function xb(e, t) {
        return {
          _privacyMode: t,
          toolCallId: e.toolCallId,
          agentId: e.agentId
        };
      }
      function kb(e, t, r) {
        return new Ew.b6({
          toolCallId: e.toolCallId,
          agentId: e.agentId
        });
      }
      function Tb(e, t) {
        return {
          _privacyMode: t,
          workerBcId: e.workerBcId,
          message: br(e.message, Vt.CODE, "message", t)
        };
      }
      function Eb(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new Ew.lm({
          workerBcId: e.workerBcId,
          message: e.message.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      function Cb(e, t) {
        return {
          _privacyMode: t,
          error: br(e.error, Vt.CODE, "error", t)
        };
      }
      function Ib(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new Ew.mE({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      function Ab(e, t) {
        return {
          _privacyMode: t,
          result: Pb(e.result, t)
        };
      }
      function Pb(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: Tb(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: Cb(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function Mb(e, t, r) {
        return new Ew.bY({
          result: Rb(e.result, t, r)
        });
      }
      function Rb(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: Eb(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: Ib(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function Ob(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? xb(e.args, t) : void 0,
          result: void 0 !== e.result ? Ab(e.result, t) : void 0
        };
      }
      function Db(e, t, r) {
        return new Ew.UR({
          args: void 0 !== e.args ? kb(e.args) : void 0,
          result: void 0 !== e.result ? Mb(e.result, t, r) : void 0
        });
      }
      function Nb(e, t) {
        return {
          _privacyMode: t,
          path: br(e.path, Vt.PATH, "path", t),
          label: void 0 !== e.label ? br(e.label, Vt.CODE, "label", t) : void 0
        };
      }
      function Fb(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new Ew.Tw({
          path: e.path.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          label: e.label?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      function Lb(e, t) {
        return {
          _privacyMode: t,
          url: br(e.url, Vt.CODE, "url", t),
          label: void 0 !== e.label ? br(e.label, Vt.CODE, "label", t) : void 0
        };
      }
      function Ub(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new Ew.vo({
          url: e.url.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          label: e.label?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      function Bb(e, t) {
        return {
          _privacyMode: t,
          target: $b(e.target, t)
        };
      }
      function $b(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "agentId":
            return {
              case: "agentId",
              value: e.value
            };
          case "prUrl":
            return {
              case: "prUrl",
              value: br(e.value, Vt.CODE, "pr_url", t)
            };
          case "document":
            return {
              case: "document",
              value: Nb(e.value, t)
            };
          case "url":
            return {
              case: "url",
              value: Lb(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function qb(e, t, r) {
        return new Ew.Q1({
          target: jb(e.target, t, r)
        });
      }
      function jb(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "agentId":
            return {
              case: "agentId",
              value: e.value
            };
          case "prUrl":
            return {
              case: "prUrl",
              value: e.value.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: o
              })
            };
          case "document":
            return {
              case: "document",
              value: Fb(e.value, t, r)
            };
          case "url":
            return {
              case: "url",
              value: Ub(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function Jb(e, t) {
        return {
          _privacyMode: t,
          url: br(e.url, Vt.CODE, "url", t),
          openedByAgentId: e.openedByAgentId,
          countsForCompletion: e.countsForCompletion
        };
      }
      function zb(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new Ew.LQ({
          url: e.url.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          openedByAgentId: e.openedByAgentId,
          countsForCompletion: e.countsForCompletion
        });
      }
      function Hb(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "agentId":
            return {
              case: "agentId",
              value: e.value
            };
          case "pr":
            return {
              case: "pr",
              value: Jb(e.value, t)
            };
          case "document":
            return {
              case: "document",
              value: Nb(e.value, t)
            };
          case "url":
            return {
              case: "url",
              value: Lb(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function Wb(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "agentId":
            return {
              case: "agentId",
              value: e.value
            };
          case "pr":
            return {
              case: "pr",
              value: zb(e.value, t, r)
            };
          case "document":
            return {
              case: "document",
              value: Fb(e.value, t, r)
            };
          case "url":
            return {
              case: "url",
              value: Ub(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function Gb(e, t) {
        return {
          _privacyMode: t,
          key: e.key,
          title: br(e.title, Vt.CODE, "title", t),
          statusId: br(e.statusId, Vt.CODE, "status_id", t),
          statusLabel: br(e.statusLabel, Vt.CODE, "status_label", t),
          owner: br(e.owner, Vt.CODE, "owner", t),
          parentKey: e.parentKey,
          links: e.links.map(e => function (e, t) {
            return {
              _privacyMode: t,
              target: Hb(e.target, t)
            };
          }(e, t)),
          updatedAtMs: e.updatedAtMs,
          ownerSessionId: e.ownerSessionId,
          version: e.version
        };
      }
      function Yb(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new Ew.RY({
          key: e.key,
          title: e.title.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          statusId: e.statusId.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          statusLabel: e.statusLabel.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          owner: e.owner.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          parentKey: e.parentKey,
          links: e.links.map(e => function (e, t, r) {
            return new Ew.Dp({
              target: Wb(e.target, t, r)
            });
          }(e, t, r)),
          updatedAtMs: e.updatedAtMs,
          ownerSessionId: e.ownerSessionId,
          version: e.version
        });
      }
      function Vb(e, t) {
        return {
          _privacyMode: t,
          id: br(e.id, Vt.CODE, "id", t),
          label: br(e.label, Vt.CODE, "label", t),
          category: e.category,
          taskCount: e.taskCount
        };
      }
      function Kb(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new Ew.r6({
          id: e.id.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          label: e.label.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          category: e.category,
          taskCount: e.taskCount
        });
      }
      function Zb(e, t) {
        return {
          _privacyMode: t,
          toolCallId: e.toolCallId,
          keys: e.keys,
          statusCategories: e.statusCategories,
          owner: e.owner,
          linkedAgentId: e.linkedAgentId
        };
      }