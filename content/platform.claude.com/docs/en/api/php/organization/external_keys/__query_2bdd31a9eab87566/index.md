# External Keys

API versionAPI version: 2023-06-01

LanguageLanguage: PHP

StabilityStability: Stable



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/php/organization/external_keys).

##### Endpoints

##### [Create External Key](https://platform.claude.com/docs/en/api/php/organization/external_keys/create?version=2023-06-01)

$client->organization->externalKeys->create([ProviderConfig](https://platform.claude.com/docs/en/api/php/organization/external_keys/create?version=2023-06-01) providerConfig, ?string displayName, ?[Geo](https://platform.claude.com/docs/en/api/php/organization/external_keys/create?version=2023-06-01) geo): [ExternalKey](https://platform.claude.com/docs/en/api/php/organization/external_keys?version=2023-06-01)

POST/v1/organizations/external\_keys

Create an external key config owned by the caller's organization.

##### [List External Keys](https://platform.claude.com/docs/en/api/php/organization/external_keys/list?version=2023-06-01)

$client->organization->externalKeys->list(?int limit, ?string page): PageCursor<[ExternalKey](https://platform.claude.com/docs/en/api/php/organization/external_keys?version=2023-06-01)>

GET/v1/organizations/external\_keys

List external key configs in the caller's organization.

##### [Get External Key](https://platform.claude.com/docs/en/api/php/organization/external_keys/retrieve?version=2023-06-01)

$client->organization->externalKeys->retrieve(string externalKeyID): [ExternalKey](https://platform.claude.com/docs/en/api/php/organization/external_keys?version=2023-06-01)

GET/v1/organizations/external\_keys/{external\_key\_id}

Retrieve a single external key config in the caller's organization by ID.

##### [Update External Key](https://platform.claude.com/docs/en/api/php/organization/external_keys/update?version=2023-06-01)

$client->organization->externalKeys->update(string externalKeyID, ?string displayName, ?[Geo](https://platform.claude.com/docs/en/api/php/organization/external_keys/update?version=2023-06-01) geo, ?[ProviderConfig](https://platform.claude.com/docs/en/api/php/organization/external_keys/update?version=2023-06-01) providerConfig): [ExternalKey](https://platform.claude.com/docs/en/api/php/organization/external_keys?version=2023-06-01)

POST/v1/organizations/external\_keys/{external\_key\_id}

Partially update an external key config. Omitted fields are left unchanged.

##### [Delete External Key](https://platform.claude.com/docs/en/api/php/organization/external_keys/delete?version=2023-06-01)

$client->organization->externalKeys->delete(string externalKeyID): [ExternalKeyDeleteResponse](https://platform.claude.com/docs/en/api/php/organization/external_keys?version=2023-06-01)

DELETE/v1/organizations/external\_keys/{external\_key\_id}

Delete an external key config.

##### [Validate External Key](https://platform.claude.com/docs/en/api/php/organization/external_keys/validate?version=2023-06-01)

$client->organization->externalKeys->validate(string externalKeyID): [ExternalKeyValidateResponse](https://platform.claude.com/docs/en/api/php/organization/external_keys?version=2023-06-01)

POST/v1/organizations/external\_keys/{external\_key\_id}/validate

Validate an external key config against the customer's KMS.

##### Models



class [AWSExternalKeyConfig](https://platform.claude.com/docs/en/api/php/organization/external_keys?version=2023-06-01) { $type = 'aws'; $kmsARN; $region; }

"aws" type

string kmsARN

Full ARN of the AWS KMS key. On Claude Platform on AWS the key must be a single-Region key in your organization's own AWS account; cross-account keys, multi-Region keys, and alias ARNs are rejected.

?string region

AWS region. Derived from `kms_arn` if omitted.



class [AzureExternalKeyConfig](https://platform.claude.com/docs/en/api/php/organization/external_keys?version=2023-06-01) { $type = 'azure'; $keyName; $tenantID; /\* 2 more \*/ }

"azure" type

string keyName

Name of the key within the vault.

string tenantID

Azure AD tenant ID.

string vaultURI

Key Vault data-plane URI — `https://{vault-name}.vault.azure.net` or `https://{hsm-name}.managedhsm.azure.net`.

?string clientID

Azure AD application (client) ID. Omit to use Anthropic's multitenant app. Provide only if using a single-tenant app registration in the customer's directory.



class [AzureExternalKeyConfigParam](https://platform.claude.com/docs/en/api/php/organization/external_keys?version=2023-06-01) { $type = 'azure'; $keyName; $tenantID; /\* 2 more \*/ }

"azure" type

string keyName

Name of the key within the vault.

string tenantID

Azure AD tenant ID.

string vaultURI

Key Vault data-plane URI — `https://{vault-name}.vault.azure.net` or `https://{hsm-name}.managedhsm.azure.net`.

?string clientID

Azure AD application (client) ID. Omit to use Anthropic's multitenant app. Provide only if using a single-tenant app registration in the customer's directory.



class [ExternalKey](https://platform.claude.com/docs/en/api/php/organization/external_keys?version=2023-06-01) { $type = 'external\_key'; $id; $attachment; /\* 5 more \*/ }

"external\_key" type

string id

Identifier of the external key config. A tagged ID prefixed `ekey_`, or — for organizations on the Claude Platform on AWS — the AWS KMS key ARN.

Attachment attachment

Whether any workspace uses this config to encrypt its data — counting live and archived workspaces (an archived workspace's data remains encrypted under the config), excluding deleted ones. Only an attached config is used by the encryption path; an `unattached` config is inert and can be deleted.

\Datetime createdAt

?string displayName

Human-friendly display name. Null if none was set.

string geo

Data residency geo. Selects which regional validator handles this key's encrypt/decrypt roundtrips.

ProviderConfig providerConfig

KMS provider identity and auth coordinates.

\Datetime updatedAt



class [ExternalKeyAttachedAttachment](https://platform.claude.com/docs/en/api/php/organization/external_keys?version=2023-06-01) { $type = 'attached'; }

"attached" type



class [ExternalKeyUnattachedAttachment](https://platform.claude.com/docs/en/api/php/organization/external_keys?version=2023-06-01) { $type = 'unattached'; }

"unattached" type



class [GCPExternalKeyConfig](https://platform.claude.com/docs/en/api/php/organization/external_keys?version=2023-06-01) { $type = 'gcp'; $keyName; }

"gcp" type

string keyName

Full resource name of the Cloud KMS key.

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fphp%2Forganization%2Fexternal_keys+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
