# Plugin Marketplaces

API versionAPI version: 2023-06-01

LanguageLanguage: Go



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/go/beta/organization/plugin_marketplaces).

##### Endpoints

##### [List Plugin Marketplaces](https://platform.claude.com/docs/en/api/go/beta/organization/plugin_marketplaces/list?version=2023-06-01)

client.Beta.Organization.PluginMarketplaces.List(ctx, params) (\*PageCursor[[BetaPluginMarketplace](https://platform.claude.com/docs/en/api/go/beta/organization/plugin_marketplaces?version=2023-06-01)], error)

GET/v1/organizations/plugin\_marketplaces

Requires `anthropic-beta: ce-plugins-2026-09-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

List the plugin marketplaces Plugins live in, newest first: the organization's own
and its members' personal ones.

##### [Get Plugin Marketplace](https://platform.claude.com/docs/en/api/go/beta/organization/plugin_marketplaces/retrieve?version=2023-06-01)

client.Beta.Organization.PluginMarketplaces.Get(ctx, marketplaceID, params) (\*[BetaPluginMarketplace](https://platform.claude.com/docs/en/api/go/beta/organization/plugin_marketplaces?version=2023-06-01), error)

GET/v1/organizations/plugin\_marketplaces/{marketplace\_id}

Requires `anthropic-beta: ce-plugins-2026-09-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

Retrieve a plugin marketplace by ID.

##### [Update Plugin Marketplace](https://platform.claude.com/docs/en/api/go/beta/organization/plugin_marketplaces/update?version=2023-06-01)

client.Beta.Organization.PluginMarketplaces.Update(ctx, marketplaceID, params) (\*[BetaPluginMarketplace](https://platform.claude.com/docs/en/api/go/beta/organization/plugin_marketplaces?version=2023-06-01), error)

POST/v1/organizations/plugin\_marketplaces/{marketplace\_id}

Requires `anthropic-beta: ce-plugins-2026-09-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

Set the default installation setting of one of the organization's own plugin
marketplaces. Every Plugin in it without a setting of its own gets this default as
its organization-wide setting, including Plugins added later.

##### [Validate Plugin Marketplace Repository](https://platform.claude.com/docs/en/api/go/beta/organization/plugin_marketplaces/validate_repository?version=2023-06-01)

client.Beta.Organization.PluginMarketplaces.ValidateRepository(ctx, params) (\*[BetaPluginMarketplaceValidationReport](https://platform.claude.com/docs/en/api/go/beta/organization/plugin_marketplaces?version=2023-06-01), error)

POST/v1/organizations/plugin\_marketplaces/validate\_repository

Requires `anthropic-beta: ce-plugins-2026-09-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

Check whether a plugin marketplace held in a public GitHub repository would
synchronize into claude.ai, without connecting or storing it.

##### [Validate Plugin Marketplace Archive](https://platform.claude.com/docs/en/api/go/beta/organization/plugin_marketplaces/validate_archive?version=2023-06-01)

client.Beta.Organization.PluginMarketplaces.ValidateArchive(ctx, params) (\*[BetaPluginMarketplaceValidationReport](https://platform.claude.com/docs/en/api/go/beta/organization/plugin_marketplaces?version=2023-06-01), error)

POST/v1/organizations/plugin\_marketplaces/validate\_archive

Requires `anthropic-beta: ce-plugins-2026-09-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

Check whether a plugin marketplace, uploaded as a `.zip` of the marketplace
directory, would synchronize into claude.ai, without connecting or storing it.

##### Models



type BetaPluginMarketplace struct { Type: "plugin\_marketplace"; ID; CreatedAt; /\* 7 more \*/ }



Type PluginMarketplace

Always `plugin_marketplace`.

defaultplugin\_marketplace

ID string

The plugin marketplace's ID, prefixed `marketplace_`.



CreatedAt Time

RFC 3339.

formatdate-time



DefaultInstallationPreference BetaPluginMarketplaceDefaultInstallationPreference

Organization plugin marketplace: the organization-wide setting every Plugin in it with no setting of its own gets. Null for a member's personal plugin marketplace. One of `required`, `auto_install`, `available`, `not_available`; a value this API does not yet name is returned as stored.

One of the following:

const BetaPluginMarketplaceDefaultInstallationPreferenceAutoInstall BetaPluginMarketplaceDefaultInstallationPreference = "auto\_install"

const BetaPluginMarketplaceDefaultInstallationPreferenceAvailable BetaPluginMarketplaceDefaultInstallationPreference = "available"

const BetaPluginMarketplaceDefaultInstallationPreferenceNotAvailable BetaPluginMarketplaceDefaultInstallationPreference = "not\_available"

const BetaPluginMarketplaceDefaultInstallationPreferenceRequired BetaPluginMarketplaceDefaultInstallationPreference = "required"



LastSyncEndedAt Time

RFC 3339. When the most recent synchronization attempt to finish did so, whatever its outcome; for a repository plugin marketplace no synchronization has run on yet, when it was created. Null for a plugin marketplace that is not synchronized from a repository.

formatdate-time

LastSyncReadSha string

The commit the last synchronization attempt that reached the repository read, whether or not its content was then accepted (see `sync_status`); an attempt that ends `failed_auth` or `failed_transient` leaves it unchanged. Null until an attempt has first read the repository, and for a plugin marketplace that is not synchronized from a repository.

Name string

Fixed for the plugin marketplace's lifetime.



Owner BetaPluginMarketplaceOwnerUnion

The organization, or the member whose personal plugin marketplace it is.

One of the following:



type BetaPluginOwnerOrganization struct { Type: "organization" }



Type Organization

The Plugin lives in a plugin marketplace the organization owns.

defaultorganization



type BetaPluginOwnerUser struct { Type: "user"; UserID }



Type User

The Plugin lives in one member's personal plugin marketplace.

defaultuser

UserID string

The member's User ID.



Source BetaPluginMarketplaceSource

Where the plugin marketplace's Plugins come from: `manual` when they are uploaded; `github`, `gitlab` or `public_git` when they are synchronized from the Git repository the owner connected, into which nothing can be uploaded; `directory` is Anthropic's own catalog, which this API does not list. A value this API does not yet name is returned as stored.

One of the following:

const BetaPluginMarketplaceSourceDirectory BetaPluginMarketplaceSource = "directory"

const BetaPluginMarketplaceSourceGitHub BetaPluginMarketplaceSource = "github"

const BetaPluginMarketplaceSourceGitlab BetaPluginMarketplaceSource = "gitlab"

const BetaPluginMarketplaceSourceManual BetaPluginMarketplaceSource = "manual"

const BetaPluginMarketplaceSourcePublicGit BetaPluginMarketplaceSource = "public\_git"



SyncStatus BetaPluginMarketplaceSyncStatus

Outcome of the plugin marketplace's most recent synchronization: one of `success`, `in_progress`, `failed_content`, `failed_transient`, `failed_auth`, `failed_limits`; a value this API does not yet name is returned as stored. Null until a synchronization is first attempted — so always for a `manual` plugin marketplace.

One of the following:

const BetaPluginMarketplaceSyncStatusFailedAuth BetaPluginMarketplaceSyncStatus = "failed\_auth"

const BetaPluginMarketplaceSyncStatusFailedContent BetaPluginMarketplaceSyncStatus = "failed\_content"

const BetaPluginMarketplaceSyncStatusFailedLimits BetaPluginMarketplaceSyncStatus = "failed\_limits"

const BetaPluginMarketplaceSyncStatusFailedTransient BetaPluginMarketplaceSyncStatus = "failed\_transient"

const BetaPluginMarketplaceSyncStatusInProgress BetaPluginMarketplaceSyncStatus = "in\_progress"

const BetaPluginMarketplaceSyncStatusSuccess BetaPluginMarketplaceSyncStatus = "success"



type BetaPluginMarketplaceValidationPluginError struct { Error; ErrorCode; Name }

Error string

Why the plugin would be skipped by a synchronization.

ErrorCode string

A stable identifier for the reason — the value to branch on.

Name string

The plugin's name, as its entry in marketplace.json declares it.



type BetaPluginMarketplaceValidationPluginWarning struct { ErrorCode; Message }

ErrorCode string

A stable identifier for the kind of warning.

Message string

What would be left out, and why.



type BetaPluginMarketplaceValidationPluginWarnings struct { Name; Warnings }

Name string

The plugin's name, as its entry in marketplace.json declares it.



Warnings [][BetaPluginMarketplaceValidationPluginWarning](https://platform.claude.com/docs/en/api/go/beta/organization/plugin_marketplaces?version=2023-06-01)

The parts of the plugin a synchronization would leave out.

ErrorCode string

A stable identifier for the kind of warning.

Message string

What would be left out, and why.



type BetaPluginMarketplaceValidationReport struct { Type: "plugin\_marketplace\_validation\_report"; CommitSha; ManifestError; /\* 6 more \*/ }

The outcome of validating plugin marketplace content: a report, not a
stored object, so nothing in it can be retrieved afterwards.



Type PluginMarketplaceValidationReport

Always `plugin_marketplace_validation_report`.

defaultplugin\_marketplace\_validation\_report

CommitSha string

The full SHA of the commit that was validated: for a repository, the commit that was read; for an uploaded archive, the commit recorded in the archive's comment (as a Git host's download writes it; not verified), else null.

ManifestError string

Set when nothing could be validated: the repository or archive could not be read, or marketplace.json is missing, malformed or over a limit. Null otherwise.

ManifestErrorCode string

A stable identifier for `manifest_error`; null when that is.



PluginErrors [][BetaPluginMarketplaceValidationPluginError](https://platform.claude.com/docs/en/api/go/beta/organization/plugin_marketplaces?version=2023-06-01)

One entry per plugin a synchronization would skip entirely, keyed by the plugin's name in marketplace.json.

Error string

Why the plugin would be skipped by a synchronization.

ErrorCode string

A stable identifier for the reason — the value to branch on.

Name string

The plugin's name, as its entry in marketplace.json declares it.



PluginWarnings [][BetaPluginMarketplaceValidationPluginWarnings](https://platform.claude.com/docs/en/api/go/beta/organization/plugin_marketplaces?version=2023-06-01)

One entry per plugin that would synchronize with some of its contents left out, keyed by the plugin's name in marketplace.json.

Name string

The plugin's name, as its entry in marketplace.json declares it.



Warnings [][BetaPluginMarketplaceValidationPluginWarning](https://platform.claude.com/docs/en/api/go/beta/organization/plugin_marketplaces?version=2023-06-01)

The parts of the plugin a synchronization would leave out.

ErrorCode string

A stable identifier for the kind of warning.

Message string

What would be left out, and why.

Ref string

For a repository, the branch that was read by name: the one requested, or else the branch a synchronization of this repository is set to read. Null when no branch is named or set and the repository's default branch was read, for a request by commit SHA, and for an uploaded archive.

TotalPluginCount int64

How many plugins marketplace.json declares; 0 when it could not be read.

Valid bool

True when marketplace.json is well-formed and no plugin would be skipped; warnings never make it false.

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fgo%2Fbeta%2Forganization%2Fplugin_marketplaces+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
