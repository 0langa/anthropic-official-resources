# Skills

API versionAPI version: 2023-06-01

LanguageLanguage: Java

StabilityStability: Stable



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/java/skills).

##### Endpoints

##### [Create Skill](https://platform.claude.com/docs/en/api/java/skills/create?version=2023-06-01)

[Skill](https://platform.claude.com/docs/en/api/java/skills?version=2023-06-01) skills().create(params, requestOptions = RequestOptions.none())

POST/v1/skills

##### [List Skills](https://platform.claude.com/docs/en/api/java/skills/list?version=2023-06-01)

SkillListPage skills().list(params = SkillListParams.none(), requestOptions = RequestOptions.none())

GET/v1/skills

##### [Get Skill](https://platform.claude.com/docs/en/api/java/skills/retrieve?version=2023-06-01)

[Skill](https://platform.claude.com/docs/en/api/java/skills?version=2023-06-01) skills().retrieve(params = SkillRetrieveParams.none(), requestOptions = RequestOptions.none())

GET/v1/skills/{skill\_id}

##### [Delete Skill](https://platform.claude.com/docs/en/api/java/skills/delete?version=2023-06-01)

[DeletedSkill](https://platform.claude.com/docs/en/api/java/skills?version=2023-06-01) skills().delete(params = SkillDeleteParams.none(), requestOptions = RequestOptions.none())

DELETE/v1/skills/{skill\_id}

##### Models



class DeletedSkill { type = "skill\_deleted"; id; }



JsonValue type = "skill\_deleted"

Deleted object type.

For Skills, this is always `"skill_deleted"`.



String id

Unique identifier for the skill.

The format and length of IDs may change over time.



class Skill { type = "skill"; id; createdAt; /\* 4 more \*/ }



JsonValue type = "skill"

Object type.

For Skills, this is always `"skill"`.



String id

Unique identifier for the skill.

The format and length of IDs may change over time.



OffsetDateTime createdAt

ISO 8601 timestamp of when the skill was created.

formatdate-time

String displayName

Human-readable, single-line label for the Skill. Maximum 255 characters.
Always set: derived from the SKILL.md frontmatter `name` when omitted at
creation. Not unique.

String latestVersionId

ID of the newest Skill Version — what `latest` references resolve to. Always set: a Skill holds at least one version.



[SkillSource](https://platform.claude.com/docs/en/api/java/skills?version=2023-06-01) source

Where the Skill comes from.

Possible values:

- `"custom"`: authored by the platform user; private to their workspace
- `"anthropic"`: published by Anthropic; shared and read-only
- `"anthropic_example"`: Anthropic-published sample Skill
- `"plugin"`: resolved from an installed plugin



Type type

Where the Skill comes from.

Possible values:

- `"custom"`: authored by the platform user; private to their workspace
- `"anthropic"`: published by Anthropic; shared and read-only
- `"anthropic_example"`: Anthropic-published sample Skill
- `"plugin"`: resolved from an installed plugin

One of the following:

CUSTOM("custom")

ANTHROPIC("anthropic")

ANTHROPIC\_EXAMPLE("anthropic\_example")

PLUGIN("plugin")



OffsetDateTime updatedAt

ISO 8601 timestamp of when the skill was last updated.

formatdate-time



class SkillSource { type; }



Type type

Where the Skill comes from.

Possible values:

- `"custom"`: authored by the platform user; private to their workspace
- `"anthropic"`: published by Anthropic; shared and read-only
- `"anthropic_example"`: Anthropic-published sample Skill
- `"plugin"`: resolved from an installed plugin

One of the following:

CUSTOM("custom")

ANTHROPIC("anthropic")

ANTHROPIC\_EXAMPLE("anthropic\_example")

PLUGIN("plugin")

#### Skills[Versions](https://platform.claude.com/docs/en/api/java/skills/versions?version=2023-06-01)

##### [Create Skill Version](https://platform.claude.com/docs/en/api/java/skills/versions/create?version=2023-06-01)

[SkillVersion](https://platform.claude.com/docs/en/api/java/skills/versions?version=2023-06-01) skills().versions().create(params, requestOptions = RequestOptions.none())

POST/v1/skills/{skill\_id}/versions

##### [List Skill Versions](https://platform.claude.com/docs/en/api/java/skills/versions/list?version=2023-06-01)

VersionListPage skills().versions().list(params = VersionListParams.none(), requestOptions = RequestOptions.none())

GET/v1/skills/{skill\_id}/versions

##### [Get Skill Version](https://platform.claude.com/docs/en/api/java/skills/versions/retrieve?version=2023-06-01)

[SkillVersion](https://platform.claude.com/docs/en/api/java/skills/versions?version=2023-06-01) skills().versions().retrieve(params, requestOptions = RequestOptions.none())

GET/v1/skills/{skill\_id}/versions/{version}

##### [Delete Skill Version](https://platform.claude.com/docs/en/api/java/skills/versions/delete?version=2023-06-01)

[DeletedSkillVersion](https://platform.claude.com/docs/en/api/java/skills/versions?version=2023-06-01) skills().versions().delete(params, requestOptions = RequestOptions.none())

DELETE/v1/skills/{skill\_id}/versions/{version}

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fjava%2Fskills+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
