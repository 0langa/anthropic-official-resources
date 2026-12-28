# Skills

API versionAPI version: 2023-06-01

LanguageLanguage: Python

StabilityStability: Stable



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/python/skills).

##### Endpoints

##### [Create Skill](https://platform.claude.com/docs/en/api/python/skills/create?version=2023-06-01)

skills.create(\*\*kwargs) -> [Skill](https://platform.claude.com/docs/en/api/python/skills?version=2023-06-01)

POST/v1/skills

##### [List Skills](https://platform.claude.com/docs/en/api/python/skills/list?version=2023-06-01)

skills.list(\*\*kwargs) -> SyncPageCursor[[Skill](https://platform.claude.com/docs/en/api/python/skills?version=2023-06-01)]

GET/v1/skills

##### [Get Skill](https://platform.claude.com/docs/en/api/python/skills/retrieve?version=2023-06-01)

skills.retrieve(skill\_id, \*\*kwargs) -> [Skill](https://platform.claude.com/docs/en/api/python/skills?version=2023-06-01)

GET/v1/skills/{skill\_id}

##### [Delete Skill](https://platform.claude.com/docs/en/api/python/skills/delete?version=2023-06-01)

skills.delete(skill\_id, \*\*kwargs) -> [DeletedSkill](https://platform.claude.com/docs/en/api/python/skills?version=2023-06-01)

DELETE/v1/skills/{skill\_id}

##### Models



class DeletedSkill: type: "skill\_deleted"; id



type: Literal["skill\_deleted"]

Deleted object type.

For Skills, this is always `"skill_deleted"`.

defaultskill\_deleted



id: str

Unique identifier for the skill.

The format and length of IDs may change over time.



class Skill: type: "skill"; id; created\_at; ... # 4 more



type: Literal["skill"]

Object type.

For Skills, this is always `"skill"`.

defaultskill



id: str

Unique identifier for the skill.

The format and length of IDs may change over time.



created\_at: datetime

ISO 8601 timestamp of when the skill was created.

formatdate-time

display\_name: str

Human-readable, single-line label for the Skill. Maximum 255 characters.
Always set: derived from the SKILL.md frontmatter `name` when omitted at
creation. Not unique.

latest\_version\_id: str

ID of the newest Skill Version — what `latest` references resolve to. Always set: a Skill holds at least one version.



source: [SkillSource](https://platform.claude.com/docs/en/api/python/skills?version=2023-06-01)

Where the Skill comes from.

Possible values:

- `"custom"`: authored by the platform user; private to their workspace
- `"anthropic"`: published by Anthropic; shared and read-only
- `"anthropic_example"`: Anthropic-published sample Skill
- `"plugin"`: resolved from an installed plugin



type: Literal["custom", "anthropic", "anthropic\_example", "plugin"]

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

updated\_at: datetime

ISO 8601 timestamp of when the skill was last updated.

formatdate-time



class SkillSource: type



type: Literal["custom", "anthropic", "anthropic\_example", "plugin"]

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

#### Skills[Versions](https://platform.claude.com/docs/en/api/python/skills/versions?version=2023-06-01)

##### [Create Skill Version](https://platform.claude.com/docs/en/api/python/skills/versions/create?version=2023-06-01)

skills.versions.create(skill\_id, \*\*kwargs) -> [SkillVersion](https://platform.claude.com/docs/en/api/python/skills/versions?version=2023-06-01)

POST/v1/skills/{skill\_id}/versions

##### [List Skill Versions](https://platform.claude.com/docs/en/api/python/skills/versions/list?version=2023-06-01)

skills.versions.list(skill\_id, \*\*kwargs) -> SyncPageCursor[[SkillVersion](https://platform.claude.com/docs/en/api/python/skills/versions?version=2023-06-01)]

GET/v1/skills/{skill\_id}/versions

##### [Get Skill Version](https://platform.claude.com/docs/en/api/python/skills/versions/retrieve?version=2023-06-01)

skills.versions.retrieve(version, \*\*kwargs) -> [SkillVersion](https://platform.claude.com/docs/en/api/python/skills/versions?version=2023-06-01)

GET/v1/skills/{skill\_id}/versions/{version}

##### [Delete Skill Version](https://platform.claude.com/docs/en/api/python/skills/versions/delete?version=2023-06-01)

skills.versions.delete(version, \*\*kwargs) -> [DeletedSkillVersion](https://platform.claude.com/docs/en/api/python/skills/versions?version=2023-06-01)

DELETE/v1/skills/{skill\_id}/versions/{version}

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fpython%2Fskills+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
