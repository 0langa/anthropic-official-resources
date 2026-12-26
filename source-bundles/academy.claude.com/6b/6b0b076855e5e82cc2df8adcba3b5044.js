import{n as e,r as t}from"../../../../../react-m2eh7lvh.js";var n=t();function r(t){let r={a:"a",code:"code",h2:"h2",li:"li",ol:"ol",p:"p",pre:"pre",strong:"strong",ul:"ul",...e(),...t.components},{Callout:i,QuickCheck:o,ResourceWidget:s}=r;return i||a("Callout",!0),o||a("QuickCheck",!0),s||a("ResourceWidget",!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(r.p,{children:`A company's app answers employees' questions about the employee handbook. The app sends Claude the whole handbook with every question an employee asks, such as "How many vacation days do I get?" The handbook is a long PDF that's the same in every request. Only the question changes.`}),`
`,(0,n.jsxs)(r.p,{children:["The Files API is the part of the Claude API that stores your files. ",(0,n.jsx)(r.strong,{children:"With the Files API, the company's app uploads the employee handbook once. Then each request sends a short file ID in place of the whole handbook."})," A small request reaches the API faster and stays under the API's limit on request size."]}),`
`,(0,n.jsx)(r.h2,{id:"upload-a-file-to-the-files-api",children:"Upload a file to the Files API"}),`
`,(0,n.jsxs)(r.p,{children:["Upload the handbook with ",(0,n.jsx)(r.code,{children:"client.files.upload()"}),". Anthropic stores the handbook and returns a file ID:"]}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsx)(r.code,{className:"language-python",children:`import anthropic

client = anthropic.Anthropic()

with open("handbook.pdf", "rb") as f:
    uploaded = client.files.upload(
        file=("handbook.pdf", f, "application/pdf"),  # name, file, format
    )

file_id = uploaded.id
print(file_id)  # file_011CNha8iCJcU1wXNR6q4V8w
`})}),`
`,(0,n.jsx)(r.p,{children:"Your app sends this file ID in every later request about the handbook. So keep the file ID on your server."}),`
`,(0,n.jsx)(i,{type:"note",children:(0,n.jsxs)(r.p,{children:["The Files API doesn't know which of your app's users uploaded a file. So if your app lets users upload their own files, save each file ID on your server with the user who uploaded it. Never send a file ID that a user gave you, because it could name another user's file. The Files API docs explain ",(0,n.jsx)(r.a,{href:"https://platform.claude.com/docs/en/build-with-claude/files#workspace-scoped-access",children:"how to keep your users' files apart"}),"."]})}),`
`,(0,n.jsxs)(i,{type:"note",children:[(0,n.jsx)(r.p,{children:"The Files API works on the Claude API, Claude Platform on AWS, and Claude Models on Google Cloud (Anthropic managed). It isn't available on Amazon Bedrock or on Claude Models on Google Cloud (Google managed). On Microsoft Foundry, the Files API needs a deployment hosted on Anthropic."}),(0,n.jsxs)(r.p,{children:["If your organization has a ",(0,n.jsx)(r.a,{href:"https://platform.claude.com/docs/en/manage-claude/api-and-data-retention#feature-eligibility",children:"zero data retention agreement"})," with Anthropic, that agreement doesn't cover the Files API, because Anthropic stores the files you upload."]})]}),`
`,(0,n.jsx)(r.h2,{id:"send-the-file-id-in-place-of-the-file",children:"Send the file ID in place of the file"}),`
`,(0,n.jsxs)(r.p,{children:["To use the handbook in a request, send the handbook's file ID in a document block. A document block is a block with ",(0,n.jsx)(r.code,{children:"type"})," set to ",(0,n.jsx)(r.code,{children:'"document"'}),". In the document block's ",(0,n.jsx)(r.code,{children:"source"}),", set ",(0,n.jsx)(r.code,{children:"type"})," to ",(0,n.jsx)(r.code,{children:'"file"'})," and ",(0,n.jsx)(r.code,{children:"file_id"})," to the handbook's file ID. The ",(0,n.jsx)(r.code,{children:"ask()"})," function below sends any question with the handbook's file ID:"]}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsx)(r.code,{className:"language-python",children:`def ask(question):
    content = [
        {
            "type": "document",
            "source": {"type": "file", "file_id": file_id},  # the handbook's file ID
        },
        {"type": "text", "text": question},
    ]
    return client.messages.create(
        model="claude-opus-5-5",
        max_tokens=4096,
        messages=[{"role": "user", "content": content}],
    )


# Two questions, one upload
leave = ask("How many weeks of parental leave do employees get?")
vacation = ask("Can I carry unused vacation days into next year?")
`})}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.strong,{children:"A file ID makes each request smaller but not cheaper."})," Your app sends a short ID in place of the PDF. But the API still gives Claude the whole handbook for each question. So the handbook counts as input tokens in every request, as it would without a file ID."]}),`
`,(0,n.jsx)(o,{question:"Your app answers customers' questions about a long product manual. Right now the app sends the manual as base64 with every question. What changes if the app uploads the manual once and sends the manual's file ID instead?",options:[{label:"Each request gets smaller, but the manual still counts as input tokens every time",correct:!0,feedback:"Right: your app sends a short ID in place of the PDF, but the API still gives Claude the whole manual for each question."},{label:"Each request uses fewer input tokens",feedback:"The API still gives Claude the whole manual for each question, so the manual counts as input tokens in every request."},{label:"Nothing changes, because the manual is the same size",feedback:"Each request your app sends gets smaller, because a short ID replaces the PDF."}]}),`
`,(0,n.jsx)(r.h2,{id:"switch-to-a-new-file-id-when-the-handbook-changes",children:"Switch to a new file ID when the handbook changes"}),`
`,(0,n.jsxs)(r.p,{children:["An uploaded file lasts until you delete the file with ",(0,n.jsx)(r.code,{children:"client.files.delete(file_id)"}),". A deleted file can't be recovered."]}),`
`,(0,n.jsx)(r.p,{children:"You can't edit an uploaded file either. So when the handbook changes, replace the file in this order:"}),`
`,(0,n.jsxs)(r.ol,{children:[`
`,(0,n.jsx)(r.li,{children:"Upload the new handbook, and save the new file ID."}),`
`,(0,n.jsx)(r.li,{children:"Switch your requests to the new file ID."}),`
`,(0,n.jsx)(r.li,{children:"Delete the old file."}),`
`]}),`
`,(0,n.jsx)(r.p,{children:"Delete the old file last, because a request that still uses the old file ID fails with a 404 error once the old file is gone."}),`
`,(0,n.jsx)(i,{type:"note",children:(0,n.jsxs)(r.p,{children:["If you need a file only for a while, set ",(0,n.jsx)(r.a,{href:"https://platform.claude.com/docs/en/build-with-claude/files#file-expiration",children:(0,n.jsx)(r.code,{children:"expires_in_seconds"})})," when you upload the file. The file then expires on its own after the time you set, from 1 hour to 90 days. You can't change that time after the upload."]})}),`
`,(0,n.jsx)(r.p,{children:"Below, upload a new handbook, switch file IDs or delete a file. Then send the question again."}),`
`,(0,n.jsx)(s,{name:"SwapTheHandbook",title:"File IDs: swap in a new handbook"}),`
`,(0,n.jsx)(r.h2,{id:"key-takeaways",children:"Key takeaways"}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsx)(r.li,{children:"Upload a file you send in many requests once and send its file ID instead, because a short ID keeps each request small."}),`
`,(0,n.jsx)(r.li,{children:"A file ID makes requests smaller but not cheaper, because the file still counts as input tokens in every request."}),`
`,(0,n.jsx)(r.li,{children:"Switch your requests to a newly uploaded file before you delete the old file, because a request that names a deleted file fails."}),`
`]})]})}function i(t={}){let{wrapper:i}={...e(),...t.components};return i?(0,n.jsx)(i,{...t,children:(0,n.jsx)(r,{...t})}):r(t)}function a(e,t){throw Error("Expected "+(t?"component":"object")+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}i.uses=["Callout","QuickCheck","ResourceWidget"];export{i as default};