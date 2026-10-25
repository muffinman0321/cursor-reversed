class bj extends R {
        constructor(e) {
          super(), this.storeId = "", this.canvasId = "", this.slug = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new bj().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new bj().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new bj().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(bj, e, t);
        }
        static $() {
          return ["SetPageAddressRequest|1 store_id 9|2 canvas_id 9|3 slug 9"];
        }
      }
      class Sj extends R {
        constructor(e) {
          super(), this.slug = "", this.pageUrl = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Sj().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Sj().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Sj().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Sj, e, t);
        }
        static $() {
          return ["SetPageAddressResponse|1 slug 9|2 page_url 9"];
        }
      }
      class kj extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new kj().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new kj().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new kj().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(kj, e, t);
        }
        static $() {
          return ["SetSlackCursorTeamRequest|1 cursor_team_id 5?"];
        }
      }
      class xj extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new xj().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new xj().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new xj().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(xj, e, t);
        }
        static $() {
          return ["SetSlackCursorTeamResponse"];
        }
      }