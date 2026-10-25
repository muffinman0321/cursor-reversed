var x0d,
  Ar1 = L({
    "ur.js"() {
      E(), Sy(), x0d = () => {
        const t = {
          string: {
            unit: "\u062D\u0631\u0648\u0641",
            verb: "\u06C1\u0648\u0646\u0627"
          },
          file: {
            unit: "\u0628\u0627\u0626\u0679\u0633",
            verb: "\u06C1\u0648\u0646\u0627"
          },
          array: {
            unit: "\u0622\u0626\u0679\u0645\u0632",
            verb: "\u06C1\u0648\u0646\u0627"
          },
          set: {
            unit: "\u0622\u0626\u0679\u0645\u0632",
            verb: "\u06C1\u0648\u0646\u0627"
          }
        };
        function e(r) {
          return t[r] ?? null;
        }
        const n = {
            regex: "\u0627\u0646 \u067E\u0679",
            email: "\u0627\u06CC \u0645\u06CC\u0644 \u0627\u06CC\u0688\u0631\u06CC\u0633",
            url: "\u06CC\u0648 \u0622\u0631 \u0627\u06CC\u0644",
            emoji: "\u0627\u06CC\u0645\u0648\u062C\u06CC",
            uuid: "\u06CC\u0648 \u06CC\u0648 \u0622\u0626\u06CC \u0688\u06CC",
            uuidv4: "\u06CC\u0648 \u06CC\u0648 \u0622\u0626\u06CC \u0688\u06CC \u0648\u06CC 4",
            uuidv6: "\u06CC\u0648 \u06CC\u0648 \u0622\u0626\u06CC \u0688\u06CC \u0648\u06CC 6",
            nanoid: "\u0646\u06CC\u0646\u0648 \u0622\u0626\u06CC \u0688\u06CC",
            guid: "\u062C\u06CC \u06CC\u0648 \u0622\u0626\u06CC \u0688\u06CC",
            cuid: "\u0633\u06CC \u06CC\u0648 \u0622\u0626\u06CC \u0688\u06CC",
            cuid2: "\u0633\u06CC \u06CC\u0648 \u0622\u0626\u06CC \u0688\u06CC 2",
            ulid: "\u06CC\u0648 \u0627\u06CC\u0644 \u0622\u0626\u06CC \u0688\u06CC",
            xid: "\u0627\u06CC\u06A9\u0633 \u0622\u0626\u06CC \u0688\u06CC",
            ksuid: "\u06A9\u06D2 \u0627\u06CC\u0633 \u06CC\u0648 \u0622\u0626\u06CC \u0688\u06CC",
            datetime: "\u0622\u0626\u06CC \u0627\u06CC\u0633 \u0627\u0648 \u0688\u06CC\u0679 \u0679\u0627\u0626\u0645",
            date: "\u0622\u0626\u06CC \u0627\u06CC\u0633 \u0627\u0648 \u062A\u0627\u0631\u06CC\u062E",
            time: "\u0622\u0626\u06CC \u0627\u06CC\u0633 \u0627\u0648 \u0648\u0642\u062A",
            duration: "\u0622\u0626\u06CC \u0627\u06CC\u0633 \u0627\u0648 \u0645\u062F\u062A",
            ipv4: "\u0622\u0626\u06CC \u067E\u06CC \u0648\u06CC 4 \u0627\u06CC\u0688\u0631\u06CC\u0633",
            ipv6: "\u0622\u0626\u06CC \u067E\u06CC \u0648\u06CC 6 \u0627\u06CC\u0688\u0631\u06CC\u0633",
            cidrv4: "\u0622\u0626\u06CC \u067E\u06CC \u0648\u06CC 4 \u0631\u06CC\u0646\u062C",
            cidrv6: "\u0622\u0626\u06CC \u067E\u06CC \u0648\u06CC 6 \u0631\u06CC\u0646\u062C",
            base64: "\u0628\u06CC\u0633 64 \u0627\u0646 \u06A9\u0648\u0688\u0688 \u0633\u0679\u0631\u0646\u06AF",
            base64url: "\u0628\u06CC\u0633 64 \u06CC\u0648 \u0622\u0631 \u0627\u06CC\u0644 \u0627\u0646 \u06A9\u0648\u0688\u0688 \u0633\u0679\u0631\u0646\u06AF",
            json_string: "\u062C\u06D2 \u0627\u06CC\u0633 \u0627\u0648 \u0627\u06CC\u0646 \u0633\u0679\u0631\u0646\u06AF",
            e164: "\u0627\u06CC 164 \u0646\u0645\u0628\u0631",
            jwt: "\u062C\u06D2 \u0688\u0628\u0644\u06CC\u0648 \u0679\u06CC",
            template_literal: "\u0627\u0646 \u067E\u0679"
          },
          i = {
            nan: "NaN",
            number: "\u0646\u0645\u0628\u0631",
            array: "\u0622\u0631\u06D2",
            null: "\u0646\u0644"
          };
        return r => {
          switch (r.code) {
            case "invalid_type":
              {
                const s = i[r.expected] ?? r.expected,
                  o = Yk(r.input),
                  a = i[o] ?? o;
                return /^[A-Z]/.test(r.expected) ? `\u063A\u0644\u0637 \u0627\u0646 \u067E\u0679: instanceof ${r.expected} \u0645\u062A\u0648\u0642\u0639 \u062A\u06BE\u0627\u060C ${a} \u0645\u0648\u0635\u0648\u0644 \u06C1\u0648\u0627` : `\u063A\u0644\u0637 \u0627\u0646 \u067E\u0679: ${s} \u0645\u062A\u0648\u0642\u0639 \u062A\u06BE\u0627\u060C ${a} \u0645\u0648\u0635\u0648\u0644 \u06C1\u0648\u0627`;
              }
            case "invalid_value":
              return r.values.length === 1 ? `\u063A\u0644\u0637 \u0627\u0646 \u067E\u0679: ${ak(r.values[0])} \u0645\u062A\u0648\u0642\u0639 \u062A\u06BE\u0627` : `\u063A\u0644\u0637 \u0622\u067E\u0634\u0646: ${sm(r.values, "|")} \u0645\u06CC\u06BA \u0633\u06D2 \u0627\u06CC\u06A9 \u0645\u062A\u0648\u0642\u0639 \u062A\u06BE\u0627`;
            case "too_big":
              {
                const s = r.inclusive ? "<=" : "<",
                  o = e(r.origin);
                return o ? `\u0628\u06C1\u062A \u0628\u0691\u0627: ${r.origin ?? "\u0648\u06CC\u0644\u06CC\u0648"} \u06A9\u06D2 ${s}${r.maximum.toString()} ${o.unit ?? "\u0639\u0646\u0627\u0635\u0631"} \u06C1\u0648\u0646\u06D2 \u0645\u062A\u0648\u0642\u0639 \u062A\u06BE\u06D2` : `\u0628\u06C1\u062A \u0628\u0691\u0627: ${r.origin ?? "\u0648\u06CC\u0644\u06CC\u0648"} \u06A9\u0627 ${s}${r.maximum.toString()} \u06C1\u0648\u0646\u0627 \u0645\u062A\u0648\u0642\u0639 \u062A\u06BE\u0627`;
              }
            case "too_small":
              {
                const s = r.inclusive ? ">=" : ">",
                  o = e(r.origin);
                return o ? `\u0628\u06C1\u062A \u0686\u06BE\u0648\u0679\u0627: ${r.origin} \u06A9\u06D2 ${s}${r.minimum.toString()} ${o.unit} \u06C1\u0648\u0646\u06D2 \u0645\u062A\u0648\u0642\u0639 \u062A\u06BE\u06D2` : `\u0628\u06C1\u062A \u0686\u06BE\u0648\u0679\u0627: ${r.origin} \u06A9\u0627 ${s}${r.minimum.toString()} \u06C1\u0648\u0646\u0627 \u0645\u062A\u0648\u0642\u0639 \u062A\u06BE\u0627`;
              }
            case "invalid_format":
              {
                const s = r;
                return s.format === "starts_with" ? `\u063A\u0644\u0637 \u0633\u0679\u0631\u0646\u06AF: "${s.prefix}" \u0633\u06D2 \u0634\u0631\u0648\u0639 \u06C1\u0648\u0646\u0627 \u0686\u0627\u06C1\u06CC\u06D2` : s.format === "ends_with" ? `\u063A\u0644\u0637 \u0633\u0679\u0631\u0646\u06AF: "${s.suffix}" \u067E\u0631 \u062E\u062A\u0645 \u06C1\u0648\u0646\u0627 \u0686\u0627\u06C1\u06CC\u06D2` : s.format === "includes" ? `\u063A\u0644\u0637 \u0633\u0679\u0631\u0646\u06AF: "${s.includes}" \u0634\u0627\u0645\u0644 \u06C1\u0648\u0646\u0627 \u0686\u0627\u06C1\u06CC\u06D2` : s.format === "regex" ? `\u063A\u0644\u0637 \u0633\u0679\u0631\u0646\u06AF: \u067E\u06CC\u0679\u0631\u0646 ${s.pattern} \u0633\u06D2 \u0645\u06CC\u0686 \u06C1\u0648\u0646\u0627 \u0686\u0627\u06C1\u06CC\u06D2` : `\u063A\u0644\u0637 ${n[s.format] ?? r.format}`;
              }
            case "not_multiple_of":
              return `\u063A\u0644\u0637 \u0646\u0645\u0628\u0631: ${r.divisor} \u06A9\u0627 \u0645\u0636\u0627\u0639\u0641 \u06C1\u0648\u0646\u0627 \u0686\u0627\u06C1\u06CC\u06D2`;
            case "unrecognized_keys":
              return `\u063A\u06CC\u0631 \u062A\u0633\u0644\u06CC\u0645 \u0634\u062F\u06C1 \u06A9\u06CC${r.keys.length > 1 ? "\u0632" : ""}: ${sm(r.keys, "\u060C ")}`;
            case "invalid_key":
              return `${r.origin} \u0645\u06CC\u06BA \u063A\u0644\u0637 \u06A9\u06CC`;
            case "invalid_union":
              return "\u063A\u0644\u0637 \u0627\u0646 \u067E\u0679";
            case "invalid_element":
              return `${r.origin} \u0645\u06CC\u06BA \u063A\u0644\u0637 \u0648\u06CC\u0644\u06CC\u0648`;
            default:
              return "\u063A\u0644\u0637 \u0627\u0646 \u067E\u0679";
          }
        };
      };
    }
  });
function Rr1() {
  return {
    localeError: A0d()
  };
}
var A0d,
  Pr1 = L({
    "uz.js"() {
      E(), Sy(), A0d = () => {
        const t = {
          string: {
            unit: "belgi",
            verb: "bo\u2018lishi kerak"
          },
          file: {
            unit: "bayt",
            verb: "bo\u2018lishi kerak"
          },
          array: {
            unit: "element",
            verb: "bo\u2018lishi kerak"
          },
          set: {
            unit: "element",
            verb: "bo\u2018lishi kerak"
          }
        };
        function e(r) {
          return t[r] ?? null;
        }
        const n = {
            regex: "kirish",
            email: "elektron pochta manzili",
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
            datetime: "ISO sana va vaqti",
            date: "ISO sana",
            time: "ISO vaqt",
            duration: "ISO davomiylik",
            ipv4: "IPv4 manzil",
            ipv6: "IPv6 manzil",
            mac: "MAC manzil",
            cidrv4: "IPv4 diapazon",
            cidrv6: "IPv6 diapazon",
            base64: "base64 kodlangan satr",
            base64url: "base64url kodlangan satr",
            json_string: "JSON satr",
            e164: "E.164 raqam",
            jwt: "JWT",
            template_literal: "kirish"
          },
          i = {
            nan: "NaN",
            number: "raqam",
            array: "massiv"
          };
        return r => {
          switch (r.code) {
            case "invalid_type":
              {
                const s = i[r.expected] ?? r.expected,
                  o = Yk(r.input),
                  a = i[o] ?? o;
                return /^[A-Z]/.test(r.expected) ? `Noto\u2018g\u2018ri kirish: kutilgan instanceof ${r.expected}, qabul qilingan ${a}` : `Noto\u2018g\u2018ri kirish: kutilgan ${s}, qabul qilingan ${a}`;
              }
            case "invalid_value":
              return r.values.length === 1 ? `Noto\u2018g\u2018ri kirish: kutilgan ${ak(r.values[0])}` : `Noto\u2018g\u2018ri variant: quyidagilardan biri kutilgan ${sm(r.values, "|")}`;
            case "too_big":
              {
                const s = r.inclusive ? "<=" : "<",
                  o = e(r.origin);
                return o ? `Juda katta: kutilgan ${r.origin ?? "qiymat"} ${s}${r.maximum.toString()} ${o.unit} ${o.verb}` : `Juda katta: kutilgan ${r.origin ?? "qiymat"} ${s}${r.maximum.toString()}`;
              }
            case "too_small":
              {
                const s = r.inclusive ? ">=" : ">",
                  o = e(r.origin);
                return o ? `Juda kichik: kutilgan ${r.origin} ${s}${r.minimum.toString()} ${o.unit} ${o.verb}` : `Juda kichik: kutilgan ${r.origin} ${s}${r.minimum.toString()}`;
              }
            case "invalid_format":
              {
                const s = r;
                return s.format === "starts_with" ? `Noto\u2018g\u2018ri satr: "${s.prefix}" bilan boshlanishi kerak` : s.format === "ends_with" ? `Noto\u2018g\u2018ri satr: "${s.suffix}" bilan tugashi kerak` : s.format === "includes" ? `Noto\u2018g\u2018ri satr: "${s.includes}" ni o\u2018z ichiga olishi kerak` : s.format === "regex" ? `Noto\u2018g\u2018ri satr: ${s.pattern} shabloniga mos kelishi kerak` : `Noto\u2018g\u2018ri ${n[s.format] ?? r.format}`;
              }
            case "not_multiple_of":
              return `Noto\u2018g\u2018ri raqam: ${r.divisor} ning karralisi bo\u2018lishi kerak`;
            case "unrecognized_keys":
              return `Noma\u2019lum kalit${r.keys.length > 1 ? "lar" : ""}: ${sm(r.keys, ", ")}`;
            case "invalid_key":
              return `${r.origin} dagi kalit noto\u2018g\u2018ri`;
            case "invalid_union":
              return "Noto\u2018g\u2018ri kirish";
            case "invalid_element":
              return `${r.origin} da noto\u2018g\u2018ri qiymat`;
            default:
              return "Noto\u2018g\u2018ri kirish";
          }
        };
      };
    }
  });
function Mr1() {
  return {
    localeError: R0d()
  };
}
var R0d,
  Dr1 = L({
    "vi.js"() {
      E(), Sy(), R0d = () => {
        const t = {
          string: {
            unit: "k\xFD t\u1EF1",
            verb: "c\xF3"
          },
          file: {
            unit: "byte",
            verb: "c\xF3"
          },
          array: {
            unit: "ph\u1EA7n t\u1EED",
            verb: "c\xF3"
          },
          set: {
            unit: "ph\u1EA7n t\u1EED",
            verb: "c\xF3"
          }
        };
        function e(r) {
          return t[r] ?? null;
        }
        const n = {
            regex: "\u0111\u1EA7u v\xE0o",
            email: "\u0111\u1ECBa ch\u1EC9 email",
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
            datetime: "ng\xE0y gi\u1EDD ISO",
            date: "ng\xE0y ISO",
            time: "gi\u1EDD ISO",
            duration: "kho\u1EA3ng th\u1EDDi gian ISO",
            ipv4: "\u0111\u1ECBa ch\u1EC9 IPv4",
            ipv6: "\u0111\u1ECBa ch\u1EC9 IPv6",
            cidrv4: "d\u1EA3i IPv4",
            cidrv6: "d\u1EA3i IPv6",
            base64: "chu\u1ED7i m\xE3 h\xF3a base64",
            base64url: "chu\u1ED7i m\xE3 h\xF3a base64url",
            json_string: "chu\u1ED7i JSON",
            e164: "s\u1ED1 E.164",
            jwt: "JWT",
            template_literal: "\u0111\u1EA7u v\xE0o"
          },
          i = {
            nan: "NaN",
            number: "s\u1ED1",
            array: "m\u1EA3ng"
          };
        return r => {
          switch (r.code) {
            case "invalid_type":
              {
                const s = i[r.expected] ?? r.expected,
                  o = Yk(r.input),
                  a = i[o] ?? o;
                return /^[A-Z]/.test(r.expected) ? `\u0110\u1EA7u v\xE0o kh\xF4ng h\u1EE3p l\u1EC7: mong \u0111\u1EE3i instanceof ${r.expected}, nh\u1EADn \u0111\u01B0\u1EE3c ${a}` : `\u0110\u1EA7u v\xE0o kh\xF4ng h\u1EE3p l\u1EC7: mong \u0111\u1EE3i ${s}, nh\u1EADn \u0111\u01B0\u1EE3c ${a}`;
              }
            case "invalid_value":
              return r.values.length === 1 ? `\u0110\u1EA7u v\xE0o kh\xF4ng h\u1EE3p l\u1EC7: mong \u0111\u1EE3i ${ak(r.values[0])}` : `T\xF9y ch\u1ECDn kh\xF4ng h\u1EE3p l\u1EC7: mong \u0111\u1EE3i m\u1ED9t trong c\xE1c gi\xE1 tr\u1ECB ${sm(r.values, "|")}`;
            case "too_big":
              {
                const s = r.inclusive ? "<=" : "<",
                  o = e(r.origin);
                return o ? `Qu\xE1 l\u1EDBn: mong \u0111\u1EE3i ${r.origin ?? "gi\xE1 tr\u1ECB"} ${o.verb} ${s}${r.maximum.toString()} ${o.unit ?? "ph\u1EA7n t\u1EED"}` : `Qu\xE1 l\u1EDBn: mong \u0111\u1EE3i ${r.origin ?? "gi\xE1 tr\u1ECB"} ${s}${r.maximum.toString()}`;
              }
            case "too_small":
              {
                const s = r.inclusive ? ">=" : ">",
                  o = e(r.origin);
                return o ? `Qu\xE1 nh\u1ECF: mong \u0111\u1EE3i ${r.origin} ${o.verb} ${s}${r.minimum.toString()} ${o.unit}` : `Qu\xE1 nh\u1ECF: mong \u0111\u1EE3i ${r.origin} ${s}${r.minimum.toString()}`;
              }
            case "invalid_format":
              {
                const s = r;
                return s.format === "starts_with" ? `Chu\u1ED7i kh\xF4ng h\u1EE3p l\u1EC7: ph\u1EA3i b\u1EAFt \u0111\u1EA7u b\u1EB1ng "${s.prefix}"` : s.format === "ends_with" ? `Chu\u1ED7i kh\xF4ng h\u1EE3p l\u1EC7: ph\u1EA3i k\u1EBFt th\xFAc b\u1EB1ng "${s.suffix}"` : s.format === "includes" ? `Chu\u1ED7i kh\xF4ng h\u1EE3p l\u1EC7: ph\u1EA3i bao g\u1ED3m "${s.includes}"` : s.format === "regex" ? `Chu\u1ED7i kh\xF4ng h\u1EE3p l\u1EC7: ph\u1EA3i kh\u1EDBp v\u1EDBi m\u1EABu ${s.pattern}` : `${n[s.format] ?? r.format} kh\xF4ng h\u1EE3p l\u1EC7`;
              }
            case "not_multiple_of":
              return `S\u1ED1 kh\xF4ng h\u1EE3p l\u1EC7: ph\u1EA3i l\xE0 b\u1ED9i s\u1ED1 c\u1EE7a ${r.divisor}`;
            case "unrecognized_keys":
              return `Kh\xF3a kh\xF4ng \u0111\u01B0\u1EE3c nh\u1EADn d\u1EA1ng: ${sm(r.keys, ", ")}`;
            case "invalid_key":
              return `Kh\xF3a kh\xF4ng h\u1EE3p l\u1EC7 trong ${r.origin}`;
            case "invalid_union":
              return "\u0110\u1EA7u v\xE0o kh\xF4ng h\u1EE3p l\u1EC7";
            case "invalid_element":
              return `Gi\xE1 tr\u1ECB kh\xF4ng h\u1EE3p l\u1EC7 trong ${r.origin}`;
            default:
              return "\u0110\u1EA7u v\xE0o kh\xF4ng h\u1EE3p l\u1EC7";
          }
        };
      };
    }
  });
function Nr1() {
  return {
    localeError: P0d()
  };
}
var P0d,
  Lr1 = L({
    "zh-CN.js"() {
      E(), Sy(), P0d = () => {
        const t = {
          string: {
            unit: "\u5B57\u7B26",
            verb: "\u5305\u542B"
          },
          file: {
            unit: "\u5B57\u8282",
            verb: "\u5305\u542B"
          },
          array: {
            unit: "\u9879",
            verb: "\u5305\u542B"
          },
          set: {
            unit: "\u9879",
            verb: "\u5305\u542B"
          }
        };
        function e(r) {
          return t[r] ?? null;
        }
        const n = {
            regex: "\u8F93\u5165",
            email: "\u7535\u5B50\u90AE\u4EF6",
            url: "URL",
            emoji: "\u8868\u60C5\u7B26\u53F7",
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
            datetime: "ISO\u65E5\u671F\u65F6\u95F4",
            date: "ISO\u65E5\u671F",
            time: "ISO\u65F6\u95F4",
            duration: "ISO\u65F6\u957F",
            ipv4: "IPv4\u5730\u5740",
            ipv6: "IPv6\u5730\u5740",
            cidrv4: "IPv4\u7F51\u6BB5",
            cidrv6: "IPv6\u7F51\u6BB5",
            base64: "base64\u7F16\u7801\u5B57\u7B26\u4E32",
            base64url: "base64url\u7F16\u7801\u5B57\u7B26\u4E32",
            json_string: "JSON\u5B57\u7B26\u4E32",
            e164: "E.164\u53F7\u7801",
            jwt: "JWT",
            template_literal: "\u8F93\u5165"
          },
          i = {
            nan: "NaN",
            number: "\u6570\u5B57",
            array: "\u6570\u7EC4",
            null: "\u7A7A\u503C(null)"
          };
        return r => {
          switch (r.code) {
            case "invalid_type":
              {
                const s = i[r.expected] ?? r.expected,
                  o = Yk(r.input),
                  a = i[o] ?? o;
                return /^[A-Z]/.test(r.expected) ? `\u65E0\u6548\u8F93\u5165\uFF1A\u671F\u671B instanceof ${r.expected}\uFF0C\u5B9E\u9645\u63A5\u6536 ${a}` : `\u65E0\u6548\u8F93\u5165\uFF1A\u671F\u671B ${s}\uFF0C\u5B9E\u9645\u63A5\u6536 ${a}`;
              }
            case "invalid_value":
              return r.values.length === 1 ? `\u65E0\u6548\u8F93\u5165\uFF1A\u671F\u671B ${ak(r.values[0])}` : `\u65E0\u6548\u9009\u9879\uFF1A\u671F\u671B\u4EE5\u4E0B\u4E4B\u4E00 ${sm(r.values, "|")}`;
            case "too_big":
              {
                const s = r.inclusive ? "<=" : "<",
                  o = e(r.origin);
                return o ? `\u6570\u503C\u8FC7\u5927\uFF1A\u671F\u671B ${r.origin ?? "\u503C"} ${s}${r.maximum.toString()} ${o.unit ?? "\u4E2A\u5143\u7D20"}` : `\u6570\u503C\u8FC7\u5927\uFF1A\u671F\u671B ${r.origin ?? "\u503C"} ${s}${r.maximum.toString()}`;
              }
            case "too_small":
              {
                const s = r.inclusive ? ">=" : ">",
                  o = e(r.origin);
                return o ? `\u6570\u503C\u8FC7\u5C0F\uFF1A\u671F\u671B ${r.origin} ${s}${r.minimum.toString()} ${o.unit}` : `\u6570\u503C\u8FC7\u5C0F\uFF1A\u671F\u671B ${r.origin} ${s}${r.minimum.toString()}`;
              }
            case "invalid_format":
              {
                const s = r;
                return s.format === "starts_with" ? `\u65E0\u6548\u5B57\u7B26\u4E32\uFF1A\u5FC5\u987B\u4EE5 "${s.prefix}" \u5F00\u5934` : s.format === "ends_with" ? `\u65E0\u6548\u5B57\u7B26\u4E32\uFF1A\u5FC5\u987B\u4EE5 "${s.suffix}" \u7ED3\u5C3E` : s.format === "includes" ? `\u65E0\u6548\u5B57\u7B26\u4E32\uFF1A\u5FC5\u987B\u5305\u542B "${s.includes}"` : s.format === "regex" ? `\u65E0\u6548\u5B57\u7B26\u4E32\uFF1A\u5FC5\u987B\u6EE1\u8DB3\u6B63\u5219\u8868\u8FBE\u5F0F ${s.pattern}` : `\u65E0\u6548${n[s.format] ?? r.format}`;
              }
            case "not_multiple_of":
              return `\u65E0\u6548\u6570\u5B57\uFF1A\u5FC5\u987B\u662F ${r.divisor} \u7684\u500D\u6570`;
            case "unrecognized_keys":
              return `\u51FA\u73B0\u672A\u77E5\u7684\u952E(key): ${sm(r.keys, ", ")}`;
            case "invalid_key":
              return `${r.origin} \u4E2D\u7684\u952E(key)\u65E0\u6548`;
            case "invalid_union":
              return "\u65E0\u6548\u8F93\u5165";
            case "invalid_element":
              return `${r.origin} \u4E2D\u5305\u542B\u65E0\u6548\u503C(value)`;
            default:
              return "\u65E0\u6548\u8F93\u5165";
          }
        };
      };
    }
  });
function Or1() {
  return {
    localeError: M0d()
  };
}
var M0d,
  Fr1 = L({
    "zh-TW.js"() {
      E(), Sy(), M0d = () => {
        const t = {
          string: {
            unit: "\u5B57\u5143",
            verb: "\u64C1\u6709"
          },
          file: {
            unit: "\u4F4D\u5143\u7D44",
            verb: "\u64C1\u6709"
          },
          array: {
            unit: "\u9805\u76EE",
            verb: "\u64C1\u6709"
          },
          set: {
            unit: "\u9805\u76EE",
            verb: "\u64C1\u6709"
          }
        };
        function e(r) {
          return t[r] ?? null;
        }
        const n = {
            regex: "\u8F38\u5165",
            email: "\u90F5\u4EF6\u5730\u5740",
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
            datetime: "ISO \u65E5\u671F\u6642\u9593",
            date: "ISO \u65E5\u671F",
            time: "ISO \u6642\u9593",
            duration: "ISO \u671F\u9593",
            ipv4: "IPv4 \u4F4D\u5740",
            ipv6: "IPv6 \u4F4D\u5740",
            cidrv4: "IPv4 \u7BC4\u570D",
            cidrv6: "IPv6 \u7BC4\u570D",
            base64: "base64 \u7DE8\u78BC\u5B57\u4E32",
            base64url: "base64url \u7DE8\u78BC\u5B57\u4E32",
            json_string: "JSON \u5B57\u4E32",
            e164: "E.164 \u6578\u503C",
            jwt: "JWT",
            template_literal: "\u8F38\u5165"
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
                return /^[A-Z]/.test(r.expected) ? `\u7121\u6548\u7684\u8F38\u5165\u503C\uFF1A\u9810\u671F\u70BA instanceof ${r.expected}\uFF0C\u4F46\u6536\u5230 ${a}` : `\u7121\u6548\u7684\u8F38\u5165\u503C\uFF1A\u9810\u671F\u70BA ${s}\uFF0C\u4F46\u6536\u5230 ${a}`;
              }
            case "invalid_value":
              return r.values.length === 1 ? `\u7121\u6548\u7684\u8F38\u5165\u503C\uFF1A\u9810\u671F\u70BA ${ak(r.values[0])}` : `\u7121\u6548\u7684\u9078\u9805\uFF1A\u9810\u671F\u70BA\u4EE5\u4E0B\u5176\u4E2D\u4E4B\u4E00 ${sm(r.values, "|")}`;
            case "too_big":
              {
                const s = r.inclusive ? "<=" : "<",
                  o = e(r.origin);
                return o ? `\u6578\u503C\u904E\u5927\uFF1A\u9810\u671F ${r.origin ?? "\u503C"} \u61C9\u70BA ${s}${r.maximum.toString()} ${o.unit ?? "\u500B\u5143\u7D20"}` : `\u6578\u503C\u904E\u5927\uFF1A\u9810\u671F ${r.origin ?? "\u503C"} \u61C9\u70BA ${s}${r.maximum.toString()}`;
              }
            case "too_small":
              {
                const s = r.inclusive ? ">=" : ">",
                  o = e(r.origin);
                return o ? `\u6578\u503C\u904E\u5C0F\uFF1A\u9810\u671F ${r.origin} \u61C9\u70BA ${s}${r.minimum.toString()} ${o.unit}` : `\u6578\u503C\u904E\u5C0F\uFF1A\u9810\u671F ${r.origin} \u61C9\u70BA ${s}${r.minimum.toString()}`;
              }
            case "invalid_format":
              {
                const s = r;
                return s.format === "starts_with" ? `\u7121\u6548\u7684\u5B57\u4E32\uFF1A\u5FC5\u9808\u4EE5 "${s.prefix}" \u958B\u982D` : s.format === "ends_with" ? `\u7121\u6548\u7684\u5B57\u4E32\uFF1A\u5FC5\u9808\u4EE5 "${s.suffix}" \u7D50\u5C3E` : s.format === "includes" ? `\u7121\u6548\u7684\u5B57\u4E32\uFF1A\u5FC5\u9808\u5305\u542B "${s.includes}"` : s.format === "regex" ? `\u7121\u6548\u7684\u5B57\u4E32\uFF1A\u5FC5\u9808\u7B26\u5408\u683C\u5F0F ${s.pattern}` : `\u7121\u6548\u7684 ${n[s.format] ?? r.format}`;
              }
            case "not_multiple_of":
              return `\u7121\u6548\u7684\u6578\u5B57\uFF1A\u5FC5\u9808\u70BA ${r.divisor} \u7684\u500D\u6578`;
            case "unrecognized_keys":
              return `\u7121\u6CD5\u8B58\u5225\u7684\u9375\u503C${r.keys.length > 1 ? "\u5011" : ""}\uFF1A${sm(r.keys, "\u3001")}`;
            case "invalid_key":
              return `${r.origin} \u4E2D\u6709\u7121\u6548\u7684\u9375\u503C`;
            case "invalid_union":
              return "\u7121\u6548\u7684\u8F38\u5165\u503C";
            case "invalid_element":
              return `${r.origin} \u4E2D\u6709\u7121\u6548\u7684\u503C`;
            default:
              return "\u7121\u6548\u7684\u8F38\u5165\u503C";
          }
        };
      };
    }
  });
function Br1() {
  return {
    localeError: D0d()
  };
}
var D0d,
  Ur1 = L({
    "yo.js"() {
      E(), Sy(), D0d = () => {
        const t = {
          string: {
            unit: "\xE0mi",
            verb: "n\xED"
          },
          file: {
            unit: "bytes",
            verb: "n\xED"
          },
          array: {
            unit: "nkan",
            verb: "n\xED"
          },
          set: {
            unit: "nkan",
            verb: "n\xED"
          }
        };
        function e(r) {
          return t[r] ?? null;
        }
        const n = {
            regex: "\u1EB9\u0300r\u1ECD \xECb\xE1w\u1ECDl\xE9",
            email: "\xE0d\xEDr\u1EB9\u0301s\xEC \xECm\u1EB9\u0301l\xEC",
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
            datetime: "\xE0k\xF3k\xF2 ISO",
            date: "\u1ECDj\u1ECD\u0301 ISO",
            time: "\xE0k\xF3k\xF2 ISO",
            duration: "\xE0k\xF3k\xF2 t\xF3 p\xE9 ISO",
            ipv4: "\xE0d\xEDr\u1EB9\u0301s\xEC IPv4",
            ipv6: "\xE0d\xEDr\u1EB9\u0301s\xEC IPv6",
            cidrv4: "\xE0gb\xE8gb\xE8 IPv4",
            cidrv6: "\xE0gb\xE8gb\xE8 IPv6",
            base64: "\u1ECD\u0300r\u1ECD\u0300 t\xED a k\u1ECD\u0301 n\xED base64",
            base64url: "\u1ECD\u0300r\u1ECD\u0300 base64url",
            json_string: "\u1ECD\u0300r\u1ECD\u0300 JSON",
            e164: "n\u1ECD\u0301mb\xE0 E.164",
            jwt: "JWT",
            template_literal: "\u1EB9\u0300r\u1ECD \xECb\xE1w\u1ECDl\xE9"
          },
          i = {
            nan: "NaN",
            number: "n\u1ECD\u0301mb\xE0",
            array: "akop\u1ECD"
          };
        return r => {
          switch (r.code) {
            case "invalid_type":
              {
                const s = i[r.expected] ?? r.expected,
                  o = Yk(r.input),
                  a = i[o] ?? o;
                return /^[A-Z]/.test(r.expected) ? `\xCCb\xE1w\u1ECDl\xE9 a\u1E63\xEC\u1E63e: a n\xED l\xE1ti fi instanceof ${r.expected}, \xE0m\u1ECD\u0300 a r\xED ${a}` : `\xCCb\xE1w\u1ECDl\xE9 a\u1E63\xEC\u1E63e: a n\xED l\xE1ti fi ${s}, \xE0m\u1ECD\u0300 a r\xED ${a}`;
              }
            case "invalid_value":
              return r.values.length === 1 ? `\xCCb\xE1w\u1ECDl\xE9 a\u1E63\xEC\u1E63e: a n\xED l\xE1ti fi ${ak(r.values[0])}` : `\xC0\u1E63\xE0y\xE0n a\u1E63\xEC\u1E63e: yan \u1ECD\u0300kan l\xE1ra ${sm(r.values, "|")}`;
            case "too_big":
              {
                const s = r.inclusive ? "<=" : "<",
                  o = e(r.origin);
                return o ? `T\xF3 p\u1ECD\u0300 j\xF9: a n\xED l\xE1ti j\u1EB9\u0301 p\xE9 ${r.origin ?? "iye"} ${o.verb} ${s}${r.maximum} ${o.unit}` : `T\xF3 p\u1ECD\u0300 j\xF9: a n\xED l\xE1ti j\u1EB9\u0301 ${s}${r.maximum}`;
              }
            case "too_small":
              {
                const s = r.inclusive ? ">=" : ">",
                  o = e(r.origin);
                return o ? `K\xE9r\xE9 ju: a n\xED l\xE1ti j\u1EB9\u0301 p\xE9 ${r.origin} ${o.verb} ${s}${r.minimum} ${o.unit}` : `K\xE9r\xE9 ju: a n\xED l\xE1ti j\u1EB9\u0301 ${s}${r.minimum}`;
              }
            case "invalid_format":
              {
                const s = r;
                return s.format === "starts_with" ? `\u1ECC\u0300r\u1ECD\u0300 a\u1E63\xEC\u1E63e: gb\u1ECD\u0301d\u1ECD\u0300 b\u1EB9\u0300r\u1EB9\u0300 p\u1EB9\u0300l\xFA "${s.prefix}"` : s.format === "ends_with" ? `\u1ECC\u0300r\u1ECD\u0300 a\u1E63\xEC\u1E63e: gb\u1ECD\u0301d\u1ECD\u0300 par\xED p\u1EB9\u0300l\xFA "${s.suffix}"` : s.format === "includes" ? `\u1ECC\u0300r\u1ECD\u0300 a\u1E63\xEC\u1E63e: gb\u1ECD\u0301d\u1ECD\u0300 n\xED "${s.includes}"` : s.format === "regex" ? `\u1ECC\u0300r\u1ECD\u0300 a\u1E63\xEC\u1E63e: gb\u1ECD\u0301d\u1ECD\u0300 b\xE1 \xE0p\u1EB9\u1EB9r\u1EB9 mu ${s.pattern}` : `A\u1E63\xEC\u1E63e: ${n[s.format] ?? r.format}`;
              }
            case "not_multiple_of":
              return `N\u1ECD\u0301mb\xE0 a\u1E63\xEC\u1E63e: gb\u1ECD\u0301d\u1ECD\u0300 j\u1EB9\u0301 \xE8y\xE0 p\xEDp\xEDn ti ${r.divisor}`;
            case "unrecognized_keys":
              return `B\u1ECDt\xECn\xEC \xE0\xECm\u1ECD\u0300: ${sm(r.keys, ", ")}`;
            case "invalid_key":
              return `B\u1ECDt\xECn\xEC a\u1E63\xEC\u1E63e n\xEDn\xFA ${r.origin}`;
            case "invalid_union":
              return "\xCCb\xE1w\u1ECDl\xE9 a\u1E63\xEC\u1E63e";
            case "invalid_element":
              return `Iye a\u1E63\xEC\u1E63e n\xEDn\xFA ${r.origin}`;
            default:
              return "\xCCb\xE1w\u1ECDl\xE9 a\u1E63\xEC\u1E63e";
          }
        };
      };
    }
  }),
  _6o = {};
fa(_6o, {
  ar: () => ni1,
  az: () => ri1,
  be: () => oi1,
  bg: () => li1,
  ca: () => ui1,
  cs: () => hi1,
  da: () => mi1,
  de: () => gi1,
  en: () => jkd,
  eo: () => _i1,
  es: () => yi1,
  fa: () => ki1,
  fi: () => Ci1,
  fr: () => Ei1,
  frCA: () => xi1,
  he: () => Ri1,
  hu: () => Mi1,
  hy: () => Ni1,
  id: () => Oi1,
  is: () => Bi1,
  it: () => ji1,
  ja: () => Hi1,
  ka: () => Gi1,
  kh: () => zi1,
  km: () => r0d,
  ko: () => Ki1,
  lt: () => Xi1,
  mk: () => Zi1,
  ms: () => er1,
  nl: () => nr1,
  no: () => rr1,
  ota: () => or1,
  pl: () => ur1,
  ps: () => lr1,
  pt: () => hr1,
  ru: () => mr1,
  sl: () => gr1,
  sv: () => _r1,
  ta: () => yr1,
  th: () => kr1,
  tr: () => Cr1,
  ua: () => Er1,
  uk: () => T0d,
  ur: () => xr1,
  uz: () => Rr1,
  vi: () => Mr1,
  yo: () => Br1,
  zhCN: () => Nr1,
  zhTW: () => Or1
});
var b6o = L({
  "index.js"() {
    E(), ii1(), si1(), ai1(), ci1(), di1(), pi1(), fi1(), vi1(), Hkd(), bi1(), Si1(), wi1(), Ti1(), Ii1(), Ai1(), Pi1(), Di1(), Li1(), Fi1(), Ui1(), $i1(), Wi1(), qi1(), Vi1(), o0d(), Yi1(), Qi1(), Ji1(), tr1(), ir1(), sr1(), ar1(), cr1(), dr1(), pr1(), fr1(), vr1(), br1(), Sr1(), wr1(), Tr1(), Ir1(), I0d(), Ar1(), Pr1(), Dr1(), Lr1(), Fr1(), Ur1();
  }
});
function y6o() {
  return new w6o();
}
var N0d,
  S6o,
  k6o,
  w6o,
  Bke,
  XSr = L({
    "registries.js"() {
      E(), S6o = Symbol("ZodOutput"), k6o = Symbol("ZodInput"), w6o = class {
        constructor() {
          this._map = new WeakMap(), this._idmap = new Map();
        }
        add(t, ...e) {
          const n = e[0];
          return this._map.set(t, n), n && typeof n == "object" && "id" in n && this._idmap.set(n.id, t), this;
        }
        clear() {
          return this._map = new WeakMap(), this._idmap = new Map(), this;
        }
        remove(t) {
          const e = this._map.get(t);
          return e && typeof e == "object" && "id" in e && this._idmap.delete(e.id), this._map.delete(t), this;
        }
        get(t) {
          const e = t._zod.parent;
          if (e) {
            const n = {
              ...(this.get(e) ?? {})
            };
            delete n.id;
            const i = {
              ...n,
              ...this._map.get(t)
            };
            return Object.keys(i).length ? i : void 0;
          }
          return this._map.get(t);
        }
        has(t) {
          return this._map.has(t);
        }
      }, (N0d = globalThis).__zod_globalRegistry ?? (N0d.__zod_globalRegistry = y6o()), Bke = globalThis.__zod_globalRegistry;
    }
  });
function C6o(t, e) {
  return new t({
    type: "string",
    ...Tp(e)
  });
}
function L0d(t, e) {
  return new t({
    type: "string",
    coerce: !0,
    ...Tp(e)
  });
}
function T6o(t, e) {
  return new t({
    type: "string",
    format: "email",
    check: "string_format",
    abort: !1,
    ...Tp(e)
  });
}
function QSr(t, e) {
  return new t({
    type: "string",
    format: "guid",
    check: "string_format",
    abort: !1,
    ...Tp(e)
  });
}
function E6o(t, e) {
  return new t({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: !1,
    ...Tp(e)
  });
}
function I6o(t, e) {
  return new t({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: !1,
    version: "v4",
    ...Tp(e)
  });
}
function x6o(t, e) {
  return new t({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: !1,
    version: "v6",
    ...Tp(e)
  });
}
function A6o(t, e) {
  return new t({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: !1,
    version: "v7",
    ...Tp(e)
  });
}
function ZSr(t, e) {
  return new t({
    type: "string",
    format: "url",
    check: "string_format",
    abort: !1,
    ...Tp(e)
  });
}
function R6o(t, e) {
  return new t({
    type: "string",
    format: "emoji",
    check: "string_format",
    abort: !1,
    ...Tp(e)
  });
}
function P6o(t, e) {
  return new t({
    type: "string",
    format: "nanoid",
    check: "string_format",
    abort: !1,
    ...Tp(e)
  });
}
function M6o(t, e) {
  return new t({
    type: "string",
    format: "cuid",
    check: "string_format",
    abort: !1,
    ...Tp(e)
  });
}
function D6o(t, e) {
  return new t({
    type: "string",
    format: "cuid2",
    check: "string_format",
    abort: !1,
    ...Tp(e)
  });
}
function N6o(t, e) {
  return new t({
    type: "string",
    format: "ulid",
    check: "string_format",
    abort: !1,
    ...Tp(e)
  });
}
function L6o(t, e) {
  return new t({
    type: "string",
    format: "xid",
    check: "string_format",
    abort: !1,
    ...Tp(e)
  });
}
function O6o(t, e) {
  return new t({
    type: "string",
    format: "ksuid",
    check: "string_format",
    abort: !1,
    ...Tp(e)
  });
}
function F6o(t, e) {
  return new t({
    type: "string",
    format: "ipv4",
    check: "string_format",
    abort: !1,
    ...Tp(e)
  });
}
function B6o(t, e) {
  return new t({
    type: "string",
    format: "ipv6",
    check: "string_format",
    abort: !1,
    ...Tp(e)
  });
}
function O0d(t, e) {
  return new t({
    type: "string",
    format: "mac",
    check: "string_format",
    abort: !1,
    ...Tp(e)
  });
}
function U6o(t, e) {
  return new t({
    type: "string",
    format: "cidrv4",
    check: "string_format",
    abort: !1,
    ...Tp(e)
  });
}
function j6o(t, e) {
  return new t({
    type: "string",
    format: "cidrv6",
    check: "string_format",
    abort: !1,
    ...Tp(e)
  });
}
function $6o(t, e) {
  return new t({
    type: "string",
    format: "base64",
    check: "string_format",
    abort: !1,
    ...Tp(e)
  });
}
function H6o(t, e) {
  return new t({
    type: "string",
    format: "base64url",
    check: "string_format",
    abort: !1,
    ...Tp(e)
  });
}
function W6o(t, e) {
  return new t({
    type: "string",
    format: "e164",
    check: "string_format",
    abort: !1,
    ...Tp(e)
  });
}
function G6o(t, e) {
  return new t({
    type: "string",
    format: "jwt",
    check: "string_format",
    abort: !1,
    ...Tp(e)
  });
}