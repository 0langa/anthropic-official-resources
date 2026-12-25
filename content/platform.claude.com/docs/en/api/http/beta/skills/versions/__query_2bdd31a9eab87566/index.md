# Versions

API versionAPI version: 2023-06-01

LanguageLanguage: cURL

StabilityStability: Beta



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/http/beta/skills/versions).

##### Endpoints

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

##### Models



BetaDeletedSkillVersion object{ type: "skill\_version\_deleted", id }



type: "skill\_version\_deleted"

Deleted object type.

For Skill Versions, this is always `"skill_version_deleted"`.

defaultskill\_version\_deleted

id: string

Unique identifier for this Skill Version. The id addresses the version in
paths and pins it in references.



BetaSkillVersion object{ type: "skill\_version", id, created\_at, 3 more }



type: "skill\_version"

Object type.

For Skill Versions, this is always `"skill_version"`.

defaultskill\_version

id: string

Unique identifier for this Skill Version. The id addresses the version in
paths and pins it in references.



created\_at: string

ISO 8601 timestamp of when the skill was created.

formatdate-time



description: string

Description of the skill version.

This is extracted from the SKILL.md file in the skill upload.

name: string

The Skill's immutable kebab-case slug, set at creation from the first
upload's SKILL.md frontmatter `name` (or its enclosing directory). Every
later upload must resolve to the same value. Also the top-level directory
of the Skill's mounted files and the base name of a downloaded archive.



skill\_id: string

Unique identifier for the skill.

The format and length of IDs may change over time.

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fhttp%2Fbeta%2Fskills%2Fversions+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
