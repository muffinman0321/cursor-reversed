async handleMouseEvent(e, t) {
          if (cu(e.target) && (e.target.classList.contains("scrollbar") || e.target.classList.contains("slider"))) return {
            cancelContextMenu: !0
          };
          for (const n of this._contributions.values()) if ((await n.handleMouseEvent?.(e))?.handled) return {
            cancelContextMenu: !0
          };
          if (e.which === 2) {
            switch (this._terminalConfigurationService.config.middleClickBehavior) {
              case "default":
              default:
                this.focus();
                break;
            }
            return;
          }
          if (e.which === 3) {
            if (e.shiftKey) {
              B8n(ua(), e, this, t, this._contextMenuService);
              return;
            }
            if (this._terminalConfigurationService.config.rightClickBehavior === "nothing") return e.shiftKey ? void 0 : {
              cancelContextMenu: !0
            };
          }
        }