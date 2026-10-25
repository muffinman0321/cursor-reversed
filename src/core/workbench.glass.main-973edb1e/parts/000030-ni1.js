function ni1() {
  return {
    localeError: Pkd()
  };
}
var Pkd,
  ii1 = L({
    "ar.js"() {
      E(), Sy(), Pkd = () => {
        const t = {
          string: {
            unit: "\u062D\u0631\u0641",
            verb: "\u0623\u0646 \u064A\u062D\u0648\u064A"
          },
          file: {
            unit: "\u0628\u0627\u064A\u062A",
            verb: "\u0623\u0646 \u064A\u062D\u0648\u064A"
          },
          array: {
            unit: "\u0639\u0646\u0635\u0631",
            verb: "\u0623\u0646 \u064A\u062D\u0648\u064A"
          },
          set: {
            unit: "\u0639\u0646\u0635\u0631",
            verb: "\u0623\u0646 \u064A\u062D\u0648\u064A"
          }
        };
        function e(r) {
          return t[r] ?? null;
        }
        const n = {
            regex: "\u0645\u062F\u062E\u0644",
            email: "\u0628\u0631\u064A\u062F \u0625\u0644\u0643\u062A\u0631\u0648\u0646\u064A",
            url: "\u0631\u0627\u0628\u0637",
            emoji: "\u0625\u064A\u0645\u0648\u062C\u064A",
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
            datetime: "\u062A\u0627\u0631\u064A\u062E \u0648\u0648\u0642\u062A \u0628\u0645\u0639\u064A\u0627\u0631 ISO",
            date: "\u062A\u0627\u0631\u064A\u062E \u0628\u0645\u0639\u064A\u0627\u0631 ISO",
            time: "\u0648\u0642\u062A \u0628\u0645\u0639\u064A\u0627\u0631 ISO",
            duration: "\u0645\u062F\u0629 \u0628\u0645\u0639\u064A\u0627\u0631 ISO",
            ipv4: "\u0639\u0646\u0648\u0627\u0646 IPv4",
            ipv6: "\u0639\u0646\u0648\u0627\u0646 IPv6",
            cidrv4: "\u0645\u062F\u0649 \u0639\u0646\u0627\u0648\u064A\u0646 \u0628\u0635\u064A\u063A\u0629 IPv4",
            cidrv6: "\u0645\u062F\u0649 \u0639\u0646\u0627\u0648\u064A\u0646 \u0628\u0635\u064A\u063A\u0629 IPv6",
            base64: "\u0646\u064E\u0635 \u0628\u062A\u0631\u0645\u064A\u0632 base64-encoded",
            base64url: "\u0646\u064E\u0635 \u0628\u062A\u0631\u0645\u064A\u0632 base64url-encoded",
            json_string: "\u0646\u064E\u0635 \u0639\u0644\u0649 \u0647\u064A\u0626\u0629 JSON",
            e164: "\u0631\u0642\u0645 \u0647\u0627\u062A\u0641 \u0628\u0645\u0639\u064A\u0627\u0631 E.164",
            jwt: "JWT",
            template_literal: "\u0645\u062F\u062E\u0644"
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
                return /^[A-Z]/.test(r.expected) ? `\u0645\u062F\u062E\u0644\u0627\u062A \u063A\u064A\u0631 \u0645\u0642\u0628\u0648\u0644\u0629: \u064A\u0641\u062A\u0631\u0636 \u0625\u062F\u062E\u0627\u0644 instanceof ${r.expected}\u060C \u0648\u0644\u0643\u0646 \u062A\u0645 \u0625\u062F\u062E\u0627\u0644 ${a}` : `\u0645\u062F\u062E\u0644\u0627\u062A \u063A\u064A\u0631 \u0645\u0642\u0628\u0648\u0644\u0629: \u064A\u0641\u062A\u0631\u0636 \u0625\u062F\u062E\u0627\u0644 ${s}\u060C \u0648\u0644\u0643\u0646 \u062A\u0645 \u0625\u062F\u062E\u0627\u0644 ${a}`;
              }
            case "invalid_value":
              return r.values.length === 1 ? `\u0645\u062F\u062E\u0644\u0627\u062A \u063A\u064A\u0631 \u0645\u0642\u0628\u0648\u0644\u0629: \u064A\u0641\u062A\u0631\u0636 \u0625\u062F\u062E\u0627\u0644 ${ak(r.values[0])}` : `\u0627\u062E\u062A\u064A\u0627\u0631 \u063A\u064A\u0631 \u0645\u0642\u0628\u0648\u0644: \u064A\u062A\u0648\u0642\u0639 \u0627\u0646\u062A\u0642\u0627\u0621 \u0623\u062D\u062F \u0647\u0630\u0647 \u0627\u0644\u062E\u064A\u0627\u0631\u0627\u062A: ${sm(r.values, "|")}`;
            case "too_big":
              {
                const s = r.inclusive ? "<=" : "<",
                  o = e(r.origin);
                return o ? ` \u0623\u0643\u0628\u0631 \u0645\u0646 \u0627\u0644\u0644\u0627\u0632\u0645: \u064A\u0641\u062A\u0631\u0636 \u0623\u0646 \u062A\u0643\u0648\u0646 ${r.origin ?? "\u0627\u0644\u0642\u064A\u0645\u0629"} ${s} ${r.maximum.toString()} ${o.unit ?? "\u0639\u0646\u0635\u0631"}` : `\u0623\u0643\u0628\u0631 \u0645\u0646 \u0627\u0644\u0644\u0627\u0632\u0645: \u064A\u0641\u062A\u0631\u0636 \u0623\u0646 \u062A\u0643\u0648\u0646 ${r.origin ?? "\u0627\u0644\u0642\u064A\u0645\u0629"} ${s} ${r.maximum.toString()}`;
              }
            case "too_small":
              {
                const s = r.inclusive ? ">=" : ">",
                  o = e(r.origin);
                return o ? `\u0623\u0635\u063A\u0631 \u0645\u0646 \u0627\u0644\u0644\u0627\u0632\u0645: \u064A\u0641\u062A\u0631\u0636 \u0644\u0640 ${r.origin} \u0623\u0646 \u064A\u0643\u0648\u0646 ${s} ${r.minimum.toString()} ${o.unit}` : `\u0623\u0635\u063A\u0631 \u0645\u0646 \u0627\u0644\u0644\u0627\u0632\u0645: \u064A\u0641\u062A\u0631\u0636 \u0644\u0640 ${r.origin} \u0623\u0646 \u064A\u0643\u0648\u0646 ${s} ${r.minimum.toString()}`;
              }
            case "invalid_format":
              {
                const s = r;
                return s.format === "starts_with" ? `\u0646\u064E\u0635 \u063A\u064A\u0631 \u0645\u0642\u0628\u0648\u0644: \u064A\u062C\u0628 \u0623\u0646 \u064A\u0628\u062F\u0623 \u0628\u0640 "${r.prefix}"` : s.format === "ends_with" ? `\u0646\u064E\u0635 \u063A\u064A\u0631 \u0645\u0642\u0628\u0648\u0644: \u064A\u062C\u0628 \u0623\u0646 \u064A\u0646\u062A\u0647\u064A \u0628\u0640 "${s.suffix}"` : s.format === "includes" ? `\u0646\u064E\u0635 \u063A\u064A\u0631 \u0645\u0642\u0628\u0648\u0644: \u064A\u062C\u0628 \u0623\u0646 \u064A\u062A\u0636\u0645\u0651\u064E\u0646 "${s.includes}"` : s.format === "regex" ? `\u0646\u064E\u0635 \u063A\u064A\u0631 \u0645\u0642\u0628\u0648\u0644: \u064A\u062C\u0628 \u0623\u0646 \u064A\u0637\u0627\u0628\u0642 \u0627\u0644\u0646\u0645\u0637 ${s.pattern}` : `${n[s.format] ?? r.format} \u063A\u064A\u0631 \u0645\u0642\u0628\u0648\u0644`;
              }
            case "not_multiple_of":
              return `\u0631\u0642\u0645 \u063A\u064A\u0631 \u0645\u0642\u0628\u0648\u0644: \u064A\u062C\u0628 \u0623\u0646 \u064A\u0643\u0648\u0646 \u0645\u0646 \u0645\u0636\u0627\u0639\u0641\u0627\u062A ${r.divisor}`;
            case "unrecognized_keys":
              return `\u0645\u0639\u0631\u0641${r.keys.length > 1 ? "\u0627\u062A" : ""} \u063A\u0631\u064A\u0628${r.keys.length > 1 ? "\u0629" : ""}: ${sm(r.keys, "\u060C ")}`;
            case "invalid_key":
              return `\u0645\u0639\u0631\u0641 \u063A\u064A\u0631 \u0645\u0642\u0628\u0648\u0644 \u0641\u064A ${r.origin}`;
            case "invalid_union":
              return "\u0645\u062F\u062E\u0644 \u063A\u064A\u0631 \u0645\u0642\u0628\u0648\u0644";
            case "invalid_element":
              return `\u0645\u062F\u062E\u0644 \u063A\u064A\u0631 \u0645\u0642\u0628\u0648\u0644 \u0641\u064A ${r.origin}`;
            default:
              return "\u0645\u062F\u062E\u0644 \u063A\u064A\u0631 \u0645\u0642\u0628\u0648\u0644";
          }
        };
      };
    }
  });
function ri1() {
  return {
    localeError: Mkd()
  };
}
var Mkd,
  si1 = L({
    "az.js"() {
      E(), Sy(), Mkd = () => {
        const t = {
          string: {
            unit: "simvol",
            verb: "olmal\u0131d\u0131r"
          },
          file: {
            unit: "bayt",
            verb: "olmal\u0131d\u0131r"
          },
          array: {
            unit: "element",
            verb: "olmal\u0131d\u0131r"
          },
          set: {
            unit: "element",
            verb: "olmal\u0131d\u0131r"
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
                return /^[A-Z]/.test(r.expected) ? `Yanl\u0131\u015F d\u0259y\u0259r: g\xF6zl\u0259nil\u0259n instanceof ${r.expected}, daxil olan ${a}` : `Yanl\u0131\u015F d\u0259y\u0259r: g\xF6zl\u0259nil\u0259n ${s}, daxil olan ${a}`;
              }
            case "invalid_value":
              return r.values.length === 1 ? `Yanl\u0131\u015F d\u0259y\u0259r: g\xF6zl\u0259nil\u0259n ${ak(r.values[0])}` : `Yanl\u0131\u015F se\xE7im: a\u015Fa\u011F\u0131dak\u0131lardan biri olmal\u0131d\u0131r: ${sm(r.values, "|")}`;
            case "too_big":
              {
                const s = r.inclusive ? "<=" : "<",
                  o = e(r.origin);
                return o ? `\xC7ox b\xF6y\xFCk: g\xF6zl\u0259nil\u0259n ${r.origin ?? "d\u0259y\u0259r"} ${s}${r.maximum.toString()} ${o.unit ?? "element"}` : `\xC7ox b\xF6y\xFCk: g\xF6zl\u0259nil\u0259n ${r.origin ?? "d\u0259y\u0259r"} ${s}${r.maximum.toString()}`;
              }
            case "too_small":
              {
                const s = r.inclusive ? ">=" : ">",
                  o = e(r.origin);
                return o ? `\xC7ox ki\xE7ik: g\xF6zl\u0259nil\u0259n ${r.origin} ${s}${r.minimum.toString()} ${o.unit}` : `\xC7ox ki\xE7ik: g\xF6zl\u0259nil\u0259n ${r.origin} ${s}${r.minimum.toString()}`;
              }
            case "invalid_format":
              {
                const s = r;
                return s.format === "starts_with" ? `Yanl\u0131\u015F m\u0259tn: "${s.prefix}" il\u0259 ba\u015Flamal\u0131d\u0131r` : s.format === "ends_with" ? `Yanl\u0131\u015F m\u0259tn: "${s.suffix}" il\u0259 bitm\u0259lidir` : s.format === "includes" ? `Yanl\u0131\u015F m\u0259tn: "${s.includes}" daxil olmal\u0131d\u0131r` : s.format === "regex" ? `Yanl\u0131\u015F m\u0259tn: ${s.pattern} \u015Fablonuna uy\u011Fun olmal\u0131d\u0131r` : `Yanl\u0131\u015F ${n[s.format] ?? r.format}`;
              }
            case "not_multiple_of":
              return `Yanl\u0131\u015F \u0259d\u0259d: ${r.divisor} il\u0259 b\xF6l\xFCn\u0259 bil\u0259n olmal\u0131d\u0131r`;
            case "unrecognized_keys":
              return `Tan\u0131nmayan a\xE7ar${r.keys.length > 1 ? "lar" : ""}: ${sm(r.keys, ", ")}`;
            case "invalid_key":
              return `${r.origin} daxilind\u0259 yanl\u0131\u015F a\xE7ar`;
            case "invalid_union":
              return "Yanl\u0131\u015F d\u0259y\u0259r";
            case "invalid_element":
              return `${r.origin} daxilind\u0259 yanl\u0131\u015F d\u0259y\u0259r`;
            default:
              return "Yanl\u0131\u015F d\u0259y\u0259r";
          }
        };
      };
    }
  });
function Dkd(t, e, n, i) {
  const r = Math.abs(t),
    s = r % 10,
    o = r % 100;
  return o >= 11 && o <= 19 ? i : s === 1 ? e : s >= 2 && s <= 4 ? n : i;
}
function oi1() {
  return {
    localeError: Nkd()
  };
}
var Nkd,
  ai1 = L({
    "be.js"() {
      E(), Sy(), Nkd = () => {
        const t = {
          string: {
            unit: {
              one: "\u0441\u0456\u043C\u0432\u0430\u043B",
              few: "\u0441\u0456\u043C\u0432\u0430\u043B\u044B",
              many: "\u0441\u0456\u043C\u0432\u0430\u043B\u0430\u045E"
            },
            verb: "\u043C\u0435\u0446\u044C"
          },
          array: {
            unit: {
              one: "\u044D\u043B\u0435\u043C\u0435\u043D\u0442",
              few: "\u044D\u043B\u0435\u043C\u0435\u043D\u0442\u044B",
              many: "\u044D\u043B\u0435\u043C\u0435\u043D\u0442\u0430\u045E"
            },
            verb: "\u043C\u0435\u0446\u044C"
          },
          set: {
            unit: {
              one: "\u044D\u043B\u0435\u043C\u0435\u043D\u0442",
              few: "\u044D\u043B\u0435\u043C\u0435\u043D\u0442\u044B",
              many: "\u044D\u043B\u0435\u043C\u0435\u043D\u0442\u0430\u045E"
            },
            verb: "\u043C\u0435\u0446\u044C"
          },
          file: {
            unit: {
              one: "\u0431\u0430\u0439\u0442",
              few: "\u0431\u0430\u0439\u0442\u044B",
              many: "\u0431\u0430\u0439\u0442\u0430\u045E"
            },
            verb: "\u043C\u0435\u0446\u044C"
          }
        };
        function e(r) {
          return t[r] ?? null;
        }
        const n = {
            regex: "\u0443\u0432\u043E\u0434",
            email: "email \u0430\u0434\u0440\u0430\u0441",
            url: "URL",
            emoji: "\u044D\u043C\u043E\u0434\u0437\u0456",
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
            datetime: "ISO \u0434\u0430\u0442\u0430 \u0456 \u0447\u0430\u0441",
            date: "ISO \u0434\u0430\u0442\u0430",
            time: "ISO \u0447\u0430\u0441",
            duration: "ISO \u043F\u0440\u0430\u0446\u044F\u0433\u043B\u0430\u0441\u0446\u044C",
            ipv4: "IPv4 \u0430\u0434\u0440\u0430\u0441",
            ipv6: "IPv6 \u0430\u0434\u0440\u0430\u0441",
            cidrv4: "IPv4 \u0434\u044B\u044F\u043F\u0430\u0437\u043E\u043D",
            cidrv6: "IPv6 \u0434\u044B\u044F\u043F\u0430\u0437\u043E\u043D",
            base64: "\u0440\u0430\u0434\u043E\u043A \u0443 \u0444\u0430\u0440\u043C\u0430\u0446\u0435 base64",
            base64url: "\u0440\u0430\u0434\u043E\u043A \u0443 \u0444\u0430\u0440\u043C\u0430\u0446\u0435 base64url",
            json_string: "JSON \u0440\u0430\u0434\u043E\u043A",
            e164: "\u043D\u0443\u043C\u0430\u0440 E.164",
            jwt: "JWT",
            template_literal: "\u0443\u0432\u043E\u0434"
          },
          i = {
            nan: "NaN",
            number: "\u043B\u0456\u043A",
            array: "\u043C\u0430\u0441\u0456\u045E"
          };
        return r => {
          switch (r.code) {
            case "invalid_type":
              {
                const s = i[r.expected] ?? r.expected,
                  o = Yk(r.input),
                  a = i[o] ?? o;
                return /^[A-Z]/.test(r.expected) ? `\u041D\u044F\u043F\u0440\u0430\u0432\u0456\u043B\u044C\u043D\u044B \u045E\u0432\u043E\u0434: \u0447\u0430\u043A\u0430\u045E\u0441\u044F instanceof ${r.expected}, \u0430\u0442\u0440\u044B\u043C\u0430\u043D\u0430 ${a}` : `\u041D\u044F\u043F\u0440\u0430\u0432\u0456\u043B\u044C\u043D\u044B \u045E\u0432\u043E\u0434: \u0447\u0430\u043A\u0430\u045E\u0441\u044F ${s}, \u0430\u0442\u0440\u044B\u043C\u0430\u043D\u0430 ${a}`;
              }
            case "invalid_value":
              return r.values.length === 1 ? `\u041D\u044F\u043F\u0440\u0430\u0432\u0456\u043B\u044C\u043D\u044B \u045E\u0432\u043E\u0434: \u0447\u0430\u043A\u0430\u043B\u0430\u0441\u044F ${ak(r.values[0])}` : `\u041D\u044F\u043F\u0440\u0430\u0432\u0456\u043B\u044C\u043D\u044B \u0432\u0430\u0440\u044B\u044F\u043D\u0442: \u0447\u0430\u043A\u0430\u045E\u0441\u044F \u0430\u0434\u0437\u0456\u043D \u0437 ${sm(r.values, "|")}`;
            case "too_big":
              {
                const s = r.inclusive ? "<=" : "<",
                  o = e(r.origin);
                if (o) {
                  const a = Number(r.maximum),
                    l = Dkd(a, o.unit.one, o.unit.few, o.unit.many);
                  return `\u0417\u0430\u043D\u0430\u0434\u0442\u0430 \u0432\u044F\u043B\u0456\u043A\u0456: \u0447\u0430\u043A\u0430\u043B\u0430\u0441\u044F, \u0448\u0442\u043E ${r.origin ?? "\u0437\u043D\u0430\u0447\u044D\u043D\u043D\u0435"} \u043F\u0430\u0432\u0456\u043D\u043D\u0430 ${o.verb} ${s}${r.maximum.toString()} ${l}`;
                }
                return `\u0417\u0430\u043D\u0430\u0434\u0442\u0430 \u0432\u044F\u043B\u0456\u043A\u0456: \u0447\u0430\u043A\u0430\u043B\u0430\u0441\u044F, \u0448\u0442\u043E ${r.origin ?? "\u0437\u043D\u0430\u0447\u044D\u043D\u043D\u0435"} \u043F\u0430\u0432\u0456\u043D\u043D\u0430 \u0431\u044B\u0446\u044C ${s}${r.maximum.toString()}`;
              }
            case "too_small":
              {
                const s = r.inclusive ? ">=" : ">",
                  o = e(r.origin);
                if (o) {
                  const a = Number(r.minimum),
                    l = Dkd(a, o.unit.one, o.unit.few, o.unit.many);
                  return `\u0417\u0430\u043D\u0430\u0434\u0442\u0430 \u043C\u0430\u043B\u044B: \u0447\u0430\u043A\u0430\u043B\u0430\u0441\u044F, \u0448\u0442\u043E ${r.origin} \u043F\u0430\u0432\u0456\u043D\u043D\u0430 ${o.verb} ${s}${r.minimum.toString()} ${l}`;
                }
                return `\u0417\u0430\u043D\u0430\u0434\u0442\u0430 \u043C\u0430\u043B\u044B: \u0447\u0430\u043A\u0430\u043B\u0430\u0441\u044F, \u0448\u0442\u043E ${r.origin} \u043F\u0430\u0432\u0456\u043D\u043D\u0430 \u0431\u044B\u0446\u044C ${s}${r.minimum.toString()}`;
              }
            case "invalid_format":
              {
                const s = r;
                return s.format === "starts_with" ? `\u041D\u044F\u043F\u0440\u0430\u0432\u0456\u043B\u044C\u043D\u044B \u0440\u0430\u0434\u043E\u043A: \u043F\u0430\u0432\u0456\u043D\u0435\u043D \u043F\u0430\u0447\u044B\u043D\u0430\u0446\u0446\u0430 \u0437 "${s.prefix}"` : s.format === "ends_with" ? `\u041D\u044F\u043F\u0440\u0430\u0432\u0456\u043B\u044C\u043D\u044B \u0440\u0430\u0434\u043E\u043A: \u043F\u0430\u0432\u0456\u043D\u0435\u043D \u0437\u0430\u043A\u0430\u043D\u0447\u0432\u0430\u0446\u0446\u0430 \u043D\u0430 "${s.suffix}"` : s.format === "includes" ? `\u041D\u044F\u043F\u0440\u0430\u0432\u0456\u043B\u044C\u043D\u044B \u0440\u0430\u0434\u043E\u043A: \u043F\u0430\u0432\u0456\u043D\u0435\u043D \u0437\u043C\u044F\u0448\u0447\u0430\u0446\u044C "${s.includes}"` : s.format === "regex" ? `\u041D\u044F\u043F\u0440\u0430\u0432\u0456\u043B\u044C\u043D\u044B \u0440\u0430\u0434\u043E\u043A: \u043F\u0430\u0432\u0456\u043D\u0435\u043D \u0430\u0434\u043F\u0430\u0432\u044F\u0434\u0430\u0446\u044C \u0448\u0430\u0431\u043B\u043E\u043D\u0443 ${s.pattern}` : `\u041D\u044F\u043F\u0440\u0430\u0432\u0456\u043B\u044C\u043D\u044B ${n[s.format] ?? r.format}`;
              }
            case "not_multiple_of":
              return `\u041D\u044F\u043F\u0440\u0430\u0432\u0456\u043B\u044C\u043D\u044B \u043B\u0456\u043A: \u043F\u0430\u0432\u0456\u043D\u0435\u043D \u0431\u044B\u0446\u044C \u043A\u0440\u0430\u0442\u043D\u044B\u043C ${r.divisor}`;
            case "unrecognized_keys":
              return `\u041D\u0435\u0440\u0430\u0441\u043F\u0430\u0437\u043D\u0430\u043D\u044B ${r.keys.length > 1 ? "\u043A\u043B\u044E\u0447\u044B" : "\u043A\u043B\u044E\u0447"}: ${sm(r.keys, ", ")}`;
            case "invalid_key":
              return `\u041D\u044F\u043F\u0440\u0430\u0432\u0456\u043B\u044C\u043D\u044B \u043A\u043B\u044E\u0447 \u0443 ${r.origin}`;
            case "invalid_union":
              return "\u041D\u044F\u043F\u0440\u0430\u0432\u0456\u043B\u044C\u043D\u044B \u045E\u0432\u043E\u0434";
            case "invalid_element":
              return `\u041D\u044F\u043F\u0440\u0430\u0432\u0456\u043B\u044C\u043D\u0430\u0435 \u0437\u043D\u0430\u0447\u044D\u043D\u043D\u0435 \u045E ${r.origin}`;
            default:
              return "\u041D\u044F\u043F\u0440\u0430\u0432\u0456\u043B\u044C\u043D\u044B \u045E\u0432\u043E\u0434";
          }
        };
      };
    }
  });
function li1() {
  return {
    localeError: Lkd()
  };
}
var Lkd,
  ci1 = L({
    "bg.js"() {
      E(), Sy(), Lkd = () => {
        const t = {
          string: {
            unit: "\u0441\u0438\u043C\u0432\u043E\u043B\u0430",
            verb: "\u0434\u0430 \u0441\u044A\u0434\u044A\u0440\u0436\u0430"
          },
          file: {
            unit: "\u0431\u0430\u0439\u0442\u0430",
            verb: "\u0434\u0430 \u0441\u044A\u0434\u044A\u0440\u0436\u0430"
          },
          array: {
            unit: "\u0435\u043B\u0435\u043C\u0435\u043D\u0442\u0430",
            verb: "\u0434\u0430 \u0441\u044A\u0434\u044A\u0440\u0436\u0430"
          },
          set: {
            unit: "\u0435\u043B\u0435\u043C\u0435\u043D\u0442\u0430",
            verb: "\u0434\u0430 \u0441\u044A\u0434\u044A\u0440\u0436\u0430"
          }
        };
        function e(r) {
          return t[r] ?? null;
        }
        const n = {
            regex: "\u0432\u0445\u043E\u0434",
            email: "\u0438\u043C\u0435\u0439\u043B \u0430\u0434\u0440\u0435\u0441",
            url: "URL",
            emoji: "\u0435\u043C\u043E\u0434\u0436\u0438",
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
            datetime: "ISO \u0432\u0440\u0435\u043C\u0435",
            date: "ISO \u0434\u0430\u0442\u0430",
            time: "ISO \u0432\u0440\u0435\u043C\u0435",
            duration: "ISO \u043F\u0440\u043E\u0434\u044A\u043B\u0436\u0438\u0442\u0435\u043B\u043D\u043E\u0441\u0442",
            ipv4: "IPv4 \u0430\u0434\u0440\u0435\u0441",
            ipv6: "IPv6 \u0430\u0434\u0440\u0435\u0441",
            cidrv4: "IPv4 \u0434\u0438\u0430\u043F\u0430\u0437\u043E\u043D",
            cidrv6: "IPv6 \u0434\u0438\u0430\u043F\u0430\u0437\u043E\u043D",
            base64: "base64-\u043A\u043E\u0434\u0438\u0440\u0430\u043D \u043D\u0438\u0437",
            base64url: "base64url-\u043A\u043E\u0434\u0438\u0440\u0430\u043D \u043D\u0438\u0437",
            json_string: "JSON \u043D\u0438\u0437",
            e164: "E.164 \u043D\u043E\u043C\u0435\u0440",
            jwt: "JWT",
            template_literal: "\u0432\u0445\u043E\u0434"
          },
          i = {
            nan: "NaN",
            number: "\u0447\u0438\u0441\u043B\u043E",
            array: "\u043C\u0430\u0441\u0438\u0432"
          };
        return r => {
          switch (r.code) {
            case "invalid_type":
              {
                const s = i[r.expected] ?? r.expected,
                  o = Yk(r.input),
                  a = i[o] ?? o;
                return /^[A-Z]/.test(r.expected) ? `\u041D\u0435\u0432\u0430\u043B\u0438\u0434\u0435\u043D \u0432\u0445\u043E\u0434: \u043E\u0447\u0430\u043A\u0432\u0430\u043D instanceof ${r.expected}, \u043F\u043E\u043B\u0443\u0447\u0435\u043D ${a}` : `\u041D\u0435\u0432\u0430\u043B\u0438\u0434\u0435\u043D \u0432\u0445\u043E\u0434: \u043E\u0447\u0430\u043A\u0432\u0430\u043D ${s}, \u043F\u043E\u043B\u0443\u0447\u0435\u043D ${a}`;
              }
            case "invalid_value":
              return r.values.length === 1 ? `\u041D\u0435\u0432\u0430\u043B\u0438\u0434\u0435\u043D \u0432\u0445\u043E\u0434: \u043E\u0447\u0430\u043A\u0432\u0430\u043D ${ak(r.values[0])}` : `\u041D\u0435\u0432\u0430\u043B\u0438\u0434\u043D\u0430 \u043E\u043F\u0446\u0438\u044F: \u043E\u0447\u0430\u043A\u0432\u0430\u043D\u043E \u0435\u0434\u043D\u043E \u043E\u0442 ${sm(r.values, "|")}`;
            case "too_big":
              {
                const s = r.inclusive ? "<=" : "<",
                  o = e(r.origin);
                return o ? `\u0422\u0432\u044A\u0440\u0434\u0435 \u0433\u043E\u043B\u044F\u043C\u043E: \u043E\u0447\u0430\u043A\u0432\u0430 \u0441\u0435 ${r.origin ?? "\u0441\u0442\u043E\u0439\u043D\u043E\u0441\u0442"} \u0434\u0430 \u0441\u044A\u0434\u044A\u0440\u0436\u0430 ${s}${r.maximum.toString()} ${o.unit ?? "\u0435\u043B\u0435\u043C\u0435\u043D\u0442\u0430"}` : `\u0422\u0432\u044A\u0440\u0434\u0435 \u0433\u043E\u043B\u044F\u043C\u043E: \u043E\u0447\u0430\u043A\u0432\u0430 \u0441\u0435 ${r.origin ?? "\u0441\u0442\u043E\u0439\u043D\u043E\u0441\u0442"} \u0434\u0430 \u0431\u044A\u0434\u0435 ${s}${r.maximum.toString()}`;
              }
            case "too_small":
              {
                const s = r.inclusive ? ">=" : ">",
                  o = e(r.origin);
                return o ? `\u0422\u0432\u044A\u0440\u0434\u0435 \u043C\u0430\u043B\u043A\u043E: \u043E\u0447\u0430\u043A\u0432\u0430 \u0441\u0435 ${r.origin} \u0434\u0430 \u0441\u044A\u0434\u044A\u0440\u0436\u0430 ${s}${r.minimum.toString()} ${o.unit}` : `\u0422\u0432\u044A\u0440\u0434\u0435 \u043C\u0430\u043B\u043A\u043E: \u043E\u0447\u0430\u043A\u0432\u0430 \u0441\u0435 ${r.origin} \u0434\u0430 \u0431\u044A\u0434\u0435 ${s}${r.minimum.toString()}`;
              }
            case "invalid_format":
              {
                const s = r;
                if (s.format === "starts_with") return `\u041D\u0435\u0432\u0430\u043B\u0438\u0434\u0435\u043D \u043D\u0438\u0437: \u0442\u0440\u044F\u0431\u0432\u0430 \u0434\u0430 \u0437\u0430\u043F\u043E\u0447\u0432\u0430 \u0441 "${s.prefix}"`;
                if (s.format === "ends_with") return `\u041D\u0435\u0432\u0430\u043B\u0438\u0434\u0435\u043D \u043D\u0438\u0437: \u0442\u0440\u044F\u0431\u0432\u0430 \u0434\u0430 \u0437\u0430\u0432\u044A\u0440\u0448\u0432\u0430 \u0441 "${s.suffix}"`;
                if (s.format === "includes") return `\u041D\u0435\u0432\u0430\u043B\u0438\u0434\u0435\u043D \u043D\u0438\u0437: \u0442\u0440\u044F\u0431\u0432\u0430 \u0434\u0430 \u0432\u043A\u043B\u044E\u0447\u0432\u0430 "${s.includes}"`;
                if (s.format === "regex") return `\u041D\u0435\u0432\u0430\u043B\u0438\u0434\u0435\u043D \u043D\u0438\u0437: \u0442\u0440\u044F\u0431\u0432\u0430 \u0434\u0430 \u0441\u044A\u0432\u043F\u0430\u0434\u0430 \u0441 ${s.pattern}`;
                let o = "\u041D\u0435\u0432\u0430\u043B\u0438\u0434\u0435\u043D";
                return s.format === "emoji" && (o = "\u041D\u0435\u0432\u0430\u043B\u0438\u0434\u043D\u043E"), s.format === "datetime" && (o = "\u041D\u0435\u0432\u0430\u043B\u0438\u0434\u043D\u043E"), s.format === "date" && (o = "\u041D\u0435\u0432\u0430\u043B\u0438\u0434\u043D\u0430"), s.format === "time" && (o = "\u041D\u0435\u0432\u0430\u043B\u0438\u0434\u043D\u043E"), s.format === "duration" && (o = "\u041D\u0435\u0432\u0430\u043B\u0438\u0434\u043D\u0430"), `${o} ${n[s.format] ?? r.format}`;
              }
            case "not_multiple_of":
              return `\u041D\u0435\u0432\u0430\u043B\u0438\u0434\u043D\u043E \u0447\u0438\u0441\u043B\u043E: \u0442\u0440\u044F\u0431\u0432\u0430 \u0434\u0430 \u0431\u044A\u0434\u0435 \u043A\u0440\u0430\u0442\u043D\u043E \u043D\u0430 ${r.divisor}`;
            case "unrecognized_keys":
              return `\u041D\u0435\u0440\u0430\u0437\u043F\u043E\u0437\u043D\u0430\u0442${r.keys.length > 1 ? "\u0438" : ""} \u043A\u043B\u044E\u0447${r.keys.length > 1 ? "\u043E\u0432\u0435" : ""}: ${sm(r.keys, ", ")}`;
            case "invalid_key":
              return `\u041D\u0435\u0432\u0430\u043B\u0438\u0434\u0435\u043D \u043A\u043B\u044E\u0447 \u0432 ${r.origin}`;
            case "invalid_union":
              return "\u041D\u0435\u0432\u0430\u043B\u0438\u0434\u0435\u043D \u0432\u0445\u043E\u0434";
            case "invalid_element":
              return `\u041D\u0435\u0432\u0430\u043B\u0438\u0434\u043D\u0430 \u0441\u0442\u043E\u0439\u043D\u043E\u0441\u0442 \u0432 ${r.origin}`;
            default:
              return "\u041D\u0435\u0432\u0430\u043B\u0438\u0434\u0435\u043D \u0432\u0445\u043E\u0434";
          }
        };
      };
    }
  });
function ui1() {
  return {
    localeError: Okd()
  };
}
var Okd,
  di1 = L({
    "ca.js"() {
      E(), Sy(), Okd = () => {
        const t = {
          string: {
            unit: "car\xE0cters",
            verb: "contenir"
          },
          file: {
            unit: "bytes",
            verb: "contenir"
          },
          array: {
            unit: "elements",
            verb: "contenir"
          },
          set: {
            unit: "elements",
            verb: "contenir"
          }
        };
        function e(r) {
          return t[r] ?? null;
        }
        const n = {
            regex: "entrada",
            email: "adre\xE7a electr\xF2nica",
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
            datetime: "data i hora ISO",
            date: "data ISO",
            time: "hora ISO",
            duration: "durada ISO",
            ipv4: "adre\xE7a IPv4",
            ipv6: "adre\xE7a IPv6",
            cidrv4: "rang IPv4",
            cidrv6: "rang IPv6",
            base64: "cadena codificada en base64",
            base64url: "cadena codificada en base64url",
            json_string: "cadena JSON",
            e164: "n\xFAmero E.164",
            jwt: "JWT",
            template_literal: "entrada"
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
                return /^[A-Z]/.test(r.expected) ? `Tipus inv\xE0lid: s'esperava instanceof ${r.expected}, s'ha rebut ${a}` : `Tipus inv\xE0lid: s'esperava ${s}, s'ha rebut ${a}`;
              }
            case "invalid_value":
              return r.values.length === 1 ? `Valor inv\xE0lid: s'esperava ${ak(r.values[0])}` : `Opci\xF3 inv\xE0lida: s'esperava una de ${sm(r.values, " o ")}`;
            case "too_big":
              {
                const s = r.inclusive ? "com a m\xE0xim" : "menys de",
                  o = e(r.origin);
                return o ? `Massa gran: s'esperava que ${r.origin ?? "el valor"} contingu\xE9s ${s} ${r.maximum.toString()} ${o.unit ?? "elements"}` : `Massa gran: s'esperava que ${r.origin ?? "el valor"} fos ${s} ${r.maximum.toString()}`;
              }
            case "too_small":
              {
                const s = r.inclusive ? "com a m\xEDnim" : "m\xE9s de",
                  o = e(r.origin);
                return o ? `Massa petit: s'esperava que ${r.origin} contingu\xE9s ${s} ${r.minimum.toString()} ${o.unit}` : `Massa petit: s'esperava que ${r.origin} fos ${s} ${r.minimum.toString()}`;
              }
            case "invalid_format":
              {
                const s = r;
                return s.format === "starts_with" ? `Format inv\xE0lid: ha de comen\xE7ar amb "${s.prefix}"` : s.format === "ends_with" ? `Format inv\xE0lid: ha d'acabar amb "${s.suffix}"` : s.format === "includes" ? `Format inv\xE0lid: ha d'incloure "${s.includes}"` : s.format === "regex" ? `Format inv\xE0lid: ha de coincidir amb el patr\xF3 ${s.pattern}` : `Format inv\xE0lid per a ${n[s.format] ?? r.format}`;
              }
            case "not_multiple_of":
              return `N\xFAmero inv\xE0lid: ha de ser m\xFAltiple de ${r.divisor}`;
            case "unrecognized_keys":
              return `Clau${r.keys.length > 1 ? "s" : ""} no reconeguda${r.keys.length > 1 ? "s" : ""}: ${sm(r.keys, ", ")}`;
            case "invalid_key":
              return `Clau inv\xE0lida a ${r.origin}`;
            case "invalid_union":
              return "Entrada inv\xE0lida";
            case "invalid_element":
              return `Element inv\xE0lid a ${r.origin}`;
            default:
              return "Entrada inv\xE0lida";
          }
        };
      };
    }
  });
function hi1() {
  return {
    localeError: Fkd()
  };
}