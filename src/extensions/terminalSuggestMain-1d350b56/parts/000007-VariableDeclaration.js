var Ho = {
    name: "wget",
    description: "A non-interactive network retriever",
    args: {
      isVariadic: !0,
      name: "url",
      description: "The url(s) to retrieve"
    },
    options: [{
      name: ["-V", "--version"],
      description: "Display the version of Wget and exit"
    }, {
      name: ["-h", "--help"],
      description: "Print this help"
    }, {
      name: ["-b", "--background"],
      description: "Go to background after startup"
    }, {
      name: ["-e", "--execute=COMMAND"],
      description: "Execute a `.wgetrc'-style command"
    }, {
      name: ["-o", "--output-file=FILE"],
      description: "Log messages to FILE"
    }, {
      name: ["-a", "--append-output=FILE"],
      description: "Append messages to FILE"
    }, {
      name: ["-q", "--quiet"],
      description: "Quiet (no output)"
    }, {
      name: ["-v", "--verbose"],
      description: "Be verbose (this is the default)"
    }, {
      name: ["-nv", "--no-verbose"],
      description: "Turn off verboseness, without being quiet"
    }, {
      name: "--report-speed=TYPE",
      description: "Output bandwidth as TYPE.  TYPE can be bits"
    }, {
      name: ["-i", "--input-file=FILE"],
      description: "Download URLs found in local or external FILE"
    }, {
      name: ["-F", "--force-html"],
      description: "Treat input file as HTML"
    }, {
      name: ["-B", "--base=URL"],
      description: "Resolves HTML input-file links (-i -F) relative to URL"
    }, {
      name: "--config=FILE",
      description: "Specify config file to use"
    }, {
      name: "--no-config",
      description: "Do not read any config file"
    }, {
      name: "--rejected-log=FILE",
      description: "Log reasons for URL rejection to FILE"
    }, {
      name: ["-t", "--tries=NUMBER"],
      description: "Set number of retries to NUMBER (0 unlimits)"
    }, {
      name: "--retry-connrefused",
      description: "Retry even if connection is refused"
    }, {
      name: "--retry-on-http-error",
      description: "Comma-separated list of HTTP errors to retry"
    }, {
      name: ["-O", "--output-document=FILE"],
      description: "Write documents to FILE"
    }, {
      name: ["-nc", "--no-clobber"],
      description: "Skip downloads that would download to existing files (overwriting them)"
    }, {
      name: "--no-netrc",
      description: "Don't try to obtain credentials from .netrc"
    }, {
      name: ["-c", "--continue"],
      description: "Resume getting a partially-downloaded file"
    }, {
      name: "--start-pos=OFFSET",
      description: "Start downloading from zero-based position OFFSET"
    }, {
      name: "--progress=TYPE",
      description: "Select progress gauge type"
    }, {
      name: "--show-progress",
      description: "Display the progress bar in any verbosity mode"
    }, {
      name: ["-N", "--timestamping"],
      description: "Don't re-retrieve files unless newer than local"
    }, {
      name: ["-S", "--server-response"],
      description: "Print server response"
    }, {
      name: "--spider",
      description: "Don't download anything"
    }, {
      name: ["-T", "--timeout=SECONDS"],
      description: "Set all timeout values to SECONDS"
    }, {
      name: "--dns-timeout=SECS",
      description: "Set the DNS lookup timeout to SECS"
    }, {
      name: "--connect-timeout=SECS",
      description: "Set the connect timeout to SECS"
    }, {
      name: "--read-timeout=SECS",
      description: "Set the read timeout to SECS"
    }, {
      name: ["-w", "--wait=SECONDS"],
      description: "Wait SECONDS between retrievals"
    }, {
      name: "--waitretry=SECONDS",
      description: "Wait 1..SECONDS between retries of a retrieval"
    }, {
      name: "--random-wait",
      description: "Wait from 0.5*WAIT...1.5*WAIT secs between retrievals"
    }, {
      name: "--no-proxy",
      description: "Explicitly turn off proxy"
    }, {
      name: ["-Q", "--quota=NUMBER"],
      description: "Set retrieval quota to NUMBER"
    }, {
      name: "--bind-address=ADDRESS",
      description: "Bind to ADDRESS (hostname or IP) on local host"
    }, {
      name: "--limit-rate=RATE",
      description: "Limit download rate to RATE"
    }, {
      name: "--no-dns-cache",
      description: "Disable caching DNS lookups"
    }, {
      name: "--restrict-file-names=OS",
      description: "Restrict chars in file names to ones OS allows"
    }, {
      name: "--ignore-case",
      description: "Ignore case when matching files/directories"
    }, {
      name: ["-4", "--inet4-only"],
      description: "Connect only to IPv4 addresses"
    }, {
      name: ["-6", "--inet6-only"],
      description: "Connect only to IPv6 addresses"
    }, {
      name: "--user=USER",
      description: "Set both ftp and http user to USER"
    }, {
      name: "--password=PASS",
      description: "Set both ftp and http password to PASS"
    }, {
      name: "--ask-password",
      description: "Prompt for passwords"
    }, {
      name: "--no-iri",
      description: "Turn off IRI support"
    }, {
      name: "--local-encoding=ENC",
      description: "Use ENC as the local encoding for IRIs"
    }, {
      name: "--remote-encoding=ENC",
      description: "Use ENC as the default remote encoding"
    }, {
      name: "--unlink",
      description: "Remove file before clobber"
    }, {
      name: "--xattr",
      description: "Turn on storage of metadata in extended file attributes"
    }, {
      name: ["-nd", "--no-directories"],
      description: "Don't create directories"
    }, {
      name: ["-x", "--force-directories"],
      description: "Force creation of directories"
    }, {
      name: ["-nH", "--no-host-directories"],
      description: "Don't create host directories"
    }, {
      name: "--protocol-directories",
      description: "Use protocol name in directories"
    }, {
      name: ["-P", "--directory-prefix=PREFIX"],
      description: "Save files to PREFIX/"
    }, {
      name: "--cut-dirs=NUMBER",
      description: "Ignore NUMBER remote directory components"
    }, {
      name: "--http-user=USER",
      description: "Set http user to USER"
    }, {
      name: "--http-password=PASS",
      description: "Set http password to PASS"
    }, {
      name: "--no-cache",
      description: "Disallow server-cached data"
    }, {
      name: ["-E", "--adjust-extension"],
      description: "Save HTML/CSS documents with proper extensions"
    }, {
      name: "--ignore-length",
      description: "Ignore 'Content-Length' header field"
    }, {
      name: "--header=STRING",
      description: "Insert STRING among the headers"
    }, {
      name: "--compression=TYPE",
      description: "Choose compression, one of auto, gzip and none. (default: none)"
    }, {
      name: "--max-redirect",
      description: "Maximum redirections allowed per page"
    }, {
      name: "--proxy-user=USER",
      description: "Set USER as proxy username"
    }, {
      name: "--proxy-password=PASS",
      description: "Set PASS as proxy password"
    }, {
      name: "--referer=URL",
      description: "Include 'Referer: URL' header in HTTP request"
    }, {
      name: "--save-headers",
      description: "Save the HTTP headers to file"
    }, {
      name: ["-U", "--user-agent=AGENT"],
      description: "Identify as AGENT instead of Wget/VERSION"
    }, {
      name: "--no-http-keep-alive",
      description: "Disable HTTP keep-alive (persistent connections)"
    }, {
      name: "--no-cookies",
      description: "Don't use cookies"
    }, {
      name: "--load-cookies=FILE",
      description: "Load cookies from FILE before session"
    }, {
      name: "--save-cookies=FILE",
      description: "Save cookies to FILE after session"
    }, {
      name: "--keep-session-cookies",
      description: "Load and save session (non-permanent) cookies"
    }, {
      name: "--post-data=STRING",
      description: "Use the POST method; send STRING as the data"
    }, {
      name: "--post-file=FILE",
      description: "Use the POST method; send contents of FILE"
    }, {
      name: "--method=HTTPMethod",
      description: 'Use method "HTTPMethod" in the request'
    }, {
      name: "--body-data=STRING",
      description: "Send STRING as data. --method MUST be set"
    }, {
      name: "--body-file=FILE",
      description: "Send contents of FILE. --method MUST be set"
    }, {
      name: "--content-on-error",
      description: "Output the received content on server errors"
    }, {
      name: "--secure-protocol=PR",
      description: "Choose secure protocol, one of auto, SSLv2,"
    }, {
      name: "--https-only",
      description: "Only follow secure HTTPS links"
    }, {
      name: "--no-check-certificate",
      description: "Don't validate the server's certificate"
    }, {
      name: "--certificate=FILE",
      description: "Client certificate file"
    }, {
      name: "--certificate-type=TYPE",
      description: "Client certificate type, PEM or DER"
    }, {
      name: "--private-key=FILE",
      description: "Private key file"
    }, {
      name: "--private-key-type=TYPE",
      description: "Private key type, PEM or DER"
    }, {
      name: "--ca-certificate=FILE",
      description: "File with the bundle of CAs"
    }, {
      name: "--ca-directory=DIR",
      description: "Directory where hash list of CAs is stored"
    }, {
      name: "--crl-file=FILE",
      description: "File with bundle of CRLs"
    }, {
      name: "--ciphers=STR",
      description: "Set the priority string (GnuTLS) or cipher list string (OpenSSL) directly"
    }, {
      name: ["-r", "--recursive"],
      description: "Specify recursive download"
    }, {
      name: ["-l", "--level=NUMBER"],
      description: "Maximum recursion depth (inf or 0 for infinite)"
    }, {
      name: "--delete-after",
      description: "Delete files locally after downloading them"
    }, {
      name: ["-k", "--convert-links"],
      description: "Make links in downloaded HTML or CSS point to local files"
    }, {
      name: ["-K", "--backup-converted"],
      description: "Before converting file X, back up as X.orig"
    }, {
      name: ["-m", "--mirror"],
      description: "Shortcut for -N -r -l inf --no-remove-listing"
    }, {
      name: ["-p", "--page-requisites"],
      description: "Get all images, etc. needed to display HTML page"
    }, {
      name: ["-A", "--accept=LIST"],
      description: "Comma-separated list of accepted extensions"
    }, {
      name: ["-R", "--reject=LIST"],
      description: "Comma-separated list of rejected extensions"
    }, {
      name: "--accept-regex=REGEX",
      description: "Regex matching accepted URLs"
    }, {
      name: "--reject-regex=REGEX",
      description: "Regex matching rejected URLs"
    }, {
      name: "--regex-type=TYPE",
      description: "Regex type (posix)"
    }, {
      name: ["-D", "--domains=LIST"],
      description: "Comma-separated list of accepted domains"
    }, {
      name: "--exclude-domains=LIST",
      description: "Comma-separated list of rejected domains"
    }, {
      name: "--follow-ftp",
      description: "Follow FTP links from HTML documents"
    }, {
      name: "--follow-tags=LIST",
      description: "Comma-separated list of followed HTML tags"
    }, {
      name: "--ignore-tags=LIST",
      description: "Comma-separated list of ignored HTML tags"
    }, {
      name: ["-H", "--span-hosts"],
      description: "Go to foreign hosts when recursive"
    }, {
      name: ["-L", "--relative"],
      description: "Follow relative links only"
    }, {
      name: ["-I", "--include-directories=LIST"],
      description: "List of allowed directories"
    }, {
      name: ["-X", "--exclude-directories=LIST"],
      description: "List of excluded directories"
    }, {
      name: ["-np", "--no-parent"],
      description: "Don't ascend to the parent directory"
    }]
  },
  fn = Ho;
var Wo = /(?:[a-zA-Z0-9-]+\.)+[a-zA-Z0-9]+/,
  Bo = (e, t, n) => e.startsWith("/") || e.startsWith("~/") || e === "~" ? e.replace("~", n) : t.startsWith("/") || t.startsWith("~/") || t === "~" ? t.replace("~", n) + (t.replace("~", n).endsWith("/") ? "" : "/") + e : t + (t.endsWith("/") ? "" : "/") + e,
  gn = async (e, t, n, i) => {
    let o = Bo(e, i, n),
      {
        stdout: a
      } = await t({
        command: "cat",
        args: [o]
      }),
      s = a.split(`
`).map(c => c.trim()),
      r = s.filter(c => c.toLowerCase().startsWith("include ")).map(c => c.split(" ")[1]),
      l = await Promise.all(r.map(c => gn(c, t, n, i)));
    return [...s, ...l.flat()];
  },
  _e = {
    custom: async (e, t, n) => {
      let {
        stdout: i
      } = await t({
        command: "cat",
        args: [`${n.environmentVariables.HOME}/.ssh/known_hosts`]
      });
      return i.split(`
`).map(o => {
        let a = Wo.exec(o);
        if (a) return String(a);
      }).filter((o, a, s) => o && s.indexOf(o) === a).map(o => ({
        name: (e[1].endsWith("@") ? e[1] : "") + o,
        description: "SSH host"
      }));
    },
    trigger: "@"
  },
  Me = {
    custom: async (e, t, n) => (await gn("config", t, n.environmentVariables.HOME, "~/.ssh")).filter(o => o.trim().toLowerCase().startsWith("host ") && !o.includes("*")).map(o => ({
      name: o.split(" ")[1],
      description: "SSH host",
      priority: 90
    }))
  },
  Vo = {
    name: "ssh",
    description: "Log into a remote machine",
    args: {
      name: "user@hostname",
      description: "Address of remote machine to log into",
      generators: [_e, Me, {
        template: "history"
      }]
    },
    options: [{
      name: "-1",
      description: "Forces ssh to try protocol version 1 only"
    }, {
      name: "-2",
      description: "Forces ssh to try protocol version 2 only"
    }, {
      name: "-4",
      description: "Forces ssh to use IPv4 addresses only"
    }, {
      name: "-6",
      description: "Forces ssh to use IPv6 addresses only"
    }, {
      name: "-A",
      description: "Enables forwarding of the authentication agent connection"
    }, {
      name: "-a",
      description: "Disables forwarding of the authentication agent connection"
    }, {
      name: "-b",
      description: "Use bind_address on the local machine as the source address of the connection",
      args: {
        name: "bind address",
        description: "Source address of the connection"
      }
    }, {
      name: "-C",
      description: "Requests compression of all data (including stdin, stdout, stderr, and data for forwarded X11 and TCP connections)"
    }, {
      name: "-c",
      description: "Selects the cipher specification for encrypting the session",
      args: {
        name: "cipher spec",
        description: "The selected cipher specification"
      }
    }, {
      name: "-D",
      description: "Specifies a local 'dynamic' application-level port forwarding",
      args: {
        name: "port",
        description: "Port of the bind address"
      }
    }, {
      name: "-e",
      description: "Sets the escape character for sessions with a pty (default: '~')",
      args: {
        name: "escape char",
        description: "Specified escape character"
      }
    }, {
      name: "-F",
      description: "Specifies an alternative per-user configuration file",
      args: {
        name: "configfile",
        description: "Path to alternative config file",
        template: "filepaths"
      }
    }, {
      name: "-f",
      description: "Requests ssh to go to background just before command execution"
    }, {
      name: "-g",
      description: "Allows remote hosts to connect to local forwarded ports"
    }, {
      name: "-I",
      description: "Specify the PKCS#11 shared library ssh should use to communicate with a PKCS#11 token providing the user's private RSA key",
      args: {
        name: "pkcs11"
      }
    }, {
      name: "-i",
      description: "Selects a file from which the identity (private key) for public key authentication is read",
      isRepeatable: !0,
      args: {
        name: "identity file",
        description: "Path to identity (private key)",
        template: "filepaths"
      }
    }, {
      name: "-K",
      description: "Enables GSSAPI-based authentication and forwarding (delegation) of GSSAPI credentials to the server"
    }, {
      name: "-k",
      description: "Disables forwarding (delegation) of GSSAPI credentials to the server"
    }, {
      name: "-L",
      description: "Specifies that the given port on the local (client) host is to be forwarded to the given host and port on the remote side",
      args: {
        name: "port:host:hostport",
        description: "Local port, followed by host and host port to forward to"
      }
    }, {
      name: "-l",
      description: "Specifies the user to log in as on the remote machine",
      args: {
        name: "login name",
        description: "Name of user logging into remote machine"
      }
    }, {
      name: "-M",
      description: "Places the ssh client into ``master'' mode for connection sharing",
      isRepeatable: !0
    }, {
      name: "-m",
      description: "Additionally, for protocol version 2 a comma-separated list of MAC (message authentication code) algorithms can be specified in order of preference",
      args: {
        name: "mac spec"
      }
    }, {
      name: "-N",
      description: "Do not execute a remote command"
    }, {
      name: "-n",
      description: "Redirects stdin from /dev/null (actually, prevents reading from stdin)"
    }, {
      name: "-O",
      description: "Control an active connection multiplexing master process",
      args: {
        name: "ctl cmd",
        description: "Command that's passed to the master process"
      }
    }, {
      name: "-o",
      description: "Can be used to give options in the format used in the configuration file",
      isRepeatable: !0,
      args: {
        name: "option",
        description: "Options that can be specified in the format of the config file",
        suggestions: [{
          name: "AddressFamily"
        }, {
          name: "BatchMode"
        }, {
          name: "BindAddress"
        }, {
          name: "ChallengeResponseAuthentication"
        }, {
          name: "CheckHostIP"
        }, {
          name: "Cipher"
        }, {
          name: "Ciphers"
        }, {
          name: "ClearAllForwardings"
        }, {
          name: "Compression"
        }, {
          name: "CompressionLevel"
        }, {
          name: "ConnectionAttempts"
        }, {
          name: "ConnectTimeout"
        }, {
          name: "ControlMaster"
        }, {
          name: "ControlPath"
        }, {
          name: "ControlPersist"
        }, {
          name: "DynamicForward"
        }, {
          name: "EscapeChar"
        }, {
          name: "ExitOnForwardFailure"
        }, {
          name: "ForwardAgent"
        }, {
          name: "ForwardX11"
        }, {
          name: "ForwardX11Timeout"
        }, {
          name: "ForwardX11Trusted"
        }, {
          name: "GatewayPorts"
        }, {
          name: "GlobalKnownHostsFile"
        }, {
          name: "GSSAPIAuthentication"
        }, {
          name: "GSSAPIDelegateCredentials"
        }, {
          name: "HashKnownHosts"
        }, {
          name: "Host"
        }, {
          name: "HostbasedAuthentication"
        }, {
          name: "HostKeyAlgorithms"
        }, {
          name: "HostKeyAlias"
        }, {
          name: "HostName"
        }, {
          name: "IdentityFile"
        }, {
          name: "IdentitiesOnly"
        }, {
          name: "IPQoS"
        }, {
          name: "KbdInteractiveAuthentication"
        }, {
          name: "KbdInteractiveDevices"
        }, {
          name: "KexAlgorithms"
        }, {
          name: "LocalCommand"
        }, {
          name: "LocalForward"
        }, {
          name: "LogLevel"
        }, {
          name: "MACs"
        }, {
          name: "NoHostAuthenticationForLocalhost"
        }, {
          name: "NumberOfPasswordPrompts"
        }, {
          name: "PasswordAuthentication"
        }, {
          name: "PermitLocalCommand"
        }, {
          name: "PKCS11Provider"
        }, {
          name: "Port"
        }, {
          name: "PreferredAuthentications"
        }, {
          name: "Protocol"
        }, {
          name: "ProxyCommand"
        }, {
          name: "PubkeyAuthentication"
        }, {
          name: "RekeyLimit"
        }, {
          name: "RequestTTY"
        }, {
          name: "RhostsRSAAuthentication"
        }, {
          name: "RSAAuthentication"
        }, {
          name: "SendEnv"
        }, {
          name: "ServerAliveInterval"
        }, {
          name: "ServerAliveCountMax"
        }, {
          name: "StrictHostKeyChecking"
        }, {
          name: "TCPKeepAlive"
        }, {
          name: "Tunnel"
        }, {
          name: "TunnelDevice"
        }, {
          name: "UsePrivilegedPort"
        }, {
          name: "User"
        }, {
          name: "UserKnownHostsFile"
        }, {
          name: "VerifyHostKeyDNS"
        }, {
          name: "VisualHostKey"
        }, {
          name: "XAuthLocation"
        }]
      }
    }, {
      name: "-p",
      description: "Port to connect to on the remote host",
      args: {
        name: "port",
        description: "Port to connect to"
      }
    }, {
      name: "-q",
      description: "Quiet mode.  Causes most warning and diagnostic messages to be suppressed"
    }, {
      name: "-R",
      description: "Specifies that the given port on the remote (server) host is to be forwarded to the given host and port on the local side",
      args: {
        name: "port:host:hostport",
        description: "Local port, followed by host and host port to forward to"
      }
    }, {
      name: "-S",
      description: "Specifies the location of a control socket for connection sharing, or the string 'none' to disable connection sharing",
      args: {
        name: "ctl_path",
        description: "Location of the control socket",
        template: "filepaths"
      }
    }, {
      name: "-s",
      description: "May be used to request invocation of a subsystem on the remote system"
    }, {
      name: "-T",
      description: "Disable pseudo-tty allocation"
    }, {
      name: "-t",
      description: "Force pseudo-tty allocation",
      isRepeatable: !0
    }, {
      name: "-V",
      description: "Display the version number and exit"
    }, {
      name: "-v",
      description: "Verbose mode.  Causes ssh to print debugging messages about its progress",
      isRepeatable: 3
    }, {
      name: "-W",
      description: "Requests that standard input and output on the client be forwarded to host on port over the secure channel",
      args: {
        name: "host:port",
        description: "Host and port to forward to"
      }
    }, {
      name: "-w",
      description: "Requests tunnel device forwarding with the specified tun(4) devices between the client (local_tun) and the server (remote_tun)",
      args: {
        name: "local tun",
        description: "Local device to forward to"
      }
    }, {
      name: "-X",
      description: "Enables X11 forwarding"
    }, {
      name: "-x",
      description: "Disables X11 forwarding"
    }, {
      name: "-Y",
      description: "Enables trusted X11 forwarding"
    }, {
      name: "-y",
      description: "Send log information using the syslog(3) system module"
    }]
  },
  bn = Vo;
var $o = {
    name: "scp",
    description: "Copies files or directories between hosts on a network",
    args: [{
      name: "sources",
      description: "File or directory, local or remote ([user@]host:[path])",
      isVariadic: !0,
      generators: [_e, Me, {
        template: ["history", "filepaths", "folders"]
      }]
    }, {
      name: "target",
      description: "File or directory, local or remote ([user@]host:[path])",
      generators: [_e, Me, {
        template: ["history", "filepaths", "folders"]
      }]
    }],
    options: [{
      name: "-3",
      description: `Copies between two remote hosts are transferred through the local
host.  Without this option the data is copied directly between the
two remote hosts.  Note that this option disables the progress
meter and selects batch mode for the second host, since scp cannot
ask for passwords or passphrases for both hosts`
    }, {
      name: "-4",
      description: "Forces scp to use IPv4 addresses only"
    }, {
      name: "-6",
      description: "Forces scp to use IPv6 addresses only"
    }, {
      name: "-A",
      description: "Allows forwarding of ssh-agent(1) to the remote system. The default is not to forward an authentication agent"
    }, {
      name: "-B",
      description: "Selects batch mode (prevents asking for passwords or passphrases)"
    }, {
      name: "-C",
      description: "Compression enable. Passes the -C flag to ssh(1) to enable compression"
    }, {
      name: "-c",
      description: "Selects the cipher to use for encrypting the data transfer. This option is directly passed to ssh(1)",
      args: {
        name: "cipher",
        description: "The selected cipher specification"
      }
    }, {
      name: "-F",
      description: "Specifies an alternative per-user configuration file for ssh. This option is directly passed to ssh(1)",
      args: {
        name: "ssh_config",
        description: "The selected ssh config"
      }
    }, {
      name: "-i",
      description: "Selects the file from which the identity (private key) for public key authentication is read. This option is directly passed to ssh(1)",
      args: {
        name: "identity_file",
        description: "Specified identity file"
      }
    }, {
      name: "-J",
      description: `Connect to the target host by first making an scp connection to the
jump host described by destination and then establishing a TCP
forwarding to the ultimate destination from there.  Multiple jump
hops may be specified separated by comma characters.  This is a
shortcut to specify a ProxyJump configuration directive.  This
option is directly passed to ssh(1)`,
      args: {
        name: "destination",
        description: "Scp destination"
      }
    }, {
      name: "-l",
      description: "Limits the used bandwidth, specified in Kbit/s",
      args: {
        name: "limit",
        description: "Limit bandwidth in Kbit/s"
      }
    }, {
      name: "-o",
      description: `Can be used to pass options to ssh in the format used in
ssh_config(5).  This is useful for specifying options for which
there is no separate scp command-line flag.  For full details of
the options listed below, and their possible values, see
ssh_config(5)`,
      args: {
        name: "option",
        suggestions: [{
          name: "AddressFamily"
        }, {
          name: "BatchMode"
        }, {
          name: "BindAddress"
        }, {
          name: "ChallengeResponseAuthentication"
        }, {
          name: "CheckHostIP"
        }, {
          name: "Cipher"
        }, {
          name: "Ciphers"
        }, {
          name: "ClearAllForwardings"
        }, {
          name: "Compression"
        }, {
          name: "CompressionLevel"
        }, {
          name: "ConnectionAttempts"
        }, {
          name: "ConnectTimeout"
        }, {
          name: "ControlMaster"
        }, {
          name: "ControlPath"
        }, {
          name: "ControlPersist"
        }, {
          name: "DynamicForward"
        }, {
          name: "EscapeChar"
        }, {
          name: "ExitOnForwardFailure"
        }, {
          name: "ForwardAgent"
        }, {
          name: "ForwardX11"
        }, {
          name: "ForwardX11Timeout"
        }, {
          name: "ForwardX11Trusted"
        }, {
          name: "GatewayPorts"
        }, {
          name: "GlobalKnownHostsFile"
        }, {
          name: "GSSAPIAuthentication"
        }, {
          name: "GSSAPIDelegateCredentials"
        }, {
          name: "HashKnownHosts"
        }, {
          name: "Host"
        }, {
          name: "HostbasedAuthentication"
        }, {
          name: "HostKeyAlgorithms"
        }, {
          name: "HostKeyAlias"
        }, {
          name: "HostName"
        }, {
          name: "IdentityFile"
        }, {
          name: "IdentitiesOnly"
        }, {
          name: "IPQoS"
        }, {
          name: "KbdInteractiveAuthentication"
        }, {
          name: "KbdInteractiveDevices"
        }, {
          name: "KexAlgorithms"
        }, {
          name: "LocalCommand"
        }, {
          name: "LocalForward"
        }, {
          name: "LogLevel"
        }, {
          name: "MACs"
        }, {
          name: "NoHostAuthenticationForLocalhost"
        }, {
          name: "NumberOfPasswordPrompts"
        }, {
          name: "PasswordAuthentication"
        }, {
          name: "PermitLocalCommand"
        }, {
          name: "PKCS11Provider"
        }, {
          name: "Port"
        }, {
          name: "PreferredAuthentications"
        }, {
          name: "Protocol"
        }, {
          name: "ProxyCommand"
        }, {
          name: "PubkeyAuthentication"
        }, {
          name: "RekeyLimit"
        }, {
          name: "RequestTTY"
        }, {
          name: "RhostsRSAAuthentication"
        }, {
          name: "RSAAuthentication"
        }, {
          name: "SendEnv"
        }, {
          name: "ServerAliveInterval"
        }, {
          name: "ServerAliveCountMax"
        }, {
          name: "StrictHostKeyChecking"
        }, {
          name: "TCPKeepAlive"
        }, {
          name: "Tunnel"
        }, {
          name: "TunnelDevice"
        }, {
          name: "UsePrivilegedPort"
        }, {
          name: "User"
        }, {
          name: "UserKnownHostsFile"
        }, {
          name: "VerifyHostKeyDNS"
        }, {
          name: "VisualHostKey"
        }, {
          name: "XAuthLocation"
        }]
      }
    }, {
      name: "-P",
      description: `Specifies the port to connect to on the remote host.  Note that
this option is written with a capital \u2018P\u2019, because -p is already
reserved for preserving the times and modes of the file`,
      args: {
        name: "port"
      }
    }, {
      name: "-p",
      description: "Preserves modification times, access times, and modes from the original file"
    }, {
      name: "-q",
      description: "Quiet mode: disables the progress meter as well as warning and diagnostic messages from ssh(1)"
    }, {
      name: "-r",
      description: "Recursively copy entire directories.  Note that scp follows symbolic links encountered in the tree traversal"
    }, {
      name: "-S",
      description: "Name of program to use for the encrypted connection.  The program must understand ssh(1) options",
      args: {
        name: "program"
      }
    }, {
      name: "-T",
      description: `Disable strict filename checking.  By default when copying files
from a remote host to a local directory scp checks that the
received filenames match those requested on the command-line to
prevent the remote end from sending unexpected or unwanted files.
Because of differences in how various operating systems and shells
interpret filename wildcards, these checks may cause wanted files
to be rejected.  This option disables these checks at the expense
of fully trusting that the server will not send unexpected
filenames`
    }, {
      name: "-v",
      description: "Verbose mode.  Causes scp and ssh(1) to print debugging messages about their progress. This is helpful in debugging connection, authentication, and configuration problems"
    }]
  },
  yn = $o;