# User Profiles

API versionAPI version: 2023-06-01

LanguageLanguage: PHP

StabilityStability: Stable



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/php/user_profiles).

##### Endpoints

##### [Create User Profile](https://platform.claude.com/docs/en/api/php/user_profiles/create?version=2023-06-01)

$client->userProfiles->create(?[UserProfileAccessType](https://platform.claude.com/docs/en/api/php/user_profiles?version=2023-06-01) accessType, ?[UserProfileExternalUserDetailsParams](https://platform.claude.com/docs/en/api/php/user_profiles?version=2023-06-01) externalUserDetails, ?array<string,string> metadata, ?string name, ?string workspaceID): [UserProfile](https://platform.claude.com/docs/en/api/php/user_profiles?version=2023-06-01)

POST/v1/user\_profiles

##### [List User Profiles](https://platform.claude.com/docs/en/api/php/user_profiles/list?version=2023-06-01)

$client->userProfiles->list(?int limit, ?[UserProfileListOrder](https://platform.claude.com/docs/en/api/php/user_profiles?version=2023-06-01) order, ?[UserProfileListOrderBy](https://platform.claude.com/docs/en/api/php/user_profiles?version=2023-06-01) orderBy, ?string page, ?string workspaceID): PageCursor<[UserProfile](https://platform.claude.com/docs/en/api/php/user_profiles?version=2023-06-01)>

GET/v1/user\_profiles

##### [Get User Profile](https://platform.claude.com/docs/en/api/php/user_profiles/retrieve?version=2023-06-01)

$client->userProfiles->retrieve(string userProfileID, ?string workspaceID): [UserProfile](https://platform.claude.com/docs/en/api/php/user_profiles?version=2023-06-01)

GET/v1/user\_profiles/{user\_profile\_id}

##### [Update User Profile](https://platform.claude.com/docs/en/api/php/user_profiles/update?version=2023-06-01)

$client->userProfiles->update(string userProfileID, ?[UserProfileAccessType](https://platform.claude.com/docs/en/api/php/user_profiles?version=2023-06-01) accessType, ?[UserProfileExternalUserDetailsParams](https://platform.claude.com/docs/en/api/php/user_profiles?version=2023-06-01) externalUserDetails, ?array<string,string> metadata, ?string name, ?string workspaceID): [UserProfile](https://platform.claude.com/docs/en/api/php/user_profiles?version=2023-06-01)

POST/v1/user\_profiles/{user\_profile\_id}

##### [Delete User Profile](https://platform.claude.com/docs/en/api/php/user_profiles/delete?version=2023-06-01)

$client->userProfiles->delete(string userProfileID, ?string workspaceID): [DeletedUserProfile](https://platform.claude.com/docs/en/api/php/user_profiles?version=2023-06-01)

DELETE/v1/user\_profiles/{user\_profile\_id}

##### Models



class [DeletedUserProfile](https://platform.claude.com/docs/en/api/php/user_profiles?version=2023-06-01) { $type = 'user\_profile\_deleted'; $id; }

"user\_profile\_deleted" type

Object type. Always `user_profile_deleted`.

string id

Identifier of the deleted user profile, prefixed `uprof_`.



class [UserProfile](https://platform.claude.com/docs/en/api/php/user_profiles?version=2023-06-01) { $type = 'user\_profile'; $id; $accessType; /\* 6 more \*/ }

"user\_profile" type

Object type. Always `user_profile`.

string id

Unique identifier for this user profile, prefixed `uprof_`.

[UserProfileAccessType](https://platform.claude.com/docs/en/api/php/user_profiles?version=2023-06-01) accessType

How the platform uses the API for this entity: `application` (default) or `passthrough`. Absent under the legacy `user-profiles-2026-03-24` beta header.

\Datetime createdAt

When this user profile was created, in RFC 3339 format.

[UserProfileExternalUserDetails](https://platform.claude.com/docs/en/api/php/user_profiles?version=2023-06-01) externalUserDetails

Details about the entity this profile represents, as the platform states them; not verified by Anthropic. Every field is present, `null` until the platform supplies a value. Absent under the legacy `user-profiles-2026-03-24` and `user-profiles-2026-08-18` beta headers, which serve `reference_id` as the top-level `external_id` and, under `user-profiles-2026-08-18`, `onboarded_at` as `external_user_onboarded_at`.

array<string,string> metadata

Arbitrary key-value metadata. Maximum 16 pairs, keys up to 64 chars, values up to 512 chars.

?string name

Real-world name of the entity this profile represents (company or individual). For a company the platform resells Claude access to (`access_type` `passthrough`) this is that company's name. `null` until the platform supplies one.

[UserProfilePrograms](https://platform.claude.com/docs/en/api/php/user_profiles?version=2023-06-01) programs

The profile's standing in each Anthropic program, such as the Cyber Verification Program. Present when the request sends no user-profiles beta header; absent under the `user-profiles-2026-09-04` and earlier beta headers, which serve `trust_grants` instead.

\Datetime updatedAt

When this user profile was last modified, in RFC 3339 format. It normally also updates shortly after Anthropic gives the profile an approval or withdraws one. Other changes to the statuses that Anthropic reports do not always update it, so read the status itself rather than watching this timestamp.



enum [UserProfileAccessType](https://platform.claude.com/docs/en/api/php/user_profiles?version=2023-06-01)

One of the following:

"application"

The user profile represents an individual end-user of a product that the platform builds on the API. New profiles get this value by default.

"passthrough"

The user profile represents a company that the platform resells Claude access to.



class [UserProfileCyberProgram](https://platform.claude.com/docs/en/api/php/user_profiles?version=2023-06-01) { $requirements; $status; $tiers; }

?[UserProfileCyberRequirements](https://platform.claude.com/docs/en/api/php/user_profiles?version=2023-06-01) requirements

What a request that names the profile must allow to get the relaxed safeguards of every `active` tier. `null` when no tier is `active`, and wherever `tiers` is `{}`.

[UserProfileProgramStatus](https://platform.claude.com/docs/en/api/php/user_profiles?version=2023-06-01) status

`active` when at least one tier is `active`, or when the profile has the program's access to earlier models. That access is not a tier: a profile that has it alone reads `active` with every tier `inactive`, or with `tiers` `{}` on a response that does not report tiers. When nothing is `active`, `pending` means that an application or enrollment is under review, or that what Anthropic approved does not yet apply to this profile, and `rejected` means that the application or enrollment was declined.

array<string,[UserProfileCyberTier](https://platform.claude.com/docs/en/api/php/user_profiles?version=2023-06-01)> tiers

The program's tiers, keyed by tier: `a` (Specialized Access), `b` (Red Team Access) and `c` (Defense Access). A response reports either every tier or none. When it reports them, as retrieving the profile normally does, every tier has a key, whether or not it applies to the profile. When it does not, as in the list of user profiles, `tiers` is `{}`, which does not mean that the tiers are inactive. No tier implies another, so read the tier you need. Anthropic may add tiers; ignore a key you do not recognize.



class [UserProfileCyberRequirements](https://platform.claude.com/docs/en/api/php/user_profiles?version=2023-06-01) { $dataRetention; $humanReview; }

bool dataRetention

Whether Anthropic must be able to retain the request's inference data.

bool humanReview

Whether Anthropic personnel must be allowed to review the data retained from the request.



class [UserProfileCyberTier](https://platform.claude.com/docs/en/api/php/user_profiles?version=2023-06-01) { $status; }

Status status

`active` when the tier applies to the profile, otherwise `inactive`. The response does not say why a tier is `inactive`: it can be in review, declined, withdrawn, never applied for, or approved but not applied to this profile.



class [UserProfileEfsFeature](https://platform.claude.com/docs/en/api/php/user_profiles?version=2023-06-01) { $status; }

Status status

`active` when Anthropic has approved the entity the profile represents to use the feature, otherwise `inactive`. `active` does not mean that the feature is set up or switched on, which is a separate step.



class [UserProfileEfsProgram](https://platform.claude.com/docs/en/api/php/user_profiles?version=2023-06-01) { $features; $status; }

array<string,[UserProfileEfsFeature](https://platform.claude.com/docs/en/api/php/user_profiles?version=2023-06-01)> features

The program's features, keyed by feature: `data_retention_exemption` (use of models that normally require data retention, without the data being retained), `cmek` (customer-managed encryption keys) and `storage` (customer-owned storage). Every feature that the caller's organization may read has a key, whether or not it is approved; a missing key does not mean that the feature is inactive. Anthropic may add features; ignore a key you do not recognize.

[UserProfileProgramStatus](https://platform.claude.com/docs/en/api/php/user_profiles?version=2023-06-01) status

Anthropic's decision on the entity the profile represents: `pending` while it is awaited, `active` once Anthropic has approved the entity for the program, or `rejected` once Anthropic has declined or has removed the entity from the program. `active` does not mean that any one feature is approved: read the feature you need in `features`.



enum [UserProfileExternalUserAccountStatus](https://platform.claude.com/docs/en/api/php/user_profiles?version=2023-06-01)

One of the following:

"active"

The platform has neither restricted nor barred the account of the entity that the user profile represents.

"suspended"

The platform has restricted the account of the entity that the user profile represents and may restore it.

"blocked"

The platform has barred the account of the entity that the user profile represents.



class [UserProfileExternalUserDetails](https://platform.claude.com/docs/en/api/php/user_profiles?version=2023-06-01) { $accountStatus; $country; $emailHash; /\* 4 more \*/ }

?[UserProfileExternalUserAccountStatus](https://platform.claude.com/docs/en/api/php/user_profiles?version=2023-06-01) accountStatus

The status of the entity's account on the platform: `active`, `suspended` or `blocked`. `null` until the platform supplies one.

?string country

The country the platform associates with the entity, as an ISO 3166-1 alpha-2 code. `null` until the platform supplies one.

?string emailHash

The platform-computed hash of the entity's email address. `null` until the platform supplies one.

?[UserProfileExternalUserEntityType](https://platform.claude.com/docs/en/api/php/user_profiles?version=2023-06-01) entityType

What kind of entity the profile represents: `individual`, `business`, `non_profit` or `government`. `null` until the platform supplies one.

?string nameHash

The platform-computed hash of the entity's name. `null` until the platform supplies one.

?\Datetime onboardedAt

When the entity opened its account with the platform, as stated by the platform, in RFC 3339 format (UTC). `null` until the platform supplies one.

?string referenceID

The platform's own reference for the entity. `null` until the platform supplies one.



class [UserProfileExternalUserDetailsParams](https://platform.claude.com/docs/en/api/php/user_profiles?version=2023-06-01) { $accountStatus; $country; $emailHash; /\* 4 more \*/ }

?[UserProfileExternalUserAccountStatus](https://platform.claude.com/docs/en/api/php/user_profiles?version=2023-06-01) accountStatus

The status of the entity's account on the platform: `active`, `suspended` or `blocked`.

?string country

The country of the entity (not of the platform), as the platform determines it: an ISO 3166-1 alpha-2 code in upper case, for example `US`. Only the form, two uppercase ASCII letters, is checked.

?string emailHash

A hash of the entity's email address, computed by the platform. Anthropic treats it as an opaque string and does not prescribe the hash function. 1 to 255 characters.

?[UserProfileExternalUserEntityType](https://platform.claude.com/docs/en/api/php/user_profiles?version=2023-06-01) entityType

What kind of entity the profile represents: `individual`, `business`, `non_profit` or `government`.

?string nameHash

A hash of the entity's name, computed by the platform. Anthropic treats it as an opaque string and does not prescribe the hash function. 1 to 255 characters.

?\Datetime onboardedAt

When the entity opened its account with the platform, in RFC 3339 format: for an `application` profile, when the end-user signed up; for a `passthrough` profile, when the company became the platform's customer. Must be a complete timestamp no more than 1 minute in the future.

?string referenceID

The platform's own reference for the entity, for example the key of the end-user's row in the platform's database. Not interpreted by Anthropic and not enforced unique. 1 to 255 characters.



enum [UserProfileExternalUserEntityType](https://platform.claude.com/docs/en/api/php/user_profiles?version=2023-06-01)

One of the following:

"individual"

"business"

"non\_profit"

"government"



enum [UserProfileListOrder](https://platform.claude.com/docs/en/api/php/user_profiles?version=2023-06-01)

One of the following:

"asc"

Oldest first when `order_by` is `created_at`, or names in ascending order when `order_by` is `name`.

"desc"

Newest first when `order_by` is `created_at`, or names in descending order when `order_by` is `name`. This is the default.



enum [UserProfileListOrderBy](https://platform.claude.com/docs/en/api/php/user_profiles?version=2023-06-01)

One of the following:

"created\_at"

Sort by when each user profile was created. This is the default.

"name"

Sort by `name`, ignoring the case of ASCII letters. Profiles without a name come last in either direction.



enum [UserProfileProgramStatus](https://platform.claude.com/docs/en/api/php/user_profiles?version=2023-06-01)

One of the following:

"active"

The profile is in the program.

"pending"

The profile is not in the program yet, and something is still awaited.

"rejected"

The profile is not in the program and nothing is awaited: Anthropic has declined, or has withdrawn an earlier approval.



class [UserProfilePrograms](https://platform.claude.com/docs/en/api/php/user_profiles?version=2023-06-01) { $cyber; $efs; }

?[UserProfileCyberProgram](https://platform.claude.com/docs/en/api/php/user_profiles?version=2023-06-01) cyber

The profile's standing in the Cyber Verification Program. `null` when the profile has no status in it. Only retrieving the profile gives the full answer: a list or update response can show `null`, or a status other than `active`, for a profile that reads `active` when retrieved.

?[UserProfileEfsProgram](https://platform.claude.com/docs/en/api/php/user_profiles?version=2023-06-01) efs

The profile's standing in Enterprise Frontier Safeguards. `null` unless the platform's attestation for the program is in place on this profile, or the entity it represents has applied to the program. A list of user profiles does not report this program: there it reads `null` for every profile, so retrieve the profile to read it.

#### User Profiles[Action URLs](https://platform.claude.com/docs/en/api/php/user_profiles/action_urls?version=2023-06-01)

##### [Create Action URL](https://platform.claude.com/docs/en/api/php/user_profiles/action_urls/create?version=2023-06-01)

$client->userProfiles->actionURLs->create(string userProfileID, [UserProfileEnrollEndUserAction](https://platform.claude.com/docs/en/api/php/user_profiles/action_urls?version=2023-06-01) action, ?string workspaceID): [UserProfileActionURL](https://platform.claude.com/docs/en/api/php/user_profiles/action_urls?version=2023-06-01)

POST/v1/user\_profiles/{user\_profile\_id}/action\_urls

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fphp%2Fuser_profiles+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
