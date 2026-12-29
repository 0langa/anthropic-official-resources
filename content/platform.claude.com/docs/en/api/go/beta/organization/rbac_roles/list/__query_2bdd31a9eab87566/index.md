# List RBAC Roles

List RBAC Roles in the organization.

client.Beta.Organization.RBACRoles.List(ctx, query) (\*PageCursor[[BetaRBACRole](https://platform.claude.com/docs/en/api/go/beta/organization/rbac_roles?version=2023-06-01)], error)

GET/v1/organizations/rbac\_roles

API versionAPI version: 2023-06-01

LanguageLanguage: Go



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/go/beta/organization/rbac_roles/list).

List RBAC Roles in the organization.

The RBAC Roles API is available to Claude Enterprise organizations only.

##### Parameters



query BetaOrganizationRBACRoleListParams



Limit param.Opt[int64] OptionalQuery parameter

Number of items to return per page.

Defaults to `20`. Ranges from `1` to `1000`.

minimum1

maximum1000

Page param.Opt[string] OptionalQuery parameter

Optionally set to the `next_page` token from the previous response.

##### Returns



type BetaRBACRole struct { Type: "rbac\_role"; ID; CreatedAt; /\* 3 more \*/ }



Type RBACRole

Object type.

For RBAC Roles, this is always `"rbac_role"`.

defaultrbac\_role

ID string

ID of the RBAC Role.



CreatedAt Time

RFC 3339 datetime string indicating when the RBAC Role was created.

formatdate-time

DisplayName string

Name of the RBAC Role. For a role created by Anthropic, this name can differ from the label claude.ai shows, and Anthropic may change the name. To keep a lasting reference to a role, store its `id`.



UpdatedAt Time

RFC 3339 datetime string indicating when the RBAC Role was last updated.

formatdate-time



Name string⁠Deprecated

Deprecated: use `display_name` instead. Name of the RBAC Role; always the same value as `display_name`.

Use `display_name` instead; `name` always has the same value.

List RBAC Roles

Go

```
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go"
	"github.com/anthropics/anthropic-sdk-go/option"
)

func main() {
	client := anthropic.NewClient(
		option.WithAPIKey("my-anthropic-api-key"),
	)
	page, err := client.Beta.Organization.RBACRoles.List(context.TODO(), anthropic.BetaOrganizationRBACRoleListParams{})
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", page)
}
```

Response 200



```
{
  "data": [
    {
      "id": "rbac_role_016J8xVtKpDq3Wy9ZmN2hR4s",
      "created_at": "2024-10-30T23:58:27.427722Z",
      "display_name": "Project Editor",
      "name": "Project Editor",
      "type": "rbac_role",
      "updated_at": "2024-10-30T23:58:27.427722Z"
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
      "id": "rbac_role_016J8xVtKpDq3Wy9ZmN2hR4s",
      "created_at": "2024-10-30T23:58:27.427722Z",
      "display_name": "Project Editor",
      "name": "Project Editor",
      "type": "rbac_role",
      "updated_at": "2024-10-30T23:58:27.427722Z"
    }
  ],
  "has_more": true,
  "next_page": "eyJjdXJzb3IiOiAicmJhY19yb2xlXzAxIn0"
}
```

List RBAC Roles/

Response examples

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fgo%2Fbeta%2Forganization%2Frbac_roles%2Flist+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
