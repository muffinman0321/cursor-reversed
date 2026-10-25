var require_elementAt = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/elementAt.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.elementAt = void 0;
    var ArgumentOutOfRangeError_js_1 = require_ArgumentOutOfRangeError();
    var Observable_js_1 = require_Observable();
    function elementAt(index, defaultValue) {
      if (index < 0) {
        throw new ArgumentOutOfRangeError_js_1.ArgumentOutOfRangeError();
      }
      const hasDefaultValue = arguments.length >= 2;
      return source => new Observable_js_1.Observable(destination => {
        let i = 0;
        const operatorSubscriber = (0, Observable_js_1.operate)({
          destination,
          next: value => {
            if (i++ === index) {
              operatorSubscriber.unsubscribe();
              destination.next(value);
              destination.complete();
            }
          },
          complete: () => {
            if (!hasDefaultValue) {
              destination.error(new ArgumentOutOfRangeError_js_1.ArgumentOutOfRangeError());
            } else {
              destination.next(defaultValue);
              destination.complete();
            }
          }
        });
        source.subscribe(operatorSubscriber);
      });
    }
    exports2.elementAt = elementAt;
  }
});
var require_endWith = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/endWith.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.endWith = void 0;
    var Observable_js_1 = require_Observable();
    function endWith(...values) {
      return source => new Observable_js_1.Observable(destination => {
        source.subscribe((0, Observable_js_1.operate)({
          destination,
          complete: () => {
            (0, Observable_js_1.subscribeToArray)(values, destination);
          }
        }));
      });
    }
    exports2.endWith = endWith;
  }
});
var require_every = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/every.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.every = void 0;
    var Observable_js_1 = require_Observable();
    function every(predicate, thisArg) {
      return source => new Observable_js_1.Observable(destination => {
        let index = 0;
        source.subscribe((0, Observable_js_1.operate)({
          destination,
          next: value => {
            if (!predicate.call(thisArg, value, index++, source)) {
              destination.next(false);
              destination.complete();
            }
          },
          complete: () => {
            destination.next(true);
            destination.complete();
          }
        }));
      });
    }
    exports2.every = every;
  }
});
var require_exhaustMap = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/exhaustMap.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.exhaustMap = void 0;
    var Observable_js_1 = require_Observable();
    function exhaustMap(project2) {
      return source => new Observable_js_1.Observable(destination => {
        let index = 0;
        let innerSub = null;
        let isComplete = false;
        source.subscribe((0, Observable_js_1.operate)({
          destination,
          next: outerValue => {
            if (!innerSub) {
              innerSub = (0, Observable_js_1.operate)({
                destination,
                complete: () => {
                  innerSub = null;
                  isComplete && destination.complete();
                }
              });
              (0, Observable_js_1.from)(project2(outerValue, index++)).subscribe(innerSub);
            }
          },
          complete: () => {
            isComplete = true;
            !innerSub && destination.complete();
          }
        }));
      });
    }
    exports2.exhaustMap = exhaustMap;
  }
});
var require_exhaustAll = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/exhaustAll.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.exhaustAll = void 0;
    var exhaustMap_js_1 = require_exhaustMap();
    var identity_js_1 = require_identity();
    function exhaustAll() {
      return (0, exhaustMap_js_1.exhaustMap)(identity_js_1.identity);
    }
    exports2.exhaustAll = exhaustAll;
  }
});
var require_expand = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/expand.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.expand = void 0;
    var Observable_js_1 = require_Observable();
    var mergeInternals_js_1 = require_mergeInternals();
    function expand2(project2, concurrent = Infinity, scheduler) {
      concurrent = (concurrent || 0) < 1 ? Infinity : concurrent;
      return source => new Observable_js_1.Observable(subscriber => (0, mergeInternals_js_1.mergeInternals)(source, subscriber, project2, concurrent, void 0, true, scheduler));
    }
    exports2.expand = expand2;
  }
});
var require_finalize = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/finalize.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.finalize = void 0;
    var Observable_js_1 = require_Observable();
    function finalize(callback) {
      return source => new Observable_js_1.Observable(subscriber => {
        source.subscribe(subscriber);
        subscriber.add(callback);
      });
    }
    exports2.finalize = finalize;
  }
});
var require_find = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/find.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.createFind = exports2.find = void 0;
    var Observable_js_1 = require_Observable();
    function find(predicate) {
      return source => new Observable_js_1.Observable(subscriber => createFind(predicate, "value", source, subscriber));
    }
    exports2.find = find;
    function createFind(predicate, emit2, source, destination) {
      const findIndex = emit2 === "index";
      let index = 0;
      source.subscribe((0, Observable_js_1.operate)({
        destination,
        next: value => {
          const i = index++;
          if (predicate(value, i, source)) {
            destination.next(findIndex ? i : value);
            destination.complete();
          }
        },
        complete: () => {
          destination.next(findIndex ? -1 : void 0);
          destination.complete();
        }
      }));
    }
    exports2.createFind = createFind;
  }
});
var require_findIndex = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/findIndex.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.findIndex = void 0;
    var Observable_js_1 = require_Observable();
    var find_js_1 = require_find();
    function findIndex(predicate) {
      return source => new Observable_js_1.Observable(subscriber => (0, find_js_1.createFind)(predicate, "index", source, subscriber));
    }
    exports2.findIndex = findIndex;
  }
});
var require_first = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/first.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.first = void 0;
    var Observable_js_1 = require_Observable();
    var EmptyError_js_1 = require_EmptyError();
    function first(predicate, defaultValue) {
      const hasDefaultValue = arguments.length >= 2;
      return source => new Observable_js_1.Observable(destination => {
        let index = 0;
        const operatorSubscriber = (0, Observable_js_1.operate)({
          destination,
          next: value => {
            const passed = predicate ? predicate(value, index++, source) : true;
            if (passed) {
              operatorSubscriber.unsubscribe();
              destination.next(value);
              destination.complete();
            }
          },
          complete: () => {
            if (hasDefaultValue) {
              destination.next(defaultValue);
              destination.complete();
            } else {
              destination.error(new EmptyError_js_1.EmptyError());
            }
          }
        });
        source.subscribe(operatorSubscriber);
      });
    }
    exports2.first = first;
  }
});
var require_groupBy = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/groupBy.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.groupBy = void 0;
    var Observable_js_1 = require_Observable();
    var Subject_js_1 = require_Subject();
    function groupBy(keySelector, elementOrOptions, duration3, connector) {
      return source => new Observable_js_1.Observable(destination => {
        let element;
        if (!elementOrOptions || typeof elementOrOptions === "function") {
          element = elementOrOptions;
        } else {
          ({
            duration: duration3,
            element,
            connector
          } = elementOrOptions);
        }
        const groups = new Map();
        const notify = cb => {
          groups.forEach(cb);
          cb(destination);
        };
        const handleError = err => notify(consumer => consumer.error(err));
        const groupBySourceSubscriber = (0, Observable_js_1.operate)({
          destination,
          next: value => {
            try {
              const key = keySelector(value);
              let group = groups.get(key);
              if (!group) {
                groups.set(key, group = connector ? connector() : new Subject_js_1.Subject());
                const grouped = createGroupedObservable(key, group);
                destination.next(grouped);
                if (duration3) {
                  const durationSubscriber = (0, Observable_js_1.operate)({
                    destination: group,
                    next: () => {
                      group.complete();
                      durationSubscriber?.unsubscribe();
                    },
                    finalize: () => groups.delete(key)
                  });
                  groupBySourceSubscriber.add((0, Observable_js_1.from)(duration3(grouped)).subscribe(durationSubscriber));
                }
              }
              group.next(element ? element(value) : value);
            } catch (err) {
              handleError(err);
            }
          },
          error: handleError,
          complete: () => notify(consumer => consumer.complete()),
          finalize: () => groups.clear()
        });
        source.subscribe(groupBySourceSubscriber);
        function createGroupedObservable(key, groupSubject) {
          const result = new Observable_js_1.Observable(groupSubscriber => groupSubject.subscribe(groupSubscriber));
          result.key = key;
          return result;
        }
      });
    }
    exports2.groupBy = groupBy;
  }
});
var require_isEmpty = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/isEmpty.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.isEmpty = void 0;
    var Observable_js_1 = require_Observable();
    function isEmpty() {
      return source => new Observable_js_1.Observable(destination => {
        source.subscribe((0, Observable_js_1.operate)({
          destination,
          next: () => {
            destination.next(false);
            destination.complete();
          },
          complete: () => {
            destination.next(true);
            destination.complete();
          }
        }));
      });
    }
    exports2.isEmpty = isEmpty;
  }
});
var require_last = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/last.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.last = void 0;
    var Observable_js_1 = require_Observable();
    var EmptyError_js_1 = require_EmptyError();
    function last(predicate, defaultValue) {
      const hasDefaultValue = arguments.length >= 2;
      return source => new Observable_js_1.Observable(destination => {
        let index = 0;
        let found = false;
        let lastValue;
        source.subscribe((0, Observable_js_1.operate)({
          destination,
          next(value) {
            if (!predicate || predicate(value, index++, source)) {
              found = true;
              lastValue = value;
            }
          },
          complete() {
            if (found) {
              destination.next(lastValue);
              destination.complete();
            } else if (hasDefaultValue) {
              destination.next(defaultValue);
              destination.complete();
            } else {
              destination.error(new EmptyError_js_1.EmptyError());
            }
          }
        }));
      });
    }
    exports2.last = last;
  }
});
var require_mapTo = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/mapTo.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.mapTo = void 0;
    var map_js_1 = require_map();
    function mapTo(value) {
      return (0, map_js_1.map)(() => value);
    }
    exports2.mapTo = mapTo;
  }
});
var require_materialize = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/materialize.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.materialize = void 0;
    var Observable_js_1 = require_Observable();
    function materialize2() {
      return source => new Observable_js_1.Observable(destination => {
        source.subscribe((0, Observable_js_1.operate)({
          destination,
          next: value => {
            destination.next((0, Observable_js_1.nextNotification)(value));
          },
          error: error3 => {
            destination.next((0, Observable_js_1.errorNotification)(error3));
            destination.complete();
          },
          complete: () => {
            destination.next(Observable_js_1.COMPLETE_NOTIFICATION);
            destination.complete();
          }
        }));
      });
    }
    exports2.materialize = materialize2;
  }
});
var require_max = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/max.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.max = void 0;
    var reduce_js_1 = require_reduce();
    var Observable_js_1 = require_Observable();
    function max(comparer) {
      return (0, reduce_js_1.reduce)((0, Observable_js_1.isFunction)(comparer) ? (x, y) => comparer(x, y) > 0 ? x : y : (x, y) => x > y ? x : y);
    }
    exports2.max = max;
  }
});
var require_mergeMapTo = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/mergeMapTo.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.mergeMapTo = void 0;
    var mergeMap_js_1 = require_mergeMap();
    function mergeMapTo(innerObservable, concurrent) {
      return (0, mergeMap_js_1.mergeMap)(() => innerObservable, concurrent);
    }
    exports2.mergeMapTo = mergeMapTo;
  }
});
var require_mergeScan = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/mergeScan.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.mergeScan = void 0;
    var Observable_js_1 = require_Observable();
    var mergeInternals_js_1 = require_mergeInternals();
    function mergeScan(accumulator, seed, concurrent = Infinity) {
      return source => new Observable_js_1.Observable(subscriber => {
        let state = seed;
        return (0, mergeInternals_js_1.mergeInternals)(source, subscriber, (value, index) => accumulator(state, value, index), concurrent, value => {
          state = value;
        }, false, void 0, () => state = null);
      });
    }
    exports2.mergeScan = mergeScan;
  }
});
var require_mergeWith = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/mergeWith.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.mergeWith = void 0;
    var Observable_js_1 = require_Observable();
    var mergeAll_js_1 = require_mergeAll();
    function mergeWith(...otherSources) {
      return source => new Observable_js_1.Observable(subscriber => {
        (0, mergeAll_js_1.mergeAll)()((0, Observable_js_1.from)([source, ...otherSources])).subscribe(subscriber);
      });
    }
    exports2.mergeWith = mergeWith;
  }
});
var require_min = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/min.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.min = void 0;
    var reduce_js_1 = require_reduce();
    var Observable_js_1 = require_Observable();
    function min(comparer) {
      return (0, reduce_js_1.reduce)((0, Observable_js_1.isFunction)(comparer) ? (x, y) => comparer(x, y) < 0 ? x : y : (x, y) => x < y ? x : y);
    }
    exports2.min = min;
  }
});
var require_onErrorResumeNextWith = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/onErrorResumeNextWith.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.onErrorResumeNextWith = void 0;
    var argsOrArgArray_js_1 = require_argsOrArgArray();
    var onErrorResumeNext_js_1 = require_onErrorResumeNext();
    function onErrorResumeNextWith(...sources) {
      const nextSources = (0, argsOrArgArray_js_1.argsOrArgArray)(sources);
      return source => (0, onErrorResumeNext_js_1.onErrorResumeNext)(source, ...nextSources);
    }
    exports2.onErrorResumeNextWith = onErrorResumeNextWith;
  }
});
var require_pairwise = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/pairwise.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.pairwise = void 0;
    var Observable_js_1 = require_Observable();
    function pairwise() {
      return source => new Observable_js_1.Observable(destination => {
        let prev;
        let hasPrev = false;
        source.subscribe((0, Observable_js_1.operate)({
          destination,
          next: value => {
            const p2 = prev;
            prev = value;
            hasPrev && destination.next([p2, value]);
            hasPrev = true;
          }
        }));
      });
    }
    exports2.pairwise = pairwise;
  }
});
var require_raceWith = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/raceWith.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.raceWith = void 0;
    var race_js_1 = require_race();
    var Observable_js_1 = require_Observable();
    var identity_js_1 = require_identity();
    function raceWith(...otherSources) {
      return !otherSources.length ? identity_js_1.identity : source => new Observable_js_1.Observable(subscriber => {
        (0, race_js_1.raceInit)([source, ...otherSources])(subscriber);
      });
    }
    exports2.raceWith = raceWith;
  }
});
var require_repeat = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/repeat.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.repeat = void 0;
    var Observable_js_1 = require_Observable();
    var empty_js_1 = require_empty();
    var timer_js_1 = require_timer();
    function repeat(countOrConfig) {
      let count2 = Infinity;
      let delay3;
      if (countOrConfig != null) {
        if (typeof countOrConfig === "object") {
          ({
            count: count2 = Infinity,
            delay: delay3
          } = countOrConfig);
        } else {
          count2 = countOrConfig;
        }
      }
      return count2 <= 0 ? () => empty_js_1.EMPTY : source => new Observable_js_1.Observable(destination => {
        let soFar = 0;
        let sourceSub;
        const resubscribe = () => {
          sourceSub?.unsubscribe();
          sourceSub = null;
          if (delay3 != null) {
            const notifier = typeof delay3 === "number" ? (0, timer_js_1.timer)(delay3) : (0, Observable_js_1.from)(delay3(soFar));
            const notifierSubscriber = (0, Observable_js_1.operate)({
              destination,
              next: () => {
                notifierSubscriber.unsubscribe();
                subscribeToSource();
              }
            });
            notifier.subscribe(notifierSubscriber);
          } else {
            subscribeToSource();
          }
        };
        const subscribeToSource = () => {
          let syncUnsub = false;
          sourceSub = source.subscribe((0, Observable_js_1.operate)({
            destination,
            complete: () => {
              if (++soFar < count2) {
                if (sourceSub) {
                  resubscribe();
                } else {
                  syncUnsub = true;
                }
              } else {
                destination.complete();
              }
            }
          }));
          if (syncUnsub) {
            resubscribe();
          }
        };
        subscribeToSource();
      });
    }
    exports2.repeat = repeat;
  }
});
var require_repeatWhen = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/repeatWhen.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.repeatWhen = void 0;
    var Observable_js_1 = require_Observable();
    var Subject_js_1 = require_Subject();
    function repeatWhen(notifier) {
      return source => new Observable_js_1.Observable(destination => {
        let innerSub;
        let syncResub = false;
        let completions$;
        let isNotifierComplete = false;
        let isMainComplete = false;
        const checkComplete = () => isMainComplete && isNotifierComplete && (destination.complete(), true);
        const getCompletionSubject = () => {
          if (!completions$) {
            completions$ = new Subject_js_1.Subject();
            (0, Observable_js_1.from)(notifier(completions$)).subscribe((0, Observable_js_1.operate)({
              destination,
              next: () => {
                if (innerSub) {
                  subscribeForRepeatWhen();
                } else {
                  syncResub = true;
                }
              },
              complete: () => {
                isNotifierComplete = true;
                checkComplete();
              }
            }));
          }
          return completions$;
        };
        const subscribeForRepeatWhen = () => {
          isMainComplete = false;
          innerSub = source.subscribe((0, Observable_js_1.operate)({
            destination,
            complete: () => {
              isMainComplete = true;
              !checkComplete() && getCompletionSubject().next();
            }
          }));
          if (syncResub) {
            innerSub.unsubscribe();
            innerSub = null;
            syncResub = false;
            subscribeForRepeatWhen();
          }
        };
        subscribeForRepeatWhen();
      });
    }
    exports2.repeatWhen = repeatWhen;
  }
});
var require_retry = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/retry.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.retry = void 0;
    var Observable_js_1 = require_Observable();
    var identity_js_1 = require_identity();
    var timer_js_1 = require_timer();
    function retry2(configOrCount = Infinity) {
      let config2;
      if (configOrCount && typeof configOrCount === "object") {
        config2 = configOrCount;
      } else {
        config2 = {
          count: configOrCount
        };
      }
      const {
        count: count2 = Infinity,
        delay: delay3,
        resetOnSuccess = false
      } = config2;
      return count2 <= 0 ? identity_js_1.identity : source => new Observable_js_1.Observable(destination => {
        let soFar = 0;
        let innerSub;
        const subscribeForRetry = () => {
          let syncUnsub = false;
          innerSub = source.subscribe((0, Observable_js_1.operate)({
            destination,
            next: value => {
              if (resetOnSuccess) {
                soFar = 0;
              }
              destination.next(value);
            },
            error: err => {
              if (soFar++ < count2) {
                const resub = () => {
                  if (innerSub) {
                    innerSub.unsubscribe();
                    innerSub = null;
                    subscribeForRetry();
                  } else {
                    syncUnsub = true;
                  }
                };
                if (delay3 != null) {
                  const notifier = typeof delay3 === "number" ? (0, timer_js_1.timer)(delay3) : (0, Observable_js_1.from)(delay3(err, soFar));
                  const notifierSubscriber = (0, Observable_js_1.operate)({
                    destination,
                    next: () => {
                      notifierSubscriber.unsubscribe();
                      resub();
                    },
                    complete: () => {
                      destination.complete();
                    }
                  });
                  notifier.subscribe(notifierSubscriber);
                } else {
                  resub();
                }
              } else {
                destination.error(err);
              }
            }
          }));
          if (syncUnsub) {
            innerSub.unsubscribe();
            innerSub = null;
            subscribeForRetry();
          }
        };
        subscribeForRetry();
      });
    }
    exports2.retry = retry2;
  }
});
var require_retryWhen = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/retryWhen.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.retryWhen = void 0;
    var Observable_js_1 = require_Observable();
    var Subject_js_1 = require_Subject();
    function retryWhen(notifier) {
      return source => new Observable_js_1.Observable(destination => {
        let innerSub;
        let syncResub = false;
        let errors$;
        const subscribeForRetryWhen = () => {
          innerSub = source.subscribe((0, Observable_js_1.operate)({
            destination,
            error: err => {
              if (!errors$) {
                errors$ = new Subject_js_1.Subject();
                (0, Observable_js_1.from)(notifier(errors$)).subscribe((0, Observable_js_1.operate)({
                  destination,
                  next: () => innerSub ? subscribeForRetryWhen() : syncResub = true
                }));
              }
              if (errors$) {
                errors$.next(err);
              }
            }
          }));
          if (syncResub) {
            innerSub.unsubscribe();
            innerSub = null;
            syncResub = false;
            subscribeForRetryWhen();
          }
        };
        subscribeForRetryWhen();
      });
    }
    exports2.retryWhen = retryWhen;
  }
});
var require_sample = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/sample.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.sample = void 0;
    var Observable_js_1 = require_Observable();
    var noop_js_1 = require_noop();
    function sample(notifier) {
      return source => new Observable_js_1.Observable(destination => {
        let hasValue = false;
        let lastValue = null;
        source.subscribe((0, Observable_js_1.operate)({
          destination,
          next: value => {
            hasValue = true;
            lastValue = value;
          }
        }));
        (0, Observable_js_1.from)(notifier).subscribe((0, Observable_js_1.operate)({
          destination,
          next: () => {
            if (hasValue) {
              hasValue = false;
              const value = lastValue;
              lastValue = null;
              destination.next(value);
            }
          },
          complete: noop_js_1.noop
        }));
      });
    }
    exports2.sample = sample;
  }
});
var require_sampleTime = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/sampleTime.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.sampleTime = void 0;
    var async_js_1 = require_async();
    var sample_js_1 = require_sample();
    var interval_js_1 = require_interval();
    function sampleTime(period, scheduler = async_js_1.asyncScheduler) {
      return (0, sample_js_1.sample)((0, interval_js_1.interval)(period, scheduler));
    }
    exports2.sampleTime = sampleTime;
  }
});
var require_scan = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/scan.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.scan = void 0;
    var Observable_js_1 = require_Observable();
    var scanInternals_js_1 = require_scanInternals();
    function scan2(accumulator, seed) {
      const hasSeed = arguments.length >= 2;
      return source => new Observable_js_1.Observable(subscriber => (0, scanInternals_js_1.scanInternals)(accumulator, seed, hasSeed, true, false, source, subscriber));
    }
    exports2.scan = scan2;
  }
});
var require_sequenceEqual = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/sequenceEqual.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.sequenceEqual = void 0;
    var Observable_js_1 = require_Observable();
    function sequenceEqual(compareTo, comparator = (a, b2) => a === b2) {
      return source => new Observable_js_1.Observable(destination => {
        const aState = createState();
        const bState = createState();
        const emit2 = isEqual2 => {
          destination.next(isEqual2);
          destination.complete();
        };
        const createSubscriber = (selfState, otherState) => {
          const sequenceEqualSubscriber = (0, Observable_js_1.operate)({
            destination,
            next: a => {
              const {
                buffer,
                complete
              } = otherState;
              if (buffer.length === 0) {
                complete ? emit2(false) : selfState.buffer.push(a);
              } else {
                !comparator(a, buffer.shift()) && emit2(false);
              }
            },
            complete: () => {
              selfState.complete = true;
              const {
                complete,
                buffer
              } = otherState;
              complete && emit2(buffer.length === 0);
              sequenceEqualSubscriber?.unsubscribe();
            }
          });
          return sequenceEqualSubscriber;
        };
        source.subscribe(createSubscriber(aState, bState));
        (0, Observable_js_1.from)(compareTo).subscribe(createSubscriber(bState, aState));
      });
    }
    exports2.sequenceEqual = sequenceEqual;
    function createState() {
      return {
        buffer: [],
        complete: false
      };
    }
  }
});
var require_share = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/share.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.share = void 0;
    var Observable_js_1 = require_Observable();
    var Subject_js_1 = require_Subject();
    function share2(options2 = {}) {
      const {
        connector = () => new Subject_js_1.Subject(),
        resetOnError = true,
        resetOnComplete = true,
        resetOnRefCountZero = true
      } = options2;
      return source => {
        let connection;
        let resetConnection;
        let subject;
        let refCount = 0;
        let hasCompleted = false;
        let hasErrored = false;
        const cancelReset = () => {
          resetConnection?.unsubscribe();
          resetConnection = void 0;
        };
        const reset = () => {
          cancelReset();
          connection = subject = void 0;
          hasCompleted = hasErrored = false;
        };
        const resetAndUnsubscribe = () => {
          const conn = connection;
          reset();
          conn?.unsubscribe();
        };
        return new Observable_js_1.Observable(subscriber => {
          refCount++;
          if (!hasErrored && !hasCompleted) {
            cancelReset();
          }
          const dest = subject = subject ?? connector();
          subscriber.add(() => {
            refCount--;
            if (refCount === 0 && !hasErrored && !hasCompleted) {
              resetConnection = handleReset(resetAndUnsubscribe, resetOnRefCountZero);
            }
          });
          dest.subscribe(subscriber);
          if (!connection && refCount > 0) {
            connection = new Observable_js_1.Subscriber({
              next: value => dest.next(value),
              error: err => {
                hasErrored = true;
                cancelReset();
                resetConnection = handleReset(reset, resetOnError, err);
                dest.error(err);
              },
              complete: () => {
                hasCompleted = true;
                cancelReset();
                resetConnection = handleReset(reset, resetOnComplete);
                dest.complete();
              }
            });
            (0, Observable_js_1.from)(source).subscribe(connection);
          }
        });
      };
    }
    exports2.share = share2;
    function handleReset(reset, on, ...args) {
      if (on === true) {
        reset();
        return;
      }
      if (on === false) {
        return;
      }
      const onSubscriber = new Observable_js_1.Subscriber({
        next: () => {
          onSubscriber.unsubscribe();
          reset();
        }
      });
      return (0, Observable_js_1.from)(on(...args)).subscribe(onSubscriber);
    }
  }
});