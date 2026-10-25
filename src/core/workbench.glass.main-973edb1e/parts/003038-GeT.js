function GeT() {
  const t = Hp(),
    [e, n] = Yt(t.get(Z9n));
  Zn(t.sub(Z9n, () => n(t.get(Z9n))));
  const [i, r] = Yt(t.get(J9n));
  Zn(t.sub(J9n, () => r(t.get(J9n))));
  const s = h => {
      t.set(Z9n, t.get(Z9n).map(h));
    },
    o = h => {
      s(p => p.id === h ? {
        ...p,
        expanded: !p.expanded
      } : p);
    },
    a = h => {
      s(p => p.id < h ? {
        ...p,
        expanded: !0
      } : p);
    },
    l = h => {
      s(p => p.id < h ? {
        ...p,
        expanded: !1
      } : p);
    },
    c = h => {
      s(p => p.id > h ? {
        ...p,
        expanded: !0
      } : p);
    },
    u = h => {
      s(p => p.id > h ? {
        ...p,
        expanded: !1
      } : p);
    },
    d = () => t.set(J9n, !t.get(J9n));
  return Ie(gk, {
    title: "Scrollable Div Stable Scroll Example",
    get children() {
      var h = Gx_();
      return h.style.setProperty("display", "flex"), h.style.setProperty("flex-direction", "column"), h.style.setProperty("gap", "10px"), h.style.setProperty("width", "400px"), je(h, Ie(Xp, {
        onClick: d,
        get title() {
          return i() ? "Disable Stable Scroll" : "Enable Stable Scroll";
        }
      }), null), je(h, Ie(gI, {
        style: {
          height: "400px",
          border: "1px solid var(--vscode-editor-foreground)"
        },
        get stableScrollable() {
          return i();
        },
        get children() {
          return Ie(Nu, {
            get each() {
              return e();
            },
            children: p => (() => {
              var f = qx_(),
                g = f.firstChild,
                _ = g.firstChild,
                b = _.firstChild;
              return f.style.setProperty("margin", "5px"), f.style.setProperty("padding", "10px"), f.style.setProperty("color", "var(--vscode-editor-foreground)"), f.style.setProperty("border", "1px solid var(--vscode-editor-foreground)"), g.style.setProperty("display", "flex"), g.style.setProperty("justify-content", "space-between"), g.style.setProperty("align-items", "center"), je(_, () => p.id, null), je(g, Ie(Xp, {
                onClick: () => o(p.id),
                get title() {
                  return p.expanded ? "Collapse" : "Expand";
                }
              }), null), je(f, (() => {
                var y = Kr(() => !!p.expanded);
                return () => y() && (() => {
                  var S = zx_(),
                    k = S.firstChild,
                    w = k.firstChild;
                  return S.style.setProperty("padding", "10px"), S.style.setProperty("margin-top", "5px"), S.style.setProperty("background", "var(--vscode-editor-background)"), S.style.setProperty("border", "1px solid var(--vscode-editor-foreground)"), je(k, () => p.id, null), je(S, Ie(Xp, {
                    onClick: () => a(p.id),
                    title: "Expand All Above"
                  }), null), je(S, Ie(Xp, {
                    onClick: () => l(p.id),
                    title: "Collapse All Above"
                  }), null), je(S, Ie(Xp, {
                    onClick: () => c(p.id),
                    title: "Expand All Below"
                  }), null), je(S, Ie(Xp, {
                    onClick: () => u(p.id),
                    title: "Collapse All Below"
                  }), null), S;
                })();
              })(), null), Wn(y => (y = p.id % 2 === 0 ? "var(--vscode-editor-background)" : "var(--vscode-editorWidget-background)") != null ? f.style.setProperty("background", y) : f.style.removeProperty("background")), f;
            })()
          });
        }
      }), null), h;
    }
  });
}
var Gx_,
  qx_,
  zx_,
  Z9n,
  J9n,
  qeT = L({
    "ScrollableDivStableScrollSection.js"() {
      "use strict";

      E(), ut(), ut(), ut(), ut(), ut(), Fm(), _i(), XD(), u5(), vk(), Gx_ = Ct("<div>"), qx_ = Ct("<div><div><span>Item "), zx_ = Ct("<div><div>Expanded content for Item "), Z9n = ys(Array.from({
        length: 50
      }, (t, e) => ({
        id: e + 1,
        expanded: !1
      }))), J9n = ys(!0);
    }
  });
function zeT() {
  const t = `function helloWorld() {
    console.log("Hello, World!");
}

helloWorld();`;
  return Ie(gk, {
    title: "Simple Code Render",
    get children() {
      return Ie(KMv, {
        text: t,
        language: "javascript",
        wrapLines: 10,
        isSimpleWidget: !1,
        style: {
          width: "100%",
          border: "1px solid var(--vscode-input-border)",
          "border-radius": "6px",
          padding: "12px"
        }
      });
    }
  });
}
var VeT = L({
  "SimpleCodeRenderSection.js"() {
    "use strict";

    E(), ut(), XMv(), vk();
  }
});
function KeT() {
  return (() => {
    var t = Vx_(),
      e = t.firstChild,
      n = e.nextSibling,
      i = n.firstChild,
      r = i.firstChild,
      s = i.nextSibling,
      o = s.firstChild,
      a = s.nextSibling,
      l = a.firstChild;
    return t.style.setProperty("display", "flex"), t.style.setProperty("flex-direction", "column"), t.style.setProperty("gap", "20px"), t.style.setProperty("padding", "20px"), n.style.setProperty("display", "flex"), n.style.setProperty("gap", "40px"), n.style.setProperty("align-items", "center"), i.style.setProperty("display", "flex"), i.style.setProperty("flex-direction", "column"), i.style.setProperty("align-items", "center"), i.style.setProperty("gap", "10px"), je(i, Ie(MDe, {
      spinSpeed: "slow"
    }), r), r.style.setProperty("font-size", "12px"), r.style.setProperty("opacity", "0.7"), s.style.setProperty("display", "flex"), s.style.setProperty("flex-direction", "column"), s.style.setProperty("align-items", "center"), s.style.setProperty("gap", "10px"), je(s, Ie(MDe, {
      spinSpeed: "regular"
    }), o), o.style.setProperty("font-size", "12px"), o.style.setProperty("opacity", "0.7"), a.style.setProperty("display", "flex"), a.style.setProperty("flex-direction", "column"), a.style.setProperty("align-items", "center"), a.style.setProperty("gap", "10px"), je(a, Ie(MDe, {
      spinSpeed: "very-fast"
    }), l), l.style.setProperty("font-size", "12px"), l.style.setProperty("opacity", "0.7"), t;
  })();
}
var Vx_,
  YeT = L({
    "SpinningLoaderSection.js"() {
      "use strict";

      E(), ut(), ut(), ut(), qut(), Vx_ = Ct("<div><h2>Spinning Loader</h2><div><div><span>Slow</span></div><div><span>Regular</span></div><div><span>Very Fast");
    }
  }),
  XeT = L({
    "BackgroundComposerStatusIndicator.css"() {}
  }),
  jCc,
  Kx_,
  A7e,
  QeT = L({
    "BackgroundComposerStatusIndicator.js"() {
      "use strict";

      E(), ut(), ut(), ut(), ut(), ut(), ut(), Rt(), _i(), Hu(), x0(), vs(), na(), Pw(), ZIt(), qut(), XeT(), jCc = Ct("<span>"), Kx_ = tx($t), A7e = t => {
        const e = vt(() => {
            switch (t.status) {
              case Io.RUNNING:
              case Io.CREATING:
                return yt.circleShine;
              case Io.FINISHED:
                return yt.checkCircled;
              case Io.ERROR:
                return yt.warnCircle;
              default:
                return yt.warnCircle;
            }
          }),
          n = vt(() => {
            if (t.neutralFinished) return "var(--cursor-icon-secondary)";
            if (t.onlyColorFinished) return t.status === Io.FINISHED ? "var(--vscode-testing-iconPassed)" : "var(--vscode-testing-iconUnset)";
            switch (t.status) {
              case Io.CREATING:
              case Io.RUNNING:
                return "var(--vscode-editorLightBulb-foreground)";
              case Io.FINISHED:
                return "var(--vscode-testing-iconPassed)";
              case Io.ERROR:
                return "var(--vscode-editor-foreground)";
              default:
                return "var(--vscode-testing-iconUnset)";
            }
          }),
          i = vt(() => {
            if (t.status === Io.ERROR) return "Errored";
            if (!t.hasStartedVm) return "Waiting for VM to start...";
            switch (t.status) {
              case Io.CREATING:
                return "Creating environment...";
              case Io.RUNNING:
                return "Running...";
              case Io.FINISHED:
                return "Finished";
              case Io.UNSPECIFIED:
              case Io.EXPIRED:
                return "Session expired";
              default:
                return;
            }
          }),
          {
            showLargeHover: r,
            hideHover: s
          } = tct({
            delay: t.hoverDelayMs
          });
        return (() => {
          var o = jCc();
          return o.addEventListener("mouseleave", () => {
            t.disableHover || s();
          }), o.addEventListener("mouseenter", a => {
            if (t.disableHover) return;
            const l = i();
            l && r(a, l, $u.BELOW);
          }), o.style.setProperty("position", "relative"), je(o, (() => {
            var a = Kr(() => t.status === Io.RUNNING || t.status === Io.CREATING);
            return () => a() ? Ie(MDe, {
              get color() {
                return n();
              },
              get spinSpeed() {
                return t.spinSpeed ?? "regular";
              },
              get size() {
                return t.size;
              }
            }) : Kr(() => !!(t.status === Io.FINISHED && t.finishedIconName))() ? Ie(Kx_, {
              get name() {
                return t.finishedIconName;
              },
              get size() {
                return t.finishedSize ?? t.size;
              },
              get style() {
                return {
                  color: n()
                };
              }
            }) : (() => {
              var l = jCc();
              return Wn(c => {
                var u = `${ni.asClassName(e())} ${t.size ? "" : "!text-[16px]"} bg-codicon-icon ${t.iconClass}`,
                  d = n(),
                  h = t.status === Io.FINISHED && t.finishedSize ? `${t.finishedSize}px` : t.size ? `${t.size}px` : void 0,
                  p = t.status === Io.ERROR ? .6 : void 0;
                return u !== c.e && Lr(l, c.e = u), d !== c.t && ((c.t = d) != null ? l.style.setProperty("color", d) : l.style.removeProperty("color")), h !== c.a && ((c.a = h) != null ? l.style.setProperty("font-size", h) : l.style.removeProperty("font-size")), p !== c.o && ((c.o = p) != null ? l.style.setProperty("opacity", p) : l.style.removeProperty("opacity")), c;
              }, {
                e: void 0,
                t: void 0,
                a: void 0,
                o: void 0
              }), l;
            })();
          })(), null), je(o, () => t.children, null), Wn(() => Lr(o, `background-composer-status-indicator-wrapper ${t.class ?? ""}`)), o;
        })();
      };
    }
  });
function ZeT() {
  const t = [Io.RUNNING, Io.FINISHED, Io.ERROR, Io.CREATING, Io.UNSPECIFIED],
    e = Hp(),
    [n, i] = Yt(e.get(h$i));
  Zn(e.sub(h$i, () => i(e.get(h$i))));
  const r = s => e.set(h$i, s);
  return Ie(gk, {
    title: "Status Indicator",
    style: {
      display: "flex",
      padding: "10px",
      gap: "8px",
      "flex-wrap": "wrap",
      "flex-direction": "column",
      "align-items": "flex-start",
      overflow: "auto"
    },
    get children() {
      return [(() => {
        var s = Yx_(),
          o = s.firstChild,
          a = o.nextSibling,
          l = a.nextSibling,
          c = l.firstChild,
          u = c.firstChild,
          d = u.nextSibling,
          h = c.nextSibling,
          p = h.firstChild,
          f = p.firstChild,
          g = f.firstChild,
          _ = h.nextSibling,
          b = _.firstChild,
          y = b.nextSibling;
        return d.addEventListener("change", S => r(Io[S.target.value])), je(d, Ie(Nu, {
          each: t,
          children: S => (() => {
            var k = eA_();
            return k.value = S, je(k, S), k;
          })()
        })), je(p, Ie(A7e, {
          get status() {
            return n();
          },
          hasStartedVm: !1
        }), f), je(f, n, null), je(y, Ie(Nu, {
          each: t,
          children: S => (() => {
            var k = tA_(),
              w = k.firstChild;
            return je(k, Ie(A7e, {
              status: S,
              hasStartedVm: !1
            }), w), je(w, S), k;
          })()
        })), Wn(() => d.value = n()), s;
      })(), (() => {
        var s = Xx_(),
          o = s.firstChild,
          a = o.nextSibling,
          l = a.firstChild,
          c = l.firstChild,
          u = c.firstChild,
          d = l.nextSibling,
          h = d.firstChild,
          p = h.firstChild,
          f = d.nextSibling,
          g = f.firstChild,
          _ = g.firstChild,
          b = f.nextSibling,
          y = b.firstChild,
          S = y.firstChild;
        return je(c, Ie(_Nn, {
          isLoading: !0
        }), u), je(h, Ie(_Nn, {
          isLoading: !1,
          isDone: !0
        }), p), je(g, Ie(_Nn, {
          isLoading: !1,
          number: 42
        }), _), je(y, Ie(_Nn, {
          isLoading: !1
        }), S), s;
      })(), (() => {
        var s = Zx_(),
          o = s.firstChild,
          a = o.nextSibling,
          l = a.nextSibling,
          c = l.firstChild,
          u = c.firstChild,
          d = c.nextSibling,
          h = d.firstChild,
          p = d.nextSibling,
          f = p.firstChild;
        return je(c, Ie(A7e, {
          get status() {
            return Io.RUNNING;
          },
          hasStartedVm: !0,
          class: "relative",
          get children() {
            return M7s();
          }
        }), u), je(d, Ie(A7e, {
          get status() {
            return Io.CREATING;
          },
          hasStartedVm: !0,
          class: "relative",
          get children() {
            var g = Qx_();
            return g.style.setProperty("color", "var(--vscode-editorError-foreground)"), g;
          }
        }), h), je(p, Ie(A7e, {
          get status() {
            return Io.FINISHED;
          },
          hasStartedVm: !0,
          class: "relative",
          get children() {
            return M7s();
          }
        }), f), s;
      })(), (() => {
        var s = Jx_(),
          o = s.firstChild,
          a = o.nextSibling,
          l = a.nextSibling,
          c = l.nextSibling,
          u = c.firstChild,
          d = u.nextSibling,
          h = d.nextSibling;
        return je(l, Ie(Nu, {
          each: [12, 16, 20, 24, 32, 48],
          children: p => (() => {
            var f = nA_(),
              g = f.firstChild,
              _ = g.nextSibling,
              b = _.firstChild;
            return je(g, Ie(A7e, {
              get status() {
                return Io.RUNNING;
              },
              hasStartedVm: !0,
              size: p
            }), null), je(g, Ie(A7e, {
              get status() {
                return Io.FINISHED;
              },
              hasStartedVm: !0,
              size: p
            }), null), je(g, Ie(A7e, {
              get status() {
                return Io.ERROR;
              },
              hasStartedVm: !0,
              size: p
            }), null), je(g, Ie(A7e, {
              get status() {
                return Io.CREATING;
              },
              hasStartedVm: !0,
              size: p
            }), null), je(_, p, b), f;
          })()
        })), je(h, Ie(Nu, {
          each: [16, 24, 32],
          children: p => (() => {
            var f = iA_(),
              g = f.firstChild,
              _ = g.firstChild;
            return je(f, Ie(A7e, {
              get status() {
                return Io.RUNNING;
              },
              hasStartedVm: !0,
              size: p,
              class: "relative",
              get children() {
                return M7s();
              }
            }), g), je(g, p, _), f;
          })()
        })), s;
      })()];
    }
  });
}
var Yx_,
  Xx_,
  M7s,
  Qx_,
  Zx_,
  Jx_,
  eA_,
  tA_,
  nA_,
  iA_,
  h$i,
  JeT = L({
    "StatusIndicatorSection.js"() {
      "use strict";

      E(), ut(), ut(), ut(), ut(), Fm(), _i(), Hu(), QeT(), qBg(), vk(), Yx_ = Ct('<div class="flex flex-col gap-4"><h3>Status Indicator Demo</h3><p>A component that displays different icons based on the status value.</p><div class="flex flex-col gap-4"><div class="flex gap-2 items-center"><label>Select status: </label><select class=monaco-select-box></select></div><div class="flex gap-4 items-center"><div class="flex items-center gap-2"><span>Current status: </span></div></div><div class="flex gap-4 mt-4"><h4>All statuses:</h4><div class="flex gap-4">'), Xx_ = Ct('<div class="flex flex-col gap-4 mt-8"><h3>ComposerLoadingDoneOrNumber Demo</h3><div class="flex flex-col gap-4"><div class="flex gap-4 items-center"><div class="flex items-center gap-2"><span>Loading state</span></div></div><div class="flex gap-4 items-center"><div class="flex items-center gap-2"><span>Done state</span></div></div><div class="flex gap-4 items-center"><div class="flex items-center gap-2"><span>Number state</span></div></div><div class="flex gap-4 items-center"><div class="flex items-center gap-2"><span>Default state'), M7s = Ct("<div class=bc-tab-unread>"), Qx_ = Ct('<span class="absolute -top-2 -right-2 text-xs font-bold">3'), Zx_ = Ct('<div class="flex flex-col gap-4 mt-8"><h3>Status Indicator with Children (Unread Indicator Example)</h3><p>The status icon can contain children that remain stationary while the icon spins. This is useful for badges, unread indicators, etc.</p><div class="flex gap-6 items-center"><div class="flex items-center gap-4"><span>Running with unread indicator</span></div><div class="flex items-center gap-4"><span>Creating with notification count</span></div><div class="flex items-center gap-4"><span>Finished with success badge</span></div></div><div class="mt-4 p-4 bg-gray-100 dark:bg-gray-800 rounded"><p class=text-sm><strong>Note:</strong> The children elements (badges, indicators) remain stationary while the status icon spins during RUNNING or CREATING states. This was fixed to prevent the entire component from rotating.'), Jx_ = Ct('<div class="flex flex-col gap-4 mt-8"><h3>Status Indicator Sizes</h3><p>The status indicator supports different sizes via the `size` prop.</p><div class="flex flex-col gap-4"></div><div class=mt-4><h4>Size with Children Elements</h4><p class="text-sm opacity-70 mb-4">The size prop also scales appropriately with child elements like badges.</p><div class="flex gap-6 items-center">'), eA_ = Ct("<option>"), tA_ = Ct('<div class="flex items-center gap-2"><span>'), nA_ = Ct('<div class="flex items-center gap-4"><div class="flex items-center gap-2"></div><span class="text-sm opacity-70">px'), iA_ = Ct('<div class="flex items-center gap-2"><span class=text-sm>px'), h$i = ys(Io.RUNNING);
    }
  });
function etT() {
  const t = Hp(),
    [e, n] = Yt(t.get(p$i)),
    [i, r] = Yt(t.get(m$i));
  Zn(t.sub(p$i, () => n(t.get(p$i)))), Zn(t.sub(m$i, () => r(t.get(m$i))));
  const s = a => t.set(p$i, a),
    o = a => t.set(m$i, a);
  return Ie(gk, {
    title: "Switch",
    get children() {
      var a = rA_(),
        l = a.firstChild,
        c = l.firstChild,
        u = c.firstChild,
        d = c.nextSibling,
        h = d.firstChild;
      return je(c, Ie(z9i, {
        get value() {
          return e();
        },
        onToggle: () => s(!e())
      }), null), je(d, Ie(z9i, {
        get value() {
          return i();
        },
        onToggle: () => o(!i()),
        size: "small"
      }), null), a;
    }
  });
}
var rA_,
  p$i,
  m$i,
  ttT = L({
    "SwitchGallerySection.js"() {
      "use strict";

      E(), ut(), ut(), ut(), _i(), Fm(), gsc(), vk(), rA_ = Ct('<div class="flex flex-col gap-6 p-4"><div class="flex items-center gap-8"><div class="flex flex-col gap-2"><div class="text-sm text-input-placeholder">Default</div></div><div class="flex flex-col gap-2"><div class="text-sm text-input-placeholder">Small'), p$i = ys(!1), m$i = ys(!0);
    }
  });
function ntT() {
  const t = async () => typeof Notification > "u" ? (console.warn("Notification API not available in this environment"), "denied") : Notification.permission !== "default" ? Notification.permission : await Notification.requestPermission(),
    e = async () => {
      if (typeof Notification > "u") {
        console.warn("Notification API not available in this environment");
        return;
      }
      const n = await t();
      n === "granted" ? new Notification("Cursor Test Notification", {
        body: "Hello from the Cursor UI gallery! \u{1FA84}"
      }) : n === "denied" && console.warn("Notification permission denied by the user");
    };
  return Ie(gk, {
    title: "System Notifications",
    get children() {
      var n = sA_(),
        i = n.firstChild;
      return je(i, Ie(dl, {
        onClick: e,
        children: "Send Test Notification"
      })), n;
    }
  });
}
var sA_,
  itT = L({
    "SystemNotificationsSection.js"() {
      "use strict";

      E(), ut(), ut(), ut(), W1(), vk(), sA_ = Ct('<div class="flex flex-col gap-4 p-4"><div class="flex gap-2 flex-wrap items-center">');
    }
  });
function rtT() {
  const t = as(),
    [e, n] = Yt(""),
    i = Hp();
  i.set(D7s, !1), i.set(eBn, null);
  const r = ja(i, D7s),
    s = y => i.set(D7s, y),
    [o, a] = Yt("");
  let l = null,
    c = null,
    u = !1,
    d = null;
  const h = y => new Promise(S => {
      d = () => S();
      const k = setTimeout(() => {
        d = null, i.set(eBn, null), S();
      }, y);
      i.set(eBn, k);
    }),
    p = () => {
      const y = i.get(eBn);
      y !== null && (clearTimeout(y), u || i.set(eBn, null));
      const S = d;
      d = null, S?.();
    },
    f = async () => {
      if (r()) return;
      const y = await t.aiService.aiClient();
      if (u) return;
      s(!0), n(`Connection started...
`);
      const S = 600 * 1e3;
      c = new mPe(S), l = new AbortController();
      const k = l.signal;
      try {
        n(I => I + `Pushing 1
`), c.push(new bvn({
          message: "Hello 1"
        }));
        const w = y.testBidi(c, {
          signal: k
        });
        n(I => I + `Pushing 2
`), c.push(new bvn({
          message: "Hello 2"
        }));
        let T = 0;
        for await (const I of w) {
          if (u || (n(A => A + `Received: ${I.message}
`), T++, await h(2e3), u)) break;
          T < 5 && (n(A => A + `Pushing ${T + 3}
`), c.push(new bvn({
            message: `Hello ${T + 3}`
          })));
        }
      } catch (w) {
        w.name !== "AbortError" && !u && n(T => T + `Error: ${w.message}
`);
      } finally {
        p(), c?.end(), c = null, l = null, u || s(!1);
      }
    },
    g = () => {
      r() && (p(), l?.abort(), l = null, s(!1), n(y => y + `Connection cancelled.
`));
    },
    _ = () => {
      if (!r() || !l || !c) return;
      const y = o();
      c.push(new bvn({
        message: y
      })), n(S => S + `Sent: ${y}
`);
    };
  Zn(() => {
    u = !0, p(), l && l.abort();
  });
  const b = () => ({
    ...Rxt(),
    namespace: "test",
    onError: y => {
      console.error(y);
    }
  });
  return (() => {
    var y = aA_(),
      S = y.firstChild,
      k = S.nextSibling,
      w = k.firstChild,
      T = w.nextSibling;
    return k.style.setProperty("display", "flex"), k.style.setProperty("flex-direction", "column"), k.style.setProperty("gap", "10px"), je(w, Ie(Xp, {
      title: "Start Request",
      get disabled() {
        return r();
      },
      onClick: f
    }), null), je(w, Ie(Xp, {
      title: "Cancel Request",
      get disabled() {
        return !r();
      },
      onClick: g
    }), null), T.style.setProperty("display", "flex"), T.style.setProperty("gap", "10px"), je(T, Ie(NQt, p1(ait, {
      maxHeight: 150,
      scrollableStyle: {
        border: "1px solid var(--vscode-input-border)",
        "border-radius": "6px",
        padding: "0px"
      },
      innerContainerStyle: {
        padding: "0px 0.5rem"
      },
      placeholder: "Type a long message here...",
      onSubmit: () => _(),
      supportsGit: !1,
      setText: I => a(I),
      supportsLink: !1,
      useArrowsForHistory: !1,
      source: "simple_input_box",
      editorConfig: b
    })), null), je(T, Ie(Xp, {
      title: "Send",
      get disabled() {
        return !r() || !o();
      },
      onClick: _
    }), null), je(k, Ie(gI, {
      style: {
        height: "200px",
        border: "1px solid var(--vscode-input-border)"
      },
      get children() {
        var I = oA_();
        return I.style.setProperty("margin", "10px"), I.style.setProperty("white-space", "pre-wrap"), je(I, e), I;
      }
    }), null), y;
  })();
}
var oA_,
  aA_,
  D7s,
  eBn,
  stT = L({
    "TestBidiSection.js"() {
      "use strict";

      E(), ut(), ut(), ut(), ut(), Fm(), _i(), cM(), Kg(), Vo(), Pxt(), UY(), ZNi(), o_(), XD(), u5(), oA_ = Ct("<pre>"), aA_ = Ct("<div class=section><h2>Test Bidi</h2><div><div></div><div>"), D7s = ys(!1), eBn = ys(null);
    }
  });
function otT() {
  const {
      showHover: t,
      hideHover: e
    } = OF(),
    {
      showLargeHover: n,
      hideHover: i,
      currentHoverModel: r,
      showLargeJSXHover: s
    } = tct(),
    o = Hp();
  Zn(() => {
    e(), i();
  });
  const a = {
      padding: "8px 16px",
      background: "var(--vscode-button-background)",
      color: "var(--vscode-button-foreground)",
      cursor: "pointer",
      "border-radius": "4px",
      margin: "8px 0",
      display: "inline-block"
    },
    l = {
      "margin-bottom": "24px"
    },
    c = {
      display: "flex",
      flexWrap: "wrap",
      gap: "12px"
    };
  return Ie(gk, {
    title: "Tooltips",
    get children() {
      return [(() => {
        var u = dA_(),
          d = u.firstChild,
          h = d.nextSibling,
          p = h.nextSibling,
          f = p.firstChild,
          g = f.nextSibling,
          _ = g.nextSibling,
          b = _.nextSibling,
          y = b.nextSibling,
          S = y.nextSibling;
        return h.style.setProperty("margin-bottom", "12px"), f.addEventListener("mouseleave", () => {
          e();
        }), f.addEventListener("mouseenter", k => {
          t({
            content: "This tooltip appears below the element",
            target: k.currentTarget,
            position: {
              hoverPosition: $u.BELOW
            },
            appearance: {
              showPointer: !0
            }
          });
        }), g.addEventListener("mouseleave", () => {
          e();
        }), g.addEventListener("mouseenter", k => {
          t({
            content: "This tooltip appears above the element",
            target: k.currentTarget,
            position: {
              hoverPosition: $u.ABOVE
            },
            appearance: {
              showPointer: !0
            }
          });
        }), _.addEventListener("mouseleave", () => {
          e();
        }), _.addEventListener("mouseenter", k => {
          t({
            content: "This tooltip appears to the left of the element",
            target: k.currentTarget,
            position: {
              hoverPosition: $u.LEFT
            },
            appearance: {
              showPointer: !0
            }
          });
        }), b.addEventListener("mouseleave", () => {
          e();
        }), b.addEventListener("mouseenter", k => {
          t({
            content: "This tooltip appears to the right of the element",
            target: k.currentTarget,
            position: {
              hoverPosition: $u.RIGHT
            },
            appearance: {
              showPointer: !0
            }
          });
        }), y.addEventListener("click", () => {
          e();
        }), y.addEventListener("mouseenter", k => {
          t({
            content: "This tooltip is sticky and will not go away on mouse leave",
            target: k.currentTarget,
            position: {
              hoverPosition: $u.BELOW
            },
            persistence: {
              sticky: !0
            },
            appearance: {
              showPointer: !0
            }
          });
        }), S.addEventListener("mouseleave", () => {
          e();
        }), S.addEventListener("mouseenter", k => {
          const w = o.get($Cc) + 1;
          o.set($Cc, w), t({
            content: `You've hovered ${w} times`,
            target: k.currentTarget,
            position: {
              hoverPosition: $u.BELOW
            },
            appearance: {
              showPointer: !0
            }
          });
        }), Wn(k => {
          var w = l,
            T = c,
            I = a,
            A = a,
            P = a,
            M = a,
            N = a,
            O = a;
          return k.e = Ka(u, w, k.e), k.t = Ka(p, T, k.t), k.a = Ka(f, I, k.a), k.o = Ka(g, A, k.o), k.i = Ka(_, P, k.i), k.n = Ka(b, M, k.n), k.s = Ka(y, N, k.s), k.h = Ka(S, O, k.h), k;
        }, {
          e: void 0,
          t: void 0,
          a: void 0,
          o: void 0,
          i: void 0,
          n: void 0,
          s: void 0,
          h: void 0
        }), u;
      })(), (() => {
        var u = hA_(),
          d = u.firstChild,
          h = d.nextSibling,
          p = h.nextSibling,
          f = p.firstChild,
          g = f.nextSibling,
          _ = g.nextSibling,
          b = _.nextSibling;
        return h.style.setProperty("margin-bottom", "12px"), f.addEventListener("mouseleave", () => {
          i("basic-model");
        }), f.addEventListener("mouseenter", y => {
          n(y, "Basic large tooltip with custom styling", $u.BELOW, "basic-model");
        }), g.addEventListener("mouseleave", () => {
          i("html-model");
        }), g.addEventListener("mouseenter", y => {
          const S = document.createElement("div");
          S.innerHTML = `
								<div class="thinking-tooltip-description">
									Custom HTML content with styling
								</div>
								<div class="continuous-gradient-container gradient-high">
									<span class="${ni.asClassName(yt.brain)}"></span>
									<span>AI-powered tooltip</span>
								</div>
							`, n(y, S, $u.BELOW, "html-model");
        }), _.addEventListener("mouseleave", () => {
          i("rich-model");
        }), _.addEventListener("mouseenter", y => {
          const S = document.createElement("div");
          S.innerHTML = `
								<div class="thinking-tooltip-description">
									Rich tooltip with multiple lines
								</div>
								<div class="thinking-tooltip-description">
									Second line with more information
								</div>
								<div class="gradient-text-high">
									Gradient text effect
								</div>
							`, n(y, S, $u.RIGHT, "rich-model");
        }), b.addEventListener("mouseleave", () => {
          i("model-tracker");
        }), b.addEventListener("mouseenter", y => {
          const S = document.createElement("div");
          S.innerHTML = `
								<div class="thinking-tooltip-description">
									Current model: <strong>${r() || "None"}</strong>
								</div>
								<div class="thinking-tooltip-description">
									Hover over other examples to change the model
								</div>
							`, n(y, S, $u.BELOW, "model-tracker");
        }), Wn(y => {
          var S = l,
            k = c,
            w = a,
            T = a,
            I = a,
            A = a;
          return y.e = Ka(u, S, y.e), y.t = Ka(p, k, y.t), y.a = Ka(f, w, y.a), y.o = Ka(g, T, y.o), y.i = Ka(_, I, y.i), y.n = Ka(b, A, y.n), y;
        }, {
          e: void 0,
          t: void 0,
          a: void 0,
          o: void 0,
          i: void 0,
          n: void 0
        }), u;
      })(), (() => {
        var u = pA_(),
          d = u.firstChild,
          h = d.nextSibling,
          p = h.nextSibling,
          f = p.firstChild,
          g = f.nextSibling,
          _ = g.nextSibling,
          b = _.nextSibling;
        return h.style.setProperty("margin-bottom", "12px"), f.addEventListener("mouseleave", () => {
          i("simple-jsx-model");
        }), f.addEventListener("mouseenter", y => {
          s(y, () => Ie(fA_, {}), $u.BELOW, "simple-jsx-model");
        }), g.addEventListener("mouseleave", () => {
          i("complex-jsx-model");
        }), g.addEventListener("mouseenter", y => {
          s(y, () => Ie(gA_, {}), $u.BELOW, "complex-jsx-model");
        }), _.addEventListener("mouseleave", () => {
          i("gradient-jsx-model");
        }), _.addEventListener("mouseenter", y => {
          s(y, () => Ie(vA_, {}), $u.RIGHT, "gradient-jsx-model");
        }), b.addEventListener("mouseleave", () => {
          i("jsx-tracker-model");
        }), b.addEventListener("mouseenter", y => {
          s(y, () => (() => {
            var S = mA_(),
              k = S.firstChild,
              w = k.nextSibling,
              T = w.firstChild,
              I = w.nextSibling;
            return k.style.setProperty("margin-bottom", "4px"), je(w, () => r() || "None", null), I.style.setProperty("margin-top", "4px"), I.style.setProperty("font-size", "10px"), S;
          })(), $u.BELOW, "jsx-tracker-model");
        }), Wn(y => {
          var S = l,
            k = c,
            w = a,
            T = a,
            I = a,
            A = a;
          return y.e = Ka(u, S, y.e), y.t = Ka(p, k, y.t), y.a = Ka(f, w, y.a), y.o = Ka(g, T, y.o), y.i = Ka(_, I, y.i), y.n = Ka(b, A, y.n), y;
        }, {
          e: void 0,
          t: void 0,
          a: void 0,
          o: void 0,
          i: void 0,
          n: void 0
        }), u;
      })()];
    }
  });
}