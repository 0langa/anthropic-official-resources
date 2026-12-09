import{n as e,r as t}from"../../../../../react-ml7fx0sn.js";var n=t();function r(t){let r={a:"a",h2:"h2",h3:"h3",li:"li",ol:"ol",p:"p",strong:"strong",ul:"ul",...e(),...t.components},{Blank:i,GenericPrompt:o,Tab:s,Tabs:c}=r;return i||a("Blank",!0),o||a("GenericPrompt",!0),s||a("Tab",!0),c||a("Tabs",!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(r.p,{children:"AI can often do a task today that it failed at the last time you tried. This module teaches you to test that for yourself: give the newest model a hard task in one short prompt and see how far it gets."}),`
`,(0,n.jsx)(r.p,{children:"First, read how Claude designed a working electronic device. Then ask it to design one for your lab."}),`
`,(0,n.jsx)(r.h2,{id:"read-then-try-it-in-claude",children:"Read, then try it in Claude"}),`
`,(0,n.jsx)(r.h3,{id:"from-a-short-prompt-to-a-working-speakerphone",children:"From a short prompt to a working speakerphone"}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.strong,{children:"Anthropic’s science team."})," Earlier Claude models could not reliably lay out a circuit board. Anthropic tried again with a newer model and a short prompt for a speakerphone. Working in a circuit board company’s design software, Claude drew the circuit, laid out the board, designed the case, and wrote the firmware. Engineers built the prototype, and it worked with no fixes to the circuit. The prototype was not validated or certified."]}),`
`,(0,n.jsx)(r.p,{children:"Anthropic has a commercial relationship with this company."}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.a,{href:"https://www.anthropic.com/research/claude-electronics-design",children:"Read the full post"})}),`
`,(0,n.jsxs)(r.ol,{children:[`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.strong,{children:"Start a new chat"})," and choose the most capable model in your list. You are looking for the limit of what Claude can do."]}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsx)(r.p,{children:"Pick a device and send its prompt as it is, without adding detail."}),`
`]}),`
`]}),`
`,(0,n.jsxs)(c,{title:"Pick one",children:[(0,n.jsxs)(s,{label:"A freezer alarm",children:[(0,n.jsx)(r.p,{children:"Sounds when it warms up."}),(0,n.jsx)(o,{children:(0,n.jsx)(r.p,{children:"Design a freezer alarm: a small device that reads a temperature probe in a −80 °C freezer and sounds an alarm if it rises above −70 °C. Give me the circuit diagram, parts list, case, and firmware."})})]}),(0,n.jsxs)(s,{label:"An incubator logger",children:[(0,n.jsx)(r.p,{children:"Records temperature."}),(0,n.jsx)(o,{children:(0,n.jsx)(r.p,{children:"Design an incubator logger: a small device that records the temperature inside a 37 °C incubator every minute and lets me download the readings over USB. Give me the circuit diagram, parts list, case, and firmware."})})]}),(0,n.jsxs)(s,{label:"A speakerphone",children:[(0,n.jsx)(r.p,{children:"The device from the post."}),(0,n.jsx)(o,{children:(0,n.jsx)(r.p,{children:"Design a speakerphone: a puck that plugs into a computer over USB-C and includes microphones and a speaker, supporting Bluetooth with a PCB antenna. Give me the circuit diagram, parts list, case, and firmware."})})]}),(0,n.jsxs)(s,{label:"Your own",children:[(0,n.jsx)(r.p,{children:"A device for your lab."}),(0,n.jsx)(o,{children:(0,n.jsxs)(r.p,{children:["Design ",(0,n.jsx)(i,{id:"a-small-electronic-device-you-wish-your",children:"[a small electronic device you wish your lab had, in one sentence]"}),". Give me the circuit diagram, parts list, case, and firmware."]})})]})]}),`
`,(0,n.jsxs)(r.ol,{start:"3",children:[`
`,(0,n.jsx)(r.li,{children:"Ask one question from your own experience. You know how a device like this gets used, and what can go wrong. The engineers in the post asked about one device, “Will it work if there is no battery?”"}),`
`]}),`
`,(0,n.jsx)(r.p,{children:"In the same chat:"}),`
`,(0,n.jsx)(o,{children:(0,n.jsx)(i,{id:"your-question-such-as-what-happens-in-a",children:(0,n.jsx)(r.p,{children:"[your question, such as: what happens in a power cut?]"})})}),`
`,(0,n.jsxs)(r.ol,{start:"4",children:[`
`,(0,n.jsx)(r.li,{children:"See how far it got. What did Claude finish, and what is missing? Have an engineer check the design before anyone builds it, and don’t rely on it to protect samples or equipment."}),`
`]}),`
`,(0,n.jsx)(r.h2,{id:"key-takeaway",children:"Key takeaway"}),`
`,(0,n.jsx)(r.p,{children:"What AI can do keeps changing, and it keeps getting better. If it couldn’t do something the last time you tried, try again on the newest model."}),`
`,(0,n.jsx)(r.h2,{id:"go-deeper",children:"Go deeper"}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"Coming soon: Why does the pace of AI feel so fast?"})," Does it feel like the pace of AI is speeding up? Learn why that is, and develop an instinct for how it will progress from here."]}),`
`]})]})}function i(t={}){let{wrapper:i}={...e(),...t.components};return i?(0,n.jsx)(i,{...t,children:(0,n.jsx)(r,{...t})}):r(t)}function a(e,t){throw Error("Expected "+(t?"component":"object")+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}i.uses=["Blank","GenericPrompt","Tab","Tabs"];export{i as default};