function fci(t, e) {
  return t.classList.contains(e) ? !0 : t.classList.contains("monaco-list") || !t.parentElement ? !1 : fci(t.parentElement, e);
}
function gci(t) {
  return fci(t, "monaco-editor");
}
function dg1(t) {
  return fci(t, "monaco-custom-toggle");
}
function hg1(t) {
  return fci(t, "action-item");
}
function vci(t) {
  return fci(t, "monaco-tree-sticky-row");
}
function _ci(t) {
  return t.classList.contains("monaco-tree-sticky-container");
}
function Mch(t) {
  return t.tagName === "A" && t.classList.contains("monaco-button") || t.tagName === "DIV" && t.classList.contains("monaco-button-dropdown") ? !0 : t.classList.contains("monaco-list") || !t.parentElement ? !1 : Mch(t.parentElement);
}
function Dch(t) {
  return vr ? t.browserEvent.metaKey : t.browserEvent.ctrlKey;
}
function Nch(t) {
  return t.browserEvent.shiftKey;
}
function pg1(t) {
  return Wte(t) && t.button === 2;
}
function mg1(t, e) {
  const n = t.indexOf(e);
  if (n === -1) return [];
  const i = [];
  let r = n - 1;
  for (; r >= 0 && t[r] === e - (n - r);) i.push(t[r--]);
  for (i.reverse(), r = n; r < t.length && t[r] === e + (r - n);) i.push(t[r++]);
  return i;
}
function RJo(t, e) {
  const n = [];
  let i = 0,
    r = 0;
  for (; i < t.length || r < e.length;) if (i >= t.length) n.push(e[r++]);else if (r >= e.length) n.push(t[i++]);else if (t[i] === e[r]) {
    n.push(t[i]), i++, r++;
    continue;
  } else t[i] < e[r] ? n.push(t[i++]) : n.push(e[r++]);
  return n;
}
function fg1(t, e) {
  const n = [];
  let i = 0,
    r = 0;
  for (; i < t.length || r < e.length;) if (i >= t.length) n.push(e[r++]);else if (r >= e.length) n.push(t[i++]);else if (t[i] === e[r]) {
    i++, r++;
    continue;
  } else t[i] < e[r] ? n.push(t[i++]) : r++;
  return n;
}