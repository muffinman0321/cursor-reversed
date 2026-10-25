function vw(e, t, r) {
        return new Hg.y0({
          toolCallId: e.toolCallId,
          keys: e.keys,
          statusCategories: e.statusCategories,
          owner: e.owner,
          linkedAgentId: e.linkedAgentId
        });
      }
      function _w(e, t) {
        return {
          _privacyMode: t,
          tasks: e.tasks.map(e => hw(e, t)),
          statuses: e.statuses.map(e => gw(e, t)),
          members: e.members.map(e => function (e, t) {
            return {
              _privacyMode: t,
              name: bt(e.name, Ye.CODE, "name", t),
              sessionId: e.sessionId,
              isYou: e.isYou
            };
          }(e, t)),
          olderClosedCount: e.olderClosedCount,
          truncated: e.truncated,
          matchingCount: e.matchingCount,
          message: bt(e.message, Ye.CODE, "message", t)
        };
      }
      function bw(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Hg.Km({
          tasks: e.tasks.map(e => fw(e, t, r)),
          statuses: e.statuses.map(e => yw(e, t, r)),
          members: e.members.map(e => function (e, t, r) {
            const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
              s = r?.enforcing;
            return new Hg.Ps({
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
      function Sw(e, t) {
        return {
          _privacyMode: t,
          error: bt(e.error, Ye.CODE, "error", t)
        };
      }
      function kw(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Hg.FG({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function xw(e, t) {
        return {
          _privacyMode: t,
          result: Ew(e.result, t)
        };
      }
      function Ew(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: _w(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: Sw(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function Iw(e, t, r) {
        return new Hg._k({
          result: Tw(e.result, t, r)
        });
      }
      function Tw(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: bw(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: kw(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function Cw(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? ww(e.args, t) : void 0,
          result: void 0 !== e.result ? xw(e.result, t) : void 0
        };
      }
      function Pw(e, t, r) {
        return new Hg.fw({
          args: void 0 !== e.args ? vw(e.args) : void 0,
          result: void 0 !== e.result ? Iw(e.result, t, r) : void 0
        });
      }
      function Aw(e, t) {
        return {
          _privacyMode: t,
          toolCallId: e.toolCallId,
          tasks: e.tasks.map(e => function (e, t) {
            return {
              _privacyMode: t,
              clientRef: void 0 !== e.clientRef ? bt(e.clientRef, Ye.CODE, "client_ref", t) : void 0,
              title: bt(e.title, Ye.CODE, "title", t),
              status: void 0 !== e.status ? bt(e.status, Ye.CODE, "status", t) : void 0,
              owner: e.owner,
              parent: void 0 !== e.parent ? bt(e.parent, Ye.CODE, "parent", t) : void 0,
              links: e.links.map(e => iw(e, t))
            };
          }(e, t))
        };
      }
      function Rw(e, t, r) {
        return new Hg.wj({
          toolCallId: e.toolCallId,
          tasks: e.tasks.map(e => function (e, t, r) {
            const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
              s = r?.enforcing;
            return new Hg.Cs({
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
              links: e.links.map(e => cw(e, t, r))
            });
          }(e, t, r))
        });
      }
      function Mw(e, t) {
        return {
          _privacyMode: t,
          created: e.created.map(e => function (e, t) {
            return {
              _privacyMode: t,
              clientRef: bt(e.clientRef, Ye.CODE, "client_ref", t),
              key: e.key,
              version: e.version
            };
          }(e, t)),
          message: bt(e.message, Ye.CODE, "message", t)
        };
      }
      function Jw(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Hg.GC({
          created: e.created.map(e => function (e, t, r) {
            const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
              s = r?.enforcing;
            return new Hg._O({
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
      function Ow(e, t) {
        return {
          _privacyMode: t,
          error: bt(e.error, Ye.CODE, "error", t)
        };
      }
      function Bw(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Hg.hM({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function Dw(e, t) {
        return {
          _privacyMode: t,
          result: qw(e.result, t)
        };
      }
      function qw(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: Mw(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: Ow(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function Nw(e, t, r) {
        return new Hg.cd({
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
              value: Jw(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: Bw(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function Uw(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? Aw(e.args, t) : void 0,
          result: void 0 !== e.result ? Dw(e.result, t) : void 0
        };
      }
      function Lw(e, t, r) {
        return new Hg.bI({
          args: void 0 !== e.args ? Rw(e.args, t, r) : void 0,
          result: void 0 !== e.result ? Nw(e.result, t, r) : void 0
        });
      }
      function $w(e, t) {
        return {
          _privacyMode: t,
          anchor: jw(e.anchor, t)
        };
      }
      function jw(e, t) {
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
      function Gw(e, t, r) {
        return new Hg.rE({
          anchor: zw(e.anchor, t, r)
        });
      }
      function zw(e, t, r) {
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
      function Ww(e, t) {
        return {
          _privacyMode: t,
          toolCallId: e.toolCallId,
          updates: e.updates.map(e => function (e, t) {
            return {
              _privacyMode: t,
              key: e.key,
              title: void 0 !== e.title ? bt(e.title, Ye.CODE, "title", t) : void 0,
              status: void 0 !== e.status ? bt(e.status, Ye.CODE, "status", t) : void 0,
              owner: e.owner,
              parent: e.parent,
              position: void 0 !== e.position ? $w(e.position, t) : void 0,
              addLinks: e.addLinks.map(e => iw(e, t)),
              removeLinks: e.removeLinks.map(e => iw(e, t)),
              version: e.version
            };
          }(e, t))
        };
      }
      function Hw(e, t, r) {
        return new Hg.DX({
          toolCallId: e.toolCallId,
          updates: e.updates.map(e => function (e, t, r) {
            const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
              s = r?.enforcing;
            return new Hg.jz({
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
              position: void 0 !== e.position ? Gw(e.position, t, r) : void 0,
              addLinks: e.addLinks.map(e => cw(e, t, r)),
              removeLinks: e.removeLinks.map(e => cw(e, t, r)),
              version: e.version
            });
          }(e, t, r))
        });
      }
      function Kw(e, t) {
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
              currentValue: bt(e.currentValue, Ye.CODE, "current_value", t),
              changedBy: bt(e.changedBy, Ye.CODE, "changed_by", t),
              changedAtMs: e.changedAtMs,
              currentVersion: e.currentVersion
            };
          }(e, t)),
          message: bt(e.message, Ye.CODE, "message", t)
        };
      }
      function Vw(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Hg.nK({
          updated: e.updated.map(e => function (e) {
            return new Hg.f_({
              key: e.key,
              version: e.version
            });
          }(e)),
          conflicts: e.conflicts.map(e => function (e, t, r) {
            const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
              s = r?.enforcing;
            return new Hg.qp({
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
      function Yw(e, t) {
        return {
          _privacyMode: t,
          error: bt(e.error, Ye.CODE, "error", t)
        };
      }
      function Qw(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Hg.i5({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function Xw(e, t) {
        return {
          _privacyMode: t,
          result: Zw(e.result, t)
        };
      }
      function Zw(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: Kw(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: Yw(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function ev(e, t, r) {
        return new Hg.Pj({
          result: tv(e.result, t, r)
        });
      }
      function tv(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: Vw(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: Qw(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function rv(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? Ww(e.args, t) : void 0,
          result: void 0 !== e.result ? Xw(e.result, t) : void 0
        };
      }
      function nv(e, t, r) {
        return new Hg.g8({
          args: void 0 !== e.args ? Hw(e.args, t, r) : void 0,
          result: void 0 !== e.result ? ev(e.result, t, r) : void 0
        });
      }
      function sv(e, t) {
        return {
          _privacyMode: t,
          toolCallId: e.toolCallId,
          keys: e.keys
        };
      }
      function ov(e, t, r) {
        return new Hg.nQ({
          toolCallId: e.toolCallId,
          keys: e.keys
        });
      }
      function iv(e, t) {
        return {
          _privacyMode: t,
          deletedKeys: e.deletedKeys,
          unparentedKeys: e.unparentedKeys,
          message: bt(e.message, Ye.CODE, "message", t)
        };
      }
      function av(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Hg.zr({
          deletedKeys: e.deletedKeys,
          unparentedKeys: e.unparentedKeys,
          message: e.message.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function cv(e, t) {
        return {
          _privacyMode: t,
          error: bt(e.error, Ye.CODE, "error", t)
        };
      }
      function lv(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Hg.uC({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function uv(e, t) {
        return {
          _privacyMode: t,
          result: dv(e.result, t)
        };
      }
      function dv(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: iv(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: cv(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function pv(e, t, r) {
        return new Hg.Rz({
          result: mv(e.result, t, r)
        });
      }
      function mv(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: av(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: lv(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function hv(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? sv(e.args, t) : void 0,
          result: void 0 !== e.result ? uv(e.result, t) : void 0
        };
      }
      function fv(e, t, r) {
        return new Hg.oP({
          args: void 0 !== e.args ? ov(e.args) : void 0,
          result: void 0 !== e.result ? pv(e.result, t, r) : void 0
        });
      }
      function gv(e, t) {
        return {
          _privacyMode: t,
          toolCallId: e.toolCallId,
          statuses: e.statuses.map(e => function (e, t) {
            return {
              _privacyMode: t,
              id: void 0 !== e.id ? bt(e.id, Ye.CODE, "id", t) : void 0,
              label: bt(e.label, Ye.CODE, "label", t),
              icon: e.icon,
              category: e.category
            };
          }(e, t))
        };
      }
      function yv(e, t, r) {
        return new Hg.wb({
          toolCallId: e.toolCallId,
          statuses: e.statuses.map(e => function (e, t, r) {
            const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
              s = r?.enforcing;
            return new Hg.As({
              id: e.id?.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              }),
              label: e.label.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              }),
              icon: e.icon,
              category: e.category
            });
          }(e, t, r))
        });
      }
      function wv(e, t) {
        return {
          _privacyMode: t,
          statuses: e.statuses.map(e => gw(e, t)),
          message: bt(e.message, Ye.CODE, "message", t)
        };
      }
      function vv(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Hg._M({
          statuses: e.statuses.map(e => yw(e, t, r)),
          message: e.message.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function _v(e, t) {
        return {
          _privacyMode: t,
          error: bt(e.error, Ye.CODE, "error", t)
        };
      }
      function bv(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Hg.Vc({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function Sv(e, t) {
        return {
          _privacyMode: t,
          result: kv(e.result, t)
        };
      }
      function kv(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: wv(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: _v(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function xv(e, t, r) {
        return new Hg.Os({
          result: Ev(e.result, t, r)
        });
      }
      function Ev(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: vv(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: bv(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function Iv(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? gv(e.args, t) : void 0,
          result: void 0 !== e.result ? Sv(e.result, t) : void 0
        };
      }
      function Tv(e, t, r) {
        return new Hg.ny({
          args: void 0 !== e.args ? yv(e.args, t, r) : void 0,
          result: void 0 !== e.result ? xv(e.result, t, r) : void 0
        });
      }
      function Cv(e, t) {
        return {
          _privacyMode: t,
          id: e.id,
          content: bt(e.content, Ye.CODE, "content", t),
          status: e.status,
          createdAt: e.createdAt,
          updatedAt: e.updatedAt,
          dependencies: e.dependencies
        };
      }
      function Pv(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new ee.kW({
          id: e.id,
          content: e.content.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          status: e.status,
          createdAt: e.createdAt,
          updatedAt: e.updatedAt,
          dependencies: e.dependencies
        });
      }
      function Av(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? Mv(e.args, t) : void 0,
          result: void 0 !== e.result ? Ov(e.result, t) : void 0
        };
      }
      function Rv(e, t, r) {
        return new ee.bk({
          args: void 0 !== e.args ? Jv(e.args, t, r) : void 0,
          result: void 0 !== e.result ? Dv(e.result, t, r) : void 0
        });
      }
      function Mv(e, t) {
        return {
          _privacyMode: t,
          todos: e.todos.map(e => Cv(e, t)),
          merge: e.merge
        };
      }
      function Jv(e, t, r) {
        return new ee.wb({
          todos: e.todos.map(e => Pv(e, t, r)),
          merge: e.merge
        });
      }
      function Ov(e, t) {
        return {
          _privacyMode: t,
          result: Bv(e.result, t)
        };
      }
      function Bv(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: Nv(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: Uv(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function Dv(e, t, r) {
        return new ee.w9({
          result: qv(e.result, t, r)
        });
      }
      function qv(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: Fv(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: Lv(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function Nv(e, t) {
        return {
          _privacyMode: t,
          todos: e.todos.map(e => Cv(e, t)),
          totalCount: e.totalCount,
          wasMerge: e.wasMerge
        };
      }
      function Fv(e, t, r) {
        return new ee.q8({
          todos: e.todos.map(e => Pv(e, t, r)),
          totalCount: e.totalCount,
          wasMerge: e.wasMerge
        });
      }
      function Uv(e, t) {
        return {
          _privacyMode: t,
          error: bt(e.error, Ye.CODE, "error", t)
        };
      }
      function Lv(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new ee.fr({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function $v(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? Gv(e.args, t) : void 0,
          result: void 0 !== e.result ? Wv(e.result, t) : void 0
        };
      }
      function jv(e, t, r) {
        return new ee.AJ({
          args: void 0 !== e.args ? zv(e.args, t, r) : void 0,
          result: void 0 !== e.result ? Kv(e.result, t, r) : void 0
        });
      }
      function Gv(e, t) {
        return {
          _privacyMode: t,
          statusFilter: e.statusFilter,
          idFilter: e.idFilter
        };
      }
      function zv(e, t, r) {
        return new ee.n_({
          statusFilter: e.statusFilter,
          idFilter: e.idFilter
        });
      }
      function Wv(e, t) {
        return {
          _privacyMode: t,
          result: Hv(e.result, t)
        };
      }
      function Hv(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: Yv(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: Xv(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function Kv(e, t, r) {
        return new ee.Py({
          result: Vv(e.result, t, r)
        });
      }
      function Vv(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: Qv(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: Zv(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function Yv(e, t) {
        return {
          _privacyMode: t,
          todos: e.todos.map(e => Cv(e, t)),
          totalCount: e.totalCount
        };
      }
      function Qv(e, t, r) {
        return new ee.Pf({
          todos: e.todos.map(e => Pv(e, t, r)),
          totalCount: e.totalCount
        });
      }
      function Xv(e, t) {
        return {
          _privacyMode: t,
          error: bt(e.error, Ye.CODE, "error", t)
        };
      }
      function Zv(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new ee.U5({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function e_(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? r_(e.args, t) : void 0,
          result: void 0 !== e.result ? s_(e.result, t) : void 0
        };
      }
      function t_(e, t, r) {
        return new z.Ih({
          args: void 0 !== e.args ? n_(e.args, t, r) : void 0,
          result: void 0 !== e.result ? i_(e.result, t, r) : void 0
        });
      }
      function r_(e, t) {
        return {
          _privacyMode: t,
          plan: bt(e.plan, Ye.CODE, "plan", t),
          todos: e.todos.map(e => Cv(e, t)),
          overview: bt(e.overview, Ye.CODE, "overview", t),
          name: bt(e.name, Ye.CODE, "name", t),
          isProject: e.isProject,
          phases: e.phases.map(e => function (e, t) {
            return {
              _privacyMode: t,
              name: bt(e.name, Ye.CODE, "name", t),
              todos: e.todos.map(e => Cv(e, t))
            };
          }(e, t))
        };
      }
      function n_(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new z.zC({
          plan: e.plan.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          todos: e.todos.map(e => Pv(e, t, r)),
          overview: e.overview.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          name: e.name.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          isProject: e.isProject,
          phases: e.phases.map(e => function (e, t, r) {
            const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
              s = r?.enforcing;
            return new z.a0({
              name: e.name.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              }),
              todos: e.todos.map(e => Pv(e, t, r))
            });
          }(e, t, r))
        });
      }
      function s_(e, t) {
        return {
          _privacyMode: t,
          planUri: bt(e.planUri, Ye.PATH, "plan_uri", t),
          result: o_(e.result, t)
        };
      }
      function o_(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: c_(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: u_(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function i_(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new z.bK({
          planUri: e.planUri.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          result: a_(e.result, t, r)
        });
      }
      function a_(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: l_(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: d_(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function c_(e, t) {
        return {
          _privacyMode: t
        };
      }
      function l_(e, t, r) {
        return new z.Jo({});
      }
      function u_(e, t) {
        return {
          _privacyMode: t,
          error: bt(e.error, Ye.CODE, "error", t)
        };
      }
      function d_(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new z.iY({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function p_(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? r_(e.args, t) : void 0,
          toolCallId: e.toolCallId
        };
      }
      function m_(e, t, r) {
        return new z.vR({
          args: void 0 !== e.args ? n_(e.args, t, r) : void 0,
          toolCallId: e.toolCallId
        });
      }
      function h_(e, t) {
        return {
          _privacyMode: t,
          result: void 0 !== e.result ? s_(e.result, t) : void 0
        };
      }
      function f_(e, t, r) {
        return new z.gz({
          result: void 0 !== e.result ? i_(e.result, t, r) : void 0
        });
      }
      var g_ = r(19260);
      function y_(e, t) {
        return {
          _privacyMode: t,
          path: bt(e.path, Ye.PATH, "path", t),
          toolCallId: e.toolCallId
        };
      }
      function w_(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new g_.dn({
          path: e.path.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          toolCallId: e.toolCallId
        });
      }
      function v_(e, t) {
        return {
          _privacyMode: t,
          result: __(e.result, t)
        };
      }
      function __(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: k_(e.value, t)
            };
          case "fileNotFound":
            return {
              case: "fileNotFound",
              value: E_(e.value, t)
            };
          case "notFile":
            return {
              case: "notFile",
              value: T_(e.value, t)
            };
          case "permissionDenied":
            return {
              case: "permissionDenied",
              value: P_(e.value, t)
            };
          case "fileBusy":
            return {
              case: "fileBusy",
              value: R_(e.value, t)
            };
          case "rejected":
            return {
              case: "rejected",
              value: J_(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: B_(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function b_(e, t, r) {
        return new g_.Pi({
          result: S_(e.result, t, r)
        });
      }