# List External Keys

List external key configs in the caller's organization.

$ ant beta:organization:external-keys list

GET/v1/organizations/external\_keys

API versionAPI version: 2023-06-01

StabilityStability: Beta

LanguageLanguage: CLI



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/cli/beta/organization/external_keys/list).

List external key configs in the caller's organization.

Results are ordered by creation time (newest first). Use the
`next_page` cursor from the response to fetch subsequent pages.

##### Parameters



--limit: optional number⁠Query parameter

Number of results per page.

minimum1

maximum100

--page: optional string⁠Query parameter

Opaque cursor from a previous response's `next_page`.

##### Returns



BetaExternalKeyListResponse: object{ data, next\_page }

Opaque-cursor page of external keys, ordered by creation time (newest first).



data: array of [BetaExternalKey](https://platform.claude.com/docs/en/api/cli/beta/organization/external_keys?version=2023-06-01) { type: "external\_key", id, attachment, 5 more }

type: "external\_key"

id: string

Identifier of the external key config. A tagged ID prefixed `ekey_`, or — for organizations on the Claude Platform on AWS — the AWS KMS key ARN.



attachment: [BetaExternalKeyAttachedAttachment](https://platform.claude.com/docs/en/api/cli/beta/organization/external_keys?version=2023-06-01) or [BetaExternalKeyUnattachedAttachment](https://platform.claude.com/docs/en/api/cli/beta/organization/external_keys?version=2023-06-01)

Whether any workspace uses this config to encrypt its data — counting live and archived workspaces (an archived workspace's data remains encrypted under the config), excluding deleted ones. Only an attached config is used by the encryption path; an `unattached` config is inert and can be deleted.

One of the following:



beta\_external\_key\_attached\_attachment: object{ type: "attached" }

type: "attached"



beta\_external\_key\_unattached\_attachment: object{ type: "unattached" }

type: "unattached"



created\_at: string

formatdate-time

display\_name: string

Human-friendly display name. Null if none was set.

geo: string

Data residency geo. Selects which regional validator handles this key's encrypt/decrypt roundtrips.



provider\_config: [BetaAWSExternalKeyConfig](https://platform.claude.com/docs/en/api/cli/beta/organization/external_keys?version=2023-06-01) or [BetaGCPExternalKeyConfig](https://platform.claude.com/docs/en/api/cli/beta/organization/external_keys?version=2023-06-01) or [BetaAzureExternalKeyConfig](https://platform.claude.com/docs/en/api/cli/beta/organization/external_keys?version=2023-06-01)

KMS provider identity and auth coordinates.

One of the following:



beta\_aws\_external\_key\_config: object{ type: "aws", kms\_arn, region, role\_arn }

type: "aws"



kms\_arn: string

Full ARN of the AWS KMS key. On Claude Platform on AWS the key must be a single-Region key in your organization's own AWS account; cross-account keys, multi-Region keys, and alias ARNs are rejected.

maxLength2048

region: optional string

AWS region. Derived from `kms_arn` if omitted.

role\_arn: optional string⁠Deprecated

IAM role ARN. Deprecated — Anthropic reaches the KMS key through its own intermediate role (or, on Claude Platform on AWS, with credentials AWS issues for the Workspace); this field is ignored.



beta\_gcp\_external\_key\_config: object{ type: "gcp", key\_name }

type: "gcp"

key\_name: string

Full resource name of the Cloud KMS key.



beta\_azure\_external\_key\_config: object{ type: "azure", key\_name, tenant\_id, 2 more }

type: "azure"

key\_name: string

Name of the key within the vault.

tenant\_id: string

Azure AD tenant ID.

vault\_uri: string

Key Vault data-plane URI — `https://{vault-name}.vault.azure.net` or `https://{hsm-name}.managedhsm.azure.net`.

client\_id: optional string

Azure AD application (client) ID. Omit to use Anthropic's multitenant app. Provide only if using a single-tenant app registration in the customer's directory.



updated\_at: string

formatdate-time

next\_page: string

Opaque cursor for the next page, or null if no more results. Pass as `?page=` to fetch the next page.

List External Keys

CLI

```
ant beta:organization:external-keys list \
  --api-key my-anthropic-api-key
```

Response 200



```
{
  "data": [
    {
      "id": "ekey_01SDCCSbTxrXDpWc1phhtcfK",
      "attachment": {
        "type": "attached"
      },
      "created_at": "2024-10-30T23:58:27.427722Z",
      "display_name": "prod-us-key",
      "geo": "us",
      "provider_config": {
        "kms_arn": "arn:aws:kms:us-east-1:111122223333:key/abcd1234-5678-90ab-cdef-000011112222",
        "type": "aws",
        "region": "us-east-1",
        "role_arn": "arn:aws:iam::111122223333:role/anthropic-cmek"
      },
      "type": "external_key",
      "updated_at": "2024-10-30T23:58:27.427722Z"
    }
  ],
  "next_page": "next_page"
}
```

##### Response examples

Response 200



```
{
  "data": [
    {
      "id": "ekey_01SDCCSbTxrXDpWc1phhtcfK",
      "attachment": {
        "type": "attached"
      },
      "created_at": "2024-10-30T23:58:27.427722Z",
      "display_name": "prod-us-key",
      "geo": "us",
      "provider_config": {
        "kms_arn": "arn:aws:kms:us-east-1:111122223333:key/abcd1234-5678-90ab-cdef-000011112222",
        "type": "aws",
        "region": "us-east-1",
        "role_arn": "arn:aws:iam::111122223333:role/anthropic-cmek"
      },
      "type": "external_key",
      "updated_at": "2024-10-30T23:58:27.427722Z"
    }
  ],
  "next_page": "next_page"
}
```

List External Keys/

Response examples

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fcli%2Fbeta%2Forganization%2Fexternal_keys%2Flist+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
