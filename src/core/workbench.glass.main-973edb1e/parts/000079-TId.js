TId = L({
    "field-normalize.js"() {
      "use strict";

      E(), Lo1(), tii(), t6e();
    }
  }),
  x,
  PAe = L({
    "proto3.js"() {
      "use strict";

      E(), mId(), fId(), Ubt(), TId(), x = pId("proto3", t => new r9o(t, e => CId(e, !0)), t => {
        for (const e of t.getType().fields.byMember()) {
          if (e.opt) continue;
          const n = e.localName,
            i = t;
          if (e.repeated) {
            i[n] = [];
            continue;
          }
          switch (e.kind) {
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
              i[n] = Lfn(e.T, e.L);
              break;
            case "message":
              break;
          }
        }
      });
    }
  }),
  Ha,
  X0r = L({
    "proto2.js"() {
      "use strict";

      E(), mId(), fId(), TId(), Ha = pId("proto2", t => new r9o(t, e => CId(e, !1)), t => {
        for (const e of t.getType().fields.byMember()) {
          const n = e.localName,
            i = t;
          if (e.repeated) {
            i[n] = [];
            continue;
          }
          switch (e.kind) {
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
  Oo1,
  Fo1 = L({
    "proto-double.js"() {
      "use strict";

      E(), Oo1 = {
        NaN: Number.NaN,
        POSITIVE_INFINITY: Number.POSITIVE_INFINITY,
        NEGATIVE_INFINITY: Number.NEGATIVE_INFINITY
      };
    }
  }),
  Bo1 = L({
    "proto-delimited.js"() {
      "use strict";

      E(), t9o();
    }
  }),
  Uo1 = L({
    "reify-wkt.js"() {
      "use strict";

      E(), t6e();
    }
  }),
  jo1 = L({
    "codegen-info.js"() {
      "use strict";

      E(), tii(), K4o(), Ubt(), Uo1();
    }
  }),
  Se,
  o9o,
  EId = L({
    "service-type.js"() {
      "use strict";

      E(), Se = (t => (t[t.Unary = 0] = "Unary", t[t.ServerStreaming = 1] = "ServerStreaming", t[t.ClientStreaming = 2] = "ClientStreaming", t[t.BiDiStreaming = 3] = "BiDiStreaming", t))(Se || {}), o9o = (t => (t[t.NoSideEffects = 1] = "NoSideEffects", t[t.Idempotent = 2] = "Idempotent", t))(o9o || {});
    }
  }),
  n6e,
  Q0r,
  nii,
  Z0r,
  Ofn,
  IId,
  iii,
  xId,
  rii,
  AId,
  sii,
  RId,
  J0r,
  oii,
  PId,
  aii,
  ewr,
  Nj,
  twr,
  lii,
  MId,
  cii,
  a9o,
  uii,
  DId,
  dii,
  NId,
  hii,
  LId,
  pii,
  OId,
  mii,
  FId,
  nwr,
  fii,
  BId,
  gii,
  UId,
  iwr,
  rwr,
  swr,
  owr,
  vii,
  jId,
  _ii,
  l9o,
  bii,
  $Id,
  yii,
  HId,
  Sii,
  WId,
  kii,
  GId,
  wii,
  qId,
  awr,
  Cii,
  M$e,
  Tii,
  zId,
  Eii,
  MAe,
  lwr,
  cwr,
  uwr,
  dwr,
  hwr,
  pwr,
  mwr,
  Iii,
  VId,
  xii,
  KId,
  Aii,
  YId,
  Rii,
  XId,
  Pii,
  QId,
  fwr