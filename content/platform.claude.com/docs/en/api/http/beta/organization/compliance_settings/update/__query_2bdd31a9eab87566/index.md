# Update Compliance Settings

Update your organization's Compliance Settings.

POST/v1/organizations/compliance\_settings

API versionAPI version: 2023-06-01

StabilityStability: Beta

LanguageLanguage: cURL



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/http/beta/organization/compliance_settings/update).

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

##### Headers



"anthropic-version": optional string

The version of the Claude API you want to use.

Read more about versioning and our version history [here](https://platform.claude.com/docs/en/api/versioning?version=2023-06-01).

##### Body



state: [BetaComplianceSettingsStateParam](https://platform.claude.com/docs/en/api/http/beta/organization/compliance_settings?version=2023-06-01)

Desired state. Accepts the string shorthand "enabled" or "disabled" in place of the object form; the response always returns the canonical object form.

One of the following:



BetaComplianceSettingsStateEnabledParam object{ type: "enabled" }

type: "enabled"



BetaComplianceSettingsStateDisabledParam object{ type: "disabled" }

type: "disabled"

##### Returns



BetaComplianceSettings object{ type: "compliance\_settings", state }



type: "compliance\_settings"

defaultcompliance\_settings



state: [BetaComplianceSettingsState](https://platform.claude.com/docs/en/api/http/beta/organization/compliance_settings?version=2023-06-01)

Whether the Compliance API is enabled for this organization.

One of the following:



BetaComplianceSettingsStateEnabled object{ type: "enabled" }



type: "enabled"

defaultenabled



BetaComplianceSettingsStateDisabled object{ type: "disabled" }



type: "disabled"

defaultdisabled

Update Compliance Settings

cURL

```
curl https://api.anthropic.com/v1/organizations/compliance_settings \
    -H 'Content-Type: application/json' \
    -H 'anthropic-version: 2023-06-01' \
    -H "X-Api-Key: $ANTHROPIC_API_KEY" \
    -d '{
          "state": {
            "type": "enabled"
          }
        }'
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

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fhttp%2Fbeta%2Forganization%2Fcompliance_settings%2Fupdate+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
