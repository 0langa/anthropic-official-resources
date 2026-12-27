

To enable the Compliance API, see the setup guide.

[Set up the Compliance API](https://platform.claude.com/docs/en/manage-claude/compliance-api-access)

# Sessions

API versionAPI version: 2023-06-01



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/http/compliance/apps/sessions).

#### Sessions[Local](https://platform.claude.com/docs/en/api/http/compliance/apps/sessions/local?version=2023-06-01)

##### [List local sessions](https://platform.claude.com/docs/en/api/http/compliance/apps/sessions/local/list?version=2023-06-01)

GET/v1/compliance/apps/sessions/local

List local sessions across the organizations the key may read.

##### [Retrieve a local session](https://platform.claude.com/docs/en/api/http/compliance/apps/sessions/local/retrieve?version=2023-06-01)

GET/v1/compliance/apps/sessions/local/{local\_session\_id}

Retrieve one local session.

#### SessionsLocal[Messages](https://platform.claude.com/docs/en/api/http/compliance/apps/sessions/local/messages?version=2023-06-01)

##### [Retrieve local session messages](https://platform.claude.com/docs/en/api/http/compliance/apps/sessions/local/messages/list?version=2023-06-01)

GET/v1/compliance/apps/sessions/local/{local\_session\_id}/messages

Read one local session's transcript, oldest-first by default.

#### Sessions[Remote](https://platform.claude.com/docs/en/api/http/compliance/apps/sessions/remote?version=2023-06-01)

##### [List remote sessions](https://platform.claude.com/docs/en/api/http/compliance/apps/sessions/remote/list?version=2023-06-01)

GET/v1/compliance/apps/sessions/remote

List remote sessions (Cowork sessions that run in Anthropic-managed
cloud environments) across the organizations the key may read.

#### SessionsRemote[Messages](https://platform.claude.com/docs/en/api/http/compliance/apps/sessions/remote/messages?version=2023-06-01)

##### [Retrieve remote session messages](https://platform.claude.com/docs/en/api/http/compliance/apps/sessions/remote/messages/list?version=2023-06-01)

GET/v1/compliance/apps/sessions/remote/{claude\_remote\_session\_id}/messages

Retrieve one remote session's transcript: user prompts, assistant
responses, and tool calls and results. Thinking blocks and images are
not included. Some notes for the assistant that Claude's apps add to a user's
message, without showing them to the user, are withheld: such a `text` block
is returned empty with `added_as_context: true`. Other added text is returned
in full.

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fhttp%2Fcompliance%2Fapps%2Fsessions+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
