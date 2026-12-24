# List RBAC Role Permissions

List the permissions an RBAC Role grants.

GET/v1/organizations/rbac\_roles/{rbac\_role\_id}/permissions

API versionAPI version: 2023-06-01

LanguageLanguage: cURL



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/http/beta/organization/rbac_roles/permissions/list).

List the permissions an RBAC Role grants.

The RBAC Roles API is available to Claude Enterprise organizations only.

##### Path parameters

rbac\_role\_id: string

ID of the RBAC Role.

##### Query parameters



limit: optional number

Number of items to return per page.

Defaults to `20`. Ranges from `1` to `1000`.

default20

minimum1

maximum1000

page: optional string

Optionally set to the `next_page` token from the previous response.

##### Headers



"anthropic-version": optional string

The version of the Claude API you want to use.

Read more about versioning and our version history [here](https://platform.claude.com/docs/en/api/versioning?version=2023-06-01).

##### Returns



data: array of [BetaRBACRolePermission](https://platform.claude.com/docs/en/api/http/beta/organization/rbac_roles/permissions?version=2023-06-01) { type: "rbac\_role\_permission", action, resource }



type: "rbac\_role\_permission"

Object type.

For RBAC Role Permissions, this is always `"rbac_role_permission"`.

defaultrbac\_role\_permission



action: string

Action the permission grants on the resource.

The vocabulary follows the resource: an `organization` grant carries a
product-feature entitlement (for example `chat`), an admin-panel
permission entitlement (`permission_*`), or a blanket capability-access
mode — `capability_access_all` grants every product-feature entitlement,
and `capability_access_all_ga` grants the generally-available subset as
it stands at permission-check time; neither mode grants model-access
entitlements. A consumer enumerating a role's per-feature grants should
treat a blanket row as granting every product-feature entitlement it
covers, or it will under-report the role's effective access. A `connector_tool` grant carries
a tool-access action (`use` or `always_allow`); a `connector_scope` grant
carries the scope action `grant` (the role may receive the named OAuth
scope when tokens are minted for the connector); `connector` and
`all_connectors` grants carry a tool-access action, the scope action, or
an authentication-method action (`interactive` or `managed`).



resource: [BetaRBACOrganizationPermissionResource](https://platform.claude.com/docs/en/api/http/beta/organization/rbac_roles/permissions?version=2023-06-01) or [BetaRBACConnectorToolPermissionResource](https://platform.claude.com/docs/en/api/http/beta/organization/rbac_roles/permissions?version=2023-06-01) or [BetaRBACConnectorScopePermissionResource](https://platform.claude.com/docs/en/api/http/beta/organization/rbac_roles/permissions?version=2023-06-01) or 2 more

What the permission applies to.

A tagged union: `type` names the kind of resource and determines which
identifier fields are present.

One of the following:



BetaRBACOrganizationPermissionResource object{ type: "organization", organization\_id }



type: "organization"

Kind of resource the permission applies to.

defaultorganization

organization\_id: string

UUID of the organization the permission applies to.



BetaRBACConnectorToolPermissionResource object{ type: "connector\_tool", connector\_id, tool\_name }



type: "connector\_tool"

Kind of resource the permission applies to.

defaultconnector\_tool

connector\_id: string

ID of the connector the permission applies to.



tool\_name: string

Published name of the connector tool the permission applies to.

When the published name contains characters outside `[a-zA-Z0-9_-]` (or
collides with a reserved form), it is server-encoded into a stable
`{prefix}_{32-hex}` form — a shortened readable prefix of the name plus
a hash — from which the published name is not recoverable.



BetaRBACConnectorScopePermissionResource object{ type: "connector\_scope", connector\_id, scope }



type: "connector\_scope"

Kind of resource the permission applies to.

defaultconnector\_scope

connector\_id: string

ID of the connector the permission applies to.



scope: string

OAuth scope the permission names — the role may receive this scope when
tokens are minted for the connector.

Subject to the same encoding rule as `tool_name`: a scope containing
characters outside `[a-zA-Z0-9_-]` (or colliding with a reserved form)
appears server-encoded in a stable `{prefix}_{32-hex}` form. OAuth
scopes routinely contain `:` and `/`, so most appear encoded.



BetaRBACConnectorPermissionResource object{ type: "connector", connector\_id }



type: "connector"

Kind of resource the permission applies to.

defaultconnector

connector\_id: string

ID of the connector the permission applies to.



BetaRBACAllConnectorsPermissionResource object{ type: "all\_connectors" }



type: "all\_connectors"

Kind of resource the permission applies to.

defaultall\_connectors

has\_more: boolean

Indicates whether there are more results beyond this page.

next\_page: string or null

Opaque cursor for the next page. Pass as the `page` parameter on the next
request.

List RBAC Role Permissions

cURL

```
curl https://api.anthropic.com/v1/organizations/rbac_roles/$RBAC_ROLE_ID/permissions \
    -H 'anthropic-version: 2023-06-01' \
    -H "X-Api-Key: $ANTHROPIC_API_KEY"
```

Response 200



```
{
  "data": [
    {
      "action": "use",
      "resource": {
        "organization_id": "3c4f5e6d-7a8b-49c0-9d1e-2f3a4b5c6d7e",
        "type": "organization"
      },
      "type": "rbac_role_permission"
    }
  ],
  "has_more": true,
  "next_page": "eyJjdXJzb3IiOiAicmJhY19yb2xlXzAxIn0"
}
```

##### Response examples

Response 200



```
{
  "data": [
    {
      "action": "use",
      "resource": {
        "organization_id": "3c4f5e6d-7a8b-49c0-9d1e-2f3a4b5c6d7e",
        "type": "organization"
      },
      "type": "rbac_role_permission"
    }
  ],
  "has_more": true,
  "next_page": "eyJjdXJzb3IiOiAicmJhY19yb2xlXzAxIn0"
}
```

List RBAC Role Permissions/

Response examples

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fhttp%2Fbeta%2Forganization%2Frbac_roles%2Fpermissions%2Flist+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
