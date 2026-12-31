---
title: Get Invite
url: https://platform.claude.com/docs/en/api/go/beta/organization/invites/retrieve
---

# Get Invite

`client.Beta.Organization.Invites.Get(ctx, inviteID) (*BetaOrganizationInvite, error)`

**GET** `/v1/organizations/invites/{invite_id}`

Retrieve an invite by ID.

## Parameters

- `inviteID string` (path parameter)

  ID of the Invite.

## Returns

- `type BetaOrganizationInvite`

  - `Type Invite`

    Object type.

    For Invites, this is always `"invite"`.

    default: invite

  - `ID string`

    ID of the Invite.

  - `AcceptedAt Time`

    RFC 3339 datetime string indicating when the Invite was accepted, or null.

    format: date-time

  - `Email string`

    Email of the User being invited.

  - `ExpiresAt Time`

    RFC 3339 datetime string indicating when the Invite expires.

    format: date-time

  - `InvitedAt Time`

    RFC 3339 datetime string indicating when the Invite was created.

    format: date-time

  - `RBACGroupIDs []string`

    RBAC group IDs recorded on the Invite (Claude Enterprise organizations), to be assigned to the User when the Invite is accepted. `[]` when none.

  - `Role BetaOrganizationRole`

    Organization role of the User.

    - `const BetaOrganizationRoleAdmin BetaOrganizationRole = "admin"`

    - `const BetaOrganizationRoleBilling BetaOrganizationRole = "billing"`

    - `const BetaOrganizationRoleClaudeCodeUser BetaOrganizationRole = "claude_code_user"`

    - `const BetaOrganizationRoleDeveloper BetaOrganizationRole = "developer"`

    - `const BetaOrganizationRoleManaged BetaOrganizationRole = "managed"`

    - `const BetaOrganizationRoleMembershipAdmin BetaOrganizationRole = "membership_admin"`

    - `const BetaOrganizationRoleOwner BetaOrganizationRole = "owner"`

    - `const BetaOrganizationRolePrimaryOwner BetaOrganizationRole = "primary_owner"`

    - `const BetaOrganizationRoleUser BetaOrganizationRole = "user"`

  - `Status BetaOrganizationInviteStatus`

    Status of the Invite.

    - `const BetaOrganizationInviteStatusAccepted BetaOrganizationInviteStatus = "accepted"`

    - `const BetaOrganizationInviteStatusDeleted BetaOrganizationInviteStatus = "deleted"`

    - `const BetaOrganizationInviteStatusExpired BetaOrganizationInviteStatus = "expired"`

    - `const BetaOrganizationInviteStatusPending BetaOrganizationInviteStatus = "pending"`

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
	betaOrganizationInvite, err := client.Beta.Organization.Invites.Get(context.TODO(), "invite_id")
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", betaOrganizationInvite.ID)
}
```

### Response (200)

```json
{
  "id": "invite_015gWxCN9Hfg2QhZwTK7Mdeu",
  "accepted_at": "2019-12-27T18:11:19.117Z",
  "email": "user@example.com",
  "expires_at": "2024-11-20T23:58:27.427722Z",
  "invited_at": "2024-10-30T23:58:27.427722Z",
  "rbac_group_ids": [
    "string"
  ],
  "role": "admin",
  "status": "pending",
  "type": "invite"
}
```
