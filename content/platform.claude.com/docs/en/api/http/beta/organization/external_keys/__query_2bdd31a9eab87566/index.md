# External Keys

API versionAPI version: 2023-06-01

LanguageLanguage: cURL

StabilityStability: Beta



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/http/beta/organization/external_keys).

##### Endpoints

##### [Create External Key](https://platform.claude.com/docs/en/api/http/beta/organization/external_keys/create?version=2023-06-01)

POST/v1/organizations/external\_keys

Create an external key config owned by the caller's organization.

##### [List External Keys](https://platform.claude.com/docs/en/api/http/beta/organization/external_keys/list?version=2023-06-01)

GET/v1/organizations/external\_keys

List external key configs in the caller's organization.

##### [Get External Key](https://platform.claude.com/docs/en/api/http/beta/organization/external_keys/retrieve?version=2023-06-01)

GET/v1/organizations/external\_keys/{external\_key\_id}

Retrieve a single external key config in the caller's organization by ID.

##### [Update External Key](https://platform.claude.com/docs/en/api/http/beta/organization/external_keys/update?version=2023-06-01)

POST/v1/organizations/external\_keys/{external\_key\_id}

Partially update an external key config. Omitted fields are left unchanged.

##### [Delete External Key](https://platform.claude.com/docs/en/api/http/beta/organization/external_keys/delete?version=2023-06-01)

DELETE/v1/organizations/external\_keys/{external\_key\_id}

Delete an external key config.

##### [Validate External Key](https://platform.claude.com/docs/en/api/http/beta/organization/external_keys/validate?version=2023-06-01)

POST/v1/organizations/external\_keys/{external\_key\_id}/validate

Validate an external key config against the customer's KMS.

##### Models



BetaAWSExternalKeyConfig object{ type: "aws", kms\_arn, region, role\_arn }

type: "aws"



kms\_arn: string

Full ARN of the AWS KMS key. On Claude Platform on AWS the key must be a single-Region key in your organization's own AWS account; cross-account keys, multi-Region keys, and alias ARNs are rejected.

maxLength2048

region: optional string or null

AWS region. Derived from `kms_arn` if omitted.

role\_arn: optional string or null⁠Deprecated

IAM role ARN. Deprecated — Anthropic reaches the KMS key through its own intermediate role (or, on Claude Platform on AWS, with credentials AWS issues for the Workspace); this field is ignored.



BetaAzureExternalKeyConfig object{ type: "azure", key\_name, tenant\_id, 2 more }

type: "azure"

key\_name: string

Name of the key within the vault.

tenant\_id: string

Azure AD tenant ID.

vault\_uri: string

Key Vault data-plane URI — `https://{vault-name}.vault.azure.net` or `https://{hsm-name}.managedhsm.azure.net`.

client\_id: optional string or null

Azure AD application (client) ID. Omit to use Anthropic's multitenant app. Provide only if using a single-tenant app registration in the customer's directory.



BetaAzureExternalKeyConfigParam object{ type: "azure", key\_name, tenant\_id, 2 more }

Azure Key Vault provider configuration.

type: "azure"

key\_name: string

Name of the key within the vault.

tenant\_id: string

Azure AD tenant ID.

vault\_uri: string

Key Vault data-plane URI — `https://{vault-name}.vault.azure.net` or `https://{hsm-name}.managedhsm.azure.net`.

client\_id: optional string or null

Azure AD application (client) ID. Omit to use Anthropic's multitenant app. Provide only if using a single-tenant app registration in the customer's directory.



BetaExternalKey object{ type: "external\_key", id, attachment, 5 more }

CMEK external key config belonging to the caller's organization.

Configs are organization-scoped. Workspaces attach to a config; once any
workspace references it, the provider fields become effectively immutable
(existing encrypted data needs the config for decrypt).



type: "external\_key"

defaultexternal\_key

id: string

Identifier of the external key config. A tagged ID prefixed `ekey_`, or — for organizations on the Claude Platform on AWS — the AWS KMS key ARN.



attachment: [BetaExternalKeyAttachedAttachment](https://platform.claude.com/docs/en/api/http/beta/organization/external_keys?version=2023-06-01) or [BetaExternalKeyUnattachedAttachment](https://platform.claude.com/docs/en/api/http/beta/organization/external_keys?version=2023-06-01)

Whether any workspace uses this config to encrypt its data — counting live and archived workspaces (an archived workspace's data remains encrypted under the config), excluding deleted ones. Only an attached config is used by the encryption path; an `unattached` config is inert and can be deleted.

One of the following:



BetaExternalKeyAttachedAttachment object{ type: "attached" }



type: "attached"

defaultattached



BetaExternalKeyUnattachedAttachment object{ type: "unattached" }



type: "unattached"

defaultunattached



created\_at: string

formatdate-time

display\_name: string or null

Human-friendly display name. Null if none was set.

geo: string

Data residency geo. Selects which regional validator handles this key's encrypt/decrypt roundtrips.



provider\_config: [BetaAWSExternalKeyConfig](https://platform.claude.com/docs/en/api/http/beta/organization/external_keys?version=2023-06-01) or [BetaGCPExternalKeyConfig](https://platform.claude.com/docs/en/api/http/beta/organization/external_keys?version=2023-06-01) or [BetaAzureExternalKeyConfig](https://platform.claude.com/docs/en/api/http/beta/organization/external_keys?version=2023-06-01)

KMS provider identity and auth coordinates.

One of the following:



BetaAWSExternalKeyConfig object{ type: "aws", kms\_arn, region, role\_arn }

type: "aws"



kms\_arn: string

Full ARN of the AWS KMS key. On Claude Platform on AWS the key must be a single-Region key in your organization's own AWS account; cross-account keys, multi-Region keys, and alias ARNs are rejected.

maxLength2048

region: optional string or null

AWS region. Derived from `kms_arn` if omitted.

role\_arn: optional string or null⁠Deprecated

IAM role ARN. Deprecated — Anthropic reaches the KMS key through its own intermediate role (or, on Claude Platform on AWS, with credentials AWS issues for the Workspace); this field is ignored.



BetaGCPExternalKeyConfig object{ type: "gcp", key\_name }

type: "gcp"

key\_name: string

Full resource name of the Cloud KMS key.



BetaAzureExternalKeyConfig object{ type: "azure", key\_name, tenant\_id, 2 more }

type: "azure"

key\_name: string

Name of the key within the vault.

tenant\_id: string

Azure AD tenant ID.

vault\_uri: string

Key Vault data-plane URI — `https://{vault-name}.vault.azure.net` or `https://{hsm-name}.managedhsm.azure.net`.

client\_id: optional string or null

Azure AD application (client) ID. Omit to use Anthropic's multitenant app. Provide only if using a single-tenant app registration in the customer's directory.



updated\_at: string

formatdate-time



BetaExternalKeyAttachedAttachment object{ type: "attached" }



type: "attached"

defaultattached



BetaExternalKeyUnattachedAttachment object{ type: "unattached" }



type: "unattached"

defaultunattached



BetaGCPExternalKeyConfig object{ type: "gcp", key\_name }

type: "gcp"

key\_name: string

Full resource name of the Cloud KMS key.



ExternalKeyDeleteResponse object{ type: "external\_key\_deleted", id }



type: "external\_key\_deleted"

defaultexternal\_key\_deleted

id: string

ID of the deleted External Key.



ExternalKeyValidateResponse object{ type: "external\_key\_validation", error, status }

Result of a validation roundtrip against the customer's KMS.

HTTP 200 for both outcomes — the operation completed; `status` says
whether the key works.



type: "external\_key\_validation"

defaultexternal\_key\_validation

error: string or null

Error message when status is `failure`. Null otherwise.



status: "failure" or "success"

`success` — encrypt/decrypt roundtrip succeeded. `failure` — the roundtrip failed or timed out; see `error`.

One of the following:

"failure"

"success"

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fhttp%2Fbeta%2Forganization%2Fexternal_keys+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
