# Webhooks

API versionAPI version: 2023-06-01

LanguageLanguage: Ruby



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/ruby/beta/webhooks).

##### Endpoints

##### [Unwrap](https://platform.claude.com/docs/en/api/ruby/beta/webhooks/unwrap?version=2023-06-01)

beta.webhooks.unwrap(payload, headers:, key: @client.webhook\_key) -> [BetaWebhookEvent](https://platform.claude.com/docs/en/api/ruby/beta/webhooks?version=2023-06-01)

Function

Verifies the webhook signature from the `webhook-id`, `webhook-timestamp` and `webhook-signature`
headers using your webhook signing key, then parses the payload into an event. Fails if the
signature is missing or invalid.

##### [Parse Unverified](https://platform.claude.com/docs/en/api/ruby/beta/webhooks/parse_unverified?version=2023-06-01)

beta.webhooks.parse\_unverified(payload) -> [BetaWebhookEvent](https://platform.claude.com/docs/en/api/ruby/beta/webhooks?version=2023-06-01)

Function

Parses a webhook payload into an event without verifying its signature. Prefer `unwrap()` unless
you have already verified the signature yourself.

##### Models



class BetaWebhookAgentArchivedEventData { type: :"agent.archived", id, organization\_id, workspace\_id }

type: :"agent.archived"

id: String

ID of the agent that triggered the event.

organization\_id: String

workspace\_id: String



class BetaWebhookAgentCreatedEventData { type: :"agent.created", id, organization\_id, workspace\_id }

type: :"agent.created"

id: String

ID of the agent that triggered the event.

organization\_id: String

workspace\_id: String



class BetaWebhookAgentDeletedEventData { type: :"agent.deleted", id, organization\_id, workspace\_id }

type: :"agent.deleted"

id: String

ID of the agent that triggered the event.

organization\_id: String

workspace\_id: String



class BetaWebhookAgentUpdatedEventData { type: :"agent.updated", id, organization\_id, workspace\_id }

type: :"agent.updated"

id: String

ID of the agent that triggered the event.

organization\_id: String

workspace\_id: String



class BetaWebhookDeploymentArchivedEventData { type: :"deployment.archived", id, organization\_id, workspace\_id }

type: :"deployment.archived"

id: String

ID of the deployment that triggered the event.

organization\_id: String

workspace\_id: String



class BetaWebhookDeploymentCreatedEventData { type: :"deployment.created", id, organization\_id, workspace\_id }

type: :"deployment.created"

id: String

ID of the deployment that triggered the event.

organization\_id: String

workspace\_id: String



class BetaWebhookDeploymentDeletedEventData { type: :"deployment.deleted", id, organization\_id, workspace\_id }

type: :"deployment.deleted"

id: String

ID of the deployment that triggered the event.

organization\_id: String

workspace\_id: String



class BetaWebhookDeploymentPausedEventData { type: :"deployment.paused", id, organization\_id, workspace\_id }

type: :"deployment.paused"

id: String

ID of the deployment that triggered the event.

organization\_id: String

workspace\_id: String



class BetaWebhookDeploymentRunFailedEventData { type: :"deployment\_run.failed", id, organization\_id, workspace\_id }

type: :"deployment\_run.failed"

id: String

ID of the deployment run that triggered the event.

organization\_id: String

workspace\_id: String



class BetaWebhookDeploymentRunStartedEventData { type: :"deployment\_run.started", id, organization\_id, workspace\_id }

type: :"deployment\_run.started"

id: String

ID of the deployment run that triggered the event.

organization\_id: String

workspace\_id: String



class BetaWebhookDeploymentRunSucceededEventData { type: :"deployment\_run.succeeded", id, organization\_id, workspace\_id }

type: :"deployment\_run.succeeded"

id: String

ID of the deployment run that triggered the event.

organization\_id: String

workspace\_id: String



class BetaWebhookDeploymentUnpausedEventData { type: :"deployment.unpaused", id, organization\_id, workspace\_id }

type: :"deployment.unpaused"

id: String

ID of the deployment that triggered the event.

organization\_id: String

workspace\_id: String



class BetaWebhookDeploymentUpdatedEventData { type: :"deployment.updated", id, organization\_id, workspace\_id }

type: :"deployment.updated"

id: String

ID of the deployment that triggered the event.

organization\_id: String

workspace\_id: String



class BetaWebhookEnvironmentArchivedEventData { type: :"environment.archived", id, organization\_id, workspace\_id }

type: :"environment.archived"

id: String

ID of the environment that triggered the event.

organization\_id: String

workspace\_id: String



class BetaWebhookEnvironmentCreatedEventData { type: :"environment.created", id, organization\_id, workspace\_id }

type: :"environment.created"

id: String

ID of the environment that triggered the event.

organization\_id: String

workspace\_id: String



class BetaWebhookEnvironmentDeletedEventData { type: :"environment.deleted", id, organization\_id, workspace\_id }

type: :"environment.deleted"

id: String

ID of the environment that triggered the event.

organization\_id: String

workspace\_id: String



class BetaWebhookEnvironmentUpdatedEventData { type: :"environment.updated", id, organization\_id, workspace\_id }

type: :"environment.updated"

id: String

ID of the environment that triggered the event.

organization\_id: String

workspace\_id: String



class BetaWebhookEvent { type: :event, id, created\_at, data }

type: :event

Object type. Always `event` for webhook payloads.

id: String

Unique event identifier for idempotency.



created\_at: Time

RFC 3339 timestamp when the event occurred.

formatdate-time



data: [BetaWebhookEventData](https://platform.claude.com/docs/en/api/ruby/beta/webhooks?version=2023-06-01)

One of the following:



class BetaWebhookSessionCreatedEventData { type: :"session.created", id, organization\_id, workspace\_id }

type: :"session.created"

id: String

ID of the session that triggered the event.

organization\_id: String

workspace\_id: String



class BetaWebhookSessionPendingEventData { type: :"session.pending", id, organization\_id, workspace\_id }

type: :"session.pending"

id: String

ID of the session that triggered the event.

organization\_id: String

workspace\_id: String



class BetaWebhookSessionRunningEventData { type: :"session.running", id, organization\_id, workspace\_id }

type: :"session.running"

id: String

ID of the session that triggered the event.

organization\_id: String

workspace\_id: String



class BetaWebhookSessionIdledEventData { type: :"session.idled", id, organization\_id, workspace\_id }

type: :"session.idled"

id: String

ID of the session that triggered the event.

organization\_id: String

workspace\_id: String



class BetaWebhookSessionRequiresActionEventData { type: :"session.requires\_action", id, organization\_id, workspace\_id }

type: :"session.requires\_action"

id: String

ID of the session that triggered the event.

organization\_id: String

workspace\_id: String



class BetaWebhookSessionArchivedEventData { type: :"session.archived", id, organization\_id, workspace\_id }

type: :"session.archived"

id: String

ID of the session that triggered the event.

organization\_id: String

workspace\_id: String



class BetaWebhookSessionDeletedEventData { type: :"session.deleted", id, organization\_id, workspace\_id }

type: :"session.deleted"

id: String

ID of the session that triggered the event.

organization\_id: String

workspace\_id: String



class BetaWebhookSessionStatusRescheduledEventData { type: :"session.status\_rescheduled", id, organization\_id, workspace\_id }

type: :"session.status\_rescheduled"

id: String

ID of the session that triggered the event.

organization\_id: String

workspace\_id: String



class BetaWebhookSessionStatusRunStartedEventData { type: :"session.status\_run\_started", id, organization\_id, workspace\_id }

type: :"session.status\_run\_started"

id: String

ID of the session that triggered the event.

organization\_id: String

workspace\_id: String



class BetaWebhookSessionStatusIdledEventData { type: :"session.status\_idled", id, organization\_id, workspace\_id }

type: :"session.status\_idled"

id: String

ID of the session that triggered the event.

organization\_id: String

workspace\_id: String



class BetaWebhookSessionStatusTerminatedEventData { type: :"session.status\_terminated", id, organization\_id, workspace\_id }

type: :"session.status\_terminated"

id: String

ID of the session that triggered the event.

organization\_id: String

workspace\_id: String



class BetaWebhookSessionThreadCreatedEventData { type: :"session.thread\_created", id, organization\_id, 2 more }

type: :"session.thread\_created"

id: String

ID of the session that triggered the event.

organization\_id: String

session\_thread\_id: String

ID of the session thread this event refers to.

workspace\_id: String



class BetaWebhookSessionThreadIdledEventData { type: :"session.thread\_idled", id, organization\_id, 2 more }

type: :"session.thread\_idled"

id: String

ID of the session that triggered the event.

organization\_id: String

session\_thread\_id: String

ID of the session thread this event refers to.

workspace\_id: String



class BetaWebhookSessionThreadTerminatedEventData { type: :"session.thread\_terminated", id, organization\_id, 2 more }

type: :"session.thread\_terminated"

id: String

ID of the session that triggered the event.

organization\_id: String

session\_thread\_id: String

ID of the session thread this event refers to.

workspace\_id: String



class BetaWebhookSessionOutcomeEvaluationEndedEventData { type: :"session.outcome\_evaluation\_ended", id, organization\_id, workspace\_id }

type: :"session.outcome\_evaluation\_ended"

id: String

ID of the session that triggered the event.

organization\_id: String

workspace\_id: String



class BetaWebhookVaultCreatedEventData { type: :"vault.created", id, organization\_id, workspace\_id }

type: :"vault.created"

id: String

ID of the vault that triggered the event.

organization\_id: String

workspace\_id: String



class BetaWebhookVaultArchivedEventData { type: :"vault.archived", id, organization\_id, workspace\_id }

type: :"vault.archived"

id: String

ID of the vault that triggered the event.

organization\_id: String

workspace\_id: String



class BetaWebhookVaultDeletedEventData { type: :"vault.deleted", id, organization\_id, workspace\_id }

type: :"vault.deleted"

id: String

ID of the vault that triggered the event.

organization\_id: String

workspace\_id: String



class BetaWebhookVaultCredentialCreatedEventData { type: :"vault\_credential.created", id, organization\_id, 2 more }

type: :"vault\_credential.created"

id: String

ID of the vault credential that triggered the event.

organization\_id: String

vault\_id: String

ID of the vault that owns this credential.

workspace\_id: String



class BetaWebhookVaultCredentialArchivedEventData { type: :"vault\_credential.archived", id, organization\_id, 2 more }

type: :"vault\_credential.archived"

id: String

ID of the vault credential that triggered the event.

organization\_id: String

vault\_id: String

ID of the vault that owns this credential.

workspace\_id: String



class BetaWebhookVaultCredentialDeletedEventData { type: :"vault\_credential.deleted", id, organization\_id, 2 more }

type: :"vault\_credential.deleted"

id: String

ID of the vault credential that triggered the event.

organization\_id: String

vault\_id: String

ID of the vault that owns this credential.

workspace\_id: String



class BetaWebhookVaultCredentialRefreshFailedEventData { type: :"vault\_credential.refresh\_failed", id, organization\_id, 2 more }

type: :"vault\_credential.refresh\_failed"

id: String

ID of the vault credential that triggered the event.

organization\_id: String

vault\_id: String

ID of the vault that owns this credential.

workspace\_id: String



class BetaWebhookSessionUpdatedEventData { type: :"session.updated", id, organization\_id, workspace\_id }

type: :"session.updated"

id: String

ID of the session that triggered the event.

organization\_id: String

workspace\_id: String



class BetaWebhookAgentCreatedEventData { type: :"agent.created", id, organization\_id, workspace\_id }

type: :"agent.created"

id: String

ID of the agent that triggered the event.

organization\_id: String

workspace\_id: String



class BetaWebhookAgentArchivedEventData { type: :"agent.archived", id, organization\_id, workspace\_id }

type: :"agent.archived"

id: String

ID of the agent that triggered the event.

organization\_id: String

workspace\_id: String



class BetaWebhookAgentDeletedEventData { type: :"agent.deleted", id, organization\_id, workspace\_id }

type: :"agent.deleted"

id: String

ID of the agent that triggered the event.

organization\_id: String

workspace\_id: String



class BetaWebhookDeploymentPausedEventData { type: :"deployment.paused", id, organization\_id, workspace\_id }

type: :"deployment.paused"

id: String

ID of the deployment that triggered the event.

organization\_id: String

workspace\_id: String



class BetaWebhookDeploymentRunFailedEventData { type: :"deployment\_run.failed", id, organization\_id, workspace\_id }

type: :"deployment\_run.failed"

id: String

ID of the deployment run that triggered the event.

organization\_id: String

workspace\_id: String



class BetaWebhookDeploymentCreatedEventData { type: :"deployment.created", id, organization\_id, workspace\_id }

type: :"deployment.created"

id: String

ID of the deployment that triggered the event.

organization\_id: String

workspace\_id: String



class BetaWebhookDeploymentUpdatedEventData { type: :"deployment.updated", id, organization\_id, workspace\_id }

type: :"deployment.updated"

id: String

ID of the deployment that triggered the event.

organization\_id: String

workspace\_id: String



class BetaWebhookDeploymentUnpausedEventData { type: :"deployment.unpaused", id, organization\_id, workspace\_id }

type: :"deployment.unpaused"

id: String

ID of the deployment that triggered the event.

organization\_id: String

workspace\_id: String



class BetaWebhookAgentUpdatedEventData { type: :"agent.updated", id, organization\_id, workspace\_id }

type: :"agent.updated"

id: String

ID of the agent that triggered the event.

organization\_id: String

workspace\_id: String



class BetaWebhookDeploymentArchivedEventData { type: :"deployment.archived", id, organization\_id, workspace\_id }

type: :"deployment.archived"

id: String

ID of the deployment that triggered the event.

organization\_id: String

workspace\_id: String



class BetaWebhookDeploymentRunStartedEventData { type: :"deployment\_run.started", id, organization\_id, workspace\_id }

type: :"deployment\_run.started"

id: String

ID of the deployment run that triggered the event.

organization\_id: String

workspace\_id: String



class BetaWebhookDeploymentDeletedEventData { type: :"deployment.deleted", id, organization\_id, workspace\_id }

type: :"deployment.deleted"

id: String

ID of the deployment that triggered the event.

organization\_id: String

workspace\_id: String



class BetaWebhookDeploymentRunSucceededEventData { type: :"deployment\_run.succeeded", id, organization\_id, workspace\_id }

type: :"deployment\_run.succeeded"

id: String

ID of the deployment run that triggered the event.

organization\_id: String

workspace\_id: String



class BetaWebhookEnvironmentCreatedEventData { type: :"environment.created", id, organization\_id, workspace\_id }

type: :"environment.created"

id: String

ID of the environment that triggered the event.

organization\_id: String

workspace\_id: String



class BetaWebhookEnvironmentUpdatedEventData { type: :"environment.updated", id, organization\_id, workspace\_id }

type: :"environment.updated"

id: String

ID of the environment that triggered the event.

organization\_id: String

workspace\_id: String



class BetaWebhookEnvironmentArchivedEventData { type: :"environment.archived", id, organization\_id, workspace\_id }

type: :"environment.archived"

id: String

ID of the environment that triggered the event.

organization\_id: String

workspace\_id: String



class BetaWebhookEnvironmentDeletedEventData { type: :"environment.deleted", id, organization\_id, workspace\_id }

type: :"environment.deleted"

id: String

ID of the environment that triggered the event.

organization\_id: String

workspace\_id: String



class BetaWebhookMemoryStoreCreatedEventData { type: :"memory\_store.created", id, organization\_id, workspace\_id }

type: :"memory\_store.created"

id: String

ID of the memory store that triggered the event.

organization\_id: String

workspace\_id: String



class BetaWebhookMemoryStoreArchivedEventData { type: :"memory\_store.archived", id, organization\_id, workspace\_id }

type: :"memory\_store.archived"

id: String

ID of the memory store that triggered the event.

organization\_id: String

workspace\_id: String



class BetaWebhookMemoryStoreDeletedEventData { type: :"memory\_store.deleted", id, organization\_id, workspace\_id }

type: :"memory\_store.deleted"

id: String

ID of the memory store that triggered the event.

organization\_id: String

workspace\_id: String



class BetaWebhookSessionBudgetReachedEventData { type: :"session.budget\_reached", id, organization\_id, workspace\_id }

type: :"session.budget\_reached"

id: String

ID of the session that triggered the event.

organization\_id: String

workspace\_id: String



class BetaWebhookUserProfileEnforcementActionOpenedEventData { type: :"user\_profile.enforcement\_action\_opened", id, enforcement\_action\_id, organization\_id }

type: :"user\_profile.enforcement\_action\_opened"

id: String

ID of the user profile the enforcement action is on.

enforcement\_action\_id: String

ID (`enac_...`) of the enforcement action that was opened or resolved.

organization\_id: String



class BetaWebhookUserProfileEnforcementActionResolvedEventData { type: :"user\_profile.enforcement\_action\_resolved", id, enforcement\_action\_id, organization\_id }

type: :"user\_profile.enforcement\_action\_resolved"

id: String

ID of the user profile the enforcement action is on.

enforcement\_action\_id: String

ID (`enac_...`) of the enforcement action that was opened or resolved.

organization\_id: String



type BetaWebhookEventData = [BetaWebhookSessionCreatedEventData](https://platform.claude.com/docs/en/api/ruby/beta/webhooks?version=2023-06-01) | [BetaWebhookSessionPendingEventData](https://platform.claude.com/docs/en/api/ruby/beta/webhooks?version=2023-06-01) | [BetaWebhookSessionRunningEventData](https://platform.claude.com/docs/en/api/ruby/beta/webhooks?version=2023-06-01) | 43 more

One of the following:



class BetaWebhookSessionCreatedEventData { type: :"session.created", id, organization\_id, workspace\_id }

type: :"session.created"

id: String

ID of the session that triggered the event.

organization\_id: String

workspace\_id: String



class BetaWebhookSessionPendingEventData { type: :"session.pending", id, organization\_id, workspace\_id }

type: :"session.pending"

id: String

ID of the session that triggered the event.

organization\_id: String

workspace\_id: String



class BetaWebhookSessionRunningEventData { type: :"session.running", id, organization\_id, workspace\_id }

type: :"session.running"

id: String

ID of the session that triggered the event.

organization\_id: String

workspace\_id: String



class BetaWebhookSessionIdledEventData { type: :"session.idled", id, organization\_id, workspace\_id }

type: :"session.idled"

id: String

ID of the session that triggered the event.

organization\_id: String

workspace\_id: String



class BetaWebhookSessionRequiresActionEventData { type: :"session.requires\_action", id, organization\_id, workspace\_id }

type: :"session.requires\_action"

id: String

ID of the session that triggered the event.

organization\_id: String

workspace\_id: String



class BetaWebhookSessionArchivedEventData { type: :"session.archived", id, organization\_id, workspace\_id }

type: :"session.archived"

id: String

ID of the session that triggered the event.

organization\_id: String

workspace\_id: String



class BetaWebhookSessionDeletedEventData { type: :"session.deleted", id, organization\_id, workspace\_id }

type: :"session.deleted"

id: String

ID of the session that triggered the event.

organization\_id: String

workspace\_id: String



class BetaWebhookSessionStatusRescheduledEventData { type: :"session.status\_rescheduled", id, organization\_id, workspace\_id }

type: :"session.status\_rescheduled"

id: String

ID of the session that triggered the event.

organization\_id: String

workspace\_id: String



class BetaWebhookSessionStatusRunStartedEventData { type: :"session.status\_run\_started", id, organization\_id, workspace\_id }

type: :"session.status\_run\_started"

id: String

ID of the session that triggered the event.

organization\_id: String

workspace\_id: String



class BetaWebhookSessionStatusIdledEventData { type: :"session.status\_idled", id, organization\_id, workspace\_id }

type: :"session.status\_idled"

id: String

ID of the session that triggered the event.

organization\_id: String

workspace\_id: String



class BetaWebhookSessionStatusTerminatedEventData { type: :"session.status\_terminated", id, organization\_id, workspace\_id }

type: :"session.status\_terminated"

id: String

ID of the session that triggered the event.

organization\_id: String

workspace\_id: String



class BetaWebhookSessionThreadCreatedEventData { type: :"session.thread\_created", id, organization\_id, 2 more }

type: :"session.thread\_created"

id: String

ID of the session that triggered the event.

organization\_id: String

session\_thread\_id: String

ID of the session thread this event refers to.

workspace\_id: String



class BetaWebhookSessionThreadIdledEventData { type: :"session.thread\_idled", id, organization\_id, 2 more }

type: :"session.thread\_idled"

id: String

ID of the session that triggered the event.

organization\_id: String

session\_thread\_id: String

ID of the session thread this event refers to.

workspace\_id: String



class BetaWebhookSessionThreadTerminatedEventData { type: :"session.thread\_terminated", id, organization\_id, 2 more }

type: :"session.thread\_terminated"

id: String

ID of the session that triggered the event.

organization\_id: String

session\_thread\_id: String

ID of the session thread this event refers to.

workspace\_id: String



class BetaWebhookSessionOutcomeEvaluationEndedEventData { type: :"session.outcome\_evaluation\_ended", id, organization\_id, workspace\_id }

type: :"session.outcome\_evaluation\_ended"

id: String

ID of the session that triggered the event.

organization\_id: String

workspace\_id: String



class BetaWebhookVaultCreatedEventData { type: :"vault.created", id, organization\_id, workspace\_id }

type: :"vault.created"

id: String

ID of the vault that triggered the event.

organization\_id: String

workspace\_id: String



class BetaWebhookVaultArchivedEventData { type: :"vault.archived", id, organization\_id, workspace\_id }

type: :"vault.archived"

id: String

ID of the vault that triggered the event.

organization\_id: String

workspace\_id: String



class BetaWebhookVaultDeletedEventData { type: :"vault.deleted", id, organization\_id, workspace\_id }

type: :"vault.deleted"

id: String

ID of the vault that triggered the event.

organization\_id: String

workspace\_id: String



class BetaWebhookVaultCredentialCreatedEventData { type: :"vault\_credential.created", id, organization\_id, 2 more }

type: :"vault\_credential.created"

id: String

ID of the vault credential that triggered the event.

organization\_id: String

vault\_id: String

ID of the vault that owns this credential.

workspace\_id: String



class BetaWebhookVaultCredentialArchivedEventData { type: :"vault\_credential.archived", id, organization\_id, 2 more }

type: :"vault\_credential.archived"

id: String

ID of the vault credential that triggered the event.

organization\_id: String

vault\_id: String

ID of the vault that owns this credential.

workspace\_id: String



class BetaWebhookVaultCredentialDeletedEventData { type: :"vault\_credential.deleted", id, organization\_id, 2 more }

type: :"vault\_credential.deleted"

id: String

ID of the vault credential that triggered the event.

organization\_id: String

vault\_id: String

ID of the vault that owns this credential.

workspace\_id: String



class BetaWebhookVaultCredentialRefreshFailedEventData { type: :"vault\_credential.refresh\_failed", id, organization\_id, 2 more }

type: :"vault\_credential.refresh\_failed"

id: String

ID of the vault credential that triggered the event.

organization\_id: String

vault\_id: String

ID of the vault that owns this credential.

workspace\_id: String



class BetaWebhookSessionUpdatedEventData { type: :"session.updated", id, organization\_id, workspace\_id }

type: :"session.updated"

id: String

ID of the session that triggered the event.

organization\_id: String

workspace\_id: String



class BetaWebhookAgentCreatedEventData { type: :"agent.created", id, organization\_id, workspace\_id }

type: :"agent.created"

id: String

ID of the agent that triggered the event.

organization\_id: String

workspace\_id: String



class BetaWebhookAgentArchivedEventData { type: :"agent.archived", id, organization\_id, workspace\_id }

type: :"agent.archived"

id: String

ID of the agent that triggered the event.

organization\_id: String

workspace\_id: String



class BetaWebhookAgentDeletedEventData { type: :"agent.deleted", id, organization\_id, workspace\_id }

type: :"agent.deleted"

id: String

ID of the agent that triggered the event.

organization\_id: String

workspace\_id: String



class BetaWebhookDeploymentPausedEventData { type: :"deployment.paused", id, organization\_id, workspace\_id }

type: :"deployment.paused"

id: String

ID of the deployment that triggered the event.

organization\_id: String

workspace\_id: String



class BetaWebhookDeploymentRunFailedEventData { type: :"deployment\_run.failed", id, organization\_id, workspace\_id }

type: :"deployment\_run.failed"

id: String

ID of the deployment run that triggered the event.

organization\_id: String

workspace\_id: String



class BetaWebhookDeploymentCreatedEventData { type: :"deployment.created", id, organization\_id, workspace\_id }

type: :"deployment.created"

id: String

ID of the deployment that triggered the event.

organization\_id: String

workspace\_id: String



class BetaWebhookDeploymentUpdatedEventData { type: :"deployment.updated", id, organization\_id, workspace\_id }

type: :"deployment.updated"

id: String

ID of the deployment that triggered the event.

organization\_id: String

workspace\_id: String



class BetaWebhookDeploymentUnpausedEventData { type: :"deployment.unpaused", id, organization\_id, workspace\_id }

type: :"deployment.unpaused"

id: String

ID of the deployment that triggered the event.

organization\_id: String

workspace\_id: String



class BetaWebhookAgentUpdatedEventData { type: :"agent.updated", id, organization\_id, workspace\_id }

type: :"agent.updated"

id: String

ID of the agent that triggered the event.

organization\_id: String

workspace\_id: String



class BetaWebhookDeploymentArchivedEventData { type: :"deployment.archived", id, organization\_id, workspace\_id }

type: :"deployment.archived"

id: String

ID of the deployment that triggered the event.

organization\_id: String

workspace\_id: String



class BetaWebhookDeploymentRunStartedEventData { type: :"deployment\_run.started", id, organization\_id, workspace\_id }

type: :"deployment\_run.started"

id: String

ID of the deployment run that triggered the event.

organization\_id: String

workspace\_id: String



class BetaWebhookDeploymentDeletedEventData { type: :"deployment.deleted", id, organization\_id, workspace\_id }

type: :"deployment.deleted"

id: String

ID of the deployment that triggered the event.

organization\_id: String

workspace\_id: String



class BetaWebhookDeploymentRunSucceededEventData { type: :"deployment\_run.succeeded", id, organization\_id, workspace\_id }

type: :"deployment\_run.succeeded"

id: String

ID of the deployment run that triggered the event.

organization\_id: String

workspace\_id: String



class BetaWebhookEnvironmentCreatedEventData { type: :"environment.created", id, organization\_id, workspace\_id }

type: :"environment.created"

id: String

ID of the environment that triggered the event.

organization\_id: String

workspace\_id: String



class BetaWebhookEnvironmentUpdatedEventData { type: :"environment.updated", id, organization\_id, workspace\_id }

type: :"environment.updated"

id: String

ID of the environment that triggered the event.

organization\_id: String

workspace\_id: String



class BetaWebhookEnvironmentArchivedEventData { type: :"environment.archived", id, organization\_id, workspace\_id }

type: :"environment.archived"

id: String

ID of the environment that triggered the event.

organization\_id: String

workspace\_id: String



class BetaWebhookEnvironmentDeletedEventData { type: :"environment.deleted", id, organization\_id, workspace\_id }

type: :"environment.deleted"

id: String

ID of the environment that triggered the event.

organization\_id: String

workspace\_id: String



class BetaWebhookMemoryStoreCreatedEventData { type: :"memory\_store.created", id, organization\_id, workspace\_id }

type: :"memory\_store.created"

id: String

ID of the memory store that triggered the event.

organization\_id: String

workspace\_id: String



class BetaWebhookMemoryStoreArchivedEventData { type: :"memory\_store.archived", id, organization\_id, workspace\_id }

type: :"memory\_store.archived"

id: String

ID of the memory store that triggered the event.

organization\_id: String

workspace\_id: String



class BetaWebhookMemoryStoreDeletedEventData { type: :"memory\_store.deleted", id, organization\_id, workspace\_id }

type: :"memory\_store.deleted"

id: String

ID of the memory store that triggered the event.

organization\_id: String

workspace\_id: String



class BetaWebhookSessionBudgetReachedEventData { type: :"session.budget\_reached", id, organization\_id, workspace\_id }

type: :"session.budget\_reached"

id: String

ID of the session that triggered the event.

organization\_id: String

workspace\_id: String



class BetaWebhookUserProfileEnforcementActionOpenedEventData { type: :"user\_profile.enforcement\_action\_opened", id, enforcement\_action\_id, organization\_id }

type: :"user\_profile.enforcement\_action\_opened"

id: String

ID of the user profile the enforcement action is on.

enforcement\_action\_id: String

ID (`enac_...`) of the enforcement action that was opened or resolved.

organization\_id: String



class BetaWebhookUserProfileEnforcementActionResolvedEventData { type: :"user\_profile.enforcement\_action\_resolved", id, enforcement\_action\_id, organization\_id }

type: :"user\_profile.enforcement\_action\_resolved"

id: String

ID of the user profile the enforcement action is on.

enforcement\_action\_id: String

ID (`enac_...`) of the enforcement action that was opened or resolved.

organization\_id: String



class BetaWebhookMemoryStoreArchivedEventData { type: :"memory\_store.archived", id, organization\_id, workspace\_id }

type: :"memory\_store.archived"

id: String

ID of the memory store that triggered the event.

organization\_id: String

workspace\_id: String



class BetaWebhookMemoryStoreCreatedEventData { type: :"memory\_store.created", id, organization\_id, workspace\_id }

type: :"memory\_store.created"

id: String

ID of the memory store that triggered the event.

organization\_id: String

workspace\_id: String



class BetaWebhookMemoryStoreDeletedEventData { type: :"memory\_store.deleted", id, organization\_id, workspace\_id }

type: :"memory\_store.deleted"

id: String

ID of the memory store that triggered the event.

organization\_id: String

workspace\_id: String



class BetaWebhookSessionArchivedEventData { type: :"session.archived", id, organization\_id, workspace\_id }

type: :"session.archived"

id: String

ID of the session that triggered the event.

organization\_id: String

workspace\_id: String



class BetaWebhookSessionBudgetReachedEventData { type: :"session.budget\_reached", id, organization\_id, workspace\_id }

type: :"session.budget\_reached"

id: String

ID of the session that triggered the event.

organization\_id: String

workspace\_id: String



class BetaWebhookSessionCreatedEventData { type: :"session.created", id, organization\_id, workspace\_id }

type: :"session.created"

id: String

ID of the session that triggered the event.

organization\_id: String

workspace\_id: String



class BetaWebhookSessionDeletedEventData { type: :"session.deleted", id, organization\_id, workspace\_id }

type: :"session.deleted"

id: String

ID of the session that triggered the event.

organization\_id: String

workspace\_id: String



class BetaWebhookSessionIdledEventData { type: :"session.idled", id, organization\_id, workspace\_id }

type: :"session.idled"

id: String

ID of the session that triggered the event.

organization\_id: String

workspace\_id: String



class BetaWebhookSessionOutcomeEvaluationEndedEventData { type: :"session.outcome\_evaluation\_ended", id, organization\_id, workspace\_id }

type: :"session.outcome\_evaluation\_ended"

id: String

ID of the session that triggered the event.

organization\_id: String

workspace\_id: String



class BetaWebhookSessionPendingEventData { type: :"session.pending", id, organization\_id, workspace\_id }

type: :"session.pending"

id: String

ID of the session that triggered the event.

organization\_id: String

workspace\_id: String



class BetaWebhookSessionRequiresActionEventData { type: :"session.requires\_action", id, organization\_id, workspace\_id }

type: :"session.requires\_action"

id: String

ID of the session that triggered the event.

organization\_id: String

workspace\_id: String



class BetaWebhookSessionRunningEventData { type: :"session.running", id, organization\_id, workspace\_id }

type: :"session.running"

id: String

ID of the session that triggered the event.

organization\_id: String

workspace\_id: String



class BetaWebhookSessionStatusIdledEventData { type: :"session.status\_idled", id, organization\_id, workspace\_id }

type: :"session.status\_idled"

id: String

ID of the session that triggered the event.

organization\_id: String

workspace\_id: String



class BetaWebhookSessionStatusRescheduledEventData { type: :"session.status\_rescheduled", id, organization\_id, workspace\_id }

type: :"session.status\_rescheduled"

id: String

ID of the session that triggered the event.

organization\_id: String

workspace\_id: String



class BetaWebhookSessionStatusRunStartedEventData { type: :"session.status\_run\_started", id, organization\_id, workspace\_id }

type: :"session.status\_run\_started"

id: String

ID of the session that triggered the event.

organization\_id: String

workspace\_id: String



class BetaWebhookSessionStatusTerminatedEventData { type: :"session.status\_terminated", id, organization\_id, workspace\_id }

type: :"session.status\_terminated"

id: String

ID of the session that triggered the event.

organization\_id: String

workspace\_id: String



class BetaWebhookSessionThreadCreatedEventData { type: :"session.thread\_created", id, organization\_id, 2 more }

type: :"session.thread\_created"

id: String

ID of the session that triggered the event.

organization\_id: String

session\_thread\_id: String

ID of the session thread this event refers to.

workspace\_id: String



class BetaWebhookSessionThreadIdledEventData { type: :"session.thread\_idled", id, organization\_id, 2 more }

type: :"session.thread\_idled"

id: String

ID of the session that triggered the event.

organization\_id: String

session\_thread\_id: String

ID of the session thread this event refers to.

workspace\_id: String



class BetaWebhookSessionThreadTerminatedEventData { type: :"session.thread\_terminated", id, organization\_id, 2 more }

type: :"session.thread\_terminated"

id: String

ID of the session that triggered the event.

organization\_id: String

session\_thread\_id: String

ID of the session thread this event refers to.

workspace\_id: String



class BetaWebhookSessionUpdatedEventData { type: :"session.updated", id, organization\_id, workspace\_id }

type: :"session.updated"

id: String

ID of the session that triggered the event.

organization\_id: String

workspace\_id: String



class BetaWebhookUserProfileEnforcementActionOpenedEventData { type: :"user\_profile.enforcement\_action\_opened", id, enforcement\_action\_id, organization\_id }

type: :"user\_profile.enforcement\_action\_opened"

id: String

ID of the user profile the enforcement action is on.

enforcement\_action\_id: String

ID (`enac_...`) of the enforcement action that was opened or resolved.

organization\_id: String



class BetaWebhookUserProfileEnforcementActionResolvedEventData { type: :"user\_profile.enforcement\_action\_resolved", id, enforcement\_action\_id, organization\_id }

type: :"user\_profile.enforcement\_action\_resolved"

id: String

ID of the user profile the enforcement action is on.

enforcement\_action\_id: String

ID (`enac_...`) of the enforcement action that was opened or resolved.

organization\_id: String



class BetaWebhookVaultArchivedEventData { type: :"vault.archived", id, organization\_id, workspace\_id }

type: :"vault.archived"

id: String

ID of the vault that triggered the event.

organization\_id: String

workspace\_id: String



class BetaWebhookVaultCreatedEventData { type: :"vault.created", id, organization\_id, workspace\_id }

type: :"vault.created"

id: String

ID of the vault that triggered the event.

organization\_id: String

workspace\_id: String



class BetaWebhookVaultCredentialArchivedEventData { type: :"vault\_credential.archived", id, organization\_id, 2 more }

type: :"vault\_credential.archived"

id: String

ID of the vault credential that triggered the event.

organization\_id: String

vault\_id: String

ID of the vault that owns this credential.

workspace\_id: String



class BetaWebhookVaultCredentialCreatedEventData { type: :"vault\_credential.created", id, organization\_id, 2 more }

type: :"vault\_credential.created"

id: String

ID of the vault credential that triggered the event.

organization\_id: String

vault\_id: String

ID of the vault that owns this credential.

workspace\_id: String



class BetaWebhookVaultCredentialDeletedEventData { type: :"vault\_credential.deleted", id, organization\_id, 2 more }

type: :"vault\_credential.deleted"

id: String

ID of the vault credential that triggered the event.

organization\_id: String

vault\_id: String

ID of the vault that owns this credential.

workspace\_id: String



class BetaWebhookVaultCredentialRefreshFailedEventData { type: :"vault\_credential.refresh\_failed", id, organization\_id, 2 more }

type: :"vault\_credential.refresh\_failed"

id: String

ID of the vault credential that triggered the event.

organization\_id: String

vault\_id: String

ID of the vault that owns this credential.

workspace\_id: String



class BetaWebhookVaultDeletedEventData { type: :"vault.deleted", id, organization\_id, workspace\_id }

type: :"vault.deleted"

id: String

ID of the vault that triggered the event.

organization\_id: String

workspace\_id: String

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fruby%2Fbeta%2Fwebhooks+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
