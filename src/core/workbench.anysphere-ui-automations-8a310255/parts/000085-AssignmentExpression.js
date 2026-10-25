Gyr = i(({
        children: r,
        className: e,
        minZoom: a = .5,
        maxZoom: s = 3,
        zoomStep: l = .1,
        showControls: u = !0,
        initialZoom: p = 1,
        fullscreen: m = !1
      }) => {
        let {
            RotateCcwIcon: b,
            ZoomInIcon: g,
            ZoomOutIcon: _
          } = Z4(),
          k = ol(),
          x = $C(),
          C = qm(null),
          E = qm(null),
          [A, $] = dh(p),
          [I, R] = dh({
            x: 0,
            y: 0
          }),
          [M, P] = dh(!1),
          [j, L] = dh({
            x: 0,
            y: 0
          }),
          [z, B] = dh({
            x: 0,
            y: 0
          }),
          F = cw(te => {
            $(ne => Math.max(a, Math.min(s, ne + te)));
          }, [a, s]),
          q = cw(() => {
            F(l);
          }, [F, l]),
          H = cw(() => {
            F(-l);
          }, [F, l]),
          Z = cw(() => {
            $(p), R({
              x: 0,
              y: 0
            });
          }, [p]),
          V = cw(te => {
            te.preventDefault();
            let ne = te.deltaY > 0 ? -l : l;
            F(ne);
          }, [F, l]),
          K = cw(te => {
            if (te.button !== 0 || te.isPrimary === !1) return;
            P(!0), L({
              x: te.clientX,
              y: te.clientY
            }), B(I);
            let ne = te.currentTarget;
            ne instanceof HTMLElement && ne.setPointerCapture(te.pointerId);
          }, [I]),
          X = cw(te => {
            if (!M) return;
            te.preventDefault();
            let ne = te.clientX - j.x,
              ie = te.clientY - j.y;
            R({
              x: z.x + ne,
              y: z.y + ie
            });
          }, [M, j, z]),
          J = cw(te => {
            P(!1);
            let ne = te.currentTarget;
            ne instanceof HTMLElement && ne.releasePointerCapture(te.pointerId);
          }, []);
        return f0(() => {
          let te = C.current;
          if (te) return te.addEventListener("wheel", V, {
            passive: !1
          }), () => {
            te.removeEventListener("wheel", V);
          };
        }, [V]), f0(() => {
          let te = E.current;
          if (te && M) return document.body.style.userSelect = "none", te.addEventListener("pointermove", X, {
            passive: !1
          }), te.addEventListener("pointerup", J), te.addEventListener("pointercancel", J), () => {
            document.body.style.userSelect = "", te.removeEventListener("pointermove", X), te.removeEventListener("pointerup", J), te.removeEventListener("pointercancel", J);
          };
        }, [M, X, J]), bl("div", {
          className: k("relative flex flex-col", m ? "h-full w-full" : "min-h-28 w-full", e),
          ref: C,
          style: {
            cursor: M ? "grabbing" : "grab"
          },
          children: [u ? bl("div", {
            className: k("absolute z-10 flex flex-col gap-1 rounded-md border border-border bg-background/80 p-1 supports-[backdrop-filter]:bg-background/70 supports-[backdrop-filter]:backdrop-blur-sm", m ? "bottom-4 left-4" : "bottom-2 left-2"),
            children: [Tn("button", {
              "aria-label": x.zoomIn,
              className: k("flex items-center justify-center rounded p-1.5 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground disabled:cursor-not-allowed disabled:opacity-50"),
              disabled: A >= s,
              onClick: q,
              title: x.zoomIn,
              type: "button",
              children: Tn(g, {
                "aria-hidden": "true",
                size: 16
              })
            }), Tn("button", {
              "aria-label": x.zoomOut,
              className: k("flex items-center justify-center rounded p-1.5 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground disabled:cursor-not-allowed disabled:opacity-50"),
              disabled: A <= a,
              onClick: H,
              title: x.zoomOut,
              type: "button",
              children: Tn(_, {
                "aria-hidden": "true",
                size: 16
              })
            }), Tn("button", {
              "aria-label": x.resetView,
              className: k("flex items-center justify-center rounded p-1.5 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"),
              onClick: Z,
              title: x.resetView,
              type: "button",
              children: Tn(b, {
                "aria-hidden": "true",
                size: 16
              })
            })]
          }) : null, Tn("div", {
            className: k("flex-1 origin-center transition-transform duration-150 ease-out", m ? "flex h-full w-full items-center justify-center" : "flex w-full items-center justify-center"),
            onPointerDown: K,
            ref: E,
            role: "application",
            style: {
              transform: `translate(${I.x}px, ${I.y}px) scale(${A})`,
              transformOrigin: "center center",
              touchAction: "none",
              willChange: "transform"
            },
            children: r
          })]
        });
      }, "or"), YLt = i(({
        chart: r,
        className: e,
        config: a,
        fullscreen: s = !1,
        showControls: l = !0
      }) => {
        let u = ol(),
          [p, m] = dh(null),
          [b, g] = dh(!1),
          [_, k] = dh(""),
          [x, C] = dh(""),
          [E, A] = dh(0),
          {
            mermaid: $
          } = Gh(Nb),
          I = dMe(),
          R = $?.errorComponent,
          {
            shouldRender: M,
            containerRef: P
          } = q1r({
            immediate: s
          });
        if (f0(() => {
          if (M) {
            if (!I) {
              m("Mermaid plugin not available. Please add the mermaid plugin to enable diagram rendering.");
              return;
            }
            (async () => {
              try {
                m(null), g(!0);
                let L = I.getMermaid(a),
                  z = r.split("").reduce((q, H) => (q << 5) - q + H.charCodeAt(0) | 0, 0),
                  B = `mermaid-${Math.abs(z)}-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`,
                  {
                    svg: F
                  } = await L.render(B, r);
                k(F), C(F);
              } catch (L) {
                if (!(x || _)) {
                  let z = L instanceof Error ? L.message : "Failed to render Mermaid chart";
                  m(z);
                }
              } finally {
                g(!1);
              }
            })();
          }
        }, [r, a, E, M, I]), !(M || _ || x)) return Tn("div", {
          className: u("my-4 min-h-[200px]", e),
          ref: P
        });
        if (b && !_ && !x) return Tn("div", {
          className: u("my-4 flex justify-center p-4", e),
          ref: P,
          children: bl("div", {
            className: u("flex items-center space-x-2 text-muted-foreground"),
            children: [Tn("div", {
              className: u("h-4 w-4 animate-spin rounded-full border-current border-b-2")
            }), Tn("span", {
              className: u("text-sm"),
              children: "Loading diagram..."
            })]
          })
        });
        if (p && !_ && !x) return R ? Tn("div", {
          ref: P,
          children: Tn(R, {
            chart: r,
            error: p,
            retry: i(() => A(z => z + 1), "N")
          })
        }) : bl("div", {
          className: u("rounded-md bg-red-50 p-4", e),
          ref: P,
          children: [bl("p", {
            className: u("font-mono text-red-700 text-sm"),
            children: ["Mermaid Error: ", p]
          }), bl("details", {
            className: u("mt-2"),
            children: [Tn("summary", {
              className: u("cursor-pointer text-red-600 text-xs"),
              children: "Show Code"
            }), Tn("pre", {
              className: u("mt-2 overflow-x-auto rounded bg-red-100 p-2 text-red-800 text-xs"),
              children: r
            })]
          })]
        });
        let j = _ || x;
        return Tn("div", {
          className: u("size-full", e),
          "data-streamdown": "mermaid",
          ref: P,
          children: Tn(Gyr, {
            className: u(s ? "size-full overflow-hidden" : "overflow-hidden", e),
            fullscreen: s,
            maxZoom: 3,
            minZoom: .5,
            showControls: l,
            zoomStep: .1,
            children: Tn("div", {
              "aria-label": "Mermaid chart",
              className: u("flex justify-center", s ? "size-full items-center" : null),
              dangerouslySetInnerHTML: {
                __html: j
              },
              role: "img"
            })
          })
        });
      }, "Vo")