# User Profiles

API versionAPI version: 2023-06-01

LanguageLanguage: cURL

StabilityStability: Beta



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/http/beta/user_profiles).

##### Endpoints

##### [Create User Profile](https://platform.claude.com/docs/en/api/http/beta/user_profiles/create?version=2023-06-01)

POST/v1/user\_profiles

##### [List User Profiles](https://platform.claude.com/docs/en/api/http/beta/user_profiles/list?version=2023-06-01)

GET/v1/user\_profiles

##### [Get User Profile](https://platform.claude.com/docs/en/api/http/beta/user_profiles/retrieve?version=2023-06-01)

GET/v1/user\_profiles/{user\_profile\_id}

##### [Update User Profile](https://platform.claude.com/docs/en/api/http/beta/user_profiles/update?version=2023-06-01)

POST/v1/user\_profiles/{user\_profile\_id}

##### [Delete User Profile](https://platform.claude.com/docs/en/api/http/beta/user_profiles/delete?version=2023-06-01)

DELETE/v1/user\_profiles/{user\_profile\_id}

##### [Create Enrollment URL](https://platform.claude.com/docs/en/api/http/beta/user_profiles/create_enrollment_url?version=2023-06-01)

POST/v1/user\_profiles/{user\_profile\_id}/enrollment\_url

##### Models



BetaDeletedUserProfile object{ type: "user\_profile\_deleted", id }

type: "user\_profile\_deleted"

Object type. Always `user_profile_deleted`.

id: string

Identifier of the deleted user profile, prefixed `uprof_`.



BetaUserProfile object{ type: "user\_profile", id, created\_at, 8 more }

A record of an entity that the platform serves through the API, such as an end-user of the platform's product or a company that the platform resells Claude access to.

A Messages, Message Batches or token counting request can send a profile's `id` in the `anthropic-user-profile-id` header to attribute the request to that entity.

type: "user\_profile"

Object type. Always `user_profile`.

id: string

Unique identifier for this user profile, prefixed `uprof_`.



created\_at: string

When this user profile was created, in RFC 3339 format.

formatdate-time

metadata: map[string]

Arbitrary key-value metadata. Maximum 16 pairs, keys up to 64 chars, values up to 512 chars.

name: string or null

Real-world name of the entity this profile represents (company or individual). For a company the platform resells Claude access to (`access_type` `passthrough`) this is that company's name. `null` until the platform supplies one.



trust\_grants: map[[BetaUserProfileTrustGrant](https://platform.claude.com/docs/en/api/http/beta/user_profiles?version=2023-06-01) { status }]⁠

Trust grants for this profile, keyed by grant name. Key omitted when no grant is active or in flight.



status: "active" or "pending" or "rejected"

Status of the trust grant.

One of the following:

"active"

"pending"

"rejected"



updated\_at: string

When this user profile was last modified, in RFC 3339 format. It normally also updates shortly after Anthropic gives the profile an approval or withdraws one. Other changes to the statuses that Anthropic reports do not always update it, so read the status itself rather than watching this timestamp.

formatdate-time



access\_type: optional "application" or "passthrough"

How the platform uses the API for this entity: `application` (default) or `passthrough`. Absent under the legacy `user-profiles-2026-03-24` beta header.

One of the following:

"application"

The user profile represents an individual end-user of a product that the platform builds on the API. New profiles get this value by default.

"passthrough"

The user profile represents a company that the platform resells Claude access to.

external\_id: optional string or null⁠

Platform's own identifier for this user. Not enforced unique. Legacy field, present only under the `user-profiles-2026-03-24` and `user-profiles-2026-08-18` beta headers; without one of them, the value is `external_user_details.reference_id`.



external\_user\_details: optional [BetaUserProfileExternalUserDetails](https://platform.claude.com/docs/en/api/http/beta/user_profiles?version=2023-06-01) { account\_status, country, email\_hash, 4 more }

Details about the entity this profile represents, as the platform states them; not verified by Anthropic. Every field is present, `null` until the platform supplies a value. Absent under the legacy `user-profiles-2026-03-24` and `user-profiles-2026-08-18` beta headers, which serve `reference_id` as the top-level `external_id` and, under `user-profiles-2026-08-18`, `onboarded_at` as `external_user_onboarded_at`.



external\_user\_onboarded\_at: optional string or null⁠

When the entity this profile represents opened its account with the platform, as stated by the platform, in RFC 3339 format (UTC). `null` until the platform supplies one. Legacy field, present only under the `user-profiles-2026-08-18` beta header; without a legacy header, the value is `external_user_details.onboarded_at`.

formatdate-time



BetaUserProfileEnrollmentURL object{ type: "enrollment\_url", expires\_at, url }

A URL to give to the entity that a user profile represents, so that the entity can enroll in a program.

type: "enrollment\_url"

Object type. Always `enrollment_url`.



expires\_at: string

When this enrollment URL expires, in RFC 3339 format.

formatdate-time

url: string

Enrollment URL to send to the end user. Valid until `expires_at`.



BetaUserProfileExternalUserDetails object{ account\_status, country, email\_hash, 4 more }

Details about the entity this profile represents, as the platform states them. Anthropic does not verify them. Every field is present, `null` until the platform supplies a value.



account\_status: "active" or "suspended" or "blocked" or null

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

entity\_type: "individual" or "business" or "non\_profit" or "government" or null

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



BetaUserProfileExternalUserDetailsParams object{ account\_status, country, email\_hash, 4 more }



account\_status: optional "active" or "suspended" or "blocked" or null

The status of the entity's account on the platform: `active`, `suspended` or `blocked`.

One of the following:

"active"

The platform has neither restricted nor barred the account of the entity that the user profile represents.

"suspended"

The platform has restricted the account of the entity that the user profile represents and may restore it.

"blocked"

The platform has barred the account of the entity that the user profile represents.

country: optional string or null

The country of the entity (not of the platform), as the platform determines it: an ISO 3166-1 alpha-2 code in upper case, for example `US`. Only the form, two uppercase ASCII letters, is checked.



email\_hash: optional string or null

A hash of the entity's email address, computed by the platform. Anthropic treats it as an opaque string and does not prescribe the hash function. 1 to 255 characters.

minLength1

maxLength255



entity\_type: optional "individual" or "business" or "non\_profit" or "government" or null

What kind of entity the profile represents: `individual`, `business`, `non_profit` or `government`.

One of the following:

"individual"

"business"

"non\_profit"

"government"



name\_hash: optional string or null

A hash of the entity's name, computed by the platform. Anthropic treats it as an opaque string and does not prescribe the hash function. 1 to 255 characters.

minLength1

maxLength255



onboarded\_at: optional string

When the entity opened its account with the platform, in RFC 3339 format: for an `application` profile, when the end-user signed up; for a `passthrough` profile, when the company became the platform's customer. Must be a complete timestamp no more than 1 minute in the future.

formatdate-time



reference\_id: optional string or null

The platform's own reference for the entity, for example the key of the end-user's row in the platform's database. Not interpreted by Anthropic and not enforced unique. 1 to 255 characters.

minLength1

maxLength255



BetaUserProfileTrustGrant object{ status }

The status of one trust grant on a user profile, listed in the profile's `trust_grants` map under the grant's name.



status: "active" or "pending" or "rejected"

Status of the trust grant.

One of the following:

"active"

"pending"

"rejected"

#### User Profiles[Action URLs](https://platform.claude.com/docs/en/api/http/beta/user_profiles/action_urls?version=2023-06-01)

##### [Create Action URL](https://platform.claude.com/docs/en/api/http/beta/user_profiles/action_urls/create?version=2023-06-01)

POST/v1/user\_profiles/{user\_profile\_id}/action\_urls

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fhttp%2Fbeta%2Fuser_profiles+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
