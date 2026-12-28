---
title: Academy
url: https://platform.claude.com/docs/en/api/ruby/organization/academy
---

# Academy

## Academy › Enrollments

### List Academy Enrollments

`organization.academy.enrollments.list(**kwargs) -> PageCursor<AcademyEnrollment>`

**GET** `/v1/organizations/academy/enrollments`

List the Academy Enrollments of the organization's members. Each one shows a member's progress in one Claude Academy course.

The list includes only current members' enrollments that count toward the organization. An enrollment usually counts toward the organization that the member was signed in to when they enrolled. An enrollment can leave the list without notice, such as when a member leaves the organization or deletes their Claude Academy data.

**Accepted credentials:** an Admin API key with the `read:academy` scope.

This endpoint is available to Claude Enterprise organizations only. It is not available to Claude Platform (Claude Console) organizations, or to organizations with HIPAA readiness enabled.

#### Parameters

- `limit: optional Integer` (query parameter)

  Number of items to return per page.

  Defaults to `20`. Ranges from `1` to `1000`.

  minimum: 1, maximum: 1000

- `order: optional :asc | :desc` (query parameter)

  Sort direction. Defaults to `desc`, newest first.

  - `:asc`

  - `:desc`

- `order_by: optional :created_at | :updated_at` (query parameter)

  Timestamp field to sort by. Defaults to `created_at`. Enrollments with the same timestamp are sorted by `id`.

  - `:created_at`

  - `:updated_at`

- `page: optional String | nil` (query parameter)

  Optionally set to the `next_page` token from the previous response.

  minLength: 1, maxLength: 1024

- `updated_at_gt: optional Time | nil` (query parameter)

  Filter by `updated_at`, as an RFC 3339 timestamp. Set `order_by=updated_at` too. You can combine [gte], [gt], [lte] and [lt]. [gte] and [gt] also return enrollments updated slightly before the timestamp.

  format: date-time

- `updated_at_gte: optional Time | nil` (query parameter)

  Filter by `updated_at`, as an RFC 3339 timestamp. Set `order_by=updated_at` too. You can combine [gte], [gt], [lte] and [lt]. [gte] and [gt] also return enrollments updated slightly before the timestamp.

  format: date-time

- `updated_at_lt: optional Time | nil` (query parameter)

  Filter by `updated_at`, as an RFC 3339 timestamp. Set `order_by=updated_at` too. You can combine [gte], [gt], [lte] and [lt]. [gte] and [gt] also return enrollments updated slightly before the timestamp.

  format: date-time

- `updated_at_lte: optional Time | nil` (query parameter)

  Filter by `updated_at`, as an RFC 3339 timestamp. Set `order_by=updated_at` too. You can combine [gte], [gt], [lte] and [lt]. [gte] and [gt] also return enrollments updated slightly before the timestamp.

  format: date-time

#### Returns

- `class AcademyEnrollment`

  One member's record in one Claude Academy course.

  - `type: :academy_enrollment`

  - `id: String`

    Tagged ID of the enrollment (`acen_` prefix).

  - `actor: AcademyEnrollmentUserActor`

    The member whose enrollment this is. Check `type` before reading the other fields, because other types can be added.

    - `type: :user_actor`

    - `email_address: String | nil`

      The member's email address; null if they have no verified one.

    - `user_id: String`

      Tagged ID of the user (`user_` prefix).

  - `badge_issued_at: Time | nil`

    RFC 3339 timestamp of when the member's badge for the course was issued; null while the member has no badge.

    format: date-time

  - `course_id: String`

    ID of the course (`acco_` prefix).

  - `course_title: String | nil`

    The course's current title, in English; null when the course is no longer offered to the organization.

  - `created_at: Time`

    RFC 3339 timestamp of when the member first enrolled.

    format: date-time

  - `status: AcademyEnrollmentStatus`

    How far the member got. Treat a `type` that you do not recognize as not completed.

    - `class AcademyEnrollmentEnrolledStatus`

      The member has enrolled.

      - `type: :enrolled`

    - `class AcademyEnrollmentInProgressStatus`

      The member has started a lesson.

      - `type: :in_progress`

    - `class AcademyEnrollmentCompletedStatus`

      The member has completed the course.

      - `type: :completed`

      - `completed_at: Time | nil`

        RFC 3339 timestamp of when the member completed the course; null when the date is not known.

        format: date-time

    - `class AcademyEnrollmentWithdrawnStatus`

      The member has withdrawn from the course.

      - `type: :withdrawn`

  - `updated_at: Time`

    RFC 3339 timestamp of the latest of: when Claude Academy recorded the enrollment, the last change to `status` or `badge_issued_at`, and when the member moved the enrollment to this organization.

    format: date-time

#### Example

```ruby
require "anthropic"

anthropic = Anthropic::Client.new(api_key: "my-anthropic-api-key")

page = anthropic.organization.academy.enrollments.list

puts(page)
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
