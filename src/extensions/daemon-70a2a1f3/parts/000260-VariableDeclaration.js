var require_using = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/observable/using.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.using = void 0;
    var Observable_js_1 = require_Observable();
    var empty_js_1 = require_empty();
    function using(resourceFactory, observableFactory) {
      return new Observable_js_1.Observable(subscriber => {
        const resource = resourceFactory();
        const result = observableFactory(resource);
        const source = result ? (0, Observable_js_1.from)(result) : empty_js_1.EMPTY;
        source.subscribe(subscriber);
        return () => {
          if (resource) {
            resource.unsubscribe();
          }
        };
      });
    }
    exports2.using = using;
  }
});
var require_zip = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/observable/zip.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.zip = void 0;
    var Observable_js_1 = require_Observable();
    var argsOrArgArray_js_1 = require_argsOrArgArray();
    var empty_js_1 = require_empty();
    var args_js_1 = require_args();
    function zip(...args) {
      const resultSelector = (0, args_js_1.popResultSelector)(args);
      const sources = (0, argsOrArgArray_js_1.argsOrArgArray)(args);
      return sources.length ? new Observable_js_1.Observable(destination => {
        let buffers = sources.map(() => []);
        let completed = sources.map(() => false);
        destination.add(() => {
          buffers = completed = null;
        });
        for (let sourceIndex = 0; !destination.closed && sourceIndex < sources.length; sourceIndex++) {
          (0, Observable_js_1.from)(sources[sourceIndex]).subscribe((0, Observable_js_1.operate)({
            destination,
            next: value => {
              buffers[sourceIndex].push(value);
              if (buffers.every(buffer => buffer.length)) {
                const result = buffers.map(buffer => buffer.shift());
                destination.next(resultSelector ? resultSelector(...result) : result);
                if (buffers.some((buffer, i) => !buffer.length && completed[i])) {
                  destination.complete();
                }
              }
            },
            complete: () => {
              completed[sourceIndex] = true;
              !buffers[sourceIndex].length && destination.complete();
            }
          }));
        }
        return () => {
          buffers = completed = null;
        };
      }) : empty_js_1.EMPTY;
    }
    exports2.zip = zip;
  }
});
var require_never = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/observable/never.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.NEVER = void 0;
    var Observable_js_1 = require_Observable();
    var noop_js_1 = require_noop();
    exports2.NEVER = new Observable_js_1.Observable(noop_js_1.noop);
  }
});
var require_types = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/types.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
  }
});
var require_audit = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/audit.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.audit = void 0;
    var Observable_js_1 = require_Observable();
    function audit(durationSelector) {
      return source => new Observable_js_1.Observable(destination => {
        let hasValue = false;
        let lastValue = null;
        let durationSubscriber = null;
        let isComplete = false;
        const endDuration = () => {
          durationSubscriber?.unsubscribe();
          durationSubscriber = null;
          if (hasValue) {
            hasValue = false;
            const value = lastValue;
            lastValue = null;
            destination.next(value);
          }
          isComplete && destination.complete();
        };
        const cleanupDuration = () => {
          durationSubscriber = null;
          isComplete && destination.complete();
        };
        source.subscribe((0, Observable_js_1.operate)({
          destination,
          next: value => {
            hasValue = true;
            lastValue = value;
            if (!durationSubscriber) {
              (0, Observable_js_1.from)(durationSelector(value)).subscribe(durationSubscriber = (0, Observable_js_1.operate)({
                destination,
                next: endDuration,
                complete: cleanupDuration
              }));
            }
          },
          complete: () => {
            isComplete = true;
            (!hasValue || !durationSubscriber || durationSubscriber.closed) && destination.complete();
          }
        }));
      });
    }
    exports2.audit = audit;
  }
});
var require_auditTime = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/auditTime.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.auditTime = void 0;
    var async_js_1 = require_async();
    var audit_js_1 = require_audit();
    var timer_js_1 = require_timer();
    function auditTime(duration3, scheduler = async_js_1.asyncScheduler) {
      return (0, audit_js_1.audit)(() => (0, timer_js_1.timer)(duration3, scheduler));
    }
    exports2.auditTime = auditTime;
  }
});
var require_buffer = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/buffer.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.buffer = void 0;
    var Observable_js_1 = require_Observable();
    var noop_js_1 = require_noop();
    function buffer(closingNotifier) {
      return source => new Observable_js_1.Observable(destination => {
        let currentBuffer = [];
        (0, Observable_js_1.from)(closingNotifier).subscribe((0, Observable_js_1.operate)({
          destination,
          next: () => {
            const b2 = currentBuffer;
            currentBuffer = [];
            destination.next(b2);
          },
          complete: noop_js_1.noop
        }));
        source.subscribe((0, Observable_js_1.operate)({
          destination,
          next: value => currentBuffer.push(value),
          complete: () => {
            destination.next(currentBuffer);
            destination.complete();
          }
        }));
        return () => {
          currentBuffer = null;
        };
      });
    }
    exports2.buffer = buffer;
  }
});
var require_bufferCount = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/bufferCount.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.bufferCount = void 0;
    var Observable_js_1 = require_Observable();
    var arrRemove_js_1 = require_arrRemove();
    function bufferCount(bufferSize, startBufferEvery = null) {
      startBufferEvery = startBufferEvery ?? bufferSize;
      return source => new Observable_js_1.Observable(destination => {
        let buffers = [];
        let count2 = 0;
        source.subscribe((0, Observable_js_1.operate)({
          destination,
          next: value => {
            let toEmit = null;
            if (count2++ % startBufferEvery === 0) {
              buffers.push([]);
            }
            for (const buffer of buffers) {
              buffer.push(value);
              if (bufferSize <= buffer.length) {
                toEmit = toEmit ?? [];
                toEmit.push(buffer);
              }
            }
            if (toEmit) {
              for (const buffer of toEmit) {
                (0, arrRemove_js_1.arrRemove)(buffers, buffer);
                destination.next(buffer);
              }
            }
          },
          complete: () => {
            for (const buffer of buffers) {
              destination.next(buffer);
            }
            destination.complete();
          },
          finalize: () => {
            buffers = null;
          }
        }));
      });
    }
    exports2.bufferCount = bufferCount;
  }
});
var require_bufferTime = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/bufferTime.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.bufferTime = void 0;
    var Observable_js_1 = require_Observable();
    var arrRemove_js_1 = require_arrRemove();
    var async_js_1 = require_async();
    var args_js_1 = require_args();
    var executeSchedule_js_1 = require_executeSchedule();
    function bufferTime(bufferTimeSpan, ...otherArgs) {
      const scheduler = (0, args_js_1.popScheduler)(otherArgs) ?? async_js_1.asyncScheduler;
      const bufferCreationInterval = otherArgs[0] ?? null;
      const maxBufferSize = otherArgs[1] || Infinity;
      return source => new Observable_js_1.Observable(destination => {
        let bufferRecords = [];
        let restartOnEmit = false;
        const emit2 = record3 => {
          const {
            buffer,
            subs
          } = record3;
          subs.unsubscribe();
          (0, arrRemove_js_1.arrRemove)(bufferRecords, record3);
          destination.next(buffer);
          restartOnEmit && startBuffer();
        };
        const startBuffer = () => {
          if (bufferRecords) {
            const subs = new Observable_js_1.Subscription();
            destination.add(subs);
            const buffer = [];
            const record3 = {
              buffer,
              subs
            };
            bufferRecords.push(record3);
            (0, executeSchedule_js_1.executeSchedule)(subs, scheduler, () => emit2(record3), bufferTimeSpan);
          }
        };
        if (bufferCreationInterval !== null && bufferCreationInterval >= 0) {
          (0, executeSchedule_js_1.executeSchedule)(destination, scheduler, startBuffer, bufferCreationInterval, true);
        } else {
          restartOnEmit = true;
        }
        startBuffer();
        const bufferTimeSubscriber = (0, Observable_js_1.operate)({
          destination,
          next: value => {
            const recordsCopy = bufferRecords.slice();
            for (const record3 of recordsCopy) {
              const {
                buffer
              } = record3;
              buffer.push(value);
              maxBufferSize <= buffer.length && emit2(record3);
            }
          },
          complete: () => {
            while (bufferRecords?.length) {
              destination.next(bufferRecords.shift().buffer);
            }
            bufferTimeSubscriber?.unsubscribe();
            destination.complete();
            destination.unsubscribe();
          },
          finalize: () => bufferRecords = null
        });
        source.subscribe(bufferTimeSubscriber);
      });
    }
    exports2.bufferTime = bufferTime;
  }
});
var require_bufferToggle = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/bufferToggle.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.bufferToggle = void 0;
    var Observable_js_1 = require_Observable();
    var noop_js_1 = require_noop();
    var arrRemove_js_1 = require_arrRemove();
    function bufferToggle(openings, closingSelector) {
      return source => new Observable_js_1.Observable(destination => {
        const buffers = [];
        (0, Observable_js_1.from)(openings).subscribe((0, Observable_js_1.operate)({
          destination,
          next: openValue => {
            const buffer = [];
            buffers.push(buffer);
            const closingSubscription = new Observable_js_1.Subscription();
            const emitBuffer = () => {
              (0, arrRemove_js_1.arrRemove)(buffers, buffer);
              destination.next(buffer);
              closingSubscription.unsubscribe();
            };
            closingSubscription.add((0, Observable_js_1.from)(closingSelector(openValue)).subscribe((0, Observable_js_1.operate)({
              destination,
              next: emitBuffer,
              complete: noop_js_1.noop
            })));
          },
          complete: noop_js_1.noop
        }));
        source.subscribe((0, Observable_js_1.operate)({
          destination,
          next: value => {
            for (const buffer of buffers) {
              buffer.push(value);
            }
          },
          complete: () => {
            while (buffers.length > 0) {
              destination.next(buffers.shift());
            }
            destination.complete();
          }
        }));
      });
    }
    exports2.bufferToggle = bufferToggle;
  }
});
var require_bufferWhen = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/bufferWhen.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.bufferWhen = void 0;
    var Observable_js_1 = require_Observable();
    var noop_js_1 = require_noop();
    function bufferWhen(closingSelector) {
      return source => new Observable_js_1.Observable(subscriber => {
        let buffer = null;
        let closingSubscriber = null;
        const openBuffer = () => {
          closingSubscriber?.unsubscribe();
          const b2 = buffer;
          buffer = [];
          b2 && subscriber.next(b2);
          (0, Observable_js_1.from)(closingSelector()).subscribe(closingSubscriber = (0, Observable_js_1.operate)({
            destination: subscriber,
            next: openBuffer,
            complete: noop_js_1.noop
          }));
        };
        openBuffer();
        source.subscribe((0, Observable_js_1.operate)({
          destination: subscriber,
          next: value => buffer?.push(value),
          complete: () => {
            buffer && subscriber.next(buffer);
            subscriber.complete();
          },
          finalize: () => buffer = closingSubscriber = null
        }));
      });
    }
    exports2.bufferWhen = bufferWhen;
  }
});
var require_catchError = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/catchError.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.catchError = void 0;
    var Observable_js_1 = require_Observable();
    function catchError2(selector) {
      return source => new Observable_js_1.Observable(destination => {
        let innerSub = null;
        let syncUnsub = false;
        let handledResult;
        innerSub = source.subscribe((0, Observable_js_1.operate)({
          destination,
          error: err => {
            handledResult = (0, Observable_js_1.from)(selector(err, catchError2(selector)(source)));
            if (innerSub) {
              innerSub.unsubscribe();
              innerSub = null;
              handledResult.subscribe(destination);
            } else {
              syncUnsub = true;
            }
          }
        }));
        if (syncUnsub) {
          innerSub.unsubscribe();
          innerSub = null;
          handledResult.subscribe(destination);
        }
      });
    }
    exports2.catchError = catchError2;
  }
});
var require_scanInternals = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/scanInternals.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.scanInternals = void 0;
    var Observable_js_1 = require_Observable();
    function scanInternals(accumulator, seed, hasSeed, emitOnNext, emitBeforeComplete, source, destination) {
      let hasState = hasSeed;
      let state = seed;
      let index = 0;
      source.subscribe((0, Observable_js_1.operate)({
        destination,
        next: value => {
          const i = index++;
          state = hasState ? accumulator(state, value, i) : (hasState = true, value);
          emitOnNext && destination.next(state);
        },
        complete: emitBeforeComplete ? () => {
          hasState && destination.next(state);
          destination.complete();
        } : void 0
      }));
    }
    exports2.scanInternals = scanInternals;
  }
});
var require_reduce = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/reduce.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.reduce = void 0;
    var scanInternals_js_1 = require_scanInternals();
    var Observable_js_1 = require_Observable();
    function reduce3(accumulator, seed) {
      const hasSeed = arguments.length >= 2;
      return source => new Observable_js_1.Observable(subscriber => (0, scanInternals_js_1.scanInternals)(accumulator, seed, hasSeed, false, true, source, subscriber));
    }
    exports2.reduce = reduce3;
  }
});
var require_toArray = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/toArray.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.toArray = void 0;
    var reduce_js_1 = require_reduce();
    var Observable_js_1 = require_Observable();
    var arrReducer = (arr, value) => (arr.push(value), arr);
    function toArray() {
      return source => new Observable_js_1.Observable(subscriber => {
        (0, reduce_js_1.reduce)(arrReducer, [])(source).subscribe(subscriber);
      });
    }
    exports2.toArray = toArray;
  }
});
var require_joinAllInternals = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/joinAllInternals.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.joinAllInternals = void 0;
    var identity_js_1 = require_identity();
    var mapOneOrManyArgs_js_1 = require_mapOneOrManyArgs();
    var pipe_js_1 = require_pipe();
    var mergeMap_js_1 = require_mergeMap();
    var toArray_js_1 = require_toArray();
    function joinAllInternals(joinFn, project2) {
      return (0, pipe_js_1.pipe)((0, toArray_js_1.toArray)(), (0, mergeMap_js_1.mergeMap)(sources => joinFn(sources)), project2 ? (0, mapOneOrManyArgs_js_1.mapOneOrManyArgs)(project2) : identity_js_1.identity);
    }
    exports2.joinAllInternals = joinAllInternals;
  }
});
var require_combineLatestAll = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/combineLatestAll.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.combineLatestAll = void 0;
    var combineLatest_js_1 = require_combineLatest();
    var joinAllInternals_js_1 = require_joinAllInternals();
    function combineLatestAll(project2) {
      return (0, joinAllInternals_js_1.joinAllInternals)(combineLatest_js_1.combineLatest, project2);
    }
    exports2.combineLatestAll = combineLatestAll;
  }
});
var require_combineLatestWith = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/combineLatestWith.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.combineLatestWith = void 0;
    var combineLatest_js_1 = require_combineLatest();
    var Observable_js_1 = require_Observable();
    function combineLatestWith(...otherSources) {
      return source => new Observable_js_1.Observable(subscriber => (0, combineLatest_js_1.combineLatestInit)([source, ...otherSources])(subscriber));
    }
    exports2.combineLatestWith = combineLatestWith;
  }
});
var require_concatMap = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/concatMap.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.concatMap = void 0;
    var mergeMap_js_1 = require_mergeMap();
    function concatMap(project2) {
      return (0, mergeMap_js_1.mergeMap)(project2, 1);
    }
    exports2.concatMap = concatMap;
  }
});
var require_concatMapTo = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/concatMapTo.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.concatMapTo = void 0;
    var concatMap_js_1 = require_concatMap();
    function concatMapTo(innerObservable) {
      return (0, concatMap_js_1.concatMap)(() => innerObservable);
    }
    exports2.concatMapTo = concatMapTo;
  }
});
var require_concatWith = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/concatWith.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.concatWith = void 0;
    var Observable_js_1 = require_Observable();
    var concatAll_js_1 = require_concatAll();
    function concatWith(...otherSources) {
      return source => new Observable_js_1.Observable(subscriber => {
        (0, concatAll_js_1.concatAll)()((0, Observable_js_1.from)([source, ...otherSources])).subscribe(subscriber);
      });
    }
    exports2.concatWith = concatWith;
  }
});
var require_fromSubscribable = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/observable/fromSubscribable.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.fromSubscribable = void 0;
    var Observable_js_1 = require_Observable();
    function fromSubscribable(subscribable) {
      return new Observable_js_1.Observable(subscriber => subscribable.subscribe(subscriber));
    }
    exports2.fromSubscribable = fromSubscribable;
  }
});
var require_connect = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/connect.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.connect = void 0;
    var Observable_js_1 = require_Observable();
    var Subject_js_1 = require_Subject();
    var fromSubscribable_js_1 = require_fromSubscribable();
    var DEFAULT_CONFIG = {
      connector: () => new Subject_js_1.Subject()
    };
    function connect3(selector, config2 = DEFAULT_CONFIG) {
      const {
        connector
      } = config2;
      return source => new Observable_js_1.Observable(subscriber => {
        const subject = connector();
        (0, Observable_js_1.from)(selector((0, fromSubscribable_js_1.fromSubscribable)(subject))).subscribe(subscriber);
        subscriber.add(source.subscribe(subject));
      });
    }
    exports2.connect = connect3;
  }
});
var require_count = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/count.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.count = void 0;
    var reduce_js_1 = require_reduce();
    function count2(predicate) {
      return (0, reduce_js_1.reduce)((total, value, i) => !predicate || predicate(value, i) ? total + 1 : total, 0);
    }
    exports2.count = count2;
  }
});
var require_debounce = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/debounce.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.debounce = void 0;
    var Observable_js_1 = require_Observable();
    var noop_js_1 = require_noop();
    function debounce(durationSelector) {
      return source => new Observable_js_1.Observable(destination => {
        let hasValue = false;
        let lastValue = null;
        let durationSubscriber = null;
        const emit2 = () => {
          durationSubscriber?.unsubscribe();
          durationSubscriber = null;
          if (hasValue) {
            hasValue = false;
            const value = lastValue;
            lastValue = null;
            destination.next(value);
          }
        };
        source.subscribe((0, Observable_js_1.operate)({
          destination,
          next: value => {
            durationSubscriber?.unsubscribe();
            hasValue = true;
            lastValue = value;
            durationSubscriber = (0, Observable_js_1.operate)({
              destination,
              next: emit2,
              complete: noop_js_1.noop
            });
            (0, Observable_js_1.from)(durationSelector(value)).subscribe(durationSubscriber);
          },
          complete: () => {
            emit2();
            destination.complete();
          },
          finalize: () => {
            lastValue = durationSubscriber = null;
          }
        }));
      });
    }
    exports2.debounce = debounce;
  }
});
var require_debounceTime = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/debounceTime.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.debounceTime = void 0;
    var async_js_1 = require_async();
    var Observable_js_1 = require_Observable();
    var executeSchedule_js_1 = require_executeSchedule();
    function debounceTime(dueTime, scheduler = async_js_1.asyncScheduler) {
      return source => new Observable_js_1.Observable(destination => {
        let lastValue;
        let activeTask;
        source.subscribe((0, Observable_js_1.operate)({
          destination,
          next: value => {
            lastValue = value;
            activeTask?.unsubscribe();
            activeTask = (0, executeSchedule_js_1.executeSchedule)(destination, scheduler, () => {
              activeTask = void 0;
              const v2 = lastValue;
              lastValue = null;
              destination.next(v2);
            }, dueTime);
          },
          complete: () => {
            if (activeTask) {
              destination.next(lastValue);
            }
            destination.complete();
          },
          finalize: () => {
            lastValue = activeTask = null;
          }
        }));
      });
    }
    exports2.debounceTime = debounceTime;
  }
});
var require_defaultIfEmpty = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/defaultIfEmpty.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.defaultIfEmpty = void 0;
    var Observable_js_1 = require_Observable();
    function defaultIfEmpty(defaultValue) {
      return source => new Observable_js_1.Observable(destination => {
        let hasValue = false;
        source.subscribe((0, Observable_js_1.operate)({
          destination,
          next: value => {
            hasValue = true;
            destination.next(value);
          },
          complete: () => {
            if (!hasValue) {
              destination.next(defaultValue);
            }
            destination.complete();
          }
        }));
      });
    }
    exports2.defaultIfEmpty = defaultIfEmpty;
  }
});
var require_take = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/take.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.take = void 0;
    var empty_js_1 = require_empty();
    var Observable_js_1 = require_Observable();
    function take(count2) {
      return count2 <= 0 ? () => empty_js_1.EMPTY : source => new Observable_js_1.Observable(destination => {
        let seen = 0;
        const operatorSubscriber = (0, Observable_js_1.operate)({
          destination,
          next: value => {
            if (++seen < count2) {
              destination.next(value);
            } else {
              operatorSubscriber.unsubscribe();
              destination.next(value);
              destination.complete();
            }
          }
        });
        source.subscribe(operatorSubscriber);
      });
    }
    exports2.take = take;
  }
});
var require_ignoreElements = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/ignoreElements.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.ignoreElements = void 0;
    var Observable_js_1 = require_Observable();
    var noop_js_1 = require_noop();
    function ignoreElements() {
      return source => new Observable_js_1.Observable(destination => {
        source.subscribe((0, Observable_js_1.operate)({
          destination,
          next: noop_js_1.noop
        }));
      });
    }
    exports2.ignoreElements = ignoreElements;
  }
});
var require_delayWhen = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/delayWhen.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.delayWhen = void 0;
    var concat_js_1 = require_concat();
    var take_js_1 = require_take();
    var ignoreElements_js_1 = require_ignoreElements();
    var mergeMap_js_1 = require_mergeMap();
    var rx_js_1 = require_rx();
    var map_js_1 = require_map();
    function delayWhen(delayDurationSelector, subscriptionDelay) {
      if (subscriptionDelay) {
        return source => (0, concat_js_1.concat)((0, rx_js_1.rx)(subscriptionDelay, (0, take_js_1.take)(1), (0, ignoreElements_js_1.ignoreElements)()), (0, rx_js_1.rx)(source, delayWhen(delayDurationSelector)));
      }
      return (0, mergeMap_js_1.mergeMap)((value, index) => (0, rx_js_1.rx)(delayDurationSelector(value, index), (0, take_js_1.take)(1), (0, map_js_1.map)(() => value)));
    }
    exports2.delayWhen = delayWhen;
  }
});
var require_delay = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/delay.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.delay = void 0;
    var async_js_1 = require_async();
    var delayWhen_js_1 = require_delayWhen();
    var timer_js_1 = require_timer();
    function delay3(due, scheduler = async_js_1.asyncScheduler) {
      const duration3 = (0, timer_js_1.timer)(due, scheduler);
      return (0, delayWhen_js_1.delayWhen)(() => duration3);
    }
    exports2.delay = delay3;
  }
});
var require_Notification = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/Notification.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.observeNotification = void 0;
    function observeNotification(notification, observer) {
      const {
        kind,
        value,
        error: error3
      } = notification;
      if (typeof kind !== "string") {
        throw new TypeError('Invalid notification, missing "kind"');
      }
      kind === "N" ? observer.next?.(value) : kind === "E" ? observer.error?.(error3) : observer.complete?.();
    }
    exports2.observeNotification = observeNotification;
  }
});
var require_dematerialize = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/dematerialize.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.dematerialize = void 0;
    var Notification_js_1 = require_Notification();
    var Observable_js_1 = require_Observable();
    function dematerialize() {
      return source => new Observable_js_1.Observable(destination => {
        source.subscribe((0, Observable_js_1.operate)({
          destination,
          next: notification => (0, Notification_js_1.observeNotification)(notification, destination)
        }));
      });
    }
    exports2.dematerialize = dematerialize;
  }
});
var require_distinct = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/distinct.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.distinct = void 0;
    var Observable_js_1 = require_Observable();
    var noop_js_1 = require_noop();
    function distinct(keySelector, flushes) {
      return source => new Observable_js_1.Observable(destination => {
        const distinctKeys = new Set();
        source.subscribe((0, Observable_js_1.operate)({
          destination,
          next: value => {
            const key = keySelector ? keySelector(value) : value;
            if (!distinctKeys.has(key)) {
              distinctKeys.add(key);
              destination.next(value);
            }
          }
        }));
        flushes && (0, Observable_js_1.from)(flushes).subscribe((0, Observable_js_1.operate)({
          destination,
          next: () => distinctKeys.clear(),
          complete: noop_js_1.noop
        }));
      });
    }
    exports2.distinct = distinct;
  }
});
var require_distinctUntilChanged = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/distinctUntilChanged.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.distinctUntilChanged = void 0;
    var identity_js_1 = require_identity();
    var Observable_js_1 = require_Observable();
    function distinctUntilChanged(comparator, keySelector = identity_js_1.identity) {
      comparator = comparator ?? defaultCompare;
      return source => new Observable_js_1.Observable(destination => {
        let previousKey;
        let first = true;
        source.subscribe((0, Observable_js_1.operate)({
          destination,
          next: value => {
            const currentKey = keySelector(value);
            if (first || !comparator(previousKey, currentKey)) {
              first = false;
              previousKey = currentKey;
              destination.next(value);
            }
          }
        }));
      });
    }
    exports2.distinctUntilChanged = distinctUntilChanged;
    function defaultCompare(a, b2) {
      return a === b2;
    }
  }
});
var require_distinctUntilKeyChanged = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/distinctUntilKeyChanged.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.distinctUntilKeyChanged = void 0;
    var distinctUntilChanged_js_1 = require_distinctUntilChanged();
    function distinctUntilKeyChanged(key, compare) {
      return (0, distinctUntilChanged_js_1.distinctUntilChanged)((x, y) => compare ? compare(x[key], y[key]) : x[key] === y[key]);
    }
    exports2.distinctUntilKeyChanged = distinctUntilKeyChanged;
  }
});