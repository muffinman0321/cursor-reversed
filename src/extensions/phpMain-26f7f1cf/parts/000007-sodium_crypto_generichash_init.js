sodium_crypto_generichash_init: {
    description: "Initialize a hash",
    signature: "([ string $key [, int $length = SODIUM_CRYPTO_GENERICHASH_BYTES ]]): string"
  },
  sodium_crypto_generichash_keygen: {
    description: "Get random bytes for key",
    signature: "(void): string"
  },
  sodium_crypto_generichash_update: {
    description: "Add message to a hash",
    signature: "( string $state , string $msg ): bool"
  },
  sodium_crypto_generichash: {
    description: "Get a hash of the message",
    signature: "( string $msg [, string $key [, int $length = SODIUM_CRYPTO_GENERICHASH_BYTES ]]): string"
  },
  sodium_crypto_kdf_derive_from_key: {
    description: "Derive a subkey",
    signature: "( int $subkey_len , int $subkey_id , string $context , string $key ): string"
  },
  sodium_crypto_kdf_keygen: {
    description: "Get random bytes for key",
    signature: "(void): string"
  },
  sodium_crypto_kx_client_session_keys: {
    description: "Description",
    signature: "( string $client_keypair , string $server_key ): array"
  },
  sodium_crypto_kx_keypair: {
    description: "Creates a new sodium keypair",
    signature: "(void): string"
  },
  sodium_crypto_kx_publickey: {
    description: "Description",
    signature: "( string $key ): string"
  },
  sodium_crypto_kx_secretkey: {
    description: "Description",
    signature: "( string $key ): string"
  },
  sodium_crypto_kx_seed_keypair: {
    description: "Description",
    signature: "( string $string ): string"
  },
  sodium_crypto_kx_server_session_keys: {
    description: "Description",
    signature: "( string $server_keypair , string $client_key ): array"
  },
  sodium_crypto_pwhash_scryptsalsa208sha256_str_verify: {
    description: "Verify that the password is a valid password verification string",
    signature: "( string $hash , string $password ): bool"
  },
  sodium_crypto_pwhash_scryptsalsa208sha256_str: {
    description: "Get an ASCII encoded hash",
    signature: "( string $password , int $opslimit , int $memlimit ): string"
  },
  sodium_crypto_pwhash_scryptsalsa208sha256: {
    description: "Derives a key from a password",
    signature: "( int $length , string $password , string $salt , int $opslimit , int $memlimit ): string"
  },
  sodium_crypto_pwhash_str_needs_rehash: {
    description: "Description",
    signature: "( string $password , int $opslimit , int $memlimit ): bool"
  },
  sodium_crypto_pwhash_str_verify: {
    description: "Verifies that a password matches a hash",
    signature: "( string $hash , string $password ): bool"
  },
  sodium_crypto_pwhash_str: {
    description: "Get an ASCII-encoded hash",
    signature: "( string $password , int $opslimit , int $memlimit ): string"
  },
  sodium_crypto_pwhash: {
    description: "Derive a key from a password",
    signature: "( int $length , string $password , string $salt , int $opslimit , int $memlimit [, int $alg ]): string"
  },
  sodium_crypto_scalarmult_base: {
    description: "Alias of sodium_crypto_box_publickey_from_secretkey"
  },
  sodium_crypto_scalarmult: {
    description: "Compute a shared secret given a user's secret key and another user's public key",
    signature: "( string $n , string $p ): string"
  },
  sodium_crypto_secretbox_keygen: {
    description: "Get random bytes for key",
    signature: "(void): string"
  },
  sodium_crypto_secretbox_open: {
    description: "Verify and decrypt a ciphertext",
    signature: "( string $ciphertext , string $nonce , string $key ): string"
  },
  sodium_crypto_secretbox: {
    description: "Encrypt a message",
    signature: "( string $string , string $nonce , string $key ): string"
  },
  sodium_crypto_secretstream_xchacha20poly1305_init_pull: {
    description: "Description",
    signature: "( string $header , string $key ): string"
  },
  sodium_crypto_secretstream_xchacha20poly1305_init_push: {
    description: "Description",
    signature: "( string $key ): array"
  },
  sodium_crypto_secretstream_xchacha20poly1305_keygen: {
    description: "Description",
    signature: "(void): string"
  },
  sodium_crypto_secretstream_xchacha20poly1305_pull: {
    description: "Description",
    signature: "( string $state , string $c [, string $ad ]): array"
  },
  sodium_crypto_secretstream_xchacha20poly1305_push: {
    description: "Description",
    signature: "( string $state , string $msg [, string $ad [, int $tag ]]): string"
  },
  sodium_crypto_secretstream_xchacha20poly1305_rekey: {
    description: "Description",
    signature: "( string $state ): void"
  },
  sodium_crypto_shorthash_keygen: {
    description: "Get random bytes for key",
    signature: "(void): string"
  },
  sodium_crypto_shorthash: {
    description: "Compute a fixed-size fingerprint for the message",
    signature: "( string $msg , string $key ): string"
  },
  sodium_crypto_sign_detached: {
    description: "Sign the message",
    signature: "( string $msg , string $secretkey ): string"
  },
  sodium_crypto_sign_ed25519_pk_to_curve25519: {
    description: "Convert an Ed25519 public key to a Curve25519 public key",
    signature: "( string $key ): string"
  },
  sodium_crypto_sign_ed25519_sk_to_curve25519: {
    description: "Convert an Ed25519 secret key to a Curve25519 secret key",
    signature: "( string $key ): string"
  },
  sodium_crypto_sign_keypair_from_secretkey_and_publickey: {
    description: "Description",
    signature: "( string $secret_key , string $public_key ): string"
  },
  sodium_crypto_sign_keypair: {
    description: "Randomly generate a secret key and a corresponding public key",
    signature: "(void): string"
  },
  sodium_crypto_sign_open: {
    description: "Check that the signed message has a valid signature",
    signature: "( string $string , string $public_key ): string"
  },
  sodium_crypto_sign_publickey_from_secretkey: {
    description: "Extract the public key from the secret key",
    signature: "( string $key ): string"
  },
  sodium_crypto_sign_publickey: {
    description: "Description",
    signature: "( string $keypair ): string"
  },
  sodium_crypto_sign_secretkey: {
    description: "Description",
    signature: "( string $key ): string"
  },
  sodium_crypto_sign_seed_keypair: {
    description: "Deterministically derive the key pair from a single key",
    signature: "( string $key ): string"
  },
  sodium_crypto_sign_verify_detached: {
    description: "Verify signature for the message",
    signature: "( string $signature , string $msg , string $public_key ): bool"
  },
  sodium_crypto_sign: {
    description: "Sign a message",
    signature: "( string $msg , string $secret_key ): string"
  },
  sodium_crypto_stream_keygen: {
    description: "Get random bytes for key",
    signature: "(void): string"
  },
  sodium_crypto_stream_xor: {
    description: "Encrypt a message",
    signature: "( string $msg , string $nonce , string $key ): string"
  },
  sodium_crypto_stream: {
    description: "Generate a deterministic sequence of bytes from a seed",
    signature: "( int $length , string $nonce , string $key ): string"
  },
  sodium_hex2bin: {
    description: "Decodes a hexadecimally encoded binary string",
    signature: "( string $hex [, string $ignore ]): string"
  },
  sodium_increment: {
    description: "Increment large number",
    signature: "( string $val ): void"
  },
  sodium_memcmp: {
    description: "Test for equality in constant-time",
    signature: "( string $buf1 , string $buf2 ): int"
  },
  sodium_memzero: {
    description: "Overwrite buf with zeros",
    signature: "( string $buf ): void"
  },
  sodium_pad: {
    description: "Add padding data",
    signature: "( string $unpadded , int $length ): string"
  },
  sodium_unpad: {
    description: "Remove padding data",
    signature: "( string $padded , int $length ): string"
  },
  dba_close: {
    description: "Close a DBA database",
    signature: "( resource $handle ): void"
  },
  dba_delete: {
    description: "Delete DBA entry specified by key",
    signature: "( string $key , resource $handle ): bool"
  },
  dba_exists: {
    description: "Check whether key exists",
    signature: "( string $key , resource $handle ): bool"
  },
  dba_fetch: {
    description: "Fetch data specified by key",
    signature: "( string $key , resource $handle , int $skip ): string"
  },
  dba_firstkey: {
    description: "Fetch first key",
    signature: "( resource $handle ): string"
  },
  dba_handlers: {
    description: "List all the handlers available",
    signature: "([ bool $full_info ]): array"
  },
  dba_insert: {
    description: "Insert entry",
    signature: "( string $key , string $value , resource $handle ): bool"
  },
  dba_key_split: {
    description: "Splits a key in string representation into array representation",
    signature: "( mixed $key ): mixed"
  },
  dba_list: {
    description: "List all open database files",
    signature: "(void): array"
  },
  dba_nextkey: {
    description: "Fetch next key",
    signature: "( resource $handle ): string"
  },
  dba_open: {
    description: "Open database",
    signature: "( string $path , string $mode [, string $handler [, mixed $... ]]): resource"
  },
  dba_optimize: {
    description: "Optimize database",
    signature: "( resource $handle ): bool"
  },
  dba_popen: {
    description: "Open database persistently",
    signature: "( string $path , string $mode [, string $handler [, mixed $... ]]): resource"
  },
  dba_replace: {
    description: "Replace or insert entry",
    signature: "( string $key , string $value , resource $handle ): bool"
  },
  dba_sync: {
    description: "Synchronize database",
    signature: "( resource $handle ): bool"
  },
  pdo_drivers: {
    description: "Return an array of available PDO drivers",
    signature: "(void): array"
  },
  cal_days_in_month: {
    description: "Return the number of days in a month for a given year and calendar",
    signature: "( int $calendar , int $month , int $year ): int"
  },
  cal_from_jd: {
    description: "Converts from Julian Day Count to a supported calendar",
    signature: "( int $jd , int $calendar ): array"
  },
  cal_info: {
    description: "Returns information about a particular calendar",
    signature: "([ int $calendar = -1 ]): array"
  },
  cal_to_jd: {
    description: "Converts from a supported calendar to Julian Day Count",
    signature: "( int $calendar , int $month , int $day , int $year ): int"
  },
  easter_date: {
    description: "Get Unix timestamp for midnight on Easter of a given year",
    signature: '([ int $year = date("Y") ]): int'
  },
  easter_days: {
    description: "Get number of days after March 21 on which Easter falls for a given year",
    signature: '([ int $year = date("Y") [, int $method = CAL_EASTER_DEFAULT ]]): int'
  },
  frenchtojd: {
    description: "Converts a date from the French Republican Calendar to a Julian Day Count",
    signature: "( int $month , int $day , int $year ): int"
  },
  gregoriantojd: {
    description: "Converts a Gregorian date to Julian Day Count",
    signature: "( int $month , int $day , int $year ): int"
  },
  jddayofweek: {
    description: "Returns the day of the week",
    signature: "( int $julianday [, int $mode = CAL_DOW_DAYNO ]): mixed"
  },
  jdmonthname: {
    description: "Returns a month name",
    signature: "( int $julianday , int $mode ): string"
  },
  jdtofrench: {
    description: "Converts a Julian Day Count to the French Republican Calendar",
    signature: "( int $juliandaycount ): string"
  },
  jdtogregorian: {
    description: "Converts Julian Day Count to Gregorian date",
    signature: "( int $julianday ): string"
  },
  jdtojewish: {
    description: "Converts a Julian day count to a Jewish calendar date",
    signature: "( int $juliandaycount [, bool $hebrew [, int $fl = 0 ]]): string"
  },
  jdtojulian: {
    description: "Converts a Julian Day Count to a Julian Calendar Date",
    signature: "( int $julianday ): string"
  },
  jdtounix: {
    description: "Convert Julian Day to Unix timestamp",
    signature: "( int $jday ): int"
  },
  jewishtojd: {
    description: "Converts a date in the Jewish Calendar to Julian Day Count",
    signature: "( int $month , int $day , int $year ): int"
  },
  juliantojd: {
    description: "Converts a Julian Calendar date to Julian Day Count",
    signature: "( int $month , int $day , int $year ): int"
  },
  unixtojd: {
    description: "Convert Unix timestamp to Julian Day",
    signature: "([ int $timestamp = time() ]): int"
  },
  date_add: {
    description: "Adds an amount of days, months, years, hours, minutes and seconds to a   DateTime object",
    signature: "( DateTime $object , DateInterval $interval ): DateTime"
  },
  date_create: {
    description: "Returns new DateTime object",
    signature: '([ string $time = "now" [, DateTimeZone $timezone ]]): DateTime'
  },
  date_create_from_format: {
    description: "Parses a time string according to a specified format",
    signature: "( string $format , string $time [, DateTimeZone $timezone ]): DateTime"
  },
  date_get_last_errors: {
    description: "Returns the warnings and errors",
    signature: "(void): array"
  },
  date_modify: {
    description: "Alters the timestamp",
    signature: "( DateTime $object , string $modify ): DateTime"
  },
  date_date_set: {
    description: "Sets the date",
    signature: "( DateTime $object , int $year , int $month , int $day ): DateTime"
  },
  date_isodate_set: {
    description: "Sets the ISO date",
    signature: "( DateTime $object , int $year , int $week [, int $day = 1 ]): DateTime"
  },
  date_time_set: {
    description: "Sets the time",
    signature: "( DateTime $object , int $hour , int $minute [, int $second = 0 [, int $microseconds = 0 ]]): DateTime"
  },
  date_timestamp_set: {
    description: "Sets the date and time based on an Unix timestamp",
    signature: "( DateTime $object , int $unixtimestamp ): DateTime"
  },
  date_timezone_set: {
    description: "Sets the time zone for the DateTime object",
    signature: "( DateTime $object , DateTimeZone $timezone ): object"
  },
  date_sub: {
    description: "Subtracts an amount of days, months, years, hours, minutes and seconds from   a DateTime object",
    signature: "( DateTime $object , DateInterval $interval ): DateTime"
  },
  date_create_immutable: {
    description: "Returns new DateTimeImmutable object",
    signature: '([ string $time = "now" [, DateTimeZone $timezone ]]): DateTimeImmutable'
  },
  date_create_immutable_from_format: {
    description: "Parses a time string according to a specified format",
    signature: "( string $format , string $time [, DateTimeZone $timezone ]): DateTimeImmutable"
  },
  date_diff: {
    description: "Returns the difference between two DateTime objects",
    signature: "( DateTimeInterface $datetime2 [, bool $absolute , DateTimeInterface $datetime1 ]): DateInterval"
  },
  date_format: {
    description: "Returns date formatted according to given format",
    signature: "( DateTimeInterface $object , string $format ): string"
  },
  date_offset_get: {
    description: "Returns the timezone offset",
    signature: "( DateTimeInterface $object ): int"
  },
  date_timestamp_get: {
    description: "Gets the Unix timestamp",
    signature: "( DateTimeInterface $object ): int"
  },
  date_timezone_get: {
    description: "Return time zone relative to given DateTime",
    signature: "( DateTimeInterface $object ): DateTimeZone"
  },
  timezone_open: {
    description: "Creates new DateTimeZone object",
    signature: "( string $timezone ): DateTimeZone"
  },
  timezone_location_get: {
    description: "Returns location information for a timezone",
    signature: "( DateTimeZone $object ): array"
  },
  timezone_name_get: {
    description: "Returns the name of the timezone",
    signature: "( DateTimeZone $object ): string"
  },
  timezone_offset_get: {
    description: "Returns the timezone offset from GMT",
    signature: "( DateTimeInterface $datetime , DateTimeZone $object ): int"
  },
  timezone_transitions_get: {
    description: "Returns all transitions for the timezone",
    signature: "([ int $timestamp_begin [, int $timestamp_end , DateTimeZone $object ]]): array"
  },
  timezone_abbreviations_list: {
    description: "Returns associative array containing dst, offset and the timezone name",
    signature: "(void): array"
  },
  timezone_identifiers_list: {
    description: "Returns a numerically indexed array containing all defined timezone identifiers",
    signature: "([ int $what = DateTimeZone::ALL [, string $country ]]): array"
  },
  checkdate: {
    description: "Validate a Gregorian date",
    signature: "( int $month , int $day , int $year ): bool"
  },
  date_default_timezone_get: {
    description: "Gets the default timezone used by all date/time functions in a script",
    signature: "(void): string"
  },
  date_default_timezone_set: {
    description: "Sets the default timezone used by all date/time functions in a script",
    signature: "( string $timezone_identifier ): bool"
  },
  date_interval_create_from_date_string: {
    description: "Alias of DateInterval::createFromDateString"
  },
  date_interval_format: {
    description: "Alias of DateInterval::format"
  },
  date_parse_from_format: {
    description: "Get info about given date formatted according to the specified format",
    signature: "( string $format , string $date ): array"
  },
  date_parse: {
    description: "Returns associative array with detailed info about given date",
    signature: "( string $date ): array"
  },
  date_sun_info: {
    description: "Returns an array with information about sunset/sunrise and twilight begin/end",
    signature: "( int $time , float $latitude , float $longitude ): array"
  },
  date_sunrise: {
    description: "Returns time of sunrise for a given day and location",
    signature: '( int $timestamp [, int $format = SUNFUNCS_RET_STRING [, float $latitude = ini_get("date.default_latitude") [, float $longitude = ini_get("date.default_longitude") [, float $zenith = ini_get("date.sunrise_zenith") [, float $gmt_offset = 0 ]]]]]): mixed'
  },
  date_sunset: {
    description: "Returns time of sunset for a given day and location",
    signature: '( int $timestamp [, int $format = SUNFUNCS_RET_STRING [, float $latitude = ini_get("date.default_latitude") [, float $longitude = ini_get("date.default_longitude") [, float $zenith = ini_get("date.sunset_zenith") [, float $gmt_offset = 0 ]]]]]): mixed'
  },
  date: {
    description: "Format a local time/date",
    signature: "( string $format [, int $timestamp = time() ]): string"
  },
  getdate: {
    description: "Get date/time information",
    signature: "([ int $timestamp = time() ]): array"
  },
  gettimeofday: {
    description: "Get current time",
    signature: "([ bool $return_float ]): mixed"
  },
  gmdate: {
    description: "Format a GMT/UTC date/time",
    signature: "( string $format [, int $timestamp = time() ]): string"
  },
  gmmktime: {
    description: "Get Unix timestamp for a GMT date",
    signature: '([ int $hour = gmdate("H") [, int $minute = gmdate("i") [, int $second = gmdate("s") [, int $month = gmdate("n") [, int $day = gmdate("j") [, int $year = gmdate("Y") [, int $is_dst = -1 ]]]]]]]): int'
  },
  gmstrftime: {
    description: "Format a GMT/UTC time/date according to locale settings",
    signature: "( string $format [, int $timestamp = time() ]): string"
  },
  idate: {
    description: "Format a local time/date as integer",
    signature: "( string $format [, int $timestamp = time() ]): int"
  },
  localtime: {
    description: "Get the local time",
    signature: "([ int $timestamp = time() [, bool $is_associative ]]): array"
  },
  microtime: {
    description: "Return current Unix timestamp with microseconds",
    signature: "([ bool $get_as_float ]): mixed"
  },
  mktime: {
    description: "Get Unix timestamp for a date",
    signature: '([ int $hour = date("H") [, int $minute = date("i") [, int $second = date("s") [, int $month = date("n") [, int $day = date("j") [, int $year = date("Y") [, int $is_dst = -1 ]]]]]]]): int'
  },
  strftime: {
    description: "Format a local time/date according to locale settings",
    signature: "( string $format [, int $timestamp = time() ]): string"
  },
  strptime: {
    description: "Parse a time/date generated with strftime",
    signature: "( string $date , string $format ): array"
  },
  strtotime: {
    description: "Parse about any English textual datetime description into a Unix timestamp",
    signature: "( string $time [, int $now = time() ]): int"
  },
  time: {
    description: "Return current Unix timestamp",
    signature: "(void): int"
  },
  timezone_name_from_abbr: {
    description: "Returns the timezone name from abbreviation",
    signature: "( string $abbr [, int $gmtOffset = -1 [, int $isdst = -1 ]]): string"
  },
  timezone_version_get: {
    description: "Gets the version of the timezonedb",
    signature: "(void): string"
  },
  chdir: {
    description: "Change directory",
    signature: "( string $directory ): bool"
  },
  chroot: {
    description: "Change the root directory",
    signature: "( string $directory ): bool"
  },
  closedir: {
    description: "Close directory handle",
    signature: "([ resource $dir_handle ]): void"
  },
  dir: {
    description: "Return an instance of the Directory class",
    signature: "( string $directory [, resource $context ]): Directory"
  },
  getcwd: {
    description: "Gets the current working directory",
    signature: "(void): string"
  },
  opendir: {
    description: "Open directory handle",
    signature: "( string $path [, resource $context ]): resource"
  },
  readdir: {
    description: "Read entry from directory handle",
    signature: "([ resource $dir_handle ]): string"
  },
  rewinddir: {
    description: "Rewind directory handle",
    signature: "([ resource $dir_handle ]): void"
  },
  scandir: {
    description: "List files and directories inside the specified path",
    signature: "( string $directory [, int $sorting_order = SCANDIR_SORT_ASCENDING [, resource $context ]]): array"
  },
  finfo_buffer: {
    description: "Return information about a string buffer",
    signature: "( resource $finfo , string $string [, int $options = FILEINFO_NONE [, resource $context ]]): string"
  },
  finfo_close: {
    description: "Close fileinfo resource",
    signature: "( resource $finfo ): bool"
  },
  finfo_file: {
    description: "Return information about a file",
    signature: "( resource $finfo , string $file_name [, int $options = FILEINFO_NONE [, resource $context ]]): string"
  },
  finfo_open: {
    description: "Create a new fileinfo resource",
    signature: "([ int $options = FILEINFO_NONE [, string $magic_file ]]): resource"
  },
  finfo_set_flags: {
    description: "Set libmagic configuration options",
    signature: "( resource $finfo , int $options ): bool"
  },
  mime_content_type: {
    description: "Detect MIME Content-type for a file",
    signature: "( string $filename ): string"
  },
  basename: {
    description: "Returns trailing name component of path",
    signature: "( string $path [, string $suffix ]): string"
  },
  chgrp: {
    description: "Changes file group",
    signature: "( string $filename , mixed $group ): bool"
  },
  chmod: {
    description: "Changes file mode",
    signature: "( string $filename , int $mode ): bool"
  },
  chown: {
    description: "Changes file owner",
    signature: "( string $filename , mixed $user ): bool"
  },
  clearstatcache: {
    description: "Clears file status cache",
    signature: "([ bool $clear_realpath_cache [, string $filename ]]): void"
  },
  copy: {
    description: "Copies file",
    signature: "( string $source , string $dest [, resource $context ]): bool"
  },
  delete: {
    description: "See unlink or unset"
  },
  dirname: {
    description: "Returns a parent directory's path",
    signature: "( string $path [, int $levels = 1 ]): string"
  },
  disk_free_space: {
    description: "Returns available space on filesystem or disk partition",
    signature: "( string $directory ): float"
  },
  disk_total_space: {
    description: "Returns the total size of a filesystem or disk partition",
    signature: "( string $directory ): float"
  },
  diskfreespace: {
    description: "Alias of disk_free_space"
  },
  fclose: {
    description: "Closes an open file pointer",
    signature: "( resource $handle ): bool"
  },
  feof: {
    description: "Tests for end-of-file on a file pointer",
    signature: "( resource $handle ): bool"
  },
  fflush: {
    description: "Flushes the output to a file",
    signature: "( resource $handle ): bool"
  },
  fgetc: {
    description: "Gets character from file pointer",
    signature: "( resource $handle ): string"
  },
  fgetcsv: {
    description: "Gets line from file pointer and parse for CSV fields",
    signature: `( resource $handle [, int $length = 0 [, string $delimiter = "," [, string $enclosure = '"' [, string $escape = "\\" ]]]]): array`
  },
  fgets: {
    description: "Gets line from file pointer",
    signature: "( resource $handle [, int $length ]): string"
  },
  fgetss: {
    description: "Gets line from file pointer and strip HTML tags",
    signature: "( resource $handle [, int $length [, string $allowable_tags ]]): string"
  },
  file_exists: {
    description: "Checks whether a file or directory exists",
    signature: "( string $filename ): bool"
  },
  file_get_contents: {
    description: "Reads entire file into a string",
    signature: "( string $filename [, bool $use_include_path [, resource $context [, int $offset = 0 [, int $maxlen ]]]]): string"
  },
  file_put_contents: {
    description: "Write data to a file",
    signature: "( string $filename , mixed $data [, int $flags = 0 [, resource $context ]]): int"
  },
  file: {
    description: "Reads entire file into an array",
    signature: "( string $filename [, int $flags = 0 [, resource $context ]]): array"
  },
  fileatime: {
    description: "Gets last access time of file",
    signature: "( string $filename ): int"
  },
  filectime: {
    description: "Gets inode change time of file",
    signature: "( string $filename ): int"
  },
  filegroup: {
    description: "Gets file group",
    signature: "( string $filename ): int"
  },
  fileinode: {
    description: "Gets file inode",
    signature: "( string $filename ): int"
  },
  filemtime: {
    description: "Gets file modification time",
    signature: "( string $filename ): int"
  },
  fileowner: {
    description: "Gets file owner",
    signature: "( string $filename ): int"
  },
  fileperms: {
    description: "Gets file permissions",
    signature: "( string $filename ): int"
  },
  filesize: {
    description: "Gets file size",
    signature: "( string $filename ): int"
  },
  filetype: {
    description: "Gets file type",
    signature: "( string $filename ): string"
  },
  flock: {
    description: "Portable advisory file locking",
    signature: "( resource $handle , int $operation [, int $wouldblock ]): bool"
  },
  fnmatch: {
    description: "Match filename against a pattern",
    signature: "( string $pattern , string $string [, int $flags = 0 ]): bool"
  },
  fopen: {
    description: "Opens file or URL",
    signature: "( string $filename , string $mode [, bool $use_include_path [, resource $context ]]): resource"
  },
  fpassthru: {
    description: "Output all remaining data on a file pointer",
    signature: "( resource $handle ): int"
  },
  fputcsv: {
    description: "Format line as CSV and write to file pointer",
    signature: `( resource $handle , array $fields [, string $delimiter = "," [, string $enclosure = '"' [, string $escape_char = "\\" ]]]): int`
  },
  fputs: {
    description: "Alias of fwrite"
  },
  fread: {
    description: "Binary-safe file read",
    signature: "( resource $handle , int $length ): string"
  },
  fscanf: {
    description: "Parses input from a file according to a format",
    signature: "( resource $handle , string $format [, mixed $... ]): mixed"
  },
  fseek: {
    description: "Seeks on a file pointer",
    signature: "( resource $handle , int $offset [, int $whence = SEEK_SET ]): int"
  },
  fstat: {
    description: "Gets information about a file using an open file pointer",
    signature: "( resource $handle ): array"
  },
  ftell: {
    description: "Returns the current position of the file read/write pointer",
    signature: "( resource $handle ): int"
  },
  ftruncate: {
    description: "Truncates a file to a given length",
    signature: "( resource $handle , int $size ): bool"
  },
  fwrite: {
    description: "Binary-safe file write",
    signature: "( resource $handle , string $string [, int $length ]): int"
  },
  glob: {
    description: "Find pathnames matching a pattern",
    signature: "( string $pattern [, int $flags = 0 ]): array"
  },
  is_dir: {
    description: "Tells whether the filename is a directory",
    signature: "( string $filename ): bool"
  },
  is_executable: {
    description: "Tells whether the filename is executable",
    signature: "( string $filename ): bool"
  },
  is_file: {
    description: "Tells whether the filename is a regular file",
    signature: "( string $filename ): bool"
  },
  is_link: {
    description: "Tells whether the filename is a symbolic link",
    signature: "( string $filename ): bool"
  },
  is_readable: {
    description: "Tells whether a file exists and is readable",
    signature: "( string $filename ): bool"
  },
  is_uploaded_file: {
    description: "Tells whether the file was uploaded via HTTP POST",
    signature: "( string $filename ): bool"
  },
  is_writable: {
    description: "Tells whether the filename is writable",
    signature: "( string $filename ): bool"
  },
  is_writeable: {
    description: "Alias of is_writable"
  },
  lchgrp: {
    description: "Changes group ownership of symlink",
    signature: "( string $filename , mixed $group ): bool"
  },
  lchown: {
    description: "Changes user ownership of symlink",
    signature: "( string $filename , mixed $user ): bool"
  },
  link: {
    description: "Create a hard link",
    signature: "( string $target , string $link ): bool"
  },
  linkinfo: {
    description: "Gets information about a link",
    signature: "( string $path ): int"
  },
  lstat: {
    description: "Gives information about a file or symbolic link",
    signature: "( string $filename ): array"
  },
  mkdir: {
    description: "Makes directory",
    signature: "( string $pathname [, int $mode = 0777 [, bool $recursive [, resource $context ]]]): bool"
  },
  move_uploaded_file: {
    description: "Moves an uploaded file to a new location",
    signature: "( string $filename , string $destination ): bool"
  },
  parse_ini_file: {
    description: "Parse a configuration file",
    signature: "( string $filename [, bool $process_sections [, int $scanner_mode = INI_SCANNER_NORMAL ]]): array"
  },
  parse_ini_string: {
    description: "Parse a configuration string",
    signature: "( string $ini [, bool $process_sections [, int $scanner_mode = INI_SCANNER_NORMAL ]]): array"
  },
  pathinfo: {
    description: "Returns information about a file path",
    signature: "( string $path [, int $options = PATHINFO_DIRNAME | PATHINFO_BASENAME | PATHINFO_EXTENSION | PATHINFO_FILENAME ]): mixed"
  },
  pclose: {
    description: "Closes process file pointer",
    signature: "( resource $handle ): int"
  },
  popen: {
    description: "Opens process file pointer",
    signature: "( string $command , string $mode ): resource"
  },
  readfile: {
    description: "Outputs a file",
    signature: "( string $filename [, bool $use_include_path [, resource $context ]]): int"
  },
  readlink: {
    description: "Returns the target of a symbolic link",
    signature: "( string $path ): string"
  },
  realpath_cache_get: {
    description: "Get realpath cache entries",
    signature: "(void): array"
  },
  realpath_cache_size: {
    description: "Get realpath cache size",
    signature: "(void): int"
  },
  realpath: {
    description: "Returns canonicalized absolute pathname",
    signature: "( string $path ): string"
  },
  rename: {
    description: "Renames a file or directory",
    signature: "( string $oldname , string $newname [, resource $context ]): bool"
  },
  rewind: {
    description: "Rewind the position of a file pointer",
    signature: "( resource $handle ): bool"
  },
  rmdir: {
    description: "Removes directory",
    signature: "( string $dirname [, resource $context ]): bool"
  },
  set_file_buffer: {
    description: "Alias of stream_set_write_buffer"
  },
  stat: {
    description: "Gives information about a file",
    signature: "( string $filename ): array"
  },
  symlink: {
    description: "Creates a symbolic link",
    signature: "( string $target , string $link ): bool"
  },
  tempnam: {
    description: "Create file with unique file name",
    signature: "( string $dir , string $prefix ): string"
  },
  tmpfile: {
    description: "Creates a temporary file",
    signature: "(void): resource"
  },
  touch: {
    description: "Sets access and modification time of file",
    signature: "( string $filename [, int $time = time() [, int $atime ]]): bool"
  },
  umask: {
    description: "Changes the current umask",
    signature: "([ int $mask ]): int"
  },
  unlink: {
    description: "Deletes a file",
    signature: "( string $filename [, resource $context ]): bool"
  },
  iconv_get_encoding: {
    description: "Retrieve internal configuration variables of iconv extension",
    signature: '([ string $type = "all" ]): mixed'
  },
  iconv_mime_decode_headers: {
    description: "Decodes multiple MIME header fields at once",
    signature: '( string $encoded_headers [, int $mode = 0 [, string $charset = ini_get("iconv.internal_encoding") ]]): array'
  },
  iconv_mime_decode: {
    description: "Decodes a MIME header field",
    signature: '( string $encoded_header [, int $mode = 0 [, string $charset = ini_get("iconv.internal_encoding") ]]): string'
  },
  iconv_mime_encode: {
    description: "Composes a MIME header field",
    signature: "( string $field_name , string $field_value [, array $preferences ]): string"
  },
  iconv_set_encoding: {
    description: "Set current setting for character encoding conversion",
    signature: "( string $type , string $charset ): bool"
  },
  iconv_strlen: {
    description: "Returns the character count of string",
    signature: '( string $str [, string $charset = ini_get("iconv.internal_encoding") ]): int'
  },
  iconv_strpos: {
    description: "Finds position of first occurrence of a needle within a haystack",
    signature: '( string $haystack , string $needle [, int $offset = 0 [, string $charset = ini_get("iconv.internal_encoding") ]]): int'
  },
  iconv_strrpos: {
    description: "Finds the last occurrence of a needle within a haystack",
    signature: '( string $haystack , string $needle [, string $charset = ini_get("iconv.internal_encoding") ]): int'
  },
  iconv_substr: {
    description: "Cut out part of a string",
    signature: '( string $str , int $offset [, int $length = iconv_strlen($str, $charset) [, string $charset = ini_get("iconv.internal_encoding") ]]): string'
  },
  iconv: {
    description: "Convert string to requested character encoding",
    signature: "( string $in_charset , string $out_charset , string $str ): string"
  },
  ob_iconv_handler: {
    description: "Convert character encoding as output buffer handler",
    signature: "( string $contents , int $status ): string"
  },
  collator_asort: {
    description: "Sort array maintaining index association",
    signature: "( array $arr [, int $sort_flag , Collator $coll ]): bool"
  },
  collator_compare: {
    description: "Compare two Unicode strings",
    signature: "( string $str1 , string $str2 , Collator $coll ): int"
  },
  collator_create: {
    description: "Create a collator",
    signature: "( string $locale ): Collator"
  },
  collator_get_attribute: {
    description: "Get collation attribute value",
    signature: "( int $attr , Collator $coll ): int"
  },
  collator_get_error_code: {
    description: "Get collator's last error code",
    signature: "( Collator $coll ): int"
  },
  collator_get_error_message: {
    description: "Get text for collator's last error code",
    signature: "( Collator $coll ): string"
  },
  collator_get_locale: {
    description: "Get the locale name of the collator",
    signature: "( int $type , Collator $coll ): string"
  },
  collator_get_sort_key: {
    description: "Get sorting key for a string",
    signature: "( string $str , Collator $coll ): string"
  }