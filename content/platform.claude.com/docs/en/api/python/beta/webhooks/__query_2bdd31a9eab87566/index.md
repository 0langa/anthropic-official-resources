# Webhooks

API versionAPI version: 2023-06-01

LanguageLanguage: Python



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/python/beta/webhooks).

##### Endpoints

##### [Unwrap](https://platform.claude.com/docs/en/api/python/beta/webhooks/unwrap?version=2023-06-01)

beta.webhooks.unwrap(payload, headers, key) -> [BetaWebhookEvent](https://platform.claude.com/docs/en/api/python/beta/webhooks?version=2023-06-01)

Function

Verifies the webhook signature from the `webhook-id`, `webhook-timestamp` and `webhook-signature`
headers using your webhook signing key, then parses the payload into an event. Fails if the
signature is missing or invalid.

##### [Parse Unverified](https://platform.claude.com/docs/en/api/python/beta/webhooks/parse_unverified?version=2023-06-01)

beta.webhooks.parse\_unverified(payload) -> [BetaWebhookEvent](https://platform.claude.com/docs/en/api/python/beta/webhooks?version=2023-06-01)

Function

Parses a webhook payload into an event without verifying its signature. Prefer `unwrap()` unless
you have already verified the signature yourself.

##### Models



class BetaWebhookAgentArchivedEventData: type: "agent.archived"; id; organization\_id; workspace\_id

type: Literal["agent.archived"]

id: str

ID of the agent that triggered the event.

organization\_id: str

workspace\_id: str



class BetaWebhookAgentCreatedEventData: type: "agent.created"; id; organization\_id; workspace\_id

type: Literal["agent.created"]

id: str

ID of the agent that triggered the event.

organization\_id: str

workspace\_id: str



class BetaWebhookAgentDeletedEventData: type: "agent.deleted"; id; organization\_id; workspace\_id

type: Literal["agent.deleted"]

id: str

ID of the agent that triggered the event.

organization\_id: str

workspace\_id: str



class BetaWebhookAgentUpdatedEventData: type: "agent.updated"; id; organization\_id; workspace\_id

type: Literal["agent.updated"]

id: str

ID of the agent that triggered the event.

organization\_id: str

workspace\_id: str



class BetaWebhookDeploymentArchivedEventData: type: "deployment.archived"; id; organization\_id; workspace\_id

type: Literal["deployment.archived"]

id: str

ID of the deployment that triggered the event.

organization\_id: str

workspace\_id: str



class BetaWebhookDeploymentCreatedEventData: type: "deployment.created"; id; organization\_id; workspace\_id

type: Literal["deployment.created"]

id: str

ID of the deployment that triggered the event.

organization\_id: str

workspace\_id: str



class BetaWebhookDeploymentDeletedEventData: type: "deployment.deleted"; id; organization\_id; workspace\_id

type: Literal["deployment.deleted"]

id: str

ID of the deployment that triggered the event.

organization\_id: str

workspace\_id: str



class BetaWebhookDeploymentPausedEventData: type: "deployment.paused"; id; organization\_id; workspace\_id

type: Literal["deployment.paused"]

id: str

ID of the deployment that triggered the event.

organization\_id: str

workspace\_id: str



class BetaWebhookDeploymentRunFailedEventData: type: "deployment\_run.failed"; id; organization\_id; workspace\_id

type: Literal["deployment\_run.failed"]

id: str

ID of the deployment run that triggered the event.

organization\_id: str

workspace\_id: str



class BetaWebhookDeploymentRunStartedEventData: type: "deployment\_run.started"; id; organization\_id; workspace\_id

type: Literal["deployment\_run.started"]

id: str

ID of the deployment run that triggered the event.

organization\_id: str

workspace\_id: str



class BetaWebhookDeploymentRunSucceededEventData: type: "deployment\_run.succeeded"; id; organization\_id; workspace\_id

type: Literal["deployment\_run.succeeded"]

id: str

ID of the deployment run that triggered the event.

organization\_id: str

workspace\_id: str



class BetaWebhookDeploymentUnpausedEventData: type: "deployment.unpaused"; id; organization\_id; workspace\_id

type: Literal["deployment.unpaused"]

id: str

ID of the deployment that triggered the event.

organization\_id: str

workspace\_id: str



class BetaWebhookDeploymentUpdatedEventData: type: "deployment.updated"; id; organization\_id; workspace\_id

type: Literal["deployment.updated"]

id: str

ID of the deployment that triggered the event.

organization\_id: str

workspace\_id: str



class BetaWebhookEnvironmentArchivedEventData: type: "environment.archived"; id; organization\_id; workspace\_id

type: Literal["environment.archived"]

id: str

ID of the environment that triggered the event.

organization\_id: str

workspace\_id: str



class BetaWebhookEnvironmentCreatedEventData: type: "environment.created"; id; organization\_id; workspace\_id

type: Literal["environment.created"]

id: str

ID of the environment that triggered the event.

organization\_id: str

workspace\_id: str



class BetaWebhookEnvironmentDeletedEventData: type: "environment.deleted"; id; organization\_id; workspace\_id

type: Literal["environment.deleted"]

id: str

ID of the environment that triggered the event.

organization\_id: str

workspace\_id: str



class BetaWebhookEnvironmentUpdatedEventData: type: "environment.updated"; id; organization\_id; workspace\_id

type: Literal["environment.updated"]

id: str

ID of the environment that triggered the event.

organization\_id: str

workspace\_id: str



class BetaWebhookEvent: type: "event"; id; created\_at; data

type: Literal["event"]

Object type. Always `event` for webhook payloads.

id: str

Unique event identifier for idempotency.



created\_at: datetime

RFC 3339 timestamp when the event occurred.

formatdate-time



data: [BetaWebhookEventData](https://platform.claude.com/docs/en/api/python/beta/webhooks?version=2023-06-01)

One of the following:



class BetaWebhookSessionCreatedEventData: type: "session.created"; id; organization\_id; workspace\_id

type: Literal["session.created"]

id: str

ID of the session that triggered the event.

organization\_id: str

workspace\_id: str



class BetaWebhookSessionPendingEventData: type: "session.pending"; id; organization\_id; workspace\_id

type: Literal["session.pending"]

id: str

ID of the session that triggered the event.

organization\_id: str

workspace\_id: str



class BetaWebhookSessionRunningEventData: type: "session.running"; id; organization\_id; workspace\_id

type: Literal["session.running"]

id: str

ID of the session that triggered the event.

organization\_id: str

workspace\_id: str



class BetaWebhookSessionIdledEventData: type: "session.idled"; id; organization\_id; workspace\_id

type: Literal["session.idled"]

id: str

ID of the session that triggered the event.

organization\_id: str

workspace\_id: str



class BetaWebhookSessionRequiresActionEventData: type: "session.requires\_action"; id; organization\_id; workspace\_id

type: Literal["session.requires\_action"]

id: str

ID of the session that triggered the event.

organization\_id: str

workspace\_id: str



class BetaWebhookSessionArchivedEventData: type: "session.archived"; id; organization\_id; workspace\_id

type: Literal["session.archived"]

id: str

ID of the session that triggered the event.

organization\_id: str

workspace\_id: str



class BetaWebhookSessionDeletedEventData: type: "session.deleted"; id; organization\_id; workspace\_id

type: Literal["session.deleted"]

id: str

ID of the session that triggered the event.

organization\_id: str

workspace\_id: str



class BetaWebhookSessionStatusRescheduledEventData: type: "session.status\_rescheduled"; id; organization\_id; workspace\_id

type: Literal["session.status\_rescheduled"]

id: str

ID of the session that triggered the event.

organization\_id: str

workspace\_id: str



class BetaWebhookSessionStatusRunStartedEventData: type: "session.status\_run\_started"; id; organization\_id; workspace\_id

type: Literal["session.status\_run\_started"]

id: str

ID of the session that triggered the event.

organization\_id: str

workspace\_id: str



class BetaWebhookSessionStatusIdledEventData: type: "session.status\_idled"; id; organization\_id; workspace\_id

type: Literal["session.status\_idled"]

id: str

ID of the session that triggered the event.

organization\_id: str

workspace\_id: str



class BetaWebhookSessionStatusTerminatedEventData: type: "session.status\_terminated"; id; organization\_id; workspace\_id

type: Literal["session.status\_terminated"]

id: str

ID of the session that triggered the event.

organization\_id: str

workspace\_id: str



class BetaWebhookSessionThreadCreatedEventData: type: "session.thread\_created"; id; organization\_id; ... # 2 more

type: Literal["session.thread\_created"]

id: str

ID of the session that triggered the event.

organization\_id: str

session\_thread\_id: str

ID of the session thread this event refers to.

workspace\_id: str



class BetaWebhookSessionThreadIdledEventData: type: "session.thread\_idled"; id; organization\_id; ... # 2 more

type: Literal["session.thread\_idled"]

id: str

ID of the session that triggered the event.

organization\_id: str

session\_thread\_id: str

ID of the session thread this event refers to.

workspace\_id: str



class BetaWebhookSessionThreadTerminatedEventData: type: "session.thread\_terminated"; id; organization\_id; ... # 2 more

type: Literal["session.thread\_terminated"]

id: str

ID of the session that triggered the event.

organization\_id: str

session\_thread\_id: str

ID of the session thread this event refers to.

workspace\_id: str



class BetaWebhookSessionOutcomeEvaluationEndedEventData: type: "session.outcome\_evaluation\_ended"; id; organization\_id; workspace\_id

type: Literal["session.outcome\_evaluation\_ended"]

id: str

ID of the session that triggered the event.

organization\_id: str

workspace\_id: str



class BetaWebhookVaultCreatedEventData: type: "vault.created"; id; organization\_id; workspace\_id

type: Literal["vault.created"]

id: str

ID of the vault that triggered the event.

organization\_id: str

workspace\_id: str



class BetaWebhookVaultArchivedEventData: type: "vault.archived"; id; organization\_id; workspace\_id

type: Literal["vault.archived"]

id: str

ID of the vault that triggered the event.

organization\_id: str

workspace\_id: str



class BetaWebhookVaultDeletedEventData: type: "vault.deleted"; id; organization\_id; workspace\_id

type: Literal["vault.deleted"]

id: str

ID of the vault that triggered the event.

organization\_id: str

workspace\_id: str



class BetaWebhookVaultCredentialCreatedEventData: type: "vault\_credential.created"; id; organization\_id; ... # 2 more

type: Literal["vault\_credential.created"]

id: str

ID of the vault credential that triggered the event.

organization\_id: str

vault\_id: str

ID of the vault that owns this credential.

workspace\_id: str



class BetaWebhookVaultCredentialArchivedEventData: type: "vault\_credential.archived"; id; organization\_id; ... # 2 more

type: Literal["vault\_credential.archived"]

id: str

ID of the vault credential that triggered the event.

organization\_id: str

vault\_id: str

ID of the vault that owns this credential.

workspace\_id: str



class BetaWebhookVaultCredentialDeletedEventData: type: "vault\_credential.deleted"; id; organization\_id; ... # 2 more

type: Literal["vault\_credential.deleted"]

id: str

ID of the vault credential that triggered the event.

organization\_id: str

vault\_id: str

ID of the vault that owns this credential.

workspace\_id: str



class BetaWebhookVaultCredentialRefreshFailedEventData: type: "vault\_credential.refresh\_failed"; id; organization\_id; ... # 2 more

type: Literal["vault\_credential.refresh\_failed"]

id: str

ID of the vault credential that triggered the event.

organization\_id: str

vault\_id: str

ID of the vault that owns this credential.

workspace\_id: str



class BetaWebhookSessionUpdatedEventData: type: "session.updated"; id; organization\_id; workspace\_id

type: Literal["session.updated"]

id: str

ID of the session that triggered the event.

organization\_id: str

workspace\_id: str



class BetaWebhookAgentCreatedEventData: type: "agent.created"; id; organization\_id; workspace\_id

type: Literal["agent.created"]

id: str

ID of the agent that triggered the event.

organization\_id: str

workspace\_id: str



class BetaWebhookAgentArchivedEventData: type: "agent.archived"; id; organization\_id; workspace\_id

type: Literal["agent.archived"]

id: str

ID of the agent that triggered the event.

organization\_id: str

workspace\_id: str



class BetaWebhookAgentDeletedEventData: type: "agent.deleted"; id; organization\_id; workspace\_id

type: Literal["agent.deleted"]

id: str

ID of the agent that triggered the event.

organization\_id: str

workspace\_id: str



class BetaWebhookDeploymentPausedEventData: type: "deployment.paused"; id; organization\_id; workspace\_id

type: Literal["deployment.paused"]

id: str

ID of the deployment that triggered the event.

organization\_id: str

workspace\_id: str



class BetaWebhookDeploymentRunFailedEventData: type: "deployment\_run.failed"; id; organization\_id; workspace\_id

type: Literal["deployment\_run.failed"]

id: str

ID of the deployment run that triggered the event.

organization\_id: str

workspace\_id: str



class BetaWebhookDeploymentCreatedEventData: type: "deployment.created"; id; organization\_id; workspace\_id

type: Literal["deployment.created"]

id: str

ID of the deployment that triggered the event.

organization\_id: str

workspace\_id: str



class BetaWebhookDeploymentUpdatedEventData: type: "deployment.updated"; id; organization\_id; workspace\_id

type: Literal["deployment.updated"]

id: str

ID of the deployment that triggered the event.

organization\_id: str

workspace\_id: str



class BetaWebhookDeploymentUnpausedEventData: type: "deployment.unpaused"; id; organization\_id; workspace\_id

type: Literal["deployment.unpaused"]

id: str

ID of the deployment that triggered the event.

organization\_id: str

workspace\_id: str



class BetaWebhookAgentUpdatedEventData: type: "agent.updated"; id; organization\_id; workspace\_id

type: Literal["agent.updated"]

id: str

ID of the agent that triggered the event.

organization\_id: str

workspace\_id: str



class BetaWebhookDeploymentArchivedEventData: type: "deployment.archived"; id; organization\_id; workspace\_id

type: Literal["deployment.archived"]

id: str

ID of the deployment that triggered the event.

organization\_id: str

workspace\_id: str



class BetaWebhookDeploymentRunStartedEventData: type: "deployment\_run.started"; id; organization\_id; workspace\_id

type: Literal["deployment\_run.started"]

id: str

ID of the deployment run that triggered the event.

organization\_id: str

workspace\_id: str



class BetaWebhookDeploymentDeletedEventData: type: "deployment.deleted"; id; organization\_id; workspace\_id

type: Literal["deployment.deleted"]

id: str

ID of the deployment that triggered the event.

organization\_id: str

workspace\_id: str



class BetaWebhookDeploymentRunSucceededEventData: type: "deployment\_run.succeeded"; id; organization\_id; workspace\_id

type: Literal["deployment\_run.succeeded"]

id: str

ID of the deployment run that triggered the event.

organization\_id: str

workspace\_id: str



class BetaWebhookEnvironmentCreatedEventData: type: "environment.created"; id; organization\_id; workspace\_id

type: Literal["environment.created"]

id: str

ID of the environment that triggered the event.

organization\_id: str

workspace\_id: str



class BetaWebhookEnvironmentUpdatedEventData: type: "environment.updated"; id; organization\_id; workspace\_id

type: Literal["environment.updated"]

id: str

ID of the environment that triggered the event.

organization\_id: str

workspace\_id: str



class BetaWebhookEnvironmentArchivedEventData: type: "environment.archived"; id; organization\_id; workspace\_id

type: Literal["environment.archived"]

id: str

ID of the environment that triggered the event.

organization\_id: str

workspace\_id: str



class BetaWebhookEnvironmentDeletedEventData: type: "environment.deleted"; id; organization\_id; workspace\_id

type: Literal["environment.deleted"]

id: str

ID of the environment that triggered the event.

organization\_id: str

workspace\_id: str



class BetaWebhookMemoryStoreCreatedEventData: type: "memory\_store.created"; id; organization\_id; workspace\_id

type: Literal["memory\_store.created"]

id: str

ID of the memory store that triggered the event.

organization\_id: str

workspace\_id: str



class BetaWebhookMemoryStoreArchivedEventData: type: "memory\_store.archived"; id; organization\_id; workspace\_id

type: Literal["memory\_store.archived"]

id: str

ID of the memory store that triggered the event.

organization\_id: str

workspace\_id: str



class BetaWebhookMemoryStoreDeletedEventData: type: "memory\_store.deleted"; id; organization\_id; workspace\_id

type: Literal["memory\_store.deleted"]

id: str

ID of the memory store that triggered the event.

organization\_id: str

workspace\_id: str



class BetaWebhookSessionBudgetReachedEventData: type: "session.budget\_reached"; id; organization\_id; workspace\_id

type: Literal["session.budget\_reached"]

id: str

ID of the session that triggered the event.

organization\_id: str

workspace\_id: str



class BetaWebhookUserProfileEnforcementActionOpenedEventData: type: "user\_profile.enforcement\_action\_opened"; id; enforcement\_action\_id; organization\_id

type: Literal["user\_profile.enforcement\_action\_opened"]

id: str

ID of the user profile the enforcement action is on.

enforcement\_action\_id: str

ID (`enac_...`) of the enforcement action that was opened or resolved.

organization\_id: str



class BetaWebhookUserProfileEnforcementActionResolvedEventData: type: "user\_profile.enforcement\_action\_resolved"; id; enforcement\_action\_id; organization\_id

type: Literal["user\_profile.enforcement\_action\_resolved"]

id: str

ID of the user profile the enforcement action is on.

enforcement\_action\_id: str

ID (`enac_...`) of the enforcement action that was opened or resolved.

organization\_id: str



type BetaWebhookEventData = ...

One of the following:



class BetaWebhookSessionCreatedEventData: type: "session.created"; id; organization\_id; workspace\_id

type: Literal["session.created"]

id: str

ID of the session that triggered the event.

organization\_id: str

workspace\_id: str



class BetaWebhookSessionPendingEventData: type: "session.pending"; id; organization\_id; workspace\_id

type: Literal["session.pending"]

id: str

ID of the session that triggered the event.

organization\_id: str

workspace\_id: str



class BetaWebhookSessionRunningEventData: type: "session.running"; id; organization\_id; workspace\_id

type: Literal["session.running"]

id: str

ID of the session that triggered the event.

organization\_id: str

workspace\_id: str



class BetaWebhookSessionIdledEventData: type: "session.idled"; id; organization\_id; workspace\_id

type: Literal["session.idled"]

id: str

ID of the session that triggered the event.

organization\_id: str

workspace\_id: str



class BetaWebhookSessionRequiresActionEventData: type: "session.requires\_action"; id; organization\_id; workspace\_id

type: Literal["session.requires\_action"]

id: str

ID of the session that triggered the event.

organization\_id: str

workspace\_id: str



class BetaWebhookSessionArchivedEventData: type: "session.archived"; id; organization\_id; workspace\_id

type: Literal["session.archived"]

id: str

ID of the session that triggered the event.

organization\_id: str

workspace\_id: str



class BetaWebhookSessionDeletedEventData: type: "session.deleted"; id; organization\_id; workspace\_id

type: Literal["session.deleted"]

id: str

ID of the session that triggered the event.

organization\_id: str

workspace\_id: str



class BetaWebhookSessionStatusRescheduledEventData: type: "session.status\_rescheduled"; id; organization\_id; workspace\_id

type: Literal["session.status\_rescheduled"]

id: str

ID of the session that triggered the event.

organization\_id: str

workspace\_id: str



class BetaWebhookSessionStatusRunStartedEventData: type: "session.status\_run\_started"; id; organization\_id; workspace\_id

type: Literal["session.status\_run\_started"]

id: str

ID of the session that triggered the event.

organization\_id: str

workspace\_id: str



class BetaWebhookSessionStatusIdledEventData: type: "session.status\_idled"; id; organization\_id; workspace\_id

type: Literal["session.status\_idled"]

id: str

ID of the session that triggered the event.

organization\_id: str

workspace\_id: str



class BetaWebhookSessionStatusTerminatedEventData: type: "session.status\_terminated"; id; organization\_id; workspace\_id

type: Literal["session.status\_terminated"]

id: str

ID of the session that triggered the event.

organization\_id: str

workspace\_id: str



class BetaWebhookSessionThreadCreatedEventData: type: "session.thread\_created"; id; organization\_id; ... # 2 more

type: Literal["session.thread\_created"]

id: str

ID of the session that triggered the event.

organization\_id: str

session\_thread\_id: str

ID of the session thread this event refers to.

workspace\_id: str



class BetaWebhookSessionThreadIdledEventData: type: "session.thread\_idled"; id; organization\_id; ... # 2 more

type: Literal["session.thread\_idled"]

id: str

ID of the session that triggered the event.

organization\_id: str

session\_thread\_id: str

ID of the session thread this event refers to.

workspace\_id: str



class BetaWebhookSessionThreadTerminatedEventData: type: "session.thread\_terminated"; id; organization\_id; ... # 2 more

type: Literal["session.thread\_terminated"]

id: str

ID of the session that triggered the event.

organization\_id: str

session\_thread\_id: str

ID of the session thread this event refers to.

workspace\_id: str



class BetaWebhookSessionOutcomeEvaluationEndedEventData: type: "session.outcome\_evaluation\_ended"; id; organization\_id; workspace\_id

type: Literal["session.outcome\_evaluation\_ended"]

id: str

ID of the session that triggered the event.

organization\_id: str

workspace\_id: str



class BetaWebhookVaultCreatedEventData: type: "vault.created"; id; organization\_id; workspace\_id

type: Literal["vault.created"]

id: str

ID of the vault that triggered the event.

organization\_id: str

workspace\_id: str



class BetaWebhookVaultArchivedEventData: type: "vault.archived"; id; organization\_id; workspace\_id

type: Literal["vault.archived"]

id: str

ID of the vault that triggered the event.

organization\_id: str

workspace\_id: str



class BetaWebhookVaultDeletedEventData: type: "vault.deleted"; id; organization\_id; workspace\_id

type: Literal["vault.deleted"]

id: str

ID of the vault that triggered the event.

organization\_id: str

workspace\_id: str



class BetaWebhookVaultCredentialCreatedEventData: type: "vault\_credential.created"; id; organization\_id; ... # 2 more

type: Literal["vault\_credential.created"]

id: str

ID of the vault credential that triggered the event.

organization\_id: str

vault\_id: str

ID of the vault that owns this credential.

workspace\_id: str



class BetaWebhookVaultCredentialArchivedEventData: type: "vault\_credential.archived"; id; organization\_id; ... # 2 more

type: Literal["vault\_credential.archived"]

id: str

ID of the vault credential that triggered the event.

organization\_id: str

vault\_id: str

ID of the vault that owns this credential.

workspace\_id: str



class BetaWebhookVaultCredentialDeletedEventData: type: "vault\_credential.deleted"; id; organization\_id; ... # 2 more

type: Literal["vault\_credential.deleted"]

id: str

ID of the vault credential that triggered the event.

organization\_id: str

vault\_id: str

ID of the vault that owns this credential.

workspace\_id: str



class BetaWebhookVaultCredentialRefreshFailedEventData: type: "vault\_credential.refresh\_failed"; id; organization\_id; ... # 2 more

type: Literal["vault\_credential.refresh\_failed"]

id: str

ID of the vault credential that triggered the event.

organization\_id: str

vault\_id: str

ID of the vault that owns this credential.

workspace\_id: str



class BetaWebhookSessionUpdatedEventData: type: "session.updated"; id; organization\_id; workspace\_id

type: Literal["session.updated"]

id: str

ID of the session that triggered the event.

organization\_id: str

workspace\_id: str



class BetaWebhookAgentCreatedEventData: type: "agent.created"; id; organization\_id; workspace\_id

type: Literal["agent.created"]

id: str

ID of the agent that triggered the event.

organization\_id: str

workspace\_id: str



class BetaWebhookAgentArchivedEventData: type: "agent.archived"; id; organization\_id; workspace\_id

type: Literal["agent.archived"]

id: str

ID of the agent that triggered the event.

organization\_id: str

workspace\_id: str



class BetaWebhookAgentDeletedEventData: type: "agent.deleted"; id; organization\_id; workspace\_id

type: Literal["agent.deleted"]

id: str

ID of the agent that triggered the event.

organization\_id: str

workspace\_id: str



class BetaWebhookDeploymentPausedEventData: type: "deployment.paused"; id; organization\_id; workspace\_id

type: Literal["deployment.paused"]

id: str

ID of the deployment that triggered the event.

organization\_id: str

workspace\_id: str



class BetaWebhookDeploymentRunFailedEventData: type: "deployment\_run.failed"; id; organization\_id; workspace\_id

type: Literal["deployment\_run.failed"]

id: str

ID of the deployment run that triggered the event.

organization\_id: str

workspace\_id: str



class BetaWebhookDeploymentCreatedEventData: type: "deployment.created"; id; organization\_id; workspace\_id

type: Literal["deployment.created"]

id: str

ID of the deployment that triggered the event.

organization\_id: str

workspace\_id: str



class BetaWebhookDeploymentUpdatedEventData: type: "deployment.updated"; id; organization\_id; workspace\_id

type: Literal["deployment.updated"]

id: str

ID of the deployment that triggered the event.

organization\_id: str

workspace\_id: str



class BetaWebhookDeploymentUnpausedEventData: type: "deployment.unpaused"; id; organization\_id; workspace\_id

type: Literal["deployment.unpaused"]

id: str

ID of the deployment that triggered the event.

organization\_id: str

workspace\_id: str



class BetaWebhookAgentUpdatedEventData: type: "agent.updated"; id; organization\_id; workspace\_id

type: Literal["agent.updated"]

id: str

ID of the agent that triggered the event.

organization\_id: str

workspace\_id: str



class BetaWebhookDeploymentArchivedEventData: type: "deployment.archived"; id; organization\_id; workspace\_id

type: Literal["deployment.archived"]

id: str

ID of the deployment that triggered the event.

organization\_id: str

workspace\_id: str



class BetaWebhookDeploymentRunStartedEventData: type: "deployment\_run.started"; id; organization\_id; workspace\_id

type: Literal["deployment\_run.started"]

id: str

ID of the deployment run that triggered the event.

organization\_id: str

workspace\_id: str



class BetaWebhookDeploymentDeletedEventData: type: "deployment.deleted"; id; organization\_id; workspace\_id

type: Literal["deployment.deleted"]

id: str

ID of the deployment that triggered the event.

organization\_id: str

workspace\_id: str



class BetaWebhookDeploymentRunSucceededEventData: type: "deployment\_run.succeeded"; id; organization\_id; workspace\_id

type: Literal["deployment\_run.succeeded"]

id: str

ID of the deployment run that triggered the event.

organization\_id: str

workspace\_id: str



class BetaWebhookEnvironmentCreatedEventData: type: "environment.created"; id; organization\_id; workspace\_id

type: Literal["environment.created"]

id: str

ID of the environment that triggered the event.

organization\_id: str

workspace\_id: str



class BetaWebhookEnvironmentUpdatedEventData: type: "environment.updated"; id; organization\_id; workspace\_id

type: Literal["environment.updated"]

id: str

ID of the environment that triggered the event.

organization\_id: str

workspace\_id: str



class BetaWebhookEnvironmentArchivedEventData: type: "environment.archived"; id; organization\_id; workspace\_id

type: Literal["environment.archived"]

id: str

ID of the environment that triggered the event.

organization\_id: str

workspace\_id: str



class BetaWebhookEnvironmentDeletedEventData: type: "environment.deleted"; id; organization\_id; workspace\_id

type: Literal["environment.deleted"]

id: str

ID of the environment that triggered the event.

organization\_id: str

workspace\_id: str



class BetaWebhookMemoryStoreCreatedEventData: type: "memory\_store.created"; id; organization\_id; workspace\_id

type: Literal["memory\_store.created"]

id: str

ID of the memory store that triggered the event.

organization\_id: str

workspace\_id: str



class BetaWebhookMemoryStoreArchivedEventData: type: "memory\_store.archived"; id; organization\_id; workspace\_id

type: Literal["memory\_store.archived"]

id: str

ID of the memory store that triggered the event.

organization\_id: str

workspace\_id: str



class BetaWebhookMemoryStoreDeletedEventData: type: "memory\_store.deleted"; id; organization\_id; workspace\_id

type: Literal["memory\_store.deleted"]

id: str

ID of the memory store that triggered the event.

organization\_id: str

workspace\_id: str



class BetaWebhookSessionBudgetReachedEventData: type: "session.budget\_reached"; id; organization\_id; workspace\_id

type: Literal["session.budget\_reached"]

id: str

ID of the session that triggered the event.

organization\_id: str

workspace\_id: str



class BetaWebhookUserProfileEnforcementActionOpenedEventData: type: "user\_profile.enforcement\_action\_opened"; id; enforcement\_action\_id; organization\_id

type: Literal["user\_profile.enforcement\_action\_opened"]

id: str

ID of the user profile the enforcement action is on.

enforcement\_action\_id: str

ID (`enac_...`) of the enforcement action that was opened or resolved.

organization\_id: str



class BetaWebhookUserProfileEnforcementActionResolvedEventData: type: "user\_profile.enforcement\_action\_resolved"; id; enforcement\_action\_id; organization\_id

type: Literal["user\_profile.enforcement\_action\_resolved"]

id: str

ID of the user profile the enforcement action is on.

enforcement\_action\_id: str

ID (`enac_...`) of the enforcement action that was opened or resolved.

organization\_id: str



class BetaWebhookMemoryStoreArchivedEventData: type: "memory\_store.archived"; id; organization\_id; workspace\_id

type: Literal["memory\_store.archived"]

id: str

ID of the memory store that triggered the event.

organization\_id: str

workspace\_id: str



class BetaWebhookMemoryStoreCreatedEventData: type: "memory\_store.created"; id; organization\_id; workspace\_id

type: Literal["memory\_store.created"]

id: str

ID of the memory store that triggered the event.

organization\_id: str

workspace\_id: str



class BetaWebhookMemoryStoreDeletedEventData: type: "memory\_store.deleted"; id; organization\_id; workspace\_id

type: Literal["memory\_store.deleted"]

id: str

ID of the memory store that triggered the event.

organization\_id: str

workspace\_id: str



class BetaWebhookSessionArchivedEventData: type: "session.archived"; id; organization\_id; workspace\_id

type: Literal["session.archived"]

id: str

ID of the session that triggered the event.

organization\_id: str

workspace\_id: str



class BetaWebhookSessionBudgetReachedEventData: type: "session.budget\_reached"; id; organization\_id; workspace\_id

type: Literal["session.budget\_reached"]

id: str

ID of the session that triggered the event.

organization\_id: str

workspace\_id: str



class BetaWebhookSessionCreatedEventData: type: "session.created"; id; organization\_id; workspace\_id

type: Literal["session.created"]

id: str

ID of the session that triggered the event.

organization\_id: str

workspace\_id: str



class BetaWebhookSessionDeletedEventData: type: "session.deleted"; id; organization\_id; workspace\_id

type: Literal["session.deleted"]

id: str

ID of the session that triggered the event.

organization\_id: str

workspace\_id: str



class BetaWebhookSessionIdledEventData: type: "session.idled"; id; organization\_id; workspace\_id

type: Literal["session.idled"]

id: str

ID of the session that triggered the event.

organization\_id: str

workspace\_id: str



class BetaWebhookSessionOutcomeEvaluationEndedEventData: type: "session.outcome\_evaluation\_ended"; id; organization\_id; workspace\_id

type: Literal["session.outcome\_evaluation\_ended"]

id: str

ID of the session that triggered the event.

organization\_id: str

workspace\_id: str



class BetaWebhookSessionPendingEventData: type: "session.pending"; id; organization\_id; workspace\_id

type: Literal["session.pending"]

id: str

ID of the session that triggered the event.

organization\_id: str

workspace\_id: str



class BetaWebhookSessionRequiresActionEventData: type: "session.requires\_action"; id; organization\_id; workspace\_id

type: Literal["session.requires\_action"]

id: str

ID of the session that triggered the event.

organization\_id: str

workspace\_id: str



class BetaWebhookSessionRunningEventData: type: "session.running"; id; organization\_id; workspace\_id

type: Literal["session.running"]

id: str

ID of the session that triggered the event.

organization\_id: str

workspace\_id: str



class BetaWebhookSessionStatusIdledEventData: type: "session.status\_idled"; id; organization\_id; workspace\_id

type: Literal["session.status\_idled"]

id: str

ID of the session that triggered the event.

organization\_id: str

workspace\_id: str



class BetaWebhookSessionStatusRescheduledEventData: type: "session.status\_rescheduled"; id; organization\_id; workspace\_id

type: Literal["session.status\_rescheduled"]

id: str

ID of the session that triggered the event.

organization\_id: str

workspace\_id: str



class BetaWebhookSessionStatusRunStartedEventData: type: "session.status\_run\_started"; id; organization\_id; workspace\_id

type: Literal["session.status\_run\_started"]

id: str

ID of the session that triggered the event.

organization\_id: str

workspace\_id: str



class BetaWebhookSessionStatusTerminatedEventData: type: "session.status\_terminated"; id; organization\_id; workspace\_id

type: Literal["session.status\_terminated"]

id: str

ID of the session that triggered the event.

organization\_id: str

workspace\_id: str



class BetaWebhookSessionThreadCreatedEventData: type: "session.thread\_created"; id; organization\_id; ... # 2 more

type: Literal["session.thread\_created"]

id: str

ID of the session that triggered the event.

organization\_id: str

session\_thread\_id: str

ID of the session thread this event refers to.

workspace\_id: str



class BetaWebhookSessionThreadIdledEventData: type: "session.thread\_idled"; id; organization\_id; ... # 2 more

type: Literal["session.thread\_idled"]

id: str

ID of the session that triggered the event.

organization\_id: str

session\_thread\_id: str

ID of the session thread this event refers to.

workspace\_id: str



class BetaWebhookSessionThreadTerminatedEventData: type: "session.thread\_terminated"; id; organization\_id; ... # 2 more

type: Literal["session.thread\_terminated"]

id: str

ID of the session that triggered the event.

organization\_id: str

session\_thread\_id: str

ID of the session thread this event refers to.

workspace\_id: str



class BetaWebhookSessionUpdatedEventData: type: "session.updated"; id; organization\_id; workspace\_id

type: Literal["session.updated"]

id: str

ID of the session that triggered the event.

organization\_id: str

workspace\_id: str



class BetaWebhookUserProfileEnforcementActionOpenedEventData: type: "user\_profile.enforcement\_action\_opened"; id; enforcement\_action\_id; organization\_id

type: Literal["user\_profile.enforcement\_action\_opened"]

id: str

ID of the user profile the enforcement action is on.

enforcement\_action\_id: str

ID (`enac_...`) of the enforcement action that was opened or resolved.

organization\_id: str



class BetaWebhookUserProfileEnforcementActionResolvedEventData: type: "user\_profile.enforcement\_action\_resolved"; id; enforcement\_action\_id; organization\_id

type: Literal["user\_profile.enforcement\_action\_resolved"]

id: str

ID of the user profile the enforcement action is on.

enforcement\_action\_id: str

ID (`enac_...`) of the enforcement action that was opened or resolved.

organization\_id: str



class BetaWebhookVaultArchivedEventData: type: "vault.archived"; id; organization\_id; workspace\_id

type: Literal["vault.archived"]

id: str

ID of the vault that triggered the event.

organization\_id: str

workspace\_id: str



class BetaWebhookVaultCreatedEventData: type: "vault.created"; id; organization\_id; workspace\_id

type: Literal["vault.created"]

id: str

ID of the vault that triggered the event.

organization\_id: str

workspace\_id: str



class BetaWebhookVaultCredentialArchivedEventData: type: "vault\_credential.archived"; id; organization\_id; ... # 2 more

type: Literal["vault\_credential.archived"]

id: str

ID of the vault credential that triggered the event.

organization\_id: str

vault\_id: str

ID of the vault that owns this credential.

workspace\_id: str



class BetaWebhookVaultCredentialCreatedEventData: type: "vault\_credential.created"; id; organization\_id; ... # 2 more

type: Literal["vault\_credential.created"]

id: str

ID of the vault credential that triggered the event.

organization\_id: str

vault\_id: str

ID of the vault that owns this credential.

workspace\_id: str



class BetaWebhookVaultCredentialDeletedEventData: type: "vault\_credential.deleted"; id; organization\_id; ... # 2 more

type: Literal["vault\_credential.deleted"]

id: str

ID of the vault credential that triggered the event.

organization\_id: str

vault\_id: str

ID of the vault that owns this credential.

workspace\_id: str



class BetaWebhookVaultCredentialRefreshFailedEventData: type: "vault\_credential.refresh\_failed"; id; organization\_id; ... # 2 more

type: Literal["vault\_credential.refresh\_failed"]

id: str

ID of the vault credential that triggered the event.

organization\_id: str

vault\_id: str

ID of the vault that owns this credential.

workspace\_id: str



class BetaWebhookVaultDeletedEventData: type: "vault.deleted"; id; organization\_id; workspace\_id

type: Literal["vault.deleted"]

id: str

ID of the vault that triggered the event.

organization\_id: str

workspace\_id: str

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fpython%2Fbeta%2Fwebhooks+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
