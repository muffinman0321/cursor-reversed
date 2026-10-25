function lookupInTrie(parts, trie, index, allowedMask) {
      let result = null;
      let node = trie;
      while (node !== void 0) {
        if ((node[0] & allowedMask) !== 0) {
          result = {
            index: index + 1,
            isIcann: node[0] === 1,
            isPrivate: node[0] === 2
          };
        }
        if (index === -1) {
          break;
        }
        const succ = node[1];
        node = Object.prototype.hasOwnProperty.call(succ, parts[index]) ? succ[parts[index]] : succ["*"];
        index -= 1;
      }
      return result;
    }
    function suffixLookup(hostname2, options2, out) {
      var _a18;
      if (fastPathLookup(hostname2, options2, out)) {
        return;
      }
      const hostnameParts = hostname2.split(".");
      const allowedMask = (options2.allowPrivateDomains ? 2 : 0) | (options2.allowIcannDomains ? 1 : 0);
      const exceptionMatch = lookupInTrie(hostnameParts, exceptions, hostnameParts.length - 1, allowedMask);
      if (exceptionMatch !== null) {
        out.isIcann = exceptionMatch.isIcann;
        out.isPrivate = exceptionMatch.isPrivate;
        out.publicSuffix = hostnameParts.slice(exceptionMatch.index + 1).join(".");
        return;
      }
      const rulesMatch = lookupInTrie(hostnameParts, rules, hostnameParts.length - 1, allowedMask);
      if (rulesMatch !== null) {
        out.isIcann = rulesMatch.isIcann;
        out.isPrivate = rulesMatch.isPrivate;
        out.publicSuffix = hostnameParts.slice(rulesMatch.index).join(".");
        return;
      }
      out.isIcann = false;
      out.isPrivate = false;
      out.publicSuffix = (_a18 = hostnameParts[hostnameParts.length - 1]) !== null && _a18 !== void 0 ? _a18 : null;
    }
    var RESULT = getEmptyResult();
    function parse10(url2, options2 = {}) {
      return parseImpl(url2, 5, suffixLookup, options2, getEmptyResult());
    }
    function getHostname(url2, options2 = {}) {
      resetResult(RESULT);
      return parseImpl(url2, 0, suffixLookup, options2, RESULT).hostname;
    }
    function getPublicSuffix(url2, options2 = {}) {
      resetResult(RESULT);
      return parseImpl(url2, 2, suffixLookup, options2, RESULT).publicSuffix;
    }
    function getDomain(url2, options2 = {}) {
      resetResult(RESULT);
      return parseImpl(url2, 3, suffixLookup, options2, RESULT).domain;
    }
    function getSubdomain(url2, options2 = {}) {
      resetResult(RESULT);
      return parseImpl(url2, 4, suffixLookup, options2, RESULT).subdomain;
    }
    function getDomainWithoutSuffix(url2, options2 = {}) {
      resetResult(RESULT);
      return parseImpl(url2, 5, suffixLookup, options2, RESULT).domainWithoutSuffix;
    }
    exports2.getDomain = getDomain;
    exports2.getDomainWithoutSuffix = getDomainWithoutSuffix;
    exports2.getHostname = getHostname;
    exports2.getPublicSuffix = getPublicSuffix;
    exports2.getSubdomain = getSubdomain;
    exports2.parse = parse10;