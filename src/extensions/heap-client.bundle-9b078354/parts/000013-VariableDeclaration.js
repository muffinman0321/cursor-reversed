const vt = e => {
        const t = [e.id];
        for (let n = e.parent; n; n = n.parent) t.push(n.id);
        return t.join("-");
      },
      mt = ({
        impact: e
      }) => h("div", {
        className: ut.impactBar,
        style: {
          transform: `scaleX(${e})`
        }
      }),
      gt = (e, t) => t.selfSize - e.selfSize,
      yt = (e, t) => t.totalSize - e.totalSize,
      bt = (() => {
        const e = ({
          containerRef: e = J(null),
          data: t,
          className: n,
          renderRow: r,
          rowHeight: o,
          overscanCount: i
        }) => {
          const [a, l] = Y([]),
            s = t.length * o,
            c = te(() => {
              const {
                current: n
              } = e;
              if (!n) return;
              const r = n.scrollTop,
                a = Math.max(0, Math.floor(r / o) - i),
                s = Math.min(t.length - 1, a + Math.ceil(n.clientHeight / o) + 2 * i);
              l(function (e, t) {
                const n = [];
                for (let r = e; r < t; r++) n.push(r);
                return n;
              }(a, s + 1));
            }, [t, o, i]);
          return ((e, t, n) => {
            K(() => {
              if (!t) return;
              const r = new ResizeObserver(t => {
                for (const n of t) e(n);
              });
              return r.observe(t, n), () => r.disconnect();
            }, [e, t, n]);
          })(c, e.current), Q(() => c(), [c]), h("div", {
            ref: e,
            className: n,
            style: {
              height: "100%",
              overflow: "auto"
            },
            onScroll: c
          }, h("div", {
            style: {
              height: s,
              position: "relative"
            }
          }, a.map(e => h(dt, {
            renderRow: r,
            row: t[e],
            style: _t(e, o),
            key: e
          }))));
        };
        return ({
          data: t,
          header: n,
          query: r,
          sortFn: o,
          row: i
        }) => {
          const a = J(new Map()),
            [l, s] = Y(new Map()),
            c = J(null),
            [u, d] = Y(void 0),
            [_, p] = Y(new Set()),
            f = ee(() => {
              const e = o ? t.loaded.slice().sort(o) : t.loaded;
              for (const n of e) t.setSort(o), a.current.set(n, t);
              return e;
            }, [t, o]),
            v = ee(() => {
              const e = f.filter(e => r.selectedAndParents.has(e)).map(e => ({
                node: e,
                position: 1,
                depth: 0,
                provider: t
              }));
              for (let t = 0; t < e.length; t++) {
                const {
                  node: n,
                  depth: o,
                  isFooter: i,
                  entireSubtree: l
                } = e[t];
                if (!i && _.has(n)) {
                  const i = a.current.get(n)?.getChildren(n);
                  if (i) {
                    for (const e of i.loaded) a.current.set(e, i);
                    const s = [];
                    for (const e of i.loaded) (r.all || r.selectedAndParents.has(e) || l) && s.push({
                      node: e,
                      position: t + 1,
                      depth: o + 1,
                      provider: i,
                      entireSubtree: l || r.selected.has(e)
                    });
                    r.all && s.push({
                      isFooter: !0,
                      node: n,
                      position: t + s.length,
                      depth: o + 1,
                      provider: i
                    }), e.splice(t + 1, 0, ...s);
                  }
                }
              }
              return e;
            }, [f, _, o, r, l]),
            g = te((e, t) => {
              const n = a.current.get(t);
              let r;
              switch (e.key) {
                case "Enter":
                case "Space":
                  p(((e, t) => {
                    const n = new Set([...e]);
                    return n.has(t) ? n.delete(t) : n.add(t), n;
                  })(_, t)), e.preventDefault();
                  break;
                case "ArrowDown":
                  r = v[v.findIndex(e => e.node === t) + 1]?.node;
                  break;
                case "ArrowUp":
                  r = v[v.findIndex(e => e.node === t) - 1]?.node;
                  break;
                case "ArrowLeft":
                  _.has(t) ? p(((e, t) => {
                    const n = new Set([...e]);
                    return n.delete(t), n;
                  })(_, t)) : r = t.parent;
                  break;
                case "ArrowRight":
                  {
                    const e = n?.getChildren(t);
                    e?.length && !_.has(t) ? p(((e, t) => {
                      const n = new Set([...e, t]);
                      return n.add(t), n;
                    })(_, t)) : r = v.find(e => e.node?.parent === t)?.node;
                    break;
                  }
                case "Home":
                  c.current && (c.current.scrollTop = 0), r = v[0]?.node;
                  break;
                case "End":
                  c.current && (c.current.scrollTop = c.current.scrollHeight), r = v[v.length - 1]?.node;
                  break;
                case "*":
                  {
                    const e = new Set(_);
                    if (u && u.parent) {
                      const t = u?.parent,
                        n = t && a.current.get(t);
                      for (const t of n?.getChildren(u).loaded || []) e.add(t);
                      p(e);
                    }
                    break;
                  }
              }
              r && (d(r), e.preventDefault());
            }, [v, _]);
          K(() => {
            s(e => {
              let t;
              for (const n of _) {
                const r = a.current.get(n)?.getChildren(n);
                if (r && !r.didReadUpTo(100)) {
                  t ??= new Map(e);
                  const o = r.read(100).then(() => pt(n, o, s));
                  t.set(n, o);
                }
              }
              return t || e;
            });
          }, [_, o]), K(() => c.current?.setAttribute("role", "tree"), [c.current]), Q(() => {
            const e = c.current;
            e && u && setTimeout(() => {
              const t = e.querySelector(`[data-row-id="${(e => {
                const t = [e.id];
                for (let n = e.parent; n; n = n.parent) t.push(n.id);
                return t.join("-");
              })(u)}"]`);
              t?.focus();
            });
          }, [u]);
          const y = (e, t) => {
              p(n => {
                const r = new Set(n);
                return e ? r.add(t) : r.delete(t), r.size !== n.size ? r : n;
              });
            },
            b = te((e, t) => {
              const n = t,
                r = e;
              s(e => {
                const t = new Map(e),
                  o = n.read(n.loaded.length + 100).then(() => pt(r, o, s));
                return t.set(r, o), t;
              });
            }, []),
            x = te(e => e.isFooter ? h(ft, {
              node: e.node,
              depth: e.depth,
              position: e.position,
              promise: l.get(e.node),
              dataProvider: e.provider,
              onLoadMore: b
            }) : h(i, {
              onKeyDown: g,
              node: e.node,
              depth: e.depth,
              position: e.position,
              numChildren: e.provider.getChildren(e.node).length,
              expanded: _.has(e.node),
              onExpanded: y,
              onFocus: d
            }), [_, p, g]);
          return h(m, null, n, h(e, {
            containerRef: c,
            className: ut.rows,
            data: v,
            renderRow: x,
            rowHeight: 25,
            overscanCount: 30
          }));
        };
      })(),
      xt = ({
        data: e,
        query: t
      }) => {
        const [n, r] = Y(() => gt);
        return h(bt, {
          data: e,
          sortFn: n,
          query: t,
          header: h(kt, {
            sortFn: n,
            onChangeSort: r
          }),
          row: St
        });
      },
      wt = ({
        node: e,
        depth: t,
        numChildren: n,
        expanded: r,
        position: o,
        onKeyDown: i,
        onFocus: a,
        onClick: l,
        onExpanded: s,
        children: c,
        rowText: u,
        locationText: d,
        virtual: _ = !d
      }) => {
        const p = te(() => s(!r, e), [r, e]),
          f = te(t => {
            i?.(t, e);
          }, [i, e]),
          v = te(() => {
            a?.(e);
          }, [a, e]);
        let m = e;
        for (; m.parent;) m = m.parent;
        const g = h("span", {
          className: ut.expander
        }, n > 0 ? h(it, {
          i: r ? ot : ht
        }) : null);
        return h("div", {
          className: ut.row,
          style: {
            cursor: n > 0 ? "pointer" : "default"
          },
          "data-row-id": vt(e),
          onKeyDown: f,
          onFocus: v,
          onClick: p,
          tabIndex: 0,
          role: "treeitem",
          "aria-posinset": o,
          "aria-level": t + 1,
          "aria-expanded": r
        }, c, d ? h("div", {
          className: ut.location,
          style: {
            marginLeft: 15 * t
          }
        }, g, " ", h("span", {
          className: ut.fn,
          style: {
            maxWidth: "80%"
          }
        }, u), h("span", {
          className: ut.file
        }, h("a", {
          href: "#",
          onClick: l
        }, d))) : h("div", {
          className: Ie(ut.location, _ && ut.virtual),
          style: {
            marginLeft: 15 * t
          }
        }, g, " ", h("span", {
          className: ut.fn
        }, u)));
      },
      kt = ({
        sortFn: e,
        onChangeSort: t
      }) => h("div", {
        className: ut.row
      }, h("div", {
        id: "self-size-header",
        className: Ie(ut.heading, ut.timing),
        "aria-sort": e === gt ? "descending" : void 0,
        onClick: te(() => t(() => e === gt ? void 0 : gt), [e])
      }, e === gt && h(it, {
        i: ot
      }), "Self Size"), h("div", {
        id: "total-size-header",
        className: Ie(ut.heading, ut.timing),
        "aria-sort": e === yt ? "descending" : void 0,
        onClick: te(() => t(() => e === yt ? void 0 : yt), [e])
      }, e === yt && h(it, {
        i: ot
      }), "Total Size"), h("div", {
        className: ut.heading
      }, "File")),
      St = e => {
        const {
          node: t
        } = e;
        let n = e.node;
        for (; n.parent;) n = n.parent;
        const r = ne(Ze),
          o = te(e => r.postMessage({
            type: "openDocument",
            callFrame: t.callFrame,
            location: t.src,
            toSide: e.altKey
          }), [r, t]);
        return h(wt, {
          ...e,
          onClick: o,
          rowText: t.callFrame.functionName,
          locationText: at(t)
        }, h("div", {
          className: ut.duration,
          "aria-labelledby": "self-size-header"
        }, h(mt, {
          impact: t.selfSize / t.totalSize
        }), lt.format(t.selfSize / 1e3), "kB"), h("div", {
          className: ut.duration,
          "aria-labelledby": "total-size-header"
        }, h(mt, {
          impact: t.totalSize / n.totalSize
        }), lt.format(t.totalSize / 1e3), "kB"));
      },
      Nt = (e => {
        const t = Qe.root();
        for (const n of e.head.children) {
          const e = Je(n, t);
          t.children[e.id] = e, t.childrenSize++;
        }
        for (const e in t.children) t.totalSize += t.children[e].totalSize;
        return t;
      })(MODEL),
      Ct = Object.values(Nt.children),
      At = document.createElement("div");
    At.classList.add(nt.wrapper), document.body.appendChild(At), function (n, r, o) {
      var i, a, l, s;
      t.__ && t.__(n, r), a = (i = "function" == typeof o) ? null : o && o.__k || r.__k, l = [], s = [], M(r, n = (!i && o || r).__k = h(m, null, [n]), a || c, c, void 0 !== r.ownerSVGElement, !i && o ? [o] : a ? null : r.firstChild ? e.call(r.childNodes) : null, l, !i && o ? o : a ? a.__e : r.firstChild, i, s), P(l, n, s);
    }(h(({
      data: e,
      body: t,
      filterFooter: n
    }) => {
      const r = ee($e, []),
        [o, i] = Y(void 0),
        a = ee(() => n ? h(n, {
          viewType: "jsProfileVisualizer.heapprofile.flame",
          requireExtension: "ms-vscode.vscode-js-profile-flame"
        }) : void 0, [n]);
      return h(m, null, h("div", {
        className: Ke.filter
      }, h(r, {
        data: e,
        onChange: i,
        placeholder: "Filter functions or files, or start a query()",
        foot: a
      })), h("div", {
        className: Ke.rows
      }, o && h(t, {
        query: o,
        data: e.data
      })));
    }, {
      data: {
        data: ve.fromArray(Ct, e => Object.values(e.children)),
        genericMatchStr: e => [e.callFrame.functionName, e.callFrame.url, e.src?.source.path ?? ""].join(" "),
        properties: {
          function: {
            type: ue.String,
            accessor: e => e.callFrame.functionName
          },
          url: {
            type: ue.String,
            accessor: e => e.callFrame.url
          },
          path: {
            type: ue.String,
            accessor: e => e.src?.relativePath ?? e.callFrame.url
          },
          line: {
            type: ue.Number,
            accessor: e => e.src ? e.src.lineNumber : e.callFrame.lineNumber
          },
          selfSize: {
            type: ue.Number,
            accessor: e => e.selfSize
          },
          totalSize: {
            type: ue.Number,
            accessor: e => e.totalSize || 0
          },
          id: {
            type: ue.Number,
            accessor: e => e.id
          }
        }
      },
      body: ({
        query: e,
        data: t
      }) => h(xt, {
        query: e,
        data: t
      }),
      filterFooter: ({
        viewType: e,
        requireExtension: t
      }) => {
        const n = ne(Ze),
          r = te(() => n.postMessage({
            type: "reopenWith",
            viewType: e,
            requireExtension: t
          }), [n]);
        return h(Xe, {
          icon: rt,
          label: "Show flame graph",
          checked: !1,
          onClick: r
        });
      }
    }), At);