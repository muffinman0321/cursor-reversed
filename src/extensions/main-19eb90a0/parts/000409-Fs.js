function Fs(e, t, r) {
        let n = t,
          s = t ? t.next : e.head,
          o = new js(r, n, s, e);
        return void 0 === o.next && (e.tail = o), void 0 === o.prev && (e.head = o), e.length++, o;
      }
      function $s(e, t) {
        e.tail = new js(t, e.tail, void 0, e), e.head || (e.head = e.tail), e.length++;
      }
      function Ls(e, t) {
        e.head = new js(t, void 0, e.head, e), e.tail || (e.tail = e.head), e.length++;
      }