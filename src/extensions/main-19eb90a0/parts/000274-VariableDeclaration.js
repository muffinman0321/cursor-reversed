const {
            resourceAccessor: t,
            name: r = "CallMcpTool",
            mcpFileSystemOptions: n,
            mcpMetaToolOptions: s,
            validateMcpToolDescriptors: o = !1,
            normalizeArgumentsToInputSchema: a = !1,
            renameUnmatchedArgumentKeys: c,
            onAutomaticArgumentFix: l,
            repairArgumentsInOnePass: u,
            getMcpToolsToolName: p,
            allowInteractiveMcpAuth: m = !1,
            nonInteractiveAuthError: h,
            requestContext: f,
            dynamicToolRegistry: y,
            isMcpToolBlocked: w,
            mcpToolBlockedModelSuffix: v,
            steerReleaseReadOnlyTools: _ = !1,
            steerReleaseMinRuntimeMs: b = Hd,
            steerReleaseDrainMs: S = Vd,
            enableExecuteHookExec: k,
            model: I,
            hackySymbolicToolCalls: x = !1,
            writeToolResultText: E,
            symbolicPathArgumentsUnavailableFor: C,
            symbolicPathReadExecutor: T,
            onCallSettled: P
          } = e,
          A = void 0 !== y,
          J = e.createReviewGate?.(e) ?? sd,
          R = t.get(gt.Yib),
          B = s?.enabled ?? !1,
          M = p ?? "GetMcpTools",
          q = new Map(),
          D = new Map(),
          N = B ? s?.mcpDescriptors ?? [] : n?.mcpDescriptors ?? [];
        for (const e of N) {
          const t = e.tools ?? [],
            r = m ? t : t.filter(e => e.toolName !== hu),
            n = m || r.length === t.length ? e : new Uc.UC({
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
          q.set(e.serverIdentifier, n);
          for (const t of r) if (t.definitionPath) {
            const r = `${e.serverIdentifier}:${t.toolName}`;
            D.set(r, t.definitionPath);
          }
        }