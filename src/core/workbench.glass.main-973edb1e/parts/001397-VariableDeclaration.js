var xwp,
  PMa,
  KHr,
  wWt,
  YHr,
  MMa,
  Awp,
  XHr,
  gDS = L({
    "file-tree.js"() {
      "use strict";

      E(), rv(), JRe(), wRa(), JMS(), V_p(), d$r(), Zu(), N0t(), _$r(), NRa(), y2(), tbi(), xwp = {
        kJcbqH: "ui-16fucec",
        kn1fP1: "ui-3b2oae",
        $$css: !0
      }, PMa = {
        base: {
          kZKoxP: "ui-5yr21d",
          kAzted: "ui-2lwn1j",
          $$css: !0
        },
        virtualized: {
          kZKoxP: "ui-5yr21d",
          kVAEAm: "ui-1n2onr6",
          kOIVth: "ui-xhr3t",
          $$css: !0
        }
      }, KHr = "var(--ui-file-tree-sticky-fade, 12px)", wWt = {
        spacerContainer: {
          kAzted: "ui-1us19tq",
          $$css: !0
        },
        spacer: {
          kVAEAm: "ui-1n2onr6",
          kAzted: "ui-1us19tq",
          $$css: !0
        },
        window: {
          kVAEAm: "ui-10l6tqk",
          kbCHJM: "ui-u96u03",
          kCIrl2: "ui-3m8u43",
          k87sOh: "ui-13vifvy",
          k1xSpc: "ui-78zum5",
          kXwgrk: "ui-dt5ytf",
          kOIVth: "ui-gt1mqo",
          kaRX1h: "ui-hlp2gg",
          k7shQP: "ui-i5y0ii",
          $$css: !0
        },
        stickyContainer: {
          kVAEAm: "ui-10l6tqk",
          k87sOh: "ui-13vifvy",
          kbCHJM: "ui-7emjjn",
          kCIrl2: "ui-1se5ioe",
          kY2c9j: "ui-htitgo",
          kZKoxP: "ui-qtp20y",
          kfzvcC: "ui-47corl",
          $$css: !0
        },
        stickyRow: {
          kVAEAm: "ui-10l6tqk",
          kbCHJM: "ui-u96u03",
          kCIrl2: "ui-3m8u43",
          kfzvcC: "ui-67bb7w",
          $$css: !0
        },
        stickyOcclusionMask: t => [xwp, {
          kX1K2I: t != null ? "ui-wjwp01" : t,
          kAExgp: t != null ? "ui-11jd449" : t,
          $$css: !0
        }, {
          "--x-maskImage": t ?? void 0,
          "--x-WebkitMaskImage": t ?? void 0
        }]
      }, YHr = {
        loadingOverlay: {
          kVAEAm: "ui-10l6tqk",
          k87sOh: "ui-13vifvy",
          kCIrl2: "ui-3m8u43",
          krVfgx: "ui-1ey2m1c",
          kbCHJM: "ui-u96u03",
          k1xSpc: "ui-78zum5",
          kGNEyG: "ui-6s0dn4",
          kjj79g: "ui-l56j7k",
          kB7OPa: "ui-9f619",
          kLKAdn: "ui-1t8xvyj",
          kGO01o: "ui-20eq2h",
          kfzvcC: "ui-67bb7w",
          kWkggS: "ui-1ua6jya",
          kMwMTN: "ui-19aaqeu",
          $$css: !0
        },
        loadingPlaceholder: {
          kB7OPa: "ui-9f619",
          k1xSpc: "ui-78zum5",
          kGNEyG: "ui-6s0dn4",
          kjj79g: "ui-l56j7k",
          kzqmXN: "ui-h8yej3",
          kZKoxP: "ui-5yr21d",
          kAzted: "ui-65sdv",
          kLKAdn: "ui-1t8xvyj",
          kGO01o: "ui-20eq2h",
          kMwMTN: "ui-19aaqeu",
          $$css: !0
        },
        empty: {
          kLKAdn: "ui-13ly8rp",
          kpe85a: "ui-1jkygx",
          kGO01o: "ui-1xlntvz",
          kE3dHu: "ui-1o7kk3e",
          kMwMTN: "ui-19aaqeu",
          kGuDYH: "ui-1wm8ruf",
          $$css: !0
        }
      }, MMa = 12, Awp = 500, XHr = tDS(function ({
        controller: e,
        resolver: n,
        ariaLabel: i,
        tone: r = "default",
        stylexStyles: s,
        indentVariant: o = "default",
        indentStep: a,
        rowHeightPx: l = dwn,
        sortMode: c = "alphabetical",
        compactFolders: u = !1,
        stickyHeaders: d = !0,
        animateFolderToggles: h = !1,
        showIcons: p = !0,
        folderIconVariant: f,
        renderTrailingAction: g,
        fileIconVariant: _,
        pathSeparator: b,
        altClickTogglesDirectorySiblings: y = !1,
        onPrimaryAction: S,
        onFileClick: k,
        onFileDoubleClick: w,
        onSelectionChange: T,
        onItemContextMenu: I,
        onFocusedItemChange: A,
        selectable: P,
        draggable: M,
        canDragItem: N,
        onMoveItem: O,
        acceptExternalDrops: U = !1,
        onExternalDrop: j,
        canDropToRoot: $ = !0,
        className: H,
        expandedPath: W,
        activeFilePath: z,
        isFileActive: K,
        contextMenuTargetPath: G,
        focusActiveFileOnReveal: Y = !0,
        activeFileRevealOffsetRows: Q,
        revealRequestId: X
      }) {
        const ee = gst(null),
          te = gst(null);
        e ? te.current = e : (ee.current || (ee.current = new c$r({
          resolver: n,
          sortMode: c,
          compactFolders: u
        })), te.current = ee.current);
        const ie = te.current,
          re = l + ZHt;
        rwt(() => {
          e || ie.setResolver(n);
        }, [ie, n, e]), rwt(() => {
          e || ie.setSortMode(c);
        }, [ie, c, e]), rwt(() => {
          e || ie.setCompactFolders(u);
        }, [ie, u, e]), rwt(() => {
          e || ie.loadRoots();
        }, [ie, e]);
        const se = Une(Pn => ie.subscribe(Pn), [ie]);
        Ewp(se, () => ie.version);
        const oe = ie.selection,
          le = Une(Pn => oe.subscribe(Pn), [oe]),
          ce = Ewp(le, () => oe.version),
          ae = gst(T);
        ae.current = T;
        const de = gst(ce);
        rwt(() => {
          de.current !== ce && (de.current = ce, ae.current?.([...oe.selectedPaths]));
        }, [ce, oe]);
        const ue = ie.roots,
          pe = ie.isRootsLoading,
          me = ie.isPathPreloading,
          fe = ie.getVisibleRows(),
          be = fe.length,
          [ge, _e] = Dbi(!1);
        rwt(() => {
          ie.setActiveFilePath(z);
        }, [ie, z]);
        const Ee = nDS(),
          ye = gst(null),
          [Te, Ce] = Dbi(0),
          [De, Re] = Dbi(0);
        iDS(() => {
          if (!ue) return;
          const Pn = ye.current?.viewportElement;
          if (!Pn) return;
          const An = () => {
              Ce(Pn.scrollTop), Re(Pn.clientHeight);
            },
            zn = () => {
              const Di = Pn.scrollTop;
              ie.rememberScrollTop(Di), Ce(Di);
            };
          An(), Pn.addEventListener("scroll", zn, {
            passive: !0
          });
          const kn = new ResizeObserver(An);
          return kn.observe(Pn), () => {
            Pn.removeEventListener("scroll", zn), kn?.disconnect();
          };
        }, [ie, ue]), rwt(() => {
          const Pn = ye.current?.viewportElement;
          if (!Pn || be === 0 || De <= 0) return;
          const An = ie.getRememberedScrollTop();
          if (An === void 0) return;
          const zn = Math.max(0, Pn.scrollHeight - Pn.clientHeight),
            kn = Math.min(zn, Math.max(0, An));
          Pn.scrollTop !== kn && (Pn.scrollTop = kn, Ce(kn));
        }, [ie, De, be]);
        const Me = ie.getVirtualWindow({
            rowCount: fe.length,
            scrollTop: Te,
            viewportHeight: De > 0 ? De : re * 24,
            rowHeight: re,
            overscan: MMa
          }),
          {
            startIndex: Fe,
            endIndex: we,
            totalHeight: $e
          } = Me,
          {
            animation: Le,
            attachRun: qe,
            attachSpacer: Ue,
            onWillToggle: Pe
          } = W_p({
            enabled: h,
            rowPitch: re,
            visibleRows: fe
          }),
          Oe = Le !== null && Le.runStartIndex >= Fe ? Le : null,
          Je = Oe?.kind === "expand" ? Math.min(fe.length, we + Oe.runLength) : we,
          it = fe.slice(Fe, Je),
          rt = Iwp(() => d ? F_p({
            visibleRows: fe,
            scrollTop: Te,
            viewportHeight: De,
            rowHeight: re,
            isExpanded: Pn => ie.isExpanded(Pn)
          }) : [], [ie, re, Te, d, De, fe]),
          Ke = rt.length > 0 ? Math.max(...rt.map(Pn => Pn.top)) + re : 0,
          [nt, ze] = Dbi({
            isAtTop: !0,
            isAtBottom: !0
          }),
          ct = Une(Pn => {
            ze(An => An.isAtTop === Pn.isAtTop && An.isAtBottom === Pn.isAtBottom ? An : {
              isAtTop: Pn.isAtTop,
              isAtBottom: Pn.isAtBottom
            });
          }, []),
          ht = Une(Pn => {
            const An = ye.current?.viewportElement;
            if (!Pn || !An) return;
            const zn = ({
                deltaY: vi,
                deltaX: nr
              }) => {
                const $i = An.scrollHeight - An.clientHeight;
                if ($i <= 0 || vi === 0) return !1;
                const mi = An.scrollTop,
                  _r = mi <= 0 && vi < 0,
                  rs = mi >= $i - .5 && vi > 0;
                return _r || rs ? !1 : (An.scrollBy({
                  top: vi,
                  left: nr
                }), !0);
              },
              kn = vi => {
                switch (vi.deltaMode) {
                  case WheelEvent.DOM_DELTA_LINE:
                    return re;
                  case WheelEvent.DOM_DELTA_PAGE:
                    return An.clientHeight;
                  default:
                    return 1;
                }
              },
              Di = vi => {
                const nr = kn(vi);
                zn({
                  deltaY: vi.deltaY * nr,
                  deltaX: vi.deltaX * nr
                }) && vi.preventDefault();
              },
              on = 8;
            let Xt = null,
              vn = null,
              Hn = !1;
            const Rn = vi => {
                Xt = vi.touches[0]?.clientY ?? null, vn = Xt, Hn = !1;
              },
              Bn = vi => {
                const nr = vi.touches[0]?.clientY;
                if (Xt === null || vn === null || nr === void 0 || !Hn && Math.abs(nr - Xt) < on) return;
                Hn = !0;
                const $i = vn - nr;
                vn = nr, zn({
                  deltaY: $i,
                  deltaX: 0
                }) && vi.preventDefault();
              },
              Hi = () => {
                Xt = null, vn = null, Hn = !1;
              };
            return Pn.addEventListener("wheel", Di, {
              passive: !1
            }), Pn.addEventListener("touchstart", Rn, {
              passive: !0
            }), Pn.addEventListener("touchmove", Bn, {
              passive: !1
            }), Pn.addEventListener("touchend", Hi, {
              passive: !0
            }), () => {
              Pn.removeEventListener("wheel", Di), Pn.removeEventListener("touchstart", Rn), Pn.removeEventListener("touchmove", Bn), Pn.removeEventListener("touchend", Hi);
            };
          }, [re]),
          xe = !ue && (pe || me) || ge;
        rwt(() => {
          if (!W) return;
          let Pn = !1;
          const An = !!z && Y;
          return (async () => {
            An && _e(!0);
            try {
              if (await ie.preloadPath(W), Pn || !z) return;
              const kn = ye.current?.viewportElement;
              if (!kn || kn.clientHeight <= 0 || kn.scrollHeight <= 0) return;
              const Di = ie.getPreferredScrollTop({
                activeFilePath: z,
                preferActiveFile: !0,
                currentScrollTop: kn.scrollTop,
                rowPitch: re,
                viewportHeight: kn.clientHeight,
                scrollHeight: kn.scrollHeight,
                revealOffsetRows: Q
              });
              if (Di !== void 0 && kn.scrollTop !== Di && (kn.scrollTop = Di, ie.rememberScrollTop(Di), Ce(Di)), Y) {
                if (ie.focusPath(z, {
                  preventScroll: !0
                }) || (await new Promise(Xt => requestAnimationFrame(() => Xt())), Pn)) return;
                ie.focusPath(z, {
                  preventScroll: !0
                });
              }
            } catch {} finally {
              !Pn && An && _e(!1);
            }
          })(), () => {
            Pn = !0, _e(!1);
          };
        }, [z, W, ie, Y, Q, X, re]);
        const lt = Une((Pn, An) => {
            An ? ie.register(Pn, An) : ie.unregister(Pn);
          }, [ie]),
          [He, Ne] = Dbi(null),
          tt = gst(A);
        tt.current = A;
        const ot = Une((Pn, An) => {
            Ne(Pn), tt.current?.(Pn, An);
          }, []),
          gt = Iwp(() => fe.map(Pn => Pn.node.path), [fe]),
          pt = gst([]);
        pt.current = gt;
        const mt = gst([]);
        mt.current = fe;
        const bt = Une((Pn, An) => {
            if (P) {
              if (An?.extendSelection) {
                oe.rangeTo(Pn, pt.current);
                return;
              }
              if (An?.preserveSelection) {
                oe.setAnchor(Pn);
                return;
              }
              oe.select(Pn);
            }
          }, [P, oe]),
          It = Une((Pn, An, zn) => {
            const kn = pt.current,
              Di = kn.indexOf(Pn);
            if (Di < 0) return;
            const on = Di + An;
            if (on < 0 || on >= kn.length) return;
            const Xt = kn[on];
            ie.focusPath(Xt), bt(Xt, zn);
          }, [ie, bt]),
          Et = Une((Pn, An) => {
            const zn = mt.current[Pn];
            if (!zn) return;
            const kn = ye.current?.viewportElement;
            if (kn && kn.clientHeight > 0) {
              const Di = Pn * re,
                on = d ? Math.min(zn.depth * re, kn.clientHeight * .4) : 0,
                Xt = kn.scrollTop;
              let vn = Xt;
              if (Di - on < Xt ? vn = Di - on : Di + re > Xt + kn.clientHeight && (vn = Di + re - kn.clientHeight), vn = Math.max(0, Math.min(vn, kn.scrollHeight - kn.clientHeight)), vn !== Xt) {
                kn.scrollTop = vn;
                const Hn = kn.scrollTop;
                ie.rememberScrollTop(Hn), rDS(() => {
                  Ce(Hn);
                });
              }
            }
            ie.focusPath(zn.node.path, {
              preventScroll: !0
            }), bt(zn.node.path, An);
          }, [ie, re, bt, d]),
          Tt = Une((Pn, An) => It(Pn, 1, An), [It]),
          Gt = Une((Pn, An) => It(Pn, -1, An), [It]),
          jt = Une(Pn => {
            const An = mt.current,
              zn = An.findIndex(Di => Di.node.path === Pn);
            if (zn < 0) return;
            const kn = An[zn].depth;
            for (let Di = zn - 1; Di >= 0; Di--) if (An[Di].depth < kn) {
              const on = An[Di].node.path;
              ie.focusPath(on), P && oe.select(on);
              return;
            }
          }, [ie, P, oe]),
          Ft = Une(Pn => {
            const An = mt.current,
              zn = An.findIndex(Di => Di.node.path === Pn);
            if (zn < 0) return;
            const kn = An[zn + 1];
            !kn || kn.depth !== An[zn].depth + 1 || (ie.focusPath(kn.node.path), P && oe.select(kn.node.path));
          }, [ie, P, oe]),
          Wt = Une((Pn, An, zn) => {
            if (P) {
              if (zn && pDS(zn)) {
                oe.toggle(Pn);
                return;
              }
              if (zn?.shiftKey) {
                oe.rangeTo(Pn, pt.current);
                return;
              }
              oe.select(Pn);
            }
            if (An && y && zn?.altKey) {
              ie.toggleDirectorySiblings(Pn);
              return;
            }
            An && (Pe(Pn), ie.toggle(Pn));
            const kn = !zn || !zn.metaKey && !zn.ctrlKey && !zn.shiftKey && !zn.altKey;
            !An && k && k(Pn, zn), kn && S?.(Pn, An);
          }, [P, oe, y, ie, k, S, Pe]),
          nn = Une(Pn => {
            Pe(Pn), ie.toggle(Pn);
          }, [ie, Pe]),
          tn = Une(Pn => {
            P && (oe.toggle(Pn), ie.focusPath(Pn, {
              preventScroll: !0
            }));
          }, [ie, P, oe]),
          gn = gst({
            query: "",
            lastKeyTime: Number.NEGATIVE_INFINITY
          }),
          Tn = Une(Pn => {
            if (Pn.defaultPrevented || mDS(Pn)) return;
            if (Pn.key === "Escape") {
              if (!P || oe.selectedPaths.size === 0) return;
              oe.clear(), Pn.preventDefault(), Pn.stopPropagation();
              return;
            }
            if (Pn.altKey) return;
            const An = mt.current;
            if (An.length === 0) return;
            const zn = Pn.metaKey || Pn.ctrlKey;
            if (Pn.key === "Home" || Pn.key === "End") {
              Pn.preventDefault(), Et(Pn.key === "Home" ? 0 : An.length - 1, {
                extendSelection: Pn.shiftKey,
                preserveSelection: zn && !Pn.shiftKey
              });
              return;
            }
            if (Pn.key.length !== 1 || Pn.key === " " || zn || Pn.nativeEvent.isComposing) return;
            const kn = gn.current,
              Di = Pn.key.toLowerCase();
            kn.query = Pn.timeStamp - kn.lastKeyTime > Awp ? Di : kn.query + Di, kn.lastKeyTime = Pn.timeStamp;
            const on = fDS({
              rows: An,
              query: kn.query,
              currentIndex: He === null ? -1 : An.findIndex(Xt => Xt.node.path === He),
              separator: b ?? "/"
            });
            on !== void 0 && (Pn.preventDefault(), Et(on));
          }, [Et, He, b, P, oe]),
          {
            dropTargetDir: In,
            surfaceDropRef: en,
            isValidSurfaceDropTarget: wn,
            onRowDragStart: fn,
            onRowDragEnd: xn,
            onRowDragOverChange: di,
            onRowDropTargetChange: Vn,
            onRowExternalDrop: Ti
          } = ZMS({
            controller: ie,
            selectionModel: oe,
            selectable: P,
            acceptExternalDrops: U,
            canDropToRoot: $,
            onMoveItem: O,
            onExternalDrop: j
          });
        if (!ue && (pe || me)) {
          const Pn = yr({
              rootClass: "ui-file-tree",
              stylexStyles: [RMa({
                virtualized: !1
              }), s?.root],
              className: H
            }),
            An = yr({
              rootClass: "ui-file-tree__loading",
              stylexStyles: [dDS(), s?.loading]
            });
          return L_e("div", {
            ref: en,
            className: Pn.className,
            "data-drop-target": wn || void 0,
            "data-tone": r === "default" ? void 0 : r,
            style: Pn.style,
            children: L_e("div", {
              className: An.className,
              style: An.style,
              "aria-hidden": !0,
              children: L_e(Ig, {
                indeterminate: !0,
                variant: "ring"
              })
            })
          });
        }
        if (ue && ue.length === 0) {
          const Pn = yr({
              rootClass: "ui-file-tree",
              stylexStyles: [RMa({
                virtualized: !1
              }), s?.root],
              className: H
            }),
            An = yr({
              rootClass: "ui-file-tree__empty",
              stylexStyles: [hDS(), s?.empty]
            });
          return L_e("div", {
            ref: en,
            className: Pn.className,
            "data-drop-target": wn || void 0,
            "data-tone": r === "default" ? void 0 : r,
            style: Pn.style,
            children: L_e("div", {
              className: An.className,
              style: An.style,
              children: "No files"
            })
          });
        }
        const hi = pi("ui-file-tree", "ui-file-tree--virtualized", H),
          Ai = yr({
            rootClass: "ui-file-tree__virtual-spacer-container",
            stylexStyles: [sDS(), s?.spacerContainer]
          }),
          Ci = yr({
            rootClass: "ui-file-tree__virtual-spacer",
            stylexStyles: oDS(),
            style: {
              height: $e
            }
          }),
          un = yr({
            rootClass: "ui-file-tree__virtual-window",
            stylexStyles: aDS(),
            style: {
              transform: `translateY(${Fe * re}px)`
            }
          }),
          Ln = yr({
            rootClass: "ui-file-tree__loading-overlay",
            stylexStyles: [uDS(), s?.loading]
          }),
          Jn = yr({
            rootClass: "ui-file-tree__sticky-container",
            stylexStyles: [lDS(), s?.stickyContainer]
          }),
          Pi = yr({
            rootClass: "ui-file-tree__sticky-row",
            stylexStyles: cDS()
          }),
          Mi = Pn => Pn != null && it.some(An => An.node.path === Pn),
          $n = Mi(He) ? He : Mi(z) ? z : it[Math.max(0, Math.min(it.length - 1, Math.ceil((Te + Ke) / re) - Fe))]?.node.path,
          Nn = (Pn, An) => {
            const {
                node: zn,
                depth: kn
              } = Pn,
              Di = !!zn.children,
              on = Di ? ie.isExpanded(zn.path) : !1,
              Xt = Di ? ie.isLoading(zn.path) : !1,
              vn = z === zn.path || K?.(zn.path) === !0,
              Hn = G === zn.path,
              Rn = An?.register !== !1 && !!M && (N?.(zn.path, Di) ?? !0),
              Bn = In != null && (zn.path === In || (Di ? PRa(zn.path, zn.segments) : void 0)?.includes(In)) ? In : null;
            return L_e(eWt, {
              node: zn,
              tone: r,
              status: zn.status,
              ignored: zn.ignored,
              depth: kn,
              posInSet: Pn.posInSet,
              setSize: Pn.setSize,
              tabIndex: An?.register !== !1 && zn.path === $n ? 0 : -1,
              isActive: vn,
              isContextMenuTarget: Hn,
              indentVariant: o,
              indentStep: a,
              rowHeightPx: l,
              showIcons: p,
              folderIconVariant: f,
              renderTrailingAction: g,
              fileIconVariant: _,
              pathSeparator: b,
              isOpen: on,
              isLoading: Xt,
              isSelected: oe.selectedPaths.has(zn.path),
              selectable: P,
              selectionCount: oe.selectedPaths.size,
              onRowClick: Wt,
              onToggle: Di ? nn : void 0,
              onFileDoubleClick: w,
              onContextMenu: I,
              draggable: Rn,
              onMoveItem: O,
              acceptExternalDrops: U,
              onExternalDrop: Ti,
              dropTargetDir: Bn,
              onRowDropTargetChange: Vn,
              onRowDragOverChange: di,
              onRowDragStart: fn,
              onRowDragEnd: xn,
              treeId: Ee,
              onFocusNext: Tt,
              onFocusPrev: Gt,
              onFocusParent: jt,
              onFocusFirstChild: Ft,
              onToggleSelection: tn,
              onRegister: An?.register === !1 ? void 0 : lt,
              onFocusedItemChange: ot
            }, `${An?.keyPrefix ?? "row"}-${zn.path}`);
          },
          Gn = yr({
            rootClass: "ui-file-tree__toggle-run",
            stylexStyles: H_p()
          }),
          Ei = () => {
            if (!Oe) return null;
            const Pn = Oe.runStartIndex,
              An = Math.min(Pn, Je),
              zn = Oe.kind === "collapse",
              kn = Math.ceil((Te + (De > 0 ? De : re * 24)) / re) + MMa,
              Di = zn ? Oe.exitRows.slice(0, Math.max(0, kn - Pn)) : fe.slice(An, Math.min(Pn + Oe.runLength, Je)),
              on = zn ? fe.slice(An, Je) : fe.slice(Math.min(Pn + Oe.runLength, Je), Je);
            return [...fe.slice(Fe, An).map(Xt => Nn(Xt)), L_e("div", {
              ref: qe,
              "aria-hidden": zn || void 0,
              className: Gn.className,
              style: Gn.style,
              children: Di.map(Xt => Nn(Xt, zn ? {
                keyPrefix: "exit-row",
                register: !1
              } : void 0))
            }, "__toggle-run__"), ...on.map(Xt => Nn(Xt))];
          };
        return eDS(Uf, {
          className: hi,
          contentStyle: s?.scrollContent,
          "data-tone": r === "default" ? void 0 : r,
          height: "100%",
          overlay: rt.length > 0 ? L_e("div", {
            ref: ht,
            "aria-hidden": !0,
            className: Jn.className,
            onKeyDown: Tn,
            style: Jn.style,
            children: rt.map((Pn, An) => {
              const zn = Math.max(0, An * re - Pn.top),
                kn = zn > 0 ? `linear-gradient(to bottom, transparent ${zn}px, black ${zn + 8}px)` : void 0;
              return L_e("div", {
                className: Pi.className,
                style: {
                  ...Pi.style,
                  top: Pn.top,
                  height: re,
                  clipPath: zn > 0 ? `inset(${zn}px 0 0 0)` : void 0,
                  maskImage: kn,
                  WebkitMaskImage: kn
                },
                children: Nn(Pn.row, {
                  keyPrefix: "sticky-row",
                  register: !1
                })
              }, `sticky-${Pn.row.node.path}`);
            })
          }) : void 0,
          ref: ye,
          onScrollStateChange: ct,
          rootStyle: [RMa({
            virtualized: !0
          }), s?.root],
          viewportStyle: [Ke > 0 || !nt.isAtTop && Te > 5 || !nt.isAtBottom ? wWt.stickyOcclusionMask(AMa({
            stackBottom: Ke,
            topFade: !nt.isAtTop && Te > 5,
            bottomFade: !nt.isAtBottom
          })) : null, s?.scrollViewport],
          children: [L_e("div", {
            ref: en,
            className: Ai.className,
            "data-drop-target": wn || void 0,
            style: Ai.style,
            children: L_e("div", {
              ref: Ue,
              className: Ci.className,
              style: Ci.style,
              children: L_e("div", {
                className: un.className,
                role: "tree",
                "aria-label": i,
                "aria-multiselectable": P || void 0,
                onKeyDown: Tn,
                onMouseLeave: Pn => {
                  const An = Pn.currentTarget.ownerDocument.activeElement;
                  tbp(An) && An.blur();
                },
                style: un.style,
                children: Oe ? Ei() : it.map(Pn => Nn(Pn))
              })
            })
          }), xe && L_e("div", {
            className: Ln.className,
            style: Ln.style,
            "aria-hidden": !0,
            children: L_e(Ig, {
              indeterminate: !0,
              variant: "ring"
            })
          })]
        });
      });
    }
  });
import * as Rwp from "./react-runtime/react/esm-index-production.js";
function QHr() {
  const t = Rwp.useContext(ZHr);
  if (t === void 0) throw new Error(process.env.NODE_ENV !== "production" ? "Base UI: TabsRootContext is missing. Tabs parts must be placed within <Tabs.Root>." : N1(64));
  return t;
}
var ZHr,
  Nbi = L({
    "TabsRootContext.js"() {
      E(), Mk(), ZHr = Rwp.createContext(void 0), process.env.NODE_ENV !== "production" && (ZHr.displayName = "TabsRootContext");
    }
  }),
  Pwp,
  vDS = L({
    "TabsRootDataAttributes.js"() {
      E(), Pwp = "data-activation-direction";
    }
  }),
  Mwn,
  Lbi = L({
    "stateAttributesMapping.js"() {
      E(), vDS(), Mwn = {
        tabActivationDirection: t => ({
          [Pwp]: t
        })
      };
    }
  });
import * as kae from "./react-runtime/react/esm-index-production.js";
import { jsx as Mwp } from "./react-runtime/react/esm-jsx-runtime-production.js";
function DMa(t, e) {
  for (const [n, i] of t.entries()) if (e === i.value) return n;
  return null;
}
function Dwp(t, e, n, i) {
  if (t == null || e == null) return "none";
  const [r, s, o] = n === "horizontal" ? ["left", "left", "right"] : ["top", "up", "down"],
    a = DMa(i, t),
    l = DMa(i, e);
  if (a == null || l == null) return a !== l && (typeof t == "number" || typeof t == "string") && typeof t == typeof e ? e > t ? o : s : "none";
  const c = a.getBoundingClientRect()[r],
    u = l.getBoundingClientRect()[r];
  return u < c ? s : u > c ? o : "none";
}
var JHr,
  Nwp = L({
    "TabsRoot.js"() {
      E(), r_e(), Kv(), L1(), Nm(), M1n(), Nbi(), Lbi(), WS(), Kb(), JHr = kae.forwardRef(function (e, n) {
        const {
            className: i,
            defaultValue: r = 0,
            onValueChange: s,
            orientation: o = "horizontal",
            render: a,
            value: l,
            style: c,
            ...u
          } = e,
          d = e.defaultValue !== void 0,
          h = kae.useRef([]),
          [p, f] = kae.useState(() => new Map()),
          [g, _] = fne({
            controlled: l,
            default: r,
            name: "Tabs",
            state: "value"
          }),
          b = l !== void 0,
          [y, S] = kae.useState(() => new Map()),
          k = kae.useRef(void 0),
          w = kae.useCallback(se => DMa(y, se), [y]),
          [T, I] = kae.useState(() => ({
            previousValue: g,
            tabActivationDirection: "none"
          })),
          {
            previousValue: A,
            tabActivationDirection: P
          } = T;
        let M = P,
          N = !1;
        A !== g && (M = Dwp(A, g, o, y), N = A != null && g != null && w(g) == null);
        const O = N ? A : g,
          U = A !== O || P !== M;
        Ru(() => {
          U && I({
            previousValue: O,
            tabActivationDirection: M
          });
        }, [O, U, M]);
        const j = Uc((se, oe) => {
            const le = Dwp(g, se, o, y);
            oe.activationDirection = le, s?.(se, oe), !oe.isCanceled && _(se);
          }),
          $ = Uc((se, oe) => {
            s?.(se, fp(oe, void 0, void 0, {
              activationDirection: "none"
            }));
          }),
          H = Uc((se, oe) => (f(le => {
            const ce = new Map(le);
            return ce.set(se, oe), ce;
          }), () => {
            f(le => {
              if (le.get(se) !== oe) return le;
              const ce = new Map(le);
              return ce.delete(se), ce;
            });
          })),
          W = kae.useCallback(se => p.get(se), [p]),
          z = kae.useCallback(se => {
            for (const oe of y.values()) if (se === oe.value) return oe.id;
          }, [y]),
          K = kae.useMemo(() => ({
            getTabElementBySelectedValue: w,
            getTabIdByPanelValue: z,
            getTabPanelIdByValue: W,
            onValueChange: j,
            orientation: o,
            registerMountedTabPanel: H,
            setTabMap: S,
            tabActivationDirection: M,
            value: g
          }), [w, z, W, j, o, H, S, M, g]),
          G = kae.useMemo(() => {
            for (const se of y.values()) if (se.value === g) return se;
          }, [y, g]),
          Y = kae.useMemo(() => {
            for (const se of y.values()) if (!se.disabled) return se.value;
          }, [y]),
          Q = kae.useRef(!d),
          X = kae.useRef(r),
          ee = kae.useRef(d),
          te = kae.useRef(!1);
        Ru(() => {
          if (b) return;
          function se(ae, de) {
            _(ae), I({
              previousValue: ae,
              tabActivationDirection: "none"
            }), $(ae, de), Q.current = !1;
          }
          if (y.size === 0) {
            te.current && g !== null && !k.current?.isConnected && se(null, Kaa);
            return;
          }
          te.current = !0, k.current = y.keys().next().value;
          const oe = G?.disabled,
            le = G == null && g !== null;
          if (!oe && g === X.current && (ee.current = !1), ee.current && oe && g === X.current) return;
          const ce = Q.current;
          if (oe || le) {
            const ae = Y ?? null;
            if (g === ae) {
              Q.current = !1;
              return;
            }
            let de = Kaa;
            ce ? de = Yaa : oe && (de = Vaa), se(ae, de);
            return;
          }
          ce && G != null && ($(g, Yaa), Q.current = !1);
        }, [Y, b, $, G, _, y, g]);
        const re = Dm("div", e, {
          state: {
            orientation: o,
            tabActivationDirection: M
          },
          ref: n,
          props: u,
          stateAttributesMapping: Mwn
        });
        return Mwp(ZHr.Provider, {
          value: K,
          children: Mwp(P1n, {
            elementsRef: h,
            children: re
          })
        });
      }), process.env.NODE_ENV !== "production" && (JHr.displayName = "TabsRoot");
    }
  });
import * as Lwp from "./react-runtime/react/esm-index-production.js";
function Owp() {
  const t = Lwp.useContext(eWr);
  if (t === void 0) throw new Error(process.env.NODE_ENV !== "production" ? "Base UI: TabsListContext is missing. TabsList parts must be placed within <Tabs.List>." : N1(65));
  return t;
}
var eWr,
  NMa = L({
    "TabsListContext.js"() {
      E(), Mk(), eWr = Lwp.createContext(void 0), process.env.NODE_ENV !== "production" && (eWr.displayName = "TabsListContext");
    }
  });
import * as Dwn from "./react-runtime/react/esm-index-production.js";
var tWr,
  Fwp = L({
    "TabsTab.js"() {
      E(), H8(), Kv(), L1(), b2(), Nm(), D0a(), VFh(), Uui(), Nbi(), Lbi(), NMa(), WS(), fM(), Lz(), Kb(), tWr = Dwn.forwardRef(function (e, n) {
        const {
            className: i,
            disabled: r = !1,
            render: s,
            value: o,
            id: a,
            nativeButton: l = !0,
            style: c,
            ...u
          } = e,
          {
            value: d,
            getTabPanelIdByValue: h,
            onValueChange: p,
            orientation: f,
            tabActivationDirection: g
          } = QHr(),
          {
            activateOnFocus: _,
            registerTabResizeObserverElement: b,
            tabsListElement: y
          } = Owp(),
          {
            highlightedIndex: S,
            onHighlightedIndexChange: k
          } = UMr(),
          w = pR(a),
          T = Dwn.useMemo(() => ({
            disabled: r,
            id: w,
            value: o
          }), [r, w, o]),
          {
            compositeProps: I,
            compositeRef: A,
            index: P
          } = zFh({
            metadata: T
          }),
          M = o === d,
          N = Dwn.useRef(!1),
          O = Dwn.useRef(null),
          U = Uc(te => {
            O.current?.(), O.current = te ? b(te) : null;
          });
        Ru(() => {
          if (N.current) {
            N.current = !1;
            return;
          }
          if (!(M && P > -1 && S !== P)) return;
          const te = y;
          if (te != null) {
            const ie = qY(e0(te));
            if (ie && lg(te, ie)) return;
          }
          r || k(P);
        }, [M, P, S, k, r, y]);
        const {
            getButtonProps: j,
            buttonRef: $
          } = Nz({
            disabled: r,
            native: l,
            focusableWhenDisabled: !0
          }),
          H = h(o),
          W = Dwn.useRef(!1),
          z = Dwn.useRef(!1);
        function K(te) {
          p(o, fp(ZN, te.nativeEvent, void 0, {
            activationDirection: "none"
          }));
        }
        function G(te) {
          M || r || K(te);
        }
        function Y(te) {
          M || r || _ && (!W.current || z.current) && K(te);
        }
        function Q(te) {
          if (M || r) return;
          W.current = !0, z.current = te.button === 0;
          const ie = e0(te.currentTarget);
          function re() {
            W.current = !1, z.current = !1, ie.removeEventListener("pointerup", re), ie.removeEventListener("pointercancel", re);
          }
          ie.addEventListener("pointerup", re), ie.addEventListener("pointercancel", re);
        }
        return Dm("button", e, {
          state: {
            disabled: r,
            active: M,
            orientation: f,
            tabActivationDirection: g
          },
          ref: [n, $, A, U],
          props: [I, {
            role: "tab",
            "aria-controls": H,
            "aria-selected": M,
            id: w,
            onClick: G,
            onFocus: Y,
            onPointerDown: Q,
            [svi]: M ? "" : void 0,
            onKeyDownCapture() {
              N.current = !0;
            }
          }, u, j],
          stateAttributesMapping: Mwn
        });
      }), process.env.NODE_ENV !== "production" && (tWr.displayName = "TabsTab");
    }
  }),
  LMa,
  Bwp = L({
    "prehydrationScript.stub.js"() {
      E(), LMa = "";
    }
  });
function _DS() {
  return eC;
}
function bDS() {
  return !1;
}
function yDS() {
  return !0;
}
function Uwp() {
  return RUt.useSyncExternalStore(_DS, bDS, yDS);
}
var jwp = L({
  "useIsHydrating.js"() {
    E(), O3r(), kE();
  }
});
import "./react-runtime/react/esm-index-production.js";
import { jsx as SDS } from "./react-runtime/react/esm-jsx-runtime-production.js";