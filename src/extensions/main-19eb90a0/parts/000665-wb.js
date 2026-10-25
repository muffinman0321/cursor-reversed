function wb(e, t) {
        return {
          _privacyMode: t,
          selectedImages: e.selectedImages.map(e => function (e, t) {
            return {
              _privacyMode: t,
              uuid: e.uuid,
              path: (0, n.cZ)(e.path, n.po.PATH, "path", t),
              dimension: void 0 !== e.dimension ? E_(e.dimension, t) : void 0,
              mimeType: e.mimeType,
              dataOrBlobId: S_(e.dataOrBlobId, t)
            };
          }(e, t)),
          invocationContext: void 0 !== e.invocationContext ? _b(e.invocationContext, t) : void 0,
          extraContext: e.extraContext.map(e => (0, n.cZ)(e, n.po.CODE, "extra_context", t)),
          extraContextEntries: e.extraContextEntries.map(e => function (e, t) {
            return {
              _privacyMode: t,
              dataOrBlobId: F_(e.dataOrBlobId, t)
            };
          }(e, t)),
          files: e.files.map(e => function (e, t) {
            return {
              _privacyMode: t,
              content: (0, n.cZ)(e.content, n.po.CODE, "content", t),
              path: (0, n.cZ)(e.path, n.po.PATH, "path", t),
              relativePath: void 0 !== e.relativePath ? (0, n.cZ)(e.relativePath, n.po.PATH, "relative_path", t) : void 0
            };
          }(e, t)),
          codeSelections: e.codeSelections.map(e => function (e, t) {
            return {
              _privacyMode: t,
              content: (0, n.cZ)(e.content, n.po.CODE, "content", t),
              path: (0, n.cZ)(e.path, n.po.PATH, "path", t),
              relativePath: void 0 !== e.relativePath ? (0, n.cZ)(e.relativePath, n.po.PATH, "relative_path", t) : void 0,
              range: void 0 !== e.range ? o(e.range, t) : void 0
            };
          }(e, t)),
          terminals: e.terminals.map(e => function (e, t) {
            return {
              _privacyMode: t,
              content: (0, n.cZ)(e.content, n.po.CODE, "content", t),
              title: void 0 !== e.title ? (0, n.cZ)(e.title, n.po.CODE, "title", t) : void 0,
              path: void 0 !== e.path ? (0, n.cZ)(e.path, n.po.PATH, "path", t) : void 0
            };
          }(e, t)),
          terminalSelections: e.terminalSelections.map(e => function (e, t) {
            return {
              _privacyMode: t,
              content: (0, n.cZ)(e.content, n.po.CODE, "content", t),
              title: void 0 !== e.title ? (0, n.cZ)(e.title, n.po.CODE, "title", t) : void 0,
              path: void 0 !== e.path ? (0, n.cZ)(e.path, n.po.PATH, "path", t) : void 0,
              range: void 0 !== e.range ? o(e.range, t) : void 0
            };
          }(e, t)),
          folders: e.folders.map(e => function (e, t) {
            return {
              _privacyMode: t,
              path: (0, n.cZ)(e.path, n.po.PATH, "path", t),
              relativePath: void 0 !== e.relativePath ? (0, n.cZ)(e.relativePath, n.po.PATH, "relative_path", t) : void 0,
              directoryTree: void 0 !== e.directoryTree ? Du(e.directoryTree, t) : void 0
            };
          }(e, t)),
          externalLinks: e.externalLinks.map(e => function (e, t) {
            return {
              _privacyMode: t,
              url: e.url,
              uuid: e.uuid,
              pdfContent: void 0 !== e.pdfContent ? (0, n.cZ)(e.pdfContent, n.po.CODE, "pdf_content", t) : void 0,
              isPdf: e.isPdf,
              filename: void 0 !== e.filename ? (0, n.cZ)(e.filename, n.po.PATH, "filename", t) : void 0,
              blobId: e.blobId
            };
          }(e, t)),
          cursorRules: e.cursorRules.map(e => function (e, t) {
            return {
              _privacyMode: t,
              rule: void 0 !== e.rule ? Jg(e.rule, t) : void 0
            };
          }(e, t)),
          gitDiff: void 0 !== e.gitDiff ? L_(e.gitDiff, t) : void 0,
          gitDiffFromBranchToMain: void 0 !== e.gitDiffFromBranchToMain ? G_(e.gitDiffFromBranchToMain, t) : void 0,
          cursorCommands: e.cursorCommands.map(e => function (e, t) {
            return {
              _privacyMode: t,
              name: e.name,
              content: (0, n.cZ)(e.content, n.po.CODE, "content", t),
              pluginCapability: void 0 !== e.pluginCapability ? H_(e.pluginCapability, t) : void 0,
              fullPath: void 0 !== e.fullPath ? (0, n.cZ)(e.fullPath, n.po.PATH, "full_path", t) : void 0,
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
              element: (0, n.cZ)(e.element, n.po.CODE, "element", t),
              xpath: (0, n.cZ)(e.xpath, n.po.CODE, "xpath", t),
              textContent: (0, n.cZ)(e.textContent, n.po.CODE, "text_content", t),
              extra: (0, n.cZ)(e.extra, n.po.CODE, "extra", t),
              component: void 0 !== e.component ? (0, n.cZ)(e.component, n.po.CODE, "component", t) : void 0,
              componentPropsJson: void 0 !== e.componentPropsJson ? (0, n.cZ)(e.componentPropsJson, n.po.CODE, "component_props_json", t) : void 0
            };
          }(e, t)),
          consoleLogs: e.consoleLogs.map(e => function (e, t) {
            return {
              _privacyMode: t,
              message: (0, n.cZ)(e.message, n.po.CODE, "message", t),
              timestamp: e.timestamp,
              level: e.level,
              clientName: e.clientName,
              sessionId: e.sessionId,
              stackTrace: void 0 !== e.stackTrace ? Y_(e.stackTrace, t) : void 0,
              objectDataJson: void 0 !== e.objectDataJson ? (0, n.cZ)(e.objectDataJson, n.po.CODE, "object_data_json", t) : void 0
            };
          }(e, t)),
          gitCommits: e.gitCommits.map(e => function (e, t) {
            return {
              _privacyMode: t,
              sha: e.sha,
              message: (0, n.cZ)(e.message, n.po.CODE, "message", t),
              description: void 0 !== e.description ? (0, n.cZ)(e.description, n.po.CODE, "description", t) : void 0,
              diff: (0, n.cZ)(e.diff, n.po.CODE, "diff", t)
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
              filePath: (0, n.cZ)(e.filePath, n.po.PATH, "file_path", t),
              startLine: e.startLine,
              endLine: e.endLine,
              diffContent: void 0 !== e.diffContent ? (0, n.cZ)(e.diffContent, n.po.CODE, "diff_content", t) : void 0,
              blobId: e.blobId
            };
          }(e, t)),
          selectedPullRequests: e.selectedPullRequests.map(e => function (e, t) {
            return {
              _privacyMode: t,
              number: e.number,
              url: e.url,
              title: void 0 !== e.title ? (0, n.cZ)(e.title, n.po.CODE, "title", t) : void 0,
              folderPath: (0, n.cZ)(e.folderPath, n.po.PATH, "folder_path", t),
              summaryJson: void 0 !== e.summaryJson ? (0, n.cZ)(e.summaryJson, n.po.CODE, "summary_json", t) : void 0,
              description: void 0 !== e.description ? (0, n.cZ)(e.description, n.po.CODE, "description", t) : void 0,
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
              path: (0, n.cZ)(e.path, n.po.PATH, "path", t),
              fps: e.fps,
              mimeType: e.mimeType,
              filename: (0, n.cZ)(e.filename, n.po.PATH, "filename", t),
              materializeToFilesystem: e.materializeToFilesystem,
              dataOrBlobId: M_(e.dataOrBlobId, t)
            };
          }(e, t)),
          selectedBrowsers: e.selectedBrowsers.map(e => function (e, t) {
            return {
              _privacyMode: t,
              browserId: e.browserId,
              url: e.url,
              pageTitle: void 0 !== e.pageTitle ? (0, n.cZ)(e.pageTitle, n.po.CODE, "page_title", t) : void 0
            };
          }(e, t)),
          selectedDocuments: e.selectedDocuments.map(e => function (e, t) {
            return {
              _privacyMode: t,
              uuid: e.uuid,
              filename: (0, n.cZ)(e.filename, n.po.PATH, "filename", t),
              mimeType: e.mimeType,
              path: (0, n.cZ)(e.path, n.po.PATH, "path", t),
              dataOrBlobId: A_(e.dataOrBlobId, t)
            };
          }(e, t)),
          selectedSkills: e.selectedSkills.map(e => Bw(e, t)),
          recentAgentsContext: void 0 !== e.recentAgentsContext ? K_(e.recentAgentsContext, t) : void 0,
          selectedAgenticGitAction: void 0 !== e.selectedAgenticGitAction ? pb(e.selectedAgenticGitAction, t) : void 0
        };
      }
      function vb(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new b_.xv({
          selectedImages: e.selectedImages.map(e => function (e, t, r) {
            const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
              s = r?.enforcing;
            return new b_.d({
              uuid: e.uuid,
              path: e.path.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              }),
              dimension: void 0 !== e.dimension ? C_(e.dimension) : void 0,
              mimeType: e.mimeType,
              dataOrBlobId: k_(e.dataOrBlobId, t, r)
            });
          }(e, t, r)),
          invocationContext: void 0 !== e.invocationContext ? Sb(e.invocationContext, t, r) : void 0,
          extraContext: e.extraContext.map(e => e.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })),
          extraContextEntries: e.extraContextEntries.map(e => function (e, t, r) {
            return new b_.o1({
              dataOrBlobId: $_(e.dataOrBlobId, t, r)
            });
          }(e, t, r)),
          files: e.files.map(e => function (e, t, r) {
            const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
              s = r?.enforcing;
            return new b_.OL({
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
            return new b_.Pd({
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
              range: void 0 !== e.range ? i(e.range, t, r) : void 0
            });
          }(e, t, r)),
          terminals: e.terminals.map(e => function (e, t, r) {
            const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
              s = r?.enforcing;
            return new b_.iw({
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
            return new b_.Yc({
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
              range: void 0 !== e.range ? i(e.range, t, r) : void 0
            });
          }(e, t, r)),
          folders: e.folders.map(e => function (e, t, r) {
            const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
              s = r?.enforcing;
            return new b_.Gy({
              path: e.path.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              }),
              relativePath: e.relativePath?.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              }),
              directoryTree: void 0 !== e.directoryTree ? Nu(e.directoryTree, t, r) : void 0
            });
          }(e, t, r)),
          externalLinks: e.externalLinks.map(e => function (e, t, r) {
            const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
              s = r?.enforcing;
            return new b_.Hw({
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
            return new b_.G4({
              rule: void 0 !== e.rule ? Rg(e.rule, t, r) : void 0
            });
          }(e, t, r)),
          gitDiff: void 0 !== e.gitDiff ? j_(e.gitDiff, t, r) : void 0,
          gitDiffFromBranchToMain: void 0 !== e.gitDiffFromBranchToMain ? z_(e.gitDiffFromBranchToMain, t, r) : void 0,
          cursorCommands: e.cursorCommands.map(e => function (e, t, r) {
            const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
              s = r?.enforcing;
            return new b_.Ps({
              name: e.name,
              content: e.content.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              }),
              pluginCapability: void 0 !== e.pluginCapability ? W_(e.pluginCapability, t, r) : void 0,
              fullPath: e.fullPath?.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              }),
              displayName: e.displayName
            });
          }(e, t, r)),
          documentations: e.documentations.map(e => function (e) {
            return new b_.uH({
              docId: e.docId,
              name: e.name
            });
          }(e)),
          uiElements: e.uiElements.map(e => function (e, t, r) {
            const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
              s = r?.enforcing;
            return new b_.wY({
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
            return new b_.x2({
              message: e.message.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              }),
              timestamp: e.timestamp,
              level: e.level,
              clientName: e.clientName,
              sessionId: e.sessionId,
              stackTrace: void 0 !== e.stackTrace ? Z_(e.stackTrace, t, r) : void 0,
              objectDataJson: e.objectDataJson?.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              })
            });
          }(e, t, r)),
          gitCommits: e.gitCommits.map(e => function (e, t, r) {
            const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
              s = r?.enforcing;
            return new b_.rV({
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
            return new b_.AW({
              agentId: e.agentId,
              name: e.name
            });
          }(e)),
          gitPrDiffSelections: e.gitPrDiffSelections.map(e => function (e, t, r) {
            const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
              s = r?.enforcing;
            return new b_.vf({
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
            return new b_.UL({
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
            return new b_.vU({
              name: e.name
            });
          }(e)),
          selectedVideos: e.selectedVideos.map(e => function (e, t, r) {
            const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
              s = r?.enforcing;
            return new b_.zE({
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
              dataOrBlobId: q_(e.dataOrBlobId, t, r)
            });
          }(e, t, r)),
          selectedBrowsers: e.selectedBrowsers.map(e => function (e, t, r) {
            const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
              s = r?.enforcing;
            return new b_.i6({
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
            return new b_.vF({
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
              dataOrBlobId: J_(e.dataOrBlobId, t, r)
            });
          }(e, t, r)),
          selectedSkills: e.selectedSkills.map(e => Mw(e, t, r)),
          recentAgentsContext: void 0 !== e.recentAgentsContext ? V_(e.recentAgentsContext, t, r) : void 0,
          selectedAgenticGitAction: void 0 !== e.selectedAgenticGitAction ? hb(e.selectedAgenticGitAction, t, r) : void 0
        });
      }
      function _b(e, t) {
        return {
          _privacyMode: t,
          data: bb(e.data, t)
        };
      }
      function bb(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "slackThread":
            return {
              case: "slackThread",
              value: Ib(e.value, t)
            };
          case "githubPr":
            return {
              case: "githubPr",
              value: Tb(e.value, t)
            };
          case "ideState":
            return {
              case: "ideState",
              value: Rb(e.value, t)
            };
          case "microsoftTeamsThread":
            return {
              case: "microsoftTeamsThread",
              value: Eb(e.value, t)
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
      function Sb(e, t, r) {
        return new b_.yz({
          data: kb(e.data, t, r)
        });
      }
      function kb(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "slackThread":
            return {
              case: "slackThread",
              value: xb(e.value, t, r)
            };
          case "githubPr":
            return {
              case: "githubPr",
              value: Pb(e.value, t, r)
            };
          case "ideState":
            return {
              case: "ideState",
              value: Bb(e.value, t, r)
            };
          case "microsoftTeamsThread":
            return {
              case: "microsoftTeamsThread",
              value: Cb(e.value, t, r)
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
      function Ib(e, t) {
        return {
          _privacyMode: t,
          thread: (0, n.cZ)(e.thread, n.po.CODE, "thread", t),
          channelName: e.channelName,
          channelPurpose: void 0 !== e.channelPurpose ? (0, n.cZ)(e.channelPurpose, n.po.CODE, "channel_purpose", t) : void 0,
          channelTopic: void 0 !== e.channelTopic ? (0, n.cZ)(e.channelTopic, n.po.CODE, "channel_topic", t) : void 0,
          senderName: void 0 !== e.senderName ? (0, n.cZ)(e.senderName, n.po.CODE, "sender_name", t) : void 0,
          senderId: e.senderId,
          senderType: e.senderType,
          isDirectlyAddressed: e.isDirectlyAddressed
        };
      }
      function xb(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new b_.Rk({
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
      function Eb(e, t) {
        return {
          _privacyMode: t,
          thread: (0, n.cZ)(e.thread, n.po.CODE, "thread", t),
          channelName: e.channelName,
          teamName: e.teamName,
          channelDescription: void 0 !== e.channelDescription ? (0, n.cZ)(e.channelDescription, n.po.CODE, "channel_description", t) : void 0,
          teamDescription: void 0 !== e.teamDescription ? (0, n.cZ)(e.teamDescription, n.po.CODE, "team_description", t) : void 0
        };
      }
      function Cb(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new b_.lG({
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
      function Tb(e, t) {
        return {
          _privacyMode: t,
          title: (0, n.cZ)(e.title, n.po.CODE, "title", t),
          description: (0, n.cZ)(e.description, n.po.CODE, "description", t),
          comments: (0, n.cZ)(e.comments, n.po.CODE, "comments", t),
          ciFailures: void 0 !== e.ciFailures ? (0, n.cZ)(e.ciFailures, n.po.CODE, "ci_failures", t) : void 0,
          codeTourView: void 0 !== e.codeTourView ? Ab(e.codeTourView, t) : void 0
        };
      }
      function Pb(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new b_.KJ({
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
          codeTourView: void 0 !== e.codeTourView ? Jb(e.codeTourView, t, r) : void 0
        });
      }
      function Ab(e, t) {
        return {
          _privacyMode: t,
          headSha: e.headSha,
          currentRevisionId: e.currentRevisionId,
          visibleSectionId: void 0 !== e.visibleSectionId ? (0, n.cZ)(e.visibleSectionId, n.po.CODE, "visible_section_id", t) : void 0,
          visibleStepId: void 0 !== e.visibleStepId ? (0, n.cZ)(e.visibleStepId, n.po.CODE, "visible_step_id", t) : void 0,
          pathScopePrefix: void 0 !== e.pathScopePrefix ? (0, n.cZ)(e.pathScopePrefix, n.po.PATH, "path_scope_prefix", t) : void 0
        };
      }
      function Jb(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new b_.J8({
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
      function Rb(e, t) {
        return {
          _privacyMode: t,
          visibleFiles: e.visibleFiles.map(e => Mb(e, t)),
          recentlyViewedFiles: e.recentlyViewedFiles.map(e => Mb(e, t)),
          currentlyViewedPrs: e.currentlyViewedPrs.map(e => function (e, t) {
            return {
              _privacyMode: t,
              number: e.number,
              url: e.url,
              title: void 0 !== e.title ? (0, n.cZ)(e.title, n.po.CODE, "title", t) : void 0,
              folderPath: void 0 !== e.folderPath ? (0, n.cZ)(e.folderPath, n.po.PATH, "folder_path", t) : void 0,
              summaryJson: void 0 !== e.summaryJson ? (0, n.cZ)(e.summaryJson, n.po.CODE, "summary_json", t) : void 0,
              description: void 0 !== e.description ? (0, n.cZ)(e.description, n.po.CODE, "description", t) : void 0
            };
          }(e, t))
        };
      }
      function Bb(e, t, r) {
        return new b_.CP({
          visibleFiles: e.visibleFiles.map(e => qb(e, t, r)),
          recentlyViewedFiles: e.recentlyViewedFiles.map(e => qb(e, t, r)),
          currentlyViewedPrs: e.currentlyViewedPrs.map(e => function (e, t, r) {
            const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
              s = r?.enforcing;
            return new b_.le({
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
      function Mb(e, t) {
        return {
          _privacyMode: t,
          path: (0, n.cZ)(e.path, n.po.PATH, "path", t),
          relativePath: void 0 !== e.relativePath ? (0, n.cZ)(e.relativePath, n.po.PATH, "relative_path", t) : void 0,
          cursorPosition: void 0 !== e.cursorPosition ? Ob(e.cursorPosition, t) : void 0,
          totalLines: e.totalLines,
          activeCommand: void 0 !== e.activeCommand ? (0, n.cZ)(e.activeCommand, n.po.CODE, "active_command", t) : void 0
        };
      }
      function qb(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new b_.vp({
          path: e.path.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          relativePath: e.relativePath?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          cursorPosition: void 0 !== e.cursorPosition ? Db(e.cursorPosition, t, r) : void 0,
          totalLines: e.totalLines,
          activeCommand: e.activeCommand?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function Ob(e, t) {
        return {
          _privacyMode: t,
          line: e.line,
          text: (0, n.cZ)(e.text, n.po.CODE, "text", t)
        };
      }
      function Db(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new b_.rY({
          line: e.line,
          text: e.text.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      var Nb = r(48331),
        Ub = r(81563),
        Fb = r(67918);
      function $b(e, t) {
        return {
          _privacyMode: t,
          line: e.line,
          column: e.column
        };
      }
      function Lb(e, t, r) {
        return new Fb.Yd({
          line: e.line,
          column: e.column
        });
      }
      function jb(e, t) {
        return {
          _privacyMode: t,
          cwd: (0, n.cZ)(e.cwd, n.po.PATH, "cwd", t),
          ref: e.ref,
          baseRef: e.baseRef,
          mergeBase: e.mergeBase,
          targetPaths: e.targetPaths.map(e => (0, n.cZ)(e, n.po.PATH, "target_paths", t)),
          unifiedContextLines: e.unifiedContextLines,
          maxUntrackedFiles: e.maxUntrackedFiles,
          submoduleRecurseDepth: e.submoduleRecurseDepth,
          includeSpaceChanges: e.includeSpaceChanges,
          committedOnly: e.committedOnly,
          computePatchId: e.computePatchId,
          returnHeadSha: e.returnHeadSha,
          maxResponseBytes: e.maxResponseBytes,
          maxFilesWithContents: e.maxFilesWithContents,
          maxContentBytes: e.maxContentBytes,
          outputFormat: e.outputFormat
        };
      }
      function Gb(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Fb.Vq({
          cwd: e.cwd.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          ref: e.ref,
          baseRef: e.baseRef,
          mergeBase: e.mergeBase,
          targetPaths: e.targetPaths.map(e => e.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })),
          unifiedContextLines: e.unifiedContextLines,
          maxUntrackedFiles: e.maxUntrackedFiles,
          submoduleRecurseDepth: e.submoduleRecurseDepth,
          includeSpaceChanges: e.includeSpaceChanges,
          committedOnly: e.committedOnly,
          computePatchId: e.computePatchId,
          returnHeadSha: e.returnHeadSha,
          maxResponseBytes: e.maxResponseBytes,
          maxFilesWithContents: e.maxFilesWithContents,
          maxContentBytes: e.maxContentBytes,
          outputFormat: e.outputFormat
        });
      }