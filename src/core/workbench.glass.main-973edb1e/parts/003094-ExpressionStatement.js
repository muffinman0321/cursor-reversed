ht.messages = {
      keyEvent: function (xe, lt, He) {
        xe.sQpush8(4), xe.sQpush8(He), xe.sQpush16(0), xe.sQpush32(lt), xe.flush();
      },
      QEMUExtendedKeyEvent: function (xe, lt, He, Ne) {
        function tt(gt) {
          var pt = Ne >> 8,
            mt = Ne & 255;
          return pt === 224 && mt < 127 ? mt | 128 : gt;
        }
        xe.sQpush8(255), xe.sQpush8(0), xe.sQpush16(He), xe.sQpush32(lt);
        var ot = tt(Ne);
        xe.sQpush32(ot), xe.flush();
      },
      pointerEvent: function (xe, lt, He, Ne) {
        xe.sQpush8(5), xe.sQpush8(Ne), xe.sQpush16(lt), xe.sQpush16(He), xe.flush();
      },
      _buildExtendedClipboardFlags: function (xe, lt) {
        for (var He = new Uint8Array(4), Ne = 0, tt = 0, ot = 0; ot < xe.length; ot++) tt |= xe[ot];
        for (var gt = 0; gt < lt.length; gt++) Ne |= lt[gt];
        return He[0] = tt >> 24, He[1] = 0, He[2] = 0, He[3] = Ne, He;
      },
      extendedClipboardProvide: function (xe, lt, He) {
        for (var Ne = new d.default(), tt = [], ot = 0; ot < lt.length; ot++) {
          if (lt[ot] != it) throw new Error("Unsupported extended clipboard format for Provide message.");
          He[ot] = He[ot].replace(/\r\n|\r|\n/gm, `\r
`);
          var gt = (0, r.encodeUTF8)(He[ot] + "\0");
          tt.push(gt.length >> 24 & 255, gt.length >> 16 & 255, gt.length >> 8 & 255, gt.length & 255);
          for (var pt = 0; pt < gt.length; pt++) tt.push(gt.charCodeAt(pt));
        }
        var mt = Ne.deflate(new Uint8Array(tt)),
          bt = new Uint8Array(4 + mt.length);
        bt.set(ht.messages._buildExtendedClipboardFlags([ct], lt)), bt.set(mt, 4), ht.messages.clientCutText(xe, bt, !0);
      },
      extendedClipboardNotify: function (xe, lt) {
        var He = ht.messages._buildExtendedClipboardFlags([ze], lt);
        ht.messages.clientCutText(xe, He, !0);
      },
      extendedClipboardRequest: function (xe, lt) {
        var He = ht.messages._buildExtendedClipboardFlags([Ke], lt);
        ht.messages.clientCutText(xe, He, !0);
      },
      extendedClipboardCaps: function (xe, lt, He) {
        var Ne = Object.keys(He),
          tt = new Uint8Array(4 + 4 * Ne.length);
        Ne.map(function (pt) {
          return parseInt(pt);
        }), Ne.sort(function (pt, mt) {
          return pt - mt;
        }), tt.set(ht.messages._buildExtendedClipboardFlags(lt, []));
        for (var ot = 4, gt = 0; gt < Ne.length; gt++) tt[ot] = He[Ne[gt]] >> 24, tt[ot + 1] = He[Ne[gt]] >> 16, tt[ot + 2] = He[Ne[gt]] >> 8, tt[ot + 3] = He[Ne[gt]] >> 0, ot += 4, tt[3] |= 1 << Ne[gt];
        ht.messages.clientCutText(xe, tt, !0);
      },
      clientCutText: function (xe, lt) {
        var He = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : !1;
        xe.sQpush8(6), xe.sQpush8(0), xe.sQpush8(0), xe.sQpush8(0);
        var Ne;
        He ? Ne = (0, n.toUnsigned32bit)(-lt.length) : Ne = lt.length, xe.sQpush32(Ne), xe.sQpushBytes(lt), xe.flush();
      },
      setDesktopSize: function (xe, lt, He, Ne, tt) {
        xe.sQpush8(251), xe.sQpush8(0), xe.sQpush16(lt), xe.sQpush16(He), xe.sQpush8(1), xe.sQpush8(0), xe.sQpush32(Ne), xe.sQpush16(0), xe.sQpush16(0), xe.sQpush16(lt), xe.sQpush16(He), xe.sQpush32(tt), xe.flush();
      },
      clientFence: function (xe, lt, He) {
        xe.sQpush8(248), xe.sQpush8(0), xe.sQpush8(0), xe.sQpush8(0), xe.sQpush32(lt), xe.sQpush8(He.length), xe.sQpushString(He), xe.flush();
      },
      enableContinuousUpdates: function (xe, lt, He, Ne, tt, ot) {
        xe.sQpush8(150), xe.sQpush8(lt), xe.sQpush16(He), xe.sQpush16(Ne), xe.sQpush16(tt), xe.sQpush16(ot), xe.flush();
      },
      pixelFormat: function (xe, lt, He) {
        var Ne;
        lt > 16 ? Ne = 32 : lt > 8 ? Ne = 16 : Ne = 8;
        var tt = Math.floor(lt / 3);
        xe.sQpush8(0), xe.sQpush8(0), xe.sQpush8(0), xe.sQpush8(0), xe.sQpush8(Ne), xe.sQpush8(lt), xe.sQpush8(0), xe.sQpush8(He ? 1 : 0), xe.sQpush16((1 << tt) - 1), xe.sQpush16((1 << tt) - 1), xe.sQpush16((1 << tt) - 1), xe.sQpush8(tt * 0), xe.sQpush8(tt * 1), xe.sQpush8(tt * 2), xe.sQpush8(0), xe.sQpush8(0), xe.sQpush8(0), xe.flush();
      },
      clientEncodings: function (xe, lt) {
        xe.sQpush8(2), xe.sQpush8(0), xe.sQpush16(lt.length);
        for (var He = 0; He < lt.length; He++) xe.sQpush32(lt[He]);
        xe.flush();
      },
      fbUpdateRequest: function (xe, lt, He, Ne, tt, ot) {
        typeof He > "u" && (He = 0), typeof Ne > "u" && (Ne = 0), xe.sQpush8(3), xe.sQpush8(lt ? 1 : 0), xe.sQpush16(He), xe.sQpush16(Ne), xe.sQpush16(tt), xe.sQpush16(ot), xe.flush();
      },
      xvpOp: function (xe, lt, He) {
        xe.sQpush8(250), xe.sQpush8(0), xe.sQpush8(lt), xe.sQpush8(He), xe.flush();
      }
    }, ht.cursors = {
      none: {
        rgbaPixels: new Uint8Array(),
        w: 0,
        h: 0,
        hotx: 0,
        hoty: 0
      },
      dot: {
        rgbaPixels: new Uint8Array([255, 255, 255, 255, 0, 0, 0, 255, 255, 255, 255, 255, 0, 0, 0, 255, 0, 0, 0, 0, 0, 0, 0, 255, 255, 255, 255, 255, 0, 0, 0, 255, 255, 255, 255, 255]),
        w: 3,
        h: 3,
        hotx: 1,
        hoty: 1
      }
    };