---
title: User Profiles
url: https://platform.claude.com/docs/en/api/java/user_profiles
---

# User Profiles

Register the end customers that your platform serves, so each request can name who it's for. To get started, see the [User profiles guide](https://platform.claude.com/docs/en/manage-claude/user-profiles?sdk_languages=java).

## Create User Profile

`UserProfile userProfiles().create(params = UserProfileCreateParams.none(), requestOptions = RequestOptions.none())`

**POST** `/v1/user_profiles`

Register one of your end customers and get the ID to send on the requests you make for them.

See the [User profiles guide](https://platform.claude.com/docs/en/manage-claude/user-profiles?sdk_languages=java#create-a-profile-for-each-end-customer) for what to send.

### Parameters

- `UserProfileCreateParams params`

  - `Optional<String> workspaceId` (header parameter)

    Optional header to select the Workspace for this request. The value is a Workspace ID (for example, `wrkspc_011CZkZaBF1tNoB5wlCeusgy`).

    Only needed for credentials that can act on more than one Workspace. A credential that belongs to a specific Workspace may omit it; if sent, it must match that Workspace.

  - `Optional<UserProfileAccessType> accessType`

    How the platform uses the API for this entity. `application` (default): the profile represents an individual end-user of the platform's product. `passthrough`: the profile identifies a company the platform resells Claude access to.

  - `Optional<UserProfileExternalUserDetailsParams> externalUserDetails`

    Details about the entity this profile represents, as the platform states them. Every field is optional. Not accepted under the legacy `user-profiles-2026-03-24` and `user-profiles-2026-08-18` beta headers, which take the top-level `external_id` (and, under `user-profiles-2026-08-18`, `external_user_onboarded_at`) instead.

  - `Optional<Metadata> metadata`

    Free-form key-value data to attach to this user profile. Maximum 16 keys, with keys up to 64 characters and values up to 512 characters. Values must be non-empty strings.

  - `Optional<String> name`

    Optional for all profiles. Real-world name of the entity this profile represents (company or individual); for a company the platform resells Claude access to (`access_type` `passthrough`), that company's name where known. Maximum 255 characters.

    minLength: 1, maxLength: 255

### Returns

- `class UserProfile`

  A record of an entity that the platform serves through the API, such as an end-user of the platform's product or a company that the platform resells Claude access to.

  A Messages, Message Batches or token counting request can send a profile's `id` in the `anthropic-user-profile-id` header to attribute the request to that entity.

  - `JsonValue type = "user_profile"`

    Object type. Always `user_profile`.

  - `String id`

    Unique identifier for this user profile, prefixed `uprof_`.

  - `UserProfileAccessType accessType`

    How the platform uses the API for this entity: `application` (default) or `passthrough`. Absent under the legacy `user-profiles-2026-03-24` beta header.

    - `APPLICATION("application")`

      The user profile represents an individual end-user of a product that the platform builds on the API. New profiles get this value by default.

    - `PASSTHROUGH("passthrough")`

      The user profile represents a company that the platform resells Claude access to.

  - `OffsetDateTime createdAt`

    When this user profile was created, in RFC 3339 format.

    format: date-time

  - `List<UserProfileEnforcementAction> enforcementActions`

    The enforcement actions open on this profile; empty when none is open. Absent under the `user-profiles-2026-09-04` and earlier beta headers.

    - `class UserProfileEnforcementActionRestriction`

      Anthropic has limited how it serves the end user until the action is resolved. The end user may still be served in part.

      - `JsonValue type = "restriction"`

      - `String id`

        The action's ID (`enac_...`), stable while the action is open.

      - `Optional<UserProfileEnforcementActionNextStep> action`

        The next step on the action: `verify` or `null`. `verify`: the end user can clear it now by passing an identity check. `null`: there is nothing the end user can do now to clear it, including while Anthropic reviews an identity check the end user submitted.

      - `Optional<OffsetDateTime> expiresAt`

        When the action ends on its own, in RFC 3339 format; it stops showing once this time has passed. `null` when it has no end date, and always `null` when `reason` is `account_compromise`.

        format: date-time

      - `OffsetDateTime openedAt`

        When Anthropic opened the action, in RFC 3339 format.

        format: date-time

      - `UserProfileEnforcementActionReason reason`

        Why Anthropic placed the limit: `unsupported_region`, `fraud_or_abuse`, `high_harm`, `usage_policy_violation`, `account_compromise` or `unspecified`.

        - `UNSUPPORTED_REGION("unsupported_region")`

        - `FRAUD_OR_ABUSE("fraud_or_abuse")`

        - `HIGH_HARM("high_harm")`

        - `USAGE_POLICY_VIOLATION("usage_policy_violation")`

        - `ACCOUNT_COMPROMISE("account_compromise")`

        - `UNSPECIFIED("unspecified")`

    - `class UserProfileEnforcementActionBan`

      Anthropic has stopped serving the end user where the ban applies and does not plan to serve them there again.

      - `JsonValue type = "ban"`

      - `String id`

        The action's ID (`enac_...`), stable while the action is open.

      - `Optional<UserProfileEnforcementActionNextStep> action`

        Always `null`: the end user cannot clear a ban.

      - `Optional<OffsetDateTime> expiresAt`

        Always `null`: a ban has no end date.

        format: date-time

      - `OffsetDateTime openedAt`

        When Anthropic opened the action, in RFC 3339 format.

        format: date-time

      - `UserProfileEnforcementActionReason reason`

        Why Anthropic placed the limit: `unsupported_region`, `fraud_or_abuse`, `high_harm`, `usage_policy_violation`, `account_compromise` or `unspecified`.

  - `UserProfileEnforcementStatus enforcementStatus`

    Anthropic's enforcement status of this profile, from its open enforcement actions and any identity check under review, by the first rule that applies: `banned` while any open action is a `ban`; `pending` while a restriction that an identity check can clear is open, the end user has submitted that check, Anthropic's review of it has not ended, and no open action's `reason` is `account_compromise`; `restricted` while any action is open; `unrestricted` while none is. Absent under the `user-profiles-2026-09-04` and earlier beta headers.

    - `UNRESTRICTED("unrestricted")`

    - `PENDING("pending")`

    - `RESTRICTED("restricted")`

    - `BANNED("banned")`

  - `UserProfileExternalUserDetails externalUserDetails`

    Details about the entity this profile represents, as the platform states them; not verified by Anthropic. Every field is present, `null` until the platform supplies a value. Absent under the legacy `user-profiles-2026-03-24` and `user-profiles-2026-08-18` beta headers, which serve `reference_id` as the top-level `external_id` and, under `user-profiles-2026-08-18`, `onboarded_at` as `external_user_onboarded_at`.

    - `Optional<UserProfileExternalUserAccountStatus> accountStatus`

      The status of the entity's account on the platform: `active`, `suspended` or `blocked`. `null` until the platform supplies one.

      - `ACTIVE("active")`

        The platform has neither restricted nor barred the account of the entity that the user profile represents.

      - `SUSPENDED("suspended")`

        The platform has restricted the account of the entity that the user profile represents and may restore it.

      - `BLOCKED("blocked")`

        The platform has barred the account of the entity that the user profile represents.

    - `Optional<String> country`

      The country the platform associates with the entity, as an ISO 3166-1 alpha-2 code. `null` until the platform supplies one.

    - `Optional<String> emailHash`

      The platform-computed hash of the entity's email address. `null` until the platform supplies one.

    - `Optional<UserProfileExternalUserEntityType> entityType`

      What kind of entity the profile represents: `individual`, `business`, `non_profit` or `government`. `null` until the platform supplies one.

      - `INDIVIDUAL("individual")`

      - `BUSINESS("business")`

      - `NON_PROFIT("non_profit")`

      - `GOVERNMENT("government")`

    - `Optional<String> nameHash`

      The platform-computed hash of the entity's name. `null` until the platform supplies one.

    - `Optional<OffsetDateTime> onboardedAt`

      When the entity opened its account with the platform, as stated by the platform, in RFC 3339 format (UTC). `null` until the platform supplies one.

      format: date-time

    - `Optional<String> referenceId`

      The platform's own reference for the entity. `null` until the platform supplies one.

  - `Metadata metadata`

    Arbitrary key-value metadata. Maximum 16 pairs, keys up to 64 chars, values up to 512 chars.

  - `Optional<String> name`

    Real-world name of the entity this profile represents (company or individual). For a company the platform resells Claude access to (`access_type` `passthrough`) this is that company's name. `null` until the platform supplies one.

  - `UserProfilePrograms programs`

    The profile's standing in each Anthropic program, such as the Cyber Verification Program. Present when the request sends no user-profiles beta header; absent under the `user-profiles-2026-09-04` and earlier beta headers, which serve `trust_grants` instead.

    - `Optional<UserProfileCyberProgram> cyber`

      The profile's standing in the Cyber Verification Program. `null` when the profile has no status in it. Only retrieving the profile gives the full answer: a list or update response can show `null`, or a status other than `active`, for a profile that reads `active` when retrieved.

      - `Optional<UserProfileCyberRequirements> requirements`

        What a request that names the profile must allow to get the relaxed safeguards of every `active` tier. `null` when no tier is `active`, and wherever `tiers` is `{}`.

        - `boolean dataRetention`

          Whether Anthropic must be able to retain the request's inference data.

        - `boolean humanReview`

          Whether Anthropic personnel must be allowed to review the data retained from the request.

      - `UserProfileProgramStatus status`

        `active` when at least one tier is `active`, or when the profile has the program's access to earlier models. That access is not a tier: a profile that has it alone reads `active` with every tier `inactive`, or with `tiers` `{}` on a response that does not report tiers. When nothing is `active`, `pending` means that an application or enrollment is under review, or that what Anthropic approved does not yet apply to this profile, and `rejected` means that the application or enrollment was declined.

        - `ACTIVE("active")`

          The profile is in the program.

        - `PENDING("pending")`

          The profile is not in the program yet, and something is still awaited.

        - `REJECTED("rejected")`

          The profile is not in the program and nothing is awaited: Anthropic has declined, or has withdrawn an earlier approval.

      - `Tiers tiers`

        The program's tiers, keyed by tier: `a` (Specialized Access), `b` (Red Team Access) and `c` (Defense Access). A response reports either every tier or none. When it reports them, as retrieving the profile normally does, every tier has a key, whether or not it applies to the profile. When it does not, as in the list of user profiles, `tiers` is `{}`, which does not mean that the tiers are inactive. No tier implies another, so read the tier you need. Anthropic may add tiers; ignore a key you do not recognize.

        - `Status status`

          `active` when the tier applies to the profile, otherwise `inactive`. The response does not say why a tier is `inactive`: it can be in review, declined, withdrawn, never applied for, or approved but not applied to this profile.

          - `ACTIVE("active")`

          - `INACTIVE("inactive")`

    - `Optional<UserProfileEfsProgram> efs`

      The profile's standing in Enterprise Frontier Safeguards. `null` unless the platform's attestation for the program is in place on this profile, or the entity it represents has applied to the program. A list of user profiles does not report this program: there it reads `null` for every profile, so retrieve the profile to read it.

      - `Features features`

        The program's features, keyed by feature: `data_retention_exemption` (use of models that normally require data retention, without the data being retained), `cmek` (customer-managed encryption keys) and `storage` (customer-owned storage). Every feature that the caller's organization may read has a key, whether or not it is approved; a missing key does not mean that the feature is inactive. Anthropic may add features; ignore a key you do not recognize.

        - `Status status`

          `active` when Anthropic has approved the entity the profile represents to use the feature, otherwise `inactive`. `active` does not mean that the feature is set up or switched on, which is a separate step.

          - `ACTIVE("active")`

          - `INACTIVE("inactive")`

      - `UserProfileProgramStatus status`

        Anthropic's decision on the entity the profile represents: `pending` while it is awaited, `active` once Anthropic has approved the entity for the program, or `rejected` once Anthropic has declined or has removed the entity from the program. `active` does not mean that any one feature is approved: read the feature you need in `features`.

  - `OffsetDateTime updatedAt`

    When this user profile was last modified, in RFC 3339 format. It normally also updates shortly after Anthropic gives the profile an approval or withdraws one. Other changes to the statuses that Anthropic reports do not always update it, so read the status itself rather than watching this timestamp.

    format: date-time

### Example

```java
package com.anthropic.example;

import com.anthropic.client.AnthropicClient;
import com.anthropic.client.okhttp.AnthropicOkHttpClient;
import com.anthropic.models.userprofiles.UserProfile;
import com.anthropic.models.userprofiles.UserProfileCreateParams;

public final class Main {
    private Main() {}

    public static void main(String[] args) {
        AnthropicClient client = AnthropicOkHttpClient.fromEnv();

        UserProfile userProfile = client.userProfiles().create();
    }
}
```

#### Response (200)

```json
{
  "id": "uprof_011CZkZCu8hGbp5mYRQgUmz9",
  "access_type": "application",
  "created_at": "2026-03-15T10:00:00Z",
  "enforcement_actions": [],
  "enforcement_status": "unrestricted",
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
      "tiers": {
        "a": {
          "status": "inactive"
        },
        "b": {
          "status": "inactive"
        },
        "c": {
          "status": "inactive"
        }
      }
    },
    "efs": null
  },
  "type": "user_profile",
  "updated_at": "2026-03-15T10:00:00Z"
}
```

### Example (Claude Platform on AWS)

```java
package com.anthropic.example;

import com.anthropic.aws.backends.AwsBackend;
import com.anthropic.client.AnthropicClient;
import com.anthropic.client.okhttp.AnthropicOkHttpClient;
import com.anthropic.models.userprofiles.UserProfile;
import com.anthropic.models.userprofiles.UserProfileCreateParams;

public final class Main {
    private Main() {}

    public static void main(String[] args) {
        AnthropicClient client = AnthropicOkHttpClient.builder()
            .backend(AwsBackend.fromEnv())
            .build();

        UserProfile userProfile = client.userProfiles().create();
    }
}
```

### Example (Google Cloud, Anthropic managed)

```java
package com.anthropic.example;

import com.anthropic.client.AnthropicClient;
import com.anthropic.client.okhttp.AnthropicOkHttpClient;
import com.anthropic.googlecloud.backends.GoogleCloudBackend;
import com.anthropic.models.userprofiles.UserProfile;
import com.anthropic.models.userprofiles.UserProfileCreateParams;

public final class Main {
    private Main() {}

    public static void main(String[] args) {
        AnthropicClient client = AnthropicOkHttpClient.builder()
            .backend(GoogleCloudBackend.fromEnv())
            .build();

        UserProfile userProfile = client.userProfiles().create();
    }
}
```

## List User Profiles

`UserProfileListPage userProfiles().list(params = UserProfileListParams.none(), requestOptions = RequestOptions.none())`

**GET** `/v1/user_profiles`

List the user profiles in your organization, newest first by default.

See the [User profiles guide](https://platform.claude.com/docs/en/manage-claude/user-profiles?sdk_languages=java) for how to set up and manage profiles.

### Parameters

- `UserProfileListParams params`

  - `Optional<List<UserProfileEnforcementStatus>> enforcementStatus` (query parameter)

    Return only the user profiles whose `enforcement_status` is one of these values: `unrestricted`, `pending`, `restricted` or `banned`. Repeat the parameter to match any of several. With it set, a page may hold fewer than `limit` profiles, or none, and still carry a `next_page`: the service examines a bounded number of profiles per request, and only a null `next_page` means the listing is complete. Rejected with `invalid_request_error` under the `user-profiles-2026-09-04` and earlier beta headers. Fails with `overloaded_error` when a profile's enforcement actions cannot be read for the moment.

    - `UNRESTRICTED("unrestricted")`

    - `PENDING("pending")`

    - `RESTRICTED("restricted")`

    - `BANNED("banned")`

  - `Optional<Integer> limit` (query parameter)

    The maximum number of user profiles to return, from 1 to 100. Defaults to 20.

    format: int32

  - `Optional<UserProfileListOrder> order` (query parameter)

    The sort direction, applied to the field that `order_by` selects. Defaults to `desc`.

  - `Optional<UserProfileListOrderBy> orderBy` (query parameter)

    The field to sort user profiles by, in the direction that `order` sets. Defaults to `created_at`.

  - `Optional<String> page` (query parameter)

    The cursor for the page to return, taken from `next_page` in a previous response.

    Leave it out to get the first page.

  - `Optional<String> workspaceId` (header parameter)

    Optional header to select the Workspace for this request. The value is a Workspace ID (for example, `wrkspc_011CZkZaBF1tNoB5wlCeusgy`).

    Only needed for credentials that can act on more than one Workspace. A credential that belongs to a specific Workspace may omit it; if sent, it must match that Workspace.

### Returns

- `class UserProfile`

  A record of an entity that the platform serves through the API, such as an end-user of the platform's product or a company that the platform resells Claude access to.

  A Messages, Message Batches or token counting request can send a profile's `id` in the `anthropic-user-profile-id` header to attribute the request to that entity.

  - `JsonValue type = "user_profile"`

    Object type. Always `user_profile`.

  - `String id`

    Unique identifier for this user profile, prefixed `uprof_`.

  - `UserProfileAccessType accessType`

    How the platform uses the API for this entity: `application` (default) or `passthrough`. Absent under the legacy `user-profiles-2026-03-24` beta header.

    - `APPLICATION("application")`

      The user profile represents an individual end-user of a product that the platform builds on the API. New profiles get this value by default.

    - `PASSTHROUGH("passthrough")`

      The user profile represents a company that the platform resells Claude access to.

  - `OffsetDateTime createdAt`

    When this user profile was created, in RFC 3339 format.

    format: date-time

  - `List<UserProfileEnforcementAction> enforcementActions`

    The enforcement actions open on this profile; empty when none is open. Absent under the `user-profiles-2026-09-04` and earlier beta headers.

    - `class UserProfileEnforcementActionRestriction`

      Anthropic has limited how it serves the end user until the action is resolved. The end user may still be served in part.

      - `JsonValue type = "restriction"`

      - `String id`

        The action's ID (`enac_...`), stable while the action is open.

      - `Optional<UserProfileEnforcementActionNextStep> action`

        The next step on the action: `verify` or `null`. `verify`: the end user can clear it now by passing an identity check. `null`: there is nothing the end user can do now to clear it, including while Anthropic reviews an identity check the end user submitted.

      - `Optional<OffsetDateTime> expiresAt`

        When the action ends on its own, in RFC 3339 format; it stops showing once this time has passed. `null` when it has no end date, and always `null` when `reason` is `account_compromise`.

        format: date-time

      - `OffsetDateTime openedAt`

        When Anthropic opened the action, in RFC 3339 format.

        format: date-time

      - `UserProfileEnforcementActionReason reason`

        Why Anthropic placed the limit: `unsupported_region`, `fraud_or_abuse`, `high_harm`, `usage_policy_violation`, `account_compromise` or `unspecified`.

        - `UNSUPPORTED_REGION("unsupported_region")`

        - `FRAUD_OR_ABUSE("fraud_or_abuse")`

        - `HIGH_HARM("high_harm")`

        - `USAGE_POLICY_VIOLATION("usage_policy_violation")`

        - `ACCOUNT_COMPROMISE("account_compromise")`

        - `UNSPECIFIED("unspecified")`

    - `class UserProfileEnforcementActionBan`

      Anthropic has stopped serving the end user where the ban applies and does not plan to serve them there again.

      - `JsonValue type = "ban"`

      - `String id`

        The action's ID (`enac_...`), stable while the action is open.

      - `Optional<UserProfileEnforcementActionNextStep> action`

        Always `null`: the end user cannot clear a ban.

      - `Optional<OffsetDateTime> expiresAt`

        Always `null`: a ban has no end date.

        format: date-time

      - `OffsetDateTime openedAt`

        When Anthropic opened the action, in RFC 3339 format.

        format: date-time

      - `UserProfileEnforcementActionReason reason`

        Why Anthropic placed the limit: `unsupported_region`, `fraud_or_abuse`, `high_harm`, `usage_policy_violation`, `account_compromise` or `unspecified`.

  - `UserProfileEnforcementStatus enforcementStatus`

    Anthropic's enforcement status of this profile, from its open enforcement actions and any identity check under review, by the first rule that applies: `banned` while any open action is a `ban`; `pending` while a restriction that an identity check can clear is open, the end user has submitted that check, Anthropic's review of it has not ended, and no open action's `reason` is `account_compromise`; `restricted` while any action is open; `unrestricted` while none is. Absent under the `user-profiles-2026-09-04` and earlier beta headers.

    - `UNRESTRICTED("unrestricted")`

    - `PENDING("pending")`

    - `RESTRICTED("restricted")`

    - `BANNED("banned")`

  - `UserProfileExternalUserDetails externalUserDetails`

    Details about the entity this profile represents, as the platform states them; not verified by Anthropic. Every field is present, `null` until the platform supplies a value. Absent under the legacy `user-profiles-2026-03-24` and `user-profiles-2026-08-18` beta headers, which serve `reference_id` as the top-level `external_id` and, under `user-profiles-2026-08-18`, `onboarded_at` as `external_user_onboarded_at`.

    - `Optional<UserProfileExternalUserAccountStatus> accountStatus`

      The status of the entity's account on the platform: `active`, `suspended` or `blocked`. `null` until the platform supplies one.

      - `ACTIVE("active")`

        The platform has neither restricted nor barred the account of the entity that the user profile represents.

      - `SUSPENDED("suspended")`

        The platform has restricted the account of the entity that the user profile represents and may restore it.

      - `BLOCKED("blocked")`

        The platform has barred the account of the entity that the user profile represents.

    - `Optional<String> country`

      The country the platform associates with the entity, as an ISO 3166-1 alpha-2 code. `null` until the platform supplies one.

    - `Optional<String> emailHash`

      The platform-computed hash of the entity's email address. `null` until the platform supplies one.

    - `Optional<UserProfileExternalUserEntityType> entityType`

      What kind of entity the profile represents: `individual`, `business`, `non_profit` or `government`. `null` until the platform supplies one.

      - `INDIVIDUAL("individual")`

      - `BUSINESS("business")`

      - `NON_PROFIT("non_profit")`

      - `GOVERNMENT("government")`

    - `Optional<String> nameHash`

      The platform-computed hash of the entity's name. `null` until the platform supplies one.

    - `Optional<OffsetDateTime> onboardedAt`

      When the entity opened its account with the platform, as stated by the platform, in RFC 3339 format (UTC). `null` until the platform supplies one.

      format: date-time

    - `Optional<String> referenceId`

      The platform's own reference for the entity. `null` until the platform supplies one.

  - `Metadata metadata`

    Arbitrary key-value metadata. Maximum 16 pairs, keys up to 64 chars, values up to 512 chars.

  - `Optional<String> name`

    Real-world name of the entity this profile represents (company or individual). For a company the platform resells Claude access to (`access_type` `passthrough`) this is that company's name. `null` until the platform supplies one.

  - `UserProfilePrograms programs`

    The profile's standing in each Anthropic program, such as the Cyber Verification Program. Present when the request sends no user-profiles beta header; absent under the `user-profiles-2026-09-04` and earlier beta headers, which serve `trust_grants` instead.

    - `Optional<UserProfileCyberProgram> cyber`

      The profile's standing in the Cyber Verification Program. `null` when the profile has no status in it. Only retrieving the profile gives the full answer: a list or update response can show `null`, or a status other than `active`, for a profile that reads `active` when retrieved.

      - `Optional<UserProfileCyberRequirements> requirements`

        What a request that names the profile must allow to get the relaxed safeguards of every `active` tier. `null` when no tier is `active`, and wherever `tiers` is `{}`.

        - `boolean dataRetention`

          Whether Anthropic must be able to retain the request's inference data.

        - `boolean humanReview`

          Whether Anthropic personnel must be allowed to review the data retained from the request.

      - `UserProfileProgramStatus status`

        `active` when at least one tier is `active`, or when the profile has the program's access to earlier models. That access is not a tier: a profile that has it alone reads `active` with every tier `inactive`, or with `tiers` `{}` on a response that does not report tiers. When nothing is `active`, `pending` means that an application or enrollment is under review, or that what Anthropic approved does not yet apply to this profile, and `rejected` means that the application or enrollment was declined.

        - `ACTIVE("active")`

          The profile is in the program.

        - `PENDING("pending")`

          The profile is not in the program yet, and something is still awaited.

        - `REJECTED("rejected")`

          The profile is not in the program and nothing is awaited: Anthropic has declined, or has withdrawn an earlier approval.

      - `Tiers tiers`

        The program's tiers, keyed by tier: `a` (Specialized Access), `b` (Red Team Access) and `c` (Defense Access). A response reports either every tier or none. When it reports them, as retrieving the profile normally does, every tier has a key, whether or not it applies to the profile. When it does not, as in the list of user profiles, `tiers` is `{}`, which does not mean that the tiers are inactive. No tier implies another, so read the tier you need. Anthropic may add tiers; ignore a key you do not recognize.

        - `Status status`

          `active` when the tier applies to the profile, otherwise `inactive`. The response does not say why a tier is `inactive`: it can be in review, declined, withdrawn, never applied for, or approved but not applied to this profile.

          - `ACTIVE("active")`

          - `INACTIVE("inactive")`

    - `Optional<UserProfileEfsProgram> efs`

      The profile's standing in Enterprise Frontier Safeguards. `null` unless the platform's attestation for the program is in place on this profile, or the entity it represents has applied to the program. A list of user profiles does not report this program: there it reads `null` for every profile, so retrieve the profile to read it.

      - `Features features`

        The program's features, keyed by feature: `data_retention_exemption` (use of models that normally require data retention, without the data being retained), `cmek` (customer-managed encryption keys) and `storage` (customer-owned storage). Every feature that the caller's organization may read has a key, whether or not it is approved; a missing key does not mean that the feature is inactive. Anthropic may add features; ignore a key you do not recognize.

        - `Status status`

          `active` when Anthropic has approved the entity the profile represents to use the feature, otherwise `inactive`. `active` does not mean that the feature is set up or switched on, which is a separate step.

          - `ACTIVE("active")`

          - `INACTIVE("inactive")`

      - `UserProfileProgramStatus status`

        Anthropic's decision on the entity the profile represents: `pending` while it is awaited, `active` once Anthropic has approved the entity for the program, or `rejected` once Anthropic has declined or has removed the entity from the program. `active` does not mean that any one feature is approved: read the feature you need in `features`.

  - `OffsetDateTime updatedAt`

    When this user profile was last modified, in RFC 3339 format. It normally also updates shortly after Anthropic gives the profile an approval or withdraws one. Other changes to the statuses that Anthropic reports do not always update it, so read the status itself rather than watching this timestamp.

    format: date-time

### Example

```java
package com.anthropic.example;

import com.anthropic.client.AnthropicClient;
import com.anthropic.client.okhttp.AnthropicOkHttpClient;
import com.anthropic.models.userprofiles.UserProfileListPage;
import com.anthropic.models.userprofiles.UserProfileListParams;

public final class Main {
    private Main() {}

    public static void main(String[] args) {
        AnthropicClient client = AnthropicOkHttpClient.fromEnv();

        UserProfileListPage page = client.userProfiles().list();
    }
}
```

#### Response (200)

```json
{
  "data": [
    {
      "id": "uprof_011CZkZCu8hGbp5mYRQgUmz9",
      "access_type": "application",
      "created_at": "2026-03-15T10:00:00Z",
      "enforcement_actions": [],
      "enforcement_status": "unrestricted",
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

### Example (Claude Platform on AWS)

```java
package com.anthropic.example;

import com.anthropic.aws.backends.AwsBackend;
import com.anthropic.client.AnthropicClient;
import com.anthropic.client.okhttp.AnthropicOkHttpClient;
import com.anthropic.models.userprofiles.UserProfileListPage;
import com.anthropic.models.userprofiles.UserProfileListParams;

public final class Main {
    private Main() {}

    public static void main(String[] args) {
        AnthropicClient client = AnthropicOkHttpClient.builder()
            .backend(AwsBackend.fromEnv())
            .build();

        UserProfileListPage page = client.userProfiles().list();
    }
}
```

### Example (Google Cloud, Anthropic managed)

```java
package com.anthropic.example;

import com.anthropic.client.AnthropicClient;
import com.anthropic.client.okhttp.AnthropicOkHttpClient;
import com.anthropic.googlecloud.backends.GoogleCloudBackend;
import com.anthropic.models.userprofiles.UserProfileListPage;
import com.anthropic.models.userprofiles.UserProfileListParams;

public final class Main {
    private Main() {}

    public static void main(String[] args) {
        AnthropicClient client = AnthropicOkHttpClient.builder()
            .backend(GoogleCloudBackend.fromEnv())
            .build();

        UserProfileListPage page = client.userProfiles().list();
    }
}
```

## Get User Profile

`UserProfile userProfiles().retrieve(params = UserProfileRetrieveParams.none(), requestOptions = RequestOptions.none())`

**GET** `/v1/user_profiles/{user_profile_id}`

Get a user profile by ID to check the details stored for it.

See the [User profiles guide](https://platform.claude.com/docs/en/manage-claude/user-profiles?sdk_languages=java) for how to set up and manage profiles.

### Parameters

- `UserProfileRetrieveParams params`

  - `Optional<String> userProfileId` (path parameter)

    The ID of the user profile to get (`uprof_...`).

  - `Optional<String> workspaceId` (header parameter)

    Optional header to select the Workspace for this request. The value is a Workspace ID (for example, `wrkspc_011CZkZaBF1tNoB5wlCeusgy`).

    Only needed for credentials that can act on more than one Workspace. A credential that belongs to a specific Workspace may omit it; if sent, it must match that Workspace.

### Returns

- `class UserProfile`

  A record of an entity that the platform serves through the API, such as an end-user of the platform's product or a company that the platform resells Claude access to.

  A Messages, Message Batches or token counting request can send a profile's `id` in the `anthropic-user-profile-id` header to attribute the request to that entity.

  - `JsonValue type = "user_profile"`

    Object type. Always `user_profile`.

  - `String id`

    Unique identifier for this user profile, prefixed `uprof_`.

  - `UserProfileAccessType accessType`

    How the platform uses the API for this entity: `application` (default) or `passthrough`. Absent under the legacy `user-profiles-2026-03-24` beta header.

    - `APPLICATION("application")`

      The user profile represents an individual end-user of a product that the platform builds on the API. New profiles get this value by default.

    - `PASSTHROUGH("passthrough")`

      The user profile represents a company that the platform resells Claude access to.

  - `OffsetDateTime createdAt`

    When this user profile was created, in RFC 3339 format.

    format: date-time

  - `List<UserProfileEnforcementAction> enforcementActions`

    The enforcement actions open on this profile; empty when none is open. Absent under the `user-profiles-2026-09-04` and earlier beta headers.

    - `class UserProfileEnforcementActionRestriction`

      Anthropic has limited how it serves the end user until the action is resolved. The end user may still be served in part.

      - `JsonValue type = "restriction"`

      - `String id`

        The action's ID (`enac_...`), stable while the action is open.

      - `Optional<UserProfileEnforcementActionNextStep> action`

        The next step on the action: `verify` or `null`. `verify`: the end user can clear it now by passing an identity check. `null`: there is nothing the end user can do now to clear it, including while Anthropic reviews an identity check the end user submitted.

      - `Optional<OffsetDateTime> expiresAt`

        When the action ends on its own, in RFC 3339 format; it stops showing once this time has passed. `null` when it has no end date, and always `null` when `reason` is `account_compromise`.

        format: date-time

      - `OffsetDateTime openedAt`

        When Anthropic opened the action, in RFC 3339 format.

        format: date-time

      - `UserProfileEnforcementActionReason reason`

        Why Anthropic placed the limit: `unsupported_region`, `fraud_or_abuse`, `high_harm`, `usage_policy_violation`, `account_compromise` or `unspecified`.

        - `UNSUPPORTED_REGION("unsupported_region")`

        - `FRAUD_OR_ABUSE("fraud_or_abuse")`

        - `HIGH_HARM("high_harm")`

        - `USAGE_POLICY_VIOLATION("usage_policy_violation")`

        - `ACCOUNT_COMPROMISE("account_compromise")`

        - `UNSPECIFIED("unspecified")`

    - `class UserProfileEnforcementActionBan`

      Anthropic has stopped serving the end user where the ban applies and does not plan to serve them there again.

      - `JsonValue type = "ban"`

      - `String id`

        The action's ID (`enac_...`), stable while the action is open.

      - `Optional<UserProfileEnforcementActionNextStep> action`

        Always `null`: the end user cannot clear a ban.

      - `Optional<OffsetDateTime> expiresAt`

        Always `null`: a ban has no end date.

        format: date-time

      - `OffsetDateTime openedAt`

        When Anthropic opened the action, in RFC 3339 format.

        format: date-time

      - `UserProfileEnforcementActionReason reason`

        Why Anthropic placed the limit: `unsupported_region`, `fraud_or_abuse`, `high_harm`, `usage_policy_violation`, `account_compromise` or `unspecified`.

  - `UserProfileEnforcementStatus enforcementStatus`

    Anthropic's enforcement status of this profile, from its open enforcement actions and any identity check under review, by the first rule that applies: `banned` while any open action is a `ban`; `pending` while a restriction that an identity check can clear is open, the end user has submitted that check, Anthropic's review of it has not ended, and no open action's `reason` is `account_compromise`; `restricted` while any action is open; `unrestricted` while none is. Absent under the `user-profiles-2026-09-04` and earlier beta headers.

    - `UNRESTRICTED("unrestricted")`

    - `PENDING("pending")`

    - `RESTRICTED("restricted")`

    - `BANNED("banned")`

  - `UserProfileExternalUserDetails externalUserDetails`

    Details about the entity this profile represents, as the platform states them; not verified by Anthropic. Every field is present, `null` until the platform supplies a value. Absent under the legacy `user-profiles-2026-03-24` and `user-profiles-2026-08-18` beta headers, which serve `reference_id` as the top-level `external_id` and, under `user-profiles-2026-08-18`, `onboarded_at` as `external_user_onboarded_at`.

    - `Optional<UserProfileExternalUserAccountStatus> accountStatus`

      The status of the entity's account on the platform: `active`, `suspended` or `blocked`. `null` until the platform supplies one.

      - `ACTIVE("active")`

        The platform has neither restricted nor barred the account of the entity that the user profile represents.

      - `SUSPENDED("suspended")`

        The platform has restricted the account of the entity that the user profile represents and may restore it.

      - `BLOCKED("blocked")`

        The platform has barred the account of the entity that the user profile represents.

    - `Optional<String> country`

      The country the platform associates with the entity, as an ISO 3166-1 alpha-2 code. `null` until the platform supplies one.

    - `Optional<String> emailHash`

      The platform-computed hash of the entity's email address. `null` until the platform supplies one.

    - `Optional<UserProfileExternalUserEntityType> entityType`

      What kind of entity the profile represents: `individual`, `business`, `non_profit` or `government`. `null` until the platform supplies one.

      - `INDIVIDUAL("individual")`

      - `BUSINESS("business")`

      - `NON_PROFIT("non_profit")`

      - `GOVERNMENT("government")`

    - `Optional<String> nameHash`

      The platform-computed hash of the entity's name. `null` until the platform supplies one.

    - `Optional<OffsetDateTime> onboardedAt`

      When the entity opened its account with the platform, as stated by the platform, in RFC 3339 format (UTC). `null` until the platform supplies one.

      format: date-time

    - `Optional<String> referenceId`

      The platform's own reference for the entity. `null` until the platform supplies one.

  - `Metadata metadata`

    Arbitrary key-value metadata. Maximum 16 pairs, keys up to 64 chars, values up to 512 chars.

  - `Optional<String> name`

    Real-world name of the entity this profile represents (company or individual). For a company the platform resells Claude access to (`access_type` `passthrough`) this is that company's name. `null` until the platform supplies one.

  - `UserProfilePrograms programs`

    The profile's standing in each Anthropic program, such as the Cyber Verification Program. Present when the request sends no user-profiles beta header; absent under the `user-profiles-2026-09-04` and earlier beta headers, which serve `trust_grants` instead.

    - `Optional<UserProfileCyberProgram> cyber`

      The profile's standing in the Cyber Verification Program. `null` when the profile has no status in it. Only retrieving the profile gives the full answer: a list or update response can show `null`, or a status other than `active`, for a profile that reads `active` when retrieved.

      - `Optional<UserProfileCyberRequirements> requirements`

        What a request that names the profile must allow to get the relaxed safeguards of every `active` tier. `null` when no tier is `active`, and wherever `tiers` is `{}`.

        - `boolean dataRetention`

          Whether Anthropic must be able to retain the request's inference data.

        - `boolean humanReview`

          Whether Anthropic personnel must be allowed to review the data retained from the request.

      - `UserProfileProgramStatus status`

        `active` when at least one tier is `active`, or when the profile has the program's access to earlier models. That access is not a tier: a profile that has it alone reads `active` with every tier `inactive`, or with `tiers` `{}` on a response that does not report tiers. When nothing is `active`, `pending` means that an application or enrollment is under review, or that what Anthropic approved does not yet apply to this profile, and `rejected` means that the application or enrollment was declined.

        - `ACTIVE("active")`

          The profile is in the program.

        - `PENDING("pending")`

          The profile is not in the program yet, and something is still awaited.

        - `REJECTED("rejected")`

          The profile is not in the program and nothing is awaited: Anthropic has declined, or has withdrawn an earlier approval.

      - `Tiers tiers`

        The program's tiers, keyed by tier: `a` (Specialized Access), `b` (Red Team Access) and `c` (Defense Access). A response reports either every tier or none. When it reports them, as retrieving the profile normally does, every tier has a key, whether or not it applies to the profile. When it does not, as in the list of user profiles, `tiers` is `{}`, which does not mean that the tiers are inactive. No tier implies another, so read the tier you need. Anthropic may add tiers; ignore a key you do not recognize.

        - `Status status`

          `active` when the tier applies to the profile, otherwise `inactive`. The response does not say why a tier is `inactive`: it can be in review, declined, withdrawn, never applied for, or approved but not applied to this profile.

          - `ACTIVE("active")`

          - `INACTIVE("inactive")`

    - `Optional<UserProfileEfsProgram> efs`

      The profile's standing in Enterprise Frontier Safeguards. `null` unless the platform's attestation for the program is in place on this profile, or the entity it represents has applied to the program. A list of user profiles does not report this program: there it reads `null` for every profile, so retrieve the profile to read it.

      - `Features features`

        The program's features, keyed by feature: `data_retention_exemption` (use of models that normally require data retention, without the data being retained), `cmek` (customer-managed encryption keys) and `storage` (customer-owned storage). Every feature that the caller's organization may read has a key, whether or not it is approved; a missing key does not mean that the feature is inactive. Anthropic may add features; ignore a key you do not recognize.

        - `Status status`

          `active` when Anthropic has approved the entity the profile represents to use the feature, otherwise `inactive`. `active` does not mean that the feature is set up or switched on, which is a separate step.

          - `ACTIVE("active")`

          - `INACTIVE("inactive")`

      - `UserProfileProgramStatus status`

        Anthropic's decision on the entity the profile represents: `pending` while it is awaited, `active` once Anthropic has approved the entity for the program, or `rejected` once Anthropic has declined or has removed the entity from the program. `active` does not mean that any one feature is approved: read the feature you need in `features`.

  - `OffsetDateTime updatedAt`

    When this user profile was last modified, in RFC 3339 format. It normally also updates shortly after Anthropic gives the profile an approval or withdraws one. Other changes to the statuses that Anthropic reports do not always update it, so read the status itself rather than watching this timestamp.

    format: date-time

### Example

```java
package com.anthropic.example;

import com.anthropic.client.AnthropicClient;
import com.anthropic.client.okhttp.AnthropicOkHttpClient;
import com.anthropic.models.userprofiles.UserProfile;
import com.anthropic.models.userprofiles.UserProfileRetrieveParams;

public final class Main {
    private Main() {}

    public static void main(String[] args) {
        AnthropicClient client = AnthropicOkHttpClient.fromEnv();

        UserProfile userProfile = client.userProfiles().retrieve("uprof_011CZkZCu8hGbp5mYRQgUmz9");
    }
}
```

#### Response (200)

```json
{
  "id": "uprof_011CZkZCu8hGbp5mYRQgUmz9",
  "access_type": "application",
  "created_at": "2026-03-15T10:00:00Z",
  "enforcement_actions": [],
  "enforcement_status": "unrestricted",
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
      "tiers": {
        "a": {
          "status": "inactive"
        },
        "b": {
          "status": "inactive"
        },
        "c": {
          "status": "inactive"
        }
      }
    },
    "efs": null
  },
  "type": "user_profile",
  "updated_at": "2026-03-15T10:00:00Z"
}
```

### Example (Claude Platform on AWS)

```java
package com.anthropic.example;

import com.anthropic.aws.backends.AwsBackend;
import com.anthropic.client.AnthropicClient;
import com.anthropic.client.okhttp.AnthropicOkHttpClient;
import com.anthropic.models.userprofiles.UserProfile;
import com.anthropic.models.userprofiles.UserProfileRetrieveParams;

public final class Main {
    private Main() {}

    public static void main(String[] args) {
        AnthropicClient client = AnthropicOkHttpClient.builder()
            .backend(AwsBackend.fromEnv())
            .build();

        UserProfile userProfile = client.userProfiles().retrieve("uprof_011CZkZCu8hGbp5mYRQgUmz9");
    }
}
```

### Example (Google Cloud, Anthropic managed)

```java
package com.anthropic.example;

import com.anthropic.client.AnthropicClient;
import com.anthropic.client.okhttp.AnthropicOkHttpClient;
import com.anthropic.googlecloud.backends.GoogleCloudBackend;
import com.anthropic.models.userprofiles.UserProfile;
import com.anthropic.models.userprofiles.UserProfileRetrieveParams;

public final class Main {
    private Main() {}

    public static void main(String[] args) {
        AnthropicClient client = AnthropicOkHttpClient.builder()
            .backend(GoogleCloudBackend.fromEnv())
            .build();

        UserProfile userProfile = client.userProfiles().retrieve("uprof_011CZkZCu8hGbp5mYRQgUmz9");
    }
}
```

## Update User Profile

`UserProfile userProfiles().update(params = UserProfileUpdateParams.none(), requestOptions = RequestOptions.none())`

**POST** `/v1/user_profiles/{user_profile_id}`

Change the details of a user profile, leaving the fields that you don't send as they are.

See the [User profiles guide](https://platform.claude.com/docs/en/manage-claude/user-profiles?sdk_languages=java#update-a-profile) for how each field is updated.

### Parameters

- `UserProfileUpdateParams params`

  - `Optional<String> userProfileId` (path parameter)

    The ID of the user profile to update (`uprof_...`).

  - `Optional<String> workspaceId` (header parameter)

    Optional header to select the Workspace for this request. The value is a Workspace ID (for example, `wrkspc_011CZkZaBF1tNoB5wlCeusgy`).

    Only needed for credentials that can act on more than one Workspace. A credential that belongs to a specific Workspace may omit it; if sent, it must match that Workspace.

  - `Optional<UserProfileAccessType> accessType`

    If present, replaces the stored access type. Omit to leave unchanged.

  - `Optional<UserProfileExternalUserDetailsParams> externalUserDetails`

    Details about the entity this profile represents, as the platform states them. Each field sent replaces the stored value; omit a field to leave it unchanged. Once set, a value cannot be cleared and `null` is rejected. Not accepted under the legacy `user-profiles-2026-03-24` and `user-profiles-2026-08-18` beta headers.

  - `Optional<Metadata> metadata`

    Key-value pairs to merge into the stored metadata. Keys provided overwrite existing values. To remove a key, set its value to an empty string. Keys not provided are left unchanged. Maximum 16 keys, with keys up to 64 characters and values up to 512 characters.

  - `Optional<String> name`

    If present, replaces the stored name. Omit to leave unchanged. Maximum 255 characters.

    minLength: 1, maxLength: 255

### Returns

- `class UserProfile`

  A record of an entity that the platform serves through the API, such as an end-user of the platform's product or a company that the platform resells Claude access to.

  A Messages, Message Batches or token counting request can send a profile's `id` in the `anthropic-user-profile-id` header to attribute the request to that entity.

  - `JsonValue type = "user_profile"`

    Object type. Always `user_profile`.

  - `String id`

    Unique identifier for this user profile, prefixed `uprof_`.

  - `UserProfileAccessType accessType`

    How the platform uses the API for this entity: `application` (default) or `passthrough`. Absent under the legacy `user-profiles-2026-03-24` beta header.

    - `APPLICATION("application")`

      The user profile represents an individual end-user of a product that the platform builds on the API. New profiles get this value by default.

    - `PASSTHROUGH("passthrough")`

      The user profile represents a company that the platform resells Claude access to.

  - `OffsetDateTime createdAt`

    When this user profile was created, in RFC 3339 format.

    format: date-time

  - `List<UserProfileEnforcementAction> enforcementActions`

    The enforcement actions open on this profile; empty when none is open. Absent under the `user-profiles-2026-09-04` and earlier beta headers.

    - `class UserProfileEnforcementActionRestriction`

      Anthropic has limited how it serves the end user until the action is resolved. The end user may still be served in part.

      - `JsonValue type = "restriction"`

      - `String id`

        The action's ID (`enac_...`), stable while the action is open.

      - `Optional<UserProfileEnforcementActionNextStep> action`

        The next step on the action: `verify` or `null`. `verify`: the end user can clear it now by passing an identity check. `null`: there is nothing the end user can do now to clear it, including while Anthropic reviews an identity check the end user submitted.

      - `Optional<OffsetDateTime> expiresAt`

        When the action ends on its own, in RFC 3339 format; it stops showing once this time has passed. `null` when it has no end date, and always `null` when `reason` is `account_compromise`.

        format: date-time

      - `OffsetDateTime openedAt`

        When Anthropic opened the action, in RFC 3339 format.

        format: date-time

      - `UserProfileEnforcementActionReason reason`

        Why Anthropic placed the limit: `unsupported_region`, `fraud_or_abuse`, `high_harm`, `usage_policy_violation`, `account_compromise` or `unspecified`.

        - `UNSUPPORTED_REGION("unsupported_region")`

        - `FRAUD_OR_ABUSE("fraud_or_abuse")`

        - `HIGH_HARM("high_harm")`

        - `USAGE_POLICY_VIOLATION("usage_policy_violation")`

        - `ACCOUNT_COMPROMISE("account_compromise")`

        - `UNSPECIFIED("unspecified")`

    - `class UserProfileEnforcementActionBan`

      Anthropic has stopped serving the end user where the ban applies and does not plan to serve them there again.

      - `JsonValue type = "ban"`

      - `String id`

        The action's ID (`enac_...`), stable while the action is open.

      - `Optional<UserProfileEnforcementActionNextStep> action`

        Always `null`: the end user cannot clear a ban.

      - `Optional<OffsetDateTime> expiresAt`

        Always `null`: a ban has no end date.

        format: date-time

      - `OffsetDateTime openedAt`

        When Anthropic opened the action, in RFC 3339 format.

        format: date-time

      - `UserProfileEnforcementActionReason reason`

        Why Anthropic placed the limit: `unsupported_region`, `fraud_or_abuse`, `high_harm`, `usage_policy_violation`, `account_compromise` or `unspecified`.

  - `UserProfileEnforcementStatus enforcementStatus`

    Anthropic's enforcement status of this profile, from its open enforcement actions and any identity check under review, by the first rule that applies: `banned` while any open action is a `ban`; `pending` while a restriction that an identity check can clear is open, the end user has submitted that check, Anthropic's review of it has not ended, and no open action's `reason` is `account_compromise`; `restricted` while any action is open; `unrestricted` while none is. Absent under the `user-profiles-2026-09-04` and earlier beta headers.

    - `UNRESTRICTED("unrestricted")`

    - `PENDING("pending")`

    - `RESTRICTED("restricted")`

    - `BANNED("banned")`

  - `UserProfileExternalUserDetails externalUserDetails`

    Details about the entity this profile represents, as the platform states them; not verified by Anthropic. Every field is present, `null` until the platform supplies a value. Absent under the legacy `user-profiles-2026-03-24` and `user-profiles-2026-08-18` beta headers, which serve `reference_id` as the top-level `external_id` and, under `user-profiles-2026-08-18`, `onboarded_at` as `external_user_onboarded_at`.

    - `Optional<UserProfileExternalUserAccountStatus> accountStatus`

      The status of the entity's account on the platform: `active`, `suspended` or `blocked`. `null` until the platform supplies one.

      - `ACTIVE("active")`

        The platform has neither restricted nor barred the account of the entity that the user profile represents.

      - `SUSPENDED("suspended")`

        The platform has restricted the account of the entity that the user profile represents and may restore it.

      - `BLOCKED("blocked")`

        The platform has barred the account of the entity that the user profile represents.

    - `Optional<String> country`

      The country the platform associates with the entity, as an ISO 3166-1 alpha-2 code. `null` until the platform supplies one.

    - `Optional<String> emailHash`

      The platform-computed hash of the entity's email address. `null` until the platform supplies one.

    - `Optional<UserProfileExternalUserEntityType> entityType`

      What kind of entity the profile represents: `individual`, `business`, `non_profit` or `government`. `null` until the platform supplies one.

      - `INDIVIDUAL("individual")`

      - `BUSINESS("business")`

      - `NON_PROFIT("non_profit")`

      - `GOVERNMENT("government")`

    - `Optional<String> nameHash`

      The platform-computed hash of the entity's name. `null` until the platform supplies one.

    - `Optional<OffsetDateTime> onboardedAt`

      When the entity opened its account with the platform, as stated by the platform, in RFC 3339 format (UTC). `null` until the platform supplies one.

      format: date-time

    - `Optional<String> referenceId`

      The platform's own reference for the entity. `null` until the platform supplies one.

  - `Metadata metadata`

    Arbitrary key-value metadata. Maximum 16 pairs, keys up to 64 chars, values up to 512 chars.

  - `Optional<String> name`

    Real-world name of the entity this profile represents (company or individual). For a company the platform resells Claude access to (`access_type` `passthrough`) this is that company's name. `null` until the platform supplies one.

  - `UserProfilePrograms programs`

    The profile's standing in each Anthropic program, such as the Cyber Verification Program. Present when the request sends no user-profiles beta header; absent under the `user-profiles-2026-09-04` and earlier beta headers, which serve `trust_grants` instead.

    - `Optional<UserProfileCyberProgram> cyber`

      The profile's standing in the Cyber Verification Program. `null` when the profile has no status in it. Only retrieving the profile gives the full answer: a list or update response can show `null`, or a status other than `active`, for a profile that reads `active` when retrieved.

      - `Optional<UserProfileCyberRequirements> requirements`

        What a request that names the profile must allow to get the relaxed safeguards of every `active` tier. `null` when no tier is `active`, and wherever `tiers` is `{}`.

        - `boolean dataRetention`

          Whether Anthropic must be able to retain the request's inference data.

        - `boolean humanReview`

          Whether Anthropic personnel must be allowed to review the data retained from the request.

      - `UserProfileProgramStatus status`

        `active` when at least one tier is `active`, or when the profile has the program's access to earlier models. That access is not a tier: a profile that has it alone reads `active` with every tier `inactive`, or with `tiers` `{}` on a response that does not report tiers. When nothing is `active`, `pending` means that an application or enrollment is under review, or that what Anthropic approved does not yet apply to this profile, and `rejected` means that the application or enrollment was declined.

        - `ACTIVE("active")`

          The profile is in the program.

        - `PENDING("pending")`

          The profile is not in the program yet, and something is still awaited.

        - `REJECTED("rejected")`

          The profile is not in the program and nothing is awaited: Anthropic has declined, or has withdrawn an earlier approval.

      - `Tiers tiers`

        The program's tiers, keyed by tier: `a` (Specialized Access), `b` (Red Team Access) and `c` (Defense Access). A response reports either every tier or none. When it reports them, as retrieving the profile normally does, every tier has a key, whether or not it applies to the profile. When it does not, as in the list of user profiles, `tiers` is `{}`, which does not mean that the tiers are inactive. No tier implies another, so read the tier you need. Anthropic may add tiers; ignore a key you do not recognize.

        - `Status status`

          `active` when the tier applies to the profile, otherwise `inactive`. The response does not say why a tier is `inactive`: it can be in review, declined, withdrawn, never applied for, or approved but not applied to this profile.

          - `ACTIVE("active")`

          - `INACTIVE("inactive")`

    - `Optional<UserProfileEfsProgram> efs`

      The profile's standing in Enterprise Frontier Safeguards. `null` unless the platform's attestation for the program is in place on this profile, or the entity it represents has applied to the program. A list of user profiles does not report this program: there it reads `null` for every profile, so retrieve the profile to read it.

      - `Features features`

        The program's features, keyed by feature: `data_retention_exemption` (use of models that normally require data retention, without the data being retained), `cmek` (customer-managed encryption keys) and `storage` (customer-owned storage). Every feature that the caller's organization may read has a key, whether or not it is approved; a missing key does not mean that the feature is inactive. Anthropic may add features; ignore a key you do not recognize.

        - `Status status`

          `active` when Anthropic has approved the entity the profile represents to use the feature, otherwise `inactive`. `active` does not mean that the feature is set up or switched on, which is a separate step.

          - `ACTIVE("active")`

          - `INACTIVE("inactive")`

      - `UserProfileProgramStatus status`

        Anthropic's decision on the entity the profile represents: `pending` while it is awaited, `active` once Anthropic has approved the entity for the program, or `rejected` once Anthropic has declined or has removed the entity from the program. `active` does not mean that any one feature is approved: read the feature you need in `features`.

  - `OffsetDateTime updatedAt`

    When this user profile was last modified, in RFC 3339 format. It normally also updates shortly after Anthropic gives the profile an approval or withdraws one. Other changes to the statuses that Anthropic reports do not always update it, so read the status itself rather than watching this timestamp.

    format: date-time

### Example

```java
package com.anthropic.example;

import com.anthropic.client.AnthropicClient;
import com.anthropic.client.okhttp.AnthropicOkHttpClient;
import com.anthropic.models.userprofiles.UserProfile;
import com.anthropic.models.userprofiles.UserProfileUpdateParams;

public final class Main {
    private Main() {}

    public static void main(String[] args) {
        AnthropicClient client = AnthropicOkHttpClient.fromEnv();

        UserProfile userProfile = client.userProfiles().update("uprof_011CZkZCu8hGbp5mYRQgUmz9");
    }
}
```

#### Response (200)

```json
{
  "id": "uprof_011CZkZCu8hGbp5mYRQgUmz9",
  "access_type": "application",
  "created_at": "2026-03-15T10:00:00Z",
  "enforcement_actions": [],
  "enforcement_status": "unrestricted",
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
      "tiers": {
        "a": {
          "status": "inactive"
        },
        "b": {
          "status": "inactive"
        },
        "c": {
          "status": "inactive"
        }
      }
    },
    "efs": null
  },
  "type": "user_profile",
  "updated_at": "2026-03-15T10:00:00Z"
}
```

### Example (Claude Platform on AWS)

```java
package com.anthropic.example;

import com.anthropic.aws.backends.AwsBackend;
import com.anthropic.client.AnthropicClient;
import com.anthropic.client.okhttp.AnthropicOkHttpClient;
import com.anthropic.models.userprofiles.UserProfile;
import com.anthropic.models.userprofiles.UserProfileUpdateParams;

public final class Main {
    private Main() {}

    public static void main(String[] args) {
        AnthropicClient client = AnthropicOkHttpClient.builder()
            .backend(AwsBackend.fromEnv())
            .build();

        UserProfile userProfile = client.userProfiles().update("uprof_011CZkZCu8hGbp5mYRQgUmz9");
    }
}
```

### Example (Google Cloud, Anthropic managed)

```java
package com.anthropic.example;

import com.anthropic.client.AnthropicClient;
import com.anthropic.client.okhttp.AnthropicOkHttpClient;
import com.anthropic.googlecloud.backends.GoogleCloudBackend;
import com.anthropic.models.userprofiles.UserProfile;
import com.anthropic.models.userprofiles.UserProfileUpdateParams;

public final class Main {
    private Main() {}

    public static void main(String[] args) {
        AnthropicClient client = AnthropicOkHttpClient.builder()
            .backend(GoogleCloudBackend.fromEnv())
            .build();

        UserProfile userProfile = client.userProfiles().update("uprof_011CZkZCu8hGbp5mYRQgUmz9");
    }
}
```

## Delete User Profile

`DeletedUserProfile userProfiles().delete(params = UserProfileDeleteParams.none(), requestOptions = RequestOptions.none())`

**DELETE** `/v1/user_profiles/{user_profile_id}`

Delete a user profile, for example when the end customer closes their account.

Stop sending the profile's ID first. See the [User profiles guide](https://platform.claude.com/docs/en/manage-claude/user-profiles?sdk_languages=java#delete-a-profile) for what happens after a delete.

### Parameters

- `UserProfileDeleteParams params`

  - `Optional<String> userProfileId` (path parameter)

    The ID of the user profile to delete (`uprof_...`).

  - `Optional<String> workspaceId` (header parameter)

    Optional header to select the Workspace for this request. The value is a Workspace ID (for example, `wrkspc_011CZkZaBF1tNoB5wlCeusgy`).

    Only needed for credentials that can act on more than one Workspace. A credential that belongs to a specific Workspace may omit it; if sent, it must match that Workspace.

### Returns

- `class DeletedUserProfile`

  - `JsonValue type = "user_profile_deleted"`

    Object type. Always `user_profile_deleted`.

  - `String userProfileId`

    Identifier of the deleted user profile, prefixed `uprof_`.

  - `String id`

    **Deprecated**: Use `user_profile_id` instead; `id` always has the same value.

    Identifier of the deleted user profile, prefixed `uprof_`.

### Example

```java
package com.anthropic.example;

import com.anthropic.client.AnthropicClient;
import com.anthropic.client.okhttp.AnthropicOkHttpClient;
import com.anthropic.models.userprofiles.DeletedUserProfile;
import com.anthropic.models.userprofiles.UserProfileDeleteParams;

public final class Main {
    private Main() {}

    public static void main(String[] args) {
        AnthropicClient client = AnthropicOkHttpClient.fromEnv();

        DeletedUserProfile deletedUserProfile = client.userProfiles().delete("uprof_011CZkZCu8hGbp5mYRQgUmz9");
    }
}
```

#### Response (200)

```json
{
  "id": "uprof_011CZkZCu8hGbp5mYRQgUmz9",
  "type": "user_profile_deleted",
  "user_profile_id": "uprof_011CZkZCu8hGbp5mYRQgUmz9"
}
```

### Example (Claude Platform on AWS)

```java
package com.anthropic.example;

import com.anthropic.aws.backends.AwsBackend;
import com.anthropic.client.AnthropicClient;
import com.anthropic.client.okhttp.AnthropicOkHttpClient;
import com.anthropic.models.userprofiles.DeletedUserProfile;
import com.anthropic.models.userprofiles.UserProfileDeleteParams;

public final class Main {
    private Main() {}

    public static void main(String[] args) {
        AnthropicClient client = AnthropicOkHttpClient.builder()
            .backend(AwsBackend.fromEnv())
            .build();

        DeletedUserProfile deletedUserProfile = client.userProfiles().delete("uprof_011CZkZCu8hGbp5mYRQgUmz9");
    }
}
```

### Example (Google Cloud, Anthropic managed)

```java
package com.anthropic.example;

import com.anthropic.client.AnthropicClient;
import com.anthropic.client.okhttp.AnthropicOkHttpClient;
import com.anthropic.googlecloud.backends.GoogleCloudBackend;
import com.anthropic.models.userprofiles.DeletedUserProfile;
import com.anthropic.models.userprofiles.UserProfileDeleteParams;

public final class Main {
    private Main() {}

    public static void main(String[] args) {
        AnthropicClient client = AnthropicOkHttpClient.builder()
            .backend(GoogleCloudBackend.fromEnv())
            .build();

        DeletedUserProfile deletedUserProfile = client.userProfiles().delete("uprof_011CZkZCu8hGbp5mYRQgUmz9");
    }
}
```

## Domain types

### Deleted User Profile

- `class DeletedUserProfile`

  - `JsonValue type = "user_profile_deleted"`

    Object type. Always `user_profile_deleted`.

  - `String userProfileId`

    Identifier of the deleted user profile, prefixed `uprof_`.

  - `String id`

    **Deprecated**: Use `user_profile_id` instead; `id` always has the same value.

    Identifier of the deleted user profile, prefixed `uprof_`.

### User Profile

- `class UserProfile`

  A record of an entity that the platform serves through the API, such as an end-user of the platform's product or a company that the platform resells Claude access to.

  A Messages, Message Batches or token counting request can send a profile's `id` in the `anthropic-user-profile-id` header to attribute the request to that entity.

  - `JsonValue type = "user_profile"`

    Object type. Always `user_profile`.

  - `String id`

    Unique identifier for this user profile, prefixed `uprof_`.

  - `UserProfileAccessType accessType`

    How the platform uses the API for this entity: `application` (default) or `passthrough`. Absent under the legacy `user-profiles-2026-03-24` beta header.

    - `APPLICATION("application")`

      The user profile represents an individual end-user of a product that the platform builds on the API. New profiles get this value by default.

    - `PASSTHROUGH("passthrough")`

      The user profile represents a company that the platform resells Claude access to.

  - `OffsetDateTime createdAt`

    When this user profile was created, in RFC 3339 format.

    format: date-time

  - `List<UserProfileEnforcementAction> enforcementActions`

    The enforcement actions open on this profile; empty when none is open. Absent under the `user-profiles-2026-09-04` and earlier beta headers.

    - `class UserProfileEnforcementActionRestriction`

      Anthropic has limited how it serves the end user until the action is resolved. The end user may still be served in part.

      - `JsonValue type = "restriction"`

      - `String id`

        The action's ID (`enac_...`), stable while the action is open.

      - `Optional<UserProfileEnforcementActionNextStep> action`

        The next step on the action: `verify` or `null`. `verify`: the end user can clear it now by passing an identity check. `null`: there is nothing the end user can do now to clear it, including while Anthropic reviews an identity check the end user submitted.

      - `Optional<OffsetDateTime> expiresAt`

        When the action ends on its own, in RFC 3339 format; it stops showing once this time has passed. `null` when it has no end date, and always `null` when `reason` is `account_compromise`.

        format: date-time

      - `OffsetDateTime openedAt`

        When Anthropic opened the action, in RFC 3339 format.

        format: date-time

      - `UserProfileEnforcementActionReason reason`

        Why Anthropic placed the limit: `unsupported_region`, `fraud_or_abuse`, `high_harm`, `usage_policy_violation`, `account_compromise` or `unspecified`.

        - `UNSUPPORTED_REGION("unsupported_region")`

        - `FRAUD_OR_ABUSE("fraud_or_abuse")`

        - `HIGH_HARM("high_harm")`

        - `USAGE_POLICY_VIOLATION("usage_policy_violation")`

        - `ACCOUNT_COMPROMISE("account_compromise")`

        - `UNSPECIFIED("unspecified")`

    - `class UserProfileEnforcementActionBan`

      Anthropic has stopped serving the end user where the ban applies and does not plan to serve them there again.

      - `JsonValue type = "ban"`

      - `String id`

        The action's ID (`enac_...`), stable while the action is open.

      - `Optional<UserProfileEnforcementActionNextStep> action`

        Always `null`: the end user cannot clear a ban.

      - `Optional<OffsetDateTime> expiresAt`

        Always `null`: a ban has no end date.

        format: date-time

      - `OffsetDateTime openedAt`

        When Anthropic opened the action, in RFC 3339 format.

        format: date-time

      - `UserProfileEnforcementActionReason reason`

        Why Anthropic placed the limit: `unsupported_region`, `fraud_or_abuse`, `high_harm`, `usage_policy_violation`, `account_compromise` or `unspecified`.

  - `UserProfileEnforcementStatus enforcementStatus`

    Anthropic's enforcement status of this profile, from its open enforcement actions and any identity check under review, by the first rule that applies: `banned` while any open action is a `ban`; `pending` while a restriction that an identity check can clear is open, the end user has submitted that check, Anthropic's review of it has not ended, and no open action's `reason` is `account_compromise`; `restricted` while any action is open; `unrestricted` while none is. Absent under the `user-profiles-2026-09-04` and earlier beta headers.

    - `UNRESTRICTED("unrestricted")`

    - `PENDING("pending")`

    - `RESTRICTED("restricted")`

    - `BANNED("banned")`

  - `UserProfileExternalUserDetails externalUserDetails`

    Details about the entity this profile represents, as the platform states them; not verified by Anthropic. Every field is present, `null` until the platform supplies a value. Absent under the legacy `user-profiles-2026-03-24` and `user-profiles-2026-08-18` beta headers, which serve `reference_id` as the top-level `external_id` and, under `user-profiles-2026-08-18`, `onboarded_at` as `external_user_onboarded_at`.

    - `Optional<UserProfileExternalUserAccountStatus> accountStatus`

      The status of the entity's account on the platform: `active`, `suspended` or `blocked`. `null` until the platform supplies one.

      - `ACTIVE("active")`

        The platform has neither restricted nor barred the account of the entity that the user profile represents.

      - `SUSPENDED("suspended")`

        The platform has restricted the account of the entity that the user profile represents and may restore it.

      - `BLOCKED("blocked")`

        The platform has barred the account of the entity that the user profile represents.

    - `Optional<String> country`

      The country the platform associates with the entity, as an ISO 3166-1 alpha-2 code. `null` until the platform supplies one.

    - `Optional<String> emailHash`

      The platform-computed hash of the entity's email address. `null` until the platform supplies one.

    - `Optional<UserProfileExternalUserEntityType> entityType`

      What kind of entity the profile represents: `individual`, `business`, `non_profit` or `government`. `null` until the platform supplies one.

      - `INDIVIDUAL("individual")`

      - `BUSINESS("business")`

      - `NON_PROFIT("non_profit")`

      - `GOVERNMENT("government")`

    - `Optional<String> nameHash`

      The platform-computed hash of the entity's name. `null` until the platform supplies one.

    - `Optional<OffsetDateTime> onboardedAt`

      When the entity opened its account with the platform, as stated by the platform, in RFC 3339 format (UTC). `null` until the platform supplies one.

      format: date-time

    - `Optional<String> referenceId`

      The platform's own reference for the entity. `null` until the platform supplies one.

  - `Metadata metadata`

    Arbitrary key-value metadata. Maximum 16 pairs, keys up to 64 chars, values up to 512 chars.

  - `Optional<String> name`

    Real-world name of the entity this profile represents (company or individual). For a company the platform resells Claude access to (`access_type` `passthrough`) this is that company's name. `null` until the platform supplies one.

  - `UserProfilePrograms programs`

    The profile's standing in each Anthropic program, such as the Cyber Verification Program. Present when the request sends no user-profiles beta header; absent under the `user-profiles-2026-09-04` and earlier beta headers, which serve `trust_grants` instead.

    - `Optional<UserProfileCyberProgram> cyber`

      The profile's standing in the Cyber Verification Program. `null` when the profile has no status in it. Only retrieving the profile gives the full answer: a list or update response can show `null`, or a status other than `active`, for a profile that reads `active` when retrieved.

      - `Optional<UserProfileCyberRequirements> requirements`

        What a request that names the profile must allow to get the relaxed safeguards of every `active` tier. `null` when no tier is `active`, and wherever `tiers` is `{}`.

        - `boolean dataRetention`

          Whether Anthropic must be able to retain the request's inference data.

        - `boolean humanReview`

          Whether Anthropic personnel must be allowed to review the data retained from the request.

      - `UserProfileProgramStatus status`

        `active` when at least one tier is `active`, or when the profile has the program's access to earlier models. That access is not a tier: a profile that has it alone reads `active` with every tier `inactive`, or with `tiers` `{}` on a response that does not report tiers. When nothing is `active`, `pending` means that an application or enrollment is under review, or that what Anthropic approved does not yet apply to this profile, and `rejected` means that the application or enrollment was declined.

        - `ACTIVE("active")`

          The profile is in the program.

        - `PENDING("pending")`

          The profile is not in the program yet, and something is still awaited.

        - `REJECTED("rejected")`

          The profile is not in the program and nothing is awaited: Anthropic has declined, or has withdrawn an earlier approval.

      - `Tiers tiers`

        The program's tiers, keyed by tier: `a` (Specialized Access), `b` (Red Team Access) and `c` (Defense Access). A response reports either every tier or none. When it reports them, as retrieving the profile normally does, every tier has a key, whether or not it applies to the profile. When it does not, as in the list of user profiles, `tiers` is `{}`, which does not mean that the tiers are inactive. No tier implies another, so read the tier you need. Anthropic may add tiers; ignore a key you do not recognize.

        - `Status status`

          `active` when the tier applies to the profile, otherwise `inactive`. The response does not say why a tier is `inactive`: it can be in review, declined, withdrawn, never applied for, or approved but not applied to this profile.

          - `ACTIVE("active")`

          - `INACTIVE("inactive")`

    - `Optional<UserProfileEfsProgram> efs`

      The profile's standing in Enterprise Frontier Safeguards. `null` unless the platform's attestation for the program is in place on this profile, or the entity it represents has applied to the program. A list of user profiles does not report this program: there it reads `null` for every profile, so retrieve the profile to read it.

      - `Features features`

        The program's features, keyed by feature: `data_retention_exemption` (use of models that normally require data retention, without the data being retained), `cmek` (customer-managed encryption keys) and `storage` (customer-owned storage). Every feature that the caller's organization may read has a key, whether or not it is approved; a missing key does not mean that the feature is inactive. Anthropic may add features; ignore a key you do not recognize.

        - `Status status`

          `active` when Anthropic has approved the entity the profile represents to use the feature, otherwise `inactive`. `active` does not mean that the feature is set up or switched on, which is a separate step.

          - `ACTIVE("active")`

          - `INACTIVE("inactive")`

      - `UserProfileProgramStatus status`

        Anthropic's decision on the entity the profile represents: `pending` while it is awaited, `active` once Anthropic has approved the entity for the program, or `rejected` once Anthropic has declined or has removed the entity from the program. `active` does not mean that any one feature is approved: read the feature you need in `features`.

  - `OffsetDateTime updatedAt`

    When this user profile was last modified, in RFC 3339 format. It normally also updates shortly after Anthropic gives the profile an approval or withdraws one. Other changes to the statuses that Anthropic reports do not always update it, so read the status itself rather than watching this timestamp.

    format: date-time

### User Profile Access Type

- `enum UserProfileAccessType`

  How the platform uses the API on behalf of the entity this profile represents. `application`: the platform sells a product that uses the API behind the scenes, and the profile represents an individual end-user of that product. `passthrough`: the platform resells raw inference, and the profile identifies the resold-to company.

  - `APPLICATION("application")`

    The user profile represents an individual end-user of a product that the platform builds on the API. New profiles get this value by default.

  - `PASSTHROUGH("passthrough")`

    The user profile represents a company that the platform resells Claude access to.

### User Profile Billing Not Authorized Error Details

- `class UserProfileBillingNotAuthorizedErrorDetails`

  - `JsonValue errorCode = "user_profile_billing_not_authorized"`

### User Profile Cyber Program

- `class UserProfileCyberProgram`

  A user profile's standing in the Cyber Verification Program, which relaxes cyber safeguards for requests that name the profile.

  - `Optional<UserProfileCyberRequirements> requirements`

    What a request that names the profile must allow to get the relaxed safeguards of every `active` tier. `null` when no tier is `active`, and wherever `tiers` is `{}`.

    - `boolean dataRetention`

      Whether Anthropic must be able to retain the request's inference data.

    - `boolean humanReview`

      Whether Anthropic personnel must be allowed to review the data retained from the request.

  - `UserProfileProgramStatus status`

    `active` when at least one tier is `active`, or when the profile has the program's access to earlier models. That access is not a tier: a profile that has it alone reads `active` with every tier `inactive`, or with `tiers` `{}` on a response that does not report tiers. When nothing is `active`, `pending` means that an application or enrollment is under review, or that what Anthropic approved does not yet apply to this profile, and `rejected` means that the application or enrollment was declined.

    - `ACTIVE("active")`

      The profile is in the program.

    - `PENDING("pending")`

      The profile is not in the program yet, and something is still awaited.

    - `REJECTED("rejected")`

      The profile is not in the program and nothing is awaited: Anthropic has declined, or has withdrawn an earlier approval.

  - `Tiers tiers`

    The program's tiers, keyed by tier: `a` (Specialized Access), `b` (Red Team Access) and `c` (Defense Access). A response reports either every tier or none. When it reports them, as retrieving the profile normally does, every tier has a key, whether or not it applies to the profile. When it does not, as in the list of user profiles, `tiers` is `{}`, which does not mean that the tiers are inactive. No tier implies another, so read the tier you need. Anthropic may add tiers; ignore a key you do not recognize.

    - `Status status`

      `active` when the tier applies to the profile, otherwise `inactive`. The response does not say why a tier is `inactive`: it can be in review, declined, withdrawn, never applied for, or approved but not applied to this profile.

      - `ACTIVE("active")`

      - `INACTIVE("inactive")`

### User Profile Cyber Requirements

- `class UserProfileCyberRequirements`

  What a request that names the profile must allow to get the relaxed safeguards of the profile's `active` tiers. A field reads `true` when at least one of those tiers has the requirement and Anthropic has not waived it on that tier for the profile. A request that does not meet a requirement is still served, without the relaxed safeguards of the tiers that have it. The values differ between profiles and can change, so read them rather than assuming them.

  - `boolean dataRetention`

    Whether Anthropic must be able to retain the request's inference data.

  - `boolean humanReview`

    Whether Anthropic personnel must be allowed to review the data retained from the request.

### User Profile Cyber Tier

- `class UserProfileCyberTier`

  One tier of the Cyber Verification Program.

  - `Status status`

    `active` when the tier applies to the profile, otherwise `inactive`. The response does not say why a tier is `inactive`: it can be in review, declined, withdrawn, never applied for, or approved but not applied to this profile.

    - `ACTIVE("active")`

    - `INACTIVE("inactive")`

### User Profile Efs Feature

- `class UserProfileEfsFeature`

  One feature of Enterprise Frontier Safeguards.

  - `Status status`

    `active` when Anthropic has approved the entity the profile represents to use the feature, otherwise `inactive`. `active` does not mean that the feature is set up or switched on, which is a separate step.

    - `ACTIVE("active")`

    - `INACTIVE("inactive")`

### User Profile Efs Program

- `class UserProfileEfsProgram`

  A user profile's standing in Enterprise Frontier Safeguards, a program under which Anthropic approves the entity the profile represents and may approve any of the program's features.

  - `Features features`

    The program's features, keyed by feature: `data_retention_exemption` (use of models that normally require data retention, without the data being retained), `cmek` (customer-managed encryption keys) and `storage` (customer-owned storage). Every feature that the caller's organization may read has a key, whether or not it is approved; a missing key does not mean that the feature is inactive. Anthropic may add features; ignore a key you do not recognize.

    - `Status status`

      `active` when Anthropic has approved the entity the profile represents to use the feature, otherwise `inactive`. `active` does not mean that the feature is set up or switched on, which is a separate step.

      - `ACTIVE("active")`

      - `INACTIVE("inactive")`

  - `UserProfileProgramStatus status`

    Anthropic's decision on the entity the profile represents: `pending` while it is awaited, `active` once Anthropic has approved the entity for the program, or `rejected` once Anthropic has declined or has removed the entity from the program. `active` does not mean that any one feature is approved: read the feature you need in `features`.

    - `ACTIVE("active")`

      The profile is in the program.

    - `PENDING("pending")`

      The profile is not in the program yet, and something is still awaited.

    - `REJECTED("rejected")`

      The profile is not in the program and nothing is awaited: Anthropic has declined, or has withdrawn an earlier approval.

### User Profile Enforcement Action

- `class UserProfileEnforcementAction: union`

  A limit Anthropic has placed on the entity this profile represents and not yet resolved, discriminated by `type`: `restriction` or `ban`. More types may be added; read a `type` you do not recognize as `restriction`.

  - `class UserProfileEnforcementActionRestriction`

    Anthropic has limited how it serves the end user until the action is resolved. The end user may still be served in part.

    - `JsonValue type = "restriction"`

    - `String id`

      The action's ID (`enac_...`), stable while the action is open.

    - `Optional<UserProfileEnforcementActionNextStep> action`

      The next step on the action: `verify` or `null`. `verify`: the end user can clear it now by passing an identity check. `null`: there is nothing the end user can do now to clear it, including while Anthropic reviews an identity check the end user submitted.

    - `Optional<OffsetDateTime> expiresAt`

      When the action ends on its own, in RFC 3339 format; it stops showing once this time has passed. `null` when it has no end date, and always `null` when `reason` is `account_compromise`.

      format: date-time

    - `OffsetDateTime openedAt`

      When Anthropic opened the action, in RFC 3339 format.

      format: date-time

    - `UserProfileEnforcementActionReason reason`

      Why Anthropic placed the limit: `unsupported_region`, `fraud_or_abuse`, `high_harm`, `usage_policy_violation`, `account_compromise` or `unspecified`.

      - `UNSUPPORTED_REGION("unsupported_region")`

      - `FRAUD_OR_ABUSE("fraud_or_abuse")`

      - `HIGH_HARM("high_harm")`

      - `USAGE_POLICY_VIOLATION("usage_policy_violation")`

      - `ACCOUNT_COMPROMISE("account_compromise")`

      - `UNSPECIFIED("unspecified")`

  - `class UserProfileEnforcementActionBan`

    Anthropic has stopped serving the end user where the ban applies and does not plan to serve them there again.

    - `JsonValue type = "ban"`

    - `String id`

      The action's ID (`enac_...`), stable while the action is open.

    - `Optional<UserProfileEnforcementActionNextStep> action`

      Always `null`: the end user cannot clear a ban.

    - `Optional<OffsetDateTime> expiresAt`

      Always `null`: a ban has no end date.

      format: date-time

    - `OffsetDateTime openedAt`

      When Anthropic opened the action, in RFC 3339 format.

      format: date-time

    - `UserProfileEnforcementActionReason reason`

      Why Anthropic placed the limit: `unsupported_region`, `fraud_or_abuse`, `high_harm`, `usage_policy_violation`, `account_compromise` or `unspecified`.

### User Profile Enforcement Action Ban

- `class UserProfileEnforcementActionBan`

  Anthropic has stopped serving the end user where the ban applies and does not plan to serve them there again.

  - `JsonValue type = "ban"`

  - `String id`

    The action's ID (`enac_...`), stable while the action is open.

  - `Optional<UserProfileEnforcementActionNextStep> action`

    Always `null`: the end user cannot clear a ban.

  - `Optional<OffsetDateTime> expiresAt`

    Always `null`: a ban has no end date.

    format: date-time

  - `OffsetDateTime openedAt`

    When Anthropic opened the action, in RFC 3339 format.

    format: date-time

  - `UserProfileEnforcementActionReason reason`

    Why Anthropic placed the limit: `unsupported_region`, `fraud_or_abuse`, `high_harm`, `usage_policy_violation`, `account_compromise` or `unspecified`.

    - `UNSUPPORTED_REGION("unsupported_region")`

    - `FRAUD_OR_ABUSE("fraud_or_abuse")`

    - `HIGH_HARM("high_harm")`

    - `USAGE_POLICY_VIOLATION("usage_policy_violation")`

    - `ACCOUNT_COMPROMISE("account_compromise")`

    - `UNSPECIFIED("unspecified")`

### User Profile Enforcement Action Next Step

- `enum UserProfileEnforcementActionNextStep`

  The next step on this enforcement action: `verify` means the end user can clear the action by passing an identity check. More values may be added; read a value you do not recognize as `null`.

  - `VERIFY("verify")`

### User Profile Enforcement Action Reason

- `enum UserProfileEnforcementActionReason`

  Why Anthropic placed this enforcement action: `unsupported_region`, `fraud_or_abuse`, `high_harm`, `usage_policy_violation`, `account_compromise` or `unspecified`. More values may be added; read a value you do not recognize as `unspecified`.

  - `UNSUPPORTED_REGION("unsupported_region")`

  - `FRAUD_OR_ABUSE("fraud_or_abuse")`

  - `HIGH_HARM("high_harm")`

  - `USAGE_POLICY_VIOLATION("usage_policy_violation")`

  - `ACCOUNT_COMPROMISE("account_compromise")`

  - `UNSPECIFIED("unspecified")`

### User Profile Enforcement Action Restriction

- `class UserProfileEnforcementActionRestriction`

  Anthropic has limited how it serves the end user until the action is resolved. The end user may still be served in part.

  - `JsonValue type = "restriction"`

  - `String id`

    The action's ID (`enac_...`), stable while the action is open.

  - `Optional<UserProfileEnforcementActionNextStep> action`

    The next step on the action: `verify` or `null`. `verify`: the end user can clear it now by passing an identity check. `null`: there is nothing the end user can do now to clear it, including while Anthropic reviews an identity check the end user submitted.

  - `Optional<OffsetDateTime> expiresAt`

    When the action ends on its own, in RFC 3339 format; it stops showing once this time has passed. `null` when it has no end date, and always `null` when `reason` is `account_compromise`.

    format: date-time

  - `OffsetDateTime openedAt`

    When Anthropic opened the action, in RFC 3339 format.

    format: date-time

  - `UserProfileEnforcementActionReason reason`

    Why Anthropic placed the limit: `unsupported_region`, `fraud_or_abuse`, `high_harm`, `usage_policy_violation`, `account_compromise` or `unspecified`.

    - `UNSUPPORTED_REGION("unsupported_region")`

    - `FRAUD_OR_ABUSE("fraud_or_abuse")`

    - `HIGH_HARM("high_harm")`

    - `USAGE_POLICY_VIOLATION("usage_policy_violation")`

    - `ACCOUNT_COMPROMISE("account_compromise")`

    - `UNSPECIFIED("unspecified")`

### User Profile Enforcement Status

- `enum UserProfileEnforcementStatus`

  Anthropic's enforcement status of this profile: `unrestricted`, `pending`, `restricted` or `banned`. More values may be added; read a value you do not recognize as `restricted`.

  - `UNRESTRICTED("unrestricted")`

  - `PENDING("pending")`

  - `RESTRICTED("restricted")`

  - `BANNED("banned")`

### User Profile External User Account Status

- `enum UserProfileExternalUserAccountStatus`

  The status of the entity's account on the platform, as the platform states it: `active`; `suspended`, when the platform has restricted the account and may restore it; or `blocked`, when the platform has barred it. It records the platform's decision only. The statuses that Anthropic itself reports for the profile, such as its status in a program, are Anthropic's decisions and do not change with it.

  - `ACTIVE("active")`

    The platform has neither restricted nor barred the account of the entity that the user profile represents.

  - `SUSPENDED("suspended")`

    The platform has restricted the account of the entity that the user profile represents and may restore it.

  - `BLOCKED("blocked")`

    The platform has barred the account of the entity that the user profile represents.

### User Profile External User Details

- `class UserProfileExternalUserDetails`

  Details about the entity this profile represents, as the platform states them. Anthropic does not verify them. Every field is present, `null` until the platform supplies a value.

  - `Optional<UserProfileExternalUserAccountStatus> accountStatus`

    The status of the entity's account on the platform: `active`, `suspended` or `blocked`. `null` until the platform supplies one.

    - `ACTIVE("active")`

      The platform has neither restricted nor barred the account of the entity that the user profile represents.

    - `SUSPENDED("suspended")`

      The platform has restricted the account of the entity that the user profile represents and may restore it.

    - `BLOCKED("blocked")`

      The platform has barred the account of the entity that the user profile represents.

  - `Optional<String> country`

    The country the platform associates with the entity, as an ISO 3166-1 alpha-2 code. `null` until the platform supplies one.

  - `Optional<String> emailHash`

    The platform-computed hash of the entity's email address. `null` until the platform supplies one.

  - `Optional<UserProfileExternalUserEntityType> entityType`

    What kind of entity the profile represents: `individual`, `business`, `non_profit` or `government`. `null` until the platform supplies one.

    - `INDIVIDUAL("individual")`

    - `BUSINESS("business")`

    - `NON_PROFIT("non_profit")`

    - `GOVERNMENT("government")`

  - `Optional<String> nameHash`

    The platform-computed hash of the entity's name. `null` until the platform supplies one.

  - `Optional<OffsetDateTime> onboardedAt`

    When the entity opened its account with the platform, as stated by the platform, in RFC 3339 format (UTC). `null` until the platform supplies one.

    format: date-time

  - `Optional<String> referenceId`

    The platform's own reference for the entity. `null` until the platform supplies one.

### User Profile External User Details Params

- `class UserProfileExternalUserDetailsParams`

  - `Optional<UserProfileExternalUserAccountStatus> accountStatus`

    The status of the entity's account on the platform: `active`, `suspended` or `blocked`.

    - `ACTIVE("active")`

      The platform has neither restricted nor barred the account of the entity that the user profile represents.

    - `SUSPENDED("suspended")`

      The platform has restricted the account of the entity that the user profile represents and may restore it.

    - `BLOCKED("blocked")`

      The platform has barred the account of the entity that the user profile represents.

  - `Optional<String> country`

    The country of the entity (not of the platform), as the platform determines it: an ISO 3166-1 alpha-2 code in upper case, for example `US`. Only the form, two uppercase ASCII letters, is checked.

    pattern: ^[A-Z]{2}$

  - `Optional<String> emailHash`

    A hash of the entity's email address, computed by the platform. Anthropic treats it as an opaque string and does not prescribe the hash function. 1 to 255 characters.

    minLength: 1, maxLength: 255

  - `Optional<UserProfileExternalUserEntityType> entityType`

    What kind of entity the profile represents: `individual`, `business`, `non_profit` or `government`.

    - `INDIVIDUAL("individual")`

    - `BUSINESS("business")`

    - `NON_PROFIT("non_profit")`

    - `GOVERNMENT("government")`

  - `Optional<String> nameHash`

    A hash of the entity's name, computed by the platform. Anthropic treats it as an opaque string and does not prescribe the hash function. 1 to 255 characters.

    minLength: 1, maxLength: 255

  - `Optional<OffsetDateTime> onboardedAt`

    When the entity opened its account with the platform, in RFC 3339 format: for an `application` profile, when the end-user signed up; for a `passthrough` profile, when the company became the platform's customer. Must be a complete timestamp no more than 1 minute in the future.

    format: date-time

  - `Optional<String> referenceId`

    The platform's own reference for the entity, for example the key of the end-user's row in the platform's database. Not interpreted by Anthropic and not enforced unique. 1 to 255 characters.

    minLength: 1, maxLength: 255

### User Profile External User Entity Type

- `enum UserProfileExternalUserEntityType`

  What kind of entity the profile represents, as the platform states it: `individual`, `business`, `non_profit` or `government`.

  - `INDIVIDUAL("individual")`

  - `BUSINESS("business")`

  - `NON_PROFIT("non_profit")`

  - `GOVERNMENT("government")`

### User Profile List Order

- `enum UserProfileListOrder`

  The direction that a list of user profiles is sorted in.

  - `ASC("asc")`

    Oldest first when `order_by` is `created_at`, or names in ascending order when `order_by` is `name`.

  - `DESC("desc")`

    Newest first when `order_by` is `created_at`, or names in descending order when `order_by` is `name`. This is the default.

### User Profile List Order By

- `enum UserProfileListOrderBy`

  Sort field for listing user profiles: `created_at` (default) or `name` (case-insensitive; profiles without a name sort last).

  - `CREATED_AT("created_at")`

    Sort by when each user profile was created. This is the default.

  - `NAME("name")`

    Sort by `name`, ignoring the case of ASCII letters. Profiles without a name come last in either direction.

### User Profile Not Billable Error Details

- `class UserProfileNotBillableErrorDetails`

  - `JsonValue errorCode = "user_profile_not_billable"`

### User Profile Not Found Error Details

- `class UserProfileNotFoundErrorDetails`

  - `JsonValue errorCode = "user_profile_not_found"`

### User Profile Program Status

- `enum UserProfileProgramStatus`

  A user profile's status in a program. Each program's `status` field says what the values mean there.

  - `ACTIVE("active")`

    The profile is in the program.

  - `PENDING("pending")`

    The profile is not in the program yet, and something is still awaited.

  - `REJECTED("rejected")`

    The profile is not in the program and nothing is awaited: Anthropic has declined, or has withdrawn an earlier approval.

### User Profile Programs

- `class UserProfilePrograms`

  A user profile's standing in each program. A program is a set of capabilities or exemptions that Anthropic approves for the entity the profile represents. A program reads `null` when the profile has no status in it, when the caller's organization is not entitled to read programs, or when the response does not report that program. Retrieving the profile reports every program. Anthropic may add programs; ignore a key you do not recognize.

  - `Optional<UserProfileCyberProgram> cyber`

    The profile's standing in the Cyber Verification Program. `null` when the profile has no status in it. Only retrieving the profile gives the full answer: a list or update response can show `null`, or a status other than `active`, for a profile that reads `active` when retrieved.

    - `Optional<UserProfileCyberRequirements> requirements`

      What a request that names the profile must allow to get the relaxed safeguards of every `active` tier. `null` when no tier is `active`, and wherever `tiers` is `{}`.

      - `boolean dataRetention`

        Whether Anthropic must be able to retain the request's inference data.

      - `boolean humanReview`

        Whether Anthropic personnel must be allowed to review the data retained from the request.

    - `UserProfileProgramStatus status`

      `active` when at least one tier is `active`, or when the profile has the program's access to earlier models. That access is not a tier: a profile that has it alone reads `active` with every tier `inactive`, or with `tiers` `{}` on a response that does not report tiers. When nothing is `active`, `pending` means that an application or enrollment is under review, or that what Anthropic approved does not yet apply to this profile, and `rejected` means that the application or enrollment was declined.

      - `ACTIVE("active")`

        The profile is in the program.

      - `PENDING("pending")`

        The profile is not in the program yet, and something is still awaited.

      - `REJECTED("rejected")`

        The profile is not in the program and nothing is awaited: Anthropic has declined, or has withdrawn an earlier approval.

    - `Tiers tiers`

      The program's tiers, keyed by tier: `a` (Specialized Access), `b` (Red Team Access) and `c` (Defense Access). A response reports either every tier or none. When it reports them, as retrieving the profile normally does, every tier has a key, whether or not it applies to the profile. When it does not, as in the list of user profiles, `tiers` is `{}`, which does not mean that the tiers are inactive. No tier implies another, so read the tier you need. Anthropic may add tiers; ignore a key you do not recognize.

      - `Status status`

        `active` when the tier applies to the profile, otherwise `inactive`. The response does not say why a tier is `inactive`: it can be in review, declined, withdrawn, never applied for, or approved but not applied to this profile.

        - `ACTIVE("active")`

        - `INACTIVE("inactive")`

  - `Optional<UserProfileEfsProgram> efs`

    The profile's standing in Enterprise Frontier Safeguards. `null` unless the platform's attestation for the program is in place on this profile, or the entity it represents has applied to the program. A list of user profiles does not report this program: there it reads `null` for every profile, so retrieve the profile to read it.

    - `Features features`

      The program's features, keyed by feature: `data_retention_exemption` (use of models that normally require data retention, without the data being retained), `cmek` (customer-managed encryption keys) and `storage` (customer-owned storage). Every feature that the caller's organization may read has a key, whether or not it is approved; a missing key does not mean that the feature is inactive. Anthropic may add features; ignore a key you do not recognize.

      - `Status status`

        `active` when Anthropic has approved the entity the profile represents to use the feature, otherwise `inactive`. `active` does not mean that the feature is set up or switched on, which is a separate step.

        - `ACTIVE("active")`

        - `INACTIVE("inactive")`

    - `UserProfileProgramStatus status`

      Anthropic's decision on the entity the profile represents: `pending` while it is awaited, `active` once Anthropic has approved the entity for the program, or `rejected` once Anthropic has declined or has removed the entity from the program. `active` does not mean that any one feature is approved: read the feature you need in `features`.

### User Profile Required Error Details

- `class UserProfileRequiredErrorDetails`

  - `JsonValue errorCode = "user_profile_required"`

## Errors

### UserProfileNotFoundException

HTTP status 400, error code `user_profile_not_found`

- `class UserProfileNotFoundException extends BadRequestException`

  The request depends on a user profile that does not exist in the organization or is no longer active. The request either names this user profile by ID, or names a resource, such as an External Key, that is bound to it.

  - `Optional<String> errorCode = "user_profile_not_found"`

  - `UserProfileNotFoundErrorDetails details`

    - `JsonValue errorCode = "user_profile_not_found"`

### UserProfileRequiredException

HTTP status 400, error code `user_profile_required`

- `class UserProfileRequiredException extends BadRequestException`

  The request sets `billing_policy.bill_to` to `"user_profile"` but names no user profile. Name the profile to bill in the `anthropic-user-profile-id` header.

  - `Optional<String> errorCode = "user_profile_required"`

  - `UserProfileRequiredErrorDetails details`

    - `JsonValue errorCode = "user_profile_required"`

### UserProfileBillingNotAuthorizedException

HTTP status 403, error code `user_profile_billing_not_authorized`

- `class UserProfileBillingNotAuthorizedException extends PermissionDeniedException`

  The customer that the request's user profile represents has not authorized the caller to bill them, or the authorization that the request's credential uses has ended. The response does not say which applies.

  - `Optional<String> errorCode = "user_profile_billing_not_authorized"`

  - `UserProfileBillingNotAuthorizedErrorDetails details`

    - `JsonValue errorCode = "user_profile_billing_not_authorized"`

### UserProfileNotBillableException

HTTP status 403, error code `user_profile_not_billable`

- `class UserProfileNotBillableException extends PermissionDeniedException`

  The request's user profile cannot be billed. The response gives no more specific error code and does not say what the reason is.

  - `Optional<String> errorCode = "user_profile_not_billable"`

  - `UserProfileNotBillableErrorDetails details`

    - `JsonValue errorCode = "user_profile_not_billable"`

## User Profiles › Action URLs

### Create Action URL

`UserProfileActionUrl userProfiles().actionUrls().create(params, requestOptions = RequestOptions.none())`

**POST** `/v1/user_profiles/{user_profile_id}/action_urls`

Create a link that sends the profile's end customer to the Verification Portal.

See [Send an end customer a link to the Verification Portal](https://platform.claude.com/docs/en/manage-claude/user-profiles-verification-portal?sdk_languages=java) for when to create the link and what the end customer sees.

#### Parameters

- `ActionUrlCreateParams params`

  - `Optional<String> userProfileId` (path parameter)

    The ID of the user profile the action is for (`uprof_...`).

  - `Optional<String> workspaceId` (header parameter)

    Optional header to select the Workspace for this request. The value is a Workspace ID (for example, `wrkspc_011CZkZaBF1tNoB5wlCeusgy`).

    Only needed for credentials that can act on more than one Workspace. A credential that belongs to a specific Workspace may omit it; if sent, it must match that Workspace.

  - `UserProfileEnrollEndUserAction action`

    The action that the person who opens the URL takes.

#### Returns

- `class UserProfileActionUrl`

  A URL to give to the person who takes the requested action.

  - `JsonValue type = "user_profile_action_url"`

    Object type. Always `user_profile_action_url`.

  - `OffsetDateTime expiresAt`

    When the URL stops working, in RFC 3339 format.

    format: date-time

  - `String url`

    The URL to give to the person who takes the action. Anyone who holds it can open it until `expires_at`.

#### Example

```java
package com.anthropic.example;

import com.anthropic.client.AnthropicClient;
import com.anthropic.client.okhttp.AnthropicOkHttpClient;
import com.anthropic.models.userprofiles.actionurls.ActionUrlCreateParams;
import com.anthropic.models.userprofiles.actionurls.UserProfileActionUrl;
import com.anthropic.models.userprofiles.actionurls.UserProfileEnrollEndUserAction;

public final class Main {
    private Main() {}

    public static void main(String[] args) {
        AnthropicClient client = AnthropicOkHttpClient.fromEnv();

        ActionUrlCreateParams params = ActionUrlCreateParams.builder()
            .userProfileId("uprof_011CZkZCu8hGbp5mYRQgUmz9")
            .action(UserProfileEnrollEndUserAction.builder().build())
            .build();
        UserProfileActionUrl userProfileActionUrl = client.userProfiles().actionUrls().create(params);
    }
}
```

##### Response (200)

```json
{
  "expires_at": "2026-03-15T10:15:00Z",
  "type": "user_profile_action_url",
  "url": "https://platform.claude.com/user-profiles/enrollment/M3J0bGJxZ2ppMnptbnB1"
}
```

#### Example (Google Cloud, Anthropic managed)

```java
package com.anthropic.example;

import com.anthropic.client.AnthropicClient;
import com.anthropic.client.okhttp.AnthropicOkHttpClient;
import com.anthropic.googlecloud.backends.GoogleCloudBackend;
import com.anthropic.models.userprofiles.actionurls.ActionUrlCreateParams;
import com.anthropic.models.userprofiles.actionurls.UserProfileActionUrl;
import com.anthropic.models.userprofiles.actionurls.UserProfileEnrollEndUserAction;

public final class Main {
    private Main() {}

    public static void main(String[] args) {
        AnthropicClient client = AnthropicOkHttpClient.builder()
            .backend(GoogleCloudBackend.fromEnv())
            .build();

        ActionUrlCreateParams params = ActionUrlCreateParams.builder()
            .userProfileId("uprof_011CZkZCu8hGbp5mYRQgUmz9")
            .action(UserProfileEnrollEndUserAction.builder().build())
            .build();
        UserProfileActionUrl userProfileActionUrl = client.userProfiles().actionUrls().create(params);
    }
}
```
