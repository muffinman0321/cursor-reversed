var s0d,
  o0d = L({
    "km.js"() {
      E(), Sy(), s0d = () => {
        const t = {
          string: {
            unit: "\u178F\u17BD\u17A2\u1780\u17D2\u179F\u179A",
            verb: "\u1782\u17BD\u179A\u1798\u17B6\u1793"
          },
          file: {
            unit: "\u1794\u17C3",
            verb: "\u1782\u17BD\u179A\u1798\u17B6\u1793"
          },
          array: {
            unit: "\u1792\u17B6\u178F\u17BB",
            verb: "\u1782\u17BD\u179A\u1798\u17B6\u1793"
          },
          set: {
            unit: "\u1792\u17B6\u178F\u17BB",
            verb: "\u1782\u17BD\u179A\u1798\u17B6\u1793"
          }
        };
        function e(r) {
          return t[r] ?? null;
        }
        const n = {
            regex: "\u1791\u17B7\u1793\u17D2\u1793\u1793\u17D0\u1799\u1794\u1789\u17D2\u1785\u17BC\u179B",
            email: "\u17A2\u17B6\u179F\u1799\u178A\u17D2\u178B\u17B6\u1793\u17A2\u17CA\u17B8\u1798\u17C2\u179B",
            url: "URL",
            emoji: "\u179F\u1789\u17D2\u1789\u17B6\u17A2\u17B6\u179A\u1798\u17D2\u1798\u178E\u17CD",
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
            datetime: "\u1780\u17B6\u179B\u1794\u179A\u17B7\u1785\u17D2\u1786\u17C1\u1791 \u1793\u17B7\u1784\u1798\u17C9\u17C4\u1784 ISO",
            date: "\u1780\u17B6\u179B\u1794\u179A\u17B7\u1785\u17D2\u1786\u17C1\u1791 ISO",
            time: "\u1798\u17C9\u17C4\u1784 ISO",
            duration: "\u179A\u1799\u17C8\u1796\u17C1\u179B ISO",
            ipv4: "\u17A2\u17B6\u179F\u1799\u178A\u17D2\u178B\u17B6\u1793 IPv4",
            ipv6: "\u17A2\u17B6\u179F\u1799\u178A\u17D2\u178B\u17B6\u1793 IPv6",
            cidrv4: "\u178A\u17C2\u1793\u17A2\u17B6\u179F\u1799\u178A\u17D2\u178B\u17B6\u1793 IPv4",
            cidrv6: "\u178A\u17C2\u1793\u17A2\u17B6\u179F\u1799\u178A\u17D2\u178B\u17B6\u1793 IPv6",
            base64: "\u1781\u17D2\u179F\u17C2\u17A2\u1780\u17D2\u179F\u179A\u17A2\u17CA\u17B7\u1780\u17BC\u178A base64",
            base64url: "\u1781\u17D2\u179F\u17C2\u17A2\u1780\u17D2\u179F\u179A\u17A2\u17CA\u17B7\u1780\u17BC\u178A base64url",
            json_string: "\u1781\u17D2\u179F\u17C2\u17A2\u1780\u17D2\u179F\u179A JSON",
            e164: "\u179B\u17C1\u1781 E.164",
            jwt: "JWT",
            template_literal: "\u1791\u17B7\u1793\u17D2\u1793\u1793\u17D0\u1799\u1794\u1789\u17D2\u1785\u17BC\u179B"
          },
          i = {
            nan: "NaN",
            number: "\u179B\u17C1\u1781",
            array: "\u17A2\u17B6\u179A\u17C1 (Array)",
            null: "\u1782\u17D2\u1798\u17B6\u1793\u178F\u1798\u17D2\u179B\u17C3 (null)"
          };
        return r => {
          switch (r.code) {
            case "invalid_type":
              {
                const s = i[r.expected] ?? r.expected,
                  o = Yk(r.input),
                  a = i[o] ?? o;
                return /^[A-Z]/.test(r.expected) ? `\u1791\u17B7\u1793\u17D2\u1793\u1793\u17D0\u1799\u1794\u1789\u17D2\u1785\u17BC\u179B\u1798\u17B7\u1793\u178F\u17D2\u179A\u17B9\u1798\u178F\u17D2\u179A\u17BC\u179C\u17D6 \u178F\u17D2\u179A\u17BC\u179C\u1780\u17B6\u179A instanceof ${r.expected} \u1794\u17C9\u17BB\u1793\u17D2\u178F\u17C2\u1791\u1791\u17BD\u179B\u1794\u17B6\u1793 ${a}` : `\u1791\u17B7\u1793\u17D2\u1793\u1793\u17D0\u1799\u1794\u1789\u17D2\u1785\u17BC\u179B\u1798\u17B7\u1793\u178F\u17D2\u179A\u17B9\u1798\u178F\u17D2\u179A\u17BC\u179C\u17D6 \u178F\u17D2\u179A\u17BC\u179C\u1780\u17B6\u179A ${s} \u1794\u17C9\u17BB\u1793\u17D2\u178F\u17C2\u1791\u1791\u17BD\u179B\u1794\u17B6\u1793 ${a}`;
              }
            case "invalid_value":
              return r.values.length === 1 ? `\u1791\u17B7\u1793\u17D2\u1793\u1793\u17D0\u1799\u1794\u1789\u17D2\u1785\u17BC\u179B\u1798\u17B7\u1793\u178F\u17D2\u179A\u17B9\u1798\u178F\u17D2\u179A\u17BC\u179C\u17D6 \u178F\u17D2\u179A\u17BC\u179C\u1780\u17B6\u179A ${ak(r.values[0])}` : `\u1787\u1798\u17D2\u179A\u17BE\u179F\u1798\u17B7\u1793\u178F\u17D2\u179A\u17B9\u1798\u178F\u17D2\u179A\u17BC\u179C\u17D6 \u178F\u17D2\u179A\u17BC\u179C\u1787\u17B6\u1798\u17BD\u1799\u1780\u17D2\u1793\u17BB\u1784\u1785\u17C6\u178E\u17C4\u1798 ${sm(r.values, "|")}`;
            case "too_big":
              {
                const s = r.inclusive ? "<=" : "<",
                  o = e(r.origin);
                return o ? `\u1792\u17C6\u1796\u17C1\u1780\u17D6 \u178F\u17D2\u179A\u17BC\u179C\u1780\u17B6\u179A ${r.origin ?? "\u178F\u1798\u17D2\u179B\u17C3"} ${s} ${r.maximum.toString()} ${o.unit ?? "\u1792\u17B6\u178F\u17BB"}` : `\u1792\u17C6\u1796\u17C1\u1780\u17D6 \u178F\u17D2\u179A\u17BC\u179C\u1780\u17B6\u179A ${r.origin ?? "\u178F\u1798\u17D2\u179B\u17C3"} ${s} ${r.maximum.toString()}`;
              }
            case "too_small":
              {
                const s = r.inclusive ? ">=" : ">",
                  o = e(r.origin);
                return o ? `\u178F\u17BC\u1785\u1796\u17C1\u1780\u17D6 \u178F\u17D2\u179A\u17BC\u179C\u1780\u17B6\u179A ${r.origin} ${s} ${r.minimum.toString()} ${o.unit}` : `\u178F\u17BC\u1785\u1796\u17C1\u1780\u17D6 \u178F\u17D2\u179A\u17BC\u179C\u1780\u17B6\u179A ${r.origin} ${s} ${r.minimum.toString()}`;
              }
            case "invalid_format":
              {
                const s = r;
                return s.format === "starts_with" ? `\u1781\u17D2\u179F\u17C2\u17A2\u1780\u17D2\u179F\u179A\u1798\u17B7\u1793\u178F\u17D2\u179A\u17B9\u1798\u178F\u17D2\u179A\u17BC\u179C\u17D6 \u178F\u17D2\u179A\u17BC\u179C\u1785\u17B6\u1794\u17CB\u1795\u17D2\u178F\u17BE\u1798\u178A\u17C4\u1799 "${s.prefix}"` : s.format === "ends_with" ? `\u1781\u17D2\u179F\u17C2\u17A2\u1780\u17D2\u179F\u179A\u1798\u17B7\u1793\u178F\u17D2\u179A\u17B9\u1798\u178F\u17D2\u179A\u17BC\u179C\u17D6 \u178F\u17D2\u179A\u17BC\u179C\u1794\u1789\u17D2\u1785\u1794\u17CB\u178A\u17C4\u1799 "${s.suffix}"` : s.format === "includes" ? `\u1781\u17D2\u179F\u17C2\u17A2\u1780\u17D2\u179F\u179A\u1798\u17B7\u1793\u178F\u17D2\u179A\u17B9\u1798\u178F\u17D2\u179A\u17BC\u179C\u17D6 \u178F\u17D2\u179A\u17BC\u179C\u1798\u17B6\u1793 "${s.includes}"` : s.format === "regex" ? `\u1781\u17D2\u179F\u17C2\u17A2\u1780\u17D2\u179F\u179A\u1798\u17B7\u1793\u178F\u17D2\u179A\u17B9\u1798\u178F\u17D2\u179A\u17BC\u179C\u17D6 \u178F\u17D2\u179A\u17BC\u179C\u178F\u17C2\u1795\u17D2\u1782\u17BC\u1795\u17D2\u1782\u1784\u1793\u17B9\u1784\u1791\u1798\u17D2\u179A\u1784\u17CB\u178A\u17C2\u179B\u1794\u17B6\u1793\u1780\u17C6\u178E\u178F\u17CB ${s.pattern}` : `\u1798\u17B7\u1793\u178F\u17D2\u179A\u17B9\u1798\u178F\u17D2\u179A\u17BC\u179C\u17D6 ${n[s.format] ?? r.format}`;
              }
            case "not_multiple_of":
              return `\u179B\u17C1\u1781\u1798\u17B7\u1793\u178F\u17D2\u179A\u17B9\u1798\u178F\u17D2\u179A\u17BC\u179C\u17D6 \u178F\u17D2\u179A\u17BC\u179C\u178F\u17C2\u1787\u17B6\u1796\u17A0\u17BB\u1782\u17BB\u178E\u1793\u17C3 ${r.divisor}`;
            case "unrecognized_keys":
              return `\u179A\u1780\u1783\u17BE\u1789\u179F\u17C4\u1798\u17B7\u1793\u179F\u17D2\u1782\u17B6\u179B\u17CB\u17D6 ${sm(r.keys, ", ")}`;
            case "invalid_key":
              return `\u179F\u17C4\u1798\u17B7\u1793\u178F\u17D2\u179A\u17B9\u1798\u178F\u17D2\u179A\u17BC\u179C\u1793\u17C5\u1780\u17D2\u1793\u17BB\u1784 ${r.origin}`;
            case "invalid_union":
              return "\u1791\u17B7\u1793\u17D2\u1793\u1793\u17D0\u1799\u1798\u17B7\u1793\u178F\u17D2\u179A\u17B9\u1798\u178F\u17D2\u179A\u17BC\u179C";
            case "invalid_element":
              return `\u1791\u17B7\u1793\u17D2\u1793\u1793\u17D0\u1799\u1798\u17B7\u1793\u178F\u17D2\u179A\u17B9\u1798\u178F\u17D2\u179A\u17BC\u179C\u1793\u17C5\u1780\u17D2\u1793\u17BB\u1784 ${r.origin}`;
            default:
              return "\u1791\u17B7\u1793\u17D2\u1793\u1793\u17D0\u1799\u1798\u17B7\u1793\u178F\u17D2\u179A\u17B9\u1798\u178F\u17D2\u179A\u17BC\u179C";
          }
        };
      };
    }
  });
function zi1() {
  return r0d();
}
var Vi1 = L({
  "kh.js"() {
    E(), o0d();
  }
});
function Ki1() {
  return {
    localeError: a0d()
  };
}
var a0d,
  Yi1 = L({
    "ko.js"() {
      E(), Sy(), a0d = () => {
        const t = {
          string: {
            unit: "\uBB38\uC790",
            verb: "to have"
          },
          file: {
            unit: "\uBC14\uC774\uD2B8",
            verb: "to have"
          },
          array: {
            unit: "\uAC1C",
            verb: "to have"
          },
          set: {
            unit: "\uAC1C",
            verb: "to have"
          }
        };
        function e(r) {
          return t[r] ?? null;
        }
        const n = {
            regex: "\uC785\uB825",
            email: "\uC774\uBA54\uC77C \uC8FC\uC18C",
            url: "URL",
            emoji: "\uC774\uBAA8\uC9C0",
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
            datetime: "ISO \uB0A0\uC9DC\uC2DC\uAC04",
            date: "ISO \uB0A0\uC9DC",
            time: "ISO \uC2DC\uAC04",
            duration: "ISO \uAE30\uAC04",
            ipv4: "IPv4 \uC8FC\uC18C",
            ipv6: "IPv6 \uC8FC\uC18C",
            cidrv4: "IPv4 \uBC94\uC704",
            cidrv6: "IPv6 \uBC94\uC704",
            base64: "base64 \uC778\uCF54\uB529 \uBB38\uC790\uC5F4",
            base64url: "base64url \uC778\uCF54\uB529 \uBB38\uC790\uC5F4",
            json_string: "JSON \uBB38\uC790\uC5F4",
            e164: "E.164 \uBC88\uD638",
            jwt: "JWT",
            template_literal: "\uC785\uB825"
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
                return /^[A-Z]/.test(r.expected) ? `\uC798\uBABB\uB41C \uC785\uB825: \uC608\uC0C1 \uD0C0\uC785\uC740 instanceof ${r.expected}, \uBC1B\uC740 \uD0C0\uC785\uC740 ${a}\uC785\uB2C8\uB2E4` : `\uC798\uBABB\uB41C \uC785\uB825: \uC608\uC0C1 \uD0C0\uC785\uC740 ${s}, \uBC1B\uC740 \uD0C0\uC785\uC740 ${a}\uC785\uB2C8\uB2E4`;
              }
            case "invalid_value":
              return r.values.length === 1 ? `\uC798\uBABB\uB41C \uC785\uB825: \uAC12\uC740 ${ak(r.values[0])} \uC774\uC5B4\uC57C \uD569\uB2C8\uB2E4` : `\uC798\uBABB\uB41C \uC635\uC158: ${sm(r.values, "\uB610\uB294 ")} \uC911 \uD558\uB098\uC5EC\uC57C \uD569\uB2C8\uB2E4`;
            case "too_big":
              {
                const s = r.inclusive ? "\uC774\uD558" : "\uBBF8\uB9CC",
                  o = s === "\uBBF8\uB9CC" ? "\uC774\uC5B4\uC57C \uD569\uB2C8\uB2E4" : "\uC5EC\uC57C \uD569\uB2C8\uB2E4",
                  a = e(r.origin),
                  l = a?.unit ?? "\uC694\uC18C";
                return a ? `${r.origin ?? "\uAC12"}\uC774 \uB108\uBB34 \uD07D\uB2C8\uB2E4: ${r.maximum.toString()}${l} ${s}${o}` : `${r.origin ?? "\uAC12"}\uC774 \uB108\uBB34 \uD07D\uB2C8\uB2E4: ${r.maximum.toString()} ${s}${o}`;
              }
            case "too_small":
              {
                const s = r.inclusive ? "\uC774\uC0C1" : "\uCD08\uACFC",
                  o = s === "\uC774\uC0C1" ? "\uC774\uC5B4\uC57C \uD569\uB2C8\uB2E4" : "\uC5EC\uC57C \uD569\uB2C8\uB2E4",
                  a = e(r.origin),
                  l = a?.unit ?? "\uC694\uC18C";
                return a ? `${r.origin ?? "\uAC12"}\uC774 \uB108\uBB34 \uC791\uC2B5\uB2C8\uB2E4: ${r.minimum.toString()}${l} ${s}${o}` : `${r.origin ?? "\uAC12"}\uC774 \uB108\uBB34 \uC791\uC2B5\uB2C8\uB2E4: ${r.minimum.toString()} ${s}${o}`;
              }
            case "invalid_format":
              {
                const s = r;
                return s.format === "starts_with" ? `\uC798\uBABB\uB41C \uBB38\uC790\uC5F4: "${s.prefix}"(\uC73C)\uB85C \uC2DC\uC791\uD574\uC57C \uD569\uB2C8\uB2E4` : s.format === "ends_with" ? `\uC798\uBABB\uB41C \uBB38\uC790\uC5F4: "${s.suffix}"(\uC73C)\uB85C \uB05D\uB098\uC57C \uD569\uB2C8\uB2E4` : s.format === "includes" ? `\uC798\uBABB\uB41C \uBB38\uC790\uC5F4: "${s.includes}"\uC744(\uB97C) \uD3EC\uD568\uD574\uC57C \uD569\uB2C8\uB2E4` : s.format === "regex" ? `\uC798\uBABB\uB41C \uBB38\uC790\uC5F4: \uC815\uADDC\uC2DD ${s.pattern} \uD328\uD134\uACFC \uC77C\uCE58\uD574\uC57C \uD569\uB2C8\uB2E4` : `\uC798\uBABB\uB41C ${n[s.format] ?? r.format}`;
              }
            case "not_multiple_of":
              return `\uC798\uBABB\uB41C \uC22B\uC790: ${r.divisor}\uC758 \uBC30\uC218\uC5EC\uC57C \uD569\uB2C8\uB2E4`;
            case "unrecognized_keys":
              return `\uC778\uC2DD\uD560 \uC218 \uC5C6\uB294 \uD0A4: ${sm(r.keys, ", ")}`;
            case "invalid_key":
              return `\uC798\uBABB\uB41C \uD0A4: ${r.origin}`;
            case "invalid_union":
              return "\uC798\uBABB\uB41C \uC785\uB825";
            case "invalid_element":
              return `\uC798\uBABB\uB41C \uAC12: ${r.origin}`;
            default:
              return "\uC798\uBABB\uB41C \uC785\uB825";
          }
        };
      };
    }
  });
function l0d(t) {
  const e = Math.abs(t),
    n = e % 10,
    i = e % 100;
  return i >= 11 && i <= 19 || n === 0 ? "many" : n === 1 ? "one" : "few";
}
function Xi1() {
  return {
    localeError: c0d()
  };
}
var Wmn,
  c0d,
  Qi1 = L({
    "lt.js"() {
      E(), Sy(), Wmn = t => t.charAt(0).toUpperCase() + t.slice(1), c0d = () => {
        const t = {
          string: {
            unit: {
              one: "simbolis",
              few: "simboliai",
              many: "simboli\u0173"
            },
            verb: {
              smaller: {
                inclusive: "turi b\u016Bti ne ilgesn\u0117 kaip",
                notInclusive: "turi b\u016Bti trumpesn\u0117 kaip"
              },
              bigger: {
                inclusive: "turi b\u016Bti ne trumpesn\u0117 kaip",
                notInclusive: "turi b\u016Bti ilgesn\u0117 kaip"
              }
            }
          },
          file: {
            unit: {
              one: "baitas",
              few: "baitai",
              many: "bait\u0173"
            },
            verb: {
              smaller: {
                inclusive: "turi b\u016Bti ne didesnis kaip",
                notInclusive: "turi b\u016Bti ma\u017Eesnis kaip"
              },
              bigger: {
                inclusive: "turi b\u016Bti ne ma\u017Eesnis kaip",
                notInclusive: "turi b\u016Bti didesnis kaip"
              }
            }
          },
          array: {
            unit: {
              one: "element\u0105",
              few: "elementus",
              many: "element\u0173"
            },
            verb: {
              smaller: {
                inclusive: "turi tur\u0117ti ne daugiau kaip",
                notInclusive: "turi tur\u0117ti ma\u017Eiau kaip"
              },
              bigger: {
                inclusive: "turi tur\u0117ti ne ma\u017Eiau kaip",
                notInclusive: "turi tur\u0117ti daugiau kaip"
              }
            }
          },
          set: {
            unit: {
              one: "element\u0105",
              few: "elementus",
              many: "element\u0173"
            },
            verb: {
              smaller: {
                inclusive: "turi tur\u0117ti ne daugiau kaip",
                notInclusive: "turi tur\u0117ti ma\u017Eiau kaip"
              },
              bigger: {
                inclusive: "turi tur\u0117ti ne ma\u017Eiau kaip",
                notInclusive: "turi tur\u0117ti daugiau kaip"
              }
            }
          }
        };
        function e(r, s, o, a) {
          const l = t[r] ?? null;
          return l === null ? l : {
            unit: l.unit[s],
            verb: l.verb[a][o ? "inclusive" : "notInclusive"]
          };
        }
        const n = {
            regex: "\u012Fvestis",
            email: "el. pa\u0161to adresas",
            url: "URL",
            emoji: "jaustukas",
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
            datetime: "ISO data ir laikas",
            date: "ISO data",
            time: "ISO laikas",
            duration: "ISO trukm\u0117",
            ipv4: "IPv4 adresas",
            ipv6: "IPv6 adresas",
            cidrv4: "IPv4 tinklo prefiksas (CIDR)",
            cidrv6: "IPv6 tinklo prefiksas (CIDR)",
            base64: "base64 u\u017Ekoduota eilut\u0117",
            base64url: "base64url u\u017Ekoduota eilut\u0117",
            json_string: "JSON eilut\u0117",
            e164: "E.164 numeris",
            jwt: "JWT",
            template_literal: "\u012Fvestis"
          },
          i = {
            nan: "NaN",
            number: "skai\u010Dius",
            bigint: "sveikasis skai\u010Dius",
            string: "eilut\u0117",
            boolean: "login\u0117 reik\u0161m\u0117",
            undefined: "neapibr\u0117\u017Eta reik\u0161m\u0117",
            function: "funkcija",
            symbol: "simbolis",
            array: "masyvas",
            object: "objektas",
            null: "nulin\u0117 reik\u0161m\u0117"
          };
        return r => {
          switch (r.code) {
            case "invalid_type":
              {
                const s = i[r.expected] ?? r.expected,
                  o = Yk(r.input),
                  a = i[o] ?? o;
                return /^[A-Z]/.test(r.expected) ? `Gautas tipas ${a}, o tik\u0117tasi - instanceof ${r.expected}` : `Gautas tipas ${a}, o tik\u0117tasi - ${s}`;
              }
            case "invalid_value":
              return r.values.length === 1 ? `Privalo b\u016Bti ${ak(r.values[0])}` : `Privalo b\u016Bti vienas i\u0161 ${sm(r.values, "|")} pasirinkim\u0173`;
            case "too_big":
              {
                const s = i[r.origin] ?? r.origin,
                  o = e(r.origin, l0d(Number(r.maximum)), r.inclusive ?? !1, "smaller");
                if (o?.verb) return `${Wmn(s ?? r.origin ?? "reik\u0161m\u0117")} ${o.verb} ${r.maximum.toString()} ${o.unit ?? "element\u0173"}`;
                const a = r.inclusive ? "ne didesnis kaip" : "ma\u017Eesnis kaip";
                return `${Wmn(s ?? r.origin ?? "reik\u0161m\u0117")} turi b\u016Bti ${a} ${r.maximum.toString()} ${o?.unit}`;
              }
            case "too_small":
              {
                const s = i[r.origin] ?? r.origin,
                  o = e(r.origin, l0d(Number(r.minimum)), r.inclusive ?? !1, "bigger");
                if (o?.verb) return `${Wmn(s ?? r.origin ?? "reik\u0161m\u0117")} ${o.verb} ${r.minimum.toString()} ${o.unit ?? "element\u0173"}`;
                const a = r.inclusive ? "ne ma\u017Eesnis kaip" : "didesnis kaip";
                return `${Wmn(s ?? r.origin ?? "reik\u0161m\u0117")} turi b\u016Bti ${a} ${r.minimum.toString()} ${o?.unit}`;
              }
            case "invalid_format":
              {
                const s = r;
                return s.format === "starts_with" ? `Eilut\u0117 privalo prasid\u0117ti "${s.prefix}"` : s.format === "ends_with" ? `Eilut\u0117 privalo pasibaigti "${s.suffix}"` : s.format === "includes" ? `Eilut\u0117 privalo \u012Ftraukti "${s.includes}"` : s.format === "regex" ? `Eilut\u0117 privalo atitikti ${s.pattern}` : `Neteisingas ${n[s.format] ?? r.format}`;
              }
            case "not_multiple_of":
              return `Skai\u010Dius privalo b\u016Bti ${r.divisor} kartotinis.`;
            case "unrecognized_keys":
              return `Neatpa\u017Eint${r.keys.length > 1 ? "i" : "as"} rakt${r.keys.length > 1 ? "ai" : "as"}: ${sm(r.keys, ", ")}`;
            case "invalid_key":
              return "Rastas klaidingas raktas";
            case "invalid_union":
              return "Klaidinga \u012Fvestis";
            case "invalid_element":
              {
                const s = i[r.origin] ?? r.origin;
                return `${Wmn(s ?? r.origin ?? "reik\u0161m\u0117")} turi klaiding\u0105 \u012Fvest\u012F`;
              }
            default:
              return "Klaidinga \u012Fvestis";
          }
        };
      };
    }
  });
function Zi1() {
  return {
    localeError: u0d()
  };
}
var u0d,
  Ji1 = L({
    "mk.js"() {
      E(), Sy(), u0d = () => {
        const t = {
          string: {
            unit: "\u0437\u043D\u0430\u0446\u0438",
            verb: "\u0434\u0430 \u0438\u043C\u0430\u0430\u0442"
          },
          file: {
            unit: "\u0431\u0430\u0458\u0442\u0438",
            verb: "\u0434\u0430 \u0438\u043C\u0430\u0430\u0442"
          },
          array: {
            unit: "\u0441\u0442\u0430\u0432\u043A\u0438",
            verb: "\u0434\u0430 \u0438\u043C\u0430\u0430\u0442"
          },
          set: {
            unit: "\u0441\u0442\u0430\u0432\u043A\u0438",
            verb: "\u0434\u0430 \u0438\u043C\u0430\u0430\u0442"
          }
        };
        function e(r) {
          return t[r] ?? null;
        }
        const n = {
            regex: "\u0432\u043D\u0435\u0441",
            email: "\u0430\u0434\u0440\u0435\u0441\u0430 \u043D\u0430 \u0435-\u043F\u043E\u0448\u0442\u0430",
            url: "URL",
            emoji: "\u0435\u043C\u043E\u045F\u0438",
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
            datetime: "ISO \u0434\u0430\u0442\u0443\u043C \u0438 \u0432\u0440\u0435\u043C\u0435",
            date: "ISO \u0434\u0430\u0442\u0443\u043C",
            time: "ISO \u0432\u0440\u0435\u043C\u0435",
            duration: "ISO \u0432\u0440\u0435\u043C\u0435\u0442\u0440\u0430\u0435\u045A\u0435",
            ipv4: "IPv4 \u0430\u0434\u0440\u0435\u0441\u0430",
            ipv6: "IPv6 \u0430\u0434\u0440\u0435\u0441\u0430",
            cidrv4: "IPv4 \u043E\u043F\u0441\u0435\u0433",
            cidrv6: "IPv6 \u043E\u043F\u0441\u0435\u0433",
            base64: "base64-\u0435\u043D\u043A\u043E\u0434\u0438\u0440\u0430\u043D\u0430 \u043D\u0438\u0437\u0430",
            base64url: "base64url-\u0435\u043D\u043A\u043E\u0434\u0438\u0440\u0430\u043D\u0430 \u043D\u0438\u0437\u0430",
            json_string: "JSON \u043D\u0438\u0437\u0430",
            e164: "E.164 \u0431\u0440\u043E\u0458",
            jwt: "JWT",
            template_literal: "\u0432\u043D\u0435\u0441"
          },
          i = {
            nan: "NaN",
            number: "\u0431\u0440\u043E\u0458",
            array: "\u043D\u0438\u0437\u0430"
          };
        return r => {
          switch (r.code) {
            case "invalid_type":
              {
                const s = i[r.expected] ?? r.expected,
                  o = Yk(r.input),
                  a = i[o] ?? o;
                return /^[A-Z]/.test(r.expected) ? `\u0413\u0440\u0435\u0448\u0435\u043D \u0432\u043D\u0435\u0441: \u0441\u0435 \u043E\u0447\u0435\u043A\u0443\u0432\u0430 instanceof ${r.expected}, \u043F\u0440\u0438\u043C\u0435\u043D\u043E ${a}` : `\u0413\u0440\u0435\u0448\u0435\u043D \u0432\u043D\u0435\u0441: \u0441\u0435 \u043E\u0447\u0435\u043A\u0443\u0432\u0430 ${s}, \u043F\u0440\u0438\u043C\u0435\u043D\u043E ${a}`;
              }
            case "invalid_value":
              return r.values.length === 1 ? `Invalid input: expected ${ak(r.values[0])}` : `\u0413\u0440\u0435\u0448\u0430\u043D\u0430 \u043E\u043F\u0446\u0438\u0458\u0430: \u0441\u0435 \u043E\u0447\u0435\u043A\u0443\u0432\u0430 \u0435\u0434\u043D\u0430 ${sm(r.values, "|")}`;
            case "too_big":
              {
                const s = r.inclusive ? "<=" : "<",
                  o = e(r.origin);
                return o ? `\u041F\u0440\u0435\u043C\u043D\u043E\u0433\u0443 \u0433\u043E\u043B\u0435\u043C: \u0441\u0435 \u043E\u0447\u0435\u043A\u0443\u0432\u0430 ${r.origin ?? "\u0432\u0440\u0435\u0434\u043D\u043E\u0441\u0442\u0430"} \u0434\u0430 \u0438\u043C\u0430 ${s}${r.maximum.toString()} ${o.unit ?? "\u0435\u043B\u0435\u043C\u0435\u043D\u0442\u0438"}` : `\u041F\u0440\u0435\u043C\u043D\u043E\u0433\u0443 \u0433\u043E\u043B\u0435\u043C: \u0441\u0435 \u043E\u0447\u0435\u043A\u0443\u0432\u0430 ${r.origin ?? "\u0432\u0440\u0435\u0434\u043D\u043E\u0441\u0442\u0430"} \u0434\u0430 \u0431\u0438\u0434\u0435 ${s}${r.maximum.toString()}`;
              }
            case "too_small":
              {
                const s = r.inclusive ? ">=" : ">",
                  o = e(r.origin);
                return o ? `\u041F\u0440\u0435\u043C\u043D\u043E\u0433\u0443 \u043C\u0430\u043B: \u0441\u0435 \u043E\u0447\u0435\u043A\u0443\u0432\u0430 ${r.origin} \u0434\u0430 \u0438\u043C\u0430 ${s}${r.minimum.toString()} ${o.unit}` : `\u041F\u0440\u0435\u043C\u043D\u043E\u0433\u0443 \u043C\u0430\u043B: \u0441\u0435 \u043E\u0447\u0435\u043A\u0443\u0432\u0430 ${r.origin} \u0434\u0430 \u0431\u0438\u0434\u0435 ${s}${r.minimum.toString()}`;
              }
            case "invalid_format":
              {
                const s = r;
                return s.format === "starts_with" ? `\u041D\u0435\u0432\u0430\u0436\u0435\u0447\u043A\u0430 \u043D\u0438\u0437\u0430: \u043C\u043E\u0440\u0430 \u0434\u0430 \u0437\u0430\u043F\u043E\u0447\u043D\u0443\u0432\u0430 \u0441\u043E "${s.prefix}"` : s.format === "ends_with" ? `\u041D\u0435\u0432\u0430\u0436\u0435\u0447\u043A\u0430 \u043D\u0438\u0437\u0430: \u043C\u043E\u0440\u0430 \u0434\u0430 \u0437\u0430\u0432\u0440\u0448\u0443\u0432\u0430 \u0441\u043E "${s.suffix}"` : s.format === "includes" ? `\u041D\u0435\u0432\u0430\u0436\u0435\u0447\u043A\u0430 \u043D\u0438\u0437\u0430: \u043C\u043E\u0440\u0430 \u0434\u0430 \u0432\u043A\u043B\u0443\u0447\u0443\u0432\u0430 "${s.includes}"` : s.format === "regex" ? `\u041D\u0435\u0432\u0430\u0436\u0435\u0447\u043A\u0430 \u043D\u0438\u0437\u0430: \u043C\u043E\u0440\u0430 \u0434\u0430 \u043E\u0434\u0433\u043E\u0430\u0440\u0430 \u043D\u0430 \u043F\u0430\u0442\u0435\u0440\u043D\u043E\u0442 ${s.pattern}` : `Invalid ${n[s.format] ?? r.format}`;
              }
            case "not_multiple_of":
              return `\u0413\u0440\u0435\u0448\u0435\u043D \u0431\u0440\u043E\u0458: \u043C\u043E\u0440\u0430 \u0434\u0430 \u0431\u0438\u0434\u0435 \u0434\u0435\u043B\u0438\u0432 \u0441\u043E ${r.divisor}`;
            case "unrecognized_keys":
              return `${r.keys.length > 1 ? "\u041D\u0435\u043F\u0440\u0435\u043F\u043E\u0437\u043D\u0430\u0435\u043D\u0438 \u043A\u043B\u0443\u0447\u0435\u0432\u0438" : "\u041D\u0435\u043F\u0440\u0435\u043F\u043E\u0437\u043D\u0430\u0435\u043D \u043A\u043B\u0443\u0447"}: ${sm(r.keys, ", ")}`;
            case "invalid_key":
              return `\u0413\u0440\u0435\u0448\u0435\u043D \u043A\u043B\u0443\u0447 \u0432\u043E ${r.origin}`;
            case "invalid_union":
              return "\u0413\u0440\u0435\u0448\u0435\u043D \u0432\u043D\u0435\u0441";
            case "invalid_element":
              return `\u0413\u0440\u0435\u0448\u043D\u0430 \u0432\u0440\u0435\u0434\u043D\u043E\u0441\u0442 \u0432\u043E ${r.origin}`;
            default:
              return "\u0413\u0440\u0435\u0448\u0435\u043D \u0432\u043D\u0435\u0441";
          }
        };
      };
    }
  });
function er1() {
  return {
    localeError: d0d()
  };
}
var d0d,
  tr1 = L({
    "ms.js"() {
      E(), Sy(), d0d = () => {
        const t = {
          string: {
            unit: "aksara",
            verb: "mempunyai"
          },
          file: {
            unit: "bait",
            verb: "mempunyai"
          },
          array: {
            unit: "elemen",
            verb: "mempunyai"
          },
          set: {
            unit: "elemen",
            verb: "mempunyai"
          }
        };
        function e(r) {
          return t[r] ?? null;
        }
        const n = {
            regex: "input",
            email: "alamat e-mel",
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
            datetime: "tarikh masa ISO",
            date: "tarikh ISO",
            time: "masa ISO",
            duration: "tempoh ISO",
            ipv4: "alamat IPv4",
            ipv6: "alamat IPv6",
            cidrv4: "julat IPv4",
            cidrv6: "julat IPv6",
            base64: "string dikodkan base64",
            base64url: "string dikodkan base64url",
            json_string: "string JSON",
            e164: "nombor E.164",
            jwt: "JWT",
            template_literal: "input"
          },
          i = {
            nan: "NaN",
            number: "nombor"
          };
        return r => {
          switch (r.code) {
            case "invalid_type":
              {
                const s = i[r.expected] ?? r.expected,
                  o = Yk(r.input),
                  a = i[o] ?? o;
                return /^[A-Z]/.test(r.expected) ? `Input tidak sah: dijangka instanceof ${r.expected}, diterima ${a}` : `Input tidak sah: dijangka ${s}, diterima ${a}`;
              }
            case "invalid_value":
              return r.values.length === 1 ? `Input tidak sah: dijangka ${ak(r.values[0])}` : `Pilihan tidak sah: dijangka salah satu daripada ${sm(r.values, "|")}`;
            case "too_big":
              {
                const s = r.inclusive ? "<=" : "<",
                  o = e(r.origin);
                return o ? `Terlalu besar: dijangka ${r.origin ?? "nilai"} ${o.verb} ${s}${r.maximum.toString()} ${o.unit ?? "elemen"}` : `Terlalu besar: dijangka ${r.origin ?? "nilai"} adalah ${s}${r.maximum.toString()}`;
              }
            case "too_small":
              {
                const s = r.inclusive ? ">=" : ">",
                  o = e(r.origin);
                return o ? `Terlalu kecil: dijangka ${r.origin} ${o.verb} ${s}${r.minimum.toString()} ${o.unit}` : `Terlalu kecil: dijangka ${r.origin} adalah ${s}${r.minimum.toString()}`;
              }
            case "invalid_format":
              {
                const s = r;
                return s.format === "starts_with" ? `String tidak sah: mesti bermula dengan "${s.prefix}"` : s.format === "ends_with" ? `String tidak sah: mesti berakhir dengan "${s.suffix}"` : s.format === "includes" ? `String tidak sah: mesti mengandungi "${s.includes}"` : s.format === "regex" ? `String tidak sah: mesti sepadan dengan corak ${s.pattern}` : `${n[s.format] ?? r.format} tidak sah`;
              }
            case "not_multiple_of":
              return `Nombor tidak sah: perlu gandaan ${r.divisor}`;
            case "unrecognized_keys":
              return `Kunci tidak dikenali: ${sm(r.keys, ", ")}`;
            case "invalid_key":
              return `Kunci tidak sah dalam ${r.origin}`;
            case "invalid_union":
              return "Input tidak sah";
            case "invalid_element":
              return `Nilai tidak sah dalam ${r.origin}`;
            default:
              return "Input tidak sah";
          }
        };
      };
    }
  });
function nr1() {
  return {
    localeError: h0d()
  };
}
var h0d,
  ir1 = L({
    "nl.js"() {
      E(), Sy(), h0d = () => {
        const t = {
          string: {
            unit: "tekens",
            verb: "heeft"
          },
          file: {
            unit: "bytes",
            verb: "heeft"
          },
          array: {
            unit: "elementen",
            verb: "heeft"
          },
          set: {
            unit: "elementen",
            verb: "heeft"
          }
        };
        function e(r) {
          return t[r] ?? null;
        }
        const n = {
            regex: "invoer",
            email: "emailadres",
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
            datetime: "ISO datum en tijd",
            date: "ISO datum",
            time: "ISO tijd",
            duration: "ISO duur",
            ipv4: "IPv4-adres",
            ipv6: "IPv6-adres",
            cidrv4: "IPv4-bereik",
            cidrv6: "IPv6-bereik",
            base64: "base64-gecodeerde tekst",
            base64url: "base64 URL-gecodeerde tekst",
            json_string: "JSON string",
            e164: "E.164-nummer",
            jwt: "JWT",
            template_literal: "invoer"
          },
          i = {
            nan: "NaN",
            number: "getal"
          };
        return r => {
          switch (r.code) {
            case "invalid_type":
              {
                const s = i[r.expected] ?? r.expected,
                  o = Yk(r.input),
                  a = i[o] ?? o;
                return /^[A-Z]/.test(r.expected) ? `Ongeldige invoer: verwacht instanceof ${r.expected}, ontving ${a}` : `Ongeldige invoer: verwacht ${s}, ontving ${a}`;
              }
            case "invalid_value":
              return r.values.length === 1 ? `Ongeldige invoer: verwacht ${ak(r.values[0])}` : `Ongeldige optie: verwacht \xE9\xE9n van ${sm(r.values, "|")}`;
            case "too_big":
              {
                const s = r.inclusive ? "<=" : "<",
                  o = e(r.origin),
                  a = r.origin === "date" ? "laat" : r.origin === "string" ? "lang" : "groot";
                return o ? `Te ${a}: verwacht dat ${r.origin ?? "waarde"} ${s}${r.maximum.toString()} ${o.unit ?? "elementen"} ${o.verb}` : `Te ${a}: verwacht dat ${r.origin ?? "waarde"} ${s}${r.maximum.toString()} is`;
              }
            case "too_small":
              {
                const s = r.inclusive ? ">=" : ">",
                  o = e(r.origin),
                  a = r.origin === "date" ? "vroeg" : r.origin === "string" ? "kort" : "klein";
                return o ? `Te ${a}: verwacht dat ${r.origin} ${s}${r.minimum.toString()} ${o.unit} ${o.verb}` : `Te ${a}: verwacht dat ${r.origin} ${s}${r.minimum.toString()} is`;
              }
            case "invalid_format":
              {
                const s = r;
                return s.format === "starts_with" ? `Ongeldige tekst: moet met "${s.prefix}" beginnen` : s.format === "ends_with" ? `Ongeldige tekst: moet op "${s.suffix}" eindigen` : s.format === "includes" ? `Ongeldige tekst: moet "${s.includes}" bevatten` : s.format === "regex" ? `Ongeldige tekst: moet overeenkomen met patroon ${s.pattern}` : `Ongeldig: ${n[s.format] ?? r.format}`;
              }
            case "not_multiple_of":
              return `Ongeldig getal: moet een veelvoud van ${r.divisor} zijn`;
            case "unrecognized_keys":
              return `Onbekende key${r.keys.length > 1 ? "s" : ""}: ${sm(r.keys, ", ")}`;
            case "invalid_key":
              return `Ongeldige key in ${r.origin}`;
            case "invalid_union":
              return "Ongeldige invoer";
            case "invalid_element":
              return `Ongeldige waarde in ${r.origin}`;
            default:
              return "Ongeldige invoer";
          }
        };
      };
    }
  });
function rr1() {
  return {
    localeError: p0d()
  };
}