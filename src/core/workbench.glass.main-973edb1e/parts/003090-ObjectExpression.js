{
          key: "viewOnly",
          get: function () {
            return this._viewOnly;
          },
          set: function (He) {
            this._viewOnly = He, (this._rfbConnectionState === "connecting" || this._rfbConnectionState === "connected") && (He ? this._keyboard.ungrab() : this._keyboard.grab());
          }
        }, {
          key: "capabilities",
          get: function () {
            return this._capabilities;
          }
        }, {
          key: "clippingViewport",
          get: function () {
            return this._clippingViewport;
          }
        }, {
          key: "_setClippingViewport",
          value: function (He) {
            He !== this._clippingViewport && (this._clippingViewport = He, this.dispatchEvent(new CustomEvent("clippingviewport", {
              detail: this._clippingViewport
            })));
          }
        }, {
          key: "touchButton",
          get: function () {
            return 0;
          },
          set: function (He) {
            i.Warn("Using old API!");
          }
        }, {
          key: "clipViewport",
          get: function () {
            return this._clipViewport;
          },
          set: function (He) {
            this._clipViewport = He, this._updateClip();
          }
        }, {
          key: "scaleViewport",
          get: function () {
            return this._scaleViewport;
          },
          set: function (He) {
            this._scaleViewport = He, He && this._clipViewport && this._updateClip(), this._updateScale(), !He && this._clipViewport && this._updateClip();
          }
        }, {
          key: "resizeSession",
          get: function () {
            return this._resizeSession;
          },
          set: function (He) {
            this._resizeSession = He, He && this._requestRemoteResize();
          }
        }, {
          key: "showDotCursor",
          get: function () {
            return this._showDotCursor;
          },
          set: function (He) {
            this._showDotCursor = He, this._refreshCursor();
          }
        }, {
          key: "background",
          get: function () {
            return this._screen.style.background;
          },
          set: function (He) {
            this._screen.style.background = He;
          }
        }, {
          key: "qualityLevel",
          get: function () {
            return this._qualityLevel;
          },
          set: function (He) {
            if (!Number.isInteger(He) || He < 0 || He > 9) {
              i.Error("qualityLevel must be an integer between 0 and 9");
              return;
            }
            this._qualityLevel !== He && (this._qualityLevel = He, this._rfbConnectionState === "connected" && this._sendEncodings());
          }
        }, {
          key: "compressionLevel",
          get: function () {
            return this._compressionLevel;
          },
          set: function (He) {
            if (!Number.isInteger(He) || He < 0 || He > 9) {
              i.Error("compressionLevel must be an integer between 0 and 9");
              return;
            }
            this._compressionLevel !== He && (this._compressionLevel = He, this._rfbConnectionState === "connected" && this._sendEncodings());
          }
        }, {
          key: "disconnect",
          value: function () {
            this._updateConnectionState("disconnecting"), this._sock.off("error"), this._sock.off("message"), this._sock.off("open"), this._rfbRSAAESAuthenticationState !== null && this._rfbRSAAESAuthenticationState.disconnect();
          }
        }, {
          key: "approveServer",
          value: function () {
            this._rfbRSAAESAuthenticationState !== null && this._rfbRSAAESAuthenticationState.approveServer();
          }
        }, {
          key: "sendCredentials",
          value: function (He) {
            this._rfbCredentials = He, this._resumeAuthentication();
          }
        }, {
          key: "sendCtrlAltDel",
          value: function () {
            this._rfbConnectionState !== "connected" || this._viewOnly || (i.Info("Sending Ctrl-Alt-Del"), this.sendKey(_.default.XK_Control_L, "ControlLeft", !0), this.sendKey(_.default.XK_Alt_L, "AltLeft", !0), this.sendKey(_.default.XK_Delete, "Delete", !0), this.sendKey(_.default.XK_Delete, "Delete", !1), this.sendKey(_.default.XK_Alt_L, "AltLeft", !1), this.sendKey(_.default.XK_Control_L, "ControlLeft", !1));
          }
        }, {
          key: "machineShutdown",
          value: function () {
            this._xvpOp(1, 2);
          }
        }, {
          key: "machineReboot",
          value: function () {
            this._xvpOp(1, 3);
          }
        }, {
          key: "machineReset",
          value: function () {
            this._xvpOp(1, 4);
          }
        }, {
          key: "sendKey",
          value: function (He, Ne, tt) {
            if (!(this._rfbConnectionState !== "connected" || this._viewOnly)) {
              if (tt === void 0) {
                this.sendKey(He, Ne, !0), this.sendKey(He, Ne, !1);
                return;
              }
              var ot = b.default[Ne];
              if (this._qemuExtKeyEventSupported && ot) He = He || 0, i.Info("Sending key (" + (tt ? "down" : "up") + "): keysym " + He + ", scancode " + ot), lt.messages.QEMUExtendedKeyEvent(this._sock, He, tt, ot);else {
                if (!He) return;
                i.Info("Sending keysym (" + (tt ? "down" : "up") + "): " + He), lt.messages.keyEvent(this._sock, He, tt ? 1 : 0);
              }
            }
          }
        }, {
          key: "focus",
          value: function (He) {
            this._canvas.focus(He);
          }
        }, {
          key: "blur",
          value: function () {
            this._canvas.blur();
          }
        }, {
          key: "clipboardPasteFrom",
          value: function (He) {
            if (!(this._rfbConnectionState !== "connected" || this._viewOnly)) if (this._clipboardServerCapabilitiesFormats[it] && this._clipboardServerCapabilitiesActions[ze]) this._clipboardText = He, lt.messages.extendedClipboardNotify(this._sock, [it]);else {
              var Ne, tt, ot;
              Ne = 0;
              var gt = X(He),
                pt;
              try {
                for (gt.s(); !(pt = gt.n()).done;) {
                  var mt = pt.value;
                  Ne++;
                }
              } catch (Gt) {
                gt.e(Gt);
              } finally {
                gt.f();
              }
              ot = new Uint8Array(Ne), tt = 0;
              var bt = X(He),
                It;
              try {
                for (bt.s(); !(It = bt.n()).done;) {
                  var Et = It.value,
                    Tt = Et.codePointAt(0);
                  Tt > 255 && (Tt = 63), ot[tt++] = Tt;
                }
              } catch (Gt) {
                bt.e(Gt);
              } finally {
                bt.f();
              }
              lt.messages.clientCutText(this._sock, ot);
            }
          }
        }, {
          key: "getImageData",
          value: function () {
            return this._display.getImageData();
          }
        }, {
          key: "toDataURL",
          value: function (He, Ne) {
            return this._display.toDataURL(He, Ne);
          }
        }, {
          key: "toBlob",
          value: function (He, Ne, tt) {
            return this._display.toBlob(He, Ne, tt);
          }
        }, {
          key: "_connect",
          value: function () {
            if (i.Debug(">> RFB.connect"), this._url) i.Info("connecting to ".concat(this._url)), this._sock.open(this._url, this._wsProtocols);else {
              if (i.Info("attaching ".concat(this._rawChannel, " to Websock")), this._sock.attach(this._rawChannel), this._sock.readyState === "closed") throw Error("Cannot use already closed WebSocket/RTCDataChannel");
              this._sock.readyState === "open" && this._socketOpen();
            }
            this._target.appendChild(this._screen), this._gestures.attach(this._canvas), this._cursor.attach(this._canvas), this._refreshCursor(), this._resizeObserver.observe(this._screen), this._canvas.addEventListener("mousedown", this._eventHandlers.focusCanvas), this._canvas.addEventListener("touchstart", this._eventHandlers.focusCanvas), this._canvas.addEventListener("mousedown", this._eventHandlers.handleMouse), this._canvas.addEventListener("mouseup", this._eventHandlers.handleMouse), this._canvas.addEventListener("mousemove", this._eventHandlers.handleMouse), this._canvas.addEventListener("click", this._eventHandlers.handleMouse), this._canvas.addEventListener("contextmenu", this._eventHandlers.handleMouse), this._canvas.addEventListener("wheel", this._eventHandlers.handleWheel), this._canvas.addEventListener("gesturestart", this._eventHandlers.handleGesture), this._canvas.addEventListener("gesturemove", this._eventHandlers.handleGesture), this._canvas.addEventListener("gestureend", this._eventHandlers.handleGesture), i.Debug("<< RFB.connect");
          }
        }, {
          key: "_disconnect",
          value: function () {
            i.Debug(">> RFB.disconnect"), this._cursor.detach(), this._canvas.removeEventListener("gesturestart", this._eventHandlers.handleGesture), this._canvas.removeEventListener("gesturemove", this._eventHandlers.handleGesture), this._canvas.removeEventListener("gestureend", this._eventHandlers.handleGesture), this._canvas.removeEventListener("wheel", this._eventHandlers.handleWheel), this._canvas.removeEventListener("mousedown", this._eventHandlers.handleMouse), this._canvas.removeEventListener("mouseup", this._eventHandlers.handleMouse), this._canvas.removeEventListener("mousemove", this._eventHandlers.handleMouse), this._canvas.removeEventListener("click", this._eventHandlers.handleMouse), this._canvas.removeEventListener("contextmenu", this._eventHandlers.handleMouse), this._canvas.removeEventListener("mousedown", this._eventHandlers.focusCanvas), this._canvas.removeEventListener("touchstart", this._eventHandlers.focusCanvas), this._resizeObserver.disconnect(), this._keyboard.ungrab(), this._gestures.detach(), this._sock.close();
            try {
              this._target.removeChild(this._screen);
            } catch (He) {
              if (He.name !== "NotFoundError") throw He;
            }
            clearTimeout(this._resizeTimeout), clearTimeout(this._mouseMoveTimer), i.Debug("<< RFB.disconnect");
          }
        }, {
          key: "_socketOpen",
          value: function () {
            this._rfbConnectionState === "connecting" && this._rfbInitState === "" ? (this._rfbInitState = "ProtocolVersion", i.Debug("Starting VNC handshake")) : this._fail("Unexpected server connection while " + this._rfbConnectionState);
          }
        }, {
          key: "_socketClose",
          value: function (He) {
            i.Debug("WebSocket on-close event");
            var Ne = "";
            switch (He.code && (Ne = "(code: " + He.code, He.reason && (Ne += ", reason: " + He.reason), Ne += ")"), this._rfbConnectionState) {
              case "connecting":
                this._fail("Connection closed " + Ne);
                break;
              case "connected":
                this._updateConnectionState("disconnecting"), this._updateConnectionState("disconnected");
                break;
              case "disconnecting":
                this._updateConnectionState("disconnected");
                break;
              case "disconnected":
                this._fail("Unexpected server disconnect when already disconnected " + Ne);
                break;
              default:
                this._fail("Unexpected server disconnect before connecting " + Ne);
                break;
            }
            this._sock.off("close"), this._rawChannel = null;
          }
        }, {
          key: "_socketError",
          value: function (He) {
            i.Warn("WebSocket on-error event");
          }
        }, {
          key: "_focusCanvas",
          value: function (He) {
            this.focusOnClick && this.focus({
              preventScroll: !0
            });
          }
        }, {
          key: "_setDesktopName",
          value: function (He) {
            this._fbName = He, this.dispatchEvent(new CustomEvent("desktopname", {
              detail: {
                name: this._fbName
              }
            }));
          }
        }, {
          key: "_saveExpectedClientSize",
          value: function () {
            this._expectedClientWidth = this._screen.clientWidth, this._expectedClientHeight = this._screen.clientHeight;
          }
        }, {
          key: "_currentClientSize",
          value: function () {
            return [this._screen.clientWidth, this._screen.clientHeight];
          }
        }, {
          key: "_clientHasExpectedSize",
          value: function () {
            var He = this._currentClientSize(),
              Ne = K(He, 2),
              tt = Ne[0],
              ot = Ne[1];
            return tt == this._expectedClientWidth && ot == this._expectedClientHeight;
          }
        }, {
          key: "_handleResize",
          value: function () {
            var He = this;
            this._clientHasExpectedSize() || (window.requestAnimationFrame(function () {
              He._updateClip(), He._updateScale();
            }), this._resizeSession && (clearTimeout(this._resizeTimeout), this._resizeTimeout = setTimeout(this._requestRemoteResize.bind(this), 500)));
          }
        }, {
          key: "_updateClip",
          value: function () {
            var He = this._display.clipViewport,
              Ne = this._clipViewport;
            if (this._scaleViewport && (Ne = !1), He !== Ne && (this._display.clipViewport = Ne), Ne) {
              var tt = this._screenSize();
              this._display.viewportChangeSize(tt.w, tt.h), this._fixScrollbars(), this._setClippingViewport(tt.w < this._display.width || tt.h < this._display.height);
            } else this._setClippingViewport(!1);
            He !== Ne && this._saveExpectedClientSize();
          }
        }, {
          key: "_updateScale",
          value: function () {
            if (!this._scaleViewport) this._display.scale = 1;else {
              var He = this._screenSize();
              this._display.autoscale(He.w, He.h);
            }
            this._fixScrollbars();
          }
        }, {
          key: "_requestRemoteResize",
          value: function () {
            if (clearTimeout(this._resizeTimeout), this._resizeTimeout = null, !(!this._resizeSession || this._viewOnly || !this._supportsSetDesktopSize)) {
              var He = this._screenSize();
              lt.messages.setDesktopSize(this._sock, Math.floor(He.w), Math.floor(He.h), this._screenID, this._screenFlags), i.Debug("Requested new desktop size: " + He.w + "x" + He.h);
            }
          }
        }, {
          key: "_screenSize",
          value: function () {
            var He = this._screen.getBoundingClientRect();
            return {
              w: He.width,
              h: He.height
            };
          }
        }, {
          key: "_fixScrollbars",
          value: function () {
            var He = this._screen.style.overflow;
            this._screen.style.overflow = "hidden", this._screen.getBoundingClientRect(), this._screen.style.overflow = He;
          }
        }, {
          key: "_updateConnectionState",
          value: function (He) {
            var Ne = this,
              tt = this._rfbConnectionState;
            if (He === tt) {
              i.Debug("Already in state '" + He + "', ignoring");
              return;
            }
            if (tt === "disconnected") {
              i.Error("Tried changing state of a disconnected RFB object");
              return;
            }
            switch (He) {
              case "connected":
                if (tt !== "connecting") {
                  i.Error("Bad transition to connected state, previous connection state: " + tt);
                  return;
                }
                break;
              case "disconnected":
                if (tt !== "disconnecting") {
                  i.Error("Bad transition to disconnected state, previous connection state: " + tt);
                  return;
                }
                break;
              case "connecting":
                if (tt !== "") {
                  i.Error("Bad transition to connecting state, previous connection state: " + tt);
                  return;
                }
                break;
              case "disconnecting":
                if (tt !== "connected" && tt !== "connecting") {
                  i.Error("Bad transition to disconnecting state, previous connection state: " + tt);
                  return;
                }
                break;
              default:
                i.Error("Unknown connection state: " + He);
                return;
            }
            switch (this._rfbConnectionState = He, i.Debug("New state '" + He + "', was '" + tt + "'."), this._disconnTimer && He !== "disconnecting" && (i.Debug("Clearing disconnect timer"), clearTimeout(this._disconnTimer), this._disconnTimer = null, this._sock.off("close")), He) {
              case "connecting":
                this._connect();
                break;
              case "connected":
                this.dispatchEvent(new CustomEvent("connect", {
                  detail: {}
                }));
                break;
              case "disconnecting":
                this._disconnect(), this._disconnTimer = setTimeout(function () {
                  i.Error("Disconnection timed out."), Ne._updateConnectionState("disconnected");
                }, be * 1e3);
                break;
              case "disconnected":
                this.dispatchEvent(new CustomEvent("disconnect", {
                  detail: {
                    clean: this._rfbCleanDisconnect
                  }
                }));
                break;
            }
          }
        }, {
          key: "_fail",
          value: function (He) {
            switch (this._rfbConnectionState) {
              case "disconnecting":
                i.Error("Failed when disconnecting: " + He);
                break;
              case "connected":
                i.Error("Failed while connected: " + He);
                break;
              case "connecting":
                i.Error("Failed when connecting: " + He);
                break;
              default:
                i.Error("RFB failure: " + He);
                break;
            }
            return this._rfbCleanDisconnect = !1, this._updateConnectionState("disconnecting"), this._updateConnectionState("disconnected"), !1;
          }
        }, {
          key: "_setCapability",
          value: function (He, Ne) {
            this._capabilities[He] = Ne, this.dispatchEvent(new CustomEvent("capabilities", {
              detail: {
                capabilities: this._capabilities
              }
            }));
          }
        }, {
          key: "_handleMessage",
          value: function () {
            if (this._sock.rQwait("message", 1)) {
              i.Warn("handleMessage called on an empty receive queue");
              return;
            }
            switch (this._rfbConnectionState) {
              case "disconnected":
                i.Error("Got data while disconnected");
                break;
              case "connected":
                for (; !(this._flushing || !this._normalMsg() || this._sock.rQwait("message", 1)););
                break;
              case "connecting":
                for (; this._rfbConnectionState === "connecting" && this._initMsg(););
                break;
              default:
                i.Error("Got data while in an invalid state");
                break;
            }
          }
        }, {
          key: "_handleKeyEvent",
          value: function (He, Ne, tt, ot, gt) {
            Ne == "CapsLock" && tt && (this._remoteCapsLock = null), this._remoteCapsLock !== null && gt !== null && this._remoteCapsLock !== gt && tt && (i.Debug("Fixing remote caps lock"), this.sendKey(_.default.XK_Caps_Lock, "CapsLock", !0), this.sendKey(_.default.XK_Caps_Lock, "CapsLock", !1), this._remoteCapsLock = null), Ne == "NumLock" && tt && (this._remoteNumLock = null), this._remoteNumLock !== null && ot !== null && this._remoteNumLock !== ot && tt && (i.Debug("Fixing remote num lock"), this.sendKey(_.default.XK_Num_Lock, "NumLock", !0), this.sendKey(_.default.XK_Num_Lock, "NumLock", !1), this._remoteNumLock = null), this.sendKey(He, Ne, tt);
          }
        }, {
          key: "_handleMouse",
          value: function (He) {
            if (!(He.type === "click" && He.target !== this._canvas) && (He.stopPropagation(), He.preventDefault(), !(He.type === "click" || He.type === "contextmenu"))) {
              var Ne = (0, o.clientToElement)(He.clientX, He.clientY, this._canvas);
              switch (He.type) {
                case "mousedown":
                  (0, a.setCapture)(this._canvas), this._handleMouseButton(Ne.x, Ne.y, !0, 1 << He.button);
                  break;
                case "mouseup":
                  this._handleMouseButton(Ne.x, Ne.y, !1, 1 << He.button);
                  break;
                case "mousemove":
                  this._handleMouseMove(Ne.x, Ne.y);
                  break;
              }
            }
          }
        }, {
          key: "_handleMouseButton",
          value: function (He, Ne, tt, ot) {
            if (this.dragViewport) if (tt && !this._viewportDragging) {
              this._viewportDragging = !0, this._viewportDragPos = {
                x: He,
                y: Ne
              }, this._viewportHasMoved = !1;
              return;
            } else {
              if (this._viewportDragging = !1, this._viewportHasMoved) return;
              this._sendMouse(He, Ne, ot);
            }
            this._mouseMoveTimer !== null && (clearTimeout(this._mouseMoveTimer), this._mouseMoveTimer = null, this._sendMouse(He, Ne, this._mouseButtonMask)), tt ? this._mouseButtonMask |= ot : this._mouseButtonMask &= ~ot, this._sendMouse(He, Ne, this._mouseButtonMask);
          }
        }, {
          key: "_handleMouseMove",
          value: function (He, Ne) {
            var tt = this;
            if (this._viewportDragging) {
              var ot = this._viewportDragPos.x - He,
                gt = this._viewportDragPos.y - Ne;
              (this._viewportHasMoved || Math.abs(ot) > s.dragThreshold || Math.abs(gt) > s.dragThreshold) && (this._viewportHasMoved = !0, this._viewportDragPos = {
                x: He,
                y: Ne
              }, this._display.viewportChangePos(ot, gt));
              return;
            }
            if (this._mousePos = {
              x: He,
              y: Ne
            }, this._mouseMoveTimer == null) {
              var pt = Date.now() - this._mouseLastMoveTime;
              pt > _e ? (this._sendMouse(He, Ne, this._mouseButtonMask), this._mouseLastMoveTime = Date.now()) : this._mouseMoveTimer = setTimeout(function () {
                tt._handleDelayedMouseMove();
              }, _e - pt);
            }
          }
        }, {
          key: "_handleDelayedMouseMove",
          value: function () {
            this._mouseMoveTimer = null, this._sendMouse(this._mousePos.x, this._mousePos.y, this._mouseButtonMask), this._mouseLastMoveTime = Date.now();
          }
        }, {
          key: "_sendMouse",
          value: function (He, Ne, tt) {
            this._rfbConnectionState === "connected" && (this._viewOnly || lt.messages.pointerEvent(this._sock, this._display.absX(He), this._display.absY(Ne), tt));
          }
        }, {
          key: "_handleWheel",
          value: function (He) {
            if (this._rfbConnectionState === "connected" && !this._viewOnly) {
              He.stopPropagation(), He.preventDefault();
              var Ne = (0, o.clientToElement)(He.clientX, He.clientY, this._canvas),
                tt = He.deltaX,
                ot = He.deltaY;
              He.deltaMode !== 0 && (tt *= ye, ot *= ye), this._accumulatedWheelDeltaX += tt, this._accumulatedWheelDeltaY += ot, Math.abs(this._accumulatedWheelDeltaX) >= Ee && (this._accumulatedWheelDeltaX < 0 ? (this._handleMouseButton(Ne.x, Ne.y, !0, 32), this._handleMouseButton(Ne.x, Ne.y, !1, 32)) : this._accumulatedWheelDeltaX > 0 && (this._handleMouseButton(Ne.x, Ne.y, !0, 64), this._handleMouseButton(Ne.x, Ne.y, !1, 64)), this._accumulatedWheelDeltaX = 0), Math.abs(this._accumulatedWheelDeltaY) >= Ee && (this._accumulatedWheelDeltaY < 0 ? (this._handleMouseButton(Ne.x, Ne.y, !0, 8), this._handleMouseButton(Ne.x, Ne.y, !1, 8)) : this._accumulatedWheelDeltaY > 0 && (this._handleMouseButton(Ne.x, Ne.y, !0, 16), this._handleMouseButton(Ne.x, Ne.y, !1, 16)), this._accumulatedWheelDeltaY = 0);
            }
          }
        }, {
          key: "_fakeMouseMove",
          value: function (He, Ne, tt) {
            this._handleMouseMove(Ne, tt), this._cursor.move(He.detail.clientX, He.detail.clientY);
          }
        }, {
          key: "_handleTapEvent",
          value: function (He, Ne) {
            var tt = (0, o.clientToElement)(He.detail.clientX, He.detail.clientY, this._canvas);
            if (this._gestureLastTapTime !== null && Date.now() - this._gestureLastTapTime < De && this._gestureFirstDoubleTapEv.detail.type === He.detail.type) {
              var ot = this._gestureFirstDoubleTapEv.detail.clientX - He.detail.clientX,
                gt = this._gestureFirstDoubleTapEv.detail.clientY - He.detail.clientY,
                pt = Math.hypot(ot, gt);
              pt < Re ? tt = (0, o.clientToElement)(this._gestureFirstDoubleTapEv.detail.clientX, this._gestureFirstDoubleTapEv.detail.clientY, this._canvas) : this._gestureFirstDoubleTapEv = He;
            } else this._gestureFirstDoubleTapEv = He;
            this._gestureLastTapTime = Date.now(), this._fakeMouseMove(this._gestureFirstDoubleTapEv, tt.x, tt.y), this._handleMouseButton(tt.x, tt.y, !0, Ne), this._handleMouseButton(tt.x, tt.y, !1, Ne);
          }
        }, {
          key: "_handleGesture",
          value: function (He) {
            var Ne,
              tt = (0, o.clientToElement)(He.detail.clientX, He.detail.clientY, this._canvas);
            switch (He.type) {
              case "gesturestart":
                switch (He.detail.type) {
                  case "onetap":
                    this._handleTapEvent(He, 1);
                    break;
                  case "twotap":
                    this._handleTapEvent(He, 4);
                    break;
                  case "threetap":
                    this._handleTapEvent(He, 2);
                    break;
                  case "drag":
                    this._fakeMouseMove(He, tt.x, tt.y), this._handleMouseButton(tt.x, tt.y, !0, 1);
                    break;
                  case "longpress":
                    this._fakeMouseMove(He, tt.x, tt.y), this._handleMouseButton(tt.x, tt.y, !0, 4);
                    break;
                  case "twodrag":
                    this._gestureLastMagnitudeX = He.detail.magnitudeX, this._gestureLastMagnitudeY = He.detail.magnitudeY, this._fakeMouseMove(He, tt.x, tt.y);
                    break;
                  case "pinch":
                    this._gestureLastMagnitudeX = Math.hypot(He.detail.magnitudeX, He.detail.magnitudeY), this._fakeMouseMove(He, tt.x, tt.y);
                    break;
                }
                break;
              case "gesturemove":
                switch (He.detail.type) {
                  case "onetap":
                  case "twotap":
                  case "threetap":
                    break;
                  case "drag":
                  case "longpress":
                    this._fakeMouseMove(He, tt.x, tt.y);
                    break;
                  case "twodrag":
                    for (this._fakeMouseMove(He, tt.x, tt.y); He.detail.magnitudeY - this._gestureLastMagnitudeY > Ce;) this._handleMouseButton(tt.x, tt.y, !0, 8), this._handleMouseButton(tt.x, tt.y, !1, 8), this._gestureLastMagnitudeY += Ce;
                    for (; He.detail.magnitudeY - this._gestureLastMagnitudeY < -50;) this._handleMouseButton(tt.x, tt.y, !0, 16), this._handleMouseButton(tt.x, tt.y, !1, 16), this._gestureLastMagnitudeY -= Ce;
                    for (; He.detail.magnitudeX - this._gestureLastMagnitudeX > Ce;) this._handleMouseButton(tt.x, tt.y, !0, 32), this._handleMouseButton(tt.x, tt.y, !1, 32), this._gestureLastMagnitudeX += Ce;
                    for (; He.detail.magnitudeX - this._gestureLastMagnitudeX < -50;) this._handleMouseButton(tt.x, tt.y, !0, 64), this._handleMouseButton(tt.x, tt.y, !1, 64), this._gestureLastMagnitudeX -= Ce;
                    break;
                  case "pinch":
                    if (this._fakeMouseMove(He, tt.x, tt.y), Ne = Math.hypot(He.detail.magnitudeX, He.detail.magnitudeY), Math.abs(Ne - this._gestureLastMagnitudeX) > Te) {
                      for (this._handleKeyEvent(_.default.XK_Control_L, "ControlLeft", !0); Ne - this._gestureLastMagnitudeX > Te;) this._handleMouseButton(tt.x, tt.y, !0, 8), this._handleMouseButton(tt.x, tt.y, !1, 8), this._gestureLastMagnitudeX += Te;
                      for (; Ne - this._gestureLastMagnitudeX < -75;) this._handleMouseButton(tt.x, tt.y, !0, 16), this._handleMouseButton(tt.x, tt.y, !1, 16), this._gestureLastMagnitudeX -= Te;
                    }
                    this._handleKeyEvent(_.default.XK_Control_L, "ControlLeft", !1);
                    break;
                }
                break;
              case "gestureend":
                switch (He.detail.type) {
                  case "onetap":
                  case "twotap":
                  case "threetap":
                  case "pinch":
                  case "twodrag":
                    break;
                  case "drag":
                    this._fakeMouseMove(He, tt.x, tt.y), this._handleMouseButton(tt.x, tt.y, !1, 1);
                    break;
                  case "longpress":
                    this._fakeMouseMove(He, tt.x, tt.y), this._handleMouseButton(tt.x, tt.y, !1, 4);
                    break;
                }
                break;
            }
          }
        }, {
          key: "_negotiateProtocolVersion",
          value: function () {
            if (this._sock.rQwait("version", 12)) return !1;
            var He = this._sock.rQshiftStr(12).substr(4, 7);
            i.Info("Server ProtocolVersion: " + He);
            var Ne = 0;
            switch (He) {
              case "000.000":
                Ne = 1;
                break;
              case "003.003":
              case "003.006":
                this._rfbVersion = 3.3;
                break;
              case "003.007":
                this._rfbVersion = 3.7;
                break;
              case "003.008":
              case "003.889":
              case "004.000":
              case "004.001":
              case "005.000":
                this._rfbVersion = 3.8;
                break;
              default:
                return this._fail("Invalid server version " + He);
            }
            if (Ne) {
              for (var tt = "ID:" + this._repeaterID; tt.length < 250;) tt += "\0";
              return this._sock.sQpushString(tt), this._sock.flush(), !0;
            }
            this._rfbVersion > this._rfbMaxVersion && (this._rfbVersion = this._rfbMaxVersion);
            var ot = "00" + parseInt(this._rfbVersion, 10) + ".00" + this._rfbVersion * 10 % 10;
            this._sock.sQpushString("RFB " + ot + `
`), this._sock.flush(), i.Debug("Sent ProtocolVersion: " + ot), this._rfbInitState = "Security";
          }
        }, {
          key: "_isSupportedSecurityType",
          value: function (He) {
            var Ne = [Me, Fe, we, $e, Le, qe, Ue, Pe, Je];
            return Ne.includes(He);
          }
        }, {
          key: "_negotiateSecurity",
          value: function () {
            if (this._rfbVersion >= 3.7) {
              var He = this._sock.rQshift8();
              if (this._sock.rQwait("security type", He, 1)) return !1;
              if (He === 0) return this._rfbInitState = "SecurityReason", this._securityContext = "no security types", this._securityStatus = 1, !0;
              var Ne = this._sock.rQshiftBytes(He);
              i.Debug("Server security types: " + Ne), this._rfbAuthScheme = -1;
              var tt = X(Ne),
                ot;
              try {
                for (tt.s(); !(ot = tt.n()).done;) {
                  var gt = ot.value;
                  if (this._isSupportedSecurityType(gt)) {
                    this._rfbAuthScheme = gt;
                    break;
                  }
                }
              } catch (pt) {
                tt.e(pt);
              } finally {
                tt.f();
              }
              if (this._rfbAuthScheme === -1) return this._fail("Unsupported security types (types: " + Ne + ")");
              this._sock.sQpush8(this._rfbAuthScheme), this._sock.flush();
            } else {
              if (this._sock.rQwait("security scheme", 4)) return !1;
              if (this._rfbAuthScheme = this._sock.rQshift32(), this._rfbAuthScheme == 0) return this._rfbInitState = "SecurityReason", this._securityContext = "authentication scheme", this._securityStatus = 1, !0;
            }
            return this._rfbInitState = "Authentication", i.Debug("Authenticating using scheme: " + this._rfbAuthScheme), !0;
          }
        }, {
          key: "_handleSecurityReason",
          value: function () {
            if (this._sock.rQwait("reason length", 4)) return !1;
            var He = this._sock.rQshift32(),
              Ne = "";
            if (He > 0) {
              if (this._sock.rQwait("reason", He, 4)) return !1;
              Ne = this._sock.rQshiftStr(He);
            }
            return Ne !== "" ? (this.dispatchEvent(new CustomEvent("securityfailure", {
              detail: {
                status: this._securityStatus,
                reason: Ne
              }
            })), this._fail("Security negotiation failed on " + this._securityContext + " (reason: " + Ne + ")")) : (this.dispatchEvent(new CustomEvent("securityfailure", {
              detail: {
                status: this._securityStatus
              }
            })), this._fail("Security negotiation failed on " + this._securityContext));
          }
        }, {
          key: "_negotiateXvpAuth",
          value: function () {
            return this._rfbCredentials.username === void 0 || this._rfbCredentials.password === void 0 || this._rfbCredentials.target === void 0 ? (this.dispatchEvent(new CustomEvent("credentialsrequired", {
              detail: {
                types: ["username", "password", "target"]
              }
            })), !1) : (this._sock.sQpush8(this._rfbCredentials.username.length), this._sock.sQpush8(this._rfbCredentials.target.length), this._sock.sQpushString(this._rfbCredentials.username), this._sock.sQpushString(this._rfbCredentials.target), this._sock.flush(), this._rfbAuthScheme = Fe, this._negotiateAuthentication());
          }
        }