import{n as e,r as t}from"../../../../../react-m2eh7lvh.js";var n=t(),r=`# Hooks

Correction: The video says a hook runs after every file edit with no exceptions. It runs whenever its event happens, and edits made with shell commands like sed don't trigger an edit hook. The video also says post-tool use runs after a call completes. It runs only after a call succeeds. In the terminal, the /hooks menu shows your hooks but can't change them. The words in brackets, at 0:30, 1:12, 1:29, 1:32, 2:55, and 3:01, correct what the video says.

Hooks let you run commands at different points in Claude Code's life cycle. The key difference between hooks and everything else we've covered is that hooks are deterministic. They always run. So put it this way: you can tell Claude in your CLAUDE.md file to run Prettier after every file edit, and most of the time it will do that, but sometimes it won't. It's not perfect. But a hook makes it happen [whenever the event it's set up for happens].

Use cases could include auto-formatting after file edits, logging all executed commands for compliance, blocking dangerous operations like modifying production files, and sending yourself notifications when Claude finishes a task.

Hooks are configured in your settings.json file. You pick an event, optionally set a matcher for which tools it applies to, and provide a command to run. User prompt submit runs when you submit a prompt before Claude processes it. Pre-tool use runs before a tool call. Post-tool use runs after a tool call [succeeds]. Notification runs when Claude sends a notification. And stop runs when Claude finishes responding.

The most common hook: auto-formatting after edits. You set a post-tool use hook with a matcher of edit or [write], right? So it fires [after Claude uses the Edit or Write tool]. The command checks the file extension and runs the appropriate formatter. This could be Prettier for TypeScript, go format for Go, Ruff for Python, whatever your project uses.

Pre-tool use hooks can block tool calls before they execute. So your hook receives a tool name and input as JSON on STDIN. If it exits with code 2, the action is blocked, and the STDERR message gets fed back to Claude as feedback, so Claude knows why it was blocked and can adjust. Exit code 0 means proceed, exit code 2 means block. This is how you enforce hard rules. Block writes to a production config directory, block bash commands that contain rm -rf, block commits to main, whatever your team needs to be guaranteed, not suggested.

Hooks configured in .claude/settings.json are project level and can be checked into your repo. This means that your entire team gets the same hooks automatically. Use the CLAUDE_PROJECT_DIR environment variable in your commands to reference scripts stored in your project so they work regardless of Claude's current working directory.

Hooks give you deterministic control over Claude Code behavior. Use post-tool use for auto-formatting and logging [of calls that succeed, and post-tool use failure to log the ones that fail]. Use pre-tool use to block dangerous operations. Configure them [in settings.json, view them with /hooks,] and check them into your repository so your team gets them too. If something needs to happen every time without fail, don't put it in a prompt. Put it in a hook.
`;function i(t){let i={a:"a",code:"code",em:"em",h2:"h2",img:"img",li:"li",p:"p",pre:"pre",strong:"strong",ul:"ul",...e(),...t.components},{LessonVideo:a}=i;return a||o("LessonVideo",!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(a,{youtubeId:"IkaPHiMDazM",title:"Hooks",transcript:r,children:(0,n.jsxs)(i.p,{children:[`Hooks let you run commands at specific points in Claude Code's lifecycle.
The key difference between hooks and everything else covered in this course
is that hooks are `,(0,n.jsx)(i.strong,{children:"deterministic"})," — once loaded, they always run."]})}),`
`,(0,n.jsx)(i.h2,{id:"why-use-hooks",children:"Why Use Hooks"}),`
`,(0,n.jsx)(i.p,{children:"You can tell Claude in your CLAUDE.md to run Prettier after every file edit. Most of the time it will. But sometimes it won't. A hook doesn't rely on Claude remembering: Claude Code runs it whenever the event it's set up for happens."}),`
`,(0,n.jsx)(i.p,{children:"Common use cases include:"}),`
`,(0,n.jsxs)(i.ul,{children:[`
`,(0,n.jsx)(i.li,{children:"Auto-formatting after file edits"}),`
`,(0,n.jsx)(i.li,{children:"Logging all executed commands for compliance"}),`
`,(0,n.jsx)(i.li,{children:"Blocking dangerous operations like modifying production files"}),`
`,(0,n.jsx)(i.li,{children:"Sending yourself notifications when Claude finishes a task"}),`
`]}),`
`,(0,n.jsx)(i.h2,{id:"how-they-work",children:"How They Work"}),`
`,(0,n.jsxs)(i.p,{children:["Hooks are configured in your ",(0,n.jsx)(i.code,{children:"settings.json"}),". You pick an event, optionally set a matcher for which tools it applies to, and provide a command to run. Some of the most common events are:"]}),`
`,(0,n.jsxs)(i.ul,{children:[`
`,(0,n.jsxs)(i.li,{children:[(0,n.jsx)(i.strong,{children:"PreToolUse"})," — runs before a tool call"]}),`
`,(0,n.jsxs)(i.li,{children:[(0,n.jsx)(i.strong,{children:"PostToolUse"})," — runs after a tool call succeeds"]}),`
`,(0,n.jsxs)(i.li,{children:[(0,n.jsx)(i.strong,{children:"PostToolUseFailure"})," — runs after a tool call fails"]}),`
`,(0,n.jsxs)(i.li,{children:[(0,n.jsx)(i.strong,{children:"UserPromptSubmit"})," — runs when you submit a prompt, before Claude processes it"]}),`
`,(0,n.jsxs)(i.li,{children:[(0,n.jsx)(i.strong,{children:"Stop"})," — runs when Claude finishes responding"]}),`
`,(0,n.jsxs)(i.li,{children:[(0,n.jsx)(i.strong,{children:"Notification"})," — runs when Claude sends a notification"]}),`
`]}),`
`,(0,n.jsxs)(i.p,{children:["These are just a few of the events you can hook into — Claude Code supports many more. See the ",(0,n.jsx)(i.a,{href:"https://code.claude.com/docs/en/hooks",children:"hooks reference"})," for the full list."]}),`
`,(0,n.jsxs)(i.p,{children:["You configure them by editing ",(0,n.jsx)(i.code,{children:"settings.json"})," directly. The ",(0,n.jsx)(i.code,{children:"/hooks"})," command in the terminal opens a read-only list of your configured hooks, so you can check that a new one shows up."]}),`
`,(0,n.jsx)(i.p,{children:(0,n.jsx)(i.img,{src:"./de2ac2dab9f2.jpg",alt:"The settings.json file inside the .claude directory with hooks configuration"})}),`
`,(0,n.jsx)(i.h2,{id:"a-practical-example",children:"A Practical Example"}),`
`,(0,n.jsxs)(i.p,{children:["The most common hook: auto-formatting after edits. Set a ",(0,n.jsx)(i.strong,{children:"PostToolUse"})," hook with a matcher of ",(0,n.jsx)(i.code,{children:'"Edit|Write"'})," so it fires after Claude uses the Edit or Write tool. The command runs whichever formatter your project uses. For Prettier, add this to ",(0,n.jsx)(i.code,{children:".claude/settings.json"})," (it needs ",(0,n.jsx)(i.code,{children:"jq"}),"):"]}),`
`,(0,n.jsx)(i.pre,{children:(0,n.jsx)(i.code,{className:"language-json",children:`{
  "hooks": {
    "PostToolUse": [
      {
        "matcher": "Edit|Write",
        "hooks": [
          {
            "type": "command",
            "command": "file=$(jq -r '.tool_input.file_path') && npx prettier --write --ignore-unknown -- \\"$file\\""
          }
        ]
      }
    ]
  }
}
`})}),`
`,(0,n.jsxs)(i.p,{children:["To test it, ask Claude to edit a file, then check that the file was reformatted. Claude can also change files with shell commands like ",(0,n.jsx)(i.code,{children:"sed"}),", and those edits don't trigger this hook."]}),`
`,(0,n.jsx)(i.h2,{id:"blocking-with-pretooluse",children:"Blocking with PreToolUse"}),`
`,(0,n.jsxs)(i.p,{children:["PreToolUse hooks can ",(0,n.jsx)(i.strong,{children:"block tool calls"})," before they execute. Your hook receives the tool name and input as JSON on stdin. The exit code determines the behavior:"]}),`
`,(0,n.jsxs)(i.ul,{children:[`
`,(0,n.jsxs)(i.li,{children:[(0,n.jsx)(i.strong,{children:"Exit code 0"})," — proceed normally."]}),`
`,(0,n.jsxs)(i.li,{children:[(0,n.jsx)(i.strong,{children:"Exit code 2"})," — block the action. The stderr message gets fed back to Claude as feedback so it knows why it was blocked and can adjust."]}),`
`,(0,n.jsxs)(i.li,{children:[(0,n.jsx)(i.strong,{children:"Any other exit code"})," — a non-blocking error that gets shown to you but doesn't stop anything."]}),`
`]}),`
`,(0,n.jsxs)(i.p,{children:["This is how you enforce hard rules. Block writes to a production config directory. Block bash commands that contain ",(0,n.jsx)(i.code,{children:"rm -rf"}),". Block commits to main. Whatever your team needs to be ",(0,n.jsx)(i.em,{children:"guaranteed"}),", not suggested."]}),`
`,(0,n.jsx)(i.p,{children:(0,n.jsx)(i.img,{src:"./6749d1e1eb63.jpg",alt:"A settings.json file showing PreToolUse and PostToolUse hooks with matchers and commands"})}),`
`,(0,n.jsx)(i.h2,{id:"sharing-hooks-with-your-team",children:"Sharing Hooks with Your Team"}),`
`,(0,n.jsxs)(i.p,{children:["Hooks configured in ",(0,n.jsx)(i.code,{children:".claude/settings.json"})," are project-level and can be checked into your repo. This means your entire team gets the same hooks automatically. Use the ",(0,n.jsx)(i.code,{children:"CLAUDE_PROJECT_DIR"})," environment variable in your commands to reference scripts stored in your project. That way, they still work when Claude changes folders during a task."]}),`
`,(0,n.jsxs)(i.p,{children:["In the terminal, start each session in your project's top folder. Claude Code ",(0,n.jsx)(i.a,{href:"https://code.claude.com/docs/en/permissions#where-output-styles-hooks-and-local-settings-load-from",children:"doesn't look in parent folders"})," for the project's ",(0,n.jsx)(i.code,{children:".claude/settings.json"}),". So a session that starts in a subfolder, or moves to one with ",(0,n.jsx)(i.code,{children:"/cd"}),", can skip these hooks with no warning."]}),`
`,(0,n.jsx)(i.h2,{id:"recap",children:"Recap"}),`
`,(0,n.jsxs)(i.p,{children:["Hooks give you deterministic control over Claude Code's behavior. Use PostToolUse for auto-formatting and logging, and add PostToolUseFailure to log failed calls too. Use PreToolUse to block dangerous operations. Configure them in ",(0,n.jsx)(i.code,{children:"settings.json"})," and view them with ",(0,n.jsx)(i.code,{children:"/hooks"}),". And check them into your repo so your team gets them too."]}),`
`,(0,n.jsx)(i.p,{children:"If something needs to happen every time without fail, don't put it in a prompt. Put it in a hook."})]})}function a(t={}){let{wrapper:r}={...e(),...t.components};return r?(0,n.jsx)(r,{...t,children:(0,n.jsx)(i,{...t})}):i(t)}function o(e,t){throw Error("Expected "+(t?"component":"object")+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}a.uses=["LessonVideo"];export{a as default};