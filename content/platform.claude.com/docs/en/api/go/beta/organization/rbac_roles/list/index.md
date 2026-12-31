---
title: List RBAC Roles
url: https://platform.claude.com/docs/en/api/go/beta/organization/rbac_roles/list
---

# List RBAC Roles

`client.Beta.Organization.RBACRoles.List(ctx, query) (*PageCursor[BetaRBACRole], error)`

**GET** `/v1/organizations/rbac_roles`

List RBAC Roles in the organization.

The RBAC Roles API is available to Claude Enterprise organizations only.

## Parameters

- `query BetaOrganizationRBACRoleListParams`

  - `Limit param.Opt[int64] Optional` (query parameter)

    Number of items to return per page.

    Defaults to `20`. Ranges from `1` to `1000`.

    minimum: 1, maximum: 1000

  - `Page param.Opt[string] Optional` (query parameter)

    Optionally set to the `next_page` token from the previous response.

## Returns

- `type BetaRBACRole`

  - `Type RBACRole`

    Object type.

    For RBAC Roles, this is always `"rbac_role"`.

    default: rbac_role

  - `ID string`

    ID of the RBAC Role.

  - `CreatedAt Time`

    RFC 3339 datetime string indicating when the RBAC Role was created.

    format: date-time

  - `DisplayName string`

    Name of the RBAC Role. For a built-in role, this is Anthropic's name for the access that the role grants. Anthropic may change this name, so to keep a lasting reference to a role, store its `id`.

  - `Source BetaRBACRoleSourceUnion`

    Whether the RBAC Role is built-in or custom. More values of `type` may be added, so do not treat every role that is not `built_in` as `custom`.

    - `type BetaRBACRoleSourceBuiltIn`

      - `Type BuiltIn`

        Anthropic provisions the RBAC Role, and the organization's administrators cannot change or delete it.

        default: built_in

    - `type BetaRBACRoleSourceCustom`

      - `Type Custom`

        The organization's administrators can change and delete the RBAC Role.

        default: custom

  - `UpdatedAt Time`

    RFC 3339 datetime string indicating when the RBAC Role was last updated.

    format: date-time

## Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=go).

- `ErrorCodeOrganizationTypeNotSupported` (HTTP status 400, error code `organization_type_not_supported`)

  The endpoint does not support the organization's type. Each endpoint's description says which organization types it supports.

- `ErrorCodeParentOrganizationRequired` (HTTP status 400, error code `parent_organization_required`)

  The endpoint serves only organizations that belong to a parent organization, and this organization belongs to none.

## Example

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/option"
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

### Response (200)

```json
{
  "data": [
    {
      "id": "rbac_role_016J8xVtKpDq3Wy9ZmN2hR4s",
      "created_at": "2024-10-30T23:58:27.427722Z",
      "display_name": "Project Editor",
      "source": {
        "type": "built_in"
      },
      "type": "rbac_role",
      "updated_at": "2024-10-30T23:58:27.427722Z"
    }
  ],
  "has_more": true,
  "next_page": "eyJjdXJzb3IiOiAicmJhY19yb2xlXzAxIn0"
}
```
