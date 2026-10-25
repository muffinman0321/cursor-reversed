function Sa(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new ua.nF({
          path: e.path.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function ka(e, t) {
        return {
          _privacyMode: t,
          path: (0, n.cZ)(e.path, n.po.PATH, "path", t),
          error: (0, n.cZ)(e.error, n.po.CODE, "error", t),
          isReadonly: e.isReadonly
        };
      }
      function Ia(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new ua.uK({
          path: e.path.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          isReadonly: e.isReadonly
        });
      }
      function xa(e, t) {
        return {
          _privacyMode: t,
          path: (0, n.cZ)(e.path, n.po.PATH, "path", t),
          reason: (0, n.cZ)(e.reason, n.po.CODE, "reason", t)
        };
      }
      function Ea(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new ua.pl({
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
      function Ca(e, t) {
        return {
          _privacyMode: t,
          path: (0, n.cZ)(e.path, n.po.PATH, "path", t),
          error: (0, n.cZ)(e.error, n.po.CODE, "error", t),
          modelVisibleError: void 0 !== e.modelVisibleError ? (0, n.cZ)(e.modelVisibleError, n.po.CODE, "model_visible_error", t) : void 0
        };
      }
      function Ta(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new ua.F({
          path: e.path.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          modelVisibleError: e.modelVisibleError?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function Pa(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? da(e.args, t) : void 0,
          result: void 0 !== e.result ? ma(e.result, t) : void 0
        };
      }
      function Aa(e, t, r) {
        return new ua.T6({
          args: void 0 !== e.args ? pa(e.args, t, r) : void 0,
          result: void 0 !== e.result ? fa(e.result, t, r) : void 0
        });
      }
      function Ja(e, t) {
        return {
          _privacyMode: t,
          streamContentDelta: (0, n.cZ)(e.streamContentDelta, n.po.CODE, "stream_content_delta", t)
        };
      }
      function Ra(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new ua.fw({
          streamContentDelta: e.streamContentDelta.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      var Ba = r(21819);
      function Ma(e, t) {
        return {
          _privacyMode: t,
          bcIds: e.bcIds,
          sources: e.sources,
          statuses: e.statuses,
          includeTeamWide: e.includeTeamWide,
          includeArchived: e.includeArchived,
          limit: e.limit,
          includeTranscript: e.includeTranscript,
          activeSince: e.activeSince
        };
      }
      function qa(e, t, r) {
        return new Ba.wd({
          bcIds: e.bcIds,
          sources: e.sources,
          statuses: e.statuses,
          includeTeamWide: e.includeTeamWide,
          includeArchived: e.includeArchived,
          limit: e.limit,
          includeTranscript: e.includeTranscript,
          activeSince: e.activeSince
        });
      }
      function Oa(e, t) {
        return {
          _privacyMode: t,
          result: Da(e.result, t)
        };
      }
      function Da(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: Fa(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: La(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function Na(e, t, r) {
        return new Ba.K2({
          result: Ua(e.result, t, r)
        });
      }
      function Ua(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: $a(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: ja(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function Fa(e, t) {
        return {
          _privacyMode: t,
          summary: (0, n.cZ)(e.summary, n.po.CODE, "summary", t),
          agentCount: e.agentCount,
          writtenPaths: e.writtenPaths.map(e => (0, n.cZ)(e, n.po.PATH, "written_paths", t)),
          unavailableBcIds: e.unavailableBcIds
        };
      }
      function $a(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Ba.gD({
          summary: e.summary.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          agentCount: e.agentCount,
          writtenPaths: e.writtenPaths.map(e => e.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })),
          unavailableBcIds: e.unavailableBcIds
        });
      }
      function La(e, t) {
        return {
          _privacyMode: t,
          error: (0, n.cZ)(e.error, n.po.CODE, "error", t)
        };
      }
      function ja(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Ba.XH({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function Ga(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? Ma(e.args, t) : void 0,
          result: void 0 !== e.result ? Oa(e.result, t) : void 0
        };
      }
      function za(e, t, r) {
        return new Ba.H({
          args: void 0 !== e.args ? qa(e.args) : void 0,
          result: void 0 !== e.result ? Na(e.result, t, r) : void 0
        });
      }
      var Ha = r(31489);
      function Wa(e, t) {
        return {
          _privacyMode: t,
          url: e.url,
          toolCallId: e.toolCallId
        };
      }
      function Ka(e, t, r) {
        return new Ha.UM({
          url: e.url,
          toolCallId: e.toolCallId
        });
      }
      function Va(e, t) {
        return {
          _privacyMode: t,
          result: Ya(e.result, t)
        };
      }
      function Ya(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: Xa(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: tc(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function Za(e, t, r) {
        return new Ha.uN({
          result: Qa(e.result, t, r)
        });
      }
      function Qa(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: ec(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: rc(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function Xa(e, t) {
        return {
          _privacyMode: t,
          url: e.url,
          content: (0, n.cZ)(e.content, n.po.CODE, "content", t),
          statusCode: e.statusCode,
          contentType: e.contentType
        };
      }
      function ec(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Ha.Uk({
          url: e.url,
          content: e.content.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          statusCode: e.statusCode,
          contentType: e.contentType
        });
      }
      function tc(e, t) {
        return {
          _privacyMode: t,
          url: e.url,
          error: (0, n.cZ)(e.error, n.po.CODE, "error", t)
        };
      }
      function rc(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Ha.fk({
          url: e.url,
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      var nc = r(98320);
      function sc(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? Wa(e.args, t) : void 0,
          result: void 0 !== e.result ? Va(e.result, t) : void 0
        };
      }
      function oc(e, t, r) {
        return new nc.b({
          args: void 0 !== e.args ? Ka(e.args) : void 0,
          result: void 0 !== e.result ? Za(e.result, t, r) : void 0
        });
      }
      var ic = r(97747);
      function ac(e, t) {
        return {
          _privacyMode: t,
          description: (0, n.cZ)(e.description, n.po.CODE, "description", t),
          filePath: void 0 !== e.filePath ? (0, n.cZ)(e.filePath, n.po.PATH, "file_path", t) : void 0,
          referenceImagePaths: e.referenceImagePaths.map(e => (0, n.cZ)(e, n.po.PATH, "reference_image_paths", t)),
          aspectRatio: e.aspectRatio
        };
      }
      function cc(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new ic.u7({
          description: e.description.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          filePath: e.filePath?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          referenceImagePaths: e.referenceImagePaths.map(e => e.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })),
          aspectRatio: e.aspectRatio
        });
      }
      function lc(e, t) {
        return {
          _privacyMode: t,
          result: uc(e.result, t)
        };
      }
      function uc(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: mc(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: fc(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function dc(e, t, r) {
        return new ic.k4({
          result: pc(e.result, t, r)
        });
      }
      function pc(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: hc(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: gc(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function mc(e, t) {
        return {
          _privacyMode: t,
          filePath: (0, n.cZ)(e.filePath, n.po.PATH, "file_path", t),
          imageData: (0, n.cZ)(e.imageData, n.po.CODE, "image_data", t)
        };
      }
      function hc(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new ic.gS({
          filePath: e.filePath.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          imageData: e.imageData.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function fc(e, t) {
        return {
          _privacyMode: t,
          error: (0, n.cZ)(e.error, n.po.CODE, "error", t)
        };
      }
      function gc(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new ic.Ly({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function yc(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? ac(e.args, t) : void 0,
          result: void 0 !== e.result ? lc(e.result, t) : void 0
        };
      }
      function wc(e, t, r) {
        return new ic.r9({
          args: void 0 !== e.args ? cc(e.args, t, r) : void 0,
          result: void 0 !== e.result ? dc(e.result, t, r) : void 0
        });
      }
      function vc(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? ac(e.args, t) : void 0,
          toolCallId: e.toolCallId
        };
      }
      function _c(e, t, r) {
        return new ic.Uj({
          args: void 0 !== e.args ? cc(e.args, t, r) : void 0,
          toolCallId: e.toolCallId
        });
      }
      function bc(e, t) {
        return {
          _privacyMode: t,
          result: Sc(e.result, t)
        };
      }
      function Sc(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "approved":
            return {
              case: "approved",
              value: xc(e.value, t)
            };
          case "rejected":
            return {
              case: "rejected",
              value: Cc(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function kc(e, t, r) {
        return new ic.vW({
          result: Ic(e.result, t, r)
        });
      }
      function Ic(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "approved":
            return {
              case: "approved",
              value: Ec(e.value, t, r)
            };
          case "rejected":
            return {
              case: "rejected",
              value: Tc(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function xc(e, t) {
        return {
          _privacyMode: t,
          description: (0, n.cZ)(e.description, n.po.CODE, "description", t)
        };
      }
      function Ec(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new ic.l3({
          description: e.description.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function Cc(e, t) {
        return {
          _privacyMode: t,
          reason: (0, n.cZ)(e.reason, n.po.CODE, "reason", t)
        };
      }
      function Tc(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new ic.Uq({
          reason: e.reason.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      var Pc = r(92093);
      function Ac(e, t) {
        return {
          _privacyMode: t,
          prompt: (0, n.cZ)(e.prompt, n.po.CODE, "prompt", t),
          filePath: void 0 !== e.filePath ? (0, n.cZ)(e.filePath, n.po.PATH, "file_path", t) : void 0,
          imagePath: void 0 !== e.imagePath ? (0, n.cZ)(e.imagePath, n.po.PATH, "image_path", t) : void 0,
          referenceImagePaths: e.referenceImagePaths.map(e => (0, n.cZ)(e, n.po.PATH, "reference_image_paths", t)),
          durationSeconds: e.durationSeconds,
          aspectRatio: e.aspectRatio,
          resolution: e.resolution,
          lastFramePath: void 0 !== e.lastFramePath ? (0, n.cZ)(e.lastFramePath, n.po.PATH, "last_frame_path", t) : void 0
        };
      }
      function Jc(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Pc.sb({
          prompt: e.prompt.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          filePath: e.filePath?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          imagePath: e.imagePath?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          referenceImagePaths: e.referenceImagePaths.map(e => e.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })),
          durationSeconds: e.durationSeconds,
          aspectRatio: e.aspectRatio,
          resolution: e.resolution,
          lastFramePath: e.lastFramePath?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function Rc(e, t) {
        return {
          _privacyMode: t,
          result: Bc(e.result, t)
        };
      }
      function Bc(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: Oc(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: Nc(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function Mc(e, t, r) {
        return new Pc.gl({
          result: qc(e.result, t, r)
        });
      }
      function qc(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: Dc(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: Uc(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function Oc(e, t) {
        return {
          _privacyMode: t,
          filePath: (0, n.cZ)(e.filePath, n.po.PATH, "file_path", t),
          durationSeconds: e.durationSeconds
        };
      }
      function Dc(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Pc.e4({
          filePath: e.filePath.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          durationSeconds: e.durationSeconds
        });
      }
      function Nc(e, t) {
        return {
          _privacyMode: t,
          error: (0, n.cZ)(e.error, n.po.CODE, "error", t)
        };
      }
      function Uc(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Pc.do({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function Fc(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? Ac(e.args, t) : void 0,
          result: void 0 !== e.result ? Rc(e.result, t) : void 0
        };
      }
      function $c(e, t, r) {
        return new Pc.jm({
          args: void 0 !== e.args ? Jc(e.args, t, r) : void 0,
          result: void 0 !== e.result ? Mc(e.result, t, r) : void 0
        });
      }
      var Lc = r(62379);
      function jc(e, t) {
        return {
          _privacyMode: t,
          server: e.server,
          toolName: e.toolName,
          pattern: e.pattern,
          toolCallId: e.toolCallId
        };
      }
      function Gc(e, t, r) {
        return new Lc.VM({
          server: e.server,
          toolName: e.toolName,
          pattern: e.pattern,
          toolCallId: e.toolCallId
        });
      }
      function zc(e, t) {
        return {
          _privacyMode: t,
          result: Hc(e.result, t)
        };
      }
      function Hc(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: Vc(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: Zc(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function Wc(e, t, r) {
        return new Lc.Al({
          result: Kc(e.result, t, r)
        });
      }
      function Kc(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: Yc(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: Qc(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function Vc(e, t) {
        return {
          _privacyMode: t,
          content: (0, n.cZ)(e.content, n.po.CODE, "content", t),
          outputFilePath: void 0 !== e.outputFilePath ? (0, n.cZ)(e.outputFilePath, n.po.PATH, "output_file_path", t) : void 0
        };
      }
      function Yc(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Lc.RN({
          content: e.content.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          outputFilePath: e.outputFilePath?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function Zc(e, t) {
        return {
          _privacyMode: t,
          error: (0, n.cZ)(e.error, n.po.CODE, "error", t)
        };
      }
      function Qc(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Lc.iz({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function Xc(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? jc(e.args, t) : void 0,
          result: void 0 !== e.result ? zc(e.result, t) : void 0
        };
      }
      function el(e, t, r) {
        return new Lc.mJ({
          args: void 0 !== e.args ? Gc(e.args) : void 0,
          result: void 0 !== e.result ? Wc(e.result, t, r) : void 0
        });
      }
      var tl = r(95058);
      function rl(e, t) {
        return {
          _privacyMode: t,
          toolCallId: e.toolCallId,
          revisionId: e.revisionId,
          sectionId: void 0 !== e.sectionId ? (0, n.cZ)(e.sectionId, n.po.CODE, "section_id", t) : void 0,
          headSha: e.headSha,
          prUrl: void 0 !== e.prUrl ? (0, n.cZ)(e.prUrl, n.po.PATH, "pr_url", t) : void 0
        };
      }
      function nl(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new tl.pz({
          toolCallId: e.toolCallId,
          revisionId: e.revisionId,
          sectionId: e.sectionId?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          headSha: e.headSha,
          prUrl: e.prUrl?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function sl(e, t) {
        return {
          _privacyMode: t,
          revisions: e.revisions.map(e => function (e, t) {
            return {
              _privacyMode: t,
              revisionId: e.revisionId,
              status: e.status,
              headSha: e.headSha,
              feedback: (0, n.cZ)(e.feedback, n.po.CODE, "feedback", t),
              updatedAtMs: e.updatedAtMs,
              isCurrent: e.isCurrent,
              markdown: (0, n.cZ)(e.markdown, n.po.CODE, "markdown", t),
              source: e.source,
              prUrl: (0, n.cZ)(e.prUrl, n.po.PATH, "pr_url", t),
              editedByBcId: e.editedByBcId
            };
          }(e, t)),
          sectionId: void 0 !== e.sectionId ? (0, n.cZ)(e.sectionId, n.po.CODE, "section_id", t) : void 0
        };
      }
      function ol(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new tl.vj({
          revisions: e.revisions.map(e => function (e, t, r) {
            const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
              s = r?.enforcing;
            return new tl.R_({
              revisionId: e.revisionId,
              status: e.status,
              headSha: e.headSha,
              feedback: e.feedback.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              }),
              updatedAtMs: e.updatedAtMs,
              isCurrent: e.isCurrent,
              markdown: e.markdown.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              }),
              source: e.source,
              prUrl: e.prUrl.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              }),
              editedByBcId: e.editedByBcId
            });
          }(e, t, r)),
          sectionId: e.sectionId?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function il(e, t) {
        return {
          _privacyMode: t,
          error: (0, n.cZ)(e.error, n.po.CODE, "error", t)
        };
      }
      function al(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new tl.CA({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function cl(e, t) {
        return {
          _privacyMode: t,
          result: ll(e.result, t)
        };
      }
      function ll(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: sl(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: il(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function ul(e, t, r) {
        return new tl.Ly({
          result: dl(e.result, t, r)
        });
      }
      function dl(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: ol(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: al(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function pl(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? rl(e.args, t) : void 0,
          result: void 0 !== e.result ? cl(e.result, t) : void 0
        };
      }
      function ml(e, t, r) {
        return new tl.SQ({
          args: void 0 !== e.args ? nl(e.args, t, r) : void 0,
          result: void 0 !== e.result ? ul(e.result, t, r) : void 0
        });
      }
      var hl = r(58544);
      function fl(e, t) {
        return {
          _privacyMode: t,
          targetDirectory: void 0 !== e.targetDirectory ? (0, n.cZ)(e.targetDirectory, n.po.PATH, "target_directory", t) : void 0,
          globPattern: (0, n.cZ)(e.globPattern, n.po.PATH, "glob_pattern", t)
        };
      }
      function gl(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new hl.kt({
          targetDirectory: e.targetDirectory?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          globPattern: e.globPattern.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function yl(e, t) {
        return {
          _privacyMode: t,
          result: wl(e.result, t)
        };
      }
      function wl(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: kl(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: bl(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function vl(e, t, r) {
        return new hl.g1({
          result: _l(e.result, t, r)
        });
      }
      function _l(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: Il(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: Sl(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function bl(e, t) {
        return {
          _privacyMode: t,
          error: (0, n.cZ)(e.error, n.po.CODE, "error", t)
        };
      }
      function Sl(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new hl.NU({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function kl(e, t) {
        return {
          _privacyMode: t,
          pattern: (0, n.cZ)(e.pattern, n.po.PATH, "pattern", t),
          path: (0, n.cZ)(e.path, n.po.PATH, "path", t),
          files: e.files.map(e => (0, n.cZ)(e, n.po.PATH, "files", t)),
          totalFiles: e.totalFiles,
          clientTruncated: e.clientTruncated,
          ripgrepTruncated: e.ripgrepTruncated
        };
      }
      function Il(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new hl.wJ({
          pattern: e.pattern.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          path: e.path.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          files: e.files.map(e => e.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })),
          totalFiles: e.totalFiles,
          clientTruncated: e.clientTruncated,
          ripgrepTruncated: e.ripgrepTruncated
        });
      }
      function xl(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? fl(e.args, t) : void 0,
          result: void 0 !== e.result ? yl(e.result, t) : void 0
        };
      }
      function El(e, t, r) {
        return new hl.FM({
          args: void 0 !== e.args ? gl(e.args, t, r) : void 0,
          result: void 0 !== e.result ? vl(e.result, t, r) : void 0
        });
      }
      var Cl = r(53145);
      function Tl(e, t) {
        return {
          _privacyMode: t,
          objective: (0, n.cZ)(e.objective, n.po.CODE, "objective", t)
        };
      }
      function Pl(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Cl.L4({
          objective: e.objective.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function Al(e, t) {
        return {
          _privacyMode: t
        };
      }
      function Jl(e, t) {
        return {
          _privacyMode: t,
          error: (0, n.cZ)(e.error, n.po.CODE, "error", t)
        };
      }
      function Rl(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Cl.uQ({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function Bl(e, t) {
        return {
          _privacyMode: t,
          result: Ml(e.result, t)
        };
      }
      function Ml(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: Al(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: Jl(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function ql(e, t, r) {
        return new Cl.dl({
          result: Ol(e.result, t, r)
        });
      }
      function Ol(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: (e.value, new Cl.XV({}))
            };
          case "error":
            return {
              case: "error",
              value: Rl(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }