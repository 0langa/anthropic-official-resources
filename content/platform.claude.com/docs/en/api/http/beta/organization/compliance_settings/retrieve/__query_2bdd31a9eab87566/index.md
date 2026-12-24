# Get Compliance Settings

Retrieve your organization's Compliance Settings.

GET/v1/organizations/compliance\_settings

API versionAPI version: 2023-06-01

StabilityStability: Beta

LanguageLanguage: cURL



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/http/beta/organization/compliance_settings/retrieve).

Retrieve your organization's Compliance Settings.

Compliance Settings is a singleton resource: there is exactly one per
organization, addressed without an identifier. The `state` field reflects
whether the Compliance API is enabled. An organization with a parent
organization reads the state inherited from the parent's configuration.

##### Headers



"anthropic-version": optional string

The version of the Claude API you want to use.

Read more about versioning and our version history [here](https://platform.claude.com/docs/en/api/versioning?version=2023-06-01).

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

Get Compliance Settings

cURL

```
curl https://api.anthropic.com/v1/organizations/compliance_settings \
    -H 'anthropic-version: 2023-06-01' \
    -H "X-Api-Key: $ANTHROPIC_API_KEY"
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

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fhttp%2Fbeta%2Forganization%2Fcompliance_settings%2Fretrieve+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
