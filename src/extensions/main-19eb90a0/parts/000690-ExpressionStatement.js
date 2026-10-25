Object.fromEntries(Object.entries(Y).map(([e, t]) => [e, Object.fromEntries(Object.entries(t).map(([e, t]) => [e, Z(t)]))]));
      function Z(e) {
        return "string" == typeof e ? Q(e) : {
          key: e.key ? Q(e.key) : c.SAFE,
          value: e.value ? Q(e.value) : c.SAFE
        };
      }
      function Q(e) {
        switch (e.toUpperCase()) {
          case "SAFE":
            return c.SAFE;
          case "CODE":
          default:
            return c.CODE;
          case "PATH":
            return c.PATH;
          case "CREDENTIALS":
            return c.CREDENTIALS;
          case "PROVIDER_INFO":
            return c.PROVIDER_INFO;
        }
      }