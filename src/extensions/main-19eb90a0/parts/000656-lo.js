function lo(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: no(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: oo(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function uo(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? eo(e.args, t) : void 0,
          result: void 0 !== e.result ? io(e.result, t) : void 0
        };
      }
      function po(e, t, r) {
        return new en.g8({
          args: void 0 !== e.args ? to(e.args, t, r) : void 0,
          result: void 0 !== e.result ? co(e.result, t, r) : void 0
        });
      }
      function mo(e, t) {
        return {
          _privacyMode: t,
          toolCallId: e.toolCallId,
          keys: e.keys
        };
      }
      function ho(e, t, r) {
        return new en.nQ({
          toolCallId: e.toolCallId,
          keys: e.keys
        });
      }
      function fo(e, t) {
        return {
          _privacyMode: t,
          deletedKeys: e.deletedKeys,
          unparentedKeys: e.unparentedKeys,
          message: (0, n.cZ)(e.message, n.po.CODE, "message", t)
        };
      }
      function go(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new en.zr({
          deletedKeys: e.deletedKeys,
          unparentedKeys: e.unparentedKeys,
          message: e.message.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function yo(e, t) {
        return {
          _privacyMode: t,
          error: (0, n.cZ)(e.error, n.po.CODE, "error", t)
        };
      }
      function wo(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new en.uC({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function vo(e, t) {
        return {
          _privacyMode: t,
          result: _o(e.result, t)
        };
      }
      function _o(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: fo(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: yo(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function bo(e, t, r) {
        return new en.Rz({
          result: So(e.result, t, r)
        });
      }
      function So(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: go(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: wo(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function ko(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? mo(e.args, t) : void 0,
          result: void 0 !== e.result ? vo(e.result, t) : void 0
        };
      }
      function Io(e, t, r) {
        return new en.oP({
          args: void 0 !== e.args ? ho(e.args) : void 0,
          result: void 0 !== e.result ? bo(e.result, t, r) : void 0
        });
      }
      function xo(e, t) {
        return {
          _privacyMode: t,
          toolCallId: e.toolCallId,
          statuses: e.statuses.map(e => function (e, t) {
            return {
              _privacyMode: t,
              id: void 0 !== e.id ? (0, n.cZ)(e.id, n.po.CODE, "id", t) : void 0,
              label: (0, n.cZ)(e.label, n.po.CODE, "label", t),
              icon: e.icon,
              category: e.category
            };
          }(e, t))
        };
      }
      function Eo(e, t, r) {
        return new en.wb({
          toolCallId: e.toolCallId,
          statuses: e.statuses.map(e => function (e, t, r) {
            const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
              s = r?.enforcing;
            return new en.As({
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
      function Co(e, t) {
        return {
          _privacyMode: t,
          statuses: e.statuses.map(e => Is(e, t)),
          message: (0, n.cZ)(e.message, n.po.CODE, "message", t)
        };
      }
      function To(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new en._M({
          statuses: e.statuses.map(e => xs(e, t, r)),
          message: e.message.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function Po(e, t) {
        return {
          _privacyMode: t,
          error: (0, n.cZ)(e.error, n.po.CODE, "error", t)
        };
      }
      function Ao(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new en.Vc({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function Jo(e, t) {
        return {
          _privacyMode: t,
          result: Ro(e.result, t)
        };
      }
      function Ro(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: Co(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: Po(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function Bo(e, t, r) {
        return new en.Os({
          result: Mo(e.result, t, r)
        });
      }
      function Mo(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: To(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: Ao(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function qo(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? xo(e.args, t) : void 0,
          result: void 0 !== e.result ? Jo(e.result, t) : void 0
        };
      }
      function Oo(e, t, r) {
        return new en.ny({
          args: void 0 !== e.args ? Eo(e.args, t, r) : void 0,
          result: void 0 !== e.result ? Bo(e.result, t, r) : void 0
        });
      }
      var Do = r(76222);
      function No(e, t) {
        return {
          _privacyMode: t,
          id: e.id,
          content: (0, n.cZ)(e.content, n.po.CODE, "content", t),
          status: e.status,
          createdAt: e.createdAt,
          updatedAt: e.updatedAt,
          dependencies: e.dependencies
        };
      }
      function Uo(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Do.kW({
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
      function Fo(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? Lo(e.args, t) : void 0,
          result: void 0 !== e.result ? Go(e.result, t) : void 0
        };
      }
      function $o(e, t, r) {
        return new Do.bk({
          args: void 0 !== e.args ? jo(e.args, t, r) : void 0,
          result: void 0 !== e.result ? Ho(e.result, t, r) : void 0
        });
      }
      function Lo(e, t) {
        return {
          _privacyMode: t,
          todos: e.todos.map(e => No(e, t)),
          merge: e.merge
        };
      }
      function jo(e, t, r) {
        return new Do.wb({
          todos: e.todos.map(e => Uo(e, t, r)),
          merge: e.merge
        });
      }
      function Go(e, t) {
        return {
          _privacyMode: t,
          result: zo(e.result, t)
        };
      }
      function zo(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: Ko(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: Yo(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function Ho(e, t, r) {
        return new Do.w9({
          result: Wo(e.result, t, r)
        });
      }
      function Wo(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: Vo(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: Zo(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function Ko(e, t) {
        return {
          _privacyMode: t,
          todos: e.todos.map(e => No(e, t)),
          totalCount: e.totalCount,
          wasMerge: e.wasMerge
        };
      }
      function Vo(e, t, r) {
        return new Do.q8({
          todos: e.todos.map(e => Uo(e, t, r)),
          totalCount: e.totalCount,
          wasMerge: e.wasMerge
        });
      }
      function Yo(e, t) {
        return {
          _privacyMode: t,
          error: (0, n.cZ)(e.error, n.po.CODE, "error", t)
        };
      }
      function Zo(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Do.fr({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function Qo(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? ei(e.args, t) : void 0,
          result: void 0 !== e.result ? ri(e.result, t) : void 0
        };
      }
      function Xo(e, t, r) {
        return new Do.AJ({
          args: void 0 !== e.args ? ti(e.args, t, r) : void 0,
          result: void 0 !== e.result ? si(e.result, t, r) : void 0
        });
      }
      function ei(e, t) {
        return {
          _privacyMode: t,
          statusFilter: e.statusFilter,
          idFilter: e.idFilter
        };
      }
      function ti(e, t, r) {
        return new Do.n_({
          statusFilter: e.statusFilter,
          idFilter: e.idFilter
        });
      }
      function ri(e, t) {
        return {
          _privacyMode: t,
          result: ni(e.result, t)
        };
      }
      function ni(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: ii(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: ci(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function si(e, t, r) {
        return new Do.Py({
          result: oi(e.result, t, r)
        });
      }
      function oi(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: ai(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: li(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function ii(e, t) {
        return {
          _privacyMode: t,
          todos: e.todos.map(e => No(e, t)),
          totalCount: e.totalCount
        };
      }
      function ai(e, t, r) {
        return new Do.Pf({
          todos: e.todos.map(e => Uo(e, t, r)),
          totalCount: e.totalCount
        });
      }
      function ci(e, t) {
        return {
          _privacyMode: t,
          error: (0, n.cZ)(e.error, n.po.CODE, "error", t)
        };
      }
      function li(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Do.U5({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      var ui = r(48170);
      function di(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? mi(e.args, t) : void 0,
          result: void 0 !== e.result ? fi(e.result, t) : void 0
        };
      }
      function pi(e, t, r) {
        return new ui.Ih({
          args: void 0 !== e.args ? hi(e.args, t, r) : void 0,
          result: void 0 !== e.result ? yi(e.result, t, r) : void 0
        });
      }
      function mi(e, t) {
        return {
          _privacyMode: t,
          plan: (0, n.cZ)(e.plan, n.po.CODE, "plan", t),
          todos: e.todos.map(e => No(e, t)),
          overview: (0, n.cZ)(e.overview, n.po.CODE, "overview", t),
          name: (0, n.cZ)(e.name, n.po.CODE, "name", t),
          isProject: e.isProject,
          phases: e.phases.map(e => function (e, t) {
            return {
              _privacyMode: t,
              name: (0, n.cZ)(e.name, n.po.CODE, "name", t),
              todos: e.todos.map(e => No(e, t))
            };
          }(e, t))
        };
      }
      function hi(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new ui.zC({
          plan: e.plan.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          todos: e.todos.map(e => Uo(e, t, r)),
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
            return new ui.a0({
              name: e.name.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              }),
              todos: e.todos.map(e => Uo(e, t, r))
            });
          }(e, t, r))
        });
      }
      function fi(e, t) {
        return {
          _privacyMode: t,
          planUri: (0, n.cZ)(e.planUri, n.po.PATH, "plan_uri", t),
          result: gi(e.result, t)
        };
      }
      function gi(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: vi(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: bi(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function yi(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new ui.bK({
          planUri: e.planUri.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          result: wi(e.result, t, r)
        });
      }
      function wi(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: _i(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: Si(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function vi(e, t) {
        return {
          _privacyMode: t
        };
      }
      function _i(e, t, r) {
        return new ui.Jo({});
      }
      function bi(e, t) {
        return {
          _privacyMode: t,
          error: (0, n.cZ)(e.error, n.po.CODE, "error", t)
        };
      }
      function Si(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new ui.iY({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function ki(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? mi(e.args, t) : void 0,
          toolCallId: e.toolCallId
        };
      }
      function Ii(e, t, r) {
        return new ui.vR({
          args: void 0 !== e.args ? hi(e.args, t, r) : void 0,
          toolCallId: e.toolCallId
        });
      }
      function xi(e, t) {
        return {
          _privacyMode: t,
          result: void 0 !== e.result ? fi(e.result, t) : void 0
        };
      }
      function Ei(e, t, r) {
        return new ui.gz({
          result: void 0 !== e.result ? yi(e.result, t, r) : void 0
        });
      }
      var Ci = r(19260);
      function Ti(e, t) {
        return {
          _privacyMode: t,
          path: (0, n.cZ)(e.path, n.po.PATH, "path", t),
          toolCallId: e.toolCallId
        };
      }
      function Pi(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Ci.dn({
          path: e.path.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          toolCallId: e.toolCallId
        });
      }
      function Ai(e, t) {
        return {
          _privacyMode: t,
          result: Ji(e.result, t)
        };
      }
      function Ji(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: Mi(e.value, t)
            };
          case "fileNotFound":
            return {
              case: "fileNotFound",
              value: Oi(e.value, t)
            };
          case "notFile":
            return {
              case: "notFile",
              value: Ni(e.value, t)
            };
          case "permissionDenied":
            return {
              case: "permissionDenied",
              value: Fi(e.value, t)
            };
          case "fileBusy":
            return {
              case: "fileBusy",
              value: Li(e.value, t)
            };
          case "rejected":
            return {
              case: "rejected",
              value: Gi(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: Hi(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function Ri(e, t, r) {
        return new Ci.Pi({
          result: Bi(e.result, t, r)
        });
      }
      function Bi(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: qi(e.value, t, r)
            };
          case "fileNotFound":
            return {
              case: "fileNotFound",
              value: Di(e.value, t, r)
            };
          case "notFile":
            return {
              case: "notFile",
              value: Ui(e.value, t, r)
            };
          case "permissionDenied":
            return {
              case: "permissionDenied",
              value: $i(e.value, t, r)
            };
          case "fileBusy":
            return {
              case: "fileBusy",
              value: ji(e.value, t, r)
            };
          case "rejected":
            return {
              case: "rejected",
              value: zi(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: Wi(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function Mi(e, t) {
        return {
          _privacyMode: t,
          path: (0, n.cZ)(e.path, n.po.PATH, "path", t),
          deletedFile: (0, n.cZ)(e.deletedFile, n.po.PATH, "deleted_file", t),
          fileSize: e.fileSize,
          prevContent: (0, n.cZ)(e.prevContent, n.po.CODE, "prev_content", t)
        };
      }
      function qi(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Ci.fl({
          path: e.path.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          deletedFile: e.deletedFile.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          fileSize: e.fileSize,
          prevContent: e.prevContent.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function Oi(e, t) {
        return {
          _privacyMode: t,
          path: (0, n.cZ)(e.path, n.po.PATH, "path", t)
        };
      }
      function Di(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Ci.n0({
          path: e.path.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function Ni(e, t) {
        return {
          _privacyMode: t,
          path: (0, n.cZ)(e.path, n.po.PATH, "path", t),
          actualType: e.actualType
        };
      }
      function Ui(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Ci.LX({
          path: e.path.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          actualType: e.actualType
        });
      }
      function Fi(e, t) {
        return {
          _privacyMode: t,
          path: (0, n.cZ)(e.path, n.po.PATH, "path", t),
          clientVisibleError: (0, n.cZ)(e.clientVisibleError, n.po.CODE, "client_visible_error", t),
          isReadonly: e.isReadonly
        };
      }
      function $i(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Ci.QG({
          path: e.path.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          clientVisibleError: e.clientVisibleError.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          isReadonly: e.isReadonly
        });
      }
      function Li(e, t) {
        return {
          _privacyMode: t,
          path: (0, n.cZ)(e.path, n.po.PATH, "path", t)
        };
      }
      function ji(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Ci.vX({
          path: e.path.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function Gi(e, t) {
        return {
          _privacyMode: t,
          path: (0, n.cZ)(e.path, n.po.PATH, "path", t),
          reason: (0, n.cZ)(e.reason, n.po.CODE, "reason", t)
        };
      }
      function zi(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Ci.iq({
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
      function Hi(e, t) {
        return {
          _privacyMode: t,
          path: (0, n.cZ)(e.path, n.po.PATH, "path", t),
          error: (0, n.cZ)(e.error, n.po.CODE, "error", t)
        };
      }
      function Wi(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Ci.GU({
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
      var Ki = r(50565);
      function Vi(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? Ti(e.args, t) : void 0,
          result: void 0 !== e.result ? Ai(e.result, t) : void 0
        };
      }
      function Yi(e, t, r) {
        return new Ki.Y({
          args: void 0 !== e.args ? Pi(e.args, t, r) : void 0,
          result: void 0 !== e.result ? Ri(e.result, t, r) : void 0
        });
      }
      var Zi = r(55525);
      function Qi(e, t) {
        return {
          _privacyMode: t,
          toolCallId: e.toolCallId,
          prUrl: e.prUrl,
          addLabels: e.addLabels.map(e => (0, n.cZ)(e, n.po.PATH, "add_labels", t)),
          removeLabels: e.removeLabels.map(e => (0, n.cZ)(e, n.po.PATH, "remove_labels", t))
        };
      }
      function Xi(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Zi.TR({
          toolCallId: e.toolCallId,
          prUrl: e.prUrl,
          addLabels: e.addLabels.map(e => e.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })),
          removeLabels: e.removeLabels.map(e => e.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }))
        });
      }
      function ea(e, t) {
        return {
          _privacyMode: t,
          result: ta(e.result, t)
        };
      }
      function ta(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: sa(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: ia(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function ra(e, t, r) {
        return new Zi.xc({
          result: na(e.result, t, r)
        });
      }
      function na(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: oa(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: aa(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function sa(e, t) {
        return {
          _privacyMode: t,
          prUrl: e.prUrl,
          prNumber: e.prNumber,
          message: (0, n.cZ)(e.message, n.po.CODE, "message", t)
        };
      }
      function oa(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Zi.dT({
          prUrl: e.prUrl,
          prNumber: e.prNumber,
          message: e.message.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function ia(e, t) {
        return {
          _privacyMode: t,
          error: (0, n.cZ)(e.error, n.po.CODE, "error", t)
        };
      }
      function aa(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Zi.M2({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function ca(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? Qi(e.args, t) : void 0,
          result: void 0 !== e.result ? ea(e.result, t) : void 0
        };
      }
      function la(e, t, r) {
        return new Zi.Kn({
          args: void 0 !== e.args ? Xi(e.args, t, r) : void 0,
          result: void 0 !== e.result ? ra(e.result, t, r) : void 0
        });
      }
      var ua = r(6450);
      function da(e, t) {
        return {
          _privacyMode: t,
          path: (0, n.cZ)(e.path, n.po.PATH, "path", t),
          streamContent: void 0 !== e.streamContent ? (0, n.cZ)(e.streamContent, n.po.CODE, "stream_content", t) : void 0
        };
      }
      function pa(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new ua.g$({
          path: e.path.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          streamContent: e.streamContent?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function ma(e, t) {
        return {
          _privacyMode: t,
          result: ha(e.result, t)
        };
      }
      function ha(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: ya(e.value, t)
            };
          case "fileNotFound":
            return {
              case: "fileNotFound",
              value: va(e.value, t)
            };
          case "readPermissionDenied":
            return {
              case: "readPermissionDenied",
              value: ba(e.value, t)
            };
          case "writePermissionDenied":
            return {
              case: "writePermissionDenied",
              value: ka(e.value, t)
            };
          case "rejected":
            return {
              case: "rejected",
              value: xa(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: Ca(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function fa(e, t, r) {
        return new ua.Kc({
          result: ga(e.result, t, r)
        });
      }
      function ga(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: wa(e.value, t, r)
            };
          case "fileNotFound":
            return {
              case: "fileNotFound",
              value: _a(e.value, t, r)
            };
          case "readPermissionDenied":
            return {
              case: "readPermissionDenied",
              value: Sa(e.value, t, r)
            };
          case "writePermissionDenied":
            return {
              case: "writePermissionDenied",
              value: Ia(e.value, t, r)
            };
          case "rejected":
            return {
              case: "rejected",
              value: Ea(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: Ta(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function ya(e, t) {
        return {
          _privacyMode: t,
          path: (0, n.cZ)(e.path, n.po.PATH, "path", t),
          linesAdded: e.linesAdded,
          linesRemoved: e.linesRemoved,
          diffString: void 0 !== e.diffString ? (0, n.cZ)(e.diffString, n.po.CODE, "diff_string", t) : void 0,
          beforeFullFileContent: void 0 !== e.beforeFullFileContent ? (0, n.cZ)(e.beforeFullFileContent, n.po.CODE, "before_full_file_content", t) : void 0,
          afterFullFileContent: (0, n.cZ)(e.afterFullFileContent, n.po.CODE, "after_full_file_content", t),
          message: void 0 !== e.message ? (0, n.cZ)(e.message, n.po.CODE, "message", t) : void 0
        };
      }
      function wa(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new ua.SG({
          path: e.path.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          linesAdded: e.linesAdded,
          linesRemoved: e.linesRemoved,
          diffString: e.diffString?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          beforeFullFileContent: e.beforeFullFileContent?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          afterFullFileContent: e.afterFullFileContent.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          message: e.message?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function va(e, t) {
        return {
          _privacyMode: t,
          path: (0, n.cZ)(e.path, n.po.PATH, "path", t)
        };
      }
      function _a(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new ua.kF({
          path: e.path.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function ba(e, t) {
        return {
          _privacyMode: t,
          path: (0, n.cZ)(e.path, n.po.PATH, "path", t)
        };
      }