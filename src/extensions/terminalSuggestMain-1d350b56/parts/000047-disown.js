disown: {
    shortDescription: "remove a process from the list of jobs",
    description: `disown removes the specified job from the list of jobs. The job
itself continues to exist, but fish does not keep track of it any
longer.

Jobs in the list of jobs are sent a hang-up signal when fish
terminates, which usually causes the job to terminate; disown allows
these processes to continue regardless.

If no process is specified, the most recently-used job is removed
(like bg and fg).  If one or more PIDs are specified, jobs with the
specified process IDs are removed from the job list. Invalid jobs are
ignored and a warning is printed.

If a job is stopped, it is sent a signal to continue running, and a
warning is printed. It is not possible to use the bg builtin to
continue a job once it has been disowned.

disown returns 0 if all specified jobs were disowned successfully,
and 1 if any problems were encountered.

The --help or -h option displays help about using this command.

EXAMPLE
firefox &; disown will start the Firefox web browser in the
background and remove it from the job list, meaning it will not be
closed when the fish process is closed.

disown (jobs -p) removes all jobs from the job list without
terminating them.`,
    args: "disown [PID ...]"
  },
  echo: {
    shortDescription: "",
    description: ""
  },
  else: {
    shortDescription: "Execute commands if the previous condition was false",
    description: "In an `if` block, the `else` section contains commands that execute if none of the preceding `if` or `else if` conditions were true."
  },
  emit: {
    shortDescription: "emit a generic event",
    description: `emit emits, or fires, an event. Events are delivered to, or caught
by, special functions called event handlers. The arguments are passed
to the event handlers as function arguments.

The --help or -h option displays help about using this command.

EXAMPLE
The following code first defines an event handler for the generic
event named 'test_event', and then emits an event of that type.

   function event_test --on-event test_event
       echo event test: $argv
   end

   emit test_event something

NOTES
Note that events are only sent to the current fish process as there
is no way to send events from one fish process to another.`,
    args: "emit EVENT_NAME [ARGUMENTS ...]"
  },
  end: {
    shortDescription: "Terminate a block of code",
    description: "Conclude a block of code initiated by constructs like `if`, `switch`, `while`, `for`, or `function`."
  },
  eval: {
    shortDescription: "Execute arguments as a command",
    description: "Concatenate all arguments into a single command and execute it. This allows for dynamic construction and execution of commands.",
    args: "COMMAND..."
  },
  exec: {
    shortDescription: "execute command in current process",
    description: `exec replaces the currently running shell with a new command. On
successful completion, exec never returns. exec cannot be used inside
a pipeline.

The --help or -h option displays help about using this command.

EXAMPLE
exec emacs starts up the emacs text editor, and exits fish. When
emacs exits, the session will terminate.`,
    args: "exec COMMAND"
  },
  exit: {
    shortDescription: "exit the shell",
    description: `exit is a special builtin that causes the shell to exit. Either 255
or the CODE supplied is used, whichever is lesser.  Otherwise, the
exit status will be that of the last command executed.

If exit is called while sourcing a file (using the source builtin)
the rest of the file will be skipped, but the shell itself will not
exit.

The --help or -h option displays help about using this command.`,
    args: "exit [CODE]"
  },
  false: {
    shortDescription: "Return an unsuccessful result",
    description: "A command that returns a non-zero exit status, indicating failure. It is often used in scripts to represent a false condition."
  },
  fg: {
    shortDescription: "bring job to foreground",
    description: `The fg builtin brings the specified job to the foreground, resuming
it if it is stopped.  While a foreground job is executed, fish is
suspended.  If no job is specified, the last job to be used is put in
the foreground.  If PID is specified, the job containing a process
with the specified process ID is put in the foreground.

For compatibility with other shells, job expansion syntax is
supported for fg. A PID of the format %1 will foreground job 1.  Job
numbers can be seen in the output of jobs.

The --help or -h option displays help about using this command.

EXAMPLE
fg will put the last job in the foreground.

fg %3 will put job 3 into the foreground.`,
    args: "fg [PID]"
  },
  for: {
    shortDescription: "perform a set of commands multiple times",
    description: `for is a loop construct. It will perform the commands specified by
COMMANDS multiple times. On each iteration, the local variable
specified by VARNAME is assigned a new value from VALUES. If VALUES
is empty, COMMANDS will not be executed at all. The VARNAME is
visible when the loop terminates and will contain the last value
assigned to it. If VARNAME does not already exist it will be set in
the local scope. For our purposes if the for block is inside a
function there must be a local variable with the same name. If the
for block is not nested inside a function then global and universal
variables of the same name will be used if they exist.

Much like set, for does not modify $status, but the evaluation of its
subordinate commands can.

The -h or --help option displays help about using this command.

EXAMPLE

   for i in foo bar baz; echo $i; end

   # would output:
   foo
   bar
   baz

NOTES
The VARNAME was local to the for block in releases prior to 3.0.0.
This means that if you did something like this:

   for var in a b c
       if break_from_loop
           break
       end
   end
   echo $var

The last value assigned to var when the loop terminated would not be
available outside the loop. What echo $var would write depended on
what it was set to before the loop was run. Likely nothing.`,
    args: "for VARNAME in [VALUES ...]; COMMANDS ...; end"
  },
  function: {
    shortDescription: "create a function",
    description: `function creates a new function NAME with the body BODY.

A function is a list of commands that will be executed when the name
of the function is given as a command.

The following options are available:

-a NAMES or --argument-names NAMES
       Assigns the value of successive command-line arguments to the
       names given in NAMES. These are the same arguments given in
       argv, and are still available there. See also Argument
       Handling.

-d DESCRIPTION or --description DESCRIPTION
       A description of what the function does, suitable as a
       completion description.

-w WRAPPED_COMMAND or --wraps WRAPPED_COMMAND
       Inherit completions from the given WRAPPED_COMMAND. See the
       documentation for complete for more information.

-e EVENT_NAME or --on-event EVENT_NAME
       Run this function when the specified named event is emitted.
       Fish internally generates named events, for example, when
       showing the prompt. Custom events can be emitted using the
       emit command.

-v VARIABLE_NAME or --on-variable VARIABLE_NAME
       Run this function when the variable VARIABLE_NAME changes
       value. Note that fish makes no guarantees on any particular
       timing or even that the function will be run for every single
       set. Rather it will be run when the variable has been set at
       least once, possibly skipping some values or being run when
       the variable has been set to the same value (except for
       universal variables set in other shells - only changes in the
       value will be picked up for those).

-j PID or --on-job-exit PID
       Run this function when the job containing a child process with
       the given process identifier PID exits. Instead of a PID, the
       string 'caller' can be specified. This is only allowed when in
       a command substitution, and will result in the handler being
       triggered by the exit of the job which created this command
       substitution.

-p PID or --on-process-exit PID
       Run this function when the fish child process with process ID
       PID exits. Instead of a PID, for backward compatibility,
       "%self" can be specified as an alias for $fish_pid, and the
       function will be run when the current fish instance exits.

-s SIGSPEC or --on-signal SIGSPEC
       Run this function when the signal SIGSPEC is delivered.
       SIGSPEC can be a signal number, or the signal name, such as
       SIGHUP (or just HUP). Note that the signal must have been
       delivered to fish; for example, Ctrl-C sends SIGINT to the
       foreground process group, which will not be fish if you are
       running another command at the time. Observing a signal will
       prevent fish from exiting in response to that signal.

-S or --no-scope-shadowing
       Allows the function to access the variables of calling
       functions. Normally, any variables inside the function that
       have the same name as variables from the calling function are
       "shadowed", and their contents are independent of the calling
       function.

       It's important to note that this does not capture referenced
       variables or the scope at the time of function declaration! At
       this time, fish does not have any concept of closures, and
       variable lifetimes are never extended. In other words, by
       using --no-scope-shadowing the scope of the function each time
       it is run is shared with the scope it was called from rather
       than the scope it was defined in.

-V or --inherit-variable NAME
       Snapshots the value of the variable NAME and defines a local
       variable with that same name and value when the function is
       defined. This is similar to a closure in other languages like
       Python but a bit different. Note the word "snapshot" in the
       first sentence. If you change the value of the variable after
       defining the function, even if you do so in the same scope
       (typically another function) the new value will not be used by
       the function you just created using this option. See the
       function notify example below for how this might be used.

The event handler switches (on-event, on-variable, on-job-exit,
on-process-exit and on-signal) cause a function to run automatically
at specific events. New named events for --on-event can be fired
using the emit builtin. Fish already generates a few events, see
Event handlers for more.

Functions may not be named the same as a reserved keyword. These are
elements of fish syntax or builtin commands which are essential for
the operations of the shell. Current reserved words are [, , and,
argparse, begin, break, builtin, case, command, continue, else, end,
eval, exec, for, function, if, not, or, read, return, set, status,
string, switch, test, time, and while.

EXAMPLE

   function ll
       ls -l $argv
   end

will run the ls command, using the -l option, while passing on any
additional files and switches to ls.

   function mkdir -d "Create a directory and set CWD"
       command mkdir $argv
       if test $status = 0
           switch $argv[(count $argv)]
               case '-*'

               case '*'
                   cd $argv[(count $argv)]
                   return
           end
       end
   end

This will run the mkdir command, and if it is successful, change the
current working directory to the one just created.

   function notify
       set -l job (jobs -l -g)
       or begin; echo "There are no jobs" >&2; return 1; end

       function _notify_job$job --on-job-exit $job --inherit-variable job
           echo -n \\a # beep
           functions -e _notify_job$job
       end
   end

This will beep when the most recent job completes.

NOTES
Events are only received from the current fish process as there is no
way to send events from one fish process to another.

SEE MORE
For more explanation of how functions fit into fish, see Functions.`,
    args: "function NAME [OPTIONS]; BODY; end"
  },
  functions: {
    shortDescription: "print or erase functions",
    description: `functions prints or erases functions.

The following options are available:

-a or --all
       Lists all functions, even those whose name starts with an
       underscore.

-c or --copy OLDNAME NEWNAME
       Creates a new function named NEWNAME, using the definition of
       the OLDNAME function.

-d or --description DESCRIPTION
       Changes the description of this function.

-e or --erase
       Causes the specified functions to be erased. This also means
       that it is prevented from autoloading in the current session.
       Use funcsave to remove the saved copy.

-D or --details
       Reports the path name where the specified function is defined
       or could be autoloaded, stdin if the function was defined
       interactively or on the command line or by reading standard
       input, - if the function was created via source, and n/a if
       the function isn't available. (Functions created via alias
       will return -, because alias uses source internally.) If the
       --verbose option is also specified then five lines are
       written:

       \u2022 the pathname as already described,

       \u2022 autoloaded, not-autoloaded or n/a,

       \u2022 the line number within the file or zero if not applicable,

       \u2022 scope-shadowing if the function shadows the vars in the
         calling function (the normal case if it wasn't defined with
         --no-scope-shadowing), else no-scope-shadowing, or n/a if
         the function isn't defined,

       \u2022 the function description minimally escaped so it is a single
         line, or n/a if the function isn't defined or has no
         description.

       You should not assume that only five lines will be written
       since we may add additional information to the output in the
       future.

--no-details
       Turns off function path reporting, so just the definition will
       be printed.

-n or --names
       Lists the names of all defined functions.

-q or --query
       Tests if the specified functions exist.

-v or --verbose
       Make some output more verbose.

-H or --handlers
       Show all event handlers.

-t or --handlers-type TYPE
       Show all event handlers matching the given TYPE.

-h or --help
       Displays help about using this command.

The default behavior of functions, when called with no arguments, is
to print the names of all defined functions. Unless the -a option is
given, no functions starting with underscores are included in the
output.

If any non-option parameters are given, the definition of the
specified functions are printed.

Copying a function using -c copies only the body of the function, and
does not attach any event notifications from the original function.

Only one function's description can be changed in a single invocation
of functions -d.

The exit status of functions is the number of functions specified in
the argument list that do not exist, which can be used in concert
with the -q option.

EXAMPLES

   functions -n
   # Displays a list of currently-defined functions

   functions -c foo bar
   # Copies the 'foo' function to a new function called 'bar'

   functions -e bar
   # Erases the function \`\`bar\`\`

SEE MORE
For more explanation of how functions fit into fish, see Functions.`,
    args: `functions [-a | --all] [-n | --names]
functions [-D | --details] [-v] FUNCTION
functions -c OLDNAME NEWNAME
functions -d DESCRIPTION FUNCTION
functions [-e | -q] FUNCTION ...`
  },
  history: {
    shortDescription: "show and manipulate command history",
    description: `history is used to search, delete, and otherwise manipulate the
history of interactive commands.

The following operations (sub-commands) are available:

search Returns history items matching the search string. If no search
       string is provided it returns all history items. This is the
       default operation if no other operation is specified. You only
       have to explicitly say history search if you wish to search
       for one of the subcommands. The --contains search option will
       be used if you don't specify a different search option.
       Entries are ordered newest to oldest unless you use the
       --reverse flag. If stdout is attached to a tty the output will
       be piped through your pager by the history function. The
       history builtin simply writes the results to stdout.

delete Deletes history items. The --contains search option will be
       used if you don't specify a different search option. If you
       don't specify --exact a prompt will be displayed before any
       items are deleted asking you which entries are to be deleted.
       You can enter the word "all" to delete all matching entries.
       You can enter a single ID (the number in square brackets) to
       delete just that single entry. You can enter more than one ID,
       or an ID range separated by a space to delete multiple
       entries. Just press [enter] to not delete anything. Note that
       the interactive delete behavior is a feature of the history
       function. The history builtin only supports --exact
       --case-sensitive deletion.

merge  Immediately incorporates history changes from other sessions.
       Ordinarily fish ignores history changes from sessions started
       after the current one. This command applies those changes
       immediately.

save   Immediately writes all changes to the history file. The shell
       automatically saves the history file; this option is provided
       for internal use and should not normally need to be used by
       the user.

clear  Clears the history file. A prompt is displayed before the
       history is erased asking you to confirm you really want to
       clear all history unless builtin history is used.

clear-session
       Clears the history file from all activity of the current
       session. Note: If history merge or builtin history merge is
       run in a session, only the history after this will be erased.

The following options are available:

These flags can appear before or immediately after one of the
sub-commands listed above.

-C or --case-sensitive
       Does a case-sensitive search. The default is case-insensitive.
       Note that prior to fish 2.4.0 the default was case-sensitive.

-c or --contains
       Searches items in the history that contain the specified text
       string. This is the default for the --search flag. This is not
       currently supported by the delete subcommand.

-e or --exact
       Searches or deletes items in the history that exactly match
       the specified text string. This is the default for the delete
       subcommand. Note that the match is case-insensitive by
       default. If you really want an exact match, including letter
       case, you must use the -C or --case-sensitive flag.

-p or --prefix
       Searches items in the history that begin with the specified
       text string. This is not currently supported by the delete
       subcommand.

-t or --show-time
       Prepends each history entry with the date and time the entry
       was recorded. By default it uses the strftime format # %c%n.
       You can specify another format; e.g., --show-time="%Y-%m-%d
       %H:%M:%S " or --show-time="%a%I%p". The short option, -t,
       doesn't accept a strftime format string; it only uses the
       default format. Any strftime format is allowed, including %s
       to get the raw UNIX seconds since the epoch.

-z or --null
       Causes history entries written by the search operations to be
       terminated by a NUL character rather than a newline. This
       allows the output to be processed by read -z to correctly
       handle multiline history entries.

-*NUMBER* -n NUMBER or --max NUMBER
       Limits the matched history items to the first NUMBER matching
       entries. This is only valid for history search.

-R or --reverse
       Causes the history search results to be ordered oldest to
       newest. Which is the order used by most shells. The default is
       newest to oldest.

-h or --help
       Displays help for this command.

EXAMPLE

   history clear
   # Deletes all history items

   history search --contains "foo"
   # Outputs a list of all previous commands containing the string "foo".

   history delete --prefix "foo"
   # Interactively deletes commands which start with "foo" from the history.
   # You can select more than one entry by entering their IDs separated by a space.

CUSTOMIZING THE NAME OF THE HISTORY FILE
By default interactive commands are logged to
$XDG_DATA_HOME/fish/fish_history (typically
~/.local/share/fish/fish_history).

You can set the fish_history variable to another name for the current
shell session. The default value (when the variable is unset) is fish
which corresponds to $XDG_DATA_HOME/fish/fish_history. If you set it
to e.g. fun, the history would be written to
$XDG_DATA_HOME/fish/fun_history. An empty string means history will
not be stored at all. This is similar to the private session features
in web browsers.

You can change fish_history at any time (by using set -x fish_history
"session_name") and it will take effect right away. If you set it to
"default", it will use the default session name (which is "fish").

Other shells such as bash and zsh use a variable named HISTFILE for a
similar purpose. Fish uses a different name to avoid conflicts and
signal that the behavior is different (session name instead of a file
path). Also, if you set the var to anything other than fish or
default it will inhibit importing the bash history. That's because
the most common use case for this feature is to avoid leaking private
or sensitive history when giving a presentation.

NOTES
If you specify both --prefix and --contains the last flag seen is
used.

Note that for backwards compatibility each subcommand can also be
specified as a long option. For example, rather than history search
you can type history --search. Those long options are deprecated and
will be removed in a future release.`,
    args: `history [search] [--show-time] [--case-sensitive]
[--exact | --prefix | --contains] [--max N] [--null] [--reverse]
                 [SEARCH_STRING ...]
history delete [--case-sensitive]
               [--exact | --prefix | --contains] SEARCH_STRING ...
history merge
history save
history clear
history clear-session`
  },
  if: {
    shortDescription: "conditionally execute a command",
    description: `if will execute the command CONDITION. If the condition's exit status
is 0, the commands COMMANDS_TRUE will execute.  If the exit status is
not 0 and else is given, COMMANDS_FALSE will be executed.

You can use and or or in the condition. See the second example below.

The exit status of the last foreground command to exit can always be
accessed using the $status variable.

The -h or --help option displays help about using this command.

EXAMPLE
The following code will print foo.txt exists if the file foo.txt
exists and is a regular file, otherwise it will print bar.txt exists
if the file bar.txt exists and is a regular file, otherwise it will
print foo.txt and bar.txt do not exist.

   if test -f foo.txt
       echo foo.txt exists
   else if test -f bar.txt
       echo bar.txt exists
   else
       echo foo.txt and bar.txt do not exist
   end

The following code will print "foo.txt exists and is readable" if
foo.txt is a regular file and readable

   if test -f foo.txt
      and test -r foo.txt
      echo "foo.txt exists and is readable"
   end`,
    args: `if CONDITION; COMMANDS_TRUE ...;
[else if CONDITION2; COMMANDS_TRUE2 ...;]
[else; COMMANDS_FALSE ...;]
end`
  },
  jobs: {
    shortDescription: "print currently running jobs",
    description: `jobs prints a list of the currently running jobs and their status.

jobs accepts the following options:

-c or --command
       Prints the command name for each process in jobs.

-g or --group
       Only prints the group ID of each job.

-l or --last
       Prints only the last job to be started.

-p or --pid
       Prints the process ID for each process in all jobs.

-q or --query
       Prints no output for evaluation of jobs by exit status only.
       For compatibility with old fish versions this is also --quiet
       (but this is deprecated).

-h or --help
       Displays help about using this command.

On systems that support this feature, jobs will print the CPU usage
of each job since the last command was executed. The CPU usage is
expressed as a percentage of full CPU activity. Note that on
multiprocessor systems, the total activity may be more than 100%.

Arguments of the form PID or %JOBID restrict the output to jobs with
the selected process identifiers or job numbers respectively.

If the output of jobs is redirected or if it is part of a command
substitution, the column header that is usually printed is omitted,
making it easier to parse.

The exit status of jobs is 0 if there are running background jobs and
1 otherwise.

EXAMPLE
jobs outputs a summary of the current jobs, such as two long-running
tasks in this example:

   Job Group   State   Command
   2   26012   running nc -l 55232 < /dev/random &
   1   26011   running python tests/test_11.py &`,
    args: "jobs [OPTIONS] [PID | %JOBID]"
  },
  math: {
    shortDescription: "perform mathematics calculations",
    description: `math performs mathematical calculations.  It supports simple
operations such as addition, subtraction, and so on, as well as
functions like abs(), sqrt() and ln().

By default, the output shows up to 6 decimal places.  To change the
number of decimal places, use the --scale option, including --scale=0
for integer output.  Trailing zeroes will always be trimmed.

Keep in mind that parameter expansion happens before expressions are
evaluated.  This can be very useful in order to perform calculations
involving shell variables or the output of command substitutions, but
it also means that parenthesis (()) and the asterisk (*) glob
character have to be escaped or quoted.  x can also be used to denote
multiplication, but it needs to be followed by whitespace to
distinguish it from hexadecimal numbers.

Parentheses for functions are optional - math sin pi prints 0.
However, a comma will bind to the inner function, so math pow sin 3,
5 is an error because it tries to give sin the arguments 3 and 5.
When in doubt, use parentheses.

math ignores whitespace between arguments and takes its input as
multiple arguments (internally joined with a space), so math 2 +2 and
math "2 +    2" work the same.  math 2 2 is an error.

The following options are available:

-s N or --scale N
       Sets the scale of the result.  N must be an integer or the
       word "max" for the maximum scale.  A scale of zero causes
       results to be truncated, not rounded. Any non-integer
       component is thrown away.  So 3/2 returns 1 rather than 2
       which 1.5 would normally round to.  This is for compatibility
       with bc which was the basis for this command prior to fish
       3.0.0.  Scale values greater than zero causes the result to be
       rounded using the usual rules to the specified number of
       decimal places.

-b BASE or --base BASE
       Sets the numeric base used for output (math always understands
       hexadecimal numbers as input).  It currently understands "hex"
       or "16" for hexadecimal and "octal" or "8" for octal and
       implies a scale of 0 (other scales cause an error), so it will
       truncate the result down to an integer.  This might change in
       the future.  Hex numbers will be printed with a 0x prefix.
       Octal numbers will have a prefix of 0 but aren't understood by
       math as input.

-h or --help
       Displays help about using this command.

RETURN VALUES
If the expression is successfully evaluated and doesn't
over/underflow or return NaN the return status is zero (success) else
one.

SYNTAX
math knows some operators, constants, functions and can (obviously)
read numbers.

For numbers, . is always the radix character regardless of locale -
2.5, not 2,5.  Scientific notation (10e5) and hexadecimal (0xFF) are
also available.

math allows you to use underscores as visual separators for digit
grouping. For example, you can write 1_000_000, 0x_89_AB_CD_EF, and
1.234_567_e89.

OPERATORS
math knows the following operators:

+      for addition

-      for subtraction

* or x for multiplication. * is the glob character and needs to be
       quoted or escaped, x needs to be followed by whitespace or it
       looks like 0x hexadecimal notation.

/      for division

^      for exponentiation

%      for modulo

( or ) for grouping. These need to be quoted or escaped because ()
       denotes a command substitution.

They are all used in an infix manner - 5 + 2, not + 5 2.

CONSTANTS
math knows the following constants:

e      Euler's number

pi     \u03C0, you know this one.  Half of Tau

tau    Equivalent to 2\u03C0, or the number of radians in a circle

Use them without a leading $ - pi - 3 should be about 0.

FUNCTIONS
math supports the following functions:

abs    the absolute value, with positive sign

acos   arc cosine

asin   arc sine

atan   arc tangent

atan2  arc tangent of two variables

bitand, bitor and bitxor
       perform bitwise operations.  These will throw away any
       non-integer parts and interpret the rest as an int.

       Note: bitnot and bitnand don't exist. This is because numbers
       in math don't really have a width in terms of bits, and these
       operations necessarily care about leading zeroes.

       If you need to negate a specific number you can do it with an
       xor with a mask, e.g.:

          > math --base=hex bitxor 0x0F, 0xFF
          0xF0

          > math --base=hex bitxor 0x2, 0x3
          # Here we mask with 0x3 == 0b111, so our number is 3 bits wide
          # Only the 1 bit isn't set.
          0x1

ceil   round number up to the nearest integer

cos    the cosine

cosh   hyperbolic cosine

exp    the base-e exponential function

fac    factorial - also known as x! (x * (x - 1) * (x - 2) * ... * 1)

floor  round number down to the nearest integer

ln     the base-e logarithm

log or log10
       the base-10 logarithm

log2   the base-2 logarithm

max    returns the largest of the given numbers - this takes an
       arbitrary number of arguments (but at least one)

min    returns the smallest of the given numbers - this takes an
       arbitrary number of arguments (but at least one)

ncr    "from n choose r" combination function - how many subsets of
       size r can be taken from n (order doesn't matter)

npr    the number of subsets of size r that can be taken from a set
       of n elements (including different order)

pow(x,y)
       returns x to the y (and can be written as x ^ y)

round  rounds to the nearest integer, away from 0

sin    the sine function

sinh   the hyperbolic sine

sqrt   the square root - (can also be written as x ^ 0.5)

tan    the tangent

tanh   the hyperbolic tangent

All of the trigonometric functions use radians (the pi-based scale,
not 360\xB0).

EXAMPLES
math 1+1 outputs 2.

math $status - 128 outputs the numerical exit status of the last
command minus 128.

math 10 / 6 outputs 1.666667.

math -s0 10.0 / 6.0 outputs 1.

math -s3 10 / 6 outputs 1.666.

math "sin(pi)" outputs 0.

math 5 \\* 2 or math "5 * 2" or math 5 "*" 2 all output 10.

math 0xFF outputs 255, math 0 x 3 outputs 0 (because it computes 0
multiplied by 3).

math bitand 0xFE, 0x2e outputs 46.

math "bitor(9,2)" outputs 11.

math --base=hex 192 prints 0xc0.

math 'ncr(49,6)' prints 13983816 - that's the number of possible
picks in 6-from-49 lotto.

math max 5,2,3,1 prints 5.

COMPATIBILITY NOTES
Fish 1.x and 2.x releases relied on the bc command for handling math
expressions. Starting with fish 3.0.0 fish uses the tinyexpr library
and evaluates the expression without the involvement of any external
commands.

You don't need to use -- before the expression, even if it begins
with a minus sign which might otherwise be interpreted as an invalid
option. If you do insert -- before the expression, it will cause
option scanning to stop just like for every other command and it
won't be part of the expression.`,
    args: "math [(-s | --scale) N] [(-b | --base) BASE] EXPRESSION ..."
  },
  not: {
    shortDescription: "negate the exit status of a job",
    description: `not negates the exit status of another command. If the exit status is
zero, not returns 1. Otherwise, not returns 0.

The -h or --help option displays help about using this command.

EXAMPLE
The following code reports an error and exits if no file named spoon
can be found.

   if not test -f spoon
       echo There is no spoon
       exit 1
   end`,
    args: "not COMMAND [OPTIONS ...]"
  },
  or: {
    shortDescription: "conditionally execute a command",
    description: `or is used to execute a command if the previous command was not
successful (returned a status of something other than 0).

or statements may be used as part of the condition in an if or while
block.

or does not change the current exit status itself, but the command it
runs most likely will. The exit status of the last foreground command
to exit can always be accessed using the $status variable.

The -h or --help option displays help about using this command.

EXAMPLE
The following code runs the make command to build a program. If the
build succeeds, the program is installed. If either step fails, make
clean is run, which removes the files created by the build process.

   make; and make install; or make clean

SEE ALSO

\u2022 and command`,
    args: "COMMAND1; or COMMAND2"
  }