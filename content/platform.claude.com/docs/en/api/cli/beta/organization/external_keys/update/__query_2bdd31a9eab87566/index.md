# Update External Key

Partially update an external key config. Omitted fields are left unchanged.

$ ant beta:organization:external-keys update

POST/v1/organizations/external\_keys/{external\_key\_id}

API versionAPI version: 2023-06-01

StabilityStability: Beta

LanguageLanguage: CLI



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/cli/beta/organization/external_keys/update).

Partially update an external key config. Omitted fields are left unchanged.

`display_name` is always editable. `geo` and `provider_config` cannot
be changed once any workspace references this config, because previously
encrypted data requires the original key identity to decrypt.

##### Parameters



--external-key-id: string⁠Path parameter

ID of the External Key.

maxLength2048



--display-name: optional string

Human-friendly display name.

minLength1

maxLength255

--geo: optional "us"

Data residency geo. Only `us` is supported.



--provider-config: optional [BetaAWSExternalKeyConfig](https://platform.claude.com/docs/en/api/cli/beta/organization/external_keys?version=2023-06-01) or [BetaGCPExternalKeyConfig](https://platform.claude.com/docs/en/api/cli/beta/organization/external_keys?version=2023-06-01) or [BetaAzureExternalKeyConfigParam](https://platform.claude.com/docs/en/api/cli/beta/organization/external_keys?version=2023-06-01)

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

beta\_azure\_external\_key\_config\_param: object{ type: "azure", key\_name, tenant\_id, 2 more }

Azure Key Vault provider configuration.

type: "azure"

key\_name: string

Name of the key within the vault.

tenant\_id: string

Azure AD tenant ID.

vault\_uri: string

Key Vault data-plane URI — `https://{vault-name}.vault.azure.net` or `https://{hsm-name}.managedhsm.azure.net`.

client\_id: optional string

Azure AD application (client) ID. Omit to use Anthropic's multitenant app. Provide only if using a single-tenant app registration in the customer's directory.

##### Returns



beta\_external\_key: object{ type: "external\_key", id, attachment, 5 more }

CMEK external key config belonging to the caller's organization.

Configs are organization-scoped. Workspaces attach to a config; once any
workspace references it, the provider fields become effectively immutable
(existing encrypted data needs the config for decrypt).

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

Update External Key

CLI

```
ant beta:organization:external-keys update \
  --api-key my-anthropic-api-key \
  --external-key-id external_key_id
```

Response 200



```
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
```

##### Response examples

Response 200



```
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
```

Update External Key/

Response examples

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fcli%2Fbeta%2Forganization%2Fexternal_keys%2Fupdate+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
