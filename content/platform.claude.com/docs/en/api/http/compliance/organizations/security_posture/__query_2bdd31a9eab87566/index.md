

To enable the Compliance API, see the setup guide.

[Set up the Compliance API](https://platform.claude.com/docs/en/manage-claude/compliance-api-access)

# Security Posture

API versionAPI version: 2023-06-01



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/http/compliance/organizations/security_posture).

##### Endpoints

##### [Get an organization's security posture](https://platform.claude.com/docs/en/api/http/compliance/organizations/security_posture/retrieve?version=2023-06-01)

GET/v1/compliance/organizations/{organization\_id}/security\_posture

Get an organization's security controls and their current results.

##### Models



SecurityPostureRetrieveResponse object{ type: "security\_posture", comments\_status, controls, 2 more }

An organization's security controls and their results at one moment.

type: "security\_posture"

Always `security_posture`.



comments\_status: "available" or "not\_enabled" or "not\_permitted" or 2 more

Whether attestation comments were read. More values can be added; read an unknown one as `unavailable`.

One of the following:

"available"

Comments were read, so a null `comment` means that there is none, or that the attestation was saved moments ago.

"not\_enabled"

This endpoint does not return comments for the organization, so every `comment` is null.

"not\_permitted"

The API key holds neither `read:compliance_user_data` nor `read:org_audit`, so every `comment` and every `attested_by` is null.

"requires\_organization\_key"

The API key was not created in the organization, for example because it was created for the parent organization, so no comment is read and every `comment` is null. `attested_by` is returned as it is to a key created in the organization. This value does not say whether this endpoint returns comments for the organization. Retrying does not help: only a key created in the organization can read its comments.

"unavailable"

Comments could not be read for this response. A later request may succeed, but some causes persist, for example when the organization's customer-managed encryption key cannot be used.



controls: array of object{ id, attestation, current\_value, 6 more }

The organization's controls, never empty. A control can have no entry, for example when it is about a feature that the organization cannot have, so a missing control is not a pass.

id: string

The control's identifier, which is the same for every organization and never changes.



attestation: object{ attested\_at, attested\_by, comment, state } or null

The attestation of this control. It is still returned after it stops being in effect; see its `state`. Null when nobody has attested, when attestations of this kind are not enabled for the organization, and while the status is `descriptive`, `not_applicable` or `not_evaluated`. It is also null when the attestation stored for the control is of a kind that this endpoint does not return, so null does not prove that nobody has attested.



attested\_at: string

When the attestation was made.

formatdate-time



attested\_by: object{ type: "user\_actor", user\_id } or null

Who made the attestation. Null when the response's `comments_status` is `not_permitted`, when showing who attested is not enabled for the organization, when the person's account has been deleted, or while Anthropic holds back who attested for every organization.

type: "user\_actor"

Always `user_actor`.

user\_id: string

User identifier (tagged ID, prefixed `user_`).

comment: string or null

The comment saved with the attestation, of at most 2,000 characters. It is the text of the last save, which can keep words that an earlier administrator wrote. Null if there is none, or if the response's `comments_status` is not `available`.



state: "check\_passing" or "in\_force" or "review\_due" or "setting\_changed" or null

Whether the attestation is still in effect. The API does not send null. More values can be added; read an unknown one as not in effect.

One of the following:

"check\_passing"

Not in effect: the automatic check passes.

"in\_force"

The attestation is in effect.

"review\_due"

Not in effect: the attestation's end date, also called its review date, has come, so it is due for review.

"setting\_changed"

Not in effect: the automatic check fails, either on a different value from the one whose risk was accepted, or after the accepted risk was recorded as ended.

current\_value: string or null

The value read for the control, as display text whose wording can change. It is in English, apart from values taken from the organization's settings, such as its allowed email domains. A list names only the entries that this endpoint recognizes, followed by the number of other entries, if any. Null on a manual control, while the status is `not_evaluated`, and while the status is `not_applicable` because the control applies only when another setting has a certain value.

desired\_state: string or null

The recommended value, as display text whose wording can change. It is in English, apart from values such as the organization's ID. Null when there is none for this organization.

display\_name: string

The control's display name, in English.



rating: "descriptive" or "failed" or "not\_attested" or "passed"

The control's overall result, which follows from `status`. More values can be added; read an unknown one as not passed.

One of the following:

"descriptive"

Descriptive: not rated, which includes controls that do not apply or could not be read.

"failed"

Failed. Because of an attestation that this endpoint does not return, a control can have this rating while the Security posture page shows it as Passed.

"not\_attested"

Not attested: a manual control with no attestation in effect.

"passed"

Passed. This includes a control with an accepted risk in effect, whether automatic or manual.



section: "capabilities" or "chats\_desktop\_mdm" or "claude\_code\_admin\_console" or 7 more

The section that this control belongs to. More values can be added; treat an unknown one as a section of its own.

One of the following:

"capabilities"

Capabilities

"chats\_desktop\_mdm"

Chats: desktop device management

"claude\_code\_admin\_console"

Claude Code: admin console

"claude\_code\_managed\_settings"

Claude Code: managed settings

"connectors\_integrations"

Connectors and integrations

"cowork\_admin\_console"

Cowork: admin console

"cowork\_desktop\_mdm"

Cowork: desktop device management

"data\_privacy"

Data and privacy

"healthy\_adoption"

Healthy adoption

"identity\_access"

Identity and access

setting\_name: string or null

The `name` of the entry in the organization's effective settings that this control reads. Null when it reads no such entry.



status: "attestation\_not\_enabled" or "attested\_accepted\_risk" or "attested\_completed" or 10 more

Why the control has its rating. A manual control is one that only a person can check. An automatic control reads a value from the organization, usually one of its settings, and some are checked against a recommended value. The recommended values are those of the standard profile, which every organization is rated under. More values can be added; count a control with an unknown one by its `rating`.

One of the following:

"attestation\_not\_enabled"

A manual control that nobody in the organization can attest to.

"attested\_accepted\_risk"

A manual control attested as Accepted risk, with the attestation in effect.

"attested\_completed"

A manual control attested as Completed, with the attestation in effect.

"descriptive"

The control is reported for information only.

"exceeds\_baseline"

The current value is stricter than the recommended value.

"failed"

The current value does not meet the recommended value. An attestation that this endpoint does not return can also give a control this status.

"failed\_check\_accepted\_risk"

The automatic check fails, and an accepted risk is in effect.

"matches\_profile"

The current value equals the recommended value.

"not\_applicable"

The control does not apply to the organization.

"not\_attested"

A manual control that can be attested to, with no attestation in effect.

"not\_evaluated"

The setting behind the control, or another setting that decides whether the control applies, could not be read.

"passed"

The current value meets the recommended value.

"review"

The current value is looser than the recommended value.



evaluated\_at: string

The time at which every control was evaluated.

formatdate-time

organization\_id: string

The organization's UUID.

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fhttp%2Fcompliance%2Forganizations%2Fsecurity_posture+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
