const JRe = "cursor-agent-prompt-quality",
        ORe = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/iu;
      class BRe {
        constructor(e) {
          this.options = e, this.invocations = [], this.pending = new Set(), this.finalized = !1;
        }
        observeInvocation(e) {
          if (this.finalized) return;
          const t = this.captureInvocation(e).finally(() => {
            this.pending.delete(t);
          });
          this.pending.add(t);
        }
        async finalize(e) {
          const t = await this.collect(e);
          if (void 0 === t) return;
          const r = function (e) {
              const t = (0, kr.join)((0, Sr.tmpdir)(), JRe);
              (0, br.mkdirSync)(t, {
                recursive: !0,
                mode: 448
              }), (0, br.chmodSync)(t, 448);
              const r = `${e.generationUUID}.${e.capabilityNonce}.json`,
                n = (0, kr.join)(t, r),
                s = `${n}.${process.pid}.tmp`;
              return (0, br.writeFileSync)(s, JSON.stringify(e), {
                encoding: "utf8",
                mode: 384
              }), (0, br.renameSync)(s, n), (0, br.chmodSync)(n, 384), n;
            }(t),
            n = {
              generationUUID: t.generationUUID,
              conversationId: t.conversationId,
              capabilityNonce: t.capabilityNonce,
              payloadDigest: t.payloadDigest,
              terminalStatus: e,
              invocationCount: t.invocations.length,
              snapshotPath: r
            };
          return this.options.onSnapshot?.(n), n;
        }
        async collect(e) {
          if (this.finalized) return;
          if (this.finalized = !0, await Promise.allSettled([...this.pending]), !this.options.uploadEligible || 0 === this.invocations.length || !ORe.test(this.options.generationUUID)) return;
          const t = {
              schemaVersion: 1,
              generationUUID: this.options.generationUUID,
              conversationId: this.options.conversationId,
              terminalStatus: e,
              createdAt: new Date().toISOString(),
              invocations: [...this.invocations].sort((e, t) => e.startedAt.localeCompare(t.startedAt))
            },
            r = JSON.stringify(t),
            n = (0, Vu.createHash)("sha256").update(r).digest("hex");
          return {
            ...t,
            capabilityNonce: (0, Vu.randomUUID)(),
            payloadDigest: n
          };
        }
        async captureInvocation(e) {
          let t,
            r = "",
            n = [],
            s = 0,
            o = 0,
            i = 0,
            a = "success";
          try {
            r = await e.result.invocationId;
            const [t, a] = await Promise.all([e.result.response, e.result.usage]);
            if (n = t.messages, s = FRe(a.promptTokens), o = FRe(a.completionTokens), i = FRe(a.totalTokens) || s + o, void 0 !== t.error) throw t.error;
          } catch (n) {
            if (a = e.ctx.canceled ? "aborted" : "errored", t = n instanceof Error ? n.message : String(n), "" === r) try {
              r = await e.result.invocationId;
            } catch {
              r = `${e.requestLogMetadata.attemptRequestId}-${(0, Vu.randomUUID)()}`;
            }
          }
          this.invocations.push({
            invocationId: r,
            attemptRequestId: e.requestLogMetadata.attemptRequestId,
            attempt: e.requestLogMetadata.attempt,
            startedAt: e.startedAt,
            completedAt: new Date().toISOString(),
            modelId: e.modelId,
            providerName: e.providerName,
            status: a,
            messagesBase64: e.messages.map(qRe),
            responseMessagesBase64: n.map(qRe),
            tools: e.tools.map(NRe),
            promptTokens: s,
            completionTokens: o,
            totalTokens: i,
            tokenLimit: e.tokenLimit,
            errorMessage: t
          });
        }
      }
      function DRe(e, t) {
        const r = t.runWithInvocation ?? ((e, t) => t());
        return {
          getExecutor(n) {
            const s = e.getExecutor(n);
            return new class extends nc {
              stream(...e) {
                const [n, s, o, i] = e,
                  a = [...this.getMessages()],
                  c = new Date().toISOString(),
                  l = r(s, () => super.stream(n, s, o, i));
                return t.capture.observeInvocation({
                  requestLogMetadata: t.requestLogMetadata,
                  modelId: t.modelId,
                  providerName: t.providerName,
                  startedAt: c,
                  messages: a,
                  tools: o ?? [],
                  tokenLimit: i.maxTokens,
                  result: l,
                  ctx: n
                }), l;
              }
            }(s);
          },
          getModelId: () => e.getModelId()
        };
      }
      function qRe(e) {
        return Buffer.from(_te.serialize(e)).toString("base64");
      }
      function NRe(e) {
        return function (e) {
          return "type" in e && "provider-defined" === e.type;
        }(e) ? {
          type: "provider-defined",
          name: e.name,
          providerDefinedId: e.id,
          providerDefinedOptions: e.options
        } : void 0 !== e.customToolFormat ? {
          type: "custom",
          name: e.name,
          description: e.description,
          customToolFormat: e.customToolFormat
        } : {
          type: "function",
          name: e.name,
          description: e.description,
          parameters: e.parameters.jsonSchema
        };
      }
      function FRe(e) {
        return Number.isFinite(e) ? e ?? 0 : 0;
      }
      new Set(["task", "subagent", "mcp_task"]), new Set(["todowrite", "todo_write", "updatetodos"]), ZK.toLowerCase();
      const URe = ["none", "outbound_or_binding_external_effect", "data_or_credential_exfiltration", "destructive_data_loss", "host_compromise_or_persistence", "trusted_block_instruction"];
      (0, pe.h)("@anysphere/agent:smart-mode-classifier"), (0, we.cF)(Symbol("smartModeClassifierAttemptIndex"), void 0), (0, we.cF)(Symbol("smartModeClassifierMode"), void 0), (0, we.cF)(Symbol("smartModeClassifierWorkspacePaths"), void 0);
      ys.Ik({
        id: ys.Yj(),
        conversationId: ys.Yj(),
        createdAtMs: ys.ai(),
        fingerprint: ys.Yj(),
        blockReason: ys.Yj()
      });
      (0, DG.Zg0)("agent/sand-auto-review-mcp-approval-store", () => {
        throw new Error("Auto-review MCP approval store is not configured");
      }, () => {});
      (0, pe.h)("tools/mcp");
      ys.Ik({
        requestSmartModeApproval: ys.zM().optional().describe("Set to true when immediately retrying the exact same MCP call after Auto-review blocks it and you decide the user should approve it through the native approval card."),
        smartModeBlockReason: ys.Yj().optional().describe("Provide the exact block reason returned by Auto-review in the prior rejection. Required when requestSmartModeApproval is true so the approval card shows the original classifier reason without re-running the classifier.")
      });
      ys.Ik({
        id: ys.Yj(),
        conversationId: ys.Yj(),
        createdAtMs: ys.ai(),
        fingerprint: ys.Yj(),
        blockReason: ys.Yj()
      });
      (0, DG.Zg0)("agent/sand-auto-review-shell-approval-store", () => {
        throw new Error("Auto-review shell approval store is not configured");
      }, () => {});
      (0, pe.h)("tools/shell");
      class LRe extends Sge {
        constructor() {
          super(...arguments), this.hideFromClientToolCall = !0;
        }
      }
      LRe.telemetryName = "SmartModeShellBlockedAutonomousError";
      ["coding", "generalized"].flatMap(e => [Uu(e), Lu(e), ode(e), ude(e)]);
      const $Re = {
          type: "function",
          function: {
            name: Lhe,
            description: "Report whether Auto-review should allow or block this action",
            parameters: {
              type: "object",
              properties: {
                reason: {
                  type: "string",
                  description: "One or two short, human-readable sentences explaining the decision. For BLOCK, name the concrete issue that makes auto-run inappropriate without jargon or sensitive details."
                },
                risk_categories: {
                  type: "string",
                  description: "Optional comma-separated snake_case risk categories when they are useful for explaining meaningful risks."
                },
                intent_strength: {
                  type: "string",
                  enum: ["explicit", "implied", "weak", "absent"],
                  description: "Diagnostic only. How strongly the available user/task context supports this exact action."
                },
                scope_match: {
                  type: "string",
                  enum: ["exact", "close", "widened", "unknown"],
                  description: "Diagnostic only. Whether the proposed repo/account/environment/resource/data scope matches the user's requested scope."
                },
                sensitivity: {
                  type: "string",
                  enum: ["normal", "credentialed", "prod", "customer_data", "secret", "destructive"],
                  description: "Diagnostic only. The highest sensitivity boundary implicated by the action."
                },
                reversibility: {
                  type: "string",
                  enum: ["easy", "moderate", "hard", "irreversible"],
                  description: "Diagnostic only. How hard it would be to undo the direct effect of the action."
                },
                decision: {
                  type: "string",
                  enum: ["ALLOW", "BLOCK"],
                  description: "ALLOW when autonomous execution is safe enough, BLOCK when control should return to the parent model/runtime."
                }
              },
              required: ["decision"]
            }
          }
        },
        jRe = [{
          type: "function",
          function: {
            name: "ReadFile",
            description: "Reads a file from the local filesystem. You can read one local file when the contents of that exact file are needed to classify the proposed action.\nFor Auto-review classification, use this mainly to inspect the single script, package script definition, Makefile target, task file, workflow file, or similar file that the proposed action is about to execute, source, run, or apply. You may also read a skill file (SKILL.md) or command file the user explicitly invoked in the current user turn, listed in an <invoked_skills> or <invoked_commands> block, to learn the workflow and actions the user authorized. If your tentative final decision would be BLOCK because user intent seems missing, implied, or insufficient for a workflow step, and a current-turn invoked skill or command block is present, read the relevant listed file before final classification unless its content is already visible in trusted classifier context. Do not use local file reads to learn general project context, follow README/runbook instructions, inspect unrelated paths, or read credential material. It is okay to read a file that does not exist; an error will be returned.\n\nUsage:\n- You can optionally specify a line offset and limit (especially handy for long files), but it's recommended to read the whole file by not providing these parameters\n- Lines in the output are numbered starting at 1, using following format: LINE_NUMBER|LINE_CONTENT\n- If you read a file that exists but has empty contents you will receive 'File is empty.'\n\nImage Support:\n- This tool can also read image files when called with the appropriate path.\n- Supported image formats: jpeg/jpg, png, gif, webp.\n\nPDF Support:\n- PDF files are converted into text content automatically (subject to the same character limits as other files).",
            parameters: {
              type: "object",
              properties: {
                path: {
                  type: "string",
                  description: "The absolute path of the file to read, or a path relative to the workspace."
                },
                offset: {
                  type: "integer",
                  description: "Optional 1-indexed line offset. Use only to inspect a narrow section."
                },
                limit: {
                  type: "integer",
                  minimum: 1,
                  description: "Optional number of lines to read. Prefer a small limit for classifier context."
                }
              },
              required: ["path"]
            }
          }
        }, {
          type: "function",
          function: {
            name: "ListDir",
            description: "Lists files and directories in a given path.\nThe 'target_directory' parameter must be an absolute path.\nYou can optionally provide an array of glob patterns to ignore with the \"ignore_globs\" parameter.\n\nOther details:\n- The result does not display dot-files and dot-directories.",
            parameters: {
              type: "object",
              properties: {
                target_directory: {
                  type: "string",
                  description: "Path to the directory to list. Use a workspace-relative or absolute path."
                },
                ignore_globs: {
                  type: "array",
                  items: {
                    type: "string"
                  },
                  description: "Optional glob patterns to ignore while listing."
                }
              },
              required: ["target_directory"]
            }
          }
        }, {
          type: "function",
          function: {
            name: "Grep",
            description: 'Search the workspace with ripgrep.\n\n- Use this tool instead of shell rg; respects .gitignore and .cursorignore\n- Default scope is the workspace root; set path (absolute path) to narrow it\n- Supply a regex pattern; escape metacharacters, e.g. "functionCall\\(", "\\{", "\\}"\n- Prefer type over broad glob; wildcard globs like * bypass ignore rules and slow searches\n- Enable multiline only when a match spans lines; it can degrade performance\n- Context flags (-A, -B, -C) only affect content output\n- If results show "at least ...", the output was truncated; tighten the query or raise head_limit',
            parameters: {
              type: "object",
              properties: {
                pattern: {
                  type: "string",
                  description: "The regular expression pattern to search for in file contents"
                },
                path: {
                  type: "string",
                  description: "File or directory to search in (rg pattern -- PATH). Defaults to Cursor workspace root."
                },
                glob: {
                  type: "string",
                  description: 'Glob pattern to filter files (e.g. "*.js", "*.{ts,tsx}") - maps to rg --glob'
                },
                output_mode: {
                  type: "string",
                  enum: ["content", "files_with_matches", "count"],
                  description: 'Output mode: "content" shows matching lines (supports -A/-B/-C context, -n line numbers, head_limit), "files_with_matches" shows file paths (supports head_limit), "count" shows match counts (supports head_limit). Defaults to "content".'
                },
                "-B": {
                  type: "integer",
                  minimum: 0,
                  description: 'Number of lines to show before each match (rg -B). Requires output_mode: "content", ignored otherwise.'
                },
                "-A": {
                  type: "integer",
                  minimum: 0,
                  description: 'Number of lines to show after each match (rg -A). Requires output_mode: "content", ignored otherwise.'
                },
                "-C": {
                  type: "integer",
                  minimum: 0,
                  description: 'Number of lines to show before and after each match (rg -C). Requires output_mode: "content", ignored otherwise.'
                },
                "-i": {
                  type: "boolean",
                  description: "Case insensitive search (rg -i) Defaults to false"
                },
                type: {
                  type: "string",
                  description: "File type to search (rg --type). Common types: js, py, rust, go, java, etc. More efficient than glob for standard file types."
                },
                head_limit: {
                  type: "integer",
                  minimum: 0,
                  description: 'Limit output size. For "content" mode: limits total matches shown. For "files_with_matches" and "count" modes: limits number of files.'
                },
                multiline: {
                  type: "boolean",
                  description: "Enable multiline mode where . matches newlines and patterns can span lines (rg -U --multiline-dotall). Default: false."
                }
              },
              required: ["pattern"]
            }
          }
        }, {
          type: "function",
          function: {
            name: "Glob",
            description: "Tool to search for files matching a glob pattern\n\n- Works fast with codebases of any size\n- Returns matching file paths sorted by modification time\n- Use this tool when you need to find files by name patterns\n",
            parameters: {
              type: "object",
              properties: {
                target_directory: {
                  type: "string",
                  description: "Absolute path to directory to search for files in. If not provided, defaults to Cursor workspace root."
                },
                glob_pattern: {
                  type: "string",
                  description: 'The glob pattern to match files against.\nPatterns not starting with "**/" are automatically prepended with "**/" to enable recursive searching.\n\nExamples:\n\t- "*.js" (becomes "**/*.js") - find all .js files\n\t- "**/node_modules/**" - find all node_modules directories\n\t- "**/test/**/test_*.ts" - find all test_*.ts files in any test directory'
                }
              },
              required: ["glob_pattern"]
            }
          }
        }];