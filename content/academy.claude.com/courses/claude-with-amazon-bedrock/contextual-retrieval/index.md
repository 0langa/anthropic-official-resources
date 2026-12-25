Lesson 41 of 65 · Claude with Amazon BedrockContextual retrieval



**This course is retiring soon.**If you’re just starting, we recommend a newer course.Pass its quizzes before it retires to earn the badge.Your badge will stay valid.

See newer courses



# Contextual retrieval

Lesson 419 min

Sign in to save your progressYou can keep reading without an account, but completed lessons won’t be saved.

Not now[Sign in](https://academy.claude.com/login?returnTo=%2Fcourses%2Fclaude-with-amazon-bedrock%2Fcontextual-retrieval)

Embedded media: https://www.youtube-nocookie.com/embed/l65t\_hOz6Pc?enablejsapi=1&origin=https%3A%2F%2Facademy.claude.com&rel=0

[Watch on YouTube(opens in new tab)](https://www.youtube.com/watch?v=l65t_hOz6Pc)

The notebooks for this course aren't available here.

Contextual retrieval is a technique that improves RAG pipeline accuracy by solving a fundamental problem: when you split a document into chunks, each chunk loses its connection to the broader document context.

![Text chunks, two citing incident INC-2023-Q4-011, and the source document feed a prompt asking Claude to situate the chunk.](https://academy.claude.com/assets/media/e3b6f9ccb54e4c38966ff1e694675a8d2227d273053cbaaffa2810417dd87faa.png)

The basic idea is simple. After chunking your source document, you ask Claude to add context to each chunk before storing it in your retriever database. This pre-processing step helps "situate" each chunk within the larger document.

## How It Works[](https://academy.claude.com/courses/claude-with-amazon-bedrock/contextual-retrieval)

For each text chunk, you send both the chunk and the original source document to Claude with a prompt like this:

```
Write a short and succinct snippet of text to situate this chunk within the 
overall source document for the purposes of improving search retrieval of the chunk.

Here is the original source document:
<document>
{source_text}
</document>

Here is the chunk we want to situate within the whole document:
<chunk>
{text_chunk}
</chunk>

Answer only with the succinct context and nothing else.
```



Claude might generate context like: "This section is from a larger report about a cross-discipline group. It includes mention of INC-2023-04-011, which is also mentioned in the Cybersecurity Analysis section."

![Claude's context snippet plus an input chunk headed "Section 1: Software Engineering" merge into one contextualized chunk.](https://academy.claude.com/assets/media/7f95046530589905e2e8e53619707a534e4b0c553c1712984a966f50018ac0e7.png)

You then combine this generated context with the original chunk text to create a "contextualized chunk" that gets stored in your vector and BM25 indexes.

## Handling Large Documents[](https://academy.claude.com/courses/claude-with-amazon-bedrock/contextual-retrieval)

If your source document is too large to fit in a single prompt, you can provide a reduced set of context instead of the entire document.

![Nine chunks of a document, with only chunks 1 to 3 and 7 and 8 given as context for the target chunk 9, described below.](https://academy.claude.com/assets/media/b49c017cccefae15428c772611ccadc13f896136a87b9f76dc976919ff761f88.png)

For any given chunk you're contextualizing, include:

- A few chunks from the start of the document (often containing summaries or abstracts)
- Chunks immediately preceding the target chunk (providing local context)

This approach gives Claude enough information to generate meaningful context without overwhelming the prompt with the entire document.

## Implementation Example[](https://academy.claude.com/courses/claude-with-amazon-bedrock/contextual-retrieval)

Here's a basic implementation of the contextual retrieval function:

python

```
def add_context(text_chunk, source_text):
    prompt = f"""
    Write a short and succinct snippet of text to situate this chunk within the 
    overall source document for the purposes of improving search retrieval of the chunk.
    
    Here is the original source document:
    <document>
    {source_text}
    </document>
    
    Here is the chunk we want to situate within the whole document:
    <chunk>
    {text_chunk}
    </chunk>
    
    Answer only with the succinct context and nothing else.
    """
    
    messages = []
    add_user_message(messages, prompt)
    result = chat(messages)
    
    return result["text"] + "\n" + text_chunk
```

When processing your document chunks, you'd loop through each one and generate contextualized versions:

python

```
# Add context to each chunk, then add to the retriever
for i, chunk in enumerate(chunks):
    # Build context from start chunks and preceding chunks
    context_parts = []
    context_parts.extend(chunks[:min(num_start_chunks, len(chunks))])
    
    start_idx = max(0, i - num_prev_chunks)
    context_parts.extend(chunks[start_idx:i])
    
    context = "\n".join(context_parts)
    
    contextualized_chunk = add_context(chunk, context)
    retriever.add_document({"content": contextualized_chunk})
```

## Expected Results[](https://academy.claude.com/courses/claude-with-amazon-bedrock/contextual-retrieval)

The generated context provides valuable information about document structure and relationships. For example, Claude might describe a chunk as "Section 2 of an Annual Interdisciplinary Research Review, detailing software engineering efforts to resolve stability issues in Project Phoenix. It follows the Methodology section and precedes Financial Analysis, forming part of a comprehensive report that covers ten research domains across the organization."

This additional context helps the retrieval system better understand not just what each chunk contains, but how it fits into the larger document structure and relates to other sections. While you might not see dramatic improvements with simple documents, contextual retrieval becomes increasingly valuable as your documents become more complex with intricate cross-references and dependencies between sections.

Was this helpful?
