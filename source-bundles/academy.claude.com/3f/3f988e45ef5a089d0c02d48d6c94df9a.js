import{n as e,r as t}from"../../../../../react-ml7fx0sn.js";var n=t();function r(t){let r={a:"a",h2:"h2",li:"li",ol:"ol",p:"p",strong:"strong",...e(),...t.components},{Blank:i,Callout:o,GenericPrompt:s,ResourceWidget:c,Tab:l,Tabs:u}=r;return i||a("Blank",!0),o||a("Callout",!0),s||a("GenericPrompt",!0),c||a("ResourceWidget",!0),l||a("Tab",!0),u||a("Tabs",!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(r.p,{children:["One way AI can transform your work is ",(0,n.jsx)(r.strong,{children:"visually"}),". It can make things you would not have the time or the skills to make yourself, such as detailed 3D renderings, animations and interactive figures."]}),`
`,(0,n.jsx)(r.p,{children:"In this exercise you will pick an open dataset, ask Claude what it could show you that you might not know it can make, and have it build one of its ideas. Then you will ask it to make the figure more interactive."}),`
`,(0,n.jsx)(r.h2,{id:"see-an-example",children:"See an example"}),`
`,(0,n.jsx)(c,{name:"HemoglobinViewer",title:"A 3D structure that Claude made from one file"}),`
`,(0,n.jsx)(r.h2,{id:"try-it-in-claude",children:"Try it in Claude"}),`
`,(0,n.jsxs)(r.ol,{children:[`
`,(0,n.jsx)(r.li,{children:"Pick one of these three open datasets and download it. If it opens as text in your browser, save the page as a file."}),`
`]}),`
`,(0,n.jsxs)(u,{title:"Pick one",children:[(0,n.jsxs)(l,{label:"Planets around other stars",children:[(0,n.jsx)(r.p,{children:"Size, mass, orbit and distance."}),(0,n.jsx)(r.p,{children:"Every confirmed planet outside our solar system, a spreadsheet file."}),(0,n.jsx)(r.p,{children:(0,n.jsx)(r.a,{href:"https://exoplanetarchive.ipac.caltech.edu/TAP/sync?query=select+pl_name,hostname,disc_year,discoverymethod,pl_orbper,pl_rade,pl_bmasse,pl_eqt,sy_dist,ra,dec+from+pscomppars&format=csv",children:"Download from NASA Exoplanet Archive"})}),(0,n.jsxs)(r.p,{children:["Source: NASA Exoplanet Archive, operated by Caltech. ",(0,n.jsx)(r.a,{href:"https://exoplanetarchive.ipac.caltech.edu/docs/acknowledge.html",children:"Credit it"})," if you publish from this data."]})]}),(0,n.jsxs)(l,{label:"Hemoglobin structure",children:[(0,n.jsx)(r.p,{children:"3D positions of its atoms."}),(0,n.jsx)(r.p,{children:"Entry 4HHB in the Protein Data Bank, a structure file."}),(0,n.jsx)(r.p,{children:(0,n.jsx)(r.a,{href:"https://files.rcsb.org/download/4HHB.pdb",children:"Download from Protein Data Bank"})}),(0,n.jsxs)(r.p,{children:["Source: RCSB Protein Data Bank. ",(0,n.jsx)(r.a,{href:"https://www.wwpdb.org/about/usage-policies",children:"Public domain (CC0)"}),"."]})]}),(0,n.jsxs)(l,{label:"Recent earthquakes",children:[(0,n.jsx)(r.p,{children:"Place, time and size, past 30 days."}),(0,n.jsx)(r.p,{children:"The US Geological Survey’s list of earthquakes of magnitude 2.5 and above, a spreadsheet file."}),(0,n.jsx)(r.p,{children:(0,n.jsx)(r.a,{href:"https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/2.5_month.csv",children:"Download from USGS"})}),(0,n.jsxs)(r.p,{children:["Source: US Geological Survey and contributing networks. ",(0,n.jsx)(r.a,{href:"https://www.usgs.gov/information-policies-and-instructions/copyrights-and-credits",children:"Credit them"})," if you publish from this data."]})]})]}),`
`,(0,n.jsxs)(r.ol,{start:"2",children:[`
`,(0,n.jsx)(r.li,{children:"Go to your course chat and attach the file."}),`
`]}),`
`,(0,n.jsx)(r.p,{children:"Send with the file:"}),`
`,(0,n.jsx)(s,{children:(0,n.jsx)(r.p,{children:"Tell me in two lines what is in this file."})}),`
`,(0,n.jsx)(o,{type:"note",children:(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.strong,{children:"Claude can sometimes get the file for you."})," To try, paste the download link into the chat. Some accounts block this. If yours does, attach the file."]})}),`
`,(0,n.jsxs)(r.ol,{start:"3",children:[`
`,(0,n.jsx)(r.li,{children:"Ask what Claude could show you."}),`
`]}),`
`,(0,n.jsx)(r.p,{children:"In the same chat:"}),`
`,(0,n.jsx)(s,{children:(0,n.jsx)(r.p,{children:"What could you show me from this data that I might not know you can make? Give me three ideas, including 3D, animated or interactive figures. For each one, say what I would see that I can't see now."})}),`
`,(0,n.jsxs)(r.ol,{start:"4",children:[`
`,(0,n.jsx)(r.li,{children:"Pick the idea that interests you most, and ask Claude to build it."}),`
`]}),`
`,(0,n.jsx)(r.p,{children:"In the same chat:"}),`
`,(0,n.jsx)(s,{children:(0,n.jsxs)(r.p,{children:["Build idea number ",(0,n.jsx)(i,{id:"the-number-of-the-idea-you-picked",children:"[the number of the idea you picked]"}),"."]})}),`
`,(0,n.jsxs)(r.ol,{start:"5",children:[`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsx)(r.p,{children:"Check three values in the figure against the data they came from. Open the file to see that data. A first version may have faults, such as a wrong label, missing points or a control that does nothing. Tell Claude what you see and ask it to fix it."}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsx)(r.p,{children:"Now make the figure more interactive."}),`
`]}),`
`]}),`
`,(0,n.jsx)(r.p,{children:"In the same chat:"}),`
`,(0,n.jsxs)(s,{children:[(0,n.jsx)(r.p,{children:"Now make this figure more interactive, so that I can explore the data and not only look at it. Let me choose what is shown and what is compared, step or play through it, and click any point to see the values behind it."}),(0,n.jsx)(r.p,{children:"Then give me one question about this data that I could only answer by playing with the figure."})]}),`
`,(0,n.jsx)(r.h2,{id:"key-takeaway",children:"Key takeaway"}),`
`,(0,n.jsx)(r.p,{children:"You can’t ask for what you don’t know is possible. Before you tell an AI what to make, ask what it could make."})]})}function i(t={}){let{wrapper:i}={...e(),...t.components};return i?(0,n.jsx)(i,{...t,children:(0,n.jsx)(r,{...t})}):r(t)}function a(e,t){throw Error("Expected "+(t?"component":"object")+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}i.uses=["Blank","Callout","GenericPrompt","ResourceWidget","Tab","Tabs"];export{i as default};