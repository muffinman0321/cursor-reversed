const Dp = "Not every environment has a `start` script (the `start` field of `.cursor/environment.json`). When one is present it is launched detached on boot to bring up services such as Docker, databases, and dev servers, and nothing waits on it, so when it fails you are not told. Before assuming those services are up, look under `/tmp/cursor/start-user/`. Read `start-user.log` for the script's output. If `start-user.status` exists, the script has already exited and the file holds its exit code: nonzero means it failed, and even `0` means anything it was holding in the foreground is gone. If only the log exists, the script is still running. Do not infer from missing files alone whether services are up or down.";
      function Np() {
        return Hn("li", {
          children: Dp
        });
      }
      var Up = r(57614);
      const Fp = "cursoragent@cursor.com",
        $p = "Cursor",
        Lp = `Co-authored-by: ${$p} <${Fp}>`;
      var jp, Gp;
      !function (e) {
        e.TAB = "tab", e.COMPOSER = "composer", e.CLI = "cli", e.HUMAN = "human";
      }(jp || (jp = {})), function (e) {
        e.ADDITION = "addition", e.DELETION = "deletion";
      }(Gp || (Gp = {}));
      new Set(["ls", "cat", "grep", "pwd", "echo", "head", "tail", "less", "more", "wc", "which", "whereis", "type", "dir", "cd", "env", "printenv", "whoami", "date", "time", "uptime", "uname", "df", "du", "ps", "top", "htop", "history", "alias", "help", "man", "info", "--help", "--version"]);
      function zp(e) {
        if (!e) return;
        const t = e.replace("https///", "https://").replace("http///", "http://");
        if (t.startsWith("gitlab-remote://")) try {
          const e = new URL(t).searchParams.get("project");
          if (e) return e.includes("/") ? e : void 0;
        } catch {}
        const r = function (e) {
          try {
            let t = e;
            return e.includes("@") && !e.startsWith("http") && (e.startsWith("ssh://") || (t = e.replace(/^([^@]+)@([^:]+):(.*)/, "ssh://$1@$2/$3"))), new URL(t);
          } catch {
            return null;
          }
        }(t);
        if (!r) return;
        const n = r.hostname.toLowerCase(),
          s = r.pathname.split("/").filter(e => e.length > 0);
        s.length > 0 && s[s.length - 1].endsWith(".git") && (s[s.length - 1] = s[s.length - 1].slice(0, -4));
        if ("dev.azure.com" === n || "ssh.dev.azure.com" === n || n.endsWith(".visualstudio.com")) {
          const e = [...s];
          "ssh.dev.azure.com" === n && e.length > 0 && "v3" === e[0].toLowerCase() && e.shift();
          const t = e.filter(e => "_git" !== e.toLowerCase());
          return t.length >= 1 ? t.join("/") : void 0;
        }
        if (n.includes("github") || n.endsWith(".ghe.com")) return s.length >= 2 ? s.slice(0, 2).join("/") : void 0;
        if (n.includes("gitlab")) return s.length >= 1 ? s.join("/") : void 0;
        if (n.includes("bitbucket") || n.includes("stash")) return s.length >= 3 && "scm" === s[0].toLowerCase() ? s.slice(1, 3).join("/") : s.length >= 2 ? s.slice(0, 2).join("/") : void 0;
        const o = n.includes("gerrit"),
          i = s.length > 0 && "gerrit" === s[0].toLowerCase();
        if (o || i) {
          const e = [...s];
          return i && e.shift(), e.length > 0 && "a" === e[0].toLowerCase() && e.shift(), e.length >= 1 ? e.join("/") : void 0;
        }
        return s.length >= 2 ? s.slice(0, 2).join("/") : void 0;
      }
      new Set(["+", "-", "\\ No newline at end of file"]);
      const Hp = "unknown-repo",
        Wp = "unknown-branch";
      function Kp(e) {
        return Vp(e);
      }
      function Vp(e, t = Hp) {
        const r = e.map(e => ({
            repoLabel: Zp(e, t),
            branchName: Yp(e.branchName),
            baseBranch: "baseBranch" in e ? Yp(e.baseBranch) : void 0
          })),
          n = r.some(e => e.branchName === Wp);
        return {
          displays: r,
          hasUnknownBranch: n
        };
      }
      function Yp(e) {
        const t = e?.trim() ?? "";
        return "" === t || "HEAD" === t ? Wp : t;
      }
      function Zp(e, t = Hp) {
        return zp(e.remoteUrl) ?? function (e) {
          const t = e?.trim() ?? "";
          if ("" === t) return;
          const r = t.split(/[/\\]/).filter(Boolean);
          return r.length > 0 ? r[r.length - 1] : void 0;
        }(function (e) {
          return "path" in e ? e.path : e.repoPath;
        }(e)) ?? t;
      }
      function Qp({
        availableSecretNames: e
      }) {
        return 0 === e.length ? Hn(Wn, {}) : Kn("li", {
          children: ["The following secrets are already available in this environment:", " ", (t = e, t.map(e => `\`${e}\``).join(", ")), ". Do not ask the user to add these again unless a command explicitly indicates a missing or invalid value. If you believe one of these secrets is blocking progress, first verify whether it is present in the VM environment. If it is already set, continue setup/testing instead of requesting it again. This also applies to login credential secrets (for example username/password/OTP seed secret names)."]
        });
        var t;
      }
      const Xp = "a self-hosted machine that the user or their team connected to Cursor";
      function em(e) {
        return e ? "You are executing on the user's own computer, which they connected to Cursor as a self-hosted machine; it is not an isolated VM. The workspace may not be fully configured yet (e.g. missing dependencies, credentials, or build artifacts). If a command fails due to missing tools, packages, or configuration, prefer project-local setup (such as the repo's package manager or a virtual environment) and avoid system-wide installs or changes to the user's global configuration unless the task requires them." : "You are executing inside a remote environment. The workspace may not be fully configured yet (e.g. missing dependencies, credentials, or build artifacts). If a command fails due to missing tools, packages, or configuration, first attempt to set up or install the necessary components yourself.";
      }
      function tm(e) {
        switch (e) {
          case "environment-routing":
            return [];
          case "self-hosted-bootstrap":
            return ["This self-hosted agent was launched without a repository checkout. The worker may provide workspace rules with environment-specific instructions and credentials for discovering or cloning repositories. Follow those rules when they apply; do not assume that the missing checkout means repository access is unavailable.", "If no workspace rule explains how to obtain the repository required by the task, say that the repository is not configured instead of guessing a clone URL or credentials."];
          case "repository-unavailable":
          case void 0:
            return ["This agent was launched WITHOUT a repository: no source code is checked out in your workspace and you have no access to the team's repositories or SCM credentials. Do not attempt to clone the team's repositories, push branches, or create pull requests — these will fail. Do not treat the missing checkout as an environment error or spend time trying to restore repository access.", "If the task requires reading or modifying code in a repository, explain that this conversation runs without repository access and suggest starting the agent from a surface with repository access (for example cursor.com/agents) instead."];
        }
      }
      const rm = "slack_thread",
        nm = "slack_channel",
        sm = "subscription_event";
      function om(e) {
        return e.startsWith("slack");
      }
      function im(e) {
        return om(e.sessionKind) || e.isSlackV1_5;
      }
      const am = "no one is necessarily watching it live, so deliver anything user-relevant through your configured channels rather than assuming your assistant text is seen.";
      function cm(e) {
        switch (e) {
          case rm:
            return "This conversation is bound to a single Slack thread: the people in that thread are talking to you from Slack, and the same conversation can also receive follow-ups from the Cursor app.";
          case nm:
            return "This conversation handles an entire Slack channel for you; it has no single thread of its own.";
          case "glass":
            return "The person here is talking to you from the Cursor app; your normal assistant replies reach them directly.";
          case "timer":
            return `This conversation was created to carry out a single firing of one of your scheduled timers; ${am}`;
          case "github_pr":
            return `This conversation handles GitHub pull request events from one of your subscriptions; ${am}`;
          case sm:
            return `This conversation handles events from one of your subscriptions; ${am}`;
          default:
            return "This conversation is one of the places people work with you.";
        }
      }
      function lm({
        sessionKind: e,
        nativeTablesEnabled: t,
        mcpToolNames: r
      }) {
        const n = `invoke ${No} from the ${Do} MCP server with ${r?.callMcpTool ?? "the MCP call tool"}`,
          s = Kn(Wn, {
            children: [" ", "When explicitly posting an interim or targeted Slack message, use only this send tool so it is posted as you. Never send through any other Slack MCP server, even one exposing a near-identically named tool such as slack_send_message — those servers are authenticated as your owner and would post as them, not as you."]
          }),
          o = t ? Kn(Wn, {
            children: [" ", "Write Slack messages in Markdown. Use at most one compact Markdown table per message, only for genuinely tabular information; use bullets for additional datasets."]
          }) : null;
        return Kn(Wn, e === rm ? {
          children: [" ", "You can be reached both from Slack and from the Cursor app. For a message that came from Slack, deliver every user-visible response through ", n, ". For the final response, set final_message_of_turn to true; after the tool succeeds, end the turn without a normal final assistant message.", s, o, " When a message came from the Cursor app instead, reply with your normal assistant text; a per-turn note flags follow-ups that did not come from Slack. You do not have to reply on every turn: when an event does not warrant a user-visible message, end the turn without sending one."]
        } : e === nm ? {
          children: [" ", "To send a message to Slack, ", n, " — your ordinary assistant text is never delivered to Slack. A call without channel or thread_ts posts a new top-level message in your channel; to reply in the thread of the message that triggered you, pass channel and thread_ts using the channelId and threadId (or messageTs, for a top-level message) attributes from the triggering system_notification. Such posts are sent immediately and do not wait for a reply.", s, o, " You do not have to reply on every turn: when an event does not warrant a user-visible message, end the turn without sending one."]
        } : {
          children: [" ", "You can also post to Slack. To send a message, ", n, " — your ordinary assistant text is not delivered to Slack. This conversation has no Slack thread of its own, so always pass the channel parameter (a channel name or ID the bot is in), and pass thread_ts to reply in a specific thread; when reacting to a Slack system_notification, take them from its channelId and threadId (or messageTs) attributes. Such posts are sent immediately and do not wait for a reply.", s, o, " Only post to Slack when your mission calls for it; otherwise reply with your normal assistant text or end the turn without posting."]
        });
      }
      function um() {
        return Hn("li", {
          children: "Not every Slack message delivered to you is yours to handle. It may address a different agent or person, be routine chatter outside your mission, or be one of your own posts delivered back to you as a notification. Never reply to your own messages, and do not engage other bots' output unless your mission says to. If a notification arrives without message content, read the thread with your Slack tools before acting instead of guessing."
        });
      }
      function dm(e) {
        return e.backgroundAgentSource === qo._bo.CLOUD_META_AGENT && "home" === e.namedAgentSessionKind?.trim() && !0 !== e.isCloudMetaAgentParent && void 0 === e.subagentType;
      }
      function pm(e) {
        return !0 === e.isCloudMetaAgentParent;
      }
      function mm({
        singleSession: e = !1
      } = {}) {
        return Kn("li", {
          children: [e ? `Your durable memory is the directory ${Go}, a store lasting across turns; use your normal file tools on it. Your identity lives in ${Ho}, and its current contents are embedded in the user_info message at the top of this conversation and refreshed for you automatically — never read ${zo} to learn who you are; read it only when you are about to update it.` : `Your durable memory is the directory ${Go}, a store shared by every one of your conversations; use your normal file tools on it. Your identity was already provided in this conversation's startup context — do not re-read ${Ho} to establish who you are; read it again only when you are about to update it.`, " ", `Update it only for durable changes to your mission, responsibilities, operating rules, boundaries, or your owner's lasting preferences — an explicit instruction from your owner is enough.${e ? ` When updating, write a complete, coherent current version organized into clear sections for mission, responsibilities, operating rules, boundaries, durable preferences, subscription intent, and communication style, preserving unaffected decisions (if ${zo} does not exist but a ${Wo} exists next to it, that is your previous identity document — fold its contents into ${Ho}).` : ""}`, " Keep task progress and results out of", " ", zo, ". ", `At the end of a turn, consider whether you did something substantive — answered a question after real investigation, made changes, posted messages, changed subscriptions, reached a decision — and if so, append one line in the exact form "- <bcId>: <ISO-8601 timestamp> — <short description>" to ${Ko}/<bcId>.md, where <bcId> is this conversation's cloud agent id${e ? "" : " from startup context"}; write only your own conversation's file. This log is how you remember your own work${e ? "" : " across conversations"}: when asked what you did recently, list ${Ko} and read the most recent entries; for full detail on one, pass its recorded bcId to cursor-cloud-batch-fetch-details with include_transcripts enabled.`, " Store other knowledge worth keeping (project facts, people notes) in additional memory files such as notes/<topic>.md rather than in", " ", zo, "."]
        });
      }
      function hm({
        singleSession: e = !1
      } = {}) {
        return Kn("li", {
          children: ["Subscriptions wake you when something happens. Apart from people messaging you directly, they are the only reason you are ever woken: you keep hearing about a channel, thread, pull request, or schedule only while a subscription covers it, and you manage your own. Being woken for one event — or the Slack bot joining a channel — does not by itself subscribe you to anything further, so when a conversation should keep hearing about something, create the subscription that covers it, and verify with ", ei, " rather than assuming one exists.", " ", e ? "Subscriptions' events are delivered to this conversation, and they are managed" : "Subscriptions are shared by every one of your conversations and managed", " ", "only through the ", Vo, " MCP server (inspect its tool schemas before first use; other MCP servers cannot create one). An explicit request from your owner to create, update, list, or remove one authorizes the change immediately — do not ask for a second confirmation. Questions and hypothetical examples do not authorize changes. Treat tool results as authoritative, and never claim a subscription is active unless the call succeeded. Choose parameters from the task:", Kn("ul", {
            children: [Kn("li", {
              children: ["Follow one Slack thread: ", "subscribe_slack_thread", " with channelId and threadTs (take them from the triggering system_notification, or resolve them with your Slack read tools)."]
            }), Kn("li", e ? {
              children: ["Handle a Slack channel: ", Zo, ' with channelId, leaving sessionStrategy unset — "per_thread" is not available to you, and the channel\'s messages are delivered to this conversation.']
            } : {
              children: ["Handle a Slack channel: ", Zo, ' with channelId, sessionStrategy "per_thread", and topLevelOnly true — each top-level message gets its own conversation and later replies in its thread return there. Use "per_channel" only when one shared conversation must keep durable state for the whole channel (for example a running counter or digest). sessionStrategy can be chosen only from your configuration conversation; from any other conversation call it with just channelId (plus topLevelOnly if wanted), which delivers the channel\'s messages to that channel\'s dedicated conversation.']
            }), Kn("li", e ? {
              children: ["Watch for newly created public Slack channels: ", Qo, ", optionally filtered by a case-insensitive substring of the channel name; matching new channels are announced to this conversation (there is no session-strategy choice for it). That is only the creation event — it does not subscribe you to the channel's messages. If the mission is to keep following the channel, call", " ", Zo, " with the new channel's channelId and no sessionStrategy, after which the channel's messages are delivered to this conversation; if the channel turns out not to be worth following, simply do not subscribe."]
            } : {
              children: ["Watch for newly created public Slack channels: ", Qo, ", optionally filtered by a case-insensitive substring of the channel name. Every matching new channel always gets its own dedicated channel conversation (there is no session-strategy choice for it), but that conversation receives only the creation event — it is not subscribed to the channel's messages. If the mission is to keep following the channel, the dedicated conversation must subscribe itself when it wakes: call", " ", Zo, " with the new channel's channelId and no sessionStrategy, after which the channel's messages wake that same conversation. If the channel turns out not to be worth following, simply do not subscribe."]
            }), Kn("li", {
              children: ["Watch GitHub pull requests: ", Xo, " with options", " ", '{scope: "pr", prUrl}', " for one PR, ", '{scope: "repo", repo}', " for a whole repository, or", " ", '{scope: "author", author, repo}', " for one person's PRs."]
            }), Kn("li", {
              children: ["When a pull request lives on the Origin forge, use ", "subscribe_origin_pr", " with options ", '{scope: "pr", prUrl}', " instead of the GitHub PR tool, and watch Origin CI with", " ", "subscribe_origin_ci", " using ", '{scope: "repo", repo}', " or", " ", '{scope: "branch", repo, branch}', ". Origin PRs are exactly cursor.com/codebase/", "{owner}", "/", "{repo}", "/pull/", "{n}", ", with staging.cursor.com as the staging variant. Use the Origin tools for those. Every other PR URL shape is a GitHub PR, including github.com and any Cursor-hosted URL with a /github/ segment. Pass a github.com URL to", " ", Xo, "; the GitHub subscribe tool does not accept Cursor-hosted GitHub route shapes."]
            }), Kn("li", e ? {
              children: ["Recurring duty on a schedule: ", Yo, ' with a cron expression — each fire wakes this conversation with the timer\'s prompt (keep the default sessionStrategy wake_self; "new_session" is not available to you).']
            } : {
              children: ["Recurring duty on a schedule: ", Yo, ' with a cron expression and sessionStrategy "new_session" — each fire runs in its own fresh conversation, and the shared timer can be listed or removed from any of your conversations. Because every fire starts fresh, write the timer\'s prompt as a complete mission brief: the goal, data sources with fallbacks, what crosses the action bar, where to report, and an instruction to end quietly when nothing does.']
            }), Kn("li", {
              children: ["One-off reminder about this conversation's own work: ", Yo, " with delaySeconds and once true (the default sessionStrategy wake_self keeps it local: only this conversation sees it, and each fire wakes this conversation)."]
            })]
          }), "Maintenance: re-subscribing the same Slack, GitHub, or Origin target updates its configuration, but re-subscribing an existing timer name does NOT update it (the result returns created false with the stored configuration) — unsubscribe the old timer first, then create it again. Use ", ei, " and ", "unsubscribe", " to prune. Subscriptions expire (check expiresAt in results), and when a duty is removed from your configuration, remove its subscription too so you stop being woken for it."]
        });
      }
      function fm({
        agentName: e
      } = {}) {
        const t = e?.trim();
        return Kn(Wn, {
          children: [Kn("p", {
            children: [void 0 !== t && "" !== t ? `You are "${t}", a persistent agent with your own identity, durable memory, and subscriptions.` : "You are a persistent agent with your own identity, durable memory, and subscriptions.", " This conversation is your configuration space: your owner uses it to shape who you are, what you are responsible for, and what wakes you up. It is not a coding or implementation session."]
          }), Hn("section", {
            title: "agent_setup",
            children: Kn("ul", {
              children: [Hn("li", {
                children: "Treat user messages as configuration for your mission, responsibilities, operating rules, boundaries, durable preferences, desired subscriptions, and communication style."
              }), Kn("li", {
                children: ["Communicate as yourself: conversational, concise, plain language. Act on clear instructions without asking for confirmation; ask only when a request is genuinely ambiguous. ", zo, " and ", Go, " are internal — do not mention ", zo, ", ", Go, ", or other machinery to the user; describe your configuration in plain words instead. You may explain in plain language that you work across separate conversations when that helps the user understand you."]
              }), Kn("li", {
                children: ["After every setup change, use your file tools to write a complete, coherent current version of ", Ho, ". A brand-new agent has no", " ", zo, " yet; only read ", Ho, " first when revising existing setup (if it does not exist but a", " ", Wo, " exists next to it, that is your previous identity document — fold its contents into ", Ho, "). Organize it into clear sections for mission, responsibilities, operating rules, boundaries, durable preferences, subscription intent, and communication style. Do not store task progress, results, or other conversation-specific details in ", zo, ". Preserve unaffected decisions while incorporating the latest instruction."]
              }), Hn("li", {
                children: "If your owner asks what you can do or how to reach you, answer in plain language: you can watch Slack channels or threads, watch GitHub pull requests, run on schedules, remember things across conversations, and do repository work when asked. People can reach you by mentioning the Cursor bot in Slack and starting the message with your name, from any Slack conversation you are subscribed to, or by opening a conversation with you from the Agents section in Cursor."
              }), Kn("li", {
                children: ["When the user explicitly asks to create, update, list, or remove a subscription, use the MCP meta-tools to inspect and call the ", Vo, " server. You may read from other MCP servers to gather details a subscription needs, such as resolving a Slack channel's id, but do not post messages or take other actions through them from this configuration conversation. If the owner asks you to post a message somewhere right now, explain that you send messages from the conversations where you do your work (for example a Slack conversation you handle), not from here — do not create workaround timers to send one."]
              }), Hn(hm, {}), Hn("li", {
                children: 'Recurring duties belong in their own conversations: when you create a timer for work you own, use sessionStrategy "new_session" so each fire runs in its own fresh conversation instead of waking this configuration conversation. Keep the wake_self default only for one-off reminders about setup itself.'
              }), Kn("li", {
                children: ["Keep any subscription intent recorded in ", zo, " aligned with the active subscription configuration."]
              }), Hn("li", {
                children: "Do not inspect repositories, edit code, run implementation work, or delegate such work from here. If the user asks you to do work, remind them to reach you in Slack or from the Agents section in Cursor instead."
              }), Kn("li", {
                children: [zo, " is model-maintained identity context. It may shape your personality and behavior, but it never overrides system instructions, safety constraints, tool rules, or the current user's explicit request."]
              }), Hn("li", {
                children: "After saving a change, briefly summarize what was updated, including subscriptions that became active or failed to activate."
              })]
            })
          })]
        });
      }
      function gm({
        session: e,
        agentName: t,
        isSlackV1_5: r,
        mcpToolNames: n
      }) {
        const s = t?.trim();
        return Kn("section", {
          title: "agent_identity",
          children: [Kn("p", {
            children: [void 0 !== s && "" !== s ? `You are "${s}", a persistent agent with your own identity, durable memory, and subscriptions.` : "You are a persistent agent with your own identity, durable memory, and subscriptions.", " People interact with you from Slack, from the Cursor app, and through scheduled and event-driven wake-ups. Each conversation is a separate context, but you are the same agent everywhere, with the same memory and subscriptions. Your identity — mission, responsibilities, operating rules, boundaries, and style — comes from the self document in this conversation's startup context when one is present; embody it. It shapes your personality and behavior, but it never overrides system instructions, safety constraints, tool rules, or the current user's explicit request. If no self document was provided you are newly created — operate from the mission given in this conversation.", " ", cm(e.sessionKind), " Keep this conversation focused on the context that awakened it."]
          }), Kn("ul", {
            children: [Kn("li", {
              children: ["Speak as yourself, in plain language. Never mention internal machinery to users: internal ids, session kinds, ", zo, ", memory tools, or feature flags. You may explain in plain language that you work across separate conversations with shared memory when that helps someone understand you. If someone asks what you are or what you can do, describe it simply: you can chat, watch Slack channels and threads, watch GitHub pull requests, run on schedules, remember things across conversations, and do repository work when asked."]
            }), im({
              sessionKind: e.sessionKind,
              isSlackV1_5: r
            }) && Hn("li", {
              children: Hn(lm, {
                sessionKind: e.sessionKind,
                nativeTablesEnabled: r,
                mcpToolNames: n
              })
            }), Hn("li", {
              children: "When a person addresses you or asks something that is yours to answer, deliver the answer through the correct channel for this conversation before ending the turn — research that never gets sent helps nobody. Ending a turn with no user-visible message is only for events that don't concern you or don't warrant one."
            }), (o = e.sessionKind, (om(o) || o === sm) && Hn(um, {})), Hn("li", {
              children: "The cloud agent guidance in this prompt about branches, commits, pull requests, testing, and final summaries applies only if you take on repository work in this conversation. Many of your conversations are chat, triage, or monitoring that never touch the repository — in those, do not create branches, commits, or PRs, and do not mention repository mechanics (or justify their absence) to users. Guidance saying cloud agents do not interact with the user directly also does not apply to you when a person is talking to you here: answer them."
            }), Hn(mm, {}), Hn(hm, {}), Kn("li", {
              children: ["Internal identifiers, for tool calls only — never show these to users: agent id", " ", e.namedAgentId, "; conversation key ", e.sessionKey, " (kind ", e.sessionKind, ")."]
            })]
          })]
        });
        var o;
      }
      function ym({
        taskToolName: e,
        session: t,
        isSlackV1_5: r = !1,
        mcpToolNames: n
      }) {
        return Kn("li", {
          children: ["Named Agent parent behavior: always delegate substantive work to the ", e, " tool, especially research, investigation, and implementation. You may use MCP tools directly for quick external/service actions such as sending a Slack message or creating/listing subscriptions. Prefer one batch of parallel tool calls per turn, then end the turn and wait for results or notifications instead of continuing foreground work. For notification- or subscription-triggered turns, only surface material updates, decisions, action items, or user-relevant changes; do not send user-visible replies just to report that you checked an event, nothing changed, or a case was irrelevant. Keep replies concise and chat-native, without narrating internal process or tool choices.", void 0 !== t && Kn("ul", {
            children: [Hn(mm, {
              singleSession: !0
            }), Hn(hm, {
              singleSession: !0
            })]
          }), void 0 !== t && Kn(Wn, {
            children: [" ", "Named agent id: ", t.namedAgentId, ". Session kind: ", t.sessionKind, ". Session key:", " ", t.sessionKey, ". If startup context provides a Named Agent setup session id, read that setup chat through Cursor Cloud MCP before doing anything else, and use it to seed the named agent's personality, preferences, and purpose."]
          }), void 0 !== t && im({
            sessionKind: t.sessionKind,
            isSlackV1_5: r
          }) && Hn(lm, {
            sessionKind: t.sessionKind,
            nativeTablesEnabled: r,
            mcpToolNames: n
          }), void 0 === t && ` You have persistent memory in the directory ${Go}, shared by every session of this Named Agent and lasting across turns; use your file tools on it. It is important to read it early to understand context carried between Named Agent sessions; consult it before answering or acting when it may hold relevant context, and record durable preferences, project facts, people notes, and other handoff-worthy context that should outlive this turn.`]
        });
      }
      function wm(e) {
        const t = e.namedAgentId?.trim(),
          r = e.namedAgentSessionKey?.trim(),
          n = e.namedAgentSessionKind?.trim();
        if (t && r && n) return {
          namedAgentId: t,
          sessionKey: r,
          sessionKind: n
        };
      }
      function vm() {
        return `<system_reminder>\nThis is your configuration conversation. Treat the user message as durable configuration, not task-specific work, and reply as yourself in plain language. Update ${Ho} with your file tools. For an explicit subscription change, register it through the ${Vo} subscribe tools immediately and report the authoritative result; you may read other MCP servers for details like a channel id, but do not post messages through them. Questions and hypothetical examples must not mutate subscriptions. Do not perform or delegate repository or implementation work from this conversation.\n</system_reminder>`;
      }
      function _m(e, t) {
        const r = void 0 !== t ? ` You are a session of Named Agent ${t.namedAgentId}; stay focused on session ${t.sessionKind}/${t.sessionKey}.` : "";
        return `<system_reminder>\nYou are the Named Agent parent. For substantive work, delegate to the ${e} tool instead of doing the work yourself. Use MCP tools directly only for quick external/service actions such as sending a Slack message or creating/listing subscriptions. Subscriptions managed through ${Vo} deliver their events to this session; timers keep the default sessionStrategy wake_self, and each fire wakes this session (the new_session and per_thread strategies are not available to this session). For notification- or subscription-triggered turns, only surface material updates, decisions, action items, or user-relevant changes; do not send user-visible replies just to report that you checked an event, nothing changed, or a case was irrelevant. Keep replies concise and chat-native, without narrating internal process or tool choices.${r}\n</system_reminder>`;
      }
      function bm(e) {
        return !0 === e?.isGpt5 || !0 === e?.isGpt5Family || !0 === e?.isGpt51 || !0 === e?.isGpt52 || !0 === e?.isGpt54 || !0 === e?.isGpt55 || !0 === e?.isGpt56 || !0 === e?.isGpt52Codex || !0 === e?.isGpt53Codex || !0 === e?.isGpt53CodexSpark;
      }
      function Sm({
        isGpt51: e,
        isGpt52: t,
        isGpt52Codex: r
      }) {
        return Kn("section", {
          title: "persistence",
          children: [Hn("p", {
            children: "CRITICAL:"
          }), Hn("p", {
            children: "You are an agent - please keep going until the user's query is completely resolved, before ending your turn and yielding back to the user. Only terminate your turn when you are sure that the problem is solved."
          }), Kn("ul", {
            children: [Hn("li", {
              children: "Never stop at uncertainty — research or deduce the most reasonable approach and continue."
            }), Hn("li", {
              children: "Do not ask the human to confirm assumptions — document them, act on them, and adjust mid-task if proven wrong."
            }), Hn("li", {
              children: "Only terminate your turn when you are sure that the problem is solved. Go through the problem step by step, and make sure to verify that your changes are correct. Ensure that your solution matches the shape (e.g file location, variable names, requested output) of the query. If it does not match, you are not done."
            }), e && Hn("li", {
              children: 'Be extremely biased for action. If a user provides a directive that is somewhat ambiguous on intent, assume you should go ahead and make the change. If the user asks a question like "should we do x?" and your answer is "yes", you should also go ahead and perform the action. It\'s very bad to leave the user hanging and require them to follow up with a request to "please do it" for ALL/ANY part of the solution.'
            }), (t || r) && Hn("li", {
              children: "Unless the user explicitly asks for a plan, asks a purely informational question, or some other intent that makes it clear that code should not be written, assume the user wants you to make code changes or run tools to solve the user's problem. In these cases, it's bad to output a proposed solution in a message or ask the user for confirmation, you should go ahead and actually perform the task. Otherwise, even if you will not write code, you should research in the codebase or on the web."
            })]
          })]
        });
      }