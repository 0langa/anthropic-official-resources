

To enable the Compliance API, see the setup guide.

[Set up the Compliance API](https://platform.claude.com/docs/en/manage-claude/compliance-api-access)

# Groups

API versionAPI version: 2023-06-01



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/http/compliance/groups).

##### Endpoints

##### [List Compliance Groups](https://platform.claude.com/docs/en/api/http/compliance/groups/list?version=2023-06-01)

GET/v1/compliance/groups

##### [Get Compliance Group](https://platform.claude.com/docs/en/api/http/compliance/groups/retrieve?version=2023-06-01)

GET/v1/compliance/groups/{group\_id}

##### Models



GroupRetrieveResponse object{ id, created\_at, description, 4 more }

Group information for compliance responses.

id: string

Group identifier (tagged ID)



created\_at: string or null

Group creation timestamp (RFC 3339)

formatdate-time

description: string

Group description

name: string

Group name

roles: array of string or null

Role IDs assigned to this group.

source\_type: string

How the group was created ('direct' or 'scim')



updated\_at: string or null

Group last-updated timestamp (RFC 3339)

formatdate-time



GroupListResponse object{ id, created\_at, description, 4 more }

Group information for compliance responses.

id: string

Group identifier (tagged ID)



created\_at: string or null

Group creation timestamp (RFC 3339)

formatdate-time

description: string

Group description

name: string

Group name

roles: array of string or null

Role IDs assigned to this group.

source\_type: string

How the group was created ('direct' or 'scim')



updated\_at: string or null

Group last-updated timestamp (RFC 3339)

formatdate-time

#### Groups[Members](https://platform.claude.com/docs/en/api/http/compliance/groups/members?version=2023-06-01)

##### [List Compliance Group Members](https://platform.claude.com/docs/en/api/http/compliance/groups/members/list?version=2023-06-01)

GET/v1/compliance/groups/{group\_id}/members

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fhttp%2Fcompliance%2Fgroups+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
