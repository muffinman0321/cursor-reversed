function Q2_(e, t) {
  const n = `${e}|`;
  return t.some(i => i.startsWith(n));
}
function fsr(e, t, n) {
  const i = t?.[e];
  return i != null && typeof i == "object" ? {
    reads: GNo(i.reads),
    writes: GNo(i.writes)
  } : Q2_(e, n) ? {
    reads: "custom",
    writes: "custom"
  } : {
    reads: "all",
    writes: "all"
  };
}
function E8h(e, t, n) {
  try {
    const i = e,
      r = i._durableSnapshots?.get(t.identifier)?.tools?.find(s => s.name === n)?.annotations;
    if (r !== void 0) return r;
    if (typeof i.toolsCache == "function") return i.toolsCache()[t.identifier]?.find(s => s.name === n)?.annotations;
  } catch (i) {
    VZ("[MCPService] lookupToolAnnotations failed to read snapshot/cache accessors:", i);
  }
}
function jNo(e) {
  const t = e?.trim();
  return t && t.length > 0 ? t : void 0;
}
function v4n(e, t) {
  const n = C8h(e),
    i = e.url;
  return t.find(r => {
    const s = jNo(r.command),
      o = jNo(r.serverUrl);
    if (!(s !== void 0) && !(o !== void 0)) return !1;
    const l = s === void 0 || n !== void 0 && w8h(s, n),
      u = o === void 0 || i !== void 0 && Z2_(o, i);
    return l && u;
  });
}
function J2_(e, t, n) {
  if (n?.useCorePolicy === !0) return !g2_({
    command: C8h(e),
    url: e.url
  }, t);
  if (t.disableAll === !0) return !0;
  const i = t.allowedMcpServers ?? [];
  return i.length === 0 || t.allowUserOverrideMcpServers === !0 ? !1 : v4n(e, i) === void 0;
}
function eO_(e, t) {
  return v4n(e, t);
}
function tO_(e, t) {
  if (e !== void 0) return [...(e.networkAllowlist ?? []), ...(jNo(e.serverUrl) !== void 0 && t.url !== void 0 ? [t.url] : [])];
}
function nO_(e) {
  return e ? e.connected === !0 || e.statusType === "connected" || e.statusType === "degraded" ? !0 : e.success === !0 && e.connected === void 0 && e.statusType === void 0 : !1;
}