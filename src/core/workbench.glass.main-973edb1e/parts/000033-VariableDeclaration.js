var Zkd,
  Li1 = L({
    "hy.js"() {
      E(), Sy(), Zkd = () => {
        const t = {
          string: {
            unit: {
              one: "\u0576\u0577\u0561\u0576",
              many: "\u0576\u0577\u0561\u0576\u0576\u0565\u0580"
            },
            verb: "\u0578\u0582\u0576\u0565\u0576\u0561\u056C"
          },
          file: {
            unit: {
              one: "\u0562\u0561\u0575\u0569",
              many: "\u0562\u0561\u0575\u0569\u0565\u0580"
            },
            verb: "\u0578\u0582\u0576\u0565\u0576\u0561\u056C"
          },
          array: {
            unit: {
              one: "\u057F\u0561\u0580\u0580",
              many: "\u057F\u0561\u0580\u0580\u0565\u0580"
            },
            verb: "\u0578\u0582\u0576\u0565\u0576\u0561\u056C"
          },
          set: {
            unit: {
              one: "\u057F\u0561\u0580\u0580",
              many: "\u057F\u0561\u0580\u0580\u0565\u0580"
            },
            verb: "\u0578\u0582\u0576\u0565\u0576\u0561\u056C"
          }
        };
        function e(r) {
          return t[r] ?? null;
        }
        const n = {
            regex: "\u0574\u0578\u0582\u057F\u0584",
            email: "\u0567\u056C. \u0570\u0561\u057D\u0581\u0565",
            url: "URL",
            emoji: "\u0567\u0574\u0578\u057B\u056B",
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
            datetime: "ISO \u0561\u0574\u057D\u0561\u0569\u056B\u057E \u0587 \u056A\u0561\u0574",
            date: "ISO \u0561\u0574\u057D\u0561\u0569\u056B\u057E",
            time: "ISO \u056A\u0561\u0574",
            duration: "ISO \u057F\u0587\u0578\u0572\u0578\u0582\u0569\u0575\u0578\u0582\u0576",
            ipv4: "IPv4 \u0570\u0561\u057D\u0581\u0565",
            ipv6: "IPv6 \u0570\u0561\u057D\u0581\u0565",
            cidrv4: "IPv4 \u0574\u056B\u057B\u0561\u056F\u0561\u0575\u0584",
            cidrv6: "IPv6 \u0574\u056B\u057B\u0561\u056F\u0561\u0575\u0584",
            base64: "base64 \u0571\u0587\u0561\u0579\u0561\u0583\u0578\u057E \u057F\u0578\u0572",
            base64url: "base64url \u0571\u0587\u0561\u0579\u0561\u0583\u0578\u057E \u057F\u0578\u0572",
            json_string: "JSON \u057F\u0578\u0572",
            e164: "E.164 \u0570\u0561\u0574\u0561\u0580",
            jwt: "JWT",
            template_literal: "\u0574\u0578\u0582\u057F\u0584"
          },
          i = {
            nan: "NaN",
            number: "\u0569\u056B\u057E",
            array: "\u0566\u0561\u0576\u0563\u057E\u0561\u056E"
          };
        return r => {
          switch (r.code) {
            case "invalid_type":
              {
                const s = i[r.expected] ?? r.expected,
                  o = Yk(r.input),
                  a = i[o] ?? o;
                return /^[A-Z]/.test(r.expected) ? `\u054D\u056D\u0561\u056C \u0574\u0578\u0582\u057F\u0584\u0561\u0563\u0580\u0578\u0582\u0574\u2024 \u057D\u057A\u0561\u057D\u057E\u0578\u0582\u0574 \u0567\u0580 instanceof ${r.expected}, \u057D\u057F\u0561\u0581\u057E\u0565\u056C \u0567 ${a}` : `\u054D\u056D\u0561\u056C \u0574\u0578\u0582\u057F\u0584\u0561\u0563\u0580\u0578\u0582\u0574\u2024 \u057D\u057A\u0561\u057D\u057E\u0578\u0582\u0574 \u0567\u0580 ${s}, \u057D\u057F\u0561\u0581\u057E\u0565\u056C \u0567 ${a}`;
              }
            case "invalid_value":
              return r.values.length === 1 ? `\u054D\u056D\u0561\u056C \u0574\u0578\u0582\u057F\u0584\u0561\u0563\u0580\u0578\u0582\u0574\u2024 \u057D\u057A\u0561\u057D\u057E\u0578\u0582\u0574 \u0567\u0580 ${ak(r.values[1])}` : `\u054D\u056D\u0561\u056C \u057F\u0561\u0580\u0562\u0565\u0580\u0561\u056F\u2024 \u057D\u057A\u0561\u057D\u057E\u0578\u0582\u0574 \u0567\u0580 \u0570\u0565\u057F\u0587\u0575\u0561\u056C\u0576\u0565\u0580\u056B\u0581 \u0574\u0565\u056F\u0568\u055D ${sm(r.values, "|")}`;
            case "too_big":
              {
                const s = r.inclusive ? "<=" : "<",
                  o = e(r.origin);
                if (o) {
                  const a = Number(r.maximum),
                    l = Qkd(a, o.unit.one, o.unit.many);
                  return `\u0549\u0561\u0583\u0561\u0566\u0561\u0576\u0581 \u0574\u0565\u056E \u0561\u0580\u056A\u0565\u0584\u2024 \u057D\u057A\u0561\u057D\u057E\u0578\u0582\u0574 \u0567, \u0578\u0580 ${Hmn(r.origin ?? "\u0561\u0580\u056A\u0565\u0584")} \u056F\u0578\u0582\u0576\u0565\u0576\u0561 ${s}${r.maximum.toString()} ${l}`;
                }
                return `\u0549\u0561\u0583\u0561\u0566\u0561\u0576\u0581 \u0574\u0565\u056E \u0561\u0580\u056A\u0565\u0584\u2024 \u057D\u057A\u0561\u057D\u057E\u0578\u0582\u0574 \u0567, \u0578\u0580 ${Hmn(r.origin ?? "\u0561\u0580\u056A\u0565\u0584")} \u056C\u056B\u0576\u056B ${s}${r.maximum.toString()}`;
              }
            case "too_small":
              {
                const s = r.inclusive ? ">=" : ">",
                  o = e(r.origin);
                if (o) {
                  const a = Number(r.minimum),
                    l = Qkd(a, o.unit.one, o.unit.many);
                  return `\u0549\u0561\u0583\u0561\u0566\u0561\u0576\u0581 \u0583\u0578\u0584\u0580 \u0561\u0580\u056A\u0565\u0584\u2024 \u057D\u057A\u0561\u057D\u057E\u0578\u0582\u0574 \u0567, \u0578\u0580 ${Hmn(r.origin)} \u056F\u0578\u0582\u0576\u0565\u0576\u0561 ${s}${r.minimum.toString()} ${l}`;
                }
                return `\u0549\u0561\u0583\u0561\u0566\u0561\u0576\u0581 \u0583\u0578\u0584\u0580 \u0561\u0580\u056A\u0565\u0584\u2024 \u057D\u057A\u0561\u057D\u057E\u0578\u0582\u0574 \u0567, \u0578\u0580 ${Hmn(r.origin)} \u056C\u056B\u0576\u056B ${s}${r.minimum.toString()}`;
              }
            case "invalid_format":
              {
                const s = r;
                return s.format === "starts_with" ? `\u054D\u056D\u0561\u056C \u057F\u0578\u0572\u2024 \u057A\u0565\u057F\u0584 \u0567 \u057D\u056F\u057D\u057E\u056B "${s.prefix}"-\u0578\u057E` : s.format === "ends_with" ? `\u054D\u056D\u0561\u056C \u057F\u0578\u0572\u2024 \u057A\u0565\u057F\u0584 \u0567 \u0561\u057E\u0561\u0580\u057F\u057E\u056B "${s.suffix}"-\u0578\u057E` : s.format === "includes" ? `\u054D\u056D\u0561\u056C \u057F\u0578\u0572\u2024 \u057A\u0565\u057F\u0584 \u0567 \u057A\u0561\u0580\u0578\u0582\u0576\u0561\u056F\u056B "${s.includes}"` : s.format === "regex" ? `\u054D\u056D\u0561\u056C \u057F\u0578\u0572\u2024 \u057A\u0565\u057F\u0584 \u0567 \u0570\u0561\u0574\u0561\u057A\u0561\u057F\u0561\u057D\u056D\u0561\u0576\u056B ${s.pattern} \u0571\u0587\u0561\u0579\u0561\u0583\u056B\u0576` : `\u054D\u056D\u0561\u056C ${n[s.format] ?? r.format}`;
              }
            case "not_multiple_of":
              return `\u054D\u056D\u0561\u056C \u0569\u056B\u057E\u2024 \u057A\u0565\u057F\u0584 \u0567 \u0562\u0561\u0566\u0574\u0561\u057A\u0561\u057F\u056B\u056F \u056C\u056B\u0576\u056B ${r.divisor}-\u056B`;
            case "unrecognized_keys":
              return `\u0549\u0573\u0561\u0576\u0561\u0579\u057E\u0561\u056E \u0562\u0561\u0576\u0561\u056C\u056B${r.keys.length > 1 ? "\u0576\u0565\u0580" : ""}. ${sm(r.keys, ", ")}`;
            case "invalid_key":
              return `\u054D\u056D\u0561\u056C \u0562\u0561\u0576\u0561\u056C\u056B ${Hmn(r.origin)}-\u0578\u0582\u0574`;
            case "invalid_union":
              return "\u054D\u056D\u0561\u056C \u0574\u0578\u0582\u057F\u0584\u0561\u0563\u0580\u0578\u0582\u0574";
            case "invalid_element":
              return `\u054D\u056D\u0561\u056C \u0561\u0580\u056A\u0565\u0584 ${Hmn(r.origin)}-\u0578\u0582\u0574`;
            default:
              return "\u054D\u056D\u0561\u056C \u0574\u0578\u0582\u057F\u0584\u0561\u0563\u0580\u0578\u0582\u0574";
          }
        };
      };
    }
  });
function Oi1() {
  return {
    localeError: Jkd()
  };
}
var Jkd,
  Fi1 = L({
    "id.js"() {
      E(), Sy(), Jkd = () => {
        const t = {
          string: {
            unit: "karakter",
            verb: "memiliki"
          },
          file: {
            unit: "byte",
            verb: "memiliki"
          },
          array: {
            unit: "item",
            verb: "memiliki"
          },
          set: {
            unit: "item",
            verb: "memiliki"
          }
        };
        function e(r) {
          return t[r] ?? null;
        }
        const n = {
            regex: "input",
            email: "alamat email",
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
            datetime: "tanggal dan waktu format ISO",
            date: "tanggal format ISO",
            time: "jam format ISO",
            duration: "durasi format ISO",
            ipv4: "alamat IPv4",
            ipv6: "alamat IPv6",
            cidrv4: "rentang alamat IPv4",
            cidrv6: "rentang alamat IPv6",
            base64: "string dengan enkode base64",
            base64url: "string dengan enkode base64url",
            json_string: "string JSON",
            e164: "angka E.164",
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
                return /^[A-Z]/.test(r.expected) ? `Input tidak valid: diharapkan instanceof ${r.expected}, diterima ${a}` : `Input tidak valid: diharapkan ${s}, diterima ${a}`;
              }
            case "invalid_value":
              return r.values.length === 1 ? `Input tidak valid: diharapkan ${ak(r.values[0])}` : `Pilihan tidak valid: diharapkan salah satu dari ${sm(r.values, "|")}`;
            case "too_big":
              {
                const s = r.inclusive ? "<=" : "<",
                  o = e(r.origin);
                return o ? `Terlalu besar: diharapkan ${r.origin ?? "value"} memiliki ${s}${r.maximum.toString()} ${o.unit ?? "elemen"}` : `Terlalu besar: diharapkan ${r.origin ?? "value"} menjadi ${s}${r.maximum.toString()}`;
              }
            case "too_small":
              {
                const s = r.inclusive ? ">=" : ">",
                  o = e(r.origin);
                return o ? `Terlalu kecil: diharapkan ${r.origin} memiliki ${s}${r.minimum.toString()} ${o.unit}` : `Terlalu kecil: diharapkan ${r.origin} menjadi ${s}${r.minimum.toString()}`;
              }
            case "invalid_format":
              {
                const s = r;
                return s.format === "starts_with" ? `String tidak valid: harus dimulai dengan "${s.prefix}"` : s.format === "ends_with" ? `String tidak valid: harus berakhir dengan "${s.suffix}"` : s.format === "includes" ? `String tidak valid: harus menyertakan "${s.includes}"` : s.format === "regex" ? `String tidak valid: harus sesuai pola ${s.pattern}` : `${n[s.format] ?? r.format} tidak valid`;
              }
            case "not_multiple_of":
              return `Angka tidak valid: harus kelipatan dari ${r.divisor}`;
            case "unrecognized_keys":
              return `Kunci tidak dikenali ${r.keys.length > 1 ? "s" : ""}: ${sm(r.keys, ", ")}`;
            case "invalid_key":
              return `Kunci tidak valid di ${r.origin}`;
            case "invalid_union":
              return "Input tidak valid";
            case "invalid_element":
              return `Nilai tidak valid di ${r.origin}`;
            default:
              return "Input tidak valid";
          }
        };
      };
    }
  });
function Bi1() {
  return {
    localeError: e0d()
  };
}
var e0d,
  Ui1 = L({
    "is.js"() {
      E(), Sy(), e0d = () => {
        const t = {
          string: {
            unit: "stafi",
            verb: "a\xF0 hafa"
          },
          file: {
            unit: "b\xE6ti",
            verb: "a\xF0 hafa"
          },
          array: {
            unit: "hluti",
            verb: "a\xF0 hafa"
          },
          set: {
            unit: "hluti",
            verb: "a\xF0 hafa"
          }
        };
        function e(r) {
          return t[r] ?? null;
        }
        const n = {
            regex: "gildi",
            email: "netfang",
            url: "vefsl\xF3\xF0",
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
            datetime: "ISO dagsetning og t\xEDmi",
            date: "ISO dagsetning",
            time: "ISO t\xEDmi",
            duration: "ISO t\xEDmalengd",
            ipv4: "IPv4 address",
            ipv6: "IPv6 address",
            cidrv4: "IPv4 range",
            cidrv6: "IPv6 range",
            base64: "base64-encoded strengur",
            base64url: "base64url-encoded strengur",
            json_string: "JSON strengur",
            e164: "E.164 t\xF6lugildi",
            jwt: "JWT",
            template_literal: "gildi"
          },
          i = {
            nan: "NaN",
            number: "n\xFAmer",
            array: "fylki"
          };
        return r => {
          switch (r.code) {
            case "invalid_type":
              {
                const s = i[r.expected] ?? r.expected,
                  o = Yk(r.input),
                  a = i[o] ?? o;
                return /^[A-Z]/.test(r.expected) ? `Rangt gildi: \xDE\xFA sl\xF3st inn ${a} \xFEar sem \xE1 a\xF0 vera instanceof ${r.expected}` : `Rangt gildi: \xDE\xFA sl\xF3st inn ${a} \xFEar sem \xE1 a\xF0 vera ${s}`;
              }
            case "invalid_value":
              return r.values.length === 1 ? `Rangt gildi: gert r\xE1\xF0 fyrir ${ak(r.values[0])}` : `\xD3gilt val: m\xE1 vera eitt af eftirfarandi ${sm(r.values, "|")}`;
            case "too_big":
              {
                const s = r.inclusive ? "<=" : "<",
                  o = e(r.origin);
                return o ? `Of st\xF3rt: gert er r\xE1\xF0 fyrir a\xF0 ${r.origin ?? "gildi"} hafi ${s}${r.maximum.toString()} ${o.unit ?? "hluti"}` : `Of st\xF3rt: gert er r\xE1\xF0 fyrir a\xF0 ${r.origin ?? "gildi"} s\xE9 ${s}${r.maximum.toString()}`;
              }
            case "too_small":
              {
                const s = r.inclusive ? ">=" : ">",
                  o = e(r.origin);
                return o ? `Of l\xEDti\xF0: gert er r\xE1\xF0 fyrir a\xF0 ${r.origin} hafi ${s}${r.minimum.toString()} ${o.unit}` : `Of l\xEDti\xF0: gert er r\xE1\xF0 fyrir a\xF0 ${r.origin} s\xE9 ${s}${r.minimum.toString()}`;
              }
            case "invalid_format":
              {
                const s = r;
                return s.format === "starts_with" ? `\xD3gildur strengur: ver\xF0ur a\xF0 byrja \xE1 "${s.prefix}"` : s.format === "ends_with" ? `\xD3gildur strengur: ver\xF0ur a\xF0 enda \xE1 "${s.suffix}"` : s.format === "includes" ? `\xD3gildur strengur: ver\xF0ur a\xF0 innihalda "${s.includes}"` : s.format === "regex" ? `\xD3gildur strengur: ver\xF0ur a\xF0 fylgja mynstri ${s.pattern}` : `Rangt ${n[s.format] ?? r.format}`;
              }
            case "not_multiple_of":
              return `R\xF6ng tala: ver\xF0ur a\xF0 vera margfeldi af ${r.divisor}`;
            case "unrecognized_keys":
              return `\xD3\xFEekkt ${r.keys.length > 1 ? "ir lyklar" : "ur lykill"}: ${sm(r.keys, ", ")}`;
            case "invalid_key":
              return `Rangur lykill \xED ${r.origin}`;
            case "invalid_union":
              return "Rangt gildi";
            case "invalid_element":
              return `Rangt gildi \xED ${r.origin}`;
            default:
              return "Rangt gildi";
          }
        };
      };
    }
  });
function ji1() {
  return {
    localeError: t0d()
  };
}
var t0d,
  $i1 = L({
    "it.js"() {
      E(), Sy(), t0d = () => {
        const t = {
          string: {
            unit: "caratteri",
            verb: "avere"
          },
          file: {
            unit: "byte",
            verb: "avere"
          },
          array: {
            unit: "elementi",
            verb: "avere"
          },
          set: {
            unit: "elementi",
            verb: "avere"
          }
        };
        function e(r) {
          return t[r] ?? null;
        }
        const n = {
            regex: "input",
            email: "indirizzo email",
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
            datetime: "data e ora ISO",
            date: "data ISO",
            time: "ora ISO",
            duration: "durata ISO",
            ipv4: "indirizzo IPv4",
            ipv6: "indirizzo IPv6",
            cidrv4: "intervallo IPv4",
            cidrv6: "intervallo IPv6",
            base64: "stringa codificata in base64",
            base64url: "URL codificata in base64",
            json_string: "stringa JSON",
            e164: "numero E.164",
            jwt: "JWT",
            template_literal: "input"
          },
          i = {
            nan: "NaN",
            number: "numero",
            array: "vettore"
          };
        return r => {
          switch (r.code) {
            case "invalid_type":
              {
                const s = i[r.expected] ?? r.expected,
                  o = Yk(r.input),
                  a = i[o] ?? o;
                return /^[A-Z]/.test(r.expected) ? `Input non valido: atteso instanceof ${r.expected}, ricevuto ${a}` : `Input non valido: atteso ${s}, ricevuto ${a}`;
              }
            case "invalid_value":
              return r.values.length === 1 ? `Input non valido: atteso ${ak(r.values[0])}` : `Opzione non valida: atteso uno tra ${sm(r.values, "|")}`;
            case "too_big":
              {
                const s = r.inclusive ? "<=" : "<",
                  o = e(r.origin);
                return o ? `Troppo grande: ${r.origin ?? "valore"} deve avere ${s}${r.maximum.toString()} ${o.unit ?? "elementi"}` : `Troppo grande: ${r.origin ?? "valore"} deve essere ${s}${r.maximum.toString()}`;
              }
            case "too_small":
              {
                const s = r.inclusive ? ">=" : ">",
                  o = e(r.origin);
                return o ? `Troppo piccolo: ${r.origin} deve avere ${s}${r.minimum.toString()} ${o.unit}` : `Troppo piccolo: ${r.origin} deve essere ${s}${r.minimum.toString()}`;
              }
            case "invalid_format":
              {
                const s = r;
                return s.format === "starts_with" ? `Stringa non valida: deve iniziare con "${s.prefix}"` : s.format === "ends_with" ? `Stringa non valida: deve terminare con "${s.suffix}"` : s.format === "includes" ? `Stringa non valida: deve includere "${s.includes}"` : s.format === "regex" ? `Stringa non valida: deve corrispondere al pattern ${s.pattern}` : `Invalid ${n[s.format] ?? r.format}`;
              }
            case "not_multiple_of":
              return `Numero non valido: deve essere un multiplo di ${r.divisor}`;
            case "unrecognized_keys":
              return `Chiav${r.keys.length > 1 ? "i" : "e"} non riconosciut${r.keys.length > 1 ? "e" : "a"}: ${sm(r.keys, ", ")}`;
            case "invalid_key":
              return `Chiave non valida in ${r.origin}`;
            case "invalid_union":
              return "Input non valido";
            case "invalid_element":
              return `Valore non valido in ${r.origin}`;
            default:
              return "Input non valido";
          }
        };
      };
    }
  });
function Hi1() {
  return {
    localeError: n0d()
  };
}
var n0d,
  Wi1 = L({
    "ja.js"() {
      E(), Sy(), n0d = () => {
        const t = {
          string: {
            unit: "\u6587\u5B57",
            verb: "\u3067\u3042\u308B"
          },
          file: {
            unit: "\u30D0\u30A4\u30C8",
            verb: "\u3067\u3042\u308B"
          },
          array: {
            unit: "\u8981\u7D20",
            verb: "\u3067\u3042\u308B"
          },
          set: {
            unit: "\u8981\u7D20",
            verb: "\u3067\u3042\u308B"
          }
        };
        function e(r) {
          return t[r] ?? null;
        }
        const n = {
            regex: "\u5165\u529B\u5024",
            email: "\u30E1\u30FC\u30EB\u30A2\u30C9\u30EC\u30B9",
            url: "URL",
            emoji: "\u7D75\u6587\u5B57",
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
            datetime: "ISO\u65E5\u6642",
            date: "ISO\u65E5\u4ED8",
            time: "ISO\u6642\u523B",
            duration: "ISO\u671F\u9593",
            ipv4: "IPv4\u30A2\u30C9\u30EC\u30B9",
            ipv6: "IPv6\u30A2\u30C9\u30EC\u30B9",
            cidrv4: "IPv4\u7BC4\u56F2",
            cidrv6: "IPv6\u7BC4\u56F2",
            base64: "base64\u30A8\u30F3\u30B3\u30FC\u30C9\u6587\u5B57\u5217",
            base64url: "base64url\u30A8\u30F3\u30B3\u30FC\u30C9\u6587\u5B57\u5217",
            json_string: "JSON\u6587\u5B57\u5217",
            e164: "E.164\u756A\u53F7",
            jwt: "JWT",
            template_literal: "\u5165\u529B\u5024"
          },
          i = {
            nan: "NaN",
            number: "\u6570\u5024",
            array: "\u914D\u5217"
          };
        return r => {
          switch (r.code) {
            case "invalid_type":
              {
                const s = i[r.expected] ?? r.expected,
                  o = Yk(r.input),
                  a = i[o] ?? o;
                return /^[A-Z]/.test(r.expected) ? `\u7121\u52B9\u306A\u5165\u529B: instanceof ${r.expected}\u304C\u671F\u5F85\u3055\u308C\u307E\u3057\u305F\u304C\u3001${a}\u304C\u5165\u529B\u3055\u308C\u307E\u3057\u305F` : `\u7121\u52B9\u306A\u5165\u529B: ${s}\u304C\u671F\u5F85\u3055\u308C\u307E\u3057\u305F\u304C\u3001${a}\u304C\u5165\u529B\u3055\u308C\u307E\u3057\u305F`;
              }
            case "invalid_value":
              return r.values.length === 1 ? `\u7121\u52B9\u306A\u5165\u529B: ${ak(r.values[0])}\u304C\u671F\u5F85\u3055\u308C\u307E\u3057\u305F` : `\u7121\u52B9\u306A\u9078\u629E: ${sm(r.values, "\u3001")}\u306E\u3044\u305A\u308C\u304B\u3067\u3042\u308B\u5FC5\u8981\u304C\u3042\u308A\u307E\u3059`;
            case "too_big":
              {
                const s = r.inclusive ? "\u4EE5\u4E0B\u3067\u3042\u308B" : "\u3088\u308A\u5C0F\u3055\u3044",
                  o = e(r.origin);
                return o ? `\u5927\u304D\u3059\u304E\u308B\u5024: ${r.origin ?? "\u5024"}\u306F${r.maximum.toString()}${o.unit ?? "\u8981\u7D20"}${s}\u5FC5\u8981\u304C\u3042\u308A\u307E\u3059` : `\u5927\u304D\u3059\u304E\u308B\u5024: ${r.origin ?? "\u5024"}\u306F${r.maximum.toString()}${s}\u5FC5\u8981\u304C\u3042\u308A\u307E\u3059`;
              }
            case "too_small":
              {
                const s = r.inclusive ? "\u4EE5\u4E0A\u3067\u3042\u308B" : "\u3088\u308A\u5927\u304D\u3044",
                  o = e(r.origin);
                return o ? `\u5C0F\u3055\u3059\u304E\u308B\u5024: ${r.origin}\u306F${r.minimum.toString()}${o.unit}${s}\u5FC5\u8981\u304C\u3042\u308A\u307E\u3059` : `\u5C0F\u3055\u3059\u304E\u308B\u5024: ${r.origin}\u306F${r.minimum.toString()}${s}\u5FC5\u8981\u304C\u3042\u308A\u307E\u3059`;
              }
            case "invalid_format":
              {
                const s = r;
                return s.format === "starts_with" ? `\u7121\u52B9\u306A\u6587\u5B57\u5217: "${s.prefix}"\u3067\u59CB\u307E\u308B\u5FC5\u8981\u304C\u3042\u308A\u307E\u3059` : s.format === "ends_with" ? `\u7121\u52B9\u306A\u6587\u5B57\u5217: "${s.suffix}"\u3067\u7D42\u308F\u308B\u5FC5\u8981\u304C\u3042\u308A\u307E\u3059` : s.format === "includes" ? `\u7121\u52B9\u306A\u6587\u5B57\u5217: "${s.includes}"\u3092\u542B\u3080\u5FC5\u8981\u304C\u3042\u308A\u307E\u3059` : s.format === "regex" ? `\u7121\u52B9\u306A\u6587\u5B57\u5217: \u30D1\u30BF\u30FC\u30F3${s.pattern}\u306B\u4E00\u81F4\u3059\u308B\u5FC5\u8981\u304C\u3042\u308A\u307E\u3059` : `\u7121\u52B9\u306A${n[s.format] ?? r.format}`;
              }
            case "not_multiple_of":
              return `\u7121\u52B9\u306A\u6570\u5024: ${r.divisor}\u306E\u500D\u6570\u3067\u3042\u308B\u5FC5\u8981\u304C\u3042\u308A\u307E\u3059`;
            case "unrecognized_keys":
              return `\u8A8D\u8B58\u3055\u308C\u3066\u3044\u306A\u3044\u30AD\u30FC${r.keys.length > 1 ? "\u7FA4" : ""}: ${sm(r.keys, "\u3001")}`;
            case "invalid_key":
              return `${r.origin}\u5185\u306E\u7121\u52B9\u306A\u30AD\u30FC`;
            case "invalid_union":
              return "\u7121\u52B9\u306A\u5165\u529B";
            case "invalid_element":
              return `${r.origin}\u5185\u306E\u7121\u52B9\u306A\u5024`;
            default:
              return "\u7121\u52B9\u306A\u5165\u529B";
          }
        };
      };
    }
  });
function Gi1() {
  return {
    localeError: i0d()
  };
}
var i0d,
  qi1 = L({
    "ka.js"() {
      E(), Sy(), i0d = () => {
        const t = {
          string: {
            unit: "\u10E1\u10D8\u10DB\u10D1\u10DD\u10DA\u10DD",
            verb: "\u10E3\u10DC\u10D3\u10D0 \u10E8\u10D4\u10D8\u10EA\u10D0\u10D5\u10D3\u10D4\u10E1"
          },
          file: {
            unit: "\u10D1\u10D0\u10D8\u10E2\u10D8",
            verb: "\u10E3\u10DC\u10D3\u10D0 \u10E8\u10D4\u10D8\u10EA\u10D0\u10D5\u10D3\u10D4\u10E1"
          },
          array: {
            unit: "\u10D4\u10DA\u10D4\u10DB\u10D4\u10DC\u10E2\u10D8",
            verb: "\u10E3\u10DC\u10D3\u10D0 \u10E8\u10D4\u10D8\u10EA\u10D0\u10D5\u10D3\u10D4\u10E1"
          },
          set: {
            unit: "\u10D4\u10DA\u10D4\u10DB\u10D4\u10DC\u10E2\u10D8",
            verb: "\u10E3\u10DC\u10D3\u10D0 \u10E8\u10D4\u10D8\u10EA\u10D0\u10D5\u10D3\u10D4\u10E1"
          }
        };
        function e(r) {
          return t[r] ?? null;
        }
        const n = {
            regex: "\u10E8\u10D4\u10E7\u10D5\u10D0\u10DC\u10D0",
            email: "\u10D4\u10DA-\u10E4\u10DD\u10E1\u10E2\u10D8\u10E1 \u10DB\u10D8\u10E1\u10D0\u10DB\u10D0\u10E0\u10D7\u10D8",
            url: "URL",
            emoji: "\u10D4\u10DB\u10DD\u10EF\u10D8",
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
            datetime: "\u10D7\u10D0\u10E0\u10D8\u10E6\u10D8-\u10D3\u10E0\u10DD",
            date: "\u10D7\u10D0\u10E0\u10D8\u10E6\u10D8",
            time: "\u10D3\u10E0\u10DD",
            duration: "\u10EE\u10D0\u10DC\u10D2\u10E0\u10EB\u10DA\u10D8\u10D5\u10DD\u10D1\u10D0",
            ipv4: "IPv4 \u10DB\u10D8\u10E1\u10D0\u10DB\u10D0\u10E0\u10D7\u10D8",
            ipv6: "IPv6 \u10DB\u10D8\u10E1\u10D0\u10DB\u10D0\u10E0\u10D7\u10D8",
            cidrv4: "IPv4 \u10D3\u10D8\u10D0\u10DE\u10D0\u10D6\u10DD\u10DC\u10D8",
            cidrv6: "IPv6 \u10D3\u10D8\u10D0\u10DE\u10D0\u10D6\u10DD\u10DC\u10D8",
            base64: "base64-\u10D9\u10DD\u10D3\u10D8\u10E0\u10D4\u10D1\u10E3\u10DA\u10D8 \u10E1\u10E2\u10E0\u10D8\u10DC\u10D2\u10D8",
            base64url: "base64url-\u10D9\u10DD\u10D3\u10D8\u10E0\u10D4\u10D1\u10E3\u10DA\u10D8 \u10E1\u10E2\u10E0\u10D8\u10DC\u10D2\u10D8",
            json_string: "JSON \u10E1\u10E2\u10E0\u10D8\u10DC\u10D2\u10D8",
            e164: "E.164 \u10DC\u10DD\u10DB\u10D4\u10E0\u10D8",
            jwt: "JWT",
            template_literal: "\u10E8\u10D4\u10E7\u10D5\u10D0\u10DC\u10D0"
          },
          i = {
            nan: "NaN",
            number: "\u10E0\u10D8\u10EA\u10EE\u10D5\u10D8",
            string: "\u10E1\u10E2\u10E0\u10D8\u10DC\u10D2\u10D8",
            boolean: "\u10D1\u10E3\u10DA\u10D4\u10D0\u10DC\u10D8",
            function: "\u10E4\u10E3\u10DC\u10E5\u10EA\u10D8\u10D0",
            array: "\u10DB\u10D0\u10E1\u10D8\u10D5\u10D8"
          };
        return r => {
          switch (r.code) {
            case "invalid_type":
              {
                const s = i[r.expected] ?? r.expected,
                  o = Yk(r.input),
                  a = i[o] ?? o;
                return /^[A-Z]/.test(r.expected) ? `\u10D0\u10E0\u10D0\u10E1\u10EC\u10DD\u10E0\u10D8 \u10E8\u10D4\u10E7\u10D5\u10D0\u10DC\u10D0: \u10DB\u10DD\u10E1\u10D0\u10DA\u10DD\u10D3\u10DC\u10D4\u10DA\u10D8 instanceof ${r.expected}, \u10DB\u10D8\u10E6\u10D4\u10D1\u10E3\u10DA\u10D8 ${a}` : `\u10D0\u10E0\u10D0\u10E1\u10EC\u10DD\u10E0\u10D8 \u10E8\u10D4\u10E7\u10D5\u10D0\u10DC\u10D0: \u10DB\u10DD\u10E1\u10D0\u10DA\u10DD\u10D3\u10DC\u10D4\u10DA\u10D8 ${s}, \u10DB\u10D8\u10E6\u10D4\u10D1\u10E3\u10DA\u10D8 ${a}`;
              }
            case "invalid_value":
              return r.values.length === 1 ? `\u10D0\u10E0\u10D0\u10E1\u10EC\u10DD\u10E0\u10D8 \u10E8\u10D4\u10E7\u10D5\u10D0\u10DC\u10D0: \u10DB\u10DD\u10E1\u10D0\u10DA\u10DD\u10D3\u10DC\u10D4\u10DA\u10D8 ${ak(r.values[0])}` : `\u10D0\u10E0\u10D0\u10E1\u10EC\u10DD\u10E0\u10D8 \u10D5\u10D0\u10E0\u10D8\u10D0\u10DC\u10E2\u10D8: \u10DB\u10DD\u10E1\u10D0\u10DA\u10DD\u10D3\u10DC\u10D4\u10DA\u10D8\u10D0 \u10D4\u10E0\u10D7-\u10D4\u10E0\u10D7\u10D8 ${sm(r.values, "|")}-\u10D3\u10D0\u10DC`;
            case "too_big":
              {
                const s = r.inclusive ? "<=" : "<",
                  o = e(r.origin);
                return o ? `\u10D6\u10D4\u10D3\u10DB\u10D4\u10E2\u10D0\u10D3 \u10D3\u10D8\u10D3\u10D8: \u10DB\u10DD\u10E1\u10D0\u10DA\u10DD\u10D3\u10DC\u10D4\u10DA\u10D8 ${r.origin ?? "\u10DB\u10DC\u10D8\u10E8\u10D5\u10DC\u10D4\u10DA\u10DD\u10D1\u10D0"} ${o.verb} ${s}${r.maximum.toString()} ${o.unit}` : `\u10D6\u10D4\u10D3\u10DB\u10D4\u10E2\u10D0\u10D3 \u10D3\u10D8\u10D3\u10D8: \u10DB\u10DD\u10E1\u10D0\u10DA\u10DD\u10D3\u10DC\u10D4\u10DA\u10D8 ${r.origin ?? "\u10DB\u10DC\u10D8\u10E8\u10D5\u10DC\u10D4\u10DA\u10DD\u10D1\u10D0"} \u10D8\u10E7\u10DD\u10E1 ${s}${r.maximum.toString()}`;
              }
            case "too_small":
              {
                const s = r.inclusive ? ">=" : ">",
                  o = e(r.origin);
                return o ? `\u10D6\u10D4\u10D3\u10DB\u10D4\u10E2\u10D0\u10D3 \u10DE\u10D0\u10E2\u10D0\u10E0\u10D0: \u10DB\u10DD\u10E1\u10D0\u10DA\u10DD\u10D3\u10DC\u10D4\u10DA\u10D8 ${r.origin} ${o.verb} ${s}${r.minimum.toString()} ${o.unit}` : `\u10D6\u10D4\u10D3\u10DB\u10D4\u10E2\u10D0\u10D3 \u10DE\u10D0\u10E2\u10D0\u10E0\u10D0: \u10DB\u10DD\u10E1\u10D0\u10DA\u10DD\u10D3\u10DC\u10D4\u10DA\u10D8 ${r.origin} \u10D8\u10E7\u10DD\u10E1 ${s}${r.minimum.toString()}`;
              }
            case "invalid_format":
              {
                const s = r;
                return s.format === "starts_with" ? `\u10D0\u10E0\u10D0\u10E1\u10EC\u10DD\u10E0\u10D8 \u10E1\u10E2\u10E0\u10D8\u10DC\u10D2\u10D8: \u10E3\u10DC\u10D3\u10D0 \u10D8\u10EC\u10E7\u10D4\u10D1\u10DD\u10D3\u10D4\u10E1 "${s.prefix}"-\u10D8\u10D7` : s.format === "ends_with" ? `\u10D0\u10E0\u10D0\u10E1\u10EC\u10DD\u10E0\u10D8 \u10E1\u10E2\u10E0\u10D8\u10DC\u10D2\u10D8: \u10E3\u10DC\u10D3\u10D0 \u10DB\u10D7\u10D0\u10D5\u10E0\u10D3\u10D4\u10D1\u10DD\u10D3\u10D4\u10E1 "${s.suffix}"-\u10D8\u10D7` : s.format === "includes" ? `\u10D0\u10E0\u10D0\u10E1\u10EC\u10DD\u10E0\u10D8 \u10E1\u10E2\u10E0\u10D8\u10DC\u10D2\u10D8: \u10E3\u10DC\u10D3\u10D0 \u10E8\u10D4\u10D8\u10EA\u10D0\u10D5\u10D3\u10D4\u10E1 "${s.includes}"-\u10E1` : s.format === "regex" ? `\u10D0\u10E0\u10D0\u10E1\u10EC\u10DD\u10E0\u10D8 \u10E1\u10E2\u10E0\u10D8\u10DC\u10D2\u10D8: \u10E3\u10DC\u10D3\u10D0 \u10E8\u10D4\u10D4\u10E1\u10D0\u10D1\u10D0\u10DB\u10D4\u10D1\u10DD\u10D3\u10D4\u10E1 \u10E8\u10D0\u10D1\u10DA\u10DD\u10DC\u10E1 ${s.pattern}` : `\u10D0\u10E0\u10D0\u10E1\u10EC\u10DD\u10E0\u10D8 ${n[s.format] ?? r.format}`;
              }
            case "not_multiple_of":
              return `\u10D0\u10E0\u10D0\u10E1\u10EC\u10DD\u10E0\u10D8 \u10E0\u10D8\u10EA\u10EE\u10D5\u10D8: \u10E3\u10DC\u10D3\u10D0 \u10D8\u10E7\u10DD\u10E1 ${r.divisor}-\u10D8\u10E1 \u10EF\u10D4\u10E0\u10D0\u10D3\u10D8`;
            case "unrecognized_keys":
              return `\u10E3\u10EA\u10DC\u10DD\u10D1\u10D8 \u10D2\u10D0\u10E1\u10D0\u10E6\u10D4\u10D1${r.keys.length > 1 ? "\u10D4\u10D1\u10D8" : "\u10D8"}: ${sm(r.keys, ", ")}`;
            case "invalid_key":
              return `\u10D0\u10E0\u10D0\u10E1\u10EC\u10DD\u10E0\u10D8 \u10D2\u10D0\u10E1\u10D0\u10E6\u10D4\u10D1\u10D8 ${r.origin}-\u10E8\u10D8`;
            case "invalid_union":
              return "\u10D0\u10E0\u10D0\u10E1\u10EC\u10DD\u10E0\u10D8 \u10E8\u10D4\u10E7\u10D5\u10D0\u10DC\u10D0";
            case "invalid_element":
              return `\u10D0\u10E0\u10D0\u10E1\u10EC\u10DD\u10E0\u10D8 \u10DB\u10DC\u10D8\u10E8\u10D5\u10DC\u10D4\u10DA\u10DD\u10D1\u10D0 ${r.origin}-\u10E8\u10D8`;
            default:
              return "\u10D0\u10E0\u10D0\u10E1\u10EC\u10DD\u10E0\u10D8 \u10E8\u10D4\u10E7\u10D5\u10D0\u10DC\u10D0";
          }
        };
      };
    }
  });
function r0d() {
  return {
    localeError: s0d()
  };
}