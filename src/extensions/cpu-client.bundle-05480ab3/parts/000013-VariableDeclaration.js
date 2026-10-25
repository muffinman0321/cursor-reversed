const vt = e => {
        const t = [e.id];
        for (let r = e.parent; r; r = r.parent) t.push(r.id);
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
      gt = (e, t) => t.selfTime - e.selfTime,
      yt = (e, t) => t.aggregateTime - e.aggregateTime,
      bt = (() => {
        const e = ({
          containerRef: e = te(null),
          data: t,
          className: r,
          renderRow: n,
          rowHeight: o,
          overscanCount: i
        }) => {
          const [a, s] = Q([]),
            l = t.length * o,
            c = ne(() => {
              const {
                current: r
              } = e;
              if (!r) return;
              const n = r.scrollTop,
                a = Math.max(0, Math.floor(n / o) - i),
                l = Math.min(t.length - 1, a + Math.ceil(r.clientHeight / o) + 2 * i);
              s(function (e, t) {
                const r = [];
                for (let n = e; n < t; n++) r.push(n);
                return r;
              }(a, l + 1));
            }, [t, o, i]);
          return ((e, t, r) => {
            J(() => {
              if (!t) return;
              const n = new ResizeObserver(t => {
                for (const r of t) e(r);
              });
              return n.observe(t, r), () => n.disconnect();
            }, [e, t, r]);
          })(c, e.current), ee(() => c(), [c]), h("div", {
            ref: e,
            className: r,
            style: {
              height: "100%",
              overflow: "auto"
            },
            onScroll: c
          }, h("div", {
            style: {
              height: l,
              position: "relative"
            }
          }, a.map(e => h(dt, {
            renderRow: n,
            row: t[e],
            style: _t(e, o),
            key: e
          }))));
        };
        return ({
          data: t,
          header: r,
          query: n,
          sortFn: o,
          row: i
        }) => {
          const a = te(new Map()),
            [s, l] = Q(new Map()),
            c = te(null),
            [u, d] = Q(void 0),
            [_, p] = Q(new Set()),
            f = re(() => {
              const e = o ? t.loaded.slice().sort(o) : t.loaded;
              for (const r of e) t.setSort(o), a.current.set(r, t);
              return e;
            }, [t, o]),
            v = re(() => {
              const e = f.filter(e => n.selectedAndParents.has(e)).map(e => ({
                node: e,
                position: 1,
                depth: 0,
                provider: t
              }));
              for (let t = 0; t < e.length; t++) {
                const {
                  node: r,
                  depth: o,
                  isFooter: i,
                  entireSubtree: s
                } = e[t];
                if (!i && _.has(r)) {
                  const i = a.current.get(r)?.getChildren(r);
                  if (i) {
                    for (const e of i.loaded) a.current.set(e, i);
                    const l = [];
                    for (const e of i.loaded) (n.all || n.selectedAndParents.has(e) || s) && l.push({
                      node: e,
                      position: t + 1,
                      depth: o + 1,
                      provider: i,
                      entireSubtree: s || n.selected.has(e)
                    });
                    n.all && l.push({
                      isFooter: !0,
                      node: r,
                      position: t + l.length,
                      depth: o + 1,
                      provider: i
                    }), e.splice(t + 1, 0, ...l);
                  }
                }
              }
              return e;
            }, [f, _, o, n, s]),
            g = ne((e, t) => {
              const r = a.current.get(t);
              let n;
              switch (e.key) {
                case "Enter":
                case "Space":
                  p(((e, t) => {
                    const r = new Set([...e]);
                    return r.has(t) ? r.delete(t) : r.add(t), r;
                  })(_, t)), e.preventDefault();
                  break;
                case "ArrowDown":
                  n = v[v.findIndex(e => e.node === t) + 1]?.node;
                  break;
                case "ArrowUp":
                  n = v[v.findIndex(e => e.node === t) - 1]?.node;
                  break;
                case "ArrowLeft":
                  _.has(t) ? p(((e, t) => {
                    const r = new Set([...e]);
                    return r.delete(t), r;
                  })(_, t)) : n = t.parent;
                  break;
                case "ArrowRight":
                  {
                    const e = r?.getChildren(t);
                    e?.length && !_.has(t) ? p(((e, t) => {
                      const r = new Set([...e, t]);
                      return r.add(t), r;
                    })(_, t)) : n = v.find(e => e.node?.parent === t)?.node;
                    break;
                  }
                case "Home":
                  c.current && (c.current.scrollTop = 0), n = v[0]?.node;
                  break;
                case "End":
                  c.current && (c.current.scrollTop = c.current.scrollHeight), n = v[v.length - 1]?.node;
                  break;
                case "*":
                  {
                    const e = new Set(_);
                    if (u && u.parent) {
                      const t = u?.parent,
                        r = t && a.current.get(t);
                      for (const t of r?.getChildren(u).loaded || []) e.add(t);
                      p(e);
                    }
                    break;
                  }
              }
              n && (d(n), e.preventDefault());
            }, [v, _]);
          J(() => {
            l(e => {
              let t;
              for (const r of _) {
                const n = a.current.get(r)?.getChildren(r);
                if (n && !n.didReadUpTo(100)) {
                  t ??= new Map(e);
                  const o = n.read(100).then(() => pt(r, o, l));
                  t.set(r, o);
                }
              }
              return t || e;
            });
          }, [_, o]), J(() => c.current?.setAttribute("role", "tree"), [c.current]), ee(() => {
            const e = c.current;
            e && u && setTimeout(() => {
              const t = e.querySelector(`[data-row-id="${(e => {
                const t = [e.id];
                for (let r = e.parent; r; r = r.parent) t.push(r.id);
                return t.join("-");
              })(u)}"]`);
              t?.focus();
            });
          }, [u]);
          const y = (e, t) => {
              p(r => {
                const n = new Set(r);
                return e ? n.add(t) : n.delete(t), n.size !== r.size ? n : r;
              });
            },
            b = ne((e, t) => {
              const r = t,
                n = e;
              l(e => {
                const t = new Map(e),
                  o = r.read(r.loaded.length + 100).then(() => pt(n, o, l));
                return t.set(n, o), t;
              });
            }, []),
            x = ne(e => e.isFooter ? h(ft, {
              node: e.node,
              depth: e.depth,
              position: e.position,
              promise: s.get(e.node),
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
          return h(m, null, r, h(e, {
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
        const [r, n] = Q(() => gt);
        return h(bt, {
          data: e,
          sortFn: r,
          query: t,
          header: h(wt, {
            sortFn: r,
            onChangeSort: n
          }),
          row: Nt
        });
      },
      wt = ({
        sortFn: e,
        onChangeSort: t
      }) => h("div", {
        className: ut.row
      }, h("div", {
        id: "self-time-header",
        className: He(ut.heading, ut.timing),
        "aria-sort": e === gt ? "descending" : void 0,
        onClick: ne(() => t(() => e === gt ? void 0 : gt), [e])
      }, e === gt && h(it, {
        i: ot
      }), "Self Time"), h("div", {
        id: "total-time-header",
        className: He(ut.heading, ut.timing),
        "aria-sort": e === yt ? "descending" : void 0,
        onClick: ne(() => t(() => e === yt ? void 0 : yt), [e])
      }, e === yt && h(it, {
        i: ot
      }), "Total Time"), h("div", {
        className: ut.heading
      }, "File")),
      kt = ({
        node: e,
        depth: t,
        numChildren: r,
        expanded: n,
        position: o,
        onKeyDown: i,
        onFocus: a,
        onClick: s,
        onExpanded: l,
        children: c,
        rowText: u,
        locationText: d,
        virtual: _ = !d
      }) => {
        const p = ne(() => l(!n, e), [n, e]),
          f = ne(t => {
            i?.(t, e);
          }, [i, e]),
          v = ne(() => {
            a?.(e);
          }, [a, e]);
        let m = e;
        for (; m.parent;) m = m.parent;
        const g = h("span", {
          className: ut.expander
        }, r > 0 ? h(it, {
          i: n ? ot : ht
        }) : null);
        return h("div", {
          className: ut.row,
          style: {
            cursor: r > 0 ? "pointer" : "default"
          },
          "data-row-id": vt(e),
          onKeyDown: f,
          onFocus: v,
          onClick: p,
          tabIndex: 0,
          role: "treeitem",
          "aria-posinset": o,
          "aria-level": t + 1,
          "aria-expanded": n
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
          onClick: s
        }, d))) : h("div", {
          className: He(ut.location, _ && ut.virtual),
          style: {
            marginLeft: 15 * t
          }
        }, g, " ", h("span", {
          className: ut.fn
        }, u)));
      },
      Nt = e => {
        const {
          node: t
        } = e;
        let r = e.node;
        for (; r.parent;) r = r.parent;
        const n = oe($e),
          o = ne(e => n.postMessage({
            type: "openDocument",
            callFrame: t.callFrame,
            location: t.src,
            toSide: e.altKey
          }), [n, t]);
        return h(kt, {
          ...e,
          onClick: o,
          rowText: t.callFrame.functionName,
          locationText: at(t)
        }, h("div", {
          className: ut.duration,
          "aria-labelledby": "self-time-header"
        }, h(mt, {
          impact: t.selfTime / r.selfTime
        }), st.format(t.selfTime / 1e3), "ms"), h("div", {
          className: ut.duration,
          "aria-labelledby": "total-time-header"
        }, h(mt, {
          impact: t.aggregateTime / r.aggregateTime
        }), st.format(t.aggregateTime / 1e3), "ms"));
      },
      Ct = (e => {
        const t = W.root();
        for (const r of e.nodes) O(t, r, e), t.addNode(r);
        return t;
      })(MODEL),
      St = Object.values(Ct.children),
      Tt = document.createElement("div");
    Tt.classList.add(rt.wrapper), document.body.appendChild(Tt), function (r, n, o) {
      var i, a, s, l;
      t.__ && t.__(r, n), a = (i = "function" == typeof o) ? null : o && o.__k || n.__k, s = [], l = [], P(n, r = (!i && o || n).__k = h(m, null, [r]), a || c, c, void 0 !== n.ownerSVGElement, !i && o ? [o] : a ? null : n.firstChild ? e.call(n.childNodes) : null, s, !i && o ? o : a ? a.__e : n.firstChild, i, l), I(s, r, l);
    }(h(({
      data: e,
      body: t,
      filterFooter: r
    }) => {
      const n = re(Ye, []),
        [o, i] = Q(void 0),
        a = re(() => r ? h(r, {
          viewType: "jsProfileVisualizer.cpuprofile.flame",
          requireExtension: "ms-vscode.vscode-js-profile-flame"
        }) : void 0, [r]);
      return h(m, null, h("div", {
        className: Je.filter
      }, h(n, {
        data: e,
        onChange: i,
        placeholder: "Filter functions or files, or start a query()",
        foot: a
      })), h("div", {
        className: Je.rows
      }, o && h(t, {
        query: o,
        data: e.data
      })));
    }, {
      data: {
        data: ge.fromArray(St, e => Object.values(e.children)),
        genericMatchStr: e => [e.callFrame.functionName, e.callFrame.url, e.src?.source.path ?? ""].join(" "),
        properties: {
          function: {
            type: _e.String,
            accessor: e => e.callFrame.functionName
          },
          url: {
            type: _e.String,
            accessor: e => e.callFrame.url
          },
          path: {
            type: _e.String,
            accessor: e => e.src?.relativePath ?? e.callFrame.url
          },
          line: {
            type: _e.Number,
            accessor: e => e.src ? e.src.lineNumber : e.callFrame.lineNumber
          },
          selfTime: {
            type: _e.Number,
            accessor: e => e.selfTime
          },
          totalTime: {
            type: _e.Number,
            accessor: e => e.aggregateTime
          },
          id: {
            type: _e.Number,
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
        const r = oe($e),
          n = ne(() => r.postMessage({
            type: "reopenWith",
            viewType: e,
            requireExtension: t
          }), [r]);
        return h(Ve, {
          icon: nt,
          label: "Show flame graph",
          checked: !1,
          onClick: n
        });
      }
    }), Tt);