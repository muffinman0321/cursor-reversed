collator_get_strength: {
    description: "Get current collation strength",
    signature: "( Collator $coll ): int"
  },
  collator_set_attribute: {
    description: "Set collation attribute",
    signature: "( int $attr , int $val , Collator $coll ): bool"
  },
  collator_set_strength: {
    description: "Set collation strength",
    signature: "( int $strength , Collator $coll ): bool"
  },
  collator_sort_with_sort_keys: {
    description: "Sort array using specified collator and sort keys",
    signature: "( array $arr , Collator $coll ): bool"
  },
  collator_sort: {
    description: "Sort array using specified collator",
    signature: "( array $arr [, int $sort_flag , Collator $coll ]): bool"
  },
  numfmt_create: {
    description: "Create a number formatter",
    signature: "( string $locale , int $style [, string $pattern ]): NumberFormatter"
  },
  numfmt_format_currency: {
    description: "Format a currency value",
    signature: "( float $value , string $currency , NumberFormatter $fmt ): string"
  },
  numfmt_format: {
    description: "Format a number",
    signature: "( number $value [, int $type , NumberFormatter $fmt ]): string"
  },
  numfmt_get_attribute: {
    description: "Get an attribute",
    signature: "( int $attr , NumberFormatter $fmt ): int"
  },
  numfmt_get_error_code: {
    description: "Get formatter's last error code",
    signature: "( NumberFormatter $fmt ): int"
  },
  numfmt_get_error_message: {
    description: "Get formatter's last error message",
    signature: "( NumberFormatter $fmt ): string"
  },
  numfmt_get_locale: {
    description: "Get formatter locale",
    signature: "([ int $type , NumberFormatter $fmt ]): string"
  },
  numfmt_get_pattern: {
    description: "Get formatter pattern",
    signature: "( NumberFormatter $fmt ): string"
  },
  numfmt_get_symbol: {
    description: "Get a symbol value",
    signature: "( int $attr , NumberFormatter $fmt ): string"
  },
  numfmt_get_text_attribute: {
    description: "Get a text attribute",
    signature: "( int $attr , NumberFormatter $fmt ): string"
  },
  numfmt_parse_currency: {
    description: "Parse a currency number",
    signature: "( string $value , string $currency [, int $position , NumberFormatter $fmt ]): float"
  },
  numfmt_parse: {
    description: "Parse a number",
    signature: "( string $value [, int $type [, int $position , NumberFormatter $fmt ]]): mixed"
  },
  numfmt_set_attribute: {
    description: "Set an attribute",
    signature: "( int $attr , int $value , NumberFormatter $fmt ): bool"
  },
  numfmt_set_pattern: {
    description: "Set formatter pattern",
    signature: "( string $pattern , NumberFormatter $fmt ): bool"
  },
  numfmt_set_symbol: {
    description: "Set a symbol value",
    signature: "( int $attr , string $value , NumberFormatter $fmt ): bool"
  },
  numfmt_set_text_attribute: {
    description: "Set a text attribute",
    signature: "( int $attr , string $value , NumberFormatter $fmt ): bool"
  },
  locale_accept_from_http: {
    description: 'Tries to find out best available locale based on HTTP "Accept-Language" header',
    signature: "( string $header ): string"
  },
  locale_canonicalize: {
    description: "Canonicalize the locale string",
    signature: "( string $locale ): string"
  },
  locale_compose: {
    description: "Returns a correctly ordered and delimited locale ID",
    signature: "( array $subtags ): string"
  },
  locale_filter_matches: {
    description: "Checks if a language tag filter matches with locale",
    signature: "( string $langtag , string $locale [, bool $canonicalize ]): bool"
  },
  locale_get_all_variants: {
    description: "Gets the variants for the input locale",
    signature: "( string $locale ): array"
  },
  locale_get_default: {
    description: "Gets the default locale value from the INTL global 'default_locale'",
    signature: "(void): string"
  },
  locale_get_display_language: {
    description: "Returns an appropriately localized display name for language of the inputlocale",
    signature: "( string $locale [, string $in_locale ]): string"
  },
  locale_get_display_name: {
    description: "Returns an appropriately localized display name for the input locale",
    signature: "( string $locale [, string $in_locale ]): string"
  },
  locale_get_display_region: {
    description: "Returns an appropriately localized display name for region of the input locale",
    signature: "( string $locale [, string $in_locale ]): string"
  },
  locale_get_display_script: {
    description: "Returns an appropriately localized display name for script of the input locale",
    signature: "( string $locale [, string $in_locale ]): string"
  },
  locale_get_display_variant: {
    description: "Returns an appropriately localized display name for variants of the input locale",
    signature: "( string $locale [, string $in_locale ]): string"
  },
  locale_get_keywords: {
    description: "Gets the keywords for the input locale",
    signature: "( string $locale ): array"
  },
  locale_get_primary_language: {
    description: "Gets the primary language for the input locale",
    signature: "( string $locale ): string"
  },
  locale_get_region: {
    description: "Gets the region for the input locale",
    signature: "( string $locale ): string"
  },
  locale_get_script: {
    description: "Gets the script for the input locale",
    signature: "( string $locale ): string"
  },
  locale_lookup: {
    description: "Searches the language tag list for the best match to the language",
    signature: "( array $langtag , string $locale [, bool $canonicalize [, string $default ]]): string"
  },
  locale_parse: {
    description: "Returns a key-value array of locale ID subtag elements",
    signature: "( string $locale ): array"
  },
  locale_set_default: {
    description: "Sets the default runtime locale",
    signature: "( string $locale ): bool"
  },
  normalizer_get_raw_decomposition: {
    description: "Gets the Decomposition_Mapping property for the given UTF-8 encoded code point",
    signature: "( string $input ): string"
  },
  normalizer_is_normalized: {
    description: "Checks if the provided string is already in the specified normalization   form",
    signature: "( string $input [, int $form = Normalizer::FORM_C ]): bool"
  },
  normalizer_normalize: {
    description: "Normalizes the input provided and returns the normalized string",
    signature: "( string $input [, int $form = Normalizer::FORM_C ]): string"
  },
  msgfmt_create: {
    description: "Constructs a new Message Formatter",
    signature: "( string $locale , string $pattern ): MessageFormatter"
  },
  msgfmt_format_message: {
    description: "Quick format message",
    signature: "( string $locale , string $pattern , array $args ): string"
  },
  msgfmt_format: {
    description: "Format the message",
    signature: "( array $args , MessageFormatter $fmt ): string"
  },
  msgfmt_get_error_code: {
    description: "Get the error code from last operation",
    signature: "( MessageFormatter $fmt ): int"
  },
  msgfmt_get_error_message: {
    description: "Get the error text from the last operation",
    signature: "( MessageFormatter $fmt ): string"
  },
  msgfmt_get_locale: {
    description: "Get the locale for which the formatter was created",
    signature: "( NumberFormatter $formatter ): string"
  },
  msgfmt_get_pattern: {
    description: "Get the pattern used by the formatter",
    signature: "( MessageFormatter $fmt ): string"
  },
  msgfmt_parse_message: {
    description: "Quick parse input string",
    signature: "( string $locale , string $pattern , string $source , string $value ): array"
  },
  msgfmt_parse: {
    description: "Parse input string according to pattern",
    signature: "( string $value , MessageFormatter $fmt ): array"
  },
  msgfmt_set_pattern: {
    description: "Set the pattern used by the formatter",
    signature: "( string $pattern , MessageFormatter $fmt ): bool"
  },
  intlcal_get_error_code: {
    description: "Get last error code on the object",
    signature: "( IntlCalendar $calendar ): int"
  },
  intlcal_get_error_message: {
    description: "Get last error message on the object",
    signature: "( IntlCalendar $calendar ): string"
  },
  intltz_get_error_code: {
    description: "Get last error code on the object",
    signature: "(void): int"
  },
  intltz_get_error_message: {
    description: "Get last error message on the object",
    signature: "(void): string"
  },
  datefmt_create: {
    description: "Create a date formatter",
    signature: '( string $locale , int $datetype , int $timetype [, mixed $timezone = NULL [, mixed $calendar = NULL [, string $pattern = "" ]]]): IntlDateFormatter'
  },
  datefmt_format: {
    description: "Format the date/time value as a string",
    signature: "( mixed $value , IntlDateFormatter $fmt ): string"
  },
  datefmt_format_object: {
    description: "Formats an object",
    signature: "( object $object [, mixed $format = NULL [, string $locale = NULL ]]): string"
  },
  datefmt_get_calendar: {
    description: "Get the calendar type used for the IntlDateFormatter",
    signature: "( IntlDateFormatter $fmt ): int"
  },
  datefmt_get_datetype: {
    description: "Get the datetype used for the IntlDateFormatter",
    signature: "( IntlDateFormatter $fmt ): int"
  },
  datefmt_get_error_code: {
    description: "Get the error code from last operation",
    signature: "( IntlDateFormatter $fmt ): int"
  },
  datefmt_get_error_message: {
    description: "Get the error text from the last operation",
    signature: "( IntlDateFormatter $fmt ): string"
  },
  datefmt_get_locale: {
    description: "Get the locale used by formatter",
    signature: "([ int $which , IntlDateFormatter $fmt ]): string"
  },
  datefmt_get_pattern: {
    description: "Get the pattern used for the IntlDateFormatter",
    signature: "( IntlDateFormatter $fmt ): string"
  },
  datefmt_get_timetype: {
    description: "Get the timetype used for the IntlDateFormatter",
    signature: "( IntlDateFormatter $fmt ): int"
  },
  datefmt_get_timezone_id: {
    description: "Get the timezone-id used for the IntlDateFormatter",
    signature: "( IntlDateFormatter $fmt ): string"
  },
  datefmt_get_calendar_object: {
    description: "Get copy of formatter\u02BCs calendar object",
    signature: "(void): IntlCalendar"
  },
  datefmt_get_timezone: {
    description: "Get formatter\u02BCs timezone",
    signature: "(void): IntlTimeZone"
  },
  datefmt_is_lenient: {
    description: "Get the lenient used for the IntlDateFormatter",
    signature: "( IntlDateFormatter $fmt ): bool"
  },
  datefmt_localtime: {
    description: "Parse string to a field-based time value",
    signature: "( string $value [, int $position , IntlDateFormatter $fmt ]): array"
  },
  datefmt_parse: {
    description: "Parse string to a timestamp value",
    signature: "( string $value [, int $position , IntlDateFormatter $fmt ]): int"
  },
  datefmt_set_calendar: {
    description: "Sets the calendar type used by the formatter",
    signature: "( mixed $which , IntlDateFormatter $fmt ): bool"
  },
  datefmt_set_lenient: {
    description: "Set the leniency of the parser",
    signature: "( bool $lenient , IntlDateFormatter $fmt ): bool"
  },
  datefmt_set_pattern: {
    description: "Set the pattern used for the IntlDateFormatter",
    signature: "( string $pattern , IntlDateFormatter $fmt ): bool"
  },
  datefmt_set_timezone_id: {
    description: "Sets the time zone to use",
    signature: "( string $zone , IntlDateFormatter $fmt ): bool"
  },
  datefmt_set_timezone: {
    description: "Sets formatter\u02BCs timezone",
    signature: "( mixed $zone , IntlDateFormatter $fmt ): bool"
  },
  resourcebundle_count: {
    description: "Get number of elements in the bundle",
    signature: "( ResourceBundle $r ): int"
  },
  resourcebundle_create: {
    description: "Create a resource bundle",
    signature: "( string $locale , string $bundlename [, bool $fallback ]): ResourceBundle"
  },
  resourcebundle_get_error_code: {
    description: "Get bundle's last error code",
    signature: "( ResourceBundle $r ): int"
  },
  resourcebundle_get_error_message: {
    description: "Get bundle's last error message",
    signature: "( ResourceBundle $r ): string"
  },
  resourcebundle_get: {
    description: "Get data from the bundle",
    signature: "( string|int $index [, bool $fallback , ResourceBundle $r ]): mixed"
  },
  resourcebundle_locales: {
    description: "Get supported locales",
    signature: "( string $bundlename ): array"
  },
  transliterator_create: {
    description: "Create a transliterator",
    signature: "( string $id [, int $direction ]): Transliterator"
  },
  transliterator_create_from_rules: {
    description: "Create transliterator from rules",
    signature: "( string $rules [, int $direction , string $id ]): Transliterator"
  },
  transliterator_create_inverse: {
    description: "Create an inverse transliterator",
    signature: "(void): Transliterator"
  },
  transliterator_get_error_code: {
    description: "Get last error code",
    signature: "(void): int"
  },
  transliterator_get_error_message: {
    description: "Get last error message",
    signature: "(void): string"
  },
  transliterator_list_ids: {
    description: "Get transliterator IDs",
    signature: "(void): array"
  },
  transliterator_transliterate: {
    description: "Transliterate a string",
    signature: "( string $subject [, int $start [, int $end , mixed $transliterator ]]): string"
  },
  intl_get_error_code: {
    description: "Get the last error code",
    signature: "(void): int"
  },
  intl_get_error_message: {
    description: "Get description of the last error",
    signature: "(void): string"
  },
  grapheme_extract: {
    description: "Function to extract a sequence of default grapheme clusters from a text buffer, which must be encoded in UTF-8",
    signature: "( string $haystack , int $size [, int $extract_type [, int $start = 0 [, int $next ]]]): string"
  },
  grapheme_stripos: {
    description: "Find position (in grapheme units) of first occurrence of a case-insensitive string",
    signature: "( string $haystack , string $needle [, int $offset = 0 ]): int"
  },
  grapheme_stristr: {
    description: "Returns part of haystack string from the first occurrence of case-insensitive needle to the end of haystack",
    signature: "( string $haystack , string $needle [, bool $before_needle ]): string"
  },
  grapheme_strlen: {
    description: "Get string length in grapheme units",
    signature: "( string $input ): int"
  },
  grapheme_strpos: {
    description: "Find position (in grapheme units) of first occurrence of a string",
    signature: "( string $haystack , string $needle [, int $offset = 0 ]): int"
  },
  grapheme_strripos: {
    description: "Find position (in grapheme units) of last occurrence of a case-insensitive string",
    signature: "( string $haystack , string $needle [, int $offset = 0 ]): int"
  },
  grapheme_strrpos: {
    description: "Find position (in grapheme units) of last occurrence of a string",
    signature: "( string $haystack , string $needle [, int $offset = 0 ]): int"
  },
  grapheme_strstr: {
    description: "Returns part of haystack string from the first occurrence of needle to the end of haystack",
    signature: "( string $haystack , string $needle [, bool $before_needle ]): string"
  },
  grapheme_substr: {
    description: "Return part of a string",
    signature: "( string $string , int $start [, int $length ]): string"
  },
  idn_to_ascii: {
    description: "Convert domain name to IDNA ASCII form",
    signature: "( string $domain [, int $options = IDNA_DEFAULT [, int $variant = INTL_IDNA_VARIANT_UTS46 [, array $idna_info ]]]): string"
  },
  idn_to_utf8: {
    description: "Convert domain name from IDNA ASCII to Unicode",
    signature: "( string $domain [, int $options = IDNA_DEFAULT [, int $variant = INTL_IDNA_VARIANT_UTS46 [, array $idna_info ]]]): string"
  },
  intl_error_name: {
    description: "Get symbolic name for a given error code",
    signature: "( int $error_code ): string"
  },
  intl_is_failure: {
    description: "Check whether the given error code indicates failure",
    signature: "( int $error_code ): bool"
  },
  mb_check_encoding: {
    description: "Check if the string is valid for the specified encoding",
    signature: "([ string $var [, string $encoding = mb_internal_encoding() ]]): bool"
  },
  mb_chr: {
    description: "Get a specific character",
    signature: "( int $cp [, string $encoding ]): string"
  },
  mb_convert_case: {
    description: "Perform case folding on a string",
    signature: "( string $str , int $mode [, string $encoding = mb_internal_encoding() ]): string"
  },
  mb_convert_encoding: {
    description: "Convert character encoding",
    signature: "( string $str , string $to_encoding [, mixed $from_encoding = mb_internal_encoding() ]): string"
  },
  mb_convert_kana: {
    description: 'Convert "kana" one from another ("zen-kaku", "han-kaku" and more)',
    signature: '( string $str [, string $option = "KV" [, string $encoding = mb_internal_encoding() ]]): string'
  },
  mb_convert_variables: {
    description: "Convert character code in variable(s)",
    signature: "( string $to_encoding , mixed $from_encoding , mixed $vars [, mixed $... ]): string"
  },
  mb_decode_mimeheader: {
    description: "Decode string in MIME header field",
    signature: "( string $str ): string"
  },
  mb_decode_numericentity: {
    description: "Decode HTML numeric string reference to character",
    signature: "( string $str , array $convmap [, string $encoding = mb_internal_encoding() [, bool $is_hex ]]): string"
  },
  mb_detect_encoding: {
    description: "Detect character encoding",
    signature: "( string $str [, mixed $encoding_list = mb_detect_order() [, bool $strict ]]): string"
  },
  mb_detect_order: {
    description: "Set/Get character encoding detection order",
    signature: "([ mixed $encoding_list = mb_detect_order() ]): mixed"
  },
  mb_encode_mimeheader: {
    description: "Encode string for MIME header",
    signature: `( string $str [, string $charset = determined by mb_language() [, string $transfer_encoding = "B" [, string $linefeed = "\r
" [, int $indent = 0 ]]]]): string`
  },
  mb_encode_numericentity: {
    description: "Encode character to HTML numeric string reference",
    signature: "( string $str , array $convmap [, string $encoding = mb_internal_encoding() [, bool $is_hex ]]): string"
  },
  mb_encoding_aliases: {
    description: "Get aliases of a known encoding type",
    signature: "( string $encoding ): array"
  },
  mb_ereg_match: {
    description: "Regular expression match for multibyte string",
    signature: '( string $pattern , string $string [, string $option = "msr" ]): bool'
  },
  mb_ereg_replace_callback: {
    description: "Perform a regular expression search and replace with multibyte support using a callback",
    signature: '( string $pattern , callable $callback , string $string [, string $option = "msr" ]): string'
  },
  mb_ereg_replace: {
    description: "Replace regular expression with multibyte support",
    signature: '( string $pattern , string $replacement , string $string [, string $option = "msr" ]): string'
  },
  mb_ereg_search_getpos: {
    description: "Returns start point for next regular expression match",
    signature: "(void): int"
  },
  mb_ereg_search_getregs: {
    description: "Retrieve the result from the last multibyte regular expression match",
    signature: "(void): array"
  },
  mb_ereg_search_init: {
    description: "Setup string and regular expression for a multibyte regular expression match",
    signature: '( string $string [, string $pattern [, string $option = "msr" ]]): bool'
  },
  mb_ereg_search_pos: {
    description: "Returns position and length of a matched part of the multibyte regular expression for a predefined multibyte string",
    signature: '([ string $pattern [, string $option = "ms" ]]): array'
  },
  mb_ereg_search_regs: {
    description: "Returns the matched part of a multibyte regular expression",
    signature: '([ string $pattern [, string $option = "ms" ]]): array'
  },
  mb_ereg_search_setpos: {
    description: "Set start point of next regular expression match",
    signature: "( int $position ): bool"
  },
  mb_ereg_search: {
    description: "Multibyte regular expression match for predefined multibyte string",
    signature: '([ string $pattern [, string $option = "ms" ]]): bool'
  },
  mb_ereg: {
    description: "Regular expression match with multibyte support",
    signature: "( string $pattern , string $string [, array $regs ]): int"
  },
  mb_eregi_replace: {
    description: "Replace regular expression with multibyte support ignoring case",
    signature: '( string $pattern , string $replace , string $string [, string $option = "msri" ]): string'
  },
  mb_eregi: {
    description: "Regular expression match ignoring case with multibyte support",
    signature: "( string $pattern , string $string [, array $regs ]): int"
  },
  mb_get_info: {
    description: "Get internal settings of mbstring",
    signature: '([ string $type = "all" ]): mixed'
  },
  mb_http_input: {
    description: "Detect HTTP input character encoding",
    signature: '([ string $type = "" ]): mixed'
  },
  mb_http_output: {
    description: "Set/Get HTTP output character encoding",
    signature: "([ string $encoding = mb_http_output() ]): mixed"
  },
  mb_internal_encoding: {
    description: "Set/Get internal character encoding",
    signature: "([ string $encoding = mb_internal_encoding() ]): mixed"
  },
  mb_language: {
    description: "Set/Get current language",
    signature: "([ string $language = mb_language() ]): mixed"
  },
  mb_list_encodings: {
    description: "Returns an array of all supported encodings",
    signature: "(void): array"
  },
  mb_ord: {
    description: "Get code point of character",
    signature: "( string $str [, string $encoding ]): int"
  },
  mb_output_handler: {
    description: "Callback function converts character encoding in output buffer",
    signature: "( string $contents , int $status ): string"
  },
  mb_parse_str: {
    description: "Parse GET/POST/COOKIE data and set global variable",
    signature: "( string $encoded_string [, array $result ]): array"
  },
  mb_preferred_mime_name: {
    description: "Get MIME charset string",
    signature: "( string $encoding ): string"
  },
  mb_regex_encoding: {
    description: "Set/Get character encoding for multibyte regex",
    signature: "([ string $encoding = mb_regex_encoding() ]): mixed"
  },
  mb_regex_set_options: {
    description: "Set/Get the default options for mbregex functions",
    signature: "([ string $options = mb_regex_set_options() ]): string"
  },
  mb_scrub: {
    description: "Description",
    signature: "( string $str [, string $encoding ]): string"
  },
  mb_send_mail: {
    description: "Send encoded mail",
    signature: "( string $to , string $subject , string $message [, mixed $additional_headers [, string $additional_parameter ]]): bool"
  },
  mb_split: {
    description: "Split multibyte string using regular expression",
    signature: "( string $pattern , string $string [, int $limit = -1 ]): array"
  },
  mb_strcut: {
    description: "Get part of string",
    signature: "( string $str , int $start [, int $length = NULL [, string $encoding = mb_internal_encoding() ]]): string"
  },
  mb_strimwidth: {
    description: "Get truncated string with specified width",
    signature: '( string $str , int $start , int $width [, string $trimmarker = "" [, string $encoding = mb_internal_encoding() ]]): string'
  },
  mb_stripos: {
    description: "Finds position of first occurrence of a string within another, case insensitive",
    signature: "( string $haystack , string $needle [, int $offset = 0 [, string $encoding = mb_internal_encoding() ]]): int"
  },
  mb_stristr: {
    description: "Finds first occurrence of a string within another, case insensitive",
    signature: "( string $haystack , string $needle [, bool $before_needle [, string $encoding = mb_internal_encoding() ]]): string"
  },
  mb_strlen: {
    description: "Get string length",
    signature: "( string $str [, string $encoding = mb_internal_encoding() ]): string"
  },
  mb_strpos: {
    description: "Find position of first occurrence of string in a string",
    signature: "( string $haystack , string $needle [, int $offset = 0 [, string $encoding = mb_internal_encoding() ]]): string"
  },
  mb_strrchr: {
    description: "Finds the last occurrence of a character in a string within another",
    signature: "( string $haystack , string $needle [, bool $part [, string $encoding = mb_internal_encoding() ]]): string"
  },
  mb_strrichr: {
    description: "Finds the last occurrence of a character in a string within another, case insensitive",
    signature: "( string $haystack , string $needle [, bool $part [, string $encoding = mb_internal_encoding() ]]): string"
  },
  mb_strripos: {
    description: "Finds position of last occurrence of a string within another, case insensitive",
    signature: "( string $haystack , string $needle [, int $offset = 0 [, string $encoding = mb_internal_encoding() ]]): int"
  },
  mb_strrpos: {
    description: "Find position of last occurrence of a string in a string",
    signature: "( string $haystack , string $needle [, int $offset = 0 [, string $encoding = mb_internal_encoding() ]]): int"
  },
  mb_strstr: {
    description: "Finds first occurrence of a string within another",
    signature: "( string $haystack , string $needle [, bool $before_needle [, string $encoding = mb_internal_encoding() ]]): string"
  },
  mb_strtolower: {
    description: "Make a string lowercase",
    signature: "( string $str [, string $encoding = mb_internal_encoding() ]): string"
  },
  mb_strtoupper: {
    description: "Make a string uppercase",
    signature: "( string $str [, string $encoding = mb_internal_encoding() ]): string"
  },
  mb_strwidth: {
    description: "Return width of string",
    signature: "( string $str [, string $encoding = mb_internal_encoding() ]): string"
  },
  mb_substitute_character: {
    description: "Set/Get substitution character",
    signature: "([ mixed $substchar = mb_substitute_character() ]): integer"
  },
  mb_substr_count: {
    description: "Count the number of substring occurrences",
    signature: "( string $haystack , string $needle [, string $encoding = mb_internal_encoding() ]): string"
  },
  mb_substr: {
    description: "Get part of string",
    signature: "( string $str , int $start [, int $length = NULL [, string $encoding = mb_internal_encoding() ]]): string"
  },
  exif_imagetype: {
    description: "Determine the type of an image",
    signature: "( string $filename ): int"
  },
  exif_read_data: {
    description: "Reads the EXIF headers from an image file",
    signature: "( mixed $stream [, string $sections [, bool $arrays [, bool $thumbnail ]]]): array"
  },
  exif_tagname: {
    description: "Get the header name for an index",
    signature: "( int $index ): string"
  },
  exif_thumbnail: {
    description: "Retrieve the embedded thumbnail of an image",
    signature: "( mixed $stream [, int $width [, int $height [, int $imagetype ]]]): string"
  },
  read_exif_data: {
    description: "Alias of exif_read_data"
  },
  ezmlm_hash: {
    description: "Calculate the hash value needed by EZMLM",
    signature: "( string $addr ): int"
  },
  mail: {
    description: "Send mail",
    signature: "( string $to , string $subject , string $message [, mixed $additional_headers [, string $additional_parameters ]]): bool"
  },
  bcadd: {
    description: "Add two arbitrary precision numbers",
    signature: "( string $left_operand , string $right_operand [, int $scale = 0 ]): string"
  },
  bccomp: {
    description: "Compare two arbitrary precision numbers",
    signature: "( string $left_operand , string $right_operand [, int $scale = 0 ]): int"
  },
  bcdiv: {
    description: "Divide two arbitrary precision numbers",
    signature: "( string $dividend , string $divisor [, int $scale = 0 ]): string"
  },
  bcmod: {
    description: "Get modulus of an arbitrary precision number",
    signature: "( string $dividend , string $divisor [, int $scale = 0 ]): string"
  },
  bcmul: {
    description: "Multiply two arbitrary precision numbers",
    signature: "( string $left_operand , string $right_operand [, int $scale = 0 ]): string"
  },
  bcpow: {
    description: "Raise an arbitrary precision number to another",
    signature: "( string $base , string $exponent [, int $scale = 0 ]): string"
  },
  bcpowmod: {
    description: "Raise an arbitrary precision number to another, reduced by a specified modulus",
    signature: "( string $base , string $exponent , string $modulus [, int $scale = 0 ]): string"
  },
  bcscale: {
    description: "Set or get default scale parameter for all bc math functions",
    signature: "( int $scale ): int"
  },
  bcsqrt: {
    description: "Get the square root of an arbitrary precision number",
    signature: "( string $operand [, int $scale = 0 ]): string"
  },
  bcsub: {
    description: "Subtract one arbitrary precision number from another",
    signature: "( string $left_operand , string $right_operand [, int $scale = 0 ]): string"
  },
  abs: {
    description: "Absolute value",
    signature: "( mixed $number ): number"
  },
  acos: {
    description: "Arc cosine",
    signature: "( float $arg ): float"
  },
  acosh: {
    description: "Inverse hyperbolic cosine",
    signature: "( float $arg ): float"
  },
  asin: {
    description: "Arc sine",
    signature: "( float $arg ): float"
  },
  asinh: {
    description: "Inverse hyperbolic sine",
    signature: "( float $arg ): float"
  },
  atan2: {
    description: "Arc tangent of two variables",
    signature: "( float $y , float $x ): float"
  },
  atan: {
    description: "Arc tangent",
    signature: "( float $arg ): float"
  },
  atanh: {
    description: "Inverse hyperbolic tangent",
    signature: "( float $arg ): float"
  },
  base_convert: {
    description: "Convert a number between arbitrary bases",
    signature: "( string $number , int $frombase , int $tobase ): string"
  },
  bindec: {
    description: "Binary to decimal",
    signature: "( string $binary_string ): float"
  },
  ceil: {
    description: "Round fractions up",
    signature: "( float $value ): float"
  },
  cos: {
    description: "Cosine",
    signature: "( float $arg ): float"
  },
  cosh: {
    description: "Hyperbolic cosine",
    signature: "( float $arg ): float"
  },
  decbin: {
    description: "Decimal to binary",
    signature: "( int $number ): string"
  },
  dechex: {
    description: "Decimal to hexadecimal",
    signature: "( int $number ): string"
  },
  decoct: {
    description: "Decimal to octal",
    signature: "( int $number ): string"
  },
  deg2rad: {
    description: "Converts the number in degrees to the radian equivalent",
    signature: "( float $number ): float"
  },
  exp: {
    description: "Calculates the exponent of e",
    signature: "( float $arg ): float"
  },
  expm1: {
    description: "Returns exp(number) - 1, computed in a way that is accurate even   when the value of number is close to zero",
    signature: "( float $arg ): float"
  },
  floor: {
    description: "Round fractions down",
    signature: "( float $value ): float"
  },
  fmod: {
    description: "Returns the floating point remainder (modulo) of the division  of the arguments",
    signature: "( float $x , float $y ): float"
  },
  getrandmax: {
    description: "Show largest possible random value",
    signature: "(void): int"
  },
  hexdec: {
    description: "Hexadecimal to decimal",
    signature: "( string $hex_string ): number"
  },
  hypot: {
    description: "Calculate the length of the hypotenuse of a right-angle triangle",
    signature: "( float $x , float $y ): float"
  },
  intdiv: {
    description: "Integer division",
    signature: "( int $dividend , int $divisor ): int"
  },
  is_finite: {
    description: "Finds whether a value is a legal finite number",
    signature: "( float $val ): bool"
  },
  is_infinite: {
    description: "Finds whether a value is infinite",
    signature: "( float $val ): bool"
  },
  is_nan: {
    description: "Finds whether a value is not a number",
    signature: "( float $val ): bool"
  },
  lcg_value: {
    description: "Combined linear congruential generator",
    signature: "(void): float"
  },
  log10: {
    description: "Base-10 logarithm",
    signature: "( float $arg ): float"
  },
  log1p: {
    description: "Returns log(1 + number), computed in a way that is accurate even when   the value of number is close to zero",
    signature: "( float $number ): float"
  },
  log: {
    description: "Natural logarithm",
    signature: "( float $arg [, float $base = M_E ]): float"
  },
  max: {
    description: "Find highest value",
    signature: "( array $values , mixed $value1 [, mixed $... ]): string"
  },
  min: {
    description: "Find lowest value",
    signature: "( array $values , mixed $value1 [, mixed $... ]): string"
  },
  mt_getrandmax: {
    description: "Show largest possible random value",
    signature: "(void): int"
  },
  mt_rand: {
    description: "Generate a random value via the Mersenne Twister Random Number Generator",
    signature: "( int $min , int $max ): int"
  },
  mt_srand: {
    description: "Seeds the Mersenne Twister Random Number Generator",
    signature: "([ int $seed [, int $mode = MT_RAND_MT19937 ]]): void"
  },
  octdec: {
    description: "Octal to decimal",
    signature: "( string $octal_string ): number"
  },
  pi: {
    description: "Get value of pi",
    signature: "(void): float"
  },
  pow: {
    description: "Exponential expression",
    signature: "( number $base , number $exp ): number"
  },
  rad2deg: {
    description: "Converts the radian number to the equivalent number in degrees",
    signature: "( float $number ): float"
  },
  rand: {
    description: "Generate a random integer",
    signature: "( int $min , int $max ): int"
  },
  round: {
    description: "Rounds a float",
    signature: "( float $val [, int $precision = 0 [, int $mode = PHP_ROUND_HALF_UP ]]): float"
  },
  sin: {
    description: "Sine",
    signature: "( float $arg ): float"
  },
  sinh: {
    description: "Hyperbolic sine",
    signature: "( float $arg ): float"
  },
  sqrt: {
    description: "Square root",
    signature: "( float $arg ): float"
  },
  srand: {
    description: "Seed the random number generator",
    signature: "([ int $seed ]): void"
  },
  tan: {
    description: "Tangent",
    signature: "( float $arg ): float"
  },
  tanh: {
    description: "Hyperbolic tangent",
    signature: "( float $arg ): float"
  },
  pcntl_alarm: {
    description: "Set an alarm clock for delivery of a signal",
    signature: "( int $seconds ): int"
  },
  pcntl_async_signals: {
    description: "Enable/disable asynchronous signal handling or return the old setting",
    signature: "([ bool $on ]): bool"
  },
  pcntl_errno: {
    description: "Alias of pcntl_get_last_error"
  },
  pcntl_exec: {
    description: "Executes specified program in current process space",
    signature: "( string $path [, array $args [, array $envs ]]): void"
  },
  pcntl_fork: {
    description: "Forks the currently running process",
    signature: "(void): int"
  },
  pcntl_get_last_error: {
    description: "Retrieve the error number set by the last pcntl function which failed",
    signature: "(void): int"
  },
  pcntl_getpriority: {
    description: "Get the priority of any process",
    signature: "([ int $pid = getmypid() [, int $process_identifier = PRIO_PROCESS ]]): int"
  },
  pcntl_setpriority: {
    description: "Change the priority of any process",
    signature: "( int $priority [, int $pid = getmypid() [, int $process_identifier = PRIO_PROCESS ]]): bool"
  },
  pcntl_signal_dispatch: {
    description: "Calls signal handlers for pending signals",
    signature: "(void): bool"
  },
  pcntl_signal_get_handler: {
    description: "Get the current handler for specified signal",
    signature: "( int $signo ): mixed"
  },
  pcntl_signal: {
    description: "Installs a signal handler",
    signature: "( int $signo , callable|int $handler [, bool $restart_syscalls ]): bool"
  },
  pcntl_sigprocmask: {
    description: "Sets and retrieves blocked signals",
    signature: "( int $how , array $set [, array $oldset ]): bool"
  }