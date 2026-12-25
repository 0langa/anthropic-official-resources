Lesson 36 of 65 · Claude with Amazon BedrockThe full RAG flow



**This course is retiring soon.**If you’re just starting, we recommend a newer course.Pass its quizzes before it retires to earn the badge.Your badge will stay valid.

See newer courses



# The full RAG flow

Lesson 364 min

Sign in to save your progressYou can keep reading without an account, but completed lessons won’t be saved.

Not now[Sign in](https://academy.claude.com/login?returnTo=%2Fcourses%2Fclaude-with-amazon-bedrock%2Fthe-full-rag-flow)

Embedded media: https://www.youtube-nocookie.com/embed/aTjp3RrWyfk?enablejsapi=1&origin=https%3A%2F%2Facademy.claude.com&rel=0

[Watch on YouTube(opens in new tab)](https://www.youtube.com/watch?v=aTjp3RrWyfk)

Now that we've covered the basics of RAG, text chunking, and embeddings, let's walk through the complete RAG pipeline step by step. This detailed example will show you exactly how all the pieces fit together in a real implementation.

## Step 1: Chunk Your Source Text[](https://academy.claude.com/courses/claude-with-amazon-bedrock/the-full-rag-flow)

First, we take our source document and break it into manageable chunks. For this example, we'll use two simple text sections:

- Section 1: Medical Research - "This year saw significant strides in our understanding of XDR-47, a 'bug' we have not seen before."
- Section 2: Software Engineering - "This division dedicated significant effort to studying various infection vectors in our distributed systems"

## Step 2: Generate Embeddings[](https://academy.claude.com/courses/claude-with-amazon-bedrock/the-full-rag-flow)

Next, we convert each text chunk into numerical embeddings. To make this concept clear, let's imagine we have a perfect embedding model that always returns exactly two numbers, and we know what each number represents:

![Two text chunks pass through an imaginary embedding model, with arrows marking the medical and software engineering numbers.](https://academy.claude.com/assets/media/7167baedf645f8c9620b90bc9246a1c67dc1f258a24e489bf6e2831c6f8da53f.png)

In our imaginary model:

- First number: How much the text talks about the medical field
- Second number: How much the text talks about software engineering

So our medical research section gets an embedding of `[0.97, 0.34]` - very medical, somewhat software-related due to the word "bug". The software engineering section gets `[0.30, 0.97]` - very software-focused, but "infection vectors" has medical connotations.

## Normalization[](https://academy.claude.com/courses/claude-with-amazon-bedrock/the-full-rag-flow)

Before storing these embeddings, they go through a normalization process that scales each vector to have a magnitude of 1.0. This is typically handled automatically by your embedding API, but it's important to understand that it happens.

![The medical and software embeddings scaled so each pair has magnitude 1.0, giving the normalized values below.](https://academy.claude.com/assets/media/5694ebd1a8d76478dfc3b92ff613a13a37462f7bdb18637c2a50271206952bec.png)

After normalization, our embeddings become `[0.944, 0.331]` and `[0.295, 0.955]`. We can visualize these on a unit circle where each point lies exactly on the circle's edge.

![Unit circle with medicine and software axes and arrows of length 1.0 to Medical Research and Software Engineering.](https://academy.claude.com/assets/media/f08995bf43ba665000a225838abda4129bece49b3d467a5c36764da9fde4a4ae.png)

## Step 3: Store in Vector Database[](https://academy.claude.com/courses/claude-with-amazon-bedrock/the-full-rag-flow)

The normalized embeddings get stored in a vector database - a specialized database optimized for storing, comparing, and searching through long lists of numbers like our embeddings.

![Medical Research embedding "0.944, 0.331" and Software Engineering embedding "0.295, 0.955" feed into a vector database.](https://academy.claude.com/assets/media/c0f5e517c4260f85779a61cd731b5fe815963e0fcc9e4c055d00884a0a67e17c.png)

At this point, we pause. All the work so far has been preprocessing that happens ahead of time. Now we wait for a user to submit a query.

## Step 4: Process User Query[](https://academy.claude.com/courses/claude-with-amazon-bedrock/the-full-rag-flow)

When a user asks a question like "I'm curious about the company. In particular, what did the software engineering dept do this year?", we run their query through the same embedding model.

![The user question embedded by the imaginary embedding model as 0.1 for the medical field and 0.89 for software engineering.](https://academy.claude.com/assets/media/e182b15de5aa36467e88cd371317a10d6e7174780c7925d6e720ef63b0bcc01e.png)

This query gets embedded as `[0.1, 0.89]` - low medical score, high software engineering score. After normalization, it becomes `[0.112, 0.993]`.

## Step 5: Find Similar Embeddings[](https://academy.claude.com/courses/claude-with-amazon-bedrock/the-full-rag-flow)

Now we ask the vector database: "Find the stored embedding that's closest to this user query embedding." The database returns the software engineering section because it's the most similar.

![User query vector "0.1, 0.89" goes to the vector database, which returns "0.295, 0.955" for the software engineering section.](https://academy.claude.com/assets/media/02f8d982cfef4c9b7507f4e0ce7c5bcaefeed5907f99b07957e22cd0343e69dd.png)

## How Similarity Works: Cosine Similarity[](https://academy.claude.com/courses/claude-with-amazon-bedrock/the-full-rag-flow)

The vector database uses cosine similarity to determine which embeddings are most similar. This measures the cosine of the angle between two vectors.

![Cosine similarity slide where the user query vector scores 0.983 with Software Engineering and 0.398 with Medical Research.](https://academy.claude.com/assets/media/e9e58d87d3810283a0ecb754f38d5741dbb8c25251cf16c05b5d910b615396c0.png)

Key points about cosine similarity:

- Results range from -1 to 1
- Values close to 1 mean very similar
- Values close to 0 mean perpendicular (unrelated)
- Values close to -1 mean completely opposite

The calculation uses the dot product formula: `cos(a) = (A · B) / (||A|| · ||B||)`

![Cosine similarity slide where the user query vector scores 0.983 with Software Engineering and 0.398 with Medical Research.](https://academy.claude.com/assets/media/1ead50fb7e5ab0b029b6104d96525dfc91aba61ee79bba14f41a9e36ba769900.png)

In our example, the user query has a cosine similarity of 0.983 with the software engineering chunk and only 0.398 with the medical research chunk. The software engineering chunk is clearly the better match.

## Cosine Distance[](https://academy.claude.com/courses/claude-with-amazon-bedrock/the-full-rag-flow)

You'll often see "cosine distance" in vector database documentation. This is simply `1 - cosine similarity`, which gives us an easier-to-interpret number where:

- Values close to 0 mean high similarity
- Larger values mean less similarity

## Step 6: Build the Final Prompt[](https://academy.claude.com/courses/claude-with-amazon-bedrock/the-full-rag-flow)

Finally, we take the user's question and the most relevant text chunk we found, then combine them into a prompt for Claude:

![The question "How many bugs did engineers fix this year?" and the software engineering chunk feeding the prompt for Claude.](https://academy.claude.com/assets/media/0a7e460e7f0bb53f7bc3f0b40cbc9c62257f50dfc9fdae2cc2dcabfa1ea358eb.png)

The prompt includes both the user's question and the relevant context from our document, allowing Claude to provide an informed answer based on the specific information in our knowledge base.

## The Complete Flow[](https://academy.claude.com/courses/claude-with-amazon-bedrock/the-full-rag-flow)

That's the entire RAG pipeline from start to finish:

1. Chunk source documents
2. Generate embeddings for each chunk
3. Store embeddings in a vector database
4. When a user asks a question, embed their query
5. Find the most similar stored embeddings using cosine similarity
6. Add the relevant chunks to a prompt with the user's question
7. Send the enhanced prompt to Claude for a response

Understanding this process and the math behind it will help you work effectively with vector databases and debug issues when your RAG system isn't returning the results you expect.

Was this helpful?
