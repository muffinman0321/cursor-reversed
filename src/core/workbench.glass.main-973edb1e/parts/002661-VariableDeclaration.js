var TSv,
  $ye,
  ESv,
  ISv,
  xSv,
  ASv,
  RSv,
  PSv,
  MSv,
  DSv,
  NSv,
  LSv,
  OSv,
  FSv,
  BSv,
  USv,
  jSv,
  FQl,
  cEw = L({
    "ComposerPane.js"() {
      "use strict";

      E(), ut(), ut(), ut(), ut(), ut(), ut(), ut(), ut(), ut(), ut(), _i(), D1(), D0(), Hu(), qn(), CR(), Ve(), bLl(), _20(), ba(), g_(), L2(), QIt(), TQt(), Vo(), I20(), hXt(), jDi(), XMi(), Vg(), Bie(), Bg(), BNi(), gme(), hPg(), P20(), ZEt(), mPg(), jTe(), B20(), aOl(), hP0(), v4l(), BF0(), e7(), tut(), UF0(), jF0(), j40(), f8g(), mCw(), fCw(), og(), Lu(), vs(), ECw(), PCw(), LCw(), rTw(), d3n(), Mu(), Ri(), Sn(), ta(), RC(), Ble(), Xk(), uAn(), tat(), fT(), yR(), m3n(), c5(), tDe(), _Tw(), _L(), j4(), zbe(), C3n(), UOl(), W1(), BF(), nye(), F4(), $1v(), CXt(), yTw(), M3g(), K1v(), Pie(), tSv(), _3n(), jTw(), vLl(), WTw(), VBg(), qTw(), KTw(), XTw(), rEw(), TSv = Ct("<div><span>Chat could not be loaded</span><span>The chat data may have been deleted or is unavailable"), $ye = Ct("<div>"), ESv = Ct("<div class=inline-agent-tabs-container>"), ISv = Ct("<div class=composer-sticky-title><div class=composer-sticky-title__text></div><div class=composer-sticky-title__actions>"), xSv = Ct("<div><div>Composer</div><div>"), ASv = Ct("<div><div>"), RSv = Ct("<div class=inline-agent-tabs-empty-chat-container>"), PSv = Ct('<div class=composer-cloud-transfer-card><span class="composer-cloud-transfer-icon codicon codicon-cloud"></span><div class=composer-cloud-transfer-content><div class=composer-cloud-transfer-title></div><div class=composer-cloud-transfer-subtitle></div></div><div class=composer-cloud-transfer-actions><button type=button class=composer-cloud-transfer-dismiss>Dismiss</button><button type=button class=composer-cloud-transfer-primary>Move'), MSv = Ct("<div class=composer-cloud-transfer-git-selectors>"), DSv = Ct("<div class=composer-cloud-transfer-status><div class=composer-cloud-transfer-status-spinner></div><span>Waiting for a safe stopping point before transferring\u2026"), NSv = Ct("<div class=composer-cloud-transfer-error>"), LSv = Ct('<div class=composer-cloud-transfer-card-expanded><div class=composer-cloud-transfer-expanded-header><div class=composer-cloud-transfer-expanded-title><span class="composer-cloud-transfer-icon codicon codicon-cloud"></span><span class=composer-cloud-transfer-title>Move to Cloud</span></div><button type=button class=composer-cloud-transfer-dismiss>Cancel</button></div><div class=composer-cloud-transfer-subtitle>Select the branch to continue from, then confirm to transfer this agent to the cloud.</div><div class=composer-cloud-transfer-expanded-actions><button type=button class=composer-cloud-transfer-primary>'), OSv = Ct("<div class=composer-cloud-transfer-wrapper>"), FSv = Ct("<span>Click to run Agent Review"), BSv = Ct("<div tabindex=0>"), USv = Ct('<div class=fade-in-fast><div class=fade-in-fast><span class="text-foreground opacity-40 text-[11px] text-nowrap truncate">Start a new chat for better results.'), jSv = "border-color 50ms ease-in-out", FQl = ".aislash-editor-input";
    }
  });
function uEw() {
  var t = typeof SuppressedError == "function" ? SuppressedError : function (r, s) {
      var o = Error();
      return o.name = "SuppressedError", o.error = r, o.suppressed = s, o;
    },
    e = {},
    n = [];
  function i(r, s) {
    if (s != null) {
      if (Object(s) !== s) throw new TypeError("using declarations can only be used with objects, functions, null, or undefined.");
      if (r) var o = s[Symbol.asyncDispose || Symbol.for("Symbol.asyncDispose")];
      if (o === void 0 && (o = s[Symbol.dispose || Symbol.for("Symbol.dispose")], r)) var a = o;
      if (typeof o != "function") throw new TypeError("Object is not disposable.");
      a && (o = function () {
        try {
          a.call(s);
        } catch (l) {
          return Promise.reject(l);
        }
      }), n.push({
        v: s,
        d: o,
        a: r
      });
    } else r && n.push({
      d: s,
      a: r
    });
    return s;
  }
  return {
    e,
    u: i.bind(null, !1),
    a: i.bind(null, !0),
    d: function () {
      var r,
        s = this.e,
        o = 0;
      function a() {
        for (; r = n.pop();) try {
          if (!r.a && o === 1) return o = 0, n.push(r), Promise.resolve().then(a);
          if (r.d) {
            var c = r.d.call(r.v);
            if (r.a) return o |= 2, Promise.resolve(c).then(a, l);
          } else o |= 1;
        } catch (u) {
          return l(u);
        }
        if (o === 1) return s !== e ? Promise.reject(s) : Promise.resolve();
        if (s !== e) throw s;
      }
      function l(c) {
        return s = s !== e ? new t(c, s) : c, a();
      }
      return a();
    }
  };
}
var BQl,
  $Sv = L({
    "renderComposerPane.js"() {
      "use strict";

      E(), ut(), _i(), g_(), nx(), vLl(), cEw(), BQl = (t, e, n, i) => mC(() => {
        try {
          var r = uEw();
          const s = r.u(fA("renderComposerPane")),
            o = as(),
            [a, l] = Yt(!1);
          tu(() => {
            if (o.composerEventService.isComposerServiceInitialized()) l(!0);else {
              const d = o.composerEventService.onDidComposerServiceFinishInitializing(() => {
                l(!0), d.dispose();
              });
            }
          });
          const c = ws(() => o.composerDataService.allComposersData.allComposers.find(u => u.composerId === i));
          return Ie(Bt, {
            get when() {
              return a();
            },
            get fallback() {
              return Ie(dks, {});
            },
            children: u => Ie(aEw, {
              location: n,
              composerId: i,
              composerHeader: c
            })
          });
        } catch (s) {
          r.e = s;
        } finally {
          r.d();
        }
      }, t, e);
    }
  });
function dEw(t) {
  return UFi.has(t);
}
function hEw(t, e) {
  const n = UFi.has(t);
  return e ? n ? !1 : (UFi.add(t), !0) : n ? (UFi.delete(t), !0) : !1;
}