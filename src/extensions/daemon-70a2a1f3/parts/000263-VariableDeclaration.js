var require_cjs = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/index.js"(exports2) {
    "use strict";

    var __createBinding = exports2 && exports2.__createBinding || (Object.create ? (function (o, m2, k2, k22) {
      if (k22 === void 0) k22 = k2;
      var desc = Object.getOwnPropertyDescriptor(m2, k2);
      if (!desc || ("get" in desc ? !m2.__esModule : desc.writable || desc.configurable)) {
        desc = {
          enumerable: true,
          get: function () {
            return m2[k2];
          }
        };
      }
      Object.defineProperty(o, k22, desc);
    }) : (function (o, m2, k2, k22) {
      if (k22 === void 0) k22 = k2;
      o[k22] = m2[k2];
    }));
    var __exportStar = exports2 && exports2.__exportStar || function (m2, exports3) {
      for (var p2 in m2) if (p2 !== "default" && !Object.prototype.hasOwnProperty.call(exports3, p2)) __createBinding(exports3, m2, p2);
    };
    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.throwError = exports2.range = exports2.race = exports2.partition = exports2.onErrorResumeNext = exports2.of = exports2.merge = exports2.interval = exports2.iif = exports2.generate = exports2.fromEventPattern = exports2.fromEvent = exports2.forkJoin = exports2.defer = exports2.connectable = exports2.concat = exports2.combineLatest = exports2.bindNodeCallback = exports2.bindCallback = exports2.TimeoutError = exports2.SequenceError = exports2.NotFoundError = exports2.EmptyError = exports2.ArgumentOutOfRangeError = exports2.firstValueFrom = exports2.lastValueFrom = exports2.identity = exports2.noop = exports2.pipe = exports2.rx = exports2.Scheduler = exports2.VirtualAction = exports2.VirtualTimeScheduler = exports2.animationFrameScheduler = exports2.queueScheduler = exports2.asyncScheduler = exports2.asapScheduler = exports2.AsyncSubject = exports2.ReplaySubject = exports2.BehaviorSubject = exports2.Subject = exports2.animationFrames = exports2.isObservable = exports2.UnsubscriptionError = exports2.operate = exports2.Subscriber = exports2.Subscription = exports2.config = exports2.from = exports2.Observable = void 0;
    exports2.max = exports2.materialize = exports2.mapTo = exports2.map = exports2.last = exports2.isEmpty = exports2.ignoreElements = exports2.groupBy = exports2.first = exports2.findIndex = exports2.find = exports2.finalize = exports2.filter = exports2.expand = exports2.exhaustMap = exports2.exhaustAll = exports2.every = exports2.endWith = exports2.elementAt = exports2.distinctUntilKeyChanged = exports2.distinctUntilChanged = exports2.distinct = exports2.dematerialize = exports2.delayWhen = exports2.delay = exports2.defaultIfEmpty = exports2.debounceTime = exports2.debounce = exports2.count = exports2.connect = exports2.concatWith = exports2.concatMapTo = exports2.concatMap = exports2.concatAll = exports2.combineLatestWith = exports2.combineLatestAll = exports2.catchError = exports2.bufferWhen = exports2.bufferToggle = exports2.bufferTime = exports2.bufferCount = exports2.buffer = exports2.auditTime = exports2.audit = exports2.NEVER = exports2.EMPTY = exports2.scheduled = exports2.zip = exports2.using = exports2.timer = void 0;
    exports2.windowWhen = exports2.windowToggle = exports2.windowTime = exports2.windowCount = exports2.window = exports2.toArray = exports2.timestamp = exports2.timeoutWith = exports2.timeout = exports2.timeInterval = exports2.throwIfEmpty = exports2.throttleTime = exports2.throttle = exports2.tap = exports2.takeWhile = exports2.takeUntil = exports2.takeLast = exports2.take = exports2.switchScan = exports2.switchMapTo = exports2.switchMap = exports2.switchAll = exports2.subscribeOn = exports2.startWith = exports2.skipWhile = exports2.skipUntil = exports2.skipLast = exports2.skip = exports2.single = exports2.shareReplay = exports2.share = exports2.sequenceEqual = exports2.scan = exports2.sampleTime = exports2.sample = exports2.retryWhen = exports2.retry = exports2.repeatWhen = exports2.repeat = exports2.reduce = exports2.raceWith = exports2.pairwise = exports2.onErrorResumeNextWith = exports2.observeOn = exports2.min = exports2.mergeWith = exports2.mergeScan = exports2.mergeMapTo = exports2.mergeMap = exports2.mergeAll = void 0;
    exports2.zipWith = exports2.zipAll = exports2.withLatestFrom = void 0;
    var Observable_js_1 = require_Observable();
    Object.defineProperty(exports2, "Observable", {
      enumerable: true,
      get: function () {
        return Observable_js_1.Observable;
      }
    });
    Object.defineProperty(exports2, "from", {
      enumerable: true,
      get: function () {
        return Observable_js_1.from;
      }
    });
    Object.defineProperty(exports2, "config", {
      enumerable: true,
      get: function () {
        return Observable_js_1.config;
      }
    });
    Object.defineProperty(exports2, "Subscription", {
      enumerable: true,
      get: function () {
        return Observable_js_1.Subscription;
      }
    });
    Object.defineProperty(exports2, "Subscriber", {
      enumerable: true,
      get: function () {
        return Observable_js_1.Subscriber;
      }
    });
    Object.defineProperty(exports2, "operate", {
      enumerable: true,
      get: function () {
        return Observable_js_1.operate;
      }
    });
    Object.defineProperty(exports2, "UnsubscriptionError", {
      enumerable: true,
      get: function () {
        return Observable_js_1.UnsubscriptionError;
      }
    });
    Object.defineProperty(exports2, "isObservable", {
      enumerable: true,
      get: function () {
        return Observable_js_1.isObservable;
      }
    });
    var animationFrames_js_1 = require_animationFrames();
    Object.defineProperty(exports2, "animationFrames", {
      enumerable: true,
      get: function () {
        return animationFrames_js_1.animationFrames;
      }
    });
    var Subject_js_1 = require_Subject();
    Object.defineProperty(exports2, "Subject", {
      enumerable: true,
      get: function () {
        return Subject_js_1.Subject;
      }
    });
    var BehaviorSubject_js_1 = require_BehaviorSubject();
    Object.defineProperty(exports2, "BehaviorSubject", {
      enumerable: true,
      get: function () {
        return BehaviorSubject_js_1.BehaviorSubject;
      }
    });
    var ReplaySubject_js_1 = require_ReplaySubject();
    Object.defineProperty(exports2, "ReplaySubject", {
      enumerable: true,
      get: function () {
        return ReplaySubject_js_1.ReplaySubject;
      }
    });
    var AsyncSubject_js_1 = require_AsyncSubject();
    Object.defineProperty(exports2, "AsyncSubject", {
      enumerable: true,
      get: function () {
        return AsyncSubject_js_1.AsyncSubject;
      }
    });
    var asap_js_1 = require_asap();
    Object.defineProperty(exports2, "asapScheduler", {
      enumerable: true,
      get: function () {
        return asap_js_1.asapScheduler;
      }
    });
    var async_js_1 = require_async();
    Object.defineProperty(exports2, "asyncScheduler", {
      enumerable: true,
      get: function () {
        return async_js_1.asyncScheduler;
      }
    });
    var queue_js_1 = require_queue();
    Object.defineProperty(exports2, "queueScheduler", {
      enumerable: true,
      get: function () {
        return queue_js_1.queueScheduler;
      }
    });
    var animationFrame_js_1 = require_animationFrame();
    Object.defineProperty(exports2, "animationFrameScheduler", {
      enumerable: true,
      get: function () {
        return animationFrame_js_1.animationFrameScheduler;
      }
    });
    var VirtualTimeScheduler_js_1 = require_VirtualTimeScheduler();
    Object.defineProperty(exports2, "VirtualTimeScheduler", {
      enumerable: true,
      get: function () {
        return VirtualTimeScheduler_js_1.VirtualTimeScheduler;
      }
    });
    Object.defineProperty(exports2, "VirtualAction", {
      enumerable: true,
      get: function () {
        return VirtualTimeScheduler_js_1.VirtualAction;
      }
    });
    var Scheduler_js_1 = require_Scheduler();
    Object.defineProperty(exports2, "Scheduler", {
      enumerable: true,
      get: function () {
        return Scheduler_js_1.Scheduler;
      }
    });
    var rx_js_1 = require_rx();
    Object.defineProperty(exports2, "rx", {
      enumerable: true,
      get: function () {
        return rx_js_1.rx;
      }
    });
    var pipe_js_1 = require_pipe();
    Object.defineProperty(exports2, "pipe", {
      enumerable: true,
      get: function () {
        return pipe_js_1.pipe;
      }
    });
    var noop_js_1 = require_noop();
    Object.defineProperty(exports2, "noop", {
      enumerable: true,
      get: function () {
        return noop_js_1.noop;
      }
    });
    var identity_js_1 = require_identity();
    Object.defineProperty(exports2, "identity", {
      enumerable: true,
      get: function () {
        return identity_js_1.identity;
      }
    });
    var lastValueFrom_js_1 = require_lastValueFrom();
    Object.defineProperty(exports2, "lastValueFrom", {
      enumerable: true,
      get: function () {
        return lastValueFrom_js_1.lastValueFrom;
      }
    });
    var firstValueFrom_js_1 = require_firstValueFrom();
    Object.defineProperty(exports2, "firstValueFrom", {
      enumerable: true,
      get: function () {
        return firstValueFrom_js_1.firstValueFrom;
      }
    });
    var ArgumentOutOfRangeError_js_1 = require_ArgumentOutOfRangeError();
    Object.defineProperty(exports2, "ArgumentOutOfRangeError", {
      enumerable: true,
      get: function () {
        return ArgumentOutOfRangeError_js_1.ArgumentOutOfRangeError;
      }
    });
    var EmptyError_js_1 = require_EmptyError();
    Object.defineProperty(exports2, "EmptyError", {
      enumerable: true,
      get: function () {
        return EmptyError_js_1.EmptyError;
      }
    });
    var NotFoundError_js_1 = require_NotFoundError();
    Object.defineProperty(exports2, "NotFoundError", {
      enumerable: true,
      get: function () {
        return NotFoundError_js_1.NotFoundError;
      }
    });
    var SequenceError_js_1 = require_SequenceError();
    Object.defineProperty(exports2, "SequenceError", {
      enumerable: true,
      get: function () {
        return SequenceError_js_1.SequenceError;
      }
    });
    var timeout_js_1 = require_timeout();
    Object.defineProperty(exports2, "TimeoutError", {
      enumerable: true,
      get: function () {
        return timeout_js_1.TimeoutError;
      }
    });
    var bindCallback_js_1 = require_bindCallback();
    Object.defineProperty(exports2, "bindCallback", {
      enumerable: true,
      get: function () {
        return bindCallback_js_1.bindCallback;
      }
    });
    var bindNodeCallback_js_1 = require_bindNodeCallback();
    Object.defineProperty(exports2, "bindNodeCallback", {
      enumerable: true,
      get: function () {
        return bindNodeCallback_js_1.bindNodeCallback;
      }
    });
    var combineLatest_js_1 = require_combineLatest();
    Object.defineProperty(exports2, "combineLatest", {
      enumerable: true,
      get: function () {
        return combineLatest_js_1.combineLatest;
      }
    });
    var concat_js_1 = require_concat();
    Object.defineProperty(exports2, "concat", {
      enumerable: true,
      get: function () {
        return concat_js_1.concat;
      }
    });
    var connectable_js_1 = require_connectable();
    Object.defineProperty(exports2, "connectable", {
      enumerable: true,
      get: function () {
        return connectable_js_1.connectable;
      }
    });
    var defer_js_1 = require_defer();
    Object.defineProperty(exports2, "defer", {
      enumerable: true,
      get: function () {
        return defer_js_1.defer;
      }
    });
    var forkJoin_js_1 = require_forkJoin();
    Object.defineProperty(exports2, "forkJoin", {
      enumerable: true,
      get: function () {
        return forkJoin_js_1.forkJoin;
      }
    });
    var fromEvent_js_1 = require_fromEvent();
    Object.defineProperty(exports2, "fromEvent", {
      enumerable: true,
      get: function () {
        return fromEvent_js_1.fromEvent;
      }
    });
    var fromEventPattern_js_1 = require_fromEventPattern();
    Object.defineProperty(exports2, "fromEventPattern", {
      enumerable: true,
      get: function () {
        return fromEventPattern_js_1.fromEventPattern;
      }
    });
    var generate_js_1 = require_generate();
    Object.defineProperty(exports2, "generate", {
      enumerable: true,
      get: function () {
        return generate_js_1.generate;
      }
    });
    var iif_js_1 = require_iif();
    Object.defineProperty(exports2, "iif", {
      enumerable: true,
      get: function () {
        return iif_js_1.iif;
      }
    });
    var interval_js_1 = require_interval();
    Object.defineProperty(exports2, "interval", {
      enumerable: true,
      get: function () {
        return interval_js_1.interval;
      }
    });
    var merge_js_1 = require_merge();
    Object.defineProperty(exports2, "merge", {
      enumerable: true,
      get: function () {
        return merge_js_1.merge;
      }
    });
    var of_js_1 = require_of();
    Object.defineProperty(exports2, "of", {
      enumerable: true,
      get: function () {
        return of_js_1.of;
      }
    });
    var onErrorResumeNext_js_1 = require_onErrorResumeNext();
    Object.defineProperty(exports2, "onErrorResumeNext", {
      enumerable: true,
      get: function () {
        return onErrorResumeNext_js_1.onErrorResumeNext;
      }
    });
    var partition_js_1 = require_partition();
    Object.defineProperty(exports2, "partition", {
      enumerable: true,
      get: function () {
        return partition_js_1.partition;
      }
    });
    var race_js_1 = require_race();
    Object.defineProperty(exports2, "race", {
      enumerable: true,
      get: function () {
        return race_js_1.race;
      }
    });
    var range_js_1 = require_range();
    Object.defineProperty(exports2, "range", {
      enumerable: true,
      get: function () {
        return range_js_1.range;
      }
    });
    var throwError_js_1 = require_throwError();
    Object.defineProperty(exports2, "throwError", {
      enumerable: true,
      get: function () {
        return throwError_js_1.throwError;
      }
    });
    var timer_js_1 = require_timer();
    Object.defineProperty(exports2, "timer", {
      enumerable: true,
      get: function () {
        return timer_js_1.timer;
      }
    });
    var using_js_1 = require_using();
    Object.defineProperty(exports2, "using", {
      enumerable: true,
      get: function () {
        return using_js_1.using;
      }
    });
    var zip_js_1 = require_zip();
    Object.defineProperty(exports2, "zip", {
      enumerable: true,
      get: function () {
        return zip_js_1.zip;
      }
    });
    var scheduled_js_1 = require_scheduled();
    Object.defineProperty(exports2, "scheduled", {
      enumerable: true,
      get: function () {
        return scheduled_js_1.scheduled;
      }
    });
    var empty_js_1 = require_empty();
    Object.defineProperty(exports2, "EMPTY", {
      enumerable: true,
      get: function () {
        return empty_js_1.EMPTY;
      }
    });
    var never_js_1 = require_never();
    Object.defineProperty(exports2, "NEVER", {
      enumerable: true,
      get: function () {
        return never_js_1.NEVER;
      }
    });
    __exportStar(require_types(), exports2);
    var audit_js_1 = require_audit();
    Object.defineProperty(exports2, "audit", {
      enumerable: true,
      get: function () {
        return audit_js_1.audit;
      }
    });
    var auditTime_js_1 = require_auditTime();
    Object.defineProperty(exports2, "auditTime", {
      enumerable: true,
      get: function () {
        return auditTime_js_1.auditTime;
      }
    });
    var buffer_js_1 = require_buffer();
    Object.defineProperty(exports2, "buffer", {
      enumerable: true,
      get: function () {
        return buffer_js_1.buffer;
      }
    });
    var bufferCount_js_1 = require_bufferCount();
    Object.defineProperty(exports2, "bufferCount", {
      enumerable: true,
      get: function () {
        return bufferCount_js_1.bufferCount;
      }
    });
    var bufferTime_js_1 = require_bufferTime();
    Object.defineProperty(exports2, "bufferTime", {
      enumerable: true,
      get: function () {
        return bufferTime_js_1.bufferTime;
      }
    });
    var bufferToggle_js_1 = require_bufferToggle();
    Object.defineProperty(exports2, "bufferToggle", {
      enumerable: true,
      get: function () {
        return bufferToggle_js_1.bufferToggle;
      }
    });
    var bufferWhen_js_1 = require_bufferWhen();
    Object.defineProperty(exports2, "bufferWhen", {
      enumerable: true,
      get: function () {
        return bufferWhen_js_1.bufferWhen;
      }
    });
    var catchError_js_1 = require_catchError();
    Object.defineProperty(exports2, "catchError", {
      enumerable: true,
      get: function () {
        return catchError_js_1.catchError;
      }
    });
    var combineLatestAll_js_1 = require_combineLatestAll();
    Object.defineProperty(exports2, "combineLatestAll", {
      enumerable: true,
      get: function () {
        return combineLatestAll_js_1.combineLatestAll;
      }
    });
    var combineLatestWith_js_1 = require_combineLatestWith();
    Object.defineProperty(exports2, "combineLatestWith", {
      enumerable: true,
      get: function () {
        return combineLatestWith_js_1.combineLatestWith;
      }
    });
    var concatAll_js_1 = require_concatAll();
    Object.defineProperty(exports2, "concatAll", {
      enumerable: true,
      get: function () {
        return concatAll_js_1.concatAll;
      }
    });
    var concatMap_js_1 = require_concatMap();
    Object.defineProperty(exports2, "concatMap", {
      enumerable: true,
      get: function () {
        return concatMap_js_1.concatMap;
      }
    });
    var concatMapTo_js_1 = require_concatMapTo();
    Object.defineProperty(exports2, "concatMapTo", {
      enumerable: true,
      get: function () {
        return concatMapTo_js_1.concatMapTo;
      }
    });
    var concatWith_js_1 = require_concatWith();
    Object.defineProperty(exports2, "concatWith", {
      enumerable: true,
      get: function () {
        return concatWith_js_1.concatWith;
      }
    });
    var connect_js_1 = require_connect();
    Object.defineProperty(exports2, "connect", {
      enumerable: true,
      get: function () {
        return connect_js_1.connect;
      }
    });
    var count_js_1 = require_count();
    Object.defineProperty(exports2, "count", {
      enumerable: true,
      get: function () {
        return count_js_1.count;
      }
    });
    var debounce_js_1 = require_debounce();
    Object.defineProperty(exports2, "debounce", {
      enumerable: true,
      get: function () {
        return debounce_js_1.debounce;
      }
    });
    var debounceTime_js_1 = require_debounceTime();
    Object.defineProperty(exports2, "debounceTime", {
      enumerable: true,
      get: function () {
        return debounceTime_js_1.debounceTime;
      }
    });
    var defaultIfEmpty_js_1 = require_defaultIfEmpty();
    Object.defineProperty(exports2, "defaultIfEmpty", {
      enumerable: true,
      get: function () {
        return defaultIfEmpty_js_1.defaultIfEmpty;
      }
    });
    var delay_js_1 = require_delay();
    Object.defineProperty(exports2, "delay", {
      enumerable: true,
      get: function () {
        return delay_js_1.delay;
      }
    });
    var delayWhen_js_1 = require_delayWhen();
    Object.defineProperty(exports2, "delayWhen", {
      enumerable: true,
      get: function () {
        return delayWhen_js_1.delayWhen;
      }
    });
    var dematerialize_js_1 = require_dematerialize();
    Object.defineProperty(exports2, "dematerialize", {
      enumerable: true,
      get: function () {
        return dematerialize_js_1.dematerialize;
      }
    });
    var distinct_js_1 = require_distinct();
    Object.defineProperty(exports2, "distinct", {
      enumerable: true,
      get: function () {
        return distinct_js_1.distinct;
      }
    });
    var distinctUntilChanged_js_1 = require_distinctUntilChanged();
    Object.defineProperty(exports2, "distinctUntilChanged", {
      enumerable: true,
      get: function () {
        return distinctUntilChanged_js_1.distinctUntilChanged;
      }
    });
    var distinctUntilKeyChanged_js_1 = require_distinctUntilKeyChanged();
    Object.defineProperty(exports2, "distinctUntilKeyChanged", {
      enumerable: true,
      get: function () {
        return distinctUntilKeyChanged_js_1.distinctUntilKeyChanged;
      }
    });
    var elementAt_js_1 = require_elementAt();
    Object.defineProperty(exports2, "elementAt", {
      enumerable: true,
      get: function () {
        return elementAt_js_1.elementAt;
      }
    });
    var endWith_js_1 = require_endWith();
    Object.defineProperty(exports2, "endWith", {
      enumerable: true,
      get: function () {
        return endWith_js_1.endWith;
      }
    });
    var every_js_1 = require_every();
    Object.defineProperty(exports2, "every", {
      enumerable: true,
      get: function () {
        return every_js_1.every;
      }
    });
    var exhaustAll_js_1 = require_exhaustAll();
    Object.defineProperty(exports2, "exhaustAll", {
      enumerable: true,
      get: function () {
        return exhaustAll_js_1.exhaustAll;
      }
    });
    var exhaustMap_js_1 = require_exhaustMap();
    Object.defineProperty(exports2, "exhaustMap", {
      enumerable: true,
      get: function () {
        return exhaustMap_js_1.exhaustMap;
      }
    });
    var expand_js_1 = require_expand();
    Object.defineProperty(exports2, "expand", {
      enumerable: true,
      get: function () {
        return expand_js_1.expand;
      }
    });
    var filter_js_1 = require_filter();
    Object.defineProperty(exports2, "filter", {
      enumerable: true,
      get: function () {
        return filter_js_1.filter;
      }
    });
    var finalize_js_1 = require_finalize();
    Object.defineProperty(exports2, "finalize", {
      enumerable: true,
      get: function () {
        return finalize_js_1.finalize;
      }
    });
    var find_js_1 = require_find();
    Object.defineProperty(exports2, "find", {
      enumerable: true,
      get: function () {
        return find_js_1.find;
      }
    });
    var findIndex_js_1 = require_findIndex();
    Object.defineProperty(exports2, "findIndex", {
      enumerable: true,
      get: function () {
        return findIndex_js_1.findIndex;
      }
    });
    var first_js_1 = require_first();
    Object.defineProperty(exports2, "first", {
      enumerable: true,
      get: function () {
        return first_js_1.first;
      }
    });
    var groupBy_js_1 = require_groupBy();
    Object.defineProperty(exports2, "groupBy", {
      enumerable: true,
      get: function () {
        return groupBy_js_1.groupBy;
      }
    });
    var ignoreElements_js_1 = require_ignoreElements();
    Object.defineProperty(exports2, "ignoreElements", {
      enumerable: true,
      get: function () {
        return ignoreElements_js_1.ignoreElements;
      }
    });
    var isEmpty_js_1 = require_isEmpty();
    Object.defineProperty(exports2, "isEmpty", {
      enumerable: true,
      get: function () {
        return isEmpty_js_1.isEmpty;
      }
    });
    var last_js_1 = require_last();
    Object.defineProperty(exports2, "last", {
      enumerable: true,
      get: function () {
        return last_js_1.last;
      }
    });
    var map_js_1 = require_map();
    Object.defineProperty(exports2, "map", {
      enumerable: true,
      get: function () {
        return map_js_1.map;
      }
    });
    var mapTo_js_1 = require_mapTo();
    Object.defineProperty(exports2, "mapTo", {
      enumerable: true,
      get: function () {
        return mapTo_js_1.mapTo;
      }
    });
    var materialize_js_1 = require_materialize();
    Object.defineProperty(exports2, "materialize", {
      enumerable: true,
      get: function () {
        return materialize_js_1.materialize;
      }
    });
    var max_js_1 = require_max();
    Object.defineProperty(exports2, "max", {
      enumerable: true,
      get: function () {
        return max_js_1.max;
      }
    });
    var mergeAll_js_1 = require_mergeAll();
    Object.defineProperty(exports2, "mergeAll", {
      enumerable: true,
      get: function () {
        return mergeAll_js_1.mergeAll;
      }
    });
    var mergeMap_js_1 = require_mergeMap();
    Object.defineProperty(exports2, "mergeMap", {
      enumerable: true,
      get: function () {
        return mergeMap_js_1.mergeMap;
      }
    });
    var mergeMapTo_js_1 = require_mergeMapTo();
    Object.defineProperty(exports2, "mergeMapTo", {
      enumerable: true,
      get: function () {
        return mergeMapTo_js_1.mergeMapTo;
      }
    });
    var mergeScan_js_1 = require_mergeScan();
    Object.defineProperty(exports2, "mergeScan", {
      enumerable: true,
      get: function () {
        return mergeScan_js_1.mergeScan;
      }
    });
    var mergeWith_js_1 = require_mergeWith();
    Object.defineProperty(exports2, "mergeWith", {
      enumerable: true,
      get: function () {
        return mergeWith_js_1.mergeWith;
      }
    });
    var min_js_1 = require_min();
    Object.defineProperty(exports2, "min", {
      enumerable: true,
      get: function () {
        return min_js_1.min;
      }
    });
    var observeOn_js_1 = require_observeOn();
    Object.defineProperty(exports2, "observeOn", {
      enumerable: true,
      get: function () {
        return observeOn_js_1.observeOn;
      }
    });
    var onErrorResumeNextWith_js_1 = require_onErrorResumeNextWith();
    Object.defineProperty(exports2, "onErrorResumeNextWith", {
      enumerable: true,
      get: function () {
        return onErrorResumeNextWith_js_1.onErrorResumeNextWith;
      }
    });
    var pairwise_js_1 = require_pairwise();
    Object.defineProperty(exports2, "pairwise", {
      enumerable: true,
      get: function () {
        return pairwise_js_1.pairwise;
      }
    });
    var raceWith_js_1 = require_raceWith();
    Object.defineProperty(exports2, "raceWith", {
      enumerable: true,
      get: function () {
        return raceWith_js_1.raceWith;
      }
    });
    var reduce_js_1 = require_reduce();
    Object.defineProperty(exports2, "reduce", {
      enumerable: true,
      get: function () {
        return reduce_js_1.reduce;
      }
    });
    var repeat_js_1 = require_repeat();
    Object.defineProperty(exports2, "repeat", {
      enumerable: true,
      get: function () {
        return repeat_js_1.repeat;
      }
    });
    var repeatWhen_js_1 = require_repeatWhen();
    Object.defineProperty(exports2, "repeatWhen", {
      enumerable: true,
      get: function () {
        return repeatWhen_js_1.repeatWhen;
      }
    });
    var retry_js_1 = require_retry();
    Object.defineProperty(exports2, "retry", {
      enumerable: true,
      get: function () {
        return retry_js_1.retry;
      }
    });
    var retryWhen_js_1 = require_retryWhen();
    Object.defineProperty(exports2, "retryWhen", {
      enumerable: true,
      get: function () {
        return retryWhen_js_1.retryWhen;
      }
    });
    var sample_js_1 = require_sample();
    Object.defineProperty(exports2, "sample", {
      enumerable: true,
      get: function () {
        return sample_js_1.sample;
      }
    });
    var sampleTime_js_1 = require_sampleTime();
    Object.defineProperty(exports2, "sampleTime", {
      enumerable: true,
      get: function () {
        return sampleTime_js_1.sampleTime;
      }
    });
    var scan_js_1 = require_scan();
    Object.defineProperty(exports2, "scan", {
      enumerable: true,
      get: function () {
        return scan_js_1.scan;
      }
    });
    var sequenceEqual_js_1 = require_sequenceEqual();
    Object.defineProperty(exports2, "sequenceEqual", {
      enumerable: true,
      get: function () {
        return sequenceEqual_js_1.sequenceEqual;
      }
    });
    var share_js_1 = require_share();
    Object.defineProperty(exports2, "share", {
      enumerable: true,
      get: function () {
        return share_js_1.share;
      }
    });
    var shareReplay_js_1 = require_shareReplay();
    Object.defineProperty(exports2, "shareReplay", {
      enumerable: true,
      get: function () {
        return shareReplay_js_1.shareReplay;
      }
    });
    var single_js_1 = require_single();
    Object.defineProperty(exports2, "single", {
      enumerable: true,
      get: function () {
        return single_js_1.single;
      }
    });
    var skip_js_1 = require_skip();
    Object.defineProperty(exports2, "skip", {
      enumerable: true,
      get: function () {
        return skip_js_1.skip;
      }
    });
    var skipLast_js_1 = require_skipLast();
    Object.defineProperty(exports2, "skipLast", {
      enumerable: true,
      get: function () {
        return skipLast_js_1.skipLast;
      }
    });
    var skipUntil_js_1 = require_skipUntil();
    Object.defineProperty(exports2, "skipUntil", {
      enumerable: true,
      get: function () {
        return skipUntil_js_1.skipUntil;
      }
    });
    var skipWhile_js_1 = require_skipWhile();
    Object.defineProperty(exports2, "skipWhile", {
      enumerable: true,
      get: function () {
        return skipWhile_js_1.skipWhile;
      }
    });
    var startWith_js_1 = require_startWith();
    Object.defineProperty(exports2, "startWith", {
      enumerable: true,
      get: function () {
        return startWith_js_1.startWith;
      }
    });
    var subscribeOn_js_1 = require_subscribeOn();
    Object.defineProperty(exports2, "subscribeOn", {
      enumerable: true,
      get: function () {
        return subscribeOn_js_1.subscribeOn;
      }
    });
    var switchAll_js_1 = require_switchAll();
    Object.defineProperty(exports2, "switchAll", {
      enumerable: true,
      get: function () {
        return switchAll_js_1.switchAll;
      }
    });
    var switchMap_js_1 = require_switchMap();
    Object.defineProperty(exports2, "switchMap", {
      enumerable: true,
      get: function () {
        return switchMap_js_1.switchMap;
      }
    });
    var switchMapTo_js_1 = require_switchMapTo();
    Object.defineProperty(exports2, "switchMapTo", {
      enumerable: true,
      get: function () {
        return switchMapTo_js_1.switchMapTo;
      }
    });
    var switchScan_js_1 = require_switchScan();
    Object.defineProperty(exports2, "switchScan", {
      enumerable: true,
      get: function () {
        return switchScan_js_1.switchScan;
      }
    });
    var take_js_1 = require_take();
    Object.defineProperty(exports2, "take", {
      enumerable: true,
      get: function () {
        return take_js_1.take;
      }
    });
    var takeLast_js_1 = require_takeLast();
    Object.defineProperty(exports2, "takeLast", {
      enumerable: true,
      get: function () {
        return takeLast_js_1.takeLast;
      }
    });
    var takeUntil_js_1 = require_takeUntil();
    Object.defineProperty(exports2, "takeUntil", {
      enumerable: true,
      get: function () {
        return takeUntil_js_1.takeUntil;
      }
    });
    var takeWhile_js_1 = require_takeWhile();
    Object.defineProperty(exports2, "takeWhile", {
      enumerable: true,
      get: function () {
        return takeWhile_js_1.takeWhile;
      }
    });
    var tap_js_1 = require_tap();
    Object.defineProperty(exports2, "tap", {
      enumerable: true,
      get: function () {
        return tap_js_1.tap;
      }
    });
    var throttle_js_1 = require_throttle();
    Object.defineProperty(exports2, "throttle", {
      enumerable: true,
      get: function () {
        return throttle_js_1.throttle;
      }
    });
    var throttleTime_js_1 = require_throttleTime();
    Object.defineProperty(exports2, "throttleTime", {
      enumerable: true,
      get: function () {
        return throttleTime_js_1.throttleTime;
      }
    });
    var throwIfEmpty_js_1 = require_throwIfEmpty();
    Object.defineProperty(exports2, "throwIfEmpty", {
      enumerable: true,
      get: function () {
        return throwIfEmpty_js_1.throwIfEmpty;
      }
    });
    var timeInterval_js_1 = require_timeInterval();
    Object.defineProperty(exports2, "timeInterval", {
      enumerable: true,
      get: function () {
        return timeInterval_js_1.timeInterval;
      }
    });
    var timeout_js_2 = require_timeout();
    Object.defineProperty(exports2, "timeout", {
      enumerable: true,
      get: function () {
        return timeout_js_2.timeout;
      }
    });
    var timeoutWith_js_1 = require_timeoutWith();
    Object.defineProperty(exports2, "timeoutWith", {
      enumerable: true,
      get: function () {
        return timeoutWith_js_1.timeoutWith;
      }
    });
    var timestamp_js_1 = require_timestamp();
    Object.defineProperty(exports2, "timestamp", {
      enumerable: true,
      get: function () {
        return timestamp_js_1.timestamp;
      }
    });
    var toArray_js_1 = require_toArray();
    Object.defineProperty(exports2, "toArray", {
      enumerable: true,
      get: function () {
        return toArray_js_1.toArray;
      }
    });
    var window_js_1 = require_window();
    Object.defineProperty(exports2, "window", {
      enumerable: true,
      get: function () {
        return window_js_1.window;
      }
    });
    var windowCount_js_1 = require_windowCount();
    Object.defineProperty(exports2, "windowCount", {
      enumerable: true,
      get: function () {
        return windowCount_js_1.windowCount;
      }
    });
    var windowTime_js_1 = require_windowTime();
    Object.defineProperty(exports2, "windowTime", {
      enumerable: true,
      get: function () {
        return windowTime_js_1.windowTime;
      }
    });
    var windowToggle_js_1 = require_windowToggle();
    Object.defineProperty(exports2, "windowToggle", {
      enumerable: true,
      get: function () {
        return windowToggle_js_1.windowToggle;
      }
    });
    var windowWhen_js_1 = require_windowWhen();
    Object.defineProperty(exports2, "windowWhen", {
      enumerable: true,
      get: function () {
        return windowWhen_js_1.windowWhen;
      }
    });
    var withLatestFrom_js_1 = require_withLatestFrom();
    Object.defineProperty(exports2, "withLatestFrom", {
      enumerable: true,
      get: function () {
        return withLatestFrom_js_1.withLatestFrom;
      }
    });
    var zipAll_js_1 = require_zipAll();
    Object.defineProperty(exports2, "zipAll", {
      enumerable: true,
      get: function () {
        return zipAll_js_1.zipAll;
      }
    });
    var zipWith_js_1 = require_zipWith();
    Object.defineProperty(exports2, "zipWith", {
      enumerable: true,
      get: function () {
        return zipWith_js_1.zipWith;
      }
    });
  }
});
function asyncMap(array3, selector, options2) {
  const {
    max = 4
  } = options2 ?? {};
  const promiseSelToObs = k2 => (0, import_rxjs.defer)(() => (0, import_rxjs.from)(selector(k2)).pipe((0, import_rxjs.map)(v2 => ({
    k: k2,
    v: v2
  }))));
  const ret = (0, import_rxjs.from)(array3).pipe((0, import_rxjs.map)(promiseSelToObs), (0, import_rxjs.mergeAll)(max), (0, import_rxjs.reduce)((acc, kvp) => {
    acc.set(kvp.k, kvp.v);
    return acc;
  }, new Map()));
  return (0, import_rxjs.firstValueFrom)(ret);
}
async function asyncMapValues(array3, selector, options2) {
  const {
    max = 4
  } = options2 ?? {};
  const promiseSelToObs = idx => (0, import_rxjs.defer)(() => (0, import_rxjs.from)(selector(array3[idx])).pipe((0, import_rxjs.map)(v2 => ({
    idx,
    v: v2
  }))));
  const ret = (0, import_rxjs.from)(array3.map((_2, idx) => idx)).pipe((0, import_rxjs.map)(promiseSelToObs), (0, import_rxjs.mergeAll)(max), (0, import_rxjs.reduce)((acc, kvp) => {
    acc[kvp.idx] = kvp.v;
    return acc;
  }, []));
  return (0, import_rxjs.firstValueFrom)(ret);
}
function delay(ms2) {
  return new Promise(resolve31 => {
    setTimeout(resolve31, ms2);
  });
}
function abortableDelay(ms2, signal) {
  return new Promise(resolve31 => {
    if (signal.aborted) {
      resolve31();
      return;
    }
    const onAbort = () => {
      clearTimeout(timer2);
      resolve31();
    };
    const timer2 = setTimeout(() => {
      signal.removeEventListener("abort", onAbort);
      resolve31();
    }, ms2);
    signal.addEventListener("abort", onAbort, {
      once: true
    });
  });
}