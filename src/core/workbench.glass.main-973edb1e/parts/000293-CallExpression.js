E(), ho(), pb(), bi(), qt(), Ve(), FOe(), Da(), Sz(), Sn(), lKo(), qc(), Js(), wy(), Gxr(), Vp(), vD(), Jw(), Gd1(), qd1(), pAr(), bnh(), Kd1(), ah1(), fXo(), Hnh(), m1t(), wh1(), AXo(), Q7t(), kt(), rB(), D1(), d0e(), Ep(), ds(), Pli = 0, _ih = 999, bih = 1e4, yih = class {
        constructor(t) {
          this._source = t, this._eos = !1;
        }
        read() {
          if (this._eos) return null;
          const t = [];
          let e = 0,
            n = 0;
          do {
            const i = this._source.read();
            if (i === null) return this._eos = !0, e === 0 ? null : t.join("");
            if (i.length > 0 && (t[e++] = i, n += i.length), n >= 64 * 1024) return t.join("");
          } while (!0);
        }
      }, L_n = () => {
        throw new Error("Invalid change accessor");
      }