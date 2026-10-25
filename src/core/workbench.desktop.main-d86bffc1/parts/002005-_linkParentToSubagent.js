_linkParentToSubagent(e, t, n) {
          const i = this._scanLoadedComposersForParentBubbleByToolCallId(e, n);
          if (!i) return;
          const r = i.toolFormer.getBubbleData(i.bubbleId),
            s = r?.tool === ct.TASK_V2 ? r.additionalData : void 0,
            o = s?.subagentComposerId?.trim(),
            a = iGh(s?.supersededSubagentComposerIds, o, t);
          i.toolFormer.setBubbleData(i.bubbleId, {
            additionalData: {
              subagentComposerId: t,
              ...(a ? {
                supersededSubagentComposerIds: a
              } : {})
            }
          }), this._composerDataService.updateComposerDataSetStore(i.parentHandle, c => {
            c("subagentComposerIds", l => {
              const u = l ?? [];
              return u.includes(t) ? u : [...u, t];
            });
          });
        }
        _linkParentToSubagentVerified(e, t, n) {
          const i = this._scanLoadedComposersForParentBubbleByToolCallId(e, n);
          if (!i) return !1;
          const r = i.toolFormer.getBubbleData(i.bubbleId),
            s = r?.tool === ct.TASK_V2 ? r.additionalData : void 0,
            o = iGh(s?.supersededSubagentComposerIds, s?.subagentComposerId?.trim(), t);
          try {
            i.toolFormer.setBubbleDataOrThrow(i.bubbleId, {
              additionalData: {
                subagentComposerId: t,
                ...(o ? {
                  supersededSubagentComposerIds: o
                } : {})
              }
            });
          } catch {
            return !1;
          }
          const a = i.toolFormer.getBubbleData(i.bubbleId);
          return a?.tool !== ct.TASK_V2 || a.toolCallId !== e || a.additionalData?.subagentComposerId !== t ? !1 : (this._composerDataService.updateComposerDataSetStore(i.parentHandle, c => {
            c("subagentComposerIds", l => {
              const u = l ?? [];
              return u.includes(t) ? u : [...u, t];
            });
          }), !0);
        }
        _scanLoadedComposersForParentBubbleByToolCallId(e, t) {
          const n = t?.trim(),
            i = n ? [n] : this._composerDataService.getLoadedComposers();
          for (const r of i) {
            const s = this._composerDataService.getHandleIfLoaded(r);
            if (!s) continue;
            const o = this._composerDataService.getComposerCapability(s, fs.TOOL_FORMER);
            if (!o) continue;
            const a = o.getBubbleIdByToolCallId(e);
            if (a) return {
              parentHandle: s,
              bubbleId: a,
              toolFormer: o
            };
          }
        }
        _scanLoadedComposersForParentBubbleBySubagentId(e) {
          for (const t of this._composerDataService.getLoadedComposers()) {
            const n = this._composerDataService.getHandleIfLoaded(t);
            if (!n) continue;
            const i = n.data.conversationMap ?? {},
              r = n.data.fullConversationHeadersOnly.map(c => c.bubbleId).filter(c => typeof c == "string"),
              o = (r.length > 0 ? r : Object.keys(i)).slice().reverse().find(c => {
                const l = i[c];
                return l ? l.toolFormerData?.additionalData?.subagentComposerId === e : !1;
              });
            if (!o) continue;
            const a = this._composerDataService.getComposerCapability(n, fs.TOOL_FORMER);
            if (a) return {
              parentHandle: n,
              bubbleId: o,
              toolFormer: a
            };
          }
        }
        _resolveInheritedGitWorktree(e) {
          const t = e.parentConversationId.trim(),
            n = t ? this._composerDataService.getHandleIfLoaded(t) : void 0;
          if (!n) return;
          const i = this._composerDataService.getComposerData(n);
          if (i?.gitWorktree) return i.gitWorktree;
          const r = this._composerDataService.getRootComposerId(n.data.composerId);
          if (r === n.data.composerId) return;
          const s = this._composerDataService.getHandleIfLoaded(r);
          return s ? this._composerDataService.getComposerData(s)?.gitWorktree : void 0;
        }