"use strict";

    __classPrivateFieldSet = function (receiver, state, value, kind, f2) {
      if (kind === "m") throw new TypeError("Private method is not writable");
      if (kind === "a" && !f2) throw new TypeError("Private accessor was defined without a setter");
      if (typeof state === "function" ? receiver !== state || !f2 : !state.has(receiver)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
      return kind === "a" ? f2.call(receiver, value) : f2 ? f2.value = value : state.set(receiver, value), value;
    };
    __classPrivateFieldGet = function (receiver, state, kind, f2) {
      if (kind === "a" && !f2) throw new TypeError("Private accessor was defined without a getter");
      if (typeof state === "function" ? receiver !== state || !f2 : !state.has(receiver)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
      return kind === "m" ? f2 : kind === "a" ? f2.call(receiver) : f2 ? f2.value : state.get(receiver);
    };
    defaultPerf = typeof performance === "object" && performance && typeof performance.now === "function" ? performance : Date;
    warned = new Set();
    PROCESS = typeof process === "object" && !!process ? process : {};
    emitWarning = (msg, type2, code, fn) => {
      typeof PROCESS.emitWarning === "function" ? PROCESS.emitWarning(msg, type2, code, fn) : console.error(`[${code}] ${type2}: ${msg}`);
    };
    AC = globalThis.AbortController;
    AS = globalThis.AbortSignal;
    if (typeof AC === "undefined") {
      AS = class AbortSignal {
        constructor() {
          this._onabort = [];
          this.aborted = false;
        }
        addEventListener(_2, fn) {
          this._onabort.push(fn);
        }
      };
      AC = class AbortController {
        constructor() {
          this.signal = new AS();
          warnACPolyfill();
        }
        abort(reason) {
          if (this.signal.aborted) return;
          this.signal.reason = reason;
          this.signal.aborted = true;
          for (const fn of this.signal._onabort) {
            fn(reason);
          }
          this.signal.onabort?.(reason);
        }
      };
      let printACPolyfillWarning = PROCESS.env?.LRU_CACHE_IGNORE_AC_WARNING !== "1";
      const warnACPolyfill = () => {
        if (!printACPolyfillWarning) return;
        printACPolyfillWarning = false;
        emitWarning("AbortController is not defined. If using lru-cache in node 14, load an AbortController polyfill from the `node-abort-controller` package. A minimal polyfill is provided for use by LRUCache.fetch(), but it should not be relied upon in other contexts (eg, passing it to other APIs that use AbortController/AbortSignal might have undesirable effects). You may disable this with LRU_CACHE_IGNORE_AC_WARNING=1 in the env.", "NO_ABORT_CONTROLLER", "ENOTSUP", warnACPolyfill);
      };
    }
    shouldWarn = code => !warned.has(code);
    isPosInt = n => n && n === Math.floor(n) && n > 0 && Number.isFinite(n);
    getUintArray = max => !isPosInt(max) ? null : max <= 2 ** 8 ? Uint8Array : max <= 2 ** 16 ? Uint16Array : max <= 2 ** 32 ? Uint32Array : max <= Number.MAX_SAFE_INTEGER ? ZeroArray : null;
    ZeroArray = class extends Array {
      constructor(size) {
        super(size);
        this.fill(0);
      }
    };
    Stack = class {
      static create(max) {
        const HeapCls = getUintArray(max);
        if (!HeapCls) return [];
        __classPrivateFieldSet(_a, _a, true, "f", _Stack_constructing);
        const s3 = new _a(max, HeapCls);
        __classPrivateFieldSet(_a, _a, false, "f", _Stack_constructing);
        return s3;
      }
      constructor(max, HeapCls) {
        if (!__classPrivateFieldGet(_a, _a, "f", _Stack_constructing)) {
          throw new TypeError("instantiate Stack using Stack.create(n)");
        }
        this.heap = new HeapCls(max);
        this.length = 0;
      }
      push(n) {
        this.heap[this.length++] = n;
      }
      pop() {
        return this.heap[--this.length];
      }
    };
    _a = Stack;
    _Stack_constructing = {
      value: false
    };