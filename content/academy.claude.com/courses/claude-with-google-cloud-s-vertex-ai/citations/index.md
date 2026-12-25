Lesson 45 of 66 · Claude on Google CloudCitations



**This course is retiring soon.**If you’re just starting, we recommend a newer course.Pass its quizzes before it retires to earn the badge.Your badge will stay valid.

See newer courses



# Citations

Lesson 457 min

Sign in to save your progressYou can keep reading without an account, but completed lessons won’t be saved.

Not now[Sign in](https://academy.claude.com/login?returnTo=%2Fcourses%2Fclaude-with-google-cloud-s-vertex-ai%2Fcitations)

Embedded media: https://www.youtube-nocookie.com/embed/0sIKuQAo6hA?enablejsapi=1&origin=https%3A%2F%2Facademy.claude.com&rel=0

[Watch on YouTube(opens in new tab)](https://www.youtube.com/watch?v=0sIKuQAo6hA)

Download `earth.zip` from the Downloads section at the end of this lesson, unzip it, and put `earth.pdf` in the same folder as your code. The PDF is an excerpt from the Wikipedia article [Earth(opens in new tab)](https://en.wikipedia.org/wiki/Earth), by Wikipedia contributors, shared under [CC BY-SA 4.0(opens in new tab)](https://creativecommons.org/licenses/by-sa/4.0/).

When Claude answers questions based on documents you provide, users might assume it's just pulling information from its training data. But what if Claude is actually citing specific sources? The citations feature lets you show users exactly where Claude found its information, building trust and transparency into your AI applications.

## Why Citations Matter[](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/citations)

Without citations, users see Claude's responses as coming from memory. They have no way to verify the information or understand that it's based on specific documents you provided. Citations solve this by showing users the exact source material Claude used to generate each part of its response.

## Enabling Citations[](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/citations)

To enable citations, add two fields to your document message:

python

```
{
  "type": "document",
  "source": {
    "type": "base64",
    "media_type": "application/pdf",
    "data": file_bytes,
  },
  "title": "earth.pdf",
  "citations": { "enabled": True }
}
```

The `title` field gives your document a name that appears in citations. The `citations` field with `enabled: True` tells Claude to track where it finds information.

## Citation Structure[](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/citations)

When citations are enabled, Claude's response becomes more complex. Instead of simple text, you get structured content with citation information:

![Example values for the five citation fields listed below: a sentence of cited text, index 0, "earth.pdf", pages 4 and 5.](https://academy.claude.com/assets/media/56c7c5b70fa833eb8c6e322d4b92799c6ec48947be5d0d0298e94dcc8079e3d5.png)

Each citation contains:

- **cited\_text** - The exact text Claude is referencing from your document
- **document\_index** - Which document (if you provided multiple)
- **document\_title** - The title you assigned to the document
- **start\_page\_number** - Where the cited text begins
- **end\_page\_number** - Where the cited text ends

## Building Citation Interfaces[](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/citations)

The real power of citations comes from building user interfaces that display them. You can create numbered references in the text that link to detailed citation information:

![Claude artifact on how Earth's atmosphere formed, with numbered references 1 to 7 and one cited sentence highlighted.](https://academy.claude.com/assets/media/af769f474a2d21de772a58efb7c96022ee63a6049009a79b9c7a6abaf724bc67.png)

When users hover over or click citation numbers, they see exactly which document and pages Claude referenced. This transparency helps users verify information and builds confidence in Claude's responses.

## Citations with Plain Text[](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/citations)

Citations aren't limited to PDFs. You can also use them with plain text documents:

python

```
{
  "type": "document", 
  "source": {
    "type": "text",
    "media_type": "text/plain",
    "data": article_text,
  },
  "title": "earth article",
  "citations": { "enabled": True }
}
```

With plain text, you get `CitationCharLocation` objects instead of page locations. These provide character positions within the text, allowing you to highlight the exact sentences or paragraphs Claude referenced.

## When to Use Citations[](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/citations)

Citations are essential when:

- Users need to verify information accuracy
- You're working with sensitive or important documents
- Transparency about sources builds trust in your application
- Users might want to read the original source material

By implementing citations, you transform Claude from a "black box" that gives answers into a transparent system that shows its work, making your AI applications more trustworthy and verifiable.

## Downloads

- 

  ### Sample PDF (earth.zip)

  Contains earth.pdf, four pages from the Wikipedia article Earth (CC BY-SA 4.0).

  [Download](https://academy.claude.com/assets/v1/earth-cy92tvmb.zip)

Was this helpful?
