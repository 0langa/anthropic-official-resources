---
title: Academy
url: https://platform.claude.com/docs/en/api/python/organization/academy
---

# Academy

## Academy › Enrollments

### List Academy Enrollments

`organization.academy.enrollments.list(**kwargs) -> SyncPageCursor[AcademyEnrollment]`

**GET** `/v1/organizations/academy/enrollments`

List the Academy Enrollments of the organization's members. Each one shows a member's progress in one Claude Academy course.

The list includes only current members' enrollments that count toward the organization. An enrollment usually counts toward the organization that the member was signed in to when they enrolled. An enrollment can leave the list without notice, such as when a member leaves the organization or deletes their Claude Academy data.

**Accepted credentials:** an Admin API key with the `read:academy` scope.

This endpoint is available to Claude Enterprise organizations only. It is not available to Claude Platform (Claude Console) organizations, or to organizations with HIPAA readiness enabled.

#### Parameters

- `limit: Optional[int]` (query parameter)

  Number of items to return per page.

  Defaults to `20`. Ranges from `1` to `1000`.

  default: 20, minimum: 1, maximum: 1000

- `order: Optional[Literal["asc", "desc"]]` (query parameter)

  Sort direction. Defaults to `desc`, newest first.

  default: desc

  - `"asc"`

  - `"desc"`

- `order_by: Optional[Literal["created_at", "updated_at"]]` (query parameter)

  Timestamp field to sort by. Defaults to `created_at`. Enrollments with the same timestamp are sorted by `id`.

  default: created_at

  - `"created_at"`

  - `"updated_at"`

- `page: Optional[str]` (query parameter)

  Optionally set to the `next_page` token from the previous response.

  minLength: 1, maxLength: 1024

- `updated_at_gt: Optional[Union[str, datetime, null]]` (query parameter)

  Filter by `updated_at`, as an RFC 3339 timestamp. Set `order_by=updated_at` too. You can combine [gte], [gt], [lte] and [lt]. [gte] and [gt] also return enrollments updated slightly before the timestamp.

  format: date-time

- `updated_at_gte: Optional[Union[str, datetime, null]]` (query parameter)

  Filter by `updated_at`, as an RFC 3339 timestamp. Set `order_by=updated_at` too. You can combine [gte], [gt], [lte] and [lt]. [gte] and [gt] also return enrollments updated slightly before the timestamp.

  format: date-time

- `updated_at_lt: Optional[Union[str, datetime, null]]` (query parameter)

  Filter by `updated_at`, as an RFC 3339 timestamp. Set `order_by=updated_at` too. You can combine [gte], [gt], [lte] and [lt]. [gte] and [gt] also return enrollments updated slightly before the timestamp.

  format: date-time

- `updated_at_lte: Optional[Union[str, datetime, null]]` (query parameter)

  Filter by `updated_at`, as an RFC 3339 timestamp. Set `order_by=updated_at` too. You can combine [gte], [gt], [lte] and [lt]. [gte] and [gt] also return enrollments updated slightly before the timestamp.

  format: date-time

#### Returns

- `class AcademyEnrollment`

  One member's record in one Claude Academy course.

  - `type: Literal["academy_enrollment"]`

    default: academy_enrollment

  - `id: str`

    Tagged ID of the enrollment (`acen_` prefix).

  - `actor: AcademyEnrollmentUserActor`

    The member whose enrollment this is. Check `type` before reading the other fields, because other types can be added.

    - `type: Literal["user_actor"]`

      default: user_actor

    - `email_address: Optional[str]`

      The member's email address; null if they have no verified one.

    - `user_id: str`

      Tagged ID of the user (`user_` prefix).

  - `badge_issued_at: Optional[datetime]`

    RFC 3339 timestamp of when the member's badge for the course was issued; null while the member has no badge.

    format: date-time

  - `course_id: str`

    ID of the course (`acco_` prefix).

  - `course_title: Optional[str]`

    The course's current title, in English; null when the course is no longer offered to the organization.

  - `created_at: datetime`

    RFC 3339 timestamp of when the member first enrolled.

    format: date-time

  - `status: AcademyEnrollmentStatus`

    How far the member got. Treat a `type` that you do not recognize as not completed.

    - `class AcademyEnrollmentEnrolledStatus`

      The member has enrolled.

      - `type: Literal["enrolled"]`

        default: enrolled

    - `class AcademyEnrollmentInProgressStatus`

      The member has started a lesson.

      - `type: Literal["in_progress"]`

        default: in_progress

    - `class AcademyEnrollmentCompletedStatus`

      The member has completed the course.

      - `type: Literal["completed"]`

        default: completed

      - `completed_at: Optional[datetime]`

        RFC 3339 timestamp of when the member completed the course; null when the date is not known.

        format: date-time

    - `class AcademyEnrollmentWithdrawnStatus`

      The member has withdrawn from the course.

      - `type: Literal["withdrawn"]`

        default: withdrawn

  - `updated_at: datetime`

    RFC 3339 timestamp of the latest of: when Claude Academy recorded the enrollment, the last change to `status` or `badge_issued_at`, and when the member moved the enrollment to this organization.

    format: date-time

#### Example

```python
import os
from anthropic import Anthropic

client = Anthropic(
    api_key=os.environ.get(
        "ANTHROPIC_API_KEY"
    ),  # This is the default and can be omitted
)
page = client.organization.academy.enrollments.list()
page = page.data[0]
print(page.id)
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
