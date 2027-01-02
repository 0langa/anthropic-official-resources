# Files

API versionAPI version: 2023-06-01

LanguageLanguage: CLI

StabilityStability: Beta



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/cli/beta/files).

##### Endpoints

##### [Upload File](https://platform.claude.com/docs/en/api/cli/beta/files/upload?version=2023-06-01)

$ ant beta:files upload

POST/v1/files

##### [List Files](https://platform.claude.com/docs/en/api/cli/beta/files/list?version=2023-06-01)

$ ant beta:files list

GET/v1/files

##### [Download File](https://platform.claude.com/docs/en/api/cli/beta/files/download?version=2023-06-01)

$ ant beta:files download

GET/v1/files/{file\_id}/content

##### [Get File Metadata](https://platform.claude.com/docs/en/api/cli/beta/files/retrieve_metadata?version=2023-06-01)

$ ant beta:files retrieve-metadata

GET/v1/files/{file\_id}

##### [Delete File](https://platform.claude.com/docs/en/api/cli/beta/files/delete?version=2023-06-01)

$ ant beta:files delete

DELETE/v1/files/{file\_id}

##### Models



beta\_deleted\_file: object{ type: "file\_deleted", id }



type: optional "file\_deleted"

Deleted object type.

For file deletion, this is always `"file_deleted"`.

id: string

ID of the deleted file.



beta\_file\_metadata: object{ type: "file", id, created\_at, 6 more }



type: "file"

Object type.

For files, this is always `"file"`.



id: string

Unique object identifier.

The format and length of IDs may change over time.



created\_at: string

RFC 3339 datetime string representing when the file was created.

formatdate-time



filename: string

Original filename of the uploaded file.

minLength1

maxLength500



mime\_type: string

MIME type of the file.

minLength1

maxLength255



size\_bytes: number

Size of the file in bytes.

minimum0

downloadable: optional boolean

Whether the file can be downloaded.



expires\_at: optional string

RFC 3339 datetime string representing when the file will expire and become unavailable for download. Null if the file does not expire. For files uploaded with `expires_in_seconds`, this is the upload time plus that value.

formatdate-time



scope: optional object{ type: "session", id }

The scope of this file, indicating the context in which it was created (e.g., a session).

type: "session"

The type of scope (e.g., `"session"`).

id: string

The ID of the scoping resource (e.g., the session ID).



beta\_file\_scope: object{ type: "session", id }

type: "session"

The type of scope (e.g., `"session"`).

id: string

The ID of the scoping resource (e.g., the session ID).

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fcli%2Fbeta%2Ffiles+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
