function fl0(t, e) {
  const n = `${t}|`;
  return e.some(i => i.startsWith(n));
}
function vps(t, e, n) {
  const i = e?.[t];
  return i != null && typeof i == "object" ? {
    reads: zyl(i.reads),
    writes: zyl(i.writes)
  } : fl0(t, n) ? {
    reads: "custom",
    writes: "custom"
  } : {
    reads: "all",
    writes: "all"
  };
}
function Q6f(t, e, n) {
  try {
    const i = t,
      r = i._durableSnapshots?.get(e.identifier)?.tools?.find(s => s.name === n)?.annotations;
    if (r !== void 0) return r;
    if (typeof i.toolsCache == "function") return i.toolsCache()[e.identifier]?.find(s => s.name === n)?.annotations;
  } catch (i) {
    Cle("[MCPService] lookupToolAnnotations failed to read snapshot/cache accessors:", i);
  }
}
function Vyl(t) {
  const e = t?.trim();
  return e && e.length > 0 ? e : void 0;
}
function m2i(t, e) {
  const n = Y6f(t),
    i = t.url;
  return e.find(r => {
    const s = Vyl(r.command),
      o = Vyl(r.serverUrl);
    if (!(s !== void 0) && !(o !== void 0)) return !1;
    const c = s === void 0 || n !== void 0 && K6f(s, n),
      u = o === void 0 || i !== void 0 && ml0(o, i);
    return c && u;
  });
}
function gl0(t, e, n) {
  if (n?.useCorePolicy === !0) return !Ma0({
    command: Y6f(t),
    url: t.url
  }, e);
  if (e.disableAll === !0) return !0;
  const i = e.allowedMcpServers ?? [];
  return i.length === 0 || e.allowUserOverrideMcpServers === !0 ? !1 : m2i(t, i) === void 0;
}
function vl0(t, e) {
  return m2i(t, e);
}
function _l0(t, e) {
  if (t !== void 0) return [...(t.networkAllowlist ?? []), ...(Vyl(t.serverUrl) !== void 0 && e.url !== void 0 ? [e.url] : [])];
}
function bl0(t) {
  return t ? t.connected === !0 || t.statusType === "connected" || t.statusType === "degraded" ? !0 : t.success === !0 && t.connected === void 0 && t.statusType === void 0 : !1;
}