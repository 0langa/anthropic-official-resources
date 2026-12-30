# Environments

API versionAPI version: 2023-06-01

LanguageLanguage: Go



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/go/beta/environments).

##### Endpoints

##### [Create Environment](https://platform.claude.com/docs/en/api/go/beta/environments/create?version=2023-06-01)

client.Beta.Environments.New(ctx, params) (\*[BetaEnvironment](https://platform.claude.com/docs/en/api/go/beta/environments?version=2023-06-01), error)

POST/v1/environments

Create a new environment with the specified configuration.

##### [List Environments](https://platform.claude.com/docs/en/api/go/beta/environments/list?version=2023-06-01)

client.Beta.Environments.List(ctx, params) (\*PageCursor[[BetaEnvironment](https://platform.claude.com/docs/en/api/go/beta/environments?version=2023-06-01)], error)

GET/v1/environments

List environments with pagination support.

##### [Get Environment](https://platform.claude.com/docs/en/api/go/beta/environments/retrieve?version=2023-06-01)

client.Beta.Environments.Get(ctx, environmentID, query) (\*[BetaEnvironment](https://platform.claude.com/docs/en/api/go/beta/environments?version=2023-06-01), error)

GET/v1/environments/{environment\_id}

Retrieve a specific environment by ID.

##### [Update Environment](https://platform.claude.com/docs/en/api/go/beta/environments/update?version=2023-06-01)

client.Beta.Environments.Update(ctx, environmentID, params) (\*[BetaEnvironment](https://platform.claude.com/docs/en/api/go/beta/environments?version=2023-06-01), error)

POST/v1/environments/{environment\_id}

Update an existing environment's configuration.

##### [Delete Environment](https://platform.claude.com/docs/en/api/go/beta/environments/delete?version=2023-06-01)

client.Beta.Environments.Delete(ctx, environmentID, body) (\*[BetaEnvironmentDeleteResponse](https://platform.claude.com/docs/en/api/go/beta/environments?version=2023-06-01), error)

DELETE/v1/environments/{environment\_id}

Delete an environment by ID. Returns a confirmation of the deletion.

##### [Archive Environment](https://platform.claude.com/docs/en/api/go/beta/environments/archive?version=2023-06-01)

client.Beta.Environments.Archive(ctx, environmentID, body) (\*[BetaEnvironment](https://platform.claude.com/docs/en/api/go/beta/environments?version=2023-06-01), error)

POST/v1/environments/{environment\_id}/archive

Archive an environment by ID. Archived environments cannot be used to create new sessions.

##### Models



type BetaCloudConfig struct { Type: "cloud"; Networking; Packages }

`cloud` environment configuration.

Type Cloud

Environment type



Networking BetaCloudConfigNetworkingUnion

Network configuration policy.

One of the following:



type BetaUnrestrictedNetwork struct { Type: "unrestricted" }

Unrestricted network access.

Type Unrestricted

Network policy type



type BetaLimitedNetwork struct { Type: "limited"; AllowMCPServers; AllowPackageManagers; AllowedHosts }⁠

Limited network access.

Type Limited

Network policy type

AllowMCPServers bool

Permits outbound access to MCP server endpoints configured on the agent, beyond those listed in the `allowed_hosts` array.

AllowPackageManagers bool

Permits outbound access to public package registries (PyPI, npm, etc.) beyond those listed in the `allowed_hosts` array.

AllowedHosts []string

Specifies domains the container can reach.



Packages [BetaPackages](https://platform.claude.com/docs/en/api/go/beta/environments?version=2023-06-01)⁠

Package manager configuration.



Type BetaPackagesType Optional

Package configuration type

defaultpackages

Apt []string

Ubuntu/Debian packages to install

Cargo []string

Rust packages to install

Gem []string

Ruby packages to install

Go []string

Go packages to install

Npm []string

Node.js packages to install

Pip []string

Python packages to install



type BetaCloudConfigParams struct { Type: "cloud"; Networking; Packages }

Request params for `cloud` environment configuration.

Fields default to null; on update, omitted fields preserve the
existing value.

Type Cloud

Environment type



Networking BetaCloudConfigParamsNetworkingUnion Optional

Network configuration policy. Omit on update to preserve the existing value.

One of the following:



type BetaUnrestrictedNetwork struct { Type: "unrestricted" }

Unrestricted network access.

Type Unrestricted

Network policy type



type BetaLimitedNetworkParams struct { Type: "limited"; AllowMCPServers; AllowPackageManagers; AllowedHosts }⁠

Limited network request params.

Fields default to null; on update, omitted fields preserve the
existing value.

Type Limited

Network policy type

AllowMCPServers bool Optional

Permits outbound access to MCP server endpoints configured on the agent, beyond those listed in the `allowed_hosts` array. Defaults to `false`.

AllowPackageManagers bool Optional

Permits outbound access to public package registries (PyPI, npm, etc.) beyond those listed in the `allowed_hosts` array. Defaults to `false` on creation. Must be `true` when `packages` are specified.

AllowedHosts []string Optional

Specifies domains the container can reach.



Packages [BetaPackagesParams](https://platform.claude.com/docs/en/api/go/beta/environments?version=2023-06-01) Optional

Package manager configuration. Under `limited` networking, requires `networking.allow_package_managers` to be `true`. Omit on update to preserve the existing value.



Type BetaPackagesParamsType Optional

Package configuration type

defaultpackages

Apt []string Optional

Ubuntu/Debian packages to install

Cargo []string Optional

Rust packages to install

Gem []string Optional

Ruby packages to install

Go []string Optional

Go packages to install

Npm []string Optional

Node.js packages to install

Pip []string Optional

Python packages to install



type BetaEnvironment struct { Type: "environment"; ID; ArchivedAt; /\* 7 more \*/ }

Unified Environment resource for both cloud and self-hosted environments.



Type Environment

The type of object (always 'environment')

defaultenvironment

ID string

Environment identifier (e.g., 'env\_...')

ArchivedAt string

RFC 3339 timestamp when environment was archived, or null if not archived



Config BetaEnvironmentConfigUnion

Environment configuration (either Anthropic Cloud or self-hosted)

One of the following:



type BetaCloudConfig struct { Type: "cloud"; Networking; Packages }

`cloud` environment configuration.



type BetaSelfHostedConfig struct { Type: "self\_hosted" }⁠

Configuration for self-hosted environments.

Type SelfHosted

Environment type

CreatedAt string

RFC 3339 timestamp when environment was created

Description string

User-provided description for the environment; null when unset

Metadata map[string]string

User-provided metadata key-value pairs

Name string

Human-readable name for the environment

UpdatedAt string

RFC 3339 timestamp when environment was last updated



Scope BetaEnvironmentScope Optional

The visibility scope for this environment. 'organization' means visible to all accounts. 'account' means visible only to the owning account.

One of the following:

const BetaEnvironmentScopeOrganization BetaEnvironmentScope = "organization"

const BetaEnvironmentScopeAccount BetaEnvironmentScope = "account"



type BetaEnvironmentDeleteResponse struct { Type: "environment\_deleted"; ID }

Response after deleting an environment.



Type BetaEnvironmentDeleteResponseType

The type of response

defaultenvironment\_deleted

ID string

Environment identifier



type BetaLimitedNetwork struct { Type: "limited"; AllowMCPServers; AllowPackageManagers; AllowedHosts }

Limited network access.

Type Limited

Network policy type

AllowMCPServers bool

Permits outbound access to MCP server endpoints configured on the agent, beyond those listed in the `allowed_hosts` array.

AllowPackageManagers bool

Permits outbound access to public package registries (PyPI, npm, etc.) beyond those listed in the `allowed_hosts` array.

AllowedHosts []string

Specifies domains the container can reach.



type BetaLimitedNetworkParams struct { Type: "limited"; AllowMCPServers; AllowPackageManagers; AllowedHosts }

Limited network request params.

Fields default to null; on update, omitted fields preserve the
existing value.

Type Limited

Network policy type

AllowMCPServers bool Optional

Permits outbound access to MCP server endpoints configured on the agent, beyond those listed in the `allowed_hosts` array. Defaults to `false`.

AllowPackageManagers bool Optional

Permits outbound access to public package registries (PyPI, npm, etc.) beyond those listed in the `allowed_hosts` array. Defaults to `false` on creation. Must be `true` when `packages` are specified.

AllowedHosts []string Optional

Specifies domains the container can reach.



type BetaPackages struct { Type: "packages"; Apt; Cargo; /\* 4 more \*/ }

Packages (and their versions) available in this environment.



Type BetaPackagesType Optional

Package configuration type

defaultpackages

Apt []string

Ubuntu/Debian packages to install

Cargo []string

Rust packages to install

Gem []string

Ruby packages to install

Go []string

Go packages to install

Npm []string

Node.js packages to install

Pip []string

Python packages to install



type BetaPackagesParams struct { Type: "packages"; Apt; Cargo; /\* 4 more \*/ }

Specify packages (and optionally their versions) available in this environment.

When versioning, use the version semantics relevant for the package manager, e.g. for `pip` use `package==1.0.0`. You are responsible for validating the package and version exist. Unversioned installs the latest.

Under `limited` networking, requires `networking.allow_package_managers` to be `true`.



Type BetaPackagesParamsType Optional

Package configuration type

defaultpackages

Apt []string Optional

Ubuntu/Debian packages to install

Cargo []string Optional

Rust packages to install

Gem []string Optional

Ruby packages to install

Go []string Optional

Go packages to install

Npm []string Optional

Node.js packages to install

Pip []string Optional

Python packages to install



type BetaSelfHostedConfig struct { Type: "self\_hosted" }

Configuration for self-hosted environments.

Type SelfHosted

Environment type



type BetaSelfHostedConfigParams struct { Type: "self\_hosted" }

Request params for `self_hosted` environment configuration.

Type SelfHosted

Environment type



type BetaUnrestrictedNetwork struct { Type: "unrestricted" }

Unrestricted network access.

Type Unrestricted

Network policy type

#### Environments[Work](https://platform.claude.com/docs/en/api/go/beta/environments/work?version=2023-06-01)

##### [Get Work Item](https://platform.claude.com/docs/en/api/go/beta/environments/work/retrieve?version=2023-06-01)

client.Beta.Environments.Work.Get(ctx, workID, params) (\*[BetaSelfHostedWork](https://platform.claude.com/docs/en/api/go/beta/environments/work?version=2023-06-01), error)

GET/v1/environments/{environment\_id}/work/{work\_id}

Note: these endpoints are called automatically by the pre-built environment worker provided in the SDKs and CLI, for orchestrating sessions with self-hosted sandbox environments. They are included here as a reference; you do not need to invoke them directly.

##### [Poll for Work](https://platform.claude.com/docs/en/api/go/beta/environments/work/poll?version=2023-06-01)

client.Beta.Environments.Work.Poll(ctx, environmentID, params) (\*[BetaSelfHostedWork](https://platform.claude.com/docs/en/api/go/beta/environments/work?version=2023-06-01), error)

GET/v1/environments/{environment\_id}/work/poll

Note: these endpoints are called automatically by the pre-built environment worker provided in the SDKs and CLI, for orchestrating sessions with self-hosted sandbox environments. They are included here as a reference; you do not need to invoke them directly.

##### [Acknowledge Work](https://platform.claude.com/docs/en/api/go/beta/environments/work/ack?version=2023-06-01)

client.Beta.Environments.Work.Ack(ctx, workID, params) (\*[BetaSelfHostedWork](https://platform.claude.com/docs/en/api/go/beta/environments/work?version=2023-06-01), error)

POST/v1/environments/{environment\_id}/work/{work\_id}/ack

Note: these endpoints are called automatically by the pre-built environment worker provided in the SDKs and CLI, for orchestrating sessions with self-hosted sandbox environments. They are included here as a reference; you do not need to invoke them directly.

##### [Record Heartbeat](https://platform.claude.com/docs/en/api/go/beta/environments/work/heartbeat?version=2023-06-01)

client.Beta.Environments.Work.Heartbeat(ctx, workID, params) (\*[BetaSelfHostedWorkHeartbeatResponse](https://platform.claude.com/docs/en/api/go/beta/environments/work?version=2023-06-01), error)

POST/v1/environments/{environment\_id}/work/{work\_id}/heartbeat

Note: these endpoints are called automatically by the pre-built environment worker provided in the SDKs and CLI, for orchestrating sessions with self-hosted sandbox environments. They are included here as a reference; you do not need to invoke them directly.

##### [Stop Work](https://platform.claude.com/docs/en/api/go/beta/environments/work/stop?version=2023-06-01)

client.Beta.Environments.Work.Stop(ctx, workID, params) (\*[BetaSelfHostedWork](https://platform.claude.com/docs/en/api/go/beta/environments/work?version=2023-06-01), error)

POST/v1/environments/{environment\_id}/work/{work\_id}/stop

Note: these endpoints are called automatically by the pre-built environment worker provided in the SDKs and CLI, for orchestrating sessions with self-hosted sandbox environments. They are included here as a reference; you do not need to invoke them directly.

##### [List Work Items](https://platform.claude.com/docs/en/api/go/beta/environments/work/list?version=2023-06-01)

client.Beta.Environments.Work.List(ctx, environmentID, params) (\*PageCursor[[BetaSelfHostedWork](https://platform.claude.com/docs/en/api/go/beta/environments/work?version=2023-06-01)], error)

GET/v1/environments/{environment\_id}/work

Note: these endpoints are called automatically by the pre-built environment worker provided in the SDKs and CLI, for orchestrating sessions with self-hosted sandbox environments. They are included here as a reference; you do not need to invoke them directly.

##### [Update Work Item](https://platform.claude.com/docs/en/api/go/beta/environments/work/update?version=2023-06-01)

client.Beta.Environments.Work.Update(ctx, workID, params) (\*[BetaSelfHostedWork](https://platform.claude.com/docs/en/api/go/beta/environments/work?version=2023-06-01), error)

POST/v1/environments/{environment\_id}/work/{work\_id}

Note: these endpoints are called automatically by the pre-built environment worker provided in the SDKs and CLI, for orchestrating sessions with self-hosted sandbox environments. They are included here as a reference; you do not need to invoke them directly.

##### [Get Queue Statistics](https://platform.claude.com/docs/en/api/go/beta/environments/work/stats?version=2023-06-01)

client.Beta.Environments.Work.Stats(ctx, environmentID, query) (\*[BetaSelfHostedWorkQueueStats](https://platform.claude.com/docs/en/api/go/beta/environments/work?version=2023-06-01), error)

GET/v1/environments/{environment\_id}/work/stats

Get statistics about the work queue for an environment.

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fgo%2Fbeta%2Fenvironments+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
