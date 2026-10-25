var Yc = K(mr => {
  "use strict";

  Object.defineProperty(mr, "__esModule", {
    value: !0
  });
  mr.CUR = void 0;
  var ry = Uo(),
    iy = 2;
  mr.CUR = {
    validate(e) {
      let t = e.readUInt16LE(0),
        n = e.readUInt16LE(4);
      return t !== 0 || n === 0 ? !1 : e.readUInt16LE(2) === iy;
    },
    calculate(e) {
      return ry.ICO.calculate(e);
    }
  };
});
var Zc = K(gr => {
  "use strict";

  Object.defineProperty(gr, "__esModule", {
    value: !0
  });
  gr.DDS = void 0;
  gr.DDS = {
    validate(e) {
      return e.readUInt32LE(0) === 542327876;
    },
    calculate(e) {
      return {
        height: e.readUInt32LE(12),
        width: e.readUInt32LE(16)
      };
    }
  };
});
var Kc = K(br => {
  "use strict";

  Object.defineProperty(br, "__esModule", {
    value: !0
  });
  br.GIF = void 0;
  var oy = /^GIF8[79]a/;
  br.GIF = {
    validate(e) {
      let t = e.toString("ascii", 0, 6);
      return oy.test(t);
    },
    calculate(e) {
      return {
        height: e.readUInt16LE(8),
        width: e.readUInt16LE(6)
      };
    }
  };
});
var nf = K(vr => {
  "use strict";

  Object.defineProperty(vr, "__esModule", {
    value: !0
  });
  vr.ICNS = void 0;
  var sy = 8,
    ay = 4,
    ly = 4,
    uy = {
      ICON: 32,
      "ICN#": 32,
      "icm#": 16,
      icm4: 16,
      icm8: 16,
      "ics#": 16,
      ics4: 16,
      ics8: 16,
      is32: 16,
      s8mk: 16,
      icp4: 16,
      icl4: 32,
      icl8: 32,
      il32: 32,
      l8mk: 32,
      icp5: 32,
      ic11: 32,
      ich4: 48,
      ich8: 48,
      ih32: 48,
      h8mk: 48,
      icp6: 64,
      ic12: 32,
      it32: 128,
      t8mk: 128,
      ic07: 128,
      ic08: 256,
      ic13: 256,
      ic09: 512,
      ic14: 512,
      ic10: 1024
    };
  function ef(e, t) {
    let n = t + ly;
    return [e.toString("ascii", t, n), e.readUInt32BE(n)];
  }
  function tf(e) {
    let t = uy[e];
    return {
      width: t,
      height: t,
      type: e
    };
  }
  vr.ICNS = {
    validate(e) {
      return e.toString("ascii", 0, 4) === "icns";
    },
    calculate(e) {
      let t = e.length,
        n = e.readUInt32BE(ay),
        r = sy,
        i = ef(e, r),
        o = tf(i[0]);
      if (r += i[1], r === n) return o;
      let s = {
        height: o.height,
        images: [o],
        width: o.width
      };
      for (; r < n && r < t;) i = ef(e, r), o = tf(i[0]), r += i[1], s.images.push(o);
      return s;
    }
  };
});
var rf = K(yr => {
  "use strict";

  Object.defineProperty(yr, "__esModule", {
    value: !0
  });
  yr.J2C = void 0;
  yr.J2C = {
    validate(e) {
      return e.toString("hex", 0, 4) === "ff4fff51";
    },
    calculate(e) {
      return {
        height: e.readUInt32BE(12),
        width: e.readUInt32BE(8)
      };
    }
  };
});
var sf = K(wr => {
  "use strict";

  Object.defineProperty(wr, "__esModule", {
    value: !0
  });
  wr.JP2 = void 0;
  var xr = {
      ftyp: "66747970",
      ihdr: "69686472",
      jp2h: "6a703268",
      jp__: "6a502020",
      rreq: "72726571",
      xml_: "786d6c20"
    },
    cy = e => {
      let t = e.readUInt8(0),
        n = 1 + 2 * t,
        i = e.readUInt16BE(n) * (2 + t);
      n = n + 2 + i;
      let s = e.readUInt16BE(n) * (16 + t);
      return n + 2 + s;
    },
    of = e => ({
      height: e.readUInt32BE(4),
      width: e.readUInt32BE(8)
    });
  wr.JP2 = {
    validate(e) {
      let t = e.toString("hex", 4, 8),
        n = e.readUInt32BE(0);
      if (t !== xr.jp__ || n < 1) return !1;
      let r = n + 4,
        i = e.readUInt32BE(n);
      return e.slice(r, r + i).toString("hex", 0, 4) === xr.ftyp;
    },
    calculate(e) {
      let t = e.readUInt32BE(0),
        n = e.readUInt16BE(t + 2),
        r = t + 4 + n;
      switch (e.toString("hex", r, r + 4)) {
        case xr.rreq:
          return r = r + 4 + 4 + cy(e.slice(r + 4)), of(e.slice(r + 8, r + 24));
        case xr.jp2h:
          return of(e.slice(r + 8, r + 24));
        default:
          throw new TypeError("Unsupported header found: " + e.toString("ascii", r, r + 4));
      }
    }
  };
});
var Bo = K(kr => {
  "use strict";

  Object.defineProperty(kr, "__esModule", {
    value: !0
  });
  kr.readUInt = void 0;
  function fy(e, t, n, r) {
    n = n || 0;
    let i = r ? "BE" : "LE",
      o = "readUInt" + t + i;
    return e[o].call(e, n);
  }
  kr.readUInt = fy;
});
var lf = K(Sr => {
  "use strict";

  Object.defineProperty(Sr, "__esModule", {
    value: !0
  });
  Sr.JPG = void 0;
  var rn = Bo(),
    dy = "45786966",
    py = 2,
    Mo = 6,
    hy = 2,
    my = "4d4d",
    gy = "4949",
    af = 12,
    by = 2;
  function vy(e) {
    return e.toString("hex", 2, 6) === dy;
  }
  function yy(e, t) {
    return {
      height: e.readUInt16BE(t),
      width: e.readUInt16BE(t + 2)
    };
  }
  function xy(e, t) {
    let r = Mo + 8,
      i = (0, rn.readUInt)(e, 16, r, t);
    for (let o = 0; o < i; o++) {
      let s = r + by + o * af,
        a = s + af;
      if (s > e.length) return;
      let l = e.slice(s, a);
      if ((0, rn.readUInt)(l, 16, 0, t) === 274) return (0, rn.readUInt)(l, 16, 2, t) !== 3 || (0, rn.readUInt)(l, 32, 4, t) !== 1 ? void 0 : (0, rn.readUInt)(l, 16, 8, t);
    }
  }
  function wy(e, t) {
    let n = e.slice(py, t),
      r = n.toString("hex", Mo, Mo + hy),
      i = r === my;
    if (i || r === gy) return xy(n, i);
  }
  function ky(e, t) {
    if (t > e.length) throw new TypeError("Corrupt JPG, exceeded buffer limits");
    if (e[t] !== 255) throw new TypeError("Invalid JPG, marker table corrupted");
  }
  Sr.JPG = {
    validate(e) {
      return e.toString("hex", 0, 2) === "ffd8";
    },
    calculate(e) {
      e = e.slice(4);
      let t, n;
      for (; e.length;) {
        let r = e.readUInt16BE(0);
        if (vy(e) && (t = wy(e, r)), ky(e, r), n = e[r + 1], n === 192 || n === 193 || n === 194) {
          let i = yy(e, r + 5);
          return t ? {
            height: i.height,
            orientation: t,
            width: i.width
          } : i;
        }
        e = e.slice(r + 2);
      }
      throw new TypeError("Invalid JPG, no size found");
    }
  };
});
var uf = K(Er => {
  "use strict";

  Object.defineProperty(Er, "__esModule", {
    value: !0
  });
  Er.KTX = void 0;
  var Sy = "KTX 11";
  Er.KTX = {
    validate(e) {
      return Sy === e.toString("ascii", 1, 7);
    },
    calculate(e) {
      return {
        height: e.readUInt32LE(40),
        width: e.readUInt32LE(36)
      };
    }
  };
});
var ff = K(Tr => {
  "use strict";

  Object.defineProperty(Tr, "__esModule", {
    value: !0
  });
  Tr.PNG = void 0;
  var Ey = `PNG\r

`,
    Ty = "IHDR",
    cf = "CgBI";
  Tr.PNG = {
    validate(e) {
      if (Ey === e.toString("ascii", 1, 8)) {
        let t = e.toString("ascii", 12, 16);
        if (t === cf && (t = e.toString("ascii", 28, 32)), t !== Ty) throw new TypeError("Invalid PNG");
        return !0;
      }
      return !1;
    },
    calculate(e) {
      return e.toString("ascii", 12, 16) === cf ? {
        height: e.readUInt32BE(36),
        width: e.readUInt32BE(32)
      } : {
        height: e.readUInt32BE(20),
        width: e.readUInt32BE(16)
      };
    }
  };
});
var hf = K(Ar => {
  "use strict";

  Object.defineProperty(Ar, "__esModule", {
    value: !0
  });
  Ar.PNM = void 0;
  var pf = {
      P1: "pbm/ascii",
      P2: "pgm/ascii",
      P3: "ppm/ascii",
      P4: "pbm",
      P5: "pgm",
      P6: "ppm",
      P7: "pam",
      PF: "pfm"
    },
    Ay = Object.keys(pf),
    df = {
      default: e => {
        let t = [];
        for (; e.length > 0;) {
          let n = e.shift();
          if (n[0] !== "#") {
            t = n.split(" ");
            break;
          }
        }
        if (t.length === 2) return {
          height: parseInt(t[1], 10),
          width: parseInt(t[0], 10)
        };
        throw new TypeError("Invalid PNM");
      },
      pam: e => {
        let t = {};
        for (; e.length > 0;) {
          let n = e.shift();
          if (n.length > 16 || n.charCodeAt(0) > 128) continue;
          let [r, i] = n.split(" ");
          if (r && i && (t[r.toLowerCase()] = parseInt(i, 10)), t.height && t.width) break;
        }
        if (t.height && t.width) return {
          height: t.height,
          width: t.width
        };
        throw new TypeError("Invalid PAM");
      }
    };
  Ar.PNM = {
    validate(e) {
      let t = e.toString("ascii", 0, 2);
      return Ay.includes(t);
    },
    calculate(e) {
      let t = e.toString("ascii", 0, 2),
        n = pf[t],
        r = e.toString("ascii", 3).split(/[\r\n]+/);
      return (df[n] || df.default)(r);
    }
  };
});
var mf = K(Cr => {
  "use strict";

  Object.defineProperty(Cr, "__esModule", {
    value: !0
  });
  Cr.PSD = void 0;
  Cr.PSD = {
    validate(e) {
      return e.toString("ascii", 0, 4) === "8BPS";
    },
    calculate(e) {
      return {
        height: e.readUInt32BE(14),
        width: e.readUInt32BE(18)
      };
    }
  };
});
var vf = K(Ir => {
  "use strict";

  Object.defineProperty(Ir, "__esModule", {
    value: !0
  });
  Ir.SVG = void 0;
  var gf = /<svg\s([^>"']|"[^"]*"|'[^']*')*>/,
    Nr = {
      height: /\sheight=(['"])([^%]+?)\1/,
      root: gf,
      viewbox: /\sviewBox=(['"])(.+?)\1/i,
      width: /\swidth=(['"])([^%]+?)\1/
    },
    qo = 2.54,
    bf = {
      in: 96,
      cm: 96 / qo,
      em: 16,
      ex: 8,
      m: 96 / qo * 100,
      mm: 96 / qo / 10,
      pc: 96 / 72 / 12,
      pt: 96 / 72,
      px: 1
    },
    Cy = new RegExp(`^([0-9.]+(?:e\\d+)?)(${Object.keys(bf).join("|")})?$`);
  function Pr(e) {
    let t = Cy.exec(e);
    if (t) return Math.round(Number(t[1]) * (bf[t[2]] || 1));
  }
  function Ny(e) {
    let t = e.split(" ");
    return {
      height: Pr(t[3]),
      width: Pr(t[2])
    };
  }
  function Py(e) {
    let t = e.match(Nr.width),
      n = e.match(Nr.height),
      r = e.match(Nr.viewbox);
    return {
      height: n && Pr(n[2]),
      viewbox: r && Ny(r[2]),
      width: t && Pr(t[2])
    };
  }
  function Iy(e) {
    return {
      height: e.height,
      width: e.width
    };
  }
  function Oy(e, t) {
    let n = t.width / t.height;
    return e.width ? {
      height: Math.floor(e.width / n),
      width: e.width
    } : e.height ? {
      height: e.height,
      width: Math.floor(e.height * n)
    } : {
      height: t.height,
      width: t.width
    };
  }
  Ir.SVG = {
    validate(e) {
      let t = String(e);
      return gf.test(t);
    },
    calculate(e) {
      let t = e.toString("utf8").match(Nr.root);
      if (t) {
        let n = Py(t[0]);
        if (n.width && n.height) return Iy(n);
        if (n.viewbox) return Oy(n, n.viewbox);
      }
      throw new TypeError("Invalid SVG");
    }
  };
});
var yf = K(Or => {
  "use strict";

  Object.defineProperty(Or, "__esModule", {
    value: !0
  });
  Or.TGA = void 0;
  Or.TGA = {
    validate(e) {
      return e.readUInt16LE(0) === 0 && e.readUInt16LE(4) === 0;
    },
    calculate(e) {
      return {
        height: e.readUInt16LE(14),
        width: e.readUInt16LE(12)
      };
    }
  };
});
var xf = K(Rr => {
  "use strict";

  Object.defineProperty(Rr, "__esModule", {
    value: !0
  });
  Rr.TIFF = void 0;
  var $r = require("fs"),
    At = Bo();
  function $y(e, t, n) {
    let r = (0, At.readUInt)(e, 32, 4, n),
      i = 1024,
      o = $r.statSync(t).size;
    r + i > o && (i = o - r - 10);
    let s = Buffer.alloc(i),
      a = $r.openSync(t, "r");
    return $r.readSync(a, s, 0, i, r), $r.closeSync(a), s.slice(2);
  }
  function Ry(e, t) {
    let n = (0, At.readUInt)(e, 16, 8, t);
    return ((0, At.readUInt)(e, 16, 10, t) << 16) + n;
  }
  function _y(e) {
    if (e.length > 24) return e.slice(12);
  }
  function Ly(e, t) {
    let n = {},
      r = e;
    for (; r && r.length;) {
      let i = (0, At.readUInt)(r, 16, 0, t),
        o = (0, At.readUInt)(r, 16, 2, t),
        s = (0, At.readUInt)(r, 32, 4, t);
      if (i === 0) break;
      s === 1 && (o === 3 || o === 4) && (n[i] = Ry(r, t)), r = _y(r);
    }
    return n;
  }
  function jy(e) {
    let t = e.toString("ascii", 0, 2);
    if (t === "II") return "LE";
    if (t === "MM") return "BE";
  }
  var Fy = ["49492a00", "4d4d002a"];
  Rr.TIFF = {
    validate(e) {
      return Fy.includes(e.toString("hex", 0, 4));
    },
    calculate(e, t) {
      if (!t) throw new TypeError("Tiff doesn't support buffer");
      let n = jy(e) === "BE",
        r = $y(e, t, n),
        i = Ly(r, n),
        o = i[256],
        s = i[257];
      if (!o || !s) throw new TypeError("Invalid Tiff. Missing tags");
      return {
        height: s,
        width: o
      };
    }
  };
});
var wf = K(_r => {
  "use strict";

  Object.defineProperty(_r, "__esModule", {
    value: !0
  });
  _r.WEBP = void 0;
  function zy(e) {
    return {
      height: 1 + e.readUIntLE(7, 3),
      width: 1 + e.readUIntLE(4, 3)
    };
  }
  function Dy(e) {
    return {
      height: 1 + ((e[4] & 15) << 10 | e[3] << 2 | (e[2] & 192) >> 6),
      width: 1 + ((e[2] & 63) << 8 | e[1])
    };
  }
  function Uy(e) {
    return {
      height: e.readInt16LE(8) & 16383,
      width: e.readInt16LE(6) & 16383
    };
  }
  _r.WEBP = {
    validate(e) {
      let t = e.toString("ascii", 0, 4) === "RIFF",
        n = e.toString("ascii", 8, 12) === "WEBP",
        r = e.toString("ascii", 12, 15) === "VP8";
      return t && n && r;
    },
    calculate(e) {
      let t = e.toString("ascii", 12, 16);
      if (e = e.slice(20, 30), t === "VP8X") {
        let r = e[0],
          i = (r & 192) === 0,
          o = (r & 1) === 0;
        if (i && o) return zy(e);
        throw new TypeError("Invalid WebP");
      }
      if (t === "VP8 " && e[0] !== 47) return Uy(e);
      let n = e.toString("hex", 3, 6);
      if (t === "VP8L" && n !== "9d012a") return Dy(e);
      throw new TypeError("Invalid WebP");
    }
  };
});
var Vo = K(Lr => {
  "use strict";

  Object.defineProperty(Lr, "__esModule", {
    value: !0
  });
  Lr.typeHandlers = void 0;
  var By = Qc(),
    My = Yc(),
    qy = Zc(),
    Vy = Kc(),
    Hy = nf(),
    Wy = Uo(),
    Gy = rf(),
    Qy = sf(),
    Jy = lf(),
    Xy = uf(),
    Yy = ff(),
    Zy = hf(),
    Ky = mf(),
    ex = vf(),
    tx = yf(),
    nx = xf(),
    rx = wf();
  Lr.typeHandlers = {
    bmp: By.BMP,
    cur: My.CUR,
    dds: qy.DDS,
    gif: Vy.GIF,
    icns: Hy.ICNS,
    ico: Wy.ICO,
    j2c: Gy.J2C,
    jp2: Qy.JP2,
    jpg: Jy.JPG,
    ktx: Xy.KTX,
    png: Yy.PNG,
    pnm: Zy.PNM,
    psd: Ky.PSD,
    svg: ex.SVG,
    tga: tx.TGA,
    tiff: nx.TIFF,
    webp: rx.WEBP
  };
});
var Sf = K(jr => {
  "use strict";

  Object.defineProperty(jr, "__esModule", {
    value: !0
  });
  jr.detector = void 0;
  var Ho = Vo(),
    ix = Object.keys(Ho.typeHandlers),
    kf = {
      56: "psd",
      66: "bmp",
      68: "dds",
      71: "gif",
      73: "tiff",
      77: "tiff",
      82: "webp",
      105: "icns",
      137: "png",
      255: "jpg"
    };
  function ox(e) {
    let t = e[0];
    if (t in kf) {
      let r = kf[t];
      if (r && Ho.typeHandlers[r].validate(e)) return r;
    }
    let n = r => Ho.typeHandlers[r].validate(e);
    return ix.find(n);
  }
  jr.detector = ox;
});
var Cf = K((me, Af) => {
  "use strict";

  Object.defineProperty(me, "__esModule", {
    value: !0
  });
  me.types = me.setConcurrency = me.disableTypes = me.disableFS = me.imageSize = void 0;
  var on = require("fs"),
    sx = require("path"),
    ax = Gc(),
    Go = Vo(),
    lx = Sf(),
    Ef = 512 * 1024,
    Tf = new ax.default({
      concurrency: 100,
      autostart: !0
    }),
    Fr = {
      disabledFS: !1,
      disabledTypes: []
    };
  function Wo(e, t) {
    let n = (0, lx.detector)(e);
    if (typeof n < "u") {
      if (Fr.disabledTypes.indexOf(n) > -1) throw new TypeError("disabled file type: " + n);
      if (n in Go.typeHandlers) {
        let r = Go.typeHandlers[n].calculate(e, t);
        if (r !== void 0) return r.type = n, r;
      }
    }
    throw new TypeError("unsupported file type: " + n + " (file: " + t + ")");
  }
  async function ux(e) {
    let t = await on.promises.open(e, "r");
    try {
      let {
        size: n
      } = await t.stat();
      if (n <= 0) throw new Error("Empty file");
      let r = Math.min(n, Ef),
        i = Buffer.alloc(r);
      return await t.read(i, 0, r, 0), i;
    } finally {
      await t.close();
    }
  }
  function cx(e) {
    let t = on.openSync(e, "r");
    try {
      let {
        size: n
      } = on.fstatSync(t);
      if (n <= 0) throw new Error("Empty file");
      let r = Math.min(n, Ef),
        i = Buffer.alloc(r);
      return on.readSync(t, i, 0, r, 0), i;
    } finally {
      on.closeSync(t);
    }
  }
  Af.exports = me = Qo;
  me.default = Qo;
  function Qo(e, t) {
    if (Buffer.isBuffer(e)) return Wo(e);
    if (typeof e != "string" || Fr.disabledFS) throw new TypeError("invalid invocation. input should be a Buffer");
    let n = sx.resolve(e);
    if (typeof t == "function") Tf.push(() => ux(n).then(r => process.nextTick(t, null, Wo(r, n))).catch(t));else {
      let r = cx(n);
      return Wo(r, n);
    }
  }
  me.imageSize = Qo;
  var fx = e => {
    Fr.disabledFS = e;
  };
  me.disableFS = fx;
  var dx = e => {
    Fr.disabledTypes = e;
  };
  me.disableTypes = dx;
  var px = e => {
    Tf.concurrency = e;
  };
  me.setConcurrency = px;
  me.types = Object.keys(Go.typeHandlers);
});
function Yo(e) {
  return e = e.replace(/^file:\/\//, ""), hx.test(e) ? gx(e) : mx(e);
}
function mx(e) {
  return new Promise((t, n) => {
    let r = e.match(/^data:.+?;base64,/);
    if (r) try {
      let i = Buffer.from(e.slice(r[0].length), "base64");
      return t(Jo("", (0, zr.imageSize)(i)));
    } catch (i) {
      return n(i);
    }
    (0, zr.imageSize)(e, (i, o) => {
      i ? n(i) : t(Jo(Xo.basename(e), o));
    });
  });
}
function gx(e) {
  return new Promise((t, n) => {
    let r = new If.URL(e),
      i = r.protocol === "https:" ? Pf.get : Nf.get;
    if (!r.pathname) return n("Given url doesnt have pathname property");
    let o = r.pathname;
    i(r, s => {
      let a = [],
        l = 0,
        u = f => {
          try {
            let y = (0, zr.imageSize)(Buffer.concat(f, l));
            s.removeListener("data", c), s.destroy(), t(Jo(Xo.basename(o), y));
          } catch {}
        },
        c = f => {
          l += f.length, a.push(f), u(a);
        };
      s.on("data", c).on("end", () => u(a)).once("error", f => {
        s.removeListener("data", c), n(f);
      });
    }).once("error", n);
  });
}
function Jo(e, t) {
  let n = e.match(/@(\d+)x\./),
    r = n ? +n[1] : 1;
  if (!(!t || !t.width || !t.height)) return {
    realWidth: t.width,
    realHeight: t.height,
    width: Math.floor(t.width / r),
    height: Math.floor(t.height / r)
  };
}
var Xo,
  Nf,
  Pf,
  If,
  zr,
  hx,
  Of = re(() => {
    "use strict";

    Xo = ee(require("path")), Nf = ee(require("http")), Pf = ee(require("https")), If = require("url"), zr = ee(Cf()), hx = /^https?:/;
  });
function Zo(e, t) {
  return /^\w+:/.test(t) ? Promise.resolve(t) : (t = je.normalize(t), Rf.test(t) ? xx(e, t) : yx(e, t));
}
function yx(e, t) {
  return _f(je.resolve(e, t));
}
function xx(e, t) {
  return new Promise((n, r) => {
    t = t.replace(Rf, "");
    let i = o => {
      _f(je.resolve(o, t)).then(n, () => {
        let s = je.dirname(o);
        if (!s || s === o) return r(`Unable to locate absolute file ${t}`);
        i(s);
      });
    };
    i(e);
  });
}
function _f(e) {
  return new Promise((t, n) => {
    $f.stat(e, (r, i) => {
      if (r) return n(r);
      if (!i.isFile()) return n(new Error(`${e} is not a file`));
      t(e);
    });
  });
}
var je,
  $f,
  bx,
  vx,
  Rf,
  Lf = re(() => {
    "use strict";

    je = ee(require("path")), $f = ee(require("fs")), bx = /^\/+/, vx = /^\\+/, Rf = je.sep === "/" ? bx : vx;
  });
var Uf = {};
Br(Uf, {
  updateImageSize: () => wx
});
function wx() {
  if (!ie() || !Ee.window.activeTextEditor) return;
  let e = Ee.window.activeTextEditor,
    t = Array.from(e.selections).reverse().map(n => {
      let r = n.isReversed ? n.active : n.anchor;
      return se(e.document.languageId) ? Ex(e, r) : kx(e, r);
    });
  return Promise.all(t).then(n => e.edit(r => {
    n.forEach(i => {
      i.forEach(o => {
        r.replace(o.range, o.newText);
      });
    });
  }));
}
function kx(e, t) {
  let n = jf(e, t),
    r = n && Ff(n);
  return r ? Zo(Ko.dirname(e.document.fileName), r).then(Yo).then(i => {
    let o = jf(e, t);
    return o && Ff(o) === r ? Ax(e, o, i.width, i.height) : [];
  }).catch(i => (console.warn("Error while updating image size:", i), [])) : Sx(e, t);
}
function Sx(e, t) {
  return Df(e, t, r => {
    let i = r.document,
      o = H(i, !0),
      s = i.offsetAt(t),
      a = Z(o, s, !0);
    if (a && a.name === "style" && a.open && a.close && a.open.end < s && a.close.start > s) {
      let l = " ".repeat(a.open.end) + i.getText().substring(a.open.end, a.close.start),
        u = Te(l),
        c = Z(u, s, !0);
      return c && c.type === "property" ? c : null;
    }
    return null;
  });
}
function Ex(e, t) {
  return Df(e, t, Tx);
}
function Df(e, t, n) {
  let r = n(e, t),
    i = r && zf(e, r, t);
  return i ? Zo(Ko.dirname(e.document.fileName), i).then(Yo).then(o => {
    let s = n(e, t);
    return o && s && zf(e, s, t) === i ? Cx(e, s, o.width, o.height) : [];
  }).catch(o => (console.warn("Error while updating image size:", o), [])) : Promise.reject(new Error("No valid image source"));
}
function jf(e, t) {
  let n = e.document,
    r = H(n, !0),
    i = n.offsetAt(t),
    o = Z(r, i, !0);
  return o && o.name.toLowerCase() === "img" ? o : null;
}
function Tx(e, t) {
  let n = e.document,
    r = H(n, !0),
    i = n.offsetAt(t),
    o = Z(r, i, !0);
  return o && o.type === "property" ? o : null;
}
function Ff(e) {
  let t = Dr(e, "src");
  if (t) return t.value.value;
}
function zf(e, t, n) {
  if (!t) return;
  let r = Px(e, t, n);
  if (!r) return;
  let i = r.item(0);
  return i && i.type === "string" && (i = i.item(0)), i && i.valueOf();
}
function Ax(e, t, n, r) {
  let i = e.document,
    o = Dr(t, "src");
  if (!o) return [];
  let s = Dr(t, "width"),
    a = Dr(t, "height"),
    l = Nx(e, o),
    u = t.attributes[t.attributes.length - 1].end,
    c = [],
    f = "";
  return s ? c.push(new Ee.TextEdit(J(i, s.value.start, s.value.end), String(n))) : f += ` width=${l}${n}${l}`, a ? c.push(new Ee.TextEdit(J(i, a.value.start, a.value.end), String(r))) : f += ` height=${l}${r}${l}`, f && c.push(new Ee.TextEdit(J(i, u, u), f)), c;
}
function Cx(e, t, n, r) {
  let i = e.document,
    o = t.parent,
    s = Yt(o, "width"),
    a = Yt(o, "height"),
    l = t.separator || ": ",
    u = Ix(e, t),
    c = [];
  t.terminatorToken || c.push(new Ee.TextEdit(J(i, t.end, t.end), ";"));
  let f = "";
  return s ? c.push(new Ee.TextEdit(J(i, s.valueToken.start, s.valueToken.end), `${n}px`)) : f += `${u}width${l}${n}px;`, a ? c.push(new Ee.TextEdit(J(i, a.valueToken.start, a.valueToken.end), `${r}px`)) : f += `${u}height${l}${r}px;`, f && c.push(new Ee.TextEdit(J(i, t.end, t.end), f)), c;
}
function Dr(e, t) {
  return t = t.toLowerCase(), e && e.attributes.find(n => n.name.toString().toLowerCase() === t);
}
function Nx(e, t) {
  let n = t.value ? t.value.end : t.end,
    r = t.end;
  return n === r ? "" : e.document.getText().substring(n, r);
}
function Px(e, t, n) {
  let r = e.document.offsetAt(n);
  for (let i = 0, o = t.parsedValue.length, s; i < o; i++) if (bo(t.parsedValue[i], a => a.type === "url" && a.start <= r && a.end >= r ? (s = a, !1) : !0), s) return s;
}
function Ix(e, t) {
  let n;
  return (n = t.previousSibling || t.parent.contentStartToken) ? e.document.getText().substring(n.end, t.start) : (n = t.nextSibling || t.parent.contentEndToken) ? e.document.getText().substring(t.end, n.start) : "";
}
var Ee,
  Ko,
  Bf = re(() => {
    "use strict";

    Ee = require("vscode"), Ko = ee(require("path"));
    Of();
    le();
    Lf();
    Rt();
    pe();
  });
var $x = {};
Br($x, {
  activate: () => Ox
});
module.exports = ts($x);
var Ur = ee(require("vscode")),
  Mf = require("os");
var q = ee(require("vscode"));
var oe = ee(require("vscode"));
var z = ee(require("vscode"));
le();
pe();
var pv = /[\u00a0]*[\d#\-\*\u2022]+\.?/,
  vo = /^#[\da-fA-F]{0,6}$/;
async function dc(e) {
  if (!ie(!1)) return !1;
  let t = z.window.activeTextEditor,
    n = t.document;
  e = e || {}, e.language || (e.language = n.languageId);
  let r = Kt(e) || "html",
    i = H(n, !0),
    o = Ze(),
    s = Array.from(t.selections).sort((k, w) => k.start.compareTo(w.start)).map(k => {
      let w = k;
      {
        let {
            start: j,
            end: L
          } = w,
          F = n.offsetAt(j),
          x = n.getText(),
          p = ne(x, i, F, !0);
        if (p && go(p, F)) {
          j = n.positionAt(p.start);
          let h = n.positionAt(p.end);
          L = h.isAfter(L) ? h : L;
        }
        let T = n.offsetAt(L),
          S = ne(x, i, T, !0);
        if (S && go(S, T)) {
          let h = n.positionAt(S.start);
          j = h.isBefore(j) ? h : j;
          let m = n.positionAt(S.end);
          L = m.isAfter(L) ? m : L;
        }
        w = new z.Range(j, L);
      }
      if (!w.isSingleLine && w.end.character === 0) {
        let j = w.end.line - 1;
        w = new z.Range(w.start, n.lineAt(j).range.end);
      }
      w.isEmpty && (w = n.lineAt(w.start).range);
      let $ = n.lineAt(w.start);
      return !$.isEmptyOrWhitespace && $.firstNonWhitespaceCharacterIndex > w.start.character && (w = w.with(new z.Position(w.start.line, $.firstNonWhitespaceCharacterIndex))), w;
    }).reduce((k, w) => (k.length > 0 && w.intersection(k[k.length - 1]) ? k.push(w.union(k.pop())) : k.push(w), k), []),
    a = t.selections;
  t.selections = s.map(k => new z.Selection(k.start, k.end));
  let l = s.map(k => {
      let w,
        $ = n.getText(k),
        L = n.lineAt(k.start).text.match(/^(\s*)/),
        F = L ? L[1] : "";
      return w = k.isSingleLine ? [$] : $.split(`
` + F).map(x => x.trimEnd()), w = w.map(x => x.replace(/(\$\d)/g, "\\$1")), {
        previewRange: k,
        originalRange: k,
        originalContent: $,
        textToWrapInPreview: w,
        baseIndent: F
      };
    }),
    {
      tabSize: u,
      insertSpaces: c
    } = t.options,
    f = c ? " ".repeat(u) : "	";
  function y() {
    return t.edit(k => {
      for (let w of l) k.replace(w.previewRange, w.originalContent), w.previewRange = w.originalRange;
    }, {
      undoStopBefore: !1,
      undoStopAfter: !1
    });
  }
  function g(k) {
    let w = new z.Range(0, 0, 0, 0),
      $ = new z.Range(0, 0, 0, 0),
      j = 0;
    return t.edit(L => {
      for (let F = 0; F < l.length; F++) {
        let x = yo(k[F]) || "";
        if (!x) break;
        let p = l[F].previewRange,
          T = x.replace(/\$\{[\d]*\}/g, "|").replace(/\$\{[\d]*:([^}]*)\}/g, (B, M) => M).replace(/\\\$/g, "$");
        L.replace(p, T);
        let S = T.split(`
`),
          h = p.end.line - p.start.line + 1,
          m = S.length - h,
          v = p.start.line + j,
          C = p.start.character,
          _ = p.end.line + j + m,
          N = S[S.length - 1].length;
        F > 0 && _ === $.end.line ? (C = $.end.character + (p.start.character - w.end.character), N += C) : F > 0 && v === $.end.line ? C = $.end.character + (p.start.character - w.end.character) : S.length === 1 && (N += p.start.character), w = l[F].previewRange, $ = new z.Range(v, C, _, N), l[F].previewRange = $, j += m;
      }
    }, {
      undoStopBefore: !1,
      undoStopAfter: !1
    });
  }
  let R = !1;
  async function P(k, w) {
    let j = !!k && !!k.trim() && o.isAbbreviationValid(r, k) ? o.extractAbbreviationFromText(k, r) : void 0;
    if (!j) return R && (R = !1, await y()), !1;
    let {
      abbreviation: L,
      filter: F
    } = j;
    if (w) {
      let p = l.map(T => ({
        syntax: r,
        abbreviation: L,
        rangeToReplace: T.originalRange,
        textToWrap: T.textToWrapInPreview,
        filter: F,
        indent: f,
        baseIndent: T.baseIndent
      }));
      return R = !0, g(p);
    }
    let x = l.map(p => ({
      syntax: r,
      abbreviation: L,
      rangeToReplace: p.originalRange,
      textToWrap: p.textToWrapInPreview,
      filter: F,
      indent: f
    }));
    return R && (R = !1, await y()), hc(t, x, !1);
  }
  let I = "";
  async function O(k) {
    return k !== I && (I = k, await P(k, !0)), "";
  }
  let A = z.l10n.t("Enter Abbreviation"),
    b = e && e.abbreviation ? e.abbreviation : await z.window.showInputBox({
      prompt: A,
      validateInput: O
    }),
    E = await P(b, !1);
  return E || (t.selections = a), E;
}
function pc(e) {
  if (!ie() || !z.window.activeTextEditor) return Ke();
  if (z.window.activeTextEditor.selections.length === 1 && z.window.activeTextEditor.selection.isEmpty) {
    let f = z.window.activeTextEditor.selection.anchor;
    if (f.character === 0) return Ke();
    let y = f.translate(0, -1),
      g = z.window.activeTextEditor.document.getText(new z.Range(y, f));
    if (g === " " || g === "	") return Ke();
  }
  if (e = e || {}, !e.language) e.language = z.window.activeTextEditor.document.languageId;else if ((z.workspace.getConfiguration("emmet").excludeLanguages ? z.workspace.getConfiguration("emmet").excludeLanguages : []).includes(z.window.activeTextEditor.document.languageId)) return Ke();
  let t = Kt(e);
  if (!t) return Ke();
  let n = z.window.activeTextEditor;
  if (z.workspace.getConfiguration("emmet").triggerExpansionOnTab === !0 && n.selections.find(f => !f.isEmpty)) return Ke();
  let r = [],
    i,
    o = !0,
    s = Ze(),
    a = (f, y, g, R) => {
      g = f.validatePosition(g);
      let P = y,
        I = f.getText(P);
      if (!P.isEmpty) {
        let $ = s.extractAbbreviationFromText(I, R);
        return $ ? [P, $.abbreviation, $.filter] : [null, "", ""];
      }
      let A = n.document.lineAt(g.line).text.substr(0, g.character);
      if (R === "html") {
        let $ = A.match(/<(\w+)$/);
        if ($) return I = $[1], P = new z.Range(g.translate(0, -(I.length + 1)), g), [P, I, ""];
      }
      let b = s.extractAbbreviation(Zt(n.document), g, {
        lookAhead: !1
      });
      if (!b) return [null, "", ""];
      let {
        abbreviationRange: E,
        abbreviation: k,
        filter: w
      } = b;
      return [new z.Range(E.start.line, E.start.character, E.end.line, E.end.character), k, w];
    },
    l = n.selections.slice(0);
  l.sort((f, y) => {
    let g = f.isReversed ? f.anchor : f.active,
      R = y.isReversed ? y.anchor : y.active;
    return g.compareTo(R) * -1;
  });
  let u;
  function c() {
    if (u) return u;
    let f = z.workspace.getConfiguration("emmet").optimizeStylesheetParsing === !0;
    return n.selections.length === 1 && se(n.document.languageId) && f && n.document.lineCount > 1e3 ? u = Yn(n.document, n.selection.isReversed ? n.selection.anchor : n.selection.active) : u = H(n.document, !0), u;
  }
  return l.forEach(f => {
    let y = f.isReversed ? f.anchor : f.active,
      [g, R, P] = a(n.document, f, y, t);
    if (!g || !s.isAbbreviationValid(t, R) || se(t) && R.endsWith(":")) return;
    let I = n.document.offsetAt(y),
      O = Z(c(), I, !0),
      A = !0,
      b = t;
    if (n.document.languageId === "html") if (cc(O, I)) b = "css", A = !1;else {
      let E = er(n.document, O, y);
      E && (O = Z(E, I, !0), b = "css");
    }
    A && !xo(n.document, c(), O, b, I, g) || (i ? o && i !== R && (o = !1) : i = R, r.push({
      syntax: b,
      abbreviation: R,
      rangeToReplace: g,
      filter: P
    }));
  }), hc(n, r, o).then(f => f ? Promise.resolve(void 0) : Ke());
}
function Ke() {
  return z.workspace.getConfiguration("emmet").triggerExpansionOnTab === !0 ? z.commands.executeCommand("tab") : Promise.resolve(!0);
}
function xo(e, t, n, r, i, o) {
  if (se(r)) {
    let O = t;
    if (O && (O.comments || []).some(E => i >= E.start && i <= E.end)) return !1;
    if (!n) return !0;
    let A = e.getText(new z.Range(o.start.line, o.start.character, o.end.line, o.end.character));
    if (A.startsWith("@")) return !0;
    if (r !== "sass" && r !== "stylus" && n.type === "property") {
      if (n.parent && n.parent.type !== "rule" && n.parent.type !== "at-rule") return !1;
      let E = n;
      if (E.terminatorToken && E.separator && i >= E.separatorToken.end && i <= E.terminatorToken.start && !A.includes(":") || !E.terminatorToken && E.separator && i >= E.separatorToken.end && !A.includes(":")) return vo.test(A) || A === "!";
      if (vo.test(A) || A === "!") return !1;
    }
    if (n.type !== "rule" && n.type !== "at-rule") return !0;
    let b = n;
    if (i > b.contentStartToken.end) return !0;
    if (b.parent && (b.parent.type === "rule" || b.parent.type === "at-rule") && b.selectorToken) {
      let E = e.positionAt(i),
        k = e.positionAt(b.selectorToken.start),
        w = e.positionAt(b.selectorToken.end);
      if (E.line !== w.line && k.character === o.start.character && k.line === o.start.line) return !0;
    }
    return !1;
  }
  let s = "<",
    a = ">",
    l = "\\",
    u = "?",
    c = n,
    f = 0;
  if (c) {
    if (c.name === "script") {
      let A = (c.attributes || []).filter(k => k.name.toString() === "type")[0],
        b = A ? A.value.toString() : "";
      return Xt.includes(b) ? !0 : !b || b === "application/javascript" || b === "text/javascript" ? !!Kt({
        language: "javascript"
      }) : !1;
    }
    if (!c.open || !c.close || !(c.open.end <= i && i <= c.close.start)) return !1;
    f = c.open.end;
    let O = c.firstChild;
    for (; O && !(O.end > i);) f = O.end, O = O.nextSibling;
  }
  let y = e.positionAt(f),
    g = e.getText(new z.Range(y.line, y.character, o.start.line, o.start.character));
  if (g.length > 500 && (g = g.substr(g.length - 500)), !g.trim()) return !0;
  let R = !0,
    P = !1,
    I = g.length - 1;
  if (g[I] === s) return !1;
  for (; I >= 0;) {
    let O = g[I];
    if (I--, !P && /\s/.test(O)) {
      P = !0;
      continue;
    }
    if (O === u && g[I] === s) {
      I--;
      continue;
    }
    if (/\s/.test(O) && g[I] === s) {
      I--;
      continue;
    }
    if (!(O !== s && O !== a)) {
      if (I >= 0 && g[I] === l) {
        I--;
        continue;
      }
      if (O === a) {
        if (I >= 0 && g[I] === "=") continue;
        break;
      }
      if (O === s) {
        R = !P;
        break;
      }
    }
  }
  return R;
}
async function hc(e, t, n) {
  if (!t || t.length === 0) return !1;
  let r = 0;
  if (!n) {
    t.sort((a, l) => l.rangeToReplace.start.compareTo(a.rangeToReplace.start));
    for (let a of t) {
      let l = yo(a);
      l && (await e.insertSnippet(new z.SnippetString(l), a.rangeToReplace, {
        undoStopBefore: !1,
        undoStopAfter: !1
      }), r++);
    }
    return r > 0;
  }
  let i = t[0],
    o = yo(i),
    s = t.map(a => a.rangeToReplace);
  return o ? e.insertSnippet(new z.SnippetString(o), s) : !1;
}
function yo(e) {
  let t = Ze(),
    n = t.getExpandOptions(e.syntax, wt(e.syntax), e.filter);
  e.textToWrap && (e.textToWrap = e.textToWrap.map(i => i.replace(/\$\{/g, "\\${")), e.filter && e.filter.includes("t") && (e.textToWrap = e.textToWrap.map(i => i.replace(pv, "").trim())), n.text = e.textToWrap, n.options && (e.rangeToReplace.isSingleLine || (n.options["output.inlineBreak"] = 1), e.indent && (n.options["output.indent"] = e.indent), e.baseIndent && (n.options["output.baseIndent"] = e.baseIndent)));
  let r;
  try {
    r = t.expandAbbreviation(e.abbreviation, n);
  } catch {
    z.window.showErrorMessage("Failed to expand abbreviation");
  }
  return r;
}
function Kt(e) {
  let t = yt(),
    n = e.language,
    r = e.parentMode,
    i = z.workspace.getConfiguration("emmet").excludeLanguages ? z.workspace.getConfiguration("emmet").excludeLanguages : [];
  if (i.includes(n)) return;
  let o = Ne(t[n] ?? n, t, i);
  return o || (o = Ne(t[r] ?? r, t, i)), o;
}
le();
pe();