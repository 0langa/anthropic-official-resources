# Delete Invite

Delete a pending invite.

$ ant beta:organization:invites delete

DELETE/v1/organizations/invites/{invite\_id}

API versionAPI version: 2023-06-01

StabilityStability: Beta

LanguageLanguage: CLI



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/cli/beta/organization/invites/delete).

Delete a pending invite.

##### Parameters

--invite-id: string⁠Path parameter

ID of the Invite.

##### Returns



BetaOrganizationInviteDeleteResponse: object{ type: "invite\_deleted", id }



type: "invite\_deleted"

Deleted object type.

For Invites, this is always `"invite_deleted"`.

id: string

ID of the Invite.

Delete Invite

CLI

```
ant beta:organization:invites delete \
  --api-key my-anthropic-api-key \
  --invite-id invite_id
```

Response 200



```
{
  "id": "invite_015gWxCN9Hfg2QhZwTK7Mdeu",
  "type": "invite_deleted"
}
```

##### Response examples

Response 200



```
{
  "id": "invite_015gWxCN9Hfg2QhZwTK7Mdeu",
  "type": "invite_deleted"
}
```

Delete Invite/

Response examples

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fcli%2Fbeta%2Forganization%2Finvites%2Fdelete+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
