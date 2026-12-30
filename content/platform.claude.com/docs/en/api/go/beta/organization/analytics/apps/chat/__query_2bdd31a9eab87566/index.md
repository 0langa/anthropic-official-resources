# Chat

API versionAPI version: 2023-06-01

LanguageLanguage: Go



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/go/beta/organization/analytics/apps/chat).

#### Chat[Projects](https://platform.claude.com/docs/en/api/go/beta/organization/analytics/apps/chat/projects?version=2023-06-01)

##### [Get Chat Project Usage](https://platform.claude.com/docs/en/api/go/beta/organization/analytics/apps/chat/projects/list?version=2023-06-01)

client.Beta.Organization.Analytics.Apps.Chat.Projects.List(ctx, query) (\*PageCursor[[BetaAnalyticsProjectActivity](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01)], error)

GET/v1/organizations/analytics/apps/chat/projects

Get per-project activity for a given day, with cursor-based pagination.

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fgo%2Fbeta%2Forganization%2Fanalytics%2Fapps%2Fchat+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
