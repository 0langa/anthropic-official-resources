# Plugins

API versionAPI version: 2023-06-01

LanguageLanguage: Go



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/go/beta/organization/analytics/plugins).

##### Endpoints

##### [Get Plugin Usage](https://platform.claude.com/docs/en/api/go/beta/organization/analytics/plugins/list?version=2023-06-01)

client.Beta.Organization.Analytics.Plugins.List(ctx, query) (\*PageCursor[[BetaAnalyticsPluginActivity](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01)], error)

GET/v1/organizations/analytics/plugins

Get per-plugin install + invocation usage for a given day, with pagination.

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fgo%2Fbeta%2Forganization%2Fanalytics%2Fplugins+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
