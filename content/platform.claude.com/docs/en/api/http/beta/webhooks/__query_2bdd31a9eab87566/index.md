# Webhooks

API versionAPI version: 2023-06-01

LanguageLanguage: cURL



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/http/beta/webhooks).

##### Models



BetaWebhookAgentArchivedEventData object{ type: "agent.archived", id, organization\_id, workspace\_id }

type: "agent.archived"

id: string

ID of the agent that triggered the event.

organization\_id: string

workspace\_id: string



BetaWebhookAgentCreatedEventData object{ type: "agent.created", id, organization\_id, workspace\_id }

type: "agent.created"

id: string

ID of the agent that triggered the event.

organization\_id: string

workspace\_id: string



BetaWebhookAgentDeletedEventData object{ type: "agent.deleted", id, organization\_id, workspace\_id }

type: "agent.deleted"

id: string

ID of the agent that triggered the event.

organization\_id: string

workspace\_id: string



BetaWebhookAgentUpdatedEventData object{ type: "agent.updated", id, organization\_id, workspace\_id }

type: "agent.updated"

id: string

ID of the agent that triggered the event.

organization\_id: string

workspace\_id: string



BetaWebhookDeploymentArchivedEventData object{ type: "deployment.archived", id, organization\_id, workspace\_id }

type: "deployment.archived"

id: string

ID of the deployment that triggered the event.

organization\_id: string

workspace\_id: string



BetaWebhookDeploymentCreatedEventData object{ type: "deployment.created", id, organization\_id, workspace\_id }

type: "deployment.created"

id: string

ID of the deployment that triggered the event.

organization\_id: string

workspace\_id: string



BetaWebhookDeploymentDeletedEventData object{ type: "deployment.deleted", id, organization\_id, workspace\_id }

type: "deployment.deleted"

id: string

ID of the deployment that triggered the event.

organization\_id: string

workspace\_id: string



BetaWebhookDeploymentPausedEventData object{ type: "deployment.paused", id, organization\_id, workspace\_id }

type: "deployment.paused"

id: string

ID of the deployment that triggered the event.

organization\_id: string

workspace\_id: string



BetaWebhookDeploymentRunFailedEventData object{ type: "deployment\_run.failed", id, organization\_id, workspace\_id }

type: "deployment\_run.failed"

id: string

ID of the deployment run that triggered the event.

organization\_id: string

workspace\_id: string



BetaWebhookDeploymentRunStartedEventData object{ type: "deployment\_run.started", id, organization\_id, workspace\_id }

type: "deployment\_run.started"

id: string

ID of the deployment run that triggered the event.

organization\_id: string

workspace\_id: string



BetaWebhookDeploymentRunSucceededEventData object{ type: "deployment\_run.succeeded", id, organization\_id, workspace\_id }

type: "deployment\_run.succeeded"

id: string

ID of the deployment run that triggered the event.

organization\_id: string

workspace\_id: string



BetaWebhookDeploymentUnpausedEventData object{ type: "deployment.unpaused", id, organization\_id, workspace\_id }

type: "deployment.unpaused"

id: string

ID of the deployment that triggered the event.

organization\_id: string

workspace\_id: string



BetaWebhookDeploymentUpdatedEventData object{ type: "deployment.updated", id, organization\_id, workspace\_id }

type: "deployment.updated"

id: string

ID of the deployment that triggered the event.

organization\_id: string

workspace\_id: string



BetaWebhookEnvironmentArchivedEventData object{ type: "environment.archived", id, organization\_id, workspace\_id }

type: "environment.archived"

id: string

ID of the environment that triggered the event.

organization\_id: string

workspace\_id: string



BetaWebhookEnvironmentCreatedEventData object{ type: "environment.created", id, organization\_id, workspace\_id }

type: "environment.created"

id: string

ID of the environment that triggered the event.

organization\_id: string

workspace\_id: string



BetaWebhookEnvironmentDeletedEventData object{ type: "environment.deleted", id, organization\_id, workspace\_id }

type: "environment.deleted"

id: string

ID of the environment that triggered the event.

organization\_id: string

workspace\_id: string



BetaWebhookEnvironmentUpdatedEventData object{ type: "environment.updated", id, organization\_id, workspace\_id }

type: "environment.updated"

id: string

ID of the environment that triggered the event.

organization\_id: string

workspace\_id: string



BetaWebhookEvent object{ type: "event", id, created\_at, data }

type: "event"

Object type. Always `event` for webhook payloads.

id: string

Unique event identifier for idempotency.



created\_at: string

RFC 3339 timestamp when the event occurred.

formatdate-time



data: [BetaWebhookEventData](https://platform.claude.com/docs/en/api/http/beta/webhooks?version=2023-06-01)

One of the following:



BetaWebhookSessionCreatedEventData object{ type: "session.created", id, organization\_id, workspace\_id }

type: "session.created"

id: string

ID of the session that triggered the event.

organization\_id: string

workspace\_id: string



BetaWebhookSessionPendingEventData object{ type: "session.pending", id, organization\_id, workspace\_id }

type: "session.pending"

id: string

ID of the session that triggered the event.

organization\_id: string

workspace\_id: string



BetaWebhookSessionRunningEventData object{ type: "session.running", id, organization\_id, workspace\_id }

type: "session.running"

id: string

ID of the session that triggered the event.

organization\_id: string

workspace\_id: string



BetaWebhookSessionIdledEventData object{ type: "session.idled", id, organization\_id, workspace\_id }

type: "session.idled"

id: string

ID of the session that triggered the event.

organization\_id: string

workspace\_id: string



BetaWebhookSessionRequiresActionEventData object{ type: "session.requires\_action", id, organization\_id, workspace\_id }

type: "session.requires\_action"

id: string

ID of the session that triggered the event.

organization\_id: string

workspace\_id: string



BetaWebhookSessionArchivedEventData object{ type: "session.archived", id, organization\_id, workspace\_id }

type: "session.archived"

id: string

ID of the session that triggered the event.

organization\_id: string

workspace\_id: string



BetaWebhookSessionDeletedEventData object{ type: "session.deleted", id, organization\_id, workspace\_id }

type: "session.deleted"

id: string

ID of the session that triggered the event.

organization\_id: string

workspace\_id: string



BetaWebhookSessionStatusRescheduledEventData object{ type: "session.status\_rescheduled", id, organization\_id, workspace\_id }

type: "session.status\_rescheduled"

id: string

ID of the session that triggered the event.

organization\_id: string

workspace\_id: string



BetaWebhookSessionStatusRunStartedEventData object{ type: "session.status\_run\_started", id, organization\_id, workspace\_id }

type: "session.status\_run\_started"

id: string

ID of the session that triggered the event.

organization\_id: string

workspace\_id: string



BetaWebhookSessionStatusIdledEventData object{ type: "session.status\_idled", id, organization\_id, workspace\_id }

type: "session.status\_idled"

id: string

ID of the session that triggered the event.

organization\_id: string

workspace\_id: string



BetaWebhookSessionStatusTerminatedEventData object{ type: "session.status\_terminated", id, organization\_id, workspace\_id }

type: "session.status\_terminated"

id: string

ID of the session that triggered the event.

organization\_id: string

workspace\_id: string



BetaWebhookSessionThreadCreatedEventData object{ type: "session.thread\_created", id, organization\_id, 2 more }

type: "session.thread\_created"

id: string

ID of the session that triggered the event.

organization\_id: string

session\_thread\_id: string

ID of the session thread this event refers to.

workspace\_id: string



BetaWebhookSessionThreadIdledEventData object{ type: "session.thread\_idled", id, organization\_id, 2 more }

type: "session.thread\_idled"

id: string

ID of the session that triggered the event.

organization\_id: string

session\_thread\_id: string

ID of the session thread this event refers to.

workspace\_id: string



BetaWebhookSessionThreadTerminatedEventData object{ type: "session.thread\_terminated", id, organization\_id, 2 more }

type: "session.thread\_terminated"

id: string

ID of the session that triggered the event.

organization\_id: string

session\_thread\_id: string

ID of the session thread this event refers to.

workspace\_id: string



BetaWebhookSessionOutcomeEvaluationEndedEventData object{ type: "session.outcome\_evaluation\_ended", id, organization\_id, workspace\_id }

type: "session.outcome\_evaluation\_ended"

id: string

ID of the session that triggered the event.

organization\_id: string

workspace\_id: string



BetaWebhookVaultCreatedEventData object{ type: "vault.created", id, organization\_id, workspace\_id }

type: "vault.created"

id: string

ID of the vault that triggered the event.

organization\_id: string

workspace\_id: string



BetaWebhookVaultArchivedEventData object{ type: "vault.archived", id, organization\_id, workspace\_id }

type: "vault.archived"

id: string

ID of the vault that triggered the event.

organization\_id: string

workspace\_id: string



BetaWebhookVaultDeletedEventData object{ type: "vault.deleted", id, organization\_id, workspace\_id }

type: "vault.deleted"

id: string

ID of the vault that triggered the event.

organization\_id: string

workspace\_id: string



BetaWebhookVaultCredentialCreatedEventData object{ type: "vault\_credential.created", id, organization\_id, 2 more }

type: "vault\_credential.created"

id: string

ID of the vault credential that triggered the event.

organization\_id: string

vault\_id: string

ID of the vault that owns this credential.

workspace\_id: string



BetaWebhookVaultCredentialArchivedEventData object{ type: "vault\_credential.archived", id, organization\_id, 2 more }

type: "vault\_credential.archived"

id: string

ID of the vault credential that triggered the event.

organization\_id: string

vault\_id: string

ID of the vault that owns this credential.

workspace\_id: string



BetaWebhookVaultCredentialDeletedEventData object{ type: "vault\_credential.deleted", id, organization\_id, 2 more }

type: "vault\_credential.deleted"

id: string

ID of the vault credential that triggered the event.

organization\_id: string

vault\_id: string

ID of the vault that owns this credential.

workspace\_id: string



BetaWebhookVaultCredentialRefreshFailedEventData object{ type: "vault\_credential.refresh\_failed", id, organization\_id, 2 more }

type: "vault\_credential.refresh\_failed"

id: string

ID of the vault credential that triggered the event.

organization\_id: string

vault\_id: string

ID of the vault that owns this credential.

workspace\_id: string



BetaWebhookSessionUpdatedEventData object{ type: "session.updated", id, organization\_id, workspace\_id }

type: "session.updated"

id: string

ID of the session that triggered the event.

organization\_id: string

workspace\_id: string



BetaWebhookAgentCreatedEventData object{ type: "agent.created", id, organization\_id, workspace\_id }

type: "agent.created"

id: string

ID of the agent that triggered the event.

organization\_id: string

workspace\_id: string



BetaWebhookAgentArchivedEventData object{ type: "agent.archived", id, organization\_id, workspace\_id }

type: "agent.archived"

id: string

ID of the agent that triggered the event.

organization\_id: string

workspace\_id: string



BetaWebhookAgentDeletedEventData object{ type: "agent.deleted", id, organization\_id, workspace\_id }

type: "agent.deleted"

id: string

ID of the agent that triggered the event.

organization\_id: string

workspace\_id: string



BetaWebhookDeploymentPausedEventData object{ type: "deployment.paused", id, organization\_id, workspace\_id }

type: "deployment.paused"

id: string

ID of the deployment that triggered the event.

organization\_id: string

workspace\_id: string



BetaWebhookDeploymentRunFailedEventData object{ type: "deployment\_run.failed", id, organization\_id, workspace\_id }

type: "deployment\_run.failed"

id: string

ID of the deployment run that triggered the event.

organization\_id: string

workspace\_id: string



BetaWebhookDeploymentCreatedEventData object{ type: "deployment.created", id, organization\_id, workspace\_id }

type: "deployment.created"

id: string

ID of the deployment that triggered the event.

organization\_id: string

workspace\_id: string



BetaWebhookDeploymentUpdatedEventData object{ type: "deployment.updated", id, organization\_id, workspace\_id }

type: "deployment.updated"

id: string

ID of the deployment that triggered the event.

organization\_id: string

workspace\_id: string



BetaWebhookDeploymentUnpausedEventData object{ type: "deployment.unpaused", id, organization\_id, workspace\_id }

type: "deployment.unpaused"

id: string

ID of the deployment that triggered the event.

organization\_id: string

workspace\_id: string



BetaWebhookAgentUpdatedEventData object{ type: "agent.updated", id, organization\_id, workspace\_id }

type: "agent.updated"

id: string

ID of the agent that triggered the event.

organization\_id: string

workspace\_id: string



BetaWebhookDeploymentArchivedEventData object{ type: "deployment.archived", id, organization\_id, workspace\_id }

type: "deployment.archived"

id: string

ID of the deployment that triggered the event.

organization\_id: string

workspace\_id: string



BetaWebhookDeploymentRunStartedEventData object{ type: "deployment\_run.started", id, organization\_id, workspace\_id }

type: "deployment\_run.started"

id: string

ID of the deployment run that triggered the event.

organization\_id: string

workspace\_id: string



BetaWebhookDeploymentDeletedEventData object{ type: "deployment.deleted", id, organization\_id, workspace\_id }

type: "deployment.deleted"

id: string

ID of the deployment that triggered the event.

organization\_id: string

workspace\_id: string



BetaWebhookDeploymentRunSucceededEventData object{ type: "deployment\_run.succeeded", id, organization\_id, workspace\_id }

type: "deployment\_run.succeeded"

id: string

ID of the deployment run that triggered the event.

organization\_id: string

workspace\_id: string



BetaWebhookEnvironmentCreatedEventData object{ type: "environment.created", id, organization\_id, workspace\_id }

type: "environment.created"

id: string

ID of the environment that triggered the event.

organization\_id: string

workspace\_id: string



BetaWebhookEnvironmentUpdatedEventData object{ type: "environment.updated", id, organization\_id, workspace\_id }

type: "environment.updated"

id: string

ID of the environment that triggered the event.

organization\_id: string

workspace\_id: string



BetaWebhookEnvironmentArchivedEventData object{ type: "environment.archived", id, organization\_id, workspace\_id }

type: "environment.archived"

id: string

ID of the environment that triggered the event.

organization\_id: string

workspace\_id: string



BetaWebhookEnvironmentDeletedEventData object{ type: "environment.deleted", id, organization\_id, workspace\_id }

type: "environment.deleted"

id: string

ID of the environment that triggered the event.

organization\_id: string

workspace\_id: string



BetaWebhookMemoryStoreCreatedEventData object{ type: "memory\_store.created", id, organization\_id, workspace\_id }

type: "memory\_store.created"

id: string

ID of the memory store that triggered the event.

organization\_id: string

workspace\_id: string



BetaWebhookMemoryStoreArchivedEventData object{ type: "memory\_store.archived", id, organization\_id, workspace\_id }

type: "memory\_store.archived"

id: string

ID of the memory store that triggered the event.

organization\_id: string

workspace\_id: string



BetaWebhookMemoryStoreDeletedEventData object{ type: "memory\_store.deleted", id, organization\_id, workspace\_id }

type: "memory\_store.deleted"

id: string

ID of the memory store that triggered the event.

organization\_id: string

workspace\_id: string



BetaWebhookSessionBudgetReachedEventData object{ type: "session.budget\_reached", id, organization\_id, workspace\_id }

type: "session.budget\_reached"

id: string

ID of the session that triggered the event.

organization\_id: string

workspace\_id: string



BetaWebhookUserProfileEnforcementActionOpenedEventData object{ type: "user\_profile.enforcement\_action\_opened", id, enforcement\_action\_id, organization\_id }

type: "user\_profile.enforcement\_action\_opened"

id: string

ID of the user profile the enforcement action is on.

enforcement\_action\_id: string

ID (`enac_...`) of the enforcement action that was opened or resolved.

organization\_id: string



BetaWebhookUserProfileEnforcementActionResolvedEventData object{ type: "user\_profile.enforcement\_action\_resolved", id, enforcement\_action\_id, organization\_id }

type: "user\_profile.enforcement\_action\_resolved"

id: string

ID of the user profile the enforcement action is on.

enforcement\_action\_id: string

ID (`enac_...`) of the enforcement action that was opened or resolved.

organization\_id: string



BetaWebhookEventData = [BetaWebhookSessionCreatedEventData](https://platform.claude.com/docs/en/api/http/beta/webhooks?version=2023-06-01) or [BetaWebhookSessionPendingEventData](https://platform.claude.com/docs/en/api/http/beta/webhooks?version=2023-06-01) or [BetaWebhookSessionRunningEventData](https://platform.claude.com/docs/en/api/http/beta/webhooks?version=2023-06-01) or 43 more

One of the following:



BetaWebhookSessionCreatedEventData object{ type: "session.created", id, organization\_id, workspace\_id }

type: "session.created"

id: string

ID of the session that triggered the event.

organization\_id: string

workspace\_id: string



BetaWebhookSessionPendingEventData object{ type: "session.pending", id, organization\_id, workspace\_id }

type: "session.pending"

id: string

ID of the session that triggered the event.

organization\_id: string

workspace\_id: string



BetaWebhookSessionRunningEventData object{ type: "session.running", id, organization\_id, workspace\_id }

type: "session.running"

id: string

ID of the session that triggered the event.

organization\_id: string

workspace\_id: string



BetaWebhookSessionIdledEventData object{ type: "session.idled", id, organization\_id, workspace\_id }

type: "session.idled"

id: string

ID of the session that triggered the event.

organization\_id: string

workspace\_id: string



BetaWebhookSessionRequiresActionEventData object{ type: "session.requires\_action", id, organization\_id, workspace\_id }

type: "session.requires\_action"

id: string

ID of the session that triggered the event.

organization\_id: string

workspace\_id: string



BetaWebhookSessionArchivedEventData object{ type: "session.archived", id, organization\_id, workspace\_id }

type: "session.archived"

id: string

ID of the session that triggered the event.

organization\_id: string

workspace\_id: string



BetaWebhookSessionDeletedEventData object{ type: "session.deleted", id, organization\_id, workspace\_id }

type: "session.deleted"

id: string

ID of the session that triggered the event.

organization\_id: string

workspace\_id: string



BetaWebhookSessionStatusRescheduledEventData object{ type: "session.status\_rescheduled", id, organization\_id, workspace\_id }

type: "session.status\_rescheduled"

id: string

ID of the session that triggered the event.

organization\_id: string

workspace\_id: string



BetaWebhookSessionStatusRunStartedEventData object{ type: "session.status\_run\_started", id, organization\_id, workspace\_id }

type: "session.status\_run\_started"

id: string

ID of the session that triggered the event.

organization\_id: string

workspace\_id: string



BetaWebhookSessionStatusIdledEventData object{ type: "session.status\_idled", id, organization\_id, workspace\_id }

type: "session.status\_idled"

id: string

ID of the session that triggered the event.

organization\_id: string

workspace\_id: string



BetaWebhookSessionStatusTerminatedEventData object{ type: "session.status\_terminated", id, organization\_id, workspace\_id }

type: "session.status\_terminated"

id: string

ID of the session that triggered the event.

organization\_id: string

workspace\_id: string



BetaWebhookSessionThreadCreatedEventData object{ type: "session.thread\_created", id, organization\_id, 2 more }

type: "session.thread\_created"

id: string

ID of the session that triggered the event.

organization\_id: string

session\_thread\_id: string

ID of the session thread this event refers to.

workspace\_id: string



BetaWebhookSessionThreadIdledEventData object{ type: "session.thread\_idled", id, organization\_id, 2 more }

type: "session.thread\_idled"

id: string

ID of the session that triggered the event.

organization\_id: string

session\_thread\_id: string

ID of the session thread this event refers to.

workspace\_id: string



BetaWebhookSessionThreadTerminatedEventData object{ type: "session.thread\_terminated", id, organization\_id, 2 more }

type: "session.thread\_terminated"

id: string

ID of the session that triggered the event.

organization\_id: string

session\_thread\_id: string

ID of the session thread this event refers to.

workspace\_id: string



BetaWebhookSessionOutcomeEvaluationEndedEventData object{ type: "session.outcome\_evaluation\_ended", id, organization\_id, workspace\_id }

type: "session.outcome\_evaluation\_ended"

id: string

ID of the session that triggered the event.

organization\_id: string

workspace\_id: string



BetaWebhookVaultCreatedEventData object{ type: "vault.created", id, organization\_id, workspace\_id }

type: "vault.created"

id: string

ID of the vault that triggered the event.

organization\_id: string

workspace\_id: string



BetaWebhookVaultArchivedEventData object{ type: "vault.archived", id, organization\_id, workspace\_id }

type: "vault.archived"

id: string

ID of the vault that triggered the event.

organization\_id: string

workspace\_id: string



BetaWebhookVaultDeletedEventData object{ type: "vault.deleted", id, organization\_id, workspace\_id }

type: "vault.deleted"

id: string

ID of the vault that triggered the event.

organization\_id: string

workspace\_id: string



BetaWebhookVaultCredentialCreatedEventData object{ type: "vault\_credential.created", id, organization\_id, 2 more }

type: "vault\_credential.created"

id: string

ID of the vault credential that triggered the event.

organization\_id: string

vault\_id: string

ID of the vault that owns this credential.

workspace\_id: string



BetaWebhookVaultCredentialArchivedEventData object{ type: "vault\_credential.archived", id, organization\_id, 2 more }

type: "vault\_credential.archived"

id: string

ID of the vault credential that triggered the event.

organization\_id: string

vault\_id: string

ID of the vault that owns this credential.

workspace\_id: string



BetaWebhookVaultCredentialDeletedEventData object{ type: "vault\_credential.deleted", id, organization\_id, 2 more }

type: "vault\_credential.deleted"

id: string

ID of the vault credential that triggered the event.

organization\_id: string

vault\_id: string

ID of the vault that owns this credential.

workspace\_id: string



BetaWebhookVaultCredentialRefreshFailedEventData object{ type: "vault\_credential.refresh\_failed", id, organization\_id, 2 more }

type: "vault\_credential.refresh\_failed"

id: string

ID of the vault credential that triggered the event.

organization\_id: string

vault\_id: string

ID of the vault that owns this credential.

workspace\_id: string



BetaWebhookSessionUpdatedEventData object{ type: "session.updated", id, organization\_id, workspace\_id }

type: "session.updated"

id: string

ID of the session that triggered the event.

organization\_id: string

workspace\_id: string



BetaWebhookAgentCreatedEventData object{ type: "agent.created", id, organization\_id, workspace\_id }

type: "agent.created"

id: string

ID of the agent that triggered the event.

organization\_id: string

workspace\_id: string



BetaWebhookAgentArchivedEventData object{ type: "agent.archived", id, organization\_id, workspace\_id }

type: "agent.archived"

id: string

ID of the agent that triggered the event.

organization\_id: string

workspace\_id: string



BetaWebhookAgentDeletedEventData object{ type: "agent.deleted", id, organization\_id, workspace\_id }

type: "agent.deleted"

id: string

ID of the agent that triggered the event.

organization\_id: string

workspace\_id: string



BetaWebhookDeploymentPausedEventData object{ type: "deployment.paused", id, organization\_id, workspace\_id }

type: "deployment.paused"

id: string

ID of the deployment that triggered the event.

organization\_id: string

workspace\_id: string



BetaWebhookDeploymentRunFailedEventData object{ type: "deployment\_run.failed", id, organization\_id, workspace\_id }

type: "deployment\_run.failed"

id: string

ID of the deployment run that triggered the event.

organization\_id: string

workspace\_id: string



BetaWebhookDeploymentCreatedEventData object{ type: "deployment.created", id, organization\_id, workspace\_id }

type: "deployment.created"

id: string

ID of the deployment that triggered the event.

organization\_id: string

workspace\_id: string



BetaWebhookDeploymentUpdatedEventData object{ type: "deployment.updated", id, organization\_id, workspace\_id }

type: "deployment.updated"

id: string

ID of the deployment that triggered the event.

organization\_id: string

workspace\_id: string



BetaWebhookDeploymentUnpausedEventData object{ type: "deployment.unpaused", id, organization\_id, workspace\_id }

type: "deployment.unpaused"

id: string

ID of the deployment that triggered the event.

organization\_id: string

workspace\_id: string



BetaWebhookAgentUpdatedEventData object{ type: "agent.updated", id, organization\_id, workspace\_id }

type: "agent.updated"

id: string

ID of the agent that triggered the event.

organization\_id: string

workspace\_id: string



BetaWebhookDeploymentArchivedEventData object{ type: "deployment.archived", id, organization\_id, workspace\_id }

type: "deployment.archived"

id: string

ID of the deployment that triggered the event.

organization\_id: string

workspace\_id: string



BetaWebhookDeploymentRunStartedEventData object{ type: "deployment\_run.started", id, organization\_id, workspace\_id }

type: "deployment\_run.started"

id: string

ID of the deployment run that triggered the event.

organization\_id: string

workspace\_id: string



BetaWebhookDeploymentDeletedEventData object{ type: "deployment.deleted", id, organization\_id, workspace\_id }

type: "deployment.deleted"

id: string

ID of the deployment that triggered the event.

organization\_id: string

workspace\_id: string



BetaWebhookDeploymentRunSucceededEventData object{ type: "deployment\_run.succeeded", id, organization\_id, workspace\_id }

type: "deployment\_run.succeeded"

id: string

ID of the deployment run that triggered the event.

organization\_id: string

workspace\_id: string



BetaWebhookEnvironmentCreatedEventData object{ type: "environment.created", id, organization\_id, workspace\_id }

type: "environment.created"

id: string

ID of the environment that triggered the event.

organization\_id: string

workspace\_id: string



BetaWebhookEnvironmentUpdatedEventData object{ type: "environment.updated", id, organization\_id, workspace\_id }

type: "environment.updated"

id: string

ID of the environment that triggered the event.

organization\_id: string

workspace\_id: string



BetaWebhookEnvironmentArchivedEventData object{ type: "environment.archived", id, organization\_id, workspace\_id }

type: "environment.archived"

id: string

ID of the environment that triggered the event.

organization\_id: string

workspace\_id: string



BetaWebhookEnvironmentDeletedEventData object{ type: "environment.deleted", id, organization\_id, workspace\_id }

type: "environment.deleted"

id: string

ID of the environment that triggered the event.

organization\_id: string

workspace\_id: string



BetaWebhookMemoryStoreCreatedEventData object{ type: "memory\_store.created", id, organization\_id, workspace\_id }

type: "memory\_store.created"

id: string

ID of the memory store that triggered the event.

organization\_id: string

workspace\_id: string



BetaWebhookMemoryStoreArchivedEventData object{ type: "memory\_store.archived", id, organization\_id, workspace\_id }

type: "memory\_store.archived"

id: string

ID of the memory store that triggered the event.

organization\_id: string

workspace\_id: string



BetaWebhookMemoryStoreDeletedEventData object{ type: "memory\_store.deleted", id, organization\_id, workspace\_id }

type: "memory\_store.deleted"

id: string

ID of the memory store that triggered the event.

organization\_id: string

workspace\_id: string



BetaWebhookSessionBudgetReachedEventData object{ type: "session.budget\_reached", id, organization\_id, workspace\_id }

type: "session.budget\_reached"

id: string

ID of the session that triggered the event.

organization\_id: string

workspace\_id: string



BetaWebhookUserProfileEnforcementActionOpenedEventData object{ type: "user\_profile.enforcement\_action\_opened", id, enforcement\_action\_id, organization\_id }

type: "user\_profile.enforcement\_action\_opened"

id: string

ID of the user profile the enforcement action is on.

enforcement\_action\_id: string

ID (`enac_...`) of the enforcement action that was opened or resolved.

organization\_id: string



BetaWebhookUserProfileEnforcementActionResolvedEventData object{ type: "user\_profile.enforcement\_action\_resolved", id, enforcement\_action\_id, organization\_id }

type: "user\_profile.enforcement\_action\_resolved"

id: string

ID of the user profile the enforcement action is on.

enforcement\_action\_id: string

ID (`enac_...`) of the enforcement action that was opened or resolved.

organization\_id: string



BetaWebhookMemoryStoreArchivedEventData object{ type: "memory\_store.archived", id, organization\_id, workspace\_id }

type: "memory\_store.archived"

id: string

ID of the memory store that triggered the event.

organization\_id: string

workspace\_id: string



BetaWebhookMemoryStoreCreatedEventData object{ type: "memory\_store.created", id, organization\_id, workspace\_id }

type: "memory\_store.created"

id: string

ID of the memory store that triggered the event.

organization\_id: string

workspace\_id: string



BetaWebhookMemoryStoreDeletedEventData object{ type: "memory\_store.deleted", id, organization\_id, workspace\_id }

type: "memory\_store.deleted"

id: string

ID of the memory store that triggered the event.

organization\_id: string

workspace\_id: string



BetaWebhookSessionArchivedEventData object{ type: "session.archived", id, organization\_id, workspace\_id }

type: "session.archived"

id: string

ID of the session that triggered the event.

organization\_id: string

workspace\_id: string



BetaWebhookSessionBudgetReachedEventData object{ type: "session.budget\_reached", id, organization\_id, workspace\_id }

type: "session.budget\_reached"

id: string

ID of the session that triggered the event.

organization\_id: string

workspace\_id: string



BetaWebhookSessionCreatedEventData object{ type: "session.created", id, organization\_id, workspace\_id }

type: "session.created"

id: string

ID of the session that triggered the event.

organization\_id: string

workspace\_id: string



BetaWebhookSessionDeletedEventData object{ type: "session.deleted", id, organization\_id, workspace\_id }

type: "session.deleted"

id: string

ID of the session that triggered the event.

organization\_id: string

workspace\_id: string



BetaWebhookSessionIdledEventData object{ type: "session.idled", id, organization\_id, workspace\_id }

type: "session.idled"

id: string

ID of the session that triggered the event.

organization\_id: string

workspace\_id: string



BetaWebhookSessionOutcomeEvaluationEndedEventData object{ type: "session.outcome\_evaluation\_ended", id, organization\_id, workspace\_id }

type: "session.outcome\_evaluation\_ended"

id: string

ID of the session that triggered the event.

organization\_id: string

workspace\_id: string



BetaWebhookSessionPendingEventData object{ type: "session.pending", id, organization\_id, workspace\_id }

type: "session.pending"

id: string

ID of the session that triggered the event.

organization\_id: string

workspace\_id: string



BetaWebhookSessionRequiresActionEventData object{ type: "session.requires\_action", id, organization\_id, workspace\_id }

type: "session.requires\_action"

id: string

ID of the session that triggered the event.

organization\_id: string

workspace\_id: string



BetaWebhookSessionRunningEventData object{ type: "session.running", id, organization\_id, workspace\_id }

type: "session.running"

id: string

ID of the session that triggered the event.

organization\_id: string

workspace\_id: string



BetaWebhookSessionStatusIdledEventData object{ type: "session.status\_idled", id, organization\_id, workspace\_id }

type: "session.status\_idled"

id: string

ID of the session that triggered the event.

organization\_id: string

workspace\_id: string



BetaWebhookSessionStatusRescheduledEventData object{ type: "session.status\_rescheduled", id, organization\_id, workspace\_id }

type: "session.status\_rescheduled"

id: string

ID of the session that triggered the event.

organization\_id: string

workspace\_id: string



BetaWebhookSessionStatusRunStartedEventData object{ type: "session.status\_run\_started", id, organization\_id, workspace\_id }

type: "session.status\_run\_started"

id: string

ID of the session that triggered the event.

organization\_id: string

workspace\_id: string



BetaWebhookSessionStatusTerminatedEventData object{ type: "session.status\_terminated", id, organization\_id, workspace\_id }

type: "session.status\_terminated"

id: string

ID of the session that triggered the event.

organization\_id: string

workspace\_id: string



BetaWebhookSessionThreadCreatedEventData object{ type: "session.thread\_created", id, organization\_id, 2 more }

type: "session.thread\_created"

id: string

ID of the session that triggered the event.

organization\_id: string

session\_thread\_id: string

ID of the session thread this event refers to.

workspace\_id: string



BetaWebhookSessionThreadIdledEventData object{ type: "session.thread\_idled", id, organization\_id, 2 more }

type: "session.thread\_idled"

id: string

ID of the session that triggered the event.

organization\_id: string

session\_thread\_id: string

ID of the session thread this event refers to.

workspace\_id: string



BetaWebhookSessionThreadTerminatedEventData object{ type: "session.thread\_terminated", id, organization\_id, 2 more }

type: "session.thread\_terminated"

id: string

ID of the session that triggered the event.

organization\_id: string

session\_thread\_id: string

ID of the session thread this event refers to.

workspace\_id: string



BetaWebhookSessionUpdatedEventData object{ type: "session.updated", id, organization\_id, workspace\_id }

type: "session.updated"

id: string

ID of the session that triggered the event.

organization\_id: string

workspace\_id: string



BetaWebhookUserProfileEnforcementActionOpenedEventData object{ type: "user\_profile.enforcement\_action\_opened", id, enforcement\_action\_id, organization\_id }

type: "user\_profile.enforcement\_action\_opened"

id: string

ID of the user profile the enforcement action is on.

enforcement\_action\_id: string

ID (`enac_...`) of the enforcement action that was opened or resolved.

organization\_id: string



BetaWebhookUserProfileEnforcementActionResolvedEventData object{ type: "user\_profile.enforcement\_action\_resolved", id, enforcement\_action\_id, organization\_id }

type: "user\_profile.enforcement\_action\_resolved"

id: string

ID of the user profile the enforcement action is on.

enforcement\_action\_id: string

ID (`enac_...`) of the enforcement action that was opened or resolved.

organization\_id: string



BetaWebhookVaultArchivedEventData object{ type: "vault.archived", id, organization\_id, workspace\_id }

type: "vault.archived"

id: string

ID of the vault that triggered the event.

organization\_id: string

workspace\_id: string



BetaWebhookVaultCreatedEventData object{ type: "vault.created", id, organization\_id, workspace\_id }

type: "vault.created"

id: string

ID of the vault that triggered the event.

organization\_id: string

workspace\_id: string



BetaWebhookVaultCredentialArchivedEventData object{ type: "vault\_credential.archived", id, organization\_id, 2 more }

type: "vault\_credential.archived"

id: string

ID of the vault credential that triggered the event.

organization\_id: string

vault\_id: string

ID of the vault that owns this credential.

workspace\_id: string



BetaWebhookVaultCredentialCreatedEventData object{ type: "vault\_credential.created", id, organization\_id, 2 more }

type: "vault\_credential.created"

id: string

ID of the vault credential that triggered the event.

organization\_id: string

vault\_id: string

ID of the vault that owns this credential.

workspace\_id: string



BetaWebhookVaultCredentialDeletedEventData object{ type: "vault\_credential.deleted", id, organization\_id, 2 more }

type: "vault\_credential.deleted"

id: string

ID of the vault credential that triggered the event.

organization\_id: string

vault\_id: string

ID of the vault that owns this credential.

workspace\_id: string



BetaWebhookVaultCredentialRefreshFailedEventData object{ type: "vault\_credential.refresh\_failed", id, organization\_id, 2 more }

type: "vault\_credential.refresh\_failed"

id: string

ID of the vault credential that triggered the event.

organization\_id: string

vault\_id: string

ID of the vault that owns this credential.

workspace\_id: string



BetaWebhookVaultDeletedEventData object{ type: "vault.deleted", id, organization\_id, workspace\_id }

type: "vault.deleted"

id: string

ID of the vault that triggered the event.

organization\_id: string

workspace\_id: string

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fhttp%2Fbeta%2Fwebhooks+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
