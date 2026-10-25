function dg(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new G.fW({
          toolCallId: e.toolCallId,
          reconnect: e.reconnect,
          repoUrl: e.repoUrl?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          instanceHost: e.instanceHost,
          target: pg(e.target, t, r)
        });
      }
      function pg(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "github":
            return {
              case: "github",
              value: _g(e.value, t, r)
            };
          case "gitlab":
            return {
              case: "gitlab",
              value: hg(e.value, t, r)
            };
          case "bitbucket":
            return {
              case: "bitbucket",
              value: gg(e.value, t, r)
            };
          case "azureDevops":
            return {
              case: "azureDevops",
              value: wg(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function mg(e, t) {
        return {
          _privacyMode: t,
          instanceId: e.instanceId
        };
      }
      function hg(e, t, r) {
        return new G.tg({
          instanceId: e.instanceId
        });
      }
      function fg(e, t) {
        return {
          _privacyMode: t,
          instanceId: e.instanceId
        };
      }
      function gg(e, t, r) {
        return new G.zO({
          instanceId: e.instanceId
        });
      }
      function yg(e, t) {
        return {
          _privacyMode: t
        };
      }
      function wg(e, t, r) {
        return new G.yk({});
      }
      function vg(e, t) {
        return {
          _privacyMode: t,
          repository: void 0 !== e.repository ? bg(e.repository, t) : void 0,
          gheApplication: e.gheApplication
        };
      }
      function _g(e, t, r) {
        return new G.D3({
          repository: void 0 !== e.repository ? Sg(e.repository, t, r) : void 0,
          gheApplication: e.gheApplication
        });
      }
      function bg(e, t) {
        return {
          _privacyMode: t,
          owner: e.owner,
          repo: e.repo
        };
      }
      function Sg(e, t, r) {
        return new G.xy({
          owner: e.owner,
          repo: e.repo
        });
      }
      function kg(e, t) {
        return {
          _privacyMode: t,
          scmTarget: e.scmTarget,
          result: xg(e.result, t)
        };
      }
      function xg(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: Tg(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: Pg(e.value, t)
            };
          case "rejected":
            return {
              case: "rejected",
              value: Rg(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function Eg(e, t, r) {
        return new G.TK({
          scmTarget: e.scmTarget,
          result: Ig(e.result, t, r)
        });
      }
      function Ig(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: Cg(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: Ag(e.value, t, r)
            };
          case "rejected":
            return {
              case: "rejected",
              value: Mg(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function Tg(e, t) {
        return {
          _privacyMode: t
        };
      }
      function Cg(e, t, r) {
        return new G.Lz({});
      }
      function Pg(e, t) {
        return {
          _privacyMode: t,
          error: bt(e.error, Ye.CODE, "error", t)
        };
      }
      function Ag(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new G.sr({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function Rg(e, t) {
        return {
          _privacyMode: t,
          reason: bt(e.reason, Ye.CODE, "reason", t)
        };
      }
      function Mg(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new G.Uf({
          reason: e.reason.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function Jg(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? lg(e.args, t) : void 0,
          result: void 0 !== e.result ? kg(e.result, t) : void 0
        };
      }
      function Og(e, t, r) {
        return new G.iO({
          args: void 0 !== e.args ? dg(e.args, t, r) : void 0,
          result: void 0 !== e.result ? Eg(e.result, t, r) : void 0
        });
      }
      function Bg(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? lg(e.args, t) : void 0
        };
      }
      function Dg(e, t, r) {
        return new G.$1({
          args: void 0 !== e.args ? dg(e.args, t, r) : void 0
        });
      }
      function qg(e, t) {
        return {
          _privacyMode: t,
          result: Ng(e.result, t)
        };
      }
      function Ng(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "approved":
            return {
              case: "approved",
              value: Lg(e.value, t)
            };
          case "rejected":
            return {
              case: "rejected",
              value: jg(e.value, t)
            };
          case "failed":
            return {
              case: "failed",
              value: zg(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function Fg(e, t, r) {
        return new G.qG({
          result: Ug(e.result, t, r)
        });
      }
      function Ug(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "approved":
            return {
              case: "approved",
              value: $g(e.value, t, r)
            };
          case "rejected":
            return {
              case: "rejected",
              value: Gg(e.value, t, r)
            };
          case "failed":
            return {
              case: "failed",
              value: Wg(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function Lg(e, t) {
        return {
          _privacyMode: t,
          scmTarget: e.scmTarget
        };
      }
      function $g(e, t, r) {
        return new G.O9({
          scmTarget: e.scmTarget
        });
      }
      function jg(e, t) {
        return {
          _privacyMode: t,
          reason: bt(e.reason, Ye.CODE, "reason", t),
          recordedArgs: void 0 !== e.recordedArgs ? lg(e.recordedArgs, t) : void 0
        };
      }
      function Gg(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new G.lB({
          reason: e.reason.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          recordedArgs: void 0 !== e.recordedArgs ? dg(e.recordedArgs, t, r) : void 0
        });
      }
      function zg(e, t) {
        return {
          _privacyMode: t,
          error: bt(e.error, Ye.CODE, "error", t)
        };
      }
      function Wg(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new G.ik({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      var Hg = r(47385);
      function Kg(e, t) {
        return {
          _privacyMode: t,
          toolCallId: e.toolCallId,
          agentIds: e.agentIds
        };
      }
      function Vg(e, t, r) {
        return new Hg.D({
          toolCallId: e.toolCallId,
          agentIds: e.agentIds
        });
      }
      function Yg(e, t) {
        return {
          _privacyMode: t,
          workers: e.workers.map(e => function (e, t) {
            return {
              _privacyMode: t,
              bcId: e.bcId,
              name: bt(e.name, Ye.CODE, "name", t),
              lifecycle: e.lifecycle,
              turnInFlight: e.turnInFlight,
              lastTerminalTurnStatus: e.lastTerminalTurnStatus,
              prUrl: e.prUrl,
              lastActivityAtMs: e.lastActivityAtMs
            };
          }(e, t)),
          message: bt(e.message, Ye.CODE, "message", t)
        };
      }
      function Qg(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Hg.lC({
          workers: e.workers.map(e => function (e, t, r) {
            const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
              s = r?.enforcing;
            return new Hg.K2({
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
      function Xg(e, t) {
        return {
          _privacyMode: t,
          error: bt(e.error, Ye.CODE, "error", t)
        };
      }
      function Zg(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Hg.Wy({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function ey(e, t) {
        return {
          _privacyMode: t,
          result: ty(e.result, t)
        };
      }
      function ty(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: Yg(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: Xg(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function ry(e, t, r) {
        return new Hg.xX({
          result: ny(e.result, t, r)
        });
      }
      function ny(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: Qg(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: Zg(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function sy(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? Kg(e.args, t) : void 0,
          result: void 0 !== e.result ? ey(e.result, t) : void 0
        };
      }
      function oy(e, t, r) {
        return new Hg.kX({
          args: void 0 !== e.args ? Vg(e.args) : void 0,
          result: void 0 !== e.result ? ry(e.result, t, r) : void 0
        });
      }
      function iy(e, t) {
        return {
          _privacyMode: t,
          toolCallId: e.toolCallId,
          agentId: e.agentId,
          message: bt(e.message, Ye.CODE, "message", t),
          delivery: e.delivery,
          title: bt(e.title, Ye.CODE, "title", t),
          model: e.model,
          trackedTaskKeys: e.trackedTaskKeys
        };
      }
      function ay(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Hg.c6({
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
      function cy(e, t) {
        return {
          _privacyMode: t,
          workerBcId: e.workerBcId,
          deliveredAs: e.deliveredAs,
          message: bt(e.message, Ye.CODE, "message", t),
          recipient: void 0 !== e.recipient ? uy(e.recipient, t) : void 0
        };
      }
      function ly(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Hg.sM({
          workerBcId: e.workerBcId,
          deliveredAs: e.deliveredAs,
          message: e.message.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          recipient: void 0 !== e.recipient ? dy(e.recipient, t, r) : void 0
        });
      }
      function uy(e, t) {
        return {
          _privacyMode: t,
          kind: e.kind,
          id: e.id,
          displayName: bt(e.displayName, Ye.CODE, "display_name", t)
        };
      }
      function dy(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Hg.eJ({
          kind: e.kind,
          id: e.id,
          displayName: e.displayName.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function py(e, t) {
        return {
          _privacyMode: t,
          error: bt(e.error, Ye.CODE, "error", t)
        };
      }
      function my(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Hg.Pw({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function hy(e, t) {
        return {
          _privacyMode: t,
          result: fy(e.result, t)
        };
      }
      function fy(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: cy(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: py(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function gy(e, t, r) {
        return new Hg.iN({
          result: yy(e.result, t, r)
        });
      }
      function yy(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: ly(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: my(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function wy(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? iy(e.args, t) : void 0,
          result: void 0 !== e.result ? hy(e.result, t) : void 0
        };
      }
      function vy(e, t, r) {
        return new Hg.PL({
          args: void 0 !== e.args ? ay(e.args, t, r) : void 0,
          result: void 0 !== e.result ? gy(e.result, t, r) : void 0
        });
      }
      function _y(e, t) {
        return {
          _privacyMode: t,
          toolCallId: e.toolCallId,
          agentId: e.agentId,
          mode: e.mode,
          maxTurns: e.maxTurns
        };
      }
      function by(e, t, r) {
        return new Hg.hA({
          toolCallId: e.toolCallId,
          agentId: e.agentId,
          mode: e.mode,
          maxTurns: e.maxTurns
        });
      }
      function Sy(e, t) {
        return {
          _privacyMode: t,
          transcript: bt(e.transcript, Ye.CODE, "transcript", t),
          truncated: e.truncated
        };
      }
      function ky(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Hg.Zd({
          transcript: e.transcript.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          truncated: e.truncated
        });
      }
      function xy(e, t) {
        return {
          _privacyMode: t,
          error: bt(e.error, Ye.CODE, "error", t)
        };
      }
      function Ey(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Hg.Yc({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function Iy(e, t) {
        return {
          _privacyMode: t,
          result: Ty(e.result, t)
        };
      }
      function Ty(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: Sy(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: xy(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function Cy(e, t, r) {
        return new Hg.rL({
          result: Py(e.result, t, r)
        });
      }
      function Py(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: ky(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: Ey(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function Ay(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? _y(e.args, t) : void 0,
          result: void 0 !== e.result ? Iy(e.result, t) : void 0
        };
      }
      function Ry(e, t, r) {
        return new Hg.wm({
          args: void 0 !== e.args ? by(e.args) : void 0,
          result: void 0 !== e.result ? Cy(e.result, t, r) : void 0
        });
      }
      function My(e, t) {
        return {
          _privacyMode: t,
          toolCallId: e.toolCallId,
          prompt: bt(e.prompt, Ye.CODE, "prompt", t),
          name: void 0 !== e.name ? bt(e.name, Ye.CODE, "name", t) : void 0,
          model: e.model,
          baseBranch: void 0 !== e.baseBranch ? bt(e.baseBranch, Ye.CODE, "base_branch", t) : void 0,
          machineType: e.machineType,
          workerId: e.workerId,
          pool: void 0 !== e.pool ? bt(e.pool, Ye.CODE, "pool", t) : void 0,
          labels: new Map(Object.entries(e.labels).map(([e, r]) => [bt(e, Ye.CODE, "labels", t), bt(r, Ye.CODE, "labels", t)])),
          environmentBuildId: e.environmentBuildId,
          environmentId: e.environmentId,
          repoUrl: void 0 !== e.repoUrl ? bt(e.repoUrl, Ye.CODE, "repo_url", t) : void 0,
          trackedTaskKeys: e.trackedTaskKeys
        };
      }
      function Jy(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Hg.NT({
          toolCallId: e.toolCallId,
          prompt: e.prompt.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          name: e.name?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          model: e.model,
          baseBranch: e.baseBranch?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          machineType: e.machineType,
          workerId: e.workerId,
          pool: e.pool?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          labels: Object.fromEntries(Array.from(e.labels.entries()).map(([e, r]) => [e.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }), r.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })])),
          environmentBuildId: e.environmentBuildId,
          environmentId: e.environmentId,
          repoUrl: e.repoUrl?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          trackedTaskKeys: e.trackedTaskKeys
        });
      }
      function Oy(e, t) {
        return {
          _privacyMode: t,
          agentId: e.agentId,
          message: bt(e.message, Ye.CODE, "message", t)
        };
      }
      function By(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Hg.h2({
          agentId: e.agentId,
          message: e.message.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function Dy(e, t) {
        return {
          _privacyMode: t,
          error: bt(e.error, Ye.CODE, "error", t),
          placementApprovalState: e.placementApprovalState
        };
      }
      function qy(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Hg.o3({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          placementApprovalState: e.placementApprovalState
        });
      }
      function Ny(e, t) {
        return {
          _privacyMode: t,
          result: Fy(e.result, t)
        };
      }
      function Fy(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: Oy(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: Dy(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function Uy(e, t, r) {
        return new Hg.$y({
          result: Ly(e.result, t, r)
        });
      }
      function Ly(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: By(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: qy(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function $y(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? My(e.args, t) : void 0,
          result: void 0 !== e.result ? Ny(e.result, t) : void 0
        };
      }
      function jy(e, t, r) {
        return new Hg.oV({
          args: void 0 !== e.args ? Jy(e.args, t, r) : void 0,
          result: void 0 !== e.result ? Uy(e.result, t, r) : void 0
        });
      }
      function Gy(e, t) {
        return {
          _privacyMode: t,
          toolCallId: e.toolCallId,
          agentId: e.agentId
        };
      }
      function zy(e, t, r) {
        return new Hg.b6({
          toolCallId: e.toolCallId,
          agentId: e.agentId
        });
      }
      function Wy(e, t) {
        return {
          _privacyMode: t,
          workerBcId: e.workerBcId,
          message: bt(e.message, Ye.CODE, "message", t)
        };
      }
      function Hy(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Hg.lm({
          workerBcId: e.workerBcId,
          message: e.message.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function Ky(e, t) {
        return {
          _privacyMode: t,
          error: bt(e.error, Ye.CODE, "error", t)
        };
      }
      function Vy(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Hg.mE({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function Yy(e, t) {
        return {
          _privacyMode: t,
          result: Qy(e.result, t)
        };
      }
      function Qy(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: Wy(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: Ky(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function Xy(e, t, r) {
        return new Hg.bY({
          result: Zy(e.result, t, r)
        });
      }
      function Zy(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: Hy(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: Vy(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function ew(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? Gy(e.args, t) : void 0,
          result: void 0 !== e.result ? Yy(e.result, t) : void 0
        };
      }
      function tw(e, t, r) {
        return new Hg.UR({
          args: void 0 !== e.args ? zy(e.args) : void 0,
          result: void 0 !== e.result ? Xy(e.result, t, r) : void 0
        });
      }
      function rw(e, t) {
        return {
          _privacyMode: t,
          path: bt(e.path, Ye.PATH, "path", t),
          label: void 0 !== e.label ? bt(e.label, Ye.CODE, "label", t) : void 0
        };
      }
      function nw(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Hg.Tw({
          path: e.path.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          label: e.label?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function sw(e, t) {
        return {
          _privacyMode: t,
          url: bt(e.url, Ye.CODE, "url", t),
          label: void 0 !== e.label ? bt(e.label, Ye.CODE, "label", t) : void 0
        };
      }
      function ow(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Hg.vo({
          url: e.url.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          label: e.label?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function iw(e, t) {
        return {
          _privacyMode: t,
          target: aw(e.target, t)
        };
      }
      function aw(e, t) {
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
              value: bt(e.value, Ye.CODE, "pr_url", t)
            };
          case "document":
            return {
              case: "document",
              value: rw(e.value, t)
            };
          case "url":
            return {
              case: "url",
              value: sw(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function cw(e, t, r) {
        return new Hg.Q1({
          target: lw(e.target, t, r)
        });
      }
      function lw(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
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
                enforcing: s
              })
            };
          case "document":
            return {
              case: "document",
              value: nw(e.value, t, r)
            };
          case "url":
            return {
              case: "url",
              value: ow(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function uw(e, t) {
        return {
          _privacyMode: t,
          url: bt(e.url, Ye.CODE, "url", t),
          openedByAgentId: e.openedByAgentId,
          countsForCompletion: e.countsForCompletion
        };
      }
      function dw(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Hg.LQ({
          url: e.url.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          openedByAgentId: e.openedByAgentId,
          countsForCompletion: e.countsForCompletion
        });
      }
      function pw(e, t) {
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
              value: uw(e.value, t)
            };
          case "document":
            return {
              case: "document",
              value: rw(e.value, t)
            };
          case "url":
            return {
              case: "url",
              value: sw(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function mw(e, t, r) {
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
              value: dw(e.value, t, r)
            };
          case "document":
            return {
              case: "document",
              value: nw(e.value, t, r)
            };
          case "url":
            return {
              case: "url",
              value: ow(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function hw(e, t) {
        return {
          _privacyMode: t,
          key: e.key,
          title: bt(e.title, Ye.CODE, "title", t),
          statusId: bt(e.statusId, Ye.CODE, "status_id", t),
          statusLabel: bt(e.statusLabel, Ye.CODE, "status_label", t),
          owner: bt(e.owner, Ye.CODE, "owner", t),
          parentKey: e.parentKey,
          links: e.links.map(e => function (e, t) {
            return {
              _privacyMode: t,
              target: pw(e.target, t)
            };
          }(e, t)),
          updatedAtMs: e.updatedAtMs,
          ownerSessionId: e.ownerSessionId,
          version: e.version
        };
      }
      function fw(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Hg.RY({
          key: e.key,
          title: e.title.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          statusId: e.statusId.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          statusLabel: e.statusLabel.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          owner: e.owner.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          parentKey: e.parentKey,
          links: e.links.map(e => function (e, t, r) {
            return new Hg.Dp({
              target: mw(e.target, t, r)
            });
          }(e, t, r)),
          updatedAtMs: e.updatedAtMs,
          ownerSessionId: e.ownerSessionId,
          version: e.version
        });
      }
      function gw(e, t) {
        return {
          _privacyMode: t,
          id: bt(e.id, Ye.CODE, "id", t),
          label: bt(e.label, Ye.CODE, "label", t),
          category: e.category,
          taskCount: e.taskCount
        };
      }
      function yw(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Hg.r6({
          id: e.id.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          label: e.label.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          category: e.category,
          taskCount: e.taskCount
        });
      }
      function ww(e, t) {
        return {
          _privacyMode: t,
          toolCallId: e.toolCallId,
          keys: e.keys,
          statusCategories: e.statusCategories,
          owner: e.owner,
          linkedAgentId: e.linkedAgentId
        };
      }