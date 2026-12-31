# Validate External Key

Validate an external key config against the customer's KMS.

client.Beta.Organization.ExternalKeys.Validate(ctx, externalKeyID) (\*[BetaOrganizationExternalKeyValidateResponse](https://platform.claude.com/docs/en/api/go/beta/organization/external_keys?version=2023-06-01), error)

POST/v1/organizations/external\_keys/{external\_key\_id}/validate

API versionAPI version: 2023-06-01

StabilityStability: Beta

LanguageLanguage: Go



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/go/beta/organization/external_keys/validate).

Validate an external key config against the customer's KMS.

Anthropic performs an encrypt/decrypt roundtrip against the configured
KMS key and waits up to 30 seconds for the result. The response status is
`success` if the roundtrip succeeded, or `failure` with an error
message if it failed or timed out.

##### Parameters



externalKeyID string⁠Path parameter

ID of the External Key.

maxLength2048

##### Returns



type BetaOrganizationExternalKeyValidateResponse struct { Type: "external\_key\_validation"; Error; Status }

Result of a validation roundtrip against the customer's KMS.

HTTP 200 for both outcomes — the operation completed; `status` says
whether the key works.



Type ExternalKeyValidation

defaultexternal\_key\_validation

Error string

Error message when status is `failure`. Null otherwise.



Status BetaOrganizationExternalKeyValidateResponseStatus

`success` — encrypt/decrypt roundtrip succeeded. `failure` — the roundtrip failed or timed out; see `error`.

One of the following:

const BetaOrganizationExternalKeyValidateResponseStatusFailure BetaOrganizationExternalKeyValidateResponseStatus = "failure"

const BetaOrganizationExternalKeyValidateResponseStatusSuccess BetaOrganizationExternalKeyValidateResponseStatus = "success"

Validate External Key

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
	response, err := client.Beta.Organization.ExternalKeys.Validate(context.TODO(), "external_key_id")
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", response.Error)
}
```

Response 200



```
{
  "error": "error",
  "status": "failure",
  "type": "external_key_validation"
}
```

##### Response examples

Response 200



```
{
  "error": "error",
  "status": "failure",
  "type": "external_key_validation"
}
```

Validate External Key/

Response examples

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fgo%2Fbeta%2Forganization%2Fexternal_keys%2Fvalidate+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
