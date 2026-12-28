---
title: Academy
url: https://platform.claude.com/docs/en/api/typescript/organization/academy
---

# Academy

## Academy › Enrollments

### List Academy Enrollments

- Signature: `client.organization.academy.enrollments.list(query?: EnrollmentListParams, options?: RequestOptions): PageCursor<AcademyEnrollment>`
- Endpoint: `GET /v1/organizations/academy/enrollments`

List the Academy Enrollments of the organization's members. Each one shows a member's progress in one Claude Academy course.

The list includes only current members' enrollments that count toward the organization. An enrollment usually counts toward the organization that the member was signed in to when they enrolled. An enrollment can leave the list without notice, such as when a member leaves the organization or deletes their Claude Academy data.

**Accepted credentials:** an Admin API key with the `read:academy` scope.

This endpoint is available to Claude Enterprise organizations only. It is not available to Claude Platform (Claude Console) organizations, or to organizations with HIPAA readiness enabled.

#### Example request

```ts
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env["ANTHROPIC_API_KEY"] // This is the default and can be omitted
});

// Automatically fetches more pages as needed.
for await (const academyEnrollment of client.organization.academy.enrollments.list()) {
  console.log(academyEnrollment.id);
}
```

#### Example response (200)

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

#### Parameters

```ts
interface EnrollmentListParams {
  /** Number of items to return per page. Defaults to `20`. Ranges from `1` to `1000`. */
  limit?: number; // query parameter, minimum: 1, maximum: 1000
  /** Sort direction. Defaults to `desc`, newest first. */
  order?: "asc" | "desc"; // query parameter
  /** Timestamp field to sort by. Defaults to `created_at`. Enrollments with the same timestamp are sorted by `id`. */
  order_by?: "created_at" | "updated_at"; // query parameter
  /** Optionally set to the `next_page` token from the previous response. */
  page?: string | null; // query parameter, minLength: 1, maxLength: 1024
  /** Filter by `updated_at`, as an RFC 3339 timestamp. Set `order_by=updated_at` too. You can combine [gte], [gt], [lte] and [lt]. [gte] and [gt] also return enrollments updated slightly before the timestamp. */
  "updated_at[gt]"?: string | null; // query parameter, format: date-time
  /** Filter by `updated_at`, as an RFC 3339 timestamp. Set `order_by=updated_at` too. You can combine [gte], [gt], [lte] and [lt]. [gte] and [gt] also return enrollments updated slightly before the timestamp. */
  "updated_at[gte]"?: string | null; // query parameter, format: date-time
  /** Filter by `updated_at`, as an RFC 3339 timestamp. Set `order_by=updated_at` too. You can combine [gte], [gt], [lte] and [lt]. [gte] and [gt] also return enrollments updated slightly before the timestamp. */
  "updated_at[lt]"?: string | null; // query parameter, format: date-time
  /** Filter by `updated_at`, as an RFC 3339 timestamp. Set `order_by=updated_at` too. You can combine [gte], [gt], [lte] and [lt]. [gte] and [gt] also return enrollments updated slightly before the timestamp. */
  "updated_at[lte]"?: string | null; // query parameter, format: date-time
}
```

#### Returns

```ts
/** One member's record in one Claude Academy course. */
interface AcademyEnrollment {
  type: "academy_enrollment";
  /** Tagged ID of the enrollment (`acen_` prefix). */
  id: string;
  /** The member whose enrollment this is. Check `type` before reading the other fields, because other types can be added. */
  actor: AcademyEnrollmentUserActor;
  /** RFC 3339 timestamp of when the member's badge for the course was issued; null while the member has no badge. */
  badge_issued_at: string | null; // format: date-time
  /** ID of the course (`acco_` prefix). */
  course_id: string;
  /** The course's current title, in English; null when the course is no longer offered to the organization. */
  course_title: string | null;
  /** RFC 3339 timestamp of when the member first enrolled. */
  created_at: string; // format: date-time
  /** How far the member got. Treat a `type` that you do not recognize as not completed. */
  status: AcademyEnrollmentStatus;
  /** RFC 3339 timestamp of the latest of: when Claude Academy recorded the enrollment, the last change to `status` or `badge_issued_at`, and when the member moved the enrollment to this organization. */
  updated_at: string; // format: date-time
}
```

#### Types

```ts
interface AcademyEnrollmentUserActor {
  type: "user_actor";
  /** The member's email address; null if they have no verified one. */
  email_address: string | null;
  /** Tagged ID of the user (`user_` prefix). */
  user_id: string;
}

type AcademyEnrollmentStatus = AcademyEnrollmentEnrolledStatus | AcademyEnrollmentInProgressStatus | AcademyEnrollmentCompletedStatus | AcademyEnrollmentWithdrawnStatus;

/** The member has enrolled. */
interface AcademyEnrollmentEnrolledStatus {
  type: "enrolled";
}

/** The member has started a lesson. */
interface AcademyEnrollmentInProgressStatus {
  type: "in_progress";
}

/** The member has completed the course. */
interface AcademyEnrollmentCompletedStatus {
  type: "completed";
  /** RFC 3339 timestamp of when the member completed the course; null when the date is not known. */
  completed_at: string | null; // format: date-time
}

/** The member has withdrawn from the course. */
interface AcademyEnrollmentWithdrawnStatus {
  type: "withdrawn";
}
```
