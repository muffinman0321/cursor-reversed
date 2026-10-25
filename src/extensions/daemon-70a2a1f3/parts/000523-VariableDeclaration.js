var UTIF = {};
      if (typeof module2 == "object") {
        module2.exports = UTIF;
      } else {
        self.UTIF = UTIF;
      }
      var pako = typeof require === "function" ? require_pako() : self.pako;
      function log5() {
        if (typeof process == "undefined" || process.env.NODE_ENV == "development") console.log.apply(console, arguments);
      }