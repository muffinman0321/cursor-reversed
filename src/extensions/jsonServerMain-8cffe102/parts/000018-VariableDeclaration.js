var wm,
  dr,
  Du,
  fr,
  Lv,
  Dm = re(() => {
    "use strict";

    wm = Xe(Xp());
    ko();
    bm();
    dr = Xe(_m());
    Ur();
    Du = Xe(wt()), fr = (0, wm.createConnection)();
    console.log = fr.console.log.bind(fr.console);
    console.error = fr.console.error.bind(fr.console);
    process.on("unhandledRejection", e => {
      fr.console.error(ir("Unhandled exception", e));
    });
    Lv = {
      timer: {
        setImmediate(e, ...t) {
          let n = setImmediate(e, ...t);
          return {
            dispose: () => clearImmediate(n)
          };
        },
        setTimeout(e, t, ...n) {
          let r = setTimeout(e, t, ...n);
          return {
            dispose: () => clearTimeout(r)
          };
        }
      },
      file: Iv(),
      http: qv(),
      configureHttpRequests: dr.configure
    };
    ym(fr, Lv);
  });
var Sm = Xe(wt());
async function $v() {
  let e = [],
    t = process.env.VSCODE_L10N_BUNDLE_LOCATION;
  if (t) try {
    await Sm.config({
      uri: t
    }), e.push(`l10n: Configured to ${t.toString()}`);
  } catch (n) {
    e.push(`l10n: Problems loading ${t.toString()} : ${n}`);
  }
  await Promise.resolve().then(() => (Dm(), Fv)), e.forEach(console.log);
}
$v();