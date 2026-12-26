

To enable the Compliance API, see the setup guide.

[Set up the Compliance API](https://platform.claude.com/docs/en/manage-claude/compliance-api-access)

# Files

API versionAPI version: 2023-06-01



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/http/compliance/apps/chats/files).

##### Endpoints

##### [Get file metadata](https://platform.claude.com/docs/en/api/http/compliance/apps/chats/files/retrieve?version=2023-06-01)

GET/v1/compliance/apps/chats/files/{claude\_file\_id}

Retrieves metadata for a file referenced in chat messages, without
downloading the file content. Use the sibling `/content` endpoint to
download the bytes.

##### [Delete file](https://platform.claude.com/docs/en/api/http/compliance/apps/chats/files/delete?version=2023-06-01)

DELETE/v1/compliance/apps/chats/files/{claude\_file\_id}

Permanently deletes a specific file. This is a destructive
operation that cannot be undone.

##### [Download file content](https://platform.claude.com/docs/en/api/http/compliance/apps/chats/files/download?version=2023-06-01)

GET/v1/compliance/apps/chats/files/{claude\_file\_id}/content

Downloads the binary content of a file referenced in chat messages.

##### Models



FileRetrieveResponse object{ id, claude\_chat\_ids, created\_at, 6 more }

File metadata for GET /v1/compliance/apps/chats/files/{claude\_file\_id}.

Returns metadata only. Use the sibling `/content` endpoint to download
the file bytes.

id: string

File ID

claude\_chat\_ids: array of string

Chats this file is attached to. A file can be referenced by messages across multiple chats.



created\_at: string

File creation timestamp

formatdate-time

filename: string or null

Display name of the file, if set

md5: string or null

Lowercase hex MD5 of the file's preferred downloadable variant, as recorded at upload time. Null when no stored hash is available. The sibling `/content` endpoint also sets a `Content-MD5` header (base64 per RFC 1864) computed over the exact served bytes; when the two disagree, the header is authoritative.

message\_ids: array of string

Chat message IDs this file is attached to. A file can be referenced by multiple messages.

mime\_type: string or null

MIME type of the file's preferred downloadable variant (e.g. 'application/pdf'). May be null for files with no downloadable content (e.g. code-interpreter outputs).



purview\_sensitivity\_labels: Found or NotApplicable or Unreadable or NotChecked or null

The Microsoft Purview sensitivity labels that the file had when it was uploaded. Null when no answer is available, for example because Anthropic had not enabled this field for the organization when the file was uploaded, and always for a project file. Only `found` with an empty `labels` means that the file had no label. `found` alone does not mean that the file had one, so a rule that looks for labeled files must test the entries of `labels` and not only `type`. Treat a `type` that you do not recognize as an answer that is not known. The values come from unsigned text inside the file, so they are a signal to alert on and not proof of how the file is classified.

One of the following:



Found object{ type: "found", labels }

The file's labels were read. If `labels` is empty, every place where a file of this type can store a label was read, and the file has no label other than ones marked disabled or removed.



type: optional "found"

defaultfound



labels: optional array of object{ label\_id, entra\_tenant\_id, has\_protection, 2 more }

The labels that the file applies, in no particular order: at most 16, and no two with the same `label_id` and `entra_tenant_id`. If there is at least one, others may exist, because part of the file could not be read, the file names more than 16, or an ID in it is not a GUID.

label\_id: string

ID of the label in Microsoft Purview, a lowercase GUID.

entra\_tenant\_id: optional string or null

Directory (tenant) ID of the Microsoft Entra tenant that the label belongs to, a lowercase GUID. Null or absent when the file does not name exactly one tenant for the label, or names something that is not a GUID.

has\_protection: optional boolean or null

Whether the file says that the label encrypts it. Null or absent when the file does not say.

label\_name: optional string or null

The name that the file gives the label, at most 256 characters. Returned only in file metadata and on the files of chat messages, not in the Activity Feed. It can differ from the label's display name in Microsoft Purview, so use `label_id` to look that up. Null or absent when no name was recorded, for example because the file stores no usable name or was uploaded before Anthropic began recording names.



set\_at: optional string or null

When the file says the label was applied, in UTC and whole seconds. Null or absent when it gives no time that can be read.

formatdate-time



NotApplicable object{ type: "not\_applicable" }

Labels are not read from files of this type, whether or not such a file could hold one.



type: optional "not\_applicable"

defaultnot\_applicable



Unreadable object{ type: "unreadable" }

No label could be read because of the file itself, for example because it is damaged or in an older Office format such as .doc.



type: optional "unreadable"

defaultunreadable



NotChecked object{ type: "not\_checked" }

The read was not made or not completed for a reason that has nothing to do with the file's content, such as a timeout.



type: optional "not\_checked"

defaultnot\_checked

size\_bytes: number or null

Size in bytes of the file's preferred downloadable variant, if known



FileDeleteResponse object{ type: "claude\_file\_deleted", id, claude\_file\_id }

Response for deleting a compliance file.



type: optional "claude\_file\_deleted"

Constant string confirming deletion

defaultclaude\_file\_deleted

claude\_file\_id: string

The ID of the file that was deleted



id: string⁠Deprecated

Use `claude_file_id` instead; it has the same value.

Use `claude_file_id` instead; `id` always has the same value.

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fhttp%2Fcompliance%2Fapps%2Fchats%2Ffiles+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
