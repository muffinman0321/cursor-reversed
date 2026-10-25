E(), _a(), kt(), ym(), Hl(), FHe(), Ve(), Da(), Un(), jc(), wr(), Sn(), ju(), Su(), Vg(), PW(), yy(), Ja(), FB(), LC(), Yi(), og(), Lu(), g_(), Zw(), _i(), Kg(), Tci(), hu(), yD(), cd(), ds(), Yy(), iS(), Hwl(), jEt(), jss(), cPn(), C2(), Bg(), Lzt(), rp(), hr(), ta(), axn(), Gd(), eTe(), Tie(), Fze(), ME(), bs(), Rs(), yR(), C2i(), RYt(), tRg(), BB(), vTt(), Wze(), ZEt(), t7(), cI(), rNl = (t, e) => (e = Symbol[t]) ? e : Symbol.for("Symbol." + t), sNl = t => {
        throw TypeError(t);
      }, n9 = (t, e) => (n, i) => e(n, i, t), JVe = (t, e, n) => {
        if (e != null) {
          typeof e != "object" && typeof e != "function" && sNl("Object expected");
          var i, r;
          n && (i = e[rNl("asyncDispose")]), i === void 0 && (i = e[rNl("dispose")], n && (r = i)), typeof i != "function" && sNl("Object not disposable"), r && (i = function () {
            try {
              r.call(this);
            } catch (s) {
              return Promise.reject(s);
            }
          }), t.push([n, i, e]);
        } else n && t.push([n]);
        return e;
      }, eKe = (t, e, n) => {
        var i = typeof SuppressedError == "function" ? SuppressedError : function (o, a, l, c) {
            return c = Error(l), c.name = "SuppressedError", c.error = o, c.suppressed = a, c;
          },
          r = o => e = n ? new i(o, e, "An error was suppressed during disposal") : (n = !0, o),
          s = o => {
            for (; o = t.pop();) try {
              var a = o[1] && o[1].call(o[2]);
              if (o[0]) return Promise.resolve(a).then(s, l => (r(l), s()));
            } catch (l) {
              r(l);
            }
            if (n) throw e;
          };
        return s();
      }, pRg = 5, aNi = 2, mRg = 12, fRg = Qn("composerPlanService"), oNl = new Set(), gRg = 20, vRg = new Map([["grok-voice", ["grok voice", "voice agent", "voice assistant", "voice mode", "text to speech", "text-to-speech", "speech to text", "speech-to-text", "speech to speech", "speech-to-speech", "read aloud", "transcription", "transcribe", "dictation", "voice", "tts", "stt", "sts"]]]), aNl = new WeakMap(), _Rg = new Set(), lNl = new WeakMap()