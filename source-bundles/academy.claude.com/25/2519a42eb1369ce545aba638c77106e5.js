import{n as e,r as t}from"../../../../../react-ml7fx0sn.js";var n=t();function r(t){let r={a:"a",code:"code",h2:"h2",h3:"h3",li:"li",ol:"ol",p:"p",strong:"strong",ul:"ul",...e(),...t.components},{Callout:i,Exercise:o,ExerciseDeck:s,ResourceWidget:c}=r;return i||a("Callout",!0),o||a("Exercise",!0),s||a("ExerciseDeck",!0),c||a("ResourceWidget",!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(r.p,{children:"If you want Claude to use your team's tools, on work others can see, correct, and continue, ask Claude in a public channel. What Claude learns there helps everyone in the channel, so when more than one place would do, choose this one."}),`
`,(0,n.jsx)(r.h2,{id:"what-you-can-do-in-a-public-channel",children:"What you can do in a public channel"}),`
`,(0,n.jsx)(r.p,{children:"In a public channel, Claude has access to your team's tools and can be shaped by anyone there, through that channel's instructions and corrections."}),`
`,(0,n.jsx)(r.p,{children:"A few key things change from a DM:"}),`
`,(0,n.jsx)("div",{className:"-mt-3",children:(0,n.jsx)(c,{name:"CapabilityList",variant:"channel"})}),`
`,(0,n.jsx)(r.p,{children:"In the illustration below, pick a team to watch one piece of work run in its channel: the request, the tools Claude reaches, the artifacts it posts back, and the team steering it."}),`
`,(0,n.jsx)("div",{className:"-mt-3",children:(0,n.jsx)(c,{name:"ChannelAtWork"})}),`
`,(0,n.jsx)(r.h2,{id:"what-claude-can-use-in-a-public-channel",children:"What Claude can use in a public channel"}),`
`,(0,n.jsxs)(r.p,{children:["On top of what it can do anywhere (",(0,n.jsx)(r.a,{href:"/courses/introduction-to-claude-tag/tag-claude-and-see-what-happens",children:"lesson 1"}),"), Claude can see this channel's full history, including messages from before Claude was added, and use any tools connected to this channel. ",(0,n.jsx)(r.a,{href:"/tutorials/claude-tag-admin-guide",children:"Whoever sets Claude Tag up"})," decides which tools each channel is connected to, and those tools work the same for everyone who asks there. By default you do not need a Claude account to tag Claude in a channel; the work is covered by the organization."]}),`
`,(0,n.jsx)(r.h3,{id:"what-connections-add",children:"What connections add"}),`
`,(0,n.jsxs)(r.p,{children:["A channel can be connected to tools your team already uses, like GitHub, Google Drive, your CRM, or the team calendar; ",(0,n.jsx)(r.a,{href:"/tutorials/claude-tag-admin-guide",children:"whoever manages Claude Tag for the channel"})," sets these up. These are called ",(0,n.jsx)(r.a,{href:"https://claude.com/docs/claude-tag/concepts/glossary#connection",children:"connections"}),". With them, Claude can move straight from the discussion to the work. With the right tools connected in a channel, Claude can:"]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"Sales:"})," pull the account from the CRM before a call"]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"Data:"})," run the warehouse query that answers the question in the thread"]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"Support:"})," draft the reply on a support ticket"]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"Engineering:"})," open the pull request for the fix the team just agreed on"]}),`
`]}),`
`,(0,n.jsxs)(r.p,{children:["In these tools Claude acts as itself, under its own account, with the access the channel was given. The result lands in the thread as specified in your request, or in whatever form fits: Claude can do the work in your tools, or build a page with a link the team can revisit and Claude can continue to edit. The ",(0,n.jsx)(r.a,{href:"https://claude.com/docs/claude-tag/users/use-cases",children:"use-case library"})," shows work like this for each role and tool."]}),`
`,(0,n.jsx)(r.h3,{id:"your-own-connectors-for-your-requests",children:"Your own connectors, for your requests"}),`
`,(0,n.jsxs)(r.p,{children:["Claude can also use the ",(0,n.jsx)(r.a,{href:"https://claude.ai/customize/connectors/yours",children:"personal connectors"})," you have set up in your own Claude account, like your calendar, inbox, or issue tracker, when a request you make in the channel needs them, where it's available to your organization. Ask ",(0,n.jsx)(r.code,{children:"@Claude add Thursday's launch review to my calendar"})," in the team channel, and it can do that for you."]}),`
`,(0,n.jsx)(r.p,{children:"In those tools Claude works under your name, the same as in a DM. Claude shows you a prompt that only you can see before it uses your personal connectors in a channel:"}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"Allow:"})," Claude posts its responses directly. It first checks each response and holds any that look sensitive for you to review. The check can miss things."]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"Allow with review:"})," Claude shows you every response to approve before it posts."]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"Don't allow:"})," Claude does not use your connectors for this request."]}),`
`]}),`
`,(0,n.jsx)(r.p,{children:"On the Enterprise plan, an Owner of your Claude organization can remove one of the two Allow choices. What Claude posts back is visible to everyone in the channel, like any other reply."}),`
`,(0,n.jsx)("div",{className:"-mt-3",children:(0,n.jsx)(c,{name:"YourConnectors"})}),`
`,(0,n.jsx)(r.h2,{id:"protecting-your-privacy-and-data",children:"Protecting your privacy and data"}),`
`,(0,n.jsx)(r.h3,{id:"whose-access-claude-is-using",children:"Whose access Claude is using"}),`
`,(0,n.jsxs)(r.p,{children:["In a channel, Claude works with one of two kinds of access. In the team's connections it has ",(0,n.jsx)(r.a,{href:"https://claude.com/docs/claude-tag/concepts/agent-identity",children:"its own account"})," and acts as itself, so the team can see who did what. In your connectors it acts under your name, and only for you."]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"In a team connection, Claude can do only what Claude's own account in that tool allows:"})," your admin sets up that account, and anything Claude does there appears under Claude's account, not your name."]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"Anyone in the channel can use a team connection with the level of access Claude's account is set to:"})," for example, if that account can make changes in your issue tracker, anyone here can ask Claude to update a ticket; if it can only read, Claude can look tickets up but not change them. ",(0,n.jsx)(r.a,{href:"https://claude.com/docs/claude-tag/concepts/agent-identity#agent-access",children:"How channel access works"})," has more."]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"Your personal connectors serve only your requests:"})," Claude acts under your name in those tools, including making changes, and no one else in the thread can direct that work."]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"You can stop a task that is using your connectors:"})," select ",(0,n.jsx)(r.strong,{children:"Stop"})," under Claude's message saying it is going to use your connectors."]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"No reach into anyone else's private channels or DMs:"})," Claude cannot read them from here."]}),`
`]}),`
`,(0,n.jsx)(i,{type:"note",title:"Check your own setup",children:(0,n.jsxs)(r.p,{children:["Ask in the channel: ",(0,n.jsx)(r.code,{children:"@Claude what can you access from here?"})," lists the tools connected to this channel."]})}),`
`,(0,n.jsxs)(r.p,{children:["Everyone in the channel sees the work, so restricted information belongs in a private channel (",(0,n.jsx)(r.a,{href:"/courses/introduction-to-claude-tag/claude-in-a-private-channel",children:"lesson 4"}),") and work only you should see in a DM (",(0,n.jsx)(r.a,{href:"/courses/introduction-to-claude-tag/claude-in-a-dm",children:"lesson 2"}),")."]}),`
`,(0,n.jsx)(r.h2,{id:"try-it",children:"Try it"}),`
`,(0,n.jsx)(s,{children:(0,n.jsxs)(o,{title:"Have Claude fetch one real record",note:"In your workspace, in the channel where your work happens · 10 minutes",children:[(0,n.jsxs)(r.ol,{children:[`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsxs)(r.p,{children:["Ask ",(0,n.jsx)(r.code,{children:"@Claude what can you access from this channel?"})]}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsx)(r.p,{children:"Pick one tool or data source from its list. If a tool you need is missing, ask whoever manages Claude Tag for the channel to connect it."}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsx)(r.p,{children:"Have Claude fetch one real item from it. Change the underlined parts to match your channel, then copy it in:"}),`
`,(0,n.jsx)(c,{name:"MessageBuilder",variant:"fetch"}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsx)(r.p,{children:"Open that item at its source and compare: is Claude's version current, is anything missing that you can see there, and did it say where each figure came from? If something is off, say so in the thread and watch it correct itself."}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsx)(r.p,{children:"If a colleague is around, you can also ask them to reply in the thread with one correction and watch Claude take it; that is the part a DM cannot do."}),`
`]}),`
`]}),(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.strong,{children:"Done when:"})," you've compared what Claude retrieved against the source, and told it about anything that didn't match."]})]})}),`
`,(0,n.jsx)(i,{type:"note",children:(0,n.jsxs)(r.p,{children:["The ",(0,n.jsx)(r.strong,{children:"Configure"})," link under any Claude reply ",(0,n.jsx)(r.a,{href:"https://claude.com/docs/claude-tag/users/good-habits#configure-claude-for-a-channel",children:"opens a page that lists this channel's connections"})," too."]})}),`
`,(0,n.jsx)(r.h2,{id:"before-you-move-on",children:"Before you move on"}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.strong,{children:"Key takeaway:"})," in a channel the work is the team's: others steer it, the team's tools are in reach, and what Claude learns helps everyone in the channel."]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.strong,{children:"After practicing:"})," You will have had Claude fetch one real record from a connected tool and checked it against the source, and you will know what this channel can access."]})]})}function i(t={}){let{wrapper:i}={...e(),...t.components};return i?(0,n.jsx)(i,{...t,children:(0,n.jsx)(r,{...t})}):r(t)}function a(e,t){throw Error("Expected "+(t?"component":"object")+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}i.uses=["Callout","Exercise","ExerciseDeck","ResourceWidget"];export{i as default};