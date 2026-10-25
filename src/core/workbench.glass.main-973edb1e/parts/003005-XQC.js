function XQC() {
  const t = as(),
    {
      commandService: e,
      browserViewStore: n
    } = t,
    [i, r] = Yt(void 0),
    [s, o] = Yt(void 0),
    [a, l] = Yt(""),
    [c, u] = Yt("https://example.com"),
    [d, h] = Yt(""),
    [p, f] = Yt(""),
    [g, _] = Yt(!1),
    [b, y] = Yt(void 0),
    [S, k] = Yt(void 0),
    [w, T] = Yt(void 0),
    [I, A] = Yt([]),
    [P, M] = Yt([]),
    [N, O] = Yt(!1),
    [U, j] = Yt(!1),
    [$, H] = Yt(!1),
    [W, z] = Yt(10),
    [K, G] = Yt(10),
    [Y, Q] = Yt(void 0),
    [X, ee] = Yt(!1),
    te = vt(() => {
      const Te = I(),
        Ce = {};
      for (const Re of Te) Ce[Re.tool] || (Ce[Re.tool] = []), Ce[Re.tool].push(Re.latencyMs);
      const De = {};
      for (const [Re, Me] of Object.entries(Ce)) De[Re] = Me.reduce((Fe, we) => Fe + we, 0) / Me.length;
      return De;
    }),
    ie = vt(() => {
      const Te = S();
      return Te ? (Te.match(/ref: [^\s\n]+/g) || []).map(De => De.replace("ref: ", "")) : [];
    });
  async function re(Te, Ce, De) {
    const Re = performance.now();
    let Me = !0;
    try {
      return await De();
    } catch (Fe) {
      throw Me = !1, Fe;
    } finally {
      const Fe = performance.now() - Re;
      A(we => [{
        id: xi(),
        tool: Te,
        params: Ce,
        latencyMs: Fe,
        success: Me,
        timestamp: Date.now()
      }, ...we.slice(0, 99)]);
    }
  }
  async function se() {
    const Te = s();
    if (Te) {
      _(!0), y(void 0);
      try {
        const Ce = `browser-tools-gallery-${xi()}`,
          De = n.createView(Ce);
        await De.createBrowserView(), await De.attachToContainer(Te), De.setPaneVisible(!0), r(Ce);
        const Re = `data:text/html,${encodeURIComponent(zwc)}`;
        await De.navigate(Re), l("Test Page (embedded)"), await new Promise(Me => setTimeout(Me, 500)), await ce();
      } catch (Ce) {
        y(Ce instanceof Error ? Ce.message : String(Ce));
      } finally {
        _(!1);
      }
    }
  }
  async function oe() {
    const Te = i();
    if (!Te) return;
    const Ce = n.getView(Te);
    if (!Ce) return;
    _(!0), y(void 0);
    const De = c();
    try {
      await re("navigate", De, async () => {
        await new Promise(Re => {
          const Me = Ce.onDidFinishLoad(() => {
            Me.dispose(), Re();
          });
          Ce.navigate(De);
        });
      }), l(De), await ce();
    } catch (Re) {
      y(Re instanceof Error ? Re.message : String(Re));
    } finally {
      _(!1);
    }
  }
  async function le() {
    const Te = i();
    if (!Te) return;
    const Ce = n.getView(Te);
    if (Ce) {
      _(!0), y(void 0);
      try {
        const De = `data:text/html,${encodeURIComponent(zwc)}`;
        await re("load-test-page", "", async () => {
          await new Promise(Re => {
            const Me = Ce.onDidFinishLoad(() => {
              Me.dispose(), Re();
            });
            Ce.navigate(De);
          });
        }), l("Test Page (embedded)"), await ce();
      } catch (De) {
        y(De instanceof Error ? De.message : String(De));
      } finally {
        _(!1);
      }
    }
  }
  async function ce() {
    const Te = i();
    if (Te) {
      _(!0), y(void 0);
      try {
        const Ce = await re("snapshot", "", async () => await e.executeCommand("cursor.browserView.executeJavaScript", `
					(function() {
						function buildPageSnapshot(depth, maxDepth) {
							function getImplicitRole(el) {
								const tag = el.tagName ? el.tagName.toLowerCase() : '';
								switch (tag) {
									case 'a': return el.hasAttribute('href') ? 'link' : 'generic';
									case 'button': return 'button';
									case 'input': {
										const type = (el.getAttribute('type') || 'text').toLowerCase();
										switch (type) {
											case 'button': case 'submit': case 'reset': return 'button';
											case 'checkbox': return 'checkbox';
											case 'radio': return 'radio';
											default: return 'textbox';
										}
									}
									case 'select': return 'combobox';
									case 'textarea': return 'textbox';
									case 'h1': case 'h2': case 'h3': case 'h4': case 'h5': case 'h6': return 'heading';
									default: return 'generic';
								}
							}

							function computeName(el, role) {
								const ariaLabel = el.getAttribute('aria-label');
								if (ariaLabel) return ariaLabel;
								const placeholder = el.getAttribute('placeholder');
								if (placeholder) return placeholder;
								const text = (el.innerText || el.textContent || '').trim().substring(0, 100);
								return text;
							}

							function buildTree(element, depth, maxDepth) {
								if (!element || depth > maxDepth) return null;
								let ref = element.getAttribute('data-cursor-ref');
								if (!ref && element.setAttribute) {
									ref = 'ref-' + Math.random().toString(36).substring(2, 10);
									element.setAttribute('data-cursor-ref', ref);
								}
								const tag = element.tagName ? element.tagName.toLowerCase() : 'generic';
								const role = element.getAttribute('role') || getImplicitRole(element);
								const name = computeName(element, role);
								const node = { ref, role, name, tag, children: [] };
								if (element.children) {
									for (const child of Array.from(element.children)) {
										const childNode = buildTree(child, depth + 1, maxDepth);
										if (childNode) node.children.push(childNode);
									}
								}
								return node;
							}

							return buildTree(document.body, depth || 0, maxDepth || 20);
						}

						const tree = buildPageSnapshot(0, ${W()});
						return {
							success: true,
							pageState: {
								url: window.location.href,
								title: document.title,
								snapshot: tree
							}
						};
					})();
				`, Te, !0));
        if (Ce && typeof Ce == "object" && "pageState" in Ce) {
          const De = Ce.pageState,
            Re = JSON.stringify(De.snapshot, null, 2);
          k(Re);
          const Me = Re.split(`
`).length,
            Fe = Re.length,
            we = Re.match(/"ref":/g) || [];
          T({
            lines: Me,
            chars: Fe,
            estimatedTokens: YQC(Re),
            refCount: we.length,
            generationTimeMs: I()[0]?.latencyMs || 0
          });
        }
      } catch (Ce) {
        y(Ce instanceof Error ? Ce.message : String(Ce));
      } finally {
        _(!1);
      }
    }
  }
  async function ae() {
    const Te = i(),
      Ce = d();
    if (!(!Te || !Ce)) {
      _(!0), y(void 0);
      try {
        await re("click", Ce, async () => {
          await e.executeCommand("cursor.browserView.executeJavaScript", `
					(function() {
						const ref = ${JSON.stringify(Ce)};
						const element = document.querySelector('[data-cursor-ref="' + ref + '"]');
						if (!element) throw new Error('Element not found: ' + ref);
						element.click();
						return { success: true };
					})();
				`, Te, !0);
        }), await ce();
      } catch (De) {
        y(De instanceof Error ? De.message : String(De));
      } finally {
        _(!1);
      }
    }
  }
  async function de() {
    const Te = i(),
      Ce = d(),
      De = p();
    if (!(!Te || !Ce || !De)) {
      _(!0), y(void 0);
      try {
        await re("type", `${Ce}: "${De}"`, async () => {
          await e.executeCommand("cursor.browserView.executeJavaScript", `
					(function() {
						const ref = ${JSON.stringify(Ce)};
						const text = ${JSON.stringify(De)};
						const element = document.querySelector('[data-cursor-ref="' + ref + '"]');
						if (!element) throw new Error('Element not found: ' + ref);
						element.focus();
						element.value = text;
						element.dispatchEvent(new Event('input', { bubbles: true }));
						element.dispatchEvent(new Event('change', { bubbles: true }));
						return { success: true };
					})();
				`, Te, !0);
        }), await ce();
      } catch (Re) {
        y(Re instanceof Error ? Re.message : String(Re));
      } finally {
        _(!1);
      }
    }
  }
  async function ue() {
    const Te = i(),
      Ce = d();
    if (!(!Te || !Ce)) {
      _(!0), y(void 0);
      try {
        await re("hover", Ce, async () => {
          await e.executeCommand("cursor.browserView.executeJavaScript", `
					(function() {
						const ref = ${JSON.stringify(Ce)};
						const element = document.querySelector('[data-cursor-ref="' + ref + '"]');
						if (!element) throw new Error('Element not found: ' + ref);
						element.dispatchEvent(new MouseEvent('mouseenter', { bubbles: true }));
						element.dispatchEvent(new MouseEvent('mouseover', { bubbles: true }));
						return { success: true };
					})();
				`, Te, !0);
        });
      } catch (De) {
        y(De instanceof Error ? De.message : String(De));
      } finally {
        _(!1);
      }
    }
  }
  async function pe() {
    const Te = i();
    if (Te) {
      _(!0), y(void 0);
      try {
        const Ce = await re("screenshot", "", async () => {
          const De = await e.executeCommand("cursor.browserView.takeScreenshot", {
            type: "png",
            fullPage: !1,
            viewId: Te
          });
          if (!De?.success) throw new Error(De?.error || "Screenshot failed");
          return De;
        });
        Ce?.dataUrl && Q(Ce.dataUrl);
      } catch (Ce) {
        y(Ce instanceof Error ? Ce.message : String(Ce));
      } finally {
        _(!1);
      }
    }
  }
  async function me(Te) {
    const Ce = i();
    if (!Ce) return;
    _(!0), y(void 0);
    const De = Te === "down" ? 300 : -300;
    try {
      await re("scroll", Te, async () => {
        await e.executeCommand("cursor.browserView.executeJavaScript", `window.scrollBy(0, ${De});`, Ce, !0);
      });
    } catch (Re) {
      y(Re instanceof Error ? Re.message : String(Re));
    } finally {
      _(!1);
    }
  }
  async function fe(Te) {
    const Ce = i();
    if (Ce) {
      _(!0), y(void 0);
      try {
        await re("pressKey", Te, async () => {
          await e.executeCommand("cursor.browserView.executeJavaScript", `
					(function() {
						const key = ${JSON.stringify(Te)};
						const target = document.activeElement || document.body;
						target.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true }));
						target.dispatchEvent(new KeyboardEvent('keyup', { key, bubbles: true }));
						return { success: true };
					})();
				`, Ce, !0);
        });
      } catch (De) {
        y(De instanceof Error ? De.message : String(De));
      } finally {
        _(!1);
      }
    }
  }
  async function be() {
    const Te = i();
    if (!Te) return;
    const Ce = n.getView(Te);
    if (Ce) {
      _(!0), y(void 0);
      try {
        await re("goBack", "", async () => {
          await new Promise(De => {
            const Re = Ce.onDidFinishLoad(() => {
              Re.dispose(), De();
            });
            Ce.goBack();
          });
        }), await ce();
      } catch (De) {
        y(De instanceof Error ? De.message : String(De));
      } finally {
        _(!1);
      }
    }
  }
  async function ge() {
    const Te = i();
    if (!Te) return;
    const Ce = n.getView(Te);
    if (Ce) {
      _(!0), y(void 0);
      try {
        await re("goForward", "", async () => {
          await new Promise(De => {
            const Re = Ce.onDidFinishLoad(() => {
              Re.dispose(), De();
            });
            Ce.goForward();
          });
        }), await ce();
      } catch (De) {
        y(De instanceof Error ? De.message : String(De));
      } finally {
        _(!1);
      }
    }
  }
  async function _e() {
    const Te = i();
    if (!Te) return;
    const Ce = n.getView(Te);
    if (Ce) {
      _(!0), y(void 0);
      try {
        await re("reload", "", async () => {
          await new Promise(De => {
            const Re = Ce.onDidFinishLoad(() => {
              Re.dispose(), De();
            });
            Ce.reload();
          });
        }), await ce();
      } catch (De) {
        y(De instanceof Error ? De.message : String(De));
      } finally {
        _(!1);
      }
    }
  }
  async function Ee() {
    const Te = i();
    if (!Te) return;
    O(!0), y(void 0);
    const Ce = K(),
      De = [];
    try {
      const Re = [];
      for (let we = 0; we < Ce; we++) {
        const $e = performance.now();
        await e.executeCommand("cursor.browserView.executeJavaScript", `
					(function() {
						const btn = document.getElementById('submit-btn');
						if (btn) btn.click();
						return { success: true };
					})();
				`, Te, !0), Re.push(performance.now() - $e);
      }
      Re.sort((we, $e) => we - $e), De.push({
        name: "click",
        iterations: Ce,
        avgLatencyMs: Re.reduce((we, $e) => we + $e, 0) / Ce,
        minLatencyMs: Re[0],
        maxLatencyMs: Re[Ce - 1],
        p95LatencyMs: Re[Math.floor(Ce * .95)]
      });
      const Me = [];
      for (let we = 0; we < Ce; we++) {
        const $e = performance.now();
        await e.executeCommand("cursor.browserView.executeJavaScript", `
					(function() {
						function buildTree(el, depth) {
							if (!el || depth > 10) return null;
							const children = [];
							if (el.children) {
								for (const c of Array.from(el.children)) {
									const cn = buildTree(c, depth + 1);
									if (cn) children.push(cn);
								}
							}
							return { tag: el.tagName, children };
						}
						return buildTree(document.body, 0);
					})();
				`, Te, !0), Me.push(performance.now() - $e);
      }
      Me.sort((we, $e) => we - $e), De.push({
        name: "snapshot",
        iterations: Ce,
        avgLatencyMs: Me.reduce((we, $e) => we + $e, 0) / Ce,
        minLatencyMs: Me[0],
        maxLatencyMs: Me[Ce - 1],
        p95LatencyMs: Me[Math.floor(Ce * .95)]
      });
      const Fe = [];
      for (let we = 0; we < Ce; we++) {
        const $e = performance.now();
        await e.executeCommand("cursor.browserView.executeJavaScript", `
					(function() {
						const input = document.getElementById('email');
						if (input) {
							input.value = 'test@example.com';
							input.dispatchEvent(new Event('input', { bubbles: true }));
						}
						return { success: true };
					})();
				`, Te, !0), Fe.push(performance.now() - $e);
      }
      Fe.sort((we, $e) => we - $e), De.push({
        name: "type",
        iterations: Ce,
        avgLatencyMs: Fe.reduce((we, $e) => we + $e, 0) / Ce,
        minLatencyMs: Fe[0],
        maxLatencyMs: Fe[Ce - 1],
        p95LatencyMs: Fe[Math.floor(Ce * .95)]
      }), M(De);
    } catch (Re) {
      y(Re instanceof Error ? Re.message : String(Re));
    } finally {
      O(!1);
    }
  }
  function ye() {
    A([]), M([]);
  }
  return jn(() => {
    const Te = s(),
      Ce = i();
    Te && !Ce && se();
  }), Zn(async () => {
    const Te = i();
    if (Te) {
      const Ce = n.getView(Te);
      Ce && (await Ce.detachFromContainer()), await n.destroyView(Te);
    }
  }), Ie(gk, {
    title: "Browser Tools",
    get children() {
      var Te = Xw_(),
        Ce = Te.firstChild,
        De = Ce.firstChild,
        Re = De.firstChild,
        Me = Re.firstChild,
        Fe = Re.nextSibling,
        we = De.nextSibling,
        $e = we.firstChild,
        Le = $e.firstChild,
        qe = Le.nextSibling,
        Ue = qe.firstChild,
        Pe = Ue.firstChild,
        Oe = Pe.nextSibling,
        Je = Oe.nextSibling,
        it = Ue.nextSibling,
        rt = it.firstChild,
        Ke = rt.nextSibling,
        nt = Ke.nextSibling,
        ze = $e.nextSibling,
        ct = ze.firstChild,
        ht = ct.nextSibling,
        xe = ht.firstChild,
        lt = xe.firstChild,
        He = lt.nextSibling,
        Ne = He.nextSibling,
        tt = xe.nextSibling,
        ot = tt.nextSibling,
        gt = ot.firstChild,
        pt = gt.nextSibling,
        mt = ze.nextSibling,
        bt = mt.firstChild,
        It = bt.nextSibling,
        Et = It.firstChild,
        Tt = Et.firstChild,
        Gt = Tt.nextSibling,
        jt = Et.nextSibling,
        Ft = jt.firstChild,
        Wt = Ft.nextSibling,
        nn = Wt.nextSibling,
        tn = nn.nextSibling,
        gn = tn.nextSibling,
        Tn = Ce.nextSibling,
        In = Tn.firstChild,
        en = In.firstChild,
        wn = en.firstChild,
        fn = wn.nextSibling,
        xn = en.nextSibling,
        di = xn.firstChild,
        Vn = In.nextSibling,
        Ti = Vn.firstChild,
        hi = Ti.nextSibling,
        Ai = Vn.nextSibling,
        Ci = Ai.firstChild,
        un = Ci.firstChild,
        Ln = un.nextSibling,
        Jn = Ln.firstChild,
        Pi = Ai.nextSibling,
        Mi = Pi.firstChild,
        $n = Mi.firstChild,
        Nn = $n.nextSibling,
        Gn = Nn.firstChild,
        Ei = Gn.nextSibling;
      return je(Re, Ie(Bt, {
        get when() {
          return a();
        },
        get children() {
          var Pn = jw_();
          return je(Pn, a), Pn;
        }
      }), null), td(o, Fe), je(Fe, Ie(Bt, {
        get when() {
          return !i();
        },
        get children() {
          return $w_();
        }
      })), Pe.addEventListener("input", Pn => u(Pn.currentTarget.value)), Oe.addEventListener("click", oe), Je.addEventListener("click", le), rt.addEventListener("click", be), Ke.addEventListener("click", ge), nt.addEventListener("click", _e), lt.addEventListener("input", Pn => h(Pn.currentTarget.value)), lt.style.setProperty("width", "80px"), He.addEventListener("click", ae), Ne.addEventListener("click", ue), je(tt, Ie(Nu, {
        get each() {
          return ie().slice(0, 20);
        },
        children: Pn => (() => {
          var An = Qw_();
          return An.value = Pn, An;
        })()
      })), gt.addEventListener("input", Pn => f(Pn.currentTarget.value)), pt.addEventListener("click", de), Tt.addEventListener("click", pe), Gt.addEventListener("click", ce), Ft.addEventListener("click", () => me("up")), Wt.addEventListener("click", () => me("down")), nn.addEventListener("click", () => fe("Escape")), tn.addEventListener("click", () => fe("Enter")), gn.addEventListener("click", () => fe("Tab")), je(we, Ie(Bt, {
        get when() {
          return b();
        },
        get children() {
          var Pn = Hw_();
          return je(Pn, b), Pn;
        }
      }), null), fn.addEventListener("click", ye), je(di, Ie(Nu, {
        get each() {
          return Object.entries(te());
        },
        children: ([Pn, An]) => (() => {
          var zn = Zw_(),
            kn = zn.firstChild,
            Di = kn.nextSibling;
          return je(kn, Pn), je(Di, () => g7s(An)), Wn(on => (on = qwc(An)) != null ? Di.style.setProperty("color", on) : Di.style.removeProperty("color")), zn;
        })()
      })), je(xn, Ie(Bt, {
        get when() {
          return I().length > 0;
        },
        get children() {
          var Pn = Ww_();
          return je(Pn, Ie(Nu, {
            get each() {
              return I().slice(0, 10);
            },
            children: An => (() => {
              var zn = Jw_(),
                kn = zn.firstChild,
                Di = kn.nextSibling,
                on = Di.nextSibling;
              return je(kn, () => An.tool), je(Di, () => g7s(An.latencyMs)), je(on, () => An.success ? "OK" : "ERR"), Wn(Xt => {
                var vn = qwc(An.latencyMs),
                  Hn = `browser-tools-history-status ${An.success ? "success" : "error"}`;
                return vn !== Xt.e && ((Xt.e = vn) != null ? Di.style.setProperty("color", vn) : Di.style.removeProperty("color")), Hn !== Xt.t && Lr(on, Xt.t = Hn), Xt;
              }, {
                e: void 0,
                t: void 0
              }), zn;
            })()
          })), Pn;
        }
      }), null), je(hi, Ie(Bt, {
        get when() {
          return Y();
        },
        get fallback() {
          return eC_();
        },
        get children() {
          var Pn = Gw_();
          return Wn(() => So(Pn, "src", Y())), Pn;
        }
      })), je(Ln, Ie(Bt, {
        get when() {
          return w();
        },
        get children() {
          return [(() => {
            var Pn = qw_(),
              An = Pn.firstChild;
            return je(Pn, () => w()?.refCount, An), Pn;
          })(), (() => {
            var Pn = zw_(),
              An = Pn.firstChild;
            return je(Pn, () => w()?.estimatedTokens, An), Pn;
          })()];
        }
      }), Jn), Jn.addEventListener("click", () => ee(!X())), je(Jn, () => X() ? "Hide" : "Show"), je(Ai, Ie(Bt, {
        get when() {
          return X();
        },
        get children() {
          var Pn = Kw_();
          return je(Pn, Ie(Bt, {
            get when() {
              return S();
            },
            get fallback() {
              return tC_();
            },
            get children() {
              var An = Vw_();
              return je(An, S), An;
            }
          })), Pn;
        }
      }), null), Gn.addEventListener("input", Pn => G(parseInt(Pn.currentTarget.value) || 10)), Gn.style.setProperty("width", "50px"), Ei.addEventListener("click", Ee), je(Ei, () => N() ? "..." : "Run"), je(Pi, Ie(Bt, {
        get when() {
          return P().length > 0;
        },
        get children() {
          var Pn = Yw_(),
            An = Pn.firstChild,
            zn = An.firstChild,
            kn = zn.nextSibling;
          return je(kn, Ie(Nu, {
            get each() {
              return P();
            },
            children: Di => (() => {
              var on = nC_(),
                Xt = on.firstChild,
                vn = Xt.nextSibling,
                Hn = vn.nextSibling;
              return je(Xt, () => Di.name), je(vn, () => g7s(Di.avgLatencyMs)), je(Hn, () => g7s(Di.p95LatencyMs)), Wn(Rn => (Rn = qwc(Di.avgLatencyMs)) != null ? vn.style.setProperty("color", Rn) : vn.style.removeProperty("color")), on;
            })()
          })), Pn;
        }
      }), null), Wn(Pn => {
        var An = g() || !i(),
          zn = g() || !i(),
          kn = g() || !i(),
          Di = g() || !i(),
          on = g() || !i(),
          Xt = g() || !i() || !d(),
          vn = g() || !i() || !d(),
          Hn = g() || !i() || !d() || !p(),
          Rn = g() || !i(),
          Bn = g() || !i(),
          Hi = g() || !i(),
          vi = g() || !i(),
          nr = g() || !i(),
          $i = g() || !i(),
          mi = g() || !i(),
          _r = N() || !i();
        return An !== Pn.e && (Oe.disabled = Pn.e = An), zn !== Pn.t && (Je.disabled = Pn.t = zn), kn !== Pn.a && (rt.disabled = Pn.a = kn), Di !== Pn.o && (Ke.disabled = Pn.o = Di), on !== Pn.i && (nt.disabled = Pn.i = on), Xt !== Pn.n && (He.disabled = Pn.n = Xt), vn !== Pn.s && (Ne.disabled = Pn.s = vn), Hn !== Pn.h && (pt.disabled = Pn.h = Hn), Rn !== Pn.r && (Tt.disabled = Pn.r = Rn), Bn !== Pn.d && (Gt.disabled = Pn.d = Bn), Hi !== Pn.l && (Ft.disabled = Pn.l = Hi), vi !== Pn.u && (Wt.disabled = Pn.u = vi), nr !== Pn.c && (nn.disabled = Pn.c = nr), $i !== Pn.w && (tn.disabled = Pn.w = $i), mi !== Pn.m && (gn.disabled = Pn.m = mi), _r !== Pn.f && (Ei.disabled = Pn.f = _r), Pn;
      }, {
        e: void 0,
        t: void 0,
        a: void 0,
        o: void 0,
        i: void 0,
        n: void 0,
        s: void 0,
        h: void 0,
        r: void 0,
        d: void 0,
        l: void 0,
        u: void 0,
        c: void 0,
        w: void 0,
        m: void 0,
        f: void 0
      }), Wn(() => Pe.value = c()), Wn(() => lt.value = d()), Wn(() => gt.value = p()), Wn(() => Gn.value = K()), Te;
    }
  });
}
var jw_,
  $w_,
  Hw_,
  Ww_,
  Gw_,
  qw_,
  zw_,
  Vw_,
  Kw_,
  Yw_,
  Xw_,
  Qw_,
  Zw_,
  Jw_,
  eC_,
  tC_,
  nC_,
  zwc,
  QQC = L({
    "BrowserToolsSection.js"() {
      "use strict";

      E(), ut(), ut(), ut(), ut(), ut(), ut(), ut(), _i(), ta(), Vo(), vk(), KQC(), jw_ = Ct("<span class=browser-tools-url>"), $w_ = Ct("<div class=browser-tools-browser-placeholder><span>Initializing browser..."), Hw_ = Ct("<div class=browser-tools-error>"), Ww_ = Ct("<div class=browser-tools-history-list>"), Gw_ = Ct("<img class=browser-tools-screenshot-img alt=Screenshot>"), qw_ = Ct("<span class=browser-tools-stat-badge> refs"), zw_ = Ct("<span class=browser-tools-stat-badge> tokens"), Vw_ = Ct("<pre class=browser-tools-snapshot-pre>"), Kw_ = Ct("<div class=browser-tools-snapshot-content>"), Yw_ = Ct("<div class=browser-tools-benchmark-content><table class=browser-tools-benchmark-table><thead><tr><th>Tool</th><th>Avg</th><th>P95</th></tr></thead><tbody>"), Xw_ = Ct('<div class=browser-tools-section><div class=browser-tools-top-row><div class=browser-tools-browser-panel><div class=browser-tools-panel-header><span>Browser View</span></div><div class=browser-tools-browser-container></div></div><div class=browser-tools-controls-column><div class=browser-tools-compact-panel><div class=browser-tools-panel-header>Navigation</div><div class=browser-tools-compact-content><div class=browser-tools-input-row><input type=text placeholder=https://example.com><button>Go</button><button title="Load test page">Test</button></div><div class=browser-tools-action-buttons><button>Back</button><button>Fwd</button><button>Reload</button></div></div></div><div class=browser-tools-compact-panel><div class=browser-tools-panel-header>Element Actions</div><div class=browser-tools-compact-content><div class=browser-tools-input-row><input type=text placeholder="e0, e1..."list=ref-suggestions><button>Click</button><button>Hover</button></div><datalist id=ref-suggestions></datalist><div class=browser-tools-input-row><input type=text placeholder="Text to type"><button>Type</button></div></div></div><div class=browser-tools-compact-panel><div class=browser-tools-panel-header>Tools</div><div class=browser-tools-compact-content><div class=browser-tools-action-buttons><button>Screenshot</button><button>Snapshot</button></div><div class=browser-tools-action-buttons><button>Up</button><button>Down</button><button>Esc</button><button>Enter</button><button>Tab</button></div></div></div></div></div><div class=browser-tools-bottom-row><div class=browser-tools-metrics-panel><div class=browser-tools-panel-header>Latency<button class=browser-tools-clear-btn>Clear</button></div><div class=browser-tools-metrics-content><div class=browser-tools-latency-grid></div></div></div><div class=browser-tools-screenshot-panel><div class=browser-tools-panel-header>Screenshot</div><div class=browser-tools-screenshot-content></div></div><div class=browser-tools-snapshot-panel><div class=browser-tools-panel-header><span>Snapshot</span><div class=browser-tools-header-controls><button class=browser-tools-toggle-btn></button></div></div></div><div class=browser-tools-benchmark-panel><div class=browser-tools-panel-header>Benchmark<div class=browser-tools-header-controls><input type=number min=1 max=100><button>'), Qw_ = Ct("<option>"), Zw_ = Ct("<div class=browser-tools-latency-item><span class=browser-tools-latency-tool></span><span class=browser-tools-latency-value>"), Jw_ = Ct("<div class=browser-tools-history-item><span class=browser-tools-history-tool></span><span class=browser-tools-history-latency></span><span>"), eC_ = Ct("<span class=browser-tools-placeholder>No screenshot yet"), tC_ = Ct("<span class=browser-tools-placeholder>No snapshot yet"), nC_ = Ct("<tr><td></td><td></td><td>"), zwc = `
<!DOCTYPE html>
<html>
<head>
	<title>Browser Tools Test Page</title>
	<style>
		body { font-family: system-ui, sans-serif; padding: 20px; max-width: 600px; margin: 0 auto; }
		h1 { color: #333; }
		.form-group { margin-bottom: 16px; }
		label { display: block; margin-bottom: 4px; font-weight: 500; }
		input, select, textarea { width: 100%; padding: 8px; border: 1px solid #ccc; border-radius: 4px; box-sizing: border-box; }
		button { padding: 10px 20px; background: #0066cc; color: white; border: none; border-radius: 4px; cursor: pointer; margin-right: 8px; }
		button:hover { background: #0052a3; }
		.checkbox-group { display: flex; align-items: center; gap: 8px; }
		.checkbox-group input { width: auto; }
		a { color: #0066cc; }
		#results { margin-top: 20px; padding: 16px; background: #f5f5f5; border-radius: 4px; min-height: 50px; }
	</style>
</head>
<body>
	<h1>Browser Tools Test Page</h1>
	<form id="test-form">
		<div class="form-group">
			<label for="email">Email</label>
			<input type="text" id="email" name="email" placeholder="Enter your email">
		</div>
		<div class="form-group">
			<label for="password">Password</label>
			<input type="password" id="password" name="password" placeholder="Enter password">
		</div>
		<div class="form-group">
			<label for="country">Country</label>
			<select id="country" name="country">
				<option value="us">United States</option>
				<option value="ca">Canada</option>
				<option value="uk">United Kingdom</option>
				<option value="de">Germany</option>
			</select>
		</div>
		<div class="form-group">
			<label for="message">Message</label>
			<textarea id="message" name="message" rows="3" placeholder="Type your message"></textarea>
		</div>
		<div class="form-group checkbox-group">
			<input type="checkbox" id="remember" name="remember">
			<label for="remember" style="display:inline; font-weight:normal;">Remember me</label>
		</div>
		<button type="submit" id="submit-btn">Submit</button>
		<button type="button" id="clear-btn">Clear</button>
	</form>
	<p><a href="#forgot" id="forgot-link">Forgot password?</a></p>
	<div id="results">Results will appear here</div>
	<script>
		document.getElementById('test-form').addEventListener('submit', function(e) {
			e.preventDefault();
			const formData = new FormData(e.target);
			const data = Object.fromEntries(formData.entries());
			document.getElementById('results').textContent = 'Submitted: ' + JSON.stringify(data);
		});
		document.getElementById('clear-btn').addEventListener('click', function() {
			document.getElementById('test-form').reset();
			document.getElementById('results').textContent = 'Form cleared';
		});
	</script>
</body>
</html>
`;
    }
  });