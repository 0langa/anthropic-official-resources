import{n as e,r as t}from"../../../../react-m2eh7lvh.js";var n=t();function r(t){let r={a:"a",code:"code",h2:"h2",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",strong:"strong",ul:"ul",...e(),...t.components},{LessonDownloads:i,Video:o}=r;return i||a("LessonDownloads",!0),o||a("Video",!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.strong,{children:"Important note:"})," Web search is enabled for your organization unless an administrator has disabled it in the ",(0,n.jsx)(r.a,{href:"https://platform.claude.com/settings/capabilities",children:"Claude Console"}),"."]}),`
`,(0,n.jsx)(o,{youtubeId:"Yb0xWR3EdEA",title:"The web search tool"}),`
`,(0,n.jsxs)(r.p,{children:["Download ",(0,n.jsx)(r.code,{children:"notebooks.zip"})," from the Downloads section at the end of this lesson, and unzip it. Put ",(0,n.jsx)(r.code,{children:"006_web_search.ipynb"})," in the same folder as your ",(0,n.jsx)(r.code,{children:".env"})," file."]}),`
`,(0,n.jsxs)(r.p,{children:["The notebook needs an older version of the Anthropic Python SDK. To install that version, run ",(0,n.jsx)(r.code,{children:'%pip install "anthropic<1" python-dotenv'})," in a new cell, then restart the notebook's kernel."]}),`
`,(0,n.jsx)(r.p,{children:"To run a search, make three changes to the notebook's last cell:"}),`
`,(0,n.jsxs)(r.ol,{children:[`
`,(0,n.jsx)(r.li,{children:"Paste this lesson's first code block at the top."}),`
`,(0,n.jsxs)(r.li,{children:["Type a prompt between the triple quotes, such as ",(0,n.jsx)(r.code,{children:"Search the web for the best exercise for gaining leg muscle"}),"."]}),`
`,(0,n.jsxs)(r.li,{children:["Change ",(0,n.jsx)(r.code,{children:"chat(messages)"})," to ",(0,n.jsx)(r.code,{children:"chat(messages, tools=[web_search_schema])"}),"."]}),`
`]}),`
`,(0,n.jsx)(r.p,{children:"Claude includes a built-in web search tool that lets it search the internet for current or specialized information to answer user questions. Unlike other tools where you need to provide the implementation, Claude handles the entire search process automatically - you just need to provide a simple schema to enable it."}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.img,{src:"./f1edc5de25d4.png",alt:"Our server asks about the latest quantum computing developments, then Claude searches the web and answers from three results."})}),`
`,(0,n.jsx)(r.h2,{id:"setting-up-the-web-search-tool",children:"Setting Up the Web Search Tool"}),`
`,(0,n.jsxs)(r.p,{children:["To use the web search tool, you create a schema object. The ",(0,n.jsx)(r.code,{children:"type"})," and ",(0,n.jsx)(r.code,{children:"name"})," fields are required, and ",(0,n.jsx)(r.code,{children:"max_uses"})," is optional:"]}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsx)(r.code,{className:"language-python",children:`web_search_schema = {
    "type": "web_search_20250305",
    "name": "web_search", 
    "max_uses": 5
}
`})}),`
`,(0,n.jsxs)(r.p,{children:["The ",(0,n.jsx)(r.code,{children:"max_uses"})," field limits how many searches Claude can perform in a single turn. Claude might do follow-up searches based on initial results, so this prevents excessive API calls. A single search returns multiple results, but Claude may decide additional searches are needed."]}),`
`,(0,n.jsx)(r.h2,{id:"how-the-response-works",children:"How the Response Works"}),`
`,(0,n.jsx)(r.p,{children:"When Claude uses the web search tool, the response contains several types of blocks:"}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"Text blocks"})," - Claude's explanation of what it's doing"]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"ServerToolUseBlock"})," - Shows the exact search query Claude used"]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"WebSearchToolResultBlock"})," - Contains the search results"]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"WebSearchResultBlock"})," - Individual search results with titles and URLs"]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"Citation blocks"})," - Text that supports Claude's statements"]}),`
`]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.img,{src:"./a9c3f8db3229.png",alt:`Response blocks with Claude's query "best exercises building leg muscle strength scientific research" and a nih.gov result.`})}),`
`,(0,n.jsx)(r.p,{children:"The response structure lets you see exactly what Claude searched for and which sources it found. Citations include the specific text Claude used to support its answers, along with the source URLs."}),`
`,(0,n.jsx)(r.h2,{id:"restricting-search-domains",children:"Restricting Search Domains"}),`
`,(0,n.jsxs)(r.p,{children:["You can limit searches to specific domains using the optional ",(0,n.jsx)(r.code,{children:"allowed_domains"})," field. This is particularly useful when you want reliable, authoritative sources:"]}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsx)(r.code,{className:"language-python",children:`web_search_schema = {
    "type": "web_search_20250305",
    "name": "web_search",
    "max_uses": 5,
    "allowed_domains": ["nih.gov"]
}
`})}),`
`,(0,n.jsx)(r.p,{children:"For example, when asking about medical or exercise advice, restricting to domains like PubMed (nih.gov) ensures you get evidence-based information rather than random blog content."}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.img,{src:"./e9e7159ab9e9.png",alt:"PubMed home page with a search box and a note that it comprises more than 38 million citations for biomedical literature."})}),`
`,(0,n.jsx)(r.h2,{id:"rendering-search-results",children:"Rendering Search Results"}),`
`,(0,n.jsx)(r.p,{children:"The different block types in the response are designed for specific UI rendering:"}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsx)(r.li,{children:"Render text blocks as regular content"}),`
`,(0,n.jsx)(r.li,{children:"Display web search results as a list of sources at the top"}),`
`,(0,n.jsx)(r.li,{children:"Show citations inline with the text, including the source domain, page title, URL, and quoted text"}),`
`]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.img,{src:"./cc9b802fe80e.png",alt:"Six nih.gov source cards at the top, then an Introduction paragraph ending in an inline citation of ncbi.nlm.nih.gov."})}),`
`,(0,n.jsx)(r.p,{children:"This structure helps users understand how Claude arrived at its answers and provides transparency about the sources being used. The citation format makes it clear which specific information came from which sources, building trust in the AI's responses."}),`
`,(0,n.jsx)(r.h2,{id:"practical-usage",children:"Practical Usage"}),`
`,(0,n.jsx)(r.p,{children:"The web search tool works best for:"}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsx)(r.li,{children:"Current events and recent developments"}),`
`,(0,n.jsx)(r.li,{children:"Specialized information not in Claude's training data"}),`
`,(0,n.jsx)(r.li,{children:"Fact-checking and finding authoritative sources"}),`
`,(0,n.jsx)(r.li,{children:"Research tasks requiring up-to-date information"}),`
`]}),`
`,(0,n.jsx)(r.p,{children:"Simply include the schema in your tools array when making API calls, and Claude will automatically decide when a web search would help answer the user's question."}),`
`,(0,n.jsx)(i,{})]})}function i(t={}){let{wrapper:i}={...e(),...t.components};return i?(0,n.jsx)(i,{...t,children:(0,n.jsx)(r,{...t})}):r(t)}function a(e,t){throw Error("Expected "+(t?"component":"object")+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}i.uses=["LessonDownloads","Video"];export{i as default};