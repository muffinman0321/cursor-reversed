LRUCache = class _LRUCache {
      get perf() {
        return __classPrivateFieldGet(this, _LRUCache_perf, "f");
      }
      static unsafeExposeInternals(c) {
        return {
          starts: __classPrivateFieldGet(c, _LRUCache_starts, "f"),
          ttls: __classPrivateFieldGet(c, _LRUCache_ttls, "f"),
          sizes: __classPrivateFieldGet(c, _LRUCache_sizes, "f"),
          keyMap: __classPrivateFieldGet(c, _LRUCache_keyMap, "f"),
          keyList: __classPrivateFieldGet(c, _LRUCache_keyList, "f"),
          valList: __classPrivateFieldGet(c, _LRUCache_valList, "f"),
          next: __classPrivateFieldGet(c, _LRUCache_next, "f"),
          prev: __classPrivateFieldGet(c, _LRUCache_prev, "f"),
          get head() {
            return __classPrivateFieldGet(c, _LRUCache_head, "f");
          },
          get tail() {
            return __classPrivateFieldGet(c, _LRUCache_tail, "f");
          },
          free: __classPrivateFieldGet(c, _LRUCache_free, "f"),
          isBackgroundFetch: p2 => __classPrivateFieldGet(c, _LRUCache_instances, "m", _LRUCache_isBackgroundFetch).call(c, p2),
          backgroundFetch: (k2, index, options2, context2) => __classPrivateFieldGet(c, _LRUCache_instances, "m", _LRUCache_backgroundFetch).call(c, k2, index, options2, context2),
          moveToTail: index => __classPrivateFieldGet(c, _LRUCache_instances, "m", _LRUCache_moveToTail).call(c, index),
          indexes: options2 => __classPrivateFieldGet(c, _LRUCache_instances, "m", _LRUCache_indexes).call(c, options2),
          rindexes: options2 => __classPrivateFieldGet(c, _LRUCache_instances, "m", _LRUCache_rindexes).call(c, options2),
          isStale: index => __classPrivateFieldGet(c, _LRUCache_isStale, "f").call(c, index)
        };
      }
      get max() {
        return __classPrivateFieldGet(this, _LRUCache_max, "f");
      }
      get maxSize() {
        return __classPrivateFieldGet(this, _LRUCache_maxSize, "f");
      }
      get calculatedSize() {
        return __classPrivateFieldGet(this, _LRUCache_calculatedSize, "f");
      }
      get size() {
        return __classPrivateFieldGet(this, _LRUCache_size, "f");
      }
      get fetchMethod() {
        return __classPrivateFieldGet(this, _LRUCache_fetchMethod, "f");
      }
      get memoMethod() {
        return __classPrivateFieldGet(this, _LRUCache_memoMethod, "f");
      }
      get dispose() {
        return __classPrivateFieldGet(this, _LRUCache_dispose, "f");
      }
      get onInsert() {
        return __classPrivateFieldGet(this, _LRUCache_onInsert, "f");
      }
      get disposeAfter() {
        return __classPrivateFieldGet(this, _LRUCache_disposeAfter, "f");
      }
      constructor(options2) {
        _LRUCache_instances.add(this);
        _LRUCache_max.set(this, void 0);
        _LRUCache_maxSize.set(this, void 0);
        _LRUCache_dispose.set(this, void 0);
        _LRUCache_onInsert.set(this, void 0);
        _LRUCache_disposeAfter.set(this, void 0);
        _LRUCache_fetchMethod.set(this, void 0);
        _LRUCache_memoMethod.set(this, void 0);
        _LRUCache_perf.set(this, void 0);
        _LRUCache_size.set(this, void 0);
        _LRUCache_calculatedSize.set(this, void 0);
        _LRUCache_keyMap.set(this, void 0);
        _LRUCache_keyList.set(this, void 0);
        _LRUCache_valList.set(this, void 0);
        _LRUCache_next.set(this, void 0);
        _LRUCache_prev.set(this, void 0);
        _LRUCache_head.set(this, void 0);
        _LRUCache_tail.set(this, void 0);
        _LRUCache_free.set(this, void 0);
        _LRUCache_disposed.set(this, void 0);
        _LRUCache_sizes.set(this, void 0);
        _LRUCache_starts.set(this, void 0);
        _LRUCache_ttls.set(this, void 0);
        _LRUCache_hasDispose.set(this, void 0);
        _LRUCache_hasFetchMethod.set(this, void 0);
        _LRUCache_hasDisposeAfter.set(this, void 0);
        _LRUCache_hasOnInsert.set(this, void 0);
        _LRUCache_updateItemAge.set(this, () => {});
        _LRUCache_statusTTL.set(this, () => {});
        _LRUCache_setItemTTL.set(this, () => {});
        _LRUCache_isStale.set(this, () => false);
        _LRUCache_removeItemSize.set(this, _i2 => {});
        _LRUCache_addItemSize.set(this, (_i2, _s2, _st) => {});
        _LRUCache_requireSize.set(this, (_k, _v, size, sizeCalculation2) => {
          if (size || sizeCalculation2) {
            throw new TypeError("cannot set size without setting maxSize or maxEntrySize on cache");
          }
          return 0;
        });
        this[_b] = "LRUCache";
        const {
          max = 0,
          ttl,
          ttlResolution = 1,
          ttlAutopurge,
          updateAgeOnGet,
          updateAgeOnHas,
          allowStale,
          dispose: dispose2,
          onInsert,
          disposeAfter,
          noDisposeOnSet,
          noUpdateTTL,
          maxSize = 0,
          maxEntrySize = 0,
          sizeCalculation,
          fetchMethod,
          memoMethod,
          noDeleteOnFetchRejection,
          noDeleteOnStaleGet,
          allowStaleOnFetchRejection,
          allowStaleOnFetchAbort,
          ignoreFetchAbort,
          perf
        } = options2;
        if (perf !== void 0) {
          if (typeof perf?.now !== "function") {
            throw new TypeError("perf option must have a now() method if specified");
          }
        }
        __classPrivateFieldSet(this, _LRUCache_perf, perf ?? defaultPerf, "f");
        if (max !== 0 && !isPosInt(max)) {
          throw new TypeError("max option must be a nonnegative integer");
        }
        const UintArray = max ? getUintArray(max) : Array;
        if (!UintArray) {
          throw new Error(`invalid max value: ${max}`);
        }
        __classPrivateFieldSet(this, _LRUCache_max, max, "f");
        __classPrivateFieldSet(this, _LRUCache_maxSize, maxSize, "f");
        this.maxEntrySize = maxEntrySize || __classPrivateFieldGet(this, _LRUCache_maxSize, "f");
        this.sizeCalculation = sizeCalculation;
        if (this.sizeCalculation) {
          if (!__classPrivateFieldGet(this, _LRUCache_maxSize, "f") && !this.maxEntrySize) {
            throw new TypeError("cannot set sizeCalculation without setting maxSize or maxEntrySize");
          }
          if (typeof this.sizeCalculation !== "function") {
            throw new TypeError("sizeCalculation set to non-function");
          }
        }
        if (memoMethod !== void 0 && typeof memoMethod !== "function") {
          throw new TypeError("memoMethod must be a function if defined");
        }
        __classPrivateFieldSet(this, _LRUCache_memoMethod, memoMethod, "f");
        if (fetchMethod !== void 0 && typeof fetchMethod !== "function") {
          throw new TypeError("fetchMethod must be a function if specified");
        }
        __classPrivateFieldSet(this, _LRUCache_fetchMethod, fetchMethod, "f");
        __classPrivateFieldSet(this, _LRUCache_hasFetchMethod, !!fetchMethod, "f");
        __classPrivateFieldSet(this, _LRUCache_keyMap, new Map(), "f");
        __classPrivateFieldSet(this, _LRUCache_keyList, new Array(max).fill(void 0), "f");
        __classPrivateFieldSet(this, _LRUCache_valList, new Array(max).fill(void 0), "f");
        __classPrivateFieldSet(this, _LRUCache_next, new UintArray(max), "f");
        __classPrivateFieldSet(this, _LRUCache_prev, new UintArray(max), "f");
        __classPrivateFieldSet(this, _LRUCache_head, 0, "f");
        __classPrivateFieldSet(this, _LRUCache_tail, 0, "f");
        __classPrivateFieldSet(this, _LRUCache_free, Stack.create(max), "f");
        __classPrivateFieldSet(this, _LRUCache_size, 0, "f");
        __classPrivateFieldSet(this, _LRUCache_calculatedSize, 0, "f");
        if (typeof dispose2 === "function") {
          __classPrivateFieldSet(this, _LRUCache_dispose, dispose2, "f");
        }
        if (typeof onInsert === "function") {
          __classPrivateFieldSet(this, _LRUCache_onInsert, onInsert, "f");
        }
        if (typeof disposeAfter === "function") {
          __classPrivateFieldSet(this, _LRUCache_disposeAfter, disposeAfter, "f");
          __classPrivateFieldSet(this, _LRUCache_disposed, [], "f");
        } else {
          __classPrivateFieldSet(this, _LRUCache_disposeAfter, void 0, "f");
          __classPrivateFieldSet(this, _LRUCache_disposed, void 0, "f");
        }
        __classPrivateFieldSet(this, _LRUCache_hasDispose, !!__classPrivateFieldGet(this, _LRUCache_dispose, "f"), "f");
        __classPrivateFieldSet(this, _LRUCache_hasOnInsert, !!__classPrivateFieldGet(this, _LRUCache_onInsert, "f"), "f");
        __classPrivateFieldSet(this, _LRUCache_hasDisposeAfter, !!__classPrivateFieldGet(this, _LRUCache_disposeAfter, "f"), "f");
        this.noDisposeOnSet = !!noDisposeOnSet;
        this.noUpdateTTL = !!noUpdateTTL;
        this.noDeleteOnFetchRejection = !!noDeleteOnFetchRejection;
        this.allowStaleOnFetchRejection = !!allowStaleOnFetchRejection;
        this.allowStaleOnFetchAbort = !!allowStaleOnFetchAbort;
        this.ignoreFetchAbort = !!ignoreFetchAbort;
        if (this.maxEntrySize !== 0) {
          if (__classPrivateFieldGet(this, _LRUCache_maxSize, "f") !== 0) {
            if (!isPosInt(__classPrivateFieldGet(this, _LRUCache_maxSize, "f"))) {
              throw new TypeError("maxSize must be a positive integer if specified");
            }
          }
          if (!isPosInt(this.maxEntrySize)) {
            throw new TypeError("maxEntrySize must be a positive integer if specified");
          }
          __classPrivateFieldGet(this, _LRUCache_instances, "m", _LRUCache_initializeSizeTracking).call(this);
        }
        this.allowStale = !!allowStale;
        this.noDeleteOnStaleGet = !!noDeleteOnStaleGet;
        this.updateAgeOnGet = !!updateAgeOnGet;
        this.updateAgeOnHas = !!updateAgeOnHas;
        this.ttlResolution = isPosInt(ttlResolution) || ttlResolution === 0 ? ttlResolution : 1;
        this.ttlAutopurge = !!ttlAutopurge;
        this.ttl = ttl || 0;
        if (this.ttl) {
          if (!isPosInt(this.ttl)) {
            throw new TypeError("ttl must be a positive integer if specified");
          }
          __classPrivateFieldGet(this, _LRUCache_instances, "m", _LRUCache_initializeTTLTracking).call(this);
        }
        if (__classPrivateFieldGet(this, _LRUCache_max, "f") === 0 && this.ttl === 0 && __classPrivateFieldGet(this, _LRUCache_maxSize, "f") === 0) {
          throw new TypeError("At least one of max, maxSize, or ttl is required");
        }
        if (!this.ttlAutopurge && !__classPrivateFieldGet(this, _LRUCache_max, "f") && !__classPrivateFieldGet(this, _LRUCache_maxSize, "f")) {
          const code = "LRU_CACHE_UNBOUNDED";
          if (shouldWarn(code)) {
            warned.add(code);
            const msg = "TTL caching without ttlAutopurge, max, or maxSize can result in unbounded memory consumption.";
            emitWarning(msg, "UnboundedCacheWarning", code, _LRUCache);
          }
        }
      }
      getRemainingTTL(key) {
        return __classPrivateFieldGet(this, _LRUCache_keyMap, "f").has(key) ? Infinity : 0;
      }
      *entries() {
        for (const i of __classPrivateFieldGet(this, _LRUCache_instances, "m", _LRUCache_indexes).call(this)) {
          if (__classPrivateFieldGet(this, _LRUCache_valList, "f")[i] !== void 0 && __classPrivateFieldGet(this, _LRUCache_keyList, "f")[i] !== void 0 && !__classPrivateFieldGet(this, _LRUCache_instances, "m", _LRUCache_isBackgroundFetch).call(this, __classPrivateFieldGet(this, _LRUCache_valList, "f")[i])) {
            yield [__classPrivateFieldGet(this, _LRUCache_keyList, "f")[i], __classPrivateFieldGet(this, _LRUCache_valList, "f")[i]];
          }
        }
      }
      *rentries() {
        for (const i of __classPrivateFieldGet(this, _LRUCache_instances, "m", _LRUCache_rindexes).call(this)) {
          if (__classPrivateFieldGet(this, _LRUCache_valList, "f")[i] !== void 0 && __classPrivateFieldGet(this, _LRUCache_keyList, "f")[i] !== void 0 && !__classPrivateFieldGet(this, _LRUCache_instances, "m", _LRUCache_isBackgroundFetch).call(this, __classPrivateFieldGet(this, _LRUCache_valList, "f")[i])) {
            yield [__classPrivateFieldGet(this, _LRUCache_keyList, "f")[i], __classPrivateFieldGet(this, _LRUCache_valList, "f")[i]];
          }
        }
      }
      *keys() {
        for (const i of __classPrivateFieldGet(this, _LRUCache_instances, "m", _LRUCache_indexes).call(this)) {
          const k2 = __classPrivateFieldGet(this, _LRUCache_keyList, "f")[i];
          if (k2 !== void 0 && !__classPrivateFieldGet(this, _LRUCache_instances, "m", _LRUCache_isBackgroundFetch).call(this, __classPrivateFieldGet(this, _LRUCache_valList, "f")[i])) {
            yield k2;
          }
        }
      }
      *rkeys() {
        for (const i of __classPrivateFieldGet(this, _LRUCache_instances, "m", _LRUCache_rindexes).call(this)) {
          const k2 = __classPrivateFieldGet(this, _LRUCache_keyList, "f")[i];
          if (k2 !== void 0 && !__classPrivateFieldGet(this, _LRUCache_instances, "m", _LRUCache_isBackgroundFetch).call(this, __classPrivateFieldGet(this, _LRUCache_valList, "f")[i])) {
            yield k2;
          }
        }
      }
      *values() {
        for (const i of __classPrivateFieldGet(this, _LRUCache_instances, "m", _LRUCache_indexes).call(this)) {
          const v2 = __classPrivateFieldGet(this, _LRUCache_valList, "f")[i];
          if (v2 !== void 0 && !__classPrivateFieldGet(this, _LRUCache_instances, "m", _LRUCache_isBackgroundFetch).call(this, __classPrivateFieldGet(this, _LRUCache_valList, "f")[i])) {
            yield __classPrivateFieldGet(this, _LRUCache_valList, "f")[i];
          }
        }
      }
      *rvalues() {
        for (const i of __classPrivateFieldGet(this, _LRUCache_instances, "m", _LRUCache_rindexes).call(this)) {
          const v2 = __classPrivateFieldGet(this, _LRUCache_valList, "f")[i];
          if (v2 !== void 0 && !__classPrivateFieldGet(this, _LRUCache_instances, "m", _LRUCache_isBackgroundFetch).call(this, __classPrivateFieldGet(this, _LRUCache_valList, "f")[i])) {
            yield __classPrivateFieldGet(this, _LRUCache_valList, "f")[i];
          }
        }
      }
      [(_LRUCache_max = new WeakMap(), _LRUCache_maxSize = new WeakMap(), _LRUCache_dispose = new WeakMap(), _LRUCache_onInsert = new WeakMap(), _LRUCache_disposeAfter = new WeakMap(), _LRUCache_fetchMethod = new WeakMap(), _LRUCache_memoMethod = new WeakMap(), _LRUCache_perf = new WeakMap(), _LRUCache_size = new WeakMap(), _LRUCache_calculatedSize = new WeakMap(), _LRUCache_keyMap = new WeakMap(), _LRUCache_keyList = new WeakMap(), _LRUCache_valList = new WeakMap(), _LRUCache_next = new WeakMap(), _LRUCache_prev = new WeakMap(), _LRUCache_head = new WeakMap(), _LRUCache_tail = new WeakMap(), _LRUCache_free = new WeakMap(), _LRUCache_disposed = new WeakMap(), _LRUCache_sizes = new WeakMap(), _LRUCache_starts = new WeakMap(), _LRUCache_ttls = new WeakMap(), _LRUCache_hasDispose = new WeakMap(), _LRUCache_hasFetchMethod = new WeakMap(), _LRUCache_hasDisposeAfter = new WeakMap(), _LRUCache_hasOnInsert = new WeakMap(), _LRUCache_updateItemAge = new WeakMap(), _LRUCache_statusTTL = new WeakMap(), _LRUCache_setItemTTL = new WeakMap(), _LRUCache_isStale = new WeakMap(), _LRUCache_removeItemSize = new WeakMap(), _LRUCache_addItemSize = new WeakMap(), _LRUCache_requireSize = new WeakMap(), _LRUCache_instances = new WeakSet(), _LRUCache_initializeTTLTracking = function _LRUCache_initializeTTLTracking2() {
        const ttls = new ZeroArray(__classPrivateFieldGet(this, _LRUCache_max, "f"));
        const starts = new ZeroArray(__classPrivateFieldGet(this, _LRUCache_max, "f"));
        __classPrivateFieldSet(this, _LRUCache_ttls, ttls, "f");
        __classPrivateFieldSet(this, _LRUCache_starts, starts, "f");
        __classPrivateFieldSet(this, _LRUCache_setItemTTL, (index, ttl, start = __classPrivateFieldGet(this, _LRUCache_perf, "f").now()) => {
          starts[index] = ttl !== 0 ? start : 0;
          ttls[index] = ttl;
          if (ttl !== 0 && this.ttlAutopurge) {
            const t = setTimeout(() => {
              if (__classPrivateFieldGet(this, _LRUCache_isStale, "f").call(this, index)) {
                __classPrivateFieldGet(this, _LRUCache_instances, "m", _LRUCache_delete).call(this, __classPrivateFieldGet(this, _LRUCache_keyList, "f")[index], "expire");
              }
            }, ttl + 1);
            if (t.unref) {
              t.unref();
            }
          }
        }, "f");
        __classPrivateFieldSet(this, _LRUCache_updateItemAge, index => {
          starts[index] = ttls[index] !== 0 ? __classPrivateFieldGet(this, _LRUCache_perf, "f").now() : 0;
        }, "f");
        __classPrivateFieldSet(this, _LRUCache_statusTTL, (status, index) => {
          if (ttls[index]) {
            const ttl = ttls[index];
            const start = starts[index];
            if (!ttl || !start) return;
            status.ttl = ttl;
            status.start = start;
            status.now = cachedNow || getNow();
            const age = status.now - start;
            status.remainingTTL = ttl - age;
          }
        }, "f");
        let cachedNow = 0;
        const getNow = () => {
          const n = __classPrivateFieldGet(this, _LRUCache_perf, "f").now();
          if (this.ttlResolution > 0) {
            cachedNow = n;
            const t = setTimeout(() => {
              cachedNow = 0;
            }, this.ttlResolution);
            if (t.unref) {
              t.unref();
            }
          }
          return n;
        };
        this.getRemainingTTL = key => {
          const index = __classPrivateFieldGet(this, _LRUCache_keyMap, "f").get(key);
          if (index === void 0) {
            return 0;
          }
          const ttl = ttls[index];
          const start = starts[index];
          if (!ttl || !start) {
            return Infinity;
          }
          const age = (cachedNow || getNow()) - start;
          return ttl - age;
        };
        __classPrivateFieldSet(this, _LRUCache_isStale, index => {
          const s3 = starts[index];
          const t = ttls[index];
          return !!t && !!s3 && (cachedNow || getNow()) - s3 > t;
        }, "f");
      }, _LRUCache_initializeSizeTracking = function _LRUCache_initializeSizeTracking2() {
        const sizes = new ZeroArray(__classPrivateFieldGet(this, _LRUCache_max, "f"));
        __classPrivateFieldSet(this, _LRUCache_calculatedSize, 0, "f");
        __classPrivateFieldSet(this, _LRUCache_sizes, sizes, "f");
        __classPrivateFieldSet(this, _LRUCache_removeItemSize, index => {
          __classPrivateFieldSet(this, _LRUCache_calculatedSize, __classPrivateFieldGet(this, _LRUCache_calculatedSize, "f") - sizes[index], "f");
          sizes[index] = 0;
        }, "f");
        __classPrivateFieldSet(this, _LRUCache_requireSize, (k2, v2, size, sizeCalculation) => {
          if (__classPrivateFieldGet(this, _LRUCache_instances, "m", _LRUCache_isBackgroundFetch).call(this, v2)) {
            return 0;
          }
          if (!isPosInt(size)) {
            if (sizeCalculation) {
              if (typeof sizeCalculation !== "function") {
                throw new TypeError("sizeCalculation must be a function");
              }
              size = sizeCalculation(v2, k2);
              if (!isPosInt(size)) {
                throw new TypeError("sizeCalculation return invalid (expect positive integer)");
              }
            } else {
              throw new TypeError("invalid size value (must be positive integer). When maxSize or maxEntrySize is used, sizeCalculation or size must be set.");
            }
          }
          return size;
        }, "f");
        __classPrivateFieldSet(this, _LRUCache_addItemSize, (index, size, status) => {
          sizes[index] = size;
          if (__classPrivateFieldGet(this, _LRUCache_maxSize, "f")) {
            const maxSize = __classPrivateFieldGet(this, _LRUCache_maxSize, "f") - sizes[index];
            while (__classPrivateFieldGet(this, _LRUCache_calculatedSize, "f") > maxSize) {
              __classPrivateFieldGet(this, _LRUCache_instances, "m", _LRUCache_evict).call(this, true);
            }
          }
          __classPrivateFieldSet(this, _LRUCache_calculatedSize, __classPrivateFieldGet(this, _LRUCache_calculatedSize, "f") + sizes[index], "f");
          if (status) {
            status.entrySize = size;
            status.totalCalculatedSize = __classPrivateFieldGet(this, _LRUCache_calculatedSize, "f");
          }
        }, "f");
      }, _LRUCache_indexes = function* _LRUCache_indexes2({
        allowStale = this.allowStale
      } = {}) {
        if (__classPrivateFieldGet(this, _LRUCache_size, "f")) {
          for (let i = __classPrivateFieldGet(this, _LRUCache_tail, "f"); true;) {
            if (!__classPrivateFieldGet(this, _LRUCache_instances, "m", _LRUCache_isValidIndex).call(this, i)) {
              break;
            }
            if (allowStale || !__classPrivateFieldGet(this, _LRUCache_isStale, "f").call(this, i)) {
              yield i;
            }
            if (i === __classPrivateFieldGet(this, _LRUCache_head, "f")) {
              break;
            } else {
              i = __classPrivateFieldGet(this, _LRUCache_prev, "f")[i];
            }
          }
        }
      }, _LRUCache_rindexes = function* _LRUCache_rindexes2({
        allowStale = this.allowStale
      } = {}) {
        if (__classPrivateFieldGet(this, _LRUCache_size, "f")) {
          for (let i = __classPrivateFieldGet(this, _LRUCache_head, "f"); true;) {
            if (!__classPrivateFieldGet(this, _LRUCache_instances, "m", _LRUCache_isValidIndex).call(this, i)) {
              break;
            }
            if (allowStale || !__classPrivateFieldGet(this, _LRUCache_isStale, "f").call(this, i)) {
              yield i;
            }
            if (i === __classPrivateFieldGet(this, _LRUCache_tail, "f")) {
              break;
            } else {
              i = __classPrivateFieldGet(this, _LRUCache_next, "f")[i];
            }
          }
        }
      }, _LRUCache_isValidIndex = function _LRUCache_isValidIndex2(index) {
        return index !== void 0 && __classPrivateFieldGet(this, _LRUCache_keyMap, "f").get(__classPrivateFieldGet(this, _LRUCache_keyList, "f")[index]) === index;
      }, Symbol.iterator)]() {
        return this.entries();
      }
      find(fn, getOptions = {}) {
        for (const i of __classPrivateFieldGet(this, _LRUCache_instances, "m", _LRUCache_indexes).call(this)) {
          const v2 = __classPrivateFieldGet(this, _LRUCache_valList, "f")[i];
          const value = __classPrivateFieldGet(this, _LRUCache_instances, "m", _LRUCache_isBackgroundFetch).call(this, v2) ? v2.__staleWhileFetching : v2;
          if (value === void 0) continue;
          if (fn(value, __classPrivateFieldGet(this, _LRUCache_keyList, "f")[i], this)) {
            return this.get(__classPrivateFieldGet(this, _LRUCache_keyList, "f")[i], getOptions);
          }
        }
        return void 0;
      }
      forEach(fn, thisp = this) {
        for (const i of __classPrivateFieldGet(this, _LRUCache_instances, "m", _LRUCache_indexes).call(this)) {
          const v2 = __classPrivateFieldGet(this, _LRUCache_valList, "f")[i];
          const value = __classPrivateFieldGet(this, _LRUCache_instances, "m", _LRUCache_isBackgroundFetch).call(this, v2) ? v2.__staleWhileFetching : v2;
          if (value === void 0) continue;
          fn.call(thisp, value, __classPrivateFieldGet(this, _LRUCache_keyList, "f")[i], this);
        }
      }
      rforEach(fn, thisp = this) {
        for (const i of __classPrivateFieldGet(this, _LRUCache_instances, "m", _LRUCache_rindexes).call(this)) {
          const v2 = __classPrivateFieldGet(this, _LRUCache_valList, "f")[i];
          const value = __classPrivateFieldGet(this, _LRUCache_instances, "m", _LRUCache_isBackgroundFetch).call(this, v2) ? v2.__staleWhileFetching : v2;
          if (value === void 0) continue;
          fn.call(thisp, value, __classPrivateFieldGet(this, _LRUCache_keyList, "f")[i], this);
        }
      }
      purgeStale() {
        let deleted = false;
        for (const i of __classPrivateFieldGet(this, _LRUCache_instances, "m", _LRUCache_rindexes).call(this, {
          allowStale: true
        })) {
          if (__classPrivateFieldGet(this, _LRUCache_isStale, "f").call(this, i)) {
            __classPrivateFieldGet(this, _LRUCache_instances, "m", _LRUCache_delete).call(this, __classPrivateFieldGet(this, _LRUCache_keyList, "f")[i], "expire");
            deleted = true;
          }
        }
        return deleted;
      }
      info(key) {
        const i = __classPrivateFieldGet(this, _LRUCache_keyMap, "f").get(key);
        if (i === void 0) return void 0;
        const v2 = __classPrivateFieldGet(this, _LRUCache_valList, "f")[i];
        const value = __classPrivateFieldGet(this, _LRUCache_instances, "m", _LRUCache_isBackgroundFetch).call(this, v2) ? v2.__staleWhileFetching : v2;
        if (value === void 0) return void 0;
        const entry = {
          value
        };
        if (__classPrivateFieldGet(this, _LRUCache_ttls, "f") && __classPrivateFieldGet(this, _LRUCache_starts, "f")) {
          const ttl = __classPrivateFieldGet(this, _LRUCache_ttls, "f")[i];
          const start = __classPrivateFieldGet(this, _LRUCache_starts, "f")[i];
          if (ttl && start) {
            const remain = ttl - (__classPrivateFieldGet(this, _LRUCache_perf, "f").now() - start);
            entry.ttl = remain;
            entry.start = Date.now();
          }
        }
        if (__classPrivateFieldGet(this, _LRUCache_sizes, "f")) {
          entry.size = __classPrivateFieldGet(this, _LRUCache_sizes, "f")[i];
        }
        return entry;
      }
      dump() {
        const arr = [];
        for (const i of __classPrivateFieldGet(this, _LRUCache_instances, "m", _LRUCache_indexes).call(this, {
          allowStale: true
        })) {
          const key = __classPrivateFieldGet(this, _LRUCache_keyList, "f")[i];
          const v2 = __classPrivateFieldGet(this, _LRUCache_valList, "f")[i];
          const value = __classPrivateFieldGet(this, _LRUCache_instances, "m", _LRUCache_isBackgroundFetch).call(this, v2) ? v2.__staleWhileFetching : v2;
          if (value === void 0 || key === void 0) continue;
          const entry = {
            value
          };
          if (__classPrivateFieldGet(this, _LRUCache_ttls, "f") && __classPrivateFieldGet(this, _LRUCache_starts, "f")) {
            entry.ttl = __classPrivateFieldGet(this, _LRUCache_ttls, "f")[i];
            const age = __classPrivateFieldGet(this, _LRUCache_perf, "f").now() - __classPrivateFieldGet(this, _LRUCache_starts, "f")[i];
            entry.start = Math.floor(Date.now() - age);
          }
          if (__classPrivateFieldGet(this, _LRUCache_sizes, "f")) {
            entry.size = __classPrivateFieldGet(this, _LRUCache_sizes, "f")[i];
          }
          arr.unshift([key, entry]);
        }
        return arr;
      }
      load(arr) {
        this.clear();
        for (const [key, entry] of arr) {
          if (entry.start) {
            const age = Date.now() - entry.start;
            entry.start = __classPrivateFieldGet(this, _LRUCache_perf, "f").now() - age;
          }
          this.set(key, entry.value, entry);
        }
      }
      set(k2, v2, setOptions = {}) {
        var _c;
        if (v2 === void 0) {
          this.delete(k2);
          return this;
        }
        const {
          ttl = this.ttl,
          start,
          noDisposeOnSet = this.noDisposeOnSet,
          sizeCalculation = this.sizeCalculation,
          status
        } = setOptions;
        let {
          noUpdateTTL = this.noUpdateTTL
        } = setOptions;
        const size = __classPrivateFieldGet(this, _LRUCache_requireSize, "f").call(this, k2, v2, setOptions.size || 0, sizeCalculation);
        if (this.maxEntrySize && size > this.maxEntrySize) {
          if (status) {
            status.set = "miss";
            status.maxEntrySizeExceeded = true;
          }
          __classPrivateFieldGet(this, _LRUCache_instances, "m", _LRUCache_delete).call(this, k2, "set");
          return this;
        }
        let index = __classPrivateFieldGet(this, _LRUCache_size, "f") === 0 ? void 0 : __classPrivateFieldGet(this, _LRUCache_keyMap, "f").get(k2);
        if (index === void 0) {
          index = __classPrivateFieldGet(this, _LRUCache_size, "f") === 0 ? __classPrivateFieldGet(this, _LRUCache_tail, "f") : __classPrivateFieldGet(this, _LRUCache_free, "f").length !== 0 ? __classPrivateFieldGet(this, _LRUCache_free, "f").pop() : __classPrivateFieldGet(this, _LRUCache_size, "f") === __classPrivateFieldGet(this, _LRUCache_max, "f") ? __classPrivateFieldGet(this, _LRUCache_instances, "m", _LRUCache_evict).call(this, false) : __classPrivateFieldGet(this, _LRUCache_size, "f");
          __classPrivateFieldGet(this, _LRUCache_keyList, "f")[index] = k2;
          __classPrivateFieldGet(this, _LRUCache_valList, "f")[index] = v2;
          __classPrivateFieldGet(this, _LRUCache_keyMap, "f").set(k2, index);
          __classPrivateFieldGet(this, _LRUCache_next, "f")[__classPrivateFieldGet(this, _LRUCache_tail, "f")] = index;
          __classPrivateFieldGet(this, _LRUCache_prev, "f")[index] = __classPrivateFieldGet(this, _LRUCache_tail, "f");
          __classPrivateFieldSet(this, _LRUCache_tail, index, "f");
          __classPrivateFieldSet(this, _LRUCache_size, (_c = __classPrivateFieldGet(this, _LRUCache_size, "f"), _c++, _c), "f");
          __classPrivateFieldGet(this, _LRUCache_addItemSize, "f").call(this, index, size, status);
          if (status) status.set = "add";
          noUpdateTTL = false;
          if (__classPrivateFieldGet(this, _LRUCache_hasOnInsert, "f")) {
            __classPrivateFieldGet(this, _LRUCache_onInsert, "f")?.call(this, v2, k2, "add");
          }
        } else {
          __classPrivateFieldGet(this, _LRUCache_instances, "m", _LRUCache_moveToTail).call(this, index);
          const oldVal = __classPrivateFieldGet(this, _LRUCache_valList, "f")[index];
          if (v2 !== oldVal) {
            if (__classPrivateFieldGet(this, _LRUCache_hasFetchMethod, "f") && __classPrivateFieldGet(this, _LRUCache_instances, "m", _LRUCache_isBackgroundFetch).call(this, oldVal)) {
              oldVal.__abortController.abort(new Error("replaced"));
              const {
                __staleWhileFetching: s3
              } = oldVal;
              if (s3 !== void 0 && !noDisposeOnSet) {
                if (__classPrivateFieldGet(this, _LRUCache_hasDispose, "f")) {
                  __classPrivateFieldGet(this, _LRUCache_dispose, "f")?.call(this, s3, k2, "set");
                }
                if (__classPrivateFieldGet(this, _LRUCache_hasDisposeAfter, "f")) {
                  __classPrivateFieldGet(this, _LRUCache_disposed, "f")?.push([s3, k2, "set"]);
                }
              }
            } else if (!noDisposeOnSet) {
              if (__classPrivateFieldGet(this, _LRUCache_hasDispose, "f")) {
                __classPrivateFieldGet(this, _LRUCache_dispose, "f")?.call(this, oldVal, k2, "set");
              }
              if (__classPrivateFieldGet(this, _LRUCache_hasDisposeAfter, "f")) {
                __classPrivateFieldGet(this, _LRUCache_disposed, "f")?.push([oldVal, k2, "set"]);
              }
            }
            __classPrivateFieldGet(this, _LRUCache_removeItemSize, "f").call(this, index);
            __classPrivateFieldGet(this, _LRUCache_addItemSize, "f").call(this, index, size, status);
            __classPrivateFieldGet(this, _LRUCache_valList, "f")[index] = v2;
            if (status) {
              status.set = "replace";
              const oldValue = oldVal && __classPrivateFieldGet(this, _LRUCache_instances, "m", _LRUCache_isBackgroundFetch).call(this, oldVal) ? oldVal.__staleWhileFetching : oldVal;
              if (oldValue !== void 0) status.oldValue = oldValue;
            }
          } else if (status) {
            status.set = "update";
          }
          if (__classPrivateFieldGet(this, _LRUCache_hasOnInsert, "f")) {
            this.onInsert?.(v2, k2, v2 === oldVal ? "update" : "replace");
          }
        }
        if (ttl !== 0 && !__classPrivateFieldGet(this, _LRUCache_ttls, "f")) {
          __classPrivateFieldGet(this, _LRUCache_instances, "m", _LRUCache_initializeTTLTracking).call(this);
        }
        if (__classPrivateFieldGet(this, _LRUCache_ttls, "f")) {
          if (!noUpdateTTL) {
            __classPrivateFieldGet(this, _LRUCache_setItemTTL, "f").call(this, index, ttl, start);
          }
          if (status) __classPrivateFieldGet(this, _LRUCache_statusTTL, "f").call(this, status, index);
        }
        if (!noDisposeOnSet && __classPrivateFieldGet(this, _LRUCache_hasDisposeAfter, "f") && __classPrivateFieldGet(this, _LRUCache_disposed, "f")) {
          const dt2 = __classPrivateFieldGet(this, _LRUCache_disposed, "f");
          let task;
          while (task = dt2?.shift()) {
            __classPrivateFieldGet(this, _LRUCache_disposeAfter, "f")?.call(this, ...task);
          }
        }
        return this;
      }
      pop() {
        try {
          while (__classPrivateFieldGet(this, _LRUCache_size, "f")) {
            const val = __classPrivateFieldGet(this, _LRUCache_valList, "f")[__classPrivateFieldGet(this, _LRUCache_head, "f")];
            __classPrivateFieldGet(this, _LRUCache_instances, "m", _LRUCache_evict).call(this, true);
            if (__classPrivateFieldGet(this, _LRUCache_instances, "m", _LRUCache_isBackgroundFetch).call(this, val)) {
              if (val.__staleWhileFetching) {
                return val.__staleWhileFetching;
              }
            } else if (val !== void 0) {
              return val;
            }
          }
          return void 0;
        } finally {
          if (__classPrivateFieldGet(this, _LRUCache_hasDisposeAfter, "f") && __classPrivateFieldGet(this, _LRUCache_disposed, "f")) {
            const dt2 = __classPrivateFieldGet(this, _LRUCache_disposed, "f");
            let task;
            while (task = dt2?.shift()) {
              __classPrivateFieldGet(this, _LRUCache_disposeAfter, "f")?.call(this, ...task);
            }
          }
        }
      }
      has(k2, hasOptions = {}) {
        const {
          updateAgeOnHas = this.updateAgeOnHas,
          status
        } = hasOptions;
        const index = __classPrivateFieldGet(this, _LRUCache_keyMap, "f").get(k2);
        if (index !== void 0) {
          const v2 = __classPrivateFieldGet(this, _LRUCache_valList, "f")[index];
          if (__classPrivateFieldGet(this, _LRUCache_instances, "m", _LRUCache_isBackgroundFetch).call(this, v2) && v2.__staleWhileFetching === void 0) {
            return false;
          }
          if (!__classPrivateFieldGet(this, _LRUCache_isStale, "f").call(this, index)) {
            if (updateAgeOnHas) {
              __classPrivateFieldGet(this, _LRUCache_updateItemAge, "f").call(this, index);
            }
            if (status) {
              status.has = "hit";
              __classPrivateFieldGet(this, _LRUCache_statusTTL, "f").call(this, status, index);
            }
            return true;
          } else if (status) {
            status.has = "stale";
            __classPrivateFieldGet(this, _LRUCache_statusTTL, "f").call(this, status, index);
          }
        } else if (status) {
          status.has = "miss";
        }
        return false;
      }
      peek(k2, peekOptions = {}) {
        const {
          allowStale = this.allowStale
        } = peekOptions;
        const index = __classPrivateFieldGet(this, _LRUCache_keyMap, "f").get(k2);
        if (index === void 0 || !allowStale && __classPrivateFieldGet(this, _LRUCache_isStale, "f").call(this, index)) {
          return;
        }
        const v2 = __classPrivateFieldGet(this, _LRUCache_valList, "f")[index];
        return __classPrivateFieldGet(this, _LRUCache_instances, "m", _LRUCache_isBackgroundFetch).call(this, v2) ? v2.__staleWhileFetching : v2;
      }
      async fetch(k2, fetchOptions = {}) {
        const {
          allowStale = this.allowStale,
          updateAgeOnGet = this.updateAgeOnGet,
          noDeleteOnStaleGet = this.noDeleteOnStaleGet,
          ttl = this.ttl,
          noDisposeOnSet = this.noDisposeOnSet,
          size = 0,
          sizeCalculation = this.sizeCalculation,
          noUpdateTTL = this.noUpdateTTL,
          noDeleteOnFetchRejection = this.noDeleteOnFetchRejection,
          allowStaleOnFetchRejection = this.allowStaleOnFetchRejection,
          ignoreFetchAbort = this.ignoreFetchAbort,
          allowStaleOnFetchAbort = this.allowStaleOnFetchAbort,
          context: context2,
          forceRefresh = false,
          status,
          signal
        } = fetchOptions;
        if (!__classPrivateFieldGet(this, _LRUCache_hasFetchMethod, "f")) {
          if (status) status.fetch = "get";
          return this.get(k2, {
            allowStale,
            updateAgeOnGet,
            noDeleteOnStaleGet,
            status
          });
        }
        const options2 = {
          allowStale,
          updateAgeOnGet,
          noDeleteOnStaleGet,
          ttl,
          noDisposeOnSet,
          size,
          sizeCalculation,
          noUpdateTTL,
          noDeleteOnFetchRejection,
          allowStaleOnFetchRejection,
          allowStaleOnFetchAbort,
          ignoreFetchAbort,
          status,
          signal
        };
        const index = __classPrivateFieldGet(this, _LRUCache_keyMap, "f").get(k2);
        if (index === void 0) {
          if (status) status.fetch = "miss";
          const p2 = __classPrivateFieldGet(this, _LRUCache_instances, "m", _LRUCache_backgroundFetch).call(this, k2, index, options2, context2);
          return p2.__returned = p2;
        } else {
          const v2 = __classPrivateFieldGet(this, _LRUCache_valList, "f")[index];
          if (__classPrivateFieldGet(this, _LRUCache_instances, "m", _LRUCache_isBackgroundFetch).call(this, v2)) {
            const stale = allowStale && v2.__staleWhileFetching !== void 0;
            if (status) {
              status.fetch = "inflight";
              if (stale) status.returnedStale = true;
            }
            return stale ? v2.__staleWhileFetching : v2.__returned = v2;
          }
          const isStale = __classPrivateFieldGet(this, _LRUCache_isStale, "f").call(this, index);
          if (!forceRefresh && !isStale) {
            if (status) status.fetch = "hit";
            __classPrivateFieldGet(this, _LRUCache_instances, "m", _LRUCache_moveToTail).call(this, index);
            if (updateAgeOnGet) {
              __classPrivateFieldGet(this, _LRUCache_updateItemAge, "f").call(this, index);
            }
            if (status) __classPrivateFieldGet(this, _LRUCache_statusTTL, "f").call(this, status, index);
            return v2;
          }
          const p2 = __classPrivateFieldGet(this, _LRUCache_instances, "m", _LRUCache_backgroundFetch).call(this, k2, index, options2, context2);
          const hasStale = p2.__staleWhileFetching !== void 0;
          const staleVal = hasStale && allowStale;
          if (status) {
            status.fetch = isStale ? "stale" : "refresh";
            if (staleVal && isStale) status.returnedStale = true;
          }
          return staleVal ? p2.__staleWhileFetching : p2.__returned = p2;
        }
      }
      async forceFetch(k2, fetchOptions = {}) {
        const v2 = await this.fetch(k2, fetchOptions);
        if (v2 === void 0) throw new Error("fetch() returned undefined");
        return v2;
      }
      memo(k2, memoOptions = {}) {
        const memoMethod = __classPrivateFieldGet(this, _LRUCache_memoMethod, "f");
        if (!memoMethod) {
          throw new Error("no memoMethod provided to constructor");
        }
        const {
          context: context2,
          forceRefresh,
          ...options2
        } = memoOptions;
        const v2 = this.get(k2, options2);
        if (!forceRefresh && v2 !== void 0) return v2;
        const vv = memoMethod(k2, v2, {
          options: options2,
          context: context2
        });
        this.set(k2, vv, options2);
        return vv;
      }
      get(k2, getOptions = {}) {
        const {
          allowStale = this.allowStale,
          updateAgeOnGet = this.updateAgeOnGet,
          noDeleteOnStaleGet = this.noDeleteOnStaleGet,
          status
        } = getOptions;
        const index = __classPrivateFieldGet(this, _LRUCache_keyMap, "f").get(k2);
        if (index !== void 0) {
          const value = __classPrivateFieldGet(this, _LRUCache_valList, "f")[index];
          const fetching = __classPrivateFieldGet(this, _LRUCache_instances, "m", _LRUCache_isBackgroundFetch).call(this, value);
          if (status) __classPrivateFieldGet(this, _LRUCache_statusTTL, "f").call(this, status, index);
          if (__classPrivateFieldGet(this, _LRUCache_isStale, "f").call(this, index)) {
            if (status) status.get = "stale";
            if (!fetching) {
              if (!noDeleteOnStaleGet) {
                __classPrivateFieldGet(this, _LRUCache_instances, "m", _LRUCache_delete).call(this, k2, "expire");
              }
              if (status && allowStale) status.returnedStale = true;
              return allowStale ? value : void 0;
            } else {
              if (status && allowStale && value.__staleWhileFetching !== void 0) {
                status.returnedStale = true;
              }
              return allowStale ? value.__staleWhileFetching : void 0;
            }
          } else {
            if (status) status.get = "hit";
            if (fetching) {
              return value.__staleWhileFetching;
            }
            __classPrivateFieldGet(this, _LRUCache_instances, "m", _LRUCache_moveToTail).call(this, index);
            if (updateAgeOnGet) {
              __classPrivateFieldGet(this, _LRUCache_updateItemAge, "f").call(this, index);
            }
            return value;
          }
        } else if (status) {
          status.get = "miss";
        }
        return void 0;
      }
      delete(k2) {
        return __classPrivateFieldGet(this, _LRUCache_instances, "m", _LRUCache_delete).call(this, k2, "delete");
      }
      clear() {
        __classPrivateFieldGet(this, _LRUCache_instances, "m", _LRUCache_clear).call(this, "delete");
      }
    };