# External Keys

API versionAPI version: 2023-06-01

LanguageLanguage: TypeScript

StabilityStability: Stable



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/typescript/organization/external_keys).

##### Endpoints

##### [Create External Key](https://platform.claude.com/docs/en/api/typescript/organization/external_keys/create?version=2023-06-01)

client.organization.externalKeys.create(body, options?): [ExternalKey](https://platform.claude.com/docs/en/api/typescript/organization/external_keys?version=2023-06-01)

POST/v1/organizations/external\_keys

Create an external key config owned by the caller's organization.

##### [List External Keys](https://platform.claude.com/docs/en/api/typescript/organization/external_keys/list?version=2023-06-01)

client.organization.externalKeys.list(query?, options?): PageCursor<[ExternalKey](https://platform.claude.com/docs/en/api/typescript/organization/external_keys?version=2023-06-01)>

GET/v1/organizations/external\_keys

List external key configs in the caller's organization.

##### [Get External Key](https://platform.claude.com/docs/en/api/typescript/organization/external_keys/retrieve?version=2023-06-01)

client.organization.externalKeys.retrieve(externalKeyID, options?): [ExternalKey](https://platform.claude.com/docs/en/api/typescript/organization/external_keys?version=2023-06-01)

GET/v1/organizations/external\_keys/{external\_key\_id}

Retrieve a single external key config in the caller's organization by ID.

##### [Update External Key](https://platform.claude.com/docs/en/api/typescript/organization/external_keys/update?version=2023-06-01)

client.organization.externalKeys.update(externalKeyID, body, options?): [ExternalKey](https://platform.claude.com/docs/en/api/typescript/organization/external_keys?version=2023-06-01)

POST/v1/organizations/external\_keys/{external\_key\_id}

Partially update an external key config. Omitted fields are left unchanged.

##### [Delete External Key](https://platform.claude.com/docs/en/api/typescript/organization/external_keys/delete?version=2023-06-01)

client.organization.externalKeys.delete(externalKeyID, options?): [ExternalKeyDeleteResponse](https://platform.claude.com/docs/en/api/typescript/organization/external_keys?version=2023-06-01)

DELETE/v1/organizations/external\_keys/{external\_key\_id}

Delete an external key config.

##### [Validate External Key](https://platform.claude.com/docs/en/api/typescript/organization/external_keys/validate?version=2023-06-01)

client.organization.externalKeys.validate(externalKeyID, options?): [ExternalKeyValidateResponse](https://platform.claude.com/docs/en/api/typescript/organization/external_keys?version=2023-06-01)

POST/v1/organizations/external\_keys/{external\_key\_id}/validate

Validate an external key config against the customer's KMS.

##### Models



interface AWSExternalKeyConfig { type: "aws"; kms\_arn; region }

type: "aws"



kms\_arn: string

Full ARN of the AWS KMS key. On Claude Platform on AWS the key must be a single-Region key in your organization's own AWS account; cross-account keys, multi-Region keys, and alias ARNs are rejected.

maxLength2048

region?: string | null

AWS region. Derived from `kms_arn` if omitted.



interface AzureExternalKeyConfig { type: "azure"; key\_name; tenant\_id; /\* 2 more \*/ }

type: "azure"

key\_name: string

Name of the key within the vault.

tenant\_id: string

Azure AD tenant ID.

vault\_uri: string

Key Vault data-plane URI — `https://{vault-name}.vault.azure.net` or `https://{hsm-name}.managedhsm.azure.net`.

client\_id?: string | null

Azure AD application (client) ID. Omit to use Anthropic's multitenant app. Provide only if using a single-tenant app registration in the customer's directory.



interface AzureExternalKeyConfigParam { type: "azure"; key\_name; tenant\_id; /\* 2 more \*/ }

Azure Key Vault provider configuration.

type: "azure"

key\_name: string

Name of the key within the vault.

tenant\_id: string

Azure AD tenant ID.

vault\_uri: string

Key Vault data-plane URI — `https://{vault-name}.vault.azure.net` or `https://{hsm-name}.managedhsm.azure.net`.

client\_id?: string | null

Azure AD application (client) ID. Omit to use Anthropic's multitenant app. Provide only if using a single-tenant app registration in the customer's directory.



interface ExternalKey { type: "external\_key"; id; attachment; /\* 5 more \*/ }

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

attachment: [ExternalKeyAttachedAttachment](https://platform.claude.com/docs/en/api/typescript/organization/external_keys?version=2023-06-01) | [ExternalKeyUnattachedAttachment](https://platform.claude.com/docs/en/api/typescript/organization/external_keys?version=2023-06-01)

Whether any workspace uses this config to encrypt its data — counting live and archived workspaces (an archived workspace's data remains encrypted under the config), excluding deleted ones. Only an attached config is used by the encryption path; an `unattached` config is inert and can be deleted.

One of the following:



interface ExternalKeyAttachedAttachment { type: "attached" }



type: "attached"

defaultattached



interface ExternalKeyUnattachedAttachment { type: "unattached" }



type: "unattached"

defaultunattached



created\_at: string

formatdate-time

display\_name: string | null

Human-friendly display name. Null if none was set.

geo: string

Data residency geo. Selects which regional validator handles this key's encrypt/decrypt roundtrips.



provider\_config: [AWSExternalKeyConfig](https://platform.claude.com/docs/en/api/typescript/organization/external_keys?version=2023-06-01) | [GCPExternalKeyConfig](https://platform.claude.com/docs/en/api/typescript/organization/external_keys?version=2023-06-01) | [AzureExternalKeyConfig](https://platform.claude.com/docs/en/api/typescript/organization/external_keys?version=2023-06-01)

KMS provider identity and auth coordinates.

One of the following:



interface AWSExternalKeyConfig { type: "aws"; kms\_arn; region }

type: "aws"



kms\_arn: string

Full ARN of the AWS KMS key. On Claude Platform on AWS the key must be a single-Region key in your organization's own AWS account; cross-account keys, multi-Region keys, and alias ARNs are rejected.

maxLength2048

region?: string | null

AWS region. Derived from `kms_arn` if omitted.



interface GCPExternalKeyConfig { type: "gcp"; key\_name }

type: "gcp"

key\_name: string

Full resource name of the Cloud KMS key.



interface AzureExternalKeyConfig { type: "azure"; key\_name; tenant\_id; /\* 2 more \*/ }

type: "azure"

key\_name: string

Name of the key within the vault.

tenant\_id: string

Azure AD tenant ID.

vault\_uri: string

Key Vault data-plane URI — `https://{vault-name}.vault.azure.net` or `https://{hsm-name}.managedhsm.azure.net`.

client\_id?: string | null

Azure AD application (client) ID. Omit to use Anthropic's multitenant app. Provide only if using a single-tenant app registration in the customer's directory.



updated\_at: string

formatdate-time



interface ExternalKeyAttachedAttachment { type: "attached" }



type: "attached"

defaultattached



interface ExternalKeyUnattachedAttachment { type: "unattached" }



type: "unattached"

defaultunattached



interface GCPExternalKeyConfig { type: "gcp"; key\_name }

type: "gcp"

key\_name: string

Full resource name of the Cloud KMS key.



interface ExternalKeyDeleteResponse { type: "external\_key\_deleted"; id }



type: "external\_key\_deleted"

defaultexternal\_key\_deleted

id: string

ID of the deleted External Key.



interface ExternalKeyValidateResponse { type: "external\_key\_validation"; error; status }

Result of a validation roundtrip against the customer's KMS.

HTTP 200 for both outcomes — the operation completed; `status` says
whether the key works.



type: "external\_key\_validation"

defaultexternal\_key\_validation

error: string | null

Error message when status is `failure`. Null otherwise.



status: "failure" | "success"

`success` — encrypt/decrypt roundtrip succeeded. `failure` — the roundtrip failed or timed out; see `error`.

One of the following:

"failure"

"success"

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Ftypescript%2Forganization%2Fexternal_keys+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
