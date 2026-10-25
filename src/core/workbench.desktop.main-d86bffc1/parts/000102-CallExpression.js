I(), br(), Tm(), ii(), Ct(), we(), LCe(), Ls(), aN(), Qt(), Xrs(), ya(), rr(), vf(), gwi(), El(), VT(), Ab(), IWg(), xWg(), pyn(), ozc(), MWg(), bzc(), Oas(), Rzc(), Y9e(), sGg(), Xas(), yft(), nt(), zP(), zy(), lse(), Gl(), wi(), Vyn = 0, kKc = 999, wKc = 1e4, CKc = class {
        constructor(e) {
          this._source = e, this._eos = !1;
        }
        read() {
          if (this._eos) return null;
          const e = [];
          let t = 0,
            n = 0;
          do {
            const i = this._source.read();
            if (i === null) return this._eos = !0, t === 0 ? null : e.join("");
            if (i.length > 0 && (e[t++] = i, n += i.length), n >= 64 * 1024) return e.join("");
          } while (!0);
        }
      }, qBt = () => {
        throw new Error("Invalid change accessor");
      }