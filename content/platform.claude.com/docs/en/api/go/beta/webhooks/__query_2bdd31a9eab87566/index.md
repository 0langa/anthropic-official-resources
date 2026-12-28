# Webhooks

API versionAPI version: 2023-06-01

LanguageLanguage: Go



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/go/beta/webhooks).

##### Endpoints

##### [Unwrap](https://platform.claude.com/docs/en/api/go/beta/webhooks/unwrap?version=2023-06-01)

client.Beta.Webhooks.Unwrap(payload, headers) (\*[UnwrapWebhookEvent](https://platform.claude.com/docs/en/api/go/beta/webhooks?version=2023-06-01), error)

Function

Verifies the webhook signature from the `webhook-id`, `webhook-timestamp` and `webhook-signature`
headers using your webhook signing key, then parses the payload into an event. Fails if the
signature is missing or invalid.

##### [Parse Unverified](https://platform.claude.com/docs/en/api/go/beta/webhooks/parse_unverified?version=2023-06-01)

client.Beta.Webhooks.ParseUnverified(payload) (\*[UnwrapWebhookEvent](https://platform.claude.com/docs/en/api/go/beta/webhooks?version=2023-06-01), error)

Function

Parses a webhook payload into an event without verifying its signature. Prefer `unwrap()` unless
you have already verified the signature yourself.

##### Models



type BetaWebhookAgentArchivedEventData struct { Type: "agent.archived"; ID; OrganizationID; WorkspaceID }

Type AgentArchived

ID string

ID of the agent that triggered the event.

OrganizationID string

WorkspaceID string



type BetaWebhookAgentCreatedEventData struct { Type: "agent.created"; ID; OrganizationID; WorkspaceID }

Type AgentCreated

ID string

ID of the agent that triggered the event.

OrganizationID string

WorkspaceID string



type BetaWebhookAgentDeletedEventData struct { Type: "agent.deleted"; ID; OrganizationID; WorkspaceID }

Type AgentDeleted

ID string

ID of the agent that triggered the event.

OrganizationID string

WorkspaceID string



type BetaWebhookAgentUpdatedEventData struct { Type: "agent.updated"; ID; OrganizationID; WorkspaceID }

Type AgentUpdated

ID string

ID of the agent that triggered the event.

OrganizationID string

WorkspaceID string



type BetaWebhookDeploymentArchivedEventData struct { Type: "deployment.archived"; ID; OrganizationID; WorkspaceID }

Type DeploymentArchived

ID string

ID of the deployment that triggered the event.

OrganizationID string

WorkspaceID string



type BetaWebhookDeploymentCreatedEventData struct { Type: "deployment.created"; ID; OrganizationID; WorkspaceID }

Type DeploymentCreated

ID string

ID of the deployment that triggered the event.

OrganizationID string

WorkspaceID string



type BetaWebhookDeploymentDeletedEventData struct { Type: "deployment.deleted"; ID; OrganizationID; WorkspaceID }

Type DeploymentDeleted

ID string

ID of the deployment that triggered the event.

OrganizationID string

WorkspaceID string



type BetaWebhookDeploymentPausedEventData struct { Type: "deployment.paused"; ID; OrganizationID; WorkspaceID }

Type DeploymentPaused

ID string

ID of the deployment that triggered the event.

OrganizationID string

WorkspaceID string



type BetaWebhookDeploymentRunFailedEventData struct { Type: "deployment\_run.failed"; ID; OrganizationID; WorkspaceID }

Type DeploymentRunFailed

ID string

ID of the deployment run that triggered the event.

OrganizationID string

WorkspaceID string



type BetaWebhookDeploymentRunStartedEventData struct { Type: "deployment\_run.started"; ID; OrganizationID; WorkspaceID }

Type DeploymentRunStarted

ID string

ID of the deployment run that triggered the event.

OrganizationID string

WorkspaceID string



type BetaWebhookDeploymentRunSucceededEventData struct { Type: "deployment\_run.succeeded"; ID; OrganizationID; WorkspaceID }

Type DeploymentRunSucceeded

ID string

ID of the deployment run that triggered the event.

OrganizationID string

WorkspaceID string



type BetaWebhookDeploymentUnpausedEventData struct { Type: "deployment.unpaused"; ID; OrganizationID; WorkspaceID }

Type DeploymentUnpaused

ID string

ID of the deployment that triggered the event.

OrganizationID string

WorkspaceID string



type BetaWebhookDeploymentUpdatedEventData struct { Type: "deployment.updated"; ID; OrganizationID; WorkspaceID }

Type DeploymentUpdated

ID string

ID of the deployment that triggered the event.

OrganizationID string

WorkspaceID string



type BetaWebhookEnvironmentArchivedEventData struct { Type: "environment.archived"; ID; OrganizationID; WorkspaceID }

Type EnvironmentArchived

ID string

ID of the environment that triggered the event.

OrganizationID string

WorkspaceID string



type BetaWebhookEnvironmentCreatedEventData struct { Type: "environment.created"; ID; OrganizationID; WorkspaceID }

Type EnvironmentCreated

ID string

ID of the environment that triggered the event.

OrganizationID string

WorkspaceID string



type BetaWebhookEnvironmentDeletedEventData struct { Type: "environment.deleted"; ID; OrganizationID; WorkspaceID }

Type EnvironmentDeleted

ID string

ID of the environment that triggered the event.

OrganizationID string

WorkspaceID string



type BetaWebhookEnvironmentUpdatedEventData struct { Type: "environment.updated"; ID; OrganizationID; WorkspaceID }

Type EnvironmentUpdated

ID string

ID of the environment that triggered the event.

OrganizationID string

WorkspaceID string



type UnwrapWebhookEvent struct { Type: "event"; ID; CreatedAt; Data }

Type Event

Object type. Always `event` for webhook payloads.

ID string

Unique event identifier for idempotency.



CreatedAt Time

RFC 3339 timestamp when the event occurred.

formatdate-time



Data [BetaWebhookEventDataUnion](https://platform.claude.com/docs/en/api/go/beta/webhooks?version=2023-06-01)

One of the following:



type BetaWebhookSessionCreatedEventData struct { Type: "session.created"; ID; OrganizationID; WorkspaceID }

Type SessionCreated

ID string

ID of the session that triggered the event.

OrganizationID string

WorkspaceID string



type BetaWebhookSessionPendingEventData struct { Type: "session.pending"; ID; OrganizationID; WorkspaceID }

Type SessionPending

ID string

ID of the session that triggered the event.

OrganizationID string

WorkspaceID string



type BetaWebhookSessionRunningEventData struct { Type: "session.running"; ID; OrganizationID; WorkspaceID }

Type SessionRunning

ID string

ID of the session that triggered the event.

OrganizationID string

WorkspaceID string



type BetaWebhookSessionIdledEventData struct { Type: "session.idled"; ID; OrganizationID; WorkspaceID }

Type SessionIdled

ID string

ID of the session that triggered the event.

OrganizationID string

WorkspaceID string



type BetaWebhookSessionRequiresActionEventData struct { Type: "session.requires\_action"; ID; OrganizationID; WorkspaceID }

Type SessionRequiresAction

ID string

ID of the session that triggered the event.

OrganizationID string

WorkspaceID string



type BetaWebhookSessionArchivedEventData struct { Type: "session.archived"; ID; OrganizationID; WorkspaceID }

Type SessionArchived

ID string

ID of the session that triggered the event.

OrganizationID string

WorkspaceID string



type BetaWebhookSessionDeletedEventData struct { Type: "session.deleted"; ID; OrganizationID; WorkspaceID }

Type SessionDeleted

ID string

ID of the session that triggered the event.

OrganizationID string

WorkspaceID string



type BetaWebhookSessionStatusRescheduledEventData struct { Type: "session.status\_rescheduled"; ID; OrganizationID; WorkspaceID }

Type SessionStatusRescheduled

ID string

ID of the session that triggered the event.

OrganizationID string

WorkspaceID string



type BetaWebhookSessionStatusRunStartedEventData struct { Type: "session.status\_run\_started"; ID; OrganizationID; WorkspaceID }

Type SessionStatusRunStarted

ID string

ID of the session that triggered the event.

OrganizationID string

WorkspaceID string



type BetaWebhookSessionStatusIdledEventData struct { Type: "session.status\_idled"; ID; OrganizationID; WorkspaceID }

Type SessionStatusIdled

ID string

ID of the session that triggered the event.

OrganizationID string

WorkspaceID string



type BetaWebhookSessionStatusTerminatedEventData struct { Type: "session.status\_terminated"; ID; OrganizationID; WorkspaceID }

Type SessionStatusTerminated

ID string

ID of the session that triggered the event.

OrganizationID string

WorkspaceID string



type BetaWebhookSessionThreadCreatedEventData struct { Type: "session.thread\_created"; ID; OrganizationID; /\* 2 more \*/ }

Type SessionThreadCreated

ID string

ID of the session that triggered the event.

OrganizationID string

SessionThreadID string

ID of the session thread this event refers to.

WorkspaceID string



type BetaWebhookSessionThreadIdledEventData struct { Type: "session.thread\_idled"; ID; OrganizationID; /\* 2 more \*/ }

Type SessionThreadIdled

ID string

ID of the session that triggered the event.

OrganizationID string

SessionThreadID string

ID of the session thread this event refers to.

WorkspaceID string



type BetaWebhookSessionThreadTerminatedEventData struct { Type: "session.thread\_terminated"; ID; OrganizationID; /\* 2 more \*/ }

Type SessionThreadTerminated

ID string

ID of the session that triggered the event.

OrganizationID string

SessionThreadID string

ID of the session thread this event refers to.

WorkspaceID string



type BetaWebhookSessionOutcomeEvaluationEndedEventData struct { Type: "session.outcome\_evaluation\_ended"; ID; OrganizationID; WorkspaceID }

Type SessionOutcomeEvaluationEnded

ID string

ID of the session that triggered the event.

OrganizationID string

WorkspaceID string



type BetaWebhookVaultCreatedEventData struct { Type: "vault.created"; ID; OrganizationID; WorkspaceID }

Type VaultCreated

ID string

ID of the vault that triggered the event.

OrganizationID string

WorkspaceID string



type BetaWebhookVaultArchivedEventData struct { Type: "vault.archived"; ID; OrganizationID; WorkspaceID }

Type VaultArchived

ID string

ID of the vault that triggered the event.

OrganizationID string

WorkspaceID string



type BetaWebhookVaultDeletedEventData struct { Type: "vault.deleted"; ID; OrganizationID; WorkspaceID }

Type VaultDeleted

ID string

ID of the vault that triggered the event.

OrganizationID string

WorkspaceID string



type BetaWebhookVaultCredentialCreatedEventData struct { Type: "vault\_credential.created"; ID; OrganizationID; /\* 2 more \*/ }

Type VaultCredentialCreated

ID string

ID of the vault credential that triggered the event.

OrganizationID string

VaultID string

ID of the vault that owns this credential.

WorkspaceID string



type BetaWebhookVaultCredentialArchivedEventData struct { Type: "vault\_credential.archived"; ID; OrganizationID; /\* 2 more \*/ }

Type VaultCredentialArchived

ID string

ID of the vault credential that triggered the event.

OrganizationID string

VaultID string

ID of the vault that owns this credential.

WorkspaceID string



type BetaWebhookVaultCredentialDeletedEventData struct { Type: "vault\_credential.deleted"; ID; OrganizationID; /\* 2 more \*/ }

Type VaultCredentialDeleted

ID string

ID of the vault credential that triggered the event.

OrganizationID string

VaultID string

ID of the vault that owns this credential.

WorkspaceID string



type BetaWebhookVaultCredentialRefreshFailedEventData struct { Type: "vault\_credential.refresh\_failed"; ID; OrganizationID; /\* 2 more \*/ }

Type VaultCredentialRefreshFailed

ID string

ID of the vault credential that triggered the event.

OrganizationID string

VaultID string

ID of the vault that owns this credential.

WorkspaceID string



type BetaWebhookSessionUpdatedEventData struct { Type: "session.updated"; ID; OrganizationID; WorkspaceID }

Type SessionUpdated

ID string

ID of the session that triggered the event.

OrganizationID string

WorkspaceID string



type BetaWebhookAgentCreatedEventData struct { Type: "agent.created"; ID; OrganizationID; WorkspaceID }

Type AgentCreated

ID string

ID of the agent that triggered the event.

OrganizationID string

WorkspaceID string



type BetaWebhookAgentArchivedEventData struct { Type: "agent.archived"; ID; OrganizationID; WorkspaceID }

Type AgentArchived

ID string

ID of the agent that triggered the event.

OrganizationID string

WorkspaceID string



type BetaWebhookAgentDeletedEventData struct { Type: "agent.deleted"; ID; OrganizationID; WorkspaceID }

Type AgentDeleted

ID string

ID of the agent that triggered the event.

OrganizationID string

WorkspaceID string



type BetaWebhookDeploymentPausedEventData struct { Type: "deployment.paused"; ID; OrganizationID; WorkspaceID }

Type DeploymentPaused

ID string

ID of the deployment that triggered the event.

OrganizationID string

WorkspaceID string



type BetaWebhookDeploymentRunFailedEventData struct { Type: "deployment\_run.failed"; ID; OrganizationID; WorkspaceID }

Type DeploymentRunFailed

ID string

ID of the deployment run that triggered the event.

OrganizationID string

WorkspaceID string



type BetaWebhookDeploymentCreatedEventData struct { Type: "deployment.created"; ID; OrganizationID; WorkspaceID }

Type DeploymentCreated

ID string

ID of the deployment that triggered the event.

OrganizationID string

WorkspaceID string



type BetaWebhookDeploymentUpdatedEventData struct { Type: "deployment.updated"; ID; OrganizationID; WorkspaceID }

Type DeploymentUpdated

ID string

ID of the deployment that triggered the event.

OrganizationID string

WorkspaceID string



type BetaWebhookDeploymentUnpausedEventData struct { Type: "deployment.unpaused"; ID; OrganizationID; WorkspaceID }

Type DeploymentUnpaused

ID string

ID of the deployment that triggered the event.

OrganizationID string

WorkspaceID string



type BetaWebhookAgentUpdatedEventData struct { Type: "agent.updated"; ID; OrganizationID; WorkspaceID }

Type AgentUpdated

ID string

ID of the agent that triggered the event.

OrganizationID string

WorkspaceID string



type BetaWebhookDeploymentArchivedEventData struct { Type: "deployment.archived"; ID; OrganizationID; WorkspaceID }

Type DeploymentArchived

ID string

ID of the deployment that triggered the event.

OrganizationID string

WorkspaceID string



type BetaWebhookDeploymentRunStartedEventData struct { Type: "deployment\_run.started"; ID; OrganizationID; WorkspaceID }

Type DeploymentRunStarted

ID string

ID of the deployment run that triggered the event.

OrganizationID string

WorkspaceID string



type BetaWebhookDeploymentDeletedEventData struct { Type: "deployment.deleted"; ID; OrganizationID; WorkspaceID }

Type DeploymentDeleted

ID string

ID of the deployment that triggered the event.

OrganizationID string

WorkspaceID string



type BetaWebhookDeploymentRunSucceededEventData struct { Type: "deployment\_run.succeeded"; ID; OrganizationID; WorkspaceID }

Type DeploymentRunSucceeded

ID string

ID of the deployment run that triggered the event.

OrganizationID string

WorkspaceID string



type BetaWebhookEnvironmentCreatedEventData struct { Type: "environment.created"; ID; OrganizationID; WorkspaceID }

Type EnvironmentCreated

ID string

ID of the environment that triggered the event.

OrganizationID string

WorkspaceID string



type BetaWebhookEnvironmentUpdatedEventData struct { Type: "environment.updated"; ID; OrganizationID; WorkspaceID }

Type EnvironmentUpdated

ID string

ID of the environment that triggered the event.

OrganizationID string

WorkspaceID string



type BetaWebhookEnvironmentArchivedEventData struct { Type: "environment.archived"; ID; OrganizationID; WorkspaceID }

Type EnvironmentArchived

ID string

ID of the environment that triggered the event.

OrganizationID string

WorkspaceID string



type BetaWebhookEnvironmentDeletedEventData struct { Type: "environment.deleted"; ID; OrganizationID; WorkspaceID }

Type EnvironmentDeleted

ID string

ID of the environment that triggered the event.

OrganizationID string

WorkspaceID string



type BetaWebhookMemoryStoreCreatedEventData struct { Type: "memory\_store.created"; ID; OrganizationID; WorkspaceID }

Type MemoryStoreCreated

ID string

ID of the memory store that triggered the event.

OrganizationID string

WorkspaceID string



type BetaWebhookMemoryStoreArchivedEventData struct { Type: "memory\_store.archived"; ID; OrganizationID; WorkspaceID }

Type MemoryStoreArchived

ID string

ID of the memory store that triggered the event.

OrganizationID string

WorkspaceID string



type BetaWebhookMemoryStoreDeletedEventData struct { Type: "memory\_store.deleted"; ID; OrganizationID; WorkspaceID }

Type MemoryStoreDeleted

ID string

ID of the memory store that triggered the event.

OrganizationID string

WorkspaceID string



type BetaWebhookSessionBudgetReachedEventData struct { Type: "session.budget\_reached"; ID; OrganizationID; WorkspaceID }

Type SessionBudgetReached

ID string

ID of the session that triggered the event.

OrganizationID string

WorkspaceID string



type BetaWebhookUserProfileEnforcementActionOpenedEventData struct { Type: "user\_profile.enforcement\_action\_opened"; ID; EnforcementActionID; OrganizationID }

Type UserProfileEnforcementActionOpened

ID string

ID of the user profile the enforcement action is on.

EnforcementActionID string

ID (`enac_...`) of the enforcement action that was opened or resolved.

OrganizationID string



type BetaWebhookUserProfileEnforcementActionResolvedEventData struct { Type: "user\_profile.enforcement\_action\_resolved"; ID; EnforcementActionID; OrganizationID }

Type UserProfileEnforcementActionResolved

ID string

ID of the user profile the enforcement action is on.

EnforcementActionID string

ID (`enac_...`) of the enforcement action that was opened or resolved.

OrganizationID string



type BetaWebhookEventDataUnion interface{…}

One of the following:



type BetaWebhookSessionCreatedEventData struct { Type: "session.created"; ID; OrganizationID; WorkspaceID }

Type SessionCreated

ID string

ID of the session that triggered the event.

OrganizationID string

WorkspaceID string



type BetaWebhookSessionPendingEventData struct { Type: "session.pending"; ID; OrganizationID; WorkspaceID }

Type SessionPending

ID string

ID of the session that triggered the event.

OrganizationID string

WorkspaceID string



type BetaWebhookSessionRunningEventData struct { Type: "session.running"; ID; OrganizationID; WorkspaceID }

Type SessionRunning

ID string

ID of the session that triggered the event.

OrganizationID string

WorkspaceID string



type BetaWebhookSessionIdledEventData struct { Type: "session.idled"; ID; OrganizationID; WorkspaceID }

Type SessionIdled

ID string

ID of the session that triggered the event.

OrganizationID string

WorkspaceID string



type BetaWebhookSessionRequiresActionEventData struct { Type: "session.requires\_action"; ID; OrganizationID; WorkspaceID }

Type SessionRequiresAction

ID string

ID of the session that triggered the event.

OrganizationID string

WorkspaceID string



type BetaWebhookSessionArchivedEventData struct { Type: "session.archived"; ID; OrganizationID; WorkspaceID }

Type SessionArchived

ID string

ID of the session that triggered the event.

OrganizationID string

WorkspaceID string



type BetaWebhookSessionDeletedEventData struct { Type: "session.deleted"; ID; OrganizationID; WorkspaceID }

Type SessionDeleted

ID string

ID of the session that triggered the event.

OrganizationID string

WorkspaceID string



type BetaWebhookSessionStatusRescheduledEventData struct { Type: "session.status\_rescheduled"; ID; OrganizationID; WorkspaceID }

Type SessionStatusRescheduled

ID string

ID of the session that triggered the event.

OrganizationID string

WorkspaceID string



type BetaWebhookSessionStatusRunStartedEventData struct { Type: "session.status\_run\_started"; ID; OrganizationID; WorkspaceID }

Type SessionStatusRunStarted

ID string

ID of the session that triggered the event.

OrganizationID string

WorkspaceID string



type BetaWebhookSessionStatusIdledEventData struct { Type: "session.status\_idled"; ID; OrganizationID; WorkspaceID }

Type SessionStatusIdled

ID string

ID of the session that triggered the event.

OrganizationID string

WorkspaceID string



type BetaWebhookSessionStatusTerminatedEventData struct { Type: "session.status\_terminated"; ID; OrganizationID; WorkspaceID }

Type SessionStatusTerminated

ID string

ID of the session that triggered the event.

OrganizationID string

WorkspaceID string



type BetaWebhookSessionThreadCreatedEventData struct { Type: "session.thread\_created"; ID; OrganizationID; /\* 2 more \*/ }

Type SessionThreadCreated

ID string

ID of the session that triggered the event.

OrganizationID string

SessionThreadID string

ID of the session thread this event refers to.

WorkspaceID string



type BetaWebhookSessionThreadIdledEventData struct { Type: "session.thread\_idled"; ID; OrganizationID; /\* 2 more \*/ }

Type SessionThreadIdled

ID string

ID of the session that triggered the event.

OrganizationID string

SessionThreadID string

ID of the session thread this event refers to.

WorkspaceID string



type BetaWebhookSessionThreadTerminatedEventData struct { Type: "session.thread\_terminated"; ID; OrganizationID; /\* 2 more \*/ }

Type SessionThreadTerminated

ID string

ID of the session that triggered the event.

OrganizationID string

SessionThreadID string

ID of the session thread this event refers to.

WorkspaceID string



type BetaWebhookSessionOutcomeEvaluationEndedEventData struct { Type: "session.outcome\_evaluation\_ended"; ID; OrganizationID; WorkspaceID }

Type SessionOutcomeEvaluationEnded

ID string

ID of the session that triggered the event.

OrganizationID string

WorkspaceID string



type BetaWebhookVaultCreatedEventData struct { Type: "vault.created"; ID; OrganizationID; WorkspaceID }

Type VaultCreated

ID string

ID of the vault that triggered the event.

OrganizationID string

WorkspaceID string



type BetaWebhookVaultArchivedEventData struct { Type: "vault.archived"; ID; OrganizationID; WorkspaceID }

Type VaultArchived

ID string

ID of the vault that triggered the event.

OrganizationID string

WorkspaceID string



type BetaWebhookVaultDeletedEventData struct { Type: "vault.deleted"; ID; OrganizationID; WorkspaceID }

Type VaultDeleted

ID string

ID of the vault that triggered the event.

OrganizationID string

WorkspaceID string



type BetaWebhookVaultCredentialCreatedEventData struct { Type: "vault\_credential.created"; ID; OrganizationID; /\* 2 more \*/ }

Type VaultCredentialCreated

ID string

ID of the vault credential that triggered the event.

OrganizationID string

VaultID string

ID of the vault that owns this credential.

WorkspaceID string



type BetaWebhookVaultCredentialArchivedEventData struct { Type: "vault\_credential.archived"; ID; OrganizationID; /\* 2 more \*/ }

Type VaultCredentialArchived

ID string

ID of the vault credential that triggered the event.

OrganizationID string

VaultID string

ID of the vault that owns this credential.

WorkspaceID string



type BetaWebhookVaultCredentialDeletedEventData struct { Type: "vault\_credential.deleted"; ID; OrganizationID; /\* 2 more \*/ }

Type VaultCredentialDeleted

ID string

ID of the vault credential that triggered the event.

OrganizationID string

VaultID string

ID of the vault that owns this credential.

WorkspaceID string



type BetaWebhookVaultCredentialRefreshFailedEventData struct { Type: "vault\_credential.refresh\_failed"; ID; OrganizationID; /\* 2 more \*/ }

Type VaultCredentialRefreshFailed

ID string

ID of the vault credential that triggered the event.

OrganizationID string

VaultID string

ID of the vault that owns this credential.

WorkspaceID string



type BetaWebhookSessionUpdatedEventData struct { Type: "session.updated"; ID; OrganizationID; WorkspaceID }

Type SessionUpdated

ID string

ID of the session that triggered the event.

OrganizationID string

WorkspaceID string



type BetaWebhookAgentCreatedEventData struct { Type: "agent.created"; ID; OrganizationID; WorkspaceID }

Type AgentCreated

ID string

ID of the agent that triggered the event.

OrganizationID string

WorkspaceID string



type BetaWebhookAgentArchivedEventData struct { Type: "agent.archived"; ID; OrganizationID; WorkspaceID }

Type AgentArchived

ID string

ID of the agent that triggered the event.

OrganizationID string

WorkspaceID string



type BetaWebhookAgentDeletedEventData struct { Type: "agent.deleted"; ID; OrganizationID; WorkspaceID }

Type AgentDeleted

ID string

ID of the agent that triggered the event.

OrganizationID string

WorkspaceID string



type BetaWebhookDeploymentPausedEventData struct { Type: "deployment.paused"; ID; OrganizationID; WorkspaceID }

Type DeploymentPaused

ID string

ID of the deployment that triggered the event.

OrganizationID string

WorkspaceID string



type BetaWebhookDeploymentRunFailedEventData struct { Type: "deployment\_run.failed"; ID; OrganizationID; WorkspaceID }

Type DeploymentRunFailed

ID string

ID of the deployment run that triggered the event.

OrganizationID string

WorkspaceID string



type BetaWebhookDeploymentCreatedEventData struct { Type: "deployment.created"; ID; OrganizationID; WorkspaceID }

Type DeploymentCreated

ID string

ID of the deployment that triggered the event.

OrganizationID string

WorkspaceID string



type BetaWebhookDeploymentUpdatedEventData struct { Type: "deployment.updated"; ID; OrganizationID; WorkspaceID }

Type DeploymentUpdated

ID string

ID of the deployment that triggered the event.

OrganizationID string

WorkspaceID string



type BetaWebhookDeploymentUnpausedEventData struct { Type: "deployment.unpaused"; ID; OrganizationID; WorkspaceID }

Type DeploymentUnpaused

ID string

ID of the deployment that triggered the event.

OrganizationID string

WorkspaceID string



type BetaWebhookAgentUpdatedEventData struct { Type: "agent.updated"; ID; OrganizationID; WorkspaceID }

Type AgentUpdated

ID string

ID of the agent that triggered the event.

OrganizationID string

WorkspaceID string



type BetaWebhookDeploymentArchivedEventData struct { Type: "deployment.archived"; ID; OrganizationID; WorkspaceID }

Type DeploymentArchived

ID string

ID of the deployment that triggered the event.

OrganizationID string

WorkspaceID string



type BetaWebhookDeploymentRunStartedEventData struct { Type: "deployment\_run.started"; ID; OrganizationID; WorkspaceID }

Type DeploymentRunStarted

ID string

ID of the deployment run that triggered the event.

OrganizationID string

WorkspaceID string



type BetaWebhookDeploymentDeletedEventData struct { Type: "deployment.deleted"; ID; OrganizationID; WorkspaceID }

Type DeploymentDeleted

ID string

ID of the deployment that triggered the event.

OrganizationID string

WorkspaceID string



type BetaWebhookDeploymentRunSucceededEventData struct { Type: "deployment\_run.succeeded"; ID; OrganizationID; WorkspaceID }

Type DeploymentRunSucceeded

ID string

ID of the deployment run that triggered the event.

OrganizationID string

WorkspaceID string



type BetaWebhookEnvironmentCreatedEventData struct { Type: "environment.created"; ID; OrganizationID; WorkspaceID }

Type EnvironmentCreated

ID string

ID of the environment that triggered the event.

OrganizationID string

WorkspaceID string



type BetaWebhookEnvironmentUpdatedEventData struct { Type: "environment.updated"; ID; OrganizationID; WorkspaceID }

Type EnvironmentUpdated

ID string

ID of the environment that triggered the event.

OrganizationID string

WorkspaceID string



type BetaWebhookEnvironmentArchivedEventData struct { Type: "environment.archived"; ID; OrganizationID; WorkspaceID }

Type EnvironmentArchived

ID string

ID of the environment that triggered the event.

OrganizationID string

WorkspaceID string



type BetaWebhookEnvironmentDeletedEventData struct { Type: "environment.deleted"; ID; OrganizationID; WorkspaceID }

Type EnvironmentDeleted

ID string

ID of the environment that triggered the event.

OrganizationID string

WorkspaceID string



type BetaWebhookMemoryStoreCreatedEventData struct { Type: "memory\_store.created"; ID; OrganizationID; WorkspaceID }

Type MemoryStoreCreated

ID string

ID of the memory store that triggered the event.

OrganizationID string

WorkspaceID string



type BetaWebhookMemoryStoreArchivedEventData struct { Type: "memory\_store.archived"; ID; OrganizationID; WorkspaceID }

Type MemoryStoreArchived

ID string

ID of the memory store that triggered the event.

OrganizationID string

WorkspaceID string



type BetaWebhookMemoryStoreDeletedEventData struct { Type: "memory\_store.deleted"; ID; OrganizationID; WorkspaceID }

Type MemoryStoreDeleted

ID string

ID of the memory store that triggered the event.

OrganizationID string

WorkspaceID string



type BetaWebhookSessionBudgetReachedEventData struct { Type: "session.budget\_reached"; ID; OrganizationID; WorkspaceID }

Type SessionBudgetReached

ID string

ID of the session that triggered the event.

OrganizationID string

WorkspaceID string



type BetaWebhookUserProfileEnforcementActionOpenedEventData struct { Type: "user\_profile.enforcement\_action\_opened"; ID; EnforcementActionID; OrganizationID }

Type UserProfileEnforcementActionOpened

ID string

ID of the user profile the enforcement action is on.

EnforcementActionID string

ID (`enac_...`) of the enforcement action that was opened or resolved.

OrganizationID string



type BetaWebhookUserProfileEnforcementActionResolvedEventData struct { Type: "user\_profile.enforcement\_action\_resolved"; ID; EnforcementActionID; OrganizationID }

Type UserProfileEnforcementActionResolved

ID string

ID of the user profile the enforcement action is on.

EnforcementActionID string

ID (`enac_...`) of the enforcement action that was opened or resolved.

OrganizationID string



type BetaWebhookMemoryStoreArchivedEventData struct { Type: "memory\_store.archived"; ID; OrganizationID; WorkspaceID }

Type MemoryStoreArchived

ID string

ID of the memory store that triggered the event.

OrganizationID string

WorkspaceID string



type BetaWebhookMemoryStoreCreatedEventData struct { Type: "memory\_store.created"; ID; OrganizationID; WorkspaceID }

Type MemoryStoreCreated

ID string

ID of the memory store that triggered the event.

OrganizationID string

WorkspaceID string



type BetaWebhookMemoryStoreDeletedEventData struct { Type: "memory\_store.deleted"; ID; OrganizationID; WorkspaceID }

Type MemoryStoreDeleted

ID string

ID of the memory store that triggered the event.

OrganizationID string

WorkspaceID string



type BetaWebhookSessionArchivedEventData struct { Type: "session.archived"; ID; OrganizationID; WorkspaceID }

Type SessionArchived

ID string

ID of the session that triggered the event.

OrganizationID string

WorkspaceID string



type BetaWebhookSessionBudgetReachedEventData struct { Type: "session.budget\_reached"; ID; OrganizationID; WorkspaceID }

Type SessionBudgetReached

ID string

ID of the session that triggered the event.

OrganizationID string

WorkspaceID string



type BetaWebhookSessionCreatedEventData struct { Type: "session.created"; ID; OrganizationID; WorkspaceID }

Type SessionCreated

ID string

ID of the session that triggered the event.

OrganizationID string

WorkspaceID string



type BetaWebhookSessionDeletedEventData struct { Type: "session.deleted"; ID; OrganizationID; WorkspaceID }

Type SessionDeleted

ID string

ID of the session that triggered the event.

OrganizationID string

WorkspaceID string



type BetaWebhookSessionIdledEventData struct { Type: "session.idled"; ID; OrganizationID; WorkspaceID }

Type SessionIdled

ID string

ID of the session that triggered the event.

OrganizationID string

WorkspaceID string



type BetaWebhookSessionOutcomeEvaluationEndedEventData struct { Type: "session.outcome\_evaluation\_ended"; ID; OrganizationID; WorkspaceID }

Type SessionOutcomeEvaluationEnded

ID string

ID of the session that triggered the event.

OrganizationID string

WorkspaceID string



type BetaWebhookSessionPendingEventData struct { Type: "session.pending"; ID; OrganizationID; WorkspaceID }

Type SessionPending

ID string

ID of the session that triggered the event.

OrganizationID string

WorkspaceID string



type BetaWebhookSessionRequiresActionEventData struct { Type: "session.requires\_action"; ID; OrganizationID; WorkspaceID }

Type SessionRequiresAction

ID string

ID of the session that triggered the event.

OrganizationID string

WorkspaceID string



type BetaWebhookSessionRunningEventData struct { Type: "session.running"; ID; OrganizationID; WorkspaceID }

Type SessionRunning

ID string

ID of the session that triggered the event.

OrganizationID string

WorkspaceID string



type BetaWebhookSessionStatusIdledEventData struct { Type: "session.status\_idled"; ID; OrganizationID; WorkspaceID }

Type SessionStatusIdled

ID string

ID of the session that triggered the event.

OrganizationID string

WorkspaceID string



type BetaWebhookSessionStatusRescheduledEventData struct { Type: "session.status\_rescheduled"; ID; OrganizationID; WorkspaceID }

Type SessionStatusRescheduled

ID string

ID of the session that triggered the event.

OrganizationID string

WorkspaceID string



type BetaWebhookSessionStatusRunStartedEventData struct { Type: "session.status\_run\_started"; ID; OrganizationID; WorkspaceID }

Type SessionStatusRunStarted

ID string

ID of the session that triggered the event.

OrganizationID string

WorkspaceID string



type BetaWebhookSessionStatusTerminatedEventData struct { Type: "session.status\_terminated"; ID; OrganizationID; WorkspaceID }

Type SessionStatusTerminated

ID string

ID of the session that triggered the event.

OrganizationID string

WorkspaceID string



type BetaWebhookSessionThreadCreatedEventData struct { Type: "session.thread\_created"; ID; OrganizationID; /\* 2 more \*/ }

Type SessionThreadCreated

ID string

ID of the session that triggered the event.

OrganizationID string

SessionThreadID string

ID of the session thread this event refers to.

WorkspaceID string



type BetaWebhookSessionThreadIdledEventData struct { Type: "session.thread\_idled"; ID; OrganizationID; /\* 2 more \*/ }

Type SessionThreadIdled

ID string

ID of the session that triggered the event.

OrganizationID string

SessionThreadID string

ID of the session thread this event refers to.

WorkspaceID string



type BetaWebhookSessionThreadTerminatedEventData struct { Type: "session.thread\_terminated"; ID; OrganizationID; /\* 2 more \*/ }

Type SessionThreadTerminated

ID string

ID of the session that triggered the event.

OrganizationID string

SessionThreadID string

ID of the session thread this event refers to.

WorkspaceID string



type BetaWebhookSessionUpdatedEventData struct { Type: "session.updated"; ID; OrganizationID; WorkspaceID }

Type SessionUpdated

ID string

ID of the session that triggered the event.

OrganizationID string

WorkspaceID string



type BetaWebhookUserProfileEnforcementActionOpenedEventData struct { Type: "user\_profile.enforcement\_action\_opened"; ID; EnforcementActionID; OrganizationID }

Type UserProfileEnforcementActionOpened

ID string

ID of the user profile the enforcement action is on.

EnforcementActionID string

ID (`enac_...`) of the enforcement action that was opened or resolved.

OrganizationID string



type BetaWebhookUserProfileEnforcementActionResolvedEventData struct { Type: "user\_profile.enforcement\_action\_resolved"; ID; EnforcementActionID; OrganizationID }

Type UserProfileEnforcementActionResolved

ID string

ID of the user profile the enforcement action is on.

EnforcementActionID string

ID (`enac_...`) of the enforcement action that was opened or resolved.

OrganizationID string



type BetaWebhookVaultArchivedEventData struct { Type: "vault.archived"; ID; OrganizationID; WorkspaceID }

Type VaultArchived

ID string

ID of the vault that triggered the event.

OrganizationID string

WorkspaceID string



type BetaWebhookVaultCreatedEventData struct { Type: "vault.created"; ID; OrganizationID; WorkspaceID }

Type VaultCreated

ID string

ID of the vault that triggered the event.

OrganizationID string

WorkspaceID string



type BetaWebhookVaultCredentialArchivedEventData struct { Type: "vault\_credential.archived"; ID; OrganizationID; /\* 2 more \*/ }

Type VaultCredentialArchived

ID string

ID of the vault credential that triggered the event.

OrganizationID string

VaultID string

ID of the vault that owns this credential.

WorkspaceID string



type BetaWebhookVaultCredentialCreatedEventData struct { Type: "vault\_credential.created"; ID; OrganizationID; /\* 2 more \*/ }

Type VaultCredentialCreated

ID string

ID of the vault credential that triggered the event.

OrganizationID string

VaultID string

ID of the vault that owns this credential.

WorkspaceID string



type BetaWebhookVaultCredentialDeletedEventData struct { Type: "vault\_credential.deleted"; ID; OrganizationID; /\* 2 more \*/ }

Type VaultCredentialDeleted

ID string

ID of the vault credential that triggered the event.

OrganizationID string

VaultID string

ID of the vault that owns this credential.

WorkspaceID string



type BetaWebhookVaultCredentialRefreshFailedEventData struct { Type: "vault\_credential.refresh\_failed"; ID; OrganizationID; /\* 2 more \*/ }

Type VaultCredentialRefreshFailed

ID string

ID of the vault credential that triggered the event.

OrganizationID string

VaultID string

ID of the vault that owns this credential.

WorkspaceID string



type BetaWebhookVaultDeletedEventData struct { Type: "vault.deleted"; ID; OrganizationID; WorkspaceID }

Type VaultDeleted

ID string

ID of the vault that triggered the event.

OrganizationID string

WorkspaceID string

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fgo%2Fbeta%2Fwebhooks+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
