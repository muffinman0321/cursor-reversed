".": {
    shortDescription: "Source a file",
    description: `:   Read commands from *file* and execute them in the current shell environment.

    If *file* does not contain a slash, or if **PATH_DIRS** is set, the shell looks in the components of **\\$path** to find the directory containing *file*. Files in the current directory are not read unless \`**.**\` appears somewhere in **\\$path**. If a file named \`*file***.zwc**\` is found, is newer than *file*, and is the compiled form (created with the **zcompile** builtin) of *file*, then commands are read from that file instead of *file*.

    If any arguments *arg* are given, they become the positional parameters; the old positional parameters are restored when the *file* is done executing. However, if no arguments are given, the positional parameters remain those of the calling context, and no restoring is done.

    If *file* was not found the return status is 127; if *file* was found but contained a syntax error the return status is 126; else the return status is the exit status of the last command executed.`,
    args: ". file [ arg ... ]"
  },
  ":": {
    shortDescription: "No effect",
    description: ":   This command does nothing, although normal argument expansions is performed which may have effects on shell parameters. A zero exit status is returned.",
    args: ": [ arg ... ]"
  },
  alias: {
    shortDescription: "Define or view aliases",
    description: `:   For each *name* with a corresponding *value*, define an alias with that value. A trailing space in *value* causes the next word to be checked for alias expansion. If the **-g** flag is present, define a global alias; global aliases are expanded even if they do not occur in command position:

    > % perldoc --help 2>&1 | grep 'built-in functions'
    >         -f   Search Perl built-in functions
    >     % alias -g HG='--help 2>&1 | grep'
    >     % perldoc HG 'built-in functions'
    >         -f   Search Perl built-in functions

    If the **-s** flag is present, define a suffix alias: if the command word on a command line is in the form \`*text***.***name*\`, where *text* is any non-empty string, it is replaced by the text \`*value* *text***.***name*\`. Note that *name* is treated as a literal string, not a pattern. A trailing space in *value* is not special in this case. For example,

    > alias -s ps='gv --'

    will cause the command \`**\\*.ps**\` to be expanded to \`**gv \\-- \\*.ps**\`. As alias expansion is carried out earlier than globbing, the \`**\\*.ps**\` will then be expanded. Suffix aliases constitute a different name space from other aliases (so in the above example it is still possible to create an alias for the command **ps**) and the two sets are never listed together.

    For each *name* with no *value*, print the value of *name*, if any. With no arguments, print all currently defined aliases other than suffix aliases. If the **-m** flag is given the arguments are taken as patterns (they should be quoted to preserve them from being interpreted as glob patterns), and the aliases matching these patterns are printed. When printing aliases and one of the **-g**, **-r** or **-s** flags is present, restrict the printing to global, regular or suffix aliases, respectively; a regular alias is one which is neither a global nor a suffix alias. Using \`**+**\` instead of \`**-**\`, or ending the option list with a single \`**+**\`, prevents the values of the aliases from being printed.

    If the **-L** flag is present, then print each alias in a manner suitable for putting in a startup script. The exit status is nonzero if a *name* (with no *value*) is given for which no alias has been defined.

    For more on aliases, include common problems, see the section ALIASING in *zshmisc*(1).`,
    args: "alias [ {+|-}gmrsL ] [ name[=value] ... ]"
  },
  autoload: {
    shortDescription: "Autoload a function",
    description: `:   See the section \`Autoloading Functions\` in *zshmisc*(1) for full details. The **fpath** parameter will be searched to find the function definition when the function is first referenced.

    If *name* consists of an absolute path, the function is defined to load from the file given (searching as usual for dump files in the given location). The name of the function is the basename (non-directory part) of the file. It is normally an error if the function is not found in the given location; however, if the option **-d** is given, searching for the function defaults to **\\$fpath**. If a function is loaded by absolute path, any functions loaded from it that are marked for **autoload** without an absolute path have the load path of the parent function temporarily prepended to **\\$fpath**.

    If the option **-r** or **-R** is given, the function is searched for immediately and the location is recorded internally for use when the function is executed; a relative path is expanded using the value of **\\$PWD**. This protects against a change to **\\$fpath** after the call to **autoload**. With **-r**, if the function is not found, it is silently left unresolved until execution; with **-R**, an error message is printed and command processing aborted immediately the search fails, i.e. at the **autoload** command rather than at function execution..

    The flag **-X** may be used only inside a shell function. It causes the calling function to be marked for autoloading and then immediately loaded and executed, with the current array of positional parameters as arguments. This replaces the previous definition of the function. If no function definition is found, an error is printed and the function remains undefined and marked for autoloading. If an argument is given, it is used as a directory (i.e. it does not include the name of the function) in which the function is to be found; this may be combined with the **-d** option to allow the function search to default to **\\$fpath** if it is not in the given location.

    The flag **+X** attempts to load each *name* as an autoloaded function, but does *not* execute it. The exit status is zero (success) if the function was not previously defined *and* a definition for it was found. This does *not* replace any existing definition of the function. The exit status is nonzero (failure) if the function was already defined or when no definition was found. In the latter case the function remains undefined and marked for autoloading. If ksh-style autoloading is enabled, the function created will contain the contents of the file plus a call to the function itself appended to it, thus giving normal ksh autoloading behaviour on the first call to the function. If the **-m** flag is also given each *name* is treated as a pattern and all functions already marked for autoload that match the pattern are loaded.

    With the **-t** flag, turn on execution tracing; with **-T**, turn on execution tracing only for the current function, turning it off on entry to any called functions that do not also have tracing enabled.

    With the **-U** flag, alias expansion is suppressed when the function is loaded.

    With the **-w** flag, the *name*s are taken as names of files compiled with the **zcompile** builtin, and all functions defined in them are marked for autoloading.

    The flags **-z** and **-k** mark the function to be autoloaded using the zsh or ksh style, as if the option **KSH_AUTOLOAD** were unset or were set, respectively. The flags override the setting of the option at the time the function is loaded.

    Note that the **autoload** command makes no attempt to ensure the shell options set during the loading or execution of the file have any particular value. For this, the **emulate** command can be used:

    > emulate zsh -c 'autoload -Uz func'

    arranges that when *func is loaded the shell is in native* **zsh** emulation, and this emulation is also applied when *func is run.*

    Some of the functions of **autoload** *are also provided by* **functions** -u *or* **functions -U***, but* **autoload** *is a more comprehensive* interface.`,
    args: "autoload [ {+|-}RTUXdkmrtWz ] [ -w ] [ name ... ]"
  },
  bg: {
    shortDescription: "Put a job in the background",
    description: "*job \\...* **&** Put each specified *job in the background,* or the current job if none is specified.",
    args: "bg [ job ... ]"
  },
  bindkey: {
    shortDescription: "Manipulate keymap names",
    description: ":   See the section `Zle Builtins` in *zshzle(1).*",
    args: "bindkey"
  },
  break: {
    shortDescription: "Exit from a loop",
    description: ":   Exit from an enclosing **for***,* **while***,* **until***,* **select** *or* **repeat** *loop. If an arithmetic expression n* is specified, then break *n levels instead of just one.*",
    args: "break [ n ]"
  },
  builtin: {
    shortDescription: "Executes a builtin",
    description: ":   Executes the builtin *name, with the given args.*",
    args: "builtin name [ args ... ]"
  },
  bye: {
    shortDescription: "Exit the shell",
    description: ":   Same as **exit***.*",
    args: "bye"
  },
  cap: {
    shortDescription: "Manipulating POSIX capability sets",
    description: ":   See the section `The zsh/cap Module` in *zshmodules(1).*",
    args: "cap"
  },
  cd: {
    shortDescription: "Change the current directory",
    description: "**cd** *\\[* **-qsLP** *\\] {***+***\\|***-***}n* Change the current directory. In the first form, change the current directory to *arg, or to the value of* **\\$HOME** *if* *arg is not specified. If arg is `***-***`, change to the* previous directory.\n\n> Otherwise, if *arg begins with a slash, attempt to change to the* directory given by *arg.*\n>\n> If *arg does not begin with a slash, the behaviour depends on whether* the current directory `**.***` occurs in the list of directories contained* in the shell parameter **cdpath***. If it does not, first attempt to change* to the directory *arg under the current directory, and if that fails* but **cdpath** *is set and contains at least one element attempt to change* to the directory *arg under each component of* **cdpath** *in turn until* successful. If `**.***` occurs in* **cdpath***, then* **cdpath** *is searched* strictly in order so that `**.***` is only tried at the appropriate point.*\n>\n> The order of testing **cdpath** *is modified if the option* **POSIX_CD** is set, as described in the documentation for the option.\n>\n> If no directory is found, the option **CDABLE_VARS** *is set, and a* parameter named *arg exists whose value begins with a slash, treat its* value as the directory. In that case, the parameter is added to the named directory hash table.\n>\n> The second form of **cd** *substitutes the string new* for the string *old in the name of the current directory,* and tries to change to this new directory.\n>\n> The third form of **cd** *extracts an entry from the directory* stack, and changes to that directory. An argument of the form `**+***n` identifies a stack entry by counting from the left* of the list shown by the **dirs** *command, starting with zero.* An argument of the form `**-***n` counts from the right.* If the **PUSHD_MINUS** *option is set, the meanings of `***+***`* and `**-***` in this context are swapped.* If the **POSIX_CD** *option is set, this form of* **cd** *is not recognised* and will be interpreted as the first form.\n>\n> If the **-q** *(quiet) option is specified, the hook function* **chpwd** and the functions in the array **chpwd_functions** *are not called.* This is useful for calls to **cd** *that do not change the environment* seen by an interactive user.\n>\n> If the **-s** *option is specified,* **cd** *refuses to change the current* directory if the given pathname contains symlinks. If the **-P** *option* is given or the **CHASE_LINKS** *option is set, symbolic links are resolved* to their true values. If the **-L** *option is given symbolic links are* retained in the directory (and not resolved) regardless of the state of the **CHASE_LINKS** *option.*",
    args: `cd [ -qsLP ] [ arg ]

cd [ -qsLP ] old new`
  },
  chdir: {
    shortDescription: "Change the current directory",
    description: ":   Same as **cd***.*",
    args: "chdir"
  },
  clone: {
    shortDescription: "Clone shell onto another terminal",
    description: ":   See the section `The zsh/clone Module` in *zshmodules(1).*",
    args: "clone"
  },
  command: {
    shortDescription: "Execute a command",
    description: ":   The simple command argument is taken as an external command instead of a function or builtin and is executed. If the **POSIX_BUILTINS** *option* is set, builtins will also be executed but certain special properties of them are suppressed. The **-p** *flag causes a default path to be* searched instead of that in **\\$path***. With the* **-v** *flag,* **command** is similar to **whence** *and with* **-V***, it is equivalent to* **whence** -v*.*\n\n    See also the section `Precommand Modifiers` in *zshmisc(1).*",
    args: "command [ -pvV ] simple command"
  },
  comparguments: {
    shortDescription: "Complete arguments",
    description: ":   See the section `The zsh/computil Module` in *zshmodules(1).*",
    args: "comparguments"
  },
  compcall: {
    shortDescription: "Complete call",
    description: ":   See the section `The zsh/compctl Module` in *zshmodules(1).*",
    args: "compcall"
  },
  compctl: {
    shortDescription: "Complete control",
    description: ":   See the section `The zsh/compctl Module` in *zshmodules(1).*",
    args: "compctl"
  },
  compdescribe: {
    shortDescription: "Complete describe",
    description: ":   See the section `The zsh/computil Module` in *zshmodules(1).*",
    args: "compdescribe"
  },
  compfiles: {
    shortDescription: "Complete files",
    description: ":   See the section `The zsh/computil Module` in *zshmodules(1).*",
    args: "compfiles"
  },
  compgroups: {
    shortDescription: "Complete groups",
    description: ":   See the section `The zsh/computil Module` in *zshmodules(1).*",
    args: "compgroups"
  },
  compquote: {
    shortDescription: "Complete quote",
    description: ":   See the section `The zsh/computil Module` in *zshmodules(1).*",
    args: "compquote"
  },
  comptags: {
    shortDescription: "Complete tags",
    description: ":   See the section `The zsh/computil Module` in *zshmodules(1).*",
    args: "comptags"
  },
  comptry: {
    shortDescription: "Complete try",
    description: ":   See the section `The zsh/computil Module` in *zshmodules(1).*",
    args: "comptry"
  },
  compvalues: {
    shortDescription: "Complete values",
    description: ":   See the section `The zsh/computil Module` in *zshmodules(1).*",
    args: "compvalues"
  },
  continue: {
    shortDescription: "Resume the next loop iteration",
    description: ":   Resume the next iteration of the enclosing **for***,* **while***,* **until***,* **select** *or* **repeat** *loop. If an arithmetic expression n is specified, break out of* *n-1 loops and resume at the nth enclosing loop.*",
    args: "continue [ n ]"
  },
  declare: {
    shortDescription: "Set or display parameter attributes/values",
    description: ":   Same as **typeset***.*",
    args: "declare"
  },
  dirs: {
    shortDescription: "Interact with directory stack",
    description: `**dirs** *\\[* **-lpv** *\\]* With no arguments, print the contents of the directory stack. Directories are added to this stack with the **pushd** *command,* and removed with the **cd** *or* **popd** *commands.* If arguments are specified, load them onto the directory stack, replacing anything that was there, and push the current directory onto the stack.

> **-c** clear the directory stack.
>
> **-l**
>
> :   print directory names in full instead of using of using **\\~** *expressions (see Dynamic and Static named directories in zshexpn(1)).*
>
> **-p**
>
> :   print directory entries one per line.
>
> **-v**
>
> :   number the directories in the stack when printing.`,
    args: "dirs [ -c ] [ arg ... ]"
  },
  disable: {
    shortDescription: "Disable shell features",
    description: `:   Temporarily disable the *named hash table elements or patterns. The default* is to disable builtin commands. This allows you to use an external command with the same name as a builtin command. The **-a** *option* causes **disable** *to act on regular or global aliases. The* **-s** option causes **disable** *to act on suffix aliases. The* **-f** *option causes* **disable** *to act on shell functions. The* **-r** *options causes* **disable** *to act on reserved words. Without arguments all disabled* hash table elements from the corresponding hash table are printed. With the **-m** *flag the arguments are taken as patterns (which should be* quoted to prevent them from undergoing filename expansion), and all hash table elements from the corresponding hash table matching these patterns are disabled. Disabled objects can be enabled with the **enable** command.

    With the option **-p***, name \\... refer to elements of the* shell\\'s pattern syntax as described in the section \`Filename Generation\`. Certain elements can be disabled separately, as given below.

    Note that patterns not allowed by the current settings for the options **EXTENDED_GLOB***,* **KSH_GLOB** *and* **SH_GLOB** *are never enabled, regardless of the* setting here. For example, if **EXTENDED_GLOB** *is not active,* the pattern **\\^** *is ineffective even if \`***disable -p \\"\\^\\"***\` has* not been issued. The list below indicates any option settings that restrict the use of the pattern. It should be noted that setting **SH_GLOB** *has a wider effect than merely disabling patterns* as certain expressions, in particular those involving parentheses, are parsed differently.

    The following patterns may be disabled; all the strings need quoting on the command line to prevent them from being interpreted immediately as patterns and the patterns are shown below in single quotes as a reminder.

    **\\'?\\'** The pattern character **?** *wherever it occurs, including when preceding* a parenthesis with **KSH_GLOB***.*

    **\\'\\*\\'**

    :   The pattern character **\\*** *wherever it occurs, including recursive* globbing and when preceding a parenthesis with **KSH_GLOB***.*

    **\\'\\[\\'**

    :   Character classes.

    **\\'\\<\\'** *(***NO_SH_GLOB***)*

    :   Numeric ranges.

    **\\'\\|\\'** *(***NO_SH_GLOB***)*

    :   Alternation in grouped patterns, case statements, or KSH_GLOB parenthesised expressions.

    **\\'(\\'** *(***NO_SH_GLOB***)*

    :   Grouping using single parentheses. Disabling this does not disable the use of parentheses for **KSH_GLOB** *where they are introduced by a* special character, nor for glob qualifiers (use \`**setopt** NO_BARE_GLOB_QUAL*\` to disable glob qualifiers that use parentheses* only).

    **\\'\\~\\'** *(***EXTENDED_GLOB***)*

    :   Exclusion in the form *A***\\~***B.*

    **\\'\\^\\'** *(***EXTENDED_GLOB***)*

    :   Exclusion in the form *A***\\^***B.*

    **\\'#\\'** *(***EXTENDED_GLOB***)*

    :   The pattern character **\\#** *wherever it occurs, both for* repetition of a previous pattern and for indicating globbing flags.

    **\\'?(\\'** *(***KSH_GLOB***)*

    :   The grouping form **?(***\\...***)***. Note this is also* disabled if **\\'?\\'** *is disabled.*

    **\\'\\*(\\'** *(***KSH_GLOB***)*

    :   The grouping form **\\*(***\\...***)***. Note this is also* disabled if **\\'\\*\\'** *is disabled.*

    **\\'+(\\'** *(***KSH_GLOB***)*

    :   The grouping form **+(***\\...***)***.*

    **\\'!(\\'** *(***KSH_GLOB***)*

    :   The grouping form **!(***\\...***)***.*

    **\\'@(\\'** *(***KSH_GLOB***)*

    :   The grouping form **@(***\\...***)***.*`,
    args: "disable [ -afmprs ] name ..."
  },
  disown: {
    shortDescription: "Remove job from job table",
    description: `*job \\...* **&\\|**

*job \\...* **&!** Remove the specified *jobs from the job table; the shell will* no longer report their status, and will not complain if you try to exit an interactive shell with them running or stopped. If no *job is specified, disown the current job.*

> If the *jobs are currently stopped and the* **AUTO_CONTINUE** *option* is not set, a warning is printed containing information about how to make them running after they have been disowned. If one of the latter two forms is used, the *jobs will automatically be made running,* independent of the setting of the **AUTO_CONTINUE** *option.*`,
    args: "disown [ job ... ]"
  },
  echo: {
    shortDescription: "Write on standard output",
    description: `:   Write each *arg on the standard output, with a space separating* each one. If the **-n** *flag is not present, print a newline at the end.* **echo** *recognizes the following escape sequences:*

    **\\\\a**

    :   bell character

    **\\\\b**

    :   backspace

    **\\\\c**

    :   suppress subsequent characters and final newline

    **\\\\e**

    :   escape

    **\\\\f**

    :   form feed

    **\\\\n**

    :   linefeed (newline)

    **\\\\r**

    :   carriage return

    **\\\\t**

    :   horizontal tab

    **\\\\v**

    :   vertical tab

    **\\\\\\\\**

    :   backslash

    **\\\\0***NNN*

    :   character code in octal

    **\\\\x***NN*

    :   character code in hexadecimal

    **\\\\u***NNNN*

    :   unicode character code in hexadecimal

    **\\\\U***NNNNNNNN*

    :   unicode character code in hexadecimal

    The **-E** *flag, or the* **BSD_ECHO** *option, can be used to disable* these escape sequences. In the latter case, **-e** *flag can be used to* enable them.

    Note that for standards compliance a double dash does not terminate option processing; instead, it is printed directly. However, a single dash does terminate option processing, so the first dash, possibly following options, is not printed, but everything following it is printed as an argument. The single dash behaviour is different from other shells. For a more portable way of printing text, see **printf***, and for a more controllable way of printing text within zsh,* see **print***.*`,
    args: "echo [ -neE ] [ arg ... ]"
  },
  echotc: {
    shortDescription: "Echo terminal capabilities",
    description: ":   See the section `The zsh/termcap Module` in *zshmodules(1).*",
    args: "echotc"
  },
  echoti: {
    shortDescription: "Echo terminal info",
    description: ":   See the section `The zsh/terminfo Module` in *zshmodules(1).*",
    args: "echoti"
  },
  emulate: {
    shortDescription: "Emulate a shell",
    description: `:   Without any argument print current emulation mode.

    With single argument set up zsh options to emulate the specified shell as much as possible. **csh** *will never be fully emulated.* If the argument is not one of the shells listed above, **zsh** will be used as a default; more precisely, the tests performed on the argument are the same as those used to determine the emulation at startup based on the shell name, see the section COMPATIBILITY in *zsh(1)* . In addition to setting shell options, the command also restores the pristine state of pattern enables, as if all patterns had been enabled using **enable -p***.*

    If the **emulate** *command occurs inside a function that has been* marked for execution tracing with **functions -t** *then the* **xtrace** option will be turned on regardless of emulation mode or other options. Note that code executed inside the function by the **.***,* **source***, or* **eval** *commands is not considered to be running directly from the* function, hence does not provoke this behaviour.

    If the **-R** *switch is given, all settable options* are reset to their default value corresponding to the specified emulation mode, except for certain options describing the interactive environment; otherwise, only those options likely to cause portability problems in scripts and functions are altered. If the **-L** *switch is given,* the options **LOCAL_OPTIONS***,* **LOCAL_PATTERNS** *and* **LOCAL_TRAPS** will be set as well, causing the effects of the **emulate** *command and any* **setopt***,* **disable -p** *or* **enable -p***, and* **trap** *commands to be local to* the immediately surrounding shell function, if any; normally these options are turned off in all emulation modes except **ksh***. The* **-L** *switch is mutually exclusive with the* use of **-c** *in flags.*

    If there is a single argument and the **-l** *switch is given, the* options that would be set or unset (the latter indicated with the prefix \`**no***\`) are listed.* **-l** *can be combined with* **-L** *or* **-R** *and* the list will be modified in the appropriate way. Note the list does not depend on the current setting of options, i.e. it includes all options that may in principle change, not just those that would actually change.

    The *flags may be any of the invocation-time flags described in* the section INVOCATION in *zsh(1),* except that \`**-o EMACS***\` and \`***-o VI***\` may not be used. Flags such* as \`**+r***\`/\`***+o RESTRICTED***\` may be prohibited in some circumstances.*

    If **-c** *arg appears in flags, arg is evaluated while the* requested emulation is temporarily in effect. In this case the emulation mode and all options are restored to their previous values before **emulate** *returns. The* **-R** *switch may precede the name of the shell* to emulate; note this has a meaning distinct from including **-R** *in* *flags.*

    Use of **-c** *enables \`sticky\` emulation mode for functions defined* within the evaluated expression: the emulation mode is associated thereafter with the function so that whenever the function is executed the emulation (respecting the **-R** *switch, if present) and all* options are set (and pattern disables cleared) before entry to the function, and the state is restored after exit. If the function is called when the sticky emulation is already in effect, either within an \`**emulate** *shell* **-c***\` expression or* within another function with the same sticky emulation, entry and exit from the function do not cause options to be altered (except due to standard processing such as the **LOCAL_OPTIONS** *option). This also* applies to functions marked for autoload within the sticky emulation; the appropriate set of options will be applied at the point the function is loaded as well as when it is run.

    For example:

    > emulate sh -c 'fni() { setopt cshnullglob; }
    >     fno() { fni; }'
    >     fno

    The two functions **fni** *and* **fno** *are defined with sticky* **sh** emulation. **fno** *is then executed, causing options associated* with emulations to be set to their values in **sh***.* **fno** *then* calls **fni***; because* **fni** *is also marked for sticky* **sh** emulation, no option changes take place on entry to or exit from it. Hence the option **cshnullglob***, turned off by* **sh** *emulation, will* be turned on within **fni** *and remain on return to* **fno***. On exit* from **fno***, the emulation mode and all options will be restored to the* state they were in before entry to the temporary emulation.

    The documentation above is typically sufficient for the intended purpose of executing code designed for other shells in a suitable environment. More detailed rules follow.

    1\\.

    :   The sticky emulation environment provided by \`**emulate** *shell* **-c***\` is identical to that provided by entry to* a function marked for sticky emulation as a consequence of being defined in such an environment. Hence, for example, the sticky emulation is inherited by subfunctions defined within functions with sticky emulation.

    2\\.

    :   No change of options takes place on entry to or exit from functions that are not marked for sticky emulation, other than those that would normally take place, even if those functions are called within sticky emulation.

    3\\.

    :   No special handling is provided for functions marked for **autoload** *nor for functions present in wordcode created by* the **zcompile** *command.*

    4\\.

    :   The presence or absence of the **-R** *switch to* **emulate** corresponds to different sticky emulation modes, so for example \`**emulate sh -c***\`, \`***emulate -R sh -c***\` and \`***emulate csh -c***\`* are treated as three distinct sticky emulations.

    5\\.

    :   Difference in shell options supplied in addition to the basic emulation also mean the sticky emulations are different, so for example \`**emulate zsh -c***\` and \`***emulate zsh -o cbases -c***\` are* treated as distinct sticky emulations.`,
    args: "emulate [ -lLR ] [ {zsh|sh|ksh|csh} [ flags ... ] ]"
  },
  enable: {
    shortDescription: "Enable shell features",
    description: ':   Enable the *named hash table elements, presumably disabled* earlier with **disable***. The default is to enable builtin commands.* The **-a** *option causes* **enable** *to act on regular or global aliases.* The **-s** *option causes* **enable** *to act on suffix aliases.* The **-f** *option causes* **enable** *to act on shell functions. The* **-r** option causes **enable** *to act on reserved words. Without arguments* all enabled hash table elements from the corresponding hash table are printed. With the **-m** *flag the arguments are taken as patterns* (should be quoted) and all hash table elements from the corresponding hash table matching these patterns are enabled. Enabled objects can be disabled with the **disable** *builtin command.*\n\n    **enable -p** *reenables patterns disabled with* **disable -p***. Note* that it does not override globbing options; for example, `**enable -p** \\"\\~\\"*` does not cause the pattern character* **\\~** *to be active unless* the **EXTENDED_GLOB** *option is also set. To enable all possible* patterns (so that they may be individually disabled with **disable -p***),* use `**setopt EXTENDED_GLOB KSH_GLOB NO_SH_GLOB***`.*',
    args: "enable [ -afmprs ] name ..."
  },
  eval: {
    shortDescription: "Execute arguments in shell",
    description: ":   Read the arguments as input to the shell and execute the resulting command(s) in the current shell process. The return status is the same as if the commands had been executed directly by the shell; if there are no *args or they contain no commands (i.e. are* an empty string or whitespace) the return status is zero.",
    args: "eval [ arg ... ]"
  },
  exec: {
    shortDescription: "Replace shell with command",
    description: `:   Replace the current shell with *command rather than forking.* If *command is a shell builtin command or a shell function,* the shell executes it, and exits when the command is complete.

    With **-c** *clear the environment; with* **-l** *prepend* **-** *to the* **argv\\[0\\]** *string of the command executed (to simulate a login shell);* with **-a** *argv0 set the* **argv\\[0\\]** *string of the command* executed. See the section \`Precommand Modifiers\` in *zshmisc(1).*

    If the option **POSIX_BUILTINS** *is set, command is never* interpreted as a shell builtin command or shell function. This means further precommand modifiers such as **builtin** *and* **noglob** *are also not interpreted within the shell. Hence* *command is always found by searching the command path.*

    If *command is omitted but any redirections are specified,* then the redirections will take effect in the current shell.`,
    args: "exec [ -cl ] [ -a argv0 ] [ command [ arg ... ] ]"
  },
  exit: {
    shortDescription: "Exit the shell",
    description: `:   Exit the shell with the exit status specified by an arithmetic expression *n; if none* is specified, use the exit status from the last command executed. An EOF condition will also cause the shell to exit, unless the **IGNORE_EOF** *option is set.*

    See notes at the end of the section JOBS in *zshmisc(1) for some possibly unexpected interactions* of the **exit** *command with jobs.*`,
    args: "exit [ n ]"
  },
  export: {
    shortDescription: "Export to environment",
    description: ":   The specified *names are marked for automatic export* to the environment of subsequently executed commands. Equivalent to **typeset -gx***.* If a parameter specified does not already exist, it is created in the global scope.",
    args: "export [ name[=value] ... ]"
  },
  false: {
    shortDescription: "Return exit status of 1",
    description: ":   Do nothing and return an exit status of 1.",
    args: "false [ arg ... ]"
  }