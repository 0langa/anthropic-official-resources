

To enable the Compliance API, see the setup guide.

[Set up the Compliance API](https://platform.claude.com/docs/en/manage-claude/compliance-api-access)

# User Preferences

API versionAPI version: 2023-06-01



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/http/compliance/organizations/user_preferences).

##### Endpoints

##### [List organization members' personal preferences](https://platform.claude.com/docs/en/api/http/compliance/organizations/user_preferences/list?version=2023-06-01)

GET/v1/compliance/organizations/{org\_uuid}/user\_preferences

This endpoint is in beta.

##### Models



UserPreferenceListResponse object{ conversation\_preferences, cowork\_global\_instructions, user }

The personal preferences a member of the organization has written in their settings.

conversation\_preferences: string or null

The member's "Instructions for Claude" text from their personal settings, with leading and trailing whitespace removed. `null` when the member has never set it or has cleared it.

cowork\_global\_instructions: string or null

The member's "Global instructions" text for Cowork, Claude's desktop agent, with leading and trailing whitespace removed. `null` when the member has never set it or has cleared it.



user: object{ id, email\_address }

The organization member.

id: string

User identifier

email\_address: string

User's current email address

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fhttp%2Fcompliance%2Forganizations%2Fuser_preferences+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
