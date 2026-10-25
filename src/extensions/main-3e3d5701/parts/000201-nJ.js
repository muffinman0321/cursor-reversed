function nJ(e, t) {
        return {
          _privacyMode: t,
          blobId: e.blobId,
          data: St(e.data, Ye.CODE, "data", t)
        };
      }
      function sJ(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new WM.wN({
          blobId: e.blobId,
          data: e.data.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function oJ(e, t) {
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
              value: St(e.value, Ye.CODE, "data", t)
            };
          case "blobIdWithData":
            return {
              case: "blobIdWithData",
              value: aJ(e.value, t)
            };
          case "signedUrl":
            return {
              case: "signedUrl",
              value: lJ(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function iJ(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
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
                enforcing: s
              })
            };
          case "blobIdWithData":
            return {
              case: "blobIdWithData",
              value: cJ(e.value, t, r)
            };
          case "signedUrl":
            return {
              case: "signedUrl",
              value: uJ(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function aJ(e, t) {
        return {
          _privacyMode: t,
          blobId: e.blobId,
          data: St(e.data, Ye.CODE, "data", t)
        };
      }
      function cJ(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new WM.qf({
          blobId: e.blobId,
          data: e.data.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function lJ(e, t) {
        return {
          _privacyMode: t,
          url: bt(e.url, Ye.CREDENTIALS, "url", t),
          key: e.key,
          expiresAtUnixMs: e.expiresAtUnixMs,
          refreshAfterUnixMs: e.refreshAfterUnixMs,
          conversationId: e.conversationId
        };
      }
      function uJ(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new WM.tS({
          url: e.url.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          key: e.key,
          expiresAtUnixMs: e.expiresAtUnixMs,
          refreshAfterUnixMs: e.refreshAfterUnixMs,
          conversationId: e.conversationId
        });
      }
      function dJ(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "data":
            return {
              case: "data",
              value: bt(e.value, Ye.CODE, "data", t)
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
      function pJ(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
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
                enforcing: s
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
      function mJ(e, t) {
        return {
          _privacyMode: t,
          content: bt(e.content, Ye.CODE, "content", t),
          fullContentLengthCharCount: e.fullContentLengthCharCount
        };
      }
      function hJ(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new WM.zm({
          content: e.content.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          fullContentLengthCharCount: e.fullContentLengthCharCount
        });
      }
      function fJ(e, t) {
        return {
          _privacyMode: t,
          content: bt(e.content, Ye.CODE, "content", t),
          fullContentLengthCharCount: e.fullContentLengthCharCount
        };
      }
      function gJ(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new WM.Dw({
          content: e.content.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          fullContentLengthCharCount: e.fullContentLengthCharCount
        });
      }
      function yJ(e, t) {
        return {
          _privacyMode: t,
          pluginId: e.pluginId,
          capabilityType: e.capabilityType,
          sourcePath: bt(e.sourcePath, Ye.PATH, "source_path", t),
          snapshotToken: bt(e.snapshotToken, Ye.CREDENTIALS, "snapshot_token", t),
          resolvedCommitSha: e.resolvedCommitSha
        };
      }
      function wJ(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new WM.iN({
          pluginId: e.pluginId,
          capabilityType: e.capabilityType,
          sourcePath: e.sourcePath.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          snapshotToken: e.snapshotToken.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          resolvedCommitSha: e.resolvedCommitSha
        });
      }
      function vJ(e, t) {
        return {
          _privacyMode: t,
          recentAgents: e.recentAgents.map(e => function (e, t) {
            return {
              _privacyMode: t,
              name: e.name,
              path: bt(e.path, Ye.PATH, "path", t),
              overview: void 0 !== e.overview ? bt(e.overview, Ye.CODE, "overview", t) : void 0
            };
          }(e, t))
        };
      }
      function _J(e, t, r) {
        return new WM.$k({
          recentAgents: e.recentAgents.map(e => function (e, t, r) {
            const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
              s = r?.enforcing;
            return new WM.nU({
              name: e.name,
              path: e.path.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              }),
              overview: e.overview?.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              })
            });
          }(e, t, r))
        });
      }
      function bJ(e, t) {
        return {
          _privacyMode: t,
          callFrames: e.callFrames.map(e => function (e, t) {
            return {
              _privacyMode: t,
              functionName: void 0 !== e.functionName ? bt(e.functionName, Ye.CODE, "function_name", t) : void 0,
              url: e.url,
              lineNumber: e.lineNumber,
              columnNumber: e.columnNumber
            };
          }(e, t)),
          rawStackTrace: void 0 !== e.rawStackTrace ? bt(e.rawStackTrace, Ye.CODE, "raw_stack_trace", t) : void 0
        };
      }
      function SJ(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new WM.C8({
          callFrames: e.callFrames.map(e => function (e, t, r) {
            const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
              s = r?.enforcing;
            return new WM.A2({
              functionName: e.functionName?.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              }),
              url: e.url,
              lineNumber: e.lineNumber,
              columnNumber: e.columnNumber
            });
          }(e, t, r)),
          rawStackTrace: e.rawStackTrace?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function kJ(e, t) {
        return {
          _privacyMode: t,
          filesToCommit: e.filesToCommit.map(e => bt(e, Ye.PATH, "files_to_commit", t)),
          filesToExcludeFromCommit: e.filesToExcludeFromCommit.map(e => bt(e, Ye.PATH, "files_to_exclude_from_commit", t)),
          shouldStageAllChanges: e.shouldStageAllChanges,
          createPrDraft: e.createPrDraft,
          filesToCommitWithStatus: e.filesToCommitWithStatus.map(e => IJ(e, t)),
          filesToExcludeFromCommitWithStatus: e.filesToExcludeFromCommitWithStatus.map(e => IJ(e, t))
        };
      }
      function xJ(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new WM.SL({
          filesToCommit: e.filesToCommit.map(e => e.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })),
          filesToExcludeFromCommit: e.filesToExcludeFromCommit.map(e => e.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })),
          shouldStageAllChanges: e.shouldStageAllChanges,
          createPrDraft: e.createPrDraft,
          filesToCommitWithStatus: e.filesToCommitWithStatus.map(e => TJ(e, t, r)),
          filesToExcludeFromCommitWithStatus: e.filesToExcludeFromCommitWithStatus.map(e => TJ(e, t, r))
        });
      }
      function EJ(e, t) {
        return {
          _privacyMode: t
        };
      }
      function IJ(e, t) {
        return {
          _privacyMode: t,
          path: bt(e.path, Ye.PATH, "path", t),
          status: e.status
        };
      }
      function TJ(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new WM.f2({
          path: e.path.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          status: e.status
        });
      }
      function CJ(e, t) {
        return {
          _privacyMode: t,
          filesToPush: e.filesToPush.map(e => bt(e, Ye.PATH, "files_to_push", t)),
          createPrDraft: e.createPrDraft
        };
      }
      function PJ(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new WM.$y({
          filesToPush: e.filesToPush.map(e => e.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })),
          createPrDraft: e.createPrDraft
        });
      }
      function AJ(e, t) {
        return {
          _privacyMode: t,
          baseBranch: e.baseBranch,
          prUrl: e.prUrl
        };
      }
      function RJ(e, t) {
        return {
          _privacyMode: t,
          baseBranch: e.baseBranch
        };
      }
      function MJ(e, t, r) {
        return new WM.nD({
          baseBranch: e.baseBranch
        });
      }
      function JJ(e, t) {
        return {
          _privacyMode: t,
          baseBranch: e.baseBranch
        };
      }
      function OJ(e, t, r) {
        return new WM.Kn({
          baseBranch: e.baseBranch
        });
      }
      function BJ(e, t) {
        return {
          _privacyMode: t,
          remoteBranch: e.remoteBranch
        };
      }
      function DJ(e, t, r) {
        return new WM._A({
          remoteBranch: e.remoteBranch
        });
      }
      function qJ(e, t) {
        return {
          _privacyMode: t,
          branchContext: void 0 !== e.branchContext ? LJ(e.branchContext, t) : void 0,
          pathToTemplateFile: void 0 !== e.pathToTemplateFile ? bt(e.pathToTemplateFile, Ye.PATH, "path_to_template_file", t) : void 0,
          pathToTemplateDir: void 0 !== e.pathToTemplateDir ? bt(e.pathToTemplateDir, Ye.PATH, "path_to_template_dir", t) : void 0,
          params: NJ(e.params, t)
        };
      }
      function NJ(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "commitParams":
            return {
              case: "commitParams",
              value: kJ(e.value, t)
            };
          case "commitAndPushParams":
            return {
              case: "commitAndPushParams",
              value: kJ(e.value, t)
            };
          case "pushParams":
            return {
              case: "pushParams",
              value: CJ(e.value, t)
            };
          case "createPrParams":
            return {
              case: "createPrParams",
              value: CJ(e.value, t)
            };
          case "createPrWithChangesParams":
            return {
              case: "createPrWithChangesParams",
              value: kJ(e.value, t)
            };
          case "fixMergeConflictsParams":
            return {
              case: "fixMergeConflictsParams",
              value: AJ(e.value, t)
            };
          case "babysitPrInCloudParams":
            return {
              case: "babysitPrInCloudParams",
              value: RJ(e.value, t)
            };
          case "applyLocallyParams":
            return {
              case: "applyLocallyParams",
              value: BJ(e.value, t)
            };
          case "checkoutBranchParams":
            return {
              case: "checkoutBranchParams",
              value: BJ(e.value, t)
            };
          case "createBranchAndCommitParams":
            return {
              case: "createBranchAndCommitParams",
              value: kJ(e.value, t)
            };
          case "createBranchCommitAndPushParams":
            return {
              case: "createBranchCommitAndPushParams",
              value: kJ(e.value, t)
            };
          case "updateBranchParams":
            return {
              case: "updateBranchParams",
              value: JJ(e.value, t)
            };
          case "createBranchParams":
            return {
              case: "createBranchParams",
              value: EJ(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function FJ(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new WM.Lv({
          branchContext: void 0 !== e.branchContext ? $J(e.branchContext, t, r) : void 0,
          pathToTemplateFile: e.pathToTemplateFile?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          pathToTemplateDir: e.pathToTemplateDir?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          params: UJ(e.params, t, r)
        });
      }
      function UJ(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "commitParams":
            return {
              case: "commitParams",
              value: xJ(e.value, t, r)
            };
          case "commitAndPushParams":
            return {
              case: "commitAndPushParams",
              value: xJ(e.value, t, r)
            };
          case "pushParams":
            return {
              case: "pushParams",
              value: PJ(e.value, t, r)
            };
          case "createPrParams":
            return {
              case: "createPrParams",
              value: PJ(e.value, t, r)
            };
          case "createPrWithChangesParams":
            return {
              case: "createPrWithChangesParams",
              value: xJ(e.value, t, r)
            };
          case "fixMergeConflictsParams":
            return {
              case: "fixMergeConflictsParams",
              value: (n = e.value, new WM.F_({
                baseBranch: n.baseBranch,
                prUrl: n.prUrl
              }))
            };
          case "babysitPrInCloudParams":
            return {
              case: "babysitPrInCloudParams",
              value: MJ(e.value)
            };
          case "applyLocallyParams":
            return {
              case: "applyLocallyParams",
              value: DJ(e.value)
            };
          case "checkoutBranchParams":
            return {
              case: "checkoutBranchParams",
              value: DJ(e.value)
            };
          case "createBranchAndCommitParams":
            return {
              case: "createBranchAndCommitParams",
              value: xJ(e.value, t, r)
            };
          case "createBranchCommitAndPushParams":
            return {
              case: "createBranchCommitAndPushParams",
              value: xJ(e.value, t, r)
            };
          case "updateBranchParams":
            return {
              case: "updateBranchParams",
              value: OJ(e.value)
            };
          case "createBranchParams":
            return {
              case: "createBranchParams",
              value: (e.value, new WM.$K({}))
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
        var n;
      }
      function LJ(e, t) {
        return {
          _privacyMode: t,
          currentBranch: e.currentBranch,
          baseBranch: e.baseBranch,
          agentBranchPrefix: e.agentBranchPrefix
        };
      }
      function $J(e, t, r) {
        return new WM.HE({
          currentBranch: e.currentBranch,
          baseBranch: e.baseBranch,
          agentBranchPrefix: e.agentBranchPrefix
        });
      }
      function jJ(e, t) {
        return {
          _privacyMode: t,
          selectedImages: e.selectedImages.map(e => function (e, t) {
            return {
              _privacyMode: t,
              uuid: e.uuid,
              path: bt(e.path, Ye.PATH, "path", t),
              dimension: void 0 !== e.dimension ? QM(e.dimension, t) : void 0,
              mimeType: e.mimeType,
              dataOrBlobId: HM(e.dataOrBlobId, t)
            };
          }(e, t)),
          invocationContext: void 0 !== e.invocationContext ? zJ(e.invocationContext, t) : void 0,
          extraContext: e.extraContext.map(e => bt(e, Ye.CODE, "extra_context", t)),
          extraContextEntries: e.extraContextEntries.map(e => function (e, t) {
            return {
              _privacyMode: t,
              dataOrBlobId: dJ(e.dataOrBlobId, t)
            };
          }(e, t)),
          files: e.files.map(e => function (e, t) {
            return {
              _privacyMode: t,
              content: bt(e.content, Ye.CODE, "content", t),
              path: bt(e.path, Ye.PATH, "path", t),
              relativePath: void 0 !== e.relativePath ? bt(e.relativePath, Ye.PATH, "relative_path", t) : void 0
            };
          }(e, t)),
          codeSelections: e.codeSelections.map(e => function (e, t) {
            return {
              _privacyMode: t,
              content: bt(e.content, Ye.CODE, "content", t),
              path: bt(e.path, Ye.PATH, "path", t),
              relativePath: void 0 !== e.relativePath ? bt(e.relativePath, Ye.PATH, "relative_path", t) : void 0,
              range: void 0 !== e.range ? rm(e.range, t) : void 0
            };
          }(e, t)),
          terminals: e.terminals.map(e => function (e, t) {
            return {
              _privacyMode: t,
              content: bt(e.content, Ye.CODE, "content", t),
              title: void 0 !== e.title ? bt(e.title, Ye.CODE, "title", t) : void 0,
              path: void 0 !== e.path ? bt(e.path, Ye.PATH, "path", t) : void 0
            };
          }(e, t)),
          terminalSelections: e.terminalSelections.map(e => function (e, t) {
            return {
              _privacyMode: t,
              content: bt(e.content, Ye.CODE, "content", t),
              title: void 0 !== e.title ? bt(e.title, Ye.CODE, "title", t) : void 0,
              path: void 0 !== e.path ? bt(e.path, Ye.PATH, "path", t) : void 0,
              range: void 0 !== e.range ? rm(e.range, t) : void 0
            };
          }(e, t)),
          folders: e.folders.map(e => function (e, t) {
            return {
              _privacyMode: t,
              path: bt(e.path, Ye.PATH, "path", t),
              relativePath: void 0 !== e.relativePath ? bt(e.relativePath, Ye.PATH, "relative_path", t) : void 0,
              directoryTree: void 0 !== e.directoryTree ? Ex(e.directoryTree, t) : void 0
            };
          }(e, t)),
          externalLinks: e.externalLinks.map(e => function (e, t) {
            return {
              _privacyMode: t,
              url: e.url,
              uuid: e.uuid,
              pdfContent: void 0 !== e.pdfContent ? bt(e.pdfContent, Ye.CODE, "pdf_content", t) : void 0,
              isPdf: e.isPdf,
              filename: void 0 !== e.filename ? bt(e.filename, Ye.PATH, "filename", t) : void 0,
              blobId: e.blobId
            };
          }(e, t)),
          cursorRules: e.cursorRules.map(e => function (e, t) {
            return {
              _privacyMode: t,
              rule: void 0 !== e.rule ? kP(e.rule, t) : void 0
            };
          }(e, t)),
          gitDiff: void 0 !== e.gitDiff ? mJ(e.gitDiff, t) : void 0,
          gitDiffFromBranchToMain: void 0 !== e.gitDiffFromBranchToMain ? fJ(e.gitDiffFromBranchToMain, t) : void 0,
          cursorCommands: e.cursorCommands.map(e => function (e, t) {
            return {
              _privacyMode: t,
              name: e.name,
              content: bt(e.content, Ye.CODE, "content", t),
              pluginCapability: void 0 !== e.pluginCapability ? yJ(e.pluginCapability, t) : void 0,
              fullPath: void 0 !== e.fullPath ? bt(e.fullPath, Ye.PATH, "full_path", t) : void 0,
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
              element: bt(e.element, Ye.CODE, "element", t),
              xpath: bt(e.xpath, Ye.CODE, "xpath", t),
              textContent: bt(e.textContent, Ye.CODE, "text_content", t),
              extra: bt(e.extra, Ye.CODE, "extra", t),
              component: void 0 !== e.component ? bt(e.component, Ye.CODE, "component", t) : void 0,
              componentPropsJson: void 0 !== e.componentPropsJson ? bt(e.componentPropsJson, Ye.CODE, "component_props_json", t) : void 0
            };
          }(e, t)),
          consoleLogs: e.consoleLogs.map(e => function (e, t) {
            return {
              _privacyMode: t,
              message: bt(e.message, Ye.CODE, "message", t),
              timestamp: e.timestamp,
              level: e.level,
              clientName: e.clientName,
              sessionId: e.sessionId,
              stackTrace: void 0 !== e.stackTrace ? bJ(e.stackTrace, t) : void 0,
              objectDataJson: void 0 !== e.objectDataJson ? bt(e.objectDataJson, Ye.CODE, "object_data_json", t) : void 0
            };
          }(e, t)),
          gitCommits: e.gitCommits.map(e => function (e, t) {
            return {
              _privacyMode: t,
              sha: e.sha,
              message: bt(e.message, Ye.CODE, "message", t),
              description: void 0 !== e.description ? bt(e.description, Ye.CODE, "description", t) : void 0,
              diff: bt(e.diff, Ye.CODE, "diff", t)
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
              filePath: bt(e.filePath, Ye.PATH, "file_path", t),
              startLine: e.startLine,
              endLine: e.endLine,
              diffContent: void 0 !== e.diffContent ? bt(e.diffContent, Ye.CODE, "diff_content", t) : void 0,
              blobId: e.blobId
            };
          }(e, t)),
          selectedPullRequests: e.selectedPullRequests.map(e => function (e, t) {
            return {
              _privacyMode: t,
              number: e.number,
              url: e.url,
              title: void 0 !== e.title ? bt(e.title, Ye.CODE, "title", t) : void 0,
              folderPath: bt(e.folderPath, Ye.PATH, "folder_path", t),
              summaryJson: void 0 !== e.summaryJson ? bt(e.summaryJson, Ye.CODE, "summary_json", t) : void 0,
              description: void 0 !== e.description ? bt(e.description, Ye.CODE, "description", t) : void 0,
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
              path: bt(e.path, Ye.PATH, "path", t),
              fps: e.fps,
              mimeType: e.mimeType,
              filename: bt(e.filename, Ye.PATH, "filename", t),
              materializeToFilesystem: e.materializeToFilesystem,
              dataOrBlobId: oJ(e.dataOrBlobId, t)
            };
          }(e, t)),
          selectedBrowsers: e.selectedBrowsers.map(e => function (e, t) {
            return {
              _privacyMode: t,
              browserId: e.browserId,
              url: e.url,
              pageTitle: void 0 !== e.pageTitle ? bt(e.pageTitle, Ye.CODE, "page_title", t) : void 0
            };
          }(e, t)),
          selectedDocuments: e.selectedDocuments.map(e => function (e, t) {
            return {
              _privacyMode: t,
              uuid: e.uuid,
              filename: bt(e.filename, Ye.PATH, "filename", t),
              mimeType: e.mimeType,
              path: bt(e.path, Ye.PATH, "path", t),
              dataOrBlobId: tJ(e.dataOrBlobId, t)
            };
          }(e, t)),
          selectedSkills: e.selectedSkills.map(e => ER(e, t)),
          recentAgentsContext: void 0 !== e.recentAgentsContext ? vJ(e.recentAgentsContext, t) : void 0,
          selectedAgenticGitAction: void 0 !== e.selectedAgenticGitAction ? qJ(e.selectedAgenticGitAction, t) : void 0
        };
      }