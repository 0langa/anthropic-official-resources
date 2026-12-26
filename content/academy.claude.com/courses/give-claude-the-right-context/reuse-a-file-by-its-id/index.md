Lesson 2 of 11 · Give Claude the right contextReuse a file with the Files API

# Reuse a file with the Files API

Lesson 28 min

Sign in to save your progressYou can keep reading without an account, but completed lessons won’t be saved.

Not now[Sign in](https://academy.claude.com/login?returnTo=%2Fcourses%2Fgive-claude-the-right-context%2Freuse-a-file-by-its-id)

A company's app answers employees' questions about the employee handbook. The app sends Claude the whole handbook with every question an employee asks, such as "How many vacation days do I get?" The handbook is a long PDF that's the same in every request. Only the question changes.

The Files API is the part of the Claude API that stores your files. **With the Files API, the company's app uploads the employee handbook once. Then each request sends a short file ID in place of the whole handbook.** A small request reaches the API faster and stays under the API's limit on request size.

## Upload a file to the Files API[](https://academy.claude.com/courses/give-claude-the-right-context/reuse-a-file-by-its-id)

Upload the handbook with `client.files.upload()`. Anthropic stores the handbook and returns a file ID:

python

```
import anthropic

client = anthropic.Anthropic()

with open("handbook.pdf", "rb") as f:
    uploaded = client.files.upload(
        file=("handbook.pdf", f, "application/pdf"),  # name, file, format
    )

file_id = uploaded.id
print(file_id)  # file_011CNha8iCJcU1wXNR6q4V8w
```

Your app sends this file ID in every later request about the handbook. So keep the file ID on your server.



The Files API doesn't know which of your app's users uploaded a file. So if your app lets users upload their own files, save each file ID on your server with the user who uploaded it. Never send a file ID that a user gave you, because it could name another user's file. The Files API docs explain [how to keep your users' files apart(opens in new tab)](https://platform.claude.com/docs/en/build-with-claude/files).



The Files API works on the Claude API, Claude Platform on AWS, and Claude Models on Google Cloud (Anthropic managed). It isn't available on Amazon Bedrock or on Claude Models on Google Cloud (Google managed). On Microsoft Foundry, the Files API needs a deployment hosted on Anthropic.

If your organization has a [zero data retention agreement(opens in new tab)](https://platform.claude.com/docs/en/manage-claude/api-and-data-retention) with Anthropic, that agreement doesn't cover the Files API, because Anthropic stores the files you upload.

## Send the file ID in place of the file[](https://academy.claude.com/courses/give-claude-the-right-context/reuse-a-file-by-its-id)

To use the handbook in a request, send the handbook's file ID in a document block. A document block is a block with `type` set to `"document"`. In the document block's `source`, set `type` to `"file"` and `file_id` to the handbook's file ID. The `ask()` function below sends any question with the handbook's file ID:

python

```
def ask(question):
    content = [
        {
            "type": "document",
            "source": {"type": "file", "file_id": file_id},  # the handbook's file ID
        },
        {"type": "text", "text": question},
    ]
    return client.messages.create(
        model="claude-opus-5-5",
        max_tokens=4096,
        messages=[{"role": "user", "content": content}],
    )


# Two questions, one upload
leave = ask("How many weeks of parental leave do employees get?")
vacation = ask("Can I carry unused vacation days into next year?")
```

**A file ID makes each request smaller but not cheaper.** Your app sends a short ID in place of the PDF. But the API still gives Claude the whole handbook for each question. So the handbook counts as input tokens in every request, as it would without a file ID.

Quick check

Your app answers customers' questions about a long product manual. Right now the app sends the manual as base64 with every question. What changes if the app uploads the manual once and sends the manual's file ID instead?

Each request gets smaller, but the manual still counts as input tokens every time  Each request uses fewer input tokens  Nothing changes, because the manual is the same size

## Switch to a new file ID when the handbook changes[](https://academy.claude.com/courses/give-claude-the-right-context/reuse-a-file-by-its-id)

An uploaded file lasts until you delete the file with `client.files.delete(file_id)`. A deleted file can't be recovered.

You can't edit an uploaded file either. So when the handbook changes, replace the file in this order:

1. Upload the new handbook, and save the new file ID.
2. Switch your requests to the new file ID.
3. Delete the old file.

Delete the old file last, because a request that still uses the old file ID fails with a 404 error once the old file is gone.



If you need a file only for a while, set [`expires_in_seconds`(opens in new tab)](https://platform.claude.com/docs/en/build-with-claude/files) when you upload the file. The file then expires on its own after the time you set, from 1 hour to 90 days. You can't change that time after the upload.

Below, upload a new handbook, switch file IDs or delete a file. Then send the question again.

Simulation: upload a new employee handbook, switch the file ID, and delete the old file. Try the steps in different orders, and send a question after each step to see which handbook Claude reads, or whether the request fails.

The company's app

file\_id = "file\_011CNha8…"

How many weeks of parental leave do employees get?

Send the question

Request 1file\_011CNha8…



Claude reads the old handbook.

Parental leave: 12 weeks

Uploaded files

Start over

Old handbook

Parental leave: 12 weeks

file\_011CNha8…

The company's app sends this file IDDelete

New handbook

Not uploaded

Upload

## Key takeaways[](https://academy.claude.com/courses/give-claude-the-right-context/reuse-a-file-by-its-id)

- Upload a file you send in many requests once and send its file ID instead, because a short ID keeps each request small.
- A file ID makes requests smaller but not cheaper, because the file still counts as input tokens in every request.
- Switch your requests to a newly uploaded file before you delete the old file, because a request that names a deleted file fails.

Was this helpful?
