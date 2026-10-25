var Pn,
  Ut,
  U,
  em,
  hl,
  tm,
  nm,
  ve,
  V,
  zi,
  Di,
  Qm,
  Zm,
  Km,
  eg,
  yl,
  tg,
  cu,
  fu,
  fg,
  dg,
  Bn,
  Xe,
  Tg,
  Ag,
  qg,
  Re,
  Hg,
  Wg,
  _n,
  Ol,
  yb,
  xb,
  wb,
  kb,
  Sb,
  Eb,
  Tb,
  _u,
  $l,
  qt,
  W,
  Fu,
  de,
  Du,
  jb,
  Fb,
  Bu = re(() => {
    Pn = class e {
      constructor(t, n, r) {
        r == null && typeof t == "string" && (r = t.length), this.string = t, this.pos = this.start = n || 0, this.end = r || 0;
      }
      eof() {
        return this.pos >= this.end;
      }
      limit(t, n) {
        return new e(this.string, t, n);
      }
      peek() {
        return this.string.charCodeAt(this.pos);
      }
      next() {
        if (this.pos < this.string.length) return this.string.charCodeAt(this.pos++);
      }
      eat(t) {
        let n = this.peek(),
          r = typeof t == "function" ? t(n) : n === t;
        return r && this.next(), r;
      }
      eatWhile(t) {
        let n = this.pos;
        for (; !this.eof() && this.eat(t););
        return this.pos !== n;
      }
      backUp(t) {
        this.pos -= t || 1;
      }
      current() {
        return this.substring(this.start, this.pos);
      }
      substring(t, n) {
        return this.string.slice(t, n);
      }
      error(t, n = this.pos) {
        return new Ut(`${t} at ${n + 1}`, n, this.string);
      }
    }, Ut = class extends Error {
      constructor(t, n, r) {
        super(t), this.pos = n, this.string = r;
      }
    };
    (function (e) {
      e[e.CurlyBracketOpen = 123] = "CurlyBracketOpen", e[e.CurlyBracketClose = 125] = "CurlyBracketClose", e[e.Escape = 92] = "Escape", e[e.Equals = 61] = "Equals", e[e.SquareBracketOpen = 91] = "SquareBracketOpen", e[e.SquareBracketClose = 93] = "SquareBracketClose", e[e.Asterisk = 42] = "Asterisk", e[e.Hash = 35] = "Hash", e[e.Dollar = 36] = "Dollar", e[e.Dash = 45] = "Dash", e[e.Dot = 46] = "Dot", e[e.Slash = 47] = "Slash", e[e.Colon = 58] = "Colon", e[e.Excl = 33] = "Excl", e[e.At = 64] = "At", e[e.Underscore = 95] = "Underscore", e[e.RoundBracketOpen = 40] = "RoundBracketOpen", e[e.RoundBracketClose = 41] = "RoundBracketClose", e[e.Sibling = 43] = "Sibling", e[e.Child = 62] = "Child", e[e.Climb = 94] = "Climb", e[e.SingleQuote = 39] = "SingleQuote", e[e.DoubleQuote = 34] = "DoubleQuote";
    })(U || (U = {}));
    em = {
      child: ">",
      class: ".",
      climb: "^",
      id: "#",
      equal: "=",
      close: "/",
      sibling: "+"
    }, hl = {
      Literal(e) {
        return e.value;
      },
      Quote(e) {
        return e.single ? "'" : '"';
      },
      Bracket(e) {
        return e.context === "attribute" ? e.open ? "[" : "]" : e.context === "expression" ? e.open ? "{" : "}" : e.open ? "(" : "}";
      },
      Operator(e) {
        return em[e.operator];
      },
      Field(e, t) {
        return e.index != null ? e.name ? `\${${e.index}:${e.name}}` : `\${${e.index}` : e.name ? t.getVariable(e.name) : "";
      },
      RepeaterPlaceholder(e, t) {
        let n;
        for (let r = t.repeaters.length - 1; r >= 0; r--) if (t.repeaters[r].implicit) {
          n = t.repeaters[r];
          break;
        }
        return t.inserted = !0, t.getText(n && n.value);
      },
      RepeaterNumber(e, t) {
        let n = 1,
          r = t.repeaters.length - 1,
          i = t.repeaters[r];
        if (i && (n = e.reverse ? e.base + i.count - i.value - 1 : e.base + i.value, e.parent)) {
          let s = Math.max(0, r - e.parent);
          if (s !== r) {
            let a = t.repeaters[s];
            n += i.count * a.value;
          }
        }
        let o = String(n);
        for (; o.length < e.size;) o = "0" + o;
        return o;
      },
      WhiteSpace(e) {
        return e.value;
      }
    };
    tm = /^((https?:|ftp:|file:)?\/\/|(www|ftp)\.)[^ ]*$/, nm = /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,5}$/;
    (function (e) {
      e.Sibling = "+", e.Important = "!", e.ArgumentDelimiter = ",", e.ValueDelimiter = "-", e.PropertyDelimiter = ":";
    })(ve || (ve = {}));
    (function (e) {
      e[e.Hash = 35] = "Hash", e[e.Dollar = 36] = "Dollar", e[e.Dash = 45] = "Dash", e[e.Dot = 46] = "Dot", e[e.Colon = 58] = "Colon", e[e.Comma = 44] = "Comma", e[e.Excl = 33] = "Excl", e[e.At = 64] = "At", e[e.Percent = 37] = "Percent", e[e.Underscore = 95] = "Underscore", e[e.RoundBracketOpen = 40] = "RoundBracketOpen", e[e.RoundBracketClose = 41] = "RoundBracketClose", e[e.CurlyBracketOpen = 123] = "CurlyBracketOpen", e[e.CurlyBracketClose = 125] = "CurlyBracketClose", e[e.Sibling = 43] = "Sibling", e[e.SingleQuote = 39] = "SingleQuote", e[e.DoubleQuote = 34] = "DoubleQuote", e[e.Transparent = 116] = "Transparent", e[e.Slash = 47] = "Slash";
    })(V || (V = {}));
    zi = "{", Di = "}";
    Qm = {
      p: "span",
      ul: "li",
      ol: "li",
      table: "tr",
      tr: "td",
      tbody: "tr",
      thead: "tr",
      tfoot: "tr",
      colgroup: "col",
      select: "option",
      optgroup: "option",
      audio: "source",
      video: "source",
      object: "param",
      map: "area"
    };
    Zm = {
      common: ["lorem", "ipsum", "dolor", "sit", "amet", "consectetur", "adipisicing", "elit"],
      words: ["exercitationem", "perferendis", "perspiciatis", "laborum", "eveniet", "sunt", "iure", "nam", "nobis", "eum", "cum", "officiis", "excepturi", "odio", "consectetur", "quasi", "aut", "quisquam", "vel", "eligendi", "itaque", "non", "odit", "tempore", "quaerat", "dignissimos", "facilis", "neque", "nihil", "expedita", "vitae", "vero", "ipsum", "nisi", "animi", "cumque", "pariatur", "velit", "modi", "natus", "iusto", "eaque", "sequi", "illo", "sed", "ex", "et", "voluptatibus", "tempora", "veritatis", "ratione", "assumenda", "incidunt", "nostrum", "placeat", "aliquid", "fuga", "provident", "praesentium", "rem", "necessitatibus", "suscipit", "adipisci", "quidem", "possimus", "voluptas", "debitis", "sint", "accusantium", "unde", "sapiente", "voluptate", "qui", "aspernatur", "laudantium", "soluta", "amet", "quo", "aliquam", "saepe", "culpa", "libero", "ipsa", "dicta", "reiciendis", "nesciunt", "doloribus", "autem", "impedit", "minima", "maiores", "repudiandae", "ipsam", "obcaecati", "ullam", "enim", "totam", "delectus", "ducimus", "quis", "voluptates", "dolores", "molestiae", "harum", "dolorem", "quia", "voluptatem", "molestias", "magni", "distinctio", "omnis", "illum", "dolorum", "voluptatum", "ea", "quas", "quam", "corporis", "quae", "blanditiis", "atque", "deserunt", "laboriosam", "earum", "consequuntur", "hic", "cupiditate", "quibusdam", "accusamus", "ut", "rerum", "error", "minus", "eius", "ab", "ad", "nemo", "fugit", "officia", "at", "in", "id", "quos", "reprehenderit", "numquam", "iste", "fugiat", "sit", "inventore", "beatae", "repellendus", "magnam", "recusandae", "quod", "explicabo", "doloremque", "aperiam", "consequatur", "asperiores", "commodi", "optio", "dolor", "labore", "temporibus", "repellat", "veniam", "architecto", "est", "esse", "mollitia", "nulla", "a", "similique", "eos", "alias", "dolore", "tenetur", "deleniti", "porro", "facere", "maxime", "corrupti"]
    }, Km = {
      common: ["\u0434\u0430\u043B\u0435\u043A\u043E-\u0434\u0430\u043B\u0435\u043A\u043E", "\u0437\u0430", "\u0441\u043B\u043E\u0432\u0435\u0441\u043D\u044B\u043C\u0438", "\u0433\u043E\u0440\u0430\u043C\u0438", "\u0432 \u0441\u0442\u0440\u0430\u043D\u0435", "\u0433\u043B\u0430\u0441\u043D\u044B\u0445", "\u0438 \u0441\u043E\u0433\u043B\u0430\u0441\u043D\u044B\u0445", "\u0436\u0438\u0432\u0443\u0442", "\u0440\u044B\u0431\u043D\u044B\u0435", "\u0442\u0435\u043A\u0441\u0442\u044B"],
      words: ["\u0432\u0434\u0430\u043B\u0438", "\u043E\u0442 \u0432\u0441\u0435\u0445", "\u043E\u043D\u0438", "\u0431\u0443\u043A\u0432\u0435\u043D\u043D\u044B\u0445", "\u0434\u043E\u043C\u0430\u0445", "\u043D\u0430 \u0431\u0435\u0440\u0435\u0433\u0443", "\u0441\u0435\u043C\u0430\u043D\u0442\u0438\u043A\u0430", "\u0431\u043E\u043B\u044C\u0448\u043E\u0433\u043E", "\u044F\u0437\u044B\u043A\u043E\u0432\u043E\u0433\u043E", "\u043E\u043A\u0435\u0430\u043D\u0430", "\u043C\u0430\u043B\u0435\u043D\u044C\u043A\u0438\u0439", "\u0440\u0443\u0447\u0435\u0435\u043A", "\u0434\u0430\u043B\u044C", "\u0436\u0443\u0440\u0447\u0438\u0442", "\u043F\u043E \u0432\u0441\u0435\u0439", "\u043E\u0431\u0435\u0441\u043F\u0435\u0447\u0438\u0432\u0430\u0435\u0442", "\u0435\u0435", "\u0432\u0441\u0435\u043C\u0438", "\u043D\u0435\u043E\u0431\u0445\u043E\u0434\u0438\u043C\u044B\u043C\u0438", "\u043F\u0440\u0430\u0432\u0438\u043B\u0430\u043C\u0438", "\u044D\u0442\u0430", "\u043F\u0430\u0440\u0430\u0434\u0438\u0433\u043C\u0430\u0442\u0438\u0447\u0435\u0441\u043A\u0430\u044F", "\u0441\u0442\u0440\u0430\u043D\u0430", "\u043A\u043E\u0442\u043E\u0440\u043E\u0439", "\u0436\u0430\u0440\u0435\u043D\u043D\u044B\u0435", "\u043F\u0440\u0435\u0434\u043B\u043E\u0436\u0435\u043D\u0438\u044F", "\u0437\u0430\u043B\u0435\u0442\u0430\u044E\u0442", "\u043F\u0440\u044F\u043C\u043E", "\u0440\u043E\u0442", "\u0434\u0430\u0436\u0435", "\u0432\u0441\u0435\u043C\u043E\u0433\u0443\u0449\u0430\u044F", "\u043F\u0443\u043D\u043A\u0442\u0443\u0430\u0446\u0438\u044F", "\u043D\u0435", "\u0438\u043C\u0435\u0435\u0442", "\u0432\u043B\u0430\u0441\u0442\u0438", "\u043D\u0430\u0434", "\u0440\u044B\u0431\u043D\u044B\u043C\u0438", "\u0442\u0435\u043A\u0441\u0442\u0430\u043C\u0438", "\u0432\u0435\u0434\u0443\u0449\u0438\u043C\u0438", "\u0431\u0435\u0437\u043E\u0440\u0444\u043E\u0433\u0440\u0430\u0444\u0438\u0447\u043D\u044B\u0439", "\u043E\u0431\u0440\u0430\u0437", "\u0436\u0438\u0437\u043D\u0438", "\u043E\u0434\u043D\u0430\u0436\u0434\u044B", "\u043E\u0434\u043D\u0430", "\u043C\u0430\u043B\u0435\u043D\u044C\u043A\u0430\u044F", "\u0441\u0442\u0440\u043E\u0447\u043A\u0430", "\u0440\u044B\u0431\u043D\u043E\u0433\u043E", "\u0442\u0435\u043A\u0441\u0442\u0430", "\u0438\u043C\u0435\u043D\u0438", "lorem", "ipsum", "\u0440\u0435\u0448\u0438\u043B\u0430", "\u0432\u044B\u0439\u0442\u0438", "\u0431\u043E\u043B\u044C\u0448\u043E\u0439", "\u043C\u0438\u0440", "\u0433\u0440\u0430\u043C\u043C\u0430\u0442\u0438\u043A\u0438", "\u0432\u0435\u043B\u0438\u043A\u0438\u0439", "\u043E\u043A\u0441\u043C\u043E\u043A\u0441", "\u043F\u0440\u0435\u0434\u0443\u043F\u0440\u0435\u0436\u0434\u0430\u043B", "\u043E", "\u0437\u043B\u044B\u0445", "\u0437\u0430\u043F\u044F\u0442\u044B\u0445", "\u0434\u0438\u043A\u0438\u0445", "\u0437\u043D\u0430\u043A\u0430\u0445", "\u0432\u043E\u043F\u0440\u043E\u0441\u0430", "\u043A\u043E\u0432\u0430\u0440\u043D\u044B\u0445", "\u0442\u043E\u0447\u043A\u0430\u0445", "\u0437\u0430\u043F\u044F\u0442\u043E\u0439", "\u043D\u043E", "\u0442\u0435\u043A\u0441\u0442", "\u0434\u0430\u043B", "\u0441\u0431\u0438\u0442\u044C", "\u0441\u0435\u0431\u044F", "\u0442\u043E\u043B\u043A\u0443", "\u043E\u043D", "\u0441\u043E\u0431\u0440\u0430\u043B", "\u0441\u0435\u043C\u044C", "\u0441\u0432\u043E\u0438\u0445", "\u0437\u0430\u0433\u043B\u0430\u0432\u043D\u044B\u0445", "\u0431\u0443\u043A\u0432", "\u043F\u043E\u0434\u043F\u043E\u044F\u0441\u0430\u043B", "\u0438\u043D\u0438\u0446\u0438\u0430\u043B", "\u0437\u0430", "\u043F\u043E\u044F\u0441", "\u043F\u0443\u0441\u0442\u0438\u043B\u0441\u044F", "\u0434\u043E\u0440\u043E\u0433\u0443", "\u0432\u0437\u043E\u0431\u0440\u0430\u0432\u0448\u0438\u0441\u044C", "\u043F\u0435\u0440\u0432\u0443\u044E", "\u0432\u0435\u0440\u0448\u0438\u043D\u0443", "\u043A\u0443\u0440\u0441\u0438\u0432\u043D\u044B\u0445", "\u0433\u043E\u0440", "\u0431\u0440\u043E\u0441\u0438\u043B", "\u043F\u043E\u0441\u043B\u0435\u0434\u043D\u0438\u0439", "\u0432\u0437\u0433\u043B\u044F\u0434", "\u043D\u0430\u0437\u0430\u0434", "\u0441\u0438\u043B\u0443\u044D\u0442", "\u0441\u0432\u043E\u0435\u0433\u043E", "\u0440\u043E\u0434\u043D\u043E\u0433\u043E", "\u0433\u043E\u0440\u043E\u0434\u0430", "\u0431\u0443\u043A\u0432\u043E\u0433\u0440\u0430\u0434", "\u0437\u0430\u0433\u043E\u043B\u043E\u0432\u043E\u043A", "\u0434\u0435\u0440\u0435\u0432\u043D\u0438", "\u0430\u043B\u0444\u0430\u0432\u0438\u0442", "\u043F\u043E\u0434\u0437\u0430\u0433\u043E\u043B\u043E\u0432\u043E\u043A", "\u0441\u0432\u043E\u0435\u0433\u043E", "\u043F\u0435\u0440\u0435\u0443\u043B\u043A\u0430", "\u0433\u0440\u0443\u0441\u0442\u043D\u044B\u0439", "\u0440\u0435\u0442\u043E\u0440\u0438\u0447\u0435\u0441\u043A\u0438\u0439", "\u0432\u043E\u043F\u0440\u043E\u0441", "\u0441\u043A\u0430\u0442\u0438\u043B\u0441\u044F", "\u0435\u0433\u043E", "\u0449\u0435\u043A\u0435", "\u043F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u043B", "\u0441\u0432\u043E\u0439", "\u043F\u0443\u0442\u044C", "\u0434\u043E\u0440\u043E\u0433\u0435", "\u0432\u0441\u0442\u0440\u0435\u0442\u0438\u043B", "\u0440\u0443\u043A\u043E\u043F\u0438\u0441\u044C", "\u043E\u043D\u0430", "\u043F\u0440\u0435\u0434\u0443\u043F\u0440\u0435\u0434\u0438\u043B\u0430", "\u043C\u043E\u0435\u0439", "\u0432\u0441\u0435", "\u043F\u0435\u0440\u0435\u043F\u0438\u0441\u044B\u0432\u0430\u0435\u0442\u0441\u044F", "\u043D\u0435\u0441\u043A\u043E\u043B\u044C\u043A\u043E", "\u0440\u0430\u0437", "\u0435\u0434\u0438\u043D\u0441\u0442\u0432\u0435\u043D\u043D\u043E\u0435", "\u0447\u0442\u043E", "\u043C\u0435\u043D\u044F", "\u043E\u0441\u0442\u0430\u043B\u043E\u0441\u044C", "\u044D\u0442\u043E", "\u043F\u0440\u0438\u0441\u0442\u0430\u0432\u043A\u0430", "\u0432\u043E\u0437\u0432\u0440\u0430\u0449\u0430\u0439\u0441\u044F", "\u0442\u044B", "\u043B\u0443\u0447\u0448\u0435", "\u0441\u0432\u043E\u044E", "\u0431\u0435\u0437\u043E\u043F\u0430\u0441\u043D\u0443\u044E", "\u0441\u0442\u0440\u0430\u043D\u0443", "\u043F\u043E\u0441\u043B\u0443\u0448\u0430\u0432\u0448\u0438\u0441\u044C", "\u0440\u0443\u043A\u043E\u043F\u0438\u0441\u0438", "\u043D\u0430\u0448", "\u043F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u043B", "\u0441\u0432\u043E\u0439", "\u043F\u0443\u0442\u044C", "\u0432\u0441\u043A\u043E\u0440\u0435", "\u0435\u043C\u0443", "\u043F\u043E\u0432\u0441\u0442\u0440\u0435\u0447\u0430\u043B\u0441\u044F", "\u043A\u043E\u0432\u0430\u0440\u043D\u044B\u0439", "\u0441\u043E\u0441\u0442\u0430\u0432\u0438\u0442\u0435\u043B\u044C", "\u0440\u0435\u043A\u043B\u0430\u043C\u043D\u044B\u0445", "\u0442\u0435\u043A\u0441\u0442\u043E\u0432", "\u043D\u0430\u043F\u043E\u0438\u0432\u0448\u0438\u0439", "\u044F\u0437\u044B\u043A\u043E\u043C", "\u0440\u0435\u0447\u044C\u044E", "\u0437\u0430\u043C\u0430\u043D\u0438\u0432\u0448\u0438\u0439", "\u0441\u0432\u043E\u0435", "\u0430\u0433\u0435\u043D\u0442\u0441\u0442\u0432\u043E", "\u043A\u043E\u0442\u043E\u0440\u043E\u0435", "\u0438\u0441\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u043B\u043E", "\u0441\u043D\u043E\u0432\u0430", "\u0441\u043D\u043E\u0432\u0430", "\u0441\u0432\u043E\u0438\u0445", "\u043F\u0440\u043E\u0435\u043A\u0442\u0430\u0445", "\u0435\u0441\u043B\u0438", "\u043F\u0435\u0440\u0435\u043F\u0438\u0441\u0430\u043B\u0438", "\u0442\u043E", "\u0436\u0438\u0432\u0435\u0442", "\u0442\u0430\u043C", "\u0434\u043E", "\u0441\u0438\u0445", "\u043F\u043E\u0440"]
    }, eg = {
      common: ["mujer", "uno", "dolor", "m\xE1s", "de", "poder", "mismo", "si"],
      words: ["ejercicio", "preferencia", "perspicacia", "laboral", "pa\xF1o", "suntuoso", "molde", "namibia", "planeador", "mirar", "dem\xE1s", "oficinista", "excepci\xF3n", "odio", "consecuencia", "casi", "auto", "chicharra", "velo", "elixir", "ataque", "no", "odio", "temporal", "cu\xF3rum", "dign\xEDsimo", "facilismo", "letra", "nihilista", "expedici\xF3n", "alma", "alveolar", "aparte", "le\xF3n", "animal", "como", "paria", "belleza", "modo", "natividad", "justo", "ataque", "s\xE9quito", "pillo", "sed", "ex", "y", "voluminoso", "temporalidad", "verdades", "racional", "asunci\xF3n", "incidente", "marejada", "placenta", "amanecer", "fuga", "previsor", "presentaci\xF3n", "lejos", "necesariamente", "sospechoso", "adiposidad", "quind\xEDo", "p\xF3cima", "voluble", "d\xE9bito", "sinti\xF3", "accesorio", "falda", "sapiencia", "volutas", "queso", "permacultura", "laudo", "soluciones", "entero", "pan", "litro", "tonelada", "culpa", "libertario", "mosca", "dictado", "reincidente", "nascimiento", "dolor", "escolar", "impedimento", "m\xEDnima", "mayores", "repugnante", "dulce", "obcecado", "monta\xF1a", "enigma", "total", "delet\xE9reo", "d\xE9cima", "c\xE1bala", "fotograf\xEDa", "dolores", "molesto", "olvido", "paciencia", "resiliencia", "voluntad", "molestias", "magn\xEDfico", "distinci\xF3n", "ovni", "marejada", "cerro", "torre", "y", "abogada", "manantial", "corporal", "agua", "crep\xFAsculo", "ataque", "desierto", "laboriosamente", "angustia", "afortunado", "alma", "encefalograma", "materialidad", "cosas", "o", "renuncia", "error", "menos", "conejo", "abad\xEDa", "analfabeto", "remo", "fugacidad", "oficio", "en", "alm\xE1cigo", "vos", "pan", "represi\xF3n", "n\xFAmeros", "triste", "refugiado", "trote", "inventor", "corchea", "repelente", "magma", "recusado", "patr\xF3n", "expl\xEDcito", "paloma", "s\xEDndrome", "inmune", "autoinmune", "comodidad", "ley", "vietnamita", "demonio", "tasmania", "repeler", "ap\xE9ndice", "arquitecto", "columna", "yugo", "computador", "mula", "a", "prop\xF3sito", "fantas\xEDa", "alias", "rayo", "tenedor", "deleznable", "ventana", "cara", "anemia", "corrupto"]
    }, yl = {
      ru: Km,
      sp: eg,
      latin: Zm
    }, tg = /^lorem([a-z]*)(\d*)(-\d*)?$/i;
    cu = /^(-+)([a-z0-9]+[a-z0-9-]*)/i, fu = /^(_+)([a-z0-9]+[a-z0-9-_]*)/i, fg = e => /^[a-z]\-/i.test(e), dg = e => /^[a-z]/i.test(e);
    Bn = [{
      type: "Field",
      index: 0,
      name: ""
    }];
    (function (e) {
      e[e.Start = 91] = "Start", e[e.End = 93] = "End", e[e.Underscore = 95] = "Underscore", e[e.Dash = 45] = "Dash";
    })(Xe || (Xe = {}));
    Tg = /^<([\w\-:]+)[\s>]/, Ag = new Set(["for", "while", "of", "async", "await", "const", "let", "var", "continue", "break", "debugger", "do", "export", "import", "in", "instanceof", "new", "return", "switch", "this", "throw", "try", "catch", "typeof", "void", "with", "yield"]);
    qg = {
      html: Su,
      haml: Ug,
      slim: Bg,
      pug: Mg
    };
    (function (e) {
      e.Raw = "Raw", e.Property = "Property";
    })(Re || (Re = {}));
    Hg = /^([a-z-]+)(?:\s*:\s*([^\n\r;]+?);*)?$/, Wg = {
      value: !0
    };
    _n = {
      Global: "@@global",
      Section: "@@section",
      Property: "@@property",
      Value: "@@value"
    };
    Ol = "lg";
    yb = {
      a: "a[href]",
      "a:blank": "a[href='http://${0}' target='_blank' rel='noopener noreferrer']",
      "a:link": "a[href='http://${0}']",
      "a:mail": "a[href='mailto:${0}']",
      "a:tel": "a[href='tel:+${0}']",
      abbr: "abbr[title]",
      "acr|acronym": "acronym[title]",
      base: "base[href]/",
      basefont: "basefont/",
      br: "br/",
      frame: "frame/",
      hr: "hr/",
      bdo: "bdo[dir]",
      "bdo:r": "bdo[dir=rtl]",
      "bdo:l": "bdo[dir=ltr]",
      col: "col/",
      link: "link[rel=stylesheet href]/",
      "link:css": "link[href='${1:style}.css']",
      "link:print": "link[href='${1:print}.css' media=print]",
      "link:favicon": "link[rel='shortcut icon' type=image/x-icon href='${1:favicon.ico}']",
      "link:mf|link:manifest": "link[rel='manifest' href='${1:manifest.json}']",
      "link:touch": "link[rel=apple-touch-icon href='${1:favicon.png}']",
      "link:rss": "link[rel=alternate type=application/rss+xml title=RSS href='${1:rss.xml}']",
      "link:atom": "link[rel=alternate type=application/atom+xml title=Atom href='${1:atom.xml}']",
      "link:im|link:import": "link[rel=import href='${1:component}.html']",
      meta: "meta/",
      "meta:utf": "meta[http-equiv=Content-Type content='text/html;charset=UTF-8']",
      "meta:vp": "meta[name=viewport content='width=${1:device-width}, initial-scale=${2:1.0}']",
      "meta:compat": "meta[http-equiv=X-UA-Compatible content='${1:IE=7}']",
      "meta:edge": "meta:compat[content='${1:ie=edge}']",
      "meta:redirect": "meta[http-equiv=refresh content='0; url=${1:http://example.com}']",
      "meta:refresh": "meta[http-equiv=refresh content='${1:5}']",
      "meta:kw": "meta[name=keywords content]",
      "meta:desc": "meta[name=description content]",
      style: "style",
      script: "script",
      "script:src": "script[src]",
      "script:module": "script[type=module src]",
      img: "img[src alt]/",
      "img:s|img:srcset": "img[srcset src alt]",
      "img:z|img:sizes": "img[sizes srcset src alt]",
      picture: "picture",
      "src|source": "source/",
      "src:sc|source:src": "source[src type]",
      "src:s|source:srcset": "source[srcset]",
      "src:t|source:type": "source[srcset type='${1:image/}']",
      "src:z|source:sizes": "source[sizes srcset]",
      "src:m|source:media": "source[media='(${1:min-width: })' srcset]",
      "src:mt|source:media:type": "source:media[type='${2:image/}']",
      "src:mz|source:media:sizes": "source:media[sizes srcset]",
      "src:zt|source:sizes:type": "source[sizes srcset type='${1:image/}']",
      iframe: "iframe[src frameborder=0]",
      embed: "embed[src type]/",
      object: "object[data type]",
      param: "param[name value]/",
      map: "map[name]",
      area: "area[shape coords href alt]/",
      "area:d": "area[shape=default]",
      "area:c": "area[shape=circle]",
      "area:r": "area[shape=rect]",
      "area:p": "area[shape=poly]",
      form: "form[action]",
      "form:get": "form[method=get]",
      "form:post": "form[method=post]",
      label: "label[for]",
      input: "input[type=${1:text}]/",
      inp: "input[name=${1} id=${1}]",
      "input:h|input:hidden": "input[type=hidden name]",
      "input:t|input:text": "inp[type=text]",
      "input:search": "inp[type=search]",
      "input:email": "inp[type=email]",
      "input:url": "inp[type=url]",
      "input:p|input:password": "inp[type=password]",
      "input:datetime": "inp[type=datetime]",
      "input:date": "inp[type=date]",
      "input:datetime-local": "inp[type=datetime-local]",
      "input:month": "inp[type=month]",
      "input:week": "inp[type=week]",
      "input:time": "inp[type=time]",
      "input:tel": "inp[type=tel]",
      "input:number": "inp[type=number]",
      "input:color": "inp[type=color]",
      "input:c|input:checkbox": "inp[type=checkbox]",
      "input:r|input:radio": "inp[type=radio]",
      "input:range": "inp[type=range]",
      "input:f|input:file": "inp[type=file]",
      "input:s|input:submit": "input[type=submit value]",
      "input:i|input:image": "input[type=image src alt]",
      "input:b|input:btn|input:button": "input[type=button value]",
      "input:reset": "input:button[type=reset]",
      isindex: "isindex/",
      select: "select[name=${1} id=${1}]",
      "select:d|select:disabled": "select[disabled.]",
      "opt|option": "option[value]",
      textarea: "textarea[name=${1} id=${1}]",
      "tarea:c|textarea:cols": "textarea[name=${1} id=${1} cols=${2:30}]",
      "tarea:r|textarea:rows": "textarea[name=${1} id=${1} rows=${3:10}]",
      "tarea:cr|textarea:cols:rows": "textarea[name=${1} id=${1} cols=${2:30} rows=${3:10}]",
      marquee: "marquee[behavior direction]",
      "menu:c|menu:context": "menu[type=context]",
      "menu:t|menu:toolbar": "menu[type=toolbar]",
      video: "video[src]",
      audio: "audio[src]",
      "html:xml": "html[xmlns=http://www.w3.org/1999/xhtml]",
      keygen: "keygen/",
      command: "command/",
      "btn:s|button:s|button:submit": "button[type=submit]",
      "btn:r|button:r|button:reset": "button[type=reset]",
      "btn:b|button:b|button:button": "button[type=button]",
      "btn:d|button:d|button:disabled": "button[disabled.]",
      "fst:d|fset:d|fieldset:d|fieldset:disabled": "fieldset[disabled.]",
      bq: "blockquote",
      fig: "figure",
      figc: "figcaption",
      pic: "picture",
      ifr: "iframe",
      emb: "embed",
      obj: "object",
      cap: "caption",
      colg: "colgroup",
      fst: "fieldset",
      btn: "button",
      optg: "optgroup",
      tarea: "textarea",
      leg: "legend",
      sect: "section",
      art: "article",
      hdr: "header",
      ftr: "footer",
      adr: "address",
      dlg: "dialog",
      str: "strong",
      prog: "progress",
      mn: "main",
      tem: "template",
      fset: "fieldset",
      datal: "datalist",
      kg: "keygen",
      out: "output",
      det: "details",
      sum: "summary",
      cmd: "command",
      data: "data[value]",
      meter: "meter[value]",
      time: "time[datetime]",
      "ri:d|ri:dpr": "img:s",
      "ri:v|ri:viewport": "img:z",
      "ri:a|ri:art": "pic>src:m+img",
      "ri:t|ri:type": "pic>src:t+img",
      "!!!": "{<!DOCTYPE html>}",
      doc: "html[lang=${lang}]>(head>meta[charset=${charset}]+meta:vp+title{${1:Document}})+body",
      "!|html:5": "!!!+doc",
      c: "{<!-- ${0} -->}",
      "cc:ie": "{<!--[if IE]>${0}<![endif]-->}",
      "cc:noie": "{<!--[if !IE]><!-->${0}<!--<![endif]-->}"
    }, xb = {
      "@f": `@font-face {
	font-family: \${1};
	src: url(\${2});
}`,
      "@ff": "@font-face {\n	font-family: '${1:FontName}';\n	src: url('${2:FileName}.eot');\n	src: url('${2:FileName}.eot?#iefix') format('embedded-opentype'),\n		 url('${2:FileName}.woff') format('woff'),\n		 url('${2:FileName}.ttf') format('truetype'),\n		 url('${2:FileName}.svg#${1:FontName}') format('svg');\n	font-style: ${3:normal};\n	font-weight: ${4:normal};\n}",
      "@i|@import": "@import url(${0});",
      "@kf": "@keyframes ${1:identifier} {\n	${2}\n}",
      "@m|@media": "@media ${1:screen} {\n	${0}\n}",
      ac: "align-content:start|end|flex-start|flex-end|center|space-between|space-around|stretch|space-evenly",
      ai: "align-items:start|end|flex-start|flex-end|center|baseline|stretch",
      anim: "animation:${1:name} ${2:duration} ${3:timing-function} ${4:delay} ${5:iteration-count} ${6:direction} ${7:fill-mode}",
      animdel: "animation-delay:time",
      animdir: "animation-direction:normal|reverse|alternate|alternate-reverse",
      animdur: "animation-duration:${1:0}s",
      animfm: "animation-fill-mode:both|forwards|backwards",
      animic: "animation-iteration-count:1|infinite",
      animn: "animation-name",
      animps: "animation-play-state:running|paused",
      animtf: "animation-timing-function:linear|ease|ease-in|ease-out|ease-in-out|cubic-bezier(${1:0.1}, ${2:0.7}, ${3:1.0}, ${3:0.1})",
      ap: "appearance:none",
      as: "align-self:start|end|auto|flex-start|flex-end|center|baseline|stretch",
      b: "bottom",
      bd: "border:${1:1px} ${2:solid} ${3:#000}",
      bdb: "border-bottom:${1:1px} ${2:solid} ${3:#000}",
      bdbc: "border-bottom-color:${1:#000}",
      bdbi: "border-bottom-image:url(${0})",
      bdbk: "border-break:close",
      bdbli: "border-bottom-left-image:url(${0})|continue",
      bdblrs: "border-bottom-left-radius",
      bdbri: "border-bottom-right-image:url(${0})|continue",
      bdbrrs: "border-bottom-right-radius",
      bdbs: "border-bottom-style",
      bdbw: "border-bottom-width",
      bdc: "border-color:${1:#000}",
      bdci: "border-corner-image:url(${0})|continue",
      bdcl: "border-collapse:collapse|separate",
      bdf: "border-fit:repeat|clip|scale|stretch|overwrite|overflow|space",
      bdi: "border-image:url(${0})",
      bdl: "border-left:${1:1px} ${2:solid} ${3:#000}",
      bdlc: "border-left-color:${1:#000}",
      bdlen: "border-length",
      bdli: "border-left-image:url(${0})",
      bdls: "border-left-style",
      bdlw: "border-left-width",
      bdr: "border-right:${1:1px} ${2:solid} ${3:#000}",
      bdrc: "border-right-color:${1:#000}",
      bdri: "border-right-image:url(${0})",
      bdrs: "border-radius",
      bdrst: "border-right-style",
      bdrw: "border-right-width",
      bds: "border-style:none|hidden|dotted|dashed|solid|double|dot-dash|dot-dot-dash|wave|groove|ridge|inset|outset",
      bdsp: "border-spacing",
      bdt: "border-top:${1:1px} ${2:solid} ${3:#000}",
      bdtc: "border-top-color:${1:#000}",
      bdti: "border-top-image:url(${0})",
      bdtli: "border-top-left-image:url(${0})|continue",
      bdtlrs: "border-top-left-radius",
      bdtri: "border-top-right-image:url(${0})|continue",
      bdtrrs: "border-top-right-radius",
      bdts: "border-top-style",
      bdtw: "border-top-width",
      bdw: "border-width",
      bbs: "border-block-start",
      bbe: "border-block-end",
      bis: "border-inline-start",
      bie: "border-inline-end",
      bfv: "backface-visibility:hidden|visible",
      bg: "background:${1:#000}",
      "bg:n": "background: none",
      bga: "background-attachment:fixed|scroll",
      bgbk: "background-break:bounding-box|each-box|continuous",
      bgc: "background-color:${1:#fff}",
      bgcp: "background-clip:padding-box|border-box|content-box|no-clip",
      bgi: "background-image:url(${0})",
      bgo: "background-origin:padding-box|border-box|content-box",
      bgp: "background-position:${1:0} ${2:0}",
      bgpx: "background-position-x",
      bgpy: "background-position-y",
      bgr: "background-repeat:no-repeat|repeat-x|repeat-y|space|round",
      bgsz: "background-size:contain|cover",
      bs: "block-size",
      bxsh: "box-shadow:${1:inset }${2:hoff} ${3:voff} ${4:blur} ${5:#000}|none",
      bxsz: "box-sizing:border-box|content-box|border-box",
      c: "color:${1:#000}",
      cg: "column-gap",
      cr: "color:rgb(${1:0}, ${2:0}, ${3:0})",
      cra: "color:rgba(${1:0}, ${2:0}, ${3:0}, ${4:.5})",
      cl: "clear:both|left|right|none",
      cm: "/* ${0} */",
      cnt: "content:'${0}'|normal|open-quote|no-open-quote|close-quote|no-close-quote|attr(${0})|counter(${0})|counters(${0})",
      coi: "counter-increment",
      colm: "columns",
      colmc: "column-count",
      colmf: "column-fill",
      colmg: "column-gap",
      colmr: "column-rule",
      colmrc: "column-rule-color",
      colmrs: "column-rule-style",
      colmrw: "column-rule-width",
      colms: "column-span",
      colmw: "column-width",
      cor: "counter-reset",
      cp: "clip:auto|rect(${1:top} ${2:right} ${3:bottom} ${4:left})",
      cps: "caption-side:top|bottom",
      cur: "cursor:pointer|auto|default|crosshair|hand|help|move|pointer|text",
      d: "display:block|none|flex|inline-flex|inline|inline-block|grid|inline-grid|subgrid|list-item|run-in|contents|table|inline-table|table-caption|table-column|table-column-group|table-header-group|table-footer-group|table-row|table-row-group|table-cell|ruby|ruby-base|ruby-base-group|ruby-text|ruby-text-group",
      ec: "empty-cells:show|hide",
      f: "font:${1:1em} ${2:sans-serif}",
      fd: "font-display:auto|block|swap|fallback|optional",
      fef: "font-effect:none|engrave|emboss|outline",
      fem: "font-emphasize",
      femp: "font-emphasize-position:before|after",
      fems: "font-emphasize-style:none|accent|dot|circle|disc",
      ff: "font-family:serif|sans-serif|cursive|fantasy|monospace",
      fft: 'font-family:"Times New Roman", Times, Baskerville, Georgia, serif',
      ffa: 'font-family:Arial, "Helvetica Neue", Helvetica, sans-serif',
      ffv: "font-family:Verdana, Geneva, sans-serif",
      fl: "float:left|right|none",
      fs: "font-style:italic|normal|oblique",
      fsm: "font-smoothing:antialiased|subpixel-antialiased|none",
      fst: "font-stretch:normal|ultra-condensed|extra-condensed|condensed|semi-condensed|semi-expanded|expanded|extra-expanded|ultra-expanded",
      fv: "font-variant:normal|small-caps",
      fvs: "font-variation-settings:normal|inherit|initial|unset",
      fw: "font-weight:normal|bold|bolder|lighter",
      fx: "flex",
      fxb: "flex-basis:fill|max-content|min-content|fit-content|content",
      fxd: "flex-direction:row|row-reverse|column|column-reverse",
      fxf: "flex-flow",
      fxg: "flex-grow",
      fxsh: "flex-shrink",
      fxw: "flex-wrap:nowrap|wrap|wrap-reverse",
      fsz: "font-size",
      fsza: "font-size-adjust",
      g: "gap",
      gtc: "grid-template-columns:repeat(${0})|minmax()",
      gtr: "grid-template-rows:repeat(${0})|minmax()",
      gta: "grid-template-areas",
      gt: "grid-template",
      gg: "grid-gap",
      gcg: "grid-column-gap",
      grg: "grid-row-gap",
      gac: "grid-auto-columns:auto|minmax()",
      gar: "grid-auto-rows:auto|minmax()",
      gaf: "grid-auto-flow:row|column|dense|inherit|initial|unset",
      gd: "grid",
      gc: "grid-column",
      gcs: "grid-column-start",
      gce: "grid-column-end",
      gr: "grid-row",
      grs: "grid-row-start",
      gre: "grid-row-end",
      ga: "grid-area",
      h: "height",
      is: "inline-size",
      jc: "justify-content:start|end|stretch|flex-start|flex-end|center|space-between|space-around|space-evenly",
      ji: "justify-items:start|end|center|stretch",
      js: "justify-self:start|end|center|stretch",
      l: "left",
      lg: "background-image:linear-gradient(${1})",
      lh: "line-height",
      lis: "list-style",
      lisi: "list-style-image",
      lisp: "list-style-position:inside|outside",
      list: "list-style-type:disc|circle|square|decimal|decimal-leading-zero|lower-roman|upper-roman",
      lts: "letter-spacing:normal",
      m: "margin",
      mah: "max-height",
      mar: "max-resolution",
      maw: "max-width",
      mb: "margin-bottom",
      mih: "min-height",
      mir: "min-resolution",
      miw: "min-width",
      ml: "margin-left",
      mr: "margin-right",
      mt: "margin-top",
      mbs: "margin-block-start",
      mbe: "margin-block-end",
      mis: "margin-inline-start",
      mie: "margin-inline-end",
      ol: "outline",
      olc: "outline-color:${1:#000}|invert",
      olo: "outline-offset",
      ols: "outline-style:none|dotted|dashed|solid|double|groove|ridge|inset|outset",
      olw: "outline-width:thin|medium|thick",
      "op|opa": "opacity",
      ord: "order",
      ori: "orientation:landscape|portrait",
      orp: "orphans",
      ov: "overflow:hidden|visible|hidden|scroll|auto",
      ovs: "overflow-style:scrollbar|auto|scrollbar|panner|move|marquee",
      ovx: "overflow-x:hidden|visible|hidden|scroll|auto",
      ovy: "overflow-y:hidden|visible|hidden|scroll|auto",
      p: "padding",
      pb: "padding-bottom",
      pgba: "page-break-after:auto|always|left|right",
      pgbb: "page-break-before:auto|always|left|right",
      pgbi: "page-break-inside:auto|avoid",
      pl: "padding-left",
      pos: "position:relative|absolute|relative|fixed|static",
      pr: "padding-right",
      pt: "padding-top",
      pbs: "padding-block-start",
      pbe: "padding-block-end",
      pis: "padding-inline-start",
      pie: "padding-inline-end",
      spbs: "scroll-padding-block-start",
      spbe: "scroll-padding-block-end",
      spis: "scroll-padding-inline-start",
      spie: "scroll-padding-inline-end",
      q: "quotes",
      qen: "quotes:'\\201C' '\\201D' '\\2018' '\\2019'",
      qru: "quotes:'\\00AB' '\\00BB' '\\201E' '\\201C'",
      r: "right",
      rg: "row-gap",
      rsz: "resize:none|both|horizontal|vertical",
      t: "top",
      ta: "text-align:left|center|right|justify",
      tal: "text-align-last:left|center|right",
      tbl: "table-layout:fixed",
      td: "text-decoration:none|underline|overline|line-through",
      te: "text-emphasis:none|accent|dot|circle|disc|before|after",
      th: "text-height:auto|font-size|text-size|max-size",
      ti: "text-indent",
      tj: "text-justify:auto|inter-word|inter-ideograph|inter-cluster|distribute|kashida|tibetan",
      to: "text-outline:${1:0} ${2:0} ${3:#000}",
      tov: "text-overflow:ellipsis|clip",
      tr: "text-replace",
      trf: "transform:${1}|skewX(${1:angle})|skewY(${1:angle})|scale(${1:x}, ${2:y})|scaleX(${1:x})|scaleY(${1:y})|scaleZ(${1:z})|scale3d(${1:x}, ${2:y}, ${3:z})|rotate(${1:angle})|rotateX(${1:angle})|rotateY(${1:angle})|rotateZ(${1:angle})|translate(${1:x}, ${2:y})|translateX(${1:x})|translateY(${1:y})|translateZ(${1:z})|translate3d(${1:tx}, ${2:ty}, ${3:tz})",
      trfo: "transform-origin",
      trfs: "transform-style:preserve-3d",
      trs: "transition:${1:prop} ${2:time}",
      trsde: "transition-delay:${1:time}",
      trsdu: "transition-duration:${1:time}",
      trsp: "transition-property:${1:prop}",
      trstf: "transition-timing-function:${1:fn}",
      tsh: "text-shadow:${1:hoff} ${2:voff} ${3:blur} ${4:#000}",
      tt: "text-transform:uppercase|lowercase|capitalize|none",
      tw: "text-wrap:none|normal|unrestricted|suppress",
      us: "user-select:none",
      v: "visibility:hidden|visible|collapse",
      va: "vertical-align:top|super|text-top|middle|baseline|bottom|text-bottom|sub",
      "w|wid": "width",
      whs: "white-space:nowrap|pre|pre-wrap|pre-line|normal",
      whsc: "white-space-collapse:normal|keep-all|loose|break-strict|break-all",
      wido: "widows",
      wm: "writing-mode:lr-tb|lr-tb|lr-bt|rl-tb|rl-bt|tb-rl|tb-lr|bt-lr|bt-rl",
      wob: "word-break:normal|keep-all|break-all",
      wos: "word-spacing",
      wow: "word-wrap:none|unrestricted|suppress|break-word|normal",
      z: "z-index",
      zom: "zoom:1"
    }, wb = {
      "tm|tmatch": "xsl:template[match mode]",
      "tn|tname": "xsl:template[name]",
      call: "xsl:call-template[name]",
      ap: "xsl:apply-templates[select mode]",
      api: "xsl:apply-imports",
      imp: "xsl:import[href]",
      inc: "xsl:include[href]",
      ch: "xsl:choose",
      "wh|xsl:when": "xsl:when[test]",
      ot: "xsl:otherwise",
      if: "xsl:if[test]",
      par: "xsl:param[name]",
      pare: "xsl:param[name select]",
      var: "xsl:variable[name]",
      vare: "xsl:variable[name select]",
      wp: "xsl:with-param[name select]",
      key: "xsl:key[name match use]",
      elem: "xsl:element[name]",
      attr: "xsl:attribute[name]",
      attrs: "xsl:attribute-set[name]",
      cp: "xsl:copy[select]",
      co: "xsl:copy-of[select]",
      val: "xsl:value-of[select]",
      "for|each": "xsl:for-each[select]",
      tex: "xsl:text",
      com: "xsl:comment",
      msg: "xsl:message[terminate=no]",
      fall: "xsl:fallback",
      num: "xsl:number[value]",
      nam: "namespace-alias[stylesheet-prefix result-prefix]",
      pres: "xsl:preserve-space[elements]",
      strip: "xsl:strip-space[elements]",
      proc: "xsl:processing-instruction[name]",
      sort: "xsl:sort[select order]",
      choose: "xsl:choose>xsl:when+xsl:otherwise",
      xsl: `!!!+xsl:stylesheet[version=1.0 xmlns:xsl=http://www.w3.org/1999/XSL/Transform]>{
|}`,
      "!!!": '{<?xml version="1.0" encoding="UTF-8"?>}'
    }, kb = {
      "!!!": "{doctype html}"
    }, Sb = {
      lang: "en",
      locale: "en-US",
      charset: "UTF-8",
      indentation: "	",
      newline: `
`
    }, Eb = {
      markup: "html",
      stylesheet: "css"
    }, Tb = {
      inlineElements: ["a", "abbr", "acronym", "applet", "b", "basefont", "bdo", "big", "br", "button", "cite", "code", "del", "dfn", "em", "font", "i", "iframe", "img", "input", "ins", "kbd", "label", "map", "object", "q", "s", "samp", "select", "small", "span", "strike", "strong", "sub", "sup", "textarea", "tt", "u", "var"],
      "output.indent": "	",
      "output.baseIndent": "",
      "output.newline": `
`,
      "output.tagCase": "",
      "output.attributeCase": "",
      "output.attributeQuotes": "double",
      "output.format": !0,
      "output.formatLeafNode": !1,
      "output.formatSkip": ["html"],
      "output.formatForce": ["body"],
      "output.inlineBreak": 3,
      "output.compactBoolean": !1,
      "output.booleanAttributes": ["contenteditable", "seamless", "async", "autofocus", "autoplay", "checked", "controls", "defer", "disabled", "formnovalidate", "hidden", "ismap", "loop", "multiple", "muted", "novalidate", "readonly", "required", "reversed", "selected", "typemustmatch"],
      "output.reverseAttributes": !1,
      "output.selfClosingStyle": "html",
      "output.field": (e, t) => t,
      "output.text": e => e,
      "markup.href": !0,
      "comment.enabled": !1,
      "comment.trigger": ["id", "class"],
      "comment.before": "",
      "comment.after": `
<!-- /[#ID][.CLASS] -->`,
      "bem.enabled": !1,
      "bem.element": "__",
      "bem.modifier": "_",
      "jsx.enabled": !1,
      "stylesheet.keywords": ["auto", "inherit", "unset", "none"],
      "stylesheet.unitless": ["z-index", "line-height", "opacity", "font-weight", "zoom", "flex", "flex-grow", "flex-shrink"],
      "stylesheet.shortHex": !0,
      "stylesheet.between": ": ",
      "stylesheet.after": ";",
      "stylesheet.intUnit": "px",
      "stylesheet.floatUnit": "em",
      "stylesheet.unitAliases": {
        e: "em",
        p: "%",
        x: "ex",
        r: "rem"
      },
      "stylesheet.json": !1,
      "stylesheet.jsonDoubleQuotes": !1,
      "stylesheet.fuzzySearchMinScore": 0,
      "stylesheet.strictMatch": !1
    }, _u = {
      type: "markup",
      syntax: "html",
      variables: Sb,
      snippets: {},
      options: Tb
    }, $l = {
      markup: {
        snippets: Cn(yb)
      },
      xhtml: {
        options: {
          "output.selfClosingStyle": "xhtml"
        }
      },
      xml: {
        options: {
          "output.selfClosingStyle": "xml"
        }
      },
      xsl: {
        snippets: Cn(wb),
        options: {
          "output.selfClosingStyle": "xml"
        }
      },
      jsx: {
        options: {
          "jsx.enabled": !0,
          "markup.attributes": {
            class: "className",
            "class*": "styleName",
            for: "htmlFor"
          },
          "markup.valuePrefix": {
            "class*": "styles"
          }
        }
      },
      vue: {
        options: {
          "markup.attributes": {
            "class*": ":class"
          }
        }
      },
      svelte: {
        options: {
          "jsx.enabled": !0
        }
      },
      pug: {
        snippets: Cn(kb)
      },
      stylesheet: {
        snippets: Cn(xb)
      },
      sass: {
        options: {
          "stylesheet.after": ""
        }
      },
      stylus: {
        options: {
          "stylesheet.between": " ",
          "stylesheet.after": ""
        }
      }
    };
    (function (e) {
      e[e.SingleQuote = 39] = "SingleQuote", e[e.DoubleQuote = 34] = "DoubleQuote", e[e.Escape = 92] = "Escape";
    })(qt || (qt = {}));
    (function (e) {
      e[e.SquareL = 91] = "SquareL", e[e.SquareR = 93] = "SquareR", e[e.RoundL = 40] = "RoundL", e[e.RoundR = 41] = "RoundR", e[e.CurlyL = 123] = "CurlyL", e[e.CurlyR = 125] = "CurlyR";
    })(W || (W = {}));
    Fu = {
      [W.SquareL]: W.SquareR,
      [W.RoundL]: W.RoundR,
      [W.CurlyL]: W.CurlyR
    };
    (function (e) {
      e[e.Tab = 9] = "Tab", e[e.Space = 32] = "Space", e[e.Dash = 45] = "Dash", e[e.Slash = 47] = "Slash", e[e.Colon = 58] = "Colon", e[e.Equals = 61] = "Equals", e[e.AngleLeft = 60] = "AngleLeft", e[e.AngleRight = 62] = "AngleRight";
    })(de || (de = {}));
    Du = e => e.charCodeAt(0), jb = "#.*:$-_!@%^+>/".split("").map(Du), Fb = {
      type: "markup",
      lookAhead: !0,
      prefix: ""
    };
  });