_b = Symbol.toStringTag, _LRUCache_evict = function _LRUCache_evict2(free) {
      var _c;
      const head = __classPrivateFieldGet(this, _LRUCache_head, "f");
      const k2 = __classPrivateFieldGet(this, _LRUCache_keyList, "f")[head];
      const v2 = __classPrivateFieldGet(this, _LRUCache_valList, "f")[head];
      if (__classPrivateFieldGet(this, _LRUCache_hasFetchMethod, "f") && __classPrivateFieldGet(this, _LRUCache_instances, "m", _LRUCache_isBackgroundFetch).call(this, v2)) {
        v2.__abortController.abort(new Error("evicted"));
      } else if (__classPrivateFieldGet(this, _LRUCache_hasDispose, "f") || __classPrivateFieldGet(this, _LRUCache_hasDisposeAfter, "f")) {
        if (__classPrivateFieldGet(this, _LRUCache_hasDispose, "f")) {
          __classPrivateFieldGet(this, _LRUCache_dispose, "f")?.call(this, v2, k2, "evict");
        }
        if (__classPrivateFieldGet(this, _LRUCache_hasDisposeAfter, "f")) {
          __classPrivateFieldGet(this, _LRUCache_disposed, "f")?.push([v2, k2, "evict"]);
        }
      }
      __classPrivateFieldGet(this, _LRUCache_removeItemSize, "f").call(this, head);
      if (free) {
        __classPrivateFieldGet(this, _LRUCache_keyList, "f")[head] = void 0;
        __classPrivateFieldGet(this, _LRUCache_valList, "f")[head] = void 0;
        __classPrivateFieldGet(this, _LRUCache_free, "f").push(head);
      }
      if (__classPrivateFieldGet(this, _LRUCache_size, "f") === 1) {
        __classPrivateFieldSet(this, _LRUCache_head, __classPrivateFieldSet(this, _LRUCache_tail, 0, "f"), "f");
        __classPrivateFieldGet(this, _LRUCache_free, "f").length = 0;
      } else {
        __classPrivateFieldSet(this, _LRUCache_head, __classPrivateFieldGet(this, _LRUCache_next, "f")[head], "f");
      }
      __classPrivateFieldGet(this, _LRUCache_keyMap, "f").delete(k2);
      __classPrivateFieldSet(this, _LRUCache_size, (_c = __classPrivateFieldGet(this, _LRUCache_size, "f"), _c--, _c), "f");
      return head;
    }, _LRUCache_backgroundFetch = function _LRUCache_backgroundFetch2(k2, index, options2, context2) {
      const v2 = index === void 0 ? void 0 : __classPrivateFieldGet(this, _LRUCache_valList, "f")[index];
      if (__classPrivateFieldGet(this, _LRUCache_instances, "m", _LRUCache_isBackgroundFetch).call(this, v2)) {
        return v2;
      }
      const ac = new AC();
      const {
        signal
      } = options2;
      signal?.addEventListener("abort", () => ac.abort(signal.reason), {
        signal: ac.signal
      });
      const fetchOpts = {
        signal: ac.signal,
        options: options2,
        context: context2
      };
      const cb = (v3, updateCache = false) => {
        const {
          aborted: aborted2
        } = ac.signal;
        const ignoreAbort = options2.ignoreFetchAbort && v3 !== void 0;
        if (options2.status) {
          if (aborted2 && !updateCache) {
            options2.status.fetchAborted = true;
            options2.status.fetchError = ac.signal.reason;
            if (ignoreAbort) options2.status.fetchAbortIgnored = true;
          } else {
            options2.status.fetchResolved = true;
          }
        }
        if (aborted2 && !ignoreAbort && !updateCache) {
          return fetchFail(ac.signal.reason);
        }
        const bf2 = p2;
        const vl = __classPrivateFieldGet(this, _LRUCache_valList, "f")[index];
        if (vl === p2 || ignoreAbort && updateCache && vl === void 0) {
          if (v3 === void 0) {
            if (bf2.__staleWhileFetching !== void 0) {
              __classPrivateFieldGet(this, _LRUCache_valList, "f")[index] = bf2.__staleWhileFetching;
            } else {
              __classPrivateFieldGet(this, _LRUCache_instances, "m", _LRUCache_delete).call(this, k2, "fetch");
            }
          } else {
            if (options2.status) options2.status.fetchUpdated = true;
            this.set(k2, v3, fetchOpts.options);
          }
        }
        return v3;
      };
      const eb = er2 => {
        if (options2.status) {
          options2.status.fetchRejected = true;
          options2.status.fetchError = er2;
        }
        return fetchFail(er2);
      };
      const fetchFail = er2 => {
        const {
          aborted: aborted2
        } = ac.signal;
        const allowStaleAborted = aborted2 && options2.allowStaleOnFetchAbort;
        const allowStale = allowStaleAborted || options2.allowStaleOnFetchRejection;
        const noDelete = allowStale || options2.noDeleteOnFetchRejection;
        const bf2 = p2;
        if (__classPrivateFieldGet(this, _LRUCache_valList, "f")[index] === p2) {
          const del = !noDelete || bf2.__staleWhileFetching === void 0;
          if (del) {
            __classPrivateFieldGet(this, _LRUCache_instances, "m", _LRUCache_delete).call(this, k2, "fetch");
          } else if (!allowStaleAborted) {
            __classPrivateFieldGet(this, _LRUCache_valList, "f")[index] = bf2.__staleWhileFetching;
          }
        }
        if (allowStale) {
          if (options2.status && bf2.__staleWhileFetching !== void 0) {
            options2.status.returnedStale = true;
          }
          return bf2.__staleWhileFetching;
        } else if (bf2.__returned === bf2) {
          throw er2;
        }
        return void 0;
      };
      const pcall = (res, rej) => {
        const fmp = __classPrivateFieldGet(this, _LRUCache_fetchMethod, "f")?.call(this, k2, v2, fetchOpts);
        if (fmp && fmp instanceof Promise) {
          fmp.then(v3 => res(v3 === void 0 ? void 0 : v3), rej);
        }
        ac.signal.addEventListener("abort", () => {
          if (!options2.ignoreFetchAbort || options2.allowStaleOnFetchAbort) {
            res(void 0);
            if (options2.allowStaleOnFetchAbort) {
              res = v3 => cb(v3, true);
            }
          }
        });
      };
      if (options2.status) options2.status.fetchDispatched = true;
      const p2 = new Promise(pcall).then(cb, eb);
      const bf = Object.assign(p2, {
        __abortController: ac,
        __staleWhileFetching: v2,
        __returned: void 0
      });
      if (index === void 0) {
        this.set(k2, bf, {
          ...fetchOpts.options,
          status: void 0
        });
        index = __classPrivateFieldGet(this, _LRUCache_keyMap, "f").get(k2);
      } else {
        __classPrivateFieldGet(this, _LRUCache_valList, "f")[index] = bf;
      }
      return bf;
    }, _LRUCache_isBackgroundFetch = function _LRUCache_isBackgroundFetch2(p2) {
      if (!__classPrivateFieldGet(this, _LRUCache_hasFetchMethod, "f")) return false;
      const b2 = p2;
      return !!b2 && b2 instanceof Promise && b2.hasOwnProperty("__staleWhileFetching") && b2.__abortController instanceof AC;
    }, _LRUCache_connect = function _LRUCache_connect2(p2, n) {
      __classPrivateFieldGet(this, _LRUCache_prev, "f")[n] = p2;
      __classPrivateFieldGet(this, _LRUCache_next, "f")[p2] = n;
    }, _LRUCache_moveToTail = function _LRUCache_moveToTail2(index) {
      if (index !== __classPrivateFieldGet(this, _LRUCache_tail, "f")) {
        if (index === __classPrivateFieldGet(this, _LRUCache_head, "f")) {
          __classPrivateFieldSet(this, _LRUCache_head, __classPrivateFieldGet(this, _LRUCache_next, "f")[index], "f");
        } else {
          __classPrivateFieldGet(this, _LRUCache_instances, "m", _LRUCache_connect).call(this, __classPrivateFieldGet(this, _LRUCache_prev, "f")[index], __classPrivateFieldGet(this, _LRUCache_next, "f")[index]);
        }
        __classPrivateFieldGet(this, _LRUCache_instances, "m", _LRUCache_connect).call(this, __classPrivateFieldGet(this, _LRUCache_tail, "f"), index);
        __classPrivateFieldSet(this, _LRUCache_tail, index, "f");
      }
    }, _LRUCache_delete = function _LRUCache_delete2(k2, reason) {
      var _c;
      let deleted = false;
      if (__classPrivateFieldGet(this, _LRUCache_size, "f") !== 0) {
        const index = __classPrivateFieldGet(this, _LRUCache_keyMap, "f").get(k2);
        if (index !== void 0) {
          deleted = true;
          if (__classPrivateFieldGet(this, _LRUCache_size, "f") === 1) {
            __classPrivateFieldGet(this, _LRUCache_instances, "m", _LRUCache_clear).call(this, reason);
          } else {
            __classPrivateFieldGet(this, _LRUCache_removeItemSize, "f").call(this, index);
            const v2 = __classPrivateFieldGet(this, _LRUCache_valList, "f")[index];
            if (__classPrivateFieldGet(this, _LRUCache_instances, "m", _LRUCache_isBackgroundFetch).call(this, v2)) {
              v2.__abortController.abort(new Error("deleted"));
            } else if (__classPrivateFieldGet(this, _LRUCache_hasDispose, "f") || __classPrivateFieldGet(this, _LRUCache_hasDisposeAfter, "f")) {
              if (__classPrivateFieldGet(this, _LRUCache_hasDispose, "f")) {
                __classPrivateFieldGet(this, _LRUCache_dispose, "f")?.call(this, v2, k2, reason);
              }
              if (__classPrivateFieldGet(this, _LRUCache_hasDisposeAfter, "f")) {
                __classPrivateFieldGet(this, _LRUCache_disposed, "f")?.push([v2, k2, reason]);
              }
            }
            __classPrivateFieldGet(this, _LRUCache_keyMap, "f").delete(k2);
            __classPrivateFieldGet(this, _LRUCache_keyList, "f")[index] = void 0;
            __classPrivateFieldGet(this, _LRUCache_valList, "f")[index] = void 0;
            if (index === __classPrivateFieldGet(this, _LRUCache_tail, "f")) {
              __classPrivateFieldSet(this, _LRUCache_tail, __classPrivateFieldGet(this, _LRUCache_prev, "f")[index], "f");
            } else if (index === __classPrivateFieldGet(this, _LRUCache_head, "f")) {
              __classPrivateFieldSet(this, _LRUCache_head, __classPrivateFieldGet(this, _LRUCache_next, "f")[index], "f");
            } else {
              const pi2 = __classPrivateFieldGet(this, _LRUCache_prev, "f")[index];
              __classPrivateFieldGet(this, _LRUCache_next, "f")[pi2] = __classPrivateFieldGet(this, _LRUCache_next, "f")[index];
              const ni2 = __classPrivateFieldGet(this, _LRUCache_next, "f")[index];
              __classPrivateFieldGet(this, _LRUCache_prev, "f")[ni2] = __classPrivateFieldGet(this, _LRUCache_prev, "f")[index];
            }
            __classPrivateFieldSet(this, _LRUCache_size, (_c = __classPrivateFieldGet(this, _LRUCache_size, "f"), _c--, _c), "f");
            __classPrivateFieldGet(this, _LRUCache_free, "f").push(index);
          }
        }
      }
      if (__classPrivateFieldGet(this, _LRUCache_hasDisposeAfter, "f") && __classPrivateFieldGet(this, _LRUCache_disposed, "f")?.length) {
        const dt2 = __classPrivateFieldGet(this, _LRUCache_disposed, "f");
        let task;
        while (task = dt2?.shift()) {
          __classPrivateFieldGet(this, _LRUCache_disposeAfter, "f")?.call(this, ...task);
        }
      }
      return deleted;
    }, _LRUCache_clear = function _LRUCache_clear2(reason) {
      for (const index of __classPrivateFieldGet(this, _LRUCache_instances, "m", _LRUCache_rindexes).call(this, {
        allowStale: true
      })) {
        const v2 = __classPrivateFieldGet(this, _LRUCache_valList, "f")[index];
        if (__classPrivateFieldGet(this, _LRUCache_instances, "m", _LRUCache_isBackgroundFetch).call(this, v2)) {
          v2.__abortController.abort(new Error("deleted"));
        } else {
          const k2 = __classPrivateFieldGet(this, _LRUCache_keyList, "f")[index];
          if (__classPrivateFieldGet(this, _LRUCache_hasDispose, "f")) {
            __classPrivateFieldGet(this, _LRUCache_dispose, "f")?.call(this, v2, k2, reason);
          }
          if (__classPrivateFieldGet(this, _LRUCache_hasDisposeAfter, "f")) {
            __classPrivateFieldGet(this, _LRUCache_disposed, "f")?.push([v2, k2, reason]);
          }
        }
      }
      __classPrivateFieldGet(this, _LRUCache_keyMap, "f").clear();
      __classPrivateFieldGet(this, _LRUCache_valList, "f").fill(void 0);
      __classPrivateFieldGet(this, _LRUCache_keyList, "f").fill(void 0);
      if (__classPrivateFieldGet(this, _LRUCache_ttls, "f") && __classPrivateFieldGet(this, _LRUCache_starts, "f")) {
        __classPrivateFieldGet(this, _LRUCache_ttls, "f").fill(0);
        __classPrivateFieldGet(this, _LRUCache_starts, "f").fill(0);
      }
      if (__classPrivateFieldGet(this, _LRUCache_sizes, "f")) {
        __classPrivateFieldGet(this, _LRUCache_sizes, "f").fill(0);
      }
      __classPrivateFieldSet(this, _LRUCache_head, 0, "f");
      __classPrivateFieldSet(this, _LRUCache_tail, 0, "f");
      __classPrivateFieldGet(this, _LRUCache_free, "f").length = 0;
      __classPrivateFieldSet(this, _LRUCache_calculatedSize, 0, "f");
      __classPrivateFieldSet(this, _LRUCache_size, 0, "f");
      if (__classPrivateFieldGet(this, _LRUCache_hasDisposeAfter, "f") && __classPrivateFieldGet(this, _LRUCache_disposed, "f")) {
        const dt2 = __classPrivateFieldGet(this, _LRUCache_disposed, "f");
        let task;
        while (task = dt2?.shift()) {
          __classPrivateFieldGet(this, _LRUCache_disposeAfter, "f")?.call(this, ...task);
        }
      }
    };