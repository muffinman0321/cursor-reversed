var zf,
  rwe,
  Yf,
  swe,
  iwe,
  Jf,
  gL,
  fL,
  _L,
  vL,
  TL,
  awe,
  kL,
  owe,
  cwe = g({
    "agentHostUpdaterTelemetry.js"() {
      "use strict";

      p(), Ge(), oe(), Hn(), Hs(), Ah(), zf = new Set(["client", "floor", "before_cut", "older", "behind", "rollout"]), rwe = ["0", "1", "5", "10", "25", "50", "100"], Yf = 3600 * 1e3, swe = [[Yf, "lt_1h"], [6 * Yf, "lt_6h"], [24 * Yf, "lt_1d"], [168 * Yf, "lt_7d"]], iwe = class {
        constructor(e, t, n) {
          this.channel = e, this.layout = t, this._following = !1, this.transientPolls = 0, this.tell = n.onOutcome, this.measure = n.onApplyDelay, this.tellRetry = n.onRetry, this.now = n.now ?? Date.now;
        }
        get following() {
          return this._following;
        }
        retried(e) {
          this.tellRetry?.({
            kind: "attempt",
            ...e,
            channel: this.channel
          });
        }
        polling() {
          this._following || (this._following = !0, this.report("following", {
            generation: this.layout.current()
          }));
        }
        report(e, {
          generation: t,
          reason: n = "none",
          ...r
        }, s = !1) {
          const i = {
              kind: e,
              channel: this.channel,
              ...this.layout.moduleOf(t),
              reason: n,
              rolloutPercent: this.layout.rolloutPercent(),
              ...r
            },
            a = `${i.kind} ${i.moduleVersion} ${i.moduleSequence ?? ""} ${i.reason} ${i.rolloutPercent}`;
          (this.reported !== a || s) && (this.reported = a, this.tell?.(i));
        }
        async observe(e) {
          let t;
          try {
            t = await e;
          } catch (r) {
            throw this.transientPolls = 0, this.report("unavailable", {
              generation: void 0,
              reason: "poll"
            }), r;
          }
          if (t.kind === "offline") return this.tellRetry?.({
            kind: "offline",
            class: "network",
            phase: "channel",
            channel: this.channel
          }), t;
          const n = t.kind === "unavailable" ? t.transient : void 0;
          if (this.transientPolls = n === void 0 ? 0 : this.transientPolls + 1, n !== void 0 && this.transientPolls === 1) return this.tellRetry?.({
            kind: "poll",
            ...n,
            channel: this.channel
          }), t;
          switch (t.kind) {
            case "idle":
              this._following && this.report("idle", {
                generation: this.layout.current(),
                reason: t.code
              }), this._following = !1, this.reported = void 0;
              break;
            case "unchanged":
              t.generation === Hr ? this.report("kill_switch", {
                generation: t.generation
              }) : t.incompatible !== void 0 ? this.refusal(t.generation, t.incompatible) : this.report("verified", {
                generation: t.generation
              });
              break;
            case "staged":
              this.report("staged", {
                generation: t.generation,
                reason: Adt(t)
              });
              break;
            case "floor":
              this.report("kill_switch", {
                generation: Hr,
                previousModuleVersion: t.previous?.slice(0, 12) ?? "none"
              });
              break;
            case "refused":
              this.refusal(t.generation, t);
              break;
            case "unavailable":
              this.report("unavailable", {
                generation: t.generation,
                reason: t.code,
                logLine: t.reason
              });
              break;
          }
          return t;
        }
        refusal(e, {
          check: t,
          reason: n
        }) {
          this.report(zf.has(t) ? "not_applicable" : "refused", {
            generation: e,
            reason: t,
            logLine: n
          }, t === "behind");
        }
        applied(e, {
          generation: t,
          publishedAt: n
        }, r) {
          const s = n === void 0 ? Number.NaN : Date.parse(n);
          this.measure === void 0 || r === void 0 || r === t || Number.isNaN(s) || this.measure({
            kind: e,
            channel: this.channel,
            ...this.layout.moduleOf(t),
            delayMs: Math.max(0, this.now() - s)
          });
        }
      }, Jf = /\b[a-z][a-z0-9+.-]*:\/\/\S*/gi, gL = /\bHTTP (\d{3})\b/, fL = /under [\d.]+ KiB\/s/, _L = String.raw`(?:[A-Za-z]:[\\/]|[\\/]|~[\\/])`, vL = new RegExp(String.raw`(['"])${_L}[^'"]*\1`, "g"), TL = new RegExp(String.raw`(?<=^|[\s(=,])${_L}[^\s'"]*`, "g"), awe = 500, kL = new Set(["network", "timeout", "suspended"]), owe = class {
        constructor(e, t, n) {
          this.rootDir = e, this.warn = n, this.text = `${Ih(t)}
`;
        }
        record() {
          const e = Idt.join(this.rootDir, X$),
            t = `${e}.${process.pid}.${Date.now().toString(36)}`;
          try {
            if (rm.existsSync(e) && rm.readFileSync(e, "utf8") === this.text) return;
            rm.mkdirSync(this.rootDir, {
              recursive: !0
            }), rm.writeFileSync(t, this.text), rm.renameSync(t, e), this.problem = void 0;
          } catch (n) {
            try {
              rm.rmSync(t, {
                force: !0
              });
            } catch {}
            const r = Ie(n);
            this.problem !== r && (this.problem = r, this.warn(`channel not recorded in ${e}: ${r}; extension hosts tag their metrics with an unknown channel`));
          }
        }
      };
    }
  });
import * as Gdt from "crypto";
import * as It from "fs";
import * as Xt from "path";
import { fileURLToPath as Vdt } from "url";
function $dt(e) {
  return e === void 0 ? {
    kind: "absent"
  } : {
    kind: "bytes",
    bytes: e
  };
}
function jdt() {
  return Gdt.randomBytes(16).toString("hex");
}
async function Hdt(e, t) {
  const n = await It.promises.open(e, "w");
  try {
    await n.writeFile(t), await n.sync();
  } catch (r) {
    throw await n.close().catch(() => {}), r;
  }
  await n.close();
}
function qdt({
  salt: e,
  cohortId: t
}) {
  return parseInt(Xd(`${e}
${t}`).slice(0, 8), 16) / 2 ** 32 * 100;
}
function SL(e) {
  return {
    generation: void 0,
    publication: e,
    hosts: [],
    selection: {
      running: void 0,
      lastServed: void 0
    },
    install: {
      kind: "absent",
      installedAt: void 0
    }
  };
}
function Kdt(e, t) {
  const n = [];
  for (const [r, s] of Object.entries(t.files)) {
    const i = It.lstatSync(Xt.join(e, r));
    if (!i.isFile()) throw new tn(`${r}: is not a regular file`, "files");
    if (i.size !== s.bytes) throw new tn(`${r}: ${i.size} bytes on disk, manifest says ${s.bytes}`, "files");
    n.push(`${r}
${i.size}
${i.mode}
${i.mtimeMs}
${i.ctimeMs}
${i.ino}
`);
  }
  return n.join("");
}
function lwe(e, t) {
  for (const [n, r] of Object.entries(t.files)) aj(n, r, It.readFileSync(Xt.join(e, n)));
}
function dwe(e, t, n) {
  for (const r of t) Zqe(e, r, n);
}
function zdt(e, t, {
  lastServed: n,
  running: r
}, s) {
  if (dwe(e, t, n), r === void 0 || r.generation === e.generation) return;
  const i = Xqe({
    candidate: iy(e),
    candidateInstalledAt: s,
    running: r
  });
  if (i !== void 0) throw new tn(i, "behind");
}
function yL(e, t, n) {
  try {
    dwe(e, t, n);
    return;
  } catch (r) {
    return r instanceof tn ? {
      check: r.check,
      reason: `${r.check}: ${r.message}`
    } : {
      check: "verify",
      reason: Ie(r)
    };
  }
}