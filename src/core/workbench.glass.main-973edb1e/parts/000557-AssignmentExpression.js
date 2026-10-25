f5h = ({
        node: t,
        className: e,
        src: n,
        alt: i,
        onLoad: r,
        onError: s,
        showControls: o = !0,
        showDownloadControl: a = !0,
        ...l
      }) => {
        let {
            DownloadIcon: c
          } = r2e(),
          u = sI(),
          d = _B(null),
          [h, p] = e$(!1),
          [f, g] = e$(!1),
          _ = v5e(),
          b = l.width != null || l.height != null,
          y = (h || b) && !f && o && a,
          S = f && !b;
        kne(() => {
          let I = d.current;
          if (I != null && I.complete) {
            let A = I.naturalWidth > 0;
            p(A), g(!A);
          }
        }, []);
        let k = Dhe(I => {
            p(!0), g(!1), r?.(I);
          }, [r]),
          w = Dhe(I => {
            p(!1), g(!0), s?.(I);
          }, [s]),
          T = async () => {
            if (n) try {
              let I = await (await fetch(n)).blob(),
                A = new URL(n, window.location.origin).pathname.split("/").pop() || "",
                P = A.split(".").pop(),
                M = A.includes(".") && P !== void 0 && P.length <= 4,
                N = "";
              if (M) N = A;else {
                let O = I.type,
                  U = "png";
                O.includes("jpeg") || O.includes("jpg") ? U = "jpg" : O.includes("png") ? U = "png" : O.includes("svg") ? U = "svg" : O.includes("gif") ? U = "gif" : O.includes("webp") && (U = "webp"), N = `${(i || A || "image").replace(m5h, "")}.${U}`;
              }
              Hjt(N, I, I.type);
            } catch {
              window.open(n, "_blank");
            }
          };
        return n ? zI("div", {
          className: u("group relative my-4 inline-block"),
          "data-streamdown": "image-wrapper",
          children: [Va("img", {
            alt: i,
            className: u("max-w-full rounded-lg", S && "hidden", e),
            "data-streamdown": "image",
            onError: w,
            onLoad: k,
            ref: d,
            src: n,
            ...l
          }), S && Va("span", {
            className: u("text-muted-foreground text-xs italic"),
            "data-streamdown": "image-fallback",
            children: _.imageNotAvailable
          }), o && Va("div", {
            className: u("pointer-events-none absolute inset-0 hidden rounded-lg bg-black/10 group-hover:block"),
            "data-streamdown": "image-overlay"
          }), y && Va("button", {
            className: u("absolute right-2 bottom-2 flex h-8 w-8 cursor-pointer items-center justify-center rounded-md border border-border bg-background/90 shadow-sm backdrop-blur-sm transition-all duration-200 hover:bg-background", "opacity-0 group-hover:opacity-100"),
            onClick: T,
            title: _.downloadImage,
            type: "button",
            children: Va(c, {
              size: 14
            })
          })]
        }) : null;
      }, ISn = 0, b5r = () => {
        ISn += 1, ISn === 1 && (document.body.style.overflow = "hidden");
      }, y5r = () => {
        ISn = Math.max(0, ISn - 1), ISn === 0 && (document.body.style.overflow = "");
      }, g5h = ({
        url: t,
        isOpen: e,
        onClose: n,
        onConfirm: i
      }) => {
        let {
            CheckIcon: r,
            CopyIcon: s,
            ExternalLinkIcon: o,
            XIcon: a
          } = r2e(),
          l = sI(),
          [c, u] = e$(!1),
          d = v5e(),
          h = Dhe(async () => {
            try {
              await navigator.clipboard.writeText(t), u(!0), setTimeout(() => u(!1), 2e3);
            } catch {}
          }, [t]),
          p = Dhe(() => {
            i(), n();
          }, [i, n]);
        if (kne(() => {
          if (e) {
            b5r();
            let g = _ => {
              _.key === "Escape" && n();
            };
            return document.addEventListener("keydown", g), () => {
              document.removeEventListener("keydown", g), y5r();
            };
          }
        }, [e, n]), !e || typeof document > "u") return null;
        let f = Va("div", {
          className: l("fixed inset-0 z-50 flex items-center justify-center bg-background/50 backdrop-blur-sm"),
          "data-streamdown": "link-safety-modal",
          onClick: n,
          onKeyDown: g => {
            g.key === "Escape" && n();
          },
          role: "button",
          tabIndex: 0,
          children: zI("div", {
            className: l("relative mx-4 flex w-full max-w-md flex-col gap-4 rounded-xl border bg-background p-6 shadow-lg"),
            onClick: g => g.stopPropagation(),
            onKeyDown: g => g.stopPropagation(),
            role: "presentation",
            children: [Va("button", {
              className: l("absolute top-4 right-4 rounded-md p-1 text-muted-foreground transition-all hover:bg-muted hover:text-foreground"),
              onClick: n,
              title: d.close,
              type: "button",
              children: Va(a, {
                size: 16
              })
            }), zI("div", {
              className: l("flex flex-col gap-2"),
              children: [zI("div", {
                className: l("flex items-center gap-2 font-semibold text-lg"),
                children: [Va(o, {
                  size: 20
                }), Va("span", {
                  children: d.openExternalLink
                })]
              }), Va("p", {
                className: l("text-muted-foreground text-sm"),
                children: d.externalLinkWarning
              })]
            }), Va("div", {
              className: l("break-all rounded-md bg-muted p-3 font-mono text-sm", t.length > 100 && "max-h-32 overflow-y-auto"),
              children: t
            }), zI("div", {
              className: l("flex gap-2"),
              children: [Va("button", {
                className: l("flex flex-1 items-center justify-center gap-2 rounded-md border bg-background px-4 py-2 font-medium text-sm transition-all hover:bg-muted"),
                onClick: h,
                type: "button",
                children: c ? zI(xWe, {
                  children: [Va(r, {
                    size: 14
                  }), Va("span", {
                    children: d.copied
                  })]
                }) : zI(xWe, {
                  children: [Va(s, {
                    size: 14
                  }), Va("span", {
                    children: d.copyLink
                  })]
                })
              }), zI("button", {
                className: l("flex flex-1 items-center justify-center gap-2 rounded-md bg-primary px-4 py-2 font-medium text-primary-foreground text-sm transition-all hover:bg-primary/90"),
                onClick: p,
                type: "button",
                children: [Va(o, {
                  size: 14
                }), Va("span", {
                  children: d.openLink
                })]
              })]
            })]
          })
        });
        return rfa(f, document.body);
      }, S5r = jjt(null), k5r = () => WW(S5r), v5h = () => {
        var t;
        let e = k5r();
        return (t = e?.code) != null ? t : null;
      }, w5r = () => {
        var t;
        let e = k5r();
        return (t = e?.mermaid) != null ? t : null;
      }, _5h = t => {
        var e;
        let n = k5r();
        return n != null && n.renderers && t && (e = n.renderers.find(i => Array.isArray(i.language) ? i.language.includes(t) : i.language === t)) != null ? e : null;
      }, b5h = t => {
        if (typeof DOMParser > "u" || typeof XMLSerializer > "u") return t;
        let e = s3r(new DOMParser(), t, "text/html").querySelector("svg");
        return e ? new XMLSerializer().serializeToString(e) : t;
      }, y5h = (t, e) => {
        var n;
        let i = (n = void 0) != null ? n : 5;
        return new Promise((r, s) => {
          let o = "data:image/svg+xml;base64," + btoa(unescape(encodeURIComponent(t))),
            a = new Image();
          a.crossOrigin = "anonymous", a.onload = () => {
            let l = document.createElement("canvas"),
              c = a.width * i,
              u = a.height * i;
            l.width = c, l.height = u;
            let d = l.getContext("2d");
            if (!d) {
              s(new Error("Failed to create 2D canvas context for PNG export"));
              return;
            }
            d.drawImage(a, 0, 0, c, u), l.toBlob(h => {
              if (!h) {
                s(new Error("Failed to create PNG blob"));
                return;
              }
              r(h);
            }, "image/png");
          }, a.onerror = () => s(new Error("Failed to load SVG image")), a.src = o;
        });
      }, Cfa = ({
        chart: t,
        children: e,
        className: n,
        onDownload: i,
        config: r,
        onError: s
      }) => {
        let o = sI(),
          [a, l] = e$(!1),
          c = _B(null),
          {
            isAnimating: u,
            controls: d
          } = WW(KY),
          h = r2e(),
          p = w5r(),
          f = v5e(),
          g = _5r(d, "mermaid", "diagram"),
          _ = async b => {
            try {
              if (b === "mmd") {
                let I = `${g}.mmd`;
                Hjt(I, t, "text/plain"), l(!1), i?.(b);
                return;
              }
              if (!p) {
                s?.(new Error("Mermaid plugin not available"));
                return;
              }
              let y = p.getMermaid(r),
                S = t.split("").reduce((I, A) => (I << 5) - I + A.charCodeAt(0) | 0, 0),
                k = `mermaid-${Math.abs(S)}-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`,
                {
                  svg: w
                } = await y.render(k, t);
              if (!w) {
                s?.(new Error("SVG not found. Please wait for the diagram to render."));
                return;
              }
              let T = b5h(w);
              if (b === "svg") {
                let I = `${g}.svg`;
                Hjt(I, T, "image/svg+xml"), l(!1), i?.(b);
                return;
              }
              if (b === "png") {
                let I = await y5h(T);
                Hjt(`${g}.png`, I, "image/png"), i?.(b), l(!1);
                return;
              }
            } catch (y) {
              s?.(y);
            }
          };
        return kne(() => {
          let b = y => {
            let S = y.composedPath();
            c.current && !S.includes(c.current) && l(!1);
          };
          return document.addEventListener("mousedown", b), () => {
            document.removeEventListener("mousedown", b);
          };
        }, []), zI("div", {
          className: o("relative"),
          ref: c,
          children: [Va("button", {
            "aria-label": f.downloadDiagram,
            className: o("cursor-pointer p-1 text-muted-foreground transition-all hover:text-foreground disabled:cursor-not-allowed disabled:opacity-50", n),
            disabled: u,
            onClick: () => l(!a),
            title: f.downloadDiagram,
            type: "button",
            children: e ?? Va(h.DownloadIcon, {
              "aria-hidden": "true",
              size: 14
            })
          }), a ? zI("div", {
            className: o("absolute top-full right-0 z-10 mt-1 min-w-[120px] overflow-hidden rounded-md border border-border bg-background shadow-lg"),
            children: [Va("button", {
              "aria-label": f.downloadDiagramAsSvg,
              className: o("w-full px-3 py-2 text-left text-sm transition-colors hover:bg-muted/40"),
              onClick: () => _("svg"),
              title: f.downloadDiagramAsSvg,
              type: "button",
              children: f.mermaidFormatSvg
            }), Va("button", {
              "aria-label": f.downloadDiagramAsPng,
              className: o("w-full px-3 py-2 text-left text-sm transition-colors hover:bg-muted/40"),
              onClick: () => _("png"),
              title: f.downloadDiagramAsPng,
              type: "button",
              children: f.mermaidFormatPng
            }), Va("button", {
              "aria-label": f.downloadDiagramAsMmd,
              className: o("w-full px-3 py-2 text-left text-sm transition-colors hover:bg-muted/40"),
              onClick: () => _("mmd"),
              title: f.downloadDiagramAsMmd,
              type: "button",
              children: f.mermaidFormatMmd
            })]
          }) : null]
        });
      }, S5h = ({
        chart: t,
        config: e,
        onFullscreen: n,
        onExit: i,
        className: r,
        ...s
      }) => {
        let {
            Maximize2Icon: o,
            XIcon: a
          } = r2e(),
          l = sI(),
          [c, u] = e$(!1),
          {
            isAnimating: d,
            controls: h
          } = WW(KY),
          p = v5e(),
          f = (() => {
            if (typeof h == "boolean") return h;
            let y = h.mermaid;
            return y === !1 ? !1 : y === !0 || y === void 0 ? !0 : y.panZoom !== !1;
          })(),
          g = (() => {
            if (typeof h == "boolean") return h;
            let y = h.mermaid;
            return y === !1 ? !1 : y === !0 || y === void 0 ? !0 : y.download !== !1;
          })(),
          _ = (() => {
            if (typeof h == "boolean") return h;
            let y = h.mermaid;
            return y === !1 ? !1 : y === !0 || y === void 0 ? !0 : y.copy !== !1;
          })(),
          b = () => {
            u(!c);
          };
        return kne(() => {
          if (c) {
            b5r();
            let y = S => {
              S.key === "Escape" && u(!1);
            };
            return document.addEventListener("keydown", y), () => {
              document.removeEventListener("keydown", y), y5r();
            };
          }
        }, [c]), kne(() => {
          c ? n?.() : i && i();
        }, [c, n, i]), zI(xWe, {
          children: [Va("button", {
            className: l("cursor-pointer p-1 text-muted-foreground transition-all hover:text-foreground disabled:cursor-not-allowed disabled:opacity-50", r),
            disabled: d,
            onClick: b,
            title: p.viewFullscreen,
            type: "button",
            ...s,
            "aria-label": p.viewFullscreen,
            children: Va(o, {
              "aria-hidden": "true",
              size: 14
            })
          }), c ? rfa(zI("div", {
            "aria-label": p.viewFullscreen,
            "aria-modal": "true",
            className: l("fixed inset-0 z-50 flex items-center justify-center bg-background/95 backdrop-blur-sm"),
            "data-streamdown": "mermaid-fullscreen",
            onClick: b,
            onKeyDown: y => {
              y.key === "Escape" && b();
            },
            role: "dialog",
            children: [zI("div", {
              className: l("absolute top-4 right-4 z-10 flex items-center gap-1"),
              onClick: y => y.stopPropagation(),
              onKeyDown: y => y.stopPropagation(),
              role: "presentation",
              children: [g ? Va(Cfa, {
                chart: t,
                config: e
              }) : null, _ ? Va(v5r, {
                code: t
              }) : null, Va("button", {
                "aria-label": p.exitFullscreen,
                className: l("rounded-md p-2 text-muted-foreground transition-all hover:bg-muted hover:text-foreground"),
                onClick: b,
                title: p.exitFullscreen,
                type: "button",
                children: Va(a, {
                  "aria-hidden": "true",
                  size: 20
                })
              })]
            }), Va("div", {
              className: l("flex size-full items-center justify-center p-4"),
              onClick: y => y.stopPropagation(),
              onKeyDown: y => y.stopPropagation(),
              role: "presentation",
              children: Va(vga, {
                chart: t,
                className: l("size-full [&_svg]:h-auto [&_svg]:w-auto"),
                config: e,
                fullscreen: !0,
                showControls: f
              })
            })]
          }), document.body) : null]
        });
      }, Tfa = t => {
        let e = [],
          n = [],
          i = t.querySelectorAll("thead th");
        for (let s of i) e.push(sfa(s).trim());
        let r = t.querySelectorAll("tbody tr");
        for (let s of r) {
          let o = [],
            a = s.querySelectorAll("td");
          for (let l of a) o.push(sfa(l).trim());
          n.push(o);
        }
        return {
          headers: e,
          rows: n
        };
      }, Efa = t => {
        var e;
        if (typeof t != "object") return ",";
        let n = t.table;
        return typeof n != "object" ? "," : (e = n.csvSeparator) != null ? e : ",";
      }, Ifa = (t, e = ",") => {
        let n;
        e === "auto" ? Intl.NumberFormat().format(1.1).includes(",") ? n = ";" : n = "," : n = e;
        let {
            headers: i,
            rows: r
          } = t,
          s = c => {
            let u = !1;
            for (let d of c) if (d === n || d === '"' || d === `
` || d === "\r") {
              u = !0;
              break;
            }
            return u ? `"${c.replace(/"/g, '""')}"` : c;
          },
          o = i.length > 0 ? r.length + 1 : r.length,
          a = new Array(o),
          l = 0;
        i.length > 0 && (a[l] = i.map(s).join(n), l += 1);
        for (let c of r) a[l] = c.map(s).join(n), l += 1;
        return a.join(`
`);
      }, k5h = t => {
        let {
            headers: e,
            rows: n
          } = t,
          i = a => {
            let l = !1;
            for (let u of a) if (u === "	" || u === `
` || u === "\r") {
              l = !0;
              break;
            }
            if (!l) return a;
            let c = [];
            for (let u of a) u === "	" ? c.push("\\t") : u === `
` ? c.push("\\n") : u === "\r" ? c.push("\\r") : c.push(u);
            return c.join("");
          },
          r = e.length > 0 ? n.length + 1 : n.length,
          s = new Array(r),
          o = 0;
        e.length > 0 && (s[o] = e.map(i).join("	"), o += 1);
        for (let a of n) s[o] = a.map(i).join("	"), o += 1;
        return s.join(`
`);
      }, C5r = t => {
        let e = !1;
        for (let i of t) if (i === "\\" || i === "|" || i === `
`) {
          e = !0;
          break;
        }
        if (!e) return t;
        let n = [];
        for (let i of t) i === "\\" ? n.push("\\\\") : i === "|" ? n.push("\\|") : i === `
` ? n.push("<br>") : n.push(i);
        return n.join("");
      }, xfa = t => {
        let {
          headers: e,
          rows: n
        } = t;
        if (e.length === 0) return "";
        let i = new Array(n.length + 2),
          r = 0,
          s = e.map(a => C5r(a));
        i[r] = `| ${s.join(" | ")} |`, r += 1;
        let o = new Array(e.length);
        for (let a = 0; a < e.length; a += 1) o[a] = "---";
        i[r] = `| ${o.join(" | ")} |`, r += 1;
        for (let a of n) if (a.length < e.length) {
          let l = new Array(e.length);
          for (let c = 0; c < e.length; c += 1) l[c] = c < a.length ? C5r(a[c]) : "";
          i[r] = `| ${l.join(" | ")} |`, r += 1;
        } else {
          let l = a.map(c => C5r(c));
          i[r] = `| ${l.join(" | ")} |`, r += 1;
        }
        return i.join(`
`);
      }, Afa = ({
        children: t,
        className: e,
        onCopy: n,
        onError: i,
        timeout: r = 2e3
      }) => {
        let s = sI(),
          [o, a] = e$(!1),
          [l, c] = e$(!1),
          u = _B(null),
          d = _B(0),
          {
            isAnimating: h,
            controls: p
          } = WW(KY),
          f = v5e(),
          g = Efa(p),
          _ = async S => {
            var k, w;
            if (typeof window > "u" || !((k = navigator?.clipboard) != null && k.write)) {
              i?.(new Error("Clipboard API not available"));
              return;
            }
            try {
              let T = (w = u.current) == null ? void 0 : w.closest('[data-streamdown="table-wrapper"]'),
                I = T?.querySelector("table");
              if (!I) {
                i?.(new Error("Table not found"));
                return;
              }
              let A = Tfa(I),
                P = "";
              S === "csv" ? P = Ifa(A, g) : S === "tsv" ? P = k5h(A) : P = xfa(A);
              let M = new ClipboardItem({
                "text/plain": new Blob([P], {
                  type: "text/plain"
                }),
                "text/html": new Blob([I.outerHTML], {
                  type: "text/html"
                })
              });
              await navigator.clipboard.write([M]), c(!0), a(!1), n?.(S), d.current = window.setTimeout(() => c(!1), r);
            } catch (T) {
              i?.(T);
            }
          };
        kne(() => {
          let S = k => {
            let w = k.composedPath();
            u.current && !w.includes(u.current) && a(!1);
          };
          return document.addEventListener("mousedown", S), () => {
            document.removeEventListener("mousedown", S), window.clearTimeout(d.current);
          };
        }, []);
        let b = r2e(),
          y = l ? b.CheckIcon : b.CopyIcon;
        return zI("div", {
          className: s("relative"),
          ref: u,
          children: [Va("button", {
            className: s("cursor-pointer p-1 text-muted-foreground transition-all hover:text-foreground disabled:cursor-not-allowed disabled:opacity-50", e),
            disabled: h,
            onClick: () => a(!o),
            title: f.copyTable,
            type: "button",
            children: t ?? Va(y, {
              height: 14,
              width: 14
            })
          }), o ? zI("div", {
            className: s("absolute top-full right-0 z-20 mt-1 min-w-[120px] overflow-hidden rounded-md border border-border bg-background shadow-lg"),
            children: [Va("button", {
              className: s("w-full px-3 py-2 text-left text-sm transition-colors hover:bg-muted/40"),
              onClick: () => _("md"),
              title: f.copyTableAsMarkdown,
              type: "button",
              children: f.tableFormatMarkdown
            }), Va("button", {
              className: s("w-full px-3 py-2 text-left text-sm transition-colors hover:bg-muted/40"),
              onClick: () => _("csv"),
              title: f.copyTableAsCsv,
              type: "button",
              children: f.tableFormatCsv
            }), Va("button", {
              className: s("w-full px-3 py-2 text-left text-sm transition-colors hover:bg-muted/40"),
              onClick: () => _("tsv"),
              title: f.copyTableAsTsv,
              type: "button",
              children: f.tableFormatTsv
            })]
          }) : null]
        });
      }, Rfa = ({
        children: t,
        className: e,
        onDownload: n,
        onError: i
      }) => {
        let r = sI(),
          [s, o] = e$(!1),
          a = _B(null),
          {
            isAnimating: l,
            controls: c
          } = WW(KY),
          u = v5e(),
          d = r2e(),
          h = Efa(c),
          p = f => {
            var g;
            try {
              let _ = (g = a.current) == null ? void 0 : g.closest('[data-streamdown="table-wrapper"]'),
                b = _?.querySelector("table");
              if (!b) {
                i?.(new Error("Table not found"));
                return;
              }
              let y = Tfa(b),
                S = f === "csv" ? Ifa(y, h) : xfa(y),
                k = f === "csv" ? "csv" : "md",
                w = `${_5r(c, "table", "table")}.${k}`;
              Hjt(w, S, f === "csv" ? "text/csv" : "text/markdown"), o(!1), n?.(f);
            } catch (_) {
              i?.(_);
            }
          };
        return kne(() => {
          let f = g => {
            let _ = g.composedPath();
            a.current && !_.includes(a.current) && o(!1);
          };
          return document.addEventListener("mousedown", f), () => {
            document.removeEventListener("mousedown", f);
          };
        }, []), zI("div", {
          className: r("relative"),
          ref: a,
          children: [Va("button", {
            className: r("cursor-pointer p-1 text-muted-foreground transition-all hover:text-foreground disabled:cursor-not-allowed disabled:opacity-50", e),
            disabled: l,
            onClick: () => o(!s),
            title: u.downloadTable,
            type: "button",
            children: t ?? Va(d.DownloadIcon, {
              size: 14
            })
          }), s ? zI("div", {
            className: r("absolute top-full right-0 z-20 mt-1 min-w-[120px] overflow-hidden rounded-md border border-border bg-background shadow-lg"),
            children: [Va("button", {
              className: r("w-full px-3 py-2 text-left text-sm transition-colors hover:bg-muted/40"),
              onClick: () => p("csv"),
              title: u.downloadTableAsCsv,
              type: "button",
              children: u.tableFormatCsv
            }), Va("button", {
              className: r("w-full px-3 py-2 text-left text-sm transition-colors hover:bg-muted/40"),
              onClick: () => p("markdown"),
              title: u.downloadTableAsMarkdown,
              type: "button",
              children: u.tableFormatMarkdown
            })]
          }) : null]
        });
      }, w5h = ({
        children: t,
        className: e,
        showCopy: n = !0,
        showDownload: i = !0
      }) => {
        let {
            Maximize2Icon: r,
            XIcon: s
          } = r2e(),
          o = sI(),
          [a, l] = e$(!1),
          {
            isAnimating: c
          } = WW(KY),
          u = v5e(),
          d = () => {
            l(!0);
          },
          h = () => {
            l(!1);
          };
        return kne(() => {
          if (a) {
            b5r();
            let p = f => {
              f.key === "Escape" && l(!1);
            };
            return document.addEventListener("keydown", p), () => {
              document.removeEventListener("keydown", p), y5r();
            };
          }
        }, [a]), zI(xWe, {
          children: [Va("button", {
            className: o("cursor-pointer p-1 text-muted-foreground transition-all hover:text-foreground disabled:cursor-not-allowed disabled:opacity-50", e),
            disabled: c,
            onClick: d,
            title: u.viewFullscreen,
            type: "button",
            children: Va(r, {
              size: 14
            })
          }), a ? rfa(Va("div", {
            "aria-label": u.viewFullscreen,
            "aria-modal": "true",
            className: o("fixed inset-0 z-50 flex flex-col bg-background"),
            "data-streamdown": "table-fullscreen",
            onClick: h,
            onKeyDown: p => {
              p.key === "Escape" && h();
            },
            role: "dialog",
            children: zI("div", {
              className: o("flex h-full flex-col"),
              "data-streamdown": "table-wrapper",
              onClick: p => p.stopPropagation(),
              onKeyDown: p => p.stopPropagation(),
              role: "presentation",
              children: [zI("div", {
                className: o("flex items-center justify-end gap-1 p-4"),
                children: [n ? Va(Afa, {}) : null, i ? Va(Rfa, {}) : null, Va("button", {
                  className: o("rounded-md p-1 text-muted-foreground transition-all hover:bg-muted hover:text-foreground"),
                  onClick: h,
                  title: u.exitFullscreen,
                  type: "button",
                  children: Va(s, {
                    size: 20
                  })
                })]
              }), Va("div", {
                className: o("flex-1 overflow-auto p-4 pt-0 [&_thead]:sticky [&_thead]:top-0 [&_thead]:z-10"),
                children: Va("table", {
                  className: o("w-full border-collapse border border-border"),
                  "data-streamdown": "table",
                  children: t
                })
              })]
            })
          }), document.body) : null]
        });
      }, C5h = ({
        children: t,
        className: e,
        maxHeight: n,
        showControls: i,
        showCopy: r = !0,
        showDownload: s = !0,
        showFullscreen: o = !0,
        ...a
      }) => {
        let l = sI(),
          {
            isAnimating: c
          } = WW(KY),
          u = mfa(n),
          d = ffa(c, !!u, t),
          h = i && r,
          p = i && s,
          f = i && o,
          g = h || p || f;
        return zI("div", {
          className: l("my-4 flex flex-col gap-2 rounded-lg border border-border bg-sidebar p-2"),
          "data-streamdown": "table-wrapper",
          children: [g ? zI("div", {
            className: l("flex items-center justify-end gap-1"),
            children: [h ? Va(Afa, {}) : null, p ? Va(Rfa, {}) : null, f ? Va(w5h, {
              showCopy: h,
              showDownload: p,
              children: t
            }) : null]
          }) : null, Va("div", {
            className: l("border-collapse overflow-x-auto overflow-y-auto rounded-md border border-border bg-background"),
            ref: d,
            style: u ? {
              maxHeight: u
            } : void 0,
            children: Va("table", {
              className: l("w-full divide-y divide-border", e),
              "data-streamdown": "table",
              ...a,
              children: t
            })
          })]
        });
      }, T5h = /startLine=(\d+)/, E5h = /\bnoLineNumbers\b/, I5h = y6h(() => Promise.resolve().then(() => (S41(), b6h)).then(t => ({
        default: t.Mermaid
      }))), x5h = /language-([^\s]+)/, A5h = "node", Dmi = (t, e) => typeof t == "boolean" ? t : t[e] !== !1, T5r = (t, e) => {
        if (typeof t == "boolean") return t;
        let n = t.table;
        return n === !1 ? !1 : n === !0 || n === void 0 ? !0 : n[e] !== !1;
      }, Pfa = (t, e) => {
        if (typeof t == "boolean") return t;
        let n = t.code;
        return n === !1 ? !1 : n === !0 || n === void 0 ? !0 : n[e] !== !1;
      }, Nmi = (t, e) => {
        if (typeof t == "boolean") return t;
        let n = t.mermaid;
        return n === !1 ? !1 : n === !0 || n === void 0 ? !0 : n[e] !== !1;
      }, R5h = (t, e) => {
        if (typeof t == "boolean") return t;
        let n = t.image;
        return n === !1 ? !1 : n === !0 || n === void 0 ? !0 : n[e] !== !1;
      }, E5r = _O(({
        children: t,
        className: e,
        node: n,
        ...i
      }) => {
        let r = sI();
        return Va("ol", {
          className: r("list-inside list-decimal whitespace-normal [li_&]:pl-6", e),
          "data-streamdown": "ordered-list",
          ...i,
          children: t
        });
      }, (t, e) => E4(t, e)), E5r.displayName = "MarkdownOl", Mfa = _O(({
        children: t,
        className: e,
        node: n,
        ...i
      }) => {
        let r = sI();
        return Va("li", {
          className: r("py-1 [&>p]:inline", e),
          "data-streamdown": "list-item",
          ...i,
          children: t
        });
      }, (t, e) => E4(t, e)), Mfa.displayName = "MarkdownLi", Dfa = _O(({
        children: t,
        className: e,
        node: n,
        ...i
      }) => {
        let r = sI();
        return Va("ul", {
          className: r("list-inside list-disc whitespace-normal [li_&]:pl-6", e),
          "data-streamdown": "unordered-list",
          ...i,
          children: t
        });
      }, (t, e) => E4(t, e)), Dfa.displayName = "MarkdownUl", Nfa = _O(({
        className: t,
        node: e,
        ...n
      }) => {
        let i = sI();
        return Va("hr", {
          className: i("my-6 border-border", t),
          "data-streamdown": "horizontal-rule",
          ...n
        });
      }, (t, e) => E4(t, e)), Nfa.displayName = "MarkdownHr", Lfa = _O(({
        children: t,
        className: e,
        node: n,
        ...i
      }) => {
        let r = sI();
        return Va("span", {
          className: r("font-semibold", e),
          "data-streamdown": "strong",
          ...i,
          children: t
        });
      }, (t, e) => E4(t, e)), Lfa.displayName = "MarkdownStrong", P5h = ({
        children: t,
        className: e,
        href: n,
        node: i,
        ...r
      }) => {
        let s = sI(),
          {
            linkSafety: o
          } = WW(KY),
          [a, l] = e$(!1),
          c = n === "streamdown:incomplete-link",
          u = Dhe(async f => {
            if (!(!(o != null && o.enabled && n) || c)) {
              if (f.preventDefault(), o.onLinkCheck && (await o.onLinkCheck(n))) {
                window.open(n, "_blank", "noreferrer");
                return;
              }
              l(!0);
            }
          }, [o, n, c]),
          d = Dhe(() => {
            n && window.open(n, "_blank", "noreferrer");
          }, [n]),
          h = Dhe(() => {
            l(!1);
          }, []),
          p = {
            url: n ?? "",
            isOpen: a,
            onClose: h,
            onConfirm: d
          };
        return o != null && o.enabled && n ? zI(xWe, {
          children: [Va("button", {
            className: s("wrap-anywhere appearance-none text-left font-medium text-primary underline", e),
            "data-incomplete": c,
            "data-streamdown": "link",
            onClick: u,
            type: "button",
            children: t
          }), o.renderModal ? o.renderModal(p) : Va(g5h, {
            ...p
          })]
        }) : Va("a", {
          className: s("wrap-anywhere font-medium text-primary underline", e),
          "data-incomplete": c,
          "data-streamdown": "link",
          href: n,
          rel: "noreferrer",
          target: "_blank",
          ...r,
          children: t
        });
      }, Ofa = _O(P5h, (t, e) => E4(t, e)), Ofa.displayName = "MarkdownA", Ffa = _O(({
        children: t,
        className: e,
        node: n,
        ...i
      }) => {
        let r = sI();
        return Va("h1", {
          className: r("mt-6 mb-2 font-semibold text-3xl", e),
          "data-streamdown": "heading-1",
          ...i,
          children: t
        });
      }, (t, e) => E4(t, e)), Ffa.displayName = "MarkdownH1", Bfa = _O(({
        children: t,
        className: e,
        node: n,
        ...i
      }) => {
        let r = sI();
        return Va("h2", {
          className: r("mt-6 mb-2 font-semibold text-2xl", e),
          "data-streamdown": "heading-2",
          ...i,
          children: t
        });
      }, (t, e) => E4(t, e)), Bfa.displayName = "MarkdownH2", Ufa = _O(({
        children: t,
        className: e,
        node: n,
        ...i
      }) => {
        let r = sI();
        return Va("h3", {
          className: r("mt-6 mb-2 font-semibold text-xl", e),
          "data-streamdown": "heading-3",
          ...i,
          children: t
        });
      }, (t, e) => E4(t, e)), Ufa.displayName = "MarkdownH3", jfa = _O(({
        children: t,
        className: e,
        node: n,
        ...i
      }) => {
        let r = sI();
        return Va("h4", {
          className: r("mt-6 mb-2 font-semibold text-lg", e),
          "data-streamdown": "heading-4",
          ...i,
          children: t
        });
      }, (t, e) => E4(t, e)), jfa.displayName = "MarkdownH4", $fa = _O(({
        children: t,
        className: e,
        node: n,
        ...i
      }) => {
        let r = sI();
        return Va("h5", {
          className: r("mt-6 mb-2 font-semibold text-base", e),
          "data-streamdown": "heading-5",
          ...i,
          children: t
        });
      }, (t, e) => E4(t, e)), $fa.displayName = "MarkdownH5", Hfa = _O(({
        children: t,
        className: e,
        node: n,
        ...i
      }) => {
        let r = sI();
        return Va("h6", {
          className: r("mt-6 mb-2 font-semibold text-sm", e),
          "data-streamdown": "heading-6",
          ...i,
          children: t
        });
      }, (t, e) => E4(t, e)), Hfa.displayName = "MarkdownH6"