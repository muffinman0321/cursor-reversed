const e = t.browserBridgeExpression ?? "window.cursorBrowser",
    n = t.isInjectedUiEventSource ?? "() => false",
    i = t.isTrustedEventSource ?? "(event) => event.isTrusted",
    r = t.ownsCursorStyle === !1 ? "" : "* { cursor: crosshair !important; }",
    s = t.commandSubscriptionSource ?? t__;