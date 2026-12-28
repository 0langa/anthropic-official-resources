# Webhooks

API versionAPI version: 2023-06-01

LanguageLanguage: PHP



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/php/beta/webhooks).

##### Endpoints

##### [Unwrap](https://platform.claude.com/docs/en/api/php/beta/webhooks/unwrap?version=2023-06-01)

$client->beta->webhooks->unwrap(string body, array<string,string | list<string>> headers, ?string secret): [BetaWebhookEvent](https://platform.claude.com/docs/en/api/php/beta/webhooks?version=2023-06-01)

Function

Verifies the webhook signature from the `webhook-id`, `webhook-timestamp` and `webhook-signature`
headers using your webhook signing key, then parses the payload into an event. Fails if the
signature is missing or invalid.

##### [Parse Unverified](https://platform.claude.com/docs/en/api/php/beta/webhooks/parse_unverified?version=2023-06-01)

$client->beta->webhooks->parseUnverified(string body): [BetaWebhookEvent](https://platform.claude.com/docs/en/api/php/beta/webhooks?version=2023-06-01)

Function

Parses a webhook payload into an event without verifying its signature. Prefer `unwrap()` unless
you have already verified the signature yourself.

##### Models



class [BetaWebhookAgentArchivedEventData](https://platform.claude.com/docs/en/api/php/beta/webhooks?version=2023-06-01) { $type = 'agent.archived'; $id; $organizationID; $workspaceID; }

"agent.archived" type

string id

ID of the agent that triggered the event.

string organizationID

string workspaceID



class [BetaWebhookAgentCreatedEventData](https://platform.claude.com/docs/en/api/php/beta/webhooks?version=2023-06-01) { $type = 'agent.created'; $id; $organizationID; $workspaceID; }

"agent.created" type

string id

ID of the agent that triggered the event.

string organizationID

string workspaceID



class [BetaWebhookAgentDeletedEventData](https://platform.claude.com/docs/en/api/php/beta/webhooks?version=2023-06-01) { $type = 'agent.deleted'; $id; $organizationID; $workspaceID; }

"agent.deleted" type

string id

ID of the agent that triggered the event.

string organizationID

string workspaceID



class [BetaWebhookAgentUpdatedEventData](https://platform.claude.com/docs/en/api/php/beta/webhooks?version=2023-06-01) { $type = 'agent.updated'; $id; $organizationID; $workspaceID; }

"agent.updated" type

string id

ID of the agent that triggered the event.

string organizationID

string workspaceID



class [BetaWebhookDeploymentArchivedEventData](https://platform.claude.com/docs/en/api/php/beta/webhooks?version=2023-06-01) { $type = 'deployment.archived'; $id; $organizationID; $workspaceID; }

"deployment.archived" type

string id

ID of the deployment that triggered the event.

string organizationID

string workspaceID



class [BetaWebhookDeploymentCreatedEventData](https://platform.claude.com/docs/en/api/php/beta/webhooks?version=2023-06-01) { $type = 'deployment.created'; $id; $organizationID; $workspaceID; }

"deployment.created" type

string id

ID of the deployment that triggered the event.

string organizationID

string workspaceID



class [BetaWebhookDeploymentDeletedEventData](https://platform.claude.com/docs/en/api/php/beta/webhooks?version=2023-06-01) { $type = 'deployment.deleted'; $id; $organizationID; $workspaceID; }

"deployment.deleted" type

string id

ID of the deployment that triggered the event.

string organizationID

string workspaceID



class [BetaWebhookDeploymentPausedEventData](https://platform.claude.com/docs/en/api/php/beta/webhooks?version=2023-06-01) { $type = 'deployment.paused'; $id; $organizationID; $workspaceID; }

"deployment.paused" type

string id

ID of the deployment that triggered the event.

string organizationID

string workspaceID



class [BetaWebhookDeploymentRunFailedEventData](https://platform.claude.com/docs/en/api/php/beta/webhooks?version=2023-06-01) { $type = 'deployment\_run.failed'; $id; $organizationID; $workspaceID; }

"deployment\_run.failed" type

string id

ID of the deployment run that triggered the event.

string organizationID

string workspaceID



class [BetaWebhookDeploymentRunStartedEventData](https://platform.claude.com/docs/en/api/php/beta/webhooks?version=2023-06-01) { $type = 'deployment\_run.started'; $id; $organizationID; $workspaceID; }

"deployment\_run.started" type

string id

ID of the deployment run that triggered the event.

string organizationID

string workspaceID



class [BetaWebhookDeploymentRunSucceededEventData](https://platform.claude.com/docs/en/api/php/beta/webhooks?version=2023-06-01) { $type = 'deployment\_run.succeeded'; $id; $organizationID; $workspaceID; }

"deployment\_run.succeeded" type

string id

ID of the deployment run that triggered the event.

string organizationID

string workspaceID



class [BetaWebhookDeploymentUnpausedEventData](https://platform.claude.com/docs/en/api/php/beta/webhooks?version=2023-06-01) { $type = 'deployment.unpaused'; $id; $organizationID; $workspaceID; }

"deployment.unpaused" type

string id

ID of the deployment that triggered the event.

string organizationID

string workspaceID



class [BetaWebhookDeploymentUpdatedEventData](https://platform.claude.com/docs/en/api/php/beta/webhooks?version=2023-06-01) { $type = 'deployment.updated'; $id; $organizationID; $workspaceID; }

"deployment.updated" type

string id

ID of the deployment that triggered the event.

string organizationID

string workspaceID



class [BetaWebhookEnvironmentArchivedEventData](https://platform.claude.com/docs/en/api/php/beta/webhooks?version=2023-06-01) { $type = 'environment.archived'; $id; $organizationID; $workspaceID; }

"environment.archived" type

string id

ID of the environment that triggered the event.

string organizationID

string workspaceID



class [BetaWebhookEnvironmentCreatedEventData](https://platform.claude.com/docs/en/api/php/beta/webhooks?version=2023-06-01) { $type = 'environment.created'; $id; $organizationID; $workspaceID; }

"environment.created" type

string id

ID of the environment that triggered the event.

string organizationID

string workspaceID



class [BetaWebhookEnvironmentDeletedEventData](https://platform.claude.com/docs/en/api/php/beta/webhooks?version=2023-06-01) { $type = 'environment.deleted'; $id; $organizationID; $workspaceID; }

"environment.deleted" type

string id

ID of the environment that triggered the event.

string organizationID

string workspaceID



class [BetaWebhookEnvironmentUpdatedEventData](https://platform.claude.com/docs/en/api/php/beta/webhooks?version=2023-06-01) { $type = 'environment.updated'; $id; $organizationID; $workspaceID; }

"environment.updated" type

string id

ID of the environment that triggered the event.

string organizationID

string workspaceID



class [BetaWebhookEvent](https://platform.claude.com/docs/en/api/php/beta/webhooks?version=2023-06-01) { $type = 'event'; $id; $createdAt; $data; }

"event" type

Object type. Always `event` for webhook payloads.

string id

Unique event identifier for idempotency.

\Datetime createdAt

RFC 3339 timestamp when the event occurred.

[BetaWebhookEventData](https://platform.claude.com/docs/en/api/php/beta/webhooks?version=2023-06-01) data



class [BetaWebhookEventData](https://platform.claude.com/docs/en/api/php/beta/webhooks?version=2023-06-01)

One of the following:



class [BetaWebhookSessionCreatedEventData](https://platform.claude.com/docs/en/api/php/beta/webhooks?version=2023-06-01) { $type = 'session.created'; $id; $organizationID; $workspaceID; }

"session.created" type

string id

ID of the session that triggered the event.

string organizationID

string workspaceID



class [BetaWebhookSessionPendingEventData](https://platform.claude.com/docs/en/api/php/beta/webhooks?version=2023-06-01) { $type = 'session.pending'; $id; $organizationID; $workspaceID; }

"session.pending" type

string id

ID of the session that triggered the event.

string organizationID

string workspaceID



class [BetaWebhookSessionRunningEventData](https://platform.claude.com/docs/en/api/php/beta/webhooks?version=2023-06-01) { $type = 'session.running'; $id; $organizationID; $workspaceID; }

"session.running" type

string id

ID of the session that triggered the event.

string organizationID

string workspaceID



class [BetaWebhookSessionIdledEventData](https://platform.claude.com/docs/en/api/php/beta/webhooks?version=2023-06-01) { $type = 'session.idled'; $id; $organizationID; $workspaceID; }

"session.idled" type

string id

ID of the session that triggered the event.

string organizationID

string workspaceID



class [BetaWebhookSessionRequiresActionEventData](https://platform.claude.com/docs/en/api/php/beta/webhooks?version=2023-06-01) { $type = 'session.requires\_action'; $id; $organizationID; $workspaceID; }

"session.requires\_action" type

string id

ID of the session that triggered the event.

string organizationID

string workspaceID



class [BetaWebhookSessionArchivedEventData](https://platform.claude.com/docs/en/api/php/beta/webhooks?version=2023-06-01) { $type = 'session.archived'; $id; $organizationID; $workspaceID; }

"session.archived" type

string id

ID of the session that triggered the event.

string organizationID

string workspaceID



class [BetaWebhookSessionDeletedEventData](https://platform.claude.com/docs/en/api/php/beta/webhooks?version=2023-06-01) { $type = 'session.deleted'; $id; $organizationID; $workspaceID; }

"session.deleted" type

string id

ID of the session that triggered the event.

string organizationID

string workspaceID



class [BetaWebhookSessionStatusRescheduledEventData](https://platform.claude.com/docs/en/api/php/beta/webhooks?version=2023-06-01) { $type = 'session.status\_rescheduled'; $id; $organizationID; $workspaceID; }

"session.status\_rescheduled" type

string id

ID of the session that triggered the event.

string organizationID

string workspaceID



class [BetaWebhookSessionStatusRunStartedEventData](https://platform.claude.com/docs/en/api/php/beta/webhooks?version=2023-06-01) { $type = 'session.status\_run\_started'; $id; $organizationID; $workspaceID; }

"session.status\_run\_started" type

string id

ID of the session that triggered the event.

string organizationID

string workspaceID



class [BetaWebhookSessionStatusIdledEventData](https://platform.claude.com/docs/en/api/php/beta/webhooks?version=2023-06-01) { $type = 'session.status\_idled'; $id; $organizationID; $workspaceID; }

"session.status\_idled" type

string id

ID of the session that triggered the event.

string organizationID

string workspaceID



class [BetaWebhookSessionStatusTerminatedEventData](https://platform.claude.com/docs/en/api/php/beta/webhooks?version=2023-06-01) { $type = 'session.status\_terminated'; $id; $organizationID; $workspaceID; }

"session.status\_terminated" type

string id

ID of the session that triggered the event.

string organizationID

string workspaceID



class [BetaWebhookSessionThreadCreatedEventData](https://platform.claude.com/docs/en/api/php/beta/webhooks?version=2023-06-01) { $type = 'session.thread\_created'; $id; $organizationID; /\* 2 more \*/ }

"session.thread\_created" type

string id

ID of the session that triggered the event.

string organizationID

string sessionThreadID

ID of the session thread this event refers to.

string workspaceID



class [BetaWebhookSessionThreadIdledEventData](https://platform.claude.com/docs/en/api/php/beta/webhooks?version=2023-06-01) { $type = 'session.thread\_idled'; $id; $organizationID; /\* 2 more \*/ }

"session.thread\_idled" type

string id

ID of the session that triggered the event.

string organizationID

string sessionThreadID

ID of the session thread this event refers to.

string workspaceID



class [BetaWebhookSessionThreadTerminatedEventData](https://platform.claude.com/docs/en/api/php/beta/webhooks?version=2023-06-01) { $type = 'session.thread\_terminated'; $id; $organizationID; /\* 2 more \*/ }

"session.thread\_terminated" type

string id

ID of the session that triggered the event.

string organizationID

string sessionThreadID

ID of the session thread this event refers to.

string workspaceID



class [BetaWebhookSessionOutcomeEvaluationEndedEventData](https://platform.claude.com/docs/en/api/php/beta/webhooks?version=2023-06-01) { $type = 'session.outcome\_evaluation\_ended'; $id; $organizationID; $workspaceID; }

"session.outcome\_evaluation\_ended" type

string id

ID of the session that triggered the event.

string organizationID

string workspaceID



class [BetaWebhookVaultCreatedEventData](https://platform.claude.com/docs/en/api/php/beta/webhooks?version=2023-06-01) { $type = 'vault.created'; $id; $organizationID; $workspaceID; }

"vault.created" type

string id

ID of the vault that triggered the event.

string organizationID

string workspaceID



class [BetaWebhookVaultArchivedEventData](https://platform.claude.com/docs/en/api/php/beta/webhooks?version=2023-06-01) { $type = 'vault.archived'; $id; $organizationID; $workspaceID; }

"vault.archived" type

string id

ID of the vault that triggered the event.

string organizationID

string workspaceID



class [BetaWebhookVaultDeletedEventData](https://platform.claude.com/docs/en/api/php/beta/webhooks?version=2023-06-01) { $type = 'vault.deleted'; $id; $organizationID; $workspaceID; }

"vault.deleted" type

string id

ID of the vault that triggered the event.

string organizationID

string workspaceID



class [BetaWebhookVaultCredentialCreatedEventData](https://platform.claude.com/docs/en/api/php/beta/webhooks?version=2023-06-01) { $type = 'vault\_credential.created'; $id; $organizationID; /\* 2 more \*/ }

"vault\_credential.created" type

string id

ID of the vault credential that triggered the event.

string organizationID

string vaultID

ID of the vault that owns this credential.

string workspaceID



class [BetaWebhookVaultCredentialArchivedEventData](https://platform.claude.com/docs/en/api/php/beta/webhooks?version=2023-06-01) { $type = 'vault\_credential.archived'; $id; $organizationID; /\* 2 more \*/ }

"vault\_credential.archived" type

string id

ID of the vault credential that triggered the event.

string organizationID

string vaultID

ID of the vault that owns this credential.

string workspaceID



class [BetaWebhookVaultCredentialDeletedEventData](https://platform.claude.com/docs/en/api/php/beta/webhooks?version=2023-06-01) { $type = 'vault\_credential.deleted'; $id; $organizationID; /\* 2 more \*/ }

"vault\_credential.deleted" type

string id

ID of the vault credential that triggered the event.

string organizationID

string vaultID

ID of the vault that owns this credential.

string workspaceID



class [BetaWebhookVaultCredentialRefreshFailedEventData](https://platform.claude.com/docs/en/api/php/beta/webhooks?version=2023-06-01) { $type = 'vault\_credential.refresh\_failed'; $id; $organizationID; /\* 2 more \*/ }

"vault\_credential.refresh\_failed" type

string id

ID of the vault credential that triggered the event.

string organizationID

string vaultID

ID of the vault that owns this credential.

string workspaceID



class [BetaWebhookSessionUpdatedEventData](https://platform.claude.com/docs/en/api/php/beta/webhooks?version=2023-06-01) { $type = 'session.updated'; $id; $organizationID; $workspaceID; }

"session.updated" type

string id

ID of the session that triggered the event.

string organizationID

string workspaceID



class [BetaWebhookAgentCreatedEventData](https://platform.claude.com/docs/en/api/php/beta/webhooks?version=2023-06-01) { $type = 'agent.created'; $id; $organizationID; $workspaceID; }

"agent.created" type

string id

ID of the agent that triggered the event.

string organizationID

string workspaceID



class [BetaWebhookAgentArchivedEventData](https://platform.claude.com/docs/en/api/php/beta/webhooks?version=2023-06-01) { $type = 'agent.archived'; $id; $organizationID; $workspaceID; }

"agent.archived" type

string id

ID of the agent that triggered the event.

string organizationID

string workspaceID



class [BetaWebhookAgentDeletedEventData](https://platform.claude.com/docs/en/api/php/beta/webhooks?version=2023-06-01) { $type = 'agent.deleted'; $id; $organizationID; $workspaceID; }

"agent.deleted" type

string id

ID of the agent that triggered the event.

string organizationID

string workspaceID



class [BetaWebhookDeploymentPausedEventData](https://platform.claude.com/docs/en/api/php/beta/webhooks?version=2023-06-01) { $type = 'deployment.paused'; $id; $organizationID; $workspaceID; }

"deployment.paused" type

string id

ID of the deployment that triggered the event.

string organizationID

string workspaceID



class [BetaWebhookDeploymentRunFailedEventData](https://platform.claude.com/docs/en/api/php/beta/webhooks?version=2023-06-01) { $type = 'deployment\_run.failed'; $id; $organizationID; $workspaceID; }

"deployment\_run.failed" type

string id

ID of the deployment run that triggered the event.

string organizationID

string workspaceID



class [BetaWebhookDeploymentCreatedEventData](https://platform.claude.com/docs/en/api/php/beta/webhooks?version=2023-06-01) { $type = 'deployment.created'; $id; $organizationID; $workspaceID; }

"deployment.created" type

string id

ID of the deployment that triggered the event.

string organizationID

string workspaceID



class [BetaWebhookDeploymentUpdatedEventData](https://platform.claude.com/docs/en/api/php/beta/webhooks?version=2023-06-01) { $type = 'deployment.updated'; $id; $organizationID; $workspaceID; }

"deployment.updated" type

string id

ID of the deployment that triggered the event.

string organizationID

string workspaceID



class [BetaWebhookDeploymentUnpausedEventData](https://platform.claude.com/docs/en/api/php/beta/webhooks?version=2023-06-01) { $type = 'deployment.unpaused'; $id; $organizationID; $workspaceID; }

"deployment.unpaused" type

string id

ID of the deployment that triggered the event.

string organizationID

string workspaceID



class [BetaWebhookAgentUpdatedEventData](https://platform.claude.com/docs/en/api/php/beta/webhooks?version=2023-06-01) { $type = 'agent.updated'; $id; $organizationID; $workspaceID; }

"agent.updated" type

string id

ID of the agent that triggered the event.

string organizationID

string workspaceID



class [BetaWebhookDeploymentArchivedEventData](https://platform.claude.com/docs/en/api/php/beta/webhooks?version=2023-06-01) { $type = 'deployment.archived'; $id; $organizationID; $workspaceID; }

"deployment.archived" type

string id

ID of the deployment that triggered the event.

string organizationID

string workspaceID



class [BetaWebhookDeploymentRunStartedEventData](https://platform.claude.com/docs/en/api/php/beta/webhooks?version=2023-06-01) { $type = 'deployment\_run.started'; $id; $organizationID; $workspaceID; }

"deployment\_run.started" type

string id

ID of the deployment run that triggered the event.

string organizationID

string workspaceID



class [BetaWebhookDeploymentDeletedEventData](https://platform.claude.com/docs/en/api/php/beta/webhooks?version=2023-06-01) { $type = 'deployment.deleted'; $id; $organizationID; $workspaceID; }

"deployment.deleted" type

string id

ID of the deployment that triggered the event.

string organizationID

string workspaceID



class [BetaWebhookDeploymentRunSucceededEventData](https://platform.claude.com/docs/en/api/php/beta/webhooks?version=2023-06-01) { $type = 'deployment\_run.succeeded'; $id; $organizationID; $workspaceID; }

"deployment\_run.succeeded" type

string id

ID of the deployment run that triggered the event.

string organizationID

string workspaceID



class [BetaWebhookEnvironmentCreatedEventData](https://platform.claude.com/docs/en/api/php/beta/webhooks?version=2023-06-01) { $type = 'environment.created'; $id; $organizationID; $workspaceID; }

"environment.created" type

string id

ID of the environment that triggered the event.

string organizationID

string workspaceID



class [BetaWebhookEnvironmentUpdatedEventData](https://platform.claude.com/docs/en/api/php/beta/webhooks?version=2023-06-01) { $type = 'environment.updated'; $id; $organizationID; $workspaceID; }

"environment.updated" type

string id

ID of the environment that triggered the event.

string organizationID

string workspaceID



class [BetaWebhookEnvironmentArchivedEventData](https://platform.claude.com/docs/en/api/php/beta/webhooks?version=2023-06-01) { $type = 'environment.archived'; $id; $organizationID; $workspaceID; }

"environment.archived" type

string id

ID of the environment that triggered the event.

string organizationID

string workspaceID



class [BetaWebhookEnvironmentDeletedEventData](https://platform.claude.com/docs/en/api/php/beta/webhooks?version=2023-06-01) { $type = 'environment.deleted'; $id; $organizationID; $workspaceID; }

"environment.deleted" type

string id

ID of the environment that triggered the event.

string organizationID

string workspaceID



class [BetaWebhookMemoryStoreCreatedEventData](https://platform.claude.com/docs/en/api/php/beta/webhooks?version=2023-06-01) { $type = 'memory\_store.created'; $id; $organizationID; $workspaceID; }

"memory\_store.created" type

string id

ID of the memory store that triggered the event.

string organizationID

string workspaceID



class [BetaWebhookMemoryStoreArchivedEventData](https://platform.claude.com/docs/en/api/php/beta/webhooks?version=2023-06-01) { $type = 'memory\_store.archived'; $id; $organizationID; $workspaceID; }

"memory\_store.archived" type

string id

ID of the memory store that triggered the event.

string organizationID

string workspaceID



class [BetaWebhookMemoryStoreDeletedEventData](https://platform.claude.com/docs/en/api/php/beta/webhooks?version=2023-06-01) { $type = 'memory\_store.deleted'; $id; $organizationID; $workspaceID; }

"memory\_store.deleted" type

string id

ID of the memory store that triggered the event.

string organizationID

string workspaceID



class [BetaWebhookSessionBudgetReachedEventData](https://platform.claude.com/docs/en/api/php/beta/webhooks?version=2023-06-01) { $type = 'session.budget\_reached'; $id; $organizationID; $workspaceID; }

"session.budget\_reached" type

string id

ID of the session that triggered the event.

string organizationID

string workspaceID



class [BetaWebhookUserProfileEnforcementActionOpenedEventData](https://platform.claude.com/docs/en/api/php/beta/webhooks?version=2023-06-01) { $type = 'user\_profile.enforcement\_action\_opened'; $id; $enforcementActionID; $organizationID; }

"user\_profile.enforcement\_action\_opened" type

string id

ID of the user profile the enforcement action is on.

string enforcementActionID

ID (`enac_...`) of the enforcement action that was opened or resolved.

string organizationID



class [BetaWebhookUserProfileEnforcementActionResolvedEventData](https://platform.claude.com/docs/en/api/php/beta/webhooks?version=2023-06-01) { $type = 'user\_profile.enforcement\_action\_resolved'; $id; $enforcementActionID; $organizationID; }

"user\_profile.enforcement\_action\_resolved" type

string id

ID of the user profile the enforcement action is on.

string enforcementActionID

ID (`enac_...`) of the enforcement action that was opened or resolved.

string organizationID



class [BetaWebhookMemoryStoreArchivedEventData](https://platform.claude.com/docs/en/api/php/beta/webhooks?version=2023-06-01) { $type = 'memory\_store.archived'; $id; $organizationID; $workspaceID; }

"memory\_store.archived" type

string id

ID of the memory store that triggered the event.

string organizationID

string workspaceID



class [BetaWebhookMemoryStoreCreatedEventData](https://platform.claude.com/docs/en/api/php/beta/webhooks?version=2023-06-01) { $type = 'memory\_store.created'; $id; $organizationID; $workspaceID; }

"memory\_store.created" type

string id

ID of the memory store that triggered the event.

string organizationID

string workspaceID



class [BetaWebhookMemoryStoreDeletedEventData](https://platform.claude.com/docs/en/api/php/beta/webhooks?version=2023-06-01) { $type = 'memory\_store.deleted'; $id; $organizationID; $workspaceID; }

"memory\_store.deleted" type

string id

ID of the memory store that triggered the event.

string organizationID

string workspaceID



class [BetaWebhookSessionArchivedEventData](https://platform.claude.com/docs/en/api/php/beta/webhooks?version=2023-06-01) { $type = 'session.archived'; $id; $organizationID; $workspaceID; }

"session.archived" type

string id

ID of the session that triggered the event.

string organizationID

string workspaceID



class [BetaWebhookSessionBudgetReachedEventData](https://platform.claude.com/docs/en/api/php/beta/webhooks?version=2023-06-01) { $type = 'session.budget\_reached'; $id; $organizationID; $workspaceID; }

"session.budget\_reached" type

string id

ID of the session that triggered the event.

string organizationID

string workspaceID



class [BetaWebhookSessionCreatedEventData](https://platform.claude.com/docs/en/api/php/beta/webhooks?version=2023-06-01) { $type = 'session.created'; $id; $organizationID; $workspaceID; }

"session.created" type

string id

ID of the session that triggered the event.

string organizationID

string workspaceID



class [BetaWebhookSessionDeletedEventData](https://platform.claude.com/docs/en/api/php/beta/webhooks?version=2023-06-01) { $type = 'session.deleted'; $id; $organizationID; $workspaceID; }

"session.deleted" type

string id

ID of the session that triggered the event.

string organizationID

string workspaceID



class [BetaWebhookSessionIdledEventData](https://platform.claude.com/docs/en/api/php/beta/webhooks?version=2023-06-01) { $type = 'session.idled'; $id; $organizationID; $workspaceID; }

"session.idled" type

string id

ID of the session that triggered the event.

string organizationID

string workspaceID



class [BetaWebhookSessionOutcomeEvaluationEndedEventData](https://platform.claude.com/docs/en/api/php/beta/webhooks?version=2023-06-01) { $type = 'session.outcome\_evaluation\_ended'; $id; $organizationID; $workspaceID; }

"session.outcome\_evaluation\_ended" type

string id

ID of the session that triggered the event.

string organizationID

string workspaceID



class [BetaWebhookSessionPendingEventData](https://platform.claude.com/docs/en/api/php/beta/webhooks?version=2023-06-01) { $type = 'session.pending'; $id; $organizationID; $workspaceID; }

"session.pending" type

string id

ID of the session that triggered the event.

string organizationID

string workspaceID



class [BetaWebhookSessionRequiresActionEventData](https://platform.claude.com/docs/en/api/php/beta/webhooks?version=2023-06-01) { $type = 'session.requires\_action'; $id; $organizationID; $workspaceID; }

"session.requires\_action" type

string id

ID of the session that triggered the event.

string organizationID

string workspaceID



class [BetaWebhookSessionRunningEventData](https://platform.claude.com/docs/en/api/php/beta/webhooks?version=2023-06-01) { $type = 'session.running'; $id; $organizationID; $workspaceID; }

"session.running" type

string id

ID of the session that triggered the event.

string organizationID

string workspaceID



class [BetaWebhookSessionStatusIdledEventData](https://platform.claude.com/docs/en/api/php/beta/webhooks?version=2023-06-01) { $type = 'session.status\_idled'; $id; $organizationID; $workspaceID; }

"session.status\_idled" type

string id

ID of the session that triggered the event.

string organizationID

string workspaceID



class [BetaWebhookSessionStatusRescheduledEventData](https://platform.claude.com/docs/en/api/php/beta/webhooks?version=2023-06-01) { $type = 'session.status\_rescheduled'; $id; $organizationID; $workspaceID; }

"session.status\_rescheduled" type

string id

ID of the session that triggered the event.

string organizationID

string workspaceID



class [BetaWebhookSessionStatusRunStartedEventData](https://platform.claude.com/docs/en/api/php/beta/webhooks?version=2023-06-01) { $type = 'session.status\_run\_started'; $id; $organizationID; $workspaceID; }

"session.status\_run\_started" type

string id

ID of the session that triggered the event.

string organizationID

string workspaceID



class [BetaWebhookSessionStatusTerminatedEventData](https://platform.claude.com/docs/en/api/php/beta/webhooks?version=2023-06-01) { $type = 'session.status\_terminated'; $id; $organizationID; $workspaceID; }

"session.status\_terminated" type

string id

ID of the session that triggered the event.

string organizationID

string workspaceID



class [BetaWebhookSessionThreadCreatedEventData](https://platform.claude.com/docs/en/api/php/beta/webhooks?version=2023-06-01) { $type = 'session.thread\_created'; $id; $organizationID; /\* 2 more \*/ }

"session.thread\_created" type

string id

ID of the session that triggered the event.

string organizationID

string sessionThreadID

ID of the session thread this event refers to.

string workspaceID



class [BetaWebhookSessionThreadIdledEventData](https://platform.claude.com/docs/en/api/php/beta/webhooks?version=2023-06-01) { $type = 'session.thread\_idled'; $id; $organizationID; /\* 2 more \*/ }

"session.thread\_idled" type

string id

ID of the session that triggered the event.

string organizationID

string sessionThreadID

ID of the session thread this event refers to.

string workspaceID



class [BetaWebhookSessionThreadTerminatedEventData](https://platform.claude.com/docs/en/api/php/beta/webhooks?version=2023-06-01) { $type = 'session.thread\_terminated'; $id; $organizationID; /\* 2 more \*/ }

"session.thread\_terminated" type

string id

ID of the session that triggered the event.

string organizationID

string sessionThreadID

ID of the session thread this event refers to.

string workspaceID



class [BetaWebhookSessionUpdatedEventData](https://platform.claude.com/docs/en/api/php/beta/webhooks?version=2023-06-01) { $type = 'session.updated'; $id; $organizationID; $workspaceID; }

"session.updated" type

string id

ID of the session that triggered the event.

string organizationID

string workspaceID



class [BetaWebhookUserProfileEnforcementActionOpenedEventData](https://platform.claude.com/docs/en/api/php/beta/webhooks?version=2023-06-01) { $type = 'user\_profile.enforcement\_action\_opened'; $id; $enforcementActionID; $organizationID; }

"user\_profile.enforcement\_action\_opened" type

string id

ID of the user profile the enforcement action is on.

string enforcementActionID

ID (`enac_...`) of the enforcement action that was opened or resolved.

string organizationID



class [BetaWebhookUserProfileEnforcementActionResolvedEventData](https://platform.claude.com/docs/en/api/php/beta/webhooks?version=2023-06-01) { $type = 'user\_profile.enforcement\_action\_resolved'; $id; $enforcementActionID; $organizationID; }

"user\_profile.enforcement\_action\_resolved" type

string id

ID of the user profile the enforcement action is on.

string enforcementActionID

ID (`enac_...`) of the enforcement action that was opened or resolved.

string organizationID



class [BetaWebhookVaultArchivedEventData](https://platform.claude.com/docs/en/api/php/beta/webhooks?version=2023-06-01) { $type = 'vault.archived'; $id; $organizationID; $workspaceID; }

"vault.archived" type

string id

ID of the vault that triggered the event.

string organizationID

string workspaceID



class [BetaWebhookVaultCreatedEventData](https://platform.claude.com/docs/en/api/php/beta/webhooks?version=2023-06-01) { $type = 'vault.created'; $id; $organizationID; $workspaceID; }

"vault.created" type

string id

ID of the vault that triggered the event.

string organizationID

string workspaceID



class [BetaWebhookVaultCredentialArchivedEventData](https://platform.claude.com/docs/en/api/php/beta/webhooks?version=2023-06-01) { $type = 'vault\_credential.archived'; $id; $organizationID; /\* 2 more \*/ }

"vault\_credential.archived" type

string id

ID of the vault credential that triggered the event.

string organizationID

string vaultID

ID of the vault that owns this credential.

string workspaceID



class [BetaWebhookVaultCredentialCreatedEventData](https://platform.claude.com/docs/en/api/php/beta/webhooks?version=2023-06-01) { $type = 'vault\_credential.created'; $id; $organizationID; /\* 2 more \*/ }

"vault\_credential.created" type

string id

ID of the vault credential that triggered the event.

string organizationID

string vaultID

ID of the vault that owns this credential.

string workspaceID



class [BetaWebhookVaultCredentialDeletedEventData](https://platform.claude.com/docs/en/api/php/beta/webhooks?version=2023-06-01) { $type = 'vault\_credential.deleted'; $id; $organizationID; /\* 2 more \*/ }

"vault\_credential.deleted" type

string id

ID of the vault credential that triggered the event.

string organizationID

string vaultID

ID of the vault that owns this credential.

string workspaceID



class [BetaWebhookVaultCredentialRefreshFailedEventData](https://platform.claude.com/docs/en/api/php/beta/webhooks?version=2023-06-01) { $type = 'vault\_credential.refresh\_failed'; $id; $organizationID; /\* 2 more \*/ }

"vault\_credential.refresh\_failed" type

string id

ID of the vault credential that triggered the event.

string organizationID

string vaultID

ID of the vault that owns this credential.

string workspaceID



class [BetaWebhookVaultDeletedEventData](https://platform.claude.com/docs/en/api/php/beta/webhooks?version=2023-06-01) { $type = 'vault.deleted'; $id; $organizationID; $workspaceID; }

"vault.deleted" type

string id

ID of the vault that triggered the event.

string organizationID

string workspaceID

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fphp%2Fbeta%2Fwebhooks+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
