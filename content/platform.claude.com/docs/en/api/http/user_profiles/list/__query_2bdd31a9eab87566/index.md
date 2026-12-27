# List User Profiles

GET/v1/user\_profiles

API versionAPI version: 2023-06-01

StabilityStability: Stable

LanguageLanguage: cURL



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/http/user_profiles/list).

##### Query parameters



limit: optional number

The maximum number of user profiles to return, from 1 to 100. Defaults to 20.

formatint32



order: optional [UserProfileListOrder](https://platform.claude.com/docs/en/api/http/user_profiles?version=2023-06-01)

The sort direction, applied to the field that `order_by` selects. Defaults to `desc`.

One of the following:

"asc"

Oldest first when `order_by` is `created_at`, or names in ascending order when `order_by` is `name`.

"desc"

Newest first when `order_by` is `created_at`, or names in descending order when `order_by` is `name`. This is the default.



order\_by: optional [UserProfileListOrderBy](https://platform.claude.com/docs/en/api/http/user_profiles?version=2023-06-01)

The field to sort user profiles by, in the direction that `order` sets. Defaults to `created_at`.

One of the following:

"created\_at"

Sort by when each user profile was created. This is the default.

"name"

Sort by `name`, ignoring the case of ASCII letters. Profiles without a name come last in either direction.



page: optional string

The cursor for the page to return, taken from `next_page` in a previous response.

Leave it out to get the first page.

##### Headers



"anthropic-version": optional string

The version of the Claude API you want to use.

Read more about versioning and our version history [here](https://platform.claude.com/docs/en/api/versioning?version=2023-06-01).



"anthropic-workspace-id": optional string

Optional header to select the Workspace for this request. The value is a Workspace ID (for example, `wrkspc_011CZkZaBF1tNoB5wlCeusgy`).

Only needed for credentials that can act on more than one Workspace. A credential that belongs to a specific Workspace may omit it; if sent, it must match that Workspace.

##### Returns



data: array of [UserProfile](https://platform.claude.com/docs/en/api/http/user_profiles?version=2023-06-01) { type: "user\_profile", id, access\_type, 6 more }

User profiles on this page.

type: "user\_profile"

Object type. Always `user_profile`.

id: string

Unique identifier for this user profile, prefixed `uprof_`.



access\_type: [UserProfileAccessType](https://platform.claude.com/docs/en/api/http/user_profiles?version=2023-06-01)

How the platform uses the API for this entity: `application` (default) or `passthrough`. Absent under the legacy `user-profiles-2026-03-24` beta header.

One of the following:

"application"

The user profile represents an individual end-user of a product that the platform builds on the API. New profiles get this value by default.

"passthrough"

The user profile represents a company that the platform resells Claude access to.



created\_at: string

When this user profile was created, in RFC 3339 format.

formatdate-time



external\_user\_details: [UserProfileExternalUserDetails](https://platform.claude.com/docs/en/api/http/user_profiles?version=2023-06-01) { account\_status, country, email\_hash, 4 more }

Details about the entity this profile represents, as the platform states them; not verified by Anthropic. Every field is present, `null` until the platform supplies a value. Absent under the legacy `user-profiles-2026-03-24` and `user-profiles-2026-08-18` beta headers, which serve `reference_id` as the top-level `external_id` and, under `user-profiles-2026-08-18`, `onboarded_at` as `external_user_onboarded_at`.



account\_status: [UserProfileExternalUserAccountStatus](https://platform.claude.com/docs/en/api/http/user_profiles?version=2023-06-01) or null

The status of the entity's account on the platform: `active`, `suspended` or `blocked`. `null` until the platform supplies one.

One of the following:

"active"

The platform has neither restricted nor barred the account of the entity that the user profile represents.

"suspended"

The platform has restricted the account of the entity that the user profile represents and may restore it.

"blocked"

The platform has barred the account of the entity that the user profile represents.

country: string or null

The country the platform associates with the entity, as an ISO 3166-1 alpha-2 code. `null` until the platform supplies one.

email\_hash: string or null

The platform-computed hash of the entity's email address. `null` until the platform supplies one.



entity\_type: [UserProfileExternalUserEntityType](https://platform.claude.com/docs/en/api/http/user_profiles?version=2023-06-01) or null

What kind of entity the profile represents: `individual`, `business`, `non_profit` or `government`. `null` until the platform supplies one.

One of the following:

"individual"

"business"

"non\_profit"

"government"

name\_hash: string or null

The platform-computed hash of the entity's name. `null` until the platform supplies one.



onboarded\_at: string or null

When the entity opened its account with the platform, as stated by the platform, in RFC 3339 format (UTC). `null` until the platform supplies one.

formatdate-time

reference\_id: string or null

The platform's own reference for the entity. `null` until the platform supplies one.

metadata: map[string]

Arbitrary key-value metadata. Maximum 16 pairs, keys up to 64 chars, values up to 512 chars.

name: string or null

Real-world name of the entity this profile represents (company or individual). For a company the platform resells Claude access to (`access_type` `passthrough`) this is that company's name. `null` until the platform supplies one.



programs: [UserProfilePrograms](https://platform.claude.com/docs/en/api/http/user_profiles?version=2023-06-01) { cyber, efs }

The profile's standing in each Anthropic program, such as the Cyber Verification Program. Present when the request sends no user-profiles beta header; absent under the `user-profiles-2026-09-04` and earlier beta headers, which serve `trust_grants` instead.



cyber: [UserProfileCyberProgram](https://platform.claude.com/docs/en/api/http/user_profiles?version=2023-06-01) { requirements, status, tiers } or null

The profile's standing in the Cyber Verification Program. `null` when the profile has no status in it. Only retrieving the profile gives the full answer: a list or update response can show `null`, or a status other than `active`, for a profile that reads `active` when retrieved.



efs: [UserProfileEfsProgram](https://platform.claude.com/docs/en/api/http/user_profiles?version=2023-06-01) { features, status } or null

The profile's standing in Enterprise Frontier Safeguards. `null` unless the platform's attestation for the program is in place on this profile, or the entity it represents has applied to the program. A list of user profiles does not report this program: there it reads `null` for every profile, so retrieve the profile to read it.



features: map[[UserProfileEfsFeature](https://platform.claude.com/docs/en/api/http/user_profiles?version=2023-06-01) { status }]

The program's features, keyed by feature: `data_retention_exemption` (use of models that normally require data retention, without the data being retained), `cmek` (customer-managed encryption keys) and `storage` (customer-owned storage). Every feature that the caller's organization may read has a key, whether or not it is approved; a missing key does not mean that the feature is inactive. Anthropic may add features; ignore a key you do not recognize.



status: "active" or "inactive"

`active` when Anthropic has approved the entity the profile represents to use the feature, otherwise `inactive`. `active` does not mean that the feature is set up or switched on, which is a separate step.

One of the following:

"active"

"inactive"



status: [UserProfileProgramStatus](https://platform.claude.com/docs/en/api/http/user_profiles?version=2023-06-01)

Anthropic's decision on the entity the profile represents: `pending` while it is awaited, `active` once Anthropic has approved the entity for the program, or `rejected` once Anthropic has declined or has removed the entity from the program. `active` does not mean that any one feature is approved: read the feature you need in `features`.

One of the following:

"active"

The profile is in the program.

"pending"

The profile is not in the program yet, and something is still awaited.

"rejected"

The profile is not in the program and nothing is awaited: Anthropic has declined, or has withdrawn an earlier approval.



updated\_at: string

When this user profile was last modified, in RFC 3339 format. It normally also updates shortly after Anthropic gives the profile an approval or withdraws one. Other changes to the statuses that Anthropic reports do not always update it, so read the status itself rather than watching this timestamp.

formatdate-time

next\_page: string or null

Cursor for the next page, or `null` when there are no more results.

List User Profiles

cURL

```
curl https://api.anthropic.com/v1/user_profiles \
    -H 'anthropic-version: 2023-06-01' \
    -H "X-Api-Key: $ANTHROPIC_API_KEY"
```

Response 200



```
{
  "data": [
    {
      "id": "uprof_011CZkZCu8hGbp5mYRQgUmz9",
      "access_type": "application",
      "created_at": "2026-03-15T10:00:00Z",
      "external_user_details": {
        "account_status": "active",
        "country": "US",
        "email_hash": null,
        "entity_type": "business",
        "name_hash": null,
        "onboarded_at": "2024-11-02T08:15:00Z",
        "reference_id": "user_12345"
      },
      "metadata": {},
      "name": "Example User",
      "programs": {
        "cyber": {
          "requirements": null,
          "status": "active",
          "tiers": {}
        },
        "efs": null
      },
      "type": "user_profile",
      "updated_at": "2026-03-15T10:00:00Z"
    }
  ],
  "next_page": "page_MjAyNS0wNS0xNFQwMDowMDowMFo="
}
```

##### Response examples

Response 200



```
{
  "data": [
    {
      "id": "uprof_011CZkZCu8hGbp5mYRQgUmz9",
      "access_type": "application",
      "created_at": "2026-03-15T10:00:00Z",
      "external_user_details": {
        "account_status": "active",
        "country": "US",
        "email_hash": null,
        "entity_type": "business",
        "name_hash": null,
        "onboarded_at": "2024-11-02T08:15:00Z",
        "reference_id": "user_12345"
      },
      "metadata": {},
      "name": "Example User",
      "programs": {
        "cyber": {
          "requirements": null,
          "status": "active",
          "tiers": {}
        },
        "efs": null
      },
      "type": "user_profile",
      "updated_at": "2026-03-15T10:00:00Z"
    }
  ],
  "next_page": "page_MjAyNS0wNS0xNFQwMDowMDowMFo="
}
```

List User Profiles/

Response examples

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fhttp%2Fuser_profiles%2Flist+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
