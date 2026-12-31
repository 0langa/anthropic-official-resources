# Update Compliance Settings

Update your organization's Compliance Settings.

client.Beta.Organization.ComplianceSettings.Update(ctx, body) (\*[BetaComplianceSettings](https://platform.claude.com/docs/en/api/go/beta/organization/compliance_settings?version=2023-06-01), error)

POST/v1/organizations/compliance\_settings

API versionAPI version: 2023-06-01

StabilityStability: Beta

LanguageLanguage: Go



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/go/beta/organization/compliance_settings/update).

Update your organization's Compliance Settings.

Setting `state` to `enabled` turns on the Compliance API and begins
capturing organization activity events. Setting it to `disabled` turns
both off. `state` reflects whether the Compliance API is enabled.

A request that sets `state` to its current value succeeds and leaves the
resource unchanged. A `disabled` request stays in effect until a later
`enabled` request or the organization's next provisioning action that
enables Access Transparency: enabling Access Transparency also enables
the Compliance API, which serves its activity events, so such
provisioning (including re-runs) re-enables the Compliance API even
after a `disabled` request. Automated provisioning never disables
compliance settings.

##### Parameters



body BetaOrganizationComplianceSettingUpdateParams

State [BetaComplianceSettingsStateParamUnion](https://platform.claude.com/docs/en/api/go/beta/organization/compliance_settings?version=2023-06-01)

Desired state. Accepts the string shorthand "enabled" or "disabled" in place of the object form; the response always returns the canonical object form.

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

Update Compliance Settings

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
	betaComplianceSettings, err := client.Beta.Organization.ComplianceSettings.Update(context.TODO(), anthropic.BetaOrganizationComplianceSettingUpdateParams{
		State: anthropic.BetaComplianceSettingsStateParamUnion{
			OfEnabled: &anthropic.BetaComplianceSettingsStateEnabledParam{},
		},
	})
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

Update Compliance Settings/

Response examples

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fgo%2Fbeta%2Forganization%2Fcompliance_settings%2Fupdate+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
