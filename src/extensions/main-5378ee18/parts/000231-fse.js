function fse(e, t, r) {
        let n = t,
          o = t ? t.next : e.head,
          s = new vse(r, n, o, e);
        return void 0 === s.next && (e.tail = s), void 0 === s.prev && (e.head = s), e.length++, s;
      }
      function gse(e, t) {
        e.tail = new vse(t, e.tail, void 0, e), e.head || (e.head = e.tail), e.length++;
      }
      function yse(e, t) {
        e.head = new vse(t, void 0, e.head, e), e.tail || (e.tail = e.head), e.length++;
      }