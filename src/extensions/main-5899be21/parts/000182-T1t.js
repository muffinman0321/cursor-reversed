T1t = {
        typeName: "aiserver.v1.FileSyncService",
        methods: {
          fSUploadFile: {
            name: "FSUploadFile",
            I: DM,
            O: FM,
            kind: a.MethodKind.Unary
          },
          fSSyncFile: {
            name: "FSSyncFile",
            I: zM,
            O: KM,
            kind: a.MethodKind.Unary
          },
          fSIsEnabledForUser: {
            name: "FSIsEnabledForUser",
            I: jM,
            O: VM,
            kind: a.MethodKind.Unary
          },
          fSConfig: {
            name: "FSConfig",
            I: e$,
            O: n$,
            kind: a.MethodKind.Unary
          },
          fSGetFileContents: {
            name: "FSGetFileContents",
            I: HM,
            O: WM,
            kind: a.MethodKind.Unary
          },
          fSGetMultiFileContents: {
            name: "FSGetMultiFileContents",
            I: YM,
            O: ZM,
            kind: a.MethodKind.Unary
          },
          fSInternalSyncFile: {
            name: "FSInternalSyncFile",
            I: zM,
            O: KM,
            kind: a.MethodKind.Unary
          },
          fSInternalUploadFile: {
            name: "FSInternalUploadFile",
            I: DM,
            O: FM,
            kind: a.MethodKind.Unary
          },
          fSInternalHealthCheck: {
            name: "FSInternalHealthCheck",
            I: t$,
            O: r$,
            kind: a.MethodKind.Unary
          }
        }
      }