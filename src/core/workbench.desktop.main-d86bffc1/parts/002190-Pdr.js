Pdr,
  Gz_ = W({
    "terminalProfileQuickpick.js"() {
      "use strict";

      I(), Si(), Sn(), tc(), vHe(), ZXt(), ut(), us(), Ar(), fT(), hh(), ga(), tr(), Pdr = class {
        constructor(e, t, n, i, r, s) {
          this._terminalProfileService = e, this._terminalProfileResolverService = t, this._configurationService = n, this._quickInputService = i, this._themeService = r, this._notificationService = s;
        }
        async showAndGetResult(e) {
          const t = await this._terminalProfileService.getPlatformKey(),
            n = "terminal.integrated.profiles." + t,
            i = await this._createAndShow(e),
            r = `terminal.integrated.defaultProfile.${t}`;
          if (i) {
            if (e === "setDefault") {
              if ("command" in i.profile) return;
              if ("id" in i.profile) return await this._configurationService.updateValue(r, i.profile.title, 2), {
                config: {
                  extensionIdentifier: i.profile.extensionIdentifier,
                  id: i.profile.id,
                  title: i.profile.title,
                  options: {
                    color: i.profile.color,
                    icon: i.profile.icon
                  }
                },
                keyMods: i.keyMods
              };
              if ("isAutoDetected" in i.profile) {
                const s = await this._configurationService.getValue(n);
                if (typeof s == "object") {
                  const o = {
                    path: i.profile.path
                  };
                  i.profile.args && (o.args = i.profile.args), s[i.profile.profileName] = this._createNewProfileConfig(i.profile), await this._configurationService.updateValue(n, s, 2);
                }
              }
              await this._configurationService.updateValue(r, i.profileName, 2);
            } else if (e === "createInstance") return "id" in i.profile ? {
              config: {
                extensionIdentifier: i.profile.extensionIdentifier,
                id: i.profile.id,
                title: i.profile.title,
                options: {
                  icon: i.profile.icon,
                  color: i.profile.color
                }
              },
              keyMods: i.keyMods
            } : {
              config: i.profile,
              keyMods: i.keyMods
            };
            return "profileName" in i.profile ? i.profile.profileName : i.profile.title;
          }
        }
        async _createAndShow(e) {
          const t = await this._terminalProfileService.getPlatformKey(),
            n = this._terminalProfileService.availableProfiles,
            i = "terminal.integrated.profiles." + t,
            r = this._terminalProfileService.getDefaultProfileName();
          let s;
          const o = {
              placeHolder: k(e === "createInstance" ? 10349 : 10350, null),
              onDidTriggerItemButton: async g => {
                if (!(await this._isProfileSafe(g.item.profile)) || "command" in g.item.profile || "id" in g.item.profile) return;
                const f = this._configurationService.getValue("terminal.integrated.profiles." + t),
                  v = f ? Object.keys(f) : [],
                  b = await this._quickInputService.input({
                    prompt: k(10351, null),
                    value: g.item.profile.profileName,
                    validateInput: async w => {
                      if (v.includes(w)) return k(10352, null);
                    }
                  });
                if (!b) return;
                const y = {
                  ...f,
                  [b]: this._createNewProfileConfig(g.item.profile)
                };
                await this._configurationService.updateValue(i, y, 2);
              },
              onKeyMods: g => s = g
            },
            a = [],
            c = n.filter(g => !g.isAutoDetected),
            l = n.filter(g => g.isAutoDetected);
          c.length > 0 && (a.push({
            type: "separator",
            label: k(10353, null)
          }), a.push(...this._sortProfileQuickPickItems(c.map(g => this._createProfileQuickPickItem(g)), r))), a.push({
            type: "separator",
            label: k(10354, null)
          });
          const u = [];
          for (const g of this._terminalProfileService.contributedProfiles) {
            let f;
            typeof g.icon == "string" && (g.icon.startsWith("$(") ? f = Ft.fromString(g.icon) : f = Ft.fromId(g.icon)), (!f || !u0e().getIcon(f.id)) && (f = this._terminalProfileResolverService.getDefaultIcon());
            const v = ist(g, this._themeService.getColorTheme().type, !0),
              b = Uye(g),
              y = [];
            v && y.push(...v), b && y.push(b), u.push({
              label: `$(${f.id}) ${g.title}`,
              profile: {
                extensionIdentifier: g.extensionIdentifier,
                title: g.title,
                icon: g.icon,
                id: g.id,
                color: g.color
              },
              profileName: g.title,
              iconClasses: y
            });
          }
          u.length > 0 && a.push(...this._sortProfileQuickPickItems(u, r)), l.length > 0 && (a.push({
            type: "separator",
            label: k(10355, null)
          }), a.push(...this._sortProfileQuickPickItems(l.map(g => this._createProfileQuickPickItem(g)), r)));
          const h = B4o(this._themeService.getColorTheme()),
            p = await this._quickInputService.pick(a, o);
          if (h.dispose(), !!p && (await this._isProfileSafe(p.profile))) return s && (p.keyMods = s), p;
        }
        _createNewProfileConfig(e) {
          const t = {
            path: e.path
          };
          return e.args && (t.args = e.args), e.env && (t.env = e.env), t;
        }
        async _isProfileSafe(e) {
          const t = "isUnsafePath" in e && e.isUnsafePath,
            n = "requiresUnsafePath" in e && e.requiresUnsafePath;
          return !t && !n ? !0 : await new Promise(i => {
            const r = [];
            t && r.push(e.path), n && r.push(n), this._notificationService.prompt(_i.Warning, k(10356, null, `"${r.join(",")}"`), [{
              label: k(10357, null),
              run: () => i(!0)
            }, {
              label: k(10358, null),
              run: () => i(!1)
            }]).onDidClose(() => i(!1));
          });
        }
        _createProfileQuickPickItem(e) {
          const t = [{
              iconClass: Ft.asClassName(xsp),
              tooltip: k(10359, null)
            }],
            i = `$(${(e.icon && Ft.isThemeIcon(e.icon) ? e.icon : Oe.terminal).id}) ${e.profileName}`,
            r = e.isFromPath ? du(e.path) : e.path,
            s = Uye(e),
            o = [];
          if (s && o.push(s), e.args) {
            if (typeof e.args == "string") return {
              label: i,
              description: `${e.path} ${e.args}`,
              profile: e,
              profileName: e.profileName,
              buttons: t,
              iconClasses: o
            };
            const a = e.args.map(c => c.includes(" ") ? `"${c.replace(/"/g, '\\"')}"` : c).join(" ");
            return {
              label: i,
              description: `${r} ${a}`,
              profile: e,
              profileName: e.profileName,
              buttons: t,
              iconClasses: o
            };
          }
          return {
            label: i,
            description: r,
            profile: e,
            profileName: e.profileName,
            buttons: t,
            iconClasses: o
          };
        }
        _sortProfileQuickPickItems(e, t) {
          return e.sort((n, i) => i.profileName === t ? 1 : n.profileName === t ? -1 : n.profileName.localeCompare(i.profileName));
        }
      }, Pdr = re([C(0, Cye), C(1, lne), C(2, qt), C(3, Vs), C(4, Gr), C(5, pi)], Pdr);
    }
  })