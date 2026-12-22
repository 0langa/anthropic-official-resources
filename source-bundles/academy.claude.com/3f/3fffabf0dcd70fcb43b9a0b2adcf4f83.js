import{n as e,r as t}from"../../../../../react-dijh7vs2.js";var n=t();function r(t){let r={a:"a",code:"code",h2:"h2",h3:"h3",li:"li",p:"p",pre:"pre",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...e(),...t.components},{Callout:i,QuickCheck:o}=r;return i||a("Callout",!0),o||a("QuickCheck",!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(r.p,{children:"The room booking MCP server now passes every test in the MCP Inspector. Next, the developers give Claude Code the MCP server's tools, so Claude can find and book rooms. One developer wants the tools in every project. The whole team wants the tools in the room booking repository, where the MCP server's code lives."}),`
`,(0,n.jsx)(i,{type:"note",children:(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.strong,{children:"The room booking API and its MCP server are made up for this course."})," There's no code to download or run. The commands and files on this page show what each step looks like, so you can take the same steps with your own MCP server."]})}),`
`,(0,n.jsxs)(r.p,{children:["Adding an MCP server to Claude Code takes one command, ",(0,n.jsx)(r.code,{children:"claude mcp add"}),". By default, that command saves the MCP server only for you, and only in the project you're in. Claude doesn't have the tools in your other projects, or in a teammate's clone of the repository."]}),`
`,(0,n.jsxs)(r.p,{children:["The ",(0,n.jsx)(r.code,{children:"--scope"})," option of ",(0,n.jsx)(r.code,{children:"claude mcp add"})," picks where Claude Code saves the MCP server:"]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:["The file ",(0,n.jsx)(r.code,{children:"~/.claude.json"})," in your home folder, for you alone"]}),`
`,(0,n.jsxs)(r.li,{children:["The file ",(0,n.jsx)(r.code,{children:".mcp.json"})," in the project's root folder, for everyone who clones the repository"]}),`
`]}),`
`,(0,n.jsxs)(r.p,{children:["What Claude Code saves in either file is the command that starts the MCP server. Claude Code runs that command on your computer each time you start a session in a project where the MCP server is set up. The MCP server runs until you exit Claude Code. If the MCP server needs an API key, ",(0,n.jsx)(r.code,{children:"claude mcp add --env"})," saves the key in the file too. Anyone who has the file can read that key."]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsxs)(r.strong,{children:["Add an MCP server with ",(0,n.jsx)(r.code,{children:"--scope user"})," to use it in all your projects, and with ",(0,n.jsx)(r.code,{children:"--scope project"})," to share it with your team."]})}),`
`,(0,n.jsx)(r.h2,{id:"choose-who-can-use-the-mcp-server",children:"Choose who can use the MCP server"}),`
`,(0,n.jsxs)(r.p,{children:["Before you add an MCP server, decide who should use it and in which projects. Then pass the matching scope to ",(0,n.jsx)(r.code,{children:"--scope"}),":"]}),`
`,(0,n.jsxs)(r.table,{children:[(0,n.jsx)(r.thead,{children:(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.th,{children:"Scope"}),(0,n.jsx)(r.th,{children:"Who can use the MCP server?"}),(0,n.jsx)(r.th,{children:"Where is it saved?"})]})}),(0,n.jsxs)(r.tbody,{children:[(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:"local (the default)"}),(0,n.jsx)(r.td,{children:"You, in one project"}),(0,n.jsxs)(r.td,{children:[(0,n.jsx)(r.code,{children:"~/.claude.json"}),", under that project's path"]})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:"user"}),(0,n.jsx)(r.td,{children:"You, in all your projects"}),(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:"~/.claude.json"})})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:"project"}),(0,n.jsx)(r.td,{children:"Everyone who clones the project"}),(0,n.jsxs)(r.td,{children:[(0,n.jsx)(r.code,{children:".mcp.json"}),", in the project's root folder"]})]})]})]}),`
`,(0,n.jsx)(r.p,{children:"For the room booking MCP server, the developer who wants the tools in every project picks user scope. The team picks project scope, so everyone who clones the room booking repository can use the MCP server."}),`
`,(0,n.jsxs)(r.p,{children:["The scope is fixed once you add the MCP server. To change the scope, remove the MCP server with ",(0,n.jsx)(r.code,{children:"claude mcp remove"})," and add it again with the new scope."]}),`
`,(0,n.jsx)(o,{question:"A developer is about to add an MCP server that searches her team's help articles. She wants Claude to have the MCP server's tools in every project she works on. Her teammates won't use the MCP server. Which scope should she pass to `--scope`?",options:[{label:"Local scope",feedback:"Local scope, the default, covers only the project where she adds the MCP server. Claude wouldn't have the tools in her other projects."},{label:"User scope",correct:!0,feedback:"Right. User scope gives the MCP server to her alone, in all her projects."},{label:"Project scope",feedback:"Project scope saves the MCP server in one repository's `.mcp.json`, so Claude would have the tools only in that repository."}]}),`
`,(0,n.jsx)(r.h2,{id:"add-the-mcp-server-for-yourself-at-user-scope",children:"Add the MCP server for yourself at user scope"}),`
`,(0,n.jsx)(r.p,{children:"At user scope, Claude Code runs the command that starts the MCP server in each project you open. That command has to work from any folder. The developer who wants the tools in every project adds the room booking MCP server like this:"}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsx)(r.code,{className:"language-bash",children:`claude mcp add --scope user rooms -- \\
  uvx --from "mcp[cli]==2.4.0" mcp run /path/to/server.py
`})}),`
`,(0,n.jsxs)(r.p,{children:["The lone ",(0,n.jsx)(r.code,{children:"--"})," after ",(0,n.jsx)(r.code,{children:"rooms"})," splits the command in two. Everything before the split is for Claude Code itself: the scope and the name ",(0,n.jsx)(r.code,{children:"rooms"}),", which labels the MCP server's tools. Everything after the split is the command that starts the MCP server. Two parts make that command work from any folder:"]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:["The ",(0,n.jsx)(r.code,{children:"uvx"})," part installs the MCP Python SDK in a temporary environment, so the MCP server neither needs nor changes anything in the project you open. The ",(0,n.jsx)(r.code,{children:"==2.4.0"})," part pins the version the developers tested, and the ",(0,n.jsx)(r.code,{children:"[cli]"})," part adds the SDK's command-line tools."]}),`
`,(0,n.jsxs)(r.li,{children:["The full path to the MCP server's file lets the SDK's ",(0,n.jsx)(r.code,{children:"mcp run"})," command find the file from any project. In the command, ",(0,n.jsx)(r.code,{children:"/path/to/server.py"})," stands in for that path on your computer."]}),`
`]}),`
`,(0,n.jsxs)(r.p,{children:["To get ",(0,n.jsx)(r.code,{children:"uvx"}),", install ",(0,n.jsx)(r.a,{href:"https://docs.astral.sh/uv/",children:"uv"}),", a Python package manager from Astral."]}),`
`,(0,n.jsxs)(r.p,{children:["If your MCP server needs another package, such as ",(0,n.jsx)(r.code,{children:"requests"}),", add ",(0,n.jsx)(r.code,{children:"--with requests"})," after ",(0,n.jsx)(r.code,{children:"uvx"}),". Otherwise, the temporary environment won't have that package, even if you installed the package with ",(0,n.jsx)(r.code,{children:"pip"}),"."]}),`
`,(0,n.jsx)(r.h2,{id:"check-that-the-mcp-server-connects",children:"Check that the MCP server connects"}),`
`,(0,n.jsxs)(r.p,{children:["In your terminal, ",(0,n.jsx)(r.code,{children:"claude mcp add"})," replies with two lines. The first starts with ",(0,n.jsx)(r.code,{children:"Added"}),":"]}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsx)(r.code,{className:"language-plaintext","data-wrap":"",children:`Added stdio MCP server rooms with command: uvx --from mcp[cli]==2.4.0 mcp run /path/to/server.py to user config
`})}),`
`,(0,n.jsxs)(r.p,{children:["The second starts with ",(0,n.jsx)(r.code,{children:"File modified:"})," and gives the full path of the file Claude Code wrote, ",(0,n.jsx)(r.code,{children:"~/.claude.json"})," in your home folder."]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:"Added"})," means Claude Code saved the command that starts the MCP server, without running it. A wrong path would show up only mid-session, when Claude doesn't have the tools. To find out whether the MCP server starts, run ",(0,n.jsx)(r.code,{children:"claude mcp list"}),", which tries to connect to every MCP server and shows each one's status:"]}),`
`,(0,n.jsxs)(r.table,{children:[(0,n.jsx)(r.thead,{children:(0,n.jsxs)(r.tr,{children:[(0,n.jsxs)(r.th,{children:["What does ",(0,n.jsx)(r.code,{children:"claude mcp list"})," show?"]}),(0,n.jsx)(r.th,{children:"What does the status mean?"})]})}),(0,n.jsxs)(r.tbody,{children:[(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:"✔ Connected"})}),(0,n.jsx)(r.td,{children:"The MCP server started and is ready to use."})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:"✘ Failed to connect"})}),(0,n.jsx)(r.td,{children:"The MCP server didn't start."})]})]})]}),`
`,(0,n.jsxs)(r.p,{children:["When the MCP server fails, the line that ",(0,n.jsx)(r.code,{children:"claude mcp list"})," prints doesn't say what went wrong. For a wrong path, the line reads:"]}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsx)(r.code,{className:"language-plaintext","data-wrap":"",children:`rooms: uvx --from mcp[cli]==2.4.0 mcp run /path/to/server.py - ✘ Failed to connect — CONNECTION_CLOSED: Connection closed
`})}),`
`,(0,n.jsxs)(r.p,{children:["To see the real error, run the MCP server's command yourself. That's the part of your ",(0,n.jsx)(r.code,{children:"claude mcp add"})," command after the lone ",(0,n.jsx)(r.code,{children:"--"}),":"]}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsx)(r.code,{className:"language-bash",children:`uvx --from "mcp[cli]==2.4.0" mcp run /path/to/server.py
`})}),`
`,(0,n.jsx)(r.p,{children:"If the MCP server's file isn't at that path, the output names the problem:"}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsx)(r.code,{className:"language-plaintext",children:`File not found: /path/to/server.py
`})}),`
`,(0,n.jsxs)(r.p,{children:["Inside a Claude Code session, the ",(0,n.jsx)(r.code,{children:"/mcp"})," command marks each MCP server with ",(0,n.jsx)(r.code,{children:"✔"})," if it's connected or ",(0,n.jsx)(r.code,{children:"✘"})," if it failed to connect."]}),`
`,(0,n.jsx)(i,{type:"note",children:(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.strong,{children:"Trust a new folder before you check."})," In a folder you haven't opened in Claude Code yet, ",(0,n.jsx)(r.code,{children:"claude mcp list"})," shows ",(0,n.jsx)(r.code,{children:"Not checked"})," for an MCP server at user scope. Start ",(0,n.jsx)(r.code,{children:"claude"})," in that folder and accept the trust prompt, then run ",(0,n.jsx)(r.code,{children:"claude mcp list"})," again."]})}),`
`,(0,n.jsx)(r.h2,{id:"share-the-mcp-server-with-your-team-at-project-scope",children:"Share the MCP server with your team at project scope"}),`
`,(0,n.jsxs)(r.p,{children:["At project scope, ",(0,n.jsx)(r.code,{children:"claude mcp add"})," saves the MCP server in the ",(0,n.jsx)(r.code,{children:".mcp.json"})," file in the project's root folder. The team commits that file, so every clone of the repository has it. In the room booking repository's root folder, a developer runs:"]}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsx)(r.code,{className:"language-bash",children:`claude mcp add --scope project rooms -- \\
  uvx --from "mcp[cli]==2.4.0" mcp run path/to/server.py
`})}),`
`,(0,n.jsx)(r.p,{children:"This time the path is relative, so the command that starts the MCP server works wherever a teammate cloned the repository. Each time a teammate starts a session in the repository, Claude Code runs that command on the teammate's computer."}),`
`,(0,n.jsx)(r.h3,{id:"what-each-teammate-needs",children:"What each teammate needs"}),`
`,(0,n.jsx)(r.p,{children:"For the MCP server to work on a teammate's computer, that teammate needs to:"}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsx)(r.li,{children:"Install uv."}),`
`,(0,n.jsx)(r.li,{children:"Run the booking API that the MCP server calls."}),`
`,(0,n.jsxs)(r.li,{children:["Start ",(0,n.jsx)(r.code,{children:"claude"})," in the repository's root folder. From a subfolder, Claude Code looks for ",(0,n.jsx)(r.code,{children:"path/to/server.py"})," inside that subfolder, and the MCP server fails to connect."]}),`
`]}),`
`,(0,n.jsx)(r.h3,{id:"approve-the-mcp-server",children:"Approve the MCP server"}),`
`,(0,n.jsxs)(r.p,{children:["The first time a teammate starts an interactive session in the repository, Claude Code asks the teammate to approve the MCP server. Normally, Claude Code won't start a repository's MCP server in an interactive session until you approve it. Until the teammate approves, ",(0,n.jsx)(r.code,{children:"claude mcp list"})," shows ",(0,n.jsx)(r.code,{children:"⏸ Pending approval"}),". Running ",(0,n.jsx)(r.code,{children:"claude -p"})," with a single prompt skips this approval and starts project MCP servers right away."]}),`
`,(0,n.jsx)(i,{type:"note",children:(0,n.jsxs)(r.p,{children:[(0,n.jsxs)(r.strong,{children:["Review changes to ",(0,n.jsx)(r.code,{children:".mcp.json"})," as carefully as code."]})," The file holds commands that Claude Code runs on your computer. After a teammate changes the file, check each command before you start Claude Code."]})}),`
`,(0,n.jsx)(r.h3,{id:"when-two-scopes-save-the-same-name",children:"When two scopes save the same name"}),`
`,(0,n.jsxs)(r.p,{children:["The developer who added ",(0,n.jsx)(r.code,{children:"rooms"})," at user scope now has two entries named ",(0,n.jsx)(r.code,{children:"rooms"})," in the repository. Claude Code uses only one, in this order: local, project, user. So in an interactive session inside the repository, the team's ",(0,n.jsx)(r.code,{children:"rooms"})," entry wins once the developer approves it. Until then, Claude Code uses the developer's own entry."]}),`
`,(0,n.jsxs)(r.h2,{id:"keep-api-keys-out-of-the-shared-mcpjson-file",children:["Keep API keys out of the shared ",(0,n.jsx)(r.code,{children:".mcp.json"})," file"]}),`
`,(0,n.jsxs)(r.p,{children:["Your own system's API probably needs an API key. Suppose the room booking MCP server reads its API key from the environment variable ",(0,n.jsx)(r.code,{children:"ROOMS_API_KEY"}),"."]}),`
`,(0,n.jsx)(r.h3,{id:"save-the-api-key-at-user-scope",children:"Save the API key at user scope"}),`
`,(0,n.jsxs)(r.p,{children:["At user scope, ",(0,n.jsx)(r.code,{children:"--env"})," saves the API key in ",(0,n.jsx)(r.code,{children:"~/.claude.json"})," in your home folder. Because that file sits outside the repository, it never gets committed with the project. Remove the ",(0,n.jsx)(r.code,{children:"rooms"})," entry you added for yourself earlier, then add ",(0,n.jsx)(r.code,{children:"rooms"})," again with ",(0,n.jsx)(r.code,{children:"--env"}),". ",(0,n.jsx)(r.code,{children:"YOUR_KEY"})," stands for your real API key:"]}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsx)(r.code,{className:"language-bash",children:`claude mcp remove rooms --scope user
claude mcp add --env ROOMS_API_KEY=YOUR_KEY --scope user rooms -- \\
  uvx --from "mcp[cli]==2.4.0" mcp run /path/to/server.py
`})}),`
`,(0,n.jsx)(r.h3,{id:"leave-the-api-key-out-at-project-scope",children:"Leave the API key out at project scope"}),`
`,(0,n.jsxs)(r.p,{children:["At project scope, ",(0,n.jsx)(r.code,{children:"--env"})," would write the API key into ",(0,n.jsx)(r.code,{children:".mcp.json"}),", a file that everyone who clones the repository can read. Instead, open ",(0,n.jsx)(r.code,{children:".mcp.json"})," and write ",(0,n.jsx)(r.code,{children:"${ROOMS_API_KEY}"})," in the empty ",(0,n.jsx)(r.code,{children:"env"})," field of the ",(0,n.jsx)(r.code,{children:"rooms"})," entry:"]}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsx)(r.code,{className:"language-json",children:`{
  "mcpServers": {
    "rooms": {
      "type": "stdio",
      "command": "uvx",
      "args": ["--from", "mcp[cli]==2.4.0", "mcp", "run", "path/to/server.py"],
      "env": { "ROOMS_API_KEY": "\${ROOMS_API_KEY}" }
    }
  }
}
`})}),`
`,(0,n.jsxs)(r.p,{children:["That way, ",(0,n.jsx)(r.code,{children:".mcp.json"})," contains only the variable's name. Each teammate sets the environment variable ",(0,n.jsx)(r.code,{children:"ROOMS_API_KEY"})," to a personal API key in the shell before starting Claude Code:"]}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsx)(r.code,{className:"language-bash",children:`export ROOMS_API_KEY=YOUR_KEY
claude
`})}),`
`,(0,n.jsxs)(r.p,{children:["When the session starts, Claude Code replaces ",(0,n.jsx)(r.code,{children:"${ROOMS_API_KEY}"})," with that API key. If a teammate hasn't set ",(0,n.jsx)(r.code,{children:"ROOMS_API_KEY"}),", the MCP server gets the text ",(0,n.jsx)(r.code,{children:"${ROOMS_API_KEY}"})," in place of an API key. In that case, ",(0,n.jsx)(r.code,{children:"claude mcp list"})," shows the warning ",(0,n.jsx)(r.code,{children:"Missing environment variables: ROOMS_API_KEY"}),"."]}),`
`,(0,n.jsx)(o,{question:"A team's MCP server translates text by calling a translation service's API. The MCP server reads the service's API key from the environment variable `TRANSLATE_KEY`, and each developer has a personal API key. What should the `env` field in the team's shared `.mcp.json` contain?",options:[{label:'`"TRANSLATE_KEY": "${TRANSLATE_KEY}"`',correct:!0,feedback:"Right. The file contains only the variable's name. When a session starts, Claude Code fills in the API key that each developer set in the shell."},{label:'`"TRANSLATE_KEY": "abc123"`, with a real API key in place of `abc123`',feedback:"Then everyone who clones the repository can read that API key."},{label:'`"TRANSLATE_KEY": "TRANSLATE_KEY"`',feedback:"Then the MCP server gets the text `TRANSLATE_KEY` as its API key. The `${}` around the name tells Claude Code to fill in the variable's value."}]}),`
`,(0,n.jsx)(r.h2,{id:"key-takeaways",children:"Key takeaways"}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:["Add your MCP server with ",(0,n.jsx)(r.code,{children:"--scope user"})," to use it in all your projects, or with ",(0,n.jsx)(r.code,{children:"--scope project"})," to share it with everyone who clones the repository."]}),`
`,(0,n.jsxs)(r.li,{children:["Make sure the command that starts your MCP server works wherever Claude Code runs it, and run ",(0,n.jsx)(r.code,{children:"claude mcp list"})," to check that your MCP server connects."]}),`
`,(0,n.jsxs)(r.li,{children:["Keep API keys out of ",(0,n.jsx)(r.code,{children:".mcp.json"})," by naming environment variables, such as ",(0,n.jsx)(r.code,{children:"${ROOMS_API_KEY}"}),"."]}),`
`,(0,n.jsxs)(r.li,{children:["Review each change to ",(0,n.jsx)(r.code,{children:".mcp.json"})," as carefully as code, because the file holds commands that Claude Code runs on your computer."]}),`
`]})]})}function i(t={}){let{wrapper:i}={...e(),...t.components};return i?(0,n.jsx)(i,{...t,children:(0,n.jsx)(r,{...t})}):r(t)}function a(e,t){throw Error("Expected "+(t?"component":"object")+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}i.uses=["Callout","QuickCheck"];export{i as default};