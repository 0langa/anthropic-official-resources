Lesson 38 of 65 · Claude with Amazon BedrockBM25 lexical search



**This course is retiring soon.**If you’re just starting, we recommend a newer course.Pass its quizzes before it retires to earn the badge.Your badge will stay valid.

See newer courses



# BM25 lexical search

Lesson 385 min

Sign in to save your progressYou can keep reading without an account, but completed lessons won’t be saved.

Not now[Sign in](https://academy.claude.com/login?returnTo=%2Fcourses%2Fclaude-with-amazon-bedrock%2Fbm25-lexical-search)

Embedded media: https://www.youtube-nocookie.com/embed/nocfdTFbmXM?enablejsapi=1&origin=https%3A%2F%2Facademy.claude.com&rel=0

[Watch on YouTube(opens in new tab)](https://www.youtube.com/watch?v=nocfdTFbmXM)

The notebooks for this course aren't available here.

When building a RAG pipeline, you'll quickly discover that semantic search alone doesn't always return the best results. Sometimes you need exact keyword matches that semantic search might miss. The solution is to combine semantic search with lexical search using a technique called BM25.

## The Problem with Semantic Search Alone[](https://academy.claude.com/courses/claude-with-amazon-bedrock/bm25-lexical-search)

Let's say you're searching for a specific incident ID like "INC-2023-Q4-011" in a document. While this exact term appears multiple times in relevant sections, semantic search might return unrelated sections that seem semantically similar but don't actually contain the specific information you need.

![We want the Cybersecurity and Software Engineering sections, but got Cybersecurity and Financial Analysis for this query.](https://academy.claude.com/assets/media/ae16f186b3678b86bceb950af1750e6b11be3e1202d94ae3d02dbbf4ce9c0363.png)

This happens because semantic search focuses on meaning rather than exact text matches. When you need precise keyword matching, you need a different approach.

## Hybrid Search Strategy[](https://academy.claude.com/courses/claude-with-amazon-bedrock/bm25-lexical-search)

The solution is to run both semantic and lexical searches in parallel, then merge the results. This gives you the best of both worlds:

![The user question about INC-2023-Q4-011 runs through semantic and lexical search in parallel, then their results merge.](https://academy.claude.com/assets/media/02a7c7cadb95e5dd57b37ba6071ab25a60fb4c01524a9bd25d92a133699ecf79.png)

- **Semantic search** - Finds conceptually related content using embeddings
- **Lexical search** - Finds exact keyword matches using classic text search
- **Merged results** - Combines both approaches for better overall relevance

## How BM25 Works[](https://academy.claude.com/courses/claude-with-amazon-bedrock/bm25-lexical-search)

BM25 (Best Match 25) is a popular algorithm for lexical search in RAG pipelines. Here's how it processes a search query:

![BM25 on "a INC-2023-Q4-011": "a" has frequency 5 and low importance, "INC-2023-Q4-011" has frequency 1 and high importance.](https://academy.claude.com/assets/media/e24396bf85a106a14d16e827ef1a9cc156f970c36bf4fe4eb6c071b4f5873d8c.png)

The algorithm follows these key steps:

1. **Tokenize the query** - Break the user's question into individual terms
2. **Count term frequency** - See how often each term appears across all documents
3. **Weight terms by rarity** - Terms used less frequently get higher importance scores
4. **Score documents** - Find text chunks that contain more instances of the higher-weighted terms

The key insight is that rare terms like "INC-2023-Q4-011" are much more important for search relevance than common words like "a" or "the".

## Implementing BM25 Search[](https://academy.claude.com/courses/claude-with-amazon-bedrock/bm25-lexical-search)

Here's how to set up a BM25 search system:

python

```
# Create a BM25 store
store = BM25Index()

# Add documents to the store
for chunk in chunks:
    store.add_document({"content": chunk})

# Search the store
results = store.search("What happened with INC-2023-Q4-011?", 3)
```

The BM25 implementation maintains a similar API to your vector store, with `add_document()` and `search()` methods. This consistency makes it easy to use both systems together.

## Better Search Results[](https://academy.claude.com/courses/claude-with-amazon-bedrock/bm25-lexical-search)

When you run the same query through BM25 that failed with semantic search alone, you get much better results. The algorithm correctly prioritizes sections that contain the exact incident ID, ranking them higher than sections that might be semantically related but don't contain the specific term you're looking for.

The search results now properly surface the Software Engineering section and Cybersecurity section that actually discuss the incident, rather than returning unrelated content like Financial Analysis.

## Next Steps[](https://academy.claude.com/courses/claude-with-amazon-bedrock/bm25-lexical-search)

Now that you have both semantic and lexical search systems working independently, the next step is to merge their results. This hybrid approach will give you the semantic understanding of embeddings combined with the precision of keyword matching, creating a more robust search experience for your RAG pipeline.

Was this helpful?
