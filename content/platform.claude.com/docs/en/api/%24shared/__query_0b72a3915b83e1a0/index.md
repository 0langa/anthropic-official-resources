---
title: Shared
url: https://platform.claude.com/docs/en/api/java/$shared
---

# Shared

## Domain types

### Access Transparency Not Approved Error Details

- `class AccessTransparencyNotApprovedErrorDetails`

  - `JsonValue errorCode = "access_transparency_not_approved"`

### Access Transparency Required Error Details

- `class AccessTransparencyRequiredErrorDetails`

  - `JsonValue errorCode = "access_transparency_required"`

### API Error Object

- `class ApiErrorObject`

  - `JsonValue type = "api_error"`

    The broad category of the error.

  - `String message`

    A human-readable explanation of the error. Its wording can change, so don't match on it.

### Authentication Error Object

- `class AuthenticationError`

  - `JsonValue type = "authentication_error"`

    The broad category of the error.

  - `String message`

    A human-readable explanation of the error. Its wording can change, so don't match on it.

### Authorization Check Inconclusive Error Details

- `class AuthorizationCheckInconclusiveErrorDetails`

  - `JsonValue errorCode = "authorization_check_inconclusive"`

### Authorization Check Unavailable Error Details

- `class AuthorizationCheckUnavailableErrorDetails`

  - `JsonValue errorCode = "authorization_check_unavailable"`

### Billing Error Object

- `class BillingError`

  - `JsonValue type = "billing_error"`

    The broad category of the error.

  - `String message`

    A human-readable explanation of the error. Its wording can change, so don't match on it.

### Claude Code Key Creator Not Member Error Details

- `class ClaudeCodeKeyCreatorNotMemberErrorDetails`

  - `JsonValue errorCode = "claude_code_key_creator_not_member"`

### Claude Code Version Too Old Error Details

- `class ClaudeCodeVersionTooOldErrorDetails`

  - `JsonValue errorCode = "claude_code_version_too_old"`

### CMEK Context Unavailable Error Details

- `class CmekContextUnavailableErrorDetails`

  - `JsonValue errorCode = "cmek_context_unavailable"`

### CMEK Key Disabled Error Details

- `class CmekKeyDisabledErrorDetails`

  - `JsonValue errorCode = "cmek_key_disabled"`

### CMEK Key Network Blocked Error Details

- `class CmekKeyNetworkBlockedErrorDetails`

  - `JsonValue errorCode = "cmek_key_network_blocked"`

### CMEK Key Unreachable Error Details

- `class CmekKeyUnreachableErrorDetails`

  - `JsonValue errorCode = "cmek_key_unreachable"`

### CMEK Not Approved Error Details

- `class CmekNotApprovedErrorDetails`

  - `JsonValue errorCode = "cmek_not_approved"`

### Contract Spend Limit Reached Error Details

- `class ContractSpendLimitReachedErrorDetails`

  - `JsonValue errorCode = "contract_spend_limit_reached"`

### Enforced Spend Limit Reached Error Details

- `class EnforcedSpendLimitReachedErrorDetails`

  - `JsonValue errorCode = "enforced_spend_limit_reached"`

### Error Details

- `class ErrorDetails: union`

  - `class AccessTransparencyNotApprovedErrorDetails`

    Access Transparency applies to this request, and Anthropic has not approved Access Transparency for the request's user profile or, if there is none, for the organization. Use an approved user profile, use a workspace without Access Transparency if your organization has one, or contact Anthropic support.

    - `JsonValue errorCode = "access_transparency_not_approved"`

  - `class AvailableToolsLimitExceededErrorDetails`

    The tools available after a message exceed a limit on their number or their size.

    - `JsonValue errorCode = "available_tools_limit_exceeded"`

  - `class ClaudeCodeKeyCreatorNotMemberErrorDetails`

    The API key belongs to the Claude Code workspace, and the user who created it is no longer a member of the organization or of that workspace.

    - `JsonValue errorCode = "claude_code_key_creator_not_member"`

  - `class ClaudeCodeVersionTooOldErrorDetails`

    The request comes from a Claude Code version older than the minimum that the requested model or the organization requires. Update Claude Code, then retry.

    - `JsonValue errorCode = "claude_code_version_too_old"`

  - `class CmekKeyDisabledErrorDetails`

    The workspace's customer-managed encryption key is disabled or revoked. Re-enable the key, then retry.

    - `JsonValue errorCode = "cmek_key_disabled"`

  - `class CmekKeyNetworkBlockedErrorDetails`

    The key management service's network access controls blocked the request to the workspace's customer-managed encryption key. The key itself may be healthy.

    - `JsonValue errorCode = "cmek_key_network_blocked"`

  - `class CmekNotApprovedErrorDetails`

    Anthropic has not approved customer-managed encryption keys for the organization, project or user profile this request applies to, or has paused or withdrawn its approval. If you did not expect this, contact Anthropic.

    - `JsonValue errorCode = "cmek_not_approved"`

  - `class CompactionBlockAmbiguousErrorDetails`

    `messages` holds more than one `compaction` block with content. Send only the block the conversation returned last.

    - `JsonValue errorCode = "compaction_block_ambiguous"`

  - `class CompactionBlockMisplacedErrorDetails`

    The `compaction` block is not the first block of the conversation, or is in a `system` message.

    - `JsonValue errorCode = "compaction_block_misplaced"`

  - `class CompactionContentMismatchErrorDetails`

    The `compaction` block's `content` differs from the text its `signature` recorded.

    - `JsonValue errorCode = "compaction_content_mismatch"`

  - `class CompactionIncompleteTurnErrorDetails`

    The compaction request ends on an `assistant` turn that is not finished.

    - `JsonValue errorCode = "compaction_incomplete_turn"`

  - `class CompactionNothingToSummarizeErrorDetails`

    `messages` holds no `user` or `assistant` content to summarize or adopt.

    - `JsonValue errorCode = "compaction_nothing_to_summarize"`

  - `class CompactionSignatureInvalidErrorDetails`

    The `compaction` block's `signature` does not verify.

    - `JsonValue errorCode = "compaction_signature_invalid"`

  - `class CompactionTooManyToolReferencesErrorDetails`

    The conversation references more distinct tools than a `compaction` block can record.

    - `JsonValue errorCode = "compaction_too_many_tool_references"`

  - `class CompactionToolChangesMismatchErrorDetails`

    The `compaction` block's `tool_changes` differs from what was returned with the block.

    - `JsonValue errorCode = "compaction_tool_changes_mismatch"`

  - `class HumanReviewExemptionNotApprovedErrorDetails`

    Human review is off for this request, and Anthropic has not approved that for the user profile the request names or, if none is named or attached to the workspace, for the organization. Name an approved user profile, use a workspace with human review on, or contact Anthropic support.

    - `JsonValue errorCode = "human_review_exemption_not_approved"`

  - `class ImageDimensionsTooLargeErrorDetails`

    The longest side of one or more images in the request exceeds the image size limit. Scale each image in `paths` so that neither side exceeds `max_side_length_pixels`, or remove it, then retry.

    - `JsonValue errorCode = "image_dimensions_too_large"`

    - `long maxSideLengthPixels`

      The limit the images exceeded: the largest width or height, in pixels, that an image on this request may have.

    - `List<String> paths`

      The position of every image over the limit, in the order you sent them, nested blocks included, such as `messages.0.content.1`, or `messages.0.content.1.content.0` for an image in a `tool_result` block.

  - `class InferenceGeoRequiredErrorDetails`

    The request sets no `inference_geo`, and its workspace has no default inference geo that the request can use. Set `inference_geo` on the request, or set the workspace's default.

    - `JsonValue errorCode = "inference_geo_required"`

  - `class MediaDownloadFailedErrorDetails`

    One or more images or documents in the request could not be downloaded from their URLs, and trying again is not expected to help. Fix the URL of each block in `paths`, send its content another way, or remove it, then retry.

    - `JsonValue errorCode = "media_download_failed"`

    - `List<String> paths`

      The position of every image or document block you sent that failed with this code, in the order you sent them, nested blocks included, such as `messages.0.content.1`, or `messages.0.content.1.content.0` for a block in a `tool_result` block.

  - `class MediaProcessingFailedErrorDetails`

    The content of one or more images or documents in the request is corrupt, is not the kind of file that the block takes, or cannot be rendered. Replace or remove each block in `paths`, then retry. Token counting stops at the first PDF that fails, and then lists only that block.

    - `JsonValue errorCode = "media_processing_failed"`

    - `List<String> paths`

      The position of every image or document block you sent that failed with this code, in the order you sent them, nested blocks included, such as `messages.0.content.1`, or `messages.0.content.1.content.0` for a block in a `tool_result` block.

  - `class OrganizationOnHoldErrorDetails`

    Anthropic has disabled the organization for trust and safety reasons. An organization disabled for any other reason, such as billing, does not get this code. `appeal_url`, when present, is where the organization can appeal.

    - `JsonValue errorCode = "organization_on_hold"`

    - `Optional<String> appealUrl`

  - `class OrganizationUrlFetchDisabledErrorDetails`

    Anthropic has turned off URL image and document sources, the `web_fetch` tool and `mcp_servers` for the organization, so the request cannot use them.

    - `JsonValue errorCode = "organization_url_fetch_disabled"`

  - `class RequestBodyEncodingInvalidErrorDetails`

    The request body is not valid for its `Content-Encoding`.

    - `JsonValue errorCode = "request_body_encoding_invalid"`

  - `class RequestBodyEncodingUnsupportedErrorDetails`

    The request's `Content-Encoding` is not supported.

    - `JsonValue errorCode = "request_body_encoding_unsupported"`

  - `class RequestJsonValuesLimitExceededErrorDetails`

    The request body holds more JSON values than the limit. Each string, number, boolean, null, array and object counts, at any depth; object keys do not. Send a request with fewer values.

    - `JsonValue errorCode = "request_json_values_limit_exceeded"`

  - `class StorageNotApprovedErrorDetails`

    Anthropic has not approved keeping data in a customer-owned storage bucket for the organization, project or user profile this request applies to, or has paused or withdrawn its approval. If you did not expect this, contact Anthropic.

    - `JsonValue errorCode = "storage_not_approved"`

  - `class ThreadAlreadyContinuedErrorDetails`

    The response that `previous_message_id` names has already been continued, and each response can be continued only once. Continue from the Thread's most recent response `id`.

    - `JsonValue errorCode = "thread_already_continued"`

  - `class ThreadContinueInFlightErrorDetails`

    Another request is still continuing from the same `previous_message_id`. Wait for it to complete and continue from its response `id`, or replay the full conversation with `thread: {"type": "create"}`.

    - `JsonValue errorCode = "thread_continue_in_flight"`

  - `class ThreadFingerprintMismatchErrorDetails`

    A field that must stay the same across a Thread's turns differs from the value stored with the Thread; the message names each such field. Send the stored values, or replay the full conversation with `thread: {"type": "create"}` to change them.

    - `JsonValue errorCode = "thread_fingerprint_mismatch"`

  - `class ThreadUnsupportedRequestErrorDetails`

    The request combines `thread` with a request field or an organization setting that Threads do not support; `unsupported`, when present, names it. Send the full conversation without `thread`, or change that field.

    - `JsonValue errorCode = "thread_unsupported_request"`

    - `Optional<List<ThreadUnsupportedFeatureName>> unsupported`

      Each entry names a request field or an organization setting that Threads do not support. On a value you do not recognize, send the full conversation without `thread`.

      - `CACHE_CONTROL("cache_control")`

      - `CONTEXT_MANAGEMENT("context_management")`

      - `FALLBACKS("fallbacks")`

      - `HIPAA("hipaa")`

      - `INFERENCE_HOOKS("inference_hooks")`

      - `THINKING("thinking")`

  - `class ToolNameConflictErrorDetails`

    A tool made available in `messages` takes a name that an available tool of another kind, or of another MCP server, already holds.

    - `JsonValue errorCode = "tool_name_conflict"`

  - `class ToolReferenceUnresolvedErrorDetails`

    A tool change or MCP tool listing references a tool or MCP server that is not defined at that position in the conversation.

    - `JsonValue errorCode = "tool_reference_unresolved"`

  - `class UserProfileRequiredErrorDetails`

    The request sets `billing_policy.bill_to` to `"user_profile"` but names no user profile. Name the profile to bill in the `anthropic-user-profile-id` header.

    - `JsonValue errorCode = "user_profile_required"`

  - `class LinkedOrganizationBillingUnavailableErrorDetails`

    Anthropic cannot currently bill the organization linked to the request's user profile, for a reason that lies with that organization's own account. The response does not say what the reason is.

    - `JsonValue errorCode = "linked_organization_billing_unavailable"`

  - `class LinkedOrganizationSpendLimitReachedErrorDetails`

    The organization linked to the request's user profile has reached a spend limit that it set, or lacks credit for the request. The response does not say which applies.

    - `JsonValue errorCode = "linked_organization_spend_limit_reached"`

  - `class LinkedBillingRequiredErrorDetails`

    The organization can only send requests that are billed to a customer through Linked billing. This request doesn't bill a user profile, or it bills one that's linked to the organization itself. Set `billing_policy.bill_to` to `"user_profile"` and name the customer's user profile in the `anthropic-user-profile-id` header.

    - `JsonValue errorCode = "linked_billing_required"`

  - `class OrganizationMediaUrlsDisabledErrorDetails`

    An admin of the organization has turned off URL sources in the Console, so the request cannot give an image or document by URL.

    - `JsonValue errorCode = "organization_media_urls_disabled"`

  - `class UserProfileBillingNotAuthorizedErrorDetails`

    The customer that the request's user profile represents has not authorized the caller to bill them, or the authorization that the request's credential uses has ended. The response does not say which applies.

    - `JsonValue errorCode = "user_profile_billing_not_authorized"`

  - `class UserProfileNotBillableErrorDetails`

    The request's user profile cannot be billed. The response gives no more specific error code and does not say what the reason is.

    - `JsonValue errorCode = "user_profile_not_billable"`

  - `class ThreadNotFoundErrorDetails`

    No usable Thread state was found for `previous_message_id`. Replay the full conversation with `thread: {"type": "create"}` to start a new Thread.

    - `JsonValue errorCode = "thread_not_found"`

  - `class SkillReadBlockedUndecryptableErrorDetails`

    A custom skill the request names is stored under an encryption key state the workspace cannot currently decrypt.

    - `JsonValue errorCode = "skill_read_blocked_undecryptable"`

  - `class RequestBodyTooLargeAfterDecodingErrorDetails`

    The compressed request body exceeds the request size limit once decoded.

    - `JsonValue errorCode = "request_body_too_large_after_decoding"`

  - `class ContractSpendLimitReachedErrorDetails`

    The organization has reached the spend limit of its contract.

    - `JsonValue errorCode = "contract_spend_limit_reached"`

  - `class EnforcedSpendLimitReachedErrorDetails`

    The organization has crossed the monthly API usage threshold of its API tier.

    - `JsonValue errorCode = "enforced_spend_limit_reached"`

  - `class RampLimitExceededErrorDetails`

    The request would exceed a ramp limit, which caps how fast usage can grow. Retry after the time in the `retry-after` header.

    - `JsonValue errorCode = "ramp_limit_exceeded"`

  - `class SchemaCompilationRateLimitExceededErrorDetails`

    The request's JSON schemas can't be compiled now, usually because the organization reached its schema compilation limit. Retry after the time in the `retry-after` header.

    - `JsonValue errorCode = "schema_compilation_rate_limit_exceeded"`

  - `class AuthorizationCheckInconclusiveErrorDetails`

    A required authorization check could not be completed for this request, and retrying will not help. Contact Anthropic support.

    - `JsonValue errorCode = "authorization_check_inconclusive"`

  - `class AuthorizationCheckUnavailableErrorDetails`

    One of the organization's approvals from Anthropic could not be read right now, so nothing was done. Retry, after the `Retry-After` delay if the response gives one.

    - `JsonValue errorCode = "authorization_check_unavailable"`

  - `class CmekKeyUnreachableErrorDetails`

    The workspace's customer-managed encryption key could not be reached. Retry the request; if this continues, check that the key is available in your key management service, or contact Anthropic support.

    - `JsonValue errorCode = "cmek_key_unreachable"`

  - `class StorageNotReadyErrorDetails`

    This workspace's storage isn't ready. Try again in a minute. If it still isn't ready after 10 minutes, check its status under Storage destinations in the Claude Console, then contact your Anthropic account team.

    - `JsonValue errorCode = "storage_not_ready"`

  - `class CompactionUnavailableErrorDetails`

    The compaction could not be completed for a transient server reason. Retry the request.

    - `JsonValue errorCode = "compaction_unavailable"`

  - `class DocumentTextLimitExceededErrorDetails`

    The request's PDFs hold too much text, or its cited documents and web search results could be split into too many sentences. Send less text.

    - `JsonValue errorCode = "document_text_limit_exceeded"`

  - `class WorkspaceHumanReviewDisabledErrorDetails`

    The request's Workspace has Human Review turned off, and this operation is not available there. Use a Workspace with Human Review on.

    - `JsonValue errorCode = "workspace_human_review_disabled"`

  - `class StorageQuotaExceededErrorDetails`

    The organization's file storage quota is exhausted. Delete files to free up space, then retry the upload.

    - `JsonValue errorCode = "storage_quota_exceeded"`

  - `class FileNotDownloadableErrorDetails`

    The file has `downloadable: false`. Only files generated by a tool, such as the code execution tool, can be downloaded.

    - `JsonValue errorCode = "file_not_downloadable"`

  - `class FileExpiredErrorDetails`

    The file's `expires_at` has passed, so its content is no longer available.

    - `JsonValue errorCode = "file_expired"`

  - `class CmekContextUnavailableErrorDetails`

    The workspace's encryption settings could not be read, so the request was refused. Retry in a few minutes.

    - `JsonValue errorCode = "cmek_context_unavailable"`

  - `class OrgApiKeyLimitExceededErrorDetails`

    The organization has reached its limit of active API keys.

    - `JsonValue errorCode = "org_api_key_limit_exceeded"`

  - `class WorkspaceApiKeyLimitExceededErrorDetails`

    The workspace has reached its limit of active API keys.

    - `JsonValue errorCode = "workspace_api_key_limit_exceeded"`

  - `class ApiKeyRequesterUnconfirmedErrorDetails`

    The API could not confirm that this request came from your organization, so it refused a change to an API key. If you were updating an API key, the key did not change. If you were archiving a service account, it is archived, but some of its API keys are not. If you were removing a user, they are still a member, but they may be signed out and some of their API keys may be turned off. It is safe to send the same request again. If the error continues, contact Anthropic support and give them the `request_id` from this response.

    - `JsonValue errorCode = "api_key_requester_unconfirmed"`

  - `class SandboxEgressRestrictedErrorDetails`

    The request came from a Claude sandbox with restricted network access, which is not allowed to make this request. Send it from outside the sandbox, or from a sandbox with unrestricted network access.

    - `JsonValue errorCode = "sandbox_egress_restricted"`

  - `class UserProfileNotFoundErrorDetails`

    The request depends on a user profile that does not exist in the organization or is no longer active. The request either names this user profile by ID, or names a resource, such as an External Key, that is bound to it.

    - `JsonValue errorCode = "user_profile_not_found"`

  - `class ExternalKeyInWorkspacePolicyErrorDetails`

    The External Key can't be deleted or reconfigured while the organization's Workspace Policy lists it as an allowed key.

    - `JsonValue errorCode = "external_key_in_workspace_policy"`

  - `class AlreadyMemberErrorDetails`

    The email address already belongs to a user in the organization. The message names the user.

    - `JsonValue errorCode = "already_member"`

  - `class CannotInviteEmailsWithUnverifiedDomainsErrorDetails`

    The email address's domain is not one of the verified domains of the organization's parent organization.

    - `JsonValue errorCode = "cannot_invite_emails_with_unverified_domains"`

  - `class EmailDomainNotAllowedErrorDetails`

    The organization restricts invites to an allowed list of email domains, and the list is empty or does not include the email address's domain.

    - `JsonValue errorCode = "email_domain_not_allowed"`

  - `class InviteAlreadyExistsErrorDetails`

    A pending invite already exists for the email address. The message names the invite.

    - `JsonValue errorCode = "invite_already_exists"`

  - `class OrgMemberLimitExceededErrorDetails`

    The organization has reached the member limit that Anthropic set for it. Pending invites count toward the limit.

    - `JsonValue errorCode = "org_member_limit_exceeded"`

  - `class RbacGroupGrantsOwnerAccessErrorDetails`

    A role attached to an RBAC Group in the request grants owner access, so this API does not add members to that group (directly or through an invite), remove its members, or delete it. Make the change in the organization's admin settings in Claude.

    - `JsonValue errorCode = "rbac_group_grants_owner_access"`

  - `class RbacGroupOwnerAccessUnconfirmedErrorDetails`

    The API could not finish checking whether an RBAC Group in the request grants owner access, so it made no change. Retrying the same request will not help. Make the change in the organization's admin settings in Claude.

    - `JsonValue errorCode = "rbac_group_owner_access_unconfirmed"`

  - `class CannotRemoveLastMemberErrorDetails`

    The user is the organization's only member. Add another member before removing this one.

    - `JsonValue errorCode = "cannot_remove_last_member"`

  - `class ConcurrentMembershipChangeErrorDetails`

    Another change to the organization's members is in progress. Retry the request once it completes.

    - `JsonValue errorCode = "concurrent_membership_change"`

  - `class AccessTransparencyRequiredErrorDetails`

    The request needs Access Transparency, which is off, and can't turn it on. The error's `message` says what to do next.

    - `JsonValue errorCode = "access_transparency_required"`

  - `class ExternalKeyValidationFailedErrorDetails`

    The External Key failed Anthropic's validation, so the request was refused. The message gives the reason, if there is one.

    - `JsonValue errorCode = "external_key_validation_failed"`

  - `class ExternalKeyValidationTimedOutErrorDetails`

    Anthropic's validation of the External Key did not finish in time, so the request was refused. Wait a moment, then send the request again.

    - `JsonValue errorCode = "external_key_validation_timed_out"`

  - `class KeyProfileMismatchErrorDetails`

    After this request, the External Key and the Workspace would not have the same user profile. A key and its Workspace must have the same user profile, or both have none.

    - `JsonValue errorCode = "key_profile_mismatch"`

  - `class WorkspacePolicyViolationErrorDetails`

    The request breaks the organization's Workspace Policy. The message says which rule it broke; an organization admin can see and change the policy in the Console.

    - `JsonValue errorCode = "workspace_policy_violation"`

    - `WorkspacePolicyField field`

      The request field the broken rule applies to. Other values may be returned.

  - `class ExternalKeyChangedErrorDetails`

    The external key changed while the request was validating it. Send the request again.

    - `JsonValue errorCode = "external_key_changed"`

  - `class WorkspaceCreatedIncompleteErrorDetails`

    The Workspace was created, but some of what the request asked for did not take effect, or may not have. Don't send the create again. The error's `message` says what to do with the Workspace at `workspace_id`.

    - `JsonValue errorCode = "workspace_created_incomplete"`

    - `String workspaceId`

      ID of the Workspace the request created.

  - `class BaaConfirmationRequiredErrorDetails`

    The organization has a Business Associate Agreement (BAA), which does not cover Enterprise Frontier Safeguards, so the request changed nothing. Make the change in the Claude Console and confirm that no protected health information (PHI) will be sent to the Workspace.

    - `JsonValue errorCode = "baa_confirmation_required"`

  - `class StorageProfileMismatchErrorDetails`

    The Workspace's storage and its user profile don't match: the Workspace and its storage must have the same user profile, or both have none.

    - `JsonValue errorCode = "storage_profile_mismatch"`

    - `String field`

      The storage setting that doesn't match the Workspace's user profile.

  - `class UserProfileClearedErrorDetails`

    An earlier delete of a user profile removed it from the Workspace, and a user profile can't be attached to that Workspace again. Create a new Workspace for the user profile.

    - `JsonValue errorCode = "user_profile_cleared"`

  - `class ChangeOutcomeUnknownErrorDetails`

    Some of the request's changes may have been saved and others not. Send the same request again to finish it; changes already saved aren't repeated.

    - `JsonValue errorCode = "change_outcome_unknown"`

  - `class StorageAttachedDuringArchiveErrorDetails`

    The Workspace was archived, but External Storage was attached to it during the archive and is still attached. To detach it, archive the Workspace again as a caller with the `data-controls:external-storage:attach` permission.

    - `JsonValue errorCode = "storage_attached_during_archive"`

  - `class WorkspaceMemberLimitExceededErrorDetails`

    The workspace has reached the member limit that Anthropic set for it.

    - `JsonValue errorCode = "workspace_member_limit_exceeded"`

  - `class ComplianceApiInUseErrorDetails`

    The Compliance API can't be disabled because the organization has a feature that requires it. The error message says which feature. For help, contact Anthropic support.

    - `JsonValue errorCode = "compliance_api_in_use"`

  - `class OrganizationTypeNotSupportedErrorDetails`

    The endpoint does not support the organization's type. Each endpoint's description says which organization types it supports.

    - `JsonValue errorCode = "organization_type_not_supported"`

  - `class ParentOrganizationRequiredErrorDetails`

    The endpoint serves only organizations that belong to a parent organization, and this organization belongs to none.

    - `JsonValue errorCode = "parent_organization_required"`

  - `class RbacRoleNotFoundErrorDetails`

    No RBAC Role with this ID was found.

    - `JsonValue errorCode = "rbac_role_not_found"`

  - `class UnsupportedCharsetErrorDetails`

    The request's `Content-Type` header names a charset other than UTF-8, ISO-8859-1 or US-ASCII. Send the request with no charset, or with one of these.

    - `JsonValue errorCode = "unsupported_charset"`

  - `class PluginNameTakenErrorDetails`

    The marketplace already holds this name. `plugin_id` is the Plugin that holds it, and can be absent.

    - `JsonValue errorCode = "plugin_name_taken"`

    - `Optional<String> pluginId`

  - `class SkillNameTakenErrorDetails`

    One of the Plugin's skills has the name of an organization skill that this API does not list. `skill_name` is that name.

    - `JsonValue errorCode = "skill_name_taken"`

    - `String skillName`

  - `class RegistrationPendingErrorDetails`

    The Plugin version was stored but is not yet usable in claude.ai. `plugin_id` and `plugin_version_id` identify what was stored.

    - `JsonValue errorCode = "registration_pending"`

    - `String pluginId`

    - `String pluginVersionId`

  - `class ScanFailedErrorDetails`

    The version in `plugin_version_id` did not pass its content scan, so it cannot be served.

    - `JsonValue errorCode = "scan_failed"`

    - `String pluginVersionId`

  - `class ScanPendingErrorDetails`

    The content scan of the version in `plugin_version_id` is still running. Retry once the scan finishes.

    - `JsonValue errorCode = "scan_pending"`

    - `String pluginVersionId`

  - `class BetaMcpServerNameInvalidErrorDetails`

    The model does not accept the name of an MCP server that the request names, in `mcp_servers` or in an `mcp_tool_use` block. Rename the server everywhere the request names it, then retry.

    - `JsonValue errorCode = "mcp_server_name_invalid"`

  - `class BetaResumptionRequestChangedErrorDetails`

    The request differs from the paused request in a field that it must keep, or the blocks you appended are not the complete blocks returned before the pause. The message names the first field that differs. Send the same value, or the complete blocks.

    - `JsonValue errorCode = "resumption_request_changed"`

  - `class BetaResumptionTokenInvalidErrorDetails`

    `resumption.token` is malformed or was not issued by Anthropic. Send the token from the paused response, unchanged.

    - `JsonValue errorCode = "resumption_token_invalid"`

  - `class BetaResumptionTokenRequiredErrorDetails`

    With `resumption` enabled, only a token can continue this response. Send the token from the paused response. If it has no token, start a new turn or disable `resumption`.

    - `JsonValue errorCode = "resumption_token_required"`

  - `class BetaResumptionTokenUnusableErrorDetails`

    The request could not continue from `resumption.token`. To start a new turn, remove the token and the blocks you appended, or on a Thread, create a new Thread.

    - `JsonValue errorCode = "resumption_token_unusable"`

  - `class BetaOrganizationMcpServersDisabledErrorDetails`

    An admin of the organization has turned off MCP servers in the Console, so the request cannot use `mcp_servers`.

    - `JsonValue errorCode = "organization_mcp_servers_disabled"`

  - `class BetaResumptionTokenCheckUnavailableErrorDetails`

    The server cannot check `resumption.token`, for a temporary reason. The token stays usable. Send the same request again.

    - `JsonValue errorCode = "resumption_token_check_unavailable"`

  - `class BetaEnvironmentCreateDisabledErrorDetails`

    Anthropic has turned off creating environments for this organization. Existing environments still work.

    - `JsonValue errorCode = "environment_create_disabled"`

  - `class BetaEnvironmentArchivedErrorDetails`

    The environment is archived, so it cannot be updated.

    - `JsonValue errorCode = "environment_archived"`

  - `class BetaInvalidConfigTypeChangeErrorDetails`

    `config.type` differs from the environment's stored type, which cannot change after creation.

    - `JsonValue errorCode = "invalid_config_type_change"`

  - `class BetaEnvironmentUpdateDisabledErrorDetails`

    Anthropic has turned off updating environments for this organization. Existing environments still work as they are.

    - `JsonValue errorCode = "environment_update_disabled"`

  - `class BetaHeartbeatPreconditionFailedErrorDetails`

    `expected_last_heartbeat` does not match the stored heartbeat, so another worker may hold the lease.

    - `BetaWorkLeaseState currentState`

      The lease as the server holds it.

      - `Optional<String> lastHeartbeat`

        RFC 3339 timestamp of the stored heartbeat, or null if there has been none

      - `boolean leaseExtended`

        Always false: a refused heartbeat does not extend the lease

      - `State state`

        Current state of the work item

        - `QUEUED("queued")`

        - `STARTING("starting")`

        - `ACTIVE("active")`

        - `STOPPING("stopping")`

        - `STOPPED("stopped")`

      - `long ttlSeconds`

        TTL of the lease

    - `JsonValue errorCode = "heartbeat_precondition_failed"`

  - `class BetaInvalidMetadataErrorDetails`

    `metadata` has too many keys, a key or value that is too long, or a reserved key. The message names each problem.

    - `JsonValue errorCode = "invalid_metadata"`

  - `class BetaEligibilityListNotFoundErrorDetails`

    No version of an eligibility list that the organization can read has this ID.

    - `JsonValue errorCode = "eligibility_list_not_found"`

  - `class BetaEligibilityListFileRetiredErrorDetails`

    The version's file has been retired. List the versions again and download the newest.

    - `JsonValue errorCode = "eligibility_list_file_retired"`

  - `class BetaGrantRequiredErrorDetails`

    Anthropic has not approved External Storage for the organization, for the Workspace or, for storage bound to a user profile, for that user profile. Contact your Anthropic account team.

    - `JsonValue errorCode = "grant_required"`

  - `class BetaOrganizationNotEligibleErrorDetails`

    The feature isn't offered to this organization. The error's `message` names the kind of organization or, when it names none, says to contact your Anthropic account team.

    - `JsonValue errorCode = "organization_not_eligible"`

  - `class BetaProviderNotAllowedErrorDetails`

    The request can't use External Storage on this cloud provider. The error's message says why.

    - `JsonValue errorCode = "provider_not_allowed"`

  - `class BetaUnsupportedRegionErrorDetails`

    `provider_config.region` is not a region where External Storage is available.

    - `JsonValue errorCode = "unsupported_region"`

  - `class BetaStorageAlreadyRegisteredErrorDetails`

    The organization already has External Storage for this bucket that it has not deleted. List the organization's External Storage to find it.

    - `JsonValue errorCode = "storage_already_registered"`

  - `class BetaInvalidStorageArnErrorDetails`

    On Claude Platform on AWS, the External Storage ID in the request is neither a bucket ARN nor an `estrg_` ID, or is the `estrg_` ID of AWS storage. Name AWS storage by its bucket ARN, `arn:<partition>:s3:::<bucket_name>`, which responses return as its `id`.

    - `JsonValue errorCode = "invalid_storage_arn"`

  - `class BetaExternalStorageInUseErrorDetails`

    The External Storage is `active` or `draining`, so this delete didn't erase it. The message says what to do next. On `draining` storage this delete may have started a removal that can't be undone: get the storage and read `status.removal_started`.

    - `JsonValue errorCode = "external_storage_in_use"`

  - `class BetaExternalStorageInWorkspacePolicyErrorDetails`

    The External Storage can't be deleted while an Enterprise Frontier Safeguards workspace policy lists it as allowed storage.

    - `JsonValue errorCode = "external_storage_in_workspace_policy"`

  - `class BetaStorageVerificationFailedErrorDetails`

    The External Storage failed verification, so the request changed nothing. `failed_checks` lists what to fix.

    - `JsonValue errorCode = "storage_verification_failed"`

    - `List<BetaExternalStorageFailedCheck> failedChecks`

      One entry for each check that failed.

      - `Check check`

        Name of the check that failed, such as `versioning`, for code to branch on. New names may be added; `other` is a check this API does not name. The value is a name with no data of its own.

        - `ALREADY_REGISTERED("already_registered")`

        - `ASSUME_ROLE("assume_role")`

        - `BUCKET_EMPTY("bucket_empty")`

        - `BUCKET_NOT_CONFIRMED("bucket_not_confirmed")`

        - `BUCKET_POLICY("bucket_policy")`

        - `BUCKET_SETTINGS("bucket_settings")`

        - `DEFAULT_ENCRYPTION("default_encryption")`

        - `DELETION_POLICY("deletion_policy")`

        - `ENCRYPTION("encryption")`

        - `GRANT_MISMATCH("grant_mismatch")`

        - `KEY_USABLE("key_usable")`

        - `KMS_KEY_REFUSED("kms_key_refused")`

        - `LIFECYCLE_NO_ARCHIVE("lifecycle_no_archive")`

        - `LIFECYCLE_RULES("lifecycle_rules")`

        - `LIFECYCLE_TEMPLATE("lifecycle_template")`

        - `LOCATION_MISMATCH("location_mismatch")`

        - `OBJECT_LOCK("object_lock")`

        - `OTHER("other")`

        - `OWNERSHIP_ENFORCED("ownership_enforced")`

        - `PROBE_FAILED("probe_failed")`

        - `PROBE_OBJECT("probe_object")`

        - `PROBE_STORAGE_CLASS("probe_storage_class")`

        - `PUBLIC_ACCESS_BLOCK("public_access_block")`

        - `REGION("region")`

        - `REPLICATION("replication")`

        - `REQUEST_METRICS("request_metrics")`

        - `REQUEST_PAYMENT("request_payment")`

        - `TRANSCRIPTS_SUPPORT("transcripts_support")`

        - `TRUST_INGEST_ROLE("trust_ingest_role")`

        - `TRUST_MAINTENANCE_ROLE("trust_maintenance_role")`

        - `TRUST_MEDIA_ERASURE_ROLE("trust_media_erasure_role")`

        - `TRUST_READ_ROLE("trust_read_role")`

        - `TRUST_TRANSCRIPTS_ROLE("trust_transcripts_role")`

        - `TRUST_TRANSCRIPTS_VERIFY_ROLE("trust_transcripts_verify_role")`

        - `TRUST_VERIFY_ROLE("trust_verify_role")`

        - `VERSIONING("versioning")`

      - `String message`

        What failed and how to fix it, in plain words.

      - `Optional<Role> role`

        The part of your access grant that the check is about, such as `ingest`: on AWS, one of the IAM roles your setup created; on Google Cloud, the grant to one of Anthropic's service accounts. `null` when the check is not about one. New names may be added. The value is a name with no data of its own.

        - `INGEST("ingest")`

        - `MAINTENANCE("maintenance")`

        - `MEDIA_ERASURE("media_erasure")`

        - `READ("read")`

        - `TRANSCRIPTS("transcripts")`

        - `TRANSCRIPTS_VERIFY("transcripts_verify")`

        - `VERIFY("verify")`

    - `Optional<String> field`

      The request field at fault. Sent when the refused request is a Workspace's create or update.

  - `class BetaExternalKeyNotFoundErrorDetails`

    The organization has no active External Key with this ID. The message names the field.

    - `JsonValue errorCode = "external_key_not_found"`

  - `class BetaExternalKeyProviderMismatchErrorDetails`

    The External Key is held by a key management service that this endpoint does not take. The message names the field and the service it takes.

    - `JsonValue errorCode = "external_key_provider_mismatch"`

  - `class BetaGcpProjectNotVerifiedErrorDetails`

    The organization has not proved that it owns the Google Cloud project that holds the key or bucket. The message names the field.

    - `JsonValue errorCode = "gcp_project_not_verified"`

  - `class BetaRegionNotSupportedErrorDetails`

    The request names a region code that the control does not take from this organization. The message names the field.

    - `JsonValue errorCode = "region_not_supported"`

  - `class BetaGcpProjectControlledByAnotherOrganizationErrorDetails`

    Another organization has data controls turned on for this Google Cloud project, or turned them off recently. The message says how long to wait.

    - `JsonValue errorCode = "gcp_project_controlled_by_another_organization"`

  - `class BetaStorageInUseErrorDetails`

    The bucket is already in use, or was in use recently. Name a different bucket.

    - `JsonValue errorCode = "storage_in_use"`

  - `class BetaCannotSignOutPrimaryOwnerErrorDetails`

    The member is the organization's primary owner, whom no API key or token can sign out.

    - `JsonValue errorCode = "cannot_sign_out_primary_owner"`

  - `class BetaCannotSignOutSelfErrorDetails`

    The member is the user the API key or token belongs to.

    - `JsonValue errorCode = "cannot_sign_out_self"`

  - `class BetaOrganizationNotEnrolledInBetaErrorDetails`

    The beta that the endpoint requires is not enabled for the organization. The message names the beta value.

    - `JsonValue errorCode = "organization_not_enrolled_in_beta"`

  - `class BetaCannotSignOutManagedMemberErrorDetails`

    The member has the `managed` role, and this API key or token cannot sign them out. The error message says which keys and tokens can.

    - `JsonValue errorCode = "cannot_sign_out_managed_member"`

  - `class BetaCannotSignOutMembershipAdminErrorDetails`

    The member is a membership admin, and the person the API key or token belongs to is not allowed to sign out membership admins.

    - `JsonValue errorCode = "cannot_sign_out_membership_admin"`

  - `class BetaCannotSignOutOwnerErrorDetails`

    The member is an owner or has owner permissions, and this API key or token cannot sign them out. In a Claude Enterprise organization, an API key with the `write:members` scope can.

    - `JsonValue errorCode = "cannot_sign_out_owner"`

  - `class BetaCannotSignOutPrivilegedMemberErrorDetails`

    This OAuth token cannot sign out a membership admin or a member whose roles grant owner, user management, or identity and access management.

    - `JsonValue errorCode = "cannot_sign_out_privileged_member"`

  - `class BetaApprovalRequiredErrorDetails`

    Turning human review off needs Anthropic's approval for the organization, and the organization doesn't have it. Contact Anthropic support to request approval.

    - `JsonValue errorCode = "approval_required"`

    - `String field`

      The request field that needs the approval.

  - `class BetaExternalStorageNotAvailableErrorDetails`

    External Storage isn't available for this Workspace, so only `internal` storage is accepted. The error's `message` says why.

    - `JsonValue errorCode = "external_storage_not_available"`

  - `class BetaHumanReviewNotAvailableErrorDetails`

    Human review can't be set as requested on this Workspace, so the request changed nothing. The error's `message` says what to do instead.

    - `JsonValue errorCode = "human_review_not_available"`

  - `class BetaHumanReviewOnWithExternalStorageErrorDetails`

    The request would leave the Workspace with `inference_data_privacy.safeguards_storage` set to External Storage and `inference_data_privacy.human_review` enabled. Anthropic doesn't offer human review of data in a customer's own storage. Set `human_review` to `disabled`, or `safeguards_storage` to `internal`.

    - `JsonValue errorCode = "human_review_on_with_external_storage"`

  - `class BetaStorageCapacityReachedErrorDetails`

    Anthropic has no room for this External Storage at the moment. Contact your Anthropic account team.

    - `JsonValue errorCode = "storage_capacity_reached"`

    - `String field`

      The request field at fault.

  - `class BetaStorageNotAttachableErrorDetails`

    This External Storage can't be attached to the setting named in `field`. The error's `message` says why.

    - `JsonValue errorCode = "storage_not_attachable"`

    - `String field`

      The request field at fault.

  - `class BetaTranscriptsStorageRequiredErrorDetails`

    The request would leave the Workspace with `inference_data_privacy.human_review` disabled and `inference_data_privacy.transcripts_storage` not set to External Storage. With human review disabled, the organization reviews its own flagged requests, and for this Workspace it can receive them only in that storage.

    - `JsonValue errorCode = "transcripts_storage_required"`

  - `class BetaStorageAttachLimitReachedErrorDetails`

    The Workspace has reached its limit of 100 different External Storage resources attached over its lifetime. Detached storage counts toward the limit until it is deleted.

    - `JsonValue errorCode = "storage_attach_limit_reached"`

  - `class BetaStorageProfileStillRequiredErrorDetails`

    This storage is bound to a different user profile from storage the Workspace has attached, or from active or draining storage it once had for safeguards data. Detaching storage the Workspace uses only for transcripts clears this. Detaching safeguards storage doesn't, so use a new Workspace instead.

    - `JsonValue errorCode = "storage_profile_still_required"`

  - `class BetaStorageChangedConcurrentlyErrorDetails`

    Another request changed this storage setting while this one was running, so this request left it as it is. Read the Workspace and send the request again if you still want the change.

    - `JsonValue errorCode = "storage_changed_concurrently"`

    - `String field`

      The storage setting that changed.

  - `class BetaWorkspaceChangedConcurrentlyErrorDetails`

    Another request changed the Workspace, so this request left the setting named in `field` as it is. The error's `message` says which of this request's other changes are in place. Read the Workspace and send the request again if you still want the change.

    - `JsonValue errorCode = "workspace_changed_concurrently"`

    - `BetaWorkspaceChangedConcurrentlyField field`

      The request field whose change was refused. Other values may be returned. The value is a name with no data of its own.

  - `class BetaIpNotInAllowedRangeErrorDetails`

    The organization's IP allowlist is enforced, and the request came from an address outside it or from an unknown address.

    - `JsonValue errorCode = "ip_not_in_allowed_range"`

  - `class BetaIpAllowlistCannotRemoveLastRangeErrorDetails`

    The list cannot be empty while it is enforced. Add a range, or turn enforcement off first.

    - `JsonValue errorCode = "ip_allowlist_cannot_remove_last_range"`

  - `class BetaIpAllowlistDuplicateRangeErrorDetails`

    Two elements of `ip_ranges` are the same network.

    - `JsonValue errorCode = "ip_allowlist_duplicate_range"`

    - `String ipRange`

      The network, normalized.

  - `class BetaIpAllowlistRangeTooBroadErrorDetails`

    A range the request adds is broader than the API accepts.

    - `JsonValue errorCode = "ip_allowlist_range_too_broad"`

    - `String ipRange`

      The range, normalized.

    - `long minPrefixLength`

      The shortest prefix accepted for the range's IP version.

  - `class BetaIpAllowlistTooManyChangesErrorDetails`

    The request adds and removes more ranges than one request can. Make the change over several requests.

    - `long added`

      The number of ranges the request adds.

    - `JsonValue errorCode = "ip_allowlist_too_many_changes"`

    - `long maxChanges`

      The most changes one request can make.

    - `long removed`

      The number of ranges the request removes.

  - `class BetaIpAllowlistTooManyRangesErrorDetails`

    The list would grow past the most ranges it can hold.

    - `JsonValue errorCode = "ip_allowlist_too_many_ranges"`

    - `long maxRanges`

      The most ranges the list can hold.

  - `class BetaIpAllowlistWouldLockOutErrorDetails`

    The list is enforced, and the new list leaves out the address the request came from.

    - `String currentIp`

      The address the request came from.

    - `JsonValue errorCode = "ip_allowlist_would_lock_out"`

  - `class BetaIpAllowlistChangesDisabledErrorDetails`

    Anthropic sets this organization's IP allowlist, so only Anthropic support can change it.

    - `JsonValue errorCode = "ip_allowlist_changes_disabled"`

  - `class BetaIpAllowlistBusyErrorDetails`

    Other changes to the organization were in progress, so nothing was saved. Repeat the request.

    - `JsonValue errorCode = "ip_allowlist_busy"`

  - `class BetaIpAllowlistVersionMismatchErrorDetails`

    The list has changed since `ip_ranges_version` was read, so nothing was saved. Read the list again.

    - `JsonValue errorCode = "ip_allowlist_version_mismatch"`

  - `class BetaReportPageTooLargeErrorDetails`

    The requested page of the report has more usage than one page can hold. Send a lower `limit` and page through the rest.

    - `JsonValue errorCode = "report_page_too_large"`

  - `class BetaTooManyReportGroupsErrorDetails`

    A day in the report has usage in more groups than the report can return. The error message names the endpoint to use instead.

    - `JsonValue errorCode = "too_many_report_groups"`

  - `class BetaSpendLimitsAdminApiWritesNotEnabledErrorDetails`

    The organization cannot retrieve, set or delete spend limits with an Admin API credential.

    - `JsonValue errorCode = "spend_limits_admin_api_writes_not_enabled"`

  - `class BetaTooManyConnectorsErrorDetails`

    The organization has more connectors than this endpoint can list or, with the `enabled` filter, more connector tool restrictions than it can filter by, and retrying will not help. The message says whether listing without `enabled` will.

    - `JsonValue errorCode = "too_many_connectors"`

  - `class BetaTooManyConnectorRequestsErrorDetails`

    There are more connector requests than this endpoint can read in one call, and retrying will not help. The message says which filter, if any, narrows the call.

    - `JsonValue errorCode = "too_many_connector_requests"`

  - `class BetaConnectorPreviouslyRemovedErrorDetails`

    The organization enabled this connector earlier and has since removed it, and only an owner in claude.ai can enable it again, which approves the Connector Request.

    - `JsonValue errorCode = "connector_previously_removed"`

  - `class BetaConnectorRequestDeniedErrorDetails`

    The Connector Request was denied and no member is waiting on it, so it cannot be approved. Enable the connector in claude.ai's settings, or remove any Connector Request Block and approve after a member asks again.

    - `JsonValue errorCode = "connector_request_denied"`

  - `class BetaConnectorRequiresSetupErrorDetails`

    Enabling the connector needs input that only claude.ai's settings can take, so it cannot be enabled through this API. An owner who enables it in claude.ai approves the Connector Request.

    - `JsonValue errorCode = "connector_requires_setup"`

    - `Setup setup`

      The input the connector needs: `url_choice`, a choice of URL; `organization_url`, an organization-specific URL; `oauth_client`, the organization's own OAuth client; `install_settings`, a choice of sign-in method or other install settings; `publisher_confirmation`, an owner's confirmation of its unverified publisher; `owner_account`, a signed-in owner's account. Values may be added, and any value means that an owner must enable the connector in claude.ai.

      - `INSTALL_SETTINGS("install_settings")`

      - `OAUTH_CLIENT("oauth_client")`

      - `ORGANIZATION_URL("organization_url")`

      - `OWNER_ACCOUNT("owner_account")`

      - `PUBLISHER_CONFIRMATION("publisher_confirmation")`

      - `URL_CHOICE("url_choice")`

  - `class BetaConnectorUnavailableErrorDetails`

    The connector cannot be enabled for the organization, through this API or in claude.ai: for example, the connector directory no longer lists it or does not offer it to the organization. Deny the Connector Request so that the members waiting on it are answered.

    - `JsonValue errorCode = "connector_unavailable"`

  - `class BetaLegalAttestationRequiredErrorDetails`

    The organization must accept legal terms each time it enables a connector, which only a signed-in owner can do, so the connector cannot be enabled through this API. An owner who enables it in claude.ai approves the Connector Request.

    - `JsonValue errorCode = "legal_attestation_required"`

  - `class BetaBlockNotRemovedErrorDetails`

    The connector was enabled and the Connector Request approved, but its Connector Request Block could not be removed. Repeat the request, or delete the block, to finish.

    - `JsonValue errorCode = "block_not_removed"`

  - `class BetaConnectorRequestApprovedErrorDetails`

    The Connector Request is already approved and no member is waiting on it, so it cannot be denied. Set a Connector Request Block if members should not be able to ask for the connector again.

    - `JsonValue errorCode = "connector_request_approved"`

  - `class BetaBlockNotRecordedErrorDetails`

    The members waiting on the connector were denied, but the Connector Request Block could not be recorded. Repeat the request to finish.

    - `JsonValue errorCode = "block_not_recorded"`

  - `class BetaTagKeyNotListErrorDetails`

    The tag key accepts any value, so this API does not list its values or add values to it. An owner can switch it to a list in claude.ai's settings.

    - `JsonValue errorCode = "tag_key_not_list"`

  - `class BetaInvalidTagValueErrorDetails`

    A tag value is not a string of 1 to 256 characters with no leading or trailing whitespace, no `anthropic:` prefix in any letter case, and no control, line-break, invisible or blank-looking characters. A project's tags also take `null`, which removes a key's value.

    - `JsonValue errorCode = "invalid_tag_value"`

  - `class BetaTagKeyArchivedErrorDetails`

    The tag key is archived. Values cannot be added to it, and a project's value for it can only be removed or sent back unchanged.

    - `JsonValue errorCode = "tag_key_archived"`

  - `class BetaTooManyListedTagValuesErrorDetails`

    The tag key already has the maximum number of active values on its list. Archive values in claude.ai's settings first.

    - `JsonValue errorCode = "too_many_listed_tag_values"`

  - `class BetaTagValueArchivedErrorDetails`

    The tag key accepts any value except the archived values on its list, and this is one of them, so only a project that already has it can keep it. Use another value.

    - `JsonValue errorCode = "tag_value_archived"`

  - `class BetaTagValueNotOnListErrorDetails`

    The tag key accepts only its active listed values, or the value the project already has. Add the value to the list first; an archived value must be made active again in claude.ai's settings.

    - `JsonValue errorCode = "tag_value_not_on_list"`

  - `class BetaTooManyUnlistedTagValuesErrorDetails`

    The tag key accepts any value and has reached its limit of different values that are not on its list. Use a value it has had before, use another tag key, or have an owner switch it to a list in claude.ai's settings and add the value to the list.

    - `JsonValue errorCode = "too_many_unlisted_tag_values"`

  - `class BetaUnknownTagKeyErrorDetails`

    A key in `tags` does not exactly match the name of one of the organization's tag keys (case-sensitive).

    - `JsonValue errorCode = "unknown_tag_key"`

  - `class BetaRequestBodyTimeoutErrorDetails`

    The request body did not finish arriving in time, so nothing was done. Send a smaller body, or send it over a faster connection.

    - `JsonValue errorCode = "request_body_timeout"`

  - `class BetaSettingsDocumentLimitExceededErrorDetails`

    The organization has reached its limit of settings documents, counting unused ones. An owner can remove unused documents in claude.ai. Deleting a group's settings or clearing the default settings also frees a document, if nothing else uses it. None of these works once the organization has also reached its settings history limit.

    - `JsonValue errorCode = "settings_document_limit_exceeded"`

  - `class BetaSettingsHistoryLimitExceededErrorDetails`

    The organization has reached its settings history limit, a cap on stored versions of its settings documents. Nothing in the API or claude.ai lowers the count, so contact support. Creating or deleting group settings, creating or clearing the default settings, and reordering are refused. Changing the mode still works, unless it would copy the organization settings into a new default.

    - `JsonValue errorCode = "settings_history_limit_exceeded"`

  - `class BetaCmekFeatureUnsupportedErrorDetails`

    This stored settings document currently cannot be read or replaced. Contact support, or, if you no longer need these settings, delete the group's settings or clear the default.

    - `JsonValue errorCode = "cmek_feature_unsupported"`

  - `class BetaRbacGroupManagedSettingsNotFoundErrorDetails`

    This RBAC Group has no Claude Code managed settings.

    - `JsonValue errorCode = "rbac_group_managed_settings_not_found"`

  - `class BetaRbacGroupOrderLimitExceededErrorDetails`

    The RBAC Group order already has the most groups allowed. Delete another group's settings first.

    - `JsonValue errorCode = "rbac_group_order_limit_exceeded"`

  - `class BetaRbacGroupNotFoundErrorDetails`

    The RBAC Group is not one of the organization's groups.

    - `JsonValue errorCode = "rbac_group_not_found"`

  - `class BetaSlackChannelSetUpSettingsRefusedErrorDetails`

    The request set the channel up, and `settings` was then refused. The channel stays set up with every setting unset.

    - `JsonValue errorCode = "slack_channel_set_up_settings_refused"`

      A stable code that names the cause.

    - `String slackChannelId`

      The identifier of the channel the request set up, starting with `slch_`.

  - `class BetaApiKeyScopeMissingErrorDetails`

    The API key lacks the scope the request needs: `read:claude_tag` for a read, `write:claude_tag` for a change.

    - `JsonValue errorCode = "api_key_scope_missing"`

  - `class BetaClaudeTagWritesNotEnabledErrorDetails`

    Changes through the Claude Tag API are not enabled for the organization.

    - `JsonValue errorCode = "claude_tag_writes_not_enabled"`

  - `class BetaComplianceConfigurationRestrictedErrorDetails`

    The organization's compliance configuration does not let Claude Tag store anything new.

    - `JsonValue errorCode = "compliance_configuration_restricted"`

  - `class BetaOrganizationLevelScopedApiKeyRequiredErrorDetails`

    The credential is not a scoped API key that is bound at the organization level.

    - `JsonValue errorCode = "organization_level_scoped_api_key_required"`

  - `class BetaEnvironmentNotFoundErrorDetails`

    `settings.environment_id` names no Environment within the organization's reach.

    - `JsonValue errorCode = "environment_not_found"`

  - `class BetaSlackChannelSetUpEnvironmentNotFoundErrorDetails`

    `settings.environment_id` names no Environment within the organization's reach, and the request had set the channel up by then. The channel stays set up with every setting unset.

    - `JsonValue errorCode = "slack_channel_set_up_environment_not_found"`

    - `String slackChannelId`

      The identifier of the channel the request set up, starting with `slch_`.

  - `class BetaSlackChannelSetUpSettingsConflictErrorDetails`

    The request set the channel up, and something else then changed the channel or removed it. Nothing of `settings` was stored.

    - `JsonValue errorCode = "slack_channel_set_up_settings_conflict"`

      A stable code that names the cause.

    - `String slackChannelId`

      The identifier of the channel the request set up, starting with `slch_`.

  - `class BetaBundleLimitExceededErrorDetails`

    The organization has reached the limit on Bundles.

    - `JsonValue errorCode = "bundle_limit_exceeded"`

  - `class BetaCmekNotRuledOutErrorDetails`

    The request is not supported for an organization that may use customer-managed encryption keys.

    - `JsonValue errorCode = "cmek_not_ruled_out"`

  - `class BetaCmekOperationUnsupportedErrorDetails`

    The request is not supported for an organization that uses customer-managed encryption keys.

    - `JsonValue errorCode = "cmek_operation_unsupported"`

  - `class BetaRemoteSessionsNotEnabledErrorDetails`

    Remote sessions are not enabled for the organization.

    - `JsonValue errorCode = "remote_sessions_not_enabled"`

  - `class BetaBundleAttachmentNotSupportedErrorDetails`

    The Bundle has an attachment this API does not support editing, so the Bundle can be changed only in claude.ai.

    - `JsonValue errorCode = "bundle_attachment_not_supported"`

  - `class BetaBundleOnCallErrorDetails`

    This Bundle is managed in claude.ai and can't be changed through the API.

    - `JsonValue errorCode = "bundle_on_call"`

  - `class BetaPluginLimitExceededErrorDetails`

    The update adds an entry, and the list would hold more distinct entries than the limit.

    - `JsonValue errorCode = "plugin_limit_exceeded"`

  - `class BetaPluginNotAvailableErrorDetails`

    The update adds a Plugin that is not available to the organization.

    - `JsonValue errorCode = "plugin_not_available"`

    - `List<String> pluginIds`

      Each identifier of the request that names no Plugin available to the organization, in the order sent.

  - `class BetaRepositoryLimitExceededErrorDetails`

    The update adds an entry, and the request or the Bundle would hold more than the limit.

    - `JsonValue errorCode = "repository_limit_exceeded"`

  - `class BetaRepositoryNotAvailableErrorDetails`

    An added entry names nothing available to the organization.

    - `JsonValue errorCode = "repository_not_available"`

    - `List<String> repositories`

      Each such entry as sent, in the order sent.

  - `class BetaRepositoryReadOnlyErrorDetails`

    An added entry of `repositories` would raise read-only access that the Bundle grants, and the request leaves `read_only_repositories` out.

    - `JsonValue errorCode = "repository_read_only"`

    - `List<String> repositories`

      Each such entry as sent, in the order sent.

  - `class BetaRepositoryRenamedErrorDetails`

    An added entry is a former name of a repository that is available to the organization.

    - `CurrentNames currentNames`

      Each such entry as sent, mapped to the repository's current entry.

    - `JsonValue errorCode = "repository_renamed"`

  - `class BetaRepositoryWritableErrorDetails`

    An added entry of `read_only_repositories` names a repository that the Bundle grants write access to, and the request leaves `repositories` out.

    - `JsonValue errorCode = "repository_writable"`

    - `List<String> repositories`

      Each such entry as sent, in the order sent.

  - `class BetaCredentialAuthRequiredErrorDetails`

    The update lets the credential match a request that it did not match before, or changes a setting in `auth`, and leaves the secret out.

    - `JsonValue errorCode = "credential_auth_required"`

  - `class BetaCredentialHostNotAllowedErrorDetails`

    The request includes a host that no credential may reach.

    - `JsonValue errorCode = "credential_host_not_allowed"`

  - `class BetaCredentialHostRestrictedErrorDetails`

    The organization has a network rule that blocks requests to a host in the request or requires approval for them.

    - `JsonValue errorCode = "credential_host_restricted"`

  - `class BetaCredentialLimitExceededErrorDetails`

    The Bundle holds as many credentials as it can. Only a create returns this.

    - `JsonValue errorCode = "credential_limit_exceeded"`

  - `class BetaCredentialAlreadyExistsErrorDetails`

    Another credential of the Bundle has the same `allowed_hosts` and `path_prefixes`.

    - `String credentialId`

      That credential's identifier, starting with `apc_`.

    - `JsonValue errorCode = "credential_already_exists"`

  - `class BetaCredentialHostInUseErrorDetails`

    `allowed_hosts` covers a host that a read-only credential of the Bundle also covers.

    - `String credentialId`

      That credential's identifier, starting with `apc_`.

    - `JsonValue errorCode = "credential_host_in_use"`

  - `class BetaCredentialReadOnlyErrorDetails`

    The credential is read-only: it is changed in claude.ai.

    - `JsonValue errorCode = "credential_read_only"`

  - `class BetaClaudeTagCredentialsNotEnabledErrorDetails`

    Bundle Credentials are not enabled for the organization. An organization owner can delete the credential in claude.ai.

    - `JsonValue errorCode = "claude_tag_credentials_not_enabled"`

  - `class BetaDomainLimitExceededErrorDetails`

    The Bundle holds as many Bundle Domains as it can. Only a create returns this.

    - `JsonValue errorCode = "domain_limit_exceeded"`

  - `class BetaDomainAlreadyExistsErrorDetails`

    Another Bundle Domain of the Bundle has the same `match` and `action`.

    - `String domainId`

      That Bundle Domain's identifier, starting with `apr_`.

    - `JsonValue errorCode = "domain_already_exists"`

  - `class BetaDomainReadOnlyErrorDetails`

    The Bundle Domain is read-only.

    - `JsonValue errorCode = "domain_read_only"`

### Error Object

- `class ErrorObject: union`

  - `class InvalidRequestError`

    - `JsonValue type = "invalid_request_error"`

      The broad category of the error.

    - `String message`

      A human-readable explanation of the error. Its wording can change, so don't match on it.

  - `class AuthenticationError`

    - `JsonValue type = "authentication_error"`

      The broad category of the error.

    - `String message`

      A human-readable explanation of the error. Its wording can change, so don't match on it.

  - `class BillingError`

    - `JsonValue type = "billing_error"`

      The broad category of the error.

    - `String message`

      A human-readable explanation of the error. Its wording can change, so don't match on it.

  - `class PermissionError`

    - `JsonValue type = "permission_error"`

      The broad category of the error.

    - `String message`

      A human-readable explanation of the error. Its wording can change, so don't match on it.

  - `class NotFoundError`

    - `JsonValue type = "not_found_error"`

      The broad category of the error.

    - `String message`

      A human-readable explanation of the error. Its wording can change, so don't match on it.

  - `class RateLimitError`

    - `JsonValue type = "rate_limit_error"`

      The broad category of the error.

    - `String message`

      A human-readable explanation of the error. Its wording can change, so don't match on it.

  - `class GatewayTimeoutError`

    - `JsonValue type = "timeout_error"`

      The broad category of the error.

    - `String message`

      A human-readable explanation of the error. Its wording can change, so don't match on it.

  - `class ApiErrorObject`

    - `JsonValue type = "api_error"`

      The broad category of the error.

    - `String message`

      A human-readable explanation of the error. Its wording can change, so don't match on it.

  - `class OverloadedError`

    - `JsonValue type = "overloaded_error"`

      The broad category of the error.

    - `String message`

      A human-readable explanation of the error. Its wording can change, so don't match on it.

### Error Response

- `class ErrorResponse`

  - `JsonValue type = "error"`

  - `ErrorObject error`

    - `class InvalidRequestError`

      - `JsonValue type = "invalid_request_error"`

        The broad category of the error.

      - `String message`

        A human-readable explanation of the error. Its wording can change, so don't match on it.

    - `class AuthenticationError`

      - `JsonValue type = "authentication_error"`

        The broad category of the error.

      - `String message`

        A human-readable explanation of the error. Its wording can change, so don't match on it.

    - `class BillingError`

      - `JsonValue type = "billing_error"`

        The broad category of the error.

      - `String message`

        A human-readable explanation of the error. Its wording can change, so don't match on it.

    - `class PermissionError`

      - `JsonValue type = "permission_error"`

        The broad category of the error.

      - `String message`

        A human-readable explanation of the error. Its wording can change, so don't match on it.

    - `class NotFoundError`

      - `JsonValue type = "not_found_error"`

        The broad category of the error.

      - `String message`

        A human-readable explanation of the error. Its wording can change, so don't match on it.

    - `class RateLimitError`

      - `JsonValue type = "rate_limit_error"`

        The broad category of the error.

      - `String message`

        A human-readable explanation of the error. Its wording can change, so don't match on it.

    - `class GatewayTimeoutError`

      - `JsonValue type = "timeout_error"`

        The broad category of the error.

      - `String message`

        A human-readable explanation of the error. Its wording can change, so don't match on it.

    - `class ApiErrorObject`

      - `JsonValue type = "api_error"`

        The broad category of the error.

      - `String message`

        A human-readable explanation of the error. Its wording can change, so don't match on it.

    - `class OverloadedError`

      - `JsonValue type = "overloaded_error"`

        The broad category of the error.

      - `String message`

        A human-readable explanation of the error. Its wording can change, so don't match on it.

  - `Optional<String> requestId`

### Error Type

- `enum ErrorType`

  - `INVALID_REQUEST_ERROR("invalid_request_error")`

  - `AUTHENTICATION_ERROR("authentication_error")`

  - `BILLING_ERROR("billing_error")`

  - `PERMISSION_ERROR("permission_error")`

  - `NOT_FOUND_ERROR("not_found_error")`

  - `RATE_LIMIT_ERROR("rate_limit_error")`

  - `TIMEOUT_ERROR("timeout_error")`

  - `API_ERROR("api_error")`

  - `OVERLOADED_ERROR("overloaded_error")`

  - `MEMORY_PRECONDITION_FAILED_ERROR("memory_precondition_failed_error")`

  - `MEMORY_PATH_CONFLICT_ERROR("memory_path_conflict_error")`

  - `CONFLICT_ERROR("conflict_error")`

### Gateway Timeout Error Object

- `class GatewayTimeoutError`

  - `JsonValue type = "timeout_error"`

    The broad category of the error.

  - `String message`

    A human-readable explanation of the error. Its wording can change, so don't match on it.

### Human Review Exemption Not Approved Error Details

- `class HumanReviewExemptionNotApprovedErrorDetails`

  - `JsonValue errorCode = "human_review_exemption_not_approved"`

### Inference Geo Required Error Details

- `class InferenceGeoRequiredErrorDetails`

  - `JsonValue errorCode = "inference_geo_required"`

### Invalid Request Error Object

- `class InvalidRequestError`

  - `JsonValue type = "invalid_request_error"`

    The broad category of the error.

  - `String message`

    A human-readable explanation of the error. Its wording can change, so don't match on it.

### Linked Billing Required Error Details

- `class LinkedBillingRequiredErrorDetails`

  - `JsonValue errorCode = "linked_billing_required"`

### Linked Organization Billing Unavailable Error Details

- `class LinkedOrganizationBillingUnavailableErrorDetails`

  - `JsonValue errorCode = "linked_organization_billing_unavailable"`

### Linked Organization Spend Limit Reached Error Details

- `class LinkedOrganizationSpendLimitReachedErrorDetails`

  - `JsonValue errorCode = "linked_organization_spend_limit_reached"`

### Not Found Error Object

- `class NotFoundError`

  - `JsonValue type = "not_found_error"`

    The broad category of the error.

  - `String message`

    A human-readable explanation of the error. Its wording can change, so don't match on it.

### Organization Media URLs Disabled Error Details

- `class OrganizationMediaUrlsDisabledErrorDetails`

  - `JsonValue errorCode = "organization_media_urls_disabled"`

### Organization On Hold Error Details

- `class OrganizationOnHoldErrorDetails`

  - `JsonValue errorCode = "organization_on_hold"`

  - `Optional<String> appealUrl`

### Organization Type Not Supported Error Details

- `class OrganizationTypeNotSupportedErrorDetails`

  - `JsonValue errorCode = "organization_type_not_supported"`

### Organization URL Fetch Disabled Error Details

- `class OrganizationUrlFetchDisabledErrorDetails`

  - `JsonValue errorCode = "organization_url_fetch_disabled"`

### Overloaded Error Object

- `class OverloadedError`

  - `JsonValue type = "overloaded_error"`

    The broad category of the error.

  - `String message`

    A human-readable explanation of the error. Its wording can change, so don't match on it.

### Parent Organization Required Error Details

- `class ParentOrganizationRequiredErrorDetails`

  - `JsonValue errorCode = "parent_organization_required"`

### Permission Error Object

- `class PermissionError`

  - `JsonValue type = "permission_error"`

    The broad category of the error.

  - `String message`

    A human-readable explanation of the error. Its wording can change, so don't match on it.

### Ramp Limit Exceeded Error Details

- `class RampLimitExceededErrorDetails`

  - `JsonValue errorCode = "ramp_limit_exceeded"`

### Rate Limit Error Object

- `class RateLimitError`

  - `JsonValue type = "rate_limit_error"`

    The broad category of the error.

  - `String message`

    A human-readable explanation of the error. Its wording can change, so don't match on it.

### Request Body Encoding Invalid Error Details

- `class RequestBodyEncodingInvalidErrorDetails`

  - `JsonValue errorCode = "request_body_encoding_invalid"`

### Request Body Encoding Unsupported Error Details

- `class RequestBodyEncodingUnsupportedErrorDetails`

  - `JsonValue errorCode = "request_body_encoding_unsupported"`

### Request Body Too Large After Decoding Error Details

- `class RequestBodyTooLargeAfterDecodingErrorDetails`

  - `JsonValue errorCode = "request_body_too_large_after_decoding"`

### Request JSON Values Limit Exceeded Error Details

- `class RequestJsonValuesLimitExceededErrorDetails`

  - `JsonValue errorCode = "request_json_values_limit_exceeded"`

### Sandbox Egress Restricted Error Details

- `class SandboxEgressRestrictedErrorDetails`

  - `JsonValue errorCode = "sandbox_egress_restricted"`

### Skill Name Taken Error Details

- `class SkillNameTakenErrorDetails`

  - `JsonValue errorCode = "skill_name_taken"`

  - `String skillName`

### Storage Not Approved Error Details

- `class StorageNotApprovedErrorDetails`

  - `JsonValue errorCode = "storage_not_approved"`

### Storage Not Ready Error Details

- `class StorageNotReadyErrorDetails`

  - `JsonValue errorCode = "storage_not_ready"`

### Unsupported Charset Error Details

- `class UnsupportedCharsetErrorDetails`

  - `JsonValue errorCode = "unsupported_charset"`

### Workspace Human Review Disabled Error Details

- `class WorkspaceHumanReviewDisabledErrorDetails`

  - `JsonValue errorCode = "workspace_human_review_disabled"`

## Errors

### AccessTransparencyNotApprovedException

HTTP status 400, error code `access_transparency_not_approved`

- `class AccessTransparencyNotApprovedException extends BadRequestException`

  Access Transparency applies to this request, and Anthropic has not approved Access Transparency for the request's user profile or, if there is none, for the organization. Use an approved user profile, use a workspace without Access Transparency if your organization has one, or contact Anthropic support.

  - `Optional<String> errorCode = "access_transparency_not_approved"`

  - `AccessTransparencyNotApprovedErrorDetails details`

    - `JsonValue errorCode = "access_transparency_not_approved"`

### AccessTransparencyRequiredException

HTTP status 400, error code `access_transparency_required`

- `class AccessTransparencyRequiredException extends BadRequestException`

  The request needs Access Transparency, which is off, and can't turn it on. The error's `message` says what to do next.

  - `Optional<String> errorCode = "access_transparency_required"`

  - `AccessTransparencyRequiredErrorDetails details`

    - `JsonValue errorCode = "access_transparency_required"`

### ClaudeCodeKeyCreatorNotMemberException

HTTP status 400, error code `claude_code_key_creator_not_member`

- `class ClaudeCodeKeyCreatorNotMemberException extends BadRequestException`

  The API key belongs to the Claude Code workspace, and the user who created it is no longer a member of the organization or of that workspace.

  - `Optional<String> errorCode = "claude_code_key_creator_not_member"`

  - `ClaudeCodeKeyCreatorNotMemberErrorDetails details`

    - `JsonValue errorCode = "claude_code_key_creator_not_member"`

### ClaudeCodeVersionTooOldException

HTTP status 400, error code `claude_code_version_too_old`

- `class ClaudeCodeVersionTooOldException extends BadRequestException`

  The request comes from a Claude Code version older than the minimum that the requested model or the organization requires. Update Claude Code, then retry.

  - `Optional<String> errorCode = "claude_code_version_too_old"`

  - `ClaudeCodeVersionTooOldErrorDetails details`

    - `JsonValue errorCode = "claude_code_version_too_old"`

### CmekKeyDisabledException

HTTP status 400, error code `cmek_key_disabled`

- `class CmekKeyDisabledException extends BadRequestException`

  The workspace's customer-managed encryption key is disabled or revoked. Re-enable the key, then retry.

  - `Optional<String> errorCode = "cmek_key_disabled"`

  - `CmekKeyDisabledErrorDetails details`

    - `JsonValue errorCode = "cmek_key_disabled"`

### CmekKeyNetworkBlockedException

HTTP status 400, error code `cmek_key_network_blocked`

- `class CmekKeyNetworkBlockedException extends BadRequestException`

  The key management service's network access controls blocked the request to the workspace's customer-managed encryption key. The key itself may be healthy.

  - `Optional<String> errorCode = "cmek_key_network_blocked"`

  - `CmekKeyNetworkBlockedErrorDetails details`

    - `JsonValue errorCode = "cmek_key_network_blocked"`

### CmekNotApprovedException

HTTP status 400, error code `cmek_not_approved`

- `class CmekNotApprovedException extends BadRequestException`

  Anthropic has not approved customer-managed encryption keys for the organization, project or user profile this request applies to, or has paused or withdrawn its approval. If you did not expect this, contact Anthropic.

  - `Optional<String> errorCode = "cmek_not_approved"`

  - `CmekNotApprovedErrorDetails details`

    - `JsonValue errorCode = "cmek_not_approved"`

### HumanReviewExemptionNotApprovedException

HTTP status 400, error code `human_review_exemption_not_approved`

- `class HumanReviewExemptionNotApprovedException extends BadRequestException`

  Human review is off for this request, and Anthropic has not approved that for the user profile the request names or, if none is named or attached to the workspace, for the organization. Name an approved user profile, use a workspace with human review on, or contact Anthropic support.

  - `Optional<String> errorCode = "human_review_exemption_not_approved"`

  - `HumanReviewExemptionNotApprovedErrorDetails details`

    - `JsonValue errorCode = "human_review_exemption_not_approved"`

### InferenceGeoRequiredException

HTTP status 400, error code `inference_geo_required`

- `class InferenceGeoRequiredException extends BadRequestException`

  The request sets no `inference_geo`, and its workspace has no default inference geo that the request can use. Set `inference_geo` on the request, or set the workspace's default.

  - `Optional<String> errorCode = "inference_geo_required"`

  - `InferenceGeoRequiredErrorDetails details`

    - `JsonValue errorCode = "inference_geo_required"`

### OrganizationOnHoldException

HTTP status 400, error code `organization_on_hold`

- `class OrganizationOnHoldException extends BadRequestException`

  Anthropic has disabled the organization for trust and safety reasons. An organization disabled for any other reason, such as billing, does not get this code. `appeal_url`, when present, is where the organization can appeal.

  - `Optional<String> errorCode = "organization_on_hold"`

  - `OrganizationOnHoldErrorDetails details`

    - `JsonValue errorCode = "organization_on_hold"`

    - `Optional<String> appealUrl`

### OrganizationTypeNotSupportedException

HTTP status 400, error code `organization_type_not_supported`

- `class OrganizationTypeNotSupportedException extends BadRequestException`

  The endpoint does not support the organization's type. Each endpoint's description says which organization types it supports.

  - `Optional<String> errorCode = "organization_type_not_supported"`

  - `OrganizationTypeNotSupportedErrorDetails details`

    - `JsonValue errorCode = "organization_type_not_supported"`

### OrganizationUrlFetchDisabledException

HTTP status 400, error code `organization_url_fetch_disabled`

- `class OrganizationUrlFetchDisabledException extends BadRequestException`

  Anthropic has turned off URL image and document sources, the `web_fetch` tool and `mcp_servers` for the organization, so the request cannot use them.

  - `Optional<String> errorCode = "organization_url_fetch_disabled"`

  - `OrganizationUrlFetchDisabledErrorDetails details`

    - `JsonValue errorCode = "organization_url_fetch_disabled"`

### ParentOrganizationRequiredException

HTTP status 400, error code `parent_organization_required`

- `class ParentOrganizationRequiredException extends BadRequestException`

  The endpoint serves only organizations that belong to a parent organization, and this organization belongs to none.

  - `Optional<String> errorCode = "parent_organization_required"`

  - `ParentOrganizationRequiredErrorDetails details`

    - `JsonValue errorCode = "parent_organization_required"`

### RequestBodyEncodingInvalidException

HTTP status 400, error code `request_body_encoding_invalid`

- `class RequestBodyEncodingInvalidException extends BadRequestException`

  The request body is not valid for its `Content-Encoding`.

  - `Optional<String> errorCode = "request_body_encoding_invalid"`

  - `RequestBodyEncodingInvalidErrorDetails details`

    - `JsonValue errorCode = "request_body_encoding_invalid"`

### RequestBodyEncodingUnsupportedException

HTTP status 400, error code `request_body_encoding_unsupported`

- `class RequestBodyEncodingUnsupportedException extends BadRequestException`

  The request's `Content-Encoding` is not supported.

  - `Optional<String> errorCode = "request_body_encoding_unsupported"`

  - `RequestBodyEncodingUnsupportedErrorDetails details`

    - `JsonValue errorCode = "request_body_encoding_unsupported"`

### RequestJsonValuesLimitExceededException

HTTP status 400, error code `request_json_values_limit_exceeded`

- `class RequestJsonValuesLimitExceededException extends BadRequestException`

  The request body holds more JSON values than the limit. Each string, number, boolean, null, array and object counts, at any depth; object keys do not. Send a request with fewer values.

  - `Optional<String> errorCode = "request_json_values_limit_exceeded"`

  - `RequestJsonValuesLimitExceededErrorDetails details`

    - `JsonValue errorCode = "request_json_values_limit_exceeded"`

### StorageNotApprovedException

HTTP status 400, error code `storage_not_approved`

- `class StorageNotApprovedException extends BadRequestException`

  Anthropic has not approved keeping data in a customer-owned storage bucket for the organization, project or user profile this request applies to, or has paused or withdrawn its approval. If you did not expect this, contact Anthropic.

  - `Optional<String> errorCode = "storage_not_approved"`

  - `StorageNotApprovedErrorDetails details`

    - `JsonValue errorCode = "storage_not_approved"`

### UnsupportedCharsetException

HTTP status 400, error code `unsupported_charset`

- `class UnsupportedCharsetException extends BadRequestException`

  The request's `Content-Type` header names a charset other than UTF-8, ISO-8859-1 or US-ASCII. Send the request with no charset, or with one of these.

  - `Optional<String> errorCode = "unsupported_charset"`

  - `UnsupportedCharsetErrorDetails details`

    - `JsonValue errorCode = "unsupported_charset"`

### WorkspaceHumanReviewDisabledException

HTTP status 400, error code `workspace_human_review_disabled`

- `class WorkspaceHumanReviewDisabledException extends BadRequestException`

  The request's Workspace has Human Review turned off, and this operation is not available there. Use a Workspace with Human Review on.

  - `Optional<String> errorCode = "workspace_human_review_disabled"`

  - `WorkspaceHumanReviewDisabledErrorDetails details`

    - `JsonValue errorCode = "workspace_human_review_disabled"`

### LinkedOrganizationBillingUnavailableException

HTTP status 402, error code `linked_organization_billing_unavailable`

- `class LinkedOrganizationBillingUnavailableException extends PaymentRequiredException`

  Anthropic cannot currently bill the organization linked to the request's user profile, for a reason that lies with that organization's own account. The response does not say what the reason is.

  - `Optional<String> errorCode = "linked_organization_billing_unavailable"`

  - `LinkedOrganizationBillingUnavailableErrorDetails details`

    - `JsonValue errorCode = "linked_organization_billing_unavailable"`

### LinkedOrganizationSpendLimitReachedException

HTTP status 402, error code `linked_organization_spend_limit_reached`

- `class LinkedOrganizationSpendLimitReachedException extends PaymentRequiredException`

  The organization linked to the request's user profile has reached a spend limit that it set, or lacks credit for the request. The response does not say which applies.

  - `Optional<String> errorCode = "linked_organization_spend_limit_reached"`

  - `LinkedOrganizationSpendLimitReachedErrorDetails details`

    - `JsonValue errorCode = "linked_organization_spend_limit_reached"`

### LinkedBillingRequiredException

HTTP status 403, error code `linked_billing_required`

- `class LinkedBillingRequiredException extends PermissionDeniedException`

  The organization can only send requests that are billed to a customer through Linked billing. This request doesn't bill a user profile, or it bills one that's linked to the organization itself. Set `billing_policy.bill_to` to `"user_profile"` and name the customer's user profile in the `anthropic-user-profile-id` header.

  - `Optional<String> errorCode = "linked_billing_required"`

  - `LinkedBillingRequiredErrorDetails details`

    - `JsonValue errorCode = "linked_billing_required"`

### OrganizationMediaUrlsDisabledException

HTTP status 403, error code `organization_media_urls_disabled`

- `class OrganizationMediaUrlsDisabledException extends PermissionDeniedException`

  An admin of the organization has turned off URL sources in the Console, so the request cannot give an image or document by URL.

  - `Optional<String> errorCode = "organization_media_urls_disabled"`

  - `OrganizationMediaUrlsDisabledErrorDetails details`

    - `JsonValue errorCode = "organization_media_urls_disabled"`

### SandboxEgressRestrictedException

HTTP status 403, error code `sandbox_egress_restricted`

- `class SandboxEgressRestrictedException extends PermissionDeniedException`

  The request came from a Claude sandbox with restricted network access, which is not allowed to make this request. Send it from outside the sandbox, or from a sandbox with unrestricted network access.

  - `Optional<String> errorCode = "sandbox_egress_restricted"`

  - `SandboxEgressRestrictedErrorDetails details`

    - `JsonValue errorCode = "sandbox_egress_restricted"`

### SkillNameTakenException

HTTP status 409, error code `skill_name_taken`

- `class SkillNameTakenException extends ConflictException`

  One of the Plugin's skills has the name of an organization skill that this API does not list. `skill_name` is that name.

  - `Optional<String> errorCode = "skill_name_taken"`

  - `SkillNameTakenErrorDetails details`

    - `JsonValue errorCode = "skill_name_taken"`

    - `String skillName`

### RequestBodyTooLargeAfterDecodingException

HTTP status 413, error code `request_body_too_large_after_decoding`

- `class RequestBodyTooLargeAfterDecodingException extends ContentTooLargeException`

  The compressed request body exceeds the request size limit once decoded.

  - `Optional<String> errorCode = "request_body_too_large_after_decoding"`

  - `RequestBodyTooLargeAfterDecodingErrorDetails details`

    - `JsonValue errorCode = "request_body_too_large_after_decoding"`

### ContractSpendLimitReachedException

HTTP status 429, error code `contract_spend_limit_reached`

- `class ContractSpendLimitReachedException extends RateLimitException`

  The organization has reached the spend limit of its contract.

  - `Optional<String> errorCode = "contract_spend_limit_reached"`

  - `ContractSpendLimitReachedErrorDetails details`

    - `JsonValue errorCode = "contract_spend_limit_reached"`

### EnforcedSpendLimitReachedException

HTTP status 429, error code `enforced_spend_limit_reached`

- `class EnforcedSpendLimitReachedException extends RateLimitException`

  The organization has crossed the monthly API usage threshold of its API tier.

  - `Optional<String> errorCode = "enforced_spend_limit_reached"`

  - `EnforcedSpendLimitReachedErrorDetails details`

    - `JsonValue errorCode = "enforced_spend_limit_reached"`

### RampLimitExceededException

HTTP status 429, error code `ramp_limit_exceeded`

- `class RampLimitExceededException extends RateLimitException`

  The request would exceed a ramp limit, which caps how fast usage can grow. Retry after the time in the `retry-after` header.

  - `Optional<String> errorCode = "ramp_limit_exceeded"`

  - `RampLimitExceededErrorDetails details`

    - `JsonValue errorCode = "ramp_limit_exceeded"`

### AuthorizationCheckInconclusiveException

HTTP status 503, error code `authorization_check_inconclusive`

- `class AuthorizationCheckInconclusiveException extends ServiceUnavailableException`

  A required authorization check could not be completed for this request, and retrying will not help. Contact Anthropic support.

  - `Optional<String> errorCode = "authorization_check_inconclusive"`

  - `AuthorizationCheckInconclusiveErrorDetails details`

    - `JsonValue errorCode = "authorization_check_inconclusive"`

### AuthorizationCheckUnavailableException

HTTP status 503, error code `authorization_check_unavailable`

- `class AuthorizationCheckUnavailableException extends ServiceUnavailableException`

  One of the organization's approvals from Anthropic could not be read right now, so nothing was done. Retry, after the `Retry-After` delay if the response gives one.

  - `Optional<String> errorCode = "authorization_check_unavailable"`

  - `AuthorizationCheckUnavailableErrorDetails details`

    - `JsonValue errorCode = "authorization_check_unavailable"`

### CmekContextUnavailableException

HTTP status 503, error code `cmek_context_unavailable`

- `class CmekContextUnavailableException extends ServiceUnavailableException`

  The workspace's encryption settings could not be read, so the request was refused. Retry in a few minutes.

  - `Optional<String> errorCode = "cmek_context_unavailable"`

  - `CmekContextUnavailableErrorDetails details`

    - `JsonValue errorCode = "cmek_context_unavailable"`

### CmekKeyUnreachableException

HTTP status 503, error code `cmek_key_unreachable`

- `class CmekKeyUnreachableException extends ServiceUnavailableException`

  The workspace's customer-managed encryption key could not be reached. Retry the request; if this continues, check that the key is available in your key management service, or contact Anthropic support.

  - `Optional<String> errorCode = "cmek_key_unreachable"`

  - `CmekKeyUnreachableErrorDetails details`

    - `JsonValue errorCode = "cmek_key_unreachable"`

### StorageNotReadyException

HTTP status 503, error code `storage_not_ready`

- `class StorageNotReadyException extends ServiceUnavailableException`

  This workspace's storage isn't ready. Try again in a minute. If it still isn't ready after 10 minutes, check its status under Storage destinations in the Claude Console, then contact your Anthropic account team.

  - `Optional<String> errorCode = "storage_not_ready"`

  - `StorageNotReadyErrorDetails details`

    - `JsonValue errorCode = "storage_not_ready"`
