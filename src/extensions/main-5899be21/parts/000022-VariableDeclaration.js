const t = [1, {}],
            r = [2, {}],
            e = [1, {
              com: t,
              edu: t,
              gov: t,
              net: t,
              org: t
            }],
            n = [1, {
              com: t,
              edu: t,
              gov: t,
              mil: t,
              net: t,
              org: t
            }],
            s = [0, {
              "*": r
            }],
            i = [2, {
              s
            }],
            o = [0, {
              relay: r
            }],
            a = [2, {
              id: r
            }],
            u = [1, {
              gov: t
            }],
            c = [0, {
              "transfer-webapp": r
            }],
            l = [0, {
              notebook: r,
              studio: r
            }],
            m = [0, {
              labeling: r,
              notebook: r,
              studio: r
            }],
            d = [0, {
              notebook: r
            }],
            f = [0, {
              labeling: r,
              notebook: r,
              "notebook-fips": r,
              studio: r
            }],
            p = [0, {
              notebook: r,
              "notebook-fips": r,
              studio: r,
              "studio-fips": r
            }],
            h = [0, {
              "*": t
            }],
            g = [1, {
              co: r
            }],
            _ = [0, {
              objects: r
            }],
            y = [2, {
              nodes: r
            }],
            w = [0, {
              my: s
            }],
            J = [0, {
              s3: r,
              "s3-accesspoint": r,
              "s3-website": r
            }],
            S = [0, {
              s3: r,
              "s3-accesspoint": r
            }],
            B = [0, {
              direct: r
            }],
            q = [0, {
              "webview-assets": r
            }],
            b = [0, {
              vfs: r,
              "webview-assets": r
            }],
            v = [0, {
              "execute-api": r,
              "emrappui-prod": r,
              "emrnotebooks-prod": r,
              "emrstudio-prod": r,
              dualstack: J,
              s3: r,
              "s3-accesspoint": r,
              "s3-object-lambda": r,
              "s3-website": r,
              "aws-cloud9": q,
              cloud9: b
            }],
            k = [0, {
              "execute-api": r,
              "emrappui-prod": r,
              "emrnotebooks-prod": r,
              "emrstudio-prod": r,
              dualstack: S,
              s3: r,
              "s3-accesspoint": r,
              "s3-object-lambda": r,
              "s3-website": r,
              "aws-cloud9": q,
              cloud9: b
            }],
            P = [0, {
              "execute-api": r,
              "emrappui-prod": r,
              "emrnotebooks-prod": r,
              "emrstudio-prod": r,
              dualstack: J,
              s3: r,
              "s3-accesspoint": r,
              "s3-object-lambda": r,
              "s3-website": r,
              "analytics-gateway": r,
              "aws-cloud9": q,
              cloud9: b
            }],
            I = [0, {
              "execute-api": r,
              "emrappui-prod": r,
              "emrnotebooks-prod": r,
              "emrstudio-prod": r,
              dualstack: J,
              s3: r,
              "s3-accesspoint": r,
              "s3-object-lambda": r,
              "s3-website": r
            }],
            T = [0, {
              s3: r,
              "s3-accesspoint": r,
              "s3-accesspoint-fips": r,
              "s3-fips": r,
              "s3-website": r
            }],
            x = [0, {
              "execute-api": r,
              "emrappui-prod": r,
              "emrnotebooks-prod": r,
              "emrstudio-prod": r,
              dualstack: T,
              s3: r,
              "s3-accesspoint": r,
              "s3-accesspoint-fips": r,
              "s3-fips": r,
              "s3-object-lambda": r,
              "s3-website": r,
              "aws-cloud9": q,
              cloud9: b
            }],
            E = [0, {
              "execute-api": r,
              "emrappui-prod": r,
              "emrnotebooks-prod": r,
              "emrstudio-prod": r,
              dualstack: T,
              s3: r,
              "s3-accesspoint": r,
              "s3-accesspoint-fips": r,
              "s3-deprecated": r,
              "s3-fips": r,
              "s3-object-lambda": r,
              "s3-website": r,
              "analytics-gateway": r,
              "aws-cloud9": q,
              cloud9: b
            }],
            R = [0, {
              "execute-api": r,
              "emrappui-prod": r,
              "emrnotebooks-prod": r,
              "emrstudio-prod": r,
              dualstack: [0, {
                s3: r,
                "s3-accesspoint": r,
                "s3-accesspoint-fips": r,
                "s3-fips": r
              }],
              s3: r,
              "s3-accesspoint": r,
              "s3-accesspoint-fips": r,
              "s3-fips": r,
              "s3-object-lambda": r,
              "s3-website": r
            }],
            C = [0, {
              auth: r
            }],
            U = [0, {
              auth: r,
              "auth-fips": r
            }],
            A = [0, {
              "auth-fips": r
            }],
            O = [0, {
              apps: r
            }],
            N = [0, {
              paas: r
            }],
            M = [2, {
              eu: r
            }],
            $ = [0, {
              app: r
            }],
            D = [0, {
              site: r
            }],
            F = [1, {
              com: t,
              edu: t,
              net: t,
              org: t
            }],
            L = [0, {
              j: r
            }],
            G = [0, {
              dyn: r
            }],
            z = [1, {
              co: t,
              com: t,
              edu: t,
              gov: t,
              net: t,
              org: t
            }],
            K = [0, {
              p: r
            }],
            j = [0, {
              user: r
            }],
            V = [0, {
              shop: r
            }],
            H = [0, {
              cdn: r
            }],
            W = [0, {
              cust: r,
              reservd: r
            }],
            Q = [0, {
              cust: r
            }],
            Y = [0, {
              s3: r
            }],
            X = [1, {
              biz: t,
              com: t,
              edu: t,
              gov: t,
              info: t,
              net: t,
              org: t
            }],
            Z = [0, {
              ipfs: r
            }],
            tt = [1, {
              framer: r
            }],
            rt = [0, {
              forgot: r
            }],
            et = [1, {
              gs: t
            }],
            nt = [0, {
              nes: t
            }],
            st = [1, {
              k12: t,
              cc: t,
              lib: t
            }],
            it = [1, {
              cc: t,
              lib: t
            }];