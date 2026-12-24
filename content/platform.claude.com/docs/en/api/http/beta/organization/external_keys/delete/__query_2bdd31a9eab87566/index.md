# Delete External Key

Delete an external key config.

DELETE/v1/organizations/external\_keys/{external\_key\_id}

API versionAPI version: 2023-06-01

StabilityStability: Beta

LanguageLanguage: cURL



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/http/beta/organization/external_keys/delete).

Delete an external key config.

The request is rejected if any workspace still references this config.

##### Path parameters



external\_key\_id: string

ID of the External Key.

maxLength2048

##### Headers



"anthropic-version": optional string

The version of the Claude API you want to use.

Read more about versioning and our version history [here](https://platform.claude.com/docs/en/api/versioning?version=2023-06-01).

##### Returns



type: "external\_key\_deleted"

defaultexternal\_key\_deleted

id: string

ID of the deleted External Key.

Delete External Key

cURL

```
curl https://api.anthropic.com/v1/organizations/external_keys/$EXTERNAL_KEY_ID \
    -X DELETE \
    -H 'anthropic-version: 2023-06-01' \
    -H "X-Api-Key: $ANTHROPIC_API_KEY"
```

Response 200



```
{
  "id": "ekey_01AbCdEfGhIjKlMnOpQrStUv",
  "type": "external_key_deleted"
}
```

##### Response examples

Response 200



```
{
  "id": "ekey_01AbCdEfGhIjKlMnOpQrStUv",
  "type": "external_key_deleted"
}
```

Delete External Key/

Response examples

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fhttp%2Fbeta%2Forganization%2Fexternal_keys%2Fdelete+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
