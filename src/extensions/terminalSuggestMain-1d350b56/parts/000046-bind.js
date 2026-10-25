bind: {
    shortDescription: "handle fish key bindings",
    description: `bind manages bindings.

It can add bindings if given a SEQUENCE of characters to bind to.
These should be written as fish escape sequences. The most important
of these are \\c for the control key, and \\e for escape, and because
of historical reasons also the Alt key (sometimes also called
"Meta").

For example, Alt+W can be written as \\ew, and Control+X (^X) can be
written as \\cx. Note that Alt-based key bindings are case sensitive
and Control-based key bindings are not. This is a constraint of
text-based terminals, not fish.

The generic key binding that matches if no other binding does can be
set by specifying a SEQUENCE of the empty string (that is, '' ). For
most key bindings, it makes sense to bind this to the self-insert
function (i.e. bind '' self-insert). This will insert any keystrokes
not specifically bound to into the editor. Non-printable characters
are ignored by the editor, so this will not result in control
sequences being inserted.

If the -k switch is used, the name of a key (such as 'down', 'up' or
'backspace') is used instead of a sequence. The names used are the
same as the corresponding curses variables, but without the 'key'
prefix. (See terminfo(5) for more information, or use bind
--key-names for a list of all available named keys). Normally this
will print an error if the current $TERM entry doesn't have a given
key, unless the -s switch is given.

To find out what sequence a key combination sends, you can use
fish_key_reader.

COMMAND can be any fish command, but it can also be one of a set of
special input functions. These include functions for moving the
cursor, operating on the kill-ring, performing tab completion, etc.
Use bind --function-names for a complete list of these input
functions.

When COMMAND is a shellscript command, it is a good practice to put
the actual code into a function and simply bind to the function name.
This way it becomes significantly easier to test the function while
editing, and the result is usually more readable as well.

NOTE:
   Special input functions cannot be combined with ordinary shell
   script commands. The commands must be entirely a sequence of
   special input functions (from bind -f) or all shell script
   commands (i.e., valid fish script). To run special input functions
   from regular fish script, use commandline -f (see also
   commandline). If a script produces output, it should finish by
   calling commandline -f repaint to tell fish that a repaint is in
   order.

If no SEQUENCE is provided, all bindings (or just the bindings in the
given MODE) are printed. If SEQUENCE is provided but no COMMAND, just
the binding matching that sequence is printed.

To save custom key bindings, put the bind statements into
config.fish. Alternatively, fish also automatically executes a
function called fish_user_key_bindings if it exists.

Key bindings may use "modes", which mimics Vi's modal input behavior.
The default mode is "default". Every key binding applies to a single
mode; you can specify which one with -M MODE. If the key binding
should change the mode, you can specify the new mode with -m
NEW_MODE. The mode can be viewed and changed via the $fish_bind_mode
variable. If you want to change the mode from inside a fish function,
use set fish_bind_mode MODE.

OPTIONS
The following options are available:

-k or --key
       Specify a key name, such as 'left' or 'backspace' instead of a
       character sequence

-K or --key-names
       Display a list of available key names. Specifying -a or --all
       includes keys that don't have a known mapping

-f or --function-names
       Display a list of available input functions

-L or --list-modes
       Display a list of defined bind modes

-M MODE or --mode MODE
       Specify a bind mode that the bind is used in. Defaults to
       "default"

-m NEW_MODE or --sets-mode NEW_MODE
       Change the current mode to NEW_MODE after this binding is
       executed

-e or --erase
       Erase the binding with the given sequence and mode instead of
       defining a new one.  Multiple sequences can be specified with
       this flag.  Specifying -a or --all with -M or --mode erases
       all binds in the given mode regardless of sequence.
       Specifying -a or --all without -M or --mode erases all binds
       in all modes regardless of sequence.

-a or --all
       See --erase and --key-names

--preset and --user
       Specify if bind should operate on user or preset bindings.
       User bindings take precedence over preset bindings when fish
       looks up mappings.  By default, all bind invocations work on
       the "user" level except for listing, which will show both
       levels.  All invocations except for inserting new bindings can
       operate on both levels at the same time (if both --preset and
       --user are given).  --preset should only be used in full
       binding sets (like when working on fish_vi_key_bindings).

-s or --silent
       Silences some of the error messages, including for unknown key
       names and unbound sequences.

-h or --help
       Displays help about using this command.

SPECIAL INPUT FUNCTIONS
The following special input functions are available:

and    only execute the next function if the previous succeeded
       (note: only some functions report success)

accept-autosuggestion
       accept the current autosuggestion

backward-char
       move one character to the left.  If the completion pager is
       active, select the previous completion instead.

backward-bigword
       move one whitespace-delimited word to the left

backward-delete-char
       deletes one character of input to the left of the cursor

backward-kill-bigword
       move the whitespace-delimited word to the left of the cursor
       to the killring

backward-kill-line
       move everything from the beginning of the line to the cursor
       to the killring

backward-kill-path-component
       move one path component to the left of the cursor to the
       killring. A path component is everything likely to belong to a
       path component, i.e. not any of the following: /={,}'":@
       |;<>&, plus newlines and tabs.

backward-kill-word
       move the word to the left of the cursor to the killring. The
       "word" here is everything up to punctuation or whitespace.

backward-word
       move one word to the left

beginning-of-buffer
       moves to the beginning of the buffer, i.e. the start of the
       first line

beginning-of-history
       move to the beginning of the history

beginning-of-line
       move to the beginning of the line

begin-selection
       start selecting text

cancel cancel the current commandline and replace it with a new empty
       one

cancel-commandline
       cancel the current commandline and replace it with a new empty
       one, leaving the old one in place with a marker to show that
       it was cancelled

capitalize-word
       make the current word begin with a capital letter

clear-screen
       clears the screen and redraws the prompt. if the terminal
       doesn't support clearing the screen it is the same as repaint.

complete
       guess the remainder of the current token

complete-and-search
       invoke the searchable pager on completion options (for
       convenience, this also moves backwards in the completion
       pager)

delete-char
       delete one character to the right of the cursor

delete-or-exit
       delete one character to the right of the cursor, or exit the
       shell if the commandline is empty

down-line
       move down one line

downcase-word
       make the current word lowercase

end-of-buffer
       moves to the end of the buffer, i.e. the end of the first line

end-of-history
       move to the end of the history

end-of-line
       move to the end of the line

end-selection
       end selecting text

expand-abbr
       expands any abbreviation currently under the cursor

execute
       run the current commandline

exit   exit the shell

forward-bigword
       move one whitespace-delimited word to the right

forward-char
       move one character to the right; or if at the end of the
       commandline, accept the current autosuggestion.  If the
       completion pager is active, select the next completion
       instead.

forward-single-char
       move one character to the right; or if at the end of the
       commandline, accept a single char from the current
       autosuggestion.

forward-word
       move one word to the right; or if at the end of the
       commandline, accept one word from the current autosuggestion.

history-pager
       invoke the searchable pager on history (incremental search);
       or if the history pager is already active, search further
       backwards in time.

history-pager-delete
       permanently delete the history item selected in the history
       pager

history-search-backward
       search the history for the previous match

history-search-forward
       search the history for the next match

history-prefix-search-backward
       search the history for the previous prefix match

history-prefix-search-forward
       search the history for the next prefix match

history-token-search-backward
       search the history for the previous matching argument

history-token-search-forward
       search the history for the next matching argument

forward-jump and backward-jump
       read another character and jump to its next occurence
       after/before the cursor

forward-jump-till and backward-jump-till
       jump to right before the next occurence

repeat-jump and repeat-jump-reverse
       redo the last jump in the same/opposite direction

kill-bigword
       move the next whitespace-delimited word to the killring

kill-line
       move everything from the cursor to the end of the line to the
       killring

kill-selection
       move the selected text to the killring

kill-whole-line
       move the line (including the following newline) to the
       killring. If the line is the last line, its preceeding newline
       is also removed

kill-inner-line
       move the line (without the following newline) to the killring

kill-word
       move the next word to the killring

nextd-or-forward-word
       if the commandline is empty, then move forward in the
       directory history, otherwise move one word to the right; or if
       at the end of the commandline, accept one word from the
       current autosuggestion.

or     only execute the next function if the previous did not succeed
       (note: only some functions report failure)

pager-toggle-search
       toggles the search field if the completions pager is visible;
       or if used after history-pager, search forwards in time.

prevd-or-backward-word
       if the commandline is empty, then move backward in the
       directory history, otherwise move one word to the left

repaint
       reexecutes the prompt functions and redraws the prompt (also
       force-repaint for backwards-compatibility)

repaint-mode
       reexecutes the fish_mode_prompt and redraws the prompt. This
       is useful for vi-mode. If no fish_mode_prompt exists or it
       prints nothing, it acts like a normal repaint.

self-insert
       inserts the matching sequence into the command line

self-insert-notfirst
       inserts the matching sequence into the command line, unless
       the cursor is at the beginning

suppress-autosuggestion
       remove the current autosuggestion. Returns true if there was a
       suggestion to remove.

swap-selection-start-stop
       go to the other end of the highlighted text without changing
       the selection

transpose-chars
       transpose two characters to the left of the cursor

transpose-words
       transpose two words to the left of the cursor

togglecase-char
       toggle the capitalisation (case) of the character under the
       cursor

togglecase-selection
       toggle the capitalisation (case) of the selection

insert-line-under
       add a new line under the current line

insert-line-over
       add a new line over the current line

up-line
       move up one line

undo and redo
       revert or redo the most recent edits on the command line

upcase-word
       make the current word uppercase

yank   insert the latest entry of the killring into the buffer

yank-pop
       rotate to the previous entry of the killring

ADDITIONAL FUNCTIONS
The following functions are included as normal functions, but are
particularly useful for input editing:

up-or-search and down-or-search
       move the cursor or search the history depending on the cursor
       position and current mode

edit_command_buffer
       open the visual editor (controlled by the VISUAL or EDITOR
       environment variables) with the current command-line contents

fish_clipboard_copy
       copy the current selection to the system clipboard

fish_clipboard_paste
       paste the current selection from the system clipboard before
       the cursor

fish_commandline_append
       append the argument to the command-line. If the command-line
       already ends with the argument, this removes the suffix
       instead. Starts with the last command from history if the
       command-line is empty.

fish_commandline_prepend
       prepend the argument to the command-line. If the command-line
       already starts with the argument, this removes the prefix
       instead. Starts with the last command from history if the
       command-line is empty.

EXAMPLES
Exit the shell when Control+D is pressed:

   bind \\cd 'exit'

Perform a history search when Page Up is pressed:

   bind -k ppage history-search-backward

Turn on Vi key bindings and rebind Control+C to clear the input line:

   set -g fish_key_bindings fish_vi_key_bindings
   bind -M insert \\cc kill-whole-line repaint

Launch git diff and repaint the commandline afterwards when Control+G
is pressed:

   bind \\cg 'git diff; commandline -f repaint'

TERMINAL LIMITATIONS
Unix terminals, like the ones fish operates in, are at heart 70s
technology. They have some limitations that applications running
inside them can't workaround.

For instance, the control key modifies a character by setting the top
three bits to 0. This means:

\u2022 Many characters + control are indistinguishable from other keys.
  Control+I is tab, Control+J is newline (\\n).

\u2022 Control and shift don't work simultaneously

Other keys don't have a direct encoding, and are sent as escape
sequences. For example \u2192 (Right) often sends \\e\\[C. These can differ
from terminal to terminal, and the mapping is typically available in
terminfo(5). Sometimes however a terminal identifies as e.g.
xterm-256color for compatibility, but then implements xterm's
sequences incorrectly.

SPECIAL CASE: THE ESCAPE CHARACTER
The escape key can be used standalone, for example, to switch from
insertion mode to normal mode when using Vi keybindings. Escape can
also be used as a "meta" key, to indicate the start of an escape
sequence, like for function or arrow keys. Custom bindings can also
be defined that begin with an escape character.

Holding alt and something else also typically sends escape, for
example holding alt+a will send an escape character and then an "a".

fish waits for a period after receiving the escape character, to
determine whether it is standalone or part of an escape sequence.
While waiting, additional key presses make the escape key behave as a
meta key. If no other key presses come in, it is handled as a
standalone escape. The waiting period is set to 30 milliseconds (0.03
seconds). It can be configured by setting the fish_escape_delay_ms
variable to a value between 10 and 5000 ms. This can be a universal
variable that you set once from an interactive session.  So the
escape character has its own timeout configured with
fish_escape_delay_ms.

See also Key sequences.`,
    args: `bind [(-M | --mode) MODE] [(-m | --sets-mode) NEW_MODE] [--preset | --user] [-s | --silent] [-k | --key] SEQUENCE COMMAND ...
bind [(-M | --mode) MODE] [-k | --key] [--preset] [--user] SEQUENCE
bind (-K | --key-names) [-a | --all] [--preset] [--user]
bind (-f | --function-names)
bind (-L | --list-modes)
bind (-e | --erase) [(-M | --mode) MODE] [--preset] [--user] [-a | --all] | [-k | --key] SEQUENCE ...`
  },
  block: {
    shortDescription: "temporarily block delivery of events",
    description: `block prevents events triggered by fish or the emit command from
being delivered and acted upon while the block is in place.

In functions, block can be useful while performing work that should
not be interrupted by the shell.

The block can be removed. Any events which triggered while the block
was in place will then be delivered.

Event blocks should not be confused with code blocks, which are
created with begin, if, while or for

Without options, the block command acts with function scope.

The following options are available:

-l or --local
       Release the block automatically at the end of the current
       innermost code block scope.

-g or --global
       Never automatically release the lock.

-e or --erase
       Release global block.

-h or --help
       Displays help about using this command.

EXAMPLE

   # Create a function that listens for events
   function --on-event foo foo; echo 'foo fired'; end

   # Block the delivery of events
   block -g

   emit foo
   # No output will be produced

   block -e
   # 'foo fired' will now be printed

NOTES
Events are only received from the current fish process as there is no
way to send events from one fish process to another (yet).`,
    args: `block [(--local | --global)]
block --erase`
  },
  break: {
    shortDescription: "Exit the current loop",
    description: "Terminate the execution of the nearest enclosing `while` or `for` loop and proceed with the next command after the loop."
  },
  breakpoint: {
    shortDescription: "Launch debug mode",
    description: "Pause execution and launch an interactive debug prompt. This is useful for inspecting the state of a script at a specific point."
  },
  builtin: {
    shortDescription: "run a builtin command",
    description: `builtin forces the shell to use a builtin command named BUILTIN,
rather than a function or external program.

The following options are available:

-n or --names
       Lists the names of all defined builtins.

-q or --query BUILTIN
       Tests if any of the specified builtins exist. If any exist, it
       returns 0, 1 otherwise.

-h or --help
       Displays help about using this command.

EXAMPLE

   builtin jobs
   # executes the jobs builtin, even if a function named jobs exists`,
    args: `builtin [OPTIONS] BUILTINNAME
builtin --query BUILTINNAME ...
builtin --names`
  },
  case: {
    shortDescription: "Match a value against patterns",
    description: "Within a `switch` block, the `case` command specifies patterns to match against the given value, executing the associated block if a match is found.",
    args: "PATTERN..."
  },
  cd: {
    shortDescription: "change directory",
    description: `cd changes the current working directory.

If DIRECTORY is given, it will become the new directory. If no
parameter is given, the HOME environment variable will be used.

If DIRECTORY is a relative path, all the paths in the CDPATH will be
tried as prefixes for it, in addition to PWD.  It is recommended to
keep . as the first element of CDPATH, or PWD will be tried last.

Fish will also try to change directory if given a command that looks
like a directory (starting with ., / or ~, or ending with /), without
explicitly requiring cd.

Fish also ships a wrapper function around the builtin cd that
understands cd - as changing to the previous directory.  See also
prevd.  This wrapper function maintains a history of the 25 most
recently visited directories in the $dirprev and $dirnext global
variables.  If you make those universal variables your cd history is
shared among all fish instances.

As a special case, cd . is equivalent to cd $PWD, which is useful in
cases where a mountpoint has been recycled or a directory has been
removed and recreated.

The --help or -h option displays help about using this command, and
does not change the directory.

EXAMPLES

   cd
   # changes the working directory to your home directory.

   cd /usr/src/fish-shell
   # changes the working directory to /usr/src/fish-shell

SEE ALSO
Navigate directories using the directory history or the directory
stack`,
    args: "cd [DIRECTORY]"
  },
  command: {
    shortDescription: "run a program",
    description: `command forces the shell to execute the program COMMANDNAME and
ignore any functions or builtins with the same name.

The following options are available:

-a or --all
       Prints all COMMAND found in PATH, in the order found.

-q or --query
       Silence output and print nothing, setting only exit status.
       Implies --search.  For compatibility, this is also --quiet
       (deprecated).

-v (or -s or --search)
       Prints the external command that would be executed, or prints
       nothing if no file with the specified name could be found in
       PATH.

-h or --help
       Displays help about using this command.

With the -v option, command treats every argument as a separate
command to look up and sets the exit status to 0 if any of the
specified commands were found, or 127 if no commands could be found.
--quiet used with -v prevents commands being printed, like type -q.

EXAMPLES
command ls executes the ls program, even if an ls function also exists.
command -s ls prints the path to the ls program.
command -q git; and command git log runs git log only if git exists.`,
    args: "command [OPTIONS] [COMMANDNAME [ARG ...]]"
  },
  commandline: {
    shortDescription: "set or get the current command line buffer",
    description: `commandline can be used to set or get the current contents of the
command line buffer.

With no parameters, commandline returns the current value of the
command line.

With CMD specified, the command line buffer is erased and replaced
with the contents of CMD.

The following options are available:

-C or --cursor
       Set or get the current cursor position, not the contents of
       the buffer.  If no argument is given, the current cursor
       position is printed, otherwise the argument is interpreted as
       the new cursor position.  If one of the options -j, -p or -t
       is given, the position is relative to the respective substring
       instead of the entire command line buffer.

-B or --selection-start
       Get current position of the selection start in the buffer.

-E or --selection-end
       Get current position of the selection end in the buffer.

-f or --function
       Causes any additional arguments to be interpreted as input
       functions, and puts them into the queue, so that they will be
       read before any additional actual key presses are.  This
       option cannot be combined with any other option.  See bind for
       a list of input functions.

-h or --help
       Displays help about using this command.

The following options change the way commandline updates the command
line buffer:

-a or --append
       Do not remove the current commandline, append the specified
       string at the end of it.

-i or --insert
       Do not remove the current commandline, insert the specified
       string at the current cursor position

-r or --replace
       Remove the current commandline and replace it with the
       specified string (default)

The following options change what part of the commandline is printed
or updated:

-b or --current-buffer
       Select the entire commandline, not including any displayed
       autosuggestion (default).

-j or --current-job
       Select the current job - a job here is one pipeline.  Stops at
       logical operators or terminators (;, &, and newlines).

-p or --current-process
       Select the current process - a process here is one command.
       Stops at logical operators, terminators, and pipes.

-s or --current-selection
       Selects the current selection

-t or --current-token
       Selects the current token

The following options change the way commandline prints the current
commandline buffer:

-c or --cut-at-cursor
       Only print selection up until the current cursor position.  If
       combined with --tokenize, this will print up until the last
       completed token - excluding the token the cursor is in.  This
       is typically what you would want for instance in completions.
       To get both, use both commandline --cut-at-cursor --tokenize;
       commandline --cut-at-cursor --current-token, or commandline
       -co; commandline -ct for short.

-o or --tokenize
       Tokenize the selection and print one string-type token per
       line.

If commandline is called during a call to complete a given string
using complete -C STRING, commandline will consider the specified
string to be the current contents of the command line.

The following options output metadata about the commandline state:

-L or --line
       Print the line that the cursor is on, with the topmost line
       starting at 1.

-S or --search-mode
       Evaluates to true if the commandline is performing a history
       search.

-P or --paging-mode
       Evaluates to true if the commandline is showing pager
       contents, such as tab completions.

--paging-full-mode
       Evaluates to true if the commandline is showing pager
       contents, such as tab completions and all lines are shown (no
       "<n> more rows" message).

--is-valid
       Returns true when the commandline is syntactically valid and
       complete.  If it is, it would be executed when the execute
       bind function is called.  If the commandline is incomplete,
       return 2, if erroneus, return 1.

EXAMPLE
commandline -j $history[3] replaces the job under the cursor with the
third item from the command line history.

If the commandline contains

   > echo $flounder >&2 | less; and echo $catfish

(with the cursor on the "o" of "flounder")

The echo $flounder >& is the first process, less the second and and
echo $catfish the third.

echo $flounder >&2 | less is the first job, and echo $catfish the
second.

$flounder is the current token.

The most common use for something like completions is

   set -l tokens (commandline -opc)

which gives the current process (what is being completed), tokenized
into separate entries, up to but excluding the currently being
completed token

If you are then also interested in the in-progress token, add

::     set -l current (commandline -ct)

Note that this makes it easy to render fish's infix matching moot -
if possible it's best if the completions just print all possibilities
and leave the matching to the current token up to fish's logic.

More examples:

   > commandline -t
   $flounder
   > commandline -ct
   $fl
   > commandline -b # or just commandline
   echo $flounder >&2 | less; and echo $catfish
   > commandline -p
   echo $flounder >&2
   > commandline -j
   echo $flounder >&2 | less`,
    args: "commandline [OPTIONS] [CMD]"
  },
  complete: {
    shortDescription: "edit command-specific tab-completions",
    description: `complete defines, removes or lists completions for a command.

For an introduction to writing your own completions, see Writing your
own completions in the fish manual.

The following options are available:

-c or --command COMMAND
       Specifies that COMMAND is the name of the command. If there is
       no -c or -p, one non-option argument will be used as the
       command.

-p or --path COMMAND
       Specifies that COMMAND is the absolute path of the command
       (optionally containing wildcards).

-e or --erase
       Deletes the specified completion.

-s or --short-option SHORT_OPTION
       Adds a short option to the completions list.

-l or --long-option LONG_OPTION
       Adds a GNU-style long option to the completions list.

-o or --old-option OPTION
       Adds an old-style short or long option (see below for
       details).

-a or --arguments ARGUMENTS
       Adds the specified option arguments to the completions list.

-k or --keep-order
       Keeps the order of ARGUMENTS instead of sorting
       alphabetically. Multiple complete calls with -k result in
       arguments of the later ones displayed first.

-f or --no-files
       This completion may not be followed by a filename.

-F or --force-files
       This completion may be followed by a filename, even if another
       applicable complete specified --no-files.

-r or --require-parameter
       This completion must have an option argument, i.e. may not be
       followed by another option.

-x or --exclusive
       Short for -r and -f.

-w or --wraps WRAPPED_COMMAND
       Causes the specified command to inherit completions from
       WRAPPED_COMMAND (see below for details).

-n or --condition CONDITION
       This completion should only be used if the CONDITION (a shell
       command) returns 0. This makes it possible to specify
       completions that should only be used in some cases. If
       multiple conditions are specified, fish will try them in the
       order they are specified until one fails or all succeeded.

-C or --do-complete STRING
       Makes complete try to find all possible completions for the
       specified string. If there is no STRING, the current
       commandline is used instead.

--escape
       When used with -C, escape special characters in completions.

-h or --help
       Displays help about using this command.

Command-specific tab-completions in fish are based on the notion of
options and arguments. An option is a parameter which begins with a
hyphen, such as -h, -help or --help. Arguments are parameters that do
not begin with a hyphen. Fish recognizes three styles of options, the
same styles as the GNU getopt library. These styles are:

\u2022 Short options, like -a. Short options are a single character long,
  are preceded by a single hyphen and can be grouped together (like
  -la, which is equivalent to -l -a). Option arguments may be
  specified by appending the option with the value (-w32), or, if
  --require-parameter is given, in the following parameter (-w 32).

\u2022 Old-style options, long like -Wall or -name or even short like -a.
  Old-style options can be more than one character long, are preceded
  by a single hyphen and may not be grouped together. Option
  arguments are specified by default following a space (-foo null) or
  after = (-foo=null).

\u2022 GNU-style long options, like --colors. GNU-style long options can
  be more than one character long, are preceded by two hyphens, and
  can't be grouped together. Option arguments may be specified after
  a = (--quoting-style=shell), or, if --require-parameter is given,
  in the following parameter (--quoting-style shell).

Multiple commands and paths can be given in one call to define the
same completions for multiple commands.

Multiple command switches and wrapped commands can also be given to
define multiple completions in one call.

Invoking complete multiple times for the same command adds the new
definitions on top of any existing completions defined for the
command.

When -a or --arguments is specified in conjunction with long, short,
or old-style options, the specified arguments are only completed as
arguments for any of the specified options. If -a or --arguments is
specified without any long, short, or old-style options, the
specified arguments are used when completing non-option arguments to
the command (except when completing an option argument that was
specified with -r or --require-parameter).

Command substitutions found in ARGUMENTS should return a
newline-separated list of arguments, and each argument may optionally
have a tab character followed by the argument description.
Description given this way override a description given with -d or
--description.

Descriptions given with --description are also used to group options
given with -s, -o or -l. Options with the same (non-empty)
description will be listed as one candidate, and one of them will be
picked. If the description is empty or no description was given this
is skipped.

The -w or --wraps options causes the specified command to inherit
completions from another command, "wrapping" the other command. The
wrapping command can also have additional completions. A command can
wrap multiple commands, and wrapping is transitive: if A wraps B, and
B wraps C, then A automatically inherits all of C's completions.
Wrapping can be removed using the -e or --erase options. Wrapping
only works for completions specified with -c or --command and are
ignored when specifying completions with -p or --path.

When erasing completions, it is possible to either erase all
completions for a specific command by specifying complete -c COMMAND
-e, or by specifying a specific completion option to delete.

When complete is called without anything that would define or erase
completions (options, arguments, wrapping, ...), it shows matching
completions instead. So complete without any arguments shows all
loaded completions, complete -c foo shows all loaded completions for
foo. Since completions are autoloaded, you will have to trigger them
first.

EXAMPLES
The short-style option -o for the gcc command needs a file argument:

   complete -c gcc -s o -r

The short-style option -d for the grep command requires one of read,
skip or recurse:

   complete -c grep -s d -x -a "read skip recurse"

The su command takes any username as an argument. Usernames are given
as the first colon-separated field in the file /etc/passwd. This can
be specified as:

   complete -x -c su -d "Username" -a "(cat /etc/passwd | cut -d : -f 1)"

The rpm command has several different modes. If the -e or --erase
flag has been specified, rpm should delete one or more packages, in
which case several switches related to deleting packages are valid,
like the nodeps switch.

This can be written as:

   complete -c rpm -n "__fish_contains_opt -s e erase" -l nodeps -d "Don't check dependencies"

where __fish_contains_opt is a function that checks the command line
buffer for the presence of a specified set of options.

To implement an alias, use the -w or --wraps option:

   complete -c hub -w git

Now hub inherits all of the completions from git. Note this can also
be specified in a function declaration (function thing -w
otherthing).

   complete -c git

Shows all completions for git.

Any command foo that doesn't support grouping multiple short options
in one string (not supporting -xf as short for -x -f) or a short
option and its value in one string (not supporting -d9 instead of -d
9) should be specified as a single-character old-style option instead
of as a short-style option; for example, complete -c foo -o s;
complete -c foo -o v would never suggest foo -ov but rather foo -o
-v.`,
    args: `complete ((-c | --command) | (-p | --path)) COMMAND [OPTIONS]
complete (-C | --do-complete) [--escape] STRING`
  },
  contains: {
    shortDescription: "test if a word is present in a list",
    description: `contains tests whether the set VALUES contains the string KEY.  If
so, contains exits with code 0; if not, it exits with code 1.

The following options are available:

-i or --index
       Print the index (number of the element in the set) of the
       first matching element.

-h or --help
       Displays help about using this command.

Note that contains interprets all arguments starting with a - as an
option to contains, until an -- argument is reached.

See the examples below.

EXAMPLE
If animals is a list of animals, the following will test if animals
contains "cat":

   if contains cat $animals
      echo Your animal list is evil!
   end

This code will add some directories to PATH if they aren't yet
included:

   for i in ~/bin /usr/local/bin
       if not contains $i $PATH
           set PATH $PATH $i
       end
   end

While this will check if function hasargs is being ran with the -q
option:

   function hasargs
       if contains -- -q $argv
           echo '$argv contains a -q option'
       end
   end

The -- here stops contains from treating -q to an option to itself.
Instead it treats it as a normal string to check.`,
    args: "contains [OPTIONS] KEY [VALUES ...]"
  },
  continue: {
    shortDescription: "Skip to the next iteration of a loop",
    description: "Within a `while` or `for` loop, `continue` skips the remaining commands in the current iteration and proceeds to the next iteration of the loop."
  },
  count: {
    shortDescription: "",
    description: ""
  }