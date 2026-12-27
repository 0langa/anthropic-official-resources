# Delete Skill

DELETE/v1/skills/{skill\_id}

API versionAPI version: 2023-06-01

StabilityStability: Stable

LanguageLanguage: cURL



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/http/skills/delete).

##### Path parameters



skill\_id: string

Unique identifier for the skill.

The format and length of IDs may change over time.

##### Headers



"anthropic-version": optional string

The version of the Claude API you want to use.

Read more about versioning and our version history [here](https://platform.claude.com/docs/en/api/versioning?version=2023-06-01).



"anthropic-workspace-id": optional string

Optional header to select the Workspace for this request. The value is a Workspace ID (for example, `wrkspc_011CZkZaBF1tNoB5wlCeusgy`).

Only needed for credentials that can act on more than one Workspace. A credential that belongs to a specific Workspace may omit it; if sent, it must match that Workspace.

##### Returns



DeletedSkill object{ type: "skill\_deleted", id }



type: "skill\_deleted"

Deleted object type.

For Skills, this is always `"skill_deleted"`.

defaultskill\_deleted



id: string

Unique identifier for the skill.

The format and length of IDs may change over time.

Delete Skill

cURL

```
curl https://api.anthropic.com/v1/skills/$SKILL_ID \
    -X DELETE \
    -H 'anthropic-version: 2023-06-01' \
    -H "X-Api-Key: $ANTHROPIC_API_KEY"
```

Response 200



```
{
  "id": "skill_01JAbcdefghijklmnopqrstuvw",
  "type": "skill_deleted"
}
```

##### Response examples

Response 200



```
{
  "id": "skill_01JAbcdefghijklmnopqrstuvw",
  "type": "skill_deleted"
}
```

Delete Skill/

Response examples

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fhttp%2Fskills%2Fdelete+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
