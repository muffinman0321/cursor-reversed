if (!da && Us) {
              let ga = Le.data.latestChatGenerationUUID ?? Le.data.chatGenerationUUID;
              if (ga === pe) {
                const th = Le.data.fullConversationHeadersOnly ?? [],
                  Hh = Lvl({
                    capability: Us,
                    headers: th
                  }),
                  lb = KKt({
                    handle: Le,
                    composerChatService: this
                  });
                zPf({
                  capability: Us,
                  headers: th,
                  completedToolCallIds: Hh,
                  isCurrentGeneration: () => (Le.data.latestChatGenerationUUID ?? Le.data.chatGenerationUUID) === ga,
                  enqueueCompletion: async s1 => {
                    await lb.resume(s1), ga = Le.data.latestChatGenerationUUID ?? Le.data.chatGenerationUUID;
                  }
                }).catch(s1 => {
                  this._logService.error("[ComposerChatService] Failed to replay ask_question decision", s1);
                });
              }
            }