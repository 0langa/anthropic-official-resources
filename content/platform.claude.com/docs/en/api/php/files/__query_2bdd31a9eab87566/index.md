# Files

API versionAPI version: 2023-06-01

LanguageLanguage: PHP

StabilityStability: Stable



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/php/files).

##### Endpoints

##### [Upload File](https://platform.claude.com/docs/en/api/php/files/upload?version=2023-06-01)

$client->files->upload(FileParam | string file, ?int expiresInSeconds, ?string workspaceID): [FileMetadata](https://platform.claude.com/docs/en/api/php/files?version=2023-06-01)

POST/v1/files

##### [List Files](https://platform.claude.com/docs/en/api/php/files/list?version=2023-06-01)

$client->files->list(?list<string> ids, ?int limit, ?string page, ?string workspaceID): PageCursor<[FileMetadata](https://platform.claude.com/docs/en/api/php/files?version=2023-06-01)>

GET/v1/files

##### [Download File](https://platform.claude.com/docs/en/api/php/files/download?version=2023-06-01)

$client->files->download(string fileID, ?string workspaceID): download

GET/v1/files/{file\_id}/content

##### [Get File Metadata](https://platform.claude.com/docs/en/api/php/files/retrieve_metadata?version=2023-06-01)

$client->files->retrieveMetadata(string fileID, ?string workspaceID): [FileMetadata](https://platform.claude.com/docs/en/api/php/files?version=2023-06-01)

GET/v1/files/{file\_id}

##### [Delete File](https://platform.claude.com/docs/en/api/php/files/delete?version=2023-06-01)

$client->files->delete(string fileID, ?string workspaceID): [DeletedFile](https://platform.claude.com/docs/en/api/php/files?version=2023-06-01)

DELETE/v1/files/{file\_id}

##### Models



class [DeletedFile](https://platform.claude.com/docs/en/api/php/files?version=2023-06-01) { $type; $id; }



?Type type

Deleted object type.

For file deletion, this is always `"file_deleted"`.

string id

ID of the deleted file.



class [FileMetadata](https://platform.claude.com/docs/en/api/php/files?version=2023-06-01) { $type = 'file'; $id; $createdAt; /\* 5 more \*/ }



"file" type

Object type.

For files, this is always `"file"`.



string id

Unique object identifier.

The format and length of IDs may change over time.

\Datetime createdAt

RFC 3339 datetime string representing when the file was created.

string filename

Original filename of the uploaded file.

string mimeType

MIME type of the file.

int sizeBytes

Size of the file in bytes.

?bool downloadable

Whether the file can be downloaded.

?\Datetime expiresAt

RFC 3339 datetime string representing when the file will expire and become unavailable for download. Null if the file does not expire. For files uploaded with `expires_in_seconds`, this is the upload time plus that value.

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fphp%2Ffiles+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
