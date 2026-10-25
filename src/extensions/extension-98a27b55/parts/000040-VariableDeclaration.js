const ar = I(process.platform),
      tr = "win32" === process.platform,
      sr = "image/png",
      or = "image/webp",
      rr = [80, 60, 40, 20, 0],
      ir = 4,
      mr = .5,
      lr = 4096,
      cr = tr ? {
        method: 2
      } : {};
    let dr, ur;
    async function pr(e) {
      const n = [".", "../../node_modules/@jsquash/webp/codec/enc", "../../../node_modules/@jsquash/webp/codec/enc", "../../../../node_modules/@jsquash/webp/codec/enc"];
      let a;
      for (const t of n) try {
        return await (0, T.readFile)(_.join(__dirname, t, e));
      } catch (e) {
        a = e;
      }
      throw a;
    }
    async function Tr(e) {
      return "simd" === e ? nr(Qo, void 0, {
        wasmBinary: await pr("webp_enc_simd.wasm")
      }) : nr(Zo, void 0, {
        wasmBinary: await pr("webp_enc.wasm")
      });
    }
    function _r(e, n, a, t) {
      const s = e.encode(n, a.width, a.height, t);
      if (null === s) throw new Error("Failed to encode computer-use screenshot as WebP");
      return Buffer.from(s);
    }
    async function gr(e, n) {
      if (e.mimeType !== sr) throw new Error(`Computer-use ${n} must be ${sr}, received ${e.mimeType}`);
      const a = await Wo(),
        t = await a.read(Buffer.from(e.data, "base64"));
      return {
        data: t.bitmap.data,
        width: t.bitmap.width,
        height: t.bitmap.height
      };
    }
    function kr(e, n) {
      return function (e, n) {
        const {
          width: a,
          height: t
        } = n;
        if (a < 2 || t < 1) return 0;
        let s = 0,
          o = 0;
        for (let n = 0; n < t; n += ir) {
          let t = n * a * 4;
          for (let n = 1; n < a; n++) {
            const n = t + 4;
            o++, e[n] === e[t] && e[n + 1] === e[t + 1] && e[n + 2] === e[t + 2] && s++, t = n;
          }
        }
        return s / o;
      }(e, n) >= mr;
    }
    function fr(e, n) {
      return !!kr(e, n) && (!tr || !function (e, n, a) {
        const {
          width: t,
          height: s
        } = n;
        if (t < 1 || s < 1 || a < 0 || a >= 1 << 24) return !1;
        let o = 1;
        for (; 1 << o < 2 * (a + 1);) o++;
        const r = 1 << o,
          i = r - 1,
          m = 32 - o,
          l = new Uint32Array(r);
        let c = 0;
        for (let n = 0; n < s; n += ir) {
          let s = n * t * 4;
          for (let n = 0; n < t; n++, s += 4) {
            const n = 1 + (e[s] << 16 | e[s + 1] << 8 | e[s + 2]);
            let t = Math.imul(n, 2654435761) >>> m;
            for (; 0 !== l[t] && l[t] !== n;) t = t + 1 & i;
            if (0 === l[t] && (l[t] = n, c++, c > a)) return !0;
          }
        }
        return !1;
      }(e, n, lr));
    }
    async function hr(e, n, a) {
      const t = await function () {
        if (void 0 === dr) {
          const e = tr ? Tr("simd").catch(() => Tr("scalar")) : Tr("scalar");
          e.catch(() => {
            dr === e && (dr = void 0);
          }), dr = e;
        }
        return dr;
      }();
      if (fr(e, n)) {
        const a = _r(t, e, n, {
          ...er,
          lossless: 1,
          exact: 1
        });
        if (a.length <= Jo) return {
          data: a.toString("base64"),
          mimeType: or
        };
      }
      for (const a of rr) {
        const s = _r(t, e, n, {
          ...er,
          ...cr,
          quality: a,
          lossless: 0
        });
        if (s.length <= Jo) return {
          data: s.toString("base64"),
          mimeType: or
        };
      }
      throw new Error(`Computer-use ${a} cannot fit within ${Jo} bytes as a ${n.width}×${n.height} WebP`);
    }
    async function vr(e) {
      const n = await gr(e, "zoom image");
      if (a = n.width, t = n.height, !(Number.isInteger(a) && Number.isInteger(t) && a >= C && t >= C && Math.max(a, t) <= b && D(a, t) <= w)) throw new Error(`Computer-use zoom image must fit 1280px on its long edge and the vision budget, received ${n.width}×${n.height}`);
      var a, t;
      return hr(n.data, n, "zoom image");
    }
    const yr = /^( *)\[(\d+)\] (AX\w+)(.*)$/,
      Er = /(\w+)="((?:[^"\\]|\\.)*)"/g,
      Sr = /[\u200E\u200F\u202A-\u202E\u2066-\u2069]/g,
      Nr = /^(?:showdefaultui|showalternateui|scroll.*)$/;
    const Ir = new Set(["AXApplication", "AXWindow", "AXGroup", "AXScrollArea", "AXSplitGroup", "AXSplitter", "AXToolbar", "AXLayoutArea", "AXList", "AXOutline", "AXTable", "AXUnknown"]),
      Rr = 240;
    function wr(e) {
      return e.filter(e => e.flags.includes("settable") || e.actions.length > 0 || Object.keys(e.attributes).length > 0 && !Ir.has(e.role)).slice(0, Rr);
    }
    const br = e => e.length > 12 ? [...e.slice(0, 12), `... ${e.length - 12} more`] : e,
      Cr = e => [e.role, e.attributes.name, e.attributes.description, e.attributes.placeholder].map(e => e ?? "").join("\0"),
      Or = e => e.line.replace(/^\[\d+\] /, "");
    function Mr(e) {
      const n = new Map();
      for (const a of e) n.set(Cr(a), [...(n.get(Cr(a)) ?? []), a]);
      return n;
    }
    function Pr(e, n) {
      const a = [];
      for (const t of new Set([...Object.keys(e.attributes), ...Object.keys(n.attributes)])) e.attributes[t] !== n.attributes[t] && a.push(`${t} ${JSON.stringify(e.attributes[t] ?? "")} -> ${JSON.stringify(n.attributes[t] ?? "")}`);
      for (const t of n.flags) e.flags.includes(t) || a.push(`+${t}`);
      for (const t of e.flags) n.flags.includes(t) || a.push(`-${t}`);
      return `[${n.id}] ${n.role} ${a.join(" ")}`;
    }
    function Ar({
      before: e,
      after: n
    }) {
      const a = Mr(e),
        t = Mr(n),
        s = [],
        o = [],
        r = [];
      for (const [e, n] of t) {
        const t = a.get(e) ?? [];
        if (1 === t.length && 1 === n.length) {
          Or(t[0]) !== Or(n[0]) && s.push(Pr(t[0], n[0]));
          continue;
        }
        const r = new Set(t.map(Or));
        o.push(...n.filter(e => !r.has(Or(e))).map(e => e.line));
      }
      for (const [e, n] of a) {
        const a = t.get(e) ?? [];
        if (1 === n.length && 1 === a.length) continue;
        const s = new Set(a.map(Or));
        r.push(...n.filter(e => !s.has(Or(e))).map(e => e.line));
      }
      return {
        value_changes: br(s),
        added: br(o),
        removed: br(r)
      };
    }
    const Dr = e => 0 === e.value_changes.length && 0 === e.added.length && 0 === e.removed.length;
    function xr(e) {
      const n = /["\u201C\u201D]([^"\u201C\u201D]+)["\u201C\u201D]|'([^']+)'/.exec(e);
      return null === n ? void 0 : n[1] ?? n[2];
    }
    const Ur = e => e.length > 60 ? `${e.slice(0, 59)}…` : e,
      Fr = e => e.map(e => e.replace(/\[\d+\] /g, ""));
    function Lr(e) {
      const n = e.attributes.name ?? e.attributes.description ?? e.attributes.placeholder,
        a = e.attributes.value,
        t = [e.role];
      return void 0 !== n && n.length > 0 && t.push(JSON.stringify(Ur(n))), void 0 !== a && a !== n && a.length > 0 && a.length <= 40 && t.push(`value=${JSON.stringify(a)}`), t.push(...e.flags.filter(e => "selected" === e || "disabled" === e || "settable" === e)), t.join(" ");
    }
    const Br = 40,
      Gr = {
        AXWindow: "window",
        AXSheet: "sheet open",
        AXDialog: "dialog open",
        AXMenu: "menu open",
        AXPopover: "popover open",
        AXMenuBarItem: ""
      },
      qr = new Set(["AXToolbar", "AXOutline", "AXList", "AXTable", "AXGroup", "AXScrollArea", "AXSheet", "AXMenu", "AXTabGroup", "AXSplitGroup"]);
    function jr({
      before: e,
      after: n
    }) {
      const a = new Set(e.map(Lr)),
        t = new Set(n.map(Lr));
      return {
        value_changes: Fr(Ar({
          before: e,
          after: n
        }).value_changes),
        added: br([...t].filter(e => !a.has(e))),
        removed: br([...a].filter(e => !t.has(e)))
      };
    }
    const $r = .35,
      Yr = .5,
      Vr = .7,
      Jr = .7,
      Kr = .6,
      Wr = 8,
      Hr = 600,
      zr = 1500,
      Zr = ["Return", "Escape", "Tab", "Delete", "Down", "Up"],
      Xr = e => Zr.includes(e),
      Qr = e => e.toFixed(2),
      ei = (e, n = e.label) => e.probabilities[n] ?? 0;
    function ni({
      answers: e,
      candidates: n,
      goal: a
    }) {
      const t = e.kind.label,
        s = ei(e.kind);
      if ("none" === t) return {
        ok: !1,
        reason: "low confidence",
        detail: `kind=none p=${Qr(s)} goal_reached=${Qr(e.goalReached)} unreachable=${Qr(e.unreachable)}`
      };
      if ("key" === t) {
        const n = e.key.label,
          a = Math.min(s, ei(e.key));
        return Xr(n) && a >= Yr ? {
          ok: !0,
          act: "key",
          key: n,
          p: a
        } : {
          ok: !1,
          reason: "low confidence",
          detail: `kind=key p_kind=${Qr(s)} key=${n} p_key=${Qr(ei(e.key))}`
        };
      }
      const o = e.item.label,
        r = n.find(e => String(e.id) === o);
      if (e.present < $r || void 0 === r) return {
        ok: !1,
        reason: "target not present",
        detail: `present=${Qr(e.present)} kind=${t} item=[${o}]`
      };
      const i = Math.min(s, ei(e.item));
      return i < Yr ? {
        ok: !1,
        reason: "low confidence",
        detail: `kind=${t} p_kind=${Qr(s)} item=[${o}] p_item=${Qr(ei(e.item))}`
      } : "type" !== t && "set_value" !== t || void 0 !== xr(a) ? {
        ok: !0,
        act: "element",
        kind: t,
        item: r,
        p: i,
        present: e.present
      } : {
        ok: !1,
        reason: "no quoted text",
        detail: `kind=${t} needs the text to enter in quotes in the goal`
      };
    }
    const ai = e => (e instanceof Error ? e.message : String(e)).split("\n")[0].slice(0, 200);
    async function ti(e) {
      const n = await e("computer_use_app_state", {});
      if (n.isError) throw new Error(n.message.split("\n")[0]);
      const a = function (e) {
        const n = [];
        for (const a of e.split("\n")) {
          const e = yr.exec(a);
          if (null === e) continue;
          const [, t, s, o, r] = e,
            i = {};
          for (const e of r.matchAll(Er)) i[e[1]] = e[2].replace(/\\(.)/g, "$1").replace(Sr, "");
          const m = r.replace(Er, " ").replace(/\(\+\d+ descendants omitted\)/, " "),
            l = [],
            c = [];
          for (const e of m.split(/\s+/).filter(e => e.length > 0)) e.startsWith("actions=") ? l.push(...e.slice(8).split(",").filter(e => !Nr.test(e))) : c.push(e);
          n.push({
            id: Number(s),
            role: o,
            depth: t.length,
            attributes: i,
            flags: c,
            actions: l,
            line: a.trim().replace(Sr, "")
          });
        }
        return n;
      }(n.message);
      return {
        text: n.message,
        snapshotId: n.structuredContent?.snapshotID,
        lines: a,
        candidates: wr(a)
      };
    }
    function si({
      decision: e,
      goal: n,
      snapshotId: a
    }) {
      if ("key" === e.act) return {
        name: "computer_use_press_key",
        args: {
          key: e.key
        },
        label: `key ${e.key}`
      };
      const t = {
          element_id: e.item.id,
          snapshot_id: a
        },
        s = xr(n) ?? "",
        o = `${e.kind} [${e.item.id}]`;
      switch (e.kind) {
        case "press":
          return {
            name: "computer_use_click",
            args: t,
            label: o
          };
        case "set_value":
          return {
            name: "computer_use_set_value",
            args: {
              ...t,
              value: s
            },
            label: `${o} ${JSON.stringify(s)}`
          };
        case "type":
          return {
            name: "computer_use_typing",
            args: {
              ...t,
              value: s
            },
            label: `${o} ${JSON.stringify(s)}`
          };
        case "scroll":
          return {
            name: "computer_use_scroll",
            args: t,
            label: o
          };
        default:
          return {
            name: "computer_use_perform_secondary_action",
            args: {
              ...t,
              action: e.kind.slice(11)
            },
            label: o
          };
      }
    }
    async function oi({
      decider: e,
      call: n,
      request: a,
      attempt: t,
      tree: s,
      options: o
    }) {
      let r = s;
      const i = [];
      let m;
      const l = [];
      let c = 0,
        d = 0,
        u = 0,
        p = 0;
      const T = e => ({
        ok: void 0 === e,
        ...e,
        actions: i.length,
        calls: c,
        ms: d,
        p,
        trace: l,
        tree: r
      });
      for (let s = 1;; s += 1) {
        if (0 === r.candidates.length || void 0 === r.snapshotId) return T({
          reason: "target not present",
          at: s
        });
        const _ = Date.now();
        let g;
        c += 1;
        try {
          g = await e.decide({
            attemptId: t.id,
            stepIndex: t.step,
            iteration: s,
            goal: a.step,
            ...(void 0 === a.expect ? {} : {
              expect: a.expect
            }),
            candidates: r.candidates,
            actions: [...i],
            ...(void 0 === m ? {} : {
              changedSinceLastAction: m
            })
          });
        } catch (e) {
          return d += Date.now() - _, l.push(`${s}. decision failed: ${ai(e)}`), T({
            reason: `decision failed (${ai(e)})`,
            at: s
          });
        }
        d += Date.now() - _, void 0 !== g.lastLanded && l.length > 0 && (l[l.length - 1] += ` landed=${Qr(g.lastLanded)}`), p = g.goalReached;
        const k = `goal_reached=${Qr(p)} unreachable=${Qr(g.unreachable)}${void 0 === g.expect ? "" : ` expect=${Qr(g.expect)}`}`;
        if (p >= Vr && (void 0 === g.expect || g.expect >= Kr)) return l.push(`${s}. reached ${k}`), T();
        if (g.unreachable >= Jr) return l.push(`${s}. unreachable ${k}`), T({
          reason: `concluded unreachable (p=${Qr(g.unreachable)})`,
          at: s
        });
        if (i.length >= o.maxSteps) return l.push(`${s}. max steps ${k}`), T({
          reason: "max steps",
          at: s
        });
        const f = ni({
          answers: g,
          candidates: r.candidates,
          goal: a.step
        });
        if (!f.ok) return l.push(`${s}. ${f.reason}: ${f.detail} ${k}`), T({
          reason: f.reason,
          at: s
        });
        const h = si({
            decision: f,
            goal: a.step,
            snapshotId: r.snapshotId
          }),
          v = "key" === f.act ? `${s}. ${h.label} p_kind=${Qr(ei(g.kind))} p_key=${Qr(ei(g.key, f.key))} ${k}` : `${s}. ${h.label} ${f.item.line} p_kind=${Qr(ei(g.kind))} p_item=${Qr(ei(g.item))} present=${Qr(f.present)} ${k}`,
          y = e => "key" === f.act ? {
            kind: "key",
            key: f.key,
            treeChanged: e
          } : {
            kind: f.kind,
            element: f.item,
            treeChanged: e
          };
        let E;
        try {
          E = await n(h.name, h.args);
        } catch (e) {
          return l.push(`${v} -> sidecar failed: ${ai(e)}`), T({
            reason: `sidecar failed (${ai(e)})`,
            at: s
          });
        }
        if (E.isError) return l.push(`${v} -> sidecar ${E.message.split("\n")[0]}`), T({
          reason: "action refused by the sidecar",
          at: s
        });
        const S = r;
        try {
          await o.wait(Hr), r = await ti(n), (r.text === S.text || 2 * r.candidates.length < S.candidates.length) && (await o.wait(zr), r = await ti(n));
        } catch (e) {
          return i.push(y(!1)), l.push(`${v} -> could not read the app state: ${ai(e)}`), T({
            reason: `could not read the app state (${ai(e)})`,
            at: s
          });
        }
        m = Ar({
          before: S.lines,
          after: r.lines
        });
        const N = !Dr(m);
        u = N ? 0 : u + 1, i.push(y(N));
        const I = N ? [...m.value_changes, ...m.added.map(e => `+ ${e}`), ...m.removed.map(e => `- ${e}`)].slice(0, 3).join("; ") : "no change";
        if (l.push(`${v} -> ${I}`), u >= 2) return T({
          reason: "no change after action",
          at: s
        });
      }
    }
    const ri = 15,
      ii = {
        value_changes: [],
        added: [],
        removed: []
      };
    function mi(e, n) {
      if ("not run" === e.status) return `${n + 1}. not run: ${e.step}`;
      const a = `${e.actions} action${1 === e.actions ? "" : "s"}, ${e.calls} decision${1 === e.calls ? "" : "s"}, ${e.ms} ms`;
      return "done" === e.status ? `${n + 1}. done (${a}, goal_reached=${Qr(e.goal_reached)}): ${e.step}` : `${n + 1}. failed: ${e.reason} (${a}): ${e.step}`;
    }
    function li({
      steps: e,
      index: n,
      acted: a
    }) {
      const t = n + 1,
        s = e.slice(t).map(e => e.step),
        o = 0 === s.length ? "" : ` Then call computer_attempt with the remaining steps: ${s.join("; ")}`;
      return a ? `Step ${t} acted but was not confirmed. Check now: if it already shows the result, step ${t} is done; otherwise do step ${t} yourself with the element tools.${o}` : `Step ${t} was not tried; nothing changed. Do step ${t} yourself with the element tools.${o}`;
    }
    function ci({
      summary: e,
      trace: n
    }) {
      const a = e.steps.filter(e => "done" === e.status).length,
        t = e.steps.findIndex(e => "failed" === e.status),
        s = e.steps[t],
        o = "failed" === s?.status ? `ERR attempt: ${a}/${e.steps.length} done, step ${t + 1} failed: ${s.reason}` : `OK attempt: ${a}/${e.steps.length} steps done`,
        r = [...e.changed.value_changes, ...e.changed.added.map(e => `+ ${e}`), ...e.changed.removed.map(e => `- ${e}`)],
        i = n.length - ri,
        m = i > 0 ? [`... ${i} earlier line${1 === i ? "" : "s"}`, ...n.slice(-ri)] : n;
      return [o, ...e.steps.map(mi), "changed:" + (0 === r.length ? " nothing" : ""), ...r.map(e => `  ${e}`), `now: ${e.presence.join("; ")}`, ...e.candidates.map(e => `  ${e}`), "trace:", ...m.map(e => `  ${e}`), ...(void 0 === e.snapshot_id ? [] : [`snapshot_id=${e.snapshot_id}`]), "failed" === s?.status ? li({
        steps: e.steps,
        index: t,
        acted: s.actions > 0
      }) : "To act by element_id, read computer_app_state first."].join("\n");
    }
    async function di({
      decider: e,
      call: n,
      args: a,
      wait: t = ua,
      attemptId: s = new Date().toISOString().replace(/[:.]/g, "-")
    }) {
      const o = e => ({
        step: e.step,
        ...(void 0 === e.expect ? {} : {
          expect: e.expect
        })
      });
      let r;
      try {
        r = await ti(n);
      } catch (e) {
        const n = {
          steps: a.steps.map((n, a) => 0 === a ? {
            ...o(n),
            status: "failed",
            reason: `could not read the app state (${ai(e)})`,
            actions: 0,
            calls: 0,
            ms: 0
          } : {
            ...o(n),
            status: "not run"
          }),
          changed: ii,
          candidates: [],
          presence: []
        };
        return {
          isError: !0,
          summary: n,
          text: ci({
            summary: n,
            trace: []
          })
        };
      }
      const i = {
        maxSteps: a.max_steps ?? Wr,
        wait: t
      };
      let m = r;
      const l = [],
        c = [];
      let d = !1;
      for (const [t, r] of a.steps.entries()) {
        if (d) {
          c.push({
            ...o(r),
            status: "not run"
          });
          continue;
        }
        const a = await oi({
          decider: e,
          call: n,
          request: r,
          attempt: {
            id: s,
            step: t + 1
          },
          tree: m,
          options: i
        });
        m = a.tree;
        const u = {
          actions: a.actions,
          calls: a.calls,
          ms: a.ms
        };
        c.push(a.ok ? {
          ...o(r),
          status: "done",
          ...u,
          goal_reached: a.p
        } : {
          ...o(r),
          status: "failed",
          reason: `${a.reason} at iteration ${a.at}`,
          ...u
        }), l.push(...a.trace.map(e => `${t + 1}.${e}`)), d = !a.ok;
      }
      const u = function (e) {
          const n = [];
          for (const a of e) {
            const e = Gr[a.role];
            if (e) {
              const t = a.attributes.name ?? a.attributes.description;
              n.push(t ? `${e}: ${JSON.stringify(Ur(t))}` : e);
            }
          }
          const a = new Set(wr(e).map(e => e.id)),
            t = new Map(),
            s = [];
          for (const n of e) {
            for (; s.length > 0 && s[s.length - 1].depth >= n.depth;) s.pop();
            if (a.has(n.id) && !Gr[n.role]) {
              const e = [...s].reverse().find(e => qr.has(e.role) && void 0 !== (e.attributes.name ?? e.attributes.description)),
                a = void 0 === e ? "" : `in ${e.role} ${JSON.stringify(Ur(e.attributes.name ?? e.attributes.description ?? ""))}: `,
                o = t.get(a) ?? [],
                r = Lr(n);
              o.includes(r) || o.push(r), t.set(a, o);
            }
            s.push(n);
          }
          const o = [...t].flatMap(([e, n]) => n.map(n => `${e}${n}`));
          return {
            candidates: o.length > Br ? [...o.slice(0, Br), `... ${o.length - Br} more`] : o,
            presence: [...new Set(n)]
          };
        }(m.lines),
        p = {
          steps: c,
          changed: jr({
            before: r.lines,
            after: m.lines
          }),
          candidates: u.candidates,
          presence: u.presence,
          ...(void 0 === m.snapshotId ? {} : {
            snapshot_id: m.snapshotId
          })
        };
      return {
        isError: d,
        summary: p,
        text: ci({
          summary: p,
          trace: l
        })
      };
    }
    const ui = "cursor-computer-use",
      pi = I(process.platform),
      Ti = `${pi.width}×${pi.height}`,
      _i = "darwin" === process.platform,
      gi = "win32" === process.platform,
      ki = Math.round(20),
      fi = "win32" === process.platform,
      hi = "win32" === process.platform,
      vi = "computer_batch",
      yi = "computer_attempt",
      Ei = "win32" === process.platform,
      Si = "win32" === process.platform,
      Ni = "win32" === process.platform,
      Ii = "win32" !== process.platform,
      Ri = "win32" !== process.platform,
      wi = "win32" === process.platform,
      bi = "win32" === process.platform ? 10 : 3,
      Ci = "win32" === process.platform,
      Oi = 'Press a key or chord on the Windows keyboard, e.g. "Return", "Escape", "Tab", "ctrl+l", "win+r". Join modifiers with "+" (ctrl, alt, shift, win; cmd, super and meta also mean win). A modifier alone taps that key: "alt" taps Alt (Office KeyTips and the classic menu bar; follow with the tab letter, "alt h", or a second call); "shift" and "ctrl" tap those keys. Key names: space, backspace, delete (forward), insert, left, right, up, down, home, end, pageup, pagedown, f1–f12, apps (context menu), printscreen, capslock, numlock, scrolllock, pause, volumeup, volumedown, volumemute, mediaplaypause, medianext, mediaprev, mediastop, or any single character. Separate independent presses with a space ("win r" taps Win, then r).',
      Mi = {
        retry: "call the same tool again, correcting any argument the message names; nothing was actuated",
        ask_user: "stop and tell the user what the message says; only the person at the machine can clear it",
        use_different_tool: "run the tool the reason names first (usually computer_screenshot), then repeat the action",
        stop: "end computer use for this turn; call no more input or control tools"
      };
    const Pi = `Screenshots use a fixed ${Ti} canvas. Coordinates are pixels in the most recent computer_screenshot image, with (0, 0) at the top-left; x grows rightward and y grows downward. Valid coordinates are x=0..${pi.width - 1} and y=0..${pi.height - 1}.` + (gi ? " When something is too small to read or to aim at, call computer_zoom on that region; with the zoom_id it returns, an action's x and y are pixels of that zoom image, whose size the zoom result quotes (an edge can reach 1280 pixels, so a zoom y may exceed the canvas height)." : "") + (Si ? `\n\n${["A refused call returns isError=true with structuredContent {code, message, escalation: {recommended, reason}}; act on escalation.recommended and read the reason for the next step.", `Escalations, with the codes that carry them by default — ${Sn.map(e => {
        const n = In.filter(n => wn[n] === e);
        return `${e} (${Mi[e]}): ${n.join(", ")}`;
      }).join("; ")}.`].join(" ")}` : ""),
      Ai = ["These tools control the local Windows desktop: they read the real screen and send real mouse and keyboard input. No permission has to be checked or granted first; begin with computer_screenshot.", "", "- Do not call Computer Use tools in parallel; they act on one machine and run one at a time.", "- Look before you click: screenshot before your first coordinate action, rely on the fresh screenshot every input action returns, and take another before retrying anything unexpected.", "- Windows cannot confirm an injected event was delivered: a changed screen is evidence something happened, not proof it was this action, and no visible change is not failure.", "- Anything under about 15 canvas pixels (a close X, a menu item, a checkbox, a taskbar icon) needs computer_zoom first; aim with its zoom_id, and never retry a missed click by nudging the coordinates.", "- App launches, page loads and dialogs outlast the screenshot an action returns. If little changed after a click or key meant to launch, navigate or open a dialog (a taskbar icon, a Start tile, Return in an address bar, a context-menu item such as Save As or Print), call computer_wait with 1000–3000 ms and read that screenshot before repeating the action or trying another route.", '- "win" is the Windows key: "win" opens Start, "win+r" opens Run, and ctrl+esc opens Start too; cmd, super and meta also mean the Windows key here, so "cmd+l" is Win+L and locks the workstation.', "- To read down a page, use one computer_scroll of 10–15 ticks (one wheel notch each) rather than several small scrolls.", "- Save As dialogs open with the file name selected: type the new name, then press alt+s.", "- Switch apps with the app's taskbar button (bottom of the canvas) or alt+tab; a script cannot bring a window to the front.", "- Escape closes most consent and notification overlays; if one survives two attempts, read or scroll the page behind it instead.", "- PowerPoint: review many slides with View → Slide Sorter rather than PageDown per slide; select an object and press Delete to remove it; to edit notes, click the notes pane, ctrl+a, then type."].join("\n"),
      Di = _i ? $o : Ai,
      xi = `Coordinates are pixels in the fixed ${Ti} screenshot canvas, origin (0, 0) at the top-left.`;
    function Ui(e) {
      return wi ? void 0 : e;
    }
    function Fi(e) {
      return (wi ? [e.lead, e.detail] : [e.lead, xi, e.detail, `Returns a screenshot taken after ${e.returns}.`]).filter(e => void 0 !== e && e.length > 0).join(" ");
    }
    const Li = wi ? {
      type: "integer"
    } : {
      type: "integer",
      minimum: 0
    };
    function Bi(e) {
      return wi ? {} : {
        minimum: 0,
        maximum: e
      };
    }
    const Gi = E.ai().int().min(0).max(pi.width - 1),
      qi = E.ai().int().min(0).max(pi.height - 1),
      ji = E.Ik({}),
      $i = {
        width: 1280,
        height: 1280
      },
      Yi = gi ? {
        x: Math.max(pi.width, $i.width) - 1,
        y: Math.max(pi.height, $i.height) - 1
      } : {
        x: pi.width - 1,
        y: pi.height - 1
      },
      Vi = gi ? E.ai().int().min(0) : Gi,
      Ji = gi ? E.ai().int().min(0) : qi,
      Ki = E.Ik({
        x: Vi,
        y: Ji
      });
    function Wi(e, n) {
      if (!gi) return;
      const a = void 0 !== e.zoom_id,
        t = a ? $i : pi,
        s = [];
      if ("x" in e) s.push([e, []]);else {
        void 0 !== e.from && s.push([e.from, ["from"]]), void 0 !== e.to && s.push([e.to, ["to"]]);
        for (const [n, a] of (e.path ?? []).entries()) s.push([a, ["path", n]]);
      }
      for (const [e, o] of s) for (const s of ["x", "y"]) {
        const r = ("x" === s ? t.width : t.height) - 1;
        e[s] > r && n.addIssue({
          code: Vo.eq.custom,
          path: [...o, s],
          message: a ? `${s} is ${e[s]}, but with zoom_id coordinates are pixels of that zoom image, which is at most ${$i.width}×${$i.height} (${s}=0..${r}). The computer_zoom result quotes its actual size.` : `${s} is ${e[s]}, but without zoom_id coordinates are pixels of the ${Ti} screenshot canvas (${s}=0..${r}). To aim in a zoom image, pass its zoom_id.`
        });
      }
    }
    const Hi = E.Ik({
        scope: E.eu("app"),
        pid: E.ai().int().positive(),
        target_id: E.Yj().min(1)
      }),
      zi = E.gM("scope", [E.Ik({
        scope: E.eu("screen")
      }), Hi]).optional(),
      Zi = E.Yj().min(1).optional(),
      Xi = E.Yj().min(1).optional(),
      Qi = E.ai().int().positive().optional(),
      em = gi ? E.Yj().min(1).max(64).optional() : E.L5().transform(() => {}),
      nm = E.Ik({
        x1: Gi,
        y1: qi,
        x2: Gi,
        y2: qi
      }).superRefine((e, n) => {
        (e.x2 <= e.x1 || e.y2 <= e.y1) && n.addIssue({
          code: Vo.eq.custom,
          path: [e.x2 <= e.x1 ? "x2" : "y2"],
          message: "(x1, y1) must be the top-left corner and (x2, y2) the bottom-right: x2 > x1 and y2 > y1."
        });
        const a = e.x2 - e.x1 + 1,
          t = e.y2 - e.y1 + 1;
        (function ({
          width: e,
          height: n
        }) {
          const a = M(e),
            t = M(n);
          return Math.max(a, t) <= b && D(a, t) <= w;
        })({
          width: a,
          height: t
        }) || n.addIssue({
          code: Vo.eq.custom,
          path: [a >= t ? "x2" : "y2"],
          message: `The region is ${a}×${t}; with ${ki}% padding it does not fit the 1280 px output edge and the 1568-patch budget at the screenshot's own resolution, so it would come back no sharper than the screenshot. The long edge may be up to ${P} canvas pixels at any aspect when the other edge is modest; zoom into a smaller area, or read the screenshot directly.`
        });
      });
    function am(e, n) {
      "app" === e.target?.scope && void 0 === e.coordinate_token && n.addIssue({
        code: Vo.eq.custom,
        path: ["coordinate_token"],
        message: "Required with an app target; pass the coordinate_token from the latest computer_screenshot of this app."
      });
    }
    function tm(e, n) {
      void 0 === e.element_id != (void 0 === e.snapshot_id) && n.addIssue({
        code: Vo.eq.custom,
        path: [void 0 === e.element_id ? "element_id" : "snapshot_id"],
        message: "element_id and snapshot_id go together; pass both from the same computer_app_state result, or neither."
      });
    }
    const sm = E.Ik({
        target: zi,
        x: Vi,
        y: Ji,
        button: E.k5(["left", "right", "middle"]).optional(),
        count: E.ai().int().min(1).max(3).optional(),
        coordinate_token: Zi,
        zoom_id: em
      }).superRefine(am).superRefine(Wi),
      om = E.Ik({
        target: zi,
        x: Vi,
        y: Ji,
        coordinate_token: Zi,
        zoom_id: em
      }).superRefine(am).superRefine(Wi),
      rm = E.Ik({
        target: zi,
        from: Ki,
        to: Ki,
        button: E.k5(["left", "right", "middle"]).optional(),
        coordinate_token: Zi,
        zoom_id: em
      }).superRefine(am).superRefine(Wi),
      im = E.Ik({
        target: zi,
        from: Ki.optional(),
        to: Ki.optional(),
        path: E.YO(Ki).min(2).max(64).optional(),
        button: E.k5(["left", "right", "middle"]).optional(),
        coordinate_token: Zi,
        zoom_id: em
      }).superRefine((e, n) => {
        const a = void 0 !== e.from || void 0 !== e.to;
        void 0 !== e.path && a ? n.addIssue({
          code: Vo.eq.custom,
          path: ["path"],
          message: "Pass either from and to, or path — not both."
        }) : void 0 !== e.path || void 0 !== e.from && void 0 !== e.to || n.addIssue({
          code: Vo.eq.custom,
          path: [void 0 === e.from ? "from" : "to"],
          message: "Required unless path is given: pass from and to, or a path of 2–64 points."
        });
      }).superRefine(am).superRefine(Wi),
      mm = Ei ? im : rm;
    function lm(e) {
      return void 0 !== e.path ? [...e.path] : [e.from, e.to];
    }
    function cm(e) {
      const n = {};
      return "button" in e && (n.button = e.button), "coordinate_token" in e && (n.coordinate_token = e.coordinate_token), n;
    }
    const dm = E.Ik({
        target: zi,
        text: E.Yj().min(1).max(4e3),
        element_id: Qi,
        snapshot_id: Xi,
        coordinate_token: Zi
      }).superRefine((e, n) => {
        tm(e, n), void 0 !== e.element_id && void 0 !== e.coordinate_token && n.addIssue({
          code: Vo.eq.custom,
          path: ["coordinate_token"],
          message: "Typing into an element by element_id takes no coordinate_token."
        });
      }),
      um = E.Ik({
        target: zi,
        key: E.Yj().min(1).max(100)
      }),
      pm = E.Ik({
        target: zi,
        x: Vi,
        y: Ji,
        direction: E.k5(["up", "down", "left", "right"]).optional(),
        amount: E.ai().int().min(1).max(20).optional(),
        coordinate_token: Zi,
        zoom_id: em
      }).superRefine(am).superRefine(Wi),
      Tm = E.Ik({
        ms: E.ai().int().min(0).max(3e4).optional()
      }),
      _m = {
        computer_click: "computer_use_click",
        computer_drag: "computer_use_drag",
        computer_key: "computer_use_press_key",
        computer_type: "computer_use_typing",
        computer_scroll: "computer_use_scroll",
        computer_move: "computer_use_mouse_move"
      },
      gm = ["computer_click", "computer_drag", "computer_key", "computer_type", "computer_scroll", "computer_move"],
      km = E.Ik({
        tool: E.k5(gm),
        args: E.g1(E.L5()),
        expect_change: E.zM().optional()
      }),
      fm = E.Ik({
        steps: E.YO(km).min(1).max(8),
        allow_destructive: E.zM().optional()
      }).superRefine((e, n) => {
        F(e.steps.map(e => _m[e.tool])) || n.addIssue({
          code: Vo.eq.custom,
          path: ["steps"],
          message: `${e.steps.length} steps; a batch may have at most 6 when any step is computer_click, computer_drag, computer_scroll or computer_move (8 when every step is computer_key or computer_type). Split it into several batches and look at the screen between them.`
        });
      }),
      hm = ["pid", "bundle_id", "app_path", "app_name"],
      vm = E.Ik({
        pid: E.ai().int().positive().optional(),
        bundle_id: E.Yj().min(1).optional(),
        app_path: E.Yj().min(1).optional(),
        app_name: E.Yj().min(1).optional()
      }).refine(e => 1 === hm.filter(n => void 0 !== e[n]).length, "Pass exactly one of pid, bundle_id, app_path, or app_name."),
      ym = E.Ik({
        target: Hi,
        element_id: Qi,
        snapshot_id: Xi
      }).superRefine(tm),
      Em = E.Ik({
        target: Hi,
        element_id: E.ai().int().positive(),
        snapshot_id: E.Yj().min(1)
      }),
      Sm = Em.extend({
        value: E.Yj()
      }),
      Nm = Em.extend({
        action: E.Yj().min(1).max(100)
      }),
      Im = gi ? " With zoom_id, a pixel of that zoom image instead (its size is quoted in the computer_zoom result; never more than 1280)." : "";
    function Rm(e) {
      return wi ? {} : {
        description: `${e} pixel coordinate in the ${Ti} screenshot canvas.` + Im
      };
    }
    const wm = {
        x: {
          type: "integer",
          ...Bi(Yi.x),
          ...Rm("X")
        },
        y: {
          type: "integer",
          ...Bi(Yi.y),
          ...Rm("Y")
        }
      },
      bm = {
        type: "object",
        properties: {
          x: {
            type: "integer",
            ...Bi(Yi.x)
          },
          y: {
            type: "integer",
            ...Bi(Yi.y)
          }
        },
        ...(wi ? {} : {
          required: ["x", "y"]
        })
      };