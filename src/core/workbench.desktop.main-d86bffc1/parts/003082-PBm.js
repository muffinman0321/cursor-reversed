PBm = class {
    constructor(e) {
      this._outputChannel = e, this._validationStatus = new z3m();
    }
    info(e) {
      this._validationStatus.state = zme.Info, this._outputChannel.append(e + `
`);
    }
    warn(e) {
      this._validationStatus.state = zme.Warning, this._outputChannel.append(e + `
`);
    }
    error(e) {
      this._validationStatus.state = zme.Error, this._outputChannel.append(e + `
`);
    }
    fatal(e) {
      this._validationStatus.state = zme.Fatal, this._outputChannel.append(e + `
`);
    }
    get status() {
      return this._validationStatus;
    }
  },
  XMt = class w7a {
    constructor() {
      this._store = new Map();
    }
    forEach(t) {
      this._store.forEach(t);
    }
    static getKey(t) {
      let n;
      if (ns(t)) n = t;else {
        const i = MBm(t) ? t.uri : t.configuration;
        n = i ? i.toString() : "";
      }
      return n;
    }
    get(t) {
      const n = w7a.getKey(t);
      let i = this._store.get(n);
      return i || (i = [], this._store.set(n, i)), i;
    }
    add(t, ...n) {
      const i = w7a.getKey(t);
      let r = this._store.get(i);
      r || (r = [], this._store.set(i, r)), r.push(...n);
    }
    all() {
      const t = [];
      return this._store.forEach(n => t.push(...n)), t;
    }
  }