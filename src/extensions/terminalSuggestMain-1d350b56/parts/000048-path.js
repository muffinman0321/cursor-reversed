path: {
    shortDescription: "manipulate and check paths",
    description: `path performs operations on paths.

PATH arguments are taken from the command line unless standard input
is connected to a pipe or a file, in which case they are read from
standard input, one PATH per line. It is an error to supply PATH
arguments on both the command line and on standard input.

Arguments starting with - are normally interpreted as switches; --
causes the following arguments not to be treated as switches even if
they begin with -. Switches and required arguments are recognized
only on the command line.

When a path starts with -, path filter and path normalize will
prepend ./ on output to avoid it being interpreted as an option
otherwise, so it's safe to pass path's output to other commands that
can handle relative paths.

All subcommands accept a -q or --quiet switch, which suppresses the
usual output but exits with the documented status. In this case these
commands will quit early, without reading all of the available input.

All subcommands also accept a -Z or --null-out switch, which makes
them print output separated with NUL instead of newlines. This is for
further processing, e.g. passing to another path, or xargs -0. This
is not recommended when the output goes to the terminal or a command
substitution.

All subcommands also accept a -z or --null-in switch, which makes
them accept arguments from stdin separated with NULL-bytes. Since
Unix paths can't contain NULL, that makes it possible to handle all
possible paths and read input from e.g. find -print0. If arguments
are given on the commandline this has no effect. This should mostly
be unnecessary since path automatically starts splitting on NULL if
one appears in the first PATH_MAX bytes, PATH_MAX being the operating
system's maximum length for a path plus a NULL byte.

Some subcommands operate on the paths as strings and so work on
nonexistent paths, while others need to access the paths themselves
and so filter out nonexistent paths.

The following subcommands are available.

BASENAME SUBCOMMAND

   path basename [-z | --null-in] [-Z | --null-out] [-q | --quiet] [PATH ...]

path basename returns the last path component of the given path, by
removing the directory prefix and removing trailing slashes. In other
words, it is the part that is not the dirname. For files you might
call it the "filename".

It returns 0 if there was a basename, i.e. if the path wasn't empty
or just slashes.

   Examples

   > path basename ./foo.mp4
   foo.mp4

   > path basename ../banana
   banana

   > path basename /usr/bin/
   bin

   > path basename /usr/bin/*
   # This prints all files in /usr/bin/
   # A selection:
   cp
   fish
   grep
   rm

DIRNAME SUBCOMMAND

   path dirname [-z | --null-in] [-Z | --null-out] [-q | --quiet] [PATH ...]

path dirname returns the dirname for the given path. This is the part
before the last "/", discounting trailing slashes. In other words, it
is the part that is not the basename (discounting superfluous
slashes).

It returns 0 if there was a dirname, i.e. if the path wasn't empty or
just slashes.

   Examples

   > path dirname ./foo.mp4
   .

   > path dirname ../banana
   ..

   > path dirname /usr/bin/
   /usr

EXTENSION SUBCOMMAND

   path extension [-z | --null-in] [-Z | --null-out] [-q | --quiet] [PATH ...]

path extension returns the extension of the given path. This is the
part after (and including) the last ".", unless that "." followed a
"/" or the basename is "." or "..", in which case there is no
extension and an empty line is printed.

If the filename ends in a ".", only a "." is printed.

It returns 0 if there was an extension.

   Examples

   > path extension ./foo.mp4
   .mp4

   > path extension ../banana
   # an empty line, status 1

   > path extension ~/.config
   # an empty line, status 1

   > path extension ~/.config.d
   .d

   > path extension ~/.config.
   .

   > set -l path (path change-extension '' ./foo.mp4)
   > set -l extension (path extension ./foo.mp4)
   > echo $path$extension
   # reconstructs the original path again.
   ./foo.mp4

FILTER SUBCOMMAND

   path filter [-z | --null-in] [-Z | --null-out] [-q | --quiet] \\
       [-d] [-f] [-l] [-r] [-w] [-x] \\
       [-v | --invert] [(-t | --type) TYPE] [(-p | --perm) PERMISSION] [PATH ...]

path filter returns all of the given paths that match the given
checks. In all cases, the paths need to exist, nonexistent paths are
always filtered.

The available filters are:

\u2022 -t or --type with the options: "dir", "file", "link", "block",
  "char", "fifo" and "socket", in which case the path needs to be a
  directory, file, link, block device, character device, named pipe
  or socket, respectively.

\u2022 -d, -f and -l are short for --type=dir, --type=file and
  --type=link, respectively. There are no shortcuts for the other
  types.

\u2022 -p or --perm with the options: "read", "write", and "exec", as well
  as "suid", "sgid", "user" (referring to the path owner) and "group"
  (referring to the path's group), in which case the path needs to
  have all of the given permissions for the current user.

\u2022 -r, -w and -x are short for --perm=read, --perm=write and
  --perm=exec, respectively. There are no shortcuts for the other
  permissions.

Note that the path needs to be any of the given types, but have all
of the given permissions. This is because having a path that is both
writable and executable makes sense, but having a path that is both a
directory and a file doesn't. Links will count as the type of the
linked-to file, so links to files count as files, links to
directories count as directories.

The filter options can either be given as multiple options, or
comma-separated - path filter -t dir,file or path filter --type dir
--type file are equivalent.

With --invert, the meaning of the filtering is inverted - any path
that wouldn't pass (including by not existing) passes, and any path
that would pass fails.

When a path starts with -, path filter will prepend ./ to avoid it
being interpreted as an option otherwise.

It returns 0 if at least one path passed the filter.

path is is shorthand for path filter -q, i.e. just checking without
producing output, see The is subcommand.

   Examples

   > path filter /usr/bin /usr/argagagji
   # The (hopefully) nonexistent argagagji is filtered implicitly:
   /usr/bin

   > path filter --type file /usr/bin /usr/bin/fish
   # Only fish is a file
   /usr/bin/fish

   > path filter --type file,dir --perm exec,write /usr/bin/fish /home/me
   # fish is a file, which passes, and executable, which passes,
   # but probably not writable, which fails.
   #
   # $HOME is a directory and both writable and executable, typically.
   # So it passes.
   /home/me

   > path filter -fdxw /usr/bin/fish /home/me
   # This is the same as above: "-f" is "--type=file", "-d" is "--type=dir",
   # "-x" is short for "--perm=exec" and "-w" short for "--perm=write"!
   /home/me

   > path filter -fx $PATH/*
   # Prints all possible commands - the first entry of each name is what fish would execute!

IS SUBCOMMAND

   path is [-z | --null-in] [-Z | --null-out] [-q | --quiet] \\
       [-d] [-f] [-l] [-r] [-w] [-x] \\
       [-v | --invert] [(-t | --type) TYPE] [(-p | --perm) PERMISSION] [PATH ...]

path is is short for path filter -q. It returns true if any of the
given files passes the filter, but does not produce any output.

--quiet can still be passed for compatibility but is redundant. The
options are the same as for path filter.

   Examples

   > path is /usr/bin /usr/argagagji
   # /usr/bin exists, so this returns a status of 0 (true). It prints nothing.
   > path is /usr/argagagji
   # /usr/argagagji does not, so this returns a status of 1 (false). It also prints nothing.
   > path is -fx /bin/sh
   # /bin/sh is usually an executable file, so this returns true.

MTIME SUBCOMMAND

   path mtime [-z | --null-in] [-Z | --null-out] [-q | --quiet] [-R | --relative] [PATH ...]

path mtime returns the last modification time ("mtime" in unix
jargon) of the given paths, in seconds since the unix epoch (the
beginning of the 1st of January 1970).

With --relative (or -R), it prints the number of seconds since the
modification time. It only reads the current time once at start, so
in case multiple paths are given the times are all relative to the
start of path mtime -R running.

If you want to know if a file is newer or older than another file,
consider using test -nt instead. See the test documentation.

It returns 0 if reading mtime for any path succeeded.

   Examples

   > date +%s
   # This prints the current time as seconds since the epoch
   1657217847

   > path mtime /etc/
   1657213796

   > path mtime -R /etc/
   4078
   # So /etc/ on this system was last modified a little over an hour ago

   # This is the same as
   > math (date +%s) - (path mtime /etc/)

NORMALIZE SUBCOMMAND

   path normalize [-z | --null-in] [-Z | --null-out] [-q | --quiet] [PATH ...]

path normalize returns the normalized versions of all paths. That
means it squashes duplicate "/" (except for two leading "//"),
collapses "../" with earlier components and removes "." components.

Unlike realpath or path resolve, it does not make the paths absolute.
It also does not resolve any symlinks. As such it can operate on
non-existent paths.

Because it operates on paths as strings and doesn't resolve symlinks,
it works sort of like pwd -L and cd. E.g. path normalize link/.. will
return ., just like cd link; cd .. would return to the current
directory. For a physical view of the filesystem, see path resolve.

Leading "./" components are usually removed. But when a path starts
with -, path normalize will add it instead to avoid confusion with
options.

It returns 0 if any normalization was done, i.e. any given path
wasn't in canonical form.

   Examples

   > path normalize /usr/bin//../../etc/fish
   # The "//" is squashed and the ".." components neutralize the components before
   /etc/fish

   > path normalize /bin//bash
   # The "//" is squashed, but /bin isn't resolved even if your system links it to /usr/bin.
   /bin/bash

   > path normalize ./my/subdirs/../sub2
   my/sub2

   > path normalize -- -/foo
   ./-/foo

RESOLVE SUBCOMMAND

   path resolve [-z | --null-in] [-Z | --null-out] [-q | --quiet] [PATH ...]

path resolve returns the normalized, physical and absolute versions
of all paths. That means it resolves symlinks and does what path
normalize does: it squashes duplicate "/", collapses "../" with
earlier components and removes "." components. Then it turns that
path into the absolute path starting from the filesystem root "/".

It is similar to realpath, as it creates the "real", canonical
version of the path. However, for paths that can't be resolved, e.g.
if they don't exist or form a symlink loop, it will resolve as far as
it can and normalize the rest.

Because it resolves symlinks, it works sort of like pwd -P. E.g. path
resolve link/.. will return the parent directory of what the link
points to, just like cd link; cd (pwd -P)/.. would go to it. For a
logical view of the filesystem, see path normalize.

It returns 0 if any normalization or resolution was done, i.e. any
given path wasn't in canonical form.

   Examples

   > path resolve /bin//sh
   # The "//" is squashed, and /bin is resolved if your system links it to /usr/bin.
   # sh here is bash (this is common on linux systems)
   /usr/bin/bash

   > path resolve /bin/foo///bar/../baz
   # Assuming /bin exists and is a symlink to /usr/bin, but /bin/foo doesn't.
   # This resolves the /bin/ and normalizes the nonexistent rest:
   /usr/bin/foo/baz

CHANGE-EXTENSION SUBCOMMAND

   path change-extension [-z | --null-in] [-Z | --null-out] \\
       [-q | --quiet] EXTENSION [PATH ...]

path change-extension returns the given paths, with their extension
changed to the given new extension. The extension is the part after
(and including) the last ".", unless that "." followed a "/" or the
basename is "." or "..", in which case there is no previous extension
and the new one is simply added.

If the extension is empty, any previous extension is stripped, along
with the ".". This is, of course, the inverse of path extension.

One leading dot on the extension is ignored, so ".mp3" and "mp3" are
treated the same.

It returns 0 if it was given any paths.

   Examples

   > path change-extension mp4 ./foo.wmv
   ./foo.mp4

   > path change-extension .mp4 ./foo.wmv
   ./foo.mp4

   > path change-extension '' ../banana
   ../banana
   # but status 1, because there was no extension.

   > path change-extension '' ~/.config
   /home/alfa/.config
   # status 1

   > path change-extension '' ~/.config.d
   /home/alfa/.config
   # status 0

   > path change-extension '' ~/.config.
   /home/alfa/.config
   # status 0

SORT SUBCOMMAND

   path sort [-z | --null-in] [-Z | --null-out] \\
       [-q | --quiet] [-r | --reverse] \\
       [--key=basename|dirname|path] [PATH ...]

path sort returns the given paths in sorted order. They are sorted in
the same order as globs - alphabetically, but with runs of numerical
digits compared numerically.

With --reverse or -r the sort is reversed.

With --key= only the given part of the path is compared, e.g.
--key=dirname causes only the dirname to be compared, --key=basename
only the basename and --key=path causes the entire path to be
compared (this is the default).

With --unique or -u the sort is deduplicated, meaning only the first
of a run that have the same key is kept. So if you are sorting by
basename, then only the first of each basename is used.

The sort used is stable, so sorting first by basename and then by
dirname works and causes the files to be grouped according to
directory.

It currently returns 0 if it was given any paths.

   Examples

   > path sort 10-foo 2-bar
   2-bar
   10-foo

   > path sort --reverse 10-foo 2-bar
   10-foo
   2-bar

   > path sort --unique --key=basename $fish_function_path/*.fish
   # prints a list of all function files fish would use, sorted by name.

COMBINING PATH
path is meant to be easy to combine with itself, other tools and
fish.

This is why

\u2022 path's output is automatically split by fish if it goes into a
  command substitution, so just doing (path ...) handles all paths,
  even those containing newlines, correctly

\u2022 path has --null-in to handle null-delimited input (typically
  automatically detected!), and --null-out to pass on null-delimited
  output

Some examples of combining path:

   # Expand all paths in the current directory, leave only executable files, and print their resolved path
   path filter -zZ -xf -- * | path resolve -z

   # The same thing, but using find (note -maxdepth needs to come first or find will scream)
   # (this also depends on your particular version of find)
   # Note the \`-z\` is unnecessary for any sensible version of find - if \`path\` sees a NULL,
   # it will split on NULL automatically.
   find . -maxdepth 1 -type f -executable -print0 | path resolve -z

   set -l paths (path filter -p exec $PATH/fish -Z | path resolve)`,
    args: `path basename GENERAL_OPTIONS [PATH ...]
path dirname GENERAL_OPTIONS  [PATH ...]
path extension GENERAL_OPTIONS [PATH ...]
path filter GENERAL_OPTIONS [-v | --invert]
    [-d] [-f] [-l] [-r] [-w] [-x]
    [(-t | --type) TYPE] [(-p | --perm) PERMISSION] [PATH ...]
path is GENERAL_OPTIONS [(-v | --invert)] [(-t | --type) TYPE]
    [-d] [-f] [-l] [-r] [-w] [-x]
    [(-p | --perm) PERMISSION] [PATH ...]
path mtime GENERAL_OPTIONS [(-R | --relative)] [PATH ...]
path normalize GENERAL_OPTIONS [PATH ...]
path resolve GENERAL_OPTIONS [PATH ...]
path change-extension GENERAL_OPTIONS EXTENSION [PATH ...]
path sort GENERAL_OPTIONS [-r | --reverse]
    [-u | --unique] [--key=basename|dirname|path] [PATH ...]

GENERAL_OPTIONS
    [-z | --null-in] [-Z | --null-out] [-q | --quiet]`
  },
  printf: {
    shortDescription: "Display formatted text",
    description: "The `printf` command formats and prints text according to a specified format string. Unlike `echo`, `printf` does not append a newline unless explicitly included in the format.",
    args: "FORMAT [ARGUMENT...]"
  },
  pwd: {
    shortDescription: "output the current working directory",
    description: `NOTE: This page documents the fish builtin pwd.  To see the
documentation on the pwd command you might have, use command man pwd.

pwd outputs (prints) the current working directory.

The following options are available:

-L or --logical
       Output the logical working directory, without resolving
       symlinks (default behavior).

-P or --physical
       Output the physical working directory, with symlinks resolved.

-h or --help
       Displays help about using this command.

SEE ALSO
Navigate directories using the directory history or the directory
stack`,
    args: `pwd [-P | --physical]
pwd [-L | --logical]`
  },
  random: {
    shortDescription: "generate random number",
    description: `random generates a pseudo-random integer from a uniform distribution.
The range (inclusive) depends on the arguments.

No arguments indicate a range of 0 to 32767 (inclusive).

If one argument is specified, the internal engine will be seeded with
the argument for future invocations of random and no output will be
produced.

Two arguments indicate a range from START to END (both START and END
included).

Three arguments indicate a range from START to END with a spacing of
STEP between possible outputs.

random choice will select one random item from the succeeding
arguments.

The -h or --help option displays help about using this command.

Note that seeding the engine will NOT give the same result across
different systems.

You should not consider random cryptographically secure, or even
statistically accurate.

EXAMPLE
The following code will count down from a random even number between
10 and 20 to 1:

   for i in (seq (random 10 2 20) -1 1)
       echo $i
   end

And this will open a random picture from any of the subdirectories:

   open (random choice **.jpg)

Or, to only get even numbers from 2 to 20:

   random 2 2 20

Or odd numbers from 1 to 3:

   random 1 2 3 # or 1 2 4`,
    args: `random
random SEED
random START END
random START STEP END
random choice [ITEMS ...]`
  },
  read: {
    shortDescription: "read line of input into variables",
    description: `read reads from standard input and either writes the result back to
standard output (for use in command substitution), or stores the
result in one or more shell variables. By default, read reads a
single line and splits it into variables on spaces or tabs.
Alternatively, a null character or a maximum number of characters can
be used to terminate the input, and other delimiters can be given.
Unlike other shells, there is no default variable (such as REPLY) for
storing the result - instead, it is printed on standard output.

The following options are available:

-c CMD or --command CMD
       Sets the initial string in the interactive mode command buffer
       to CMD.

-d or --delimiter DELIMITER
       Splits on DELIMITER. DELIMITER will be used as an entire
       string to split on, not a set of characters.

-g or --global
       Makes the variables global.

-s or --silent
       Masks characters written to the terminal, replacing them with
       asterisks. This is useful for reading things like passwords or
       other sensitive information.

-f or --function
       Scopes the variable to the currently executing function. It is
       erased when the function ends.

-l or --local
       Scopes the variable to the currently executing block. It is
       erased when the block ends. Outside of a block, this is the
       same as --function.

-n or --nchars NCHARS
       Makes read return after reading NCHARS characters or the end
       of the line, whichever comes first.

-p or --prompt PROMPT_CMD
       Uses the output of the shell command PROMPT_CMD as the prompt
       for the interactive mode. The default prompt command is
       set_color green; echo read; set_color normal; echo "> "

-P or --prompt-str PROMPT_STR
       Uses the PROMPT_STR as the prompt for the interactive mode. It
       is equivalent to echo $PROMPT_STR and is provided solely to
       avoid the need to frame the prompt as a command. All special
       characters in the string are automatically escaped before
       being passed to the echo command.

-R or --right-prompt RIGHT_PROMPT_CMD
       Uses the output of the shell command RIGHT_PROMPT_CMD as the
       right prompt for the interactive mode. There is no default
       right prompt command.

-S or --shell
       Enables syntax highlighting, tab completions and command
       termination suitable for entering shellscript code in the
       interactive mode. NOTE: Prior to fish 3.0, the short opt for
       --shell was -s, but it has been changed for compatibility with
       bash's -s short opt for --silent.

-t -or --tokenize
       Causes read to split the input into variables by the shell's
       tokenization rules. This means it will honor quotes and
       escaping. This option is of course incompatible with other
       options to control splitting like --delimiter and does not
       honor IFS (like fish's tokenizer). It saves the tokens in the
       manner they'd be passed to commands on the commandline, so
       e.g. a\\ b is stored as a b. Note that currently it leaves
       command substitutions intact along with the parentheses.

-u or --unexport
       Prevents the variables from being exported to child processes
       (default behaviour).

-U or --universal
       Causes the specified shell variable to be made universal.

-x or --export
       Exports the variables to child processes.

-a or --list
       Stores the result as a list in a single variable. This option
       is also available as --array for backwards compatibility.

-z or --null
       Marks the end of the line with the NUL character, instead of
       newline. This also disables interactive mode.

-L or --line
       Reads each line into successive variables, and stops after
       each variable has been filled. This cannot be combined with
       the --delimiter option.

Without the --line option, read reads a single line of input from
standard input, breaks it into tokens, and then assigns one token to
each variable specified in VARIABLES. If there are more tokens than
variables, the complete remainder is assigned to the last variable.

If no option to determine how to split like --delimiter, --line or
--tokenize is given, the variable IFS is used as a list of characters
to split on. Relying on the use of IFS is deprecated and this
behaviour will be removed in future versions. The default value of
IFS contains space, tab and newline characters. As a special case, if
IFS is set to the empty string, each character of the input is
considered a separate token.

With the --line option, read reads a line of input from standard
input into each provided variable, stopping when each variable has
been filled. The line is not tokenized.

If no variable names are provided, read enters a special case that
simply provides redirection from standard input to standard output,
useful for command substitution. For instance, the fish shell command
below can be used to read data that should be provided via a command
line argument from the console instead of hardcoding it in the
command itself, allowing the command to both be reused as-is in
various contexts with different input values and preventing possibly
sensitive text from being included in the shell history:

   mysql -uuser -p(read)

When running in this mode, read does not split the input in any way
and text is redirected to standard output without any further
processing or manipulation.

If -a or --array is provided, only one variable name is allowed and
the tokens are stored as a list in this variable.

See the documentation for set for more details on the scoping rules
for variables.

When read reaches the end-of-file (EOF) instead of the terminator,
the exit status is set to 1.  Otherwise, it is set to 0.

In order to protect the shell from consuming too many system
resources, read will only consume a maximum of 100 MiB (104857600
bytes); if the terminator is not reached before this limit then
VARIABLE is set to empty and the exit status is set to 122. This
limit can be altered with the fish_read_limit variable. If set to 0
(zero), the limit is removed.

EXAMPLE
read has a few separate uses.

The following code stores the value 'hello' in the shell variable
foo.

   echo hello|read foo

The while command is a neat way to handle command output
line-by-line:

   printf '%s\\n' line1 line2 line3 line4 | while read -l foo
                     echo "This is another line: $foo"
                 end

Delimiters given via "-d" are taken as one string:

   echo a==b==c | read -d == -l a b c
   echo $a # a
   echo $b # b
   echo $c # c

--tokenize honors quotes and escaping like the shell's argument
passing:

   echo 'a\\ b' | read -t first second
   echo $first # outputs "a b", $second is empty

   echo 'a"foo bar"b (command echo wurst)*" "{a,b}' | read -lt -l a b c
   echo $a # outputs 'afoo barb' (without the quotes)
   echo $b # outputs '(command echo wurst)* {a,b}' (without the quotes)
   echo $c # nothing

For an example on interactive use, see Querying for user input.`,
    args: "read [OPTIONS] [VARIABLE ...]"
  },
  realpath: {
    shortDescription: "Resolve and print the absolute path",
    description: "Convert each provided path to its absolute, canonical form by resolving symbolic links and relative path components.",
    args: "PATH..."
  },
  return: {
    shortDescription: "stop the current inner function",
    description: `return halts a currently running function.  The exit status is set to
N if it is given.  If return is invoked outside of a function or dot
script it is equivalent to exit.

It is often added inside of a conditional block such as an if
statement or a switch statement to conditionally stop the executing
function and return to the caller; it can also be used to specify the
exit status of a function.

If at the top level of a script, it exits with the given status, like
exit.  If at the top level in an interactive session, it will set
status, but not exit the shell.

The -h or --help option displays help about using this command.

EXAMPLE
An implementation of the false command as a fish function:

   function false
       return 1
   end`,
    args: "return [N]"
  },
  set: {
    shortDescription: "display and change shell variables",
    description: `set manipulates shell variables.

If both NAME and VALUE are provided, set assigns any values to
variable NAME.  Variables in fish are lists, multiple values are
allowed.  One or more variable INDEX can be specified including
ranges (not for all options.)

If no VALUE is given, the variable will be set to the empty list.

If set is ran without arguments, it prints the names and values of
all shell variables in sorted order.  Passing scope or export flags
allows filtering this to only matching variables, so set --local
would only show local variables.

With --erase and optionally a scope flag set will erase the matching
variable (or the variable of that name in the smallest possible
scope).

With --show, set will describe the given variable names, explaining
how they have been defined - in which scope with which values and
options.

The following options control variable scope:

-U or --universal
       Sets a universal variable.  The variable will be immediately
       available to all the user's fish instances on the machine, and
       will be persisted across restarts of the shell.

-f or --function
       Sets a variable scoped to the executing function.  It is
       erased when the function ends.

-l or --local
       Sets a locally-scoped variable in this block.  It is erased
       when the block ends.  Outside of a block, this is the same as
       --function.

-g or --global
       Sets a globally-scoped variable.  Global variables are
       available to all functions running in the same shell.  They
       can be modified or erased.

These options modify how variables operate:

--export or -x
       Causes the specified shell variable to be exported to child
       processes (making it an "environment variable").

--unexport or -u
       Causes the specified shell variable to NOT be exported to
       child processes.

--path Treat specified variable as a path variable; variable will be
       split on colons (:) and will be displayed joined by colons
       when quoted (echo "$PATH") or exported.

--unpath
       Causes variable to no longer be treated as a path variable.
       Note: variables ending in "PATH" are automatically path
       variables.

Further options:

-a or --append NAME VALUE ...
       Appends VALUES to the current set of values for variable NAME.
       Can be used with --prepend to both append and prepend at the
       same time.  This cannot be used when assigning to a variable
       slice.

-p or --prepend NAME VALUE ...
       Prepends VALUES to the current set of values for variable
       NAME.  This can be used with --append to both append and
       prepend at the same time.  This cannot be used when assigning
       to a variable slice.

-e or --erase NAME*[*INDEX]
       Causes the specified shell variables to be erased.  Supports
       erasing from multiple scopes at once.  Individual items in a
       variable at INDEX in brackets can be specified.

-q or --query NAME*[*INDEX]
       Test if the specified variable names are defined.  If an INDEX
       is provided, check for items at that slot.  Does not output
       anything, but the shell status is set to the number of
       variables specified that were not defined, up to a maximum of
       255.  If no variable was given, it also returns 255.

-n or --names
       List only the names of all defined variables, not their value.
       The names are guaranteed to be sorted.

-S or --show
       Shows information about the given variables.  If no variable
       names are given then all variables are shown in sorted order.
       It shows the scopes the given variables are set in, along with
       the values in each and whether or not it is exported.  No
       other flags can be used with this option.

-L or --long
       Do not abbreviate long values when printing set variables.

-h or --help
       Displays help about using this command.

If a variable is set to more than one value, the variable will be a
list with the specified elements.  If a variable is set to zero
elements, it will become a list with zero elements.

If the variable name is one or more list elements, such as PATH[1 3
7], only those list elements specified will be changed.  If you
specify a negative index when expanding or assigning to a list
variable, the index will be calculated from the end of the list.  For
example, the index -1 means the last index of a list.

The scoping rules when creating or updating a variable are:

\u2022 Variables may be explicitly set as universal, global, function, or
  local.  Variables with the same name but in a different scope will
  not be changed.

\u2022 If the scope of a variable is not explicitly set but a variable by
  that name has been previously defined, the scope of the existing
  variable is used.  If the variable is already defined in multiple
  scopes, the variable with the narrowest scope will be updated.

\u2022 If a variable's scope is not explicitly set and there is no
  existing variable by that name, the variable will be local to the
  currently executing function.  Note that this is different from
  using the -l or --local flag, in which case the variable will be
  local to the most-inner currently executing block, while without
  them the variable will be local to the function as a whole.  If no
  function is executing, the variable will be set in the global
  scope.

The exporting rules when creating or updating a variable are
identical to the scoping rules for variables:

\u2022 Variables may be explicitly set to either exported or not exported.
  When an exported variable goes out of scope, it is unexported.

\u2022 If a variable is not explicitly set to be exported or not exported,
  but has been previously defined, the previous exporting rule for
  the variable is kept.

\u2022 If a variable is not explicitly set to be either exported or
  unexported and has never before been defined, the variable will not
  be exported.

In query mode, the scope to be examined can be specified.  Whether
the variable has to be a path variable or exported can also be
specified.

In erase mode, if variable indices are specified, only the specified
slices of the list variable will be erased.

set requires all options to come before any other arguments.  For
example, set flags -l will have the effect of setting the value of
the variable flags to '-l', not making the variable local.

EXIT STATUS
In assignment mode, set does not modify the exit status, but passes
along whatever status was set, including by command substitutions.
This allows capturing the output and exit status of a subcommand,
like in if set output (command).

In query mode, the exit status is the number of variables that were
not found.

In erase mode, set exits with a zero exit status in case of success,
with a non-zero exit status if the commandline was invalid, if any of
the variables did not exist or was a special read-only variable.

EXAMPLES
Print all global, exported variables:

   > set -gx

Set the value of the variable $foo to be 'hi'.:

   > set foo hi

Append the value "there" to the variable $foo:

   > set -a foo there

Remove $smurf from the scope:

   > set -e smurf

Remove $smurf from the global and universal scopes:

   > set -e -Ug smurf

Change the fourth element of the $PATH list to ~/bin:

   > set PATH[4] ~/bin

Outputs the path to Python if type -p returns true:

   if set python_path (type -p python)
       echo "Python is at $python_path"
   end

Setting a variable doesn't modify $status; a command substitution
still will, though:

   > echo $status
   0
   > false
   > set foo bar
   > echo $status
   1
   > true
   > set foo banana (false)
   > echo $status
   1

VAR=VALUE command sets a variable for just one command, like other
shells.  This runs fish with a temporary home directory:

   > HOME=(mktemp -d) fish

(which is essentially the same as):

   > begin; set -lx HOME (mktemp -d); fish; end

NOTES

\u2022 Fish versions prior to 3.0 supported the syntax set PATH[1] PATH[4]
  /bin /sbin, which worked like set PATH[1 4] /bin /sbin.`,
    args: `set
set (-f | --function) (-l | local) (-g | --global) (-U | --universal)
set [-Uflg] NAME [VALUE ...]
set [-Uflg] NAME[[INDEX ...]] [VALUE ...]
set (-a | --append) [-flgU] NAME VALUE ...
set (-q | --query) (-e | --erase) [-flgU] [NAME][[INDEX]] ...]
set (-S | --show) [NAME ...]`
  }