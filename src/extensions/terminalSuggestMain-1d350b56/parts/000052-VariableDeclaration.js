var ct = Fa(Qn);
async function ei(e, t) {
  return [...(await qa(e)), ...(await _a(e))];
}
async function _a(e) {
  let t = [];
  for (let n of [...ct.keys()]) try {
    let i = Ma(n);
    i ? t.push({
      label: {
        label: n,
        description: i.description
      },
      detail: i.args,
      documentation: new we.MarkdownString(i.documentation),
      kind: we.TerminalCompletionItemKind.Method
    }) : (console.warn(`Fish command "${n}" not found in cache.`), t.push({
      label: n,
      kind: we.TerminalCompletionItemKind.Method
    }));
  } catch {
    t.push({
      label: n,
      kind: we.TerminalCompletionItemKind.Method
    });
  }
  return t;
}
function Ma(e) {
  if (!ct) return;
  let t = ct.get(e);
  if (t) return t.shortDescription ? {
    description: t.shortDescription,
    args: t.args,
    documentation: t.description
  } : {
    description: t.description,
    args: t.args,
    documentation: t.description
  };
}
function Fa(e) {
  if (!e) return;
  let t = new Map();
  for (let [n, i] of Object.entries(e)) t.set(n, i);
  return t;
}
async function qa(e) {
  return be("fish", ["-ic", "alias"], /^alias (?<alias>[a-zA-Z0-9\.:-]+) (?<resolved>.+)$/, e);
}
var V = D(require("vscode"));
async function ti(e, t) {
  return [...(await Ua(e, t)), ...(await Ga(e, t))];
}
var za = new Map([[1, V.TerminalCompletionItemKind.Alias], [2, V.TerminalCompletionItemKind.Method], [4, V.TerminalCompletionItemKind.Method], [8, V.TerminalCompletionItemKind.Method], [16, V.TerminalCompletionItemKind.Method], [32, V.TerminalCompletionItemKind.Method], [64, V.TerminalCompletionItemKind.Method], [256, V.TerminalCompletionItemKind.Argument]]);
async function Ua(e, t) {
  let n = await ie('Get-Command -CommandType Alias | Select-Object Name, CommandType, Definition, DisplayName, ModuleName, @{Name="Version";Expression={$_.Version.ToString()}} | ConvertTo-Json', {
      ...e,
      maxBuffer: 104857600
    }),
    i;
  try {
    i = JSON.parse(n);
  } catch (o) {
    return console.error("Error parsing output:", o), [];
  }
  return i.map(o => {
    let a = o.Name !== o.DisplayName,
      s = [];
    o.Definition && s.push(o.Definition), o.ModuleName && o.Version && s.push(`${o.ModuleName} v${o.Version}`);
    let r;
    if (o.Definition) {
      let l = o.Definition.indexOf(" ");
      l === -1 && (l = o.Definition.length, r = o.Definition.substring(0, l));
    }
    return {
      label: o.Name,
      detail: s.join(`

`),
      kind: a ? V.TerminalCompletionItemKind.Alias : V.TerminalCompletionItemKind.Method,
      definitionCommand: r
    };
  });
}
async function Ga(e, t) {
  let n = await ie('Get-Command -All | Select-Object Name, CommandType, Definition, ModuleName, @{Name="Version";Expression={$_.Version.ToString()}} | ConvertTo-Json', {
      ...e,
      maxBuffer: 104857600
    }),
    i;
  try {
    i = JSON.parse(n);
  } catch (o) {
    return console.error("Error parsing pwsh output:", o), [];
  }
  return i.filter(o => o.CommandType !== 1).map(o => {
    let a = [];
    return o.Definition && a.push(o.Definition.trim()), o.ModuleName && o.Version && a.push(`${o.ModuleName} v${o.Version}`), {
      label: o.Name,
      detail: a.join(`

`),
      kind: za.get(o.CommandType)
    };
  });
}
var ve = D(require("vscode"));