---
title: Academy
url: https://platform.claude.com/docs/en/api/php/organization/academy
---

# Academy

## Academy › Enrollments

### List Academy Enrollments

`$client->organization->academy->enrollments->list(?int limit, ?Order order, ?OrderBy orderBy, ?string page, ?\Datetime updatedAtGt, ?\Datetime updatedAtGte, ?\Datetime updatedAtLt, ?\Datetime updatedAtLte): PageCursor<AcademyEnrollment>`

**GET** `/v1/organizations/academy/enrollments`

List the Academy Enrollments of the organization's members. Each one shows a member's progress in one Claude Academy course.

The list includes only current members' enrollments that count toward the organization. An enrollment usually counts toward the organization that the member was signed in to when they enrolled. An enrollment can leave the list without notice, such as when a member leaves the organization or deletes their Claude Academy data.

**Accepted credentials:** an Admin API key with the `read:academy` scope.

This endpoint is available to Claude Enterprise organizations only. It is not available to Claude Platform (Claude Console) organizations, or to organizations with HIPAA readiness enabled.

#### Parameters

- `limit?: optional int` (query parameter)

  Number of items to return per page.

  Defaults to `20`. Ranges from `1` to `1000`.

  default: 20

- `order?: optional Order` (query parameter)

  Sort direction. Defaults to `desc`, newest first.

  default: desc

- `orderBy?: optional OrderBy` (query parameter)

  Timestamp field to sort by. Defaults to `created_at`. Enrollments with the same timestamp are sorted by `id`.

  default: created_at

- `page?: optional string` (query parameter)

  Optionally set to the `next_page` token from the previous response.

- `updatedAtGt?: optional \Datetime` (query parameter)

  Filter by `updated_at`, as an RFC 3339 timestamp. Set `order_by=updated_at` too. You can combine [gte], [gt], [lte] and [lt]. [gte] and [gt] also return enrollments updated slightly before the timestamp.

- `updatedAtGte?: optional \Datetime` (query parameter)

  Filter by `updated_at`, as an RFC 3339 timestamp. Set `order_by=updated_at` too. You can combine [gte], [gt], [lte] and [lt]. [gte] and [gt] also return enrollments updated slightly before the timestamp.

- `updatedAtLt?: optional \Datetime` (query parameter)

  Filter by `updated_at`, as an RFC 3339 timestamp. Set `order_by=updated_at` too. You can combine [gte], [gt], [lte] and [lt]. [gte] and [gt] also return enrollments updated slightly before the timestamp.

- `updatedAtLte?: optional \Datetime` (query parameter)

  Filter by `updated_at`, as an RFC 3339 timestamp. Set `order_by=updated_at` too. You can combine [gte], [gt], [lte] and [lt]. [gte] and [gt] also return enrollments updated slightly before the timestamp.

#### Returns

- `class AcademyEnrollment`

  - `"academy_enrollment" type`

  - `string id`

    Tagged ID of the enrollment (`acen_` prefix).

  - `AcademyEnrollmentUserActor actor`

    The member whose enrollment this is. Check `type` before reading the other fields, because other types can be added.

  - `?\Datetime badgeIssuedAt`

    RFC 3339 timestamp of when the member's badge for the course was issued; null while the member has no badge.

  - `string courseID`

    ID of the course (`acco_` prefix).

  - `?string courseTitle`

    The course's current title, in English; null when the course is no longer offered to the organization.

  - `\Datetime createdAt`

    RFC 3339 timestamp of when the member first enrolled.

  - `AcademyEnrollmentStatus status`

    How far the member got. Treat a `type` that you do not recognize as not completed.

  - `\Datetime updatedAt`

    RFC 3339 timestamp of the latest of: when Claude Academy recorded the enrollment, the last change to `status` or `badge_issued_at`, and when the member moved the enrollment to this organization.

#### Example

```php
<?php

require_once dirname(__DIR__).'/vendor/autoload.php';

use Anthropic\Client;

$client = new Client(apiKey: 'my-anthropic-api-key');

$page = $client->organization->academy->enrollments->list(
  limit: 1,
  order: 'asc',
  orderBy: 'created_at',
  page: 'x',
  updatedAtGt: new \DateTimeImmutable('2019-12-27T18:11:19.117Z'),
  updatedAtGte: new \DateTimeImmutable('2019-12-27T18:11:19.117Z'),
  updatedAtLt: new \DateTimeImmutable('2019-12-27T18:11:19.117Z'),
  updatedAtLte: new \DateTimeImmutable('2019-12-27T18:11:19.117Z'),
);

var_dump($page);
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
