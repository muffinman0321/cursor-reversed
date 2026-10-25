class SubformSet extends XFAObject {
  constructor(e) {
    super(Mo, "subformSet", !0);
    this.id = e.id || "";
    this.name = e.name || "";
    this.relation = getStringOption(e.relation, ["ordered", "choice", "unordered"]);
    this.relevant = getRelevant(e.relevant);
    this.use = e.use || "";
    this.usehref = e.usehref || "";
    this.bookend = null;
    this.break = null;
    this.desc = null;
    this.extras = null;
    this.occur = null;
    this.overflow = null;
    this.breakAfter = new XFAObjectArray();
    this.breakBefore = new XFAObjectArray();
    this.subform = new XFAObjectArray();
    this.subformSet = new XFAObjectArray();
  }
  *[ns]() {
    yield* getContainedChildren(this);
  }
  [os]() {
    let e = this[cs]();
    for (; !(e instanceof Subform);) e = e[cs]();
    return e;
  }
  [ms]() {
    return !0;
  }
}
class SubjectDN extends ContentObject {
  constructor(e) {
    super(Mo, "subjectDN");
    this.delimiter = e.delimiter || ",";
    this.id = e.id || "";
    this.name = e.name || "";
    this.use = e.use || "";
    this.usehref = e.usehref || "";
  }
  [Gn]() {
    this[Hn] = new Map(this[Hn].split(this.delimiter).map(e => {
      (e = e.split("=", 2))[0] = e[0].trim();
      return e;
    }));
  }
}
class SubjectDNs extends XFAObject {
  constructor(e) {
    super(Mo, "subjectDNs", !0);
    this.id = e.id || "";
    this.type = getStringOption(e.type, ["optional", "required"]);
    this.use = e.use || "";
    this.usehref = e.usehref || "";
    this.subjectDN = new XFAObjectArray();
  }
}
class Submit extends XFAObject {
  constructor(e) {
    super(Mo, "submit", !0);
    this.embedPDF = getInteger({
      data: e.embedPDF,
      defaultValue: 0,
      validate: e => 1 === e
    });
    this.format = getStringOption(e.format, ["xdp", "formdata", "pdf", "urlencoded", "xfd", "xml"]);
    this.id = e.id || "";
    this.target = e.target || "";
    this.textEncoding = getKeyword({
      data: e.textEncoding ? e.textEncoding.toLowerCase() : "",
      defaultValue: "",
      validate: e => ["utf-8", "big-five", "fontspecific", "gbk", "gb-18030", "gb-2312", "ksc-5601", "none", "shift-jis", "ucs-2", "utf-16"].includes(e) || e.match(/iso-8859-\d{2}/)
    });
    this.use = e.use || "";
    this.usehref = e.usehref || "";
    this.xdpContent = e.xdpContent || "";
    this.encrypt = null;
    this.encryptData = new XFAObjectArray();
    this.signData = new XFAObjectArray();
  }
}
class Template extends XFAObject {
  constructor(e) {
    super(Mo, "template", !0);
    this.baseProfile = getStringOption(e.baseProfile, ["full", "interactiveForms"]);
    this.extras = null;
    this.subform = new XFAObjectArray();
  }
  [Gn]() {
    0 === this.subform.children.length && warn("XFA - No subforms in template node.");
    this.subform.children.length >= 2 && warn("XFA - Several subforms in template node: please file a bug.");
    this[qs] = 5e3;
  }
  [xs]() {
    return !0;
  }
  [_s](e, t) {
    return e.startsWith("#") ? [this[ds].get(e.slice(1))] : searchNode(this, t, e, !0, !0);
  }
  *[Ws]() {
    if (!this.subform.children.length) return HTMLResult.success({
      name: "div",
      children: []
    });
    this[$n] = {
      overflowNode: null,
      firstUnsplittable: null,
      currentContentArea: null,
      currentPageArea: null,
      noLayoutFailure: !1,
      pageNumber: 1,
      pagePosition: "first",
      oddOrEven: "odd",
      blankOrNotBlank: "nonBlank",
      paraStack: []
    };
    const e = this.subform.children[0];
    e.pageSet[jn]();
    const t = e.pageSet.pageArea.children,
      a = {
        name: "div",
        children: []
      };
    let r = null,
      i = null,
      n = null;
    if (e.breakBefore.children.length >= 1) {
      i = e.breakBefore.children[0];
      n = i.target;
    } else if (e.subform.children.length >= 1 && e.subform.children[0].breakBefore.children.length >= 1) {
      i = e.subform.children[0].breakBefore.children[0];
      n = i.target;
    } else if (e.break?.beforeTarget) {
      i = e.break;
      n = i.beforeTarget;
    } else if (e.subform.children.length >= 1 && e.subform.children[0].break?.beforeTarget) {
      i = e.subform.children[0].break;
      n = i.beforeTarget;
    }
    if (i) {
      const e = this[_s](n, i[cs]());
      if (e instanceof PageArea) {
        r = e;
        i[$n] = {};
      }
    }
    r ||= t[0];
    r[$n] = {
      numberOfUse: 1
    };
    const s = r[cs]();
    s[$n] = {
      numberOfUse: 1,
      pageIndex: s.pageArea.children.indexOf(r),
      pageSetIndex: 0
    };
    let o,
      c = null,
      l = null,
      h = !0,
      u = 0,
      d = 0;
    for (;;) {
      if (h) u = 0;else {
        a.children.pop();
        if (3 === ++u) {
          warn("XFA - Something goes wrong: please file a bug.");
          return a;
        }
      }
      o = null;
      this[$n].currentPageArea = r;
      const t = r[zs]().html;
      a.children.push(t);
      if (c) {
        this[$n].noLayoutFailure = !0;
        t.children.push(c[zs](r[$n].space).html);
        c = null;
      }
      if (l) {
        this[$n].noLayoutFailure = !0;
        t.children.push(l[zs](r[$n].space).html);
        l = null;
      }
      const i = r.contentArea.children,
        n = t.children.filter(e => e.attributes.class.includes("xfaContentarea"));
      h = !1;
      this[$n].firstUnsplittable = null;
      this[$n].noLayoutFailure = !1;
      const flush = t => {
        const a = e[Vn]();
        if (a) {
          h ||= a.children?.length > 0;
          n[t].children.push(a);
        }
      };
      for (let t = d, r = i.length; t < r; t++) {
        const r = this[$n].currentContentArea = i[t],
          s = {
            width: r.w,
            height: r.h
          };
        d = 0;
        if (c) {
          n[t].children.push(c[zs](s).html);
          c = null;
        }
        if (l) {
          n[t].children.push(l[zs](s).html);
          l = null;
        }
        const u = e[zs](s);
        if (u.success) {
          if (u.html) {
            h ||= u.html.children?.length > 0;
            n[t].children.push(u.html);
          } else !h && a.children.length > 1 && a.children.pop();
          return a;
        }
        if (u.isBreak()) {
          const e = u.breakNode;
          flush(t);
          if ("auto" === e.targetType) continue;
          if (e.leader) {
            c = this[_s](e.leader, e[cs]());
            c = c ? c[0] : null;
          }
          if (e.trailer) {
            l = this[_s](e.trailer, e[cs]());
            l = l ? l[0] : null;
          }
          if ("pageArea" === e.targetType) {
            o = e[$n].target;
            t = 1 / 0;
          } else if (e[$n].target) {
            o = e[$n].target;
            d = e[$n].index + 1;
            t = 1 / 0;
          } else t = e[$n].index;
          continue;
        }
        if (this[$n].overflowNode) {
          const e = this[$n].overflowNode;
          this[$n].overflowNode = null;
          const a = e[as](),
            r = a.target;
          a.addLeader = null !== a.leader;
          a.addTrailer = null !== a.trailer;
          flush(t);
          const n = t;
          t = 1 / 0;
          if (r instanceof PageArea) o = r;else if (r instanceof ContentArea) {
            const e = i.indexOf(r);
            if (-1 !== e) e > n ? t = e - 1 : d = e;else {
              o = r[cs]();
              d = o.contentArea.children.indexOf(r);
            }
          }
          continue;
        }
        flush(t);
      }
      this[$n].pageNumber += 1;
      o && (o[ks]() ? o[$n].numberOfUse += 1 : o = null);
      r = o || r[ss]();
      yield null;
    }
  }
}
class Text extends ContentObject {
  constructor(e) {
    super(Mo, "text");
    this.id = e.id || "";
    this.maxChars = getInteger({
      data: e.maxChars,
      defaultValue: 0,
      validate: e => e >= 0
    });
    this.name = e.name || "";
    this.rid = e.rid || "";
    this.use = e.use || "";
    this.usehref = e.usehref || "";
  }
  [Nn]() {
    return !0;
  }
  [Ts](e) {
    if (e[vs] === Js.xhtml.id) {
      this[Hn] = e;
      return !0;
    }
    warn(`XFA - Invalid content in Text: ${e[Fs]}.`);
    return !1;
  }
  [Ms](e) {
    this[Hn] instanceof XFAObject || super[Ms](e);
  }
  [Gn]() {
    "string" == typeof this[Hn] && (this[Hn] = this[Hn].replaceAll("\r\n", "\n"));
  }
  [as]() {
    return "string" == typeof this[Hn] ? this[Hn].split(/[\u2029\u2028\n]/).filter(e => !!e).join("\n") : this[Hn][Hs]();
  }
  [zs](e) {
    if ("string" == typeof this[Hn]) {
      const e = valueToHtml(this[Hn]).html;
      if (this[Hn].includes("\u2029")) {
        e.name = "div";
        e.children = [];
        this[Hn].split("\u2029").map(e => e.split(/[\u2028\n]/).flatMap(e => [{
          name: "span",
          value: e
        }, {
          name: "br"
        }])).forEach(t => {
          e.children.push({
            name: "p",
            children: t
          });
        });
      } else if (/[\u2028\n]/.test(this[Hn])) {
        e.name = "div";
        e.children = [];
        this[Hn].split(/[\u2028\n]/).forEach(t => {
          e.children.push({
            name: "span",
            value: t
          }, {
            name: "br"
          });
        });
      }
      return HTMLResult.success(e);
    }
    return this[Hn][zs](e);
  }
}
class TextEdit extends XFAObject {
  constructor(e) {
    super(Mo, "textEdit", !0);
    this.allowRichText = getInteger({
      data: e.allowRichText,
      defaultValue: 0,
      validate: e => 1 === e
    });
    this.hScrollPolicy = getStringOption(e.hScrollPolicy, ["auto", "off", "on"]);
    this.id = e.id || "";
    this.multiLine = getInteger({
      data: e.multiLine,
      defaultValue: "",
      validate: e => 0 === e || 1 === e
    });
    this.use = e.use || "";
    this.usehref = e.usehref || "";
    this.vScrollPolicy = getStringOption(e.vScrollPolicy, ["auto", "off", "on"]);
    this.border = null;
    this.comb = null;
    this.extras = null;
    this.margin = null;
  }
  [zs](e) {
    const t = toStyle(this, "border", "font", "margin");
    let a;
    const r = this[cs]()[cs]();
    "" === this.multiLine && (this.multiLine = r instanceof Draw ? 1 : 0);
    a = 1 === this.multiLine ? {
      name: "textarea",
      attributes: {
        dataId: r[Wn]?.[Vs] || r[Vs],
        fieldId: r[Vs],
        class: ["xfaTextfield"],
        style: t,
        "aria-label": ariaLabel(r),
        "aria-required": !1
      }
    } : {
      name: "input",
      attributes: {
        type: "text",
        dataId: r[Wn]?.[Vs] || r[Vs],
        fieldId: r[Vs],
        class: ["xfaTextfield"],
        style: t,
        "aria-label": ariaLabel(r),
        "aria-required": !1
      }
    };
    if (isRequired(r)) {
      a.attributes["aria-required"] = !0;
      a.attributes.required = !0;
    }
    return HTMLResult.success({
      name: "label",
      attributes: {
        class: ["xfaLabel"]
      },
      children: [a]
    });
  }
}
class Time extends StringObject {
  constructor(e) {
    super(Mo, "time");
    this.id = e.id || "";
    this.name = e.name || "";
    this.use = e.use || "";
    this.usehref = e.usehref || "";
  }
  [Gn]() {
    const e = this[Hn].trim();
    this[Hn] = e ? new Date(e) : null;
  }
  [zs](e) {
    return valueToHtml(this[Hn] ? this[Hn].toString() : "");
  }
}
class TimeStamp extends XFAObject {
  constructor(e) {
    super(Mo, "timeStamp");
    this.id = e.id || "";
    this.server = e.server || "";
    this.type = getStringOption(e.type, ["optional", "required"]);
    this.use = e.use || "";
    this.usehref = e.usehref || "";
  }
}
class ToolTip extends StringObject {
  constructor(e) {
    super(Mo, "toolTip");
    this.id = e.id || "";
    this.rid = e.rid || "";
    this.use = e.use || "";
    this.usehref = e.usehref || "";
  }
}
class Traversal extends XFAObject {
  constructor(e) {
    super(Mo, "traversal", !0);
    this.id = e.id || "";
    this.use = e.use || "";
    this.usehref = e.usehref || "";
    this.extras = null;
    this.traverse = new XFAObjectArray();
  }
}
class Traverse extends XFAObject {
  constructor(e) {
    super(Mo, "traverse", !0);
    this.id = e.id || "";
    this.operation = getStringOption(e.operation, ["next", "back", "down", "first", "left", "right", "up"]);
    this.ref = e.ref || "";
    this.use = e.use || "";
    this.usehref = e.usehref || "";
    this.extras = null;
    this.script = null;
  }
  get name() {
    return this.operation;
  }
  [As]() {
    return !1;
  }
}
class Ui extends XFAObject {
  constructor(e) {
    super(Mo, "ui", !0);
    this.id = e.id || "";
    this.use = e.use || "";
    this.usehref = e.usehref || "";
    this.extras = null;
    this.picture = null;
    this.barcode = null;
    this.button = null;
    this.checkButton = null;
    this.choiceList = null;
    this.dateTimeEdit = null;
    this.defaultUi = null;
    this.imageEdit = null;
    this.numericEdit = null;
    this.passwordEdit = null;
    this.signature = null;
    this.textEdit = null;
  }
  [as]() {
    if (void 0 === this[$n]) {
      for (const e of Object.getOwnPropertyNames(this)) {
        if ("extras" === e || "picture" === e) continue;
        const t = this[e];
        if (t instanceof XFAObject) {
          this[$n] = t;
          return t;
        }
      }
      this[$n] = null;
    }
    return this[$n];
  }
  [zs](e) {
    const t = this[as]();
    return t ? t[zs](e) : HTMLResult.EMPTY;
  }
}
class Validate extends XFAObject {
  constructor(e) {
    super(Mo, "validate", !0);
    this.formatTest = getStringOption(e.formatTest, ["warning", "disabled", "error"]);
    this.id = e.id || "";
    this.nullTest = getStringOption(e.nullTest, ["disabled", "error", "warning"]);
    this.scriptTest = getStringOption(e.scriptTest, ["error", "disabled", "warning"]);
    this.use = e.use || "";
    this.usehref = e.usehref || "";
    this.extras = null;
    this.message = null;
    this.picture = null;
    this.script = null;
  }
}
class Value extends XFAObject {
  constructor(e) {
    super(Mo, "value", !0);
    this.id = e.id || "";
    this.override = getInteger({
      data: e.override,
      defaultValue: 0,
      validate: e => 1 === e
    });
    this.relevant = getRelevant(e.relevant);
    this.use = e.use || "";
    this.usehref = e.usehref || "";
    this.arc = null;
    this.boolean = null;
    this.date = null;
    this.dateTime = null;
    this.decimal = null;
    this.exData = null;
    this.float = null;
    this.image = null;
    this.integer = null;
    this.line = null;
    this.rectangle = null;
    this.text = null;
    this.time = null;
  }
  [Xs](e) {
    const t = this[cs]();
    if (t instanceof Field && t.ui?.imageEdit) {
      if (!this.image) {
        this.image = new Image({});
        this[Pn](this.image);
      }
      this.image[Hn] = e[Hn];
      return;
    }
    const a = e[Fs];
    if (null === this[a]) {
      for (const e of Object.getOwnPropertyNames(this)) {
        const t = this[e];
        if (t instanceof XFAObject) {
          this[e] = null;
          this[Ns](t);
        }
      }
      this[e[Fs]] = e;
      this[Pn](e);
    } else this[a][Hn] = e[Hn];
  }
  [Hs]() {
    if (this.exData) return "string" == typeof this.exData[Hn] ? this.exData[Hn].trim() : this.exData[Hn][Hs]().trim();
    for (const e of Object.getOwnPropertyNames(this)) {
      if ("image" === e) continue;
      const t = this[e];
      if (t instanceof XFAObject) return (t[Hn] || "").toString().trim();
    }
    return null;
  }
  [zs](e) {
    for (const t of Object.getOwnPropertyNames(this)) {
      const a = this[t];
      if (a instanceof XFAObject) return a[zs](e);
    }
    return HTMLResult.EMPTY;
  }
}
class Variables extends XFAObject {
  constructor(e) {
    super(Mo, "variables", !0);
    this.id = e.id || "";
    this.use = e.use || "";
    this.usehref = e.usehref || "";
    this.boolean = new XFAObjectArray();
    this.date = new XFAObjectArray();
    this.dateTime = new XFAObjectArray();
    this.decimal = new XFAObjectArray();
    this.exData = new XFAObjectArray();
    this.float = new XFAObjectArray();
    this.image = new XFAObjectArray();
    this.integer = new XFAObjectArray();
    this.manifest = new XFAObjectArray();
    this.script = new XFAObjectArray();
    this.text = new XFAObjectArray();
    this.time = new XFAObjectArray();
  }
  [As]() {
    return !0;
  }
}
class TemplateNamespace {
  static [Ks](e, t) {
    if (TemplateNamespace.hasOwnProperty(e)) {
      const a = TemplateNamespace[e](t);
      a[Us](t);
      return a;
    }
  }
  static appearanceFilter(e) {
    return new AppearanceFilter(e);
  }
  static arc(e) {
    return new Arc(e);
  }
  static area(e) {
    return new Area(e);
  }
  static assist(e) {
    return new Assist(e);
  }
  static barcode(e) {
    return new Barcode(e);
  }
  static bind(e) {
    return new Bind(e);
  }
  static bindItems(e) {
    return new BindItems(e);
  }
  static bookend(e) {
    return new Bookend(e);
  }
  static boolean(e) {
    return new BooleanElement(e);
  }
  static border(e) {
    return new Border(e);
  }
  static break(e) {
    return new Break(e);
  }
  static breakAfter(e) {
    return new BreakAfter(e);
  }
  static breakBefore(e) {
    return new BreakBefore(e);
  }
  static button(e) {
    return new Button(e);
  }
  static calculate(e) {
    return new Calculate(e);
  }
  static caption(e) {
    return new Caption(e);
  }
  static certificate(e) {
    return new Certificate(e);
  }
  static certificates(e) {
    return new Certificates(e);
  }
  static checkButton(e) {
    return new CheckButton(e);
  }
  static choiceList(e) {
    return new ChoiceList(e);
  }
  static color(e) {
    return new Color(e);
  }
  static comb(e) {
    return new Comb(e);
  }
  static connect(e) {
    return new Connect(e);
  }
  static contentArea(e) {
    return new ContentArea(e);
  }
  static corner(e) {
    return new Corner(e);
  }
  static date(e) {
    return new DateElement(e);
  }
  static dateTime(e) {
    return new DateTime(e);
  }
  static dateTimeEdit(e) {
    return new DateTimeEdit(e);
  }
  static decimal(e) {
    return new Decimal(e);
  }
  static defaultUi(e) {
    return new DefaultUi(e);
  }
  static desc(e) {
    return new Desc(e);
  }
  static digestMethod(e) {
    return new DigestMethod(e);
  }
  static digestMethods(e) {
    return new DigestMethods(e);
  }
  static draw(e) {
    return new Draw(e);
  }
  static edge(e) {
    return new Edge(e);
  }
  static encoding(e) {
    return new Encoding(e);
  }
  static encodings(e) {
    return new Encodings(e);
  }
  static encrypt(e) {
    return new Encrypt(e);
  }
  static encryptData(e) {
    return new EncryptData(e);
  }
  static encryption(e) {
    return new Encryption(e);
  }
  static encryptionMethod(e) {
    return new EncryptionMethod(e);
  }
  static encryptionMethods(e) {
    return new EncryptionMethods(e);
  }
  static event(e) {
    return new Event(e);
  }
  static exData(e) {
    return new ExData(e);
  }
  static exObject(e) {
    return new ExObject(e);
  }
  static exclGroup(e) {
    return new ExclGroup(e);
  }
  static execute(e) {
    return new Execute(e);
  }
  static extras(e) {
    return new Extras(e);
  }
  static field(e) {
    return new Field(e);
  }
  static fill(e) {
    return new Fill(e);
  }
  static filter(e) {
    return new Filter(e);
  }
  static float(e) {
    return new Float(e);
  }
  static font(e) {
    return new template_Font(e);
  }
  static format(e) {
    return new Format(e);
  }
  static handler(e) {
    return new Handler(e);
  }
  static hyphenation(e) {
    return new Hyphenation(e);
  }
  static image(e) {
    return new Image(e);
  }
  static imageEdit(e) {
    return new ImageEdit(e);
  }
  static integer(e) {
    return new Integer(e);
  }
  static issuers(e) {
    return new Issuers(e);
  }
  static items(e) {
    return new Items(e);
  }
  static keep(e) {
    return new Keep(e);
  }
  static keyUsage(e) {
    return new KeyUsage(e);
  }
  static line(e) {
    return new Line(e);
  }
  static linear(e) {
    return new Linear(e);
  }
  static lockDocument(e) {
    return new LockDocument(e);
  }
  static manifest(e) {
    return new Manifest(e);
  }
  static margin(e) {
    return new Margin(e);
  }
  static mdp(e) {
    return new Mdp(e);
  }
  static medium(e) {
    return new Medium(e);
  }
  static message(e) {
    return new Message(e);
  }
  static numericEdit(e) {
    return new NumericEdit(e);
  }
  static occur(e) {
    return new Occur(e);
  }
  static oid(e) {
    return new Oid(e);
  }
  static oids(e) {
    return new Oids(e);
  }
  static overflow(e) {
    return new Overflow(e);
  }
  static pageArea(e) {
    return new PageArea(e);
  }
  static pageSet(e) {
    return new PageSet(e);
  }
  static para(e) {
    return new Para(e);
  }
  static passwordEdit(e) {
    return new PasswordEdit(e);
  }
  static pattern(e) {
    return new template_Pattern(e);
  }
  static picture(e) {
    return new Picture(e);
  }
  static proto(e) {
    return new Proto(e);
  }
  static radial(e) {
    return new Radial(e);
  }
  static reason(e) {
    return new Reason(e);
  }
  static reasons(e) {
    return new Reasons(e);
  }
  static rectangle(e) {
    return new Rectangle(e);
  }
  static ref(e) {
    return new RefElement(e);
  }
  static script(e) {
    return new Script(e);
  }
  static setProperty(e) {
    return new SetProperty(e);
  }
  static signData(e) {
    return new SignData(e);
  }
  static signature(e) {
    return new Signature(e);
  }
  static signing(e) {
    return new Signing(e);
  }
  static solid(e) {
    return new Solid(e);
  }
  static speak(e) {
    return new Speak(e);
  }
  static stipple(e) {
    return new Stipple(e);
  }
  static subform(e) {
    return new Subform(e);
  }
  static subformSet(e) {
    return new SubformSet(e);
  }
  static subjectDN(e) {
    return new SubjectDN(e);
  }
  static subjectDNs(e) {
    return new SubjectDNs(e);
  }
  static submit(e) {
    return new Submit(e);
  }
  static template(e) {
    return new Template(e);
  }
  static text(e) {
    return new Text(e);
  }
  static textEdit(e) {
    return new TextEdit(e);
  }
  static time(e) {
    return new Time(e);
  }
  static timeStamp(e) {
    return new TimeStamp(e);
  }
  static toolTip(e) {
    return new ToolTip(e);
  }
  static traversal(e) {
    return new Traversal(e);
  }
  static traverse(e) {
    return new Traverse(e);
  }
  static ui(e) {
    return new Ui(e);
  }
  static validate(e) {
    return new Validate(e);
  }
  static value(e) {
    return new Value(e);
  }
  static variables(e) {
    return new Variables(e);
  }
}
const Eo = Js.datasets.id;
function createText(e) {
  const t = new Text({});
  t[Hn] = e;
  return t;
}
class Binder {
  constructor(e) {
    this.root = e;
    this.datasets = e.datasets;
    this.data = e.datasets?.data || new XmlObject(Js.datasets.id, "data");
    this.emptyMerge = 0 === this.data[is]().length;
    this.root.form = this.form = e.template[Xn]();
  }
  _isConsumeData() {
    return !this.emptyMerge && this._mergeMode;
  }
  _isMatchTemplate() {
    return !this._isConsumeData();
  }
  bind() {
    this._bindElement(this.form, this.data);
    return this.form;
  }
  getData() {
    return this.data;
  }
  _bindValue(e, t, a) {
    e[Wn] = t;
    if (e[us]()) {
      if (t[bs]()) {
        const a = t[ts]();
        e[Xs](createText(a));
      } else if (e instanceof Field && "multiSelect" === e.ui?.choiceList?.open) {
        const a = t[is]().map(e => e[Hn].trim()).join("\n");
        e[Xs](createText(a));
      } else this._isConsumeData() && warn("XFA - Nodes haven't the same type.");
    } else !t[bs]() || this._isMatchTemplate() ? this._bindElement(e, t) : warn("XFA - Nodes haven't the same type.");
  }
  _findDataByNameToConsume(e, t, a, r) {
    if (!e) return null;
    let i, n;
    for (let r = 0; r < 3; r++) {
      i = a[rs](e, !1, !0);
      for (;;) {
        n = i.next().value;
        if (!n) break;
        if (t === n[bs]()) return n;
      }
      if (a[vs] === Js.datasets.id && "data" === a[Fs]) break;
      a = a[cs]();
    }
    if (!r) return null;
    i = this.data[rs](e, !0, !1);
    n = i.next().value;
    if (n) return n;
    i = this.data[Kn](e, !0);
    n = i.next().value;
    return n?.[bs]() ? n : null;
  }
  _setProperties(e, t) {
    if (e.hasOwnProperty("setProperty")) for (const {
      ref: a,
      target: r,
      connection: i
    } of e.setProperty.children) {
      if (i) continue;
      if (!a) continue;
      const n = searchNode(this.root, t, a, !1, !1);
      if (!n) {
        warn(`XFA - Invalid reference: ${a}.`);
        continue;
      }
      const [s] = n;
      if (!s[ys](this.data)) {
        warn("XFA - Invalid node: must be a data node.");
        continue;
      }
      const o = searchNode(this.root, e, r, !1, !1);
      if (!o) {
        warn(`XFA - Invalid target: ${r}.`);
        continue;
      }
      const [c] = o;
      if (!c[ys](e)) {
        warn("XFA - Invalid target: must be a property or subproperty.");
        continue;
      }
      const l = c[cs]();
      if (c instanceof SetProperty || l instanceof SetProperty) {
        warn("XFA - Invalid target: cannot be a setProperty or one of its properties.");
        continue;
      }
      if (c instanceof BindItems || l instanceof BindItems) {
        warn("XFA - Invalid target: cannot be a bindItems or one of its properties.");
        continue;
      }
      const h = s[Hs](),
        u = c[Fs];
      if (c instanceof XFAAttribute) {
        const e = Object.create(null);
        e[u] = h;
        const t = Reflect.construct(Object.getPrototypeOf(l).constructor, [e]);
        l[u] = t[u];
        continue;
      }
      if (c.hasOwnProperty(Hn)) {
        c[Wn] = s;
        c[Hn] = h;
        c[Gn]();
      } else warn("XFA - Invalid node to use in setProperty");
    }
  }
  _bindItems(e, t) {
    if (!e.hasOwnProperty("items") || !e.hasOwnProperty("bindItems") || e.bindItems.isEmpty()) return;
    for (const t of e.items.children) e[Ns](t);
    e.items.clear();
    const a = new Items({}),
      r = new Items({});
    e[Pn](a);
    e.items.push(a);
    e[Pn](r);
    e.items.push(r);
    for (const {
      ref: i,
      labelRef: n,
      valueRef: s,
      connection: o
    } of e.bindItems.children) {
      if (o) continue;
      if (!i) continue;
      const e = searchNode(this.root, t, i, !1, !1);
      if (e) for (const t of e) {
        if (!t[ys](this.datasets)) {
          warn(`XFA - Invalid ref (${i}): must be a datasets child.`);
          continue;
        }
        const e = searchNode(this.root, t, n, !0, !1);
        if (!e) {
          warn(`XFA - Invalid label: ${n}.`);
          continue;
        }
        const [o] = e;
        if (!o[ys](this.datasets)) {
          warn("XFA - Invalid label: must be a datasets child.");
          continue;
        }
        const c = searchNode(this.root, t, s, !0, !1);
        if (!c) {
          warn(`XFA - Invalid value: ${s}.`);
          continue;
        }
        const [l] = c;
        if (!l[ys](this.datasets)) {
          warn("XFA - Invalid value: must be a datasets child.");
          continue;
        }
        const h = createText(o[Hs]()),
          u = createText(l[Hs]());
        a[Pn](h);
        a.text.push(h);
        r[Pn](u);
        r.text.push(u);
      } else warn(`XFA - Invalid reference: ${i}.`);
    }
  }
  _bindOccurrences(e, t, a) {
    let r;
    if (t.length > 1) {
      r = e[Xn]();
      r[Ns](r.occur);
      r.occur = null;
    }
    this._bindValue(e, t[0], a);
    this._setProperties(e, t[0]);
    this._bindItems(e, t[0]);
    if (1 === t.length) return;
    const i = e[cs](),
      n = e[Fs],
      s = i[fs](e);
    for (let e = 1, o = t.length; e < o; e++) {
      const o = t[e],
        c = r[Xn]();
      i[n].push(c);
      i[gs](s + e, c);
      this._bindValue(c, o, a);
      this._setProperties(c, o);
      this._bindItems(c, o);
    }
  }
  _createOccurrences(e) {
    if (!this.emptyMerge) return;
    const {
      occur: t
    } = e;
    if (!t || t.initial <= 1) return;
    const a = e[cs](),
      r = e[Fs];
    if (!(a[r] instanceof XFAObjectArray)) return;
    let i;
    i = e.name ? a[r].children.filter(t => t.name === e.name).length : a[r].children.length;
    const n = a[fs](e) + 1,
      s = t.initial - i;
    if (s) {
      const t = e[Xn]();
      t[Ns](t.occur);
      t.occur = null;
      a[r].push(t);
      a[gs](n, t);
      for (let e = 1; e < s; e++) {
        const i = t[Xn]();
        a[r].push(i);
        a[gs](n + e, i);
      }
    }
  }
  _getOccurInfo(e) {
    const {
      name: t,
      occur: a
    } = e;
    if (!a || !t) return [1, 1];
    const r = -1 === a.max ? 1 / 0 : a.max;
    return [a.min, r];
  }
  _setAndBind(e, t) {
    this._setProperties(e, t);
    this._bindItems(e, t);
    this._bindElement(e, t);
  }
  _bindElement(e, t) {
    const a = [];
    this._createOccurrences(e);
    for (const r of e[is]()) {
      if (r[Wn]) continue;
      if (void 0 === this._mergeMode && "subform" === r[Fs]) {
        this._mergeMode = "consumeData" === r.mergeMode;
        const e = t[is]();
        if (e.length > 0) this._bindOccurrences(r, [e[0]], null);else if (this.emptyMerge) {
          const e = t[vs] === Eo ? -1 : t[vs],
            a = r[Wn] = new XmlObject(e, r.name || "root");
          t[Pn](a);
          this._bindElement(r, a);
        }
        continue;
      }
      if (!r[ms]()) continue;
      let e = !1,
        i = null,
        n = null,
        s = null;
      if (r.bind) {
        switch (r.bind.match) {
          case "none":
            this._setAndBind(r, t);
            continue;
          case "global":
            e = !0;
            break;
          case "dataRef":
            if (!r.bind.ref) {
              warn(`XFA - ref is empty in node ${r[Fs]}.`);
              this._setAndBind(r, t);
              continue;
            }
            n = r.bind.ref;
        }
        r.bind.picture && (i = r.bind.picture[Hn]);
      }
      const [o, c] = this._getOccurInfo(r);
      if (n) {
        s = searchNode(this.root, t, n, !0, !1);
        if (null === s) {
          s = createDataNode(this.data, t, n);
          if (!s) continue;
          this._isConsumeData() && (s[qn] = !0);
          this._setAndBind(r, s);
          continue;
        }
        this._isConsumeData() && (s = s.filter(e => !e[qn]));
        s.length > c ? s = s.slice(0, c) : 0 === s.length && (s = null);
        s && this._isConsumeData() && s.forEach(e => {
          e[qn] = !0;
        });
      } else {
        if (!r.name) {
          this._setAndBind(r, t);
          continue;
        }
        if (this._isConsumeData()) {
          const a = [];
          for (; a.length < c;) {
            const i = this._findDataByNameToConsume(r.name, r[us](), t, e);
            if (!i) break;
            i[qn] = !0;
            a.push(i);
          }
          s = a.length > 0 ? a : null;
        } else {
          s = t[rs](r.name, !1, this.emptyMerge).next().value;
          if (!s) {
            if (0 === o) {
              a.push(r);
              continue;
            }
            const e = t[vs] === Eo ? -1 : t[vs];
            s = r[Wn] = new XmlObject(e, r.name);
            this.emptyMerge && (s[qn] = !0);
            t[Pn](s);
            this._setAndBind(r, s);
            continue;
          }
          this.emptyMerge && (s[qn] = !0);
          s = [s];
        }
      }
      s ? this._bindOccurrences(r, s, i) : o > 0 ? this._setAndBind(r, t) : a.push(r);
    }
    a.forEach(e => e[cs]()[Ns](e));
  }
}
class DataHandler {
  constructor(e, t) {
    this.data = t;
    this.dataset = e.datasets || null;
  }
  serialize(e) {
    const t = [[-1, this.data[is]()]];
    for (; t.length > 0;) {
      const a = t.at(-1),
        [r, i] = a;
      if (r + 1 === i.length) {
        t.pop();
        continue;
      }
      const n = i[++a[0]],
        s = e.get(n[Vs]);
      if (s) n[Xs](s);else {
        const t = n[Jn]();
        for (const a of t.values()) {
          const t = e.get(a[Vs]);
          if (t) {
            a[Xs](t);
            break;
          }
        }
      }
      const o = n[is]();
      o.length > 0 && t.push([-1, o]);
    }
    const a = ['<xfa:datasets xmlns:xfa="http://www.xfa.org/schema/xfa-data/1.0/">'];
    if (this.dataset) for (const e of this.dataset[is]()) "data" !== e[Fs] && e[$s](a);
    this.data[$s](a);
    a.push("</xfa:datasets>");
    return a.join("");
  }
}
const Po = Js.config.id;
class Acrobat extends XFAObject {
  constructor(e) {
    super(Po, "acrobat", !0);
    this.acrobat7 = null;
    this.autoSave = null;
    this.common = null;
    this.validate = null;
    this.validateApprovalSignatures = null;
    this.submitUrl = new XFAObjectArray();
  }
}
class Acrobat7 extends XFAObject {
  constructor(e) {
    super(Po, "acrobat7", !0);
    this.dynamicRender = null;
  }
}
class ADBE_JSConsole extends OptionObject {
  constructor(e) {
    super(Po, "ADBE_JSConsole", ["delegate", "Enable", "Disable"]);
  }
}
class ADBE_JSDebugger extends OptionObject {
  constructor(e) {
    super(Po, "ADBE_JSDebugger", ["delegate", "Enable", "Disable"]);
  }
}
class AddSilentPrint extends Option01 {
  constructor(e) {
    super(Po, "addSilentPrint");
  }
}
class AddViewerPreferences extends Option01 {
  constructor(e) {
    super(Po, "addViewerPreferences");
  }
}
class AdjustData extends Option10 {
  constructor(e) {
    super(Po, "adjustData");
  }
}
class AdobeExtensionLevel extends IntegerObject {
  constructor(e) {
    super(Po, "adobeExtensionLevel", 0, e => e >= 1 && e <= 8);
  }
}
class Agent extends XFAObject {
  constructor(e) {
    super(Po, "agent", !0);
    this.name = e.name ? e.name.trim() : "";
    this.common = new XFAObjectArray();
  }
}
class AlwaysEmbed extends ContentObject {
  constructor(e) {
    super(Po, "alwaysEmbed");
  }
}
class Amd extends StringObject {
  constructor(e) {
    super(Po, "amd");
  }
}
class config_Area extends XFAObject {
  constructor(e) {
    super(Po, "area");
    this.level = getInteger({
      data: e.level,
      defaultValue: 0,
      validate: e => e >= 1 && e <= 3
    });
    this.name = getStringOption(e.name, ["", "barcode", "coreinit", "deviceDriver", "font", "general", "layout", "merge", "script", "signature", "sourceSet", "templateCache"]);
  }
}
class Attributes extends OptionObject {
  constructor(e) {
    super(Po, "attributes", ["preserve", "delegate", "ignore"]);
  }
}
class AutoSave extends OptionObject {
  constructor(e) {
    super(Po, "autoSave", ["disabled", "enabled"]);
  }
}
class Base extends StringObject {
  constructor(e) {
    super(Po, "base");
  }
}
class BatchOutput extends XFAObject {
  constructor(e) {
    super(Po, "batchOutput");
    this.format = getStringOption(e.format, ["none", "concat", "zip", "zipCompress"]);
  }
}
class BehaviorOverride extends ContentObject {
  constructor(e) {
    super(Po, "behaviorOverride");
  }
  [Gn]() {
    this[Hn] = new Map(this[Hn].trim().split(/\s+/).filter(e => e.includes(":")).map(e => e.split(":", 2)));
  }
}
class Cache extends XFAObject {
  constructor(e) {
    super(Po, "cache", !0);
    this.templateCache = null;
  }
}
class Change extends Option01 {
  constructor(e) {
    super(Po, "change");
  }
}
class Common extends XFAObject {
  constructor(e) {
    super(Po, "common", !0);
    this.data = null;
    this.locale = null;
    this.localeSet = null;
    this.messaging = null;
    this.suppressBanner = null;
    this.template = null;
    this.validationMessaging = null;
    this.versionControl = null;
    this.log = new XFAObjectArray();
  }
}
class Compress extends XFAObject {
  constructor(e) {
    super(Po, "compress");
    this.scope = getStringOption(e.scope, ["imageOnly", "document"]);
  }
}
class CompressLogicalStructure extends Option01 {
  constructor(e) {
    super(Po, "compressLogicalStructure");
  }
}
class CompressObjectStream extends Option10 {
  constructor(e) {
    super(Po, "compressObjectStream");
  }
}
class Compression extends XFAObject {
  constructor(e) {
    super(Po, "compression", !0);
    this.compressLogicalStructure = null;
    this.compressObjectStream = null;
    this.level = null;
    this.type = null;
  }
}
class Config extends XFAObject {
  constructor(e) {
    super(Po, "config", !0);
    this.acrobat = null;
    this.present = null;
    this.trace = null;
    this.agent = new XFAObjectArray();
  }
}
class Conformance extends OptionObject {
  constructor(e) {
    super(Po, "conformance", ["A", "B"]);
  }
}
class ContentCopy extends Option01 {
  constructor(e) {
    super(Po, "contentCopy");
  }
}