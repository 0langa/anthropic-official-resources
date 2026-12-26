Lesson 1 of 11 · Give Claude the right contextSend Claude an image or a PDF

# Send Claude an image or a PDF

Lesson 110 min

Sign in to save your progressYou can keep reading without an account, but completed lessons won’t be saved.

Not now[Sign in](https://academy.claude.com/login?returnTo=%2Fcourses%2Fgive-claude-the-right-context%2Fsend-an-image-or-a-pdf)

Claude can answer questions about images and PDFs. For example, Claude can tell you the month with the highest sales in a chart or the refund deadline in a contract.

**To ask about a file, send the file in the same request as your question.**

## Put the image or PDF and the text in one message[](https://academy.claude.com/courses/give-claude-the-right-context/send-an-image-or-a-pdf)

A message's `content` is either a single string or a list of content blocks. If `content` is a single string, the API reads the string as text. To add an image or a PDF, make `content` a list of two blocks: one for the image or PDF and one for the text. Each block's `type` field tells the API what the block contains:

<table class="w-full text-body"><thead><tr><th class="border-b border-strong p-sm text-left font-medium">To send</th><th class="border-b border-strong p-sm text-left font-medium">Set <code class="cds-inline-code">type</code> to</th><th class="border-b border-strong p-sm text-left font-medium">The block is called</th></tr></thead><tbody><tr><td class="border-b p-sm">Text</td><td class="border-b p-sm"><code class="cds-inline-code">"text"</code></td><td class="border-b p-sm">a text block</td></tr><tr><td class="border-b p-sm">An image (JPEG, PNG, GIF or WebP)</td><td class="border-b p-sm"><code class="cds-inline-code">"image"</code></td><td class="border-b p-sm">an image block</td></tr><tr><td class="border-b p-sm">A PDF</td><td class="border-b p-sm"><code class="cds-inline-code">"document"</code></td><td class="border-b p-sm">a document block</td></tr></tbody></table>

Put the image or PDF block before the text block, because Claude tends to give better answers when the image or PDF comes first.

The image or PDF block also needs a `source` field, which you add to tell the API where the image or PDF comes from. The `source` can be one of three things:

- the image or PDF itself, written as text inside your request
- the public URL of an image or PDF
- the file ID that the Files API returned when you uploaded the image or PDF earlier

## Send an image whether you have the file, a URL or a file ID[](https://academy.claude.com/courses/give-claude-the-right-context/send-an-image-or-a-pdf)

Each example sends the drawing `vision-example.jpg` with the question "How many birds are in this picture?" Only the `source` field of the image block changes.

![A drawing of a sunset over mountains and water. Three small birds fly in the upper-left part of the sky.](https://academy.claude.com/assets/media/c09ba6036ce444d404eae5a650db71df561243513205fe28b6a10c4cb590c956.jpg)

*`vision-example.jpg`*

### Send the image file itself as base64[](https://academy.claude.com/courses/give-claude-the-right-context/send-an-image-or-a-pdf)

If the image has no public URL, the API would have nowhere to fetch the image from. Instead, you need to put the image itself in your request. A request is JSON, which is text. Base64 is a way to write any file as text. So convert the image to base64 and put that text in the image block's `data` field:

python

```
import base64

with open("vision-example.jpg", "rb") as f:
    image_data = base64.standard_b64encode(f.read()).decode("utf-8")

content = [
    {
        "type": "image",
        "source": {
            "type": "base64",
            "media_type": "image/jpeg",  # the image's format
            "data": image_data,  # the image as base64 text
        },
    },
    {"type": "text", "text": "How many birds are in this picture?"},
]
```

Send this `content` in a message, and Claude replies:

> There are **3 birds** in the picture, flying in the upper-left part of the sky.

### Send an image by its public URL[](https://academy.claude.com/courses/give-claude-the-right-context/send-an-image-or-a-pdf)

If the image already has a public URL, the API fetches the image from that URL. The URL must start with `https://`, or the API returns a 400 error. Put the URL in the image block's `source`:

python

```
{
    "type": "image",
    "source": {
        "type": "url",
        "url": "https://platform.claude.com/docs/images/vision-example.jpg",
    },
}
```

### Send an image you uploaded earlier by its file ID[](https://academy.claude.com/courses/give-claude-the-right-context/send-an-image-or-a-pdf)

If the image is large or goes in many of your requests, upload the image once with the Files API. The Files API stores the image and returns a file ID, a short string that names the stored image:

python

```
with open("vision-example.jpg", "rb") as f:
    uploaded = client.files.upload(
        file=("vision-example.jpg", f, "image/jpeg"),
    )
```

Then send `uploaded.id` in place of the image, and set the `type` inside `source` to `"file"`:

python

```
{
    "type": "image",
    "source": {"type": "file", "file_id": uploaded.id},
}
```

## Send a PDF in a document block[](https://academy.claude.com/courses/give-claude-the-right-context/send-an-image-or-a-pdf)

A PDF goes in a document block, which is a block with `type` set to `"document"`. If you send the PDF itself as base64, also set `media_type` to `application/pdf`:

python

```
with open("model-card.pdf", "rb") as f:
    pdf_data = base64.standard_b64encode(f.read()).decode("utf-8")

content = [
    {
        "type": "document",
        "source": {
            "type": "base64",
            "media_type": "application/pdf",
            "data": pdf_data,
        },
    },
    {"type": "text", "text": "What are the key findings in this document?"},
]
```

You can also send a PDF by URL or by file ID, in the `document` block's `source`.

For each page of a PDF, the API gives Claude two things: an image of the page and the page's text as a string. So Claude answers questions about a PDF's charts and diagrams, not only about the PDF's text.



**Put an image in an image block and a PDF in a document block.** If you send an image's file ID in a document block, the API returns a 400 error instead of Claude's answer. A PDF also can't have a password or encryption.

Below, pick a file and a way to send the file. See how your request changes.

Explorer: pick an image or a PDF, then pick a way to send that file: base64, a URL, or a file ID. See how each choice changes what your request includes.

File

ImagePDF

Source

base64URLfile ID

`"type": "image",``"source": {` `"type": "base64",` `"media_type": "image/jpeg",` `"data": "/9j/4AAQSkZJ…",``},`

Characters in "data"32,920

Your request includes the whole file, written as base64 text.

Blue lines just changed

The data field has 32,920 characters.

Quick check

Your app sends Claude a company's annual report as a PDF. The revenue for each quarter appears only in a bar chart, not in the report's text. A user asks which quarter had the highest revenue. Can Claude answer?

Yes, from the image of the page with the chart  No, because Claude gets only the PDF's text  Only if your app also sends the chart as an image block

## Choose between base64, a URL and a file ID[](https://academy.claude.com/courses/give-claude-the-right-context/send-an-image-or-a-pdf)

On the Claude API, you can send an image or a PDF as base64, by URL or by file ID. The best way depends on where the file is, how big the file is and how many of your requests include the file. Ask in this order:

1. Does the file have a public URL? Send the file by URL.
2. If not, is the file large or does the file go in many of your requests? Upload the file once and send the file ID.
3. Otherwise, send the file as base64.



Claude Platform on AWS and Claude Models on Google Cloud (Anthropic managed) also accept all three ways. Some cloud platforms don't. Amazon Bedrock and Claude Models on Google Cloud (Google managed) take only base64. On Microsoft Foundry, a file ID works only on a deployment hosted on Anthropic.

Your organization's admin can use the Claude Console to [turn off sending images and PDFs by URL(opens in new tab)](https://platform.claude.com/docs/en/build-with-claude/vision). If sending by URL is turned off, send the file as base64 or by file ID.

If your organization has a [zero data retention agreement(opens in new tab)](https://platform.claude.com/docs/en/manage-claude/api-and-data-retention) with Anthropic, that agreement doesn't cover the Files API, because Anthropic stores the files you upload.

Quick check

Your app lets lawyers ask Claude questions about contracts. Each contract is a private 80-page PDF on your server. A lawyer asks many questions about the same contract. How should your app send the contract?

Upload the contract once, then send its file ID  As base64 in every request  By the contract's URL on your server

## Key takeaways[](https://academy.claude.com/courses/give-claude-the-right-context/send-an-image-or-a-pdf)

- Put the image or PDF block before the text block in your message, because Claude tends to answer best when the file comes first.
- You don't need to pull charts out of a PDF, because Claude gets an image of every page along with the page's text.
- Upload a large or reused file that has no public URL and send the file ID, because base64 puts the whole file in every request.

Was this helpful?
