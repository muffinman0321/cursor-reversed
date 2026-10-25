async function VGk(t, e, n) {
  if (!t.tool.case || !t.tool.value.result?.result?.case) return null;
  const i = new O3({
    toolCallId: e
  });
  switch (t.tool.case) {
    case "readToolCall":
      {
        const r = t.tool.value;
        if (i.tool = St.READ_FILE_V2, r.result?.result?.case === "success") {
          const s = r.result.result.value.output;
          if (s?.case === "content" || s?.case === "contentBlobId") {
            const o = s?.case === "content" ? s.value.replace(/(^|\n)\s+\d+\|/g, "$1") : "";
            i.result = {
              case: "readFileV2Result",
              value: new j$e({
                contents: o,
                totalLinesInFile: r.result.result.value.totalLines
              })
            };
          } else (s?.case === "data" || s?.case === "dataBlobId") && (i.result = {
            case: "readFileV2Result",
            value: new j$e({
              contents: "[Image file - binary data]",
              totalLinesInFile: 0
            })
          });
        } else r.result?.result?.case === "error" && (i.result = {
          case: "readFileV2Result",
          value: new j$e({
            contents: `Error: ${r.result.result.value.errorMessage}`,
            totalLinesInFile: 0
          })
        });
        break;
      }
    case "deleteToolCall":
      {
        i.tool = St.DELETE_FILE, i.result = {
          case: "deleteFileResult",
          value: new _Bt()
        };
        break;
      }
    case "lsToolCall":
      {
        const r = t.tool.value;
        i.tool = St.LIST_DIR_V2;
        const s = new kgn();
        r.result && r.result.result.case === "success" && r.result.result.value.directoryTreeRoot && (s.directoryTreeRoot = r.result.result.value.directoryTreeRoot), i.result = {
          case: "listDirV2Result",
          value: s
        };
        break;
      }
    case "grepToolCall":
      {
        const r = t.tool.value;
        i.tool = St.RIPGREP_RAW_SEARCH, i.result = {
          case: "ripgrepRawSearchResult",
          value: XGk(r)
        };
        break;
      }
    case "globToolCall":
      {
        const r = t.tool.value;
        i.tool = St.GLOB_FILE_SEARCH;
        const s = new Zri();
        if (r.result?.result?.case === "success") {
          const o = r.result.result.value,
            a = new LCr({
              absPath: o.path,
              files: o.files.map(l => {
                const c = new NCr();
                return c.relPath = l, c;
              }),
              totalFiles: vg(o.totalFiles),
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
        const r = t.tool.value;
        i.tool = St.SEMANTIC_SEARCH_FULL;
        const s = new hgn();
        if (r.result?.result?.case === "success") {
          const o = r.result.result.value;
          o.codeResults && o.codeResults.length > 0 ? s.codeResults = o.codeResults.map(a => new Z9({
            codeBlock: a.codeBlock ? new VN({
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
        const r = t.tool.value;
        i.tool = St.READ_LINTS;
        const s = new Wri();
        if (r.result?.result?.case === "success") {
          const o = r.result.result.value;
          s.linterErrorsByFile = o.fileDiagnostics?.map(a => new rF({
            relativeWorkspacePath: a.path,
            errors: a.diagnostics?.map(c => {
              const u = new qde({
                message: c.message,
                source: c.source,
                severity: c.severity
              });
              return c.range && (u.range = new Pte({
                startPosition: new pW({
                  line: c.range.start?.line || 0,
                  column: c.range.start?.column || 0
                }),
                endPosition: new pW({
                  line: c.range.end?.line || 0,
                  column: c.range.end?.column || 0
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
        const r = t.tool.value;
        i.tool = St.GET_MCP_TOOLS;
        const s = new Lri();
        if (r.result?.result?.case === "success") {
          const o = r.result.result.value;
          s.content = o.content, s.outputFilePath = o.outputFilePath;
          try {
            n.invokeFunction(l => l.get(Iw)).recordGetMcpToolsDiscoveryFreshness();
          } catch (a) {
            const l = a instanceof Error ? a.name : typeof a;
            n.invokeFunction(c => c.get(Ni).warn(`[agentTranslationUtils] Failed to record MCP tools discovery freshness (errorType=${l}).`));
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
        const r = t.tool.value;
        i.tool = St.MCP;
        const s = new Pri();
        if (r.result?.result?.case === "success") {
          const o = r.result.result.value,
            a = [];
          for (const u of o.content) if (u.content?.case === "text") {
            if (u.content.value.outputLocation !== void 0) {
              const d = u.content.value.outputLocation;
              a.push({
                type: "text",
                text: `Output has been written to: ${d.filePath} (${d.sizeBytes} bytes, ${d.lineCount} lines)`
              });
            } else a.push({
              type: "text",
              text: u.content.value.text
            });
          } else if (u.content?.case === "image") {
            const d = u.content.value,
              h = d.data;
            let p = "";
            for (let g = 0; g < h.length; g++) p += String.fromCharCode(h[g]);
            const f = btoa(p);
            a.push({
              type: "image",
              data: f,
              mimeType: d.mimeType || "png"
            });
          }
          const l = o.structuredContent?.toJson(),
            c = {
              content: a
            };
          l && typeof l == "object" && !Array.isArray(l) && (c.structuredContent = l), s.result = JSON.stringify(c);
        } else r.result?.result?.case === "error" ? s.result = `Error: ${r.result.result.value.error}` : r.result?.result?.case === "rejected" && (s.result = `Rejected: ${r.result.result.value.reason}`);
        i.result = {
          case: "mcpResult",
          value: s
        };
        break;
      }
    case "webSearchToolCall":
      {
        const r = t.tool.value;
        if (i.tool = St.WEB_SEARCH, r.result?.result?.case === "success") {
          const s = r.result.result.value.references.map(a => new gCr({
              title: a.title,
              url: a.url,
              chunk: a.chunk
            })),
            o = new yBt({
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
          value: new yBt({
            references: [],
            isFinal: !0,
            rejected: !0
          })
        } : r.result?.result?.case === "error" && (i.result = {
          case: "webSearchResult",
          value: new yBt({
            references: [],
            isFinal: !0,
            rejected: !1
          })
        });
        break;
      }
    case "webFetchToolCall":
      {
        const r = t.tool.value;
        if (i.tool = St.WEB_FETCH, r.result?.result?.case === "success") {
          const s = r.result.result.value;
          i.result = {
            case: "webFetchResult",
            value: new Egn({
              url: s.url,
              markdown: s.markdown
            })
          };
        } else if (r.result?.result?.case === "error") {
          const s = r.result.result.value;
          i.result = {
            case: "webFetchResult",
            value: new Egn({
              url: s.url,
              error: s.error
            })
          };
        }
        break;
      }
    case "listMcpResourcesToolCall":
      {
        const r = t.tool.value;
        i.tool = St.LIST_MCP_RESOURCES;
        const s = new Mri();
        if (r.result?.result?.case === "success") {
          const o = r.result.result.value;
          s.resources = o.resources.map(a => new vCr({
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
        const r = t.tool.value;
        i.tool = St.READ_MCP_RESOURCE;
        const s = new Dri();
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
        const r = t.tool.value;
        i.tool = St.APPLY_AGENT_DIFF;
        const s = new lri();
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
        const r = t.tool.value;
        if (i.tool = St.ASK_QUESTION, r.result?.result?.case === "success") {
          const s = r.result.result.value,
            o = new Vde({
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
          value: new Vde({
            answers: []
          })
        } : r.result?.result?.case === "rejected" ? i.result = {
          case: "askQuestionResult",
          value: new Vde({
            answers: []
          })
        } : i.result = {
          case: "askQuestionResult",
          value: new Vde({
            answers: []
          })
        };
        break;
      }
    case "switchModeToolCall":
      {
        const r = t.tool.value;
        if (i.tool = St.SWITCH_MODE, r.result?.result?.case === "success") {
          const s = r.result.result.value,
            o = new Cgn({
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
          const s = new Cgn({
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
        const r = t.tool.value;
        i.tool = St.MCP_AUTH;
        const s = new Sve();
        r.result?.result?.case === "success" ? (s.success = !0, s.message = `Successfully authenticated MCP server: ${r.result.result.value.serverIdentifier}`) : r.result?.result?.case === "error" ? (s.success = !1, s.message = `Error: ${r.result.result.value.error}`) : r.result?.result?.case === "rejected" && (s.success = !1, s.message = `Rejected: ${r.result.result.value.reason}`), i.result = {
          case: "mcpAuthResult",
          value: s
        };
        break;
      }
    case "connectScmToolCall":
      {
        const r = t.tool.value;
        i.tool = St.CONNECT_SCM;
        const s = new isi();
        r.result?.result?.case === "success" ? (s.success = !0, s.message = "Successfully connected GitHub") : r.result?.result?.case === "error" ? (s.success = !1, s.message = `Error: ${r.result.result.value.error}`) : r.result?.result?.case === "rejected" && (s.success = !1, s.message = `Skipped: ${r.result.result.value.reason}`), i.result = {
          case: "connectScmResult",
          value: s
        };
        break;
      }
    case "computerUseToolCall":
      {
        const r = t.tool.value;
        if (i.tool = St.COMPUTER_USE, r.result?.result?.case === "success") {
          const s = new Tgn({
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
          const s = new Tgn({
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
        const r = t.tool.value;
        i.tool = St.GENERATE_IMAGE;
        const s = r.result?.result;
        s?.case && (i.result = {
          case: "generateImageResult",
          value: new Itt({
            result: s
          })
        });
        break;
      }
    case "writeShellStdinToolCall":
      {
        const r = t.tool.value;
        i.tool = St.WRITE_SHELL_STDIN, r.result?.result?.case === "success" ? i.result = {
          case: "writeShellStdinResult",
          value: new hBt({
            result: {
              case: "success",
              value: r.result.result.value
            }
          })
        } : r.result?.result?.case === "error" && (i.result = {
          case: "writeShellStdinResult",
          value: new hBt({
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
        const r = t.tool.value;
        i.tool = St.RECORD_SCREEN, r.result && (i.result = {
          case: "recordScreenResult",
          value: new egn(r.result)
        });
        break;
      }
    case "searchConversationsToolCall":
      {
        i.tool = St.UNSPECIFIED;
        break;
      }
    case "createGoalToolCall":
    case "updateGoalToolCall":
      i.tool = St.UNSPECIFIED;
      break;
    case "editToolCall":
      {
        const r = t.tool.value;
        if (i.tool = St.EDIT_FILE_V2, r.result?.result?.case === "success") {
          const s = r.result.result.value,
            {
              beforeContent: o,
              afterContent: a
            } = pul({
              beforeFullFileContent: s.beforeFullFileContent,
              afterFullFileContent: s.afterFullFileContent,
              diffString: s.diffString,
              streamingDiffString: r.args?.streamContent
            });
          let l, c;
          if (a !== void 0) {
            const u = n.invokeFunction(f => f.get(yi));
            if (o !== void 0) {
              const f = eat.serialize(o);
              l = `composer.content.${av(await Spe(f))}`, (await u.cursorDiskKVGet(l)) === void 0 && (await u.cursorDiskKVSet(l, o));
            }
            const d = eat.serialize(a);
            c = `composer.content.${av(await Spe(d))}`, (await u.cursorDiskKVGet(c)) === void 0 && (await u.cursorDiskKVSet(c, a));
          }
          i.result = {
            case: "editFileV2Result",
            value: new U$e({
              beforeContentId: l,
              afterContentId: c
            })
          };
        } else (r.result?.result?.case === "error" || r.result?.result?.case === "fileNotFound" || r.result?.result?.case === "readPermissionDenied" || r.result?.result?.case === "writePermissionDenied" || r.result?.result?.case === "rejected") && (i.result = {
          case: "editFileV2Result",
          value: new U$e()
        });
        break;
      }
    case "shellToolCall":
      {
        const r = t.tool.value;
        if (i.tool = St.RUN_TERMINAL_COMMAND_V2, r.result?.result?.case === "success") {
          const s = r.result.result.value;
          Cyf(s);
          const o = s.shellId !== void 0 && s.shellId > 0 ? s.shellId : void 0,
            a = s.outputLocation ? new Rri(s.outputLocation) : void 0,
            l = s.interleavedOutput || (s.stdout && s.stderr ? `${s.stdout}
${s.stderr}` : s.stdout || s.stderr || "");
          i.result = {
            case: "runTerminalCommandV2Result",
            value: new Nte({
              output: l,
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
          Cyf(s);
          const o = s.outputLocation ? new Rri(s.outputLocation) : void 0,
            a = s.interleavedOutput || (s.stdout && s.stderr ? `${s.stdout}
${s.stderr}` : s.stdout || s.stderr || "");
          i.result = {
            case: "runTerminalCommandV2Result",
            value: new Nte({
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
            value: new Nte({
              output: `Rejected: ${s.reason}`,
              exitCode: 1,
              rejected: !0
            })
          };
        } else if (r.result?.result?.case === "spawnError") {
          const s = r.result.result.value;
          i.result = {
            case: "runTerminalCommandV2Result",
            value: new Nte({
              output: s.error || "",
              exitCode: 1,
              rejected: !1
            })
          };
        } else if (r.result?.result?.case === "timeout") {
          const o = r.result.result.value.timeoutMs,
            a = typeof o == "number" && o > 0 ? wyf(o) : void 0;
          i.result = {
            case: "runTerminalCommandV2Result",
            value: new Nte({
              output: a ? `Timed out after ${a}` : "Command timed out",
              exitCode: 1,
              rejected: !1
            })
          };
        } else r.result?.result?.case === "permissionDenied" && (i.result = {
          case: "runTerminalCommandV2Result",
          value: new Nte({
            output: "",
            exitCode: 1,
            rejected: !1
          })
        });
        break;
      }
    case "updateTodosToolCall":
      {
        const r = t.tool.value;
        if (i.tool = St.TODO_WRITE, r.result?.result?.case === "success") {
          const s = r.result.result.value,
            o = r.args?.merge ?? !0;
          i.result = {
            case: "todoWriteResult",
            value: new Ptt({
              success: !0,
              finalTodos: (s.todos ?? []).map(a => new lM({
                id: a.id,
                content: a.content,
                status: ols(a.status),
                dependencies: a.dependencies
              })),
              readyTaskIds: [],
              needsInProgressTodos: !1,
              wasMerge: o
            })
          };
        } else r.result?.result?.case === "error" && (i.result = {
          case: "todoWriteResult",
          value: new Ptt({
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
        const r = t.tool.value;
        i.tool = St.CREATE_PLAN, r.result?.result?.case === "success" ? i.result = {
          case: "createPlanResult",
          value: new CBt({
            result: {
              case: "accepted",
              value: {}
            }
          })
        } : r.result?.result?.case === "error" && (i.result = {
          case: "createPlanResult",
          value: new CBt({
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
        const r = t.tool.value;
        if (i.tool = St.TASK_V2, r.result?.result?.case === "success") {
          const s = r.result.result.value;
          i.result = {
            case: "taskV2Result",
            value: new Rtt({
              agentId: s.agentId,
              isBackground: s.isBackground,
              cloudAgentBcId: r.cloudAgentBcId
            })
          };
        } else r.result?.result?.case === "error" && (i.result = {
          case: "taskV2Result",
          value: new Rtt({
            cloudAgentBcId: r.cloudAgentBcId
          })
        });
        break;
      }
    case "aiAttributionToolCall":
      {
        const r = t.tool.value;
        i.tool = St.AI_ATTRIBUTION, r.result?.result?.case === "success" && (i.result = {
          case: "aiAttributionResult",
          value: r.result
        });
        break;
      }
    case "reflectToolCall":
      {
        i.tool = St.REFLECT;
        break;
      }
    case "awaitToolCall":
      {
        i.tool = St.AWAIT;
        break;
      }
    case "setActiveBranchToolCall":
      {
        i.tool = St.UNSPECIFIED;
        break;
      }
    case "prManagementToolCall":
      {
        i.tool = St.UNSPECIFIED;
        break;
      }
    case "editPrLabelsToolCall":
      {
        i.tool = St.UNSPECIFIED;
        break;
      }
    case "fetchCloudAgentDataToolCall":
      {
        i.tool = St.UNSPECIFIED;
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
        i.tool = St.UNSPECIFIED;
        break;
      }
    case "communicateUpdateToolCall":
      {
        i.tool = St.UNSPECIFIED;
        break;
      }
    case "sendFinalSummaryToolCall":
      {
        i.tool = St.UNSPECIFIED;
        break;
      }
    case "sendMessageToolCall":
      {
        i.tool = St.UNSPECIFIED;
        break;
      }
    case "sendToUserToolCall":
      {
        i.tool = St.SEND_TO_USER;
        break;
      }
    case "writeCanvasToolCall":
    case "readCanvasToolCall":
    case "generateVideoToolCall":
    case "xSearchToolCall":
      {
        i.tool = St.UNSPECIFIED;
        break;
      }
    case "updateOriginPrCodeTourToolCall":
    case "getOriginPrCodeTourToolCall":
      {
        i.tool = St.UNSPECIFIED;
        break;
      }
    case "recordCiInvestigationFindingsToolCall":
      {
        i.tool = St.UNSPECIFIED;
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
        i.tool = St.UNSPECIFIED;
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
      throw new Error(`Unsupported tool type for result translation: ${t.tool.case}`);
    default:
      {
        const r = t.tool;
        throw new Error(`Unsupported tool type in convertToolCallToResult: ${JSON.stringify(r)}`);
      }
  }
  return i;
}
function KGk(t, e) {
  switch (e) {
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
        if (t.tool.case === "mcpToolCall") {
          const n = t.tool.value.args,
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
        const n = e;
        throw new Error(`Unsupported tool type in extractToolName: ${n}`);
      }
  }
}