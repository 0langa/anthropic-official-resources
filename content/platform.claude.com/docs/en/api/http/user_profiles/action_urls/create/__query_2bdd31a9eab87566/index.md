# Create Action URL

POST/v1/user\_profiles/{user\_profile\_id}/action\_urls

API versionAPI version: 2023-06-01

StabilityStability: Stable

LanguageLanguage: cURL



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/http/user_profiles/action_urls/create).

##### Path parameters

user\_profile\_id: string

The ID of the user profile the action is for (`uprof_...`).

##### Headers



"anthropic-version": optional string

The version of the Claude API you want to use.

Read more about versioning and our version history [here](https://platform.claude.com/docs/en/api/versioning?version=2023-06-01).



"anthropic-workspace-id": optional string

Optional header to select the Workspace for this request. The value is a Workspace ID (for example, `wrkspc_011CZkZaBF1tNoB5wlCeusgy`).

Only needed for credentials that can act on more than one Workspace. A credential that belongs to a specific Workspace may omit it; if sent, it must match that Workspace.

##### Body



action: [UserProfileAction](https://platform.claude.com/docs/en/api/http/user_profiles/action_urls?version=2023-06-01)

The action that the person who opens the URL takes.

One of the following:



UserProfileEnrollEndUserAction object{ type: "enroll\_end\_user" }

The end-user that the profile represents enrolls in a program.

type: "enroll\_end\_user"

##### Returns



UserProfileActionURL object{ type: "user\_profile\_action\_url", expires\_at, url }

A URL to give to the person who takes the requested action.

type: "user\_profile\_action\_url"

Object type. Always `user_profile_action_url`.



expires\_at: string

When the URL stops working, in RFC 3339 format.

formatdate-time

url: string

The URL to give to the person who takes the action. Anyone who holds it can open it until `expires_at`.

Create Action URL

cURL

```
curl https://api.anthropic.com/v1/user_profiles/$USER_PROFILE_ID/action_urls \
    -H 'Content-Type: application/json' \
    -H 'anthropic-version: 2023-06-01' \
    -H "X-Api-Key: $ANTHROPIC_API_KEY" \
    -d '{
          "action": {
            "type": "enroll_end_user"
          }
        }'
```

Response 200



```
{
  "expires_at": "2026-03-15T10:15:00Z",
  "type": "user_profile_action_url",
  "url": "https://platform.claude.com/user-profiles/enrollment/M3J0bGJxZ2ppMnptbnB1"
}
```

##### Response examples

Response 200



```
{
  "expires_at": "2026-03-15T10:15:00Z",
  "type": "user_profile_action_url",
  "url": "https://platform.claude.com/user-profiles/enrollment/M3J0bGJxZ2ppMnptbnB1"
}
```

Create Action URL/

Response examples

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fhttp%2Fuser_profiles%2Faction_urls%2Fcreate+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
