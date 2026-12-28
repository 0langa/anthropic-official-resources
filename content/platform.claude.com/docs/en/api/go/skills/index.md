---
title: Skills
url: https://platform.claude.com/docs/en/api/go/skills
---

# Skills

## Create Skill

`client.Skills.New(ctx, params) (*Skill, error)`

**POST** `/v1/skills`

Create Skill

### Parameters

- `params SkillNewParams`

  - `Files []Reader`

    Files to upload for the skill.

    All files must be in the same top-level directory and must include a SKILL.md file at the root of that directory.

  - `DisplayName param.Opt[string] Optional`

    Human-readable, single-line label for the Skill. Maximum 255 characters.
    Always set: derived from the SKILL.md frontmatter `name` when omitted at
    creation. Not unique.

  - `WorkspaceID param.Opt[string] Optional` (header parameter)

    Optional header to select the Workspace for this request. The value is a Workspace ID (for example, `wrkspc_011CZkZaBF1tNoB5wlCeusgy`).

    Only needed for credentials that can act on more than one Workspace. A credential that belongs to a specific Workspace may omit it; if sent, it must match that Workspace.

### Returns

- `type Skill`

  - `Type Skill`

    Object type.

    For Skills, this is always `"skill"`.

    default: skill

  - `ID string`

    Unique identifier for the skill.

    The format and length of IDs may change over time.

  - `CreatedAt Time`

    ISO 8601 timestamp of when the skill was created.

    format: date-time

  - `DisplayName string`

    Human-readable, single-line label for the Skill. Maximum 255 characters.
    Always set: derived from the SKILL.md frontmatter `name` when omitted at
    creation. Not unique.

  - `LatestVersionID string`

    ID of the newest Skill Version — what `latest` references resolve to. Always set: a Skill holds at least one version.

  - `Source SkillSource`

    Where the Skill comes from.

    Possible values:

    * `"custom"`: authored by the platform user; private to their workspace
    * `"anthropic"`: published by Anthropic; shared and read-only
    * `"anthropic_example"`: Anthropic-published sample Skill
    * `"plugin"`: resolved from an installed plugin

    - `Type SkillSourceType`

      Where the Skill comes from.

      Possible values:

      * `"custom"`: authored by the platform user; private to their workspace
      * `"anthropic"`: published by Anthropic; shared and read-only
      * `"anthropic_example"`: Anthropic-published sample Skill
      * `"plugin"`: resolved from an installed plugin

      - `const SkillSourceTypeCustom SkillSourceType = "custom"`

      - `const SkillSourceTypeAnthropic SkillSourceType = "anthropic"`

      - `const SkillSourceTypeAnthropicExample SkillSourceType = "anthropic_example"`

      - `const SkillSourceTypePlugin SkillSourceType = "plugin"`

  - `UpdatedAt Time`

    ISO 8601 timestamp of when the skill was last updated.

    format: date-time

### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=go).

- `ErrorCodeClaudeCodeKeyCreatorNotMember` (HTTP status 400, error code `claude_code_key_creator_not_member`)

  The API key belongs to the Claude Code workspace, and the user who created it is no longer a member of the organization or of that workspace.

- `ErrorCodeCMEKKeyDisabled` (HTTP status 400, error code `cmek_key_disabled`)

  The workspace's customer-managed encryption key is disabled or revoked. Re-enable the key, then retry.

- `ErrorCodeCMEKKeyNetworkBlocked` (HTTP status 400, error code `cmek_key_network_blocked`)

  The key management service's network access controls blocked the request to the workspace's customer-managed encryption key. The key itself may be healthy.

- `ErrorCodeOrganizationOnHold` (HTTP status 400, error code `organization_on_hold`)

  Anthropic has disabled the organization for trust and safety reasons. An organization disabled for any other reason, such as billing, does not get this code. `appeal_url`, when present, is where the organization can appeal.

- `ErrorCodeStorageQuotaExceeded` (HTTP status 400, error code `storage_quota_exceeded`)

  The organization's file storage quota is exhausted. Delete files to free up space, then retry the upload.

- `ErrorCodeCMEKContextUnavailable` (HTTP status 503, error code `cmek_context_unavailable`)

  The workspace's encryption settings could not be read, so the request was refused. Retry in a few minutes.

### Example

```go
package main

import (
	"bytes"
	"context"
	"fmt"
	"io"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/option"
)

func main() {
	client := anthropic.NewClient(
		option.WithAPIKey("my-anthropic-api-key"),
	)
	skill, err := client.Skills.New(context.TODO(), anthropic.SkillNewParams{
		Files: []io.Reader{io.Reader(bytes.NewBuffer([]byte("Example data")))},
	})
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", skill.ID)
}
```

#### Response (200)

```json
{
  "id": "skill_01JAbcdefghijklmnopqrstuvw",
  "created_at": "2024-10-30T23:58:27.427722Z",
  "display_name": "display_name",
  "latest_version_id": "latest_version_id",
  "source": {
    "type": "custom"
  },
  "type": "skill",
  "updated_at": "2024-10-30T23:58:27.427722Z"
}
```

### Example (Claude Platform on AWS)

```go
package main

import (
	"bytes"
	"context"
	"fmt"
	"io"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/aws"
)

func main() {
	client, err := aws.NewClient(context.TODO(), aws.ClientConfig{})
	if err != nil {
		panic(err.Error())
	}
	skill, err := client.Skills.New(context.TODO(), anthropic.SkillNewParams{
		Files: []io.Reader{io.Reader(bytes.NewBuffer([]byte("Example data")))},
	})
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", skill.ID)
}
```

### Example (Google Cloud, Anthropic managed)

```go
package main

import (
	"bytes"
	"context"
	"fmt"
	"io"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/googlecloud"
)

func main() {
	client, err := googlecloud.NewClient(context.TODO(), googlecloud.ClientConfig{})
	if err != nil {
		panic(err.Error())
	}
	skill, err := client.Skills.New(context.TODO(), anthropic.SkillNewParams{
		Files: []io.Reader{io.Reader(bytes.NewBuffer([]byte("Example data")))},
	})
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", skill.ID)
}
```

### Example (Microsoft Foundry)

```go
package main

import (
	"bytes"
	"context"
	"fmt"
	"io"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/foundry"
)

func main() {
	client, err := foundry.NewClient(foundry.ClientConfig{})
	if err != nil {
		panic(err.Error())
	}
	skill, err := client.Skills.New(context.TODO(), anthropic.SkillNewParams{
		Files: []io.Reader{io.Reader(bytes.NewBuffer([]byte("Example data")))},
	})
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", skill.ID)
}
```

## List Skills

`client.Skills.List(ctx, params) (*PageCursor[Skill], error)`

**GET** `/v1/skills`

List Skills

### Parameters

- `params SkillListParams`

  - `Limit param.Opt[int64] Optional` (query parameter)

    Number of results to return per page.

    Ranges from `1` to `1000`. Defaults to `20`.

    minimum: 1, maximum: 1000

  - `Page param.Opt[string] Optional` (query parameter)

    Pagination token for fetching a specific page of results.

    Pass the value from a previous response's `next_page` field to get the next page of results.

  - `Source param.Opt[string] Optional` (query parameter)

    Filter skills by source.

    If provided, only skills from the specified source will be returned:

    * `"custom"`: only return user-created skills
    * `"anthropic"`: only return Anthropic-created skills

  - `WorkspaceID param.Opt[string] Optional` (header parameter)

    Optional header to select the Workspace for this request. The value is a Workspace ID (for example, `wrkspc_011CZkZaBF1tNoB5wlCeusgy`).

    Only needed for credentials that can act on more than one Workspace. A credential that belongs to a specific Workspace may omit it; if sent, it must match that Workspace.

### Returns

- `type Skill`

  - `Type Skill`

    Object type.

    For Skills, this is always `"skill"`.

    default: skill

  - `ID string`

    Unique identifier for the skill.

    The format and length of IDs may change over time.

  - `CreatedAt Time`

    ISO 8601 timestamp of when the skill was created.

    format: date-time

  - `DisplayName string`

    Human-readable, single-line label for the Skill. Maximum 255 characters.
    Always set: derived from the SKILL.md frontmatter `name` when omitted at
    creation. Not unique.

  - `LatestVersionID string`

    ID of the newest Skill Version — what `latest` references resolve to. Always set: a Skill holds at least one version.

  - `Source SkillSource`

    Where the Skill comes from.

    Possible values:

    * `"custom"`: authored by the platform user; private to their workspace
    * `"anthropic"`: published by Anthropic; shared and read-only
    * `"anthropic_example"`: Anthropic-published sample Skill
    * `"plugin"`: resolved from an installed plugin

    - `Type SkillSourceType`

      Where the Skill comes from.

      Possible values:

      * `"custom"`: authored by the platform user; private to their workspace
      * `"anthropic"`: published by Anthropic; shared and read-only
      * `"anthropic_example"`: Anthropic-published sample Skill
      * `"plugin"`: resolved from an installed plugin

      - `const SkillSourceTypeCustom SkillSourceType = "custom"`

      - `const SkillSourceTypeAnthropic SkillSourceType = "anthropic"`

      - `const SkillSourceTypeAnthropicExample SkillSourceType = "anthropic_example"`

      - `const SkillSourceTypePlugin SkillSourceType = "plugin"`

  - `UpdatedAt Time`

    ISO 8601 timestamp of when the skill was last updated.

    format: date-time

### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=go).

- `ErrorCodeClaudeCodeKeyCreatorNotMember` (HTTP status 400, error code `claude_code_key_creator_not_member`)

  The API key belongs to the Claude Code workspace, and the user who created it is no longer a member of the organization or of that workspace.

- `ErrorCodeOrganizationOnHold` (HTTP status 400, error code `organization_on_hold`)

  Anthropic has disabled the organization for trust and safety reasons. An organization disabled for any other reason, such as billing, does not get this code. `appeal_url`, when present, is where the organization can appeal.

### Example

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/option"
)

func main() {
	client := anthropic.NewClient(
		option.WithAPIKey("my-anthropic-api-key"),
	)
	page, err := client.Skills.List(context.TODO(), anthropic.SkillListParams{})
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", page)
}
```

#### Response (200)

```json
{
  "data": [
    {
      "id": "skill_01JAbcdefghijklmnopqrstuvw",
      "created_at": "2024-10-30T23:58:27.427722Z",
      "display_name": "display_name",
      "latest_version_id": "latest_version_id",
      "source": {
        "type": "custom"
      },
      "type": "skill",
      "updated_at": "2024-10-30T23:58:27.427722Z"
    }
  ],
  "next_page": "next_page"
}
```

### Example (Claude Platform on AWS)

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/aws"
)

func main() {
	client, err := aws.NewClient(context.TODO(), aws.ClientConfig{})
	if err != nil {
		panic(err.Error())
	}
	page, err := client.Skills.List(context.TODO(), anthropic.SkillListParams{})
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", page)
}
```

### Example (Google Cloud, Anthropic managed)

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/googlecloud"
)

func main() {
	client, err := googlecloud.NewClient(context.TODO(), googlecloud.ClientConfig{})
	if err != nil {
		panic(err.Error())
	}
	page, err := client.Skills.List(context.TODO(), anthropic.SkillListParams{})
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", page)
}
```

### Example (Microsoft Foundry)

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/foundry"
)

func main() {
	client, err := foundry.NewClient(foundry.ClientConfig{})
	if err != nil {
		panic(err.Error())
	}
	page, err := client.Skills.List(context.TODO(), anthropic.SkillListParams{})
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", page)
}
```

## Get Skill

`client.Skills.Get(ctx, skillID, query) (*Skill, error)`

**GET** `/v1/skills/{skill_id}`

Get Skill

### Parameters

- `skillID string` (path parameter)

  Unique identifier for the skill.

  The format and length of IDs may change over time.

- `query SkillGetParams`

  - `WorkspaceID param.Opt[string] Optional` (header parameter)

    Optional header to select the Workspace for this request. The value is a Workspace ID (for example, `wrkspc_011CZkZaBF1tNoB5wlCeusgy`).

    Only needed for credentials that can act on more than one Workspace. A credential that belongs to a specific Workspace may omit it; if sent, it must match that Workspace.

### Returns

- `type Skill`

  - `Type Skill`

    Object type.

    For Skills, this is always `"skill"`.

    default: skill

  - `ID string`

    Unique identifier for the skill.

    The format and length of IDs may change over time.

  - `CreatedAt Time`

    ISO 8601 timestamp of when the skill was created.

    format: date-time

  - `DisplayName string`

    Human-readable, single-line label for the Skill. Maximum 255 characters.
    Always set: derived from the SKILL.md frontmatter `name` when omitted at
    creation. Not unique.

  - `LatestVersionID string`

    ID of the newest Skill Version — what `latest` references resolve to. Always set: a Skill holds at least one version.

  - `Source SkillSource`

    Where the Skill comes from.

    Possible values:

    * `"custom"`: authored by the platform user; private to their workspace
    * `"anthropic"`: published by Anthropic; shared and read-only
    * `"anthropic_example"`: Anthropic-published sample Skill
    * `"plugin"`: resolved from an installed plugin

    - `Type SkillSourceType`

      Where the Skill comes from.

      Possible values:

      * `"custom"`: authored by the platform user; private to their workspace
      * `"anthropic"`: published by Anthropic; shared and read-only
      * `"anthropic_example"`: Anthropic-published sample Skill
      * `"plugin"`: resolved from an installed plugin

      - `const SkillSourceTypeCustom SkillSourceType = "custom"`

      - `const SkillSourceTypeAnthropic SkillSourceType = "anthropic"`

      - `const SkillSourceTypeAnthropicExample SkillSourceType = "anthropic_example"`

      - `const SkillSourceTypePlugin SkillSourceType = "plugin"`

  - `UpdatedAt Time`

    ISO 8601 timestamp of when the skill was last updated.

    format: date-time

### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=go).

- `ErrorCodeClaudeCodeKeyCreatorNotMember` (HTTP status 400, error code `claude_code_key_creator_not_member`)

  The API key belongs to the Claude Code workspace, and the user who created it is no longer a member of the organization or of that workspace.

- `ErrorCodeOrganizationOnHold` (HTTP status 400, error code `organization_on_hold`)

  Anthropic has disabled the organization for trust and safety reasons. An organization disabled for any other reason, such as billing, does not get this code. `appeal_url`, when present, is where the organization can appeal.

### Example

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/option"
)

func main() {
	client := anthropic.NewClient(
		option.WithAPIKey("my-anthropic-api-key"),
	)
	skill, err := client.Skills.Get(
		context.TODO(),
		"skill_id",
		anthropic.SkillGetParams{},
	)
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", skill.ID)
}
```

#### Response (200)

```json
{
  "id": "skill_01JAbcdefghijklmnopqrstuvw",
  "created_at": "2024-10-30T23:58:27.427722Z",
  "display_name": "display_name",
  "latest_version_id": "latest_version_id",
  "source": {
    "type": "custom"
  },
  "type": "skill",
  "updated_at": "2024-10-30T23:58:27.427722Z"
}
```

### Example (Claude Platform on AWS)

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/aws"
)

func main() {
	client, err := aws.NewClient(context.TODO(), aws.ClientConfig{})
	if err != nil {
		panic(err.Error())
	}
	skill, err := client.Skills.Get(
		context.TODO(),
		"skill_id",
		anthropic.SkillGetParams{},
	)
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", skill.ID)
}
```

### Example (Google Cloud, Anthropic managed)

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/googlecloud"
)

func main() {
	client, err := googlecloud.NewClient(context.TODO(), googlecloud.ClientConfig{})
	if err != nil {
		panic(err.Error())
	}
	skill, err := client.Skills.Get(
		context.TODO(),
		"skill_id",
		anthropic.SkillGetParams{},
	)
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", skill.ID)
}
```

### Example (Microsoft Foundry)

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/foundry"
)

func main() {
	client, err := foundry.NewClient(foundry.ClientConfig{})
	if err != nil {
		panic(err.Error())
	}
	skill, err := client.Skills.Get(
		context.TODO(),
		"skill_id",
		anthropic.SkillGetParams{},
	)
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", skill.ID)
}
```

## Delete Skill

`client.Skills.Delete(ctx, skillID, body) (*DeletedSkill, error)`

**DELETE** `/v1/skills/{skill_id}`

Delete Skill

### Parameters

- `skillID string` (path parameter)

  Unique identifier for the skill.

  The format and length of IDs may change over time.

- `body SkillDeleteParams`

  - `WorkspaceID param.Opt[string] Optional` (header parameter)

    Optional header to select the Workspace for this request. The value is a Workspace ID (for example, `wrkspc_011CZkZaBF1tNoB5wlCeusgy`).

    Only needed for credentials that can act on more than one Workspace. A credential that belongs to a specific Workspace may omit it; if sent, it must match that Workspace.

### Returns

- `type DeletedSkill`

  - `Type SkillDeleted`

    Deleted object type.

    For Skills, this is always `"skill_deleted"`.

    default: skill_deleted

  - `SkillID string`

    ID of the deleted Skill.

  - `ID string`

    **Deprecated**: Use `skill_id` instead; `id` always has the same value.

    Unique identifier for the skill.

    The format and length of IDs may change over time.

### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=go).

- `ErrorCodeClaudeCodeKeyCreatorNotMember` (HTTP status 400, error code `claude_code_key_creator_not_member`)

  The API key belongs to the Claude Code workspace, and the user who created it is no longer a member of the organization or of that workspace.

- `ErrorCodeOrganizationOnHold` (HTTP status 400, error code `organization_on_hold`)

  Anthropic has disabled the organization for trust and safety reasons. An organization disabled for any other reason, such as billing, does not get this code. `appeal_url`, when present, is where the organization can appeal.

### Example

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/option"
)

func main() {
	client := anthropic.NewClient(
		option.WithAPIKey("my-anthropic-api-key"),
	)
	deletedSkill, err := client.Skills.Delete(
		context.TODO(),
		"skill_id",
		anthropic.SkillDeleteParams{},
	)
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", deletedSkill.ID)
}
```

#### Response (200)

```json
{
  "id": "skill_01JAbcdefghijklmnopqrstuvw",
  "skill_id": "skill_01JAbcdefghijklmnopqrstuvw",
  "type": "skill_deleted"
}
```

### Example (Claude Platform on AWS)

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/aws"
)

func main() {
	client, err := aws.NewClient(context.TODO(), aws.ClientConfig{})
	if err != nil {
		panic(err.Error())
	}
	deletedSkill, err := client.Skills.Delete(
		context.TODO(),
		"skill_id",
		anthropic.SkillDeleteParams{},
	)
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", deletedSkill.ID)
}
```

### Example (Google Cloud, Anthropic managed)

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/googlecloud"
)

func main() {
	client, err := googlecloud.NewClient(context.TODO(), googlecloud.ClientConfig{})
	if err != nil {
		panic(err.Error())
	}
	deletedSkill, err := client.Skills.Delete(
		context.TODO(),
		"skill_id",
		anthropic.SkillDeleteParams{},
	)
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", deletedSkill.ID)
}
```

### Example (Microsoft Foundry)

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/foundry"
)

func main() {
	client, err := foundry.NewClient(foundry.ClientConfig{})
	if err != nil {
		panic(err.Error())
	}
	deletedSkill, err := client.Skills.Delete(
		context.TODO(),
		"skill_id",
		anthropic.SkillDeleteParams{},
	)
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", deletedSkill.ID)
}
```

## Domain types

### Deleted Skill

- `type DeletedSkill`

  - `Type SkillDeleted`

    Deleted object type.

    For Skills, this is always `"skill_deleted"`.

    default: skill_deleted

  - `SkillID string`

    ID of the deleted Skill.

  - `ID string`

    **Deprecated**: Use `skill_id` instead; `id` always has the same value.

    Unique identifier for the skill.

    The format and length of IDs may change over time.

### Skill

- `type Skill`

  - `Type Skill`

    Object type.

    For Skills, this is always `"skill"`.

    default: skill

  - `ID string`

    Unique identifier for the skill.

    The format and length of IDs may change over time.

  - `CreatedAt Time`

    ISO 8601 timestamp of when the skill was created.

    format: date-time

  - `DisplayName string`

    Human-readable, single-line label for the Skill. Maximum 255 characters.
    Always set: derived from the SKILL.md frontmatter `name` when omitted at
    creation. Not unique.

  - `LatestVersionID string`

    ID of the newest Skill Version — what `latest` references resolve to. Always set: a Skill holds at least one version.

  - `Source SkillSource`

    Where the Skill comes from.

    Possible values:

    * `"custom"`: authored by the platform user; private to their workspace
    * `"anthropic"`: published by Anthropic; shared and read-only
    * `"anthropic_example"`: Anthropic-published sample Skill
    * `"plugin"`: resolved from an installed plugin

    - `Type SkillSourceType`

      Where the Skill comes from.

      Possible values:

      * `"custom"`: authored by the platform user; private to their workspace
      * `"anthropic"`: published by Anthropic; shared and read-only
      * `"anthropic_example"`: Anthropic-published sample Skill
      * `"plugin"`: resolved from an installed plugin

      - `const SkillSourceTypeCustom SkillSourceType = "custom"`

      - `const SkillSourceTypeAnthropic SkillSourceType = "anthropic"`

      - `const SkillSourceTypeAnthropicExample SkillSourceType = "anthropic_example"`

      - `const SkillSourceTypePlugin SkillSourceType = "plugin"`

  - `UpdatedAt Time`

    ISO 8601 timestamp of when the skill was last updated.

    format: date-time

### Skill Read Blocked Undecryptable Error Details

- `type SkillReadBlockedUndecryptableErrorDetails`

  - `ErrorCode SkillReadBlockedUndecryptableErrorCode`

### Skill Source

- `type SkillSource`

  - `Type SkillSourceType`

    Where the Skill comes from.

    Possible values:

    * `"custom"`: authored by the platform user; private to their workspace
    * `"anthropic"`: published by Anthropic; shared and read-only
    * `"anthropic_example"`: Anthropic-published sample Skill
    * `"plugin"`: resolved from an installed plugin

    - `const SkillSourceTypeCustom SkillSourceType = "custom"`

    - `const SkillSourceTypeAnthropic SkillSourceType = "anthropic"`

    - `const SkillSourceTypeAnthropicExample SkillSourceType = "anthropic_example"`

    - `const SkillSourceTypePlugin SkillSourceType = "plugin"`

## Errors

### ErrorCodeSkillReadBlockedUndecryptable

HTTP status 409, error code `skill_read_blocked_undecryptable`

- `const ErrorCodeSkillReadBlockedUndecryptable ErrorCode = "skill_read_blocked_undecryptable"`

  A custom skill the request names is stored under an encryption key state the workspace cannot currently decrypt.

## Skills › Versions

### Create Skill Version

`client.Skills.Versions.New(ctx, skillID, params) (*SkillVersion, error)`

**POST** `/v1/skills/{skill_id}/versions`

Create Skill Version

#### Parameters

- `skillID string` (path parameter)

  Unique identifier for the skill.

  The format and length of IDs may change over time.

- `params SkillVersionNewParams`

  - `Files []Reader`

    Files to upload for the skill.

    All files must be in the same top-level directory and must include a SKILL.md file at the root of that directory.

  - `WorkspaceID param.Opt[string] Optional` (header parameter)

    Optional header to select the Workspace for this request. The value is a Workspace ID (for example, `wrkspc_011CZkZaBF1tNoB5wlCeusgy`).

    Only needed for credentials that can act on more than one Workspace. A credential that belongs to a specific Workspace may omit it; if sent, it must match that Workspace.

#### Returns

- `type SkillVersion`

  - `Type SkillVersion`

    Object type.

    For Skill Versions, this is always `"skill_version"`.

    default: skill_version

  - `ID string`

    Unique identifier for this Skill Version. The id addresses the version in
    paths and pins it in references.

  - `CreatedAt Time`

    ISO 8601 timestamp of when the skill was created.

    format: date-time

  - `Description string`

    Description of the skill version.

    This is extracted from the SKILL.md file in the skill upload.

  - `Name string`

    The Skill's immutable kebab-case slug, set at creation from the first
    upload's SKILL.md frontmatter `name` (or its enclosing directory). Every
    later upload must resolve to the same value. Also the top-level directory
    of the Skill's mounted files and the base name of a downloaded archive.

  - `SkillID string`

    Unique identifier for the skill.

    The format and length of IDs may change over time.

#### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=go).

- `ErrorCodeClaudeCodeKeyCreatorNotMember` (HTTP status 400, error code `claude_code_key_creator_not_member`)

  The API key belongs to the Claude Code workspace, and the user who created it is no longer a member of the organization or of that workspace.

- `ErrorCodeCMEKKeyDisabled` (HTTP status 400, error code `cmek_key_disabled`)

  The workspace's customer-managed encryption key is disabled or revoked. Re-enable the key, then retry.

- `ErrorCodeCMEKKeyNetworkBlocked` (HTTP status 400, error code `cmek_key_network_blocked`)

  The key management service's network access controls blocked the request to the workspace's customer-managed encryption key. The key itself may be healthy.

- `ErrorCodeOrganizationOnHold` (HTTP status 400, error code `organization_on_hold`)

  Anthropic has disabled the organization for trust and safety reasons. An organization disabled for any other reason, such as billing, does not get this code. `appeal_url`, when present, is where the organization can appeal.

- `ErrorCodeStorageQuotaExceeded` (HTTP status 400, error code `storage_quota_exceeded`)

  The organization's file storage quota is exhausted. Delete files to free up space, then retry the upload.

- `ErrorCodeCMEKContextUnavailable` (HTTP status 503, error code `cmek_context_unavailable`)

  The workspace's encryption settings could not be read, so the request was refused. Retry in a few minutes.

#### Example

```go
package main

import (
	"bytes"
	"context"
	"fmt"
	"io"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/option"
)

func main() {
	client := anthropic.NewClient(
		option.WithAPIKey("my-anthropic-api-key"),
	)
	skillVersion, err := client.Skills.Versions.New(
		context.TODO(),
		"skill_id",
		anthropic.SkillVersionNewParams{
			Files: []io.Reader{io.Reader(bytes.NewBuffer([]byte("Example data")))},
		},
	)
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", skillVersion.ID)
}
```

##### Response (200)

```json
{
  "id": "id",
  "created_at": "2024-10-30T23:58:27.427722Z",
  "description": "description",
  "name": "name",
  "skill_id": "skill_01JAbcdefghijklmnopqrstuvw",
  "type": "skill_version"
}
```

#### Example (Claude Platform on AWS)

```go
package main

import (
	"bytes"
	"context"
	"fmt"
	"io"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/aws"
)

func main() {
	client, err := aws.NewClient(context.TODO(), aws.ClientConfig{})
	if err != nil {
		panic(err.Error())
	}
	skillVersion, err := client.Skills.Versions.New(
		context.TODO(),
		"skill_id",
		anthropic.SkillVersionNewParams{
			Files: []io.Reader{io.Reader(bytes.NewBuffer([]byte("Example data")))},
		},
	)
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", skillVersion.ID)
}
```

#### Example (Google Cloud, Anthropic managed)

```go
package main

import (
	"bytes"
	"context"
	"fmt"
	"io"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/googlecloud"
)

func main() {
	client, err := googlecloud.NewClient(context.TODO(), googlecloud.ClientConfig{})
	if err != nil {
		panic(err.Error())
	}
	skillVersion, err := client.Skills.Versions.New(
		context.TODO(),
		"skill_id",
		anthropic.SkillVersionNewParams{
			Files: []io.Reader{io.Reader(bytes.NewBuffer([]byte("Example data")))},
		},
	)
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", skillVersion.ID)
}
```

#### Example (Microsoft Foundry)

```go
package main

import (
	"bytes"
	"context"
	"fmt"
	"io"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/foundry"
)

func main() {
	client, err := foundry.NewClient(foundry.ClientConfig{})
	if err != nil {
		panic(err.Error())
	}
	skillVersion, err := client.Skills.Versions.New(
		context.TODO(),
		"skill_id",
		anthropic.SkillVersionNewParams{
			Files: []io.Reader{io.Reader(bytes.NewBuffer([]byte("Example data")))},
		},
	)
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", skillVersion.ID)
}
```

### List Skill Versions

`client.Skills.Versions.List(ctx, skillID, params) (*PageCursor[SkillVersion], error)`

**GET** `/v1/skills/{skill_id}/versions`

List Skill Versions

#### Parameters

- `skillID string` (path parameter)

  Unique identifier for the skill.

  The format and length of IDs may change over time.

- `params SkillVersionListParams`

  - `Limit param.Opt[int64] Optional` (query parameter)

    Number of results to return per page.

    Ranges from `1` to `1000`. Defaults to `20`.

    minimum: 1, maximum: 1000

  - `Page param.Opt[string] Optional` (query parameter)

    Optionally set to the `next_page` token from the previous response.

  - `WorkspaceID param.Opt[string] Optional` (header parameter)

    Optional header to select the Workspace for this request. The value is a Workspace ID (for example, `wrkspc_011CZkZaBF1tNoB5wlCeusgy`).

    Only needed for credentials that can act on more than one Workspace. A credential that belongs to a specific Workspace may omit it; if sent, it must match that Workspace.

#### Returns

- `type SkillVersion`

  - `Type SkillVersion`

    Object type.

    For Skill Versions, this is always `"skill_version"`.

    default: skill_version

  - `ID string`

    Unique identifier for this Skill Version. The id addresses the version in
    paths and pins it in references.

  - `CreatedAt Time`

    ISO 8601 timestamp of when the skill was created.

    format: date-time

  - `Description string`

    Description of the skill version.

    This is extracted from the SKILL.md file in the skill upload.

  - `Name string`

    The Skill's immutable kebab-case slug, set at creation from the first
    upload's SKILL.md frontmatter `name` (or its enclosing directory). Every
    later upload must resolve to the same value. Also the top-level directory
    of the Skill's mounted files and the base name of a downloaded archive.

  - `SkillID string`

    Unique identifier for the skill.

    The format and length of IDs may change over time.

#### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=go).

- `ErrorCodeClaudeCodeKeyCreatorNotMember` (HTTP status 400, error code `claude_code_key_creator_not_member`)

  The API key belongs to the Claude Code workspace, and the user who created it is no longer a member of the organization or of that workspace.

- `ErrorCodeOrganizationOnHold` (HTTP status 400, error code `organization_on_hold`)

  Anthropic has disabled the organization for trust and safety reasons. An organization disabled for any other reason, such as billing, does not get this code. `appeal_url`, when present, is where the organization can appeal.

#### Example

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/option"
)

func main() {
	client := anthropic.NewClient(
		option.WithAPIKey("my-anthropic-api-key"),
	)
	page, err := client.Skills.Versions.List(
		context.TODO(),
		"skill_id",
		anthropic.SkillVersionListParams{},
	)
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", page)
}
```

##### Response (200)

```json
{
  "data": [
    {
      "id": "id",
      "created_at": "2024-10-30T23:58:27.427722Z",
      "description": "description",
      "name": "name",
      "skill_id": "skill_01JAbcdefghijklmnopqrstuvw",
      "type": "skill_version"
    }
  ],
  "next_page": "next_page"
}
```

#### Example (Claude Platform on AWS)

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/aws"
)

func main() {
	client, err := aws.NewClient(context.TODO(), aws.ClientConfig{})
	if err != nil {
		panic(err.Error())
	}
	page, err := client.Skills.Versions.List(
		context.TODO(),
		"skill_id",
		anthropic.SkillVersionListParams{},
	)
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", page)
}
```

#### Example (Google Cloud, Anthropic managed)

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/googlecloud"
)

func main() {
	client, err := googlecloud.NewClient(context.TODO(), googlecloud.ClientConfig{})
	if err != nil {
		panic(err.Error())
	}
	page, err := client.Skills.Versions.List(
		context.TODO(),
		"skill_id",
		anthropic.SkillVersionListParams{},
	)
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", page)
}
```

#### Example (Microsoft Foundry)

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/foundry"
)

func main() {
	client, err := foundry.NewClient(foundry.ClientConfig{})
	if err != nil {
		panic(err.Error())
	}
	page, err := client.Skills.Versions.List(
		context.TODO(),
		"skill_id",
		anthropic.SkillVersionListParams{},
	)
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", page)
}
```

### Get Skill Version

`client.Skills.Versions.Get(ctx, version, params) (*SkillVersion, error)`

**GET** `/v1/skills/{skill_id}/versions/{version}`

Get Skill Version

#### Parameters

- `version string` (path parameter)

  Identifies the skill version: a version ID, or the literal `latest` for the skill's most recent version.

  Requests carrying the `skills-2025-10-02` beta header address versions by their Unix epoch timestamp instead (e.g., "1759178010641129").

- `params SkillVersionGetParams`

  - `SkillID string` (path parameter)

    Unique identifier for the skill.

    The format and length of IDs may change over time.

  - `WorkspaceID param.Opt[string] Optional` (header parameter)

    Optional header to select the Workspace for this request. The value is a Workspace ID (for example, `wrkspc_011CZkZaBF1tNoB5wlCeusgy`).

    Only needed for credentials that can act on more than one Workspace. A credential that belongs to a specific Workspace may omit it; if sent, it must match that Workspace.

#### Returns

- `type SkillVersion`

  - `Type SkillVersion`

    Object type.

    For Skill Versions, this is always `"skill_version"`.

    default: skill_version

  - `ID string`

    Unique identifier for this Skill Version. The id addresses the version in
    paths and pins it in references.

  - `CreatedAt Time`

    ISO 8601 timestamp of when the skill was created.

    format: date-time

  - `Description string`

    Description of the skill version.

    This is extracted from the SKILL.md file in the skill upload.

  - `Name string`

    The Skill's immutable kebab-case slug, set at creation from the first
    upload's SKILL.md frontmatter `name` (or its enclosing directory). Every
    later upload must resolve to the same value. Also the top-level directory
    of the Skill's mounted files and the base name of a downloaded archive.

  - `SkillID string`

    Unique identifier for the skill.

    The format and length of IDs may change over time.

#### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=go).

- `ErrorCodeClaudeCodeKeyCreatorNotMember` (HTTP status 400, error code `claude_code_key_creator_not_member`)

  The API key belongs to the Claude Code workspace, and the user who created it is no longer a member of the organization or of that workspace.

- `ErrorCodeOrganizationOnHold` (HTTP status 400, error code `organization_on_hold`)

  Anthropic has disabled the organization for trust and safety reasons. An organization disabled for any other reason, such as billing, does not get this code. `appeal_url`, when present, is where the organization can appeal.

#### Example

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/option"
)

func main() {
	client := anthropic.NewClient(
		option.WithAPIKey("my-anthropic-api-key"),
	)
	skillVersion, err := client.Skills.Versions.Get(
		context.TODO(),
		"version",
		anthropic.SkillVersionGetParams{
			SkillID: "skill_id",
		},
	)
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", skillVersion.ID)
}
```

##### Response (200)

```json
{
  "id": "id",
  "created_at": "2024-10-30T23:58:27.427722Z",
  "description": "description",
  "name": "name",
  "skill_id": "skill_01JAbcdefghijklmnopqrstuvw",
  "type": "skill_version"
}
```

#### Example (Claude Platform on AWS)

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/aws"
)

func main() {
	client, err := aws.NewClient(context.TODO(), aws.ClientConfig{})
	if err != nil {
		panic(err.Error())
	}
	skillVersion, err := client.Skills.Versions.Get(
		context.TODO(),
		"version",
		anthropic.SkillVersionGetParams{
			SkillID: "skill_id",
		},
	)
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", skillVersion.ID)
}
```

#### Example (Google Cloud, Anthropic managed)

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/googlecloud"
)

func main() {
	client, err := googlecloud.NewClient(context.TODO(), googlecloud.ClientConfig{})
	if err != nil {
		panic(err.Error())
	}
	skillVersion, err := client.Skills.Versions.Get(
		context.TODO(),
		"version",
		anthropic.SkillVersionGetParams{
			SkillID: "skill_id",
		},
	)
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", skillVersion.ID)
}
```

#### Example (Microsoft Foundry)

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/foundry"
)

func main() {
	client, err := foundry.NewClient(foundry.ClientConfig{})
	if err != nil {
		panic(err.Error())
	}
	skillVersion, err := client.Skills.Versions.Get(
		context.TODO(),
		"version",
		anthropic.SkillVersionGetParams{
			SkillID: "skill_id",
		},
	)
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", skillVersion.ID)
}
```

### Delete Skill Version

`client.Skills.Versions.Delete(ctx, version, params) (*DeletedSkillVersion, error)`

**DELETE** `/v1/skills/{skill_id}/versions/{version}`

Delete Skill Version

#### Parameters

- `version string` (path parameter)

  Identifies the skill version by its version ID.

  Requests carrying the `skills-2025-10-02` beta header address versions by their Unix epoch timestamp instead (e.g., "1759178010641129").

- `params SkillVersionDeleteParams`

  - `SkillID string` (path parameter)

    Unique identifier for the skill.

    The format and length of IDs may change over time.

  - `WorkspaceID param.Opt[string] Optional` (header parameter)

    Optional header to select the Workspace for this request. The value is a Workspace ID (for example, `wrkspc_011CZkZaBF1tNoB5wlCeusgy`).

    Only needed for credentials that can act on more than one Workspace. A credential that belongs to a specific Workspace may omit it; if sent, it must match that Workspace.

#### Returns

- `type DeletedSkillVersion`

  - `Type SkillVersionDeleted`

    Deleted object type.

    For Skill Versions, this is always `"skill_version_deleted"`.

    default: skill_version_deleted

  - `SkillVersionID string`

    ID of the deleted Skill Version.

  - `ID string`

    **Deprecated**: Use `skill_version_id` instead; `id` always has the same value.

    Unique identifier for this Skill Version. The id addresses the version in
    paths and pins it in references.

#### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=go).

- `ErrorCodeClaudeCodeKeyCreatorNotMember` (HTTP status 400, error code `claude_code_key_creator_not_member`)

  The API key belongs to the Claude Code workspace, and the user who created it is no longer a member of the organization or of that workspace.

- `ErrorCodeOrganizationOnHold` (HTTP status 400, error code `organization_on_hold`)

  Anthropic has disabled the organization for trust and safety reasons. An organization disabled for any other reason, such as billing, does not get this code. `appeal_url`, when present, is where the organization can appeal.

#### Example

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/option"
)

func main() {
	client := anthropic.NewClient(
		option.WithAPIKey("my-anthropic-api-key"),
	)
	deletedSkillVersion, err := client.Skills.Versions.Delete(
		context.TODO(),
		"version",
		anthropic.SkillVersionDeleteParams{
			SkillID: "skill_id",
		},
	)
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", deletedSkillVersion.ID)
}
```

##### Response (200)

```json
{
  "id": "id",
  "skill_version_id": "skill_version_id",
  "type": "skill_version_deleted"
}
```

#### Example (Claude Platform on AWS)

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/aws"
)

func main() {
	client, err := aws.NewClient(context.TODO(), aws.ClientConfig{})
	if err != nil {
		panic(err.Error())
	}
	deletedSkillVersion, err := client.Skills.Versions.Delete(
		context.TODO(),
		"version",
		anthropic.SkillVersionDeleteParams{
			SkillID: "skill_id",
		},
	)
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", deletedSkillVersion.ID)
}
```

#### Example (Google Cloud, Anthropic managed)

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/googlecloud"
)

func main() {
	client, err := googlecloud.NewClient(context.TODO(), googlecloud.ClientConfig{})
	if err != nil {
		panic(err.Error())
	}
	deletedSkillVersion, err := client.Skills.Versions.Delete(
		context.TODO(),
		"version",
		anthropic.SkillVersionDeleteParams{
			SkillID: "skill_id",
		},
	)
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", deletedSkillVersion.ID)
}
```

#### Example (Microsoft Foundry)

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/foundry"
)

func main() {
	client, err := foundry.NewClient(foundry.ClientConfig{})
	if err != nil {
		panic(err.Error())
	}
	deletedSkillVersion, err := client.Skills.Versions.Delete(
		context.TODO(),
		"version",
		anthropic.SkillVersionDeleteParams{
			SkillID: "skill_id",
		},
	)
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", deletedSkillVersion.ID)
}
```
