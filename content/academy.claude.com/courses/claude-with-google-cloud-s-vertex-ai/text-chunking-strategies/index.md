Lesson 35 of 66 · Claude on Google CloudText chunking strategies



**This course is retiring soon.**If you’re just starting, we recommend a newer course.Pass its quizzes before it retires to earn the badge.Your badge will stay valid.

See newer courses



# Text chunking strategies

Lesson 3510 min

Sign in to save your progressYou can keep reading without an account, but completed lessons won’t be saved.

Not now[Sign in](https://academy.claude.com/login?returnTo=%2Fcourses%2Fclaude-with-google-cloud-s-vertex-ai%2Ftext-chunking-strategies)

Embedded media: https://www.youtube-nocookie.com/embed/\_qUlhTDkp8Q?enablejsapi=1&origin=https%3A%2F%2Facademy.claude.com&rel=0

[Watch on YouTube(opens in new tab)](https://www.youtube.com/watch?v=_qUlhTDkp8Q)

Download `report.zip` from the Downloads section at the end of this lesson, unzip it, and put `report.md` in the same folder as your code. The notebooks for this course aren't available here.

Text chunking is one of the most critical steps in building a RAG (Retrieval Augmented Generation) pipeline. How you break up your documents directly impacts the quality of your entire system. A poor chunking strategy can lead to irrelevant context being inserted into your prompts, causing your AI to give completely wrong answers.

![One source document, an annual financial report, with an arrow to six boxes labeled "Chunk #1" through "Chunk #6".](https://academy.claude.com/assets/media/03ad074a9e3f24d799e4ac805037f211eb396dd141c2c6ac59fb2dc9d8b2bd6d.png)

Consider this example: you have a document with sections on medical research and software engineering. If you chunk poorly, a user asking "How many bugs did engineers fix this year?" might get information about medical research instead of software engineering, simply because the medical section happened to contain the word "bug" in a different context.

![Output chunks where the medical research section says a "bug" and the software engineering section says "infection vectors".](https://academy.claude.com/assets/media/0a0f4bb26fa8c6fb5cf0245c1124101e1c0bdcf835cef8d3b045d8c3e069ab5a.png)

This demonstrates why chunking strategy matters so much. The goal is to create chunks that maintain semantic coherence and provide meaningful context when retrieved.

![The user's question and a chunk of the document calling XDR-47 a "bug" go into the prompt's user_question and report tags.](https://academy.claude.com/assets/media/a62744c2b485f4fef2941da5905df33efe4b85939c8cc1d2871d48712c8cdabe.png)

## Three Main Chunking Strategies[](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/text-chunking-strategies)

![Size-based adds overlap for context, structure-based needs a known structure, semantic-based is costly but more relevant.](https://academy.claude.com/assets/media/6bbe9453171bfc5925e9574162beeba6e2c3d608d06d52bd8c2458edccb71a4a.png)

There are three primary approaches to chunking text, each with distinct advantages and trade-offs:

- **Size-based:** Divide text into strings of equal length
- **Structure-based:** Split based on document structure (headers, paragraphs, sections)
- **Semantic-based:** Group related sentences or sections using NLP techniques

## Size-Based Chunking[](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/text-chunking-strategies)

Size-based chunking is the most straightforward approach. You simply divide your document into chunks of approximately equal character or word count. It's easy to implement and works reliably across different document types.

![A 325-character document split into 3 chunks of about 108 characters, cutting words in two, such as "signific" then "ant".](https://academy.claude.com/assets/media/35120558617205d6a68e8fc2799d33c104296832d923f4e5d75f378ee25929cd.png)

However, this approach has clear downsides. Words get cut off mid-sentence, and chunks lose important context. For example, a chunk might not include the section header that would explain what the content is actually about.

![Three size-based chunks cut mid-word: "signific" ends the first, "ant strides" starts the second, and "ng" starts the third.](https://academy.claude.com/assets/media/fecf35c6b77511dff3a0cecc2efdae1dc26d80de1fb3c5803062e8d43c49ca7b.png)

The solution is to add overlap between chunks. Each chunk includes some characters from neighboring chunks, ensuring better context preservation and avoiding abrupt cutoffs.

![Overlap widens a chunk in the source document so the output chunk keeps the whole Section 1 and Section 2 headers.](https://academy.claude.com/assets/media/46f5d3dc0aaa3c2e1fcbd110dfffc8730112922367b3b5001531d29b3ba0116f.png)

Here's a basic implementation of character-based chunking with overlap:

python

```
def chunk_by_char(text, chunk_size=150, chunk_overlap=20):
    chunks = []
    start_idx = 0
    
    while start_idx < len(text):
        end_idx = min(start_idx + chunk_size, len(text))
        chunk_text = text[start_idx:end_idx]
        chunks.append(chunk_text)
        
        start_idx = (
            end_idx - chunk_overlap if end_idx < len(text) else len(text)
        )
    
    return chunks
```

## Structure-Based Chunking[](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/text-chunking-strategies)

Structure-based chunking leverages the natural organization of your documents. If you're working with markdown files, you can split on headers. For other formats, you might split on paragraphs or other structural elements.

![Source document split at its markdown headers into three chunks: an opening line, Medical Research, and Software Engineering.](https://academy.claude.com/assets/media/a07a9c97f7bdcfd571945d799a189043804e96751d509e2ec9e6f2e2ad4ab836.png)

This approach works beautifully when you have guarantees about document structure. For markdown documents, you can split on section headers:

python

```
import re

def chunk_by_section(document_text):
    pattern = r'\n## '
    return re.split(pattern, document_text)
```

The major limitation is that many documents don't have consistent structure. Plain text files, PDFs, or user-uploaded documents might not have clear structural markers to split on.

## Semantic-Based Chunking[](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/text-chunking-strategies)

Semantic-based chunking is the most sophisticated approach. It analyzes the meaning and relationships between sentences to group related content together. This typically involves:

- Breaking text into sentences
- Using NLP techniques to measure semantic similarity
- Grouping related sentences into coherent chunks

While this can produce the highest quality chunks, it's computationally expensive and more complex to implement. For most applications, the simpler approaches work well enough.

## Practical Implementation[](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/text-chunking-strategies)

Here's a sentence-based chunking function that offers a good middle ground:

python

```
def chunk_by_sentence(text, max_sentences_per_chunk=5, overlap_sentences=1):
    sentences = re.split(r'(?<=[.!?])\s+', text)
    chunks = []
    start_idx = 0
    
    while start_idx < len(sentences):
        end_idx = min(start_idx + max_sentences_per_chunk, len(sentences))
        current_chunk = sentences[start_idx:end_idx]
        chunks.append(' '.join(current_chunk))
        
        start_idx += max_sentences_per_chunk - overlap_sentences
        
        if start_idx < 0:
            start_idx = 0
    
    return chunks
```

## Choosing the Right Strategy[](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/text-chunking-strategies)

Your choice of chunking strategy depends entirely on your specific use case:

- **Consistent document structure:** Use structure-based chunking for the cleanest results
- **Mixed document types:** Sentence-based chunking often works well
- **Code or technical content:** Character-based chunking is most reliable
- **Unknown document formats:** Character-based chunking is your safest bet

Remember that chunking is often an iterative process. Start with a simple approach, test it with your specific documents and use cases, then refine based on the results. The "best" chunking strategy is the one that works reliably for your particular data and requirements.

## Downloads

- 

  ### Sample report (report.zip)

  Contains report.md, the fictional report this section searches.

  [Download](https://academy.claude.com/assets/v1/report-k0tv13nc.zip)

Was this helpful?
