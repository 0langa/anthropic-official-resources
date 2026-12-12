import{n as e,r as t}from"../../../../../react-ml7fx0sn.js";var n=t();function r(t){let r={a:"a",h2:"h2",li:"li",ol:"ol",p:"p",strong:"strong",ul:"ul",...e(),...t.components},{Blank:i,CardSort:o,ChatPrompt:s,GenericPrompt:c,ResourceWidget:l}=r;return i||a("Blank",!0),o||a("CardSort",!0),s||a("ChatPrompt",!0),c||a("GenericPrompt",!0),l||a("ResourceWidget",!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(r.p,{children:"Some decisions about sharing data with AI are easy. Many are not. Three questions help you decide:"}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.strong,{children:"Whose data is it?"})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.strong,{children:"Could the data identify a person?"})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.strong,{children:"Does your agreement with this tool cover this data?"})}),`
`]}),`
`,(0,n.jsx)(r.p,{children:"In this exercise you will work through seven cases to develop your own sharing rules."}),`
`,(0,n.jsx)(r.h2,{id:"could-the-data-identify-a-person",children:"Could the data identify a person?"}),`
`,(0,n.jsx)(l,{name:"PatientColumns",title:"Blur or remove columns of patient data"}),`
`,(0,n.jsx)(r.h2,{id:"try-it-in-claude",children:"Try it in Claude"}),`
`,(0,n.jsx)(o,{title:"Sort seven cases",description:"Assume that your institution has approved using an AI tool for unpublished research, but not for patient data.",bins:[{title:"Share it"},{title:"Change it first"},{title:"Ask first"},{title:"Don’t share it"}],cards:[{label:"A collaborator’s unpublished data, which they emailed to you",bin:3,feedback:"It isn’t yours to share."},{label:"A screenshot of an error message, with patient sample IDs in the background",bin:2,feedback:"The IDs could lead back to a person, and Claude doesn’t need them. Crop the image or paste only the error."},{label:"Your lab’s own results from a mouse cell line, with no outside agreements",bin:1,feedback:"They are your lab’s, they identify no one, and the tool is approved for them. In a personal account the answer could be different."},{label:"Human genomic data that you hold under a controlled-access agreement",bin:4,feedback:"It isn’t yours, and it can identify people."},{label:"A table from a rare disease study, with names removed but ages and dates kept",bin:3,feedback:"Removing names isn’t enough. In a small group, an age and a date can identify a person. Ask your privacy office or ethics board whether it counts as de-identified."},{label:"A result that your lab may want to patent",bin:3,feedback:"Sharing it too early can affect a patent. Ask the office that handles patents at your institution, often called technology transfer, before it goes anywhere new."},{label:"A script with a password or API key in it",bin:2,feedback:"The password or key could give someone access to your systems, and Claude doesn’t need it. Delete it before you paste the script."}]}),`
`,(0,n.jsx)(r.p,{children:"This is our sort, not a rule. Your institution’s policy and your agreements decide. If you were more cautious than we were, that is fine."}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:"Have Claude write the analysis, and run it yourself"})}),`
`,(0,n.jsxs)(r.ol,{children:[`
`,(0,n.jsxs)(r.li,{children:["Open ",(0,n.jsx)(r.a,{href:"https://claude.ai",children:"claude.ai"})," and start a new chat. This prompt describes a sample dataset and gives Claude none of it."]}),`
`]}),`
`,(0,n.jsxs)(s,{children:[(0,n.jsx)(r.p,{children:"I have a patient dataset that I can't share with you. Each row is one patient. The columns are: age in years, sex, treatment group (A or B), a blood marker at the start, the same marker at 12 weeks, and whether the patient dropped out."}),(0,n.jsx)(r.p,{children:"Make up a stand-in file with 40 rows in this format. Then write code that compares the change in the marker between the two groups, and test it on the stand-in file. Tell me how to run the same code on my real file, on my own computer, outside Claude."})]}),`
`,(0,n.jsxs)(r.ol,{start:"2",children:[`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsx)(r.p,{children:"Look at what you got. You should have code that runs, and you shared no data to get it. To use this on your own work, replace the list of columns with yours. Run the code outside Claude, and check errors and results for patient or other restricted data before you paste them back."}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsx)(r.p,{children:"Write your own sharing rules."}),`
`]}),`
`]}),`
`,(0,n.jsx)(r.p,{children:"In the same chat:"}),`
`,(0,n.jsxs)(c,{children:[(0,n.jsxs)(r.p,{children:["I'm a ",(0,n.jsx)(i,{id:"your-role",children:"[your role]"})," and my work focuses on ",(0,n.jsx)(i,{id:"your-research-area",children:"[your research area]"}),". List the kinds of material I probably handle. For each one, suggest whether to share it with an AI tool, change it first, ask first, or not share it, based on three questions: whose is it, could it identify a person, and does my agreement with the tool cover it?"]}),(0,n.jsx)(r.p,{children:"Let me correct the list. Then give it to me as a file called “sharing rules” that I can download."})]}),`
`,(0,n.jsxs)(r.ol,{start:"4",children:[`
`,(0,n.jsx)(r.li,{children:"Correct the list, then download the file. Claude doesn’t know your institution’s policy, so mark anything you aren’t sure of as “ask first.” Keep the file where you can find it, because you will give it to Claude later."}),`
`]}),`
`,(0,n.jsx)(r.h2,{id:"key-takeaway",children:"Key takeaway"}),`
`,(0,n.jsx)(r.p,{children:"Before you share anything with an AI tool, ask whose it is, whether it could identify a person, and whether your agreement with the tool covers it."})]})}function i(t={}){let{wrapper:i}={...e(),...t.components};return i?(0,n.jsx)(i,{...t,children:(0,n.jsx)(r,{...t})}):r(t)}function a(e,t){throw Error("Expected "+(t?"component":"object")+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}i.uses=["Blank","CardSort","ChatPrompt","GenericPrompt","ResourceWidget"];export{i as default};