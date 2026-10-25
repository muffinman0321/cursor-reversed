function IN(e, t) {
        return {
          _privacyMode: t,
          blobId: e.blobId,
          data: _r(e.data, Vt.CODE, "data", t)
        };
      }
      function AN(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new ee.wN({
          blobId: e.blobId,
          data: e.data.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      function PN(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "blobId":
            return {
              case: "blobId",
              value: e.value
            };
          case "data":
            return {
              case: "data",
              value: _r(e.value, Vt.CODE, "data", t)
            };
          case "blobIdWithData":
            return {
              case: "blobIdWithData",
              value: RN(e.value, t)
            };
          case "signedUrl":
            return {
              case: "signedUrl",
              value: DN(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function MN(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "blobId":
            return {
              case: "blobId",
              value: e.value
            };
          case "data":
            return {
              case: "data",
              value: e.value.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: o
              })
            };
          case "blobIdWithData":
            return {
              case: "blobIdWithData",
              value: ON(e.value, t, r)
            };
          case "signedUrl":
            return {
              case: "signedUrl",
              value: NN(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function RN(e, t) {
        return {
          _privacyMode: t,
          blobId: e.blobId,
          data: _r(e.data, Vt.CODE, "data", t)
        };
      }
      function ON(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new ee.qf({
          blobId: e.blobId,
          data: e.data.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      function DN(e, t) {
        return {
          _privacyMode: t,
          url: br(e.url, Vt.CREDENTIALS, "url", t),
          key: e.key,
          expiresAtUnixMs: e.expiresAtUnixMs,
          refreshAfterUnixMs: e.refreshAfterUnixMs,
          conversationId: e.conversationId
        };
      }
      function NN(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new ee.tS({
          url: e.url.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          key: e.key,
          expiresAtUnixMs: e.expiresAtUnixMs,
          refreshAfterUnixMs: e.refreshAfterUnixMs,
          conversationId: e.conversationId
        });
      }
      function FN(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "data":
            return {
              case: "data",
              value: br(e.value, Vt.CODE, "data", t)
            };
          case "blobId":
            return {
              case: "blobId",
              value: e.value
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function LN(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "data":
            return {
              case: "data",
              value: e.value.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: o
              })
            };
          case "blobId":
            return {
              case: "blobId",
              value: e.value
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function UN(e, t) {
        return {
          _privacyMode: t,
          content: br(e.content, Vt.CODE, "content", t),
          fullContentLengthCharCount: e.fullContentLengthCharCount
        };
      }
      function BN(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new ee.zm({
          content: e.content.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          fullContentLengthCharCount: e.fullContentLengthCharCount
        });
      }
      function $N(e, t) {
        return {
          _privacyMode: t,
          content: br(e.content, Vt.CODE, "content", t),
          fullContentLengthCharCount: e.fullContentLengthCharCount
        };
      }
      function qN(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new ee.Dw({
          content: e.content.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          fullContentLengthCharCount: e.fullContentLengthCharCount
        });
      }
      function jN(e, t) {
        return {
          _privacyMode: t,
          pluginId: e.pluginId,
          capabilityType: e.capabilityType,
          sourcePath: br(e.sourcePath, Vt.PATH, "source_path", t),
          snapshotToken: br(e.snapshotToken, Vt.CREDENTIALS, "snapshot_token", t),
          resolvedCommitSha: e.resolvedCommitSha
        };
      }
      function JN(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new ee.iN({
          pluginId: e.pluginId,
          capabilityType: e.capabilityType,
          sourcePath: e.sourcePath.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          snapshotToken: e.snapshotToken.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          resolvedCommitSha: e.resolvedCommitSha
        });
      }
      function zN(e, t) {
        return {
          _privacyMode: t,
          recentAgents: e.recentAgents.map(e => function (e, t) {
            return {
              _privacyMode: t,
              name: e.name,
              path: br(e.path, Vt.PATH, "path", t),
              overview: void 0 !== e.overview ? br(e.overview, Vt.CODE, "overview", t) : void 0
            };
          }(e, t))
        };
      }
      function HN(e, t, r) {
        return new ee.$k({
          recentAgents: e.recentAgents.map(e => function (e, t, r) {
            const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
              o = r?.enforcing;
            return new ee.nU({
              name: e.name,
              path: e.path.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: o
              }),
              overview: e.overview?.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: o
              })
            });
          }(e, t, r))
        });
      }
      function WN(e, t) {
        return {
          _privacyMode: t,
          callFrames: e.callFrames.map(e => function (e, t) {
            return {
              _privacyMode: t,
              functionName: void 0 !== e.functionName ? br(e.functionName, Vt.CODE, "function_name", t) : void 0,
              url: e.url,
              lineNumber: e.lineNumber,
              columnNumber: e.columnNumber
            };
          }(e, t)),
          rawStackTrace: void 0 !== e.rawStackTrace ? br(e.rawStackTrace, Vt.CODE, "raw_stack_trace", t) : void 0
        };
      }
      function GN(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new ee.C8({
          callFrames: e.callFrames.map(e => function (e, t, r) {
            const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
              o = r?.enforcing;
            return new ee.A2({
              functionName: e.functionName?.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: o
              }),
              url: e.url,
              lineNumber: e.lineNumber,
              columnNumber: e.columnNumber
            });
          }(e, t, r)),
          rawStackTrace: e.rawStackTrace?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      function YN(e, t) {
        return {
          _privacyMode: t,
          filesToCommit: e.filesToCommit.map(e => br(e, Vt.PATH, "files_to_commit", t)),
          filesToExcludeFromCommit: e.filesToExcludeFromCommit.map(e => br(e, Vt.PATH, "files_to_exclude_from_commit", t)),
          shouldStageAllChanges: e.shouldStageAllChanges,
          createPrDraft: e.createPrDraft,
          filesToCommitWithStatus: e.filesToCommitWithStatus.map(e => ZN(e, t)),
          filesToExcludeFromCommitWithStatus: e.filesToExcludeFromCommitWithStatus.map(e => ZN(e, t))
        };
      }
      function VN(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new ee.SL({
          filesToCommit: e.filesToCommit.map(e => e.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })),
          filesToExcludeFromCommit: e.filesToExcludeFromCommit.map(e => e.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })),
          shouldStageAllChanges: e.shouldStageAllChanges,
          createPrDraft: e.createPrDraft,
          filesToCommitWithStatus: e.filesToCommitWithStatus.map(e => XN(e, t, r)),
          filesToExcludeFromCommitWithStatus: e.filesToExcludeFromCommitWithStatus.map(e => XN(e, t, r))
        });
      }
      function KN(e, t) {
        return {
          _privacyMode: t
        };
      }
      function ZN(e, t) {
        return {
          _privacyMode: t,
          path: br(e.path, Vt.PATH, "path", t),
          status: e.status
        };
      }
      function XN(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new ee.f2({
          path: e.path.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          status: e.status
        });
      }
      function QN(e, t) {
        return {
          _privacyMode: t,
          filesToPush: e.filesToPush.map(e => br(e, Vt.PATH, "files_to_push", t)),
          createPrDraft: e.createPrDraft
        };
      }
      function eF(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new ee.$y({
          filesToPush: e.filesToPush.map(e => e.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })),
          createPrDraft: e.createPrDraft
        });
      }
      function tF(e, t) {
        return {
          _privacyMode: t,
          baseBranch: e.baseBranch,
          prUrl: e.prUrl
        };
      }
      function rF(e, t) {
        return {
          _privacyMode: t,
          baseBranch: e.baseBranch
        };
      }
      function nF(e, t, r) {
        return new ee.nD({
          baseBranch: e.baseBranch
        });
      }
      function oF(e, t) {
        return {
          _privacyMode: t,
          baseBranch: e.baseBranch
        };
      }
      function sF(e, t, r) {
        return new ee.Kn({
          baseBranch: e.baseBranch
        });
      }
      function iF(e, t) {
        return {
          _privacyMode: t,
          remoteBranch: e.remoteBranch
        };
      }
      function aF(e, t, r) {
        return new ee._A({
          remoteBranch: e.remoteBranch
        });
      }
      function lF(e, t) {
        return {
          _privacyMode: t,
          branchContext: void 0 !== e.branchContext ? pF(e.branchContext, t) : void 0,
          pathToTemplateFile: void 0 !== e.pathToTemplateFile ? br(e.pathToTemplateFile, Vt.PATH, "path_to_template_file", t) : void 0,
          pathToTemplateDir: void 0 !== e.pathToTemplateDir ? br(e.pathToTemplateDir, Vt.PATH, "path_to_template_dir", t) : void 0,
          params: cF(e.params, t)
        };
      }
      function cF(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "commitParams":
            return {
              case: "commitParams",
              value: YN(e.value, t)
            };
          case "commitAndPushParams":
            return {
              case: "commitAndPushParams",
              value: YN(e.value, t)
            };
          case "pushParams":
            return {
              case: "pushParams",
              value: QN(e.value, t)
            };
          case "createPrParams":
            return {
              case: "createPrParams",
              value: QN(e.value, t)
            };
          case "createPrWithChangesParams":
            return {
              case: "createPrWithChangesParams",
              value: YN(e.value, t)
            };
          case "fixMergeConflictsParams":
            return {
              case: "fixMergeConflictsParams",
              value: tF(e.value, t)
            };
          case "babysitPrInCloudParams":
            return {
              case: "babysitPrInCloudParams",
              value: rF(e.value, t)
            };
          case "applyLocallyParams":
            return {
              case: "applyLocallyParams",
              value: iF(e.value, t)
            };
          case "checkoutBranchParams":
            return {
              case: "checkoutBranchParams",
              value: iF(e.value, t)
            };
          case "createBranchAndCommitParams":
            return {
              case: "createBranchAndCommitParams",
              value: YN(e.value, t)
            };
          case "createBranchCommitAndPushParams":
            return {
              case: "createBranchCommitAndPushParams",
              value: YN(e.value, t)
            };
          case "updateBranchParams":
            return {
              case: "updateBranchParams",
              value: oF(e.value, t)
            };
          case "createBranchParams":
            return {
              case: "createBranchParams",
              value: KN(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function uF(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new ee.Lv({
          branchContext: void 0 !== e.branchContext ? hF(e.branchContext, t, r) : void 0,
          pathToTemplateFile: e.pathToTemplateFile?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          pathToTemplateDir: e.pathToTemplateDir?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          params: dF(e.params, t, r)
        });
      }
      function dF(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "commitParams":
            return {
              case: "commitParams",
              value: VN(e.value, t, r)
            };
          case "commitAndPushParams":
            return {
              case: "commitAndPushParams",
              value: VN(e.value, t, r)
            };
          case "pushParams":
            return {
              case: "pushParams",
              value: eF(e.value, t, r)
            };
          case "createPrParams":
            return {
              case: "createPrParams",
              value: eF(e.value, t, r)
            };
          case "createPrWithChangesParams":
            return {
              case: "createPrWithChangesParams",
              value: VN(e.value, t, r)
            };
          case "fixMergeConflictsParams":
            return {
              case: "fixMergeConflictsParams",
              value: (n = e.value, new ee.F_({
                baseBranch: n.baseBranch,
                prUrl: n.prUrl
              }))
            };
          case "babysitPrInCloudParams":
            return {
              case: "babysitPrInCloudParams",
              value: nF(e.value)
            };
          case "applyLocallyParams":
            return {
              case: "applyLocallyParams",
              value: aF(e.value)
            };
          case "checkoutBranchParams":
            return {
              case: "checkoutBranchParams",
              value: aF(e.value)
            };
          case "createBranchAndCommitParams":
            return {
              case: "createBranchAndCommitParams",
              value: VN(e.value, t, r)
            };
          case "createBranchCommitAndPushParams":
            return {
              case: "createBranchCommitAndPushParams",
              value: VN(e.value, t, r)
            };
          case "updateBranchParams":
            return {
              case: "updateBranchParams",
              value: sF(e.value)
            };
          case "createBranchParams":
            return {
              case: "createBranchParams",
              value: (e.value, new ee.$K({}))
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
        var n;
      }
      function pF(e, t) {
        return {
          _privacyMode: t,
          currentBranch: e.currentBranch,
          baseBranch: e.baseBranch,
          agentBranchPrefix: e.agentBranchPrefix
        };
      }
      function hF(e, t, r) {
        return new ee.HE({
          currentBranch: e.currentBranch,
          baseBranch: e.baseBranch,
          agentBranchPrefix: e.agentBranchPrefix
        });
      }
      function mF(e, t) {
        return {
          _privacyMode: t,
          selectedImages: e.selectedImages.map(e => function (e, t) {
            return {
              _privacyMode: t,
              uuid: e.uuid,
              path: br(e.path, Vt.PATH, "path", t),
              dimension: void 0 !== e.dimension ? SN(e.dimension, t) : void 0,
              mimeType: e.mimeType,
              dataOrBlobId: vN(e.dataOrBlobId, t)
            };
          }(e, t)),
          invocationContext: void 0 !== e.invocationContext ? gF(e.invocationContext, t) : void 0,
          extraContext: e.extraContext.map(e => br(e, Vt.CODE, "extra_context", t)),
          extraContextEntries: e.extraContextEntries.map(e => function (e, t) {
            return {
              _privacyMode: t,
              dataOrBlobId: FN(e.dataOrBlobId, t)
            };
          }(e, t)),
          files: e.files.map(e => function (e, t) {
            return {
              _privacyMode: t,
              content: br(e.content, Vt.CODE, "content", t),
              path: br(e.path, Vt.PATH, "path", t),
              relativePath: void 0 !== e.relativePath ? br(e.relativePath, Vt.PATH, "relative_path", t) : void 0
            };
          }(e, t)),
          codeSelections: e.codeSelections.map(e => function (e, t) {
            return {
              _privacyMode: t,
              content: br(e.content, Vt.CODE, "content", t),
              path: br(e.path, Vt.PATH, "path", t),
              relativePath: void 0 !== e.relativePath ? br(e.relativePath, Vt.PATH, "relative_path", t) : void 0,
              range: void 0 !== e.range ? Bf(e.range, t) : void 0
            };
          }(e, t)),
          terminals: e.terminals.map(e => function (e, t) {
            return {
              _privacyMode: t,
              content: br(e.content, Vt.CODE, "content", t),
              title: void 0 !== e.title ? br(e.title, Vt.CODE, "title", t) : void 0,
              path: void 0 !== e.path ? br(e.path, Vt.PATH, "path", t) : void 0
            };
          }(e, t)),
          terminalSelections: e.terminalSelections.map(e => function (e, t) {
            return {
              _privacyMode: t,
              content: br(e.content, Vt.CODE, "content", t),
              title: void 0 !== e.title ? br(e.title, Vt.CODE, "title", t) : void 0,
              path: void 0 !== e.path ? br(e.path, Vt.PATH, "path", t) : void 0,
              range: void 0 !== e.range ? Bf(e.range, t) : void 0
            };
          }(e, t)),
          folders: e.folders.map(e => function (e, t) {
            return {
              _privacyMode: t,
              path: br(e.path, Vt.PATH, "path", t),
              relativePath: void 0 !== e.relativePath ? br(e.relativePath, Vt.PATH, "relative_path", t) : void 0,
              directoryTree: void 0 !== e.directoryTree ? rC(e.directoryTree, t) : void 0
            };
          }(e, t)),
          externalLinks: e.externalLinks.map(e => function (e, t) {
            return {
              _privacyMode: t,
              url: e.url,
              uuid: e.uuid,
              pdfContent: void 0 !== e.pdfContent ? br(e.pdfContent, Vt.CODE, "pdf_content", t) : void 0,
              isPdf: e.isPdf,
              filename: void 0 !== e.filename ? br(e.filename, Vt.PATH, "filename", t) : void 0,
              blobId: e.blobId
            };
          }(e, t)),
          cursorRules: e.cursorRules.map(e => function (e, t) {
            return {
              _privacyMode: t,
              rule: void 0 !== e.rule ? QM(e.rule, t) : void 0
            };
          }(e, t)),
          gitDiff: void 0 !== e.gitDiff ? UN(e.gitDiff, t) : void 0,
          gitDiffFromBranchToMain: void 0 !== e.gitDiffFromBranchToMain ? $N(e.gitDiffFromBranchToMain, t) : void 0,
          cursorCommands: e.cursorCommands.map(e => function (e, t) {
            return {
              _privacyMode: t,
              name: e.name,
              content: br(e.content, Vt.CODE, "content", t),
              pluginCapability: void 0 !== e.pluginCapability ? jN(e.pluginCapability, t) : void 0,
              fullPath: void 0 !== e.fullPath ? br(e.fullPath, Vt.PATH, "full_path", t) : void 0,
              displayName: e.displayName
            };
          }(e, t)),
          documentations: e.documentations.map(e => function (e, t) {
            return {
              _privacyMode: t,
              docId: e.docId,
              name: e.name
            };
          }(e, t)),
          uiElements: e.uiElements.map(e => function (e, t) {
            return {
              _privacyMode: t,
              element: br(e.element, Vt.CODE, "element", t),
              xpath: br(e.xpath, Vt.CODE, "xpath", t),
              textContent: br(e.textContent, Vt.CODE, "text_content", t),
              extra: br(e.extra, Vt.CODE, "extra", t),
              component: void 0 !== e.component ? br(e.component, Vt.CODE, "component", t) : void 0,
              componentPropsJson: void 0 !== e.componentPropsJson ? br(e.componentPropsJson, Vt.CODE, "component_props_json", t) : void 0
            };
          }(e, t)),
          consoleLogs: e.consoleLogs.map(e => function (e, t) {
            return {
              _privacyMode: t,
              message: br(e.message, Vt.CODE, "message", t),
              timestamp: e.timestamp,
              level: e.level,
              clientName: e.clientName,
              sessionId: e.sessionId,
              stackTrace: void 0 !== e.stackTrace ? WN(e.stackTrace, t) : void 0,
              objectDataJson: void 0 !== e.objectDataJson ? br(e.objectDataJson, Vt.CODE, "object_data_json", t) : void 0
            };
          }(e, t)),
          gitCommits: e.gitCommits.map(e => function (e, t) {
            return {
              _privacyMode: t,
              sha: e.sha,
              message: br(e.message, Vt.CODE, "message", t),
              description: void 0 !== e.description ? br(e.description, Vt.CODE, "description", t) : void 0,
              diff: br(e.diff, Vt.CODE, "diff", t)
            };
          }(e, t)),
          pastChats: e.pastChats.map(e => function (e, t) {
            return {
              _privacyMode: t,
              agentId: e.agentId,
              name: e.name
            };
          }(e, t)),
          gitPrDiffSelections: e.gitPrDiffSelections.map(e => function (e, t) {
            return {
              _privacyMode: t,
              prUrl: e.prUrl,
              filePath: br(e.filePath, Vt.PATH, "file_path", t),
              startLine: e.startLine,
              endLine: e.endLine,
              diffContent: void 0 !== e.diffContent ? br(e.diffContent, Vt.CODE, "diff_content", t) : void 0,
              blobId: e.blobId
            };
          }(e, t)),
          selectedPullRequests: e.selectedPullRequests.map(e => function (e, t) {
            return {
              _privacyMode: t,
              number: e.number,
              url: e.url,
              title: void 0 !== e.title ? br(e.title, Vt.CODE, "title", t) : void 0,
              folderPath: br(e.folderPath, Vt.PATH, "folder_path", t),
              summaryJson: void 0 !== e.summaryJson ? br(e.summaryJson, Vt.CODE, "summary_json", t) : void 0,
              description: void 0 !== e.description ? br(e.description, Vt.CODE, "description", t) : void 0,
              blobId: e.blobId
            };
          }(e, t)),
          selectedSubagents: e.selectedSubagents.map(e => function (e, t) {
            return {
              _privacyMode: t,
              name: e.name
            };
          }(e, t)),
          selectedVideos: e.selectedVideos.map(e => function (e, t) {
            return {
              _privacyMode: t,
              uuid: e.uuid,
              path: br(e.path, Vt.PATH, "path", t),
              fps: e.fps,
              mimeType: e.mimeType,
              filename: br(e.filename, Vt.PATH, "filename", t),
              materializeToFilesystem: e.materializeToFilesystem,
              dataOrBlobId: PN(e.dataOrBlobId, t)
            };
          }(e, t)),
          selectedBrowsers: e.selectedBrowsers.map(e => function (e, t) {
            return {
              _privacyMode: t,
              browserId: e.browserId,
              url: e.url,
              pageTitle: void 0 !== e.pageTitle ? br(e.pageTitle, Vt.CODE, "page_title", t) : void 0
            };
          }(e, t)),
          selectedDocuments: e.selectedDocuments.map(e => function (e, t) {
            return {
              _privacyMode: t,
              uuid: e.uuid,
              filename: br(e.filename, Vt.PATH, "filename", t),
              mimeType: e.mimeType,
              path: br(e.path, Vt.PATH, "path", t),
              dataOrBlobId: EN(e.dataOrBlobId, t)
            };
          }(e, t)),
          selectedSkills: e.selectedSkills.map(e => QO(e, t)),
          recentAgentsContext: void 0 !== e.recentAgentsContext ? zN(e.recentAgentsContext, t) : void 0,
          selectedAgenticGitAction: void 0 !== e.selectedAgenticGitAction ? lF(e.selectedAgenticGitAction, t) : void 0
        };
      }