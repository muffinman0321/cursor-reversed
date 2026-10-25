const {
            resourceAccessor: t,
            name: r = "CallMcpTool",
            mcpFileSystemOptions: n,
            mcpMetaToolOptions: o,
            validateMcpToolDescriptors: s = !1,
            normalizeArgumentsToInputSchema: i = !1,
            renameUnmatchedArgumentKeys: a,
            onAutomaticArgumentFix: l,
            repairArgumentsInOnePass: c,
            getMcpToolsToolName: u,
            allowInteractiveMcpAuth: d = !1,
            nonInteractiveAuthError: p,
            requestContext: h,
            dynamicToolRegistry: m,
            isMcpToolBlocked: f,
            mcpToolBlockedModelSuffix: g,
            steerReleaseReadOnlyTools: y = !1,
            steerReleaseMinRuntimeMs: v = d5,
            steerReleaseDrainMs: w = m5,
            enableExecuteHookExec: b,
            model: _,
            hackySymbolicToolCalls: S = !1,
            writeToolResultText: x,
            symbolicPathArgumentsUnavailableFor: k,
            symbolicPathReadExecutor: T,
            onCallSettled: E
          } = e,
          C = void 0 !== m,
          I = e.createReviewGate?.(e) ?? x4,
          A = t.get(GW.Yib),
          P = o?.enabled ?? !1,
          R = u ?? "GetMcpTools",
          O = new Map(),
          D = new Map(),
          N = P ? o?.mcpDescriptors ?? [] : n?.mcpDescriptors ?? [];
        for (const e of N) {
          const t = e.tools ?? [],
            r = d ? t : t.filter(e => e.toolName !== D3),
            n = d || r.length === t.length ? e : new yC.UC({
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
          O.set(e.serverIdentifier, n);
          for (const t of r) if (t.definitionPath) {
            const r = `${e.serverIdentifier}:${t.toolName}`;
            D.set(r, t.definitionPath);
          }
        }