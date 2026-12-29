# Delete RBAC Group

Delete an RBAC Group. Groups provisioned by an identity provider (source type `"scim"`) cannot be deleted via the API while an organization in the tenant uses SCIM provisioning.

client.Beta.Organization.RBACGroups.Delete(ctx, rbacGroupID) (\*[BetaOrganizationRBACGroupDeleteResponse](https://platform.claude.com/docs/en/api/go/beta/organization/rbac_groups?version=2023-06-01), error)

DELETE/v1/organizations/rbac\_groups/{rbac\_group\_id}

API versionAPI version: 2023-06-01

LanguageLanguage: Go



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/go/beta/organization/rbac_groups/delete).

Delete an RBAC Group. Groups provisioned by an identity provider (source type `"scim"`) cannot be deleted via the API while an organization in the tenant uses SCIM provisioning.

The RBAC Groups API is available to Claude Enterprise organizations only.

##### Parameters

rbacGroupID string⁠Path parameter

ID of the RBAC Group.

##### Returns



type BetaOrganizationRBACGroupDeleteResponse struct { Type: "rbac\_group\_deleted"; ID }



Type RBACGroupDeleted

Deleted object type.

For RBAC Groups, this is always `"rbac_group_deleted"`.

defaultrbac\_group\_deleted

ID string

ID of the RBAC Group.

Delete RBAC Group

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
	rbacGroup, err := client.Beta.Organization.RBACGroups.Delete(context.TODO(), "rbac_group_id")
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", rbacGroup.ID)
}
```

Response 200



```
{
  "id": "rbac_group_012rppKaSVsmTo6NqRDXQXNF",
  "type": "rbac_group_deleted"
}
```

##### Response examples

Response 200



```
{
  "id": "rbac_group_012rppKaSVsmTo6NqRDXQXNF",
  "type": "rbac_group_deleted"
}
```

Delete RBAC Group/

Response examples

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fgo%2Fbeta%2Forganization%2Frbac_groups%2Fdelete+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
