ftp_rawlist: {
    description: "Returns a detailed list of files in the given directory",
    signature: "( resource $ftp_stream , string $directory [, bool $recursive ]): array"
  },
  ftp_rename: {
    description: "Renames a file or a directory on the FTP server",
    signature: "( resource $ftp_stream , string $oldname , string $newname ): bool"
  },
  ftp_rmdir: {
    description: "Removes a directory",
    signature: "( resource $ftp_stream , string $directory ): bool"
  },
  ftp_set_option: {
    description: "Set miscellaneous runtime FTP options",
    signature: "( resource $ftp_stream , int $option , mixed $value ): bool"
  },
  ftp_site: {
    description: "Sends a SITE command to the server",
    signature: "( resource $ftp_stream , string $command ): bool"
  },
  ftp_size: {
    description: "Returns the size of the given file",
    signature: "( resource $ftp_stream , string $remote_file ): int"
  },
  ftp_ssl_connect: {
    description: "Opens a Secure SSL-FTP connection",
    signature: "( string $host [, int $port = 21 [, int $timeout = 90 ]]): resource"
  },
  ftp_systype: {
    description: "Returns the system type identifier of the remote FTP server",
    signature: "( resource $ftp_stream ): string"
  },
  checkdnsrr: {
    description: "Check DNS records corresponding to a given Internet host name or IP address",
    signature: '( string $host [, string $type = "MX" ]): bool'
  },
  closelog: {
    description: "Close connection to system logger",
    signature: "(void): bool"
  },
  define_syslog_variables: {
    description: "Initializes all syslog related variables",
    signature: "(void): void"
  },
  dns_check_record: {
    description: "Alias of checkdnsrr"
  },
  dns_get_mx: {
    description: "Alias of getmxrr"
  },
  dns_get_record: {
    description: "Fetch DNS Resource Records associated with a hostname",
    signature: "( string $hostname [, int $type = DNS_ANY [, array $authns [, array $addtl [, bool $raw ]]]]): array"
  },
  fsockopen: {
    description: "Open Internet or Unix domain socket connection",
    signature: '( string $hostname [, int $port = -1 [, int $errno [, string $errstr [, float $timeout = ini_get("default_socket_timeout") ]]]]): resource'
  },
  gethostbyaddr: {
    description: "Get the Internet host name corresponding to a given IP address",
    signature: "( string $ip_address ): string"
  },
  gethostbyname: {
    description: "Get the IPv4 address corresponding to a given Internet host name",
    signature: "( string $hostname ): string"
  },
  gethostbynamel: {
    description: "Get a list of IPv4 addresses corresponding to a given Internet host   name",
    signature: "( string $hostname ): array"
  },
  gethostname: {
    description: "Gets the host name",
    signature: "(void): string"
  },
  getmxrr: {
    description: "Get MX records corresponding to a given Internet host name",
    signature: "( string $hostname , array $mxhosts [, array $weight ]): bool"
  },
  getprotobyname: {
    description: "Get protocol number associated with protocol name",
    signature: "( string $name ): int"
  },
  getprotobynumber: {
    description: "Get protocol name associated with protocol number",
    signature: "( int $number ): string"
  },
  getservbyname: {
    description: "Get port number associated with an Internet service and protocol",
    signature: "( string $service , string $protocol ): int"
  },
  getservbyport: {
    description: "Get Internet service which corresponds to port and protocol",
    signature: "( int $port , string $protocol ): string"
  },
  header_register_callback: {
    description: "Call a header function",
    signature: "( callable $callback ): bool"
  },
  header_remove: {
    description: "Remove previously set headers",
    signature: "([ string $name ]): void"
  },
  header: {
    description: "Send a raw HTTP header",
    signature: "( string $header [, bool $replace [, int $http_response_code ]]): void"
  },
  headers_list: {
    description: "Returns a list of response headers sent (or ready to send)",
    signature: "(void): array"
  },
  headers_sent: {
    description: "Checks if or where headers have been sent",
    signature: "([ string $file [, int $line ]]): bool"
  },
  http_response_code: {
    description: "Get or Set the HTTP response code",
    signature: "([ int $response_code ]): mixed"
  },
  inet_ntop: {
    description: "Converts a packed internet address to a human readable representation",
    signature: "( string $in_addr ): string"
  },
  inet_pton: {
    description: "Converts a human readable IP address to its packed in_addr representation",
    signature: "( string $address ): string"
  },
  ip2long: {
    description: "Converts a string containing an (IPv4) Internet Protocol dotted address into a long integer",
    signature: "( string $ip_address ): int"
  },
  long2ip: {
    description: "Converts an long integer address into a string in (IPv4) Internet standard dotted format",
    signature: "( int $proper_address ): string"
  },
  openlog: {
    description: "Open connection to system logger",
    signature: "( string $ident , int $option , int $facility ): bool"
  },
  pfsockopen: {
    description: "Open persistent Internet or Unix domain socket connection",
    signature: '( string $hostname [, int $port = -1 [, int $errno [, string $errstr [, float $timeout = ini_get("default_socket_timeout") ]]]]): resource'
  },
  setcookie: {
    description: "Send a cookie",
    signature: '( string $name [, string $value = "" [, int $expires = 0 [, string $path = "" [, string $domain = "" [, bool $secure [, bool $httponly [, array $options = [] ]]]]]]]): bool'
  },
  setrawcookie: {
    description: "Send a cookie without urlencoding the cookie value",
    signature: "( string $name [, string $value [, int $expires = 0 [, string $path [, string $domain [, bool $secure [, bool $httponly [, array $options = [] ]]]]]]]): bool"
  },
  socket_get_status: {
    description: "Alias of stream_get_meta_data"
  },
  socket_set_blocking: {
    description: "Alias of stream_set_blocking"
  },
  socket_set_timeout: {
    description: "Alias of stream_set_timeout"
  },
  syslog: {
    description: "Generate a system log message",
    signature: "( int $priority , string $message ): bool"
  },
  socket_accept: {
    description: "Accepts a connection on a socket",
    signature: "( resource $socket ): resource"
  },
  socket_addrinfo_bind: {
    description: "Create and bind to a socket from a given addrinfo",
    signature: "( resource $addr ): resource"
  },
  socket_addrinfo_connect: {
    description: "Create and connect to a socket from a given addrinfo",
    signature: "( resource $addr ): resource"
  },
  socket_addrinfo_explain: {
    description: "Get information about addrinfo",
    signature: "( resource $addr ): array"
  },
  socket_addrinfo_lookup: {
    description: "Get array with contents of getaddrinfo about the given hostname",
    signature: "( string $host [, string $service [, array $hints ]]): array"
  },
  socket_bind: {
    description: "Binds a name to a socket",
    signature: "( resource $socket , string $address [, int $port = 0 ]): bool"
  },
  socket_clear_error: {
    description: "Clears the error on the socket or the last error code",
    signature: "([ resource $socket ]): void"
  },
  socket_close: {
    description: "Closes a socket resource",
    signature: "( resource $socket ): void"
  },
  socket_cmsg_space: {
    description: "Calculate message buffer size",
    signature: "( int $level , int $type [, int $n = 0 ]): int"
  },
  socket_connect: {
    description: "Initiates a connection on a socket",
    signature: "( resource $socket , string $address [, int $port = 0 ]): bool"
  },
  socket_create_listen: {
    description: "Opens a socket on port to accept connections",
    signature: "( int $port [, int $backlog = 128 ]): resource"
  },
  socket_create_pair: {
    description: "Creates a pair of indistinguishable sockets and stores them in an array",
    signature: "( int $domain , int $type , int $protocol , array $fd ): bool"
  },
  socket_create: {
    description: "Create a socket (endpoint for communication)",
    signature: "( int $domain , int $type , int $protocol ): resource"
  },
  socket_export_stream: {
    description: "Export a socket extension resource into a stream that encapsulates a socket",
    signature: "( resource $socket ): resource"
  },
  socket_get_option: {
    description: "Gets socket options for the socket",
    signature: "( resource $socket , int $level , int $optname ): mixed"
  },
  socket_getopt: {
    description: "Alias of socket_get_option"
  },
  socket_getpeername: {
    description: "Queries the remote side of the given socket which may either result in host/port or in a Unix filesystem path, dependent on its type",
    signature: "( resource $socket , string $address [, int $port ]): bool"
  },
  socket_getsockname: {
    description: "Queries the local side of the given socket which may either result in host/port or in a Unix filesystem path, dependent on its type",
    signature: "( resource $socket , string $addr [, int $port ]): bool"
  },
  socket_import_stream: {
    description: "Import a stream",
    signature: "( resource $stream ): resource"
  },
  socket_last_error: {
    description: "Returns the last error on the socket",
    signature: "([ resource $socket ]): int"
  },
  socket_listen: {
    description: "Listens for a connection on a socket",
    signature: "( resource $socket [, int $backlog = 0 ]): bool"
  },
  socket_read: {
    description: "Reads a maximum of length bytes from a socket",
    signature: "( resource $socket , int $length [, int $type = PHP_BINARY_READ ]): string"
  },
  socket_recv: {
    description: "Receives data from a connected socket",
    signature: "( resource $socket , string $buf , int $len , int $flags ): int"
  },
  socket_recvfrom: {
    description: "Receives data from a socket whether or not it is connection-oriented",
    signature: "( resource $socket , string $buf , int $len , int $flags , string $name [, int $port ]): int"
  },
  socket_recvmsg: {
    description: "Read a message",
    signature: "( resource $socket , array $message [, int $flags = 0 ]): int"
  },
  socket_select: {
    description: "Runs the select() system call on the given arrays of sockets with a specified timeout",
    signature: "( array $read , array $write , array $except , int $tv_sec [, int $tv_usec = 0 ]): int"
  },
  socket_send: {
    description: "Sends data to a connected socket",
    signature: "( resource $socket , string $buf , int $len , int $flags ): int"
  },
  socket_sendmsg: {
    description: "Send a message",
    signature: "( resource $socket , array $message [, int $flags = 0 ]): int"
  },
  socket_sendto: {
    description: "Sends a message to a socket, whether it is connected or not",
    signature: "( resource $socket , string $buf , int $len , int $flags , string $addr [, int $port = 0 ]): int"
  },
  socket_set_block: {
    description: "Sets blocking mode on a socket resource",
    signature: "( resource $socket ): bool"
  },
  socket_set_nonblock: {
    description: "Sets nonblocking mode for file descriptor fd",
    signature: "( resource $socket ): bool"
  },
  socket_set_option: {
    description: "Sets socket options for the socket",
    signature: "( resource $socket , int $level , int $optname , mixed $optval ): bool"
  },
  socket_setopt: {
    description: "Alias of socket_set_option"
  },
  socket_shutdown: {
    description: "Shuts down a socket for receiving, sending, or both",
    signature: "( resource $socket [, int $how = 2 ]): bool"
  },
  socket_strerror: {
    description: "Return a string describing a socket error",
    signature: "( int $errno ): string"
  },
  socket_write: {
    description: "Write to a socket",
    signature: "( resource $socket , string $buffer [, int $length = 0 ]): int"
  },
  apache_child_terminate: {
    description: "Terminate apache process after this request",
    signature: "(void): bool"
  },
  apache_get_modules: {
    description: "Get a list of loaded Apache modules",
    signature: "(void): array"
  },
  apache_get_version: {
    description: "Fetch Apache version",
    signature: "(void): string"
  },
  apache_getenv: {
    description: "Get an Apache subprocess_env variable",
    signature: "( string $variable [, bool $walk_to_top ]): string"
  },
  apache_lookup_uri: {
    description: "Perform a partial request for the specified URI and return all info about it",
    signature: "( string $filename ): object"
  },
  apache_note: {
    description: "Get and set apache request notes",
    signature: '( string $note_name [, string $note_value = "" ]): string'
  },
  apache_request_headers: {
    description: "Fetch all HTTP request headers",
    signature: "(void): array"
  },
  apache_reset_timeout: {
    description: "Reset the Apache write timer",
    signature: "(void): bool"
  },
  apache_response_headers: {
    description: "Fetch all HTTP response headers",
    signature: "(void): array"
  },
  apache_setenv: {
    description: "Set an Apache subprocess_env variable",
    signature: "( string $variable , string $value [, bool $walk_to_top ]): bool"
  },
  getallheaders: {
    description: "Fetch all HTTP request headers",
    signature: "(void): array"
  },
  virtual: {
    description: "Perform an Apache sub-request",
    signature: "( string $filename ): bool"
  },
  nsapi_request_headers: {
    description: "Fetch all HTTP request headers",
    signature: "(void): array"
  },
  nsapi_response_headers: {
    description: "Fetch all HTTP response headers",
    signature: "(void): array"
  },
  nsapi_virtual: {
    description: "Perform an NSAPI sub-request",
    signature: "( string $uri ): bool"
  },
  session_abort: {
    description: "Discard session array changes and finish session",
    signature: "(void): bool"
  },
  session_cache_expire: {
    description: "Return current cache expire",
    signature: "([ string $new_cache_expire ]): int"
  },
  session_cache_limiter: {
    description: "Get and/or set the current cache limiter",
    signature: "([ string $cache_limiter ]): string"
  },
  session_commit: {
    description: "Alias of session_write_close"
  },
  session_create_id: {
    description: "Create new session id",
    signature: "([ string $prefix ]): string"
  },
  session_decode: {
    description: "Decodes session data from a session encoded string",
    signature: "( string $data ): bool"
  },
  session_destroy: {
    description: "Destroys all data registered to a session",
    signature: "(void): bool"
  },
  session_encode: {
    description: "Encodes the current session data as a session encoded string",
    signature: "(void): string"
  },
  session_gc: {
    description: "Perform session data garbage collection",
    signature: "(void): int"
  },
  session_get_cookie_params: {
    description: "Get the session cookie parameters",
    signature: "(void): array"
  },
  session_id: {
    description: "Get and/or set the current session id",
    signature: "([ string $id ]): string"
  },
  session_is_registered: {
    description: "Find out whether a global variable is registered in a session",
    signature: "( string $name ): bool"
  },
  session_module_name: {
    description: "Get and/or set the current session module",
    signature: "([ string $module ]): string"
  },
  session_name: {
    description: "Get and/or set the current session name",
    signature: "([ string $name ]): string"
  },
  session_regenerate_id: {
    description: "Update the current session id with a newly generated one",
    signature: "([ bool $delete_old_session ]): bool"
  },
  session_register_shutdown: {
    description: "Session shutdown function",
    signature: "(void): void"
  },
  session_register: {
    description: "Register one or more global variables with the current session",
    signature: "( mixed $name [, mixed $... ]): bool"
  },
  session_reset: {
    description: "Re-initialize session array with original values",
    signature: "(void): bool"
  },
  session_save_path: {
    description: "Get and/or set the current session save path",
    signature: "([ string $path ]): string"
  },
  session_set_cookie_params: {
    description: "Set the session cookie parameters",
    signature: "( int $lifetime [, string $path [, string $domain [, bool $secure [, bool $httponly , array $options ]]]]): bool"
  },
  session_set_save_handler: {
    description: "Sets user-level session storage functions",
    signature: "( callable $open , callable $close , callable $read , callable $write , callable $destroy , callable $gc [, callable $create_sid [, callable $validate_sid [, callable $update_timestamp , object $sessionhandler [, bool $register_shutdown ]]]]): bool"
  },
  session_start: {
    description: "Start new or resume existing session",
    signature: "([ array $options = array() ]): bool"
  },
  session_status: {
    description: "Returns the current session status",
    signature: "(void): int"
  },
  session_unregister: {
    description: "Unregister a global variable from the current session",
    signature: "( string $name ): bool"
  },
  session_unset: {
    description: "Free all session variables",
    signature: "(void): bool"
  },
  session_write_close: {
    description: "Write session data and end session",
    signature: "(void): bool"
  },
  preg_filter: {
    description: "Perform a regular expression search and replace",
    signature: "( mixed $pattern , mixed $replacement , mixed $subject [, int $limit = -1 [, int $count ]]): mixed"
  },
  preg_grep: {
    description: "Return array entries that match the pattern",
    signature: "( string $pattern , array $input [, int $flags = 0 ]): array"
  },
  preg_last_error: {
    description: "Returns the error code of the last PCRE regex execution",
    signature: "(void): int"
  },
  preg_match_all: {
    description: "Perform a global regular expression match",
    signature: "( string $pattern , string $subject [, array $matches [, int $flags [, int $offset = 0 ]]]): int"
  },
  preg_match: {
    description: "Perform a regular expression match",
    signature: "( string $pattern , string $subject [, array $matches [, int $flags = 0 [, int $offset = 0 ]]]): int"
  },
  preg_quote: {
    description: "Quote regular expression characters",
    signature: "( string $str [, string $delimiter ]): string"
  },
  preg_replace_callback_array: {
    description: "Perform a regular expression search and replace using callbacks",
    signature: "( array $patterns_and_callbacks , mixed $subject [, int $limit = -1 [, int $count ]]): mixed"
  },
  preg_replace_callback: {
    description: "Perform a regular expression search and replace using a callback",
    signature: "( mixed $pattern , callable $callback , mixed $subject [, int $limit = -1 [, int $count ]]): mixed"
  },
  preg_replace: {
    description: "Perform a regular expression search and replace",
    signature: "( mixed $pattern , mixed $replacement , mixed $subject [, int $limit = -1 [, int $count ]]): mixed"
  },
  preg_split: {
    description: "Split string by a regular expression",
    signature: "( string $pattern , string $subject [, int $limit = -1 [, int $flags = 0 ]]): array"
  },
  addcslashes: {
    description: "Quote string with slashes in a C style",
    signature: "( string $str , string $charlist ): string"
  },
  addslashes: {
    description: "Quote string with slashes",
    signature: "( string $str ): string"
  },
  bin2hex: {
    description: "Convert binary data into hexadecimal representation",
    signature: "( string $str ): string"
  },
  chop: {
    description: "Alias of rtrim"
  },
  chr: {
    description: "Generate a single-byte string from a number",
    signature: "( int $bytevalue ): string"
  },
  chunk_split: {
    description: "Split a string into smaller chunks",
    signature: `( string $body [, int $chunklen = 76 [, string $end = "\r
" ]]): string`
  },
  convert_cyr_string: {
    description: "Convert from one Cyrillic character set to another",
    signature: "( string $str , string $from , string $to ): string"
  },
  convert_uudecode: {
    description: "Decode a uuencoded string",
    signature: "( string $data ): string"
  },
  convert_uuencode: {
    description: "Uuencode a string",
    signature: "( string $data ): string"
  },
  count_chars: {
    description: "Return information about characters used in a string",
    signature: "( string $string [, int $mode = 0 ]): mixed"
  },
  crc32: {
    description: "Calculates the crc32 polynomial of a string",
    signature: "( string $str ): int"
  },
  crypt: {
    description: "One-way string hashing",
    signature: "( string $str [, string $salt ]): string"
  },
  echo: {
    description: "Output one or more strings",
    signature: "( string $arg1 [, string $... ]): void"
  },
  explode: {
    description: "Split a string by a string",
    signature: "( string $delimiter , string $string [, int $limit = PHP_INT_MAX ]): array"
  },
  fprintf: {
    description: "Write a formatted string to a stream",
    signature: "( resource $handle , string $format [, mixed $... ]): int"
  },
  get_html_translation_table: {
    description: "Returns the translation table used by htmlspecialchars and htmlentities",
    signature: '([ int $table = HTML_SPECIALCHARS [, int $flags = ENT_COMPAT | ENT_HTML401 [, string $encoding = "UTF-8" ]]]): array'
  },
  hebrev: {
    description: "Convert logical Hebrew text to visual text",
    signature: "( string $hebrew_text [, int $max_chars_per_line = 0 ]): string"
  },
  hebrevc: {
    description: "Convert logical Hebrew text to visual text with newline conversion",
    signature: "( string $hebrew_text [, int $max_chars_per_line = 0 ]): string"
  },
  hex2bin: {
    description: "Decodes a hexadecimally encoded binary string",
    signature: "( string $data ): string"
  },
  html_entity_decode: {
    description: "Convert HTML entities to their corresponding characters",
    signature: '( string $string [, int $flags = ENT_COMPAT | ENT_HTML401 [, string $encoding = ini_get("default_charset") ]]): string'
  },
  htmlentities: {
    description: "Convert all applicable characters to HTML entities",
    signature: '( string $string [, int $flags = ENT_COMPAT | ENT_HTML401 [, string $encoding = ini_get("default_charset") [, bool $double_encode ]]]): string'
  },
  htmlspecialchars_decode: {
    description: "Convert special HTML entities back to characters",
    signature: "( string $string [, int $flags = ENT_COMPAT | ENT_HTML401 ]): string"
  },
  htmlspecialchars: {
    description: "Convert special characters to HTML entities",
    signature: '( string $string [, int $flags = ENT_COMPAT | ENT_HTML401 [, string $encoding = ini_get("default_charset") [, bool $double_encode ]]]): string'
  },
  implode: {
    description: "Join array elements with a string",
    signature: "( string $glue , array $pieces ): string"
  },
  join: {
    description: "Alias of implode"
  },
  lcfirst: {
    description: "Make a string's first character lowercase",
    signature: "( string $str ): string"
  },
  levenshtein: {
    description: "Calculate Levenshtein distance between two strings",
    signature: "( string $str1 , string $str2 , int $cost_ins , int $cost_rep , int $cost_del ): int"
  },
  localeconv: {
    description: "Get numeric formatting information",
    signature: "(void): array"
  },
  ltrim: {
    description: "Strip whitespace (or other characters) from the beginning of a string",
    signature: "( string $str [, string $character_mask ]): string"
  },
  md5_file: {
    description: "Calculates the md5 hash of a given file",
    signature: "( string $filename [, bool $raw_output ]): string"
  },
  md5: {
    description: "Calculate the md5 hash of a string",
    signature: "( string $str [, bool $raw_output ]): string"
  },
  metaphone: {
    description: "Calculate the metaphone key of a string",
    signature: "( string $str [, int $phonemes = 0 ]): string"
  },
  money_format: {
    description: "Formats a number as a currency string",
    signature: "( string $format , float $number ): string"
  },
  nl_langinfo: {
    description: "Query language and locale information",
    signature: "( int $item ): string"
  },
  nl2br: {
    description: "Inserts HTML line breaks before all newlines in a string",
    signature: "( string $string [, bool $is_xhtml ]): string"
  },
  number_format: {
    description: "Format a number with grouped thousands",
    signature: '( float $number , int $decimals = 0 , string $dec_point = "." , string $thousands_sep = "," ): string'
  },
  ord: {
    description: "Convert the first byte of a string to a value between 0 and 255",
    signature: "( string $string ): int"
  },
  parse_str: {
    description: "Parses the string into variables",
    signature: "( string $encoded_string [, array $result ]): void"
  },
  print: {
    description: "Output a string",
    signature: "( string $arg ): int"
  },
  printf: {
    description: "Output a formatted string",
    signature: "( string $format [, mixed $... ]): int"
  },
  quoted_printable_decode: {
    description: "Convert a quoted-printable string to an 8 bit string",
    signature: "( string $str ): string"
  },
  quoted_printable_encode: {
    description: "Convert a 8 bit string to a quoted-printable string",
    signature: "( string $str ): string"
  },
  quotemeta: {
    description: "Quote meta characters",
    signature: "( string $str ): string"
  },
  rtrim: {
    description: "Strip whitespace (or other characters) from the end of a string",
    signature: "( string $str [, string $character_mask ]): string"
  },
  setlocale: {
    description: "Set locale information",
    signature: "( int $category , array $locale [, string $... ]): string"
  },
  sha1_file: {
    description: "Calculate the sha1 hash of a file",
    signature: "( string $filename [, bool $raw_output ]): string"
  },
  sha1: {
    description: "Calculate the sha1 hash of a string",
    signature: "( string $str [, bool $raw_output ]): string"
  },
  similar_text: {
    description: "Calculate the similarity between two strings",
    signature: "( string $first , string $second [, float $percent ]): int"
  },
  soundex: {
    description: "Calculate the soundex key of a string",
    signature: "( string $str ): string"
  },
  sprintf: {
    description: "Return a formatted string",
    signature: "( string $format [, mixed $... ]): string"
  },
  sscanf: {
    description: "Parses input from a string according to a format",
    signature: "( string $str , string $format [, mixed $... ]): mixed"
  },
  str_getcsv: {
    description: "Parse a CSV string into an array",
    signature: `( string $input [, string $delimiter = "," [, string $enclosure = '"' [, string $escape = "\\" ]]]): array`
  },
  str_ireplace: {
    description: "Case-insensitive version of str_replace",
    signature: "( mixed $search , mixed $replace , mixed $subject [, int $count ]): mixed"
  },
  str_pad: {
    description: "Pad a string to a certain length with another string",
    signature: '( string $input , int $pad_length [, string $pad_string = " " [, int $pad_type = STR_PAD_RIGHT ]]): string'
  },
  str_repeat: {
    description: "Repeat a string",
    signature: "( string $input , int $multiplier ): string"
  },
  str_replace: {
    description: "Replace all occurrences of the search string with the replacement string",
    signature: "( mixed $search , mixed $replace , mixed $subject [, int $count ]): mixed"
  },
  str_rot13: {
    description: "Perform the rot13 transform on a string",
    signature: "( string $str ): string"
  },
  str_shuffle: {
    description: "Randomly shuffles a string",
    signature: "( string $str ): string"
  },
  str_split: {
    description: "Convert a string to an array",
    signature: "( string $string [, int $split_length = 1 ]): array"
  },
  str_word_count: {
    description: "Return information about words used in a string",
    signature: "( string $string [, int $format = 0 [, string $charlist ]]): mixed"
  },
  strcasecmp: {
    description: "Binary safe case-insensitive string comparison",
    signature: "( string $str1 , string $str2 ): int"
  },
  strchr: {
    description: "Alias of strstr"
  },
  strcmp: {
    description: "Binary safe string comparison",
    signature: "( string $str1 , string $str2 ): int"
  },
  strcoll: {
    description: "Locale based string comparison",
    signature: "( string $str1 , string $str2 ): int"
  },
  strcspn: {
    description: "Find length of initial segment not matching mask",
    signature: "( string $subject , string $mask [, int $start [, int $length ]]): int"
  },
  strip_tags: {
    description: "Strip HTML and PHP tags from a string",
    signature: "( string $str [, string $allowable_tags ]): string"
  },
  stripcslashes: {
    description: "Un-quote string quoted with addcslashes",
    signature: "( string $str ): string"
  },
  stripos: {
    description: "Find the position of the first occurrence of a case-insensitive substring in a string",
    signature: "( string $haystack , mixed $needle [, int $offset = 0 ]): int"
  },
  stripslashes: {
    description: "Un-quotes a quoted string",
    signature: "( string $str ): string"
  },
  stristr: {
    description: "Case-insensitive strstr",
    signature: "( string $haystack , mixed $needle [, bool $before_needle ]): string"
  },
  strlen: {
    description: "Get string length",
    signature: "( string $string ): int"
  },
  strnatcasecmp: {
    description: 'Case insensitive string comparisons using a "natural order" algorithm',
    signature: "( string $str1 , string $str2 ): int"
  },
  strnatcmp: {
    description: 'String comparisons using a "natural order" algorithm',
    signature: "( string $str1 , string $str2 ): int"
  },
  strncasecmp: {
    description: "Binary safe case-insensitive string comparison of the first n characters",
    signature: "( string $str1 , string $str2 , int $len ): int"
  },
  strncmp: {
    description: "Binary safe string comparison of the first n characters",
    signature: "( string $str1 , string $str2 , int $len ): int"
  },
  strpbrk: {
    description: "Search a string for any of a set of characters",
    signature: "( string $haystack , string $char_list ): string"
  },
  strpos: {
    description: "Find the position of the first occurrence of a substring in a string",
    signature: "( string $haystack , mixed $needle [, int $offset = 0 ]): int"
  },
  strrchr: {
    description: "Find the last occurrence of a character in a string",
    signature: "( string $haystack , mixed $needle ): string"
  },
  strrev: {
    description: "Reverse a string",
    signature: "( string $string ): string"
  },
  strripos: {
    description: "Find the position of the last occurrence of a case-insensitive substring in a string",
    signature: "( string $haystack , mixed $needle [, int $offset = 0 ]): int"
  },
  strrpos: {
    description: "Find the position of the last occurrence of a substring in a string",
    signature: "( string $haystack , mixed $needle [, int $offset = 0 ]): int"
  },
  strspn: {
    description: "Finds the length of the initial segment of a string consisting   entirely of characters contained within a given mask",
    signature: "( string $subject , string $mask [, int $start [, int $length ]]): int"
  },
  strstr: {
    description: "Find the first occurrence of a string",
    signature: "( string $haystack , mixed $needle [, bool $before_needle ]): string"
  },
  strtok: {
    description: "Tokenize string",
    signature: "( string $str , string $token ): string"
  },
  strtolower: {
    description: "Make a string lowercase",
    signature: "( string $string ): string"
  },
  strtoupper: {
    description: "Make a string uppercase",
    signature: "( string $string ): string"
  },
  strtr: {
    description: "Translate characters or replace substrings",
    signature: "( string $str , string $from , string $to , array $replace_pairs ): string"
  },
  substr_compare: {
    description: "Binary safe comparison of two strings from an offset, up to length characters",
    signature: "( string $main_str , string $str , int $offset [, int $length [, bool $case_insensitivity ]]): int"
  },
  substr_count: {
    description: "Count the number of substring occurrences",
    signature: "( string $haystack , string $needle [, int $offset = 0 [, int $length ]]): int"
  },
  substr_replace: {
    description: "Replace text within a portion of a string",
    signature: "( mixed $string , mixed $replacement , mixed $start [, mixed $length ]): mixed"
  },
  substr: {
    description: "Return part of a string",
    signature: "( string $string , int $start [, int $length ]): string"
  },
  trim: {
    description: "Strip whitespace (or other characters) from the beginning and end of a string",
    signature: `( string $str [, string $character_mask = " 	
\r\0\v" ]): string`
  },
  ucfirst: {
    description: "Make a string's first character uppercase",
    signature: "( string $str ): string"
  },
  ucwords: {
    description: "Uppercase the first character of each word in a string",
    signature: `( string $str [, string $delimiters = " 	\r
\f\v" ]): string`
  },
  vfprintf: {
    description: "Write a formatted string to a stream",
    signature: "( resource $handle , string $format , array $args ): int"
  },
  vprintf: {
    description: "Output a formatted string",
    signature: "( string $format , array $args ): int"
  },
  vsprintf: {
    description: "Return a formatted string",
    signature: "( string $format , array $args ): string"
  },
  wordwrap: {
    description: "Wraps a string to a given number of characters",
    signature: `( string $str [, int $width = 75 [, string $break = "
" [, bool $cut ]]]): string`
  },
  array_change_key_case: {
    description: "Changes the case of all keys in an array",
    signature: "( array $array [, int $case = CASE_LOWER ]): array"
  },
  array_chunk: {
    description: "Split an array into chunks",
    signature: "( array $array , int $size [, bool $preserve_keys ]): array"
  },
  array_column: {
    description: "Return the values from a single column in the input array",
    signature: "( array $input , mixed $column_key [, mixed $index_key ]): array"
  },
  array_combine: {
    description: "Creates an array by using one array for keys and another for its values",
    signature: "( array $keys , array $values ): array"
  },
  array_count_values: {
    description: "Counts all the values of an array",
    signature: "( array $array ): array"
  },
  array_diff_assoc: {
    description: "Computes the difference of arrays with additional index check",
    signature: "( array $array1 , array $array2 [, array $... ]): array"
  },
  array_diff_key: {
    description: "Computes the difference of arrays using keys for comparison",
    signature: "( array $array1 , array $array2 [, array $... ]): array"
  },
  array_diff_uassoc: {
    description: "Computes the difference of arrays with additional index check which is performed by a user supplied callback function",
    signature: "( array $array1 , array $array2 [, array $... , callable $key_compare_func ]): array"
  },
  array_diff_ukey: {
    description: "Computes the difference of arrays using a callback function on the keys for comparison",
    signature: "( array $array1 , array $array2 [, array $... , callable $key_compare_func ]): array"
  },
  array_diff: {
    description: "Computes the difference of arrays",
    signature: "( array $array1 , array $array2 [, array $... ]): array"
  },
  array_fill_keys: {
    description: "Fill an array with values, specifying keys",
    signature: "( array $keys , mixed $value ): array"
  },
  array_fill: {
    description: "Fill an array with values",
    signature: "( int $start_index , int $num , mixed $value ): array"
  },
  array_filter: {
    description: "Filters elements of an array using a callback function",
    signature: "( array $array [, callable $callback [, int $flag = 0 ]]): array"
  },
  array_flip: {
    description: "Exchanges all keys with their associated values in an array",
    signature: "( array $array ): string"
  },
  array_intersect_assoc: {
    description: "Computes the intersection of arrays with additional index check",
    signature: "( array $array1 , array $array2 [, array $... ]): array"
  },
  array_intersect_key: {
    description: "Computes the intersection of arrays using keys for comparison",
    signature: "( array $array1 , array $array2 [, array $... ]): array"
  }