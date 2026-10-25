return {
      name: "ISBL",
      case_insensitive: !0,
      keywords: Fa,
      illegal: "\\$|\\?|%|,|;$|~|#|@|</",
      contains: [{
        className: "function",
        begin: Vf,
        end: "\\)$",
        returnBegin: !0,
        keywords: Fa,
        illegal: "[\\[\\]\\|\\$\\?%,~#@]",
        contains: [{
          className: "title",
          keywords: {
            $pattern: e,
            built_in: pM
          },
          begin: Vf,
          end: "\\(",
          returnBegin: !0,
          excludeEnd: !0
        }, Kl, Hf, Bf, Uf, Gf]
      }, Yf, Kl, Hf, Bf, Uf, Gf]
    };