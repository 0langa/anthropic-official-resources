# Create Deployment

POST/v1/deployments

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

API versionAPI version: 2023-06-01

LanguageLanguage: cURL



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/http/beta/deployments/create).

##### Headers



"anthropic-version": optional string

The version of the Claude API you want to use.

Read more about versioning and our version history [here](https://platform.claude.com/docs/en/api/versioning?version=2023-06-01).



"anthropic-beta": optional array of [AnthropicBeta](https://platform.claude.com/docs/en/api/http/beta?version=2023-06-01)

This endpoint is in beta: requests must send `managed-agents-2026-04-01` in this header.

One of the following:

string

"message-batches-2024-09-24"

"prompt-caching-2024-07-31"

"computer-use-2024-10-22"

"computer-use-2025-01-24"

"pdfs-2024-09-25"

"token-counting-2024-11-01"

"token-efficient-tools-2025-02-19"

"output-128k-2025-02-19"

"files-api-2025-04-14"

"mcp-client-2025-04-04"

"mcp-client-2025-11-20"

"dev-full-thinking-2025-05-14"

"interleaved-thinking-2025-05-14"

"code-execution-2025-05-22"

"extended-cache-ttl-2025-04-11"

"context-1m-2025-08-07"

"context-management-2025-06-27"

"model-context-window-exceeded-2025-08-26"

"skills-2025-10-02"

"fast-mode-2026-02-01"

"output-300k-2026-03-24"

"user-profiles-2026-03-24"

"user-profiles-2026-08-18"

"user-profiles-2026-09-04"

"advisor-tool-2026-03-01"

"managed-agents-2026-04-01"

"cache-diagnosis-2026-04-07"

"dreaming-2026-04-21"

"thinking-token-count-2026-05-13"

"server-side-fallback-2026-06-01"

"server-side-fallback-2026-07-01"

"fallback-credit-2026-06-01"

"fallback-credit-2026-07-01"

"agent-memory-2026-07-22"

"mid-conversation-tool-changes-2026-07-01"

"compact-2026-01-12"

"computer-use-2025-11-24"

"mcp-tunnels-2026-06-22"

"structured-outputs-2025-11-13"

"task-budgets-2026-03-13"

"thinking-display-updates-2026-08-18"

"ce-user-management-2026-07-13"

"mid-conversation-output-config-2026-07-01"

"thinking-binding-controls-2026-08-01"

"mid-conversation-system-clear-at-2026-08-21"

"compact-2026-09-04"

"inline-tools-2026-09-15"

"mcp-client-2026-09-15"

"ce-plugins-2026-09-01"

"spend-limit-reads-2026-09-26"

"telemetry-destinations-2026-08-11"

"webhooks-2026-10-07"



"anthropic-workspace-id": optional string

Optional header to select the Workspace for this request. The value is a Workspace ID (for example, `wrkspc_011CZkZaBF1tNoB5wlCeusgy`).

Only needed for credentials that can act on more than one Workspace. A credential that belongs to a specific Workspace may omit it; if sent, it must match that Workspace.

##### Body



agent: string or [BetaManagedAgentsAgentParams](https://platform.claude.com/docs/en/api/http/beta/sessions?version=2023-06-01)

Agent to deploy. Accepts the `agent` ID string, which pins the latest version, or an `agent` object with both id and version specified. The agent must exist and not be archived.

One of the following:

string



BetaManagedAgentsAgentParams object{ type: "agent", id, version }

Specification for an Agent. Provide a specific `version` or use the short-form `agent="agent_id"` for the most recent version

type: "agent"



id: string

The `agent` ID.

minLength1

maxLength128



version: optional number

The specific `agent` version to use. Omit to use the latest version. Must be at least 1 if specified.

formatint32



environment\_id: string

ID of the `environment` defining the container configuration for sessions created from this deployment.

minLength1

maxLength128



initial\_events: array of [BetaManagedAgentsDeploymentInitialEventParams](https://platform.claude.com/docs/en/api/http/beta/deployments?version=2023-06-01)

Events to send to each session immediately after creation. At least 1, maximum 50.

One of the following:



BetaManagedAgentsUserMessageEventParams object{ type: "user.message", content }

Parameters for sending a user message to the session.

type: "user.message"



content: array of [BetaManagedAgentsTextBlock](https://platform.claude.com/docs/en/api/http/beta/sessions/events?version=2023-06-01) or [BetaManagedAgentsImageBlock](https://platform.claude.com/docs/en/api/http/beta/sessions/events?version=2023-06-01) or [BetaManagedAgentsDocumentBlock](https://platform.claude.com/docs/en/api/http/beta/sessions/events?version=2023-06-01) or [BetaManagedAgentsRedactedBlock](https://platform.claude.com/docs/en/api/http/beta/sessions/events?version=2023-06-01)

Array of content blocks for the user message.

One of the following:



BetaManagedAgentsTextBlock object{ type: "text", text }

Regular text content.

type: "text"



text: string

The text content.

minLength1



BetaManagedAgentsImageBlock object{ type: "image", source }

Image content specified directly as base64 data or as a reference via a URL.



BetaManagedAgentsDocumentBlock object{ type: "document", source, context, title }

Document content, either specified directly as base64 data, as text, or as a reference via a URL.



BetaManagedAgentsRedactedBlock object{ type: "redacted" }

Placeholder for content withheld by Anthropic model policy.

type: "redacted"



BetaManagedAgentsUserDefineOutcomeEventParams object{ type: "user.define\_outcome", description, rubric, max\_iterations }

Parameters for defining an outcome the agent should work toward. The agent begins work on receipt.

type: "user.define\_outcome"

description: string

What the agent should produce. This is the task specification.



rubric: [BetaManagedAgentsFileRubricParams](https://platform.claude.com/docs/en/api/http/beta/sessions/events?version=2023-06-01) or [BetaManagedAgentsTextRubricParams](https://platform.claude.com/docs/en/api/http/beta/sessions/events?version=2023-06-01)

How to grade the outcome. Text or file reference.

One of the following:



BetaManagedAgentsFileRubricParams object{ type: "file", file\_id }

Rubric referenced by a file uploaded via the Files API.

type: "file"

file\_id: string

ID of the rubric file.



BetaManagedAgentsTextRubricParams object{ type: "text", content }

Rubric content provided inline as text.

type: "text"



content: string

Rubric content. Plain text or markdown — the grader treats it as freeform text. Maximum 262144 characters.

maxLength262144



max\_iterations: optional number or null

Eval→revision cycles before giving up. Default 3, max 20.

formatint32



BetaManagedAgentsSystemMessageEventParams object{ type: "system.message", content }

Privileged context for the accompanying turn and all subsequent turns, appended to the session's system context as a `role: "system"` turn rather than replacing the top-level system prompt. At most one per request: it must be the final event and immediately follow the `user.message`, `user.tool_result`, or `user.custom_tool_result` it accompanies. Only supported on models that accept mid-conversation system messages.

type: "system.message"



content: array of [BetaManagedAgentsSystemContentBlock](https://platform.claude.com/docs/en/api/http/beta/sessions?version=2023-06-01) { type: "text", text }

System content blocks to append. Text-only.

type: "text"



text: string

The text content.

minLength1



name: string

Human-readable name for the deployment.

minLength1

maxLength256



budget: optional [BetaManagedAgentsBudgetLimit](https://platform.claude.com/docs/en/api/http/beta/sessions?version=2023-06-01) { type: "limit", max\_list\_cost } or null

Enforced spend ceiling stamped onto each session created from this deployment, copied at session-creation time. Omit to leave sessions uncapped. The deployment agent's model must have a public list price, or the request is rejected; a multiagent roster is re-validated in full when each fire copies the cap, which fails closed the same way.

type: "limit"



max\_list\_cost: [BetaMonetaryAmount](https://platform.claude.com/docs/en/api/http/beta?version=2023-06-01) { amount, currency }

Maximum list cost the session may accrue. List price is used regardless of any negotiated discount, so the cap fires at or before the actual charge.

amount: string

Amount in minor units of the currency, as an integer decimal string with no leading zeros: "2500" is $25.00 and "50" is fifty cents. A string rather than a number so no float rounding is ever applied.

currency: [BetaCurrency](https://platform.claude.com/docs/en/api/http/beta?version=2023-06-01)

Uppercase ISO-4217 currency code. `USD` is the only currency currently supported; the accepted set is closed and grows only when a new currency is priced.



description: optional string or null

Description of what the deployment does.

maxLength2048

metadata: optional map[string]

Arbitrary key-value metadata. Maximum 16 pairs, keys up to 64 chars, values up to 512 chars.



resources: optional array of [BetaManagedAgentsGitHubRepositoryResourceParams](https://platform.claude.com/docs/en/api/http/beta/sessions?version=2023-06-01) or [BetaManagedAgentsFileResourceParams](https://platform.claude.com/docs/en/api/http/beta/sessions?version=2023-06-01) or [BetaManagedAgentsMemoryStoreResourceParam](https://platform.claude.com/docs/en/api/http/beta/sessions?version=2023-06-01)

Resources (e.g. repositories, files) to mount into each session's container. Maximum 500.

One of the following:



BetaManagedAgentsGitHubRepositoryResourceParams object{ type: "github\_repository", url, authorization\_token, 2 more }

Mount a GitHub repository into the session's container.

type: "github\_repository"



url: string

Github URL of the repository

minLength1

maxLength2048



authorization\_token: optional string

GitHub authorization token used to clone the repository. Required for private repositories; optional for public ones.

minLength1

maxLength4096



checkout: optional [BetaManagedAgentsBranchCheckout](https://platform.claude.com/docs/en/api/http/beta/sessions?version=2023-06-01) or [BetaManagedAgentsCommitCheckout](https://platform.claude.com/docs/en/api/http/beta/sessions?version=2023-06-01) or null

Branch or commit to check out. Defaults to the repository's default branch.

One of the following:



BetaManagedAgentsBranchCheckout object{ type: "branch", name }

type: "branch"



name: string

Branch name to check out.

minLength1

maxLength255



BetaManagedAgentsCommitCheckout object{ type: "commit", sha }

type: "commit"



sha: string

Full commit SHA to check out.

minLength7

maxLength64



mount\_path: optional string or null

Mount path in the container. Defaults to `/workspace/<repo-name>`.

minLength1

maxLength4096



BetaManagedAgentsFileResourceParams object{ type: "file", file\_id, mount\_path }

Mount a file uploaded via the Files API into the session.

type: "file"



file\_id: string

ID of a previously uploaded file.

minLength1

maxLength128



mount\_path: optional string or null

Mount path in the container. Defaults to `/mnt/session/uploads/<file_id>`.

minLength1

maxLength4096



BetaManagedAgentsMemoryStoreResourceParam object{ type: "memory\_store", memory\_store\_id, access, instructions }

Parameters for attaching a memory store to an agent session.

type: "memory\_store"

memory\_store\_id: string

The memory store ID (memstore\_...). Must belong to the caller's organization and workspace.



access: optional "read\_write" or "read\_only" or null

Access mode for the mounted store. Defaults to read\_write. read\_only mounts the store as a read-only filesystem.

One of the following:

"read\_write"

"read\_only"



instructions: optional string or null

Per-attachment guidance for the agent on how to use this store. Rendered into the memory section of the system prompt. Max 4096 chars.

maxLength4096



schedule: optional [BetaManagedAgentsScheduleParams](https://platform.claude.com/docs/en/api/http/beta/deployments?version=2023-06-01) { type: "cron", expression, timezone } or null

Optional recurring cron schedule. When present, the deployment fires automatically. Both expression and timezone are required when schedule is set.

type: "cron"



expression: string

5-field POSIX cron expression: minute hour day-of-month month day-of-week (e.g., "0 9 \* \* 1-5" for weekdays at 9am). Day-of-week is 0-7 where 0 and 7 both mean Sunday. Extended cron syntax - seconds or year fields, and the special characters L, W, #, and ? - is not supported, nor are predefined shortcuts (@daily).

minLength1

maxLength256



timezone: string

Required. IANA timezone identifier (e.g., "America/Los\_Angeles", "UTC"). Validated against the IANA timezone database.

minLength1

vault\_ids: optional array of string

Vault IDs for stored credentials the agent can use during sessions created from this deployment. Maximum 50.

##### Returns



BetaManagedAgentsDeployment object{ type: "deployment", id, agent, 14 more }

A deployment is a configured instance of an agent — it binds the agent to everything needed to run it autonomously: an environment, credentials, initial events, and an optional schedule.

type: "deployment"

id: string

Unique identifier for this deployment.



agent: [BetaManagedAgentsAgentReference](https://platform.claude.com/docs/en/api/http/beta/agents?version=2023-06-01) { type: "agent", id, version }

Reference to the agent this deployment runs, resolved to a concrete version.

type: "agent"

id: string



version: number

formatint32



archived\_at: string or null

Time the deployment was archived. Null if not archived.

formatdate-time



created\_at: string

Time the deployment was created.

formatdate-time

description: string or null

Description of what the deployment does.

environment\_id: string

ID of the `environment` where sessions run.



initial\_events: array of [BetaManagedAgentsDeploymentInitialEvent](https://platform.claude.com/docs/en/api/http/beta/deployments?version=2023-06-01)

Events sent to each session immediately after creation.

One of the following:



BetaManagedAgentsDeploymentUserMessageEvent object{ type: "user.message", content }

A user message sent to the session.



BetaManagedAgentsDeploymentUserDefineOutcomeEvent object{ type: "user.define\_outcome", description, rubric, max\_iterations }

An outcome the agent should work toward. The agent begins work on receipt.



BetaManagedAgentsDeploymentSystemMessageEvent object{ type: "system.message", content }

Privileged context for the accompanying turn and all subsequent turns, appended to the session's system context as a `role: "system"` turn rather than replacing the top-level system prompt.

type: "system.message"



content: array of [BetaManagedAgentsSystemContentBlock](https://platform.claude.com/docs/en/api/http/beta/sessions?version=2023-06-01) { type: "text", text }

System content blocks to append. Text-only.

type: "text"



text: string

The text content.

minLength1

metadata: map[string]

Arbitrary key-value metadata. Maximum 16 pairs.

name: string

Human-readable name.



paused\_reason: [BetaManagedAgentsDeploymentPausedReason](https://platform.claude.com/docs/en/api/http/beta/deployments?version=2023-06-01) or null

Why the deployment is `paused`. Non-null exactly when `status` is `paused`; null otherwise.

One of the following:



BetaManagedAgentsManualDeploymentPausedReason object{ type: "manual" }

The caller invoked the pause endpoint on the deployment.

type: "manual"



BetaManagedAgentsErrorDeploymentPausedReason object{ type: "error", error }

A scheduled fire recorded a failed run whose error auto-pauses the deployment.

type: "error"



error: [BetaManagedAgentsDeploymentPausedReasonError](https://platform.claude.com/docs/en/api/http/beta/deployments?version=2023-06-01)

The failed run's error.

One of the following:



resources: array of [BetaManagedAgentsSessionResourceConfig](https://platform.claude.com/docs/en/api/http/beta/deployments?version=2023-06-01)

Resources attached to sessions created from this deployment. Echoes the input minus write-only credentials.

One of the following:



BetaManagedAgentsGitHubRepositoryResourceConfig object{ type: "github\_repository", url, checkout, mount\_path }

A GitHub repository mounted into each session's container. The authorization token is write-only and never returned.



BetaManagedAgentsFileResourceConfig object{ type: "file", file\_id, mount\_path }

A file mounted into each session's container.

type: "file"

file\_id: string

ID of a previously uploaded file.

mount\_path: optional string or null

Mount path in the container. Defaults to `/mnt/session/uploads/<file_id>`.



BetaManagedAgentsMemoryStoreResourceConfig object{ type: "memory\_store", memory\_store\_id, access, instructions }

A memory store attached to each session created from this deployment.

type: "memory\_store"

memory\_store\_id: string

The memory store ID (memstore\_...). Must belong to the caller's organization and workspace.



access: optional "read\_write" or "read\_only" or null

Access mode for the mounted store. Defaults to `read_write`. `read_only` mounts the store as a read-only filesystem.

One of the following:

"read\_write"

"read\_only"

instructions: optional string or null

Per-attachment guidance for the agent on how to use this store. Rendered into the memory section of the system prompt. Max 4096 chars.



schedule: [BetaManagedAgentsSchedule](https://platform.claude.com/docs/en/api/http/beta/deployments?version=2023-06-01) { type: "cron", expression, timezone, 2 more } or null

Recurring cron schedule. Presence enables scheduled execution; null means manual-only. Includes computed timestamps (next fire times, last run) on the cron variant.

type: "cron"



expression: string

5-field POSIX cron expression: minute hour day-of-month month day-of-week (e.g., "0 9 \* \* 1-5" for weekdays at 9am). Day-of-week is 0-7 where 0 and 7 both mean Sunday. Extended cron syntax - seconds or year fields, and the special characters L, W, #, and ? - is not supported, nor are predefined shortcuts (@daily).

minLength1

maxLength256



timezone: string

IANA timezone identifier (e.g., "America/Los\_Angeles", "UTC").

minLength1



last\_run\_at: optional string or null

Time the most recent scheduled run actually started. Null until one completes; preserved after the deployment is archived. Manual runs do not update this.

formatdate-time

upcoming\_runs\_at: optional array of string

Up to 5 timestamps of upcoming cron occurrences. Non-empty for active and paused deployments (reflects what the schedule would do if unpaused); empty once the deployment is archived (`archived_at` set). Each fire is offset by a small per-schedule jitter, so a run will actually start at or shortly after its listed time.



status: [BetaManagedAgentsDeploymentStatus](https://platform.claude.com/docs/en/api/http/beta/deployments?version=2023-06-01)

Computed status of the deployment: `active` or `paused`. Archived deployments report `active` with `archived_at` set.

One of the following:

"active"

The deployment is active and can run sessions. Archived deployments also report this status; check `archived_at` to distinguish them.

"paused"

The deployment is paused. Autonomous triggers are suppressed; manual runs are still permitted.



updated\_at: string

Time the deployment was last updated.

formatdate-time

vault\_ids: array of string

Vault IDs supplying stored credentials for sessions created from this deployment.



budget: optional [BetaManagedAgentsBudgetLimit](https://platform.claude.com/docs/en/api/http/beta/sessions?version=2023-06-01) { type: "limit", max\_list\_cost } or null

Spend ceiling stamped onto each session created from this deployment. Absent when no budget is set.

type: "limit"



max\_list\_cost: [BetaMonetaryAmount](https://platform.claude.com/docs/en/api/http/beta?version=2023-06-01) { amount, currency }

Maximum list cost the session may accrue. List price is used regardless of any negotiated discount, so the cap fires at or before the actual charge.

amount: string

Amount in minor units of the currency, as an integer decimal string with no leading zeros: "2500" is $25.00 and "50" is fifty cents. A string rather than a number so no float rounding is ever applied.

currency: [BetaCurrency](https://platform.claude.com/docs/en/api/http/beta?version=2023-06-01)

Uppercase ISO-4217 currency code. `USD` is the only currency currently supported; the accepted set is closed and grows only when a new currency is priced.

Create Deployment

cURL

```
curl https://api.anthropic.com/v1/deployments \
    -H 'Content-Type: application/json' \
    -H 'anthropic-version: 2023-06-01' \
    -H 'anthropic-beta: managed-agents-2026-04-01' \
    -H "X-Api-Key: $ANTHROPIC_API_KEY" \
    -d '{
          "agent": "string",
          "environment_id": "x",
          "initial_events": [
            {
              "content": [
                {
                  "text": "Where is my order #1234?",
                  "type": "text"
                }
              ],
              "type": "user.message"
            }
          ],
          "name": "x",
          "schedule": {
            "expression": "0 9 * * 1-5",
            "timezone": "America/Los_Angeles",
            "type": "cron"
          }
        }'
```

Response 200



```
{
  "id": "depl_011CZkZcDH3vPqd7xnEfwTai",
  "agent": {
    "id": "agent_011CZkYpogX7uDKUyvBTophP",
    "type": "agent",
    "version": 1
  },
  "archived_at": null,
  "created_at": "2026-03-15T10:00:00Z",
  "description": "Compiles yesterday's orders into a report every weekday morning.",
  "environment_id": "env_011CZkZ9X2dpNyB7HsEFoRfW",
  "initial_events": [
    {
      "content": [
        {
          "text": "Compile yesterday's orders into report.md.",
          "type": "text"
        }
      ],
      "type": "user.message"
    }
  ],
  "metadata": {},
  "name": "Daily order report",
  "paused_reason": null,
  "resources": [],
  "schedule": {
    "expression": "0 9 * * 1-5",
    "timezone": "America/Los_Angeles",
    "type": "cron",
    "last_run_at": "2026-03-16T16:00:09Z",
    "upcoming_runs_at": [
      "2026-03-17T16:00:00Z",
      "2026-03-18T16:00:00Z"
    ]
  },
  "status": "active",
  "type": "deployment",
  "updated_at": "2026-03-15T10:00:00Z",
  "vault_ids": [
    "vlt_011CZkZDLs7fYzm1hXNPeRjv"
  ],
  "budget": {
    "max_list_cost": {
      "amount": "2500",
      "currency": "USD"
    },
    "type": "limit"
  }
}
```

##### Response examples

Response 200



```
{
  "id": "depl_011CZkZcDH3vPqd7xnEfwTai",
  "agent": {
    "id": "agent_011CZkYpogX7uDKUyvBTophP",
    "type": "agent",
    "version": 1
  },
  "archived_at": null,
  "created_at": "2026-03-15T10:00:00Z",
  "description": "Compiles yesterday's orders into a report every weekday morning.",
  "environment_id": "env_011CZkZ9X2dpNyB7HsEFoRfW",
  "initial_events": [
    {
      "content": [
        {
          "text": "Compile yesterday's orders into report.md.",
          "type": "text"
        }
      ],
      "type": "user.message"
    }
  ],
  "metadata": {},
  "name": "Daily order report",
  "paused_reason": null,
  "resources": [],
  "schedule": {
    "expression": "0 9 * * 1-5",
    "timezone": "America/Los_Angeles",
    "type": "cron",
    "last_run_at": "2026-03-16T16:00:09Z",
    "upcoming_runs_at": [
      "2026-03-17T16:00:00Z",
      "2026-03-18T16:00:00Z"
    ]
  },
  "status": "active",
  "type": "deployment",
  "updated_at": "2026-03-15T10:00:00Z",
  "vault_ids": [
    "vlt_011CZkZDLs7fYzm1hXNPeRjv"
  ],
  "budget": {
    "max_list_cost": {
      "amount": "2500",
      "currency": "USD"
    },
    "type": "limit"
  }
}
```

Create Deployment/

Response examples

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fhttp%2Fbeta%2Fdeployments%2Fcreate+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
