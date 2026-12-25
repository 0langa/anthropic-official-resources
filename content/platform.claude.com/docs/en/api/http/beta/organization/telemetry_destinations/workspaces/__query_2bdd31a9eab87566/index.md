# Workspaces

API versionAPI version: 2023-06-01

LanguageLanguage: cURL



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/http/beta/organization/telemetry_destinations/workspaces).

##### Endpoints

##### [List Telemetry Destination Workspaces](https://platform.claude.com/docs/en/api/http/beta/organization/telemetry_destinations/workspaces/list?version=2023-06-01)

GET/v1/organizations/telemetry\_destinations/{destination\_id}/workspaces

Requires `anthropic-beta: telemetry-destinations-2026-08-11`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

List the workspaces on a destination's workspace list, newest entry first.

##### [Add a Telemetry Destination Workspace](https://platform.claude.com/docs/en/api/http/beta/organization/telemetry_destinations/workspaces/add?version=2023-06-01)

POST/v1/organizations/telemetry\_destinations/{destination\_id}/workspaces/{workspace\_id}

Requires `anthropic-beta: telemetry-destinations-2026-08-11`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

Add one workspace to a destination's workspace list.

##### [Remove a Telemetry Destination Workspace](https://platform.claude.com/docs/en/api/http/beta/organization/telemetry_destinations/workspaces/remove?version=2023-06-01)

DELETE/v1/organizations/telemetry\_destinations/{destination\_id}/workspaces/{workspace\_id}

Requires `anthropic-beta: telemetry-destinations-2026-08-11`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

Remove one workspace from a destination's workspace list.

##### Models



BetaDeletedTelemetryDestinationWorkspace object{ type: "telemetry\_destination\_workspace\_deleted", telemetry\_destination\_id, workspace\_id }

Confirmation that a workspace was removed from a destination's list.

type: "telemetry\_destination\_workspace\_deleted"

telemetry\_destination\_id: string

ID of the telemetry destination (`tdst_...`).

workspace\_id: string

ID of the workspace that was removed (`wrkspc_...`).



BetaTelemetryDestinationWorkspace object{ type: "telemetry\_destination\_workspace", created\_at, telemetry\_destination\_id, workspace\_id }

A workspace on a telemetry destination's workspace list.

Under `include`, the destination covers the workspace. Under `exclude`, the destination covers every workspace except this one. The entry doesn't have an `id`. Its `telemetry_destination_id` and `workspace_id` together identify it.

type: "telemetry\_destination\_workspace"



created\_at: string

Time the workspace was added to the list.

formatdate-time

telemetry\_destination\_id: string

ID of the telemetry destination (`tdst_...`).

workspace\_id: string

ID of the workspace (`wrkspc_...`).

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fhttp%2Fbeta%2Forganization%2Ftelemetry_destinations%2Fworkspaces+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
