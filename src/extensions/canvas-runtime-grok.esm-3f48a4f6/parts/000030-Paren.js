function Paren({
  open: e = "(",
  close: n = ")",
  children: t
}) {
  const a = useGrokTheme(),
    r = isTall(t);
  return (0, import_jsx_runtime25.jsxs)("span", {
    style: {
      display: "inline-flex",
      alignItems: "stretch",
      verticalAlign: "middle",
      columnGap: r ? STACK_GAP_PX : 0
    },
    children: [(0, import_jsx_runtime25.jsx)(Delimiter, {
      char: e,
      tall: r,
      theme: a
    }), (0, import_jsx_runtime25.jsx)("span", {
      children: t
    }), (0, import_jsx_runtime25.jsx)(Delimiter, {
      char: n,
      tall: r,
      theme: a
    })]
  });
}
function Delimiter({
  char: e,
  tall: n,
  theme: t
}) {
  const a = STRETCHED_DELIMITERS[e];
  return n && void 0 !== a ? (0, import_jsx_runtime25.jsx)(StretchedStroke, {
    path: a,
    label: e,
    widthEm: STRETCHED_DELIMITER_WIDTH_EM,
    theme: t
  }) : (0, import_jsx_runtime25.jsx)("span", {
    style: {
      display: "inline-flex",
      alignItems: "center"
    },
    children: e
  });
}
var STRETCHED_DELIMITER_WIDTH_EM = .35;
function StretchedStroke({
  path: e,
  label: n,
  widthEm: t,
  theme: a
}) {
  return (0, import_jsx_runtime25.jsx)("span", {
    style: {
      position: "relative",
      alignSelf: "stretch",
      flex: "none",
      width: `${t}em`
    },
    children: (0, import_jsx_runtime25.jsx)("svg", {
      role: "img",
      "aria-label": n,
      viewBox: "0 0 10 100",
      preserveAspectRatio: "none",
      style: {
        position: "absolute",
        inset: 0,
        display: "block",
        width: "100%",
        height: "100%",
        overflow: "visible"
      },
      children: (0, import_jsx_runtime25.jsx)("path", {
        d: e,
        fill: "none",
        stroke: a.text.primary,
        strokeWidth: RULE_PX,
        strokeLinecap: "round",
        strokeLinejoin: "round",
        vectorEffect: "non-scaling-stroke"
      })
    })
  });
}
var ROOT_SIGN_PATH = "M0.5 62 L3 56 L5.8 99 L10 0.5",
  ROOT_SIGN_WIDTH_EM = .5;
function Sqrt({
  children: e
}) {
  const n = useGrokTheme(),
    t = isTall(e);
  return (0, import_jsx_runtime25.jsxs)("span", {
    style: {
      display: "inline-flex",
      alignItems: t ? "stretch" : "center",
      verticalAlign: "middle"
    },
    children: [t ? (0, import_jsx_runtime25.jsx)(StretchedStroke, {
      path: ROOT_SIGN_PATH,
      label: "√",
      widthEm: ROOT_SIGN_WIDTH_EM,
      theme: n
    }) : (0, import_jsx_runtime25.jsx)("span", {
      children: "√"
    }), (0, import_jsx_runtime25.jsxs)("span", {
      style: {
        display: "inline-flex",
        flexDirection: "column",
        gap: STACK_GAP_PX
      },
      children: [(0, import_jsx_runtime25.jsx)("span", {
        "aria-hidden": !0,
        style: ruleStyle(n)
      }), (0, import_jsx_runtime25.jsx)("span", {
        children: e
      })]
    })]
  });
}
function Sum({
  from: e,
  to: n,
  sign: t = "∑"
}) {
  return (0, import_jsx_runtime25.jsxs)("span", {
    style: {
      display: "inline-flex",
      flexDirection: "column",
      alignItems: "center",
      gap: STACK_GAP_PX,
      verticalAlign: "middle"
    },
    children: [void 0 === n ? null : (0, import_jsx_runtime25.jsx)("span", {
      style: scriptStyle,
      children: n
    }), (0, import_jsx_runtime25.jsx)("span", {
      children: t
    }), void 0 === e ? null : (0, import_jsx_runtime25.jsx)("span", {
      style: scriptStyle,
      children: e
    })]
  });
}