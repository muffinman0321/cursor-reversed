var vKl,
  _Kl,
  a6f = W({
    "FullscreenMediaControls.js"() {
      "use strict";

      I(), Ac(), V9f(), pKl(), GIn(), z9f(), yh(), lyt(), vKl = "data-video-chapter-label", _Kl = n6f(function (t) {
        const n = t6f(175),
          {
            isPlaying: i,
            duration: r,
            currentTime: s,
            playbackSpeed: o,
            onPlayPause: a,
            onSeek: c,
            onSpeedChange: l,
            isMuted: u,
            onToggleMute: h,
            onClose: p,
            isVisible: g,
            title: f,
            topBarActions: v,
            chapters: b,
            trimStartSeconds: y,
            trimEndSeconds: w,
            ownerWindow: E,
            frameWriterRef: x
          } = t,
          A = u === void 0 ? !1 : u;
        let M;
        n[0] !== b ? (M = b === void 0 ? [] : b, n[0] = b, n[1] = M) : M = n[1];
        const D = M,
          L = E === void 0 ? window : E;
        let O;
        n[2] === Symbol.for("react.memo_cache_sentinel") ? (O = new Map(), n[2] = O) : O = n[2];
        const F = K4e(O);
        let H;
        n[3] === Symbol.for("react.memo_cache_sentinel") ? (H = new Map(), n[3] = H) : H = n[3];
        const B = K4e(H);
        let G;
        n[4] === Symbol.for("react.memo_cache_sentinel") ? (G = new Map(), n[4] = G) : G = n[4];
        const j = K4e(G),
          q = K4e(null),
          z = K4e(null),
          Y = K4e(null),
          Z = K4e(null),
          X = K4e(null),
          K = K4e(null),
          [Q, te] = w8t(!1),
          [ee, ne] = w8t(!1),
          [oe, ce] = w8t(0),
          [le, ue] = w8t(0),
          [de, pe] = w8t(0),
          [fe, me] = w8t(!1),
          Ce = D.length > 1;
        let ye;
        n[5] !== D || n[6] !== Ce ? (ye = Ce ? D : [], n[5] = D, n[6] = Ce, n[7] = ye) : ye = n[7];
        let ke;
        n[8] !== r ? (ke = Number.isFinite(r) && r > 0 ? r : 60, n[8] = r, n[9] = ke) : ke = n[9];
        let Re;
        n[10] !== ye || n[11] !== ke || n[12] !== w || n[13] !== y ? (Re = q9f(ye, ke, y, w), n[10] = ye, n[11] = ke, n[12] = w, n[13] = y, n[14] = Re) : Re = n[14];
        const Ne = Re,
          Ke = Ne.length > 0 ? Ne[0].startTime : 0,
          qe = Ne.length > 0 ? Ne[Ne.length - 1].endTime : r,
          je = Math.max(0, qe - Ke);
        let it;
        n[15] !== Ne || n[16] !== Ke ? (it = qs => {
          const Ba = [];
          if (Ne.forEach((Fc, iu) => {
            const gh = F.current.get(iu)?.getBoundingClientRect();
            gh !== void 0 && Ba.push({
              segment: Fc,
              rect: gh
            });
          }), Ba.length === 0) return Ke;
          if (qs <= Ba[0].rect.left) return Ba[0].segment.startTime;
          for (const {
            segment: Fc,
            rect: iu
          } of Ba) if (qs <= iu.right) {
            if (iu.width <= 0 || Fc.endTime <= Fc.startTime) return Fc.startTime;
            const gh = Math.max(0, Math.min(1, (qs - iu.left) / iu.width));
            return Fc.startTime + gh * (Fc.endTime - Fc.startTime);
          }
          return Ba[Ba.length - 1].segment.endTime;
        }, n[15] = Ne, n[16] = Ke, n[17] = it) : it = n[17];
        const Ge = it;
        let Xe;
        n[18] !== Ge || n[19] !== c ? (Xe = qs => {
          const Ba = Ge(qs);
          c(Ba);
        }, n[18] = Ge, n[19] = c, n[20] = Xe) : Xe = n[20];
        const Be = Xe;
        let dt;
        n[21] !== Be ? (dt = qs => {
          gKl(qs) || (qs.preventDefault(), qs.stopPropagation(), te(!0), Be(qs.clientX));
        }, n[21] = Be, n[22] = dt) : dt = n[22];
        const et = dt;
        let Qe;
        n[23] !== Be ? (Qe = qs => {
          gKl(qs) || (qs.preventDefault(), qs.stopPropagation(), Be(qs.clientX));
        }, n[23] = Be, n[24] = Qe) : Qe = n[24];
        const lt = Qe;
        let xe;
        n[25] === Symbol.for("react.memo_cache_sentinel") ? (xe = () => {
          ne(!1), ce(0), ue(0), pe(0);
        }, n[25] = xe) : xe = n[25];
        const rt = xe;
        let Ue;
        n[26] === Symbol.for("react.memo_cache_sentinel") ? (Ue = () => {
          rt();
        }, n[26] = Ue) : Ue = n[26];
        const mt = Ue;
        let at;
        n[27] !== Ge || n[28] !== Q ? (at = qs => {
          if (Q) return;
          ne(!0);
          const Ba = Ge(qs.clientX);
          ce(Ba);
          const Fc = Z.current;
          if (Fc) {
            const iu = Fc.getBoundingClientRect();
            ue(Math.max(0, Math.min(iu.width, qs.clientX - iu.left)));
          }
        }, n[27] = Ge, n[28] = Q, n[29] = at) : at = n[29];
        const Je = at;
        let ht;
        n[30] !== Q || n[31] !== Be ? (ht = qs => {
          Q && Be(qs.clientX);
        }, n[30] = Q, n[31] = Be, n[32] = ht) : ht = n[32];
        const Ot = ht;
        let Tt;
        n[33] === Symbol.for("react.memo_cache_sentinel") ? (Tt = () => {
          te(!1);
        }, n[33] = Tt) : Tt = n[33];
        const Wt = Tt;
        let Ht;
        n[34] !== s || n[35] !== c || n[36] !== je || n[37] !== qe || n[38] !== Ke ? (Ht = qs => {
          if (je <= 0) return;
          const Ba = je * .05,
            Fc = Y.current ?? s;
          let iu;
          e: switch (qs.key) {
            case "ArrowLeft":
            case "ArrowDown":
              {
                qs.preventDefault(), iu = Math.max(Ke, Fc - Ba);
                break e;
              }
            case "ArrowRight":
            case "ArrowUp":
              {
                qs.preventDefault(), iu = Math.min(qe, Fc + Ba);
                break e;
              }
            case "Home":
              {
                qs.preventDefault(), iu = Ke;
                break e;
              }
            case "End":
              {
                qs.preventDefault(), iu = qe;
                break e;
              }
            default:
              return;
          }
          c(iu);
        }, n[34] = s, n[35] = c, n[36] = je, n[37] = qe, n[38] = Ke, n[39] = Ht) : Ht = n[39];
        const Pt = Ht;
        let Kt;
        n[40] !== c ? (Kt = (qs, Ba) => {
          qs.preventDefault(), qs.stopPropagation(), c(Ba);
        }, n[40] = c, n[41] = Kt) : Kt = n[41];
        const gt = Kt;
        let st;
        if (n[42] !== s || n[43] !== oe || n[44] !== Ne) {
          let qs;
          n[46] !== s || n[47] !== oe || n[48] !== Ne.length ? (qs = (Ba, Fc) => {
            const iu = Ba.endTime - Ba.startTime,
              gh = Fc === Ne.length - 1;
            let Kp = 0,
              na = !1;
            const Zc = gh ? s >= Ba.startTime && s <= Ba.endTime : s >= Ba.startTime && s < Ba.endTime;
            Zc && iu > 0 ? (Kp = (s - Ba.startTime) / iu * 100, na = !0) : s >= Ba.endTime && (Kp = 100);
            let pl = 0;
            return (gh ? oe >= Ba.startTime && oe <= Ba.endTime : oe >= Ba.startTime && oe < Ba.endTime) && iu > 0 ? pl = (oe - Ba.startTime) / iu * 100 : oe >= Ba.endTime && (pl = 100), {
              segment: Ba,
              isActive: Zc,
              progressPercent: Kp,
              hasThumb: na,
              hoverPercent: pl
            };
          }, n[46] = s, n[47] = oe, n[48] = Ne.length, n[49] = qs) : qs = n[49], st = Ne.map(qs), n[42] = s, n[43] = oe, n[44] = Ne, n[45] = st;
        } else st = n[45];
        const tt = st;
        let St;
        e: {
          for (let qs = 0; qs < Ne.length; qs++) {
            const Ba = Ne[qs];
            if (qs === Ne.length - 1 ? oe >= Ba.startTime && oe <= Ba.endTime : oe >= Ba.startTime && oe < Ba.endTime) {
              St = Ba.label.length > 0 ? Ba.label : void 0;
              break e;
            }
          }
          St = void 0;
        }
        const kt = St;
        let bt;
        n[50] !== Ne || n[51] !== je || n[52] !== Ke ? (bt = qs => {
          Y.current = qs;
          const Ba = q.current;
          if (Ba === null) return !0;
          let Fc = !1;
          Ne.forEach((gh, Kp) => {
            const na = gh.endTime - gh.startTime,
              ia = (Kp === Ne.length - 1 ? qs >= gh.startTime && qs <= gh.endTime : qs >= gh.startTime && qs < gh.endTime) && na > 0;
            let Ll = 0;
            ia ? Ll = (qs - gh.startTime) / na * 100 : qs >= gh.endTime && (Ll = 100);
            const om = B.current.get(Kp);
            om !== void 0 && (om.style.width = `${Ll}%`);
            const am = j.current.get(Kp);
            am !== void 0 && ia ? am.style.left = `${Ll}%` : ia !== (am !== void 0) && (Fc = !0);
          }), Ba.setAttribute("aria-valuenow", String(je > 0 ? Math.max(0, Math.min(100, (qs - Ke) / je * 100)) : 0));
          const iu = z.current?.firstChild;
          return iu != null && (iu.nodeValue = h1e(qs)), !Fc;
        }, n[50] = Ne, n[51] = je, n[52] = Ke, n[53] = bt) : bt = n[53];
        const Bt = bt;
        let Xt, tn;
        n[54] !== s ? (Xt = () => {
          Y.current = s;
        }, tn = [s], n[54] = s, n[55] = Xt, n[56] = tn) : (Xt = n[55], tn = n[56]), jIn(Xt, tn);
        let ln, an;
        n[57] !== x || n[58] !== Bt ? (ln = () => {
          if (x !== void 0) return x.current = Bt, () => {
            x.current = null;
          };
        }, an = [x, Bt], n[57] = x, n[58] = Bt, n[59] = ln, n[60] = an) : (ln = n[59], an = n[60]), jIn(ln, an);
        let pn;
        n[61] !== a ? (pn = qs => {
          qs.stopPropagation(), a();
        }, n[61] = a, n[62] = pn) : pn = n[62];
        const In = pn;
        let Nn;
        n[63] !== h ? (Nn = qs => {
          qs.stopPropagation(), h?.();
        }, n[63] = h, n[64] = Nn) : Nn = n[64];
        const Ln = Nn;
        let Ni;
        n[65] === Symbol.for("react.memo_cache_sentinel") ? (Ni = qs => {
          qs.stopPropagation(), me(r6f);
        }, n[65] = Ni) : Ni = n[65];
        const Hi = Ni;
        let Qn;
        n[66] !== l ? (Qn = (qs, Ba) => {
          qs.stopPropagation(), l(Ba), me(!1);
        }, n[66] = l, n[67] = Qn) : Qn = n[67];
        const Bn = Qn;
        let Ti;
        n[68] !== p ? (Ti = qs => {
          qs.stopPropagation(), p?.();
        }, n[68] = p, n[69] = Ti) : Ti = n[69];
        const cr = Ti;
        let _r, Qr;
        n[70] !== Ot || n[71] !== Q || n[72] !== L ? (_r = () => {
          if (Q) return L.addEventListener("mousemove", Ot), L.addEventListener("mouseup", Wt), () => {
            L.removeEventListener("mousemove", Ot), L.removeEventListener("mouseup", Wt);
          };
        }, Qr = [Q, Ot, Wt, L], n[70] = Ot, n[71] = Q, n[72] = L, n[73] = _r, n[74] = Qr) : (_r = n[73], Qr = n[74]), jIn(_r, Qr);
        let Dr, si;
        n[75] !== L || n[76] !== fe ? (Dr = () => {
          if (!fe) return;
          const qs = Ba => {
            K.current && !K.current.contains(Ba.target) && me(!1);
          };
          return L.document.addEventListener("mousedown", qs), () => {
            L.document.removeEventListener("mousedown", qs);
          };
        }, si = [fe, L], n[75] = L, n[76] = fe, n[77] = Dr, n[78] = si) : (Dr = n[77], si = n[78]), jIn(Dr, si);
        let Pr, Tr;
        n[79] !== g ? (Pr = () => {
          g || (me(!1), rt());
        }, Tr = [g, rt], n[79] = g, n[80] = Pr, n[81] = Tr) : (Pr = n[80], Tr = n[81]), jIn(Pr, Tr);
        let wr;
        n[82] !== le || n[83] !== Q || n[84] !== ee ? (wr = () => {
          if (!ee || Q) return;
          const qs = X.current,
            Ba = Z.current;
          if (!qs || !Ba) return;
          const Fc = qs.offsetWidth / 2,
            iu = Math.max(Fc, Ba.clientWidth - Fc);
          pe(Math.max(Fc, Math.min(iu, le)));
        }, n[82] = le, n[83] = Q, n[84] = ee, n[85] = wr) : wr = n[85];
        let gs;
        n[86] !== kt || n[87] !== oe || n[88] !== le || n[89] !== Q || n[90] !== ee ? (gs = [ee, Q, le, oe, kt], n[86] = kt, n[87] = oe, n[88] = le, n[89] = Q, n[90] = ee, n[91] = gs) : gs = n[91], i6f(wr, gs);
        let Er, so, ss, ra, Vo, li, gr, es, Ra, _c, ji, hr, Gi, bs, qo, Fa, ta, Ss, la, xn, An, Jn, or, $n;
        if (n[92] !== s || n[93] !== r || n[94] !== cr || n[95] !== lt || n[96] !== et || n[97] !== Je || n[98] !== gt || n[99] !== Ln || n[100] !== In || n[101] !== Pt || n[102] !== Bn || n[103] !== kt || n[104] !== de || n[105] !== oe || n[106] !== Q || n[107] !== ee || n[108] !== A || n[109] !== i || n[110] !== g || n[111] !== p || n[112] !== h || n[113] !== o || n[114] !== tt || n[115] !== Ce || n[116] !== fe || n[117] !== f || n[118] !== v || n[119] !== je || n[120] !== Ke) {
          $n = Symbol.for("react.early_return_sentinel");
          e: {
            const qs = j9f(),
              Ba = Pn([qs.fullscreenRoot, g ? null : qs.fullscreenRootHidden]),
              Fc = Pn(qs.fullscreenSpacer),
              iu = Pn(qs.fullscreenTopScrim),
              gh = Pn(qs.fullscreenTopBar),
              Kp = Pn(qs.fullscreenTopBarTrailing),
              na = Pn(qs.fullscreenTitle),
              Zc = Pn(qs.fullscreenClose),
              pl = Pn(qs.fullscreenBar),
              ia = Pn(qs.fullscreenBottom),
              Ll = Pn(qs.fullscreenPlay),
              om = Pn(qs.fullscreenPlayIcon),
              am = Pn(qs.fullscreenTime),
              Ro = Pn(qs.fullscreenTimeCombined),
              zl = Pn(qs.fullscreenControlSpacer),
              th = Pn(Ce ? qs.fullscreenChapterTimeline : qs.fullscreenSegmentsWrapper),
              Mh = Pn([qs.fullscreenSegments, Q ? qs.fullscreenSegmentsDragging : null]),
              sh = Pn(qs.fullscreenHoverPreview),
              Xv = Pn(qs.fullscreenHoverPreviewTime),
              Ha = Pn(qs.fullscreenHoverPreviewTitle),
              ch = Pn(qs.fullscreenSpeedDropdown),
              tp = Pn(qs.fullscreenSpeed),
              J_ = Pn(qs.fullscreenSpeedMenu);
            if (!g) {
              $n = fF("div", {
                className: Ba.className,
                style: Ba.style,
                "aria-hidden": !0
              });
              break e;
            }
            const sk = f !== void 0 && f.length > 0 || v != null || p !== void 0,
              ex = vde("div", {
                ref: Z,
                className: th.className,
                style: th.style,
                onMouseLeave: mt,
                onMouseMove: Je,
                children: [ee && !Q && vde("div", {
                  ref: X,
                  className: sh.className,
                  style: {
                    ...sh.style,
                    left: de
                  },
                  "data-video-hover-preview": "",
                  children: [fF("span", {
                    className: Xv.className,
                    style: Xv.style,
                    children: h1e(oe)
                  }), kt !== void 0 && fF("span", {
                    className: Ha.className,
                    style: Ha.style,
                    children: kt
                  })]
                }), fF("div", {
                  ref: q,
                  className: Mh.className,
                  style: Mh.style,
                  onMouseDown: et,
                  onClick: lt,
                  onKeyDown: Pt,
                  role: "slider",
                  tabIndex: 0,
                  "aria-valuemin": 0,
                  "aria-valuemax": 100,
                  "aria-valuenow": je > 0 ? Math.max(0, Math.min(100, (s - Ke) / je * 100)) : 0,
                  "aria-label": "Video progress",
                  children: tt.map((Gg, ir) => {
                    const {
                        segment: Hn,
                        isActive: Br,
                        progressPercent: Ys,
                        hasThumb: Xo,
                        hoverPercent: as
                      } = Gg,
                      Kl = qr({
                        rootClass: "ui-video-player__fullscreen-segment",
                        stylexStyles: qs.fullscreenSegment,
                        style: {
                          flexGrow: Hn.widthPercent
                        }
                      }),
                      Ns = qr({
                        rootClass: "ui-video-player__fullscreen-segment-label",
                        stylexStyles: [qs.fullscreenSegmentLabel, Br ? qs.fullscreenSegmentLabelActive : null, Q ? qs.fullscreenSegmentLabelDragging : null]
                      }),
                      go = ee ? {
                        "--ui-video-player-fullscreen-track-bg": "rgba(255, 255, 255, 0.4)"
                      } : void 0,
                      va = qr({
                        rootClass: "ui-video-player__fullscreen-segment-track",
                        stylexStyles: qs.fullscreenSegmentTrack,
                        style: go
                      }),
                      Ic = qr({
                        rootClass: "ui-video-player__fullscreen-segment-hover-fill",
                        stylexStyles: qs.fullscreenSegmentHoverFill,
                        style: {
                          width: `${as}%`
                        }
                      }),
                      qh = qr({
                        rootClass: "ui-video-player__fullscreen-segment-fill",
                        stylexStyles: qs.fullscreenSegmentFill,
                        style: {
                          width: `${Ys}%`
                        }
                      }),
                      Nl = qr({
                        rootClass: "ui-video-player__fullscreen-thumb",
                        stylexStyles: [qs.fullscreenThumb, ee || Q ? qs.fullscreenThumbActive : null],
                        style: {
                          left: `${Ys}%`
                        }
                      });
                    return vde("div", {
                      className: Kl.className,
                      style: Kl.style,
                      children: [Ce && Hn.label.length > 0 ? fF("button", {
                        type: "button",
                        "data-video-chapter-label": "",
                        className: Ns.className,
                        style: Ns.style,
                        title: Hn.label,
                        onClick: ml => gt(ml, Hn.startTime),
                        children: Hn.label
                      }) : null, vde("div", {
                        ref: ml => {
                          ml ? F.current.set(ir, ml) : F.current.delete(ir);
                        },
                        className: va.className,
                        style: va.style,
                        children: [ee && !Q && as > 0 && fF("div", {
                          className: Ic.className,
                          style: Ic.style
                        }), fF("div", {
                          ref: ml => {
                            ml ? B.current.set(ir, ml) : B.current.delete(ir);
                          },
                          className: qh.className,
                          style: qh.style
                        }), Xo && fF("div", {
                          ref: ml => {
                            ml ? j.current.set(ir, ml) : j.current.delete(ir);
                          },
                          className: Nl.className,
                          style: Nl.style
                        })]
                      })]
                    }, Hn.id);
                  })
                })]
              });
            xn = Ba.className, An = Ba.style, Jn = sk && fF("div", {
              className: iu.className,
              style: iu.style,
              onClick: s6f,
              onKeyDown: fKl,
              children: vde("div", {
                className: gh.className,
                style: gh.style,
                children: [f !== void 0 && f.length > 0 ? fF("span", {
                  className: na.className,
                  style: na.style,
                  title: f,
                  "data-video-title": !0,
                  children: f
                }) : fF("span", {
                  "aria-hidden": !0
                }), vde("div", {
                  className: Kp.className,
                  style: Kp.style,
                  children: [v, p !== void 0 && fF("button", {
                    type: "button",
                    onClick: cr,
                    className: Zc.className,
                    style: Zc.style,
                    "aria-label": "Close fullscreen",
                    "data-video-close": "",
                    children: fF(RX, {
                      name: "close",
                      size: 16
                    })
                  })]
                })]
              })
            }), or = fF("div", {
              className: Fc.className,
              style: Fc.style,
              "aria-hidden": !0
            }), Gi = "toolbar", bs = "Video controls", qo = pl.className, Fa = pl.style, ta = o6f, Ss = fKl, la = Ce ? ex : null, li = ia.className, gr = ia.style, es = fF("button", {
              type: "button",
              onClick: In,
              className: Ll.className,
              style: Ll.style,
              "aria-label": i ? "Pause" : "Play",
              children: i ? fF(RX, {
                name: "debug-pause",
                size: 16
              }) : fF("span", {
                className: om.className,
                style: om.style,
                children: fF(RX, {
                  name: "play",
                  size: 16
                })
              })
            }), Ra = Ce ? vde("span", {
              ref: z,
              className: Ro.className,
              style: Ro.style,
              "data-video-time-combined": "",
              children: [h1e(s), " / ", h1e(r)]
            }) : fF("span", {
              ref: z,
              className: am.className,
              style: am.style,
              children: h1e(s)
            }), _c = Ce ? null : ex, ji = Ce ? fF("div", {
              className: zl.className,
              style: zl.style,
              "aria-hidden": !0,
              "data-video-control-spacer": ""
            }) : fF("span", {
              className: am.className,
              style: am.style,
              children: h1e(r)
            }), hr = h !== void 0 && fF("button", {
              type: "button",
              onClick: Ln,
              className: Ll.className,
              style: Ll.style,
              "aria-label": A ? "Unmute" : "Mute",
              children: fF(RX, {
                name: A ? "mute" : "unmute",
                size: 16
              })
            }), Er = K, so = ch.className, ss = ch.style, ra = vde("button", {
              type: "button",
              onClick: Hi,
              className: tp.className,
              style: tp.style,
              "aria-label": `Playback speed: ${o}x`,
              "aria-haspopup": "menu",
              "aria-expanded": fe,
              title: `${o}x`,
              children: [o, "x"]
            }), Vo = fe && fF("div", {
              role: "menu",
              "aria-label": "Playback speed",
              className: J_.className,
              style: J_.style,
              "data-video-speed-menu": "",
              children: hKl.map(Gg => {
                const ir = Pn([qs.fullscreenSpeedOption, Gg === o ? qs.fullscreenSpeedOptionActive : null]);
                return vde("button", {
                  type: "button",
                  role: "menuitem",
                  className: ir.className,
                  style: ir.style,
                  onClick: Hn => Bn(Hn, Gg),
                  children: [Gg, "x"]
                }, Gg);
              })
            });
          }
          n[92] = s, n[93] = r, n[94] = cr, n[95] = lt, n[96] = et, n[97] = Je, n[98] = gt, n[99] = Ln, n[100] = In, n[101] = Pt, n[102] = Bn, n[103] = kt, n[104] = de, n[105] = oe, n[106] = Q, n[107] = ee, n[108] = A, n[109] = i, n[110] = g, n[111] = p, n[112] = h, n[113] = o, n[114] = tt, n[115] = Ce, n[116] = fe, n[117] = f, n[118] = v, n[119] = je, n[120] = Ke, n[121] = Er, n[122] = so, n[123] = ss, n[124] = ra, n[125] = Vo, n[126] = li, n[127] = gr, n[128] = es, n[129] = Ra, n[130] = _c, n[131] = ji, n[132] = hr, n[133] = Gi, n[134] = bs, n[135] = qo, n[136] = Fa, n[137] = ta, n[138] = Ss, n[139] = la, n[140] = xn, n[141] = An, n[142] = Jn, n[143] = or, n[144] = $n;
        } else Er = n[121], so = n[122], ss = n[123], ra = n[124], Vo = n[125], li = n[126], gr = n[127], es = n[128], Ra = n[129], _c = n[130], ji = n[131], hr = n[132], Gi = n[133], bs = n[134], qo = n[135], Fa = n[136], ta = n[137], Ss = n[138], la = n[139], xn = n[140], An = n[141], Jn = n[142], or = n[143], $n = n[144];
        if ($n !== Symbol.for("react.early_return_sentinel")) return $n;
        let vi;
        n[145] !== Er || n[146] !== so || n[147] !== ss || n[148] !== ra || n[149] !== Vo ? (vi = vde("div", {
          ref: Er,
          className: so,
          style: ss,
          children: [ra, Vo]
        }), n[145] = Er, n[146] = so, n[147] = ss, n[148] = ra, n[149] = Vo, n[150] = vi) : vi = n[150];
        let no;
        n[151] !== li || n[152] !== gr || n[153] !== es || n[154] !== Ra || n[155] !== _c || n[156] !== ji || n[157] !== hr || n[158] !== vi ? (no = vde("div", {
          className: li,
          style: gr,
          children: [es, Ra, _c, ji, hr, vi]
        }), n[151] = li, n[152] = gr, n[153] = es, n[154] = Ra, n[155] = _c, n[156] = ji, n[157] = hr, n[158] = vi, n[159] = no) : no = n[159];
        let oo;
        n[160] !== Gi || n[161] !== bs || n[162] !== qo || n[163] !== Fa || n[164] !== ta || n[165] !== Ss || n[166] !== la || n[167] !== no ? (oo = vde("div", {
          role: Gi,
          "aria-label": bs,
          className: qo,
          style: Fa,
          onClick: ta,
          onKeyDown: Ss,
          children: [la, no]
        }), n[160] = Gi, n[161] = bs, n[162] = qo, n[163] = Fa, n[164] = ta, n[165] = Ss, n[166] = la, n[167] = no, n[168] = oo) : oo = n[168];
        let jo;
        return n[169] !== xn || n[170] !== An || n[171] !== Jn || n[172] !== or || n[173] !== oo ? (jo = vde("div", {
          className: xn,
          style: An,
          children: [Jn, or, oo]
        }), n[169] = xn, n[170] = An, n[171] = Jn, n[172] = or, n[173] = oo, n[174] = jo) : jo = n[174], jo;
      });
    }
  });
function bKl() {
  return VIn.at(-1) ?? yKl;
}
function c6f(e) {
  return VIn.push(e), () => {
    const t = VIn.lastIndexOf(e);
    t !== -1 && VIn.splice(t, 1);
  };
}
function l6f() {
  return bKl().get();
}
function u6f(e) {
  bKl().set(e);
}
var oPs,
  yKl,
  VIn,
  SKl = W({
    "video-mute-preference.js"() {
      "use strict";

      I(), oPs = !1, yKl = {
        get: () => oPs,
        set: e => {
          oPs = e;
        }
      }, VIn = [];
    }
  });
import { jsxs as kKl, jsx as yOi } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { memo as d6f, useRef as SOi, useState as MQe, useCallback as yG, useEffect as C8t, useMemo as aPs } from "./react-runtime/react/esm-index-production.js";
import { createPortal as h6f } from "./react-runtime/react-dom/esm-index-production.js";