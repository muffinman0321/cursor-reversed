69928(e, t, r) {
    "use strict";

    r.r(t), r.d(t, {
      default: () => i
    });
    var a = r(91182);
    function n(e) {
      return "number" == typeof e ? e : e instanceof Uint8Array ? e[0] : "string" == typeof e[0] ? parseInt(e[0]) : e[0];
    }
    function i() {
      return {
        mime: "image/tiff",
        encode: e => {
          const t = a.encodeImage(e.data, e.width, e.height);
          return Buffer.from(t);
        },
        decode: e => {
          const t = a.decode(e),
            r = t[0];
          if (!r) throw new Error("No page found in TIFF");
          if (!r.t256) throw new Error("No image width found in TIFF");
          if (!r.t257) throw new Error("No image height found in TIFF");
          t.forEach(t => {
            a.decodeImage(e, t);
          });
          const i = a.toRGBA8(r);
          return {
            data: Buffer.from(i),
            width: n(r.t256),
            height: n(r.t257)
          };
        }
      };
    }
  }