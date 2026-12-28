# Webhooks

API versionAPI version: 2023-06-01

LanguageLanguage: Java



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/java/beta/webhooks).

##### Endpoints

##### [Unwrap](https://platform.claude.com/docs/en/api/java/beta/webhooks/unwrap?version=2023-06-01)

[UnwrapWebhookEvent](https://platform.claude.com/docs/en/api/java/beta/webhooks?version=2023-06-01) beta().webhooks().unwrap(unwrapParams)

Function

Verifies the webhook signature from the `webhook-id`, `webhook-timestamp` and `webhook-signature`
headers using your webhook signing key, then parses the payload into an event. Fails if the
signature is missing or invalid.

##### [Parse Unverified](https://platform.claude.com/docs/en/api/java/beta/webhooks/parse_unverified?version=2023-06-01)

[UnwrapWebhookEvent](https://platform.claude.com/docs/en/api/java/beta/webhooks?version=2023-06-01) beta().webhooks().parseUnverified(body)

Function

Parses a webhook payload into an event without verifying its signature. Prefer `unwrap()` unless
you have already verified the signature yourself.

##### Models



class BetaWebhookAgentArchivedEventData { type = "agent.archived"; id; organizationId; workspaceId; }

JsonValue type = "agent.archived"

String id

ID of the agent that triggered the event.

String organizationId

String workspaceId



class BetaWebhookAgentCreatedEventData { type = "agent.created"; id; organizationId; workspaceId; }

JsonValue type = "agent.created"

String id

ID of the agent that triggered the event.

String organizationId

String workspaceId



class BetaWebhookAgentDeletedEventData { type = "agent.deleted"; id; organizationId; workspaceId; }

JsonValue type = "agent.deleted"

String id

ID of the agent that triggered the event.

String organizationId

String workspaceId



class BetaWebhookAgentUpdatedEventData { type = "agent.updated"; id; organizationId; workspaceId; }

JsonValue type = "agent.updated"

String id

ID of the agent that triggered the event.

String organizationId

String workspaceId



class BetaWebhookDeploymentArchivedEventData { type = "deployment.archived"; id; organizationId; workspaceId; }

JsonValue type = "deployment.archived"

String id

ID of the deployment that triggered the event.

String organizationId

String workspaceId



class BetaWebhookDeploymentCreatedEventData { type = "deployment.created"; id; organizationId; workspaceId; }

JsonValue type = "deployment.created"

String id

ID of the deployment that triggered the event.

String organizationId

String workspaceId



class BetaWebhookDeploymentDeletedEventData { type = "deployment.deleted"; id; organizationId; workspaceId; }

JsonValue type = "deployment.deleted"

String id

ID of the deployment that triggered the event.

String organizationId

String workspaceId



class BetaWebhookDeploymentPausedEventData { type = "deployment.paused"; id; organizationId; workspaceId; }

JsonValue type = "deployment.paused"

String id

ID of the deployment that triggered the event.

String organizationId

String workspaceId



class BetaWebhookDeploymentRunFailedEventData { type = "deployment\_run.failed"; id; organizationId; workspaceId; }

JsonValue type = "deployment\_run.failed"

String id

ID of the deployment run that triggered the event.

String organizationId

String workspaceId



class BetaWebhookDeploymentRunStartedEventData { type = "deployment\_run.started"; id; organizationId; workspaceId; }

JsonValue type = "deployment\_run.started"

String id

ID of the deployment run that triggered the event.

String organizationId

String workspaceId



class BetaWebhookDeploymentRunSucceededEventData { type = "deployment\_run.succeeded"; id; organizationId; workspaceId; }

JsonValue type = "deployment\_run.succeeded"

String id

ID of the deployment run that triggered the event.

String organizationId

String workspaceId



class BetaWebhookDeploymentUnpausedEventData { type = "deployment.unpaused"; id; organizationId; workspaceId; }

JsonValue type = "deployment.unpaused"

String id

ID of the deployment that triggered the event.

String organizationId

String workspaceId



class BetaWebhookDeploymentUpdatedEventData { type = "deployment.updated"; id; organizationId; workspaceId; }

JsonValue type = "deployment.updated"

String id

ID of the deployment that triggered the event.

String organizationId

String workspaceId



class BetaWebhookEnvironmentArchivedEventData { type = "environment.archived"; id; organizationId; workspaceId; }

JsonValue type = "environment.archived"

String id

ID of the environment that triggered the event.

String organizationId

String workspaceId



class BetaWebhookEnvironmentCreatedEventData { type = "environment.created"; id; organizationId; workspaceId; }

JsonValue type = "environment.created"

String id

ID of the environment that triggered the event.

String organizationId

String workspaceId



class BetaWebhookEnvironmentDeletedEventData { type = "environment.deleted"; id; organizationId; workspaceId; }

JsonValue type = "environment.deleted"

String id

ID of the environment that triggered the event.

String organizationId

String workspaceId



class BetaWebhookEnvironmentUpdatedEventData { type = "environment.updated"; id; organizationId; workspaceId; }

JsonValue type = "environment.updated"

String id

ID of the environment that triggered the event.

String organizationId

String workspaceId



class UnwrapWebhookEvent { type = "event"; id; createdAt; data; }

JsonValue type = "event"

Object type. Always `event` for webhook payloads.

String id

Unique event identifier for idempotency.



OffsetDateTime createdAt

RFC 3339 timestamp when the event occurred.

formatdate-time



[BetaWebhookEventData](https://platform.claude.com/docs/en/api/java/beta/webhooks?version=2023-06-01) data

One of the following:



class BetaWebhookSessionCreatedEventData { type = "session.created"; id; organizationId; workspaceId; }

JsonValue type = "session.created"

String id

ID of the session that triggered the event.

String organizationId

String workspaceId



class BetaWebhookSessionPendingEventData { type = "session.pending"; id; organizationId; workspaceId; }

JsonValue type = "session.pending"

String id

ID of the session that triggered the event.

String organizationId

String workspaceId



class BetaWebhookSessionRunningEventData { type = "session.running"; id; organizationId; workspaceId; }

JsonValue type = "session.running"

String id

ID of the session that triggered the event.

String organizationId

String workspaceId



class BetaWebhookSessionIdledEventData { type = "session.idled"; id; organizationId; workspaceId; }

JsonValue type = "session.idled"

String id

ID of the session that triggered the event.

String organizationId

String workspaceId



class BetaWebhookSessionRequiresActionEventData { type = "session.requires\_action"; id; organizationId; workspaceId; }

JsonValue type = "session.requires\_action"

String id

ID of the session that triggered the event.

String organizationId

String workspaceId



class BetaWebhookSessionArchivedEventData { type = "session.archived"; id; organizationId; workspaceId; }

JsonValue type = "session.archived"

String id

ID of the session that triggered the event.

String organizationId

String workspaceId



class BetaWebhookSessionDeletedEventData { type = "session.deleted"; id; organizationId; workspaceId; }

JsonValue type = "session.deleted"

String id

ID of the session that triggered the event.

String organizationId

String workspaceId



class BetaWebhookSessionStatusRescheduledEventData { type = "session.status\_rescheduled"; id; organizationId; workspaceId; }

JsonValue type = "session.status\_rescheduled"

String id

ID of the session that triggered the event.

String organizationId

String workspaceId



class BetaWebhookSessionStatusRunStartedEventData { type = "session.status\_run\_started"; id; organizationId; workspaceId; }

JsonValue type = "session.status\_run\_started"

String id

ID of the session that triggered the event.

String organizationId

String workspaceId



class BetaWebhookSessionStatusIdledEventData { type = "session.status\_idled"; id; organizationId; workspaceId; }

JsonValue type = "session.status\_idled"

String id

ID of the session that triggered the event.

String organizationId

String workspaceId



class BetaWebhookSessionStatusTerminatedEventData { type = "session.status\_terminated"; id; organizationId; workspaceId; }

JsonValue type = "session.status\_terminated"

String id

ID of the session that triggered the event.

String organizationId

String workspaceId



class BetaWebhookSessionThreadCreatedEventData { type = "session.thread\_created"; id; organizationId; /\* 2 more \*/ }

JsonValue type = "session.thread\_created"

String id

ID of the session that triggered the event.

String organizationId

String sessionThreadId

ID of the session thread this event refers to.

String workspaceId



class BetaWebhookSessionThreadIdledEventData { type = "session.thread\_idled"; id; organizationId; /\* 2 more \*/ }

JsonValue type = "session.thread\_idled"

String id

ID of the session that triggered the event.

String organizationId

String sessionThreadId

ID of the session thread this event refers to.

String workspaceId



class BetaWebhookSessionThreadTerminatedEventData { type = "session.thread\_terminated"; id; organizationId; /\* 2 more \*/ }

JsonValue type = "session.thread\_terminated"

String id

ID of the session that triggered the event.

String organizationId

String sessionThreadId

ID of the session thread this event refers to.

String workspaceId



class BetaWebhookSessionOutcomeEvaluationEndedEventData { type = "session.outcome\_evaluation\_ended"; id; organizationId; workspaceId; }

JsonValue type = "session.outcome\_evaluation\_ended"

String id

ID of the session that triggered the event.

String organizationId

String workspaceId



class BetaWebhookVaultCreatedEventData { type = "vault.created"; id; organizationId; workspaceId; }

JsonValue type = "vault.created"

String id

ID of the vault that triggered the event.

String organizationId

String workspaceId



class BetaWebhookVaultArchivedEventData { type = "vault.archived"; id; organizationId; workspaceId; }

JsonValue type = "vault.archived"

String id

ID of the vault that triggered the event.

String organizationId

String workspaceId



class BetaWebhookVaultDeletedEventData { type = "vault.deleted"; id; organizationId; workspaceId; }

JsonValue type = "vault.deleted"

String id

ID of the vault that triggered the event.

String organizationId

String workspaceId



class BetaWebhookVaultCredentialCreatedEventData { type = "vault\_credential.created"; id; organizationId; /\* 2 more \*/ }

JsonValue type = "vault\_credential.created"

String id

ID of the vault credential that triggered the event.

String organizationId

String vaultId

ID of the vault that owns this credential.

String workspaceId



class BetaWebhookVaultCredentialArchivedEventData { type = "vault\_credential.archived"; id; organizationId; /\* 2 more \*/ }

JsonValue type = "vault\_credential.archived"

String id

ID of the vault credential that triggered the event.

String organizationId

String vaultId

ID of the vault that owns this credential.

String workspaceId



class BetaWebhookVaultCredentialDeletedEventData { type = "vault\_credential.deleted"; id; organizationId; /\* 2 more \*/ }

JsonValue type = "vault\_credential.deleted"

String id

ID of the vault credential that triggered the event.

String organizationId

String vaultId

ID of the vault that owns this credential.

String workspaceId



class BetaWebhookVaultCredentialRefreshFailedEventData { type = "vault\_credential.refresh\_failed"; id; organizationId; /\* 2 more \*/ }

JsonValue type = "vault\_credential.refresh\_failed"

String id

ID of the vault credential that triggered the event.

String organizationId

String vaultId

ID of the vault that owns this credential.

String workspaceId



class BetaWebhookSessionUpdatedEventData { type = "session.updated"; id; organizationId; workspaceId; }

JsonValue type = "session.updated"

String id

ID of the session that triggered the event.

String organizationId

String workspaceId



class BetaWebhookAgentCreatedEventData { type = "agent.created"; id; organizationId; workspaceId; }

JsonValue type = "agent.created"

String id

ID of the agent that triggered the event.

String organizationId

String workspaceId



class BetaWebhookAgentArchivedEventData { type = "agent.archived"; id; organizationId; workspaceId; }

JsonValue type = "agent.archived"

String id

ID of the agent that triggered the event.

String organizationId

String workspaceId



class BetaWebhookAgentDeletedEventData { type = "agent.deleted"; id; organizationId; workspaceId; }

JsonValue type = "agent.deleted"

String id

ID of the agent that triggered the event.

String organizationId

String workspaceId



class BetaWebhookDeploymentPausedEventData { type = "deployment.paused"; id; organizationId; workspaceId; }

JsonValue type = "deployment.paused"

String id

ID of the deployment that triggered the event.

String organizationId

String workspaceId



class BetaWebhookDeploymentRunFailedEventData { type = "deployment\_run.failed"; id; organizationId; workspaceId; }

JsonValue type = "deployment\_run.failed"

String id

ID of the deployment run that triggered the event.

String organizationId

String workspaceId



class BetaWebhookDeploymentCreatedEventData { type = "deployment.created"; id; organizationId; workspaceId; }

JsonValue type = "deployment.created"

String id

ID of the deployment that triggered the event.

String organizationId

String workspaceId



class BetaWebhookDeploymentUpdatedEventData { type = "deployment.updated"; id; organizationId; workspaceId; }

JsonValue type = "deployment.updated"

String id

ID of the deployment that triggered the event.

String organizationId

String workspaceId



class BetaWebhookDeploymentUnpausedEventData { type = "deployment.unpaused"; id; organizationId; workspaceId; }

JsonValue type = "deployment.unpaused"

String id

ID of the deployment that triggered the event.

String organizationId

String workspaceId



class BetaWebhookAgentUpdatedEventData { type = "agent.updated"; id; organizationId; workspaceId; }

JsonValue type = "agent.updated"

String id

ID of the agent that triggered the event.

String organizationId

String workspaceId



class BetaWebhookDeploymentArchivedEventData { type = "deployment.archived"; id; organizationId; workspaceId; }

JsonValue type = "deployment.archived"

String id

ID of the deployment that triggered the event.

String organizationId

String workspaceId



class BetaWebhookDeploymentRunStartedEventData { type = "deployment\_run.started"; id; organizationId; workspaceId; }

JsonValue type = "deployment\_run.started"

String id

ID of the deployment run that triggered the event.

String organizationId

String workspaceId



class BetaWebhookDeploymentDeletedEventData { type = "deployment.deleted"; id; organizationId; workspaceId; }

JsonValue type = "deployment.deleted"

String id

ID of the deployment that triggered the event.

String organizationId

String workspaceId



class BetaWebhookDeploymentRunSucceededEventData { type = "deployment\_run.succeeded"; id; organizationId; workspaceId; }

JsonValue type = "deployment\_run.succeeded"

String id

ID of the deployment run that triggered the event.

String organizationId

String workspaceId



class BetaWebhookEnvironmentCreatedEventData { type = "environment.created"; id; organizationId; workspaceId; }

JsonValue type = "environment.created"

String id

ID of the environment that triggered the event.

String organizationId

String workspaceId



class BetaWebhookEnvironmentUpdatedEventData { type = "environment.updated"; id; organizationId; workspaceId; }

JsonValue type = "environment.updated"

String id

ID of the environment that triggered the event.

String organizationId

String workspaceId



class BetaWebhookEnvironmentArchivedEventData { type = "environment.archived"; id; organizationId; workspaceId; }

JsonValue type = "environment.archived"

String id

ID of the environment that triggered the event.

String organizationId

String workspaceId



class BetaWebhookEnvironmentDeletedEventData { type = "environment.deleted"; id; organizationId; workspaceId; }

JsonValue type = "environment.deleted"

String id

ID of the environment that triggered the event.

String organizationId

String workspaceId



class BetaWebhookMemoryStoreCreatedEventData { type = "memory\_store.created"; id; organizationId; workspaceId; }

JsonValue type = "memory\_store.created"

String id

ID of the memory store that triggered the event.

String organizationId

String workspaceId



class BetaWebhookMemoryStoreArchivedEventData { type = "memory\_store.archived"; id; organizationId; workspaceId; }

JsonValue type = "memory\_store.archived"

String id

ID of the memory store that triggered the event.

String organizationId

String workspaceId



class BetaWebhookMemoryStoreDeletedEventData { type = "memory\_store.deleted"; id; organizationId; workspaceId; }

JsonValue type = "memory\_store.deleted"

String id

ID of the memory store that triggered the event.

String organizationId

String workspaceId



class BetaWebhookSessionBudgetReachedEventData { type = "session.budget\_reached"; id; organizationId; workspaceId; }

JsonValue type = "session.budget\_reached"

String id

ID of the session that triggered the event.

String organizationId

String workspaceId



class BetaWebhookUserProfileEnforcementActionOpenedEventData { type = "user\_profile.enforcement\_action\_opened"; id; enforcementActionId; organizationId; }

JsonValue type = "user\_profile.enforcement\_action\_opened"

String id

ID of the user profile the enforcement action is on.

String enforcementActionId

ID (`enac_...`) of the enforcement action that was opened or resolved.

String organizationId



class BetaWebhookUserProfileEnforcementActionResolvedEventData { type = "user\_profile.enforcement\_action\_resolved"; id; enforcementActionId; organizationId; }

JsonValue type = "user\_profile.enforcement\_action\_resolved"

String id

ID of the user profile the enforcement action is on.

String enforcementActionId

ID (`enac_...`) of the enforcement action that was opened or resolved.

String organizationId



class BetaWebhookEventData: union



class BetaWebhookSessionCreatedEventData { type = "session.created"; id; organizationId; workspaceId; }

JsonValue type = "session.created"

String id

ID of the session that triggered the event.

String organizationId

String workspaceId



class BetaWebhookSessionPendingEventData { type = "session.pending"; id; organizationId; workspaceId; }

JsonValue type = "session.pending"

String id

ID of the session that triggered the event.

String organizationId

String workspaceId



class BetaWebhookSessionRunningEventData { type = "session.running"; id; organizationId; workspaceId; }

JsonValue type = "session.running"

String id

ID of the session that triggered the event.

String organizationId

String workspaceId



class BetaWebhookSessionIdledEventData { type = "session.idled"; id; organizationId; workspaceId; }

JsonValue type = "session.idled"

String id

ID of the session that triggered the event.

String organizationId

String workspaceId



class BetaWebhookSessionRequiresActionEventData { type = "session.requires\_action"; id; organizationId; workspaceId; }

JsonValue type = "session.requires\_action"

String id

ID of the session that triggered the event.

String organizationId

String workspaceId



class BetaWebhookSessionArchivedEventData { type = "session.archived"; id; organizationId; workspaceId; }

JsonValue type = "session.archived"

String id

ID of the session that triggered the event.

String organizationId

String workspaceId



class BetaWebhookSessionDeletedEventData { type = "session.deleted"; id; organizationId; workspaceId; }

JsonValue type = "session.deleted"

String id

ID of the session that triggered the event.

String organizationId

String workspaceId



class BetaWebhookSessionStatusRescheduledEventData { type = "session.status\_rescheduled"; id; organizationId; workspaceId; }

JsonValue type = "session.status\_rescheduled"

String id

ID of the session that triggered the event.

String organizationId

String workspaceId



class BetaWebhookSessionStatusRunStartedEventData { type = "session.status\_run\_started"; id; organizationId; workspaceId; }

JsonValue type = "session.status\_run\_started"

String id

ID of the session that triggered the event.

String organizationId

String workspaceId



class BetaWebhookSessionStatusIdledEventData { type = "session.status\_idled"; id; organizationId; workspaceId; }

JsonValue type = "session.status\_idled"

String id

ID of the session that triggered the event.

String organizationId

String workspaceId



class BetaWebhookSessionStatusTerminatedEventData { type = "session.status\_terminated"; id; organizationId; workspaceId; }

JsonValue type = "session.status\_terminated"

String id

ID of the session that triggered the event.

String organizationId

String workspaceId



class BetaWebhookSessionThreadCreatedEventData { type = "session.thread\_created"; id; organizationId; /\* 2 more \*/ }

JsonValue type = "session.thread\_created"

String id

ID of the session that triggered the event.

String organizationId

String sessionThreadId

ID of the session thread this event refers to.

String workspaceId



class BetaWebhookSessionThreadIdledEventData { type = "session.thread\_idled"; id; organizationId; /\* 2 more \*/ }

JsonValue type = "session.thread\_idled"

String id

ID of the session that triggered the event.

String organizationId

String sessionThreadId

ID of the session thread this event refers to.

String workspaceId



class BetaWebhookSessionThreadTerminatedEventData { type = "session.thread\_terminated"; id; organizationId; /\* 2 more \*/ }

JsonValue type = "session.thread\_terminated"

String id

ID of the session that triggered the event.

String organizationId

String sessionThreadId

ID of the session thread this event refers to.

String workspaceId



class BetaWebhookSessionOutcomeEvaluationEndedEventData { type = "session.outcome\_evaluation\_ended"; id; organizationId; workspaceId; }

JsonValue type = "session.outcome\_evaluation\_ended"

String id

ID of the session that triggered the event.

String organizationId

String workspaceId



class BetaWebhookVaultCreatedEventData { type = "vault.created"; id; organizationId; workspaceId; }

JsonValue type = "vault.created"

String id

ID of the vault that triggered the event.

String organizationId

String workspaceId



class BetaWebhookVaultArchivedEventData { type = "vault.archived"; id; organizationId; workspaceId; }

JsonValue type = "vault.archived"

String id

ID of the vault that triggered the event.

String organizationId

String workspaceId



class BetaWebhookVaultDeletedEventData { type = "vault.deleted"; id; organizationId; workspaceId; }

JsonValue type = "vault.deleted"

String id

ID of the vault that triggered the event.

String organizationId

String workspaceId



class BetaWebhookVaultCredentialCreatedEventData { type = "vault\_credential.created"; id; organizationId; /\* 2 more \*/ }

JsonValue type = "vault\_credential.created"

String id

ID of the vault credential that triggered the event.

String organizationId

String vaultId

ID of the vault that owns this credential.

String workspaceId



class BetaWebhookVaultCredentialArchivedEventData { type = "vault\_credential.archived"; id; organizationId; /\* 2 more \*/ }

JsonValue type = "vault\_credential.archived"

String id

ID of the vault credential that triggered the event.

String organizationId

String vaultId

ID of the vault that owns this credential.

String workspaceId



class BetaWebhookVaultCredentialDeletedEventData { type = "vault\_credential.deleted"; id; organizationId; /\* 2 more \*/ }

JsonValue type = "vault\_credential.deleted"

String id

ID of the vault credential that triggered the event.

String organizationId

String vaultId

ID of the vault that owns this credential.

String workspaceId



class BetaWebhookVaultCredentialRefreshFailedEventData { type = "vault\_credential.refresh\_failed"; id; organizationId; /\* 2 more \*/ }

JsonValue type = "vault\_credential.refresh\_failed"

String id

ID of the vault credential that triggered the event.

String organizationId

String vaultId

ID of the vault that owns this credential.

String workspaceId



class BetaWebhookSessionUpdatedEventData { type = "session.updated"; id; organizationId; workspaceId; }

JsonValue type = "session.updated"

String id

ID of the session that triggered the event.

String organizationId

String workspaceId



class BetaWebhookAgentCreatedEventData { type = "agent.created"; id; organizationId; workspaceId; }

JsonValue type = "agent.created"

String id

ID of the agent that triggered the event.

String organizationId

String workspaceId



class BetaWebhookAgentArchivedEventData { type = "agent.archived"; id; organizationId; workspaceId; }

JsonValue type = "agent.archived"

String id

ID of the agent that triggered the event.

String organizationId

String workspaceId



class BetaWebhookAgentDeletedEventData { type = "agent.deleted"; id; organizationId; workspaceId; }

JsonValue type = "agent.deleted"

String id

ID of the agent that triggered the event.

String organizationId

String workspaceId



class BetaWebhookDeploymentPausedEventData { type = "deployment.paused"; id; organizationId; workspaceId; }

JsonValue type = "deployment.paused"

String id

ID of the deployment that triggered the event.

String organizationId

String workspaceId



class BetaWebhookDeploymentRunFailedEventData { type = "deployment\_run.failed"; id; organizationId; workspaceId; }

JsonValue type = "deployment\_run.failed"

String id

ID of the deployment run that triggered the event.

String organizationId

String workspaceId



class BetaWebhookDeploymentCreatedEventData { type = "deployment.created"; id; organizationId; workspaceId; }

JsonValue type = "deployment.created"

String id

ID of the deployment that triggered the event.

String organizationId

String workspaceId



class BetaWebhookDeploymentUpdatedEventData { type = "deployment.updated"; id; organizationId; workspaceId; }

JsonValue type = "deployment.updated"

String id

ID of the deployment that triggered the event.

String organizationId

String workspaceId



class BetaWebhookDeploymentUnpausedEventData { type = "deployment.unpaused"; id; organizationId; workspaceId; }

JsonValue type = "deployment.unpaused"

String id

ID of the deployment that triggered the event.

String organizationId

String workspaceId



class BetaWebhookAgentUpdatedEventData { type = "agent.updated"; id; organizationId; workspaceId; }

JsonValue type = "agent.updated"

String id

ID of the agent that triggered the event.

String organizationId

String workspaceId



class BetaWebhookDeploymentArchivedEventData { type = "deployment.archived"; id; organizationId; workspaceId; }

JsonValue type = "deployment.archived"

String id

ID of the deployment that triggered the event.

String organizationId

String workspaceId



class BetaWebhookDeploymentRunStartedEventData { type = "deployment\_run.started"; id; organizationId; workspaceId; }

JsonValue type = "deployment\_run.started"

String id

ID of the deployment run that triggered the event.

String organizationId

String workspaceId



class BetaWebhookDeploymentDeletedEventData { type = "deployment.deleted"; id; organizationId; workspaceId; }

JsonValue type = "deployment.deleted"

String id

ID of the deployment that triggered the event.

String organizationId

String workspaceId



class BetaWebhookDeploymentRunSucceededEventData { type = "deployment\_run.succeeded"; id; organizationId; workspaceId; }

JsonValue type = "deployment\_run.succeeded"

String id

ID of the deployment run that triggered the event.

String organizationId

String workspaceId



class BetaWebhookEnvironmentCreatedEventData { type = "environment.created"; id; organizationId; workspaceId; }

JsonValue type = "environment.created"

String id

ID of the environment that triggered the event.

String organizationId

String workspaceId



class BetaWebhookEnvironmentUpdatedEventData { type = "environment.updated"; id; organizationId; workspaceId; }

JsonValue type = "environment.updated"

String id

ID of the environment that triggered the event.

String organizationId

String workspaceId



class BetaWebhookEnvironmentArchivedEventData { type = "environment.archived"; id; organizationId; workspaceId; }

JsonValue type = "environment.archived"

String id

ID of the environment that triggered the event.

String organizationId

String workspaceId



class BetaWebhookEnvironmentDeletedEventData { type = "environment.deleted"; id; organizationId; workspaceId; }

JsonValue type = "environment.deleted"

String id

ID of the environment that triggered the event.

String organizationId

String workspaceId



class BetaWebhookMemoryStoreCreatedEventData { type = "memory\_store.created"; id; organizationId; workspaceId; }

JsonValue type = "memory\_store.created"

String id

ID of the memory store that triggered the event.

String organizationId

String workspaceId



class BetaWebhookMemoryStoreArchivedEventData { type = "memory\_store.archived"; id; organizationId; workspaceId; }

JsonValue type = "memory\_store.archived"

String id

ID of the memory store that triggered the event.

String organizationId

String workspaceId



class BetaWebhookMemoryStoreDeletedEventData { type = "memory\_store.deleted"; id; organizationId; workspaceId; }

JsonValue type = "memory\_store.deleted"

String id

ID of the memory store that triggered the event.

String organizationId

String workspaceId



class BetaWebhookSessionBudgetReachedEventData { type = "session.budget\_reached"; id; organizationId; workspaceId; }

JsonValue type = "session.budget\_reached"

String id

ID of the session that triggered the event.

String organizationId

String workspaceId



class BetaWebhookUserProfileEnforcementActionOpenedEventData { type = "user\_profile.enforcement\_action\_opened"; id; enforcementActionId; organizationId; }

JsonValue type = "user\_profile.enforcement\_action\_opened"

String id

ID of the user profile the enforcement action is on.

String enforcementActionId

ID (`enac_...`) of the enforcement action that was opened or resolved.

String organizationId



class BetaWebhookUserProfileEnforcementActionResolvedEventData { type = "user\_profile.enforcement\_action\_resolved"; id; enforcementActionId; organizationId; }

JsonValue type = "user\_profile.enforcement\_action\_resolved"

String id

ID of the user profile the enforcement action is on.

String enforcementActionId

ID (`enac_...`) of the enforcement action that was opened or resolved.

String organizationId



class BetaWebhookMemoryStoreArchivedEventData { type = "memory\_store.archived"; id; organizationId; workspaceId; }

JsonValue type = "memory\_store.archived"

String id

ID of the memory store that triggered the event.

String organizationId

String workspaceId



class BetaWebhookMemoryStoreCreatedEventData { type = "memory\_store.created"; id; organizationId; workspaceId; }

JsonValue type = "memory\_store.created"

String id

ID of the memory store that triggered the event.

String organizationId

String workspaceId



class BetaWebhookMemoryStoreDeletedEventData { type = "memory\_store.deleted"; id; organizationId; workspaceId; }

JsonValue type = "memory\_store.deleted"

String id

ID of the memory store that triggered the event.

String organizationId

String workspaceId



class BetaWebhookSessionArchivedEventData { type = "session.archived"; id; organizationId; workspaceId; }

JsonValue type = "session.archived"

String id

ID of the session that triggered the event.

String organizationId

String workspaceId



class BetaWebhookSessionBudgetReachedEventData { type = "session.budget\_reached"; id; organizationId; workspaceId; }

JsonValue type = "session.budget\_reached"

String id

ID of the session that triggered the event.

String organizationId

String workspaceId



class BetaWebhookSessionCreatedEventData { type = "session.created"; id; organizationId; workspaceId; }

JsonValue type = "session.created"

String id

ID of the session that triggered the event.

String organizationId

String workspaceId



class BetaWebhookSessionDeletedEventData { type = "session.deleted"; id; organizationId; workspaceId; }

JsonValue type = "session.deleted"

String id

ID of the session that triggered the event.

String organizationId

String workspaceId



class BetaWebhookSessionIdledEventData { type = "session.idled"; id; organizationId; workspaceId; }

JsonValue type = "session.idled"

String id

ID of the session that triggered the event.

String organizationId

String workspaceId



class BetaWebhookSessionOutcomeEvaluationEndedEventData { type = "session.outcome\_evaluation\_ended"; id; organizationId; workspaceId; }

JsonValue type = "session.outcome\_evaluation\_ended"

String id

ID of the session that triggered the event.

String organizationId

String workspaceId



class BetaWebhookSessionPendingEventData { type = "session.pending"; id; organizationId; workspaceId; }

JsonValue type = "session.pending"

String id

ID of the session that triggered the event.

String organizationId

String workspaceId



class BetaWebhookSessionRequiresActionEventData { type = "session.requires\_action"; id; organizationId; workspaceId; }

JsonValue type = "session.requires\_action"

String id

ID of the session that triggered the event.

String organizationId

String workspaceId



class BetaWebhookSessionRunningEventData { type = "session.running"; id; organizationId; workspaceId; }

JsonValue type = "session.running"

String id

ID of the session that triggered the event.

String organizationId

String workspaceId



class BetaWebhookSessionStatusIdledEventData { type = "session.status\_idled"; id; organizationId; workspaceId; }

JsonValue type = "session.status\_idled"

String id

ID of the session that triggered the event.

String organizationId

String workspaceId



class BetaWebhookSessionStatusRescheduledEventData { type = "session.status\_rescheduled"; id; organizationId; workspaceId; }

JsonValue type = "session.status\_rescheduled"

String id

ID of the session that triggered the event.

String organizationId

String workspaceId



class BetaWebhookSessionStatusRunStartedEventData { type = "session.status\_run\_started"; id; organizationId; workspaceId; }

JsonValue type = "session.status\_run\_started"

String id

ID of the session that triggered the event.

String organizationId

String workspaceId



class BetaWebhookSessionStatusTerminatedEventData { type = "session.status\_terminated"; id; organizationId; workspaceId; }

JsonValue type = "session.status\_terminated"

String id

ID of the session that triggered the event.

String organizationId

String workspaceId



class BetaWebhookSessionThreadCreatedEventData { type = "session.thread\_created"; id; organizationId; /\* 2 more \*/ }

JsonValue type = "session.thread\_created"

String id

ID of the session that triggered the event.

String organizationId

String sessionThreadId

ID of the session thread this event refers to.

String workspaceId



class BetaWebhookSessionThreadIdledEventData { type = "session.thread\_idled"; id; organizationId; /\* 2 more \*/ }

JsonValue type = "session.thread\_idled"

String id

ID of the session that triggered the event.

String organizationId

String sessionThreadId

ID of the session thread this event refers to.

String workspaceId



class BetaWebhookSessionThreadTerminatedEventData { type = "session.thread\_terminated"; id; organizationId; /\* 2 more \*/ }

JsonValue type = "session.thread\_terminated"

String id

ID of the session that triggered the event.

String organizationId

String sessionThreadId

ID of the session thread this event refers to.

String workspaceId



class BetaWebhookSessionUpdatedEventData { type = "session.updated"; id; organizationId; workspaceId; }

JsonValue type = "session.updated"

String id

ID of the session that triggered the event.

String organizationId

String workspaceId



class BetaWebhookUserProfileEnforcementActionOpenedEventData { type = "user\_profile.enforcement\_action\_opened"; id; enforcementActionId; organizationId; }

JsonValue type = "user\_profile.enforcement\_action\_opened"

String id

ID of the user profile the enforcement action is on.

String enforcementActionId

ID (`enac_...`) of the enforcement action that was opened or resolved.

String organizationId



class BetaWebhookUserProfileEnforcementActionResolvedEventData { type = "user\_profile.enforcement\_action\_resolved"; id; enforcementActionId; organizationId; }

JsonValue type = "user\_profile.enforcement\_action\_resolved"

String id

ID of the user profile the enforcement action is on.

String enforcementActionId

ID (`enac_...`) of the enforcement action that was opened or resolved.

String organizationId



class BetaWebhookVaultArchivedEventData { type = "vault.archived"; id; organizationId; workspaceId; }

JsonValue type = "vault.archived"

String id

ID of the vault that triggered the event.

String organizationId

String workspaceId



class BetaWebhookVaultCreatedEventData { type = "vault.created"; id; organizationId; workspaceId; }

JsonValue type = "vault.created"

String id

ID of the vault that triggered the event.

String organizationId

String workspaceId



class BetaWebhookVaultCredentialArchivedEventData { type = "vault\_credential.archived"; id; organizationId; /\* 2 more \*/ }

JsonValue type = "vault\_credential.archived"

String id

ID of the vault credential that triggered the event.

String organizationId

String vaultId

ID of the vault that owns this credential.

String workspaceId



class BetaWebhookVaultCredentialCreatedEventData { type = "vault\_credential.created"; id; organizationId; /\* 2 more \*/ }

JsonValue type = "vault\_credential.created"

String id

ID of the vault credential that triggered the event.

String organizationId

String vaultId

ID of the vault that owns this credential.

String workspaceId



class BetaWebhookVaultCredentialDeletedEventData { type = "vault\_credential.deleted"; id; organizationId; /\* 2 more \*/ }

JsonValue type = "vault\_credential.deleted"

String id

ID of the vault credential that triggered the event.

String organizationId

String vaultId

ID of the vault that owns this credential.

String workspaceId



class BetaWebhookVaultCredentialRefreshFailedEventData { type = "vault\_credential.refresh\_failed"; id; organizationId; /\* 2 more \*/ }

JsonValue type = "vault\_credential.refresh\_failed"

String id

ID of the vault credential that triggered the event.

String organizationId

String vaultId

ID of the vault that owns this credential.

String workspaceId



class BetaWebhookVaultDeletedEventData { type = "vault.deleted"; id; organizationId; workspaceId; }

JsonValue type = "vault.deleted"

String id

ID of the vault that triggered the event.

String organizationId

String workspaceId

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fjava%2Fbeta%2Fwebhooks+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
