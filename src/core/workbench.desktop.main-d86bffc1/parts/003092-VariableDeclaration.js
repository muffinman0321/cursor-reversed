var Gsn = k(11676, null),
  tRk = Iw.registerExtensionPoint({
    extensionPoint: "walkthroughs",
    jsonSchema: {
      description: k(11677, null),
      type: "array",
      items: {
        type: "object",
        required: ["id", "title", "description", "steps"],
        defaultSnippets: [{
          body: {
            id: "$1",
            title: "$2",
            description: "$3",
            steps: []
          }
        }],
        properties: {
          id: {
            type: "string",
            description: k(11678, null)
          },
          title: {
            type: "string",
            description: k(11679, null)
          },
          icon: {
            type: "string",
            description: k(11680, null)
          },
          description: {
            type: "string",
            description: k(11681, null)
          },
          featuredFor: {
            type: "array",
            description: k(11682, null),
            items: {
              type: "string"
            }
          },
          when: {
            type: "string",
            description: k(11683, null)
          },
          steps: {
            type: "array",
            description: k(11684, null),
            items: {
              type: "object",
              required: ["id", "title", "media"],
              defaultSnippets: [{
                body: {
                  id: "$1",
                  title: "$2",
                  description: "$3",
                  completionEvents: ["$5"],
                  media: {}
                }
              }],
              properties: {
                id: {
                  type: "string",
                  description: k(11685, null)
                },
                title: {
                  type: "string",
                  description: k(11686, null)
                },
                description: {
                  type: "string",
                  description: k(11687, null, `[${Gsn}](command:myext.command)`, `[${Gsn}](command:toSide:myext.command)`, `[${Gsn}](https://aka.ms)`)
                },
                button: {
                  deprecationMessage: k(11688, null, `[${Gsn}](command:myext.command)`, `[${Gsn}](command:toSide:myext.command)`, `[${Gsn}](https://aka.ms)`)
                },
                media: {
                  type: "object",
                  description: k(11689, null),
                  oneOf: [{
                    required: ["image", "altText"],
                    additionalProperties: !1,
                    properties: {
                      path: {
                        deprecationMessage: k(11690, null)
                      },
                      image: {
                        description: k(11691, null),
                        oneOf: [{
                          type: "string"
                        }, {
                          type: "object",
                          required: ["dark", "light", "hc", "hcLight"],
                          properties: {
                            dark: {
                              description: k(11692, null),
                              type: "string"
                            },
                            light: {
                              description: k(11693, null),
                              type: "string"
                            },
                            hc: {
                              description: k(11694, null),
                              type: "string"
                            },
                            hcLight: {
                              description: k(11695, null),
                              type: "string"
                            }
                          }
                        }]
                      },
                      altText: {
                        type: "string",
                        description: k(11696, null)
                      }
                    }
                  }, {
                    required: ["svg", "altText"],
                    additionalProperties: !1,
                    properties: {
                      svg: {
                        description: k(11697, null),
                        type: "string"
                      },
                      altText: {
                        type: "string",
                        description: k(11698, null)
                      }
                    }
                  }, {
                    required: ["markdown"],
                    additionalProperties: !1,
                    properties: {
                      path: {
                        deprecationMessage: k(11699, null)
                      },
                      markdown: {
                        description: k(11700, null),
                        type: "string"
                      }
                    }
                  }]
                },
                completionEvents: {
                  description: k(11701, null),
                  type: "array",
                  items: {
                    type: "string",
                    defaultSnippets: [{
                      label: "onCommand",
                      description: k(11702, null),
                      body: "onCommand:${1:commandId}"
                    }, {
                      label: "onLink",
                      description: k(11703, null),
                      body: "onLink:${2:linkId}"
                    }, {
                      label: "onView",
                      description: k(11704, null),
                      body: "onView:${2:viewId}"
                    }, {
                      label: "onSettingChanged",
                      description: k(11705, null),
                      body: "onSettingChanged:${2:settingName}"
                    }, {
                      label: "onContext",
                      description: k(11706, null),
                      body: "onContext:${2:key}"
                    }, {
                      label: "onExtensionInstalled",
                      description: k(11707, null),
                      body: "onExtensionInstalled:${3:extensionId}"
                    }, {
                      label: "onStepSelected",
                      description: k(11708, null),
                      body: "onStepSelected"
                    }]
                  }
                },
                doneOn: {
                  description: k(11709, null),
                  deprecationMessage: k(11710, null),
                  type: "object",
                  required: ["command"],
                  defaultSnippets: [{
                    body: {
                      command: "$1"
                    }
                  }],
                  properties: {
                    command: {
                      description: k(11711, null),
                      type: "string"
                    }
                  }
                },
                when: {
                  type: "string",
                  description: k(11712, null)
                }
              }
            }
          }
        }
      }
    },
    activationEventsGenerator: (e, t) => {
      for (const n of e) n.id && t.push(`onWalkthrough:${n.id}`);
    }
  });
ga(), br(), Op(), ut(), ap(), di(), Lr(), ES(), ep();
var nRk = new Mt("hasMultipleNewFileEntries", !1),
  ZMt = vn("walkthroughsService"),
  VDa = "workbench.welcomePage.hiddenCategories",
  CAr = "workbench.welcomePage.walkthroughMetadata",
  iRk = k(11717, null),
  rRk = 1440 * 60 * 1e3,
  qDa = 7 * rRk,
  zDa = class extends Ee {
    constructor(e, t, n, i, r, s, o, a, c, l, u, h) {
      super(), this.storageService = e, this.commandService = t, this.instantiationService = n, this.workspaceContextService = i, this.contextService = r, this.configurationService = s, this.extensionManagementService = o, this.hostService = a, this.viewsService = c, this.telemetryService = l, this.tasExperimentService = u, this.layoutService = h, this._onDidAddWalkthrough = this._register(new be()), this.onDidAddWalkthrough = this._onDidAddWalkthrough.event, this._onDidRemoveWalkthrough = this._register(new be()), this.onDidRemoveWalkthrough = this._onDidRemoveWalkthrough.event, this._onDidChangeWalkthrough = this._register(new be()), this.onDidChangeWalkthrough = this._onDidChangeWalkthrough.event, this._onDidProgressStep = this._register(new be()), this.onDidProgressStep = this._onDidProgressStep.event, this.sessionEvents = new Set(), this.completionListeners = new Map(), this.gettingStartedContributions = new Map(), this.steps = new Map(), this.sessionInstalledExtensions = new Set(), this.categoryVisibilityContextKeys = new Set(), this.stepCompletionContextKeyExpressions = new Set(), this.stepCompletionContextKeys = new Set(), this.metadata = new Map(JSON.parse(this.storageService.get(CAr, 0, "[]"))), this.memento = new b9("gettingStartedService", this.storageService), this.stepProgress = this.memento.getMemento(0, 0), this.initCompletionEventListeners(), nRk.bindTo(this.contextService).set(!1), this.registerWalkthroughs();
    }
    registerWalkthroughs() {
      UBm.forEach(async (e, t) => {
        this._registerWalkthrough({
          ...e,
          icon: {
            type: "icon",
            icon: e.icon
          },
          order: UBm.length - t,
          source: iRk,
          when: he.deserialize(e.when) ?? he.true(),
          steps: e.content.steps.map((n, i) => ({
            ...n,
            completionEvents: n.completionEvents ?? [],
            description: TAr(n.description),
            category: e.id,
            order: i,
            when: he.deserialize(n.when) ?? he.true(),
            media: n.media.type === "image" ? {
              type: "image",
              altText: n.media.altText,
              path: sRk(n.media.path)
            } : n.media.type === "svg" ? {
              type: "svg",
              altText: n.media.altText,
              path: $Bm(n.media.path).with({
                query: JSON.stringify({
                  moduleId: "vs/workbench/contrib/welcomeGettingStarted/common/media/" + n.media.path
                })
              })
            } : n.media.type === "markdown" ? {
              type: "markdown",
              path: $Bm(n.media.path).with({
                query: JSON.stringify({
                  moduleId: "vs/workbench/contrib/welcomeGettingStarted/common/media/" + n.media.path
                })
              }),
              base: $d.asFileUri("vs/workbench/contrib/welcomeGettingStarted/common/media/"),
              root: $d.asFileUri("vs/workbench/contrib/welcomeGettingStarted/common/media/")
            } : {
              type: "video",
              path: EAr($d.asFileUri("vs/workbench/contrib/welcomeGettingStarted/common/media/"), n.media.path),
              altText: n.media.altText,
              root: $d.asFileUri("vs/workbench/contrib/welcomeGettingStarted/common/media/"),
              poster: n.media.poster ? EAr($d.asFileUri("vs/workbench/contrib/welcomeGettingStarted/common/media/"), n.media.poster) : void 0
            }
          }))
        });
      }), this._register(tRk.setHandler((e, {
        added: t,
        removed: n
      }) => {
        t.map(i => this.registerExtensionWalkthroughContributions(i.description)), n.map(i => this.unregisterExtensionWalkthroughContributions(i.description));
      }));
    }
    initCompletionEventListeners() {
      this._register(this.commandService.onDidExecuteCommand(e => this.progressByEvent(`onCommand:${e.commandId}`))), this.extensionManagementService.getInstalled().then(e => {
        e.forEach(t => this.progressByEvent(`extensionInstalled:${t.identifier.id.toLowerCase()}`));
      }), this._register(this.extensionManagementService.onDidInstallExtensions(e => {
        for (const t of e) t?.context?.[MZi] || t?.context?.[TSo] || this.sessionInstalledExtensions.add(t.identifier.id.toLowerCase()), this.progressByEvent(`extensionInstalled:${t.identifier.id.toLowerCase()}`);
      })), this._register(this.contextService.onDidChangeContext(e => {
        e.affectsSome(this.stepCompletionContextKeys) && this.stepCompletionContextKeyExpressions.forEach(t => {
          e.affectsSome(new Set(t.keys())) && this.contextService.contextMatchesRules(t) && this.progressByEvent("onContext:" + t.serialize());
        });
      })), this._register(this.viewsService.onDidChangeViewVisibility(e => {
        e.visible && this.progressByEvent("onView:" + e.id);
      })), this._register(this.configurationService.onDidChangeConfiguration(e => {
        e.affectedKeys.forEach(t => {
          this.progressByEvent("onSettingChanged:" + t);
        });
      }));
    }
    markWalkthroughOpened(e) {
      const t = this.gettingStartedContributions.get(e),
        n = this.metadata.get(e);
      n && t && this.metadata.set(e, {
        ...n,
        manaullyOpened: !0,
        stepIDs: t.steps.map(i => i.id)
      }), this.storageService.store(CAr, JSON.stringify([...this.metadata.entries()]), 0, 0);
    }
    async registerExtensionWalkthroughContributions(e) {
      const t = o => o.startsWith("https://") ? Ae.parse(o, !0) : $d.uriToFileUri(Zr(e.extensionLocation, o)),
        n = o => {
          const a = c => c.startsWith("https://") ? Ae.parse(c, !0) : $d.uriToBrowserUri(Zr(e.extensionLocation, c));
          if (typeof o == "string") {
            const c = a(o);
            return {
              hcDark: c,
              hcLight: c,
              dark: c,
              light: c
            };
          } else return {
            hcDark: a(o.hc),
            hcLight: a(o.hcLight ?? o.light),
            light: a(o.light),
            dark: a(o.dark)
          };
        };
      if (!e.contributes?.walkthroughs?.length) return;
      let i,
        r = Math.min();
      await Promise.all(e.contributes?.walkthroughs?.map(async (o, a) => {
        const c = e.identifier.value + "#" + o.id,
          l = !this.metadata.get(c);
        l && this.metadata.set(c, {
          firstSeen: +new Date(),
          stepIDs: o.steps?.map(v => v.id) ?? [],
          manaullyOpened: !1
        });
        const u = await Promise.race([this.tasExperimentService?.getTreatment(`gettingStarted.overrideCategory.${e.identifier.value + "." + o.id}.when`), new Promise(v => setTimeout(() => v(o.when), 5e3))]);
        this.sessionInstalledExtensions.has(e.identifier.value.toLowerCase()) && this.contextService.contextMatchesRules(he.deserialize(u ?? o.when) ?? he.true()) && (this.sessionInstalledExtensions.delete(e.identifier.value.toLowerCase()), a < r && l && (i = c, r = a));
        const h = (o.steps ?? []).map((v, b) => {
          const y = TAr(v.description || ""),
            w = e.identifier.value + "#" + o.id + "#" + v.id;
          let E;
          if (!v.media) throw Error("missing media in walkthrough step: " + o.id + "@" + v.id);
          if (v.media.image) {
            const x = v.media.altText;
            x === void 0 && console.error("Walkthrough item:", w, "is missing altText for its media element."), E = {
              type: "image",
              altText: x,
              path: n(v.media.image)
            };
          } else if (v.media.markdown) E = {
            type: "markdown",
            path: t(v.media.markdown),
            base: t(WO(v.media.markdown)),
            root: $d.uriToFileUri(e.extensionLocation)
          };else if (v.media.svg) E = {
            type: "svg",
            path: t(v.media.svg),
            altText: v.media.svg
          };else if (v.media.video) {
            const x = $d.uriToFileUri(e.extensionLocation);
            E = {
              type: "video",
              path: EAr(x, v.media.video),
              root: $d.uriToFileUri(e.extensionLocation),
              altText: v.media.altText,
              poster: v.media.poster ? EAr(x, v.media.poster) : void 0
            };
          } else throw new Error("Unknown walkthrough format detected for " + w);
          return {
            description: y,
            media: E,
            completionEvents: v.completionEvents?.filter(x => typeof x == "string") ?? [],
            id: w,
            title: v.title,
            when: he.deserialize(v.when) ?? he.true(),
            category: c,
            order: b
          };
        });
        let p = !1;
        if (o.featuredFor) {
          const v = this.workspaceContextService.getWorkspace().folders.map(y => y.uri),
            b = new So();
          setTimeout(() => b.cancel(), 2e3), p = await this.instantiationService.invokeFunction(y => YQo(y, v, o.featuredFor, b.token));
        }
        const g = o.icon ?? e.icon,
          f = {
            description: o.description,
            title: o.title,
            id: c,
            isFeatured: p,
            source: e.displayName ?? e.name,
            order: 0,
            walkthroughPageTitle: e.displayName ?? e.name,
            steps: h,
            icon: {
              type: "image",
              path: g ? $d.uriToBrowserUri(Zr(e.extensionLocation, g)).toString(!0) : EUn
            },
            when: he.deserialize(u ?? o.when) ?? he.true()
          };
        this._registerWalkthrough(f), this._onDidAddWalkthrough.fire(this.resolveWalkthrough(f));
      })), this.storageService.store(CAr, JSON.stringify([...this.metadata.entries()]), 0, 0), (await this.hostService.hadLastFocus()) && i && this.configurationService.getValue("workbench.welcomePage.walkthroughs.openOnInstall") && this.commandService.executeCommand("workbench.action.openWalkthrough", i, {
        inactive: this.layoutService.hasFocus("workbench.parts.editor")
      });
    }
    unregisterExtensionWalkthroughContributions(e) {
      e.contributes?.walkthroughs?.length && e.contributes?.walkthroughs?.forEach(t => {
        const n = e.identifier.value + "#" + t.id;
        t.steps.forEach(i => {
          const r = e.identifier.value + "#" + t.id + "#" + i.id;
          this.steps.delete(r);
        }), this.gettingStartedContributions.delete(n), this._onDidRemoveWalkthrough.fire(n);
      });
    }
    getWalkthrough(e) {
      const t = this.gettingStartedContributions.get(e);
      if (!t) throw Error("Trying to get unknown walkthrough: " + e);
      return this.resolveWalkthrough(t);
    }
    getWalkthroughs() {
      return [...this.gettingStartedContributions.values()].map(n => ({
        ...n,
        content: {
          type: "steps",
          steps: n.steps
        }
      })).filter(n => n.content.type !== "steps" || n.content.steps.length).map(n => this.resolveWalkthrough(n));
    }
    resolveWalkthrough(e) {
      const t = e.steps.map(u => this.getStepProgress(u)),
        n = this.metadata.get(e.id)?.manaullyOpened,
        i = this.metadata.get(e.id)?.firstSeen,
        r = i && i > +new Date() - qDa,
        s = this.metadata.get(e.id)?.stepIDs,
        o = this.gettingStartedContributions.get(e.id);
      if (!o) throw Error("Could not find walkthrough with id " + e.id);
      const a = o.steps.map(u => u.id),
        c = s && (a.length !== s.length || a.some((u, h) => u !== s[h]));
      let l = 0;
      if (i) {
        const h = +new Date() - i;
        l = Math.max(0, (qDa - h) / qDa);
      }
      return {
        ...e,
        recencyBonus: l,
        steps: t,
        newItems: !!c,
        newEntry: !!(r && !n)
      };
    }
    getStepProgress(e) {
      return {
        ...e,
        done: !1,
        ...this.stepProgress[e.id]
      };
    }
    progressStep(e) {
      const t = this.stepProgress[e];
      if (!t || t.done !== !0) {
        this.stepProgress[e] = {
          done: !0
        }, this.memento.saveMemento();
        const n = this.getStep(e);
        if (!n) throw Error("Tried to progress unknown step");
        this._onDidProgressStep.fire(this.getStepProgress(n));
      }
    }
    deprogressStep(e) {
      delete this.stepProgress[e], this.memento.saveMemento();
      const t = this.getStep(e);
      this._onDidProgressStep.fire(this.getStepProgress(t));
    }
    progressByEvent(e) {
      this.sessionEvents.has(e) || (this.sessionEvents.add(e), this.completionListeners.get(e)?.forEach(t => this.progressStep(t)));
    }
    registerWalkthrough(e) {
      this._registerWalkthrough({
        ...e,
        steps: e.steps.map(t => ({
          ...t,
          description: TAr(t.description)
        }))
      });
    }
    _registerWalkthrough(e) {
      if (this.gettingStartedContributions.get(e.id)) {
        console.error(`Skipping attempt to overwrite walkthrough. (${e.id})`);
        return;
      }
      this.gettingStartedContributions.set(e.id, e), e.steps.forEach(n => {
        if (this.steps.has(n.id)) throw Error("Attempting to register step with id " + n.id + " twice. Second is dropped.");
        this.steps.set(n.id, n), n.when.keys().forEach(i => this.categoryVisibilityContextKeys.add(i)), this.registerDoneListeners(n);
      }), e.when.keys().forEach(n => this.categoryVisibilityContextKeys.add(n));
    }
    registerDoneListeners(e) {
      if (e.doneOn) {
        console.error("wakthrough step", e, "uses deprecated 'doneOn' property. Adopt 'completionEvents' to silence this warning");
        return;
      }
      e.completionEvents.length || (e.completionEvents = id(e.description.filter(t => t.nodes.length === 1).flatMap(t => t.nodes.filter(n => typeof n != "string").map(({
        href: n
      }) => {
        if (n.startsWith("command:")) return "onCommand:" + n.slice(8, n.includes("?") ? n.indexOf("?") : void 0);
        if (n.startsWith("https://") || n.startsWith("http://")) return "onLink:" + n;
      })))), e.completionEvents.length || e.completionEvents.push("stepSelected");
      for (let t of e.completionEvents) {
        const [n, i, r] = /^([^:]*):?(.*)$/.exec(t) ?? [];
        if (!i) {
          console.error(`Unknown completionEvent ${t} when registering step ${e.id}`);
          continue;
        }
        switch (i) {
          case "onLink":
          case "onEvent":
          case "onView":
          case "onSettingChanged":
            break;
          case "onContext":
            {
              const s = he.deserialize(r);
              s ? (this.stepCompletionContextKeyExpressions.add(s), s.keys().forEach(o => this.stepCompletionContextKeys.add(o)), t = i + ":" + s.serialize(), this.contextService.contextMatchesRules(s) && this.sessionEvents.add(t)) : console.error("Unable to parse context key expression:", s, "in walkthrough step", e.id);
              break;
            }
          case "onStepSelected":
          case "stepSelected":
            t = "stepSelected:" + e.id;
            break;
          case "onCommand":
            t = i + ":" + r.replace(/^toSide:/, "");
            break;
          case "onExtensionInstalled":
          case "extensionInstalled":
            t = "extensionInstalled:" + r.toLowerCase();
            break;
          default:
            console.error(`Unknown completionEvent ${t} when registering step ${e.id}`);
            continue;
        }
        this.registerCompletionListener(t, e);
      }
    }
    registerCompletionListener(e, t) {
      this.completionListeners.has(e) || this.completionListeners.set(e, new Set()), this.completionListeners.get(e)?.add(t.id);
    }
    getStep(e) {
      const t = this.steps.get(e);
      if (!t) throw Error("Attempting to access step which does not exist in registry " + e);
      return t;
    }
  };
zDa = re([C(0, _n), C(1, Wn), C(2, wt), C(3, ei), C(4, Tn), C(5, qt), C(6, KE), C(7, ec), C(8, Oc), C(9, jh), C(10, izn), C(11, Vc)], zDa);
var TAr = e => e.split(`
`).filter(t => t).map(t => DIe(t)),
  $Bm = e => e.startsWith("https://") ? Ae.parse(e, !0) : $d.asFileUri(`vs/workbench/contrib/welcomeGettingStarted/common/media/${e}`),
  eJn = e => e.startsWith("https://") ? Ae.parse(e, !0) : $d.asBrowserUri(`vs/workbench/contrib/welcomeGettingStarted/common/media/${e}`),
  sRk = e => {
    if (typeof e == "string") {
      const t = eJn(e);
      return {
        hcDark: t,
        hcLight: t,
        dark: t,
        light: t
      };
    } else return {
      hcDark: eJn(e.hc),
      hcLight: eJn(e.hcLight ?? e.light),
      light: eJn(e.light),
      dark: eJn(e.dark)
    };
  },
  EAr = (e, t) => {
    const n = i => i.startsWith("https://") ? Ae.parse(i, !0) : ZSa(Zr(e, i));
    if (typeof t == "string") {
      const i = n(t);
      return {
        hcDark: i,
        hcLight: i,
        dark: i,
        light: i
      };
    } else return {
      hcDark: n(t.hc),
      hcLight: n(t.hcLight ?? t.light),
      light: n(t.light),
      dark: n(t.dark)
    };
  };
Ye(class extends vt {
  constructor() {
    super({
      id: "resetGettingStartedProgress",
      category: De(11718, "Developer"),
      title: De(11719, "Reset Welcome Page Walkthrough Progress"),
      f1: !0,
      metadata: {
        description: De(11720, "Reset the progress of all Walkthrough steps on the Welcome Page to make them appear as if they are being viewed for the first time, providing a fresh start to the getting started experience.")
      }
    });
  }
  run(e) {
    const t = e.get(ZMt),
      n = e.get(_n);
    n.store(VDa, JSON.stringify([]), 0, 0), n.store(CAr, JSON.stringify([]), 0, 0);
    const i = new b9("gettingStartedService", e.get(_n)),
      r = i.getMemento(0, 0);
    for (const s in r) if (Object.prototype.hasOwnProperty.call(r, s)) try {
      t.deprogressStep(s);
    } catch (o) {
      console.error(o);
    }
    i.saveMemento();
  }
}), hi(), ro(), yu();
var oRk = class {
    getHeight(e) {
      return 22;
    }
    getTemplateId(e) {
      return "HelpItemTemplate";
    }
  },
  aRk = class {
    constructor() {
      this.templateId = "HelpItemTemplate";
    }
    renderTemplate(e) {
      e.classList.add("remote-help-tree-node-item");
      const t = Ze(e, ze(".remote-help-tree-node-item-icon"));
      return {
        parent: e,
        icon: t
      };
    }
    renderElement(e, t, n, i) {
      const r = n.parent;
      Ze(r, n.icon), n.icon.classList.add(...e.element.iconClasses);
      const s = Ze(r, ze(".help-item-label"));
      s.innerText = e.element.label;
    }
    disposeTemplate(e) {}
  },
  cRk = class {
    hasChildren(e) {
      return e instanceof KDa;
    }
    getChildren(e) {
      return e instanceof KDa && e.items ? e.items : [];
    }
  },
  KDa = class extends Ee {
    constructor(e, t, n, i, r, s, o, a) {
      super(), this.viewModel = e, this.openerService = t, this.quickInputService = n, this.commandService = i, this.remoteExplorerService = r, this.environmentService = s, this.workspaceContextService = o, this.walkthroughsService = a, this.updateItems(), this._register(e.onDidChangeHelpInformation(() => this.updateItems()));
    }
    createHelpItemValue(e, t) {
      return new lRk(this.commandService, this.walkthroughsService, e.extensionDescription, typeof e.remoteName == "string" ? [e.remoteName] : e.remoteName, e.virtualWorkspace, e[t]);
    }
    updateItems() {
      const e = [],
        t = this.viewModel.helpInformation.filter(r => r.getStarted);
      if (t.length) {
        const r = t.map(o => this.createHelpItemValue(o, "getStarted")),
          s = this.items?.find(o => o.icon === pqp) ?? new uRk(pqp, k(8867, null), r, this.quickInputService, this.environmentService, this.openerService, this.remoteExplorerService, this.workspaceContextService, this.commandService);
        s.values = r, e.push(s);
      }
      const n = this.viewModel.helpInformation.filter(r => r.documentation);
      if (n.length) {
        const r = n.map(o => this.createHelpItemValue(o, "documentation")),
          s = this.items?.find(o => o.icon === mqp) ?? new HBm(mqp, k(8868, null), r, this.quickInputService, this.environmentService, this.openerService, this.remoteExplorerService, this.workspaceContextService);
        s.values = r, e.push(s);
      }
      const i = this.viewModel.helpInformation.filter(r => r.issues);
      if (i.length) {
        const r = i.map(o => this.createHelpItemValue(o, "issues")),
          s = this.items?.find(o => o.icon === gqp) ?? new HBm(gqp, k(8869, null), r, this.quickInputService, this.environmentService, this.openerService, this.remoteExplorerService, this.workspaceContextService);
        s.values = r, e.push(s);
      }
      if (e.length) {
        const r = this.viewModel.helpInformation.map(o => this.createHelpItemValue(o, "reportIssue")),
          s = this.items?.find(o => o.icon === fqp) ?? new dRk(fqp, k(8870, null), r, this.quickInputService, this.environmentService, this.commandService, this.openerService, this.remoteExplorerService, this.workspaceContextService);
        s.values = r, e.push(s);
      }
      e.length && (this.items = e);
    }
  },
  lRk = class {
    constructor(e, t, n, i, r, s) {
      this.commandService = e, this.walkthroughService = t, this.extensionDescription = n, this.remoteAuthority = i, this.virtualWorkspace = r, this.urlOrCommandOrId = s;
    }
    get description() {
      return this.getUrl().then(() => this._description);
    }
    get url() {
      return this.getUrl();
    }
    async getUrl() {
      if (this._url === void 0) {
        if (typeof this.urlOrCommandOrId == "string") {
          if (Ae.parse(this.urlOrCommandOrId).authority) this._url = this.urlOrCommandOrId;else {
            const t = this.commandService.executeCommand(this.urlOrCommandOrId).then(i => (this._url = i, this._url)),
              n = new Promise(i => setTimeout(() => i(""), 500));
            this._url = await Promise.race([t, n]);
          }
        } else if (this.urlOrCommandOrId?.id) try {
          const e = `${this.extensionDescription.id}#${this.urlOrCommandOrId.id}`,
            t = await this.walkthroughService.getWalkthrough(e);
          this._description = t.title, this._url = e;
        } catch {}
      }
      return this._url === void 0 && (this._url = ""), this._url;
    }
  },
  YDa = class {
    constructor(e, t, n, i, r, s, o) {
      this.icon = e, this.label = t, this.values = n, this.quickInputService = i, this.environmentService = r, this.remoteExplorerService = s, this.workspaceContextService = o, this.iconClasses = [], this.iconClasses.push(...Ft.asClassNameArray(e)), this.iconClasses.push("remote-help-tree-node-item-icon");
    }
    async getActions() {
      return (await Promise.all(this.values.map(async e => ({
        label: e.extensionDescription.displayName || e.extensionDescription.identifier.value,
        description: (await e.description) ?? (await e.url),
        url: await e.url,
        extensionDescription: e.extensionDescription
      })))).filter(e => e.description);
    }
    async handleClick() {
      const e = this.environmentService.remoteAuthority;
      if (e) {
        for (let t = 0; t < this.remoteExplorerService.targetType.length; t++) if (e.startsWith(this.remoteExplorerService.targetType[t])) {
          for (const n of this.values) if (n.remoteAuthority) {
            for (const i of n.remoteAuthority) if (e.startsWith(i)) {
              await this.takeAction(n.extensionDescription, await n.url);
              return;
            }
          }
        }
      } else {
        const t = WVt(this.workspaceContextService.getWorkspace())?.scheme;
        if (t) {
          for (let n = 0; n < this.remoteExplorerService.targetType.length; n++) for (const i of this.values) if (i.virtualWorkspace && i.remoteAuthority) {
            for (const r of i.remoteAuthority) if (this.remoteExplorerService.targetType[n].startsWith(r) && t.startsWith(i.virtualWorkspace)) {
              await this.takeAction(i.extensionDescription, await i.url);
              return;
            }
          }
        }
      }
      if (this.values.length > 1) {
        const t = await this.getActions();
        if (t.length) {
          const n = await this.quickInputService.pick(t, {
            placeHolder: k(8871, null)
          });
          n && (await this.takeAction(n.extensionDescription, n.url));
        }
      } else await this.takeAction(this.values[0].extensionDescription, await this.values[0].url);
    }
  },
  uRk = class extends YDa {
    constructor(e, t, n, i, r, s, o, a, c) {
      super(e, t, n, i, r, o, a), this.openerService = s, this.commandService = c;
    }
    async takeAction(e, t) {
      if ([ft.http, ft.https].includes(Ae.parse(t).scheme)) {
        this.openerService.open(t, {
          allowCommands: !0
        });
        return;
      }
      this.commandService.executeCommand("workbench.action.openWalkthrough", t);
    }
  },
  HBm = class extends YDa {
    constructor(e, t, n, i, r, s, o, a) {
      super(e, t, n, i, r, o, a), this.openerService = s;
    }
    async takeAction(e, t) {
      await this.openerService.open(Ae.parse(t), {
        allowCommands: !0
      });
    }
  },
  dRk = class extends YDa {
    constructor(e, t, n, i, r, s, o, a, c) {
      super(e, t, n, i, r, a, c), this.commandService = s, this.openerService = o;
    }
    async getActions() {
      return Promise.all(this.values.map(async e => ({
        label: e.extensionDescription.displayName || e.extensionDescription.identifier.value,
        description: "",
        url: await e.url,
        extensionDescription: e.extensionDescription
      })));
    }
    async takeAction(e, t) {
      t ? await this.openerService.open(Ae.parse(t)) : await this.commandService.executeCommand("workbench.action.openIssueReporter", [e.identifier.value]);
    }
  },
  QMt = class extends KI {
    constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f, v, b) {
      super(t, n, i, s, r, a, o, c, g, f), this.viewModel = e, this.quickInputService = l, this.commandService = u, this.remoteExplorerService = h, this.environmentService = p, this.workspaceContextService = v, this.walkthroughsService = b;
    }
    renderBody(e) {
      super.renderBody(e), e.classList.add("remote-help");
      const t = document.createElement("div");
      t.classList.add("remote-help-content"), e.appendChild(t), this.tree = this.instantiationService.createInstance(qU, "RemoteHelp", t, new oRk(), [new aRk()], new cRk(), {
        accessibilityProvider: {
          getAriaLabel: i => i.label,
          getWidgetAriaLabel: () => k(8872, null)
        }
      });
      const n = this._register(new KDa(this.viewModel, this.openerService, this.quickInputService, this.commandService, this.remoteExplorerService, this.environmentService, this.workspaceContextService, this.walkthroughsService));
      this.tree.setInput(n), this._register(It.debounce(this.tree.onDidOpen, (i, r) => r, 75, !0)(i => {
        i.element?.handleClick();
      }));
    }
    layoutBody(e, t) {
      super.layoutBody(e, t), this.tree.layout(e, t);
    }
  };
QMt.ID = "~remote.helpPanel", QMt.TITLE = De(8881, "Help and feedback"), QMt = re([C(2, Yr), C(3, Jo), C(4, Tn), C(5, qt), C(6, wt), C(7, ah), C(8, zs), C(9, Vs), C(10, Wn), C(11, IL), C(12, nr), C(13, Gr), C(14, _a), C(15, ei), C(16, ZMt)], QMt);