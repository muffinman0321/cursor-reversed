function lt(He, Ne, tt) {
          var ot;
          if (ie(this, lt), !He) throw new Error("Must specify target");
          if (!Ne) throw new Error("Must specify URL, WebSocket or RTCDataChannel");
          window.isSecureContext || i.Error("noVNC requires a secure context (TLS). Expect crashes!"), ot = ce(this, lt), ot._target = He, typeof Ne == "string" ? ot._url = Ne : (ot._url = null, ot._rawChannel = Ne), tt = tt || {}, ot._rfbCredentials = tt.credentials || {}, ot._shared = "shared" in tt ? !!tt.shared : !0, ot._repeaterID = tt.repeaterID || "", ot._wsProtocols = tt.wsProtocols || [], ot._rfbConnectionState = "", ot._rfbInitState = "", ot._rfbAuthScheme = -1, ot._rfbCleanDisconnect = !0, ot._rfbRSAAESAuthenticationState = null, ot._rfbVersion = 0, ot._rfbMaxVersion = 3.8, ot._rfbTightVNC = !1, ot._rfbVeNCryptState = 0, ot._rfbXvpVer = 0, ot._fbWidth = 0, ot._fbHeight = 0, ot._fbName = "", ot._capabilities = {
            power: !1
          }, ot._supportsFence = !1, ot._supportsContinuousUpdates = !1, ot._enabledContinuousUpdates = !1, ot._supportsSetDesktopSize = !1, ot._screenID = 0, ot._screenFlags = 0, ot._qemuExtKeyEventSupported = !1, ot._clipboardText = null, ot._clipboardServerCapabilitiesActions = {}, ot._clipboardServerCapabilitiesFormats = {}, ot._sock = null, ot._display = null, ot._flushing = !1, ot._keyboard = null, ot._gestures = null, ot._resizeObserver = null, ot._disconnTimer = null, ot._resizeTimeout = null, ot._mouseMoveTimer = null, ot._decoders = {}, ot._FBU = {
            rects: 0,
            x: 0,
            y: 0,
            width: 0,
            height: 0,
            encoding: null
          }, ot._mousePos = {}, ot._mouseButtonMask = 0, ot._mouseLastMoveTime = 0, ot._viewportDragging = !1, ot._viewportDragPos = {}, ot._viewportHasMoved = !1, ot._accumulatedWheelDeltaX = 0, ot._accumulatedWheelDeltaY = 0, ot._gestureLastTapTime = null, ot._gestureFirstDoubleTapEv = null, ot._gestureLastMagnitudeX = 0, ot._gestureLastMagnitudeY = 0, ot._eventHandlers = {
            focusCanvas: ot._focusCanvas.bind(ot),
            handleResize: ot._handleResize.bind(ot),
            handleMouse: ot._handleMouse.bind(ot),
            handleWheel: ot._handleWheel.bind(ot),
            handleGesture: ot._handleGesture.bind(ot),
            handleRSAAESCredentialsRequired: ot._handleRSAAESCredentialsRequired.bind(ot),
            handleRSAAESServerVerification: ot._handleRSAAESServerVerification.bind(ot)
          }, i.Debug(">> RFB.constructor"), ot._screen = document.createElement("div"), ot._screen.style.display = "flex", ot._screen.style.width = "100%", ot._screen.style.height = "100%", ot._screen.style.overflow = "auto", ot._screen.style.background = ge, ot._canvas = document.createElement("canvas"), ot._canvas.style.margin = "auto", ot._canvas.style.outline = "none", ot._canvas.width = 0, ot._canvas.height = 0, ot._canvas.tabIndex = -1, ot._screen.appendChild(ot._canvas), ot._cursor = new f.default(), ot._cursorImage = lt.cursors.none, ot._decoders[y.encodings.encodingRaw] = new w.default(), ot._decoders[y.encodings.encodingCopyRect] = new T.default(), ot._decoders[y.encodings.encodingRRE] = new I.default(), ot._decoders[y.encodings.encodingHextile] = new A.default(), ot._decoders[y.encodings.encodingTight] = new P.default(), ot._decoders[y.encodings.encodingTightPNG] = new M.default(), ot._decoders[y.encodings.encodingZRLE] = new N.default(), ot._decoders[y.encodings.encodingJPEG] = new O.default();
          try {
            ot._display = new c.default(ot._canvas);
          } catch (gt) {
            throw i.Error("Display exception: " + gt), gt;
          }
          return ot._keyboard = new h.default(ot._canvas), ot._keyboard.onkeyevent = ot._handleKeyEvent.bind(ot), ot._remoteCapsLock = null, ot._remoteNumLock = null, ot._gestures = new p.default(), ot._sock = new g.default(), ot._sock.on("open", ot._socketOpen.bind(ot)), ot._sock.on("close", ot._socketClose.bind(ot)), ot._sock.on("message", ot._handleMessage.bind(ot)), ot._sock.on("error", ot._socketError.bind(ot)), ot._expectedClientWidth = null, ot._expectedClientHeight = null, ot._resizeObserver = new ResizeObserver(ot._eventHandlers.handleResize), ot._updateConnectionState("connecting"), i.Debug("<< RFB.constructor"), ot.dragViewport = !1, ot.focusOnClick = !0, ot._viewOnly = !1, ot._clipViewport = !1, ot._clippingViewport = !1, ot._scaleViewport = !1, ot._resizeSession = !1, ot._showDotCursor = !1, tt.showDotCursor !== void 0 && (i.Warn("Specifying showDotCursor as a RFB constructor argument is deprecated"), ot._showDotCursor = tt.showDotCursor), ot._qualityLevel = 6, ot._compressionLevel = 2, ot;
        }