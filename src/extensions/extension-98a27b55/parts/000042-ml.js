function ml() {
      return al({
        descriptor: {
          name: "computer_zoom",
          description: `Return a region of the latest screenshot as a separate image at native resolution (up to 4×), so small or dense UI becomes legible. (x1, y1) is the top-left corner and (x2, y2) the bottom-right, inclusive; ${ki}% padding is added; the region may be up to ${P} canvas px on its long edge at any aspect, and one under ${O.width}×${O.height} is widened to it. The result quotes a zoom_id and the image size: pass that zoom_id with x and y in zoom-image pixels to computer_click, computer_move, computer_scroll, or computer_drag. Actions still return a full-canvas screenshot, and a zoom_id describes the screen as it was when taken.`,
          parameters: JSON.stringify({
            type: "object",
            properties: {
              ...qm
            },
            required: ["x1", "y1", "x2", "y2"]
          })
        },
        schema: nm,
        run: async (e, n, a) => {
          if (void 0 === n.zoom) throw new Error("Zoom needs the Windows computer-use sidecar. Read the screenshot instead.");
          const {
              region: t,
              widenedFrom: s
            } = function (e, n) {
              const a = Math.floor(e.x1),
                t = Math.floor(e.x2),
                s = Math.floor(e.y1),
                o = Math.floor(e.y2),
                r = t - a + 1,
                i = o - s + 1;
              if (r >= O.width && i >= O.height) return {
                region: e
              };
              const [m, l] = A({
                  start: a,
                  end: t,
                  minimum: O.width,
                  extent: n.width
                }),
                [c, d] = A({
                  start: s,
                  end: o,
                  minimum: O.height,
                  extent: n.height
                });
              return {
                region: {
                  x1: m,
                  y1: c,
                  x2: l,
                  y2: d
                },
                widenedFrom: {
                  width: r,
                  height: i
                }
              };
            }(a, pi),
            o = await n.zoom(e, t),
            r = await async function (e, n) {
              const a = [{
                type: "text",
                text: e.message.trim().length > 0 ? e.message : n
              }];
              if (void 0 !== e.screenshot) {
                const n = await vr(e.screenshot);
                a.push({
                  type: "image",
                  data: n.data,
                  mimeType: n.mimeType
                });
              }
              return {
                content: a
              };
            }(o, "Zoomed."),
            i = r.content[0];
          return void 0 === s || o.isError || "text" !== i?.type || (i.text = `${i.text} The requested ${s.width}×${s.height} canvas px region was widened to the ${O.width}×${O.height} minimum around it, so the target has its surroundings in view.`), r;
        }
      });
    }
    function ll() {
      return [al({
        descriptor: {
          name: "computer_apps",
          description: "List running macOS apps, frontmost first, with the pid and target_id an app target needs. Regular applications only: Spotlight, Notification Center, and menu extras are unsupported. No permission or screen control is required.",
          parameters: JSON.stringify({
            type: "object",
            properties: {}
          })
        },
        schema: ji,
        run: (e, n) => Qm(e, n, "computer_use_apps_list", void 0, {}, "Listed apps.")
      }), al({
        descriptor: {
          name: "computer_resolve_app",
          description: "Resolve one macOS app by exactly one selector, launching it without activating it if it is not running, and return the pid and target_id for its app target.",
          parameters: JSON.stringify({
            type: "object",
            properties: {
              pid: {
                type: "integer",
                minimum: 1
              },
              bundle_id: {
                type: "string",
                description: 'Bundle identifier, e.g. "com.apple.calculator".'
              },
              app_path: {
                type: "string",
                description: "Path to the .app bundle."
              },
              app_name: {
                type: "string",
                description: 'Localized app name, e.g. "Calculator".'
              }
            },
            oneOf: hm.map(e => ({
              required: [e]
            }))
          })
        },
        schema: vm,
        run: (e, n, a) => Qm(e, n, "computer_use_select_app", void 0, a, "Resolved the app.")
      }), al({
        descriptor: {
          name: "computer_app_state",
          description: 'Read the app\'s accessibility tree as text (no image): one element per line, "[id] ROLE name=… value=… settable actions=…", indented by depth; settable means computer_set_value can replace the value. The last line is the snapshot_id that element actions must quote. Call this when you need the tree (first observe, or a screenshot that omitted snapshot_id). Skip it when a screenshot reused a live snapshot_id. Call again when an action reports the snapshot stale. A line ending in "(+N descendants omitted)" was cut to fit: pass that element_id with the current snapshot_id to expand it, and the new ids join the same snapshot.',
          parameters: JSON.stringify({
            type: "object",
            properties: {
              ...Um,
              ...$m,
              ...jm
            },
            required: ["target"]
          })
        },
        schema: ym,
        run: (e, n, {
          target: a,
          ...t
        }) => Qm(e, n, "computer_use_app_state", a, t, "Read the app state.")
      }), al({
        descriptor: {
          name: "computer_set_value",
          description: "Replace the value of a settable element by id through accessibility, without keystrokes. Returns text only; the snapshot_id stays valid while the tree is unchanged, so fill the other elements from the same computer_screenshot or computer_app_state result. If the edit opens a sheet or replaces rows, the result says the snapshot is stale — take a screenshot or read computer_app_state before using element ids.",
          parameters: JSON.stringify({
            type: "object",
            properties: {
              ...Um,
              ...$m,
              ...jm,
              value: {
                type: "string",
                description: "The new value."
              }
            },
            required: ["target", "element_id", "snapshot_id", "value"]
          })
        },
        schema: Sm,
        run: (e, n, {
          target: a,
          ...t
        }) => Qm(e, n, "computer_use_set_value", a, t, "Set the value.")
      }), al({
        descriptor: {
          name: "computer_app_action",
          description: 'Perform an accessibility action on an element by id: "press" for buttons, links, menu items, checkboxes, and tabs (implied, so not listed), or an entry from the element\'s actions= list such as "show-menu" or "scroll-to-visible". Prefer this over coordinate clicks when the element is in the tree. Returns text only; the snapshot_id stays valid until the tree changes, so act on more elements from the same computer_screenshot or computer_app_state result.',
          parameters: JSON.stringify({
            type: "object",
            properties: {
              ...Um,
              ...$m,
              ...jm,
              action: {
                type: "string",
                description: '"press", or an action name from the element\'s actions= list.'
              }
            },
            required: ["target", "element_id", "snapshot_id", "action"]
          })
        },
        schema: Nm,
        run: (e, n, {
          target: a,
          ...t
        }) => Qm(e, n, "computer_use_perform_secondary_action", a, t, "Performed the action.")
      })];
    }
    const cl = E.Ik({
        step: E.Yj().min(1).max(500),
        expect: E.Yj().min(1).max(500).optional()
      }),
      dl = E.Ik({
        target: Hi,
        step: E.Yj().min(1).max(500).optional(),
        expect: E.Yj().min(1).max(500).optional(),
        steps: E.YO(cl).min(1).max(24).optional(),
        max_steps: E.ai().int().min(1).max(12).optional()
      }).superRefine((e, n) => {
        void 0 === e.step == (void 0 === e.steps) && n.addIssue({
          code: Vo.eq.custom,
          path: ["steps"],
          message: "Pass either step (with optional expect) or steps, not both and not neither."
        });
      });
    const ul = {
      computer_screenshot: {
        loading: "Taking a screenshot",
        success: "Took a screenshot",
        error: "Failed to take a screenshot"
      },
      computer_zoom: {
        loading: "Zooming in on the screenshot",
        success: "Zoomed in on the screenshot",
        error: "Failed to zoom in"
      },
      computer_click: {
        loading: "Clicking",
        success: "Clicked",
        error: "Failed to click"
      },
      computer_move: {
        loading: "Moving the pointer",
        success: "Moved the pointer",
        error: "Failed to move the pointer"
      },
      computer_drag: {
        loading: "Dragging",
        success: "Dragged",
        error: "Failed to drag"
      },
      computer_type: {
        loading: "Typing",
        success: "Typed",
        error: "Failed to type"
      },
      computer_key: {
        loading: "Pressing keys",
        success: "Pressed keys",
        error: "Failed to press keys"
      },
      computer_scroll: {
        loading: "Scrolling",
        success: "Scrolled",
        error: "Failed to scroll"
      },
      computer_wait: {
        loading: "Waiting",
        success: "Waited",
        error: "Failed to wait"
      },
      computer_check_permissions: {
        loading: "Checking permissions",
        success: "Checked permissions",
        error: "Failed to check permissions"
      },
      computer_start_control: {
        loading: "Starting remote control",
        success: "Started remote control",
        error: "Failed to start remote control"
      },
      computer_release_control: {
        loading: "Releasing remote control",
        success: "Released remote control",
        error: "Failed to release remote control"
      },
      computer_apps: {
        loading: "Listing open apps",
        success: "Listed open apps",
        error: "Failed to list open apps"
      },
      computer_resolve_app: {
        loading: "Finding the app",
        success: "Found the app",
        error: "Failed to find the app"
      },
      computer_app_state: {
        loading: "Reading the app's UI",
        success: "Read the app's UI",
        error: "Failed to read the app's UI"
      },
      computer_set_value: {
        loading: "Setting a value",
        success: "Set a value",
        error: "Failed to set a value"
      },
      computer_app_action: {
        loading: "Performing a UI action",
        success: "Performed a UI action",
        error: "Failed to perform a UI action"
      },
      [vi]: {
        loading: "Running UI actions",
        success: "Ran UI actions",
        error: "Failed to run UI actions"
      },
      [yi]: {
        loading: "Carrying out UI steps",
        success: "Carried out UI steps",
        error: "Failed to carry out UI steps"
      }
    };
    function pl(e) {
      return ol({
        companionScope: _i && (e?.companionDefault ?? !0),
        batch: e?.batch ?? !1,
        attempt: e?.attempt ?? !1
      }).map(e => function (e) {
        const n = ul[e.name];
        return n ? {
          ...e,
          _meta: {
            transcriptDisplay: n
          }
        } : e;
      }(e.descriptor));
    }
    pl();
    const Tl = "win32" === process.platform,
      _l = new Set(["computer_click", "computer_move", "computer_drag", "computer_type", "computer_key", "computer_scroll", "computer_batch"]);
    class gl {
      constructor(e, n) {
        this.sidecar = e, this.inflight = new Set(), this.calls = 0, this.options = {
          delay: n?.delay ?? ua,
          preflight: n?.preflight ?? (() => Promise.resolve()),
          companionDefault: n?.companionDefault ?? _i,
          turnLease: n?.turnLease ?? Tl,
          batch: n?.batch ?? (() => Promise.resolve(!1)),
          attempt: n?.attempt,
          screenshotDirectory: n?.screenshotDirectory ?? _.join((0, v.tmpdir)(), "cursor", "screenshots")
        }, this.tools = ol({
          companionScope: _i && this.options.companionDefault,
          batch: hi,
          attempt: void 0 !== this.options.attempt
        });
      }
      async offered(e) {
        const n = e.descriptor.name === vi ? this.options.batch : e.descriptor.name === yi ? this.options.attempt?.enabled : void 0;
        if (void 0 === n) return !0;
        try {
          return await n();
        } catch {
          return !1;
        }
      }
      async dispose(e) {
        this.lease = void 0, await this.sidecar.dispose?.(e);
      }
      async onTurnEnded(e, n) {
        const a = this.calls;
        await Promise.all([...this.inflight]);
        const t = this.lease;
        void 0 === t || t.conversation !== n && "" !== t.conversation || t.call > a || (this.lease = void 0, await this.sidecar.releaseControl(e));
      }
      callTool(e, n, a) {
        if (!this.options.turnLease || !_l.has(n) && "computer_start_control" !== n) return this.runTool(e, n, a, void 0);
        const t = this.runTool(e, n, a, ++this.calls),
          s = t.then(() => {}, () => {});
        return this.inflight.add(s), s.then(() => this.inflight.delete(s)), t;
      }
      async runTool(e, n, a, t) {
        const s = this.tools.find(e => e.descriptor.name === n);
        try {
          if (void 0 === s || !(await this.offered(s))) throw el("unknown_tool", `Unknown computer-use tool: ${n}`);
          if (void 0 !== t && (await this.takeControl(e, t), "computer_start_control" === n)) return {
            content: [{
              type: "text",
              text: "Remote control is ready."
            }]
          };
          const o = await s.validateAndRun(e, this.sidecar, a, this.options);
          return "computer_release_control" === n && (this.lease = void 0), o;
        } catch (e) {
          if (e instanceof Ma) return {
            content: [{
              type: "text",
              text: `${(o = e.refusal).message}\n\nRefusal code: ${o.code}. Recommended next step: ${o.escalation.recommended} — ${o.escalation.reason}`
            }],
            isError: !0,
            structuredContent: {
              code: o.code,
              message: o.message,
              escalation: {
                recommended: o.escalation.recommended,
                reason: o.escalation.reason
              }
            }
          };
          if (e instanceof Oa && "user_aborted" === e.code) return {
            content: [{
              type: "text",
              text: "USER_ABORTED: The user stopped the current control session. Do not call input, start-control, or release-control tools again in this turn."
            }],
            isError: !0,
            structuredContent: {
              code: "user_aborted"
            }
          };
          throw e;
        }
        var o;
      }
      async takeControl(e, n) {
        void 0 === this.lease && (this.starting ??= this.sidecar.startControl(e).finally(() => {
          this.starting = void 0;
        }), await this.starting), this.lease = {
          conversation: e.get(Ca) ?? "",
          call: n
        };
      }
    }
    const kl = "When you roughly know the next few UI steps, send them all in one computer_attempt call, each with an expect that names a specific visible control or value. Skip focus-only steps; typing into a field focuses it. When a step fails, do only that step with the element tools, then send the remaining steps back to computer_attempt. For a single action on an element you already know, call the element tool directly.";
    var fl,
      hl = a(9507);
    function vl(e) {
      const n = fl[e];
      return "string" != typeof n ? e.toString() : n[0].toLowerCase() + n.substring(1).replace(/[A-Z]/g, e => "_" + e.toLowerCase());
    }
    let yl;
    !function (e) {
      e[e.Canceled = 1] = "Canceled", e[e.Unknown = 2] = "Unknown", e[e.InvalidArgument = 3] = "InvalidArgument", e[e.DeadlineExceeded = 4] = "DeadlineExceeded", e[e.NotFound = 5] = "NotFound", e[e.AlreadyExists = 6] = "AlreadyExists", e[e.PermissionDenied = 7] = "PermissionDenied", e[e.ResourceExhausted = 8] = "ResourceExhausted", e[e.FailedPrecondition = 9] = "FailedPrecondition", e[e.Aborted = 10] = "Aborted", e[e.OutOfRange = 11] = "OutOfRange", e[e.Unimplemented = 12] = "Unimplemented", e[e.Internal = 13] = "Internal", e[e.Unavailable = 14] = "Unavailable", e[e.DataLoss = 15] = "DataLoss", e[e.Unauthenticated = 16] = "Unauthenticated";
    }(fl || (fl = {}));
    class El extends Error {
      constructor(e, n = fl.Unknown, a, t, s) {
        super(function (e, n) {
          return e.length ? `[${vl(n)}] ${e}` : `[${vl(n)}]`;
        }(e, n)), this.name = "ConnectError", Object.setPrototypeOf(this, new.target.prototype), this.rawMessage = e, this.code = n, this.metadata = new Headers(null != a ? a : {}), this.details = null != t ? t : [], this.cause = s;
      }
      static from(e, n = fl.Unknown) {
        return e instanceof El ? e : e instanceof Error ? "AbortError" == e.name ? new El(e.message, fl.Canceled) : new El(e.message, n, void 0, void 0, e) : new El(String(e), n, void 0, void 0, e);
      }
      findDetails(e) {
        const n = "typeName" in e ? {
            findMessage: n => n === e.typeName ? e : void 0
          } : e,
          a = [];
        for (const e of this.details) {
          if ("getType" in e) {
            n.findMessage(e.getType().typeName) && a.push(e);
            continue;
          }
          const t = n.findMessage(e.type);
          if (t) try {
            a.push(t.fromBinary(e.value));
          } catch (e) {}
        }
        return a;
      }
    }
    const Sl = 4294967295,
      Nl = Sl;
    function Il(e, n, a = !1) {
      if (n > e) {
        let t = `message size is larger than configured readMaxBytes ${e}`;
        throw a && (t = `message size ${n} is larger than configured readMaxBytes ${e}`), new El(t, fl.ResourceExhausted);
      }
    }
    function Rl(e) {
      return new wl(e);
    }
    class wl {
      constructor(e) {
        this.readMaxBytes = e, this.header = new Uint8Array(5), this.headerView = new DataView(this.header.buffer), this.buf = [];
      }
      get byteLength() {
        return this.buf.reduce((e, n) => e + n.byteLength, 0);
      }
      decode(e) {
        this.buf.push(e);
        const n = [];
        for (;;) {
          let e = this.pop();
          if (!e) break;
          n.push(e);
        }
        return n;
      }
      pop() {
        if ((this.env || (this.env = this.head(), this.env)) && this.cons(this.env.data)) {
          const e = this.env;
          return this.env = void 0, e;
        }
      }
      head() {
        if (!this.cons(this.header)) return;
        const e = this.headerView.getUint8(0),
          n = this.headerView.getUint32(1);
        return Il(this.readMaxBytes, n, !0), {
          flags: e,
          data: new Uint8Array(n)
        };
      }
      cons(e) {
        const n = e.byteLength;
        if (this.byteLength < n) return !1;
        let a = 0;
        for (; a < n;) {
          const t = this.buf.shift();
          t.byteLength > n - a ? (e.set(t.subarray(0, n - a), a), this.buf.unshift(t.subarray(n - a)), a += n - a) : (e.set(t, a), a += t.byteLength);
        }
        return !0;
      }
    }
    async function bl(e, n, a) {
      let {
        flags: t,
        data: s
      } = e;
      if (!(1 & ~t)) throw new El("invalid envelope, already compressed", fl.Internal);
      return n && s.byteLength >= a && (s = await n.compress(s), t |= 1), {
        data: s,
        flags: t
      };
    }
    async function Cl(e, n, a) {
      let {
        flags: t,
        data: s
      } = e;
      if (!(1 & ~t)) {
        if (!n) throw new El("received compressed envelope, but do not know how to decompress", fl.Internal);
        s = await n.decompress(s, a), t ^= 1;
      }
      return {
        data: s,
        flags: t
      };
    }
    function Ol(e, n) {
      const a = new Uint8Array(n.length + 5);
      a.set(n, 5);
      const t = new DataView(a.buffer, a.byteOffset, a.byteLength);
      return t.setUint8(0, e), t.setUint32(1, n.length), a;
    }
    var Ml = function (e) {
        if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
        var n,
          a = e[Symbol.asyncIterator];
        return a ? a.call(e) : (e = "function" == typeof __values ? __values(e) : e[Symbol.iterator](), n = {}, t("next"), t("throw"), t("return"), n[Symbol.asyncIterator] = function () {
          return this;
        }, n);
        function t(a) {
          n[a] = e[a] && function (n) {
            return new Promise((function (t, s) {
              (function (e, n, a, t) {
                Promise.resolve(t).then((function (n) {
                  e({
                    value: n,
                    done: a
                  });
                }), n);
              })(t, s, (n = e[a](n)).done, n.value);
            }));
          };
        }
      },
      Pl = function (e) {
        return this instanceof Pl ? (this.v = e, this) : new Pl(e);
      },
      Al = function (e, n, a) {
        if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
        var t,
          s = a.apply(e, n || []),
          o = [];
        return t = {}, r("next"), r("throw"), r("return", (function (e) {
          return function (n) {
            return Promise.resolve(n).then(e, l);
          };
        })), t[Symbol.asyncIterator] = function () {
          return this;
        }, t;
        function r(e, n) {
          s[e] && (t[e] = function (n) {
            return new Promise((function (a, t) {
              o.push([e, n, a, t]) > 1 || i(e, n);
            }));
          }, n && (t[e] = n(t[e])));
        }
        function i(e, n) {
          try {
            (a = s[e](n)).value instanceof Pl ? Promise.resolve(a.value.v).then(m, l) : c(o[0][2], a);
          } catch (e) {
            c(o[0][3], e);
          }
          var a;
        }
        function m(e) {
          i("next", e);
        }
        function l(e) {
          i("throw", e);
        }
        function c(e, n) {
          e(n), o.shift(), o.length && i(o[0][0], o[0][1]);
        }
      },
      Dl = function (e) {
        var n, a;
        return n = {}, t("next"), t("throw", (function (e) {
          throw e;
        })), t("return"), n[Symbol.iterator] = function () {
          return this;
        }, n;
        function t(t, s) {
          n[t] = e[t] ? function (n) {
            return (a = !a) ? {
              value: Pl(e[t](n)),
              done: !1
            } : s ? s(n) : n;
          } : s;
        }
      };
    function xl(e, ...n) {
      return Al(this, arguments, (function* () {
        var a;
        const [t, s] = function (e) {
          let n;
          "function" != typeof e[e.length - 1] && (n = e.pop());
          return [e, n];
        }(n);
        let o;
        const r = e[Symbol.asyncIterator]();
        let i = {
          [Symbol.asyncIterator]: () => r
        };
        !0 === (null == s ? void 0 : s.propagateDownStreamError) && (i = o = ql(i));
        for (const e of t) i = e(i);
        const m = i[Symbol.asyncIterator]();
        try {
          for (;;) {
            const e = yield Pl(m.next());
            if (!0 === e.done) break;
            if (o) try {
              yield yield Pl(e.value);
            } catch (e) {
              throw yield Pl(o.abort(e)), e;
            } else yield yield Pl(e.value);
          }
        } finally {
          !0 === (null == s ? void 0 : s.propagateDownStreamError) && (null === (a = r.return) || void 0 === a || a.call(r).catch(() => {}));
        }
      }));
    }
    function Ul(e, n, a) {
      return void 0 === n || void 0 === a ? function (n) {
        return Al(this, arguments, (function* () {
          var a, t, s, o;
          try {
            for (var r, i = !0, m = Ml(n); !(a = (r = yield Pl(m.next())).done); i = !0) {
              o = r.value, i = !1;
              const n = o,
                a = e.serialize(n);
              yield yield Pl({
                flags: 0,
                data: a
              });
            }
          } catch (e) {
            t = {
              error: e
            };
          } finally {
            try {
              i || a || !(s = m.return) || (yield Pl(s.call(m)));
            } finally {
              if (t) throw t.error;
            }
          }
        }));
      } : function (t) {
        return Al(this, arguments, (function* () {
          var s, o, r, i;
          try {
            for (var m, l = !0, c = Ml(t); !(s = (m = yield Pl(c.next())).done); l = !0) {
              i = m.value, l = !1;
              const t = i;
              let s,
                o = 0;
              t.end ? (o |= n, s = a.serialize(t.value)) : s = e.serialize(t.value), yield yield Pl({
                flags: o,
                data: s
              });
            }
          } catch (e) {
            o = {
              error: e
            };
          } finally {
            try {
              l || s || !(r = c.return) || (yield Pl(r.call(c)));
            } finally {
              if (o) throw o.error;
            }
          }
        }));
      };
    }
    function Fl(e, n, a) {
      return a && void 0 !== n ? function (t) {
        return Al(this, arguments, (function* () {
          var s, o, r, i;
          try {
            for (var m, l = !0, c = Ml(t); !(s = (m = yield Pl(c.next())).done); l = !0) {
              i = m.value, l = !1;
              const {
                flags: t,
                data: s
              } = i;
              (t & n) === n ? yield yield Pl({
                value: a.parse(s),
                end: !0
              }) : yield yield Pl({
                value: e.parse(s),
                end: !1
              });
            }
          } catch (e) {
            o = {
              error: e
            };
          } finally {
            try {
              l || s || !(r = c.return) || (yield Pl(r.call(c)));
            } finally {
              if (o) throw o.error;
            }
          }
        }));
      } : function (t) {
        return Al(this, arguments, (function* () {
          var s, o, r, i;
          try {
            for (var m, l = !0, c = Ml(t); !(s = (m = yield Pl(c.next())).done); l = !0) {
              i = m.value, l = !1;
              const {
                flags: t,
                data: s
              } = i;
              if (void 0 === n || (t & n) !== n) yield yield Pl(e.parse(s));else if (null === a) throw new El("unexpected end flag", fl.InvalidArgument);
            }
          } catch (e) {
            o = {
              error: e
            };
          } finally {
            try {
              l || s || !(r = c.return) || (yield Pl(r.call(c)));
            } finally {
              if (o) throw o.error;
            }
          }
        }));
      };
    }
    function Ll(e, n) {
      return function (a) {
        return Al(this, arguments, (function* () {
          var t, s, o, r;
          try {
            for (var i, m = !0, l = Ml(a); !(t = (i = yield Pl(l.next())).done); m = !0) {
              r = i.value, m = !1;
              const a = r;
              yield yield Pl(yield Pl(bl(a, e, n)));
            }
          } catch (e) {
            s = {
              error: e
            };
          } finally {
            try {
              m || t || !(o = l.return) || (yield Pl(o.call(l)));
            } finally {
              if (s) throw s.error;
            }
          }
        }));
      };
    }
    function Bl(e, n) {
      return function (a) {
        return Al(this, arguments, (function* () {
          var t, s, o, r;
          try {
            for (var i, m = !0, l = Ml(a); !(t = (i = yield Pl(l.next())).done); m = !0) {
              r = i.value, m = !1;
              const a = r;
              yield yield Pl(yield Pl(Cl(a, e, n)));
            }
          } catch (e) {
            s = {
              error: e
            };
          } finally {
            try {
              m || t || !(o = l.return) || (yield Pl(o.call(l)));
            } finally {
              if (s) throw s.error;
            }
          }
        }));
      };
    }
    async function Gl(e, n, a) {
      var t, s, o, r, i, m, l, c;
      const [d, u] = function (e) {
        if (null == e) return [!1, 0];
        const n = "string" == typeof e ? parseInt(e, 10) : e;
        if (!Number.isSafeInteger(n) || n < 0) return [!1, n];
        return [!0, n];
      }(a);
      if (d) {
        u > n && Il(n, u, !0);
        const a = new Uint8Array(u);
        let i = 0;
        try {
          for (var p, T = !0, _ = Ml(e); !(t = (p = await _.next()).done); T = !0) {
            r = p.value, T = !1;
            const e = r;
            if (i + e.byteLength > u) throw new El(`protocol error: promised ${u} bytes, received ${i + e.byteLength}`, fl.InvalidArgument);
            a.set(e, i), i += e.byteLength;
          }
        } catch (e) {
          s = {
            error: e
          };
        } finally {
          try {
            T || t || !(o = _.return) || (await o.call(_));
          } finally {
            if (s) throw s.error;
          }
        }
        if (i < u) throw new El(`protocol error: promised ${u} bytes, received ${i}`, fl.InvalidArgument);
        return a;
      }
      const g = [];
      let k = 0;
      try {
        for (var f, h = !0, v = Ml(e); !(i = (f = await v.next()).done); h = !0) {
          c = f.value, h = !1;
          const e = c;
          k += e.byteLength, Il(n, k), g.push(e);
        }
      } catch (e) {
        m = {
          error: e
        };
      } finally {
        try {
          h || i || !(l = v.return) || (await l.call(v));
        } finally {
          if (m) throw m.error;
        }
      }
      const y = new Uint8Array(k);
      let E = 0;
      for (let e = g.shift(); e; e = g.shift()) y.set(e, E), E += e.byteLength;
      return y;
    }
    function ql(e) {
      const n = e[Symbol.asyncIterator]();
      if (void 0 === n.throw) throw new Error("AsyncIterable does not implement throw");
      const a = n;
      let t,
        s,
        o = {
          next: () => (s = a.next().finally(() => {
            s = void 0;
          }), s),
          throw: e => a.throw(e)
        };
      void 0 !== n.return && (o = Object.assign(Object.assign({}, o), {
        return: e => a.return(e)
      }));
      let r = !1;
      return {
        abort(e) {
          if (t) return t.state;
          const n = () => a.throw(e).then(e => !0 === e.done ? "completed" : "caught", () => "rethrown");
          return s ? (t = {
            reason: e,
            state: s.then(n, n)
          }, t.state) : (t = {
            reason: e,
            state: n()
          }, t.state);
        },
        [Symbol.asyncIterator]() {
          if (r) throw new Error("AsyncIterable cannot be re-used");
          return r = !0, o;
        }
      };
    }
    function jl(e) {
      return Al(this, arguments, (function* () {
        yield Pl(yield* Dl(Ml(e)));
      }));
    }
    var $l = function (e) {
        if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
        var n,
          a = e[Symbol.asyncIterator];
        return a ? a.call(e) : (e = "function" == typeof __values ? __values(e) : e[Symbol.iterator](), n = {}, t("next"), t("throw"), t("return"), n[Symbol.asyncIterator] = function () {
          return this;
        }, n);
        function t(a) {
          n[a] = e[a] && function (n) {
            return new Promise((function (t, s) {
              (function (e, n, a, t) {
                Promise.resolve(t).then((function (n) {
                  e({
                    value: n,
                    done: a
                  });
                }), n);
              })(t, s, (n = e[a](n)).done, n.value);
            }));
          };
        }
      },
      Yl = function (e) {
        return this instanceof Yl ? (this.v = e, this) : new Yl(e);
      },
      Vl = function (e) {
        var n, a;
        return n = {}, t("next"), t("throw", (function (e) {
          throw e;
        })), t("return"), n[Symbol.iterator] = function () {
          return this;
        }, n;
        function t(t, s) {
          n[t] = e[t] ? function (n) {
            return (a = !a) ? {
              value: Yl(e[t](n)),
              done: !1
            } : s ? s(n) : n;
          } : s;
        }
      },
      Jl = function (e, n, a) {
        if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
        var t,
          s = a.apply(e, n || []),
          o = [];
        return t = {}, r("next"), r("throw"), r("return", (function (e) {
          return function (n) {
            return Promise.resolve(n).then(e, l);
          };
        })), t[Symbol.asyncIterator] = function () {
          return this;
        }, t;
        function r(e, n) {
          s[e] && (t[e] = function (n) {
            return new Promise((function (a, t) {
              o.push([e, n, a, t]) > 1 || i(e, n);
            }));
          }, n && (t[e] = n(t[e])));
        }
        function i(e, n) {
          try {
            (a = s[e](n)).value instanceof Yl ? Promise.resolve(a.value.v).then(m, l) : c(o[0][2], a);
          } catch (e) {
            c(o[0][3], e);
          }
          var a;
        }
        function m(e) {
          i("next", e);
        }
        function l(e) {
          i("throw", e);
        }
        function c(e, n) {
          e(n), o.shift(), o.length && i(o[0][0], o[0][1]);
        }
      };