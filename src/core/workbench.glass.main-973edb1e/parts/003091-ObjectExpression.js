{
          key: "_negotiateVeNCryptAuth",
          value: function () {
            if (this._rfbVeNCryptState == 0) {
              if (this._sock.rQwait("vencrypt version", 2)) return !1;
              var He = this._sock.rQshift8(),
                Ne = this._sock.rQshift8();
              if (!(He == 0 && Ne == 2)) return this._fail("Unsupported VeNCrypt version " + He + "." + Ne);
              this._sock.sQpush8(0), this._sock.sQpush8(2), this._sock.flush(), this._rfbVeNCryptState = 1;
            }
            if (this._rfbVeNCryptState == 1) {
              if (this._sock.rQwait("vencrypt ack", 1)) return !1;
              var tt = this._sock.rQshift8();
              if (tt != 0) return this._fail("VeNCrypt failure " + tt);
              this._rfbVeNCryptState = 2;
            }
            if (this._rfbVeNCryptState == 2) {
              if (this._sock.rQwait("vencrypt subtypes length", 1)) return !1;
              var ot = this._sock.rQshift8();
              if (ot < 1) return this._fail("VeNCrypt subtypes empty");
              this._rfbVeNCryptSubtypesLength = ot, this._rfbVeNCryptState = 3;
            }
            if (this._rfbVeNCryptState == 3) {
              if (this._sock.rQwait("vencrypt subtypes", 4 * this._rfbVeNCryptSubtypesLength)) return !1;
              for (var gt = [], pt = 0; pt < this._rfbVeNCryptSubtypesLength; pt++) gt.push(this._sock.rQshift32());
              this._rfbAuthScheme = -1;
              for (var mt = 0, bt = gt; mt < bt.length; mt++) {
                var It = bt[mt];
                if (It !== Le && this._isSupportedSecurityType(It)) {
                  this._rfbAuthScheme = It;
                  break;
                }
              }
              return this._rfbAuthScheme === -1 ? this._fail("Unsupported security types (types: " + gt + ")") : (this._sock.sQpush32(this._rfbAuthScheme), this._sock.flush(), this._rfbVeNCryptState = 4, !0);
            }
          }
        }, {
          key: "_negotiatePlainAuth",
          value: function () {
            if (this._rfbCredentials.username === void 0 || this._rfbCredentials.password === void 0) return this.dispatchEvent(new CustomEvent("credentialsrequired", {
              detail: {
                types: ["username", "password"]
              }
            })), !1;
            var He = (0, r.encodeUTF8)(this._rfbCredentials.username),
              Ne = (0, r.encodeUTF8)(this._rfbCredentials.password);
            return this._sock.sQpush32(He.length), this._sock.sQpush32(Ne.length), this._sock.sQpushString(He), this._sock.sQpushString(Ne), this._sock.flush(), this._rfbInitState = "SecurityResult", !0;
          }
        }, {
          key: "_negotiateStdVNCAuth",
          value: function () {
            if (this._sock.rQwait("auth challenge", 16)) return !1;
            if (this._rfbCredentials.password === void 0) return this.dispatchEvent(new CustomEvent("credentialsrequired", {
              detail: {
                types: ["password"]
              }
            })), !1;
            var He = Array.prototype.slice.call(this._sock.rQshiftBytes(16)),
              Ne = lt.genDES(this._rfbCredentials.password, He);
            return this._sock.sQpushBytes(Ne), this._sock.flush(), this._rfbInitState = "SecurityResult", !0;
          }
        }, {
          key: "_negotiateARDAuth",
          value: function () {
            if (this._rfbCredentials.username === void 0 || this._rfbCredentials.password === void 0) return this.dispatchEvent(new CustomEvent("credentialsrequired", {
              detail: {
                types: ["username", "password"]
              }
            })), !1;
            if (this._rfbCredentials.ardPublicKey != null && this._rfbCredentials.ardCredentials != null) return this._sock.sQpushBytes(this._rfbCredentials.ardCredentials), this._sock.sQpushBytes(this._rfbCredentials.ardPublicKey), this._sock.flush(), this._rfbCredentials.ardCredentials = null, this._rfbCredentials.ardPublicKey = null, this._rfbInitState = "SecurityResult", !0;
            if (this._sock.rQwait("read ard", 4)) return !1;
            var He = this._sock.rQshiftBytes(2),
              Ne = this._sock.rQshift16();
            if (this._sock.rQwait("read ard keylength", Ne * 2, 4)) return !1;
            var tt = this._sock.rQshiftBytes(Ne),
              ot = this._sock.rQshiftBytes(Ne),
              gt = k.default.generateKey({
                name: "DH",
                g: He,
                p: tt
              }, !1, ["deriveBits"]);
            return this._negotiateARDAuthAsync(Ne, ot, gt), !1;
          }
        }, {
          key: "_negotiateARDAuthAsync",
          value: (function () {
            var He = z(H().mark(function tt(ot, gt, pt) {
              var mt, bt, It, Et, Tt, Gt, jt, Ft, Wt, nn;
              return H().wrap(function (tn) {
                for (;;) switch (tn.prev = tn.next) {
                  case 0:
                    for (mt = k.default.exportKey("raw", pt.publicKey), bt = k.default.deriveBits({
                      name: "DH",
                      public: gt
                    }, pt.privateKey, ot * 8), It = (0, r.encodeUTF8)(this._rfbCredentials.username).substring(0, 63), Et = (0, r.encodeUTF8)(this._rfbCredentials.password).substring(0, 63), Tt = window.crypto.getRandomValues(new Uint8Array(128)), Gt = 0; Gt < It.length; Gt++) Tt[Gt] = It.charCodeAt(Gt);
                    for (Tt[It.length] = 0, jt = 0; jt < Et.length; jt++) Tt[64 + jt] = Et.charCodeAt(jt);
                    return Tt[64 + Et.length] = 0, tn.next = 11, k.default.digest("MD5", bt);
                  case 11:
                    return Ft = tn.sent, tn.next = 14, k.default.importKey("raw", Ft, {
                      name: "AES-ECB"
                    }, !1, ["encrypt"]);
                  case 14:
                    return Wt = tn.sent, tn.next = 17, k.default.encrypt({
                      name: "AES-ECB"
                    }, Wt, Tt);
                  case 17:
                    nn = tn.sent, this._rfbCredentials.ardCredentials = nn, this._rfbCredentials.ardPublicKey = mt, this._resumeAuthentication();
                  case 21:
                  case "end":
                    return tn.stop();
                }
              }, tt, this);
            }));
            function Ne(tt, ot, gt) {
              return He.apply(this, arguments);
            }
            return Ne;
          })()
        }, {
          key: "_negotiateTightUnixAuth",
          value: function () {
            return this._rfbCredentials.username === void 0 || this._rfbCredentials.password === void 0 ? (this.dispatchEvent(new CustomEvent("credentialsrequired", {
              detail: {
                types: ["username", "password"]
              }
            })), !1) : (this._sock.sQpush32(this._rfbCredentials.username.length), this._sock.sQpush32(this._rfbCredentials.password.length), this._sock.sQpushString(this._rfbCredentials.username), this._sock.sQpushString(this._rfbCredentials.password), this._sock.flush(), this._rfbInitState = "SecurityResult", !0);
          }
        }, {
          key: "_negotiateTightTunnels",
          value: function (He) {
            for (var Ne = {
                0: {
                  vendor: "TGHT",
                  signature: "NOTUNNEL"
                }
              }, tt = {}, ot = 0; ot < He; ot++) {
              var gt = this._sock.rQshift32(),
                pt = this._sock.rQshiftStr(4),
                mt = this._sock.rQshiftStr(8);
              tt[gt] = {
                vendor: pt,
                signature: mt
              };
            }
            return i.Debug("Server Tight tunnel types: " + tt), tt[1] && tt[1].vendor === "SICR" && tt[1].signature === "SCHANNEL" && (i.Debug("Detected Siemens server. Assuming NOTUNNEL support."), tt[0] = {
              vendor: "TGHT",
              signature: "NOTUNNEL"
            }), tt[0] ? tt[0].vendor != Ne[0].vendor || tt[0].signature != Ne[0].signature ? this._fail("Client's tunnel type had the incorrect vendor or signature") : (i.Debug("Selected tunnel type: " + Ne[0]), this._sock.sQpush32(0), this._sock.flush(), !1) : this._fail("Server wanted tunnels, but doesn't support the notunnel type");
          }
        }, {
          key: "_negotiateTightAuth",
          value: function () {
            if (!this._rfbTightVNC) {
              if (this._sock.rQwait("num tunnels", 4)) return !1;
              var He = this._sock.rQshift32();
              if (He > 0 && this._sock.rQwait("tunnel capabilities", 16 * He, 4)) return !1;
              if (this._rfbTightVNC = !0, He > 0) return this._negotiateTightTunnels(He), !1;
            }
            if (this._sock.rQwait("sub auth count", 4)) return !1;
            var Ne = this._sock.rQshift32();
            if (Ne === 0) return this._rfbInitState = "SecurityResult", !0;
            if (this._sock.rQwait("sub auth capabilities", 16 * Ne, 4)) return !1;
            for (var tt = {
                STDVNOAUTH__: 1,
                STDVVNCAUTH_: 2,
                TGHTULGNAUTH: 129
              }, ot = [], gt = 0; gt < Ne; gt++) {
              this._sock.rQshift32();
              var pt = this._sock.rQshiftStr(12);
              ot.push(pt);
            }
            i.Debug("Server Tight authentication types: " + ot);
            for (var mt in tt) if (ot.indexOf(mt) != -1) switch (this._sock.sQpush32(tt[mt]), this._sock.flush(), i.Debug("Selected authentication type: " + mt), mt) {
              case "STDVNOAUTH__":
                return this._rfbInitState = "SecurityResult", !0;
              case "STDVVNCAUTH_":
                return this._rfbAuthScheme = Fe, !0;
              case "TGHTULGNAUTH":
                return this._rfbAuthScheme = Oe, !0;
              default:
                return this._fail("Unsupported tiny auth scheme (scheme: " + mt + ")");
            }
            return this._fail("No supported sub-auth types!");
          }
        }, {
          key: "_handleRSAAESCredentialsRequired",
          value: function (He) {
            this.dispatchEvent(He);
          }
        }, {
          key: "_handleRSAAESServerVerification",
          value: function (He) {
            this.dispatchEvent(He);
          }
        }, {
          key: "_negotiateRA2neAuth",
          value: function () {
            var He = this;
            return this._rfbRSAAESAuthenticationState === null && (this._rfbRSAAESAuthenticationState = new S.default(this._sock, function () {
              return He._rfbCredentials;
            }), this._rfbRSAAESAuthenticationState.addEventListener("serververification", this._eventHandlers.handleRSAAESServerVerification), this._rfbRSAAESAuthenticationState.addEventListener("credentialsrequired", this._eventHandlers.handleRSAAESCredentialsRequired)), this._rfbRSAAESAuthenticationState.checkInternalEvents(), this._rfbRSAAESAuthenticationState.hasStarted || this._rfbRSAAESAuthenticationState.negotiateRA2neAuthAsync().catch(function (Ne) {
              Ne.message !== "disconnect normally" && He._fail(Ne.message);
            }).then(function () {
              return He._rfbInitState = "SecurityResult", !0;
            }).finally(function () {
              He._rfbRSAAESAuthenticationState.removeEventListener("serververification", He._eventHandlers.handleRSAAESServerVerification), He._rfbRSAAESAuthenticationState.removeEventListener("credentialsrequired", He._eventHandlers.handleRSAAESCredentialsRequired), He._rfbRSAAESAuthenticationState = null;
            }), !1;
          }
        }, {
          key: "_negotiateMSLogonIIAuth",
          value: function () {
            if (this._sock.rQwait("mslogonii dh param", 24)) return !1;
            if (this._rfbCredentials.username === void 0 || this._rfbCredentials.password === void 0) return this.dispatchEvent(new CustomEvent("credentialsrequired", {
              detail: {
                types: ["username", "password"]
              }
            })), !1;
            var He = this._sock.rQshiftBytes(8),
              Ne = this._sock.rQshiftBytes(8),
              tt = this._sock.rQshiftBytes(8),
              ot = k.default.generateKey({
                name: "DH",
                g: He,
                p: Ne
              }, !0, ["deriveBits"]),
              gt = k.default.exportKey("raw", ot.publicKey),
              pt = k.default.deriveBits({
                name: "DH",
                public: tt
              }, ot.privateKey, 64),
              mt = k.default.importKey("raw", pt, {
                name: "DES-CBC"
              }, !1, ["encrypt"]),
              bt = (0, r.encodeUTF8)(this._rfbCredentials.username).substring(0, 255),
              It = (0, r.encodeUTF8)(this._rfbCredentials.password).substring(0, 63),
              Et = new Uint8Array(256),
              Tt = new Uint8Array(64);
            window.crypto.getRandomValues(Et), window.crypto.getRandomValues(Tt);
            for (var Gt = 0; Gt < bt.length; Gt++) Et[Gt] = bt.charCodeAt(Gt);
            Et[bt.length] = 0;
            for (var jt = 0; jt < It.length; jt++) Tt[jt] = It.charCodeAt(jt);
            return Tt[It.length] = 0, Et = k.default.encrypt({
              name: "DES-CBC",
              iv: pt
            }, mt, Et), Tt = k.default.encrypt({
              name: "DES-CBC",
              iv: pt
            }, mt, Tt), this._sock.sQpushBytes(gt), this._sock.sQpushBytes(Et), this._sock.sQpushBytes(Tt), this._sock.flush(), this._rfbInitState = "SecurityResult", !0;
          }
        }, {
          key: "_negotiateAuthentication",
          value: function () {
            switch (this._rfbAuthScheme) {
              case Me:
                return this._rfbVersion >= 3.8 ? this._rfbInitState = "SecurityResult" : this._rfbInitState = "ClientInitialisation", !0;
              case qe:
                return this._negotiateXvpAuth();
              case Ue:
                return this._negotiateARDAuth();
              case Fe:
                return this._negotiateStdVNCAuth();
              case $e:
                return this._negotiateTightAuth();
              case Le:
                return this._negotiateVeNCryptAuth();
              case Je:
                return this._negotiatePlainAuth();
              case Oe:
                return this._negotiateTightUnixAuth();
              case we:
                return this._negotiateRA2neAuth();
              case Pe:
                return this._negotiateMSLogonIIAuth();
              default:
                return this._fail("Unsupported auth scheme (scheme: " + this._rfbAuthScheme + ")");
            }
          }
        }, {
          key: "_handleSecurityResult",
          value: function () {
            if (this._sock.rQwait("VNC auth response ", 4)) return !1;
            var He = this._sock.rQshift32();
            return He === 0 ? (this._rfbInitState = "ClientInitialisation", i.Debug("Authentication OK"), !0) : this._rfbVersion >= 3.8 ? (this._rfbInitState = "SecurityReason", this._securityContext = "security result", this._securityStatus = He, !0) : (this.dispatchEvent(new CustomEvent("securityfailure", {
              detail: {
                status: He
              }
            })), this._fail("Security handshake failed"));
          }
        }, {
          key: "_negotiateServerInit",
          value: function () {
            if (this._sock.rQwait("server initialization", 24)) return !1;
            var He = this._sock.rQshift16(),
              Ne = this._sock.rQshift16(),
              tt = this._sock.rQshift8(),
              ot = this._sock.rQshift8(),
              gt = this._sock.rQshift8(),
              pt = this._sock.rQshift8(),
              mt = this._sock.rQshift16(),
              bt = this._sock.rQshift16(),
              It = this._sock.rQshift16(),
              Et = this._sock.rQshift8(),
              Tt = this._sock.rQshift8(),
              Gt = this._sock.rQshift8();
            this._sock.rQskipBytes(3);
            var jt = this._sock.rQshift32();
            if (this._sock.rQwait("server init name", jt, 24)) return !1;
            var Ft = this._sock.rQshiftStr(jt);
            if (Ft = (0, r.decodeUTF8)(Ft, !0), this._rfbTightVNC) {
              if (this._sock.rQwait("TightVNC extended server init header", 8, 24 + jt)) return !1;
              var Wt = this._sock.rQshift16(),
                nn = this._sock.rQshift16(),
                tn = this._sock.rQshift16();
              this._sock.rQskipBytes(2);
              var gn = (Wt + nn + tn) * 16;
              if (this._sock.rQwait("TightVNC extended server init header", gn, 32 + jt)) return !1;
              this._sock.rQskipBytes(16 * Wt), this._sock.rQskipBytes(16 * nn), this._sock.rQskipBytes(16 * tn);
            }
            return i.Info("Screen: " + He + "x" + Ne + ", bpp: " + tt + ", depth: " + ot + ", bigEndian: " + gt + ", trueColor: " + pt + ", redMax: " + mt + ", greenMax: " + bt + ", blueMax: " + It + ", redShift: " + Et + ", greenShift: " + Tt + ", blueShift: " + Gt), this._setDesktopName(Ft), this._resize(He, Ne), this._viewOnly || this._keyboard.grab(), this._fbDepth = 24, this._fbName === "Intel(r) AMT KVM" && (i.Warn("Intel AMT KVM only supports 8/16 bit depths. Using low color mode."), this._fbDepth = 8), lt.messages.pixelFormat(this._sock, this._fbDepth, !0), this._sendEncodings(), lt.messages.fbUpdateRequest(this._sock, !1, 0, 0, this._fbWidth, this._fbHeight), this._updateConnectionState("connected"), !0;
          }
        }, {
          key: "_sendEncodings",
          value: function () {
            var He = [];
            He.push(y.encodings.encodingCopyRect), this._fbDepth == 24 && (He.push(y.encodings.encodingTight), He.push(y.encodings.encodingTightPNG), He.push(y.encodings.encodingZRLE), He.push(y.encodings.encodingJPEG), He.push(y.encodings.encodingHextile), He.push(y.encodings.encodingRRE)), He.push(y.encodings.encodingRaw), He.push(y.encodings.pseudoEncodingQualityLevel0 + this._qualityLevel), He.push(y.encodings.pseudoEncodingCompressLevel0 + this._compressionLevel), He.push(y.encodings.pseudoEncodingDesktopSize), He.push(y.encodings.pseudoEncodingLastRect), He.push(y.encodings.pseudoEncodingQEMUExtendedKeyEvent), He.push(y.encodings.pseudoEncodingQEMULedEvent), He.push(y.encodings.pseudoEncodingExtendedDesktopSize), He.push(y.encodings.pseudoEncodingXvp), He.push(y.encodings.pseudoEncodingFence), He.push(y.encodings.pseudoEncodingContinuousUpdates), He.push(y.encodings.pseudoEncodingDesktopName), He.push(y.encodings.pseudoEncodingExtendedClipboard), this._fbDepth == 24 && (He.push(y.encodings.pseudoEncodingVMwareCursor), He.push(y.encodings.pseudoEncodingCursor)), lt.messages.clientEncodings(this._sock, He);
          }
        }, {
          key: "_initMsg",
          value: function () {
            switch (this._rfbInitState) {
              case "ProtocolVersion":
                return this._negotiateProtocolVersion();
              case "Security":
                return this._negotiateSecurity();
              case "Authentication":
                return this._negotiateAuthentication();
              case "SecurityResult":
                return this._handleSecurityResult();
              case "SecurityReason":
                return this._handleSecurityReason();
              case "ClientInitialisation":
                return this._sock.sQpush8(this._shared ? 1 : 0), this._sock.flush(), this._rfbInitState = "ServerInitialisation", !0;
              case "ServerInitialisation":
                return this._negotiateServerInit();
              default:
                return this._fail("Unknown init state (state: " + this._rfbInitState + ")");
            }
          }
        }, {
          key: "_resumeAuthentication",
          value: function () {
            setTimeout(this._initMsg.bind(this), 0);
          }
        }, {
          key: "_handleSetColourMapMsg",
          value: function () {
            return i.Debug("SetColorMapEntries"), this._fail("Unexpected SetColorMapEntries message");
          }
        }, {
          key: "_handleServerCutText",
          value: function () {
            if (i.Debug("ServerCutText"), this._sock.rQwait("ServerCutText header", 7, 1)) return !1;
            this._sock.rQskipBytes(3);
            var He = this._sock.rQshift32();
            if (He = (0, n.toSigned32bit)(He), this._sock.rQwait("ServerCutText content", Math.abs(He), 8)) return !1;
            if (He >= 0) {
              var Ne = this._sock.rQshiftStr(He);
              if (this._viewOnly) return !0;
              this.dispatchEvent(new CustomEvent("clipboard", {
                detail: {
                  text: Ne
                }
              }));
            } else {
              He = Math.abs(He);
              var tt = this._sock.rQshift32(),
                ot = tt & 65535,
                gt = tt & 4278190080,
                pt = !!(gt & rt);
              if (pt) {
                this._clipboardServerCapabilitiesFormats = {}, this._clipboardServerCapabilitiesActions = {};
                for (var mt = 0; mt <= 15; mt++) {
                  var bt = 1 << mt;
                  ot & bt && (this._clipboardServerCapabilitiesFormats[bt] = !0, this._sock.rQshift32());
                }
                for (var It = 24; It <= 31; It++) {
                  var Et = 1 << It;
                  this._clipboardServerCapabilitiesActions[Et] = !!(gt & Et);
                }
                var Tt = [rt, Ke, nt, ze, ct];
                lt.messages.extendedClipboardCaps(this._sock, Tt, {
                  extendedClipboardFormatText: 0
                });
              } else if (gt === Ke) {
                if (this._viewOnly) return !0;
                this._clipboardText != null && this._clipboardServerCapabilitiesActions[ct] && ot & it && lt.messages.extendedClipboardProvide(this._sock, [it], [this._clipboardText]);
              } else if (gt === nt) {
                if (this._viewOnly) return !0;
                this._clipboardServerCapabilitiesActions[ze] && (this._clipboardText != null ? lt.messages.extendedClipboardNotify(this._sock, [it]) : lt.messages.extendedClipboardNotify(this._sock, []));
              } else if (gt === ze) {
                if (this._viewOnly) return !0;
                this._clipboardServerCapabilitiesActions[Ke] && ot & it && lt.messages.extendedClipboardRequest(this._sock, [it]);
              } else if (gt === ct) {
                if (this._viewOnly || !(ot & it)) return !0;
                this._clipboardText = null;
                var Gt = this._sock.rQshiftBytes(He - 4),
                  jt = new u.default(),
                  Ft = null;
                jt.setInput(Gt);
                for (var Wt = 0; Wt <= 15; Wt++) {
                  var nn = 1 << Wt;
                  if (ot & nn) {
                    var tn = 0,
                      gn = jt.inflate(4);
                    tn |= gn[0] << 24, tn |= gn[1] << 16, tn |= gn[2] << 8, tn |= gn[3];
                    var Tn = jt.inflate(tn);
                    nn === it && (Ft = Tn);
                  }
                }
                if (jt.setInput(null), Ft !== null) {
                  for (var In = "", en = 0; en < Ft.length; en++) In += String.fromCharCode(Ft[en]);
                  Ft = In, Ft = (0, r.decodeUTF8)(Ft), Ft.length > 0 && Ft.charAt(Ft.length - 1) === "\0" && (Ft = Ft.slice(0, -1)), Ft = Ft.replaceAll(`\r
`, `
`), this.dispatchEvent(new CustomEvent("clipboard", {
                    detail: {
                      text: Ft
                    }
                  }));
                }
              } else return this._fail("Unexpected action in extended clipboard message: " + gt);
            }
            return !0;
          }
        }, {
          key: "_handleServerFenceMsg",
          value: function () {
            if (this._sock.rQwait("ServerFence header", 8, 1)) return !1;
            this._sock.rQskipBytes(3);
            var He = this._sock.rQshift32(),
              Ne = this._sock.rQshift8();
            if (this._sock.rQwait("ServerFence payload", Ne, 9)) return !1;
            Ne > 64 && (i.Warn("Bad payload length (" + Ne + ") in fence response"), Ne = 64);
            var tt = this._sock.rQshiftStr(Ne);
            return this._supportsFence = !0, He & 1 << 31 ? (He &= 3, lt.messages.clientFence(this._sock, He, tt), !0) : this._fail("Unexpected fence response");
          }
        }, {
          key: "_handleXvpMsg",
          value: function () {
            if (this._sock.rQwait("XVP version and message", 3, 1)) return !1;
            this._sock.rQskipBytes(1);
            var He = this._sock.rQshift8(),
              Ne = this._sock.rQshift8();
            switch (Ne) {
              case 0:
                i.Error("XVP Operation Failed");
                break;
              case 1:
                this._rfbXvpVer = He, i.Info("XVP extensions enabled (version " + this._rfbXvpVer + ")"), this._setCapability("power", !0);
                break;
              default:
                this._fail("Illegal server XVP message (msg: " + Ne + ")");
                break;
            }
            return !0;
          }
        }, {
          key: "_normalMsg",
          value: function () {
            var He;
            this._FBU.rects > 0 ? He = 0 : He = this._sock.rQshift8();
            var Ne, tt;
            switch (He) {
              case 0:
                return tt = this._framebufferUpdate(), tt && !this._enabledContinuousUpdates && lt.messages.fbUpdateRequest(this._sock, !0, 0, 0, this._fbWidth, this._fbHeight), tt;
              case 1:
                return this._handleSetColourMapMsg();
              case 2:
                return i.Debug("Bell"), this.dispatchEvent(new CustomEvent("bell", {
                  detail: {}
                })), !0;
              case 3:
                return this._handleServerCutText();
              case 150:
                return Ne = !this._supportsContinuousUpdates, this._supportsContinuousUpdates = !0, this._enabledContinuousUpdates = !1, Ne && (this._enabledContinuousUpdates = !0, this._updateContinuousUpdates(), i.Info("Enabling continuous updates.")), !0;
              case 248:
                return this._handleServerFenceMsg();
              case 250:
                return this._handleXvpMsg();
              default:
                return this._fail("Unexpected server message (type " + He + ")"), i.Debug("sock.rQpeekBytes(30): " + this._sock.rQpeekBytes(30)), !0;
            }
          }
        }, {
          key: "_framebufferUpdate",
          value: function () {
            var He = this;
            if (this._FBU.rects === 0) {
              if (this._sock.rQwait("FBU header", 3, 1)) return !1;
              if (this._sock.rQskipBytes(1), this._FBU.rects = this._sock.rQshift16(), this._display.pending()) return this._flushing = !0, this._display.flush().then(function () {
                He._flushing = !1, He._sock.rQwait("message", 1) || He._handleMessage();
              }), !1;
            }
            for (; this._FBU.rects > 0;) {
              if (this._FBU.encoding === null) {
                if (this._sock.rQwait("rect header", 12)) return !1;
                this._FBU.x = this._sock.rQshift16(), this._FBU.y = this._sock.rQshift16(), this._FBU.width = this._sock.rQshift16(), this._FBU.height = this._sock.rQshift16(), this._FBU.encoding = this._sock.rQshift32(), this._FBU.encoding >>= 0;
              }
              if (!this._handleRect()) return !1;
              this._FBU.rects--, this._FBU.encoding = null;
            }
            return this._display.flip(), !0;
          }
        }, {
          key: "_handleRect",
          value: function () {
            switch (this._FBU.encoding) {
              case y.encodings.pseudoEncodingLastRect:
                return this._FBU.rects = 1, !0;
              case y.encodings.pseudoEncodingVMwareCursor:
                return this._handleVMwareCursor();
              case y.encodings.pseudoEncodingCursor:
                return this._handleCursor();
              case y.encodings.pseudoEncodingQEMUExtendedKeyEvent:
                return this._qemuExtKeyEventSupported = !0, !0;
              case y.encodings.pseudoEncodingDesktopName:
                return this._handleDesktopName();
              case y.encodings.pseudoEncodingDesktopSize:
                return this._resize(this._FBU.width, this._FBU.height), !0;
              case y.encodings.pseudoEncodingExtendedDesktopSize:
                return this._handleExtendedDesktopSize();
              case y.encodings.pseudoEncodingQEMULedEvent:
                return this._handleLedEvent();
              default:
                return this._handleDataRect();
            }
          }
        }, {
          key: "_handleVMwareCursor",
          value: function () {
            var He = this._FBU.x,
              Ne = this._FBU.y,
              tt = this._FBU.width,
              ot = this._FBU.height;
            if (this._sock.rQwait("VMware cursor encoding", 1)) return !1;
            var gt = this._sock.rQshift8();
            this._sock.rQshift8();
            var pt,
              mt = 4;
            if (gt == 0) {
              var bt = -256;
              if (pt = new Array(tt * ot * mt), this._sock.rQwait("VMware cursor classic encoding", tt * ot * mt * 2, 2)) return !1;
              for (var It = new Array(tt * ot), Et = 0; Et < tt * ot; Et++) It[Et] = this._sock.rQshift32();
              for (var Tt = new Array(tt * ot), Gt = 0; Gt < tt * ot; Gt++) Tt[Gt] = this._sock.rQshift32();
              for (var jt = 0; jt < tt * ot; jt++) if (It[jt] == 0) {
                var Ft = Tt[jt],
                  Wt = Ft >> 8 & 255,
                  nn = Ft >> 16 & 255,
                  tn = Ft >> 24 & 255;
                pt[jt * mt] = Wt, pt[jt * mt + 1] = nn, pt[jt * mt + 2] = tn, pt[jt * mt + 3] = 255;
              } else (It[jt] & bt) == bt ? Tt[jt] == 0 ? (pt[jt * mt] = 0, pt[jt * mt + 1] = 0, pt[jt * mt + 2] = 0, pt[jt * mt + 3] = 0) : ((Tt[jt] & bt) == bt, pt[jt * mt] = 0, pt[jt * mt + 1] = 0, pt[jt * mt + 2] = 0, pt[jt * mt + 3] = 255) : (pt[jt * mt] = 0, pt[jt * mt + 1] = 0, pt[jt * mt + 2] = 0, pt[jt * mt + 3] = 255);
            } else if (gt == 1) {
              if (this._sock.rQwait("VMware cursor alpha encoding", tt * ot * 4, 2)) return !1;
              pt = new Array(tt * ot * mt);
              for (var gn = 0; gn < tt * ot; gn++) {
                var Tn = this._sock.rQshift32();
                pt[gn * 4] = Tn >> 24 & 255, pt[gn * 4 + 1] = Tn >> 16 & 255, pt[gn * 4 + 2] = Tn >> 8 & 255, pt[gn * 4 + 3] = Tn & 255;
              }
            } else return i.Warn("The given cursor type is not supported: " + gt + " given."), !1;
            return this._updateCursor(pt, He, Ne, tt, ot), !0;
          }
        }, {
          key: "_handleCursor",
          value: function () {
            var He = this._FBU.x,
              Ne = this._FBU.y,
              tt = this._FBU.width,
              ot = this._FBU.height,
              gt = tt * ot * 4,
              pt = Math.ceil(tt / 8) * ot,
              mt = gt + pt;
            if (this._sock.rQwait("cursor encoding", mt)) return !1;
            for (var bt = this._sock.rQshiftBytes(gt), It = this._sock.rQshiftBytes(pt), Et = new Uint8Array(tt * ot * 4), Tt = 0, Gt = 0; Gt < ot; Gt++) for (var jt = 0; jt < tt; jt++) {
              var Ft = Gt * Math.ceil(tt / 8) + Math.floor(jt / 8),
                Wt = It[Ft] << jt % 8 & 128 ? 255 : 0;
              Et[Tt] = bt[Tt + 2], Et[Tt + 1] = bt[Tt + 1], Et[Tt + 2] = bt[Tt], Et[Tt + 3] = Wt, Tt += 4;
            }
            return this._updateCursor(Et, He, Ne, tt, ot), !0;
          }
        }, {
          key: "_handleDesktopName",
          value: function () {
            if (this._sock.rQwait("DesktopName", 4)) return !1;
            var He = this._sock.rQshift32();
            if (this._sock.rQwait("DesktopName", He, 4)) return !1;
            var Ne = this._sock.rQshiftStr(He);
            return Ne = (0, r.decodeUTF8)(Ne, !0), this._setDesktopName(Ne), !0;
          }
        }, {
          key: "_handleLedEvent",
          value: function () {
            if (this._sock.rQwait("LED Status", 1)) return !1;
            var He = this._sock.rQshift8(),
              Ne = !!(He & 2),
              tt = !!(He & 4);
            return this._remoteCapsLock = tt, this._remoteNumLock = Ne, !0;
          }
        }, {
          key: "_handleExtendedDesktopSize",
          value: function () {
            if (this._sock.rQwait("ExtendedDesktopSize", 4)) return !1;
            var He = this._sock.rQpeek8(),
              Ne = 4 + He * 16;
            if (this._sock.rQwait("ExtendedDesktopSize", Ne)) return !1;
            var tt = !this._supportsSetDesktopSize;
            this._supportsSetDesktopSize = !0, this._sock.rQskipBytes(1), this._sock.rQskipBytes(3);
            for (var ot = 0; ot < He; ot += 1) ot === 0 ? (this._screenID = this._sock.rQshift32(), this._sock.rQskipBytes(2), this._sock.rQskipBytes(2), this._sock.rQskipBytes(2), this._sock.rQskipBytes(2), this._screenFlags = this._sock.rQshift32()) : this._sock.rQskipBytes(16);
            if (this._FBU.x === 1 && this._FBU.y !== 0) {
              var gt = "";
              switch (this._FBU.y) {
                case 1:
                  gt = "Resize is administratively prohibited";
                  break;
                case 2:
                  gt = "Out of resources";
                  break;
                case 3:
                  gt = "Invalid screen layout";
                  break;
                default:
                  gt = "Unknown reason";
                  break;
              }
              i.Warn("Server did not accept the resize request: " + gt);
            } else this._resize(this._FBU.width, this._FBU.height);
            return tt && this._requestRemoteResize(), !0;
          }
        }, {
          key: "_handleDataRect",
          value: function () {
            var He = this._decoders[this._FBU.encoding];
            if (!He) return this._fail("Unsupported encoding (encoding: " + this._FBU.encoding + ")"), !1;
            try {
              return He.decodeRect(this._FBU.x, this._FBU.y, this._FBU.width, this._FBU.height, this._sock, this._display, this._fbDepth);
            } catch (Ne) {
              return this._fail("Error decoding rect: " + Ne), !1;
            }
          }
        }, {
          key: "_updateContinuousUpdates",
          value: function () {
            this._enabledContinuousUpdates && lt.messages.enableContinuousUpdates(this._sock, !0, 0, 0, this._fbWidth, this._fbHeight);
          }
        }, {
          key: "_resize",
          value: function (He, Ne) {
            this._fbWidth = He, this._fbHeight = Ne, this._display.resize(this._fbWidth, this._fbHeight), this._updateClip(), this._updateScale(), this._updateContinuousUpdates(), this._saveExpectedClientSize();
          }
        }, {
          key: "_xvpOp",
          value: function (He, Ne) {
            this._rfbXvpVer < He || (i.Info("Sending XVP operation " + Ne + " (version " + He + ")"), lt.messages.xvpOp(this._sock, He, Ne));
          }
        }, {
          key: "_updateCursor",
          value: function (He, Ne, tt, ot, gt) {
            this._cursorImage = {
              rgbaPixels: He,
              hotx: Ne,
              hoty: tt,
              w: ot,
              h: gt
            }, this._refreshCursor();
          }
        }, {
          key: "_shouldShowDotCursor",
          value: function () {
            if (!this._showDotCursor) return !1;
            for (var He = 3; He < this._cursorImage.rgbaPixels.length; He += 4) if (this._cursorImage.rgbaPixels[He]) return !1;
            return !0;
          }
        }, {
          key: "_refreshCursor",
          value: function () {
            if (!(this._rfbConnectionState !== "connecting" && this._rfbConnectionState !== "connected")) {
              var He = this._shouldShowDotCursor() ? lt.cursors.dot : this._cursorImage;
              this._cursor.change(He.rgbaPixels, He.hotx, He.hoty, He.w, He.h);
            }
          }
        }