

Looking for a key to call Claude? You might not need one: see [Choose your path](https://platform.claude.com/docs/en/manage-claude/authentication) on the Authentication page. To create a key, see [Get your Claude API key](https://platform.claude.com/docs/en/get-api-key).

# List API Keys

$ ant beta:organization:api-keys list

GET/v1/organizations/api\_keys

API versionAPI version: 2023-06-01

StabilityStability: Beta

LanguageLanguage: CLI



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/cli/beta/organization/api_keys/list).

##### Parameters

--after-id: optional string⁠Query parameter

ID of the object to use as a cursor for pagination. When provided, returns the page of results immediately after this object.

--before-id: optional string⁠Query parameter

ID of the object to use as a cursor for pagination. When provided, returns the page of results immediately before this object.

--created-by-user-id: optional string⁠Query parameter

Filter by the ID of the User who created the object.



--limit: optional number⁠Query parameter

Number of items to return per page.

Defaults to `20`. Ranges from `1` to `1000`.

minimum1

maximum1000



--status: optional "active" or "archived" or "expired" or "inactive"⁠Query parameter

Filter by API key status.

One of the following:

"active"

"archived"

"expired"

"inactive"

--workspace-id: optional string⁠Query parameter

Filter by Workspace ID.

##### Returns



BetaListResponse\_ApiKey\_: object{ data, first\_id, has\_more, last\_id }



data: array of [BetaAPIKey](https://platform.claude.com/docs/en/api/cli/beta/organization/api_keys?version=2023-06-01) { type: "api\_key", id, created\_at, 8 more }



type: "api\_key"

Object type.

For API Keys, this is always `"api_key"`.

id: string

ID of the API key.



created\_at: string

RFC 3339 datetime string indicating when the API Key was created.

formatdate-time



created\_by: object{ type, id }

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

expires\_at: string

RFC 3339 datetime string indicating when the API Key expires, or `null` if it never expires.

formatdate-time

name: string

Name of the API key.

partial\_key\_hint: string

Partially redacted hint for the API key.



principal: [BetaAPIKeyUserActor](https://platform.claude.com/docs/en/api/cli/beta/organization/api_keys?version=2023-06-01) or [BetaAPIKeyServiceAccountActor](https://platform.claude.com/docs/en/api/cli/beta/organization/api_keys?version=2023-06-01)

The principal the API key acts as (a User or a Service Account), or `null` if the API key is not bound to a principal.

One of the following:



beta\_api\_key\_user\_actor: object{ type: "user\_actor", user\_id }

type: "user\_actor"

Principal type. Always `"user_actor"` for a User.

user\_id: string

ID of the User the API key acts as.



beta\_api\_key\_service\_account\_actor: object{ type: "service\_account\_actor", service\_account\_id }

type: "service\_account\_actor"

Principal type. Always `"service_account_actor"` for a Service Account.

service\_account\_id: string

ID of the Service Account the API key acts as.



scope: [BetaAPIKeyOrganizationScope](https://platform.claude.com/docs/en/api/cli/beta/organization/api_keys?version=2023-06-01) or [BetaAPIKeyWorkspaceScope](https://platform.claude.com/docs/en/api/cli/beta/organization/api_keys?version=2023-06-01)

Where the API key belongs: its Workspace (`{"type": "workspace", "workspace_id": "wrkspc_..."}`, with the Workspace's real ID even when it is the organization's default Workspace), or the organization (`{"type": "organization"}`) for a principal-bound API key that has no Workspace.

One of the following:



beta\_api\_key\_organization\_scope: object{ type: "organization" }

type: "organization"

Scope type. Always `"organization"`: the API key has no Workspace. Only a principal-bound API key can have this scope.



beta\_api\_key\_workspace\_scope: object{ type: "workspace", workspace\_id }

type: "workspace"

Scope type. Always `"workspace"`: the API key belongs to one Workspace.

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

workspace\_id: string⁠Deprecated

Deprecated: use `scope` instead. ID of the Workspace associated with the API key, or `null` if the API key belongs to the default Workspace. Also `null` for a principal-bound API key that has no Workspace; `scope` tells the two apart.

Use `scope` instead. `workspace_id` is `null` both for an API key in the default Workspace and for a principal-bound API key that has no Workspace.

first\_id: string

First ID in the `data` list. Can be used as the `before_id` for the previous page.

has\_more: boolean

Indicates if there are more results in the requested page direction.

last\_id: string

Last ID in the `data` list. Can be used as the `after_id` for the next page.

List API Keys

CLI

```
ant beta:organization:api-keys list \
  --api-key my-anthropic-api-key
```

Response 200



```
{
  "data": [
    {
      "id": "apikey_01BcDeFgHjKmNpQrStUvWxYz",
      "created_at": "2024-10-30T23:58:27.427722Z",
      "created_by": {
        "id": "user_01WxYzAbCdEfGhJkMnPqRsTu",
        "type": "user"
      },
      "expires_at": "2024-10-30T23:58:27.427722Z",
      "name": "Developer Key",
      "partial_key_hint": "sk-ant-api03-R2D...igAA",
      "principal": {
        "type": "user_actor",
        "user_id": "user_01WxYzAbCdEfGhJkMnPqRsTu"
      },
      "scope": {
        "type": "workspace",
        "workspace_id": "wrkspc_01AbCdEfGhJkLmNpQrStUvWx"
      },
      "status": "active",
      "type": "api_key",
      "workspace_id": "wrkspc_01AbCdEfGhJkLmNpQrStUvWx"
    }
  ],
  "first_id": "first_id",
  "has_more": true,
  "last_id": "last_id"
}
```

##### Response examples

Response 200



```
{
  "data": [
    {
      "id": "apikey_01BcDeFgHjKmNpQrStUvWxYz",
      "created_at": "2024-10-30T23:58:27.427722Z",
      "created_by": {
        "id": "user_01WxYzAbCdEfGhJkMnPqRsTu",
        "type": "user"
      },
      "expires_at": "2024-10-30T23:58:27.427722Z",
      "name": "Developer Key",
      "partial_key_hint": "sk-ant-api03-R2D...igAA",
      "principal": {
        "type": "user_actor",
        "user_id": "user_01WxYzAbCdEfGhJkMnPqRsTu"
      },
      "scope": {
        "type": "workspace",
        "workspace_id": "wrkspc_01AbCdEfGhJkLmNpQrStUvWx"
      },
      "status": "active",
      "type": "api_key",
      "workspace_id": "wrkspc_01AbCdEfGhJkLmNpQrStUvWx"
    }
  ],
  "first_id": "first_id",
  "has_more": true,
  "last_id": "last_id"
}
```

List API Keys/

Response examples

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fcli%2Fbeta%2Forganization%2Fapi_keys%2Flist+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
