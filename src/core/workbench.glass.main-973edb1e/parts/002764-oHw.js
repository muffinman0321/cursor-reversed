function oHw(t) {
  return Ie(o2, {
    get fallback() {
      return (() => {
        var e = y6v(),
          n = e.firstChild;
        return n.style.setProperty("font-size", "16px"), n.style.setProperty("margin-bottom", "10px"), n.style.setProperty("display", "flex"), n.style.setProperty("justify-content", "center"), n.style.setProperty("align-items", "center"), n.style.setProperty("padding", "0px 20px"), n.style.setProperty("color", "var(--vscode-foreground)"), je(n, () => t.error.toMessage()), e;
      })();
    },
    get children() {
      return [Ie(Up, {
        get when() {
          return Kr(() => t.error.error === ko.FREE_USER_USAGE_LIMIT)() && (t.error.model.startsWith("gpt-4") || t.error.model.startsWith("claude-3.5-sonnet"));
        },
        get children() {
          return Ie(b6v, {
            get closePopup() {
              return t.closePopup;
            },
            get model() {
              return t.error.model;
            },
            get error() {
              return t.error;
            }
          });
        }
      }), Ie(Up, {
        get when() {
          return Kr(() => t.error.error === ko.FREE_USER_USAGE_LIMIT)() && t.error.model.startsWith("gpt-3");
        },
        get children() {
          return Ie(cHw, {
            get closePopup() {
              return t.closePopup;
            },
            get model() {
              return t.error.model;
            },
            get error() {
              return t.error;
            }
          });
        }
      }), Ie(Up, {
        get when() {
          return t.error.error === ko.FREE_USER_RATE_LIMIT_EXCEEDED || t.error.error === ko.PRO_USER_RATE_LIMIT_EXCEEDED;
        },
        get children() {
          return Ie(aHw, {});
        }
      }), Ie(Up, {
        get when() {
          return t.error.error === ko.NOT_LOGGED_IN || t.error.error === ko.AGENT_REQUIRES_LOGIN;
        },
        get children() {
          return Ie(uHw, {
            get closePopup() {
              return t.closePopup;
            },
            get error() {
              return t.error;
            }
          });
        }
      })];
    }
  });
}
function _6v(t) {
  tu(() => {
    t.usageDataService.prefetch();
  });
  const e = vt(() => {
    const i = BQt(t.usageDataService.nextUpgrade());
    return i?.kind === "dashboardAction" ? i : void 0;
  });
  return {
    target: e,
    run: () => {
      const i = e();
      return i === void 0 ? !1 : (Xks(t).runUpgradeHandOff(i.dashboardAction), !0);
    }
  };
}
function aHw() {
  return (() => {
    var t = S6v(),
      e = t.firstChild,
      n = e.nextSibling,
      i = n.nextSibling,
      r = i.firstChild,
      s = r.nextSibling,
      o = s.nextSibling;
    return je(i, _fn, s), t;
  })();
}
function b6v(t) {
  const e = as(),
    n = vt(() => !1);
  jn(() => {
    const a = l => {
      l !== Ur.FREE && (t.closePopup(), t.error.rerun());
    };
    e.cursorAuthenticationService.addSubscriptionChangedListener(a), Zn(() => {
      e.cursorAuthenticationService.removeSubscriptionChangedListener(a);
    });
  });
  const i = vt(() => ni.asClassName(yt.error)),
    r = _6v(e),
    s = vt(() => {
      const a = r.target();
      return a !== void 0 ? a.title : n() ? "Free 7-day trial" : "Upgrade to Pro";
    }),
    o = () => {
      r.run() || (n() ? e.cursorAuthenticationService.pay("pro", !0) : e.cursorAuthenticationService.pay("pro"));
    };
  return Ie(TAt, {
    get variant() {
      return t.variant ?? "modal";
    },
    get icon() {
      return i();
    },
    title: "Limit Reached",
    get onDismiss() {
      return t.closePopup;
    },
    secondaryButton: {
      label: "Switch to Auto",
      onClick: () => {
        e.modelConfigService.setModelConfig("composer", {
          modelName: "default",
          maxMode: !1
        }), t.closePopup(), t.error.rerun();
      }
    },
    get primaryButton() {
      return {
        label: s(),
        onClick: o
      };
    },
    get children() {
      return [(() => {
        var a = k6v(),
          l = a.firstChild,
          c = l.nextSibling,
          u = c.nextSibling;
        return a.style.setProperty("font-size", "16px"), a.style.setProperty("margin-bottom", "10px"), a.style.setProperty("color", "var(--vscode-foreground)"), je(a, () => t.model, c), a;
      })(), (() => {
        var a = w6v(),
          l = a.firstChild,
          c = l.nextSibling,
          u = c.nextSibling;
        return je(a, () => t.model, c), a;
      })(), (() => {
        var a = C6v(),
          l = a.firstChild,
          c = l.nextSibling;
        return c.style.setProperty("color", "var(--vscode-textLink-foreground)"), a;
      })()];
    }
  });
}
function lHw(t) {
  const e = as(),
    n = e.aiSettingsService,
    i = e.cursorAuthenticationService,
    r = Hp();
  r.set(YDs, ws(() => n.getUseOpenAIKey()));
  const s = ja(r, YDs),
    o = p => {
      r.set(YDs, p);
    },
    a = ja(r, vsc),
    l = p => {
      r.set(vsc, p);
    },
    c = ja(r, _sc),
    u = p => {
      r.set(_sc, p);
    },
    d = ja(r, bsc),
    h = p => {
      r.set(bsc, p);
    };
  return jn(() => {
    n.addOpenAIKeyListener(o), i.addOpenAIKeyChangedListener(u), Zn(() => {
      n.removeOpenAIKeyListener(o), i.removeOpenAIKeyChangedListener(u);
    });
  }), jn(() => {
    n.getApiKey().then(p => {
      p && u(p);
    });
  }), jn(() => {
    h(c());
  }), jn(() => {
    d() !== null && l(null);
  }), (() => {
    var p = x6v(),
      f = p.firstChild,
      g = f.nextSibling,
      _ = g.nextSibling,
      b = _.firstChild,
      y = b.firstChild,
      S = y.nextSibling;
    return y.addEventListener("input", k => {
      h(k.currentTarget.value);
    }), So(y, "spellcheck", !1), S.addEventListener("click", () => {
      n.setOpenAIKey(d()).then(k => {
        k !== !0 ? l(!1) : (l(!0), t.onClose(), t.error.rerun());
      });
    }), je(_, Ie(Bt, {
      get when() {
        return a() === !1;
      },
      get children() {
        return T6v();
      }
    }), null), je(_, Ie(Bt, {
      get when() {
        return c();
      },
      get children() {
        var k = I6v();
        return je(k, Ie(z9i, {
          get value() {
            return s();
          },
          onToggle: () => n.setUseOpenAIKey(!s())
        }), null), je(k, Ie(Bt, {
          get when() {
            return s();
          },
          get fallback() {
            return A6v();
          },
          get children() {
            return E6v();
          }
        }), null), k;
      }
    }), null), Wn(() => Lr(y, `settings__item_textarea
										${a() === !1 ? "input-error" : a() === !0 ? "input-success" : ""}`)), Wn(() => y.value = d() || ""), p;
  })();
}
function cHw(t) {
  const e = as();
  jn(() => {
    const o = a => {
      (a === Ur.PRO || a === Ur.PRO_PLUS || a === Ur.ULTRA || GFe(a)) && (t.closePopup(), t.error.rerun());
    };
    e.cursorAuthenticationService.addSubscriptionChangedListener(o), Zn(() => {
      e.cursorAuthenticationService.removeSubscriptionChangedListener(o);
    });
  });
  const n = vt(() => !1),
    i = _6v(e),
    r = () => {
      i.run() || (n() ? e.cursorAuthenticationService.pay("pro", !0) : e.cursorAuthenticationService.pay("pro"));
    },
    s = vt(() => {
      const o = i.target();
      return o !== void 0 ? o.title : n() ? "Free 7-day trial" : "Upgrade to Pro & Get unlimited cursor-small";
    });
  return (() => {
    var o = R6v(),
      a = o.firstChild,
      l = a.nextSibling,
      c = l.nextSibling,
      u = c.nextSibling,
      d = u.nextSibling,
      h = d.firstChild,
      p = h.firstChild,
      f = p.firstChild,
      g = h.nextSibling,
      _ = g.firstChild,
      b = d.nextSibling,
      y = b.nextSibling,
      S = y.nextSibling;
    return d.style.setProperty("display", "grid"), d.style.setProperty("grid-template-columns", "1fr 1fr"), d.style.setProperty("justify-items", "center"), d.style.setProperty("margin-top", "30px"), d.style.setProperty("margin-bottom", "20px"), h.style.setProperty("display", "flex"), h.style.setProperty("justify-content", "center"), p.addEventListener("click", r), p.style.setProperty("background-color", "var(--vscode-button-background)"), p.style.setProperty("border", "solid"), p.style.setProperty("border-width", "1px"), p.style.setProperty("border-radius", "10px"), p.style.setProperty("color", "var(--vscode-button-foreground)"), p.style.setProperty("cursor", "pointer"), p.style.setProperty("padding", "10px 20px"), p.style.setProperty("gap", "7px"), p.style.setProperty("display", "flex"), p.style.setProperty("align-items", "center"), f.style.setProperty("color", "var(--vscode-button-foreground)"), je(p, s, null), g.style.setProperty("display", "flex"), g.style.setProperty("justify-content", "center"), _.addEventListener("click", () => {
      t.closePopup();
    }), _.style.setProperty("text-decoration", "underline"), _.style.setProperty("text-underline-offset", "2px"), _.style.setProperty("background-color", "transparent"), _.style.setProperty("border", "none"), _.style.setProperty("cursor", "pointer"), _.style.setProperty("color", "var(--vscode-foreground)"), b.style.setProperty("text-align", "center"), b.style.setProperty("font-size", "12px"), b.style.setProperty("opacity", "0.5"), b.style.setProperty("margin-bottom", "20px"), y.style.setProperty("font-size", "12px"), y.style.setProperty("opacity", "0.5"), S.style.setProperty("margin-top", "20px"), S.style.setProperty("margin-bottom", "20px"), je(o, Ie(lHw, {
      onClose: () => t.closePopup(),
      get error() {
        return t.error;
      }
    }), null), Wn(k => {
      var w = e.themeService.getColorTheme().getColor("button.background")?.lighten(.3).toString(),
        T = ni.asClassName(yt.rocket);
      return w !== k.e && ((k.e = w) != null ? p.style.setProperty("border-color", w) : p.style.removeProperty("border-color")), T !== k.t && Lr(f, k.t = T), k;
    }, {
      e: void 0,
      t: void 0
    }), o;
  })();
}
function uHw(t) {
  const e = as();
  jn(() => {
    const i = r => {
      r && (t.closePopup(), t.error.rerun());
    };
    e.cursorAuthenticationService.addLoginChangedListener(i), Zn(() => {
      e.cursorAuthenticationService.removeLoginChangedListener(i);
    });
  });
  const n = vt(() => {
    switch (t.error.error) {
      case ko.NOT_LOGGED_IN:
        return "Please login to continue using Cursor.";
      case ko.AGENT_REQUIRES_LOGIN:
        return "As a safety measure for our users, please login to use AI agents.";
      default:
        return;
    }
  });
  return (() => {
    var i = P6v();
    return je(i, Ie(tHw, {
      get message() {
        return n();
      }
    })), i;
  })();
}
var y6v,
  S6v,
  k6v,
  w6v,
  C6v,
  T6v,
  E6v,
  I6v,
  x6v,
  A6v,
  R6v,
  P6v,
  YDs,
  vsc,
  _sc,
  bsc,
  M6v = L({
    "errorPopup.js"() {
      "use strict";

      E(), ut(), ut(), ut(), ut(), ut(), ut(), ut(), Fm(), _i(), qu(), gsc(), vs(), ba(), na(), Hm(), Lds(), nHw(), h4l(), Qks(), zct(), Vo(), o_(), iHw(), y6v = Ct("<div class=error__content><div>"), S6v = Ct("<div class=error__content><div>You've exceeded the maximum number of requests per minute.</div><br><div>To protect our servers from abuse, we limit the number of AI requests you can make per minute. If you get this error often, please email us at <!>."), k6v = Ct("<div>You've used up your 50 free <!> requests."), w6v = Ct("<div class=error__content_subtitle>You can continue using <!> by subscribing to Pro. Otherwise, you can stay on our free plan by switching to auto."), C6v = Ct("<div class=error__content_subtitle>Cursor Pro comes with other benefits too, such as unlimited Cursor Tab requests and access to all the latest models (see <a href=https://cursor.com/pricing target=_blank>cursor.com/pricing</a> for more details)."), T6v = Ct("<div class=cursor-settings-error-message>Invalid API Key. Please try again."), E6v = Ct("<span class=openai-switch-text>Using key"), I6v = Ct("<div class=openai-enabled-container>"), x6v = Ct(`<div class=settings__item><div class=settings__item_title>Bring-your-own-key</div><div class=settings__item_description>If you'd like, you can put in your OpenAI api key to use Cursor at-cost.</div><div class=openai-settings-container><div class=openai-area><input placeholder="Enter your OpenAI API Key"><button class=cursor-settings-submit-button>Update`), A6v = Ct("<span class=openai-switch-text>Not using key"), R6v = Ct("<div class=error__content>You've used up your 200 free monthly cursor-small requests.<br><br>You can continue using the AI features by subscribing to a paid plan or by using your own API key. You can also wait until the next month to use your 200 free requests again.<div><div><button><div></div></button></div><div><button>Dismiss & wait until next month</button></div></div><div>You can always upgrade later in settings.</div><div><i>What's the difference between gpt-4 and cursor-small?</i> Gpt-4 is smarter than cursor-small, but slower. The devs are almost always on gpt-4, but occasionally switch to cursor-small for faster results.</div><hr>"), P6v = Ct("<div class=error__content>"), YDs = ys(!1), vsc = ys(null), _sc = ys(""), bsc = ys("");
    }
  });
function D6v(t, e, n) {
  let i, r;
  st.isUri(e) ? i = e : typeof e == "object" && e !== null && "uri" in e && st.isUri(e.uri) && (i = e.uri, r = "lineNumber" in e && typeof e.lineNumber == "number" ? e.lineNumber : void 0);
  const s = t.getFocusedCodeEditor(),
    o = t.getActiveCodeEditor(),
    a = i ?? n,
    l = [s, o, ...t.listCodeEditors()],
    c = a ? l.find(p => p && Xc(p.getModel()?.uri, a)) ?? null : s ?? o,
    u = a ?? c?.getModel()?.uri,
    d = c?.getSelection();
  let h;
  return d && !d.isEmpty() ? h = {
    startLine: d.startLineNumber,
    endLine: d.endLineNumber
  } : r !== void 0 && (h = {
    startLine: r,
    endLine: r
  }), {
    resourceUri: u,
    lineRange: h
  };
}
var ysc = L({
  "contextmenuCommandTarget.js"() {
    "use strict";

    E(), Rr(), Sn();
  }
});
function dHw(t) {
  return t.replace(/\.git$/i, "");
}
function Ssc(t) {
  const e = t.map(dHw).filter(Boolean);
  if (e[0]?.toLowerCase() === "git" && e.shift(), e.length < 2) return;
  const n = e[e.length - 1];
  return {
    owner: e.slice(0, -1).join("/"),
    repo: n
  };
}
function hHw(t, e) {
  const n = t.trim();
  if (!n) return;
  const i = e.toLowerCase();
  if (/^https:\/\//i.test(n)) {
    let a;
    try {
      a = new URL(n);
    } catch {
      return;
    }
    return a.protocol !== "https:" || a.hostname.toLowerCase() !== i ? void 0 : Ssc(a.pathname.split("/").filter(Boolean));
  }
  if (/^ssh:\/\//i.test(n)) {
    let a;
    try {
      a = new URL(n);
    } catch {
      return;
    }
    return a.protocol !== "ssh:" || a.hostname.toLowerCase() !== i ? void 0 : Ssc(a.pathname.split("/").filter(Boolean));
  }
  const r = i.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
    o = new RegExp(`^[^@\\s]+@${r}:([^\\s]+)$`, "i").exec(n);
  if (o?.[1]) return Ssc(o[1].split("/"));
}
var N6v,
  pHw = L({
    "remoteSlug.js"() {
      "use strict";

      E(), N6v = ["origin.cursor.com", "origin-staging.cursor.com", "github.com"];
    }
  });
function L6v(t) {
  return F6v.has(t.trim().toLowerCase());
}
var O6v,
  F6v,
  mHw = L({
    "codeBrowseEligibility.js"() {
      "use strict";

      E(), O6v = ["anysphere", "withgraphite"], F6v = new Set(O6v.map(t => t.trim().toLowerCase()).filter(Boolean));
    }
  });
function B6v(t) {
  return t.split("/").map(e => encodeURIComponent(e)).join("/");
}
function U6v(t) {
  const e = t.provider.remotes;
  if (e) for (const n of N6v) for (const i of e) {
    if (!i.fetchUrl) continue;
    const r = hHw(i.fetchUrl, n);
    if (r) return r;
  }
}
function fHw(t) {
  for (const e of t.repositories) {
    if (e.provider.contextValue !== "git") continue;
    const n = U6v(e);
    if (n && L6v(n.owner)) return !0;
  }
  return !1;
}
function j6v(t, e) {
  const n = e.getRepository(t);
  if (!n || n.provider.contextValue !== "git" || !n.provider.rootUri) return;
  const i = U6v(n);
  if (!i || !L6v(i.owner)) return;
  const s = n.provider.historyProvider.get()?.historyItemRef?.get(),
    o = s?.name || s?.revision;
  if (!o) return;
  const a = Iu.relativePath(n.provider.rootUri, t);
  if (a) return {
    slug: i,
    refKey: o,
    relativePath: a
  };
}
function $6v({
  fileUri: t,
  scmService: e
}) {
  return j6v(t, e) !== void 0;
}
function ksc({
  fileUri: t,
  scmService: e,
  lineRange: n
}) {
  const i = j6v(t, e);
  if (!i) return;
  const {
      slug: r,
      refKey: s,
      relativePath: o
    } = i,
    a = `/${B6v(s)}`,
    l = B6v(`/${o}`);
  let c = "";
  return n && (c = `#L${n.startLine}`, n.startLine !== n.endLine && (c += `-L${n.endLine}`)), `${H6v}/${r.owner}/${r.repo}/blob${a}${l}${c}`;
}
var H6v,
  V9i = L({
    "cursorOriginLinks.js"() {
      "use strict";

      E(), Rr(), pHw(), mHw(), H6v = "https://cursor.com/codebase";
    }
  }),
  wsc = L({
    "remote_agent_host_presence_connect.js"() {
      "use strict";

      E(), Iwg();
    }
  });
function Csc(t) {
  return `${QDs}.${t}`;
}
function Tsc(t, e) {
  if (e === void 0) return !1;
  const n = t.getBoolean(Csc(e), -1);
  return n !== void 0 ? n : t.getBoolean(QDs, -1) !== !0 ? !1 : (XDs(t, e, !0), t.remove(QDs, -1), !0);
}
function W6v(t, e) {
  return Tsc(t, e), t.getBoolean(Csc(e), -1) !== void 0;
}
function XDs(t, e, n) {
  t.store(Csc(e), n, -1, 1);
}
function Esc(t) {
  return `remoteAgentHost.keyRefused.${t}`;
}
function G6v(t, e) {
  return e === void 0 ? !1 : t.getBoolean(Esc(e), -1, !1);
}
function q6v(t, e, n) {
  if (n) {
    t.store(Esc(e), !0, -1, 1);
    return;
  }
  t.remove(Esc(e), -1);
}
function Isc(t) {
  return `remoteAgentHost.displayName.${t}`;
}
function gHw(t, e) {
  return e === void 0 ? "" : t.get(Isc(e), -1) ?? "";
}
function vHw(t, e, n) {
  if (n === "") {
    t.remove(Isc(e), -1);
    return;
  }
  t.store(Isc(e), n, -1, 1);
}
var QDs,
  z6v,
  vC,
  K9i = L({
    "remoteAgentHostEnrollmentSync.js"() {
      "use strict";

      E(), bi(), qt(), Ve(), QDs = "remoteAgentHost.enrolled", z6v = class {
        constructor() {
          this._onDidChange = new Ze(), this.onDidChange = this._onDidChange.event, this._onDidChangePending = new Ze(), this.onDidChangePending = this._onDidChangePending.event, this._onDidChangeConnectionState = new Ze(), this.onDidChangeConnectionState = this._onDidChangeConnectionState.event, this._onDidChangeDisplayName = new Ze(), this.onDidChangeDisplayName = this._onDidChangeDisplayName.event, this._onDidChangeKeyRefused = new Ze(), this.onDidChangeKeyRefused = this._onDidChangeKeyRefused.event, this._enrolled = !1, this._pending = !1, this._connectionState = "disconnected", this._displayName = "", this._keyRefused = !1;
        }
        get enrolled() {
          return this._enrolled;
        }
        get keyRefused() {
          return this._keyRefused;
        }
        setKeyRefused(t) {
          this._keyRefused !== t && (this._keyRefused = t, this._onDidChangeKeyRefused.fire(t));
        }
        get displayName() {
          return this._displayName;
        }
        setDisplayName(t) {
          this._displayName !== t && (this._displayName = t, this._onDidChangeDisplayName.fire(t));
        }
        get pending() {
          return this._pending;
        }
        get connectionState() {
          return this._connectionState;
        }
        setConnectionState(t) {
          this._connectionState !== t && (this._connectionState = t, this._onDidChangeConnectionState.fire(t));
        }
        set(t) {
          this._enrolled !== t && (this._enrolled = t, this._onDidChange.fire(t));
        }
        setRequestHandler(t) {
          return this._requestHandler = t, On(() => {
            this._requestHandler === t && (this._requestHandler = void 0);
          });
        }
        async requestEnabled(t, e = "user") {
          const n = this._requestHandler;
          if (n === void 0) return !1;
          if (this._pending) return this._enrolled;
          this._setPending(!0);
          try {
            return await n(t, e);
          } catch (i) {
            return Sr(i), this._enrolled;
          } finally {
            this._setPending(!1);
          }
        }
        _setPending(t) {
          this._pending = t, this._onDidChangePending.fire(t);
        }
      }, vC = new z6v();
    }
  });
function _Hw(t) {
  return Ts.from(t).code === tr.NotFound;
}
function X6n(t) {
  return t?.available === !0;
}
function V6v(t) {
  return X6n(t) && t.enabled === !0;
}
var Q6n,
  K6v,
  Y6v,
  X6v,
  ZDs,
  JDs,
  e3s = L({
    "remoteControlV2SettingsService.js"() {
      "use strict";

      E(), wsc(), Xn(), Kg(), qt(), Gd(), Ve(), K9i(), Un(), kt(), Xi(), cC(), Rs(), Jy(), Q6n = 1e4, K6v = 5e3, Y6v = 3, X6v = 3e3, ZDs = gl("remoteControlV2SettingsService"), JDs = class extends at {
        constructor(t, e, n, i) {
          super(), this.auth = e, this.logService = i, this._onDidChange = this._register(new Ze()), this.onDidChange = this._onDidChange.event, this._state = {
            status: "loading",
            pending: !1
          }, this._session = new AbortController(), this._requested = !1, this._failedReadRetries = 0, this._failedSaveReread = this._register(new ei()), this._failedReadRetry = this._register(new ei()), this._policyChangedWhilePending = !1, this._client = this._register(t.createInstance(gb, {
            service: nNi
          }));
          const r = () => this._resetScope();
          this.auth.addLoginChangedListener(r), this._register(On(() => this.auth.removeLoginChangedListener(r))), this._register(this.auth.onDidChangeTeamIds(r)), this._register(this.auth.onDidChangeActiveTeamId(r));
          const s = n.getCached().remoteControlV2Policy;
          X6n(s) && (this._acknowledgePolicy(s), this._state = {
            ...this._state,
            policy: s
          }), this._register(n.onDidChange(o => {
            if (this._requested) {
              const a = o.remoteControlV2Policy;
              X6n(a) && (this._acknowledgePolicy(a), this._state.pending && (this._policyAppliedWhilePending = a), this._setState({
                ...this._state,
                policy: a
              })), this._policyChangedWhilePending = this._state.pending, this.refresh();
            }
          })), this._register(On(() => {
            this._session.abort(), this._invalidateRead();
          }));
        }
        getState() {
          return this._state;
        }
        async ensureLoaded() {
          if (this._requested = !0, this._readPromise !== void 0) return this._readPromise;
          this._state.status === "ready" && this._state.stale !== !0 || (await this.refresh());
        }
        async refresh() {
          if (this._requested = !0, this._failedSaveReread.clear(), this._failedReadRetry.clear(), this._session.signal.aborted || this._state.pending) return;
          this._invalidateRead();
          const t = this._scope();
          if (t.authId === void 0) {
            this._setState({
              status: "unavailable",
              pending: !1
            });
            return;
          }
          const e = new AbortController();
          this._readAbort = e, this._state.status !== "ready" && this._setState({
            ...this._state,
            status: "loading",
            error: void 0
          }), this._readPromise = this._fetch(t, e), await this._readPromise;
        }
        async setAutomaticRegistrationEnabled(t) {
          await this._write({
            automaticRegistrationEnabled: t
          });
        }
        getAutomaticEnrollmentAllowed(t, e) {
          const {
            status: n,
            pending: i,
            error: r,
            settings: s,
            policy: o
          } = this._state;
          return n === "ready" && !i && r === void 0 && this._acknowledged !== void 0 && this._isCurrent(this._acknowledged.scope) && t && e && o?.available === !0 && o.enabled === !0 && o.automaticRegistrationEnabled === !0 && o.automaticRegistrationReleased === !0 && s?.automaticRegistrationEnabled === !0;
        }
        async revokeAllSharedTargets() {
          const t = this._scope();
          if (t.authId === void 0) return 0;
          let e = (await this._revokeThisComputer(t)) ? 1 : 0;
          this._requireCurrent(t);
          const n = [];
          let i = "";
          do {
            const r = await aV(async s => {
              const o = await this._client.get();
              return s.throwIfAborted(), o.listSharedTargets({
                pageToken: i
              }, {
                signal: s
              });
            }, {
              signal: t.session.signal,
              timeoutMs: Q6n
            });
            this._requireCurrent(t);
            for (const s of r.targets) try {
              await aV(async o => {
                const a = await this._client.get();
                return o.throwIfAborted(), a.revokeSharedTarget({
                  targetId: s.targetId,
                  expectedEnrollmentGeneration: s.enrollmentGeneration
                }, {
                  signal: o
                });
              }, {
                signal: t.session.signal,
                timeoutMs: Q6n
              }), e += 1;
            } catch (o) {
              if (_Hw(o)) {
                e += 1;
                continue;
              }
              n.push(o);
            }
            i = r.nextPageToken;
          } while (i !== "");
          if (this._requireCurrent(t), (await this._revokeThisComputer(t)) && (e += 1), n.length > 0) throw this.logService.warn(`[RemoteControlV2Settings] ${n.length} computer(s) could not be unregistered`), n[0];
          return e;
        }
        async _revokeThisComputer(t) {
          return !vC.enrolled && !vC.pending ? !1 : aV(async e => (vC.pending && (await new Promise((n, i) => {
            const r = vC.onDidChangePending(o => {
                o || (r.dispose(), e.removeEventListener("abort", s), n());
              }),
              s = () => {
                r.dispose(), i(e.reason);
              };
            e.addEventListener("abort", s, {
              once: !0
            });
          })), e.throwIfAborted(), !this._isCurrent(t) || !vC.enrolled ? !1 : (await vC.requestEnabled(!1), !vC.enrolled)), {
            signal: t.session.signal,
            timeoutMs: Q6n
          });
        }
        _requireCurrent(t) {
          if (!this._isCurrent(t)) throw new Error("Remote Control account changed while unregistering computers");
        }
        async _fetch(t, e) {
          try {
            const n = await aV(async i => {
              const r = await this._client.get();
              return i.throwIfAborted(), r.getRemoteControlV2UserSettings({}, {
                signal: i
              });
            }, {
              signal: AbortSignal.any([t.session.signal, e.signal]),
              timeoutMs: Q6n
            });
            if (!this._isCurrent(t) || e.signal.aborted) return;
            this._publish(t, n, this._state.settings);
          } catch {
            if (this._isCurrent(t) && !e.signal.aborted && (this.logService.warn("[RemoteControlV2Settings] Failed to read user settings"), this._setState(this._state.status === "ready" ? {
              ...this._state,
              stale: !0
            } : {
              status: "unavailable",
              settings: this._state.settings,
              policy: this._state.policy,
              pending: !1,
              error: "Could not load Remote Control settings"
            }), (this._state.status !== "ready" || !X6n(this._state.policy)) && this._failedReadRetries < Y6v)) {
              const i = K6v * 2 ** this._failedReadRetries;
              this._failedReadRetries += 1, this._failedReadRetry.value = $l(() => void this.refresh(), i);
            }
          } finally {
            this._readAbort === e && (this._readPromise = void 0);
          }
        }
        _publish(t, e, n) {
          const {
              settings: i,
              policy: r
            } = e,
            s = i?.automaticRegistrationEnabled !== void 0;
          if (s && X6n(r)) {
            const o = {
              status: "ready",
              settings: i,
              policy: r,
              pending: !1
            };
            this._acknowledged = {
              scope: t,
              snapshot: o
            }, this._failedReadRetries = 0, this._setState(o);
            return;
          }
          this._setState(this._state.status === "ready" ? {
            ...this._state,
            settings: n,
            pending: !1,
            stale: !0
          } : {
            status: "unavailable",
            settings: s ? i : n,
            policy: this._state.policy,
            pending: !1
          });
        }
        _acknowledgePolicy(t) {
          this._acknowledged = this._acknowledged !== void 0 ? {
            ...this._acknowledged,
            snapshot: {
              ...this._acknowledged.snapshot,
              policy: t
            }
          } : {
            scope: this._scope(),
            snapshot: {
              status: "loading",
              pending: !1,
              policy: t
            }
          };
        }
        async _write(t) {
          const e = this._state,
            n = this._scope();
          if (!(!(n.authId !== void 0 && !e.pending && e.policy?.available === !0 && e.policy.enabled === !0 && e.policy.automaticRegistrationEnabled === !0) || !this._isCurrent(n))) {
            this._invalidateRead(), this._failedSaveReread.clear(), this._setState({
              ...e,
              settings: {
                ...e.settings,
                ...t
              },
              pending: !0,
              error: void 0
            });
            try {
              const r = await aV(async o => {
                const a = await this._client.get();
                return o.throwIfAborted(), a.updateRemoteControlV2UserSettings({
                  settings: t
                }, {
                  signal: o
                });
              }, {
                signal: n.session.signal,
                timeoutMs: Q6n
              });
              if (!this._isCurrent(n)) return;
              const s = this._policyAppliedWhilePending;
              this._publish(n, s === void 0 ? r : {
                ...r,
                policy: s
              }, e.settings);
            } catch {
              this._isCurrent(n) && (this.logService.warn("[RemoteControlV2Settings] Failed to save user settings"), this._setState({
                ...this._state,
                settings: e.settings,
                status: e.status,
                pending: !1,
                error: "Could not save Remote Control settings",
                stale: !0
              }), this._failedSaveReread.value = $l(() => void this.refresh(), X6v));
            }
            this._policyAppliedWhilePending = void 0, this._policyChangedWhilePending && this._isCurrent(n) && (this._policyChangedWhilePending = !1, this.refresh());
          }
        }
        _scope() {
          return {
            session: this._session,
            authId: this.auth.getCurrentAuthId(),
            teamId: this.auth.getTeamId()
          };
        }
        _isCurrent(t) {
          return !t.session.signal.aborted && t.session === this._session && t.authId === this.auth.getCurrentAuthId() && t.teamId === this.auth.getTeamId();
        }
        _resetScope() {
          const t = this.auth.getCurrentAuthId(),
            e = t !== void 0 && this._acknowledged?.scope.authId === t ? this._acknowledged : void 0,
            n = e !== void 0 && e.scope.teamId !== this.auth.getTeamId();
          if (this._session.abort(), this._session = new AbortController(), this._invalidateRead(), this._failedReadRetries = 0, this._failedReadRetry.clear(), this._policyAppliedWhilePending = void 0, e !== void 0) {
            const i = n ? {
              ...e.snapshot,
              policy: void 0,
              stale: !0
            } : {
              ...e.snapshot,
              stale: !0
            };
            this._acknowledged = {
              scope: this._scope(),
              snapshot: i
            }, this._setState(i);
          } else this._acknowledged = void 0, this._setState({
            status: "loading",
            pending: !1
          });
          this._requested && this.refresh();
        }
        _invalidateRead() {
          this._readAbort?.abort(), this._readAbort = void 0, this._readPromise = void 0;
        }
        _setState(t) {
          this._state = t, this._onDidChange.fire(t);
        }
      }, JDs = Ae([F(0, _n), F(1, ts), F(2, fb), F(3, Ni)], JDs), Cn(ZDs, JDs, 1, 1);
    }
  });
function bHw(t) {
  const e = [],
    n = new Map();
  for (const i of t) {
    const r = i.composerId.trim() || "unknown",
      s = n.get(r);
    if (s === void 0) {
      n.set(r, e.length), e.push({
        composerId: r,
        chatTitle: i.chatTitle,
        terminals: [i]
      });
      continue;
    }
    const o = e[s];
    e[s] = {
      ...o,
      terminals: [...o.terminals, i]
    };
  }
  return e;
}
function Q6v(t) {
  const e = new Map();
  for (const s of t) e.set(s.id, s);
  const n = new Map(),
    i = [];
  for (const s of t) {
    const o = s.parentId?.trim();
    if (o && o !== s.id && e.has(o)) {
      const a = n.get(o);
      a ? a.push(s) : n.set(o, [s]);
      continue;
    }
    i.push(s);
  }
  const r = s => ({
    ...s,
    children: (n.get(s.id) ?? []).map(r)
  });
  return i.map(r);
}
function yHw(t, e, n) {
  const i = new Map(e.map(o => [o.id, o]));
  let r = t;
  const s = new Set();
  for (; r !== void 0 && !s.has(r);) {
    if (s.add(r), n(r)) return r;
    const o = i.get(r)?.parentId?.trim();
    r = o && o !== r ? o : void 0;
  }
}
function xsc(t) {
  return t === 1 ? {
    title: D(4024, null),
    detail: D(4025, null)
  } : {
    title: D(4026, null, t),
    detail: D(4027, null)
  };
}
function SHw(t, e) {
  return e ? D(t === 1 ? 4028 : 4029, null) : xsc(t).detail;
}
function kHw(t) {
  return D(t === 1 ? 4030 : 4031, null);
}
function Z6v(t, {
  autoContinueEnabled: e
}) {
  if (e) switch (t) {
    case "close":
      return {
        label: D(4032, null),
        destructive: !1
      };
    case "quit":
      return {
        label: D(4033, null),
        destructive: !1
      };
    case "reload":
      return {
        label: D(4034, null),
        destructive: !1
      };
    case "load":
      return {
        label: D(4035, null),
        destructive: !1
      };
  }
  switch (t) {
    case "close":
      return {
        label: D(4036, null),
        destructive: !0
      };
    case "quit":
      return {
        label: D(4037, null),
        destructive: !0
      };
    case "reload":
      return {
        label: D(4038, null),
        destructive: !0
      };
    case "load":
      return {
        label: D(4039, null),
        destructive: !0
      };
  }
}
function J6v() {
  return {
    title: D(4040, null),
    detail: D(4041, null),
    confirmLabel: D(4042, null)
  };
}
function wHw(t) {
  const e = [];
  for (const n of t.getLoadedComposers()) {
    const i = t.getHandleIfLoaded(n);
    if (!i) continue;
    const r = t.getComposerData(i);
    if (r?.status === "generating") {
      const s = r.isBestOfNSubcomposer ? void 0 : r.subagentInfo?.parentComposerId?.trim();
      e.push({
        id: n,
        title: t.getComposerTitle(n),
        ...(s ? {
          parentId: s
        } : {})
      });
    }
  }
  return e;
}
function CHw(t) {
  const e = [];
  for (const n of t.agents.value) {
    if (n.isArchived.value || n.status.value !== "in_progress") continue;
    const i = n.subagentParentId?.trim();
    e.push({
      id: n.id,
      title: n.name.value,
      ...(i && i !== n.id ? {
        parentId: i
      } : {})
    });
  }
  return e;
}
function THw(t, e) {
  const n = [];
  for (const i of t.backgroundWorkItems.value) {
    if (i.kind !== "subagent") continue;
    const r = i.subagentComposerId ?? i.id,
      s = i.composerId?.trim();
    n.push({
      id: r,
      title: e.getComposerTitle(r),
      ...(s && s !== r ? {
        parentId: s
      } : {})
    });
  }
  return n;
}
function EHw(t, e, n) {
  if (e) return e.source === "local";
  if (wc(t)) return !1;
  const i = n.getHandleIfLoaded(t),
    r = i ? n.getComposerData(i) : void 0;
  return !r || !mG(r) && !r.pendingBackgroundAgent;
}