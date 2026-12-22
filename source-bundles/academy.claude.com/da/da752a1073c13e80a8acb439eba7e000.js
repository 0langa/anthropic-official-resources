import{n as e,r as t}from"../../../../../react-dijh7vs2.js";var n=t();function r(t){let r={a:"a",code:"code",h2:"h2",li:"li",p:"p",pre:"pre",strong:"strong",ul:"ul",...e(),...t.components},{Callout:i,QuickCheck:o,ResourceWidget:s}=r;return i||a("Callout",!0),o||a("QuickCheck",!0),s||a("ResourceWidget",!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(r.p,{children:"An online store sells kitchen appliances, such as blenders. The store has an app that uses Claude to answer customers' questions about returns. With each question, the app sends Claude the returns policy. When Claude tells a customer that an opened blender can be returned within 15 days, the customer wants to see where the returns policy talks about that. Then the customer can double-check the answer and be sure. The store also wants to check that the policy really says 15 days."}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.strong,{children:"With citations, Claude's answer to the customer comes with quotes from the returns policy, along with where each quote is in the policy."}),` Next to "You can return an opened blender within 15 days," the answer includes the policy's own sentence: "Opened blenders can be returned within 15 days."`]}),`
`,(0,n.jsx)(r.h2,{id:"get-citations-for-your-documents",children:"Get citations for your documents"}),`
`,(0,n.jsxs)(r.p,{children:["Your app sends Claude a message that's a list of blocks. The customer's question goes in a text block, which carries plain text. The returns policy goes in a document block, which carries a document such as a PDF or plain text. ",(0,n.jsxs)(r.strong,{children:["To get citations, add ",(0,n.jsx)(r.code,{children:'"citations": {"enabled": True}'})," to the document block."]})," There's no single setting for a whole request. So if your request has several document blocks, add the field to each one. If some blocks have citations enabled and others don't, the API returns an error."]}),`
`,(0,n.jsx)(r.p,{children:"The code below is the document block for the returns policy, sent as plain text:"}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsx)(r.code,{className:"language-python",children:`{
    "type": "document",
    "source": {
        "type": "text",
        "media_type": "text/plain",
        "data": returns_policy,  # the policy's text, as a string
    },
    "title": "Returns policy",  # appears in each citation
    "citations": {"enabled": True},  # gets you citations
}
`})}),`
`,(0,n.jsx)(r.p,{children:"Citations work for PDFs and for files you uploaded with the Files API too. They also work in search result blocks, which carry the results of a search your app runs."}),`
`,(0,n.jsx)(i,{type:"note",children:(0,n.jsxs)(r.p,{children:["Citations don't work with ",(0,n.jsx)(r.a,{href:"https://platform.claude.com/docs/en/build-with-claude/structured-outputs",children:"structured outputs"}),", a setting that makes Claude reply in a JSON shape you choose. If a request enables citations and sets ",(0,n.jsx)(r.code,{children:"output_config.format"}),", the API returns a 400 error. So when you need citations, leave out ",(0,n.jsx)(r.code,{children:"output_config.format"}),"."]})}),`
`,(0,n.jsx)(r.h2,{id:"find-each-quote-and-its-place-in-your-document",children:"Find each quote and its place in your document"}),`
`,(0,n.jsxs)(r.p,{children:["When your app sends the customer's question, the API responds with Claude's answer split into text blocks. Each text block carries some of the answer's text. With citations, a text block that uses the returns policy also has a ",(0,n.jsx)(r.code,{children:"citations"}),` list. For the question "Can I return a blender I already opened?", Claude's answer looks like this:`]}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsx)(r.code,{className:"language-python",children:`[
    {"type": "text", "text": "Yes. "},
    {
        "type": "text",
        "text": "You can return an opened blender within 15 days",
        "citations": [
            {
                "type": "char_location",
                "cited_text": "Opened blenders can be returned within 15 days. ",  # the quote
                "document_index": 0,  # which document: the first one you sent
                "document_title": "Returns policy",
                "start_char_index": 47,  # where the quote starts
                "end_char_index": 95,  # the first character after the quote
            }
        ],
    },
    {"type": "text", "text": "."},
]
`})}),`
`,(0,n.jsxs)(r.p,{children:["The ",(0,n.jsx)(r.code,{children:"start_char_index"})," and ",(0,n.jsx)(r.code,{children:"end_char_index"})," numbers count characters from the start of the returns policy, beginning at 0. If you send a PDF instead, the citation gives page numbers in ",(0,n.jsx)(r.code,{children:"start_page_number"})," and ",(0,n.jsx)(r.code,{children:"end_page_number"}),". Pages count from 1. Like ",(0,n.jsx)(r.code,{children:"end_char_index"}),", ",(0,n.jsx)(r.code,{children:"end_page_number"})," is one past the end, so a quote that sits only on page 3 has an ",(0,n.jsx)(r.code,{children:"end_page_number"})," of 4."]}),`
`,(0,n.jsx)(r.p,{children:"One way to show the customer where the answer comes from is a small link next to Claude's words. A citation for a document has no web address, so your app decides what the link opens. For example, the link can open the returns policy at the quoted sentence. The start and end numbers tell your app where that sentence is."}),`
`,(0,n.jsx)(r.h2,{id:"use-the-quotes-to-check-what-claude-says-about-your-documents",children:"Use the quotes to check what Claude says about your documents"}),`
`,(0,n.jsxs)(r.p,{children:["The API copies ",(0,n.jsx)(r.code,{children:"cited_text"})," straight from your document, so a citation always quotes real text from your document. But Claude's own words next to the quote can still get the policy wrong. ",(0,n.jsx)(r.strong,{children:"The quote lets anyone who reads the answer check Claude's words against the policy itself."})]}),`
`,(0,n.jsxs)(r.p,{children:["If you send Claude several documents, ",(0,n.jsx)(r.code,{children:"document_index"})," tells you which document a quote comes from. The first document you send is 0 and the second is 1."]}),`
`,(0,n.jsx)(r.p,{children:`For example, a customer asks: "My opened blender broke after a month. Can I still return it, or is it covered?" The app sends the returns policy first and the warranty second. Claude's answer says two things, and each comes with a quote from one of the documents:`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:["The returns policy, with ",(0,n.jsx)(r.code,{children:"document_index"})," 0:",`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsx)(r.li,{children:'Claude says: "You can return an opened blender only within 15 days."'}),`
`,(0,n.jsx)(r.li,{children:'The quote: "Opened blenders can be returned within 15 days."'}),`
`]}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:["The warranty, with ",(0,n.jsx)(r.code,{children:"document_index"})," 1:",`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsx)(r.li,{children:`Claude says: "The blender's motor is covered for two years."`}),`
`,(0,n.jsx)(r.li,{children:'The quote: "The motor is covered for two years."'}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsx)(r.p,{children:"Each quote says the same thing as Claude's words, so the answer holds up when someone checks it."}),`
`,(0,n.jsx)(i,{type:"note",children:(0,n.jsxs)(r.p,{children:["The numbers in ",(0,n.jsx)(r.code,{children:"document_index"})," don't start over with each new message. For example, after asking about the broken blender, the customer asks how to clean it. The app sends the user manual with that second question. A quote from the user manual has ",(0,n.jsx)(r.code,{children:"document_index"})," 2, because the returns policy and the warranty in the first message come before it."]})}),`
`,(0,n.jsxs)(r.p,{children:["Below, move the documents and see each citation's ",(0,n.jsx)(r.code,{children:"document_index"})," change."]}),`
`,(0,n.jsx)(s,{name:"MoveTheDocuments",title:"Citations: move the documents and see the numbers change"}),`
`,(0,n.jsx)(o,{question:`An online store has an app that uses Claude to answer customers' questions about returns. Claude's answer to a customer says "You can return an opened blender within 30 days." The quote in its citation says "Opened blenders can be returned within 15 days." What does this tell you?`,options:[{label:"Claude's words are wrong, and the quote shows what the policy really says",correct:!0,feedback:"Right: a citation always quotes real text from your document. Here the policy says 15 days, not 30."},{label:"The policy says 30 days, because Claude's words come with a citation",feedback:"A citation doesn't make Claude's words right. The quote is the policy's own text, and it says 15 days."},{label:"The citation is broken, because a quote always matches Claude's words",feedback:"The citation works. It quotes real text. Claude's words can still differ from that text, so the quote is worth checking."}]}),`
`,(0,n.jsx)(r.h2,{id:"what-claude-can-and-cant-cite-in-your-documents",children:"What Claude can and can't cite in your documents"}),`
`,(0,n.jsxs)(r.p,{children:["Claude can cite only the text in a document's ",(0,n.jsx)(r.code,{children:"source"}),", so it can't cite any of these:"]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:["the ",(0,n.jsx)(r.code,{children:"title"})," field, even though Claude reads it"]}),`
`,(0,n.jsx)(r.li,{children:"an image, including an image inside a PDF"}),`
`,(0,n.jsx)(r.li,{children:"a scanned PDF with no text in the PDF"}),`
`]}),`
`,(0,n.jsx)(r.p,{children:"For example, Claude can still answer questions about a scanned warranty. But Claude can't cite the warranty, so the answers have no quotes to check."}),`
`,(0,n.jsx)(o,{question:"Your app sends Claude a signed lease as a PDF, with citations enabled. The PDF is a scan of the paper lease. Claude answers questions about the lease, but it doesn't cite the lease. Why?",options:[{label:"The scan has no text, and Claude can cite only text",correct:!0,feedback:"Right: a scan is only images of the pages. Claude reads the images to answer, but there's no text to cite."},{label:"Citations work only for plain text documents",feedback:"Citations work for PDFs too, as long as the PDF has text in it."},{label:"The lease was sent as a PDF and not by file ID",feedback:"A PDF sent any way can have citations, as long as the PDF has text in it."}]}),`
`,(0,n.jsx)(r.h2,{id:"key-takeaways",children:"Key takeaways"}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsx)(r.li,{children:"Use citations when people need to see where Claude's answers about your documents come from, because each citation gives a quote and where that quote is in the document."}),`
`,(0,n.jsx)(r.li,{children:"A citation's quote is real text from your document, so people can use it to check whether Claude's words are right."}),`
`,(0,n.jsx)(r.li,{children:"Claude can cite only text, so it can answer questions about images and scanned documents but can't cite them."}),`
`]})]})}function i(t={}){let{wrapper:i}={...e(),...t.components};return i?(0,n.jsx)(i,{...t,children:(0,n.jsx)(r,{...t})}):r(t)}function a(e,t){throw Error("Expected "+(t?"component":"object")+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}i.uses=["Callout","QuickCheck","ResourceWidget"];export{i as default};