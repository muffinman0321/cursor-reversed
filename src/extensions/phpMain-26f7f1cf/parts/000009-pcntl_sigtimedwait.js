pcntl_sigtimedwait: {
    description: "Waits for signals, with a timeout",
    signature: "( array $set [, array $siginfo [, int $seconds = 0 [, int $nanoseconds = 0 ]]]): int"
  },
  pcntl_sigwaitinfo: {
    description: "Waits for signals",
    signature: "( array $set [, array $siginfo ]): int"
  },
  pcntl_strerror: {
    description: "Retrieve the system error message associated with the given errno",
    signature: "( int $errno ): string"
  },
  pcntl_wait: {
    description: "Waits on or returns the status of a forked child",
    signature: "( int $status [, int $options = 0 [, array $rusage ]]): int"
  },
  pcntl_waitpid: {
    description: "Waits on or returns the status of a forked child",
    signature: "( int $pid , int $status [, int $options = 0 [, array $rusage ]]): int"
  },
  pcntl_wexitstatus: {
    description: "Returns the return code of a terminated child",
    signature: "( int $status ): int"
  },
  pcntl_wifexited: {
    description: "Checks if status code represents a normal exit",
    signature: "( int $status ): bool"
  },
  pcntl_wifsignaled: {
    description: "Checks whether the status code represents a termination due to a signal",
    signature: "( int $status ): bool"
  },
  pcntl_wifstopped: {
    description: "Checks whether the child process is currently stopped",
    signature: "( int $status ): bool"
  },
  pcntl_wstopsig: {
    description: "Returns the signal which caused the child to stop",
    signature: "( int $status ): int"
  },
  pcntl_wtermsig: {
    description: "Returns the signal which caused the child to terminate",
    signature: "( int $status ): int"
  },
  posix_access: {
    description: "Determine accessibility of a file",
    signature: "( string $file [, int $mode = POSIX_F_OK ]): bool"
  },
  posix_ctermid: {
    description: "Get path name of controlling terminal",
    signature: "(void): string"
  },
  posix_errno: {
    description: "Alias of posix_get_last_error"
  },
  posix_get_last_error: {
    description: "Retrieve the error number set by the last posix function that failed",
    signature: "(void): int"
  },
  posix_getcwd: {
    description: "Pathname of current directory",
    signature: "(void): string"
  },
  posix_getegid: {
    description: "Return the effective group ID of the current process",
    signature: "(void): int"
  },
  posix_geteuid: {
    description: "Return the effective user ID of the current process",
    signature: "(void): int"
  },
  posix_getgid: {
    description: "Return the real group ID of the current process",
    signature: "(void): int"
  },
  posix_getgrgid: {
    description: "Return info about a group by group id",
    signature: "( int $gid ): array"
  },
  posix_getgrnam: {
    description: "Return info about a group by name",
    signature: "( string $name ): array"
  },
  posix_getgroups: {
    description: "Return the group set of the current process",
    signature: "(void): array"
  },
  posix_getlogin: {
    description: "Return login name",
    signature: "(void): string"
  },
  posix_getpgid: {
    description: "Get process group id for job control",
    signature: "( int $pid ): int"
  },
  posix_getpgrp: {
    description: "Return the current process group identifier",
    signature: "(void): int"
  },
  posix_getpid: {
    description: "Return the current process identifier",
    signature: "(void): int"
  },
  posix_getppid: {
    description: "Return the parent process identifier",
    signature: "(void): int"
  },
  posix_getpwnam: {
    description: "Return info about a user by username",
    signature: "( string $username ): array"
  },
  posix_getpwuid: {
    description: "Return info about a user by user id",
    signature: "( int $uid ): array"
  },
  posix_getrlimit: {
    description: "Return info about system resource limits",
    signature: "(void): array"
  },
  posix_getsid: {
    description: "Get the current sid of the process",
    signature: "( int $pid ): int"
  },
  posix_getuid: {
    description: "Return the real user ID of the current process",
    signature: "(void): int"
  },
  posix_initgroups: {
    description: "Calculate the group access list",
    signature: "( string $name , int $base_group_id ): bool"
  },
  posix_isatty: {
    description: "Determine if a file descriptor is an interactive terminal",
    signature: "( mixed $fd ): bool"
  },
  posix_kill: {
    description: "Send a signal to a process",
    signature: "( int $pid , int $sig ): bool"
  },
  posix_mkfifo: {
    description: "Create a fifo special file (a named pipe)",
    signature: "( string $pathname , int $mode ): bool"
  },
  posix_mknod: {
    description: "Create a special or ordinary file (POSIX.1)",
    signature: "( string $pathname , int $mode [, int $major = 0 [, int $minor = 0 ]]): bool"
  },
  posix_setegid: {
    description: "Set the effective GID of the current process",
    signature: "( int $gid ): bool"
  },
  posix_seteuid: {
    description: "Set the effective UID of the current process",
    signature: "( int $uid ): bool"
  },
  posix_setgid: {
    description: "Set the GID of the current process",
    signature: "( int $gid ): bool"
  },
  posix_setpgid: {
    description: "Set process group id for job control",
    signature: "( int $pid , int $pgid ): bool"
  },
  posix_setrlimit: {
    description: "Set system resource limits",
    signature: "( int $resource , int $softlimit , int $hardlimit ): bool"
  },
  posix_setsid: {
    description: "Make the current process a session leader",
    signature: "(void): int"
  },
  posix_setuid: {
    description: "Set the UID of the current process",
    signature: "( int $uid ): bool"
  },
  posix_strerror: {
    description: "Retrieve the system error message associated with the given errno",
    signature: "( int $errno ): string"
  },
  posix_times: {
    description: "Get process times",
    signature: "(void): array"
  },
  posix_ttyname: {
    description: "Determine terminal device name",
    signature: "( mixed $fd ): string"
  },
  posix_uname: {
    description: "Get system name",
    signature: "(void): array"
  },
  escapeshellarg: {
    description: "Escape a string to be used as a shell argument",
    signature: "( string $arg ): string"
  },
  escapeshellcmd: {
    description: "Escape shell metacharacters",
    signature: "( string $command ): string"
  },
  exec: {
    description: "Execute an external program",
    signature: "( string $command [, array $output [, int $return_var ]]): string"
  },
  passthru: {
    description: "Execute an external program and display raw output",
    signature: "( string $command [, int $return_var ]): void"
  },
  proc_close: {
    description: "Close a process opened by proc_open and return the exit code of that process",
    signature: "( resource $process ): int"
  },
  proc_get_status: {
    description: "Get information about a process opened by proc_open",
    signature: "( resource $process ): array"
  },
  proc_nice: {
    description: "Change the priority of the current process",
    signature: "( int $increment ): bool"
  },
  proc_open: {
    description: "Execute a command and open file pointers for input/output",
    signature: "( string $cmd , array $descriptorspec , array $pipes [, string $cwd [, array $env [, array $other_options ]]]): resource"
  },
  proc_terminate: {
    description: "Kills a process opened by proc_open",
    signature: "( resource $process [, int $signal = 15 ]): bool"
  },
  shell_exec: {
    description: "Execute command via shell and return the complete output as a string",
    signature: "( string $cmd ): string"
  },
  system: {
    description: "Execute an external program and display the output",
    signature: "( string $command [, int $return_var ]): string"
  },
  ftok: {
    description: "Convert a pathname and a project identifier to a System V IPC key",
    signature: "( string $pathname , string $proj ): int"
  },
  msg_get_queue: {
    description: "Create or attach to a message queue",
    signature: "( int $key [, int $perms = 0666 ]): resource"
  },
  msg_queue_exists: {
    description: "Check whether a message queue exists",
    signature: "( int $key ): bool"
  },
  msg_receive: {
    description: "Receive a message from a message queue",
    signature: "( resource $queue , int $desiredmsgtype , int $msgtype , int $maxsize , mixed $message [, bool $unserialize [, int $flags = 0 [, int $errorcode ]]]): bool"
  },
  msg_remove_queue: {
    description: "Destroy a message queue",
    signature: "( resource $queue ): bool"
  },
  msg_send: {
    description: "Send a message to a message queue",
    signature: "( resource $queue , int $msgtype , mixed $message [, bool $serialize [, bool $blocking [, int $errorcode ]]]): bool"
  },
  msg_set_queue: {
    description: "Set information in the message queue data structure",
    signature: "( resource $queue , array $data ): bool"
  },
  msg_stat_queue: {
    description: "Returns information from the message queue data structure",
    signature: "( resource $queue ): array"
  },
  sem_acquire: {
    description: "Acquire a semaphore",
    signature: "( resource $sem_identifier [, bool $nowait ]): bool"
  },
  sem_get: {
    description: "Get a semaphore id",
    signature: "( int $key [, int $max_acquire = 1 [, int $perm = 0666 [, int $auto_release = 1 ]]]): resource"
  },
  sem_release: {
    description: "Release a semaphore",
    signature: "( resource $sem_identifier ): bool"
  },
  sem_remove: {
    description: "Remove a semaphore",
    signature: "( resource $sem_identifier ): bool"
  },
  shm_attach: {
    description: "Creates or open a shared memory segment",
    signature: "( int $key [, int $memsize [, int $perm = 0666 ]]): resource"
  },
  shm_detach: {
    description: "Disconnects from shared memory segment",
    signature: "( resource $shm_identifier ): bool"
  },
  shm_get_var: {
    description: "Returns a variable from shared memory",
    signature: "( resource $shm_identifier , int $variable_key ): mixed"
  },
  shm_has_var: {
    description: "Check whether a specific entry exists",
    signature: "( resource $shm_identifier , int $variable_key ): bool"
  },
  shm_put_var: {
    description: "Inserts or updates a variable in shared memory",
    signature: "( resource $shm_identifier , int $variable_key , mixed $variable ): bool"
  },
  shm_remove_var: {
    description: "Removes a variable from shared memory",
    signature: "( resource $shm_identifier , int $variable_key ): bool"
  },
  shm_remove: {
    description: "Removes shared memory from Unix systems",
    signature: "( resource $shm_identifier ): bool"
  },
  shmop_close: {
    description: "Close shared memory block",
    signature: "( resource $shmid ): void"
  },
  shmop_delete: {
    description: "Delete shared memory block",
    signature: "( resource $shmid ): bool"
  },
  shmop_open: {
    description: "Create or open shared memory block",
    signature: "( int $key , string $flags , int $mode , int $size ): resource"
  },
  shmop_read: {
    description: "Read data from shared memory block",
    signature: "( resource $shmid , int $start , int $count ): string"
  },
  shmop_size: {
    description: "Get size of shared memory block",
    signature: "( resource $shmid ): int"
  },
  shmop_write: {
    description: "Write data into shared memory block",
    signature: "( resource $shmid , string $data , int $offset ): int"
  },
  json_decode: {
    description: "Decodes a JSON string",
    signature: "( string $json [, bool $assoc [, int $depth = 512 [, int $options = 0 ]]]): mixed"
  },
  json_encode: {
    description: "Returns the JSON representation of a value",
    signature: "( mixed $value [, int $options = 0 [, int $depth = 512 ]]): string"
  },
  json_last_error_msg: {
    description: "Returns the error string of the last json_encode() or json_decode() call",
    signature: "(void): string"
  },
  json_last_error: {
    description: "Returns the last error occurred",
    signature: "(void): int"
  },
  connection_aborted: {
    description: "Check whether client disconnected",
    signature: "(void): int"
  },
  connection_status: {
    description: "Returns connection status bitfield",
    signature: "(void): int"
  },
  constant: {
    description: "Returns the value of a constant",
    signature: "( string $name ): mixed"
  },
  define: {
    description: "Defines a named constant",
    signature: "( string $name , mixed $value [, bool $case_insensitive ]): bool"
  },
  defined: {
    description: "Checks whether a given named constant exists",
    signature: "( string $name ): bool"
  },
  die: {
    description: "Equivalent to exit"
  },
  eval: {
    description: "Evaluate a string as PHP code",
    signature: "( string $code ): mixed"
  },
  exit: {
    description: "Output a message and terminate the current script",
    signature: "( int $status ): void"
  },
  get_browser: {
    description: "Tells what the user's browser is capable of",
    signature: "([ string $user_agent [, bool $return_array ]]): mixed"
  },
  __halt_compiler: {
    description: "Halts the compiler execution",
    signature: "(void): void"
  },
  highlight_file: {
    description: "Syntax highlighting of a file",
    signature: "( string $filename [, bool $return ]): mixed"
  },
  highlight_string: {
    description: "Syntax highlighting of a string",
    signature: "( string $str [, bool $return ]): mixed"
  },
  hrtime: {
    description: "Get the system's high resolution time",
    signature: "([ bool $get_as_number ]): mixed"
  },
  ignore_user_abort: {
    description: "Set whether a client disconnect should abort script execution",
    signature: "([ bool $value ]): int"
  },
  pack: {
    description: "Pack data into binary string",
    signature: "( string $format [, mixed $... ]): string"
  },
  php_check_syntax: {
    description: "Check the PHP syntax of (and execute) the specified file",
    signature: "( string $filename [, string $error_message ]): bool"
  },
  php_strip_whitespace: {
    description: "Return source with stripped comments and whitespace",
    signature: "( string $filename ): string"
  },
  sapi_windows_cp_conv: {
    description: "Convert string from one codepage to another",
    signature: "( int|string $in_codepage , int|string $out_codepage , string $subject ): string"
  },
  sapi_windows_cp_get: {
    description: "Get process codepage",
    signature: "( string $kind ): int"
  },
  sapi_windows_cp_is_utf8: {
    description: "Indicates whether the codepage is UTF-8 compatible",
    signature: "(void): bool"
  },
  sapi_windows_cp_set: {
    description: "Set process codepage",
    signature: "( int $cp ): bool"
  },
  sapi_windows_vt100_support: {
    description: "Get or set VT100 support for the specified stream associated to an output buffer of a Windows console.",
    signature: "( resource $stream [, bool $enable ]): bool"
  },
  show_source: {
    description: "Alias of highlight_file"
  },
  sleep: {
    description: "Delay execution",
    signature: "( int $seconds ): int"
  },
  sys_getloadavg: {
    description: "Gets system load average",
    signature: "(void): array"
  },
  time_nanosleep: {
    description: "Delay for a number of seconds and nanoseconds",
    signature: "( int $seconds , int $nanoseconds ): mixed"
  },
  time_sleep_until: {
    description: "Make the script sleep until the specified time",
    signature: "( float $timestamp ): bool"
  },
  uniqid: {
    description: "Generate a unique ID",
    signature: '([ string $prefix = "" [, bool $more_entropy ]]): string'
  },
  unpack: {
    description: "Unpack data from binary string",
    signature: "( string $format , string $data [, int $offset = 0 ]): array"
  },
  usleep: {
    description: "Delay execution in microseconds",
    signature: "( int $micro_seconds ): void"
  },
  class_implements: {
    description: "Return the interfaces which are implemented by the given class or interface",
    signature: "( mixed $class [, bool $autoload ]): array"
  },
  class_parents: {
    description: "Return the parent classes of the given class",
    signature: "( mixed $class [, bool $autoload ]): array"
  },
  class_uses: {
    description: "Return the traits used by the given class",
    signature: "( mixed $class [, bool $autoload ]): array"
  },
  iterator_apply: {
    description: "Call a function for every element in an iterator",
    signature: "( Traversable $iterator , callable $function [, array $args ]): int"
  },
  iterator_count: {
    description: "Count the elements in an iterator",
    signature: "( Traversable $iterator ): int"
  },
  iterator_to_array: {
    description: "Copy the iterator into an array",
    signature: "( Traversable $iterator [, bool $use_keys ]): array"
  },
  spl_autoload_call: {
    description: "Try all registered __autoload() functions to load the requested class",
    signature: "( string $class_name ): void"
  },
  spl_autoload_extensions: {
    description: "Register and return default file extensions for spl_autoload",
    signature: "([ string $file_extensions ]): string"
  },
  spl_autoload_functions: {
    description: "Return all registered __autoload() functions",
    signature: "(void): array"
  },
  spl_autoload_register: {
    description: "Register given function as __autoload() implementation",
    signature: "([ callable $autoload_function [, bool $throw [, bool $prepend ]]]): bool"
  },
  spl_autoload_unregister: {
    description: "Unregister given function as __autoload() implementation",
    signature: "( mixed $autoload_function ): bool"
  },
  spl_autoload: {
    description: "Default implementation for __autoload()",
    signature: "( string $class_name [, string $file_extensions = spl_autoload_extensions() ]): void"
  },
  spl_classes: {
    description: "Return available SPL classes",
    signature: "(void): array"
  },
  spl_object_hash: {
    description: "Return hash id for given object",
    signature: "( object $obj ): string"
  },
  spl_object_id: {
    description: "Return the integer object handle for given object",
    signature: "( object $obj ): int"
  },
  set_socket_blocking: {
    description: "Alias of stream_set_blocking"
  },
  stream_bucket_append: {
    description: "Append bucket to brigade",
    signature: "( resource $brigade , object $bucket ): void"
  },
  stream_bucket_make_writeable: {
    description: "Return a bucket object from the brigade for operating on",
    signature: "( resource $brigade ): object"
  },
  stream_bucket_new: {
    description: "Create a new bucket for use on the current stream",
    signature: "( resource $stream , string $buffer ): object"
  },
  stream_bucket_prepend: {
    description: "Prepend bucket to brigade",
    signature: "( resource $brigade , object $bucket ): void"
  },
  stream_context_create: {
    description: "Creates a stream context",
    signature: "([ array $options [, array $params ]]): resource"
  },
  stream_context_get_default: {
    description: "Retrieve the default stream context",
    signature: "([ array $options ]): resource"
  },
  stream_context_get_options: {
    description: "Retrieve options for a stream/wrapper/context",
    signature: "( resource $stream_or_context ): array"
  },
  stream_context_get_params: {
    description: "Retrieves parameters from a context",
    signature: "( resource $stream_or_context ): array"
  },
  stream_context_set_default: {
    description: "Set the default stream context",
    signature: "( array $options ): resource"
  },
  stream_context_set_option: {
    description: "Sets an option for a stream/wrapper/context",
    signature: "( resource $stream_or_context , string $wrapper , string $option , mixed $value , array $options ): bool"
  },
  stream_context_set_params: {
    description: "Set parameters for a stream/wrapper/context",
    signature: "( resource $stream_or_context , array $params ): bool"
  },
  stream_copy_to_stream: {
    description: "Copies data from one stream to another",
    signature: "( resource $source , resource $dest [, int $maxlength = -1 [, int $offset = 0 ]]): int"
  },
  stream_filter_append: {
    description: "Attach a filter to a stream",
    signature: "( resource $stream , string $filtername [, int $read_write [, mixed $params ]]): resource"
  },
  stream_filter_prepend: {
    description: "Attach a filter to a stream",
    signature: "( resource $stream , string $filtername [, int $read_write [, mixed $params ]]): resource"
  },
  stream_filter_register: {
    description: "Register a user defined stream filter",
    signature: "( string $filtername , string $classname ): bool"
  },
  stream_filter_remove: {
    description: "Remove a filter from a stream",
    signature: "( resource $stream_filter ): bool"
  },
  stream_get_contents: {
    description: "Reads remainder of a stream into a string",
    signature: "( resource $handle [, int $maxlength = -1 [, int $offset = -1 ]]): string"
  },
  stream_get_filters: {
    description: "Retrieve list of registered filters",
    signature: "(void): array"
  },
  stream_get_line: {
    description: "Gets line from stream resource up to a given delimiter",
    signature: "( resource $handle , int $length [, string $ending ]): string"
  },
  stream_get_meta_data: {
    description: "Retrieves header/meta data from streams/file pointers",
    signature: "( resource $stream ): array"
  },
  stream_get_transports: {
    description: "Retrieve list of registered socket transports",
    signature: "(void): array"
  },
  stream_get_wrappers: {
    description: "Retrieve list of registered streams",
    signature: "(void): array"
  },
  stream_is_local: {
    description: "Checks if a stream is a local stream",
    signature: "( mixed $stream_or_url ): bool"
  },
  stream_isatty: {
    description: "Check if a stream is a TTY",
    signature: "( resource $stream ): bool"
  },
  stream_notification_callback: {
    description: "A callback function for the notification context parameter",
    signature: "( int $notification_code , int $severity , string $message , int $message_code , int $bytes_transferred , int $bytes_max ): callable"
  },
  stream_register_wrapper: {
    description: "Alias of stream_wrapper_register"
  },
  stream_resolve_include_path: {
    description: "Resolve filename against the include path",
    signature: "( string $filename ): string"
  },
  stream_select: {
    description: "Runs the equivalent of the select() system call on the given   arrays of streams with a timeout specified by tv_sec and tv_usec",
    signature: "( array $read , array $write , array $except , int $tv_sec [, int $tv_usec = 0 ]): int"
  },
  stream_set_blocking: {
    description: "Set blocking/non-blocking mode on a stream",
    signature: "( resource $stream , bool $mode ): bool"
  },
  stream_set_chunk_size: {
    description: "Set the stream chunk size",
    signature: "( resource $fp , int $chunk_size ): int"
  },
  stream_set_read_buffer: {
    description: "Set read file buffering on the given stream",
    signature: "( resource $stream , int $buffer ): int"
  },
  stream_set_timeout: {
    description: "Set timeout period on a stream",
    signature: "( resource $stream , int $seconds [, int $microseconds = 0 ]): bool"
  },
  stream_set_write_buffer: {
    description: "Sets write file buffering on the given stream",
    signature: "( resource $stream , int $buffer ): int"
  },
  stream_socket_accept: {
    description: "Accept a connection on a socket created by stream_socket_server",
    signature: '( resource $server_socket [, float $timeout = ini_get("default_socket_timeout") [, string $peername ]]): resource'
  },
  stream_socket_client: {
    description: "Open Internet or Unix domain socket connection",
    signature: '( string $remote_socket [, int $errno [, string $errstr [, float $timeout = ini_get("default_socket_timeout") [, int $flags = STREAM_CLIENT_CONNECT [, resource $context ]]]]]): resource'
  },
  stream_socket_enable_crypto: {
    description: "Turns encryption on/off on an already connected socket",
    signature: "( resource $stream , bool $enable [, int $crypto_type [, resource $session_stream ]]): mixed"
  },
  stream_socket_get_name: {
    description: "Retrieve the name of the local or remote sockets",
    signature: "( resource $handle , bool $want_peer ): string"
  },
  stream_socket_pair: {
    description: "Creates a pair of connected, indistinguishable socket streams",
    signature: "( int $domain , int $type , int $protocol ): array"
  },
  stream_socket_recvfrom: {
    description: "Receives data from a socket, connected or not",
    signature: "( resource $socket , int $length [, int $flags = 0 [, string $address ]]): string"
  },
  stream_socket_sendto: {
    description: "Sends a message to a socket, whether it is connected or not",
    signature: "( resource $socket , string $data [, int $flags = 0 [, string $address ]]): int"
  },
  stream_socket_server: {
    description: "Create an Internet or Unix domain server socket",
    signature: "( string $local_socket [, int $errno [, string $errstr [, int $flags = STREAM_SERVER_BIND | STREAM_SERVER_LISTEN [, resource $context ]]]]): resource"
  },
  stream_socket_shutdown: {
    description: "Shutdown a full-duplex connection",
    signature: "( resource $stream , int $how ): bool"
  },
  stream_supports_lock: {
    description: "Tells whether the stream supports locking",
    signature: "( resource $stream ): bool"
  },
  stream_wrapper_register: {
    description: "Register a URL wrapper implemented as a PHP class",
    signature: "( string $protocol , string $classname [, int $flags = 0 ]): bool"
  },
  stream_wrapper_restore: {
    description: "Restores a previously unregistered built-in wrapper",
    signature: "( string $protocol ): bool"
  },
  stream_wrapper_unregister: {
    description: "Unregister a URL wrapper",
    signature: "( string $protocol ): bool"
  },
  token_get_all: {
    description: "Split given source into PHP tokens",
    signature: "( string $source [, int $flags = 0 ]): array"
  },
  token_name: {
    description: "Get the symbolic name of a given PHP token",
    signature: "( int $token ): string"
  },
  base64_decode: {
    description: "Decodes data encoded with MIME base64",
    signature: "( string $data [, bool $strict ]): string"
  },
  base64_encode: {
    description: "Encodes data with MIME base64",
    signature: "( string $data ): string"
  },
  get_headers: {
    description: "Fetches all the headers sent by the server in response to an HTTP request",
    signature: "( string $url [, int $format = 0 [, resource $context ]]): array"
  },
  get_meta_tags: {
    description: "Extracts all meta tag content attributes from a file and returns an array",
    signature: "( string $filename [, bool $use_include_path ]): array"
  },
  http_build_query: {
    description: "Generate URL-encoded query string",
    signature: "( mixed $query_data [, string $numeric_prefix [, string $arg_separator [, int $enc_type ]]]): string"
  },
  parse_url: {
    description: "Parse a URL and return its components",
    signature: "( string $url [, int $component = -1 ]): mixed"
  },
  rawurldecode: {
    description: "Decode URL-encoded strings",
    signature: "( string $str ): string"
  },
  rawurlencode: {
    description: "URL-encode according to RFC 3986",
    signature: "( string $str ): string"
  },
  urldecode: {
    description: "Decodes URL-encoded string",
    signature: "( string $str ): string"
  },
  urlencode: {
    description: "URL-encodes string",
    signature: "( string $str ): string"
  },
  curl_close: {
    description: "Close a cURL session",
    signature: "( resource $ch ): void"
  },
  curl_copy_handle: {
    description: "Copy a cURL handle along with all of its preferences",
    signature: "( resource $ch ): resource"
  },
  curl_errno: {
    description: "Return the last error number",
    signature: "( resource $ch ): int"
  },
  curl_error: {
    description: "Return a string containing the last error for the current session",
    signature: "( resource $ch ): string"
  },
  curl_escape: {
    description: "URL encodes the given string",
    signature: "( resource $ch , string $str ): string"
  },
  curl_exec: {
    description: "Perform a cURL session",
    signature: "( resource $ch ): mixed"
  },
  curl_file_create: {
    description: "Create a CURLFile object",
    signature: "( string $filename [, string $mimetype [, string $postname ]]): CURLFile"
  },
  curl_getinfo: {
    description: "Get information regarding a specific transfer",
    signature: "( resource $ch [, int $opt ]): mixed"
  },
  curl_init: {
    description: "Initialize a cURL session",
    signature: "([ string $url ]): resource"
  },
  curl_multi_add_handle: {
    description: "Add a normal cURL handle to a cURL multi handle",
    signature: "( resource $mh , resource $ch ): int"
  },
  curl_multi_close: {
    description: "Close a set of cURL handles",
    signature: "( resource $mh ): void"
  },
  curl_multi_errno: {
    description: "Return the last multi curl error number",
    signature: "( resource $mh ): int"
  },
  curl_multi_exec: {
    description: "Run the sub-connections of the current cURL handle",
    signature: "( resource $mh , int $still_running ): int"
  },
  curl_multi_getcontent: {
    description: "Return the content of a cURL handle if CURLOPT_RETURNTRANSFER is set",
    signature: "( resource $ch ): string"
  },
  curl_multi_info_read: {
    description: "Get information about the current transfers",
    signature: "( resource $mh [, int $msgs_in_queue ]): array"
  },
  curl_multi_init: {
    description: "Returns a new cURL multi handle",
    signature: "(void): resource"
  },
  curl_multi_remove_handle: {
    description: "Remove a multi handle from a set of cURL handles",
    signature: "( resource $mh , resource $ch ): int"
  },
  curl_multi_select: {
    description: "Wait for activity on any curl_multi connection",
    signature: "( resource $mh [, float $timeout = 1.0 ]): int"
  },
  curl_multi_setopt: {
    description: "Set an option for the cURL multi handle",
    signature: "( resource $mh , int $option , mixed $value ): bool"
  },
  curl_multi_strerror: {
    description: "Return string describing error code",
    signature: "( int $errornum ): string"
  },
  curl_pause: {
    description: "Pause and unpause a connection",
    signature: "( resource $ch , int $bitmask ): int"
  },
  curl_reset: {
    description: "Reset all options of a libcurl session handle",
    signature: "( resource $ch ): void"
  },
  curl_setopt_array: {
    description: "Set multiple options for a cURL transfer",
    signature: "( resource $ch , array $options ): bool"
  },
  curl_setopt: {
    description: "Set an option for a cURL transfer",
    signature: "( resource $ch , int $option , mixed $value ): bool"
  },
  curl_share_close: {
    description: "Close a cURL share handle",
    signature: "( resource $sh ): void"
  },
  curl_share_errno: {
    description: "Return the last share curl error number",
    signature: "( resource $sh ): int"
  },
  curl_share_init: {
    description: "Initialize a cURL share handle",
    signature: "(void): resource"
  },
  curl_share_setopt: {
    description: "Set an option for a cURL share handle",
    signature: "( resource $sh , int $option , string $value ): bool"
  },
  curl_share_strerror: {
    description: "Return string describing the given error code",
    signature: "( int $errornum ): string"
  },
  curl_strerror: {
    description: "Return string describing the given error code",
    signature: "( int $errornum ): string"
  },
  curl_unescape: {
    description: "Decodes the given URL encoded string",
    signature: "( resource $ch , string $str ): string"
  },
  curl_version: {
    description: "Gets cURL version information",
    signature: "([ int $age = CURLVERSION_NOW ]): array"
  },
  ftp_alloc: {
    description: "Allocates space for a file to be uploaded",
    signature: "( resource $ftp_stream , int $filesize [, string $result ]): bool"
  },
  ftp_append: {
    description: "Append the contents of a file to another file on the FTP server",
    signature: "( resource $ftp , string $remote_file , string $local_file [, int $mode ]): bool"
  },
  ftp_cdup: {
    description: "Changes to the parent directory",
    signature: "( resource $ftp_stream ): bool"
  },
  ftp_chdir: {
    description: "Changes the current directory on a FTP server",
    signature: "( resource $ftp_stream , string $directory ): bool"
  },
  ftp_chmod: {
    description: "Set permissions on a file via FTP",
    signature: "( resource $ftp_stream , int $mode , string $filename ): int"
  },
  ftp_close: {
    description: "Closes an FTP connection",
    signature: "( resource $ftp_stream ): resource"
  },
  ftp_connect: {
    description: "Opens an FTP connection",
    signature: "( string $host [, int $port = 21 [, int $timeout = 90 ]]): resource"
  },
  ftp_delete: {
    description: "Deletes a file on the FTP server",
    signature: "( resource $ftp_stream , string $path ): bool"
  },
  ftp_exec: {
    description: "Requests execution of a command on the FTP server",
    signature: "( resource $ftp_stream , string $command ): bool"
  },
  ftp_fget: {
    description: "Downloads a file from the FTP server and saves to an open file",
    signature: "( resource $ftp_stream , resource $handle , string $remote_file [, int $mode [, int $resumepos = 0 ]]): bool"
  },
  ftp_fput: {
    description: "Uploads from an open file to the FTP server",
    signature: "( resource $ftp_stream , string $remote_file , resource $handle [, int $mode [, int $startpos = 0 ]]): bool"
  },
  ftp_get_option: {
    description: "Retrieves various runtime behaviours of the current FTP stream",
    signature: "( resource $ftp_stream , int $option ): mixed"
  },
  ftp_get: {
    description: "Downloads a file from the FTP server",
    signature: "( resource $ftp_stream , string $local_file , string $remote_file [, int $mode [, int $resumepos = 0 ]]): bool"
  },
  ftp_login: {
    description: "Logs in to an FTP connection",
    signature: "( resource $ftp_stream , string $username , string $password ): bool"
  },
  ftp_mdtm: {
    description: "Returns the last modified time of the given file",
    signature: "( resource $ftp_stream , string $remote_file ): int"
  },
  ftp_mkdir: {
    description: "Creates a directory",
    signature: "( resource $ftp_stream , string $directory ): string"
  },
  ftp_mlsd: {
    description: "Returns a list of files in the given directory",
    signature: "( resource $ftp_stream , string $directory ): array"
  },
  ftp_nb_continue: {
    description: "Continues retrieving/sending a file (non-blocking)",
    signature: "( resource $ftp_stream ): int"
  },
  ftp_nb_fget: {
    description: "Retrieves a file from the FTP server and writes it to an open file (non-blocking)",
    signature: "( resource $ftp_stream , resource $handle , string $remote_file [, int $mode [, int $resumepos = 0 ]]): int"
  },
  ftp_nb_fput: {
    description: "Stores a file from an open file to the FTP server (non-blocking)",
    signature: "( resource $ftp_stream , string $remote_file , resource $handle [, int $mode [, int $startpos = 0 ]]): int"
  },
  ftp_nb_get: {
    description: "Retrieves a file from the FTP server and writes it to a local file (non-blocking)",
    signature: "( resource $ftp_stream , string $local_file , string $remote_file [, int $mode [, int $resumepos = 0 ]]): int"
  },
  ftp_nb_put: {
    description: "Stores a file on the FTP server (non-blocking)",
    signature: "( resource $ftp_stream , string $remote_file , string $local_file [, int $mode [, int $startpos = 0 ]]): int"
  },
  ftp_nlist: {
    description: "Returns a list of files in the given directory",
    signature: "( resource $ftp_stream , string $directory ): array"
  },
  ftp_pasv: {
    description: "Turns passive mode on or off",
    signature: "( resource $ftp_stream , bool $pasv ): bool"
  },
  ftp_put: {
    description: "Uploads a file to the FTP server",
    signature: "( resource $ftp_stream , string $remote_file , string $local_file [, int $mode [, int $startpos = 0 ]]): bool"
  },
  ftp_pwd: {
    description: "Returns the current directory name",
    signature: "( resource $ftp_stream ): string"
  },
  ftp_quit: {
    description: "Alias of ftp_close"
  },
  ftp_raw: {
    description: "Sends an arbitrary command to an FTP server",
    signature: "( resource $ftp_stream , string $command ): array"
  }