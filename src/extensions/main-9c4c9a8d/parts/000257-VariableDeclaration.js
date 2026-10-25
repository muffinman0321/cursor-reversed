const PullRequestPathCodeowners = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.PullRequestPathCodeowners", () => [{
      no: 1,
      name: "path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "owners",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.GetPullRequestCodeownersResponse
     */
    const GetPullRequestCodeownersResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetPullRequestCodeownersResponse", () => [{
      no: 1,
      name: "entries",
      kind: "message",
      T: PullRequestPathCodeowners,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.StreamPullRequestUpdatesRequest
     */
    const StreamPullRequestUpdatesRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.StreamPullRequestUpdatesRequest", () => [{
      no: 1,
      name: "pr_urls",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }]);

    /**
     * Pushed when a watched PR's backend cache changed; carries no PR contents.
     *
     * @generated from message aiserver.v1.PullRequestUpdatedNotification
     */
    const PullRequestUpdatedNotification = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.PullRequestUpdatedNotification", () => [{
      no: 1,
      name: "pr_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "metadata_changed",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * Keepalive frame so the stream (and any HTTP/1.1 bridge / load balancer idle
     * timer) stays open between updates. Carries no data.
     *
     * @generated from message aiserver.v1.PullRequestUpdatesHeartbeat
     */
    const PullRequestUpdatesHeartbeat = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.PullRequestUpdatesHeartbeat", []);

    /**
     * @generated from message aiserver.v1.PullRequestUpdatedEvent
     */
    const PullRequestUpdatedEvent = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.PullRequestUpdatedEvent", () => [{
      no: 1,
      name: "updated",
      kind: "message",
      T: PullRequestUpdatedNotification,
      oneof: "event"
    }, {
      no: 2,
      name: "heartbeat",
      kind: "message",
      T: PullRequestUpdatesHeartbeat,
      oneof: "event"
    }]);

    /**
     * @generated from message aiserver.v1.GetPullRequestCheckLogExcerptResponse
     */
    const GetPullRequestCheckLogExcerptResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetPullRequestCheckLogExcerptResponse", () => [{
      no: 1,
      name: "status",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(CheckLogExcerptStatus)
    }, {
      no: 2,
      name: "excerpt",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "total_bytes",
      kind: "scalar",
      T: 4 /* ScalarType.UINT64 */
    }, {
      no: 4,
      name: "truncated",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 5,
      name: "message",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);