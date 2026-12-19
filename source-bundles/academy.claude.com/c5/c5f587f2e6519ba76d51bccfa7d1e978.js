import{n as e,r as t}from"../../../react-dijh7vs2.js";var n=t();function r(t){let r={a:"a",em:"em",h2:"h2",h3:"h3",p:"p",strong:"strong",...e(),...t.components},{ChatPrompt:i,Image:o,SetupList:s,TryIn:c,Video:l}=r;return i||a("ChatPrompt",!0),o||a("Image",!0),s||a("SetupList",!0),c||a("TryIn",!0),l||a("Video",!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(l,{youtubeId:"D_XDZAfQHkg",title:"Clinical trial protocols demo"}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.em,{children:"This video is for illustration purposes only."})}),`
`,(0,n.jsx)(r.h2,{id:"1-describe-the-task",children:"1. Describe the task"}),`
`,(0,n.jsx)(r.p,{children:"Most of a protocol comes from your company's documents and prior clinical data on the drug. Claude can draft from those files and use similar trials and FDA guidance as references."}),`
`,(0,n.jsx)(r.p,{children:"Name the drug, the condition and your planned primary endpoint."}),`
`,(0,n.jsxs)(i,{children:[(0,n.jsx)(r.p,{children:"Use the Clinical Trial Protocol skill to draft a Phase 2 protocol for [drug] in [condition] from the attached files. Follow our template and save the draft as a Word document."}),(0,n.jsx)(r.p,{children:"Our planned primary endpoint is [endpoint]. Before you draft, check it against similar trials and FDA guidance. List any risks and alternatives, and cite your sources. Then wait for me to confirm the endpoint and sample size assumptions."})]}),`
`,(0,n.jsx)(r.h2,{id:"2-give-claude-context",children:"2. Give Claude context"}),`
`,(0,n.jsx)(r.h3,{id:"required-context",children:"Required context"}),`
`,(0,n.jsx)(r.p,{children:"Attach your internal documents on the drug, prior clinical data and all preclinical data, including toxicology. Leave out personal health information. Add your protocol template as a Markdown (.md) file."}),`
`,(0,n.jsxs)(r.p,{children:["Then add the ",(0,n.jsx)(r.a,{href:"https://github.com/anthropics/life-sciences/blob/main/clinical-trial-protocol-skill/README.md",children:"sample skill"})," and the Clinical Trials connector, which searches ClinicalTrials.gov. The skill needs ",(0,n.jsx)(r.a,{href:"https://support.claude.com/en/articles/12512180-use-skills-in-claude",children:"code execution"})," and ",(0,n.jsx)(r.a,{href:"https://support.claude.com/en/articles/10684626-enable-and-use-web-search",children:"web search"}),". Review the README section before you use it."]}),`
`,(0,n.jsx)(s,{showBrowse:!0,items:[{kind:"skill",name:"Clinical Trial Protocol",href:"/tutorials/how-to-use-the-clinical-trial-protocol-draft-generation-sample-skill-with-claude"},{kind:"connector",name:"Clinical Trials",href:"/tutorials/using-the-clinicaltrials-gov-connector-in-claude"}]}),`
`,(0,n.jsx)(r.h3,{id:"optional-context",children:"Optional context"}),`
`,(0,n.jsx)(r.p,{children:"Add the PubMed connector so Claude can search published studies."}),`
`,(0,n.jsx)(s,{items:[{kind:"connector",name:"PubMed",href:"/tutorials/using-the-pubmed-connector-in-claude"}]}),`
`,(0,n.jsx)(r.h2,{id:"3-what-claude-creates",children:"3. What Claude creates"}),`
`,(0,n.jsx)(r.p,{children:"Claude can check your endpoint against similar trials and FDA guidance, then list risks and alternatives."}),`
`,(0,n.jsx)(r.p,{children:"After you confirm the endpoint and sample size assumptions, Claude can draft the protocol using your company's template."}),`
`,(0,n.jsx)(o,{src:"./protocol-draft.jpg",alt:"The title page and synopsis of a Phase 2 protocol draft"}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.em,{children:"For illustration purposes only. The company, drug and data are fictional."})}),`
`,(0,n.jsx)(r.h2,{id:"4-follow-up-prompts",children:"4. Follow up prompts"}),`
`,(0,n.jsx)(r.h3,{id:"compare-eligibility-criteria",children:"Compare eligibility criteria"}),`
`,(0,n.jsx)(r.p,{children:"Claude can read each trial's full criteria on ClinicalTrials.gov."}),`
`,(0,n.jsx)(i,{children:(0,n.jsx)(r.p,{children:"Compare our eligibility criteria with those of the similar trials you found. Show where ours are stricter, and cite each trial's NCT number."})}),`
`,(0,n.jsx)(r.h3,{id:"calculate-power-for-a-smaller-effect",children:"Calculate power for a smaller effect"}),`
`,(0,n.jsx)(r.p,{children:"An effect size from a small Phase 1 cohort may be an overestimate."}),`
`,(0,n.jsx)(i,{children:(0,n.jsx)(r.p,{children:"How does our power change if the effect is smaller than we assumed?"})}),`
`,(0,n.jsx)(o,{src:"./power-by-effect-size.jpg",alt:"Claude shows power of 90%, 77% and 58% for effects of 3.0, 2.5 and 2.0 points"}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.em,{children:"For illustration purposes only."})}),`
`,(0,n.jsx)(r.h2,{id:"5-tricks-tips-and-troubleshooting",children:"5. Tricks, tips, and troubleshooting"}),`
`,(0,n.jsx)(r.h3,{id:"get-the-research-without-a-draft",children:"Get the research without a draft"}),`
`,(0,n.jsxs)(r.p,{children:["If you haven't chosen a design, ask Claude to use the skill in ",(0,n.jsx)(r.strong,{children:"Research Only"})," mode. Claude can summarize its research and suggest a study design. You can continue to a full protocol afterward."]}),`
`,(0,n.jsx)(r.h3,{id:"ask-claude-to-link-its-sources",children:"Ask Claude to link its sources"}),`
`,(0,n.jsxs)(r.p,{children:["Ask Claude to link and quote the FDA guidance it uses so you can check the original. Claude may miss relevant documents, so search the ",(0,n.jsx)(r.a,{href:"https://www.fda.gov/regulatory-information/search-fda-guidance-documents",children:"FDA's guidance"})," too."]}),`
`,(0,n.jsx)(r.h3,{id:"have-your-experts-review-the-draft",children:"Have your experts review the draft"}),`
`,(0,n.jsx)(r.p,{children:"The draft is not medical, legal or regulatory advice. Get clinical, regulatory and legal review, and have a biostatistician confirm the sample size."}),`
`,(0,n.jsx)(r.h2,{id:"6-ready-to-try-for-yourself",children:"6. Ready to try for yourself?"}),`
`,(0,n.jsx)(r.p,{children:"Attach your files and send the prompt with your own drug, condition and endpoint."}),`
`,(0,n.jsxs)(c,{surfaces:["chat"],children:[(0,n.jsx)(r.p,{children:"Use the Clinical Trial Protocol skill to draft a Phase 2 protocol for [drug] in [condition] from the attached files. Follow our template and save the draft as a Word document."}),(0,n.jsx)(r.p,{children:"Our planned primary endpoint is [endpoint]. Before you draft, check it against similar trials and FDA guidance. List any risks and alternatives, and cite your sources. Then wait for me to confirm the endpoint and sample size assumptions."})]})]})}function i(t={}){let{wrapper:i}={...e(),...t.components};return i?(0,n.jsx)(i,{...t,children:(0,n.jsx)(r,{...t})}):r(t)}function a(e,t){throw Error("Expected "+(t?"component":"object")+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}i.uses=["ChatPrompt","Image","SetupList","TryIn","Video"];export{i as default};