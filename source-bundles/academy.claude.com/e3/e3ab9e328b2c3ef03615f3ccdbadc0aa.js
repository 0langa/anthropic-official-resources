import{n as e,r as t}from"../../../../../react-ml7fx0sn.js";var n=t();function r(t){let r={a:"a",h2:"h2",li:"li",ol:"ol",p:"p",strong:"strong",ul:"ul",...e(),...t.components},{Callout:i,GenericPrompt:o}=r;return i||a("Callout",!0),o||a("GenericPrompt",!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(r.p,{children:["One way AI can transform your work is with ",(0,n.jsx)(r.strong,{children:"data"}),". It can reconcile different kinds of data, handle huge amounts of it, and work with data that is unorganized, unclean or qualitative."]}),`
`,(0,n.jsx)(r.p,{children:"Many research questions span data that is kept in separate places. Joining it by hand is possible but slow, so those questions often go unanswered."}),`
`,(0,n.jsx)(r.p,{children:"In this exercise you will give Claude two very different open datasets and ask it to bring them together. Then you will ask what data you should collect next."}),`
`,(0,n.jsx)(r.h2,{id:"try-it-in-claude",children:"Try it in Claude"}),`
`,(0,n.jsx)(r.p,{children:"The two datasets describe the same protein and have little else in common:"}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"A 3D structure."})," The positions of the atoms in human hemoglobin, measured by X-ray crystallography. It is mostly coordinates."]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"Written notes on genetic variants."})," A curated record of the variants found in one of hemoglobin’s two kinds of chain, summarized from published papers. It is mostly text."]}),`
`]}),`
`,(0,n.jsxs)(r.ol,{children:[`
`,(0,n.jsxs)(r.li,{children:["Download both files: ",(0,n.jsx)(r.a,{href:"https://files.rcsb.org/download/4HHB.pdb",children:"the 3D structure from the Protein Data Bank"})," and ",(0,n.jsx)(r.a,{href:"https://rest.uniprot.org/uniprotkb/P68871.txt",children:"the notes on variants from UniProt"}),". If one opens as text in your browser, save the page as a file."]}),`
`]}),`
`,(0,n.jsx)(i,{type:"note",children:(0,n.jsxs)(r.p,{children:["Sources: RCSB Protein Data Bank, ",(0,n.jsx)(r.a,{href:"https://www.wwpdb.org/about/usage-policies",children:"public domain (CC0)"}),". UniProt, ",(0,n.jsx)(r.a,{href:"https://www.uniprot.org/help/license",children:"CC BY 4.0, credit required"}),"."]})}),`
`,(0,n.jsxs)(r.ol,{start:"2",children:[`
`,(0,n.jsx)(r.li,{children:"Go to your course chat and attach both files. Ask Claude to bring them together."}),`
`]}),`
`,(0,n.jsx)(r.p,{children:"Send with the two files:"}),`
`,(0,n.jsxs)(o,{children:[(0,n.jsx)(r.p,{children:"Here are two very different datasets about human hemoglobin: its 3D structure, and notes on the known variants of its beta chain."}),(0,n.jsx)(r.p,{children:"Bring them together. Read the note on each variant, group the variants by the effect it describes, and show them on a 3D structure that I can rotate and click. Then tell me what pattern appears that I couldn't see in either dataset alone."})]}),`
`,(0,n.jsx)(i,{type:"note",children:(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.strong,{children:"Claude can sometimes get the files for you."})," To try, paste the two download links into the chat. Some accounts block this. If yours does, attach the files."]})}),`
`,(0,n.jsxs)(r.ol,{start:"3",children:[`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsx)(r.p,{children:"Explore what Claude made. Then check one variant: find the sickle cell variant and click it. The two datasets number their positions differently, so it is position 7 in the notes and position 6 in the structure. See whether Claude noticed."}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsx)(r.p,{children:"Ask what to collect next. A new view of existing data is most useful when it points to the next piece of research."}),`
`]}),`
`]}),`
`,(0,n.jsx)(r.p,{children:"In the same chat:"}),`
`,(0,n.jsx)(o,{children:(0,n.jsx)(r.p,{children:"What data should I go and collect that would build on what this analysis suggests? Give me three options. For each one, say what question it would answer and what result would surprise you."})}),`
`,(0,n.jsx)(r.h2,{id:"key-takeaway",children:"Key takeaway"}),`
`,(0,n.jsx)(r.p,{children:"Bringing very different kinds of data together used to be too slow to attempt. Now you can ask for it, look for the pattern that neither dataset shows alone, and use it to decide what to collect next."})]})}function i(t={}){let{wrapper:i}={...e(),...t.components};return i?(0,n.jsx)(i,{...t,children:(0,n.jsx)(r,{...t})}):r(t)}function a(e,t){throw Error("Expected "+(t?"component":"object")+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}i.uses=["Callout","GenericPrompt"];export{i as default};