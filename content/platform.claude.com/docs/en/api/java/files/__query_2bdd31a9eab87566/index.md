# Files

API versionAPI version: 2023-06-01

LanguageLanguage: Java

StabilityStability: Stable



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/java/files).

##### Endpoints

##### [Upload File](https://platform.claude.com/docs/en/api/java/files/upload?version=2023-06-01)

[FileMetadata](https://platform.claude.com/docs/en/api/java/files?version=2023-06-01) files().upload(params, requestOptions = RequestOptions.none())

POST/v1/files

##### [List Files](https://platform.claude.com/docs/en/api/java/files/list?version=2023-06-01)

FileListPage files().list(params = FileListParams.none(), requestOptions = RequestOptions.none())

GET/v1/files

##### [Download File](https://platform.claude.com/docs/en/api/java/files/download?version=2023-06-01)

HttpResponse files().download(params = FileDownloadParams.none(), requestOptions = RequestOptions.none())

GET/v1/files/{file\_id}/content

##### [Get File Metadata](https://platform.claude.com/docs/en/api/java/files/retrieve_metadata?version=2023-06-01)

[FileMetadata](https://platform.claude.com/docs/en/api/java/files?version=2023-06-01) files().retrieveMetadata(params = FileRetrieveMetadataParams.none(), requestOptions = RequestOptions.none())

GET/v1/files/{file\_id}

##### [Delete File](https://platform.claude.com/docs/en/api/java/files/delete?version=2023-06-01)

[DeletedFile](https://platform.claude.com/docs/en/api/java/files?version=2023-06-01) files().delete(params = FileDeleteParams.none(), requestOptions = RequestOptions.none())

DELETE/v1/files/{file\_id}

##### Models



class DeletedFile { type; id; }



Optional<Type> type

Deleted object type.

For file deletion, this is always `"file_deleted"`.

String id

ID of the deleted file.



class FileMetadata { type = "file"; id; createdAt; /\* 5 more \*/ }



JsonValue type = "file"

Object type.

For files, this is always `"file"`.



String id

Unique object identifier.

The format and length of IDs may change over time.



OffsetDateTime createdAt

RFC 3339 datetime string representing when the file was created.

formatdate-time



String filename

Original filename of the uploaded file.

minLength1

maxLength500



String mimeType

MIME type of the file.

minLength1

maxLength255



long sizeBytes

Size of the file in bytes.

minimum0

Optional<Boolean> downloadable

Whether the file can be downloaded.



Optional<OffsetDateTime> expiresAt

RFC 3339 datetime string representing when the file will expire and become unavailable for download. Null if the file does not expire. For files uploaded with `expires_in_seconds`, this is the upload time plus that value.

formatdate-time

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fjava%2Ffiles+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
