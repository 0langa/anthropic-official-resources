# Files

API versionAPI version: 2023-06-01

LanguageLanguage: TypeScript

StabilityStability: Stable



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/typescript/files).

##### Endpoints

##### [Upload File](https://platform.claude.com/docs/en/api/typescript/files/upload?version=2023-06-01)

client.files.upload(params, options?): [FileMetadata](https://platform.claude.com/docs/en/api/typescript/files?version=2023-06-01)

POST/v1/files

##### [List Files](https://platform.claude.com/docs/en/api/typescript/files/list?version=2023-06-01)

client.files.list(params?, options?): PageCursor<[FileMetadata](https://platform.claude.com/docs/en/api/typescript/files?version=2023-06-01)>

GET/v1/files

##### [Download File](https://platform.claude.com/docs/en/api/typescript/files/download?version=2023-06-01)

client.files.download(fileID, params?, options?): Response

GET/v1/files/{file\_id}/content

##### [Get File Metadata](https://platform.claude.com/docs/en/api/typescript/files/retrieve_metadata?version=2023-06-01)

client.files.retrieveMetadata(fileID, params?, options?): [FileMetadata](https://platform.claude.com/docs/en/api/typescript/files?version=2023-06-01)

GET/v1/files/{file\_id}

##### [Delete File](https://platform.claude.com/docs/en/api/typescript/files/delete?version=2023-06-01)

client.files.delete(fileID, params?, options?): [DeletedFile](https://platform.claude.com/docs/en/api/typescript/files?version=2023-06-01)

DELETE/v1/files/{file\_id}

##### Models



interface DeletedFile { type: "file\_deleted"; id }



type?: "file\_deleted"

Deleted object type.

For file deletion, this is always `"file_deleted"`.

defaultfile\_deleted

id: string

ID of the deleted file.



interface FileMetadata { type: "file"; id; created\_at; /\* 5 more \*/ }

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



downloadable?: boolean

Whether the file can be downloaded.

defaultfalse



expires\_at?: string | null

RFC 3339 datetime string representing when the file will expire and become unavailable for download. Null if the file does not expire. For files uploaded with `expires_in_seconds`, this is the upload time plus that value.

formatdate-time

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Ftypescript%2Ffiles+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
