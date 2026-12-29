# Add RBAC Group Member

Add a User to an RBAC Group. Membership of groups provisioned by an identity provider (source type `"scim"`) cannot be modified via the API while an organization in the tenant uses SCIM provisioning.

client.Beta.Organization.RBACGroups.Members.Add(ctx, rbacGroupID, body) (\*[BetaRBACGroupMember](https://platform.claude.com/docs/en/api/go/beta/organization/rbac_groups/members?version=2023-06-01), error)

POST/v1/organizations/rbac\_groups/{rbac\_group\_id}/members

API versionAPI version: 2023-06-01

LanguageLanguage: Go



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/go/beta/organization/rbac_groups/members/add).

Add a User to an RBAC Group. Membership of groups provisioned by an identity provider (source type `"scim"`) cannot be modified via the API while an organization in the tenant uses SCIM provisioning.

The RBAC Groups API is available to Claude Enterprise organizations only.

##### Parameters

rbacGroupID string⁠Path parameter

ID of the RBAC Group.



body BetaOrganizationRBACGroupMemberAddParams

UserID string

ID of the User.

##### Returns



type BetaRBACGroupMember struct { Type: "rbac\_group\_member"; CreatedAt; Email; /\* 2 more \*/ }



Type RBACGroupMember

Object type.

For RBAC Group Members, this is always `"rbac_group_member"`.

defaultrbac\_group\_member



CreatedAt Time

RFC 3339 timestamp of when the User was added to the RBAC Group.

formatdate-time

Email string

Email of the User.

RBACGroupID string

ID of the RBAC Group.

UserID string

ID of the User.

Add RBAC Group Member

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
	betaRBACGroupMember, err := client.Beta.Organization.RBACGroups.Members.Add(
		context.TODO(),
		"rbac_group_id",
		anthropic.BetaOrganizationRBACGroupMemberAddParams{
			UserID: "user_01WxYzAbCdEfGhJkMnPqRsTu",
		},
	)
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", betaRBACGroupMember.RBACGroupID)
}
```

Response 200



```
{
  "created_at": "2024-10-30T23:58:27.427722Z",
  "email": "user@emaildomain.com",
  "group_id": "rbac_group_012rppKaSVsmTo6NqRDXQXNF",
  "rbac_group_id": "rbac_group_012rppKaSVsmTo6NqRDXQXNF",
  "type": "rbac_group_member",
  "user_id": "user_01WxYzAbCdEfGhJkMnPqRsTu"
}
```

##### Response examples

Response 200



```
{
  "created_at": "2024-10-30T23:58:27.427722Z",
  "email": "user@emaildomain.com",
  "group_id": "rbac_group_012rppKaSVsmTo6NqRDXQXNF",
  "rbac_group_id": "rbac_group_012rppKaSVsmTo6NqRDXQXNF",
  "type": "rbac_group_member",
  "user_id": "user_01WxYzAbCdEfGhJkMnPqRsTu"
}
```

Add RBAC Group Member/

Response examples

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fgo%2Fbeta%2Forganization%2Frbac_groups%2Fmembers%2Fadd+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
