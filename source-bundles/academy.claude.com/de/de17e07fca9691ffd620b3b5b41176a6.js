import{n as e,r as t}from"../../../../../react-m2eh7lvh.js";var n=t();function r(t){let r={a:"a",blockquote:"blockquote",code:"code",em:"em",h2:"h2",h3:"h3",li:"li",ol:"ol",p:"p",pre:"pre",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...e(),...t.components},{Callout:i,ImageFigure:o,QuickCheck:s,ResourceWidget:c}=r;return i||a("Callout",!0),o||a("ImageFigure",!0),s||a("QuickCheck",!0),c||a("ResourceWidget",!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(r.p,{children:"Claude can answer questions about images and PDFs. For example, Claude can tell you the month with the highest sales in a chart or the refund deadline in a contract."}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:"To ask about a file, send the file in the same request as your question."})}),`
`,(0,n.jsx)(r.h2,{id:"put-the-image-or-pdf-and-the-text-in-one-message",children:"Put the image or PDF and the text in one message"}),`
`,(0,n.jsxs)(r.p,{children:["A message's ",(0,n.jsx)(r.code,{children:"content"})," is either a single string or a list of content blocks. If ",(0,n.jsx)(r.code,{children:"content"})," is a single string, the API reads the string as text. To add an image or a PDF, make ",(0,n.jsx)(r.code,{children:"content"})," a list of two blocks: one for the image or PDF and one for the text. Each block's ",(0,n.jsx)(r.code,{children:"type"})," field tells the API what the block contains:"]}),`
`,(0,n.jsxs)(r.table,{children:[(0,n.jsx)(r.thead,{children:(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.th,{children:"To send"}),(0,n.jsxs)(r.th,{children:["Set ",(0,n.jsx)(r.code,{children:"type"})," to"]}),(0,n.jsx)(r.th,{children:"The block is called"})]})}),(0,n.jsxs)(r.tbody,{children:[(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:"Text"}),(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:'"text"'})}),(0,n.jsx)(r.td,{children:"a text block"})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:"An image (JPEG, PNG, GIF or WebP)"}),(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:'"image"'})}),(0,n.jsx)(r.td,{children:"an image block"})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:"A PDF"}),(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:'"document"'})}),(0,n.jsx)(r.td,{children:"a document block"})]})]})]}),`
`,(0,n.jsx)(r.p,{children:"Put the image or PDF block before the text block, because Claude tends to give better answers when the image or PDF comes first."}),`
`,(0,n.jsxs)(r.p,{children:["The image or PDF block also needs a ",(0,n.jsx)(r.code,{children:"source"})," field, which you add to tell the API where the image or PDF comes from. The ",(0,n.jsx)(r.code,{children:"source"})," can be one of three things:"]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsx)(r.li,{children:"the image or PDF itself, written as text inside your request"}),`
`,(0,n.jsx)(r.li,{children:"the public URL of an image or PDF"}),`
`,(0,n.jsx)(r.li,{children:"the file ID that the Files API returned when you uploaded the image or PDF earlier"}),`
`]}),`
`,(0,n.jsx)(r.h2,{id:"send-an-image-whether-you-have-the-file-a-url-or-a-file-id",children:"Send an image whether you have the file, a URL or a file ID"}),`
`,(0,n.jsxs)(r.p,{children:["Each example sends the drawing ",(0,n.jsx)(r.code,{children:"vision-example.jpg"}),' with the question "How many birds are in this picture?" Only the ',(0,n.jsx)(r.code,{children:"source"})," field of the image block changes."]}),`
`,(0,n.jsx)(o,{src:"./vision-example.jpg",alt:"A drawing of a sunset over mountains and water. Three small birds fly in the upper-left part of the sky.",children:(0,n.jsx)(r.p,{children:(0,n.jsx)(r.em,{children:(0,n.jsx)(r.code,{children:"vision-example.jpg"})})})}),`
`,(0,n.jsx)(r.h3,{id:"send-the-image-file-itself-as-base64",children:"Send the image file itself as base64"}),`
`,(0,n.jsxs)(r.p,{children:["If the image has no public URL, the API would have nowhere to fetch the image from. Instead, you need to put the image itself in your request. A request is JSON, which is text. Base64 is a way to write any file as text. So convert the image to base64 and put that text in the image block's ",(0,n.jsx)(r.code,{children:"data"})," field:"]}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsx)(r.code,{className:"language-python",children:`import base64

with open("vision-example.jpg", "rb") as f:
    image_data = base64.standard_b64encode(f.read()).decode("utf-8")

content = [
    {
        "type": "image",
        "source": {
            "type": "base64",
            "media_type": "image/jpeg",  # the image's format
            "data": image_data,  # the image as base64 text
        },
    },
    {"type": "text", "text": "How many birds are in this picture?"},
]
`})}),`
`,(0,n.jsxs)(r.p,{children:["Send this ",(0,n.jsx)(r.code,{children:"content"})," in a message, and Claude replies:"]}),`
`,(0,n.jsxs)(r.blockquote,{children:[`
`,(0,n.jsxs)(r.p,{children:["There are ",(0,n.jsx)(r.strong,{children:"3 birds"})," in the picture, flying in the upper-left part of the sky."]}),`
`]}),`
`,(0,n.jsx)(r.h3,{id:"send-an-image-by-its-public-url",children:"Send an image by its public URL"}),`
`,(0,n.jsxs)(r.p,{children:["If the image already has a public URL, the API fetches the image from that URL. The URL must start with ",(0,n.jsx)(r.code,{children:"https://"}),", or the API returns a 400 error. Put the URL in the image block's ",(0,n.jsx)(r.code,{children:"source"}),":"]}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsx)(r.code,{className:"language-python",children:`{
    "type": "image",
    "source": {
        "type": "url",
        "url": "https://platform.claude.com/docs/images/vision-example.jpg",
    },
}
`})}),`
`,(0,n.jsx)(r.h3,{id:"send-an-image-you-uploaded-earlier-by-its-file-id",children:"Send an image you uploaded earlier by its file ID"}),`
`,(0,n.jsx)(r.p,{children:"If the image is large or goes in many of your requests, upload the image once with the Files API. The Files API stores the image and returns a file ID, a short string that names the stored image:"}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsx)(r.code,{className:"language-python",children:`with open("vision-example.jpg", "rb") as f:
    uploaded = client.files.upload(
        file=("vision-example.jpg", f, "image/jpeg"),
    )
`})}),`
`,(0,n.jsxs)(r.p,{children:["Then send ",(0,n.jsx)(r.code,{children:"uploaded.id"})," in place of the image, and set the ",(0,n.jsx)(r.code,{children:"type"})," inside ",(0,n.jsx)(r.code,{children:"source"})," to ",(0,n.jsx)(r.code,{children:'"file"'}),":"]}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsx)(r.code,{className:"language-python",children:`{
    "type": "image",
    "source": {"type": "file", "file_id": uploaded.id},
}
`})}),`
`,(0,n.jsx)(r.h2,{id:"send-a-pdf-in-a-document-block",children:"Send a PDF in a document block"}),`
`,(0,n.jsxs)(r.p,{children:["A PDF goes in a document block, which is a block with ",(0,n.jsx)(r.code,{children:"type"})," set to ",(0,n.jsx)(r.code,{children:'"document"'}),". If you send the PDF itself as base64, also set ",(0,n.jsx)(r.code,{children:"media_type"})," to ",(0,n.jsx)(r.code,{children:"application/pdf"}),":"]}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsx)(r.code,{className:"language-python",children:`with open("model-card.pdf", "rb") as f:
    pdf_data = base64.standard_b64encode(f.read()).decode("utf-8")

content = [
    {
        "type": "document",
        "source": {
            "type": "base64",
            "media_type": "application/pdf",
            "data": pdf_data,
        },
    },
    {"type": "text", "text": "What are the key findings in this document?"},
]
`})}),`
`,(0,n.jsxs)(r.p,{children:["You can also send a PDF by URL or by file ID, in the ",(0,n.jsx)(r.code,{children:"document"})," block's ",(0,n.jsx)(r.code,{children:"source"}),"."]}),`
`,(0,n.jsx)(r.p,{children:"For each page of a PDF, the API gives Claude two things: an image of the page and the page's text as a string. So Claude answers questions about a PDF's charts and diagrams, not only about the PDF's text."}),`
`,(0,n.jsx)(i,{type:"note",children:(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.strong,{children:"Put an image in an image block and a PDF in a document block."})," If you send an image's file ID in a document block, the API returns a 400 error instead of Claude's answer. A PDF also can't have a password or encryption."]})}),`
`,(0,n.jsx)(r.p,{children:"Below, pick a file and a way to send the file. See how your request changes."}),`
`,(0,n.jsx)(c,{name:"PickASource",title:"Files: pick a file and a source"}),`
`,(0,n.jsx)(s,{question:"Your app sends Claude a company's annual report as a PDF. The revenue for each quarter appears only in a bar chart, not in the report's text. A user asks which quarter had the highest revenue. Can Claude answer?",options:[{label:"Yes, from the image of the page with the chart",correct:!0,feedback:"Right: the API gives Claude an image of every page, so Claude reads the bar chart."},{label:"No, because Claude gets only the PDF's text",feedback:"Claude gets an image of each page along with the page's text, so the chart is there too."},{label:"Only if your app also sends the chart as an image block",feedback:"The API already turns each page into an image, so the chart doesn't need a block of its own."}]}),`
`,(0,n.jsx)(r.h2,{id:"choose-between-base64-a-url-and-a-file-id",children:"Choose between base64, a URL and a file ID"}),`
`,(0,n.jsx)(r.p,{children:"On the Claude API, you can send an image or a PDF as base64, by URL or by file ID. The best way depends on where the file is, how big the file is and how many of your requests include the file. Ask in this order:"}),`
`,(0,n.jsxs)(r.ol,{children:[`
`,(0,n.jsx)(r.li,{children:"Does the file have a public URL? Send the file by URL."}),`
`,(0,n.jsx)(r.li,{children:"If not, is the file large or does the file go in many of your requests? Upload the file once and send the file ID."}),`
`,(0,n.jsx)(r.li,{children:"Otherwise, send the file as base64."}),`
`]}),`
`,(0,n.jsxs)(i,{type:"note",children:[(0,n.jsx)(r.p,{children:"Claude Platform on AWS and Claude Models on Google Cloud (Anthropic managed) also accept all three ways. Some cloud platforms don't. Amazon Bedrock and Claude Models on Google Cloud (Google managed) take only base64. On Microsoft Foundry, a file ID works only on a deployment hosted on Anthropic."}),(0,n.jsxs)(r.p,{children:["Your organization's admin can use the Claude Console to ",(0,n.jsx)(r.a,{href:"https://platform.claude.com/docs/en/build-with-claude/vision#turn-off-images-and-pdfs-by-url",children:"turn off sending images and PDFs by URL"}),". If sending by URL is turned off, send the file as base64 or by file ID."]}),(0,n.jsxs)(r.p,{children:["If your organization has a ",(0,n.jsx)(r.a,{href:"https://platform.claude.com/docs/en/manage-claude/api-and-data-retention#feature-eligibility",children:"zero data retention agreement"})," with Anthropic, that agreement doesn't cover the Files API, because Anthropic stores the files you upload."]})]}),`
`,(0,n.jsx)(s,{question:"Your app lets lawyers ask Claude questions about contracts. Each contract is a private 80-page PDF on your server. A lawyer asks many questions about the same contract. How should your app send the contract?",options:[{label:"Upload the contract once, then send its file ID",correct:!0,feedback:"Right: the contract is large and goes in many requests, so a file ID keeps each request small."},{label:"As base64 in every request",feedback:"Base64 puts all 80 pages in every request. Upload the contract once and send the file ID."},{label:"By the contract's URL on your server",feedback:"The contract is private, so it has no public URL that the API can open."}]}),`
`,(0,n.jsx)(r.h2,{id:"key-takeaways",children:"Key takeaways"}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsx)(r.li,{children:"Put the image or PDF block before the text block in your message, because Claude tends to answer best when the file comes first."}),`
`,(0,n.jsx)(r.li,{children:"You don't need to pull charts out of a PDF, because Claude gets an image of every page along with the page's text."}),`
`,(0,n.jsx)(r.li,{children:"Upload a large or reused file that has no public URL and send the file ID, because base64 puts the whole file in every request."}),`
`]})]})}function i(t={}){let{wrapper:i}={...e(),...t.components};return i?(0,n.jsx)(i,{...t,children:(0,n.jsx)(r,{...t})}):r(t)}function a(e,t){throw Error("Expected "+(t?"component":"object")+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}i.uses=["Callout","ImageFigure","QuickCheck","ResourceWidget"];export{i as default};