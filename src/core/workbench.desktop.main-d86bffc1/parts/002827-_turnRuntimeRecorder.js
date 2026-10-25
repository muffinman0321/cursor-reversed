_turnRuntimeRecorder(e, t, n) {
      return f9y({
        developmentTooling: Dc.developmentTooling,
        subagent: t
      }) ? i => {
        i.runtime !== Rms && this._composerDataService.updateComposerData(e, {
          lastTurnRuntime: {
            runtime: Ial(i.runtime) ?? "unknown",
            reason: i.reason
          }
        }), n?.(i);
      } : n;
    }
    getWaitingForMachineObservable(e) {
      return this._composerIdToWaitingObservable.get(e);
    }
    getResourceAccessor(e) {
      return this._composerIdToAccessor.get(e);
    }
    _setResourceAccessor(e, t) {
      const n = this._composerIdToAccessor.has(e);
      this._requestContextSnapshots.delete(e), t === void 0 ? this._composerIdToAccessor.deleteAndDispose(e) : this._composerIdToAccessor.set(e, t), (n || t !== void 0) && this._onDidChangeResourceAccessor.fire(e);
    }
    _detachResourceAccessor(e) {
      this._requestContextSnapshots.delete(e);
      const t = this._composerIdToAccessor.deleteAndLeak(e);
      return t !== void 0 && this._onDidChangeResourceAccessor.fire(e), t;
    }
    getInteractionUpdatesEvent(e) {
      const t = this;
      return n => {
        const i = t._pendingOptimisticUpdatesByComposerId.get(e);
        i?.length && (n(i), t._pendingOptimisticUpdatesByComposerId.delete(e));
        let r = t._composerIdToInteractionUpdatesEmitter.get(e);
        return r || (r = new be(), t._composerIdToInteractionUpdatesEmitter.set(e, r)), r.event(n);
      };
    }
    fireOptimisticUserMessageAppended(e, t, n, i, r) {
      const s = new dy({
          message: {
            case: "userMessageAppended",
            value: new VGi({
              userMessage: new o0({
                text: t,
                richText: i ?? t,
                messageId: n,
                ...(ait(r) ? {
                  isSimulatedMsg: !0,
                  simulatedMsgReason: r
                } : {})
              })
            })
          }
        }),
        o = this._pendingOptimisticUpdatesByComposerId.get(e) ?? [];
      o.push(s), this._pendingOptimisticUpdatesByComposerId.set(e, o);
      const a = this._composerIdToInteractionUpdatesEmitter.get(e);
      a && a.fire([s]);
    }
    _fireInteractionUpdates(e, t) {
      const n = this._composerIdToInteractionUpdatesEmitter.get(e);
      n && n.fire(t);
    }
    async cancelExecByToolCallId(e, t) {
      const n = this._composerIdToAccessor.get(e);
      if (!n) throw new Error(`No resource accessor found for composer: ${e}`);
      await n.cancelByToolCallId(t);
    }