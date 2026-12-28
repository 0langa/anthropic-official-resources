# Skills

API versionAPI version: 2023-06-01

LanguageLanguage: Go

StabilityStability: Stable



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/go/skills).

##### Endpoints

##### [Create Skill](https://platform.claude.com/docs/en/api/go/skills/create?version=2023-06-01)

client.Skills.New(ctx, params) (\*[Skill](https://platform.claude.com/docs/en/api/go/skills?version=2023-06-01), error)

POST/v1/skills

##### [List Skills](https://platform.claude.com/docs/en/api/go/skills/list?version=2023-06-01)

client.Skills.List(ctx, params) (\*PageCursor[[Skill](https://platform.claude.com/docs/en/api/go/skills?version=2023-06-01)], error)

GET/v1/skills

##### [Get Skill](https://platform.claude.com/docs/en/api/go/skills/retrieve?version=2023-06-01)

client.Skills.Get(ctx, skillID, query) (\*[Skill](https://platform.claude.com/docs/en/api/go/skills?version=2023-06-01), error)

GET/v1/skills/{skill\_id}

##### [Delete Skill](https://platform.claude.com/docs/en/api/go/skills/delete?version=2023-06-01)

client.Skills.Delete(ctx, skillID, body) (\*[DeletedSkill](https://platform.claude.com/docs/en/api/go/skills?version=2023-06-01), error)

DELETE/v1/skills/{skill\_id}

##### Models



type DeletedSkill struct { Type: "skill\_deleted"; ID }



Type SkillDeleted

Deleted object type.

For Skills, this is always `"skill_deleted"`.

defaultskill\_deleted



ID string

Unique identifier for the skill.

The format and length of IDs may change over time.



type Skill struct { Type: "skill"; ID; CreatedAt; /\* 4 more \*/ }



Type Skill

Object type.

For Skills, this is always `"skill"`.

defaultskill



ID string

Unique identifier for the skill.

The format and length of IDs may change over time.



CreatedAt Time

ISO 8601 timestamp of when the skill was created.

formatdate-time

DisplayName string

Human-readable, single-line label for the Skill. Maximum 255 characters.
Always set: derived from the SKILL.md frontmatter `name` when omitted at
creation. Not unique.

LatestVersionID string

ID of the newest Skill Version — what `latest` references resolve to. Always set: a Skill holds at least one version.



Source [SkillSource](https://platform.claude.com/docs/en/api/go/skills?version=2023-06-01)

Where the Skill comes from.

Possible values:

- `"custom"`: authored by the platform user; private to their workspace
- `"anthropic"`: published by Anthropic; shared and read-only
- `"anthropic_example"`: Anthropic-published sample Skill
- `"plugin"`: resolved from an installed plugin



Type SkillSourceType

Where the Skill comes from.

Possible values:

- `"custom"`: authored by the platform user; private to their workspace
- `"anthropic"`: published by Anthropic; shared and read-only
- `"anthropic_example"`: Anthropic-published sample Skill
- `"plugin"`: resolved from an installed plugin

One of the following:

const SkillSourceTypeCustom SkillSourceType = "custom"

const SkillSourceTypeAnthropic SkillSourceType = "anthropic"

const SkillSourceTypeAnthropicExample SkillSourceType = "anthropic\_example"

const SkillSourceTypePlugin SkillSourceType = "plugin"



UpdatedAt Time

ISO 8601 timestamp of when the skill was last updated.

formatdate-time



type SkillSource struct { Type }



Type SkillSourceType

Where the Skill comes from.

Possible values:

- `"custom"`: authored by the platform user; private to their workspace
- `"anthropic"`: published by Anthropic; shared and read-only
- `"anthropic_example"`: Anthropic-published sample Skill
- `"plugin"`: resolved from an installed plugin

One of the following:

const SkillSourceTypeCustom SkillSourceType = "custom"

const SkillSourceTypeAnthropic SkillSourceType = "anthropic"

const SkillSourceTypeAnthropicExample SkillSourceType = "anthropic\_example"

const SkillSourceTypePlugin SkillSourceType = "plugin"

#### Skills[Versions](https://platform.claude.com/docs/en/api/go/skills/versions?version=2023-06-01)

##### [Create Skill Version](https://platform.claude.com/docs/en/api/go/skills/versions/create?version=2023-06-01)

client.Skills.Versions.New(ctx, skillID, params) (\*[SkillVersion](https://platform.claude.com/docs/en/api/go/skills/versions?version=2023-06-01), error)

POST/v1/skills/{skill\_id}/versions

##### [List Skill Versions](https://platform.claude.com/docs/en/api/go/skills/versions/list?version=2023-06-01)

client.Skills.Versions.List(ctx, skillID, params) (\*PageCursor[[SkillVersion](https://platform.claude.com/docs/en/api/go/skills/versions?version=2023-06-01)], error)

GET/v1/skills/{skill\_id}/versions

##### [Get Skill Version](https://platform.claude.com/docs/en/api/go/skills/versions/retrieve?version=2023-06-01)

client.Skills.Versions.Get(ctx, version, params) (\*[SkillVersion](https://platform.claude.com/docs/en/api/go/skills/versions?version=2023-06-01), error)

GET/v1/skills/{skill\_id}/versions/{version}

##### [Delete Skill Version](https://platform.claude.com/docs/en/api/go/skills/versions/delete?version=2023-06-01)

client.Skills.Versions.Delete(ctx, version, params) (\*[DeletedSkillVersion](https://platform.claude.com/docs/en/api/go/skills/versions?version=2023-06-01), error)

DELETE/v1/skills/{skill\_id}/versions/{version}

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fgo%2Fskills+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
