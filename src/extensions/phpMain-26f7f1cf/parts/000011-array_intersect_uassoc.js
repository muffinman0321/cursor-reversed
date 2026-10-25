array_intersect_uassoc: {
    description: "Computes the intersection of arrays with additional index check, compares indexes by a callback function",
    signature: "( array $array1 , array $array2 [, array $... , callable $key_compare_func ]): array"
  },
  array_intersect_ukey: {
    description: "Computes the intersection of arrays using a callback function on the keys for comparison",
    signature: "( array $array1 , array $array2 [, array $... , callable $key_compare_func ]): array"
  },
  array_intersect: {
    description: "Computes the intersection of arrays",
    signature: "( array $array1 , array $array2 [, array $... ]): array"
  },
  array_key_exists: {
    description: "Checks if the given key or index exists in the array",
    signature: "( mixed $key , array $array ): bool"
  },
  array_key_first: {
    description: "Gets the first key of an array",
    signature: "( array $array ): mixed"
  },
  array_key_last: {
    description: "Gets the last key of an array",
    signature: "( array $array ): mixed"
  },
  array_keys: {
    description: "Return all the keys or a subset of the keys of an array",
    signature: "( array $array , mixed $search_value [, bool $strict ]): array"
  },
  array_map: {
    description: "Applies the callback to the elements of the given arrays",
    signature: "( callable $callback , array $array1 [, array $... ]): array"
  },
  array_merge_recursive: {
    description: "Merge one or more arrays recursively",
    signature: "( array $array1 [, array $... ]): array"
  },
  array_merge: {
    description: "Merge one or more arrays",
    signature: "( array $array1 [, array $... ]): array"
  },
  array_multisort: {
    description: "Sort multiple or multi-dimensional arrays",
    signature: "( array $array1 [, mixed $array1_sort_order = SORT_ASC [, mixed $array1_sort_flags = SORT_REGULAR [, mixed $... ]]]): string"
  },
  array_pad: {
    description: "Pad array to the specified length with a value",
    signature: "( array $array , int $size , mixed $value ): array"
  },
  array_pop: {
    description: "Pop the element off the end of array",
    signature: "( array $array ): array"
  },
  array_product: {
    description: "Calculate the product of values in an array",
    signature: "( array $array ): number"
  },
  array_push: {
    description: "Push one or more elements onto the end of array",
    signature: "( array $array [, mixed $... ]): int"
  },
  array_rand: {
    description: "Pick one or more random keys out of an array",
    signature: "( array $array [, int $num = 1 ]): mixed"
  },
  array_reduce: {
    description: "Iteratively reduce the array to a single value using a callback function",
    signature: "( array $array , callable $callback [, mixed $initial ]): mixed"
  },
  array_replace_recursive: {
    description: "Replaces elements from passed arrays into the first array recursively",
    signature: "( array $array1 [, array $... ]): array"
  },
  array_replace: {
    description: "Replaces elements from passed arrays into the first array",
    signature: "( array $array1 [, array $... ]): array"
  },
  array_reverse: {
    description: "Return an array with elements in reverse order",
    signature: "( array $array [, bool $preserve_keys ]): array"
  },
  array_search: {
    description: "Searches the array for a given value and returns the first corresponding key if successful",
    signature: "( mixed $needle , array $haystack [, bool $strict ]): mixed"
  },
  array_shift: {
    description: "Shift an element off the beginning of array",
    signature: "( array $array ): array"
  },
  array_slice: {
    description: "Extract a slice of the array",
    signature: "( array $array , int $offset [, int $length [, bool $preserve_keys ]]): array"
  },
  array_splice: {
    description: "Remove a portion of the array and replace it with something else",
    signature: "( array $input , int $offset [, int $length = count($input) [, mixed $replacement = array() ]]): array"
  },
  array_sum: {
    description: "Calculate the sum of values in an array",
    signature: "( array $array ): number"
  },
  array_udiff_assoc: {
    description: "Computes the difference of arrays with additional index check, compares data by a callback function",
    signature: "( array $array1 , array $array2 [, array $... , callable $value_compare_func ]): array"
  },
  array_udiff_uassoc: {
    description: "Computes the difference of arrays with additional index check, compares data and indexes by a callback function",
    signature: "( array $array1 , array $array2 [, array $... , callable $value_compare_func , callable $key_compare_func ]): array"
  },
  array_udiff: {
    description: "Computes the difference of arrays by using a callback function for data comparison",
    signature: "( array $array1 , array $array2 [, array $... , callable $value_compare_func ]): array"
  },
  array_uintersect_assoc: {
    description: "Computes the intersection of arrays with additional index check, compares data by a callback function",
    signature: "( array $array1 , array $array2 [, array $... , callable $value_compare_func ]): array"
  },
  array_uintersect_uassoc: {
    description: "Computes the intersection of arrays with additional index check, compares data and indexes by separate callback functions",
    signature: "( array $array1 , array $array2 [, array $... , callable $value_compare_func , callable $key_compare_func ]): array"
  },
  array_uintersect: {
    description: "Computes the intersection of arrays, compares data by a callback function",
    signature: "( array $array1 , array $array2 [, array $... , callable $value_compare_func ]): array"
  },
  array_unique: {
    description: "Removes duplicate values from an array",
    signature: "( array $array [, int $sort_flags = SORT_STRING ]): array"
  },
  array_unshift: {
    description: "Prepend one or more elements to the beginning of an array",
    signature: "( array $array [, mixed $... ]): int"
  },
  array_values: {
    description: "Return all the values of an array",
    signature: "( array $array ): array"
  },
  array_walk_recursive: {
    description: "Apply a user function recursively to every member of an array",
    signature: "( array $array , callable $callback [, mixed $userdata ]): bool"
  },
  array_walk: {
    description: "Apply a user supplied function to every member of an array",
    signature: "( array $array , callable $callback [, mixed $userdata ]): bool"
  },
  array: {
    description: "Create an array",
    signature: "([ mixed $... ]): array"
  },
  arsort: {
    description: "Sort an array in reverse order and maintain index association",
    signature: "( array $array [, int $sort_flags = SORT_REGULAR ]): bool"
  },
  asort: {
    description: "Sort an array and maintain index association",
    signature: "( array $array [, int $sort_flags = SORT_REGULAR ]): bool"
  },
  compact: {
    description: "Create array containing variables and their values",
    signature: "( mixed $varname1 [, mixed $... ]): array"
  },
  count: {
    description: "Count all elements in an array, or something in an object",
    signature: "( mixed $array_or_countable [, int $mode = COUNT_NORMAL ]): int"
  },
  current: {
    description: "Return the current element in an array",
    signature: "( array $array ): mixed"
  },
  each: {
    description: "Return the current key and value pair from an array and advance the array cursor",
    signature: "( array $array ): array"
  },
  end: {
    description: "Set the internal pointer of an array to its last element",
    signature: "( array $array ): mixed"
  },
  extract: {
    description: "Import variables into the current symbol table from an array",
    signature: "( array $array [, int $flags = EXTR_OVERWRITE [, string $prefix ]]): int"
  },
  in_array: {
    description: "Checks if a value exists in an array",
    signature: "( mixed $needle , array $haystack [, bool $strict ]): bool"
  },
  key_exists: {
    description: "Alias of array_key_exists"
  },
  key: {
    description: "Fetch a key from an array",
    signature: "( array $array ): mixed"
  },
  krsort: {
    description: "Sort an array by key in reverse order",
    signature: "( array $array [, int $sort_flags = SORT_REGULAR ]): bool"
  },
  ksort: {
    description: "Sort an array by key",
    signature: "( array $array [, int $sort_flags = SORT_REGULAR ]): bool"
  },
  list: {
    description: "Assign variables as if they were an array",
    signature: "( mixed $var1 [, mixed $... ]): array"
  },
  natcasesort: {
    description: 'Sort an array using a case insensitive "natural order" algorithm',
    signature: "( array $array ): bool"
  },
  natsort: {
    description: 'Sort an array using a "natural order" algorithm',
    signature: "( array $array ): bool"
  },
  next: {
    description: "Advance the internal pointer of an array",
    signature: "( array $array ): mixed"
  },
  pos: {
    description: "Alias of current"
  },
  prev: {
    description: "Rewind the internal array pointer",
    signature: "( array $array ): mixed"
  },
  range: {
    description: "Create an array containing a range of elements",
    signature: "( mixed $start , mixed $end [, number $step = 1 ]): array"
  },
  reset: {
    description: "Set the internal pointer of an array to its first element",
    signature: "( array $array ): mixed"
  },
  rsort: {
    description: "Sort an array in reverse order",
    signature: "( array $array [, int $sort_flags = SORT_REGULAR ]): bool"
  },
  shuffle: {
    description: "Shuffle an array",
    signature: "( array $array ): bool"
  },
  sizeof: {
    description: "Alias of count"
  },
  sort: {
    description: "Sort an array",
    signature: "( array $array [, int $sort_flags = SORT_REGULAR ]): bool"
  },
  uasort: {
    description: "Sort an array with a user-defined comparison function and maintain index association",
    signature: "( array $array , callable $value_compare_func ): bool"
  },
  uksort: {
    description: "Sort an array by keys using a user-defined comparison function",
    signature: "( array $array , callable $key_compare_func ): bool"
  },
  usort: {
    description: "Sort an array by values using a user-defined comparison function",
    signature: "( array $array , callable $value_compare_func ): bool"
  },
  __autoload: {
    description: "Attempt to load undefined class",
    signature: "( string $class ): void"
  },
  call_user_method_array: {
    description: "Call a user method given with an array of parameters",
    signature: "( string $method_name , object $obj , array $params ): mixed"
  },
  call_user_method: {
    description: "Call a user method on an specific object",
    signature: "( string $method_name , object $obj [, mixed $... ]): mixed"
  },
  class_alias: {
    description: "Creates an alias for a class",
    signature: "( string $original , string $alias [, bool $autoload ]): bool"
  },
  class_exists: {
    description: "Checks if the class has been defined",
    signature: "( string $class_name [, bool $autoload ]): bool"
  },
  get_called_class: {
    description: 'The "Late Static Binding" class name',
    signature: "(void): string"
  },
  get_class_methods: {
    description: "Gets the class methods' names",
    signature: "( mixed $class_name ): array"
  },
  get_class_vars: {
    description: "Get the default properties of the class",
    signature: "( string $class_name ): array"
  },
  get_class: {
    description: "Returns the name of the class of an object",
    signature: "([ object $object ]): string"
  },
  get_declared_classes: {
    description: "Returns an array with the name of the defined classes",
    signature: "(void): array"
  },
  get_declared_interfaces: {
    description: "Returns an array of all declared interfaces",
    signature: "(void): array"
  },
  get_declared_traits: {
    description: "Returns an array of all declared traits",
    signature: "(void): array"
  },
  get_object_vars: {
    description: "Gets the properties of the given object",
    signature: "( object $object ): array"
  },
  get_parent_class: {
    description: "Retrieves the parent class name for object or class",
    signature: "([ mixed $object ]): string"
  },
  interface_exists: {
    description: "Checks if the interface has been defined",
    signature: "( string $interface_name [, bool $autoload ]): bool"
  },
  is_a: {
    description: "Checks if the object is of this class or has this class as one of its parents",
    signature: "( mixed $object , string $class_name [, bool $allow_string ]): bool"
  },
  is_subclass_of: {
    description: "Checks if the object has this class as one of its parents or implements it",
    signature: "( mixed $object , string $class_name [, bool $allow_string ]): bool"
  },
  method_exists: {
    description: "Checks if the class method exists",
    signature: "( mixed $object , string $method_name ): bool"
  },
  property_exists: {
    description: "Checks if the object or class has a property",
    signature: "( mixed $class , string $property ): bool"
  },
  trait_exists: {
    description: "Checks if the trait exists",
    signature: "( string $traitname [, bool $autoload ]): bool"
  },
  ctype_alnum: {
    description: "Check for alphanumeric character(s)",
    signature: "( string $text ): string"
  },
  ctype_alpha: {
    description: "Check for alphabetic character(s)",
    signature: "( string $text ): string"
  },
  ctype_cntrl: {
    description: "Check for control character(s)",
    signature: "( string $text ): string"
  },
  ctype_digit: {
    description: "Check for numeric character(s)",
    signature: "( string $text ): string"
  },
  ctype_graph: {
    description: "Check for any printable character(s) except space",
    signature: "( string $text ): string"
  },
  ctype_lower: {
    description: "Check for lowercase character(s)",
    signature: "( string $text ): string"
  },
  ctype_print: {
    description: "Check for printable character(s)",
    signature: "( string $text ): string"
  },
  ctype_punct: {
    description: "Check for any printable character which is not whitespace or an   alphanumeric character",
    signature: "( string $text ): string"
  },
  ctype_space: {
    description: "Check for whitespace character(s)",
    signature: "( string $text ): string"
  },
  ctype_upper: {
    description: "Check for uppercase character(s)",
    signature: "( string $text ): string"
  },
  ctype_xdigit: {
    description: "Check for character(s) representing a hexadecimal digit",
    signature: "( string $text ): string"
  },
  filter_has_var: {
    description: "Checks if variable of specified type exists",
    signature: "( int $type , string $variable_name ): bool"
  },
  filter_id: {
    description: "Returns the filter ID belonging to a named filter",
    signature: "( string $filtername ): int"
  },
  filter_input_array: {
    description: "Gets external variables and optionally filters them",
    signature: "( int $type [, mixed $definition [, bool $add_empty ]]): mixed"
  },
  filter_input: {
    description: "Gets a specific external variable by name and optionally filters it",
    signature: "( int $type , string $variable_name [, int $filter = FILTER_DEFAULT [, mixed $options ]]): mixed"
  },
  filter_list: {
    description: "Returns a list of all supported filters",
    signature: "(void): array"
  },
  filter_var_array: {
    description: "Gets multiple variables and optionally filters them",
    signature: "( array $data [, mixed $definition [, bool $add_empty ]]): mixed"
  },
  filter_var: {
    description: "Filters a variable with a specified filter",
    signature: "( mixed $variable [, int $filter = FILTER_DEFAULT [, mixed $options ]]): mixed"
  },
  call_user_func_array: {
    description: "Call a callback with an array of parameters",
    signature: "( callable $callback , array $param_arr ): mixed"
  },
  call_user_func: {
    description: "Call the callback given by the first parameter",
    signature: "( callable $callback [, mixed $... ]): mixed"
  },
  create_function: {
    description: "Create an anonymous (lambda-style) function",
    signature: "( string $args , string $code ): string"
  },
  forward_static_call_array: {
    description: "Call a static method and pass the arguments as array",
    signature: "( callable $function , array $parameters ): mixed"
  },
  forward_static_call: {
    description: "Call a static method",
    signature: "( callable $function [, mixed $... ]): mixed"
  },
  func_get_arg: {
    description: "Return an item from the argument list",
    signature: "( int $arg_num ): mixed"
  },
  func_get_args: {
    description: "Returns an array comprising a function's argument list",
    signature: "(void): array"
  },
  func_num_args: {
    description: "Returns the number of arguments passed to the function",
    signature: "(void): int"
  },
  function_exists: {
    description: "Return TRUE if the given function has been defined",
    signature: "( string $function_name ): bool"
  },
  get_defined_functions: {
    description: "Returns an array of all defined functions",
    signature: "([ bool $exclude_disabled ]): array"
  },
  register_shutdown_function: {
    description: "Register a function for execution on shutdown",
    signature: "( callable $callback [, mixed $... ]): void"
  },
  register_tick_function: {
    description: "Register a function for execution on each tick",
    signature: "( callable $function [, mixed $... ]): bool"
  },
  unregister_tick_function: {
    description: "De-register a function for execution on each tick",
    signature: "( callable $function ): void"
  },
  boolval: {
    description: "Get the boolean value of a variable",
    signature: "( mixed $var ): boolean"
  },
  debug_zval_dump: {
    description: "Dumps a string representation of an internal zend value to output",
    signature: "( mixed $variable [, mixed $... ]): void"
  },
  doubleval: {
    description: "Alias of floatval"
  },
  empty: {
    description: "Determine whether a variable is empty",
    signature: "( mixed $var ): bool"
  },
  floatval: {
    description: "Get float value of a variable",
    signature: "( mixed $var ): float"
  },
  get_defined_vars: {
    description: "Returns an array of all defined variables",
    signature: "(void): array"
  },
  get_resource_type: {
    description: "Returns the resource type",
    signature: "( resource $handle ): string"
  },
  gettype: {
    description: "Get the type of a variable",
    signature: "( mixed $var ): string"
  },
  import_request_variables: {
    description: "Import GET/POST/Cookie variables into the global scope",
    signature: "( string $types [, string $prefix ]): bool"
  },
  intval: {
    description: "Get the integer value of a variable",
    signature: "( mixed $var [, int $base = 10 ]): integer"
  },
  is_array: {
    description: "Finds whether a variable is an array",
    signature: "( mixed $var ): bool"
  },
  is_bool: {
    description: "Finds out whether a variable is a boolean",
    signature: "( mixed $var ): bool"
  },
  is_callable: {
    description: "Verify that the contents of a variable can be called as a function",
    signature: "( mixed $var [, bool $syntax_only [, string $callable_name ]]): bool"
  },
  is_countable: {
    description: "Verify that the contents of a variable is a countable value",
    signature: "( mixed $var ): array"
  },
  is_double: {
    description: "Alias of is_float"
  },
  is_float: {
    description: "Finds whether the type of a variable is float",
    signature: "( mixed $var ): bool"
  },
  is_int: {
    description: "Find whether the type of a variable is integer",
    signature: "( mixed $var ): bool"
  },
  is_integer: {
    description: "Alias of is_int"
  },
  is_iterable: {
    description: "Verify that the contents of a variable is an iterable value",
    signature: "( mixed $var ): array"
  },
  is_long: {
    description: "Alias of is_int"
  },
  is_null: {
    description: "Finds whether a variable is NULL",
    signature: "( mixed $var ): bool"
  },
  is_numeric: {
    description: "Finds whether a variable is a number or a numeric string",
    signature: "( mixed $var ): bool"
  },
  is_object: {
    description: "Finds whether a variable is an object",
    signature: "( mixed $var ): bool"
  },
  is_real: {
    description: "Alias of is_float"
  },
  is_resource: {
    description: "Finds whether a variable is a resource",
    signature: "( mixed $var ): bool"
  },
  is_scalar: {
    description: "Finds whether a variable is a scalar",
    signature: "( mixed $var ): resource"
  },
  is_string: {
    description: "Find whether the type of a variable is string",
    signature: "( mixed $var ): bool"
  },
  isset: {
    description: "Determine if a variable is declared and is different than NULL",
    signature: "( mixed $var [, mixed $... ]): bool"
  },
  print_r: {
    description: "Prints human-readable information about a variable",
    signature: "( mixed $expression [, bool $return ]): mixed"
  },
  serialize: {
    description: "Generates a storable representation of a value",
    signature: "( mixed $value ): string"
  },
  settype: {
    description: "Set the type of a variable",
    signature: "( mixed $var , string $type ): bool"
  },
  strval: {
    description: "Get string value of a variable",
    signature: "( mixed $var ): string"
  },
  unserialize: {
    description: "Creates a PHP value from a stored representation",
    signature: "( string $str [, array $options ]): mixed"
  },
  unset: {
    description: "Unset a given variable",
    signature: "( mixed $var [, mixed $... ]): void"
  },
  var_dump: {
    description: "Dumps information about a variable",
    signature: "( mixed $expression [, mixed $... ]): string"
  },
  var_export: {
    description: "Outputs or returns a parsable string representation of a variable",
    signature: "( mixed $expression [, bool $return ]): mixed"
  },
  xmlrpc_decode_request: {
    description: "Decodes XML into native PHP types",
    signature: "( string $xml , string $method [, string $encoding ]): mixed"
  },
  xmlrpc_decode: {
    description: "Decodes XML into native PHP types",
    signature: '( string $xml [, string $encoding = "iso-8859-1" ]): mixed'
  },
  xmlrpc_encode_request: {
    description: "Generates XML for a method request",
    signature: "( string $method , mixed $params [, array $output_options ]): string"
  },
  xmlrpc_encode: {
    description: "Generates XML for a PHP value",
    signature: "( mixed $value ): string"
  },
  xmlrpc_get_type: {
    description: "Gets xmlrpc type for a PHP value",
    signature: "( mixed $value ): string"
  },
  xmlrpc_is_fault: {
    description: "Determines if an array value represents an XMLRPC fault",
    signature: "( array $arg ): bool"
  },
  xmlrpc_parse_method_descriptions: {
    description: "Decodes XML into a list of method descriptions",
    signature: "( string $xml ): array"
  },
  xmlrpc_server_add_introspection_data: {
    description: "Adds introspection documentation",
    signature: "( resource $server , array $desc ): int"
  },
  xmlrpc_server_call_method: {
    description: "Parses XML requests and call methods",
    signature: "( resource $server , string $xml , mixed $user_data [, array $output_options ]): string"
  },
  xmlrpc_server_create: {
    description: "Creates an xmlrpc server",
    signature: "(void): resource"
  },
  xmlrpc_server_destroy: {
    description: "Destroys server resources",
    signature: "( resource $server ): bool"
  },
  xmlrpc_server_register_introspection_callback: {
    description: "Register a PHP function to generate documentation",
    signature: "( resource $server , string $function ): bool"
  },
  xmlrpc_server_register_method: {
    description: "Register a PHP function to resource method matching method_name",
    signature: "( resource $server , string $method_name , string $function ): bool"
  },
  xmlrpc_set_type: {
    description: "Sets xmlrpc type, base64 or datetime, for a PHP string value",
    signature: "( string $value , string $type ): bool"
  },
  com_create_guid: {
    description: "Generate a globally unique identifier (GUID)",
    signature: "(void): string"
  },
  com_event_sink: {
    description: "Connect events from a COM object to a PHP object",
    signature: "( variant $comobject , object $sinkobject [, mixed $sinkinterface ]): bool"
  },
  com_get_active_object: {
    description: "Returns a handle to an already running instance of a COM object",
    signature: "( string $progid [, int $code_page ]): variant"
  },
  com_load_typelib: {
    description: "Loads a Typelib",
    signature: "( string $typelib_name [, bool $case_sensitive ]): bool"
  },
  com_message_pump: {
    description: "Process COM messages, sleeping for up to timeoutms milliseconds",
    signature: "([ int $timeoutms = 0 ]): bool"
  },
  com_print_typeinfo: {
    description: "Print out a PHP class definition for a dispatchable interface",
    signature: "( object $comobject [, string $dispinterface [, bool $wantsink ]]): bool"
  },
  variant_abs: {
    description: "Returns the absolute value of a variant",
    signature: "( mixed $val ): mixed"
  },
  variant_add: {
    description: '"Adds" two variant values together and returns the result',
    signature: "( mixed $left , mixed $right ): mixed"
  },
  variant_and: {
    description: "Performs a bitwise AND operation between two variants",
    signature: "( mixed $left , mixed $right ): mixed"
  },
  variant_cast: {
    description: "Convert a variant into a new variant object of another type",
    signature: "( variant $variant , int $type ): variant"
  },
  variant_cat: {
    description: "Concatenates two variant values together and returns the result",
    signature: "( mixed $left , mixed $right ): mixed"
  },
  variant_cmp: {
    description: "Compares two variants",
    signature: "( mixed $left , mixed $right [, int $lcid [, int $flags ]]): int"
  },
  variant_date_from_timestamp: {
    description: "Returns a variant date representation of a Unix timestamp",
    signature: "( int $timestamp ): variant"
  },
  variant_date_to_timestamp: {
    description: "Converts a variant date/time value to Unix timestamp",
    signature: "( variant $variant ): int"
  },
  variant_div: {
    description: "Returns the result from dividing two variants",
    signature: "( mixed $left , mixed $right ): mixed"
  },
  variant_eqv: {
    description: "Performs a bitwise equivalence on two variants",
    signature: "( mixed $left , mixed $right ): mixed"
  },
  variant_fix: {
    description: "Returns the integer portion of a variant",
    signature: "( mixed $variant ): mixed"
  },
  variant_get_type: {
    description: "Returns the type of a variant object",
    signature: "( variant $variant ): int"
  },
  variant_idiv: {
    description: "Converts variants to integers and then returns the result from dividing them",
    signature: "( mixed $left , mixed $right ): mixed"
  },
  variant_imp: {
    description: "Performs a bitwise implication on two variants",
    signature: "( mixed $left , mixed $right ): mixed"
  },
  variant_int: {
    description: "Returns the integer portion of a variant",
    signature: "( mixed $variant ): mixed"
  },
  variant_mod: {
    description: "Divides two variants and returns only the remainder",
    signature: "( mixed $left , mixed $right ): mixed"
  },
  variant_mul: {
    description: "Multiplies the values of the two variants",
    signature: "( mixed $left , mixed $right ): mixed"
  },
  variant_neg: {
    description: "Performs logical negation on a variant",
    signature: "( mixed $variant ): mixed"
  },
  variant_not: {
    description: "Performs bitwise not negation on a variant",
    signature: "( mixed $variant ): mixed"
  },
  variant_or: {
    description: "Performs a logical disjunction on two variants",
    signature: "( mixed $left , mixed $right ): mixed"
  },
  variant_pow: {
    description: "Returns the result of performing the power function with two variants",
    signature: "( mixed $left , mixed $right ): mixed"
  },
  variant_round: {
    description: "Rounds a variant to the specified number of decimal places",
    signature: "( mixed $variant , int $decimals ): mixed"
  },
  variant_set_type: {
    description: 'Convert a variant into another type "in-place"',
    signature: "( variant $variant , int $type ): void"
  },
  variant_set: {
    description: "Assigns a new value for a variant object",
    signature: "( variant $variant , mixed $value ): void"
  },
  variant_sub: {
    description: "Subtracts the value of the right variant from the left variant value",
    signature: "( mixed $left , mixed $right ): mixed"
  },
  variant_xor: {
    description: "Performs a logical exclusion on two variants",
    signature: "( mixed $left , mixed $right ): mixed"
  },
  libxml_clear_errors: {
    description: "Clear libxml error buffer",
    signature: "(void): void"
  },
  libxml_disable_entity_loader: {
    description: "Disable the ability to load external entities",
    signature: "([ bool $disable ]): bool"
  },
  libxml_get_errors: {
    description: "Retrieve array of errors",
    signature: "(void): array"
  },
  libxml_get_last_error: {
    description: "Retrieve last error from libxml",
    signature: "(void): LibXMLError"
  },
  libxml_set_external_entity_loader: {
    description: "Changes the default external entity loader",
    signature: "( callable $resolver_function ): bool"
  },
  libxml_set_streams_context: {
    description: "Set the streams context for the next libxml document load or write",
    signature: "( resource $streams_context ): void"
  },
  libxml_use_internal_errors: {
    description: "Disable libxml errors and allow user to fetch error information as needed",
    signature: "([ bool $use_errors ]): bool"
  },
  simplexml_import_dom: {
    description: "Get a SimpleXMLElement object from a DOM node",
    signature: '( DOMNode $node [, string $class_name = "SimpleXMLElement" ]): SimpleXMLElement'
  },
  simplexml_load_file: {
    description: "Interprets an XML file into an object",
    signature: '( string $filename [, string $class_name = "SimpleXMLElement" [, int $options = 0 [, string $ns = "" [, bool $is_prefix ]]]]): SimpleXMLElement'
  },
  simplexml_load_string: {
    description: "Interprets a string of XML into an object",
    signature: '( string $data [, string $class_name = "SimpleXMLElement" [, int $options = 0 [, string $ns = "" [, bool $is_prefix ]]]]): SimpleXMLElement'
  },
  utf8_decode: {
    description: "Converts a string with ISO-8859-1 characters encoded with UTF-8   to single-byte ISO-8859-1",
    signature: "( string $data ): string"
  },
  utf8_encode: {
    description: "Encodes an ISO-8859-1 string to UTF-8",
    signature: "( string $data ): string"
  },
  xml_error_string: {
    description: "Get XML parser error string",
    signature: "( int $code ): string"
  },
  xml_get_current_byte_index: {
    description: "Get current byte index for an XML parser",
    signature: "( resource $parser ): int"
  },
  xml_get_current_column_number: {
    description: "Get current column number for an XML parser",
    signature: "( resource $parser ): int"
  },
  xml_get_current_line_number: {
    description: "Get current line number for an XML parser",
    signature: "( resource $parser ): int"
  },
  xml_get_error_code: {
    description: "Get XML parser error code",
    signature: "( resource $parser ): int"
  },
  xml_parse_into_struct: {
    description: "Parse XML data into an array structure",
    signature: "( resource $parser , string $data , array $values [, array $index ]): int"
  },
  xml_parse: {
    description: "Start parsing an XML document",
    signature: "( resource $parser , string $data [, bool $is_final ]): int"
  },
  xml_parser_create_ns: {
    description: "Create an XML parser with namespace support",
    signature: '([ string $encoding [, string $separator = ":" ]]): resource'
  },
  xml_parser_create: {
    description: "Create an XML parser",
    signature: "([ string $encoding ]): resource"
  },
  xml_parser_free: {
    description: "Free an XML parser",
    signature: "( resource $parser ): bool"
  },
  xml_parser_get_option: {
    description: "Get options from an XML parser",
    signature: "( resource $parser , int $option ): mixed"
  },
  xml_parser_set_option: {
    description: "Set options in an XML parser",
    signature: "( resource $parser , int $option , mixed $value ): bool"
  },
  xml_set_character_data_handler: {
    description: "Set up character data handler",
    signature: "( resource $parser , callable $handler ): bool"
  },
  xml_set_default_handler: {
    description: "Set up default handler",
    signature: "( resource $parser , callable $handler ): bool"
  },
  xml_set_element_handler: {
    description: "Set up start and end element handlers",
    signature: "( resource $parser , callable $start_element_handler , callable $end_element_handler ): bool"
  },
  xml_set_end_namespace_decl_handler: {
    description: "Set up end namespace declaration handler",
    signature: "( resource $parser , callable $handler ): bool"
  },
  xml_set_external_entity_ref_handler: {
    description: "Set up external entity reference handler",
    signature: "( resource $parser , callable $handler ): bool"
  },
  xml_set_notation_decl_handler: {
    description: "Set up notation declaration handler",
    signature: "( resource $parser , callable $handler ): bool"
  },
  xml_set_object: {
    description: "Use XML Parser within an object",
    signature: "( resource $parser , object $object ): bool"
  },
  xml_set_processing_instruction_handler: {
    description: "Set up processing instruction (PI) handler",
    signature: "( resource $parser , callable $handler ): bool"
  },
  xml_set_start_namespace_decl_handler: {
    description: "Set up start namespace declaration handler",
    signature: "( resource $parser , callable $handler ): bool"
  },
  xml_set_unparsed_entity_decl_handler: {
    description: "Set up unparsed entity declaration handler",
    signature: "( resource $parser , callable $handler ): bool"
  },
  xmlwriter_end_attribute: {
    description: "End attribute",
    signature: "( resource $xmlwriter ): bool"
  },
  xmlwriter_end_cdata: {
    description: "End current CDATA",
    signature: "( resource $xmlwriter ): bool"
  },
  xmlwriter_end_comment: {
    description: "Create end comment",
    signature: "( resource $xmlwriter ): bool"
  },
  xmlwriter_end_document: {
    description: "End current document",
    signature: "( resource $xmlwriter ): bool"
  },
  xmlwriter_end_dtd_attlist: {
    description: "End current DTD AttList",
    signature: "( resource $xmlwriter ): bool"
  },
  xmlwriter_end_dtd_element: {
    description: "End current DTD element",
    signature: "( resource $xmlwriter ): bool"
  },
  xmlwriter_end_dtd_entity: {
    description: "End current DTD Entity",
    signature: "( resource $xmlwriter ): bool"
  },
  xmlwriter_end_dtd: {
    description: "End current DTD",
    signature: "( resource $xmlwriter ): bool"
  },
  xmlwriter_end_element: {
    description: "End current element",
    signature: "( resource $xmlwriter ): bool"
  },
  xmlwriter_end_pi: {
    description: "End current PI",
    signature: "( resource $xmlwriter ): bool"
  },
  xmlwriter_flush: {
    description: "Flush current buffer",
    signature: "([ bool $empty , resource $xmlwriter ]): mixed"
  },
  xmlwriter_full_end_element: {
    description: "End current element",
    signature: "( resource $xmlwriter ): bool"
  },
  xmlwriter_open_memory: {
    description: "Create new xmlwriter using memory for string output",
    signature: "(void): resource"
  },
  xmlwriter_open_uri: {
    description: "Create new xmlwriter using source uri for output",
    signature: "( string $uri ): resource"
  },
  xmlwriter_output_memory: {
    description: "Returns current buffer",
    signature: "([ bool $flush , resource $xmlwriter ]): string"
  },
  xmlwriter_set_indent_string: {
    description: "Set string used for indenting",
    signature: "( string $indentString , resource $xmlwriter ): bool"
  },
  xmlwriter_set_indent: {
    description: "Toggle indentation on/off",
    signature: "( bool $indent , resource $xmlwriter ): bool"
  },
  xmlwriter_start_attribute_ns: {
    description: "Create start namespaced attribute",
    signature: "( string $prefix , string $name , string $uri , resource $xmlwriter ): bool"
  },
  xmlwriter_start_attribute: {
    description: "Create start attribute",
    signature: "( string $name , resource $xmlwriter ): bool"
  }