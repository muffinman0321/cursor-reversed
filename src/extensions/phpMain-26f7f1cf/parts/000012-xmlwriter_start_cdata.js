xmlwriter_start_cdata: {
    description: "Create start CDATA tag",
    signature: "( resource $xmlwriter ): bool"
  },
  xmlwriter_start_comment: {
    description: "Create start comment",
    signature: "( resource $xmlwriter ): bool"
  },
  xmlwriter_start_document: {
    description: "Create document tag",
    signature: "([ string $version = 1.0 [, string $encoding [, string $standalone , resource $xmlwriter ]]]): bool"
  },
  xmlwriter_start_dtd_attlist: {
    description: "Create start DTD AttList",
    signature: "( string $name , resource $xmlwriter ): bool"
  },
  xmlwriter_start_dtd_element: {
    description: "Create start DTD element",
    signature: "( string $qualifiedName , resource $xmlwriter ): bool"
  },
  xmlwriter_start_dtd_entity: {
    description: "Create start DTD Entity",
    signature: "( string $name , bool $isparam , resource $xmlwriter ): bool"
  },
  xmlwriter_start_dtd: {
    description: "Create start DTD tag",
    signature: "( string $qualifiedName [, string $publicId [, string $systemId , resource $xmlwriter ]]): bool"
  },
  xmlwriter_start_element_ns: {
    description: "Create start namespaced element tag",
    signature: "( string $prefix , string $name , string $uri , resource $xmlwriter ): bool"
  },
  xmlwriter_start_element: {
    description: "Create start element tag",
    signature: "( string $name , resource $xmlwriter ): bool"
  },
  xmlwriter_start_pi: {
    description: "Create start PI tag",
    signature: "( string $target , resource $xmlwriter ): bool"
  },
  xmlwriter_text: {
    description: "Write text",
    signature: "( string $content , resource $xmlwriter ): bool"
  },
  xmlwriter_write_attribute_ns: {
    description: "Write full namespaced attribute",
    signature: "( string $prefix , string $name , string $uri , string $content , resource $xmlwriter ): bool"
  },
  xmlwriter_write_attribute: {
    description: "Write full attribute",
    signature: "( string $name , string $value , resource $xmlwriter ): bool"
  },
  xmlwriter_write_cdata: {
    description: "Write full CDATA tag",
    signature: "( string $content , resource $xmlwriter ): bool"
  },
  xmlwriter_write_comment: {
    description: "Write full comment tag",
    signature: "( string $content , resource $xmlwriter ): bool"
  },
  xmlwriter_write_dtd_attlist: {
    description: "Write full DTD AttList tag",
    signature: "( string $name , string $content , resource $xmlwriter ): bool"
  },
  xmlwriter_write_dtd_element: {
    description: "Write full DTD element tag",
    signature: "( string $name , string $content , resource $xmlwriter ): bool"
  },
  xmlwriter_write_dtd_entity: {
    description: "Write full DTD Entity tag",
    signature: "( string $name , string $content , bool $pe , string $pubid , string $sysid , string $ndataid , resource $xmlwriter ): bool"
  },
  xmlwriter_write_dtd: {
    description: "Write full DTD tag",
    signature: "( string $name [, string $publicId [, string $systemId [, string $subset , resource $xmlwriter ]]]): bool"
  },
  xmlwriter_write_element_ns: {
    description: "Write full namespaced element tag",
    signature: "( string $prefix , string $name , string $uri [, string $content , resource $xmlwriter ]): bool"
  },
  xmlwriter_write_element: {
    description: "Write full element tag",
    signature: "( string $name [, string $content , resource $xmlwriter ]): bool"
  },
  xmlwriter_write_pi: {
    description: "Writes a PI",
    signature: "( string $target , string $content , resource $xmlwriter ): bool"
  },
  xmlwriter_write_raw: {
    description: "Write a raw XML text",
    signature: "( string $content , resource $xmlwriter ): bool"
  }