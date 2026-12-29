# Remove RBAC Group Member

Remove a User from an RBAC Group. Membership of groups provisioned by an identity provider (source type `"scim"`) cannot be modified via the API while an organization in the tenant uses SCIM provisioning.

client.Beta.Organization.RBACGroups.Members.Remove(ctx, userID, body) (\*[BetaOrganizationRBACGroupMemberRemoveResponse](https://platform.claude.com/docs/en/api/go/beta/organization/rbac_groups/members?version=2023-06-01), error)

DELETE/v1/organizations/rbac\_groups/{rbac\_group\_id}/members/{user\_id}

API versionAPI version: 2023-06-01

LanguageLanguage: Go



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/go/beta/organization/rbac_groups/members/remove).

Remove a User from an RBAC Group. Membership of groups provisioned by an identity provider (source type `"scim"`) cannot be modified via the API while an organization in the tenant uses SCIM provisioning.

The RBAC Groups API is available to Claude Enterprise organizations only.

##### Parameters

userID string⁠Path parameter

ID of the User.



body BetaOrganizationRBACGroupMemberRemoveParams

RBACGroupID string⁠Path parameter

ID of the RBAC Group.

##### Returns



type BetaOrganizationRBACGroupMemberRemoveResponse struct { Type: "rbac\_group\_member\_deleted"; RBACGroupID; UserID }



Type RBACGroupMemberDeleted

Deleted object type. For RBAC Group Members, this is always `"rbac_group_member_deleted"`.

defaultrbac\_group\_member\_deleted

RBACGroupID string

ID of the RBAC Group.

UserID string

ID of the User.

Remove RBAC Group Member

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
	member, err := client.Beta.Organization.RBACGroups.Members.Remove(
		context.TODO(),
		"user_id",
		anthropic.BetaOrganizationRBACGroupMemberRemoveParams{
			RBACGroupID: "rbac_group_id",
		},
	)
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", member.RBACGroupID)
}
```

Response 200



```
{
  "group_id": "rbac_group_012rppKaSVsmTo6NqRDXQXNF",
  "rbac_group_id": "rbac_group_012rppKaSVsmTo6NqRDXQXNF",
  "type": "rbac_group_member_deleted",
  "user_id": "user_01WxYzAbCdEfGhJkMnPqRsTu"
}
```

##### Response examples

Response 200



```
{
  "group_id": "rbac_group_012rppKaSVsmTo6NqRDXQXNF",
  "rbac_group_id": "rbac_group_012rppKaSVsmTo6NqRDXQXNF",
  "type": "rbac_group_member_deleted",
  "user_id": "user_01WxYzAbCdEfGhJkMnPqRsTu"
}
```

Remove RBAC Group Member/

Response examples

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fgo%2Fbeta%2Forganization%2Frbac_groups%2Fmembers%2Fremove+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
