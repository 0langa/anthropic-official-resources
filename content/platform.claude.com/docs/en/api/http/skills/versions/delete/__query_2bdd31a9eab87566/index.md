# Delete Skill Version

DELETE/v1/skills/{skill\_id}/versions/{version}

API versionAPI version: 2023-06-01

StabilityStability: Stable

LanguageLanguage: cURL



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/http/skills/versions/delete).

##### Path parameters



skill\_id: string

Unique identifier for the skill.

The format and length of IDs may change over time.



version: string

Identifies the skill version by its version ID.

Requests carrying the `skills-2025-10-02` beta header address versions by their Unix epoch timestamp instead (e.g., "1759178010641129").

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

DeletedSkillVersion object{ type: "skill\_version\_deleted", id }



type: "skill\_version\_deleted"

Deleted object type.

For Skill Versions, this is always `"skill_version_deleted"`.

defaultskill\_version\_deleted

id: string

Unique identifier for this Skill Version. The id addresses the version in
paths and pins it in references.

Delete Skill Version

cURL

```
curl https://api.anthropic.com/v1/skills/$SKILL_ID/versions/$VERSION \
    -X DELETE \
    -H 'anthropic-version: 2023-06-01' \
    -H "X-Api-Key: $ANTHROPIC_API_KEY"
```

Response 200



```
{
  "id": "id",
  "type": "skill_version_deleted"
}
```

##### Response examples

Response 200



```
{
  "id": "id",
  "type": "skill_version_deleted"
}
```

Delete Skill Version/

Response examples

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fhttp%2Fskills%2Fversions%2Fdelete+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
