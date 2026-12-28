---
title: Academy
url: https://platform.claude.com/docs/en/api/go/organization/academy
---

# Academy

## Academy › Enrollments

### List Academy Enrollments

`client.Organization.Academy.Enrollments.List(ctx, query) (*PageCursor[AcademyEnrollment], error)`

**GET** `/v1/organizations/academy/enrollments`

List the Academy Enrollments of the organization's members. Each one shows a member's progress in one Claude Academy course.

The list includes only current members' enrollments that count toward the organization. An enrollment usually counts toward the organization that the member was signed in to when they enrolled. An enrollment can leave the list without notice, such as when a member leaves the organization or deletes their Claude Academy data.

**Accepted credentials:** an Admin API key with the `read:academy` scope.

This endpoint is available to Claude Enterprise organizations only. It is not available to Claude Platform (Claude Console) organizations, or to organizations with HIPAA readiness enabled.

#### Parameters

- `query OrganizationAcademyEnrollmentListParams`

  - `Limit param.Opt[int64] Optional` (query parameter)

    Number of items to return per page.

    Defaults to `20`. Ranges from `1` to `1000`.

    minimum: 1, maximum: 1000

  - `Order OrganizationAcademyEnrollmentListParamsOrder Optional` (query parameter)

    Sort direction. Defaults to `desc`, newest first.

    - `const OrganizationAcademyEnrollmentListParamsOrderAsc OrganizationAcademyEnrollmentListParamsOrder = "asc"`

    - `const OrganizationAcademyEnrollmentListParamsOrderDesc OrganizationAcademyEnrollmentListParamsOrder = "desc"`

  - `OrderBy OrganizationAcademyEnrollmentListParamsOrderBy Optional` (query parameter)

    Timestamp field to sort by. Defaults to `created_at`. Enrollments with the same timestamp are sorted by `id`.

    - `const OrganizationAcademyEnrollmentListParamsOrderByCreatedAt OrganizationAcademyEnrollmentListParamsOrderBy = "created_at"`

    - `const OrganizationAcademyEnrollmentListParamsOrderByUpdatedAt OrganizationAcademyEnrollmentListParamsOrderBy = "updated_at"`

  - `Page param.Opt[string] Optional` (query parameter)

    Optionally set to the `next_page` token from the previous response.

    minLength: 1, maxLength: 1024

  - `UpdatedAtGt param.Opt[Time] Optional` (query parameter)

    Filter by `updated_at`, as an RFC 3339 timestamp. Set `order_by=updated_at` too. You can combine [gte], [gt], [lte] and [lt]. [gte] and [gt] also return enrollments updated slightly before the timestamp.

    format: date-time

  - `UpdatedAtGte param.Opt[Time] Optional` (query parameter)

    Filter by `updated_at`, as an RFC 3339 timestamp. Set `order_by=updated_at` too. You can combine [gte], [gt], [lte] and [lt]. [gte] and [gt] also return enrollments updated slightly before the timestamp.

    format: date-time

  - `UpdatedAtLt param.Opt[Time] Optional` (query parameter)

    Filter by `updated_at`, as an RFC 3339 timestamp. Set `order_by=updated_at` too. You can combine [gte], [gt], [lte] and [lt]. [gte] and [gt] also return enrollments updated slightly before the timestamp.

    format: date-time

  - `UpdatedAtLte param.Opt[Time] Optional` (query parameter)

    Filter by `updated_at`, as an RFC 3339 timestamp. Set `order_by=updated_at` too. You can combine [gte], [gt], [lte] and [lt]. [gte] and [gt] also return enrollments updated slightly before the timestamp.

    format: date-time

#### Returns

- `type AcademyEnrollment`

  One member's record in one Claude Academy course.

  - `Type AcademyEnrollment`

    default: academy_enrollment

  - `ID string`

    Tagged ID of the enrollment (`acen_` prefix).

  - `Actor AcademyEnrollmentActorUnion`

    The member whose enrollment this is. Check `type` before reading the other fields, because other types can be added.

    - `type AcademyEnrollmentUserActor`

      The member whose enrollment this is.

      - `Type UserActor`

        default: user_actor

      - `EmailAddress string`

        The member's email address; null if they have no verified one.

      - `UserID string`

        Tagged ID of the user (`user_` prefix).

  - `BadgeIssuedAt Time`

    RFC 3339 timestamp of when the member's badge for the course was issued; null while the member has no badge.

    format: date-time

  - `CourseID string`

    ID of the course (`acco_` prefix).

  - `CourseTitle string`

    The course's current title, in English; null when the course is no longer offered to the organization.

  - `CreatedAt Time`

    RFC 3339 timestamp of when the member first enrolled.

    format: date-time

  - `Status AcademyEnrollmentStatusUnion`

    How far the member got. Treat a `type` that you do not recognize as not completed.

    - `type AcademyEnrollmentEnrolledStatus`

      The member has enrolled.

      - `Type Enrolled`

        default: enrolled

    - `type AcademyEnrollmentInProgressStatus`

      The member has started a lesson.

      - `Type InProgress`

        default: in_progress

    - `type AcademyEnrollmentCompletedStatus`

      The member has completed the course.

      - `Type Completed`

        default: completed

      - `CompletedAt Time`

        RFC 3339 timestamp of when the member completed the course; null when the date is not known.

        format: date-time

    - `type AcademyEnrollmentWithdrawnStatus`

      The member has withdrawn from the course.

      - `Type Withdrawn`

        default: withdrawn

  - `UpdatedAt Time`

    RFC 3339 timestamp of the latest of: when Claude Academy recorded the enrollment, the last change to `status` or `badge_issued_at`, and when the member moved the enrollment to this organization.

    format: date-time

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
	page, err := client.Organization.Academy.Enrollments.List(context.TODO(), anthropic.OrganizationAcademyEnrollmentListParams{})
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
      "id": "acen_01HXYZABCDEFGH",
      "actor": {
        "email_address": "user@example.com",
        "type": "user_actor",
        "user_id": "user_01WxYzAbCdEfGhJkMnPqRsTu"
      },
      "badge_issued_at": "2026-12-08T18:04:10Z",
      "course_id": "acco_tk9do23ky8ac",
      "course_title": "Claude Code 101",
      "created_at": "2026-12-03T16:20:00Z",
      "status": {
        "type": "enrolled"
      },
      "type": "academy_enrollment",
      "updated_at": "2026-12-08T18:04:10Z"
    }
  ],
  "next_page": "next_page"
}
```
