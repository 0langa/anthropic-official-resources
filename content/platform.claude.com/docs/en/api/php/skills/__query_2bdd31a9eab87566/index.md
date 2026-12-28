# Skills

API versionAPI version: 2023-06-01

LanguageLanguage: PHP

StabilityStability: Stable



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/php/skills).

##### Endpoints

##### [Create Skill](https://platform.claude.com/docs/en/api/php/skills/create?version=2023-06-01)

$client->skills->create(list<FileParam | string> files, ?string displayName, ?string workspaceID): [Skill](https://platform.claude.com/docs/en/api/php/skills?version=2023-06-01)

POST/v1/skills

##### [List Skills](https://platform.claude.com/docs/en/api/php/skills/list?version=2023-06-01)

$client->skills->list(?int limit, ?string page, ?string source, ?string workspaceID): PageCursor<[Skill](https://platform.claude.com/docs/en/api/php/skills?version=2023-06-01)>

GET/v1/skills

##### [Get Skill](https://platform.claude.com/docs/en/api/php/skills/retrieve?version=2023-06-01)

$client->skills->retrieve(string skillID, ?string workspaceID): [Skill](https://platform.claude.com/docs/en/api/php/skills?version=2023-06-01)

GET/v1/skills/{skill\_id}

##### [Delete Skill](https://platform.claude.com/docs/en/api/php/skills/delete?version=2023-06-01)

$client->skills->delete(string skillID, ?string workspaceID): [DeletedSkill](https://platform.claude.com/docs/en/api/php/skills?version=2023-06-01)

DELETE/v1/skills/{skill\_id}

##### Models



class [DeletedSkill](https://platform.claude.com/docs/en/api/php/skills?version=2023-06-01) { $type = 'skill\_deleted'; $id; }



"skill\_deleted" type

Deleted object type.

For Skills, this is always `"skill_deleted"`.



string id

Unique identifier for the skill.

The format and length of IDs may change over time.



class [Skill](https://platform.claude.com/docs/en/api/php/skills?version=2023-06-01) { $type = 'skill'; $id; $createdAt; /\* 4 more \*/ }



"skill" type

Object type.

For Skills, this is always `"skill"`.



string id

Unique identifier for the skill.

The format and length of IDs may change over time.

\Datetime createdAt

ISO 8601 timestamp of when the skill was created.

string displayName

Human-readable, single-line label for the Skill. Maximum 255 characters.
Always set: derived from the SKILL.md frontmatter `name` when omitted at
creation. Not unique.

string latestVersionID

ID of the newest Skill Version — what `latest` references resolve to. Always set: a Skill holds at least one version.



[SkillSource](https://platform.claude.com/docs/en/api/php/skills?version=2023-06-01) source

Where the Skill comes from.

Possible values:

- `"custom"`: authored by the platform user; private to their workspace
- `"anthropic"`: published by Anthropic; shared and read-only
- `"anthropic_example"`: Anthropic-published sample Skill
- `"plugin"`: resolved from an installed plugin

\Datetime updatedAt

ISO 8601 timestamp of when the skill was last updated.



class [SkillSource](https://platform.claude.com/docs/en/api/php/skills?version=2023-06-01) { $type; }



Type type

Where the Skill comes from.

Possible values:

- `"custom"`: authored by the platform user; private to their workspace
- `"anthropic"`: published by Anthropic; shared and read-only
- `"anthropic_example"`: Anthropic-published sample Skill
- `"plugin"`: resolved from an installed plugin

#### Skills[Versions](https://platform.claude.com/docs/en/api/php/skills/versions?version=2023-06-01)

##### [Create Skill Version](https://platform.claude.com/docs/en/api/php/skills/versions/create?version=2023-06-01)

$client->skills->versions->create(string skillID, list<FileParam | string> files, ?string workspaceID): [SkillVersion](https://platform.claude.com/docs/en/api/php/skills/versions?version=2023-06-01)

POST/v1/skills/{skill\_id}/versions

##### [List Skill Versions](https://platform.claude.com/docs/en/api/php/skills/versions/list?version=2023-06-01)

$client->skills->versions->list(string skillID, ?int limit, ?string page, ?string workspaceID): PageCursor<[SkillVersion](https://platform.claude.com/docs/en/api/php/skills/versions?version=2023-06-01)>

GET/v1/skills/{skill\_id}/versions

##### [Get Skill Version](https://platform.claude.com/docs/en/api/php/skills/versions/retrieve?version=2023-06-01)

$client->skills->versions->retrieve(string version, string skillID, ?string workspaceID): [SkillVersion](https://platform.claude.com/docs/en/api/php/skills/versions?version=2023-06-01)

GET/v1/skills/{skill\_id}/versions/{version}

##### [Delete Skill Version](https://platform.claude.com/docs/en/api/php/skills/versions/delete?version=2023-06-01)

$client->skills->versions->delete(string version, string skillID, ?string workspaceID): [DeletedSkillVersion](https://platform.claude.com/docs/en/api/php/skills/versions?version=2023-06-01)

DELETE/v1/skills/{skill\_id}/versions/{version}

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fphp%2Fskills+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
