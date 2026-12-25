# Action URLs

API versionAPI version: 2023-06-01

LanguageLanguage: cURL

StabilityStability: Beta



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/http/beta/user_profiles/action_urls).

##### Endpoints

##### [Create Action URL](https://platform.claude.com/docs/en/api/http/beta/user_profiles/action_urls/create?version=2023-06-01)

POST/v1/user\_profiles/{user\_profile\_id}/action\_urls

##### Models



BetaUserProfileAction = [BetaUserProfileEnrollEndUserAction](https://platform.claude.com/docs/en/api/http/beta/user_profiles/action_urls?version=2023-06-01)

The action that the person who opens the URL takes, discriminated by `type`.

One of the following:



BetaUserProfileEnrollEndUserAction object{ type: "enroll\_end\_user" }

The end-user that the profile represents enrolls in a program.

type: "enroll\_end\_user"



BetaUserProfileActionURL object{ type: "user\_profile\_action\_url", expires\_at, url }

A URL to give to the person who takes the requested action.

type: "user\_profile\_action\_url"

Object type. Always `user_profile_action_url`.



expires\_at: string

When the URL stops working, in RFC 3339 format.

formatdate-time

url: string

The URL to give to the person who takes the action. Anyone who holds it can open it until `expires_at`.



BetaUserProfileEnrollEndUserAction object{ type: "enroll\_end\_user" }

The end-user that the profile represents enrolls in a program.

type: "enroll\_end\_user"

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fhttp%2Fbeta%2Fuser_profiles%2Faction_urls+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
