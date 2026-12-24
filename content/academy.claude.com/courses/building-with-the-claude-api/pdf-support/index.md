Lesson 41 of 67 · Building with the Claude APIPDF support



**This course is retiring soon.**If you’re just starting, we recommend a newer course.Pass its quizzes before it retires to earn the badge.Your badge will stay valid.

See newer courses



# PDF support

Lesson 414 min

Sign in to save your progressYou can keep reading without an account, but completed lessons won’t be saved.

Not now[Sign in](https://academy.claude.com/login?returnTo=%2Fcourses%2Fbuilding-with-the-claude-api%2Fpdf-support)

Embedded media: https://www.youtube-nocookie.com/embed/PrwGTZd-4ac?enablejsapi=1&origin=https%3A%2F%2Facademy.claude.com&rel=0

[Watch on YouTube(opens in new tab)](https://www.youtube.com/watch?v=PrwGTZd-4ac)

Download `earth.zip` from the Downloads section at the end of this lesson, unzip it, and put `earth.pdf` in the same folder as your code. The PDF is an excerpt from the Wikipedia article [Earth(opens in new tab)](https://en.wikipedia.org/wiki/Earth), by Wikipedia contributors, shared under [CC BY-SA 4.0(opens in new tab)](https://creativecommons.org/licenses/by-sa/4.0/).

Claude can read and analyze PDF files directly, making it a powerful tool for document processing. This capability works similarly to image processing, but with a few key differences in how you structure your code.

## Setting Up PDF Processing[](https://academy.claude.com/courses/building-with-the-claude-api/pdf-support)

To process a PDF file with Claude, you'll use nearly identical code to what you'd use for images. The main differences are in the file type specifications and variable names for clarity.

Here's how to modify your existing image processing code for PDFs:

python

```
with open("earth.pdf", "rb") as f:
    file_bytes = base64.standard_b64encode(f.read()).decode("utf-8")

messages = []

add_user_message(
    messages,
    [
        {
            "type": "document",
            "source": {
                "type": "base64",
                "media_type": "application/pdf",
                "data": file_bytes,
            },
        },
        {"type": "text", "text": "Summarize the document in one sentence"},
    ],
)

chat(messages)
```

## Key Changes from Image Processing[](https://academy.claude.com/courses/building-with-the-claude-api/pdf-support)

When adapting your image processing code for PDFs, you need to update several elements:

- Change the file extension from `.png` to `.pdf`
- Update the variable name from `image_bytes` to `file_bytes` for clarity
- Set the type to `"document"` instead of `"image"`
- Change the media type to `"application/pdf"` instead of `"image/png"`

## What Claude Can Extract from PDFs[](https://academy.claude.com/courses/building-with-the-claude-api/pdf-support)

Claude's PDF processing capabilities go beyond simple text extraction. It can analyze and understand:

- Text content throughout the document
- Images and charts embedded in the PDF
- Tables and their data relationships
- Document structure and formatting

This makes Claude essentially a one-stop solution for extracting any type of information from PDF documents, whether you need summaries, data analysis, or specific content extraction.

![earth.pdf open over the notebook code, showing page 1 of 3 of the Wikipedia article Earth with a photo of Earth.](https://academy.claude.com/assets/media/6cc28f96e5c7497f59f73de8868a22b1d33047ea4074f99dd4e0d993b16ebe90.jpg)

The example above shows Claude successfully processing a Wikipedia article about Earth that was saved as a PDF, demonstrating how it can understand and summarize complex document content in a single sentence.

## Downloads

- 

  ### Sample PDF (earth.zip)

  Contains earth.pdf, four pages from the Wikipedia article Earth (CC BY-SA 4.0).

  [Download](https://academy.claude.com/assets/v1/earth-cy92tvmb.zip)

Was this helpful?
