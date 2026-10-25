_linkParentToSubagent(t, e, n) {
          const i = this._scanLoadedComposersForParentBubbleByToolCallId(t, n);
          if (!i) return;
          const r = i.toolFormer.getBubbleData(i.bubbleId),
            s = r?.tool === St.TASK_V2 ? r.additionalData : void 0,
            o = s?.subagentComposerId?.trim(),
            a = PBf(s?.supersededSubagentComposerIds, o, e);
          i.toolFormer.setBubbleData(i.bubbleId, {
            additionalData: {
              subagentComposerId: e,
              ...(a ? {
                supersededSubagentComposerIds: a
              } : {})
            }
          }), this._composerDataService.updateComposerDataSetStore(i.parentHandle, l => {
            l("subagentComposerIds", c => {
              const u = c ?? [];
              return u.includes(e) ? u : [...u, e];
            });
          });
        }
        _linkParentToSubagentVerified(t, e, n) {
          const i = this._scanLoadedComposersForParentBubbleByToolCallId(t, n);
          if (!i) return !1;
          const r = i.toolFormer.getBubbleData(i.bubbleId),
            s = r?.tool === St.TASK_V2 ? r.additionalData : void 0,
            o = PBf(s?.supersededSubagentComposerIds, s?.subagentComposerId?.trim(), e);
          try {
            i.toolFormer.setBubbleDataOrThrow(i.bubbleId, {
              additionalData: {
                subagentComposerId: e,
                ...(o ? {
                  supersededSubagentComposerIds: o
                } : {})
              }
            });
          } catch {
            return !1;
          }
          const a = i.toolFormer.getBubbleData(i.bubbleId);
          return a?.tool !== St.TASK_V2 || a.toolCallId !== t || a.additionalData?.subagentComposerId !== e ? !1 : (this._composerDataService.updateComposerDataSetStore(i.parentHandle, l => {
            l("subagentComposerIds", c => {
              const u = c ?? [];
              return u.includes(e) ? u : [...u, e];
            });
          }), !0);
        }
        _scanLoadedComposersForParentBubbleByToolCallId(t, e) {
          const n = e?.trim(),
            i = n ? [n] : this._composerDataService.getLoadedComposers();
          for (const r of i) {
            const s = this._composerDataService.getHandleIfLoaded(r);
            if (!s) continue;
            const o = this._composerDataService.getComposerCapability(s, lo.TOOL_FORMER);
            if (!o) continue;
            const a = o.getBubbleIdByToolCallId(t);
            if (a) return {
              parentHandle: s,
              bubbleId: a,
              toolFormer: o
            };
          }
        }
        _scanLoadedComposersForParentBubbleBySubagentId(t) {
          for (const e of this._composerDataService.getLoadedComposers()) {
            const n = this._composerDataService.getHandleIfLoaded(e);
            if (!n) continue;
            const i = n.data.conversationMap ?? {},
              r = n.data.fullConversationHeadersOnly.map(l => l.bubbleId).filter(l => typeof l == "string"),
              o = (r.length > 0 ? r : Object.keys(i)).slice().reverse().find(l => {
                const c = i[l];
                return c ? c.toolFormerData?.additionalData?.subagentComposerId === t : !1;
              });
            if (!o) continue;
            const a = this._composerDataService.getComposerCapability(n, lo.TOOL_FORMER);
            if (a) return {
              parentHandle: n,
              bubbleId: o,
              toolFormer: a
            };
          }
        }
        _resolveInheritedGitWorktree(t) {
          const e = t.parentConversationId.trim(),
            n = e ? this._composerDataService.getHandleIfLoaded(e) : void 0;
          if (!n) return;
          const i = this._composerDataService.getComposerData(n);
          if (i?.gitWorktree) return i.gitWorktree;
          const r = this._composerDataService.getRootComposerId(n.data.composerId);
          if (r === n.data.composerId) return;
          const s = this._composerDataService.getHandleIfLoaded(r);
          return s ? this._composerDataService.getComposerData(s)?.gitWorktree : void 0;
        }