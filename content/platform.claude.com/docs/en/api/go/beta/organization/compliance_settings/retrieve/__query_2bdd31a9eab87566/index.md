# Get Compliance Settings

Retrieve your organization's Compliance Settings.

client.Beta.Organization.ComplianceSettings.Get(ctx) (\*[BetaComplianceSettings](https://platform.claude.com/docs/en/api/go/beta/organization/compliance_settings?version=2023-06-01), error)

GET/v1/organizations/compliance\_settings

API versionAPI version: 2023-06-01

StabilityStability: Beta

LanguageLanguage: Go



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/go/beta/organization/compliance_settings/retrieve).

Retrieve your organization's Compliance Settings.

Compliance Settings is a singleton resource: there is exactly one per
organization, addressed without an identifier. The `state` field reflects
whether the Compliance API is enabled. An organization with a parent
organization reads the state inherited from the parent's configuration.

##### Returns



type BetaComplianceSettings struct { Type: "compliance\_settings"; State }



Type ComplianceSettings

defaultcompliance\_settings



State [BetaComplianceSettingsStateUnion](https://platform.claude.com/docs/en/api/go/beta/organization/compliance_settings?version=2023-06-01)

Whether the Compliance API is enabled for this organization.

One of the following:



type BetaComplianceSettingsStateEnabled struct { Type: "enabled" }



Type Enabled

defaultenabled



type BetaComplianceSettingsStateDisabled struct { Type: "disabled" }



Type Disabled

defaultdisabled

Get Compliance Settings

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
	betaComplianceSettings, err := client.Beta.Organization.ComplianceSettings.Get(context.TODO())
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", betaComplianceSettings.State)
}
```

Response 200



```
{
  "state": {
    "type": "enabled"
  },
  "type": "compliance_settings"
}
```

##### Response examples

Response 200



```
{
  "state": {
    "type": "enabled"
  },
  "type": "compliance_settings"
}
```

Get Compliance Settings/

Response examples

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fgo%2Fbeta%2Forganization%2Fcompliance_settings%2Fretrieve+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
