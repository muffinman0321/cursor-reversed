var require_operators = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/operators/index.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.min = exports2.mergeWith = exports2.mergeScan = exports2.mergeMapTo = exports2.mergeMap = exports2.mergeAll = exports2.max = exports2.materialize = exports2.mapTo = exports2.map = exports2.last = exports2.isEmpty = exports2.ignoreElements = exports2.groupBy = exports2.first = exports2.findIndex = exports2.find = exports2.finalize = exports2.filter = exports2.expand = exports2.exhaustMap = exports2.exhaustAll = exports2.every = exports2.endWith = exports2.elementAt = exports2.distinctUntilKeyChanged = exports2.distinctUntilChanged = exports2.distinct = exports2.dematerialize = exports2.delayWhen = exports2.delay = exports2.defaultIfEmpty = exports2.debounceTime = exports2.debounce = exports2.count = exports2.connect = exports2.concatWith = exports2.concatMapTo = exports2.concatMap = exports2.concatAll = exports2.combineLatestWith = exports2.combineLatestAll = exports2.catchError = exports2.bufferWhen = exports2.bufferToggle = exports2.bufferTime = exports2.bufferCount = exports2.buffer = exports2.auditTime = exports2.audit = void 0;
    exports2.zipWith = exports2.zipAll = exports2.withLatestFrom = exports2.windowWhen = exports2.windowToggle = exports2.windowTime = exports2.windowCount = exports2.window = exports2.toArray = exports2.timestamp = exports2.timeoutWith = exports2.timeout = exports2.timeInterval = exports2.throwIfEmpty = exports2.throttleTime = exports2.throttle = exports2.tap = exports2.takeWhile = exports2.takeUntil = exports2.takeLast = exports2.take = exports2.switchScan = exports2.switchMapTo = exports2.switchMap = exports2.switchAll = exports2.subscribeOn = exports2.startWith = exports2.skipWhile = exports2.skipUntil = exports2.skipLast = exports2.skip = exports2.single = exports2.shareReplay = exports2.share = exports2.sequenceEqual = exports2.scan = exports2.sampleTime = exports2.sample = exports2.retryWhen = exports2.retry = exports2.repeatWhen = exports2.repeat = exports2.reduce = exports2.raceWith = exports2.partition = exports2.pairwise = exports2.onErrorResumeNextWith = exports2.observeOn = void 0;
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
    var partition_js_1 = require_partition2();
    Object.defineProperty(exports2, "partition", {
      enumerable: true,
      get: function () {
        return partition_js_1.partition;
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
    var timeout_js_1 = require_timeout();
    Object.defineProperty(exports2, "timeout", {
      enumerable: true,
      get: function () {
        return timeout_js_1.timeout;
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
function spawn(exe, params, opts) {
  opts = opts ?? {};
  const spawnObs = new import_rxjs2.Observable(subj => {
    const {
      encoding,
      timeout: timeout2,
      ...spawnOpts
    } = opts;
    const {
      cmd,
      args
    } = findActualExecutable(exe, params);
    const stdinObs = spawnOpts.stdin;
    if (stdinObs) {
      delete spawnOpts.stdin;
      spawnOpts.stdio ??= ["pipe", "pipe", "pipe"];
    }
    spawnOpts.stdio ??= ["ignore", "pipe", "pipe"];
    const proc = (0, import_node_child_process.spawn)(cmd, args, spawnOpts);
    if (opts.processInfo && proc.pid !== void 0) {
      opts.processInfo.pid = proc.pid;
    }
    let timeoutHandle = null;
    if (timeout2 && timeout2 > 0) {
      timeoutHandle = setTimeout(() => {
        if (!proc.killed) {
          proc.kill();
        }
        const error3 = new SpawnError(`Process timed out after ${timeout2}ms`, -1, cmd, args);
        subj.error(error3);
      }, timeout2);
    }
    const bufHandler = source => b2 => {
      if (b2.length < 1) {
        return;
      }
      if (opts.echoOutput) {
        (source === "stdout" ? process.stdout : process.stderr).write(b2);
      }
      let chunk = "<< String sent back was too long >>";
      try {
        if (typeof b2 === "string") {
          chunk = b2.toString();
        } else {
          chunk = b2.toString(encoding || "utf8");
        }
      } catch {
        chunk = `<< Lost chunk of process output for ${exe} - length was ${b2.length}>>`;
      }
      subj.next({
        source,
        text: chunk
      });
    };
    const ret = new import_rxjs2.Subscription();
    if (stdinObs) {
      if (proc.stdin) {
        const stdin = proc.stdin;
        ret.add(stdinObs.subscribe({
          next: x => stdin.write(x),
          error: subj.error.bind(subj),
          complete: () => stdin.end()
        }));
      } else {
        subj.error(new Error(`opts.stdio conflicts with provided spawn opts.stdin observable, 'pipe' is required`));
      }
    }
    let stderrCompleted = null;
    let stdoutCompleted = null;
    let noClose = false;
    if (proc.stdout) {
      stdoutCompleted = new import_rxjs2.AsyncSubject();
      proc.stdout.on("data", bufHandler("stdout"));
      proc.stdout.on("close", () => {
        stdoutCompleted.next(true);
        stdoutCompleted.complete();
      });
    } else {
      stdoutCompleted = (0, import_rxjs2.of)(true);
    }
    if (proc.stderr) {
      stderrCompleted = new import_rxjs2.AsyncSubject();
      proc.stderr.on("data", bufHandler("stderr"));
      proc.stderr.on("close", () => {
        stderrCompleted.next(true);
        stderrCompleted.complete();
      });
    } else {
      stderrCompleted = (0, import_rxjs2.of)(true);
    }
    proc.on("error", e => {
      noClose = true;
      if (timeoutHandle) {
        clearTimeout(timeoutHandle);
      }
      subj.error(e);
    });
    proc.on("close", code => {
      noClose = true;
      if (timeoutHandle) {
        clearTimeout(timeoutHandle);
      }
      const pipesClosed = (0, import_rxjs2.merge)(stdoutCompleted, stderrCompleted).pipe((0, import_operators.reduce)(_acc => true, true));
      if (code === 0) {
        pipesClosed.subscribe(() => subj.complete());
      } else {
        pipesClosed.subscribe(() => {
          const error3 = new SpawnError(`Process failed with exit code: ${code}`, code, cmd, args);
          subj.error(error3);
        });
      }
    });
    ret.add(new import_rxjs2.Subscription(() => {
      if (noClose) {
        return;
      }
      if (timeoutHandle) {
        clearTimeout(timeoutHandle);
      }
      proc.kill();
    }));
    return ret;
  });
  let resultObs = spawnObs;
  if (opts.retries && opts.retries > 0) {
    const retryCount = opts.retries;
    const delay3 = opts.retryDelay ?? 1e3;
    resultObs = resultObs.pipe((0, import_operators.retry)({
      count: retryCount,
      delay: (error3, _retryIndex) => {
        if (error3 instanceof SpawnError && error3.exitCode !== 0) {
          return (0, import_rxjs2.timer)(delay3);
        }
        throw error3;
      }
    }));
  }
  return opts.split ? resultObs : resultObs.pipe((0, import_operators.map)(x => x?.text));
}
function wrapObservableInPromise(obs) {
  return new Promise((res, rej) => {
    let out = "";
    obs.subscribe({
      next: x => {
        out += x;
      },
      error: e => {
        if (e instanceof SpawnError) {
          const err = new SpawnError(`${out}
${e.message}`, e.exitCode, e.command, e.args, out, e.stderr);
          rej(err);
        } else {
          const err = new Error(`${out}
${e instanceof Error ? e.message : String(e)}`);
          rej(err);
        }
      },
      complete: () => res(out)
    });
  });
}
function wrapObservableInSplitPromise(obs) {
  return new Promise((res, rej) => {
    let out = "";
    let err = "";
    obs.subscribe({
      next: x => {
        if (x.source === "stdout") {
          out += x.text;
        } else {
          err += x.text;
        }
      },
      error: e => {
        if (e instanceof SpawnError) {
          const error3 = new SpawnError(`${out}
${e.message}`, e.exitCode, e.command, e.args, out, err);
          rej(error3);
        } else {
          const error3 = new Error(`${out}
${e instanceof Error ? e.message : String(e)}`);
          rej(error3);
        }
      },
      complete: () => res([out, err])
    });
  });
}
function spawnPromise(exe, params, opts) {
  if (opts?.split) {
    return wrapObservableInSplitPromise(spawn(exe, params, {
      ...(opts ?? {}),
      split: true
    }));
  }
  return wrapObservableInPromise(spawn(exe, params, {
    ...(opts ?? {}),
    split: false
  }));
}
var import_node_child_process, import_rxjs2, import_operators, SpawnError;
var init_spawn_promise = __esm({
  "../utils/dist/spawn-promise.js"() {
    "use strict";

    import_node_child_process = require("node:child_process");
    import_rxjs2 = __toESM(require_cjs(), 1);
    import_operators = __toESM(require_operators(), 1);
    init_find_executable();
    SpawnError = class _SpawnError extends Error {
      constructor(message, exitCode, command, args, stdout, stderr) {
        super(message);
        this.name = "SpawnError";
        this.exitCode = exitCode;
        this.code = exitCode;
        this.stdout = stdout;
        this.stderr = stderr;
        this.command = command;
        this.args = args;
        if (Error.captureStackTrace) {
          Error.captureStackTrace(this, _SpawnError);
        }
      }
    };
  }
});
function readKernelBytes(size) {
  if (urandomUnavailable) {
    return void 0;
  }
  try {
    if (urandomFd === void 0) {
      urandomFd = (0, import_node_fs5.openSync)(URANDOM_PATH, "r");
    }
    const bytes = Buffer.alloc(size);
    let offset = 0;
    while (offset < size) {
      const n = (0, import_node_fs5.readSync)(urandomFd, bytes, offset, size - offset, null);
      if (n <= 0) {
        return void 0;
      }
      offset += n;
    }
    return bytes;
  } catch {
    urandomUnavailable = true;
    if (urandomFd !== void 0) {
      try {
        (0, import_node_fs5.closeSync)(urandomFd);
      } catch {}
      urandomFd = void 0;
    }
    return void 0;
  }
}
function formatV4(bytes) {
  const version4 = bytes[6] ?? 0;
  const variant = bytes[8] ?? 0;
  bytes[6] = version4 & 15 | 64;
  bytes[8] = variant & 63 | 128;
  const hex = bytes.toString("hex");
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;
}
function freshUuid() {
  const bytes = readKernelBytes(16);
  if (bytes === void 0) {
    return (0, import_node_crypto2.randomUUID)({
      disableEntropyCache: true
    });
  }
  return formatV4(bytes);
}
var import_node_crypto2, import_node_fs5, URANDOM_PATH, urandomFd, urandomUnavailable;
var init_fresh_uuid = __esm({
  "../utils/dist/fresh-uuid.js"() {
    "use strict";

    import_node_crypto2 = require("node:crypto");
    import_node_fs5 = require("node:fs");
    URANDOM_PATH = "/dev/urandom";
    urandomUnavailable = false;
  }
});
function tokenizeAllowlistValue(value) {
  return value.trim().split(/\s+/).filter(Boolean);
}
function getFirstAllowlistToken(value) {
  const trimmedValue = value.trim();
  const openingQuote = trimmedValue[0];
  if (openingQuote === '"' || openingQuote === "'") {
    const closingQuoteIndex = trimmedValue.indexOf(openingQuote, 1);
    if (closingQuoteIndex !== -1) {
      return trimmedValue.slice(0, closingQuoteIndex + 1);
    }
  }
  return tokenizeAllowlistValue(trimmedValue)[0];
}
function isTerminalShellInterpreterAllowlistCandidate(value) {
  const firstToken = getFirstAllowlistToken(value);
  if (!firstToken) {
    return false;
  }
  const unquotedToken = firstToken.replace(/^["']|["']$/g, "");
  const pathSegments = unquotedToken.replaceAll("\\", "/").split("/");
  const executableName = (pathSegments[pathSegments.length - 1] ?? "").replace(/\.exe$/i, "").toLowerCase();
  return TERMINAL_SHELL_INTERPRETER_NAMES.has(executableName);
}
function tokensArePositionalPrefix(candidateTokens, targetTokens) {
  if (candidateTokens.length > targetTokens.length) return false;
  for (let k2 = 0; k2 < candidateTokens.length; k2++) {
    if (candidateTokens[k2] !== targetTokens[k2]) return false;
  }
  return true;
}
function compareTerminalAllowlistOptions(a, b2) {
  return a.commandName.localeCompare(b2.commandName);
}
function buildTerminalAllowlistState(values) {
  const seen = new Set();
  const options2 = [];
  for (const rawValue of values) {
    const value = rawValue.trim();
    if (!value || seen.has(value)) {
      continue;
    }
    seen.add(value);
    const tokens = tokenizeAllowlistValue(value);
    const commandName = tokens[0] ?? value;
    options2.push({
      id: value,
      label: value,
      value,
      commandName,
      tokenCount: tokens.length,
      indentLevel: 0,
      tokens,
      ancestorIds: [value]
    });
  }
  options2.sort(compareTerminalAllowlistOptions);
  for (let i = 0; i < options2.length; i++) {
    const option = options2[i];
    const optionTokenSet = new Set(option.tokens);
    let bestAncestor;
    let bestAncestorIsPositionalPrefix = false;
    for (let j2 = 0; j2 < i; j2++) {
      const candidate = options2[j2];
      if (candidate.commandName !== option.commandName) continue;
      if (candidate.tokenCount >= option.tokenCount) continue;
      let allTokensPresent = true;
      for (const token of candidate.tokens) {
        if (!optionTokenSet.has(token)) {
          allTokensPresent = false;
          break;
        }
      }
      if (!allTokensPresent) continue;
      const candidateIsPositionalPrefix = tokensArePositionalPrefix(candidate.tokens, option.tokens);
      if (bestAncestor === void 0) {
        bestAncestor = candidate;
        bestAncestorIsPositionalPrefix = candidateIsPositionalPrefix;
        continue;
      }
      if (candidate.tokenCount > bestAncestor.tokenCount) {
        bestAncestor = candidate;
        bestAncestorIsPositionalPrefix = candidateIsPositionalPrefix;
        continue;
      }
      if (candidate.tokenCount === bestAncestor.tokenCount && candidateIsPositionalPrefix && !bestAncestorIsPositionalPrefix) {
        bestAncestor = candidate;
        bestAncestorIsPositionalPrefix = true;
      }
    }
    if (bestAncestor !== void 0) {
      option.indentLevel = bestAncestor.indentLevel + 1;
      option.ancestorIds = [...bestAncestor.ancestorIds, option.id];
    }
  }
  const defaultSelectedOptionIds = options2.filter(option => !options2.some(other => other.id !== option.id && other.tokenCount < option.tokenCount && tokensArePositionalPrefix(other.tokens, option.tokens))).map(option => option.id);
  return {
    options: options2,
    defaultSelectedOptionIds
  };
}
function getTopLevelAllowlistCommand(optionId) {
  return optionId.split(" ")[0] ?? optionId;
}
function resolveDefaultAllowlistSelection(candidates, suggestedEntries) {
  const allowlistState = buildTerminalAllowlistState(candidates);
  const defaultSelectedIds = [...allowlistState.defaultSelectedOptionIds];
  if (!suggestedEntries || suggestedEntries.length === 0) {
    return {
      defaultSelectedOptionIds: defaultSelectedIds,
      hasClassifierSuggestions: false
    };
  }
  const classifierMatchedIds = [];
  const commandsWithClassifierSuggestions = new Set();
  for (const suggestion of suggestedEntries) {
    const exactMatch = allowlistState.options.find(o => o.id === suggestion);
    if (exactMatch) {
      classifierMatchedIds.push(exactMatch.id);
      commandsWithClassifierSuggestions.add(getTopLevelAllowlistCommand(exactMatch.id));
      continue;
    }
    const optionsWhereSuggestionIsPrefix = allowlistState.options.filter(o => o.id.startsWith(`${suggestion} `) || o.id === suggestion);
    const optionsThatArePrefixOfSuggestion = allowlistState.options.filter(o => suggestion.startsWith(`${o.id} `) || suggestion === o.id);
    if (optionsThatArePrefixOfSuggestion.length > 0) {
      const longestMatch = optionsThatArePrefixOfSuggestion.reduce((a, b2) => a.id.length > b2.id.length ? a : b2);
      classifierMatchedIds.push(longestMatch.id);
      commandsWithClassifierSuggestions.add(getTopLevelAllowlistCommand(longestMatch.id));
    } else if (optionsWhereSuggestionIsPrefix.length > 0) {
      const shortestMatch = optionsWhereSuggestionIsPrefix.reduce((a, b2) => a.id.length < b2.id.length ? a : b2);
      classifierMatchedIds.push(shortestMatch.id);
      commandsWithClassifierSuggestions.add(getTopLevelAllowlistCommand(shortestMatch.id));
    }
  }
  if (classifierMatchedIds.length === 0) {
    return {
      defaultSelectedOptionIds: defaultSelectedIds,
      hasClassifierSuggestions: false
    };
  }
  const heuristicDefaultsToKeep = defaultSelectedIds.filter(id => !commandsWithClassifierSuggestions.has(getTopLevelAllowlistCommand(id)));
  return {
    defaultSelectedOptionIds: [...new Set([...heuristicDefaultsToKeep, ...classifierMatchedIds])],
    hasClassifierSuggestions: true
  };
}
function resolveDefaultAllowlistOptionIds(candidates, suggestedEntries) {
  return resolveDefaultAllowlistSelection(candidates, suggestedEntries).defaultSelectedOptionIds;
}
var TERMINAL_SHELL_INTERPRETER_NAMES;
var init_terminal_allowlist = __esm({
  "../utils/dist/terminal-allowlist.js"() {
    "use strict";

    TERMINAL_SHELL_INTERPRETER_NAMES = new Set(["ash", "bash", "csh", "dash", "fish", "ksh", "powershell", "pwsh", "sh", "tcsh", "zsh", "cmd"]);
  }
});
var TTLCache;