---
title: Shared
url: https://platform.claude.com/docs/en/api/go/$shared
---

# Shared

## Domain types

### Access Transparency Not Approved Error Details

- `type AccessTransparencyNotApprovedErrorDetails`

  - `ErrorCode AccessTransparencyNotApprovedErrorCode`

### Access Transparency Required Error Details

- `type AccessTransparencyRequiredErrorDetails`

  - `ErrorCode AccessTransparencyRequiredErrorCode`

### API Error Object

- `type APIErrorObject`

  - `Type APIError`

    The broad category of the error.

    default: api_error

  - `Message string`

    A human-readable explanation of the error. Its wording can change, so don't match on it.

    default: Internal server error

### Authentication Error Object

- `type AuthenticationErrorObject`

  - `Type AuthenticationError`

    The broad category of the error.

    default: authentication_error

  - `Message string`

    A human-readable explanation of the error. Its wording can change, so don't match on it.

    default: Authentication error

### Authorization Check Inconclusive Error Details

- `type AuthorizationCheckInconclusiveErrorDetails`

  - `ErrorCode AuthorizationCheckInconclusiveErrorCode`

### Authorization Check Unavailable Error Details

- `type AuthorizationCheckUnavailableErrorDetails`

  - `ErrorCode AuthorizationCheckUnavailableErrorCode`

### Billing Error Object

- `type BillingErrorObject`

  - `Type BillingError`

    The broad category of the error.

    default: billing_error

  - `Message string`

    A human-readable explanation of the error. Its wording can change, so don't match on it.

    default: Billing error

### Claude Code Key Creator Not Member Error Details

- `type ClaudeCodeKeyCreatorNotMemberErrorDetails`

  - `ErrorCode ClaudeCodeKeyCreatorNotMemberErrorCode`

### Claude Code Version Too Old Error Details

- `type ClaudeCodeVersionTooOldErrorDetails`

  - `ErrorCode ClaudeCodeVersionTooOldErrorCode`

### CMEK Context Unavailable Error Details

- `type CMEKContextUnavailableErrorDetails`

  - `ErrorCode CMEKContextUnavailableErrorCode`

### CMEK Key Disabled Error Details

- `type CMEKKeyDisabledErrorDetails`

  - `ErrorCode CMEKKeyDisabledErrorCode`

### CMEK Key Network Blocked Error Details

- `type CMEKKeyNetworkBlockedErrorDetails`

  - `ErrorCode CMEKKeyNetworkBlockedErrorCode`

### CMEK Key Unreachable Error Details

- `type CMEKKeyUnreachableErrorDetails`

  - `ErrorCode CMEKKeyUnreachableErrorCode`

### CMEK Not Approved Error Details

- `type CMEKNotApprovedErrorDetails`

  - `ErrorCode CMEKNotApprovedErrorCode`

### Contract Spend Limit Reached Error Details

- `type ContractSpendLimitReachedErrorDetails`

  - `ErrorCode ContractSpendLimitReachedErrorCode`

### Enforced Spend Limit Reached Error Details

- `type EnforcedSpendLimitReachedErrorDetails`

  - `ErrorCode EnforcedSpendLimitReachedErrorCode`

### Error Details

- `type ErrorDetailsUnion interface{…}`

  - `type AccessTransparencyNotApprovedErrorDetails`

    Access Transparency applies to this request, and Anthropic has not approved Access Transparency for the request's user profile or, if there is none, for the organization. Use an approved user profile, use a workspace without Access Transparency if your organization has one, or contact Anthropic support.

    - `ErrorCode AccessTransparencyNotApprovedErrorCode`

  - `type AvailableToolsLimitExceededErrorDetails`

    The tools available after a message exceed a limit on their number or their size.

    - `ErrorCode AvailableToolsLimitExceededErrorCode`

  - `type ClaudeCodeKeyCreatorNotMemberErrorDetails`

    The API key belongs to the Claude Code workspace, and the user who created it is no longer a member of the organization or of that workspace.

    - `ErrorCode ClaudeCodeKeyCreatorNotMemberErrorCode`

  - `type ClaudeCodeVersionTooOldErrorDetails`

    The request comes from a Claude Code version older than the minimum that the requested model or the organization requires. Update Claude Code, then retry.

    - `ErrorCode ClaudeCodeVersionTooOldErrorCode`

  - `type CMEKKeyDisabledErrorDetails`

    The workspace's customer-managed encryption key is disabled or revoked. Re-enable the key, then retry.

    - `ErrorCode CMEKKeyDisabledErrorCode`

  - `type CMEKKeyNetworkBlockedErrorDetails`

    The key management service's network access controls blocked the request to the workspace's customer-managed encryption key. The key itself may be healthy.

    - `ErrorCode CMEKKeyNetworkBlockedErrorCode`

  - `type CMEKNotApprovedErrorDetails`

    Anthropic has not approved customer-managed encryption keys for the organization, project or user profile this request applies to, or has paused or withdrawn its approval. If you did not expect this, contact Anthropic.

    - `ErrorCode CMEKNotApprovedErrorCode`

  - `type CompactionBlockAmbiguousErrorDetails`

    `messages` holds more than one `compaction` block with content. Send only the block the conversation returned last.

    - `ErrorCode CompactionBlockAmbiguousErrorCode`

  - `type CompactionBlockMisplacedErrorDetails`

    The `compaction` block is not the first block of the conversation, or is in a `system` message.

    - `ErrorCode CompactionBlockMisplacedErrorCode`

  - `type CompactionContentMismatchErrorDetails`

    The `compaction` block's `content` differs from the text its `signature` recorded.

    - `ErrorCode CompactionContentMismatchErrorCode`

  - `type CompactionIncompleteTurnErrorDetails`

    The compaction request ends on an `assistant` turn that is not finished.

    - `ErrorCode CompactionIncompleteTurnErrorCode`

  - `type CompactionNothingToSummarizeErrorDetails`

    `messages` holds no `user` or `assistant` content to summarize or adopt.

    - `ErrorCode CompactionNothingToSummarizeErrorCode`

  - `type CompactionSignatureInvalidErrorDetails`

    The `compaction` block's `signature` does not verify.

    - `ErrorCode CompactionSignatureInvalidErrorCode`

  - `type CompactionTooManyToolReferencesErrorDetails`

    The conversation references more distinct tools than a `compaction` block can record.

    - `ErrorCode CompactionTooManyToolReferencesErrorCode`

  - `type CompactionToolChangesMismatchErrorDetails`

    The `compaction` block's `tool_changes` differs from what was returned with the block.

    - `ErrorCode CompactionToolChangesMismatchErrorCode`

  - `type HumanReviewExemptionNotApprovedErrorDetails`

    Human review is off for this request, and Anthropic has not approved that for the user profile the request names or, if none is named or attached to the workspace, for the organization. Name an approved user profile, use a workspace with human review on, or contact Anthropic support.

    - `ErrorCode HumanReviewExemptionNotApprovedErrorCode`

  - `type ImageDimensionsTooLargeErrorDetails`

    The longest side of one or more images in the request exceeds the image size limit. Scale each image in `paths` so that neither side exceeds `max_side_length_pixels`, or remove it, then retry.

    - `ErrorCode ImageDimensionsTooLargeErrorCode`

    - `MaxSideLengthPixels int64`

      The limit the images exceeded: the largest width or height, in pixels, that an image on this request may have.

    - `Paths []string`

      The position of every image over the limit, in the order you sent them, nested blocks included, such as `messages.0.content.1`, or `messages.0.content.1.content.0` for an image in a `tool_result` block.

  - `type InferenceGeoRequiredErrorDetails`

    The request sets no `inference_geo`, and its workspace has no default inference geo that the request can use. Set `inference_geo` on the request, or set the workspace's default.

    - `ErrorCode InferenceGeoRequiredErrorCode`

  - `type MediaDownloadFailedErrorDetails`

    One or more images or documents in the request could not be downloaded from their URLs, and trying again is not expected to help. Fix the URL of each block in `paths`, send its content another way, or remove it, then retry.

    - `ErrorCode MediaDownloadFailedErrorCode`

    - `Paths []string`

      The position of every image or document block you sent that failed with this code, in the order you sent them, nested blocks included, such as `messages.0.content.1`, or `messages.0.content.1.content.0` for a block in a `tool_result` block.

  - `type MediaProcessingFailedErrorDetails`

    The content of one or more images or documents in the request is corrupt, is not the kind of file that the block takes, or cannot be rendered. Replace or remove each block in `paths`, then retry. Token counting stops at the first PDF that fails, and then lists only that block.

    - `ErrorCode MediaProcessingFailedErrorCode`

    - `Paths []string`

      The position of every image or document block you sent that failed with this code, in the order you sent them, nested blocks included, such as `messages.0.content.1`, or `messages.0.content.1.content.0` for a block in a `tool_result` block.

  - `type OrganizationOnHoldErrorDetails`

    Anthropic has disabled the organization for trust and safety reasons. An organization disabled for any other reason, such as billing, does not get this code. `appeal_url`, when present, is where the organization can appeal.

    - `ErrorCode OrganizationOnHoldErrorCode`

    - `AppealURL string Optional`

  - `type OrganizationURLFetchDisabledErrorDetails`

    Anthropic has turned off URL image and document sources, the `web_fetch` tool and `mcp_servers` for the organization, so the request cannot use them.

    - `ErrorCode OrganizationURLFetchDisabledErrorCode`

  - `type RequestBodyEncodingInvalidErrorDetails`

    The request body is not valid for its `Content-Encoding`.

    - `ErrorCode RequestBodyEncodingInvalidErrorCode`

  - `type RequestBodyEncodingUnsupportedErrorDetails`

    The request's `Content-Encoding` is not supported.

    - `ErrorCode RequestBodyEncodingUnsupportedErrorCode`

  - `type RequestJSONValuesLimitExceededErrorDetails`

    The request body holds more JSON values than the limit. Each string, number, boolean, null, array and object counts, at any depth; object keys do not. Send a request with fewer values.

    - `ErrorCode RequestJSONValuesLimitExceededErrorCode`

  - `type StorageNotApprovedErrorDetails`

    Anthropic has not approved keeping data in a customer-owned storage bucket for the organization, project or user profile this request applies to, or has paused or withdrawn its approval. If you did not expect this, contact Anthropic.

    - `ErrorCode StorageNotApprovedErrorCode`

  - `type ThreadAlreadyContinuedErrorDetails`

    The response that `previous_message_id` names has already been continued, and each response can be continued only once. Continue from the Thread's most recent response `id`.

    - `ErrorCode ThreadAlreadyContinuedErrorCode`

  - `type ThreadContinueInFlightErrorDetails`

    Another request is still continuing from the same `previous_message_id`. Wait for it to complete and continue from its response `id`, or replay the full conversation with `thread: {"type": "create"}`.

    - `ErrorCode ThreadContinueInFlightErrorCode`

  - `type ThreadFingerprintMismatchErrorDetails`

    A field that must stay the same across a Thread's turns differs from the value stored with the Thread; the message names each such field. Send the stored values, or replay the full conversation with `thread: {"type": "create"}` to change them.

    - `ErrorCode ThreadFingerprintMismatchErrorCode`

  - `type ThreadUnsupportedRequestErrorDetails`

    The request combines `thread` with a request field or an organization setting that Threads do not support; `unsupported`, when present, names it. Send the full conversation without `thread`, or change that field.

    - `ErrorCode ThreadUnsupportedRequestErrorCode`

    - `Unsupported []ThreadUnsupportedFeatureName Optional`

      Each entry names a request field or an organization setting that Threads do not support. On a value you do not recognize, send the full conversation without `thread`.

      - `const ThreadUnsupportedFeatureNameCacheControl ThreadUnsupportedFeatureName = "cache_control"`

      - `const ThreadUnsupportedFeatureNameContextManagement ThreadUnsupportedFeatureName = "context_management"`

      - `const ThreadUnsupportedFeatureNameFallbacks ThreadUnsupportedFeatureName = "fallbacks"`

      - `const ThreadUnsupportedFeatureNameHipaa ThreadUnsupportedFeatureName = "hipaa"`

      - `const ThreadUnsupportedFeatureNameInferenceHooks ThreadUnsupportedFeatureName = "inference_hooks"`

      - `const ThreadUnsupportedFeatureNameThinking ThreadUnsupportedFeatureName = "thinking"`

  - `type ToolNameConflictErrorDetails`

    A tool made available in `messages` takes a name that an available tool of another kind, or of another MCP server, already holds.

    - `ErrorCode ToolNameConflictErrorCode`

  - `type ToolReferenceUnresolvedErrorDetails`

    A tool change or MCP tool listing references a tool or MCP server that is not defined at that position in the conversation.

    - `ErrorCode ToolReferenceUnresolvedErrorCode`

  - `type UserProfileRequiredErrorDetails`

    The request sets `billing_policy.bill_to` to `"user_profile"` but names no user profile. Name the profile to bill in the `anthropic-user-profile-id` header.

    - `ErrorCode UserProfileRequiredErrorCode`

  - `type LinkedOrganizationBillingUnavailableErrorDetails`

    Anthropic cannot currently bill the organization linked to the request's user profile, for a reason that lies with that organization's own account. The response does not say what the reason is.

    - `ErrorCode LinkedOrganizationBillingUnavailableErrorCode`

  - `type LinkedOrganizationSpendLimitReachedErrorDetails`

    The organization linked to the request's user profile has reached a spend limit that it set, or lacks credit for the request. The response does not say which applies.

    - `ErrorCode LinkedOrganizationSpendLimitReachedErrorCode`

  - `type LinkedBillingRequiredErrorDetails`

    The organization can only send requests that are billed to a customer through Linked billing. This request doesn't bill a user profile, or it bills one that's linked to the organization itself. Set `billing_policy.bill_to` to `"user_profile"` and name the customer's user profile in the `anthropic-user-profile-id` header.

    - `ErrorCode LinkedBillingRequiredErrorCode`

  - `type OrganizationMediaURLsDisabledErrorDetails`

    An admin of the organization has turned off URL sources in the Console, so the request cannot give an image or document by URL.

    - `ErrorCode OrganizationMediaURLsDisabledErrorCode`

  - `type UserProfileBillingNotAuthorizedErrorDetails`

    The customer that the request's user profile represents has not authorized the caller to bill them, or the authorization that the request's credential uses has ended. The response does not say which applies.

    - `ErrorCode UserProfileBillingNotAuthorizedErrorCode`

  - `type UserProfileNotBillableErrorDetails`

    The request's user profile cannot be billed. The response gives no more specific error code and does not say what the reason is.

    - `ErrorCode UserProfileNotBillableErrorCode`

  - `type ThreadNotFoundErrorDetails`

    No usable Thread state was found for `previous_message_id`. Replay the full conversation with `thread: {"type": "create"}` to start a new Thread.

    - `ErrorCode ThreadNotFoundErrorCode`

  - `type SkillReadBlockedUndecryptableErrorDetails`

    A custom skill the request names is stored under an encryption key state the workspace cannot currently decrypt.

    - `ErrorCode SkillReadBlockedUndecryptableErrorCode`

  - `type RequestBodyTooLargeAfterDecodingErrorDetails`

    The compressed request body exceeds the request size limit once decoded.

    - `ErrorCode RequestBodyTooLargeAfterDecodingErrorCode`

  - `type ContractSpendLimitReachedErrorDetails`

    The organization has reached the spend limit of its contract.

    - `ErrorCode ContractSpendLimitReachedErrorCode`

  - `type EnforcedSpendLimitReachedErrorDetails`

    The organization has crossed the monthly API usage threshold of its API tier.

    - `ErrorCode EnforcedSpendLimitReachedErrorCode`

  - `type RampLimitExceededErrorDetails`

    The request would exceed a ramp limit, which caps how fast usage can grow. Retry after the time in the `retry-after` header.

    - `ErrorCode RampLimitExceededErrorCode`

  - `type SchemaCompilationRateLimitExceededErrorDetails`

    The request's JSON schemas can't be compiled now, usually because the organization reached its schema compilation limit. Retry after the time in the `retry-after` header.

    - `ErrorCode SchemaCompilationRateLimitExceededErrorCode`

  - `type AuthorizationCheckInconclusiveErrorDetails`

    A required authorization check could not be completed for this request, and retrying will not help. Contact Anthropic support.

    - `ErrorCode AuthorizationCheckInconclusiveErrorCode`

  - `type AuthorizationCheckUnavailableErrorDetails`

    One of the organization's approvals from Anthropic could not be read right now, so nothing was done. Retry, after the `Retry-After` delay if the response gives one.

    - `ErrorCode AuthorizationCheckUnavailableErrorCode`

  - `type CMEKKeyUnreachableErrorDetails`

    The workspace's customer-managed encryption key could not be reached. Retry the request; if this continues, check that the key is available in your key management service, or contact Anthropic support.

    - `ErrorCode CMEKKeyUnreachableErrorCode`

  - `type StorageNotReadyErrorDetails`

    This workspace's storage isn't ready. Try again in a minute. If it still isn't ready after 10 minutes, check its status under Storage destinations in the Claude Console, then contact your Anthropic account team.

    - `ErrorCode StorageNotReadyErrorCode`

  - `type CompactionUnavailableErrorDetails`

    The compaction could not be completed for a transient server reason. Retry the request.

    - `ErrorCode CompactionUnavailableErrorCode`

  - `type DocumentTextLimitExceededErrorDetails`

    The request's PDFs hold too much text, or its cited documents and web search results could be split into too many sentences. Send less text.

    - `ErrorCode DocumentTextLimitExceededErrorCode`

  - `type WorkspaceHumanReviewDisabledErrorDetails`

    The request's Workspace has Human Review turned off, and this operation is not available there. Use a Workspace with Human Review on.

    - `ErrorCode WorkspaceHumanReviewDisabledErrorCode`

  - `type StorageQuotaExceededErrorDetails`

    The organization's file storage quota is exhausted. Delete files to free up space, then retry the upload.

    - `ErrorCode StorageQuotaExceededErrorCode`

  - `type FileNotDownloadableErrorDetails`

    The file has `downloadable: false`. Only files generated by a tool, such as the code execution tool, can be downloaded.

    - `ErrorCode FileNotDownloadableErrorCode`

  - `type FileExpiredErrorDetails`

    The file's `expires_at` has passed, so its content is no longer available.

    - `ErrorCode FileExpiredErrorCode`

  - `type CMEKContextUnavailableErrorDetails`

    The workspace's encryption settings could not be read, so the request was refused. Retry in a few minutes.

    - `ErrorCode CMEKContextUnavailableErrorCode`

  - `type OrgAPIKeyLimitExceededErrorDetails`

    The organization has reached its limit of active API keys.

    - `ErrorCode OrgAPIKeyLimitExceededErrorCode`

  - `type WorkspaceAPIKeyLimitExceededErrorDetails`

    The workspace has reached its limit of active API keys.

    - `ErrorCode WorkspaceAPIKeyLimitExceededErrorCode`

  - `type APIKeyRequesterUnconfirmedErrorDetails`

    The API could not confirm that this request came from your organization, so it refused a change to an API key. If you were updating an API key, the key did not change. If you were archiving a service account, it is archived, but some of its API keys are not. If you were removing a user, they are still a member, but they may be signed out and some of their API keys may be turned off. It is safe to send the same request again. If the error continues, contact Anthropic support and give them the `request_id` from this response.

    - `ErrorCode APIKeyRequesterUnconfirmedErrorCode`

  - `type SandboxEgressRestrictedErrorDetails`

    The request came from a Claude sandbox with restricted network access, which is not allowed to make this request. Send it from outside the sandbox, or from a sandbox with unrestricted network access.

    - `ErrorCode SandboxEgressRestrictedErrorCode`

  - `type UserProfileNotFoundErrorDetails`

    The request depends on a user profile that does not exist in the organization or is no longer active. The request either names this user profile by ID, or names a resource, such as an External Key, that is bound to it.

    - `ErrorCode UserProfileNotFoundErrorCode`

  - `type ExternalKeyInWorkspacePolicyErrorDetails`

    The External Key can't be deleted or reconfigured while the organization's Workspace Policy lists it as an allowed key.

    - `ErrorCode ExternalKeyInWorkspacePolicyErrorCode`

  - `type AlreadyMemberErrorDetails`

    The email address already belongs to a user in the organization. The message names the user.

    - `ErrorCode AlreadyMemberErrorCode`

  - `type CannotInviteEmailsWithUnverifiedDomainsErrorDetails`

    The email address's domain is not one of the verified domains of the organization's parent organization.

    - `ErrorCode CannotInviteEmailsWithUnverifiedDomainsErrorCode`

  - `type EmailDomainNotAllowedErrorDetails`

    The organization restricts invites to an allowed list of email domains, and the list is empty or does not include the email address's domain.

    - `ErrorCode EmailDomainNotAllowedErrorCode`

  - `type InviteAlreadyExistsErrorDetails`

    A pending invite already exists for the email address. The message names the invite.

    - `ErrorCode InviteAlreadyExistsErrorCode`

  - `type OrgMemberLimitExceededErrorDetails`

    The organization has reached the member limit that Anthropic set for it. Pending invites count toward the limit.

    - `ErrorCode OrgMemberLimitExceededErrorCode`

  - `type RBACGroupGrantsOwnerAccessErrorDetails`

    A role attached to an RBAC Group in the request grants owner access, so this API does not add members to that group (directly or through an invite), remove its members, or delete it. Make the change in the organization's admin settings in Claude.

    - `ErrorCode RBACGroupGrantsOwnerAccessErrorCode`

  - `type RBACGroupOwnerAccessUnconfirmedErrorDetails`

    The API could not finish checking whether an RBAC Group in the request grants owner access, so it made no change. Retrying the same request will not help. Make the change in the organization's admin settings in Claude.

    - `ErrorCode RBACGroupOwnerAccessUnconfirmedErrorCode`

  - `type CannotRemoveLastMemberErrorDetails`

    The user is the organization's only member. Add another member before removing this one.

    - `ErrorCode CannotRemoveLastMemberErrorCode`

  - `type ConcurrentMembershipChangeErrorDetails`

    Another change to the organization's members is in progress. Retry the request once it completes.

    - `ErrorCode ConcurrentMembershipChangeErrorCode`

  - `type AccessTransparencyRequiredErrorDetails`

    The request needs Access Transparency, which is off, and can't turn it on. The error's `message` says what to do next.

    - `ErrorCode AccessTransparencyRequiredErrorCode`

  - `type ExternalKeyValidationFailedErrorDetails`

    The External Key failed Anthropic's validation, so the request was refused. The message gives the reason, if there is one.

    - `ErrorCode ExternalKeyValidationFailedErrorCode`

  - `type ExternalKeyValidationTimedOutErrorDetails`

    Anthropic's validation of the External Key did not finish in time, so the request was refused. Wait a moment, then send the request again.

    - `ErrorCode ExternalKeyValidationTimedOutErrorCode`

  - `type KeyProfileMismatchErrorDetails`

    After this request, the External Key and the Workspace would not have the same user profile. A key and its Workspace must have the same user profile, or both have none.

    - `ErrorCode KeyProfileMismatchErrorCode`

  - `type WorkspacePolicyViolationErrorDetails`

    The request breaks the organization's Workspace Policy. The message says which rule it broke; an organization admin can see and change the policy in the Console.

    - `ErrorCode WorkspacePolicyViolationErrorCode`

    - `Field WorkspacePolicyField`

      The request field the broken rule applies to. Other values may be returned.

  - `type ExternalKeyChangedErrorDetails`

    The external key changed while the request was validating it. Send the request again.

    - `ErrorCode ExternalKeyChangedErrorCode`

  - `type WorkspaceCreatedIncompleteErrorDetails`

    The Workspace was created, but some of what the request asked for did not take effect, or may not have. Don't send the create again. The error's `message` says what to do with the Workspace at `workspace_id`.

    - `ErrorCode WorkspaceCreatedIncompleteErrorCode`

    - `WorkspaceID string`

      ID of the Workspace the request created.

  - `type BAAConfirmationRequiredErrorDetails`

    The organization has a Business Associate Agreement (BAA), which does not cover Enterprise Frontier Safeguards, so the request changed nothing. Make the change in the Claude Console and confirm that no protected health information (PHI) will be sent to the Workspace.

    - `ErrorCode BAAConfirmationRequiredErrorCode`

  - `type StorageProfileMismatchErrorDetails`

    The Workspace's storage and its user profile don't match: the Workspace and its storage must have the same user profile, or both have none.

    - `ErrorCode StorageProfileMismatchErrorCode`

    - `Field string`

      The storage setting that doesn't match the Workspace's user profile.

  - `type UserProfileClearedErrorDetails`

    An earlier delete of a user profile removed it from the Workspace, and a user profile can't be attached to that Workspace again. Create a new Workspace for the user profile.

    - `ErrorCode UserProfileClearedErrorCode`

  - `type ChangeOutcomeUnknownErrorDetails`

    Some of the request's changes may have been saved and others not. Send the same request again to finish it; changes already saved aren't repeated.

    - `ErrorCode ChangeOutcomeUnknownErrorCode`

  - `type StorageAttachedDuringArchiveErrorDetails`

    The Workspace was archived, but External Storage was attached to it during the archive and is still attached. To detach it, archive the Workspace again as a caller with the `data-controls:external-storage:attach` permission.

    - `ErrorCode StorageAttachedDuringArchiveErrorCode`

  - `type WorkspaceMemberLimitExceededErrorDetails`

    The workspace has reached the member limit that Anthropic set for it.

    - `ErrorCode WorkspaceMemberLimitExceededErrorCode`

  - `type ComplianceAPIInUseErrorDetails`

    The Compliance API can't be disabled because the organization has a feature that requires it. The error message says which feature. For help, contact Anthropic support.

    - `ErrorCode ComplianceAPIInUseErrorCode`

  - `type OrganizationTypeNotSupportedErrorDetails`

    The endpoint does not support the organization's type. Each endpoint's description says which organization types it supports.

    - `ErrorCode OrganizationTypeNotSupportedErrorCode`

  - `type ParentOrganizationRequiredErrorDetails`

    The endpoint serves only organizations that belong to a parent organization, and this organization belongs to none.

    - `ErrorCode ParentOrganizationRequiredErrorCode`

  - `type RBACRoleNotFoundErrorDetails`

    No RBAC Role with this ID was found.

    - `ErrorCode RBACRoleNotFoundErrorCode`

  - `type UnsupportedCharsetErrorDetails`

    The request's `Content-Type` header names a charset other than UTF-8, ISO-8859-1 or US-ASCII. Send the request with no charset, or with one of these.

    - `ErrorCode UnsupportedCharsetErrorCode`

  - `type PluginNameTakenErrorDetails`

    The marketplace already holds this name. `plugin_id` is the Plugin that holds it, and can be absent.

    - `ErrorCode PluginNameTakenErrorCode`

    - `PluginID string Optional`

  - `type SkillNameTakenErrorDetails`

    One of the Plugin's skills has the name of an organization skill that this API does not list. `skill_name` is that name.

    - `ErrorCode SkillNameTakenErrorCode`

    - `SkillName string`

  - `type RegistrationPendingErrorDetails`

    The Plugin version was stored but is not yet usable in claude.ai. `plugin_id` and `plugin_version_id` identify what was stored.

    - `ErrorCode RegistrationPendingErrorCode`

    - `PluginID string`

    - `PluginVersionID string`

  - `type ScanFailedErrorDetails`

    The version in `plugin_version_id` did not pass its content scan, so it cannot be served.

    - `ErrorCode ScanFailedErrorCode`

    - `PluginVersionID string`

  - `type ScanPendingErrorDetails`

    The content scan of the version in `plugin_version_id` is still running. Retry once the scan finishes.

    - `ErrorCode ScanPendingErrorCode`

    - `PluginVersionID string`

  - `type BetaMCPServerNameInvalidErrorDetails`

    The model does not accept the name of an MCP server that the request names, in `mcp_servers` or in an `mcp_tool_use` block. Rename the server everywhere the request names it, then retry.

    - `ErrorCode BetaMCPServerNameInvalidErrorCode`

  - `type BetaResumptionRequestChangedErrorDetails`

    The request differs from the paused request in a field that it must keep, or the blocks you appended are not the complete blocks returned before the pause. The message names the first field that differs. Send the same value, or the complete blocks.

    - `ErrorCode BetaResumptionRequestChangedErrorCode`

  - `type BetaResumptionTokenInvalidErrorDetails`

    `resumption.token` is malformed or was not issued by Anthropic. Send the token from the paused response, unchanged.

    - `ErrorCode BetaResumptionTokenInvalidErrorCode`

  - `type BetaResumptionTokenRequiredErrorDetails`

    With `resumption` enabled, only a token can continue this response. Send the token from the paused response. If it has no token, start a new turn or disable `resumption`.

    - `ErrorCode BetaResumptionTokenRequiredErrorCode`

  - `type BetaResumptionTokenUnusableErrorDetails`

    The request could not continue from `resumption.token`. To start a new turn, remove the token and the blocks you appended, or on a Thread, create a new Thread.

    - `ErrorCode BetaResumptionTokenUnusableErrorCode`

  - `type BetaOrganizationMCPServersDisabledErrorDetails`

    An admin of the organization has turned off MCP servers in the Console, so the request cannot use `mcp_servers`.

    - `ErrorCode BetaOrganizationMCPServersDisabledErrorCode`

  - `type BetaResumptionTokenCheckUnavailableErrorDetails`

    The server cannot check `resumption.token`, for a temporary reason. The token stays usable. Send the same request again.

    - `ErrorCode BetaResumptionTokenCheckUnavailableErrorCode`

  - `type BetaEnvironmentCreateDisabledErrorDetails`

    Anthropic has turned off creating environments for this organization. Existing environments still work.

    - `ErrorCode BetaEnvironmentCreateDisabledErrorCode`

  - `type BetaEnvironmentArchivedErrorDetails`

    The environment is archived, so it cannot be updated.

    - `ErrorCode BetaEnvironmentArchivedErrorCode`

  - `type BetaInvalidConfigTypeChangeErrorDetails`

    `config.type` differs from the environment's stored type, which cannot change after creation.

    - `ErrorCode BetaInvalidConfigTypeChangeErrorCode`

  - `type BetaEnvironmentUpdateDisabledErrorDetails`

    Anthropic has turned off updating environments for this organization. Existing environments still work as they are.

    - `ErrorCode BetaEnvironmentUpdateDisabledErrorCode`

  - `type BetaHeartbeatPreconditionFailedErrorDetails`

    `expected_last_heartbeat` does not match the stored heartbeat, so another worker may hold the lease.

    - `CurrentState BetaWorkLeaseState`

      The lease as the server holds it.

      - `LastHeartbeat string`

        RFC 3339 timestamp of the stored heartbeat, or null if there has been none

      - `LeaseExtended bool`

        Always false: a refused heartbeat does not extend the lease

      - `State BetaWorkLeaseStateState`

        Current state of the work item

        - `const BetaWorkLeaseStateStateQueued BetaWorkLeaseStateState = "queued"`

        - `const BetaWorkLeaseStateStateStarting BetaWorkLeaseStateState = "starting"`

        - `const BetaWorkLeaseStateStateActive BetaWorkLeaseStateState = "active"`

        - `const BetaWorkLeaseStateStateStopping BetaWorkLeaseStateState = "stopping"`

        - `const BetaWorkLeaseStateStateStopped BetaWorkLeaseStateState = "stopped"`

      - `TTLSeconds int64`

        TTL of the lease

    - `ErrorCode BetaHeartbeatPreconditionFailedErrorCode`

  - `type BetaInvalidMetadataErrorDetails`

    `metadata` has too many keys, a key or value that is too long, or a reserved key. The message names each problem.

    - `ErrorCode BetaInvalidMetadataErrorCode`

  - `type BetaEligibilityListNotFoundErrorDetails`

    No version of an eligibility list that the organization can read has this ID.

    - `ErrorCode BetaEligibilityListNotFoundErrorCode`

  - `type BetaEligibilityListFileRetiredErrorDetails`

    The version's file has been retired. List the versions again and download the newest.

    - `ErrorCode BetaEligibilityListFileRetiredErrorCode`

  - `type BetaGrantRequiredErrorDetails`

    Anthropic has not approved External Storage for the organization, for the Workspace or, for storage bound to a user profile, for that user profile. Contact your Anthropic account team.

    - `ErrorCode BetaGrantRequiredErrorCode`

  - `type BetaOrganizationNotEligibleErrorDetails`

    The feature isn't offered to this organization. The error's `message` names the kind of organization or, when it names none, says to contact your Anthropic account team.

    - `ErrorCode BetaOrganizationNotEligibleErrorCode`

  - `type BetaProviderNotAllowedErrorDetails`

    The request can't use External Storage on this cloud provider. The error's message says why.

    - `ErrorCode BetaProviderNotAllowedErrorCode`

  - `type BetaUnsupportedRegionErrorDetails`

    `provider_config.region` is not a region where External Storage is available.

    - `ErrorCode BetaUnsupportedRegionErrorCode`

  - `type BetaStorageAlreadyRegisteredErrorDetails`

    The organization already has External Storage for this bucket that it has not deleted. List the organization's External Storage to find it.

    - `ErrorCode BetaStorageAlreadyRegisteredErrorCode`

  - `type BetaInvalidStorageARNErrorDetails`

    On Claude Platform on AWS, the External Storage ID in the request is neither a bucket ARN nor an `estrg_` ID, or is the `estrg_` ID of AWS storage. Name AWS storage by its bucket ARN, `arn:<partition>:s3:::<bucket_name>`, which responses return as its `id`.

    - `ErrorCode BetaInvalidStorageARNErrorCode`

  - `type BetaExternalStorageInUseErrorDetails`

    The External Storage is `active` or `draining`, so this delete didn't erase it. The message says what to do next. On `draining` storage this delete may have started a removal that can't be undone: get the storage and read `status.removal_started`.

    - `ErrorCode BetaExternalStorageInUseErrorCode`

  - `type BetaExternalStorageInWorkspacePolicyErrorDetails`

    The External Storage can't be deleted while an Enterprise Frontier Safeguards workspace policy lists it as allowed storage.

    - `ErrorCode BetaExternalStorageInWorkspacePolicyErrorCode`

  - `type BetaStorageVerificationFailedErrorDetails`

    The External Storage failed verification, so the request changed nothing. `failed_checks` lists what to fix.

    - `ErrorCode BetaStorageVerificationFailedErrorCode`

    - `FailedChecks []BetaExternalStorageFailedCheck`

      One entry for each check that failed.

      - `Check BetaExternalStorageFailedCheckCheck`

        Name of the check that failed, such as `versioning`, for code to branch on. New names may be added; `other` is a check this API does not name. The value is a name with no data of its own.

        - `const BetaExternalStorageFailedCheckCheckAlreadyRegistered BetaExternalStorageFailedCheckCheck = "already_registered"`

        - `const BetaExternalStorageFailedCheckCheckAssumeRole BetaExternalStorageFailedCheckCheck = "assume_role"`

        - `const BetaExternalStorageFailedCheckCheckBucketEmpty BetaExternalStorageFailedCheckCheck = "bucket_empty"`

        - `const BetaExternalStorageFailedCheckCheckBucketNotConfirmed BetaExternalStorageFailedCheckCheck = "bucket_not_confirmed"`

        - `const BetaExternalStorageFailedCheckCheckBucketPolicy BetaExternalStorageFailedCheckCheck = "bucket_policy"`

        - `const BetaExternalStorageFailedCheckCheckBucketSettings BetaExternalStorageFailedCheckCheck = "bucket_settings"`

        - `const BetaExternalStorageFailedCheckCheckDefaultEncryption BetaExternalStorageFailedCheckCheck = "default_encryption"`

        - `const BetaExternalStorageFailedCheckCheckDeletionPolicy BetaExternalStorageFailedCheckCheck = "deletion_policy"`

        - `const BetaExternalStorageFailedCheckCheckEncryption BetaExternalStorageFailedCheckCheck = "encryption"`

        - `const BetaExternalStorageFailedCheckCheckGrantMismatch BetaExternalStorageFailedCheckCheck = "grant_mismatch"`

        - `const BetaExternalStorageFailedCheckCheckKeyUsable BetaExternalStorageFailedCheckCheck = "key_usable"`

        - `const BetaExternalStorageFailedCheckCheckKMSKeyRefused BetaExternalStorageFailedCheckCheck = "kms_key_refused"`

        - `const BetaExternalStorageFailedCheckCheckLifecycleNoArchive BetaExternalStorageFailedCheckCheck = "lifecycle_no_archive"`

        - `const BetaExternalStorageFailedCheckCheckLifecycleRules BetaExternalStorageFailedCheckCheck = "lifecycle_rules"`

        - `const BetaExternalStorageFailedCheckCheckLifecycleTemplate BetaExternalStorageFailedCheckCheck = "lifecycle_template"`

        - `const BetaExternalStorageFailedCheckCheckLocationMismatch BetaExternalStorageFailedCheckCheck = "location_mismatch"`

        - `const BetaExternalStorageFailedCheckCheckObjectLock BetaExternalStorageFailedCheckCheck = "object_lock"`

        - `const BetaExternalStorageFailedCheckCheckOther BetaExternalStorageFailedCheckCheck = "other"`

        - `const BetaExternalStorageFailedCheckCheckOwnershipEnforced BetaExternalStorageFailedCheckCheck = "ownership_enforced"`

        - `const BetaExternalStorageFailedCheckCheckProbeFailed BetaExternalStorageFailedCheckCheck = "probe_failed"`

        - `const BetaExternalStorageFailedCheckCheckProbeObject BetaExternalStorageFailedCheckCheck = "probe_object"`

        - `const BetaExternalStorageFailedCheckCheckProbeStorageClass BetaExternalStorageFailedCheckCheck = "probe_storage_class"`

        - `const BetaExternalStorageFailedCheckCheckPublicAccessBlock BetaExternalStorageFailedCheckCheck = "public_access_block"`

        - `const BetaExternalStorageFailedCheckCheckRegion BetaExternalStorageFailedCheckCheck = "region"`

        - `const BetaExternalStorageFailedCheckCheckReplication BetaExternalStorageFailedCheckCheck = "replication"`

        - `const BetaExternalStorageFailedCheckCheckRequestMetrics BetaExternalStorageFailedCheckCheck = "request_metrics"`

        - `const BetaExternalStorageFailedCheckCheckRequestPayment BetaExternalStorageFailedCheckCheck = "request_payment"`

        - `const BetaExternalStorageFailedCheckCheckTranscriptsSupport BetaExternalStorageFailedCheckCheck = "transcripts_support"`

        - `const BetaExternalStorageFailedCheckCheckTrustIngestRole BetaExternalStorageFailedCheckCheck = "trust_ingest_role"`

        - `const BetaExternalStorageFailedCheckCheckTrustMaintenanceRole BetaExternalStorageFailedCheckCheck = "trust_maintenance_role"`

        - `const BetaExternalStorageFailedCheckCheckTrustMediaErasureRole BetaExternalStorageFailedCheckCheck = "trust_media_erasure_role"`

        - `const BetaExternalStorageFailedCheckCheckTrustReadRole BetaExternalStorageFailedCheckCheck = "trust_read_role"`

        - `const BetaExternalStorageFailedCheckCheckTrustTranscriptsRole BetaExternalStorageFailedCheckCheck = "trust_transcripts_role"`

        - `const BetaExternalStorageFailedCheckCheckTrustTranscriptsVerifyRole BetaExternalStorageFailedCheckCheck = "trust_transcripts_verify_role"`

        - `const BetaExternalStorageFailedCheckCheckTrustVerifyRole BetaExternalStorageFailedCheckCheck = "trust_verify_role"`

        - `const BetaExternalStorageFailedCheckCheckVersioning BetaExternalStorageFailedCheckCheck = "versioning"`

      - `Message string`

        What failed and how to fix it, in plain words.

      - `Role BetaExternalStorageFailedCheckRole`

        The part of your access grant that the check is about, such as `ingest`: on AWS, one of the IAM roles your setup created; on Google Cloud, the grant to one of Anthropic's service accounts. `null` when the check is not about one. New names may be added. The value is a name with no data of its own.

        - `const BetaExternalStorageFailedCheckRoleIngest BetaExternalStorageFailedCheckRole = "ingest"`

        - `const BetaExternalStorageFailedCheckRoleMaintenance BetaExternalStorageFailedCheckRole = "maintenance"`

        - `const BetaExternalStorageFailedCheckRoleMediaErasure BetaExternalStorageFailedCheckRole = "media_erasure"`

        - `const BetaExternalStorageFailedCheckRoleRead BetaExternalStorageFailedCheckRole = "read"`

        - `const BetaExternalStorageFailedCheckRoleTranscripts BetaExternalStorageFailedCheckRole = "transcripts"`

        - `const BetaExternalStorageFailedCheckRoleTranscriptsVerify BetaExternalStorageFailedCheckRole = "transcripts_verify"`

        - `const BetaExternalStorageFailedCheckRoleVerify BetaExternalStorageFailedCheckRole = "verify"`

    - `Field string Optional`

      The request field at fault. Sent when the refused request is a Workspace's create or update.

  - `type BetaExternalKeyNotFoundErrorDetails`

    The organization has no active External Key with this ID. The message names the field.

    - `ErrorCode BetaExternalKeyNotFoundErrorCode`

  - `type BetaExternalKeyProviderMismatchErrorDetails`

    The External Key is held by a key management service that this endpoint does not take. The message names the field and the service it takes.

    - `ErrorCode BetaExternalKeyProviderMismatchErrorCode`

  - `type BetaGCPProjectNotVerifiedErrorDetails`

    The organization has not proved that it owns the Google Cloud project that holds the key or bucket. The message names the field.

    - `ErrorCode BetaGCPProjectNotVerifiedErrorCode`

  - `type BetaRegionNotSupportedErrorDetails`

    The request names a region code that the control does not take from this organization. The message names the field.

    - `ErrorCode BetaRegionNotSupportedErrorCode`

  - `type BetaGCPProjectControlledByAnotherOrganizationErrorDetails`

    Another organization has data controls turned on for this Google Cloud project, or turned them off recently. The message says how long to wait.

    - `ErrorCode BetaGCPProjectControlledByAnotherOrganizationErrorCode`

  - `type BetaStorageInUseErrorDetails`

    The bucket is already in use, or was in use recently. Name a different bucket.

    - `ErrorCode BetaStorageInUseErrorCode`

  - `type BetaCannotSignOutPrimaryOwnerErrorDetails`

    The member is the organization's primary owner, whom no API key or token can sign out.

    - `ErrorCode BetaCannotSignOutPrimaryOwnerErrorCode`

  - `type BetaCannotSignOutSelfErrorDetails`

    The member is the user the API key or token belongs to.

    - `ErrorCode BetaCannotSignOutSelfErrorCode`

  - `type BetaOrganizationNotEnrolledInBetaErrorDetails`

    The beta that the endpoint requires is not enabled for the organization. The message names the beta value.

    - `ErrorCode BetaOrganizationNotEnrolledInBetaErrorCode`

  - `type BetaCannotSignOutManagedMemberErrorDetails`

    The member has the `managed` role, and this API key or token cannot sign them out. The error message says which keys and tokens can.

    - `ErrorCode BetaCannotSignOutManagedMemberErrorCode`

  - `type BetaCannotSignOutMembershipAdminErrorDetails`

    The member is a membership admin, and the person the API key or token belongs to is not allowed to sign out membership admins.

    - `ErrorCode BetaCannotSignOutMembershipAdminErrorCode`

  - `type BetaCannotSignOutOwnerErrorDetails`

    The member is an owner or has owner permissions, and this API key or token cannot sign them out. In a Claude Enterprise organization, an API key with the `write:members` scope can.

    - `ErrorCode BetaCannotSignOutOwnerErrorCode`

  - `type BetaCannotSignOutPrivilegedMemberErrorDetails`

    This OAuth token cannot sign out a membership admin or a member whose roles grant owner, user management, or identity and access management.

    - `ErrorCode BetaCannotSignOutPrivilegedMemberErrorCode`

  - `type BetaApprovalRequiredErrorDetails`

    Turning human review off needs Anthropic's approval for the organization, and the organization doesn't have it. Contact Anthropic support to request approval.

    - `ErrorCode BetaApprovalRequiredErrorCode`

    - `Field string`

      The request field that needs the approval.

  - `type BetaExternalStorageNotAvailableErrorDetails`

    External Storage isn't available for this Workspace, so only `internal` storage is accepted. The error's `message` says why.

    - `ErrorCode BetaExternalStorageNotAvailableErrorCode`

  - `type BetaHumanReviewNotAvailableErrorDetails`

    Human review can't be set as requested on this Workspace, so the request changed nothing. The error's `message` says what to do instead.

    - `ErrorCode BetaHumanReviewNotAvailableErrorCode`

  - `type BetaHumanReviewOnWithExternalStorageErrorDetails`

    The request would leave the Workspace with `inference_data_privacy.safeguards_storage` set to External Storage and `inference_data_privacy.human_review` enabled. Anthropic doesn't offer human review of data in a customer's own storage. Set `human_review` to `disabled`, or `safeguards_storage` to `internal`.

    - `ErrorCode BetaHumanReviewOnWithExternalStorageErrorCode`

  - `type BetaStorageCapacityReachedErrorDetails`

    Anthropic has no room for this External Storage at the moment. Contact your Anthropic account team.

    - `ErrorCode BetaStorageCapacityReachedErrorCode`

    - `Field string`

      The request field at fault.

  - `type BetaStorageNotAttachableErrorDetails`

    This External Storage can't be attached to the setting named in `field`. The error's `message` says why.

    - `ErrorCode BetaStorageNotAttachableErrorCode`

    - `Field string`

      The request field at fault.

  - `type BetaTranscriptsStorageRequiredErrorDetails`

    The request would leave the Workspace with `inference_data_privacy.human_review` disabled and `inference_data_privacy.transcripts_storage` not set to External Storage. With human review disabled, the organization reviews its own flagged requests, and for this Workspace it can receive them only in that storage.

    - `ErrorCode BetaTranscriptsStorageRequiredErrorCode`

  - `type BetaStorageAttachLimitReachedErrorDetails`

    The Workspace has reached its limit of 100 different External Storage resources attached over its lifetime. Detached storage counts toward the limit until it is deleted.

    - `ErrorCode BetaStorageAttachLimitReachedErrorCode`

  - `type BetaStorageProfileStillRequiredErrorDetails`

    This storage is bound to a different user profile from storage the Workspace has attached, or from active or draining storage it once had for safeguards data. Detaching storage the Workspace uses only for transcripts clears this. Detaching safeguards storage doesn't, so use a new Workspace instead.

    - `ErrorCode BetaStorageProfileStillRequiredErrorCode`

  - `type BetaStorageChangedConcurrentlyErrorDetails`

    Another request changed this storage setting while this one was running, so this request left it as it is. Read the Workspace and send the request again if you still want the change.

    - `ErrorCode BetaStorageChangedConcurrentlyErrorCode`

    - `Field string`

      The storage setting that changed.

  - `type BetaWorkspaceChangedConcurrentlyErrorDetails`

    Another request changed the Workspace, so this request left the setting named in `field` as it is. The error's `message` says which of this request's other changes are in place. Read the Workspace and send the request again if you still want the change.

    - `ErrorCode BetaWorkspaceChangedConcurrentlyErrorCode`

    - `Field BetaWorkspaceChangedConcurrentlyField`

      The request field whose change was refused. Other values may be returned. The value is a name with no data of its own.

  - `type BetaIPNotInAllowedRangeErrorDetails`

    The organization's IP allowlist is enforced, and the request came from an address outside it or from an unknown address.

    - `ErrorCode BetaIPNotInAllowedRangeErrorCode`

  - `type BetaIPAllowlistCannotRemoveLastRangeErrorDetails`

    The list cannot be empty while it is enforced. Add a range, or turn enforcement off first.

    - `ErrorCode BetaIPAllowlistCannotRemoveLastRangeErrorCode`

  - `type BetaIPAllowlistDuplicateRangeErrorDetails`

    Two elements of `ip_ranges` are the same network.

    - `ErrorCode BetaIPAllowlistDuplicateRangeErrorCode`

    - `IPRange string`

      The network, normalized.

  - `type BetaIPAllowlistRangeTooBroadErrorDetails`

    A range the request adds is broader than the API accepts.

    - `ErrorCode BetaIPAllowlistRangeTooBroadErrorCode`

    - `IPRange string`

      The range, normalized.

    - `MinPrefixLength int64`

      The shortest prefix accepted for the range's IP version.

  - `type BetaIPAllowlistTooManyChangesErrorDetails`

    The request adds and removes more ranges than one request can. Make the change over several requests.

    - `Added int64`

      The number of ranges the request adds.

    - `ErrorCode BetaIPAllowlistTooManyChangesErrorCode`

    - `MaxChanges int64`

      The most changes one request can make.

    - `Removed int64`

      The number of ranges the request removes.

  - `type BetaIPAllowlistTooManyRangesErrorDetails`

    The list would grow past the most ranges it can hold.

    - `ErrorCode BetaIPAllowlistTooManyRangesErrorCode`

    - `MaxRanges int64`

      The most ranges the list can hold.

  - `type BetaIPAllowlistWouldLockOutErrorDetails`

    The list is enforced, and the new list leaves out the address the request came from.

    - `CurrentIP string`

      The address the request came from.

    - `ErrorCode BetaIPAllowlistWouldLockOutErrorCode`

  - `type BetaIPAllowlistChangesDisabledErrorDetails`

    Anthropic sets this organization's IP allowlist, so only Anthropic support can change it.

    - `ErrorCode BetaIPAllowlistChangesDisabledErrorCode`

  - `type BetaIPAllowlistBusyErrorDetails`

    Other changes to the organization were in progress, so nothing was saved. Repeat the request.

    - `ErrorCode BetaIPAllowlistBusyErrorCode`

  - `type BetaIPAllowlistVersionMismatchErrorDetails`

    The list has changed since `ip_ranges_version` was read, so nothing was saved. Read the list again.

    - `ErrorCode BetaIPAllowlistVersionMismatchErrorCode`

  - `type BetaReportPageTooLargeErrorDetails`

    The requested page of the report has more usage than one page can hold. Send a lower `limit` and page through the rest.

    - `ErrorCode BetaReportPageTooLargeErrorCode`

  - `type BetaTooManyReportGroupsErrorDetails`

    A day in the report has usage in more groups than the report can return. The error message names the endpoint to use instead.

    - `ErrorCode BetaTooManyReportGroupsErrorCode`

  - `type BetaSpendLimitsAdminAPIWritesNotEnabledErrorDetails`

    The organization cannot retrieve, set or delete spend limits with an Admin API credential.

    - `ErrorCode BetaSpendLimitsAdminAPIWritesNotEnabledErrorCode`

  - `type BetaTooManyConnectorsErrorDetails`

    The organization has more connectors than this endpoint can list or, with the `enabled` filter, more connector tool restrictions than it can filter by, and retrying will not help. The message says whether listing without `enabled` will.

    - `ErrorCode BetaTooManyConnectorsErrorCode`

  - `type BetaTooManyConnectorRequestsErrorDetails`

    There are more connector requests than this endpoint can read in one call, and retrying will not help. The message says which filter, if any, narrows the call.

    - `ErrorCode BetaTooManyConnectorRequestsErrorCode`

  - `type BetaConnectorPreviouslyRemovedErrorDetails`

    The organization enabled this connector earlier and has since removed it, and only an owner in claude.ai can enable it again, which approves the Connector Request.

    - `ErrorCode BetaConnectorPreviouslyRemovedErrorCode`

  - `type BetaConnectorRequestDeniedErrorDetails`

    The Connector Request was denied and no member is waiting on it, so it cannot be approved. Enable the connector in claude.ai's settings, or remove any Connector Request Block and approve after a member asks again.

    - `ErrorCode BetaConnectorRequestDeniedErrorCode`

  - `type BetaConnectorRequiresSetupErrorDetails`

    Enabling the connector needs input that only claude.ai's settings can take, so it cannot be enabled through this API. An owner who enables it in claude.ai approves the Connector Request.

    - `ErrorCode BetaConnectorRequiresSetupErrorCode`

    - `Setup BetaConnectorRequiresSetupErrorDetailsSetup`

      The input the connector needs: `url_choice`, a choice of URL; `organization_url`, an organization-specific URL; `oauth_client`, the organization's own OAuth client; `install_settings`, a choice of sign-in method or other install settings; `publisher_confirmation`, an owner's confirmation of its unverified publisher; `owner_account`, a signed-in owner's account. Values may be added, and any value means that an owner must enable the connector in claude.ai.

      - `const BetaConnectorRequiresSetupErrorDetailsSetupInstallSettings BetaConnectorRequiresSetupErrorDetailsSetup = "install_settings"`

      - `const BetaConnectorRequiresSetupErrorDetailsSetupOAuthClient BetaConnectorRequiresSetupErrorDetailsSetup = "oauth_client"`

      - `const BetaConnectorRequiresSetupErrorDetailsSetupOrganizationURL BetaConnectorRequiresSetupErrorDetailsSetup = "organization_url"`

      - `const BetaConnectorRequiresSetupErrorDetailsSetupOwnerAccount BetaConnectorRequiresSetupErrorDetailsSetup = "owner_account"`

      - `const BetaConnectorRequiresSetupErrorDetailsSetupPublisherConfirmation BetaConnectorRequiresSetupErrorDetailsSetup = "publisher_confirmation"`

      - `const BetaConnectorRequiresSetupErrorDetailsSetupURLChoice BetaConnectorRequiresSetupErrorDetailsSetup = "url_choice"`

  - `type BetaConnectorUnavailableErrorDetails`

    The connector cannot be enabled for the organization, through this API or in claude.ai: for example, the connector directory no longer lists it or does not offer it to the organization. Deny the Connector Request so that the members waiting on it are answered.

    - `ErrorCode BetaConnectorUnavailableErrorCode`

  - `type BetaLegalAttestationRequiredErrorDetails`

    The organization must accept legal terms each time it enables a connector, which only a signed-in owner can do, so the connector cannot be enabled through this API. An owner who enables it in claude.ai approves the Connector Request.

    - `ErrorCode BetaLegalAttestationRequiredErrorCode`

  - `type BetaBlockNotRemovedErrorDetails`

    The connector was enabled and the Connector Request approved, but its Connector Request Block could not be removed. Repeat the request, or delete the block, to finish.

    - `ErrorCode BetaBlockNotRemovedErrorCode`

  - `type BetaConnectorRequestApprovedErrorDetails`

    The Connector Request is already approved and no member is waiting on it, so it cannot be denied. Set a Connector Request Block if members should not be able to ask for the connector again.

    - `ErrorCode BetaConnectorRequestApprovedErrorCode`

  - `type BetaBlockNotRecordedErrorDetails`

    The members waiting on the connector were denied, but the Connector Request Block could not be recorded. Repeat the request to finish.

    - `ErrorCode BetaBlockNotRecordedErrorCode`

  - `type BetaTagKeyNotListErrorDetails`

    The tag key accepts any value, so this API does not list its values or add values to it. An owner can switch it to a list in claude.ai's settings.

    - `ErrorCode BetaTagKeyNotListErrorCode`

  - `type BetaInvalidTagValueErrorDetails`

    A tag value is not a string of 1 to 256 characters with no leading or trailing whitespace, no `anthropic:` prefix in any letter case, and no control, line-break, invisible or blank-looking characters. A project's tags also take `null`, which removes a key's value.

    - `ErrorCode BetaInvalidTagValueErrorCode`

  - `type BetaTagKeyArchivedErrorDetails`

    The tag key is archived. Values cannot be added to it, and a project's value for it can only be removed or sent back unchanged.

    - `ErrorCode BetaTagKeyArchivedErrorCode`

  - `type BetaTooManyListedTagValuesErrorDetails`

    The tag key already has the maximum number of active values on its list. Archive values in claude.ai's settings first.

    - `ErrorCode BetaTooManyListedTagValuesErrorCode`

  - `type BetaTagValueArchivedErrorDetails`

    The tag key accepts any value except the archived values on its list, and this is one of them, so only a project that already has it can keep it. Use another value.

    - `ErrorCode BetaTagValueArchivedErrorCode`

  - `type BetaTagValueNotOnListErrorDetails`

    The tag key accepts only its active listed values, or the value the project already has. Add the value to the list first; an archived value must be made active again in claude.ai's settings.

    - `ErrorCode BetaTagValueNotOnListErrorCode`

  - `type BetaTooManyUnlistedTagValuesErrorDetails`

    The tag key accepts any value and has reached its limit of different values that are not on its list. Use a value it has had before, use another tag key, or have an owner switch it to a list in claude.ai's settings and add the value to the list.

    - `ErrorCode BetaTooManyUnlistedTagValuesErrorCode`

  - `type BetaUnknownTagKeyErrorDetails`

    A key in `tags` does not exactly match the name of one of the organization's tag keys (case-sensitive).

    - `ErrorCode BetaUnknownTagKeyErrorCode`

  - `type BetaRequestBodyTimeoutErrorDetails`

    The request body did not finish arriving in time, so nothing was done. Send a smaller body, or send it over a faster connection.

    - `ErrorCode BetaRequestBodyTimeoutErrorCode`

  - `type BetaSettingsDocumentLimitExceededErrorDetails`

    The organization has reached its limit of settings documents, counting unused ones. An owner can remove unused documents in claude.ai. Deleting a group's settings or clearing the default settings also frees a document, if nothing else uses it. None of these works once the organization has also reached its settings history limit.

    - `ErrorCode BetaSettingsDocumentLimitExceededErrorCode`

  - `type BetaSettingsHistoryLimitExceededErrorDetails`

    The organization has reached its settings history limit, a cap on stored versions of its settings documents. Nothing in the API or claude.ai lowers the count, so contact support. Creating or deleting group settings, creating or clearing the default settings, and reordering are refused. Changing the mode still works, unless it would copy the organization settings into a new default.

    - `ErrorCode BetaSettingsHistoryLimitExceededErrorCode`

  - `type BetaCMEKFeatureUnsupportedErrorDetails`

    This stored settings document currently cannot be read or replaced. Contact support, or, if you no longer need these settings, delete the group's settings or clear the default.

    - `ErrorCode BetaCMEKFeatureUnsupportedErrorCode`

  - `type BetaRBACGroupManagedSettingsNotFoundErrorDetails`

    This RBAC Group has no Claude Code managed settings.

    - `ErrorCode BetaRBACGroupManagedSettingsNotFoundErrorCode`

  - `type BetaRBACGroupOrderLimitExceededErrorDetails`

    The RBAC Group order already has the most groups allowed. Delete another group's settings first.

    - `ErrorCode BetaRBACGroupOrderLimitExceededErrorCode`

  - `type BetaRBACGroupNotFoundErrorDetails`

    The RBAC Group is not one of the organization's groups.

    - `ErrorCode BetaRBACGroupNotFoundErrorCode`

  - `type BetaSlackChannelSetUpSettingsRefusedErrorDetails`

    The request set the channel up, and `settings` was then refused. The channel stays set up with every setting unset.

    - `ErrorCode BetaSlackChannelSetUpSettingsRefusedErrorCode`

      A stable code that names the cause.

    - `SlackChannelID string`

      The identifier of the channel the request set up, starting with `slch_`.

  - `type BetaAPIKeyScopeMissingErrorDetails`

    The API key lacks the scope the request needs: `read:claude_tag` for a read, `write:claude_tag` for a change.

    - `ErrorCode BetaAPIKeyScopeMissingErrorCode`

  - `type BetaClaudeTagWritesNotEnabledErrorDetails`

    Changes through the Claude Tag API are not enabled for the organization.

    - `ErrorCode BetaClaudeTagWritesNotEnabledErrorCode`

  - `type BetaComplianceConfigurationRestrictedErrorDetails`

    The organization's compliance configuration does not let Claude Tag store anything new.

    - `ErrorCode BetaComplianceConfigurationRestrictedErrorCode`

  - `type BetaOrganizationLevelScopedAPIKeyRequiredErrorDetails`

    The credential is not a scoped API key that is bound at the organization level.

    - `ErrorCode BetaOrganizationLevelScopedAPIKeyRequiredErrorCode`

  - `type BetaEnvironmentNotFoundErrorDetails`

    `settings.environment_id` names no Environment within the organization's reach.

    - `ErrorCode BetaEnvironmentNotFoundErrorCode`

  - `type BetaSlackChannelSetUpEnvironmentNotFoundErrorDetails`

    `settings.environment_id` names no Environment within the organization's reach, and the request had set the channel up by then. The channel stays set up with every setting unset.

    - `ErrorCode BetaSlackChannelSetUpEnvironmentNotFoundErrorCode`

    - `SlackChannelID string`

      The identifier of the channel the request set up, starting with `slch_`.

  - `type BetaSlackChannelSetUpSettingsConflictErrorDetails`

    The request set the channel up, and something else then changed the channel or removed it. Nothing of `settings` was stored.

    - `ErrorCode BetaSlackChannelSetUpSettingsConflictErrorCode`

      A stable code that names the cause.

    - `SlackChannelID string`

      The identifier of the channel the request set up, starting with `slch_`.

  - `type BetaBundleLimitExceededErrorDetails`

    The organization has reached the limit on Bundles.

    - `ErrorCode BetaBundleLimitExceededErrorCode`

  - `type BetaCMEKNotRuledOutErrorDetails`

    The request is not supported for an organization that may use customer-managed encryption keys.

    - `ErrorCode BetaCMEKNotRuledOutErrorCode`

  - `type BetaCMEKOperationUnsupportedErrorDetails`

    The request is not supported for an organization that uses customer-managed encryption keys.

    - `ErrorCode BetaCMEKOperationUnsupportedErrorCode`

  - `type BetaRemoteSessionsNotEnabledErrorDetails`

    Remote sessions are not enabled for the organization.

    - `ErrorCode BetaRemoteSessionsNotEnabledErrorCode`

  - `type BetaBundleAttachmentNotSupportedErrorDetails`

    The Bundle has an attachment this API does not support editing, so the Bundle can be changed only in claude.ai.

    - `ErrorCode BetaBundleAttachmentNotSupportedErrorCode`

  - `type BetaBundleOnCallErrorDetails`

    This Bundle is managed in claude.ai and can't be changed through the API.

    - `ErrorCode BetaBundleOnCallErrorCode`

  - `type BetaPluginLimitExceededErrorDetails`

    The update adds an entry, and the list would hold more distinct entries than the limit.

    - `ErrorCode BetaPluginLimitExceededErrorCode`

  - `type BetaPluginNotAvailableErrorDetails`

    The update adds a Plugin that is not available to the organization.

    - `ErrorCode BetaPluginNotAvailableErrorCode`

    - `PluginIDs []string`

      Each identifier of the request that names no Plugin available to the organization, in the order sent.

  - `type BetaRepositoryLimitExceededErrorDetails`

    The update adds an entry, and the request or the Bundle would hold more than the limit.

    - `ErrorCode BetaRepositoryLimitExceededErrorCode`

  - `type BetaRepositoryNotAvailableErrorDetails`

    An added entry names nothing available to the organization.

    - `ErrorCode BetaRepositoryNotAvailableErrorCode`

    - `Repositories []string`

      Each such entry as sent, in the order sent.

  - `type BetaRepositoryReadOnlyErrorDetails`

    An added entry of `repositories` would raise read-only access that the Bundle grants, and the request leaves `read_only_repositories` out.

    - `ErrorCode BetaRepositoryReadOnlyErrorCode`

    - `Repositories []string`

      Each such entry as sent, in the order sent.

  - `type BetaRepositoryRenamedErrorDetails`

    An added entry is a former name of a repository that is available to the organization.

    - `CurrentNames map[string]string`

      Each such entry as sent, mapped to the repository's current entry.

    - `ErrorCode BetaRepositoryRenamedErrorCode`

  - `type BetaRepositoryWritableErrorDetails`

    An added entry of `read_only_repositories` names a repository that the Bundle grants write access to, and the request leaves `repositories` out.

    - `ErrorCode BetaRepositoryWritableErrorCode`

    - `Repositories []string`

      Each such entry as sent, in the order sent.

  - `type BetaCredentialAuthRequiredErrorDetails`

    The update lets the credential match a request that it did not match before, or changes a setting in `auth`, and leaves the secret out.

    - `ErrorCode BetaCredentialAuthRequiredErrorCode`

  - `type BetaCredentialHostNotAllowedErrorDetails`

    The request includes a host that no credential may reach.

    - `ErrorCode BetaCredentialHostNotAllowedErrorCode`

  - `type BetaCredentialHostRestrictedErrorDetails`

    The organization has a network rule that blocks requests to a host in the request or requires approval for them.

    - `ErrorCode BetaCredentialHostRestrictedErrorCode`

  - `type BetaCredentialLimitExceededErrorDetails`

    The Bundle holds as many credentials as it can. Only a create returns this.

    - `ErrorCode BetaCredentialLimitExceededErrorCode`

  - `type BetaCredentialAlreadyExistsErrorDetails`

    Another credential of the Bundle has the same `allowed_hosts` and `path_prefixes`.

    - `CredentialID string`

      That credential's identifier, starting with `apc_`.

    - `ErrorCode BetaCredentialAlreadyExistsErrorCode`

  - `type BetaCredentialHostInUseErrorDetails`

    `allowed_hosts` covers a host that a read-only credential of the Bundle also covers.

    - `CredentialID string`

      That credential's identifier, starting with `apc_`.

    - `ErrorCode BetaCredentialHostInUseErrorCode`

  - `type BetaCredentialReadOnlyErrorDetails`

    The credential is read-only: it is changed in claude.ai.

    - `ErrorCode BetaCredentialReadOnlyErrorCode`

  - `type BetaClaudeTagCredentialsNotEnabledErrorDetails`

    Bundle Credentials are not enabled for the organization. An organization owner can delete the credential in claude.ai.

    - `ErrorCode BetaClaudeTagCredentialsNotEnabledErrorCode`

  - `type BetaDomainLimitExceededErrorDetails`

    The Bundle holds as many Bundle Domains as it can. Only a create returns this.

    - `ErrorCode BetaDomainLimitExceededErrorCode`

  - `type BetaDomainAlreadyExistsErrorDetails`

    Another Bundle Domain of the Bundle has the same `match` and `action`.

    - `DomainID string`

      That Bundle Domain's identifier, starting with `apr_`.

    - `ErrorCode BetaDomainAlreadyExistsErrorCode`

  - `type BetaDomainReadOnlyErrorDetails`

    The Bundle Domain is read-only.

    - `ErrorCode BetaDomainReadOnlyErrorCode`

### Error Object

- `type ErrorObjectUnion interface{…}`

  - `type InvalidRequestErrorObject`

    - `Type InvalidRequestError`

      The broad category of the error.

      default: invalid_request_error

    - `Message string`

      A human-readable explanation of the error. Its wording can change, so don't match on it.

      default: Invalid request

  - `type AuthenticationErrorObject`

    - `Type AuthenticationError`

      The broad category of the error.

      default: authentication_error

    - `Message string`

      A human-readable explanation of the error. Its wording can change, so don't match on it.

      default: Authentication error

  - `type BillingErrorObject`

    - `Type BillingError`

      The broad category of the error.

      default: billing_error

    - `Message string`

      A human-readable explanation of the error. Its wording can change, so don't match on it.

      default: Billing error

  - `type PermissionErrorObject`

    - `Type PermissionError`

      The broad category of the error.

      default: permission_error

    - `Message string`

      A human-readable explanation of the error. Its wording can change, so don't match on it.

      default: Permission denied

  - `type NotFoundErrorObject`

    - `Type NotFoundError`

      The broad category of the error.

      default: not_found_error

    - `Message string`

      A human-readable explanation of the error. Its wording can change, so don't match on it.

      default: Not found

  - `type RateLimitErrorObject`

    - `Type RateLimitError`

      The broad category of the error.

      default: rate_limit_error

    - `Message string`

      A human-readable explanation of the error. Its wording can change, so don't match on it.

      default: Rate limited

  - `type GatewayTimeoutErrorObject`

    - `Type TimeoutError`

      The broad category of the error.

      default: timeout_error

    - `Message string`

      A human-readable explanation of the error. Its wording can change, so don't match on it.

      default: Request timeout

  - `type APIErrorObject`

    - `Type APIError`

      The broad category of the error.

      default: api_error

    - `Message string`

      A human-readable explanation of the error. Its wording can change, so don't match on it.

      default: Internal server error

  - `type OverloadedErrorObject`

    - `Type OverloadedError`

      The broad category of the error.

      default: overloaded_error

    - `Message string`

      A human-readable explanation of the error. Its wording can change, so don't match on it.

      default: Overloaded

### Error Response

- `type ErrorResponse`

  - `Type Error`

    default: error

  - `Error ErrorObjectUnion`

    - `type InvalidRequestErrorObject`

      - `Type InvalidRequestError`

        The broad category of the error.

        default: invalid_request_error

      - `Message string`

        A human-readable explanation of the error. Its wording can change, so don't match on it.

        default: Invalid request

    - `type AuthenticationErrorObject`

      - `Type AuthenticationError`

        The broad category of the error.

        default: authentication_error

      - `Message string`

        A human-readable explanation of the error. Its wording can change, so don't match on it.

        default: Authentication error

    - `type BillingErrorObject`

      - `Type BillingError`

        The broad category of the error.

        default: billing_error

      - `Message string`

        A human-readable explanation of the error. Its wording can change, so don't match on it.

        default: Billing error

    - `type PermissionErrorObject`

      - `Type PermissionError`

        The broad category of the error.

        default: permission_error

      - `Message string`

        A human-readable explanation of the error. Its wording can change, so don't match on it.

        default: Permission denied

    - `type NotFoundErrorObject`

      - `Type NotFoundError`

        The broad category of the error.

        default: not_found_error

      - `Message string`

        A human-readable explanation of the error. Its wording can change, so don't match on it.

        default: Not found

    - `type RateLimitErrorObject`

      - `Type RateLimitError`

        The broad category of the error.

        default: rate_limit_error

      - `Message string`

        A human-readable explanation of the error. Its wording can change, so don't match on it.

        default: Rate limited

    - `type GatewayTimeoutErrorObject`

      - `Type TimeoutError`

        The broad category of the error.

        default: timeout_error

      - `Message string`

        A human-readable explanation of the error. Its wording can change, so don't match on it.

        default: Request timeout

    - `type APIErrorObject`

      - `Type APIError`

        The broad category of the error.

        default: api_error

      - `Message string`

        A human-readable explanation of the error. Its wording can change, so don't match on it.

        default: Internal server error

    - `type OverloadedErrorObject`

      - `Type OverloadedError`

        The broad category of the error.

        default: overloaded_error

      - `Message string`

        A human-readable explanation of the error. Its wording can change, so don't match on it.

        default: Overloaded

  - `RequestID string`

### Error Type

- `type ErrorType string`

  - `const ErrorTypeInvalidRequestError ErrorType = "invalid_request_error"`

  - `const ErrorTypeAuthenticationError ErrorType = "authentication_error"`

  - `const ErrorTypeBillingError ErrorType = "billing_error"`

  - `const ErrorTypePermissionError ErrorType = "permission_error"`

  - `const ErrorTypeNotFoundError ErrorType = "not_found_error"`

  - `const ErrorTypeRateLimitError ErrorType = "rate_limit_error"`

  - `const ErrorTypeTimeoutError ErrorType = "timeout_error"`

  - `const ErrorTypeAPIError ErrorType = "api_error"`

  - `const ErrorTypeOverloadedError ErrorType = "overloaded_error"`

  - `const ErrorTypeMemoryPreconditionFailedError ErrorType = "memory_precondition_failed_error"`

  - `const ErrorTypeMemoryPathConflictError ErrorType = "memory_path_conflict_error"`

  - `const ErrorTypeConflictError ErrorType = "conflict_error"`

### Gateway Timeout Error Object

- `type GatewayTimeoutErrorObject`

  - `Type TimeoutError`

    The broad category of the error.

    default: timeout_error

  - `Message string`

    A human-readable explanation of the error. Its wording can change, so don't match on it.

    default: Request timeout

### Human Review Exemption Not Approved Error Details

- `type HumanReviewExemptionNotApprovedErrorDetails`

  - `ErrorCode HumanReviewExemptionNotApprovedErrorCode`

### Inference Geo Required Error Details

- `type InferenceGeoRequiredErrorDetails`

  - `ErrorCode InferenceGeoRequiredErrorCode`

### Invalid Request Error Object

- `type InvalidRequestErrorObject`

  - `Type InvalidRequestError`

    The broad category of the error.

    default: invalid_request_error

  - `Message string`

    A human-readable explanation of the error. Its wording can change, so don't match on it.

    default: Invalid request

### Linked Billing Required Error Details

- `type LinkedBillingRequiredErrorDetails`

  - `ErrorCode LinkedBillingRequiredErrorCode`

### Linked Organization Billing Unavailable Error Details

- `type LinkedOrganizationBillingUnavailableErrorDetails`

  - `ErrorCode LinkedOrganizationBillingUnavailableErrorCode`

### Linked Organization Spend Limit Reached Error Details

- `type LinkedOrganizationSpendLimitReachedErrorDetails`

  - `ErrorCode LinkedOrganizationSpendLimitReachedErrorCode`

### Not Found Error Object

- `type NotFoundErrorObject`

  - `Type NotFoundError`

    The broad category of the error.

    default: not_found_error

  - `Message string`

    A human-readable explanation of the error. Its wording can change, so don't match on it.

    default: Not found

### Organization Media URLs Disabled Error Details

- `type OrganizationMediaURLsDisabledErrorDetails`

  - `ErrorCode OrganizationMediaURLsDisabledErrorCode`

### Organization On Hold Error Details

- `type OrganizationOnHoldErrorDetails`

  - `ErrorCode OrganizationOnHoldErrorCode`

  - `AppealURL string Optional`

### Organization Type Not Supported Error Details

- `type OrganizationTypeNotSupportedErrorDetails`

  - `ErrorCode OrganizationTypeNotSupportedErrorCode`

### Organization URL Fetch Disabled Error Details

- `type OrganizationURLFetchDisabledErrorDetails`

  - `ErrorCode OrganizationURLFetchDisabledErrorCode`

### Overloaded Error Object

- `type OverloadedErrorObject`

  - `Type OverloadedError`

    The broad category of the error.

    default: overloaded_error

  - `Message string`

    A human-readable explanation of the error. Its wording can change, so don't match on it.

    default: Overloaded

### Parent Organization Required Error Details

- `type ParentOrganizationRequiredErrorDetails`

  - `ErrorCode ParentOrganizationRequiredErrorCode`

### Permission Error Object

- `type PermissionErrorObject`

  - `Type PermissionError`

    The broad category of the error.

    default: permission_error

  - `Message string`

    A human-readable explanation of the error. Its wording can change, so don't match on it.

    default: Permission denied

### Ramp Limit Exceeded Error Details

- `type RampLimitExceededErrorDetails`

  - `ErrorCode RampLimitExceededErrorCode`

### Rate Limit Error Object

- `type RateLimitErrorObject`

  - `Type RateLimitError`

    The broad category of the error.

    default: rate_limit_error

  - `Message string`

    A human-readable explanation of the error. Its wording can change, so don't match on it.

    default: Rate limited

### Request Body Encoding Invalid Error Details

- `type RequestBodyEncodingInvalidErrorDetails`

  - `ErrorCode RequestBodyEncodingInvalidErrorCode`

### Request Body Encoding Unsupported Error Details

- `type RequestBodyEncodingUnsupportedErrorDetails`

  - `ErrorCode RequestBodyEncodingUnsupportedErrorCode`

### Request Body Too Large After Decoding Error Details

- `type RequestBodyTooLargeAfterDecodingErrorDetails`

  - `ErrorCode RequestBodyTooLargeAfterDecodingErrorCode`

### Request JSON Values Limit Exceeded Error Details

- `type RequestJSONValuesLimitExceededErrorDetails`

  - `ErrorCode RequestJSONValuesLimitExceededErrorCode`

### Sandbox Egress Restricted Error Details

- `type SandboxEgressRestrictedErrorDetails`

  - `ErrorCode SandboxEgressRestrictedErrorCode`

### Skill Name Taken Error Details

- `type SkillNameTakenErrorDetails`

  - `ErrorCode SkillNameTakenErrorCode`

  - `SkillName string`

### Storage Not Approved Error Details

- `type StorageNotApprovedErrorDetails`

  - `ErrorCode StorageNotApprovedErrorCode`

### Storage Not Ready Error Details

- `type StorageNotReadyErrorDetails`

  - `ErrorCode StorageNotReadyErrorCode`

### Unsupported Charset Error Details

- `type UnsupportedCharsetErrorDetails`

  - `ErrorCode UnsupportedCharsetErrorCode`

### Workspace Human Review Disabled Error Details

- `type WorkspaceHumanReviewDisabledErrorDetails`

  - `ErrorCode WorkspaceHumanReviewDisabledErrorCode`

## Errors

### ErrorCodeAccessTransparencyNotApproved

HTTP status 400, error code `access_transparency_not_approved`

- `const ErrorCodeAccessTransparencyNotApproved ErrorCode = "access_transparency_not_approved"`

  Access Transparency applies to this request, and Anthropic has not approved Access Transparency for the request's user profile or, if there is none, for the organization. Use an approved user profile, use a workspace without Access Transparency if your organization has one, or contact Anthropic support.

### ErrorCodeAccessTransparencyRequired

HTTP status 400, error code `access_transparency_required`

- `const ErrorCodeAccessTransparencyRequired ErrorCode = "access_transparency_required"`

  The request needs Access Transparency, which is off, and can't turn it on. The error's `message` says what to do next.

### ErrorCodeClaudeCodeKeyCreatorNotMember

HTTP status 400, error code `claude_code_key_creator_not_member`

- `const ErrorCodeClaudeCodeKeyCreatorNotMember ErrorCode = "claude_code_key_creator_not_member"`

  The API key belongs to the Claude Code workspace, and the user who created it is no longer a member of the organization or of that workspace.

### ErrorCodeClaudeCodeVersionTooOld

HTTP status 400, error code `claude_code_version_too_old`

- `const ErrorCodeClaudeCodeVersionTooOld ErrorCode = "claude_code_version_too_old"`

  The request comes from a Claude Code version older than the minimum that the requested model or the organization requires. Update Claude Code, then retry.

### ErrorCodeCMEKKeyDisabled

HTTP status 400, error code `cmek_key_disabled`

- `const ErrorCodeCMEKKeyDisabled ErrorCode = "cmek_key_disabled"`

  The workspace's customer-managed encryption key is disabled or revoked. Re-enable the key, then retry.

### ErrorCodeCMEKKeyNetworkBlocked

HTTP status 400, error code `cmek_key_network_blocked`

- `const ErrorCodeCMEKKeyNetworkBlocked ErrorCode = "cmek_key_network_blocked"`

  The key management service's network access controls blocked the request to the workspace's customer-managed encryption key. The key itself may be healthy.

### ErrorCodeCMEKNotApproved

HTTP status 400, error code `cmek_not_approved`

- `const ErrorCodeCMEKNotApproved ErrorCode = "cmek_not_approved"`

  Anthropic has not approved customer-managed encryption keys for the organization, project or user profile this request applies to, or has paused or withdrawn its approval. If you did not expect this, contact Anthropic.

### ErrorCodeHumanReviewExemptionNotApproved

HTTP status 400, error code `human_review_exemption_not_approved`

- `const ErrorCodeHumanReviewExemptionNotApproved ErrorCode = "human_review_exemption_not_approved"`

  Human review is off for this request, and Anthropic has not approved that for the user profile the request names or, if none is named or attached to the workspace, for the organization. Name an approved user profile, use a workspace with human review on, or contact Anthropic support.

### ErrorCodeInferenceGeoRequired

HTTP status 400, error code `inference_geo_required`

- `const ErrorCodeInferenceGeoRequired ErrorCode = "inference_geo_required"`

  The request sets no `inference_geo`, and its workspace has no default inference geo that the request can use. Set `inference_geo` on the request, or set the workspace's default.

### ErrorCodeOrganizationOnHold

HTTP status 400, error code `organization_on_hold`

- `const ErrorCodeOrganizationOnHold ErrorCode = "organization_on_hold"`

  Anthropic has disabled the organization for trust and safety reasons. An organization disabled for any other reason, such as billing, does not get this code. `appeal_url`, when present, is where the organization can appeal.

### ErrorCodeOrganizationTypeNotSupported

HTTP status 400, error code `organization_type_not_supported`

- `const ErrorCodeOrganizationTypeNotSupported ErrorCode = "organization_type_not_supported"`

  The endpoint does not support the organization's type. Each endpoint's description says which organization types it supports.

### ErrorCodeOrganizationURLFetchDisabled

HTTP status 400, error code `organization_url_fetch_disabled`

- `const ErrorCodeOrganizationURLFetchDisabled ErrorCode = "organization_url_fetch_disabled"`

  Anthropic has turned off URL image and document sources, the `web_fetch` tool and `mcp_servers` for the organization, so the request cannot use them.

### ErrorCodeParentOrganizationRequired

HTTP status 400, error code `parent_organization_required`

- `const ErrorCodeParentOrganizationRequired ErrorCode = "parent_organization_required"`

  The endpoint serves only organizations that belong to a parent organization, and this organization belongs to none.

### ErrorCodeRequestBodyEncodingInvalid

HTTP status 400, error code `request_body_encoding_invalid`

- `const ErrorCodeRequestBodyEncodingInvalid ErrorCode = "request_body_encoding_invalid"`

  The request body is not valid for its `Content-Encoding`.

### ErrorCodeRequestBodyEncodingUnsupported

HTTP status 400, error code `request_body_encoding_unsupported`

- `const ErrorCodeRequestBodyEncodingUnsupported ErrorCode = "request_body_encoding_unsupported"`

  The request's `Content-Encoding` is not supported.

### ErrorCodeRequestJSONValuesLimitExceeded

HTTP status 400, error code `request_json_values_limit_exceeded`

- `const ErrorCodeRequestJSONValuesLimitExceeded ErrorCode = "request_json_values_limit_exceeded"`

  The request body holds more JSON values than the limit. Each string, number, boolean, null, array and object counts, at any depth; object keys do not. Send a request with fewer values.

### ErrorCodeStorageNotApproved

HTTP status 400, error code `storage_not_approved`

- `const ErrorCodeStorageNotApproved ErrorCode = "storage_not_approved"`

  Anthropic has not approved keeping data in a customer-owned storage bucket for the organization, project or user profile this request applies to, or has paused or withdrawn its approval. If you did not expect this, contact Anthropic.

### ErrorCodeUnsupportedCharset

HTTP status 400, error code `unsupported_charset`

- `const ErrorCodeUnsupportedCharset ErrorCode = "unsupported_charset"`

  The request's `Content-Type` header names a charset other than UTF-8, ISO-8859-1 or US-ASCII. Send the request with no charset, or with one of these.

### ErrorCodeWorkspaceHumanReviewDisabled

HTTP status 400, error code `workspace_human_review_disabled`

- `const ErrorCodeWorkspaceHumanReviewDisabled ErrorCode = "workspace_human_review_disabled"`

  The request's Workspace has Human Review turned off, and this operation is not available there. Use a Workspace with Human Review on.

### ErrorCodeLinkedOrganizationBillingUnavailable

HTTP status 402, error code `linked_organization_billing_unavailable`

- `const ErrorCodeLinkedOrganizationBillingUnavailable ErrorCode = "linked_organization_billing_unavailable"`

  Anthropic cannot currently bill the organization linked to the request's user profile, for a reason that lies with that organization's own account. The response does not say what the reason is.

### ErrorCodeLinkedOrganizationSpendLimitReached

HTTP status 402, error code `linked_organization_spend_limit_reached`

- `const ErrorCodeLinkedOrganizationSpendLimitReached ErrorCode = "linked_organization_spend_limit_reached"`

  The organization linked to the request's user profile has reached a spend limit that it set, or lacks credit for the request. The response does not say which applies.

### ErrorCodeLinkedBillingRequired

HTTP status 403, error code `linked_billing_required`

- `const ErrorCodeLinkedBillingRequired ErrorCode = "linked_billing_required"`

  The organization can only send requests that are billed to a customer through Linked billing. This request doesn't bill a user profile, or it bills one that's linked to the organization itself. Set `billing_policy.bill_to` to `"user_profile"` and name the customer's user profile in the `anthropic-user-profile-id` header.

### ErrorCodeOrganizationMediaURLsDisabled

HTTP status 403, error code `organization_media_urls_disabled`

- `const ErrorCodeOrganizationMediaURLsDisabled ErrorCode = "organization_media_urls_disabled"`

  An admin of the organization has turned off URL sources in the Console, so the request cannot give an image or document by URL.

### ErrorCodeSandboxEgressRestricted

HTTP status 403, error code `sandbox_egress_restricted`

- `const ErrorCodeSandboxEgressRestricted ErrorCode = "sandbox_egress_restricted"`

  The request came from a Claude sandbox with restricted network access, which is not allowed to make this request. Send it from outside the sandbox, or from a sandbox with unrestricted network access.

### ErrorCodeSkillNameTaken

HTTP status 409, error code `skill_name_taken`

- `const ErrorCodeSkillNameTaken ErrorCode = "skill_name_taken"`

  One of the Plugin's skills has the name of an organization skill that this API does not list. `skill_name` is that name.

### ErrorCodeRequestBodyTooLargeAfterDecoding

HTTP status 413, error code `request_body_too_large_after_decoding`

- `const ErrorCodeRequestBodyTooLargeAfterDecoding ErrorCode = "request_body_too_large_after_decoding"`

  The compressed request body exceeds the request size limit once decoded.

### ErrorCodeContractSpendLimitReached

HTTP status 429, error code `contract_spend_limit_reached`

- `const ErrorCodeContractSpendLimitReached ErrorCode = "contract_spend_limit_reached"`

  The organization has reached the spend limit of its contract.

### ErrorCodeEnforcedSpendLimitReached

HTTP status 429, error code `enforced_spend_limit_reached`

- `const ErrorCodeEnforcedSpendLimitReached ErrorCode = "enforced_spend_limit_reached"`

  The organization has crossed the monthly API usage threshold of its API tier.

### ErrorCodeRampLimitExceeded

HTTP status 429, error code `ramp_limit_exceeded`

- `const ErrorCodeRampLimitExceeded ErrorCode = "ramp_limit_exceeded"`

  The request would exceed a ramp limit, which caps how fast usage can grow. Retry after the time in the `retry-after` header.

### ErrorCodeAuthorizationCheckInconclusive

HTTP status 503, error code `authorization_check_inconclusive`

- `const ErrorCodeAuthorizationCheckInconclusive ErrorCode = "authorization_check_inconclusive"`

  A required authorization check could not be completed for this request, and retrying will not help. Contact Anthropic support.

### ErrorCodeAuthorizationCheckUnavailable

HTTP status 503, error code `authorization_check_unavailable`

- `const ErrorCodeAuthorizationCheckUnavailable ErrorCode = "authorization_check_unavailable"`

  One of the organization's approvals from Anthropic could not be read right now, so nothing was done. Retry, after the `Retry-After` delay if the response gives one.

### ErrorCodeCMEKContextUnavailable

HTTP status 503, error code `cmek_context_unavailable`

- `const ErrorCodeCMEKContextUnavailable ErrorCode = "cmek_context_unavailable"`

  The workspace's encryption settings could not be read, so the request was refused. Retry in a few minutes.

### ErrorCodeCMEKKeyUnreachable

HTTP status 503, error code `cmek_key_unreachable`

- `const ErrorCodeCMEKKeyUnreachable ErrorCode = "cmek_key_unreachable"`

  The workspace's customer-managed encryption key could not be reached. Retry the request; if this continues, check that the key is available in your key management service, or contact Anthropic support.

### ErrorCodeStorageNotReady

HTTP status 503, error code `storage_not_ready`

- `const ErrorCodeStorageNotReady ErrorCode = "storage_not_ready"`

  This workspace's storage isn't ready. Try again in a minute. If it still isn't ready after 10 minutes, check its status under Storage destinations in the Claude Console, then contact your Anthropic account team.
