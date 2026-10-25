read: {
    shortDescription: "Read a line from input",
    description: `*\\[* **-u** *n \\] \\[ \\[name\\]\\[***?***prompt\\] \\] \\[ name \\... \\]* Read one line and break it into fields using the characters in **\\$IFS** *as separators, except as noted below.* The first field is assigned to the first *name, the second field* to the second *name, etc., with leftover* fields assigned to the last *name.* If *name is omitted then* **REPLY** *is used for scalars and* **reply** *for arrays.*

> **-r** Raw mode: a \`**\\\\***\` at the end of a line does not signify line* continuation and backslashes in the line don\\'t quote the following character and are not removed.
>
> **-s**
>
> :   Don\\'t echo back characters if reading from the terminal.
>
> **-q**
>
> :   Read only one character from the terminal and set *name to* \`**y***\` if this character was \`***y***\` or \`***Y***\` and to \`***n***\` otherwise.* With this flag set the return status is zero only if the character was \`**y***\` or \`***Y***\`. This option may be used with a timeout (see* **-t***); if* the read times out, or encounters end of file, status 2 is returned. Input is read from the terminal unless one of **-u** *or* **-p** *is present. This option* may also be used within zle widgets.
>
> **-k** *\\[ num \\]*
>
> :   Read only one (or *num) characters. All are assigned to the first* *name, without word splitting. This flag is ignored when* **-q** *is* present. Input is read from the terminal unless one of **-u** *or* **-p** is present. This option may also be used within zle widgets.
>
>     Note that despite the mnemonic \`key\` this option does read full characters, which may consist of multiple bytes if the option **MULTIBYTE** *is set.*
>
> **-z**
>
> :   Read one entry from the editor buffer stack and assign it to the first *name, without word splitting. Text is pushed onto the stack with* \`**print -z***\` or with* **push-line** *from the line editor (see* *zshzle(1)). This flag is ignored when the* **-k** *or* **-q** *flags are present.*
>
> **-e**
>
> **-E** The input read is printed (echoed) to the standard output. If the **-e** flag is used, no input is assigned to the parameters.
>
> **-A**
>
> :   The first *name is taken as the name of an array and all words are* assigned to it.
>
> **-c**
>
> **-l** These flags are allowed only if called inside a function used for completion (specified with the **-K** *flag to* **compctl***). If the* **-c** *flag is given, the words of the* current command are read. If the **-l** *flag is given, the whole* line is assigned as a scalar. If both flags are present, **-l** is used and **-c** *is ignored.*
>
> **-n**
>
> :   Together with **-c***, the number of the word the cursor is on is* read. With **-l***, the index of the character the cursor is on is* read. Note that the command name is word number 1, not word 0, and that when the cursor is at the end of the line, its character index is the length of the line plus one.
>
> **-u** *n*
>
> :   Input is read from file descriptor *n.*
>
> **-p**
>
> :   Input is read from the coprocess.
>
> **-d** *delim*
>
> :   Input is terminated by the first character of *delim instead of* by newline.
>
> **-t** *\\[ num \\]*
>
> :   Test if input is available before attempting to read. If *num* is present, it must begin with a digit and will be evaluated to give a number of seconds, which may be a floating point number; in this case the read times out if input is not available within this time. If *num is not present, it is taken to be zero, so that* **read** *returns immediately if no input is available.* If no input is available, return status 1 and do not set any variables. This option is not available when reading from the editor buffer with **-z***, when called from within completion with* **-c** *or* **-l***, with* **-q** *which clears the input queue before reading, or within zle where* other mechanisms should be used to test for input. Note that read does not attempt to alter the input processing mode. The default mode is canonical input, in which an entire line is read at a time, so usually \`**read -t***\` will not read anything until an entire line has* been typed. However, when reading from the terminal with **-k** input is processed one key at a time; in this case, only availability of the first character is tested, so that e.g. \`**read -t -k 2***\` can still* block on the second character. Use two instances of \`**read -t -k***\` if* this is not what is wanted.
>
> If the first argument contains a \`**?***\`, the remainder of this* word is used as a *prompt on standard error when the shell* is interactive.
>
> The value (exit status) of **read** *is 1 when an end-of-file is* encountered, or when **-c** *or* **-l** *is present and the command is* not called from a **compctl** *function, or as described for* **-q***.* Otherwise the value is 0.
>
> The behavior of some combinations of the **-k***,* **-p***,* **-q***,* **-u** and **-z** *flags is undefined. Presently* **-q** *cancels all the others,* **-p** *cancels* **-u***,* **-k** *cancels* **-z***, and otherwise* **-z** cancels both **-p** *and* **-u***.*
>
> The **-c** *or* **-l** *flags cancel any and all of* **-kpquz***.*`,
    args: "read [ -rszpqAclneE ] [ -t [ num ] ] [ -k [ num ] ] [ -d delim ]"
  },
  readonly: {
    shortDescription: "Mark variables as read-only",
    description: ":   Same as **typeset -r***. With the* **POSIX_BUILTINS** *option set, same* as **typeset -gr***.*",
    args: "readonly"
  },
  rehash: {
    shortDescription: "Recompute command hash table",
    description: ":   Same as **hash -r***.*",
    args: "rehash"
  },
  return: {
    shortDescription: "Return from a function",
    description: `:   Causes a shell function or \`**.***\` script to return to* the invoking script with the return status specified by an arithmetic expression *n.* For example, the following prints \`**42***\`:*

    > () { integer foo=40; return "foo + 2" }
    >     echo $?

    If *n* is omitted, the return status is that of the last command executed.

    If **return** *was executed from a trap in a* **TRAP***NAL function,* the effect is different for zero and non-zero return status. With zero status (or after an implicit return at the end of the trap), the shell will return to whatever it was previously processing; with a non-zero status, the shell will behave as interrupted except that the return status of the trap is retained. Note that the numeric value of the signal which caused the trap is passed as the first argument, so the statement \`**return \\"128+\\$1\\"***\` will return the same status as if the signal* had not been trapped.`,
    args: "return [ n ]"
  },
  sched: {
    shortDescription: "Schedule commands",
    description: ":   See the section `The zsh/sched Module` in *zshmodules(1).*",
    args: "sched"
  },
  set: {
    shortDescription: "Set shell options",
    description: "*\\[ arg \\... \\]* Set the options for the shell and/or set the positional parameters, or declare and set an array. If the **-s** *option is given, it causes the* specified arguments to be sorted before assigning them to the positional parameters (or to the array *name if* **-A** *is used). With* **+s** sort arguments in descending order. For the meaning of the other flags, see *zshoptions(1). Flags may be specified by name using the* **-o** *option. If no option* name is supplied with **-o***, the current option states are printed: see* the description of **setopt** *below for more information on the format.* With **+o** *they are printed in a form that can be used as input* to the shell.\n\n> If the **-A** *flag is specified, name is set to an array containing* the given *args; if no name is specified, all arrays are printed* together with their values.\n>\n> If **+A** *is used and name is an array, the* given arguments will replace the initial elements of that array; if no *name is specified, all arrays are printed without their values.*\n>\n> The behaviour of arguments after **-A** *name or* **+A** *name* depends on whether the option **KSH_ARRAYS** *is set. If it is not set, all* arguments following *name are treated as values for the array,* regardless of their form. If the option is set, normal option processing continues at that point; only regular arguments are treated as values for the array. This means that\n>\n> > set -A array -x -- foo\n>\n> sets **array** *to `***-x -- foo***` if* **KSH_ARRAYS** *is not set, but sets* the array to **foo** *and turns on the option `***-x***` if it is set.*\n>\n> If the **-A** *flag is not present, but there are arguments beyond the* options, the positional parameters are set. If the option list (if any) is terminated by `**--***`, and there are no further arguments, the* positional parameters will be unset.\n>\n> If no arguments and no `**--***` are given, then the names and values of* all parameters are printed on the standard output. If the only argument is `**+***`, the names of all parameters are printed.*\n>\n> For historical reasons, `**set -***` is treated as `***set +xv***`* and `**set -** *args` as `***set +xv \\--** *args` when in* any other emulation mode than zsh\\'s native mode.",
    args: "set [ {+|-}options | {+|-}o [ option_name ] ] ... [ {+|-}A [ name ] ]"
  },
  setcap: {
    shortDescription: "Set capabilities",
    description: ":   See the section `The zsh/cap Module` in *zshmodules(1).*",
    args: "setcap"
  },
  setopt: {
    shortDescription: "Set shell options",
    description: `:   Set the options for the shell. All options specified either with flags or by name are set.

    If no arguments are supplied, the names of all options currently set are printed. The form is chosen so as to minimize the differences from the default options for the current emulation (the default emulation being native **zsh***, shown as* **\\<Z\\>** *in* *zshoptions(1)).* Options that are on by default for the emulation are shown with the prefix **no** *only if they are off, while other options are* shown without the prefix **no** *and only if they are on. In addition to* options changed from the default state by the user, any options activated automatically by the shell (for example, **SHIN_STDIN** *or* **INTERACTIVE***)* will be shown in the list. The format is further modified by the option **KSH_OPTION_PRINT***, however the rationale for choosing options with* or without the **no** *prefix remains the same in this case.*

    If the **-m** *flag is given the arguments are taken as patterns* (which should be quoted to protect them from filename expansion), and all options with names matching these patterns are set.

    Note that a bad option name does not cause execution of subsequent shell code to be aborted; this is behaviour is different from that of \`**set** -o*\`. This is because* **set** *is regarded as a special builtin by the* POSIX standard, but **setopt** *is not.*`,
    args: "setopt [ {+|-}options | {+|-}o option_name ] [ -m ] [ name ... ]"
  },
  shift: {
    shortDescription: "Shift positional parameters",
    description: `:   The positional parameters **\\\${***n+1***}** *\\... are renamed* to **\\$1** *\\..., where n is an arithmetic expression that* defaults to 1. If any *names are given then the arrays with these names are* shifted instead of the positional parameters.

    If the option **-p** *is given arguments are instead removed (popped)* from the end rather than the start of the array.`,
    args: "shift [ -p ] [ n ] [ name ... ]"
  },
  source: {
    shortDescription: "Source a file",
    description: ":   Same as `**.***`, except that the current directory is always searched and* is always searched first, before directories in **\\$path***.*",
    args: "source file [ arg ... ]"
  },
  stat: {
    shortDescription: "Display file status",
    description: ":   See the section `The zsh/stat Module` in *zshmodules(1).*",
    args: "stat"
  },
  suspend: {
    shortDescription: "Suspend the shell",
    description: ":   Suspend the execution of the shell (send it a **SIGTSTP***)* until it receives a **SIGCONT***.* Unless the **-f** *option is given, this will refuse to suspend a login shell.*",
    args: "suspend [ -f ]"
  },
  test: {
    shortDescription: "Evaluate a conditional expression",
    description: "**\\[** *\\[ arg \\... \\]* **\\]** Like the system version of **test***. Added for compatibility;* use conditional expressions instead (see the section `Conditional Expressions`). The main differences between the conditional expression syntax and the **test** *and* **\\[** *builtins are: these commands are not handled* syntactically, so for example an empty variable expansion may cause an argument to be omitted; syntax errors cause status 2 to be returned instead of a shell error; and arithmetic operators expect integer arguments rather than arithmetic expressions.\n\n> The command attempts to implement POSIX and its extensions where these are specified. Unfortunately there are intrinsic ambiguities in the syntax; in particular there is no distinction between test operators and strings that resemble them. The standard attempts to resolve these for small numbers of arguments (up to four); for five or more arguments compatibility cannot be relied on. Users are urged wherever possible to use the `**\\[\\[***` test syntax which does not have these ambiguities.*",
    args: "test [ arg ... ]"
  },
  times: {
    shortDescription: "Display shell times",
    description: ":   Print the accumulated user and system times for the shell and for processes run from the shell.",
    args: "times"
  },
  trap: {
    shortDescription: "Set signal handlers",
    description: `:   *arg is a series of commands (usually quoted to protect it from* immediate evaluation by the shell) to be read and executed when the shell receives any of the signals specified by one or more *sig args.* Each *sig can be given as a number,* or as the name of a signal either with or without the string **SIG** in front (e.g. 1, HUP, and SIGHUP are all the same signal).

    If *arg is \`***-***\`, then the specified signals are reset to their* defaults, or, if no *sig args are present, all traps are reset.*

    If *arg is an empty string, then the specified signals* are ignored by the shell (and by the commands it invokes).

    If *arg is omitted but one or more sig args are provided (i.e.* the first argument is a valid signal number or name), the effect is the same as if *arg had been specified as \`***-***\`.*

    The **trap** *command with no arguments prints a list of commands* associated with each signal.

    If *sig is* **ZERR** *then arg will be executed* after each command with a nonzero exit status. **ERR** *is an alias* for **ZERR** *on systems that have no* **SIGERR** *signal (this is the* usual case).

    If *sig is* **DEBUG** *then arg will be executed* before each command if the option **DEBUG_BEFORE_CMD** *is set* (as it is by default), else after each command. Here, a \`command\` is what is described as a \`sublist\` in the shell grammar, see the section SIMPLE COMMANDS & PIPELINES in *zshmisc(1).* If **DEBUG_BEFORE_CMD** *is set various additional features are available.* First, it is possible to skip the next command by setting the option **ERR_EXIT***; see the description of the* **ERR_EXIT** *option in* *zshoptions(1). Also, the shell parameter* **ZSH_DEBUG_CMD** *is set to the string corresponding to the command* to be executed following the trap. Note that this string is reconstructed from the internal format and may not be formatted the same way as the original text. The parameter is unset after the trap is executed.

    If *sig is* **0** *or* **EXIT** and the **trap** *statement is executed inside the body of a function,* then the command *arg is executed after the function completes.* The value of **\\$?** *at the start of execution is the exit status of the* shell or the return status of the function exiting. If *sig is* **0** *or* **EXIT** and the **trap** *statement is not executed inside the body of a function,* then the command *arg is executed when the shell terminates; the* trap runs before any **zshexit** *hook functions.*

    **ZERR***,* **DEBUG***, and* **EXIT** *traps are not executed inside other* traps. **ZERR** *and* **DEBUG** *traps are kept within subshells, while* other traps are reset.

    Note that traps defined with the **trap** *builtin are slightly different* from those defined as \`**TRAP***NAL () { \\... }\`, as the latter have* their own function environment (line numbers, local variables, etc.) while the former use the environment of the command in which they were called. For example,

    > trap 'print $LINENO' DEBUG

    will print the line number of a command executed after it has run, while

    > TRAPDEBUG() { print $LINENO; }

    will always print the number zero.

    Alternative signal names are allowed as described under **kill** *above.* Defining a trap under either name causes any trap under an alternative name to be removed. However, it is recommended that for consistency users stick exclusively to one name or another.`,
    args: "trap [ arg ] [ sig ... ]"
  },
  true: {
    shortDescription: "Return exit status of 0",
    description: ":   Do nothing and return an exit status of 0.",
    args: "true [ arg ... ]"
  },
  ttyctl: {
    shortDescription: "Control terminal attributes",
    description: `:   The **-f** *option freezes the tty (i.e. terminal or terminal emulator), and* **-u** *unfreezes it.* When the tty is frozen, no changes made to the tty settings by external programs will be honored by the shell, except for changes in the size of the screen; the shell will simply reset the settings to their previous values as soon as each command exits or is suspended. Thus, **stty** *and similar programs have* no effect when the tty is frozen. Freezing the tty does not cause the current state to be remembered: instead, it causes future changes to the state to be blocked.

    Without options it reports whether the terminal is frozen or not.

    Note that, regardless of whether the tty is frozen or not, the shell needs to change the settings when the line editor starts, so unfreezing the tty does not guarantee settings made on the command line are preserved. Strings of commands run between editing the command line will see a consistent tty state. See also the shell variable **STTY** *for a means of initialising* the tty before running external commands and/or freezing the tty around a single command.`,
    args: "ttyctl [ -fu ]"
  },
  type: {
    shortDescription: "Describe a command",
    description: ":   Equivalent to **whence -v***.*",
    args: "type [ -wfpamsS ] name ..."
  }