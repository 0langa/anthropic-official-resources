# Files

API versionAPI version: 2023-06-01

LanguageLanguage: Ruby

StabilityStability: Stable



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/ruby/files).

##### Endpoints

##### [Upload File](https://platform.claude.com/docs/en/api/ruby/files/upload?version=2023-06-01)

files.upload(\*\*kwargs) -> [FileMetadata](https://platform.claude.com/docs/en/api/ruby/files?version=2023-06-01)

POST/v1/files

##### [List Files](https://platform.claude.com/docs/en/api/ruby/files/list?version=2023-06-01)

files.list(\*\*kwargs) -> PageCursor<[FileMetadata](https://platform.claude.com/docs/en/api/ruby/files?version=2023-06-01)>

GET/v1/files

##### [Download File](https://platform.claude.com/docs/en/api/ruby/files/download?version=2023-06-01)

files.download(file\_id, \*\*kwargs) -> StringIO

GET/v1/files/{file\_id}/content

##### [Get File Metadata](https://platform.claude.com/docs/en/api/ruby/files/retrieve_metadata?version=2023-06-01)

files.retrieve\_metadata(file\_id, \*\*kwargs) -> [FileMetadata](https://platform.claude.com/docs/en/api/ruby/files?version=2023-06-01)

GET/v1/files/{file\_id}

##### [Delete File](https://platform.claude.com/docs/en/api/ruby/files/delete?version=2023-06-01)

files.delete(file\_id, \*\*kwargs) -> [DeletedFile](https://platform.claude.com/docs/en/api/ruby/files?version=2023-06-01)

DELETE/v1/files/{file\_id}

##### Models



class DeletedFile { type: :file\_deleted, id }



type: optional :file\_deleted

Deleted object type.

For file deletion, this is always `"file_deleted"`.

id: String

ID of the deleted file.



class FileMetadata { type: :file, id, created\_at, 5 more }



type: :file

Object type.

For files, this is always `"file"`.



id: String

Unique object identifier.

The format and length of IDs may change over time.



created\_at: Time

RFC 3339 datetime string representing when the file was created.

formatdate-time



filename: String

Original filename of the uploaded file.

minLength1

maxLength500



mime\_type: String

MIME type of the file.

minLength1

maxLength255



size\_bytes: Integer

Size of the file in bytes.

minimum0

downloadable: optional bool

Whether the file can be downloaded.



expires\_at: optional Time | nil

RFC 3339 datetime string representing when the file will expire and become unavailable for download. Null if the file does not expire. For files uploaded with `expires_in_seconds`, this is the upload time plus that value.

formatdate-time

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fruby%2Ffiles+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
