async function uS_(e, t, n) {
  if (!e.tool.case || !e.tool.value.result?.result?.case) return null;
  const i = new PR({
    toolCallId: t
  });
  switch (e.tool.case) {
    case "readToolCall":
      {
        const r = e.tool.value;
        if (i.tool = ct.READ_FILE_V2, r.result?.result?.case === "success") {
          const s = r.result.result.value.output;
          if (s?.case === "content" || s?.case === "contentBlobId") {
            const o = s?.case === "content" ? s.value.replace(/(^|\n)\s+\d+\|/g, "$1") : "";
            i.result = {
              case: "readFileV2Result",
              value: new JPe({
                contents: o,
                totalLinesInFile: r.result.result.value.totalLines
              })
            };
          } else (s?.case === "data" || s?.case === "dataBlobId") && (i.result = {
            case: "readFileV2Result",
            value: new JPe({
              contents: "[Image file - binary data]",
              totalLinesInFile: 0
            })
          });
        } else r.result?.result?.case === "error" && (i.result = {
          case: "readFileV2Result",
          value: new JPe({
            contents: `Error: ${r.result.result.value.errorMessage}`,
            totalLinesInFile: 0
          })
        });
        break;
      }
    case "deleteToolCall":
      {
        i.tool = ct.DELETE_FILE, i.result = {
          case: "deleteFileResult",
          value: new Tkt()
        };
        break;
      }
    case "lsToolCall":
      {
        const r = e.tool.value;
        i.tool = ct.LIST_DIR_V2;
        const s = new NHt();
        r.result && r.result.result.case === "success" && r.result.result.value.directoryTreeRoot && (s.directoryTreeRoot = r.result.result.value.directoryTreeRoot), i.result = {
          case: "listDirV2Result",
          value: s
        };
        break;
      }
    case "grepToolCall":
      {
        const r = e.tool.value;
        i.tool = ct.RIPGREP_RAW_SEARCH, i.result = {
          case: "ripgrepRawSearchResult",
          value: pS_(r)
        };
        break;
      }
    case "globToolCall":
      {
        const r = e.tool.value;
        i.tool = ct.GLOB_FILE_SEARCH;
        const s = new nPn();
        if (r.result?.result?.case === "success") {
          const o = r.result.result.value,
            a = new H8i({
              absPath: o.path,
              files: o.files.map(c => {
                const l = new $8i();
                return l.relPath = c, l;
              }),
              totalFiles: nm(o.totalFiles),
              ripgrepTruncated: o.ripgrepTruncated
            });
          s.directories = [a];
        }
        i.result = {
          case: "globFileSearchResult",
          value: s
        };
        break;
      }
    case "semSearchToolCall":
      {
        const r = e.tool.value;
        i.tool = ct.SEMANTIC_SEARCH_FULL;
        const s = new THt();
        if (r.result?.result?.case === "success") {
          const o = r.result.result.value;
          o.codeResults && o.codeResults.length > 0 ? s.codeResults = o.codeResults.map(a => new _F({
            codeBlock: a.codeBlock ? new EM({
              relativeWorkspacePath: a.codeBlock.relativeWorkspacePath,
              contents: a.codeBlock.contents,
              range: a.codeBlock.range,
              signatures: a.codeBlock.signatures,
              overrideContents: a.codeBlock.overrideContents,
              originalContents: a.codeBlock.originalContents,
              detailedLines: a.codeBlock.detailedLines,
              fileGitContext: a.codeBlock.fileGitContext
            }) : void 0,
            score: a.score
          })) : s.codeResults = [];
        } else r.result?.result?.case === "error" ? s.codeResults = [] : s.codeResults = [];
        i.result = {
          case: "semanticSearchFullResult",
          value: s
        };
        break;
      }
    case "readLintsToolCall":
      {
        const r = e.tool.value;
        i.tool = ct.READ_LINTS;
        const s = new zDn();
        if (r.result?.result?.case === "success") {
          const o = r.result.result.value;
          s.linterErrorsByFile = o.fileDiagnostics?.map(a => new mN({
            relativeWorkspacePath: a.path,
            errors: a.diagnostics?.map(l => {
              const u = new xee({
                message: l.message,
                source: l.source,
                severity: l.severity
              });
              return l.range && (u.range = new GV({
                startPosition: new L6({
                  line: l.range.start?.line || 0,
                  column: l.range.start?.column || 0
                }),
                endPosition: new L6({
                  line: l.range.end?.line || 0,
                  column: l.range.end?.column || 0
                })
              })), u;
            }) || []
          })) || [];
        } else r.result?.result?.case === "error" ? s.linterErrorsByFile = [] : s.linterErrorsByFile = [];
        i.result = {
          case: "readLintsResult",
          value: s
        };
        break;
      }
    case "getMcpToolsToolCall":
      {
        const r = e.tool.value;
        i.tool = ct.GET_MCP_TOOLS;
        const s = new UDn();
        if (r.result?.result?.case === "success") {
          const o = r.result.result.value;
          s.content = o.content, s.outputFilePath = o.outputFilePath;
          try {
            n.invokeFunction(c => c.get($0)).recordGetMcpToolsDiscoveryFreshness();
          } catch (a) {
            const c = a instanceof Error ? a.name : typeof a;
            n.invokeFunction(l => l.get(Gn).warn(`[agentTranslationUtils] Failed to record MCP tools discovery freshness (errorType=${c}).`));
          }
        } else r.result?.result?.case === "error" && (s.content = `Error: ${r.result.result.value.error}`);
        i.result = {
          case: "getMcpToolsResult",
          value: s
        };
        break;
      }
    case "mcpToolCall":
      {
        const r = e.tool.value;
        i.tool = ct.MCP;
        const s = new NDn();
        if (r.result?.result?.case === "success") {
          const o = r.result.result.value,
            a = [];
          for (const u of o.content) if (u.content?.case === "text") {
            if (u.content.value.outputLocation !== void 0) {
              const h = u.content.value.outputLocation;
              a.push({
                type: "text",
                text: `Output has been written to: ${h.filePath} (${h.sizeBytes} bytes, ${h.lineCount} lines)`
              });
            } else a.push({
              type: "text",
              text: u.content.value.text
            });
          } else if (u.content?.case === "image") {
            const h = u.content.value,
              p = h.data;
            let g = "";
            for (let v = 0; v < p.length; v++) g += String.fromCharCode(p[v]);
            const f = btoa(g);
            a.push({
              type: "image",
              data: f,
              mimeType: h.mimeType || "png"
            });
          }
          const c = o.structuredContent?.toJson(),
            l = {
              content: a
            };
          c && typeof c == "object" && !Array.isArray(c) && (l.structuredContent = c), s.result = JSON.stringify(l);
        } else r.result?.result?.case === "error" ? s.result = `Error: ${r.result.result.value.error}` : r.result?.result?.case === "rejected" && (s.result = `Rejected: ${r.result.result.value.reason}`);
        i.result = {
          case: "mcpResult",
          value: s
        };
        break;
      }
    case "webSearchToolCall":
      {
        const r = e.tool.value;
        if (i.tool = ct.WEB_SEARCH, r.result?.result?.case === "success") {
          const s = r.result.result.value.references.map(a => new k8i({
              title: a.title,
              url: a.url,
              chunk: a.chunk
            })),
            o = new Ikt({
              references: s,
              isFinal: !0,
              rejected: !1
            });
          i.result = {
            case: "webSearchResult",
            value: o
          };
        } else r.result?.result?.case === "rejected" ? i.result = {
          case: "webSearchResult",
          value: new Ikt({
            references: [],
            isFinal: !0,
            rejected: !0
          })
        } : r.result?.result?.case === "error" && (i.result = {
          case: "webSearchResult",
          value: new Ikt({
            references: [],
            isFinal: !0,
            rejected: !1
          })
        });
        break;
      }
    case "webFetchToolCall":
      {
        const r = e.tool.value;
        if (i.tool = ct.WEB_FETCH, r.result?.result?.case === "success") {
          const s = r.result.result.value;
          i.result = {
            case: "webFetchResult",
            value: new UHt({
              url: s.url,
              markdown: s.markdown
            })
          };
        } else if (r.result?.result?.case === "error") {
          const s = r.result.result.value;
          i.result = {
            case: "webFetchResult",
            value: new UHt({
              url: s.url,
              error: s.error
            })
          };
        }
        break;
      }
    case "listMcpResourcesToolCall":
      {
        const r = e.tool.value;
        i.tool = ct.LIST_MCP_RESOURCES;
        const s = new ODn();
        if (r.result?.result?.case === "success") {
          const o = r.result.result.value;
          s.resources = o.resources.map(a => new w8i({
            uri: a.uri,
            name: a.name,
            description: a.description,
            mimeType: a.mimeType,
            server: a.server,
            annotations: a.annotations || {}
          }));
        }
        i.result = {
          case: "listMcpResourcesResult",
          value: s
        };
        break;
      }
    case "readMcpResourceToolCall":
      {
        const r = e.tool.value;
        i.tool = ct.READ_MCP_RESOURCE;
        const s = new FDn();
        if (r.result?.result?.case === "success") {
          const o = r.result.result.value;
          s.uri = o.uri, s.name = o.name, s.description = o.description, s.mimeType = o.mimeType, o.content?.case === "text" ? s.content = {
            case: "text",
            value: o.content.value
          } : o.content?.case === "blob" && (s.content = {
            case: "blob",
            value: o.content.value
          });
        }
        i.result = {
          case: "readMcpResourceResult",
          value: s
        };
        break;
      }
    case "applyAgentDiffToolCall":
      {
        const r = e.tool.value;
        i.tool = ct.APPLY_AGENT_DIFF;
        const s = new hDn();
        r.result?.result?.case === "success" ? s.result = {
          case: "success",
          value: r.result.result.value
        } : r.result?.result?.case === "error" && (s.result = {
          case: "error",
          value: r.result.result.value
        }), i.result = {
          case: "applyAgentDiffResult",
          value: s
        };
        break;
      }
    case "askQuestionToolCall":
      {
        const r = e.tool.value;
        if (i.tool = ct.ASK_QUESTION, r.result?.result?.case === "success") {
          const s = r.result.result.value,
            o = new dte({
              answers: s.answers.map(a => ({
                questionId: a.questionId,
                selectedOptionIds: a.selectedOptionIds,
                freeformText: a.freeformText
              }))
            });
          i.result = {
            case: "askQuestionResult",
            value: o
          };
        } else r.result?.result?.case === "error" ? i.result = {
          case: "askQuestionResult",
          value: new dte({
            answers: []
          })
        } : r.result?.result?.case === "rejected" ? i.result = {
          case: "askQuestionResult",
          value: new dte({
            answers: []
          })
        } : i.result = {
          case: "askQuestionResult",
          value: new dte({
            answers: []
          })
        };
        break;
      }
    case "switchModeToolCall":
      {
        const r = e.tool.value;
        if (i.tool = ct.SWITCH_MODE, r.result?.result?.case === "success") {
          const s = r.result.result.value,
            o = new FHt({
              fromModeId: s.fromModeId,
              toModeId: s.toModeId,
              autoApproved: !1,
              userApproved: !0
            });
          i.result = {
            case: "switchModeResult",
            value: o
          };
        } else {
          const s = new FHt({
            fromModeId: r.args?.targetModeId ?? "",
            toModeId: r.args?.targetModeId ?? "",
            autoApproved: !1,
            userApproved: !1
          });
          i.result = {
            case: "switchModeResult",
            value: s
          };
        }
        break;
      }
    case "mcpAuthToolCall":
      {
        const r = e.tool.value;
        i.tool = ct.MCP_AUTH;
        const s = new uoe();
        r.result?.result?.case === "success" ? (s.success = !0, s.message = `Successfully authenticated MCP server: ${r.result.result.value.serverIdentifier}`) : r.result?.result?.case === "error" ? (s.success = !1, s.message = `Error: ${r.result.result.value.error}`) : r.result?.result?.case === "rejected" && (s.success = !1, s.message = `Rejected: ${r.result.result.value.reason}`), i.result = {
          case: "mcpAuthResult",
          value: s
        };
        break;
      }
    case "connectScmToolCall":
      {
        const r = e.tool.value;
        i.tool = ct.CONNECT_SCM;
        const s = new aPn();
        r.result?.result?.case === "success" ? (s.success = !0, s.message = "Successfully connected GitHub") : r.result?.result?.case === "error" ? (s.success = !1, s.message = `Error: ${r.result.result.value.error}`) : r.result?.result?.case === "rejected" && (s.success = !1, s.message = `Skipped: ${r.result.result.value.reason}`), i.result = {
          case: "connectScmResult",
          value: s
        };
        break;
      }
    case "computerUseToolCall":
      {
        const r = e.tool.value;
        if (i.tool = ct.COMPUTER_USE, r.result?.result?.case === "success") {
          const s = new BHt({
            result: {
              case: "success",
              value: r.result.result.value
            }
          });
          i.result = {
            case: "computerUseResult",
            value: s
          };
        } else if (r.result?.result?.case === "error") {
          const s = new BHt({
            result: {
              case: "error",
              value: r.result.result.value
            }
          });
          i.result = {
            case: "computerUseResult",
            value: s
          };
        }
        break;
      }
    case "generateImageToolCall":
      {
        const r = e.tool.value;
        i.tool = ct.GENERATE_IMAGE;
        const s = r.result?.result;
        s?.case && (i.result = {
          case: "generateImageResult",
          value: new KUe({
            result: s
          })
        });
        break;
      }
    case "writeShellStdinToolCall":
      {
        const r = e.tool.value;
        i.tool = ct.WRITE_SHELL_STDIN, r.result?.result?.case === "success" ? i.result = {
          case: "writeShellStdinResult",
          value: new bkt({
            result: {
              case: "success",
              value: r.result.result.value
            }
          })
        } : r.result?.result?.case === "error" && (i.result = {
          case: "writeShellStdinResult",
          value: new bkt({
            result: {
              case: "error",
              value: r.result.result.value
            }
          })
        });
        break;
      }
    case "recordScreenToolCall":
      {
        const r = e.tool.value;
        i.tool = ct.RECORD_SCREEN, r.result && (i.result = {
          case: "recordScreenResult",
          value: new pHt(r.result)
        });
        break;
      }
    case "searchConversationsToolCall":
      {
        i.tool = ct.UNSPECIFIED;
        break;
      }
    case "createGoalToolCall":
    case "updateGoalToolCall":
      i.tool = ct.UNSPECIFIED;
      break;
    case "editToolCall":
      {
        const r = e.tool.value;
        if (i.tool = ct.EDIT_FILE_V2, r.result?.result?.case === "success") {
          const s = r.result.result.value,
            {
              beforeContent: o,
              afterContent: a
            } = VTo({
              beforeFullFileContent: s.beforeFullFileContent,
              afterFullFileContent: s.afterFullFileContent,
              diffString: s.diffString,
              streamingDiffString: r.args?.streamContent
            });
          let c, l;
          if (a !== void 0) {
            const u = n.invokeFunction(f => f.get(_n));
            if (o !== void 0) {
              const f = t7e.serialize(o);
              c = `composer.content.${av(await Poe(f))}`, (await u.cursorDiskKVGet(c)) === void 0 && (await u.cursorDiskKVSet(c, o));
            }
            const h = t7e.serialize(a);
            l = `composer.content.${av(await Poe(h))}`, (await u.cursorDiskKVGet(l)) === void 0 && (await u.cursorDiskKVSet(l, a));
          }
          i.result = {
            case: "editFileV2Result",
            value: new QPe({
              beforeContentId: c,
              afterContentId: l
            })
          };
        } else (r.result?.result?.case === "error" || r.result?.result?.case === "fileNotFound" || r.result?.result?.case === "readPermissionDenied" || r.result?.result?.case === "writePermissionDenied" || r.result?.result?.case === "rejected") && (i.result = {
          case: "editFileV2Result",
          value: new QPe()
        });
        break;
      }
    case "shellToolCall":
      {
        const r = e.tool.value;
        if (i.tool = ct.RUN_TERMINAL_COMMAND_V2, r.result?.result?.case === "success") {
          const s = r.result.result.value;
          C1h(s);
          const o = s.shellId !== void 0 && s.shellId > 0 ? s.shellId : void 0,
            a = s.outputLocation ? new LDn(s.outputLocation) : void 0,
            c = s.interleavedOutput || (s.stdout && s.stderr ? `${s.stdout}
${s.stderr}` : s.stdout || s.stderr || "");
          i.result = {
            case: "runTerminalCommandV2Result",
            value: new Iq({
              output: c,
              exitCode: s.exitCode,
              rejected: !1,
              outputLocation: a,
              backgroundShellId: o,
              poppedOutIntoBackground: o !== void 0,
              isRunningInBackground: o !== void 0
            })
          };
        } else if (r.result?.result?.case === "failure") {
          const s = r.result.result.value;
          C1h(s);
          const o = s.outputLocation ? new LDn(s.outputLocation) : void 0,
            a = s.interleavedOutput || (s.stdout && s.stderr ? `${s.stdout}
${s.stderr}` : s.stdout || s.stderr || "");
          i.result = {
            case: "runTerminalCommandV2Result",
            value: new Iq({
              output: a,
              exitCode: s.exitCode,
              rejected: !1,
              outputLocation: o
            })
          };
        } else if (r.result?.result?.case === "rejected") {
          const s = r.result.result.value;
          i.result = {
            case: "runTerminalCommandV2Result",
            value: new Iq({
              output: `Rejected: ${s.reason}`,
              exitCode: 1,
              rejected: !0
            })
          };
        } else if (r.result?.result?.case === "spawnError") {
          const s = r.result.result.value;
          i.result = {
            case: "runTerminalCommandV2Result",
            value: new Iq({
              output: s.error || "",
              exitCode: 1,
              rejected: !1
            })
          };
        } else if (r.result?.result?.case === "timeout") {
          const o = r.result.result.value.timeoutMs,
            a = typeof o == "number" && o > 0 ? w1h(o) : void 0;
          i.result = {
            case: "runTerminalCommandV2Result",
            value: new Iq({
              output: a ? `Timed out after ${a}` : "Command timed out",
              exitCode: 1,
              rejected: !1
            })
          };
        } else r.result?.result?.case === "permissionDenied" && (i.result = {
          case: "runTerminalCommandV2Result",
          value: new Iq({
            output: "",
            exitCode: 1,
            rejected: !1
          })
        });
        break;
      }
    case "updateTodosToolCall":
      {
        const r = e.tool.value;
        if (i.tool = ct.TODO_WRITE, r.result?.result?.case === "success") {
          const s = r.result.result.value,
            o = r.args?.merge ?? !0;
          i.result = {
            case: "todoWriteResult",
            value: new QUe({
              success: !0,
              finalTodos: (s.todos ?? []).map(a => new Dx({
                id: a.id,
                content: a.content,
                status: Der(a.status),
                dependencies: a.dependencies
              })),
              readyTaskIds: [],
              needsInProgressTodos: !1,
              wasMerge: o
            })
          };
        } else r.result?.result?.case === "error" && (i.result = {
          case: "todoWriteResult",
          value: new QUe({
            success: !1,
            finalTodos: [],
            readyTaskIds: [],
            needsInProgressTodos: !1,
            wasMerge: !1
          })
        });
        break;
      }
    case "createPlanToolCall":
      {
        const r = e.tool.value;
        i.tool = ct.CREATE_PLAN, r.result?.result?.case === "success" ? i.result = {
          case: "createPlanResult",
          value: new Mkt({
            result: {
              case: "accepted",
              value: {}
            }
          })
        } : r.result?.result?.case === "error" && (i.result = {
          case: "createPlanResult",
          value: new Mkt({
            result: {
              case: "rejected",
              value: {}
            }
          })
        });
        break;
      }
    case "taskToolCall":
      {
        const r = e.tool.value;
        if (i.tool = ct.TASK_V2, r.result?.result?.case === "success") {
          const s = r.result.result.value;
          i.result = {
            case: "taskV2Result",
            value: new ZUe({
              agentId: s.agentId,
              isBackground: s.isBackground,
              cloudAgentBcId: r.cloudAgentBcId
            })
          };
        } else r.result?.result?.case === "error" && (i.result = {
          case: "taskV2Result",
          value: new ZUe({
            cloudAgentBcId: r.cloudAgentBcId
          })
        });
        break;
      }
    case "aiAttributionToolCall":
      {
        const r = e.tool.value;
        i.tool = ct.AI_ATTRIBUTION, r.result?.result?.case === "success" && (i.result = {
          case: "aiAttributionResult",
          value: r.result
        });
        break;
      }
    case "reflectToolCall":
      {
        i.tool = ct.REFLECT;
        break;
      }
    case "awaitToolCall":
      {
        i.tool = ct.AWAIT;
        break;
      }
    case "setActiveBranchToolCall":
      {
        i.tool = ct.UNSPECIFIED;
        break;
      }
    case "prManagementToolCall":
      {
        i.tool = ct.UNSPECIFIED;
        break;
      }
    case "editPrLabelsToolCall":
      {
        i.tool = ct.UNSPECIFIED;
        break;
      }
    case "fetchCloudAgentDataToolCall":
      {
        i.tool = ct.UNSPECIFIED;
        break;
      }
    case "getAgentStatusToolCall":
    case "sendToAgentToolCall":
    case "readAgentTranscriptToolCall":
    case "createAgentToolCall":
    case "stopAgentToolCall":
    case "listTrackedTasksToolCall":
    case "createTrackedTasksToolCall":
    case "updateTrackedTasksToolCall":
    case "deleteTrackedTasksToolCall":
    case "updateTrackedTaskStatusesToolCall":
      {
        i.tool = ct.UNSPECIFIED;
        break;
      }
    case "communicateUpdateToolCall":
      {
        i.tool = ct.UNSPECIFIED;
        break;
      }
    case "sendFinalSummaryToolCall":
      {
        i.tool = ct.UNSPECIFIED;
        break;
      }
    case "sendMessageToolCall":
      {
        i.tool = ct.UNSPECIFIED;
        break;
      }
    case "sendToUserToolCall":
      {
        i.tool = ct.SEND_TO_USER;
        break;
      }
    case "writeCanvasToolCall":
    case "readCanvasToolCall":
    case "generateVideoToolCall":
    case "xSearchToolCall":
      {
        i.tool = ct.UNSPECIFIED;
        break;
      }
    case "updateOriginPrCodeTourToolCall":
    case "getOriginPrCodeTourToolCall":
      {
        i.tool = ct.UNSPECIFIED;
        break;
      }
    case "recordCiInvestigationFindingsToolCall":
      {
        i.tool = ct.UNSPECIFIED;
        break;
      }
    case "piReadToolCall":
    case "piBashToolCall":
    case "piEditToolCall":
    case "piWriteToolCall":
    case "piGrepToolCall":
    case "piFindToolCall":
    case "piLsToolCall":
      {
        i.tool = ct.UNSPECIFIED;
        break;
      }
    case "readTodosToolCall":
    case "fetchToolCall":
    case "setupVmEnvironmentToolCall":
    case "truncatedToolCall":
    case "startGrindExecutionToolCall":
    case "startGrindPlanningToolCall":
    case "reportBugfixResultsToolCall":
    case "blameByFilePathToolCall":
    case "reportBugToolCall":
    case "replaceEnvToolCall":
      throw new Error(`Unsupported tool type for result translation: ${e.tool.case}`);
    default:
      {
        const r = e.tool;
        throw new Error(`Unsupported tool type in convertToolCallToResult: ${JSON.stringify(r)}`);
      }
  }
  return i;
}
function dS_(e, t) {
  switch (t) {
    case "readToolCall":
      return "read_file_v2";
    case "deleteToolCall":
      return "delete_file";
    case "lsToolCall":
      return "list_dir_v2";
    case "grepToolCall":
      return "ripgrep_raw_search";
    case "globToolCall":
      return "glob_file_search";
    case "semSearchToolCall":
      return "semantic_search_full";
    case "readLintsToolCall":
      return "read_lints";
    case "getMcpToolsToolCall":
      return "get_mcp_tools";
    case "mcpToolCall":
      {
        if (e.tool.case === "mcpToolCall") {
          const n = e.tool.value.args,
            i = n?.providerIdentifier || "",
            r = n?.toolName || n?.name || "";
          return `mcp-${i}-${r}`;
        }
        return "mcp";
      }
    case "webSearchToolCall":
      return "web_search";
    case "webFetchToolCall":
      return "web_fetch";
    case "listMcpResourcesToolCall":
      return "list_mcp_resources";
    case "readMcpResourceToolCall":
      return "fetch_mcp_resource";
    case "applyAgentDiffToolCall":
      return "apply_agent_diff";
    case "askQuestionToolCall":
      return "ask_question";
    case "switchModeToolCall":
      return "switch_mode";
    case "mcpAuthToolCall":
      return "mcp_auth";
    case "connectScmToolCall":
      return "connect_scm";
    case "computerUseToolCall":
      return "computer_use";
    case "generateImageToolCall":
      return "generate_image";
    case "writeShellStdinToolCall":
      return "write_shell_stdin";
    case "recordScreenToolCall":
      return "record_screen";
    case "searchConversationsToolCall":
      return "search_conversations";
    case "createGoalToolCall":
      return "create_goal";
    case "updateGoalToolCall":
      return "update_goal";
    case "editToolCall":
      return "edit_file_v2";
    case "shellToolCall":
      return "run_terminal_command_v2";
    case "updateTodosToolCall":
      return "todo_write";
    case "createPlanToolCall":
      return "create_plan";
    case "taskToolCall":
      return "task_v2";
    case "readTodosToolCall":
      return "todo_read";
    case "fetchToolCall":
      return "fetch";
    case "reflectToolCall":
      return "reflect";
    case "awaitToolCall":
      return "await";
    case "setupVmEnvironmentToolCall":
      return "setup_vm_environment";
    case "replaceEnvToolCall":
      return "replace_env";
    case "truncatedToolCall":
      return "truncated";
    case "startGrindExecutionToolCall":
      return "start_grind_execution";
    case "startGrindPlanningToolCall":
      return "start_grind_planning";
    case "reportBugfixResultsToolCall":
      return "report_bugfix_results";
    case "aiAttributionToolCall":
      return "ai_attribution";
    case "prManagementToolCall":
      return "pr_management";
    case "editPrLabelsToolCall":
      return "edit_pr_labels";
    case "fetchCloudAgentDataToolCall":
      return "fetch_cloud_agent_data";
    case "blameByFilePathToolCall":
      return "blame_by_file_path";
    case "reportBugToolCall":
      return "report_bug";
    case "setActiveBranchToolCall":
      return "set_active_branch";
    case "communicateUpdateToolCall":
      return "update_current_step";
    case "sendFinalSummaryToolCall":
      return "send_final_summary";
    case "sendMessageToolCall":
      return "SendMessage";
    case "sendToUserToolCall":
      return "send_to_user";
    case "updateOriginPrCodeTourToolCall":
      return "UpdatePrCodeTour";
    case "getOriginPrCodeTourToolCall":
      return "GetPrCodeTour";
    case "writeCanvasToolCall":
      return "write_canvas";
    case "readCanvasToolCall":
      return "read_canvas";
    case "generateVideoToolCall":
      return "generate_video";
    case "xSearchToolCall":
      return "x_search";
    case "recordCiInvestigationFindingsToolCall":
      return "record_ci_investigation_findings";
    case "getAgentStatusToolCall":
      return "get_agent_status";
    case "sendToAgentToolCall":
      return "send_to_agent";
    case "readAgentTranscriptToolCall":
      return "read_agent_transcript";
    case "createAgentToolCall":
      return "create_agent";
    case "stopAgentToolCall":
      return "stop_agent";
    case "listTrackedTasksToolCall":
      return "list_tracked_tasks";
    case "createTrackedTasksToolCall":
      return "create_tracked_tasks";
    case "updateTrackedTasksToolCall":
      return "update_tracked_tasks";
    case "deleteTrackedTasksToolCall":
      return "delete_tracked_tasks";
    case "updateTrackedTaskStatusesToolCall":
      return "update_tracked_task_statuses";
    case "piReadToolCall":
      return "pi_read_tool_call";
    case "piBashToolCall":
      return "pi_bash_tool_call";
    case "piEditToolCall":
      return "pi_edit_tool_call";
    case "piWriteToolCall":
      return "pi_write_tool_call";
    case "piGrepToolCall":
      return "pi_grep_tool_call";
    case "piFindToolCall":
      return "pi_find_tool_call";
    case "piLsToolCall":
      return "pi_ls_tool_call";
    default:
      {
        const n = t;
        throw new Error(`Unsupported tool type in extractToolName: ${n}`);
      }
  }
}