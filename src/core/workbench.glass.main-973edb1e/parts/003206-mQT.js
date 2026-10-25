function mQT(t) {
  switch (t) {
    case "local":
      return "local";
    case "cloud":
      return "cloud";
    case "worktree":
      return "worktree";
    case "remote-ssh":
      return "remote-ssh";
    default:
      {
        const e = t;
        return "unknown";
      }
  }
}
function fQT(t, e) {
  switch (Q2n(t)) {
    case "connect_not_found":
      if (e.sourceKind === "cloud") return D("glass.agentMigrationService.failed.cloudDataUnavailable", "This agent couldn't be moved because some cloud agent data was unavailable. Reload the window and try again.");
      break;
    case "missing_blob":
      return D("glass.agentMigrationService.failed.missingBlob", "Some of this agent's chat history is missing from this computer, so it couldn't be moved. Keep using it here, or start a new agent to continue somewhere else.");
  }
  return t instanceof Ts ? gQT(t) : t.message;
}
function kQ_(t) {
  const e = t.rawMessage.trim();
  return e === "" || e === TQ_;
}
function wQ_(t) {
  const e = t.findDetails(Mb).at(0)?.details?.detail.trim();
  return e || void 0;
}
function gQT(t) {
  const e = wQ_(t);
  if (e !== void 0) return e;
  if (t.code === tr.Unavailable && Vaf(t)) return D("glass.agentMigrationService.failed.serverUnavailable", "Cursor's servers were temporarily unavailable ({0}). Try again in a moment.", t.rawMessage);
  if (!kQ_(t)) return t.message;
  const n = tr[t.code];
  return D("glass.agentMigrationService.failed.requestFailed", "The request failed ({0})", n === void 0 ? String(t.code) : n.replace(/(?<=[a-z])(?=[A-Z])/g, " ").toLowerCase());
}
function vQT(t) {
  if (t instanceof Ts && kQ_(t)) {
    const e = wQ_(t);
    if (e !== void 0) return new Ts(e, t.code).message;
  }
  return t.message;
}
function _QT(t, e, n) {
  return n !== void 0 && EQ_.has(n) && t instanceof Ts && (t.code === tr.Unavailable || t.code === tr.DeadlineExceeded) && e.message === void 0 && e.planBuild === void 0;
}
function bQT(t, e, n) {
  const i = {
    sourceAgentId: e.sourceAgentId,
    sourceKind: e.sourceKind,
    targetKind: e.targetKind,
    targetEnvironmentType: e.targetEnvironment.type,
    entrypoint: e.entrypoint ?? "pipeline",
    hasMessage: e.message !== void 0,
    hasPlanBuild: e.planBuild !== void 0,
    failureCategory: Q2n(t)
  };
  return n !== void 0 && (i.migrationStage = n.stage), t instanceof Ts ? (i.errorName = t.name, i.errorMessage = t.message, i.connectCode = tr[t.code] ?? t.code, i.connectRawMessage = t.rawMessage, i) : t instanceof Error ? (i.errorName = t.name, i.errorMessage = t.message, i) : (t !== void 0 && (i.errorType = typeof t, i.errorMessage = String(t)), i);
}
function CQ_(t) {
  t.error(D("glass.agentMigrationService.noCloudTargetForPlanBuild", "No cloud destination is available for this chat. If your team uses self-hosted worker pools, make sure a pool is registered for this repository."));
}