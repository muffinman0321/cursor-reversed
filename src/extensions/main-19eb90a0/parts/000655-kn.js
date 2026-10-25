function kn(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: gn(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: _n(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function In(e, t, r) {
        return new en.iN({
          result: xn(e.result, t, r)
        });
      }
      function xn(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: yn(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: bn(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function En(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? hn(e.args, t) : void 0,
          result: void 0 !== e.result ? Sn(e.result, t) : void 0
        };
      }
      function Cn(e, t, r) {
        return new en.PL({
          args: void 0 !== e.args ? fn(e.args, t, r) : void 0,
          result: void 0 !== e.result ? In(e.result, t, r) : void 0
        });
      }
      function Tn(e, t) {
        return {
          _privacyMode: t,
          toolCallId: e.toolCallId,
          agentId: e.agentId,
          mode: e.mode,
          maxTurns: e.maxTurns
        };
      }
      function Pn(e, t, r) {
        return new en.hA({
          toolCallId: e.toolCallId,
          agentId: e.agentId,
          mode: e.mode,
          maxTurns: e.maxTurns
        });
      }
      function An(e, t) {
        return {
          _privacyMode: t,
          transcript: (0, n.cZ)(e.transcript, n.po.CODE, "transcript", t),
          truncated: e.truncated
        };
      }
      function Jn(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new en.Zd({
          transcript: e.transcript.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          truncated: e.truncated
        });
      }
      function Rn(e, t) {
        return {
          _privacyMode: t,
          error: (0, n.cZ)(e.error, n.po.CODE, "error", t)
        };
      }
      function Bn(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new en.Yc({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function Mn(e, t) {
        return {
          _privacyMode: t,
          result: qn(e.result, t)
        };
      }
      function qn(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: An(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: Rn(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function On(e, t, r) {
        return new en.rL({
          result: Dn(e.result, t, r)
        });
      }
      function Dn(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: Jn(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: Bn(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function Nn(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? Tn(e.args, t) : void 0,
          result: void 0 !== e.result ? Mn(e.result, t) : void 0
        };
      }
      function Un(e, t, r) {
        return new en.wm({
          args: void 0 !== e.args ? Pn(e.args) : void 0,
          result: void 0 !== e.result ? On(e.result, t, r) : void 0
        });
      }
      function Fn(e, t) {
        return {
          _privacyMode: t,
          toolCallId: e.toolCallId,
          prompt: (0, n.cZ)(e.prompt, n.po.CODE, "prompt", t),
          name: void 0 !== e.name ? (0, n.cZ)(e.name, n.po.CODE, "name", t) : void 0,
          model: e.model,
          baseBranch: void 0 !== e.baseBranch ? (0, n.cZ)(e.baseBranch, n.po.CODE, "base_branch", t) : void 0,
          machineType: e.machineType,
          workerId: e.workerId,
          pool: void 0 !== e.pool ? (0, n.cZ)(e.pool, n.po.CODE, "pool", t) : void 0,
          labels: new Map(Object.entries(e.labels).map(([e, r]) => [(0, n.cZ)(e, n.po.CODE, "labels", t), (0, n.cZ)(r, n.po.CODE, "labels", t)])),
          environmentBuildId: e.environmentBuildId,
          environmentId: e.environmentId,
          repoUrl: void 0 !== e.repoUrl ? (0, n.cZ)(e.repoUrl, n.po.CODE, "repo_url", t) : void 0,
          trackedTaskKeys: e.trackedTaskKeys
        };
      }
      function $n(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new en.NT({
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
      function Ln(e, t) {
        return {
          _privacyMode: t,
          agentId: e.agentId,
          message: (0, n.cZ)(e.message, n.po.CODE, "message", t)
        };
      }
      function jn(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new en.h2({
          agentId: e.agentId,
          message: e.message.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function Gn(e, t) {
        return {
          _privacyMode: t,
          error: (0, n.cZ)(e.error, n.po.CODE, "error", t),
          placementApprovalState: e.placementApprovalState
        };
      }
      function zn(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new en.o3({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          placementApprovalState: e.placementApprovalState
        });
      }
      function Hn(e, t) {
        return {
          _privacyMode: t,
          result: Wn(e.result, t)
        };
      }
      function Wn(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: Ln(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: Gn(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function Kn(e, t, r) {
        return new en.$y({
          result: Vn(e.result, t, r)
        });
      }
      function Vn(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: jn(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: zn(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function Yn(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? Fn(e.args, t) : void 0,
          result: void 0 !== e.result ? Hn(e.result, t) : void 0
        };
      }
      function Zn(e, t, r) {
        return new en.oV({
          args: void 0 !== e.args ? $n(e.args, t, r) : void 0,
          result: void 0 !== e.result ? Kn(e.result, t, r) : void 0
        });
      }
      function Qn(e, t) {
        return {
          _privacyMode: t,
          toolCallId: e.toolCallId,
          agentId: e.agentId
        };
      }
      function Xn(e, t, r) {
        return new en.b6({
          toolCallId: e.toolCallId,
          agentId: e.agentId
        });
      }
      function es(e, t) {
        return {
          _privacyMode: t,
          workerBcId: e.workerBcId,
          message: (0, n.cZ)(e.message, n.po.CODE, "message", t)
        };
      }
      function ts(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new en.lm({
          workerBcId: e.workerBcId,
          message: e.message.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function rs(e, t) {
        return {
          _privacyMode: t,
          error: (0, n.cZ)(e.error, n.po.CODE, "error", t)
        };
      }
      function ns(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new en.mE({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function ss(e, t) {
        return {
          _privacyMode: t,
          result: os(e.result, t)
        };
      }
      function os(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: es(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: rs(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function is(e, t, r) {
        return new en.bY({
          result: as(e.result, t, r)
        });
      }
      function as(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: ts(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: ns(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function cs(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? Qn(e.args, t) : void 0,
          result: void 0 !== e.result ? ss(e.result, t) : void 0
        };
      }
      function ls(e, t, r) {
        return new en.UR({
          args: void 0 !== e.args ? Xn(e.args) : void 0,
          result: void 0 !== e.result ? is(e.result, t, r) : void 0
        });
      }
      function us(e, t) {
        return {
          _privacyMode: t,
          path: (0, n.cZ)(e.path, n.po.PATH, "path", t),
          label: void 0 !== e.label ? (0, n.cZ)(e.label, n.po.CODE, "label", t) : void 0
        };
      }
      function ds(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new en.Tw({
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
      function ps(e, t) {
        return {
          _privacyMode: t,
          url: (0, n.cZ)(e.url, n.po.CODE, "url", t),
          label: void 0 !== e.label ? (0, n.cZ)(e.label, n.po.CODE, "label", t) : void 0
        };
      }
      function ms(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new en.vo({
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
      function hs(e, t) {
        return {
          _privacyMode: t,
          target: fs(e.target, t)
        };
      }
      function fs(e, t) {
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
              value: (0, n.cZ)(e.value, n.po.CODE, "pr_url", t)
            };
          case "document":
            return {
              case: "document",
              value: us(e.value, t)
            };
          case "url":
            return {
              case: "url",
              value: ps(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function gs(e, t, r) {
        return new en.Q1({
          target: ys(e.target, t, r)
        });
      }
      function ys(e, t, r) {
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
              value: ds(e.value, t, r)
            };
          case "url":
            return {
              case: "url",
              value: ms(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function ws(e, t) {
        return {
          _privacyMode: t,
          url: (0, n.cZ)(e.url, n.po.CODE, "url", t),
          openedByAgentId: e.openedByAgentId,
          countsForCompletion: e.countsForCompletion
        };
      }
      function vs(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new en.LQ({
          url: e.url.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          openedByAgentId: e.openedByAgentId,
          countsForCompletion: e.countsForCompletion
        });
      }
      function _s(e, t) {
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
              value: ws(e.value, t)
            };
          case "document":
            return {
              case: "document",
              value: us(e.value, t)
            };
          case "url":
            return {
              case: "url",
              value: ps(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function bs(e, t, r) {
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
              value: vs(e.value, t, r)
            };
          case "document":
            return {
              case: "document",
              value: ds(e.value, t, r)
            };
          case "url":
            return {
              case: "url",
              value: ms(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function Ss(e, t) {
        return {
          _privacyMode: t,
          key: e.key,
          title: (0, n.cZ)(e.title, n.po.CODE, "title", t),
          statusId: (0, n.cZ)(e.statusId, n.po.CODE, "status_id", t),
          statusLabel: (0, n.cZ)(e.statusLabel, n.po.CODE, "status_label", t),
          owner: (0, n.cZ)(e.owner, n.po.CODE, "owner", t),
          parentKey: e.parentKey,
          links: e.links.map(e => function (e, t) {
            return {
              _privacyMode: t,
              target: _s(e.target, t)
            };
          }(e, t)),
          updatedAtMs: e.updatedAtMs,
          ownerSessionId: e.ownerSessionId,
          version: e.version
        };
      }
      function ks(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new en.RY({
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
            return new en.Dp({
              target: bs(e.target, t, r)
            });
          }(e, t, r)),
          updatedAtMs: e.updatedAtMs,
          ownerSessionId: e.ownerSessionId,
          version: e.version
        });
      }
      function Is(e, t) {
        return {
          _privacyMode: t,
          id: (0, n.cZ)(e.id, n.po.CODE, "id", t),
          label: (0, n.cZ)(e.label, n.po.CODE, "label", t),
          category: e.category,
          taskCount: e.taskCount
        };
      }
      function xs(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new en.r6({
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
      function Es(e, t) {
        return {
          _privacyMode: t,
          toolCallId: e.toolCallId,
          keys: e.keys,
          statusCategories: e.statusCategories,
          owner: e.owner,
          linkedAgentId: e.linkedAgentId
        };
      }
      function Cs(e, t, r) {
        return new en.y0({
          toolCallId: e.toolCallId,
          keys: e.keys,
          statusCategories: e.statusCategories,
          owner: e.owner,
          linkedAgentId: e.linkedAgentId
        });
      }
      function Ts(e, t) {
        return {
          _privacyMode: t,
          tasks: e.tasks.map(e => Ss(e, t)),
          statuses: e.statuses.map(e => Is(e, t)),
          members: e.members.map(e => function (e, t) {
            return {
              _privacyMode: t,
              name: (0, n.cZ)(e.name, n.po.CODE, "name", t),
              sessionId: e.sessionId,
              isYou: e.isYou
            };
          }(e, t)),
          olderClosedCount: e.olderClosedCount,
          truncated: e.truncated,
          matchingCount: e.matchingCount,
          message: (0, n.cZ)(e.message, n.po.CODE, "message", t)
        };
      }
      function Ps(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new en.Km({
          tasks: e.tasks.map(e => ks(e, t, r)),
          statuses: e.statuses.map(e => xs(e, t, r)),
          members: e.members.map(e => function (e, t, r) {
            const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
              s = r?.enforcing;
            return new en.Ps({
              name: e.name.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              }),
              sessionId: e.sessionId,
              isYou: e.isYou
            });
          }(e, t, r)),
          olderClosedCount: e.olderClosedCount,
          truncated: e.truncated,
          matchingCount: e.matchingCount,
          message: e.message.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function As(e, t) {
        return {
          _privacyMode: t,
          error: (0, n.cZ)(e.error, n.po.CODE, "error", t)
        };
      }
      function Js(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new en.FG({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function Rs(e, t) {
        return {
          _privacyMode: t,
          result: Bs(e.result, t)
        };
      }
      function Bs(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: Ts(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: As(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function Ms(e, t, r) {
        return new en._k({
          result: qs(e.result, t, r)
        });
      }
      function qs(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: Ps(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: Js(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function Os(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? Es(e.args, t) : void 0,
          result: void 0 !== e.result ? Rs(e.result, t) : void 0
        };
      }
      function Ds(e, t, r) {
        return new en.fw({
          args: void 0 !== e.args ? Cs(e.args) : void 0,
          result: void 0 !== e.result ? Ms(e.result, t, r) : void 0
        });
      }
      function Ns(e, t) {
        return {
          _privacyMode: t,
          toolCallId: e.toolCallId,
          tasks: e.tasks.map(e => function (e, t) {
            return {
              _privacyMode: t,
              clientRef: void 0 !== e.clientRef ? (0, n.cZ)(e.clientRef, n.po.CODE, "client_ref", t) : void 0,
              title: (0, n.cZ)(e.title, n.po.CODE, "title", t),
              status: void 0 !== e.status ? (0, n.cZ)(e.status, n.po.CODE, "status", t) : void 0,
              owner: e.owner,
              parent: void 0 !== e.parent ? (0, n.cZ)(e.parent, n.po.CODE, "parent", t) : void 0,
              links: e.links.map(e => hs(e, t))
            };
          }(e, t))
        };
      }
      function Us(e, t, r) {
        return new en.wj({
          toolCallId: e.toolCallId,
          tasks: e.tasks.map(e => function (e, t, r) {
            const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
              s = r?.enforcing;
            return new en.Cs({
              clientRef: e.clientRef?.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              }),
              title: e.title.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              }),
              status: e.status?.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              }),
              owner: e.owner,
              parent: e.parent?.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              }),
              links: e.links.map(e => gs(e, t, r))
            });
          }(e, t, r))
        });
      }
      function Fs(e, t) {
        return {
          _privacyMode: t,
          created: e.created.map(e => function (e, t) {
            return {
              _privacyMode: t,
              clientRef: (0, n.cZ)(e.clientRef, n.po.CODE, "client_ref", t),
              key: e.key,
              version: e.version
            };
          }(e, t)),
          message: (0, n.cZ)(e.message, n.po.CODE, "message", t)
        };
      }
      function $s(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new en.GC({
          created: e.created.map(e => function (e, t, r) {
            const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
              s = r?.enforcing;
            return new en._O({
              clientRef: e.clientRef.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              }),
              key: e.key,
              version: e.version
            });
          }(e, t, r)),
          message: e.message.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function Ls(e, t) {
        return {
          _privacyMode: t,
          error: (0, n.cZ)(e.error, n.po.CODE, "error", t)
        };
      }
      function js(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new en.hM({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function Gs(e, t) {
        return {
          _privacyMode: t,
          result: zs(e.result, t)
        };
      }
      function zs(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: Fs(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: Ls(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function Hs(e, t, r) {
        return new en.cd({
          result: Ws(e.result, t, r)
        });
      }
      function Ws(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: $s(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: js(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function Ks(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? Ns(e.args, t) : void 0,
          result: void 0 !== e.result ? Gs(e.result, t) : void 0
        };
      }
      function Vs(e, t, r) {
        return new en.bI({
          args: void 0 !== e.args ? Us(e.args, t, r) : void 0,
          result: void 0 !== e.result ? Hs(e.result, t, r) : void 0
        });
      }
      function Ys(e, t) {
        return {
          _privacyMode: t,
          anchor: Zs(e.anchor, t)
        };
      }
      function Zs(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "beforeKey":
            return {
              case: "beforeKey",
              value: e.value
            };
          case "afterKey":
            return {
              case: "afterKey",
              value: e.value
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function Qs(e, t, r) {
        return new en.rE({
          anchor: Xs(e.anchor, t, r)
        });
      }
      function Xs(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "beforeKey":
            return {
              case: "beforeKey",
              value: e.value
            };
          case "afterKey":
            return {
              case: "afterKey",
              value: e.value
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function eo(e, t) {
        return {
          _privacyMode: t,
          toolCallId: e.toolCallId,
          updates: e.updates.map(e => function (e, t) {
            return {
              _privacyMode: t,
              key: e.key,
              title: void 0 !== e.title ? (0, n.cZ)(e.title, n.po.CODE, "title", t) : void 0,
              status: void 0 !== e.status ? (0, n.cZ)(e.status, n.po.CODE, "status", t) : void 0,
              owner: e.owner,
              parent: e.parent,
              position: void 0 !== e.position ? Ys(e.position, t) : void 0,
              addLinks: e.addLinks.map(e => hs(e, t)),
              removeLinks: e.removeLinks.map(e => hs(e, t)),
              version: e.version
            };
          }(e, t))
        };
      }
      function to(e, t, r) {
        return new en.DX({
          toolCallId: e.toolCallId,
          updates: e.updates.map(e => function (e, t, r) {
            const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
              s = r?.enforcing;
            return new en.jz({
              key: e.key,
              title: e.title?.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              }),
              status: e.status?.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              }),
              owner: e.owner,
              parent: e.parent,
              position: void 0 !== e.position ? Qs(e.position, t, r) : void 0,
              addLinks: e.addLinks.map(e => gs(e, t, r)),
              removeLinks: e.removeLinks.map(e => gs(e, t, r)),
              version: e.version
            });
          }(e, t, r))
        });
      }
      function ro(e, t) {
        return {
          _privacyMode: t,
          updated: e.updated.map(e => function (e, t) {
            return {
              _privacyMode: t,
              key: e.key,
              version: e.version
            };
          }(e, t)),
          conflicts: e.conflicts.map(e => function (e, t) {
            return {
              _privacyMode: t,
              key: e.key,
              field: e.field,
              currentValue: (0, n.cZ)(e.currentValue, n.po.CODE, "current_value", t),
              changedBy: (0, n.cZ)(e.changedBy, n.po.CODE, "changed_by", t),
              changedAtMs: e.changedAtMs,
              currentVersion: e.currentVersion
            };
          }(e, t)),
          message: (0, n.cZ)(e.message, n.po.CODE, "message", t)
        };
      }
      function no(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new en.nK({
          updated: e.updated.map(e => function (e) {
            return new en.f_({
              key: e.key,
              version: e.version
            });
          }(e)),
          conflicts: e.conflicts.map(e => function (e, t, r) {
            const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
              s = r?.enforcing;
            return new en.qp({
              key: e.key,
              field: e.field,
              currentValue: e.currentValue.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              }),
              changedBy: e.changedBy.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              }),
              changedAtMs: e.changedAtMs,
              currentVersion: e.currentVersion
            });
          }(e, t, r)),
          message: e.message.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function so(e, t) {
        return {
          _privacyMode: t,
          error: (0, n.cZ)(e.error, n.po.CODE, "error", t)
        };
      }
      function oo(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new en.i5({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function io(e, t) {
        return {
          _privacyMode: t,
          result: ao(e.result, t)
        };
      }
      function ao(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: ro(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: so(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function co(e, t, r) {
        return new en.Pj({
          result: lo(e.result, t, r)
        });
      }