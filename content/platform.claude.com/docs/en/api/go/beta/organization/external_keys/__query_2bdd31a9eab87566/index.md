# External Keys

API versionAPI version: 2023-06-01

LanguageLanguage: Go

StabilityStability: Beta



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/go/beta/organization/external_keys).

##### Endpoints

##### [Create External Key](https://platform.claude.com/docs/en/api/go/beta/organization/external_keys/create?version=2023-06-01)

client.Beta.Organization.ExternalKeys.New(ctx, body) (\*[BetaExternalKey](https://platform.claude.com/docs/en/api/go/beta/organization/external_keys?version=2023-06-01), error)

POST/v1/organizations/external\_keys

Create an external key config owned by the caller's organization.

##### [List External Keys](https://platform.claude.com/docs/en/api/go/beta/organization/external_keys/list?version=2023-06-01)

client.Beta.Organization.ExternalKeys.List(ctx, query) (\*PageCursor[[BetaExternalKey](https://platform.claude.com/docs/en/api/go/beta/organization/external_keys?version=2023-06-01)], error)

GET/v1/organizations/external\_keys

List external key configs in the caller's organization.

##### [Get External Key](https://platform.claude.com/docs/en/api/go/beta/organization/external_keys/retrieve?version=2023-06-01)

client.Beta.Organization.ExternalKeys.Get(ctx, externalKeyID) (\*[BetaExternalKey](https://platform.claude.com/docs/en/api/go/beta/organization/external_keys?version=2023-06-01), error)

GET/v1/organizations/external\_keys/{external\_key\_id}

Retrieve a single external key config in the caller's organization by ID.

##### [Update External Key](https://platform.claude.com/docs/en/api/go/beta/organization/external_keys/update?version=2023-06-01)

client.Beta.Organization.ExternalKeys.Update(ctx, externalKeyID, body) (\*[BetaExternalKey](https://platform.claude.com/docs/en/api/go/beta/organization/external_keys?version=2023-06-01), error)

POST/v1/organizations/external\_keys/{external\_key\_id}

Partially update an external key config. Omitted fields are left unchanged.

##### [Delete External Key](https://platform.claude.com/docs/en/api/go/beta/organization/external_keys/delete?version=2023-06-01)

client.Beta.Organization.ExternalKeys.Delete(ctx, externalKeyID) (\*[BetaOrganizationExternalKeyDeleteResponse](https://platform.claude.com/docs/en/api/go/beta/organization/external_keys?version=2023-06-01), error)

DELETE/v1/organizations/external\_keys/{external\_key\_id}

Delete an external key config.

##### [Validate External Key](https://platform.claude.com/docs/en/api/go/beta/organization/external_keys/validate?version=2023-06-01)

client.Beta.Organization.ExternalKeys.Validate(ctx, externalKeyID) (\*[BetaOrganizationExternalKeyValidateResponse](https://platform.claude.com/docs/en/api/go/beta/organization/external_keys?version=2023-06-01), error)

POST/v1/organizations/external\_keys/{external\_key\_id}/validate

Validate an external key config against the customer's KMS.

##### Models



type BetaAWSExternalKeyConfig struct { Type: "aws"; KMSARN; Region; RoleARN }

Type AWS



KMSARN string

Full ARN of the AWS KMS key. On Claude Platform on AWS the key must be a single-Region key in your organization's own AWS account; cross-account keys, multi-Region keys, and alias ARNs are rejected.

maxLength2048

Region string Optional

AWS region. Derived from `kms_arn` if omitted.

RoleARN string OptionalDeprecated

IAM role ARN. Deprecated — Anthropic reaches the KMS key through its own intermediate role (or, on Claude Platform on AWS, with credentials AWS issues for the Workspace); this field is ignored.



type BetaAzureExternalKeyConfig struct { Type: "azure"; KeyName; TenantID; /\* 2 more \*/ }

Type Azure

KeyName string

Name of the key within the vault.

TenantID string

Azure AD tenant ID.

VaultURI string

Key Vault data-plane URI — `https://{vault-name}.vault.azure.net` or `https://{hsm-name}.managedhsm.azure.net`.

ClientID string Optional

Azure AD application (client) ID. Omit to use Anthropic's multitenant app. Provide only if using a single-tenant app registration in the customer's directory.



type BetaAzureExternalKeyConfigParam struct { Type: "azure"; KeyName; TenantID; /\* 2 more \*/ }

Azure Key Vault provider configuration.

Type Azure

KeyName string

Name of the key within the vault.

TenantID string

Azure AD tenant ID.

VaultURI string

Key Vault data-plane URI — `https://{vault-name}.vault.azure.net` or `https://{hsm-name}.managedhsm.azure.net`.

ClientID string Optional

Azure AD application (client) ID. Omit to use Anthropic's multitenant app. Provide only if using a single-tenant app registration in the customer's directory.



type BetaExternalKey struct { Type: "external\_key"; ID; Attachment; /\* 5 more \*/ }

CMEK external key config belonging to the caller's organization.

Configs are organization-scoped. Workspaces attach to a config; once any
workspace references it, the provider fields become effectively immutable
(existing encrypted data needs the config for decrypt).



Type ExternalKey

defaultexternal\_key

ID string

Identifier of the external key config. A tagged ID prefixed `ekey_`, or — for organizations on the Claude Platform on AWS — the AWS KMS key ARN.



Attachment BetaExternalKeyAttachmentUnion

Whether any workspace uses this config to encrypt its data — counting live and archived workspaces (an archived workspace's data remains encrypted under the config), excluding deleted ones. Only an attached config is used by the encryption path; an `unattached` config is inert and can be deleted.

One of the following:



type BetaExternalKeyAttachedAttachment struct { Type: "attached" }



Type Attached

defaultattached



type BetaExternalKeyUnattachedAttachment struct { Type: "unattached" }



Type Unattached

defaultunattached



CreatedAt Time

formatdate-time

DisplayName string

Human-friendly display name. Null if none was set.

Geo string

Data residency geo. Selects which regional validator handles this key's encrypt/decrypt roundtrips.



ProviderConfig BetaExternalKeyProviderConfigUnion

KMS provider identity and auth coordinates.

One of the following:



type BetaAWSExternalKeyConfig struct { Type: "aws"; KMSARN; Region; RoleARN }

Type AWS



KMSARN string

Full ARN of the AWS KMS key. On Claude Platform on AWS the key must be a single-Region key in your organization's own AWS account; cross-account keys, multi-Region keys, and alias ARNs are rejected.

maxLength2048

Region string Optional

AWS region. Derived from `kms_arn` if omitted.

RoleARN string OptionalDeprecated

IAM role ARN. Deprecated — Anthropic reaches the KMS key through its own intermediate role (or, on Claude Platform on AWS, with credentials AWS issues for the Workspace); this field is ignored.



type BetaGCPExternalKeyConfig struct { Type: "gcp"; KeyName }

Type GCP

KeyName string

Full resource name of the Cloud KMS key.



type BetaAzureExternalKeyConfig struct { Type: "azure"; KeyName; TenantID; /\* 2 more \*/ }

Type Azure

KeyName string

Name of the key within the vault.

TenantID string

Azure AD tenant ID.

VaultURI string

Key Vault data-plane URI — `https://{vault-name}.vault.azure.net` or `https://{hsm-name}.managedhsm.azure.net`.

ClientID string Optional

Azure AD application (client) ID. Omit to use Anthropic's multitenant app. Provide only if using a single-tenant app registration in the customer's directory.



UpdatedAt Time

formatdate-time



type BetaExternalKeyAttachedAttachment struct { Type: "attached" }



Type Attached

defaultattached



type BetaExternalKeyUnattachedAttachment struct { Type: "unattached" }



Type Unattached

defaultunattached



type BetaGCPExternalKeyConfig struct { Type: "gcp"; KeyName }

Type GCP

KeyName string

Full resource name of the Cloud KMS key.

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fgo%2Fbeta%2Forganization%2Fexternal_keys+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
