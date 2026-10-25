var r8e,
  x5,
  kGs,
  upt,
  fib,
  grn,
  wGs,
  zOc,
  VOc,
  KOc,
  gib,
  vib,
  _ib,
  bib,
  yib,
  Sib,
  kib,
  wib,
  Cib,
  Tib,
  Eib,
  Iib,
  xib,
  Aib,
  Rib,
  Pib,
  Mib,
  RGi,
  Dib,
  YOc,
  Nib,
  Lib,
  Oib,
  Fib,
  Bib,
  CGs,
  Uib,
  XOc,
  N3e,
  QOc,
  ZOc,
  jib,
  $ib = L({
    "shapes.ts"() {
      "use strict";

      E(), xGi(), r8e = Math.PI * 2, x5 = t => Math.round(t * 100) / 100, kGs = (t, e, n) => t < e ? e : t > n ? n : t, upt = class {
        constructor() {
          this.d = "";
        }
        move(t, e) {
          return this.d += `M${x5(t)} ${x5(e)}`, this;
        }
        line(t, e) {
          return this.d += `L${x5(t)} ${x5(e)}`, this;
        }
        curve(t, e, n, i, r, s) {
          return this.d += `C${x5(t)} ${x5(e)} ${x5(n)} ${x5(i)} ${x5(r)} ${x5(s)}`, this;
        }
        corner(t, e, n, i) {
          const r = (c, u) => {
              const d = c[0] - u[0],
                h = c[1] - u[1],
                p = Math.hypot(d, h) || 1;
              return [d / p, h / p];
            },
            s = r(t, e),
            o = r(n, e),
            a = [e[0] + s[0] * i, e[1] + s[1] * i],
            l = [e[0] + o[0] * i, e[1] + o[1] * i];
          return this.d ? this.line(a[0], a[1]) : this.move(a[0], a[1]), this.d += `Q${x5(e[0])} ${x5(e[1])} ${x5(l[0])} ${x5(l[1])}`, this;
        }
        arc(t, e, n, i, r, s) {
          const o = Math.max(1, Math.ceil(Math.abs(s - r) / (Math.PI / 2))),
            a = (s - r) / o,
            l = 4 / 3 * Math.tan(a / 4);
          let c = r;
          for (let u = 0; u < o; u++) {
            const d = c + a,
              h = [t + n * Math.cos(c), e + i * Math.sin(c)],
              p = [t + n * Math.cos(d), e + i * Math.sin(d)];
            this.curve(h[0] - l * n * Math.sin(c), h[1] + l * i * Math.cos(c), p[0] + l * n * Math.sin(d), p[1] - l * i * Math.cos(d), p[0], p[1]), c = d;
          }
          return this;
        }
        close() {
          return this.d + "Z";
        }
      }, fib = t => {
        const e = t.length;
        let n = `M${x5(t[0][0])} ${x5(t[0][1])}`;
        for (let i = 0; i < e; i++) {
          const r = t[(i - 1 + e) % e],
            s = t[i],
            o = t[(i + 1) % e],
            a = t[(i + 2) % e];
          n += `C${x5(s[0] + (o[0] - r[0]) / 6)} ${x5(s[1] + (o[1] - r[1]) / 6)} ${x5(o[0] - (a[0] - s[0]) / 6)} ${x5(o[1] - (a[1] - s[1]) / 6)} ${x5(o[0])} ${x5(o[1])}`;
        }
        return n + "Z";
      }, grn = (t, e = 128) => {
        const n = [];
        for (let i = 0; i < e; i++) n.push(t(i / e * r8e));
        return fib(n);
      }, wGs = (t, e) => {
        const n = new upt(),
          i = t.length;
        for (let r = 0; r < i; r++) {
          const s = typeof e == "number" ? e : e[r % e.length];
          n.corner(t[(r - 1 + i) % i], t[r], t[(r + 1) % i], s);
        }
        return n.close();
      }, zOc = (t, e, n, i = 0) => wGs(Array.from({
        length: e
      }, (r, s) => {
        const o = i + s / e * r8e;
        return [qs + Math.cos(o) * t, qs + Math.sin(o) * t];
      }), n), VOc = (t, e = 160) => grn(n => {
        const i = Math.cos(n),
          r = Math.sin(n);
        let s = 0;
        for (const [o, a, l] of t) {
          const c = o - qs,
            u = a - qs,
            d = i * c + r * u,
            h = d * d - (c * c + u * u) + l * l;
          if (h <= 0) continue;
          const p = d + Math.sqrt(h);
          p > s && (s = p);
        }
        return [qs + i * s, qs + r * s];
      }, e), KOc = (t, e, n) => grn(i => {
        const r = Math.cos(i),
          s = Math.sin(i);
        return [qs + Math.sign(r) * Math.pow(Math.abs(r), 2 / n) * t, qs + Math.sign(s) * Math.pow(Math.abs(s), 2 / n) * e];
      }), gib = (t, e) => new upt().move(qs - t + e, qs - e).line(qs + t - e, qs - e).arc(qs + t - e, qs, e, e, -Math.PI / 2, Math.PI / 2).line(qs - t + e, qs + e).arc(qs - t + e, qs, e, e, Math.PI / 2, Math.PI * 3 / 2).close(), vib = (t, e) => new upt().move(qs - t, qs + e - t).line(qs - t, qs - e + t).arc(qs, qs - e + t, t, t, Math.PI, r8e).line(qs + t, qs + e - t).arc(qs, qs + e - t, t, t, 0, Math.PI).close(), _ib = (t, e, n) => new upt().move(qs - t, qs - e + n).arc(qs, qs - e + n, t, n, Math.PI, r8e).line(qs + t, qs + e - n).arc(qs, qs + e - n, t, n, 0, Math.PI).close(), bib = (t, e, n) => {
        const i = qs + e;
        return new upt().move(qs - t, i - n).arc(qs, i - n, t, 2 * e - n, Math.PI, r8e).line(qs + t, i - n).curve(qs + t, i, qs + t, i, qs + t - n, i).line(qs - t + n, i).curve(qs - t, i, qs - t, i, qs - t, i - n).close();
      }, yib = (t, e, n) => {
        const i = qs + e,
          r = qs - e + t;
        return new upt().move(qs - t, r).arc(qs, r, t, t, Math.PI, r8e).line(qs + t, i - n).curve(qs + t, i, qs + t, i, qs + t - n, i).line(qs - t + n, i).curve(qs - t, i, qs - t, i, qs - t, i - n).close();
      }, Sib = (t, e, n) => {
        const i = qs - e,
          r = qs + e;
        return new upt().move(qs - t, i + n).curve(qs - t, i - 2, qs - t * .5, i - 10, qs, i - 10).curve(qs + t * .5, i - 10, qs + t, i - 2, qs + t, i + n).curve(qs + t, qs + e * .42, qs + t * .62, r, qs, r).curve(qs - t * .62, r, qs - t, qs + e * .42, qs - t, i + n).close();
      }, kib = (t, e, n) => grn(i => {
        const r = Math.cos(i),
          s = Math.sin(i),
          o = (1 - s) / 2;
        return [qs + r * t * (1 - n * o * o), qs + s * e];
      }), wib = (t, e, n, i) => {
        const r = kGs(t / (n - e), -1, 1),
          s = Math.sqrt(1 - r * r),
          o = [qs + t * s, n - t * r],
          a = [qs - t * s, n - t * r],
          l = Math.atan2(o[1] - n, o[0] - qs);
        return new upt().corner(o, [qs, e], a, i).line(a[0], a[1]).arc(qs, n, t, t, Math.PI - l, l).close();
      }, Cib = (t, e) => wGs([[qs - t, qs - t], [qs + t, qs - t], [qs + t, qs + t], [qs - t, qs + t]], e), Tib = (t, e, n, i) => wGs([[qs - t, qs + e], [qs + t, qs + e], [qs + t, qs - e + n], [qs, qs - e], [qs - t, qs - e + n]], i), Eib = "M79.4511 11.5693C94.8767 -3.85636 119.887 -3.85622 135.312 11.5693C150.738 26.995 150.738 52.0049 135.312 67.4306L129.302 73.4404L129.303 73.4414L83.7724 118.972C81.8111 120.933 79.4309 122.22 76.9199 122.833C76.463 122.944 76.0018 123.034 75.538 123.101C74.1477 123.301 72.734 123.301 71.3437 123.101C70.8802 123.034 70.4194 122.944 69.9628 122.833C69.8486 122.805 69.7347 122.776 69.621 122.745C69.3938 122.684 69.1679 122.616 68.9433 122.544C67.4837 122.073 66.0831 121.367 64.8017 120.426C64.6047 120.281 64.4108 120.13 64.2197 119.975C63.837 119.662 63.466 119.328 63.1093 118.972L11.5693 67.4306C-3.85643 52.0049 -3.85642 26.995 11.5693 11.5693C26.995 -3.85643 52.0049 -3.85643 67.4306 11.5693L73.4404 17.579L79.4511 11.5693Z", Iib = "M58.9438 9.25323C63.2492 -3.08441 80.6974 -3.08441 85.0027 9.25322L91.7612 28.6207C94.0136 35.0751 100.652 38.9078 107.368 37.6311L127.52 33.8004C140.357 31.3602 149.081 46.4708 140.549 56.3681L127.156 71.9049C122.692 77.0827 122.692 84.748 127.156 89.9258L140.549 105.463C149.081 115.36 140.357 130.471 127.52 128.03L107.368 124.2C100.652 122.923 94.0136 126.756 91.7612 133.21L85.0027 152.577C80.6974 164.915 63.2492 164.915 58.9438 152.577L52.1853 133.21C49.933 126.756 43.2946 122.923 36.5788 124.2L16.4268 128.03C3.58942 130.471 -5.1347 115.36 3.39733 105.463L16.7908 89.9258C21.2543 84.748 21.2543 77.0827 16.7908 71.9049L3.39734 56.3681C-5.13469 46.4708 3.58941 31.3602 16.4268 33.8004L36.5787 37.6311C43.2946 38.9078 49.933 35.0751 52.1853 28.6207L58.9438 9.25323Z", xib = "M93.9365 0.100586C98.4439 -0.387322 102.691 0.897134 106.341 4.03418C111.502 8.47087 114.842 16.0545 116.636 25.2725C118.36 34.1341 118.716 44.8177 117.701 56.4346L117.707 56.4375L117.706 56.4443C122.25 58.5638 126.519 60.8171 130.449 63.168C130.485 63.1891 130.52 63.2103 130.556 63.2314C131.25 63.6478 131.934 64.067 132.607 64.4893C132.68 64.5349 132.753 64.5813 132.825 64.627C133.074 64.7838 133.322 64.941 133.567 65.0986C133.692 65.1787 133.816 65.2596 133.94 65.3398C134.138 65.4676 134.335 65.5954 134.53 65.7236C134.653 65.8039 134.775 65.8844 134.896 65.9648C135.112 66.1073 135.325 66.2506 135.538 66.3936C135.625 66.4522 135.713 66.5106 135.8 66.5693C138.866 68.645 141.667 70.7792 144.163 72.9502C149.754 77.8126 153.981 83.0002 156.136 88.2578C156.159 88.3133 156.181 88.3693 156.203 88.4248C156.268 88.5868 156.332 88.749 156.393 88.9111C156.435 89.0226 156.475 89.1346 156.516 89.2461C156.541 89.3175 156.566 89.3895 156.591 89.4609C157.443 91.8917 157.839 94.3199 157.696 96.7109C157.522 99.7997 156.469 102.655 154.613 105.192C154.236 105.709 153.826 106.208 153.388 106.692C153.365 106.717 153.343 106.742 153.32 106.767C153.171 106.93 153.019 107.091 152.863 107.25C152.844 107.27 152.824 107.29 152.804 107.311C152.3 107.822 151.762 108.316 151.191 108.79C151.168 108.81 151.144 108.83 151.12 108.85C150.952 108.988 150.781 109.125 150.607 109.261C150.558 109.299 150.509 109.337 150.46 109.375C150.282 109.512 150.101 109.648 149.917 109.781C149.903 109.792 149.888 109.801 149.874 109.812C149.255 110.26 148.605 110.689 147.926 111.1C147.795 111.179 147.662 111.256 147.528 111.334C147.41 111.403 147.292 111.473 147.173 111.541C146.915 111.687 146.653 111.832 146.388 111.974C146.316 112.012 146.243 112.047 146.171 112.085C145.978 112.186 145.783 112.287 145.586 112.386C145.459 112.449 145.331 112.511 145.203 112.573C145.048 112.649 144.891 112.723 144.733 112.797C144.614 112.853 144.494 112.909 144.373 112.964C144.198 113.044 144.021 113.122 143.843 113.2C143.722 113.253 143.6 113.306 143.478 113.358C143.288 113.439 143.096 113.519 142.903 113.598C142.836 113.625 142.769 113.655 142.701 113.683C142.662 113.698 142.622 113.712 142.583 113.728C142.371 113.812 142.156 113.895 141.94 113.978C141.847 114.013 141.753 114.051 141.658 114.086C140.71 114.441 139.731 114.771 138.725 115.078C138.613 115.112 138.502 115.145 138.39 115.179C138.257 115.218 138.123 115.26 137.989 115.299C137.911 115.322 137.831 115.343 137.752 115.365C137.61 115.406 137.467 115.446 137.324 115.485C137.095 115.549 136.863 115.611 136.63 115.672C136.52 115.701 136.41 115.73 136.3 115.759C136.064 115.819 135.827 115.879 135.588 115.938C135.451 115.971 135.314 116.004 135.177 116.037C134.975 116.085 134.772 116.131 134.568 116.178C134.312 116.236 134.054 116.294 133.795 116.35C133.535 116.406 133.274 116.461 133.011 116.515C132.85 116.547 132.688 116.578 132.525 116.61C132.333 116.648 132.14 116.686 131.946 116.723C131.689 116.771 131.43 116.818 131.17 116.864C131.075 116.881 130.979 116.898 130.884 116.914C130.595 116.964 130.304 117.012 130.012 117.06C129.932 117.073 129.851 117.085 129.771 117.098C129.484 117.143 129.196 117.188 128.906 117.23C128.818 117.243 128.729 117.256 128.641 117.269C127.33 117.457 125.983 117.62 124.601 117.755C124.468 117.768 124.336 117.782 124.203 117.794C123.92 117.82 123.636 117.845 123.351 117.869C123.24 117.878 123.13 117.888 123.02 117.897C122.701 117.923 122.381 117.948 122.059 117.971C121.967 117.977 121.874 117.984 121.782 117.99C121.463 118.012 121.143 118.033 120.82 118.053C120.73 118.058 120.639 118.063 120.549 118.068C119.546 118.126 118.527 118.171 117.492 118.202C117.322 118.207 117.151 118.213 116.979 118.218C116.785 118.223 116.59 118.225 116.395 118.229C116.147 118.235 115.899 118.24 115.65 118.244C115.415 118.248 115.178 118.25 114.94 118.252C114.688 118.254 114.435 118.256 114.181 118.257C114.008 118.257 113.835 118.257 113.662 118.257C113.32 118.256 112.976 118.255 112.631 118.252C112.503 118.251 112.375 118.25 112.247 118.248C111.858 118.243 111.466 118.237 111.073 118.229C110.984 118.227 110.894 118.226 110.804 118.224C107.734 118.154 104.558 117.977 101.289 117.69C96.3593 128.261 90.7082 137.338 84.7832 144.151C78.6204 151.238 71.9357 156.137 65.2471 157.399C60.5179 158.292 56.1975 157.281 52.5381 154.604C48.9431 151.975 46.1246 147.845 44.0479 142.691C40.0321 132.725 38.5457 118.333 40.043 101.281C40.0382 101.279 40.0331 101.277 40.0283 101.274C39.6986 101.121 39.3711 100.965 39.0449 100.811C38.8351 100.711 38.6254 100.612 38.417 100.512C38.0794 100.35 37.7438 100.186 37.4102 100.023C37.2392 99.9399 37.0684 99.8563 36.8984 99.7725C36.5886 99.6196 36.2801 99.4663 35.9736 99.3125C35.7564 99.2034 35.5398 99.0939 35.3242 98.9844C34.9817 98.8104 34.6409 98.636 34.3027 98.4609C34.2424 98.4297 34.1823 98.3975 34.1221 98.3662C19.2858 90.6566 8.70839 81.8767 3.56055 73.3232C3.50461 73.2303 3.44926 73.137 3.39453 73.0439C3.37308 73.0075 3.35134 72.971 3.33008 72.9346C3.19352 72.7003 3.06142 72.4652 2.93262 72.2305C2.19429 70.8865 1.58552 69.5375 1.11816 68.1895C1.10444 68.1499 1.09161 68.1099 1.07813 68.0703C1.04009 67.9586 1.00191 67.847 0.96582 67.7354C0.954674 67.7009 0.943578 67.6663 0.932617 67.6318C0.823298 67.2877 0.723275 66.9435 0.632813 66.5996C-0.103732 63.8123 -0.218301 61.0433 0.402344 58.3643C1.34437 54.2986 3.89972 50.7745 7.875 47.9023C7.90661 47.8794 7.93796 47.8559 7.96973 47.833C8.12646 47.7208 8.2852 47.6092 8.44629 47.499C8.57825 47.4084 8.71216 47.3194 8.84668 47.2305C8.87052 47.2148 8.89404 47.1983 8.91797 47.1826C10.608 46.0723 12.497 45.0908 14.5547 44.2324C14.6355 44.1986 14.7165 44.1643 14.7979 44.1309C14.8508 44.1092 14.9038 44.087 14.957 44.0654L15.25 43.9482C15.3501 43.9084 15.4509 43.8694 15.5518 43.8301C15.6093 43.8078 15.6668 43.7848 15.7246 43.7627C23.7646 40.6682 34.1765 39.3165 45.6846 39.4756C45.8574 39.4779 46.0307 39.4814 46.2041 39.4844C46.4305 39.4884 46.6576 39.4909 46.8848 39.4961C47.3568 39.5065 47.8313 39.5207 48.3076 39.5361C48.4142 39.5397 48.5212 39.5441 48.6279 39.5479C51.1795 39.6366 53.791 39.7967 56.4512 40.0293C63.6811 24.5137 72.1655 12.7934 80.627 6.1709C85.0025 2.74635 89.5085 0.57999 93.9365 0.100586Z", Aib = (t, e) => VOc([[qs - t, qs - t, e], [qs + t, qs - t, e], [qs + t, qs + t, e], [qs - t, qs + t, e]]), Rib = (t, e, n) => grn(i => {
        const r = Math.cos(i),
          s = Math.sin(i);
        return [qs + r * t * Math.pow(Math.max(1 - s * s, 0), n / 2 - .5) * 1, qs + s * e];
      }), Pib = (t, e, n, i) => grn(r => {
        const s = a => {
            const l = Math.abs(((r - a + Math.PI) % r8e + r8e) % r8e - Math.PI);
            return Math.exp(-(l * l) / .4232);
          },
          o = 1 - n * s(i) + n * .34 * s(i + Math.PI);
        return [qs + Math.cos(r) * t * o, qs + Math.sin(r) * e * o];
      }), Mib = (t, e, n) => grn(i => {
        const r = t * (1 + e * (Math.sin(i * 2 + n) * .6 + Math.sin(i * 3 - n) * .4));
        return [qs + Math.cos(i) * r, qs + Math.sin(i) * r * .98];
      }), RGi = (t, e = 4) => {
        const n = t.match(/[MLCQZmlcqz]|-?\d*\.?\d+(?:e[-+]?\d+)?/g) ?? [],
          i = [];
        let r = 0,
          s = "",
          o = 0,
          a = 0,
          l = 0,
          c = 0;
        const u = () => parseFloat(n[r++]),
          d = (h, p) => {
            const f = Math.max(2, Math.ceil(p / e));
            for (let g = 1; g <= f; g++) i.push(h(g / f));
          };
        for (; r < n.length;) {
          if (/[a-z]/i.test(n[r]) && (s = n[r++].toUpperCase()), s === "Z") {
            Math.hypot(l - o, c - a) > .01 && d(h => [o + (l - o) * h, a + (c - a) * h], Math.hypot(l - o, c - a)), o = l, a = c;
            continue;
          }
          if (r >= n.length) break;
          if (s === "M") o = u(), a = u(), l = o, c = a, i.push([o, a]), s = "L";else if (s === "L") {
            const h = u(),
              p = u();
            d(f => [o + (h - o) * f, a + (p - a) * f], Math.hypot(h - o, p - a)), o = h, a = p;
          } else if (s === "Q") {
            const h = u(),
              p = u(),
              f = u(),
              g = u(),
              _ = o,
              b = a;
            d(y => {
              const S = 1 - y;
              return [S * S * _ + 2 * S * y * h + y * y * f, S * S * b + 2 * S * y * p + y * y * g];
            }, Math.hypot(h - o, p - a) + Math.hypot(f - h, g - p)), o = f, a = g;
          } else {
            const h = u(),
              p = u(),
              f = u(),
              g = u(),
              _ = u(),
              b = u(),
              y = o,
              S = a;
            d(k => {
              const w = 1 - k;
              return [w * w * w * y + 3 * w * w * k * h + 3 * w * k * k * f + k * k * k * _, w * w * w * S + 3 * w * w * k * p + 3 * w * k * k * g + k * k * k * b];
            }, Math.hypot(h - o, p - a) + Math.hypot(f - h, g - p) + Math.hypot(_ - f, b - g)), o = _, a = b;
          }
        }
        return i;
      }, Dib = (t, e = 160) => {
        let n = 1 / 0,
          i = -1 / 0;
        for (const d of t) d[1] < n && (n = d[1]), d[1] > i && (i = d[1]);
        const r = i - n,
          s = d => n + r * (d + .5) / e,
          o = new Float64Array(e),
          a = new Float64Array(e),
          l = new Float64Array(e),
          c = new Float64Array(e);
        for (let d = 0; d < e; d++) {
          const h = s(d);
          let p = -1 / 0,
            f = 1 / 0,
            g = 1 / 0,
            _ = -1 / 0;
          for (let b = 0; b < t.length; b++) {
            const y = t[b],
              S = t[(b + 1) % t.length];
            if (y[1] <= h == S[1] <= h) continue;
            const k = y[0] + (S[0] - y[0]) * (h - y[1]) / (S[1] - y[1]);
            k <= qs ? k > p && (p = k) : k < f && (f = k), k < g && (g = k), k > _ && (_ = k);
          }
          o[d] = Number.isFinite(p) ? p : qs, a[d] = Number.isFinite(f) ? f : qs, l[d] = Number.isFinite(g) ? g : qs, c[d] = Number.isFinite(_) ? _ : qs;
        }
        const u = (d, h) => p => {
          const f = kGs((p - n) / r * e - .5, 0, e - 1),
            g = Math.floor(f),
            _ = f - g,
            b = Math.min(g + 1, e - 1);
          return [d[g] + (d[b] - d[g]) * _, h[g] + (h[b] - h[g]) * _];
        };
        return {
          top: n,
          bottom: i,
          spanAt: u(o, a),
          outerAt: u(l, c)
        };
      }, YOc = 96, Nib = t => Array.from({
        length: YOc
      }, (e, n) => {
        const i = n / YOc * r8e,
          r = Math.cos(i),
          s = Math.sin(i);
        let o = 0;
        for (let a = 0; a < t.length; a++) {
          const l = t[a],
            c = t[(a + 1) % t.length],
            u = l[0] - qs,
            d = l[1] - qs,
            h = c[0] - qs,
            p = c[1] - qs,
            f = (h - u) * s - (p - d) * r;
          if (Math.abs(f) < 1e-9) continue;
          const g = (u * s - d * r) / -f;
          if (g < 0 || g > 1) continue;
          const _ = (u + (h - u) * g) * r + (d + (p - d) * g) * s;
          _ > o && (o = _);
        }
        return [qs + r * o, qs + s * o];
      }), Lib = (t, e, n, i) => {
        let r = 0;
        return t.replace(/-?\d*\.?\d+(?:e[-+]?\d+)?/gi, s => {
          r ^= 1;
          const o = parseFloat(s) + (r ? n : i);
          return String(x5(qs + (o - qs) * e));
        });
      }, Oib = 228.44, Fib = t => {
        let e = 1 / 0,
          n = -1 / 0,
          i = 1 / 0,
          r = -1 / 0;
        for (const l of t) l[0] < e && (e = l[0]), l[0] > n && (n = l[0]), l[1] < i && (i = l[1]), l[1] > r && (r = l[1]);
        const s = qs - (e + n) / 2,
          o = qs - (i + r) / 2;
        return {
          k: kGs(Oib / Math.max(n - e, r - i), .9, 1.35),
          dx: s,
          dy: o
        };
      }, Bib = (t, e) => {
        const {
          k: n,
          dx: i,
          dy: r
        } = Fib(e);
        return Math.abs(n - 1) < .005 && Math.abs(i) < .5 && Math.abs(r) < .5 ? t : Lib(t, n, i, r);
      }, CGs = t => {
        const e = Bib(t, RGi(t)),
          n = RGi(e),
          {
            top: i,
            bottom: r,
            spanAt: s,
            outerAt: o
          } = Dib(n);
        let a = 0;
        for (let l = i; l <= r; l += 2) {
          const [c, u] = o(l);
          a = Math.max(a, (u - c) / 2);
        }
        return {
          path: e,
          ring: Nib(n),
          top: x5(i),
          bottom: x5(r),
          spanAt: s,
          beltRadius: x5(a)
        };
      }, Uib = {
        pebble: () => Mib(108, .075, 1.1),
        bean: () => Pib(94, 112, .34, Math.PI),
        egg: () => kib(98, 113, .22),
        squircle: () => KOc(107, 107, 3.2),
        square: () => Cib(107, 28),
        tablet: () => gib(114, 74),
        capsule: () => vib(72, 113),
        cylinder: () => _ib(94, 110, 48),
        hex: () => zOc(114, 6, 20, Math.PI / 6),
        gem: () => KOc(112, 113, 1.5),
        shield: () => Sib(98, 108, 30),
        dome: () => bib(114, 82, 26),
        arch: () => yib(76, 113, 42),
        cloud: () => VOc([[qs - 62, qs + 26, 56], [qs + 62, qs + 26, 54], [qs, qs + 34, 62], [qs - 24, qs - 30, 62], [qs + 38, qs - 26, 54]]),
        leaf: () => Rib(88, 113, 1.5),
        clover: () => Aib(38, 58),
        house: () => Tib(100, 110, 78, 29),
        heart: () => Eib,
        sparkle: () => xib,
        star6: () => Iib
      }, XOc = new Map(), N3e = (t, e = 4) => RGi(AGi(t).path, e), QOc = t => RGi(t), ZOc = (t, e) => CGs(wib(t, qs - 114, qs + 26, e)), jib = (t, e) => CGs(zOc(130, 3, [e, t, t], -Math.PI / 2));
    }
  });
function TGs(t) {
  const e = l6c.get(t);
  if (e != null) return e;
  const n = erb[t]();
  return l6c.set(t, n), n;
}
function XnE() {
  return c6c ??= {
    size: 1.17,
    silhouette: {
      kind: "solid",
      samples: BDt(N3e("bean")),
      balls: [],
      isLoop: !0
    },
    seat: null
  }, c6c;
}
function d8n(t) {
  return {
    kind: "solid",
    samples: t,
    balls: [],
    isLoop: !1
  };
}
function h8n(t, e) {
  return {
    size: t,
    silhouette: d8n(Vib(e)),
    seat: qib(e, [])
  };
}
function Hib(t, e) {
  const n = AGi(t),
    i = -(n.top - qs) / qs,
    r = -(n.bottom - qs) / qs;
  return {
    size: 1.17,
    silhouette: d8n(Vib(t)),
    seat: {
      kind: "wrap",
      wrapR: n.beltRadius / qs,
      wrapY0: r,
      wrapY1: i,
      eyeY: e(i, r),
      radiusAt: Yib(t)
    }
  };
}
function p8n(t, e) {
  return Wib(t, e, Qib, Zib);
}
function Wib(t, e, n, i) {
  return {
    size: t,
    silhouette: {
      kind: "extrusion",
      rings: niE(e, n, i)
    },
    seat: {
      kind: "front",
      faceZ: n
    }
  };
}
function Gib(t, e, n) {
  const i = riE(e, n);
  return {
    size: t,
    silhouette: {
      kind: "loft",
      rings: i.rings
    },
    seat: {
      kind: "loft",
      surfaceZ: siE(i)
    }
  };
}
function qib(t, e) {
  const n = AGi(t),
    i = -(n.bottom - qs) / qs,
    r = -(n.top - qs) / qs,
    s = Yib(t),
    o = Math.min(r - .02, Math.max(i + .02, 0));
  return {
    kind: "wrap",
    wrapR: s(o),
    wrapY0: i,
    wrapY1: r,
    eyeY: o,
    radiusAt: s,
    puffAt: e.length > 0 ? (a, l) => QnE(e, a, l) : void 0
  };
}
function QnE(t, e, n) {
  let i = t[0],
    r = -1 / 0,
    s = 1 / 0,
    o = !1;
  for (const a of t) {
    const l = Math.hypot(e - a[0], n - a[1]);
    if (l < a[3]) {
      const c = a[2] + Math.sqrt(a[3] * a[3] - l * l);
      (!o || c > r) && (o = !0, r = c, i = a);
    } else !o && l - a[3] < s && (s = l - a[3], i = a);
  }
  return {
    x: i[0],
    y: i[1],
    z: i[2],
    r: i[3]
  };
}
function BDt(t) {
  return t.map(([e, n]) => ({
    x: (e - qs) / qs,
    y: -(n - qs) / qs,
    z: 0
  }));
}
function JOc(t) {
  let e = 1 / 0,
    n = -1 / 0,
    i = 1 / 0,
    r = -1 / 0;
  for (const [s, o] of AGi(t).ring) s < e && (e = s), s > n && (n = s), o < i && (i = o), o > r && (r = o);
  return {
    x0: e,
    x1: n,
    y0: i,
    y1: r
  };
}
function ZnE(t, e, n) {
  const i = AGi(t).ring.map(([o, a]) => ({
      x: (o - qs) / qs,
      y: -(a - qs) / qs
    })),
    r = i.length,
    s = [];
  for (let o = 0; o < r; o++) {
    const a = i[o],
      l = i[(o - 1 + r) % r],
      c = i[(o + 1) % r];
    let u = c.y - l.y,
      d = -(c.x - l.x);
    const h = Math.hypot(u, d) || 1;
    u /= h, d /= h, u * a.x + d * a.y < 0 && (u = -u, d = -d);
    for (let p = 0; p <= f8n; p++) {
      const f = p / f8n * (Math.PI / 2),
        g = n * (1 - Math.cos(f)),
        _ = e - n + n * Math.sin(f);
      s.push({
        x: a.x - u * g,
        y: a.y - d * g,
        z: _
      }), s.push({
        x: a.x - u * g,
        y: a.y - d * g,
        z: -_
      });
    }
  }
  return s;
}
function JnE() {
  const r = 1.1600000000000001,
    s = [{
      x: 0,
      y: r - .12,
      z: 0
    }, {
      x: 0,
      y: -r + .12,
      z: 0
    }],
    o = .54 - .12 * .25,
    a = .64 - .12;
  for (const d of [-1, 1]) for (let h = 0; h < 6; h++) {
    const p = h / 6 * m8n;
    s.push({
      x: a * Math.cos(p),
      y: d * o,
      z: a * Math.sin(p)
    });
  }
  const l = [],
    c = 8,
    u = 14;
  for (const d of s) for (let h = 0; h <= c; h++) {
    const p = h / c * Math.PI,
      f = Math.sin(p),
      g = h === 0 || h === c ? 1 : u;
    for (let _ = 0; _ < g; _++) {
      const b = _ / g * m8n;
      l.push({
        x: d.x + .12 * f * Math.sin(b),
        y: d.y + .12 * Math.cos(p),
        z: d.z + .12 * f * Math.cos(b)
      });
    }
  }
  return l;
}
function zib(t) {
  const e = t.length;
  let n = 1 / 0,
    i = -1 / 0;
  for (const [, o] of t) o < n && (n = o), o > i && (i = o);
  n -= PGi, i += PGi;
  const r = o => Math.min(EGs - 1, Math.floor((o - n) / (i - n) * EGs)),
    s = Array.from({
      length: EGs
    }, () => []);
  for (let o = 0; o < e; o++) {
    const a = t[o][1],
      l = t[(o + 1) % e][1],
      c = r(Math.max(a, l) + PGi);
    for (let u = r(Math.min(a, l) - PGi); u <= c; u++) s[u].push(o);
  }
  return o => {
    let a = 1 / 0,
      l = -1 / 0;
    if (!(o >= n && o <= i)) return l - a;
    for (const c of s[r(o)]) {
      const [u, d] = t[c],
        [h, p] = t[(c + 1) % e];
      if (Math.abs(p - d) < 1e-9) {
        Math.abs(d - o) < 1e-6 && (a = Math.min(a, u, h), l = Math.max(l, u, h));
        continue;
      }
      if (d <= o && p >= o || p <= o && d >= o) {
        const f = u + (h - u) * (o - d) / (p - d);
        f < a && (a = f), f > l && (l = f);
      }
    }
    return l - a;
  };
}
function Vib(t) {
  return e6c(N3e(t));
}
function e6c(t) {
  let e = 1 / 0,
    n = -1 / 0;
  for (const [, p] of t) p < e && (e = p), p > n && (n = p);
  const i = [],
    r = -(e - qs) / qs,
    s = -(n - qs) / qs,
    o = zib(t),
    a = p => {
      const f = o(p);
      return f < 0 ? 0 : f / 2 / qs;
    },
    l = n - e,
    c = (p, f) => {
      if (a(p) >= .06) return null;
      const g = a(p);
      let _ = l * .02;
      for (let b = l / 512; b <= l * .05; b += l / 512) if (Math.abs(a(p + f * b) - g) > 1e-4) {
        _ = b;
        break;
      }
      return {
        yEdge: p,
        sign: f,
        dJoin: _,
        rJoin: a(p + f * _)
      };
    },
    u = [c(e, 1), c(n, -1)].filter(p => p !== null),
    d = p => {
      let f = a(p);
      for (const g of u) {
        const _ = (p - g.yEdge) * g.sign;
        _ >= 0 && _ < g.dJoin && (f = Math.min(f, g.rJoin * Math.sqrt(_ / g.dJoin)));
      }
      return f;
    },
    h = (p, f) => {
      const g = d(f);
      g < .06 ? i.push({
        x: 0,
        y: p,
        z: 0
      }) : i.push(...Kib(p, g));
    };
  h(r, e);
  for (let p = 1; p < n6c - 1; p++) {
    const f = (1 - Math.cos(Math.PI * (p / (n6c - 1)))) / 2,
      g = e + (n - e) * f,
      _ = d(g),
      b = -(g - qs) / qs;
    if (_ < 1e-4) {
      i.push({
        x: 0,
        y: b,
        z: 0
      });
      continue;
    }
    i.push(...Kib(b, _));
  }
  return h(s, n), i;
}
function Kib(t, e) {
  const n = [];
  for (let i = 0; i < i6c; i++) {
    const r = i / i6c * m8n;
    n.push({
      x: e * Math.sin(r),
      y: t,
      z: e * Math.cos(r)
    });
  }
  return n;
}
function Yib(t) {
  return t6c(N3e(t));
}
function t6c(t) {
  const e = zib(t);
  let n = 1 / 0,
    i = -1 / 0;
  for (const [, r] of t) r < n && (n = r), r > i && (i = r);
  return r => {
    const s = Math.max(n, Math.min(i, qs - r * qs));
    return Math.max(.02, e(s) / 2 / qs);
  };
}
function Xib(t, e) {
  const {
      x0: n,
      x1: i,
      y0: r,
      y1: s
    } = JOc(t),
    o = (i - n) / 2 / qs,
    a = (s - r) / 2 / qs,
    l = e === "x" ? a : o,
    c = Math.max(0, (e === "x" ? o : a) - l),
    u = -c,
    d = [];
  for (let h = 0; h < r6c; h++) {
    const p = u + (c - u) * (h / (r6c - 1));
    d.push(e === "x" ? [p, 0, 0, l] : [0, p, 0, l]);
  }
  return d;
}
function eiE(t) {
  let e = .55,
    n = .35;
  for (const [i,, r, s] of t) e = Math.max(e, Math.abs(i) + s), n = Math.max(n, Math.abs(r) + s);
  return {
    hx: e,
    hz: n
  };
}
function tiE(t) {
  const e = N3e(t);
  let n = 1 / 0,
    i = -1 / 0,
    r = 1 / 0,
    s = -1 / 0;
  for (const [u, d] of e) n = Math.min(n, u), i = Math.max(i, u), r = Math.min(r, d), s = Math.max(s, d);
  const o = (u, d) => {
      let h = !1;
      const p = e.length;
      for (let f = 0, g = p - 1; f < p; g = f++) {
        const [_, b] = e[f],
          [y, S] = e[g];
        b > d != S > d && u < _ + (y - _) * (d - b) / (S - b) && (h = !h);
      }
      return h;
    },
    a = Math.max(i - n, s - r) / Jib,
    l = [];
  for (let u = r + a / 2; u < s; u += a) for (let d = n + a / 2; d < i; d += a) {
    if (!o(d, u)) continue;
    let h = 1 / 0;
    for (const [f, g] of e) h = Math.min(h, (f - d) ** 2 + (g - u) ** 2);
    const p = Math.sqrt(h);
    p > a && l.push({
      x: d,
      y: u,
      r: p
    });
  }
  l.sort((u, d) => d.r - u.r);
  const c = [];
  for (const u of l) c.some(d => Math.hypot(u.x - d.x, u.y - d.y) + u.r <= d.r + a * .25) || c.push(u);
  return c.map(u => [(u.x - qs) / qs, -(u.y - qs) / qs, 0, u.r / qs]);
}
function niE(t, e, n) {
  let i = 1 / 0,
    r = -1 / 0,
    s = 1 / 0,
    o = -1 / 0;
  for (const h of t) i = Math.min(i, h.x), r = Math.max(r, h.x), s = Math.min(s, h.y), o = Math.max(o, h.y);
  const a = (i + r) / 2,
    l = (s + o) / 2,
    c = Math.max(1e-4, Math.min((r - i) / 2, (o - s) / 2)),
    u = (h, p) => {
      const f = h / f8n * (Math.PI / 2),
        g = e - n + n * Math.sin(f);
      return {
        z: p < 0 ? -g : g,
        scale: 1 - n / c * (1 - Math.cos(f))
      };
    },
    d = [];
  for (let h = f8n; h >= 0; h--) d.push(u(h, -1));
  for (let h = 0; h <= f8n; h++) d.push(u(h, 1));
  return d.map(({
    z: h,
    scale: p
  }) => t.map(f => ({
    x: a + (f.x - a) * p,
    y: l + (f.y - l) * p,
    z: h
  })));
}
function iiE() {
  const i = [{
    x: 0,
    y: 0,
    r: .36
  }];
  for (let o = 0; o < 6; o++) {
    const a = -Math.PI / 2 + o * m8n / 6;
    i.push({
      x: .58 * Math.cos(a),
      y: .58 * Math.sin(a),
      r: .33
    });
  }
  const r = 240,
    s = [];
  for (let o = 0; o < r; o++) {
    const a = o / r * m8n,
      l = Math.cos(a),
      c = Math.sin(a);
    let u = 0,
      d = .58 + .33;
    for (let h = 0; h < 22; h++) {
      const p = (u + d) / 2,
        f = p * l,
        g = p * c;
      i.some(_ => (f - _.x) * (f - _.x) + (g - _.y) * (g - _.y) <= _.r * _.r) ? u = p : d = p;
    }
    s.push({
      x: u * l,
      y: u * c,
      z: 0
    });
  }
  return s;
}
function riE(t, e) {
  const n = t.length / a6c,
    i = n > 1 ? Array.from({
      length: a6c
    }, (u, d) => t[Math.floor(d * n)]) : t;
  let r = 1 / 0,
    s = -1 / 0,
    o = 1 / 0,
    a = -1 / 0;
  for (const u of i) r = Math.min(r, u.x), s = Math.max(s, u.x), o = Math.min(o, u.y), a = Math.max(a, u.y);
  const l = {
      x: (r + s) / 2,
      y: (o + a) / 2
    },
    c = [];
  for (let u = 0; u <= o6c; u++) {
    const d = -Math.PI / 2 + Math.PI * u / o6c,
      h = Math.pow(Math.max(0, Math.cos(d)), s6c),
      p = e * Math.sin(d);
    c.push(i.map(f => ({
      x: l.x + (f.x - l.x) * h,
      y: l.y + (f.y - l.y) * h,
      z: p
    })));
  }
  return {
    rings: c,
    center: l,
    depth: e
  };
}
function siE({
  rings: t,
  center: e,
  depth: n
}) {
  const i = t[Math.floor(t.length / 2)],
    r = new Float64Array(vrn);
  for (let o = 0; o < vrn; o++) {
    const a = (o + .5) / vrn * Math.PI * 2,
      l = Math.cos(a),
      c = Math.sin(a);
    let u = 0;
    for (let d = 0; d < i.length; d++) {
      const h = i[d],
        p = i[(d + 1) % i.length],
        f = p.x - h.x,
        g = p.y - h.y,
        _ = l * g - c * f;
      if (Math.abs(_) < 1e-9) continue;
      const b = h.x - e.x,
        y = h.y - e.y,
        S = (b * g - y * f) / _,
        k = (b * c - y * l) / _;
      S > u && k >= 0 && k <= 1 && (u = S);
    }
    r[o] = u;
  }
  const s = (o, a) => {
    const l = o - e.x,
      c = a - e.y,
      u = Math.hypot(l, c);
    if (u < 1e-8) return 0;
    const h = (Math.atan2(c, l) + Math.PI * 2) % (Math.PI * 2) / (Math.PI * 2) * vrn,
      p = Math.floor(h) % vrn,
      f = h - Math.floor(h),
      g = r[p],
      _ = r[(p + 1) % vrn];
    return Math.min(1, u / Math.max(1e-8, g * (1 - f) + _ * f));
  };
  return (o, a) => n * Math.sqrt(Math.max(0, 1 - Math.pow(s(o, a), 2 / s6c)));
}