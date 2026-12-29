# List RBAC Group Members

List members of an RBAC Group.

client.Beta.Organization.RBACGroups.Members.List(ctx, rbacGroupID, query) (\*PageCursor[[BetaRBACGroupMember](https://platform.claude.com/docs/en/api/go/beta/organization/rbac_groups/members?version=2023-06-01)], error)

GET/v1/organizations/rbac\_groups/{rbac\_group\_id}/members

API versionAPI version: 2023-06-01

LanguageLanguage: Go



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/go/beta/organization/rbac_groups/members/list).

List members of an RBAC Group.

The RBAC Groups API is available to Claude Enterprise organizations only.

##### Parameters

rbacGroupID string⁠Path parameter

ID of the RBAC Group.



query BetaOrganizationRBACGroupMemberListParams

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

List RBAC Group Members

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
	page, err := client.Beta.Organization.RBACGroups.Members.List(
		context.TODO(),
		"rbac_group_id",
		anthropic.BetaOrganizationRBACGroupMemberListParams{},
	)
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
      "created_at": "2024-10-30T23:58:27.427722Z",
      "email": "user@emaildomain.com",
      "group_id": "rbac_group_012rppKaSVsmTo6NqRDXQXNF",
      "rbac_group_id": "rbac_group_012rppKaSVsmTo6NqRDXQXNF",
      "type": "rbac_group_member",
      "user_id": "user_01WxYzAbCdEfGhJkMnPqRsTu"
    }
  ],
  "has_more": false,
  "next_page": "eyJjdXJzb3IiOiAicmJhY19ncm91cF8wMSJ9"
}
```

##### Response examples

Response 200



```
{
  "data": [
    {
      "created_at": "2024-10-30T23:58:27.427722Z",
      "email": "user@emaildomain.com",
      "group_id": "rbac_group_012rppKaSVsmTo6NqRDXQXNF",
      "rbac_group_id": "rbac_group_012rppKaSVsmTo6NqRDXQXNF",
      "type": "rbac_group_member",
      "user_id": "user_01WxYzAbCdEfGhJkMnPqRsTu"
    }
  ],
  "has_more": false,
  "next_page": "eyJjdXJzb3IiOiAicmJhY19ncm91cF8wMSJ9"
}
```

List RBAC Group Members/

Response examples

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fgo%2Fbeta%2Forganization%2Frbac_groups%2Fmembers%2Flist+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
