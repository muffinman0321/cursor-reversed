function Rir() {}
    function Cir(t, r, e, n, s) {
      const i = [];
      let o;
      for (; r;) i.push(r), o = r.previousComponent, delete r.previousComponent, r = o;
      i.reverse();
      let a = 0,
        u = i.length,
        c = 0,
        l = 0;
      for (; a < u; a++) {
        let r = i[a];
        if (r.removed) {
          if (r.value = t.join(n.slice(l, l + r.count)), l += r.count, a && i[a - 1].added) {
            let t = i[a - 1];
            i[a - 1] = i[a], i[a] = t;
          }
        } else {
          if (!r.added && s) {
            let s = e.slice(c, c + r.count);
            s = s.map((function (t, r) {
              let e = n[l + r];
              return e.length > t.length ? e : t;
            })), r.value = t.join(s);
          } else r.value = t.join(e.slice(c, c + r.count));
          c += r.count, r.added || (l += r.count);
        }
      }
      let m = i[u - 1];
      return u > 1 && "string" == typeof m.value && (m.added || m.removed) && t.equals("", m.value) && (i[u - 2].value += m.value, i.pop()), i;
    }
    Rir.prototype = {
      diff(t, r, e = {}) {
        let n = e.callback;
        "function" == typeof e && (n = e, e = {}), this.options = e;
        let s = this;
        function i(t) {
          return n ? (setTimeout((function () {
            n(void 0, t);
          }), 0), !0) : t;
        }
        t = this.castInput(t), r = this.castInput(r), t = this.removeEmpty(this.tokenize(t));
        let o = (r = this.removeEmpty(this.tokenize(r))).length,
          a = t.length,
          u = 1,
          c = o + a;
        e.maxEditLength && (c = Math.min(c, e.maxEditLength));
        const l = e.timeout ?? 1 / 0,
          m = Date.now() + l;
        let d = [{
            oldPos: -1,
            lastComponent: void 0
          }],
          f = this.extractCommon(d[0], r, t, 0);
        if (d[0].oldPos + 1 >= a && f + 1 >= o) return i([{
          value: this.join(r),
          count: r.length
        }]);
        let p = -1 / 0,
          h = 1 / 0;
        function g() {
          for (let e = Math.max(p, -u); e <= Math.min(h, u); e += 2) {
            let n,
              u = d[e - 1],
              c = d[e + 1];
            u && (d[e - 1] = void 0);
            let l = !1;
            if (c) {
              const t = c.oldPos - e;
              l = c && 0 <= t && t < o;
            }
            let m = u && u.oldPos + 1 < a;
            if (l || m) {
              if (n = !m || l && u.oldPos + 1 < c.oldPos ? s.addToPath(c, !0, void 0, 0) : s.addToPath(u, void 0, !0, 1), f = s.extractCommon(n, r, t, e), n.oldPos + 1 >= a && f + 1 >= o) return i(Cir(s, n.lastComponent, r, t, s.useLongestToken));
              d[e] = n, n.oldPos + 1 >= a && (h = Math.min(h, e - 1)), f + 1 >= o && (p = Math.max(p, e + 1));
            } else d[e] = void 0;
          }
          u++;
        }
        if (n) !function t() {
          setTimeout((function () {
            if (u > c || Date.now() > m) return n();
            g() || t();
          }), 0);
        }();else for (; u <= c && Date.now() <= m;) {
          let t = g();
          if (t) return t;
        }
      },
      addToPath(t, r, e, n) {
        let s = t.lastComponent;
        return s && s.added === r && s.removed === e ? {
          oldPos: t.oldPos + n,
          lastComponent: {
            count: s.count + 1,
            added: r,
            removed: e,
            previousComponent: s.previousComponent
          }
        } : {
          oldPos: t.oldPos + n,
          lastComponent: {
            count: 1,
            added: r,
            removed: e,
            previousComponent: s
          }
        };
      },
      extractCommon(t, r, e, n) {
        let s = r.length,
          i = e.length,
          o = t.oldPos,
          a = o - n,
          u = 0;
        for (; a + 1 < s && o + 1 < i && this.equals(r[a + 1], e[o + 1]);) a++, o++, u++;
        return u && (t.lastComponent = {
          count: u,
          previousComponent: t.lastComponent
        }), t.oldPos = o, a;
      },
      equals(t, r) {
        return this.options.comparator ? this.options.comparator(t, r) : t === r || this.options.ignoreCase && t.toLowerCase() === r.toLowerCase();
      },
      removeEmpty(t) {
        let r = [];
        for (let e = 0; e < t.length; e++) t[e] && r.push(t[e]);
        return r;
      },
      castInput: t => t,
      tokenize: t => t.split(""),
      join: t => t.join("")
    };
    const Uir = new Rir();
    function Air(t, r, e) {
      return Uir.diff(t, r, e);
    }
    Uir.tokenize = function (t) {
      this.options.stripTrailingCr && (t = t.replace(/\r\n/g, "\n"));
      let r = [],
        e = t.split(/(\n|\r\n)/);
      e[e.length - 1] || e.pop();
      for (let t = 0; t < e.length; t++) {
        let n = e[t];
        t % 2 && !this.options.newlineIsToken ? r[r.length - 1] += n : (this.options.ignoreWhitespace && (n = n.trim()), r.push(n));
      }
      return r;
    };
    class Oir {
      constructor(t) {
        this.cache = new Map(), this.maxSize = t;
      }
      get size() {
        return this.cache.size;
      }
      get(t) {
        const r = this.cache.get(t);
        return r && (this.cache.delete(t), this.cache.set(t, r)), r;
      }
      set(t, r) {
        if (this.cache.has(t)) this.cache.delete(t);else if (this.cache.size >= this.maxSize) {
          const t = this.cache.keys().next().value;
          t && this.cache.delete(t);
        }
        this.cache.set(t, r);
      }
      delete(t) {
        this.cache.delete(t);
      }
    }
    class Nir {
      constructor() {
        this.isLocked = !1, this.queue = [];
      }
      async acquire() {
        return new Promise(t => {
          this.isLocked ? this.queue.push(() => {
            this.isLocked = !0, t(this.release.bind(this));
          }) : (this.isLocked = !0, t(this.release.bind(this)));
        });
      }
      release() {
        this.isLocked = !1;
        const t = this.queue.shift();
        t && t();
      }
    }
    class Mir {
      constructor(t = 100) {
        this.locks = new Oir(t);
      }
      async acquireLock(t) {
        let r = this.locks.get(t);
        return r || (r = new Nir(), this.locks.set(t, r)), r.acquire();
      }
    }
    const $ir = /^[a-zA-Z\u{C0}-\u{FF}\u{D8}-\u{F6}\u{F8}-\u{2C6}\u{2C8}-\u{2D7}\u{2DE}-\u{2FF}\u{1E00}-\u{1EFF}]+$/u,
      Dir = /\S/,
      Fir = new Rir();
    Fir.equals = function (t, r) {
      return this.options.ignoreCase && (t = t.toLowerCase(), r = r.toLowerCase()), t === r || this.options.ignoreWhitespace && !Dir.test(t) && !Dir.test(r);
    }, Fir.tokenize = function (t) {
      let r = t.split(/([^\S\r\n]+|[()[\]{}'"\r\n]|\b)/);
      for (let t = 0; t < r.length - 1; t++) !r[t + 1] && r[t + 2] && $ir.test(r[t]) && $ir.test(r[t + 2]) && (r[t] += r[t + 2], r.splice(t + 1, 2), t--);
      return r;
    };
    function Lir(t, r, e) {
      try {
        const {
          range: n,
          text: s
        } = r;
        if (n.startLineNumber > t.length + 1 || n.startLineNumber === t.length + 1 && 1 !== n.startColumn) throw new Error("Start of the range is outside the file.");
        const {
            startLineNumber: i,
            startColumn: o,
            endLineNumber: a,
            endColumn: u
          } = n,
          c = (t[i - 1] ?? "").substring(0, o - 1),
          l = t[a - 1] ?? "",
          m = 1 === u ? l : l.substring(u - 1);
        !0 === e?.noNeedToMakeSureLinesAreLines ? t.splice(i - 1, a - i + 1, c + s + m) : t.splice(i - 1, a - i + 1, ...(c + s + m).split("\n"));
      } catch (t) {
        throw t;
      }
    }
    function Gir(t, r) {
      const e = t.split("\n");
      return Lir(e, r, {
        noNeedToMakeSureLinesAreLines: !0
      }), e.join("\n");
    }
    const zir = "cursorhashversionC7wtBsDmlFaPg4ToTvIlm";
    function Kir(t, r) {
      if (void 0 === r || 0 === r) return `${jir(t, 0)}`;
      if (1 === r) {
        const r = `${zir}:1:`;
        return t.length > 1e4 ? `${r}${jir(t, 0)}` : `${r}${t}`;
      }
      throw new Error("Unsupported hash version");
    }
    function jir(t, r) {
      r = Vir(149417, r);
      for (let e = 0, n = t.length; e < n; e++) r = Vir(t.charCodeAt(e), r);
      return r;
    }
    function Vir(t, r) {
      return (r << 5) - r + t | 0;
    }
    function Hir(t) {
      return {
        startLineNumber: t.range.startLineNumber,
        endLineNumberExclusive: t.range.endLineNumber + 1
      };
    }
    function Wir(t) {
      return {
        startLineNumber: t.range.startLineNumber,
        endLineNumberExclusive: t.range.startLineNumber + t.text.split("\n").length
      };
    }
    function Qir(t, r, e) {
      const n = t => t > r.startLineNumber ? t > r.endLineNumberExclusive ? e.endLineNumberExclusive - r.endLineNumberExclusive : e.endLineNumberExclusive - t : 0;
      return {
        startLineNumber: Math.min(e.startLineNumber, t.startLineNumber + n(t.startLineNumber)),
        endLineNumberExclusive: Math.max(e.endLineNumberExclusive, t.endLineNumberExclusive + n(t.endLineNumberExclusive))
      };
    }
    function Yir(t, r) {
      const e = function (t, r) {
        const e = Math.max(t.startLineNumber, r.startLineNumber);
        let n = Math.min(t.endLineNumberExclusive, r.endLineNumberExclusive);
        e > n && (n = e);
        return {
          startLineNumber: e,
          endLineNumberExclusive: n
        };
      }(t, r);
      return e.endLineNumberExclusive - e.startLineNumber;
    }
    class Xir {
      constructor(t) {
        this.diffHistorySizeLimit = 90, this.patchStringSizeLimit = 40, this.whitespacePatchStringSizeLimit = 5, this.keepRecentModelHashCount = 20, this.keepRecentlyRejectedEditModelHashCount = 5, this.timeoutCount = 0, this.useFullFileDiffsTilUnmerged = !1, this.includeUnchangedLines = !0, this.previousCompiledGlobalDiffTrajectories = [], this.latestCompiledGlobalDiffTrajectoriesVersion = void 0, this.version = void 0, this._diffStateByIdentifier = {}, this.latestRangeByIdentifier = {}, this.processModelChangeLoopRunning = !1, this.changesToProcessArgs = [], this.MAX_LOOP_DURATION_MS = 5e3, this.diffHistorySizeLimit = t.diffHistorySizeLimit ?? this.diffHistorySizeLimit, this.patchStringSizeLimit = t.patchStringSizeLimit ?? this.patchStringSizeLimit, this.recentModelHashes = t.skipModelHash ? void 0 : {}, this.recentlyRejectedEditModelHashes = t.skipModelHash ? void 0 : {}, this.saveOneBeforeLastModelValue = t.saveOneBeforeLastModelValue ?? !1, this.keepWhitespaceOnlyChanges = t.keepWhitespaceOnlyChanges ?? !1, this.alwaysUseFullFileDiff = t.alwaysUseFullFileDiff ?? !1, this.gitDiffExtraContextRadius = t.gitDiffExtraContextRadius ?? 0, this.mergingBehavior = t.mergingBehavior, this.changeIndex = 0, this.includeUnchangedLines = t.includeUnchangedLines ?? !0, this.modelLockManager = new Mir(10);
      }
      async holdFileLock(t) {
        return this.modelLockManager.acquireLock(t);
      }
      initModel(t, r, e) {
        void 0 !== this.recentModelHashes && (this.recentModelHashes[t] ??= [], this.recentModelHashes[t].push({
          modelHash: Kir(r, 1),
          seenAt: Date.now()
        }), this.recentModelHashes[t] = this.recentModelHashes[t].slice(-this.keepRecentModelHashCount)), this._diffStateByIdentifier[t] = {
          oneBeforeLastModel: this.saveOneBeforeLastModelValue ? r : void 0,
          oldestModel: r,
          newModel: r,
          diffHistory: [],
          lastEditTime: ++this.changeIndex,
          modelVersion: e
        };
      }
      getOneBeforeLastModelValue(t) {
        return this._diffStateByIdentifier[t]?.oneBeforeLastModel;
      }
      getModelValue(t) {
        return this._diffStateByIdentifier[t]?.newModel;
      }
      getModelVersion(t) {
        return this._diffStateByIdentifier[t]?.modelVersion;
      }
      updateModelVersion(t, r) {
        const e = this._diffStateByIdentifier[t];
        void 0 !== e && (e.modelVersion = r);
      }
      getTimeoutCount() {
        return this.timeoutCount;
      }
      filterPatch(t) {
        const r = t?.string.split("\n").length ?? 0;
        return void 0 !== t && "" !== t.string.trim() && r <= this.patchStringSizeLimit && (!t.isWhitespaceChange || r <= this.whitespacePatchStringSizeLimit);
      }
      async compileGlobalDiffTrajectories(t, r) {
        if (void 0 !== this.version && this.latestCompiledGlobalDiffTrajectoriesVersion === this.version) return this.previousCompiledGlobalDiffTrajectories;
        const e = t ?? {};
        let n = [];
        for (const t in this._diffStateByIdentifier) {
          const e = this._diffStateByIdentifier[t].diffHistory;
          n = n.concat(e.map(r => ({
            ...r,
            modelIdentifier: t
          })));
          const s = this._diffStateByIdentifier[t].addedRangeInNewModelOneIndexed,
            i = this._diffStateByIdentifier[t].lastEditTime;
          if (void 0 !== s && void 0 !== i) try {
            const e = await this.getPatchOfActiveDiff(t, r, !0);
            n.push({
              modelIdentifier: t,
              lastEditTime: i,
              patch: e
            });
          } catch (r) {
            if (this.updateOldestModel(t, this._diffStateByIdentifier[t].newModel), !(r instanceof Error && r.message.toLowerCase().includes("timeout"))) throw r;
            this.timeoutCount++;
          }
        }
        n.sort((t, r) => t.lastEditTime - r.lastEditTime);
        const s = n.filter(t => this.filterPatch(t.patch)).slice(-this.diffHistorySizeLimit).map((t, r) => new gnr({
          fileName: e[t.modelIdentifier] ?? t.modelIdentifier,
          diffHistory: [t.patch.string],
          diffHistoryTimestamps: []
        })).reduce((t, r) => {
          if (0 === t.length) return [r];
          const e = t[t.length - 1];
          return e.fileName === r.fileName ? (e.diffHistory.push(...r.diffHistory), e.diffHistoryTimestamps.push(...r.diffHistoryTimestamps)) : t.push(r), t;
        }, []);
        return this.latestCompiledGlobalDiffTrajectoriesVersion = this.version, this.previousCompiledGlobalDiffTrajectories = s, s;
      }
      isRevertingToRecentModel(t, r) {
        if (null == this.recentModelHashes) throw new Error("Model history tracking is disabled");
        const e = Kir(r, 1),
          n = this.recentModelHashes[t] ?? [],
          s = Date.now() - 12e4;
        return n.some(t => t.modelHash === e && t.seenAt > s);
      }
      isSuggestingRecentlyRejectedEdit(t, r, e, n) {
        if (null == this.recentlyRejectedEditModelHashes) throw new Error("Model history tracking is disabled");
        const s = this.recentlyRejectedEditModelHashes[t] ?? [],
          i = Kir(r, 1),
          o = s.find(t => t.modelHash === i);
        return void 0 !== o?.numberOfTimesSoftRejected && o.numberOfTimesSoftRejected >= e || void 0 !== o?.numberOfTimesHardRejected && o.numberOfTimesHardRejected >= n;
      }
      recordRejectedEdit(t, r, e) {
        if (null == this.recentlyRejectedEditModelHashes) return;
        this.recentlyRejectedEditModelHashes[t] ??= [];
        const n = Kir(r, 1),
          s = this.recentlyRejectedEditModelHashes[t].find(t => t.modelHash === n);
        s ? (s.numberOfTimesSoftRejected++, e || s.numberOfTimesHardRejected++) : this.recentlyRejectedEditModelHashes[t].push({
          modelHash: n,
          numberOfTimesSoftRejected: 1,
          numberOfTimesHardRejected: e ? 0 : 1
        }), this.recentlyRejectedEditModelHashes[t].length > this.keepRecentlyRejectedEditModelHashCount && this.recentlyRejectedEditModelHashes[t].shift();
      }
      async processModelChangesLoopWithTimeout() {
        if (this.processModelChangeLoopRunning) return;
        let t;
        const r = new Promise(r => {
          t = setTimeout(() => {
            console.warn("processModelChangesLoop timed out"), r();
          }, this.MAX_LOOP_DURATION_MS);
        });
        try {
          this.processModelChangeLoopRunning = !0, await Promise.race([this.processModelChangesLoop().then(() => clearTimeout(t)), r]);
        } catch (t) {
          console.error("Error in processModelChangesLoop:", t);
        } finally {
          this.processModelChangeLoopRunning = !1;
        }
      }
      async processModelChangesLoop() {
        for (; this.changesToProcessArgs.length > 0;) {
          const t = this.changesToProcessArgs.shift();
          if (void 0 === t) break;
          const {
            useFullFileDiffForThisCall: r,
            uniqueModelIdentifier: e,
            newModelValue: n,
            addedRangeInNewModelOneIndexed: s,
            deletedRangeInOldModelOneIndexed: i
          } = t;
          if (r && (this.useFullFileDiffsTilUnmerged = !0), void 0 === this._diffStateByIdentifier[e]) return void this.initModel(e, n);
          const {
            addedRangeInNewModelOneIndexed: o,
            newModel: a,
            lastEditTime: u
          } = this._diffStateByIdentifier[e];
          if (void 0 === o || void 0 === u) r || (this.useFullFileDiffsTilUnmerged = !1), this._diffStateByIdentifier[e].addedRangeInNewModelOneIndexed = s, this._diffStateByIdentifier[e].rangesOfAccumulatedChanges = {
            currentRange: s,
            pastRange: i
          };else {
            const t = this.shouldMerge({
                lastDiffRange: o,
                replacedChangeRange: i
              }),
              n = this._diffStateByIdentifier[e].rangesOfAccumulatedChanges;
            if (t && this.newestModelIdentifier() === e) {
              const {
                startLineNumber: t,
                endLineNumberExclusive: r
              } = Qir(o, i, s);
              if (this._diffStateByIdentifier[e].addedRangeInNewModelOneIndexed = {
                startLineNumber: t,
                endLineNumberExclusive: r
              }, void 0 === n) ;else {
                const t = Zir({
                  firstAddedRange: n.currentRange,
                  firstRemovedRange: n.pastRange,
                  secondAddedRange: s,
                  secondRemovedRange: i
                });
                this._diffStateByIdentifier[e].rangesOfAccumulatedChanges = t;
              }
            } else {
              try {
                const t = await this.getPatchOfActiveDiff(e, r, !1);
                this._diffStateByIdentifier[e].diffHistory.push({
                  patch: t,
                  lastEditTime: u
                }), this.cleanDiffTrajectories();
              } catch (t) {
                if (!(t instanceof Error && t.message.toLowerCase().includes("timeout"))) throw t;
                this.timeoutCount++;
              }
              this.updateOldestModel(e, a), this._diffStateByIdentifier[e].addedRangeInNewModelOneIndexed = s, r || (this.useFullFileDiffsTilUnmerged = !1), this._diffStateByIdentifier[e].rangesOfAccumulatedChanges = {
                currentRange: s,
                pastRange: i
              };
            }
          }
          this._diffStateByIdentifier[e].lastEditTime = ++this.changeIndex, this.updateNewModel(e, n), t.callback && t.callback();
        }
      }
      async processModelChange(t) {
        this.changesToProcessArgs.push(t), void 0 !== this.recentModelHashes && (this.recentModelHashes[t.uniqueModelIdentifier] ??= [], this.recentModelHashes[t.uniqueModelIdentifier].push({
          modelHash: Kir(t.newModelValue, 1),
          seenAt: Date.now()
        }), this.recentModelHashes[t.uniqueModelIdentifier] = this.recentModelHashes[t.uniqueModelIdentifier].slice(-this.keepRecentModelHashCount)), await this.processModelChangesLoopWithTimeout();
      }
      removeOldestDiffTrajectory() {
        let t = 1 / 0,
          r = null;
        for (const e in this._diffStateByIdentifier) {
          const n = this._diffStateByIdentifier[e].diffHistory;
          if (n.length > 0) {
            const s = n[0].lastEditTime;
            s < t && (t = s, r = e);
          }
        }
        null !== r && this._diffStateByIdentifier[r].diffHistory.shift();
      }
      copyAtPointInTime(t) {
        const r = new Xir({
          diffHistorySizeLimit: this.diffHistorySizeLimit,
          patchStringSizeLimit: this.patchStringSizeLimit,
          gitDiffExtraContextRadius: this.gitDiffExtraContextRadius
        });
        for (const e in this._diffStateByIdentifier) if (t) {
          const t = this._diffStateByIdentifier[e].newModel;
          r.initModel(e, t);
        } else {
          const t = this._diffStateByIdentifier[e],
            n = {
              ...t,
              oneBeforeLastModel: t.oneBeforeLastModel ? t.oneBeforeLastModel : void 0,
              newModel: t.newModel,
              oldestModel: t.oldestModel,
              rangesOfAccumulatedChanges: t.rangesOfAccumulatedChanges ? {
                currentRange: t.rangesOfAccumulatedChanges.currentRange,
                pastRange: t.rangesOfAccumulatedChanges.pastRange
              } : void 0,
              addedRangeInNewModelOneIndexed: t.addedRangeInNewModelOneIndexed ? {
                ...t.addedRangeInNewModelOneIndexed
              } : void 0,
              cachedPatchString: t.cachedPatchString ? {
                ...t.cachedPatchString
              } : void 0,
              lastEditTime: t.lastEditTime,
              modelVersion: t.modelVersion,
              diffHistory: t.diffHistory.map(t => ({
                ...t
              }))
            };
          r._diffStateByIdentifier[e] = n, r.latestRangeByIdentifier[e] = this.latestRangeByIdentifier[e];
        }
        return r;
      }
      shouldMerge({
        lastDiffRange: t,
        replacedChangeRange: r
      }) {
        const e = r.startLineNumber === t.startLineNumber && r.endLineNumberExclusive === t.endLineNumberExclusive,
          n = r.endLineNumberExclusive - r.startLineNumber == 1,
          s = this.mergingBehavior;
        if (void 0 === s) return n && t.startLineNumber === r.endLineNumberExclusive || e;
        if ("whitespace compatible" === s.type) {
          return e || n && t.startLineNumber === r.endLineNumberExclusive || n && t.endLineNumberExclusive == r.startLineNumber || r.endLineNumberExclusive - r.startLineNumber <= 2 && t.endLineNumberExclusive == r.endLineNumberExclusive;
        }
        throw new Error(`Unknown merging behavior: ${s.type}`);
      }
      cleanDiffTrajectories() {
        let t = 0;
        for (const r in this._diffStateByIdentifier) this._diffStateByIdentifier[r].diffHistory = this._diffStateByIdentifier[r].diffHistory.filter(t => this.filterPatch(t.patch)), t += this._diffStateByIdentifier[r].diffHistory.length;
        for (let r = t; r > this.diffHistorySizeLimit; r--) this.removeOldestDiffTrajectory();
      }
      async getPatchOfActiveDiff(t, r, e) {
        const {
          oldestModel: n,
          newModel: s,
          cachedPatchString: i,
          rangesOfAccumulatedChanges: o
        } = this._diffStateByIdentifier[t];
        if (void 0 !== i) return i;
        const a = this.alwaysUseFullFileDiff || r || this.useFullFileDiffsTilUnmerged ? void 0 : o,
          u = await async function ({
            past: t,
            current: r,
            radius: e,
            keepWhitespaceChanges: n,
            rangesOfPastAndCurrent: s,
            includeUnchangedLines: i = !0,
            timeout: o = 2e3
          }) {
            const {
              past: a,
              current: u,
              currentOffsetLineNumber: c,
              pastOffsetLineNumber: l
            } = function ({
              origPast: t,
              origCurrent: r,
              rangesOfPastAndCurrent: e
            }) {
              if (void 0 === e) return {
                past: t,
                current: r,
                currentOffsetLineNumber: 0,
                pastOffsetLineNumber: 0
              };
              const {
                  pastRange: n,
                  currentRange: s
                } = e,
                i = {
                  ...s
                },
                o = {
                  ...n
                },
                a = r.split("\n"),
                u = t.split("\n");
              i.endLineNumberExclusive < a.length && o.endLineNumberExclusive < u.length && (i.endLineNumberExclusive += 1, o.endLineNumberExclusive += 1);
              i.startLineNumber > 1 && o.startLineNumber > 1 && (i.startLineNumber -= 1, o.startLineNumber -= 1);
              const c = 25,
                l = Math.max(Math.min(i.startLineNumber - 1, o.startLineNumber - 1, c), 0),
                m = Math.max(Math.min(a.length + 1 - i.endLineNumberExclusive, u.length + 1 - o.endLineNumberExclusive, c), 0);
              i.startLineNumber -= l, o.startLineNumber -= l, i.endLineNumberExclusive += m, o.endLineNumberExclusive += m;
              const d = a.slice(i.startLineNumber - 1, i.endLineNumberExclusive - 1).join("\n");
              return {
                past: u.slice(o.startLineNumber - 1, o.endLineNumberExclusive - 1).join("\n"),
                current: d,
                currentOffsetLineNumber: i.startLineNumber - 1,
                pastOffsetLineNumber: o.startLineNumber - 1
              };
            }({
              origPast: t,
              origCurrent: r,
              rangesOfPastAndCurrent: s
            });
            let m;
            m = a.split("\n").length > 100 || u.split("\n").length > 100 ? await new Promise((t, r) => {
              Air(a, u, {
                callback: (e, n) => {
                  void 0 !== n ? t(n) : r(new Error("Timeout exceeded"));
                },
                timeout: o
              });
            }) : Air(a, u);
            let d = 1 / 0,
              f = -1 / 0,
              p = -1 / 0,
              h = 1;
            m.forEach(t => {
              !0 !== t.added && !0 !== t.removed || (d = Math.min(d, h), "" !== t.value.trim() && (f = Math.max(f, h + t.count - 1)), p = Math.max(p, h + t.count - 1)), h += t.count;
            }), d = Math.max(0, d - e), f === -1 / 0 && (f = p);
            if (f += e, d === 1 / 0 || f === -1 / 0) return;
            const g = a.replace(/\s/g, ""),
              _ = u.replace(/\s/g, ""),
              y = g === _;
            if (y && !0 !== n) return;
            let w = "",
              J = d - 1,
              S = d - 1;
            for (let t = d; t <= f; t++) {
              h = 1;
              const r = m.find((r, e) => {
                const n = h + r.count,
                  s = h <= t && t < n;
                return h = n, s;
              });
              if (void 0 !== r) {
                const e = t - (h - r.count);
                !0 === r.added ? (S++, w += `${(S + c).toString().padStart(0, " ")}+|` + r.value.split("\n")[e] + "\n") : !0 === r.removed ? (J++, w += `${(J + l).toString().padStart(0, " ")}-|` + r.value.split("\n")[e] + "\n") : i ? (J++, S++, w += `${(S + c).toString().padStart(0, " ")} |` + r.value.split("\n")[e] + "\n") : (J++, S++);
              }
            }
            return {
              string: w,
              isWhitespaceChange: y
            };
          }({
            past: n,
            current: s,
            radius: this.gitDiffExtraContextRadius,
            keepWhitespaceChanges: this.keepWhitespaceOnlyChanges && e,
            rangesOfPastAndCurrent: a,
            includeUnchangedLines: this.includeUnchangedLines
          });
        return !1 !== e && !1 !== u?.isWhitespaceChange || (this._diffStateByIdentifier[t].cachedPatchString = u), u;
      }
      newestModelIdentifier() {
        let t = null,
          r = -1 / 0;
        for (const e in this._diffStateByIdentifier) {
          const n = this._diffStateByIdentifier[e].lastEditTime;
          n > r && (t = e, r = n);
        }
        return t;
      }
      updateNewModel(t, r) {
        this.saveOneBeforeLastModelValue && (this._diffStateByIdentifier[t].oneBeforeLastModel = this._diffStateByIdentifier[t].newModel), this._diffStateByIdentifier[t].newModel = r, delete this._diffStateByIdentifier[t].cachedPatchString;
      }
      updateOldestModel(t, r) {
        this._diffStateByIdentifier[t].oldestModel = r, delete this._diffStateByIdentifier[t].cachedPatchString;
      }
      setKeepWhitespaceOnlyChanges(t) {
        this.keepWhitespaceOnlyChanges = t;
      }
      setIncludeUnchangedLines(t) {
        this.includeUnchangedLines = t;
      }
      setMergingBehavior(t) {
        this.mergingBehavior = t;
      }
      compareEditTimes(t) {
        if (t.firstModelIdentifier === t.secondModelIdentifier) return 0;
        const r = this._diffStateByIdentifier[t.firstModelIdentifier]?.lastEditTime,
          e = this._diffStateByIdentifier[t.secondModelIdentifier]?.lastEditTime;
        if (void 0 === r || void 0 === e) throw new Error(`Edit time is undefined for model identifier: ${t.firstModelIdentifier} or ${t.secondModelIdentifier}`);
        return r - e;
      }
    }
    function Zir({
      firstAddedRange: t,
      secondAddedRange: r,
      firstRemovedRange: e,
      secondRemovedRange: n
    }) {
      if (e.startLineNumber !== t.startLineNumber) throw new Error("firstRemovedRange.startLineNumber !== firstAddedRange.startLineNumber");
      if (n.startLineNumber !== r.startLineNumber) throw new Error("secondRemovedRange.startLineNumber !== secondAddedRange.startLineNumber");
      const s = Math.min(e.startLineNumber, n.startLineNumber),
        i = Math.max(0, n.endLineNumberExclusive - t.endLineNumberExclusive),
        o = {
          startLineNumber: s,
          endLineNumberExclusive: e.endLineNumberExclusive + i
        },
        a = s,
        u = Yir(n, {
          ...t,
          startLineNumber: 1
        }),
        c = Yir(r, {
          ...t,
          startLineNumber: 1
        }) - u;
      return {
        pastRange: o,
        currentRange: {
          startLineNumber: a,
          endLineNumberExclusive: Math.max(t.endLineNumberExclusive, r.endLineNumberExclusive) + c
        }
      };
    }
    Symbol.for("cursor.agentStreamMetadata");
    var tor = (t => (t.GetCachedServerConfig = "aiServerConfigService.getCachedServerConfig", t))(tor || {}),
      ror = (t => (t.Ack = "editHistoryDiffFormatter.ack", t.GetModelValueInRanges = "editHistoryDiffFormatter.getModelValueInRanges", t.GetModelValue = "editHistoryDiffFormatter.getModelValue", t.FormatDiffHistory = "editHistoryDiffFormatter.formatDiffHistory", t.InitModel = "editHistoryDiffFormatter.initModel", t.CompileGlobalDiffTrajectories = "editHistoryDiffFormatter.compileGlobalDiffTrajectories", t.IsRevertingToRecentModel = "editHistoryDiffFormatter.isRevertingToRecentModel", t.IsSuggestingRecentlyRejectedEdit = "editHistoryDiffFormatter.isSuggestingRecentlyRejectedEdit", t.RecordRejectedEdit = "editHistoryDiffFormatter.recordRejectedEdit", t.ProcessModelChangeLoop = "editHistoryDiffFormatter.processModelChangeLoop", t.SetEnableCppWhitespaceDiffHistoryMode = "editHistoryDiffFormatter.setEnableCppWhitespaceDiffHistoryMode", t.SetEnableCppIncludeUnchangedLines = "editHistoryDiffFormatter.setEnableCppIncludeUnchangedLines", t))(ror || {}),
      eor = (t => (t.GetFileSyncUpdates = "fileSync.getFileSyncUpdates", t.ShouldRelyOnFileSyncForFile = "fileSync.shouldRelyOnFileSyncForFile", t.GetFileSyncEncryptionHeader = "fileSync.getFileSyncEncryptionHeader", t.ResetSequentialSuccessfulSync = "fileSync.resetSequentialSuccessfulSync", t.TriggerFileSync = "fileSync.triggerFileSync", t))(eor || {}),
      nor = (t => (t.UploadToSignedUrl = "attachedMedia.uploadToSignedUrl", t))(nor || {}),
      sor = (t => (t.DNSLookup = "connectDebug.dnsLookup", t.InspectTLSInfo = "connectDebug.inspectTLSInfo", t.Http2Ping = "connectDebug.http2Ping", t))(sor || {}),
      ior = (t => (t.FREE = "free", t.PRO = "pro", t.PRO_PLUS = "pro_plus", t.ENTERPRISE = "enterprise", t.FREE_TRIAL = "free_trial", t.ULTRA = "ultra", t.PRO_STUDENT = "pro_student", t.EXPRESS = "express", t.PREMIUM = "premium", t.PLUS = "plus", t.SUPER = "super", t.UNIFIED_ULTRA = "unified_ultra", t))(ior || {});
    new Set(Object.values(ior));
    function oor(t, r, e) {
      if (void 0 !== r) {
        const t = [".env", ".env.local", ".env.development", ".env.production", ".env.test", ".env.testing", ".env.development.local", ".env.production.local", ".env.test.local", ".env.testing.local"];
        if ("plaintext" === r.languageId && t.some(t => r.fsPath.endsWith(t))) return !1;
        if (function (t, r) {
          if (Array.isArray(r) && r.includes(t)) return !0;
          return !1;
        }(r.languageId, e)) return !1;
      }
      return !0 === t;
    }
    const aor = "cursor.general.disableHttp2",
      uor = "cursor.general.disableHttp1SSE";