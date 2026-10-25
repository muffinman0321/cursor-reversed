function Xb(e, t, r) {
        return new Ew.y0({
          toolCallId: e.toolCallId,
          keys: e.keys,
          statusCategories: e.statusCategories,
          owner: e.owner,
          linkedAgentId: e.linkedAgentId
        });
      }
      function Qb(e, t) {
        return {
          _privacyMode: t,
          tasks: e.tasks.map(e => Gb(e, t)),
          statuses: e.statuses.map(e => Vb(e, t)),
          members: e.members.map(e => function (e, t) {
            return {
              _privacyMode: t,
              name: br(e.name, Vt.CODE, "name", t),
              sessionId: e.sessionId,
              isYou: e.isYou
            };
          }(e, t)),
          olderClosedCount: e.olderClosedCount,
          truncated: e.truncated,
          matchingCount: e.matchingCount,
          message: br(e.message, Vt.CODE, "message", t)
        };
      }
      function e_(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new Ew.Km({
          tasks: e.tasks.map(e => Yb(e, t, r)),
          statuses: e.statuses.map(e => Kb(e, t, r)),
          members: e.members.map(e => function (e, t, r) {
            const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
              o = r?.enforcing;
            return new Ew.Ps({
              name: e.name.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: o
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
            enforcing: o
          })
        });
      }
      function t_(e, t) {
        return {
          _privacyMode: t,
          error: br(e.error, Vt.CODE, "error", t)
        };
      }
      function r_(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new Ew.FG({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      function n_(e, t) {
        return {
          _privacyMode: t,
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
              value: Qb(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: t_(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function s_(e, t, r) {
        return new Ew._k({
          result: i_(e.result, t, r)
        });
      }
      function i_(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: e_(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: r_(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function a_(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? Zb(e.args, t) : void 0,
          result: void 0 !== e.result ? n_(e.result, t) : void 0
        };
      }
      function l_(e, t, r) {
        return new Ew.fw({
          args: void 0 !== e.args ? Xb(e.args) : void 0,
          result: void 0 !== e.result ? s_(e.result, t, r) : void 0
        });
      }
      function c_(e, t) {
        return {
          _privacyMode: t,
          toolCallId: e.toolCallId,
          tasks: e.tasks.map(e => function (e, t) {
            return {
              _privacyMode: t,
              clientRef: void 0 !== e.clientRef ? br(e.clientRef, Vt.CODE, "client_ref", t) : void 0,
              title: br(e.title, Vt.CODE, "title", t),
              status: void 0 !== e.status ? br(e.status, Vt.CODE, "status", t) : void 0,
              owner: e.owner,
              parent: void 0 !== e.parent ? br(e.parent, Vt.CODE, "parent", t) : void 0,
              links: e.links.map(e => Bb(e, t))
            };
          }(e, t))
        };
      }
      function u_(e, t, r) {
        return new Ew.wj({
          toolCallId: e.toolCallId,
          tasks: e.tasks.map(e => function (e, t, r) {
            const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
              o = r?.enforcing;
            return new Ew.Cs({
              clientRef: e.clientRef?.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: o
              }),
              title: e.title.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: o
              }),
              status: e.status?.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: o
              }),
              owner: e.owner,
              parent: e.parent?.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: o
              }),
              links: e.links.map(e => qb(e, t, r))
            });
          }(e, t, r))
        });
      }
      function d_(e, t) {
        return {
          _privacyMode: t,
          created: e.created.map(e => function (e, t) {
            return {
              _privacyMode: t,
              clientRef: br(e.clientRef, Vt.CODE, "client_ref", t),
              key: e.key,
              version: e.version
            };
          }(e, t)),
          message: br(e.message, Vt.CODE, "message", t)
        };
      }
      function p_(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new Ew.GC({
          created: e.created.map(e => function (e, t, r) {
            const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
              o = r?.enforcing;
            return new Ew._O({
              clientRef: e.clientRef.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: o
              }),
              key: e.key,
              version: e.version
            });
          }(e, t, r)),
          message: e.message.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      function h_(e, t) {
        return {
          _privacyMode: t,
          error: br(e.error, Vt.CODE, "error", t)
        };
      }
      function m_(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new Ew.hM({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      function f_(e, t) {
        return {
          _privacyMode: t,
          result: g_(e.result, t)
        };
      }
      function g_(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: d_(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: h_(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function y_(e, t, r) {
        return new Ew.cd({
          result: v_(e.result, t, r)
        });
      }
      function v_(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: p_(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: m_(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function w_(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? c_(e.args, t) : void 0,
          result: void 0 !== e.result ? f_(e.result, t) : void 0
        };
      }
      function b_(e, t, r) {
        return new Ew.bI({
          args: void 0 !== e.args ? u_(e.args, t, r) : void 0,
          result: void 0 !== e.result ? y_(e.result, t, r) : void 0
        });
      }
      function __(e, t) {
        return {
          _privacyMode: t,
          anchor: S_(e.anchor, t)
        };
      }
      function S_(e, t) {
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
      function x_(e, t, r) {
        return new Ew.rE({
          anchor: k_(e.anchor, t, r)
        });
      }
      function k_(e, t, r) {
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
      function T_(e, t) {
        return {
          _privacyMode: t,
          toolCallId: e.toolCallId,
          updates: e.updates.map(e => function (e, t) {
            return {
              _privacyMode: t,
              key: e.key,
              title: void 0 !== e.title ? br(e.title, Vt.CODE, "title", t) : void 0,
              status: void 0 !== e.status ? br(e.status, Vt.CODE, "status", t) : void 0,
              owner: e.owner,
              parent: e.parent,
              position: void 0 !== e.position ? __(e.position, t) : void 0,
              addLinks: e.addLinks.map(e => Bb(e, t)),
              removeLinks: e.removeLinks.map(e => Bb(e, t)),
              version: e.version
            };
          }(e, t))
        };
      }
      function E_(e, t, r) {
        return new Ew.DX({
          toolCallId: e.toolCallId,
          updates: e.updates.map(e => function (e, t, r) {
            const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
              o = r?.enforcing;
            return new Ew.jz({
              key: e.key,
              title: e.title?.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: o
              }),
              status: e.status?.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: o
              }),
              owner: e.owner,
              parent: e.parent,
              position: void 0 !== e.position ? x_(e.position, t, r) : void 0,
              addLinks: e.addLinks.map(e => qb(e, t, r)),
              removeLinks: e.removeLinks.map(e => qb(e, t, r)),
              version: e.version
            });
          }(e, t, r))
        });
      }
      function C_(e, t) {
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
              currentValue: br(e.currentValue, Vt.CODE, "current_value", t),
              changedBy: br(e.changedBy, Vt.CODE, "changed_by", t),
              changedAtMs: e.changedAtMs,
              currentVersion: e.currentVersion
            };
          }(e, t)),
          message: br(e.message, Vt.CODE, "message", t)
        };
      }
      function I_(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new Ew.nK({
          updated: e.updated.map(e => function (e) {
            return new Ew.f_({
              key: e.key,
              version: e.version
            });
          }(e)),
          conflicts: e.conflicts.map(e => function (e, t, r) {
            const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
              o = r?.enforcing;
            return new Ew.qp({
              key: e.key,
              field: e.field,
              currentValue: e.currentValue.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: o
              }),
              changedBy: e.changedBy.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: o
              }),
              changedAtMs: e.changedAtMs,
              currentVersion: e.currentVersion
            });
          }(e, t, r)),
          message: e.message.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      function A_(e, t) {
        return {
          _privacyMode: t,
          error: br(e.error, Vt.CODE, "error", t)
        };
      }
      function P_(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new Ew.i5({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      function M_(e, t) {
        return {
          _privacyMode: t,
          result: R_(e.result, t)
        };
      }
      function R_(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: C_(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: A_(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function O_(e, t, r) {
        return new Ew.Pj({
          result: D_(e.result, t, r)
        });
      }
      function D_(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: I_(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: P_(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function N_(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? T_(e.args, t) : void 0,
          result: void 0 !== e.result ? M_(e.result, t) : void 0
        };
      }
      function F_(e, t, r) {
        return new Ew.g8({
          args: void 0 !== e.args ? E_(e.args, t, r) : void 0,
          result: void 0 !== e.result ? O_(e.result, t, r) : void 0
        });
      }
      function L_(e, t) {
        return {
          _privacyMode: t,
          toolCallId: e.toolCallId,
          keys: e.keys
        };
      }
      function U_(e, t, r) {
        return new Ew.nQ({
          toolCallId: e.toolCallId,
          keys: e.keys
        });
      }
      function B_(e, t) {
        return {
          _privacyMode: t,
          deletedKeys: e.deletedKeys,
          unparentedKeys: e.unparentedKeys,
          message: br(e.message, Vt.CODE, "message", t)
        };
      }
      function $_(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new Ew.zr({
          deletedKeys: e.deletedKeys,
          unparentedKeys: e.unparentedKeys,
          message: e.message.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      function q_(e, t) {
        return {
          _privacyMode: t,
          error: br(e.error, Vt.CODE, "error", t)
        };
      }
      function j_(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new Ew.uC({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      function J_(e, t) {
        return {
          _privacyMode: t,
          result: z_(e.result, t)
        };
      }
      function z_(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: B_(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: q_(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function H_(e, t, r) {
        return new Ew.Rz({
          result: W_(e.result, t, r)
        });
      }
      function W_(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: $_(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: j_(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function G_(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? L_(e.args, t) : void 0,
          result: void 0 !== e.result ? J_(e.result, t) : void 0
        };
      }
      function Y_(e, t, r) {
        return new Ew.oP({
          args: void 0 !== e.args ? U_(e.args) : void 0,
          result: void 0 !== e.result ? H_(e.result, t, r) : void 0
        });
      }
      function V_(e, t) {
        return {
          _privacyMode: t,
          toolCallId: e.toolCallId,
          statuses: e.statuses.map(e => function (e, t) {
            return {
              _privacyMode: t,
              id: void 0 !== e.id ? br(e.id, Vt.CODE, "id", t) : void 0,
              label: br(e.label, Vt.CODE, "label", t),
              icon: e.icon,
              category: e.category
            };
          }(e, t))
        };
      }
      function K_(e, t, r) {
        return new Ew.wb({
          toolCallId: e.toolCallId,
          statuses: e.statuses.map(e => function (e, t, r) {
            const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
              o = r?.enforcing;
            return new Ew.As({
              id: e.id?.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: o
              }),
              label: e.label.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: o
              }),
              icon: e.icon,
              category: e.category
            });
          }(e, t, r))
        });
      }
      function Z_(e, t) {
        return {
          _privacyMode: t,
          statuses: e.statuses.map(e => Vb(e, t)),
          message: br(e.message, Vt.CODE, "message", t)
        };
      }
      function X_(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new Ew._M({
          statuses: e.statuses.map(e => Kb(e, t, r)),
          message: e.message.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      function Q_(e, t) {
        return {
          _privacyMode: t,
          error: br(e.error, Vt.CODE, "error", t)
        };
      }
      function eS(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new Ew.Vc({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      function tS(e, t) {
        return {
          _privacyMode: t,
          result: rS(e.result, t)
        };
      }
      function rS(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: Z_(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: Q_(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function nS(e, t, r) {
        return new Ew.Os({
          result: oS(e.result, t, r)
        });
      }
      function oS(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: X_(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: eS(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function sS(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? V_(e.args, t) : void 0,
          result: void 0 !== e.result ? tS(e.result, t) : void 0
        };
      }
      function iS(e, t, r) {
        return new Ew.ny({
          args: void 0 !== e.args ? K_(e.args, t, r) : void 0,
          result: void 0 !== e.result ? nS(e.result, t, r) : void 0
        });
      }
      function aS(e, t) {
        return {
          _privacyMode: t,
          id: e.id,
          content: br(e.content, Vt.CODE, "content", t),
          status: e.status,
          createdAt: e.createdAt,
          updatedAt: e.updatedAt,
          dependencies: e.dependencies
        };
      }
      function lS(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new Qe.kW({
          id: e.id,
          content: e.content.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          status: e.status,
          createdAt: e.createdAt,
          updatedAt: e.updatedAt,
          dependencies: e.dependencies
        });
      }
      function cS(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? dS(e.args, t) : void 0,
          result: void 0 !== e.result ? hS(e.result, t) : void 0
        };
      }
      function uS(e, t, r) {
        return new Qe.bk({
          args: void 0 !== e.args ? pS(e.args, t, r) : void 0,
          result: void 0 !== e.result ? fS(e.result, t, r) : void 0
        });
      }
      function dS(e, t) {
        return {
          _privacyMode: t,
          todos: e.todos.map(e => aS(e, t)),
          merge: e.merge
        };
      }
      function pS(e, t, r) {
        return new Qe.wb({
          todos: e.todos.map(e => lS(e, t, r)),
          merge: e.merge
        });
      }
      function hS(e, t) {
        return {
          _privacyMode: t,
          result: mS(e.result, t)
        };
      }
      function mS(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: yS(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: wS(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function fS(e, t, r) {
        return new Qe.w9({
          result: gS(e.result, t, r)
        });
      }
      function gS(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: vS(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: bS(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function yS(e, t) {
        return {
          _privacyMode: t,
          todos: e.todos.map(e => aS(e, t)),
          totalCount: e.totalCount,
          wasMerge: e.wasMerge
        };
      }
      function vS(e, t, r) {
        return new Qe.q8({
          todos: e.todos.map(e => lS(e, t, r)),
          totalCount: e.totalCount,
          wasMerge: e.wasMerge
        });
      }
      function wS(e, t) {
        return {
          _privacyMode: t,
          error: br(e.error, Vt.CODE, "error", t)
        };
      }
      function bS(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new Qe.fr({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      function _S(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? xS(e.args, t) : void 0,
          result: void 0 !== e.result ? TS(e.result, t) : void 0
        };
      }
      function SS(e, t, r) {
        return new Qe.AJ({
          args: void 0 !== e.args ? kS(e.args, t, r) : void 0,
          result: void 0 !== e.result ? CS(e.result, t, r) : void 0
        });
      }
      function xS(e, t) {
        return {
          _privacyMode: t,
          statusFilter: e.statusFilter,
          idFilter: e.idFilter
        };
      }
      function kS(e, t, r) {
        return new Qe.n_({
          statusFilter: e.statusFilter,
          idFilter: e.idFilter
        });
      }
      function TS(e, t) {
        return {
          _privacyMode: t,
          result: ES(e.result, t)
        };
      }
      function ES(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: AS(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: MS(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function CS(e, t, r) {
        return new Qe.Py({
          result: IS(e.result, t, r)
        });
      }
      function IS(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: PS(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: RS(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function AS(e, t) {
        return {
          _privacyMode: t,
          todos: e.todos.map(e => aS(e, t)),
          totalCount: e.totalCount
        };
      }
      function PS(e, t, r) {
        return new Qe.Pf({
          todos: e.todos.map(e => lS(e, t, r)),
          totalCount: e.totalCount
        });
      }
      function MS(e, t) {
        return {
          _privacyMode: t,
          error: br(e.error, Vt.CODE, "error", t)
        };
      }
      function RS(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new Qe.U5({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      function OS(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? NS(e.args, t) : void 0,
          result: void 0 !== e.result ? LS(e.result, t) : void 0
        };
      }
      function DS(e, t, r) {
        return new He.Ih({
          args: void 0 !== e.args ? FS(e.args, t, r) : void 0,
          result: void 0 !== e.result ? BS(e.result, t, r) : void 0
        });
      }
      function NS(e, t) {
        return {
          _privacyMode: t,
          plan: br(e.plan, Vt.CODE, "plan", t),
          todos: e.todos.map(e => aS(e, t)),
          overview: br(e.overview, Vt.CODE, "overview", t),
          name: br(e.name, Vt.CODE, "name", t),
          isProject: e.isProject,
          phases: e.phases.map(e => function (e, t) {
            return {
              _privacyMode: t,
              name: br(e.name, Vt.CODE, "name", t),
              todos: e.todos.map(e => aS(e, t))
            };
          }(e, t))
        };
      }
      function FS(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new He.zC({
          plan: e.plan.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          todos: e.todos.map(e => lS(e, t, r)),
          overview: e.overview.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          name: e.name.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          isProject: e.isProject,
          phases: e.phases.map(e => function (e, t, r) {
            const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
              o = r?.enforcing;
            return new He.a0({
              name: e.name.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: o
              }),
              todos: e.todos.map(e => lS(e, t, r))
            });
          }(e, t, r))
        });
      }
      function LS(e, t) {
        return {
          _privacyMode: t,
          planUri: br(e.planUri, Vt.PATH, "plan_uri", t),
          result: US(e.result, t)
        };
      }
      function US(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: qS(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: JS(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function BS(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new He.bK({
          planUri: e.planUri.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          result: $S(e.result, t, r)
        });
      }
      function $S(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: jS(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: zS(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function qS(e, t) {
        return {
          _privacyMode: t
        };
      }
      function jS(e, t, r) {
        return new He.Jo({});
      }
      function JS(e, t) {
        return {
          _privacyMode: t,
          error: br(e.error, Vt.CODE, "error", t)
        };
      }
      function zS(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new He.iY({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      function HS(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? NS(e.args, t) : void 0,
          toolCallId: e.toolCallId
        };
      }
      function WS(e, t, r) {
        return new He.vR({
          args: void 0 !== e.args ? FS(e.args, t, r) : void 0,
          toolCallId: e.toolCallId
        });
      }
      function GS(e, t) {
        return {
          _privacyMode: t,
          result: void 0 !== e.result ? LS(e.result, t) : void 0
        };
      }
      function YS(e, t, r) {
        return new He.gz({
          result: void 0 !== e.result ? BS(e.result, t, r) : void 0
        });
      }
      var VS = r(19260);
      function KS(e, t) {
        return {
          _privacyMode: t,
          path: br(e.path, Vt.PATH, "path", t),
          toolCallId: e.toolCallId
        };
      }
      function ZS(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new VS.dn({
          path: e.path.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          toolCallId: e.toolCallId
        });
      }
      function XS(e, t) {
        return {
          _privacyMode: t,
          result: QS(e.result, t)
        };
      }
      function QS(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: rx(e.value, t)
            };
          case "fileNotFound":
            return {
              case: "fileNotFound",
              value: ox(e.value, t)
            };
          case "notFile":
            return {
              case: "notFile",
              value: ix(e.value, t)
            };
          case "permissionDenied":
            return {
              case: "permissionDenied",
              value: lx(e.value, t)
            };
          case "fileBusy":
            return {
              case: "fileBusy",
              value: ux(e.value, t)
            };
          case "rejected":
            return {
              case: "rejected",
              value: px(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: mx(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function ex(e, t, r) {
        return new VS.Pi({
          result: tx(e.result, t, r)
        });
      }