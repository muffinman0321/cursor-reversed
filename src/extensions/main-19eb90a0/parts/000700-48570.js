48570(e, t, r) {
      "use strict";

      r.d(t, {
        oM: () => T,
        om: () => L,
        BG: () => j,
        O5: () => N,
        k6: () => $
      });
      var n = r(5393);
      const s = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
        o = Buffer.from([0, 0, 0, 0, 73, 69, 78, 68, 174, 66, 96, 130]),
        i = e => 1 === e || e >= 208 && e <= 216,
        a = e => 192 === e || 193 === e || 194 === e,
        c = e => e >= 195 && e <= 207 && 196 !== e && 200 !== e && 204 !== e,
        l = e => (e => {
          if (e.length < s.length + 25 + o.length || !e.subarray(0, s.length).equals(s) || 13 !== e.readUInt32BE(8) || "IHDR" !== e.toString("ascii", 12, 16) || !e.subarray(e.length - o.length).equals(o)) return;
          const t = e.readUInt32BE(16),
            r = e.readUInt32BE(20);
          return t < 1 || r < 1 ? void 0 : {
            mimeType: "image/png",
            width: t,
            height: r
          };
        })(e) ?? (e => {
          if (e.length < 4 || 255 !== e[0] || 216 !== e[1] || 255 !== e[e.length - 2] || 217 !== e[e.length - 1]) return;
          let t = 2;
          for (; t + 4 <= e.length;) {
            if (255 !== e[t]) return;
            const r = e[t + 1];
            if (255 === r) {
              t += 1;
              continue;
            }
            if (i(r)) {
              t += 2;
              continue;
            }
            if (218 === r || 217 === r || c(r)) return;
            const n = e.readUInt16BE(t + 2);
            if (n < 2) return;
            if (a(r)) {
              if (n < 8 || t + 9 > e.length) return;
              const r = e.readUInt16BE(t + 5),
                s = e.readUInt16BE(t + 7);
              if (s < 1 || r < 1) return;
              return {
                mimeType: "image/jpeg",
                width: s,
                height: r
              };
            }
            t += 2 + n;
          }
        })(e),
        u = (e, t) => ({
          width: Math.max(e?.width ?? 0, t.width),
          height: Math.max(e?.height ?? 0, t.height)
        }),
        d = (e, t) => {
          for (; t < e.length && 0 !== e[t];) t += 1 + e[t];
          return t + 1;
        },
        p = e => {
          const t = e.toString("latin1", 0, 6);
          return e.subarray(0, s.length).equals(s) ? "png" : t.startsWith("ÿØÿ") ? "jpeg" : "GIF87a" === t || "GIF89a" === t ? "gif" : t.startsWith("BM") ? "bmp" : t.startsWith("II*\0") || t.startsWith("MM\0*") ? "tiff" : t.startsWith("ID3") ? "id3" : void 0;
        },
        m = (e, t) => {
          switch (t) {
            case "png":
              return (e => {
                let t,
                  r = s.length;
                for (; r + 16 <= e.length;) "IHDR" === e.toString("ascii", r + 4, r + 8) && (t = u(t, {
                  width: e.readUInt32BE(r + 8),
                  height: e.readUInt32BE(r + 12)
                })), r += 12 + e.readUInt32BE(r);
                return t;
              })(e);
            case "gif":
              return (e => {
                if (e.length < 13) return;
                const t = {
                  width: e.readUInt16LE(6),
                  height: e.readUInt16LE(8)
                };
                let r = 13 + (128 & (n = e[10]) ? 3 << 1 + (7 & n) : 0);
                for (var n; r < e.length;) {
                  const n = r;
                  if (44 === e[n] && n + 10 <= e.length) return u(t, {
                    width: e.readUInt16LE(n + 5),
                    height: e.readUInt16LE(n + 7)
                  });
                  if (33 === e[n] && 249 === e[n + 1]) r = n + 8;else if (33 === e[n] && 254 === e[n + 1]) r = d(e, n + 2);else {
                    if (33 !== e[n] || 255 !== e[n + 1]) break;
                    r = 11 === e[n + 2] ? d(e, n + 14) : n + 19;
                  }
                }
                return t;
              })(e);
            case "bmp":
              return (e => e.length < 26 ? void 0 : {
                width: e.readUInt32LE(18),
                height: Math.abs(e.readInt32LE(22))
              })(e);
          }
        };
      var h = r(57075),
        f = r(38522);
      const g = {
          0: 1,
          2: 3,
          4: 2,
          6: 4
        },
        y = e => {
          let t;
          const r = [];
          let n = 8;
          for (; n + 12 <= e.length;) {
            const s = e.readUInt32BE(n),
              o = e.toString("ascii", n + 4, n + 8),
              i = e.subarray(n + 8, n + 8 + s);
            if (i.length !== s) return;
            if ("IHDR" === o) {
              const e = g[i[9]];
              if (void 0 !== t || 13 !== s || 8 !== i[8] || 0 !== i[12] || void 0 === e) return;
              t = {
                width: i.readUInt32BE(0),
                height: i.readUInt32BE(4),
                channels: e
              };
            } else if ("IDAT" === o) r.push(i);else {
              if ("tRNS" === o) return;
              if ("IEND" === o) break;
            }
            n += s + 12;
          }
          return void 0 === t || 0 === r.length ? void 0 : {
            ...t,
            idat: r
          };
        },
        w = ({
          filter: e,
          row: t,
          previous: r,
          bytesPerPixel: n
        }) => {
          if (0 !== e) for (let s = 0; s < t.length; s++) {
            const o = s >= n ? t[s - n] : 0,
              i = r[s];
            switch (e) {
              case 1:
                t[s] += o;
                break;
              case 2:
                t[s] += i;
                break;
              case 3:
                t[s] += o + i >> 1;
                break;
              case 4:
                {
                  const e = s >= n ? r[s - n] : 0,
                    a = o + i - e,
                    c = Math.abs(a - o),
                    l = Math.abs(a - i),
                    u = Math.abs(a - e);
                  t[s] += c <= l && c <= u ? o : l <= u ? i : e;
                  break;
                }
              default:
                throw new Error(`unknown PNG filter type ${e}`);
            }
          }
        },
        v = ({
          row: e,
          channels: t,
          columnOf: r,
          sums: n,
          counts: s
        }) => {
          const o = t < 3;
          for (let i = 0, a = 0; i < r.length; i++, a += t) {
            const c = e[a],
              l = o ? c : e[a + 1],
              u = o ? c : e[a + 2],
              d = 2 === t ? e[a + 1] : 4 === t ? e[a + 3] : 255,
              p = 4 * r[i];
            n[p] += c * d, n[p + 1] += l * d, n[p + 2] += u * d, n[p + 3] += d, s[r[i]]++;
          }
        },
        _ = ({
          out: e,
          outY: t,
          width: r,
          sums: n,
          counts: s
        }) => {
          for (let o = 0; o < r; o++) {
            const i = 4 * o,
              a = n[i + 3],
              c = 4 * (t * r + o);
            a > 0 && (e[c] = Math.round(n[i] / a), e[c + 1] = Math.round(n[i + 1] / a), e[c + 2] = Math.round(n[i + 2] / a), e[c + 3] = Math.round(a / s[o]));
          }
          n.fill(0), s.fill(0);
        },
        b = {
          0: 1,
          2: 3,
          3: 1,
          4: 2,
          6: 4
        },
        S = [1, 2, 4, 8, 16],
        k = [[0, 0, 8, 8], [4, 0, 8, 8], [0, 4, 4, 8], [2, 0, 4, 4], [0, 2, 2, 4], [1, 0, 2, 2], [0, 1, 1, 2]],
        I = async e => {
          const t = x(e);
          if (void 0 === t) return;
          const r = E(t);
          let n = 0;
          const s = h.Readable.from(t.idat).pipe((0, f.createInflate)());
          for await (const e of s) if (n += e.length, n >= r) return void s.destroy();
          throw new Error(`PNG pixel data ends after ${n} of ${r} bytes`);
        },
        x = e => {
          let t;
          const r = [];
          let n = 8;
          for (; n + 12 <= e.length;) {
            const s = e.readUInt32BE(n),
              o = e.toString("ascii", n + 4, n + 8),
              i = e.subarray(n + 8, n + 8 + s);
            if ("IHDR" === o && void 0 === t && 13 === i.length) {
              const e = b[i[9]];
              if (void 0 === e || !S.includes(i[8]) || i[12] > 1) return;
              t = {
                width: i.readUInt32BE(0),
                height: i.readUInt32BE(4),
                bitsPerPixel: e * i[8],
                interlaced: 1 === i[12]
              };
            } else if ("IDAT" === o) r.push(i);else if ("IEND" === o) break;
            n += s + 12;
          }
          return void 0 === t || 0 === r.length ? void 0 : {
            ...t,
            idat: r
          };
        },
        E = ({
          width: e,
          height: t,
          bitsPerPixel: r,
          interlaced: n
        }) => {
          const s = (e, t) => e <= 0 || t <= 0 ? 0 : t * (1 + Math.ceil(e * r / 8));
          return n ? k.reduce((r, [n, o, i, a]) => r + s(Math.ceil((e - n) / i), Math.ceil((t - o) / a)), 0) : s(e, t);
        };
      var C = r(61522);
      const T = [{
          width: 1280,
          height: 800
        }, {
          width: 1456,
          height: 840
        }],
        P = 1048576,
        A = e => new Uint8Array(e.buffer, e.byteOffset, e.byteLength);
      const J = (e, t, r = 1024) => function (e, t, r = 1024) {
          if (e < 1 || t < 1) return {
            width: e,
            height: t,
            needsResize: !1
          };
          const n = Math.max(e, t);
          if (n <= r) return {
            width: e,
            height: t,
            needsResize: !1
          };
          const s = Math.min(e, t);
          if (s < 8) return {
            width: e,
            height: t,
            needsResize: !1
          };
          let o = r / n,
            i = Math.max(1, Math.round(e * o)),
            a = Math.max(1, Math.round(t * o));
          return (i < 8 || a < 8) && (o = 8 / s, i = Math.max(8, Math.round(e * o)), a = Math.max(8, Math.round(t * o))), {
            width: i,
            height: a,
            needsResize: i !== e || a !== t
          };
        }(e, t, r),
        R = (e, t, r) => {
          e.resize({
            w: t,
            h: r
          });
        },
        B = 178956970,
        M = 1e6,
        q = e => {
          if (void 0 === e) throw new Error("image dimensions could not be read before decoding");
          const {
            width: t,
            height: r
          } = e;
          if (!(t * r <= B)) throw new Error(`image dimensions ${t}x${r} exceed the 178956970 pixel decode limit`);
          if (!(Math.max(t, r) <= M)) throw new Error(`image dimensions ${t}x${r} exceed the 1000000 pixel side limit`);
        },
        O = (e, t) => {
          switch (t) {
            case "tiff":
              throw new Error("TIFF images are not supported; convert the image to PNG or JPEG");
            case "id3":
              throw new Error("images that start with an ID3 tag are not supported");
            case "jpeg":
              return;
            default:
              q(m(e, t));
          }
        };
      let D;
      const N = async (e, t) => {
          if ((0, C.vE)(e)) return (async (e, t) => {
            const r = (0, C.gy)(e);
            if (!0 === t?.preserveWebpDimensions && void 0 !== r) return {
              data: A(e),
              mimeType: "image/webp"
            };
            const s = void 0 !== r && T.some(e => e.width === r.width && e.height === r.height);
            if (void 0 !== r && (s || !J(r.width, r.height, 1280).needsResize) && e.length <= P) return {
              data: A(e),
              mimeType: "image/webp"
            };
            if ("passthrough" === t?.webpWithoutCodec && !(0, C.Tr)()) return {
              data: A(e),
              mimeType: "image/webp"
            };
            q(r);
            const o = await (0, C.jn)(e),
              i = (await (0, n.I)()).fromBitmap({
                data: Buffer.from(o.data),
                width: o.width,
                height: o.height
              });
            let {
              width: a,
              height: c,
              needsResize: l
            } = s ? {
              width: i.bitmap.width,
              height: i.bitmap.height,
              needsResize: !1
            } : J(i.bitmap.width, i.bitmap.height, 1280);
            l && R(i, a, c);
            let u = await (0, C.Vq)({
              data: i.bitmap.data,
              width: i.bitmap.width,
              height: i.bitmap.height
            });
            for (; u.length > P && a > 8 && c > 8;) a = Math.max(8, Math.round(.8 * a)), c = Math.max(8, Math.round(.8 * c)), R(i, a, c), u = await (0, C.Vq)({
              data: i.bitmap.data,
              width: i.bitmap.width,
              height: i.bitmap.height
            });
            return {
              data: A(u),
              mimeType: "image/webp"
            };
          })(e, t);
          const r = l(e);
          if (void 0 !== r && e.length <= P && !J(r.width, r.height).needsResize) return {
            data: A(e),
            mimeType: r.mimeType
          };
          if (void 0 !== r && void 0 !== D) return (async ({
            codec: e,
            imageData: t,
            mimeType: r
          }) => {
            const n = await e.readOrientedDimensions(t);
            if (void 0 === n) throw new Error(`Could not read ${r} dimensions`);
            let {
                width: s,
                height: o
              } = J(n.width, n.height),
              i = await e.resize({
                data: t,
                mimeType: r,
                width: s,
                height: o
              });
            for (; i.length > P && s > 8 && o > 8;) s = Math.max(8, Math.round(.8 * s)), o = Math.max(8, Math.round(.8 * o)), i = await e.resize({
              data: t,
              mimeType: r,
              width: s,
              height: o
            });
            return {
              data: A(i),
              mimeType: r
            };
          })({
            codec: D,
            imageData: e,
            mimeType: r.mimeType
          });
          const s = p(e);
          void 0 !== s && O(e, s), "png" === s && (await I(e));
          const o = await (0, n.I)(),
            i = void 0 === r ? void 0 : J(r.width, r.height),
            a = "image/png" === r?.mimeType && !0 === i?.needsResize ? await (async ({
              data: e,
              width: t,
              height: r
            }) => {
              const n = y(e);
              if (void 0 === n || t > n.width || r > n.height) return;
              const s = n.width * n.channels,
                o = new Uint32Array(n.width);
              for (let e = 0; e < n.width; e++) o[e] = Math.floor(e * t / n.width);
              const i = new Float64Array(4 * t),
                a = new Uint32Array(t),
                c = Buffer.alloc(t * r * 4);
              let l = new Uint8Array(s),
                u = new Uint8Array(s),
                d = -1,
                p = 0,
                m = 0;
              const g = h.Readable.from(n.idat).pipe((0, f.createInflate)());
              for await (const e of g) {
                let h = 0;
                for (; h < e.length && m < n.height;) {
                  if (d < 0) {
                    d = e[h++];
                    continue;
                  }
                  const f = Math.min(s - p, e.length - h);
                  if (u.set(e.subarray(h, h + f), p), p += f, h += f, p < s) continue;
                  w({
                    filter: d,
                    row: u,
                    previous: l,
                    bytesPerPixel: n.channels
                  }), v({
                    row: u,
                    channels: n.channels,
                    columnOf: o,
                    sums: i,
                    counts: a
                  });
                  const g = Math.floor(m * r / n.height);
                  m++, m !== n.height && Math.floor(m * r / n.height) === g || _({
                    out: c,
                    outY: g,
                    width: t,
                    sums: i,
                    counts: a
                  }), [l, u] = [u, l], d = -1, p = 0;
                }
                if (m === n.height) break;
              }
              return m === n.height ? {
                data: c,
                width: t,
                height: r
              } : void 0;
            })({
              data: e,
              width: i.width,
              height: i.height
            }).catch(() => {}) : void 0,
            c = void 0 === a ? await o.read(e) : o.fromBitmap(a),
            u = (e => {
              switch (e.mime) {
                case "image/png":
                default:
                  return "image/png";
                case "image/bmp":
                  return "image/bmp";
                case "image/tiff":
                  return "image/tiff";
                case "image/x-ms-bmp":
                  return "image/x-ms-bmp";
                case "image/gif":
                  return "image/gif";
                case "image/jpeg":
                  return "image/jpeg";
              }
            })(c),
            d = !0 === t?.convertUnsupportedModelFormatsToPng && "image/png" !== u && "image/jpeg" !== u ? "image/png" : u,
            {
              width: m,
              height: g,
              needsResize: b
            } = J(c.width, c.height);
          if (void 0 === a && !b && e.length <= P && d === u) return {
            data: A(e),
            mimeType: u
          };
          let S = m,
            k = g;
          b && R(c, S, k);
          let x = await c.getBuffer(d);
          for (; x.length > P && S > 8 && k > 8;) S = Math.max(8, Math.round(.8 * S)), k = Math.max(8, Math.round(.8 * k)), R(c, S, k), x = await c.getBuffer(d);
          return {
            data: A(x),
            mimeType: d
          };
        },
        U = async e => {
          const t = Buffer.from(e.buffer, e.byteOffset, e.byteLength),
            r = p(t);
          let s;
          if ((0, C.vE)(t)) {
            if (!(0, C.Tr)()) return {
              kind: "unchecked"
            };
            q((0, C.gy)(t)), s = () => (0, C.jn)(t);
          } else {
            if (void 0 === r) return {
              kind: "unchecked"
            };
            {
              O(t, r);
              const e = await (0, n.I)();
              s = async () => ("png" === r && (await I(t)), e.read(t));
            }
          }
          try {
            return await s(), {
              kind: "decodes"
            };
          } catch (e) {
            return {
              kind: "undecodable",
              reason: e instanceof Error ? e.message : String(e)
            };
          }
        },
        F = "File is not a valid image:",
        $ = e => `${F} its data could not be decoded (${e}). A truncated or hand-copied file does this; write it again from the original bytes with code.`,
        L = e => e.startsWith(F),
        j = async e => {
          let t;
          try {
            t = await N(e);
          } catch (t) {
            const r = await U(e);
            if ("undecodable" === r.kind) return r;
            throw t;
          }
          const r = await U(t.data);
          return "undecodable" === r.kind ? r : {
            kind: "image",
            image: t
          };
        };
    },
    5393(e, t, r) {
      "use strict";

      let n;
      function s() {
        if (void 0 === n) {
          const e = async function () {
            const [{
              createJimp: e
            }, {
              default: t
            }, {
              default: n
            }, {
              default: s,
              msBmp: o
            }, {
              default: i
            }, {
              default: a
            }, {
              methods: c
            }] = await Promise.all([Promise.all([r.e(716), r.e(273)]).then(r.bind(r, 95273)), r.e(621).then(r.bind(r, 37621)), r.e(502).then(r.bind(r, 86502)), Promise.all([r.e(716), r.e(691)]).then(r.bind(r, 63691)), r.e(46).then(r.bind(r, 93046)), r.e(928).then(r.bind(r, 69928)), r.e(853).then(r.bind(r, 65853))]);
            return e({
              formats: [t, n, s, o, i, a],
              plugins: [c]
            });
          }().catch(t => {
            throw n === e && (n = void 0), t;
          });
          n = e;
        }
        return n;
      }
      r.d(t, {
        I: () => s
      });
    }