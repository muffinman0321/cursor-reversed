_turnRuntimeRecorder(t, e, n) {
      return b30({
        developmentTooling: Rl.developmentTooling,
        subagent: e
      }) ? i => {
        i.runtime !== tNo && this._composerDataService.updateComposerData(t, {
          lastTurnRuntime: {
            runtime: E_d(i.runtime) ?? "unknown",
            reason: i.reason
          }
        }), n?.(i);
      } : n;
    }
    getWaitingForMachineObservable(t) {
      return this._composerIdToWaitingObservable.get(t);
    }
    getResourceAccessor(t) {
      return this._composerIdToAccessor.get(t);
    }
    _setResourceAccessor(t, e) {
      const n = this._composerIdToAccessor.has(t);
      this._requestContextSnapshots.delete(t), e === void 0 ? this._composerIdToAccessor.deleteAndDispose(t) : this._composerIdToAccessor.set(t, e), (n || e !== void 0) && this._onDidChangeResourceAccessor.fire(t);
    }
    _detachResourceAccessor(t) {
      this._requestContextSnapshots.delete(t);
      const e = this._composerIdToAccessor.deleteAndLeak(t);
      return e !== void 0 && this._onDidChangeResourceAccessor.fire(t), e;
    }
    getInteractionUpdatesEvent(t) {
      const e = this;
      return n => {
        const i = e._pendingOptimisticUpdatesByComposerId.get(t);
        i?.length && (n(i), e._pendingOptimisticUpdatesByComposerId.delete(t));
        let r = e._composerIdToInteractionUpdatesEmitter.get(t);
        return r || (r = new Ze(), e._composerIdToInteractionUpdatesEmitter.set(t, r)), r.event(n);
      };
    }
    fireOptimisticUserMessageAppended(t, e, n, i, r) {
      const s = new Ik({
          message: {
            case: "userMessageAppended",
            value: new KTr({
              userMessage: new Qk({
                text: e,
                richText: i ?? e,
                messageId: n,
                ...(dEt(r) ? {
                  isSimulatedMsg: !0,
                  simulatedMsgReason: r
                } : {})
              })
            })
          }
        }),
        o = this._pendingOptimisticUpdatesByComposerId.get(t) ?? [];
      o.push(s), this._pendingOptimisticUpdatesByComposerId.set(t, o);
      const a = this._composerIdToInteractionUpdatesEmitter.get(t);
      a && a.fire([s]);
    }
    _fireInteractionUpdates(t, e) {
      const n = this._composerIdToInteractionUpdatesEmitter.get(t);
      n && n.fire(e);
    }
    async cancelExecByToolCallId(t, e) {
      const n = this._composerIdToAccessor.get(t);
      if (!n) throw new Error(`No resource accessor found for composer: ${t}`);
      await n.cancelByToolCallId(e);
    }