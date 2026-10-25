".": {
    shortDescription: "source - evaluate contents of file",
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
  ":": {
    shortDescription: "No operation command",
    description: "The `:` command is a no-op (no operation) command that returns a successful (zero) exit status. It can be used as a placeholder in scripts where a command is syntactically required but no action is desired."
  },
  "[": {
    shortDescription: "Test if a statement is true",
    description: "Evaluate an expression and return a status of true (0) or false (non-zero). Unlike the `test` command, the `[` command requires a closing `]`.",
    args: "EXPRESSION ]"
  },
  _: {
    shortDescription: "",
    description: ""
  },
  abbr: {
    shortDescription: "manage fish abbreviations",
    description: `abbr manages abbreviations - user-defined words that are replaced
with longer phrases when entered.

NOTE:
   Only typed-in commands use abbreviations. Abbreviations are not
   expanded in scripts.

For example, a frequently-run command like git checkout can be
abbreviated to gco.  After entering gco and pressing Space or Enter,
the full text git checkout will appear in the command line.  To avoid
expanding something that looks like an abbreviation, the default
Control+Space binding inserts a space without expanding.

An abbreviation may match a literal word, or it may match a pattern
given by a regular expression. When an abbreviation matches a word,
that word is replaced by new text, called its expansion. This
expansion may be a fixed new phrase, or it can be dynamically created
via a fish function. This expansion occurs after pressing space or
enter.

Combining these features, it is possible to create custom syntaxes,
where a regular expression recognizes matching tokens, and the
expansion function interprets them. See the Examples section.

Changed in version 3.6.0: Previous versions of this allowed saving
abbreviations in universal variables.  That's no longer possible.
Existing variables will still be imported and abbr --erase will also
erase the variables.  We recommend adding abbreviations to
config.fish by just adding the abbr --add command.  When you run
abbr, you will see output like this

   > abbr
   abbr -a -- foo bar # imported from a universal variable, see \`help abbr\`

In that case you should take the part before the # comment and save
it in config.fish, then you can run abbr --erase to remove the
universal variable:

   > abbr >> ~/.config/fish/config.fish
   > abbr --erase (abbr --list)

ADD SUBCOMMAND
abbr [-a | --add] NAME [--position command | anywhere] [-r | --regex PATTERN]
     [--set-cursor[=MARKER]] ([-f | --function FUNCTION] | EXPANSION)

abbr --add creates a new abbreviation. With no other options, the
string NAME is replaced by EXPANSION.

With --position command, the abbreviation will only expand when it is
positioned as a command, not as an argument to another command. With
--position anywhere the abbreviation may expand anywhere in the
command line. The default is command.

With --regex, the abbreviation matches using the regular expression
given by PATTERN, instead of the literal NAME. The pattern is
interpreted using PCRE2 syntax and must match the entire token. If
multiple abbreviations match the same token, the last abbreviation
added is used.

With --set-cursor=MARKER, the cursor is moved to the first occurrence
of MARKER in the expansion. The MARKER value is erased. The MARKER
may be omitted (i.e. simply --set-cursor), in which case it defaults
to %.

With -f FUNCTION or --function FUNCTION, FUNCTION is treated as the
name of a fish function instead of a literal replacement. When the
abbreviation matches, the function will be called with the matching
token as an argument. If the function's exit status is 0 (success),
the token will be replaced by the function's output; otherwise the
token will be left unchanged. No EXPANSION may be given separately.

   Examples

   abbr --add gco git checkout

Add a new abbreviation where gco will be replaced with git checkout.

   abbr -a --position anywhere -- -C --color

Add a new abbreviation where -C will be replaced with --color. The --
allows -C to be treated as the name of the abbreviation, instead of
an option.

   abbr -a L --position anywhere --set-cursor "% | less"

Add a new abbreviation where L will be replaced with | less, placing
the cursor before the pipe.

   function last_history_item
       echo $history[1]
   end
   abbr -a !! --position anywhere --function last_history_item

This first creates a function last_history_item which outputs the
last entered command. It then adds an abbreviation which replaces !!
with the result of calling this function. Taken together, this is
similar to the !! history expansion feature of bash.

   function vim_edit
       echo vim $argv
   end
   abbr -a vim_edit_texts --position command --regex ".+\\.txt" --function vim_edit

This first creates a function vim_edit which prepends vim before its
argument. It then adds an abbreviation which matches commands ending
in .txt, and replaces the command with the result of calling this
function. This allows text files to be "executed" as a command to
open them in vim, similar to the "suffix alias" feature in zsh.

   abbr 4DIRS --set-cursor=! "$(string join \\n -- 'for dir in */' 'cd $dir' '!' 'cd ..' 'end')"

This creates an abbreviation "4DIRS" which expands to a multi-line
loop "template." The template enters each directory and then leaves
it. The cursor is positioned ready to enter the command to run in
each directory, at the location of the !, which is itself erased.

OTHER SUBCOMMANDS

   abbr --rename OLD_NAME NEW_NAME

Renames an abbreviation, from OLD_NAME to NEW_NAME

   abbr [-s | --show]

Show all abbreviations in a manner suitable for import and export

   abbr [-l | --list]

Prints the names of all abbreviation

   abbr [-e | --erase] NAME

Erases the abbreviation with the given name

   abbr -q or --query [NAME...]

Return 0 (true) if one of the NAME is an abbreviation.

   abbr -h or --help

Displays help for the abbr command.`,
    args: `abbr --add NAME [--position command | anywhere] [-r | --regex PATTERN]
[--set-cursor[=MARKER]] ([-f | --function FUNCTION] | EXPANSION)
abbr --erase NAME ...
abbr --rename OLD_WORD NEW_WORD
abbr --show
abbr --list
abbr --query NAME ...`
  },
  and: {
    shortDescription: "conditionally execute a command",
    description: `and is used to execute a command if the previous command was
successful (returned a status of 0).

and statements may be used as part of the condition in an while or if
block.

and does not change the current exit status itself, but the command
it runs most likely will. The exit status of the last foreground
command to exit can always be accessed using the $status variable.

The -h or --help option displays help about using this command.

EXAMPLE
The following code runs the make command to build a program. If the
build succeeds, make's exit status is 0, and the program is
installed. If either step fails, the exit status is 1, and make clean
is run, which removes the files created by the build process.

   make; and make install; or make clean

SEE ALSO

\u2022 or command

\u2022 not command`,
    args: "PREVIOUS; and COMMAND"
  },
  argparse: {
    shortDescription: "parse options passed to a fish script or function",
    description: `This command makes it easy for fish scripts and functions to handle
arguments. You pass arguments that define the known options, followed
by a literal --, then the arguments to be parsed (which might also
include a literal --). argparse then sets variables to indicate the
passed options with their values, and sets $argv to the remaining
arguments. See the usage section below.

Each option specification (OPTION_SPEC) is written in the domain
specific language described below. All OPTION_SPECs must appear after
any argparse flags and before the -- that separates them from the
arguments to be parsed.

Each option that is seen in the ARG list will result in variables
named _flag_X, where X is the short flag letter and the long flag
name (if they are defined). For example a --help option could cause
argparse to define one variable called _flag_h and another called
_flag_help.

The variables will be set with local scope (i.e., as if the script
had done set -l _flag_X). If the flag is a boolean (that is, it just
is passed or not, it doesn't have a value) the values are the short
and long flags seen. If the option is not a boolean the values will
be zero or more values corresponding to the values collected when the
ARG list is processed. If the flag was not seen the flag variable
will not be set.

OPTIONS
The following argparse options are available. They must appear before
all OPTION_SPECs:

-n or --name
       The command name for use in error messages. By default the
       current function name will be used, or argparse if run outside
       of a function.

-x or --exclusive OPTIONS
       A comma separated list of options that are mutually exclusive.
       You can use this more than once to define multiple sets of
       mutually exclusive options.  You give either the short or long
       version of each option, and you still need to otherwise define
       the options.

-N or --min-args NUMBER
       The minimum number of acceptable non-option arguments. The
       default is zero.

-X or --max-args NUMBER
       The maximum number of acceptable non-option arguments. The
       default is infinity.

-i or --ignore-unknown
       Ignores unknown options, keeping them and their arguments in
       $argv instead.

-s or --stop-nonopt
       Causes scanning the arguments to stop as soon as the first
       non-option argument is seen. Among other things, this is
       useful to implement subcommands that have their own options.

-h or --help
       Displays help about using this command.

USAGE
To use this command, pass the option specifications (OPTION_SPEC), a
mandatory --, and then the arguments to be parsed.

A simple example:

   argparse --name=my_function 'h/help' 'n/name=' -- $argv
   or return

If $argv is empty then there is nothing to parse and argparse returns
zero to indicate success. If $argv is not empty then it is checked
for flags -h, --help, -n and --name. If they are found they are
removed from the arguments and local variables called _flag_OPTION
are set so the script can determine which options were seen. If $argv
doesn't have any errors, like a missing mandatory value for an
option, then argparse exits with a status of zero. Otherwise it
writes appropriate error messages to stderr and exits with a status
of one.

The or return means that the function returns argparse's status if it
failed, so if it goes on argparse succeeded.

The -- argument is required. You do not have to include any option
specifications or arguments after the -- but you must include the --.
For example, this is acceptable:

   set -l argv foo
   argparse 'h/help' 'n/name' -- $argv
   argparse --min-args=1 -- $argv

But this is not:

   set -l argv
   argparse 'h/help' 'n/name' $argv

The first -- seen is what allows the argparse command to reliably
separate the option specifications and options to argparse itself
(like --ignore-unknown) from the command arguments, so it is
required.

OPTION SPECIFICATIONS
Each option specification consists of:

\u2022 An optional alphanumeric short flag character, followed by a / if
  the short flag can be used by someone invoking your command or, for
  backwards compatibility, a - if it should not be exposed as a valid
  short flag (in which case it will also not be exposed as a flag
  variable).

\u2022 An optional long flag name, which if not present the short flag can
  be used, and if that is also not present, an error is reported

\u2022 Nothing if the flag is a boolean that takes no argument or is an
  integer flag, or

     \u2022 = if it requires a value and only the last instance of the
       flag is saved, or

     \u2022 =? if it takes an optional value and only the last instance of
       the flag is saved, or

     \u2022 =+ if it requires a value and each instance of the flag is
       saved.

\u2022 Optionally a ! followed by fish script to validate the value.
  Typically this will be a function to run. If the exit status is
  zero the value for the flag is valid. If non-zero the value is
  invalid. Any error messages should be written to stdout (not
  stderr). See the section on Flag Value Validation for more
  information.

See the fish_opt command for a friendlier but more verbose way to
create option specifications.

If a flag is not seen when parsing the arguments then the
corresponding _flag_X var(s) will not be set.

INTEGER FLAG
Sometimes commands take numbers directly as options, like foo -55. To
allow this one option spec can have the # modifier so that any
integer will be understood as this flag, and the last number will be
given as its value (as if = was used).

The # must follow the short flag letter (if any), and other modifiers
like = are not allowed, except for - (for backwards compatibility):

   m#maximum

This does not read numbers given as +NNN, only those that look like
flags - -NNN.

NOTE: OPTIONAL ARGUMENTS
An option defined with =? can take optional arguments. Optional
arguments have to be directly attached to the option they belong to.

That means the argument will only be used for the option if you use
it like:

   cmd --flag=value
   # or
   cmd  -fvalue

but not if used like:

   cmd --flag value
   # "value" here will be used as a positional argument
   # and "--flag" won't have an argument.

If this weren't the case, using an option without an optional
argument would be difficult if you also wanted to use positional
arguments.

For example:

   grep --color auto
   # Here "auto" will be used as the search string,
   # "color" will not have an argument and will fall back to the default,
   # which also *happens to be* auto.
   grep --color always
   # Here grep will still only use color "auto"matically
   # and search for the string "always".

This isn't specific to argparse but common to all things using
getopt(3) (if they have optional arguments at all). That grep example
is how GNU grep actually behaves.

FLAG VALUE VALIDATION
Sometimes you need to validate the option values. For example, that
it is a valid integer within a specific range, or an ip address, or
something entirely different. You can always do this after argparse
returns but you can also request that argparse perform the validation
by executing arbitrary fish script. To do so simply append an !
(exclamation-mark) then the fish script to be run. When that code is
executed three vars will be defined:

\u2022 _argparse_cmd will be set to the value of the value of the argparse
  --name value.

\u2022 _flag_name will be set to the short or long flag that being
  processed.

\u2022 _flag_value will be set to the value associated with the flag being
  processed.

These variables are passed to the function as local exported
variables.

The script should write any error messages to stdout, not stderr. It
should return a status of zero if the flag value is valid otherwise a
non-zero status to indicate it is invalid.

Fish ships with a _validate_int function that accepts a --min and
--max flag. Let's say your command accepts a -m or --max flag and the
minimum allowable value is zero and the maximum is 5. You would
define the option like this: m/max=!_validate_int --min 0 --max 5.
The default if you just call _validate_int without those flags is to
simply check that the value is a valid integer with no limits on the
min or max value allowed.

Here are some examples of flag validations:

   # validate that a path is a directory
   argparse 'p/path=!test -d "$_flag_value"' -- --path $__fish_config_dir
   # validate that a function does not exist
   argparse 'f/func=!not functions -q "$_flag_value"' -- -f alias
   # validate that a string matches a regex
   argparse 'c/color=!string match -rq \\'^#?[0-9a-fA-F]{6}$\\' "$_flag_value"' -- -c 'c0ffee'
   # validate with a validator function
   argparse 'n/num=!_validate_int --min 0 --max 99' -- --num 42

EXAMPLE OPTION_SPECS
Some OPTION_SPEC examples:

\u2022 h/help means that both -h and --help are valid. The flag is a
  boolean and can be used more than once. If either flag is used then
  _flag_h and _flag_help will be set to however either flag was seen,
  as many times as it was seen. So it could be set to -h, -h and
  --help, and count $_flag_h would yield "3".

\u2022 help means that only --help is valid. The flag is a boolean and can
  be used more than once. If it is used then _flag_help will be set
  as above. Also h-help (with an arbitrary short letter) for
  backwards compatibility.

\u2022 longonly= is a flag --longonly that requires an option, there is no
  short flag or even short flag variable.

\u2022 n/name= means that both -n and --name are valid. It requires a
  value and can be used at most once. If the flag is seen then
  _flag_n and _flag_name will be set with the single mandatory value
  associated with the flag.

\u2022 n/name=? means that both -n and --name are valid. It accepts an
  optional value and can be used at most once. If the flag is seen
  then _flag_n and _flag_name will be set with the value associated
  with the flag if one was provided else it will be set with no
  values.

\u2022 name=+ means that only --name is valid. It requires a value and can
  be used more than once. If the flag is seen then _flag_name will be
  set with the values associated with each occurrence.

\u2022 x means that only -x is valid. It is a boolean that can be used
  more than once. If it is seen then _flag_x will be set as above.

\u2022 x=, x=?, and x=+ are similar to the n/name examples above but there
  is no long flag alternative to the short flag -x.

\u2022 #max (or #-max) means that flags matching the regex "^--?\\d+$" are
  valid. When seen they are assigned to the variable _flag_max. This
  allows any valid positive or negative integer to be specified by
  prefixing it with a single "-". Many commands support this idiom.
  For example head -3 /a/file to emit only the first three lines of
  /a/file.

\u2022 n#max means that flags matching the regex "^--?\\d+$" are valid.
  When seen they are assigned to the variables _flag_n and _flag_max.
  This allows any valid positive or negative integer to be specified
  by prefixing it with a single "-". Many commands support this
  idiom. For example head -3 /a/file to emit only the first three
  lines of /a/file. You can also specify the value using either flag:
  -n NNN or --max NNN in this example.

\u2022 #longonly causes the last integer option to be stored in
  _flag_longonly.

After parsing the arguments the argv variable is set with local scope
to any values not already consumed during flag processing. If there
are no unbound values the variable is set but count $argv will be
zero.

If an error occurs during argparse processing it will exit with a
non-zero status and print error messages to stderr.

EXAMPLES
A simple use:

   argparse h/help -- $argv
   or return

   if set -q _flag_help
       # TODO: Print help here
       return 0
   end

This just wants one option - -h / --help. Any other option is an
error. If it is given it prints help and exits.

How fish_add_path - add to the path parses its args:

   argparse -x g,U -x P,U -x a,p g/global U/universal P/path p/prepend a/append h/help m/move v/verbose n/dry-run -- $argv

There are a variety of boolean flags, all with long and short
versions. A few of these cannot be used together, and that is what
the -x flag is used for.  -x g,U means that --global and --universal
or their short equivalents conflict, and if they are used together
you get an error.  In this case you only need to give the short or
long flag, not the full option specification.

After this it figures out which variable it should operate on
according to the --path flag:

   set -l var fish_user_paths
   set -q _flag_path
   and set var PATH

LIMITATIONS
One limitation with --ignore-unknown is that, if an unknown option is
given in a group with known options, the entire group will be kept in
$argv. argparse will not do any permutations here.

For instance:

   argparse --ignore-unknown h -- -ho
   echo $_flag_h # is -h, because -h was given
   echo $argv # is still -ho

This limitation may be lifted in future.

Additionally, it can only parse known options up to the first unknown
option in the group - the unknown option could take options, so it
isn't clear what any character after an unknown option means.`,
    args: "argparse [OPTIONS] OPTION_SPEC ... -- [ARG ...]"
  },
  begin: {
    shortDescription: "start a new block of code",
    description: `begin is used to create a new block of code.

A block allows the introduction of a new variable scope, redirection
of the input or output of a set of commands as a group, or to specify
precedence when using the conditional commands like and.

The block is unconditionally executed. begin; ...; end is equivalent
to if true; ...; end.

begin does not change the current exit status itself. After the block
has completed, $status will be set to the status returned by the most
recent command.

The -h or --help option displays help about using this command.

EXAMPLE
The following code sets a number of variables inside of a block
scope. Since the variables are set inside the block and have local
scope, they will be automatically deleted when the block ends.

   begin
       set -l PIRATE Yarrr

       ...
   end

   echo $PIRATE
   # This will not output anything, since the PIRATE variable
   # went out of scope at the end of the block

In the following code, all output is redirected to the file out.html.

   begin
       echo $xml_header
       echo $html_header
       if test -e $file
           ...
       end
       ...
   end > out.html`,
    args: "begin; [COMMANDS ...]; end"
  },
  bg: {
    shortDescription: "send jobs to background",
    description: `bg sends jobs to the background, resuming them if they are stopped.

A background job is executed simultaneously with fish, and does not
have access to the keyboard. If no job is specified, the last job to
be used is put in the background. If PID is specified, the jobs
containing the specified process IDs are put in the background.

For compatibility with other shells, job expansion syntax is
supported for bg. A PID of the format %1 will be interpreted as the
PID of job 1. Job numbers can be seen in the output of jobs.

When at least one of the arguments isn't a valid job specifier, bg
will print an error without backgrounding anything.

When all arguments are valid job specifiers, bg will background all
matching jobs that exist.

The -h or --help option displays help about using this command.

EXAMPLE
bg 123 456 789 will background the jobs that contain processes 123,
456 and 789.

If only 123 and 789 exist, it will still background them and print an
error about 456.

bg 123 banana or bg banana 123 will complain that "banana" is not a
valid job specifier.

bg %1 will background job 1.`,
    args: "bg [PID ...]"
  }