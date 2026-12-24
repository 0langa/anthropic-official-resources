import{n as e,r as t}from"../../../../react-m2eh7lvh.js";var n=t();function r(t){let r={code:"code",h2:"h2",img:"img",li:"li",p:"p",pre:"pre",ul:"ul",...e(),...t.components},{LessonDownloads:i,Video:o}=r;return i||a("LessonDownloads",!0),o||a("Video",!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(o,{youtubeId:"yz85LBlFL_M",title:"A Multi-Index RAG pipeline"}),`
`,(0,n.jsxs)(r.p,{children:["Download ",(0,n.jsx)(r.code,{children:"notebooks.zip"})," and ",(0,n.jsx)(r.code,{children:"report.zip"})," from the Downloads section at the end of this lesson, and unzip them. Put ",(0,n.jsx)(r.code,{children:"005_hybrid.ipynb"})," and ",(0,n.jsx)(r.code,{children:"report.md"})," in the same folder as your ",(0,n.jsx)(r.code,{children:".env"})," file."]}),`
`,(0,n.jsx)(r.p,{children:"The notebook needs the VoyageAI library and API key from the Text embeddings lesson. Your search results can differ from the ones shown here, because the notebook uses a newer embedding model."}),`
`,(0,n.jsx)(r.p,{children:"Use Python 3.14 or earlier for this notebook, because the VoyageAI library doesn't support Python 3.15 yet."}),`
`,(0,n.jsxs)(r.p,{children:["To try this lesson's search, run ",(0,n.jsx)(r.code,{children:'retriever.search("what happened with INC-2023-Q4-011?", 3)'})," in the notebook's last cell."]}),`
`,(0,n.jsx)(r.p,{children:"We've built separate implementations for semantic search (using vector embeddings) and lexical search (using BM25). Now it's time to combine them into a unified search pipeline that leverages the strengths of both approaches."}),`
`,(0,n.jsx)(r.h2,{id:"the-multi-index-architecture",children:"The Multi-Index Architecture"}),`
`,(0,n.jsxs)(r.p,{children:["Both our VectorIndex and BM25Index classes share nearly identical APIs - they both have ",(0,n.jsx)(r.code,{children:"add_document()"})," and ",(0,n.jsx)(r.code,{children:"search()"})," methods. This consistency makes it straightforward to wrap them together in a new class called Retriever."]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.img,{src:"./841de3dd2498.jpg",alt:"A user question goes to both semantic search, with embeddings and a vector database, and lexical search, then results merge."})}),`
`,(0,n.jsx)(r.p,{children:"The Retriever acts as a coordinator that forwards user queries to both indexes, collects their results, and merges them using a technique called reciprocal rank fusion."}),`
`,(0,n.jsx)(r.h2,{id:"understanding-reciprocal-rank-fusion",children:"Understanding Reciprocal Rank Fusion"}),`
`,(0,n.jsx)(r.p,{children:"Merging results from different search methods isn't as simple as just concatenating lists. Each method uses different scoring systems, so we need a way to normalize and combine their rankings fairly."}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.img,{src:"./6a0de30359d5.jpg",alt:"Tables of ranks 1 to 3 from VectorIndex, scored 0.234, 0.913 and 1.327, and BM25Index, scored 0.184, 0.414 and 0.781."})}),`
`,(0,n.jsx)(r.p,{children:`Here's how reciprocal rank fusion works with an example. Let's say we search for information about "INC-2023-Q4-011" and get these results:`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsx)(r.li,{children:"VectorIndex returns: Section 2 (rank 1), Section 7 (rank 2), Section 6 (rank 3)"}),`
`,(0,n.jsx)(r.li,{children:"BM25Index returns: Section 6 (rank 1), Section 2 (rank 2), Section 7 (rank 3)"}),`
`]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.img,{src:"./0e763ee4ad98.jpg",alt:"The VectorIndex and BM25Index ranked chunk lists merging into one table giving each text chunk its rank from both indexes."})}),`
`,(0,n.jsx)(r.p,{children:"We combine these into a single table showing each text chunk's rank from both indexes, then apply the RRF formula:"}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsx)(r.code,{children:`RRF_score(d) = Σ(1 / (k + rank_i(d)))
`})}),`
`,(0,n.jsx)(r.p,{children:"Where k is a constant (often 60, but we'll use 1 for clearer results) and rank_i(d) is the rank of document d in the i-th ranking."}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.img,{src:"./391f12a30a1f.jpg",alt:"Table of each chunk's rank from vector and BM25 and its RRF score, noting a higher score means a more relevant chunk."})}),`
`,(0,n.jsx)(r.p,{children:"For our example:"}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsx)(r.li,{children:"Section 2: 1.0/(1+1) + 1.0/(1+2) = 0.833"}),`
`,(0,n.jsx)(r.li,{children:"Section 7: 1.0/(1+2) + 1.0/(1+3) = 0.583"}),`
`,(0,n.jsx)(r.li,{children:"Section 6: 1.0/(1+3) + 1.0/(1+1) = 0.75"}),`
`]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.img,{src:"./d9bd5a562770.jpg",alt:"Table of three text chunks with their vector and BM25 ranks, RRF score and final rank; higher score means more relevant."})}),`
`,(0,n.jsx)(r.p,{children:"The final ranking becomes: Section 2 (0.833), Section 6 (0.75), Section 7 (0.583). This makes intuitive sense - Section 2 performed well in both indexes, so it rises to the top."}),`
`,(0,n.jsx)(r.h2,{id:"implementation-details",children:"Implementation Details"}),`
`,(0,n.jsx)(r.p,{children:"The Retriever class wraps multiple search indexes and provides a unified interface:"}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsx)(r.code,{className:"language-python",children:`class Retriever:
    def __init__(self, *indexes: SearchIndex):
        if len(indexes) == 0:
            raise ValueError("At least one index must be provided")
        self._indexes = list(indexes)
    
    def add_document(self, document: Dict[str, Any]):
        for index in self._indexes:
            index.add_document(document)
    
    def search(self, query_text: str, k: int = 1, k_rrf: int = 60):
        # Get results from all indexes
        all_results = []
        for idx, results in enumerate(all_results):
            for rank, (doc, _) in enumerate(results):
                # Track document ranks across indexes
                # Apply RRF scoring formula
        # Return merged and sorted results
`})}),`
`,(0,n.jsx)(r.p,{children:"The key insight is that by maintaining consistent APIs across different search implementations, we can easily combine them without tight coupling."}),`
`,(0,n.jsx)(r.h2,{id:"testing-the-hybrid-approach",children:"Testing the Hybrid Approach"}),`
`,(0,n.jsx)(r.p,{children:'Remember our earlier problem where searching for "what happened with INC-2023-Q4-011?" returned unexpected results from the vector-only approach? The cybersecurity incident (Section 10) came first, but financial analysis (Section 3) came second instead of the more relevant software engineering section.'}),`
`,(0,n.jsx)(r.p,{children:"With our hybrid retriever, we now get much better results:"}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsx)(r.li,{children:"Section 10: Cybersecurity Analysis - Incident Response Report (most relevant)"}),`
`,(0,n.jsx)(r.li,{children:"Section 2: Software Engineering - Project Phoenix Stability Enhancements (second most relevant)"}),`
`,(0,n.jsx)(r.li,{children:"Section 5: Legal Developments (third)"}),`
`]}),`
`,(0,n.jsx)(r.p,{children:"This demonstrates how combining semantic and lexical search can overcome the limitations of either approach used alone."}),`
`,(0,n.jsx)(r.h2,{id:"extensibility",children:"Extensibility"}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.img,{src:"./2dc7491d64f7.jpg",alt:"Retriever diagram: a user question goes to VectorIndex and BM25Index, whose results merge, plus a placeholder ???Index."})}),`
`,(0,n.jsxs)(r.p,{children:["The beauty of this architecture is its extensibility. Since all indexes implement the same SearchIndex protocol with ",(0,n.jsx)(r.code,{children:"add_document()"})," and ",(0,n.jsx)(r.code,{children:"search()"})," methods, you can easily add new search methodologies:"]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.img,{src:"./b1af01051933.jpg",alt:"Retriever wrapping VectorIndex and BM25Index: the question about INC-2023-Q4-011 goes to both, whose results are merged."})}),`
`,(0,n.jsx)(r.p,{children:"Want to add a keyword-based index? A graph-based search? A specialized domain index? Just implement the same interface and the Retriever will automatically incorporate it into the fusion process."}),`
`,(0,n.jsx)(r.p,{children:"This modular approach keeps each search implementation focused and testable while providing a clean way to combine their strengths in the final system."}),`
`,(0,n.jsx)(i,{})]})}function i(t={}){let{wrapper:i}={...e(),...t.components};return i?(0,n.jsx)(i,{...t,children:(0,n.jsx)(r,{...t})}):r(t)}function a(e,t){throw Error("Expected "+(t?"component":"object")+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}i.uses=["LessonDownloads","Video"];export{i as default};