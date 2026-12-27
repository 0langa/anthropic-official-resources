# Webhooks

API versionAPI version: 2023-06-01

LanguageLanguage: TypeScript



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/typescript/beta/webhooks).

##### Endpoints

##### [Unwrap](https://platform.claude.com/docs/en/api/typescript/beta/webhooks/unwrap?version=2023-06-01)

client.beta.webhooks.unwrap(body, options): [BetaWebhookEvent](https://platform.claude.com/docs/en/api/typescript/beta/webhooks?version=2023-06-01)

Function

Verifies the webhook signature from the `webhook-id`, `webhook-timestamp` and `webhook-signature`
headers using your webhook signing key, then parses the payload into an event. Fails if the
signature is missing or invalid.

##### [Parse Unverified](https://platform.claude.com/docs/en/api/typescript/beta/webhooks/parse_unverified?version=2023-06-01)

client.beta.webhooks.parseUnverified(body): [BetaWebhookEvent](https://platform.claude.com/docs/en/api/typescript/beta/webhooks?version=2023-06-01)

Function

Parses a webhook payload into an event without verifying its signature. Prefer `unwrap()` unless
you have already verified the signature yourself.

##### Models



interface BetaWebhookAgentArchivedEventData { type: "agent.archived"; id; organization\_id; workspace\_id }

type: "agent.archived"

id: string

ID of the agent that triggered the event.

organization\_id: string

workspace\_id: string



interface BetaWebhookAgentCreatedEventData { type: "agent.created"; id; organization\_id; workspace\_id }

type: "agent.created"

id: string

ID of the agent that triggered the event.

organization\_id: string

workspace\_id: string



interface BetaWebhookAgentDeletedEventData { type: "agent.deleted"; id; organization\_id; workspace\_id }

type: "agent.deleted"

id: string

ID of the agent that triggered the event.

organization\_id: string

workspace\_id: string



interface BetaWebhookAgentUpdatedEventData { type: "agent.updated"; id; organization\_id; workspace\_id }

type: "agent.updated"

id: string

ID of the agent that triggered the event.

organization\_id: string

workspace\_id: string



interface BetaWebhookDeploymentArchivedEventData { type: "deployment.archived"; id; organization\_id; workspace\_id }

type: "deployment.archived"

id: string

ID of the deployment that triggered the event.

organization\_id: string

workspace\_id: string



interface BetaWebhookDeploymentCreatedEventData { type: "deployment.created"; id; organization\_id; workspace\_id }

type: "deployment.created"

id: string

ID of the deployment that triggered the event.

organization\_id: string

workspace\_id: string



interface BetaWebhookDeploymentDeletedEventData { type: "deployment.deleted"; id; organization\_id; workspace\_id }

type: "deployment.deleted"

id: string

ID of the deployment that triggered the event.

organization\_id: string

workspace\_id: string



interface BetaWebhookDeploymentPausedEventData { type: "deployment.paused"; id; organization\_id; workspace\_id }

type: "deployment.paused"

id: string

ID of the deployment that triggered the event.

organization\_id: string

workspace\_id: string



interface BetaWebhookDeploymentRunFailedEventData { type: "deployment\_run.failed"; id; organization\_id; workspace\_id }

type: "deployment\_run.failed"

id: string

ID of the deployment run that triggered the event.

organization\_id: string

workspace\_id: string



interface BetaWebhookDeploymentRunStartedEventData { type: "deployment\_run.started"; id; organization\_id; workspace\_id }

type: "deployment\_run.started"

id: string

ID of the deployment run that triggered the event.

organization\_id: string

workspace\_id: string



interface BetaWebhookDeploymentRunSucceededEventData { type: "deployment\_run.succeeded"; id; organization\_id; workspace\_id }

type: "deployment\_run.succeeded"

id: string

ID of the deployment run that triggered the event.

organization\_id: string

workspace\_id: string



interface BetaWebhookDeploymentUnpausedEventData { type: "deployment.unpaused"; id; organization\_id; workspace\_id }

type: "deployment.unpaused"

id: string

ID of the deployment that triggered the event.

organization\_id: string

workspace\_id: string



interface BetaWebhookDeploymentUpdatedEventData { type: "deployment.updated"; id; organization\_id; workspace\_id }

type: "deployment.updated"

id: string

ID of the deployment that triggered the event.

organization\_id: string

workspace\_id: string



interface BetaWebhookEnvironmentArchivedEventData { type: "environment.archived"; id; organization\_id; workspace\_id }

type: "environment.archived"

id: string

ID of the environment that triggered the event.

organization\_id: string

workspace\_id: string



interface BetaWebhookEnvironmentCreatedEventData { type: "environment.created"; id; organization\_id; workspace\_id }

type: "environment.created"

id: string

ID of the environment that triggered the event.

organization\_id: string

workspace\_id: string



interface BetaWebhookEnvironmentDeletedEventData { type: "environment.deleted"; id; organization\_id; workspace\_id }

type: "environment.deleted"

id: string

ID of the environment that triggered the event.

organization\_id: string

workspace\_id: string



interface BetaWebhookEnvironmentUpdatedEventData { type: "environment.updated"; id; organization\_id; workspace\_id }

type: "environment.updated"

id: string

ID of the environment that triggered the event.

organization\_id: string

workspace\_id: string



interface BetaWebhookEvent { type: "event"; id; created\_at; data }

type: "event"

Object type. Always `event` for webhook payloads.

id: string

Unique event identifier for idempotency.



created\_at: string

RFC 3339 timestamp when the event occurred.

formatdate-time



data: [BetaWebhookEventData](https://platform.claude.com/docs/en/api/typescript/beta/webhooks?version=2023-06-01)

One of the following:



interface BetaWebhookSessionCreatedEventData { type: "session.created"; id; organization\_id; workspace\_id }

type: "session.created"

id: string

ID of the session that triggered the event.

organization\_id: string

workspace\_id: string



interface BetaWebhookSessionPendingEventData { type: "session.pending"; id; organization\_id; workspace\_id }

type: "session.pending"

id: string

ID of the session that triggered the event.

organization\_id: string

workspace\_id: string



interface BetaWebhookSessionRunningEventData { type: "session.running"; id; organization\_id; workspace\_id }

type: "session.running"

id: string

ID of the session that triggered the event.

organization\_id: string

workspace\_id: string



interface BetaWebhookSessionIdledEventData { type: "session.idled"; id; organization\_id; workspace\_id }

type: "session.idled"

id: string

ID of the session that triggered the event.

organization\_id: string

workspace\_id: string



interface BetaWebhookSessionRequiresActionEventData { type: "session.requires\_action"; id; organization\_id; workspace\_id }

type: "session.requires\_action"

id: string

ID of the session that triggered the event.

organization\_id: string

workspace\_id: string



interface BetaWebhookSessionArchivedEventData { type: "session.archived"; id; organization\_id; workspace\_id }

type: "session.archived"

id: string

ID of the session that triggered the event.

organization\_id: string

workspace\_id: string



interface BetaWebhookSessionDeletedEventData { type: "session.deleted"; id; organization\_id; workspace\_id }

type: "session.deleted"

id: string

ID of the session that triggered the event.

organization\_id: string

workspace\_id: string



interface BetaWebhookSessionStatusRescheduledEventData { type: "session.status\_rescheduled"; id; organization\_id; workspace\_id }

type: "session.status\_rescheduled"

id: string

ID of the session that triggered the event.

organization\_id: string

workspace\_id: string



interface BetaWebhookSessionStatusRunStartedEventData { type: "session.status\_run\_started"; id; organization\_id; workspace\_id }

type: "session.status\_run\_started"

id: string

ID of the session that triggered the event.

organization\_id: string

workspace\_id: string



interface BetaWebhookSessionStatusIdledEventData { type: "session.status\_idled"; id; organization\_id; workspace\_id }

type: "session.status\_idled"

id: string

ID of the session that triggered the event.

organization\_id: string

workspace\_id: string



interface BetaWebhookSessionStatusTerminatedEventData { type: "session.status\_terminated"; id; organization\_id; workspace\_id }

type: "session.status\_terminated"

id: string

ID of the session that triggered the event.

organization\_id: string

workspace\_id: string



interface BetaWebhookSessionThreadCreatedEventData { type: "session.thread\_created"; id; organization\_id; /\* 2 more \*/ }

type: "session.thread\_created"

id: string

ID of the session that triggered the event.

organization\_id: string

session\_thread\_id: string

ID of the session thread this event refers to.

workspace\_id: string



interface BetaWebhookSessionThreadIdledEventData { type: "session.thread\_idled"; id; organization\_id; /\* 2 more \*/ }

type: "session.thread\_idled"

id: string

ID of the session that triggered the event.

organization\_id: string

session\_thread\_id: string

ID of the session thread this event refers to.

workspace\_id: string



interface BetaWebhookSessionThreadTerminatedEventData { type: "session.thread\_terminated"; id; organization\_id; /\* 2 more \*/ }

type: "session.thread\_terminated"

id: string

ID of the session that triggered the event.

organization\_id: string

session\_thread\_id: string

ID of the session thread this event refers to.

workspace\_id: string



interface BetaWebhookSessionOutcomeEvaluationEndedEventData { type: "session.outcome\_evaluation\_ended"; id; organization\_id; workspace\_id }

type: "session.outcome\_evaluation\_ended"

id: string

ID of the session that triggered the event.

organization\_id: string

workspace\_id: string



interface BetaWebhookVaultCreatedEventData { type: "vault.created"; id; organization\_id; workspace\_id }

type: "vault.created"

id: string

ID of the vault that triggered the event.

organization\_id: string

workspace\_id: string



interface BetaWebhookVaultArchivedEventData { type: "vault.archived"; id; organization\_id; workspace\_id }

type: "vault.archived"

id: string

ID of the vault that triggered the event.

organization\_id: string

workspace\_id: string



interface BetaWebhookVaultDeletedEventData { type: "vault.deleted"; id; organization\_id; workspace\_id }

type: "vault.deleted"

id: string

ID of the vault that triggered the event.

organization\_id: string

workspace\_id: string



interface BetaWebhookVaultCredentialCreatedEventData { type: "vault\_credential.created"; id; organization\_id; /\* 2 more \*/ }

type: "vault\_credential.created"

id: string

ID of the vault credential that triggered the event.

organization\_id: string

vault\_id: string

ID of the vault that owns this credential.

workspace\_id: string



interface BetaWebhookVaultCredentialArchivedEventData { type: "vault\_credential.archived"; id; organization\_id; /\* 2 more \*/ }

type: "vault\_credential.archived"

id: string

ID of the vault credential that triggered the event.

organization\_id: string

vault\_id: string

ID of the vault that owns this credential.

workspace\_id: string



interface BetaWebhookVaultCredentialDeletedEventData { type: "vault\_credential.deleted"; id; organization\_id; /\* 2 more \*/ }

type: "vault\_credential.deleted"

id: string

ID of the vault credential that triggered the event.

organization\_id: string

vault\_id: string

ID of the vault that owns this credential.

workspace\_id: string



interface BetaWebhookVaultCredentialRefreshFailedEventData { type: "vault\_credential.refresh\_failed"; id; organization\_id; /\* 2 more \*/ }

type: "vault\_credential.refresh\_failed"

id: string

ID of the vault credential that triggered the event.

organization\_id: string

vault\_id: string

ID of the vault that owns this credential.

workspace\_id: string



interface BetaWebhookSessionUpdatedEventData { type: "session.updated"; id; organization\_id; workspace\_id }

type: "session.updated"

id: string

ID of the session that triggered the event.

organization\_id: string

workspace\_id: string



interface BetaWebhookAgentCreatedEventData { type: "agent.created"; id; organization\_id; workspace\_id }

type: "agent.created"

id: string

ID of the agent that triggered the event.

organization\_id: string

workspace\_id: string



interface BetaWebhookAgentArchivedEventData { type: "agent.archived"; id; organization\_id; workspace\_id }

type: "agent.archived"

id: string

ID of the agent that triggered the event.

organization\_id: string

workspace\_id: string



interface BetaWebhookAgentDeletedEventData { type: "agent.deleted"; id; organization\_id; workspace\_id }

type: "agent.deleted"

id: string

ID of the agent that triggered the event.

organization\_id: string

workspace\_id: string



interface BetaWebhookDeploymentPausedEventData { type: "deployment.paused"; id; organization\_id; workspace\_id }

type: "deployment.paused"

id: string

ID of the deployment that triggered the event.

organization\_id: string

workspace\_id: string



interface BetaWebhookDeploymentRunFailedEventData { type: "deployment\_run.failed"; id; organization\_id; workspace\_id }

type: "deployment\_run.failed"

id: string

ID of the deployment run that triggered the event.

organization\_id: string

workspace\_id: string



interface BetaWebhookDeploymentCreatedEventData { type: "deployment.created"; id; organization\_id; workspace\_id }

type: "deployment.created"

id: string

ID of the deployment that triggered the event.

organization\_id: string

workspace\_id: string



interface BetaWebhookDeploymentUpdatedEventData { type: "deployment.updated"; id; organization\_id; workspace\_id }

type: "deployment.updated"

id: string

ID of the deployment that triggered the event.

organization\_id: string

workspace\_id: string



interface BetaWebhookDeploymentUnpausedEventData { type: "deployment.unpaused"; id; organization\_id; workspace\_id }

type: "deployment.unpaused"

id: string

ID of the deployment that triggered the event.

organization\_id: string

workspace\_id: string



interface BetaWebhookAgentUpdatedEventData { type: "agent.updated"; id; organization\_id; workspace\_id }

type: "agent.updated"

id: string

ID of the agent that triggered the event.

organization\_id: string

workspace\_id: string



interface BetaWebhookDeploymentArchivedEventData { type: "deployment.archived"; id; organization\_id; workspace\_id }

type: "deployment.archived"

id: string

ID of the deployment that triggered the event.

organization\_id: string

workspace\_id: string



interface BetaWebhookDeploymentRunStartedEventData { type: "deployment\_run.started"; id; organization\_id; workspace\_id }

type: "deployment\_run.started"

id: string

ID of the deployment run that triggered the event.

organization\_id: string

workspace\_id: string



interface BetaWebhookDeploymentDeletedEventData { type: "deployment.deleted"; id; organization\_id; workspace\_id }

type: "deployment.deleted"

id: string

ID of the deployment that triggered the event.

organization\_id: string

workspace\_id: string



interface BetaWebhookDeploymentRunSucceededEventData { type: "deployment\_run.succeeded"; id; organization\_id; workspace\_id }

type: "deployment\_run.succeeded"

id: string

ID of the deployment run that triggered the event.

organization\_id: string

workspace\_id: string



interface BetaWebhookEnvironmentCreatedEventData { type: "environment.created"; id; organization\_id; workspace\_id }

type: "environment.created"

id: string

ID of the environment that triggered the event.

organization\_id: string

workspace\_id: string



interface BetaWebhookEnvironmentUpdatedEventData { type: "environment.updated"; id; organization\_id; workspace\_id }

type: "environment.updated"

id: string

ID of the environment that triggered the event.

organization\_id: string

workspace\_id: string



interface BetaWebhookEnvironmentArchivedEventData { type: "environment.archived"; id; organization\_id; workspace\_id }

type: "environment.archived"

id: string

ID of the environment that triggered the event.

organization\_id: string

workspace\_id: string



interface BetaWebhookEnvironmentDeletedEventData { type: "environment.deleted"; id; organization\_id; workspace\_id }

type: "environment.deleted"

id: string

ID of the environment that triggered the event.

organization\_id: string

workspace\_id: string



interface BetaWebhookMemoryStoreCreatedEventData { type: "memory\_store.created"; id; organization\_id; workspace\_id }

type: "memory\_store.created"

id: string

ID of the memory store that triggered the event.

organization\_id: string

workspace\_id: string



interface BetaWebhookMemoryStoreArchivedEventData { type: "memory\_store.archived"; id; organization\_id; workspace\_id }

type: "memory\_store.archived"

id: string

ID of the memory store that triggered the event.

organization\_id: string

workspace\_id: string



interface BetaWebhookMemoryStoreDeletedEventData { type: "memory\_store.deleted"; id; organization\_id; workspace\_id }

type: "memory\_store.deleted"

id: string

ID of the memory store that triggered the event.

organization\_id: string

workspace\_id: string



interface BetaWebhookSessionBudgetReachedEventData { type: "session.budget\_reached"; id; organization\_id; workspace\_id }

type: "session.budget\_reached"

id: string

ID of the session that triggered the event.

organization\_id: string

workspace\_id: string



interface BetaWebhookUserProfileEnforcementActionOpenedEventData { type: "user\_profile.enforcement\_action\_opened"; id; enforcement\_action\_id; organization\_id }

type: "user\_profile.enforcement\_action\_opened"

id: string

ID of the user profile the enforcement action is on.

enforcement\_action\_id: string

ID (`enac_...`) of the enforcement action that was opened or resolved.

organization\_id: string



interface BetaWebhookUserProfileEnforcementActionResolvedEventData { type: "user\_profile.enforcement\_action\_resolved"; id; enforcement\_action\_id; organization\_id }

type: "user\_profile.enforcement\_action\_resolved"

id: string

ID of the user profile the enforcement action is on.

enforcement\_action\_id: string

ID (`enac_...`) of the enforcement action that was opened or resolved.

organization\_id: string



type BetaWebhookEventData = [BetaWebhookSessionCreatedEventData](https://platform.claude.com/docs/en/api/typescript/beta/webhooks?version=2023-06-01) | [BetaWebhookSessionPendingEventData](https://platform.claude.com/docs/en/api/typescript/beta/webhooks?version=2023-06-01) | [BetaWebhookSessionRunningEventData](https://platform.claude.com/docs/en/api/typescript/beta/webhooks?version=2023-06-01) | 43 more

One of the following:



interface BetaWebhookSessionCreatedEventData { type: "session.created"; id; organization\_id; workspace\_id }

type: "session.created"

id: string

ID of the session that triggered the event.

organization\_id: string

workspace\_id: string



interface BetaWebhookSessionPendingEventData { type: "session.pending"; id; organization\_id; workspace\_id }

type: "session.pending"

id: string

ID of the session that triggered the event.

organization\_id: string

workspace\_id: string



interface BetaWebhookSessionRunningEventData { type: "session.running"; id; organization\_id; workspace\_id }

type: "session.running"

id: string

ID of the session that triggered the event.

organization\_id: string

workspace\_id: string



interface BetaWebhookSessionIdledEventData { type: "session.idled"; id; organization\_id; workspace\_id }

type: "session.idled"

id: string

ID of the session that triggered the event.

organization\_id: string

workspace\_id: string



interface BetaWebhookSessionRequiresActionEventData { type: "session.requires\_action"; id; organization\_id; workspace\_id }

type: "session.requires\_action"

id: string

ID of the session that triggered the event.

organization\_id: string

workspace\_id: string



interface BetaWebhookSessionArchivedEventData { type: "session.archived"; id; organization\_id; workspace\_id }

type: "session.archived"

id: string

ID of the session that triggered the event.

organization\_id: string

workspace\_id: string



interface BetaWebhookSessionDeletedEventData { type: "session.deleted"; id; organization\_id; workspace\_id }

type: "session.deleted"

id: string

ID of the session that triggered the event.

organization\_id: string

workspace\_id: string



interface BetaWebhookSessionStatusRescheduledEventData { type: "session.status\_rescheduled"; id; organization\_id; workspace\_id }

type: "session.status\_rescheduled"

id: string

ID of the session that triggered the event.

organization\_id: string

workspace\_id: string



interface BetaWebhookSessionStatusRunStartedEventData { type: "session.status\_run\_started"; id; organization\_id; workspace\_id }

type: "session.status\_run\_started"

id: string

ID of the session that triggered the event.

organization\_id: string

workspace\_id: string



interface BetaWebhookSessionStatusIdledEventData { type: "session.status\_idled"; id; organization\_id; workspace\_id }

type: "session.status\_idled"

id: string

ID of the session that triggered the event.

organization\_id: string

workspace\_id: string



interface BetaWebhookSessionStatusTerminatedEventData { type: "session.status\_terminated"; id; organization\_id; workspace\_id }

type: "session.status\_terminated"

id: string

ID of the session that triggered the event.

organization\_id: string

workspace\_id: string



interface BetaWebhookSessionThreadCreatedEventData { type: "session.thread\_created"; id; organization\_id; /\* 2 more \*/ }

type: "session.thread\_created"

id: string

ID of the session that triggered the event.

organization\_id: string

session\_thread\_id: string

ID of the session thread this event refers to.

workspace\_id: string



interface BetaWebhookSessionThreadIdledEventData { type: "session.thread\_idled"; id; organization\_id; /\* 2 more \*/ }

type: "session.thread\_idled"

id: string

ID of the session that triggered the event.

organization\_id: string

session\_thread\_id: string

ID of the session thread this event refers to.

workspace\_id: string



interface BetaWebhookSessionThreadTerminatedEventData { type: "session.thread\_terminated"; id; organization\_id; /\* 2 more \*/ }

type: "session.thread\_terminated"

id: string

ID of the session that triggered the event.

organization\_id: string

session\_thread\_id: string

ID of the session thread this event refers to.

workspace\_id: string



interface BetaWebhookSessionOutcomeEvaluationEndedEventData { type: "session.outcome\_evaluation\_ended"; id; organization\_id; workspace\_id }

type: "session.outcome\_evaluation\_ended"

id: string

ID of the session that triggered the event.

organization\_id: string

workspace\_id: string



interface BetaWebhookVaultCreatedEventData { type: "vault.created"; id; organization\_id; workspace\_id }

type: "vault.created"

id: string

ID of the vault that triggered the event.

organization\_id: string

workspace\_id: string



interface BetaWebhookVaultArchivedEventData { type: "vault.archived"; id; organization\_id; workspace\_id }

type: "vault.archived"

id: string

ID of the vault that triggered the event.

organization\_id: string

workspace\_id: string



interface BetaWebhookVaultDeletedEventData { type: "vault.deleted"; id; organization\_id; workspace\_id }

type: "vault.deleted"

id: string

ID of the vault that triggered the event.

organization\_id: string

workspace\_id: string



interface BetaWebhookVaultCredentialCreatedEventData { type: "vault\_credential.created"; id; organization\_id; /\* 2 more \*/ }

type: "vault\_credential.created"

id: string

ID of the vault credential that triggered the event.

organization\_id: string

vault\_id: string

ID of the vault that owns this credential.

workspace\_id: string



interface BetaWebhookVaultCredentialArchivedEventData { type: "vault\_credential.archived"; id; organization\_id; /\* 2 more \*/ }

type: "vault\_credential.archived"

id: string

ID of the vault credential that triggered the event.

organization\_id: string

vault\_id: string

ID of the vault that owns this credential.

workspace\_id: string



interface BetaWebhookVaultCredentialDeletedEventData { type: "vault\_credential.deleted"; id; organization\_id; /\* 2 more \*/ }

type: "vault\_credential.deleted"

id: string

ID of the vault credential that triggered the event.

organization\_id: string

vault\_id: string

ID of the vault that owns this credential.

workspace\_id: string



interface BetaWebhookVaultCredentialRefreshFailedEventData { type: "vault\_credential.refresh\_failed"; id; organization\_id; /\* 2 more \*/ }

type: "vault\_credential.refresh\_failed"

id: string

ID of the vault credential that triggered the event.

organization\_id: string

vault\_id: string

ID of the vault that owns this credential.

workspace\_id: string



interface BetaWebhookSessionUpdatedEventData { type: "session.updated"; id; organization\_id; workspace\_id }

type: "session.updated"

id: string

ID of the session that triggered the event.

organization\_id: string

workspace\_id: string



interface BetaWebhookAgentCreatedEventData { type: "agent.created"; id; organization\_id; workspace\_id }

type: "agent.created"

id: string

ID of the agent that triggered the event.

organization\_id: string

workspace\_id: string



interface BetaWebhookAgentArchivedEventData { type: "agent.archived"; id; organization\_id; workspace\_id }

type: "agent.archived"

id: string

ID of the agent that triggered the event.

organization\_id: string

workspace\_id: string



interface BetaWebhookAgentDeletedEventData { type: "agent.deleted"; id; organization\_id; workspace\_id }

type: "agent.deleted"

id: string

ID of the agent that triggered the event.

organization\_id: string

workspace\_id: string



interface BetaWebhookDeploymentPausedEventData { type: "deployment.paused"; id; organization\_id; workspace\_id }

type: "deployment.paused"

id: string

ID of the deployment that triggered the event.

organization\_id: string

workspace\_id: string



interface BetaWebhookDeploymentRunFailedEventData { type: "deployment\_run.failed"; id; organization\_id; workspace\_id }

type: "deployment\_run.failed"

id: string

ID of the deployment run that triggered the event.

organization\_id: string

workspace\_id: string



interface BetaWebhookDeploymentCreatedEventData { type: "deployment.created"; id; organization\_id; workspace\_id }

type: "deployment.created"

id: string

ID of the deployment that triggered the event.

organization\_id: string

workspace\_id: string



interface BetaWebhookDeploymentUpdatedEventData { type: "deployment.updated"; id; organization\_id; workspace\_id }

type: "deployment.updated"

id: string

ID of the deployment that triggered the event.

organization\_id: string

workspace\_id: string



interface BetaWebhookDeploymentUnpausedEventData { type: "deployment.unpaused"; id; organization\_id; workspace\_id }

type: "deployment.unpaused"

id: string

ID of the deployment that triggered the event.

organization\_id: string

workspace\_id: string



interface BetaWebhookAgentUpdatedEventData { type: "agent.updated"; id; organization\_id; workspace\_id }

type: "agent.updated"

id: string

ID of the agent that triggered the event.

organization\_id: string

workspace\_id: string



interface BetaWebhookDeploymentArchivedEventData { type: "deployment.archived"; id; organization\_id; workspace\_id }

type: "deployment.archived"

id: string

ID of the deployment that triggered the event.

organization\_id: string

workspace\_id: string



interface BetaWebhookDeploymentRunStartedEventData { type: "deployment\_run.started"; id; organization\_id; workspace\_id }

type: "deployment\_run.started"

id: string

ID of the deployment run that triggered the event.

organization\_id: string

workspace\_id: string



interface BetaWebhookDeploymentDeletedEventData { type: "deployment.deleted"; id; organization\_id; workspace\_id }

type: "deployment.deleted"

id: string

ID of the deployment that triggered the event.

organization\_id: string

workspace\_id: string



interface BetaWebhookDeploymentRunSucceededEventData { type: "deployment\_run.succeeded"; id; organization\_id; workspace\_id }

type: "deployment\_run.succeeded"

id: string

ID of the deployment run that triggered the event.

organization\_id: string

workspace\_id: string



interface BetaWebhookEnvironmentCreatedEventData { type: "environment.created"; id; organization\_id; workspace\_id }

type: "environment.created"

id: string

ID of the environment that triggered the event.

organization\_id: string

workspace\_id: string



interface BetaWebhookEnvironmentUpdatedEventData { type: "environment.updated"; id; organization\_id; workspace\_id }

type: "environment.updated"

id: string

ID of the environment that triggered the event.

organization\_id: string

workspace\_id: string



interface BetaWebhookEnvironmentArchivedEventData { type: "environment.archived"; id; organization\_id; workspace\_id }

type: "environment.archived"

id: string

ID of the environment that triggered the event.

organization\_id: string

workspace\_id: string



interface BetaWebhookEnvironmentDeletedEventData { type: "environment.deleted"; id; organization\_id; workspace\_id }

type: "environment.deleted"

id: string

ID of the environment that triggered the event.

organization\_id: string

workspace\_id: string



interface BetaWebhookMemoryStoreCreatedEventData { type: "memory\_store.created"; id; organization\_id; workspace\_id }

type: "memory\_store.created"

id: string

ID of the memory store that triggered the event.

organization\_id: string

workspace\_id: string



interface BetaWebhookMemoryStoreArchivedEventData { type: "memory\_store.archived"; id; organization\_id; workspace\_id }

type: "memory\_store.archived"

id: string

ID of the memory store that triggered the event.

organization\_id: string

workspace\_id: string



interface BetaWebhookMemoryStoreDeletedEventData { type: "memory\_store.deleted"; id; organization\_id; workspace\_id }

type: "memory\_store.deleted"

id: string

ID of the memory store that triggered the event.

organization\_id: string

workspace\_id: string



interface BetaWebhookSessionBudgetReachedEventData { type: "session.budget\_reached"; id; organization\_id; workspace\_id }

type: "session.budget\_reached"

id: string

ID of the session that triggered the event.

organization\_id: string

workspace\_id: string



interface BetaWebhookUserProfileEnforcementActionOpenedEventData { type: "user\_profile.enforcement\_action\_opened"; id; enforcement\_action\_id; organization\_id }

type: "user\_profile.enforcement\_action\_opened"

id: string

ID of the user profile the enforcement action is on.

enforcement\_action\_id: string

ID (`enac_...`) of the enforcement action that was opened or resolved.

organization\_id: string



interface BetaWebhookUserProfileEnforcementActionResolvedEventData { type: "user\_profile.enforcement\_action\_resolved"; id; enforcement\_action\_id; organization\_id }

type: "user\_profile.enforcement\_action\_resolved"

id: string

ID of the user profile the enforcement action is on.

enforcement\_action\_id: string

ID (`enac_...`) of the enforcement action that was opened or resolved.

organization\_id: string



interface BetaWebhookMemoryStoreArchivedEventData { type: "memory\_store.archived"; id; organization\_id; workspace\_id }

type: "memory\_store.archived"

id: string

ID of the memory store that triggered the event.

organization\_id: string

workspace\_id: string



interface BetaWebhookMemoryStoreCreatedEventData { type: "memory\_store.created"; id; organization\_id; workspace\_id }

type: "memory\_store.created"

id: string

ID of the memory store that triggered the event.

organization\_id: string

workspace\_id: string



interface BetaWebhookMemoryStoreDeletedEventData { type: "memory\_store.deleted"; id; organization\_id; workspace\_id }

type: "memory\_store.deleted"

id: string

ID of the memory store that triggered the event.

organization\_id: string

workspace\_id: string



interface BetaWebhookSessionArchivedEventData { type: "session.archived"; id; organization\_id; workspace\_id }

type: "session.archived"

id: string

ID of the session that triggered the event.

organization\_id: string

workspace\_id: string



interface BetaWebhookSessionBudgetReachedEventData { type: "session.budget\_reached"; id; organization\_id; workspace\_id }

type: "session.budget\_reached"

id: string

ID of the session that triggered the event.

organization\_id: string

workspace\_id: string



interface BetaWebhookSessionCreatedEventData { type: "session.created"; id; organization\_id; workspace\_id }

type: "session.created"

id: string

ID of the session that triggered the event.

organization\_id: string

workspace\_id: string



interface BetaWebhookSessionDeletedEventData { type: "session.deleted"; id; organization\_id; workspace\_id }

type: "session.deleted"

id: string

ID of the session that triggered the event.

organization\_id: string

workspace\_id: string



interface BetaWebhookSessionIdledEventData { type: "session.idled"; id; organization\_id; workspace\_id }

type: "session.idled"

id: string

ID of the session that triggered the event.

organization\_id: string

workspace\_id: string



interface BetaWebhookSessionOutcomeEvaluationEndedEventData { type: "session.outcome\_evaluation\_ended"; id; organization\_id; workspace\_id }

type: "session.outcome\_evaluation\_ended"

id: string

ID of the session that triggered the event.

organization\_id: string

workspace\_id: string



interface BetaWebhookSessionPendingEventData { type: "session.pending"; id; organization\_id; workspace\_id }

type: "session.pending"

id: string

ID of the session that triggered the event.

organization\_id: string

workspace\_id: string



interface BetaWebhookSessionRequiresActionEventData { type: "session.requires\_action"; id; organization\_id; workspace\_id }

type: "session.requires\_action"

id: string

ID of the session that triggered the event.

organization\_id: string

workspace\_id: string



interface BetaWebhookSessionRunningEventData { type: "session.running"; id; organization\_id; workspace\_id }

type: "session.running"

id: string

ID of the session that triggered the event.

organization\_id: string

workspace\_id: string



interface BetaWebhookSessionStatusIdledEventData { type: "session.status\_idled"; id; organization\_id; workspace\_id }

type: "session.status\_idled"

id: string

ID of the session that triggered the event.

organization\_id: string

workspace\_id: string



interface BetaWebhookSessionStatusRescheduledEventData { type: "session.status\_rescheduled"; id; organization\_id; workspace\_id }

type: "session.status\_rescheduled"

id: string

ID of the session that triggered the event.

organization\_id: string

workspace\_id: string



interface BetaWebhookSessionStatusRunStartedEventData { type: "session.status\_run\_started"; id; organization\_id; workspace\_id }

type: "session.status\_run\_started"

id: string

ID of the session that triggered the event.

organization\_id: string

workspace\_id: string



interface BetaWebhookSessionStatusTerminatedEventData { type: "session.status\_terminated"; id; organization\_id; workspace\_id }

type: "session.status\_terminated"

id: string

ID of the session that triggered the event.

organization\_id: string

workspace\_id: string



interface BetaWebhookSessionThreadCreatedEventData { type: "session.thread\_created"; id; organization\_id; /\* 2 more \*/ }

type: "session.thread\_created"

id: string

ID of the session that triggered the event.

organization\_id: string

session\_thread\_id: string

ID of the session thread this event refers to.

workspace\_id: string



interface BetaWebhookSessionThreadIdledEventData { type: "session.thread\_idled"; id; organization\_id; /\* 2 more \*/ }

type: "session.thread\_idled"

id: string

ID of the session that triggered the event.

organization\_id: string

session\_thread\_id: string

ID of the session thread this event refers to.

workspace\_id: string



interface BetaWebhookSessionThreadTerminatedEventData { type: "session.thread\_terminated"; id; organization\_id; /\* 2 more \*/ }

type: "session.thread\_terminated"

id: string

ID of the session that triggered the event.

organization\_id: string

session\_thread\_id: string

ID of the session thread this event refers to.

workspace\_id: string



interface BetaWebhookSessionUpdatedEventData { type: "session.updated"; id; organization\_id; workspace\_id }

type: "session.updated"

id: string

ID of the session that triggered the event.

organization\_id: string

workspace\_id: string



interface BetaWebhookUserProfileEnforcementActionOpenedEventData { type: "user\_profile.enforcement\_action\_opened"; id; enforcement\_action\_id; organization\_id }

type: "user\_profile.enforcement\_action\_opened"

id: string

ID of the user profile the enforcement action is on.

enforcement\_action\_id: string

ID (`enac_...`) of the enforcement action that was opened or resolved.

organization\_id: string



interface BetaWebhookUserProfileEnforcementActionResolvedEventData { type: "user\_profile.enforcement\_action\_resolved"; id; enforcement\_action\_id; organization\_id }

type: "user\_profile.enforcement\_action\_resolved"

id: string

ID of the user profile the enforcement action is on.

enforcement\_action\_id: string

ID (`enac_...`) of the enforcement action that was opened or resolved.

organization\_id: string



interface BetaWebhookVaultArchivedEventData { type: "vault.archived"; id; organization\_id; workspace\_id }

type: "vault.archived"

id: string

ID of the vault that triggered the event.

organization\_id: string

workspace\_id: string



interface BetaWebhookVaultCreatedEventData { type: "vault.created"; id; organization\_id; workspace\_id }

type: "vault.created"

id: string

ID of the vault that triggered the event.

organization\_id: string

workspace\_id: string



interface BetaWebhookVaultCredentialArchivedEventData { type: "vault\_credential.archived"; id; organization\_id; /\* 2 more \*/ }

type: "vault\_credential.archived"

id: string

ID of the vault credential that triggered the event.

organization\_id: string

vault\_id: string

ID of the vault that owns this credential.

workspace\_id: string



interface BetaWebhookVaultCredentialCreatedEventData { type: "vault\_credential.created"; id; organization\_id; /\* 2 more \*/ }

type: "vault\_credential.created"

id: string

ID of the vault credential that triggered the event.

organization\_id: string

vault\_id: string

ID of the vault that owns this credential.

workspace\_id: string



interface BetaWebhookVaultCredentialDeletedEventData { type: "vault\_credential.deleted"; id; organization\_id; /\* 2 more \*/ }

type: "vault\_credential.deleted"

id: string

ID of the vault credential that triggered the event.

organization\_id: string

vault\_id: string

ID of the vault that owns this credential.

workspace\_id: string



interface BetaWebhookVaultCredentialRefreshFailedEventData { type: "vault\_credential.refresh\_failed"; id; organization\_id; /\* 2 more \*/ }

type: "vault\_credential.refresh\_failed"

id: string

ID of the vault credential that triggered the event.

organization\_id: string

vault\_id: string

ID of the vault that owns this credential.

workspace\_id: string



interface BetaWebhookVaultDeletedEventData { type: "vault.deleted"; id; organization\_id; workspace\_id }

type: "vault.deleted"

id: string

ID of the vault that triggered the event.

organization\_id: string

workspace\_id: string

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Ftypescript%2Fbeta%2Fwebhooks+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
