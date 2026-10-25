tOl = ({
        children: e,
        className: t,
        minZoom: n = .5,
        maxZoom: i = 3,
        zoomStep: r = .1,
        showControls: s = !0,
        initialZoom: o = 1,
        fullscreen: a = !1
      }) => {
        let {
            RotateCcwIcon: c,
            ZoomInIcon: l,
            ZoomOutIcon: u
          } = b_e(),
          h = i0(),
          p = X0e(),
          g = uF(null),
          f = uF(null),
          [v, b] = V5(o),
          [y, w] = V5({
            x: 0,
            y: 0
          }),
          [E, x] = V5(!1),
          [A, M] = V5({
            x: 0,
            y: 0
          }),
          [D, L] = V5({
            x: 0,
            y: 0
          }),
          O = Vee(Y => {
            b(Z => Math.max(n, Math.min(i, Z + Y)));
          }, [n, i]),
          F = Vee(() => {
            O(r);
          }, [O, r]),
          H = Vee(() => {
            O(-r);
          }, [O, r]),
          B = Vee(() => {
            b(o), w({
              x: 0,
              y: 0
            });
          }, [o]),
          G = Vee(Y => {
            Y.preventDefault();
            let Z = Y.deltaY > 0 ? -r : r;
            O(Z);
          }, [O, r]),
          j = Vee(Y => {
            if (Y.button !== 0 || Y.isPrimary === !1) return;
            x(!0), M({
              x: Y.clientX,
              y: Y.clientY
            }), L(y);
            let Z = Y.currentTarget;
            Z instanceof HTMLElement && Z.setPointerCapture(Y.pointerId);
          }, [y]),
          q = Vee(Y => {
            if (!E) return;
            Y.preventDefault();
            let Z = Y.clientX - A.x,
              X = Y.clientY - A.y;
            w({
              x: D.x + Z,
              y: D.y + X
            });
          }, [E, A, D]),
          z = Vee(Y => {
            x(!1);
            let Z = Y.currentTarget;
            Z instanceof HTMLElement && Z.releasePointerCapture(Y.pointerId);
          }, []);
        return cq(() => {
          let Y = g.current;
          if (Y) return Y.addEventListener("wheel", G, {
            passive: !1
          }), () => {
            Y.removeEventListener("wheel", G);
          };
        }, [G]), cq(() => {
          let Y = f.current;
          if (Y && E) return document.body.style.userSelect = "none", Y.addEventListener("pointermove", q, {
            passive: !1
          }), Y.addEventListener("pointerup", z), Y.addEventListener("pointercancel", z), () => {
            document.body.style.userSelect = "", Y.removeEventListener("pointermove", q), Y.removeEventListener("pointerup", z), Y.removeEventListener("pointercancel", z);
          };
        }, [E, q, z]), N0("div", {
          className: h("relative flex flex-col", a ? "h-full w-full" : "min-h-28 w-full", t),
          ref: g,
          style: {
            cursor: E ? "grabbing" : "grab"
          },
          children: [s ? N0("div", {
            className: h("absolute z-10 flex flex-col gap-1 rounded-md border border-border bg-background/80 p-1 supports-[backdrop-filter]:bg-background/70 supports-[backdrop-filter]:backdrop-blur-sm", a ? "bottom-4 left-4" : "bottom-2 left-2"),
            children: [Lo("button", {
              "aria-label": p.zoomIn,
              className: h("flex items-center justify-center rounded p-1.5 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground disabled:cursor-not-allowed disabled:opacity-50"),
              disabled: v >= i,
              onClick: F,
              title: p.zoomIn,
              type: "button",
              children: Lo(l, {
                "aria-hidden": "true",
                size: 16
              })
            }), Lo("button", {
              "aria-label": p.zoomOut,
              className: h("flex items-center justify-center rounded p-1.5 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground disabled:cursor-not-allowed disabled:opacity-50"),
              disabled: v <= n,
              onClick: H,
              title: p.zoomOut,
              type: "button",
              children: Lo(u, {
                "aria-hidden": "true",
                size: 16
              })
            }), Lo("button", {
              "aria-label": p.resetView,
              className: h("flex items-center justify-center rounded p-1.5 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"),
              onClick: B,
              title: p.resetView,
              type: "button",
              children: Lo(c, {
                "aria-hidden": "true",
                size: 16
              })
            })]
          }) : null, Lo("div", {
            className: h("flex-1 origin-center transition-transform duration-150 ease-out", a ? "flex h-full w-full items-center justify-center" : "flex w-full items-center justify-center"),
            onPointerDown: j,
            ref: f,
            role: "application",
            style: {
              transform: `translate(${y.x}px, ${y.y}px) scale(${v})`,
              transformOrigin: "center center",
              touchAction: "none",
              willChange: "transform"
            },
            children: e
          })]
        });
      }, UEs = ({
        chart: e,
        className: t,
        config: n,
        fullscreen: i = !1,
        showControls: r = !0
      }) => {
        let s = i0(),
          [o, a] = V5(null),
          [c, l] = V5(!1),
          [u, h] = V5(""),
          [p, g] = V5(""),
          [f, v] = V5(0),
          {
            mermaid: b
          } = j6(O$),
          y = HPi(),
          w = b?.errorComponent,
          {
            shouldRender: E,
            containerRef: x
          } = C0f({
            immediate: i
          });
        if (cq(() => {
          if (E) {
            if (!y) {
              a("Mermaid plugin not available. Please add the mermaid plugin to enable diagram rendering.");
              return;
            }
            (async () => {
              try {
                a(null), l(!0);
                let M = y.getMermaid(n),
                  D = e.split("").reduce((F, H) => (F << 5) - F + H.charCodeAt(0) | 0, 0),
                  L = `mermaid-${Math.abs(D)}-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`,
                  {
                    svg: O
                  } = await M.render(L, e);
                h(O), g(O);
              } catch (M) {
                if (!(p || u)) {
                  let D = M instanceof Error ? M.message : "Failed to render Mermaid chart";
                  a(D);
                }
              } finally {
                l(!1);
              }
            })();
          }
        }, [e, n, f, E, y]), !(E || u || p)) return Lo("div", {
          className: s("my-4 min-h-[200px]", t),
          ref: x
        });
        if (c && !u && !p) return Lo("div", {
          className: s("my-4 flex justify-center p-4", t),
          ref: x,
          children: N0("div", {
            className: s("flex items-center space-x-2 text-muted-foreground"),
            children: [Lo("div", {
              className: s("h-4 w-4 animate-spin rounded-full border-current border-b-2")
            }), Lo("span", {
              className: s("text-sm"),
              children: "Loading diagram..."
            })]
          })
        });
        if (o && !u && !p) return w ? Lo("div", {
          ref: x,
          children: Lo(w, {
            chart: e,
            error: o,
            retry: () => v(D => D + 1)
          })
        }) : N0("div", {
          className: s("rounded-md bg-red-50 p-4", t),
          ref: x,
          children: [N0("p", {
            className: s("font-mono text-red-700 text-sm"),
            children: ["Mermaid Error: ", o]
          }), N0("details", {
            className: s("mt-2"),
            children: [Lo("summary", {
              className: s("cursor-pointer text-red-600 text-xs"),
              children: "Show Code"
            }), Lo("pre", {
              className: s("mt-2 overflow-x-auto rounded bg-red-100 p-2 text-red-800 text-xs"),
              children: e
            })]
          })]
        });
        let A = u || p;
        return Lo("div", {
          className: s("size-full", t),
          "data-streamdown": "mermaid",
          ref: x,
          children: Lo(tOl, {
            className: s(i ? "size-full overflow-hidden" : "overflow-hidden", t),
            fullscreen: i,
            maxZoom: 3,
            minZoom: .5,
            showControls: r,
            zoomStep: .1,
            children: Lo("div", {
              "aria-label": "Mermaid chart",
              className: s("flex justify-center", i ? "size-full items-center" : null),
              dangerouslySetInnerHTML: {
                __html: A
              },
              role: "img"
            })
          })
        });
      }