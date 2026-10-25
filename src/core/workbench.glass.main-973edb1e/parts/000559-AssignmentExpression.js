EFh = ({
        children: t,
        className: e,
        minZoom: n = .5,
        maxZoom: i = 3,
        zoomStep: r = .1,
        showControls: s = !0,
        initialZoom: o = 1,
        fullscreen: a = !1
      }) => {
        let {
            RotateCcwIcon: l,
            ZoomInIcon: c,
            ZoomOutIcon: u
          } = r2e(),
          d = sI(),
          h = v5e(),
          p = _B(null),
          f = _B(null),
          [g, _] = e$(o),
          [b, y] = e$({
            x: 0,
            y: 0
          }),
          [S, k] = e$(!1),
          [w, T] = e$({
            x: 0,
            y: 0
          }),
          [I, A] = e$({
            x: 0,
            y: 0
          }),
          P = Dhe(W => {
            _(z => Math.max(n, Math.min(i, z + W)));
          }, [n, i]),
          M = Dhe(() => {
            P(r);
          }, [P, r]),
          N = Dhe(() => {
            P(-r);
          }, [P, r]),
          O = Dhe(() => {
            _(o), y({
              x: 0,
              y: 0
            });
          }, [o]),
          U = Dhe(W => {
            W.preventDefault();
            let z = W.deltaY > 0 ? -r : r;
            P(z);
          }, [P, r]),
          j = Dhe(W => {
            if (W.button !== 0 || W.isPrimary === !1) return;
            k(!0), T({
              x: W.clientX,
              y: W.clientY
            }), A(b);
            let z = W.currentTarget;
            z instanceof HTMLElement && z.setPointerCapture(W.pointerId);
          }, [b]),
          $ = Dhe(W => {
            if (!S) return;
            W.preventDefault();
            let z = W.clientX - w.x,
              K = W.clientY - w.y;
            y({
              x: I.x + z,
              y: I.y + K
            });
          }, [S, w, I]),
          H = Dhe(W => {
            k(!1);
            let z = W.currentTarget;
            z instanceof HTMLElement && z.releasePointerCapture(W.pointerId);
          }, []);
        return kne(() => {
          let W = p.current;
          if (W) return W.addEventListener("wheel", U, {
            passive: !1
          }), () => {
            W.removeEventListener("wheel", U);
          };
        }, [U]), kne(() => {
          let W = f.current;
          if (W && S) return document.body.style.userSelect = "none", W.addEventListener("pointermove", $, {
            passive: !1
          }), W.addEventListener("pointerup", H), W.addEventListener("pointercancel", H), () => {
            document.body.style.userSelect = "", W.removeEventListener("pointermove", $), W.removeEventListener("pointerup", H), W.removeEventListener("pointercancel", H);
          };
        }, [S, $, H]), zI("div", {
          className: d("relative flex flex-col", a ? "h-full w-full" : "min-h-28 w-full", e),
          ref: p,
          style: {
            cursor: S ? "grabbing" : "grab"
          },
          children: [s ? zI("div", {
            className: d("absolute z-10 flex flex-col gap-1 rounded-md border border-border bg-background/80 p-1 supports-[backdrop-filter]:bg-background/70 supports-[backdrop-filter]:backdrop-blur-sm", a ? "bottom-4 left-4" : "bottom-2 left-2"),
            children: [Va("button", {
              "aria-label": h.zoomIn,
              className: d("flex items-center justify-center rounded p-1.5 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground disabled:cursor-not-allowed disabled:opacity-50"),
              disabled: g >= i,
              onClick: M,
              title: h.zoomIn,
              type: "button",
              children: Va(c, {
                "aria-hidden": "true",
                size: 16
              })
            }), Va("button", {
              "aria-label": h.zoomOut,
              className: d("flex items-center justify-center rounded p-1.5 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground disabled:cursor-not-allowed disabled:opacity-50"),
              disabled: g <= n,
              onClick: N,
              title: h.zoomOut,
              type: "button",
              children: Va(u, {
                "aria-hidden": "true",
                size: 16
              })
            }), Va("button", {
              "aria-label": h.resetView,
              className: d("flex items-center justify-center rounded p-1.5 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"),
              onClick: O,
              title: h.resetView,
              type: "button",
              children: Va(l, {
                "aria-hidden": "true",
                size: 16
              })
            })]
          }) : null, Va("div", {
            className: d("flex-1 origin-center transition-transform duration-150 ease-out", a ? "flex h-full w-full items-center justify-center" : "flex w-full items-center justify-center"),
            onPointerDown: j,
            ref: f,
            role: "application",
            style: {
              transform: `translate(${b.x}px, ${b.y}px) scale(${g})`,
              transformOrigin: "center center",
              touchAction: "none",
              willChange: "transform"
            },
            children: t
          })]
        });
      }, vga = ({
        chart: t,
        className: e,
        config: n,
        fullscreen: i = !1,
        showControls: r = !0
      }) => {
        let s = sI(),
          [o, a] = e$(null),
          [l, c] = e$(!1),
          [u, d] = e$(""),
          [h, p] = e$(""),
          [f, g] = e$(0),
          {
            mermaid: _
          } = WW(KY),
          b = w5r(),
          y = _?.errorComponent,
          {
            shouldRender: S,
            containerRef: k
          } = C41({
            immediate: i
          });
        if (kne(() => {
          if (S) {
            if (!b) {
              a("Mermaid plugin not available. Please add the mermaid plugin to enable diagram rendering.");
              return;
            }
            (async () => {
              try {
                a(null), c(!0);
                let T = b.getMermaid(n),
                  I = t.split("").reduce((M, N) => (M << 5) - M + N.charCodeAt(0) | 0, 0),
                  A = `mermaid-${Math.abs(I)}-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`,
                  {
                    svg: P
                  } = await T.render(A, t);
                d(P), p(P);
              } catch (T) {
                if (!(h || u)) {
                  let I = T instanceof Error ? T.message : "Failed to render Mermaid chart";
                  a(I);
                }
              } finally {
                c(!1);
              }
            })();
          }
        }, [t, n, f, S, b]), !(S || u || h)) return Va("div", {
          className: s("my-4 min-h-[200px]", e),
          ref: k
        });
        if (l && !u && !h) return Va("div", {
          className: s("my-4 flex justify-center p-4", e),
          ref: k,
          children: zI("div", {
            className: s("flex items-center space-x-2 text-muted-foreground"),
            children: [Va("div", {
              className: s("h-4 w-4 animate-spin rounded-full border-current border-b-2")
            }), Va("span", {
              className: s("text-sm"),
              children: "Loading diagram..."
            })]
          })
        });
        if (o && !u && !h) return y ? Va("div", {
          ref: k,
          children: Va(y, {
            chart: t,
            error: o,
            retry: () => g(I => I + 1)
          })
        }) : zI("div", {
          className: s("rounded-md bg-red-50 p-4", e),
          ref: k,
          children: [zI("p", {
            className: s("font-mono text-red-700 text-sm"),
            children: ["Mermaid Error: ", o]
          }), zI("details", {
            className: s("mt-2"),
            children: [Va("summary", {
              className: s("cursor-pointer text-red-600 text-xs"),
              children: "Show Code"
            }), Va("pre", {
              className: s("mt-2 overflow-x-auto rounded bg-red-100 p-2 text-red-800 text-xs"),
              children: t
            })]
          })]
        });
        let w = u || h;
        return Va("div", {
          className: s("size-full", e),
          "data-streamdown": "mermaid",
          ref: k,
          children: Va(EFh, {
            className: s(i ? "size-full overflow-hidden" : "overflow-hidden", e),
            fullscreen: i,
            maxZoom: 3,
            minZoom: .5,
            showControls: r,
            zoomStep: .1,
            children: Va("div", {
              "aria-label": "Mermaid chart",
              className: s("flex justify-center", i ? "size-full items-center" : null),
              dangerouslySetInnerHTML: {
                __html: w
              },
              role: "img"
            })
          })
        });
      }