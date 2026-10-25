function S_(e) {
  return Object.isFrozen(e) ? e : zVe(e);
}
function Ko(e, t) {
  const {
      added: n,
      removed: r,
      updated: s
    } = l4e(t?.rawConfiguration, e?.rawConfiguration),
    i = [],
    a = e?.getAllOverrideIdentifiers() || [],
    o = t?.getAllOverrideIdentifiers() || [];
  if (t) {
    const l = o.filter(d => !a.includes(d));
    for (const d of l) i.push([d, t.getKeysForOverrideIdentifier(d)]);
  }
  if (e) {
    const l = a.filter(d => !o.includes(d));
    for (const d of l) i.push([d, e.getKeysForOverrideIdentifier(d)]);
  }
  if (t && e) {
    for (const l of a) if (o.includes(l)) {
      const d = l4e({
        contents: e.getOverrideValue(void 0, l) || {},
        keys: e.getKeysForOverrideIdentifier(l)
      }, {
        contents: t.getOverrideValue(void 0, l) || {},
        keys: t.getKeysForOverrideIdentifier(l)
      });
      i.push([l, [...d.added, ...d.removed, ...d.updated]]);
    }
  }
  return {
    added: n,
    removed: r,
    updated: s,
    overrides: i
  };
}
function l4e(e, t) {
  const n = e ? t ? e.keys.filter(i => t.keys.indexOf(i) === -1) : [...e.keys] : [],
    r = t ? e ? t.keys.filter(i => e.keys.indexOf(i) === -1) : [...t.keys] : [],
    s = [];
  if (e && t) {
    for (const i of t.keys) if (e.keys.indexOf(i) !== -1) {
      const a = kT(t.contents, i),
        o = kT(e.contents, i);
      $s(a, o) || s.push(i);
    }
  }
  return {
    added: n,
    removed: r,
    updated: s
  };
}