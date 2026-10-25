var require_Observable = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/Observable.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.createNotification = exports2.nextNotification = exports2.errorNotification = exports2.COMPLETE_NOTIFICATION = exports2.isObservable = exports2.isArrayLike = exports2.isPromise = exports2.readableStreamLikeToAsyncGenerator = exports2.isFunction = exports2.getObservableInputType = exports2.ObservableInputType = exports2.subscribeToArray = exports2.fromPromise = exports2.fromArrayLike = exports2.from = exports2.reportUnhandledError = exports2.Observable = exports2.operate = exports2.config = exports2.Subscriber = exports2.Subscription = exports2.UnsubscriptionError = void 0;
    var UnsubscriptionError = class extends Error {
      errors;
      constructor(errors) {
        super(errors ? `${errors.length} errors occurred during unsubscription:
${errors.map((err, i) => `${i + 1}) ${err.toString()}`).join("\n  ")}` : "");
        this.errors = errors;
        this.name = "UnsubscriptionError";
      }
    };
    exports2.UnsubscriptionError = UnsubscriptionError;
    var Subscription2 = class _Subscription {
      initialTeardown;
      static EMPTY = (() => {
        const empty = new _Subscription();
        empty.closed = true;
        return empty;
      })();
      closed = false;
      _finalizers = null;
      constructor(initialTeardown) {
        this.initialTeardown = initialTeardown;
      }
      unsubscribe() {
        let errors;
        if (!this.closed) {
          this.closed = true;
          const {
            initialTeardown: initialFinalizer
          } = this;
          if (isFunction(initialFinalizer)) {
            try {
              initialFinalizer();
            } catch (e) {
              errors = e instanceof UnsubscriptionError ? e.errors : [e];
            }
          }
          const {
            _finalizers
          } = this;
          if (_finalizers) {
            this._finalizers = null;
            for (const finalizer of _finalizers) {
              try {
                execFinalizer(finalizer);
              } catch (err) {
                errors = errors ?? [];
                if (err instanceof UnsubscriptionError) {
                  errors.push(...err.errors);
                } else {
                  errors.push(err);
                }
              }
            }
          }
          if (errors) {
            throw new UnsubscriptionError(errors);
          }
        }
      }
      add(teardown) {
        if (teardown && teardown !== this) {
          if (this.closed) {
            execFinalizer(teardown);
          } else {
            if (teardown && "add" in teardown) {
              teardown.add(() => {
                this.remove(teardown);
              });
            }
            this._finalizers ??= new Set();
            this._finalizers.add(teardown);
          }
        }
      }
      remove(teardown) {
        this._finalizers?.delete(teardown);
      }
    };
    exports2.Subscription = Subscription2;
    if (typeof Symbol.dispose === "symbol") {
      Subscription2.prototype[Symbol.dispose] = Subscription2.prototype.unsubscribe;
    }
    function execFinalizer(finalizer) {
      if (isFunction(finalizer)) {
        finalizer();
      } else {
        finalizer.unsubscribe();
      }
    }
    var Subscriber = class _Subscriber extends Subscription2 {
      isStopped = false;
      destination;
      _nextOverride = null;
      _errorOverride = null;
      _completeOverride = null;
      _onFinalize = null;
      constructor(destination, overrides) {
        super();
        this.destination = destination instanceof _Subscriber ? destination : createSafeObserver(destination);
        this._nextOverride = overrides?.next ?? null;
        this._errorOverride = overrides?.error ?? null;
        this._completeOverride = overrides?.complete ?? null;
        this._onFinalize = overrides?.finalize ?? null;
        this._next = this._nextOverride ? overrideNext : this._next;
        this._error = this._errorOverride ? overrideError : this._error;
        this._complete = this._completeOverride ? overrideComplete : this._complete;
        if (hasAddAndUnsubscribe(destination)) {
          destination.add(this);
        }
      }
      next(value) {
        if (this.isStopped) {
          handleStoppedNotification(nextNotification(value), this);
        } else {
          this._next(value);
        }
      }
      error(err) {
        if (this.isStopped) {
          handleStoppedNotification(errorNotification(err), this);
        } else {
          this.isStopped = true;
          this._error(err);
        }
      }
      complete() {
        if (this.isStopped) {
          handleStoppedNotification(exports2.COMPLETE_NOTIFICATION, this);
        } else {
          this.isStopped = true;
          this._complete();
        }
      }
      unsubscribe() {
        if (!this.closed) {
          this.isStopped = true;
          super.unsubscribe();
          this._onFinalize?.();
        }
      }
      _next(value) {
        this.destination.next(value);
      }
      _error(err) {
        try {
          this.destination.error(err);
        } finally {
          this.unsubscribe();
        }
      }
      _complete() {
        try {
          this.destination.complete();
        } finally {
          this.unsubscribe();
        }
      }
    };
    exports2.Subscriber = Subscriber;
    exports2.config = {
      onUnhandledError: null,
      onStoppedNotification: null
    };
    function overrideNext(value) {
      try {
        this._nextOverride(value);
      } catch (error3) {
        this.destination.error(error3);
      }
    }
    function overrideError(err) {
      try {
        this._errorOverride(err);
      } catch (error3) {
        this.destination.error(error3);
      } finally {
        this.unsubscribe();
      }
    }
    function overrideComplete() {
      try {
        this._completeOverride();
      } catch (error3) {
        this.destination.error(error3);
      } finally {
        this.unsubscribe();
      }
    }
    var ConsumerObserver = class {
      partialObserver;
      constructor(partialObserver) {
        this.partialObserver = partialObserver;
      }
      next(value) {
        const {
          partialObserver
        } = this;
        if (partialObserver.next) {
          try {
            partialObserver.next(value);
          } catch (error3) {
            reportUnhandledError(error3);
          }
        }
      }
      error(err) {
        const {
          partialObserver
        } = this;
        if (partialObserver.error) {
          try {
            partialObserver.error(err);
          } catch (error3) {
            reportUnhandledError(error3);
          }
        } else {
          reportUnhandledError(err);
        }
      }
      complete() {
        const {
          partialObserver
        } = this;
        if (partialObserver.complete) {
          try {
            partialObserver.complete();
          } catch (error3) {
            reportUnhandledError(error3);
          }
        }
      }
    };
    function createSafeObserver(observerOrNext) {
      return new ConsumerObserver(!observerOrNext || isFunction(observerOrNext) ? {
        next: observerOrNext ?? void 0
      } : observerOrNext);
    }
    function handleStoppedNotification(notification, subscriber) {
      const {
        onStoppedNotification
      } = exports2.config;
      onStoppedNotification && setTimeout(() => onStoppedNotification(notification, subscriber));
    }
    function hasAddAndUnsubscribe(value) {
      return value && isFunction(value.unsubscribe) && isFunction(value.add);
    }
    function operate({
      destination,
      ...subscriberOverrides
    }) {
      return new Subscriber(destination, subscriberOverrides);
    }
    exports2.operate = operate;
    var Observable2 = class {
      constructor(subscribe) {
        if (subscribe) {
          this._subscribe = subscribe;
        }
      }
      subscribe(observerOrNext) {
        const subscriber = observerOrNext instanceof Subscriber ? observerOrNext : new Subscriber(observerOrNext);
        subscriber.add(this._trySubscribe(subscriber));
        return subscriber;
      }
      _trySubscribe(sink) {
        try {
          return this._subscribe(sink);
        } catch (err) {
          sink.error(err);
        }
      }
      forEach(next) {
        return new Promise((resolve31, reject2) => {
          const subscriber = new Subscriber({
            next: value => {
              try {
                next(value);
              } catch (err) {
                reject2(err);
                subscriber.unsubscribe();
              }
            },
            error: reject2,
            complete: resolve31
          });
          this.subscribe(subscriber);
        });
      }
      _subscribe(_subscriber) {
        return;
      }
      [Symbol.observable ?? "@@observable"]() {
        return this;
      }
      pipe(...operations2) {
        return operations2.reduce(pipeReducer, this);
      }
      [Symbol.asyncIterator]() {
        let subscription;
        let hasError = false;
        let error3;
        let completed = false;
        const values = [];
        const deferreds = [];
        const handleError = err => {
          hasError = true;
          error3 = err;
          while (deferreds.length) {
            const [_2, reject2] = deferreds.shift();
            reject2(err);
          }
        };
        const handleComplete = () => {
          completed = true;
          while (deferreds.length) {
            const [resolve31] = deferreds.shift();
            resolve31({
              value: void 0,
              done: true
            });
          }
        };
        return {
          next: () => {
            if (!subscription) {
              subscription = this.subscribe({
                next: value => {
                  if (deferreds.length) {
                    const [resolve31] = deferreds.shift();
                    resolve31({
                      value,
                      done: false
                    });
                  } else {
                    values.push(value);
                  }
                },
                error: handleError,
                complete: handleComplete
              });
            }
            if (values.length) {
              return Promise.resolve({
                value: values.shift(),
                done: false
              });
            }
            if (completed) {
              return Promise.resolve({
                value: void 0,
                done: true
              });
            }
            if (hasError) {
              return Promise.reject(error3);
            }
            return new Promise((resolve31, reject2) => {
              deferreds.push([resolve31, reject2]);
            });
          },
          throw: err => {
            subscription?.unsubscribe();
            handleError(err);
            return Promise.reject(err);
          },
          return: () => {
            subscription?.unsubscribe();
            handleComplete();
            return Promise.resolve({
              value: void 0,
              done: true
            });
          },
          [Symbol.asyncIterator]() {
            return this;
          }
        };
      }
    };
    exports2.Observable = Observable2;
    function pipeReducer(prev, fn) {
      return fn(prev);
    }
    function reportUnhandledError(err) {
      setTimeout(() => {
        const {
          onUnhandledError
        } = exports2.config;
        if (onUnhandledError) {
          onUnhandledError(err);
        } else {
          throw err;
        }
      });
    }
    exports2.reportUnhandledError = reportUnhandledError;
    function from2(input) {
      const type2 = getObservableInputType(input);
      switch (type2) {
        case ObservableInputType.Own:
          return input;
        case ObservableInputType.InteropObservable:
          return fromInteropObservable(input);
        case ObservableInputType.ArrayLike:
          return fromArrayLike(input);
        case ObservableInputType.Promise:
          return fromPromise(input);
        case ObservableInputType.AsyncIterable:
          return fromAsyncIterable(input);
        case ObservableInputType.Iterable:
          return fromIterable(input);
        case ObservableInputType.ReadableStreamLike:
          return fromReadableStreamLike(input);
      }
    }
    exports2.from = from2;
    function fromInteropObservable(obj) {
      return new Observable2(subscriber => {
        const obs = obj[Symbol.observable ?? "@@observable"]();
        if (isFunction(obs.subscribe)) {
          return obs.subscribe(subscriber);
        }
        throw new TypeError("Provided object does not correctly implement Symbol.observable");
      });
    }
    function fromArrayLike(array3) {
      return new Observable2(subscriber => {
        subscribeToArray(array3, subscriber);
      });
    }
    exports2.fromArrayLike = fromArrayLike;
    function fromPromise(promise) {
      return new Observable2(subscriber => {
        promise.then(value => {
          if (!subscriber.closed) {
            subscriber.next(value);
            subscriber.complete();
          }
        }, err => subscriber.error(err)).then(null, reportUnhandledError);
      });
    }
    exports2.fromPromise = fromPromise;
    function fromIterable(iterable) {
      return new Observable2(subscriber => {
        for (const value of iterable) {
          subscriber.next(value);
          if (subscriber.closed) {
            return;
          }
        }
        subscriber.complete();
      });
    }
    function fromAsyncIterable(asyncIterable) {
      return new Observable2(subscriber => {
        process3(asyncIterable, subscriber).catch(err => subscriber.error(err));
      });
    }
    function fromReadableStreamLike(readableStream2) {
      return fromAsyncIterable(readableStreamLikeToAsyncGenerator(readableStream2));
    }
    async function process3(asyncIterable, subscriber) {
      for await (const value of asyncIterable) {
        subscriber.next(value);
        if (subscriber.closed) {
          return;
        }
      }
      subscriber.complete();
    }
    function subscribeToArray(array3, subscriber) {
      const length = array3.length;
      for (let i = 0; i < length; i++) {
        if (subscriber.closed) {
          return;
        }
        subscriber.next(array3[i]);
      }
      subscriber.complete();
    }
    exports2.subscribeToArray = subscribeToArray;
    var ObservableInputType;
    (function (ObservableInputType2) {
      ObservableInputType2[ObservableInputType2["Own"] = 0] = "Own";
      ObservableInputType2[ObservableInputType2["InteropObservable"] = 1] = "InteropObservable";
      ObservableInputType2[ObservableInputType2["ArrayLike"] = 2] = "ArrayLike";
      ObservableInputType2[ObservableInputType2["Promise"] = 3] = "Promise";
      ObservableInputType2[ObservableInputType2["AsyncIterable"] = 4] = "AsyncIterable";
      ObservableInputType2[ObservableInputType2["Iterable"] = 5] = "Iterable";
      ObservableInputType2[ObservableInputType2["ReadableStreamLike"] = 6] = "ReadableStreamLike";
    })(ObservableInputType = exports2.ObservableInputType || (exports2.ObservableInputType = {}));
    function getObservableInputType(input) {
      if (input instanceof Observable2) {
        return ObservableInputType.Own;
      }
      if (isInteropObservable(input)) {
        return ObservableInputType.InteropObservable;
      }
      if (isArrayLike(input)) {
        return ObservableInputType.ArrayLike;
      }
      if (isPromise(input)) {
        return ObservableInputType.Promise;
      }
      if (isAsyncIterable3(input)) {
        return ObservableInputType.AsyncIterable;
      }
      if (isIterable(input)) {
        return ObservableInputType.Iterable;
      }
      if (isReadableStreamLike(input)) {
        return ObservableInputType.ReadableStreamLike;
      }
      throw new TypeError(`You provided ${input !== null && typeof input === "object" ? "an invalid object" : `'${input}'`} where a stream was expected. You can provide an Observable, Promise, ReadableStream, Array, AsyncIterable, or Iterable.`);
    }
    exports2.getObservableInputType = getObservableInputType;
    function isFunction(value) {
      return typeof value === "function";
    }
    exports2.isFunction = isFunction;
    function isAsyncIterable3(obj) {
      return Symbol.asyncIterator && isFunction(obj?.[Symbol.asyncIterator]);
    }
    async function* readableStreamLikeToAsyncGenerator(readableStream2) {
      const reader = readableStream2.getReader();
      try {
        while (true) {
          const {
            value,
            done
          } = await reader.read();
          if (done) {
            return;
          }
          yield value;
        }
      } finally {
        reader.releaseLock();
      }
    }
    exports2.readableStreamLikeToAsyncGenerator = readableStreamLikeToAsyncGenerator;
    function isReadableStreamLike(obj) {
      return isFunction(obj?.getReader);
    }
    function isPromise(value) {
      return isFunction(value?.then);
    }
    exports2.isPromise = isPromise;
    function isInteropObservable(input) {
      return isFunction(input[Symbol.observable ?? "@@observable"]);
    }
    function isIterable(input) {
      return isFunction(input?.[Symbol.iterator]);
    }
    function isArrayLike(x) {
      return x && typeof x.length === "number" && !isFunction(x);
    }
    exports2.isArrayLike = isArrayLike;
    function isObservable(obj) {
      return !!obj && (obj instanceof Observable2 || isFunction(obj.lift) && isFunction(obj.subscribe));
    }
    exports2.isObservable = isObservable;
    exports2.COMPLETE_NOTIFICATION = (() => createNotification("C", void 0, void 0))();
    function errorNotification(error3) {
      return createNotification("E", void 0, error3);
    }
    exports2.errorNotification = errorNotification;
    function nextNotification(value) {
      return createNotification("N", value, void 0);
    }
    exports2.nextNotification = nextNotification;
    function createNotification(kind, value, error3) {
      return {
        kind,
        value,
        error: error3
      };
    }
    exports2.createNotification = createNotification;
  }
});
var require_performanceTimestampProvider = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/scheduler/performanceTimestampProvider.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.performanceTimestampProvider = void 0;
    exports2.performanceTimestampProvider = {
      now() {
        return (exports2.performanceTimestampProvider.delegate || performance).now();
      },
      delegate: void 0
    };
  }
});
var require_animationFrameProvider = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/scheduler/animationFrameProvider.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.animationFrameProvider = void 0;
    var Observable_js_1 = require_Observable();
    exports2.animationFrameProvider = {
      schedule(callback) {
        let request3 = requestAnimationFrame;
        let cancel = cancelAnimationFrame;
        const {
          delegate
        } = exports2.animationFrameProvider;
        if (delegate) {
          request3 = delegate.requestAnimationFrame;
          cancel = delegate.cancelAnimationFrame;
        }
        const handle = request3(timestamp2 => {
          cancel = void 0;
          callback(timestamp2);
        });
        return new Observable_js_1.Subscription(() => cancel?.(handle));
      },
      requestAnimationFrame(...args) {
        const {
          delegate
        } = exports2.animationFrameProvider;
        return (delegate?.requestAnimationFrame || requestAnimationFrame)(...args);
      },
      cancelAnimationFrame(...args) {
        const {
          delegate
        } = exports2.animationFrameProvider;
        return (delegate?.cancelAnimationFrame || cancelAnimationFrame)(...args);
      },
      delegate: void 0
    };
  }
});
var require_animationFrames = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/observable/dom/animationFrames.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.animationFrames = void 0;
    var Observable_js_1 = require_Observable();
    var performanceTimestampProvider_js_1 = require_performanceTimestampProvider();
    var animationFrameProvider_js_1 = require_animationFrameProvider();
    function animationFrames(timestampProvider) {
      return timestampProvider ? animationFramesFactory(timestampProvider) : DEFAULT_ANIMATION_FRAMES;
    }
    exports2.animationFrames = animationFrames;
    function animationFramesFactory(timestampProvider) {
      return new Observable_js_1.Observable(subscriber => {
        const provider = timestampProvider || performanceTimestampProvider_js_1.performanceTimestampProvider;
        const start = provider.now();
        let id = 0;
        const run = () => {
          if (!subscriber.closed) {
            id = animationFrameProvider_js_1.animationFrameProvider.requestAnimationFrame(timestamp2 => {
              id = 0;
              const now2 = provider.now();
              subscriber.next({
                timestamp: timestampProvider ? now2 : timestamp2,
                elapsed: now2 - start
              });
              run();
            });
          }
        };
        run();
        return () => {
          if (id) {
            animationFrameProvider_js_1.animationFrameProvider.cancelAnimationFrame(id);
          }
        };
      });
    }
    var DEFAULT_ANIMATION_FRAMES = animationFramesFactory();
  }
});
var require_Subject = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/Subject.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.Subject = void 0;
    var Observable_js_1 = require_Observable();
    var Subject2 = class extends Observable_js_1.Observable {
      _closed = false;
      get closed() {
        return this._closed;
      }
      _observerCounter = 0;
      currentObservers = new Map();
      observerSnapshot;
      get observers() {
        return this.observerSnapshot ??= Array.from(this.currentObservers.values());
      }
      hasError = false;
      thrownError = null;
      constructor() {
        super();
      }
      _clearObservers() {
        this.currentObservers.clear();
        this.observerSnapshot = void 0;
      }
      next(value) {
        if (!this._closed) {
          const {
            observers
          } = this;
          const len = observers.length;
          for (let i = 0; i < len; i++) {
            observers[i].next(value);
          }
        }
      }
      error(err) {
        if (!this._closed) {
          this.hasError = this._closed = true;
          this.thrownError = err;
          const {
            observers
          } = this;
          const len = observers.length;
          for (let i = 0; i < len; i++) {
            observers[i].error(err);
          }
          this._clearObservers();
        }
      }
      complete() {
        if (!this._closed) {
          this._closed = true;
          const {
            observers
          } = this;
          const len = observers.length;
          for (let i = 0; i < len; i++) {
            observers[i].complete();
          }
          this._clearObservers();
        }
      }
      unsubscribe() {
        this._closed = true;
        this._clearObservers();
      }
      get observed() {
        return this.currentObservers.size > 0;
      }
      _subscribe(subscriber) {
        this._checkFinalizedStatuses(subscriber);
        return this._innerSubscribe(subscriber);
      }
      _innerSubscribe(subscriber) {
        if (this.hasError || this._closed) {
          return Observable_js_1.Subscription.EMPTY;
        }
        const {
          currentObservers
        } = this;
        const observerId = this._observerCounter++;
        currentObservers.set(observerId, subscriber);
        this.observerSnapshot = void 0;
        subscriber.add(() => {
          currentObservers.delete(observerId);
          this.observerSnapshot = void 0;
        });
        return subscriber;
      }
      _checkFinalizedStatuses(subscriber) {
        const {
          hasError,
          thrownError,
          _closed
        } = this;
        if (hasError) {
          subscriber.error(thrownError);
        } else if (_closed) {
          subscriber.complete();
        }
      }
      asObservable() {
        return new Observable_js_1.Observable(subscriber => this.subscribe(subscriber));
      }
    };
    exports2.Subject = Subject2;
  }
});
var require_BehaviorSubject = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/BehaviorSubject.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.BehaviorSubject = void 0;
    var Subject_js_1 = require_Subject();
    var BehaviorSubject = class extends Subject_js_1.Subject {
      _value;
      constructor(_value) {
        super();
        this._value = _value;
      }
      get value() {
        return this.getValue();
      }
      _subscribe(subscriber) {
        const subscription = super._subscribe(subscriber);
        !subscription.closed && subscriber.next(this._value);
        return subscription;
      }
      getValue() {
        const {
          hasError,
          thrownError,
          _value
        } = this;
        if (hasError) {
          throw thrownError;
        }
        return _value;
      }
      next(value) {
        super.next(this._value = value);
      }
    };
    exports2.BehaviorSubject = BehaviorSubject;
  }
});
var require_dateTimestampProvider = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/scheduler/dateTimestampProvider.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.dateTimestampProvider = void 0;
    exports2.dateTimestampProvider = {
      now() {
        return (exports2.dateTimestampProvider.delegate || Date).now();
      },
      delegate: void 0
    };
  }
});
var require_ReplaySubject = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/ReplaySubject.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.ReplaySubject = void 0;
    var Subject_js_1 = require_Subject();
    var dateTimestampProvider_js_1 = require_dateTimestampProvider();
    var ReplaySubject = class extends Subject_js_1.Subject {
      _bufferSize;
      _windowTime;
      _timestampProvider;
      _buffer = [];
      _infiniteTimeWindow = true;
      constructor(_bufferSize = Infinity, _windowTime = Infinity, _timestampProvider = dateTimestampProvider_js_1.dateTimestampProvider) {
        super();
        this._bufferSize = _bufferSize;
        this._windowTime = _windowTime;
        this._timestampProvider = _timestampProvider;
        this._infiniteTimeWindow = _windowTime === Infinity;
        this._bufferSize = Math.max(1, _bufferSize);
        this._windowTime = Math.max(1, _windowTime);
      }
      next(value) {
        const {
          _closed,
          _buffer,
          _infiniteTimeWindow,
          _timestampProvider,
          _windowTime
        } = this;
        if (!_closed) {
          _buffer.push(value);
          !_infiniteTimeWindow && _buffer.push(_timestampProvider.now() + _windowTime);
        }
        this._trimBuffer();
        super.next(value);
      }
      _subscribe(subscriber) {
        this._trimBuffer();
        const subscription = this._innerSubscribe(subscriber);
        const {
          _infiniteTimeWindow,
          _buffer
        } = this;
        const copy = _buffer.slice();
        for (let i = 0; i < copy.length && !subscriber.closed; i += _infiniteTimeWindow ? 1 : 2) {
          subscriber.next(copy[i]);
        }
        this._checkFinalizedStatuses(subscriber);
        return subscription;
      }
      _trimBuffer() {
        const {
          _bufferSize,
          _timestampProvider,
          _buffer,
          _infiniteTimeWindow
        } = this;
        const adjustedBufferSize = (_infiniteTimeWindow ? 1 : 2) * _bufferSize;
        _bufferSize < Infinity && adjustedBufferSize < _buffer.length && _buffer.splice(0, _buffer.length - adjustedBufferSize);
        if (!_infiniteTimeWindow) {
          const now2 = _timestampProvider.now();
          let last = 0;
          for (let i = 1; i < _buffer.length && _buffer[i] <= now2; i += 2) {
            last = i;
          }
          last && _buffer.splice(0, last + 1);
        }
      }
    };
    exports2.ReplaySubject = ReplaySubject;
  }
});
var require_AsyncSubject = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/AsyncSubject.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.AsyncSubject = void 0;
    var Subject_js_1 = require_Subject();
    var AsyncSubject2 = class extends Subject_js_1.Subject {
      _value = null;
      _hasValue = false;
      _isComplete = false;
      _checkFinalizedStatuses(subscriber) {
        const {
          hasError,
          _hasValue,
          _value,
          thrownError,
          _closed,
          _isComplete
        } = this;
        if (hasError) {
          subscriber.error(thrownError);
        } else if (_closed || _isComplete) {
          _hasValue && subscriber.next(_value);
          subscriber.complete();
        }
      }
      next(value) {
        if (!this._closed) {
          this._value = value;
          this._hasValue = true;
        }
      }
      complete() {
        const {
          _hasValue,
          _value,
          _isComplete
        } = this;
        if (!_isComplete) {
          this._isComplete = true;
          _hasValue && super.next(_value);
          super.complete();
        }
      }
    };
    exports2.AsyncSubject = AsyncSubject2;
  }
});
var require_Action = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/scheduler/Action.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.Action = void 0;
    var Observable_js_1 = require_Observable();
    var Action = class extends Observable_js_1.Subscription {
      constructor(scheduler, work) {
        super();
      }
      schedule(state, delay3 = 0) {
        return this;
      }
    };
    exports2.Action = Action;
  }
});
var require_intervalProvider = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/scheduler/intervalProvider.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.intervalProvider = void 0;
    exports2.intervalProvider = {
      setInterval(handler, timeout2, ...args) {
        const {
          delegate
        } = exports2.intervalProvider;
        if (delegate?.setInterval) {
          return delegate.setInterval(handler, timeout2, ...args);
        }
        return setInterval(handler, timeout2, ...args);
      },
      clearInterval(handle) {
        const {
          delegate
        } = exports2.intervalProvider;
        return (delegate?.clearInterval || clearInterval)(handle);
      },
      delegate: void 0
    };
  }
});
var require_arrRemove = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/util/arrRemove.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.arrRemove = void 0;
    function arrRemove(arr, item) {
      if (arr) {
        const index = arr.indexOf(item);
        0 <= index && arr.splice(index, 1);
      }
    }
    exports2.arrRemove = arrRemove;
  }
});
var require_AsyncAction = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/scheduler/AsyncAction.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.AsyncAction = void 0;
    var Action_js_1 = require_Action();
    var intervalProvider_js_1 = require_intervalProvider();
    var arrRemove_js_1 = require_arrRemove();
    var AsyncAction = class extends Action_js_1.Action {
      scheduler;
      work;
      id;
      state;
      delay;
      pending = false;
      constructor(scheduler, work) {
        super(scheduler, work);
        this.scheduler = scheduler;
        this.work = work;
      }
      schedule(state, delay3 = 0) {
        if (this.closed) {
          return this;
        }
        this.state = state;
        const id = this.id;
        const scheduler = this.scheduler;
        if (id != null) {
          this.id = this.recycleAsyncId(scheduler, id, delay3);
        }
        this.pending = true;
        this.delay = delay3;
        this.id = this.id ?? this.requestAsyncId(scheduler, this.id, delay3);
        return this;
      }
      requestAsyncId(scheduler, _id, delay3 = 0) {
        return intervalProvider_js_1.intervalProvider.setInterval(scheduler.flush.bind(scheduler, this), delay3);
      }
      recycleAsyncId(_scheduler, id, delay3 = 0) {
        if (delay3 != null && this.delay === delay3 && this.pending === false) {
          return id;
        }
        if (id != null) {
          intervalProvider_js_1.intervalProvider.clearInterval(id);
        }
        return void 0;
      }
      execute(state, delay3) {
        if (this.closed) {
          return new Error("executing a cancelled action");
        }
        this.pending = false;
        const error3 = this._execute(state, delay3);
        if (error3) {
          return error3;
        } else if (this.pending === false && this.id != null) {
          this.id = this.recycleAsyncId(this.scheduler, this.id, null);
        }
      }
      _execute(state, _delay) {
        let errored = false;
        let errorValue;
        try {
          this.work(state);
        } catch (e) {
          errored = true;
          errorValue = e ? e : new Error("Scheduled action threw falsy error");
        }
        if (errored) {
          this.unsubscribe();
          return errorValue;
        }
      }
      unsubscribe() {
        if (!this.closed) {
          const {
            id,
            scheduler
          } = this;
          const {
            actions
          } = scheduler;
          this.work = this.state = this.scheduler = null;
          this.pending = false;
          (0, arrRemove_js_1.arrRemove)(actions, this);
          if (id != null) {
            this.id = this.recycleAsyncId(scheduler, id, null);
          }
          this.delay = null;
          super.unsubscribe();
        }
      }
    };
    exports2.AsyncAction = AsyncAction;
  }
});