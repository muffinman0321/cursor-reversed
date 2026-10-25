async handleMouseEvent(t, e) {
          if (Vc(t.target) && (t.target.classList.contains("scrollbar") || t.target.classList.contains("slider"))) return {
            cancelContextMenu: !0
          };
          for (const n of this._contributions.values()) if ((await n.handleMouseEvent?.(t))?.handled) return {
            cancelContextMenu: !0
          };
          if (t.which === 2) {
            switch (this._terminalConfigurationService.config.middleClickBehavior) {
              case "default":
              default:
                this.focus();
                break;
            }
            return;
          }
          if (t.which === 3) {
            if (t.shiftKey) {
              TAl(al(), t, this, e, this._contextMenuService);
              return;
            }
            if (this._terminalConfigurationService.config.rightClickBehavior === "nothing") return t.shiftKey ? void 0 : {
              cancelContextMenu: !0
            };
          }
        }