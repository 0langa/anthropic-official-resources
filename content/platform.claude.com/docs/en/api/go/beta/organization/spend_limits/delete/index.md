---
title: Delete Spend Limit
url: https://platform.claude.com/docs/en/api/go/beta/organization/spend_limits/delete
---

# Delete Spend Limit

`client.Beta.Organization.SpendLimits.Delete(ctx, spendLimitID) (*BetaOrganizationSpendLimitDeleteResponse, error)`

**DELETE** `/v1/organizations/spend_limits/{spend_limit_id}`

Delete a spend limit.

For a Claude Enterprise organization, this deletes a per-user override, and
the member falls back to any inherited spend limit at that period. Its
seat-tier, group, and organization-level rows cannot be deleted via this
endpoint. A Claude Console organization deletes its organization and
workspace limits, but not its `usage_tier` limit. Deleting organization and
workspace limits through the API is in an early access preview.

## Parameters

- `spendLimitID string` (path parameter)

  ID of the Spend Limit.

## Returns

- `type BetaOrganizationSpendLimitDeleteResponse`

  - `Type SpendLimitDeleted`

    default: spend_limit_deleted

  - `SpendLimitID string`

    ID of the deleted spend limit.

  - `ID string`

    **Deprecated**: Use `spend_limit_id` instead; `id` always has the same value.

## Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=go).

- `ErrorCodeSandboxEgressRestricted` (HTTP status 403, error code `sandbox_egress_restricted`)

  The request came from a Claude sandbox with restricted network access, which is not allowed to make this request. Send it from outside the sandbox, or from a sandbox with unrestricted network access.

- `ErrorCodeBetaSpendLimitsAdminAPIWritesNotEnabled` (HTTP status 403, error code `spend_limits_admin_api_writes_not_enabled`)

  The organization cannot retrieve, set or delete spend limits with an Admin API credential.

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
	spendLimit, err := client.Beta.Organization.SpendLimits.Delete(context.TODO(), "spend_limit_id")
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", spendLimit.ID)
}
```

### Response (200)

```json
{
  "id": "id",
  "spend_limit_id": "spend_limit_id",
  "type": "spend_limit_deleted"
}
```
