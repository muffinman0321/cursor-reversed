const kt = e => {
        const t = [e.id];
        for (let n = e.parent; n; n = n.parent) t.push(n.id);
        return t.join("-");
      },
      St = ({
        impact: e
      }) => h("div", {
        className: mt.impactBar,
        style: {
          transform: `scaleX(${e})`
        }
      }),
      Ct = (() => {
        const e = ({
          containerRef: e = J(null),
          data: t,
          className: n,
          renderRow: r,
          rowHeight: o,
          overscanCount: i
        }) => {
          const [a, s] = Y([]),
            l = t.length * o,
            c = te(() => {
              const {
                current: n
              } = e;
              if (!n) return;
              const r = n.scrollTop,
                a = Math.max(0, Math.floor(r / o) - i),
                l = Math.min(t.length - 1, a + Math.ceil(n.clientHeight / o) + 2 * i);
              s(function (e, t) {
                const n = [];
                for (let r = e; r < t; r++) n.push(r);
                return n;
              }(a, l + 1));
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
              height: l,
              position: "relative"
            }
          }, a.map(e => h(gt, {
            renderRow: r,
            row: t[e],
            style: yt(e, o),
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
            [s, l] = Y(new Map()),
            c = J(null),
            [d, u] = Y(void 0),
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
                  entireSubtree: s
                } = e[t];
                if (!i && _.has(n)) {
                  const i = a.current.get(n)?.getChildren(n);
                  if (i) {
                    for (const e of i.loaded) a.current.set(e, i);
                    const l = [];
                    for (const e of i.loaded) (r.all || r.selectedAndParents.has(e) || s) && l.push({
                      node: e,
                      position: t + 1,
                      depth: o + 1,
                      provider: i,
                      entireSubtree: s || r.selected.has(e)
                    });
                    r.all && l.push({
                      isFooter: !0,
                      node: n,
                      position: t + l.length,
                      depth: o + 1,
                      provider: i
                    }), e.splice(t + 1, 0, ...l);
                  }
                }
              }
              return e;
            }, [f, _, o, r, s]),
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
                    if (d && d.parent) {
                      const t = d?.parent,
                        n = t && a.current.get(t);
                      for (const t of n?.getChildren(d).loaded || []) e.add(t);
                      p(e);
                    }
                    break;
                  }
              }
              r && (u(r), e.preventDefault());
            }, [v, _]);
          K(() => {
            l(e => {
              let t;
              for (const n of _) {
                const r = a.current.get(n)?.getChildren(n);
                if (r && !r.didReadUpTo(100)) {
                  t ??= new Map(e);
                  const o = r.read(100).then(() => bt(n, o, l));
                  t.set(n, o);
                }
              }
              return t || e;
            });
          }, [_, o]), K(() => c.current?.setAttribute("role", "tree"), [c.current]), Q(() => {
            const e = c.current;
            e && d && setTimeout(() => {
              const t = e.querySelector(`[data-row-id="${(e => {
                const t = [e.id];
                for (let n = e.parent; n; n = n.parent) t.push(n.id);
                return t.join("-");
              })(d)}"]`);
              t?.focus();
            });
          }, [d]);
          const y = (e, t) => {
              p(n => {
                const r = new Set(n);
                return e ? r.add(t) : r.delete(t), r.size !== n.size ? r : n;
              });
            },
            b = te((e, t) => {
              const n = t,
                r = e;
              l(e => {
                const t = new Map(e),
                  o = n.read(n.loaded.length + 100).then(() => bt(r, o, l));
                return t.set(r, o), t;
              });
            }, []),
            x = te(e => e.isFooter ? h(xt, {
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
              onFocus: u
            }), [_, p, g]);
          return h(m, null, n, h(e, {
            containerRef: c,
            className: mt.rows,
            data: v,
            renderRow: x,
            rowHeight: 25,
            overscanCount: 30
          }));
        };
      })(),
      At = (e, t) => t.selfSize - e.selfSize,
      Nt = (e, t) => t.retainedSize - e.retainedSize,
      zt = (e, t) => e.name.localeCompare(t.name),
      Mt = ({
        query: e,
        data: t
      }) => {
        const [n, r] = Y(void 0);
        return h(Ct, {
          data: t,
          sortFn: n || Nt,
          query: e,
          header: h(Ft, {
            sort: n,
            onChangeSort: r
          }),
          row: ee(() => It(t), [t])
        });
      },
      Ft = ({
        sort: e,
        onChangeSort: t
      }) => h("div", {
        className: mt.row
      }, h("div", {
        id: "self-size-header",
        className: Re(mt.heading, mt.timing),
        "aria-sort": e === At ? "descending" : void 0,
        onClick: te(() => t(() => e === At ? void 0 : At), [e])
      }, e === At && h(ft, {
        i: at
      }), "Self Size"), h("div", {
        id: "retained-size-header",
        className: Re(mt.heading, mt.timing),
        "aria-sort": e === Nt ? "descending" : void 0,
        onClick: te(() => t(() => e === Nt ? void 0 : Nt), [e])
      }, e === Nt && h(ft, {
        i: at
      }), "Retained Size")),
      Tt = ({
        node: e,
        depth: t,
        numChildren: n,
        expanded: r,
        position: o,
        onKeyDown: i,
        onFocus: a,
        onClick: s,
        onExpanded: l,
        children: c,
        rowText: d,
        locationText: u,
        virtual: _ = !u
      }) => {
        const p = te(() => l(!r, e), [r, e]),
          f = te(t => {
            i?.(t, e);
          }, [i, e]),
          v = te(() => {
            a?.(e);
          }, [a, e]);
        let m = e;
        for (; m.parent;) m = m.parent;
        const g = h("span", {
          className: mt.expander
        }, n > 0 ? h(ft, {
          i: r ? at : wt
        }) : null);
        return h("div", {
          className: mt.row,
          style: {
            cursor: n > 0 ? "pointer" : "default"
          },
          "data-row-id": kt(e),
          onKeyDown: f,
          onFocus: v,
          onClick: p,
          tabIndex: 0,
          role: "treeitem",
          "aria-posinset": o,
          "aria-level": t + 1,
          "aria-expanded": r
        }, c, u ? h("div", {
          className: mt.location,
          style: {
            marginLeft: 15 * t
          }
        }, g, " ", h("span", {
          className: mt.fn,
          style: {
            maxWidth: "80%"
          }
        }, d), h("span", {
          className: mt.file
        }, h("a", {
          href: "#",
          onClick: s
        }, u))) : h("div", {
          className: Re(mt.location, _ && mt.virtual),
          style: {
            marginLeft: 15 * t
          }
        }, g, " ", h("span", {
          className: mt.fn
        }, d)));
      },
      It = e => t => {
        const {
            node: n
          } = t,
          r = n.parent ? void 0 : e.loaded.reduce((e, t) => (e.selfSize += t.selfSize, e.retainedSize += t.retainedSize, e), {
            selfSize: 0,
            retainedSize: 0
          }),
          o = ne(Ye),
          i = te(e => {
            e.stopPropagation(), o.postMessage({
              type: "command",
              command: "jsProfileVisualizer.heapsnapshot.flame.show",
              args: [{
                uri: DOCUMENT_URI,
                index: n.index,
                name: n.name
              }],
              requireExtension: "ms-vscode.vscode-js-profile-flame"
            });
          }, [o, n.index]),
          a = r && {
            self: n.selfSize / r.selfSize,
            ret: n.retainedSize / r.retainedSize
          };
        return h(Tt, {
          ...t,
          virtual: !1,
          onClick: i,
          rowText: h(m, null, n.parent && h("a", {
            role: "button",
            alt: "View Retainer Graph",
            title: "View Retainer Graph",
            onClick: i
          }, h(ft, {
            i: st,
            style: {
              display: "inline-block",
              width: "1em"
            }
          })), " ", n.name, h("span", {
            style: {
              opacity: .5
            }
          }, n.parent ? ` @${n.id}` : ""))
        }, h("div", {
          className: mt.duration,
          "aria-labelledby": "self-size-header",
          title: a && `${n.selfSize} bytes, ${(100 * a.self).toFixed(1)}% of total`
        }, a && h(St, {
          impact: a.self
        }), pt(n.selfSize)), h("div", {
          className: mt.duration,
          "aria-labelledby": "retained-size-header",
          title: a && `${n.retainedSize} bytes, ${(100 * a.ret).toFixed(1)}% of total`
        }, a && h(St, {
          impact: a.ret
        }), pt(n.retainedSize)));
      },
      Pt = ({
        query: e,
        data: t
      }) => h(Mt, {
        query: e,
        data: t
      }),
      Et = ({
        data: e,
        body: t,
        filterFooter: n
      }) => {
        const r = ee(Qe, []),
          [o, i] = Y(void 0),
          a = ee(() => n ? h(n, {
            viewType: "jsProfileVisualizer.cpuprofile.flame",
            requireExtension: "ms-vscode.vscode-js-profile-flame"
          }) : void 0, [n]);
        return h(m, null, h("div", {
          className: tt.filter
        }, h(r, {
          data: e,
          onChange: i,
          placeholder: "Filter functions or files, or start a query()",
          foot: a
        })), h("div", {
          className: tt.rows
        }, o && h(t, {
          query: o,
          data: e.data
        })));
      },
      Ht = e => e === At ? 0 : e === zt ? 2 : 1,
      Lt = (e, t) => new Ie(e.childrenLen, (n, r, o) => ("type" in e ? t.getNodeChildren(e.index, n, r, Ht(o)) : t.getClassChildren(e.index, n, r, Ht(o))).then(t => {
        for (const n of t) n.parent = e;
        return t;
      }), e => Lt(e, t)),
      Rt = document.createElement("div");
    Rt.classList.add(it.wrapper), document.body.appendChild(Rt), function (n, r, o) {
      var i, a, s, l;
      t.__ && t.__(n, r), a = (i = "function" == typeof o) ? null : o && o.__k || r.__k, s = [], l = [], T(r, n = (!i && o || r).__k = h(m, null, [n]), a || c, c, void 0 !== r.ownerSVGElement, !i && o ? [o] : a ? null : r.firstChild ? e.call(r.childNodes) : null, s, !i && o ? o : a ? a.__e : r.firstChild, i, l), I(s, n, l);
    }(h(() => {
      const e = (() => {
          const e = ne(Ye);
          return ee(() => new Proxy({}, {
            get: (t, n) => (...t) => ((e, t, n) => {
              const r = nt++;
              return e.postMessage({
                type: "callGraph",
                inner: {
                  method: t,
                  args: n,
                  id: r
                }
              }), new Promise((e, t) => {
                const n = o => {
                  if ("graphRet" === o.data?.method && o.data.message.id === r) {
                    window.removeEventListener("message", n);
                    const r = o.data.message.result;
                    "ok" in r ? e(r.ok) : t(new Error(r.err));
                  }
                };
                window.addEventListener("message", n);
              });
            })(e, n, t)
          }), []);
        })(),
        [t, n] = Y(void 0);
      return K(() => {
        e.getClassGroups(0, 1e4).then(e => e.map(e => ({
          ...e,
          id: e.index
        }))).then(n, n);
      }, []), void 0 === t ? h(Ce, null) : t instanceof Error ? h("div", null, String(t)) : h(Et, {
        data: {
          data: Ie.fromTopLevelArray(t, t => Lt(t, e)),
          genericMatchStr: e => `${e.name} ${e.id}`,
          properties: {
            object: {
              type: Ae.String,
              accessor: e => e.name
            },
            selfSize: {
              type: Ae.Number,
              accessor: e => e.selfSize
            },
            retainedSize: {
              type: Ae.Number,
              accessor: e => e.retainedSize
            },
            id: {
              type: Ae.Number,
              accessor: e => e.id
            }
          }
        },
        body: Pt
      });
    }, null), Rt);