[{
          key: "genDES",
          value: function (He, Ne) {
            var tt = He.split("").map(function (gt) {
                return gt.charCodeAt(0);
              }),
              ot = k.default.importKey("raw", tt, {
                name: "DES-ECB"
              }, !1, ["encrypt"]);
            return k.default.encrypt({
              name: "DES-ECB"
            }, ot, Ne);
          }
        }]