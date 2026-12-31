# Update External Key

Partially update an external key config. Omitted fields are left unchanged.

client.Beta.Organization.ExternalKeys.Update(ctx, externalKeyID, body) (\*[BetaExternalKey](https://platform.claude.com/docs/en/api/go/beta/organization/external_keys?version=2023-06-01), error)

POST/v1/organizations/external\_keys/{external\_key\_id}

API versionAPI version: 2023-06-01

StabilityStability: Beta

LanguageLanguage: Go



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/go/beta/organization/external_keys/update).

Partially update an external key config. Omitted fields are left unchanged.

`display_name` is always editable. `geo` and `provider_config` cannot
be changed once any workspace references this config, because previously
encrypted data requires the original key identity to decrypt.

##### Parameters



externalKeyID string⁠Path parameter

ID of the External Key.

maxLength2048



body BetaOrganizationExternalKeyUpdateParams



DisplayName param.Opt[string] Optional

Human-friendly display name.

minLength1

maxLength255



Geo [BetaOrganizationExternalKeyUpdateParamsGeo](https://platform.claude.com/docs/en/api/go/beta/organization/external_keys/update?version=2023-06-01) Optional

Data residency geo. Only `us` is supported.

const BetaOrganizationExternalKeyUpdateParamsGeoUs [BetaOrganizationExternalKeyUpdateParamsGeo](https://platform.claude.com/docs/en/api/go/beta/organization/external_keys/update?version=2023-06-01) = "us"



ProviderConfig [BetaOrganizationExternalKeyUpdateParamsProviderConfigUnion](https://platform.claude.com/docs/en/api/go/beta/organization/external_keys/update?version=2023-06-01) Optional

KMS provider identity and auth coordinates.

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

##### Returns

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

Update External Key

Go

```
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go"
	"github.com/anthropics/anthropic-sdk-go/option"
)

func main() {
	client := anthropic.NewClient(
		option.WithAPIKey("my-anthropic-api-key"),
	)
	betaExternalKey, err := client.Beta.Organization.ExternalKeys.Update(
		context.TODO(),
		"external_key_id",
		anthropic.BetaOrganizationExternalKeyUpdateParams{},
	)
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", betaExternalKey.ID)
}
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

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fgo%2Fbeta%2Forganization%2Fexternal_keys%2Fupdate+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
