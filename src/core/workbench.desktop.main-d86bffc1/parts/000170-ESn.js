function ESn(e, t) {
  return e.classList.contains(t) ? !0 : e.classList.contains("monaco-list") || !e.parentElement ? !1 : ESn(e.parentElement, t);
}
function N5t(e) {
  return ESn(e, "monaco-editor");
}
function rzg(e) {
  return ESn(e, "monaco-custom-toggle");
}
function szg(e) {
  return ESn(e, "action-item");
}
function ISn(e) {
  return ESn(e, "monaco-tree-sticky-row");
}
function xSn(e) {
  return e.classList.contains("monaco-tree-sticky-container");
}
function wel(e) {
  return e.tagName === "A" && e.classList.contains("monaco-button") || e.tagName === "DIV" && e.classList.contains("monaco-button-dropdown") ? !0 : e.classList.contains("monaco-list") || !e.parentElement ? !1 : wel(e.parentElement);
}
function Cel(e) {
  return Di ? e.browserEvent.metaKey : e.browserEvent.ctrlKey;
}
function Tel(e) {
  return e.browserEvent.shiftKey;
}
function ozg(e) {
  return k6(e) && e.button === 2;
}
function azg(e, t) {
  const n = e.indexOf(t);
  if (n === -1) return [];
  const i = [];
  let r = n - 1;
  for (; r >= 0 && e[r] === t - (n - r);) i.push(e[r--]);
  for (i.reverse(), r = n; r < e.length && e[r] === t + (r - n);) i.push(e[r++]);
  return i;
}
function ads(e, t) {
  const n = [];
  let i = 0,
    r = 0;
  for (; i < e.length || r < t.length;) if (i >= e.length) n.push(t[r++]);else if (r >= t.length) n.push(e[i++]);else if (e[i] === t[r]) {
    n.push(e[i]), i++, r++;
    continue;
  } else e[i] < t[r] ? n.push(e[i++]) : n.push(t[r++]);
  return n;
}
function czg(e, t) {
  const n = [];
  let i = 0,
    r = 0;
  for (; i < e.length || r < t.length;) if (i >= e.length) n.push(t[r++]);else if (r >= t.length) n.push(e[i++]);else if (e[i] === t[r]) {
    i++, r++;
    continue;
  } else e[i] < t[r] ? n.push(e[i++]) : r++;
  return n;
}