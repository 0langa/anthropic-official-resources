

Looking for a key to call Claude? You might not need one: see [Choose your path](https://platform.claude.com/docs/en/manage-claude/authentication) on the Authentication page. To create a key, see [Get your Claude API key](https://platform.claude.com/docs/en/get-api-key).

# API Keys

API versionAPI version: 2023-06-01

LanguageLanguage: cURL

StabilityStability: Beta



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/http/beta/organization/api_keys).

##### Endpoints

##### [List API Keys](https://platform.claude.com/docs/en/api/http/beta/organization/api_keys/list?version=2023-06-01)

GET/v1/organizations/api\_keys

##### [Retrieve API Key (Admin API)](https://platform.claude.com/docs/en/api/http/beta/organization/api_keys/retrieve?version=2023-06-01)

GET/v1/organizations/api\_keys/{api\_key\_id}

Retrieve information about a single API key in your organization, looked up by its ID. This Admin API endpoint requires an Admin API key, is intended for programmatic key management, and never returns the key's secret value. To view or create your own API keys, go to [API keys](https://platform.claude.com/keys/api-keys) in the Claude Console.

##### [Update API Key](https://platform.claude.com/docs/en/api/http/beta/organization/api_keys/update?version=2023-06-01)

POST/v1/organizations/api\_keys/{api\_key\_id}

##### Models



BetaAPIKey object{ type: "api\_key", id, created\_at, 8 more }



type: "api\_key"

Object type.

For API Keys, this is always `"api_key"`.

defaultapi\_key

id: string

ID of the API key.



created\_at: string

RFC 3339 datetime string indicating when the API Key was created.

formatdate-time



created\_by: [BetaAPIKeyCreatedBy](https://platform.claude.com/docs/en/api/http/beta/organization/api_keys?version=2023-06-01) { type, id } or null

The ID and type of the actor that created the API key, or `null` when the
creator is not recorded (legacy, workload-identity-federated, or
system-created keys).



type: "service\_account" or "user"

Type of the actor that created the object.

One of the following:

"service\_account"

"user"

id: string

ID of the actor that created the object.



expires\_at: string or null

RFC 3339 datetime string indicating when the API Key expires, or `null` if it never expires.

formatdate-time

name: string

Name of the API key.

partial\_key\_hint: string or null

Partially redacted hint for the API key.



principal: [BetaAPIKeyUserActor](https://platform.claude.com/docs/en/api/http/beta/organization/api_keys?version=2023-06-01) or [BetaAPIKeyServiceAccountActor](https://platform.claude.com/docs/en/api/http/beta/organization/api_keys?version=2023-06-01) or null

The principal the API key acts as (a User or a Service Account), or `null` if the API key is not bound to a principal.

One of the following:



BetaAPIKeyUserActor object{ type: "user\_actor", user\_id }



type: "user\_actor"

Principal type. Always `"user_actor"` for a User.

defaultuser\_actor

user\_id: string

ID of the User the API key acts as.



BetaAPIKeyServiceAccountActor object{ type: "service\_account\_actor", service\_account\_id }



type: "service\_account\_actor"

Principal type. Always `"service_account_actor"` for a Service Account.

defaultservice\_account\_actor

service\_account\_id: string

ID of the Service Account the API key acts as.



scope: [BetaAPIKeyOrganizationScope](https://platform.claude.com/docs/en/api/http/beta/organization/api_keys?version=2023-06-01) or [BetaAPIKeyWorkspaceScope](https://platform.claude.com/docs/en/api/http/beta/organization/api_keys?version=2023-06-01)

Where the API key belongs: its Workspace (`{"type": "workspace", "workspace_id": "wrkspc_..."}`, with the Workspace's real ID even when it is the organization's default Workspace), or the organization (`{"type": "organization"}`) for a principal-bound API key that has no Workspace.

One of the following:



BetaAPIKeyOrganizationScope object{ type: "organization" }



type: "organization"

Scope type. Always `"organization"`: the API key has no Workspace. Only a principal-bound API key can have this scope.

defaultorganization



BetaAPIKeyWorkspaceScope object{ type: "workspace", workspace\_id }



type: "workspace"

Scope type. Always `"workspace"`: the API key belongs to one Workspace.

defaultworkspace

workspace\_id: string

ID of the Workspace the API key belongs to. Unlike the deprecated top-level `workspace_id`, this is the Workspace's real ID even for the organization's default Workspace.



status: "active" or "archived" or "expired" or "inactive"

Status of the API key.

One of the following:

"active"

"archived"

"expired"

"inactive"



workspace\_id: string or null⁠Deprecated

Deprecated: use `scope` instead. ID of the Workspace associated with the API key, or `null` if the API key belongs to the default Workspace. Also `null` for a principal-bound API key that has no Workspace; `scope` tells the two apart.

Use `scope` instead. `workspace_id` is `null` both for an API key in the default Workspace and for a principal-bound API key that has no Workspace.



BetaAPIKeyCreatedBy object{ type, id }



type: "service\_account" or "user"

Type of the actor that created the object.

One of the following:

"service\_account"

"user"

id: string

ID of the actor that created the object.



BetaAPIKeyOrganizationScope object{ type: "organization" }



type: "organization"

Scope type. Always `"organization"`: the API key has no Workspace. Only a principal-bound API key can have this scope.

defaultorganization



BetaAPIKeyServiceAccountActor object{ type: "service\_account\_actor", service\_account\_id }



type: "service\_account\_actor"

Principal type. Always `"service_account_actor"` for a Service Account.

defaultservice\_account\_actor

service\_account\_id: string

ID of the Service Account the API key acts as.



BetaAPIKeyUserActor object{ type: "user\_actor", user\_id }



type: "user\_actor"

Principal type. Always `"user_actor"` for a User.

defaultuser\_actor

user\_id: string

ID of the User the API key acts as.



BetaAPIKeyWorkspaceScope object{ type: "workspace", workspace\_id }



type: "workspace"

Scope type. Always `"workspace"`: the API key belongs to one Workspace.

defaultworkspace

workspace\_id: string

ID of the Workspace the API key belongs to. Unlike the deprecated top-level `workspace_id`, this is the Workspace's real ID even for the organization's default Workspace.

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fhttp%2Fbeta%2Forganization%2Fapi_keys+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
