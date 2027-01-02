---
title: MCP tunnels in Claude Enterprise
url: https://platform.claude.com/docs/en/agents-and-tools/mcp-tunnels/claude-enterprise/overview
description: Let your organization's members use your private MCP servers from claude.ai.
---

In Claude Enterprise, an [MCP tunnel](https://platform.claude.com/docs/en/agents-and-tools/mcp-tunnels/overview?sdk_languages=typescript) lets you add a private [Model Context Protocol (MCP)](https://claude.com/docs/connectors/building/mcp) server as a [custom connector](https://claude.com/docs/connectors/custom/add-unlisted#add-a-connector-by-url). To use the server from the Messages API or Claude Managed Agents, set up a separate [MCP tunnel on Claude Platform](https://platform.claude.com/docs/en/agents-and-tools/mcp-tunnels/claude-platform/overview?sdk_languages=typescript).

If you already have a research preview tunnel in claude.ai, first read [Upgrading from research preview](https://platform.claude.com/docs/en/agents-and-tools/mcp-tunnels/claude-enterprise/migration?sdk_languages=typescript#upgrading-from-research-preview). The page for such a tunnel shows a **Beta** badge or **Beta token**, or has no **Connect tokens** section.

## Get access to MCP tunnels

Anthropic turns on MCP tunnels for each organization separately. No one in your organization can turn them on in claude.ai. You need the Enterprise plan, and some compliance configurations [rule out tunnels](https://platform.claude.com/docs/en/agents-and-tools/mcp-tunnels/claude-enterprise/overview?sdk_languages=typescript#availability).

The only way to get access is to ask your Anthropic account team. Include your organization ID from [**Organization settings > Organization and access**](https://claude.ai/admin-settings/organization).

On these pages, an Owner is a member with the Owner or Primary Owner role. After your organization has access, an Owner sees **Tunnels** in **Organization settings**. Organizations in the claude.ai research preview already have that page. They still need to ask for access before they upgrade.

## How MCP tunnels work

To connect an MCP server, an Owner creates a tunnel and its tokens in claude.ai under [**Organization settings > Tunnels**](https://claude.ai/admin-settings/tunnels). Your infrastructure team uses the tokens to run the tunnel stack in your network: a few containers from Anthropic’s published images. The Owner then adds a connector under **Organization settings > Connectors**.

Each tunnel has a tunnel domain, such as `abc123.tunnel.anthropic.com`. The stack has a route to each MCP server. You give each route a name, which becomes a subdomain of the tunnel domain. The route points to the server’s internal HTTP or HTTPS URL. With the route name `docs` and the server’s path `/mcp`, the connector URL is `https://docs.abc123.tunnel.anthropic.com/mcp`.

An install is one deployment of the stack in a cluster or on a host. A typical install has three parts:

* **`tunnel-client`, the tunnel client:** Opens outbound connections to Anthropic with a connect token.
* **`mcp-proxy`, the proxy:** Matches each request’s hostname to a route.
* **`setup`, the setup component:** Creates the proxy’s server certificate and the certificate authority (CA) that signs it. It adds the CA to the tunnel with a setup token, so that Anthropic can verify the certificate. Scheduled runs renew the certificate.

The two tokens, the CA, and the server certificate are the [tunnel credentials](https://platform.claude.com/docs/en/agents-and-tools/mcp-tunnels/claude-enterprise/limits?sdk_languages=typescript#tunnel-credentials).

```mermaid
sequenceDiagram
  accTitle: How a request from Claude reaches an MCP server through a tunnel
  accDescr: The tunnel client connects out from your network to Anthropic. Claude's request then passes through the tunnel client and the proxy to the MCP server. The response returns along the same path.
  participant A as Claude<br/>(at Anthropic)
  participant C as Tunnel client
  participant P as Proxy
  participant M as MCP server

  note over C,M: Inside your network
  C->>A: Connects out and<br/>stays connected
  note over A: A member uses<br/>the connector
  A->>C: Encrypted request
  C->>P: Encrypted request
  note over P: Decrypts the request,<br/>finds the docs route
  P->>M: Request
  M-->>P: Response
  P-->>C: Encrypted response
  C-->>A: Encrypted response
```

A tunnel serves only the organization that created it. TLS encrypts each request from Anthropic to the proxy. An `http://` route is unencrypted from the proxy to the MCP server.

To set up a tunnel, follow the guide for where you run the stack:

<CardGroup cols={2}>
  <Card title="Set up with Helm" icon="rocket" href="https://platform.claude.com/docs/en/agents-and-tools/mcp-tunnels/claude-enterprise/setup?sdk_languages=typescript">
    A tunnel from Kubernetes and a tested connector.
  </Card>

  <Card title="Set up with Docker Compose" icon="rocket" href="https://platform.claude.com/docs/en/agents-and-tools/mcp-tunnels/claude-enterprise/setup-docker-compose?sdk_languages=typescript">
    A tunnel from your Linux host and a tested connector.
  </Card>
</CardGroup>

## Best practices

* **Require OAuth:** The tunnel doesn’t authenticate callers, so require [authentication on each MCP server](https://platform.claude.com/docs/en/agents-and-tools/mcp-tunnels/claude-enterprise/security?sdk_languages=typescript#require-authentication). If your authorization server is private too, [set up OAuth sign-in](https://platform.claude.com/docs/en/agents-and-tools/mcp-tunnels/claude-enterprise/oauth?sdk_languages=typescript) through the tunnel.
* **Plan for expiry:** [Track expiry dates](https://platform.claude.com/docs/en/agents-and-tools/mcp-tunnels/claude-enterprise/maintain?sdk_languages=typescript#track-expiry-dates) for tokens and certificates.
* **Replace tokens when people leave:** A token stays valid when the person who created or deployed it leaves. [Replace a connect token](https://platform.claude.com/docs/en/agents-and-tools/mcp-tunnels/claude-enterprise/replace-a-connect-token?sdk_languages=typescript) that they handled. Have an Owner revoke a setup token, and then [check the tunnel’s CAs](https://platform.claude.com/docs/en/agents-and-tools/mcp-tunnels/claude-enterprise/security?sdk_languages=typescript#monitor-changes).
* **Make long-running tools safe to repeat:** The [limits for MCP servers](https://platform.claude.com/docs/en/agents-and-tools/mcp-tunnels/claude-enterprise/limits?sdk_languages=typescript#limits-to-design-for) cover interrupted calls.

## Considerations

* **Network:** The stack needs [outbound connections](https://platform.claude.com/docs/en/agents-and-tools/mcp-tunnels/claude-enterprise/network-requirements?sdk_languages=typescript#outbound-connections) and can reach Anthropic through an HTTP [forward proxy](https://platform.claude.com/docs/en/agents-and-tools/mcp-tunnels/claude-enterprise/forward-proxy?sdk_languages=typescript).
* **Testing:** Only Claude can send requests to your tunnel domain, so test it from Claude, not a browser or `curl`.
* **Certificates:** The setup component uses the [tunnel certificate API](https://platform.claude.com/docs/en/agents-and-tools/mcp-tunnels/claude-enterprise/limits?sdk_languages=typescript#tunnel-certificate-api), which is in beta, unless you use [your own certificates](https://platform.claude.com/docs/en/agents-and-tools/mcp-tunnels/claude-enterprise/certificates?sdk_languages=typescript).

## Availability

MCP tunnels in claude.ai are available only on the Claude Enterprise plan. You can use them only after you [get access to MCP tunnels](https://platform.claude.com/docs/en/agents-and-tools/mcp-tunnels/claude-enterprise/overview?sdk_languages=typescript#get-access). They aren’t available under some compliance configurations, such as the [HIPAA configuration](https://claude.com/docs/cowork/hipaa-setup).

## More on MCP tunnels

<CardGroup cols={2}>
  <Card title="Set up with Helm" icon="rocket" href="https://platform.claude.com/docs/en/agents-and-tools/mcp-tunnels/claude-enterprise/setup?sdk_languages=typescript">
    Deploy on Kubernetes and test a tool call.
  </Card>

  <Card title="Set up with Docker Compose" icon="rocket" href="https://platform.claude.com/docs/en/agents-and-tools/mcp-tunnels/claude-enterprise/setup-docker-compose?sdk_languages=typescript">
    Deploy on a Linux host and test a tool call.
  </Card>

  <Card title="Migration" icon="code" href="https://platform.claude.com/docs/en/agents-and-tools/mcp-tunnels/claude-enterprise/migration?sdk_languages=typescript">
    Upgrade a release or leave research preview.
  </Card>

  <Card title="Troubleshooting" icon="tool" href="https://platform.claude.com/docs/en/agents-and-tools/mcp-tunnels/claude-enterprise/troubleshooting?sdk_languages=typescript">
    Match a symptom or an error to its fix.
  </Card>
</CardGroup>

## Reference

<CardGroup cols={2}>
  <Card title="Configuration" icon="settings" href="https://platform.claude.com/docs/en/agents-and-tools/mcp-tunnels/claude-enterprise/configuration?sdk_languages=typescript">
    Proxy settings and chart values.
  </Card>

  <Card title="Network requirements" icon="link" href="https://platform.claude.com/docs/en/agents-and-tools/mcp-tunnels/claude-enterprise/network-requirements?sdk_languages=typescript">
    Hostnames, ports, and forward proxy settings.
  </Card>

  <Card title="Limits and credentials" icon="list" href="https://platform.claude.com/docs/en/agents-and-tools/mcp-tunnels/claude-enterprise/limits?sdk_languages=typescript">
    Credential lifetimes and maximums.
  </Card>

  <Card title="Security model" icon="shield" href="https://platform.claude.com/docs/en/agents-and-tools/mcp-tunnels/claude-enterprise/security?sdk_languages=typescript">
    What a tunnel protects and what remains.
  </Card>

  <Card title="Setup repairs" icon="tool" href="https://platform.claude.com/docs/en/agents-and-tools/mcp-tunnels/claude-enterprise/repairs?sdk_languages=typescript">
    Run setup again or revoke an unused CA.
  </Card>

  <Card title="Releases" icon="list" href="https://platform.claude.com/docs/en/agents-and-tools/mcp-tunnels/claude-enterprise/releases?sdk_languages=typescript">
    Versions and digests.
  </Card>

  <Card title="Wrong domain or ID" icon="tool" href="https://platform.claude.com/docs/en/agents-and-tools/mcp-tunnels/claude-enterprise/correct-a-domain-or-id?sdk_languages=typescript">
    Correct the value that setup stored.
  </Card>

  <Card title="Certificate requirements" icon="lock" href="https://platform.claude.com/docs/en/agents-and-tools/mcp-tunnels/claude-enterprise/certificate-requirements?sdk_languages=typescript">
    Rules for your CA and server certificate.
  </Card>
</CardGroup>
