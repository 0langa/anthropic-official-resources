---
title: Shared
url: https://platform.claude.com/docs/en/api/php/$shared
---

# Shared

## Domain types

### Access Transparency Not Approved Error Details

- `class AccessTransparencyNotApprovedErrorDetails`

  - `"access_transparency_not_approved" errorCode`

### Access Transparency Required Error Details

- `class AccessTransparencyRequiredErrorDetails`

  - `"access_transparency_required" errorCode`

### API Error Object

- `class APIErrorObject`

  - `"api_error" type`

    The broad category of the error.

  - `string message`

    A human-readable explanation of the error. Its wording can change, so don't match on it.

### Authentication Error Object

- `class AuthenticationErrorObject`

  - `"authentication_error" type`

    The broad category of the error.

  - `string message`

    A human-readable explanation of the error. Its wording can change, so don't match on it.

### Authorization Check Inconclusive Error Details

- `class AuthorizationCheckInconclusiveErrorDetails`

  - `"authorization_check_inconclusive" errorCode`

### Authorization Check Unavailable Error Details

- `class AuthorizationCheckUnavailableErrorDetails`

  - `"authorization_check_unavailable" errorCode`

### Billing Error Object

- `class BillingErrorObject`

  - `"billing_error" type`

    The broad category of the error.

  - `string message`

    A human-readable explanation of the error. Its wording can change, so don't match on it.

### Claude Code Key Creator Not Member Error Details

- `class ClaudeCodeKeyCreatorNotMemberErrorDetails`

  - `"claude_code_key_creator_not_member" errorCode`

### Claude Code Version Too Old Error Details

- `class ClaudeCodeVersionTooOldErrorDetails`

  - `"claude_code_version_too_old" errorCode`

### CMEK Context Unavailable Error Details

- `class CMEKContextUnavailableErrorDetails`

  - `"cmek_context_unavailable" errorCode`

### CMEK Key Disabled Error Details

- `class CMEKKeyDisabledErrorDetails`

  - `"cmek_key_disabled" errorCode`

### CMEK Key Network Blocked Error Details

- `class CMEKKeyNetworkBlockedErrorDetails`

  - `"cmek_key_network_blocked" errorCode`

### CMEK Key Unreachable Error Details

- `class CMEKKeyUnreachableErrorDetails`

  - `"cmek_key_unreachable" errorCode`

### CMEK Not Approved Error Details

- `class CMEKNotApprovedErrorDetails`

  - `"cmek_not_approved" errorCode`

### Contract Spend Limit Reached Error Details

- `class ContractSpendLimitReachedErrorDetails`

  - `"contract_spend_limit_reached" errorCode`

### Enforced Spend Limit Reached Error Details

- `class EnforcedSpendLimitReachedErrorDetails`

  - `"enforced_spend_limit_reached" errorCode`

### Error Details

- `class ErrorDetails`

  - `class AccessTransparencyNotApprovedErrorDetails`

    - `"access_transparency_not_approved" errorCode`

  - `class AvailableToolsLimitExceededErrorDetails`

    - `"available_tools_limit_exceeded" errorCode`

  - `class ClaudeCodeKeyCreatorNotMemberErrorDetails`

    - `"claude_code_key_creator_not_member" errorCode`

  - `class ClaudeCodeVersionTooOldErrorDetails`

    - `"claude_code_version_too_old" errorCode`

  - `class CMEKKeyDisabledErrorDetails`

    - `"cmek_key_disabled" errorCode`

  - `class CMEKKeyNetworkBlockedErrorDetails`

    - `"cmek_key_network_blocked" errorCode`

  - `class CMEKNotApprovedErrorDetails`

    - `"cmek_not_approved" errorCode`

  - `class CompactionBlockAmbiguousErrorDetails`

    - `"compaction_block_ambiguous" errorCode`

  - `class CompactionBlockMisplacedErrorDetails`

    - `"compaction_block_misplaced" errorCode`

  - `class CompactionContentMismatchErrorDetails`

    - `"compaction_content_mismatch" errorCode`

  - `class CompactionIncompleteTurnErrorDetails`

    - `"compaction_incomplete_turn" errorCode`

  - `class CompactionNothingToSummarizeErrorDetails`

    - `"compaction_nothing_to_summarize" errorCode`

  - `class CompactionSignatureInvalidErrorDetails`

    - `"compaction_signature_invalid" errorCode`

  - `class CompactionTooManyToolReferencesErrorDetails`

    - `"compaction_too_many_tool_references" errorCode`

  - `class CompactionToolChangesMismatchErrorDetails`

    - `"compaction_tool_changes_mismatch" errorCode`

  - `class HumanReviewExemptionNotApprovedErrorDetails`

    - `"human_review_exemption_not_approved" errorCode`

  - `class ImageDimensionsTooLargeErrorDetails`

    - `"image_dimensions_too_large" errorCode`

    - `int maxSideLengthPixels`

      The limit the images exceeded: the largest width or height, in pixels, that an image on this request may have.

    - `list<string> paths`

      The position of every image over the limit, in the order you sent them, nested blocks included, such as `messages.0.content.1`, or `messages.0.content.1.content.0` for an image in a `tool_result` block.

  - `class InferenceGeoRequiredErrorDetails`

    - `"inference_geo_required" errorCode`

  - `class MediaDownloadFailedErrorDetails`

    - `"media_download_failed" errorCode`

    - `list<string> paths`

      The position of every image or document block you sent that failed with this code, in the order you sent them, nested blocks included, such as `messages.0.content.1`, or `messages.0.content.1.content.0` for a block in a `tool_result` block.

  - `class MediaProcessingFailedErrorDetails`

    - `"media_processing_failed" errorCode`

    - `list<string> paths`

      The position of every image or document block you sent that failed with this code, in the order you sent them, nested blocks included, such as `messages.0.content.1`, or `messages.0.content.1.content.0` for a block in a `tool_result` block.

  - `class OrganizationOnHoldErrorDetails`

    - `"organization_on_hold" errorCode`

    - `?string appealURL`

  - `class OrganizationURLFetchDisabledErrorDetails`

    - `"organization_url_fetch_disabled" errorCode`

  - `class RequestBodyEncodingInvalidErrorDetails`

    - `"request_body_encoding_invalid" errorCode`

  - `class RequestBodyEncodingUnsupportedErrorDetails`

    - `"request_body_encoding_unsupported" errorCode`

  - `class RequestJSONValuesLimitExceededErrorDetails`

    - `"request_json_values_limit_exceeded" errorCode`

  - `class StorageNotApprovedErrorDetails`

    - `"storage_not_approved" errorCode`

  - `class ThreadAlreadyContinuedErrorDetails`

    - `"thread_already_continued" errorCode`

  - `class ThreadContinueInFlightErrorDetails`

    - `"thread_continue_in_flight" errorCode`

  - `class ThreadFingerprintMismatchErrorDetails`

    - `"thread_fingerprint_mismatch" errorCode`

  - `class ThreadUnsupportedRequestErrorDetails`

    - `"thread_unsupported_request" errorCode`

    - `?list<ThreadUnsupportedFeatureName> unsupported`

      Each entry names a request field or an organization setting that Threads do not support. On a value you do not recognize, send the full conversation without `thread`.

  - `class ToolNameConflictErrorDetails`

    - `"tool_name_conflict" errorCode`

  - `class ToolReferenceUnresolvedErrorDetails`

    - `"tool_reference_unresolved" errorCode`

  - `class UserProfileRequiredErrorDetails`

    - `"user_profile_required" errorCode`

  - `class LinkedOrganizationBillingUnavailableErrorDetails`

    - `"linked_organization_billing_unavailable" errorCode`

  - `class LinkedOrganizationSpendLimitReachedErrorDetails`

    - `"linked_organization_spend_limit_reached" errorCode`

  - `class LinkedBillingRequiredErrorDetails`

    - `"linked_billing_required" errorCode`

  - `class OrganizationMediaURLsDisabledErrorDetails`

    - `"organization_media_urls_disabled" errorCode`

  - `class UserProfileBillingNotAuthorizedErrorDetails`

    - `"user_profile_billing_not_authorized" errorCode`

  - `class UserProfileNotBillableErrorDetails`

    - `"user_profile_not_billable" errorCode`

  - `class ThreadNotFoundErrorDetails`

    - `"thread_not_found" errorCode`

  - `class SkillReadBlockedUndecryptableErrorDetails`

    - `"skill_read_blocked_undecryptable" errorCode`

  - `class RequestBodyTooLargeAfterDecodingErrorDetails`

    - `"request_body_too_large_after_decoding" errorCode`

  - `class ContractSpendLimitReachedErrorDetails`

    - `"contract_spend_limit_reached" errorCode`

  - `class EnforcedSpendLimitReachedErrorDetails`

    - `"enforced_spend_limit_reached" errorCode`

  - `class RampLimitExceededErrorDetails`

    - `"ramp_limit_exceeded" errorCode`

  - `class SchemaCompilationRateLimitExceededErrorDetails`

    - `"schema_compilation_rate_limit_exceeded" errorCode`

  - `class AuthorizationCheckInconclusiveErrorDetails`

    - `"authorization_check_inconclusive" errorCode`

  - `class AuthorizationCheckUnavailableErrorDetails`

    - `"authorization_check_unavailable" errorCode`

  - `class CMEKKeyUnreachableErrorDetails`

    - `"cmek_key_unreachable" errorCode`

  - `class StorageNotReadyErrorDetails`

    - `"storage_not_ready" errorCode`

  - `class CompactionUnavailableErrorDetails`

    - `"compaction_unavailable" errorCode`

  - `class DocumentTextLimitExceededErrorDetails`

    - `"document_text_limit_exceeded" errorCode`

  - `class WorkspaceHumanReviewDisabledErrorDetails`

    - `"workspace_human_review_disabled" errorCode`

  - `class StorageQuotaExceededErrorDetails`

    - `"storage_quota_exceeded" errorCode`

  - `class FileNotDownloadableErrorDetails`

    - `"file_not_downloadable" errorCode`

  - `class FileExpiredErrorDetails`

    - `"file_expired" errorCode`

  - `class CMEKContextUnavailableErrorDetails`

    - `"cmek_context_unavailable" errorCode`

  - `class OrgAPIKeyLimitExceededErrorDetails`

    - `"org_api_key_limit_exceeded" errorCode`

  - `class WorkspaceAPIKeyLimitExceededErrorDetails`

    - `"workspace_api_key_limit_exceeded" errorCode`

  - `class APIKeyRequesterUnconfirmedErrorDetails`

    - `"api_key_requester_unconfirmed" errorCode`

  - `class SandboxEgressRestrictedErrorDetails`

    - `"sandbox_egress_restricted" errorCode`

  - `class UserProfileNotFoundErrorDetails`

    - `"user_profile_not_found" errorCode`

  - `class ExternalKeyInWorkspacePolicyErrorDetails`

    - `"external_key_in_workspace_policy" errorCode`

  - `class AlreadyMemberErrorDetails`

    - `"already_member" errorCode`

  - `class CannotInviteEmailsWithUnverifiedDomainsErrorDetails`

    - `"cannot_invite_emails_with_unverified_domains" errorCode`

  - `class EmailDomainNotAllowedErrorDetails`

    - `"email_domain_not_allowed" errorCode`

  - `class InviteAlreadyExistsErrorDetails`

    - `"invite_already_exists" errorCode`

  - `class OrgMemberLimitExceededErrorDetails`

    - `"org_member_limit_exceeded" errorCode`

  - `class RBACGroupGrantsOwnerAccessErrorDetails`

    - `"rbac_group_grants_owner_access" errorCode`

  - `class RBACGroupOwnerAccessUnconfirmedErrorDetails`

    - `"rbac_group_owner_access_unconfirmed" errorCode`

  - `class CannotRemoveLastMemberErrorDetails`

    - `"cannot_remove_last_member" errorCode`

  - `class ConcurrentMembershipChangeErrorDetails`

    - `"concurrent_membership_change" errorCode`

  - `class AccessTransparencyRequiredErrorDetails`

    - `"access_transparency_required" errorCode`

  - `class ExternalKeyValidationFailedErrorDetails`

    - `"external_key_validation_failed" errorCode`

  - `class ExternalKeyValidationTimedOutErrorDetails`

    - `"external_key_validation_timed_out" errorCode`

  - `class KeyProfileMismatchErrorDetails`

    - `"key_profile_mismatch" errorCode`

  - `class WorkspacePolicyViolationErrorDetails`

    - `"workspace_policy_violation" errorCode`

    - `WorkspacePolicyField field`

      The request field the broken rule applies to. Other values may be returned.

  - `class ExternalKeyChangedErrorDetails`

    - `"external_key_changed" errorCode`

  - `class WorkspaceCreatedIncompleteErrorDetails`

    - `"workspace_created_incomplete" errorCode`

    - `string workspaceID`

      ID of the Workspace the request created.

  - `class BAAConfirmationRequiredErrorDetails`

    - `"baa_confirmation_required" errorCode`

  - `class StorageProfileMismatchErrorDetails`

    - `"storage_profile_mismatch" errorCode`

    - `string field`

      The storage setting that doesn't match the Workspace's user profile.

  - `class UserProfileClearedErrorDetails`

    - `"user_profile_cleared" errorCode`

  - `class ChangeOutcomeUnknownErrorDetails`

    - `"change_outcome_unknown" errorCode`

  - `class StorageAttachedDuringArchiveErrorDetails`

    - `"storage_attached_during_archive" errorCode`

  - `class WorkspaceMemberLimitExceededErrorDetails`

    - `"workspace_member_limit_exceeded" errorCode`

  - `class ComplianceAPIInUseErrorDetails`

    - `"compliance_api_in_use" errorCode`

  - `class OrganizationTypeNotSupportedErrorDetails`

    - `"organization_type_not_supported" errorCode`

  - `class ParentOrganizationRequiredErrorDetails`

    - `"parent_organization_required" errorCode`

  - `class RBACRoleNotFoundErrorDetails`

    - `"rbac_role_not_found" errorCode`

  - `class UnsupportedCharsetErrorDetails`

    - `"unsupported_charset" errorCode`

  - `class PluginNameTakenErrorDetails`

    - `"plugin_name_taken" errorCode`

    - `?string pluginID`

  - `class SkillNameTakenErrorDetails`

    - `"skill_name_taken" errorCode`

    - `string skillName`

  - `class RegistrationPendingErrorDetails`

    - `"registration_pending" errorCode`

    - `string pluginID`

    - `string pluginVersionID`

  - `class ScanFailedErrorDetails`

    - `"scan_failed" errorCode`

    - `string pluginVersionID`

  - `class ScanPendingErrorDetails`

    - `"scan_pending" errorCode`

    - `string pluginVersionID`

  - `class BetaMCPServerNameInvalidErrorDetails`

    - `"mcp_server_name_invalid" errorCode`

  - `class BetaResumptionRequestChangedErrorDetails`

    - `"resumption_request_changed" errorCode`

  - `class BetaResumptionTokenInvalidErrorDetails`

    - `"resumption_token_invalid" errorCode`

  - `class BetaResumptionTokenRequiredErrorDetails`

    - `"resumption_token_required" errorCode`

  - `class BetaResumptionTokenUnusableErrorDetails`

    - `"resumption_token_unusable" errorCode`

  - `class BetaOrganizationMCPServersDisabledErrorDetails`

    - `"organization_mcp_servers_disabled" errorCode`

  - `class BetaResumptionTokenCheckUnavailableErrorDetails`

    - `"resumption_token_check_unavailable" errorCode`

  - `class BetaEnvironmentCreateDisabledErrorDetails`

    - `"environment_create_disabled" errorCode`

  - `class BetaEnvironmentArchivedErrorDetails`

    - `"environment_archived" errorCode`

  - `class BetaInvalidConfigTypeChangeErrorDetails`

    - `"invalid_config_type_change" errorCode`

  - `class BetaEnvironmentUpdateDisabledErrorDetails`

    - `"environment_update_disabled" errorCode`

  - `class HeartbeatPreconditionFailedErrorDetails`

    - `WorkLeaseState currentState`

      The lease as the server holds it.

    - `"heartbeat_precondition_failed" errorCode`

  - `class BetaInvalidMetadataErrorDetails`

    - `"invalid_metadata" errorCode`

  - `class EligibilityListNotFoundErrorDetails`

    - `"eligibility_list_not_found" errorCode`

  - `class EligibilityListFileRetiredErrorDetails`

    - `"eligibility_list_file_retired" errorCode`

  - `class GrantRequiredErrorDetails`

    - `"grant_required" errorCode`

  - `class BetaOrganizationNotEligibleErrorDetails`

    - `"organization_not_eligible" errorCode`

  - `class ProviderNotAllowedErrorDetails`

    - `"provider_not_allowed" errorCode`

  - `class UnsupportedRegionErrorDetails`

    - `"unsupported_region" errorCode`

  - `class StorageAlreadyRegisteredErrorDetails`

    - `"storage_already_registered" errorCode`

  - `class InvalidStorageARNErrorDetails`

    - `"invalid_storage_arn" errorCode`

  - `class ExternalStorageInUseErrorDetails`

    - `"external_storage_in_use" errorCode`

  - `class ExternalStorageInWorkspacePolicyErrorDetails`

    - `"external_storage_in_workspace_policy" errorCode`

  - `class StorageVerificationFailedErrorDetails`

    - `"storage_verification_failed" errorCode`

    - `list<ExternalStorageFailedCheck> failedChecks`

      One entry for each check that failed.

    - `?string field`

      The request field at fault. Sent when the refused request is a Workspace's create or update.

  - `class BetaExternalKeyNotFoundErrorDetails`

    - `"external_key_not_found" errorCode`

  - `class BetaExternalKeyProviderMismatchErrorDetails`

    - `"external_key_provider_mismatch" errorCode`

  - `class BetaGCPProjectNotVerifiedErrorDetails`

    - `"gcp_project_not_verified" errorCode`

  - `class BetaRegionNotSupportedErrorDetails`

    - `"region_not_supported" errorCode`

  - `class BetaGCPProjectControlledByAnotherOrganizationErrorDetails`

    - `"gcp_project_controlled_by_another_organization" errorCode`

  - `class BetaStorageInUseErrorDetails`

    - `"storage_in_use" errorCode`

  - `class CannotSignOutPrimaryOwnerErrorDetails`

    - `"cannot_sign_out_primary_owner" errorCode`

  - `class CannotSignOutSelfErrorDetails`

    - `"cannot_sign_out_self" errorCode`

  - `class BetaOrganizationNotEnrolledInBetaErrorDetails`

    - `"organization_not_enrolled_in_beta" errorCode`

  - `class CannotSignOutManagedMemberErrorDetails`

    - `"cannot_sign_out_managed_member" errorCode`

  - `class CannotSignOutMembershipAdminErrorDetails`

    - `"cannot_sign_out_membership_admin" errorCode`

  - `class CannotSignOutOwnerErrorDetails`

    - `"cannot_sign_out_owner" errorCode`

  - `class CannotSignOutPrivilegedMemberErrorDetails`

    - `"cannot_sign_out_privileged_member" errorCode`

  - `class BetaApprovalRequiredErrorDetails`

    - `"approval_required" errorCode`

    - `string field`

      The request field that needs the approval.

  - `class ExternalStorageNotAvailableErrorDetails`

    - `"external_storage_not_available" errorCode`

  - `class BetaHumanReviewNotAvailableErrorDetails`

    - `"human_review_not_available" errorCode`

  - `class HumanReviewOnWithExternalStorageErrorDetails`

    - `"human_review_on_with_external_storage" errorCode`

  - `class StorageCapacityReachedErrorDetails`

    - `"storage_capacity_reached" errorCode`

    - `string field`

      The request field at fault.

  - `class StorageNotAttachableErrorDetails`

    - `"storage_not_attachable" errorCode`

    - `string field`

      The request field at fault.

  - `class TranscriptsStorageRequiredErrorDetails`

    - `"transcripts_storage_required" errorCode`

  - `class StorageAttachLimitReachedErrorDetails`

    - `"storage_attach_limit_reached" errorCode`

  - `class StorageProfileStillRequiredErrorDetails`

    - `"storage_profile_still_required" errorCode`

  - `class StorageChangedConcurrentlyErrorDetails`

    - `"storage_changed_concurrently" errorCode`

    - `string field`

      The storage setting that changed.

  - `class WorkspaceChangedConcurrentlyErrorDetails`

    - `"workspace_changed_concurrently" errorCode`

    - `WorkspaceChangedConcurrentlyField field`

      The request field whose change was refused. Other values may be returned. The value is a name with no data of its own.

  - `class BetaIPNotInAllowedRangeErrorDetails`

    - `"ip_not_in_allowed_range" errorCode`

  - `class IPAllowlistCannotRemoveLastRangeErrorDetails`

    - `"ip_allowlist_cannot_remove_last_range" errorCode`

  - `class IPAllowlistDuplicateRangeErrorDetails`

    - `"ip_allowlist_duplicate_range" errorCode`

    - `string ipRange`

      The network, normalized.

  - `class IPAllowlistRangeTooBroadErrorDetails`

    - `"ip_allowlist_range_too_broad" errorCode`

    - `string ipRange`

      The range, normalized.

    - `int minPrefixLength`

      The shortest prefix accepted for the range's IP version.

  - `class IPAllowlistTooManyChangesErrorDetails`

    - `int added`

      The number of ranges the request adds.

    - `"ip_allowlist_too_many_changes" errorCode`

    - `int maxChanges`

      The most changes one request can make.

    - `int removed`

      The number of ranges the request removes.

  - `class IPAllowlistTooManyRangesErrorDetails`

    - `"ip_allowlist_too_many_ranges" errorCode`

    - `int maxRanges`

      The most ranges the list can hold.

  - `class IPAllowlistWouldLockOutErrorDetails`

    - `string currentIP`

      The address the request came from.

    - `"ip_allowlist_would_lock_out" errorCode`

  - `class IPAllowlistChangesDisabledErrorDetails`

    - `"ip_allowlist_changes_disabled" errorCode`

  - `class IPAllowlistBusyErrorDetails`

    - `"ip_allowlist_busy" errorCode`

  - `class IPAllowlistVersionMismatchErrorDetails`

    - `"ip_allowlist_version_mismatch" errorCode`

  - `class BetaReportPageTooLargeErrorDetails`

    - `"report_page_too_large" errorCode`

  - `class BetaTooManyReportGroupsErrorDetails`

    - `"too_many_report_groups" errorCode`

  - `class SpendLimitsAdminAPIWritesNotEnabledErrorDetails`

    - `"spend_limits_admin_api_writes_not_enabled" errorCode`

  - `class TooManyConnectorsErrorDetails`

    - `"too_many_connectors" errorCode`

  - `class TooManyConnectorRequestsErrorDetails`

    - `"too_many_connector_requests" errorCode`

  - `class ConnectorPreviouslyRemovedErrorDetails`

    - `"connector_previously_removed" errorCode`

  - `class ConnectorRequestDeniedErrorDetails`

    - `"connector_request_denied" errorCode`

  - `class ConnectorRequiresSetupErrorDetails`

    - `"connector_requires_setup" errorCode`

    - `Setup setup`

      The input the connector needs: `url_choice`, a choice of URL; `organization_url`, an organization-specific URL; `oauth_client`, the organization's own OAuth client; `install_settings`, a choice of sign-in method or other install settings; `publisher_confirmation`, an owner's confirmation of its unverified publisher; `owner_account`, a signed-in owner's account. Values may be added, and any value means that an owner must enable the connector in claude.ai.

  - `class ConnectorUnavailableErrorDetails`

    - `"connector_unavailable" errorCode`

  - `class BetaLegalAttestationRequiredErrorDetails`

    - `"legal_attestation_required" errorCode`

  - `class BlockNotRemovedErrorDetails`

    - `"block_not_removed" errorCode`

  - `class ConnectorRequestApprovedErrorDetails`

    - `"connector_request_approved" errorCode`

  - `class BlockNotRecordedErrorDetails`

    - `"block_not_recorded" errorCode`

  - `class BetaTagKeyNotListErrorDetails`

    - `"tag_key_not_list" errorCode`

  - `class BetaInvalidTagValueErrorDetails`

    - `"invalid_tag_value" errorCode`

  - `class BetaTagKeyArchivedErrorDetails`

    - `"tag_key_archived" errorCode`

  - `class BetaTooManyListedTagValuesErrorDetails`

    - `"too_many_listed_tag_values" errorCode`

  - `class BetaTagValueArchivedErrorDetails`

    - `"tag_value_archived" errorCode`

  - `class BetaTagValueNotOnListErrorDetails`

    - `"tag_value_not_on_list" errorCode`

  - `class BetaTooManyUnlistedTagValuesErrorDetails`

    - `"too_many_unlisted_tag_values" errorCode`

  - `class BetaUnknownTagKeyErrorDetails`

    - `"unknown_tag_key" errorCode`

  - `class BetaRequestBodyTimeoutErrorDetails`

    - `"request_body_timeout" errorCode`

  - `class BetaSettingsDocumentLimitExceededErrorDetails`

    - `"settings_document_limit_exceeded" errorCode`

  - `class BetaSettingsHistoryLimitExceededErrorDetails`

    - `"settings_history_limit_exceeded" errorCode`

  - `class BetaCMEKFeatureUnsupportedErrorDetails`

    - `"cmek_feature_unsupported" errorCode`

  - `class BetaRBACGroupManagedSettingsNotFoundErrorDetails`

    - `"rbac_group_managed_settings_not_found" errorCode`

  - `class BetaRBACGroupOrderLimitExceededErrorDetails`

    - `"rbac_group_order_limit_exceeded" errorCode`

  - `class RBACGroupNotFoundErrorDetails`

    - `"rbac_group_not_found" errorCode`

  - `class SlackChannelSetUpSettingsRefusedErrorDetails`

    - `"slack_channel_set_up_settings_refused" errorCode`

      A stable code that names the cause.

    - `string slackChannelID`

      The identifier of the channel the request set up, starting with `slch_`.

  - `class APIKeyScopeMissingErrorDetails`

    - `"api_key_scope_missing" errorCode`

  - `class ClaudeTagWritesNotEnabledErrorDetails`

    - `"claude_tag_writes_not_enabled" errorCode`

  - `class ComplianceConfigurationRestrictedErrorDetails`

    - `"compliance_configuration_restricted" errorCode`

  - `class OrganizationLevelScopedAPIKeyRequiredErrorDetails`

    - `"organization_level_scoped_api_key_required" errorCode`

  - `class BetaEnvironmentNotFoundErrorDetails`

    - `"environment_not_found" errorCode`

  - `class SlackChannelSetUpEnvironmentNotFoundErrorDetails`

    - `"slack_channel_set_up_environment_not_found" errorCode`

    - `string slackChannelID`

      The identifier of the channel the request set up, starting with `slch_`.

  - `class SlackChannelSetUpSettingsConflictErrorDetails`

    - `"slack_channel_set_up_settings_conflict" errorCode`

      A stable code that names the cause.

    - `string slackChannelID`

      The identifier of the channel the request set up, starting with `slch_`.

  - `class BundleLimitExceededErrorDetails`

    - `"bundle_limit_exceeded" errorCode`

  - `class BetaCMEKNotRuledOutErrorDetails`

    - `"cmek_not_ruled_out" errorCode`

  - `class BetaCMEKOperationUnsupportedErrorDetails`

    - `"cmek_operation_unsupported" errorCode`

  - `class BetaRemoteSessionsNotEnabledErrorDetails`

    - `"remote_sessions_not_enabled" errorCode`

  - `class BundleAttachmentNotSupportedErrorDetails`

    - `"bundle_attachment_not_supported" errorCode`

  - `class BundleOnCallErrorDetails`

    - `"bundle_on_call" errorCode`

  - `class PluginLimitExceededErrorDetails`

    - `"plugin_limit_exceeded" errorCode`

  - `class PluginNotAvailableErrorDetails`

    - `"plugin_not_available" errorCode`

    - `list<string> pluginIDs`

      Each identifier of the request that names no Plugin available to the organization, in the order sent.

  - `class RepositoryLimitExceededErrorDetails`

    - `"repository_limit_exceeded" errorCode`

  - `class RepositoryNotAvailableErrorDetails`

    - `"repository_not_available" errorCode`

    - `list<string> repositories`

      Each such entry as sent, in the order sent.

  - `class RepositoryReadOnlyErrorDetails`

    - `"repository_read_only" errorCode`

    - `list<string> repositories`

      Each such entry as sent, in the order sent.

  - `class RepositoryRenamedErrorDetails`

    - `array<string,string> currentNames`

      Each such entry as sent, mapped to the repository's current entry.

    - `"repository_renamed" errorCode`

  - `class RepositoryWritableErrorDetails`

    - `"repository_writable" errorCode`

    - `list<string> repositories`

      Each such entry as sent, in the order sent.

  - `class BetaCredentialAuthRequiredErrorDetails`

    - `"credential_auth_required" errorCode`

  - `class BetaCredentialHostNotAllowedErrorDetails`

    - `"credential_host_not_allowed" errorCode`

  - `class BetaCredentialHostRestrictedErrorDetails`

    - `"credential_host_restricted" errorCode`

  - `class BetaCredentialLimitExceededErrorDetails`

    - `"credential_limit_exceeded" errorCode`

  - `class BetaCredentialAlreadyExistsErrorDetails`

    - `string credentialID`

      That credential's identifier, starting with `apc_`.

    - `"credential_already_exists" errorCode`

  - `class BetaCredentialHostInUseErrorDetails`

    - `string credentialID`

      That credential's identifier, starting with `apc_`.

    - `"credential_host_in_use" errorCode`

  - `class BetaCredentialReadOnlyErrorDetails`

    - `"credential_read_only" errorCode`

  - `class ClaudeTagCredentialsNotEnabledErrorDetails`

    - `"claude_tag_credentials_not_enabled" errorCode`

  - `class DomainLimitExceededErrorDetails`

    - `"domain_limit_exceeded" errorCode`

  - `class DomainAlreadyExistsErrorDetails`

    - `string domainID`

      That Bundle Domain's identifier, starting with `apr_`.

    - `"domain_already_exists" errorCode`

  - `class DomainReadOnlyErrorDetails`

    - `"domain_read_only" errorCode`

### Error Object

- `class ErrorObject`

  - `class InvalidRequestErrorObject`

    - `"invalid_request_error" type`

      The broad category of the error.

    - `string message`

      A human-readable explanation of the error. Its wording can change, so don't match on it.

  - `class AuthenticationErrorObject`

    - `"authentication_error" type`

      The broad category of the error.

    - `string message`

      A human-readable explanation of the error. Its wording can change, so don't match on it.

  - `class BillingErrorObject`

    - `"billing_error" type`

      The broad category of the error.

    - `string message`

      A human-readable explanation of the error. Its wording can change, so don't match on it.

  - `class PermissionErrorObject`

    - `"permission_error" type`

      The broad category of the error.

    - `string message`

      A human-readable explanation of the error. Its wording can change, so don't match on it.

  - `class NotFoundErrorObject`

    - `"not_found_error" type`

      The broad category of the error.

    - `string message`

      A human-readable explanation of the error. Its wording can change, so don't match on it.

  - `class RateLimitErrorObject`

    - `"rate_limit_error" type`

      The broad category of the error.

    - `string message`

      A human-readable explanation of the error. Its wording can change, so don't match on it.

  - `class GatewayTimeoutErrorObject`

    - `"timeout_error" type`

      The broad category of the error.

    - `string message`

      A human-readable explanation of the error. Its wording can change, so don't match on it.

  - `class APIErrorObject`

    - `"api_error" type`

      The broad category of the error.

    - `string message`

      A human-readable explanation of the error. Its wording can change, so don't match on it.

  - `class OverloadedErrorObject`

    - `"overloaded_error" type`

      The broad category of the error.

    - `string message`

      A human-readable explanation of the error. Its wording can change, so don't match on it.

### Error Response

- `class ErrorResponse`

  - `"error" type`

  - `ErrorObject error`

  - `?string requestID`

### Error Type

- `enum ErrorType`

  - `"invalid_request_error"`

  - `"authentication_error"`

  - `"billing_error"`

  - `"permission_error"`

  - `"not_found_error"`

  - `"rate_limit_error"`

  - `"timeout_error"`

  - `"api_error"`

  - `"overloaded_error"`

  - `"memory_precondition_failed_error"`

  - `"memory_path_conflict_error"`

  - `"conflict_error"`

### Gateway Timeout Error Object

- `class GatewayTimeoutErrorObject`

  - `"timeout_error" type`

    The broad category of the error.

  - `string message`

    A human-readable explanation of the error. Its wording can change, so don't match on it.

### Human Review Exemption Not Approved Error Details

- `class HumanReviewExemptionNotApprovedErrorDetails`

  - `"human_review_exemption_not_approved" errorCode`

### Inference Geo Required Error Details

- `class InferenceGeoRequiredErrorDetails`

  - `"inference_geo_required" errorCode`

### Invalid Request Error Object

- `class InvalidRequestErrorObject`

  - `"invalid_request_error" type`

    The broad category of the error.

  - `string message`

    A human-readable explanation of the error. Its wording can change, so don't match on it.

### Linked Billing Required Error Details

- `class LinkedBillingRequiredErrorDetails`

  - `"linked_billing_required" errorCode`

### Linked Organization Billing Unavailable Error Details

- `class LinkedOrganizationBillingUnavailableErrorDetails`

  - `"linked_organization_billing_unavailable" errorCode`

### Linked Organization Spend Limit Reached Error Details

- `class LinkedOrganizationSpendLimitReachedErrorDetails`

  - `"linked_organization_spend_limit_reached" errorCode`

### Not Found Error Object

- `class NotFoundErrorObject`

  - `"not_found_error" type`

    The broad category of the error.

  - `string message`

    A human-readable explanation of the error. Its wording can change, so don't match on it.

### Organization Media URLs Disabled Error Details

- `class OrganizationMediaURLsDisabledErrorDetails`

  - `"organization_media_urls_disabled" errorCode`

### Organization On Hold Error Details

- `class OrganizationOnHoldErrorDetails`

  - `"organization_on_hold" errorCode`

  - `?string appealURL`

### Organization Type Not Supported Error Details

- `class OrganizationTypeNotSupportedErrorDetails`

  - `"organization_type_not_supported" errorCode`

### Organization URL Fetch Disabled Error Details

- `class OrganizationURLFetchDisabledErrorDetails`

  - `"organization_url_fetch_disabled" errorCode`

### Overloaded Error Object

- `class OverloadedErrorObject`

  - `"overloaded_error" type`

    The broad category of the error.

  - `string message`

    A human-readable explanation of the error. Its wording can change, so don't match on it.

### Parent Organization Required Error Details

- `class ParentOrganizationRequiredErrorDetails`

  - `"parent_organization_required" errorCode`

### Permission Error Object

- `class PermissionErrorObject`

  - `"permission_error" type`

    The broad category of the error.

  - `string message`

    A human-readable explanation of the error. Its wording can change, so don't match on it.

### Ramp Limit Exceeded Error Details

- `class RampLimitExceededErrorDetails`

  - `"ramp_limit_exceeded" errorCode`

### Rate Limit Error Object

- `class RateLimitErrorObject`

  - `"rate_limit_error" type`

    The broad category of the error.

  - `string message`

    A human-readable explanation of the error. Its wording can change, so don't match on it.

### Request Body Encoding Invalid Error Details

- `class RequestBodyEncodingInvalidErrorDetails`

  - `"request_body_encoding_invalid" errorCode`

### Request Body Encoding Unsupported Error Details

- `class RequestBodyEncodingUnsupportedErrorDetails`

  - `"request_body_encoding_unsupported" errorCode`

### Request Body Too Large After Decoding Error Details

- `class RequestBodyTooLargeAfterDecodingErrorDetails`

  - `"request_body_too_large_after_decoding" errorCode`

### Request JSON Values Limit Exceeded Error Details

- `class RequestJSONValuesLimitExceededErrorDetails`

  - `"request_json_values_limit_exceeded" errorCode`

### Sandbox Egress Restricted Error Details

- `class SandboxEgressRestrictedErrorDetails`

  - `"sandbox_egress_restricted" errorCode`

### Skill Name Taken Error Details

- `class SkillNameTakenErrorDetails`

  - `"skill_name_taken" errorCode`

  - `string skillName`

### Storage Not Approved Error Details

- `class StorageNotApprovedErrorDetails`

  - `"storage_not_approved" errorCode`

### Storage Not Ready Error Details

- `class StorageNotReadyErrorDetails`

  - `"storage_not_ready" errorCode`

### Unsupported Charset Error Details

- `class UnsupportedCharsetErrorDetails`

  - `"unsupported_charset" errorCode`

### Workspace Human Review Disabled Error Details

- `class WorkspaceHumanReviewDisabledErrorDetails`

  - `"workspace_human_review_disabled" errorCode`

## Errors

### AccessTransparencyNotApprovedException

HTTP status 400, error code `access_transparency_not_approved`

- `class AccessTransparencyNotApprovedException extends BadRequestException`

  Access Transparency applies to this request, and Anthropic has not approved Access Transparency for the request's user profile or, if there is none, for the organization. Use an approved user profile, use a workspace without Access Transparency if your organization has one, or contact Anthropic support.

  - `getErrorCode(): "access_transparency_not_approved"`

  - `getDetails(): AccessTransparencyNotApprovedErrorDetails`

    - `"access_transparency_not_approved" errorCode`

### AccessTransparencyRequiredException

HTTP status 400, error code `access_transparency_required`

- `class AccessTransparencyRequiredException extends BadRequestException`

  The request needs Access Transparency, which is off, and can't turn it on. The error's `message` says what to do next.

  - `getErrorCode(): "access_transparency_required"`

  - `getDetails(): AccessTransparencyRequiredErrorDetails`

    - `"access_transparency_required" errorCode`

### ClaudeCodeKeyCreatorNotMemberException

HTTP status 400, error code `claude_code_key_creator_not_member`

- `class ClaudeCodeKeyCreatorNotMemberException extends BadRequestException`

  The API key belongs to the Claude Code workspace, and the user who created it is no longer a member of the organization or of that workspace.

  - `getErrorCode(): "claude_code_key_creator_not_member"`

  - `getDetails(): ClaudeCodeKeyCreatorNotMemberErrorDetails`

    - `"claude_code_key_creator_not_member" errorCode`

### ClaudeCodeVersionTooOldException

HTTP status 400, error code `claude_code_version_too_old`

- `class ClaudeCodeVersionTooOldException extends BadRequestException`

  The request comes from a Claude Code version older than the minimum that the requested model or the organization requires. Update Claude Code, then retry.

  - `getErrorCode(): "claude_code_version_too_old"`

  - `getDetails(): ClaudeCodeVersionTooOldErrorDetails`

    - `"claude_code_version_too_old" errorCode`

### CMEKKeyDisabledException

HTTP status 400, error code `cmek_key_disabled`

- `class CMEKKeyDisabledException extends BadRequestException`

  The workspace's customer-managed encryption key is disabled or revoked. Re-enable the key, then retry.

  - `getErrorCode(): "cmek_key_disabled"`

  - `getDetails(): CMEKKeyDisabledErrorDetails`

    - `"cmek_key_disabled" errorCode`

### CMEKKeyNetworkBlockedException

HTTP status 400, error code `cmek_key_network_blocked`

- `class CMEKKeyNetworkBlockedException extends BadRequestException`

  The key management service's network access controls blocked the request to the workspace's customer-managed encryption key. The key itself may be healthy.

  - `getErrorCode(): "cmek_key_network_blocked"`

  - `getDetails(): CMEKKeyNetworkBlockedErrorDetails`

    - `"cmek_key_network_blocked" errorCode`

### CMEKNotApprovedException

HTTP status 400, error code `cmek_not_approved`

- `class CMEKNotApprovedException extends BadRequestException`

  Anthropic has not approved customer-managed encryption keys for the organization, project or user profile this request applies to, or has paused or withdrawn its approval. If you did not expect this, contact Anthropic.

  - `getErrorCode(): "cmek_not_approved"`

  - `getDetails(): CMEKNotApprovedErrorDetails`

    - `"cmek_not_approved" errorCode`

### HumanReviewExemptionNotApprovedException

HTTP status 400, error code `human_review_exemption_not_approved`

- `class HumanReviewExemptionNotApprovedException extends BadRequestException`

  Human review is off for this request, and Anthropic has not approved that for the user profile the request names or, if none is named or attached to the workspace, for the organization. Name an approved user profile, use a workspace with human review on, or contact Anthropic support.

  - `getErrorCode(): "human_review_exemption_not_approved"`

  - `getDetails(): HumanReviewExemptionNotApprovedErrorDetails`

    - `"human_review_exemption_not_approved" errorCode`

### InferenceGeoRequiredException

HTTP status 400, error code `inference_geo_required`

- `class InferenceGeoRequiredException extends BadRequestException`

  The request sets no `inference_geo`, and its workspace has no default inference geo that the request can use. Set `inference_geo` on the request, or set the workspace's default.

  - `getErrorCode(): "inference_geo_required"`

  - `getDetails(): InferenceGeoRequiredErrorDetails`

    - `"inference_geo_required" errorCode`

### OrganizationOnHoldException

HTTP status 400, error code `organization_on_hold`

- `class OrganizationOnHoldException extends BadRequestException`

  Anthropic has disabled the organization for trust and safety reasons. An organization disabled for any other reason, such as billing, does not get this code. `appeal_url`, when present, is where the organization can appeal.

  - `getErrorCode(): "organization_on_hold"`

  - `getDetails(): OrganizationOnHoldErrorDetails`

    - `"organization_on_hold" errorCode`

    - `?string appealURL`

### OrganizationTypeNotSupportedException

HTTP status 400, error code `organization_type_not_supported`

- `class OrganizationTypeNotSupportedException extends BadRequestException`

  The endpoint does not support the organization's type. Each endpoint's description says which organization types it supports.

  - `getErrorCode(): "organization_type_not_supported"`

  - `getDetails(): OrganizationTypeNotSupportedErrorDetails`

    - `"organization_type_not_supported" errorCode`

### OrganizationURLFetchDisabledException

HTTP status 400, error code `organization_url_fetch_disabled`

- `class OrganizationURLFetchDisabledException extends BadRequestException`

  Anthropic has turned off URL image and document sources, the `web_fetch` tool and `mcp_servers` for the organization, so the request cannot use them.

  - `getErrorCode(): "organization_url_fetch_disabled"`

  - `getDetails(): OrganizationURLFetchDisabledErrorDetails`

    - `"organization_url_fetch_disabled" errorCode`

### ParentOrganizationRequiredException

HTTP status 400, error code `parent_organization_required`

- `class ParentOrganizationRequiredException extends BadRequestException`

  The endpoint serves only organizations that belong to a parent organization, and this organization belongs to none.

  - `getErrorCode(): "parent_organization_required"`

  - `getDetails(): ParentOrganizationRequiredErrorDetails`

    - `"parent_organization_required" errorCode`

### RequestBodyEncodingInvalidException

HTTP status 400, error code `request_body_encoding_invalid`

- `class RequestBodyEncodingInvalidException extends BadRequestException`

  The request body is not valid for its `Content-Encoding`.

  - `getErrorCode(): "request_body_encoding_invalid"`

  - `getDetails(): RequestBodyEncodingInvalidErrorDetails`

    - `"request_body_encoding_invalid" errorCode`

### RequestBodyEncodingUnsupportedException

HTTP status 400, error code `request_body_encoding_unsupported`

- `class RequestBodyEncodingUnsupportedException extends BadRequestException`

  The request's `Content-Encoding` is not supported.

  - `getErrorCode(): "request_body_encoding_unsupported"`

  - `getDetails(): RequestBodyEncodingUnsupportedErrorDetails`

    - `"request_body_encoding_unsupported" errorCode`

### RequestJSONValuesLimitExceededException

HTTP status 400, error code `request_json_values_limit_exceeded`

- `class RequestJSONValuesLimitExceededException extends BadRequestException`

  The request body holds more JSON values than the limit. Each string, number, boolean, null, array and object counts, at any depth; object keys do not. Send a request with fewer values.

  - `getErrorCode(): "request_json_values_limit_exceeded"`

  - `getDetails(): RequestJSONValuesLimitExceededErrorDetails`

    - `"request_json_values_limit_exceeded" errorCode`

### StorageNotApprovedException

HTTP status 400, error code `storage_not_approved`

- `class StorageNotApprovedException extends BadRequestException`

  Anthropic has not approved keeping data in a customer-owned storage bucket for the organization, project or user profile this request applies to, or has paused or withdrawn its approval. If you did not expect this, contact Anthropic.

  - `getErrorCode(): "storage_not_approved"`

  - `getDetails(): StorageNotApprovedErrorDetails`

    - `"storage_not_approved" errorCode`

### UnsupportedCharsetException

HTTP status 400, error code `unsupported_charset`

- `class UnsupportedCharsetException extends BadRequestException`

  The request's `Content-Type` header names a charset other than UTF-8, ISO-8859-1 or US-ASCII. Send the request with no charset, or with one of these.

  - `getErrorCode(): "unsupported_charset"`

  - `getDetails(): UnsupportedCharsetErrorDetails`

    - `"unsupported_charset" errorCode`

### WorkspaceHumanReviewDisabledException

HTTP status 400, error code `workspace_human_review_disabled`

- `class WorkspaceHumanReviewDisabledException extends BadRequestException`

  The request's Workspace has Human Review turned off, and this operation is not available there. Use a Workspace with Human Review on.

  - `getErrorCode(): "workspace_human_review_disabled"`

  - `getDetails(): WorkspaceHumanReviewDisabledErrorDetails`

    - `"workspace_human_review_disabled" errorCode`

### LinkedOrganizationBillingUnavailableException

HTTP status 402, error code `linked_organization_billing_unavailable`

- `class LinkedOrganizationBillingUnavailableException extends PaymentRequiredException`

  Anthropic cannot currently bill the organization linked to the request's user profile, for a reason that lies with that organization's own account. The response does not say what the reason is.

  - `getErrorCode(): "linked_organization_billing_unavailable"`

  - `getDetails(): LinkedOrganizationBillingUnavailableErrorDetails`

    - `"linked_organization_billing_unavailable" errorCode`

### LinkedOrganizationSpendLimitReachedException

HTTP status 402, error code `linked_organization_spend_limit_reached`

- `class LinkedOrganizationSpendLimitReachedException extends PaymentRequiredException`

  The organization linked to the request's user profile has reached a spend limit that it set, or lacks credit for the request. The response does not say which applies.

  - `getErrorCode(): "linked_organization_spend_limit_reached"`

  - `getDetails(): LinkedOrganizationSpendLimitReachedErrorDetails`

    - `"linked_organization_spend_limit_reached" errorCode`

### LinkedBillingRequiredException

HTTP status 403, error code `linked_billing_required`

- `class LinkedBillingRequiredException extends PermissionDeniedException`

  The organization can only send requests that are billed to a customer through Linked billing. This request doesn't bill a user profile, or it bills one that's linked to the organization itself. Set `billing_policy.bill_to` to `"user_profile"` and name the customer's user profile in the `anthropic-user-profile-id` header.

  - `getErrorCode(): "linked_billing_required"`

  - `getDetails(): LinkedBillingRequiredErrorDetails`

    - `"linked_billing_required" errorCode`

### OrganizationMediaURLsDisabledException

HTTP status 403, error code `organization_media_urls_disabled`

- `class OrganizationMediaURLsDisabledException extends PermissionDeniedException`

  An admin of the organization has turned off URL sources in the Console, so the request cannot give an image or document by URL.

  - `getErrorCode(): "organization_media_urls_disabled"`

  - `getDetails(): OrganizationMediaURLsDisabledErrorDetails`

    - `"organization_media_urls_disabled" errorCode`

### SandboxEgressRestrictedException

HTTP status 403, error code `sandbox_egress_restricted`

- `class SandboxEgressRestrictedException extends PermissionDeniedException`

  The request came from a Claude sandbox with restricted network access, which is not allowed to make this request. Send it from outside the sandbox, or from a sandbox with unrestricted network access.

  - `getErrorCode(): "sandbox_egress_restricted"`

  - `getDetails(): SandboxEgressRestrictedErrorDetails`

    - `"sandbox_egress_restricted" errorCode`

### SkillNameTakenException

HTTP status 409, error code `skill_name_taken`

- `class SkillNameTakenException extends ConflictException`

  One of the Plugin's skills has the name of an organization skill that this API does not list. `skill_name` is that name.

  - `getErrorCode(): "skill_name_taken"`

  - `getDetails(): SkillNameTakenErrorDetails`

    - `"skill_name_taken" errorCode`

    - `string skillName`

### RequestBodyTooLargeAfterDecodingException

HTTP status 413, error code `request_body_too_large_after_decoding`

- `class RequestBodyTooLargeAfterDecodingException extends ContentTooLargeException`

  The compressed request body exceeds the request size limit once decoded.

  - `getErrorCode(): "request_body_too_large_after_decoding"`

  - `getDetails(): RequestBodyTooLargeAfterDecodingErrorDetails`

    - `"request_body_too_large_after_decoding" errorCode`

### ContractSpendLimitReachedException

HTTP status 429, error code `contract_spend_limit_reached`

- `class ContractSpendLimitReachedException extends RateLimitException`

  The organization has reached the spend limit of its contract.

  - `getErrorCode(): "contract_spend_limit_reached"`

  - `getDetails(): ContractSpendLimitReachedErrorDetails`

    - `"contract_spend_limit_reached" errorCode`

### EnforcedSpendLimitReachedException

HTTP status 429, error code `enforced_spend_limit_reached`

- `class EnforcedSpendLimitReachedException extends RateLimitException`

  The organization has crossed the monthly API usage threshold of its API tier.

  - `getErrorCode(): "enforced_spend_limit_reached"`

  - `getDetails(): EnforcedSpendLimitReachedErrorDetails`

    - `"enforced_spend_limit_reached" errorCode`

### RampLimitExceededException

HTTP status 429, error code `ramp_limit_exceeded`

- `class RampLimitExceededException extends RateLimitException`

  The request would exceed a ramp limit, which caps how fast usage can grow. Retry after the time in the `retry-after` header.

  - `getErrorCode(): "ramp_limit_exceeded"`

  - `getDetails(): RampLimitExceededErrorDetails`

    - `"ramp_limit_exceeded" errorCode`

### AuthorizationCheckInconclusiveException

HTTP status 503, error code `authorization_check_inconclusive`

- `class AuthorizationCheckInconclusiveException extends ServiceUnavailableException`

  A required authorization check could not be completed for this request, and retrying will not help. Contact Anthropic support.

  - `getErrorCode(): "authorization_check_inconclusive"`

  - `getDetails(): AuthorizationCheckInconclusiveErrorDetails`

    - `"authorization_check_inconclusive" errorCode`

### AuthorizationCheckUnavailableException

HTTP status 503, error code `authorization_check_unavailable`

- `class AuthorizationCheckUnavailableException extends ServiceUnavailableException`

  One of the organization's approvals from Anthropic could not be read right now, so nothing was done. Retry, after the `Retry-After` delay if the response gives one.

  - `getErrorCode(): "authorization_check_unavailable"`

  - `getDetails(): AuthorizationCheckUnavailableErrorDetails`

    - `"authorization_check_unavailable" errorCode`

### CMEKContextUnavailableException

HTTP status 503, error code `cmek_context_unavailable`

- `class CMEKContextUnavailableException extends ServiceUnavailableException`

  The workspace's encryption settings could not be read, so the request was refused. Retry in a few minutes.

  - `getErrorCode(): "cmek_context_unavailable"`

  - `getDetails(): CMEKContextUnavailableErrorDetails`

    - `"cmek_context_unavailable" errorCode`

### CMEKKeyUnreachableException

HTTP status 503, error code `cmek_key_unreachable`

- `class CMEKKeyUnreachableException extends ServiceUnavailableException`

  The workspace's customer-managed encryption key could not be reached. Retry the request; if this continues, check that the key is available in your key management service, or contact Anthropic support.

  - `getErrorCode(): "cmek_key_unreachable"`

  - `getDetails(): CMEKKeyUnreachableErrorDetails`

    - `"cmek_key_unreachable" errorCode`

### StorageNotReadyException

HTTP status 503, error code `storage_not_ready`

- `class StorageNotReadyException extends ServiceUnavailableException`

  This workspace's storage isn't ready. Try again in a minute. If it still isn't ready after 10 minutes, check its status under Storage destinations in the Claude Console, then contact your Anthropic account team.

  - `getErrorCode(): "storage_not_ready"`

  - `getDetails(): StorageNotReadyErrorDetails`

    - `"storage_not_ready" errorCode`
