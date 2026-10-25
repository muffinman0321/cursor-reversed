var init_git_diff_parser = __esm({
  "../local-exec/dist/git-diff-parser.js"() {
    "use strict";

    parseDiff = input => {
      if (!input) return [];
      if (typeof input !== "string" || input.match(/^\s+$/)) return [];
      const lines2 = input.split("\n");
      if (lines2.length === 0) return [];
      const files = [];
      let currentFile = null;
      let currentChunk = null;
      let deletedLineCounter = 0;
      let addedLineCounter = 0;
      let currentFileChanges = null;
      const normal = line => {
        currentChunk?.changes.push({
          type: "normal",
          normal: true,
          ln1: deletedLineCounter++,
          ln2: addedLineCounter++,
          content: line
        });
        currentFileChanges.oldLines--;
        currentFileChanges.newLines--;
      };
      const start = line => {
        const [fromFileName, toFileName] = parseFiles(line) ?? [];
        currentFile = {
          chunks: [],
          deletions: 0,
          additions: 0,
          from: fromFileName,
          to: toFileName
        };
        files.push(currentFile);
      };
      const restart = () => {
        if (!currentFile || currentFile.chunks.length) start();
      };
      const newFile = (_2, match2) => {
        restart();
        currentFile.new = true;
        currentFile.newMode = match2[1];
        currentFile.from = "/dev/null";
      };
      const deletedFile = (_2, match2) => {
        restart();
        currentFile.deleted = true;
        currentFile.oldMode = match2[1];
        currentFile.to = "/dev/null";
      };
      const oldMode = (_2, match2) => {
        restart();
        currentFile.oldMode = match2[1];
      };
      const newMode = (_2, match2) => {
        restart();
        currentFile.newMode = match2[1];
      };
      const index = (line, match2) => {
        restart();
        currentFile.index = line.split(" ").slice(1);
        if (match2[1]) {
          currentFile.oldMode = currentFile.newMode = match2[1].trim();
        }
      };
      const fromFile = line => {
        restart();
        currentFile.from = parseOldOrNewFile(line);
      };
      const toFile = line => {
        restart();
        currentFile.to = parseOldOrNewFile(line);
      };
      const toNumOfLines = number5 => +(number5 || 1);
      const chunk = (line, match2) => {
        if (!currentFile) {
          start(line);
        }
        const [oldStart, oldNumLines, newStart, newNumLines] = match2.slice(1);
        deletedLineCounter = +oldStart;
        addedLineCounter = +newStart;
        currentChunk = {
          content: line,
          changes: [],
          oldStart: +oldStart,
          oldLines: toNumOfLines(oldNumLines),
          newStart: +newStart,
          newLines: toNumOfLines(newNumLines)
        };
        currentFileChanges = {
          oldLines: toNumOfLines(oldNumLines),
          newLines: toNumOfLines(newNumLines)
        };
        currentFile.chunks.push(currentChunk);
      };
      const del = line => {
        if (!currentChunk) return;
        currentChunk.changes.push({
          type: "del",
          del: true,
          ln: deletedLineCounter++,
          content: line
        });
        currentFile.deletions++;
        currentFileChanges.oldLines--;
      };
      const add2 = line => {
        if (!currentChunk) return;
        currentChunk.changes.push({
          type: "add",
          add: true,
          ln: addedLineCounter++,
          content: line
        });
        currentFile.additions++;
        currentFileChanges.newLines--;
      };
      const eof = line => {
        if (!currentChunk) return;
        const [mostRecentChange] = currentChunk.changes.slice(-1);
        currentChunk.changes.push({
          type: mostRecentChange.type,
          [mostRecentChange.type]: true,
          ln1: mostRecentChange.ln1,
          ln2: mostRecentChange.ln2,
          ln: mostRecentChange.ln,
          content: line
        });
      };
      const schemaHeaders = [[/^diff\s/, start], [/^new file mode (\d+)$/, newFile], [/^deleted file mode (\d+)$/, deletedFile], [/^old mode (\d+)$/, oldMode], [/^new mode (\d+)$/, newMode], [/^index\s[\da-zA-Z]+\.\.[\da-zA-Z]+(\s(\d+))?$/, index], [/^---\s/, fromFile], [/^\+\+\+\s/, toFile], [/^@@\s+-(\d+),?(\d+)?\s+\+(\d+),?(\d+)?\s@@/, chunk], [/^\\ No newline at end of file$/, eof]];
      const schemaContent = [[/^\\ No newline at end of file$/, eof], [/^-/, del], [/^\+/, add2], [/^\s+/, normal]];
      const parseContentLine = line => {
        for (const [pattern, handler] of schemaContent) {
          const match2 = line.match(pattern);
          if (match2) {
            handler(line, match2);
            break;
          }
        }
        if (currentFileChanges.oldLines === 0 && currentFileChanges.newLines === 0) {
          currentFileChanges = null;
        }
      };
      const parseHeaderLine = line => {
        for (const [pattern, handler] of schemaHeaders) {
          const match2 = line.match(pattern);
          if (match2) {
            handler(line, match2);
            break;
          }
        }
      };
      const parseLine = line => {
        if (currentFileChanges) {
          parseContentLine(line);
        } else {
          parseHeaderLine(line);
        }
        return;
      };
      for (const line of lines2) parseLine(line);
      return files;
    };
    fileNameDiffRegex = /(a|i|w|c|o|1|2)\/.*(?=["']? ["']?(b|i|w|c|o|1|2)\/)|(b|i|w|c|o|1|2)\/.*$/g;
    gitFileHeaderRegex = /^(a|b|i|w|c|o|1|2)\//;
    parseFiles = line => {
      const fileNames = line?.match(fileNameDiffRegex);
      return fileNames?.map(fileName => fileName.replace(gitFileHeaderRegex, "").replace(/("|')$/, ""));
    };
    qoutedFileNameRegex = /^\\?['"]|\\?['"]$/g;
    parseOldOrNewFile = line => {
      let fileName = leftTrimChars(line, "-+").trim();
      fileName = removeTimeStamp(fileName);
      return fileName.replace(qoutedFileNameRegex, "").replace(gitFileHeaderRegex, "");
    };
    leftTrimChars = (string5, trimmingChars) => {
      string5 = makeString(string5);
      if (!trimmingChars && String.prototype.trimLeft) return string5.trimLeft();
      const trimmingString = formTrimmingString(trimmingChars);
      return string5.replace(new RegExp(`^${trimmingString}+`), "");
    };
    timeStampRegex = /\t.*|\d{4}-\d\d-\d\d\s\d\d:\d\d:\d\d(.\d+)?\s(\+|-)\d\d\d\d/;
    removeTimeStamp = string5 => {
      const timeStamp = timeStampRegex.exec(string5);
      if (timeStamp) {
        string5 = string5.substring(0, timeStamp.index).trim();
      }
      return string5;
    };
    formTrimmingString = trimmingChars => {
      if (trimmingChars === null || trimmingChars === void 0) return "\\s";else if (trimmingChars instanceof RegExp) return trimmingChars.source;
      return `[${makeString(trimmingChars).replace(/([.*+?^=!:${}()|[\]/\\])/g, "\\$1")}]`;
    };
    makeString = itemToConvert => `${itemToConvert ?? ""}`;
  }
});
var init_git_executor = __esm({
  "../local-exec/dist/git-executor.js"() {
    "use strict";
  }
});
function clampInt32(n) {
  if (Number.isNaN(n)) {
    return 0;
  }
  if (n < INT32_MIN2) {
    return INT32_MIN2;
  }
  if (n > INT32_MAX2) {
    return INT32_MAX2;
  }
  return n;
}
function toOptionalDurationMsInt32(value) {
  if (typeof value !== "number" || !Number.isFinite(value) || value < 0) {
    return void 0;
  }
  return clampInt32(Math.trunc(value));
}
var INT32_MIN2, INT32_MAX2;
var init_int32 = __esm({
  "../local-exec/dist/int32.js"() {
    "use strict";

    INT32_MIN2 = -(2 ** 31);
    INT32_MAX2 = 2 ** 31 - 1;
  }
});
function nextRecordLineBounds(s3, start, out) {
  const n = s3.length;
  if (start >= n) {
    return false;
  }
  const nl = s3.indexOf("\n", start);
  if (nl !== -1) {
    const crlf = nl > start && s3.charCodeAt(nl - 1) === CharCode.CR;
    out.lineEnd = crlf ? nl - 1 : nl;
    out.nextStart = nl + 1;
    return true;
  }
  out.lineEnd = n;
  out.nextStart = n;
  return true;
}
function isDashDashLine(s3, start, end) {
  return end - start === 2 && s3.charCodeAt(start) === CharCode.DASH && s3.charCodeAt(start + 1) === CharCode.DASH;
}
var CharCode, LineBounds;
var init_line_scan = __esm({
  "../local-exec/dist/line-scan.js"() {
    "use strict";

    CharCode = {
      NUL: 0,
      CR: 13,
      DASH: 45,
      ZERO: 48,
      NINE: 57,
      COLON: 58
    };
    LineBounds = class {
      constructor() {
        this.lineEnd = 0;
        this.nextStart = 0;
      }
    };
  }
});
function parseRipgrepContentOutput(stdout, clientLimitLines, ripgrepHardCuttoffLines) {
  const empty = {
    byFile: new Map(),
    totalLines: 0,
    totalMatchedLines: 0,
    totalFiles: 0,
    clientTruncated: false,
    ripgrepTruncated: false
  };
  if (stdout.trim() === "") {
    return empty;
  }
  const byFile = new Map();
  const allFiles = new Set();
  const bounds2 = new LineBounds();
  let totalMatchedLines = 0;
  let linesProcessed = 0;
  let totalLines = 0;
  let i = 0;
  while (nextRecordLineBounds(stdout, i, bounds2)) {
    const lineStart = i;
    const lineEnd = bounds2.lineEnd;
    i = bounds2.nextStart;
    totalLines++;
    if (isDashDashLine(stdout, lineStart, lineEnd)) {
      continue;
    }
    let nul = -1;
    for (let q2 = lineStart; q2 < lineEnd; q2++) {
      if (stdout.charCodeAt(q2) === CharCode.NUL) {
        nul = q2;
        break;
      }
    }
    if (nul === -1) {
      continue;
    }
    let p2 = nul + 1;
    if (p2 >= lineEnd) {
      continue;
    }
    let lineNumber = 0;
    let digits = 0;
    while (p2 < lineEnd) {
      const c = stdout.charCodeAt(p2);
      if (c < CharCode.ZERO || c > CharCode.NINE) {
        break;
      }
      lineNumber = lineNumber * 10 + (c - CharCode.ZERO);
      digits++;
      p2++;
    }
    if (digits === 0 || p2 >= lineEnd || !Number.isFinite(lineNumber)) {
      continue;
    }
    const sep12 = stdout.charCodeAt(p2);
    if (sep12 !== CharCode.COLON && sep12 !== CharCode.DASH) {
      continue;
    }
    const isContextLine = sep12 === CharCode.DASH;
    if (isContextLine === false) {
      totalMatchedLines++;
    }
    const filename = stdout.slice(lineStart, nul);
    if (!allFiles.has(filename)) {
      allFiles.add(filename);
    }
    if (linesProcessed >= clientLimitLines) {
      continue;
    }
    const content = stdout.slice(p2 + 1, lineEnd);
    let fileResults = byFile.get(filename);
    if (fileResults === void 0) {
      fileResults = {
        file: filename,
        matches: []
      };
      byFile.set(filename, fileResults);
    }
    fileResults.matches.push({
      lineNumber,
      content,
      isContextLine
    });
    linesProcessed++;
  }
  const result = {
    byFile,
    totalLines: clampInt32(totalLines),
    totalMatchedLines: clampInt32(totalMatchedLines),
    totalFiles: clampInt32(allFiles.size),
    clientTruncated: linesProcessed >= clientLimitLines,
    ripgrepTruncated: totalLines >= ripgrepHardCuttoffLines
  };
  return result;
}
function parseRipgrepCountOutput(stdout, clientLimitLines, ripgrepHardCuttoffLines) {
  const trimmed = stdout.trim();
  if (trimmed === "") {
    return {
      counts: [],
      totalFiles: 0,
      totalMatches: 0,
      clientTruncated: false,
      ripgrepTruncated: false
    };
  }
  const allCounts = [];
  const bounds2 = new LineBounds();
  let i = 0;
  while (nextRecordLineBounds(trimmed, i, bounds2)) {
    const lineStart = i;
    const lineEnd = bounds2.lineEnd;
    i = bounds2.nextStart;
    if (lineEnd === lineStart) {
      continue;
    }
    const colon = trimmed.lastIndexOf(":", lineEnd - 1);
    if (colon < lineStart || colon === lineStart) {
      continue;
    }
    const countString = trimmed.slice(colon + 1, lineEnd).trim();
    const parsedCount = parseInt(countString, 10);
    if (!Number.isFinite(parsedCount)) {
      continue;
    }
    allCounts.push({
      file: trimmed.slice(lineStart, colon),
      count: parsedCount
    });
  }
  const totalFiles = allCounts.length;
  let totalMatches = 0;
  for (let c = 0; c < allCounts.length; c++) {
    const entry = allCounts[c];
    if (entry !== void 0) {
      totalMatches += entry.count;
    }
  }
  const sliced = [];
  const keep = totalFiles < clientLimitLines ? totalFiles : clientLimitLines;
  for (let c = 0; c < keep; c++) {
    const entry = allCounts[c];
    if (entry !== void 0) {
      sliced.push(entry);
    }
  }
  return {
    counts: sliced,
    totalFiles: clampInt32(totalFiles),
    totalMatches: clampInt32(totalMatches),
    clientTruncated: totalFiles > clientLimitLines,
    ripgrepTruncated: totalFiles >= ripgrepHardCuttoffLines
  };
}
function parseRipgrepFilesOutput(stdout, clientLimitLines, ripgrepHardCuttoffLines) {
  const trimmed = stdout.trim();
  if (trimmed === "") {
    return {
      files: [],
      totalFiles: 0,
      clientTruncated: false,
      ripgrepTruncated: false
    };
  }
  const files = [];
  const bounds2 = new LineBounds();
  let totalFiles = 0;
  let i = 0;
  while (nextRecordLineBounds(trimmed, i, bounds2)) {
    const lineStart = i;
    const lineEnd = bounds2.lineEnd;
    i = bounds2.nextStart;
    if (totalFiles < clientLimitLines) {
      files.push(trimmed.slice(lineStart, lineEnd));
    }
    totalFiles++;
  }
  return {
    files,
    totalFiles: clampInt32(totalFiles),
    clientTruncated: totalFiles > clientLimitLines,
    ripgrepTruncated: totalFiles >= ripgrepHardCuttoffLines
  };
}
var init_grep_output_parse = __esm({
  "../local-exec/dist/grep-output-parse.js"() {
    "use strict";

    init_int32();
    init_line_scan();
  }
});
function tryParseIpv42(input) {
  const parts = input.split(".");
  if (parts.length !== 4) {
    return void 0;
  }
  let value = BIGINT_ZERO2;
  for (const part of parts) {
    if (!/^\d{1,3}$/.test(part)) {
      return void 0;
    }
    const octet = Number(part);
    if (!Number.isInteger(octet) || octet < 0 || octet > 255) {
      return void 0;
    }
    value = value << BIGINT_EIGHT2 | BigInt(octet);
  }
  return {
    version: 4,
    value
  };
}
function parseIpv6Groups2(part) {
  if (part.length === 0) {
    return [];
  }
  const groups = [];
  const segments = part.split(":");
  for (let i = 0; i < segments.length; i++) {
    const segment = segments[i];
    if (segment.length === 0) {
      return void 0;
    }
    if (segment.includes(".")) {
      if (i !== segments.length - 1) {
        return void 0;
      }
      const ipv42 = tryParseIpv42(segment);
      if (!ipv42) {
        return void 0;
      }
      groups.push(Number(ipv42.value >> BIGINT_SIXTEEN2 & IPV4_LOW_HEXTET_MASK2));
      groups.push(Number(ipv42.value & IPV4_LOW_HEXTET_MASK2));
      continue;
    }
    if (!/^[0-9a-f]{1,4}$/i.test(segment)) {
      return void 0;
    }
    groups.push(Number.parseInt(segment, 16));
  }
  return groups;
}
function tryParseIpv62(input) {
  const normalized = normalizePatternValue2(input);
  if (normalized.length === 0 || normalized.includes(":::")) {
    return void 0;
  }
  const doubleColonIndex = normalized.indexOf("::");
  if (doubleColonIndex === -1) {
    const groups2 = parseIpv6Groups2(normalized);
    if (!groups2 || groups2.length !== 8) {
      return void 0;
    }
    return {
      version: 6,
      value: groups2.reduce((acc, group) => acc << BIGINT_SIXTEEN2 | BigInt(group), BIGINT_ZERO2)
    };
  }
  if (normalized.indexOf("::", doubleColonIndex + 1) !== -1) {
    return void 0;
  }
  const leftPart = normalized.slice(0, doubleColonIndex);
  const rightPart = normalized.slice(doubleColonIndex + 2);
  const leftGroups = parseIpv6Groups2(leftPart);
  const rightGroups = parseIpv6Groups2(rightPart);
  if (!leftGroups || !rightGroups) {
    return void 0;
  }
  const totalGroups = leftGroups.length + rightGroups.length;
  if (totalGroups > 7) {
    return void 0;
  }
  const groups = [...leftGroups, ...new Array(8 - totalGroups).fill(0), ...rightGroups];
  return {
    version: 6,
    value: groups.reduce((acc, group) => acc << BIGINT_SIXTEEN2 | BigInt(group), BIGINT_ZERO2)
  };
}
function tryParseIpAddress2(input) {
  return tryParseIpv42(input) ?? tryParseIpv62(input);
}
function computeParsedDomainPattern(pattern) {
  const normalizedPattern = normalizePatternValue2(pattern);
  if (normalizedPattern === "*") {
    return {
      kind: "matchAll"
    };
  }
  if (normalizedPattern.includes("/")) {
    const slashIndex = normalizedPattern.lastIndexOf("/");
    if (slashIndex <= 0 || slashIndex === normalizedPattern.length - 1) {
      return {
        kind: "invalidCidr"
      };
    }
    const network = tryParseIpAddress2(normalizedPattern.slice(0, slashIndex));
    if (!network) {
      return {
        kind: "invalidCidr"
      };
    }
    const prefixLength = Number(normalizedPattern.slice(slashIndex + 1));
    const totalBits = network.version === 4 ? 32 : 128;
    if (!Number.isInteger(prefixLength) || prefixLength < 0 || prefixLength > totalBits) {
      return {
        kind: "invalidCidr"
      };
    }
    const shift = BigInt(totalBits - prefixLength);
    return {
      kind: "cidr",
      version: network.version,
      shift,
      shiftedNetwork: network.value >> shift
    };
  }
  if (normalizedPattern.startsWith("*.")) {
    return {
      kind: "subdomainOrBase",
      suffix: normalizedPattern.slice(2)
    };
  }
  return {
    kind: "exact",
    value: normalizedPattern
  };
}
function getParsedDomainPattern(pattern) {
  const cached2 = parsedDomainPatternMemo.get(pattern);
  if (cached2) {
    return cached2;
  }
  if (parsedDomainPatternMemo.size >= VALUE_MEMO_LIMIT) {
    parsedDomainPatternMemo.clear();
  }
  const parsed = computeParsedDomainPattern(pattern);
  parsedDomainPatternMemo.set(pattern, parsed);
  return parsed;
}
function getHostIpAddress(normalizedHost) {
  if (hostIpAddressMemo.has(normalizedHost)) {
    return hostIpAddressMemo.get(normalizedHost);
  }
  if (hostIpAddressMemo.size >= VALUE_MEMO_LIMIT) {
    hostIpAddressMemo.clear();
  }
  const parsed = tryParseIpAddress2(normalizedHost);
  hostIpAddressMemo.set(normalizedHost, parsed);
  return parsed;
}
function matchesParsedDomainPattern(normalizedDomain, pattern) {
  switch (pattern.kind) {
    case "matchAll":
      return true;
    case "invalidCidr":
      return false;
    case "cidr":
      {
        const hostIp = getHostIpAddress(normalizedDomain);
        return hostIp !== void 0 && hostIp.version === pattern.version && hostIp.value >> pattern.shift === pattern.shiftedNetwork;
      }
    case "subdomainOrBase":
      return normalizedDomain === pattern.suffix || normalizedDomain.endsWith(`.${pattern.suffix}`);
    case "exact":
      return normalizedDomain === pattern.value;
  }
}
function matchesDomainPattern2(domain, pattern) {
  return matchesParsedDomainPattern(normalizePatternValue2(domain), getParsedDomainPattern(pattern));
}
function normalizeMcpServerUrl(rawServerUrl) {
  try {
    const parsed = new URL(rawServerUrl);
    const normalized = new URL(parsed.pathname, parsed.origin);
    normalized.search = parsed.search;
    if (normalized.pathname.endsWith("/") && normalized.pathname.length > 1) {
      normalized.pathname = normalized.pathname.slice(0, -1);
    }
    if (normalized.pathname === "/") {
      return normalized.origin + normalized.search;
    }
    return normalized.toString();
  } catch {
    return rawServerUrl.toLowerCase().trim();
  }
}
function mcpProviderHostTag(serverUrl) {
  let hostname2;
  try {
    hostname2 = new URL(serverUrl).hostname.toLowerCase();
  } catch {
    return "invalid";
  }
  const labels = hostname2.split(".").filter(label => label.length > 0);
  if (labels.length <= 2) {
    return labels.join(".") || "invalid";
  }
  return labels.slice(-2).join(".");
}
function mcpClientMetricProviderHostTag(serverUrl) {
  if (serverUrl === void 0 || serverUrl.trim().length === 0) {
    return "unknown";
  }
  const host = mcpProviderHostTag(serverUrl);
  return CLIENT_METRIC_PROVIDER_HOSTS.has(host) ? host : "other";
}
function stripPortFromHostPattern(pattern) {
  const firstColonIndex = pattern.indexOf(":");
  if (firstColonIndex === -1) {
    return pattern;
  }
  const port = pattern.slice(firstColonIndex + 1);
  if (!/^\d+$/.test(port)) {
    return pattern;
  }
  return pattern.slice(0, firstColonIndex);
}
function hasEmbeddedWhitespace(value) {
  return /\s/.test(value);
}
function isValidHostnamePattern(pattern) {
  const normalizedPattern = normalizePatternValue2(pattern);
  return normalizedPattern.length > 0 && normalizedPattern.length <= 253 && HOSTNAME_ALLOWLIST_PATTERN_REGEX.test(normalizedPattern);
}
function isValidIpv6LiteralPattern(pattern) {
  const normalizedPattern = normalizePatternValue2(pattern);
  if (!IPV6_LITERAL_REGEX.test(normalizedPattern)) {
    return false;
  }
  try {
    new URL(`https://[${normalizedPattern}]`);
    return true;
  } catch {
    return false;
  }
}
function isValidIpLiteralPattern(pattern) {
  const normalizedPattern = normalizePatternValue2(pattern);
  return IPV4_LITERAL_REGEX.test(normalizedPattern) || isValidIpv6LiteralPattern(normalizedPattern);
}
function isDefaultHttpPort(protocol, port) {
  return port === "" || protocol === "http:" && port === "80" || protocol === "https:" && port === "443";
}
function isValidCidrAllowlistPattern(pattern) {
  const normalizedPattern = normalizePatternValue2(pattern);
  if (!CIDR_ALLOWLIST_PATTERN_REGEX.test(normalizedPattern)) {
    return false;
  }
  const [network] = normalizedPattern.split("/");
  return network !== void 0 && matchesDomainPattern2(network, normalizedPattern);
}
function isValidExactUrlAllowlistHostname(hostname2) {
  const normalizedHostname = hostname2.toLowerCase();
  return !normalizedHostname.includes("*") && (isValidHostnamePattern(normalizedHostname) || isValidIpLiteralPattern(normalizedHostname));
}
function isValidUrlShapedAllowlistPattern(pattern) {
  try {
    const parsed = new URL(pattern);
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
      return false;
    }
    if (parsed.hostname.length === 0 || parsed.username.length > 0 || parsed.password.length > 0) {
      return false;
    }
    if (parsed.hash !== "") {
      return false;
    }
    return isValidExactUrlAllowlistHostname(parsed.hostname);
  } catch {
    return false;
  }
}
function buildCanonicalEndpointAllowlistPattern(parsed) {
  const normalized = new URL(parsed.pathname || "/", parsed.origin);
  normalized.search = parsed.search;
  if (normalized.pathname.endsWith("/") && normalized.pathname.length > 1) {
    normalized.pathname = normalized.pathname.slice(0, -1);
  }
  if (normalized.pathname === "/" && normalized.search === "") {
    const protocol2 = parsed.protocol.toLowerCase();
    const hostname3 = parsed.hostname.toLowerCase();
    let origin = `${protocol2}//${hostname3}`;
    if (!isDefaultHttpPort(protocol2, parsed.port)) {
      origin += `:${parsed.port}`;
    }
    return origin;
  }
  const protocol = parsed.protocol.toLowerCase();
  const hostname2 = parsed.hostname.toLowerCase();
  let authority = `${protocol}//${hostname2}`;
  if (!isDefaultHttpPort(protocol, parsed.port)) {
    authority += `:${parsed.port}`;
  }
  return `${authority}${normalized.pathname}${normalized.search}`;
}
function isValidNormalizedMcpAllowlistPattern(pattern) {
  if (pattern.includes("://")) {
    return isValidUrlShapedAllowlistPattern(pattern);
  }
  const normalizedPattern = normalizePatternValue2(pattern);
  if (normalizedPattern === "*") {
    return true;
  }
  if (WILDCARD_HOST_ALLOWLIST_PATTERN_REGEX.test(normalizedPattern)) {
    return true;
  }
  if (normalizedPattern.includes("/")) {
    return isValidCidrAllowlistPattern(normalizedPattern);
  }
  return isValidHostnamePattern(normalizedPattern) || isValidIpLiteralPattern(normalizedPattern);
}
function normalizeMcpNetworkAllowlistPattern(entry) {
  if (normalizedAllowlistPatternMemo.has(entry)) {
    return normalizedAllowlistPatternMemo.get(entry);
  }
  if (normalizedAllowlistPatternMemo.size >= VALUE_MEMO_LIMIT) {
    normalizedAllowlistPatternMemo.clear();
  }
  const normalized = computeNormalizedMcpNetworkAllowlistPattern(entry);
  normalizedAllowlistPatternMemo.set(entry, normalized);
  return normalized;
}
function computeNormalizedMcpNetworkAllowlistPattern(entry) {
  const rawValue = entry.trim();
  if (rawValue.length === 0) {
    return void 0;
  }
  const cidrSlashIndex = rawValue.lastIndexOf("/");
  if (!rawValue.includes("://") && cidrSlashIndex > 0 && /^\d+$/.test(rawValue.slice(cidrSlashIndex + 1).trim())) {
    const networkPart = normalizePatternValue2(rawValue.slice(0, cidrSlashIndex));
    const prefixPart = rawValue.slice(cidrSlashIndex + 1).trim();
    const candidate = `${networkPart}/${prefixPart}`;
    return isValidNormalizedMcpAllowlistPattern(candidate) ? candidate : void 0;
  }
  if (hasEmbeddedWhitespace(rawValue) || rawValue.includes("#") || rawValue.includes("@")) {
    return void 0;
  }
  const schemeIndex = rawValue.indexOf("://");
  if (schemeIndex !== -1) {
    const protocol = rawValue.slice(0, schemeIndex).toLowerCase();
    if (protocol !== "http" && protocol !== "https") {
      return void 0;
    }
    try {
      const parsed = new URL(rawValue);
      if (parsed.hostname.length === 0 || parsed.username.length > 0 || parsed.password.length > 0) {
        return void 0;
      }
      const hasExplicitPath = parsed.pathname !== "/" && parsed.pathname !== "";
      const hasQuery = parsed.search !== "";
      if (parsed.hostname.includes("*")) {
        return void 0;
      } else if (!hasExplicitPath && !hasQuery) {
        const canonical = buildCanonicalEndpointAllowlistPattern(parsed);
        if (!isValidNormalizedMcpAllowlistPattern(canonical)) {
          return void 0;
        }
        return canonical;
      } else {
        const canonical = buildCanonicalEndpointAllowlistPattern(parsed);
        if (!isValidNormalizedMcpAllowlistPattern(canonical)) {
          return void 0;
        }
        return canonical;
      }
    } catch {
      return void 0;
    }
  } else if (rawValue.includes("/")) {
    return void 0;
  }
  const lowered = rawValue.trim().toLowerCase();
  const normalized = stripPortFromHostPattern(lowered);
  if (normalized.length === 0 || !isValidNormalizedMcpAllowlistPattern(normalized)) {
    return void 0;
  }
  if (normalized !== lowered && normalized === "*") {
    return void 0;
  }
  return normalized;
}
function matchesWildcardPattern(pattern, stringToMatch) {
  if (!pattern.includes("*")) {
    return pattern === stringToMatch;
  }
  const escapedPattern = pattern.replace(/[.+?^${}()|[\]\\]/g, "\\$&");
  const regexPattern = escapedPattern.replace(/\*/g, ".*");
  const regex = new RegExp(`^${regexPattern}$`);
  return regex.test(stringToMatch);
}
function matchesEndpointHostnamePattern(patternHostname, requestHostname) {
  return !patternHostname.includes("*") && normalizePatternValue2(patternHostname) === normalizePatternValue2(requestHostname);
}
function normalizeEndpointPathname(pathname) {
  if (pathname.endsWith("/") && pathname.length > 1) {
    return pathname.slice(0, -1);
  }
  return pathname;
}
function matchesEndpointPathnamePattern(patternPathname, requestPathname) {
  return matchesWildcardPattern(patternPathname, requestPathname) || matchesWildcardPattern(normalizeEndpointPathname(patternPathname), normalizeEndpointPathname(requestPathname));
}
function matchesEndpointSearchPattern(patternSearch, requestSearch, options2) {
  if (patternSearch === "") {
    return options2.allowRequestQueryWhenPatternOmitsQuery || requestSearch === "";
  }
  return matchesWildcardPattern(patternSearch, requestSearch);
}
function getOriginWideUrlPattern(pattern) {
  try {
    const parsed = new URL(pattern);
    if (parsed.username !== "" || parsed.password !== "" || parsed.pathname !== "/" || parsed.search !== "" || parsed.hash !== "") {
      return void 0;
    }
    return `${parsed.protocol}//${parsed.host}/*`;
  } catch {
    return void 0;
  }
}
function matchesEndpointUrlPattern(pattern, requestUrl, options2) {
  const parsedRequestUrl = parseMcpNetworkRequestUrl(requestUrl);
  if (!parsedRequestUrl) {
    return false;
  }
  let parsedPattern;
  try {
    parsedPattern = new URL(pattern);
  } catch {
    return false;
  }
  if (parsedPattern.username !== "" || parsedPattern.password !== "" || parsedRequestUrl.username !== "" || parsedRequestUrl.password !== "" || parsedPattern.protocol !== parsedRequestUrl.protocol || parsedPattern.port !== parsedRequestUrl.port) {
    return false;
  }
  if (!matchesEndpointHostnamePattern(parsedPattern.hostname, parsedRequestUrl.hostname)) {
    return false;
  }
  return matchesEndpointPathnamePattern(parsedPattern.pathname, parsedRequestUrl.pathname) && matchesEndpointSearchPattern(parsedPattern.search, parsedRequestUrl.search, options2);
}
function matchesMcpEndpointUrlPattern(pattern, requestUrl) {
  return matchesEndpointUrlPattern(pattern, requestUrl, {
    allowRequestQueryWhenPatternOmitsQuery: true
  });
}
function hasUnclosedIpv6Bracket(input) {
  const openIndex = input.indexOf("[");
  if (openIndex === -1) {
    return false;
  }
  return input.indexOf("]", openIndex) === -1;
}
function parseMcpNetworkRequestUrl(url2) {
  const trimmed = url2.trim();
  if (trimmed.length === 0 || hasEmbeddedWhitespace(trimmed)) {
    return void 0;
  }
  if (hasUnclosedIpv6Bracket(trimmed)) {
    return void 0;
  }
  const parsed = tryParseUrl2(trimmed);
  if (!parsed) {
    return void 0;
  }
  if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
    return void 0;
  }
  if (parsed.username !== "" || parsed.password !== "") {
    return void 0;
  }
  if (parsed.hostname.length === 0) {
    return void 0;
  }
  if (normalizePatternValue2(parsed.hostname).includes(":") && !trimmed.includes("[")) {
    return void 0;
  }
  if (trimmed.includes("[")) {
    const openIndex = trimmed.indexOf("[");
    const closeIndex = trimmed.indexOf("]", openIndex);
    if (closeIndex === -1) {
      return void 0;
    }
    const literal3 = trimmed.slice(openIndex + 1, closeIndex);
    if (normalizePatternValue2(parsed.hostname) !== normalizePatternValue2(literal3)) {
      return void 0;
    }
  }
  return parsed;
}
function matchesAdminServerUrlPattern(pattern, serverUrl) {
  if (matchesWildcardPattern(pattern, serverUrl)) {
    return true;
  }
  let parsedServerUrl;
  if (adminServerUrlParseMemo.has(serverUrl)) {
    parsedServerUrl = adminServerUrlParseMemo.get(serverUrl);
  } else {
    if (adminServerUrlParseMemo.size >= VALUE_MEMO_LIMIT) {
      adminServerUrlParseMemo.clear();
    }
    parsedServerUrl = tryParseUrl2(serverUrl);
    adminServerUrlParseMemo.set(serverUrl, parsedServerUrl);
  }
  if (!parsedServerUrl) {
    return false;
  }
  return matchesDomainPattern2(parsedServerUrl.hostname, pattern);
}
function matchesMcpAllowlistPattern(pattern, url2) {
  const parsedUrl = parseMcpNetworkRequestUrl(url2);
  if (!parsedUrl) {
    return false;
  }
  if (!pattern.includes("://")) {
    return matchesDomainPattern2(normalizePatternValue2(parsedUrl.hostname), pattern);
  }
  if (matchesMcpEndpointUrlPattern(pattern, url2)) {
    return true;
  }
  const originWidePattern = getOriginWideUrlPattern(pattern);
  return originWidePattern !== void 0 && matchesMcpEndpointUrlPattern(originWidePattern, url2);
}
function normalizeAllowlist(entries) {
  return (entries ?? []).flatMap(entry => {
    const normalized = normalizeMcpNetworkAllowlistPattern(entry);
    return normalized === void 0 ? [] : [normalized];
  });
}
function normalizePatternValue2(value) {
  const normalized = value.trim().toLowerCase();
  if (normalized.startsWith("[") && normalized.endsWith("]")) {
    return normalized.slice(1, -1);
  }
  return normalized;
}
function tryParseUrl2(url2) {
  const trimmed = url2.trim();
  if (trimmed.length === 0) {
    return void 0;
  }
  const urlToParse = trimmed.includes("://") ? trimmed : `https://${trimmed}`;
  try {
    return new URL(urlToParse);
  } catch {
    return void 0;
  }
}
function getEffectiveMcpNetworkAllowlist(config2) {
  return normalizeAllowlist(config2.mcpNetworkAllowlist);
}
function checkMcpNetworkUrl(url2, config2) {
  if (config2.enabled !== true) {
    return {
      allowed: true
    };
  }
  if (config2.mcpNetworkMode === "no_sandbox") {
    return {
      allowed: true
    };
  }
  if (!parseMcpNetworkRequestUrl(url2)) {
    return {
      allowed: false,
      message: config2.blockMessage ?? MCP_NETWORK_CONTROLS_BLOCK_MESSAGE
    };
  }
  const allowlist = getEffectiveMcpNetworkAllowlist(config2);
  if (allowlist.length > 0 && allowlist.some(pattern => matchesMcpAllowlistPattern(pattern, url2))) {
    return {
      allowed: true
    };
  }
  return {
    allowed: false,
    message: config2.blockMessage ?? MCP_NETWORK_CONTROLS_BLOCK_MESSAGE
  };
}
function parseMcpNetworkMode(value) {
  return value === "allow_all" || value === "allowlist" || value === "deny_all" || value === "no_sandbox" ? value : void 0;
}
function getConfiguredMcpAllowlistField(value) {
  const trimmedValue = value?.trim();
  return trimmedValue && trimmedValue.length > 0 ? trimmedValue : void 0;
}
function hasDenylistPathOrQueryWildcard(rawValue) {
  const schemeIndex = rawValue.indexOf("://");
  if (schemeIndex === -1) {
    return false;
  }
  const afterScheme = rawValue.slice(schemeIndex + "://".length);
  const slashIndex = afterScheme.indexOf("/");
  if (slashIndex === -1) {
    return afterScheme.includes("?");
  }
  return afterScheme.slice(slashIndex).includes("*");
}
function normalizeMcpNetworkDenylistPattern(serverUrl) {
  const rawValue = serverUrl.trim();
  if (rawValue.length === 0) {
    return void 0;
  }
  if (hasDenylistPathOrQueryWildcard(rawValue)) {
    const schemeIndex2 = rawValue.indexOf("://");
    if (schemeIndex2 !== -1) {
      const authority2 = rawValue.slice(schemeIndex2 + "://".length).split(/[/?#]/, 1)[0];
      if (authority2?.includes("*")) {
        const hostPattern2 = authority2.replace(/:\d+$/, "");
        const normalizedHost2 = normalizeMcpNetworkAllowlistPattern(hostPattern2);
        if (normalizedHost2 !== void 0) {
          return normalizedHost2;
        }
      }
    }
    return void 0;
  }
  if (!rawValue.includes("://") && rawValue.includes("*") && rawValue !== "*" && !rawValue.startsWith("*.")) {
    return void 0;
  }
  const normalized = normalizeMcpNetworkAllowlistPattern(serverUrl);
  if (normalized !== void 0) {
    return normalized;
  }
  const schemeIndex = serverUrl.indexOf("://");
  if (schemeIndex === -1) {
    return void 0;
  }
  const protocol = serverUrl.slice(0, schemeIndex).toLowerCase();
  if (protocol !== "http" && protocol !== "https") {
    return void 0;
  }
  const authority = serverUrl.slice(schemeIndex + "://".length).split(/[/?#]/, 1)[0];
  if (authority === void 0 || authority.includes("@")) {
    return void 0;
  }
  const hostPattern = authority.replace(/:\d+$/, "");
  const normalizedHost = normalizeMcpNetworkAllowlistPattern(hostPattern);
  if (normalizedHost !== void 0) {
    return normalizedHost;
  }
  try {
    return normalizeMcpNetworkAllowlistPattern(new URL(serverUrl).hostname);
  } catch {
    return void 0;
  }
}
function resolveMcpNetworkDenylistForUserExtensionServers(allowedMcpConfiguration) {
  if (allowedMcpConfiguration?.allowUserOverrideMcpServers !== true) {
    return void 0;
  }
  const denylist = (allowedMcpConfiguration.deniedMcpServers ?? []).flatMap(serverEntry => {
    const serverUrl = getConfiguredMcpAllowlistField(serverEntry.serverUrl);
    const normalized = serverUrl === void 0 ? void 0 : normalizeMcpNetworkDenylistPattern(serverUrl);
    return normalized === void 0 ? [] : [normalized];
  });
  return denylist.length > 0 ? denylist : void 0;
}
function normalizeBuiltinServerIdentifier(value) {
  return getConfiguredMcpAllowlistField(value)?.toLowerCase();
}