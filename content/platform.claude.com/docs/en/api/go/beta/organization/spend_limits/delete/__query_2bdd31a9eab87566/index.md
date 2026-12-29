# Delete Spend Limit

Delete a spend limit.

client.Beta.Organization.SpendLimits.Delete(ctx, spendLimitID) (\*[BetaOrganizationSpendLimitDeleteResponse](https://platform.claude.com/docs/en/api/go/beta/organization/spend_limits?version=2023-06-01), error)

DELETE/v1/organizations/spend\_limits/{spend\_limit\_id}

API versionAPI version: 2023-06-01

LanguageLanguage: Go



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/go/beta/organization/spend_limits/delete).

Delete a spend limit.

For a Claude Enterprise organization, this deletes a per-user override, and
the member falls back to any inherited spend limit at that period. Its
seat-tier, group, and organization-level rows cannot be deleted via this
endpoint. A Claude Console organization deletes its organization and
workspace limits, but not its `usage_tier` limit. Deleting organization and
workspace limits through the API is in an early access preview.

##### Parameters

spendLimitID string⁠Path parameter

ID of the Spend Limit.

##### Returns



type BetaOrganizationSpendLimitDeleteResponse struct { Type: "spend\_limit\_deleted"; ID }



Type SpendLimitDeleted

defaultspend\_limit\_deleted

ID string

Delete Spend Limit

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
	spendLimit, err := client.Beta.Organization.SpendLimits.Delete(context.TODO(), "spend_limit_id")
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", spendLimit.ID)
}
```

Response 200



```
{
  "id": "id",
  "type": "spend_limit_deleted"
}
```

##### Response examples

Response 200



```
{
  "id": "id",
  "type": "spend_limit_deleted"
}
```

Delete Spend Limit/

Response examples

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fgo%2Fbeta%2Forganization%2Fspend_limits%2Fdelete+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
