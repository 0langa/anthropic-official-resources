# Files

API versionAPI version: 2023-06-01

LanguageLanguage: Go

StabilityStability: Beta



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/go/beta/files).

##### Endpoints

##### [Upload File](https://platform.claude.com/docs/en/api/go/beta/files/upload?version=2023-06-01)

client.Beta.Files.Upload(ctx, params) (\*[BetaFileMetadata](https://platform.claude.com/docs/en/api/go/beta/files?version=2023-06-01), error)

POST/v1/files

##### [List Files](https://platform.claude.com/docs/en/api/go/beta/files/list?version=2023-06-01)

client.Beta.Files.List(ctx, params) (\*PageCursor[[BetaFileMetadata](https://platform.claude.com/docs/en/api/go/beta/files?version=2023-06-01)], error)

GET/v1/files

##### [Download File](https://platform.claude.com/docs/en/api/go/beta/files/download?version=2023-06-01)

client.Beta.Files.Download(ctx, fileID, query) (\*Response, error)

GET/v1/files/{file\_id}/content

##### [Get File Metadata](https://platform.claude.com/docs/en/api/go/beta/files/retrieve_metadata?version=2023-06-01)

client.Beta.Files.GetMetadata(ctx, fileID, query) (\*[BetaFileMetadata](https://platform.claude.com/docs/en/api/go/beta/files?version=2023-06-01), error)

GET/v1/files/{file\_id}

##### [Delete File](https://platform.claude.com/docs/en/api/go/beta/files/delete?version=2023-06-01)

client.Beta.Files.Delete(ctx, fileID, body) (\*[BetaDeletedFile](https://platform.claude.com/docs/en/api/go/beta/files?version=2023-06-01), error)

DELETE/v1/files/{file\_id}

##### Models



type BetaDeletedFile struct { Type: "file\_deleted"; ID }



Type BetaDeletedFileType Optional

Deleted object type.

For file deletion, this is always `"file_deleted"`.

defaultfile\_deleted

ID string

ID of the deleted file.



type BetaFileMetadata struct { Type: "file"; ID; CreatedAt; /\* 6 more \*/ }



Type File

Object type.

For files, this is always `"file"`.



ID string

Unique object identifier.

The format and length of IDs may change over time.



CreatedAt Time

RFC 3339 datetime string representing when the file was created.

formatdate-time



Filename string

Original filename of the uploaded file.

minLength1

maxLength500



MimeType string

MIME type of the file.

minLength1

maxLength255



SizeBytes int64

Size of the file in bytes.

minimum0



Downloadable bool Optional

Whether the file can be downloaded.

defaultfalse



ExpiresAt Time Optional

RFC 3339 datetime string representing when the file will expire and become unavailable for download. Null if the file does not expire. For files uploaded with `expires_in_seconds`, this is the upload time plus that value.

formatdate-time



Scope [BetaFileScope](https://platform.claude.com/docs/en/api/go/beta/files?version=2023-06-01) Optional

The scope of this file, indicating the context in which it was created (e.g., a session).

Type Session

The type of scope (e.g., `"session"`).

ID string

The ID of the scoping resource (e.g., the session ID).



type BetaFileScope struct { Type: "session"; ID }

Type Session

The type of scope (e.g., `"session"`).

ID string

The ID of the scoping resource (e.g., the session ID).

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fgo%2Fbeta%2Ffiles+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
