var DCp,
  swt,
  NCp,
  l3S = L({
    "liquid-metal.js"() {
      E(), s3S(), DCp = `#version 300 es
precision mediump float;

uniform sampler2D u_image;
uniform float u_imageAspectRatio;

uniform vec2 u_resolution;
uniform float u_time;

uniform vec4 u_colorBack;
uniform vec4 u_colorTint;

uniform float u_softness;
uniform float u_repetition;
uniform float u_shiftRed;
uniform float u_shiftBlue;
uniform float u_distortion;
uniform float u_contour;
uniform float u_angle;

uniform float u_shape;
uniform bool u_isImage;

in vec2 v_objectUV;
in vec2 v_responsiveUV;
in vec2 v_responsiveBoxGivenSize;
in vec2 v_imageUV;

out vec4 fragColor;

${xCp}
${ACp}
${PCp}

float getColorChanges(float c1, float c2, float stripe_p, vec3 w, float blur, float bump, float tint) {

  float ch = mix(c2, c1, smoothstep(.0, 2. * blur, stripe_p));

  float border = w[0];
  ch = mix(ch, c2, smoothstep(border, border + 2. * blur, stripe_p));

  if (u_isImage == true) {
    bump = smoothstep(.2, .8, bump);
  }
  border = w[0] + .4 * (1. - bump) * w[1];
  ch = mix(ch, c1, smoothstep(border, border + 2. * blur, stripe_p));

  border = w[0] + .5 * (1. - bump) * w[1];
  ch = mix(ch, c2, smoothstep(border, border + 2. * blur, stripe_p));

  border = w[0] + w[1];
  ch = mix(ch, c1, smoothstep(border, border + 2. * blur, stripe_p));

  float gradient_t = (stripe_p - w[0] - w[1]) / w[2];
  float gradient = mix(c1, c2, smoothstep(0., 1., gradient_t));
  ch = mix(ch, gradient, smoothstep(border, border + .5 * blur, stripe_p));

  // Tint color is applied with color burn blending
  ch = mix(ch, 1. - min(1., (1. - ch) / max(tint, 0.0001)), u_colorTint.a);
  return ch;
}

float getImgFrame(vec2 uv, float th) {
  float frame = 1.;
  frame *= smoothstep(0., th, uv.y);
  frame *= 1.0 - smoothstep(1. - th, 1., uv.y);
  frame *= smoothstep(0., th, uv.x);
  frame *= 1.0 - smoothstep(1. - th, 1., uv.x);
  return frame;
}

float blurEdge3x3(sampler2D tex, vec2 uv, vec2 dudx, vec2 dudy, float radius, float centerSample) {
  vec2 texel = 1.0 / vec2(textureSize(tex, 0));
  vec2 r = radius * texel;

  float w1 = 1.0, w2 = 2.0, w4 = 4.0;
  float norm = 16.0;
  float sum = w4 * centerSample;

  sum += w2 * textureGrad(tex, uv + vec2(0.0, -r.y), dudx, dudy).r;
  sum += w2 * textureGrad(tex, uv + vec2(0.0, r.y), dudx, dudy).r;
  sum += w2 * textureGrad(tex, uv + vec2(-r.x, 0.0), dudx, dudy).r;
  sum += w2 * textureGrad(tex, uv + vec2(r.x, 0.0), dudx, dudy).r;

  sum += w1 * textureGrad(tex, uv + vec2(-r.x, -r.y), dudx, dudy).r;
  sum += w1 * textureGrad(tex, uv + vec2(r.x, -r.y), dudx, dudy).r;
  sum += w1 * textureGrad(tex, uv + vec2(-r.x, r.y), dudx, dudy).r;
  sum += w1 * textureGrad(tex, uv + vec2(r.x, r.y), dudx, dudy).r;

  return sum / norm;
}

float lst(float edge0, float edge1, float x) {
  return clamp((x - edge0) / (edge1 - edge0), 0.0, 1.0);
}

void main() {

  const float firstFrameOffset = 2.8;
  float t = .3 * (u_time + firstFrameOffset);

  vec2 uv = v_imageUV;
  vec2 dudx = dFdx(v_imageUV);
  vec2 dudy = dFdy(v_imageUV);
  vec4 img = textureGrad(u_image, uv, dudx, dudy);

  if (u_isImage == false) {
    uv = v_objectUV + .5;
    uv.y = 1. - uv.y;
  }

  float cycleWidth = u_repetition;
  float edge = 0.;
  float contOffset = 1.;

  vec2 rotatedUV = uv - vec2(.5);
  float angle = (-u_angle + 70.) * PI / 180.;
  float cosA = cos(angle);
  float sinA = sin(angle);
  rotatedUV = vec2(
  rotatedUV.x * cosA - rotatedUV.y * sinA,
  rotatedUV.x * sinA + rotatedUV.y * cosA
  ) + vec2(.5);

  if (u_isImage == true) {
    float edgeRaw = img.r;
    edge = blurEdge3x3(u_image, uv, dudx, dudy, 6., edgeRaw);
    edge = pow(edge, 1.6);
    edge *= mix(0.0, 1.0, smoothstep(0.0, 0.4, u_contour));
  } else {
    if (u_shape < 1.) {
      // full-fill on canvas
      vec2 borderUV = v_responsiveUV + .5;
      float ratio = v_responsiveBoxGivenSize.x / v_responsiveBoxGivenSize.y;
      vec2 mask = min(borderUV, 1. - borderUV);
      vec2 pixel_thickness = 250. / v_responsiveBoxGivenSize;
      float maskX = smoothstep(0.0, pixel_thickness.x, mask.x);
      float maskY = smoothstep(0.0, pixel_thickness.y, mask.y);
      maskX = pow(maskX, .25);
      maskY = pow(maskY, .25);
      edge = clamp(1. - maskX * maskY, 0., 1.);

      uv = v_responsiveUV;
      if (ratio > 1.) {
        uv.y /= ratio;
      } else {
        uv.x *= ratio;
      }
      uv += .5;
      uv.y = 1. - uv.y;

      cycleWidth *= 2.;
      contOffset = 1.5;

    } else if (u_shape < 2.) {
      // circle
      vec2 shapeUV = uv - .5;
      shapeUV *= .67;
      edge = pow(clamp(3. * length(shapeUV), 0., 1.), 18.);
    } else if (u_shape < 3.) {
      // daisy
      vec2 shapeUV = uv - .5;
      shapeUV *= 1.68;

      float r = length(shapeUV) * 2.;
      float a = atan(shapeUV.y, shapeUV.x) + .2;
      r *= (1. + .05 * sin(3. * a + 2. * t));
      float f = abs(cos(a * 3.));
      edge = smoothstep(f, f + .7, r);
      edge *= edge;

      uv *= .8;
      cycleWidth *= 1.6;

    } else if (u_shape < 4.) {
      // diamond
      vec2 shapeUV = uv - .5;
      shapeUV = rotate(shapeUV, .25 * PI);
      shapeUV *= 1.42;
      shapeUV += .5;
      vec2 mask = min(shapeUV, 1. - shapeUV);
      vec2 pixel_thickness = vec2(.15);
      float maskX = smoothstep(0.0, pixel_thickness.x, mask.x);
      float maskY = smoothstep(0.0, pixel_thickness.y, mask.y);
      maskX = pow(maskX, .25);
      maskY = pow(maskY, .25);
      edge = clamp(1. - maskX * maskY, 0., 1.);
    } else if (u_shape < 5.) {
      // metaballs
      vec2 shapeUV = uv - .5;
      shapeUV *= 1.3;
      edge = 0.;
      for (int i = 0; i < 5; i++) {
        float fi = float(i);
        float speed = 1.5 + 2./3. * sin(fi * 12.345);
        float angle = -fi * 1.5;
        vec2 dir1 = vec2(cos(angle), sin(angle));
        vec2 dir2 = vec2(cos(angle + 1.57), sin(angle + 1.));
        vec2 traj = .4 * (dir1 * sin(t * speed + fi * 1.23) + dir2 * cos(t * (speed * 0.7) + fi * 2.17));
        float d = length(shapeUV + traj);
        edge += pow(1.0 - clamp(d, 0.0, 1.0), 4.0);
      }
      edge = 1. - smoothstep(.65, .9, edge);
      edge = pow(edge, 4.);
    }

    edge = mix(smoothstep(.9 - 2. * fwidth(edge), .9, edge), edge, smoothstep(0.0, 0.4, u_contour));

  }

  float opacity = 0.;
  if (u_isImage == true) {
    opacity = img.g;
    float frame = getImgFrame(v_imageUV, 0.);
    opacity *= frame;
  } else {
    opacity = 1. - smoothstep(.9 - 2. * fwidth(edge), .9, edge);
    if (u_shape < 2.) {
      edge = 1.2 * edge;
    } else if (u_shape < 5.) {
      edge = 1.8 * pow(edge, 1.5);
    }
  }

  float diagBLtoTR = rotatedUV.x - rotatedUV.y;
  float diagTLtoBR = rotatedUV.x + rotatedUV.y;

  vec3 color = vec3(0.);
  vec3 color1 = vec3(.98, 0.98, 1.);
  vec3 color2 = vec3(.1, .1, .1 + .1 * smoothstep(.7, 1.3, diagTLtoBR));

  vec2 grad_uv = uv - .5;

  float dist = length(grad_uv + vec2(0., .2 * diagBLtoTR));
  grad_uv = rotate(grad_uv, (.25 - .2 * diagBLtoTR) * PI);
  float direction = grad_uv.x;

  float bump = pow(1.8 * dist, 1.2);
  bump = 1. - bump;
  bump *= pow(uv.y, .3);


  float thin_strip_1_ratio = .12 / cycleWidth * (1. - .4 * bump);
  float thin_strip_2_ratio = .07 / cycleWidth * (1. + .4 * bump);
  float wide_strip_ratio = (1. - thin_strip_1_ratio - thin_strip_2_ratio);

  float thin_strip_1_width = cycleWidth * thin_strip_1_ratio;
  float thin_strip_2_width = cycleWidth * thin_strip_2_ratio;

  float noise = snoise(uv - t);

  edge += (1. - edge) * u_distortion * noise;

  direction += diagBLtoTR;
  float contour = 0.;
  direction -= 2. * noise * diagBLtoTR * (smoothstep(0., 1., edge) * (1.0 - smoothstep(0., 1., edge)));
  direction *= mix(1., 1. - edge, smoothstep(.5, 1., u_contour));
  direction -= 1.7 * edge * smoothstep(.5, 1., u_contour);
  direction += .2 * pow(u_contour, 4.) * (1.0 - smoothstep(0., 1., edge));

  bump *= clamp(pow(uv.y, .1), .3, 1.);
  direction *= (.1 + (1.1 - edge) * bump);

  direction *= (.4 + .6 * (1.0 - smoothstep(.5, 1., edge)));
  direction += .18 * (smoothstep(.1, .2, uv.y) * (1.0 - smoothstep(.2, .4, uv.y)));
  direction += .03 * (smoothstep(.1, .2, 1. - uv.y) * (1.0 - smoothstep(.2, .4, 1. - uv.y)));

  direction *= (.5 + .5 * pow(uv.y, 2.));
  direction *= cycleWidth;
  direction -= t;


  float colorDispersion = (1. - bump);
  colorDispersion = clamp(colorDispersion, 0., 1.);
  float dispersionRed = colorDispersion;
  dispersionRed += .03 * bump * noise;
  dispersionRed += 5. * (smoothstep(-.1, .2, uv.y) * (1.0 - smoothstep(.1, .5, uv.y))) * (smoothstep(.4, .6, bump) * (1.0 - smoothstep(.4, 1., bump)));
  dispersionRed -= diagBLtoTR;

  float dispersionBlue = colorDispersion;
  dispersionBlue *= 1.3;
  dispersionBlue += (smoothstep(0., .4, uv.y) * (1.0 - smoothstep(.1, .8, uv.y))) * (smoothstep(.4, .6, bump) * (1.0 - smoothstep(.4, .8, bump)));
  dispersionBlue -= .2 * edge;

  dispersionRed *= (u_shiftRed / 20.);
  dispersionBlue *= (u_shiftBlue / 20.);

  float blur = 0.;
  float rExtraBlur = 0.;
  float gExtraBlur = 0.;
  if (u_isImage == true) {
    float softness = 0.05 * u_softness;
    blur = softness + .5 * smoothstep(1., 10., u_repetition) * smoothstep(.0, 1., edge);
    float smallCanvasT = 1.0 - smoothstep(100., 500., min(u_resolution.x, u_resolution.y));
    blur += smallCanvasT * smoothstep(.0, 1., edge);
    rExtraBlur = softness * (0.05 + .1 * (u_shiftRed / 20.) * bump);
    gExtraBlur = softness * 0.05 / max(0.001, abs(1. - diagBLtoTR));
  } else {
    blur = u_softness / 15. + .3 * contour;
  }

  vec3 w = vec3(thin_strip_1_width, thin_strip_2_width, wide_strip_ratio);
  w[1] -= .02 * smoothstep(.0, 1., edge + bump);
  float stripe_r = fract(direction + dispersionRed);
  float r = getColorChanges(color1.r, color2.r, stripe_r, w, blur + fwidth(stripe_r) + rExtraBlur, bump, u_colorTint.r);
  float stripe_g = fract(direction);
  float g = getColorChanges(color1.g, color2.g, stripe_g, w, blur + fwidth(stripe_g) + gExtraBlur, bump, u_colorTint.g);
  float stripe_b = fract(direction - dispersionBlue);
  float b = getColorChanges(color1.b, color2.b, stripe_b, w, blur + fwidth(stripe_b), bump, u_colorTint.b);

  color = vec3(r, g, b);
  color *= opacity;

  vec3 bgColor = u_colorBack.rgb * u_colorBack.a;
  color = color + bgColor * (1. - opacity);
  opacity = opacity + u_colorBack.a * (1. - opacity);

  ${RCp}

  fragColor = vec4(color, opacity);
}
`, swt = {
        measurePerformance: !1,
        workingSize: 512,
        iterations: 40
      }, NCp = {
        none: 0,
        circle: 1,
        daisy: 2,
        diamond: 3,
        metaballs: 4
      };
    }
  });
function LCp(t) {
  if (Array.isArray(t)) return t.length === 4 ? t : t.length === 3 ? [...t, 1] : cWr;
  if (typeof t != "string") return cWr;
  let e,
    n,
    i,
    r = 1;
  if (t.startsWith("#")) [e, n, i, r] = c3S(t);else if (t.startsWith("rgb")) [e, n, i, r] = u3S(t);else if (t.startsWith("hsl")) [e, n, i, r] = h3S(d3S(t));else return console.error("Unsupported color format", t), cWr;
  return [$bi(e, 0, 1), $bi(n, 0, 1), $bi(i, 0, 1), $bi(r, 0, 1)];
}
function c3S(t) {
  t = t.replace(/^#/, ""), t.length === 3 && (t = t.split("").map(s => s + s).join("")), t.length === 6 && (t = t + "ff");
  const e = parseInt(t.slice(0, 2), 16) / 255,
    n = parseInt(t.slice(2, 4), 16) / 255,
    i = parseInt(t.slice(4, 6), 16) / 255,
    r = parseInt(t.slice(6, 8), 16) / 255;
  return [e, n, i, r];
}
function u3S(t) {
  const e = t.match(/^rgba?\s*\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*([0-9.]+))?\s*\)$/i);
  return e ? [parseInt(e[1] ?? "0") / 255, parseInt(e[2] ?? "0") / 255, parseInt(e[3] ?? "0") / 255, e[4] === void 0 ? 1 : parseFloat(e[4])] : [0, 0, 0, 1];
}
function d3S(t) {
  const e = t.match(/^hsla?\s*\(\s*(\d+)\s*,\s*(\d+)%\s*,\s*(\d+)%\s*(?:,\s*([0-9.]+))?\s*\)$/i);
  return e ? [parseInt(e[1] ?? "0"), parseInt(e[2] ?? "0"), parseInt(e[3] ?? "0"), e[4] === void 0 ? 1 : parseFloat(e[4])] : [0, 0, 0, 1];
}
function h3S(t) {
  const [e, n, i, r] = t,
    s = e / 360,
    o = n / 100,
    a = i / 100;
  let l, c, u;
  if (n === 0) l = c = u = a;else {
    const d = (f, g, _) => (_ < 0 && (_ += 1), _ > 1 && (_ -= 1), _ < .16666666666666666 ? f + (g - f) * 6 * _ : _ < .5 ? g : _ < .6666666666666666 ? f + (g - f) * (.6666666666666666 - _) * 6 : f),
      h = a < .5 ? a * (1 + o) : a + o - a * o,
      p = 2 * a - h;
    l = d(p, h, s + 1 / 3), c = d(p, h, s), u = d(p, h, s - 1 / 3);
  }
  return [l, c, u, r];
}
var $bi,
  cWr,
  p3S = L({
    "get-shader-color-from-string.js"() {
      E(), $bi = (t, e, n) => Math.min(Math.max(t, e), n), cWr = [0, 0, 0, 1];
    }
  }),
  OCp,
  m3S = L({
    "empty-pixel.js"() {
      E(), OCp = "data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==";
    }
  });
import * as QMa from "./react-runtime/react/esm-index-production.js";
function f3S(t) {
  const e = QMa.useRef(void 0),
    n = QMa.useCallback(i => {
      const r = t.map(s => {
        if (s != null) {
          if (typeof s == "function") {
            const o = s,
              a = o(i);
            return typeof a == "function" ? a : () => {
              o(null);
            };
          }
          return s.current = i, () => {
            s.current = null;
          };
        }
      });
      return () => {
        r.forEach(s => s?.());
      };
    }, t);
  return QMa.useMemo(() => t.every(i => i == null) ? null : i => {
    e.current && (e.current(), e.current = void 0), i != null && (e.current = n(i));
  }, t);
}
var g3S = L({
  "use-merge-refs.js"() {
    E();
  }
});
function FCp(t) {
  if (t.naturalWidth < 1024 && t.naturalHeight < 1024) {
    if (t.naturalWidth < 1 || t.naturalHeight < 1) return;
    const e = t.naturalWidth / t.naturalHeight;
    t.width = Math.round(e > 1 ? 1024 * e : 1024), t.height = Math.round(e > 1 ? 1024 : 1024 / e);
  }
}
var v3S = L({
  "set-min-image-size.js"() {
    E();
  }
});
import { forwardRef as _3S, useState as b3S, useRef as ZMa, useEffect as Lwn } from "./react-runtime/react/esm-index-production.js";
import { jsx as y3S } from "./react-runtime/react/esm-jsx-runtime-production.js";
async function BCp(t) {
  const e = {},
    n = [],
    i = s => {
      try {
        return s.startsWith("/") || new URL(s), !0;
      } catch {
        return !1;
      }
    },
    r = s => {
      try {
        return s.startsWith("/") ? !1 : new URL(s, window.location.origin).origin !== window.location.origin;
      } catch {
        return !1;
      }
    };
  return Object.entries(t).forEach(([s, o]) => {
    if (typeof o == "string") {
      const a = o || OCp;
      if (!i(a)) {
        console.warn(`Uniform "${s}" has invalid URL "${a}". Skipping image loading.`);
        return;
      }
      const l = new Promise((c, u) => {
        const d = new Image();
        r(a) && (d.crossOrigin = "anonymous"), d.onload = () => {
          FCp(d), e[s] = d, c();
        }, d.onerror = () => {
          console.error(`Could not set uniforms. Failed to load image at ${a}`), u();
        }, d.src = a;
      });
      n.push(l);
    } else o instanceof HTMLImageElement && FCp(o), e[s] = o;
  }), await Promise.all(n), e;
}
var JMa,
  S3S = L({
    "shader-mount.js"() {
      E(), g3S(), v3S(), m3S(), i3S(), JMa = _3S(function ({
        fragmentShader: e,
        uniforms: n,
        webGlContextAttributes: i,
        speed: r = 0,
        frame: s = 0,
        width: o,
        height: a,
        minPixelRatio: l,
        maxPixelCount: c,
        mipmaps: u,
        style: d,
        ...h
      }, p) {
        const [f, g] = b3S(!1),
          _ = ZMa(null),
          b = ZMa(null),
          y = ZMa(i);
        Lwn(() => ((async () => {
          const w = await BCp(n);
          _.current && !b.current && (b.current = new TCp(_.current, e, w, y.current, r, s, l, c, u), g(!0));
        })(), () => {
          b.current?.dispose(), b.current = null;
        }), [e]), Lwn(() => {
          let k = !1;
          return (async () => {
            const T = await BCp(n);
            k || b.current?.setUniforms(T);
          })(), () => {
            k = !0;
          };
        }, [n, f]), Lwn(() => {
          b.current?.setSpeed(r);
        }, [r, f]), Lwn(() => {
          b.current?.setMaxPixelCount(c);
        }, [c, f]), Lwn(() => {
          b.current?.setMinPixelRatio(l);
        }, [l, f]), Lwn(() => {
          b.current?.setFrame(s);
        }, [s, f]);
        const S = f3S([_, p]);
        return y3S("div", {
          ref: S,
          style: o !== void 0 || a !== void 0 ? {
            width: typeof o == "string" && isNaN(+o) === !1 ? +o : o,
            height: typeof a == "string" && isNaN(+a) === !1 ? +a : a,
            ...d
          } : d,
          ...h
        });
      }), JMa.displayName = "ShaderMount";
    }
  }),
  eDa,
  k3S = L({
    "transparent-pixel.js"() {
      E(), eDa = "data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==";
    }
  });
function w3S(t, e) {
  if (t === e) return !0;
  if (!t || !e) return !1;
  const n = t.length;
  if (e.length !== n) return !1;
  for (let i = 0; i < n; i++) if (t[i] !== e[i]) return !1;
  return !0;
}
function C3S(t, e = null) {
  e === null && (e = [t]);
  for (const i of tDa) if (w3S(e, i.keys)) {
    if (Object.prototype.hasOwnProperty.call(i, "error")) throw i.error;
    if (Object.prototype.hasOwnProperty.call(i, "response")) return i.response;
    throw i.promise;
  }
  const n = {
    keys: e,
    promise: (UCp(t) ? t : t(...e)).then(i => {
      n.response = i;
    }).catch(i => n.error = i)
  };
  throw tDa.push(n), n.promise;
}
var UCp,
  tDa,
  jCp,
  T3S = L({
    "suspend.js"() {
      E(), UCp = t => typeof t == "object" && typeof t.then == "function", tDa = [], jCp = (t, e) => C3S(t, e);
    }
  });
import { memo as E3S, useState as I3S, useLayoutEffect as x3S } from "./react-runtime/react/esm-index-production.js";
import { jsx as A3S } from "./react-runtime/react/esm-jsx-runtime-production.js";
var i$,
  R3S,
  P3S,
  M3S,
  $Cp,
  D3S = L({
    "liquid-metal.js"() {
      E(), S3S(), k3S(), T3S(), r3S(), l3S(), p3S(), i$ = {
        name: "Default",
        params: {
          ...jbi,
          scale: .6,
          speed: 1,
          frame: 0,
          colorBack: "#AAAAAC",
          colorTint: "#ffffff",
          distortion: .07,
          repetition: 2,
          shiftRed: .3,
          shiftBlue: .3,
          contour: .4,
          softness: .1,
          angle: 70,
          shape: "diamond"
        }
      }, R3S = {
        name: "Noir",
        params: {
          ...jbi,
          scale: .6,
          speed: 1,
          frame: 0,
          colorBack: "#000000",
          colorTint: "#606060",
          softness: .45,
          repetition: 1.5,
          shiftRed: 0,
          shiftBlue: 0,
          distortion: 0,
          contour: 0,
          angle: 90,
          shape: "diamond"
        }
      }, P3S = {
        name: "Backdrop",
        params: {
          ...jbi,
          speed: 1,
          frame: 0,
          scale: 1.5,
          colorBack: "#AAAAAC",
          colorTint: "#ffffff",
          softness: .05,
          repetition: 1.5,
          shiftRed: .3,
          shiftBlue: .3,
          distortion: .1,
          contour: .4,
          shape: "none",
          angle: 90,
          worldWidth: 0,
          worldHeight: 0
        }
      }, M3S = {
        name: "Stripes",
        params: {
          ...jbi,
          speed: 1,
          frame: 0,
          scale: .6,
          colorBack: "#000000",
          colorTint: "#2c5d72",
          softness: .8,
          repetition: 6,
          shiftRed: 1,
          shiftBlue: -1,
          distortion: .4,
          contour: .4,
          shape: "circle",
          angle: 0
        }
      }, $Cp = E3S(function ({
        colorBack: e = i$.params.colorBack,
        colorTint: n = i$.params.colorTint,
        speed: i = i$.params.speed,
        frame: r = i$.params.frame,
        image: s = "",
        contour: o = i$.params.contour,
        distortion: a = i$.params.distortion,
        softness: l = i$.params.softness,
        repetition: c = i$.params.repetition,
        shiftRed: u = i$.params.shiftRed,
        shiftBlue: d = i$.params.shiftBlue,
        angle: h = i$.params.angle,
        shape: p = i$.params.shape,
        suspendWhenProcessingImage: f = !1,
        fit: g = i$.params.fit,
        scale: _ = i$.params.scale,
        rotation: b = i$.params.rotation,
        originX: y = i$.params.originX,
        originY: S = i$.params.originY,
        offsetX: k = i$.params.offsetX,
        offsetY: w = i$.params.offsetY,
        worldWidth: T = i$.params.worldWidth,
        worldHeight: I = i$.params.worldHeight,
        ...A
      }) {
        const P = typeof s == "string" ? s : s.src,
          [M, N] = I3S(eDa);
        let O;
        f && typeof window < "u" && P ? O = jCp(() => MCp(P).then(j => URL.createObjectURL(j.pngBlob)), [P, "liquid-metal"]) : O = M, x3S(() => {
          if (f) return;
          if (!P) {
            N(eDa);
            return;
          }
          let j,
            $ = !0;
          return MCp(P).then(H => {
            $ && (j = URL.createObjectURL(H.pngBlob), N(j));
          }), () => {
            $ = !1;
          };
        }, [P, f]);
        const U = {
          u_colorBack: LCp(e),
          u_colorTint: LCp(n),
          u_image: O,
          u_contour: o,
          u_distortion: a,
          u_softness: l,
          u_repetition: c,
          u_shiftRed: u,
          u_shiftBlue: d,
          u_angle: h,
          u_isImage: !!s,
          u_shape: NCp[p],
          u_fit: ICp[g],
          u_scale: _,
          u_rotation: b,
          u_offsetX: k,
          u_offsetY: w,
          u_originX: y,
          u_originY: S,
          u_worldWidth: T,
          u_worldHeight: I
        };
        return A3S(JMa, {
          ...A,
          speed: i,
          frame: r,
          fragmentShader: DCp,
          mipmaps: ["u_image"],
          uniforms: U
        });
      });
    }
  }),
  HCp = {};
fa(HCp, {
  default: () => $Cp
});
var N3S = L({
  "GlassLiquidMetalLogo.liquidMetal.js"() {
    "use strict";

    E(), D3S();
  }
});
import { jsx as Own } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as WCp } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { lazy as L3S, useSyncExternalStore as O3S, useState as F3S, useRef as nDa, useEffect as B3S, Suspense as U3S } from "./react-runtime/react/esm-index-production.js";
function GCp() {
  return {
    root: zCp.base,
    wrapper: VCp.base,
    fallback: KCp.base,
    shader: YCp.base
  };
}
function j3S(t) {
  if (typeof window > "u") return () => {};
  const e = window.matchMedia("(prefers-reduced-motion: reduce)");
  return e.addEventListener("change", t), () => e.removeEventListener("change", t);
}
function $3S() {
  return typeof window > "u" ? !1 : window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function H3S(t) {
  const e = WCp(4),
    {
      width: n,
      height: i
    } = t;
  let r;
  if (e[0] === Symbol.for("react.memo_cache_sentinel")) {
    const a = GCp();
    r = yn(a.fallback), e[0] = r;
  } else r = e[0];
  const s = r;
  let o;
  return e[1] !== i || e[2] !== n ? (o = Own("div", {
    className: s.className,
    style: {
      ...s.style,
      width: n,
      height: i
    },
    "aria-hidden": !0
  }), e[1] = i, e[2] = n, e[3] = o) : o = e[3], o;
}
function qCp(t) {
  const e = WCp(41),
    {
      width: n,
      height: i,
      fit: r,
      colorTint: s,
      repetition: o,
      softness: a,
      shiftRed: l,
      shiftBlue: c,
      distortion: u,
      contour: d,
      angle: h,
      speed: p,
      scale: f,
      shape: g,
      className: _,
      onShaderReady: b
    } = t,
    y = r === void 0 ? Mwe.fit : r,
    S = s === void 0 ? Mwe.colorTint : s,
    k = o === void 0 ? Mwe.repetition : o,
    w = a === void 0 ? Mwe.softness : a,
    T = l === void 0 ? Mwe.shiftRed : l,
    I = c === void 0 ? Mwe.shiftBlue : c,
    A = u === void 0 ? Mwe.distortion : u,
    P = d === void 0 ? Mwe.contour : d,
    M = h === void 0 ? Mwe.angle : h,
    N = p === void 0 ? Mwe.speed : p,
    O = f === void 0 ? Mwe.scale : f,
    U = g === void 0 ? Mwe.shape : g;
  let j, $;
  if (n !== void 0 && i !== void 0) j = n, $ = i;else if (n !== void 0) {
    j = n;
    let _e;
    e[0] !== n ? (_e = KMa(n), e[0] = n, e[1] = _e) : _e = e[1], $ = _e;
  } else if (i !== void 0) {
    $ = i;
    let _e;
    e[2] !== i ? (_e = vCp(i), e[2] = i, e[3] = _e) : _e = e[3], j = _e;
  } else j = lWr, $ = YMa;
  const W = O3S(j3S, $3S, W3S) ? 0 : N;
  let z, K, G;
  if (e[4] === Symbol.for("react.memo_cache_sentinel")) {
    const _e = GCp();
    z = yr({
      rootClass: "ui-glass-liquid-metal-logo",
      stylexStyles: _e.root
    }), G = yn(_e.wrapper), K = yn(_e.shader), e[4] = z, e[5] = K, e[6] = G;
  } else z = e[4], K = e[5], G = e[6];
  const Q = _ === void 0 ? K.className : _,
    [X, ee] = F3S(!1),
    te = nDa(!1),
    ie = nDa(null),
    re = nDa(b);
  let se, oe;
  e[7] !== b ? (se = () => {
    re.current = b;
  }, oe = [b], e[7] = b, e[8] = se, e[9] = oe) : (se = e[8], oe = e[9]), B3S(se, oe);
  let le;
  e[10] === Symbol.for("react.memo_cache_sentinel") ? (le = () => {
    te.current || (te.current = !0, ee(!0), re.current?.());
  }, e[10] = le) : le = e[10];
  const ce = le;
  let ae;
  e[11] === Symbol.for("react.memo_cache_sentinel") ? (ae = _e => {
    if (!_e) {
      ie.current?.disconnect(), ie.current = null;
      return;
    }
    if (te.current) return;
    ie.current?.disconnect(), ie.current = null;
    const Ee = Ce => {
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            Ce.getContext("webgl2") ?? Ce.getContext("webgl"), ce();
          });
        });
      },
      ye = _e.querySelector("canvas");
    if (ye) {
      Ee(ye);
      return;
    }
    const Te = new MutationObserver(() => {
      if (te.current) return;
      const Ce = _e.querySelector("canvas");
      Ce && (Te.disconnect(), ie.current = null, Ee(Ce));
    });
    ie.current = Te, Te.observe(_e, {
      childList: !0,
      subtree: !0
    });
  }, e[11] = ae) : ae = e[11];
  const de = ae,
    ue = X ? 1 : 0;
  let pe;
  e[12] !== $ || e[13] !== ue || e[14] !== j ? (pe = {
    ...G.style,
    width: j,
    height: $,
    opacity: ue
  }, e[12] = $, e[13] = ue, e[14] = j, e[15] = pe) : pe = e[15];
  let me;
  e[16] !== $ || e[17] !== j ? (me = Own(H3S, {
    width: j,
    height: $
  }), e[16] = $, e[17] = j, e[18] = me) : me = e[18];
  let fe;
  e[19] !== M || e[20] !== S || e[21] !== P || e[22] !== A || e[23] !== W || e[24] !== y || e[25] !== $ || e[26] !== k || e[27] !== Q || e[28] !== O || e[29] !== U || e[30] !== I || e[31] !== T || e[32] !== w || e[33] !== j ? (fe = Own(XCp, {
    image: _Cp,
    width: j,
    height: $,
    fit: y,
    colorBack: bCp,
    colorTint: S,
    repetition: k,
    softness: w,
    shiftRed: T,
    shiftBlue: I,
    distortion: A,
    contour: P,
    angle: M,
    speed: W,
    scale: O,
    shape: U,
    className: Q
  }), e[19] = M, e[20] = S, e[21] = P, e[22] = A, e[23] = W, e[24] = y, e[25] = $, e[26] = k, e[27] = Q, e[28] = O, e[29] = U, e[30] = I, e[31] = T, e[32] = w, e[33] = j, e[34] = fe) : fe = e[34];
  let be;
  e[35] !== me || e[36] !== fe ? (be = Own(U3S, {
    fallback: me,
    children: fe
  }), e[35] = me, e[36] = fe, e[37] = be) : be = e[37];
  let ge;
  return e[38] !== pe || e[39] !== be ? (ge = Own("div", {
    className: z.className,
    style: z.style,
    "aria-hidden": !0,
    children: Own("div", {
      ref: de,
      className: G.className,
      style: pe,
      children: be
    })
  }), e[38] = pe, e[39] = be, e[40] = ge) : ge = e[40], ge;
}
function W3S() {
  return !1;
}
var zCp,
  VCp,
  KCp,
  YCp,
  XCp,
  Mwe,
  G3S = L({
    "GlassLiquidMetalLogo.js"() {
      "use strict";

      E(), Za(), yCp(), Zu(), zCp = {
        base: {
          k1xSpc: "ui-78zum5",
          kjj79g: "ui-l56j7k",
          k1K539: "ui-at24cr",
          $$css: !0
        }
      }, VCp = {
        base: {
          kVAEAm: "ui-1n2onr6",
          k1ekBW: "ui-19991ni",
          kIyJzY: "ui-97pzxe",
          kAMwcw: "ui-6tor67",
          $$css: !0
        }
      }, KCp = {
        base: {
          kWkggS: "ui-jbqb8w",
          $$css: !0
        }
      }, YCp = {
        base: {
          k1xSpc: "ui-1lliihq",
          kzqmXN: "ui-h8yej3",
          kZKoxP: "ui-5yr21d",
          $$css: !0
        }
      }, XCp = L3S(() => Promise.resolve().then(() => (N3S(), HCp))), Mwe = {
        fit: "contain",
        colorTint: "#f2f5ff",
        repetition: 2,
        softness: .1,
        shiftRed: .3,
        shiftBlue: .3,
        distortion: .07,
        contour: .4,
        angle: 70,
        speed: .9,
        scale: .6,
        shape: "diamond"
      };
    }
  });
import { jsx as vst, jsxs as uWr } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as QCp } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { Children as q3S } from "./react-runtime/react/esm-index-production.js";
function z3S(t) {
  const e = QCp(19),
    {
      title: n,
      secondaryLabel: i,
      leading: r,
      titleColor: s,
      trailing: o,
      onSelect: a
    } = t,
    l = s === void 0 ? "primary" : s;
  let c;
  e[0] !== r ? (c = vst("span", {
    className: "ui-78zum5 ui-1c4vz4f ui-2lah0s ui-dl72j9 ui-1pwdyn5 ui-1vatr1o ui-6s0dn4 ui-l56j7k",
    children: r
  }), e[0] = r, e[1] = c) : c = e[1];
  let u;
  e[2] !== i || e[3] !== n || e[4] !== l ? (u = n ? vst(Jt, {
    color: l,
    size: "md",
    truncate: !0,
    ...{
      0: {
        className: "ui-s83m0k ui-dl72j9 ui-euugli ui-193iq5w ui-1iyjqo2"
      },
      1: {
        className: "ui-dl72j9 ui-euugli ui-193iq5w ui-1c4vz4f ui-2lah0s"
      }
    }[!!i << 0],
    children: n
  }) : null, e[2] = i, e[3] = n, e[4] = l, e[5] = u) : u = e[5];
  let d;
  e[6] !== i || e[7] !== n ? (d = i ? vst(Jt, {
    color: "tertiary",
    size: "md",
    truncate: !0,
    ...{
      0: {
        className: "ui-s83m0k ui-dl72j9 ui-euugli ui-193iq5w ui-1iyjqo2"
      },
      1: {
        className: "ui-1c4vz4f ui-s83m0k ui-dl72j9 ui-euugli ui-193iq5w"
      }
    }[!!n << 0],
    children: i
  }) : null, e[6] = i, e[7] = n, e[8] = d) : d = e[8];
  let h;
  e[9] !== u || e[10] !== d ? (h = uWr("span", {
    className: "ui-78zum5 ui-1iyjqo2 ui-s83m0k ui-1r8uery ui-euugli ui-1pha0wt ui-1oot3zn ui-b3r6kr",
    children: [u, d]
  }), e[9] = u, e[10] = d, e[11] = h) : h = e[11];
  let p;
  e[12] !== o ? (p = o ? vst("span", {
    className: "ui-78zum5 ui-6s0dn4 ui-2lah0s",
    children: o
  }) : null, e[12] = o, e[13] = p) : p = e[13];
  let f;
  return e[14] !== a || e[15] !== c || e[16] !== h || e[17] !== p ? (f = uWr("button", {
    onClick: a,
    type: "button",
    className: "ui-9f619 ui-jyslct ui-jbqb8w ui-1sjiwpj ui-c342km ui-ng3xce ui-1heor9g ui-78zum5 ui-h8yej3 ui-euugli ui-6s0dn4 ui-1qughib ui-ehausa ui-1ghz6dp ui-ugt2tg ui-1m7fhj7 ui-dpxx8g ui-1ypdohk ui-1k57tk5 ui-4xl6zf ui-1t137rt ui-9v5kkp ui-718nlf ui-1g40iwv",
    children: [c, h, p]
  }), e[14] = a, e[15] = c, e[16] = h, e[17] = p, e[18] = f) : f = e[18], f;
}
function V3S(t) {
  const e = QCp(12),
    {
      title: n,
      headingLevel: i,
      headerAction: r,
      children: s
    } = t,
    o = i === void 0 ? 2 : i,
    a = q3S.count(s),
    l = n != null && n !== "",
    c = l || r != null;
  if (a === 0 && !c) return null;
  let u;
  e[0] !== l || e[1] !== r || e[2] !== o || e[3] !== c || e[4] !== n ? (u = c ? uWr("div", {
    className: "ui-9f619 ui-78zum5 ui-6s0dn4 ui-1qughib ui-ehausa ui-13ly8rp ui-16b7oty ui-1xlntvz ui-o7x2bt",
    children: [l ? vst(Jt, {
      as: o === "none" ? "p" : `h${o}`,
      color: "tertiary",
      role: o === "none" ? "status" : void 0,
      size: "md",
      weight: "regular",
      className: "ui-1lliihq ui-euugli",
      children: n
    }) : vst("span", {
      className: "ui-1lliihq ui-euugli"
    }), r ? vst("button", {
      onClick: r.onSelect,
      type: "button",
      className: "ui-jyslct ui-jbqb8w ui-c342km ui-ng3xce ui-2lah0s ui-1ghz6dp ui-1717udv ui-1ypdohk ui-krqix3 ui-1sur9pj ui-1k57tk5 ui-4xl6zf ui-1t137rt ui-9v5kkp ui-718nlf ui-1hl8ikr",
      children: vst(Jt, {
        color: "tertiary",
        size: "md",
        weight: "regular",
        children: r.label
      })
    }) : null]
  }) : null, e[0] = l, e[1] = r, e[2] = o, e[3] = c, e[4] = n, e[5] = u) : u = e[5];
  let d;
  e[6] !== a || e[7] !== s ? (d = a > 0 ? vst("div", {
    className: "ui-9f619 ui-78zum5 ui-dt5ytf ui-5cdhqx ui-h8yej3 ui-euugli ui-1fn2sgp",
    children: s
  }) : null, e[6] = a, e[7] = s, e[8] = d) : d = e[8];
  let h;
  return e[9] !== u || e[10] !== d ? (h = uWr("section", {
    className: "ui-9f619 ui-jbqb8w ui-1pkpdue ui-7giv3 ui-h8yej3 ui-euugli",
    children: [u, d]
  }), e[9] = u, e[10] = d, e[11] = h) : h = e[11], h;
}
var jne,
  K3S = L({
    "ListSection.js"() {
      "use strict";

      E(), Ob(), jne = Object.assign(V3S, {
        Row: z3S
      });
    }
  });
import { jsx as EGe, jsxs as iDa } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as ZCp } from "./react-runtime/react/esm-compiler-runtime-production.js";
function rDa(t) {
  const e = ZCp(17),
    {
      label: n,
      ariaLabel: i,
      options: r,
      selectedValue: s,
      setSelectedValue: o
    } = t;
  let a;
  e[0] !== n ? (a = EGe(mn.SubMenuTrigger, {
    children: n
  }), e[0] = n, e[1] = a) : a = e[1];
  let l;
  e[2] !== o ? (l = p => {
    o(p);
  }, e[2] = o, e[3] = l) : l = e[3];
  let c;
  e[4] !== r ? (c = r.map(Y3S), e[4] = r, e[5] = c) : c = e[5];
  let u;
  e[6] !== i || e[7] !== s || e[8] !== l || e[9] !== c ? (u = EGe(mn.RadioGroup, {
    "aria-label": i,
    onValueChange: l,
    value: s,
    children: c
  }), e[6] = i, e[7] = s, e[8] = l, e[9] = c, e[10] = u) : u = e[10];
  let d;
  e[11] !== i || e[12] !== u ? (d = EGe(mn.SubMenuContent, {
    "aria-label": i,
    children: u
  }), e[11] = i, e[12] = u, e[13] = d) : d = e[13];
  let h;
  return e[14] !== a || e[15] !== d ? (h = iDa(mn.SubMenu, {
    children: [a, d]
  }), e[14] = a, e[15] = d, e[16] = h) : h = e[16], h;
}
function Y3S(t) {
  return EGe(mn.RadioItem, {
    closeOnSelect: !0,
    disabled: t.disabled,
    label: t.label,
    leading: t.icon !== void 0 ? EGe($t, {
      name: t.icon
    }) : void 0,
    value: t.value,
    children: t.label
  }, t.value);
}
function sDa(t) {
  const e = ZCp(22),
    {
      groupBy: n,
      sortBy: i,
      filterBy: r,
      trigger: s
    } = t,
    o = n.options.length > 0;
  let a;
  e[0] !== s ? (a = s ?? EGe(Fn, {
    variant: "outline",
    size: "sm",
    children: "Manage View"
  }), e[0] = s, e[1] = a) : a = e[1];
  let l;
  e[2] !== a ? (l = EGe(mn.Trigger, {
    children: a
  }), e[2] = a, e[3] = l) : l = e[3];
  let c;
  e[4] !== n.options || e[5] !== n.selectedValue || e[6] !== n.setSelectedValue || e[7] !== o ? (c = o ? EGe(rDa, {
    label: "Group By",
    ariaLabel: "Group by options",
    options: n.options,
    selectedValue: n.selectedValue,
    setSelectedValue: n.setSelectedValue
  }) : void 0, e[4] = n.options, e[5] = n.selectedValue, e[6] = n.setSelectedValue, e[7] = o, e[8] = c) : c = e[8];
  let u;
  e[9] !== r ? (u = r !== void 0 ? EGe(rDa, {
    label: "Filter By",
    ariaLabel: "Filter by options",
    options: r.options,
    selectedValue: r.selectedValue,
    setSelectedValue: r.setSelectedValue
  }) : void 0, e[9] = r, e[10] = u) : u = e[10];
  let d;
  e[11] !== i.options || e[12] !== i.selectedValue || e[13] !== i.setSelectedValue ? (d = EGe(rDa, {
    label: "Sort By",
    ariaLabel: "Sort by options",
    options: i.options,
    selectedValue: i.selectedValue,
    setSelectedValue: i.setSelectedValue
  }), e[11] = i.options, e[12] = i.selectedValue, e[13] = i.setSelectedValue, e[14] = d) : d = e[14];
  let h;
  e[15] !== c || e[16] !== u || e[17] !== d ? (h = iDa(mn.Content, {
    "aria-label": "Tools view options",
    children: [c, u, d]
  }), e[15] = c, e[16] = u, e[17] = d, e[18] = h) : h = e[18];
  let p;
  return e[19] !== l || e[20] !== h ? (p = iDa(mn, {
    children: [l, h]
  }), e[19] = l, e[20] = h, e[21] = p) : p = e[21], p;
}
var X3S = L({
  "ManagePrimitivesViewMenu.js"() {
    "use strict";

    E(), n$(), xd(), Sw();
  }
});
function Q3S(t) {
  oDa.add(t.nativeEvent);
}
function Z3S(t) {
  return oDa.has(t.nativeEvent);
}