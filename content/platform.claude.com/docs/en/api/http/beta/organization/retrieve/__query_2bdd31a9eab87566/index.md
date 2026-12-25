# Get Current Organization

Retrieve information about the organization associated with the authenticated API key.

GET/v1/organizations/me

API versionAPI version: 2023-06-01

StabilityStability: Beta

LanguageLanguage: cURL



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/http/beta/organization/retrieve).

Retrieve information about the organization associated with the authenticated API key.

##### Headers



"anthropic-version": optional string

The version of the Claude API you want to use.

Read more about versioning and our version history [here](https://platform.claude.com/docs/en/api/versioning?version=2023-06-01).

##### Returns



BetaOrganization object{ type: "organization", id, name }



type: "organization"

Object type.

For Organizations, this is always `"organization"`.

defaultorganization



id: string

ID of the Organization.

formatuuid

name: string

Name of the Organization.

Get Current Organization

cURL

```
curl https://api.anthropic.com/v1/organizations/me \
    -H 'anthropic-version: 2023-06-01' \
    -H "X-Api-Key: $ANTHROPIC_API_KEY"
```

Response 200



```
{
  "id": "12345678-1234-5678-1234-567812345678",
  "name": "Organization Name",
  "type": "organization"
}
```

##### Response examples

Response 200



```
{
  "id": "12345678-1234-5678-1234-567812345678",
  "name": "Organization Name",
  "type": "organization"
}
```

Get Current Organization/

Response examples

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fhttp%2Fbeta%2Forganization%2Fretrieve+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
