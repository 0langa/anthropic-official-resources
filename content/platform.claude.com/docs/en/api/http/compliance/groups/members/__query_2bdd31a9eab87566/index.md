

To enable the Compliance API, see the setup guide.

[Set up the Compliance API](https://platform.claude.com/docs/en/manage-claude/compliance-api-access)

# Members

API versionAPI version: 2023-06-01



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/http/compliance/groups/members).

##### Endpoints

##### [List Compliance Group Members](https://platform.claude.com/docs/en/api/http/compliance/groups/members/list?version=2023-06-01)

GET/v1/compliance/groups/{group\_id}/members

##### Models



MemberListResponse object{ created\_at, email, updated\_at, user\_id }

Group member for compliance responses.



created\_at: string or null

Membership creation timestamp (RFC 3339)

formatdate-time

email: string

Member email address



updated\_at: string or null

Membership last-updated timestamp (RFC 3339)

formatdate-time

user\_id: string

Member user identifier (tagged ID)

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fhttp%2Fcompliance%2Fgroups%2Fmembers+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
