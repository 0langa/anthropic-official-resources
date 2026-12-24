# Compliance Settings

API versionAPI version: 2023-06-01

LanguageLanguage: cURL

StabilityStability: Beta



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/http/beta/organization/compliance_settings).

##### Endpoints

##### [Get Compliance Settings](https://platform.claude.com/docs/en/api/http/beta/organization/compliance_settings/retrieve?version=2023-06-01)

GET/v1/organizations/compliance\_settings

Retrieve your organization's Compliance Settings.

##### [Update Compliance Settings](https://platform.claude.com/docs/en/api/http/beta/organization/compliance_settings/update?version=2023-06-01)

POST/v1/organizations/compliance\_settings

Update your organization's Compliance Settings.

##### Models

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



BetaComplianceSettingsState = [BetaComplianceSettingsStateEnabled](https://platform.claude.com/docs/en/api/http/beta/organization/compliance_settings?version=2023-06-01) or [BetaComplianceSettingsStateDisabled](https://platform.claude.com/docs/en/api/http/beta/organization/compliance_settings?version=2023-06-01)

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



BetaComplianceSettingsStateDisabled object{ type: "disabled" }



type: "disabled"

defaultdisabled



BetaComplianceSettingsStateDisabledParam object{ type: "disabled" }

type: "disabled"



BetaComplianceSettingsStateEnabled object{ type: "enabled" }



type: "enabled"

defaultenabled



BetaComplianceSettingsStateEnabledParam object{ type: "enabled" }

type: "enabled"



BetaComplianceSettingsStateParam = [BetaComplianceSettingsStateEnabledParam](https://platform.claude.com/docs/en/api/http/beta/organization/compliance_settings?version=2023-06-01) or [BetaComplianceSettingsStateDisabledParam](https://platform.claude.com/docs/en/api/http/beta/organization/compliance_settings?version=2023-06-01)

One of the following:



BetaComplianceSettingsStateEnabledParam object{ type: "enabled" }

type: "enabled"



BetaComplianceSettingsStateDisabledParam object{ type: "disabled" }

type: "disabled"

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fhttp%2Fbeta%2Forganization%2Fcompliance_settings+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
