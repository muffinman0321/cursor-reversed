string: {
    shortDescription: "manipulate strings",
    description: `string performs operations on strings.

STRING arguments are taken from the command line unless standard
input is connected to a pipe or a file, in which case they are read
from standard input, one STRING per line. It is an error to supply
STRING arguments on the command line and on standard input.

Arguments beginning with - are normally interpreted as switches; --
causes the following arguments not to be treated as switches even if
they begin with -. Switches and required arguments are recognized
only on the command line.

Most subcommands accept a -q or --quiet switch, which suppresses the
usual output but exits with the documented status. In this case these
commands will quit early, without reading all of the available input.

The following subcommands are available.

COLLECT SUBCOMMAND
string collect [-a | --allow-empty] [-N | --no-trim-newlines] [STRING ...]

string collect collects its input into a single output argument,
without splitting the output when used in a command substitution.
This is useful when trying to collect multiline output from another
command into a variable. Exit status: 0 if any output argument is
non-empty, or 1 otherwise.

A command like echo (cmd | string collect) is mostly equivalent to a
quoted command substitution (echo "$(cmd)"). The main difference is
that the former evaluates to zero or one elements whereas the quoted
command substitution always evaluates to one element due to string
interpolation.

If invoked with multiple arguments instead of input, string collect
preserves each argument separately, where the number of output
arguments is equal to the number of arguments given to string
collect.

Any trailing newlines on the input are trimmed, just as with "$(cmd)"
substitution. Use --no-trim-newlines to disable this behavior, which
may be useful when running a command such as set contents (cat
filename | string collect -N).

With --allow-empty, string collect always prints one (empty)
argument. This can be used to prevent an argument from disappearing.

   Examples

   > echo "zero $(echo one\\ntwo\\nthree) four"
   zero one
   two
   three four

   > echo \\"(echo one\\ntwo\\nthree | string collect)\\"
   "one
   two
   three"

   > echo \\"(echo one\\ntwo\\nthree | string collect -N)\\"
   "one
   two
   three
   "

   > echo foo(true | string collect --allow-empty)bar
   foobar

ESCAPE AND UNESCAPE SUBCOMMANDS
string escape [-n | --no-quoted] [--style=] [STRING ...]
string unescape [--style=] [STRING ...]

string escape escapes each STRING in one of three ways. The first is
--style=script. This is the default. It alters the string such that
it can be passed back to eval to produce the original argument again.
By default, all special characters are escaped, and quotes are used
to simplify the output when possible. If -n or --no-quoted is given,
the simplifying quoted format is not used. Exit status: 0 if at least
one string was escaped, or 1 otherwise.

--style=var ensures the string can be used as a variable name by hex
encoding any non-alphanumeric characters. The string is first
converted to UTF-8 before being encoded.

--style=url ensures the string can be used as a URL by hex encoding
any character which is not legal in a URL. The string is first
converted to UTF-8 before being encoded.

--style=regex escapes an input string for literal matching within a
regex expression. The string is first converted to UTF-8 before being
encoded.

string unescape performs the inverse of the string escape command. If
the string to be unescaped is not properly formatted it is ignored.
For example, doing string unescape --style=var (string escape
--style=var $str) will return the original string. There is no
support for unescaping --style=regex.

   Examples

   > echo \\x07 | string escape
   \\cg

   > string escape --style=var 'a1 b2'\\u6161
   a1_20_b2_E6_85_A1

JOIN AND JOIN0 SUBCOMMANDS
string join [-q | --quiet] SEP [STRING ...]
string join0 [-q | --quiet] [STRING ...]

string join joins its STRING arguments into a single string separated
by SEP, which can be an empty string. Exit status: 0 if at least one
join was performed, or 1 otherwise. If -n or --no-empty is specified,
empty strings are excluded from consideration (e.g. string join -n +
a b "" c would expand to a+b+c not a+b++c).

string join0 joins its STRING arguments into a single string
separated by the zero byte (NUL), and adds a trailing NUL. This is
most useful in conjunction with tools that accept NUL-delimited
input, such as sort -z. Exit status: 0 if at least one join was
performed, or 1 otherwise.

Because Unix uses NUL as the string terminator, passing the output of
string join0 as an argument to a command (via a command substitution)
won't actually work. Fish will pass the correct bytes along, but the
command won't be able to tell where the argument ends. This is a
limitation of Unix' argument passing.

   Examples

   > seq 3 | string join ...
   1...2...3

   # Give a list of NUL-separated filenames to du (this is a GNU extension)
   > string join0 file1 file2 file\\nwith\\nmultiple\\nlines | du --files0-from=-

   # Just put the strings together without a separator
   > string join '' a b c
   abc

LENGTH SUBCOMMAND
string length [-q | --quiet] [-V | --visible] [STRING ...]

string length reports the length of each string argument in
characters. Exit status: 0 if at least one non-empty STRING was
given, or 1 otherwise.

With -V or --visible, it uses the visible width of the arguments.
That means it will discount escape sequences fish knows about,
account for $fish_emoji_width and $fish_ambiguous_width. It will also
count each line (separated by \\n) on its own, and with a carriage
return (\\r) count only the widest stretch on a line. The intent is to
measure the number of columns the STRING would occupy in the current
terminal.

   Examples

   > string length 'hello, world'
   12

   > set str foo
   > string length -q $str; echo $status
   0
   # Equivalent to test -n "$str"

   > string length --visible (set_color red)foobar
   # the set_color is discounted, so this is the width of "foobar"
   6

   > string length --visible \u{1F41F}\u{1F41F}\u{1F41F}\u{1F41F}
   # depending on $fish_emoji_width, this is either 4 or 8
   # in new terminals it should be
   8

   > string length --visible abcdef\\r123
   # this displays as "123def", so the width is 6
   6

   > string length --visible a\\nbc
   # counts "a" and "bc" as separate lines, so it prints width for each
   1
   2

LOWER SUBCOMMAND
string lower [-q | --quiet] [STRING ...]

string lower converts each string argument to lowercase. Exit status:
0 if at least one string was converted to lowercase, else 1. This
means that in conjunction with the -q flag you can readily test
whether a string is already lowercase.

MATCH SUBCOMMAND
string match [-a | --all] [-e | --entire] [-i | --ignore-case]
             [-g | --groups-only] [-r | --regex] [-n | --index]
             [-q | --quiet] [-v | --invert]
             PATTERN [STRING ...]

string match tests each STRING against PATTERN and prints matching
substrings. Only the first match for each STRING is reported unless
-a or --all is given, in which case all matches are reported.

If you specify the -e or --entire then each matching string is
printed including any prefix or suffix not matched by the pattern
(equivalent to grep without the -o flag). You can, obviously, achieve
the same result by prepending and appending * or .* depending on
whether or not you have specified the --regex flag. The --entire flag
is simply a way to avoid having to complicate the pattern in that
fashion and make the intent of the string match clearer. Without
--entire and --regex, a PATTERN will need to match the entire STRING
before it will be reported.

Matching can be made case-insensitive with --ignore-case or -i.

If --groups-only or -g is given, only the capturing groups will be
reported - meaning the full match will be skipped. This is
incompatible with --entire and --invert, and requires --regex. It is
useful as a simple cutting tool instead of string replace, so you can
simply choose "this part" of a string.

If --index or -n is given, each match is reported as a 1-based start
position and a length. By default, PATTERN is interpreted as a glob
pattern matched against each entire STRING argument. A glob pattern
is only considered a valid match if it matches the entire STRING.

If --regex or -r is given, PATTERN is interpreted as a
Perl-compatible regular expression, which does not have to match the
entire STRING. For a regular expression containing capturing groups,
multiple items will be reported for each match, one for the entire
match and one for each capturing group. With this, only the matching
part of the STRING will be reported, unless --entire is given.

When matching via regular expressions, string match automatically
sets variables for all named capturing groups ((?<name>expression)).
It will create a variable with the name of the group, in the default
scope, for each named capturing group, and set it to the value of the
capturing group in the first matched argument. If a named capture
group matched an empty string, the variable will be set to the empty
string (like set var ""). If it did not match, the variable will be
set to nothing (like set var).  When --regex is used with --all, this
behavior changes. Each named variable will contain a list of matches,
with the first match contained in the first element, the second match
in the second, and so on. If the group was empty or did not match,
the corresponding element will be an empty string.

If --invert or -v is used the selected lines will be only those which
do not match the given glob pattern or regular expression.

Exit status: 0 if at least one match was found, or 1 otherwise.

   Match Glob Examples

   > string match '?' a
   a

   > string match 'a*b' axxb
   axxb

   > string match -i 'a??B' Axxb
   Axxb

   > string match -- '-*' -h foo --version bar
   # To match things that look like options, we need a \`--\`
   # to tell string its options end there.
   -h
   --version

   > echo 'ok?' | string match '*\\?'
   ok?

   # Note that only the second STRING will match here.
   > string match 'foo' 'foo1' 'foo' 'foo2'
   foo

   > string match -e 'foo' 'foo1' 'foo' 'foo2'
   foo1
   foo
   foo2

   > string match 'foo?' 'foo1' 'foo' 'foo2'
   foo1
   foo2

   Match Regex Examples

   > string match -r 'cat|dog|fish' 'nice dog'
   dog

   > string match -r -v "c.*[12]" {cat,dog}(seq 1 4)
   dog1
   dog2
   cat3
   dog3
   cat4
   dog4

   > string match -r -- '-.*' -h foo --version bar
   # To match things that look like options, we need a \`--\`
   # to tell string its options end there.
   -h
   --version

   > string match -r '(\\d\\d?):(\\d\\d):(\\d\\d)' 2:34:56
   2:34:56
   2
   34
   56

   > string match -r '^(\\w{2,4})\\1$' papa mud murmur
   papa
   pa
   murmur
   mur

   > string match -r -a -n at ratatat
   2 2
   4 2
   6 2

   > string match -r -i '0x[0-9a-f]{1,8}' 'int magic = 0xBadC0de;'
   0xBadC0de

   > echo $version
   3.1.2-1575-ga2ff32d90
   > string match -rq '(?<major>\\d+).(?<minor>\\d+).(?<revision>\\d+)' -- $version
   > echo "You are using fish $major!"
   You are using fish 3!

   > string match -raq ' *(?<sentence>[^.!?]+)(?<punctuation>[.!?])?' "hello, friend. goodbye"
   > printf "%s\\n" -- $sentence
   hello, friend
   goodbye
   > printf "%s\\n" -- $punctuation
   .

   > string match -rq '(?<word>hello)' 'hi'
   > count $word
   0

PAD AND SHORTEN SUBCOMMANDS
string pad [-r | --right] [(-c | --char) CHAR] [(-w | --width) INTEGER]
           [STRING ...]

string pad extends each STRING to the given visible width by adding
CHAR to the left. That means the width of all visible characters
added together, excluding escape sequences and accounting for
fish_emoji_width and fish_ambiguous_width. It is the amount of
columns in a terminal the STRING occupies.

The escape sequences reflect what fish knows about, and how it
computes its output. Your terminal might support more escapes, or not
support escape sequences that fish knows about.

If -r or --right is given, add the padding after a string.

If -c or --char is given, pad with CHAR instead of whitespace.

The output is padded to the maximum width of all input strings. If -w
or --width is given, use at least that.

   > string pad -w 10 abc abcdef
          abc
       abcdef

   > string pad --right --char=\u{1F41F} "fish are pretty" "rich. "
   fish are pretty
   rich.  \u{1F41F}\u{1F41F}\u{1F41F}\u{1F41F}

   > string pad -w$COLUMNS (date)
   # Prints the current time on the right edge of the screen.

SEE ALSO

\u2022 The printf command can do simple padding, for example printf %10s\\n
  works like string pad -w10.

\u2022 string length with the --visible option can be used to show what
  fish thinks the width is.
string shorten [(-c | --char) CHARS] [(-m | --max) INTEGER]
               [-N | --no-newline] [-l | --left] [-q | --quiet] [STRING ...]

string shorten truncates each STRING to the given visible width and
adds an ellipsis to indicate it. "Visible width" means the width of
all visible characters added together, excluding escape sequences and
accounting for fish_emoji_width and fish_ambiguous_width. It is the
amount of columns in a terminal the STRING occupies.

The escape sequences reflect what fish knows about, and how it
computes its output. Your terminal might support more escapes, or not
support escape sequences that fish knows about.

If -m or --max is given, truncate at the given width. Otherwise, the
lowest non-zero width of all input strings is used. A max of 0 means
no shortening takes place, all STRINGs are printed as-is.

If -N or --no-newline is given, only the first line (or last line
with --left) of each STRING is used, and an ellipsis is added if it
was multiline. This only works for STRINGs being given as arguments,
multiple lines given on stdin will be interpreted as separate STRINGs
instead.

If -c or --char is given, add CHAR instead of an ellipsis. This can
also be empty or more than one character.

If -l or --left is given, remove text from the left on instead, so
this prints the longest suffix of the string that fits. With
--no-newline, this will take from the last line instead of the first.

If -q or --quiet is given, string shorten only runs for the return
value - if anything would be shortened, it returns 0, else 1.

The default ellipsis is \u2026. If fish thinks your system is incapable
because of your locale, it will use ... instead.

The return value is 0 if any shortening occured, 1 otherwise.

   > string shorten foo foobar
   # No width was given, we infer, and "foo" is the shortest.
   foo
   fo\u2026

   > string shorten --char="..." foo foobar
   # The target width is 3 because of "foo",
   # and our ellipsis is 3 too, so we can't really show anything.
   # This is the default ellipsis if your locale doesn't allow "\u2026".
   foo
   ...

   > string shorten --char="" --max 4 abcdef 123456
   # Leaving the char empty makes us not add an ellipsis
   # So this truncates at 4 columns:
   abcd
   1234

   > touch "a multiline"\\n"file"
   > for file in *; string shorten -N -- $file; end
   # Shorten the multiline file so we only show one line per file:
   a multiline\u2026

   > ss -p | string shorten -m$COLUMNS -c ""
   # \`ss\` from Linux' iproute2 shows socket information, but prints extremely long lines.
   # This shortens input so it fits on the screen without overflowing lines.

   > git branch | string match -rg '^\\* (.*)' | string shorten -m20
   # Take the current git branch and shorten it at 20 columns.
   # Here the branch is "builtin-path-with-expand"
   builtin-path-with-e\u2026

   > git branch | string match -rg '^\\* (.*)' | string shorten -m20 --left
   # Taking 20 columns from the right instead:
   \u2026in-path-with-expand

SEE ALSO

\u2022 string's pad subcommand does the inverse of this command, adding
  padding to a specific width instead.

\u2022 The printf command can do simple padding, for example printf %10s\\n
  works like string pad -w10.

\u2022 string length with the --visible option can be used to show what
  fish thinks the width is.

REPEAT SUBCOMMAND
string repeat [(-n | --count) COUNT] [(-m | --max) MAX] [-N | --no-newline]
              [-q | --quiet] [STRING ...]

string repeat repeats the STRING -n or --count times. The -m or --max
option will limit the number of outputted characters (excluding the
newline). This option can be used by itself or in conjunction with
--count. If both --count and --max are present, max char will be
outputed unless the final repeated string size is less than max, in
that case, the string will repeat until count has been reached. Both
--count and --max will accept a number greater than or equal to zero,
in the case of zero, nothing will be outputed. If -N or --no-newline
is given, the output won't contain a newline character at the end.
Exit status: 0 if yielded string is not empty, 1 otherwise.

   Examples
   Repeat Examples

   > string repeat -n 2 'foo '
   foo foo

   > echo foo | string repeat -n 2
   foofoo

   > string repeat -n 2 -m 5 'foo'
   foofo

   > string repeat -m 5 'foo'
   foofo

REPLACE SUBCOMMAND
string replace [-a | --all] [-f | --filter] [-i | --ignore-case]
               [-r | --regex] [-q | --quiet] PATTERN REPLACEMENT [STRING ...]

string replace is similar to string match but replaces
non-overlapping matching substrings with a replacement string and
prints the result. By default, PATTERN is treated as a literal
substring to be matched.

If -r or --regex is given, PATTERN is interpreted as a
Perl-compatible regular expression, and REPLACEMENT can contain
C-style escape sequences like t as well as references to capturing
groups by number or name as $n or \${n}.

If you specify the -f or --filter flag then each input string is
printed only if a replacement was done. This is useful where you
would otherwise use this idiom: a_cmd | string match pattern | string
replace pattern new_pattern. You can instead just write a_cmd |
string replace --filter pattern new_pattern.

Exit status: 0 if at least one replacement was performed, or 1
otherwise.

   Replace Literal Examples

   > string replace is was 'blue is my favorite'
   blue was my favorite

   > string replace 3rd last 1st 2nd 3rd
   1st
   2nd
   last

   > string replace -a ' '  'spaces to underscores'
   spaces_to_underscores

   Replace Regex Examples

   > string replace -r -a '[^\\d.]+' ' ' '0 one two 3.14 four 5x'
   0 3.14 5

   > string replace -r '(\\w+)\\s+(\\w+)' '$2 $1 $$' 'left right'
   right left $

   > string replace -r '\\s*newline\\s*' '\\n' 'put a newline here'
   put a
   here

SPLIT AND SPLIT0 SUBCOMMANDS
string split [(-f | --fields) FIELDS] [(-m | --max) MAX] [-n | --no-empty]
             [-q | --quiet] [-r | --right] SEP [STRING ...]
string split0 [(-f | --fields) FIELDS] [(-m | --max) MAX] [-n | --no-empty]
              [-q | --quiet] [-r | --right] [STRING ...]

string split splits each STRING on the separator SEP, which can be an
empty string. If -m or --max is specified, at most MAX splits are
done on each STRING. If -r or --right is given, splitting is
performed right-to-left. This is useful in combination with -m or
--max. With -n or --no-empty, empty results are excluded from
consideration (e.g. hello\\n\\nworld would expand to two strings and
not three). Exit status: 0 if at least one split was performed, or 1
otherwise.

Use -f or --fields to print out specific fields. FIELDS is a
comma-separated string of field numbers and/or spans. Each field is
one-indexed, and will be printed on separate lines. If a given field
does not exist, then the command exits with status 1 and does not
print anything, unless --allow-empty is used.

See also the --delimiter option of the read command.

string split0 splits each STRING on the zero byte (NUL). Options are
the same as string split except that no separator is given.

split0 has the important property that its output is not further
split when used in a command substitution, allowing for the command
substitution to produce elements containing newlines. This is most
useful when used with Unix tools that produce zero bytes, such as
find -print0 or sort -z. See split0 examples below.

   Examples

   > string split . example.com
   example
   com

   > string split -r -m1 / /usr/local/bin/fish
   /usr/local/bin
   fish

   > string split '' abc
   a
   b
   c

   > string split --allow-empty -f1,3-4,5 '' abcd
   a
   c
   d

   NUL Delimited Examples

   > # Count files in a directory, without being confused by newlines.
   > count (find . -print0 | string split0)
   42

   > # Sort a list of elements which may contain newlines
   > set foo beta alpha\\ngamma
   > set foo (string join0 $foo | sort -z | string split0)
   > string escape $foo[1]
   alpha\\ngamma

SUB SUBCOMMAND
string sub [(-s | --start) START] [(-e | --end) END] [(-l | --length) LENGTH]
           [-q | --quiet] [STRING ...]

string sub prints a substring of each string argument. The start/end
of the substring can be specified with -s/-e or --start/--end
followed by a 1-based index value. Positive index values are relative
to the start of the string and negative index values are relative to
the end of the string. The default start value is 1. The length of
the substring can be specified with -l or --length. If the length or
end is not specified, the substring continues to the end of each
STRING. Exit status: 0 if at least one substring operation was
performed, 1 otherwise. --length is mutually exclusive with --end.

   Examples

   > string sub --length 2 abcde
   ab

   > string sub -s 2 -l 2 abcde
   bc

   > string sub --start=-2 abcde
   de

   > string sub --end=3 abcde
   abc

   > string sub -e -1 abcde
   abcd

   > string sub -s 2 -e -1 abcde
   bcd

   > string sub -s -3 -e -2 abcde
   c

TRIM SUBCOMMAND
string trim [-l | --left] [-r | --right] [(-c | --chars) CHARS]
            [-q | --quiet] [STRING ...]

string trim removes leading and trailing whitespace from each STRING.
If -l or --left is given, only leading whitespace is removed. If -r
or --right is given, only trailing whitespace is trimmed. The -c or
--chars switch causes the characters in CHARS to be removed instead
of whitespace. Exit status: 0 if at least one character was trimmed,
or 1 otherwise.

   Examples

   > string trim ' abc  '
   abc

   > string trim --right --chars=yz xyzzy zany
   x
   zan

UPPER SUBCOMMAND
string upper [-q | --quiet] [STRING ...]

string upper converts each string argument to uppercase. Exit status:
0 if at least one string was converted to uppercase, else 1. This
means that in conjunction with the -q flag you can readily test
whether a string is already uppercase.

REGULAR EXPRESSIONS
Both the match and replace subcommand support regular expressions
when used with the -r or --regex option. The dialect is that of
PCRE2.

In general, special characters are special by default, so a+ matches
one or more "a"s, while a\\+ matches an "a" and then a "+". (a+)
matches one or more "a"s in a capturing group ((?:XXXX) denotes a
non-capturing group). For the replacement parameter of replace, $n
refers to the n-th group of the match. In the match parameter, \\n
(e.g. \\1) refers back to groups.

Some features include repetitions:

\u2022 * refers to 0 or more repetitions of the previous expression

\u2022 + 1 or more

\u2022 ? 0 or 1.

\u2022 {n} to exactly n (where n is a number)

\u2022 {n,m} at least n, no more than m.

\u2022 {n,} n or more

Character classes, some of the more important:

\u2022 . any character except newline

\u2022 \\d a decimal digit and \\D, not a decimal digit

\u2022 \\s whitespace and \\S, not whitespace

\u2022 \\w a "word" character and \\W, a "non-word" character

\u2022 [...] (where "..." is some characters) is a character set

\u2022 [^...] is the inverse of the given character set

\u2022 [x-y] is the range of characters from x-y

\u2022 [[:xxx:]] is a named character set

\u2022 [[:^xxx:]] is the inverse of a named character set

\u2022 [[:alnum:]]  : "alphanumeric"

\u2022 [[:alpha:]]  : "alphabetic"

\u2022 [[:ascii:]]  : "0-127"

\u2022 [[:blank:]]  : "space or tab"

\u2022 [[:cntrl:]]  : "control character"

\u2022 [[:digit:]]  : "decimal digit"

\u2022 [[:graph:]]  : "printing, excluding space"

\u2022 [[:lower:]]  : "lower case letter"

\u2022 [[:print:]]  : "printing, including space"

\u2022 [[:punct:]]  : "printing, excluding alphanumeric"

\u2022 [[:space:]]  : "white space"

\u2022 [[:upper:]]  : "upper case letter"

\u2022 [[:word:]]   : "same as w"

\u2022 [[:xdigit:]] : "hexadecimal digit"

Groups:

\u2022 (...) is a capturing group

\u2022 (?:...) is a non-capturing group

\u2022 \\n is a backreference (where n is the number of the group, starting
  with 1)

\u2022 $n is a reference from the replacement expression to a group in the
  match expression.

And some other things:

\u2022 \\b denotes a word boundary, \\B is not a word boundary.

\u2022 ^ is the start of the string or line, $ the end.

\u2022 | is "alternation", i.e. the "or".

COMPARISON TO OTHER TOOLS
Most operations string supports can also be done by external tools.
Some of these include grep, sed and cut.

If you are familiar with these, it is useful to know how string
differs from them.

In contrast to these classics, string reads input either from stdin
or as arguments. string also does not deal with files, so it requires
redirections to be used with them.

In contrast to grep, string's match defaults to glob-mode, while
replace defaults to literal matching. If set to regex-mode, they use
PCRE regular expressions, which is comparable to grep's -P option.
match defaults to printing just the match, which is like grep with -o
(use --entire to enable grep-like behavior).

Like sed's s/old/new/ command, string replace still prints strings
that don't match. sed's -n in combination with a /p modifier or
command is like string replace -f.

string split somedelimiter is a replacement for tr somedelimiter \\n.`,
    args: `string collect [-a | --allow-empty] [-N | --no-trim-newlines] [STRING ...]
string escape [-n | --no-quoted] [--style=] [STRING ...]
string join [-q | --quiet] [-n | --no-empty] SEP [STRING ...]
string join0 [-q | --quiet] [STRING ...]
string length [-q | --quiet] [STRING ...]
string lower [-q | --quiet] [STRING ...]
string match [-a | --all] [-e | --entire] [-i | --ignore-case]
             [-g | --groups-only] [-r | --regex] [-n | --index]
             [-q | --quiet] [-v | --invert]
             PATTERN [STRING ...]
string pad [-r | --right] [(-c | --char) CHAR] [(-w | --width) INTEGER]
           [STRING ...]
string repeat [(-n | --count) COUNT] [(-m | --max) MAX] [-N | --no-newline]
              [-q | --quiet] [STRING ...]
string replace [-a | --all] [-f | --filter] [-i | --ignore-case]
               [-r | --regex] [-q | --quiet] PATTERN REPLACE [STRING ...]
string shorten [(-c | --char) CHARS] [(-m | --max) INTEGER]
               [-N | --no-newline] [-l | --left] [-q | --quiet] [STRING ...]
string split [(-f | --fields) FIELDS] [(-m | --max) MAX] [-n | --no-empty]
             [-q | --quiet] [-r | --right] SEP [STRING ...]
string split0 [(-f | --fields) FIELDS] [(-m | --max) MAX] [-n | --no-empty]
              [-q | --quiet] [-r | --right] [STRING ...]
string sub [(-s | --start) START] [(-e | --end) END] [(-l | --length) LENGTH]
           [-q | --quiet] [STRING ...]
string trim [-l | --left] [-r | --right] [(-c | --chars) CHARS]
            [-q | --quiet] [STRING ...]
string unescape [--style=] [STRING ...]
string upper [-q | --quiet] [STRING ...]`
  },
  switch: {
    shortDescription: "conditionally execute a block of commands",
    description: `switch performs one of several blocks of commands, depending on
whether a specified value equals one of several globbed values. case
is used together with the switch statement in order to determine
which block should be executed.

Each case command is given one or more parameters. The first case
command with a parameter that matches the string specified in the
switch command will be evaluated. case parameters may contain globs.
These need to be escaped or quoted in order to avoid regular glob
expansion using filenames.

Note that fish does not fall through on case statements. Only the
first matching case is executed.

Note that break cannot be used to exit a case/switch block early like
in other languages. It can only be used in loops.

Note that command substitutions in a case statement will be evaluated
even if its body is not taken. All substitutions, including command
substitutions, must be performed before the value can be compared
against the parameter.

EXAMPLE
If the variable $animal contains the name of an animal, the following
code would attempt to classify it:

   switch $animal
       case cat
           echo evil
       case wolf dog human moose dolphin whale
           echo mammal
       case duck goose albatross
           echo bird
       case shark trout stingray
           echo fish
       case '*'
           echo I have no idea what a $animal is
   end

If the above code was run with $animal set to whale, the output would
be mammal.`,
    args: "switch VALUE; [case [GLOB ...]; [COMMANDS ...]; ...] end"
  },
  test: {
    shortDescription: "Evaluate conditional expressions",
    description: "The `test` command evaluates conditional expressions and sets the exit status to 0 if the expression is true, and 1 if it is false. It supports various operators to evaluate expressions related to strings, numbers, and file attributes.",
    args: "EXPRESSION"
  },
  time: {
    shortDescription: "measure how long a command or block takes",
    description: `NOTE: This page documents the fish keyword time.  To see the
documentation on the time command you might have, use command man
time.

time causes fish to measure how long a command takes and print the
results afterwards. The command can be a simple fish command or a
block. The results can not currently be redirected.

For checking timing after a command has completed, check
$CMD_DURATION.

Your system most likely also has a time command. To use that use
something like command time, as in command time sleep 10. Because
it's not inside fish, it won't have access to fish functions and
won't be able to time blocks and such.

HOW TO INTERPRET THE OUTPUT
Time outputs a few different values. Let's look at an example:

   > time string repeat -n 10000000 y\\n | command grep y >/dev/null
   _______________________________________________________
   Executed in  805.98 millis    fish           external
      usr time  798.88 millis  763.88 millis   34.99 millis
      sys time  141.22 millis   40.20 millis  101.02 millis

The time after "Executed in" is what is known as the "wall-clock
time". It is simply a measure of how long it took from the start of
the command until it finished. Typically it is reasonably close to
CMD_DURATION, except for a slight skew because the two are taken at
slightly different times.

The other times are all measures of CPU time. That means they measure
how long the CPU was used in this part, and they count multiple cores
separately. So a program with four threads using all CPU for a second
will have a time of 4 seconds.

The "usr" time is how much CPU time was spent inside the program
itself, the "sys" time is how long was spent in the kernel on behalf
of that program.

The "fish" time is how much CPU was spent in fish, the "external"
time how much was spent in external commands.

So in this example, since string is a builtin, everything that string
repeat did is accounted to fish. Any time it spends doing syscalls
like write() is accounted for in the fish/sys time.

And grep here is explicitly invoked as an external command, so its
times will be counted in the "external" column.

Note that, as in this example, the CPU times can add up to more than
the execution time. This is because things can be done in parallel -
grep can match while string repeat writes.

EXAMPLE
(for obvious reasons exact results will vary on your system)

   > time sleep 1s

   _______________________________________________________
   Executed in    1,01 secs   fish           external
      usr time    2,32 millis    0,00 micros    2,32 millis
      sys time    0,88 millis  877,00 micros    0,00 millis

   > time for i in 1 2 3; sleep 1s; end

   _______________________________________________________
   Executed in    3,01 secs   fish           external
      usr time    9,16 millis    2,94 millis    6,23 millis
      sys time    0,23 millis    0,00 millis    0,23 millis

Inline variable assignments need to follow the time keyword:

   > time a_moment=1.5m sleep $a_moment

   _______________________________________________________
   Executed in   90.00 secs      fish           external
      usr time    4.62 millis    4.62 millis    0.00 millis
      sys time    2.35 millis    0.41 millis    1.95 millis`,
    args: "time COMMAND"
  },
  true: {
    shortDescription: "Return a successful result",
    description: "The `true` command always returns a successful (zero) exit status. It is often used in scripts and conditional statements where an unconditional success result is needed."
  },
  type: {
    shortDescription: "locate a command and describe its type",
    description: `With no options, type indicates how each NAME would be interpreted if
used as a command name.

The following options are available:

-a or --all
       Prints all of possible definitions of the specified names.

-s or --short
       Suppresses function expansion when used with no options or
       with -a/--all.

-f or --no-functions
       Suppresses function and builtin lookup.

-t or --type
       Prints function, builtin, or file if NAME is a shell function,
       builtin, or disk file, respectively.

-p or --path
       Prints the path to NAME if NAME resolves to an executable file
       in PATH, the path to the script containing the definition of
       the function NAME if NAME resolves to a function loaded from a
       file on disk (i.e. not interactively defined at the prompt),
       or nothing otherwise.

-P or --force-path
       Returns the path to the executable file NAME, presuming NAME
       is found in the PATH environment variable, or nothing
       otherwise. --force-path explicitly resolves only the path to
       executable files in  PATH, regardless of whether NAME is
       shadowed by a function or builtin with the same name.

-q or --query
       Suppresses all output; this is useful when testing the exit
       status. For compatibility with old fish versions this is also
       --quiet.

-h or --help
       Displays help about using this command.

The -q, -p, -t and -P flags (and their long flag aliases) are
mutually exclusive. Only one can be specified at a time.

type returns 0 if at least one entry was found, 1 otherwise, and 2
for invalid options or option combinations.

EXAMPLE

   > type fg
   fg is a builtin`,
    args: "type [OPTIONS] NAME [...]"
  }