---
title: Shared
url: https://platform.claude.com/docs/en/api/typescript/$shared
---

# Shared

## Errors

### AccessTransparencyNotApprovedError

HTTP status 400, error code `access_transparency_not_approved`

- `class AccessTransparencyNotApprovedError extends BadRequestError`

  Access Transparency applies to this request, and Anthropic has not approved Access Transparency for the request's user profile or, if there is none, for the organization. Use an approved user profile, use a workspace without Access Transparency if your organization has one, or contact Anthropic support.

  - `errorCode: "access_transparency_not_approved"`

  - `details: AccessTransparencyNotApprovedErrorDetails`

    - `error_code: "access_transparency_not_approved"`

### AccessTransparencyRequiredError

HTTP status 400, error code `access_transparency_required`

- `class AccessTransparencyRequiredError extends BadRequestError`

  The request needs Access Transparency, which is off, and can't turn it on. The error's `message` says what to do next.

  - `errorCode: "access_transparency_required"`

  - `details: AccessTransparencyRequiredErrorDetails`

    - `error_code: "access_transparency_required"`

### ClaudeCodeKeyCreatorNotMemberError

HTTP status 400, error code `claude_code_key_creator_not_member`

- `class ClaudeCodeKeyCreatorNotMemberError extends BadRequestError`

  The API key belongs to the Claude Code workspace, and the user who created it is no longer a member of the organization or of that workspace.

  - `errorCode: "claude_code_key_creator_not_member"`

  - `details: ClaudeCodeKeyCreatorNotMemberErrorDetails`

    - `error_code: "claude_code_key_creator_not_member"`

### ClaudeCodeVersionTooOldError

HTTP status 400, error code `claude_code_version_too_old`

- `class ClaudeCodeVersionTooOldError extends BadRequestError`

  The request comes from a Claude Code version older than the minimum that the requested model or the organization requires. Update Claude Code, then retry.

  - `errorCode: "claude_code_version_too_old"`

  - `details: ClaudeCodeVersionTooOldErrorDetails`

    - `error_code: "claude_code_version_too_old"`

### CMEKKeyDisabledError

HTTP status 400, error code `cmek_key_disabled`

- `class CMEKKeyDisabledError extends BadRequestError`

  The workspace's customer-managed encryption key is disabled or revoked. Re-enable the key, then retry.

  - `errorCode: "cmek_key_disabled"`

  - `details: CMEKKeyDisabledErrorDetails`

    - `error_code: "cmek_key_disabled"`

### CMEKKeyNetworkBlockedError

HTTP status 400, error code `cmek_key_network_blocked`

- `class CMEKKeyNetworkBlockedError extends BadRequestError`

  The key management service's network access controls blocked the request to the workspace's customer-managed encryption key. The key itself may be healthy.

  - `errorCode: "cmek_key_network_blocked"`

  - `details: CMEKKeyNetworkBlockedErrorDetails`

    - `error_code: "cmek_key_network_blocked"`

### CMEKNotApprovedError

HTTP status 400, error code `cmek_not_approved`

- `class CMEKNotApprovedError extends BadRequestError`

  Anthropic has not approved customer-managed encryption keys for the organization, project or user profile this request applies to, or has paused or withdrawn its approval. If you did not expect this, contact Anthropic.

  - `errorCode: "cmek_not_approved"`

  - `details: CMEKNotApprovedErrorDetails`

    - `error_code: "cmek_not_approved"`

### HumanReviewExemptionNotApprovedError

HTTP status 400, error code `human_review_exemption_not_approved`

- `class HumanReviewExemptionNotApprovedError extends BadRequestError`

  Human review is off for this request, and Anthropic has not approved that for the user profile the request names or, if none is named or attached to the workspace, for the organization. Name an approved user profile, use a workspace with human review on, or contact Anthropic support.

  - `errorCode: "human_review_exemption_not_approved"`

  - `details: HumanReviewExemptionNotApprovedErrorDetails`

    - `error_code: "human_review_exemption_not_approved"`

### InferenceGeoRequiredError

HTTP status 400, error code `inference_geo_required`

- `class InferenceGeoRequiredError extends BadRequestError`

  The request sets no `inference_geo`, and its workspace has no default inference geo that the request can use. Set `inference_geo` on the request, or set the workspace's default.

  - `errorCode: "inference_geo_required"`

  - `details: InferenceGeoRequiredErrorDetails`

    - `error_code: "inference_geo_required"`

### OrganizationOnHoldError

HTTP status 400, error code `organization_on_hold`

- `class OrganizationOnHoldError extends BadRequestError`

  Anthropic has disabled the organization for trust and safety reasons. An organization disabled for any other reason, such as billing, does not get this code. `appeal_url`, when present, is where the organization can appeal.

  - `errorCode: "organization_on_hold"`

  - `details: OrganizationOnHoldErrorDetails`

    - `error_code: "organization_on_hold"`

    - `appeal_url?: string | null`

### OrganizationTypeNotSupportedError

HTTP status 400, error code `organization_type_not_supported`

- `class OrganizationTypeNotSupportedError extends BadRequestError`

  The endpoint does not support the organization's type. Each endpoint's description says which organization types it supports.

  - `errorCode: "organization_type_not_supported"`

  - `details: OrganizationTypeNotSupportedErrorDetails`

    - `error_code: "organization_type_not_supported"`

### OrganizationURLFetchDisabledError

HTTP status 400, error code `organization_url_fetch_disabled`

- `class OrganizationURLFetchDisabledError extends BadRequestError`

  Anthropic has turned off URL image and document sources, the `web_fetch` tool and `mcp_servers` for the organization, so the request cannot use them.

  - `errorCode: "organization_url_fetch_disabled"`

  - `details: OrganizationURLFetchDisabledErrorDetails`

    - `error_code: "organization_url_fetch_disabled"`

### ParentOrganizationRequiredError

HTTP status 400, error code `parent_organization_required`

- `class ParentOrganizationRequiredError extends BadRequestError`

  The endpoint serves only organizations that belong to a parent organization, and this organization belongs to none.

  - `errorCode: "parent_organization_required"`

  - `details: ParentOrganizationRequiredErrorDetails`

    - `error_code: "parent_organization_required"`

### RequestBodyEncodingInvalidError

HTTP status 400, error code `request_body_encoding_invalid`

- `class RequestBodyEncodingInvalidError extends BadRequestError`

  The request body is not valid for its `Content-Encoding`.

  - `errorCode: "request_body_encoding_invalid"`

  - `details: RequestBodyEncodingInvalidErrorDetails`

    - `error_code: "request_body_encoding_invalid"`

### RequestBodyEncodingUnsupportedError

HTTP status 400, error code `request_body_encoding_unsupported`

- `class RequestBodyEncodingUnsupportedError extends BadRequestError`

  The request's `Content-Encoding` is not supported.

  - `errorCode: "request_body_encoding_unsupported"`

  - `details: RequestBodyEncodingUnsupportedErrorDetails`

    - `error_code: "request_body_encoding_unsupported"`

### RequestJSONValuesLimitExceededError

HTTP status 400, error code `request_json_values_limit_exceeded`

- `class RequestJSONValuesLimitExceededError extends BadRequestError`

  The request body holds more JSON values than the limit. Each string, number, boolean, null, array and object counts, at any depth; object keys do not. Send a request with fewer values.

  - `errorCode: "request_json_values_limit_exceeded"`

  - `details: RequestJSONValuesLimitExceededErrorDetails`

    - `error_code: "request_json_values_limit_exceeded"`

### StorageNotApprovedError

HTTP status 400, error code `storage_not_approved`

- `class StorageNotApprovedError extends BadRequestError`

  Anthropic has not approved keeping data in a customer-owned storage bucket for the organization, project or user profile this request applies to, or has paused or withdrawn its approval. If you did not expect this, contact Anthropic.

  - `errorCode: "storage_not_approved"`

  - `details: StorageNotApprovedErrorDetails`

    - `error_code: "storage_not_approved"`

### UnsupportedCharsetError

HTTP status 400, error code `unsupported_charset`

- `class UnsupportedCharsetError extends BadRequestError`

  The request's `Content-Type` header names a charset other than UTF-8, ISO-8859-1 or US-ASCII. Send the request with no charset, or with one of these.

  - `errorCode: "unsupported_charset"`

  - `details: UnsupportedCharsetErrorDetails`

    - `error_code: "unsupported_charset"`

### WorkspaceHumanReviewDisabledError

HTTP status 400, error code `workspace_human_review_disabled`

- `class WorkspaceHumanReviewDisabledError extends BadRequestError`

  The request's Workspace has Human Review turned off, and this operation is not available there. Use a Workspace with Human Review on.

  - `errorCode: "workspace_human_review_disabled"`

  - `details: WorkspaceHumanReviewDisabledErrorDetails`

    - `error_code: "workspace_human_review_disabled"`

### LinkedOrganizationBillingUnavailableError

HTTP status 402, error code `linked_organization_billing_unavailable`

- `class LinkedOrganizationBillingUnavailableError extends PaymentRequiredError`

  Anthropic cannot currently bill the organization linked to the request's user profile, for a reason that lies with that organization's own account. The response does not say what the reason is.

  - `errorCode: "linked_organization_billing_unavailable"`

  - `details: LinkedOrganizationBillingUnavailableErrorDetails`

    - `error_code: "linked_organization_billing_unavailable"`

### LinkedOrganizationSpendLimitReachedError

HTTP status 402, error code `linked_organization_spend_limit_reached`

- `class LinkedOrganizationSpendLimitReachedError extends PaymentRequiredError`

  The organization linked to the request's user profile has reached a spend limit that it set, or lacks credit for the request. The response does not say which applies.

  - `errorCode: "linked_organization_spend_limit_reached"`

  - `details: LinkedOrganizationSpendLimitReachedErrorDetails`

    - `error_code: "linked_organization_spend_limit_reached"`

### LinkedBillingRequiredError

HTTP status 403, error code `linked_billing_required`

- `class LinkedBillingRequiredError extends PermissionDeniedError`

  The organization can only send requests that are billed to a customer through Linked billing. This request doesn't bill a user profile, or it bills one that's linked to the organization itself. Set `billing_policy.bill_to` to `"user_profile"` and name the customer's user profile in the `anthropic-user-profile-id` header.

  - `errorCode: "linked_billing_required"`

  - `details: LinkedBillingRequiredErrorDetails`

    - `error_code: "linked_billing_required"`

### OrganizationMediaURLsDisabledError

HTTP status 403, error code `organization_media_urls_disabled`

- `class OrganizationMediaURLsDisabledError extends PermissionDeniedError`

  An admin of the organization has turned off URL sources in the Console, so the request cannot give an image or document by URL.

  - `errorCode: "organization_media_urls_disabled"`

  - `details: OrganizationMediaURLsDisabledErrorDetails`

    - `error_code: "organization_media_urls_disabled"`

### SandboxEgressRestrictedError

HTTP status 403, error code `sandbox_egress_restricted`

- `class SandboxEgressRestrictedError extends PermissionDeniedError`

  The request came from a Claude sandbox with restricted network access, which is not allowed to make this request. Send it from outside the sandbox, or from a sandbox with unrestricted network access.

  - `errorCode: "sandbox_egress_restricted"`

  - `details: SandboxEgressRestrictedErrorDetails`

    - `error_code: "sandbox_egress_restricted"`

### SkillNameTakenError

HTTP status 409, error code `skill_name_taken`

- `class SkillNameTakenError extends ConflictError`

  One of the Plugin's skills has the name of an organization skill that this API does not list. `skill_name` is that name.

  - `errorCode: "skill_name_taken"`

  - `details: SkillNameTakenErrorDetails`

    - `error_code: "skill_name_taken"`

    - `skill_name: string`

### RequestBodyTooLargeAfterDecodingError

HTTP status 413, error code `request_body_too_large_after_decoding`

- `class RequestBodyTooLargeAfterDecodingError extends ContentTooLargeError`

  The compressed request body exceeds the request size limit once decoded.

  - `errorCode: "request_body_too_large_after_decoding"`

  - `details: RequestBodyTooLargeAfterDecodingErrorDetails`

    - `error_code: "request_body_too_large_after_decoding"`

### ContractSpendLimitReachedError

HTTP status 429, error code `contract_spend_limit_reached`

- `class ContractSpendLimitReachedError extends RateLimitError`

  The organization has reached the spend limit of its contract.

  - `errorCode: "contract_spend_limit_reached"`

  - `details: ContractSpendLimitReachedErrorDetails`

    - `error_code: "contract_spend_limit_reached"`

### EnforcedSpendLimitReachedError

HTTP status 429, error code `enforced_spend_limit_reached`

- `class EnforcedSpendLimitReachedError extends RateLimitError`

  The organization has crossed the monthly API usage threshold of its API tier.

  - `errorCode: "enforced_spend_limit_reached"`

  - `details: EnforcedSpendLimitReachedErrorDetails`

    - `error_code: "enforced_spend_limit_reached"`

### RampLimitExceededError

HTTP status 429, error code `ramp_limit_exceeded`

- `class RampLimitExceededError extends RateLimitError`

  The request would exceed a ramp limit, which caps how fast usage can grow. Retry after the time in the `retry-after` header.

  - `errorCode: "ramp_limit_exceeded"`

  - `details: RampLimitExceededErrorDetails`

    - `error_code: "ramp_limit_exceeded"`

### AuthorizationCheckInconclusiveError

HTTP status 503, error code `authorization_check_inconclusive`

- `class AuthorizationCheckInconclusiveError extends ServiceUnavailableError`

  A required authorization check could not be completed for this request, and retrying will not help. Contact Anthropic support.

  - `errorCode: "authorization_check_inconclusive"`

  - `details: AuthorizationCheckInconclusiveErrorDetails`

    - `error_code: "authorization_check_inconclusive"`

### AuthorizationCheckUnavailableError

HTTP status 503, error code `authorization_check_unavailable`

- `class AuthorizationCheckUnavailableError extends ServiceUnavailableError`

  One of the organization's approvals from Anthropic could not be read right now, so nothing was done. Retry, after the `Retry-After` delay if the response gives one.

  - `errorCode: "authorization_check_unavailable"`

  - `details: AuthorizationCheckUnavailableErrorDetails`

    - `error_code: "authorization_check_unavailable"`

### CMEKContextUnavailableError

HTTP status 503, error code `cmek_context_unavailable`

- `class CMEKContextUnavailableError extends ServiceUnavailableError`

  The workspace's encryption settings could not be read, so the request was refused. Retry in a few minutes.

  - `errorCode: "cmek_context_unavailable"`

  - `details: CMEKContextUnavailableErrorDetails`

    - `error_code: "cmek_context_unavailable"`

### CMEKKeyUnreachableError

HTTP status 503, error code `cmek_key_unreachable`

- `class CMEKKeyUnreachableError extends ServiceUnavailableError`

  The workspace's customer-managed encryption key could not be reached. Retry the request; if this continues, check that the key is available in your key management service, or contact Anthropic support.

  - `errorCode: "cmek_key_unreachable"`

  - `details: CMEKKeyUnreachableErrorDetails`

    - `error_code: "cmek_key_unreachable"`

### StorageNotReadyError

HTTP status 503, error code `storage_not_ready`

- `class StorageNotReadyError extends ServiceUnavailableError`

  This workspace's storage isn't ready. Try again in a minute. If it still isn't ready after 10 minutes, check its status under Storage destinations in the Claude Console, then contact your Anthropic account team.

  - `errorCode: "storage_not_ready"`

  - `details: StorageNotReadyErrorDetails`

    - `error_code: "storage_not_ready"`

## Types

```ts
/** Access Transparency applies to this request, and Anthropic has not approved Access Transparency for the request's user profile or, if there is none, for the organization. Use an approved user profile, use a workspace without Access Transparency if your organization has one, or contact Anthropic support. */
interface AccessTransparencyNotApprovedErrorDetails {
  error_code: "access_transparency_not_approved";
}

/** The request needs Access Transparency, which is off, and can't turn it on. The error's `message` says what to do next. */
interface AccessTransparencyRequiredErrorDetails {
  error_code: "access_transparency_required";
}

interface APIErrorObject {
  /** The broad category of the error. */
  type: "api_error";
  /** A human-readable explanation of the error. Its wording can change, so don't match on it. */
  message: string; // default: Internal server error
}

interface AuthenticationErrorObject {
  /** The broad category of the error. */
  type: "authentication_error";
  /** A human-readable explanation of the error. Its wording can change, so don't match on it. */
  message: string; // default: Authentication error
}

/** A required authorization check could not be completed for this request, and retrying will not help. Contact Anthropic support. */
interface AuthorizationCheckInconclusiveErrorDetails {
  error_code: "authorization_check_inconclusive";
}

/** One of the organization's approvals from Anthropic could not be read right now, so nothing was done. Retry, after the `Retry-After` delay if the response gives one. */
interface AuthorizationCheckUnavailableErrorDetails {
  error_code: "authorization_check_unavailable";
}

interface BillingErrorObject {
  /** The broad category of the error. */
  type: "billing_error";
  /** A human-readable explanation of the error. Its wording can change, so don't match on it. */
  message: string; // default: Billing error
}

/** The API key belongs to the Claude Code workspace, and the user who created it is no longer a member of the organization or of that workspace. */
interface ClaudeCodeKeyCreatorNotMemberErrorDetails {
  error_code: "claude_code_key_creator_not_member";
}

/** The request comes from a Claude Code version older than the minimum that the requested model or the organization requires. Update Claude Code, then retry. */
interface ClaudeCodeVersionTooOldErrorDetails {
  error_code: "claude_code_version_too_old";
}

/** The workspace's encryption settings could not be read, so the request was refused. Retry in a few minutes. */
interface CMEKContextUnavailableErrorDetails {
  error_code: "cmek_context_unavailable";
}

/** The workspace's customer-managed encryption key is disabled or revoked. Re-enable the key, then retry. */
interface CMEKKeyDisabledErrorDetails {
  error_code: "cmek_key_disabled";
}

/** The key management service's network access controls blocked the request to the workspace's customer-managed encryption key. The key itself may be healthy. */
interface CMEKKeyNetworkBlockedErrorDetails {
  error_code: "cmek_key_network_blocked";
}

/** The workspace's customer-managed encryption key could not be reached. Retry the request; if this continues, check that the key is available in your key management service, or contact Anthropic support. */
interface CMEKKeyUnreachableErrorDetails {
  error_code: "cmek_key_unreachable";
}

/** Anthropic has not approved customer-managed encryption keys for the organization, project or user profile this request applies to, or has paused or withdrawn its approval. If you did not expect this, contact Anthropic. */
interface CMEKNotApprovedErrorDetails {
  error_code: "cmek_not_approved";
}

/** The organization has reached the spend limit of its contract. */
interface ContractSpendLimitReachedErrorDetails {
  error_code: "contract_spend_limit_reached";
}

/** The organization has crossed the monthly API usage threshold of its API tier. */
interface EnforcedSpendLimitReachedErrorDetails {
  error_code: "enforced_spend_limit_reached";
}

type ErrorDetails = AccessTransparencyNotApprovedErrorDetails | AvailableToolsLimitExceededErrorDetails | ClaudeCodeKeyCreatorNotMemberErrorDetails | ClaudeCodeVersionTooOldErrorDetails | CMEKKeyDisabledErrorDetails | CMEKKeyNetworkBlockedErrorDetails | CMEKNotApprovedErrorDetails | CompactionBlockAmbiguousErrorDetails | CompactionBlockMisplacedErrorDetails | CompactionContentMismatchErrorDetails | CompactionIncompleteTurnErrorDetails | CompactionNothingToSummarizeErrorDetails | CompactionSignatureInvalidErrorDetails | CompactionTooManyToolReferencesErrorDetails | CompactionToolChangesMismatchErrorDetails | HumanReviewExemptionNotApprovedErrorDetails | ImageDimensionsTooLargeErrorDetails | InferenceGeoRequiredErrorDetails | MediaDownloadFailedErrorDetails | MediaProcessingFailedErrorDetails | OrganizationOnHoldErrorDetails | OrganizationURLFetchDisabledErrorDetails | RequestBodyEncodingInvalidErrorDetails | RequestBodyEncodingUnsupportedErrorDetails | RequestJSONValuesLimitExceededErrorDetails | StorageNotApprovedErrorDetails | ThreadAlreadyContinuedErrorDetails | ThreadContinueInFlightErrorDetails | ThreadFingerprintMismatchErrorDetails | ThreadUnsupportedRequestErrorDetails | ToolNameConflictErrorDetails | ToolReferenceUnresolvedErrorDetails | UserProfileRequiredErrorDetails | LinkedOrganizationBillingUnavailableErrorDetails | LinkedOrganizationSpendLimitReachedErrorDetails | LinkedBillingRequiredErrorDetails | OrganizationMediaURLsDisabledErrorDetails | UserProfileBillingNotAuthorizedErrorDetails | UserProfileNotBillableErrorDetails | ThreadNotFoundErrorDetails | SkillReadBlockedUndecryptableErrorDetails | RequestBodyTooLargeAfterDecodingErrorDetails | ContractSpendLimitReachedErrorDetails | EnforcedSpendLimitReachedErrorDetails | RampLimitExceededErrorDetails | SchemaCompilationRateLimitExceededErrorDetails | AuthorizationCheckInconclusiveErrorDetails | AuthorizationCheckUnavailableErrorDetails | CMEKKeyUnreachableErrorDetails | StorageNotReadyErrorDetails | CompactionUnavailableErrorDetails | DocumentTextLimitExceededErrorDetails | WorkspaceHumanReviewDisabledErrorDetails | StorageQuotaExceededErrorDetails | FileNotDownloadableErrorDetails | FileExpiredErrorDetails | CMEKContextUnavailableErrorDetails | OrgAPIKeyLimitExceededErrorDetails | WorkspaceAPIKeyLimitExceededErrorDetails | APIKeyRequesterUnconfirmedErrorDetails | SandboxEgressRestrictedErrorDetails | UserProfileNotFoundErrorDetails | ExternalKeyInWorkspacePolicyErrorDetails | AlreadyMemberErrorDetails | CannotInviteEmailsWithUnverifiedDomainsErrorDetails | EmailDomainNotAllowedErrorDetails | InviteAlreadyExistsErrorDetails | OrgMemberLimitExceededErrorDetails | RBACGroupGrantsOwnerAccessErrorDetails | RBACGroupOwnerAccessUnconfirmedErrorDetails | CannotRemoveLastMemberErrorDetails | ConcurrentMembershipChangeErrorDetails | AccessTransparencyRequiredErrorDetails | ExternalKeyValidationFailedErrorDetails | ExternalKeyValidationTimedOutErrorDetails | KeyProfileMismatchErrorDetails | WorkspacePolicyViolationErrorDetails | ExternalKeyChangedErrorDetails | WorkspaceCreatedIncompleteErrorDetails | BAAConfirmationRequiredErrorDetails | StorageProfileMismatchErrorDetails | UserProfileClearedErrorDetails | ChangeOutcomeUnknownErrorDetails | StorageAttachedDuringArchiveErrorDetails | WorkspaceMemberLimitExceededErrorDetails | ComplianceAPIInUseErrorDetails | OrganizationTypeNotSupportedErrorDetails | ParentOrganizationRequiredErrorDetails | RBACRoleNotFoundErrorDetails | UnsupportedCharsetErrorDetails | PluginNameTakenErrorDetails | SkillNameTakenErrorDetails | RegistrationPendingErrorDetails | ScanFailedErrorDetails | ScanPendingErrorDetails | BetaMCPServerNameInvalidErrorDetails | BetaResumptionRequestChangedErrorDetails | BetaResumptionTokenInvalidErrorDetails | BetaResumptionTokenRequiredErrorDetails | BetaResumptionTokenUnusableErrorDetails | BetaOrganizationMCPServersDisabledErrorDetails | BetaResumptionTokenCheckUnavailableErrorDetails | BetaEnvironmentCreateDisabledErrorDetails | BetaEnvironmentArchivedErrorDetails | BetaInvalidConfigTypeChangeErrorDetails | BetaEnvironmentUpdateDisabledErrorDetails | BetaHeartbeatPreconditionFailedErrorDetails | BetaInvalidMetadataErrorDetails | BetaEligibilityListNotFoundErrorDetails | BetaEligibilityListFileRetiredErrorDetails | BetaGrantRequiredErrorDetails | BetaOrganizationNotEligibleErrorDetails | BetaProviderNotAllowedErrorDetails | BetaUnsupportedRegionErrorDetails | BetaStorageAlreadyRegisteredErrorDetails | BetaInvalidStorageARNErrorDetails | BetaExternalStorageInUseErrorDetails | BetaExternalStorageInWorkspacePolicyErrorDetails | BetaStorageVerificationFailedErrorDetails | BetaExternalKeyNotFoundErrorDetails | BetaExternalKeyProviderMismatchErrorDetails | BetaGCPProjectNotVerifiedErrorDetails | BetaRegionNotSupportedErrorDetails | BetaGCPProjectControlledByAnotherOrganizationErrorDetails | BetaStorageInUseErrorDetails | BetaCannotSignOutPrimaryOwnerErrorDetails | BetaCannotSignOutSelfErrorDetails | BetaOrganizationNotEnrolledInBetaErrorDetails | BetaCannotSignOutManagedMemberErrorDetails | BetaCannotSignOutMembershipAdminErrorDetails | BetaCannotSignOutOwnerErrorDetails | BetaCannotSignOutPrivilegedMemberErrorDetails | BetaApprovalRequiredErrorDetails | BetaExternalStorageNotAvailableErrorDetails | BetaHumanReviewNotAvailableErrorDetails | BetaHumanReviewOnWithExternalStorageErrorDetails | BetaStorageCapacityReachedErrorDetails | BetaStorageNotAttachableErrorDetails | BetaTranscriptsStorageRequiredErrorDetails | BetaStorageAttachLimitReachedErrorDetails | BetaStorageProfileStillRequiredErrorDetails | BetaStorageChangedConcurrentlyErrorDetails | BetaWorkspaceChangedConcurrentlyErrorDetails | BetaIPNotInAllowedRangeErrorDetails | BetaIPAllowlistCannotRemoveLastRangeErrorDetails | BetaIPAllowlistDuplicateRangeErrorDetails | BetaIPAllowlistRangeTooBroadErrorDetails | BetaIPAllowlistTooManyChangesErrorDetails | BetaIPAllowlistTooManyRangesErrorDetails | BetaIPAllowlistWouldLockOutErrorDetails | BetaIPAllowlistChangesDisabledErrorDetails | BetaIPAllowlistBusyErrorDetails | BetaIPAllowlistVersionMismatchErrorDetails | BetaReportPageTooLargeErrorDetails | BetaTooManyReportGroupsErrorDetails | BetaSpendLimitsAdminAPIWritesNotEnabledErrorDetails | BetaTooManyConnectorsErrorDetails | BetaTooManyConnectorRequestsErrorDetails | BetaConnectorPreviouslyRemovedErrorDetails | BetaConnectorRequestDeniedErrorDetails | BetaConnectorRequiresSetupErrorDetails | BetaConnectorUnavailableErrorDetails | BetaLegalAttestationRequiredErrorDetails | BetaBlockNotRemovedErrorDetails | BetaConnectorRequestApprovedErrorDetails | BetaBlockNotRecordedErrorDetails | BetaTagKeyNotListErrorDetails | BetaInvalidTagValueErrorDetails | BetaTagKeyArchivedErrorDetails | BetaTooManyListedTagValuesErrorDetails | BetaTagValueArchivedErrorDetails | BetaTagValueNotOnListErrorDetails | BetaTooManyUnlistedTagValuesErrorDetails | BetaUnknownTagKeyErrorDetails | BetaRequestBodyTimeoutErrorDetails | BetaSettingsDocumentLimitExceededErrorDetails | BetaSettingsHistoryLimitExceededErrorDetails | BetaCMEKFeatureUnsupportedErrorDetails | BetaRBACGroupManagedSettingsNotFoundErrorDetails | BetaRBACGroupOrderLimitExceededErrorDetails | BetaRBACGroupNotFoundErrorDetails | BetaSlackChannelSetUpSettingsRefusedErrorDetails | BetaAPIKeyScopeMissingErrorDetails | BetaClaudeTagWritesNotEnabledErrorDetails | BetaComplianceConfigurationRestrictedErrorDetails | BetaOrganizationLevelScopedAPIKeyRequiredErrorDetails | BetaEnvironmentNotFoundErrorDetails | BetaSlackChannelSetUpEnvironmentNotFoundErrorDetails | BetaSlackChannelSetUpSettingsConflictErrorDetails | BetaBundleLimitExceededErrorDetails | BetaCMEKNotRuledOutErrorDetails | BetaCMEKOperationUnsupportedErrorDetails | BetaRemoteSessionsNotEnabledErrorDetails | BetaBundleAttachmentNotSupportedErrorDetails | BetaBundleOnCallErrorDetails | BetaPluginLimitExceededErrorDetails | BetaPluginNotAvailableErrorDetails | BetaRepositoryLimitExceededErrorDetails | BetaRepositoryNotAvailableErrorDetails | BetaRepositoryReadOnlyErrorDetails | BetaRepositoryRenamedErrorDetails | BetaRepositoryWritableErrorDetails | BetaCredentialAuthRequiredErrorDetails | BetaCredentialHostNotAllowedErrorDetails | BetaCredentialHostRestrictedErrorDetails | BetaCredentialLimitExceededErrorDetails | BetaCredentialAlreadyExistsErrorDetails | BetaCredentialHostInUseErrorDetails | BetaCredentialReadOnlyErrorDetails | BetaClaudeTagCredentialsNotEnabledErrorDetails | BetaDomainLimitExceededErrorDetails | BetaDomainAlreadyExistsErrorDetails | BetaDomainReadOnlyErrorDetails;

type ErrorObject = InvalidRequestErrorObject | AuthenticationErrorObject | BillingErrorObject | PermissionErrorObject | NotFoundErrorObject | RateLimitErrorObject | GatewayTimeoutErrorObject | APIErrorObject | OverloadedErrorObject;

interface ErrorResponse {
  type: "error";
  error: ErrorObject;
  request_id: string | null;
}

type ErrorType = "invalid_request_error" | "authentication_error" | "billing_error" | "permission_error" | "not_found_error" | "rate_limit_error" | "timeout_error" | "api_error" | "overloaded_error" | "memory_precondition_failed_error" | "memory_path_conflict_error" | "conflict_error";

interface GatewayTimeoutErrorObject {
  /** The broad category of the error. */
  type: "timeout_error";
  /** A human-readable explanation of the error. Its wording can change, so don't match on it. */
  message: string; // default: Request timeout
}

/** Human review is off for this request, and Anthropic has not approved that for the user profile the request names or, if none is named or attached to the workspace, for the organization. Name an approved user profile, use a workspace with human review on, or contact Anthropic support. */
interface HumanReviewExemptionNotApprovedErrorDetails {
  error_code: "human_review_exemption_not_approved";
}

/** The request sets no `inference_geo`, and its workspace has no default inference geo that the request can use. Set `inference_geo` on the request, or set the workspace's default. */
interface InferenceGeoRequiredErrorDetails {
  error_code: "inference_geo_required";
}

interface InvalidRequestErrorObject {
  /** The broad category of the error. */
  type: "invalid_request_error";
  /** A human-readable explanation of the error. Its wording can change, so don't match on it. */
  message: string; // default: Invalid request
}

/** The organization can only send requests that are billed to a customer through Linked billing. This request doesn't bill a user profile, or it bills one that's linked to the organization itself. Set `billing_policy.bill_to` to `"user_profile"` and name the customer's user profile in the `anthropic-user-profile-id` header. */
interface LinkedBillingRequiredErrorDetails {
  error_code: "linked_billing_required";
}

/** Anthropic cannot currently bill the organization linked to the request's user profile, for a reason that lies with that organization's own account. The response does not say what the reason is. */
interface LinkedOrganizationBillingUnavailableErrorDetails {
  error_code: "linked_organization_billing_unavailable";
}

/** The organization linked to the request's user profile has reached a spend limit that it set, or lacks credit for the request. The response does not say which applies. */
interface LinkedOrganizationSpendLimitReachedErrorDetails {
  error_code: "linked_organization_spend_limit_reached";
}

interface NotFoundErrorObject {
  /** The broad category of the error. */
  type: "not_found_error";
  /** A human-readable explanation of the error. Its wording can change, so don't match on it. */
  message: string; // default: Not found
}

/** An admin of the organization has turned off URL sources in the Console, so the request cannot give an image or document by URL. */
interface OrganizationMediaURLsDisabledErrorDetails {
  error_code: "organization_media_urls_disabled";
}

/** Anthropic has disabled the organization for trust and safety reasons. An organization disabled for any other reason, such as billing, does not get this code. `appeal_url`, when present, is where the organization can appeal. */
interface OrganizationOnHoldErrorDetails {
  error_code: "organization_on_hold";
  appeal_url?: string | null;
}

/** The endpoint does not support the organization's type. Each endpoint's description says which organization types it supports. */
interface OrganizationTypeNotSupportedErrorDetails {
  error_code: "organization_type_not_supported";
}

/** Anthropic has turned off URL image and document sources, the `web_fetch` tool and `mcp_servers` for the organization, so the request cannot use them. */
interface OrganizationURLFetchDisabledErrorDetails {
  error_code: "organization_url_fetch_disabled";
}

interface OverloadedErrorObject {
  /** The broad category of the error. */
  type: "overloaded_error";
  /** A human-readable explanation of the error. Its wording can change, so don't match on it. */
  message: string; // default: Overloaded
}

/** The endpoint serves only organizations that belong to a parent organization, and this organization belongs to none. */
interface ParentOrganizationRequiredErrorDetails {
  error_code: "parent_organization_required";
}

interface PermissionErrorObject {
  /** The broad category of the error. */
  type: "permission_error";
  /** A human-readable explanation of the error. Its wording can change, so don't match on it. */
  message: string; // default: Permission denied
}

/** The request would exceed a ramp limit, which caps how fast usage can grow. Retry after the time in the `retry-after` header. */
interface RampLimitExceededErrorDetails {
  error_code: "ramp_limit_exceeded";
}

interface RateLimitErrorObject {
  /** The broad category of the error. */
  type: "rate_limit_error";
  /** A human-readable explanation of the error. Its wording can change, so don't match on it. */
  message: string; // default: Rate limited
}

/** The request body is not valid for its `Content-Encoding`. */
interface RequestBodyEncodingInvalidErrorDetails {
  error_code: "request_body_encoding_invalid";
}

/** The request's `Content-Encoding` is not supported. */
interface RequestBodyEncodingUnsupportedErrorDetails {
  error_code: "request_body_encoding_unsupported";
}

/** The compressed request body exceeds the request size limit once decoded. */
interface RequestBodyTooLargeAfterDecodingErrorDetails {
  error_code: "request_body_too_large_after_decoding";
}

/** The request body holds more JSON values than the limit. Each string, number, boolean, null, array and object counts, at any depth; object keys do not. Send a request with fewer values. */
interface RequestJSONValuesLimitExceededErrorDetails {
  error_code: "request_json_values_limit_exceeded";
}

/** The request came from a Claude sandbox with restricted network access, which is not allowed to make this request. Send it from outside the sandbox, or from a sandbox with unrestricted network access. */
interface SandboxEgressRestrictedErrorDetails {
  error_code: "sandbox_egress_restricted";
}

/** One of the Plugin's skills has the name of an organization skill that this API does not list. `skill_name` is that name. */
interface SkillNameTakenErrorDetails {
  error_code: "skill_name_taken";
  skill_name: string;
}

/** Anthropic has not approved keeping data in a customer-owned storage bucket for the organization, project or user profile this request applies to, or has paused or withdrawn its approval. If you did not expect this, contact Anthropic. */
interface StorageNotApprovedErrorDetails {
  error_code: "storage_not_approved";
}

/** This workspace's storage isn't ready. Try again in a minute. If it still isn't ready after 10 minutes, check its status under Storage destinations in the Claude Console, then contact your Anthropic account team. */
interface StorageNotReadyErrorDetails {
  error_code: "storage_not_ready";
}

/** The request's `Content-Type` header names a charset other than UTF-8, ISO-8859-1 or US-ASCII. Send the request with no charset, or with one of these. */
interface UnsupportedCharsetErrorDetails {
  error_code: "unsupported_charset";
}

/** The request's Workspace has Human Review turned off, and this operation is not available there. Use a Workspace with Human Review on. */
interface WorkspaceHumanReviewDisabledErrorDetails {
  error_code: "workspace_human_review_disabled";
}

/** The tools available after a message exceed a limit on their number or their size. */
interface AvailableToolsLimitExceededErrorDetails {
  error_code: "available_tools_limit_exceeded";
}

/** `messages` holds more than one `compaction` block with content. Send only the block the conversation returned last. */
interface CompactionBlockAmbiguousErrorDetails {
  error_code: "compaction_block_ambiguous";
}

/** The `compaction` block is not the first block of the conversation, or is in a `system` message. */
interface CompactionBlockMisplacedErrorDetails {
  error_code: "compaction_block_misplaced";
}

/** The `compaction` block's `content` differs from the text its `signature` recorded. */
interface CompactionContentMismatchErrorDetails {
  error_code: "compaction_content_mismatch";
}

/** The compaction request ends on an `assistant` turn that is not finished. */
interface CompactionIncompleteTurnErrorDetails {
  error_code: "compaction_incomplete_turn";
}

/** `messages` holds no `user` or `assistant` content to summarize or adopt. */
interface CompactionNothingToSummarizeErrorDetails {
  error_code: "compaction_nothing_to_summarize";
}

/** The `compaction` block's `signature` does not verify. */
interface CompactionSignatureInvalidErrorDetails {
  error_code: "compaction_signature_invalid";
}

/** The conversation references more distinct tools than a `compaction` block can record. */
interface CompactionTooManyToolReferencesErrorDetails {
  error_code: "compaction_too_many_tool_references";
}

/** The `compaction` block's `tool_changes` differs from what was returned with the block. */
interface CompactionToolChangesMismatchErrorDetails {
  error_code: "compaction_tool_changes_mismatch";
}

/** The longest side of one or more images in the request exceeds the image size limit. Scale each image in `paths` so that neither side exceeds `max_side_length_pixels`, or remove it, then retry. */
interface ImageDimensionsTooLargeErrorDetails {
  error_code: "image_dimensions_too_large";
  /** The limit the images exceeded: the largest width or height, in pixels, that an image on this request may have. */
  max_side_length_pixels: number;
  /** The position of every image over the limit, in the order you sent them, nested blocks included, such as `messages.0.content.1`, or `messages.0.content.1.content.0` for an image in a `tool_result` block. */
  paths: Array<string>;
}

/** One or more images or documents in the request could not be downloaded from their URLs, and trying again is not expected to help. Fix the URL of each block in `paths`, send its content another way, or remove it, then retry. */
interface MediaDownloadFailedErrorDetails {
  error_code: "media_download_failed";
  /** The position of every image or document block you sent that failed with this code, in the order you sent them, nested blocks included, such as `messages.0.content.1`, or `messages.0.content.1.content.0` for a block in a `tool_result` block. */
  paths: Array<string>;
}

/** The content of one or more images or documents in the request is corrupt, is not the kind of file that the block takes, or cannot be rendered. Replace or remove each block in `paths`, then retry. Token counting stops at the first PDF that fails, and then lists only that block. */
interface MediaProcessingFailedErrorDetails {
  error_code: "media_processing_failed";
  /** The position of every image or document block you sent that failed with this code, in the order you sent them, nested blocks included, such as `messages.0.content.1`, or `messages.0.content.1.content.0` for a block in a `tool_result` block. */
  paths: Array<string>;
}

/** The response that `previous_message_id` names has already been continued, and each response can be continued only once. Continue from the Thread's most recent response `id`. */
interface ThreadAlreadyContinuedErrorDetails {
  error_code: "thread_already_continued";
}

/** Another request is still continuing from the same `previous_message_id`. Wait for it to complete and continue from its response `id`, or replay the full conversation with `thread: {"type": "create"}`. */
interface ThreadContinueInFlightErrorDetails {
  error_code: "thread_continue_in_flight";
}

/** A field that must stay the same across a Thread's turns differs from the value stored with the Thread; the message names each such field. Send the stored values, or replay the full conversation with `thread: {"type": "create"}` to change them. */
interface ThreadFingerprintMismatchErrorDetails {
  error_code: "thread_fingerprint_mismatch";
}

/** The request combines `thread` with a request field or an organization setting that Threads do not support; `unsupported`, when present, names it. Send the full conversation without `thread`, or change that field. */
interface ThreadUnsupportedRequestErrorDetails {
  error_code: "thread_unsupported_request";
  /** Each entry names a request field or an organization setting that Threads do not support. On a value you do not recognize, send the full conversation without `thread`. */
  unsupported?: Array<ThreadUnsupportedFeatureName> | null;
}

/** A tool made available in `messages` takes a name that an available tool of another kind, or of another MCP server, already holds. */
interface ToolNameConflictErrorDetails {
  error_code: "tool_name_conflict";
}

/** A tool change or MCP tool listing references a tool or MCP server that is not defined at that position in the conversation. */
interface ToolReferenceUnresolvedErrorDetails {
  error_code: "tool_reference_unresolved";
}

/** The request sets `billing_policy.bill_to` to `"user_profile"` but names no user profile. Name the profile to bill in the `anthropic-user-profile-id` header. */
interface UserProfileRequiredErrorDetails {
  error_code: "user_profile_required";
}

/** The customer that the request's user profile represents has not authorized the caller to bill them, or the authorization that the request's credential uses has ended. The response does not say which applies. */
interface UserProfileBillingNotAuthorizedErrorDetails {
  error_code: "user_profile_billing_not_authorized";
}

/** The request's user profile cannot be billed. The response gives no more specific error code and does not say what the reason is. */
interface UserProfileNotBillableErrorDetails {
  error_code: "user_profile_not_billable";
}

/** No usable Thread state was found for `previous_message_id`. Replay the full conversation with `thread: {"type": "create"}` to start a new Thread. */
interface ThreadNotFoundErrorDetails {
  error_code: "thread_not_found";
}

/** A custom skill the request names is stored under an encryption key state the workspace cannot currently decrypt. */
interface SkillReadBlockedUndecryptableErrorDetails {
  error_code: "skill_read_blocked_undecryptable";
}

/** The request's JSON schemas can't be compiled now, usually because the organization reached its schema compilation limit. Retry after the time in the `retry-after` header. */
interface SchemaCompilationRateLimitExceededErrorDetails {
  error_code: "schema_compilation_rate_limit_exceeded";
}

/** The compaction could not be completed for a transient server reason. Retry the request. */
interface CompactionUnavailableErrorDetails {
  error_code: "compaction_unavailable";
}

/** The request's PDFs hold too much text, or its cited documents and web search results could be split into too many sentences. Send less text. */
interface DocumentTextLimitExceededErrorDetails {
  error_code: "document_text_limit_exceeded";
}

/** The organization's file storage quota is exhausted. Delete files to free up space, then retry the upload. */
interface StorageQuotaExceededErrorDetails {
  error_code: "storage_quota_exceeded";
}

/** The file has `downloadable: false`. Only files generated by a tool, such as the code execution tool, can be downloaded. */
interface FileNotDownloadableErrorDetails {
  error_code: "file_not_downloadable";
}

/** The file's `expires_at` has passed, so its content is no longer available. */
interface FileExpiredErrorDetails {
  error_code: "file_expired";
}

/** The organization has reached its limit of active API keys. */
interface OrgAPIKeyLimitExceededErrorDetails {
  error_code: "org_api_key_limit_exceeded";
}

/** The workspace has reached its limit of active API keys. */
interface WorkspaceAPIKeyLimitExceededErrorDetails {
  error_code: "workspace_api_key_limit_exceeded";
}

/** The API could not confirm that this request came from your organization, so it refused a change to an API key. If you were updating an API key, the key did not change. If you were archiving a service account, it is archived, but some of its API keys are not. If you were removing a user, they are still a member, but they may be signed out and some of their API keys may be turned off. It is safe to send the same request again. If the error continues, contact Anthropic support and give them the `request_id` from this response. */
interface APIKeyRequesterUnconfirmedErrorDetails {
  error_code: "api_key_requester_unconfirmed";
}

/** The request depends on a user profile that does not exist in the organization or is no longer active. The request either names this user profile by ID, or names a resource, such as an External Key, that is bound to it. */
interface UserProfileNotFoundErrorDetails {
  error_code: "user_profile_not_found";
}

/** The External Key can't be deleted or reconfigured while the organization's Workspace Policy lists it as an allowed key. */
interface ExternalKeyInWorkspacePolicyErrorDetails {
  error_code: "external_key_in_workspace_policy";
}

/** The email address already belongs to a user in the organization. The message names the user. */
interface AlreadyMemberErrorDetails {
  error_code: "already_member";
}

/** The email address's domain is not one of the verified domains of the organization's parent organization. */
interface CannotInviteEmailsWithUnverifiedDomainsErrorDetails {
  error_code: "cannot_invite_emails_with_unverified_domains";
}

/** The organization restricts invites to an allowed list of email domains, and the list is empty or does not include the email address's domain. */
interface EmailDomainNotAllowedErrorDetails {
  error_code: "email_domain_not_allowed";
}

/** A pending invite already exists for the email address. The message names the invite. */
interface InviteAlreadyExistsErrorDetails {
  error_code: "invite_already_exists";
}

/** The organization has reached the member limit that Anthropic set for it. Pending invites count toward the limit. */
interface OrgMemberLimitExceededErrorDetails {
  error_code: "org_member_limit_exceeded";
}

/** A role attached to an RBAC Group in the request grants owner access, so this API does not add members to that group (directly or through an invite), remove its members, or delete it. Make the change in the organization's admin settings in Claude. */
interface RBACGroupGrantsOwnerAccessErrorDetails {
  error_code: "rbac_group_grants_owner_access";
}

/** The API could not finish checking whether an RBAC Group in the request grants owner access, so it made no change. Retrying the same request will not help. Make the change in the organization's admin settings in Claude. */
interface RBACGroupOwnerAccessUnconfirmedErrorDetails {
  error_code: "rbac_group_owner_access_unconfirmed";
}

/** The user is the organization's only member. Add another member before removing this one. */
interface CannotRemoveLastMemberErrorDetails {
  error_code: "cannot_remove_last_member";
}

/** Another change to the organization's members is in progress. Retry the request once it completes. */
interface ConcurrentMembershipChangeErrorDetails {
  error_code: "concurrent_membership_change";
}

/** The External Key failed Anthropic's validation, so the request was refused. The message gives the reason, if there is one. */
interface ExternalKeyValidationFailedErrorDetails {
  error_code: "external_key_validation_failed";
}

/** Anthropic's validation of the External Key did not finish in time, so the request was refused. Wait a moment, then send the request again. */
interface ExternalKeyValidationTimedOutErrorDetails {
  error_code: "external_key_validation_timed_out";
}

/** After this request, the External Key and the Workspace would not have the same user profile. A key and its Workspace must have the same user profile, or both have none. */
interface KeyProfileMismatchErrorDetails {
  error_code: "key_profile_mismatch";
}

/** The request breaks the organization's Workspace Policy. The message says which rule it broke; an organization admin can see and change the policy in the Console. */
interface WorkspacePolicyViolationErrorDetails {
  error_code: "workspace_policy_violation";
  /** The request field the broken rule applies to. Other values may be returned. */
  field: WorkspacePolicyField;
}

/** The external key changed while the request was validating it. Send the request again. */
interface ExternalKeyChangedErrorDetails {
  error_code: "external_key_changed";
}

/** The Workspace was created, but some of what the request asked for did not take effect, or may not have. Don't send the create again. The error's `message` says what to do with the Workspace at `workspace_id`. */
interface WorkspaceCreatedIncompleteErrorDetails {
  error_code: "workspace_created_incomplete";
  /** ID of the Workspace the request created. */
  workspace_id: string;
}

/** The organization has a Business Associate Agreement (BAA), which does not cover Enterprise Frontier Safeguards, so the request changed nothing. Make the change in the Claude Console and confirm that no protected health information (PHI) will be sent to the Workspace. */
interface BAAConfirmationRequiredErrorDetails {
  error_code: "baa_confirmation_required";
}

/** The Workspace's storage and its user profile don't match: the Workspace and its storage must have the same user profile, or both have none. */
interface StorageProfileMismatchErrorDetails {
  error_code: "storage_profile_mismatch";
  /** The storage setting that doesn't match the Workspace's user profile. */
  field: string;
}

/** An earlier delete of a user profile removed it from the Workspace, and a user profile can't be attached to that Workspace again. Create a new Workspace for the user profile. */
interface UserProfileClearedErrorDetails {
  error_code: "user_profile_cleared";
}

/** Some of the request's changes may have been saved and others not. Send the same request again to finish it; changes already saved aren't repeated. */
interface ChangeOutcomeUnknownErrorDetails {
  error_code: "change_outcome_unknown";
}

/** The Workspace was archived, but External Storage was attached to it during the archive and is still attached. To detach it, archive the Workspace again as a caller with the `data-controls:external-storage:attach` permission. */
interface StorageAttachedDuringArchiveErrorDetails {
  error_code: "storage_attached_during_archive";
}

/** The workspace has reached the member limit that Anthropic set for it. */
interface WorkspaceMemberLimitExceededErrorDetails {
  error_code: "workspace_member_limit_exceeded";
}

/** The Compliance API can't be disabled because the organization has a feature that requires it. The error message says which feature. For help, contact Anthropic support. */
interface ComplianceAPIInUseErrorDetails {
  error_code: "compliance_api_in_use";
}

/** No RBAC Role with this ID was found. */
interface RBACRoleNotFoundErrorDetails {
  error_code: "rbac_role_not_found";
}

/** The marketplace already holds this name. `plugin_id` is the Plugin that holds it, and can be absent. */
interface PluginNameTakenErrorDetails {
  error_code: "plugin_name_taken";
  plugin_id?: string | null;
}

/** The Plugin version was stored but is not yet usable in claude.ai. `plugin_id` and `plugin_version_id` identify what was stored. */
interface RegistrationPendingErrorDetails {
  error_code: "registration_pending";
  plugin_id: string;
  plugin_version_id: string;
}

/** The version in `plugin_version_id` did not pass its content scan, so it cannot be served. */
interface ScanFailedErrorDetails {
  error_code: "scan_failed";
  plugin_version_id: string;
}

/** The content scan of the version in `plugin_version_id` is still running. Retry once the scan finishes. */
interface ScanPendingErrorDetails {
  error_code: "scan_pending";
  plugin_version_id: string;
}

/** The model does not accept the name of an MCP server that the request names, in `mcp_servers` or in an `mcp_tool_use` block. Rename the server everywhere the request names it, then retry. */
interface BetaMCPServerNameInvalidErrorDetails {
  error_code: "mcp_server_name_invalid";
}

/** The request differs from the paused request in a field that it must keep, or the blocks you appended are not the complete blocks returned before the pause. The message names the first field that differs. Send the same value, or the complete blocks. */
interface BetaResumptionRequestChangedErrorDetails {
  error_code: "resumption_request_changed";
}

/** `resumption.token` is malformed or was not issued by Anthropic. Send the token from the paused response, unchanged. */
interface BetaResumptionTokenInvalidErrorDetails {
  error_code: "resumption_token_invalid";
}

/** With `resumption` enabled, only a token can continue this response. Send the token from the paused response. If it has no token, start a new turn or disable `resumption`. */
interface BetaResumptionTokenRequiredErrorDetails {
  error_code: "resumption_token_required";
}

/** The request could not continue from `resumption.token`. To start a new turn, remove the token and the blocks you appended, or on a Thread, create a new Thread. */
interface BetaResumptionTokenUnusableErrorDetails {
  error_code: "resumption_token_unusable";
}

/** An admin of the organization has turned off MCP servers in the Console, so the request cannot use `mcp_servers`. */
interface BetaOrganizationMCPServersDisabledErrorDetails {
  error_code: "organization_mcp_servers_disabled";
}

/** The server cannot check `resumption.token`, for a temporary reason. The token stays usable. Send the same request again. */
interface BetaResumptionTokenCheckUnavailableErrorDetails {
  error_code: "resumption_token_check_unavailable";
}

/** Anthropic has turned off creating environments for this organization. Existing environments still work. */
interface BetaEnvironmentCreateDisabledErrorDetails {
  error_code: "environment_create_disabled";
}

/** The environment is archived, so it cannot be updated. */
interface BetaEnvironmentArchivedErrorDetails {
  error_code: "environment_archived";
}

/** `config.type` differs from the environment's stored type, which cannot change after creation. */
interface BetaInvalidConfigTypeChangeErrorDetails {
  error_code: "invalid_config_type_change";
}

/** Anthropic has turned off updating environments for this organization. Existing environments still work as they are. */
interface BetaEnvironmentUpdateDisabledErrorDetails {
  error_code: "environment_update_disabled";
}

/** `expected_last_heartbeat` does not match the stored heartbeat, so another worker may hold the lease. */
interface BetaHeartbeatPreconditionFailedErrorDetails {
  /** The lease as the server holds it. */
  current_state: BetaWorkLeaseState;
  error_code: "heartbeat_precondition_failed";
}

/** `metadata` has too many keys, a key or value that is too long, or a reserved key. The message names each problem. */
interface BetaInvalidMetadataErrorDetails {
  error_code: "invalid_metadata";
}

/** No version of an eligibility list that the organization can read has this ID. */
interface BetaEligibilityListNotFoundErrorDetails {
  error_code: "eligibility_list_not_found";
}

/** The version's file has been retired. List the versions again and download the newest. */
interface BetaEligibilityListFileRetiredErrorDetails {
  error_code: "eligibility_list_file_retired";
}

/** Anthropic has not approved External Storage for the organization, for the Workspace or, for storage bound to a user profile, for that user profile. Contact your Anthropic account team. */
interface BetaGrantRequiredErrorDetails {
  error_code: "grant_required";
}

/** The feature isn't offered to this organization. The error's `message` names the kind of organization or, when it names none, says to contact your Anthropic account team. */
interface BetaOrganizationNotEligibleErrorDetails {
  error_code: "organization_not_eligible";
}

/** The request can't use External Storage on this cloud provider. The error's message says why. */
interface BetaProviderNotAllowedErrorDetails {
  error_code: "provider_not_allowed";
}

/** `provider_config.region` is not a region where External Storage is available. */
interface BetaUnsupportedRegionErrorDetails {
  error_code: "unsupported_region";
}

/** The organization already has External Storage for this bucket that it has not deleted. List the organization's External Storage to find it. */
interface BetaStorageAlreadyRegisteredErrorDetails {
  error_code: "storage_already_registered";
}

/** On Claude Platform on AWS, the External Storage ID in the request is neither a bucket ARN nor an `estrg_` ID, or is the `estrg_` ID of AWS storage. Name AWS storage by its bucket ARN, `arn:<partition>:s3:::<bucket_name>`, which responses return as its `id`. */
interface BetaInvalidStorageARNErrorDetails {
  error_code: "invalid_storage_arn";
}

/** The External Storage is `active` or `draining`, so this delete didn't erase it. The message says what to do next. On `draining` storage this delete may have started a removal that can't be undone: get the storage and read `status.removal_started`. */
interface BetaExternalStorageInUseErrorDetails {
  error_code: "external_storage_in_use";
}

/** The External Storage can't be deleted while an Enterprise Frontier Safeguards workspace policy lists it as allowed storage. */
interface BetaExternalStorageInWorkspacePolicyErrorDetails {
  error_code: "external_storage_in_workspace_policy";
}

/** The External Storage failed verification, so the request changed nothing. `failed_checks` lists what to fix. */
interface BetaStorageVerificationFailedErrorDetails {
  error_code: "storage_verification_failed";
  /** One entry for each check that failed. */
  failed_checks: Array<BetaExternalStorageFailedCheck>;
  /** The request field at fault. Sent when the refused request is a Workspace's create or update. */
  field?: string | null;
}

/** The organization has no active External Key with this ID. The message names the field. */
interface BetaExternalKeyNotFoundErrorDetails {
  error_code: "external_key_not_found";
}

/** The External Key is held by a key management service that this endpoint does not take. The message names the field and the service it takes. */
interface BetaExternalKeyProviderMismatchErrorDetails {
  error_code: "external_key_provider_mismatch";
}

/** The organization has not proved that it owns the Google Cloud project that holds the key or bucket. The message names the field. */
interface BetaGCPProjectNotVerifiedErrorDetails {
  error_code: "gcp_project_not_verified";
}

/** The request names a region code that the control does not take from this organization. The message names the field. */
interface BetaRegionNotSupportedErrorDetails {
  error_code: "region_not_supported";
}

/** Another organization has data controls turned on for this Google Cloud project, or turned them off recently. The message says how long to wait. */
interface BetaGCPProjectControlledByAnotherOrganizationErrorDetails {
  error_code: "gcp_project_controlled_by_another_organization";
}

/** The bucket is already in use, or was in use recently. Name a different bucket. */
interface BetaStorageInUseErrorDetails {
  error_code: "storage_in_use";
}

/** The member is the organization's primary owner, whom no API key or token can sign out. */
interface BetaCannotSignOutPrimaryOwnerErrorDetails {
  error_code: "cannot_sign_out_primary_owner";
}

/** The member is the user the API key or token belongs to. */
interface BetaCannotSignOutSelfErrorDetails {
  error_code: "cannot_sign_out_self";
}

/** The beta that the endpoint requires is not enabled for the organization. The message names the beta value. */
interface BetaOrganizationNotEnrolledInBetaErrorDetails {
  error_code: "organization_not_enrolled_in_beta";
}

/** The member has the `managed` role, and this API key or token cannot sign them out. The error message says which keys and tokens can. */
interface BetaCannotSignOutManagedMemberErrorDetails {
  error_code: "cannot_sign_out_managed_member";
}

/** The member is a membership admin, and the person the API key or token belongs to is not allowed to sign out membership admins. */
interface BetaCannotSignOutMembershipAdminErrorDetails {
  error_code: "cannot_sign_out_membership_admin";
}

/** The member is an owner or has owner permissions, and this API key or token cannot sign them out. In a Claude Enterprise organization, an API key with the `write:members` scope can. */
interface BetaCannotSignOutOwnerErrorDetails {
  error_code: "cannot_sign_out_owner";
}

/** This OAuth token cannot sign out a membership admin or a member whose roles grant owner, user management, or identity and access management. */
interface BetaCannotSignOutPrivilegedMemberErrorDetails {
  error_code: "cannot_sign_out_privileged_member";
}

/** Turning human review off needs Anthropic's approval for the organization, and the organization doesn't have it. Contact Anthropic support to request approval. */
interface BetaApprovalRequiredErrorDetails {
  error_code: "approval_required";
  /** The request field that needs the approval. */
  field: string;
}

/** External Storage isn't available for this Workspace, so only `internal` storage is accepted. The error's `message` says why. */
interface BetaExternalStorageNotAvailableErrorDetails {
  error_code: "external_storage_not_available";
}

/** Human review can't be set as requested on this Workspace, so the request changed nothing. The error's `message` says what to do instead. */
interface BetaHumanReviewNotAvailableErrorDetails {
  error_code: "human_review_not_available";
}

/** The request would leave the Workspace with `inference_data_privacy.safeguards_storage` set to External Storage and `inference_data_privacy.human_review` enabled. Anthropic doesn't offer human review of data in a customer's own storage. Set `human_review` to `disabled`, or `safeguards_storage` to `internal`. */
interface BetaHumanReviewOnWithExternalStorageErrorDetails {
  error_code: "human_review_on_with_external_storage";
}

/** Anthropic has no room for this External Storage at the moment. Contact your Anthropic account team. */
interface BetaStorageCapacityReachedErrorDetails {
  error_code: "storage_capacity_reached";
  /** The request field at fault. */
  field: string;
}

/** This External Storage can't be attached to the setting named in `field`. The error's `message` says why. */
interface BetaStorageNotAttachableErrorDetails {
  error_code: "storage_not_attachable";
  /** The request field at fault. */
  field: string;
}

/** The request would leave the Workspace with `inference_data_privacy.human_review` disabled and `inference_data_privacy.transcripts_storage` not set to External Storage. With human review disabled, the organization reviews its own flagged requests, and for this Workspace it can receive them only in that storage. */
interface BetaTranscriptsStorageRequiredErrorDetails {
  error_code: "transcripts_storage_required";
}

/** The Workspace has reached its limit of 100 different External Storage resources attached over its lifetime. Detached storage counts toward the limit until it is deleted. */
interface BetaStorageAttachLimitReachedErrorDetails {
  error_code: "storage_attach_limit_reached";
}

/** This storage is bound to a different user profile from storage the Workspace has attached, or from active or draining storage it once had for safeguards data. Detaching storage the Workspace uses only for transcripts clears this. Detaching safeguards storage doesn't, so use a new Workspace instead. */
interface BetaStorageProfileStillRequiredErrorDetails {
  error_code: "storage_profile_still_required";
}

/** Another request changed this storage setting while this one was running, so this request left it as it is. Read the Workspace and send the request again if you still want the change. */
interface BetaStorageChangedConcurrentlyErrorDetails {
  error_code: "storage_changed_concurrently";
  /** The storage setting that changed. */
  field: string;
}

/** Another request changed the Workspace, so this request left the setting named in `field` as it is. The error's `message` says which of this request's other changes are in place. Read the Workspace and send the request again if you still want the change. */
interface BetaWorkspaceChangedConcurrentlyErrorDetails {
  error_code: "workspace_changed_concurrently";
  /** The request field whose change was refused. Other values may be returned. The value is a name with no data of its own. */
  field: BetaWorkspaceChangedConcurrentlyField;
}

/** The organization's IP allowlist is enforced, and the request came from an address outside it or from an unknown address. */
interface BetaIPNotInAllowedRangeErrorDetails {
  error_code: "ip_not_in_allowed_range";
}

/** The list cannot be empty while it is enforced. Add a range, or turn enforcement off first. */
interface BetaIPAllowlistCannotRemoveLastRangeErrorDetails {
  error_code: "ip_allowlist_cannot_remove_last_range";
}

/** Two elements of `ip_ranges` are the same network. */
interface BetaIPAllowlistDuplicateRangeErrorDetails {
  error_code: "ip_allowlist_duplicate_range";
  /** The network, normalized. */
  ip_range: string;
}

/** A range the request adds is broader than the API accepts. */
interface BetaIPAllowlistRangeTooBroadErrorDetails {
  error_code: "ip_allowlist_range_too_broad";
  /** The range, normalized. */
  ip_range: string;
  /** The shortest prefix accepted for the range's IP version. */
  min_prefix_length: number;
}

/** The request adds and removes more ranges than one request can. Make the change over several requests. */
interface BetaIPAllowlistTooManyChangesErrorDetails {
  /** The number of ranges the request adds. */
  added: number;
  error_code: "ip_allowlist_too_many_changes";
  /** The most changes one request can make. */
  max_changes: number;
  /** The number of ranges the request removes. */
  removed: number;
}

/** The list would grow past the most ranges it can hold. */
interface BetaIPAllowlistTooManyRangesErrorDetails {
  error_code: "ip_allowlist_too_many_ranges";
  /** The most ranges the list can hold. */
  max_ranges: number;
}

/** The list is enforced, and the new list leaves out the address the request came from. */
interface BetaIPAllowlistWouldLockOutErrorDetails {
  /** The address the request came from. */
  current_ip: string;
  error_code: "ip_allowlist_would_lock_out";
}

/** Anthropic sets this organization's IP allowlist, so only Anthropic support can change it. */
interface BetaIPAllowlistChangesDisabledErrorDetails {
  error_code: "ip_allowlist_changes_disabled";
}

/** Other changes to the organization were in progress, so nothing was saved. Repeat the request. */
interface BetaIPAllowlistBusyErrorDetails {
  error_code: "ip_allowlist_busy";
}

/** The list has changed since `ip_ranges_version` was read, so nothing was saved. Read the list again. */
interface BetaIPAllowlistVersionMismatchErrorDetails {
  error_code: "ip_allowlist_version_mismatch";
}

/** The requested page of the report has more usage than one page can hold. Send a lower `limit` and page through the rest. */
interface BetaReportPageTooLargeErrorDetails {
  error_code: "report_page_too_large";
}

/** A day in the report has usage in more groups than the report can return. The error message names the endpoint to use instead. */
interface BetaTooManyReportGroupsErrorDetails {
  error_code: "too_many_report_groups";
}

/** The organization cannot retrieve, set or delete spend limits with an Admin API credential. */
interface BetaSpendLimitsAdminAPIWritesNotEnabledErrorDetails {
  error_code: "spend_limits_admin_api_writes_not_enabled";
}

/** The organization has more connectors than this endpoint can list or, with the `enabled` filter, more connector tool restrictions than it can filter by, and retrying will not help. The message says whether listing without `enabled` will. */
interface BetaTooManyConnectorsErrorDetails {
  error_code: "too_many_connectors";
}

/** There are more connector requests than this endpoint can read in one call, and retrying will not help. The message says which filter, if any, narrows the call. */
interface BetaTooManyConnectorRequestsErrorDetails {
  error_code: "too_many_connector_requests";
}

/** The organization enabled this connector earlier and has since removed it, and only an owner in claude.ai can enable it again, which approves the Connector Request. */
interface BetaConnectorPreviouslyRemovedErrorDetails {
  error_code: "connector_previously_removed";
}

/** The Connector Request was denied and no member is waiting on it, so it cannot be approved. Enable the connector in claude.ai's settings, or remove any Connector Request Block and approve after a member asks again. */
interface BetaConnectorRequestDeniedErrorDetails {
  error_code: "connector_request_denied";
}

/** Enabling the connector needs input that only claude.ai's settings can take, so it cannot be enabled through this API. An owner who enables it in claude.ai approves the Connector Request. */
interface BetaConnectorRequiresSetupErrorDetails {
  error_code: "connector_requires_setup";
  /** The input the connector needs: `url_choice`, a choice of URL; `organization_url`, an organization-specific URL; `oauth_client`, the organization's own OAuth client; `install_settings`, a choice of sign-in method or other install settings; `publisher_confirmation`, an owner's confirmation of its unverified publisher; `owner_account`, a signed-in owner's account. Values may be added, and any value means that an owner must enable the connector in claude.ai. */
  setup: "install_settings" | "oauth_client" | "organization_url" | "owner_account" | "publisher_confirmation" | "url_choice";
}

/** The connector cannot be enabled for the organization, through this API or in claude.ai: for example, the connector directory no longer lists it or does not offer it to the organization. Deny the Connector Request so that the members waiting on it are answered. */
interface BetaConnectorUnavailableErrorDetails {
  error_code: "connector_unavailable";
}

/** The organization must accept legal terms each time it enables a connector, which only a signed-in owner can do, so the connector cannot be enabled through this API. An owner who enables it in claude.ai approves the Connector Request. */
interface BetaLegalAttestationRequiredErrorDetails {
  error_code: "legal_attestation_required";
}

/** The connector was enabled and the Connector Request approved, but its Connector Request Block could not be removed. Repeat the request, or delete the block, to finish. */
interface BetaBlockNotRemovedErrorDetails {
  error_code: "block_not_removed";
}

/** The Connector Request is already approved and no member is waiting on it, so it cannot be denied. Set a Connector Request Block if members should not be able to ask for the connector again. */
interface BetaConnectorRequestApprovedErrorDetails {
  error_code: "connector_request_approved";
}

/** The members waiting on the connector were denied, but the Connector Request Block could not be recorded. Repeat the request to finish. */
interface BetaBlockNotRecordedErrorDetails {
  error_code: "block_not_recorded";
}

/** The tag key accepts any value, so this API does not list its values or add values to it. An owner can switch it to a list in claude.ai's settings. */
interface BetaTagKeyNotListErrorDetails {
  error_code: "tag_key_not_list";
}

/** A tag value is not a string of 1 to 256 characters with no leading or trailing whitespace, no `anthropic:` prefix in any letter case, and no control, line-break, invisible or blank-looking characters. A project's tags also take `null`, which removes a key's value. */
interface BetaInvalidTagValueErrorDetails {
  error_code: "invalid_tag_value";
}

/** The tag key is archived. Values cannot be added to it, and a project's value for it can only be removed or sent back unchanged. */
interface BetaTagKeyArchivedErrorDetails {
  error_code: "tag_key_archived";
}

/** The tag key already has the maximum number of active values on its list. Archive values in claude.ai's settings first. */
interface BetaTooManyListedTagValuesErrorDetails {
  error_code: "too_many_listed_tag_values";
}

/** The tag key accepts any value except the archived values on its list, and this is one of them, so only a project that already has it can keep it. Use another value. */
interface BetaTagValueArchivedErrorDetails {
  error_code: "tag_value_archived";
}

/** The tag key accepts only its active listed values, or the value the project already has. Add the value to the list first; an archived value must be made active again in claude.ai's settings. */
interface BetaTagValueNotOnListErrorDetails {
  error_code: "tag_value_not_on_list";
}

/** The tag key accepts any value and has reached its limit of different values that are not on its list. Use a value it has had before, use another tag key, or have an owner switch it to a list in claude.ai's settings and add the value to the list. */
interface BetaTooManyUnlistedTagValuesErrorDetails {
  error_code: "too_many_unlisted_tag_values";
}

/** A key in `tags` does not exactly match the name of one of the organization's tag keys (case-sensitive). */
interface BetaUnknownTagKeyErrorDetails {
  error_code: "unknown_tag_key";
}

/** The request body did not finish arriving in time, so nothing was done. Send a smaller body, or send it over a faster connection. */
interface BetaRequestBodyTimeoutErrorDetails {
  error_code: "request_body_timeout";
}

/** The organization has reached its limit of settings documents, counting unused ones. An owner can remove unused documents in claude.ai. Deleting a group's settings or clearing the default settings also frees a document, if nothing else uses it. None of these works once the organization has also reached its settings history limit. */
interface BetaSettingsDocumentLimitExceededErrorDetails {
  error_code: "settings_document_limit_exceeded";
}

/** The organization has reached its settings history limit, a cap on stored versions of its settings documents. Nothing in the API or claude.ai lowers the count, so contact support. Creating or deleting group settings, creating or clearing the default settings, and reordering are refused. Changing the mode still works, unless it would copy the organization settings into a new default. */
interface BetaSettingsHistoryLimitExceededErrorDetails {
  error_code: "settings_history_limit_exceeded";
}

/** This stored settings document currently cannot be read or replaced. Contact support, or, if you no longer need these settings, delete the group's settings or clear the default. */
interface BetaCMEKFeatureUnsupportedErrorDetails {
  error_code: "cmek_feature_unsupported";
}

/** This RBAC Group has no Claude Code managed settings. */
interface BetaRBACGroupManagedSettingsNotFoundErrorDetails {
  error_code: "rbac_group_managed_settings_not_found";
}

/** The RBAC Group order already has the most groups allowed. Delete another group's settings first. */
interface BetaRBACGroupOrderLimitExceededErrorDetails {
  error_code: "rbac_group_order_limit_exceeded";
}

/** The RBAC Group is not one of the organization's groups. */
interface BetaRBACGroupNotFoundErrorDetails {
  error_code: "rbac_group_not_found";
}

/** The request set the channel up, and `settings` was then refused. The channel stays set up with every setting unset. */
interface BetaSlackChannelSetUpSettingsRefusedErrorDetails {
  /** A stable code that names the cause. */
  error_code: "slack_channel_set_up_settings_refused";
  /** The identifier of the channel the request set up, starting with `slch_`. */
  slack_channel_id: string;
}

/** The API key lacks the scope the request needs: `read:claude_tag` for a read, `write:claude_tag` for a change. */
interface BetaAPIKeyScopeMissingErrorDetails {
  error_code: "api_key_scope_missing";
}

/** Changes through the Claude Tag API are not enabled for the organization. */
interface BetaClaudeTagWritesNotEnabledErrorDetails {
  error_code: "claude_tag_writes_not_enabled";
}

/** The organization's compliance configuration does not let Claude Tag store anything new. */
interface BetaComplianceConfigurationRestrictedErrorDetails {
  error_code: "compliance_configuration_restricted";
}

/** The credential is not a scoped API key that is bound at the organization level. */
interface BetaOrganizationLevelScopedAPIKeyRequiredErrorDetails {
  error_code: "organization_level_scoped_api_key_required";
}

/** `settings.environment_id` names no Environment within the organization's reach. */
interface BetaEnvironmentNotFoundErrorDetails {
  error_code: "environment_not_found";
}

/** `settings.environment_id` names no Environment within the organization's reach, and the request had set the channel up by then. The channel stays set up with every setting unset. */
interface BetaSlackChannelSetUpEnvironmentNotFoundErrorDetails {
  error_code: "slack_channel_set_up_environment_not_found";
  /** The identifier of the channel the request set up, starting with `slch_`. */
  slack_channel_id: string;
}

/** The request set the channel up, and something else then changed the channel or removed it. Nothing of `settings` was stored. */
interface BetaSlackChannelSetUpSettingsConflictErrorDetails {
  /** A stable code that names the cause. */
  error_code: "slack_channel_set_up_settings_conflict";
  /** The identifier of the channel the request set up, starting with `slch_`. */
  slack_channel_id: string;
}

/** The organization has reached the limit on Bundles. */
interface BetaBundleLimitExceededErrorDetails {
  error_code: "bundle_limit_exceeded";
}

/** The request is not supported for an organization that may use customer-managed encryption keys. */
interface BetaCMEKNotRuledOutErrorDetails {
  error_code: "cmek_not_ruled_out";
}

/** The request is not supported for an organization that uses customer-managed encryption keys. */
interface BetaCMEKOperationUnsupportedErrorDetails {
  error_code: "cmek_operation_unsupported";
}

/** Remote sessions are not enabled for the organization. */
interface BetaRemoteSessionsNotEnabledErrorDetails {
  error_code: "remote_sessions_not_enabled";
}

/** The Bundle has an attachment this API does not support editing, so the Bundle can be changed only in claude.ai. */
interface BetaBundleAttachmentNotSupportedErrorDetails {
  error_code: "bundle_attachment_not_supported";
}

/** This Bundle is managed in claude.ai and can't be changed through the API. */
interface BetaBundleOnCallErrorDetails {
  error_code: "bundle_on_call";
}

/** The update adds an entry, and the list would hold more distinct entries than the limit. */
interface BetaPluginLimitExceededErrorDetails {
  error_code: "plugin_limit_exceeded";
}

/** The update adds a Plugin that is not available to the organization. */
interface BetaPluginNotAvailableErrorDetails {
  error_code: "plugin_not_available";
  /** Each identifier of the request that names no Plugin available to the organization, in the order sent. */
  plugin_ids: Array<string>;
}

/** The update adds an entry, and the request or the Bundle would hold more than the limit. */
interface BetaRepositoryLimitExceededErrorDetails {
  error_code: "repository_limit_exceeded";
}

/** An added entry names nothing available to the organization. */
interface BetaRepositoryNotAvailableErrorDetails {
  error_code: "repository_not_available";
  /** Each such entry as sent, in the order sent. */
  repositories: Array<string>;
}

/** An added entry of `repositories` would raise read-only access that the Bundle grants, and the request leaves `read_only_repositories` out. */
interface BetaRepositoryReadOnlyErrorDetails {
  error_code: "repository_read_only";
  /** Each such entry as sent, in the order sent. */
  repositories: Array<string>;
}

/** An added entry is a former name of a repository that is available to the organization. */
interface BetaRepositoryRenamedErrorDetails {
  /** Each such entry as sent, mapped to the repository's current entry. */
  current_names: Record<string, string>;
  error_code: "repository_renamed";
}

/** An added entry of `read_only_repositories` names a repository that the Bundle grants write access to, and the request leaves `repositories` out. */
interface BetaRepositoryWritableErrorDetails {
  error_code: "repository_writable";
  /** Each such entry as sent, in the order sent. */
  repositories: Array<string>;
}

/** The update lets the credential match a request that it did not match before, or changes a setting in `auth`, and leaves the secret out. */
interface BetaCredentialAuthRequiredErrorDetails {
  error_code: "credential_auth_required";
}

/** The request includes a host that no credential may reach. */
interface BetaCredentialHostNotAllowedErrorDetails {
  error_code: "credential_host_not_allowed";
}

/** The organization has a network rule that blocks requests to a host in the request or requires approval for them. */
interface BetaCredentialHostRestrictedErrorDetails {
  error_code: "credential_host_restricted";
}

/** The Bundle holds as many credentials as it can. Only a create returns this. */
interface BetaCredentialLimitExceededErrorDetails {
  error_code: "credential_limit_exceeded";
}

/** Another credential of the Bundle has the same `allowed_hosts` and `path_prefixes`. */
interface BetaCredentialAlreadyExistsErrorDetails {
  /** That credential's identifier, starting with `apc_`. */
  credential_id: string;
  error_code: "credential_already_exists";
}

/** `allowed_hosts` covers a host that a read-only credential of the Bundle also covers. */
interface BetaCredentialHostInUseErrorDetails {
  /** That credential's identifier, starting with `apc_`. */
  credential_id: string;
  error_code: "credential_host_in_use";
}

/** The credential is read-only: it is changed in claude.ai. */
interface BetaCredentialReadOnlyErrorDetails {
  error_code: "credential_read_only";
}

/** Bundle Credentials are not enabled for the organization. An organization owner can delete the credential in claude.ai. */
interface BetaClaudeTagCredentialsNotEnabledErrorDetails {
  error_code: "claude_tag_credentials_not_enabled";
}

/** The Bundle holds as many Bundle Domains as it can. Only a create returns this. */
interface BetaDomainLimitExceededErrorDetails {
  error_code: "domain_limit_exceeded";
}

/** Another Bundle Domain of the Bundle has the same `match` and `action`. */
interface BetaDomainAlreadyExistsErrorDetails {
  /** That Bundle Domain's identifier, starting with `apr_`. */
  domain_id: string;
  error_code: "domain_already_exists";
}

/** The Bundle Domain is read-only. */
interface BetaDomainReadOnlyErrorDetails {
  error_code: "domain_read_only";
}

type ThreadUnsupportedFeatureName = "cache_control" | "context_management" | "fallbacks" | "hipaa" | "inference_hooks" | "thinking";

type WorkspacePolicyField = "external_key_id";

interface BetaWorkLeaseState {
  /** RFC 3339 timestamp of the stored heartbeat, or null if there has been none */
  last_heartbeat: string | null;
  /** Always false: a refused heartbeat does not extend the lease */
  lease_extended: boolean;
  /** Current state of the work item */
  state: "queued" | "starting" | "active" | "stopping" | "stopped";
  /** TTL of the lease */
  ttl_seconds: number;
}

type BetaWorkspaceChangedConcurrentlyField = "inference_data_privacy.human_review";

interface BetaExternalStorageFailedCheck {
  /** Name of the check that failed, such as `versioning`, for code to branch on. New names may be added; `other` is a check this API does not name. The value is a name with no data of its own. */
  check: "already_registered" | "assume_role" | "bucket_empty" | "bucket_not_confirmed" | "bucket_policy" | "bucket_settings" | "default_encryption" | "deletion_policy" | "encryption" | "grant_mismatch" | "key_usable" | "kms_key_refused" | "lifecycle_no_archive" | "lifecycle_rules" | "lifecycle_template" | "location_mismatch" | "object_lock" | "other" | "ownership_enforced" | "probe_failed" | "probe_object" | "probe_storage_class" | "public_access_block" | "region" | "replication" | "request_metrics" | "request_payment" | "transcripts_support" | "trust_ingest_role" | "trust_maintenance_role" | "trust_media_erasure_role" | "trust_read_role" | "trust_transcripts_role" | "trust_transcripts_verify_role" | "trust_verify_role" | "versioning";
  /** What failed and how to fix it, in plain words. */
  message: string;
  /** The part of your access grant that the check is about, such as `ingest`: on AWS, one of the IAM roles your setup created; on Google Cloud, the grant to one of Anthropic's service accounts. `null` when the check is not about one. New names may be added. The value is a name with no data of its own. */
  role: "ingest" | "maintenance" | "media_erasure" | "read" | "transcripts" | "transcripts_verify" | "verify" | null;
}
```
