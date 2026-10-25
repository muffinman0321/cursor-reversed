var require_scheduled = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/scheduled/scheduled.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.scheduled = void 0;
    var scheduleObservable_js_1 = require_scheduleObservable();
    var schedulePromise_js_1 = require_schedulePromise();
    var scheduleArray_js_1 = require_scheduleArray();
    var scheduleIterable_js_1 = require_scheduleIterable();
    var scheduleAsyncIterable_js_1 = require_scheduleAsyncIterable();
    var Observable_js_1 = require_Observable();
    var scheduleReadableStreamLike_js_1 = require_scheduleReadableStreamLike();
    function scheduled(input, scheduler) {
      const type2 = (0, Observable_js_1.getObservableInputType)(input);
      switch (type2) {
        case Observable_js_1.ObservableInputType.Own:
        case Observable_js_1.ObservableInputType.InteropObservable:
          return (0, scheduleObservable_js_1.scheduleObservable)(input, scheduler);
        case Observable_js_1.ObservableInputType.Promise:
          return (0, schedulePromise_js_1.schedulePromise)(input, scheduler);
        case Observable_js_1.ObservableInputType.ArrayLike:
          return (0, scheduleArray_js_1.scheduleArray)(input, scheduler);
        case Observable_js_1.ObservableInputType.Iterable:
          return (0, scheduleIterable_js_1.scheduleIterable)(input, scheduler);
        case Observable_js_1.ObservableInputType.AsyncIterable:
          return (0, scheduleAsyncIterable_js_1.scheduleAsyncIterable)(input, scheduler);
        case Observable_js_1.ObservableInputType.ReadableStreamLike:
          return (0, scheduleReadableStreamLike_js_1.scheduleReadableStreamLike)(input, scheduler);
      }
    }
    exports2.scheduled = scheduled;
  }
});
var require_bindCallbackInternals = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/observable/bindCallbackInternals.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.bindCallbackInternals = void 0;
    var isScheduler_js_1 = require_isScheduler();
    var Observable_js_1 = require_Observable();
    var mapOneOrManyArgs_js_1 = require_mapOneOrManyArgs();
    var AsyncSubject_js_1 = require_AsyncSubject();
    var scheduled_js_1 = require_scheduled();
    function bindCallbackInternals(isNodeStyle, callbackFunc, resultSelector, scheduler) {
      if (resultSelector) {
        if ((0, isScheduler_js_1.isScheduler)(resultSelector)) {
          scheduler = resultSelector;
        } else {
          return function (...args) {
            return (0, mapOneOrManyArgs_js_1.mapOneOrManyArgs)(resultSelector)(bindCallbackInternals(isNodeStyle, callbackFunc, scheduler).apply(this, args));
          };
        }
      }
      if (scheduler) {
        return function (...args) {
          return (0, scheduled_js_1.scheduled)(bindCallbackInternals(isNodeStyle, callbackFunc).apply(this, args), scheduler);
        };
      }
      return function (...args) {
        const subject = new AsyncSubject_js_1.AsyncSubject();
        let uninitialized = true;
        return new Observable_js_1.Observable(subscriber => {
          const subs = subject.subscribe(subscriber);
          if (uninitialized) {
            uninitialized = false;
            let isAsync2 = false;
            let isComplete = false;
            callbackFunc.apply(this, [...args, (...results) => {
              if (isNodeStyle) {
                const err = results.shift();
                if (err != null) {
                  subject.error(err);
                  return;
                }
              }
              subject.next(1 < results.length ? results : results[0]);
              isComplete = true;
              if (isAsync2) {
                subject.complete();
              }
            }]);
            if (isComplete) {
              subject.complete();
            }
            isAsync2 = true;
          }
          return subs;
        });
      };
    }
    exports2.bindCallbackInternals = bindCallbackInternals;
  }
});
var require_bindCallback = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/observable/bindCallback.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.bindCallback = void 0;
    var bindCallbackInternals_js_1 = require_bindCallbackInternals();
    function bindCallback(callbackFunc, resultSelector, scheduler) {
      return (0, bindCallbackInternals_js_1.bindCallbackInternals)(false, callbackFunc, resultSelector, scheduler);
    }
    exports2.bindCallback = bindCallback;
  }
});
var require_bindNodeCallback = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/observable/bindNodeCallback.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.bindNodeCallback = void 0;
    var bindCallbackInternals_js_1 = require_bindCallbackInternals();
    function bindNodeCallback(callbackFunc, resultSelector, scheduler) {
      return (0, bindCallbackInternals_js_1.bindCallbackInternals)(true, callbackFunc, resultSelector, scheduler);
    }
    exports2.bindNodeCallback = bindNodeCallback;
  }
});
var require_argsArgArrayOrObject = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/util/argsArgArrayOrObject.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.arrayOrObject = exports2.argsArgArrayOrObject = void 0;
    var {
      isArray
    } = Array;
    var {
      getPrototypeOf,
      prototype: objectProto,
      keys: getKeys
    } = Object;
    function argsArgArrayOrObject(args) {
      if (args.length === 1) {
        const first = args[0];
        const result = arrayOrObject(first);
        if (result) {
          return result;
        }
      }
      return {
        args,
        keys: null
      };
    }
    exports2.argsArgArrayOrObject = argsArgArrayOrObject;
    function arrayOrObject(first) {
      if (isArray(first)) {
        return {
          args: first,
          keys: null
        };
      }
      if (isPOJO(first)) {
        const keys = getKeys(first);
        return {
          args: keys.map(key => first[key]),
          keys
        };
      }
      return null;
    }
    exports2.arrayOrObject = arrayOrObject;
    function isPOJO(obj) {
      return obj && typeof obj === "object" && getPrototypeOf(obj) === objectProto;
    }
  }
});
var require_createObject = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/util/createObject.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.createObject = void 0;
    function createObject(keys, values) {
      return keys.reduce((result, key, i) => (result[key] = values[i], result), {});
    }
    exports2.createObject = createObject;
  }
});
var require_empty = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/observable/empty.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.EMPTY = void 0;
    var Observable_js_1 = require_Observable();
    exports2.EMPTY = new Observable_js_1.Observable(subscriber => subscriber.complete());
  }
});
var require_combineLatest = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/observable/combineLatest.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.combineLatestInit = exports2.combineLatest = void 0;
    var Observable_js_1 = require_Observable();
    var argsArgArrayOrObject_js_1 = require_argsArgArrayOrObject();
    var identity_js_1 = require_identity();
    var createObject_js_1 = require_createObject();
    var empty_js_1 = require_empty();
    function combineLatest(sources, resultSelector) {
      const parts = (0, argsArgArrayOrObject_js_1.arrayOrObject)(sources);
      if (!parts) {
        throw new TypeError("sources must be an array or object");
      }
      const {
        args: observables,
        keys
      } = parts;
      if (observables.length === 0) {
        return empty_js_1.EMPTY;
      }
      return new Observable_js_1.Observable(combineLatestInit(observables, keys ? values => (0, createObject_js_1.createObject)(keys, values) : resultSelector ? values => resultSelector(...values) : identity_js_1.identity));
    }
    exports2.combineLatest = combineLatest;
    function combineLatestInit(observables, valueTransform = identity_js_1.identity) {
      return destination => {
        const {
          length
        } = observables;
        const values = new Array(length);
        let active = length;
        let remainingFirstValues = length;
        for (let i = 0; i < length; i++) {
          const source = (0, Observable_js_1.from)(observables[i]);
          let hasFirstValue = false;
          source.subscribe((0, Observable_js_1.operate)({
            destination,
            next: value => {
              values[i] = value;
              if (!hasFirstValue) {
                hasFirstValue = true;
                remainingFirstValues--;
              }
              if (!remainingFirstValues) {
                destination.next(valueTransform(Array.from(values)));
              }
            },
            complete: () => {
              if (! --active) {
                destination.complete();
              }
            }
          }));
        }
      };
    }
    exports2.combineLatestInit = combineLatestInit;
  }
});
var require_mergeInternals = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/mergeInternals.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.mergeInternals = void 0;
    var Observable_js_1 = require_Observable();
    var executeSchedule_js_1 = require_executeSchedule();
    function mergeInternals(source, destination, project2, concurrent, onBeforeNext, expand2, innerSubScheduler, additionalFinalizer) {
      const buffer = [];
      let active = 0;
      let index = 0;
      let isComplete = false;
      const checkComplete = () => {
        if (isComplete && !buffer.length && !active) {
          destination.complete();
        }
      };
      const outerNext = value => active < concurrent ? doInnerSub(value) : buffer.push(value);
      const doInnerSub = value => {
        expand2 && destination.next(value);
        active++;
        let innerComplete = false;
        (0, Observable_js_1.from)(project2(value, index++)).subscribe((0, Observable_js_1.operate)({
          destination,
          next: innerValue => {
            onBeforeNext?.(innerValue);
            if (expand2) {
              outerNext(innerValue);
            } else {
              destination.next(innerValue);
            }
          },
          complete: () => {
            innerComplete = true;
          },
          finalize: () => {
            if (innerComplete) {
              try {
                active--;
                while (buffer.length && active < concurrent) {
                  const bufferedValue = buffer.shift();
                  if (innerSubScheduler) {
                    (0, executeSchedule_js_1.executeSchedule)(destination, innerSubScheduler, () => doInnerSub(bufferedValue));
                  } else {
                    doInnerSub(bufferedValue);
                  }
                }
                checkComplete();
              } catch (err) {
                destination.error(err);
              }
            }
          }
        }));
      };
      source.subscribe((0, Observable_js_1.operate)({
        destination,
        next: outerNext,
        complete: () => {
          isComplete = true;
          checkComplete();
        }
      }));
      return () => {
        additionalFinalizer?.();
      };
    }
    exports2.mergeInternals = mergeInternals;
  }
});
var require_mergeMap = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/mergeMap.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.mergeMap = void 0;
    var Observable_js_1 = require_Observable();
    var mergeInternals_js_1 = require_mergeInternals();
    function mergeMap2(project2, concurrent = Infinity) {
      return source => new Observable_js_1.Observable(subscriber => (0, mergeInternals_js_1.mergeInternals)(source, subscriber, project2, concurrent));
    }
    exports2.mergeMap = mergeMap2;
  }
});
var require_mergeAll = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/mergeAll.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.mergeAll = void 0;
    var mergeMap_js_1 = require_mergeMap();
    var identity_js_1 = require_identity();
    function mergeAll2(concurrent = Infinity) {
      return (0, mergeMap_js_1.mergeMap)(identity_js_1.identity, concurrent);
    }
    exports2.mergeAll = mergeAll2;
  }
});
var require_concatAll = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/concatAll.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.concatAll = void 0;
    var mergeAll_js_1 = require_mergeAll();
    function concatAll() {
      return (0, mergeAll_js_1.mergeAll)(1);
    }
    exports2.concatAll = concatAll;
  }
});
var require_args = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/util/args.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.popNumber = exports2.popScheduler = exports2.popResultSelector = void 0;
    var Observable_js_1 = require_Observable();
    var isScheduler_js_1 = require_isScheduler();
    function last(arr) {
      return arr[arr.length - 1];
    }
    function popResultSelector(args) {
      return (0, Observable_js_1.isFunction)(last(args)) ? args.pop() : void 0;
    }
    exports2.popResultSelector = popResultSelector;
    function popScheduler(args) {
      return (0, isScheduler_js_1.isScheduler)(last(args)) ? args.pop() : void 0;
    }
    exports2.popScheduler = popScheduler;
    function popNumber(args, defaultValue) {
      return typeof last(args) === "number" ? args.pop() : defaultValue;
    }
    exports2.popNumber = popNumber;
  }
});
var require_concat = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/observable/concat.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.concat = void 0;
    var Observable_js_1 = require_Observable();
    var concatAll_js_1 = require_concatAll();
    var args_js_1 = require_args();
    var scheduled_js_1 = require_scheduled();
    function concat(...args) {
      const scheduler = (0, args_js_1.popScheduler)(args);
      return (0, concatAll_js_1.concatAll)()(scheduler ? (0, scheduled_js_1.scheduled)(args, scheduler) : (0, Observable_js_1.from)(args));
    }
    exports2.concat = concat;
  }
});
var require_defer = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/observable/defer.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.defer = void 0;
    var Observable_js_1 = require_Observable();
    function defer2(observableFactory) {
      return new Observable_js_1.Observable(subscriber => {
        (0, Observable_js_1.from)(observableFactory()).subscribe(subscriber);
      });
    }
    exports2.defer = defer2;
  }
});
var require_connectable = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/observable/connectable.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.connectable = void 0;
    var Subject_js_1 = require_Subject();
    var Observable_js_1 = require_Observable();
    var defer_js_1 = require_defer();
    var DEFAULT_CONFIG = {
      connector: () => new Subject_js_1.Subject(),
      resetOnDisconnect: true
    };
    function connectable(source, config2 = DEFAULT_CONFIG) {
      let connection = null;
      const {
        connector,
        resetOnDisconnect = true
      } = config2;
      let subject = connector();
      const result = new Observable_js_1.Observable(subscriber => {
        return subject.subscribe(subscriber);
      });
      result.connect = () => {
        if (!connection || connection.closed) {
          connection = (0, defer_js_1.defer)(() => source).subscribe(subject);
          if (resetOnDisconnect) {
            connection.add(() => subject = connector());
          }
        }
        return connection;
      };
      return result;
    }
    exports2.connectable = connectable;
  }
});
var require_forkJoin = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/observable/forkJoin.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.forkJoin = void 0;
    var Observable_js_1 = require_Observable();
    var argsArgArrayOrObject_js_1 = require_argsArgArrayOrObject();
    var args_js_1 = require_args();
    var mapOneOrManyArgs_js_1 = require_mapOneOrManyArgs();
    var createObject_js_1 = require_createObject();
    var EmptyError_js_1 = require_EmptyError();
    function forkJoin(...args) {
      const resultSelector = (0, args_js_1.popResultSelector)(args);
      const {
        args: sources,
        keys
      } = (0, argsArgArrayOrObject_js_1.argsArgArrayOrObject)(args);
      const result = new Observable_js_1.Observable(destination => {
        const {
          length
        } = sources;
        if (!length) {
          destination.complete();
          return;
        }
        const values = new Array(length);
        let remainingCompletions = length;
        let remainingEmissions = length;
        for (let sourceIndex = 0; sourceIndex < length; sourceIndex++) {
          let hasValue = false;
          (0, Observable_js_1.from)(sources[sourceIndex]).subscribe((0, Observable_js_1.operate)({
            destination,
            next: value => {
              if (!hasValue) {
                hasValue = true;
                remainingEmissions--;
              }
              values[sourceIndex] = value;
            },
            complete: () => remainingCompletions--,
            finalize: () => {
              if (!remainingCompletions || !hasValue) {
                if (remainingEmissions === 0) {
                  destination.next(keys ? (0, createObject_js_1.createObject)(keys, values) : values);
                  destination.complete();
                } else {
                  destination.error(new EmptyError_js_1.EmptyError());
                }
              }
            }
          }));
        }
      });
      return resultSelector ? (0, mapOneOrManyArgs_js_1.mapOneOrManyArgs)(resultSelector)(result) : result;
    }
    exports2.forkJoin = forkJoin;
  }
});
var require_fromEvent = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/observable/fromEvent.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.fromEvent = void 0;
    var Observable_js_1 = require_Observable();
    var mapOneOrManyArgs_js_1 = require_mapOneOrManyArgs();
    var nodeEventEmitterMethods = ["addListener", "removeListener"];
    var eventTargetMethods = ["addEventListener", "removeEventListener"];
    var jqueryMethods = ["on", "off"];
    function fromEvent(target, eventName, options2, resultSelector) {
      if ((0, Observable_js_1.isFunction)(options2)) {
        resultSelector = options2;
        options2 = void 0;
      }
      if (resultSelector) {
        return (0, mapOneOrManyArgs_js_1.mapOneOrManyArgs)(resultSelector)(fromEvent(target, eventName, options2));
      }
      const isValidTarget = isNodeStyleEventEmitter(target) || isJQueryStyleEventEmitter(target) || isEventTarget(target);
      if (!isValidTarget && !(0, Observable_js_1.isArrayLike)(target)) {
        throw new TypeError("Invalid event target");
      }
      return new Observable_js_1.Observable(subscriber => {
        const handler = (...args) => subscriber.next(1 < args.length ? args : args[0]);
        if (isValidTarget) {
          doSubscribe(handler, subscriber, target, eventName, options2);
        } else {
          for (let i = 0; i < target.length && !subscriber.closed; i++) {
            const subTarget = target[i];
            doSubscribe(handler, subscriber, subTarget, eventName, options2);
          }
        }
      });
    }
    exports2.fromEvent = fromEvent;
    function doSubscribe(handler, subscriber, subTarget, eventName, options2) {
      const [addMethod, removeMethod] = getRegistryMethodNames(subTarget);
      if (!addMethod || !removeMethod) {
        throw new TypeError("Invalid event target");
      }
      subTarget[addMethod](eventName, handler, options2);
      subscriber.add(() => subTarget[removeMethod](eventName, handler, options2));
    }
    function getRegistryMethodNames(target) {
      return isEventTarget(target) ? eventTargetMethods : isNodeStyleEventEmitter(target) ? nodeEventEmitterMethods : isJQueryStyleEventEmitter(target) ? jqueryMethods : [];
    }
    function isNodeStyleEventEmitter(target) {
      return (0, Observable_js_1.isFunction)(target.addListener) && (0, Observable_js_1.isFunction)(target.removeListener);
    }
    function isJQueryStyleEventEmitter(target) {
      return (0, Observable_js_1.isFunction)(target.on) && (0, Observable_js_1.isFunction)(target.off);
    }
    function isEventTarget(target) {
      return (0, Observable_js_1.isFunction)(target.addEventListener) && (0, Observable_js_1.isFunction)(target.removeEventListener);
    }
  }
});
var require_fromEventPattern = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/observable/fromEventPattern.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.fromEventPattern = void 0;
    var Observable_js_1 = require_Observable();
    var mapOneOrManyArgs_js_1 = require_mapOneOrManyArgs();
    function fromEventPattern(addHandler, removeHandler, resultSelector) {
      if (resultSelector) {
        return (0, mapOneOrManyArgs_js_1.mapOneOrManyArgs)(resultSelector)(fromEventPattern(addHandler, removeHandler));
      }
      return new Observable_js_1.Observable(subscriber => {
        const handler = (...e) => subscriber.next(e.length === 1 ? e[0] : e);
        const retValue = addHandler(handler);
        return (0, Observable_js_1.isFunction)(removeHandler) ? () => removeHandler(handler, retValue) : void 0;
      });
    }
    exports2.fromEventPattern = fromEventPattern;
  }
});
var require_generate = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/observable/generate.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.generate = void 0;
    var identity_js_1 = require_identity();
    var isScheduler_js_1 = require_isScheduler();
    var defer_js_1 = require_defer();
    var scheduleIterable_js_1 = require_scheduleIterable();
    function generate(initialStateOrOptions, condition, iterate, resultSelectorOrScheduler, scheduler) {
      let resultSelector;
      let initialState;
      if (arguments.length === 1) {
        ({
          initialState,
          condition,
          iterate,
          resultSelector = identity_js_1.identity,
          scheduler
        } = initialStateOrOptions);
      } else {
        initialState = initialStateOrOptions;
        if (!resultSelectorOrScheduler || (0, isScheduler_js_1.isScheduler)(resultSelectorOrScheduler)) {
          resultSelector = identity_js_1.identity;
          scheduler = resultSelectorOrScheduler;
        } else {
          resultSelector = resultSelectorOrScheduler;
        }
      }
      function* gen() {
        for (let state = initialState; !condition || condition(state); state = iterate(state)) {
          yield resultSelector(state);
        }
      }
      return (0, defer_js_1.defer)(scheduler ? () => (0, scheduleIterable_js_1.scheduleIterable)(gen(), scheduler) : gen);
    }
    exports2.generate = generate;
  }
});
var require_iif = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/observable/iif.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.iif = void 0;
    var defer_js_1 = require_defer();
    function iif(condition, trueResult, falseResult) {
      return (0, defer_js_1.defer)(() => condition() ? trueResult : falseResult);
    }
    exports2.iif = iif;
  }
});
var require_timer = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/observable/timer.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.timer = void 0;
    var Observable_js_1 = require_Observable();
    var async_js_1 = require_async();
    var isScheduler_js_1 = require_isScheduler();
    var isDate_js_1 = require_isDate();
    var executeSchedule_js_1 = require_executeSchedule();
    function timer2(dueTime = 0, intervalOrScheduler, scheduler = async_js_1.asyncScheduler) {
      let intervalDuration = -1;
      if (intervalOrScheduler != null) {
        if ((0, isScheduler_js_1.isScheduler)(intervalOrScheduler)) {
          scheduler = intervalOrScheduler;
        } else {
          intervalDuration = intervalOrScheduler;
        }
      }
      return new Observable_js_1.Observable(subscriber => {
        let due = (0, isDate_js_1.isValidDate)(dueTime) ? +dueTime - scheduler.now() : dueTime;
        if (due < 0) {
          due = 0;
        }
        let n = 0;
        return (0, executeSchedule_js_1.executeSchedule)(subscriber, scheduler, () => {
          subscriber.next(n++);
          if (0 <= intervalDuration) {
            (0, executeSchedule_js_1.executeSchedule)(subscriber, scheduler, () => {
              subscriber.next(n++);
            }, intervalDuration, true);
          } else {
            subscriber.complete();
          }
        }, due);
      });
    }
    exports2.timer = timer2;
  }
});
var require_interval = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/observable/interval.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.interval = void 0;
    var async_js_1 = require_async();
    var timer_js_1 = require_timer();
    function interval(period = 0, scheduler = async_js_1.asyncScheduler) {
      if (period < 0) {
        period = 0;
      }
      return (0, timer_js_1.timer)(period, period, scheduler);
    }
    exports2.interval = interval;
  }
});
var require_merge = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/observable/merge.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.merge = void 0;
    var Observable_js_1 = require_Observable();
    var mergeAll_js_1 = require_mergeAll();
    var empty_js_1 = require_empty();
    var args_js_1 = require_args();
    var scheduled_js_1 = require_scheduled();
    function merge4(...args) {
      const scheduler = (0, args_js_1.popScheduler)(args);
      const concurrent = (0, args_js_1.popNumber)(args, Infinity);
      const sources = args;
      return !sources.length ? empty_js_1.EMPTY : sources.length === 1 ? (0, Observable_js_1.from)(sources[0]) : (0, mergeAll_js_1.mergeAll)(concurrent)(scheduler ? (0, scheduled_js_1.scheduled)(sources, scheduler) : (0, Observable_js_1.from)(sources));
    }
    exports2.merge = merge4;
  }
});
var require_of = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/observable/of.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.of = void 0;
    var Observable_js_1 = require_Observable();
    function of3(...values) {
      return (0, Observable_js_1.fromArrayLike)(values);
    }
    exports2.of = of3;
  }
});
var require_argsOrArgArray = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/util/argsOrArgArray.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.argsOrArgArray = void 0;
    var {
      isArray
    } = Array;
    function argsOrArgArray(args) {
      return args.length === 1 && isArray(args[0]) ? args[0] : args;
    }
    exports2.argsOrArgArray = argsOrArgArray;
  }
});
var require_onErrorResumeNext = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/observable/onErrorResumeNext.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.onErrorResumeNext = void 0;
    var Observable_js_1 = require_Observable();
    var argsOrArgArray_js_1 = require_argsOrArgArray();
    var noop_js_1 = require_noop();
    function onErrorResumeNext(...sources) {
      const nextSources = (0, argsOrArgArray_js_1.argsOrArgArray)(sources);
      return new Observable_js_1.Observable(destination => {
        let sourceIndex = 0;
        const subscribeNext = () => {
          if (sourceIndex < nextSources.length) {
            let nextSource;
            try {
              nextSource = (0, Observable_js_1.from)(nextSources[sourceIndex++]);
            } catch (err) {
              subscribeNext();
              return;
            }
            const innerSubscriber = (0, Observable_js_1.operate)({
              destination,
              error: noop_js_1.noop,
              complete: noop_js_1.noop
            });
            nextSource.subscribe(innerSubscriber);
            innerSubscriber.add(subscribeNext);
          } else {
            destination.complete();
          }
        };
        subscribeNext();
      });
    }
    exports2.onErrorResumeNext = onErrorResumeNext;
  }
});
var require_not = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/util/not.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.not = void 0;
    function not(pred, thisArg) {
      return (value, index) => !pred.call(thisArg, value, index);
    }
    exports2.not = not;
  }
});
var require_filter = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/filter.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.filter = void 0;
    var Observable_js_1 = require_Observable();
    function filter3(predicate, thisArg) {
      return source => new Observable_js_1.Observable(destination => {
        let index = 0;
        source.subscribe((0, Observable_js_1.operate)({
          destination,
          next: value => predicate.call(thisArg, value, index++) && destination.next(value)
        }));
      });
    }
    exports2.filter = filter3;
  }
});
var require_partition = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/observable/partition.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.partition = void 0;
    var not_js_1 = require_not();
    var filter_js_1 = require_filter();
    var Observable_js_1 = require_Observable();
    function partition2(source, predicate, thisArg) {
      return [(0, filter_js_1.filter)(predicate, thisArg)((0, Observable_js_1.from)(source)), (0, filter_js_1.filter)((0, not_js_1.not)(predicate, thisArg))((0, Observable_js_1.from)(source))];
    }
    exports2.partition = partition2;
  }
});
var require_race = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/observable/race.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.raceInit = exports2.race = void 0;
    var Observable_js_1 = require_Observable();
    var argsOrArgArray_js_1 = require_argsOrArgArray();
    function race(...sources) {
      sources = (0, argsOrArgArray_js_1.argsOrArgArray)(sources);
      return sources.length === 1 ? (0, Observable_js_1.from)(sources[0]) : new Observable_js_1.Observable(raceInit(sources));
    }
    exports2.race = race;
    function raceInit(sources) {
      return destination => {
        let subscriptions = [];
        for (let i = 0; subscriptions && !destination.closed && i < sources.length; i++) {
          subscriptions.push((0, Observable_js_1.from)(sources[i]).subscribe((0, Observable_js_1.operate)({
            destination,
            next: value => {
              if (subscriptions) {
                for (let s3 = 0; s3 < subscriptions.length; s3++) {
                  s3 !== i && subscriptions[s3].unsubscribe();
                }
                subscriptions = null;
              }
              destination.next(value);
            }
          })));
        }
      };
    }
    exports2.raceInit = raceInit;
  }
});
var require_range = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/observable/range.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.range = void 0;
    var Observable_js_1 = require_Observable();
    var empty_js_1 = require_empty();
    var executeSchedule_js_1 = require_executeSchedule();
    function range2(start, count2, scheduler) {
      if (count2 == null) {
        count2 = start;
        start = 0;
      }
      if (count2 <= 0) {
        return empty_js_1.EMPTY;
      }
      const end = count2 + start;
      return new Observable_js_1.Observable(scheduler ? subscriber => {
        let n = start;
        const emit2 = () => {
          if (n < end) {
            subscriber.next(n++);
            if (!subscriber.closed) {
              (0, executeSchedule_js_1.executeSchedule)(subscriber, scheduler, emit2);
            }
          } else {
            subscriber.complete();
          }
        };
        (0, executeSchedule_js_1.executeSchedule)(subscriber, scheduler, emit2);
      } : subscriber => {
        let n = start;
        while (n < end && !subscriber.closed) {
          subscriber.next(n++);
        }
        subscriber.complete();
      });
    }
    exports2.range = range2;
  }
});
var require_throwError = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/observable/throwError.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.throwError = void 0;
    var Observable_js_1 = require_Observable();
    function throwError2(errorFactory) {
      return new Observable_js_1.Observable(subscriber => {
        subscriber.error(errorFactory());
      });
    }
    exports2.throwError = throwError2;
  }
});