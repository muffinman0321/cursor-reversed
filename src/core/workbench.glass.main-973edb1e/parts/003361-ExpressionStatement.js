(t => {
  t.ID = "remote.tunnel.label", t.LABEL = D(8975, null), t.COMMAND_ID_KEYWORD = "label";
  function e() {
    return async (n, i) => {
      const r = n.get(l3);
      let s;
      if (E3t(i)) s = i;else {
        const o = n.get(Dr).getContextKeyValue(sVi),
          a = o ? r.tunnelModel.forwarded.get(o) : void 0;
        if (a) {
          const l = n.get(e5);
          s = sue.createFromTunnel(r, l, a);
        }
      }
      if (s) {
        const o = s;
        return new Promise(a => {
          const l = o.name ? o.name : `${o.remotePort}`;
          r.setEditable(o, iue.Label, {
            onFinish: async (c, u) => {
              c = c.trim(), r.setEditable(o, iue.Label, null);
              const d = u && c !== l;
              d && (await r.tunnelModel.name(o.remoteHost, o.remotePort, c)), a(d ? {
                port: o.remotePort,
                label: c
              } : void 0);
            },
            validationMessage: () => null,
            placeholder: D(8976, null),
            startingValue: l
          });
        });
      }
    };
  }
  t.handler = e;
})(jpt || (jpt = {}));
var LGE = D(8977, null),
  Ejc = 65536,
  g0b = D(8978, null, Ejc),
  v0b = D(8979, null),
  OGE = D(8980, null),
  dQ;
(t => {
  t.INLINE_ID = "remote.tunnel.forwardInline", t.COMMANDPALETTE_ID = "remote.tunnel.forwardCommandPalette", t.LABEL = xt(9006, "Forward a Port"), t.TREEITEM_LABEL = D(8981, null);
  const e = D(8982, null);
  function n(o, a, l, c) {
    const u = vUn(l);
    if (u) {
      if (u.port >= Ejc) return {
        content: g0b,
        severity: ii.Error
      };
      if (c && a.isPortPrivileged(u.port)) return {
        content: v0b,
        severity: ii.Info
      };
      if (zU(o.tunnelModel.forwarded, u.host, u.port)) return {
        content: OGE,
        severity: ii.Error
      };
    } else return {
      content: LGE,
      severity: ii.Error
    };
    return null;
  }
  function i(o, a, l, c) {
    a ? typeof a == "string" && o.warn(D(8984, null, l, c, a)) : o.warn(D(8983, null, l, c));
  }
  function r() {
    return async (o, a) => {
      const l = o.get(l3),
        c = o.get($r),
        u = o.get(e5);
      l.setEditable(void 0, iue.New, {
        onFinish: async (d, h) => {
          l.setEditable(void 0, iue.New, null);
          let p;
          h && (p = vUn(d)) && l.forward({
            remote: {
              host: p.host,
              port: p.port
            },
            elevateIfNeeded: !0
          }).then(f => i(c, f, p.host, p.port));
        },
        validationMessage: d => n(l, u, d, u.canElevate),
        placeholder: e
      });
    };
  }
  t.inlineHandler = r;
  function s() {
    return async (o, a) => {
      const l = o.get(l3),
        c = o.get($r),
        u = o.get(bb),
        d = o.get(Pl),
        h = o.get(e5);
      await u.openView(uQe.ID, !0);
      const p = await d.input({
        prompt: e,
        validateInput: g => Promise.resolve(n(l, h, g, h.canElevate))
      });
      let f;
      p && (f = vUn(p)) && l.forward({
        remote: {
          host: f.host,
          port: f.port
        },
        elevateIfNeeded: !0
      }).then(g => i(c, g, f.host, f.port));
    };
  }
  t.commandPaletteHandler = s;
})(dQ || (dQ = {}));
function _0b(t, e, n) {
  const i = t.map(r => {
    const s = sue.createFromTunnel(e, n, r);
    return {
      label: s.label,
      description: s.processDescription,
      tunnel: s
    };
  });
  return i.length === 0 && i.push({
    label: D(8985, null, dQ.LABEL.value)
  }), i;
}
var W3e;
(t => {
  t.INLINE_ID = "remote.tunnel.closeInline", t.COMMANDPALETTE_ID = "remote.tunnel.closeCommandPalette", t.LABEL = xt(9007, "Stop Forwarding Port");
  function e() {
    return async (i, r) => {
      const s = i.get(Dr),
        o = i.get(l3);
      let a = [];
      const l = s.getContextKeyValue(h0b);
      if (l) l.forEach(c => {
        const u = o.tunnelModel.forwarded.get(c);
        u && a?.push(u);
      });else if (E3t(r)) a = [r];else {
        const c = s.getContextKeyValue(sVi),
          u = c ? o.tunnelModel.forwarded.get(c) : void 0;
        u && (a = [u]);
      }
      if (!(!a || a.length === 0)) return Promise.all(a.map(c => o.close({
        host: c.remoteHost,
        port: c.remotePort
      }, N1e.User)));
    };
  }
  t.inlineHandler = e;
  function n() {
    return async i => {
      const r = i.get(Pl),
        s = i.get(l3),
        o = i.get(e5),
        a = i.get(sr),
        l = _0b(Array.from(s.tunnelModel.forwarded.values()).filter(u => u.closeable), s, o),
        c = await r.pick(l, {
          placeHolder: D(8986, null)
        });
      c && c.tunnel ? await s.close({
        host: c.tunnel.remoteHost,
        port: c.tunnel.remotePort
      }, N1e.User) : c && (await a.executeCommand(dQ.COMMANDPALETTE_ID));
    };
  }
  t.commandPaletteHandler = n;
})(W3e || (W3e = {}));
var rIe;
(t => {
  t.ID = "remote.tunnel.open", t.LABEL = D(8987, null);
  function e() {
    return async (i, r) => {
      let s;
      if (E3t(r) ? s = WC(r.remoteHost, r.remotePort) : r.tunnelRemoteHost && r.tunnelRemotePort && (s = WC(r.tunnelRemoteHost, r.tunnelRemotePort)), s) {
        const o = i.get(l3).tunnelModel,
          a = i.get(oc);
        return n(o, a, s);
      }
    };
  }
  t.handler = e;
  function n(i, r, s) {
    const o = i.forwarded.get(s) || i.detected.get(s);
    return o ? r.open(o.localUri, {
      allowContributedOpeners: !1
    }) : Promise.resolve();
  }
  t.run = n;
})(rIe || (rIe = {}));
var w8e;
(t => {
  t.ID = "remote.tunnel.openPreview", t.LABEL = D(8988, null);
  function e() {
    return async (i, r) => {
      let s;
      if (E3t(r) ? s = WC(r.remoteHost, r.remotePort) : r.tunnelRemoteHost && r.tunnelRemotePort && (s = WC(r.tunnelRemoteHost, r.tunnelRemotePort)), s) {
        const o = i.get(l3).tunnelModel,
          a = i.get(oc),
          l = i.get(BVs);
        return n(o, a, l, s);
      }
    };
  }
  t.handler = e;
  async function n(i, r, s, o) {
    const a = i.forwarded.get(o) || i.detected.get(o);
    if (a) {
      const l = a.remoteHost.includes(":") ? `[${a.remoteHost}]` : a.remoteHost,
        c = st.parse(`http://${l}:${a.remotePort}`),
        u = await s.getOpener(a.localUri, {
          sourceUri: c
        }, Qs.None);
      return u ? u.openExternalUri(a.localUri, {
        sourceUri: c
      }, Qs.None) : r.open(a.localUri);
    }
    return Promise.resolve();
  }
  t.run = n;
})(w8e || (w8e = {}));
var EUn;
(t => {
  t.ID = "remote.tunnel.openCommandPalette", t.LABEL = D(8989, null);
  function e() {
    return async (n, i) => {
      const r = n.get(l3),
        s = n.get(e5),
        o = r.tunnelModel,
        a = n.get(Pl),
        l = n.get(oc),
        c = n.get(sr),
        u = [...o.forwarded, ...o.detected].map(h => {
          const p = sue.createFromTunnel(r, s, h[1]);
          return {
            label: p.label,
            description: p.processDescription,
            tunnel: p
          };
        });
      u.length === 0 ? u.push({
        label: D(8990, null)
      }) : u.push({
        label: D(8991, null)
      });
      const d = await a.pick(u, {
        placeHolder: D(8992, null)
      });
      if (d && d.tunnel) return rIe.run(o, l, WC(d.tunnel.remoteHost, d.tunnel.remotePort));
      if (d) return c.executeCommand(`${v3t}.focus`);
    };
  }
  t.handler = e;
})(EUn || (EUn = {}));
var G3e;
(t => {
  t.INLINE_ID = "remote.tunnel.copyAddressInline", t.COMMANDPALETTE_ID = "remote.tunnel.copyAddressCommandPalette", t.INLINE_LABEL = D(8993, null), t.COMMANDPALETTE_LABEL = D(8994, null);
  async function e(r, s, o) {
    const a = r.tunnelModel.address(o.remoteHost, o.remotePort);
    a && (await s.writeText(a.toString()));
  }
  function n() {
    return async (r, s) => {
      const o = r.get(l3);
      let a;
      if (E3t(s)) a = s;else {
        const l = r.get(Dr).getContextKeyValue(sVi);
        a = l ? o.tunnelModel.forwarded.get(l) : void 0;
      }
      if (a) return e(o, r.get(Wf), a);
    };
  }
  t.inlineHandler = n;
  function i() {
    return async (r, s) => {
      const o = r.get(Pl),
        a = r.get(l3),
        l = r.get(e5),
        c = r.get(sr),
        u = r.get(Wf),
        d = Array.from(a.tunnelModel.forwarded.values()).concat(Array.from(a.tunnelModel.detected.values())),
        h = await o.pick(_0b(d, a, l), {
          placeHolder: D(8995, null)
        });
      h && h.tunnel ? await e(a, u, h.tunnel) : h && (await c.executeCommand(dQ.COMMANDPALETTE_ID));
    };
  }
  t.commandPaletteHandler = i;
})(G3e || (G3e = {}));
var IUn;
(t => {
  t.ID = "remote.tunnel.changeLocalPort", t.LABEL = D(8996, null);
  function e(i, r, s) {
    if (r.match(/^[0-9]+$/)) {
      if (Number(r) >= Ejc) return {
        content: g0b,
        severity: ii.Error
      };
      if (s && i.isPortPrivileged(Number(r))) return {
        content: v0b,
        severity: ii.Info
      };
    } else return {
      content: D(8997, null),
      severity: ii.Error
    };
    return null;
  }
  function n() {
    return async (i, r) => {
      const s = i.get(l3),
        o = i.get($r),
        a = i.get(e5);
      let l;
      if (E3t(r)) l = r;else {
        const c = i.get(Dr).getContextKeyValue(sVi),
          u = c ? s.tunnelModel.forwarded.get(c) : void 0;
        if (u) {
          const d = i.get(e5);
          l = sue.createFromTunnel(s, d, u);
        }
      }
      if (l) {
        const c = l;
        s.setEditable(c, iue.LocalPort, {
          onFinish: async (u, d) => {
            if (s.setEditable(c, iue.LocalPort, null), d) {
              await s.close({
                host: c.remoteHost,
                port: c.remotePort
              }, N1e.Other);
              const h = Number(u),
                p = await s.forward({
                  remote: {
                    host: c.remoteHost,
                    port: c.remotePort
                  },
                  local: h,
                  name: c.name,
                  elevateIfNeeded: !0,
                  source: c.source
                });
              p && typeof p != "string" && p.tunnelLocalPort !== h && o.warn(D(8998, null, u, p.tunnelLocalPort ?? p.localAddress));
            }
          },
          validationMessage: u => e(a, u, a.canElevate),
          placeholder: D(8999, null)
        });
      }
    };
  }
  t.handler = n;
})(IUn || (IUn = {}));
var Ijc;
(t => {
  function e(n) {
    return async (i, r) => {
      if (E3t(r)) {
        const s = i.get(l3);
        return await s.close({
          host: r.remoteHost,
          port: r.remotePort
        }, N1e.Other), s.forward({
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
  t.handler = e;
})(Ijc || (Ijc = {}));
var dQe;
(t => {
  t.ID_HTTP = "remote.tunnel.setProtocolHttp", t.ID_HTTPS = "remote.tunnel.setProtocolHttps", t.LABEL_HTTP = D(9e3, null), t.LABEL_HTTPS = D(9001, null);
  async function e(r, s, o, a) {
    if (E3t(r)) {
      const l = {
          protocol: s
        },
        c = a.remoteAuthority ? 4 : 3;
      return o.tunnelModel.configPortsAttributes.addAttributes(r.remotePort, l, c);
    }
  }
  function n() {
    return async (r, s) => e(s, lU.Http, r.get(l3), r.get(cs));
  }
  t.handlerHttp = n;
  function i() {
    return async (r, s) => e(s, lU.Https, r.get(l3), r.get(cs));
  }
  t.handlerHttps = i;
})(dQe || (dQe = {}));
var xjc = 10,
  fsn = iVi.isEqualTo(D7.Forwarded),
  gsn = ft.or(fsn, iVi.isEqualTo(D7.Detected)),
  I3t = p0b.isEqualTo(void 0);
Ga.registerCommandAndKeybindingRule({
  id: jpt.ID,
  weight: 200 + xjc,
  when: ft.and(VKs, fsn, I3t),
  primary: Xe.F2,
  mac: {
    primary: Xe.Enter
  },
  handler: jpt.handler()
}), us.registerCommand(dQ.INLINE_ID, dQ.inlineHandler()), us.registerCommand(dQ.COMMANDPALETTE_ID, dQ.commandPaletteHandler()), Ga.registerCommandAndKeybindingRule({
  id: W3e.INLINE_ID,
  weight: 200 + xjc,
  when: ft.and(rVi, VKs),
  primary: Xe.Delete,
  mac: {
    primary: dt.CtrlCmd | Xe.Backspace,
    secondary: [Xe.Delete]
  },
  handler: W3e.inlineHandler()
}), us.registerCommand(W3e.COMMANDPALETTE_ID, W3e.commandPaletteHandler()), us.registerCommand(rIe.ID, rIe.handler()), us.registerCommand(w8e.ID, w8e.handler()), us.registerCommand(EUn.ID, EUn.handler()), Ga.registerCommandAndKeybindingRule({
  id: G3e.INLINE_ID,
  weight: 200 + xjc,
  when: ft.and(VKs, gsn, I3t),
  primary: dt.CtrlCmd | Xe.KeyC,
  handler: G3e.inlineHandler()
}), us.registerCommand(G3e.COMMANDPALETTE_ID, G3e.commandPaletteHandler()), us.registerCommand(IUn.ID, IUn.handler()), us.registerCommand(dQe.ID_HTTP, dQe.handlerHttp()), us.registerCommand(dQe.ID_HTTPS, dQe.handlerHttps()), Gi.appendMenuItem(Nt.CommandPalette, {
  command: {
    id: W3e.COMMANDPALETTE_ID,
    title: W3e.LABEL
  },
  when: f3t
}), Gi.appendMenuItem(Nt.CommandPalette, {
  command: {
    id: dQ.COMMANDPALETTE_ID,
    title: dQ.LABEL
  },
  when: f3t
}), Gi.appendMenuItem(Nt.CommandPalette, {
  command: {
    id: G3e.COMMANDPALETTE_ID,
    title: G3e.COMMANDPALETTE_LABEL
  },
  when: f3t
}), Gi.appendMenuItem(Nt.CommandPalette, {
  command: {
    id: EUn.ID,
    title: EUn.LABEL
  },
  when: f3t
}), Gi.appendMenuItem(Nt.TunnelContext, {
  group: "._open",
  order: 0,
  command: {
    id: rIe.ID,
    title: rIe.LABEL
  },
  when: ft.and(gsn, I3t)
}), Gi.appendMenuItem(Nt.TunnelContext, {
  group: "._open",
  order: 1,
  command: {
    id: w8e.ID,
    title: w8e.LABEL
  },
  when: ft.and(gsn, I3t)
}), Gi.appendMenuItem(Nt.TunnelContext, {
  group: "0_manage",
  order: 1,
  command: {
    id: jpt.ID,
    title: jpt.LABEL,
    icon: u0b
  },
  when: ft.and(fsn, I3t)
}), Gi.appendMenuItem(Nt.TunnelContext, {
  group: "2_localaddress",
  order: 0,
  command: {
    id: G3e.INLINE_ID,
    title: G3e.INLINE_LABEL
  },
  when: ft.and(gsn, I3t)
}), Gi.appendMenuItem(Nt.TunnelContext, {
  group: "2_localaddress",
  order: 1,
  command: {
    id: IUn.ID,
    title: IUn.LABEL
  },
  when: ft.and(fsn, m0b, I3t)
}), Gi.appendMenuItem(Nt.TunnelContext, {
  group: "2_localaddress",
  order: 2,
  submenu: Nt.TunnelPrivacy,
  title: D(9002, null),
  when: ft.and(fsn, d0b)
}), Gi.appendMenuItem(Nt.TunnelContext, {
  group: "2_localaddress",
  order: 3,
  submenu: Nt.TunnelProtocol,
  title: D(9003, null),
  when: ft.and(fsn, I3t, f0b)
}), Gi.appendMenuItem(Nt.TunnelContext, {
  group: "3_forward",
  order: 0,
  command: {
    id: W3e.INLINE_ID,
    title: W3e.LABEL
  },
  when: rVi
}), Gi.appendMenuItem(Nt.TunnelContext, {
  group: "3_forward",
  order: 1,
  command: {
    id: dQ.INLINE_ID,
    title: dQ.LABEL
  }
}), Gi.appendMenuItem(Nt.TunnelProtocol, {
  order: 0,
  command: {
    id: dQe.ID_HTTP,
    title: dQe.LABEL_HTTP,
    toggled: zKs.isEqualTo(lU.Http)
  }
}), Gi.appendMenuItem(Nt.TunnelProtocol, {
  order: 1,
  command: {
    id: dQe.ID_HTTPS,
    title: dQe.LABEL_HTTPS,
    toggled: zKs.isEqualTo(lU.Https)
  }
}), Gi.appendMenuItem(Nt.TunnelPortInline, {
  group: "0_manage",
  order: 0,
  command: {
    id: dQ.INLINE_ID,
    title: dQ.TREEITEM_LABEL,
    icon: _GE
  },
  when: iVi.isEqualTo(D7.Candidate)
}), Gi.appendMenuItem(Nt.TunnelPortInline, {
  group: "0_manage",
  order: 4,
  command: {
    id: jpt.ID,
    title: jpt.LABEL,
    icon: u0b
  },
  when: fsn
}), Gi.appendMenuItem(Nt.TunnelPortInline, {
  group: "0_manage",
  order: 5,
  command: {
    id: W3e.INLINE_ID,
    title: W3e.LABEL,
    icon: bGE
  },
  when: rVi
}), Gi.appendMenuItem(Nt.TunnelLocalAddressInline, {
  order: -1,
  command: {
    id: G3e.INLINE_ID,
    title: G3e.INLINE_LABEL,
    icon: kGE
  },
  when: gsn
}), Gi.appendMenuItem(Nt.TunnelLocalAddressInline, {
  order: 0,
  command: {
    id: rIe.ID,
    title: rIe.LABEL,
    icon: yGE
  },
  when: gsn
}), Gi.appendMenuItem(Nt.TunnelLocalAddressInline, {
  order: 1,
  command: {
    id: w8e.ID,
    title: w8e.LABEL,
    icon: SGE
  },
  when: gsn
}), bn("ports.iconRunningProcessForeground", dng, D(9004, null)), Vi(), ao(), To(), fL(), E(), qt(), Ve(), Da(), Xn();
var vsn = class uln extends at {
  constructor(e, n) {
    super(), this._onDidMatchLocalUrl = this._register(new Ze()), this.onDidMatchLocalUrl = this._onDidMatchLocalUrl.event, this.listeners = new Map(), this.terminalDataWorkers = this._register(new ua()), this.replPositions = new Map(), e.instances.forEach(i => {
      this.registerTerminalInstance(i);
    }), this._register(e.onDidCreateInstance(i => {
      this.registerTerminalInstance(i);
    })), this._register(e.onDidDisposeInstance(i => {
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
  registerTerminalInstance(e) {
    uln.excludeTerminals.includes(e.title) || this.listeners.set(e, e.onData(n => {
      this.getOrCreateWorker(e).work(n);
    }));
  }
  getOrCreateWorker(e) {
    let n = this.terminalDataWorkers.get(e);
    return n || (n = new Xpn(i => this.processTerminalData(i), uln.dataDebounceTimeout), this.terminalDataWorkers.set(e, n)), n;
  }
  processTerminalData(e) {
    e.reduce((i, r) => i + r.length, 0) > uln.maxDataLength || this.processData(e.join(""));
  }
  processNewReplElements(e) {
    const n = this.replPositions.get(e.getId()),
      i = e.getReplElements();
    if (this.replPositions.set(e.getId(), {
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
    for (const e of this.listeners.values()) e.dispose();
  }
  processData(e) {
    e = kei(e);
    const n = e.match(uln.localUrlRegex) || [];
    if (n && n.length > 0) n.forEach(i => {
      let r;
      try {
        r = new URL(i);
      } catch {}
      if (r) {
        const s = i.match(uln.extractPortRegex),
          o = parseFloat(r.port ? r.port : s ? s[2] : "NaN");
        if (!isNaN(o) && Number.isInteger(o) && o > 0 && o <= 65535) {
          let a = r.hostname;
          if (a !== "0.0.0.0" && a !== "127.0.0.1" && (a = "localhost"), o !== 9229 && e.startsWith("Debugger listening on")) return;
          this._onDidMatchLocalUrl.fire({
            port: o,
            host: a
          });
        }
      }
    });else {
      const i = e.match(uln.localPythonServerRegex);
      i && i.length === 3 && this._onDidMatchLocalUrl.fire({
        host: i[1],
        port: Number(i[2])
      });
    }
  }
};
vsn.dataDebounceTimeout = 500, vsn.maxDataLength = 1e4, vsn.localUrlRegex = /\b\w{0,20}(?::\/\/)?(?:localhost|127\.0\.0\.1|0\.0\.0\.0|:\d{2,5})[\w\-\.\~:\/\?\#[\]\@!\$&\(\)\*\+\,\;\=]*/gim, vsn.extractPortRegex = /(localhost|127\.0\.0\.1|0\.0\.0\.0):(\d{1,5})/, vsn.localPythonServerRegex = /HTTP\son\s(127\.0\.0\.1|0\.0\.0\.0)\sport\s(\d+)/, vsn.excludeTerminals = ["Dev Containers"];
var FGE = vsn;
rb(), Gs(), kc(), xv(), If(), Ri(), PO(), US(), qt(), bd(), Jf(), Xi(), gu(), jM(), er(), mp();
var xUn = "workbench.view.remote",
  Ajc = class extends at {
    constructor(t, e, n, i, r, s) {
      super(), this.contextKeyService = t, this.environmentService = e, this.remoteExplorerService = n, this.tunnelService = i, this.activityService = r, this.statusbarService = s, this.contextKeyListener = this._register(new ei()), this.tunnelViewRegistration = this._register(new ei()), this.activityBadge = this._register(new ei()), this.hasPortsInSession = !1, this._register(Ui.as(uC.ViewsRegistry).registerViewWelcomeContent(v3t, {
        content: this.environmentService.remoteAuthority ? D(8887, null, `command:${dQ.INLINE_ID}`) : D(8888, null, `command:${dQ.INLINE_ID}`)
      })), this.enableBadgeAndStatusBar(), this.enableForwardedPortsFeatures(), this.environmentService.remoteAuthority || this._register(sn.once(this.tunnelService.onTunnelOpened)(() => {
        this.hasPortsInSession = !0;
      }));
    }
    async getViewContainer() {
      return Ui.as(uC.ViewContainersRegistry).registerViewContainer({
        id: w8c,
        title: xt(8902, "Ports"),
        icon: l0b,
        ctorDescriptor: new qp(Bpt, [w8c, {
          mergeViewWithContainerWhenSingleView: !0
        }]),
        storageId: w8c,
        hideIfEmpty: !0,
        order: 5
      }, 1);
    }
    async enableForwardedPortsFeatures() {
      this.contextKeyListener.clear();
      const t = !!Rzi.getValue(this.contextKeyService),
        e = !!f3t.getValue(this.contextKeyService);
      if (t || e) {
        e || this.contextKeyService.createKey(f3t.key, !0);
        const n = await this.getViewContainer();
        if (this._store.isDisposed) return;
        const i = Ui.as(uC.ViewsRegistry);
        if (n && (this.remoteExplorerService.enablePortsFeatures(!t), i.getView(v3t) === null)) {
          const r = new NGE(new wjc(this.remoteExplorerService, this.tunnelService), this.environmentService);
          i.registerViews([r], n), this.tunnelViewRegistration.value = On(() => i.deregisterViews([r], n));
        }
      } else this.contextKeyListener.value = this.contextKeyService.onDidChangeContext(n => {
        n.affectsSome(new Set([...Rzi.keys(), ...f3t.keys()])) && this.enableForwardedPortsFeatures();
      });
    }
    enableBadgeAndStatusBar() {
      const t = this._register(new ei());
      t.value = Ui.as(uC.ViewsRegistry).onViewsRegistered(e => {
        e.find(n => n.views.find(i => i.id === v3t)) && (this._register(sn.debounce(this.remoteExplorerService.tunnelModel.onForwardPort, (n, i) => i, 50)(() => {
          this.updateActivityBadge(), this.updateStatusBar();
        })), this._register(sn.debounce(this.remoteExplorerService.tunnelModel.onClosePort, (n, i) => i, 50)(() => {
          this.updateActivityBadge(), this.updateStatusBar();
        })), this.updateActivityBadge(), this.updateStatusBar(), t.clear());
      });
    }
    async updateActivityBadge() {
      this.remoteExplorerService.tunnelModel.forwarded.size > 0 ? this.activityBadge.value = this.activityService.showViewActivity(v3t, {
        badge: new g8e(this.remoteExplorerService.tunnelModel.forwarded.size, t => t === 1 ? D(8889, null) : D(8890, null, t))
      }) : this.activityBadge.clear();
    }
    updateStatusBar() {
      !this.environmentService.remoteAuthority && !this.hasPortsInSession || (this.entryAccessor ? this.entryAccessor.update(this.entry) : this._register(this.entryAccessor = this.statusbarService.addEntry(this.entry, "status.forwardedPorts", 0, 40)));
    }
    get entry() {
      let t;
      const e = this.remoteExplorerService.tunnelModel.forwarded.size + this.remoteExplorerService.tunnelModel.detected.size,
        n = `${e}`;
      if (e === 0) t = D(8891, null);else {
        const i = Array.from(this.remoteExplorerService.tunnelModel.forwarded.values());
        i.push(...Array.from(this.remoteExplorerService.tunnelModel.detected.values())), t = D(8892, null, i.map(r => r.remotePort).join(", "));
      }
      return {
        name: D(8893, null),
        text: `$(radio-tower) ${n}`,
        ariaLabel: t,
        tooltip: t,
        command: `${v3t}.focus`
      };
    }
  };
Ajc = Ae([F(0, Dr), F(1, cs), F(2, l3), F(3, e5), F(4, Ere), F(5, zD)], Ajc);
var Rjc = class {
  constructor(t, e) {
    this.remoteExplorerService = t, this.logService = e, this.remoteExplorerService.tunnelModel.environmentTunnelsSet ? this.restore() : sn.once(this.remoteExplorerService.tunnelModel.onEnvironmentTunnelsSet)(async () => {
      await this.restore();
    });
  }
  async restore() {
    return this.logService.trace("ForwardedPorts: Doing first restore."), this.remoteExplorerService.restore();
  }
};
Rjc = Ae([F(0, l3), F(1, Ni)], Rjc);
var Pjc = class extends at {
  constructor(t, e, n, i, r, s, o, a, l, c, u, d, h, p, f) {
    super(), this.terminalService = t, this.notificationService = e, this.openerService = n, this.externalOpenerService = i, this.remoteExplorerService = r, this.environmentService = s, this.contextKeyService = o, this.configurationService = a, this.debugService = l, this.tunnelService = u, this.hostService = d, this.logService = h, this.storageService = p, this.preferencesService = f, this.portListener = this._register(new ei()), s.remoteAuthority && (a.whenRemoteConfigurationLoaded().then(() => c.getEnvironment()).then(g => {
      this.setup(g), this._register(a.onDidChangeConfiguration(_ => {
        _.affectsConfiguration(y8e) ? this.setup(g) : _.affectsConfiguration(nKs) && !this.portListener.value && this.listenForPorts();
      }));
    }), this.storageService.getBoolean("processPortForwardingFallback", 1, !0) || this.configurationService.updateValue(nKs, 0, 5));
  }
  getPortAutoFallbackNumber() {
    if (this.isBackgroundComposer()) return 0;
    const e = this.configurationService.inspect(nKs);
    if (e.value !== void 0 && (e.value === 0 || e.value !== e.defaultValue)) return e.value;
    const n = this.configurationService.inspect(y8e);
    return n.applicationValue === Mpt || n.userValue === Mpt || n.userLocalValue === Mpt || n.userRemoteValue === Mpt || n.workspaceFolderValue === Mpt || n.workspaceValue === Mpt ? 0 : e.value ?? 20;
  }
  isBackgroundComposer() {
    const t = this.environmentService.remoteAuthority;
    return t ? pF(t) !== void 0 : !1;
  }
  listenForPorts() {
    let t = this.getPortAutoFallbackNumber();
    if (t === 0) {
      this.portListener.value?.dispose();
      return;
    }
    this.procForwarder && !this.portListener.value && this.configurationService.getValue(y8e) === Mpt ? this.portListener.value = this.remoteExplorerService.tunnelModel.onForwardPort(async () => {
      if (t = this.getPortAutoFallbackNumber(), t === 0) {
        this.portListener.value?.dispose();
        return;
      }
      Array.from(this.remoteExplorerService.tunnelModel.forwarded.values()).filter(e => e.source.source === Jrn.Auto).length > t && (await this.configurationService.updateValue(y8e, rKs), this.notificationService.notify({
        message: D(8894, null),
        severity: Wa.Warning,
        actions: {
          primary: [new rl("switchBack", D(8895, null), void 0, !0, async () => {
            await this.configurationService.updateValue(y8e, Mpt), await this.configurationService.updateValue(nKs, 0, 5), this.portListener.clear();
          }), new rl("showPortSourceSetting", D(8896, null), void 0, !0, async () => {
            await this.preferencesService.openSettings({
              query: "remote.autoForwardPortsSource"
            });
          })]
        }
      }));
    }) : this.portListener.clear();
  }
  setup(t) {
    const e = this.procForwarder?.forwarded,
      n = this.outputForwarder || this.procForwarder;
    this.procForwarder?.dispose(), this.procForwarder = void 0, this.outputForwarder?.dispose(), this.outputForwarder = void 0;
    const i = this.isBackgroundComposer();
    if (t?.os !== Ju.Linux) this.configurationService.inspect(y8e).default?.value !== iKs && Ui.as(_p.Configuration).registerDefaultConfigurations([{
      overrides: {
        "remote.autoForwardPortsSource": iKs
      }
    }]), this.outputForwarder = this._register(new S0b(this.terminalService, this.notificationService, this.openerService, this.externalOpenerService, this.remoteExplorerService, this.configurationService, this.debugService, this.tunnelService, this.hostService, this.logService, this.contextKeyService, () => !1));else {
      const r = () => i || this.configurationService.getValue(y8e) === Mpt;
      r() ? this.procForwarder = this._register(new k0b({
        isBackgroundComposer: i
      }, !1, e, !n, this.configurationService, this.remoteExplorerService, this.notificationService, this.openerService, this.externalOpenerService, this.tunnelService, this.hostService, this.logService, this.contextKeyService)) : this.configurationService.getValue(y8e) === rKs && (this.procForwarder = this._register(new k0b({
        isBackgroundComposer: i
      }, !0, e, !n, this.configurationService, this.remoteExplorerService, this.notificationService, this.openerService, this.externalOpenerService, this.tunnelService, this.hostService, this.logService, this.contextKeyService))), this.outputForwarder = this._register(new S0b(this.terminalService, this.notificationService, this.openerService, this.externalOpenerService, this.remoteExplorerService, this.configurationService, this.debugService, this.tunnelService, this.hostService, this.logService, this.contextKeyService, r));
    }
    this.listenForPorts();
  }
};
Pjc = Ae([F(0, uy), F(1, $r), F(2, oc), F(3, BVs), F(4, l3), F(5, cs), F(6, Dr), F(7, Fpt), F(8, zzi), F(9, Fh), F(10, e5), F(11, Ec), F(12, Ni), F(13, yi), F(14, xy)], Pjc);
var b0b = class Bmy extends at {
  constructor(e, n, i, r, s, o, a, l) {
    super(), this.notificationService = e, this.remoteExplorerService = n, this.openerService = i, this.externalOpenerService = r, this.tunnelService = s, this.hostService = o, this.logService = a, this.contextKeyService = l, this.alreadyOpenedOnce = new Set(), this.lastNotifyTime = new Date(), this.lastNotifyTime.setFullYear(this.lastNotifyTime.getFullYear() - 1);
  }
  async doAction(e) {
    this.logService.trace(`ForwardedPorts: (OnAutoForwardedAction) Starting action for ${e[0]?.tunnelRemotePort}`), this.doActionTunnels = e;
    const n = await this.portNumberHeuristicDelay();
    if (this.logService.trace(`ForwardedPorts: (OnAutoForwardedAction) Heuristic chose ${n?.tunnelRemotePort}`), n) {
      const r = (await this.remoteExplorerService.tunnelModel.getAttributes([{
        port: n.tunnelRemotePort,
        host: n.tunnelRemoteHost
      }]))?.get(n.tunnelRemotePort)?.onAutoForward;
      switch (this.logService.trace(`ForwardedPorts: (OnAutoForwardedAction) onAutoForward action is ${r}`), r) {
        case g3t.OpenBrowserOnce:
          {
            if (this.alreadyOpenedOnce.has(n.localAddress)) break;
            this.alreadyOpenedOnce.add(n.localAddress);
          }
        case g3t.OpenBrowser:
          {
            const s = WC(n.tunnelRemoteHost, n.tunnelRemotePort);
            await rIe.run(this.remoteExplorerService.tunnelModel, this.openerService, s);
            break;
          }
        case g3t.OpenPreview:
          {
            const s = WC(n.tunnelRemoteHost, n.tunnelRemotePort);
            await w8e.run(this.remoteExplorerService.tunnelModel, this.openerService, this.externalOpenerService, s);
            break;
          }
        case g3t.Silent:
          break;
        default:
          {
            const s = new Date().getTime() - this.lastNotifyTime.getTime();
            this.logService.trace(`ForwardedPorts: (OnAutoForwardedAction) time elapsed since last notification ${s} ms`), s > Bmy.NOTIFY_COOL_DOWN && (await this.showNotification(n));
          }
      }
    }
  }
  hide(e) {
    this.doActionTunnels && (this.doActionTunnels = this.doActionTunnels.filter(n => !e.includes(n.tunnelRemotePort))), this.lastShownPort && e.indexOf(this.lastShownPort) >= 0 && this.lastNotification?.close();
  }
  async portNumberHeuristicDelay() {
    if (this.logService.trace("ForwardedPorts: (OnAutoForwardedAction) Starting heuristic delay"), !this.doActionTunnels || this.doActionTunnels.length === 0) return;
    this.doActionTunnels = this.doActionTunnels.sort((n, i) => n.tunnelRemotePort - i.tunnelRemotePort);
    const e = this.doActionTunnels.shift();
    return e.tunnelRemotePort % 1e3 === 0 ? (this.logService.trace(`ForwardedPorts: (OnAutoForwardedAction) Heuristic chose tunnel because % 1000: ${e.tunnelRemotePort}`), this.newerTunnel = e, e) : e.tunnelRemotePort < 1e4 && e.tunnelRemotePort !== 9229 ? (this.logService.trace(`ForwardedPorts: (OnAutoForwardedAction) Heuristic chose tunnel because < 10000: ${e.tunnelRemotePort}`), this.newerTunnel = e, e) : (this.logService.trace(`ForwardedPorts: (OnAutoForwardedAction) Waiting for "better" tunnel than ${e.tunnelRemotePort}`), this.newerTunnel = void 0, new Promise(n => {
      setTimeout(() => {
        this.newerTunnel ? n(void 0) : this.doActionTunnels?.includes(e) ? n(e) : n(void 0);
      }, 3e3);
    }));
  }
  async basicMessage(e) {
    const i = (await this.remoteExplorerService.tunnelModel.getAttributes([{
      host: e.tunnelRemoteHost,
      port: e.tunnelRemotePort
    }], !1))?.get(e.tunnelRemotePort)?.label;
    return D(8897, null, i ? ` (${i})` : "", e.tunnelRemotePort);
  }
  linkMessage() {
    return D(8898, null, `command:${uQe.ID}.focus`);
  }
  async showNotification(e) {
    if (!(await this.hostService.hadLastFocus())) return;
    this.lastNotification?.close();
    let n = await this.basicMessage(e);
    const i = [this.openBrowserChoice(e)];
    (!ih || TGE.getValue(this.contextKeyService)) && i.push(this.openPreviewChoice(e)), e.tunnelLocalPort !== e.tunnelRemotePort && this.tunnelService.canElevate && this.tunnelService.isPortPrivileged(e.tunnelRemotePort) && (n += D(8899, null, e.tunnelRemotePort), i.unshift(this.elevateChoice(e))), e.privacy === xpe.Private && ih && this.tunnelService.canChangePrivacy && i.push(this.makePublicChoice(e)), n += this.linkMessage(), this.lastNotification = this.notificationService.prompt(Wa.Info, n, i, {
      neverShowAgain: {
        id: "remote.tunnelsView.autoForwardNeverShow",
        isSecondary: !0
      }
    }), this.lastShownPort = e.tunnelRemotePort, this.lastNotifyTime = new Date(), this.lastNotification.onDidClose(() => {
      this.lastNotification = void 0, this.lastShownPort = void 0;
    });
  }
  makePublicChoice(e) {
    return {
      label: D(8900, null),
      run: async () => {
        const n = zU(this.remoteExplorerService.tunnelModel.forwarded, e.tunnelRemoteHost, e.tunnelRemotePort);
        return await this.remoteExplorerService.close({
          host: e.tunnelRemoteHost,
          port: e.tunnelRemotePort
        }, N1e.Other), this.remoteExplorerService.forward({
          remote: {
            host: e.tunnelRemoteHost,
            port: e.tunnelRemotePort
          },
          local: e.tunnelLocalPort,
          name: n?.name,
          elevateIfNeeded: !0,
          privacy: xpe.Public,
          source: n?.source
        });
      }
    };
  }
  openBrowserChoice(e) {
    const n = WC(e.tunnelRemoteHost, e.tunnelRemotePort);
    return {
      label: rIe.LABEL,
      run: () => rIe.run(this.remoteExplorerService.tunnelModel, this.openerService, n)
    };
  }
  openPreviewChoice(e) {
    const n = WC(e.tunnelRemoteHost, e.tunnelRemotePort);
    return {
      label: w8e.LABEL,
      run: () => w8e.run(this.remoteExplorerService.tunnelModel, this.openerService, this.externalOpenerService, n)
    };
  }
  elevateChoice(e) {
    return {
      label: D(8901, null, e.tunnelRemotePort),
      run: async () => {
        await this.remoteExplorerService.close({
          host: e.tunnelRemoteHost,
          port: e.tunnelRemotePort
        }, N1e.Other);
        const n = await this.remoteExplorerService.forward({
          remote: {
            host: e.tunnelRemoteHost,
            port: e.tunnelRemotePort
          },
          local: e.tunnelRemotePort,
          elevateIfNeeded: !0,
          source: eKs
        });
        !n || typeof n == "string" || (this.lastNotification?.close(), this.lastShownPort = n.tunnelRemotePort, this.lastNotification = this.notificationService.prompt(Wa.Info, (await this.basicMessage(n)) + this.linkMessage(), [this.openBrowserChoice(n), this.openPreviewChoice(e)], {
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
b0b.NOTIFY_COOL_DOWN = 5e3;