function Cm(e) {
      return wi ? `Drag ${e} point.` : `Drag ${e} point in latest-screenshot pixels.` + Im;
    }
    function Om(e) {
      return Ei ? bm : {
        ...bm,
        description: Cm(e)
      };
    }
    const Mm = "Or pass path (2–64 points) to drag through them in order in one call (a whole outline); a path of over two points must stay inside the window it starts in.",
      Pm = Ei ? {
        path: {
          type: "array",
          minItems: 2,
          maxItems: 64,
          description: "{x, y} points, in order; replaces from and to."
        }
      } : {},
      Am = {
        type: "object",
        properties: {
          scope: {
            type: "string",
            const: "app"
          },
          pid: {
            type: "integer",
            minimum: 1,
            description: "pid from computer_apps or computer_resolve_app."
          },
          target_id: {
            type: "string",
            minLength: 1,
            description: "target_id from computer_apps or computer_resolve_app."
          }
        },
        required: ["scope", "pid", "target_id"]
      };
    function Dm(e) {
      return _i ? e : {};
    }
    const xm = Dm({
        target: {
          description: 'Default: {"scope":"app","pid":…,"target_id":…} from computer_apps or computer_resolve_app. That drives one macOS app without taking screen control or moving the real cursor (a cursor overlay is still shown), and needs no computer_start_control. Omit (or {"scope":"screen"}) only to escalate to full-display remote control.',
          oneOf: [{
            type: "object",
            properties: {
              scope: {
                type: "string",
                const: "screen"
              }
            },
            required: ["scope"]
          }, Am]
        }
      }),
      Um = {
        target: {
          ...Am,
          description: "The app to act on."
        }
      },
      Fm = Dm({
        coordinate_token: {
          type: "string",
          minLength: 1,
          description: "Required with an app target: the coordinate_token from the latest computer_screenshot of this app. It stays valid until the next screenshot or until the window moves or resizes; screenshot again when an action reports it stale."
        }
      });
    function Lm(e) {
      return gi ? e : {};
    }
    const Bm = Lm({
        zoom_id: {
          type: "string",
          description: "Id from a computer_zoom result: x and y are then pixels of that zoom image."
        }
      }),
      Gm = Lm({
        zoom_id: {
          type: "string",
          description: "Id from a computer_zoom result: the points are then pixels of that zoom image."
        }
      }),
      qm = {
        x1: {
          type: "integer",
          minimum: 0,
          maximum: pi.width - 1
        },
        y1: {
          type: "integer",
          minimum: 0,
          maximum: pi.height - 1
        },
        x2: {
          type: "integer",
          minimum: 0,
          maximum: pi.width - 1
        },
        y2: {
          type: "integer",
          minimum: 0,
          maximum: pi.height - 1
        }
      },
      jm = {
        snapshot_id: {
          type: "string",
          minLength: 1,
          description: "The snapshot_id from computer_app_state, or from a screenshot that reused a live handle. It stays valid across actions until you read a new tree, the window or app changes, or an edit opens a sheet or replaces the tree. Do not call computer_app_state after a screenshot that reused snapshot_id; read computer_app_state when a screenshot omitted the tree or an action reports the snapshot stale."
        }
      },
      $m = {
        element_id: {
          type: "integer",
          minimum: 1,
          description: "An element id in brackets from computer_app_state."
        }
      };
    async function Ym(e, n) {
      const a = [{
        type: "text",
        text: e.message.trim().length > 0 ? e.message : n
      }];
      if (void 0 !== e.screenshot) {
        const n = await async function (e) {
          if (tr && void 0 !== ur && ur.png === e.data) return ur.webp;
          const n = await gr(e, "screenshot");
          if (n.width !== ar.width || n.height !== ar.height) throw new Error(`Computer-use screenshot must be ${ar.width}×${ar.height}, received ${n.width}×${n.height}`);
          const a = await hr(n.data, ar, "screenshot");
          return tr && (ur = {
            png: e.data,
            webp: a
          }), a;
        }(e.screenshot);
        a.push({
          type: "image",
          data: n.data,
          mimeType: n.mimeType
        });
      }
      const t = function (e) {
        if (!fi || void 0 === e.inset) return;
        const n = e.structuredContent?.inset?.caption;
        if (void 0 === n || 0 === n.trim().length) return;
        return {
          image: e.inset,
          caption: n
        };
      }(e);
      if (void 0 !== t) {
        const e = await vr(t.image);
        a.push({
          type: "text",
          text: t.caption
        }, {
          type: "image",
          data: e.data,
          mimeType: e.mimeType
        });
      }
      return {
        content: a
      };
    }
    function Vm(e) {
      return void 0 === e ? void 0 : {
        zoomId: e
      };
    }
    const Jm = .92,
      Km = .02,
      Wm = "If this click was meant to open or switch to an app, its window may take a second: call computer_wait (1000–3000 ms) and look again before trying another route.",
      Hm = "win32" === process.platform,
      zm = new Set(["taskbar", "start", "desktop", "window"]);
    function Zm(e, n) {
      const a = e.structuredContent?.[n];
      return "object" == typeof a && null !== a ? a : void 0;
    }
    function Xm(e, n) {
      if (!Hm) return;
      const a = function (e) {
        const n = Zm(e, "change")?.fraction;
        return "number" == typeof n && Number.isFinite(n) && n >= 0 && n <= 1 ? n : void 0;
      }(n);
      if (void 0 === a || a >= Km) return;
      const t = function (e) {
        const n = Zm(e, "click")?.target;
        return "string" == typeof n && zm.has(n) ? n : void 0;
      }(n);
      return void 0 !== t ? "window" === t ? void 0 : Wm : void 0 !== e.zoom_id || e.y < pi.height * Jm ? void 0 : Wm;
    }
    async function Qm(e, n, a, t, s, o) {
      if (void 0 === n.callCompanion) throw new Error("App targets need the macOS computer-use helper. Use the screen target.");
      return async function (e, n) {
        const a = await Ym(e, n),
          t = e.structuredContent,
          s = [];
        for (const e of t?.system?.apps ?? []) s.push(`APP pid=${e.pid} target_id=${JSON.stringify(e.targetID)} active=${e.isActive}` + (void 0 === e.localizedName ? "" : ` app=${JSON.stringify(e.localizedName)}`) + (void 0 === e.bundleIdentifier ? "" : ` bundle=${JSON.stringify(e.bundleIdentifier)}`));
        return void 0 !== t?.coordinateToken && s.push(`coordinate_token=${t.coordinateToken}`), void 0 !== t?.snapshotID && s.push(`snapshot_id=${t.snapshotID}`), s.length > 0 && a.content.push({
          type: "text",
          text: s.join("\n")
        }), a;
      }(await n.callCompanion(e, a, {
        ...(t && {
          pid: t.pid,
          target_id: t.target_id
        }),
        ...s
      }), o);
    }
    function el(e, n) {
      return Si ? new Ma(On(e, n, "invalid_arguments" === e ? {
        recommended: "retry",
        reason: "Nothing was actuated. Correct the argument the message names and call the same tool again."
      } : {
        recommended: "use_different_tool",
        reason: "No tool by that name exists here; use one of the advertised computer-use tools."
      })) : new Error(n);
    }
    const nl = "win32" === process.platform;
    function al(e) {
      const n = new Set(Object.keys(JSON.parse(e.descriptor.parameters).properties ?? {}));
      return {
        descriptor: e.descriptor,
        advertised: n,
        validateAndRun: (a, t, s, o) => {
          if (nl) {
            const a = function (e, n, a) {
              const t = Object.keys(a).filter(e => !n.has(e));
              if (0 === t.length) return;
              const s = e => e.map(e => `"${e}"`).join(", ");
              return el("invalid_arguments", `Invalid arguments for ${e.name}: unknown argument${1 === t.length ? "" : "s"} ${s(t)}; ` + (0 === n.size ? `${e.name} takes no arguments.` : `the arguments of ${e.name} are ${s([...n])}.`));
            }(e.descriptor, n, s);
            if (void 0 !== a) throw a;
          }
          const r = e.schema.safeParse(s);
          if (!r.success) throw el("invalid_arguments", `Invalid arguments for ${e.descriptor.name}: ${tl(r.error)}`);
          return e.run(a, t, r.data, o);
        }
      };
    }
    function tl(e) {
      return e.issues.map(e => `${e.path.join(".") || "arguments"}: ${e.message}`).join("; ");
    }
    function sl(e) {
      return al({
        descriptor: {
          name: vi,
          description: "Run up to 6 actions as one call with one screenshot at the end (8 when every step is computer_key or computer_type), for a sequence already planned from the current screenshot: pick a tool, then a color, then draw; type a value, then press Return. Each step names a tool and its usual args; coordinates and zoom_ids describe the screen as it is now. The batch stops at the first refused step, at an expect_change step that changed nothing visible, or when the foreground window or its title changes; the result reports each step's change and target and names the steps that did not run. Do not batch past a step that opens a window, menu or dialog the next step needs to see. Delete, Backspace, Alt+F4, Ctrl+W, Ctrl+Q, Ctrl+X and Win+L need allow_destructive.",
          parameters: JSON.stringify({
            type: "object",
            properties: {
              steps: {
                type: "array",
                minItems: 1,
                maxItems: 8,
                items: {
                  type: "object",
                  properties: {
                    tool: {
                      type: "string",
                      enum: gm
                    },
                    args: {
                      type: "object",
                      description: "That tool's arguments, as for a lone call."
                    },
                    expect_change: {
                      type: "boolean",
                      description: "Stop the batch if this step changes nothing visible."
                    }
                  },
                  required: ["tool", "args"]
                }
              },
              allow_destructive: {
                type: "boolean",
                description: "Allow keys that delete, cut, close or lock."
              }
            },
            required: ["steps"]
          })
        },
        schema: fm,
        run: async (n, a, {
          steps: t,
          allow_destructive: s
        }) => {
          if (void 0 === a.batch) throw new Error("The batch needs the Windows computer-use sidecar. Run the steps as separate calls.");
          const o = t.map((n, a) => function (e, n, a) {
            const t = e.get(n.tool);
            if (void 0 === t) throw el("invalid_arguments", `Invalid arguments for computer_batch: steps[${a}] names ${n.tool}, which is not a tool of this toolset.`);
            const s = `Invalid arguments for computer_batch: steps[${a}] (${n.tool})`;
            if (nl) {
              const e = Object.keys(n.args).filter(e => !t.advertised.has(e));
              if (e.length > 0) {
                const a = e => e.map(e => `"${e}"`).join(", ");
                throw el("invalid_arguments", `${s}: unknown argument${1 === e.length ? "" : "s"} ${a(e)}; the arguments of ${n.tool} are ${a([...t.advertised])}.`);
              }
            }
            const o = e => el("invalid_arguments", `${s}: ${tl(e)}`),
              r = (e, a) => ({
                name: e,
                arguments: a,
                expectChange: n.expect_change ?? !1
              }),
              i = e => void 0 === e ? {} : {
                zoom_id: e
              };
            switch (n.tool) {
              case "computer_click":
                {
                  const e = sm.safeParse(n.args);
                  if (!e.success) throw o(e.error);
                  const {
                    x: a,
                    y: t,
                    button: s,
                    count: m,
                    zoom_id: l
                  } = e.data;
                  return r("computer_use_click", {
                    x: a,
                    y: t,
                    button: s ?? "left",
                    count: m ?? 1,
                    ...i(l)
                  });
                }
              case "computer_move":
                {
                  const e = om.safeParse(n.args);
                  if (!e.success) throw o(e.error);
                  const {
                    x: a,
                    y: t,
                    zoom_id: s
                  } = e.data;
                  return r("computer_use_mouse_move", {
                    x: a,
                    y: t,
                    ...i(s)
                  });
                }
              case "computer_drag":
                {
                  const e = mm.safeParse(n.args);
                  if (!e.success) throw o(e.error);
                  return r("computer_use_drag", {
                    button: e.data.button ?? "left",
                    path: lm(e.data),
                    ...i(e.data.zoom_id)
                  });
                }
              case "computer_type":
                {
                  const e = dm.safeParse(n.args);
                  if (!e.success) throw o(e.error);
                  return r("computer_use_typing", {
                    value: e.data.text
                  });
                }
              case "computer_key":
                {
                  const e = um.safeParse(n.args);
                  if (!e.success) throw o(e.error);
                  return r("computer_use_press_key", {
                    key: e.data.key
                  });
                }
              case "computer_scroll":
                {
                  const e = pm.safeParse(n.args);
                  if (!e.success) throw o(e.error);
                  const {
                    x: a,
                    y: t,
                    direction: s,
                    amount: m,
                    zoom_id: l
                  } = e.data;
                  return r("computer_use_scroll", {
                    x: a,
                    y: t,
                    direction: s ?? "down",
                    amount: m ?? bi,
                    ...i(l)
                  });
                }
              default:
                {
                  const e = n.tool;
                  throw new Error(`Unhandled batch step tool ${String(e)}`);
                }
            }
          }(e, n, a));
          return Ym(await a.batch(n, {
            steps: o,
            allowDestructive: s ?? !1
          }), "Ran the batch.");
        }
      });
    }
    function ol({
      companionScope: e,
      batch: n,
      attempt: a
    }) {
      const t = function (e) {
        const n = e ? " With an app target the result is text only; observe again before the next action." : "",
          a = e ? xm : {},
          t = e ? Fm : {},
          s = e ? {
            ...$m,
            ...jm
          } : {};
        return [al({
          descriptor: {
            name: "computer_screenshot",
            description: "Take a screenshot of the primary display" + (e ? ", or of one app's window with an app target." : ".") + (wi ? "" : ` ${xi} Take one before your first coordinate-based action and whenever the screen may have changed.`) + (e ? " An app-target screenshot is the image. When a live snapshot is still fresh it reuses that snapshot_id and does not walk. If snapshot_id is present, do not call computer_app_state. Otherwise the image returns without a tree; call computer_app_state when you need element ids." : ""),
            parameters: JSON.stringify({
              type: "object",
              properties: {
                ...a
              }
            })
          },
          schema: E.Ik({
            target: zi
          }),
          run: async (e, n, {
            target: a
          }, t) => async function (e, n) {
            const a = e.content[0],
              t = e.content.find(e => "image" === e.type);
            if ("text" !== a?.type || "image" !== t?.type) return e;
            const s = _.join(n, `computer-${Date.now()}-${(0, f.randomBytes)(3).toString("hex")}.webp`);
            try {
              await (0, T.mkdir)(n, {
                recursive: !0,
                mode: 448
              }), await (0, T.writeFile)(s, Buffer.from(t.data, "base64"), {
                mode: 384
              });
            } catch {
              return e;
            }
            return a.text += `\nScreenshot saved to ${s}`, e;
          }("app" === a?.scope ? await Qm(e, n, "computer_use_screenshot", a, {}, "Captured a screenshot.") : await Ym(await n.screenshot(e), "Captured a screenshot."), t.screenshotDirectory)
        }), ...(gi ? [ml()] : []), al({
          descriptor: {
            name: "computer_click",
            description: Fi({
              lead: "Click at a screen coordinate.",
              detail: Ui("Locate the target in a fresh screenshot first."),
              returns: "the click"
            }) + n,
            parameters: JSON.stringify({
              type: "object",
              properties: {
                ...a,
                ...wm,
                button: {
                  type: "string",
                  enum: ["left", "right", "middle"],
                  description: "Mouse button. Defaults to left."
                },
                count: {
                  type: "integer",
                  minimum: 1,
                  maximum: 3,
                  description: "Click count; 2 double-clicks. Defaults to 1."
                },
                ...t,
                ...Bm
              },
              required: ["x", "y"]
            })
          },
          schema: sm,
          run: async (e, n, {
            target: a,
            zoom_id: t,
            ...s
          }) => "app" === a?.scope ? Qm(e, n, "computer_use_click", a, s, "Clicked.") : async function (e, n) {
            const a = await Ym(e, "Clicked."),
              t = Xm(n, e),
              s = a.content[0];
            return void 0 !== t && "text" === s?.type && (s.text = `${s.text} ${t}`), a;
          }(await n.click(e, {
            coordinate: {
              x: s.x,
              y: s.y
            },
            button: s.button ?? "left",
            count: s.count ?? 1,
            ...Vm(t)
          }), {
            y: s.y,
            zoom_id: t
          })
        }), al({
          descriptor: {
            name: "computer_move",
            description: Fi({
              lead: "Move the mouse cursor to a screen coordinate without clicking.",
              detail: "Useful for revealing hover UI.",
              returns: "the move"
            }) + n,
            parameters: JSON.stringify({
              type: "object",
              properties: {
                ...a,
                ...wm,
                ...t,
                ...Bm
              },
              required: ["x", "y"]
            })
          },
          schema: om,
          run: async (e, n, {
            target: a,
            zoom_id: t,
            ...s
          }) => {
            if ("app" === a?.scope) return Qm(e, n, "computer_use_mouse_move", a, s, "Moved the cursor.");
            const o = Vm(t);
            return Ym(void 0 === o ? await n.move(e, {
              x: s.x,
              y: s.y
            }) : await n.move(e, {
              x: s.x,
              y: s.y
            }, o), "Moved the cursor.");
          }
        }), al({
          descriptor: {
            name: "computer_drag",
            description: Fi({
              lead: "Press the mouse button at one coordinate, drag to another, and release.",
              detail: Ei ? Mm : Ui("Locate both points in a fresh screenshot first."),
              returns: "the drag"
            }) + n,
            parameters: JSON.stringify({
              type: "object",
              properties: {
                ...a,
                from: Om("start"),
                to: Om("end"),
                ...Pm,
                button: {
                  type: "string",
                  enum: ["left", "right", "middle"],
                  description: Ei ? "Defaults to left." : "Mouse button to hold. Defaults to left."
                },
                ...t,
                ...Gm
              },
              ...(Ei ? {} : {
                required: ["from", "to"]
              })
            })
          },
          schema: mm,
          run: async (e, n, a) => {
            const t = lm(a);
            return "app" === a.target?.scope ? Qm(e, n, "computer_use_drag", a.target, {
              ...cm(a),
              path: t
            }, "Dragged.") : Ym(await n.drag(e, {
              button: a.button ?? "left",
              path: t,
              ...Vm(a.zoom_id)
            }), "Dragged.");
          }
        }), al({
          descriptor: {
            name: "computer_type",
            description: e ? "Type into a macOS app. Prefer computer_set_value or computer_type with element_id. Without element_id, inserts into the click-selected field via AX, or the focused field. A missed click target is refused. If nothing is focused, click a field first. Does not raise or move the real cursor. Screen-scope typing is refused. The result is text only." : wi ? "Type text into the focused element using the keyboard. Click the target first so it has focus. A newline in the text presses Enter (it submits or navigates) and a tab presses Tab (next field or cell), so do not send a separate Return or Tab key press for them." : "Type text into the focused element using the keyboard. Click the target first so it has focus. Returns a screenshot taken after typing.",
            parameters: JSON.stringify({
              type: "object",
              properties: {
                ...a,
                text: {
                  type: "string",
                  minLength: 1,
                  maxLength: 4e3,
                  description: "Text to type."
                },
                ...s,
                ...t
              },
              required: ["text"]
            })
          },
          schema: dm,
          run: async (e, n, {
            target: a,
            text: t,
            ...s
          }, o) => (function (e, n) {
            if (n.companionDefault && _i && "app" !== e.target?.scope) throw el("invalid_arguments", 'Invalid arguments for computer_type: target: Screen-scope typing is refused. Pass {"scope":"app","pid":…,"target_id":…}. Prefer computer_set_value or computer_type with element_id when the field is marked settable. Without element_id, click a text field first if nothing text-like is focused.');
          }({
            target: a
          }, o), "app" === a?.scope ? Qm(e, n, "computer_use_typing", a, {
            ...s,
            value: t
          }, "Typed.") : Ym(await n.typeText(e, t), "Typed."))
        }), al({
          descriptor: {
            name: "computer_key",
            description: (Ni ? Oi : 'Press a key or shortcut, such as "Return", "Escape", "Tab", or a chord like "cmd+l" on macOS and "ctrl+l" on Windows. Combine modifiers with "+" (cmd, ctrl, alt, shift). Returns a screenshot taken after the key press.') + n,
            parameters: JSON.stringify({
              type: "object",
              properties: {
                ...a,
                key: {
                  type: "string",
                  maxLength: 100,
                  description: Ni ? "Key or chord." : 'Key or shortcut, e.g. "Return", "Tab", or "cmd+shift+s".'
                }
              },
              required: ["key"]
            })
          },
          schema: um,
          run: async (e, n, {
            target: a,
            ...t
          }) => "app" === a?.scope ? Qm(e, n, "computer_use_press_key", a, t, "Pressed the key.") : Ym(await n.pressKey(e, t.key), "Pressed the key.")
        }), al({
          descriptor: {
            name: "computer_scroll",
            description: Fi({
              lead: "Scroll at a screen coordinate.",
              returns: "scrolling"
            }) + n,
            parameters: JSON.stringify({
              type: "object",
              properties: {
                ...a,
                ...wm,
                direction: {
                  type: "string",
                  enum: ["up", "down", "left", "right"],
                  description: "Scroll direction. Defaults to down."
                },
                amount: {
                  type: "integer",
                  minimum: 1,
                  maximum: 20,
                  description: `Scroll amount in wheel ticks. Defaults to ${bi}.`
                },
                ...t,
                ...Bm
              },
              required: ["x", "y"]
            })
          },
          schema: pm,
          run: async (e, n, {
            target: a,
            zoom_id: t,
            ...s
          }) => "app" === a?.scope ? Qm(e, n, "computer_use_scroll", a, {
            ...s,
            direction: s.direction ?? "down"
          }, "Scrolled.") : Ym(await n.scroll(e, {
            coordinate: {
              x: s.x,
              y: s.y
            },
            direction: s.direction ?? "down",
            amount: s.amount ?? bi,
            ...Vm(t)
          }), "Scrolled.")
        }), al({
          descriptor: {
            name: "computer_wait",
            description: e ? "Wait for a page load or animation to settle. Returns text only; it does not capture the display. Observe afterward with computer_screenshot (app target) or computer_app_state." : Ci ? "Wait for the screen to settle (page load, animation). Returns a screenshot only if the screen changed; otherwise text that your last one still stands. Prefer over repeated screenshots." : "Wait for the screen to settle, such as during a page load or animation, then return a fresh screenshot. Prefer this over repeated screenshots in a tight loop.",
            parameters: JSON.stringify({
              type: "object",
              properties: {
                ms: {
                  ...Li,
                  maximum: 3e4,
                  description: "Milliseconds to wait. Defaults to 1000."
                }
              }
            })
          },
          schema: Tm,
          run: async (n, a, t, s) => {
            const o = t.ms ?? 1e3;
            if (await s.delay(o), e) return {
              content: [{
                type: "text",
                text: `Waited ${o}ms. Observe with computer_screenshot (app target) or computer_app_state.`
              }]
            };
            await s.preflight(n);
            const r = Ci && void 0 !== a.screenshotAfterWait ? await a.screenshotAfterWait(n) : await a.screenshot(n);
            return {
              content: [{
                type: "text",
                text: `Waited ${o}ms.`
              }, ...(await Ym(r, "Captured a screenshot.")).content]
            };
          }
        }), ...(Ri ? [rl()] : []), ...(Ii ? il(e) : []), ...(e ? ll() : [])];
      }(e);
      return [...t, ...(n && hi ? [sl(new Map(t.map(e => [e.descriptor.name, e])))] : []), ...(a && e ? [al({
        descriptor: {
          name: yi,
          description: 'Carry out a list of small UI steps in a macOS app without reading the tree yourself. Prefer it when you know the next few UI steps; for a single action on an element you already know, call the element tool directly. Decompose the task first: each step is ONE control or ONE visible state change (press one button, open one sidebar item, type "text" into one field, confirm one field), with an expect naming what the screen shows once it is done. Never make a step that only focuses or clicks a field: typing into a field focuses it, so put the text in the typing step (type "x" into the search field). Each expect must name a control or value that appears in the tree ("a button named X appears", not "search results are visible" or "the field is focused"). Do not pass a multi-step task as one step (not "enter 1+2+3+4"; pass press 1 / press Add / press 2 ... as separate steps, each with its expected display); the decider inside is fast and accurate at picking one control and checking one outcome, and does not plan sequences. For each step a deterministic loop reads computer_app_state, asks the decider for the next action, acts, and checks the outcome, up to max_steps actions (default 8); it stops the step as done when the screen shows its result and expect holds, or as failed when its target is absent, disabled, or blocked. Steps run in order and stop at the first that fails. Text to enter goes in quotes inside the step. Returns OK or ERR with one status line per step (done, failed, not run), then changed: (what the call changed on screen), now: (a compact view of the final screen: its controls and values, windows, sheets, and menus), a short trace, and the final snapshot_id. Plan your next steps from that view, and read values from now: before calling computer_app_state, which you need only for element ids or more detail. A failed step with 0 actions was not tried and changed nothing; one that acted may have landed, so check now: before redoing it. On ERR do only the failed step with the element tools, then send the remaining steps back to computer_attempt. Text only, no image.',
          parameters: JSON.stringify({
            type: "object",
            properties: {
              ...Um,
              step: {
                type: "string",
                description: 'A single small step: one control or one visible state change, in plain words, with any text to type in quotes (e.g. press the Add key; type "house music" into the search field). Pass this or steps.'
              },
              expect: {
                type: "string",
                description: "What the screen shows once this step is done, e.g. the display shows 1+. Give it on every step; the loop does not mark a step done until it holds."
              },
              steps: {
                type: "array",
                minItems: 1,
                maxItems: 24,
                description: "The decomposed task: one {step, expect} per control or state change, in order. Pass this or step.",
                items: {
                  type: "object",
                  properties: {
                    step: {
                      type: "string",
                      description: "One control or one visible state change."
                    },
                    expect: {
                      type: "string",
                      description: "What the screen shows once this step is done."
                    }
                  },
                  required: ["step"]
                }
              },
              max_steps: {
                type: "integer",
                minimum: 1,
                maximum: 12,
                description: "Actions to try per step before giving up. Default 8; a well-decomposed step needs one."
              }
            },
            required: ["target"]
          })
        },
        schema: dl,
        run: async (e, n, {
          target: a,
          ...t
        }, s) => {
          const o = s.attempt;
          if (void 0 === o || void 0 === n.callCompanion) throw new Error("computer_attempt needs the macOS computer-use helper and a signed-in Cursor account.");
          const r = n.callCompanion.bind(n),
            {
              text: i,
              isError: m,
              summary: l
            } = await di({
              decider: {
                decide: n => o.decide(n, e.signal)
              },
              call: (n, t) => r(e, n, {
                pid: a.pid,
                target_id: a.target_id,
                ...t
              }),
              args: {
                steps: t.steps ?? [{
                  step: t.step ?? "",
                  ...(void 0 === t.expect ? {} : {
                    expect: t.expect
                  })
                }],
                max_steps: t.max_steps
              }
            });
          return {
            content: [{
              type: "text",
              text: i
            }],
            ...(m ? {
              isError: m
            } : {}),
            structuredContent: {
              code: "attempt",
              attempt: l
            }
          };
        }
      })] : [])];
    }
    function rl() {
      return al({
        descriptor: {
          name: "computer_check_permissions",
          description: "Passively report whether the Accessibility and Screen Recording permissions the computer-use helper needs are granted. On Windows both are always granted. Not needed before acting: an action that needs a missing permission is refused with what the user has to do. Do not call Computer Use tools in parallel; they act on one machine and run one at a time.",
          parameters: JSON.stringify({
            type: "object",
            properties: {}
          })
        },
        schema: ji,
        run: async (e, n) => Ym(await n.checkPermissions(e), "Reported permission state.")
      });
    }
    function il(e) {
      return [al({
        descriptor: {
          name: "computer_start_control",
          description: e ? "Escalation only: take over the display and move the real cursor. App targets need no session. Do not call this to type or fill a form." : "Start a new remote-control session before sending input.",
          parameters: JSON.stringify({
            type: "object",
            properties: {}
          })
        },
        schema: ji,
        run: async (e, n) => (await n.startControl(e), {
          content: [{
            type: "text",
            text: "Remote control is ready."
          }]
        })
      }), al({
        descriptor: {
          name: "computer_release_control",
          description: "Release remote control after the final " + (e ? "screen-scope" : "computer-use") + " action.",
          parameters: JSON.stringify({
            type: "object",
            properties: {}
          })
        },
        schema: ji,
        run: async (e, n) => (await n.releaseControl(e), {
          content: [{
            type: "text",
            text: "Released remote control."
          }]
        })
      })];
    }