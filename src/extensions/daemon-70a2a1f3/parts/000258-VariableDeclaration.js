var require_Immediate = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/util/Immediate.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.TestTools = exports2.Immediate = void 0;
    var nextHandle = 1;
    var resolved;
    var activeHandles = {};
    function findAndClearHandle(handle) {
      if (handle in activeHandles) {
        delete activeHandles[handle];
        return true;
      }
      return false;
    }
    exports2.Immediate = {
      setImmediate(cb) {
        const handle = nextHandle++;
        activeHandles[handle] = true;
        if (!resolved) {
          resolved = Promise.resolve();
        }
        resolved.then(() => findAndClearHandle(handle) && cb());
        return handle;
      },
      clearImmediate(handle) {
        findAndClearHandle(handle);
      }
    };
    exports2.TestTools = {
      pending() {
        return Object.keys(activeHandles).length;
      }
    };
  }
});
var require_immediateProvider = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/scheduler/immediateProvider.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.immediateProvider = void 0;
    var Immediate_js_1 = require_Immediate();
    var {
      setImmediate: setImmediate2,
      clearImmediate: clearImmediate2
    } = Immediate_js_1.Immediate;
    exports2.immediateProvider = {
      setImmediate(...args) {
        const {
          delegate
        } = exports2.immediateProvider;
        return (delegate?.setImmediate || setImmediate2)(...args);
      },
      clearImmediate(handle) {
        const {
          delegate
        } = exports2.immediateProvider;
        return (delegate?.clearImmediate || clearImmediate2)(handle);
      },
      delegate: void 0
    };
  }
});
var require_AsapAction = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/scheduler/AsapAction.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.AsapAction = void 0;
    var AsyncAction_js_1 = require_AsyncAction();
    var immediateProvider_js_1 = require_immediateProvider();
    var AsapAction = class extends AsyncAction_js_1.AsyncAction {
      scheduler;
      work;
      constructor(scheduler, work) {
        super(scheduler, work);
        this.scheduler = scheduler;
        this.work = work;
      }
      requestAsyncId(scheduler, id, delay3 = 0) {
        if (delay3 !== null && delay3 > 0) {
          return super.requestAsyncId(scheduler, id, delay3);
        }
        scheduler.actions.push(this);
        return scheduler._scheduled || (scheduler._scheduled = immediateProvider_js_1.immediateProvider.setImmediate(scheduler.flush.bind(scheduler, void 0)));
      }
      recycleAsyncId(scheduler, id, delay3 = 0) {
        if (delay3 != null ? delay3 > 0 : this.delay > 0) {
          return super.recycleAsyncId(scheduler, id, delay3);
        }
        const {
          actions
        } = scheduler;
        if (id != null && actions[actions.length - 1]?.id !== id) {
          immediateProvider_js_1.immediateProvider.clearImmediate(id);
          if (scheduler._scheduled === id) {
            scheduler._scheduled = void 0;
          }
        }
        return void 0;
      }
    };
    exports2.AsapAction = AsapAction;
  }
});
var require_Scheduler = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/Scheduler.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.Scheduler = void 0;
    var dateTimestampProvider_js_1 = require_dateTimestampProvider();
    var Scheduler = class _Scheduler {
      schedulerActionCtor;
      static now = dateTimestampProvider_js_1.dateTimestampProvider.now;
      constructor(schedulerActionCtor, now2 = _Scheduler.now) {
        this.schedulerActionCtor = schedulerActionCtor;
        this.now = now2;
      }
      now;
      schedule(work, delay3 = 0, state) {
        return new this.schedulerActionCtor(this, work).schedule(state, delay3);
      }
    };
    exports2.Scheduler = Scheduler;
  }
});
var require_AsyncScheduler = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/scheduler/AsyncScheduler.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.AsyncScheduler = void 0;
    var Scheduler_js_1 = require_Scheduler();
    var AsyncScheduler = class extends Scheduler_js_1.Scheduler {
      actions = [];
      _active = false;
      _scheduled;
      constructor(SchedulerAction, now2 = Scheduler_js_1.Scheduler.now) {
        super(SchedulerAction, now2);
      }
      flush(action) {
        const {
          actions
        } = this;
        if (this._active) {
          actions.push(action);
          return;
        }
        let error3;
        this._active = true;
        do {
          if (error3 = action.execute(action.state, action.delay)) {
            break;
          }
        } while (action = actions.shift());
        this._active = false;
        if (error3) {
          while (action = actions.shift()) {
            action.unsubscribe();
          }
          throw error3;
        }
      }
    };
    exports2.AsyncScheduler = AsyncScheduler;
  }
});
var require_AsapScheduler = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/scheduler/AsapScheduler.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.AsapScheduler = void 0;
    var AsyncScheduler_js_1 = require_AsyncScheduler();
    var AsapScheduler = class extends AsyncScheduler_js_1.AsyncScheduler {
      flush(action) {
        this._active = true;
        const flushId = this._scheduled;
        this._scheduled = void 0;
        const {
          actions
        } = this;
        let error3;
        action = action || actions.shift();
        do {
          if (error3 = action.execute(action.state, action.delay)) {
            break;
          }
        } while ((action = actions[0]) && action.id === flushId && actions.shift());
        this._active = false;
        if (error3) {
          while ((action = actions[0]) && action.id === flushId && actions.shift()) {
            action.unsubscribe();
          }
          throw error3;
        }
      }
    };
    exports2.AsapScheduler = AsapScheduler;
  }
});
var require_asap = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/scheduler/asap.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.asapScheduler = void 0;
    var AsapAction_js_1 = require_AsapAction();
    var AsapScheduler_js_1 = require_AsapScheduler();
    exports2.asapScheduler = new AsapScheduler_js_1.AsapScheduler(AsapAction_js_1.AsapAction);
  }
});
var require_async = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/scheduler/async.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.asyncScheduler = void 0;
    var AsyncAction_js_1 = require_AsyncAction();
    var AsyncScheduler_js_1 = require_AsyncScheduler();
    exports2.asyncScheduler = new AsyncScheduler_js_1.AsyncScheduler(AsyncAction_js_1.AsyncAction);
  }
});
var require_QueueAction = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/scheduler/QueueAction.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.QueueAction = void 0;
    var AsyncAction_js_1 = require_AsyncAction();
    var QueueAction = class extends AsyncAction_js_1.AsyncAction {
      scheduler;
      work;
      constructor(scheduler, work) {
        super(scheduler, work);
        this.scheduler = scheduler;
        this.work = work;
      }
      schedule(state, delay3 = 0) {
        if (delay3 > 0) {
          return super.schedule(state, delay3);
        }
        this.delay = delay3;
        this.state = state;
        this.scheduler.flush(this);
        return this;
      }
      execute(state, delay3) {
        return delay3 > 0 || this.closed ? super.execute(state, delay3) : this._execute(state, delay3);
      }
      requestAsyncId(scheduler, id, delay3 = 0) {
        if (delay3 != null && delay3 > 0 || delay3 == null && this.delay > 0) {
          return super.requestAsyncId(scheduler, id, delay3);
        }
        scheduler.flush(this);
        return 0;
      }
    };
    exports2.QueueAction = QueueAction;
  }
});
var require_QueueScheduler = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/scheduler/QueueScheduler.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.QueueScheduler = void 0;
    var AsyncScheduler_js_1 = require_AsyncScheduler();
    var QueueScheduler = class extends AsyncScheduler_js_1.AsyncScheduler {};
    exports2.QueueScheduler = QueueScheduler;
  }
});
var require_queue = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/scheduler/queue.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.queueScheduler = void 0;
    var QueueAction_js_1 = require_QueueAction();
    var QueueScheduler_js_1 = require_QueueScheduler();
    exports2.queueScheduler = new QueueScheduler_js_1.QueueScheduler(QueueAction_js_1.QueueAction);
  }
});
var require_AnimationFrameAction = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/scheduler/AnimationFrameAction.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.AnimationFrameAction = void 0;
    var AsyncAction_js_1 = require_AsyncAction();
    var animationFrameProvider_js_1 = require_animationFrameProvider();
    var AnimationFrameAction = class extends AsyncAction_js_1.AsyncAction {
      scheduler;
      work;
      constructor(scheduler, work) {
        super(scheduler, work);
        this.scheduler = scheduler;
        this.work = work;
      }
      requestAsyncId(scheduler, id, delay3 = 0) {
        if (delay3 !== null && delay3 > 0) {
          return super.requestAsyncId(scheduler, id, delay3);
        }
        scheduler.actions.push(this);
        return scheduler._scheduled || (scheduler._scheduled = animationFrameProvider_js_1.animationFrameProvider.requestAnimationFrame(() => scheduler.flush(void 0)));
      }
      recycleAsyncId(scheduler, id, delay3 = 0) {
        if (delay3 != null ? delay3 > 0 : this.delay > 0) {
          return super.recycleAsyncId(scheduler, id, delay3);
        }
        const {
          actions
        } = scheduler;
        if (id != null && actions[actions.length - 1]?.id !== id) {
          animationFrameProvider_js_1.animationFrameProvider.cancelAnimationFrame(id);
          scheduler._scheduled = void 0;
        }
        return void 0;
      }
    };
    exports2.AnimationFrameAction = AnimationFrameAction;
  }
});
var require_AnimationFrameScheduler = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/scheduler/AnimationFrameScheduler.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.AnimationFrameScheduler = void 0;
    var AsyncScheduler_js_1 = require_AsyncScheduler();
    var AnimationFrameScheduler = class extends AsyncScheduler_js_1.AsyncScheduler {
      flush(action) {
        this._active = true;
        const flushId = this._scheduled;
        this._scheduled = void 0;
        const {
          actions
        } = this;
        let error3;
        action = action || actions.shift();
        do {
          if (error3 = action.execute(action.state, action.delay)) {
            break;
          }
        } while ((action = actions[0]) && action.id === flushId && actions.shift());
        this._active = false;
        if (error3) {
          while ((action = actions[0]) && action.id === flushId && actions.shift()) {
            action.unsubscribe();
          }
          throw error3;
        }
      }
    };
    exports2.AnimationFrameScheduler = AnimationFrameScheduler;
  }
});
var require_animationFrame = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/scheduler/animationFrame.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.animationFrameScheduler = void 0;
    var AnimationFrameAction_js_1 = require_AnimationFrameAction();
    var AnimationFrameScheduler_js_1 = require_AnimationFrameScheduler();
    exports2.animationFrameScheduler = new AnimationFrameScheduler_js_1.AnimationFrameScheduler(AnimationFrameAction_js_1.AnimationFrameAction);
  }
});
var require_VirtualTimeScheduler = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/scheduler/VirtualTimeScheduler.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.VirtualAction = exports2.VirtualTimeScheduler = void 0;
    var AsyncAction_js_1 = require_AsyncAction();
    var Observable_js_1 = require_Observable();
    var AsyncScheduler_js_1 = require_AsyncScheduler();
    var VirtualTimeScheduler = class extends AsyncScheduler_js_1.AsyncScheduler {
      maxFrames;
      static frameTimeFactor = 10;
      frame = 0;
      index = -1;
      constructor(schedulerActionCtor = VirtualAction, maxFrames = Infinity) {
        super(schedulerActionCtor, () => this.frame);
        this.maxFrames = maxFrames;
      }
      flush() {
        const {
          actions,
          maxFrames
        } = this;
        let error3;
        let action;
        while ((action = actions[0]) && action.delay <= maxFrames) {
          actions.shift();
          this.frame = action.delay;
          if (error3 = action.execute(action.state, action.delay)) {
            break;
          }
        }
        if (error3) {
          while (action = actions.shift()) {
            action.unsubscribe();
          }
          throw error3;
        }
      }
    };
    exports2.VirtualTimeScheduler = VirtualTimeScheduler;
    var VirtualAction = class _VirtualAction extends AsyncAction_js_1.AsyncAction {
      scheduler;
      work;
      index;
      active = true;
      constructor(scheduler, work, index = scheduler.index += 1) {
        super(scheduler, work);
        this.scheduler = scheduler;
        this.work = work;
        this.index = index;
        this.index = scheduler.index = index;
      }
      schedule(state, delay3 = 0) {
        if (Number.isFinite(delay3)) {
          if (!this.id) {
            return super.schedule(state, delay3);
          }
          this.active = false;
          const action = new _VirtualAction(this.scheduler, this.work);
          this.add(action);
          return action.schedule(state, delay3);
        } else {
          return Observable_js_1.Subscription.EMPTY;
        }
      }
      requestAsyncId(scheduler, id, delay3 = 0) {
        this.delay = scheduler.frame + delay3;
        const {
          actions
        } = scheduler;
        actions.push(this);
        actions.sort(_VirtualAction.sortActions);
        return 1;
      }
      recycleAsyncId(scheduler, id, delay3 = 0) {
        return void 0;
      }
      _execute(state, delay3) {
        if (this.active === true) {
          return super._execute(state, delay3);
        }
      }
      static sortActions(a, b2) {
        if (a.delay === b2.delay) {
          if (a.index === b2.index) {
            return 0;
          } else if (a.index > b2.index) {
            return 1;
          } else {
            return -1;
          }
        } else if (a.delay > b2.delay) {
          return 1;
        } else {
          return -1;
        }
      }
    };
    exports2.VirtualAction = VirtualAction;
  }
});
var require_rx = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/util/rx.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.rx = void 0;
    var Observable_js_1 = require_Observable();
    function rx(source, ...fns) {
      return fns.reduce(pipeReducer, (0, Observable_js_1.from)(source));
    }
    exports2.rx = rx;
    function pipeReducer(prev, fn) {
      return fn(prev);
    }
  }
});
var require_pipe = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/util/pipe.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.pipe = void 0;
    function pipe3(...fns) {
      return fns.length === 1 ? fns[0] : input => fns.reduce(pipeReducer, input);
    }
    exports2.pipe = pipe3;
    function pipeReducer(prev, fn) {
      return fn(prev);
    }
  }
});
var require_noop = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/util/noop.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.noop = void 0;
    function noop2() {}
    exports2.noop = noop2;
  }
});
var require_identity = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/util/identity.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.identity = void 0;
    function identity(x) {
      return x;
    }
    exports2.identity = identity;
  }
});
var require_EmptyError = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/util/EmptyError.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.EmptyError = void 0;
    var EmptyError = class extends Error {
      constructor() {
        super("no elements in sequence");
        this.name = "EmptyError";
      }
    };
    exports2.EmptyError = EmptyError;
  }
});
var require_lastValueFrom = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/lastValueFrom.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.lastValueFrom = void 0;
    var EmptyError_js_1 = require_EmptyError();
    function lastValueFrom2(source, config2) {
      const hasConfig = typeof config2 === "object";
      return new Promise((resolve31, reject2) => {
        let _hasValue = false;
        let _value;
        source.subscribe({
          next: value => {
            _value = value;
            _hasValue = true;
          },
          error: reject2,
          complete: () => {
            if (_hasValue) {
              resolve31(_value);
            } else if (hasConfig) {
              resolve31(config2.defaultValue);
            } else {
              reject2(new EmptyError_js_1.EmptyError());
            }
          }
        });
      });
    }
    exports2.lastValueFrom = lastValueFrom2;
  }
});
var require_firstValueFrom = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/firstValueFrom.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.firstValueFrom = void 0;
    var Observable_js_1 = require_Observable();
    var EmptyError_js_1 = require_EmptyError();
    function firstValueFrom2(source, config2) {
      const hasConfig = typeof config2 === "object";
      return new Promise((resolve31, reject2) => {
        const subscriber = new Observable_js_1.Subscriber({
          next: value => {
            resolve31(value);
            subscriber.unsubscribe();
          },
          error: reject2,
          complete: () => {
            if (hasConfig) {
              resolve31(config2.defaultValue);
            } else {
              reject2(new EmptyError_js_1.EmptyError());
            }
          }
        });
        source.subscribe(subscriber);
      });
    }
    exports2.firstValueFrom = firstValueFrom2;
  }
});
var require_ArgumentOutOfRangeError = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/util/ArgumentOutOfRangeError.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.ArgumentOutOfRangeError = void 0;
    var ArgumentOutOfRangeError = class extends Error {
      constructor() {
        super("argument out of range");
        this.name = "ArgumentOutOfRangeError";
      }
    };
    exports2.ArgumentOutOfRangeError = ArgumentOutOfRangeError;
  }
});
var require_NotFoundError = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/util/NotFoundError.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.NotFoundError = void 0;
    var NotFoundError = class extends Error {
      constructor(message) {
        super(message);
        this.name = "NotFoundError";
      }
    };
    exports2.NotFoundError = NotFoundError;
  }
});
var require_SequenceError = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/util/SequenceError.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.SequenceError = void 0;
    var SequenceError = class extends Error {
      constructor(message) {
        super(message);
        this.name = "SequenceError";
      }
    };
    exports2.SequenceError = SequenceError;
  }
});
var require_isDate = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/util/isDate.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.isValidDate = void 0;
    function isValidDate(value) {
      return value instanceof Date && !isNaN(value);
    }
    exports2.isValidDate = isValidDate;
  }
});
var require_executeSchedule = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/util/executeSchedule.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.executeSchedule = void 0;
    function executeSchedule(parentSubscription, scheduler, work, delay3 = 0, repeat = false) {
      if (!parentSubscription.closed) {
        const scheduleSubscription = scheduler.schedule(function () {
          work();
          if (repeat) {
            parentSubscription.add(this.schedule(null, delay3));
          } else {
            this.unsubscribe();
          }
        }, delay3);
        parentSubscription.add(scheduleSubscription);
        if (!repeat) {
          return scheduleSubscription;
        }
      }
    }
    exports2.executeSchedule = executeSchedule;
  }
});
var require_timeout = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/timeout.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.timeout = exports2.TimeoutError = void 0;
    var async_js_1 = require_async();
    var isDate_js_1 = require_isDate();
    var Observable_js_1 = require_Observable();
    var executeSchedule_js_1 = require_executeSchedule();
    var TimeoutError2 = class extends Error {
      info;
      constructor(info2 = null) {
        super("Timeout has occurred");
        this.info = info2;
        this.name = "TimeoutError";
      }
    };
    exports2.TimeoutError = TimeoutError2;
    function timeout2(config2, schedulerArg) {
      const {
        first,
        each,
        with: _with = timeoutErrorFactory,
        scheduler = schedulerArg ?? async_js_1.asyncScheduler,
        meta = null
      } = (0, isDate_js_1.isValidDate)(config2) ? {
        first: config2
      } : typeof config2 === "number" ? {
        each: config2
      } : config2;
      if (first == null && each == null) {
        throw new TypeError("No timeout provided.");
      }
      return source => new Observable_js_1.Observable(destination => {
        let originalSourceSubscription;
        let timerSubscription;
        let lastValue = null;
        let seen = 0;
        const startTimer = delay3 => {
          timerSubscription = (0, executeSchedule_js_1.executeSchedule)(destination, scheduler, () => {
            try {
              originalSourceSubscription.unsubscribe();
              (0, Observable_js_1.from)(_with({
                meta,
                lastValue,
                seen
              })).subscribe(destination);
            } catch (err) {
              destination.error(err);
            }
          }, delay3);
        };
        originalSourceSubscription = source.subscribe((0, Observable_js_1.operate)({
          destination,
          next: value => {
            timerSubscription?.unsubscribe();
            seen++;
            destination.next(lastValue = value);
            each > 0 && startTimer(each);
          },
          finalize: () => {
            timerSubscription?.unsubscribe();
            lastValue = null;
          }
        }));
        !seen && startTimer(first != null ? typeof first === "number" ? first : +first - scheduler.now() : each);
      });
    }
    exports2.timeout = timeout2;
    function timeoutErrorFactory(info2) {
      throw new TimeoutError2(info2);
    }
  }
});
var require_isScheduler = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/util/isScheduler.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.isScheduler = void 0;
    var Observable_js_1 = require_Observable();
    function isScheduler(value) {
      return value && (0, Observable_js_1.isFunction)(value.schedule);
    }
    exports2.isScheduler = isScheduler;
  }
});
var require_map = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/map.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.map = void 0;
    var Observable_js_1 = require_Observable();
    function map4(project2) {
      return source => new Observable_js_1.Observable(destination => {
        let index = 0;
        source.subscribe((0, Observable_js_1.operate)({
          destination,
          next: value => {
            destination.next(project2(value, index++));
          }
        }));
      });
    }
    exports2.map = map4;
  }
});
var require_mapOneOrManyArgs = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/util/mapOneOrManyArgs.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.mapOneOrManyArgs = void 0;
    var map_js_1 = require_map();
    var {
      isArray
    } = Array;
    function callOrApply(fn, args) {
      return isArray(args) ? fn(...args) : fn(args);
    }
    function mapOneOrManyArgs(fn) {
      return (0, map_js_1.map)(args => callOrApply(fn, args));
    }
    exports2.mapOneOrManyArgs = mapOneOrManyArgs;
  }
});
var require_observeOn = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/observeOn.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.observeOn = void 0;
    var executeSchedule_js_1 = require_executeSchedule();
    var Observable_js_1 = require_Observable();
    function observeOn(scheduler, delay3 = 0) {
      return source => new Observable_js_1.Observable(destination => {
        source.subscribe((0, Observable_js_1.operate)({
          destination,
          next: value => (0, executeSchedule_js_1.executeSchedule)(destination, scheduler, () => destination.next(value), delay3),
          error: err => (0, executeSchedule_js_1.executeSchedule)(destination, scheduler, () => destination.error(err), delay3),
          complete: () => (0, executeSchedule_js_1.executeSchedule)(destination, scheduler, () => destination.complete(), delay3)
        }));
      });
    }
    exports2.observeOn = observeOn;
  }
});
var require_subscribeOn = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/subscribeOn.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.subscribeOn = void 0;
    var Observable_js_1 = require_Observable();
    function subscribeOn(scheduler, delay3 = 0) {
      return source => new Observable_js_1.Observable(subscriber => {
        subscriber.add(scheduler.schedule(() => source.subscribe(subscriber), delay3));
      });
    }
    exports2.subscribeOn = subscribeOn;
  }
});
var require_scheduleObservable = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/scheduled/scheduleObservable.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.scheduleObservable = void 0;
    var Observable_js_1 = require_Observable();
    var observeOn_js_1 = require_observeOn();
    var subscribeOn_js_1 = require_subscribeOn();
    function scheduleObservable(input, scheduler) {
      return (0, Observable_js_1.from)(input).pipe((0, subscribeOn_js_1.subscribeOn)(scheduler), (0, observeOn_js_1.observeOn)(scheduler));
    }
    exports2.scheduleObservable = scheduleObservable;
  }
});
var require_schedulePromise = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/scheduled/schedulePromise.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.schedulePromise = void 0;
    var Observable_js_1 = require_Observable();
    var observeOn_js_1 = require_observeOn();
    var subscribeOn_js_1 = require_subscribeOn();
    function schedulePromise(input, scheduler) {
      return (0, Observable_js_1.from)(input).pipe((0, subscribeOn_js_1.subscribeOn)(scheduler), (0, observeOn_js_1.observeOn)(scheduler));
    }
    exports2.schedulePromise = schedulePromise;
  }
});
var require_scheduleArray = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/scheduled/scheduleArray.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.scheduleArray = void 0;
    var Observable_js_1 = require_Observable();
    var executeSchedule_js_1 = require_executeSchedule();
    function scheduleArray(input, scheduler) {
      return new Observable_js_1.Observable(subscriber => {
        let i = 0;
        const emit2 = () => {
          if (i === input.length) {
            subscriber.complete();
          } else {
            subscriber.next(input[i++]);
            (0, executeSchedule_js_1.executeSchedule)(subscriber, scheduler, emit2);
          }
        };
        return (0, executeSchedule_js_1.executeSchedule)(subscriber, scheduler, emit2);
      });
    }
    exports2.scheduleArray = scheduleArray;
  }
});
var require_iterator = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/symbol/iterator.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.iterator = exports2.getSymbolIterator = void 0;
    function getSymbolIterator() {
      if (typeof Symbol !== "function" || !Symbol.iterator) {
        return "@@iterator";
      }
      return Symbol.iterator;
    }
    exports2.getSymbolIterator = getSymbolIterator;
    exports2.iterator = getSymbolIterator();
  }
});
var require_scheduleIterable = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/scheduled/scheduleIterable.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.scheduleIterable = void 0;
    var Observable_js_1 = require_Observable();
    var iterator_js_1 = require_iterator();
    var executeSchedule_js_1 = require_executeSchedule();
    function scheduleIterable(input, scheduler) {
      return new Observable_js_1.Observable(subscriber => {
        let iterator;
        (0, executeSchedule_js_1.executeSchedule)(subscriber, scheduler, () => {
          iterator = input[iterator_js_1.iterator]();
          (0, executeSchedule_js_1.executeSchedule)(subscriber, scheduler, () => {
            let value;
            let done;
            try {
              ({
                value,
                done
              } = iterator.next());
            } catch (err) {
              subscriber.error(err);
              return;
            }
            if (done) {
              subscriber.complete();
            } else {
              subscriber.next(value);
            }
          }, 0, true);
        });
        return () => (0, Observable_js_1.isFunction)(iterator?.return) && iterator.return();
      });
    }
    exports2.scheduleIterable = scheduleIterable;
  }
});
var require_scheduleAsyncIterable = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/scheduled/scheduleAsyncIterable.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.scheduleAsyncIterable = void 0;
    var Observable_js_1 = require_Observable();
    var executeSchedule_js_1 = require_executeSchedule();
    function scheduleAsyncIterable(input, scheduler) {
      if (!input) {
        throw new Error("Iterable cannot be null");
      }
      return new Observable_js_1.Observable(subscriber => {
        (0, executeSchedule_js_1.executeSchedule)(subscriber, scheduler, () => {
          const iterator = input[Symbol.asyncIterator]();
          (0, executeSchedule_js_1.executeSchedule)(subscriber, scheduler, () => {
            iterator.next().then(result => {
              if (result.done) {
                subscriber.complete();
              } else {
                subscriber.next(result.value);
              }
            });
          }, 0, true);
        });
      });
    }
    exports2.scheduleAsyncIterable = scheduleAsyncIterable;
  }
});
var require_scheduleReadableStreamLike = __commonJS({
  "../../node_modules/.pnpm/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/scheduled/scheduleReadableStreamLike.js"(exports2) {
    "use strict";

    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.scheduleReadableStreamLike = void 0;
    var Observable_js_1 = require_Observable();
    var scheduleAsyncIterable_js_1 = require_scheduleAsyncIterable();
    function scheduleReadableStreamLike(input, scheduler) {
      return (0, scheduleAsyncIterable_js_1.scheduleAsyncIterable)((0, Observable_js_1.readableStreamLikeToAsyncGenerator)(input), scheduler);
    }
    exports2.scheduleReadableStreamLike = scheduleReadableStreamLike;
  }
});