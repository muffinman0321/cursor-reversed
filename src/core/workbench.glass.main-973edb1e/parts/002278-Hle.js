Hle = L({
    "workingCopyFileService.js"() {
      "use strict";

      E(), kt(), Un(), qt(), Xn(), ho(), Ve(), fs(), fo(), G4(), zp(), qA0(), zA0(), NX = Qn("workingCopyFileService"), O1s = class extends at {
        constructor(t, e, n, i) {
          super(), this.fileService = t, this.workingCopyService = e, this.uriIdentityService = i, this._onWillRunWorkingCopyFileOperation = this._register(new pei()), this.onWillRunWorkingCopyFileOperation = this._onWillRunWorkingCopyFileOperation.event, this._onDidFailWorkingCopyFileOperation = this._register(new pei()), this.onDidFailWorkingCopyFileOperation = this._onDidFailWorkingCopyFileOperation.event, this._onDidRunWorkingCopyFileOperation = this._register(new pei()), this.onDidRunWorkingCopyFileOperation = this._onDidRunWorkingCopyFileOperation.event, this.correlationIds = 0, this.workingCopyProviders = [], this.fileOperationParticipants = this._register(n.createInstance(N1s)), this.saveParticipants = this._register(n.createInstance(L1s)), this._register(this.registerWorkingCopyProvider(r => this.workingCopyService.workingCopies.filter(s => this.fileService.hasProvider(r) ? this.uriIdentityService.extUri.isEqualOrParent(s.resource, r) : this.uriIdentityService.extUri.isEqual(s.resource, r))));
        }
        create(t, e, n) {
          return this.doCreateFileOrFolder(t, !0, e, n);
        }
        createFolder(t, e, n) {
          return this.doCreateFileOrFolder(t, !1, e, n);
        }
        async doCreateFileOrFolder(t, e, n, i) {
          if (t.length === 0) return [];
          if (e) {
            const l = (await x_.settled(t.map(c => this.fileService.canCreateFile(c.resource, {
              overwrite: c.overwrite
            })))).find(c => c instanceof Error);
            if (l instanceof Error) throw l;
          }
          const r = t.map(a => ({
            target: a.resource
          }));
          await this.runFileOperationParticipants(r, 0, i, n);
          const s = {
            correlationId: this.correlationIds++,
            operation: 0,
            files: r
          };
          await this._onWillRunWorkingCopyFileOperation.fireAsync(s, Qs.None);
          let o;
          try {
            e ? o = await x_.settled(t.map(a => this.fileService.createFile(a.resource, a.contents, {
              overwrite: a.overwrite
            }))) : o = await x_.settled(t.map(a => this.fileService.createFolder(a.resource)));
          } catch (a) {
            throw await this._onDidFailWorkingCopyFileOperation.fireAsync(s, Qs.None), a;
          }
          return await this._onDidRunWorkingCopyFileOperation.fireAsync(s, Qs.None), o;
        }
        async move(t, e, n) {
          return this.doMoveOrCopy(t, !0, e, n);
        }
        async copy(t, e, n) {
          return this.doMoveOrCopy(t, !1, e, n);
        }
        async doMoveOrCopy(t, e, n, i) {
          const r = [];
          for (const {
            file: {
              source: a,
              target: l
            },
            overwrite: c
          } of t) {
            const u = await (e ? this.fileService.canMove(a, l, c) : this.fileService.canCopy(a, l, c));
            if (u instanceof Error) throw u;
          }
          const s = t.map(a => a.file);
          await this.runFileOperationParticipants(s, e ? 2 : 3, i, n);
          const o = {
            correlationId: this.correlationIds++,
            operation: e ? 2 : 3,
            files: s
          };
          await this._onWillRunWorkingCopyFileOperation.fireAsync(o, Qs.None);
          try {
            for (const {
              file: {
                source: a,
                target: l
              },
              overwrite: c
            } of t) {
              if (!this.uriIdentityService.extUri.isEqual(a, l)) {
                const u = e ? [...this.getDirty(a), ...this.getDirty(l)] : this.getDirty(l);
                await x_.settled(u.map(d => d.revert({
                  soft: !0
                })));
              }
              e ? r.push(await this.fileService.move(a, l, c)) : r.push(await this.fileService.copy(a, l, c));
            }
          } catch (a) {
            throw await this._onDidFailWorkingCopyFileOperation.fireAsync(o, Qs.None), a;
          }
          return await this._onDidRunWorkingCopyFileOperation.fireAsync(o, Qs.None), r;
        }
        async delete(t, e, n) {
          for (const s of t) {
            const o = await this.fileService.canDelete(s.resource, {
              recursive: s.recursive,
              useTrash: s.useTrash
            });
            if (o instanceof Error) throw o;
          }
          const i = t.map(s => ({
            target: s.resource
          }));
          await this.runFileOperationParticipants(i, 1, n, e);
          const r = {
            correlationId: this.correlationIds++,
            operation: 1,
            files: i
          };
          await this._onWillRunWorkingCopyFileOperation.fireAsync(r, Qs.None);
          for (const s of t) {
            const o = this.getDirty(s.resource);
            await x_.settled(o.map(a => a.revert({
              soft: !0
            })));
          }
          try {
            for (const s of t) await this.fileService.del(s.resource, {
              recursive: s.recursive,
              useTrash: s.useTrash
            });
          } catch (s) {
            throw await this._onDidFailWorkingCopyFileOperation.fireAsync(r, Qs.None), s;
          }
          await this._onDidRunWorkingCopyFileOperation.fireAsync(r, Qs.None);
        }
        addFileOperationParticipant(t) {
          return this.fileOperationParticipants.addFileOperationParticipant(t);
        }
        runFileOperationParticipants(t, e, n, i) {
          return this.fileOperationParticipants.participate(t, e, n, i);
        }
        get hasSaveParticipants() {
          return this.saveParticipants.length > 0;
        }
        addSaveParticipant(t) {
          return this.saveParticipants.addSaveParticipant(t);
        }
        runSaveParticipants(t, e, n, i) {
          return this.saveParticipants.participate(t, e, n, i);
        }
        registerWorkingCopyProvider(t) {
          const e = LPo(this.workingCopyProviders, t);
          return On(e);
        }
        getDirty(t) {
          const e = new Set();
          for (const n of this.workingCopyProviders) for (const i of n(t)) i.isDirty() && e.add(i);
          return Array.from(e);
        }
      }, O1s = Ae([F(0, Vr), F(1, i5), F(2, _n), F(3, rh)], O1s), Cn(NX, O1s, 1);
    }
  })