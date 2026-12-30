---
title: MCP connector
url: https://platform.claude.com/docs/en/agents-and-tools/mcp-connector
description: Connect to remote MCP servers directly from the Messages API without an MCP client, and allowlist, denylist, or configure individual tools.
featureMetadata:
  status: beta
  betaHeader: mcp-client-2026-11-21
  zdr:
    eligibility: not-eligible
    note: Data retained according to standard policy.
  supportedModels:
    - claude-fable-5-2
    - claude-mythos-5-2
    - claude-fable-5-1
    - claude-mythos-5-1
    - claude-fable-5
    - claude-mythos-5
    - claude-mythos-preview
    - claude-opus-5-6
    - claude-opus-5-5
    - claude-opus-5
    - claude-sonnet-5-6
    - claude-sonnet-5-5
    - claude-sonnet-5
    - claude-haiku-5-5
    - claude-haiku-4-5-20251001
    - claude-opus-4-8
    - claude-opus-4-7
    - claude-opus-4-6
    - claude-sonnet-4-6
    - claude-opus-4-5-20251101
  supportedPlatforms:
    Claude API: beta
    Claude Platform on AWS: beta
    Claude Models on Google Cloud (Anthropic managed): beta
    Microsoft Foundry: beta
---

**API support**: Usage differs by product.

* **Messages API**: Pass `mcp_servers` and a matching `mcp_toolset` in `tools` on each request.
* **Managed Agents**: Declare MCP servers on the agent. Each session supplies credentials by referencing a vault, so secrets stay out of the agent definition.

Claude’s Model Context Protocol (MCP) connector feature allows you to connect to remote MCP servers directly from the Messages API without a separate MCP client.

<Note>
  The previous version of this feature (`mcp-client-2025-04-04`) is deprecated. See [Deprecated version: mcp-client-2025-04-04](https://platform.claude.com/docs/en/agents-and-tools/mcp-connector?sdk_languages=go#deprecated-version-mcp-client-2025-04-04).
</Note>

## Key features

* **Direct API integration:** Connect to MCP servers without implementing an MCP client
* **Tool calling support:** Access MCP tools through the Messages API
* **Flexible tool configuration:** Enable all tools, allowlist specific tools, or denylist unwanted tools
* **Per-tool configuration:** Configure individual tools with custom settings
* **OAuth authentication:** Support for OAuth Bearer tokens for authenticated servers
* **Multiple servers:** Connect to multiple MCP servers in a single request
* **Images:** [Get images from MCP tools](https://platform.claude.com/docs/en/agents-and-tools/mcp-connector?sdk_languages=go#mcp-tool-images), such as charts and screenshots

## When Claude uses MCP tools

Once an MCP server is connected, Claude calls its tools when the user’s request maps to a tool’s described capability, either explicitly (“search Jira for open bugs”) or implicitly (“what’s blocking the release?” with a Jira server attached).

Claude does **not** call an MCP tool for general knowledge questions about a connected service. Asking “how do Notion databases work?” with a Notion server attached is answered directly; asking “what’s in my Projects database?” triggers the tool.

You can steer how readily Claude calls MCP tools through your system prompt. See [When Claude uses tools](https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview?sdk_languages=go#when-claude-uses-tools) for general guidance and example phrasings.

## Limitations

* Of the feature set of the [MCP specification](https://modelcontextprotocol.io/introduction#explore-mcp), only [tool calls](https://modelcontextprotocol.io/docs/concepts/tools) are currently supported.
* The server must be publicly exposed through HTTP (supports both Streamable HTTP and SSE transports). Local STDIO servers cannot be connected directly.

## Using the MCP connector in the Messages API

The MCP connector uses two components:

1. **MCP server definition** (`mcp_servers` array): Defines server connection details (URL, authentication)
2. **MCP toolset** (`tools` array): Configures which tools to enable and how to configure them

### Basic example

This example enables all tools from an MCP server with default configuration:

<CodeGroup>
  ```go Go
  client := anthropic.NewClient()

  response, err := client.Beta.Messages.New(context.TODO(), anthropic.BetaMessageNewParams{
  	Model:     anthropic.ModelClaudeOpus5_6,
  	MaxTokens: 1000,
  	Messages: []anthropic.BetaMessageParam{
  		anthropic.NewBetaUserMessage(anthropic.NewBetaTextBlock("What tools do you have available?")),
  	},
  	MCPServers: []anthropic.BetaRequestMCPServerURLDefinitionParam{
  		{
  			URL:                "https://example-server.modelcontextprotocol.io/sse",
  			Name:               "example-mcp",
  			AuthorizationToken: anthropic.String("YOUR_TOKEN"),
  		},
  	},
  	Tools: []anthropic.BetaToolUnionParam{
  		{OfMCPToolset: &anthropic.BetaMCPToolsetParam{
  			MCPServerName: "example-mcp",
  		}},
  	},
  	Betas: []anthropic.AnthropicBeta{
  		anthropic.AnthropicBetaMCPClient2025_11_20,
  	},
  })
  if err != nil {
  	log.Fatal(err)
  }
  fmt.Println(response)
  ```
</CodeGroup>

## MCP server configuration

Each MCP server in the `mcp_servers` array defines the connection details:

```json
{
  "type": "url",
  "url": "https://example-server.modelcontextprotocol.io/sse",
  "name": "example-mcp",
  "authorization_token": "YOUR_TOKEN"
}
```

### Field descriptions

| Property | Type | Required | Description |
| ----- | ----- | ----- | ----- |
| `type` | string | Yes | Currently only `url` is supported. |
| `url` | string | Yes | The URL of the MCP server. Must start with `https://`. |
| `name` | string | Yes | A unique identifier for this MCP server. Must be referenced by exactly one [MCP toolset](https://platform.claude.com/docs/en/agents-and-tools/mcp-connector?sdk_languages=go#mcp-toolset-configuration) in the `tools` array. See [Validation rules](https://platform.claude.com/docs/en/agents-and-tools/mcp-connector?sdk_languages=go#validation-rules). |
| `authorization_token` | string | No | OAuth authorization token if required by the MCP server. See [Authentication](https://platform.claude.com/docs/en/agents-and-tools/mcp-connector?sdk_languages=go#authentication) for how to obtain one. |

## MCP toolset configuration

The MCPToolset lives in the `tools` array and configures which tools from the MCP server are enabled and how they should be configured.

### Basic structure

```json
{
  "type": "mcp_toolset",
  "mcp_server_name": "example-mcp",
  "default_config": {
    "enabled": true,
    "defer_loading": false
  },
  "configs": {
    "specific_tool_name": {
      "enabled": true,
      "defer_loading": true
    }
  }
}
```

### Field descriptions

| Property | Type | Required | Description |
| ----- | ----- | ----- | ----- |
| `type` | string | Yes | Must be `mcp_toolset`. |
| `mcp_server_name` | string | Yes | Must match a server name defined in the `mcp_servers` array. |
| `default_config` | object | No | Default configuration applied to all tools in this set. Individual tool configs in `configs` override these defaults. |
| `configs` | object | No | Per-tool configuration overrides. Keys are tool names; values are configuration objects. |
| `cache_control` | object | No | [Prompt caching](https://platform.claude.com/docs/en/build-with-claude/prompt-caching?sdk_languages=go) cache breakpoint configuration for this toolset. |
| `tools` | array | No | A pinned copy of the server’s tool list. For its format and the beta header it needs, see [Pin an MCP server’s tool list](https://platform.claude.com/docs/en/agents-and-tools/mcp-connector?sdk_languages=go#pin-mcp-tool-list). |

### Tool configuration options

Each tool (whether configured in `default_config` or in `configs`) supports the following fields:

| Property | Type | Default | Description |
| ----- | ----- | ----- | ----- |
| `enabled` | boolean | `true` | Whether this tool is enabled. |
| `defer_loading` | boolean | `false` | If true, tool description is not sent to the model initially. Used with [Tool search tool](https://platform.claude.com/docs/en/agents-and-tools/tool-use/tool-search-tool?sdk_languages=go). |

For the full directory of Anthropic-provided tools and optional properties such as `defer_loading`, see the [Tool reference](https://platform.claude.com/docs/en/agents-and-tools/tool-use/tool-reference?sdk_languages=go). To search across large tool sets, see [Tool search tool](https://platform.claude.com/docs/en/agents-and-tools/tool-use/tool-search-tool?sdk_languages=go).

### Configuration merging

Configuration values merge with this precedence (highest to lowest):

1. Tool-specific settings in `configs`
2. Set-level `default_config`
3. System defaults

Example:

```json
{
  "type": "mcp_toolset",
  "mcp_server_name": "google-calendar-mcp",
  "default_config": {
    "defer_loading": true
  },
  "configs": {
    "search_events": {
      "enabled": false
    }
  }
}
```

Results in:

* `search_events`: `enabled: false` (from `configs`), `defer_loading: true` (from `default_config`)
* All other tools: `enabled: true` (system default), `defer_loading: true` (from `default_config`)

## Common configuration patterns

### Enable all tools with default configuration

This toolset enables all tools from a server:

```json
{
  "type": "mcp_toolset",
  "mcp_server_name": "google-calendar-mcp"
}
```

### Allowlist: enable only specific tools

Set `enabled: false` as the default, then explicitly enable specific tools:

```json
{
  "type": "mcp_toolset",
  "mcp_server_name": "google-calendar-mcp",
  "default_config": {
    "enabled": false
  },
  "configs": {
    "search_events": {
      "enabled": true
    },
    "create_event": {
      "enabled": true
    }
  }
}
```

### Denylist: disable specific tools

Enable all tools by default, then explicitly disable unwanted tools. Denylisting write or destructive tools is recommended when building read-only assistants, or when you want a human confirmation step before state changes:

```json
{
  "type": "mcp_toolset",
  "mcp_server_name": "google-calendar-mcp",
  "configs": {
    "delete_all_events": {
      "enabled": false
    },
    "share_calendar_publicly": {
      "enabled": false
    }
  }
}
```

### Mixed: allowlist with per-tool configuration

Combine allowlisting with custom configuration for each tool:

```json
{
  "type": "mcp_toolset",
  "mcp_server_name": "google-calendar-mcp",
  "default_config": {
    "enabled": false,
    "defer_loading": true
  },
  "configs": {
    "search_events": {
      "enabled": true,
      "defer_loading": false
    },
    "list_events": {
      "enabled": true
    }
  }
}
```

In this example:

* `search_events` is enabled with `defer_loading: false`.
* `list_events` is enabled with `defer_loading: true` (inherited from `default_config`).
* All other tools are disabled.

## Validation rules

The API enforces these validation rules:

* **Server must exist:** The `mcp_server_name` in an MCPToolset must match a server defined in the `mcp_servers` array.
* **Server must have one toolset:** Every MCP server defined in `mcp_servers` must be referenced by exactly one MCPToolset.
* **Unknown tool names are allowed:** The API accepts a tool name in `configs` that doesn’t exist on the MCP server, because a server’s tools can change.

On Claude Opus 5.6 and Claude Sonnet 5.6, the API also checks server names, including those in `mcp_tool_use` blocks that you send back. It rejects a name that is empty, is too long, or contains an unsupported character, such as the colon in `localhost:8080`. The 400 response has the [error code](https://platform.claude.com/docs/en/api/errors?sdk_languages=go#error-codes) `mcp_server_name_invalid`, and its message gives the limits.

To avoid the error, use a short name made of ASCII letters, digits, hyphens, and underscores, such as `example-mcp`. To rename a server in a running conversation, follow the [Claude Opus 5.6 migration guide](https://platform.claude.com/docs/en/models/opus-5-6/migration-guide?sdk_languages=go#mcp-server-names) or the [Claude Sonnet 5.6 migration guide](https://platform.claude.com/docs/en/models/sonnet-5-6/migration-guide?sdk_languages=go#mcp-server-names).

## Response content types

When Claude uses MCP tools, the response includes these content block types:

### MCP tool use block

```json
{
  "type": "mcp_tool_use",
  "id": "mcptoolu_014Q35RayjACSWkSj4X2yov1",
  "name": "echo",
  "server_name": "example-mcp",
  "input": { "param1": "value1", "param2": "value2" }
}
```

### MCP tool result block

```json
{
  "type": "mcp_tool_result",
  "tool_use_id": "mcptoolu_014Q35RayjACSWkSj4X2yov1",
  "is_error": false,
  "content": [
    {
      "type": "text",
      "text": "Hello"
    }
  ]
}
```

The block’s `content` holds `text` blocks and, when you [get images from MCP tools](https://platform.claude.com/docs/en/agents-and-tools/mcp-connector?sdk_languages=go#mcp-tool-images), `image` blocks.

## Choose an MCP beta header

You turn on a beta feature with a [beta header](https://platform.claude.com/docs/en/api/beta-headers?sdk_languages=go): send the beta’s name in the request’s `anthropic-beta` HTTP header. To use several beta features in one request, separate their names with commas.

The MCP connector’s beta headers start with `mcp-client`, and each turns on a different version of the connector. Choose one MCP beta header that [your platform accepts](https://platform.claude.com/docs/en/agents-and-tools/mcp-connector?sdk_languages=go#feature-availability), and send it along with any beta headers you need for other features:

| Beta header | [Pinned tool lists](https://platform.claude.com/docs/en/agents-and-tools/mcp-connector?sdk_languages=go#pin-mcp-tool-list) | [Images from tools](https://platform.claude.com/docs/en/agents-and-tools/mcp-connector?sdk_languages=go#mcp-tool-images) |
| ----- | ----- | ----- |
| `mcp-client-2026-11-21` | Yes | Yes, except [images the API leaves out](https://platform.claude.com/docs/en/agents-and-tools/mcp-connector?sdk_languages=go#handle-images-that-the-api-leaves-out) |
| `mcp-client-2026-09-15` | Yes | No |
| `mcp-client-2025-11-20` | No | No |

A request that combines `mcp-client-2026-11-21` with another `mcp-client` header returns a 400 error.

## Pin an MCP server’s tool list (beta)

An MCP server can change its tools at any time. With the `mcp-client-2026-09-15` or `mcp-client-2026-11-21` beta header, the API records the tool list each server returns, and you can pin that list. That way, a change to a server’s tools doesn’t change what Claude receives partway through a conversation. If an unpinned list changes, the next request can fail the [prefix check on thinking blocks](https://platform.claude.com/docs/en/build-with-claude/preserved-thinking/prefix-checks?sdk_languages=go) and get a 400 error.

Send only [one MCP beta header](https://platform.claude.com/docs/en/agents-and-tools/mcp-connector?sdk_languages=go#mcp-beta-headers) that your platform accepts.

When the API asks an MCP server for its tools while producing a response, the response starts with an `mcp_tool_listing` block for that server, one block for each server it asked:

```json
{
  "type": "mcp_tool_listing",
  "mcp_server_name": "example-mcp",
  "tools": [
    {
      "name": "echo",
      "description": "Returns the text it receives.",
      "input_schema": {
        "type": "object",
        "properties": { "text": { "type": "string" } },
        "required": ["text"]
      }
    }
  ]
}
```

When you read the response, check each block’s `type` instead of reading `content[0]`.

To continue the conversation, send the assistant message back unchanged and keep sending the same beta header. The API then uses the recorded list instead of asking the server again.

To pin a list yourself, copy a block’s `tools` into the `tools` field of that server’s MCPToolset. The API then doesn’t ask the server for its tools, and the toolset’s tools are exactly those entries, with `default_config` and `configs` applied:

```json
{
  "type": "mcp_toolset",
  "mcp_server_name": "example-mcp",
  "tools": [
    {
      "name": "echo",
      "description": "Returns the text it receives.",
      "input_schema": {
        "type": "object",
        "properties": { "text": { "type": "string" } },
        "required": ["text"]
      }
    }
  ]
}
```

Each entry in `tools` holds the tool’s `name` as the server lists it (without the server name), its `description`, and its `input_schema`.

The following example sends one request with an unpinned toolset, copies the returned list into the toolset’s `tools` field, and sends the request again. The second response has no `mcp_tool_listing` block, because the API doesn’t ask the server:

<CodeGroup>
  ```go Go
  client := anthropic.NewClient()

  mcpServers := []anthropic.BetaRequestMCPServerURLDefinitionParam{
  	{
  		URL:                "https://example-server.modelcontextprotocol.io/sse",
  		Name:               "example-mcp",
  		AuthorizationToken: anthropic.String("YOUR_TOKEN"),
  	},
  }
  messages := []anthropic.BetaMessageParam{
  	anthropic.NewBetaUserMessage(anthropic.NewBetaTextBlock("What tools do you have available?")),
  }

  // First request: the toolset isn't pinned, so the API asks the server for
  // its tools and the response starts with an mcp_tool_listing block.
  first, err := client.Beta.Messages.New(context.TODO(), anthropic.BetaMessageNewParams{
  	Model:      anthropic.ModelClaudeOpus5_6,
  	MaxTokens:  1024,
  	Betas:      []anthropic.AnthropicBeta{anthropic.AnthropicBetaMCPClient2026_09_15},
  	MCPServers: mcpServers,
  	Tools: []anthropic.BetaToolUnionParam{
  		{OfMCPToolset: &anthropic.BetaMCPToolsetParam{MCPServerName: "example-mcp"}},
  	},
  	Messages: messages,
  })
  if err != nil {
  	log.Fatal(err)
  }

  var listing anthropic.BetaMCPToolListingBlock
  for _, block := range first.Content {
  	if listingBlock, ok := block.AsAny().(anthropic.BetaMCPToolListingBlock); ok {
  		listing = listingBlock
  		break
  	}
  }

  // Pin the list: copy the block's tools into the toolset. The API uses
  // exactly these entries and doesn't ask the server again.
  var toolNames []string
  var pinnedTools []anthropic.BetaMCPToolParam
  for _, tool := range listing.Tools {
  	toolNames = append(toolNames, tool.Name)
  	pinnedTools = append(pinnedTools, anthropic.BetaMCPToolParam{
  		Name:        tool.Name,
  		Description: anthropic.String(tool.Description),
  		InputSchema: tool.InputSchema,
  	})
  }
  fmt.Println(toolNames)

  second, err := client.Beta.Messages.New(context.TODO(), anthropic.BetaMessageNewParams{
  	Model:      anthropic.ModelClaudeOpus5_6,
  	MaxTokens:  1024,
  	Betas:      []anthropic.AnthropicBeta{anthropic.AnthropicBetaMCPClient2026_09_15},
  	MCPServers: mcpServers,
  	Tools: []anthropic.BetaToolUnionParam{
  		{OfMCPToolset: &anthropic.BetaMCPToolsetParam{
  			MCPServerName: "example-mcp",
  			Tools:         pinnedTools,
  		}},
  	},
  	Messages: messages,
  })
  if err != nil {
  	log.Fatal(err)
  }

  // With a pinned toolset, the response has no mcp_tool_listing block.
  var blockTypes []string
  for _, block := range second.Content {
  	blockTypes = append(blockTypes, block.Type)
  }
  fmt.Println(blockTypes)
  ```
</CodeGroup>

With the `inline-tools-2026-09-15` beta header as well, you can add an MCP server partway through a conversation. See [Add an MCP server mid-conversation](https://platform.claude.com/docs/en/build-with-claude/mid-conversation-system-messages?sdk_languages=go#add-an-mcp-server-mid-conversation-beta).

## Get images from MCP tools (beta)

Some MCP tools return images, such as charts or screenshots. To get them, send `mcp-client-2026-11-21` as your only [MCP beta header](https://platform.claude.com/docs/en/agents-and-tools/mcp-connector?sdk_languages=go#mcp-beta-headers). Claude receives each image and the response includes it, unless [the API leaves it out](https://platform.claude.com/docs/en/agents-and-tools/mcp-connector?sdk_languages=go#handle-images-that-the-api-leaves-out).

<Warning>
  An image from an MCP server reaches Claude before your code can inspect it, and it can contain text meant to steer Claude. Connect only servers you trust, and see [Indirect prompt injection](https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/mitigate-jailbreaks?sdk_languages=go#indirect-prompt-injection).
</Warning>

This request asks for a chart. Replace the URL and token with those of an MCP server that can draw one:

<CodeGroup>
  ```go Go
  client := anthropic.NewClient()

  response, err := client.Beta.Messages.New(context.TODO(), anthropic.BetaMessageNewParams{
  	Model:     anthropic.ModelClaudeOpus5_6,
  	MaxTokens: 4096,
  	Messages: []anthropic.BetaMessageParam{
  		anthropic.NewBetaUserMessage(anthropic.NewBetaTextBlock("Chart our revenue by quarter.")),
  	},
  	MCPServers: []anthropic.BetaRequestMCPServerURLDefinitionParam{
  		{
  			URL:                "https://example-server.modelcontextprotocol.io/sse",
  			Name:               "example-mcp",
  			AuthorizationToken: anthropic.String("YOUR_TOKEN"),
  		},
  	},
  	Tools: []anthropic.BetaToolUnionParam{
  		{OfMCPToolset: &anthropic.BetaMCPToolsetParam{
  			MCPServerName: "example-mcp",
  		}},
  	},
  	Betas: []anthropic.AnthropicBeta{anthropic.AnthropicBetaMCPClient2026_11_21},
  })
  if err != nil {
  	log.Fatal(err)
  }
  fmt.Println(response.RawJSON())
  ```
</CodeGroup>

The response can start with [`mcp_tool_listing` blocks](https://platform.claude.com/docs/en/agents-and-tools/mcp-connector?sdk_languages=go#pin-mcp-tool-list), so find the `mcp_tool_result` block by its `type`. Each image in its `content` is a base64 `image` block:

```json
{
  "type": "mcp_tool_result",
  "tool_use_id": "mcptoolu_014Q35RayjACSWkSj4X2yov1",
  "is_error": false,
  "content": [
    {
      "type": "text",
      "text": "Revenue by quarter"
    },
    {
      "type": "image",
      "source": {
        "type": "base64",
        "media_type": "image/png",
        "data": "iVBORw0KGgoAAAANSUhEUgAA..."
      }
    }
  ]
}
```

### Continue a conversation that has images

Send the assistant message back unchanged and keep sending `mcp-client-2026-11-21`. With any other `mcp-client` header, a request that has an image in an `mcp_tool_result` block returns a 400 error.

Images you send back count toward the request’s [image limits](https://platform.claude.com/docs/en/build-with-claude/vision?sdk_languages=go#image-limits-and-costs).

### Handle images that the API leaves out

When the API leaves an image out, you and Claude get a `text` block in its place, and the response continues. The block says that an image was left out, but its wording can change. Check each block’s `type` before you read it as an image.

The API always leaves images out in these cases:

* The request doesn’t send `mcp-client-2026-11-21`.
* The tool reports an error.
* You use Claude Mythos Preview or a Claude 4.7 or earlier model.
* You use a Microsoft Foundry deployment [hosted on Azure](https://platform.claude.com/docs/en/build-with-claude/claude-in-microsoft-foundry?sdk_languages=go#hosting-options).

It can also leave them out in cases such as these:

* The image is animated, very small, or in a format other than JPEG, PNG, GIF, or WebP.
* The images are too large, or there are too many.
* The tool returns the image after a [fallback model](https://platform.claude.com/docs/en/build-with-claude/refusals-and-fallback/server-side-fallback?sdk_languages=go) takes over.
* The request turns on [tool result clearing](https://platform.claude.com/docs/en/build-with-claude/context-editing?sdk_languages=go#tool-result-clearing).
* The request includes a tool or MCP server that the API recognizes as a health or finance service.
* Your organization or workspace uses [customer-managed encryption keys](https://platform.claude.com/docs/en/manage-claude/cmek?sdk_languages=go), [Access Transparency](https://platform.claude.com/docs/en/manage-claude/access-transparency?sdk_languages=go), or [zero data retention](https://platform.claude.com/docs/en/manage-claude/api-and-data-retention?sdk_languages=go).

## Multiple MCP servers

You can connect to multiple MCP servers by including multiple server definitions in `mcp_servers` and a corresponding MCPToolset for each in the `tools` array:

```json
{
  "model": "claude-opus-5-6",
  "max_tokens": 1000,
  "messages": [
    {
      "role": "user",
      "content": "Use tools from both mcp-server-1 and mcp-server-2 to complete this task"
    }
  ],
  "mcp_servers": [
    {
      "type": "url",
      "url": "https://mcp.example1.com/sse",
      "name": "mcp-server-1",
      "authorization_token": "TOKEN1"
    },
    {
      "type": "url",
      "url": "https://mcp.example2.com/sse",
      "name": "mcp-server-2",
      "authorization_token": "TOKEN2"
    }
  ],
  "tools": [
    {
      "type": "mcp_toolset",
      "mcp_server_name": "mcp-server-1"
    },
    {
      "type": "mcp_toolset",
      "mcp_server_name": "mcp-server-2",
      "default_config": {
        "defer_loading": true
      }
    }
  ]
}
```

With many tools available, Claude selects based on tool names and descriptions. Clear, specific tool descriptions improve selection accuracy. For large tool sets (dozens of tools across several servers), consider enabling [`defer_loading`](https://platform.claude.com/docs/en/agents-and-tools/mcp-connector?sdk_languages=go#tool-configuration-options) with the [Tool search tool](https://platform.claude.com/docs/en/agents-and-tools/tool-use/tool-search-tool?sdk_languages=go) so only relevant tools are surfaced for each query.

## Authentication

For MCP servers that require OAuth authentication, you need an access token. The MCP connector beta supports passing an `authorization_token` parameter in the MCP server definition. Complete the OAuth flow to get the token before you call the API. Refresh the token as needed.

### Obtaining an access token for testing

The MCP inspector can guide you through the process of obtaining an access token for testing purposes.

1. Run the inspector with the following command. You need Node.js installed on your machine.

   ```bash
   npx @modelcontextprotocol/inspector
   ```

2. In the sidebar on the left, for **Transport type**, select either **SSE** or **Streamable HTTP**.

3. Enter the URL of the MCP server.

4. In the right area, click **Open Auth Settings** after **Need to configure authentication?**.

5. Click **Quick OAuth Flow** and authorize on the OAuth screen.

6. Follow the steps in the **OAuth Flow Progress** section of the inspector and click **Continue** until you reach **Authentication complete**.

7. Copy the `access_token` value.

8. Paste it into the `authorization_token` field in your MCP server configuration.

### Using the access token

Once you’ve obtained an access token, you can use it in your MCP server configuration:

```json
{
  "mcp_servers": [
    {
      "type": "url",
      "url": "https://example-server.modelcontextprotocol.io/sse",
      "name": "authenticated-server",
      "authorization_token": "YOUR_ACCESS_TOKEN_HERE"
    }
  ]
}
```

For detailed explanations of the OAuth flow, refer to the [Authorization section](https://modelcontextprotocol.io/specification/2025-11-25/basic/authorization) in the MCP specification.

## Client-side MCP helpers

If you manage your own MCP client connection (for example, with local stdio servers, MCP prompts, or MCP resources), the SDK provides helper functions that convert between MCP types and Claude API types. This eliminates manual conversion code when using an MCP SDK for your language (for example, the [TypeScript MCP SDK](https://github.com/modelcontextprotocol/typescript-sdk)) alongside the Anthropic SDK.

<Note>
  Use the [`mcp_servers` API parameter](https://platform.claude.com/docs/en/agents-and-tools/mcp-connector?sdk_languages=go#using-the-mcp-connector-in-the-messages-api) when you have remote servers accessible by URL and only need tool support. Use the client-side helpers when you need local servers, prompts, resources, or more control over the connection with the base SDK.
</Note>

### Installation

Install both the Anthropic SDK and the MCP SDK:

<Tabs>
  <Tab title="Go">
    The helpers live in the `mcp` subpackage of the Go SDK, which builds on the [MCP Go SDK](https://github.com/modelcontextprotocol/go-sdk):

    ```bash
    go get github.com/anthropics/anthropic-sdk-go/v2/mcp
    ```
  </Tab>
</Tabs>

### Available helpers

Import the helpers for your language:

<CodeGroup exclude="shell">
  ```go Go
  import (
  	"github.com/anthropics/anthropic-sdk-go/v2/mcp"
  )
  ```
</CodeGroup>

| Helper | Description |
| ----- | ----- |
| `mcp.NewBetaTools(tools, session)` (go: `mcp.NewBetaTools(tools, session)`) | Converts MCP tools to Claude API tools for use with `client.Beta.Messages.NewToolRunner()` (go: `client.Beta.Messages.NewToolRunner()`) |
| `mcp.ToMessage(message)` (go: `mcp.ToMessage(message)`) | Converts MCP prompt messages to Claude API message format |
| `mcp.ResourceToBlock(resource)` (go: `mcp.ResourceToBlock(resource)`) | Converts an MCP resource to a Claude API content block |
| `mcp.ResourceToFile(resource)` (go: `mcp.ResourceToFile(resource)`) | Converts an MCP resource to a file object for upload |

### Use MCP tools

Convert MCP tools for use with the SDK’s [tool runner](https://platform.claude.com/docs/en/agents-and-tools/tool-use/tool-runner?sdk_languages=go), which handles tool execution automatically:

<CodeGroup exclude="shell">
  ```go Go
  import (
  	// ...

  	// ...
  	"github.com/anthropics/anthropic-sdk-go/v2/mcp"
  	mcpsdk "github.com/modelcontextprotocol/go-sdk/mcp"
  )

  func main() {
  	client := anthropic.NewClient()
  	ctx := context.Background()

  	// Connect to an MCP server
  	mcpClient := mcpsdk.NewClient(&mcpsdk.Implementation{Name: "my-client", Version: "1.0.0"}, nil)
  	session, err := mcpClient.Connect(ctx, &mcpsdk.CommandTransport{Command: exec.Command("mcp-server")}, nil)
  	if err != nil {
  		log.Fatal(err)
  	}
  	defer session.Close()

  	// List tools and convert them for the Claude API
  	toolsResult, err := session.ListTools(ctx, nil)
  	if err != nil {
  		log.Fatal(err)
  	}
  	betaTools, err := mcp.NewBetaTools(toolsResult.Tools, session)
  	if err != nil {
  		log.Fatal(err)
  	}

  	runner := client.Beta.Messages.NewToolRunner(betaTools, anthropic.BetaToolRunnerParams{
  		BetaMessageNewParams: anthropic.BetaMessageNewParams{
  			Model:     anthropic.ModelClaudeOpus5_6,
  			MaxTokens: 1024,
  			Messages: []anthropic.BetaMessageParam{
  				anthropic.NewBetaUserMessage(anthropic.NewBetaTextBlock("What tools do you have available?")),
  			},
  		},
  	})

  	finalMessage, err := runner.RunToCompletion(ctx)
  	if err != nil {
  		log.Fatal(err)
  	}
  	fmt.Println(finalMessage.RawJSON())
  }
  ```
</CodeGroup>

### Use MCP prompts

Convert MCP prompt messages into Claude API message format:

<CodeGroup exclude="shell">
  ```go Go
  prompt, err := session.GetPrompt(ctx, &mcpsdk.GetPromptParams{Name: "my-prompt"})
  if err != nil {
  	log.Fatal(err)
  }

  messages := make([]anthropic.BetaMessageParam, 0, len(prompt.Messages))
  for _, promptMessage := range prompt.Messages {
  	message, err := mcp.ToMessage(promptMessage)
  	if err != nil {
  		log.Fatal(err)
  	}
  	messages = append(messages, message)
  }

  response, err := client.Beta.Messages.New(ctx, anthropic.BetaMessageNewParams{
  	Model:     anthropic.ModelClaudeOpus5_6,
  	MaxTokens: 1024,
  	Messages:  messages,
  })
  if err != nil {
  	log.Fatal(err)
  }
  fmt.Println(response.RawJSON())
  ```
</CodeGroup>

### Use MCP resources

Convert MCP resources into content blocks to include in messages, or into file objects for upload:

<CodeGroup exclude="shell">
  ```go Go
  // As a content block in a message
  resource, err := session.ReadResource(ctx, &mcpsdk.ReadResourceParams{URI: "file:///path/to/doc.txt"})
  if err != nil {
  	log.Fatal(err)
  }
  block, err := mcp.ResourceToBlock(resource)
  if err != nil {
  	log.Fatal(err)
  }

  response, err := client.Beta.Messages.New(ctx, anthropic.BetaMessageNewParams{
  	Model:     anthropic.ModelClaudeOpus5_6,
  	MaxTokens: 1024,
  	Messages: []anthropic.BetaMessageParam{
  		anthropic.NewBetaUserMessage(
  			// ResourceToBlock returns the tool-result content union; message
  			// content is a separate union type, so re-wrap the shared variants
  			// (mcp.ToMessage does the same internally).
  			anthropic.BetaContentBlockParamUnion{
  				OfText:     block.OfText,
  				OfImage:    block.OfImage,
  				OfDocument: block.OfDocument,
  			},
  			anthropic.NewBetaTextBlock("Summarize this document"),
  		),
  	},
  })
  if err != nil {
  	log.Fatal(err)
  }
  fmt.Println(response.RawJSON())

  // As a file upload
  fileResult, err := session.ReadResource(ctx, &mcpsdk.ReadResourceParams{URI: "file:///path/to/data.json"})
  if err != nil {
  	log.Fatal(err)
  }
  fileReader, err := mcp.ResourceToFile(fileResult)
  if err != nil {
  	log.Fatal(err)
  }
  uploaded, err := client.Files.Upload(ctx, anthropic.FileUploadParams{File: fileReader})
  if err != nil {
  	log.Fatal(err)
  }
  fmt.Println(uploaded.ID)
  ```
</CodeGroup>

### Error handling

The conversion functions fail with `UnsupportedValueError` (go: `UnsupportedValueError`) if an MCP value isn’t supported by the Claude API (thrown, or in Go returned as an error). This can occur with unsupported content types, MIME types, or resource links (resolve resource links with your MCP client before converting).

## Batch requests

You can include `mcp_servers` in [Message Batches API](https://platform.claude.com/docs/en/build-with-claude/batch-processing?sdk_languages=go) requests. MCP tool calls through the Batches API are priced the same as those in regular Messages API requests.

## Turn off the MCP connector for your organization

An organization admin can turn off **Allow access to the MCP connector** on the [**Capabilities**](https://platform.claude.com/settings/capabilities) page of the Claude Console. The setting is on by default, and a change can take up to an hour to apply. With the setting off:

* A Messages API request that includes `mcp_servers` fails with the error code `organization_mcp_servers_disabled`.
* In a message batch, each request that includes `mcp_servers` gets an `errored` result.
* In Claude Managed Agents, [sessions can’t use MCP servers](https://platform.claude.com/docs/en/managed-agents/mcp-connector?sdk_languages=go#when-your-organization-turns-off-the-mcp-connector).

The setting is available only on the Claude API, Claude Platform on AWS, and Claude Models on Google Cloud (Anthropic managed).

The setting doesn’t affect MCP clients that you run yourself. To keep using MCP tools, you can run your own client with the [client-side MCP helpers](https://platform.claude.com/docs/en/agents-and-tools/mcp-connector?sdk_languages=go#client-side-mcp-helpers).

## Data retention

The MCP connector is not covered by ZDR arrangements. Data exchanged with MCP servers, including tool definitions and execution results, is retained according to Anthropic’s standard data retention policy.

## Migration guide

If you’re using the deprecated `mcp-client-2025-04-04` beta header, follow this guide to migrate to `mcp-client-2025-11-20`.

### Key changes

1. **New beta header:** Change from `mcp-client-2025-04-04` to `mcp-client-2025-11-20`.
2. **Tool configuration moved:** Tool configuration now lives in the `tools` array as MCPToolset objects, not in the MCP server definition.
3. **More flexible configuration:** The new pattern supports allowlisting, denylisting, and per-tool configuration.

### Migration steps

**Before (deprecated):**

```json
{
  "model": "claude-opus-5-6",
  "max_tokens": 1000,
  "messages": [
    // ...
  ],
  "mcp_servers": [
    {
      "type": "url",
      "url": "https://mcp.example.com/sse",
      "name": "example-mcp",
      "authorization_token": "YOUR_TOKEN",
      "tool_configuration": {
        "enabled": true,
        "allowed_tools": ["tool1", "tool2"]
      }
    }
  ]
}
```

**After (current):**

```json
{
  "model": "claude-opus-5-6",
  "max_tokens": 1000,
  "messages": [
    // ...
  ],
  "mcp_servers": [
    {
      "type": "url",
      "url": "https://mcp.example.com/sse",
      "name": "example-mcp",
      "authorization_token": "YOUR_TOKEN"
    }
  ],
  "tools": [
    {
      "type": "mcp_toolset",
      "mcp_server_name": "example-mcp",
      "default_config": {
        "enabled": false
      },
      "configs": {
        "tool1": {
          "enabled": true
        },
        "tool2": {
          "enabled": true
        }
      }
    }
  ]
}
```

### Common migration patterns

| Old pattern | New pattern |
| ----- | ----- |
| No `tool_configuration` (all tools enabled) | MCPToolset with no `default_config` or `configs` |
| `tool_configuration.enabled: false` | MCPToolset with `default_config.enabled: false` |
| `tool_configuration.allowed_tools: [...]` | MCPToolset with `default_config.enabled: false` and specific tools enabled in `configs` |

## Deprecated version: mcp-client-2025-04-04

<Warning>
  This version is deprecated. Migrate to `mcp-client-2025-11-20` using the preceding [migration guide](https://platform.claude.com/docs/en/agents-and-tools/mcp-connector?sdk_languages=go#migration-guide).
</Warning>

The previous version of the MCP connector included tool configuration directly in the MCP server definition:

```json
{
  "mcp_servers": [
    {
      "type": "url",
      "url": "https://example-server.modelcontextprotocol.io/sse",
      "name": "example-mcp",
      "authorization_token": "YOUR_TOKEN",
      "tool_configuration": {
        "enabled": true,
        "allowed_tools": ["example_tool_1", "example_tool_2"]
      }
    }
  ]
}
```

### Deprecated field descriptions

| Property | Type | Description |
| ----- | ----- | ----- |
| `tool_configuration` | object | **Deprecated:** Use MCPToolset in the `tools` array instead |
| `tool_configuration.enabled` | boolean | **Deprecated:** Use `default_config.enabled` in MCPToolset |
| `tool_configuration.allowed_tools` | array | **Deprecated:** Use allowlist pattern with `configs` in MCPToolset |

## Availability

MCP connector is in beta on every model.

### API support

* **[Messages API](https://platform.claude.com/docs/en/build-with-claude/working-with-messages?sdk_languages=go)**: Pass `mcp_servers` and a matching `mcp_toolset` in `tools` on each request. For OAuth servers you get and refresh the access token yourself and pass it as `authorization_token`.
* **[Managed Agents](https://platform.claude.com/docs/en/managed-agents/overview?sdk_languages=go)**: Declare MCP servers on the agent. Each session supplies credentials by referencing a vault, so secrets stay out of the agent definition.

#### Claude API, [Claude Platform on AWS](https://platform.claude.com/docs/en/build-with-claude/claude-platform-on-aws?sdk_languages=go), [Claude Models on Google Cloud (Anthropic managed)](https://platform.claude.com/docs/en/build-with-claude/claude-models-on-google-cloud/anthropic-managed?sdk_languages=go)

| API | Status | Models |
| ----- | ----- | ----- |
| [Messages API](https://platform.claude.com/docs/en/build-with-claude/working-with-messages?sdk_languages=go) | Beta | [All models](https://platform.claude.com/docs/en/models/overview?sdk_languages=go) |
| [Managed Agents](https://platform.claude.com/docs/en/managed-agents/overview?sdk_languages=go) | Beta | All models |

#### [Microsoft Foundry](https://platform.claude.com/docs/en/build-with-claude/claude-in-microsoft-foundry?sdk_languages=go)

| API | Status | Models |
| ----- | ----- | ----- |
| [Messages API](https://platform.claude.com/docs/en/build-with-claude/working-with-messages?sdk_languages=go) | Beta | All models |

### Required beta headers

[Beta headers overview](https://platform.claude.com/docs/en/api/beta-headers?sdk_languages=go)

Beta headers allow you to access experimental features and new model capabilities before they become part of the standard API.

| Header | APIs | Cloud platforms |
| ----- | ----- | ----- |
| `mcp-client-2026-11-21` or `mcp-client-2026-09-15` or `mcp-client-2025-11-20` | [Messages API](https://platform.claude.com/docs/en/build-with-claude/working-with-messages?sdk_languages=go) | Claude API, Claude Models on Google Cloud (Anthropic managed) |
| `mcp-client-2026-11-21` or `mcp-client-2025-11-20` | [Messages API](https://platform.claude.com/docs/en/build-with-claude/working-with-messages?sdk_languages=go) | Claude Platform on AWS, Microsoft Foundry |

### Data handling

[Data handling overview](https://platform.claude.com/docs/en/manage-claude/api-and-data-retention?sdk_languages=go#feature-eligibility)

| Item | Zero data retention | HIPAA |
| ----- | ----- | ----- |
| Status | Not eligible | Not eligible |
| Details | Data retained according to standard policy. [Learn more](https://platform.claude.com/docs/en/agents-and-tools/mcp-connector?sdk_languages=go#data-retention) | — |

Applicable endpoints:

* `/v1/messages` with `mcp_servers`
