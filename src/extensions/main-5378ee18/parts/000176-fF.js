function fF(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new ee.xv({
          selectedImages: e.selectedImages.map(e => function (e, t, r) {
            const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
              o = r?.enforcing;
            return new ee.d({
              uuid: e.uuid,
              path: e.path.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: o
              }),
              dimension: void 0 !== e.dimension ? xN(e.dimension) : void 0,
              mimeType: e.mimeType,
              dataOrBlobId: wN(e.dataOrBlobId, t, r)
            });
          }(e, t, r)),
          invocationContext: void 0 !== e.invocationContext ? vF(e.invocationContext, t, r) : void 0,
          extraContext: e.extraContext.map(e => e.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })),
          extraContextEntries: e.extraContextEntries.map(e => function (e, t, r) {
            return new ee.o1({
              dataOrBlobId: LN(e.dataOrBlobId, t, r)
            });
          }(e, t, r)),
          files: e.files.map(e => function (e, t, r) {
            const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
              o = r?.enforcing;
            return new ee.OL({
              content: e.content.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: o
              }),
              path: e.path.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: o
              }),
              relativePath: e.relativePath?.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: o
              })
            });
          }(e, t, r)),
          codeSelections: e.codeSelections.map(e => function (e, t, r) {
            const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
              o = r?.enforcing;
            return new ee.Pd({
              content: e.content.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: o
              }),
              path: e.path.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: o
              }),
              relativePath: e.relativePath?.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: o
              }),
              range: void 0 !== e.range ? $f(e.range, t, r) : void 0
            });
          }(e, t, r)),
          terminals: e.terminals.map(e => function (e, t, r) {
            const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
              o = r?.enforcing;
            return new ee.iw({
              content: e.content.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: o
              }),
              title: e.title?.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: o
              }),
              path: e.path?.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: o
              })
            });
          }(e, t, r)),
          terminalSelections: e.terminalSelections.map(e => function (e, t, r) {
            const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
              o = r?.enforcing;
            return new ee.Yc({
              content: e.content.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: o
              }),
              title: e.title?.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: o
              }),
              path: e.path?.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: o
              }),
              range: void 0 !== e.range ? $f(e.range, t, r) : void 0
            });
          }(e, t, r)),
          folders: e.folders.map(e => function (e, t, r) {
            const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
              o = r?.enforcing;
            return new ee.Gy({
              path: e.path.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: o
              }),
              relativePath: e.relativePath?.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: o
              }),
              directoryTree: void 0 !== e.directoryTree ? nC(e.directoryTree, t, r) : void 0
            });
          }(e, t, r)),
          externalLinks: e.externalLinks.map(e => function (e, t, r) {
            const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
              o = r?.enforcing;
            return new ee.Hw({
              url: e.url,
              uuid: e.uuid,
              pdfContent: e.pdfContent?.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: o
              }),
              isPdf: e.isPdf,
              filename: e.filename?.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: o
              }),
              blobId: void 0 !== e.blobId ? e.blobId : void 0
            });
          }(e, t, r)),
          cursorRules: e.cursorRules.map(e => function (e, t, r) {
            return new ee.G4({
              rule: void 0 !== e.rule ? eR(e.rule, t, r) : void 0
            });
          }(e, t, r)),
          gitDiff: void 0 !== e.gitDiff ? BN(e.gitDiff, t, r) : void 0,
          gitDiffFromBranchToMain: void 0 !== e.gitDiffFromBranchToMain ? qN(e.gitDiffFromBranchToMain, t, r) : void 0,
          cursorCommands: e.cursorCommands.map(e => function (e, t, r) {
            const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
              o = r?.enforcing;
            return new ee.Ps({
              name: e.name,
              content: e.content.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: o
              }),
              pluginCapability: void 0 !== e.pluginCapability ? JN(e.pluginCapability, t, r) : void 0,
              fullPath: e.fullPath?.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: o
              }),
              displayName: e.displayName
            });
          }(e, t, r)),
          documentations: e.documentations.map(e => function (e) {
            return new ee.uH({
              docId: e.docId,
              name: e.name
            });
          }(e)),
          uiElements: e.uiElements.map(e => function (e, t, r) {
            const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
              o = r?.enforcing;
            return new ee.wY({
              element: e.element.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: o
              }),
              xpath: e.xpath.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: o
              }),
              textContent: e.textContent.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: o
              }),
              extra: e.extra.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: o
              }),
              component: e.component?.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: o
              }),
              componentPropsJson: e.componentPropsJson?.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: o
              })
            });
          }(e, t, r)),
          consoleLogs: e.consoleLogs.map(e => function (e, t, r) {
            const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
              o = r?.enforcing;
            return new ee.x2({
              message: e.message.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: o
              }),
              timestamp: e.timestamp,
              level: e.level,
              clientName: e.clientName,
              sessionId: e.sessionId,
              stackTrace: void 0 !== e.stackTrace ? GN(e.stackTrace, t, r) : void 0,
              objectDataJson: e.objectDataJson?.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: o
              })
            });
          }(e, t, r)),
          gitCommits: e.gitCommits.map(e => function (e, t, r) {
            const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
              o = r?.enforcing;
            return new ee.rV({
              sha: e.sha,
              message: e.message.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: o
              }),
              description: e.description?.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: o
              }),
              diff: e.diff.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: o
              })
            });
          }(e, t, r)),
          pastChats: e.pastChats.map(e => function (e) {
            return new ee.AW({
              agentId: e.agentId,
              name: e.name
            });
          }(e)),
          gitPrDiffSelections: e.gitPrDiffSelections.map(e => function (e, t, r) {
            const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
              o = r?.enforcing;
            return new ee.vf({
              prUrl: e.prUrl,
              filePath: e.filePath.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: o
              }),
              startLine: e.startLine,
              endLine: e.endLine,
              diffContent: e.diffContent?.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: o
              }),
              blobId: void 0 !== e.blobId ? e.blobId : void 0
            });
          }(e, t, r)),
          selectedPullRequests: e.selectedPullRequests.map(e => function (e, t, r) {
            const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
              o = r?.enforcing;
            return new ee.UL({
              number: e.number,
              url: e.url,
              title: e.title?.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: o
              }),
              folderPath: e.folderPath.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: o
              }),
              summaryJson: e.summaryJson?.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: o
              }),
              description: e.description?.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: o
              }),
              blobId: void 0 !== e.blobId ? e.blobId : void 0
            });
          }(e, t, r)),
          selectedSubagents: e.selectedSubagents.map(e => function (e) {
            return new ee.vU({
              name: e.name
            });
          }(e)),
          selectedVideos: e.selectedVideos.map(e => function (e, t, r) {
            const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
              o = r?.enforcing;
            return new ee.zE({
              uuid: e.uuid,
              path: e.path.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: o
              }),
              fps: e.fps,
              mimeType: e.mimeType,
              filename: e.filename.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: o
              }),
              materializeToFilesystem: e.materializeToFilesystem,
              dataOrBlobId: MN(e.dataOrBlobId, t, r)
            });
          }(e, t, r)),
          selectedBrowsers: e.selectedBrowsers.map(e => function (e, t, r) {
            const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
              o = r?.enforcing;
            return new ee.i6({
              browserId: e.browserId,
              url: e.url,
              pageTitle: e.pageTitle?.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: o
              })
            });
          }(e, t, r)),
          selectedDocuments: e.selectedDocuments.map(e => function (e, t, r) {
            const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
              o = r?.enforcing;
            return new ee.vF({
              uuid: e.uuid,
              filename: e.filename.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: o
              }),
              mimeType: e.mimeType,
              path: e.path.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: o
              }),
              dataOrBlobId: CN(e.dataOrBlobId, t, r)
            });
          }(e, t, r)),
          selectedSkills: e.selectedSkills.map(e => eD(e, t, r)),
          recentAgentsContext: void 0 !== e.recentAgentsContext ? HN(e.recentAgentsContext, t, r) : void 0,
          selectedAgenticGitAction: void 0 !== e.selectedAgenticGitAction ? uF(e.selectedAgenticGitAction, t, r) : void 0
        });
      }
      function gF(e, t) {
        return {
          _privacyMode: t,
          data: yF(e.data, t)
        };
      }
      function yF(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "slackThread":
            return {
              case: "slackThread",
              value: bF(e.value, t)
            };
          case "githubPr":
            return {
              case: "githubPr",
              value: kF(e.value, t)
            };
          case "ideState":
            return {
              case: "ideState",
              value: IF(e.value, t)
            };
          case "microsoftTeamsThread":
            return {
              case: "microsoftTeamsThread",
              value: SF(e.value, t)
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
      function vF(e, t, r) {
        return new ee.yz({
          data: wF(e.data, t, r)
        });
      }
      function wF(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "slackThread":
            return {
              case: "slackThread",
              value: _F(e.value, t, r)
            };
          case "githubPr":
            return {
              case: "githubPr",
              value: TF(e.value, t, r)
            };
          case "ideState":
            return {
              case: "ideState",
              value: AF(e.value, t, r)
            };
          case "microsoftTeamsThread":
            return {
              case: "microsoftTeamsThread",
              value: xF(e.value, t, r)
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
      function bF(e, t) {
        return {
          _privacyMode: t,
          thread: br(e.thread, Vt.CODE, "thread", t),
          channelName: e.channelName,
          channelPurpose: void 0 !== e.channelPurpose ? br(e.channelPurpose, Vt.CODE, "channel_purpose", t) : void 0,
          channelTopic: void 0 !== e.channelTopic ? br(e.channelTopic, Vt.CODE, "channel_topic", t) : void 0,
          senderName: void 0 !== e.senderName ? br(e.senderName, Vt.CODE, "sender_name", t) : void 0,
          senderId: e.senderId,
          senderType: e.senderType,
          isDirectlyAddressed: e.isDirectlyAddressed
        };
      }
      function _F(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new ee.Rk({
          thread: e.thread.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          channelName: e.channelName,
          channelPurpose: e.channelPurpose?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          channelTopic: e.channelTopic?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          senderName: e.senderName?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          senderId: e.senderId,
          senderType: e.senderType,
          isDirectlyAddressed: e.isDirectlyAddressed
        });
      }
      function SF(e, t) {
        return {
          _privacyMode: t,
          thread: br(e.thread, Vt.CODE, "thread", t),
          channelName: e.channelName,
          teamName: e.teamName,
          channelDescription: void 0 !== e.channelDescription ? br(e.channelDescription, Vt.CODE, "channel_description", t) : void 0,
          teamDescription: void 0 !== e.teamDescription ? br(e.teamDescription, Vt.CODE, "team_description", t) : void 0
        };
      }
      function xF(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new ee.lG({
          thread: e.thread.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          channelName: e.channelName,
          teamName: e.teamName,
          channelDescription: e.channelDescription?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          teamDescription: e.teamDescription?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      function kF(e, t) {
        return {
          _privacyMode: t,
          title: br(e.title, Vt.CODE, "title", t),
          description: br(e.description, Vt.CODE, "description", t),
          comments: br(e.comments, Vt.CODE, "comments", t),
          ciFailures: void 0 !== e.ciFailures ? br(e.ciFailures, Vt.CODE, "ci_failures", t) : void 0,
          codeTourView: void 0 !== e.codeTourView ? EF(e.codeTourView, t) : void 0
        };
      }
      function TF(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new ee.KJ({
          title: e.title.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          description: e.description.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          comments: e.comments.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          ciFailures: e.ciFailures?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          codeTourView: void 0 !== e.codeTourView ? CF(e.codeTourView, t, r) : void 0
        });
      }
      function EF(e, t) {
        return {
          _privacyMode: t,
          headSha: e.headSha,
          currentRevisionId: e.currentRevisionId,
          visibleSectionId: void 0 !== e.visibleSectionId ? br(e.visibleSectionId, Vt.CODE, "visible_section_id", t) : void 0,
          visibleStepId: void 0 !== e.visibleStepId ? br(e.visibleStepId, Vt.CODE, "visible_step_id", t) : void 0,
          pathScopePrefix: void 0 !== e.pathScopePrefix ? br(e.pathScopePrefix, Vt.PATH, "path_scope_prefix", t) : void 0
        };
      }
      function CF(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new ee.J8({
          headSha: e.headSha,
          currentRevisionId: e.currentRevisionId,
          visibleSectionId: e.visibleSectionId?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          visibleStepId: e.visibleStepId?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          pathScopePrefix: e.pathScopePrefix?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      function IF(e, t) {
        return {
          _privacyMode: t,
          visibleFiles: e.visibleFiles.map(e => PF(e, t)),
          recentlyViewedFiles: e.recentlyViewedFiles.map(e => PF(e, t)),
          currentlyViewedPrs: e.currentlyViewedPrs.map(e => function (e, t) {
            return {
              _privacyMode: t,
              number: e.number,
              url: e.url,
              title: void 0 !== e.title ? br(e.title, Vt.CODE, "title", t) : void 0,
              folderPath: void 0 !== e.folderPath ? br(e.folderPath, Vt.PATH, "folder_path", t) : void 0,
              summaryJson: void 0 !== e.summaryJson ? br(e.summaryJson, Vt.CODE, "summary_json", t) : void 0,
              description: void 0 !== e.description ? br(e.description, Vt.CODE, "description", t) : void 0
            };
          }(e, t))
        };
      }
      function AF(e, t, r) {
        return new ee.CP({
          visibleFiles: e.visibleFiles.map(e => MF(e, t, r)),
          recentlyViewedFiles: e.recentlyViewedFiles.map(e => MF(e, t, r)),
          currentlyViewedPrs: e.currentlyViewedPrs.map(e => function (e, t, r) {
            const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
              o = r?.enforcing;
            return new ee.le({
              number: e.number,
              url: e.url,
              title: e.title?.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: o
              }),
              folderPath: e.folderPath?.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: o
              }),
              summaryJson: e.summaryJson?.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: o
              }),
              description: e.description?.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: o
              })
            });
          }(e, t, r))
        });
      }
      function PF(e, t) {
        return {
          _privacyMode: t,
          path: br(e.path, Vt.PATH, "path", t),
          relativePath: void 0 !== e.relativePath ? br(e.relativePath, Vt.PATH, "relative_path", t) : void 0,
          cursorPosition: void 0 !== e.cursorPosition ? RF(e.cursorPosition, t) : void 0,
          totalLines: e.totalLines,
          activeCommand: void 0 !== e.activeCommand ? br(e.activeCommand, Vt.CODE, "active_command", t) : void 0
        };
      }
      function MF(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new ee.vp({
          path: e.path.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          relativePath: e.relativePath?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          cursorPosition: void 0 !== e.cursorPosition ? OF(e.cursorPosition, t, r) : void 0,
          totalLines: e.totalLines,
          activeCommand: e.activeCommand?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      function RF(e, t) {
        return {
          _privacyMode: t,
          line: e.line,
          text: br(e.text, Vt.CODE, "text", t)
        };
      }
      function OF(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new ee.rY({
          line: e.line,
          text: e.text.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      var DF = r(48331);
      function NF(e, t) {
        return {
          _privacyMode: t,
          line: e.line,
          column: e.column
        };
      }
      function FF(e, t, r) {
        return new R.Yd({
          line: e.line,
          column: e.column
        });
      }
      function LF(e, t) {
        return {
          _privacyMode: t,
          startPosition: void 0 !== e.startPosition ? NF(e.startPosition, t) : void 0,
          endPosition: void 0 !== e.endPosition ? NF(e.endPosition, t) : void 0
        };
      }
      function UF(e, t, r) {
        return new R.Uf({
          startPosition: void 0 !== e.startPosition ? FF(e.startPosition) : void 0,
          endPosition: void 0 !== e.endPosition ? FF(e.endPosition) : void 0
        });
      }
      function BF(e, t) {
        return {
          _privacyMode: t,
          relativeWorkspacePath: br(e.relativeWorkspacePath, Vt.PATH, "relative_workspace_path", t),
          fileContents: void 0 !== e.fileContents ? br(e.fileContents, Vt.CODE, "file_contents", t) : void 0,
          fileContentsLength: e.fileContentsLength,
          range: void 0 !== e.range ? LF(e.range, t) : void 0,
          contents: br(e.contents, Vt.CODE, "contents", t),
          signatures: void 0 !== e.signatures ? qF(e.signatures, t) : void 0,
          overrideContents: void 0 !== e.overrideContents ? br(e.overrideContents, Vt.CODE, "override_contents", t) : void 0,
          originalContents: void 0 !== e.originalContents ? br(e.originalContents, Vt.CODE, "original_contents", t) : void 0,
          detailedLines: e.detailedLines.map(e => function (e, t) {
            return {
              _privacyMode: t,
              text: br(e.text, Vt.CODE, "text", t),
              lineNumber: e.lineNumber,
              isSignature: e.isSignature
            };
          }(e, t)),
          fileGitContext: void 0 !== e.fileGitContext ? JF(e.fileGitContext, t) : void 0
        };
      }
      function $F(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new R.NG({
          relativeWorkspacePath: e.relativeWorkspacePath.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          fileContents: e.fileContents?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          fileContentsLength: e.fileContentsLength,
          range: void 0 !== e.range ? UF(e.range) : void 0,
          contents: e.contents.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          signatures: void 0 !== e.signatures ? jF(e.signatures, t, r) : void 0,
          overrideContents: e.overrideContents?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          originalContents: e.originalContents?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          detailedLines: e.detailedLines.map(e => function (e, t, r) {
            const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
              o = r?.enforcing;
            return new R.d7({
              text: e.text.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: o
              }),
              lineNumber: e.lineNumber,
              isSignature: e.isSignature
            });
          }(e, t, r)),
          fileGitContext: void 0 !== e.fileGitContext ? zF(e.fileGitContext, t, r) : void 0
        });
      }
      function qF(e, t) {
        return {
          _privacyMode: t,
          ranges: e.ranges.map(e => LF(e, t))
        };
      }
      function jF(e, t, r) {
        return new R.VC({
          ranges: e.ranges.map(e => UF(e))
        });
      }
      function JF(e, t) {
        return {
          _privacyMode: t,
          commits: e.commits.map(e => function (e, t) {
            return {
              _privacyMode: t,
              commit: e.commit,
              author: e.author,
              date: e.date,
              message: br(e.message, Vt.CODE, "message", t)
            };
          }(e, t))
        };
      }
      function zF(e, t, r) {
        return new R.fL({
          commits: e.commits.map(e => function (e, t, r) {
            const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
              o = r?.enforcing;
            return new R.Yg({
              commit: e.commit,
              author: e.author,
              date: e.date,
              message: e.message.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: o
              })
            });
          }(e, t, r))
        });
      }
      function HF(e, t) {
        return {
          _privacyMode: t,
          codeBlock: void 0 !== e.codeBlock ? BF(e.codeBlock, t) : void 0,
          score: e.score
        };
      }
      function WF(e, t, r) {
        return new U.PT({
          codeBlock: void 0 !== e.codeBlock ? $F(e.codeBlock, t, r) : void 0,
          score: e.score
        });
      }
      function GF(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? VF(e.args, t) : void 0,
          result: void 0 !== e.result ? ZF(e.result, t) : void 0
        };
      }
      function YF(e, t, r) {
        return new DF.ks({
          args: void 0 !== e.args ? KF(e.args, t, r) : void 0,
          result: void 0 !== e.result ? QF(e.result, t, r) : void 0
        });
      }
      function VF(e, t) {
        return {
          _privacyMode: t,
          query: br(e.query, Vt.CODE, "query", t),
          targetDirectories: e.targetDirectories.map(e => br(e, Vt.PATH, "target_directories", t)),
          explanation: br(e.explanation, Vt.CODE, "explanation", t)
        };
      }
      function KF(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new DF.X_({
          query: e.query.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          targetDirectories: e.targetDirectories.map(e => e.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })),
          explanation: e.explanation.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      function ZF(e, t) {
        return {
          _privacyMode: t,
          result: XF(e.result, t)
        };
      }
      function XF(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: tL(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: nL(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function QF(e, t, r) {
        return new DF.h9({
          result: eL(e.result, t, r)
        });
      }
      function eL(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: rL(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: oL(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function tL(e, t) {
        return {
          _privacyMode: t,
          results: br(e.results, Vt.CODE, "results", t),
          codeResults: e.codeResults.map(e => HF(e, t))
        };
      }
      function rL(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new DF.nT({
          results: e.results.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          codeResults: e.codeResults.map(e => WF(e, t, r))
        });
      }
      function nL(e, t) {
        return {
          _privacyMode: t,
          errorMessage: br(e.errorMessage, Vt.CODE, "error_message", t)
        };
      }
      function oL(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new DF.Kw({
          errorMessage: e.errorMessage.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      var sL = r(7972);
      function iL(e, t) {
        return {
          _privacyMode: t,
          finalSummary: void 0 !== e.finalSummary ? br(e.finalSummary, Vt.CODE, "final_summary", t) : void 0
        };
      }
      function aL(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new sL.ev({
          finalSummary: e.finalSummary?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      function lL(e, t) {
        return {
          _privacyMode: t,
          finalSummary: br(e.finalSummary, Vt.CODE, "final_summary", t)
        };
      }
      function cL(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new sL.s0({
          finalSummary: e.finalSummary.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      function uL(e, t) {
        return {
          _privacyMode: t,
          error: br(e.error, Vt.CODE, "error", t)
        };
      }
      function dL(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new sL.lX({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      function pL(e, t) {
        return {
          _privacyMode: t,
          result: hL(e.result, t)
        };
      }
      function hL(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: lL(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: uL(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function mL(e, t, r) {
        return new sL.sA({
          result: fL(e.result, t, r)
        });
      }
      function fL(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: cL(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: dL(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function gL(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? iL(e.args, t) : void 0,
          result: void 0 !== e.result ? pL(e.result, t) : void 0
        };
      }
      function yL(e, t, r) {
        return new sL.V2({
          args: void 0 !== e.args ? aL(e.args, t, r) : void 0,
          result: void 0 !== e.result ? mL(e.result, t, r) : void 0
        });
      }