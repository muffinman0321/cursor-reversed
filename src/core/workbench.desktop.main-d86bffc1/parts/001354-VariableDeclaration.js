var pOu,
  $4v = W({
    "fi.js"() {
      I(), Pv(), pOu = () => {
        const e = {
          string: {
            unit: "merkki\xE4",
            subject: "merkkijonon"
          },
          file: {
            unit: "tavua",
            subject: "tiedoston"
          },
          array: {
            unit: "alkiota",
            subject: "listan"
          },
          set: {
            unit: "alkiota",
            subject: "joukon"
          },
          number: {
            unit: "",
            subject: "luvun"
          },
          bigint: {
            unit: "",
            subject: "suuren kokonaisluvun"
          },
          int: {
            unit: "",
            subject: "kokonaisluvun"
          },
          date: {
            unit: "",
            subject: "p\xE4iv\xE4m\xE4\xE4r\xE4n"
          }
        };
        function t(r) {
          return e[r] ?? null;
        }
        const n = {
            regex: "s\xE4\xE4nn\xF6llinen lauseke",
            email: "s\xE4hk\xF6postiosoite",
            url: "URL-osoite",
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
            datetime: "ISO-aikaleima",
            date: "ISO-p\xE4iv\xE4m\xE4\xE4r\xE4",
            time: "ISO-aika",
            duration: "ISO-kesto",
            ipv4: "IPv4-osoite",
            ipv6: "IPv6-osoite",
            cidrv4: "IPv4-alue",
            cidrv6: "IPv6-alue",
            base64: "base64-koodattu merkkijono",
            base64url: "base64url-koodattu merkkijono",
            json_string: "JSON-merkkijono",
            e164: "E.164-luku",
            jwt: "JWT",
            template_literal: "templaattimerkkijono"
          },
          i = {
            nan: "NaN"
          };
        return r => {
          switch (r.code) {
            case "invalid_type":
              {
                const s = i[r.expected] ?? r.expected,
                  o = Iy(r.input),
                  a = i[o] ?? o;
                return /^[A-Z]/.test(r.expected) ? `Virheellinen tyyppi: odotettiin instanceof ${r.expected}, oli ${a}` : `Virheellinen tyyppi: odotettiin ${s}, oli ${a}`;
              }
            case "invalid_value":
              return r.values.length === 1 ? `Virheellinen sy\xF6te: t\xE4ytyy olla ${Kb(r.values[0])}` : `Virheellinen valinta: t\xE4ytyy olla yksi seuraavista: ${kh(r.values, "|")}`;
            case "too_big":
              {
                const s = r.inclusive ? "<=" : "<",
                  o = t(r.origin);
                return o ? `Liian suuri: ${o.subject} t\xE4ytyy olla ${s}${r.maximum.toString()} ${o.unit}`.trim() : `Liian suuri: arvon t\xE4ytyy olla ${s}${r.maximum.toString()}`;
              }
            case "too_small":
              {
                const s = r.inclusive ? ">=" : ">",
                  o = t(r.origin);
                return o ? `Liian pieni: ${o.subject} t\xE4ytyy olla ${s}${r.minimum.toString()} ${o.unit}`.trim() : `Liian pieni: arvon t\xE4ytyy olla ${s}${r.minimum.toString()}`;
              }
            case "invalid_format":
              {
                const s = r;
                return s.format === "starts_with" ? `Virheellinen sy\xF6te: t\xE4ytyy alkaa "${s.prefix}"` : s.format === "ends_with" ? `Virheellinen sy\xF6te: t\xE4ytyy loppua "${s.suffix}"` : s.format === "includes" ? `Virheellinen sy\xF6te: t\xE4ytyy sis\xE4lt\xE4\xE4 "${s.includes}"` : s.format === "regex" ? `Virheellinen sy\xF6te: t\xE4ytyy vastata s\xE4\xE4nn\xF6llist\xE4 lauseketta ${s.pattern}` : `Virheellinen ${n[s.format] ?? r.format}`;
              }
            case "not_multiple_of":
              return `Virheellinen luku: t\xE4ytyy olla luvun ${r.divisor} monikerta`;
            case "unrecognized_keys":
              return `${r.keys.length > 1 ? "Tuntemattomat avaimet" : "Tuntematon avain"}: ${kh(r.keys, ", ")}`;
            case "invalid_key":
              return "Virheellinen avain tietueessa";
            case "invalid_union":
              return "Virheellinen unioni";
            case "invalid_element":
              return "Virheellinen arvo joukossa";
            default:
              return "Virheellinen sy\xF6te";
          }
        };
      };
    }
  });
function H4v() {
  return {
    localeError: mOu()
  };
}
var mOu,
  W4v = W({
    "fr.js"() {
      I(), Pv(), mOu = () => {
        const e = {
          string: {
            unit: "caract\xE8res",
            verb: "avoir"
          },
          file: {
            unit: "octets",
            verb: "avoir"
          },
          array: {
            unit: "\xE9l\xE9ments",
            verb: "avoir"
          },
          set: {
            unit: "\xE9l\xE9ments",
            verb: "avoir"
          }
        };
        function t(r) {
          return e[r] ?? null;
        }
        const n = {
            regex: "entr\xE9e",
            email: "adresse e-mail",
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
            datetime: "date et heure ISO",
            date: "date ISO",
            time: "heure ISO",
            duration: "dur\xE9e ISO",
            ipv4: "adresse IPv4",
            ipv6: "adresse IPv6",
            cidrv4: "plage IPv4",
            cidrv6: "plage IPv6",
            base64: "cha\xEEne encod\xE9e en base64",
            base64url: "cha\xEEne encod\xE9e en base64url",
            json_string: "cha\xEEne JSON",
            e164: "num\xE9ro E.164",
            jwt: "JWT",
            template_literal: "entr\xE9e"
          },
          i = {
            nan: "NaN",
            number: "nombre",
            array: "tableau"
          };
        return r => {
          switch (r.code) {
            case "invalid_type":
              {
                const s = i[r.expected] ?? r.expected,
                  o = Iy(r.input),
                  a = i[o] ?? o;
                return /^[A-Z]/.test(r.expected) ? `Entr\xE9e invalide : instanceof ${r.expected} attendu, ${a} re\xE7u` : `Entr\xE9e invalide : ${s} attendu, ${a} re\xE7u`;
              }
            case "invalid_value":
              return r.values.length === 1 ? `Entr\xE9e invalide : ${Kb(r.values[0])} attendu` : `Option invalide : une valeur parmi ${kh(r.values, "|")} attendue`;
            case "too_big":
              {
                const s = r.inclusive ? "<=" : "<",
                  o = t(r.origin);
                return o ? `Trop grand : ${r.origin ?? "valeur"} doit ${o.verb} ${s}${r.maximum.toString()} ${o.unit ?? "\xE9l\xE9ment(s)"}` : `Trop grand : ${r.origin ?? "valeur"} doit \xEAtre ${s}${r.maximum.toString()}`;
              }
            case "too_small":
              {
                const s = r.inclusive ? ">=" : ">",
                  o = t(r.origin);
                return o ? `Trop petit : ${r.origin} doit ${o.verb} ${s}${r.minimum.toString()} ${o.unit}` : `Trop petit : ${r.origin} doit \xEAtre ${s}${r.minimum.toString()}`;
              }
            case "invalid_format":
              {
                const s = r;
                return s.format === "starts_with" ? `Cha\xEEne invalide : doit commencer par "${s.prefix}"` : s.format === "ends_with" ? `Cha\xEEne invalide : doit se terminer par "${s.suffix}"` : s.format === "includes" ? `Cha\xEEne invalide : doit inclure "${s.includes}"` : s.format === "regex" ? `Cha\xEEne invalide : doit correspondre au mod\xE8le ${s.pattern}` : `${n[s.format] ?? r.format} invalide`;
              }
            case "not_multiple_of":
              return `Nombre invalide : doit \xEAtre un multiple de ${r.divisor}`;
            case "unrecognized_keys":
              return `Cl\xE9${r.keys.length > 1 ? "s" : ""} non reconnue${r.keys.length > 1 ? "s" : ""} : ${kh(r.keys, ", ")}`;
            case "invalid_key":
              return `Cl\xE9 invalide dans ${r.origin}`;
            case "invalid_union":
              return "Entr\xE9e invalide";
            case "invalid_element":
              return `Valeur invalide dans ${r.origin}`;
            default:
              return "Entr\xE9e invalide";
          }
        };
      };
    }
  });
function G4v() {
  return {
    localeError: gOu()
  };
}
var gOu,
  j4v = W({
    "fr-CA.js"() {
      I(), Pv(), gOu = () => {
        const e = {
          string: {
            unit: "caract\xE8res",
            verb: "avoir"
          },
          file: {
            unit: "octets",
            verb: "avoir"
          },
          array: {
            unit: "\xE9l\xE9ments",
            verb: "avoir"
          },
          set: {
            unit: "\xE9l\xE9ments",
            verb: "avoir"
          }
        };
        function t(r) {
          return e[r] ?? null;
        }
        const n = {
            regex: "entr\xE9e",
            email: "adresse courriel",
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
            datetime: "date-heure ISO",
            date: "date ISO",
            time: "heure ISO",
            duration: "dur\xE9e ISO",
            ipv4: "adresse IPv4",
            ipv6: "adresse IPv6",
            cidrv4: "plage IPv4",
            cidrv6: "plage IPv6",
            base64: "cha\xEEne encod\xE9e en base64",
            base64url: "cha\xEEne encod\xE9e en base64url",
            json_string: "cha\xEEne JSON",
            e164: "num\xE9ro E.164",
            jwt: "JWT",
            template_literal: "entr\xE9e"
          },
          i = {
            nan: "NaN"
          };
        return r => {
          switch (r.code) {
            case "invalid_type":
              {
                const s = i[r.expected] ?? r.expected,
                  o = Iy(r.input),
                  a = i[o] ?? o;
                return /^[A-Z]/.test(r.expected) ? `Entr\xE9e invalide : attendu instanceof ${r.expected}, re\xE7u ${a}` : `Entr\xE9e invalide : attendu ${s}, re\xE7u ${a}`;
              }
            case "invalid_value":
              return r.values.length === 1 ? `Entr\xE9e invalide : attendu ${Kb(r.values[0])}` : `Option invalide : attendu l'une des valeurs suivantes ${kh(r.values, "|")}`;
            case "too_big":
              {
                const s = r.inclusive ? "\u2264" : "<",
                  o = t(r.origin);
                return o ? `Trop grand : attendu que ${r.origin ?? "la valeur"} ait ${s}${r.maximum.toString()} ${o.unit}` : `Trop grand : attendu que ${r.origin ?? "la valeur"} soit ${s}${r.maximum.toString()}`;
              }
            case "too_small":
              {
                const s = r.inclusive ? "\u2265" : ">",
                  o = t(r.origin);
                return o ? `Trop petit : attendu que ${r.origin} ait ${s}${r.minimum.toString()} ${o.unit}` : `Trop petit : attendu que ${r.origin} soit ${s}${r.minimum.toString()}`;
              }
            case "invalid_format":
              {
                const s = r;
                return s.format === "starts_with" ? `Cha\xEEne invalide : doit commencer par "${s.prefix}"` : s.format === "ends_with" ? `Cha\xEEne invalide : doit se terminer par "${s.suffix}"` : s.format === "includes" ? `Cha\xEEne invalide : doit inclure "${s.includes}"` : s.format === "regex" ? `Cha\xEEne invalide : doit correspondre au motif ${s.pattern}` : `${n[s.format] ?? r.format} invalide`;
              }
            case "not_multiple_of":
              return `Nombre invalide : doit \xEAtre un multiple de ${r.divisor}`;
            case "unrecognized_keys":
              return `Cl\xE9${r.keys.length > 1 ? "s" : ""} non reconnue${r.keys.length > 1 ? "s" : ""} : ${kh(r.keys, ", ")}`;
            case "invalid_key":
              return `Cl\xE9 invalide dans ${r.origin}`;
            case "invalid_union":
              return "Entr\xE9e invalide";
            case "invalid_element":
              return `Valeur invalide dans ${r.origin}`;
            default:
              return "Entr\xE9e invalide";
          }
        };
      };
    }
  });
function V4v() {
  return {
    localeError: fOu()
  };
}
var fOu,
  q4v = W({
    "he.js"() {
      I(), Pv(), fOu = () => {
        const e = {
            string: {
              label: "\u05DE\u05D7\u05E8\u05D5\u05D6\u05EA",
              gender: "f"
            },
            number: {
              label: "\u05DE\u05E1\u05E4\u05E8",
              gender: "m"
            },
            boolean: {
              label: "\u05E2\u05E8\u05DA \u05D1\u05D5\u05DC\u05D9\u05D0\u05E0\u05D9",
              gender: "m"
            },
            bigint: {
              label: "BigInt",
              gender: "m"
            },
            date: {
              label: "\u05EA\u05D0\u05E8\u05D9\u05DA",
              gender: "m"
            },
            array: {
              label: "\u05DE\u05E2\u05E8\u05DA",
              gender: "m"
            },
            object: {
              label: "\u05D0\u05D5\u05D1\u05D9\u05D9\u05E7\u05D8",
              gender: "m"
            },
            null: {
              label: "\u05E2\u05E8\u05DA \u05E8\u05D9\u05E7 (null)",
              gender: "m"
            },
            undefined: {
              label: "\u05E2\u05E8\u05DA \u05DC\u05D0 \u05DE\u05D5\u05D2\u05D3\u05E8 (undefined)",
              gender: "m"
            },
            symbol: {
              label: "\u05E1\u05D9\u05DE\u05D1\u05D5\u05DC (Symbol)",
              gender: "m"
            },
            function: {
              label: "\u05E4\u05D5\u05E0\u05E7\u05E6\u05D9\u05D4",
              gender: "f"
            },
            map: {
              label: "\u05DE\u05E4\u05D4 (Map)",
              gender: "f"
            },
            set: {
              label: "\u05E7\u05D1\u05D5\u05E6\u05D4 (Set)",
              gender: "f"
            },
            file: {
              label: "\u05E7\u05D5\u05D1\u05E5",
              gender: "m"
            },
            promise: {
              label: "Promise",
              gender: "m"
            },
            NaN: {
              label: "NaN",
              gender: "m"
            },
            unknown: {
              label: "\u05E2\u05E8\u05DA \u05DC\u05D0 \u05D9\u05D3\u05D5\u05E2",
              gender: "m"
            },
            value: {
              label: "\u05E2\u05E8\u05DA",
              gender: "m"
            }
          },
          t = {
            string: {
              unit: "\u05EA\u05D5\u05D5\u05D9\u05DD",
              shortLabel: "\u05E7\u05E6\u05E8",
              longLabel: "\u05D0\u05E8\u05D5\u05DA"
            },
            file: {
              unit: "\u05D1\u05D9\u05D9\u05D8\u05D9\u05DD",
              shortLabel: "\u05E7\u05D8\u05DF",
              longLabel: "\u05D2\u05D3\u05D5\u05DC"
            },
            array: {
              unit: "\u05E4\u05E8\u05D9\u05D8\u05D9\u05DD",
              shortLabel: "\u05E7\u05D8\u05DF",
              longLabel: "\u05D2\u05D3\u05D5\u05DC"
            },
            set: {
              unit: "\u05E4\u05E8\u05D9\u05D8\u05D9\u05DD",
              shortLabel: "\u05E7\u05D8\u05DF",
              longLabel: "\u05D2\u05D3\u05D5\u05DC"
            },
            number: {
              unit: "",
              shortLabel: "\u05E7\u05D8\u05DF",
              longLabel: "\u05D2\u05D3\u05D5\u05DC"
            }
          },
          n = l => l ? e[l] : void 0,
          i = l => {
            const u = n(l);
            return u ? u.label : l ?? e.unknown.label;
          },
          r = l => `\u05D4${i(l)}`,
          s = l => (n(l)?.gender ?? "m") === "f" ? "\u05E6\u05E8\u05D9\u05DB\u05D4 \u05DC\u05D4\u05D9\u05D5\u05EA" : "\u05E6\u05E8\u05D9\u05DA \u05DC\u05D4\u05D9\u05D5\u05EA",
          o = l => l ? t[l] ?? null : null,
          a = {
            regex: {
              label: "\u05E7\u05DC\u05D8",
              gender: "m"
            },
            email: {
              label: "\u05DB\u05EA\u05D5\u05D1\u05EA \u05D0\u05D9\u05DE\u05D9\u05D9\u05DC",
              gender: "f"
            },
            url: {
              label: "\u05DB\u05EA\u05D5\u05D1\u05EA \u05E8\u05E9\u05EA",
              gender: "f"
            },
            emoji: {
              label: "\u05D0\u05D9\u05DE\u05D5\u05D2'\u05D9",
              gender: "m"
            },
            uuid: {
              label: "UUID",
              gender: "m"
            },
            nanoid: {
              label: "nanoid",
              gender: "m"
            },
            guid: {
              label: "GUID",
              gender: "m"
            },
            cuid: {
              label: "cuid",
              gender: "m"
            },
            cuid2: {
              label: "cuid2",
              gender: "m"
            },
            ulid: {
              label: "ULID",
              gender: "m"
            },
            xid: {
              label: "XID",
              gender: "m"
            },
            ksuid: {
              label: "KSUID",
              gender: "m"
            },
            datetime: {
              label: "\u05EA\u05D0\u05E8\u05D9\u05DA \u05D5\u05D6\u05DE\u05DF ISO",
              gender: "m"
            },
            date: {
              label: "\u05EA\u05D0\u05E8\u05D9\u05DA ISO",
              gender: "m"
            },
            time: {
              label: "\u05D6\u05DE\u05DF ISO",
              gender: "m"
            },
            duration: {
              label: "\u05DE\u05E9\u05DA \u05D6\u05DE\u05DF ISO",
              gender: "m"
            },
            ipv4: {
              label: "\u05DB\u05EA\u05D5\u05D1\u05EA IPv4",
              gender: "f"
            },
            ipv6: {
              label: "\u05DB\u05EA\u05D5\u05D1\u05EA IPv6",
              gender: "f"
            },
            cidrv4: {
              label: "\u05D8\u05D5\u05D5\u05D7 IPv4",
              gender: "m"
            },
            cidrv6: {
              label: "\u05D8\u05D5\u05D5\u05D7 IPv6",
              gender: "m"
            },
            base64: {
              label: "\u05DE\u05D7\u05E8\u05D5\u05D6\u05EA \u05D1\u05D1\u05E1\u05D9\u05E1 64",
              gender: "f"
            },
            base64url: {
              label: "\u05DE\u05D7\u05E8\u05D5\u05D6\u05EA \u05D1\u05D1\u05E1\u05D9\u05E1 64 \u05DC\u05DB\u05EA\u05D5\u05D1\u05D5\u05EA \u05E8\u05E9\u05EA",
              gender: "f"
            },
            json_string: {
              label: "\u05DE\u05D7\u05E8\u05D5\u05D6\u05EA JSON",
              gender: "f"
            },
            e164: {
              label: "\u05DE\u05E1\u05E4\u05E8 E.164",
              gender: "m"
            },
            jwt: {
              label: "JWT",
              gender: "m"
            },
            ends_with: {
              label: "\u05E7\u05DC\u05D8",
              gender: "m"
            },
            includes: {
              label: "\u05E7\u05DC\u05D8",
              gender: "m"
            },
            lowercase: {
              label: "\u05E7\u05DC\u05D8",
              gender: "m"
            },
            starts_with: {
              label: "\u05E7\u05DC\u05D8",
              gender: "m"
            },
            uppercase: {
              label: "\u05E7\u05DC\u05D8",
              gender: "m"
            }
          },
          c = {
            nan: "NaN"
          };
        return l => {
          switch (l.code) {
            case "invalid_type":
              {
                const u = l.expected,
                  h = c[u ?? ""] ?? i(u),
                  p = Iy(l.input),
                  g = c[p] ?? e[p]?.label ?? p;
                return /^[A-Z]/.test(l.expected) ? `\u05E7\u05DC\u05D8 \u05DC\u05D0 \u05EA\u05E7\u05D9\u05DF: \u05E6\u05E8\u05D9\u05DA \u05DC\u05D4\u05D9\u05D5\u05EA instanceof ${l.expected}, \u05D4\u05EA\u05E7\u05D1\u05DC ${g}` : `\u05E7\u05DC\u05D8 \u05DC\u05D0 \u05EA\u05E7\u05D9\u05DF: \u05E6\u05E8\u05D9\u05DA \u05DC\u05D4\u05D9\u05D5\u05EA ${h}, \u05D4\u05EA\u05E7\u05D1\u05DC ${g}`;
              }
            case "invalid_value":
              {
                if (l.values.length === 1) return `\u05E2\u05E8\u05DA \u05DC\u05D0 \u05EA\u05E7\u05D9\u05DF: \u05D4\u05E2\u05E8\u05DA \u05D7\u05D9\u05D9\u05D1 \u05DC\u05D4\u05D9\u05D5\u05EA ${Kb(l.values[0])}`;
                const u = l.values.map(g => Kb(g));
                if (l.values.length === 2) return `\u05E2\u05E8\u05DA \u05DC\u05D0 \u05EA\u05E7\u05D9\u05DF: \u05D4\u05D0\u05E4\u05E9\u05E8\u05D5\u05D9\u05D5\u05EA \u05D4\u05DE\u05EA\u05D0\u05D9\u05DE\u05D5\u05EA \u05D4\u05DF ${u[0]} \u05D0\u05D5 ${u[1]}`;
                const h = u[u.length - 1];
                return `\u05E2\u05E8\u05DA \u05DC\u05D0 \u05EA\u05E7\u05D9\u05DF: \u05D4\u05D0\u05E4\u05E9\u05E8\u05D5\u05D9\u05D5\u05EA \u05D4\u05DE\u05EA\u05D0\u05D9\u05DE\u05D5\u05EA \u05D4\u05DF ${u.slice(0, -1).join(", ")} \u05D0\u05D5 ${h}`;
              }
            case "too_big":
              {
                const u = o(l.origin),
                  h = r(l.origin ?? "value");
                if (l.origin === "string") return `${u?.longLabel ?? "\u05D0\u05E8\u05D5\u05DA"} \u05DE\u05D3\u05D9: ${h} \u05E6\u05E8\u05D9\u05DB\u05D4 \u05DC\u05D4\u05DB\u05D9\u05DC ${l.maximum.toString()} ${u?.unit ?? ""} ${l.inclusive ? "\u05D0\u05D5 \u05E4\u05D7\u05D5\u05EA" : "\u05DC\u05DB\u05DC \u05D4\u05D9\u05D5\u05EA\u05E8"}`.trim();
                if (l.origin === "number") {
                  const f = l.inclusive ? `\u05E7\u05D8\u05DF \u05D0\u05D5 \u05E9\u05D5\u05D5\u05D4 \u05DC-${l.maximum}` : `\u05E7\u05D8\u05DF \u05DE-${l.maximum}`;
                  return `\u05D2\u05D3\u05D5\u05DC \u05DE\u05D3\u05D9: ${h} \u05E6\u05E8\u05D9\u05DA \u05DC\u05D4\u05D9\u05D5\u05EA ${f}`;
                }
                if (l.origin === "array" || l.origin === "set") {
                  const f = l.origin === "set" ? "\u05E6\u05E8\u05D9\u05DB\u05D4" : "\u05E6\u05E8\u05D9\u05DA",
                    v = l.inclusive ? `${l.maximum} ${u?.unit ?? ""} \u05D0\u05D5 \u05E4\u05D7\u05D5\u05EA` : `\u05E4\u05D7\u05D5\u05EA \u05DE-${l.maximum} ${u?.unit ?? ""}`;
                  return `\u05D2\u05D3\u05D5\u05DC \u05DE\u05D3\u05D9: ${h} ${f} \u05DC\u05D4\u05DB\u05D9\u05DC ${v}`.trim();
                }
                const p = l.inclusive ? "<=" : "<",
                  g = s(l.origin ?? "value");
                return u?.unit ? `${u.longLabel} \u05DE\u05D3\u05D9: ${h} ${g} ${p}${l.maximum.toString()} ${u.unit}` : `${u?.longLabel ?? "\u05D2\u05D3\u05D5\u05DC"} \u05DE\u05D3\u05D9: ${h} ${g} ${p}${l.maximum.toString()}`;
              }
            case "too_small":
              {
                const u = o(l.origin),
                  h = r(l.origin ?? "value");
                if (l.origin === "string") return `${u?.shortLabel ?? "\u05E7\u05E6\u05E8"} \u05DE\u05D3\u05D9: ${h} \u05E6\u05E8\u05D9\u05DB\u05D4 \u05DC\u05D4\u05DB\u05D9\u05DC ${l.minimum.toString()} ${u?.unit ?? ""} ${l.inclusive ? "\u05D0\u05D5 \u05D9\u05D5\u05EA\u05E8" : "\u05DC\u05E4\u05D7\u05D5\u05EA"}`.trim();
                if (l.origin === "number") {
                  const f = l.inclusive ? `\u05D2\u05D3\u05D5\u05DC \u05D0\u05D5 \u05E9\u05D5\u05D5\u05D4 \u05DC-${l.minimum}` : `\u05D2\u05D3\u05D5\u05DC \u05DE-${l.minimum}`;
                  return `\u05E7\u05D8\u05DF \u05DE\u05D3\u05D9: ${h} \u05E6\u05E8\u05D9\u05DA \u05DC\u05D4\u05D9\u05D5\u05EA ${f}`;
                }
                if (l.origin === "array" || l.origin === "set") {
                  const f = l.origin === "set" ? "\u05E6\u05E8\u05D9\u05DB\u05D4" : "\u05E6\u05E8\u05D9\u05DA";
                  if (l.minimum === 1 && l.inclusive) {
                    const b = (l.origin === "set", "\u05DC\u05E4\u05D7\u05D5\u05EA \u05E4\u05E8\u05D9\u05D8 \u05D0\u05D7\u05D3");
                    return `\u05E7\u05D8\u05DF \u05DE\u05D3\u05D9: ${h} ${f} \u05DC\u05D4\u05DB\u05D9\u05DC ${b}`;
                  }
                  const v = l.inclusive ? `${l.minimum} ${u?.unit ?? ""} \u05D0\u05D5 \u05D9\u05D5\u05EA\u05E8` : `\u05D9\u05D5\u05EA\u05E8 \u05DE-${l.minimum} ${u?.unit ?? ""}`;
                  return `\u05E7\u05D8\u05DF \u05DE\u05D3\u05D9: ${h} ${f} \u05DC\u05D4\u05DB\u05D9\u05DC ${v}`.trim();
                }
                const p = l.inclusive ? ">=" : ">",
                  g = s(l.origin ?? "value");
                return u?.unit ? `${u.shortLabel} \u05DE\u05D3\u05D9: ${h} ${g} ${p}${l.minimum.toString()} ${u.unit}` : `${u?.shortLabel ?? "\u05E7\u05D8\u05DF"} \u05DE\u05D3\u05D9: ${h} ${g} ${p}${l.minimum.toString()}`;
              }
            case "invalid_format":
              {
                const u = l;
                if (u.format === "starts_with") return `\u05D4\u05DE\u05D7\u05E8\u05D5\u05D6\u05EA \u05D7\u05D9\u05D9\u05D1\u05EA \u05DC\u05D4\u05EA\u05D7\u05D9\u05DC \u05D1 "${u.prefix}"`;
                if (u.format === "ends_with") return `\u05D4\u05DE\u05D7\u05E8\u05D5\u05D6\u05EA \u05D7\u05D9\u05D9\u05D1\u05EA \u05DC\u05D4\u05E1\u05EA\u05D9\u05D9\u05DD \u05D1 "${u.suffix}"`;
                if (u.format === "includes") return `\u05D4\u05DE\u05D7\u05E8\u05D5\u05D6\u05EA \u05D7\u05D9\u05D9\u05D1\u05EA \u05DC\u05DB\u05DC\u05D5\u05DC "${u.includes}"`;
                if (u.format === "regex") return `\u05D4\u05DE\u05D7\u05E8\u05D5\u05D6\u05EA \u05D7\u05D9\u05D9\u05D1\u05EA \u05DC\u05D4\u05EA\u05D0\u05D9\u05DD \u05DC\u05EA\u05D1\u05E0\u05D9\u05EA ${u.pattern}`;
                const h = a[u.format],
                  p = h?.label ?? u.format,
                  f = (h?.gender ?? "m") === "f" ? "\u05EA\u05E7\u05D9\u05E0\u05D4" : "\u05EA\u05E7\u05D9\u05DF";
                return `${p} \u05DC\u05D0 ${f}`;
              }
            case "not_multiple_of":
              return `\u05DE\u05E1\u05E4\u05E8 \u05DC\u05D0 \u05EA\u05E7\u05D9\u05DF: \u05D7\u05D9\u05D9\u05D1 \u05DC\u05D4\u05D9\u05D5\u05EA \u05DE\u05DB\u05E4\u05DC\u05D4 \u05E9\u05DC ${l.divisor}`;
            case "unrecognized_keys":
              return `\u05DE\u05E4\u05EA\u05D7${l.keys.length > 1 ? "\u05D5\u05EA" : ""} \u05DC\u05D0 \u05DE\u05D6\u05D5\u05D4${l.keys.length > 1 ? "\u05D9\u05DD" : "\u05D4"}: ${kh(l.keys, ", ")}`;
            case "invalid_key":
              return "\u05E9\u05D3\u05D4 \u05DC\u05D0 \u05EA\u05E7\u05D9\u05DF \u05D1\u05D0\u05D5\u05D1\u05D9\u05D9\u05E7\u05D8";
            case "invalid_union":
              return "\u05E7\u05DC\u05D8 \u05DC\u05D0 \u05EA\u05E7\u05D9\u05DF";
            case "invalid_element":
              return `\u05E2\u05E8\u05DA \u05DC\u05D0 \u05EA\u05E7\u05D9\u05DF \u05D1${r(l.origin ?? "array")}`;
            default:
              return "\u05E7\u05DC\u05D8 \u05DC\u05D0 \u05EA\u05E7\u05D9\u05DF";
          }
        };
      };
    }
  });
function z4v() {
  return {
    localeError: vOu()
  };
}
var vOu,
  K4v = W({
    "hu.js"() {
      I(), Pv(), vOu = () => {
        const e = {
          string: {
            unit: "karakter",
            verb: "legyen"
          },
          file: {
            unit: "byte",
            verb: "legyen"
          },
          array: {
            unit: "elem",
            verb: "legyen"
          },
          set: {
            unit: "elem",
            verb: "legyen"
          }
        };
        function t(r) {
          return e[r] ?? null;
        }
        const n = {
            regex: "bemenet",
            email: "email c\xEDm",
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
            datetime: "ISO id\u0151b\xE9lyeg",
            date: "ISO d\xE1tum",
            time: "ISO id\u0151",
            duration: "ISO id\u0151intervallum",
            ipv4: "IPv4 c\xEDm",
            ipv6: "IPv6 c\xEDm",
            cidrv4: "IPv4 tartom\xE1ny",
            cidrv6: "IPv6 tartom\xE1ny",
            base64: "base64-k\xF3dolt string",
            base64url: "base64url-k\xF3dolt string",
            json_string: "JSON string",
            e164: "E.164 sz\xE1m",
            jwt: "JWT",
            template_literal: "bemenet"
          },
          i = {
            nan: "NaN",
            number: "sz\xE1m",
            array: "t\xF6mb"
          };
        return r => {
          switch (r.code) {
            case "invalid_type":
              {
                const s = i[r.expected] ?? r.expected,
                  o = Iy(r.input),
                  a = i[o] ?? o;
                return /^[A-Z]/.test(r.expected) ? `\xC9rv\xE9nytelen bemenet: a v\xE1rt \xE9rt\xE9k instanceof ${r.expected}, a kapott \xE9rt\xE9k ${a}` : `\xC9rv\xE9nytelen bemenet: a v\xE1rt \xE9rt\xE9k ${s}, a kapott \xE9rt\xE9k ${a}`;
              }
            case "invalid_value":
              return r.values.length === 1 ? `\xC9rv\xE9nytelen bemenet: a v\xE1rt \xE9rt\xE9k ${Kb(r.values[0])}` : `\xC9rv\xE9nytelen opci\xF3: valamelyik \xE9rt\xE9k v\xE1rt ${kh(r.values, "|")}`;
            case "too_big":
              {
                const s = r.inclusive ? "<=" : "<",
                  o = t(r.origin);
                return o ? `T\xFAl nagy: ${r.origin ?? "\xE9rt\xE9k"} m\xE9rete t\xFAl nagy ${s}${r.maximum.toString()} ${o.unit ?? "elem"}` : `T\xFAl nagy: a bemeneti \xE9rt\xE9k ${r.origin ?? "\xE9rt\xE9k"} t\xFAl nagy: ${s}${r.maximum.toString()}`;
              }
            case "too_small":
              {
                const s = r.inclusive ? ">=" : ">",
                  o = t(r.origin);
                return o ? `T\xFAl kicsi: a bemeneti \xE9rt\xE9k ${r.origin} m\xE9rete t\xFAl kicsi ${s}${r.minimum.toString()} ${o.unit}` : `T\xFAl kicsi: a bemeneti \xE9rt\xE9k ${r.origin} t\xFAl kicsi ${s}${r.minimum.toString()}`;
              }
            case "invalid_format":
              {
                const s = r;
                return s.format === "starts_with" ? `\xC9rv\xE9nytelen string: "${s.prefix}" \xE9rt\xE9kkel kell kezd\u0151dnie` : s.format === "ends_with" ? `\xC9rv\xE9nytelen string: "${s.suffix}" \xE9rt\xE9kkel kell v\xE9gz\u0151dnie` : s.format === "includes" ? `\xC9rv\xE9nytelen string: "${s.includes}" \xE9rt\xE9ket kell tartalmaznia` : s.format === "regex" ? `\xC9rv\xE9nytelen string: ${s.pattern} mint\xE1nak kell megfelelnie` : `\xC9rv\xE9nytelen ${n[s.format] ?? r.format}`;
              }
            case "not_multiple_of":
              return `\xC9rv\xE9nytelen sz\xE1m: ${r.divisor} t\xF6bbsz\xF6r\xF6s\xE9nek kell lennie`;
            case "unrecognized_keys":
              return `Ismeretlen kulcs${r.keys.length > 1 ? "s" : ""}: ${kh(r.keys, ", ")}`;
            case "invalid_key":
              return `\xC9rv\xE9nytelen kulcs ${r.origin}`;
            case "invalid_union":
              return "\xC9rv\xE9nytelen bemenet";
            case "invalid_element":
              return `\xC9rv\xE9nytelen \xE9rt\xE9k: ${r.origin}`;
            default:
              return "\xC9rv\xE9nytelen bemenet";
          }
        };
      };
    }
  });
function _Ou(e, t, n) {
  return Math.abs(e) === 1 ? t : n;
}
function KHt(e) {
  if (!e) return "";
  const t = ["\u0561", "\u0565", "\u0568", "\u056B", "\u0578", "\u0578\u0582", "\u0585"],
    n = e[e.length - 1];
  return e + (t.includes(n) ? "\u0576" : "\u0568");
}
function Y4v() {
  return {
    localeError: bOu()
  };
}