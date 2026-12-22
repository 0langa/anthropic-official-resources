import{n as e,r as t}from"../../../react-dijh7vs2.js";var n=t();function r(t){let r={a:"a",blockquote:"blockquote",br:"br",code:"code",h2:"h2",li:"li",ol:"ol",p:"p",pre:"pre",strong:"strong",ul:"ul",...e(),...t.components},{Callout:i,QuickCheck:o,ResourceWidget:s}=r;return i||a("Callout",!0),o||a("QuickCheck",!0),s||a("ResourceWidget",!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(r.p,{children:"Suppose a coworker will answer emails in your name while you're on vacation. You could describe how you write, but it's easier to share a few replies you've sent. Your coworker can read those replies and match your style. Examples in a prompt help Claude in the same way."}),`
`,(0,n.jsx)(r.p,{children:"A small coffee company has an app that uses Claude to draft replies to customers' reviews. Each reply should sound like Sam, who works for the company and roasts the coffee. Sam checks each reply before it's posted. Sam's own replies are short, like this one to a customer who liked the Kenya coffee but waited nine days for it:"}),`
`,(0,n.jsxs)(r.blockquote,{children:[`
`,(0,n.jsxs)(r.p,{children:["Nine days is too long. Sorry. Glad the Kenya held up.",(0,n.jsx)(r.br,{}),`
`,"Sam"]}),`
`]}),`
`,(0,n.jsx)(r.p,{children:`At first, the company's prompt only describes Sam's style: "Write two or three short sentences of plain text, signed Sam. Keep it friendly and down to earth." Another customer loved a coffee called Guji, even though the bag split open and spilled beans in the box. Here's Claude's reply to that customer:`}),`
`,(0,n.jsxs)(r.blockquote,{children:[`
`,(0,n.jsx)(r.p,{children:"Thanks for giving the Guji a go, and I'm really glad you enjoyed it. Sorry the bag split on the way to you, that's not how it should arrive. I'm taking a hard look at how we seal and pack our bags so it doesn't happen again."}),`
`,(0,n.jsx)(r.p,{children:"Sam"}),`
`]}),`
`,(0,n.jsx)(r.p,{children:"That reply is friendly, but Sam would say less. The company could keep rewriting the description, but a style is hard to put into words. So the company keeps the description and adds four of Sam's replies to the prompt, each with the review that Sam answered. Now Claude's reply to the same customer sounds like Sam:"}),`
`,(0,n.jsxs)(r.blockquote,{children:[`
`,(0,n.jsxs)(r.p,{children:["A split bag is on us, and I'm sorry. Glad the Guji still tasted good once you gathered it up.",(0,n.jsx)(r.br,{}),`
`,"Sam"]}),`
`]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:"To get the format and tone you want, show Claude a few examples of good replies."})}),`
`,(0,n.jsx)(i,{type:"note",title:"Sam, the coffee company, and its customers are made up",children:(0,n.jsx)(r.p,{children:"Claude's replies on this page come from Claude Opus 5.5. Yours might look different."})}),`
`,(0,n.jsx)(r.h2,{id:"what-examples-look-like-in-a-prompt",children:"What examples look like in a prompt"}),`
`,(0,n.jsx)(r.p,{children:"Each example has two parts: a message that Claude might need to answer, and the reply you'd want back. In the coffee company's prompt, each example is a customer's review and Sam's reply."}),`
`,(0,n.jsx)(r.p,{children:"A good place for examples is between your instructions and the new message that Claude should answer. Here's the part of the coffee company's prompt that comes after the description of Sam's style. The three dots stand for two more examples:"}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsx)(r.code,{className:"language-text",children:`Each example shows a review and the reply Sam posted. Match Sam's
voice and length.

<examples>
<example>
Product: Kenya AA, ground
Rating: 4 out of 5
Review: Great coffee, but it took nine days to get here.

Nine days is too long. Sorry. Glad the Kenya held up.
Sam
</example>
<example>
Product: House Espresso, ground
Rating: 3 out of 5
Review: Meh.

Fair enough. Tell me how you brew it and I'll point you at a better bag.
Sam
</example>
...
</examples>

Write the reply to this review:

{review}
`})}),`
`,(0,n.jsx)(r.p,{children:"Here's what each part of the prompt does:"}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"What to match:"}),` "Match Sam's voice and length" tells Claude which qualities of Sam's replies to copy.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"Tags:"})," These labels in angle brackets help Claude tell the examples apart from your instructions. A pair of ",(0,n.jsx)(r.code,{children:"<example>"})," tags goes around each example, and a pair of ",(0,n.jsx)(r.code,{children:"<examples>"})," tags goes around the whole set."]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"Examples:"})," In each one, the customer's review comes first. Sam's reply comes after a blank line."]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"The new review:"})," The app replaces ",(0,n.jsx)(r.code,{children:"{review}"})," with the review that Claude should answer."]}),`
`]}),`
`,(0,n.jsx)(r.h2,{id:"choose-your-examples",children:"Choose your examples"}),`
`,(0,n.jsx)(r.p,{children:"Claude can copy anything your examples have in common. Sam's replies are all short, so Claude's replies come out short too. But if all of Sam's replies ended with a brewing tip, Claude might offer a tip to a customer who didn't ask for one."}),`
`,(0,n.jsx)(r.p,{children:"So keep the format and tone the same in every example, and vary everything else. Here's how to choose good examples:"}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"Use three to five examples."})," That's how many ",(0,n.jsx)(r.a,{href:"https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices#use-examples-effectively",children:"Anthropic's prompting guide"})," recommends. With only one example, Claude might copy that example too closely."]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"Include different kinds of messages."})," Choose messages like the ones Claude will answer, such as a complaint, a compliment, and a question. If every example answers a complaint, Claude might apologize to a happy customer."]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"Include an unusual message."}),' An example can show Claude what to do with a hard case, such as a review that says only "Meh."']}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"Take out anything you don't want copied."})," Read all the replies together, and look for anything that repeats by accident, such as a brewing tip in every reply."]}),`
`]}),`
`,(0,n.jsx)(r.p,{children:"Pick a set of examples and a new review below to see how Claude's reply changes."}),`
`,(0,n.jsx)(s,{name:"PickTheExamples",title:"Pick the examples"}),`
`,(0,n.jsx)(o,{question:`A property manager uses Claude to draft replies to tenants' emails. The prompt has four examples of replies that the manager wrote on a phone, so each one ends with "Sent from my phone." Now some of Claude's replies end that way too. What's the best fix?`,options:[{label:'Tell Claude to leave out "Sent from my phone"',feedback:"That might help, but the examples would still show that line, so Claude could still copy it."},{label:'Delete "Sent from my phone" from all four examples',correct:!0,feedback:"Right: Claude can copy anything the examples have in common, so take out what you don't want copied."},{label:'Add a fifth example without "Sent from my phone"',feedback:"The other four examples would still show that line, so Claude could still copy it."}]}),`
`,(0,n.jsx)(r.h2,{id:"where-to-go-next",children:"Where to go next"}),`
`,(0,n.jsx)(r.p,{children:"Now you can add examples to a prompt of your own. Choose a prompt where the format or tone of Claude's reply matters."}),`
`,(0,n.jsxs)(r.ol,{children:[`
`,(0,n.jsx)(r.li,{children:"Write three to five examples. In each one, pair a message that Claude might need to answer with the reply you want."}),`
`,(0,n.jsx)(r.li,{children:"Wrap the examples in tags, and add them to your prompt. Include a line that tells Claude what to match."}),`
`,(0,n.jsx)(r.li,{children:"Send the prompt a few times, each time with a message that isn't in your examples."}),`
`,(0,n.jsx)(r.li,{children:"Check the format and tone of each reply. Also check that Claude didn't make anything up or copy other details from your examples."}),`
`]}),`
`,(0,n.jsxs)(r.p,{children:["Checking a few replies is a good start. To test your prompt on many more messages, use an eval, which is a test that measures Claude's replies against goals you set. The ",(0,n.jsx)(r.a,{href:"/courses/introduction-to-evals",children:"Introduction to evals"})," course shows you how."]})]})}function i(t={}){let{wrapper:i}={...e(),...t.components};return i?(0,n.jsx)(i,{...t,children:(0,n.jsx)(r,{...t})}):r(t)}function a(e,t){throw Error("Expected "+(t?"component":"object")+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}i.uses=["Callout","QuickCheck","ResourceWidget"];export{i as default};