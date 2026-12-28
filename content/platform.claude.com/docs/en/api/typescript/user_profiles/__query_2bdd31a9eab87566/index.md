# User Profiles

API versionAPI version: 2023-06-01

LanguageLanguage: TypeScript

StabilityStability: Stable



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/typescript/user_profiles).

##### Endpoints

##### [Create User Profile](https://platform.claude.com/docs/en/api/typescript/user_profiles/create?version=2023-06-01)

client.userProfiles.create(params, options?): [UserProfile](https://platform.claude.com/docs/en/api/typescript/user_profiles?version=2023-06-01)

POST/v1/user\_profiles

##### [List User Profiles](https://platform.claude.com/docs/en/api/typescript/user_profiles/list?version=2023-06-01)

client.userProfiles.list(params?, options?): PageCursor<[UserProfile](https://platform.claude.com/docs/en/api/typescript/user_profiles?version=2023-06-01)>

GET/v1/user\_profiles

##### [Get User Profile](https://platform.claude.com/docs/en/api/typescript/user_profiles/retrieve?version=2023-06-01)

client.userProfiles.retrieve(userProfileID, params?, options?): [UserProfile](https://platform.claude.com/docs/en/api/typescript/user_profiles?version=2023-06-01)

GET/v1/user\_profiles/{user\_profile\_id}

##### [Update User Profile](https://platform.claude.com/docs/en/api/typescript/user_profiles/update?version=2023-06-01)

client.userProfiles.update(userProfileID, params, options?): [UserProfile](https://platform.claude.com/docs/en/api/typescript/user_profiles?version=2023-06-01)

POST/v1/user\_profiles/{user\_profile\_id}

##### [Delete User Profile](https://platform.claude.com/docs/en/api/typescript/user_profiles/delete?version=2023-06-01)

client.userProfiles.delete(userProfileID, params?, options?): [DeletedUserProfile](https://platform.claude.com/docs/en/api/typescript/user_profiles?version=2023-06-01)

DELETE/v1/user\_profiles/{user\_profile\_id}

##### Models



interface DeletedUserProfile { type: "user\_profile\_deleted"; id }

type: "user\_profile\_deleted"

Object type. Always `user_profile_deleted`.

id: string

Identifier of the deleted user profile, prefixed `uprof_`.



interface UserProfile { type: "user\_profile"; id; access\_type; /\* 6 more \*/ }

A record of an entity that the platform serves through the API, such as an end-user of the platform's product or a company that the platform resells Claude access to.

A Messages, Message Batches or token counting request can send a profile's `id` in the `anthropic-user-profile-id` header to attribute the request to that entity.

type: "user\_profile"

Object type. Always `user_profile`.

id: string

Unique identifier for this user profile, prefixed `uprof_`.



access\_type: [UserProfileAccessType](https://platform.claude.com/docs/en/api/typescript/user_profiles?version=2023-06-01)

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

external\_user\_details: [UserProfileExternalUserDetails](https://platform.claude.com/docs/en/api/typescript/user_profiles?version=2023-06-01) { account\_status; country; email\_hash; /\* 4 more \*/ }

Details about the entity this profile represents, as the platform states them; not verified by Anthropic. Every field is present, `null` until the platform supplies a value. Absent under the legacy `user-profiles-2026-03-24` and `user-profiles-2026-08-18` beta headers, which serve `reference_id` as the top-level `external_id` and, under `user-profiles-2026-08-18`, `onboarded_at` as `external_user_onboarded_at`.

metadata: Record<string, string>

Arbitrary key-value metadata. Maximum 16 pairs, keys up to 64 chars, values up to 512 chars.

name: string | null

Real-world name of the entity this profile represents (company or individual). For a company the platform resells Claude access to (`access_type` `passthrough`) this is that company's name. `null` until the platform supplies one.



programs: [UserProfilePrograms](https://platform.claude.com/docs/en/api/typescript/user_profiles?version=2023-06-01) { cyber; efs }

The profile's standing in each Anthropic program, such as the Cyber Verification Program. Present when the request sends no user-profiles beta header; absent under the `user-profiles-2026-09-04` and earlier beta headers, which serve `trust_grants` instead.



updated\_at: string

When this user profile was last modified, in RFC 3339 format. It normally also updates shortly after Anthropic gives the profile an approval or withdraws one. Other changes to the statuses that Anthropic reports do not always update it, so read the status itself rather than watching this timestamp.

formatdate-time



type UserProfileAccessType = "application" | "passthrough"

How the platform uses the API on behalf of the entity this profile represents. `application`: the platform sells a product that uses the API behind the scenes, and the profile represents an individual end-user of that product. `passthrough`: the platform resells raw inference, and the profile identifies the resold-to company.

One of the following:

"application"

The user profile represents an individual end-user of a product that the platform builds on the API. New profiles get this value by default.

"passthrough"

The user profile represents a company that the platform resells Claude access to.



interface UserProfileCyberProgram { requirements; status; tiers }

A user profile's standing in the Cyber Verification Program, which relaxes cyber safeguards for requests that name the profile.



requirements: [UserProfileCyberRequirements](https://platform.claude.com/docs/en/api/typescript/user_profiles?version=2023-06-01) | null

What a request that names the profile must allow to get the relaxed safeguards of every `active` tier. `null` when no tier is `active`, and wherever `tiers` is `{}`.

data\_retention: boolean

Whether Anthropic must be able to retain the request's inference data.

human\_review: boolean

Whether Anthropic personnel must be allowed to review the data retained from the request.



status: [UserProfileProgramStatus](https://platform.claude.com/docs/en/api/typescript/user_profiles?version=2023-06-01)

`active` when at least one tier is `active`, or when the profile has the program's access to earlier models. That access is not a tier: a profile that has it alone reads `active` with every tier `inactive`, or with `tiers` `{}` on a response that does not report tiers. When nothing is `active`, `pending` means that an application or enrollment is under review, or that what Anthropic approved does not yet apply to this profile, and `rejected` means that the application or enrollment was declined.

One of the following:

"active"

The profile is in the program.

"pending"

The profile is not in the program yet, and something is still awaited.

"rejected"

The profile is not in the program and nothing is awaited: Anthropic has declined, or has withdrawn an earlier approval.



tiers: Record<string, [UserProfileCyberTier](https://platform.claude.com/docs/en/api/typescript/user_profiles?version=2023-06-01) { status }>

The program's tiers, keyed by tier: `a` (Specialized Access), `b` (Red Team Access) and `c` (Defense Access). A response reports either every tier or none. When it reports them, as retrieving the profile normally does, every tier has a key, whether or not it applies to the profile. When it does not, as in the list of user profiles, `tiers` is `{}`, which does not mean that the tiers are inactive. No tier implies another, so read the tier you need. Anthropic may add tiers; ignore a key you do not recognize.



status: "active" | "inactive"

`active` when the tier applies to the profile, otherwise `inactive`. The response does not say why a tier is `inactive`: it can be in review, declined, withdrawn, never applied for, or approved but not applied to this profile.

One of the following:

"active"

"inactive"



interface UserProfileCyberRequirements { data\_retention; human\_review }

What a request that names the profile must allow to get the relaxed safeguards of the profile's `active` tiers. A field reads `true` when at least one of those tiers has the requirement and Anthropic has not waived it on that tier for the profile. A request that does not meet a requirement is still served, without the relaxed safeguards of the tiers that have it. The values differ between profiles and can change, so read them rather than assuming them.

data\_retention: boolean

Whether Anthropic must be able to retain the request's inference data.

human\_review: boolean

Whether Anthropic personnel must be allowed to review the data retained from the request.



interface UserProfileCyberTier { status }

One tier of the Cyber Verification Program.



status: "active" | "inactive"

`active` when the tier applies to the profile, otherwise `inactive`. The response does not say why a tier is `inactive`: it can be in review, declined, withdrawn, never applied for, or approved but not applied to this profile.

One of the following:

"active"

"inactive"



interface UserProfileEfsFeature { status }

One feature of Enterprise Frontier Safeguards.



status: "active" | "inactive"

`active` when Anthropic has approved the entity the profile represents to use the feature, otherwise `inactive`. `active` does not mean that the feature is set up or switched on, which is a separate step.

One of the following:

"active"

"inactive"



interface UserProfileEfsProgram { features; status }

A user profile's standing in Enterprise Frontier Safeguards, a program under which Anthropic approves the entity the profile represents and may approve any of the program's features.



features: Record<string, [UserProfileEfsFeature](https://platform.claude.com/docs/en/api/typescript/user_profiles?version=2023-06-01) { status }>

The program's features, keyed by feature: `data_retention_exemption` (use of models that normally require data retention, without the data being retained), `cmek` (customer-managed encryption keys) and `storage` (customer-owned storage). Every feature that the caller's organization may read has a key, whether or not it is approved; a missing key does not mean that the feature is inactive. Anthropic may add features; ignore a key you do not recognize.



status: "active" | "inactive"

`active` when Anthropic has approved the entity the profile represents to use the feature, otherwise `inactive`. `active` does not mean that the feature is set up or switched on, which is a separate step.

One of the following:

"active"

"inactive"



status: [UserProfileProgramStatus](https://platform.claude.com/docs/en/api/typescript/user_profiles?version=2023-06-01)

Anthropic's decision on the entity the profile represents: `pending` while it is awaited, `active` once Anthropic has approved the entity for the program, or `rejected` once Anthropic has declined or has removed the entity from the program. `active` does not mean that any one feature is approved: read the feature you need in `features`.

One of the following:

"active"

The profile is in the program.

"pending"

The profile is not in the program yet, and something is still awaited.

"rejected"

The profile is not in the program and nothing is awaited: Anthropic has declined, or has withdrawn an earlier approval.



type UserProfileExternalUserAccountStatus = "active" | "suspended" | "blocked"

The status of the entity's account on the platform, as the platform states it: `active`; `suspended`, when the platform has restricted the account and may restore it; or `blocked`, when the platform has barred it. It records the platform's decision only. The statuses that Anthropic itself reports for the profile, such as its status in a program, are Anthropic's decisions and do not change with it.

One of the following:

"active"

The platform has neither restricted nor barred the account of the entity that the user profile represents.

"suspended"

The platform has restricted the account of the entity that the user profile represents and may restore it.

"blocked"

The platform has barred the account of the entity that the user profile represents.



interface UserProfileExternalUserDetails { account\_status; country; email\_hash; /\* 4 more \*/ }

Details about the entity this profile represents, as the platform states them. Anthropic does not verify them. Every field is present, `null` until the platform supplies a value.



account\_status: [UserProfileExternalUserAccountStatus](https://platform.claude.com/docs/en/api/typescript/user_profiles?version=2023-06-01) | null

The status of the entity's account on the platform: `active`, `suspended` or `blocked`. `null` until the platform supplies one.

One of the following:

"active"

The platform has neither restricted nor barred the account of the entity that the user profile represents.

"suspended"

The platform has restricted the account of the entity that the user profile represents and may restore it.

"blocked"

The platform has barred the account of the entity that the user profile represents.

country: string | null

The country the platform associates with the entity, as an ISO 3166-1 alpha-2 code. `null` until the platform supplies one.

email\_hash: string | null

The platform-computed hash of the entity's email address. `null` until the platform supplies one.



entity\_type: [UserProfileExternalUserEntityType](https://platform.claude.com/docs/en/api/typescript/user_profiles?version=2023-06-01) | null

What kind of entity the profile represents: `individual`, `business`, `non_profit` or `government`. `null` until the platform supplies one.

One of the following:

"individual"

"business"

"non\_profit"

"government"

name\_hash: string | null

The platform-computed hash of the entity's name. `null` until the platform supplies one.



onboarded\_at: string | null

When the entity opened its account with the platform, as stated by the platform, in RFC 3339 format (UTC). `null` until the platform supplies one.

formatdate-time

reference\_id: string | null

The platform's own reference for the entity. `null` until the platform supplies one.



interface UserProfileExternalUserDetailsParams { account\_status; country; email\_hash; /\* 4 more \*/ }



account\_status?: [UserProfileExternalUserAccountStatus](https://platform.claude.com/docs/en/api/typescript/user_profiles?version=2023-06-01) | null

The status of the entity's account on the platform: `active`, `suspended` or `blocked`.

One of the following:

"active"

The platform has neither restricted nor barred the account of the entity that the user profile represents.

"suspended"

The platform has restricted the account of the entity that the user profile represents and may restore it.

"blocked"

The platform has barred the account of the entity that the user profile represents.

country?: string | null

The country of the entity (not of the platform), as the platform determines it: an ISO 3166-1 alpha-2 code in upper case, for example `US`. Only the form, two uppercase ASCII letters, is checked.



email\_hash?: string | null

A hash of the entity's email address, computed by the platform. Anthropic treats it as an opaque string and does not prescribe the hash function. 1 to 255 characters.

minLength1

maxLength255



entity\_type?: [UserProfileExternalUserEntityType](https://platform.claude.com/docs/en/api/typescript/user_profiles?version=2023-06-01) | null

What kind of entity the profile represents: `individual`, `business`, `non_profit` or `government`.

One of the following:

"individual"

"business"

"non\_profit"

"government"



name\_hash?: string | null

A hash of the entity's name, computed by the platform. Anthropic treats it as an opaque string and does not prescribe the hash function. 1 to 255 characters.

minLength1

maxLength255



onboarded\_at?: string

When the entity opened its account with the platform, in RFC 3339 format: for an `application` profile, when the end-user signed up; for a `passthrough` profile, when the company became the platform's customer. Must be a complete timestamp no more than 1 minute in the future.

formatdate-time



reference\_id?: string | null

The platform's own reference for the entity, for example the key of the end-user's row in the platform's database. Not interpreted by Anthropic and not enforced unique. 1 to 255 characters.

minLength1

maxLength255



type UserProfileExternalUserEntityType = "individual" | "business" | "non\_profit" | "government"

What kind of entity the profile represents, as the platform states it: `individual`, `business`, `non_profit` or `government`.

One of the following:

"individual"

"business"

"non\_profit"

"government"



type UserProfileListOrder = "asc" | "desc"

The direction that a list of user profiles is sorted in.

One of the following:

"asc"

Oldest first when `order_by` is `created_at`, or names in ascending order when `order_by` is `name`.

"desc"

Newest first when `order_by` is `created_at`, or names in descending order when `order_by` is `name`. This is the default.



type UserProfileListOrderBy = "created\_at" | "name"

Sort field for listing user profiles: `created_at` (default) or `name` (case-insensitive; profiles without a name sort last).

One of the following:

"created\_at"

Sort by when each user profile was created. This is the default.

"name"

Sort by `name`, ignoring the case of ASCII letters. Profiles without a name come last in either direction.



type UserProfileProgramStatus = "active" | "pending" | "rejected"

A user profile's status in a program. Each program's `status` field says what the values mean there.

One of the following:

"active"

The profile is in the program.

"pending"

The profile is not in the program yet, and something is still awaited.

"rejected"

The profile is not in the program and nothing is awaited: Anthropic has declined, or has withdrawn an earlier approval.



interface UserProfilePrograms { cyber; efs }

A user profile's standing in each program. A program is a set of capabilities or exemptions that Anthropic approves for the entity the profile represents. A program reads `null` when the profile has no status in it, when the caller's organization is not entitled to read programs, or when the response does not report that program. Retrieving the profile reports every program. Anthropic may add programs; ignore a key you do not recognize.



cyber: [UserProfileCyberProgram](https://platform.claude.com/docs/en/api/typescript/user_profiles?version=2023-06-01) | null

The profile's standing in the Cyber Verification Program. `null` when the profile has no status in it. Only retrieving the profile gives the full answer: a list or update response can show `null`, or a status other than `active`, for a profile that reads `active` when retrieved.



efs: [UserProfileEfsProgram](https://platform.claude.com/docs/en/api/typescript/user_profiles?version=2023-06-01) | null

The profile's standing in Enterprise Frontier Safeguards. `null` unless the platform's attestation for the program is in place on this profile, or the entity it represents has applied to the program. A list of user profiles does not report this program: there it reads `null` for every profile, so retrieve the profile to read it.



features: Record<string, [UserProfileEfsFeature](https://platform.claude.com/docs/en/api/typescript/user_profiles?version=2023-06-01) { status }>

The program's features, keyed by feature: `data_retention_exemption` (use of models that normally require data retention, without the data being retained), `cmek` (customer-managed encryption keys) and `storage` (customer-owned storage). Every feature that the caller's organization may read has a key, whether or not it is approved; a missing key does not mean that the feature is inactive. Anthropic may add features; ignore a key you do not recognize.



status: "active" | "inactive"

`active` when Anthropic has approved the entity the profile represents to use the feature, otherwise `inactive`. `active` does not mean that the feature is set up or switched on, which is a separate step.

One of the following:

"active"

"inactive"



status: [UserProfileProgramStatus](https://platform.claude.com/docs/en/api/typescript/user_profiles?version=2023-06-01)

Anthropic's decision on the entity the profile represents: `pending` while it is awaited, `active` once Anthropic has approved the entity for the program, or `rejected` once Anthropic has declined or has removed the entity from the program. `active` does not mean that any one feature is approved: read the feature you need in `features`.

One of the following:

"active"

The profile is in the program.

"pending"

The profile is not in the program yet, and something is still awaited.

"rejected"

The profile is not in the program and nothing is awaited: Anthropic has declined, or has withdrawn an earlier approval.

#### User Profiles[Action URLs](https://platform.claude.com/docs/en/api/typescript/user_profiles/action_urls?version=2023-06-01)

##### [Create Action URL](https://platform.claude.com/docs/en/api/typescript/user_profiles/action_urls/create?version=2023-06-01)

client.userProfiles.actionURLs.create(userProfileID, params, options?): [UserProfileActionURL](https://platform.claude.com/docs/en/api/typescript/user_profiles/action_urls?version=2023-06-01)

POST/v1/user\_profiles/{user\_profile\_id}/action\_urls

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Ftypescript%2Fuser_profiles+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
