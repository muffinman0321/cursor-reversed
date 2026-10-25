var Fkd,
  pi1 = L({
    "cs.js"() {
      E(), Sy(), Fkd = () => {
        const t = {
          string: {
            unit: "znak\u016F",
            verb: "m\xEDt"
          },
          file: {
            unit: "bajt\u016F",
            verb: "m\xEDt"
          },
          array: {
            unit: "prvk\u016F",
            verb: "m\xEDt"
          },
          set: {
            unit: "prvk\u016F",
            verb: "m\xEDt"
          }
        };
        function e(r) {
          return t[r] ?? null;
        }
        const n = {
            regex: "regul\xE1rn\xED v\xFDraz",
            email: "e-mailov\xE1 adresa",
            url: "URL",
            emoji: "emoji",
            uuid: "UUID",
            uuidv4: "UUIDv4",
            uuidv6: "UUIDv6",
            nanoid: "nanoid",
            guid: "GUID",
            cuid: "cuid",
            cuid2: "cuid2",
            ulid: "ULID",
            xid: "XID",
            ksuid: "KSUID",
            datetime: "datum a \u010Das ve form\xE1tu ISO",
            date: "datum ve form\xE1tu ISO",
            time: "\u010Das ve form\xE1tu ISO",
            duration: "doba trv\xE1n\xED ISO",
            ipv4: "IPv4 adresa",
            ipv6: "IPv6 adresa",
            cidrv4: "rozsah IPv4",
            cidrv6: "rozsah IPv6",
            base64: "\u0159et\u011Bzec zak\xF3dovan\xFD ve form\xE1tu base64",
            base64url: "\u0159et\u011Bzec zak\xF3dovan\xFD ve form\xE1tu base64url",
            json_string: "\u0159et\u011Bzec ve form\xE1tu JSON",
            e164: "\u010D\xEDslo E.164",
            jwt: "JWT",
            template_literal: "vstup"
          },
          i = {
            nan: "NaN",
            number: "\u010D\xEDslo",
            string: "\u0159et\u011Bzec",
            function: "funkce",
            array: "pole"
          };
        return r => {
          switch (r.code) {
            case "invalid_type":
              {
                const s = i[r.expected] ?? r.expected,
                  o = Yk(r.input),
                  a = i[o] ?? o;
                return /^[A-Z]/.test(r.expected) ? `Neplatn\xFD vstup: o\u010Dek\xE1v\xE1no instanceof ${r.expected}, obdr\u017Eeno ${a}` : `Neplatn\xFD vstup: o\u010Dek\xE1v\xE1no ${s}, obdr\u017Eeno ${a}`;
              }
            case "invalid_value":
              return r.values.length === 1 ? `Neplatn\xFD vstup: o\u010Dek\xE1v\xE1no ${ak(r.values[0])}` : `Neplatn\xE1 mo\u017Enost: o\u010Dek\xE1v\xE1na jedna z hodnot ${sm(r.values, "|")}`;
            case "too_big":
              {
                const s = r.inclusive ? "<=" : "<",
                  o = e(r.origin);
                return o ? `Hodnota je p\u0159\xEDli\u0161 velk\xE1: ${r.origin ?? "hodnota"} mus\xED m\xEDt ${s}${r.maximum.toString()} ${o.unit ?? "prvk\u016F"}` : `Hodnota je p\u0159\xEDli\u0161 velk\xE1: ${r.origin ?? "hodnota"} mus\xED b\xFDt ${s}${r.maximum.toString()}`;
              }
            case "too_small":
              {
                const s = r.inclusive ? ">=" : ">",
                  o = e(r.origin);
                return o ? `Hodnota je p\u0159\xEDli\u0161 mal\xE1: ${r.origin ?? "hodnota"} mus\xED m\xEDt ${s}${r.minimum.toString()} ${o.unit ?? "prvk\u016F"}` : `Hodnota je p\u0159\xEDli\u0161 mal\xE1: ${r.origin ?? "hodnota"} mus\xED b\xFDt ${s}${r.minimum.toString()}`;
              }
            case "invalid_format":
              {
                const s = r;
                return s.format === "starts_with" ? `Neplatn\xFD \u0159et\u011Bzec: mus\xED za\u010D\xEDnat na "${s.prefix}"` : s.format === "ends_with" ? `Neplatn\xFD \u0159et\u011Bzec: mus\xED kon\u010Dit na "${s.suffix}"` : s.format === "includes" ? `Neplatn\xFD \u0159et\u011Bzec: mus\xED obsahovat "${s.includes}"` : s.format === "regex" ? `Neplatn\xFD \u0159et\u011Bzec: mus\xED odpov\xEDdat vzoru ${s.pattern}` : `Neplatn\xFD form\xE1t ${n[s.format] ?? r.format}`;
              }
            case "not_multiple_of":
              return `Neplatn\xE9 \u010D\xEDslo: mus\xED b\xFDt n\xE1sobkem ${r.divisor}`;
            case "unrecognized_keys":
              return `Nezn\xE1m\xE9 kl\xED\u010De: ${sm(r.keys, ", ")}`;
            case "invalid_key":
              return `Neplatn\xFD kl\xED\u010D v ${r.origin}`;
            case "invalid_union":
              return "Neplatn\xFD vstup";
            case "invalid_element":
              return `Neplatn\xE1 hodnota v ${r.origin}`;
            default:
              return "Neplatn\xFD vstup";
          }
        };
      };
    }
  });
function mi1() {
  return {
    localeError: Bkd()
  };
}
var Bkd,
  fi1 = L({
    "da.js"() {
      E(), Sy(), Bkd = () => {
        const t = {
          string: {
            unit: "tegn",
            verb: "havde"
          },
          file: {
            unit: "bytes",
            verb: "havde"
          },
          array: {
            unit: "elementer",
            verb: "indeholdt"
          },
          set: {
            unit: "elementer",
            verb: "indeholdt"
          }
        };
        function e(r) {
          return t[r] ?? null;
        }
        const n = {
            regex: "input",
            email: "e-mailadresse",
            url: "URL",
            emoji: "emoji",
            uuid: "UUID",
            uuidv4: "UUIDv4",
            uuidv6: "UUIDv6",
            nanoid: "nanoid",
            guid: "GUID",
            cuid: "cuid",
            cuid2: "cuid2",
            ulid: "ULID",
            xid: "XID",
            ksuid: "KSUID",
            datetime: "ISO dato- og klokkesl\xE6t",
            date: "ISO-dato",
            time: "ISO-klokkesl\xE6t",
            duration: "ISO-varighed",
            ipv4: "IPv4-omr\xE5de",
            ipv6: "IPv6-omr\xE5de",
            cidrv4: "IPv4-spektrum",
            cidrv6: "IPv6-spektrum",
            base64: "base64-kodet streng",
            base64url: "base64url-kodet streng",
            json_string: "JSON-streng",
            e164: "E.164-nummer",
            jwt: "JWT",
            template_literal: "input"
          },
          i = {
            nan: "NaN",
            string: "streng",
            number: "tal",
            boolean: "boolean",
            array: "liste",
            object: "objekt",
            set: "s\xE6t",
            file: "fil"
          };
        return r => {
          switch (r.code) {
            case "invalid_type":
              {
                const s = i[r.expected] ?? r.expected,
                  o = Yk(r.input),
                  a = i[o] ?? o;
                return /^[A-Z]/.test(r.expected) ? `Ugyldigt input: forventede instanceof ${r.expected}, fik ${a}` : `Ugyldigt input: forventede ${s}, fik ${a}`;
              }
            case "invalid_value":
              return r.values.length === 1 ? `Ugyldig v\xE6rdi: forventede ${ak(r.values[0])}` : `Ugyldigt valg: forventede en af f\xF8lgende ${sm(r.values, "|")}`;
            case "too_big":
              {
                const s = r.inclusive ? "<=" : "<",
                  o = e(r.origin),
                  a = i[r.origin] ?? r.origin;
                return o ? `For stor: forventede ${a ?? "value"} ${o.verb} ${s} ${r.maximum.toString()} ${o.unit ?? "elementer"}` : `For stor: forventede ${a ?? "value"} havde ${s} ${r.maximum.toString()}`;
              }
            case "too_small":
              {
                const s = r.inclusive ? ">=" : ">",
                  o = e(r.origin),
                  a = i[r.origin] ?? r.origin;
                return o ? `For lille: forventede ${a} ${o.verb} ${s} ${r.minimum.toString()} ${o.unit}` : `For lille: forventede ${a} havde ${s} ${r.minimum.toString()}`;
              }
            case "invalid_format":
              {
                const s = r;
                return s.format === "starts_with" ? `Ugyldig streng: skal starte med "${s.prefix}"` : s.format === "ends_with" ? `Ugyldig streng: skal ende med "${s.suffix}"` : s.format === "includes" ? `Ugyldig streng: skal indeholde "${s.includes}"` : s.format === "regex" ? `Ugyldig streng: skal matche m\xF8nsteret ${s.pattern}` : `Ugyldig ${n[s.format] ?? r.format}`;
              }
            case "not_multiple_of":
              return `Ugyldigt tal: skal v\xE6re deleligt med ${r.divisor}`;
            case "unrecognized_keys":
              return `${r.keys.length > 1 ? "Ukendte n\xF8gler" : "Ukendt n\xF8gle"}: ${sm(r.keys, ", ")}`;
            case "invalid_key":
              return `Ugyldig n\xF8gle i ${r.origin}`;
            case "invalid_union":
              return "Ugyldigt input: matcher ingen af de tilladte typer";
            case "invalid_element":
              return `Ugyldig v\xE6rdi i ${r.origin}`;
            default:
              return "Ugyldigt input";
          }
        };
      };
    }
  });
function gi1() {
  return {
    localeError: Ukd()
  };
}
var Ukd,
  vi1 = L({
    "de.js"() {
      E(), Sy(), Ukd = () => {
        const t = {
          string: {
            unit: "Zeichen",
            verb: "zu haben"
          },
          file: {
            unit: "Bytes",
            verb: "zu haben"
          },
          array: {
            unit: "Elemente",
            verb: "zu haben"
          },
          set: {
            unit: "Elemente",
            verb: "zu haben"
          }
        };
        function e(r) {
          return t[r] ?? null;
        }
        const n = {
            regex: "Eingabe",
            email: "E-Mail-Adresse",
            url: "URL",
            emoji: "Emoji",
            uuid: "UUID",
            uuidv4: "UUIDv4",
            uuidv6: "UUIDv6",
            nanoid: "nanoid",
            guid: "GUID",
            cuid: "cuid",
            cuid2: "cuid2",
            ulid: "ULID",
            xid: "XID",
            ksuid: "KSUID",
            datetime: "ISO-Datum und -Uhrzeit",
            date: "ISO-Datum",
            time: "ISO-Uhrzeit",
            duration: "ISO-Dauer",
            ipv4: "IPv4-Adresse",
            ipv6: "IPv6-Adresse",
            cidrv4: "IPv4-Bereich",
            cidrv6: "IPv6-Bereich",
            base64: "Base64-codierter String",
            base64url: "Base64-URL-codierter String",
            json_string: "JSON-String",
            e164: "E.164-Nummer",
            jwt: "JWT",
            template_literal: "Eingabe"
          },
          i = {
            nan: "NaN",
            number: "Zahl",
            array: "Array"
          };
        return r => {
          switch (r.code) {
            case "invalid_type":
              {
                const s = i[r.expected] ?? r.expected,
                  o = Yk(r.input),
                  a = i[o] ?? o;
                return /^[A-Z]/.test(r.expected) ? `Ung\xFCltige Eingabe: erwartet instanceof ${r.expected}, erhalten ${a}` : `Ung\xFCltige Eingabe: erwartet ${s}, erhalten ${a}`;
              }
            case "invalid_value":
              return r.values.length === 1 ? `Ung\xFCltige Eingabe: erwartet ${ak(r.values[0])}` : `Ung\xFCltige Option: erwartet eine von ${sm(r.values, "|")}`;
            case "too_big":
              {
                const s = r.inclusive ? "<=" : "<",
                  o = e(r.origin);
                return o ? `Zu gro\xDF: erwartet, dass ${r.origin ?? "Wert"} ${s}${r.maximum.toString()} ${o.unit ?? "Elemente"} hat` : `Zu gro\xDF: erwartet, dass ${r.origin ?? "Wert"} ${s}${r.maximum.toString()} ist`;
              }
            case "too_small":
              {
                const s = r.inclusive ? ">=" : ">",
                  o = e(r.origin);
                return o ? `Zu klein: erwartet, dass ${r.origin} ${s}${r.minimum.toString()} ${o.unit} hat` : `Zu klein: erwartet, dass ${r.origin} ${s}${r.minimum.toString()} ist`;
              }
            case "invalid_format":
              {
                const s = r;
                return s.format === "starts_with" ? `Ung\xFCltiger String: muss mit "${s.prefix}" beginnen` : s.format === "ends_with" ? `Ung\xFCltiger String: muss mit "${s.suffix}" enden` : s.format === "includes" ? `Ung\xFCltiger String: muss "${s.includes}" enthalten` : s.format === "regex" ? `Ung\xFCltiger String: muss dem Muster ${s.pattern} entsprechen` : `Ung\xFCltig: ${n[s.format] ?? r.format}`;
              }
            case "not_multiple_of":
              return `Ung\xFCltige Zahl: muss ein Vielfaches von ${r.divisor} sein`;
            case "unrecognized_keys":
              return `${r.keys.length > 1 ? "Unbekannte Schl\xFCssel" : "Unbekannter Schl\xFCssel"}: ${sm(r.keys, ", ")}`;
            case "invalid_key":
              return `Ung\xFCltiger Schl\xFCssel in ${r.origin}`;
            case "invalid_union":
              return "Ung\xFCltige Eingabe";
            case "invalid_element":
              return `Ung\xFCltiger Wert in ${r.origin}`;
            default:
              return "Ung\xFCltige Eingabe";
          }
        };
      };
    }
  });
function jkd() {
  return {
    localeError: $kd()
  };
}
var $kd,
  Hkd = L({
    "en.js"() {
      E(), Sy(), $kd = () => {
        const t = {
          string: {
            unit: "characters",
            verb: "to have"
          },
          file: {
            unit: "bytes",
            verb: "to have"
          },
          array: {
            unit: "items",
            verb: "to have"
          },
          set: {
            unit: "items",
            verb: "to have"
          },
          map: {
            unit: "entries",
            verb: "to have"
          }
        };
        function e(r) {
          return t[r] ?? null;
        }
        const n = {
            regex: "input",
            email: "email address",
            url: "URL",
            emoji: "emoji",
            uuid: "UUID",
            uuidv4: "UUIDv4",
            uuidv6: "UUIDv6",
            nanoid: "nanoid",
            guid: "GUID",
            cuid: "cuid",
            cuid2: "cuid2",
            ulid: "ULID",
            xid: "XID",
            ksuid: "KSUID",
            datetime: "ISO datetime",
            date: "ISO date",
            time: "ISO time",
            duration: "ISO duration",
            ipv4: "IPv4 address",
            ipv6: "IPv6 address",
            mac: "MAC address",
            cidrv4: "IPv4 range",
            cidrv6: "IPv6 range",
            base64: "base64-encoded string",
            base64url: "base64url-encoded string",
            json_string: "JSON string",
            e164: "E.164 number",
            jwt: "JWT",
            template_literal: "input"
          },
          i = {
            nan: "NaN"
          };
        return r => {
          switch (r.code) {
            case "invalid_type":
              {
                const s = i[r.expected] ?? r.expected,
                  o = Yk(r.input),
                  a = i[o] ?? o;
                return `Invalid input: expected ${s}, received ${a}`;
              }
            case "invalid_value":
              return r.values.length === 1 ? `Invalid input: expected ${ak(r.values[0])}` : `Invalid option: expected one of ${sm(r.values, "|")}`;
            case "too_big":
              {
                const s = r.inclusive ? "<=" : "<",
                  o = e(r.origin);
                return o ? `Too big: expected ${r.origin ?? "value"} to have ${s}${r.maximum.toString()} ${o.unit ?? "elements"}` : `Too big: expected ${r.origin ?? "value"} to be ${s}${r.maximum.toString()}`;
              }
            case "too_small":
              {
                const s = r.inclusive ? ">=" : ">",
                  o = e(r.origin);
                return o ? `Too small: expected ${r.origin} to have ${s}${r.minimum.toString()} ${o.unit}` : `Too small: expected ${r.origin} to be ${s}${r.minimum.toString()}`;
              }
            case "invalid_format":
              {
                const s = r;
                return s.format === "starts_with" ? `Invalid string: must start with "${s.prefix}"` : s.format === "ends_with" ? `Invalid string: must end with "${s.suffix}"` : s.format === "includes" ? `Invalid string: must include "${s.includes}"` : s.format === "regex" ? `Invalid string: must match pattern ${s.pattern}` : `Invalid ${n[s.format] ?? r.format}`;
              }
            case "not_multiple_of":
              return `Invalid number: must be a multiple of ${r.divisor}`;
            case "unrecognized_keys":
              return `Unrecognized key${r.keys.length > 1 ? "s" : ""}: ${sm(r.keys, ", ")}`;
            case "invalid_key":
              return `Invalid key in ${r.origin}`;
            case "invalid_union":
              return "Invalid input";
            case "invalid_element":
              return `Invalid value in ${r.origin}`;
            default:
              return "Invalid input";
          }
        };
      };
    }
  });
function _i1() {
  return {
    localeError: Wkd()
  };
}
var Wkd,
  bi1 = L({
    "eo.js"() {
      E(), Sy(), Wkd = () => {
        const t = {
          string: {
            unit: "karaktrojn",
            verb: "havi"
          },
          file: {
            unit: "bajtojn",
            verb: "havi"
          },
          array: {
            unit: "elementojn",
            verb: "havi"
          },
          set: {
            unit: "elementojn",
            verb: "havi"
          }
        };
        function e(r) {
          return t[r] ?? null;
        }
        const n = {
            regex: "enigo",
            email: "retadreso",
            url: "URL",
            emoji: "emo\u011Dio",
            uuid: "UUID",
            uuidv4: "UUIDv4",
            uuidv6: "UUIDv6",
            nanoid: "nanoid",
            guid: "GUID",
            cuid: "cuid",
            cuid2: "cuid2",
            ulid: "ULID",
            xid: "XID",
            ksuid: "KSUID",
            datetime: "ISO-datotempo",
            date: "ISO-dato",
            time: "ISO-tempo",
            duration: "ISO-da\u016Dro",
            ipv4: "IPv4-adreso",
            ipv6: "IPv6-adreso",
            cidrv4: "IPv4-rango",
            cidrv6: "IPv6-rango",
            base64: "64-ume kodita karaktraro",
            base64url: "URL-64-ume kodita karaktraro",
            json_string: "JSON-karaktraro",
            e164: "E.164-nombro",
            jwt: "JWT",
            template_literal: "enigo"
          },
          i = {
            nan: "NaN",
            number: "nombro",
            array: "tabelo",
            null: "senvalora"
          };
        return r => {
          switch (r.code) {
            case "invalid_type":
              {
                const s = i[r.expected] ?? r.expected,
                  o = Yk(r.input),
                  a = i[o] ?? o;
                return /^[A-Z]/.test(r.expected) ? `Nevalida enigo: atendi\u011Dis instanceof ${r.expected}, ricevi\u011Dis ${a}` : `Nevalida enigo: atendi\u011Dis ${s}, ricevi\u011Dis ${a}`;
              }
            case "invalid_value":
              return r.values.length === 1 ? `Nevalida enigo: atendi\u011Dis ${ak(r.values[0])}` : `Nevalida opcio: atendi\u011Dis unu el ${sm(r.values, "|")}`;
            case "too_big":
              {
                const s = r.inclusive ? "<=" : "<",
                  o = e(r.origin);
                return o ? `Tro granda: atendi\u011Dis ke ${r.origin ?? "valoro"} havu ${s}${r.maximum.toString()} ${o.unit ?? "elementojn"}` : `Tro granda: atendi\u011Dis ke ${r.origin ?? "valoro"} havu ${s}${r.maximum.toString()}`;
              }
            case "too_small":
              {
                const s = r.inclusive ? ">=" : ">",
                  o = e(r.origin);
                return o ? `Tro malgranda: atendi\u011Dis ke ${r.origin} havu ${s}${r.minimum.toString()} ${o.unit}` : `Tro malgranda: atendi\u011Dis ke ${r.origin} estu ${s}${r.minimum.toString()}`;
              }
            case "invalid_format":
              {
                const s = r;
                return s.format === "starts_with" ? `Nevalida karaktraro: devas komenci\u011Di per "${s.prefix}"` : s.format === "ends_with" ? `Nevalida karaktraro: devas fini\u011Di per "${s.suffix}"` : s.format === "includes" ? `Nevalida karaktraro: devas inkluzivi "${s.includes}"` : s.format === "regex" ? `Nevalida karaktraro: devas kongrui kun la modelo ${s.pattern}` : `Nevalida ${n[s.format] ?? r.format}`;
              }
            case "not_multiple_of":
              return `Nevalida nombro: devas esti oblo de ${r.divisor}`;
            case "unrecognized_keys":
              return `Nekonata${r.keys.length > 1 ? "j" : ""} \u015Dlosilo${r.keys.length > 1 ? "j" : ""}: ${sm(r.keys, ", ")}`;
            case "invalid_key":
              return `Nevalida \u015Dlosilo en ${r.origin}`;
            case "invalid_union":
              return "Nevalida enigo";
            case "invalid_element":
              return `Nevalida valoro en ${r.origin}`;
            default:
              return "Nevalida enigo";
          }
        };
      };
    }
  });
function yi1() {
  return {
    localeError: Gkd()
  };
}
var Gkd,
  Si1 = L({
    "es.js"() {
      E(), Sy(), Gkd = () => {
        const t = {
          string: {
            unit: "caracteres",
            verb: "tener"
          },
          file: {
            unit: "bytes",
            verb: "tener"
          },
          array: {
            unit: "elementos",
            verb: "tener"
          },
          set: {
            unit: "elementos",
            verb: "tener"
          }
        };
        function e(r) {
          return t[r] ?? null;
        }
        const n = {
            regex: "entrada",
            email: "direcci\xF3n de correo electr\xF3nico",
            url: "URL",
            emoji: "emoji",
            uuid: "UUID",
            uuidv4: "UUIDv4",
            uuidv6: "UUIDv6",
            nanoid: "nanoid",
            guid: "GUID",
            cuid: "cuid",
            cuid2: "cuid2",
            ulid: "ULID",
            xid: "XID",
            ksuid: "KSUID",
            datetime: "fecha y hora ISO",
            date: "fecha ISO",
            time: "hora ISO",
            duration: "duraci\xF3n ISO",
            ipv4: "direcci\xF3n IPv4",
            ipv6: "direcci\xF3n IPv6",
            cidrv4: "rango IPv4",
            cidrv6: "rango IPv6",
            base64: "cadena codificada en base64",
            base64url: "URL codificada en base64",
            json_string: "cadena JSON",
            e164: "n\xFAmero E.164",
            jwt: "JWT",
            template_literal: "entrada"
          },
          i = {
            nan: "NaN",
            string: "texto",
            number: "n\xFAmero",
            boolean: "booleano",
            array: "arreglo",
            object: "objeto",
            set: "conjunto",
            file: "archivo",
            date: "fecha",
            bigint: "n\xFAmero grande",
            symbol: "s\xEDmbolo",
            undefined: "indefinido",
            null: "nulo",
            function: "funci\xF3n",
            map: "mapa",
            record: "registro",
            tuple: "tupla",
            enum: "enumeraci\xF3n",
            union: "uni\xF3n",
            literal: "literal",
            promise: "promesa",
            void: "vac\xEDo",
            never: "nunca",
            unknown: "desconocido",
            any: "cualquiera"
          };
        return r => {
          switch (r.code) {
            case "invalid_type":
              {
                const s = i[r.expected] ?? r.expected,
                  o = Yk(r.input),
                  a = i[o] ?? o;
                return /^[A-Z]/.test(r.expected) ? `Entrada inv\xE1lida: se esperaba instanceof ${r.expected}, recibido ${a}` : `Entrada inv\xE1lida: se esperaba ${s}, recibido ${a}`;
              }
            case "invalid_value":
              return r.values.length === 1 ? `Entrada inv\xE1lida: se esperaba ${ak(r.values[0])}` : `Opci\xF3n inv\xE1lida: se esperaba una de ${sm(r.values, "|")}`;
            case "too_big":
              {
                const s = r.inclusive ? "<=" : "<",
                  o = e(r.origin),
                  a = i[r.origin] ?? r.origin;
                return o ? `Demasiado grande: se esperaba que ${a ?? "valor"} tuviera ${s}${r.maximum.toString()} ${o.unit ?? "elementos"}` : `Demasiado grande: se esperaba que ${a ?? "valor"} fuera ${s}${r.maximum.toString()}`;
              }
            case "too_small":
              {
                const s = r.inclusive ? ">=" : ">",
                  o = e(r.origin),
                  a = i[r.origin] ?? r.origin;
                return o ? `Demasiado peque\xF1o: se esperaba que ${a} tuviera ${s}${r.minimum.toString()} ${o.unit}` : `Demasiado peque\xF1o: se esperaba que ${a} fuera ${s}${r.minimum.toString()}`;
              }
            case "invalid_format":
              {
                const s = r;
                return s.format === "starts_with" ? `Cadena inv\xE1lida: debe comenzar con "${s.prefix}"` : s.format === "ends_with" ? `Cadena inv\xE1lida: debe terminar en "${s.suffix}"` : s.format === "includes" ? `Cadena inv\xE1lida: debe incluir "${s.includes}"` : s.format === "regex" ? `Cadena inv\xE1lida: debe coincidir con el patr\xF3n ${s.pattern}` : `Inv\xE1lido ${n[s.format] ?? r.format}`;
              }
            case "not_multiple_of":
              return `N\xFAmero inv\xE1lido: debe ser m\xFAltiplo de ${r.divisor}`;
            case "unrecognized_keys":
              return `Llave${r.keys.length > 1 ? "s" : ""} desconocida${r.keys.length > 1 ? "s" : ""}: ${sm(r.keys, ", ")}`;
            case "invalid_key":
              return `Llave inv\xE1lida en ${i[r.origin] ?? r.origin}`;
            case "invalid_union":
              return "Entrada inv\xE1lida";
            case "invalid_element":
              return `Valor inv\xE1lido en ${i[r.origin] ?? r.origin}`;
            default:
              return "Entrada inv\xE1lida";
          }
        };
      };
    }
  });
function ki1() {
  return {
    localeError: qkd()
  };
}
var qkd,
  wi1 = L({
    "fa.js"() {
      E(), Sy(), qkd = () => {
        const t = {
          string: {
            unit: "\u06A9\u0627\u0631\u0627\u06A9\u062A\u0631",
            verb: "\u062F\u0627\u0634\u062A\u0647 \u0628\u0627\u0634\u062F"
          },
          file: {
            unit: "\u0628\u0627\u06CC\u062A",
            verb: "\u062F\u0627\u0634\u062A\u0647 \u0628\u0627\u0634\u062F"
          },
          array: {
            unit: "\u0622\u06CC\u062A\u0645",
            verb: "\u062F\u0627\u0634\u062A\u0647 \u0628\u0627\u0634\u062F"
          },
          set: {
            unit: "\u0622\u06CC\u062A\u0645",
            verb: "\u062F\u0627\u0634\u062A\u0647 \u0628\u0627\u0634\u062F"
          }
        };
        function e(r) {
          return t[r] ?? null;
        }
        const n = {
            regex: "\u0648\u0631\u0648\u062F\u06CC",
            email: "\u0622\u062F\u0631\u0633 \u0627\u06CC\u0645\u06CC\u0644",
            url: "URL",
            emoji: "\u0627\u06CC\u0645\u0648\u062C\u06CC",
            uuid: "UUID",
            uuidv4: "UUIDv4",
            uuidv6: "UUIDv6",
            nanoid: "nanoid",
            guid: "GUID",
            cuid: "cuid",
            cuid2: "cuid2",
            ulid: "ULID",
            xid: "XID",
            ksuid: "KSUID",
            datetime: "\u062A\u0627\u0631\u06CC\u062E \u0648 \u0632\u0645\u0627\u0646 \u0627\u06CC\u0632\u0648",
            date: "\u062A\u0627\u0631\u06CC\u062E \u0627\u06CC\u0632\u0648",
            time: "\u0632\u0645\u0627\u0646 \u0627\u06CC\u0632\u0648",
            duration: "\u0645\u062F\u062A \u0632\u0645\u0627\u0646 \u0627\u06CC\u0632\u0648",
            ipv4: "IPv4 \u0622\u062F\u0631\u0633",
            ipv6: "IPv6 \u0622\u062F\u0631\u0633",
            cidrv4: "IPv4 \u062F\u0627\u0645\u0646\u0647",
            cidrv6: "IPv6 \u062F\u0627\u0645\u0646\u0647",
            base64: "base64-encoded \u0631\u0634\u062A\u0647",
            base64url: "base64url-encoded \u0631\u0634\u062A\u0647",
            json_string: "JSON \u0631\u0634\u062A\u0647",
            e164: "E.164 \u0639\u062F\u062F",
            jwt: "JWT",
            template_literal: "\u0648\u0631\u0648\u062F\u06CC"
          },
          i = {
            nan: "NaN",
            number: "\u0639\u062F\u062F",
            array: "\u0622\u0631\u0627\u06CC\u0647"
          };
        return r => {
          switch (r.code) {
            case "invalid_type":
              {
                const s = i[r.expected] ?? r.expected,
                  o = Yk(r.input),
                  a = i[o] ?? o;
                return /^[A-Z]/.test(r.expected) ? `\u0648\u0631\u0648\u062F\u06CC \u0646\u0627\u0645\u0639\u062A\u0628\u0631: \u0645\u06CC\u200C\u0628\u0627\u06CC\u0633\u062A instanceof ${r.expected} \u0645\u06CC\u200C\u0628\u0648\u062F\u060C ${a} \u062F\u0631\u06CC\u0627\u0641\u062A \u0634\u062F` : `\u0648\u0631\u0648\u062F\u06CC \u0646\u0627\u0645\u0639\u062A\u0628\u0631: \u0645\u06CC\u200C\u0628\u0627\u06CC\u0633\u062A ${s} \u0645\u06CC\u200C\u0628\u0648\u062F\u060C ${a} \u062F\u0631\u06CC\u0627\u0641\u062A \u0634\u062F`;
              }
            case "invalid_value":
              return r.values.length === 1 ? `\u0648\u0631\u0648\u062F\u06CC \u0646\u0627\u0645\u0639\u062A\u0628\u0631: \u0645\u06CC\u200C\u0628\u0627\u06CC\u0633\u062A ${ak(r.values[0])} \u0645\u06CC\u200C\u0628\u0648\u062F` : `\u06AF\u0632\u06CC\u0646\u0647 \u0646\u0627\u0645\u0639\u062A\u0628\u0631: \u0645\u06CC\u200C\u0628\u0627\u06CC\u0633\u062A \u06CC\u06A9\u06CC \u0627\u0632 ${sm(r.values, "|")} \u0645\u06CC\u200C\u0628\u0648\u062F`;
            case "too_big":
              {
                const s = r.inclusive ? "<=" : "<",
                  o = e(r.origin);
                return o ? `\u062E\u06CC\u0644\u06CC \u0628\u0632\u0631\u06AF: ${r.origin ?? "\u0645\u0642\u062F\u0627\u0631"} \u0628\u0627\u06CC\u062F ${s}${r.maximum.toString()} ${o.unit ?? "\u0639\u0646\u0635\u0631"} \u0628\u0627\u0634\u062F` : `\u062E\u06CC\u0644\u06CC \u0628\u0632\u0631\u06AF: ${r.origin ?? "\u0645\u0642\u062F\u0627\u0631"} \u0628\u0627\u06CC\u062F ${s}${r.maximum.toString()} \u0628\u0627\u0634\u062F`;
              }
            case "too_small":
              {
                const s = r.inclusive ? ">=" : ">",
                  o = e(r.origin);
                return o ? `\u062E\u06CC\u0644\u06CC \u06A9\u0648\u0686\u06A9: ${r.origin} \u0628\u0627\u06CC\u062F ${s}${r.minimum.toString()} ${o.unit} \u0628\u0627\u0634\u062F` : `\u062E\u06CC\u0644\u06CC \u06A9\u0648\u0686\u06A9: ${r.origin} \u0628\u0627\u06CC\u062F ${s}${r.minimum.toString()} \u0628\u0627\u0634\u062F`;
              }
            case "invalid_format":
              {
                const s = r;
                return s.format === "starts_with" ? `\u0631\u0634\u062A\u0647 \u0646\u0627\u0645\u0639\u062A\u0628\u0631: \u0628\u0627\u06CC\u062F \u0628\u0627 "${s.prefix}" \u0634\u0631\u0648\u0639 \u0634\u0648\u062F` : s.format === "ends_with" ? `\u0631\u0634\u062A\u0647 \u0646\u0627\u0645\u0639\u062A\u0628\u0631: \u0628\u0627\u06CC\u062F \u0628\u0627 "${s.suffix}" \u062A\u0645\u0627\u0645 \u0634\u0648\u062F` : s.format === "includes" ? `\u0631\u0634\u062A\u0647 \u0646\u0627\u0645\u0639\u062A\u0628\u0631: \u0628\u0627\u06CC\u062F \u0634\u0627\u0645\u0644 "${s.includes}" \u0628\u0627\u0634\u062F` : s.format === "regex" ? `\u0631\u0634\u062A\u0647 \u0646\u0627\u0645\u0639\u062A\u0628\u0631: \u0628\u0627\u06CC\u062F \u0628\u0627 \u0627\u0644\u06AF\u0648\u06CC ${s.pattern} \u0645\u0637\u0627\u0628\u0642\u062A \u062F\u0627\u0634\u062A\u0647 \u0628\u0627\u0634\u062F` : `${n[s.format] ?? r.format} \u0646\u0627\u0645\u0639\u062A\u0628\u0631`;
              }
            case "not_multiple_of":
              return `\u0639\u062F\u062F \u0646\u0627\u0645\u0639\u062A\u0628\u0631: \u0628\u0627\u06CC\u062F \u0645\u0636\u0631\u0628 ${r.divisor} \u0628\u0627\u0634\u062F`;
            case "unrecognized_keys":
              return `\u06A9\u0644\u06CC\u062F${r.keys.length > 1 ? "\u0647\u0627\u06CC" : ""} \u0646\u0627\u0634\u0646\u0627\u0633: ${sm(r.keys, ", ")}`;
            case "invalid_key":
              return `\u06A9\u0644\u06CC\u062F \u0646\u0627\u0634\u0646\u0627\u0633 \u062F\u0631 ${r.origin}`;
            case "invalid_union":
              return "\u0648\u0631\u0648\u062F\u06CC \u0646\u0627\u0645\u0639\u062A\u0628\u0631";
            case "invalid_element":
              return `\u0645\u0642\u062F\u0627\u0631 \u0646\u0627\u0645\u0639\u062A\u0628\u0631 \u062F\u0631 ${r.origin}`;
            default:
              return "\u0648\u0631\u0648\u062F\u06CC \u0646\u0627\u0645\u0639\u062A\u0628\u0631";
          }
        };
      };
    }
  });
function Ci1() {
  return {
    localeError: zkd()
  };
}