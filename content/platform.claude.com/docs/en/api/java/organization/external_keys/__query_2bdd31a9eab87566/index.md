# External Keys

API versionAPI version: 2023-06-01

LanguageLanguage: Java

StabilityStability: Stable



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/java/organization/external_keys).

##### Endpoints

##### [Create External Key](https://platform.claude.com/docs/en/api/java/organization/external_keys/create?version=2023-06-01)

[ExternalKey](https://platform.claude.com/docs/en/api/java/organization/external_keys?version=2023-06-01) organization().externalKeys().create(params, requestOptions = RequestOptions.none())

POST/v1/organizations/external\_keys

Create an external key config owned by the caller's organization.

##### [List External Keys](https://platform.claude.com/docs/en/api/java/organization/external_keys/list?version=2023-06-01)

ExternalKeyListPage organization().externalKeys().list(params = ExternalKeyListParams.none(), requestOptions = RequestOptions.none())

GET/v1/organizations/external\_keys

List external key configs in the caller's organization.

##### [Get External Key](https://platform.claude.com/docs/en/api/java/organization/external_keys/retrieve?version=2023-06-01)

[ExternalKey](https://platform.claude.com/docs/en/api/java/organization/external_keys?version=2023-06-01) organization().externalKeys().retrieve(params = ExternalKeyRetrieveParams.none(), requestOptions = RequestOptions.none())

GET/v1/organizations/external\_keys/{external\_key\_id}

Retrieve a single external key config in the caller's organization by ID.

##### [Update External Key](https://platform.claude.com/docs/en/api/java/organization/external_keys/update?version=2023-06-01)

[ExternalKey](https://platform.claude.com/docs/en/api/java/organization/external_keys?version=2023-06-01) organization().externalKeys().update(params = ExternalKeyUpdateParams.none(), requestOptions = RequestOptions.none())

POST/v1/organizations/external\_keys/{external\_key\_id}

Partially update an external key config. Omitted fields are left unchanged.

##### [Delete External Key](https://platform.claude.com/docs/en/api/java/organization/external_keys/delete?version=2023-06-01)

[ExternalKeyDeleteResponse](https://platform.claude.com/docs/en/api/java/organization/external_keys?version=2023-06-01) organization().externalKeys().delete(params = ExternalKeyDeleteParams.none(), requestOptions = RequestOptions.none())

DELETE/v1/organizations/external\_keys/{external\_key\_id}

Delete an external key config.

##### [Validate External Key](https://platform.claude.com/docs/en/api/java/organization/external_keys/validate?version=2023-06-01)

[ExternalKeyValidateResponse](https://platform.claude.com/docs/en/api/java/organization/external_keys?version=2023-06-01) organization().externalKeys().validate(params = ExternalKeyValidateParams.none(), requestOptions = RequestOptions.none())

POST/v1/organizations/external\_keys/{external\_key\_id}/validate

Validate an external key config against the customer's KMS.

##### Models



class AwsExternalKeyConfig { type = "aws"; kmsArn; region; }

JsonValue type = "aws"



String kmsArn

Full ARN of the AWS KMS key. On Claude Platform on AWS the key must be a single-Region key in your organization's own AWS account; cross-account keys, multi-Region keys, and alias ARNs are rejected.

maxLength2048

Optional<String> region

AWS region. Derived from `kms_arn` if omitted.



class AzureExternalKeyConfig { type = "azure"; keyName; tenantId; /\* 2 more \*/ }

JsonValue type = "azure"

String keyName

Name of the key within the vault.

String tenantId

Azure AD tenant ID.

String vaultUri

Key Vault data-plane URI — `https://{vault-name}.vault.azure.net` or `https://{hsm-name}.managedhsm.azure.net`.

Optional<String> clientId

Azure AD application (client) ID. Omit to use Anthropic's multitenant app. Provide only if using a single-tenant app registration in the customer's directory.



class AzureExternalKeyConfigParam { type = "azure"; keyName; tenantId; /\* 2 more \*/ }

Azure Key Vault provider configuration.

JsonValue type = "azure"

String keyName

Name of the key within the vault.

String tenantId

Azure AD tenant ID.

String vaultUri

Key Vault data-plane URI — `https://{vault-name}.vault.azure.net` or `https://{hsm-name}.managedhsm.azure.net`.

Optional<String> clientId

Azure AD application (client) ID. Omit to use Anthropic's multitenant app. Provide only if using a single-tenant app registration in the customer's directory.



class ExternalKey { type = "external\_key"; id; attachment; /\* 5 more \*/ }

CMEK external key config belonging to the caller's organization.

Configs are organization-scoped. Workspaces attach to a config; once any
workspace references it, the provider fields become effectively immutable
(existing encrypted data needs the config for decrypt).

JsonValue type = "external\_key"

String id

Identifier of the external key config. A tagged ID prefixed `ekey_`, or — for organizations on the Claude Platform on AWS — the AWS KMS key ARN.



Attachment attachment

Whether any workspace uses this config to encrypt its data — counting live and archived workspaces (an archived workspace's data remains encrypted under the config), excluding deleted ones. Only an attached config is used by the encryption path; an `unattached` config is inert and can be deleted.

One of the following:



class ExternalKeyAttachedAttachment { type = "attached"; }

JsonValue type = "attached"



class ExternalKeyUnattachedAttachment { type = "unattached"; }

JsonValue type = "unattached"



OffsetDateTime createdAt

formatdate-time

Optional<String> displayName

Human-friendly display name. Null if none was set.

String geo

Data residency geo. Selects which regional validator handles this key's encrypt/decrypt roundtrips.



ProviderConfig providerConfig

KMS provider identity and auth coordinates.

One of the following:



class AwsExternalKeyConfig { type = "aws"; kmsArn; region; }

JsonValue type = "aws"



String kmsArn

Full ARN of the AWS KMS key. On Claude Platform on AWS the key must be a single-Region key in your organization's own AWS account; cross-account keys, multi-Region keys, and alias ARNs are rejected.

maxLength2048

Optional<String> region

AWS region. Derived from `kms_arn` if omitted.



class GcpExternalKeyConfig { type = "gcp"; keyName; }

JsonValue type = "gcp"

String keyName

Full resource name of the Cloud KMS key.



class AzureExternalKeyConfig { type = "azure"; keyName; tenantId; /\* 2 more \*/ }

JsonValue type = "azure"

String keyName

Name of the key within the vault.

String tenantId

Azure AD tenant ID.

String vaultUri

Key Vault data-plane URI — `https://{vault-name}.vault.azure.net` or `https://{hsm-name}.managedhsm.azure.net`.

Optional<String> clientId

Azure AD application (client) ID. Omit to use Anthropic's multitenant app. Provide only if using a single-tenant app registration in the customer's directory.



OffsetDateTime updatedAt

formatdate-time



class ExternalKeyAttachedAttachment { type = "attached"; }

JsonValue type = "attached"



class ExternalKeyUnattachedAttachment { type = "unattached"; }

JsonValue type = "unattached"



class GcpExternalKeyConfig { type = "gcp"; keyName; }

JsonValue type = "gcp"

String keyName

Full resource name of the Cloud KMS key.

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fjava%2Forganization%2Fexternal_keys+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
