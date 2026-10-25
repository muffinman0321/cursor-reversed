const {
            resourceAccessor: t,
            name: r = "CallMcpTool",
            mcpFileSystemOptions: n,
            mcpMetaToolOptions: s,
            validateMcpToolDescriptors: o = !1,
            normalizeArgumentsToInputSchema: i = !1,
            renameUnmatchedArgumentKeys: a,
            onAutomaticArgumentFix: c,
            repairArgumentsInOnePass: l,
            getMcpToolsToolName: u,
            allowInteractiveMcpAuth: d = !1,
            nonInteractiveAuthError: p,
            requestContext: m,
            dynamicToolRegistry: h,
            isMcpToolBlocked: f,
            mcpToolBlockedModelSuffix: g,
            steerReleaseReadOnlyTools: y = !1,
            steerReleaseMinRuntimeMs: w = V0,
            steerReleaseDrainMs: v = X0,
            enableExecuteHookExec: _,
            model: b,
            hackySymbolicToolCalls: S = !1,
            writeToolResultText: k,
            symbolicPathArgumentsUnavailableFor: x,
            symbolicPathReadExecutor: E,
            onCallSettled: I
          } = e,
          T = void 0 !== h,
          C = e.createReviewGate?.(e) ?? a0,
          P = t.get(DG.Yib),
          A = s?.enabled ?? !1,
          R = u ?? "GetMcpTools",
          M = new Map(),
          J = new Map(),
          O = A ? s?.mcpDescriptors ?? [] : n?.mcpDescriptors ?? [];
        for (const e of O) {
          const t = e.tools ?? [],
            r = d ? t : t.filter(e => e.toolName !== yZ),
            n = d || r.length === t.length ? e : new Lx.UC({
              serverIdentifier: e.serverIdentifier,
              serverName: e.serverName,
              plugin: e.plugin,
              marketplace: e.marketplace,
              serverUseInstructions: e.serverUseInstructions,
              folderPath: e.folderPath,
              pluginDbId: e.pluginDbId,
              marketplaceId: e.marketplaceId,
              tools: r
            });
          M.set(e.serverIdentifier, n);
          for (const t of r) if (t.definitionPath) {
            const r = `${e.serverIdentifier}:${t.toolName}`;
            J.set(r, t.definitionPath);
          }
        }