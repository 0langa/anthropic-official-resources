---
title: Academy
url: https://platform.claude.com/docs/en/api/java/organization/academy
---

# Academy

## Academy › Enrollments

### List Academy Enrollments

`EnrollmentListPage organization().academy().enrollments().list(params = EnrollmentListParams.none(), requestOptions = RequestOptions.none())`

**GET** `/v1/organizations/academy/enrollments`

List the Academy Enrollments of the organization's members. Each one shows a member's progress in one Claude Academy course.

The list includes only current members' enrollments that count toward the organization. An enrollment usually counts toward the organization that the member was signed in to when they enrolled. An enrollment can leave the list without notice, such as when a member leaves the organization or deletes their Claude Academy data.

**Accepted credentials:** an Admin API key with the `read:academy` scope.

This endpoint is available to Claude Enterprise organizations only. It is not available to Claude Platform (Claude Console) organizations, or to organizations with HIPAA readiness enabled.

#### Parameters

- `EnrollmentListParams params`

  - `Optional<Long> limit` (query parameter)

    Number of items to return per page.

    Defaults to `20`. Ranges from `1` to `1000`.

    minimum: 1, maximum: 1000

  - `Optional<Order> order` (query parameter)

    Sort direction. Defaults to `desc`, newest first.

    - `ASC("asc")`

    - `DESC("desc")`

  - `Optional<OrderBy> orderBy` (query parameter)

    Timestamp field to sort by. Defaults to `created_at`. Enrollments with the same timestamp are sorted by `id`.

    - `CREATED_AT("created_at")`

    - `UPDATED_AT("updated_at")`

  - `Optional<String> page` (query parameter)

    Optionally set to the `next_page` token from the previous response.

    minLength: 1, maxLength: 1024

  - `Optional<OffsetDateTime> updatedAtGt` (query parameter)

    Filter by `updated_at`, as an RFC 3339 timestamp. Set `order_by=updated_at` too. You can combine [gte], [gt], [lte] and [lt]. [gte] and [gt] also return enrollments updated slightly before the timestamp.

    format: date-time

  - `Optional<OffsetDateTime> updatedAtGte` (query parameter)

    Filter by `updated_at`, as an RFC 3339 timestamp. Set `order_by=updated_at` too. You can combine [gte], [gt], [lte] and [lt]. [gte] and [gt] also return enrollments updated slightly before the timestamp.

    format: date-time

  - `Optional<OffsetDateTime> updatedAtLt` (query parameter)

    Filter by `updated_at`, as an RFC 3339 timestamp. Set `order_by=updated_at` too. You can combine [gte], [gt], [lte] and [lt]. [gte] and [gt] also return enrollments updated slightly before the timestamp.

    format: date-time

  - `Optional<OffsetDateTime> updatedAtLte` (query parameter)

    Filter by `updated_at`, as an RFC 3339 timestamp. Set `order_by=updated_at` too. You can combine [gte], [gt], [lte] and [lt]. [gte] and [gt] also return enrollments updated slightly before the timestamp.

    format: date-time

#### Returns

- `class AcademyEnrollment`

  One member's record in one Claude Academy course.

  - `JsonValue type = "academy_enrollment"`

  - `String id`

    Tagged ID of the enrollment (`acen_` prefix).

  - `AcademyEnrollmentActor actor`

    The member whose enrollment this is. Check `type` before reading the other fields, because other types can be added.

    - `class AcademyEnrollmentUserActor`

      The member whose enrollment this is.

      - `JsonValue type = "user_actor"`

      - `Optional<String> emailAddress`

        The member's email address; null if they have no verified one.

      - `String userId`

        Tagged ID of the user (`user_` prefix).

  - `Optional<OffsetDateTime> badgeIssuedAt`

    RFC 3339 timestamp of when the member's badge for the course was issued; null while the member has no badge.

    format: date-time

  - `String courseId`

    ID of the course (`acco_` prefix).

  - `Optional<String> courseTitle`

    The course's current title, in English; null when the course is no longer offered to the organization.

  - `OffsetDateTime createdAt`

    RFC 3339 timestamp of when the member first enrolled.

    format: date-time

  - `AcademyEnrollmentStatus status`

    How far the member got. Treat a `type` that you do not recognize as not completed.

    - `class AcademyEnrollmentEnrolledStatus`

      The member has enrolled.

      - `JsonValue type = "enrolled"`

    - `class AcademyEnrollmentInProgressStatus`

      The member has started a lesson.

      - `JsonValue type = "in_progress"`

    - `class AcademyEnrollmentCompletedStatus`

      The member has completed the course.

      - `JsonValue type = "completed"`

      - `Optional<OffsetDateTime> completedAt`

        RFC 3339 timestamp of when the member completed the course; null when the date is not known.

        format: date-time

    - `class AcademyEnrollmentWithdrawnStatus`

      The member has withdrawn from the course.

      - `JsonValue type = "withdrawn"`

  - `OffsetDateTime updatedAt`

    RFC 3339 timestamp of the latest of: when Claude Academy recorded the enrollment, the last change to `status` or `badge_issued_at`, and when the member moved the enrollment to this organization.

    format: date-time

#### Example

```java
package com.anthropic.example;

import com.anthropic.client.AnthropicClient;
import com.anthropic.client.okhttp.AnthropicOkHttpClient;
import com.anthropic.models.organization.academy.enrollments.EnrollmentListPage;
import com.anthropic.models.organization.academy.enrollments.EnrollmentListParams;

public final class Main {
    private Main() {}

    public static void main(String[] args) {
        AnthropicClient client = AnthropicOkHttpClient.fromEnv();

        EnrollmentListPage page = client.organization().academy().enrollments().list();
    }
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
