function GJ(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new WM.xv({
          selectedImages: e.selectedImages.map(e => function (e, t, r) {
            const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
              s = r?.enforcing;
            return new WM.d({
              uuid: e.uuid,
              path: e.path.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              }),
              dimension: void 0 !== e.dimension ? XM(e.dimension) : void 0,
              mimeType: e.mimeType,
              dataOrBlobId: KM(e.dataOrBlobId, t, r)
            });
          }(e, t, r)),
          invocationContext: void 0 !== e.invocationContext ? HJ(e.invocationContext, t, r) : void 0,
          extraContext: e.extraContext.map(e => e.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })),
          extraContextEntries: e.extraContextEntries.map(e => function (e, t, r) {
            return new WM.o1({
              dataOrBlobId: pJ(e.dataOrBlobId, t, r)
            });
          }(e, t, r)),
          files: e.files.map(e => function (e, t, r) {
            const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
              s = r?.enforcing;
            return new WM.OL({
              content: e.content.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              }),
              path: e.path.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              }),
              relativePath: e.relativePath?.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              })
            });
          }(e, t, r)),
          codeSelections: e.codeSelections.map(e => function (e, t, r) {
            const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
              s = r?.enforcing;
            return new WM.Pd({
              content: e.content.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              }),
              path: e.path.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              }),
              relativePath: e.relativePath?.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              }),
              range: void 0 !== e.range ? nm(e.range, t, r) : void 0
            });
          }(e, t, r)),
          terminals: e.terminals.map(e => function (e, t, r) {
            const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
              s = r?.enforcing;
            return new WM.iw({
              content: e.content.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              }),
              title: e.title?.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              }),
              path: e.path?.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              })
            });
          }(e, t, r)),
          terminalSelections: e.terminalSelections.map(e => function (e, t, r) {
            const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
              s = r?.enforcing;
            return new WM.Yc({
              content: e.content.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              }),
              title: e.title?.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              }),
              path: e.path?.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              }),
              range: void 0 !== e.range ? nm(e.range, t, r) : void 0
            });
          }(e, t, r)),
          folders: e.folders.map(e => function (e, t, r) {
            const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
              s = r?.enforcing;
            return new WM.Gy({
              path: e.path.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              }),
              relativePath: e.relativePath?.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              }),
              directoryTree: void 0 !== e.directoryTree ? Ix(e.directoryTree, t, r) : void 0
            });
          }(e, t, r)),
          externalLinks: e.externalLinks.map(e => function (e, t, r) {
            const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
              s = r?.enforcing;
            return new WM.Hw({
              url: e.url,
              uuid: e.uuid,
              pdfContent: e.pdfContent?.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              }),
              isPdf: e.isPdf,
              filename: e.filename?.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              }),
              blobId: void 0 !== e.blobId ? e.blobId : void 0
            });
          }(e, t, r)),
          cursorRules: e.cursorRules.map(e => function (e, t, r) {
            return new WM.G4({
              rule: void 0 !== e.rule ? xP(e.rule, t, r) : void 0
            });
          }(e, t, r)),
          gitDiff: void 0 !== e.gitDiff ? hJ(e.gitDiff, t, r) : void 0,
          gitDiffFromBranchToMain: void 0 !== e.gitDiffFromBranchToMain ? gJ(e.gitDiffFromBranchToMain, t, r) : void 0,
          cursorCommands: e.cursorCommands.map(e => function (e, t, r) {
            const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
              s = r?.enforcing;
            return new WM.Ps({
              name: e.name,
              content: e.content.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              }),
              pluginCapability: void 0 !== e.pluginCapability ? wJ(e.pluginCapability, t, r) : void 0,
              fullPath: e.fullPath?.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              }),
              displayName: e.displayName
            });
          }(e, t, r)),
          documentations: e.documentations.map(e => function (e) {
            return new WM.uH({
              docId: e.docId,
              name: e.name
            });
          }(e)),
          uiElements: e.uiElements.map(e => function (e, t, r) {
            const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
              s = r?.enforcing;
            return new WM.wY({
              element: e.element.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              }),
              xpath: e.xpath.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              }),
              textContent: e.textContent.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              }),
              extra: e.extra.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              }),
              component: e.component?.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              }),
              componentPropsJson: e.componentPropsJson?.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              })
            });
          }(e, t, r)),
          consoleLogs: e.consoleLogs.map(e => function (e, t, r) {
            const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
              s = r?.enforcing;
            return new WM.x2({
              message: e.message.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              }),
              timestamp: e.timestamp,
              level: e.level,
              clientName: e.clientName,
              sessionId: e.sessionId,
              stackTrace: void 0 !== e.stackTrace ? SJ(e.stackTrace, t, r) : void 0,
              objectDataJson: e.objectDataJson?.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              })
            });
          }(e, t, r)),
          gitCommits: e.gitCommits.map(e => function (e, t, r) {
            const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
              s = r?.enforcing;
            return new WM.rV({
              sha: e.sha,
              message: e.message.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              }),
              description: e.description?.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              }),
              diff: e.diff.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              })
            });
          }(e, t, r)),
          pastChats: e.pastChats.map(e => function (e) {
            return new WM.AW({
              agentId: e.agentId,
              name: e.name
            });
          }(e)),
          gitPrDiffSelections: e.gitPrDiffSelections.map(e => function (e, t, r) {
            const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
              s = r?.enforcing;
            return new WM.vf({
              prUrl: e.prUrl,
              filePath: e.filePath.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              }),
              startLine: e.startLine,
              endLine: e.endLine,
              diffContent: e.diffContent?.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              }),
              blobId: void 0 !== e.blobId ? e.blobId : void 0
            });
          }(e, t, r)),
          selectedPullRequests: e.selectedPullRequests.map(e => function (e, t, r) {
            const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
              s = r?.enforcing;
            return new WM.UL({
              number: e.number,
              url: e.url,
              title: e.title?.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              }),
              folderPath: e.folderPath.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              }),
              summaryJson: e.summaryJson?.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              }),
              description: e.description?.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              }),
              blobId: void 0 !== e.blobId ? e.blobId : void 0
            });
          }(e, t, r)),
          selectedSubagents: e.selectedSubagents.map(e => function (e) {
            return new WM.vU({
              name: e.name
            });
          }(e)),
          selectedVideos: e.selectedVideos.map(e => function (e, t, r) {
            const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
              s = r?.enforcing;
            return new WM.zE({
              uuid: e.uuid,
              path: e.path.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              }),
              fps: e.fps,
              mimeType: e.mimeType,
              filename: e.filename.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              }),
              materializeToFilesystem: e.materializeToFilesystem,
              dataOrBlobId: iJ(e.dataOrBlobId, t, r)
            });
          }(e, t, r)),
          selectedBrowsers: e.selectedBrowsers.map(e => function (e, t, r) {
            const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
              s = r?.enforcing;
            return new WM.i6({
              browserId: e.browserId,
              url: e.url,
              pageTitle: e.pageTitle?.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              })
            });
          }(e, t, r)),
          selectedDocuments: e.selectedDocuments.map(e => function (e, t, r) {
            const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
              s = r?.enforcing;
            return new WM.vF({
              uuid: e.uuid,
              filename: e.filename.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              }),
              mimeType: e.mimeType,
              path: e.path.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              }),
              dataOrBlobId: rJ(e.dataOrBlobId, t, r)
            });
          }(e, t, r)),
          selectedSkills: e.selectedSkills.map(e => IR(e, t, r)),
          recentAgentsContext: void 0 !== e.recentAgentsContext ? _J(e.recentAgentsContext, t, r) : void 0,
          selectedAgenticGitAction: void 0 !== e.selectedAgenticGitAction ? FJ(e.selectedAgenticGitAction, t, r) : void 0
        });
      }
      function zJ(e, t) {
        return {
          _privacyMode: t,
          data: WJ(e.data, t)
        };
      }
      function WJ(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "slackThread":
            return {
              case: "slackThread",
              value: VJ(e.value, t)
            };
          case "githubPr":
            return {
              case: "githubPr",
              value: ZJ(e.value, t)
            };
          case "ideState":
            return {
              case: "ideState",
              value: nO(e.value, t)
            };
          case "microsoftTeamsThread":
            return {
              case: "microsoftTeamsThread",
              value: QJ(e.value, t)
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
      function HJ(e, t, r) {
        return new WM.yz({
          data: KJ(e.data, t, r)
        });
      }
      function KJ(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "slackThread":
            return {
              case: "slackThread",
              value: YJ(e.value, t, r)
            };
          case "githubPr":
            return {
              case: "githubPr",
              value: eO(e.value, t, r)
            };
          case "ideState":
            return {
              case: "ideState",
              value: sO(e.value, t, r)
            };
          case "microsoftTeamsThread":
            return {
              case: "microsoftTeamsThread",
              value: XJ(e.value, t, r)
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
      function VJ(e, t) {
        return {
          _privacyMode: t,
          thread: bt(e.thread, Ye.CODE, "thread", t),
          channelName: e.channelName,
          channelPurpose: void 0 !== e.channelPurpose ? bt(e.channelPurpose, Ye.CODE, "channel_purpose", t) : void 0,
          channelTopic: void 0 !== e.channelTopic ? bt(e.channelTopic, Ye.CODE, "channel_topic", t) : void 0,
          senderName: void 0 !== e.senderName ? bt(e.senderName, Ye.CODE, "sender_name", t) : void 0,
          senderId: e.senderId,
          senderType: e.senderType,
          isDirectlyAddressed: e.isDirectlyAddressed
        };
      }
      function YJ(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new WM.Rk({
          thread: e.thread.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          channelName: e.channelName,
          channelPurpose: e.channelPurpose?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          channelTopic: e.channelTopic?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          senderName: e.senderName?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          senderId: e.senderId,
          senderType: e.senderType,
          isDirectlyAddressed: e.isDirectlyAddressed
        });
      }
      function QJ(e, t) {
        return {
          _privacyMode: t,
          thread: bt(e.thread, Ye.CODE, "thread", t),
          channelName: e.channelName,
          teamName: e.teamName,
          channelDescription: void 0 !== e.channelDescription ? bt(e.channelDescription, Ye.CODE, "channel_description", t) : void 0,
          teamDescription: void 0 !== e.teamDescription ? bt(e.teamDescription, Ye.CODE, "team_description", t) : void 0
        };
      }
      function XJ(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new WM.lG({
          thread: e.thread.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          channelName: e.channelName,
          teamName: e.teamName,
          channelDescription: e.channelDescription?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          teamDescription: e.teamDescription?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function ZJ(e, t) {
        return {
          _privacyMode: t,
          title: bt(e.title, Ye.CODE, "title", t),
          description: bt(e.description, Ye.CODE, "description", t),
          comments: bt(e.comments, Ye.CODE, "comments", t),
          ciFailures: void 0 !== e.ciFailures ? bt(e.ciFailures, Ye.CODE, "ci_failures", t) : void 0,
          codeTourView: void 0 !== e.codeTourView ? tO(e.codeTourView, t) : void 0
        };
      }
      function eO(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new WM.KJ({
          title: e.title.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          description: e.description.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          comments: e.comments.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          ciFailures: e.ciFailures?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          codeTourView: void 0 !== e.codeTourView ? rO(e.codeTourView, t, r) : void 0
        });
      }
      function tO(e, t) {
        return {
          _privacyMode: t,
          headSha: e.headSha,
          currentRevisionId: e.currentRevisionId,
          visibleSectionId: void 0 !== e.visibleSectionId ? bt(e.visibleSectionId, Ye.CODE, "visible_section_id", t) : void 0,
          visibleStepId: void 0 !== e.visibleStepId ? bt(e.visibleStepId, Ye.CODE, "visible_step_id", t) : void 0,
          pathScopePrefix: void 0 !== e.pathScopePrefix ? bt(e.pathScopePrefix, Ye.PATH, "path_scope_prefix", t) : void 0
        };
      }
      function rO(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new WM.J8({
          headSha: e.headSha,
          currentRevisionId: e.currentRevisionId,
          visibleSectionId: e.visibleSectionId?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          visibleStepId: e.visibleStepId?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          pathScopePrefix: e.pathScopePrefix?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function nO(e, t) {
        return {
          _privacyMode: t,
          visibleFiles: e.visibleFiles.map(e => oO(e, t)),
          recentlyViewedFiles: e.recentlyViewedFiles.map(e => oO(e, t)),
          currentlyViewedPrs: e.currentlyViewedPrs.map(e => function (e, t) {
            return {
              _privacyMode: t,
              number: e.number,
              url: e.url,
              title: void 0 !== e.title ? bt(e.title, Ye.CODE, "title", t) : void 0,
              folderPath: void 0 !== e.folderPath ? bt(e.folderPath, Ye.PATH, "folder_path", t) : void 0,
              summaryJson: void 0 !== e.summaryJson ? bt(e.summaryJson, Ye.CODE, "summary_json", t) : void 0,
              description: void 0 !== e.description ? bt(e.description, Ye.CODE, "description", t) : void 0
            };
          }(e, t))
        };
      }
      function sO(e, t, r) {
        return new WM.CP({
          visibleFiles: e.visibleFiles.map(e => iO(e, t, r)),
          recentlyViewedFiles: e.recentlyViewedFiles.map(e => iO(e, t, r)),
          currentlyViewedPrs: e.currentlyViewedPrs.map(e => function (e, t, r) {
            const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
              s = r?.enforcing;
            return new WM.le({
              number: e.number,
              url: e.url,
              title: e.title?.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              }),
              folderPath: e.folderPath?.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              }),
              summaryJson: e.summaryJson?.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              }),
              description: e.description?.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              })
            });
          }(e, t, r))
        });
      }
      function oO(e, t) {
        return {
          _privacyMode: t,
          path: bt(e.path, Ye.PATH, "path", t),
          relativePath: void 0 !== e.relativePath ? bt(e.relativePath, Ye.PATH, "relative_path", t) : void 0,
          cursorPosition: void 0 !== e.cursorPosition ? aO(e.cursorPosition, t) : void 0,
          totalLines: e.totalLines,
          activeCommand: void 0 !== e.activeCommand ? bt(e.activeCommand, Ye.CODE, "active_command", t) : void 0
        };
      }
      function iO(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new WM.vp({
          path: e.path.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          relativePath: e.relativePath?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          cursorPosition: void 0 !== e.cursorPosition ? cO(e.cursorPosition, t, r) : void 0,
          totalLines: e.totalLines,
          activeCommand: e.activeCommand?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function aO(e, t) {
        return {
          _privacyMode: t,
          line: e.line,
          text: bt(e.text, Ye.CODE, "text", t)
        };
      }
      function cO(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new WM.rY({
          line: e.line,
          text: e.text.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      var lO = r(48331),
        uO = r(4067);
      function dO(e, t) {
        return {
          _privacyMode: t,
          line: e.line,
          column: e.column
        };
      }
      function pO(e, t, r) {
        return new Yu.Yd({
          line: e.line,
          column: e.column
        });
      }
      function mO(e, t) {
        return {
          _privacyMode: t,
          startPosition: void 0 !== e.startPosition ? dO(e.startPosition, t) : void 0,
          endPosition: void 0 !== e.endPosition ? dO(e.endPosition, t) : void 0
        };
      }
      function hO(e, t, r) {
        return new Yu.Uf({
          startPosition: void 0 !== e.startPosition ? pO(e.startPosition) : void 0,
          endPosition: void 0 !== e.endPosition ? pO(e.endPosition) : void 0
        });
      }
      function fO(e, t) {
        return {
          _privacyMode: t,
          relativeWorkspacePath: bt(e.relativeWorkspacePath, Ye.PATH, "relative_workspace_path", t),
          fileContents: void 0 !== e.fileContents ? bt(e.fileContents, Ye.CODE, "file_contents", t) : void 0,
          fileContentsLength: e.fileContentsLength,
          range: void 0 !== e.range ? mO(e.range, t) : void 0,
          contents: bt(e.contents, Ye.CODE, "contents", t),
          signatures: void 0 !== e.signatures ? yO(e.signatures, t) : void 0,
          overrideContents: void 0 !== e.overrideContents ? bt(e.overrideContents, Ye.CODE, "override_contents", t) : void 0,
          originalContents: void 0 !== e.originalContents ? bt(e.originalContents, Ye.CODE, "original_contents", t) : void 0,
          detailedLines: e.detailedLines.map(e => function (e, t) {
            return {
              _privacyMode: t,
              text: bt(e.text, Ye.CODE, "text", t),
              lineNumber: e.lineNumber,
              isSignature: e.isSignature
            };
          }(e, t)),
          fileGitContext: void 0 !== e.fileGitContext ? vO(e.fileGitContext, t) : void 0
        };
      }
      function gO(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Yu.NG({
          relativeWorkspacePath: e.relativeWorkspacePath.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          fileContents: e.fileContents?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          fileContentsLength: e.fileContentsLength,
          range: void 0 !== e.range ? hO(e.range) : void 0,
          contents: e.contents.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          signatures: void 0 !== e.signatures ? wO(e.signatures, t, r) : void 0,
          overrideContents: e.overrideContents?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          originalContents: e.originalContents?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          detailedLines: e.detailedLines.map(e => function (e, t, r) {
            const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
              s = r?.enforcing;
            return new Yu.d7({
              text: e.text.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              }),
              lineNumber: e.lineNumber,
              isSignature: e.isSignature
            });
          }(e, t, r)),
          fileGitContext: void 0 !== e.fileGitContext ? _O(e.fileGitContext, t, r) : void 0
        });
      }
      function yO(e, t) {
        return {
          _privacyMode: t,
          ranges: e.ranges.map(e => mO(e, t))
        };
      }
      function wO(e, t, r) {
        return new Yu.VC({
          ranges: e.ranges.map(e => hO(e))
        });
      }
      function vO(e, t) {
        return {
          _privacyMode: t,
          commits: e.commits.map(e => function (e, t) {
            return {
              _privacyMode: t,
              commit: e.commit,
              author: e.author,
              date: e.date,
              message: bt(e.message, Ye.CODE, "message", t)
            };
          }(e, t))
        };
      }
      function _O(e, t, r) {
        return new Yu.fL({
          commits: e.commits.map(e => function (e, t, r) {
            const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
              s = r?.enforcing;
            return new Yu.Yg({
              commit: e.commit,
              author: e.author,
              date: e.date,
              message: e.message.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              })
            });
          }(e, t, r))
        });
      }
      function bO(e, t) {
        return {
          _privacyMode: t,
          codeBlock: void 0 !== e.codeBlock ? fO(e.codeBlock, t) : void 0,
          score: e.score
        };
      }
      function SO(e, t, r) {
        return new uO.PT({
          codeBlock: void 0 !== e.codeBlock ? gO(e.codeBlock, t, r) : void 0,
          score: e.score
        });
      }
      function kO(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? EO(e.args, t) : void 0,
          result: void 0 !== e.result ? TO(e.result, t) : void 0
        };
      }
      function xO(e, t, r) {
        return new lO.ks({
          args: void 0 !== e.args ? IO(e.args, t, r) : void 0,
          result: void 0 !== e.result ? PO(e.result, t, r) : void 0
        });
      }
      function EO(e, t) {
        return {
          _privacyMode: t,
          query: bt(e.query, Ye.CODE, "query", t),
          targetDirectories: e.targetDirectories.map(e => bt(e, Ye.PATH, "target_directories", t)),
          explanation: bt(e.explanation, Ye.CODE, "explanation", t)
        };
      }
      function IO(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new lO.X_({
          query: e.query.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          targetDirectories: e.targetDirectories.map(e => e.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })),
          explanation: e.explanation.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function TO(e, t) {
        return {
          _privacyMode: t,
          result: CO(e.result, t)
        };
      }
      function CO(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: RO(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: JO(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function PO(e, t, r) {
        return new lO.h9({
          result: AO(e.result, t, r)
        });
      }
      function AO(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: MO(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: OO(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function RO(e, t) {
        return {
          _privacyMode: t,
          results: bt(e.results, Ye.CODE, "results", t),
          codeResults: e.codeResults.map(e => bO(e, t))
        };
      }
      function MO(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new lO.nT({
          results: e.results.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          codeResults: e.codeResults.map(e => SO(e, t, r))
        });
      }
      function JO(e, t) {
        return {
          _privacyMode: t,
          errorMessage: bt(e.errorMessage, Ye.CODE, "error_message", t)
        };
      }
      function OO(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new lO.Kw({
          errorMessage: e.errorMessage.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      var BO = r(7972);
      function DO(e, t) {
        return {
          _privacyMode: t,
          finalSummary: void 0 !== e.finalSummary ? bt(e.finalSummary, Ye.CODE, "final_summary", t) : void 0
        };
      }
      function qO(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new BO.ev({
          finalSummary: e.finalSummary?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function NO(e, t) {
        return {
          _privacyMode: t,
          finalSummary: bt(e.finalSummary, Ye.CODE, "final_summary", t)
        };
      }
      function FO(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new BO.s0({
          finalSummary: e.finalSummary.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function UO(e, t) {
        return {
          _privacyMode: t,
          error: bt(e.error, Ye.CODE, "error", t)
        };
      }
      function LO(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new BO.lX({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function $O(e, t) {
        return {
          _privacyMode: t,
          result: jO(e.result, t)
        };
      }
      function jO(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: NO(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: UO(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function GO(e, t, r) {
        return new BO.sA({
          result: zO(e.result, t, r)
        });
      }
      function zO(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: FO(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: LO(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function WO(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? DO(e.args, t) : void 0,
          result: void 0 !== e.result ? $O(e.result, t) : void 0
        };
      }