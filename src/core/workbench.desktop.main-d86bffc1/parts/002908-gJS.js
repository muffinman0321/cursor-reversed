function gJS(e, t, n, i, r, s, o) {
  return `
		const __import = (x) => import(x);
		(${mJS})(
			JSON.parse(decodeURIComponent("${encodeURIComponent(JSON.stringify({
    style: e,
    options: t,
    renderOptions: n,
    rendererData: i,
    staticPreloadsData: r,
    isWorkspaceTrusted: s,
    nonce: o
  }))}"))
		)
//# sourceURL=notebookWebviewPreloads.js
`;
}
I();
var fJS = new Map([["theme-font-family", "vscode-font-family"], ["theme-font-weight", "vscode-font-weight"], ["theme-font-size", "vscode-font-size"], ["theme-code-font-family", "vscode-editor-font-family"], ["theme-code-font-weight", "vscode-editor-font-weight"], ["theme-code-font-size", "vscode-editor-font-size"], ["theme-scrollbar-background", "vscode-scrollbarSlider-background"], ["theme-scrollbar-hover-background", "vscode-scrollbarSlider-hoverBackground"], ["theme-scrollbar-active-background", "vscode-scrollbarSlider-activeBackground"], ["theme-quote-background", "vscode-textBlockQuote-background"], ["theme-quote-border", "vscode-textBlockQuote-border"], ["theme-code-foreground", "vscode-textPreformat-foreground"], ["theme-background", "vscode-editor-background"], ["theme-foreground", "vscode-editor-foreground"], ["theme-ui-foreground", "vscode-foreground"], ["theme-link", "vscode-textLink-foreground"], ["theme-link-active", "vscode-textLink-activeForeground"], ["theme-button-background", "vscode-button-background"], ["theme-button-hover-background", "vscode-button-hoverBackground"], ["theme-button-foreground", "vscode-button-foreground"], ["theme-button-secondary-background", "vscode-button-secondaryBackground"], ["theme-button-secondary-hover-background", "vscode-button-secondaryHoverBackground"], ["theme-button-secondary-foreground", "vscode-button-secondaryForeground"], ["theme-button-hover-foreground", "vscode-button-foreground"], ["theme-button-focus-foreground", "vscode-button-foreground"], ["theme-button-secondary-hover-foreground", "vscode-button-secondaryForeground"], ["theme-button-secondary-focus-foreground", "vscode-button-secondaryForeground"], ["theme-input-background", "vscode-input-background"], ["theme-input-foreground", "vscode-input-foreground"], ["theme-input-placeholder-foreground", "vscode-input-placeholderForeground"], ["theme-input-focus-border-color", "vscode-focusBorder"], ["theme-menu-background", "vscode-menu-background"], ["theme-menu-foreground", "vscode-menu-foreground"], ["theme-menu-hover-background", "vscode-menu-selectionBackground"], ["theme-menu-focus-background", "vscode-menu-selectionBackground"], ["theme-menu-hover-foreground", "vscode-menu-selectionForeground"], ["theme-menu-focus-foreground", "vscode-menu-selectionForeground"], ["theme-error-background", "vscode-inputValidation-errorBackground"], ["theme-error-foreground", "vscode-foreground"], ["theme-warning-background", "vscode-inputValidation-warningBackground"], ["theme-warning-foreground", "vscode-foreground"], ["theme-info-background", "vscode-inputValidation-infoBackground"], ["theme-info-foreground", "vscode-foreground"], ["theme-notebook-output-background", "vscode-notebook-outputContainerBackgroundColor"], ["theme-notebook-output-border", "vscode-notebook-outputContainerBorderColor"], ["theme-notebook-cell-selected-background", "vscode-notebook-selectedCellBackground"], ["theme-notebook-symbol-highlight-background", "vscode-notebook-symbolHighlightBackground"], ["theme-notebook-diff-removed-background", "vscode-diffEditor-removedTextBackground"], ["theme-notebook-diff-inserted-background", "vscode-diffEditor-insertedTextBackground"]]),
  vJS = {
    "theme-input-border-width": "1px",
    "theme-button-primary-hover-shadow": "none",
    "theme-button-secondary-hover-shadow": "none",
    "theme-input-border-color": "transparent"
  },
  _JS = e => {
    const t = {
      ...e,
      ...vJS
    };
    for (const [n, i] of fJS) t[n] = e[i];
    return t;
  };
dd(), zw(), I(), jy(), hi(), Qt();
var zTm = "vscode-cdn.net",
  KTm = `vscode-resource.${zTm}`,
  AYn = `'self' https://*.${zTm}`;
function ZSa(e, t) {
  return e.scheme === ft.http || e.scheme === ft.https ? e : (t && t.authority && t.isRemote && e.scheme === ft.file && (e = Ae.from({
    scheme: ft.vscodeRemote,
    authority: t.authority,
    path: e.path
  })), Ae.from({
    scheme: ft.https,
    authority: `${e.scheme}+${bJS(e.authority)}.${KTm}`,
    path: e.path,
    fragment: e.fragment,
    query: e.query
  }));
}
function bJS(e) {
  return e.replace(/./g, t => {
    const n = t.charCodeAt(0);
    return n >= Cn.a && n <= Cn.z || n >= Cn.A && n <= Cn.Z || n >= Cn.Digit0 && n <= Cn.Digit9 ? t : "-" + n.toString(16).padStart(4, "0");
  });
}
function yJS(e) {
  return e.replace(/-([0-9a-f]{4})/g, (t, n) => String.fromCharCode(parseInt(n, 16)));
}
Gc(), jr(), Tu();