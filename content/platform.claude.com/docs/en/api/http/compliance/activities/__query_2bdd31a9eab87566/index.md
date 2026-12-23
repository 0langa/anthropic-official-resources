

To enable the Compliance API, see the setup guide.

[Set up the Compliance API](https://platform.claude.com/docs/en/manage-claude/compliance-api-access)

# Activities

API versionAPI version: 2023-06-01



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/http/compliance/activities).

##### Endpoints

##### [Query compliance activities](https://platform.claude.com/docs/en/api/http/compliance/activities/list?version=2023-06-01)

GET/v1/compliance/activities

List compliance activities for the authenticated tenant.

##### Models



ActivityListResponse = AbuseDecisionReceived or AccountDeleted or AccountMigrationCompleted or 707 more

One of the following:



AbuseDecisionReceived object{ type: "abuse\_decision\_received", actor, decision, 5 more }

An external anti-abuse service reported a consequential decision about a sign-in or sign-up attempt.



AccountDeleted object{ type: "account\_deleted", actor, id, 3 more }

User-initiated self-service account deletion.



AccountMigrationCompleted object{ type: "account\_migration\_completed", account\_migration\_id, actor, 6 more }

A personal Claude account's migration into the organization finished: the migrated data is now part of the organization.



AccountMigrationFailed object{ type: "account\_migration\_failed", account\_migration\_id, actor, 7 more }

A personal Claude account's migration into the organization did not complete.



AccountMigrationStarted object{ type: "account\_migration\_started", account\_migration\_id, actor, 6 more }

A personal Claude account began migrating into the organization: its data, including conversations, projects and files, is being moved from the member's personal account into this organization.



AdminAPIKeyCreated object{ type: "admin\_api\_key\_created", actor, admin\_api\_key\_id, 5 more }

An admin API key was created.



AdminAPIKeyDeleted object{ type: "admin\_api\_key\_deleted", actor, admin\_api\_key\_id, 4 more }

An admin API key was deleted.



AdminAPIKeyUpdated object{ type: "admin\_api\_key\_updated", actor, admin\_api\_key\_id, 5 more }

An admin API key was updated (renamed or activated/deactivated).



AdminConnectorRequestResolved object{ type: "admin\_connector\_request\_resolved", actor, decision, 6 more }

Admin approved or dismissed pending member requests to enable an MCP connector.



AdminRequestCreated object{ type: "admin\_request\_created", actor, request\_type, 4 more }

Admin request created by an org member (seat upgrade, role upgrade, limit increase, join org, end-user invite).



AdminRequestResolved object{ type: "admin\_request\_resolved", actor, admin\_request\_id, 9 more }

A member's request for admin action, such as a request for the Developer role, was approved or dismissed. Recorded even when the decision changed nothing else about the member.



AdminSetupChecklistStepDelegated object{ type: "admin\_setup\_checklist\_step\_delegated", actor, step, 6 more }

A step of the Claude Enterprise admin setup checklist was delegated to a teammate — an organization member, or an email address that has not joined the organization yet — replacing any earlier delegation of that step.



AdminSetupChecklistStepDelegationCancelled object{ type: "admin\_setup\_checklist\_step\_delegation\_cancelled", actor, step, 4 more }

The delegation of a Claude Enterprise admin setup checklist step was cancelled.



AgeVerified object{ type: "age\_verified", actor, id, 3 more }

User age was verified.

This activity type is retired: this feed no longer records age
verifications. Activities of this type recorded earlier are still returned.



AnonymousMobileLoginAttempted object{ type: "anonymous\_mobile\_login\_attempted", actor, id, 3 more }

Anonymous mobile login was attempted.



AnthropicAccess object{ type: "anthropic\_access", actor, reason\_code, 11 more }

An Anthropic employee accessed customer data under a permitted access reason.



APIKeyCreated object{ type: "api\_key\_created", actor, api\_key\_id, 6 more }

Activity logged when a new API key is created.



AppleWatchLoginSucceeded object{ type: "apple\_watch\_login\_succeeded", actor, id, 3 more }

A user's Apple Watch was signed in to Claude through the Claude app on their iPhone.



ClaudeArtifactAccessFailed object{ type: "claude\_artifact\_access\_failed", actor, id, 6 more }

An attempt to access an artifact failed.



ClaudeArtifactCommented object{ type: "claude\_artifact\_commented", actor, claude\_artifact\_id, 9 more }

Comment activity on a published artifact: a comment was added, a thread's resolved state was changed, or a thread was deleted. The actor is the user who performed the action; the comment text itself is stored with the artifact and is not part of this record.



ClaudeArtifactCommentsViewed object{ type: "claude\_artifact\_comments\_viewed", actor, claude\_artifact\_id, 5 more }

An artifact's comments were viewed.



ClaudeArtifactCreated object{ type: "claude\_artifact\_created", actor, claude\_artifact\_id, 4 more }

An artifact was created.



ClaudePublishedArtifactDeleted object{ type: "claude\_published\_artifact\_deleted", actor, claude\_published\_artifact\_id, 4 more }

A published artifact was deleted or unpublished — by its creator, by an organization admin, through the Compliance API, or by Anthropic (for example, when it was removed for a policy violation); one artifact can have more than one of these activities, such as when its deletion is retried.



ClaudeArtifactPublished object{ type: "claude\_artifact\_published", actor, artifact\_type, 10 more }

A new version of an artifact was published — for an artifact created in a chat this is the action that made it publicly viewable; for an artifact created outside a chat it is recorded when the artifact is saved, including saves of private artifacts and, for some artifacts, edits to stored content that make no new version, except that such edits, and automatic saves made while a person keeps editing, may be recorded periodically for that person rather than once per save; changes to who can access the artifact are recorded separately as claude\_artifact\_sharing\_updated.



ClaudeArtifactSharingUpdated object{ type: "claude\_artifact\_sharing\_updated", actor, audience, 22 more }

An artifact's sharing settings were updated.



ClaudeArtifactViewed object{ type: "claude\_artifact\_viewed", actor, claude\_artifact\_id, 5 more }

An artifact was viewed.



AuditLogExportAccessed object{ type: "audit\_log\_export\_accessed", actor, id, 3 more }

Audit log export file was accessed/downloaded via signed URL.



AuditLogExportStarted object{ type: "audit\_log\_export\_started", actor, id, 5 more }

Audit log export was initiated.



BillingDetailUpdated object{ type: "billing\_detail\_updated", action, actor, 5 more }

One of the organization's billing details was changed (a value was set or removed, or a change Anthropic proposed was accepted or declined); the value itself is not included.



BillingEmailsUpdated object{ type: "billing\_emails\_updated", actor, id, 6 more }

The organization's billing email recipients were updated.



CcrAgentCreated object{ type: "ccr\_agent\_created", actor, agent\_id, 12 more }

A Claude Code agent was created.



CcrAgentDeleted object{ type: "ccr\_agent\_deleted", actor, agent\_id, 7 more }

A Claude Code agent was deleted.



CcrAgentProxyAnthropicOidcTokenExchanged object{ type: "ccr\_agent\_proxy\_anthropic\_oidc\_token\_exchanged", actor, agent\_id, 13 more }

The Claude Code agent proxy exchanged a minted identity token for short-lived credentials in the organization's own cloud. Recorded for exchange targets only (such as "aws" and "gcp"; the "direct" target has no exchange step). One event is recorded per exchange call; a request served from the proxy's exchanged-credential cache does not exchange again and is not recorded here. Per-request detail for traffic the credentials were injected into is available in the agent proxy network events.



CcrAgentProxyAnthropicOidcTokenMinted object{ type: "ccr\_agent\_proxy\_anthropic\_oidc\_token\_minted", actor, agent\_id, 16 more }

The Claude Code agent proxy minted a short-lived identity token for an anthropic\_oidc credential. One event is recorded per fresh token issuance; a request served from the proxy's short-lived token cache does not mint a new token and is not recorded here. Per-request detail for traffic the credential was injected into is available in the agent proxy network events.



CcrAgentProxyCredentialCreated object{ type: "ccr\_agent\_proxy\_credential\_created", actor, credential\_id, 10 more }

A Claude Code agent proxy credential was created. Credentials hold the secrets the agent proxy injects into requests Claude Code sessions send to approved external services; each credential belongs to an agent proxy profile. Audit events carry only credential names and settings, never the secret material itself.



CcrAgentProxyCredentialDeleted object{ type: "ccr\_agent\_proxy\_credential\_deleted", actor, credential\_id, 6 more }

A Claude Code agent proxy credential was deleted. Its secret material was removed and can no longer be sent to any host.



CcrAgentProxyCredentialRotated object{ type: "ccr\_agent\_proxy\_credential\_rotated", actor, credential\_id, 11 more }

A Claude Code agent proxy credential's secret material was replaced. The replacement keeps the same name, profile, and allowed hosts under a new credential identifier, and everything that referenced the old credential now uses the replacement.



CcrAgentProxyCredentialUpdated object{ type: "ccr\_agent\_proxy\_credential\_updated", actor, credential\_id, 10 more }

A Claude Code agent proxy credential's settings were updated. Only the display name and the allowed host patterns can be updated; the secret material can only be replaced through a rotation.



CcrAgentProxyDestinationCreated object{ type: "ccr\_agent\_proxy\_destination\_created", actor, custom\_ca\_configured, 7 more }

An agent proxy destination was created: a server to which a rule can send a session's allowed outbound requests in place of the host each request names.



CcrAgentProxyDestinationDeleted object{ type: "ccr\_agent\_proxy\_destination\_deleted", actor, deleted\_with\_profile, 7 more }

An agent proxy destination was deleted.



CcrAgentProxyNetworkEventsListed object{ type: "ccr\_agent\_proxy\_network\_events\_listed", actor, failed, 5 more }

A Claude Code network activity export was accessed for the given hour.



CcrAgentProxyProfileBound object{ type: "ccr\_agent\_proxy\_profile\_bound", actor, profile\_id, 6 more }

A Claude Code agent proxy profile was bound to a scope, applying its policy to Claude Code sessions in that scope.



CcrAgentProxyProfileCreated object{ type: "ccr\_agent\_proxy\_profile\_created", actor, display\_name, 7 more }

A Claude Code agent proxy profile was created. Agent proxy profiles are named, reusable bundles of access policy that administrators bind to parts of the organization.



CcrAgentProxyProfileDeleted object{ type: "ccr\_agent\_proxy\_profile\_deleted", actor, deleted\_credential\_count, 10 more }

A Claude Code agent proxy profile was deleted, removing its policy from everything it was bound to.



CcrAgentProxyProfileUnbound object{ type: "ccr\_agent\_proxy\_profile\_unbound", actor, profile\_id, 6 more }

A Claude Code agent proxy profile was unbound from a scope, removing its policy from Claude Code sessions in that scope.



CcrAgentProxyProfileUpdated object{ type: "ccr\_agent\_proxy\_profile\_updated", actor, profile\_id, 9 more }

A Claude Code agent proxy profile's configuration was updated.



CcrAgentProxyProvisioningCredentialRejected object{ type: "ccr\_agent\_proxy\_provisioning\_credential\_rejected", actor, credential\_id, 8 more }

An organization owner rejected a credential that a teammate submitted via an agent proxy provisioning link: the credential and its disabled rule were deleted and the link was revoked. The actor is the owner; the submitter is recorded for attribution.



CcrAgentProxyProvisioningLinkEnabled object{ type: "ccr\_agent\_proxy\_provisioning\_link\_enabled", actor, credential\_id, 7 more }

An organization owner enabled a credential that a teammate submitted via an agent proxy provisioning link: the disabled rule created at submission was switched to enforce, so the credential now takes traffic. The actor is the owner; the submitter is the actor on the prior ccr\_agent\_proxy\_provisioning\_link\_submitted event.



CcrAgentProxyProvisioningLinkGenerated object{ type: "ccr\_agent\_proxy\_provisioning\_link\_generated", actor, link\_id, 5 more }

An organization owner generated a one-time agent proxy credential provisioning link so a teammate can submit a credential into the target agent proxy profile without holding the owner role.



CcrAgentProxyProvisioningLinkRevoked object{ type: "ccr\_agent\_proxy\_provisioning\_link\_revoked", actor, link\_id, 5 more }

An organization owner revoked an unfilled agent proxy provisioning link.



CcrAgentProxyProvisioningLinkSubmitted object{ type: "ccr\_agent\_proxy\_provisioning\_link\_submitted", actor, credential\_id, 8 more }

A teammate submitted a credential via an agent proxy provisioning link. The credential and a disabled rule are created; the credential takes traffic only after an organization owner enables the submitted credential. This event records the link-mediated lifecycle; the credential itself additionally emits ccr\_agent\_proxy\_credential\_created.



CcrAgentProxyRuleCreated object{ type: "ccr\_agent\_proxy\_rule\_created", action, actor, 20 more }

An agent proxy rule was created. A rule decides what happens to a session's outbound requests that match it.



CcrAgentProxyRuleDeleted object{ type: "ccr\_agent\_proxy\_rule\_deleted", actor, deleted\_with\_profile, 7 more }

An agent proxy rule was deleted.



CcrAgentProxyRuleUpdated object{ type: "ccr\_agent\_proxy\_rule\_updated", action, actor, 21 more }

An agent proxy rule was updated. An update replaces everything the rule matches and does, so the host name patterns here are the rule's complete set after the update.



CcrAgentSlackAccessScopeCreated object{ type: "ccr\_agent\_slack\_access\_scope\_created", actor, agent\_id, 7 more }

A Claude Code agent was granted access to read or write in an additional Slack channel beyond the one it is assigned to.



CcrAgentSlackAccessScopeDeleted object{ type: "ccr\_agent\_slack\_access\_scope\_deleted", actor, agent\_id, 6 more }

A Claude Code agent's access to an additional Slack channel was revoked.



CcrAgentSlackBindingCreated object{ type: "ccr\_agent\_slack\_binding\_created", actor, agent\_id, 6 more }

A Claude Code agent was assigned to a Slack channel or workspace as its dedicated agent.



CcrAgentSlackBindingDeleted object{ type: "ccr\_agent\_slack\_binding\_deleted", actor, agent\_id, 6 more }

A Claude Code agent's assignment to a Slack channel or workspace was removed.



CcrAgentUpdated object{ type: "ccr\_agent\_updated", actor, agent\_id, 11 more }

A Claude Code agent's configuration was updated. Also emitted with updated\_fields ["is\_virtual"] alone when an auto-provisioned agent is promoted to a configured one, whether by an update request targeting it or by binding an agent proxy profile to it.



CcrChannelManagerAdded object{ type: "ccr\_channel\_manager\_added", actor, agent\_id, 7 more }

An org owner/admin assigned an organization member to manage the Claude-in-Slack configuration of one Slack channel.



CcrChannelManagerRemoved object{ type: "ccr\_channel\_manager\_removed", actor, agent\_id, 7 more }

An org owner/admin removed an organization member's assignment to manage the Claude-in-Slack configuration of one Slack channel.



CcrCrossSessionMessageAccepted object{ type: "ccr\_cross\_session\_message\_accepted", actor, message\_id, 6 more }

A message from one of a user's Claude Code cloud sessions was accepted into another of the same user's sessions that requires a trusted device. A cloud session has no device, so the server checked that the sending session requires a trusted device too. The message text is not recorded.



CcrRoleChannelAssignmentDeleted object{ type: "ccr\_role\_channel\_assignment\_deleted", actor, previous\_channel\_count, 5 more }

CcrRoleChannelAssignmentDeleted is emitted when an org owner/admin removes an RBAC role's channel assignment row (the role reverts to granting zero channels).



CcrRoleChannelAssignmentUpdated object{ type: "ccr\_role\_channel\_assignment\_updated", actor, channel\_count, 7 more }

CcrRoleChannelAssignmentUpdated is emitted when an org owner/admin sets or replaces the list of Slack channels an RBAC role's holders may configure via the delegated Claude-in-Slack channel-manage surface.



CcrSessionCreated object{ type: "ccr\_session\_created", actor, session\_id, 6 more }

A Claude Code session was created. A session is one coding interaction with Claude.



CcrSessionDeleted object{ type: "ccr\_session\_deleted", actor, session\_id, 4 more }

A Claude Code session was deleted.



CcrSessionFeedbackSubmitted object{ type: "ccr\_session\_feedback\_submitted", actor, session\_id, 4 more }

A user sent feedback on a Claude Code session to Anthropic with part of the session's transcript, or with the ID of a model response in it; not every such report produces this activity.



CcrSessionFileAdded object{ type: "ccr\_session\_file\_added", actor, session\_id, 6 more }

A user added a file to a Claude Code session; not every file added to a session produces this activity.



CcrSessionTagsUpdated object{ type: "ccr\_session\_tags\_updated", actor, session\_id, 6 more }

The tags on a Claude Code session were changed: a value was set or changed for some tag keys, or removed for others.



CcrSessionUpdated object{ type: "ccr\_session\_updated", actor, session\_id, 5 more }

A Claude Code session's settings were updated.



CcrSlackChannelJoined object{ type: "ccr\_slack\_channel\_joined", actor, slack\_channel\_id, 5 more }

Claude's Slack app joined a public Slack channel at an organization administrator's request.



ClaudeChatSettingsUpdated object{ type: "claude\_chat\_settings\_updated", actor, claude\_chat\_id, 5 more }

User updated the settings for a conversation.



ClaudeChatSnapshotCreated object{ type: "claude\_chat\_snapshot\_created", actor, claude\_chat\_id, 5 more }

User created/shared a chat snapshot.



ClaudeChatSnapshotDeleted object{ type: "claude\_chat\_snapshot\_deleted", actor, claude\_chat\_snapshot\_id, 5 more }

User deleted/unshared a chat snapshot.



ClaudeChatSnapshotViewed object{ type: "claude\_chat\_snapshot\_viewed", actor, claude\_chat\_snapshot\_id, 5 more }

User viewed a chat snapshot (authenticated or public/unauthenticated).



ClaudeArtifactConnectorShareCreated object{ type: "claude\_artifact\_connector\_share\_created", action, actor, 7 more }

A member turned on Live sharing for one of their connectors on an artifact. The calls they approved run with their access when other people view the artifact, as the organization's sharing settings allow. Results can be saved in the artifact.



ClaudeArtifactConnectorShareRevoked object{ type: "claude\_artifact\_connector\_share\_revoked", actor, claude\_artifact\_id, 7 more }

A member's share of a connector (MCP server) on an artifact was revoked, so the artifact no longer runs that connector's calls with the member's access; the actor is whoever revoked it, or the system when the sharing member was found to have view access only. A share can also stop working, for a time or for good, with no such record: for example when the artifact is deleted (see claude\_published\_artifact\_deleted), when the member removes the connector or their account is removed, when the sharing member has not opened the artifact for a long time, when the sharing member no longer has direct access to the artifact, or when an administrator turns Live sharing off.



ClaudeArtifactDuplicated object{ type: "claude\_artifact\_duplicated", actor, claude\_artifact\_id, 6 more }

A user duplicated an artifact they could view into a new artifact that they own. The actor is the user who created the copy; the source artifact is not modified.



ClaudeArtifactExternalSharingPermissionUpdated object{ type: "claude\_artifact\_external\_sharing\_permission\_updated", action, actor, 5 more }

An organization admin allowed one artifact to be shared outside the organization by link while the organization-wide external sharing setting was off, or revoked that permission.



ClaudeArtifactFolderCreated object{ type: "claude\_artifact\_folder\_created", actor, claude\_artifact\_folder\_id, 5 more }

A folder for artifacts was created, inside another folder or in none.



ClaudeArtifactFolderMoved object{ type: "claude\_artifact\_folder\_moved", actor, claude\_artifact\_folder\_id, 12 more }

A folder for artifacts was moved into, out of or between other folders, by its owner or by someone else, whether or not a folder is shared; the artifacts and folders inside it moved with it and were not recorded as moves of their own.



ClaudeArtifactInviteAccepted object{ type: "claude\_artifact\_invite\_accepted", actor, claude\_artifact\_id, 8 more }

Someone outside the organization signed in with a verified account and accepted an invitation to an artifact, and can now open it; recorded in the artifact owner's organization. The person who accepted is identified by `invitee_user_id`.



ClaudeArtifactInviteCreated object{ type: "claude\_artifact\_invite\_created", actor, claude\_artifact\_id, 7 more }

A member invited (or re-invited) an email address outside the organization to an artifact; recorded in the artifact owner's organization with the inviting member as the actor.



ClaudeArtifactInviteRevoked object{ type: "claude\_artifact\_invite\_revoked", actor, claude\_artifact\_id, 8 more }

A member withdrew an invitation to an artifact for someone outside the organization, removing any access that invitation had granted; recorded in the artifact owner's organization with that member as the actor.



ClaudeArtifactInviteRoleUpdated object{ type: "claude\_artifact\_invite\_role\_updated", actor, claude\_artifact\_id, 9 more }

A member changed the access level of an email invitation to an artifact for someone outside the organization, whether the invitation was still pending or had been accepted; recorded in the artifact owner's organization with that member as the actor.



ClaudeArtifactListingLockUpdated object{ type: "claude\_artifact\_listing\_lock\_updated", action, actor, 5 more }

An organization admin locked an artifact as unlisted, so that its owner cannot list it again, or removed the lock. A lock does not change who can open the artifact.



ClaudeArtifactMoved object{ type: "claude\_artifact\_moved", actor, claude\_artifact\_id, 11 more }

An artifact was moved into, out of or between folders, by its owner or by someone else, whether or not a folder is shared; an artifact that leaves its folder as part of another event, such as its own deletion or the erasure of an account, might not be recorded as a move.



ClaudeArtifactOrganizationPinUpdated object{ type: "claude\_artifact\_organization\_pin\_updated", action, actor, 6 more }

An artifact was pinned so that members see it first among the organization's shared artifacts, or the pin was removed. Pinning does not change who can open the artifact.



ClaudeArtifactSentToPartner object{ type: "claude\_artifact\_sent\_to\_partner", actor, claude\_artifact\_id, 9 more }

A member sent an export of an artifact to a partner application ("Send to …" on the artifact; a partner is a third-party application listed in Claude's connector directory): a file exported from the artifact was made available over a temporary link for the chosen partner to fetch. One activity is recorded per send, in the artifact owner's organization with the sending member as actor, whether or not the partner then retrieved the file; the partner's own import of the file is not part of this record. The file's name and contents are not recorded.



ClaudeArtifactTypeDefaultUpdated object{ type: "claude\_artifact\_type\_default\_updated", action, actor, 7 more }

An organization's default artifact for an artifact type (for example, its default design system) was set or cleared. Neither artifact named is itself modified.



ClaudeArtifactTypePinUpdated object{ type: "claude\_artifact\_type\_pin\_updated", action, actor, 6 more }

An artifact was pinned or unpinned for an artifact type (for example, a design system was pinned so every member sees it in their picker). Neither artifact named is itself modified, and pinning does not change who can open it.



ClaudeChatAccessFailed object{ type: "claude\_chat\_access\_failed", actor, claude\_chat\_id, 4 more }

A user was denied access to a Claude.ai chat conversation.



ClaudeChatCreated object{ type: "claude\_chat\_created", actor, claude\_chat\_id, 5 more }

User created a chat.



ClaudeChatDeleted object{ type: "claude\_chat\_deleted", actor, claude\_chat\_id, 5 more }

A Claude.ai chat conversation was deleted.



ClaudeChatDeletionFailed object{ type: "claude\_chat\_deletion\_failed", actor, claude\_chat\_id, 4 more }

A request to delete a Claude.ai chat conversation failed.



ClaudeChatSyncSourceCreated object{ type: "claude\_chat\_sync\_source\_created", actor, claude\_chat\_sync\_source\_id, 6 more }

A sync source was connected for syncing external content into Claude chats.



ClaudeChatSyncSourceDeleted object{ type: "claude\_chat\_sync\_source\_deleted", actor, claude\_chat\_sync\_source\_id, 5 more }

A sync source was disconnected from Claude chats.



ClaudeChatSyncSourceUpdated object{ type: "claude\_chat\_sync\_source\_updated", actor, claude\_chat\_sync\_source\_id, 7 more }

A Claude chat sync source's configuration was updated.



ClaudeChatTagsUpdated object{ type: "claude\_chat\_tags\_updated", actor, claude\_chat\_id, 6 more }

The tags on a chat were changed: a value was set or changed for some tag keys, or removed for others.



ClaudeChatUpdated object{ type: "claude\_chat\_updated", actor, claude\_chat\_id, 6 more }

A chat's metadata, such as its name or model, was updated.



ClaudeChatViewed object{ type: "claude\_chat\_viewed", actor, claude\_chat\_id, 5 more }

A user viewed a Claude.ai chat conversation.



ClaudeCodeApprovalsOrgPolicyUpdated object{ type: "claude\_code\_approvals\_org\_policy\_updated", actor, enabled, 8 more }

An admin changed the organization policy setting of Claude Approvals for one GitHub organization: whether its policy applies, or which repository holds it.



ClaudeCodeApprovalsOrgSettingsUpdated object{ type: "claude\_code\_approvals\_org\_settings\_updated", actor, enabled, 4 more }

Claude Approvals was set to on or off for the whole Claude organization. When the actor is a person, that person set it in the organization's settings. With a `system_actor`, a policy file in one of the organization's repositories turned it on. With an `anthropic_actor`, Anthropic staff turned it off. These last two happen only where the organization had no saved value.



ClaudeCodeCredentialRevoked object{ type: "claude\_code\_credential\_revoked", actor, credential\_type, 11 more }

A Claude Code credential (runner pool key, agent proxy key, runner token, or session token) was revoked. The credential itself is never recorded.



ClaudeCodeReviewConfigUpdated object{ type: "claude\_code\_review\_config\_updated", actor, enabled, 19 more }

Claude Code Review configuration was enabled/disabled for an org.



ClaudeCodeReviewPromoEnrolled object{ type: "claude\_code\_review\_promo\_enrolled", actor, promo\_id, 5 more }

An organization admin enrolled the organization in a Claude Code Review promotion, for example by claiming promotional credits.



ClaudeCodeReviewRepositoryAdded object{ type: "claude\_code\_review\_repository\_added", actor, config\_id, 7 more }

A repository was added to org-level Claude Code Review configuration.



ClaudeCodeReviewRepositoryRemoved object{ type: "claude\_code\_review\_repository\_removed", actor, config\_id, 6 more }

A repository was removed from org-level Claude Code Review configuration.



ClaudeCodeReviewRepositoryUpdated object{ type: "claude\_code\_review\_repository\_updated", actor, config\_id, 14 more }

A Claude Code Review repository configuration was updated.



ClaudeCodeRunnerDeleted object{ type: "claude\_code\_runner\_deleted", actor, runner\_id, 5 more }

A self-hosted runner was forcibly removed from its pool. Sessions assigned to the runner were returned to the pool queue, unless a session had already been requeued repeatedly, in which case it was marked stuck instead of being requeued again.



ClaudeCodeRunnerPoolCreated object{ type: "claude\_code\_runner\_pool\_created", actor, display\_name, 5 more }

A self-hosted runner pool for Claude Code was created.



ClaudeCodeRunnerPoolDeleted object{ type: "claude\_code\_runner\_pool\_deleted", actor, runner\_pool\_id, 5 more }

A self-hosted runner pool was deleted.



ClaudeCodeRunnerPoolProxyKeyMinted object{ type: "claude\_code\_runner\_pool\_proxy\_key\_minted", actor, jti, 6 more }

An administrator minted an agent proxy key for a self-hosted runner pool: a key a customer-run agent proxy trades for short-lived proxy tokens. It cannot register runners. The key itself is never recorded.



ClaudeCodeRunnerPoolSecretMinted object{ type: "claude\_code\_runner\_pool\_secret\_minted", actor, jti, 7 more }

A registration key for a self-hosted runner pool was minted. Runners present this key to join the pool. The key itself is never recorded.



ClaudeCodeRunnerPoolSessionQueueUpdated object{ type: "claude\_code\_runner\_pool\_session\_queue\_updated", action, actor, 7 more }

An admin changed a session's position in its self-hosted runner pool's queue: requeued it onto a different runner, dismissed it from the queue, or re-admitted it for another runner provisioning attempt.



ClaudeCodeRunnerPoolUpdated object{ type: "claude\_code\_runner\_pool\_updated", actor, display\_name, 6 more }

A self-hosted runner pool's settings were updated.



ClaudeCodeSecurityCenterConfigUpdated object{ type: "claude\_code\_security\_center\_config\_updated", actor, enabled, 5 more }

Claude Code Security Center scanning was enabled/disabled for an org.



ClaudeCodeSecurityScanCancelled object{ type: "claude\_code\_security\_scan\_cancelled", actor, scan\_project\_id, 5 more }

In-flight Claude Code Security scans were cancelled for a project.



ClaudeCodeSecurityScanCreated object{ type: "claude\_code\_security\_scan\_created", actor, scan\_id, 5 more }

A Claude Code Security scan was started.



ClaudeCodeSecurityScanProjectMemberUpdated object{ type: "claude\_code\_security\_scan\_project\_member\_updated", action, actor, 8 more }

A person's access to a Claude Code Security scan project was granted, changed, or revoked.



ClaudeCodeSecurityScanProjectUpdated object{ type: "claude\_code\_security\_scan\_project\_updated", action, actor, 7 more }

A Claude Code Security scan project was archived, unarchived, created, or migrated to a new product experience, or a user paused the project's scheduled scanning, unpaused it, lifted a billing pause on it, or changed the project's settings.



ClaudeCodeSecurityScanProjectVisibilityUpdated object{ type: "claude\_code\_security\_scan\_project\_visibility\_updated", action, actor, 7 more }

A Claude Code Security scan project was shared with the organization or made private.



ClaudeCodeSecurityScanRunUpdated object{ type: "claude\_code\_security\_scan\_run\_updated", action, actor, 5 more }

A single Claude Code Security scan run was archived, unarchived, or resumed after a billing pause.



ClaudeCodeSecurityScanScheduleDeleted object{ type: "claude\_code\_security\_scan\_schedule\_deleted", actor, scan\_project\_id, 4 more }

A recurring scan schedule was deleted for a Claude Code Security project.



ClaudeCodeSecurityScanScheduleUpdated object{ type: "claude\_code\_security\_scan\_schedule\_updated", actor, cadence, 5 more }

A recurring scan schedule was set or replaced for a Claude Code Security project.



ClaudeCodeSecurityVulnerabilityDeleted object{ type: "claude\_code\_security\_vulnerability\_deleted", actor, scan\_id, 5 more }

A Claude Code Security vulnerability finding was permanently deleted.



ClaudeCodeSecurityVulnerabilityFixSessionCreated object{ type: "claude\_code\_security\_vulnerability\_fix\_session\_created", actor, scan\_id, 8 more }

A Claude Code remediation session was created for a Claude Code Security vulnerability finding.



ClaudeCodeSecurityVulnerabilityUpdated object{ type: "claude\_code\_security\_vulnerability\_updated", action, actor, 6 more }

A Claude Code Security vulnerability finding was dismissed, restored, marked fixed, or reopened.



ClaudeCodeSecurityWebhookCreated object{ type: "claude\_code\_security\_webhook\_created", actor, url, 6 more }

A Claude Code Security outbound webhook was created.



ClaudeCodeSecurityWebhookDeleted object{ type: "claude\_code\_security\_webhook\_deleted", actor, webhook\_id, 5 more }

A Claude Code Security outbound webhook was deleted.



ClaudeCodeSecurityWebhookSecretUpdated object{ type: "claude\_code\_security\_webhook\_secret\_updated", actor, webhook\_id, 5 more }

The HMAC signing secret for a Claude Code Security webhook was rotated.



ClaudeCodeSecurityWebhookUpdated object{ type: "claude\_code\_security\_webhook\_updated", actor, webhook\_id, 5 more }

A Claude Code Security outbound webhook was updated.



ClaudeCodeTeamMemoryACLUpdated object{ type: "claude\_code\_team\_memory\_acl\_updated", action, actor, 7 more }

An RBAC group was added to or removed from the Claude Code team-memory ACL.



ClaudeCodeTeamMemoryUpdated object{ type: "claude\_code\_team\_memory\_updated", actor, deleted\_all, 12 more }

Claude Code team memory shared with the organization was updated.



ClaudeCodeTeamOnboardingGuideUpdated object{ type: "claude\_code\_team\_onboarding\_guide\_updated", action, actor, 9 more }

A Claude Code team onboarding guide was created, updated, or deleted.



ClaudeCodeUsageDataDeleted object{ type: "claude\_code\_usage\_data\_deleted", actor, id, 3 more }

All of the organization's Claude Code usage data was deleted from its usage analytics.



ClaudeCodeUserMarketplacesUpdated object{ type: "claude\_code\_user\_marketplaces\_updated", actor, deleted\_all, 10 more }

A user's Claude Code plugin marketplace selections were updated on Anthropic servers.



ClaudeCodeUserMemoryUpdated object{ type: "claude\_code\_user\_memory\_updated", actor, deleted\_all, 11 more }

A user's synced private Claude Code memory was updated or deleted on Anthropic servers.



ClaudeCodeUserPluginsUpdated object{ type: "claude\_code\_user\_plugins\_updated", actor, deleted\_all, 10 more }

A user's Claude Code plugin selections — which plugins are installed and enabled — were updated on Anthropic servers.



ClaudeCodeUserSettingsUpdated object{ type: "claude\_code\_user\_settings\_updated", actor, deleted\_all, 10 more }

A user's synced Claude Code settings were updated or deleted on Anthropic servers.



ClaudeDesktopDeploymentConfigurationUpdated object{ type: "claude\_desktop\_deployment\_configuration\_updated", actor, provider, 9 more }

An administrator created or replaced the organization's Claude Desktop deployment configuration, which tells members' desktop apps which inference provider to use and which desktop policies apply; the event records the resulting provider, status and version, which endpoint settings changed and the host names they pointed at before and after, which settings that run or read something on members' machines changed, and which non-URL provider / project / account / client settings changed -- not the configuration content.



ClaudeDirectoryCaseCreated object{ type: "claude\_directory\_case\_created", actor, case\_id, 5 more }

A member of the organization opened a case in the Claude directory, such as a request for Verified status or an appeal of a directory decision.



ClaudeDirectoryCaseReplied object{ type: "claude\_directory\_case\_replied", actor, case\_id, 5 more }

A member of the organization replied to one of the organization's open cases in the Claude directory.



ClaudeDirectoryDomainAdded object{ type: "claude\_directory\_domain\_added", actor, domain, 4 more }

An organization added a domain name it intends to prove it controls; this is separate from the organization's email domains.



ClaudeDirectoryDomainChecked object{ type: "claude\_directory\_domain\_checked", actor, domain, 7 more }

A check was made of whether an organization controls a domain name it added; this is separate from the organization's email domains.



ClaudeDirectoryDomainRemoved object{ type: "claude\_directory\_domain\_removed", actor, domain, 4 more }

An organization removed a domain name it had added; this is separate from the organization's email domains. Also recorded when an organization adds again a domain name that it did not prove in the time allowed: the name is removed and added anew, so a `claude_directory_domain_added` record for the same name is created just after this one.



ClaudeEnterpriseUpgradeCreditUpdated object{ type: "claude\_enterprise\_upgrade\_credit\_updated", action, actor, 4 more }

An organization admin cancelled, or turned back on, the monthly usage credit the organization receives for upgrading from the Team plan to the Enterprise plan, together with the recurring monthly charge that accompanies it.



ClaudeFileAccessFailed object{ type: "claude\_file\_access\_failed", actor, claude\_file\_id, 7 more }

A user was denied access to a file in Claude.ai.



ClaudeFileExported object{ type: "claude\_file\_exported", actor, export\_destination, 12 more }

A file was exported from Claude to an external storage destination, or a person used a Claude app to download a file from the sandbox of a chat, their own or one shared with them. Downloading several files at once is one activity. A file downloaded by its file ID is recorded as `claude_file_viewed` instead.



ClaudeFileImported object{ type: "claude\_file\_imported", actor, mcp\_server\_id, 8 more }

Claude downloaded a file, or part of one, from a connector.



ClaudeFileTextExtracted object{ type: "claude\_file\_text\_extracted", actor, purview\_sensitivity\_labels, 4 more }

Text was extracted from a file that a user added, and the file had a Microsoft Purview sensitivity label.



ClaudeFileViewed object{ type: "claude\_file\_viewed", actor, claude\_file\_id, 7 more }

A user viewed a file in Claude.ai.



ClaudeInsightsAttributionSettingUpdated object{ type: "claude\_insights\_attribution\_setting\_updated", actor, id, 5 more }

An organization admin set the organization's setting that allows Smart Reports to be opened in the rendering that attributes findings to individual, identified members (off: no member can open that rendering). Every write is recorded, so the two values are equal when the setting was written with the value it already had.



ClaudeInsightsReportArchived object{ type: "claude\_insights\_report\_archived", actor, report\_id, 4 more }

A Smart Report was archived, hiding it from the organization's default report list, by an organization admin or by the delegate who ran it (a member the organization allowed to run reports on a limited scope).



ClaudeInsightsReportAttributionViewed object{ type: "claude\_insights\_report\_attribution\_viewed", actor, report\_id, 5 more }

A Smart Report was viewed or downloaded with its usage findings attributed to individual, identified members of the organization (rather than in the default rendering, which identifies no member), one session it lists was inspected from that attributed rendering, or an organization admin was shown which members one of its recommendations suggests.



ClaudeInsightsReportDeleted object{ type: "claude\_insights\_report\_deleted", actor, report\_id, 5 more }

An archived Smart Report was permanently deleted, by an organization admin or by the delegate who ran it (a member the organization allowed to run reports on a limited scope): its document was removed; purge\_confirmed says whether it was also removed from the organization's report list.



ClaudeInsightsReportFeedbackSubmitted object{ type: "claude\_insights\_report\_feedback\_submitted", actor, report\_id, 4 more }

Feedback was submitted on a Smart Report by an organization admin, by the delegate who ran it (a member the organization allowed to run reports on a limited scope), or by a member it was shared with. The event records which report was rated, not the ratings themselves or the member's written comment.



ClaudeInsightsReportRenamed object{ type: "claude\_insights\_report\_renamed", actor, report\_id, 4 more }

A Smart Report was renamed, by an organization admin or by the delegate who ran it (a member the organization allowed to run reports on a limited scope).



ClaudeInsightsReportSharingUpdated object{ type: "claude\_insights\_report\_sharing\_updated", actor, attributed\_view\_allowed, 7 more }

An organization admin, or the delegate who ran the report (a member the organization allowed to run reports on a limited scope), changed who a Smart Report is shared with: the organization members who may open the report by link, and whether they may open the rendering that attributes findings to individual members.



ClaudeInsightsReportTemplateCreated object{ type: "claude\_insights\_report\_template\_created", actor, template\_id, 4 more }

An organization admin saved a new Smart Reports template that reports can be started from.



ClaudeInsightsReportTemplateDeleted object{ type: "claude\_insights\_report\_template\_deleted", actor, template\_id, 4 more }

An organization admin permanently deleted one of the organization's Smart Reports templates; reports already started from it are kept.



ClaudeInsightsReportTemplateUpdated object{ type: "claude\_insights\_report\_template\_updated", actor, template\_id, 5 more }

An organization admin saved changes to one of the organization's Smart Reports templates.



ClaudeInsightsReportTriggered object{ type: "claude\_insights\_report\_triggered", actor, report\_id, 14 more }

A Smart Report was triggered by an organization admin, or by a delegate: a member the organization allowed to run reports on a limited scope. A Smart Report is an aggregate analysis of the organization's usage over a date range, optionally scoped to one or more directory groups, to a directory attribute's values, or to product surfaces.



ClaudeInsightsReportUnarchived object{ type: "claude\_insights\_report\_unarchived", actor, report\_id, 4 more }

An archived Smart Report was restored to the organization's default report list, by an organization admin or by the delegate who ran it (a member the organization allowed to run reports on a limited scope).



ClaudeInsightsReportViewed object{ type: "claude\_insights\_report\_viewed", actor, report\_id, 5 more }

A Smart Report was viewed or downloaded in its default rendering, which identifies no member of the organization (viewing or downloading the rendering that attributes findings to individual members is recorded as a separate activity).



ClaudeInsightsResourceAccessUpdated object{ type: "claude\_insights\_resource\_access\_updated", account\_id, actor, 10 more }

Which directory groups, or which values of one directory attribute, a member may run Smart Reports on (the member's delegated scope) changed: an organization admin set or revoked it, or Smart Reports itself (a system actor) revoked it when the member left the organization.



ClaudePluginArchiveAccessed object{ type: "claude\_plugin\_archive\_accessed", actor, marketplace\_id, 7 more }

A version archive of a member-owned plugin, containing that member's own files, was downloaded.



ClaudePluginDownloaded object{ type: "claude\_plugin\_downloaded", actor, marketplace\_id, 7 more }

The archive of the plugin version a member was served was downloaded to install or update the plugin in one of the member's Claude apps (Claude in the browser, the Claude desktop app, Claude Code, or a cloud session). Recorded when the member explicitly installs, updates or downloads the plugin (user\_action), and when a fetch creates the member's install record for the plugin — its first delivery to them, whether a background sync of a plugin distributed to them or their own first install, which then carries both records (first\_delivery). A plugin the member enabled in Claude is on the feed as claude\_plugin\_enabled and its later delivery by a client's background sync is not recorded again; nor are re-syncs, or fetches that only display the plugin's files in the browser.



ClaudePluginListedWebRequestSitesAccepted object{ type: "claude\_plugin\_listed\_web\_request\_sites\_accepted", actor, marketplace\_id, 8 more }

The new sites in a plugin version were accepted for the organization by an admin, so Claude can reach them.



ClaudePluginSecurityScanOverrideUpdated object{ type: "claude\_plugin\_security\_scan\_override\_updated", action, actor, 13 more }

An administrator allowed a plugin version despite its security scan's verdict, or that allowance was revoked.



ClaudePluginServedVersionUpdated object{ type: "claude\_plugin\_served\_version\_updated", actor, marketplace\_id, 8 more }

A plugin's served version was updated: an administrator or the owner chose a version, a saved or synchronized version became the served version, or an accepted library submission was published into the plugin.



ClaudePluginVersionCreated object{ type: "claude\_plugin\_version\_created", actor, is\_initial\_version, 9 more }

A new version of a plugin was created.



ClaudeProjectSyncSourceCreated object{ type: "claude\_project\_sync\_source\_created", actor, claude\_project\_id, 7 more }

A sync source was connected to a Claude project's knowledge base.



ClaudeProjectSyncSourceDeleted object{ type: "claude\_project\_sync\_source\_deleted", actor, claude\_project\_id, 6 more }

A sync source was disconnected from a Claude project's knowledge base.



ClaudeProjectSyncSourceUpdated object{ type: "claude\_project\_sync\_source\_updated", actor, claude\_project\_id, 8 more }

A Claude project sync source's configuration was updated.



ClaudeProjectTagKeyCreated object{ type: "claude\_project\_tag\_key\_created", actor, claude\_project\_tag\_key\_id, 4 more }

A tag key for Claude projects, such as a cost code, was created.



ClaudeProjectTagKeyUpdated object{ type: "claude\_project\_tag\_key\_updated", action, actor, 8 more }

A tag key for Claude projects was archived or made active again, its setting for asking for a value on new projects or for allowing the key on chats and sessions was changed, or it was switched between accepting any value and accepting only values from its list.



ClaudeProjectTagKeyValuesUpdated object{ type: "claude\_project\_tag\_key\_values\_updated", actor, added\_count, 7 more }

Values were added to, put back on or archived from the list of values a tag key for Claude projects accepts.



ClaudeProjectTagsUpdated object{ type: "claude\_project\_tags\_updated", actor, claude\_project\_id, 6 more }

The tags on a Claude project were changed: a value was set or changed for some tag keys, or removed for others.



ClaudePublishedArtifactRestored object{ type: "claude\_published\_artifact\_restored", actor, claude\_published\_artifact\_id, 4 more }

A published artifact that Anthropic had unpublished was made available again by Anthropic, reversing any `claude_published_artifact_deleted` activity recorded for it.



ClaudeSecurityAccessTokenCreated object{ type: "claude\_security\_access\_token\_created", actor, token\_id, 5 more }

A user created a personal access token for the Claude Security API.



ClaudeSecurityAccessTokenRevoked object{ type: "claude\_security\_access\_token\_revoked", actor, token\_id, 4 more }

A user revoked one of their personal access tokens for the Claude Security API. Some revocations are not recorded, such as those made outside Claude Security.



ClaudeSecurityFindingDeleted object{ type: "claude\_security\_finding\_deleted", actor, finding\_id, 6 more }

A Claude Security finding was permanently deleted by a user.



ClaudeSecurityFindingUpdated object{ type: "claude\_security\_finding\_updated", action, actor, 8 more }

A Claude Security finding was resolved or reopened by a user, or by an automated Claude Security process (a system actor whose service field names the process).



ClaudeSecurityKnowledgeDocumentCreated object{ type: "claude\_security\_knowledge\_document\_created", actor, memory\_id, 8 more }

A knowledge document was created in a Claude Security scan project.



ClaudeSecurityKnowledgeDocumentDeleted object{ type: "claude\_security\_knowledge\_document\_deleted", actor, memory\_id, 8 more }

A knowledge document was deleted from a Claude Security scan project.



ClaudeSecurityKnowledgeDocumentUpdated object{ type: "claude\_security\_knowledge\_document\_updated", actor, memory\_id, 9 more }

A Claude Security scan project's knowledge document, such as its threat model, was changed.



ClaudeSecurityKnowledgeDocumentVersionRestored object{ type: "claude\_security\_knowledge\_document\_version\_restored", actor, memory\_id, 9 more }

An earlier version of a Claude Security scan project's knowledge document, such as its threat model, was written back as the document's newest version.



ClaudeSecurityScanProjectAssetAdded object{ type: "claude\_security\_scan\_project\_asset\_added", actor, asset\_id, 7 more }

A repository was added to a Claude Security scan project.



ClaudeSecurityScanProjectAssetRemoved object{ type: "claude\_security\_scan\_project\_asset\_removed", actor, asset\_id, 7 more }

A repository was removed from a Claude Security scan project.



ClaudeSecurityScanProjectAssetUpdated object{ type: "claude\_security\_scan\_project\_asset\_updated", actor, asset\_id, 8 more }

A repository's scan settings, such as its branch or directories, were changed in a Claude Security scan project.



ClaudeSecurityScanProjectOwnershipTransferred object{ type: "claude\_security\_scan\_project\_ownership\_transferred", actor, new\_owner\_id, 8 more }

Ownership of a Claude Security scan project was transferred to a member of the organization.



ClaudeSkillAutoDisabled object{ type: "claude\_skill\_auto\_disabled", actor, reason, 9 more }

A skill that had been turned on for a member automatically was turned off for them automatically, not by the member; reason says why.



ClaudeSkillAutoEnabled object{ type: "claude\_skill\_auto\_enabled", actor, trigger, 11 more }

A skill was turned on for a member automatically, not by the member; trigger gives the cause, such as another member sharing an eligible skill with them.



ClaudeSkillDownloaded object{ type: "claude\_skill\_downloaded", actor, download\_kind, 11 more }

A member explicitly downloaded a skill's files to their device: the Download action in Claude, a single file saved from the skill viewer, or an install they asked one of their Claude apps for. Background syncs to the Claude apps, viewing a skill in the app and services reading a skill on the member's behalf are not recorded.



ClaudeSkillSecurityScanOverrideUpdated object{ type: "claude\_skill\_security\_scan\_override\_updated", action, actor, 12 more }

An administrator allowed a skill version despite its security scan's verdict, or that allowance was revoked.



ClaudeSkillServedVersionUpdated object{ type: "claude\_skill\_served\_version\_updated", actor, scope, 10 more }

A skill's served version, the version that members get, was updated: an administrator or the owner chose a version, a saved version became the served version, or an accepted library submission was published into the skill. A new version that is served as soon as it is saved may appear only as claude\_skill\_version\_created.



ClaudeSkillVersionCreated object{ type: "claude\_skill\_version\_created", actor, scope, 8 more }

A new version of a skill was created.



ClaudeSurveyClosed object{ type: "claude\_survey\_closed", actor, survey\_id, 4 more }

An organization admin closed an in-app survey before its end date, ending the collection of responses; a survey that reaches its end date records no event.



ClaudeSurveyCreated object{ type: "claude\_survey\_created", actor, all\_members, 9 more }

An organization admin launched an in-app survey to its chosen audience, opening it immediately or at a scheduled start time.



ClaudeSurveyDeleted object{ type: "claude\_survey\_deleted", actor, response\_count, 5 more }

An organization admin permanently deleted a closed in-app survey together with every response collected for it.



ClaudeSurveyResponseSubmitted object{ type: "claude\_survey\_response\_submitted", actor, survey\_id, 4 more }

A member submitted their response to an in-app survey run by their organization; the record omits the response content, and a retried submission can produce more than one record for the same response.



ClaudeSurveyResponsesExported object{ type: "claude\_survey\_responses\_exported", actor, response\_count, 5 more }

An organization admin downloaded a survey's responses as a CSV file, one row per response with the member's email address (blank if it is no longer available, for example because they left the organization), the groups, department and cost center they were invited through, the product they answered in, the submission time, and their answers.



ClaudeUserSeatTierUpdated object{ type: "claude\_user\_seat\_tier\_updated", actor, user\_email, 7 more }

An organization member's seat tier was changed. A null `previous_seat_tier` means the member previously had no seat assigned; a null `current_seat_tier` means the seat was removed.



CliPluginExecPolicyUpdated object{ type: "cli\_plugin\_exec\_policy\_updated", actor, cli\_name, 10 more }

Admin set or cleared the per-op permission ceiling for a plugin CLI.



ClaudeCommandCreated object{ type: "claude\_command\_created", actor, id, 5 more }

Command was created.



ClaudeCommandDeleted object{ type: "claude\_command\_deleted", actor, id, 5 more }

Command was deleted.



ClaudeCommandReplaced object{ type: "claude\_command\_replaced", actor, id, 5 more }

Command was replaced.



ComplianceAPIAccessed object{ type: "compliance\_api\_accessed", actor, request\_id, 8 more }

Logging event auto-generated for each compliance API request.



ComplianceReviewCaseResponded object{ type: "compliance\_review\_case\_responded", actor, case\_id, 5 more }

A customer's response closed a review case through the Compliance API.



CoworkSessionUpdated object{ type: "cowork\_session\_updated", actor, cowork\_session\_id, 5 more }

A Cowork session was updated.



DesignProjectArtifactPublished object{ type: "design\_project\_artifact\_published", actor, design\_project\_id, 7 more }

A Claude Design project's content was published as a claude.ai artifact, making a snapshot of one of its files viewable outside the project's sharing settings.



DesignProjectCreated object{ type: "design\_project\_created", actor, creation\_method, 7 more }

A Claude Design project was created.



DesignProjectDeleted object{ type: "design\_project\_deleted", actor, design\_project\_id, 4 more }

A Claude Design project was deleted.



DesignProjectMemberAdded object{ type: "design\_project\_member\_added", actor, design\_project\_id, 8 more }

A member was granted access to a Claude Design project.



DesignProjectMemberRemoved object{ type: "design\_project\_member\_removed", actor, design\_project\_id, 7 more }

A member's access to a Claude Design project was revoked.



DesignProjectMemberRoleUpdated object{ type: "design\_project\_member\_role\_updated", actor, design\_project\_id, 9 more }

A Claude Design project member's role was changed.



DesignProjectPublished object{ type: "design\_project\_published", actor, design\_project\_id, 5 more }

A Claude Design template or design system was published, making it discoverable by everyone in its organization.



DesignProjectSharingUpdated object{ type: "design\_project\_sharing\_updated", actor, design\_project\_id, 9 more }

A Claude Design project's link-sharing settings were changed — who the project's link works for, and what people opening it through the link may do. Access granted to individual members is reported separately (see design\_project\_member\_added).



DesignProjectStatementAccepted object{ type: "design\_project\_statement\_accepted", action, actor, 8 more }

A member at a HIPAA organization chose to move Claude Design projects to claude.ai artifacts after being shown a statement about the move.



DesignProjectUnpublished object{ type: "design\_project\_unpublished", actor, design\_project\_id, 5 more }

A Claude Design template or design system was unpublished, removing it from its organization's shared gallery.



DesignProjectUpdated object{ type: "design\_project\_updated", actor, design\_project\_id, 6 more }

A Claude Design project's metadata was updated.



DesignProjectVersionRestored object{ type: "design\_project\_version\_restored", actor, design\_project\_id, 5 more }

A Claude Design project's working tree was rolled back to a previously saved version, replacing its current files with that version's files.



DesignProjectViewed object{ type: "design\_project\_viewed", actor, design\_project\_id, 7 more }

A Claude Design project's content was read. The surface field records which kind of read — a project open, a full-content read, a single-file read, a saved-version read, or an export request. The actor is the reader.

This activity type is retired: project content reads are no longer
recorded. Events of this type may still appear in feeds for reads that
occurred while it was active.



DesignSystemsMigrationStarted object{ type: "design\_systems\_migration\_started", actor, design\_systems\_migration\_id, 6 more }

A member started a migration run that publishes Claude Design projects, of the types listed in project\_types, as claude.ai artifacts.



DesignSystemsMigrationStopRequested object{ type: "design\_systems\_migration\_stop\_requested", actor, design\_systems\_migration\_id, 4 more }

A member asked to stop a migration of Claude Design projects to claude.ai artifacts before it ended: from then on the migration starts publishing no further projects and does not interrupt any it is already publishing. Only an accepted request is recorded, and at most one for each migration.



DesktopExtensionAllowlisted object{ type: "desktop\_extension\_allowlisted", actor, extension\_id, 5 more }

A desktop extension was added to an org's allowlist.



DesktopExtensionBlocklisted object{ type: "desktop\_extension\_blocklisted", actor, extension\_id, 4 more }

A desktop extension was added to the global blocklist.



DesktopExtensionDeleted object{ type: "desktop\_extension\_deleted", actor, extension\_id, 5 more }

A desktop extension was deleted, either globally by an admin or org-scoped by an org owner.



DesktopExtensionRemovedFromAllowlist object{ type: "desktop\_extension\_removed\_from\_allowlist", actor, extension\_id, 4 more }

A desktop extension was removed from an org's allowlist.



DesktopExtensionUnblocked object{ type: "desktop\_extension\_unblocked", actor, extension\_id, 4 more }

A desktop extension was removed from the global blocklist.



DesktopExtensionUploaded object{ type: "desktop\_extension\_uploaded", actor, extension\_id, 6 more }

A desktop extension was uploaded, either globally by an admin or org-scoped by an org owner.



DesktopExtensionVersionUploaded object{ type: "desktop\_extension\_version\_uploaded", actor, extension\_id, 6 more }

A new version of an existing org-owned desktop extension was uploaded.



InferenceHooksConfigDeleted object{ type: "inference\_hooks\_config\_deleted", actor, id, 3 more }

Inference hooks configuration was removed for the organization.



InferenceHooksConfigUpdated object{ type: "inference\_hooks\_config\_updated", actor, enabled, 24 more }

Inference hooks configuration was created or updated for the organization.



InferenceHooksSigningSecretGenerated object{ type: "inference\_hooks\_signing\_secret\_generated", actor, rotated, 4 more }

A request signing secret was generated for the organization's Inference hooks configuration.



DomainClaimCancelled object{ type: "domain\_claim\_cancelled", actor, domain\_claim\_id, 4 more }

A pending domain claim was cancelled before it took effect, so the personal accounts on the claimed domains will no longer be migrated or deactivated at its deadline.



DomainClaimDeadlineUpdated object{ type: "domain\_claim\_deadline\_updated", action, actor, 7 more }

The migration deadline of a pending domain claim was moved to a later or an earlier date by Anthropic staff or an automated process.



DomainClaimInitiated object{ type: "domain\_claim\_initiated", actor, id, 3 more }

Domain capture claim initiated over personal accounts on verified domains.



EndUserInviteRequested object{ type: "end\_user\_invite\_requested", actor, invitee\_email, 4 more }

Non-admin member submitted an invite request for a new org member.



EnvironmentArchived object{ type: "environment\_archived", actor, environment\_id, 4 more }

An environment was archived.



EnvironmentCreated object{ type: "environment\_created", actor, config, 5 more }

An environment was created.



EnvironmentDeleted object{ type: "environment\_deleted", actor, config, 5 more }

An environment was deleted.



EnvironmentTokenMinted object{ type: "environment\_token\_minted", actor, environment\_id, 7 more }

An environment access token, which the Claude Console calls an environment key, was generated.



EnvironmentTokenRevoked object{ type: "environment\_token\_revoked", actor, environment\_id, 6 more }

An environment access token, which the Claude Console calls an environment key, was revoked.



EnvironmentUpdated object{ type: "environment\_updated", actor, environment\_id, 5 more }

An environment was updated.



ExtraUsageBillingEnabled object{ type: "extra\_usage\_billing\_enabled", actor, id, 3 more }

Usage credit billing was enabled for an organization.



ExtraUsageCreditGranted object{ type: "extra\_usage\_credit\_granted", actor, id, 3 more }

A promotional usage credit grant was claimed.



ExtraUsageSpendLimitCreated object{ type: "extra\_usage\_spend\_limit\_created", actor, id, 8 more }

Usage credit spend limit was created.



ExtraUsageSpendLimitDeleted object{ type: "extra\_usage\_spend\_limit\_deleted", actor, id, 5 more }

Usage credit spend limit was deleted.



ExtraUsageSpendLimitIncreaseRequestApproved object{ type: "extra\_usage\_spend\_limit\_increase\_request\_approved", actor, id, 7 more }

A usage credit spend limit increase request was approved.



ExtraUsageSpendLimitIncreaseRequestDenied object{ type: "extra\_usage\_spend\_limit\_increase\_request\_denied", actor, id, 5 more }

A usage credit spend limit increase request was denied.



ExtraUsageSpendLimitUpdated object{ type: "extra\_usage\_spend\_limit\_updated", actor, id, 8 more }

Usage credit spend limit was updated.



ClaudeFileDeleted object{ type: "claude\_file\_deleted", actor, claude\_file\_id, 5 more }

A file was deleted.



ClaudeFileUploaded object{ type: "claude\_file\_uploaded", actor, claude\_file\_id, 9 more }

A file was uploaded.



GheConfigurationCreated object{ type: "ghe\_configuration\_created", actor, ghe\_configuration\_id, 7 more }

Admin created a GHE configuration.



GheConfigurationDeleted object{ type: "ghe\_configuration\_deleted", actor, ghe\_configuration\_id, 7 more }

Admin deleted a GHE configuration.



GheConfigurationUpdated object{ type: "ghe\_configuration\_updated", actor, ghe\_configuration\_id, 20 more }

Admin updated a GHE configuration. Previous/new field pairs are recorded only for settings that changed in the update; secret credentials are never recorded, only whether they were replaced.



GheUserConnected object{ type: "ghe\_user\_connected", actor, id, 4 more }

User connected to a GHE instance.



GheUserDisconnected object{ type: "ghe\_user\_disconnected", actor, id, 4 more }

User disconnected from a GHE instance.



GheWebhookSignatureInvalid object{ type: "ghe\_webhook\_signature\_invalid", actor, ghe\_configuration\_id, 4 more }

Webhook signature validation failed.



ClaudeGitHubIntegrationCreated object{ type: "claude\_github\_integration\_created", actor, integration\_id, 9 more }

A GitHub integration was enabled for the organization.



ClaudeGitHubIntegrationDeleted object{ type: "claude\_github\_integration\_deleted", actor, integration\_id, 8 more }

A GitHub integration was disabled for the organization.



ClaudeGitHubIntegrationUpdated object{ type: "claude\_github\_integration\_updated", actor, integration\_id, 6 more }

A GitHub integration's configuration was updated.



GitHubAppInstallationLinked object{ type: "github\_app\_installation\_linked", actor, github\_installation\_id, 7 more }

An installation of the Claude GitHub App or the Claude Approvals GitHub App (a GitHub organization or user account where the App is installed) was linked to the organization, letting the organization's Claude Code features act on that GitHub account's repositories through it.



GitHubAppInstallationUnlinked object{ type: "github\_app\_installation\_unlinked", actor, github\_installation\_id, 7 more }

An installation of the Claude GitHub App or the Claude Approvals GitHub App was unlinked from the organization, so the organization's Claude Code features can no longer act on that GitHub account's repositories through it.



GitHubAppLinkAllowlistUpdated object{ type: "github\_app\_link\_allowlist\_updated", actor, enabled, 6 more }

The organization's allowlist of GitHub accounts for the Claude GitHub App was turned on or off, or the accounts on it were changed.



GitHubTokenImport object{ type: "github\_token\_import", actor, result, 8 more }

A user attempted to import a personal GitHub access token for use with Claude Code. The `result` field indicates the outcome of the import (imported, rejected, or failed).



GitlabConfigurationCreated object{ type: "gitlab\_configuration\_created", actor, gitlab\_configuration\_id, 7 more }

An organization admin created a self-managed GitLab configuration for syncing plugin marketplaces.



GitlabConfigurationDeleted object{ type: "gitlab\_configuration\_deleted", actor, gitlab\_configuration\_id, 7 more }

An organization admin deleted a self-managed GitLab configuration.



GitlabConfigurationUpdated object{ type: "gitlab\_configuration\_updated", actor, gitlab\_configuration\_id, 13 more }

An organization admin updated a self-managed GitLab configuration. Previous/new field pairs are recorded only for settings that changed in the update; secret credentials are never recorded, only whether they were replaced.



ClaudeGdriveIntegrationCreated object{ type: "claude\_gdrive\_integration\_created", actor, integration\_id, 6 more }

A Google Drive integration was enabled for the organization.



ClaudeGdriveIntegrationDeleted object{ type: "claude\_gdrive\_integration\_deleted", actor, integration\_id, 5 more }

A Google Drive integration was disabled for the organization.



ClaudeGdriveIntegrationUpdated object{ type: "claude\_gdrive\_integration\_updated", actor, integration\_id, 5 more }

A Google Drive integration's configuration was updated.



GroupCreated object{ type: "group\_created", actor, group\_id, 5 more }

A group was created (RBAC admin or SCIM provisioning).



GroupDeleted object{ type: "group\_deleted", actor, group\_id, 4 more }

A group was deleted (RBAC admin or SCIM provisioning).



GroupListViewed object{ type: "group\_list\_viewed", actor, id, 3 more }

Admin viewed the list of RBAC groups.



GroupMemberAdded object{ type: "group\_member\_added", actor, group\_id, 5 more }

One or more members were added to a group.



GroupMemberAdditionFailed object{ type: "group\_member\_addition\_failed", actor, group\_id, 5 more }

A request to add members to a group failed. Some of the requested members may have been added before the failure.



GroupMemberListViewed object{ type: "group\_member\_list\_viewed", actor, group\_id, 4 more }

Admin viewed the members of an RBAC group.



GroupMemberRemovalFailed object{ type: "group\_member\_removal\_failed", actor, group\_id, 5 more }

A request to remove members from a group failed. Some of the requested members may have been removed before the failure.



GroupMemberRemoved object{ type: "group\_member\_removed", actor, group\_id, 5 more }

One or more members were removed from a group.



GroupProjectSharesRevoked object{ type: "group\_project\_shares\_revoked", actor, group\_id, 6 more }

An RBAC group's project shares in one organization were revoked in bulk.



GroupSkillSharesRevoked object{ type: "group\_skill\_shares\_revoked", actor, group\_id, 7 more }

An RBAC group's skill shares in one organization were revoked in bulk.



GroupUpdated object{ type: "group\_updated", actor, group\_id, 4 more }

A group was updated (RBAC admin or SCIM provisioning).



GroupViewed object{ type: "group\_viewed", actor, group\_id, 4 more }

A group was viewed.



GroupVisibilityUpdated object{ type: "group\_visibility\_updated", actor, group\_id, 6 more }

An RBAC group's visibility policy was updated.



InferenceHooksCircuitBreakerTripped object{ type: "inference\_hooks\_circuit\_breaker\_tripped", actor, fail\_mode, 6 more }

The organization's Inference hooks circuit breaker tripped automatically: calls to the organization's Inference hooks endpoint crossed a failure threshold, and inspection was suspended to protect live traffic. While tripped, requests are handled according to the organization's failure handling setting — allowed through uninspected (fail open) or rejected (fail closed) — and no per-request Inference hooks activities are recorded. Inspection turns back on by itself once the organization's Inference hooks endpoint returns a valid allow or deny answer to Anthropic's test request again, at least 3 minutes after the trip. An administrator can also end the tripped state by re-enabling Inference hooks inspection. If an administrator saves the Inference hooks settings after the trip (even without changing anything) or generates a new signing secret, inspection no longer turns back on by itself and stays off until an administrator re-enables it.



InferenceHooksRequestDenied object{ type: "inference\_hooks\_request\_denied", actor, id, 8 more }

Inference hooks inspection denied a request. The request was blocked.



InferenceHooksRequestFailedOpen object{ type: "inference\_hooks\_request\_failed\_open", actor, reason, 8 more }

A request proceeded without Inference hooks inspection because a verdict could not be obtained and the organization's Inference hooks configuration is set to fail open.



IntegrationUserConnected object{ type: "integration\_user\_connected", actor, id, 7 more }

User connected to an integration.



IntegrationUserDisconnected object{ type: "integration\_user\_disconnected", actor, id, 6 more }

User disconnected from an integration.



InvoiceCollectionMethodUpdated object{ type: "invoice\_collection\_method\_updated", actor, id, 4 more }

Invoice collection method was changed.



UserLoggedOut object{ type: "user\_logged\_out", actor, id, 3 more }

A user signed out of one or all sessions.



LtiLaunchInitiated object{ type: "lti\_launch\_initiated", actor, id, 3 more }

LTI launch was initiated.



LtiLaunchSuccess object{ type: "lti\_launch\_success", actor, id, 3 more }

LTI launch completed successfully.



LtiPlatformCreated object{ type: "lti\_platform\_created", actor, lti\_platform\_id, 5 more }

Anthropic staff created an LTI platform integration on behalf of an org.



LtiPlatformUpdated object{ type: "lti\_platform\_updated", actor, lti\_platform\_id, 5 more }

Anthropic staff updated an LTI platform integration on behalf of an org.



MagicLinkLoginFailed object{ type: "magic\_link\_login\_failed", actor, id, 3 more }

A magic link sign-in attempt failed.



MagicLinkLoginInitiated object{ type: "magic\_link\_login\_initiated", actor, id, 3 more }

A user requested a magic link sign-in email.



MagicLinkLoginSucceeded object{ type: "magic\_link\_login\_succeeded", actor, id, 5 more }

A user successfully signed in with a magic link email.



ManagedOrganizationSetupCompleted object{ type: "managed\_organization\_setup\_completed", actor, id, 3 more }

Managed (AWS Marketplace) organization setup was completed.



MarketplaceCreated object{ type: "marketplace\_created", actor, marketplace\_id, 6 more }

Admin created an organization marketplace.



MarketplaceDeleted object{ type: "marketplace\_deleted", actor, marketplace\_id, 4 more }

Admin deleted an organization marketplace.



MarketplaceManagerRoleAssigned object{ type: "marketplace\_manager\_role\_assigned", actor, marketplace\_id, 5 more }

Admin allowed an RBAC custom role to manage an organization plugin marketplace.



MarketplaceManagerRoleUnassigned object{ type: "marketplace\_manager\_role\_unassigned", actor, marketplace\_id, 5 more }

Admin stopped an RBAC custom role from managing an organization plugin marketplace.



MarketplaceUpdated object{ type: "marketplace\_updated", actor, marketplace\_id, 6 more }

Admin updated an organization marketplace.



MarketplaceWebhookDeleted object{ type: "marketplace\_webhook\_deleted", actor, marketplace\_id, 4 more }

Admin removed the GitHub push webhook for a marketplace.



MarketplaceWebhookProvisioned object{ type: "marketplace\_webhook\_provisioned", actor, marketplace\_id, 5 more }

Admin provisioned a GitHub push webhook for a marketplace.



McpDirectoryServerCreated object{ type: "mcp\_directory\_server\_created", actor, mcp\_directory\_server\_id, 4 more }

The organization created a draft MCP directory listing.



McpDirectoryServerDeleted object{ type: "mcp\_directory\_server\_deleted", actor, mcp\_directory\_server\_id, 4 more }

The organization deleted its MCP directory listing.



McpDirectoryServerPublished object{ type: "mcp\_directory\_server\_published", actor, mcp\_directory\_server\_id, 5 more }

The organization published its approved MCP directory listing.



McpDirectoryServerUpdated object{ type: "mcp\_directory\_server\_updated", action, actor, 6 more }

The organization changed its MCP directory listing.



McpServerCreated object{ type: "mcp\_server\_created", actor, mcp\_server\_id, 8 more }

An MCP server was added to the organization.



McpServerDeleted object{ type: "mcp\_server\_deleted", actor, mcp\_server\_id, 5 more }

An MCP server was removed from the organization.



McpServerManagedAuthIssuerRegistered object{ type: "mcp\_server\_managed\_auth\_issuer\_registered", actor, managed\_auth\_mode, 10 more }

An administrator asked an MCP server's authorization server to trust an identity issuer for the organization's enterprise managed authorization (auto-connect); the event is recorded whether the server accepted the request, refused it or gave no clear answer. Most attempts that ended before Claude tried to send the request, for example because the administrator declined at the authorization server's sign-in page, are not recorded, and rarely an attempt that got further may also go unrecorded.



McpServerManagedAuthTokenExchanged object{ type: "mcp\_server\_managed\_auth\_token\_exchanged", actor, managed\_auth\_mode, 12 more }

A user attempted to obtain an access token for an MCP server via enterprise managed authorization (auto-connect). This event reports the outcomes of attempted token exchanges. Repeated failures with the same cause may be reported once until the cause changes, and requests refused before a token exchange is attempted are not reported, except the "connector\_scope\_not\_granted" and "identity\_assertion\_refused" failures described under error\_type.



McpServerManagedAuthUpdated object{ type: "mcp\_server\_managed\_auth\_updated", actor, mcp\_server\_id, 19 more }

An MCP server's enterprise managed authorization (auto-connect) settings were set, changed, or cleared, including when they were supplied while the server was being added or edited. Fields without a "previous\_" prefix describe the settings after the change and are null when the server has no managed authorization settings afterwards; "previous\_" fields describe the settings before the change and are null when the server had none before (always the case for a newly added server).



McpServerUpdated object{ type: "mcp\_server\_updated", actor, mcp\_server\_id, 6 more }

An MCP server's configuration was updated.



McpToolPolicyUpdated object{ type: "mcp\_tool\_policy\_updated", actor, mcp\_server\_id, 9 more }

The permission restriction for an MCP tool was set or cleared.



MeetingAssistantAccessFailed object{ type: "meeting\_assistant\_access\_failed", actor, reason, 4 more }

A request to start or stop the Claude Meetings assistant was refused.



MeetingAssistantStarted object{ type: "meeting\_assistant\_started", actor, attested\_internal, 9 more }

The Claude Meetings assistant was started for a meeting on a member's behalf, to join as a separate participant and write its notes to a Claude project.



MeetingAssistantStopped object{ type: "meeting\_assistant\_stopped", actor, meeting\_assistant\_id, 7 more }

The Claude Meetings assistant was stopped by a member or by the service.



MeetingAssistantUpdated object{ type: "meeting\_assistant\_updated", action, actor, 10 more }

The Claude Meetings assistant joined a meeting, did not join it or left it, was asked to pause or resume, or was told whether to treat an external guest as a colleague in the meeting.



MeetingNotesDistributed object{ type: "meeting\_notes\_distributed", actor, claude\_project\_id, 9 more }

The Claude Meetings assistant's notes of a meeting were distributed after the meeting, or could not be.



MeetingTrustedGuestAdded object{ type: "meeting\_trusted\_guest\_added", actor, trusted\_guest\_id, 4 more }

A member added an external guest to their list of trusted guests for meetings.



MeetingTrustedGuestRemoved object{ type: "meeting\_trusted\_guest\_removed", actor, trusted\_guest\_id, 4 more }

A member removed an external guest from their list of trusted guests for meetings.



OrgAnalyticsAPICapabilityUpdated object{ type: "org\_analytics\_api\_capability\_updated", actor, id, 5 more }

Organization analytics\_api capability was enabled or disabled.



OrgBanAppealSubmitted object{ type: "org\_ban\_appeal\_submitted", actor, id, 3 more }

A member asked Anthropic to review a ban on the organization.



OrgBulkDeleteInitiated object{ type: "org\_bulk\_delete\_initiated", actor, id, 3 more }

Organization bulk deletion was initiated.



OrgCapabilityGrantAdded object{ type: "org\_capability\_grant\_added", actor, grant\_type, 6 more }

A capability grant was added to a workspace, a role, or a cloud account linked in the Verification Portal.



OrgCapabilityGrantRemoved object{ type: "org\_capability\_grant\_removed", actor, grant\_type, 6 more }

A capability grant was removed from a workspace, a role, or a cloud account linked in the Verification Portal.



OrgChatCoworkUnifiedDisabled object{ type: "org\_chat\_cowork\_unified\_disabled", actor, id, 5 more }

The organization's setting for the unified Chat and Cowork experience was turned off.



OrgChatCoworkUnifiedEnabled object{ type: "org\_chat\_cowork\_unified\_enabled", actor, id, 5 more }

The organization's setting for the unified Chat and Cowork experience was turned on.



OrgClaudeCodeDataSharingDisabled object{ type: "org\_claude\_code\_data\_sharing\_disabled", actor, id, 5 more }

Organization Claude Code data sharing was disabled.



OrgClaudeCodeDataSharingEnabled object{ type: "org\_claude\_code\_data\_sharing\_enabled", actor, id, 5 more }

Organization Claude Code data sharing was enabled.



OrgClaudeCodeDesktopDisabled object{ type: "org\_claude\_code\_desktop\_disabled", actor, id, 5 more }

Organization Claude Code Desktop was disabled.



OrgClaudeCodeDesktopEnabled object{ type: "org\_claude\_code\_desktop\_enabled", actor, id, 5 more }

Organization Claude Code Desktop was enabled.



OrgClaudeCodeManagedSettingsAssignmentDeactivated object{ type: "org\_claude\_code\_managed\_settings\_assignment\_deactivated", actor, group\_id, 6 more }

A group with an assigned Claude Code managed-settings profile was deleted, so the profile no longer applies through that group.



OrgClaudeCodeManagedSettingsAssignmentsUpdated object{ type: "org\_claude\_code\_managed\_settings\_assignments\_updated", actor, id, 7 more }

The organization's Claude Code group-based managed-settings assignment list was replaced: the ranked mapping of user groups to settings profiles, and the optional catch-all profile for users in no listed group.



OrgClaudeCodeManagedSettingsModeUpdated object{ type: "org\_claude\_code\_managed\_settings\_mode\_updated", actor, current\_mode, 5 more }

The organization's Claude Code managed-settings serving mode was switched between the single organization-wide settings document and group-based profiles.



OrgClaudeCodeManagedSettingsProfileCreated object{ type: "org\_claude\_code\_managed\_settings\_profile\_created", actor, current\_version, 6 more }

A Claude Code managed-settings profile was created for the organization. Profile contents are referenced by identifier and version; the settings document itself is not part of the activity record.



OrgClaudeCodeManagedSettingsProfileDeleted object{ type: "org\_claude\_code\_managed\_settings\_profile\_deleted", actor, current\_version, 6 more }

A Claude Code managed-settings profile was deleted.



OrgClaudeCodeManagedSettingsProfileUpdated object{ type: "org\_claude\_code\_managed\_settings\_profile\_updated", actor, current\_version, 8 more }

A Claude Code managed-settings profile was updated (renamed, or its settings document replaced). Profile contents are referenced by identifier and version; the settings document itself is not part of the activity record.



OrgClaudeCodeZeroDataRetentionDisabled object{ type: "org\_claude\_code\_zero\_data\_retention\_disabled", actor, id, 3 more }

A primary owner disabled zero data retention for Claude Code, so Claude Code content is retained according to the organization's data retention settings.



OrgComplianceAPISettingsUpdated object{ type: "org\_compliance\_api\_settings\_updated", actor, id, 5 more }

Organization compliance API settings were updated.



OrgConnectorDomainGuardUpdated object{ type: "org\_connector\_domain\_guard\_updated", actor, enforced, 4 more }

Enterprise admin changed whether connectors are restricted to verified domains.



OrgCoworkActWithoutAskingModeDisabled object{ type: "org\_cowork\_act\_without\_asking\_mode\_disabled", actor, id, 3 more }

The "Act without asking" mode in Cowork was disabled for the organization, so members can no longer let Claude act without asking for approval.



OrgCoworkActWithoutAskingModeEnabled object{ type: "org\_cowork\_act\_without\_asking\_mode\_enabled", actor, id, 3 more }

The "Act without asking" mode in Cowork was enabled for the organization, allowing members to let Claude act without asking for approval.



OrgCoworkAgentDisabled object{ type: "org\_cowork\_agent\_disabled", actor, id, 5 more }

Organization Cowork Agent was disabled.



OrgCoworkAgentEnabled object{ type: "org\_cowork\_agent\_enabled", actor, id, 5 more }

Organization Cowork Agent was enabled.



OrgCoworkAutoModeDisabled object{ type: "org\_cowork\_auto\_mode\_disabled", actor, id, 3 more }

The "Auto" permission mode in Cowork was disabled for the organization, so members can no longer let Claude approve its own actions after a safety check.



OrgCoworkAutoModeEnabled object{ type: "org\_cowork\_auto\_mode\_enabled", actor, id, 3 more }

The "Auto" permission mode in Cowork was enabled for the organization, allowing members to let Claude approve its own actions after a safety check.



OrgCoworkBrowserPaneDisabled object{ type: "org\_cowork\_browser\_pane\_disabled", actor, id, 3 more }

The in-app browser in Cowork was disabled for the organization, so Claude can no longer open or use websites in a browser pane during members' Cowork sessions.



OrgCoworkBrowserPaneEnabled object{ type: "org\_cowork\_browser\_pane\_enabled", actor, id, 3 more }

The in-app browser in Cowork was enabled for the organization, letting Claude open and use websites in a browser pane during members' Cowork sessions.



OrgCoworkDisabled object{ type: "org\_cowork\_disabled", actor, id, 5 more }

Organization cowork was disabled.



OrgCoworkEnabled object{ type: "org\_cowork\_enabled", actor, id, 5 more }

Organization cowork was enabled.



OrgCoworkMcpAlwaysAllowDisabled object{ type: "org\_cowork\_mcp\_always\_allow\_disabled", actor, id, 3 more }

The "Always allow" option for connector tools in Cowork was disabled for the organization, so each use of a connector tool that can make changes requires approval. Read-only connector tools are not affected by this setting.



OrgCoworkMcpAlwaysAllowEnabled object{ type: "org\_cowork\_mcp\_always\_allow\_enabled", actor, id, 3 more }

The "Always allow" option for connector tools in Cowork was enabled for the organization, letting members approve a connector tool that can make changes once and allow its later uses automatically. Read-only connector tools are not affected by this setting.



OrgCoworkOtlpSettingsUpdated object{ type: "org\_cowork\_otlp\_settings\_updated", actor, id, 12 more }

The organization's Cowork OpenTelemetry monitoring export settings were updated.



OrgCoworkRemoteDisabled object{ type: "org\_cowork\_remote\_disabled", actor, id, 3 more }

Running Cowork in the cloud was disabled for the organization, so members can no longer run Cowork sessions in Anthropic-hosted remote environments.



OrgCoworkRemoteEnabled object{ type: "org\_cowork\_remote\_enabled", actor, id, 3 more }

Running Cowork in the cloud was enabled for the organization, allowing members to run Cowork sessions in Anthropic-hosted remote environments.



OrgCreationBlocked object{ type: "org\_creation\_blocked", actor, id, 4 more }

Organization creation was blocked.



OrgDataExportAccessed object{ type: "org\_data\_export\_accessed", actor, id, 4 more }

Organization data export file was accessed/downloaded via signed URL.



OrgDataExportCompleted object{ type: "org\_data\_export\_completed", actor, id, 4 more }

Organization data export was completed.



OrgDataExportStarted object{ type: "org\_data\_export\_started", actor, id, 5 more }

Organization data export was started.



OrgDataResidencyUpdated object{ type: "org\_data\_residency\_updated", actor, id, 4 more }

The organization's inference data residency settings were updated.



OrgDeletedViaBulk object{ type: "org\_deleted\_via\_bulk", actor, id, 3 more }

Organization was deleted via bulk operation.



OrgDeletionRequested object{ type: "org\_deletion\_requested", actor, id, 3 more }

Organization deletion was requested.



OrgDirectoryResyncCompleted object{ type: "org\_directory\_resync\_completed", actor, resync\_uuid, 4 more }

Organization directory resync completed successfully.



OrgDirectoryResyncFailed object{ type: "org\_directory\_resync\_failed", actor, resync\_uuid, 4 more }

Organization directory resync failed.



OrgDirectoryResyncStarted object{ type: "org\_directory\_resync\_started", actor, resync\_uuid, 5 more }

Organization directory resync was started asynchronously.



OrgDirectorySyncActivated object{ type: "org\_directory\_sync\_activated", actor, id, 3 more }

Organization directory sync was activated.



OrgDirectorySyncAddInitiated object{ type: "org\_directory\_sync\_add\_initiated", actor, id, 3 more }

Organization directory sync setup was initiated.



OrgDirectorySyncDeleted object{ type: "org\_directory\_sync\_deleted", actor, id, 3 more }

Organization directory sync was deleted.



OrgDiscoverabilityDisabled object{ type: "org\_discoverability\_disabled", actor, id, 3 more }

Admin disabled organization discoverability.



OrgDiscoverabilityEnabled object{ type: "org\_discoverability\_enabled", actor, id, 3 more }

Admin enabled organization discoverability.



OrgDiscoverabilitySettingsUpdated object{ type: "org\_discoverability\_settings\_updated", actor, id, 3 more }

Admin updated organization discoverability settings.



OrgDomainAddInitiated object{ type: "org\_domain\_add\_initiated", actor, id, 3 more }

Organization domain verification was initiated.



OrgDomainRemoved object{ type: "org\_domain\_removed", actor, id, 4 more }

Organization domain was removed.



OrgDomainSSOEnforcementUpdated object{ type: "org\_domain\_sso\_enforcement\_updated", actor, claudeai\_sso\_enforced, 9 more }

A verified domain's single sign-on requirement changed, per surface.



OrgDomainSSORoutingUpdated object{ type: "org\_domain\_sso\_routing\_updated", actor, domain, 6 more }

A verified domain's single sign-on routing was saved or changed. Lists the identity provider connections the domain's users sign in through before and after; the two lists are the same when a save changed nothing.



OrgDomainVerified object{ type: "org\_domain\_verified", actor, id, 4 more }

Organization domain was verified.



OrgEntraTenantLinked object{ type: "org\_entra\_tenant\_linked", actor, entra\_tenant\_id, 4 more }

A Microsoft Entra tenant was linked to the organization.



OrgEntraTenantUnlinked object{ type: "org\_entra\_tenant\_unlinked", actor, entra\_tenant\_id, 4 more }

A Microsoft Entra tenant was unlinked from the organization.



OrgExternalKeyCreated object{ type: "org\_external\_key\_created", actor, external\_key\_id, 6 more }

A CMEK external key config was created.



OrgExternalKeyDeleted object{ type: "org\_external\_key\_deleted", actor, external\_key\_id, 4 more }

A CMEK external key config was deleted.



OrgExternalKeyUpdated object{ type: "org\_external\_key\_updated", actor, external\_key\_id, 5 more }

A CMEK external key config was updated.



OrgExternalKeyValidated object{ type: "org\_external\_key\_validated", actor, external\_key\_id, 5 more }

A CMEK external key config was validated against the customer's KMS.



OrgExternalStorageActivated object{ type: "org\_external\_storage\_activated", actor, external\_storage\_id, 4 more }

An organization activated its External Storage after the storage passed verification.



OrgExternalStorageCreated object{ type: "org\_external\_storage\_created", actor, external\_storage\_id, 7 more }

An organization registered a storage bucket it owns as External Storage.



OrgExternalStorageDeleted object{ type: "org\_external\_storage\_deleted", actor, external\_storage\_id, 4 more }

An organization deleted its External Storage.



OrgExternalStorageDraining object{ type: "org\_external\_storage\_draining", actor, external\_storage\_id, 4 more }

External Storage began draining: the workspace update or archive that detached it left no workspace using it. Once that detach takes effect, no new data goes to the storage's bucket; the data already in the bucket is kept until it expires.



OrgExternalStorageUpdated object{ type: "org\_external\_storage\_updated", actor, external\_storage\_id, 5 more }

An organization updated its External Storage.



OrgHipaaArtifactsTermsAccepted object{ type: "org\_hipaa\_artifacts\_terms\_accepted", actor, terms\_content\_hash, 5 more }

An owner of the organization accepted the terms for using artifacts with the HIPAA configuration enabled.



OrgHipaaClaudeCodeCoworkRestrictionsDeferred object{ type: "org\_hipaa\_claude\_code\_cowork\_restrictions\_deferred", actor, id, 3 more }

The HIPAA configuration for Claude Code (local mode) and Cowork (local mode) was left off for the organization when the configuration launched, and stays off until it is applied.



OrgHipaaClaudeCodeCoworkRestrictionsEnabled object{ type: "org\_hipaa\_claude\_code\_cowork\_restrictions\_enabled", actor, reason, 4 more }

The HIPAA configuration was applied to Claude Code (local mode) and Cowork (local mode) for the organization.



OrgHipaaFullConfigurationEnabled object{ type: "org\_hipaa\_full\_configuration\_enabled", actor, reason, 7 more }

The unified HIPAA configuration, which extends the HIPAA configuration to unified Claude, Claude Code cloud sessions and other cloud features, was enabled for the organization.



OrgHipaaSelfServeEnabled object{ type: "org\_hipaa\_self\_serve\_enabled", actor, baa\_content\_hash, 6 more }

A primary owner accepted the Business Associate Agreement and enabled the HIPAA configuration for the organization through the self-serve flow.



OrgIPRestrictionCreated object{ type: "org\_ip\_restriction\_created", actor, id, 5 more }

Organization IP restriction was created.



OrgIPRestrictionDeleted object{ type: "org\_ip\_restriction\_deleted", actor, id, 5 more }

Organization IP restriction was deleted.



OrgIPRestrictionUpdated object{ type: "org\_ip\_restriction\_updated", actor, id, 8 more }

Organization IP restriction was updated.



OrgIdpConnectionCreated object{ type: "org\_idp\_connection\_created", actor, display\_name, 5 more }

An identity provider connection was added to the parent organization.



OrgIdpConnectionDeleted object{ type: "org\_idp\_connection\_deleted", actor, directory\_removed, 9 more }

An identity provider connection was removed from the parent organization, along with the settings that referenced it.



OrgIdpConnectionUpdated object{ type: "org\_idp\_connection\_updated", action, actor, 8 more }

An identity provider connection's settings were changed.



OrgInviteLinkDisabled object{ type: "org\_invite\_link\_disabled", actor, id, 3 more }

Organization invite link was disabled.



OrgInviteLinkGenerated object{ type: "org\_invite\_link\_generated", actor, id, 3 more }

Organization invite link was generated.



OrgInviteLinkRegenerated object{ type: "org\_invite\_link\_regenerated", actor, id, 3 more }

Organization invite link was regenerated (previous link invalidated).



OrgInviteViewed object{ type: "org\_invite\_viewed", actor, invite\_id, 4 more }

An organization invite was viewed.



OrgInvitesListed object{ type: "org\_invites\_listed", actor, id, 3 more }

Organization invites were listed.



OrgJoinProposalDecided object{ type: "org\_join\_proposal\_decided", actor, approved, 6 more }

Approve or reject decision on a parent-org join proposal.



OrgJoinRequestApproved object{ type: "org\_join\_request\_approved", actor, id, 3 more }

Admin approved a join request.



OrgJoinRequestCreated object{ type: "org\_join\_request\_created", actor, id, 3 more }

User requested to join an organization.



OrgJoinRequestDismissed object{ type: "org\_join\_request\_dismissed", actor, id, 3 more }

Admin dismissed a join request.



OrgJoinRequestInstantApproved object{ type: "org\_join\_request\_instant\_approved", actor, id, 3 more }

Join request was instantly approved.



OrgJoinRequestsBulkDismissed object{ type: "org\_join\_requests\_bulk\_dismissed", actor, id, 3 more }

Admin bulk-dismissed join requests.



OrgLibrarySubmissionCreated object{ type: "org\_library\_submission\_created", actor, library\_submission\_id, 9 more }

A member submitted one of their own skills or plugins for publication into the organization library.



OrgLibrarySubmissionResolved object{ type: "org\_library\_submission\_resolved", actor, audience, 18 more }

A member's submission of a skill or plugin to the organization library was accepted or denied, or an accepted one finished publishing.



OrgLibrarySubmissionWithdrawn object{ type: "org\_library\_submission\_withdrawn", actor, library\_submission\_id, 8 more }

A pending submission to the organization library was withdrawn before any reviewer decided on it.



OrgMagicLinkSecondFactorToggled object{ type: "org\_magic\_link\_second\_factor\_toggled", actor, enabled, 4 more }

Organization magic link second factor was toggled.



OrgMemberAvatarRemoved object{ type: "org\_member\_avatar\_removed", actor, user\_id, 4 more }

An administrator removed another member's profile picture.



OrgMemberInvitesDisabled object{ type: "org\_member\_invites\_disabled", actor, id, 3 more }

Admin disabled member invites for the organization.



OrgMemberInvitesEnabled object{ type: "org\_member\_invites\_enabled", actor, id, 3 more }

Admin enabled member invites for the organization.



OrgMembersExported object{ type: "org\_members\_exported", actor, id, 3 more }

Organization members list was exported as CSV.



OrgModelDefaultUpdated object{ type: "org\_model\_default\_updated", action, actor, 9 more }

An organization or role default model setting was changed by an administrator.



OrgModelLowAgenticModeUpdated object{ type: "org\_model\_low\_agentic\_mode\_updated", actor, enabled, 6 more }

An administrator turned efficient mode for unified Chat and Cowork on or off for an organization or a role.



OrgModelRouterUpdated object{ type: "org\_model\_router\_updated", actor, enabled, 8 more }

An administrator turned the model router for unified Chat and Cowork on or off for an organization or a role.



OrgOfficeAgentsOtlpSettingsUpdated object{ type: "org\_office\_agents\_otlp\_settings\_updated", actor, id, 7 more }

The organization's Office agents OpenTelemetry monitoring export settings were updated.



OrgParentJoinProposalCreated object{ type: "org\_parent\_join\_proposal\_created", actor, id, 5 more }

Organization parent join proposal was created.



OrgParentSearchPerformed object{ type: "org\_parent\_search\_performed", actor, id, 3 more }

Organization parent search was performed.



OrgProductDataDeletionRequested object{ type: "org\_product\_data\_deletion\_requested", actor, product, 4 more }

Deletion of a product's data for all members of the organization was requested.



OrgPurviewSensitivityLabelUpdated object{ type: "org\_purview\_sensitivity\_label\_updated", action, actor, 6 more }

A Microsoft Purview sensitivity label was added to or removed from the organization's list of blocked labels.



OrgSSOAddInitiated object{ type: "org\_sso\_add\_initiated", actor, id, 3 more }

Organization SSO setup was initiated.



OrgSSOConnectionActivated object{ type: "org\_sso\_connection\_activated", actor, id, 5 more }

Organization SSO connection was activated.



OrgSSOConnectionDeactivated object{ type: "org\_sso\_connection\_deactivated", actor, id, 4 more }

Organization SSO connection was deactivated.



OrgSSOConnectionDeleted object{ type: "org\_sso\_connection\_deleted", actor, id, 4 more }

Organization SSO connection was deleted.



OrgSSOGroupRoleMappingsUpdated object{ type: "org\_sso\_group\_role\_mappings\_updated", actor, id, 3 more }

Organization SSO group role mappings were updated.



OrgSSOProvisioningModeChanged object{ type: "org\_sso\_provisioning\_mode\_changed", actor, id, 5 more }

Organization SSO provisioning mode was changed.



OrgSSOScimWelcomeEmailToggled object{ type: "org\_sso\_scim\_welcome\_email\_toggled", actor, enabled, 5 more }

Organization SCIM-provisioned welcome email was toggled.



OrgSSOSeatTierAssignmentToggled object{ type: "org\_sso\_seat\_tier\_assignment\_toggled", actor, enabled, 5 more }

Organization SSO seat tier assignment was toggled.



OrgSSOSeatTierMappingsUpdated object{ type: "org\_sso\_seat\_tier\_mappings\_updated", actor, id, 5 more }

Organization SSO seat tier mappings were updated.



OrgSSOToggled object{ type: "org\_sso\_toggled", actor, enabled, 4 more }

Organization SSO was toggled on or off.



OrgSecurityControlAttestationUpdated object{ type: "org\_security\_control\_attestation\_updated", action, actor, 8 more }

The organization's attestation for a security control was recorded, changed, renewed or cleared by an administrator, or was ended automatically.



OrgSyncDeletingSynchronizedFilesStarted object{ type: "org\_sync\_deleting\_synchronized\_files\_started", actor, id, 3 more }

Organization started deleting synchronized files.



OrgSyncSynchronizedFilesDeleted object{ type: "org\_sync\_synchronized\_files\_deleted", actor, id, 3 more }

Organization synchronized files were deleted.



OrgTaintAdded object{ type: "org\_taint\_added", actor, id, 5 more }

A compliance marker (taint) was added to an organization, for example the marker that records its HIPAA configuration.



OrgTaintRemoved object{ type: "org\_taint\_removed", actor, id, 4 more }

A compliance marker (taint) was removed from an organization.



OrgUserDeleted object{ type: "org\_user\_deleted", actor, id, 5 more }

User was removed from organization.



OrgUserInviteAccepted object{ type: "org\_user\_invite\_accepted", actor, id, 5 more }

Organization user invite was accepted.



OrgUserInviteDeleted object{ type: "org\_user\_invite\_deleted", actor, id, 4 more }

Organization user invite was deleted.



OrgUserInviteReSent object{ type: "org\_user\_invite\_re\_sent", actor, id, 6 more }

Organization user invite was re-sent.



OrgUserInviteRejected object{ type: "org\_user\_invite\_rejected", actor, id, 4 more }

Organization user invite was rejected.



OrgUserInviteSent object{ type: "org\_user\_invite\_sent", actor, id, 7 more }

Organization user invite was sent.



OrgUserLeft object{ type: "org\_user\_left", actor, id, 4 more }

User removed themselves from organization.



OrgUserSharesRetained object{ type: "org\_user\_shares\_retained", actor, resource\_count, 11 more }

A member left or was removed from the organization while projects, skills, plugins, or chats they had shared were still shared, and those shares were kept.



OrgUserTrustedDevicesRevoked object{ type: "org\_user\_trusted\_devices\_revoked", actor, completed, 7 more }

An organization admin revoked a member's trusted devices and signed the member out of all active sessions.



OrgUserViewed object{ type: "org\_user\_viewed", actor, user\_id, 4 more }

An organization user was viewed.



OrgUsersListed object{ type: "org\_users\_listed", actor, id, 3 more }

Organization users were listed.



OrgWarningAppealSubmitted object{ type: "org\_warning\_appeal\_submitted", actor, warning\_appeal\_id, 4 more }

A member sent Anthropic a request to review a usage policy warning.



OrgWorkAcrossAppsDisabled object{ type: "org\_work\_across\_apps\_disabled", actor, id, 5 more }

The organization's "Let Claude work across apps" setting was turned off.



OrgWorkAcrossAppsEnabled object{ type: "org\_work\_across\_apps\_enabled", actor, id, 5 more }

The organization's "Let Claude work across apps" setting was turned on.



OrgWorkspacePolicyUpdated object{ type: "org\_workspace\_policy\_updated", actor, id, 7 more }

An organization updated its Workspace Policy. Each member is included only when the organization is enabled for it.



OrganizationAddressUpdated object{ type: "organization\_address\_updated", actor, id, 7 more }

The organization's billing or shipping address was updated.



OrganizationIconDeleted object{ type: "organization\_icon\_deleted", actor, id, 3 more }

Organization's custom icon deleted.



OrganizationIconUpdated object{ type: "organization\_icon\_updated", actor, id, 3 more }

Organization's custom icon uploaded or replaced.



ClaudeOrganizationSettingsUpdated object{ type: "claude\_organization\_settings\_updated", actor, updates, 5 more }

Organization settings were updated.



OwnedProjectsAccessRestored object{ type: "owned\_projects\_access\_restored", actor, id, 4 more }

Access to owned projects was restored.



ParentOrganizationCentralizedManagementEnrolled object{ type: "parent\_organization\_centralized\_management\_enrolled", actor, parent\_organization\_id, 5 more }

A parent organization was enrolled in centralized management.



ParentOrganizationCentralizedManagementOrganizationUpdated object{ type: "parent\_organization\_centralized\_management\_organization\_updated", action, actor, 8 more }

An organization's approval of its parent organization's Centralized Management setup changed, or its administrators were reminded to approve.



ParentOrganizationCentralizedManagementSetupUpdated object{ type: "parent\_organization\_centralized\_management\_setup\_updated", action, actor, 10 more }

The Centralized Management setup of a parent organization changed: it was started or abandoned, its proposed administrators changed, its remaining organizations were force approved, or it completed.



ParentOrganizationCentralizedManagementUnenrolled object{ type: "parent\_organization\_centralized\_management\_unenrolled", actor, parent\_organization\_id, 5 more }

A parent organization was unenrolled from centralized management.



ParentOrganizationChildAttached object{ type: "parent\_organization\_child\_attached", actor, attached\_organization\_uuid, 5 more }

An organization was attached to a parent organization.



ParentOrganizationChildDetached object{ type: "parent\_organization\_child\_detached", actor, detached\_organization\_id, 6 more }

An organization was detached from its parent organization.



ParentOrganizationMemberRemoved object{ type: "parent\_organization\_member\_removed", actor, parent\_organization\_id, 6 more }

A parent-organization admin role was removed from a user.



ParentOrganizationMemberUpdated object{ type: "parent\_organization\_member\_updated", action, actor, 7 more }

A parent-organization admin role was granted or changed for a user.



ParentOrganizationSettingsUpdated object{ type: "parent\_organization\_settings\_updated", actor, parent\_organization\_id, 5 more }

Parent organization settings were updated.



PaymentMethodRemoved object{ type: "payment\_method\_removed", actor, id, 3 more }

A saved payment method was removed from the organization.



PaymentMethodUpdated object{ type: "payment\_method\_updated", actor, id, 3 more }

The organization's default payment method was updated.



PendingShareCreated object{ type: "pending\_share\_created", actor, invitee\_email, 7 more }

A pending share of a project or skill was created for an email address that is not yet an organization member.



PendingShareRevoked object{ type: "pending\_share\_revoked", actor, invitee\_email, 6 more }

A pending share of a project or skill was revoked before the invitee joined the organization.



PhoneCodeSent object{ type: "phone\_code\_sent", actor, id, 3 more }

User requested a phone verification code.



PhoneCodeVerified object{ type: "phone\_code\_verified", actor, id, 3 more }

User successfully verified their phone code.



PlatformAgentArchived object{ type: "platform\_agent\_archived", actor, agent\_id, 5 more }

An agent was archived on the API platform.



PlatformAgentCreated object{ type: "platform\_agent\_created", actor, agent\_id, 5 more }

An agent was created on the API platform.



PlatformAgentDeleted object{ type: "platform\_agent\_deleted", actor, agent\_id, 5 more }

An agent was deleted from the API platform.



PlatformAgentDeploymentArchived object{ type: "platform\_agent\_deployment\_archived", actor, deployment\_id, 5 more }

An agent deployment was archived on the API platform.



PlatformAgentDeploymentCreated object{ type: "platform\_agent\_deployment\_created", actor, deployment\_id, 5 more }

An agent deployment was created on the API platform.



PlatformAgentDeploymentDeleted object{ type: "platform\_agent\_deployment\_deleted", actor, deployment\_id, 5 more }

An agent deployment was deleted from the API platform.



PlatformAgentDeploymentPaused object{ type: "platform\_agent\_deployment\_paused", actor, deployment\_id, 5 more }

An agent deployment was paused on the API platform.



PlatformAgentDeploymentRunTriggered object{ type: "platform\_agent\_deployment\_run\_triggered", actor, deployment\_id, 5 more }

An agent deployment was run on demand on the API platform.



PlatformAgentDeploymentUnpaused object{ type: "platform\_agent\_deployment\_unpaused", actor, deployment\_id, 5 more }

An agent deployment was resumed on the API platform.



PlatformAgentDeploymentUpdated object{ type: "platform\_agent\_deployment\_updated", actor, deployment\_id, 5 more }

An agent deployment was updated on the API platform.



PlatformAgentSessionArchived object{ type: "platform\_agent\_session\_archived", actor, session\_id, 5 more }

An agent session was archived on the API platform.



PlatformAgentSessionCreated object{ type: "platform\_agent\_session\_created", actor, session\_id, 5 more }

An agent session was created on the API platform.



PlatformAgentSessionDeleted object{ type: "platform\_agent\_session\_deleted", actor, session\_id, 5 more }

An agent session was deleted from the API platform.



PlatformAgentSessionResourceAdded object{ type: "platform\_agent\_session\_resource\_added", actor, resource\_id, 6 more }

A resource was attached to an agent session.



PlatformAgentSessionResourceDeleted object{ type: "platform\_agent\_session\_resource\_deleted", actor, resource\_id, 6 more }

A resource attached to an agent session was removed.



PlatformAgentSessionResourceUpdated object{ type: "platform\_agent\_session\_resource\_updated", actor, resource\_id, 6 more }

A resource attached to an agent session was updated.



PlatformAgentSessionThreadArchived object{ type: "platform\_agent\_session\_thread\_archived", actor, session\_id, 6 more }

A thread within an agent session was archived.



PlatformAgentSessionUpdated object{ type: "platform\_agent\_session\_updated", actor, session\_id, 5 more }

An agent session was updated on the API platform.



PlatformAgentUpdated object{ type: "platform\_agent\_updated", actor, agent\_id, 5 more }

An agent was updated on the API platform.



PlatformAPIKeyCreated object{ type: "platform\_api\_key\_created", actor, api\_key\_id, 7 more }

An API key was created.



PlatformAPIKeyUpdated object{ type: "platform\_api\_key\_updated", actor, api\_key\_id, 5 more }

An API key was updated.



PlatformAppAttestAuthentication object{ type: "platform\_app\_attest\_authentication", actor, id, 6 more }

An attested mobile device attempted to exchange an Apple App Attest assertion for Anthropic API credentials.



PlatformBillingUpgradedToPrepaid object{ type: "platform\_billing\_upgraded\_to\_prepaid", actor, previous\_billing\_type, 4 more }

The organization's API billing was upgraded to the prepaid plan.



PlatformClearanceWorkspaceGrantRequestCleared object{ type: "platform\_clearance\_workspace\_grant\_request\_cleared", actor, grant\_type, 5 more }

A workspace's clearance grant request was removed.



PlatformClearanceWorkspaceGrantRequestSet object{ type: "platform\_clearance\_workspace\_grant\_request\_set", actor, grant\_type, 6 more }

A workspace's clearance grant request was created or updated.



PlatformClearanceWorkspaceProgramRequestCleared object{ type: "platform\_clearance\_workspace\_program\_request\_cleared", actor, program\_slug, 5 more }

A workspace's clearance program assignment was removed.



PlatformClearanceWorkspaceProgramRequestSet object{ type: "platform\_clearance\_workspace\_program\_request\_set", actor, opt\_decision, 6 more }

A workspace's clearance program assignment was created or updated.



PlatformCostReportViewed object{ type: "platform\_cost\_report\_viewed", actor, id, 3 more }

The cost report was viewed.



PlatformDreamArchived object{ type: "platform\_dream\_archived", actor, dream\_id, 5 more }

A Dream (asynchronous memory-consolidation job) was archived.



PlatformDreamCancelled object{ type: "platform\_dream\_cancelled", actor, dream\_id, 5 more }

A Dream (asynchronous memory-consolidation job) was cancelled before it completed.



PlatformDreamCreated object{ type: "platform\_dream\_created", actor, dream\_id, 5 more }

A Dream (asynchronous memory-consolidation job) was created.



PlatformFederatedAuthentication object{ type: "platform\_federated\_authentication", actor, id, 7 more }

A federated workload identity attempted to exchange an OIDC token for Anthropic API credentials, or an OAuth app attempted to authenticate with a token from its identity provider.



PlatformFederationIssuerArchived object{ type: "platform\_federation\_issuer\_archived", actor, federation\_issuer\_id, 4 more }

An OIDC federation issuer was archived.



PlatformFederationIssuerCreated object{ type: "platform\_federation\_issuer\_created", actor, federation\_issuer\_id, 8 more }

An OIDC federation issuer was created, registering an external identity provider that federation rules can trust for workload authentication.



PlatformFederationIssuerUpdated object{ type: "platform\_federation\_issuer\_updated", actor, federation\_issuer\_id, 5 more }

An OIDC federation issuer was updated.



PlatformFederationRuleArchived object{ type: "platform\_federation\_rule\_archived", actor, federation\_rule\_id, 4 more }

An OIDC federation rule was archived.



PlatformFederationRuleCreated object{ type: "platform\_federation\_rule\_created", actor, applies\_to\_all\_workspaces, 14 more }

An OIDC federation rule was created, allowing tokens from a federation issuer to authenticate as a service account, a user or an OAuth app. Rules may additionally match on token claims or a condition expression, which are not included in this event.



PlatformFederationRuleUpdated object{ type: "platform\_federation\_rule\_updated", actor, federation\_rule\_id, 5 more }

An OIDC federation rule was updated.



PlatformFederationRuleWorkspaceAdded object{ type: "platform\_federation\_rule\_workspace\_added", actor, federation\_rule\_id, 5 more }

A federation rule was enabled for a workspace.



PlatformFederationRuleWorkspaceRemoved object{ type: "platform\_federation\_rule\_workspace\_removed", actor, federation\_rule\_id, 5 more }

A federation rule was disabled for a workspace.



PlatformFileContentDownloaded object{ type: "platform\_file\_content\_downloaded", actor, file\_id, 4 more }

Activity logged when file content is downloaded via GET /v1/files/{file\_id}/content.



PlatformFileDeleted object{ type: "platform\_file\_deleted", actor, file\_id, 4 more }

Activity logged when a file is deleted via DELETE /v1/files/{file\_id}.



PlatformFileUploaded object{ type: "platform\_file\_uploaded", actor, file\_id, 5 more }

Activity logged when a file is uploaded via POST /v1/files.



PlatformGoogleManagedProjectDataControlsUpdated object{ type: "platform\_google\_managed\_project\_data\_controls\_updated", actor, gcp\_project\_number, 5 more }

The Google-managed data controls of a Google Cloud project were updated.



PlatformMemoryCreated object{ type: "platform\_memory\_created", actor, memory\_id, 7 more }

An agent memory document was created.



PlatformMemoryDeleted object{ type: "platform\_memory\_deleted", actor, memory\_id, 7 more }

An agent memory document was deleted.



PlatformMemoryStoreArchived object{ type: "platform\_memory\_store\_archived", actor, memory\_store\_id, 5 more }

An agent memory store was archived. Archived stores reject new memory writes and cannot be attached to new sessions; deletion and redaction remain permitted for privacy scrubbing.



PlatformMemoryStoreCreated object{ type: "platform\_memory\_store\_created", actor, memory\_store\_id, 5 more }

An agent memory store was created.



PlatformMemoryStoreDeleted object{ type: "platform\_memory\_store\_deleted", actor, memory\_store\_id, 5 more }

An agent memory store was deleted. Memory content removal may complete asynchronously for very large stores.



PlatformMemoryStoreUpdated object{ type: "platform\_memory\_store\_updated", actor, memory\_store\_id, 5 more }

An agent memory store's name, description, or metadata was updated.



PlatformMemoryUpdated object{ type: "platform\_memory\_updated", actor, memory\_id, 7 more }

An agent memory document's content or path was updated.



PlatformMemoryVersionRedacted object{ type: "platform\_memory\_version\_redacted", actor, memory\_id, 7 more }

A historical version of an agent memory document was redacted. Redaction scrubs the stored content of a specific version while preserving the version's existence in the history.



PlatformMessageBatchDeleted object{ type: "platform\_message\_batch\_deleted", actor, message\_batch\_id, 4 more }

A Message Batch, with its results, was deleted via DELETE /v1/messages/batches/{message\_batch\_id}.



PlatformOAuthAppClientSecretCreated object{ type: "platform\_oauth\_app\_client\_secret\_created", actor, oauth\_app\_id, 5 more }

A client secret was created for an OAuth app, so the app can authenticate with it.



PlatformOAuthAppClientSecretRevoked object{ type: "platform\_oauth\_app\_client\_secret\_revoked", actor, oauth\_app\_id, 5 more }

A client secret of an OAuth app was revoked, so the app can no longer authenticate with it.



PlatformOAuthAppCreated object{ type: "platform\_oauth\_app\_created", actor, oauth\_app\_id, 7 more }

An OAuth app was created.



PlatformOAuthAppRevoked object{ type: "platform\_oauth\_app\_revoked", actor, oauth\_app\_id, 4 more }

An OAuth app was revoked.



PlatformOAuthAppUpdated object{ type: "platform\_oauth\_app\_updated", actor, oauth\_app\_id, 5 more }

An OAuth app was updated.



PlatformOAuthConnectionGranted object{ type: "platform\_oauth\_connection\_granted", actor, oauth\_client\_id, 5 more }

A member of the organization approved an OAuth app's request to connect, creating a new OAuth connection.



PlatformOAuthConnectionRevoked object{ type: "platform\_oauth\_connection\_revoked", actor, oauth\_client\_id, 6 more }

An OAuth connection, the consent given to an OAuth app, was revoked, so the app can no longer get new tokens through it. Not every revocation is recorded. One by the app, or by the organization that registered the app, is recorded, if at all, only in that organization.



PlatformOrganizationCreated object{ type: "platform\_organization\_created", actor, admin\_email, 7 more }

An owner of the organization created a Claude Console organization under the same parent organization.



PlatformPluginDirectorySubmissionCreated object{ type: "platform\_plugin\_directory\_submission\_created", actor, plugin\_name, 5 more }

A plugin directory submission was created on the API platform. A plugin directory submission is a request to list a plugin in the public plugin directory.



PlatformPluginDirectorySubmissionDeleted object{ type: "platform\_plugin\_directory\_submission\_deleted", actor, submission\_id, 4 more }

A plugin directory submission was deleted on the API platform.



PlatformPluginDirectorySubmissionUpdated object{ type: "platform\_plugin\_directory\_submission\_updated", actor, status, 5 more }

A plugin directory submission was updated on the API platform.



PlatformPrepaidCreditsPurchased object{ type: "platform\_prepaid\_credits\_purchased", actor, amount\_minor\_units, 8 more }

Prepaid credits were purchased for the organization.



PlatformServiceAccountArchived object{ type: "platform\_service\_account\_archived", actor, service\_account\_id, 4 more }

A service account was archived.



PlatformServiceAccountCreated object{ type: "platform\_service\_account\_created", actor, organization\_role, 5 more }

A service account was created.



PlatformServiceAccountUpdated object{ type: "platform\_service\_account\_updated", actor, service\_account\_id, 5 more }

A service account was updated.



PlatformServiceAccountWorkspaceMemberAdded object{ type: "platform\_service\_account\_workspace\_member\_added", actor, service\_account\_id, 6 more }

A service account was added as a member of a workspace.



PlatformServiceAccountWorkspaceMemberRemoved object{ type: "platform\_service\_account\_workspace\_member\_removed", actor, service\_account\_id, 5 more }

A service account was removed from a workspace.



PlatformServiceAccountWorkspaceMemberUpdated object{ type: "platform\_service\_account\_workspace\_member\_updated", actor, service\_account\_id, 6 more }

A service account's workspace membership role was updated.



PlatformSigningKeyCreated object{ type: "platform\_signing\_key\_created", actor, algorithm, 7 more }

Activity logged when a new request-signing key is registered for the org.



PlatformSigningKeyDeleted object{ type: "platform\_signing\_key\_deleted", actor, algorithm, 7 more }

Activity logged when a signing key is permanently deleted.



PlatformSigningKeyRotated object{ type: "platform\_signing\_key\_rotated", actor, algorithm, 7 more }

Activity logged when an in-memory signing key is rotated.



PlatformSkillVersionContentDownloaded object{ type: "platform\_skill\_version\_content\_downloaded", actor, skill\_id, 5 more }

The content of a skill version was downloaded through the Skills API.



PlatformSkillVersionCreated object{ type: "platform\_skill\_version\_created", actor, skill\_id, 5 more }

Activity logged when a skill version is created via POST /v1/skills/{skill\_id}/versions.



PlatformSkillVersionDeleted object{ type: "platform\_skill\_version\_deleted", actor, skill\_id, 5 more }

Activity logged when a skill version is deleted via DELETE /v1/skills/{skill\_id}/versions/{version}.



PlatformSpendLimitAlertEmailsUpdated object{ type: "platform\_spend\_limit\_alert\_emails\_updated", actor, id, 5 more }

Spend limit alert email addresses and role targets were updated for an org.



PlatformSpendLimitCreated object{ type: "platform\_spend\_limit\_created", actor, id, 7 more }

An org-level fixed-dollar spend limit was created.



PlatformSpendLimitDeleted object{ type: "platform\_spend\_limit\_deleted", actor, id, 6 more }

An org-level spend limit was removed.



PlatformSpendLimitUpdated object{ type: "platform\_spend\_limit\_updated", actor, id, 10 more }

The amount of an org-level spend limit was changed, or the limit was snoozed or its snooze was removed.



PlatformTelemetryDestinationAutoDisabled object{ type: "platform\_telemetry\_destination\_auto\_disabled", actor, telemetry\_destination\_id, 5 more }

A telemetry destination was disabled automatically after deliveries to it failed, so no telemetry is sent to it until an administrator enables it again.



PlatformTelemetryDestinationCreated object{ type: "platform\_telemetry\_destination\_created", actor, telemetry\_destination\_id, 7 more }

A telemetry destination was registered for the organization.



PlatformTelemetryDestinationDeleted object{ type: "platform\_telemetry\_destination\_deleted", actor, telemetry\_destination\_id, 4 more }

A telemetry destination was deleted.



PlatformTelemetryDestinationUpdated object{ type: "platform\_telemetry\_destination\_updated", actor, telemetry\_destination\_id, 6 more }

A telemetry destination's configuration was updated. State changes and changes of its workspace scope (the type, or the list through an update's workspace\_ids) are included; the workspaces an update took off or put on the list are also recorded as workspace\_removed and workspace\_added activities. Previous and current values are recorded only for the endpoint URL, the traces URL, the content mode and the workspaces type.



PlatformTelemetryDestinationWorkspaceAdded object{ type: "platform\_telemetry\_destination\_workspace\_added", actor, telemetry\_destination\_id, 5 more }

A workspace was added to the workspace list of a telemetry destination. When the list type is "include", the destination starts to receive the spans of that workspace; when it is "exclude", the destination stops receiving them.



PlatformTelemetryDestinationWorkspaceRemoved object{ type: "platform\_telemetry\_destination\_workspace\_removed", actor, telemetry\_destination\_id, 5 more }

A workspace was removed from the workspace list of a telemetry destination, by a change to the list or because the destination was deleted. When the list type is "include", the destination stops receiving the spans of that workspace; when it is "exclude", the destination receives them again unless the destination was deleted.



PlatformUsageReportClaudeCodeViewed object{ type: "platform\_usage\_report\_claude\_code\_viewed", actor, id, 3 more }

The Claude Code usage report was viewed.



PlatformUsageReportMessagesViewed object{ type: "platform\_usage\_report\_messages\_viewed", actor, id, 3 more }

The messages usage report was viewed.



PlatformUserProfileDeleted object{ type: "platform\_user\_profile\_deleted", actor, user\_profile\_id, 4 more }

A user profile was deleted.



PlatformUserProfileGoogleManagedDataControlsUpdated object{ type: "platform\_user\_profile\_google\_managed\_data\_controls\_updated", actor, user\_profile\_id, 5 more }

The Google-managed data controls of a user profile were updated.



PlatformVaultArchived object{ type: "platform\_vault\_archived", actor, vault\_id, 5 more }

A vault was archived on the API platform. Credentials stored in the vault were archived with it.



PlatformVaultCreated object{ type: "platform\_vault\_created", actor, vault\_id, 5 more }

A vault was created on the API platform. Vaults are workspace-scoped containers that store credentials that agents use to access external tools.



PlatformVaultCredentialArchived object{ type: "platform\_vault\_credential\_archived", actor, credential\_id, 6 more }

A vault credential was archived on the API platform.



PlatformVaultCredentialCreated object{ type: "platform\_vault\_credential\_created", actor, credential\_id, 6 more }

A credential was added to a vault on the API platform.



PlatformVaultCredentialDeleted object{ type: "platform\_vault\_credential\_deleted", actor, credential\_id, 6 more }

A vault credential was permanently deleted on the API platform.



PlatformVaultCredentialUpdated object{ type: "platform\_vault\_credential\_updated", actor, credential\_id, 7 more }

A vault credential's settings were updated on the API platform.



PlatformVaultDeleted object{ type: "platform\_vault\_deleted", actor, vault\_id, 5 more }

A vault was permanently deleted on the API platform. Credentials stored in the vault were deleted with it.



PlatformVaultUpdated object{ type: "platform\_vault\_updated", actor, vault\_id, 6 more }

A vault's settings were updated on the API platform.



PlatformWebhookEndpointCreated object{ type: "platform\_webhook\_endpoint\_created", actor, url, 6 more }

A webhook endpoint was created.



PlatformWebhookEndpointDeleted object{ type: "platform\_webhook\_endpoint\_deleted", actor, webhook\_endpoint\_id, 5 more }

A webhook endpoint was deleted.



PlatformWebhookEndpointSecretUpdated object{ type: "platform\_webhook\_endpoint\_secret\_updated", actor, webhook\_endpoint\_id, 5 more }

A webhook endpoint's signing secret was rotated. The previous secret was invalidated immediately.



PlatformWebhookEndpointUpdated object{ type: "platform\_webhook\_endpoint\_updated", actor, webhook\_endpoint\_id, 5 more }

A webhook endpoint's configuration was updated.



PlatformWorkspaceAnthropicHumanReviewUpdated object{ type: "platform\_workspace\_anthropic\_human\_review\_updated", actor, workspace\_id, 6 more }

The Anthropic human review setting of a workspace was enabled or disabled.



PlatformWorkspaceArchived object{ type: "platform\_workspace\_archived", actor, workspace\_id, 4 more }

A workspace was archived.



PlatformWorkspaceCreated object{ type: "platform\_workspace\_created", actor, workspace\_id, 11 more }

A workspace was created.



PlatformWorkspaceExternalStorageAttached object{ type: "platform\_workspace\_external\_storage\_attached", actor, external\_storage\_id, 5 more }

External Storage was attached to a workspace. Once the attach takes effect, the prompts and completions Anthropic retains from the workspace go to the storage's bucket.



PlatformWorkspaceExternalStorageDetached object{ type: "platform\_workspace\_external\_storage\_detached", actor, external\_storage\_id, 5 more }

External Storage was detached from a workspace, by an update that cleared or changed the workspace's storage, or by archiving the workspace.



PlatformWorkspaceInferenceDataRetentionDisabled object{ type: "platform\_workspace\_inference\_data\_retention\_disabled", actor, workspace\_id, 5 more }

The zero data retention override was disabled for a workspace.



PlatformWorkspaceInferenceDataRetentionEnabled object{ type: "platform\_workspace\_inference\_data\_retention\_enabled", actor, workspace\_id, 5 more }

The zero data retention override was enabled for a workspace.



PlatformWorkspaceMemberAdded object{ type: "platform\_workspace\_member\_added", actor, user\_id, 6 more }

A member was added to a workspace.



PlatformWorkspaceMemberRemoved object{ type: "platform\_workspace\_member\_removed", actor, user\_id, 5 more }

A member was removed from a workspace.



PlatformWorkspaceMemberUpdated object{ type: "platform\_workspace\_member\_updated", actor, user\_id, 6 more }

A workspace member was updated.



PlatformWorkspaceMemberViewed object{ type: "platform\_workspace\_member\_viewed", actor, user\_id, 5 more }

A workspace member was viewed.



PlatformWorkspaceMembersListed object{ type: "platform\_workspace\_members\_listed", actor, workspace\_id, 4 more }

Workspace members were listed.



PlatformWorkspaceRateLimitDeleted object{ type: "platform\_workspace\_rate\_limit\_deleted", actor, limiter\_type, 6 more }

A workspace rate limit was deleted.



PlatformWorkspaceRateLimitUpdated object{ type: "platform\_workspace\_rate\_limit\_updated", actor, limiter\_type, 7 more }

A workspace rate limit was created or updated.



PlatformWorkspaceUpdated object{ type: "platform\_workspace\_updated", actor, workspace\_id, 5 more }

A workspace was updated.



PlatformWorkspaceUserProfileAttached object{ type: "platform\_workspace\_user\_profile\_attached", actor, user\_profile\_id, 5 more }

A user profile was attached to a workspace, so that inference requests served by the workspace must name that profile.



ClaudePluginCreated object{ type: "claude\_plugin\_created", actor, id, 5 more }

Plugin was created.



ClaudePluginDeleted object{ type: "claude\_plugin\_deleted", actor, id, 5 more }

Plugin was deleted.



ClaudePluginDisabled object{ type: "claude\_plugin\_disabled", actor, id, 6 more }

User disabled a plugin for their account.



ClaudePluginEnabled object{ type: "claude\_plugin\_enabled", actor, id, 6 more }

User enabled a plugin for their account.



PluginInstallationPreferenceUpdated object{ type: "plugin\_installation\_preference\_updated", actor, marketplace\_id, 12 more }

An org admin changed the installation preference for a plugin.



ClaudePluginReplaced object{ type: "claude\_plugin\_replaced", actor, id, 5 more }

Plugin was replaced.



ClaudePluginSecurityScanCompleted object{ type: "claude\_plugin\_security\_scan\_completed", actor, scan\_id, 8 more }

A security scan of a plugin completed and produced a verdict.



ClaudePluginUpdated object{ type: "claude\_plugin\_updated", actor, id, 5 more }

Plugin was updated.



PrepaidAutoRechargeDisabled object{ type: "prepaid\_auto\_recharge\_disabled", actor, id, 3 more }

Auto-recharge was disabled for API prepaid org.



PrepaidAutoRechargeUpdated object{ type: "prepaid\_auto\_recharge\_updated", actor, id, 5 more }

Auto-recharge settings were updated for API prepaid org.



PrepaidExtraUsageAutoReloadDisabled object{ type: "prepaid\_extra\_usage\_auto\_reload\_disabled", actor, id, 3 more }

Prepaid usage credit auto-reload was disabled.



PrepaidExtraUsageAutoReloadEnabled object{ type: "prepaid\_extra\_usage\_auto\_reload\_enabled", actor, id, 3 more }

Prepaid usage credit auto-reload was enabled.



PrepaidExtraUsageAutoReloadSettingsUpdated object{ type: "prepaid\_extra\_usage\_auto\_reload\_settings\_updated", actor, id, 3 more }

Prepaid usage credit auto-reload settings were updated.



PrimaryOwnerTransferred object{ type: "primary\_owner\_transferred", actor, new\_owner\_id, 5 more }

Primary owner role was transferred to another org member.



ClaudeProjectArchived object{ type: "claude\_project\_archived", actor, claude\_project\_id, 4 more }

A Claude project was archived.



ClaudeProjectCreated object{ type: "claude\_project\_created", actor, claude\_project\_id, 4 more }

A Claude project was created.



ClaudeProjectDeleted object{ type: "claude\_project\_deleted", actor, claude\_project\_id, 4 more }

A Claude project was deleted.



ClaudeProjectDocumentAccessFailed object{ type: "claude\_project\_document\_access\_failed", actor, claude\_project\_id, 6 more }

An attempt to access a document in a Claude project failed.



ClaudeProjectDocumentBulkDeletionAuditTruncated object{ type: "claude\_project\_document\_bulk\_deletion\_audit\_truncated", actor, audited\_count, 6 more }

A bulk request to delete documents from a Claude project failed with more documents requested than were individually recorded in the audit log.



ClaudeProjectDocumentDeleted object{ type: "claude\_project\_document\_deleted", actor, claude\_project\_document\_id, 6 more }

A document was deleted from a Claude project.



ClaudeProjectDocumentDeletionFailed object{ type: "claude\_project\_document\_deletion\_failed", actor, claude\_project\_id, 6 more }

A request to delete a document from a Claude project failed.



ClaudeProjectDocumentUpdated object{ type: "claude\_project\_document\_updated", actor, claude\_project\_document\_id, 7 more }

The content of a document in a Claude project was replaced in place.



ClaudeProjectDocumentUploaded object{ type: "claude\_project\_document\_uploaded", actor, claude\_project\_document\_id, 8 more }

A document was uploaded to a Claude project.



ClaudeProjectDocumentViewed object{ type: "claude\_project\_document\_viewed", actor, claude\_project\_document\_id, 6 more }

A document in a Claude project was viewed.



ClaudeProjectFileAccessFailed object{ type: "claude\_project\_file\_access\_failed", actor, claude\_file\_id, 5 more }

An attempt to access a file in a Claude project failed.



ClaudeProjectFileBulkDeletionAuditTruncated object{ type: "claude\_project\_file\_bulk\_deletion\_audit\_truncated", actor, audited\_count, 6 more }

A bulk request to delete files from a Claude project failed with more files requested than were individually recorded in the audit log.



ClaudeProjectFileDeleted object{ type: "claude\_project\_file\_deleted", actor, claude\_file\_id, 5 more }

A file was deleted from a Claude project.



ClaudeProjectFileDeletionFailed object{ type: "claude\_project\_file\_deletion\_failed", actor, claude\_project\_id, 5 more }

A request to delete a file from a Claude project failed.



ClaudeProjectFileUploaded object{ type: "claude\_project\_file\_uploaded", actor, claude\_file\_id, 8 more }

A file was uploaded to a Claude project.



ClaudeProjectReported object{ type: "claude\_project\_reported", actor, claude\_project\_id, 4 more }

A Claude project was reported.



ClaudeProjectSharingUpdated object{ type: "claude\_project\_sharing\_updated", actor, audience, 5 more }

A Claude project's sharing settings were updated.



ClaudeProjectViewed object{ type: "claude\_project\_viewed", actor, claude\_project\_id, 5 more }

A Claude project was viewed.



ClaudePubsecIdentityConfigured object{ type: "claude\_pubsec\_identity\_configured", actor, idp\_saml\_config\_updated, 6 more }

SAML IdP configuration updated for a public sector organization.



RbacRoleAssigned object{ type: "rbac\_role\_assigned", actor, principal\_id, 6 more }

Admin assigned an RBAC custom role to a principal.



RbacRoleCreated object{ type: "rbac\_role\_created", actor, role\_id, 5 more }

Admin created an RBAC custom role.



RbacRoleDeleted object{ type: "rbac\_role\_deleted", actor, role\_id, 4 more }

Admin deleted an RBAC custom role.



RbacRoleGrantUpdated object{ type: "rbac\_role\_grant\_updated", action, actor, 6 more }

Admin requested a capability grant for an RBAC custom role, or removed it.

Records the admin's change to the role. Whether the grant is currently in
effect on the role is reported separately.



RbacRolePermissionAdded object{ type: "rbac\_role\_permission\_added", action, actor, 7 more }

A permission was added to an RBAC custom role.

A request records one activity per permission it asks to add, including any
the role already had, so a retry still leaves a complete audit record.



RbacRolePermissionRemoved object{ type: "rbac\_role\_permission\_removed", action, actor, 7 more }

A permission was removed from an RBAC custom role.

A request records one activity per permission it asks to remove, including
any the role already lacked, so a retry still leaves a complete audit
record.



RbacRoleUnassigned object{ type: "rbac\_role\_unassigned", actor, principal\_id, 6 more }

Admin unassigned an RBAC custom role from a principal.



RbacRoleUpdated object{ type: "rbac\_role\_updated", actor, role\_id, 4 more }

Admin updated an RBAC custom role.



RoleAssignmentGranted object{ type: "role\_assignment\_granted", actor, id, 10 more }

Role assignment was granted.



RoleAssignmentRevoked object{ type: "role\_assignment\_revoked", actor, id, 9 more }

Role assignment was revoked.



SSOLoginFailed object{ type: "sso\_login\_failed", actor, id, 4 more }

An SSO sign-in attempt failed.



SSOLoginInitiated object{ type: "sso\_login\_initiated", actor, id, 4 more }

A user started an SSO sign-in flow.



SSOLoginSucceeded object{ type: "sso\_login\_succeeded", actor, id, 6 more }

A user successfully signed in with SSO.



SSOSecondFactorMagicLink object{ type: "sso\_second\_factor\_magic\_link", actor, id, 3 more }

SSO second factor magic link was used.



ScimUserCreated object{ type: "scim\_user\_created", actor, user\_id, 4 more }

A SCIM user was provisioned.



ScimUserDeleted object{ type: "scim\_user\_deleted", actor, user\_id, 6 more }

A SCIM user was deleted.



ScimUserUpdated object{ type: "scim\_user\_updated", actor, user\_id, 4 more }

A SCIM user was updated.



ScopedAPIKeyDeleted object{ type: "scoped\_api\_key\_deleted", actor, api\_key\_id, 6 more }

A scoped API key was deleted.



ScopedAPIKeyUpdated object{ type: "scoped\_api\_key\_updated", actor, api\_key\_id, 5 more }

A scoped API key was renamed or its activation state changed.



SeatTierChangesCancelled object{ type: "seat\_tier\_changes\_cancelled", actor, id, 3 more }

Scheduled seat tier downgrades were cancelled.



SeatTiersPurchased object{ type: "seat\_tiers\_purchased", actor, id, 4 more }

Seat tiers were purchased or upgraded on a subscription.



ServiceCreated object{ type: "service\_created", actor, service\_name, 4 more }

Activity logged when an org service is explicitly created.



ServiceDeleted object{ type: "service\_deleted", actor, service\_name, 4 more }

Activity logged when an org service is deleted.



ServiceKeyCreated object{ type: "service\_key\_created", actor, is\_service\_created, 8 more }

Activity logged when a new org service key is created.



ServiceKeyRevoked object{ type: "service\_key\_revoked", actor, service\_key\_id, 5 more }

Activity logged when an org service key is revoked.



SessionRevoked object{ type: "session\_revoked", actor, id, 3 more }

User revoked a specific session.



SessionShareAccessed object{ type: "session\_share\_accessed", actor, id, 4 more }

Session share was accessed.



SessionShareCreated object{ type: "session\_share\_created", actor, id, 5 more }

Session share was created.



SessionShareRevoked object{ type: "session\_share\_revoked", actor, id, 5 more }

Session share was revoked.



ClaudeSkillCreated object{ type: "claude\_skill\_created", actor, id, 8 more }

Skill was created.



ClaudeSkillDeleted object{ type: "claude\_skill\_deleted", actor, id, 10 more }

Skill was deleted.



ClaudeSkillDisabled object{ type: "claude\_skill\_disabled", actor, id, 5 more }

User disabled a skill for their account.



ClaudeSkillEnabled object{ type: "claude\_skill\_enabled", actor, id, 5 more }

User enabled a skill for their account.



ClaudeSkillReplaced object{ type: "claude\_skill\_replaced", actor, id, 8 more }

Skill was replaced.



ClaudeSkillSecurityScanCompleted object{ type: "claude\_skill\_security\_scan\_completed", actor, scan\_id, 8 more }

A security scan of a skill completed and produced a verdict.



SlackWorkspaceClaimRevoked object{ type: "slack\_workspace\_claim\_revoked", actor, slack\_team\_id, 5 more }

A Slack workspace or Enterprise Grid organization was disconnected from the organization for Claude in Slack.



SlackWorkspaceClaimed object{ type: "slack\_workspace\_claimed", actor, slack\_team\_id, 5 more }

A Slack workspace or Enterprise Grid organization was connected to the organization for Claude in Slack.



SocialLoginSucceeded object{ type: "social\_login\_succeeded", actor, provider, 6 more }

A user successfully signed in with a social identity provider (Google, Apple, or Microsoft).



StepUpAuthenticationFailed object{ type: "step\_up\_authentication\_failed", actor, method, 6 more }

An additional identity check failed.



StepUpAuthenticationSucceeded object{ type: "step\_up\_authentication\_succeeded", actor, method, 5 more }

The user completed an additional identity check to confirm a sensitive action.



StepUpCredentialEnrolled object{ type: "step\_up\_credential\_enrolled", actor, credential\_id, 4 more }

A user enrolled a passkey for confirming sensitive actions on their account.



StepUpCredentialRevoked object{ type: "step\_up\_credential\_revoked", actor, credential\_id, 4 more }

A passkey for confirming sensitive actions was removed from a user's account.



SubscriptionCancellationScheduled object{ type: "subscription\_cancellation\_scheduled", actor, id, 3 more }

Subscription cancellation was scheduled at end of billing period.



SubscriptionQuantityUpdated object{ type: "subscription\_quantity\_updated", actor, added\_seats, 6 more }

Contracted subscription seat quantity was updated.



SubscriptionRenewed object{ type: "subscription\_renewed", actor, id, 5 more }

A subscription was renewed.



SubscriptionResumed object{ type: "subscription\_resumed", actor, id, 3 more }

A scheduled subscription cancellation was reversed.



SubscriptionStarted object{ type: "subscription\_started", actor, id, 6 more }

A new subscription was created (Team or Enterprise).



SubscriptionUpgraded object{ type: "subscription\_upgraded", actor, id, 5 more }

Subscription plan was upgraded (e.g. Team to Enterprise).



TrustedDeviceCredentialRotated object{ type: "trusted\_device\_credential\_rotated", actor, trusted\_device\_id, 4 more }

The identity-verification credential of a trusted device was rotated to a new key.



TrustedDeviceEnrolled object{ type: "trusted\_device\_enrolled", actor, enrollment\_method, 6 more }

A device was enrolled as a trusted device for the user's account. Trusted devices can be used to confirm the user's identity for sensitive actions.



TrustedDeviceRevoked object{ type: "trusted\_device\_revoked", actor, reason, 6 more }

A trusted device was removed from the user's account.



TunnelArchived object{ type: "tunnel\_archived", actor, tunnel\_id, 4 more }

An MCP tunnel was archived.



TunnelCertificateAdded object{ type: "tunnel\_certificate\_added", actor, certificate\_id, 6 more }

An inner-TLS CA certificate was added to a tunnel.



TunnelCertificateRevoked object{ type: "tunnel\_certificate\_revoked", actor, certificate\_id, 6 more }

An inner-TLS CA certificate was revoked from a tunnel.



TunnelCreated object{ type: "tunnel\_created", actor, tunnel\_id, 5 more }

An MCP tunnel was created.



TunnelTokenMinted object{ type: "tunnel\_token\_minted", actor, token\_id, 6 more }

An access token for MCP tunnels was created.



TunnelTokenRevealed object{ type: "tunnel\_token\_revealed", actor, tunnel\_id, 5 more }

The Cloudflare connector secret for a tunnel was revealed to the caller.



TunnelTokenRevoked object{ type: "tunnel\_token\_revoked", actor, token\_id, 5 more }

An access token for MCP tunnels was revoked.



TunnelTokenRotated object{ type: "tunnel\_token\_rotated", actor, tunnel\_id, 6 more }

The Cloudflare connector secret for a tunnel was rotated.

`tunnel_token_id` is the id of the *newly-issued* token. The previous
token is invalidated by the rotation and its id is not recorded here.



TwoStepVerificationMethodAdded object{ type: "two\_step\_verification\_method\_added", actor, method\_id, 6 more }

A two-step verification method was added to a user's account.



TwoStepVerificationMethodRemoved object{ type: "two\_step\_verification\_method\_removed", actor, method\_id, 6 more }

A two-step verification method was removed from a user's account.



UserConsentRecorded object{ type: "user\_consent\_recorded", actor, consent\_type, 6 more }

User granted a consent for a specific entity (e.g. consumer health consent for an MCP server).



UserConsentRevoked object{ type: "user\_consent\_revoked", actor, id, 7 more }

User revoked a previously granted consent for a specific entity.



ClaudeUserRoleUpdated object{ type: "claude\_user\_role\_updated", actor, user\_email, 7 more }

A user's role within the organization was changed, or the user was added to or removed from the organization.



ClaudeUserSettingsUpdated object{ type: "claude\_user\_settings\_updated", actor, updates, 4 more }

User updated their personal settings. Only changes to `account_advisor_memory_enabled`, `analysis_tool_enabled`, `artifacts_enabled`, `claude_code_pr_steward_enabled`, `claude_code_pr_steward_instructions`, `cli_op_permissions_enabled`, `conversation_preferences`, `cowork_global_instructions`, `enabled_saffron` (memory, when saved for one organization), `google_calendar_integration_enabled`, `mcp_tools_enabled`, `past_chat_search_enabled` (when saved for one organization) and `web_search_enabled` are recorded; older events may also list other settings. The `previous_value` and `current_value` of `mcp_tools_enabled` can be null or absent, and are always null when `organization_id` is null.



VerificationEvidenceSubmitted object{ type: "verification\_evidence\_submitted", actor, verification\_id, 5 more }

Verification evidence was submitted for an organization's verification.



VerificationPortalAccountLinked object{ type: "verification\_portal\_account\_linked", account\_id, account\_type, 5 more }

An account was linked to the organization in the Verification Portal.



VerificationPortalAccountUnlinked object{ type: "verification\_portal\_account\_unlinked", account\_id, account\_type, 5 more }

An account that had been linked in the Verification Portal was unlinked from the organization.



VerificationProgramApplicationCreated object{ type: "verification\_program\_application\_created", actor, program\_slug, 4 more }

An organization applied to a verification program.



WorkspaceMemberSpendLimitCreated object{ type: "workspace\_member\_spend\_limit\_created", actor, id, 7 more }

A per-member or workspace-default Claude Code spend limit was created.



WorkspaceMemberSpendLimitDeleted object{ type: "workspace\_member\_spend\_limit\_deleted", actor, id, 6 more }

A per-member or workspace-default Claude Code spend limit was deleted.



WorkspaceMemberSpendLimitUpdated object{ type: "workspace\_member\_spend\_limit\_updated", actor, id, 7 more }

A per-member Claude Code spend limit amount was updated.



WorkspaceSpendLimitAlertEmailsUpdated object{ type: "workspace\_spend\_limit\_alert\_emails\_updated", actor, id, 5 more }

Spend limit alert email recipients were updated for a workspace.



WorkspaceSpendLimitCreated object{ type: "workspace\_spend\_limit\_created", actor, id, 8 more }

A workspace-level API spend limit was created.



WorkspaceSpendLimitDeleted object{ type: "workspace\_spend\_limit\_deleted", actor, id, 7 more }

A workspace-level API spend limit was deleted.



WorkspaceSpendLimitUpdated object{ type: "workspace\_spend\_limit\_updated", actor, id, 9 more }

The amount of a workspace-level API spend limit was changed.

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fhttp%2Fcompliance%2Factivities+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
