var p0d,
  sr1 = L({
    "no.js"() {
      E(), Sy(), p0d = () => {
        const t = {
          string: {
            unit: "tegn",
            verb: "\xE5 ha"
          },
          file: {
            unit: "bytes",
            verb: "\xE5 ha"
          },
          array: {
            unit: "elementer",
            verb: "\xE5 inneholde"
          },
          set: {
            unit: "elementer",
            verb: "\xE5 inneholde"
          }
        };
        function e(r) {
          return t[r] ?? null;
        }
        const n = {
            regex: "input",
            email: "e-postadresse",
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
            datetime: "ISO dato- og klokkeslett",
            date: "ISO-dato",
            time: "ISO-klokkeslett",
            duration: "ISO-varighet",
            ipv4: "IPv4-omr\xE5de",
            ipv6: "IPv6-omr\xE5de",
            cidrv4: "IPv4-spekter",
            cidrv6: "IPv6-spekter",
            base64: "base64-enkodet streng",
            base64url: "base64url-enkodet streng",
            json_string: "JSON-streng",
            e164: "E.164-nummer",
            jwt: "JWT",
            template_literal: "input"
          },
          i = {
            nan: "NaN",
            number: "tall",
            array: "liste"
          };
        return r => {
          switch (r.code) {
            case "invalid_type":
              {
                const s = i[r.expected] ?? r.expected,
                  o = Yk(r.input),
                  a = i[o] ?? o;
                return /^[A-Z]/.test(r.expected) ? `Ugyldig input: forventet instanceof ${r.expected}, fikk ${a}` : `Ugyldig input: forventet ${s}, fikk ${a}`;
              }
            case "invalid_value":
              return r.values.length === 1 ? `Ugyldig verdi: forventet ${ak(r.values[0])}` : `Ugyldig valg: forventet en av ${sm(r.values, "|")}`;
            case "too_big":
              {
                const s = r.inclusive ? "<=" : "<",
                  o = e(r.origin);
                return o ? `For stor(t): forventet ${r.origin ?? "value"} til \xE5 ha ${s}${r.maximum.toString()} ${o.unit ?? "elementer"}` : `For stor(t): forventet ${r.origin ?? "value"} til \xE5 ha ${s}${r.maximum.toString()}`;
              }
            case "too_small":
              {
                const s = r.inclusive ? ">=" : ">",
                  o = e(r.origin);
                return o ? `For lite(n): forventet ${r.origin} til \xE5 ha ${s}${r.minimum.toString()} ${o.unit}` : `For lite(n): forventet ${r.origin} til \xE5 ha ${s}${r.minimum.toString()}`;
              }
            case "invalid_format":
              {
                const s = r;
                return s.format === "starts_with" ? `Ugyldig streng: m\xE5 starte med "${s.prefix}"` : s.format === "ends_with" ? `Ugyldig streng: m\xE5 ende med "${s.suffix}"` : s.format === "includes" ? `Ugyldig streng: m\xE5 inneholde "${s.includes}"` : s.format === "regex" ? `Ugyldig streng: m\xE5 matche m\xF8nsteret ${s.pattern}` : `Ugyldig ${n[s.format] ?? r.format}`;
              }
            case "not_multiple_of":
              return `Ugyldig tall: m\xE5 v\xE6re et multiplum av ${r.divisor}`;
            case "unrecognized_keys":
              return `${r.keys.length > 1 ? "Ukjente n\xF8kler" : "Ukjent n\xF8kkel"}: ${sm(r.keys, ", ")}`;
            case "invalid_key":
              return `Ugyldig n\xF8kkel i ${r.origin}`;
            case "invalid_union":
              return "Ugyldig input";
            case "invalid_element":
              return `Ugyldig verdi i ${r.origin}`;
            default:
              return "Ugyldig input";
          }
        };
      };
    }
  });
function or1() {
  return {
    localeError: m0d()
  };
}
var m0d,
  ar1 = L({
    "ota.js"() {
      E(), Sy(), m0d = () => {
        const t = {
          string: {
            unit: "harf",
            verb: "olmal\u0131d\u0131r"
          },
          file: {
            unit: "bayt",
            verb: "olmal\u0131d\u0131r"
          },
          array: {
            unit: "unsur",
            verb: "olmal\u0131d\u0131r"
          },
          set: {
            unit: "unsur",
            verb: "olmal\u0131d\u0131r"
          }
        };
        function e(r) {
          return t[r] ?? null;
        }
        const n = {
            regex: "giren",
            email: "epostag\xE2h",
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
            datetime: "ISO heng\xE2m\u0131",
            date: "ISO tarihi",
            time: "ISO zaman\u0131",
            duration: "ISO m\xFCddeti",
            ipv4: "IPv4 ni\u015F\xE2n\u0131",
            ipv6: "IPv6 ni\u015F\xE2n\u0131",
            cidrv4: "IPv4 menzili",
            cidrv6: "IPv6 menzili",
            base64: "base64-\u015Fifreli metin",
            base64url: "base64url-\u015Fifreli metin",
            json_string: "JSON metin",
            e164: "E.164 say\u0131s\u0131",
            jwt: "JWT",
            template_literal: "giren"
          },
          i = {
            nan: "NaN",
            number: "numara",
            array: "saf",
            null: "gayb"
          };
        return r => {
          switch (r.code) {
            case "invalid_type":
              {
                const s = i[r.expected] ?? r.expected,
                  o = Yk(r.input),
                  a = i[o] ?? o;
                return /^[A-Z]/.test(r.expected) ? `F\xE2sit giren: umulan instanceof ${r.expected}, al\u0131nan ${a}` : `F\xE2sit giren: umulan ${s}, al\u0131nan ${a}`;
              }
            case "invalid_value":
              return r.values.length === 1 ? `F\xE2sit giren: umulan ${ak(r.values[0])}` : `F\xE2sit tercih: m\xFBteberler ${sm(r.values, "|")}`;
            case "too_big":
              {
                const s = r.inclusive ? "<=" : "<",
                  o = e(r.origin);
                return o ? `Fazla b\xFCy\xFCk: ${r.origin ?? "value"}, ${s}${r.maximum.toString()} ${o.unit ?? "elements"} sahip olmal\u0131yd\u0131.` : `Fazla b\xFCy\xFCk: ${r.origin ?? "value"}, ${s}${r.maximum.toString()} olmal\u0131yd\u0131.`;
              }
            case "too_small":
              {
                const s = r.inclusive ? ">=" : ">",
                  o = e(r.origin);
                return o ? `Fazla k\xFC\xE7\xFCk: ${r.origin}, ${s}${r.minimum.toString()} ${o.unit} sahip olmal\u0131yd\u0131.` : `Fazla k\xFC\xE7\xFCk: ${r.origin}, ${s}${r.minimum.toString()} olmal\u0131yd\u0131.`;
              }
            case "invalid_format":
              {
                const s = r;
                return s.format === "starts_with" ? `F\xE2sit metin: "${s.prefix}" ile ba\u015Flamal\u0131.` : s.format === "ends_with" ? `F\xE2sit metin: "${s.suffix}" ile bitmeli.` : s.format === "includes" ? `F\xE2sit metin: "${s.includes}" ihtiv\xE2 etmeli.` : s.format === "regex" ? `F\xE2sit metin: ${s.pattern} nak\u015F\u0131na uymal\u0131.` : `F\xE2sit ${n[s.format] ?? r.format}`;
              }
            case "not_multiple_of":
              return `F\xE2sit say\u0131: ${r.divisor} kat\u0131 olmal\u0131yd\u0131.`;
            case "unrecognized_keys":
              return `Tan\u0131nmayan anahtar ${r.keys.length > 1 ? "s" : ""}: ${sm(r.keys, ", ")}`;
            case "invalid_key":
              return `${r.origin} i\xE7in tan\u0131nmayan anahtar var.`;
            case "invalid_union":
              return "Giren tan\u0131namad\u0131.";
            case "invalid_element":
              return `${r.origin} i\xE7in tan\u0131nmayan k\u0131ymet var.`;
            default:
              return "K\u0131ymet tan\u0131namad\u0131.";
          }
        };
      };
    }
  });
function lr1() {
  return {
    localeError: f0d()
  };
}
var f0d,
  cr1 = L({
    "ps.js"() {
      E(), Sy(), f0d = () => {
        const t = {
          string: {
            unit: "\u062A\u0648\u06A9\u064A",
            verb: "\u0648\u0644\u0631\u064A"
          },
          file: {
            unit: "\u0628\u0627\u06CC\u067C\u0633",
            verb: "\u0648\u0644\u0631\u064A"
          },
          array: {
            unit: "\u062A\u0648\u06A9\u064A",
            verb: "\u0648\u0644\u0631\u064A"
          },
          set: {
            unit: "\u062A\u0648\u06A9\u064A",
            verb: "\u0648\u0644\u0631\u064A"
          }
        };
        function e(r) {
          return t[r] ?? null;
        }
        const n = {
            regex: "\u0648\u0631\u0648\u062F\u064A",
            email: "\u0628\u0631\u06CC\u069A\u0646\u0627\u0644\u06CC\u06A9",
            url: "\u06CC\u0648 \u0622\u0631 \u0627\u0644",
            emoji: "\u0627\u06CC\u0645\u0648\u062C\u064A",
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
            datetime: "\u0646\u06CC\u067C\u0647 \u0627\u0648 \u0648\u062E\u062A",
            date: "\u0646\u06D0\u067C\u0647",
            time: "\u0648\u062E\u062A",
            duration: "\u0645\u0648\u062F\u0647",
            ipv4: "\u062F IPv4 \u067E\u062A\u0647",
            ipv6: "\u062F IPv6 \u067E\u062A\u0647",
            cidrv4: "\u062F IPv4 \u0633\u0627\u062D\u0647",
            cidrv6: "\u062F IPv6 \u0633\u0627\u062D\u0647",
            base64: "base64-encoded \u0645\u062A\u0646",
            base64url: "base64url-encoded \u0645\u062A\u0646",
            json_string: "JSON \u0645\u062A\u0646",
            e164: "\u062F E.164 \u0634\u0645\u06D0\u0631\u0647",
            jwt: "JWT",
            template_literal: "\u0648\u0631\u0648\u062F\u064A"
          },
          i = {
            nan: "NaN",
            number: "\u0639\u062F\u062F",
            array: "\u0627\u0631\u06D0"
          };
        return r => {
          switch (r.code) {
            case "invalid_type":
              {
                const s = i[r.expected] ?? r.expected,
                  o = Yk(r.input),
                  a = i[o] ?? o;
                return /^[A-Z]/.test(r.expected) ? `\u0646\u0627\u0633\u0645 \u0648\u0631\u0648\u062F\u064A: \u0628\u0627\u06CC\u062F instanceof ${r.expected} \u0648\u0627\u06CC, \u0645\u06AB\u0631 ${a} \u062A\u0631\u0644\u0627\u0633\u0647 \u0634\u0648` : `\u0646\u0627\u0633\u0645 \u0648\u0631\u0648\u062F\u064A: \u0628\u0627\u06CC\u062F ${s} \u0648\u0627\u06CC, \u0645\u06AB\u0631 ${a} \u062A\u0631\u0644\u0627\u0633\u0647 \u0634\u0648`;
              }
            case "invalid_value":
              return r.values.length === 1 ? `\u0646\u0627\u0633\u0645 \u0648\u0631\u0648\u062F\u064A: \u0628\u0627\u06CC\u062F ${ak(r.values[0])} \u0648\u0627\u06CC` : `\u0646\u0627\u0633\u0645 \u0627\u0646\u062A\u062E\u0627\u0628: \u0628\u0627\u06CC\u062F \u06CC\u0648 \u0644\u0647 ${sm(r.values, "|")} \u0685\u062E\u0647 \u0648\u0627\u06CC`;
            case "too_big":
              {
                const s = r.inclusive ? "<=" : "<",
                  o = e(r.origin);
                return o ? `\u0689\u06CC\u0631 \u0644\u0648\u06CC: ${r.origin ?? "\u0627\u0631\u0632\u069A\u062A"} \u0628\u0627\u06CC\u062F ${s}${r.maximum.toString()} ${o.unit ?? "\u0639\u0646\u0635\u0631\u0648\u0646\u0647"} \u0648\u0644\u0631\u064A` : `\u0689\u06CC\u0631 \u0644\u0648\u06CC: ${r.origin ?? "\u0627\u0631\u0632\u069A\u062A"} \u0628\u0627\u06CC\u062F ${s}${r.maximum.toString()} \u0648\u064A`;
              }
            case "too_small":
              {
                const s = r.inclusive ? ">=" : ">",
                  o = e(r.origin);
                return o ? `\u0689\u06CC\u0631 \u06A9\u0648\u0686\u0646\u06CC: ${r.origin} \u0628\u0627\u06CC\u062F ${s}${r.minimum.toString()} ${o.unit} \u0648\u0644\u0631\u064A` : `\u0689\u06CC\u0631 \u06A9\u0648\u0686\u0646\u06CC: ${r.origin} \u0628\u0627\u06CC\u062F ${s}${r.minimum.toString()} \u0648\u064A`;
              }
            case "invalid_format":
              {
                const s = r;
                return s.format === "starts_with" ? `\u0646\u0627\u0633\u0645 \u0645\u062A\u0646: \u0628\u0627\u06CC\u062F \u062F "${s.prefix}" \u0633\u0631\u0647 \u067E\u06CC\u0644 \u0634\u064A` : s.format === "ends_with" ? `\u0646\u0627\u0633\u0645 \u0645\u062A\u0646: \u0628\u0627\u06CC\u062F \u062F "${s.suffix}" \u0633\u0631\u0647 \u067E\u0627\u06CC \u062A\u0647 \u0648\u0631\u0633\u064A\u0696\u064A` : s.format === "includes" ? `\u0646\u0627\u0633\u0645 \u0645\u062A\u0646: \u0628\u0627\u06CC\u062F "${s.includes}" \u0648\u0644\u0631\u064A` : s.format === "regex" ? `\u0646\u0627\u0633\u0645 \u0645\u062A\u0646: \u0628\u0627\u06CC\u062F \u062F ${s.pattern} \u0633\u0631\u0647 \u0645\u0637\u0627\u0628\u0642\u062A \u0648\u0644\u0631\u064A` : `${n[s.format] ?? r.format} \u0646\u0627\u0633\u0645 \u062F\u06CC`;
              }
            case "not_multiple_of":
              return `\u0646\u0627\u0633\u0645 \u0639\u062F\u062F: \u0628\u0627\u06CC\u062F \u062F ${r.divisor} \u0645\u0636\u0631\u0628 \u0648\u064A`;
            case "unrecognized_keys":
              return `\u0646\u0627\u0633\u0645 ${r.keys.length > 1 ? "\u06A9\u0644\u06CC\u0689\u0648\u0646\u0647" : "\u06A9\u0644\u06CC\u0689"}: ${sm(r.keys, ", ")}`;
            case "invalid_key":
              return `\u0646\u0627\u0633\u0645 \u06A9\u0644\u06CC\u0689 \u067E\u0647 ${r.origin} \u06A9\u06D0`;
            case "invalid_union":
              return "\u0646\u0627\u0633\u0645\u0647 \u0648\u0631\u0648\u062F\u064A";
            case "invalid_element":
              return `\u0646\u0627\u0633\u0645 \u0639\u0646\u0635\u0631 \u067E\u0647 ${r.origin} \u06A9\u06D0`;
            default:
              return "\u0646\u0627\u0633\u0645\u0647 \u0648\u0631\u0648\u062F\u064A";
          }
        };
      };
    }
  });
function ur1() {
  return {
    localeError: g0d()
  };
}
var g0d,
  dr1 = L({
    "pl.js"() {
      E(), Sy(), g0d = () => {
        const t = {
          string: {
            unit: "znak\xF3w",
            verb: "mie\u0107"
          },
          file: {
            unit: "bajt\xF3w",
            verb: "mie\u0107"
          },
          array: {
            unit: "element\xF3w",
            verb: "mie\u0107"
          },
          set: {
            unit: "element\xF3w",
            verb: "mie\u0107"
          }
        };
        function e(r) {
          return t[r] ?? null;
        }
        const n = {
            regex: "wyra\u017Cenie",
            email: "adres email",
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
            datetime: "data i godzina w formacie ISO",
            date: "data w formacie ISO",
            time: "godzina w formacie ISO",
            duration: "czas trwania ISO",
            ipv4: "adres IPv4",
            ipv6: "adres IPv6",
            cidrv4: "zakres IPv4",
            cidrv6: "zakres IPv6",
            base64: "ci\u0105g znak\xF3w zakodowany w formacie base64",
            base64url: "ci\u0105g znak\xF3w zakodowany w formacie base64url",
            json_string: "ci\u0105g znak\xF3w w formacie JSON",
            e164: "liczba E.164",
            jwt: "JWT",
            template_literal: "wej\u015Bcie"
          },
          i = {
            nan: "NaN",
            number: "liczba",
            array: "tablica"
          };
        return r => {
          switch (r.code) {
            case "invalid_type":
              {
                const s = i[r.expected] ?? r.expected,
                  o = Yk(r.input),
                  a = i[o] ?? o;
                return /^[A-Z]/.test(r.expected) ? `Nieprawid\u0142owe dane wej\u015Bciowe: oczekiwano instanceof ${r.expected}, otrzymano ${a}` : `Nieprawid\u0142owe dane wej\u015Bciowe: oczekiwano ${s}, otrzymano ${a}`;
              }
            case "invalid_value":
              return r.values.length === 1 ? `Nieprawid\u0142owe dane wej\u015Bciowe: oczekiwano ${ak(r.values[0])}` : `Nieprawid\u0142owa opcja: oczekiwano jednej z warto\u015Bci ${sm(r.values, "|")}`;
            case "too_big":
              {
                const s = r.inclusive ? "<=" : "<",
                  o = e(r.origin);
                return o ? `Za du\u017Ca warto\u015B\u0107: oczekiwano, \u017Ce ${r.origin ?? "warto\u015B\u0107"} b\u0119dzie mie\u0107 ${s}${r.maximum.toString()} ${o.unit ?? "element\xF3w"}` : `Zbyt du\u017C(y/a/e): oczekiwano, \u017Ce ${r.origin ?? "warto\u015B\u0107"} b\u0119dzie wynosi\u0107 ${s}${r.maximum.toString()}`;
              }
            case "too_small":
              {
                const s = r.inclusive ? ">=" : ">",
                  o = e(r.origin);
                return o ? `Za ma\u0142a warto\u015B\u0107: oczekiwano, \u017Ce ${r.origin ?? "warto\u015B\u0107"} b\u0119dzie mie\u0107 ${s}${r.minimum.toString()} ${o.unit ?? "element\xF3w"}` : `Zbyt ma\u0142(y/a/e): oczekiwano, \u017Ce ${r.origin ?? "warto\u015B\u0107"} b\u0119dzie wynosi\u0107 ${s}${r.minimum.toString()}`;
              }
            case "invalid_format":
              {
                const s = r;
                return s.format === "starts_with" ? `Nieprawid\u0142owy ci\u0105g znak\xF3w: musi zaczyna\u0107 si\u0119 od "${s.prefix}"` : s.format === "ends_with" ? `Nieprawid\u0142owy ci\u0105g znak\xF3w: musi ko\u0144czy\u0107 si\u0119 na "${s.suffix}"` : s.format === "includes" ? `Nieprawid\u0142owy ci\u0105g znak\xF3w: musi zawiera\u0107 "${s.includes}"` : s.format === "regex" ? `Nieprawid\u0142owy ci\u0105g znak\xF3w: musi odpowiada\u0107 wzorcowi ${s.pattern}` : `Nieprawid\u0142ow(y/a/e) ${n[s.format] ?? r.format}`;
              }
            case "not_multiple_of":
              return `Nieprawid\u0142owa liczba: musi by\u0107 wielokrotno\u015Bci\u0105 ${r.divisor}`;
            case "unrecognized_keys":
              return `Nierozpoznane klucze${r.keys.length > 1 ? "s" : ""}: ${sm(r.keys, ", ")}`;
            case "invalid_key":
              return `Nieprawid\u0142owy klucz w ${r.origin}`;
            case "invalid_union":
              return "Nieprawid\u0142owe dane wej\u015Bciowe";
            case "invalid_element":
              return `Nieprawid\u0142owa warto\u015B\u0107 w ${r.origin}`;
            default:
              return "Nieprawid\u0142owe dane wej\u015Bciowe";
          }
        };
      };
    }
  });
function hr1() {
  return {
    localeError: v0d()
  };
}
var v0d,
  pr1 = L({
    "pt.js"() {
      E(), Sy(), v0d = () => {
        const t = {
          string: {
            unit: "caracteres",
            verb: "ter"
          },
          file: {
            unit: "bytes",
            verb: "ter"
          },
          array: {
            unit: "itens",
            verb: "ter"
          },
          set: {
            unit: "itens",
            verb: "ter"
          }
        };
        function e(r) {
          return t[r] ?? null;
        }
        const n = {
            regex: "padr\xE3o",
            email: "endere\xE7o de e-mail",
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
            datetime: "data e hora ISO",
            date: "data ISO",
            time: "hora ISO",
            duration: "dura\xE7\xE3o ISO",
            ipv4: "endere\xE7o IPv4",
            ipv6: "endere\xE7o IPv6",
            cidrv4: "faixa de IPv4",
            cidrv6: "faixa de IPv6",
            base64: "texto codificado em base64",
            base64url: "URL codificada em base64",
            json_string: "texto JSON",
            e164: "n\xFAmero E.164",
            jwt: "JWT",
            template_literal: "entrada"
          },
          i = {
            nan: "NaN",
            number: "n\xFAmero",
            null: "nulo"
          };
        return r => {
          switch (r.code) {
            case "invalid_type":
              {
                const s = i[r.expected] ?? r.expected,
                  o = Yk(r.input),
                  a = i[o] ?? o;
                return /^[A-Z]/.test(r.expected) ? `Tipo inv\xE1lido: esperado instanceof ${r.expected}, recebido ${a}` : `Tipo inv\xE1lido: esperado ${s}, recebido ${a}`;
              }
            case "invalid_value":
              return r.values.length === 1 ? `Entrada inv\xE1lida: esperado ${ak(r.values[0])}` : `Op\xE7\xE3o inv\xE1lida: esperada uma das ${sm(r.values, "|")}`;
            case "too_big":
              {
                const s = r.inclusive ? "<=" : "<",
                  o = e(r.origin);
                return o ? `Muito grande: esperado que ${r.origin ?? "valor"} tivesse ${s}${r.maximum.toString()} ${o.unit ?? "elementos"}` : `Muito grande: esperado que ${r.origin ?? "valor"} fosse ${s}${r.maximum.toString()}`;
              }
            case "too_small":
              {
                const s = r.inclusive ? ">=" : ">",
                  o = e(r.origin);
                return o ? `Muito pequeno: esperado que ${r.origin} tivesse ${s}${r.minimum.toString()} ${o.unit}` : `Muito pequeno: esperado que ${r.origin} fosse ${s}${r.minimum.toString()}`;
              }
            case "invalid_format":
              {
                const s = r;
                return s.format === "starts_with" ? `Texto inv\xE1lido: deve come\xE7ar com "${s.prefix}"` : s.format === "ends_with" ? `Texto inv\xE1lido: deve terminar com "${s.suffix}"` : s.format === "includes" ? `Texto inv\xE1lido: deve incluir "${s.includes}"` : s.format === "regex" ? `Texto inv\xE1lido: deve corresponder ao padr\xE3o ${s.pattern}` : `${n[s.format] ?? r.format} inv\xE1lido`;
              }
            case "not_multiple_of":
              return `N\xFAmero inv\xE1lido: deve ser m\xFAltiplo de ${r.divisor}`;
            case "unrecognized_keys":
              return `Chave${r.keys.length > 1 ? "s" : ""} desconhecida${r.keys.length > 1 ? "s" : ""}: ${sm(r.keys, ", ")}`;
            case "invalid_key":
              return `Chave inv\xE1lida em ${r.origin}`;
            case "invalid_union":
              return "Entrada inv\xE1lida";
            case "invalid_element":
              return `Valor inv\xE1lido em ${r.origin}`;
            default:
              return "Campo inv\xE1lido";
          }
        };
      };
    }
  });
function _0d(t, e, n, i) {
  const r = Math.abs(t),
    s = r % 10,
    o = r % 100;
  return o >= 11 && o <= 19 ? i : s === 1 ? e : s >= 2 && s <= 4 ? n : i;
}
function mr1() {
  return {
    localeError: b0d()
  };
}
var b0d,
  fr1 = L({
    "ru.js"() {
      E(), Sy(), b0d = () => {
        const t = {
          string: {
            unit: {
              one: "\u0441\u0438\u043C\u0432\u043E\u043B",
              few: "\u0441\u0438\u043C\u0432\u043E\u043B\u0430",
              many: "\u0441\u0438\u043C\u0432\u043E\u043B\u043E\u0432"
            },
            verb: "\u0438\u043C\u0435\u0442\u044C"
          },
          file: {
            unit: {
              one: "\u0431\u0430\u0439\u0442",
              few: "\u0431\u0430\u0439\u0442\u0430",
              many: "\u0431\u0430\u0439\u0442"
            },
            verb: "\u0438\u043C\u0435\u0442\u044C"
          },
          array: {
            unit: {
              one: "\u044D\u043B\u0435\u043C\u0435\u043D\u0442",
              few: "\u044D\u043B\u0435\u043C\u0435\u043D\u0442\u0430",
              many: "\u044D\u043B\u0435\u043C\u0435\u043D\u0442\u043E\u0432"
            },
            verb: "\u0438\u043C\u0435\u0442\u044C"
          },
          set: {
            unit: {
              one: "\u044D\u043B\u0435\u043C\u0435\u043D\u0442",
              few: "\u044D\u043B\u0435\u043C\u0435\u043D\u0442\u0430",
              many: "\u044D\u043B\u0435\u043C\u0435\u043D\u0442\u043E\u0432"
            },
            verb: "\u0438\u043C\u0435\u0442\u044C"
          }
        };
        function e(r) {
          return t[r] ?? null;
        }
        const n = {
            regex: "\u0432\u0432\u043E\u0434",
            email: "email \u0430\u0434\u0440\u0435\u0441",
            url: "URL",
            emoji: "\u044D\u043C\u043E\u0434\u0437\u0438",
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
            datetime: "ISO \u0434\u0430\u0442\u0430 \u0438 \u0432\u0440\u0435\u043C\u044F",
            date: "ISO \u0434\u0430\u0442\u0430",
            time: "ISO \u0432\u0440\u0435\u043C\u044F",
            duration: "ISO \u0434\u043B\u0438\u0442\u0435\u043B\u044C\u043D\u043E\u0441\u0442\u044C",
            ipv4: "IPv4 \u0430\u0434\u0440\u0435\u0441",
            ipv6: "IPv6 \u0430\u0434\u0440\u0435\u0441",
            cidrv4: "IPv4 \u0434\u0438\u0430\u043F\u0430\u0437\u043E\u043D",
            cidrv6: "IPv6 \u0434\u0438\u0430\u043F\u0430\u0437\u043E\u043D",
            base64: "\u0441\u0442\u0440\u043E\u043A\u0430 \u0432 \u0444\u043E\u0440\u043C\u0430\u0442\u0435 base64",
            base64url: "\u0441\u0442\u0440\u043E\u043A\u0430 \u0432 \u0444\u043E\u0440\u043C\u0430\u0442\u0435 base64url",
            json_string: "JSON \u0441\u0442\u0440\u043E\u043A\u0430",
            e164: "\u043D\u043E\u043C\u0435\u0440 E.164",
            jwt: "JWT",
            template_literal: "\u0432\u0432\u043E\u0434"
          },
          i = {
            nan: "NaN",
            number: "\u0447\u0438\u0441\u043B\u043E",
            array: "\u043C\u0430\u0441\u0441\u0438\u0432"
          };
        return r => {
          switch (r.code) {
            case "invalid_type":
              {
                const s = i[r.expected] ?? r.expected,
                  o = Yk(r.input),
                  a = i[o] ?? o;
                return /^[A-Z]/.test(r.expected) ? `\u041D\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u0432\u0432\u043E\u0434: \u043E\u0436\u0438\u0434\u0430\u043B\u043E\u0441\u044C instanceof ${r.expected}, \u043F\u043E\u043B\u0443\u0447\u0435\u043D\u043E ${a}` : `\u041D\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u0432\u0432\u043E\u0434: \u043E\u0436\u0438\u0434\u0430\u043B\u043E\u0441\u044C ${s}, \u043F\u043E\u043B\u0443\u0447\u0435\u043D\u043E ${a}`;
              }
            case "invalid_value":
              return r.values.length === 1 ? `\u041D\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u0432\u0432\u043E\u0434: \u043E\u0436\u0438\u0434\u0430\u043B\u043E\u0441\u044C ${ak(r.values[0])}` : `\u041D\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u0432\u0430\u0440\u0438\u0430\u043D\u0442: \u043E\u0436\u0438\u0434\u0430\u043B\u043E\u0441\u044C \u043E\u0434\u043D\u043E \u0438\u0437 ${sm(r.values, "|")}`;
            case "too_big":
              {
                const s = r.inclusive ? "<=" : "<",
                  o = e(r.origin);
                if (o) {
                  const a = Number(r.maximum),
                    l = _0d(a, o.unit.one, o.unit.few, o.unit.many);
                  return `\u0421\u043B\u0438\u0448\u043A\u043E\u043C \u0431\u043E\u043B\u044C\u0448\u043E\u0435 \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u0435: \u043E\u0436\u0438\u0434\u0430\u043B\u043E\u0441\u044C, \u0447\u0442\u043E ${r.origin ?? "\u0437\u043D\u0430\u0447\u0435\u043D\u0438\u0435"} \u0431\u0443\u0434\u0435\u0442 \u0438\u043C\u0435\u0442\u044C ${s}${r.maximum.toString()} ${l}`;
                }
                return `\u0421\u043B\u0438\u0448\u043A\u043E\u043C \u0431\u043E\u043B\u044C\u0448\u043E\u0435 \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u0435: \u043E\u0436\u0438\u0434\u0430\u043B\u043E\u0441\u044C, \u0447\u0442\u043E ${r.origin ?? "\u0437\u043D\u0430\u0447\u0435\u043D\u0438\u0435"} \u0431\u0443\u0434\u0435\u0442 ${s}${r.maximum.toString()}`;
              }
            case "too_small":
              {
                const s = r.inclusive ? ">=" : ">",
                  o = e(r.origin);
                if (o) {
                  const a = Number(r.minimum),
                    l = _0d(a, o.unit.one, o.unit.few, o.unit.many);
                  return `\u0421\u043B\u0438\u0448\u043A\u043E\u043C \u043C\u0430\u043B\u0435\u043D\u044C\u043A\u043E\u0435 \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u0435: \u043E\u0436\u0438\u0434\u0430\u043B\u043E\u0441\u044C, \u0447\u0442\u043E ${r.origin} \u0431\u0443\u0434\u0435\u0442 \u0438\u043C\u0435\u0442\u044C ${s}${r.minimum.toString()} ${l}`;
                }
                return `\u0421\u043B\u0438\u0448\u043A\u043E\u043C \u043C\u0430\u043B\u0435\u043D\u044C\u043A\u043E\u0435 \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u0435: \u043E\u0436\u0438\u0434\u0430\u043B\u043E\u0441\u044C, \u0447\u0442\u043E ${r.origin} \u0431\u0443\u0434\u0435\u0442 ${s}${r.minimum.toString()}`;
              }
            case "invalid_format":
              {
                const s = r;
                return s.format === "starts_with" ? `\u041D\u0435\u0432\u0435\u0440\u043D\u0430\u044F \u0441\u0442\u0440\u043E\u043A\u0430: \u0434\u043E\u043B\u0436\u043D\u0430 \u043D\u0430\u0447\u0438\u043D\u0430\u0442\u044C\u0441\u044F \u0441 "${s.prefix}"` : s.format === "ends_with" ? `\u041D\u0435\u0432\u0435\u0440\u043D\u0430\u044F \u0441\u0442\u0440\u043E\u043A\u0430: \u0434\u043E\u043B\u0436\u043D\u0430 \u0437\u0430\u043A\u0430\u043D\u0447\u0438\u0432\u0430\u0442\u044C\u0441\u044F \u043D\u0430 "${s.suffix}"` : s.format === "includes" ? `\u041D\u0435\u0432\u0435\u0440\u043D\u0430\u044F \u0441\u0442\u0440\u043E\u043A\u0430: \u0434\u043E\u043B\u0436\u043D\u0430 \u0441\u043E\u0434\u0435\u0440\u0436\u0430\u0442\u044C "${s.includes}"` : s.format === "regex" ? `\u041D\u0435\u0432\u0435\u0440\u043D\u0430\u044F \u0441\u0442\u0440\u043E\u043A\u0430: \u0434\u043E\u043B\u0436\u043D\u0430 \u0441\u043E\u043E\u0442\u0432\u0435\u0442\u0441\u0442\u0432\u043E\u0432\u0430\u0442\u044C \u0448\u0430\u0431\u043B\u043E\u043D\u0443 ${s.pattern}` : `\u041D\u0435\u0432\u0435\u0440\u043D\u044B\u0439 ${n[s.format] ?? r.format}`;
              }
            case "not_multiple_of":
              return `\u041D\u0435\u0432\u0435\u0440\u043D\u043E\u0435 \u0447\u0438\u0441\u043B\u043E: \u0434\u043E\u043B\u0436\u043D\u043E \u0431\u044B\u0442\u044C \u043A\u0440\u0430\u0442\u043D\u044B\u043C ${r.divisor}`;
            case "unrecognized_keys":
              return `\u041D\u0435\u0440\u0430\u0441\u043F\u043E\u0437\u043D\u0430\u043D\u043D${r.keys.length > 1 ? "\u044B\u0435" : "\u044B\u0439"} \u043A\u043B\u044E\u0447${r.keys.length > 1 ? "\u0438" : ""}: ${sm(r.keys, ", ")}`;
            case "invalid_key":
              return `\u041D\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u043A\u043B\u044E\u0447 \u0432 ${r.origin}`;
            case "invalid_union":
              return "\u041D\u0435\u0432\u0435\u0440\u043D\u044B\u0435 \u0432\u0445\u043E\u0434\u043D\u044B\u0435 \u0434\u0430\u043D\u043D\u044B\u0435";
            case "invalid_element":
              return `\u041D\u0435\u0432\u0435\u0440\u043D\u043E\u0435 \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u0435 \u0432 ${r.origin}`;
            default:
              return "\u041D\u0435\u0432\u0435\u0440\u043D\u044B\u0435 \u0432\u0445\u043E\u0434\u043D\u044B\u0435 \u0434\u0430\u043D\u043D\u044B\u0435";
          }
        };
      };
    }
  });
function gr1() {
  return {
    localeError: y0d()
  };
}
var y0d,
  vr1 = L({
    "sl.js"() {
      E(), Sy(), y0d = () => {
        const t = {
          string: {
            unit: "znakov",
            verb: "imeti"
          },
          file: {
            unit: "bajtov",
            verb: "imeti"
          },
          array: {
            unit: "elementov",
            verb: "imeti"
          },
          set: {
            unit: "elementov",
            verb: "imeti"
          }
        };
        function e(r) {
          return t[r] ?? null;
        }
        const n = {
            regex: "vnos",
            email: "e-po\u0161tni naslov",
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
            datetime: "ISO datum in \u010Das",
            date: "ISO datum",
            time: "ISO \u010Das",
            duration: "ISO trajanje",
            ipv4: "IPv4 naslov",
            ipv6: "IPv6 naslov",
            cidrv4: "obseg IPv4",
            cidrv6: "obseg IPv6",
            base64: "base64 kodiran niz",
            base64url: "base64url kodiran niz",
            json_string: "JSON niz",
            e164: "E.164 \u0161tevilka",
            jwt: "JWT",
            template_literal: "vnos"
          },
          i = {
            nan: "NaN",
            number: "\u0161tevilo",
            array: "tabela"
          };
        return r => {
          switch (r.code) {
            case "invalid_type":
              {
                const s = i[r.expected] ?? r.expected,
                  o = Yk(r.input),
                  a = i[o] ?? o;
                return /^[A-Z]/.test(r.expected) ? `Neveljaven vnos: pri\u010Dakovano instanceof ${r.expected}, prejeto ${a}` : `Neveljaven vnos: pri\u010Dakovano ${s}, prejeto ${a}`;
              }
            case "invalid_value":
              return r.values.length === 1 ? `Neveljaven vnos: pri\u010Dakovano ${ak(r.values[0])}` : `Neveljavna mo\u017Enost: pri\u010Dakovano eno izmed ${sm(r.values, "|")}`;
            case "too_big":
              {
                const s = r.inclusive ? "<=" : "<",
                  o = e(r.origin);
                return o ? `Preveliko: pri\u010Dakovano, da bo ${r.origin ?? "vrednost"} imelo ${s}${r.maximum.toString()} ${o.unit ?? "elementov"}` : `Preveliko: pri\u010Dakovano, da bo ${r.origin ?? "vrednost"} ${s}${r.maximum.toString()}`;
              }
            case "too_small":
              {
                const s = r.inclusive ? ">=" : ">",
                  o = e(r.origin);
                return o ? `Premajhno: pri\u010Dakovano, da bo ${r.origin} imelo ${s}${r.minimum.toString()} ${o.unit}` : `Premajhno: pri\u010Dakovano, da bo ${r.origin} ${s}${r.minimum.toString()}`;
              }
            case "invalid_format":
              {
                const s = r;
                return s.format === "starts_with" ? `Neveljaven niz: mora se za\u010Deti z "${s.prefix}"` : s.format === "ends_with" ? `Neveljaven niz: mora se kon\u010Dati z "${s.suffix}"` : s.format === "includes" ? `Neveljaven niz: mora vsebovati "${s.includes}"` : s.format === "regex" ? `Neveljaven niz: mora ustrezati vzorcu ${s.pattern}` : `Neveljaven ${n[s.format] ?? r.format}`;
              }
            case "not_multiple_of":
              return `Neveljavno \u0161tevilo: mora biti ve\u010Dkratnik ${r.divisor}`;
            case "unrecognized_keys":
              return `Neprepoznan${r.keys.length > 1 ? "i klju\u010Di" : " klju\u010D"}: ${sm(r.keys, ", ")}`;
            case "invalid_key":
              return `Neveljaven klju\u010D v ${r.origin}`;
            case "invalid_union":
              return "Neveljaven vnos";
            case "invalid_element":
              return `Neveljavna vrednost v ${r.origin}`;
            default:
              return "Neveljaven vnos";
          }
        };
      };
    }
  });
function _r1() {
  return {
    localeError: S0d()
  };
}