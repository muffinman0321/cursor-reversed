"use strict";

    function shareSameDomainSuffix(hostname2, vhost) {
      if (hostname2.endsWith(vhost)) {
        return hostname2.length === vhost.length || hostname2[hostname2.length - vhost.length - 1] === ".";
      }
      return false;
    }
    function extractDomainWithSuffix(hostname2, publicSuffix) {
      const publicSuffixIndex = hostname2.length - publicSuffix.length - 2;
      const lastDotBeforeSuffixIndex = hostname2.lastIndexOf(".", publicSuffixIndex);
      if (lastDotBeforeSuffixIndex === -1) {
        return hostname2;
      }
      return hostname2.slice(lastDotBeforeSuffixIndex + 1);
    }
    function getDomain$1(suffix, hostname2, options2) {
      if (options2.validHosts !== null) {
        const validHosts = options2.validHosts;
        for (const vhost of validHosts) {
          if (shareSameDomainSuffix(hostname2, vhost)) {
            return vhost;
          }
        }
      }
      let numberOfLeadingDots = 0;
      if (hostname2.startsWith(".")) {
        while (numberOfLeadingDots < hostname2.length && hostname2[numberOfLeadingDots] === ".") {
          numberOfLeadingDots += 1;
        }
      }
      if (suffix.length === hostname2.length - numberOfLeadingDots) {
        return null;
      }
      return extractDomainWithSuffix(hostname2, suffix);
    }
    function getDomainWithoutSuffix$1(domain, suffix) {
      return domain.slice(0, -suffix.length - 1);
    }
    function extractHostname(url2, urlIsValidHostname) {
      let start = 0;
      let end = url2.length;
      let hasUpper = false;
      if (!urlIsValidHostname) {
        if (url2.startsWith("data:")) {
          return null;
        }
        while (start < url2.length && url2.charCodeAt(start) <= 32) {
          start += 1;
        }
        while (end > start + 1 && url2.charCodeAt(end - 1) <= 32) {
          end -= 1;
        }
        if (url2.charCodeAt(start) === 47 && url2.charCodeAt(start + 1) === 47) {
          start += 2;
        } else {
          const indexOfProtocol = url2.indexOf(":/", start);
          if (indexOfProtocol !== -1) {
            const protocolSize = indexOfProtocol - start;
            const c0 = url2.charCodeAt(start);
            const c1 = url2.charCodeAt(start + 1);
            const c2 = url2.charCodeAt(start + 2);
            const c3 = url2.charCodeAt(start + 3);
            const c4 = url2.charCodeAt(start + 4);
            if (protocolSize === 5 && c0 === 104 && c1 === 116 && c2 === 116 && c3 === 112 && c4 === 115) ;else if (protocolSize === 4 && c0 === 104 && c1 === 116 && c2 === 116 && c3 === 112) ;else if (protocolSize === 3 && c0 === 119 && c1 === 115 && c2 === 115) ;else if (protocolSize === 2 && c0 === 119 && c1 === 115) ;else {
              for (let i = start; i < indexOfProtocol; i += 1) {
                const lowerCaseCode = url2.charCodeAt(i) | 32;
                if (!(lowerCaseCode >= 97 && lowerCaseCode <= 122 || lowerCaseCode >= 48 && lowerCaseCode <= 57 || lowerCaseCode === 46 || lowerCaseCode === 45 || lowerCaseCode === 43)) {
                  return null;
                }
              }
            }
            start = indexOfProtocol + 2;
            while (url2.charCodeAt(start) === 47) {
              start += 1;
            }
          }
        }
        let indexOfIdentifier = -1;
        let indexOfClosingBracket = -1;
        let indexOfPort = -1;
        for (let i = start; i < end; i += 1) {
          const code = url2.charCodeAt(i);
          if (code === 35 || code === 47 || code === 63) {
            end = i;
            break;
          } else if (code === 64) {
            indexOfIdentifier = i;
          } else if (code === 93) {
            indexOfClosingBracket = i;
          } else if (code === 58) {
            indexOfPort = i;
          } else if (code >= 65 && code <= 90) {
            hasUpper = true;
          }
        }
        if (indexOfIdentifier !== -1 && indexOfIdentifier > start && indexOfIdentifier < end) {
          start = indexOfIdentifier + 1;
        }
        if (url2.charCodeAt(start) === 91) {
          if (indexOfClosingBracket !== -1) {
            return url2.slice(start + 1, indexOfClosingBracket).toLowerCase();
          }
          return null;
        } else if (indexOfPort !== -1 && indexOfPort > start && indexOfPort < end) {
          end = indexOfPort;
        }
      }
      while (end > start + 1 && url2.charCodeAt(end - 1) === 46) {
        end -= 1;
      }
      const hostname2 = start !== 0 || end !== url2.length ? url2.slice(start, end) : url2;
      if (hasUpper) {
        return hostname2.toLowerCase();
      }
      return hostname2;
    }
    function isProbablyIpv4(hostname2) {
      if (hostname2.length < 7) {
        return false;
      }
      if (hostname2.length > 15) {
        return false;
      }
      let numberOfDots = 0;
      for (let i = 0; i < hostname2.length; i += 1) {
        const code = hostname2.charCodeAt(i);
        if (code === 46) {
          numberOfDots += 1;
        } else if (code < 48 || code > 57) {
          return false;
        }
      }
      return numberOfDots === 3 && hostname2.charCodeAt(0) !== 46 && hostname2.charCodeAt(hostname2.length - 1) !== 46;
    }
    function isProbablyIpv6(hostname2) {
      if (hostname2.length < 3) {
        return false;
      }
      let start = hostname2.startsWith("[") ? 1 : 0;
      let end = hostname2.length;
      if (hostname2[end - 1] === "]") {
        end -= 1;
      }
      if (end - start > 39) {
        return false;
      }
      let hasColon = false;
      for (; start < end; start += 1) {
        const code = hostname2.charCodeAt(start);
        if (code === 58) {
          hasColon = true;
        } else if (!(code >= 48 && code <= 57 || code >= 97 && code <= 102 || code >= 65 && code <= 90)) {
          return false;
        }
      }
      return hasColon;
    }
    function isIp(hostname2) {
      return isProbablyIpv6(hostname2) || isProbablyIpv4(hostname2);
    }
    function isValidAscii(code) {
      return code >= 97 && code <= 122 || code >= 48 && code <= 57 || code > 127;
    }
    function isValidHostname(hostname2) {
      if (hostname2.length > 255) {
        return false;
      }
      if (hostname2.length === 0) {
        return false;
      }
      if (!isValidAscii(hostname2.charCodeAt(0)) && hostname2.charCodeAt(0) !== 46 && hostname2.charCodeAt(0) !== 95) {
        return false;
      }
      let lastDotIndex = -1;
      let lastCharCode = -1;
      const len = hostname2.length;
      for (let i = 0; i < len; i += 1) {
        const code = hostname2.charCodeAt(i);
        if (code === 46) {
          if (i - lastDotIndex > 64 || lastCharCode === 46 || lastCharCode === 45 || lastCharCode === 95) {
            return false;
          }
          lastDotIndex = i;
        } else if (!(isValidAscii(code) || code === 45 || code === 95)) {
          return false;
        }
        lastCharCode = code;
      }
      return len - lastDotIndex - 1 <= 63 && lastCharCode !== 45;
    }
    function setDefaultsImpl({
      allowIcannDomains = true,
      allowPrivateDomains = false,
      detectIp = true,
      extractHostname: extractHostname2 = true,
      mixedInputs = true,
      validHosts = null,
      validateHostname = true
    }) {
      return {
        allowIcannDomains,
        allowPrivateDomains,
        detectIp,
        extractHostname: extractHostname2,
        mixedInputs,
        validHosts,
        validateHostname
      };
    }
    var DEFAULT_OPTIONS = setDefaultsImpl({});
    function setDefaults(options2) {
      if (options2 === void 0) {
        return DEFAULT_OPTIONS;
      }
      return setDefaultsImpl(options2);
    }
    function getSubdomain$1(hostname2, domain) {
      if (domain.length === hostname2.length) {
        return "";
      }
      return hostname2.slice(0, -domain.length - 1);
    }
    function getEmptyResult() {
      return {
        domain: null,
        domainWithoutSuffix: null,
        hostname: null,
        isIcann: null,
        isIp: null,
        isPrivate: null,
        publicSuffix: null,
        subdomain: null
      };
    }
    function resetResult(result) {
      result.domain = null;
      result.domainWithoutSuffix = null;
      result.hostname = null;
      result.isIcann = null;
      result.isIp = null;
      result.isPrivate = null;
      result.publicSuffix = null;
      result.subdomain = null;
    }
    function parseImpl(url2, step, suffixLookup2, partialOptions, result) {
      const options2 = setDefaults(partialOptions);
      if (typeof url2 !== "string") {
        return result;
      }
      if (!options2.extractHostname) {
        result.hostname = url2;
      } else if (options2.mixedInputs) {
        result.hostname = extractHostname(url2, isValidHostname(url2));
      } else {
        result.hostname = extractHostname(url2, false);
      }
      if (step === 0 || result.hostname === null) {
        return result;
      }
      if (options2.detectIp) {
        result.isIp = isIp(result.hostname);
        if (result.isIp) {
          return result;
        }
      }
      if (options2.validateHostname && options2.extractHostname && !isValidHostname(result.hostname)) {
        result.hostname = null;
        return result;
      }
      suffixLookup2(result.hostname, options2, result);
      if (step === 2 || result.publicSuffix === null) {
        return result;
      }
      result.domain = getDomain$1(result.publicSuffix, result.hostname, options2);
      if (step === 3 || result.domain === null) {
        return result;
      }
      result.subdomain = getSubdomain$1(result.hostname, result.domain);
      if (step === 4) {
        return result;
      }
      result.domainWithoutSuffix = getDomainWithoutSuffix$1(result.domain, result.publicSuffix);
      return result;
    }
    function fastPathLookup(hostname2, options2, out) {
      if (!options2.allowPrivateDomains && hostname2.length > 3) {
        const last = hostname2.length - 1;
        const c3 = hostname2.charCodeAt(last);
        const c2 = hostname2.charCodeAt(last - 1);
        const c1 = hostname2.charCodeAt(last - 2);
        const c0 = hostname2.charCodeAt(last - 3);
        if (c3 === 109 && c2 === 111 && c1 === 99 && c0 === 46) {
          out.isIcann = true;
          out.isPrivate = false;
          out.publicSuffix = "com";
          return true;
        } else if (c3 === 103 && c2 === 114 && c1 === 111 && c0 === 46) {
          out.isIcann = true;
          out.isPrivate = false;
          out.publicSuffix = "org";
          return true;
        } else if (c3 === 117 && c2 === 100 && c1 === 101 && c0 === 46) {
          out.isIcann = true;
          out.isPrivate = false;
          out.publicSuffix = "edu";
          return true;
        } else if (c3 === 118 && c2 === 111 && c1 === 103 && c0 === 46) {
          out.isIcann = true;
          out.isPrivate = false;
          out.publicSuffix = "gov";
          return true;
        } else if (c3 === 116 && c2 === 101 && c1 === 110 && c0 === 46) {
          out.isIcann = true;
          out.isPrivate = false;
          out.publicSuffix = "net";
          return true;
        } else if (c3 === 101 && c2 === 100 && c1 === 46) {
          out.isIcann = true;
          out.isPrivate = false;
          out.publicSuffix = "de";
          return true;
        }
      }
      return false;
    }
    var exceptions = (function () {
      const _0 = [1, {}],
        _1 = [2, {}],
        _2 = [0, {
          "city": _0
        }];
      const exceptions2 = [0, {
        "ck": [0, {
          "www": _0
        }],
        "jp": [0, {
          "kawasaki": _2,
          "kitakyushu": _2,
          "kobe": _2,
          "nagoya": _2,
          "sapporo": _2,
          "sendai": _2,
          "yokohama": _2
        }],
        "dev": [0, {
          "hrsn": [0, {
            "psl": [0, {
              "wc": [0, {
                "ignored": _1,
                "sub": [0, {
                  "ignored": _1
                }]
              }]
            }]
          }]
        }]
      }];
      return exceptions2;
    })();