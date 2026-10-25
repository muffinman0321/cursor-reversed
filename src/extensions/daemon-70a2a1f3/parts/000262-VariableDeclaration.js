var require_shareReplay = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/shareReplay.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.shareReplay = void 0;
    var ReplaySubject_js_1 = require_ReplaySubject();
    var share_js_1 = require_share();
    function shareReplay(configOrBufferSize, windowTime, scheduler) {
      let bufferSize;
      let refCount = false;
      if (configOrBufferSize && typeof configOrBufferSize === "object") {
        ({
          bufferSize = Infinity,
          windowTime = Infinity,
          refCount = false,
          scheduler
        } = configOrBufferSize);
      } else {
        bufferSize = configOrBufferSize ?? Infinity;
      }
      return (0, share_js_1.share)({
        connector: () => new ReplaySubject_js_1.ReplaySubject(bufferSize, windowTime, scheduler),
        resetOnError: true,
        resetOnComplete: false,
        resetOnRefCountZero: refCount
      });
    }
    exports2.shareReplay = shareReplay;
  }
});
var require_single = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/single.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.single = void 0;
    var Observable_js_1 = require_Observable();
    var EmptyError_js_1 = require_EmptyError();
    var SequenceError_js_1 = require_SequenceError();
    var NotFoundError_js_1 = require_NotFoundError();
    function single(predicate) {
      return source => new Observable_js_1.Observable(destination => {
        let hasValue = false;
        let singleValue;
        let seenValue = false;
        let index = 0;
        source.subscribe((0, Observable_js_1.operate)({
          destination,
          next: value => {
            seenValue = true;
            if (!predicate || predicate(value, index++, source)) {
              hasValue && destination.error(new SequenceError_js_1.SequenceError("Too many matching values"));
              hasValue = true;
              singleValue = value;
            }
          },
          complete: () => {
            if (hasValue) {
              destination.next(singleValue);
              destination.complete();
            } else {
              destination.error(seenValue ? new NotFoundError_js_1.NotFoundError("No matching values") : new EmptyError_js_1.EmptyError());
            }
          }
        }));
      });
    }
    exports2.single = single;
  }
});
var require_skip = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/skip.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.skip = void 0;
    var filter_js_1 = require_filter();
    function skip(count2) {
      return (0, filter_js_1.filter)((_2, index) => count2 <= index);
    }
    exports2.skip = skip;
  }
});
var require_skipLast = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/skipLast.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.skipLast = void 0;
    var identity_js_1 = require_identity();
    var Observable_js_1 = require_Observable();
    function skipLast(skipCount) {
      return skipCount <= 0 ? identity_js_1.identity : source => new Observable_js_1.Observable(destination => {
        let ring = new Array(skipCount);
        let seen = 0;
        source.subscribe((0, Observable_js_1.operate)({
          destination,
          next: value => {
            const valueIndex = seen++;
            if (valueIndex < skipCount) {
              ring[valueIndex] = value;
            } else {
              const index = valueIndex % skipCount;
              const oldValue = ring[index];
              ring[index] = value;
              destination.next(oldValue);
            }
          }
        }));
        return () => {
          ring = null;
        };
      });
    }
    exports2.skipLast = skipLast;
  }
});
var require_skipUntil = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/skipUntil.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.skipUntil = void 0;
    var Observable_js_1 = require_Observable();
    var noop_js_1 = require_noop();
    function skipUntil(notifier) {
      return source => new Observable_js_1.Observable(destination => {
        let taking = false;
        const skipSubscriber = (0, Observable_js_1.operate)({
          destination,
          next: () => {
            skipSubscriber?.unsubscribe();
            taking = true;
          },
          complete: noop_js_1.noop
        });
        (0, Observable_js_1.from)(notifier).subscribe(skipSubscriber);
        source.subscribe((0, Observable_js_1.operate)({
          destination,
          next: value => taking && destination.next(value)
        }));
      });
    }
    exports2.skipUntil = skipUntil;
  }
});
var require_skipWhile = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/skipWhile.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.skipWhile = void 0;
    var Observable_js_1 = require_Observable();
    function skipWhile(predicate) {
      return source => new Observable_js_1.Observable(destination => {
        let taking = false;
        let index = 0;
        source.subscribe((0, Observable_js_1.operate)({
          destination,
          next: value => (taking || (taking = !predicate(value, index++))) && destination.next(value)
        }));
      });
    }
    exports2.skipWhile = skipWhile;
  }
});
var require_startWith = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/startWith.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.startWith = void 0;
    var Observable_js_1 = require_Observable();
    function startWith(...values) {
      return source => new Observable_js_1.Observable(destination => {
        (0, Observable_js_1.subscribeToArray)(values, (0, Observable_js_1.operate)({
          destination,
          complete: () => source.subscribe(destination)
        }));
      });
    }
    exports2.startWith = startWith;
  }
});
var require_switchMap = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/switchMap.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.switchMap = void 0;
    var Observable_js_1 = require_Observable();
    function switchMap(project2) {
      return source => new Observable_js_1.Observable(destination => {
        let innerSubscriber = null;
        let index = 0;
        let isComplete = false;
        const checkComplete = () => isComplete && !innerSubscriber && destination.complete();
        source.subscribe((0, Observable_js_1.operate)({
          destination,
          next: value => {
            innerSubscriber?.unsubscribe();
            const outerIndex = index++;
            (0, Observable_js_1.from)(project2(value, outerIndex)).subscribe(innerSubscriber = (0, Observable_js_1.operate)({
              destination,
              complete: () => {
                innerSubscriber = null;
                checkComplete();
              }
            }));
          },
          complete: () => {
            isComplete = true;
            checkComplete();
          }
        }));
      });
    }
    exports2.switchMap = switchMap;
  }
});
var require_switchAll = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/switchAll.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.switchAll = void 0;
    var switchMap_js_1 = require_switchMap();
    var identity_js_1 = require_identity();
    function switchAll() {
      return (0, switchMap_js_1.switchMap)(identity_js_1.identity);
    }
    exports2.switchAll = switchAll;
  }
});
var require_switchMapTo = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/switchMapTo.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.switchMapTo = void 0;
    var switchMap_js_1 = require_switchMap();
    function switchMapTo(innerObservable) {
      return (0, switchMap_js_1.switchMap)(() => innerObservable);
    }
    exports2.switchMapTo = switchMapTo;
  }
});
var require_switchScan = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/switchScan.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.switchScan = void 0;
    var switchMap_js_1 = require_switchMap();
    var Observable_js_1 = require_Observable();
    function switchScan(accumulator, seed) {
      return source => new Observable_js_1.Observable(destination => {
        let state = seed;
        (0, switchMap_js_1.switchMap)((value, index) => accumulator(state, value, index))(source).subscribe((0, Observable_js_1.operate)({
          destination,
          next: innerValue => {
            state = innerValue;
            destination.next(innerValue);
          }
        }));
        return () => {
          state = null;
        };
      });
    }
    exports2.switchScan = switchScan;
  }
});
var require_takeLast = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/takeLast.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.takeLast = void 0;
    var empty_js_1 = require_empty();
    var Observable_js_1 = require_Observable();
    function takeLast(count2) {
      return count2 <= 0 ? () => empty_js_1.EMPTY : source => new Observable_js_1.Observable(destination => {
        let ring = new Array(count2);
        let counter = 0;
        source.subscribe((0, Observable_js_1.operate)({
          destination,
          next: value => {
            ring[counter++ % count2] = value;
          },
          complete: () => {
            const start = count2 <= counter ? counter : 0;
            const total = Math.min(count2, counter);
            for (let n = 0; n < total; n++) {
              destination.next(ring[(start + n) % count2]);
            }
            destination.complete();
          },
          finalize: () => {
            ring = null;
          }
        }));
      });
    }
    exports2.takeLast = takeLast;
  }
});
var require_takeUntil = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/takeUntil.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.takeUntil = void 0;
    var Observable_js_1 = require_Observable();
    var noop_js_1 = require_noop();
    function takeUntil(notifier) {
      return source => new Observable_js_1.Observable(destination => {
        (0, Observable_js_1.from)(notifier).subscribe((0, Observable_js_1.operate)({
          destination,
          next: () => destination.complete(),
          complete: noop_js_1.noop
        }));
        !destination.closed && source.subscribe(destination);
      });
    }
    exports2.takeUntil = takeUntil;
  }
});
var require_takeWhile = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/takeWhile.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.takeWhile = void 0;
    var Observable_js_1 = require_Observable();
    function takeWhile(predicate, inclusive = false) {
      return source => new Observable_js_1.Observable(destination => {
        let index = 0;
        const operatorSubscriber = (0, Observable_js_1.operate)({
          destination,
          next: value => {
            if (predicate(value, index++)) {
              destination.next(value);
            } else {
              operatorSubscriber.unsubscribe();
              if (inclusive) {
                destination.next(value);
              }
              destination.complete();
            }
          }
        });
        source.subscribe(operatorSubscriber);
      });
    }
    exports2.takeWhile = takeWhile;
  }
});
var require_tap = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/tap.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.tap = void 0;
    var Observable_js_1 = require_Observable();
    var identity_js_1 = require_identity();
    function tap(observerOrNext) {
      const tapObserver = (0, Observable_js_1.isFunction)(observerOrNext) ? {
        next: observerOrNext
      } : observerOrNext;
      return tapObserver ? source => new Observable_js_1.Observable(destination => {
        tapObserver.subscribe?.();
        let isUnsub = true;
        source.subscribe((0, Observable_js_1.operate)({
          destination,
          next: value => {
            tapObserver.next?.(value);
            destination.next(value);
          },
          error: err => {
            isUnsub = false;
            tapObserver.error?.(err);
            destination.error(err);
          },
          complete: () => {
            isUnsub = false;
            tapObserver.complete?.();
            destination.complete();
          },
          finalize: () => {
            if (isUnsub) {
              tapObserver.unsubscribe?.();
            }
            tapObserver.finalize?.();
          }
        }));
      }) : identity_js_1.identity;
    }
    exports2.tap = tap;
  }
});
var require_throttle = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/throttle.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.throttle = void 0;
    var Observable_js_1 = require_Observable();
    function throttle(durationSelector, config2) {
      return source => new Observable_js_1.Observable(destination => {
        const {
          leading = true,
          trailing = false
        } = config2 ?? {};
        let hasValue = false;
        let sendValue = null;
        let throttled = null;
        let isComplete = false;
        const endThrottling = () => {
          throttled?.unsubscribe();
          throttled = null;
          if (trailing) {
            send();
            isComplete && destination.complete();
          }
        };
        const cleanupThrottling = () => {
          throttled = null;
          isComplete && destination.complete();
        };
        const startThrottle = value => throttled = (0, Observable_js_1.from)(durationSelector(value)).subscribe((0, Observable_js_1.operate)({
          destination,
          next: endThrottling,
          complete: cleanupThrottling
        }));
        const send = () => {
          if (hasValue) {
            hasValue = false;
            const value = sendValue;
            sendValue = null;
            destination.next(value);
            !isComplete && startThrottle(value);
          }
        };
        source.subscribe((0, Observable_js_1.operate)({
          destination,
          next: value => {
            hasValue = true;
            sendValue = value;
            !(throttled && !throttled.closed) && (leading ? send() : startThrottle(value));
          },
          complete: () => {
            isComplete = true;
            !(trailing && hasValue && throttled && !throttled.closed) && destination.complete();
          }
        }));
      });
    }
    exports2.throttle = throttle;
  }
});
var require_throttleTime = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/throttleTime.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.throttleTime = void 0;
    var async_js_1 = require_async();
    var throttle_js_1 = require_throttle();
    var timer_js_1 = require_timer();
    function throttleTime(duration3, scheduler = async_js_1.asyncScheduler, config2) {
      const duration$ = (0, timer_js_1.timer)(duration3, scheduler);
      return (0, throttle_js_1.throttle)(() => duration$, config2);
    }
    exports2.throttleTime = throttleTime;
  }
});
var require_throwIfEmpty = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/throwIfEmpty.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.throwIfEmpty = void 0;
    var EmptyError_js_1 = require_EmptyError();
    var Observable_js_1 = require_Observable();
    function throwIfEmpty(errorFactory = defaultErrorFactory) {
      return source => new Observable_js_1.Observable(destination => {
        let hasValue = false;
        source.subscribe((0, Observable_js_1.operate)({
          destination,
          next: value => {
            hasValue = true;
            destination.next(value);
          },
          complete: () => hasValue ? destination.complete() : destination.error(errorFactory())
        }));
      });
    }
    exports2.throwIfEmpty = throwIfEmpty;
    function defaultErrorFactory() {
      return new EmptyError_js_1.EmptyError();
    }
  }
});
var require_timeInterval = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/timeInterval.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.TimeInterval = exports2.timeInterval = void 0;
    var async_js_1 = require_async();
    var Observable_js_1 = require_Observable();
    function timeInterval(scheduler = async_js_1.asyncScheduler) {
      return source => new Observable_js_1.Observable(destination => {
        let last = scheduler.now();
        source.subscribe((0, Observable_js_1.operate)({
          destination,
          next: value => {
            const now2 = scheduler.now();
            const interval = now2 - last;
            last = now2;
            destination.next(new TimeInterval(value, interval));
          }
        }));
      });
    }
    exports2.timeInterval = timeInterval;
    var TimeInterval = class {
      value;
      interval;
      constructor(value, interval) {
        this.value = value;
        this.interval = interval;
      }
    };
    exports2.TimeInterval = TimeInterval;
  }
});
var require_timeoutWith = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/timeoutWith.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.timeoutWith = void 0;
    var async_js_1 = require_async();
    var isDate_js_1 = require_isDate();
    var timeout_js_1 = require_timeout();
    function timeoutWith(due, withObservable, scheduler) {
      let first;
      let each;
      let _with;
      scheduler = scheduler ?? async_js_1.asyncScheduler;
      if ((0, isDate_js_1.isValidDate)(due)) {
        first = due;
      } else if (typeof due === "number") {
        each = due;
      }
      if (withObservable) {
        _with = () => withObservable;
      } else {
        throw new TypeError("No observable provided to switch to");
      }
      if (first == null && each == null) {
        throw new TypeError("No timeout provided.");
      }
      return (0, timeout_js_1.timeout)({
        first,
        each,
        scheduler,
        with: _with
      });
    }
    exports2.timeoutWith = timeoutWith;
  }
});
var require_timestamp = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/timestamp.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.timestamp = void 0;
    var dateTimestampProvider_js_1 = require_dateTimestampProvider();
    var map_js_1 = require_map();
    function timestamp2(timestampProvider = dateTimestampProvider_js_1.dateTimestampProvider) {
      return (0, map_js_1.map)(value => ({
        value,
        timestamp: timestampProvider.now()
      }));
    }
    exports2.timestamp = timestamp2;
  }
});
var require_window = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/window.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.window = void 0;
    var Observable_js_1 = require_Observable();
    var Subject_js_1 = require_Subject();
    var noop_js_1 = require_noop();
    function window2(windowBoundaries) {
      return source => new Observable_js_1.Observable(destination => {
        let windowSubject = new Subject_js_1.Subject();
        destination.next(windowSubject.asObservable());
        const errorHandler = err => {
          windowSubject.error(err);
          destination.error(err);
        };
        source.subscribe((0, Observable_js_1.operate)({
          destination,
          next: value => windowSubject?.next(value),
          complete: () => {
            windowSubject.complete();
            destination.complete();
          },
          error: errorHandler
        }));
        (0, Observable_js_1.from)(windowBoundaries).subscribe((0, Observable_js_1.operate)({
          destination,
          next: () => {
            windowSubject.complete();
            destination.next(windowSubject = new Subject_js_1.Subject());
          },
          complete: noop_js_1.noop,
          error: errorHandler
        }));
        return () => {
          windowSubject?.unsubscribe();
          windowSubject = null;
        };
      });
    }
    exports2.window = window2;
  }
});
var require_windowCount = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/windowCount.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.windowCount = void 0;
    var Observable_js_1 = require_Observable();
    var Subject_js_1 = require_Subject();
    function windowCount(windowSize, startWindowEvery = 0) {
      const startEvery = startWindowEvery > 0 ? startWindowEvery : windowSize;
      return source => new Observable_js_1.Observable(destination => {
        let windows = [new Subject_js_1.Subject()];
        let starts = [];
        let count2 = 0;
        destination.next(windows[0].asObservable());
        source.subscribe((0, Observable_js_1.operate)({
          destination,
          next: value => {
            for (const window2 of windows) {
              window2.next(value);
            }
            const c = count2 - windowSize + 1;
            if (c >= 0 && c % startEvery === 0) {
              windows.shift().complete();
            }
            if (++count2 % startEvery === 0) {
              const window2 = new Subject_js_1.Subject();
              windows.push(window2);
              destination.next(window2.asObservable());
            }
          },
          error: err => {
            while (windows.length > 0) {
              windows.shift().error(err);
            }
            destination.error(err);
          },
          complete: () => {
            while (windows.length > 0) {
              windows.shift().complete();
            }
            destination.complete();
          },
          finalize: () => {
            starts = null;
            windows = null;
          }
        }));
      });
    }
    exports2.windowCount = windowCount;
  }
});
var require_windowTime = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/windowTime.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.windowTime = void 0;
    var Subject_js_1 = require_Subject();
    var async_js_1 = require_async();
    var Observable_js_1 = require_Observable();
    var arrRemove_js_1 = require_arrRemove();
    var args_js_1 = require_args();
    var executeSchedule_js_1 = require_executeSchedule();
    function windowTime(windowTimeSpan, ...otherArgs) {
      const scheduler = (0, args_js_1.popScheduler)(otherArgs) ?? async_js_1.asyncScheduler;
      const windowCreationInterval = otherArgs[0] ?? null;
      const maxWindowSize = otherArgs[1] || Infinity;
      return source => new Observable_js_1.Observable(destination => {
        let windowRecords = [];
        let restartOnClose = false;
        const closeWindow = record3 => {
          const {
            window: window2,
            subs
          } = record3;
          window2.complete();
          subs.unsubscribe();
          (0, arrRemove_js_1.arrRemove)(windowRecords, record3);
          restartOnClose && startWindow();
        };
        const startWindow = () => {
          if (windowRecords) {
            const subs = new Observable_js_1.Subscription();
            destination.add(subs);
            const window2 = new Subject_js_1.Subject();
            const record3 = {
              window: window2,
              subs,
              seen: 0
            };
            windowRecords.push(record3);
            destination.next(window2.asObservable());
            (0, executeSchedule_js_1.executeSchedule)(subs, scheduler, () => closeWindow(record3), windowTimeSpan);
          }
        };
        if (windowCreationInterval !== null && windowCreationInterval >= 0) {
          (0, executeSchedule_js_1.executeSchedule)(destination, scheduler, startWindow, windowCreationInterval, true);
        } else {
          restartOnClose = true;
        }
        startWindow();
        const loop = cb => windowRecords.slice().forEach(cb);
        const terminate = cb => {
          loop(({
            window: window2
          }) => cb(window2));
          cb(destination);
          destination.unsubscribe();
        };
        source.subscribe((0, Observable_js_1.operate)({
          destination,
          next: value => {
            loop(record3 => {
              record3.window.next(value);
              maxWindowSize <= ++record3.seen && closeWindow(record3);
            });
          },
          error: err => terminate(consumer => consumer.error(err)),
          complete: () => terminate(consumer => consumer.complete())
        }));
        return () => {
          windowRecords = null;
        };
      });
    }
    exports2.windowTime = windowTime;
  }
});
var require_windowToggle = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/windowToggle.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.windowToggle = void 0;
    var Observable_js_1 = require_Observable();
    var Subject_js_1 = require_Subject();
    var noop_js_1 = require_noop();
    var arrRemove_js_1 = require_arrRemove();
    function windowToggle(openings, closingSelector) {
      return source => new Observable_js_1.Observable(destination => {
        const windows = [];
        const handleError = err => {
          while (0 < windows.length) {
            windows.shift().error(err);
          }
          destination.error(err);
        };
        (0, Observable_js_1.from)(openings).subscribe((0, Observable_js_1.operate)({
          destination,
          next: openValue => {
            const window2 = new Subject_js_1.Subject();
            windows.push(window2);
            const closingSubscription = new Observable_js_1.Subscription();
            const closeWindow = () => {
              (0, arrRemove_js_1.arrRemove)(windows, window2);
              window2.complete();
              closingSubscription.unsubscribe();
            };
            let closingNotifier;
            try {
              closingNotifier = (0, Observable_js_1.from)(closingSelector(openValue));
            } catch (err) {
              handleError(err);
              return;
            }
            destination.next(window2);
            closingSubscription.add(closingNotifier.subscribe((0, Observable_js_1.operate)({
              destination,
              next: closeWindow,
              error: handleError,
              complete: noop_js_1.noop
            })));
          },
          complete: noop_js_1.noop
        }));
        source.subscribe((0, Observable_js_1.operate)({
          destination,
          next: value => {
            const windowsCopy = windows.slice();
            for (const window2 of windowsCopy) {
              window2.next(value);
            }
          },
          error: handleError,
          complete: () => {
            while (0 < windows.length) {
              windows.shift().complete();
            }
            destination.complete();
          },
          finalize: () => {
            while (0 < windows.length) {
              windows.shift().unsubscribe();
            }
          }
        }));
      });
    }
    exports2.windowToggle = windowToggle;
  }
});
var require_windowWhen = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/windowWhen.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.windowWhen = void 0;
    var Observable_js_1 = require_Observable();
    var Subject_js_1 = require_Subject();
    var noop_js_1 = require_noop();
    function windowWhen(closingSelector) {
      return source => new Observable_js_1.Observable(destination => {
        let window2;
        let closingSubscriber;
        const handleError = err => {
          window2.error(err);
          destination.error(err);
        };
        const openWindow = () => {
          closingSubscriber?.unsubscribe();
          window2?.complete();
          window2 = new Subject_js_1.Subject();
          destination.next(window2.asObservable());
          let closingNotifier;
          try {
            closingNotifier = (0, Observable_js_1.from)(closingSelector());
          } catch (err) {
            handleError(err);
            return;
          }
          closingNotifier.subscribe(closingSubscriber = (0, Observable_js_1.operate)({
            destination,
            next: openWindow,
            error: handleError,
            complete: noop_js_1.noop
          }));
        };
        openWindow();
        source.subscribe((0, Observable_js_1.operate)({
          destination,
          next: value => window2.next(value),
          error: handleError,
          complete: () => {
            window2.complete();
            destination.complete();
          },
          finalize: () => {
            closingSubscriber?.unsubscribe();
            window2 = null;
          }
        }));
      });
    }
    exports2.windowWhen = windowWhen;
  }
});
var require_withLatestFrom = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/withLatestFrom.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.withLatestFrom = void 0;
    var Observable_js_1 = require_Observable();
    var identity_js_1 = require_identity();
    var noop_js_1 = require_noop();
    var args_js_1 = require_args();
    function withLatestFrom(...inputs) {
      const project2 = (0, args_js_1.popResultSelector)(inputs);
      return source => new Observable_js_1.Observable(destination => {
        const len = inputs.length;
        const otherValues = new Array(len);
        let hasValue = inputs.map(() => false);
        let ready2 = false;
        for (let i = 0; i < len; i++) {
          (0, Observable_js_1.from)(inputs[i]).subscribe((0, Observable_js_1.operate)({
            destination,
            next: value => {
              otherValues[i] = value;
              if (!ready2 && !hasValue[i]) {
                hasValue[i] = true;
                (ready2 = hasValue.every(identity_js_1.identity)) && (hasValue = null);
              }
            },
            complete: noop_js_1.noop
          }));
        }
        source.subscribe((0, Observable_js_1.operate)({
          destination,
          next: value => {
            if (ready2) {
              const values = [value, ...otherValues];
              destination.next(project2 ? project2(...values) : values);
            }
          }
        }));
      });
    }
    exports2.withLatestFrom = withLatestFrom;
  }
});
var require_zipAll = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/zipAll.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.zipAll = void 0;
    var zip_js_1 = require_zip();
    var joinAllInternals_js_1 = require_joinAllInternals();
    function zipAll(project2) {
      return (0, joinAllInternals_js_1.joinAllInternals)(zip_js_1.zip, project2);
    }
    exports2.zipAll = zipAll;
  }
});
var require_zipWith = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/zipWith.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.zipWith = void 0;
    var Observable_js_1 = require_Observable();
    var zip_js_1 = require_zip();
    function zipWith(...otherInputs) {
      return source => new Observable_js_1.Observable(subscriber => {
        (0, zip_js_1.zip)(source, ...otherInputs).subscribe(subscriber);
      });
    }
    exports2.zipWith = zipWith;
  }
});