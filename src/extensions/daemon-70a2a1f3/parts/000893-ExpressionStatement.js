McpSdkClient = class _McpSdkClient {
      constructor(serverName, client, options2) {
        this._callToolLock = Promise.resolve();
        this._callToolQueueDepth = 0;
        this._stateEnteredAtMs = Date.now();
        this._terminatingSession = false;
        this.serverName = serverName;
        this.client = client;
        this.tools = new AsyncCache();
        this.stateValue = options2.initialState;
        this._authProvider = options2.authProvider;
        this._authCodeExchange = options2.authCodeExchange;
        this._sessionId = options2.sessionId;
        this._protocolVersion = options2.protocolVersion;
        this._resumedInstructions = options2.resumedInstructions;
        this._sessionlessInitialize = options2.sessionlessInitialize;
        this.config = options2.config;
        this._oauthLifecycleLogger = options2.oauthLifecycleLogger;
        this._stdioChildPid = options2.stdioChildPid;
        this._serverSignals = options2.serverSignals;
        this.setupElicitationHandler();
      }
      _stateKindLabel(state) {
        return state.kind === "requires_authentication" ? "needsAuth" : state.kind;
      }
      _logStateTransition(from2, to3, cause, errorMeta) {
        if (!this._oauthLifecycleLogger) {
          return;
        }
        const fromKind = this._stateKindLabel(from2);
        const toKind = this._stateKindLabel(to3);
        if (fromKind === toKind) {
          return;
        }
        const previousStateDurationMs = Date.now() - this._stateEnteredAtMs;
        const serverUrlHost = (() => {
          try {
            const url2 = this.config && "url" in this.config ? this.config.url : void 0;
            return url2 ? new URL(url2).host : void 0;
          } catch {
            return void 0;
          }
        })();
        emitMcpOAuthLifecycleLog({
          logger: this._oauthLifecycleLogger,
          event: "mcp_oauth_state_transition",
          metadata: {
            identifier: this.serverName,
            from: fromKind,
            to: toKind,
            cause,
            serverUrlHost,
            previousStateDurationMs,
            ...errorMeta
          }
        });
      }
      static createClient() {
        return new Client({
          name: "Cursor",
          version: "1.0.0"
        }, {
          capabilities: {
            elicitation: {
              form: {}
            }
          },
          jsonSchemaValidator: sharedJsonSchemaValidator
        });
      }
      setupElicitationHandler() {
        this.client.setRequestHandler(ElicitRequestSchema, async request3 => {
          if (!this._currentElicitationProvider) {
            return {
              action: "decline"
            };
          }
          if (!("requestedSchema" in request3.params)) {
            return {
              action: "decline"
            };
          }
          try {
            const response = await this._currentElicitationProvider.elicit({
              message: request3.params.message,
              requestedSchema: request3.params.requestedSchema
            });
            return {
              action: response.action,
              content: response.content
            };
          } catch (_error) {
            return {
              action: "decline"
            };
          }
        });
      }
      static async fromStreamableHttp(serverName, config2, tokenStorage, headers, authRedirectUrl, fetch2, httpExchangeLogging, oauthLifecycleLogger) {
        const url2 = new URL(config2.url);
        authRedirectUrl = authRedirectUrl ?? MCP_OAUTH_LOOPBACK_CALLBACK_URL;
        const oauthProvider = await createInMemoryOAuthClientProvider({
          serverName,
          config: config2,
          tokenStorage,
          authRedirectUrl,
          fetchImpl: fetch2
        });
        const tokens = oauthProvider.tokens();
        const cursorAuthSplit = splitRestMcpCursorAuthHeader(config2.url, headers);
        const transportHeaders = cursorAuthSplit.headers;
        const rawFetch = fetch2 ?? (globalThis.fetch ? globalThis.fetch.bind(globalThis) : void 0);
        const baseFetch = cursorAuthSplit.cursorAuthHeaderValue !== void 0 && cursorAuthSplit.cursorAuthOrigin !== void 0 && rawFetch !== void 0 ? wrapFetchWithRestMcpCursorAuthHeader(() => cursorAuthSplit.cursorAuthHeaderValue, cursorAuthSplit.cursorAuthOrigin, rawFetch) : rawFetch;
        const buildLoggedFetch = transportType => {
          if (baseFetch === void 0 || httpExchangeLogging === void 0) {
            return baseFetch;
          }
          return createLoggedMcpHttpFetch({
            fetch: baseFetch,
            logger: httpExchangeLogging.logger,
            metadata: {
              ...httpExchangeLogging.metadata,
              transportType
            }
          });
        };
        const createSseTransport = () => new SSEClientTransport(url2, {
          authProvider: oauthProvider,
          requestInit: {
            headers: {
              "User-Agent": "Cursor/1.0.0",
              ...(transportHeaders ?? {})
            }
          },
          fetch: buildLoggedFetch("sse")
        });
        const client = _McpSdkClient.createClient();
        const isConnectAuthFailure = error3 => error3 instanceof UnauthorizedError || isOAuthCredentialRejectionError(error3);
        const exchangeAuthorizationCode = async code => {
          if (!oauthProvider.hasClientInformation()) {
            throw new Error("OAuth client registration has not completed. The MCP server may not support dynamic client registration or the registration failed.");
          }
          await auth(oauthProvider, {
            serverUrl: url2.toString(),
            authorizationCode: code,
            ...(baseFetch !== void 0 ? {
              fetchFn: baseFetch
            } : {})
          });
          if (oauthLifecycleLogger) {
            emitMcpOAuthLifecycleLog({
              logger: oauthLifecycleLogger,
              event: "mcp_oauth_callback_completion",
              metadata: {
                identifier: serverName,
                ...snapshotServerUrlForLog(url2.toString()),
                ...buildOAuthTokensSnapshotForLog(oauthProvider.tokens(), {
                  expiresInIsFresh: true
                })
              }
            });
          }
        };
        const createRequiresAuthenticationClient = sessionId => {
          const authUrl = oauthProvider.lastRedirectUrl?.toString?.() ?? "";
          const mcpClient = new _McpSdkClient(serverName, client, {
            oauthLifecycleLogger,
            initialState: {
              kind: "requires_authentication",
              url: authUrl,
              callback: async code => {
                try {
                  await exchangeAuthorizationCode(code);
                  mcpClient.updateState({
                    kind: "ready"
                  });
                } catch (authError) {
                  const errorMessage4 = authError instanceof Error ? authError.message : "Authentication failed";
                  throw new Error(`Authentication callback failed: ${errorMessage4}`);
                }
              }
            },
            authProvider: oauthProvider,
            authCodeExchange: exchangeAuthorizationCode,
            sessionId,
            config: config2
          });
          return mcpClient;
        };
        const connectSse = async () => {
          const sseTransport = createSseTransport();
          try {
            await client.connect(sseTransport);
            return new _McpSdkClient(serverName, client, {
              initialState: {
                kind: "ready"
              },
              authProvider: oauthProvider,
              authCodeExchange: exchangeAuthorizationCode,
              config: config2,
              oauthLifecycleLogger
            });
          } catch (sseError) {
            await sseTransport.close().catch(() => void 0);
            if (isConnectAuthFailure(sseError)) {
              if (oauthLifecycleLogger) {
                emitMcpOAuthLifecycleLog({
                  logger: oauthLifecycleLogger,
                  event: "mcp_oauth_state_transition",
                  metadata: {
                    identifier: serverName,
                    from: "connecting",
                    to: "needsAuth",
                    cause: "connect_auth_error",
                    transport: "sse",
                    refreshTokenPresent: Boolean(tokens?.refresh_token),
                    ...snapshotServerUrlForLog(url2.toString()),
                    ...getMcpOAuthErrorLogMetadata(sseError)
                  }
                });
              }
              return createRequiresAuthenticationClient();
            }
            throw sseError;
          }
        };
        if (config2.type === "sse") {
          return connectSse();
        }
        const transport = new StreamableHTTPClientTransport(url2, {
          authProvider: oauthProvider,
          requestInit: {
            headers: {
              "User-Agent": "Cursor/1.0.0",
              ...(transportHeaders ?? {})
            }
          },
          fetch: buildLoggedFetch("streamableHttp")
        });
        try {
          await client.connect(transport);
          const sessionlessInitialize = sessionlessInitializeOf(client, transport, () => mcpCredentialFingerprint({
            url: config2.url,
            headers,
            accessToken: oauthProvider.tokens()?.access_token
          }));
          return new _McpSdkClient(serverName, client, {
            initialState: {
              kind: "ready"
            },
            authProvider: oauthProvider,
            authCodeExchange: exchangeAuthorizationCode,
            sessionId: transport.sessionId,
            protocolVersion: transport.protocolVersion,
            ...(sessionlessInitialize === void 0 ? {} : {
              sessionlessInitialize
            }),
            config: config2,
            oauthLifecycleLogger
          });
        } catch (error3) {
          if (isConnectAuthFailure(error3)) {
            if (oauthLifecycleLogger) {
              emitMcpOAuthLifecycleLog({
                logger: oauthLifecycleLogger,
                event: "mcp_oauth_state_transition",
                metadata: {
                  identifier: serverName,
                  from: "connecting",
                  to: "needsAuth",
                  cause: "connect_auth_error",
                  transport: "streamableHttp",
                  refreshTokenPresent: Boolean(tokens?.refresh_token),
                  ...snapshotServerUrlForLog(url2.toString()),
                  ...getMcpOAuthErrorLogMetadata(error3)
                }
              });
            }
            return createRequiresAuthenticationClient(transport.sessionId);
          }
          if (isSseFallbackAppropriate(error3)) {
            return connectSse();
          }
          throw error3;
        }
      }
      static async fromStreamableHttpWithoutOAuth(serverName, config2, fetch2) {
        const client = _McpSdkClient.createClient();
        const transport = new StreamableHTTPClientTransport(new URL(config2.url), {
          requestInit: {
            headers: {
              "User-Agent": "Cursor/1.0.0",
              ...config2.headers
            }
          },
          fetch: fetch2
        });
        await client.connect(transport);
        return new _McpSdkClient(serverName, client, {
          initialState: {
            kind: "ready"
          },
          sessionId: transport.sessionId,
          protocolVersion: transport.protocolVersion,
          config: config2
        });
      }
      static async fromCachedSession(serverName, config2, cachedSession, tokenStorage, headers, authRedirectUrl = MCP_OAUTH_LOOPBACK_CALLBACK_URL, fetch2, httpExchangeLogging, oauthLifecycleLogger) {
        const url2 = new URL(config2.url);
        const oauthProvider = await createInMemoryOAuthClientProvider({
          serverName,
          config: config2,
          tokenStorage,
          authRedirectUrl,
          fetchImpl: fetch2
        });
        const {
          transportHeaders,
          baseFetch
        } = restMcpTransportFetch(config2.url, headers, fetch2);
        const transport = new StreamableHTTPClientTransport(url2, {
          authProvider: oauthProvider,
          sessionId: cachedSession.sessionId,
          requestInit: {
            headers: {
              "User-Agent": "Cursor/1.0.0",
              ...(transportHeaders ?? {})
            }
          },
          fetch: baseFetch !== void 0 && httpExchangeLogging !== void 0 ? createLoggedMcpHttpFetch({
            fetch: baseFetch,
            logger: httpExchangeLogging.logger,
            metadata: {
              ...httpExchangeLogging.metadata,
              transportType: "streamableHttp"
            }
          }) : baseFetch
        });
        transport.setProtocolVersion(cachedSession.protocolVersion);
        const client = _McpSdkClient.createClient();
        await client.connect(transport);
        return new _McpSdkClient(serverName, client, {
          initialState: {
            kind: "ready"
          },
          authProvider: oauthProvider,
          sessionId: transport.sessionId,
          protocolVersion: cachedSession.protocolVersion,
          ...(cachedSession.instructions === void 0 ? {} : {
            resumedInstructions: cachedSession.instructions
          }),
          config: config2,
          oauthLifecycleLogger
        });
      }
      static async fromSessionlessInitialize(serverName, config2, sessionlessInitialize, tokenStorage, headers, authRedirectUrl = MCP_OAUTH_LOOPBACK_CALLBACK_URL, fetch2) {
        const oauthProvider = await createInMemoryOAuthClientProvider({
          serverName,
          config: config2,
          tokenStorage,
          authRedirectUrl,
          fetchImpl: fetch2
        });
        const credentialFingerprint = mcpCredentialFingerprint({
          url: config2.url,
          headers,
          accessToken: oauthProvider.tokens()?.access_token
        });
        if (credentialFingerprint !== sessionlessInitialize.credentialFingerprint) {
          return void 0;
        }
        const {
          transportHeaders,
          baseFetch
        } = restMcpTransportFetch(config2.url, headers, fetch2);
        const transport = new StreamableHTTPClientTransport(new URL(config2.url), {
          authProvider: oauthProvider,
          requestInit: {
            headers: {
              "User-Agent": "Cursor/1.0.0",
              ...(transportHeaders ?? {})
            }
          },
          fetch: baseFetch
        });
        const client = _McpSdkClient.createClient();
        await client.connect(new ReplayedInitializeTransport(transport, sessionlessInitialize.result));
        return new _McpSdkClient(serverName, client, {
          initialState: {
            kind: "ready"
          },
          authProvider: oauthProvider,
          sessionlessInitialize,
          config: config2
        });
      }
      get sessionId() {
        return this._sessionId;
      }
      get protocolVersion() {
        return this._protocolVersion;
      }
      get sessionlessInitialize() {
        return this._sessionlessInitialize;
      }
      get holdsOAuthAccessToken() {
        return Boolean(this._authProvider?.tokens()?.access_token);
      }
      static async fromCommand(ctx, serverName, config2, env, options2) {
        const env_1 = {
          stack: [],
          error: void 0,
          hasError: false
        };
        try {
          const _span = __addDisposableResource34(env_1, createSpan(ctx.withName("McpSdkClient.fromCommand")), false);
          const spawnFn = wrapDefaultStdioSpawnAsWorkload(options2?.spawn);
          const transport = new StdioClientTransport({
            command: config2.command,
            args: config2.args ?? [],
            env,
            cwd: config2.cwd,
            stderr: "pipe",
            ...(spawnFn && {
              spawn: spawnFn
            })
          });
          const stderrCapture = captureStdioStderr(transport.stderr);
          const client = _McpSdkClient.createClient();
          const connectTimeoutMs = commandConnectTimeoutMs(config2.startupTimeoutSec, options2?.connectTimeoutMs);
          const connectAbort = new AbortController();
          const connection = client.connect(transport, {
            timeout: connectTimeoutMs,
            signal: connectAbort.signal
          });
          let timeoutHandle;
          const timeout2 = new Promise((_resolve, reject2) => {
            timeoutHandle = setTimeout(() => reject2(new Error(`MCP server connection timed out after ${connectTimeoutMs}ms: ${serverName}`)), connectTimeoutMs);
          });
          try {
            await Promise.race([connection, timeout2]);
          } catch (error3) {
            connectAbort.abort();
            connection.catch(() => {});
            await transport.close().catch(() => {});
            await stderrCapture.waitForFlush();
            throw annotateMcpStdioConnectError(error3, stderrCapture.read());
          } finally {
            if (timeoutHandle !== void 0) {
              clearTimeout(timeoutHandle);
            }
          }
          const stdioChildPid = transport.pid ?? void 0;
          if (typeof stdioChildPid === "number") {
            registerStdioMcpChildPid(stdioChildPid);
          }
          return new _McpSdkClient(serverName, client, {
            initialState: {
              kind: "ready"
            },
            config: config2,
            stdioChildPid,
            serverSignals: observeServerSignals(transport)
          });
        } catch (e_1) {
          env_1.error = e_1;
          env_1.hasError = true;
        } finally {
          __disposeResources34(env_1);
        }
      }
      terminateSessionOnClose(options2) {
        this._sessionTermination = options2;
      }
      setToolCallRequestOptions(build2) {
        this._toolCallRequestOptions = build2;
      }
      onServerSignal(listener) {
        return this._serverSignals?.subscribe(listener) ?? (() => {});
      }
      setToolCallOutputSchemaPassthrough(enabled) {
        this._toolCallOutputSchemaPassthrough = enabled;
      }
      async close() {
        if (this._stdioChildPid !== void 0) {
          unregisterStdioMcpChildPid(this._stdioChildPid);
        }
        if (this._terminatingSession) {
          return;
        }
        const termination = this._sessionTermination;
        const transport = this.client.transport;
        if (termination !== void 0 && transport instanceof StreamableHTTPClientTransport) {
          this._terminatingSession = true;
          void (async () => {
            await terminateStreamableHttpSession(transport, termination);
            await this.client.close();
          })().catch(() => void 0);
          return;
        }
        await this.client.close();
      }
      async getTools(ctx) {
        const env_2 = {
          stack: [],
          error: void 0,
          hasError: false
        };
        try {
          const span = __addDisposableResource34(env_2, createSpan(ctx.withName("McpSdkClient.getTools")), false);
          span.span.setAttribute("serverName", this.serverName);
          span.span.setAttribute("mcp.transport", mcpTransportOf(this.config));
          if (this.stateValue.kind === "requires_authentication") {
            span.span.setAttribute("mcp.tools.requires_authentication", true);
            return [];
          }
          let pages = 0;
          try {
            const tools = await this.tools.get(async () => {
              const listed = await collectPaginatedMcpList({
                fetchPage: cursor => {
                  pages++;
                  return this.client.listTools({
                    cursor
                  });
                },
                itemsOf: page => page.tools,
                nextCursorOf: page => page.nextCursor
              });
              return listed.map(tool => ({
                ...tool,
                inputSchema: tool.inputSchema,
                outputSchema: tool.outputSchema
              }));
            });
            span.span.setAttribute("mcp.tools.fetched", pages > 0);
            span.span.setAttribute("mcp.tools.pages", pages);
            span.span.setAttribute("mcp.tools.count", tools.length);
            return tools;
          } catch (error3) {
            span.span.setAttribute("mcp.tools.fetched", pages > 0);
            span.span.setAttribute("mcp.tools.pages", pages);
            if (error3 instanceof UnauthorizedError && this.stateValue.kind === "ready") {
              const previousState = this.stateValue;
              const redirectUrl = this._authProvider?.lastRedirectUrl?.toString() ?? "";
              this.stateValue = {
                kind: "requires_authentication",
                url: redirectUrl,
                callback: code => this.completeRuntimeAuthorization(code)
              };
              this._logStateTransition(previousState, this.stateValue, "runtime_unauthorized", {
                ...getMcpOAuthErrorLogMetadata(error3)
              });
              this._stateEnteredAtMs = Date.now();
            }
            throw error3;
          }
        } catch (e_2) {
          env_2.error = e_2;
          env_2.hasError = true;
        } finally {
          __disposeResources34(env_2);
        }
      }
      async callTool(ctx, name17, args, toolCallId, elicitationProvider) {
        const env_3 = {
          stack: [],
          error: void 0,
          hasError: false
        };
        try {
          const span = __addDisposableResource34(env_3, createSpan(ctx.withName("McpSdkClient.callTool")), false);
          span.span.setAttribute("toolName", name17);
          span.span.setAttribute("serverName", this.serverName);
          span.span.setAttribute("mcp.transport", mcpTransportOf(this.config));
          const previousLock = this._callToolLock;
          const queuedAhead = this._callToolQueueDepth;
          this._callToolQueueDepth++;
          let releaseLock;
          this._callToolLock = new Promise(resolve31 => {
            releaseLock = resolve31;
          });
          try {
            {
              const env_4 = {
                stack: [],
                error: void 0,
                hasError: false
              };
              try {
                const lockSpan = __addDisposableResource34(env_4, createSpan(span.ctx.withName("McpSdkClient.callTool.lockWait")), false);
                lockSpan.span.setAttribute("serverName", this.serverName);
                lockSpan.span.setAttribute("mcp.call_tool.queued_ahead", queuedAhead);
                const lockWaitStartMs = performance.now();
                await previousLock;
                const lockWaitMs = performance.now() - lockWaitStartMs;
                lockSpan.span.setAttribute("mcp.call_tool.lock_wait_ms", lockWaitMs);
                span.span.setAttribute("mcp.call_tool.lock_wait_ms", lockWaitMs);
                span.span.setAttribute("mcp.call_tool.queued_ahead", queuedAhead);
              } catch (e_3) {
                env_4.error = e_3;
                env_4.hasError = true;
              } finally {
                __disposeResources34(env_4);
              }
            }
            if (this.stateValue.kind === "requires_authentication") {
              throw new UnauthorizedError(`MCP server "${this.serverName}" requires authentication`);
            }
            this._currentToolCallId = toolCallId;
            this._currentToolName = name17;
            this._currentElicitationProvider = elicitationProvider;
            try {
              const env_5 = {
                stack: [],
                error: void 0,
                hasError: false
              };
              try {
                const sdkSpan = __addDisposableResource34(env_5, createSpan(span.ctx.withName("McpSdkClient.callTool.sdk")), false);
                sdkSpan.span.setAttribute("toolName", name17);
                sdkSpan.span.setAttribute("serverName", this.serverName);
                const response = await this.sendToolCall({
                  name: name17,
                  arguments: args
                });
                sdkSpan.span.setAttribute("mcp.call_tool.is_error", response.isError === true);
                recordMcpSdkToolAttempt(ctx, this.config, {
                  isError: response.isError === true
                });
                return {
                  content: response.content,
                  isError: response.isError === true,
                  structuredContent: structuredContentOf(response.structuredContent)
                };
              } catch (e_4) {
                env_5.error = e_4;
                env_5.hasError = true;
              } finally {
                __disposeResources34(env_5);
              }
            } catch (error3) {
              recordMcpSdkToolAttempt(ctx, this.config, {
                error: error3
              });
              if (error3 instanceof UnauthorizedError && this.stateValue.kind === "ready") {
                const previousState = this.stateValue;
                const redirectUrl = this._authProvider?.lastRedirectUrl?.toString() ?? "";
                this.stateValue = {
                  kind: "requires_authentication",
                  url: redirectUrl,
                  callback: code => this.completeRuntimeAuthorization(code)
                };
                this._logStateTransition(previousState, this.stateValue, "runtime_unauthorized", {
                  ...getMcpOAuthErrorLogMetadata(error3)
                });
                this._stateEnteredAtMs = Date.now();
              }
              throw error3;
            } finally {
              this._currentElicitationProvider = void 0;
              this._currentToolCallId = void 0;
              this._currentToolName = void 0;
            }
          } finally {
            this._callToolQueueDepth--;
            void previousLock.then(releaseLock);
          }
        } catch (e_5) {
          env_3.error = e_5;
          env_3.hasError = true;
        } finally {
          __disposeResources34(env_3);
        }
      }
      sendToolCall(params) {
        const requestOptions = this._toolCallRequestOptions?.();
        if (this._toolCallOutputSchemaPassthrough?.() === true) {
          return this.client.request({
            method: "tools/call",
            params
          }, CallToolResultSchema2, requestOptions);
        }
        return requestOptions === void 0 ? this.client.callTool(params) : this.client.callTool(params, void 0, requestOptions);
      }
      async getInstructions(ctx) {
        const env_6 = {
          stack: [],
          error: void 0,
          hasError: false
        };
        try {
          const span = __addDisposableResource34(env_6, createSpan(ctx.withName("McpSdkClient.getInstructions")), false);
          span.span.setAttribute("serverName", this.serverName);
          if (this.stateValue.kind === "requires_authentication") {
            return void 0;
          }
          return this.client.getInstructions() ?? this._resumedInstructions;
        } catch (e_6) {
          env_6.error = e_6;
          env_6.hasError = true;
        } finally {
          __disposeResources34(env_6);
        }
      }
      async listResources(ctx) {
        const env_7 = {
          stack: [],
          error: void 0,
          hasError: false
        };
        try {
          const _span = __addDisposableResource34(env_7, createSpan(ctx.withName("McpSdkClient.listResources")), false);
          if (this.stateValue.kind === "requires_authentication") {
            return {
              resources: []
            };
          }
          const capabilities = this.client.getServerCapabilities();
          if (!capabilities?.resources) {
            return {
              resources: []
            };
          }
          const resources = await collectPaginatedMcpList({
            fetchPage: cursor => this.client.listResources({
              cursor
            }),
            itemsOf: page => page.resources,
            nextCursorOf: page => page.nextCursor
          });
          return {
            resources
          };
        } catch (e_7) {
          env_7.error = e_7;
          env_7.hasError = true;
        } finally {
          __disposeResources34(env_7);
        }
      }
      async readResource(ctx, args) {
        const env_8 = {
          stack: [],
          error: void 0,
          hasError: false
        };
        try {
          const _span = __addDisposableResource34(env_8, createSpan(ctx.withName("McpSdkClient.readResource")), false);
          if (this.stateValue.kind === "requires_authentication") {
            return {
              contents: []
            };
          }
          const response = await this.client.readResource({
            uri: args.uri
          });
          return {
            contents: response.contents
          };
        } catch (e_8) {
          env_8.error = e_8;
          env_8.hasError = true;
        } finally {
          __disposeResources34(env_8);
        }
      }
      async listPrompts(ctx) {
        const env_9 = {
          stack: [],
          error: void 0,
          hasError: false
        };
        try {
          const _span = __addDisposableResource34(env_9, createSpan(ctx.withName("McpSdkClient.listPrompts")), false);
          if (this.stateValue.kind === "requires_authentication") {
            return [];
          }
          const capabilities = this.client.getServerCapabilities() ?? {
            prompts: false
          };
          if (!capabilities.prompts) {
            return [];
          }
          const prompts = await collectPaginatedMcpList({
            fetchPage: cursor => this.client.listPrompts({
              cursor
            }),
            itemsOf: page => page.prompts,
            nextCursorOf: page => page.nextCursor
          });
          return prompts.map(prompt => ({
            name: prompt.name,
            description: prompt.description,
            arguments: prompt.arguments?.map(arg => ({
              name: arg.name,
              description: arg.description,
              required: arg.required
            }))
          }));
        } catch (e_9) {
          env_9.error = e_9;
          env_9.hasError = true;
        } finally {
          __disposeResources34(env_9);
        }
      }
      async getPrompt(ctx, name17, args) {
        const env_10 = {
          stack: [],
          error: void 0,
          hasError: false
        };
        try {
          const _span = __addDisposableResource34(env_10, createSpan(ctx.withName("McpSdkClient.getPrompt")), false);
          if (this.stateValue.kind === "requires_authentication") {
            return {
              messages: []
            };
          }
          const response = await this.client.getPrompt({
            name: name17,
            arguments: args
          });
          return {
            messages: response.messages.map(msg => ({
              role: msg.role,
              content: Array.isArray(msg.content) ? msg.content.map(content => {
                if (content.type === "text") {
                  return {
                    type: "text",
                    text: content.text
                  };
                }
                if (content.type === "image") {
                  return {
                    type: "image",
                    data: content.data,
                    mimeType: content.mimeType
                  };
                }
                return {
                  type: "text",
                  text: JSON.stringify(content)
                };
              }) : [{
                type: "text",
                text: typeof msg.content === "string" ? msg.content : JSON.stringify(msg.content)
              }]
            }))
          };
        } catch (e_10) {
          env_10.error = e_10;
          env_10.hasError = true;
        } finally {
          __disposeResources34(env_10);
        }
      }
      getCurrentToolCallContext() {
        if (this._currentToolName) {
          return {
            toolName: this._currentToolName,
            toolCallId: this._currentToolCallId
          };
        }
        return void 0;
      }
      async getState(_ctx) {
        return this.stateValue;
      }
      async completeRuntimeAuthorization(code) {
        if (!this._authCodeExchange) {
          throw new Error(`MCP server "${this.serverName}" cannot complete authorization: no code exchange is configured for this client.`);
        }
        try {
          await this._authCodeExchange(code);
        } catch (authError) {
          const errorMessage4 = authError instanceof Error ? authError.message : "Authentication failed";
          throw new Error(`Authentication callback failed: ${errorMessage4}`);
        }
        this.updateState({
          kind: "ready"
        }, "runtime_authorization_completed");
      }
      updateState(newState, cause) {
        const oldState = this.stateValue;
        this.stateValue = newState;
        this._logStateTransition(oldState, newState, cause ?? "explicit_update");
        this._stateEnteredAtMs = Date.now();
      }
    };
    McpToolNotFoundError = class extends Error {
      constructor(toolName, availableTools) {
        super(`Tool ${toolName} not found, available tools: ${availableTools.join(", ")}`);
        this.toolName = toolName;
        this.availableTools = availableTools;
        this.name = "McpToolNotFoundError";
      }
    };
    McpServerNotFoundError = class extends Error {
      constructor(serverName, availableServers) {
        super(`MCP server ${serverName} not found, available servers: ${availableServers.join(", ")}`);
        this.serverName = serverName;
        this.availableServers = availableServers;
        this.name = "McpServerNotFoundError";
      }
    };
    ExecutableMcpToolSet = class {
      constructor(tools) {
        this.tools = tools;
      }
      async execute(name17, args, toolCallId, elicitationFactory) {
        const tool = this.tools[name17];
        if (!tool) {
          throw new McpToolNotFoundError(name17, Object.keys(this.tools));
        }
        return tool.execute(args, toolCallId, elicitationFactory);
      }
      getTools() {
        return Object.entries(this.tools).map(([name17, tool]) => ({
          ...tool.definition,
          name: name17
        }));
      }
    };
    NoopMcpLease = class {
      async getClients(_ctx) {
        return {};
      }
      async getClient(_ctx, _name) {
        return void 0;
      }
      async getInstructions(_ctx) {
        return [];
      }
      async getToolSet(_ctx) {
        return new ExecutableMcpToolSet({});
      }
      async getTools(_ctx) {
        return [];
      }
      async getToolsForServers(_ctx, _serverIdentifiers) {
        return [];
      }
    };