set_color: {
    shortDescription: "set the terminal color",
    description: `set_color is used to control the color and styling of text in the
terminal. VALUE describes that styling. VALUE can be a reserved color
name like red or an RGB color value given as 3 or 6 hexadecimal
digits ("F27" or "FF2277"). A special keyword normal resets text
formatting to terminal defaults.

Valid colors include:

   \u2022 black, red, green, yellow, blue, magenta, cyan, white

   \u2022 brblack, brred, brgreen, bryellow, brblue, brmagenta, brcyan,
     brwhite

The br- (as in 'bright') forms are full-brightness variants of the 8
standard-brightness colors on many terminals. brblack has higher
brightness than black - towards gray.

An RGB value with three or six hex digits, such as A0FF33 or f2f can
be used. Fish will choose the closest supported color. A three digit
value is equivalent to specifying each digit twice; e.g., set_color
2BC is the same as set_color 22BBCC. Hexadecimal RGB values can be in
lower or uppercase. Depending on the capabilities of your terminal
(and the level of support set_color has for it) the actual color may
be approximated by a nearby matching reserved color name or set_color
may not have an effect on color.

A second color may be given as a desired fallback color. e.g.
set_color 124212 brblue will instruct set_color to use brblue if a
terminal is not capable of the exact shade of grey desired. This is
very useful when an 8 or 16 color terminal might otherwise not use a
color.

The following options are available:

-b or --background COLOR
       Sets the background color.

-c or --print-colors
       Prints the given colors or a colored list of the 16 named
       colors.

-o or --bold
       Sets bold mode.

-d or --dim
       Sets dim mode.

-i or --italics
       Sets italics mode.

-r or --reverse
       Sets reverse mode.

-u or --underline
       Sets underlined mode.

-h or --help
       Displays help about using this command.

Using the normal keyword will reset foreground, background, and all
formatting back to default.

NOTES

1. Using the normal keyword will reset both background and foreground
   colors to whatever is the default for the terminal.

2. Setting the background color only affects subsequently written
   characters. Fish provides no way to set the background color for
   the entire terminal window. Configuring the window background
   color (and other attributes such as its opacity) has to be done
   using whatever mechanisms the terminal provides. Look for a config
   option.

3. Some terminals use the --bold escape sequence to switch to a
   brighter color set rather than increasing the weight of text.

4. set_color works by printing sequences of characters to standard
   output. If used in command substitution or a pipe, these
   characters will also be captured. This may or may not be
   desirable. Checking the exit status of isatty stdout before using
   set_color can be useful to decide not to colorize output in a
   script.

EXAMPLES

   set_color red; echo "Roses are red"
   set_color blue; echo "Violets are blue"
   set_color 62A; echo "Eggplants are dark purple"
   set_color normal; echo "Normal is nice" # Resets the background too

TERMINAL CAPABILITY DETECTION
Fish uses some heuristics to determine what colors a terminal
supports to avoid sending sequences that it won't understand.

In particular it will:

\u2022 Enable 256 colors if TERM contains "xterm", except for known
  exceptions (like MacOS 10.6 Terminal.app)

\u2022 Enable 24-bit ("true-color") even if the $TERM entry only reports
  256 colors. This includes modern xterm, VTE-based terminals like
  Gnome Terminal, Konsole and iTerm2.

\u2022 Detect support for italics, dim, reverse and other modes.

If terminfo reports 256 color support for a terminal, 256 color
support will always be enabled.

To force true-color support on or off, set fish_term24bit to "1" for
on and 0 for off - set -g fish_term24bit 1.

To debug color palette problems, tput colors may be useful to see the
number of colors in terminfo for a terminal. Fish launched as fish -d
term_support will include diagnostic messages that indicate the color
support mode in use.

The set_color command uses the terminfo database to look up how to
change terminal colors on whatever terminal is in use. Some systems
have old and incomplete terminfo databases, and lack color
information for terminals that support it. Fish assumes that all
terminals can use the [ANSI
X3.64](https://en.wikipedia.org/wiki/ANSI_escape_code) escape
sequences if the terminfo definition indicates a color below 16 is
not supported.`,
    args: "set_color [OPTIONS] VALUE"
  },
  source: {
    shortDescription: "evaluate contents of file",
    description: `source evaluates the commands of the specified FILE in the current
shell as a new block of code. This is different from starting a new
process to perform the commands (i.e. fish < FILE) since the commands
will be evaluated by the current shell, which means that changes in
shell variables will affect the current shell. If additional
arguments are specified after the file name, they will be inserted
into the argv variable. The argv variable will not include the name
of the sourced file.

fish will search the working directory to resolve relative paths but
will not search PATH .

If no file is specified and stdin is not the terminal, or if the file
name - is used, stdin will be read.

The exit status of source is the exit status of the last job to
execute. If something goes wrong while opening or reading the file,
source exits with a non-zero status.

. (a single period) is an alias for the source command. The use of .
is deprecated in favour of source, and . will be removed in a future
version of fish.

source creates a new local scope; set --local within a sourced block
will not affect variables in the enclosing scope.

The -h or --help option displays help about using this command.

EXAMPLE

   source ~/.config/fish/config.fish
   # Causes fish to re-read its initialization file.

CAVEATS
In fish versions prior to 2.3.0, the argv variable would have a
single element (the name of the sourced file) if no arguments are
present. Otherwise, it would contain arguments without the name of
the sourced file. That behavior was very confusing and unlike other
shells such as bash and zsh.`,
    args: `source FILE [ARGUMENTS ...]
SOMECOMMAND | source`
  },
  status: {
    shortDescription: "query fish runtime information",
    description: `With no arguments, status displays a summary of the current login and
job control status of the shell.

The following operations (subcommands) are available:

is-command-substitution, -c or --is-command-substitution
       Returns 0 if fish is currently executing a command
       substitution.

is-block, -b or --is-block
       Returns 0 if fish is currently executing a block of code.

is-breakpoint
       Returns 0 if fish is currently showing a prompt in the context
       of a breakpoint command. See also the fish_breakpoint_prompt
       function.

is-interactive, -i or --is-interactive
       Returns 0 if fish is interactive - that is, connected to a
       keyboard.

is-login, -l or --is-login
       Returns 0 if fish is a login shell - that is, if fish should
       perform login tasks such as setting up PATH.

is-full-job-control or --is-full-job-control
       Returns 0 if full job control is enabled.

is-interactive-job-control or --is-interactive-job-control
       Returns 0 if interactive job control is enabled.

is-no-job-control or --is-no-job-control
       Returns 0 if no job control is enabled.

current-command
       Prints the name of the currently-running function or command,
       like the deprecated  variable.

current-commandline
       Prints the entirety of the currently-running commandline,
       inclusive of all jobs and operators.

filename, current-filename, -f or --current-filename
       Prints the filename of the currently-running script. If the
       current script was called via a symlink, this will return the
       symlink. If the current script was received by piping into
       source, then this will return -.

basename
       Prints just the filename of the running script, without any
       path components before.

dirname
       Prints just the path to the running script, without the actual
       filename itself. This can be relative to PWD (including just
       "."), depending on how the script was called. This is the same
       as passing the filename to dirname(3). It's useful if you want
       to use other files in the current script's directory or
       similar.

fish-path
       Prints the absolute path to the currently executing instance
       of fish. This is a best-effort attempt and the exact output is
       down to what the platform gives fish. In some cases you might
       only get "fish".

function or current-function
       Prints the name of the currently called function if able, when
       missing displays "Not a function" (or equivalent translated
       string).

line-number, current-line-number, -n or --current-line-number
       Prints the line number of the currently running script.

stack-trace, print-stack-trace, -t or --print-stack-trace
       Prints a stack trace of all function calls on the call stack.

job-control, -j or --job-control CONTROL_TYPE
       Sets the job control type to CONTROL_TYPE, which can be none,
       full, or interactive.

features
       Lists all available feature flags.

test-feature FEATURE
       Returns 0 when FEATURE is enabled, 1 if it is disabled, and 2
       if it is not recognized.

NOTES
For backwards compatibility most subcommands can also be specified as
a long or short option. For example, rather than status is-login you
can type status --is-login. The flag forms are deprecated and may be
removed in a future release (but not before fish 4.0).

You can only specify one subcommand per invocation even if you use
the flag form of the subcommand.`,
    args: `status
status is-login
status is-interactive
status is-block
status is-breakpoint
status is-command-substitution
status is-no-job-control
status is-full-job-control
status is-interactive-job-control
status current-command
status current-commandline
status filename
status basename
status dirname
status fish-path
status function
status line-number
status stack-trace
status job-control CONTROL_TYPE
status features
status test-feature FEATURE`
  }