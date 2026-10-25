if (!nD && va) {
              let wa = Ue.data.latestChatGenerationUUID ?? Ue.data.chatGenerationUUID;
              if (wa === ke) {
                const Ym = Ue.data.fullConversationHeadersOnly ?? [],
                  vg = o3h({
                    capability: va,
                    headers: Ym
                  }),
                  uO = Nir({
                    handle: Ue,
                    composerChatService: this
                  });
                pD_({
                  capability: va,
                  headers: Ym,
                  completedToolCallIds: vg,
                  isCurrentGeneration: () => (Ue.data.latestChatGenerationUUID ?? Ue.data.chatGenerationUUID) === wa,
                  enqueueCompletion: async dO => {
                    await uO.resume(dO), wa = Ue.data.latestChatGenerationUUID ?? Ue.data.chatGenerationUUID;
                  }
                }).catch(dO => {
                  this._logService.error("[ComposerChatService] Failed to replay ask_question decision", dO);
                });
              }
            }