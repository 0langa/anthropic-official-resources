---
title: Classify Claude Enterprise usage and cost with project tags
url: https://platform.claude.com/docs/en/manage-claude/project-tags
description: Track spend by cost center or any other category. Tag claude.ai projects through the Admin API, and reports group your Claude Enterprise usage and cost by project tag.
featureMetadata:
  status: beta
  betaHeader: ce-project-tags-2026-10-09
---

Suppose your finance team asks which cost center each project’s spend belongs to. A project tag is a label that your organization puts on a claude.ai project, such as `cost_code` set to `CC-4410`. Project tags let you classify Claude Enterprise usage and cost by the codes that your organization already uses. The Admin API lets your own systems set them.

## When to use project tags

Use project tags when you:

* Need to charge Claude spend back to a cost center, a client-matter number, or another code
* Want one total for a group of projects
* Keep your codes in another system and want claude.ai to match it
* Have too many projects to tag by hand in claude.ai

Use something else when you:

* Want to set a spend limit on each member: [Spend Limits API](https://platform.claude.com/docs/en/manage-claude/spend-limits-api?sdk_languages=curl)
* Want to change Claude’s settings in Slack, which aren’t related to project tags: [Claude Tag API](https://platform.claude.com/docs/en/manage-claude/claude-tag-api?sdk_languages=curl)

Project tags are for Claude Enterprise organizations. In a Claude Console organization, break down cost by workspace with the [Usage and Cost Analytics API](https://platform.claude.com/docs/en/manage-claude/usage-cost-analytics-api?sdk_languages=curl).

## How project tags work

A project tag has two parts:

* **Tag key:** The category that you report on, such as `cost_code`. In claude.ai, a tag key is called a tag.
* **Value:** The code itself, such as `CC-4410`. A tag key takes either any valid value or only the values on a list that it keeps.

A project can have several project tags, with one value for each tag key.

<Frame>
  ![An owner creates tag keys, your system sets each project's values, and a report adds up usage and cost by value](https://platform.claude.com/docs/images/project-tags-how-they-work.svg)

  The diagram runs from left to right in three columns. In the first column, an organization owner creates the tag keys cost\_code and team in claude.ai. An arrow leads down to your system, which sets each project's values through the Admin API. Arrows lead from your system to three projects in the second column. Market analysis has cost\_code CC-4410 and team research. Contract review has cost\_code CC-4410 and team legal. Hiring plans has cost\_code CC-2075 and team people. The third column is a report grouped by cost\_code. Arrows from Market analysis and Contract review lead to one total, CC-4410. An arrow from Hiring plans leads to a second total, CC-2075.
</Frame>

Usage in a project counts toward the value that the project had when the usage occurred. For the tasks that the Admin API can’t do, see [What stays in claude.ai](https://platform.claude.com/docs/en/manage-claude/project-tags/rules-and-limits?sdk_languages=curl#what-stays-in-claude-ai).

## Before you begin

You need the following:

* **Access to project tags:** See [Project tags availability](https://platform.claude.com/docs/en/manage-claude/project-tags?sdk_languages=curl#availability).

* **A tag key:** An organization owner creates it on the [tags page](https://claude.ai/admin-settings/tags) under **Organization settings** in claude.ai.

* **An Enterprise Admin API key:** Your primary owner creates it in claude.ai in the organization that holds the projects. See [Create a key for a Claude Enterprise organization](https://platform.claude.com/docs/en/manage-claude/admin-api-keys?sdk_languages=curl#create-a-key-for-a-claude-enterprise-organization). You can’t add a scope to an Admin API key later, so ask for every scope that you need:

  * `read:project_tags` for `GET` requests and `write:project_tags` for `POST` requests
  * `read:analytics` if you plan to get project IDs from the Analytics API (see [Sources of project IDs](https://platform.claude.com/docs/en/manage-claude/project-tags/project-ids?sdk_languages=curl#sources-of-project-ids))

* **The `ce-project-tags-2026-10-09` beta:** Send it in the [beta header](https://platform.claude.com/docs/en/api/beta-headers?sdk_languages=curl) of every request to these endpoints. The SDK and the `ant` CLI send it for you.

* **The latest SDK or `ant` CLI, if you use one:** See [Client SDKs](https://platform.claude.com/docs/en/cli-sdks-libraries/overview?sdk_languages=curl#client-sdks) or [CLI installation](https://platform.claude.com/docs/en/cli-sdks-libraries/cli/quickstart?sdk_languages=curl#installation).

The samples read the Admin API key from the `ANTHROPIC_API_KEY` environment variable.

## Tag a project

Look up the tag key, add your value if the tag key needs it, find the project’s ID, and then set the tag. Reports then count the project’s usage under that value.

### List your tag keys

This request lists your organization’s active tag keys, newest first:

<CodeGroup>
  ```bash cURL
  curl "https://api.anthropic.com/v1/organizations/apps/project_tag_keys" \
    -H "x-api-key: $ANTHROPIC_API_KEY" \
    -H "anthropic-version: 2026-10-21" \
    -H "anthropic-beta: ce-project-tags-2026-10-09"
  ```
</CodeGroup>

The response has one object for each tag key:

```json
{
  "data": [
    {
      "type": "project_tag_key",
      "id": "tkey_011CBw5RtN2mKq8sHbYx3LdZ",
      "key": "team",
      "allow_any_value": true,
      "created_at": "2026-11-12T16:40:09Z",
      "archived_at": null
    },
    {
      "type": "project_tag_key",
      "id": "tkey_011CApj74oBi3YEPAowfXi4W",
      "key": "cost_code",
      "allow_any_value": false,
      "created_at": "2026-11-06T18:02:00Z",
      "archived_at": null
    }
  ],
  "next_page": null
}
```

You use three of these fields in the other tasks:

* **`key`:** The name that you send when you set or remove a project’s tags.
* **`id`:** The ID that you send when you add a value to the tag key’s list.
* **`allow_any_value`:** The values that a project can take. `false` allows only those on the tag key’s list (**Predefined values only** in claude.ai). `true` allows any valid value except [archived values](https://platform.claude.com/docs/en/manage-claude/project-tags/rules-and-limits?sdk_languages=curl#if-a-tag-key-or-a-value-is-archived) (**Any value** in claude.ai).

A response holds up to 20 tag keys unless you ask for more. See [List Project Tag Keys](https://platform.claude.com/docs/en/api/beta/organization/apps/project_tag_keys/list?sdk_languages=curl).

### Add a value to a tag key’s list

<Warning>
  Everyone in your organization can see tag key names and values, so keep sensitive information out of them.
</Warning>

Add a value when a tag key takes only the values on its list and yours isn’t there yet. Send it with the tag key’s ID:

<CodeGroup>
  ```bash cURL
  curl -X POST "https://api.anthropic.com/v1/organizations/apps/project_tag_keys/tkey_011CApj74oBi3YEPAowfXi4W/values" \
    -H "content-type: application/json" \
    -H "x-api-key: $ANTHROPIC_API_KEY" \
    -H "anthropic-version: 2026-10-21" \
    -H "anthropic-beta: ce-project-tags-2026-10-09" \
    -d '{"value": "CC-4410"}'
  ```
</CodeGroup>

The response is the value as it stands on the list:

```json
{
  "type": "project_tag_value",
  "project_tag_key_id": "tkey_011CApj74oBi3YEPAowfXi4W",
  "value": "CC-4410",
  "created_at": "2026-12-01T17:15:42Z",
  "archived_at": null
}
```

The request is safe to repeat. A value that’s already on the list comes back unchanged. If `archived_at` holds a timestamp, [the value is archived](https://platform.claude.com/docs/en/manage-claude/project-tags/rules-and-limits?sdk_languages=curl#if-a-tag-key-or-a-value-is-archived).

Each request adds one value. To add many values at once, an owner can import a CSV file from the [tags page](https://claude.ai/admin-settings/tags) in claude.ai.

### Find a project’s ID

The project tag endpoints don’t list projects. Where you find an ID depends on which of two kinds of project you have:

* **A project in the [new projects experience](https://code.claude.com/docs/en/claude-projects):** The project is one ongoing conversation in which Claude coordinates related work. Its ID starts with `chan_`. Anyone who can open the project can copy the ID from its claude.ai URL after `/project/` and before any question mark. Send it where the samples show a `claude_proj_` ID.
* **A classic project:** The project bundles chats. Its ID starts with `claude_proj_` and isn’t the ID in the project’s claude.ai URL. Get it from a CSV export in claude.ai, the Analytics API, or the Compliance API.

For what each source needs and lists, and for many IDs at once, see [Sources of project IDs](https://platform.claude.com/docs/en/manage-claude/project-tags/project-ids?sdk_languages=curl#sources-of-project-ids).

### Set a project’s tags

A project tag counts in reports only from the time that you set it. Tag a project before work starts in it.

Send the tag key name and the value of each tag that you want to set or change:

<CodeGroup>
  ```bash cURL
  curl -X POST "https://api.anthropic.com/v1/organizations/apps/projects/claude_proj_01KGp4eZNug9ri4kE35RSppq/tags" \
    -H "content-type: application/json" \
    -H "x-api-key: $ANTHROPIC_API_KEY" \
    -H "anthropic-version: 2026-10-21" \
    -H "anthropic-beta: ce-project-tags-2026-10-09" \
    -d '{"tags": {"cost_code": "CC-4410", "team": "research"}}'
  ```
</CodeGroup>

The response has all of the project’s tags after the change:

```json
{
  "type": "project_tags",
  "claude_project_id": "claude_proj_01KGp4eZNug9ri4kE35RSppq",
  "tags": {
    "cost_code": "CC-4410",
    "team": "research"
  }
}
```

The request changes only the tags that it names. If the API refuses any one of the tags, it changes nothing.

## Read a project’s tags

To check a change or to see what a project has before you change it, read its tags:

<CodeGroup>
  ```bash cURL
  curl "https://api.anthropic.com/v1/organizations/apps/projects/claude_proj_01KGp4eZNug9ri4kE35RSppq/tags" \
    -H "x-api-key: $ANTHROPIC_API_KEY" \
    -H "anthropic-version: 2026-10-21" \
    -H "anthropic-beta: ce-project-tags-2026-10-09"
  ```
</CodeGroup>

The response has the same form as when you set tags. For a project with no tags, `tags` is `{}`.

## Remove a tag from a project

<Warning>
  Usage that occurs while a project has no value for a tag key stays untagged in reports, even after you set the tag again.
</Warning>

If the tag key or the value is archived, [you can’t set the tag again](https://platform.claude.com/docs/en/manage-claude/project-tags/rules-and-limits?sdk_languages=curl#if-a-tag-key-or-a-value-is-archived).

To remove a tag, set its tag key to `null`:

<CodeGroup>
  ```bash cURL
  curl -X POST "https://api.anthropic.com/v1/organizations/apps/projects/claude_proj_01KGp4eZNug9ri4kE35RSppq/tags" \
    -H "content-type: application/json" \
    -H "x-api-key: $ANTHROPIC_API_KEY" \
    -H "anthropic-version: 2026-10-21" \
    -H "anthropic-beta: ce-project-tags-2026-10-09" \
    -d '{"tags": {"team": null}}'
  ```
</CodeGroup>

The response holds the tags that are left.

## See usage and cost by project tag

To see the totals, open the [spend by project or tag](https://claude.ai/admin-settings/usage/projects) page under **Organization settings** in claude.ai, and group by your tag key. To get them from your own systems, see the sample API request in [Track spend by cost code with project tags](https://support.claude.com/en/articles/18251257-track-spend-by-cost-code-with-project-tags) in the Claude Help Center.

## Considerations

Before you build on project tags, plan for the following:

* **An Admin API key reaches further than a person:** It reads and sets project tags on private projects too. See [What an Admin API key can change](https://platform.claude.com/docs/en/manage-claude/project-tags/rules-and-limits?sdk_languages=curl#what-an-admin-api-key-can-change).
* **Changes take time to appear:** A change can take some hours to reach reports. See [When reports show a project tag](https://platform.claude.com/docs/en/manage-claude/project-tags/rules-and-limits?sdk_languages=curl#when-reports-show-a-tag).
* **Some usage has no project:** A project’s tags count only for usage inside that project, and only in [some Claude products](https://support.claude.com/en/articles/18251257-track-spend-by-cost-code-with-project-tags).
* **An upgrade moves new work:** After a classic project is upgraded to the new projects experience, new work runs in the upgraded project, which has its own ID. See [Upgraded projects](https://platform.claude.com/docs/en/manage-claude/project-tags/project-ids?sdk_languages=curl#upgraded-projects).

## Availability

The Admin API for project tags is in beta for eligible Claude Enterprise organizations. Eligible organizations have access with nothing to turn on. To find out whether your organization is eligible, see [Track spend by cost code with project tags](https://support.claude.com/en/articles/18251257-track-spend-by-cost-code-with-project-tags) in the Claude Help Center.

### Which projects can have tags

The project tag endpoints work with [both kinds of project](https://platform.claude.com/docs/en/manage-claude/project-tags?sdk_languages=curl#find-a-projects-id): classic projects and projects in the new projects experience. You can read and set an archived project’s tags like any other project’s.

Requests for these projects, among others, return a `404` error:

* [Projects protected with trusted devices](https://platform.claude.com/docs/en/manage-claude/project-tags/project-ids?sdk_languages=curl#projects-protected-with-trusted-devices)
* Deleted projects and other organizations’ projects
* Projects that claude.ai creates for a feature of its own

For what to do about the error, see [A request for one project or tag key returns a `404` error](https://platform.claude.com/docs/en/manage-claude/project-tags/troubleshooting?sdk_languages=curl#one-request-returns-404).

## More on project tags

<CardGroup cols={2}>
  <Card title="Project IDs for project tags" icon="key" href="https://platform.claude.com/docs/en/manage-claude/project-tags/project-ids?sdk_languages=curl">
    Get project IDs in bulk, and handle protected and upgraded projects
  </Card>

  <Card title="Project tags troubleshooting" icon="wrench" href="https://platform.claude.com/docs/en/manage-claude/project-tags/troubleshooting?sdk_languages=curl">
    Match an error or an unexpected report to its fix
  </Card>

  <Card title="Project tag rules and limits" icon="list" href="https://platform.claude.com/docs/en/manage-claude/project-tags/rules-and-limits?sdk_languages=curl">
    Look up limits, value rules, archiving, and report timing
  </Card>

  <Card title="Enterprise Admin API key scopes" icon="lock" href="https://platform.claude.com/docs/en/manage-claude/enterprise-admin-api-key-scopes?sdk_languages=curl">
    See what each scope allows and who can select it
  </Card>
</CardGroup>
