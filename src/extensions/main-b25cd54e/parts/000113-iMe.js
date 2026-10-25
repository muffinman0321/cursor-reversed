function iMe(e, a, n) {
    let s = a,
      o = a ? a.next : e.head,
      r = new dMe(n, s, o, e);
    return void 0 === r.next && (e.tail = r), void 0 === r.prev && (e.head = r), e.length++, r;
  }
  function mMe(e, a) {
    e.tail = new dMe(a, e.tail, void 0, e), e.head || (e.head = e.tail), e.length++;
  }
  function lMe(e, a) {
    e.head = new dMe(a, void 0, e.head, e), e.tail || (e.tail = e.head), e.length++;
  }