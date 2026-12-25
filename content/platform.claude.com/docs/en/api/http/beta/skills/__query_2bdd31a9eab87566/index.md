# Skills

API versionAPI version: 2023-06-01

LanguageLanguage: cURL

StabilityStability: Beta



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/http/beta/skills).

##### Endpoints

##### [Create Skill](https://platform.claude.com/docs/en/api/http/beta/skills/create?version=2023-06-01)

POST/v1/skills

##### [List Skills](https://platform.claude.com/docs/en/api/http/beta/skills/list?version=2023-06-01)

GET/v1/skills

##### [Get Skill](https://platform.claude.com/docs/en/api/http/beta/skills/retrieve?version=2023-06-01)

GET/v1/skills/{skill\_id}

##### [Delete Skill](https://platform.claude.com/docs/en/api/http/beta/skills/delete?version=2023-06-01)

DELETE/v1/skills/{skill\_id}

##### Models



BetaDeletedSkill object{ type: "skill\_deleted", id }



type: "skill\_deleted"

Deleted object type.

For Skills, this is always `"skill_deleted"`.

defaultskill\_deleted



id: string

Unique identifier for the skill.

The format and length of IDs may change over time.



BetaSkill object{ type: "skill", id, created\_at, 4 more }



type: "skill"

Object type.

For Skills, this is always `"skill"`.

defaultskill



id: string

Unique identifier for the skill.

The format and length of IDs may change over time.



created\_at: string

ISO 8601 timestamp of when the skill was created.

formatdate-time

display\_name: string

Human-readable, single-line label for the Skill. Maximum 255 characters.
Always set: derived from the SKILL.md frontmatter `name` when omitted at
creation. Not unique.

latest\_version\_id: string

ID of the newest Skill Version — what `latest` references resolve to. Always set: a Skill holds at least one version.



source: [BetaSkillSource](https://platform.claude.com/docs/en/api/http/beta/skills?version=2023-06-01) { type }

Where the Skill comes from.

Possible values:

- `"custom"`: authored by the platform user; private to their workspace
- `"anthropic"`: published by Anthropic; shared and read-only
- `"anthropic_example"`: Anthropic-published sample Skill
- `"plugin"`: resolved from an installed plugin



type: "custom" or "anthropic" or "anthropic\_example" or "plugin"

Where the Skill comes from.

Possible values:

- `"custom"`: authored by the platform user; private to their workspace
- `"anthropic"`: published by Anthropic; shared and read-only
- `"anthropic_example"`: Anthropic-published sample Skill
- `"plugin"`: resolved from an installed plugin

One of the following:

"custom"

"anthropic"

"anthropic\_example"

"plugin"



updated\_at: string

ISO 8601 timestamp of when the skill was last updated.

formatdate-time



BetaSkillSource object{ type }



type: "custom" or "anthropic" or "anthropic\_example" or "plugin"

Where the Skill comes from.

Possible values:

- `"custom"`: authored by the platform user; private to their workspace
- `"anthropic"`: published by Anthropic; shared and read-only
- `"anthropic_example"`: Anthropic-published sample Skill
- `"plugin"`: resolved from an installed plugin

One of the following:

"custom"

"anthropic"

"anthropic\_example"

"plugin"

#### Skills[Versions](https://platform.claude.com/docs/en/api/http/beta/skills/versions?version=2023-06-01)

##### [Create Skill Version](https://platform.claude.com/docs/en/api/http/beta/skills/versions/create?version=2023-06-01)

POST/v1/skills/{skill\_id}/versions

##### [List Skill Versions](https://platform.claude.com/docs/en/api/http/beta/skills/versions/list?version=2023-06-01)

GET/v1/skills/{skill\_id}/versions

##### [Download Skill Version Content](https://platform.claude.com/docs/en/api/http/beta/skills/versions/download?version=2023-06-01)

GET/v1/skills/{skill\_id}/versions/{version}/content

Download a skill version's content as a zip archive.

##### [Get Skill Version](https://platform.claude.com/docs/en/api/http/beta/skills/versions/retrieve?version=2023-06-01)

GET/v1/skills/{skill\_id}/versions/{version}

##### [Delete Skill Version](https://platform.claude.com/docs/en/api/http/beta/skills/versions/delete?version=2023-06-01)

DELETE/v1/skills/{skill\_id}/versions/{version}

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fhttp%2Fbeta%2Fskills+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
