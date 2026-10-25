var pe = class pe {
  constructor(e, t, i, r, o, s, a) {
    this._commandResolver = e;
    this._resourceGroupType = t;
    this._resourceUri = i;
    this._type = r;
    this._useIcons = o;
    this._renameResourceUri = s;
    this._repositoryKind = a;
  }
  static getStatusLetter(e) {
    switch (e) {
      case m.INDEX_MODIFIED:
      case m.MODIFIED:
        return "M";
      case m.INDEX_ADDED:
      case m.INTENT_TO_ADD:
        return "A";
      case m.INDEX_DELETED:
      case m.DELETED:
        return "D";
      case m.INDEX_RENAMED:
      case m.INTENT_TO_RENAME:
        return "R";
      case m.TYPE_CHANGED:
        return "T";
      case m.UNTRACKED:
        return "U";
      case m.IGNORED:
        return "I";
      case m.DELETED_BY_THEM:
        return "D";
      case m.DELETED_BY_US:
        return "D";
      case m.INDEX_COPIED:
        return "C";
      case m.BOTH_DELETED:
      case m.ADDED_BY_US:
      case m.ADDED_BY_THEM:
      case m.BOTH_ADDED:
      case m.BOTH_MODIFIED:
        return "!";
      default:
        throw new Error("Unknown git status: " + e);
    }
  }
  static getStatusText(e) {
    switch (e) {
      case m.INDEX_MODIFIED:
        return g.l10n.t("Index Modified");
      case m.MODIFIED:
        return g.l10n.t("Modified");
      case m.INDEX_ADDED:
        return g.l10n.t("Index Added");
      case m.INDEX_DELETED:
        return g.l10n.t("Index Deleted");
      case m.DELETED:
        return g.l10n.t("Deleted");
      case m.INDEX_RENAMED:
        return g.l10n.t("Index Renamed");
      case m.INDEX_COPIED:
        return g.l10n.t("Index Copied");
      case m.UNTRACKED:
        return g.l10n.t("Untracked");
      case m.IGNORED:
        return g.l10n.t("Ignored");
      case m.INTENT_TO_ADD:
        return g.l10n.t("Intent to Add");
      case m.INTENT_TO_RENAME:
        return g.l10n.t("Intent to Rename");
      case m.TYPE_CHANGED:
        return g.l10n.t("Type Changed");
      case m.BOTH_DELETED:
        return g.l10n.t("Conflict: Both Deleted");
      case m.ADDED_BY_US:
        return g.l10n.t("Conflict: Added By Us");
      case m.DELETED_BY_THEM:
        return g.l10n.t("Conflict: Deleted By Them");
      case m.ADDED_BY_THEM:
        return g.l10n.t("Conflict: Added By Them");
      case m.DELETED_BY_US:
        return g.l10n.t("Conflict: Deleted By Us");
      case m.BOTH_ADDED:
        return g.l10n.t("Conflict: Both Added");
      case m.BOTH_MODIFIED:
        return g.l10n.t("Conflict: Both Modified");
      default:
        return "";
    }
  }
  static getStatusColor(e) {
    switch (e) {
      case m.INDEX_MODIFIED:
        return new g.ThemeColor("gitDecoration.stageModifiedResourceForeground");
      case m.MODIFIED:
      case m.TYPE_CHANGED:
        return new g.ThemeColor("gitDecoration.modifiedResourceForeground");
      case m.INDEX_DELETED:
        return new g.ThemeColor("gitDecoration.stageDeletedResourceForeground");
      case m.DELETED:
        return new g.ThemeColor("gitDecoration.deletedResourceForeground");
      case m.INDEX_ADDED:
      case m.INTENT_TO_ADD:
        return new g.ThemeColor("gitDecoration.addedResourceForeground");
      case m.INDEX_COPIED:
      case m.INDEX_RENAMED:
      case m.INTENT_TO_RENAME:
        return new g.ThemeColor("gitDecoration.renamedResourceForeground");
      case m.UNTRACKED:
        return new g.ThemeColor("gitDecoration.untrackedResourceForeground");
      case m.IGNORED:
        return new g.ThemeColor("gitDecoration.ignoredResourceForeground");
      case m.BOTH_DELETED:
      case m.ADDED_BY_US:
      case m.DELETED_BY_THEM:
      case m.ADDED_BY_THEM:
      case m.DELETED_BY_US:
      case m.BOTH_ADDED:
      case m.BOTH_MODIFIED:
        return new g.ThemeColor("gitDecoration.conflictingResourceForeground");
      default:
        throw new Error("Unknown git status: " + e);
    }
  }
  get resourceUri() {
    return this.renameResourceUri && (this._type === m.MODIFIED || this._type === m.DELETED || this._type === m.INDEX_RENAMED || this._type === m.INDEX_COPIED || this._type === m.INTENT_TO_RENAME) ? this.renameResourceUri : this._resourceUri;
  }
  get leftUri() {
    return this.resources.left;
  }
  get rightUri() {
    return this.resources.right;
  }
  get multiDiffEditorOriginalUri() {
    return this.resources.original;
  }
  get multiFileDiffEditorModifiedUri() {
    return this.resources.modified;
  }
  get command() {
    return this._commandResolver.resolveDefaultCommand(this);
  }
  get resources() {
    return this._commandResolver.getResources(this);
  }
  get resourceGroupType() {
    return this._resourceGroupType;
  }
  get type() {
    return this._type;
  }
  get original() {
    return this._resourceUri;
  }
  get renameResourceUri() {
    return this._renameResourceUri;
  }
  get contextValue() {
    return this._repositoryKind;
  }
  static {
    this.Icons = {
      light: {
        Modified: Fe("status-modified", "light"),
        Added: Fe("status-added", "light"),
        Deleted: Fe("status-deleted", "light"),
        Renamed: Fe("status-renamed", "light"),
        Copied: Fe("status-copied", "light"),
        Untracked: Fe("status-untracked", "light"),
        Ignored: Fe("status-ignored", "light"),
        Conflict: Fe("status-conflict", "light"),
        TypeChanged: Fe("status-type-changed", "light")
      },
      dark: {
        Modified: Fe("status-modified", "dark"),
        Added: Fe("status-added", "dark"),
        Deleted: Fe("status-deleted", "dark"),
        Renamed: Fe("status-renamed", "dark"),
        Copied: Fe("status-copied", "dark"),
        Untracked: Fe("status-untracked", "dark"),
        Ignored: Fe("status-ignored", "dark"),
        Conflict: Fe("status-conflict", "dark"),
        TypeChanged: Fe("status-type-changed", "dark")
      }
    };
  }
  getIconPath(e) {
    switch (this.type) {
      case m.INDEX_MODIFIED:
        return pe.Icons[e].Modified;
      case m.MODIFIED:
        return pe.Icons[e].Modified;
      case m.INDEX_ADDED:
        return pe.Icons[e].Added;
      case m.INDEX_DELETED:
        return pe.Icons[e].Deleted;
      case m.DELETED:
        return pe.Icons[e].Deleted;
      case m.INDEX_RENAMED:
        return pe.Icons[e].Renamed;
      case m.INDEX_COPIED:
        return pe.Icons[e].Copied;
      case m.UNTRACKED:
        return pe.Icons[e].Untracked;
      case m.IGNORED:
        return pe.Icons[e].Ignored;
      case m.INTENT_TO_ADD:
        return pe.Icons[e].Added;
      case m.INTENT_TO_RENAME:
        return pe.Icons[e].Renamed;
      case m.TYPE_CHANGED:
        return pe.Icons[e].TypeChanged;
      case m.BOTH_DELETED:
        return pe.Icons[e].Conflict;
      case m.ADDED_BY_US:
        return pe.Icons[e].Conflict;
      case m.DELETED_BY_THEM:
        return pe.Icons[e].Conflict;
      case m.ADDED_BY_THEM:
        return pe.Icons[e].Conflict;
      case m.DELETED_BY_US:
        return pe.Icons[e].Conflict;
      case m.BOTH_ADDED:
        return pe.Icons[e].Conflict;
      case m.BOTH_MODIFIED:
        return pe.Icons[e].Conflict;
      default:
        throw new Error("Unknown git status: " + this.type);
    }
  }
  get tooltip() {
    return pe.getStatusText(this.type);
  }
  get strikeThrough() {
    switch (this.type) {
      case m.DELETED:
      case m.BOTH_DELETED:
      case m.DELETED_BY_THEM:
      case m.DELETED_BY_US:
      case m.INDEX_DELETED:
        return !0;
      default:
        return !1;
    }
  }
  get faded() {
    return !1;
  }
  get decorations() {
    let e = this._useIcons ? {
        iconPath: this.getIconPath("light")
      } : void 0,
      t = this._useIcons ? {
        iconPath: this.getIconPath("dark")
      } : void 0,
      i = this.tooltip,
      r = this.strikeThrough,
      o = this.faded;
    return {
      strikeThrough: r,
      faded: o,
      tooltip: i,
      light: e,
      dark: t
    };
  }
  get letter() {
    return pe.getStatusLetter(this.type);
  }
  get color() {
    return pe.getStatusColor(this.type);
  }
  get priority() {
    switch (this.type) {
      case m.INDEX_MODIFIED:
      case m.MODIFIED:
      case m.INDEX_COPIED:
      case m.TYPE_CHANGED:
        return 2;
      case m.IGNORED:
        return 3;
      case m.BOTH_DELETED:
      case m.ADDED_BY_US:
      case m.DELETED_BY_THEM:
      case m.ADDED_BY_THEM:
      case m.DELETED_BY_US:
      case m.BOTH_ADDED:
      case m.BOTH_MODIFIED:
        return 4;
      default:
        return 1;
    }
  }
  get resourceDecoration() {
    let e = new g.FileDecoration(this.letter, this.tooltip, this.color);
    return e.propagate = this.type !== m.DELETED && this.type !== m.INDEX_DELETED, e;
  }
  async open() {
    let e = this.command;
    await g.commands.executeCommand(e.command, ...(e.arguments || []));
  }
  async openFile() {
    let e = this._commandResolver.resolveFileCommand(this);
    await g.commands.executeCommand(e.command, ...(e.arguments || []));
  }
  async openChange() {
    let e = this._commandResolver.resolveChangeCommand(this);
    await g.commands.executeCommand(e.command, ...(e.arguments || []));
  }
  clone(e) {
    return new pe(this._commandResolver, e ?? this._resourceGroupType, this._resourceUri, this._type, this._useIcons, this._renameResourceUri, this._repositoryKind);
  }
};
b([gt], pe.prototype, "resourceUri", 1), b([gt], pe.prototype, "command", 1), b([gt], pe.prototype, "resources", 1), b([gt], pe.prototype, "faded", 1);
var Q = pe;
function Gr(n, e) {
  return n.length !== e.length ? !1 : n.every((t, i) => t.type === e[i].type && t.resourceUri.toString() === e[i].resourceUri.toString() && t.renameResourceUri?.toString() === e[i].renameResourceUri?.toString());
}