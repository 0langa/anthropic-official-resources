---
title: Get Current Organization
url: https://platform.claude.com/docs/en/api/go/beta/organization/retrieve
---

# Get Current Organization

`client.Beta.Organization.Get(ctx) (*BetaOrganization, error)`

**GET** `/v1/organizations/me`

Retrieve information about the organization associated with the authenticated API key.

## Returns

- `type BetaOrganization`

  - `Type Organization`

    Object type.

    For Organizations, this is always `"organization"`.

    default: organization

  - `ID string`

    ID of the Organization.

    format: uuid

  - `Name string`

    Name of the Organization.

## Example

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
	betaOrganization, err := client.Beta.Organization.Get(context.TODO())
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", betaOrganization.ID)
}
```

### Response (200)

```json
{
  "id": "12345678-1234-5678-1234-567812345678",
  "name": "Organization Name",
  "type": "organization"
}
```
