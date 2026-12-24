# Plugin Marketplaces

API versionAPI version: 2023-06-01

LanguageLanguage: cURL



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/http/beta/organization/plugin_marketplaces).

##### Endpoints

##### [List Plugin Marketplaces](https://platform.claude.com/docs/en/api/http/beta/organization/plugin_marketplaces/list?version=2023-06-01)

GET/v1/organizations/plugin\_marketplaces

Requires `anthropic-beta: ce-plugins-2026-09-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

List the plugin marketplaces Plugins live in, newest first: the organization's own
and its members' personal ones.

##### [Get Plugin Marketplace](https://platform.claude.com/docs/en/api/http/beta/organization/plugin_marketplaces/retrieve?version=2023-06-01)

GET/v1/organizations/plugin\_marketplaces/{marketplace\_id}

Requires `anthropic-beta: ce-plugins-2026-09-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

Retrieve a plugin marketplace by ID.

##### [Update Plugin Marketplace](https://platform.claude.com/docs/en/api/http/beta/organization/plugin_marketplaces/update?version=2023-06-01)

POST/v1/organizations/plugin\_marketplaces/{marketplace\_id}

Requires `anthropic-beta: ce-plugins-2026-09-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

Set the default installation setting of one of the organization's own plugin
marketplaces. Every Plugin in it without a setting of its own gets this default as
its organization-wide setting, including Plugins added later.

##### [Validate Plugin Marketplace Repository](https://platform.claude.com/docs/en/api/http/beta/organization/plugin_marketplaces/validate_repository?version=2023-06-01)

POST/v1/organizations/plugin\_marketplaces/validate\_repository

Requires `anthropic-beta: ce-plugins-2026-09-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

Check whether a plugin marketplace held in a public GitHub repository would
synchronize into claude.ai, without connecting or storing it.

##### [Validate Plugin Marketplace Archive](https://platform.claude.com/docs/en/api/http/beta/organization/plugin_marketplaces/validate_archive?version=2023-06-01)

POST/v1/organizations/plugin\_marketplaces/validate\_archive

Requires `anthropic-beta: ce-plugins-2026-09-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

Check whether a plugin marketplace, uploaded as a `.zip` of the marketplace
directory, would synchronize into claude.ai, without connecting or storing it.

##### Models



BetaPluginMarketplace object{ type: "plugin\_marketplace", id, created\_at, 7 more }



type: "plugin\_marketplace"

Always `plugin_marketplace`.

defaultplugin\_marketplace

id: string

The plugin marketplace's ID, prefixed `marketplace_`.



created\_at: string

RFC 3339.

formatdate-time



default\_installation\_preference: "auto\_install" or "available" or "not\_available" or "required" or null

Organization plugin marketplace: the organization-wide setting every Plugin in it with no setting of its own gets. Null for a member's personal plugin marketplace. One of `required`, `auto_install`, `available`, `not_available`; a value this API does not yet name is returned as stored.

One of the following:

"auto\_install"

"available"

"not\_available"

"required"



last\_sync\_ended\_at: string or null

RFC 3339. When the most recent synchronization attempt to finish did so, whatever its outcome; for a repository plugin marketplace no synchronization has run on yet, when it was created. Null for a plugin marketplace that is not synchronized from a repository.

formatdate-time

last\_sync\_read\_sha: string or null

The commit the last synchronization attempt that reached the repository read, whether or not its content was then accepted (see `sync_status`); an attempt that ends `failed_auth` or `failed_transient` leaves it unchanged. Null until an attempt has first read the repository, and for a plugin marketplace that is not synchronized from a repository.

name: string

Fixed for the plugin marketplace's lifetime.



owner: [BetaPluginOwnerOrganization](https://platform.claude.com/docs/en/api/http/beta/organization/plugins?version=2023-06-01) or [BetaPluginOwnerUser](https://platform.claude.com/docs/en/api/http/beta/organization/plugins?version=2023-06-01)

The organization, or the member whose personal plugin marketplace it is.

One of the following:



BetaPluginOwnerOrganization object{ type: "organization" }



type: "organization"

The Plugin lives in a plugin marketplace the organization owns.

defaultorganization



BetaPluginOwnerUser object{ type: "user", user\_id }



type: "user"

The Plugin lives in one member's personal plugin marketplace.

defaultuser

user\_id: string

The member's User ID.



source: "directory" or "github" or "gitlab" or 2 more

Where the plugin marketplace's Plugins come from: `manual` when they are uploaded; `github`, `gitlab` or `public_git` when they are synchronized from the Git repository the owner connected, into which nothing can be uploaded; `directory` is Anthropic's own catalog, which this API does not list. A value this API does not yet name is returned as stored.

One of the following:

"directory"

"github"

"gitlab"

"manual"

"public\_git"



sync\_status: "failed\_auth" or "failed\_content" or "failed\_limits" or 3 more or null

Outcome of the plugin marketplace's most recent synchronization: one of `success`, `in_progress`, `failed_content`, `failed_transient`, `failed_auth`, `failed_limits`; a value this API does not yet name is returned as stored. Null until a synchronization is first attempted — so always for a `manual` plugin marketplace.

One of the following:

"failed\_auth"

"failed\_content"

"failed\_limits"

"failed\_transient"

"in\_progress"

"success"



BetaPluginMarketplaceValidationPluginError object{ error, error\_code, name }

error: string

Why the plugin would be skipped by a synchronization.

error\_code: string

A stable identifier for the reason — the value to branch on.

name: string

The plugin's name, as its entry in marketplace.json declares it.



BetaPluginMarketplaceValidationPluginWarning object{ error\_code, message }

error\_code: string

A stable identifier for the kind of warning.

message: string

What would be left out, and why.



BetaPluginMarketplaceValidationPluginWarnings object{ name, warnings }

name: string

The plugin's name, as its entry in marketplace.json declares it.



warnings: array of [BetaPluginMarketplaceValidationPluginWarning](https://platform.claude.com/docs/en/api/http/beta/organization/plugin_marketplaces?version=2023-06-01) { error\_code, message }

The parts of the plugin a synchronization would leave out.

error\_code: string

A stable identifier for the kind of warning.

message: string

What would be left out, and why.



BetaPluginMarketplaceValidationReport object{ type: "plugin\_marketplace\_validation\_report", commit\_sha, manifest\_error, 6 more }

The outcome of validating plugin marketplace content: a report, not a
stored object, so nothing in it can be retrieved afterwards.



type: "plugin\_marketplace\_validation\_report"

Always `plugin_marketplace_validation_report`.

defaultplugin\_marketplace\_validation\_report

commit\_sha: string or null

The full SHA of the commit that was validated: for a repository, the commit that was read; for an uploaded archive, the commit recorded in the archive's comment (as a Git host's download writes it; not verified), else null.

manifest\_error: string or null

Set when nothing could be validated: the repository or archive could not be read, or marketplace.json is missing, malformed or over a limit. Null otherwise.

manifest\_error\_code: string or null

A stable identifier for `manifest_error`; null when that is.



plugin\_errors: array of [BetaPluginMarketplaceValidationPluginError](https://platform.claude.com/docs/en/api/http/beta/organization/plugin_marketplaces?version=2023-06-01) { error, error\_code, name }

One entry per plugin a synchronization would skip entirely, keyed by the plugin's name in marketplace.json.

error: string

Why the plugin would be skipped by a synchronization.

error\_code: string

A stable identifier for the reason — the value to branch on.

name: string

The plugin's name, as its entry in marketplace.json declares it.



plugin\_warnings: array of [BetaPluginMarketplaceValidationPluginWarnings](https://platform.claude.com/docs/en/api/http/beta/organization/plugin_marketplaces?version=2023-06-01) { name, warnings }

One entry per plugin that would synchronize with some of its contents left out, keyed by the plugin's name in marketplace.json.

name: string

The plugin's name, as its entry in marketplace.json declares it.



warnings: array of [BetaPluginMarketplaceValidationPluginWarning](https://platform.claude.com/docs/en/api/http/beta/organization/plugin_marketplaces?version=2023-06-01) { error\_code, message }

The parts of the plugin a synchronization would leave out.

error\_code: string

A stable identifier for the kind of warning.

message: string

What would be left out, and why.

ref: string or null

For a repository, the branch that was read by name: the one requested, or else the branch a synchronization of this repository is set to read. Null when no branch is named or set and the repository's default branch was read, for a request by commit SHA, and for an uploaded archive.

total\_plugin\_count: number

How many plugins marketplace.json declares; 0 when it could not be read.

valid: boolean

True when marketplace.json is well-formed and no plugin would be skipped; warnings never make it false.

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fhttp%2Fbeta%2Forganization%2Fplugin_marketplaces+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
