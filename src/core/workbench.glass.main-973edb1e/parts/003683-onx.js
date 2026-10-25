function onx(t) {
  return {
    streamSeqEntries: t.streamSeqs === void 0 ? void 0 : Object.entries(t.streamSeqs),
    versions: t.versions === void 0 ? void 0 : t.versions.map(e => [e.number, e]),
    suites: Von(t.suites ?? [], e => {
      const n = zWb(e);
      return n?.id === void 0 ? void 0 : [n.id, n];
    }),
    checks: Von(t.checks ?? [], e => Ww(e) ? e : void 0),
    threads: Von(t.threads ?? [], rnx),
    labelAssignments: Von(t.labelAssignments ?? [], XWb),
    reviewRequests: $eo(t.reviewRequests, Heo),
    reviewRequestEvents: $eo(t.reviewRequestEvents, ynx),
    timelineEvents: $eo(t.timelineEvents, QWb),
    assignees: $eo(t.assignees, Heo),
    reviews: Von(t.reviews ?? [], ZWb),
    author: wH(t.author),
    mergedBy: wH(t.mergedBy),
    mergeWhenReady: YWb(t.mergeWhenReady)
  };
}
function anx(t) {
  return inx.every(e => !Object.hasOwn(t, e));
}
function lnx(t) {
  return {
    portingStatus: t.portingStatus,
    portedToVersionId: t.portedToVersionId,
    portedPath: t.portedPath,
    portedStartLine: t.portedStartLine,
    portedEndLine: t.portedEndLine
  };
}
function KWb(t) {
  const e = WWb(t.portingStatus);
  if (e !== void 0) return {
    portingStatus: e,
    portedToVersionId: gd(t.portedToVersionId),
    portedPath: e === "PORTED" ? gd(t.portedPath) : void 0,
    portedStartLine: e === "PORTED" ? zon(t.portedStartLine) : void 0,
    portedEndLine: e === "PORTED" ? zon(t.portedEndLine) : void 0
  };
}
function YWb(t) {
  if (!Ww(t)) return;
  const e = gd(t.status),
    n = wH(t.enabledBy),
    i = gd(t.trunkBranch);
  if (!(e !== "enabled" && e !== "disabled" && e !== "completed" || i === void 0)) return {
    status: e,
    enabledBy: n,
    trunkBranch: i
  };
}
function cnx(t, e) {
  return t?.status === e?.status && t?.enabledBy?.id === e?.enabledBy?.id && t?.enabledBy?.kind === e?.enabledBy?.kind && t?.enabledBy?.displayName === e?.enabledBy?.displayName && t?.enabledBy?.avatarUrl === e?.enabledBy?.avatarUrl && t?.trunkBranch === e?.trunkBranch;
}
var unx = {
  mergeable: !0,
  blocked: !0,
  stale: !0
};
function dnx(t) {
  return typeof t == "string" && Object.hasOwn(unx, t);
}
function hnx(t) {
  const e = t.verdict,
    n = gd(t.headSha),
    i = gd(t.evaluatedAt);
  if (!dnx(e) || n === void 0 || n === "" || i === void 0) return;
  const r = gd(t.baseSha);
  return r === void 0 || r === "" ? {
    verdict: e,
    headSha: n,
    evaluatedAt: i
  } : {
    verdict: e,
    headSha: n,
    baseSha: r,
    evaluatedAt: i
  };
}
function pnx(t, e) {
  return t?.verdict === e?.verdict && t?.headSha === e?.headSha && t?.baseSha === e?.baseSha && t?.evaluatedAt === e?.evaluatedAt;
}
function XWb(t) {
  if (!Ww(t)) return;
  const e = gd(t.labelId);
  if (e === void 0 || e === "") return;
  const n = wH(t.assignedBy);
  if (n === void 0) return;
  const i = Ww(t.label) ? t.label : void 0;
  return {
    id: gd(t.id),
    labelId: e,
    assignedBy: n,
    createdAt: gd(t.createdAt),
    label: i === void 0 ? void 0 : {
      id: gd(i.id),
      name: gd(i.name),
      color: gd(i.color),
      description: gd(i.description)
    }
  };
}
function mnx(t, e) {
  return t.id === e.id && t.labelId === e.labelId && qon(t.assignedBy, e.assignedBy) && t.createdAt === e.createdAt && t.label?.id === e.label?.id && t.label?.name === e.label?.name && t.label?.color === e.label?.color && t.label?.description === e.label?.description;
}
function gsu(t) {
  if (!Ww(t)) return;
  const e = gd(t.kind),
    n = gd(t.id);
  return (e === "user" || e === "group" || e === "service_account") && n !== void 0 && n !== "" ? {
    kind: e,
    id: n
  } : void 0;
}
function fnx(t) {
  if (!Ww(t)) return;
  const e = gd(t.id);
  if (!(e === void 0 || e === "")) return {
    id: e,
    displayName: gd(t.displayName) ?? "",
    avatarUrl: gd(t.avatarUrl) ?? ""
  };
}
function gnx(t, e) {
  return t?.id === e?.id && t?.displayName === e?.displayName && t?.avatarUrl === e?.avatarUrl;
}
function vnx(t) {
  if (!Ww(t)) return;
  const e = gd(t.id),
    n = gd(t.name);
  if (!(e === void 0 || e === "" || n === void 0)) return {
    id: e,
    name: n,
    organizationSlug: gd(t.organizationSlug) ?? "",
    groupSlug: gd(t.groupSlug) ?? ""
  };
}
function _nx(t, e) {
  return t?.id === e?.id && t?.name === e?.name && t?.organizationSlug === e?.organizationSlug && t?.groupSlug === e?.groupSlug;
}
function Heo(t) {
  if (!Ww(t)) return;
  const e = gd(t.id),
    n = gsu(t.target),
    i = gd(t.createdVia);
  if (e === void 0 || e === "" || n === void 0 || i === void 0) return;
  const r = wH(t.assignedUser),
    s = vnx(t.assignedGroup),
    o = fnx(t.assignedServiceAccount);
  return {
    id: e,
    target: n,
    ...(r === void 0 ? {} : {
      assignedUser: r
    }),
    ...(s === void 0 ? {} : {
      assignedGroup: s
    }),
    ...(o === void 0 ? {} : {
      assignedServiceAccount: o
    }),
    createdVia: i,
    createdBy: wH(t.createdBy),
    createdAt: gd(t.createdAt),
    updatedAt: gd(t.updatedAt)
  };
}
function vsu(t) {
  return t.id;
}
function bnx(t, e) {
  return t.id === e.id && t.target.kind === e.target.kind && t.target.id === e.target.id && qon(t.assignedUser, e.assignedUser) && _nx(t.assignedGroup, e.assignedGroup) && gnx(t.assignedServiceAccount, e.assignedServiceAccount) && t.createdVia === e.createdVia && qon(t.createdBy, e.createdBy) && t.createdAt === e.createdAt && t.updatedAt === e.updatedAt;
}
function ynx(t) {
  if (!Ww(t)) return;
  const e = gd(t.id),
    n = gd(t.action),
    i = gsu(t.target),
    r = gd(t.createdVia),
    s = gd(t.createdAt);
  if (!(e === void 0 || e === "" || n === void 0 || i === void 0 || r === void 0 || s === void 0 || s === "")) return {
    id: e,
    action: n,
    target: i,
    actor: wH(t.actor),
    createdVia: r,
    createdAt: s
  };
}
function QWb(t) {
  if (!Ww(t)) return;
  const e = gd(t.id),
    n = gd(t.eventType),
    i = gd(t.createdAt);
  if (!(e === void 0 || e === "" || n === void 0 || n === "" || i === void 0 || i === "")) return {
    id: e,
    eventType: n,
    actor: wH(t.actor),
    subjectUserId: gd(t.subjectUserId),
    subjectGroupId: gd(t.subjectGroupId),
    payload: Ww(t.payload) ? t.payload : void 0,
    createdAt: i
  };
}
function ZWb(t) {
  if (!Ww(t)) return;
  const e = gd(t.id),
    n = gd(t.versionId),
    i = wH(t.author),
    r = gd(t.verdict),
    s = gd(t.body),
    o = gd(t.createdAt),
    a = gd(t.submittedAt);
  if (e === void 0 || n === void 0 || i === void 0 || r === void 0 || s === void 0 || o === void 0 || a === void 0) return;
  const l = t.dismissal;
  let c;
  if (l !== void 0) {
    if (!Ww(l)) return;
    const u = gd(l.dismissedAt),
      d = wH(l.dismissedBy),
      h = gd(l.dismissalMessage);
    if (u === void 0 || d === void 0 || h === void 0) return;
    c = {
      dismissedAt: u,
      dismissedBy: d,
      dismissalMessage: h
    };
  }
  return {
    id: e,
    versionId: n,
    author: i,
    verdict: r,
    body: s,
    createdAt: o,
    submittedAt: a,
    dismissal: c
  };
}
function Snx(t, e) {
  const n = e.annotationsRevision;
  return n === void 0 || t?.annotationsRevision === void 0 || t.id !== e.id ? n : Math.max(t.annotationsRevision, n);
}
function JWb(t, e, n) {
  return [t?.actor.kind ?? "", t?.actor.id ?? "", t?.key ?? (t === void 0 ? n ?? "" : ""), e].join("\0");
}
function eGb(t) {
  return t.slice(t.lastIndexOf("\0") + 1);
}
function knx(t) {
  const e = t.currentCheckId;
  if (e === void 0) return;
  if (t.check?.id === e) return t.check;
  const n = t.currentCheck;
  return n?.id === e && n.key === t.check?.key ? n : "malformed";
}
function wnx(t) {
  return t.output?.title === void 0 && t.output?.summary === void 0 && t.output?.text === void 0 ? void 0 : {
    title: t.output?.title,
    summary: t.output?.summary,
    text: t.output?.text
  };
}