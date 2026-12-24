Lesson 37 of 67 · Building with the Claude APIBM25 lexical search



**This course is retiring soon.**If you’re just starting, we recommend a newer course.Pass its quizzes before it retires to earn the badge.Your badge will stay valid.

See newer courses



# BM25 lexical search

Lesson 375 min

Sign in to save your progressYou can keep reading without an account, but completed lessons won’t be saved.

Not now[Sign in](https://academy.claude.com/login?returnTo=%2Fcourses%2Fbuilding-with-the-claude-api%2Fbm25-lexical-search)

Embedded media: https://www.youtube-nocookie.com/embed/nocfdTFbmXM?enablejsapi=1&origin=https%3A%2F%2Facademy.claude.com&rel=0

[Watch on YouTube(opens in new tab)](https://www.youtube.com/watch?v=nocfdTFbmXM)

Download `notebooks.zip` and `report.zip` from the Downloads section at the end of this lesson, and unzip them. Put `004_bm25.ipynb` and `report.md` in the same folder as your `.env` file. As you follow this lesson, fill in the notebook's last three cells.

When building RAG pipelines, you'll quickly discover that semantic search alone doesn't always return the best results. Sometimes you need exact term matches that semantic search might miss. The solution is to combine semantic search with lexical search using a technique called BM25.

## The Problem with Semantic Search Alone[](https://academy.claude.com/courses/building-with-the-claude-api/bm25-lexical-search)

Let's say you're searching for a specific incident ID like "INC-2023-Q4-011" in a document. While semantic search excels at understanding context and meaning, it might return sections that are semantically related but don't actually contain the exact term you're looking for.

![A user question goes to both semantic search, with embeddings and a vector database, and lexical search, then results merge.](https://academy.claude.com/assets/media/70c28e6ea41ef1b6e429a236cf7e1b400fb381192b3f2f7cb677dff3258634b7.jpg)

In the example above, semantic search returned the cybersecurity section (which does contain the incident ID) but also returned a financial analysis section that doesn't mention the incident at all. This happens because semantic search focuses on conceptual similarity rather than exact term matching.

## Hybrid Search Strategy[](https://academy.claude.com/courses/building-with-the-claude-api/bm25-lexical-search)

The solution is to run both semantic and lexical searches in parallel, then merge the results. This gives you the best of both worlds:

![A user question goes to both semantic search, with embeddings and a vector database, and lexical search, then results merge.](https://academy.claude.com/assets/media/0ec069929590b569f490d1bbccc1964b2fca265e22bf73cba5af6035b7369505.jpg)

- **Semantic search** finds conceptually related content using embeddings
- **Lexical search** finds exact term matches using classic text search
- **Merged results** combine both approaches for better accuracy

## How BM25 Works[](https://academy.claude.com/courses/building-with-the-claude-api/bm25-lexical-search)

BM25 (Best Match 25) is a popular algorithm for lexical search in RAG systems. Here's how it processes a search query:

![Diagram of the four BM25 steps for the query "a INC-2023-Q4-011", described step by step below.](https://academy.claude.com/assets/media/a9bade45bcf8be7e852c8666d0ad7485a1a90f8c193790c59cf2f96485c807b9.jpg)

**Step 1: Tokenize the query**
Break the user's question into individual terms. For example, "a INC-2023-Q4-011" becomes ["a", "INC-2023-Q4-011"].

**Step 2: Count term frequency**
See how often each term appears across all your documents. Common words like "a" might appear 5 times, while specific terms like "INC-2023-Q4-011" might appear only once.

**Step 3: Weight terms by importance**
Terms that appear less frequently get higher importance scores. The word "a" gets low importance because it's common, while "INC-2023-Q4-011" gets high importance because it's rare.

**Step 4: Find best matches**
Return documents that contain more instances of the higher-weighted terms.

## Implementing BM25 Search[](https://academy.claude.com/courses/building-with-the-claude-api/bm25-lexical-search)

Here's how to set up a basic BM25 search system:

python

```
# 1. Chunk your text by sections
chunks = chunk_by_section(text)

# 2. Create a BM25 store and add documents
store = BM25Index()
for chunk in chunks:
    store.add_document({"content": chunk})

# 3. Search the store
results = store.search("What happened with INC-2023-Q4-011?", 3)

# Print results
for doc, distance in results:
    print(distance, "\n", doc["content"][:200], "\n----\n")
```

When you run this search, you'll get much better results than semantic search alone. The BM25 algorithm prioritizes sections that actually contain your specific search terms, especially rare terms like incident IDs.

![BM25 search output listing Software Engineering at about 0.27, Cybersecurity Analysis at 0.33 and Methodology at 0.94.](https://academy.claude.com/assets/media/564b141a17bdd4138fc98a93002b6fd80a396c602e70fa4e9319cac2a58f2399.jpg)

Notice how the results now properly prioritize the Software Engineering section and Cybersecurity section - both of which actually contain the incident ID you're searching for.

## Why This Works Better[](https://academy.claude.com/courses/building-with-the-claude-api/bm25-lexical-search)

BM25 excels at finding exact matches because it:

- Gives higher weight to rare, specific terms
- Ignores common words that don't add search value
- Focuses on term frequency rather than semantic meaning
- Works especially well for technical terms, IDs, and specific phrases

The key insight is that both search methods have complementary strengths. Semantic search understands context and meaning, while lexical search ensures you don't miss exact term matches. By combining them, you create a more robust search system that handles both conceptual queries and specific lookups effectively.

In the next step, you'll learn how to merge results from both search systems to create a unified hybrid search experience.

## Downloads

- 

  ### Notebooks (notebooks.zip)

  Includes 004\_bm25.ipynb, the notebook for this lesson.

  [Download](https://academy.claude.com/assets/v1/notebooks-gcmbb3fl.zip)
- 

  ### Sample report (report.zip)

  Contains report.md, the fictional report this section searches.

  [Download](https://academy.claude.com/assets/v1/report-k0tv13nc.zip)

Was this helpful?
