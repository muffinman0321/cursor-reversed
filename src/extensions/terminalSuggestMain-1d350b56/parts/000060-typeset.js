typeset: {
    shortDescription: "Set or display parameter attributes/values",
    description: `*\\[* **+** *\\| SCALAR\\[***=***value\\] array\\[***=(***value \\...***)***\\] \\[ sep \\] \\]*

**typeset** **-f** *\\[ {***+***\\|***-***}***TUkmtuz** *\\] \\[* **+** *\\] \\[ name \\... \\]* Set or display attributes and values for shell parameters.

> Except as noted below for control flags that change the behavior, a parameter is created for each *name that does not already refer* to one. When inside a function, a new parameter is created for every *name (even those that already exist), and is unset again when the* function completes. See \`Local Parameters\` in *zshparam(1). The same rules apply to special shell parameters, which* retain their special attributes when made local.
>
> For each *name***=***value assignment, the parameter* *name is set to value. If the assignment is omitted and name* does *not refer to an existing parameter, a new parameter is intialized* to empty string, zero, or empty array (as appropriate), *unless the* shell option **TYPESET_TO_UNSET** *is set. When that option is set,* the parameter attributes are recorded but the parameter remains unset.
>
> If the shell option **TYPESET_SILENT** *is not set, for each remaining* *name that refers to a parameter that is already set, the name and* value of the parameter are printed in the form of an assignment. Nothing is printed for newly-created parameters, or when any attribute flags listed below are given along with the *name. Using* \`**+***\` instead of minus to introduce an attribute turns it off.*
>
> If no *name is present, the names and values of all parameters are* printed. In this case the attribute flags restrict the display to only those parameters that have the specified attributes, and using \`**+***\`* rather than \`**-***\` to introduce the flag suppresses printing of the values* of parameters when there is no parameter name.
>
> All forms of the command handle scalar assignment. Array assignment is possible if any of the reserved words **declare***,* **export***,* **float***,* **integer***,* **local***,* **readonly** *or* **typeset** *is matched when the* line is parsed (N.B. not when it is executed). In this case the arguments are parsed as assignments, except that the \`**+=***\` syntax and the* **GLOB_ASSIGN** *option are not supported, and scalar values after* **=** are *not split further into words, even if expanded (regardless of the* setting of the **KSH_TYPESET** *option; this option is obsolete).*
>
> Examples of the differences between command and reserved word parsing:
>
> > # Reserved word parsing
> >     typeset svar=$(echo one word) avar=(several words)
>
> The above creates a scalar parameter **svar** *and an array* parameter **avar** *as if the assignments had been*
>
> > svar="one word"
> >     avar=(several words)
>
> On the other hand:
>
> > # Normal builtin interface
> >     builtin typeset svar=$(echo two words)
>
> The **builtin** *keyword causes the above to use the standard builtin* interface to **typeset** *in which argument parsing is performed in the same* way as for other commands. This example creates a scalar **svar** containing the value **two** *and another scalar parameter* **words** *with* no value. An array value in this case would either cause an error or be treated as an obscure set of glob qualifiers.
>
> Arbitrary arguments are allowed if they take the form of assignments after command line expansion; however, these only perform scalar assignment:
>
> > var='svar=val'
> >     typeset $var
>
> The above sets the scalar parameter **svar** *to the value* **val***.* Parentheses around the value within **var** *would not cause array* assignment as they will be treated as ordinary characters when **\\$var** is substituted. Any non-trivial expansion in the name part of the assignment causes the argument to be treated in this fashion:
>
> > typeset {var1,var2,var3}=name
>
> The above syntax is valid, and has the expected effect of setting the three parameters to the same value, but the command line is parsed as a set of three normal command line arguments to **typeset** *after* expansion. Hence it is not possible to assign to multiple arrays by this means.
>
> Note that each interface to any of the commands may be disabled separately. For example, \`**disable -r typeset***\` disables the reserved* word interface to **typeset***, exposing the builtin interface, while* \`**disable typeset***\` disables the builtin. Note that disabling the* reserved word interface for **typeset** *may cause problems with the* output of \`**typeset -p***\`, which assumes the reserved word interface is* available in order to restore array and associative array values.
>
> Unlike parameter assignment statements, **typeset***\\'s exit status on an* assignment that involves a command substitution does not reflect the exit status of the command substitution. Therefore, to test for an error in a command substitution, separate the declaration of the parameter from its initialization:
>
> > # WRONG
> >     typeset var1=$(exit 1) || echo "Trouble with var1"
> >
> >     # RIGHT
> >     typeset var1 && var1=$(exit 1) || echo "Trouble with var1"
>
> To initialize a parameter *param to a command output and mark it readonly,* use **typeset -r** *param or* **readonly** *param after the parameter* assignment statement.
>
> If no attribute flags are given, and either no *name arguments are* present or the flag **+m** *is used, then each parameter name printed is* preceded by a list of the attributes of that parameter (**array***,* **association***,* **exported***,* **float***,* **integer***,* **readonly***,* or **undefined** *for autoloaded parameters not yet loaded). If* **+m** *is* used with attribute flags, and all those flags are introduced with **+***, the matching parameter names are printed but their values* are not.
>
> The following control flags change the behavior of **typeset***:*
>
> **+** If \`**+***\` appears by itself in a separate word as the last option,* then the names of all parameters (functions with **-f***) are printed, but* the values (function bodies) are not. No *name arguments may appear,* and it is an error for any other options to follow \`**+***\`. The* effect of \`**+***\` is as if all attribute flags which precede it were* given with a \`**+***\` prefix. For example, \`***typeset -U +***\` is* equivalent to \`**typeset +U***\` and displays the names of all arrays having* the uniqueness attribute, whereas \`**typeset -f -U +***\` displays the* names of all autoloadable functions. If **+** *is the only option,* then type information (array, readonly, etc.) is also printed for each parameter, in the same manner as \`**typeset +m \\"\\*\\"***\`.*
>
> **-g**
>
> :   The **-g** *(global) means that any resulting parameter will not be* restricted to local scope. Note that this does not necessarily mean that the parameter will be global, as the flag will apply to any existing parameter (even if unset) from an enclosing function. This flag does not affect the parameter after creation, hence it has no effect when listing existing parameters, nor does the flag **+g** *have any effect except in* combination with **-m** *(see below).*
>
> **-m**
>
> :   If the **-m** *flag is given the name arguments are taken as patterns* (use quoting to prevent these from being interpreted as file patterns). With no attribute flags, all parameters (or functions with the **-f** flag) with matching names are printed (the shell option **TYPESET_SILENT** is not used in this case).
>
>     If the **+g** *flag is combined with* **-m***, a new local parameter is* created for every matching parameter that is not already local. Otherwise **-m** *applies all other flags or assignments to the existing parameters.*
>
>     Except when assignments are made with *name***=***value, using* **+m** *forces the matching parameters and their attributes to be printed,* even inside a function. Note that **-m** *is ignored if no patterns are* given, so \`**typeset -m***\` displays attributes but \`***typeset -a +m***\`* does not.
>
> **-p** *\\[ n \\]*
>
> :   If the **-p** *option is given, parameters and values are printed in the* form of a typeset command with an assignment, regardless of other flags and options. Note that the **-H** *flag on parameters is respected; no* value will be shown for these parameters.
>
>     **-p** *may be followed by an optional integer argument. Currently* only the value **1** *is supported. In this case arrays and associative* arrays are printed with newlines between indented elements for readability.
>
> **-T** *\\[ scalar\\[***=***value\\] array\\[***=(***value \\...***)***\\] \\[ sep \\] \\]*
>
> :   This flag has a different meaning when used with **-f***; see below.* Otherwise the **-T** *option requires zero, two, or three arguments to be* present. With no arguments, the list of parameters created in this fashion is shown. With two or three arguments, the first two are the name of a scalar and of an array parameter (in that order) that will be tied together in the manner of **\\$PATH** *and* **\\$path***. The optional third* argument is a single-character separator which will be used to join the elements of the array to form the scalar; if absent, a colon is used, as with **\\$PATH***. Only the first character of the separator is significant;* any remaining characters are ignored. Multibyte characters are not yet supported.
>
>     Only one of the scalar and array parameters may be assigned an initial value (the restrictions on assignment forms described above also apply).
>
>     Both the scalar and the array may be manipulated as normal. If one is unset, the other will automatically be unset too. There is no way of untying the variables without unsetting them, nor of converting the type of one of them with another **typeset** *command;* **+T** *does not work,* assigning an array to *scalar is an error, and assigning a scalar to* *array sets it to be a single-element array.*
>
>     Note that both \`**typeset -xT \\...***\` and \`***export -T \\...***\` work, but* only the scalar will be marked for export. Setting the value using the scalar version causes a split on all separators (which cannot be quoted). It is possible to apply **-T** *to two previously tied variables but with a* different separator character, in which case the variables remain joined as before but the separator is changed.
>
>     When an existing scalar is tied to a new array, the value of the scalar is preserved but no attribute other than export will be preserved.
>
> Attribute flags that transform the final value (**-L***,* **-R***,* **-Z***,* **-l***,* **-u***) are only applied to the expanded value at the point* of a parameter expansion expression using \`**\\$***\`. They are not applied* when a parameter is retrieved internally by the shell for any purpose.
>
> The following attribute flags may be specified:
>
> **-A** The names refer to associative array parameters; see \`Array Parameters\` in *zshparam(1).*
>
> **-L** *\\[ n \\]*
>
> :   Left justify and remove leading blanks from the value when the parameter is expanded. If *n is nonzero, it defines the width of the field.* If *n is zero, the width is determined by the width of the value of* the first assignment. In the case of numeric parameters, the length of the complete value assigned to the parameter is used to determine the width, not the value that would be output.
>
>     The width is the count of characters, which may be multibyte characters if the **MULTIBYTE** *option is in effect. Note that the screen* width of the character is not taken into account; if this is required, use padding with parameter expansion flags **\\\${(ml***\\...***)***\\...***}** *as described in* \`Parameter Expansion Flags\` in *zshexpn(1).*
>
>     When the parameter is expanded, it is filled on the right with blanks or truncated if necessary to fit the field. Note truncation can lead to unexpected results with numeric parameters. Leading zeros are removed if the **-Z** *flag is also set.*
>
> **-R** *\\[ n \\]*
>
> :   Similar to **-L***, except that right justification is used;* when the parameter is expanded, the field is left filled with blanks or truncated from the end. May not be combined with the **-Z** flag.
>
> **-U**
>
> :   For arrays (but not for associative arrays), keep only the first occurrence of each duplicated value. This may also be set for tied parameters (see **-T***) or colon-separated special parameters like* **PATH** *or* **FIGNORE***, etc. Note the flag takes effect on assignment,* and the type of the variable being assigned to is determinative; for variables with shared values it is therefore recommended to set the flag for all interfaces, e.g. \`**typeset -U PATH path***\`.*
>
>     This flag has a different meaning when used with **-f***; see below.*
>
> **-Z** *\\[ n \\]*
>
> :   Specially handled if set along with the **-L** *flag.* Otherwise, similar to **-R***, except that leading zeros are used for* padding instead of blanks if the first non-blank character is a digit. Numeric parameters are specially handled: they are always eligible for padding with zeroes, and the zeroes are inserted at an appropriate place in the output.
>
> **-a**
>
> :   The names refer to array parameters. An array parameter may be created this way, but it may be assigned to in the **typeset** statement only if the reserved word form of **typeset** *is enabled* (as it is by default). When displaying, both normal and associative arrays are shown.
>
> **-f**
>
> :   The names refer to functions rather than parameters. No assignments can be made, and the only other valid flags are **-t***,* **-T***,* **-k***,* **-u***,* **-U** *and* **-z***. The flag* **-t** *turns on execution tracing* for this function; the flag **-T** *does the same, but turns off tracing* for any named (not anonymous) function called from the present one, unless that function also has the **-t** *or* **-T** *flag. The* **-u** *and* **-U** *flags cause the* function to be marked for autoloading; **-U** *also causes alias* expansion to be suppressed when the function is loaded. See the description of the \`**autoload***\` builtin for details.*
>
>     Note that the builtin **functions** *provides the same basic capabilities* as **typeset -f** *but gives access to a few extra options;* **autoload** gives further additional options for the case **typeset -fu** *and* **typeset -fU***.*
>
> **-h**
>
> :   Hide: only useful for special parameters (those marked \`\\<S\\>\` in the table in *zshparam(1)), and for local parameters with the same name as a special parameter,* though harmless for others. A special parameter with this attribute will not retain its special effect when made local. Thus after \`**typeset -h** PATH*\`, a function containing \`***typeset PATH***\` will create an ordinary* local parameter without the usual behaviour of **PATH***. Alternatively,* the local parameter may itself be given this attribute; hence inside a function \`**typeset -h PATH***\` creates an ordinary local parameter and the* special **PATH** *parameter is not altered in any way. It is also possible* to create a local parameter using \`**typeset +h** *special\`, where the* local copy of *special will retain its special properties regardless of* having the **-h** *attribute. Global special parameters loaded from shell* modules (currently those in **zsh/mapfile** *and* **zsh/parameter***) are* automatically given the **-h** *attribute to avoid name clashes.*
>
> **-H**
>
> :   Hide value: specifies that **typeset** *will not display the value of the* parameter when listing parameters; the display for such parameters is always as if the \`**+***\` flag had been given. Use of the parameter is* in other respects normal, and the option does not apply if the parameter is specified by name, or by pattern with the **-m** *option. This is on by* default for the parameters in the **zsh/parameter** *and* **zsh/mapfile** modules. Note, however, that unlike the **-h** *flag this is also useful* for non-special parameters.
>
> **-i** *\\[ n \\]*
>
> :   Use an internal integer representation. If *n is nonzero it* defines the output arithmetic base, otherwise it is determined by the first assignment. Bases from 2 to 36 inclusive are allowed.
>
> **-E** *\\[ n \\]*
>
> :   Use an internal double-precision floating point representation. On output the variable will be converted to scientific notation. If *n is* nonzero it defines the number of significant figures to display; the default is ten.
>
> **-F** *\\[ n \\]*
>
> :   Use an internal double-precision floating point representation. On output the variable will be converted to fixed-point decimal notation. If *n* is nonzero it defines the number of digits to display after the decimal point; the default is ten.
>
> **-l**
>
> :   Convert the result to lower case whenever the parameter is expanded. The value is *not converted when assigned.*
>
> **-r**
>
> :   The given *names are marked readonly. Note that if name is a* special parameter, the readonly attribute can be turned on, but cannot then be turned off.
>
>     If the **POSIX_BUILTINS** *option is set, the readonly attribute is* more restrictive: unset variables can be marked readonly and cannot then be set; furthermore, the readonly attribute cannot be removed from any variable.
>
>     It is still possible to change other attributes of the variable though, some of which like **-U** *or* **-Z** *would affect the value. More generally,* the readonly attribute should not be relied on as a security mechanism.
>
>     Note that in zsh (like in pdksh but unlike most other shells) it is still possible to create a local variable of the same name as this is considered a different variable (though this variable, too, can be marked readonly). Special variables that have been made readonly retain their value and readonly attribute when made local.
>
> **-t**
>
> :   Tags the named parameters. Tags have no special meaning to the shell. This flag has a different meaning when used with **-f***; see above.*
>
> **-u**
>
> :   Convert the result to upper case whenever the parameter is expanded. The value is *not converted when assigned.* This flag has a different meaning when used with **-f***; see above.*
>
> **-x**
>
> :   Mark for automatic export to the environment of subsequently executed commands. If the option **GLOBAL_EXPORT** *is set, this implies* the option **-g***, unless* **+g** *is also explicitly given; in other words* the parameter is not made local to the enclosing function. This is for compatibility with previous versions of zsh.`,
    args: "typeset -T [ {+|-}Uglrux ] [ {+|-}LRZp [ n ] ]"
  },
  ulimit: {
    shortDescription: "Set or display resource limits",
    description: `:   Set or display resource limits of the shell and the processes started by the shell. The value of *limit can be a number in the unit specified* below or one of the values \`**unlimited***\`, which removes the limit on the* resource, or \`**hard***\`, which uses the current value of the hard limit on* the resource.

    By default, only soft limits are manipulated. If the **-H** *flag* is given use hard limits instead of soft limits. If the **-S** *flag is given* together with the **-H** *flag set both hard and soft limits.*

    If no options are used, the file size limit (**-f***) is assumed.*

    If *limit is omitted the current value of the specified resources are* printed. When more than one resource value is printed, the limit name and unit is printed before each value.

    When looping over multiple resources, the shell will abort immediately if it detects a badly formed argument. However, if it fails to set a limit for some other reason it will continue trying to set the remaining limits.

    Not all the following resources are supported on all systems. Running **ulimit -a** *will show which are supported.*

    **-a**

    :   Lists all of the current resource limits.

    **-b**

    :   Socket buffer size in bytes (N.B. not kilobytes)

    **-c**

    :   512-byte blocks on the size of core dumps.

    **-d**

    :   Kilobytes on the size of the data segment.

    **-f**

    :   512-byte blocks on the size of files written.

    **-i**

    :   The number of pending signals.

    **-k**

    :   The number of kqueues allocated.

    **-l**

    :   Kilobytes on the size of locked-in memory.

    **-m**

    :   Kilobytes on the size of physical memory.

    **-n**

    :   open file descriptors.

    **-p**

    :   The number of pseudo-terminals.

    **-q**

    :   Bytes in POSIX message queues.

    **-r**

    :   Maximum real time priority. On some systems where this is not available, such as NetBSD, this has the same effect as **-T** for compatibility with **sh***.*

    **-s**

    :   Kilobytes on the size of the stack.

    **-T**

    :   The number of simultaneous threads available to the user.

    **-t**

    :   CPU seconds to be used.

    **-u**

    :   The number of processes available to the user.

    **-v**

    :   Kilobytes on the size of virtual memory. On some systems this refers to the limit called \`address space\`.

    **-w**

    :   Kilobytes on the size of swapped out memory.

    **-x**

    :   The number of locks on files.

    A resource may also be specified by integer in the form \`**-N** *resource\`, where resource corresponds to the integer defined for* the resource by the operating system. This may be used to set the limits for resources known to the shell which do not correspond to option letters. Such limits will be shown by number in the output of \`**ulimit -a***\`.*

    The number may alternatively be out of the range of limits compiled into the shell. The shell will try to read or write the limit anyway, and will report an error if this fails.`,
    args: "ulimit [ -HSa ] [ { -bcdfiklmnpqrsTtvwx | -N resource } [ limit ] ... ]"
  },
  umask: {
    shortDescription: "Set file creation mask",
    description: ":   The umask is set to *mask. mask can be either* an octal number or a symbolic value as described in the *chmod(1) man page.* If *mask is omitted, the current value is printed. The* **-S** option causes the mask to be printed as a symbolic value. Otherwise, the mask is printed as an octal number. Note that in the symbolic form the permissions you specify are those which are to be allowed (not denied) to the users specified.",
    args: "umask [ -S ] [ mask ]"
  },
  unalias: {
    shortDescription: "Removes aliases",
    description: ":   Removes aliases. This command works the same as **unhash -a***, except that* the **-a** *option removes all regular or global aliases, or with* **-s** all suffix aliases: in this case no *name arguments may appear. The* options **-m** *(remove by pattern) and* **-s** *without* **-a** *(remove* listed suffix aliases) behave as for **unhash -a***. Note that* the meaning of **-a** *is different between* **unalias** *and* **unhash***.*",
    args: "unalias [ -ams ] name ..."
  },
  unfunction: {
    shortDescription: "Remove function definition",
    description: ":   Same as **unhash -f***.*",
    args: "unfunction"
  },
  unhash: {
    shortDescription: "Remove command from hash table",
    description: ":   Remove the element named *name from an internal hash table. The* default is remove elements from the command hash table. The **-a** option causes **unhash** *to remove regular or global aliases; note* when removing a global aliases that the argument must be quoted to prevent it from being expanded before being passed to the command. The **-s** *option causes* **unhash** *to remove suffix aliases.* The **-f** *option causes* **unhash** *to remove shell functions. The* **-d** *options causes* **unhash** *to remove named directories. If the* **-m** *flag is given* the arguments are taken as patterns (should be quoted) and all elements of the corresponding hash table with matching names will be removed.",
    args: "unhash [ -adfms ] name ..."
  },
  unlimit: {
    shortDescription: "Remove resource limits",
    description: ":   The resource limit for each *resource is set to the hard limit.* If the **-h** *flag is given and the shell has appropriate privileges,* the hard resource limit for each *resource is removed.* The resources of the shell process are only changed if the **-s** flag is given.\n\n    The **unlimit** *command is not made available by default when the* shell starts in a mode emulating another shell. It can be made available with the command `**zmodload -F zsh/rlimits b:unlimit***`.*",
    args: "unlimit [ -hs ] resource ..."
  },
  unset: {
    shortDescription: "Unset values and attributes of variables",
    description: `:   Each named parameter is unset. Local parameters remain local even if unset; they appear unset within scope, but the previous value will still reappear when the scope ends.

    Individual elements of associative array parameters may be unset by using subscript syntax on *name, which should be quoted (or the entire command* prefixed with **noglob***) to protect the subscript from filename generation.*

    If the **-m** *flag is specified the arguments are taken as patterns (should* be quoted) and all parameters with matching names are unset. Note that this cannot be used when unsetting associative array elements, as the subscript will be treated as part of the pattern.

    The **-v** *flag specifies that name refers to parameters. This is the* default behaviour.

    **unset -f** *is equivalent to* **unfunction***.*`,
    args: "unset [ -fmv ] name ..."
  },
  unsetopt: {
    shortDescription: "Unset shell options",
    description: ":   Unset the options for the shell. All options specified either with flags or by name are unset. If no arguments are supplied, the names of all options currently unset are printed. If the **-m** *flag is given the arguments are taken as patterns* (which should be quoted to preserve them from being interpreted as glob patterns), and all options with names matching these patterns are unset.",
    args: "unsetopt [ {+|-}options | {+|-}o option_name ] [ name ... ]"
  },
  vared: {
    shortDescription: "Edit shell variables",
    description: ":   See the section `Zle Builtins` in *zshzle(1).*",
    args: "vared"
  },
  wait: {
    shortDescription: "Wait for a process",
    description: `:   Wait for the specified jobs or processes. If *job is not given* then all currently active child processes are waited for. Each *job can be either a job specification or the process ID* of a job in the job table. The exit status from this command is that of the job waited for. If *job represents an unknown job or process ID, a warning is printed* (unless the **POSIX_BUILTINS** *option is set) and the exit status is 127.*

    It is possible to wait for recent processes (specified by process ID, not by job) that were running in the background even if the process has exited. Typically the process ID will be recorded by capturing the value of the variable **\\$!** *immediately after the process has been* started. There is a limit on the number of process IDs remembered by the shell; this is given by the value of the system configuration parameter **CHILD_MAX***. When this limit is reached, older process IDs* are discarded, least recently started processes first.

    Note there is no protection against the process ID wrapping, i.e. if the wait is not executed soon enough there is a chance the process waited for is the wrong one. A conflict implies both process IDs have been generated by the shell, as other processes are not recorded, and that the user is potentially interested in both, so this problem is intrinsic to process IDs.`,
    args: "wait [ job ... ]"
  },
  whence: {
    shortDescription: "Locate a command",
    description: `:   For each *name, indicate how it would be interpreted if used as a* command name.

    If *name is not an alias, built-in command, external command, shell* function, hashed command, or a reserved word, the exit status shall be non-zero, and \\-- if **-v***,* **-c***, or* **-w** *was passed \\-- a message* will be written to standard output. (This is different from other shells that write that message to standard error.)

    **whence** *is most useful when name is only the last path component* of a command, i.e. does not include a \`**/***\`; in particular, pattern* matching only succeeds if just the non-directory component of the command is passed.

    **-v** Produce a more verbose report.

    **-c**

    :   Print the results in a **csh***-like format.* This takes precedence over **-v***.*

    **-w**

    :   For each *name, print \`name***:** *word\` where word* is one of **alias***,* **builtin***,* **command***,* **function***,* **hashed***,* **reserved** *or* **none***, according as name* corresponds to an alias, a built-in command, an external command, a shell function, a command defined with the **hash** *builtin, a* reserved word, or is not recognised. This takes precedence over **-v** *and* **-c***.*

    **-f**

    :   Causes the contents of a shell function to be displayed, which would otherwise not happen unless the **-c** flag were used.

    **-p**

    :   Do a path search for *name* even if it is an alias, reserved word, shell function or builtin.

    **-a**

    :   Do a search for all occurrences of *name* throughout the command path. Normally only the first occurrence is printed.

    **-m**

    :   The arguments are taken as patterns (pattern characters should be quoted), and the information is displayed for each command matching one of these patterns.

    **-s**

    :   If a pathname contains symlinks, print the symlink-free pathname as well.

    **-S**

    :   As **-s***, but if the pathname had to be resolved by following* multiple symlinks, the intermediate steps are printed, too. The symlink resolved at each step might be anywhere in the path.

    **-x** *num*

    :   Expand tabs when outputting shell functions using the **-c** *option.* This has the same effect as the **-x** *option to the* **functions** builtin.`,
    args: "whence [ -vcwfpamsS ] [ -x num ] name ..."
  },
  where: {
    shortDescription: "Locate a command",
    description: ":   Equivalent to **whence -ca***.*",
    args: "where [ -wpmsS ] [ -x num ] name ..."
  },
  which: {
    shortDescription: "Locate a command",
    description: ":   Equivalent to **whence -c***.*",
    args: "which [ -wpamsS ] [ -x num ] name ..."
  },
  zcompile: {
    shortDescription: "Compile functions",
    description: `**zcompile -t** *file \\[ name \\... \\]* This builtin command can be used to compile functions or scripts, storing the compiled form in a file, and to examine files containing the compiled form. This allows faster autoloading of functions and sourcing of scripts by avoiding parsing of the text when the files are read.

> The first form (without the **-c***,* **-a** *or* **-t** *options) creates a* compiled file. If only the *file argument is given, the* output file has the name \`*file***.zwc***\` and will be placed in* the same directory as the *file. The shell will load the compiled* file instead of the normal function file when the function is autoloaded; see the section \`Autoloading Functions\` in *zshmisc(1)* for a description of how autoloaded functions are searched. The extension **.zwc** *stands for \`zsh word code\`.*
>
> If there is at least one *name argument, all the named files* are compiled into the output *file given as the first argument. If* *file does not end in* **.zwc***, this extension is automatically* appended. Files containing multiple compiled functions are called \`digest\` files, and are intended to be used as elements of the **FPATH***/***fpath** special array.
>
> The second form, with the **-c** *or* **-a** *options, writes the compiled* definitions for all the named functions into *file. For* **-c***, the* names must be functions currently defined in the shell, not those marked for autoloading. Undefined functions that are marked for autoloading may be written by using the **-a** *option, in which case the* **fpath** is searched and the contents of the definition files for those functions, if found, are compiled into *file. If both* **-c** *and* **-a** *are given, names of both defined functions and functions marked* for autoloading may be given. In either case, the functions in files written with the **-c** *or* **-a** *option will be autoloaded as if the* **KSH_AUTOLOAD** *option were unset.*
>
> The reason for handling loaded and not-yet-loaded functions with different options is that some definition files for autoloading define multiple functions, including the function with the same name as the file, and, at the end, call that function. In such cases the output of \`**zcompile -c***\` does not include the additional functions defined in* the file, and any other initialization code in the file is lost. Using \`**zcompile -a***\` captures all this extra information.*
>
> If the **-m** *option is combined with* **-c** *or* **-a***,* the *names are used as patterns and all functions whose names* match one of these patterns will be written. If no *name is given,* the definitions of all functions currently defined or marked as autoloaded will be written.
>
> Note the second form cannot be used for compiling functions that include redirections as part of the definition rather than within the body of the function; for example
>
> > fn1() { { ... } >~/logfile }
>
> can be compiled but
>
> > fn1() { ... } >~/logfile
>
> cannot. It is possible to use the first form of **zcompile** *to compile* autoloadable functions that include the full function definition instead of just the body of the function.
>
> The third form, with the **-t** *option, examines an existing* compiled file. Without further arguments, the names of the original files compiled into it are listed. The first line of output shows the version of the shell which compiled the file and how the file will be used (i.e. by reading it directly or by mapping it into memory). With arguments, nothing is output and the return status is set to zero if definitions for *all names were found in the compiled* file, and non-zero if the definition for at least one *name was not* found.
>
> Other options:
>
> **-U** Aliases are not expanded when compiling the *named files.*
>
> **-R**
>
> :   When the compiled file is read, its contents are copied into the shell\\'s memory, rather than memory-mapped (see **-M***). This* happens automatically on systems that do not support memory mapping.
>
>     When compiling scripts instead of autoloadable functions, it is often desirable to use this option; otherwise the whole file, including the code to define functions which have already been defined, will remain mapped, consequently wasting memory.
>
> **-M**
>
> :   The compiled file is mapped into the shell\\'s memory when read. This is done in such a way that multiple instances of the shell running on the same host will share this mapped file. If neither **-R** *nor* **-M** *is given, the* **zcompile** *builtin decides what to do based* on the size of the compiled file.
>
> **-k**
>
> **-z** These options are used when the compiled file contains functions which are to be autoloaded. If **-z** *is given, the* function will be autoloaded as if the **KSH_AUTOLOAD** *option is* *not set, even if it is set at the time the compiled file is* read, while if the **-k** *is given, the function will be loaded as if* **KSH_AUTOLOAD** *is set. These options also take precedence over* any **-k** *or* **-z** *options specified to the* **autoload** *builtin. If* neither of these options is given, the function will be loaded as determined by the setting of the **KSH_AUTOLOAD** *option at the time* the compiled file is read. These options may also appear as many times as necessary between the listed *names to specify the loading style of all following functions, up to* the next **-k** *or* **-z***.*
>
> The created file always contains two versions of the compiled format, one for big-endian machines and one for small-endian machines. The upshot of this is that the compiled file is machine independent and if it is read or mapped, only one half of the file is actually used (and mapped).`,
    args: `zcompile [ -U ] [ -z | -k ] [ -R | -M ] file [ name ... ]

zcompile -ca [ -m ] [ -R | -M ] file [ name ... ]`
  },
  zformat: {
    shortDescription: "Format strings",
    description: ":   See the section `The zsh/zutil Module` in *zshmodules(1).*",
    args: "zformat"
  }