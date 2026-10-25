var XZh,
  dBr,
  dka = L({
    "FullscreenMediaControls.js"() {
      "use strict";

      E(), Za(), tJ1(), lka(), Lgi(), iJ1(), Zu(), L$t(), XZh = "data-video-chapter-label", dBr = dJ1(function (e) {
        const n = uJ1(175),
          {
            isPlaying: i,
            duration: r,
            currentTime: s,
            playbackSpeed: o,
            onPlayPause: a,
            onSeek: l,
            onSpeedChange: c,
            isMuted: u,
            onToggleMute: d,
            onClose: h,
            isVisible: p,
            title: f,
            topBarActions: g,
            chapters: _,
            trimStartSeconds: b,
            trimEndSeconds: y,
            ownerWindow: S,
            frameWriterRef: k
          } = e,
          w = u === void 0 ? !1 : u;
        let T;
        n[0] !== _ ? (T = _ === void 0 ? [] : _, n[0] = _, n[1] = T) : T = n[1];
        const I = T,
          A = S === void 0 ? window : S;
        let P;
        n[2] === Symbol.for("react.memo_cache_sentinel") ? (P = new Map(), n[2] = P) : P = n[2];
        const M = Drt(P);
        let N;
        n[3] === Symbol.for("react.memo_cache_sentinel") ? (N = new Map(), n[3] = N) : N = n[3];
        const O = Drt(N);
        let U;
        n[4] === Symbol.for("react.memo_cache_sentinel") ? (U = new Map(), n[4] = U) : U = n[4];
        const j = Drt(U),
          $ = Drt(null),
          H = Drt(null),
          W = Drt(null),
          z = Drt(null),
          K = Drt(null),
          G = Drt(null),
          [Y, Q] = Dkn(!1),
          [X, ee] = Dkn(!1),
          [te, ie] = Dkn(0),
          [re, se] = Dkn(0),
          [oe, le] = Dkn(0),
          [ce, ae] = Dkn(!1),
          de = I.length > 1;
        let ue;
        n[5] !== I || n[6] !== de ? (ue = de ? I : [], n[5] = I, n[6] = de, n[7] = ue) : ue = n[7];
        let pe;
        n[8] !== r ? (pe = Number.isFinite(r) && r > 0 ? r : 60, n[8] = r, n[9] = pe) : pe = n[9];
        let me;
        n[10] !== ue || n[11] !== pe || n[12] !== y || n[13] !== b ? (me = nJ1(ue, pe, b, y), n[10] = ue, n[11] = pe, n[12] = y, n[13] = b, n[14] = me) : me = n[14];
        const fe = me,
          be = fe.length > 0 ? fe[0].startTime : 0,
          ge = fe.length > 0 ? fe[fe.length - 1].endTime : r,
          _e = Math.max(0, ge - be);
        let Ee;
        n[15] !== fe || n[16] !== be ? (Ee = $i => {
          const mi = [];
          if (fe.forEach((_r, rs) => {
            const As = M.current.get(rs)?.getBoundingClientRect();
            As !== void 0 && mi.push({
              segment: _r,
              rect: As
            });
          }), mi.length === 0) return be;
          if ($i <= mi[0].rect.left) return mi[0].segment.startTime;
          for (const {
            segment: _r,
            rect: rs
          } of mi) if ($i <= rs.right) {
            if (rs.width <= 0 || _r.endTime <= _r.startTime) return _r.startTime;
            const As = Math.max(0, Math.min(1, ($i - rs.left) / rs.width));
            return _r.startTime + As * (_r.endTime - _r.startTime);
          }
          return mi[mi.length - 1].segment.endTime;
        }, n[15] = fe, n[16] = be, n[17] = Ee) : Ee = n[17];
        const ye = Ee;
        let Te;
        n[18] !== ye || n[19] !== l ? (Te = $i => {
          const mi = ye($i);
          l(mi);
        }, n[18] = ye, n[19] = l, n[20] = Te) : Te = n[20];
        const Ce = Te;
        let De;
        n[21] !== Ce ? (De = $i => {
          KZh($i) || ($i.preventDefault(), $i.stopPropagation(), Q(!0), Ce($i.clientX));
        }, n[21] = Ce, n[22] = De) : De = n[22];
        const Re = De;
        let Me;
        n[23] !== Ce ? (Me = $i => {
          KZh($i) || ($i.preventDefault(), $i.stopPropagation(), Ce($i.clientX));
        }, n[23] = Ce, n[24] = Me) : Me = n[24];
        const Fe = Me;
        let we;
        n[25] === Symbol.for("react.memo_cache_sentinel") ? (we = () => {
          ee(!1), ie(0), se(0), le(0);
        }, n[25] = we) : we = n[25];
        const $e = we;
        let Le;
        n[26] === Symbol.for("react.memo_cache_sentinel") ? (Le = () => {
          $e();
        }, n[26] = Le) : Le = n[26];
        const qe = Le;
        let Ue;
        n[27] !== ye || n[28] !== Y ? (Ue = $i => {
          if (Y) return;
          ee(!0);
          const mi = ye($i.clientX);
          ie(mi);
          const _r = z.current;
          if (_r) {
            const rs = _r.getBoundingClientRect();
            se(Math.max(0, Math.min(rs.width, $i.clientX - rs.left)));
          }
        }, n[27] = ye, n[28] = Y, n[29] = Ue) : Ue = n[29];
        const Pe = Ue;
        let Oe;
        n[30] !== Y || n[31] !== Ce ? (Oe = $i => {
          Y && Ce($i.clientX);
        }, n[30] = Y, n[31] = Ce, n[32] = Oe) : Oe = n[32];
        const Je = Oe;
        let it;
        n[33] === Symbol.for("react.memo_cache_sentinel") ? (it = () => {
          Q(!1);
        }, n[33] = it) : it = n[33];
        const rt = it;
        let Ke;
        n[34] !== s || n[35] !== l || n[36] !== _e || n[37] !== ge || n[38] !== be ? (Ke = $i => {
          if (_e <= 0) return;
          const mi = _e * .05,
            _r = W.current ?? s;
          let rs;
          e: switch ($i.key) {
            case "ArrowLeft":
            case "ArrowDown":
              {
                $i.preventDefault(), rs = Math.max(be, _r - mi);
                break e;
              }
            case "ArrowRight":
            case "ArrowUp":
              {
                $i.preventDefault(), rs = Math.min(ge, _r + mi);
                break e;
              }
            case "Home":
              {
                $i.preventDefault(), rs = be;
                break e;
              }
            case "End":
              {
                $i.preventDefault(), rs = ge;
                break e;
              }
            default:
              return;
          }
          l(rs);
        }, n[34] = s, n[35] = l, n[36] = _e, n[37] = ge, n[38] = be, n[39] = Ke) : Ke = n[39];
        const nt = Ke;
        let ze;
        n[40] !== l ? (ze = ($i, mi) => {
          $i.preventDefault(), $i.stopPropagation(), l(mi);
        }, n[40] = l, n[41] = ze) : ze = n[41];
        const ct = ze;
        let ht;
        if (n[42] !== s || n[43] !== te || n[44] !== fe) {
          let $i;
          n[46] !== s || n[47] !== te || n[48] !== fe.length ? ($i = (mi, _r) => {
            const rs = mi.endTime - mi.startTime,
              As = _r === fe.length - 1;
            let Wr = 0,
              Ji = !1;
            const gs = As ? s >= mi.startTime && s <= mi.endTime : s >= mi.startTime && s < mi.endTime;
            gs && rs > 0 ? (Wr = (s - mi.startTime) / rs * 100, Ji = !0) : s >= mi.endTime && (Wr = 100);
            let zs = 0;
            return (As ? te >= mi.startTime && te <= mi.endTime : te >= mi.startTime && te < mi.endTime) && rs > 0 ? zs = (te - mi.startTime) / rs * 100 : te >= mi.endTime && (zs = 100), {
              segment: mi,
              isActive: gs,
              progressPercent: Wr,
              hasThumb: Ji,
              hoverPercent: zs
            };
          }, n[46] = s, n[47] = te, n[48] = fe.length, n[49] = $i) : $i = n[49], ht = fe.map($i), n[42] = s, n[43] = te, n[44] = fe, n[45] = ht;
        } else ht = n[45];
        const xe = ht;
        let lt;
        e: {
          for (let $i = 0; $i < fe.length; $i++) {
            const mi = fe[$i];
            if ($i === fe.length - 1 ? te >= mi.startTime && te <= mi.endTime : te >= mi.startTime && te < mi.endTime) {
              lt = mi.label.length > 0 ? mi.label : void 0;
              break e;
            }
          }
          lt = void 0;
        }
        const He = lt;
        let Ne;
        n[50] !== fe || n[51] !== _e || n[52] !== be ? (Ne = $i => {
          W.current = $i;
          const mi = $.current;
          if (mi === null) return !0;
          let _r = !1;
          fe.forEach((As, Wr) => {
            const Ji = As.endTime - As.startTime,
              Jr = (Wr === fe.length - 1 ? $i >= As.startTime && $i <= As.endTime : $i >= As.startTime && $i < As.endTime) && Ji > 0;
            let mo = 0;
            Jr ? mo = ($i - As.startTime) / Ji * 100 : $i >= As.endTime && (mo = 100);
            const ml = O.current.get(Wr);
            ml !== void 0 && (ml.style.width = `${mo}%`);
            const Pa = j.current.get(Wr);
            Pa !== void 0 && Jr ? Pa.style.left = `${mo}%` : Jr !== (Pa !== void 0) && (_r = !0);
          }), mi.setAttribute("aria-valuenow", String(_e > 0 ? Math.max(0, Math.min(100, ($i - be) / _e * 100)) : 0));
          const rs = H.current?.firstChild;
          return rs != null && (rs.nodeValue = m2e($i)), !_r;
        }, n[50] = fe, n[51] = _e, n[52] = be, n[53] = Ne) : Ne = n[53];
        const tt = Ne;
        let ot, gt;
        n[54] !== s ? (ot = () => {
          W.current = s;
        }, gt = [s], n[54] = s, n[55] = ot, n[56] = gt) : (ot = n[55], gt = n[56]), Ogi(ot, gt);
        let pt, mt;
        n[57] !== k || n[58] !== tt ? (pt = () => {
          if (k !== void 0) return k.current = tt, () => {
            k.current = null;
          };
        }, mt = [k, tt], n[57] = k, n[58] = tt, n[59] = pt, n[60] = mt) : (pt = n[59], mt = n[60]), Ogi(pt, mt);
        let bt;
        n[61] !== a ? (bt = $i => {
          $i.stopPropagation(), a();
        }, n[61] = a, n[62] = bt) : bt = n[62];
        const It = bt;
        let Et;
        n[63] !== d ? (Et = $i => {
          $i.stopPropagation(), d?.();
        }, n[63] = d, n[64] = Et) : Et = n[64];
        const Tt = Et;
        let Gt;
        n[65] === Symbol.for("react.memo_cache_sentinel") ? (Gt = $i => {
          $i.stopPropagation(), ae(pJ1);
        }, n[65] = Gt) : Gt = n[65];
        const jt = Gt;
        let Ft;
        n[66] !== c ? (Ft = ($i, mi) => {
          $i.stopPropagation(), c(mi), ae(!1);
        }, n[66] = c, n[67] = Ft) : Ft = n[67];
        const Wt = Ft;
        let nn;
        n[68] !== h ? (nn = $i => {
          $i.stopPropagation(), h?.();
        }, n[68] = h, n[69] = nn) : nn = n[69];
        const tn = nn;
        let gn, Tn;
        n[70] !== Je || n[71] !== Y || n[72] !== A ? (gn = () => {
          if (Y) return A.addEventListener("mousemove", Je), A.addEventListener("mouseup", rt), () => {
            A.removeEventListener("mousemove", Je), A.removeEventListener("mouseup", rt);
          };
        }, Tn = [Y, Je, rt, A], n[70] = Je, n[71] = Y, n[72] = A, n[73] = gn, n[74] = Tn) : (gn = n[73], Tn = n[74]), Ogi(gn, Tn);
        let In, en;
        n[75] !== A || n[76] !== ce ? (In = () => {
          if (!ce) return;
          const $i = mi => {
            G.current && !G.current.contains(mi.target) && ae(!1);
          };
          return A.document.addEventListener("mousedown", $i), () => {
            A.document.removeEventListener("mousedown", $i);
          };
        }, en = [ce, A], n[75] = A, n[76] = ce, n[77] = In, n[78] = en) : (In = n[77], en = n[78]), Ogi(In, en);
        let wn, fn;
        n[79] !== p ? (wn = () => {
          p || (ae(!1), $e());
        }, fn = [p, $e], n[79] = p, n[80] = wn, n[81] = fn) : (wn = n[80], fn = n[81]), Ogi(wn, fn);
        let xn;
        n[82] !== re || n[83] !== Y || n[84] !== X ? (xn = () => {
          if (!X || Y) return;
          const $i = K.current,
            mi = z.current;
          if (!$i || !mi) return;
          const _r = $i.offsetWidth / 2,
            rs = Math.max(_r, mi.clientWidth - _r);
          le(Math.max(_r, Math.min(rs, re)));
        }, n[82] = re, n[83] = Y, n[84] = X, n[85] = xn) : xn = n[85];
        let di;
        n[86] !== He || n[87] !== te || n[88] !== re || n[89] !== Y || n[90] !== X ? (di = [X, Y, re, te, He], n[86] = He, n[87] = te, n[88] = re, n[89] = Y, n[90] = X, n[91] = di) : di = n[91], hJ1(xn, di);
        let Vn, Ti, hi, Ai, Ci, un, Ln, Jn, Pi, Mi, $n, Nn, Gn, Ei, Pn, An, zn, kn, Di, on, Xt, vn, Hn, Rn;
        if (n[92] !== s || n[93] !== r || n[94] !== tn || n[95] !== Fe || n[96] !== Re || n[97] !== Pe || n[98] !== ct || n[99] !== Tt || n[100] !== It || n[101] !== nt || n[102] !== Wt || n[103] !== He || n[104] !== oe || n[105] !== te || n[106] !== Y || n[107] !== X || n[108] !== w || n[109] !== i || n[110] !== p || n[111] !== h || n[112] !== d || n[113] !== o || n[114] !== xe || n[115] !== de || n[116] !== ce || n[117] !== f || n[118] !== g || n[119] !== _e || n[120] !== be) {
          Rn = Symbol.for("react.early_return_sentinel");
          e: {
            const $i = eJ1(),
              mi = yn([$i.fullscreenRoot, p ? null : $i.fullscreenRootHidden]),
              _r = yn($i.fullscreenSpacer),
              rs = yn($i.fullscreenTopScrim),
              As = yn($i.fullscreenTopBar),
              Wr = yn($i.fullscreenTopBarTrailing),
              Ji = yn($i.fullscreenTitle),
              gs = yn($i.fullscreenClose),
              zs = yn($i.fullscreenBar),
              Jr = yn($i.fullscreenBottom),
              mo = yn($i.fullscreenPlay),
              ml = yn($i.fullscreenPlayIcon),
              Pa = yn($i.fullscreenTime),
              Or = yn($i.fullscreenTimeCombined),
              go = yn($i.fullscreenControlSpacer),
              $s = yn(de ? $i.fullscreenChapterTimeline : $i.fullscreenSegmentsWrapper),
              ha = yn([$i.fullscreenSegments, Y ? $i.fullscreenSegmentsDragging : null]),
              Jo = yn($i.fullscreenHoverPreview),
              Ol = yn($i.fullscreenHoverPreviewTime),
              Zs = yn($i.fullscreenHoverPreviewTitle),
              io = yn($i.fullscreenSpeedDropdown),
              Yo = yn($i.fullscreenSpeed),
              nc = yn($i.fullscreenSpeedMenu);
            if (!p) {
              Rn = wB("div", {
                className: mi.className,
                style: mi.style,
                "aria-hidden": !0
              });
              break e;
            }
            const wo = f !== void 0 && f.length > 0 || g != null || h !== void 0,
              bl = twe("div", {
                ref: z,
                className: $s.className,
                style: $s.style,
                onMouseLeave: qe,
                onMouseMove: Pe,
                children: [X && !Y && twe("div", {
                  ref: K,
                  className: Jo.className,
                  style: {
                    ...Jo.style,
                    left: oe
                  },
                  "data-video-hover-preview": "",
                  children: [wB("span", {
                    className: Ol.className,
                    style: Ol.style,
                    children: m2e(te)
                  }), He !== void 0 && wB("span", {
                    className: Zs.className,
                    style: Zs.style,
                    children: He
                  })]
                }), wB("div", {
                  ref: $,
                  className: ha.className,
                  style: ha.style,
                  onMouseDown: Re,
                  onClick: Fe,
                  onKeyDown: nt,
                  role: "slider",
                  tabIndex: 0,
                  "aria-valuemin": 0,
                  "aria-valuemax": 100,
                  "aria-valuenow": _e > 0 ? Math.max(0, Math.min(100, (s - be) / _e * 100)) : 0,
                  "aria-label": "Video progress",
                  children: xe.map((hl, Fi) => {
                    const {
                        segment: Kn,
                        isActive: dr,
                        progressPercent: Gr,
                        hasThumb: es,
                        hoverPercent: Si
                      } = hl,
                      Bs = yr({
                        rootClass: "ui-video-player__fullscreen-segment",
                        stylexStyles: $i.fullscreenSegment,
                        style: {
                          flexGrow: Kn.widthPercent
                        }
                      }),
                      Cr = yr({
                        rootClass: "ui-video-player__fullscreen-segment-label",
                        stylexStyles: [$i.fullscreenSegmentLabel, dr ? $i.fullscreenSegmentLabelActive : null, Y ? $i.fullscreenSegmentLabelDragging : null]
                      }),
                      Hr = X ? {
                        "--ui-video-player-fullscreen-track-bg": "rgba(255, 255, 255, 0.4)"
                      } : void 0,
                      Us = yr({
                        rootClass: "ui-video-player__fullscreen-segment-track",
                        stylexStyles: $i.fullscreenSegmentTrack,
                        style: Hr
                      }),
                      _o = yr({
                        rootClass: "ui-video-player__fullscreen-segment-hover-fill",
                        stylexStyles: $i.fullscreenSegmentHoverFill,
                        style: {
                          width: `${Si}%`
                        }
                      }),
                      Li = yr({
                        rootClass: "ui-video-player__fullscreen-segment-fill",
                        stylexStyles: $i.fullscreenSegmentFill,
                        style: {
                          width: `${Gr}%`
                        }
                      }),
                      cr = yr({
                        rootClass: "ui-video-player__fullscreen-thumb",
                        stylexStyles: [$i.fullscreenThumb, X || Y ? $i.fullscreenThumbActive : null],
                        style: {
                          left: `${Gr}%`
                        }
                      });
                    return twe("div", {
                      className: Bs.className,
                      style: Bs.style,
                      children: [de && Kn.label.length > 0 ? wB("button", {
                        type: "button",
                        "data-video-chapter-label": "",
                        className: Cr.className,
                        style: Cr.style,
                        title: Kn.label,
                        onClick: ar => ct(ar, Kn.startTime),
                        children: Kn.label
                      }) : null, twe("div", {
                        ref: ar => {
                          ar ? M.current.set(Fi, ar) : M.current.delete(Fi);
                        },
                        className: Us.className,
                        style: Us.style,
                        children: [X && !Y && Si > 0 && wB("div", {
                          className: _o.className,
                          style: _o.style
                        }), wB("div", {
                          ref: ar => {
                            ar ? O.current.set(Fi, ar) : O.current.delete(Fi);
                          },
                          className: Li.className,
                          style: Li.style
                        }), es && wB("div", {
                          ref: ar => {
                            ar ? j.current.set(Fi, ar) : j.current.delete(Fi);
                          },
                          className: cr.className,
                          style: cr.style
                        })]
                      })]
                    }, Kn.id);
                  })
                })]
              });
            on = mi.className, Xt = mi.style, vn = wo && wB("div", {
              className: rs.className,
              style: rs.style,
              onClick: mJ1,
              onKeyDown: YZh,
              children: twe("div", {
                className: As.className,
                style: As.style,
                children: [f !== void 0 && f.length > 0 ? wB("span", {
                  className: Ji.className,
                  style: Ji.style,
                  title: f,
                  "data-video-title": !0,
                  children: f
                }) : wB("span", {
                  "aria-hidden": !0
                }), twe("div", {
                  className: Wr.className,
                  style: Wr.style,
                  children: [g, h !== void 0 && wB("button", {
                    type: "button",
                    onClick: tn,
                    className: gs.className,
                    style: gs.style,
                    "aria-label": "Close fullscreen",
                    "data-video-close": "",
                    children: wB(Ane, {
                      name: "close",
                      size: 16
                    })
                  })]
                })]
              })
            }), Hn = wB("div", {
              className: _r.className,
              style: _r.style,
              "aria-hidden": !0
            }), Gn = "toolbar", Ei = "Video controls", Pn = zs.className, An = zs.style, zn = fJ1, kn = YZh, Di = de ? bl : null, un = Jr.className, Ln = Jr.style, Jn = wB("button", {
              type: "button",
              onClick: It,
              className: mo.className,
              style: mo.style,
              "aria-label": i ? "Pause" : "Play",
              children: i ? wB(Ane, {
                name: "debug-pause",
                size: 16
              }) : wB("span", {
                className: ml.className,
                style: ml.style,
                children: wB(Ane, {
                  name: "play",
                  size: 16
                })
              })
            }), Pi = de ? twe("span", {
              ref: H,
              className: Or.className,
              style: Or.style,
              "data-video-time-combined": "",
              children: [m2e(s), " / ", m2e(r)]
            }) : wB("span", {
              ref: H,
              className: Pa.className,
              style: Pa.style,
              children: m2e(s)
            }), Mi = de ? null : bl, $n = de ? wB("div", {
              className: go.className,
              style: go.style,
              "aria-hidden": !0,
              "data-video-control-spacer": ""
            }) : wB("span", {
              className: Pa.className,
              style: Pa.style,
              children: m2e(r)
            }), Nn = d !== void 0 && wB("button", {
              type: "button",
              onClick: Tt,
              className: mo.className,
              style: mo.style,
              "aria-label": w ? "Unmute" : "Mute",
              children: wB(Ane, {
                name: w ? "mute" : "unmute",
                size: 16
              })
            }), Vn = G, Ti = io.className, hi = io.style, Ai = twe("button", {
              type: "button",
              onClick: jt,
              className: Yo.className,
              style: Yo.style,
              "aria-label": `Playback speed: ${o}x`,
              "aria-haspopup": "menu",
              "aria-expanded": ce,
              title: `${o}x`,
              children: [o, "x"]
            }), Ci = ce && wB("div", {
              role: "menu",
              "aria-label": "Playback speed",
              className: nc.className,
              style: nc.style,
              "data-video-speed-menu": "",
              children: aka.map(hl => {
                const Fi = yn([$i.fullscreenSpeedOption, hl === o ? $i.fullscreenSpeedOptionActive : null]);
                return twe("button", {
                  type: "button",
                  role: "menuitem",
                  className: Fi.className,
                  style: Fi.style,
                  onClick: Kn => Wt(Kn, hl),
                  children: [hl, "x"]
                }, hl);
              })
            });
          }
          n[92] = s, n[93] = r, n[94] = tn, n[95] = Fe, n[96] = Re, n[97] = Pe, n[98] = ct, n[99] = Tt, n[100] = It, n[101] = nt, n[102] = Wt, n[103] = He, n[104] = oe, n[105] = te, n[106] = Y, n[107] = X, n[108] = w, n[109] = i, n[110] = p, n[111] = h, n[112] = d, n[113] = o, n[114] = xe, n[115] = de, n[116] = ce, n[117] = f, n[118] = g, n[119] = _e, n[120] = be, n[121] = Vn, n[122] = Ti, n[123] = hi, n[124] = Ai, n[125] = Ci, n[126] = un, n[127] = Ln, n[128] = Jn, n[129] = Pi, n[130] = Mi, n[131] = $n, n[132] = Nn, n[133] = Gn, n[134] = Ei, n[135] = Pn, n[136] = An, n[137] = zn, n[138] = kn, n[139] = Di, n[140] = on, n[141] = Xt, n[142] = vn, n[143] = Hn, n[144] = Rn;
        } else Vn = n[121], Ti = n[122], hi = n[123], Ai = n[124], Ci = n[125], un = n[126], Ln = n[127], Jn = n[128], Pi = n[129], Mi = n[130], $n = n[131], Nn = n[132], Gn = n[133], Ei = n[134], Pn = n[135], An = n[136], zn = n[137], kn = n[138], Di = n[139], on = n[140], Xt = n[141], vn = n[142], Hn = n[143], Rn = n[144];
        if (Rn !== Symbol.for("react.early_return_sentinel")) return Rn;
        let Bn;
        n[145] !== Vn || n[146] !== Ti || n[147] !== hi || n[148] !== Ai || n[149] !== Ci ? (Bn = twe("div", {
          ref: Vn,
          className: Ti,
          style: hi,
          children: [Ai, Ci]
        }), n[145] = Vn, n[146] = Ti, n[147] = hi, n[148] = Ai, n[149] = Ci, n[150] = Bn) : Bn = n[150];
        let Hi;
        n[151] !== un || n[152] !== Ln || n[153] !== Jn || n[154] !== Pi || n[155] !== Mi || n[156] !== $n || n[157] !== Nn || n[158] !== Bn ? (Hi = twe("div", {
          className: un,
          style: Ln,
          children: [Jn, Pi, Mi, $n, Nn, Bn]
        }), n[151] = un, n[152] = Ln, n[153] = Jn, n[154] = Pi, n[155] = Mi, n[156] = $n, n[157] = Nn, n[158] = Bn, n[159] = Hi) : Hi = n[159];
        let vi;
        n[160] !== Gn || n[161] !== Ei || n[162] !== Pn || n[163] !== An || n[164] !== zn || n[165] !== kn || n[166] !== Di || n[167] !== Hi ? (vi = twe("div", {
          role: Gn,
          "aria-label": Ei,
          className: Pn,
          style: An,
          onClick: zn,
          onKeyDown: kn,
          children: [Di, Hi]
        }), n[160] = Gn, n[161] = Ei, n[162] = Pn, n[163] = An, n[164] = zn, n[165] = kn, n[166] = Di, n[167] = Hi, n[168] = vi) : vi = n[168];
        let nr;
        return n[169] !== on || n[170] !== Xt || n[171] !== vn || n[172] !== Hn || n[173] !== vi ? (nr = twe("div", {
          className: on,
          style: Xt,
          children: [vn, Hn, vi]
        }), n[169] = on, n[170] = Xt, n[171] = vn, n[172] = Hn, n[173] = vi, n[174] = nr) : nr = n[174], nr;
      });
    }
  });
function QZh() {
  return Fgi.at(-1) ?? JZh;
}
function ZZh(t) {
  return Fgi.push(t), () => {
    const e = Fgi.lastIndexOf(t);
    e !== -1 && Fgi.splice(e, 1);
  };
}
function hka() {
  return QZh().get();
}
function pka(t) {
  QZh().set(t);
}
var mka,
  JZh,
  Fgi,
  fka = L({
    "video-mute-preference.js"() {
      "use strict";

      E(), mka = !1, JZh = {
        get: () => mka,
        set: t => {
          mka = t;
        }
      }, Fgi = [];
    }
  });
import { jsxs as eJh, jsx as hBr } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { memo as gJ1, useRef as pBr, useState as Zkt, useCallback as qZ, useEffect as Nkn, useMemo as gka } from "./react-runtime/react/esm-index-production.js";
import { createPortal as vJ1 } from "./react-runtime/react-dom/esm-index-production.js";