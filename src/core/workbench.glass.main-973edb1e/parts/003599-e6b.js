e6b = class {
    constructor(t) {
      this._outputChannel = t, this._validationStatus = new hOb();
    }
    info(t) {
      this._validationStatus.state = gIe.Info, this._outputChannel.append(t + `
`);
    }
    warn(t) {
      this._validationStatus.state = gIe.Warning, this._outputChannel.append(t + `
`);
    }
    error(t) {
      this._validationStatus.state = gIe.Error, this._outputChannel.append(t + `
`);
    }
    fatal(t) {
      this._validationStatus.state = gIe.Fatal, this._outputChannel.append(t + `
`);
    }
    get status() {
      return this._validationStatus;
    }
  },
  mon = class Y_u {
    constructor() {
      this._store = new Map();
    }
    forEach(e) {
      this._store.forEach(e);
    }
    static getKey(e) {
      let n;
      if (Zo(e)) n = e;else {
        const i = ZOb(e) ? e.uri : e.configuration;
        n = i ? i.toString() : "";
      }
      return n;
    }
    get(e) {
      const n = Y_u.getKey(e);
      let i = this._store.get(n);
      return i || (i = [], this._store.set(n, i)), i;
    }
    add(e, ...n) {
      const i = Y_u.getKey(e);
      let r = this._store.get(i);
      r || (r = [], this._store.set(i, r)), r.push(...n);
    }
    all() {
      const e = [];
      return this._store.forEach(n => e.push(...n)), e;
    }
  }