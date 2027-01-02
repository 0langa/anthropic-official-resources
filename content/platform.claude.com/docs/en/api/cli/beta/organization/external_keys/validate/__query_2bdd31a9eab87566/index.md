# Validate External Key

Validate an external key config against the customer's KMS.

$ ant beta:organization:external-keys validate

POST/v1/organizations/external\_keys/{external\_key\_id}/validate

API versionAPI version: 2023-06-01

StabilityStability: Beta

LanguageLanguage: CLI



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/cli/beta/organization/external_keys/validate).

Validate an external key config against the customer's KMS.

Anthropic performs an encrypt/decrypt roundtrip against the configured
KMS key and waits up to 30 seconds for the result. The response status is
`success` if the roundtrip succeeded, or `failure` with an error
message if it failed or timed out.

##### Parameters



--external-key-id: string⁠Path parameter

ID of the External Key.

maxLength2048

##### Returns



BetaOrganizationExternalKeyValidateResponse: object{ type: "external\_key\_validation", error, status }

Result of a validation roundtrip against the customer's KMS.

HTTP 200 for both outcomes — the operation completed; `status` says
whether the key works.

type: "external\_key\_validation"

error: string

Error message when status is `failure`. Null otherwise.



status: "failure" or "success"

`success` — encrypt/decrypt roundtrip succeeded. `failure` — the roundtrip failed or timed out; see `error`.

One of the following:

"failure"

"success"

Validate External Key

CLI

```
ant beta:organization:external-keys validate \
  --api-key my-anthropic-api-key \
  --external-key-id external_key_id
```

Response 200



```
{
  "error": "error",
  "status": "failure",
  "type": "external_key_validation"
}
```

##### Response examples

Response 200



```
{
  "error": "error",
  "status": "failure",
  "type": "external_key_validation"
}
```

Validate External Key/

Response examples

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fcli%2Fbeta%2Forganization%2Fexternal_keys%2Fvalidate+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
