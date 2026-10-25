const AnygressPodDenyRule = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("anyrun.v1.AnygressPodDenyRule", () => [{
      no: 1,
      name: "verb",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message anyrun.v1.AnygressPodDenyRuleList
     */
    const AnygressPodDenyRuleList = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("anyrun.v1.AnygressPodDenyRuleList", () => [{
      no: 1,
      name: "rules",
      kind: "message",
      T: AnygressPodDenyRule,
      repeated: true
    }]);

    /**
     * Per-pod deny-only overlay applied by runner-daemon through node-local anygress.
     *
     * @generated from message anyrun.v1.AnygressPerPodDenyRules
     */
    const AnygressPerPodDenyRules = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("anyrun.v1.AnygressPerPodDenyRules", () => [{
      no: 1,
      name: "denies",
      kind: "map",
      K: 9 /* ScalarType.STRING */,
      V: {
        kind: "message",
        T: AnygressPodDenyRuleList
      }
    }]);

    /**
     * @generated from message anyrun.v1.AnygressLocalPodDenyRules
     */
    const AnygressLocalPodDenyRules = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("anyrun.v1.AnygressLocalPodDenyRules", () => [{
      no: 1,
      name: "version",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */
    }, {
      no: 2,
      name: "pod_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "deny_rules",
      kind: "message",
      T: AnygressPerPodDenyRules
    }]);

    /**
     * Common request fields for creating pods
     *
     * @generated from message anyrun.v1.DevContainerSpec
     */
    const DevContainerSpec = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("anyrun.v1.DevContainerSpec", () => [{
      no: 5,
      name: "name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 23,
      name: "platform",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 6,
      name: "deletion_timestamp",
      kind: "scalar",
      T: 4 /* ScalarType.UINT64 */,
      opt: true
    }, {
      no: 14,
      name: "hibernation_timestamp",
      kind: "scalar",
      T: 4 /* ScalarType.UINT64 */,
      opt: true
    }, {
      no: 7,
      name: "pod_labels",
      kind: "map",
      K: 9 /* ScalarType.STRING */,
      V: {
        kind: "scalar",
        T: 9 /* ScalarType.STRING */
      }
    }, {
      no: 8,
      name: "node_labels",
      kind: "map",
      K: 9 /* ScalarType.STRING */,
      V: {
        kind: "scalar",
        T: 9 /* ScalarType.STRING */
      }
    }, {
      no: 27,
      name: "low_cardinality_pod_labels",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 9,
      name: "requests",
      kind: "message",
      T: ResourceRequests
    }, {
      no: 16,
      name: "hibernated_requests",
      kind: "message",
      T: ResourceRequests
    }, {
      no: 10,
      name: "limits",
      kind: "message",
      T: ResourceLimits
    }, {
      no: 13,
      name: "cache",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 20,
      name: "enable_base_container_cache",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 18,
      name: "enable_checkpoint_read",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 19,
      name: "enable_checkpoint_write",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 17,
      name: "blob_storage_format",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(BlobStorageFormat)
    }, {
      no: 15,
      name: "cache_tag",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 21,
      name: "workload",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 12,
      name: "config",
      kind: "message",
      T: DevContainerConfig
    }, {
      no: 22,
      name: "persist_config",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 24,
      name: "expected_fork_count",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */,
      opt: true
    }, {
      no: 26,
      name: "egress_policy",
      kind: "message",
      T: EgressPolicy,
      opt: true
    }, {
      no: 28,
      name: "anygress_per_pod_deny_rules",
      kind: "message",
      T: AnygressPerPodDenyRules,
      opt: true
    }, {
      no: 32,
      name: "anti_affinity_tags",
      kind: "message",
      T: AntiAffinityTags,
      opt: true
    }, {
      no: 35,
      name: "v4_root_archive_options",
      kind: "message",
      T: V4RootArchiveOptions,
      opt: true
    }, {
      no: 38,
      name: "enable_writable_ublk_eager_hydrate",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 40,
      name: "cold_after_ms",
      kind: "scalar",
      T: 4 /* ScalarType.UINT64 */,
      opt: true
    }, {
      no: 41,
      name: "extra_drives",
      kind: "message",
      T: ExtraDrive,
      repeated: true
    }, {
      no: 42,
      name: "block_v1_options",
      kind: "message",
      T: BlockV1Options,
      opt: true
    }]);

    /**
     * @generated from message anyrun.v1.AntiAffinityTags
     */
    const AntiAffinityTags = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("anyrun.v1.AntiAffinityTags", () => [{
      no: 1,
      name: "tags",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }]);

    /**
     * @generated from message anyrun.v1.DevContainerEnv
     */
    const DevContainerEnv = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("anyrun.v1.DevContainerEnv", () => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "inline",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      oneof: "value"
    }, {
      no: 3,
      name: "encrypted",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      oneof: "value"
    }, {
      no: 4,
      name: "value_hash",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * External monolithic snapshot from another cluster, resolved by the caller
     * with a presigned URL. BLOCK_V1 is invalid here: foreign manifests and chunk
     * capabilities must pass through the explicit import stream before pod start.
     *
     * @generated from message anyrun.v1.ExternalSnapshot
     */
    const ExternalSnapshot = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("anyrun.v1.ExternalSnapshot", () => [{
      no: 1,
      name: "snapshot_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "presigned_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "image_metadata",
      kind: "message",
      T: ImageMetadata
    }, {
      no: 4,
      name: "blob_storage_format",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(BlobStorageFormat)
    }, {
      no: 5,
      name: "node_machine_type",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 6,
      name: "cpu_baseline_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 7,
      name: "usage_stats",
      kind: "message",
      T: SnapshotUsageStats,
      opt: true
    }, {
      no: 8,
      name: "v4_root_archive_options",
      kind: "message",
      T: V4RootArchiveOptions,
      opt: true
    }]);

    /**
     * Docker image archive in `docker save` format. The runner daemon downloads
     * `url` and imports it directly into the guest Docker daemon under `registry_reference`.
     *
     * @generated from message anyrun.v1.DockerArchiveImage
     */
    const DockerArchiveImage = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("anyrun.v1.DockerArchiveImage", () => [{
      no: 1,
      name: "url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "registry_reference",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * Disk image a WINDOWS_GUEST pod boots from, identified by `sha256`, the digest
     * in its name. For a qcow2 golden (`<sha256>.qcow2`) the runner daemon fetches
     * `url` on first use, verifies `sha256`, and keeps it content-addressed on the
     * node; each pod boots a qcow2 overlay over it. A V5 image (`<sha256>.v5`) is
     * served as a writable UBLK root over `url`, without a fetch.
     *
     * The manager resolves this from `windows_disk_url`; it is not accepted from
     * clients, which never state a digest of their own.
     *
     * @generated from message anyrun.v1.WindowsDiskImage
     */
    const WindowsDiskImage = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("anyrun.v1.WindowsDiskImage", () => [{
      no: 1,
      name: "url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "sha256",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * One object the node fetches with its own credentials. The bucket must be
     * readable by the node role and in the node's region. https:// is refused;
     * only s3://bucket/key is accepted.
     *
     * @generated from message anyrun.v1.S3ObjectSource
     */
    const S3ObjectSource = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("anyrun.v1.S3ObjectSource", () => [{
      no: 1,
      name: "url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "sha256",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * Port of dev-containers/src/dev_container_config.rs
     * Immutable V5 drive snapshot in the regional Firecracker artifacts bucket
     * (`anysphere-anyrun-firecracker-artifacts-<region>`). `path` is a write-once
     * key relative to that bucket's `static-snapshots/` prefix, for example
     * `universal-default-9c7f90d-amd64.v5`. A new image uses a new path.
     * Do not include the bucket, an `s3://` URL, or the `static-snapshots/` prefix.
     * The daemon picks the bucket for its own region and attaches the object
     * through the same lazy runtime-artifact reader as other bucket objects.
     * Image config is the sibling with `.v5` replaced by `.image-config.json`.
     *
     * @generated from message anyrun.v1.StaticSnapshot
     */
    const StaticSnapshot = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("anyrun.v1.StaticSnapshot", () => [{
      no: 1,
      name: "path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * next free id: 44
     *
     * @generated from message anyrun.v1.DevContainerConfig
     */
    const DevContainerConfig = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("anyrun.v1.DevContainerConfig", () => [{
      no: 16,
      name: "tar_gzip_url",
      kind: "message",
      T: TarGzipUrlSourceReference,
      oneof: "source"
    }, {
      no: 22,
      name: "noop",
      kind: "message",
      T: NoopSourceReference,
      oneof: "source"
    }, {
      no: 31,
      name: "multi",
      kind: "message",
      T: MultiSourceReference,
      oneof: "source"
    }, {
      no: 4,
      name: "registry_reference",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      oneof: "image"
    }, {
      no: 5,
      name: "snapshot_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      oneof: "image"
    }, {
      no: 6,
      name: "build",
      kind: "message",
      T: Build,
      oneof: "image"
    }, {
      no: 27,
      name: "external_snapshot",
      kind: "message",
      T: ExternalSnapshot,
      oneof: "image"
    }, {
      no: 28,
      name: "checkpoint_group_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      oneof: "image"
    }, {
      no: 32,
      name: "registry_reference_alias",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(DevContainerConfig_RegistryReferenceAlias),
      oneof: "image"
    }, {
      no: 33,
      name: "inline_build",
      kind: "message",
      T: InlineBuild,
      oneof: "image"
    }, {
      no: 38,
      name: "docker_archive",
      kind: "message",
      T: DockerArchiveImage,
      oneof: "image"
    }, {
      no: 42,
      name: "windows_disk_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      oneof: "image"
    }, {
      no: 41,
      name: "windows_disk",
      kind: "message",
      T: WindowsDiskImage,
      oneof: "image"
    }, {
      no: 43,
      name: "static_snapshot",
      kind: "message",
      T: StaticSnapshot,
      oneof: "image"
    }, {
      no: 7,
      name: "workspace_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      oneof: "workspace"
    }, {
      no: 18,
      name: "workdir_relative_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      oneof: "workspace"
    }, {
      no: 19,
      name: "prepare_commands_tag",
      kind: "scalar",
      T: 12 /* ScalarType.BYTES */,
      opt: true
    }, {
      no: 8,
      name: "prepare_commands",
      kind: "message",
      T: DevContainerExecCommand,
      repeated: true
    }, {
      no: 20,
      name: "install_commands_tag",
      kind: "scalar",
      T: 12 /* ScalarType.BYTES */,
      opt: true
    }, {
      no: 9,
      name: "install_commands",
      kind: "message",
      T: DevContainerExecCommand,
      repeated: true
    }, {
      no: 24,
      name: "verify_commands_tag",
      kind: "scalar",
      T: 12 /* ScalarType.BYTES */,
      opt: true
    }, {
      no: 25,
      name: "verify_commands",
      kind: "message",
      T: DevContainerExecCommand,
      repeated: true
    }, {
      no: 21,
      name: "start_commands_tag",
      kind: "scalar",
      T: 12 /* ScalarType.BYTES */,
      opt: true
    }, {
      no: 10,
      name: "start_commands",
      kind: "message",
      T: DevContainerExecCommand,
      repeated: true
    }, {
      no: 11,
      name: "ports",
      kind: "message",
      T: PortDefinition,
      repeated: true
    }, {
      no: 26,
      name: "default_port_config",
      kind: "message",
      T: DefaultPortConfig,
      opt: true
    }, {
      no: 12,
      name: "user",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 13,
      name: "env",
      kind: "message",
      T: DevContainerEnv,
      repeated: true
    }, {
      no: 14,
      name: "shell",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 17,
      name: "privileged",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 29,
      name: "build_container",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 23,
      name: "checkpoint_threshold_ms",
      kind: "scalar",
      T: 4 /* ScalarType.UINT64 */,
      opt: true
    }, {
      no: 30,
      name: "enable_cgroup_subtree_control",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 34,
      name: "enable_checkpoint_scratch_drive",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 35,
      name: "blob_client_resilience_enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 36,
      name: "skip_workspace_source_checkout",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 37,
      name: "container_runtime",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(ContainerRuntime)
    }, {
      no: 39,
      name: "firecracker_version",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(FirecrackerVersion)
    }, {
      no: 40,
      name: "hostname",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from enum anyrun.v1.DevContainerConfig.RegistryReferenceAlias
     */
    const DevContainerConfig_RegistryReferenceAlias = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("anyrun.v1.DevContainerConfig.RegistryReferenceAlias", [{
      no: 0,
      name: "REGISTRY_REFERENCE_ALIAS_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "REGISTRY_REFERENCE_ALIAS_BUILDER",
      localName: "BUILDER"
    }]);

    /**
     * Build configuration for creating a container from Dockerfile
     *
     * @generated from message anyrun.v1.Build
     */
    const Build = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("anyrun.v1.Build", () => [{
      no: 1,
      name: "dockerfile",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "context",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * Build configuration for creating a container from inline Dockerfile contents.
     * This is consumed by backend-controlled Docker build flows and should be
     * converted to a checkpoint_group_id before direct Anyrun pod creation.
     *
     * @generated from message anyrun.v1.InlineBuild
     */
    const InlineBuild = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("anyrun.v1.InlineBuild", () => [{
      no: 1,
      name: "dockerfile_contents",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "context",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * A BuildKit secret forwarded to `docker buildx build --secret`. `name` is the BuildKit secret id.
     *
     * @generated from message anyrun.v1.DockerBuildSecretEntry
     */
    const DockerBuildSecretEntry = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("anyrun.v1.DockerBuildSecretEntry", () => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "inline",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      oneof: "value"
    }, {
      no: 3,
      name: "encrypted",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      oneof: "value"
    }, {
      no: 4,
      name: "value_hash",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message anyrun.v1.DockerBuildConfig
     */
    const DockerBuildConfig = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("anyrun.v1.DockerBuildConfig", () => [{
      no: 1,
      name: "dockerfile",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "context",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "user",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "registry_cache_ref",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 5,
      name: "cache_registry_credentials",
      kind: "message",
      T: RegistryCredentials
    }, {
      no: 6,
      name: "build_secrets",
      kind: "message",
      T: DockerBuildSecretEntry,
      repeated: true
    }, {
      no: 7,
      name: "cache_from_refs",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }]);

    /**
     * @generated from message anyrun.v1.RegistryCredentials
     */
    const RegistryCredentials = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("anyrun.v1.RegistryCredentials", () => [{
      no: 1,
      name: "registry_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "username",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "password",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message anyrun.v1.DockerImageRef
     */
    const DockerImageRef = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("anyrun.v1.DockerImageRef", () => [{
      no: 1,
      name: "registry_reference",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message anyrun.v1.DockerBuildResult
     */
    const DockerBuildResult = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("anyrun.v1.DockerBuildResult", () => [{
      no: 1,
      name: "image",
      kind: "message",
      T: DockerImageRef
    }]);

    /**
     * @generated from message anyrun.v1.DockerImageBuildEvent
     */
    const DockerImageBuildEvent = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("anyrun.v1.DockerImageBuildEvent", () => [{
      no: 1,
      name: "creation_timestamp",
      kind: "scalar",
      T: 4 /* ScalarType.UINT64 */
    }, {
      no: 2,
      name: "queued",
      kind: "message",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.Empty,
      oneof: "payload"
    }, {
      no: 3,
      name: "started",
      kind: "message",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.Empty,
      oneof: "payload"
    }, {
      no: 4,
      name: "build_status_message",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      oneof: "payload"
    }, {
      no: 5,
      name: "build_step_started",
      kind: "message",
      T: _pod_event_pb_js__WEBPACK_IMPORTED_MODULE_2__.BuildStepStarted,
      oneof: "payload"
    }, {
      no: 6,
      name: "build_status_line",
      kind: "message",
      T: _pod_event_pb_js__WEBPACK_IMPORTED_MODULE_2__.BuildStatusLine,
      oneof: "payload"
    }, {
      no: 7,
      name: "internal_build_message",
      kind: "message",
      T: _pod_event_pb_js__WEBPACK_IMPORTED_MODULE_2__.InternalBuildMessage,
      oneof: "payload"
    }, {
      no: 8,
      name: "error",
      kind: "message",
      T: _pod_event_pb_js__WEBPACK_IMPORTED_MODULE_2__.PodErrorEvent,
      oneof: "payload"
    }, {
      no: 9,
      name: "completed",
      kind: "message",
      T: DockerBuildResult,
      oneof: "payload"
    }, {
      no: 10,
      name: "build_exit_code",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      oneof: "payload"
    }]);

    /**
     * Egress network policy for a pod.
     * Determines which outbound destinations are allowed.
     *
     * @generated from message anyrun.v1.EgressPolicy
     */
    const EgressPolicy = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("anyrun.v1.EgressPolicy", () => [{
      no: 1,
      name: "allow_all",
      kind: "message",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.Empty,
      oneof: "policy"
    }, {
      no: 2,
      name: "restricted",
      kind: "message",
      T: EgressRestricted,
      oneof: "policy"
    }, {
      no: 3,
      name: "scm",
      kind: "message",
      T: ScmConfig,
      repeated: true
    }, {
      no: 4,
      name: "use_scm_egress_config",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 5,
      name: "http_proxy",
      kind: "message",
      T: EgressProxyRule,
      repeated: true
    }]);

    /**
     * One upstream-proxy rule inside an EgressPolicy.
     *
     * @generated from message anyrun.v1.EgressProxyRule
     */
    const EgressProxyRule = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("anyrun.v1.EgressProxyRule", () => [{
      no: 1,
      name: "hosts",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 2,
      name: "proxy_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "auth",
      kind: "message",
      T: EgressProxyAuth,
      opt: true
    }, {
      no: 4,
      name: "connect_headers",
      kind: "map",
      K: 9 /* ScalarType.STRING */,
      V: {
        kind: "scalar",
        T: 9 /* ScalarType.STRING */
      }
    }]);

    /**
     * Proxy authentication source for an EgressProxyRule. The oneof makes the
     * sources mutually exclusive: a rule authenticates with exactly one of
     * oidc, basic, bearer, or raw.
     *
     * @generated from message anyrun.v1.EgressProxyAuth
     */
    const EgressProxyAuth = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("anyrun.v1.EgressProxyAuth", () => [{
      no: 1,
      name: "oidc",
      kind: "message",
      T: OidcEgressProxyAuth,
      oneof: "source"
    }, {
      no: 2,
      name: "basic",
      kind: "message",
      T: BasicEgressProxyAuth,
      oneof: "source"
    }, {
      no: 3,
      name: "bearer",
      kind: "message",
      T: BearerEgressProxyAuth,
      oneof: "source"
    }, {
      no: 4,
      name: "raw",
      kind: "message",
      T: RawEgressProxyAuth,
      oneof: "source"
    }]);

    /**
     * Static Basic proxy authentication: the egress proxy sends
     * `Proxy-Authorization: Basic base64(username:password)` on the upstream
     * CONNECT (e.g. a commercial vendor proxy such as Brightdata). The credential
     * is rendered only into the host-side egress proxy config — never into the
     * guest — and is redacted from debug output; like every authenticated rule,
     * relay or credential failure fails closed.
     *
     * @generated from message anyrun.v1.BasicEgressProxyAuth
     */
    const BasicEgressProxyAuth = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("anyrun.v1.BasicEgressProxyAuth", () => [{
      no: 1,
      name: "username",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "password",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * Static Bearer proxy authentication: the egress proxy sends
     * `Proxy-Authorization: Bearer <token>` on the upstream CONNECT with a static
     * token configured on the policy (like `basic`, and unlike `oidc`, no token
     * is minted — there is nothing to refresh on a 407, so the proxy's rejection
     * is final and the downstream connection fails closed). The token is rendered
     * only into the host-side egress proxy config — never into the guest — and is
     * redacted from debug output.
     *
     * @generated from message anyrun.v1.BearerEgressProxyAuth
     */
    const BearerEgressProxyAuth = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("anyrun.v1.BearerEgressProxyAuth", () => [{
      no: 1,
      name: "token",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * Raw proxy authentication: the egress proxy sends the configured value
     * verbatim as `Proxy-Authorization: <value>` on the upstream CONNECT, for
     * proxies whose auth scheme has no dedicated source here (e.g. Fastly's
     * TLS-terminating HTTP privacy proxy expects
     * `Proxy-Authorization: PrivacyToken token=<token>`, so value would be
     * `PrivacyToken token=<token>`). The credential is static (like `basic` and
     * `bearer`, nothing is minted — there is nothing to refresh on a 407, so the
     * proxy's rejection is final and the downstream connection fails closed).
     * The value is rendered only into the host-side egress proxy config — never
     * into the guest — and is redacted from debug output.
     *
     * @generated from message anyrun.v1.RawEgressProxyAuth
     */
    const RawEgressProxyAuth = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("anyrun.v1.RawEgressProxyAuth", () => [{
      no: 1,
      name: "value",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * OIDC-sourced proxy authentication: the runner daemon mints short-lived
     * audience-bound identity tokens for the pod (via the cloud-agent identity
     * issuer) and the egress proxy sends them as `Proxy-Authorization: Bearer`.
     * Tokens live only in host memory; they are never written into the guest or
     * onto disk.
     *
     * @generated from message anyrun.v1.OidcEgressProxyAuth
     */
    const OidcEgressProxyAuth = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("anyrun.v1.OidcEgressProxyAuth", () => [{
      no: 1,
      name: "audience",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "sub_claim",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * Restricted egress: only explicitly whitelisted destinations are allowed.
     *
     * @generated from message anyrun.v1.EgressRestricted
     */
    const EgressRestricted = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("anyrun.v1.EgressRestricted", () => [{
      no: 1,
      name: "allowed_domains",
      kind: "message",
      T: AllowedDomain,
      repeated: true
    }, {
      no: 2,
      name: "allowed_tcp_destinations",
      kind: "message",
      T: AllowedTcpDestination,
      repeated: true
    }]);

    /**
     * A domain allowed for egress. In the future this will also carry
     * per-domain settings like ports and headers.
     *
     * @generated from message anyrun.v1.AllowedDomain
     */
    const AllowedDomain = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("anyrun.v1.AllowedDomain", () => [{
      no: 1,
      name: "domain",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * A raw TCP destination allowed for egress.
     *
     * @generated from message anyrun.v1.AllowedTcpDestination
     */
    const AllowedTcpDestination = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("anyrun.v1.AllowedTcpDestination", () => [{
      no: 1,
      name: "cidr",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "port",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */
    }]);

    /**
     * @generated from message anyrun.v1.ScmConfig
     */
    const ScmConfig = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("anyrun.v1.ScmConfig", () => [{
      no: 1,
      name: "domain",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "auth_value",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "proxy_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "auth_method",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(ScmConfig_AuthMethod)
    }]);

    /**
     * @generated from enum anyrun.v1.ScmConfig.AuthMethod
     */
    const ScmConfig_AuthMethod = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("anyrun.v1.ScmConfig.AuthMethod", [{
      no: 0,
      name: "AUTH_METHOD_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "AUTH_METHOD_BASIC",
      localName: "BASIC"
    }, {
      no: 2,
      name: "AUTH_METHOD_BEARER",
      localName: "BEARER"
    }]);

    /**
     * Exact SHA-256 identity of one immutable block-store chunk.
     * Producers and consumers must reject values whose length is not 32 bytes.
     *
     * @generated from message anyrun.v1.BlockChunkId
     */
    const BlockChunkId = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("anyrun.v1.BlockChunkId", () => [{
      no: 1,
      name: "value",
      kind: "scalar",
      T: 12 /* ScalarType.BYTES */
    }]);

    /**
     * Exact SHA-256 identity of one canonical block-store manifest envelope.
     * Producers and consumers must reject values whose length is not 32 bytes.
     *
     * @generated from message anyrun.v1.BlockManifestId
     */
    const BlockManifestId = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("anyrun.v1.BlockManifestId", () => [{
      no: 1,
      name: "value",
      kind: "scalar",
      T: 12 /* ScalarType.BYTES */
    }]);

    /**
     * Capture options for BLOCK_V1 snapshots and checkpoints.
     *
     * @generated from message anyrun.v1.BlockV1Options
     */
    const BlockV1Options = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("anyrun.v1.BlockV1Options", () => [{
      no: 1,
      name: "filesystem_format",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(RootArchiveFormat)
    }, {
      no: 2,
      name: "logical_block_size_bytes",
      kind: "scalar",
      T: 4 /* ScalarType.UINT64 */
    }]);

    /**
     * Capture-time diagnostics for any block-manifest format.
     *
     * These counters are untrusted observability metadata. Consumers must never
     * use them for authorization, manifest integrity, or storage accounting.
     * Omission is valid for older captures and imports that do not have provenance.
     *
     * @generated from message anyrun.v1.BlockCaptureStats
     */
    const BlockCaptureStats = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("anyrun.v1.BlockCaptureStats", () => [{
      no: 1,
      name: "logical_blocks",
      kind: "scalar",
      T: 4 /* ScalarType.UINT64 */
    }, {
      no: 2,
      name: "inherited_blocks",
      kind: "scalar",
      T: 4 /* ScalarType.UINT64 */
    }, {
      no: 3,
      name: "read_blocks",
      kind: "scalar",
      T: 4 /* ScalarType.UINT64 */
    }, {
      no: 4,
      name: "sparse_blocks",
      kind: "scalar",
      T: 4 /* ScalarType.UINT64 */
    }, {
      no: 5,
      name: "unique_changed_chunks",
      kind: "scalar",
      T: 4 /* ScalarType.UINT64 */
    }, {
      no: 6,
      name: "head_requests",
      kind: "scalar",
      T: 4 /* ScalarType.UINT64 */
    }, {
      no: 7,
      name: "existing_chunks",
      kind: "scalar",
      T: 4 /* ScalarType.UINT64 */
    }, {
      no: 8,
      name: "put_chunks",
      kind: "scalar",
      T: 4 /* ScalarType.UINT64 */
    }, {
      no: 9,
      name: "uploaded_bytes",
      kind: "scalar",
      T: 4 /* ScalarType.UINT64 */
    }, {
      no: 10,
      name: "static_chunk_blocks",
      kind: "scalar",
      T: 4 /* ScalarType.UINT64 */
    }]);