# Delete External Key

Delete an external key config.

client.Beta.Organization.ExternalKeys.Delete(ctx, externalKeyID) (\*[BetaOrganizationExternalKeyDeleteResponse](https://platform.claude.com/docs/en/api/go/beta/organization/external_keys?version=2023-06-01), error)

DELETE/v1/organizations/external\_keys/{external\_key\_id}

API versionAPI version: 2023-06-01

StabilityStability: Beta

LanguageLanguage: Go



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/go/beta/organization/external_keys/delete).

Delete an external key config.

The request is rejected if any workspace still references this config.

##### Parameters



externalKeyID string⁠Path parameter

ID of the External Key.

maxLength2048

##### Returns



type BetaOrganizationExternalKeyDeleteResponse struct { Type: "external\_key\_deleted"; ID }



Type ExternalKeyDeleted

defaultexternal\_key\_deleted

ID string

ID of the deleted External Key.

Delete External Key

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
	externalKey, err := client.Beta.Organization.ExternalKeys.Delete(context.TODO(), "external_key_id")
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", externalKey.ID)
}
```

Response 200



```
{
  "id": "ekey_01AbCdEfGhIjKlMnOpQrStUv",
  "type": "external_key_deleted"
}
```

##### Response examples

Response 200



```
{
  "id": "ekey_01AbCdEfGhIjKlMnOpQrStUv",
  "type": "external_key_deleted"
}
```

Delete External Key/

Response examples

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fgo%2Fbeta%2Forganization%2Fexternal_keys%2Fdelete+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
