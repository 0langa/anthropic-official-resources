import{n as e,r as t}from"../../../react-m2eh7lvh.js";var n=t();function r(t){let r={a:"a",code:"code",h2:"h2",li:"li",ol:"ol",p:"p",pre:"pre",strong:"strong",...e(),...t.components},{Callout:i,QuickCheck:o,ResourceWidget:s}=r;return i||a("Callout",!0),o||a("QuickCheck",!0),s||a("ResourceWidget",!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(r.p,{children:["A prompt often has several parts, such as your instructions and a document for Claude to read. XML tags are labels in angle brackets, such as ",(0,n.jsx)(r.code,{children:"<new_policy>"}),", that show Claude what each part is."]}),`
`,(0,n.jsx)(r.p,{children:"To see why tags help, pretend you're Claude. An online shop's app sends you this prompt:"}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsx)(r.code,{className:"language-text",children:`Summarize the new text of our returns policy in two sentences for
the help center. The old text is there for background.

Returns are accepted within 30 days. Sale items can be returned for
store credit. Return shipping is free for members.
Returns are accepted within 45 days. Opened electronics can't be
returned. Refunds go to the original payment method.
`})}),`
`,(0,n.jsx)(r.p,{children:"Which policy is new? The prompt doesn't say, so you'd have to guess."}),`
`,(0,n.jsx)(r.p,{children:"Claude can't tell either, so Claude might summarize both policies to be safe. Then customers who visit the help center would see two different deadlines for returning an item."}),`
`,(0,n.jsxs)(r.p,{children:["Now suppose the app wraps the old policy in ",(0,n.jsx)(r.code,{children:"<old_policy>"})," tags and the new policy in ",(0,n.jsx)(r.code,{children:"<new_policy>"})," tags. The tags tell Claude which policy is new, so Claude can summarize the right one."]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:"Wrap each part of your prompt in its own XML tag, and name the tag for what's inside."})}),`
`,(0,n.jsx)(i,{type:"note",title:"The online shop and its policies are made up",children:(0,n.jsx)(r.p,{children:"Claude's replies on this page come from Claude Opus 5.5. Yours might look different."})}),`
`,(0,n.jsx)(r.h2,{id:"add-xml-tags-to-a-prompt",children:"Add XML tags to a prompt"}),`
`,(0,n.jsxs)(r.p,{children:["XML tags come in pairs. The opening tag, such as ",(0,n.jsx)(r.code,{children:"<new_policy>"}),", goes before a part of your prompt. The closing tag, ",(0,n.jsx)(r.code,{children:"</new_policy>"}),", goes after that part and has a slash before the name. Together, the two tags show Claude where that part starts and ends."]}),`
`,(0,n.jsx)(r.p,{children:"Tags are plain text, so you type them right into the prompt in your app's code. Here's how the online shop's app does that in Python:"}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsx)(r.code,{className:"language-python",children:`prompt = f"""<instructions>
Summarize the new text of our returns policy in two sentences
for the help center. The old text is there for background.
</instructions>

<old_policy>
{old_policy}
</old_policy>

<new_policy>
{new_policy}
</new_policy>"""
`})}),`
`,(0,n.jsxs)(r.p,{children:["This prompt has three parts: the instructions, the old policy, and the new policy. Each part gets its own pair of tags. Before sending the prompt, the app replaces ",(0,n.jsx)(r.code,{children:"{old_policy}"})," and ",(0,n.jsx)(r.code,{children:"{new_policy}"})," with the text of the two policies."]}),`
`,(0,n.jsx)(r.p,{children:"With the tags in place, Claude summarizes only the new policy:"}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsx)(r.code,{className:"language-text",children:`You can return most items within 45 days of purchase, and refunds go
back to your original payment method. Opened electronics can't be
returned.
`})}),`
`,(0,n.jsx)(r.p,{children:"Below, try the prompt with tags and without them. Then swap the order of the policies to see whether Claude still summarizes the new one."}),`
`,(0,n.jsx)(s,{name:"SwitchTheTags",title:"Add or remove the tags"}),`
`,(0,n.jsx)(i,{type:"note",title:"To control the format of Claude's reply, add instructions",children:(0,n.jsxs)(r.p,{children:['Tags tell Claude what each part of your prompt is, but not how to write the reply. For example, if Claude adds a comment after the summary, you could add "Reply with only the summary" to your instructions. ',(0,n.jsx)(r.a,{href:"/tutorials/write-a-prompt-your-app-can-ship",children:"Write a prompt your app can ship"})," shows how to write instructions like that."]})}),`
`,(0,n.jsx)(r.h2,{id:"choose-names-for-your-tags",children:"Choose names for your tags"}),`
`,(0,n.jsx)(r.p,{children:"There's no official list of tag names, so you choose your own. Each name should say what's inside the tag, so Claude knows what that part of the prompt is."}),`
`,(0,n.jsxs)(r.p,{children:["A name such as ",(0,n.jsx)(r.code,{children:"text_2"})," doesn't tell Claude much. Suppose the online shop's app puts the old policy in ",(0,n.jsx)(r.code,{children:"<text_1>"})," tags and the new policy in ",(0,n.jsx)(r.code,{children:"<text_2>"}),` tags. Those tags show where each policy starts and ends, but the names don't say which policy is new. Claude has to guess again, and might start a reply with "I'm assuming Text 2 is the new policy." That guess is correct, but Claude's next guess might be wrong.`]}),`
`,(0,n.jsx)(o,{question:"A school's app asks Claude to give feedback on a student's essay. The prompt includes the student's essay and a sample essay that the teacher wrote. Which tags should the app put around the two essays?",options:[{label:"<essay_1> and <essay_2>",feedback:"Numbers don't tell Claude which essay is the student's."},{label:"<student_essay> and <sample_essay>",correct:!0,feedback:"Right: the names tell Claude which essay is which."},{label:"One pair of <essays> tags around both essays",feedback:"One pair of tags doesn't show Claude where one essay ends and the other starts."}]}),`
`,(0,n.jsx)(r.h2,{id:"where-to-go-next",children:"Where to go next"}),`
`,(0,n.jsx)(r.p,{children:"Now you can add tags to a prompt of your own. Choose a prompt with at least two parts, such as your instructions and a document."}),`
`,(0,n.jsxs)(r.ol,{children:[`
`,(0,n.jsx)(r.li,{children:"Send the prompt without tags, and save Claude's reply."}),`
`,(0,n.jsx)(r.li,{children:"Wrap each part of the prompt in a tag that says what the part is. Leave the rest of the prompt as it is."}),`
`,(0,n.jsx)(r.li,{children:"Send the prompt again with the same text filled in, and compare the two replies. Check whether Claude mixed up any parts, such as by summarizing the wrong document."}),`
`]}),`
`,(0,n.jsx)(r.p,{children:"If Claude doesn't mix up any parts in either reply, try a prompt with parts that are easier to confuse, such as two versions of the same document."}),`
`,(0,n.jsxs)(r.p,{children:["Claude's replies vary, so one comparison is only a start. To test your prompt many times, use an eval, which is a test that measures Claude's replies against goals you set. The ",(0,n.jsx)(r.a,{href:"/courses/introduction-to-evals",children:"Introduction to evals"})," course shows you how."]}),`
`,(0,n.jsx)(i,{type:"note",title:"Tags alone don't protect your app from harmful instructions",children:(0,n.jsxs)(r.p,{children:["Text that other people write, such as a customer's message, could include instructions meant to trick Claude. If your prompt includes text like that, read ",(0,n.jsx)(r.a,{href:"https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/mitigate-jailbreaks",children:"Mitigate jailbreaks and prompt injections"}),"."]})})]})}function i(t={}){let{wrapper:i}={...e(),...t.components};return i?(0,n.jsx)(i,{...t,children:(0,n.jsx)(r,{...t})}):r(t)}function a(e,t){throw Error("Expected "+(t?"component":"object")+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}i.uses=["Callout","QuickCheck","ResourceWidget"];export{i as default};