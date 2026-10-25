(e => {
  e.ID = "remote.tunnel.label", e.LABEL = k(8975, null), e.COMMAND_ID_KEYWORD = "label";
  function t() {
    return async (n, i) => {
      const r = n.get(IL);
      let s;
      if (zot(i)) s = i;else {
        const o = n.get(Tn).getContextKeyValue(ajn),
          a = o ? r.tunnelModel.forwarded.get(o) : void 0;
        if (a) {
          const c = n.get(hL);
          s = kQ.createFromTunnel(r, c, a);
        }
      }
      if (s) {
        const o = s;
        return new Promise(a => {
          const c = o.name ? o.name : `${o.remotePort}`;
          r.setEditable(o, _Q.Label, {
            onFinish: async (l, u) => {
              l = l.trim(), r.setEditable(o, _Q.Label, null);
              const h = u && l !== c;
              h && (await r.tunnelModel.name(o.remoteHost, o.remotePort, l)), a(h ? {
                port: o.remotePort,
                label: l
              } : void 0);
            },
            validationMessage: () => null,
            placeholder: k(8976, null),
            startingValue: c
          });
        });
      }
    };
  }
  e.handler = t;
})(IWe || (IWe = {}));
var RPy = k(8977, null),
  bia = 65536,
  Tqp = k(8978, null, bia),
  Eqp = k(8979, null),
  MPy = k(8980, null),
  NH;
(e => {
  e.INLINE_ID = "remote.tunnel.forwardInline", e.COMMANDPALETTE_ID = "remote.tunnel.forwardCommandPalette", e.LABEL = De(9006, "Forward a Port"), e.TREEITEM_LABEL = k(8981, null);
  const t = k(8982, null);
  function n(o, a, c, l) {
    const u = j_r(c);
    if (u) {
      if (u.port >= bia) return {
        content: Tqp,
        severity: _i.Error
      };
      if (l && a.isPortPrivileged(u.port)) return {
        content: Eqp,
        severity: _i.Info
      };
      if (U4(o.tunnelModel.forwarded, u.host, u.port)) return {
        content: MPy,
        severity: _i.Error
      };
    } else return {
      content: RPy,
      severity: _i.Error
    };
    return null;
  }
  function i(o, a, c, l) {
    a ? typeof a == "string" && o.warn(k(8984, null, c, l, a)) : o.warn(k(8983, null, c, l));
  }
  function r() {
    return async (o, a) => {
      const c = o.get(IL),
        l = o.get(pi),
        u = o.get(hL);
      c.setEditable(void 0, _Q.New, {
        onFinish: async (h, p) => {
          c.setEditable(void 0, _Q.New, null);
          let g;
          p && (g = j_r(h)) && c.forward({
            remote: {
              host: g.host,
              port: g.port
            },
            elevateIfNeeded: !0
          }).then(f => i(l, f, g.host, g.port));
        },
        validationMessage: h => n(c, u, h, u.canElevate),
        placeholder: t
      });
    };
  }
  e.inlineHandler = r;
  function s() {
    return async (o, a) => {
      const c = o.get(IL),
        l = o.get(pi),
        u = o.get(Oc),
        h = o.get(Vs),
        p = o.get(hL);
      await u.openView(wOe.ID, !0);
      const g = await h.input({
        prompt: t,
        validateInput: v => Promise.resolve(n(c, p, v, p.canElevate))
      });
      let f;
      g && (f = j_r(g)) && c.forward({
        remote: {
          host: f.host,
          port: f.port
        },
        elevateIfNeeded: !0
      }).then(v => i(l, v, f.host, f.port));
    };
  }
  e.commandPaletteHandler = s;
})(NH || (NH = {}));
function Iqp(e, t, n) {
  const i = e.map(r => {
    const s = kQ.createFromTunnel(t, n, r);
    return {
      label: s.label,
      description: s.processDescription,
      tunnel: s
    };
  });
  return i.length === 0 && i.push({
    label: k(8985, null, NH.LABEL.value)
  }), i;
}
var SSe;
(e => {
  e.INLINE_ID = "remote.tunnel.closeInline", e.COMMANDPALETTE_ID = "remote.tunnel.closeCommandPalette", e.LABEL = De(9007, "Stop Forwarding Port");
  function t() {
    return async (i, r) => {
      const s = i.get(Tn),
        o = i.get(IL);
      let a = [];
      const c = s.getContextKeyValue(Sqp);
      if (c) c.forEach(l => {
        const u = o.tunnelModel.forwarded.get(l);
        u && a?.push(u);
      });else if (zot(r)) a = [r];else {
        const l = s.getContextKeyValue(ajn),
          u = l ? o.tunnelModel.forwarded.get(l) : void 0;
        u && (a = [u]);
      }
      if (!(!a || a.length === 0)) return Promise.all(a.map(l => o.close({
        host: l.remoteHost,
        port: l.remotePort
      }, hOe.User)));
    };
  }
  e.inlineHandler = t;
  function n() {
    return async i => {
      const r = i.get(Vs),
        s = i.get(IL),
        o = i.get(hL),
        a = i.get(Wn),
        c = Iqp(Array.from(s.tunnelModel.forwarded.values()).filter(u => u.closeable), s, o),
        l = await r.pick(c, {
          placeHolder: k(8986, null)
        });
      l && l.tunnel ? await s.close({
        host: l.tunnel.remoteHost,
        port: l.tunnel.remotePort
      }, hOe.User) : l && (await a.executeCommand(NH.COMMANDPALETTE_ID));
    };
  }
  e.commandPaletteHandler = n;
})(SSe || (SSe = {}));
var sme;
(e => {
  e.ID = "remote.tunnel.open", e.LABEL = k(8987, null);
  function t() {
    return async (i, r) => {
      let s;
      if (zot(r) ? s = qR(r.remoteHost, r.remotePort) : r.tunnelRemoteHost && r.tunnelRemotePort && (s = qR(r.tunnelRemoteHost, r.tunnelRemotePort)), s) {
        const o = i.get(IL).tunnelModel,
          a = i.get(zs);
        return n(o, a, s);
      }
    };
  }
  e.handler = t;
  function n(i, r, s) {
    const o = i.forwarded.get(s) || i.detected.get(s);
    return o ? r.open(o.localUri, {
      allowContributedOpeners: !1
    }) : Promise.resolve();
  }
  e.run = n;
})(sme || (sme = {}));
var FIe;
(e => {
  e.ID = "remote.tunnel.openPreview", e.LABEL = k(8988, null);
  function t() {
    return async (i, r) => {
      let s;
      if (zot(r) ? s = qR(r.remoteHost, r.remotePort) : r.tunnelRemoteHost && r.tunnelRemotePort && (s = qR(r.tunnelRemoteHost, r.tunnelRemotePort)), s) {
        const o = i.get(IL).tunnelModel,
          a = i.get(zs),
          c = i.get(k_r);
        return n(o, a, c, s);
      }
    };
  }
  e.handler = t;
  async function n(i, r, s, o) {
    const a = i.forwarded.get(o) || i.detected.get(o);
    if (a) {
      const c = a.remoteHost.includes(":") ? `[${a.remoteHost}]` : a.remoteHost,
        l = Ae.parse(`http://${c}:${a.remotePort}`),
        u = await s.getOpener(a.localUri, {
          sourceUri: l
        }, ur.None);
      return u ? u.openExternalUri(a.localUri, {
        sourceUri: l
      }, ur.None) : r.open(a.localUri);
    }
    return Promise.resolve();
  }
  e.run = n;
})(FIe || (FIe = {}));
var ien;
(e => {
  e.ID = "remote.tunnel.openCommandPalette", e.LABEL = k(8989, null);
  function t() {
    return async (n, i) => {
      const r = n.get(IL),
        s = n.get(hL),
        o = r.tunnelModel,
        a = n.get(Vs),
        c = n.get(zs),
        l = n.get(Wn),
        u = [...o.forwarded, ...o.detected].map(p => {
          const g = kQ.createFromTunnel(r, s, p[1]);
          return {
            label: g.label,
            description: g.processDescription,
            tunnel: g
          };
        });
      u.length === 0 ? u.push({
        label: k(8990, null)
      }) : u.push({
        label: k(8991, null)
      });
      const h = await a.pick(u, {
        placeHolder: k(8992, null)
      });
      if (h && h.tunnel) return sme.run(o, c, qR(h.tunnel.remoteHost, h.tunnel.remotePort));
      if (h) return l.executeCommand(`${Tot}.focus`);
    };
  }
  e.handler = t;
})(ien || (ien = {}));
var kSe;
(e => {
  e.INLINE_ID = "remote.tunnel.copyAddressInline", e.COMMANDPALETTE_ID = "remote.tunnel.copyAddressCommandPalette", e.INLINE_LABEL = k(8993, null), e.COMMANDPALETTE_LABEL = k(8994, null);
  async function t(r, s, o) {
    const a = r.tunnelModel.address(o.remoteHost, o.remotePort);
    a && (await s.writeText(a.toString()));
  }
  function n() {
    return async (r, s) => {
      const o = r.get(IL);
      let a;
      if (zot(s)) a = s;else {
        const c = r.get(Tn).getContextKeyValue(ajn);
        a = c ? o.tunnelModel.forwarded.get(c) : void 0;
      }
      if (a) return t(o, r.get(Fu), a);
    };
  }
  e.inlineHandler = n;
  function i() {
    return async (r, s) => {
      const o = r.get(Vs),
        a = r.get(IL),
        c = r.get(hL),
        l = r.get(Wn),
        u = r.get(Fu),
        h = Array.from(a.tunnelModel.forwarded.values()).concat(Array.from(a.tunnelModel.detected.values())),
        p = await o.pick(Iqp(h, a, c), {
          placeHolder: k(8995, null)
        });
      p && p.tunnel ? await t(a, u, p.tunnel) : p && (await l.executeCommand(NH.COMMANDPALETTE_ID));
    };
  }
  e.commandPaletteHandler = i;
})(kSe || (kSe = {}));
var ren;
(e => {
  e.ID = "remote.tunnel.changeLocalPort", e.LABEL = k(8996, null);
  function t(i, r, s) {
    if (r.match(/^[0-9]+$/)) {
      if (Number(r) >= bia) return {
        content: Tqp,
        severity: _i.Error
      };
      if (s && i.isPortPrivileged(Number(r))) return {
        content: Eqp,
        severity: _i.Info
      };
    } else return {
      content: k(8997, null),
      severity: _i.Error
    };
    return null;
  }
  function n() {
    return async (i, r) => {
      const s = i.get(IL),
        o = i.get(pi),
        a = i.get(hL);
      let c;
      if (zot(r)) c = r;else {
        const l = i.get(Tn).getContextKeyValue(ajn),
          u = l ? s.tunnelModel.forwarded.get(l) : void 0;
        if (u) {
          const h = i.get(hL);
          c = kQ.createFromTunnel(s, h, u);
        }
      }
      if (c) {
        const l = c;
        s.setEditable(l, _Q.LocalPort, {
          onFinish: async (u, h) => {
            if (s.setEditable(l, _Q.LocalPort, null), h) {
              await s.close({
                host: l.remoteHost,
                port: l.remotePort
              }, hOe.Other);
              const p = Number(u),
                g = await s.forward({
                  remote: {
                    host: l.remoteHost,
                    port: l.remotePort
                  },
                  local: p,
                  name: l.name,
                  elevateIfNeeded: !0,
                  source: l.source
                });
              g && typeof g != "string" && g.tunnelLocalPort !== p && o.warn(k(8998, null, u, g.tunnelLocalPort ?? g.localAddress));
            }
          },
          validationMessage: u => t(a, u, a.canElevate),
          placeholder: k(8999, null)
        });
      }
    };
  }
  e.handler = n;
})(ren || (ren = {}));
var yia;
(e => {
  function t(n) {
    return async (i, r) => {
      if (zot(r)) {
        const s = i.get(IL);
        return await s.close({
          host: r.remoteHost,
          port: r.remotePort
        }, hOe.Other), s.forward({
          remote: {
            host: r.remoteHost,
            port: r.remotePort
          },
          local: r.localPort,
          name: r.name,
          elevateIfNeeded: !0,
          privacy: n,
          source: r.source
        });
      }
    };
  }
  e.handler = t;
})(yia || (yia = {}));
var COe;
(e => {
  e.ID_HTTP = "remote.tunnel.setProtocolHttp", e.ID_HTTPS = "remote.tunnel.setProtocolHttps", e.LABEL_HTTP = k(9e3, null), e.LABEL_HTTPS = k(9001, null);
  async function t(r, s, o, a) {
    if (zot(r)) {
      const c = {
          protocol: s
        },
        l = a.remoteAuthority ? 4 : 3;
      return o.tunnelModel.configPortsAttributes.addAttributes(r.remotePort, c, l);
    }
  }
  function n() {
    return async (r, s) => t(s, pB.Http, r.get(IL), r.get(nr));
  }
  e.handlerHttp = n;
  function i() {
    return async (r, s) => t(s, pB.Https, r.get(IL), r.get(nr));
  }
  e.handlerHttps = i;
})(COe || (COe = {}));
var Sia = 10,
  Kxt = sjn.isEqualTo(KF.Forwarded),
  Yxt = he.or(Kxt, sjn.isEqualTo(KF.Detected)),
  Kot = kqp.isEqualTo(void 0);
rs.registerCommandAndKeybindingRule({
  id: IWe.ID,
  weight: 200 + Sia,
  when: he.and(Vyr, Kxt, Kot),
  primary: ve.F2,
  mac: {
    primary: ve.Enter
  },
  handler: IWe.handler()
}), xi.registerCommand(NH.INLINE_ID, NH.inlineHandler()), xi.registerCommand(NH.COMMANDPALETTE_ID, NH.commandPaletteHandler()), rs.registerCommandAndKeybindingRule({
  id: SSe.INLINE_ID,
  weight: 200 + Sia,
  when: he.and(ojn, Vyr),
  primary: ve.Delete,
  mac: {
    primary: Me.CtrlCmd | ve.Backspace,
    secondary: [ve.Delete]
  },
  handler: SSe.inlineHandler()
}), xi.registerCommand(SSe.COMMANDPALETTE_ID, SSe.commandPaletteHandler()), xi.registerCommand(sme.ID, sme.handler()), xi.registerCommand(FIe.ID, FIe.handler()), xi.registerCommand(ien.ID, ien.handler()), rs.registerCommandAndKeybindingRule({
  id: kSe.INLINE_ID,
  weight: 200 + Sia,
  when: he.and(Vyr, Yxt, Kot),
  primary: Me.CtrlCmd | ve.KeyC,
  handler: kSe.inlineHandler()
}), xi.registerCommand(kSe.COMMANDPALETTE_ID, kSe.commandPaletteHandler()), xi.registerCommand(ren.ID, ren.handler()), xi.registerCommand(COe.ID_HTTP, COe.handlerHttp()), xi.registerCommand(COe.ID_HTTPS, COe.handlerHttps()), Fn.appendMenuItem(Le.CommandPalette, {
  command: {
    id: SSe.COMMANDPALETTE_ID,
    title: SSe.LABEL
  },
  when: Cot
}), Fn.appendMenuItem(Le.CommandPalette, {
  command: {
    id: NH.COMMANDPALETTE_ID,
    title: NH.LABEL
  },
  when: Cot
}), Fn.appendMenuItem(Le.CommandPalette, {
  command: {
    id: kSe.COMMANDPALETTE_ID,
    title: kSe.COMMANDPALETTE_LABEL
  },
  when: Cot
}), Fn.appendMenuItem(Le.CommandPalette, {
  command: {
    id: ien.ID,
    title: ien.LABEL
  },
  when: Cot
}), Fn.appendMenuItem(Le.TunnelContext, {
  group: "._open",
  order: 0,
  command: {
    id: sme.ID,
    title: sme.LABEL
  },
  when: he.and(Yxt, Kot)
}), Fn.appendMenuItem(Le.TunnelContext, {
  group: "._open",
  order: 1,
  command: {
    id: FIe.ID,
    title: FIe.LABEL
  },
  when: he.and(Yxt, Kot)
}), Fn.appendMenuItem(Le.TunnelContext, {
  group: "0_manage",
  order: 1,
  command: {
    id: IWe.ID,
    title: IWe.LABEL,
    icon: bqp
  },
  when: he.and(Kxt, Kot)
}), Fn.appendMenuItem(Le.TunnelContext, {
  group: "2_localaddress",
  order: 0,
  command: {
    id: kSe.INLINE_ID,
    title: kSe.INLINE_LABEL
  },
  when: he.and(Yxt, Kot)
}), Fn.appendMenuItem(Le.TunnelContext, {
  group: "2_localaddress",
  order: 1,
  command: {
    id: ren.ID,
    title: ren.LABEL
  },
  when: he.and(Kxt, wqp, Kot)
}), Fn.appendMenuItem(Le.TunnelContext, {
  group: "2_localaddress",
  order: 2,
  submenu: Le.TunnelPrivacy,
  title: k(9002, null),
  when: he.and(Kxt, yqp)
}), Fn.appendMenuItem(Le.TunnelContext, {
  group: "2_localaddress",
  order: 3,
  submenu: Le.TunnelProtocol,
  title: k(9003, null),
  when: he.and(Kxt, Kot, Cqp)
}), Fn.appendMenuItem(Le.TunnelContext, {
  group: "3_forward",
  order: 0,
  command: {
    id: SSe.INLINE_ID,
    title: SSe.LABEL
  },
  when: ojn
}), Fn.appendMenuItem(Le.TunnelContext, {
  group: "3_forward",
  order: 1,
  command: {
    id: NH.INLINE_ID,
    title: NH.LABEL
  }
}), Fn.appendMenuItem(Le.TunnelProtocol, {
  order: 0,
  command: {
    id: COe.ID_HTTP,
    title: COe.LABEL_HTTP,
    toggled: jyr.isEqualTo(pB.Http)
  }
}), Fn.appendMenuItem(Le.TunnelProtocol, {
  order: 1,
  command: {
    id: COe.ID_HTTPS,
    title: COe.LABEL_HTTPS,
    toggled: jyr.isEqualTo(pB.Https)
  }
}), Fn.appendMenuItem(Le.TunnelPortInline, {
  group: "0_manage",
  order: 0,
  command: {
    id: NH.INLINE_ID,
    title: NH.TREEITEM_LABEL,
    icon: pPy
  },
  when: sjn.isEqualTo(KF.Candidate)
}), Fn.appendMenuItem(Le.TunnelPortInline, {
  group: "0_manage",
  order: 4,
  command: {
    id: IWe.ID,
    title: IWe.LABEL,
    icon: bqp
  },
  when: Kxt
}), Fn.appendMenuItem(Le.TunnelPortInline, {
  group: "0_manage",
  order: 5,
  command: {
    id: SSe.INLINE_ID,
    title: SSe.LABEL,
    icon: mPy
  },
  when: ojn
}), Fn.appendMenuItem(Le.TunnelLocalAddressInline, {
  order: -1,
  command: {
    id: kSe.INLINE_ID,
    title: kSe.INLINE_LABEL,
    icon: vPy
  },
  when: Yxt
}), Fn.appendMenuItem(Le.TunnelLocalAddressInline, {
  order: 0,
  command: {
    id: sme.ID,
    title: sme.LABEL,
    icon: gPy
  },
  when: Yxt
}), Fn.appendMenuItem(Le.TunnelLocalAddressInline, {
  order: 1,
  command: {
    id: FIe.ID,
    title: FIe.LABEL,
    icon: fPy
  },
  when: Yxt
}), Nt("ports.iconRunningProcessForeground", vrp, k(9004, null)), dn(), jr(), pr(), M1(), I(), Ct(), we(), Ls(), gn();
var Xxt = class iPt extends Ee {
  constructor(t, n) {
    super(), this._onDidMatchLocalUrl = this._register(new be()), this.onDidMatchLocalUrl = this._onDidMatchLocalUrl.event, this.listeners = new Map(), this.terminalDataWorkers = this._register(new fo()), this.replPositions = new Map(), t.instances.forEach(i => {
      this.registerTerminalInstance(i);
    }), this._register(t.onDidCreateInstance(i => {
      this.registerTerminalInstance(i);
    })), this._register(t.onDidDisposeInstance(i => {
      this.listeners.get(i)?.dispose(), this.listeners.delete(i), this.terminalDataWorkers.deleteAndDispose(i);
    })), this._register(n.onDidNewSession(i => {
      (!i.parentSession || i.parentSession && i.hasSeparateRepl()) && this.listeners.set(i.getId(), i.onDidChangeReplElements(() => {
        this.processNewReplElements(i);
      }));
    })), this._register(n.onDidEndSession(({
      session: i
    }) => {
      this.listeners.has(i.getId()) && (this.listeners.get(i.getId())?.dispose(), this.listeners.delete(i.getId()));
    }));
  }
  registerTerminalInstance(t) {
    iPt.excludeTerminals.includes(t.title) || this.listeners.set(t, t.onData(n => {
      this.getOrCreateWorker(t).work(n);
    }));
  }
  getOrCreateWorker(t) {
    let n = this.terminalDataWorkers.get(t);
    return n || (n = new GFt(i => this.processTerminalData(i), iPt.dataDebounceTimeout), this.terminalDataWorkers.set(t, n)), n;
  }
  processTerminalData(t) {
    t.reduce((i, r) => i + r.length, 0) > iPt.maxDataLength || this.processData(t.join(""));
  }
  processNewReplElements(t) {
    const n = this.replPositions.get(t.getId()),
      i = t.getReplElements();
    if (this.replPositions.set(t.getId(), {
      position: i.length - 1,
      tail: i[i.length - 1]
    }), !n && i.length > 0) i.forEach(r => this.processData(r.toString()));else if (n && i.length - 1 !== n.position) for (let r = i.length - 1; r >= 0; r--) {
      const s = i[r];
      if (s === n.tail) break;
      this.processData(s.toString());
    }
  }
  dispose() {
    super.dispose();
    for (const t of this.listeners.values()) t.dispose();
  }
  processData(t) {
    t = tue(t);
    const n = t.match(iPt.localUrlRegex) || [];
    if (n && n.length > 0) n.forEach(i => {
      let r;
      try {
        r = new URL(i);
      } catch {}
      if (r) {
        const s = i.match(iPt.extractPortRegex),
          o = parseFloat(r.port ? r.port : s ? s[2] : "NaN");
        if (!isNaN(o) && Number.isInteger(o) && o > 0 && o <= 65535) {
          let a = r.hostname;
          if (a !== "0.0.0.0" && a !== "127.0.0.1" && (a = "localhost"), o !== 9229 && t.startsWith("Debugger listening on")) return;
          this._onDidMatchLocalUrl.fire({
            port: o,
            host: a
          });
        }
      }
    });else {
      const i = t.match(iPt.localPythonServerRegex);
      i && i.length === 3 && this._onDidMatchLocalUrl.fire({
        host: i[1],
        port: Number(i[2])
      });
    }
  }
};
Xxt.dataDebounceTimeout = 500, Xxt.maxDataLength = 1e4, Xxt.localUrlRegex = /\b\w{0,20}(?::\/\/)?(?:localhost|127\.0\.0\.1|0\.0\.0\.0|:\d{2,5})[\w\-\.\~:\/\?\#[\]\@!\$&\(\)\*\+\,\;\=]*/gim, Xxt.extractPortRegex = /(localhost|127\.0\.0\.1|0\.0\.0\.0):(\d{1,5})/, Xxt.localPythonServerRegex = /HTTP\son\s(127\.0\.0\.1|0\.0\.0\.0)\sport\s(\d+)/, Xxt.excludeTerminals = ["Dev Containers"];
var DPy = Xxt;
Zp(), tr(), lo(), rg(), Mp(), qn(), B2(), wm(), Ct(), Ul(), _h(), Xn(), zo(), QS(), Vn(), A_();
var sen = "workbench.view.remote",
  kia = class extends Ee {
    constructor(e, t, n, i, r, s) {
      super(), this.contextKeyService = e, this.environmentService = t, this.remoteExplorerService = n, this.tunnelService = i, this.activityService = r, this.statusbarService = s, this.contextKeyListener = this._register(new on()), this.tunnelViewRegistration = this._register(new on()), this.activityBadge = this._register(new on()), this.hasPortsInSession = !1, this._register(yn.as(Am.ViewsRegistry).registerViewWelcomeContent(Tot, {
        content: this.environmentService.remoteAuthority ? k(8887, null, `command:${NH.INLINE_ID}`) : k(8888, null, `command:${NH.INLINE_ID}`)
      })), this.enableBadgeAndStatusBar(), this.enableForwardedPortsFeatures(), this.environmentService.remoteAuthority || this._register(It.once(this.tunnelService.onTunnelOpened)(() => {
        this.hasPortsInSession = !0;
      }));
    }
    async getViewContainer() {
      return yn.as(Am.ViewContainersRegistry).registerViewContainer({
        id: aJo,
        title: De(8902, "Ports"),
        icon: vqp,
        ctorDescriptor: new uc(s7, [aJo, {
          mergeViewWithContainerWhenSingleView: !0
        }]),
        storageId: aJo,
        hideIfEmpty: !0,
        order: 5
      }, 1);
    }
    async enableForwardedPortsFeatures() {
      this.contextKeyListener.clear();
      const e = !!ZWn.getValue(this.contextKeyService),
        t = !!Cot.getValue(this.contextKeyService);
      if (e || t) {
        t || this.contextKeyService.createKey(Cot.key, !0);
        const n = await this.getViewContainer();
        if (this._store.isDisposed) return;
        const i = yn.as(Am.ViewsRegistry);
        if (n && (this.remoteExplorerService.enablePortsFeatures(!e), i.getView(Tot) === null)) {
          const r = new APy(new fia(this.remoteExplorerService, this.tunnelService), this.environmentService);
          i.registerViews([r], n), this.tunnelViewRegistration.value = en(() => i.deregisterViews([r], n));
        }
      } else this.contextKeyListener.value = this.contextKeyService.onDidChangeContext(n => {
        n.affectsSome(new Set([...ZWn.keys(), ...Cot.keys()])) && this.enableForwardedPortsFeatures();
      });
    }
    enableBadgeAndStatusBar() {
      const e = this._register(new on());
      e.value = yn.as(Am.ViewsRegistry).onViewsRegistered(t => {
        t.find(n => n.views.find(i => i.id === Tot)) && (this._register(It.debounce(this.remoteExplorerService.tunnelModel.onForwardPort, (n, i) => i, 50)(() => {
          this.updateActivityBadge(), this.updateStatusBar();
        })), this._register(It.debounce(this.remoteExplorerService.tunnelModel.onClosePort, (n, i) => i, 50)(() => {
          this.updateActivityBadge(), this.updateStatusBar();
        })), this.updateActivityBadge(), this.updateStatusBar(), e.clear());
      });
    }
    async updateActivityBadge() {
      this.remoteExplorerService.tunnelModel.forwarded.size > 0 ? this.activityBadge.value = this.activityService.showViewActivity(Tot, {
        badge: new SQ(this.remoteExplorerService.tunnelModel.forwarded.size, e => e === 1 ? k(8889, null) : k(8890, null, e))
      }) : this.activityBadge.clear();
    }
    updateStatusBar() {
      !this.environmentService.remoteAuthority && !this.hasPortsInSession || (this.entryAccessor ? this.entryAccessor.update(this.entry) : this._register(this.entryAccessor = this.statusbarService.addEntry(this.entry, "status.forwardedPorts", 0, 40)));
    }
    get entry() {
      let e;
      const t = this.remoteExplorerService.tunnelModel.forwarded.size + this.remoteExplorerService.tunnelModel.detected.size,
        n = `${t}`;
      if (t === 0) e = k(8891, null);else {
        const i = Array.from(this.remoteExplorerService.tunnelModel.forwarded.values());
        i.push(...Array.from(this.remoteExplorerService.tunnelModel.detected.values())), e = k(8892, null, i.map(r => r.remotePort).join(", "));
      }
      return {
        name: k(8893, null),
        text: `$(radio-tower) ${n}`,
        ariaLabel: e,
        tooltip: e,
        command: `${Tot}.focus`
      };
    }
  };
kia = re([C(0, Tn), C(1, nr), C(2, IL), C(3, hL), C(4, MB), C(5, CS)], kia);
var wia = class {
  constructor(e, t) {
    this.remoteExplorerService = e, this.logService = t, this.remoteExplorerService.tunnelModel.environmentTunnelsSet ? this.restore() : It.once(this.remoteExplorerService.tunnelModel.onEnvironmentTunnelsSet)(async () => {
      await this.restore();
    });
  }
  async restore() {
    return this.logService.trace("ForwardedPorts: Doing first restore."), this.remoteExplorerService.restore();
  }
};
wia = re([C(0, IL), C(1, Gn)], wia);
var Cia = class extends Ee {
  constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f) {
    super(), this.terminalService = e, this.notificationService = t, this.openerService = n, this.externalOpenerService = i, this.remoteExplorerService = r, this.environmentService = s, this.contextKeyService = o, this.configurationService = a, this.debugService = c, this.tunnelService = u, this.hostService = h, this.logService = p, this.storageService = g, this.preferencesService = f, this.portListener = this._register(new on()), s.remoteAuthority && (a.whenRemoteConfigurationLoaded().then(() => l.getEnvironment()).then(v => {
      this.setup(v), this._register(a.onDidChangeConfiguration(b => {
        b.affectsConfiguration(EIe) ? this.setup(v) : b.affectsConfiguration(q_r) && !this.portListener.value && this.listenForPorts();
      }));
    }), this.storageService.getBoolean("processPortForwardingFallback", 1, !0) || this.configurationService.updateValue(q_r, 0, 5));
  }
  getPortAutoFallbackNumber() {
    if (this.isBackgroundComposer()) return 0;
    const t = this.configurationService.inspect(q_r);
    if (t.value !== void 0 && (t.value === 0 || t.value !== t.defaultValue)) return t.value;
    const n = this.configurationService.inspect(EIe);
    return n.applicationValue === hWe || n.userValue === hWe || n.userLocalValue === hWe || n.userRemoteValue === hWe || n.workspaceFolderValue === hWe || n.workspaceValue === hWe ? 0 : t.value ?? 20;
  }
  isBackgroundComposer() {
    const e = this.environmentService.remoteAuthority;
    return e ? aG(e) !== void 0 : !1;
  }
  listenForPorts() {
    let e = this.getPortAutoFallbackNumber();
    if (e === 0) {
      this.portListener.value?.dispose();
      return;
    }
    this.procForwarder && !this.portListener.value && this.configurationService.getValue(EIe) === hWe ? this.portListener.value = this.remoteExplorerService.tunnelModel.onForwardPort(async () => {
      if (e = this.getPortAutoFallbackNumber(), e === 0) {
        this.portListener.value?.dispose();
        return;
      }
      Array.from(this.remoteExplorerService.tunnelModel.forwarded.values()).filter(t => t.source.source === yJt.Auto).length > e && (await this.configurationService.updateValue(EIe, K_r), this.notificationService.notify({
        message: k(8894, null),
        severity: Ws.Warning,
        actions: {
          primary: [new dr("switchBack", k(8895, null), void 0, !0, async () => {
            await this.configurationService.updateValue(EIe, hWe), await this.configurationService.updateValue(q_r, 0, 5), this.portListener.clear();
          }), new dr("showPortSourceSetting", k(8896, null), void 0, !0, async () => {
            await this.preferencesService.openSettings({
              query: "remote.autoForwardPortsSource"
            });
          })]
        }
      }));
    }) : this.portListener.clear();
  }
  setup(e) {
    const t = this.procForwarder?.forwarded,
      n = this.outputForwarder || this.procForwarder;
    this.procForwarder?.dispose(), this.procForwarder = void 0, this.outputForwarder?.dispose(), this.outputForwarder = void 0;
    const i = this.isBackgroundComposer();
    if (e?.os !== Wl.Linux) this.configurationService.inspect(EIe).default?.value !== z_r && yn.as(gu.Configuration).registerDefaultConfigurations([{
      overrides: {
        "remote.autoForwardPortsSource": z_r
      }
    }]), this.outputForwarder = this._register(new Rqp(this.terminalService, this.notificationService, this.openerService, this.externalOpenerService, this.remoteExplorerService, this.configurationService, this.debugService, this.tunnelService, this.hostService, this.logService, this.contextKeyService, () => !1));else {
      const r = () => i || this.configurationService.getValue(EIe) === hWe;
      r() ? this.procForwarder = this._register(new Mqp({
        isBackgroundComposer: i
      }, !1, t, !n, this.configurationService, this.remoteExplorerService, this.notificationService, this.openerService, this.externalOpenerService, this.tunnelService, this.hostService, this.logService, this.contextKeyService)) : this.configurationService.getValue(EIe) === K_r && (this.procForwarder = this._register(new Mqp({
        isBackgroundComposer: i
      }, !0, t, !n, this.configurationService, this.remoteExplorerService, this.notificationService, this.openerService, this.externalOpenerService, this.tunnelService, this.hostService, this.logService, this.contextKeyService))), this.outputForwarder = this._register(new Rqp(this.terminalService, this.notificationService, this.openerService, this.externalOpenerService, this.remoteExplorerService, this.configurationService, this.debugService, this.tunnelService, this.hostService, this.logService, this.contextKeyService, r));
    }
    this.listenForPorts();
  }
};
Cia = re([C(0, Af), C(1, pi), C(2, zs), C(3, k_r), C(4, IL), C(5, nr), C(6, Tn), C(7, Une), C(8, nu), C(9, Jd), C(10, hL), C(11, ec), C(12, Gn), C(13, _n), C(14, sg)], Cia);
var xqp = class qJm extends Ee {
  constructor(t, n, i, r, s, o, a, c) {
    super(), this.notificationService = t, this.remoteExplorerService = n, this.openerService = i, this.externalOpenerService = r, this.tunnelService = s, this.hostService = o, this.logService = a, this.contextKeyService = c, this.alreadyOpenedOnce = new Set(), this.lastNotifyTime = new Date(), this.lastNotifyTime.setFullYear(this.lastNotifyTime.getFullYear() - 1);
  }
  async doAction(t) {
    this.logService.trace(`ForwardedPorts: (OnAutoForwardedAction) Starting action for ${t[0]?.tunnelRemotePort}`), this.doActionTunnels = t;
    const n = await this.portNumberHeuristicDelay();
    if (this.logService.trace(`ForwardedPorts: (OnAutoForwardedAction) Heuristic chose ${n?.tunnelRemotePort}`), n) {
      const r = (await this.remoteExplorerService.tunnelModel.getAttributes([{
        port: n.tunnelRemotePort,
        host: n.tunnelRemoteHost
      }]))?.get(n.tunnelRemotePort)?.onAutoForward;
      switch (this.logService.trace(`ForwardedPorts: (OnAutoForwardedAction) onAutoForward action is ${r}`), r) {
        case pxt.OpenBrowserOnce:
          {
            if (this.alreadyOpenedOnce.has(n.localAddress)) break;
            this.alreadyOpenedOnce.add(n.localAddress);
          }
        case pxt.OpenBrowser:
          {
            const s = qR(n.tunnelRemoteHost, n.tunnelRemotePort);
            await sme.run(this.remoteExplorerService.tunnelModel, this.openerService, s);
            break;
          }
        case pxt.OpenPreview:
          {
            const s = qR(n.tunnelRemoteHost, n.tunnelRemotePort);
            await FIe.run(this.remoteExplorerService.tunnelModel, this.openerService, this.externalOpenerService, s);
            break;
          }
        case pxt.Silent:
          break;
        default:
          {
            const s = new Date().getTime() - this.lastNotifyTime.getTime();
            this.logService.trace(`ForwardedPorts: (OnAutoForwardedAction) time elapsed since last notification ${s} ms`), s > qJm.NOTIFY_COOL_DOWN && (await this.showNotification(n));
          }
      }
    }
  }
  hide(t) {
    this.doActionTunnels && (this.doActionTunnels = this.doActionTunnels.filter(n => !t.includes(n.tunnelRemotePort))), this.lastShownPort && t.indexOf(this.lastShownPort) >= 0 && this.lastNotification?.close();
  }
  async portNumberHeuristicDelay() {
    if (this.logService.trace("ForwardedPorts: (OnAutoForwardedAction) Starting heuristic delay"), !this.doActionTunnels || this.doActionTunnels.length === 0) return;
    this.doActionTunnels = this.doActionTunnels.sort((n, i) => n.tunnelRemotePort - i.tunnelRemotePort);
    const t = this.doActionTunnels.shift();
    return t.tunnelRemotePort % 1e3 === 0 ? (this.logService.trace(`ForwardedPorts: (OnAutoForwardedAction) Heuristic chose tunnel because % 1000: ${t.tunnelRemotePort}`), this.newerTunnel = t, t) : t.tunnelRemotePort < 1e4 && t.tunnelRemotePort !== 9229 ? (this.logService.trace(`ForwardedPorts: (OnAutoForwardedAction) Heuristic chose tunnel because < 10000: ${t.tunnelRemotePort}`), this.newerTunnel = t, t) : (this.logService.trace(`ForwardedPorts: (OnAutoForwardedAction) Waiting for "better" tunnel than ${t.tunnelRemotePort}`), this.newerTunnel = void 0, new Promise(n => {
      setTimeout(() => {
        this.newerTunnel ? n(void 0) : this.doActionTunnels?.includes(t) ? n(t) : n(void 0);
      }, 3e3);
    }));
  }
  async basicMessage(t) {
    const i = (await this.remoteExplorerService.tunnelModel.getAttributes([{
      host: t.tunnelRemoteHost,
      port: t.tunnelRemotePort
    }], !1))?.get(t.tunnelRemotePort)?.label;
    return k(8897, null, i ? ` (${i})` : "", t.tunnelRemotePort);
  }
  linkMessage() {
    return k(8898, null, `command:${wOe.ID}.focus`);
  }
  async showNotification(t) {
    if (!(await this.hostService.hadLastFocus())) return;
    this.lastNotification?.close();
    let n = await this.basicMessage(t);
    const i = [this.openBrowserChoice(t)];
    (!Fl || yPy.getValue(this.contextKeyService)) && i.push(this.openPreviewChoice(t)), t.tunnelLocalPort !== t.tunnelRemotePort && this.tunnelService.canElevate && this.tunnelService.isPortPrivileged(t.tunnelRemotePort) && (n += k(8899, null, t.tunnelRemotePort), i.unshift(this.elevateChoice(t))), t.privacy === Nte.Private && Fl && this.tunnelService.canChangePrivacy && i.push(this.makePublicChoice(t)), n += this.linkMessage(), this.lastNotification = this.notificationService.prompt(Ws.Info, n, i, {
      neverShowAgain: {
        id: "remote.tunnelsView.autoForwardNeverShow",
        isSecondary: !0
      }
    }), this.lastShownPort = t.tunnelRemotePort, this.lastNotifyTime = new Date(), this.lastNotification.onDidClose(() => {
      this.lastNotification = void 0, this.lastShownPort = void 0;
    });
  }
  makePublicChoice(t) {
    return {
      label: k(8900, null),
      run: async () => {
        const n = U4(this.remoteExplorerService.tunnelModel.forwarded, t.tunnelRemoteHost, t.tunnelRemotePort);
        return await this.remoteExplorerService.close({
          host: t.tunnelRemoteHost,
          port: t.tunnelRemotePort
        }, hOe.Other), this.remoteExplorerService.forward({
          remote: {
            host: t.tunnelRemoteHost,
            port: t.tunnelRemotePort
          },
          local: t.tunnelLocalPort,
          name: n?.name,
          elevateIfNeeded: !0,
          privacy: Nte.Public,
          source: n?.source
        });
      }
    };
  }
  openBrowserChoice(t) {
    const n = qR(t.tunnelRemoteHost, t.tunnelRemotePort);
    return {
      label: sme.LABEL,
      run: () => sme.run(this.remoteExplorerService.tunnelModel, this.openerService, n)
    };
  }
  openPreviewChoice(t) {
    const n = qR(t.tunnelRemoteHost, t.tunnelRemotePort);
    return {
      label: FIe.LABEL,
      run: () => FIe.run(this.remoteExplorerService.tunnelModel, this.openerService, this.externalOpenerService, n)
    };
  }
  elevateChoice(t) {
    return {
      label: k(8901, null, t.tunnelRemotePort),
      run: async () => {
        await this.remoteExplorerService.close({
          host: t.tunnelRemoteHost,
          port: t.tunnelRemotePort
        }, hOe.Other);
        const n = await this.remoteExplorerService.forward({
          remote: {
            host: t.tunnelRemoteHost,
            port: t.tunnelRemotePort
          },
          local: t.tunnelRemotePort,
          elevateIfNeeded: !0,
          source: oJo
        });
        !n || typeof n == "string" || (this.lastNotification?.close(), this.lastShownPort = n.tunnelRemotePort, this.lastNotification = this.notificationService.prompt(Ws.Info, (await this.basicMessage(n)) + this.linkMessage(), [this.openBrowserChoice(n), this.openPreviewChoice(t)], {
          neverShowAgain: {
            id: "remote.tunnelsView.autoForwardNeverShow",
            isSecondary: !0
          }
        }), this.lastNotification.onDidClose(() => {
          this.lastNotification = void 0, this.lastShownPort = void 0;
        }));
      }
    };
  }
};
xqp.NOTIFY_COOL_DOWN = 5e3;