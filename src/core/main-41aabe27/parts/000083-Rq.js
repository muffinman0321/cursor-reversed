Rq = g({
    "field-normalize.js"() {
      "use strict";

      p(), iJe(), zh(), fi();
    }
  }),
  c,
  Ks = g({
    "proto3.js"() {
      "use strict";

      p(), gq(), fq(), Eo(), Rq(), c = hq("proto3", e => new SP(e, t => bq(t, !0)), e => {
        for (const t of e.getType().fields.byMember()) {
          if (t.opt) continue;
          const n = t.localName,
            r = e;
          if (t.repeated) {
            r[n] = [];
            continue;
          }
          switch (t.kind) {
            case "oneof":
              r[n] = {
                case: void 0
              };
              break;
            case "enum":
              r[n] = 0;
              break;
            case "map":
              r[n] = {};
              break;
            case "scalar":
              r[n] = cu(t.T, t.L);
              break;
            case "message":
              break;
          }
        }
      });
    }
  }),
  P,
  Ay = g({
    "proto2.js"() {
      "use strict";

      p(), gq(), fq(), Rq(), P = hq("proto2", e => new SP(e, t => bq(t, !1)), e => {
        for (const t of e.getType().fields.byMember()) {
          const n = t.localName,
            r = e;
          if (t.repeated) {
            r[n] = [];
            continue;
          }
          switch (t.kind) {
            case "oneof":
              r[n] = {
                case: void 0
              };
              break;
            case "map":
              r[n] = {};
              break;
            case "scalar":
            case "enum":
            case "message":
              break;
          }
        }
      });
    }
  }),
  aJe,
  oJe = g({
    "proto-double.js"() {
      "use strict";

      p(), aJe = {
        NaN: Number.NaN,
        POSITIVE_INFINITY: Number.POSITIVE_INFINITY,
        NEGATIVE_INFINITY: Number.NEGATIVE_INFINITY
      };
    }
  }),
  cJe = g({
    "proto-delimited.js"() {
      "use strict";

      p(), vP();
    }
  }),
  lJe = g({
    "reify-wkt.js"() {
      "use strict";

      p(), fi();
    }
  }),
  dJe = g({
    "codegen-info.js"() {
      "use strict";

      p(), zh(), pP(), Eo(), lJe();
    }
  }),
  C,
  wP,
  Cq = g({
    "service-type.js"() {
      "use strict";

      p(), C = (e => (e[e.Unary = 0] = "Unary", e[e.ServerStreaming = 1] = "ServerStreaming", e[e.ClientStreaming = 2] = "ClientStreaming", e[e.BiDiStreaming = 3] = "BiDiStreaming", e))(C || {}), wP = (e => (e[e.NoSideEffects = 1] = "NoSideEffects", e[e.Idempotent = 2] = "Idempotent", e))(wP || {});
    }
  }),
  _i,
  My,
  Yh,
  Py,
  du,
  Iq,
  Jh,
  Aq,
  Xh,
  Mq,
  Qh,
  Pq,
  Ny,
  Zh,
  Nq,
  eg,
  Dy,
  kn,
  Oy,
  tg,
  Dq,
  ng,
  EP,
  rg,
  Oq,
  sg,
  Lq,
  ig,
  Uq,
  ag,
  xq,
  og,
  Fq,
  Ly,
  cg,
  Wq,
  lg,
  Bq,
  Uy,
  xy,
  Fy,
  Wy,
  dg,
  Gq,
  ug,
  bP,
  mg,
  Vq,
  pg,
  $q,
  hg,
  jq,
  gg,
  Hq,
  fg,
  qq,
  By,
  _g,
  Qi,
  vg,
  Kq,
  Tg,
  zs,
  Gy,
  Vy,
  $y,
  jy,
  Hy,
  qy,
  Ky,
  kg,
  zq,
  Sg,
  Yq,
  yg,
  Jq,
  wg,
  Xq,
  Eg,
  Qq,
  zy