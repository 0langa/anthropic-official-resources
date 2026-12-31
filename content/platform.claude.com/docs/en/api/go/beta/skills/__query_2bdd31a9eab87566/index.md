# Skills

API versionAPI version: 2023-06-01

LanguageLanguage: Go

StabilityStability: Beta



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/go/beta/skills).

##### Endpoints

##### [Create Skill](https://platform.claude.com/docs/en/api/go/beta/skills/create?version=2023-06-01)

client.Beta.Skills.New(ctx, params) (\*[BetaSkill](https://platform.claude.com/docs/en/api/go/beta/skills?version=2023-06-01), error)

POST/v1/skills

##### [List Skills](https://platform.claude.com/docs/en/api/go/beta/skills/list?version=2023-06-01)

client.Beta.Skills.List(ctx, params) (\*PageCursor[[BetaSkill](https://platform.claude.com/docs/en/api/go/beta/skills?version=2023-06-01)], error)

GET/v1/skills

##### [Get Skill](https://platform.claude.com/docs/en/api/go/beta/skills/retrieve?version=2023-06-01)

client.Beta.Skills.Get(ctx, skillID, query) (\*[BetaSkill](https://platform.claude.com/docs/en/api/go/beta/skills?version=2023-06-01), error)

GET/v1/skills/{skill\_id}

##### [Delete Skill](https://platform.claude.com/docs/en/api/go/beta/skills/delete?version=2023-06-01)

client.Beta.Skills.Delete(ctx, skillID, body) (\*[BetaDeletedSkill](https://platform.claude.com/docs/en/api/go/beta/skills?version=2023-06-01), error)

DELETE/v1/skills/{skill\_id}

##### Models



type BetaDeletedSkill struct { Type: "skill\_deleted"; ID }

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

type BetaSkill struct { Type: "skill"; ID; CreatedAt; /\* 4 more \*/ }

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

Source [BetaSkillSource](https://platform.claude.com/docs/en/api/go/beta/skills?version=2023-06-01)

Where the Skill comes from.

Possible values:

- `"custom"`: authored by the platform user; private to their workspace
- `"anthropic"`: published by Anthropic; shared and read-only
- `"anthropic_example"`: Anthropic-published sample Skill
- `"plugin"`: resolved from an installed plugin



Type BetaSkillSourceType

Where the Skill comes from.

Possible values:

- `"custom"`: authored by the platform user; private to their workspace
- `"anthropic"`: published by Anthropic; shared and read-only
- `"anthropic_example"`: Anthropic-published sample Skill
- `"plugin"`: resolved from an installed plugin

One of the following:

const BetaSkillSourceTypeCustom BetaSkillSourceType = "custom"

const BetaSkillSourceTypeAnthropic BetaSkillSourceType = "anthropic"

const BetaSkillSourceTypeAnthropicExample BetaSkillSourceType = "anthropic\_example"

const BetaSkillSourceTypePlugin BetaSkillSourceType = "plugin"



UpdatedAt Time

ISO 8601 timestamp of when the skill was last updated.

formatdate-time



type BetaSkillSource struct { Type }



Type BetaSkillSourceType

Where the Skill comes from.

Possible values:

- `"custom"`: authored by the platform user; private to their workspace
- `"anthropic"`: published by Anthropic; shared and read-only
- `"anthropic_example"`: Anthropic-published sample Skill
- `"plugin"`: resolved from an installed plugin

One of the following:

const BetaSkillSourceTypeCustom BetaSkillSourceType = "custom"

const BetaSkillSourceTypeAnthropic BetaSkillSourceType = "anthropic"

const BetaSkillSourceTypeAnthropicExample BetaSkillSourceType = "anthropic\_example"

const BetaSkillSourceTypePlugin BetaSkillSourceType = "plugin"

#### Skills[Versions](https://platform.claude.com/docs/en/api/go/beta/skills/versions?version=2023-06-01)

##### [Create Skill Version](https://platform.claude.com/docs/en/api/go/beta/skills/versions/create?version=2023-06-01)

client.Beta.Skills.Versions.New(ctx, skillID, params) (\*[BetaSkillVersion](https://platform.claude.com/docs/en/api/go/beta/skills/versions?version=2023-06-01), error)

POST/v1/skills/{skill\_id}/versions

##### [List Skill Versions](https://platform.claude.com/docs/en/api/go/beta/skills/versions/list?version=2023-06-01)

client.Beta.Skills.Versions.List(ctx, skillID, params) (\*PageCursor[[BetaSkillVersion](https://platform.claude.com/docs/en/api/go/beta/skills/versions?version=2023-06-01)], error)

GET/v1/skills/{skill\_id}/versions

##### [Download Skill Version Content](https://platform.claude.com/docs/en/api/go/beta/skills/versions/download?version=2023-06-01)

client.Beta.Skills.Versions.Download(ctx, version, params) (\*Response, error)

GET/v1/skills/{skill\_id}/versions/{version}/content

Download a skill version's content as a zip archive.

##### [Get Skill Version](https://platform.claude.com/docs/en/api/go/beta/skills/versions/retrieve?version=2023-06-01)

client.Beta.Skills.Versions.Get(ctx, version, params) (\*[BetaSkillVersion](https://platform.claude.com/docs/en/api/go/beta/skills/versions?version=2023-06-01), error)

GET/v1/skills/{skill\_id}/versions/{version}

##### [Delete Skill Version](https://platform.claude.com/docs/en/api/go/beta/skills/versions/delete?version=2023-06-01)

client.Beta.Skills.Versions.Delete(ctx, version, params) (\*[BetaDeletedSkillVersion](https://platform.claude.com/docs/en/api/go/beta/skills/versions?version=2023-06-01), error)

DELETE/v1/skills/{skill\_id}/versions/{version}

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fgo%2Fbeta%2Fskills+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
