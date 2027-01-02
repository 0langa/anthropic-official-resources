# Environments

API versionAPI version: 2023-06-01

LanguageLanguage: CLI



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/cli/beta/environments).

##### Endpoints

##### [Create Environment](https://platform.claude.com/docs/en/api/cli/beta/environments/create?version=2023-06-01)

$ ant beta:environments create

POST/v1/environments

Create a new environment with the specified configuration.

##### [List Environments](https://platform.claude.com/docs/en/api/cli/beta/environments/list?version=2023-06-01)

$ ant beta:environments list

GET/v1/environments

List environments with pagination support.

##### [Get Environment](https://platform.claude.com/docs/en/api/cli/beta/environments/retrieve?version=2023-06-01)

$ ant beta:environments retrieve

GET/v1/environments/{environment\_id}

Retrieve a specific environment by ID.

##### [Update Environment](https://platform.claude.com/docs/en/api/cli/beta/environments/update?version=2023-06-01)

$ ant beta:environments update

POST/v1/environments/{environment\_id}

Update an existing environment's configuration.

##### [Delete Environment](https://platform.claude.com/docs/en/api/cli/beta/environments/delete?version=2023-06-01)

$ ant beta:environments delete

DELETE/v1/environments/{environment\_id}

Delete an environment by ID. Returns a confirmation of the deletion.

##### [Archive Environment](https://platform.claude.com/docs/en/api/cli/beta/environments/archive?version=2023-06-01)

$ ant beta:environments archive

POST/v1/environments/{environment\_id}/archive

Archive an environment by ID. Archived environments cannot be used to create new sessions.

##### Models



beta\_cloud\_config: object{ type: "cloud", networking, packages }

`cloud` environment configuration.

type: "cloud"

Environment type



networking: [BetaUnrestrictedNetwork](https://platform.claude.com/docs/en/api/cli/beta/environments?version=2023-06-01) or [BetaLimitedNetwork](https://platform.claude.com/docs/en/api/cli/beta/environments?version=2023-06-01)

Network configuration policy.

One of the following:



beta\_unrestricted\_network: object{ type: "unrestricted" }

Unrestricted network access.

type: "unrestricted"

Network policy type



beta\_limited\_network: object{ type: "limited", allow\_mcp\_servers, allow\_package\_managers, allowed\_hosts }⁠

Limited network access.

type: "limited"

Network policy type

allow\_mcp\_servers: boolean

Permits outbound access to MCP server endpoints configured on the agent, beyond those listed in the `allowed_hosts` array.

allow\_package\_managers: boolean

Permits outbound access to public package registries (PyPI, npm, etc.) beyond those listed in the `allowed_hosts` array.

allowed\_hosts: array of string

Specifies domains the container can reach.



packages: object{ type: "packages", apt, cargo, 4 more }⁠

Package manager configuration.

type: optional "packages"

Package configuration type

apt: array of string

Ubuntu/Debian packages to install

cargo: array of string

Rust packages to install

gem: array of string

Ruby packages to install

go: array of string

Go packages to install

npm: array of string

Node.js packages to install

pip: array of string

Python packages to install



beta\_cloud\_config\_params: object{ type: "cloud", networking, packages }

Request params for `cloud` environment configuration.

Fields default to null; on update, omitted fields preserve the
existing value.

type: "cloud"

Environment type



networking: optional [BetaUnrestrictedNetwork](https://platform.claude.com/docs/en/api/cli/beta/environments?version=2023-06-01) or [BetaLimitedNetworkParams](https://platform.claude.com/docs/en/api/cli/beta/environments?version=2023-06-01)

Network configuration policy. Omit on update to preserve the existing value.

One of the following:



beta\_unrestricted\_network: object{ type: "unrestricted" }

Unrestricted network access.

type: "unrestricted"

Network policy type



beta\_limited\_network\_params: object{ type: "limited", allow\_mcp\_servers, allow\_package\_managers, allowed\_hosts }⁠

Limited network request params.

Fields default to null; on update, omitted fields preserve the
existing value.

type: "limited"

Network policy type

allow\_mcp\_servers: optional boolean

Permits outbound access to MCP server endpoints configured on the agent, beyond those listed in the `allowed_hosts` array. Defaults to `false`.

allow\_package\_managers: optional boolean

Permits outbound access to public package registries (PyPI, npm, etc.) beyond those listed in the `allowed_hosts` array. Defaults to `false` on creation. Must be `true` when `packages` are specified.

allowed\_hosts: optional array of string

Specifies domains the container can reach.



packages: optional object{ type: "packages", apt, cargo, 4 more }⁠

Package manager configuration. Under `limited` networking, requires `networking.allow_package_managers` to be `true`. Omit on update to preserve the existing value.

type: optional "packages"

Package configuration type

apt: optional array of string

Ubuntu/Debian packages to install

cargo: optional array of string

Rust packages to install

gem: optional array of string

Ruby packages to install

go: optional array of string

Go packages to install

npm: optional array of string

Node.js packages to install

pip: optional array of string

Python packages to install



beta\_environment: object{ type: "environment", id, archived\_at, 7 more }

Unified Environment resource for both cloud and self-hosted environments.

type: "environment"

The type of object (always 'environment')

id: string

Environment identifier (e.g., 'env\_...')

archived\_at: string

RFC 3339 timestamp when environment was archived, or null if not archived



config: [BetaCloudConfig](https://platform.claude.com/docs/en/api/cli/beta/environments?version=2023-06-01) or [BetaSelfHostedConfig](https://platform.claude.com/docs/en/api/cli/beta/environments?version=2023-06-01)

Environment configuration (either Anthropic Cloud or self-hosted)

One of the following:



beta\_cloud\_config: object{ type: "cloud", networking, packages }

`cloud` environment configuration.



beta\_self\_hosted\_config: object{ type: "self\_hosted" }⁠

Configuration for self-hosted environments.

type: "self\_hosted"

Environment type

created\_at: string

RFC 3339 timestamp when environment was created

description: string

User-provided description for the environment; null when unset

metadata: map[string]

User-provided metadata key-value pairs

name: string

Human-readable name for the environment

updated\_at: string

RFC 3339 timestamp when environment was last updated



scope: optional "organization" or "account"⁠

The visibility scope for this environment. 'organization' means visible to all accounts. 'account' means visible only to the owning account.

One of the following:

"organization"

"account"



beta\_environment\_delete\_response: object{ type: "environment\_deleted", id }

Response after deleting an environment.

type: "environment\_deleted"

The type of response

id: string

Environment identifier



beta\_limited\_network: object{ type: "limited", allow\_mcp\_servers, allow\_package\_managers, allowed\_hosts }

Limited network access.

type: "limited"

Network policy type

allow\_mcp\_servers: boolean

Permits outbound access to MCP server endpoints configured on the agent, beyond those listed in the `allowed_hosts` array.

allow\_package\_managers: boolean

Permits outbound access to public package registries (PyPI, npm, etc.) beyond those listed in the `allowed_hosts` array.

allowed\_hosts: array of string

Specifies domains the container can reach.



beta\_limited\_network\_params: object{ type: "limited", allow\_mcp\_servers, allow\_package\_managers, allowed\_hosts }

Limited network request params.

Fields default to null; on update, omitted fields preserve the
existing value.

type: "limited"

Network policy type

allow\_mcp\_servers: optional boolean

Permits outbound access to MCP server endpoints configured on the agent, beyond those listed in the `allowed_hosts` array. Defaults to `false`.

allow\_package\_managers: optional boolean

Permits outbound access to public package registries (PyPI, npm, etc.) beyond those listed in the `allowed_hosts` array. Defaults to `false` on creation. Must be `true` when `packages` are specified.

allowed\_hosts: optional array of string

Specifies domains the container can reach.



beta\_packages: object{ type: "packages", apt, cargo, 4 more }

Packages (and their versions) available in this environment.

type: optional "packages"

Package configuration type

apt: array of string

Ubuntu/Debian packages to install

cargo: array of string

Rust packages to install

gem: array of string

Ruby packages to install

go: array of string

Go packages to install

npm: array of string

Node.js packages to install

pip: array of string

Python packages to install



beta\_packages\_params: object{ type: "packages", apt, cargo, 4 more }

Specify packages (and optionally their versions) available in this environment.

When versioning, use the version semantics relevant for the package manager, e.g. for `pip` use `package==1.0.0`. You are responsible for validating the package and version exist. Unversioned installs the latest.

Under `limited` networking, requires `networking.allow_package_managers` to be `true`.

type: optional "packages"

Package configuration type

apt: optional array of string

Ubuntu/Debian packages to install

cargo: optional array of string

Rust packages to install

gem: optional array of string

Ruby packages to install

go: optional array of string

Go packages to install

npm: optional array of string

Node.js packages to install

pip: optional array of string

Python packages to install



beta\_self\_hosted\_config: object{ type: "self\_hosted" }

Configuration for self-hosted environments.

type: "self\_hosted"

Environment type



beta\_self\_hosted\_config\_params: object{ type: "self\_hosted" }

Request params for `self_hosted` environment configuration.

type: "self\_hosted"

Environment type



beta\_unrestricted\_network: object{ type: "unrestricted" }

Unrestricted network access.

type: "unrestricted"

Network policy type

#### Environments[Work](https://platform.claude.com/docs/en/api/cli/beta/environments/work?version=2023-06-01)

##### [Get Work Item](https://platform.claude.com/docs/en/api/cli/beta/environments/work/retrieve?version=2023-06-01)

$ ant beta:environments:work retrieve

GET/v1/environments/{environment\_id}/work/{work\_id}

Note: these endpoints are called automatically by the pre-built environment worker provided in the SDKs and CLI, for orchestrating sessions with self-hosted sandbox environments. They are included here as a reference; you do not need to invoke them directly.

##### [Poll for Work](https://platform.claude.com/docs/en/api/cli/beta/environments/work/poll?version=2023-06-01)

$ ant beta:environments:work poll

GET/v1/environments/{environment\_id}/work/poll

Note: these endpoints are called automatically by the pre-built environment worker provided in the SDKs and CLI, for orchestrating sessions with self-hosted sandbox environments. They are included here as a reference; you do not need to invoke them directly.

##### [Acknowledge Work](https://platform.claude.com/docs/en/api/cli/beta/environments/work/ack?version=2023-06-01)

$ ant beta:environments:work ack

POST/v1/environments/{environment\_id}/work/{work\_id}/ack

Note: these endpoints are called automatically by the pre-built environment worker provided in the SDKs and CLI, for orchestrating sessions with self-hosted sandbox environments. They are included here as a reference; you do not need to invoke them directly.

##### [Record Heartbeat](https://platform.claude.com/docs/en/api/cli/beta/environments/work/heartbeat?version=2023-06-01)

$ ant beta:environments:work heartbeat

POST/v1/environments/{environment\_id}/work/{work\_id}/heartbeat

Note: these endpoints are called automatically by the pre-built environment worker provided in the SDKs and CLI, for orchestrating sessions with self-hosted sandbox environments. They are included here as a reference; you do not need to invoke them directly.

##### [Stop Work](https://platform.claude.com/docs/en/api/cli/beta/environments/work/stop?version=2023-06-01)

$ ant beta:environments:work stop

POST/v1/environments/{environment\_id}/work/{work\_id}/stop

Note: these endpoints are called automatically by the pre-built environment worker provided in the SDKs and CLI, for orchestrating sessions with self-hosted sandbox environments. They are included here as a reference; you do not need to invoke them directly.

##### [List Work Items](https://platform.claude.com/docs/en/api/cli/beta/environments/work/list?version=2023-06-01)

$ ant beta:environments:work list

GET/v1/environments/{environment\_id}/work

Note: these endpoints are called automatically by the pre-built environment worker provided in the SDKs and CLI, for orchestrating sessions with self-hosted sandbox environments. They are included here as a reference; you do not need to invoke them directly.

##### [Update Work Item](https://platform.claude.com/docs/en/api/cli/beta/environments/work/update?version=2023-06-01)

$ ant beta:environments:work update

POST/v1/environments/{environment\_id}/work/{work\_id}

Note: these endpoints are called automatically by the pre-built environment worker provided in the SDKs and CLI, for orchestrating sessions with self-hosted sandbox environments. They are included here as a reference; you do not need to invoke them directly.

##### [Get Queue Statistics](https://platform.claude.com/docs/en/api/cli/beta/environments/work/stats?version=2023-06-01)

$ ant beta:environments:work stats

GET/v1/environments/{environment\_id}/work/stats

Get statistics about the work queue for an environment.

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fcli%2Fbeta%2Fenvironments+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
