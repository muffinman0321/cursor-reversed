Zsl = W({
    "field-normalize.js"() {
      "use strict";

      I(), QYg(), Bkn(), y0e();
    }
  }),
  S,
  Nve = W({
    "proto3.js"() {
      "use strict";

      I(), $sl(), Hsl(), VXe(), Zsl(), S = Usl("proto3", e => new sms(e, t => Xsl(t, !0)), e => {
        for (const t of e.getType().fields.byMember()) {
          if (t.opt) continue;
          const n = t.localName,
            i = e;
          if (t.repeated) {
            i[n] = [];
            continue;
          }
          switch (t.kind) {
            case "oneof":
              i[n] = {
                case: void 0
              };
              break;
            case "enum":
              i[n] = 0;
              break;
            case "map":
              i[n] = {};
              break;
            case "scalar":
              i[n] = C9t(t.T, t.L);
              break;
            case "message":
              break;
          }
        }
      });
    }
  }),
  Do,
  wTi = W({
    "proto2.js"() {
      "use strict";

      I(), $sl(), Hsl(), Zsl(), Do = Usl("proto2", e => new sms(e, t => Xsl(t, !1)), e => {
        for (const t of e.getType().fields.byMember()) {
          const n = t.localName,
            i = e;
          if (t.repeated) {
            i[n] = [];
            continue;
          }
          switch (t.kind) {
            case "oneof":
              i[n] = {
                case: void 0
              };
              break;
            case "map":
              i[n] = {};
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
  JYg,
  eXg = W({
    "proto-double.js"() {
      "use strict";

      I(), JYg = {
        NaN: Number.NaN,
        POSITIVE_INFINITY: Number.POSITIVE_INFINITY,
        NEGATIVE_INFINITY: Number.NEGATIVE_INFINITY
      };
    }
  }),
  tXg = W({
    "proto-delimited.js"() {
      "use strict";

      I(), nms();
    }
  }),
  nXg = W({
    "reify-wkt.js"() {
      "use strict";

      I(), y0e();
    }
  }),
  iXg = W({
    "codegen-info.js"() {
      "use strict";

      I(), Bkn(), Yps(), VXe(), nXg();
    }
  }),
  se,
  ams,
  Qsl = W({
    "service-type.js"() {
      "use strict";

      I(), se = (e => (e[e.Unary = 0] = "Unary", e[e.ServerStreaming = 1] = "ServerStreaming", e[e.ClientStreaming = 2] = "ClientStreaming", e[e.BiDiStreaming = 3] = "BiDiStreaming", e))(se || {}), ams = (e => (e[e.NoSideEffects = 1] = "NoSideEffects", e[e.Idempotent = 2] = "Idempotent", e))(ams || {});
    }
  }),
  S0e,
  CTi,
  Ukn,
  TTi,
  T9t,
  Jsl,
  $kn,
  eol,
  Hkn,
  tol,
  Wkn,
  nol,
  ETi,
  Gkn,
  iol,
  jkn,
  ITi,
  F5,
  xTi,
  Vkn,
  rol,
  qkn,
  cms,
  zkn,
  sol,
  Kkn,
  ool,
  Ykn,
  aol,
  Xkn,
  col,
  Zkn,
  lol,
  ATi,
  Qkn,
  uol,
  Jkn,
  dol,
  RTi,
  MTi,
  DTi,
  PTi,
  ewn,
  hol,
  twn,
  lms,
  nwn,
  pol,
  iwn,
  mol,
  rwn,
  gol,
  swn,
  fol,
  own,
  vol,
  LTi,
  awn,
  nDe,
  cwn,
  _ol,
  lwn,
  Ove,
  NTi,
  OTi,
  FTi,
  BTi,
  UTi,
  $Ti,
  HTi,
  uwn,
  bol,
  dwn,
  yol,
  hwn,
  Sol,
  pwn,
  kol,
  mwn,
  wol,
  WTi