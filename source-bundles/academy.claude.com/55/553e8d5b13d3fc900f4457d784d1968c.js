import{n as e,r as t}from"../../../../../react-m2eh7lvh.js";var n=t();function r(t){let r={a:"a",code:"code",h2:"h2",li:"li",ol:"ol",p:"p",pre:"pre",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...e(),...t.components},{Callout:i,QuickCheck:o,ResourceWidget:s}=r;return i||a("Callout",!0),o||a("QuickCheck",!0),s||a("ResourceWidget",!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(r.p,{children:"Compaction replaces your AI agent's older messages with a summary from Claude. A summary keeps the gist of the work. But the summary can leave out a detail the agent needs later, such as a rule you set at the start."}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.strong,{children:"The memory tool lets Claude save notes in files."})," The files are outside the conversation, so Claude can still read the rule after a compaction."]}),`
`,(0,n.jsx)(r.h2,{id:"add-the-memory-tool-to-your-agents-requests",children:"Add the memory tool to your agent's requests"}),`
`,(0,n.jsxs)(r.p,{children:["To turn on the memory tool, add this entry to the ",(0,n.jsx)(r.code,{children:"tools"})," list in your agent's requests:"]}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsx)(r.code,{className:"language-python",children:`{"type": "memory_20250818", "name": "memory"}
`})}),`
`,(0,n.jsx)(r.p,{children:"That entry is all your requests need to turn on the memory tool. Unlike a tool you define yourself, the memory tool needs no input schema and no beta header."}),`
`,(0,n.jsxs)(r.p,{children:["But like a tool you define yourself, the memory tool doesn't save anything by itself. Claude asks to use the tool with one of the tool's six commands, such as ",(0,n.jsx)(r.code,{children:"create"})," to save a note or ",(0,n.jsx)(r.code,{children:"view"})," to read one. ",(0,n.jsx)(r.strong,{children:"Your code does the actual saving or reading and sends the result back to Claude."})]}),`
`,(0,n.jsxs)(r.p,{children:["Claude names each note with a path like ",(0,n.jsx)(r.code,{children:"/memories/rules.md"}),". That path is only a label, not a real place. You decide where your code actually puts each note, such as in a folder on your disk or in a database."]}),`
`,(0,n.jsx)(i,{type:"note",children:(0,n.jsx)(r.p,{children:"Your code also decides whose notes Claude can see. If many people use your app, store each person's notes separately, such as under their user ID. When Claude is helping someone, let Claude see only that person's notes. Otherwise, Claude could read one person's notes while helping another."})}),`
`,(0,n.jsx)(r.h2,{id:"write-the-code-that-saves-and-reads-claudes-notes",children:"Write the code that saves and reads Claude's notes"}),`
`,(0,n.jsxs)(r.p,{children:["For example, your AI agent spends hours moving a large codebase to a new version of a library. At the start, you tell the agent to leave the payments folder alone because another team owns that code. When Claude saves that rule, Claude's response ends with a ",(0,n.jsx)(r.code,{children:"tool_use"})," block like this one:"]}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsx)(r.code,{className:"language-json",children:`{
  "type": "tool_use",
  "id": "toolu_01C4D5E6F7G8H9I0J1K2L3M4",
  "name": "memory",
  "input": {
    "command": "create",
    "path": "/memories/rules.md",
    "file_text": "Leave the payments folder alone. Another team owns it.\\n"
  }
}
`})}),`
`,(0,n.jsx)(r.p,{children:"Your code does three things with that command:"}),`
`,(0,n.jsxs)(r.ol,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"Check the path."})," Make sure the path points inside the memory folder. The next section shows how."]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"Write the file."})," Save the ",(0,n.jsx)(r.code,{children:"file_text"})," in the real file that the path matches."]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"Send the result."})," Send Claude a ",(0,n.jsx)(r.code,{children:"tool_result"}),' block with a short message, such as "File created successfully at: /memories/rules.md".']}),`
`]}),`
`,(0,n.jsx)(r.p,{children:"Claude can also send five other commands, and your code needs to carry out each one:"}),`
`,(0,n.jsxs)(r.table,{children:[(0,n.jsx)(r.thead,{children:(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.th,{children:"Command"}),(0,n.jsx)(r.th,{children:"What your code does"})]})}),(0,n.jsxs)(r.tbody,{children:[(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:"view"})}),(0,n.jsx)(r.td,{children:"Returns the list of files in a folder, or the text of one file"})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:"str_replace"})}),(0,n.jsx)(r.td,{children:"Replaces some text in a file"})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:"insert"})}),(0,n.jsx)(r.td,{children:"Inserts text at a given line of a file"})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:"delete"})}),(0,n.jsx)(r.td,{children:"Deletes a file or folder"})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:"rename"})}),(0,n.jsx)(r.td,{children:"Renames or moves a file or folder"})]})]})]}),`
`,(0,n.jsxs)(r.p,{children:["The docs give ",(0,n.jsx)(r.a,{href:"https://platform.claude.com/docs/en/agents-and-tools/tool-use/memory-tool#tool-commands",children:"the exact input and reply for each command"}),"."]}),`
`,(0,n.jsx)(r.h2,{id:"protect-your-other-files-from-claudes-memory-commands",children:"Protect your other files from Claude's memory commands"}),`
`,(0,n.jsxs)(r.p,{children:["Your code uses whatever path Claude sends. Look at this path: ",(0,n.jsx)(r.code,{children:"/memories/../../secrets.env"}),". It starts with ",(0,n.jsx)(r.code,{children:"/memories"}),", but each ",(0,n.jsx)(r.code,{children:".."}),' means "go up one folder." So the path leads out of the memory folder to a file of secrets.']}),`
`,(0,n.jsxs)(r.p,{children:["Code that follows that path lets Claude read, change or delete files that were never notes. Leaving a folder this way is called path traversal. ",(0,n.jsx)(r.strong,{children:"So check every path in every command before your code reads, writes or deletes a file."})," A ",(0,n.jsx)(r.code,{children:"rename"})," command has two paths, so check both."]}),`
`,(0,n.jsx)(r.p,{children:"Your code should refuse a command if any of these is true:"}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:["The path doesn't start with ",(0,n.jsx)(r.code,{children:"/memories"}),"."]}),`
`,(0,n.jsxs)(r.li,{children:["The path contains ",(0,n.jsx)(r.code,{children:".."})," or a backslash, either of which can lead out of the folder."]}),`
`,(0,n.jsx)(r.li,{children:"The file's real location is outside the memory folder. A symbolic link inside the folder can point anywhere, so check where the path really ends up."}),`
`,(0,n.jsx)(r.li,{children:"The command would delete or rename the memory folder itself, along with every note in it."}),`
`]}),`
`,(0,n.jsxs)(r.p,{children:["The docs list ",(0,n.jsx)(r.a,{href:"https://platform.claude.com/docs/en/agents-and-tools/tool-use/memory-tool#path-traversal-protection",children:"more safeguards"}),"."]}),`
`,(0,n.jsxs)(r.p,{children:["When your code refuses a command, send the error back to Claude in a ",(0,n.jsx)(r.code,{children:"tool_result"})," with ",(0,n.jsx)(r.code,{children:"is_error"})," set to ",(0,n.jsx)(r.code,{children:"true"}),". Name only the path Claude sent, so the real location of your files never appears in the conversation."]}),`
`,(0,n.jsx)(r.p,{children:"Below, build a path that Claude might send and see which file the path reaches."}),`
`,(0,n.jsx)(s,{name:"BuildAPath",title:"Memory tool: build a path and see where it lands"}),`
`,(0,n.jsx)(o,{question:"Your AI agent sorts a large photo library and uses the memory tool. Claude sends a create command with the path /memories/../config/settings.json. What should your code do?",options:[{label:"Refuse the command and send back an error",correct:!0,feedback:"Right: the .. leads out of the memory folder. Without the check, your code would overwrite a file that was never a note."},{label:"Save the note, because the path starts with /memories",feedback:"Starting with /memories isn't enough. The .. moves up one folder, so the path leads outside."},{label:"Save the note, because the API checks paths first",feedback:"The API doesn't check paths. Your code carries out every command, so your code has to check."}]}),`
`,(0,n.jsx)(r.h2,{id:"tell-claude-which-details-to-save",children:"Tell Claude which details to save"}),`
`,(0,n.jsxs)(r.p,{children:["Memory can bring back only the details that were saved there. If compaction's summary leaves out a detail that was never saved, that detail is lost. ",(0,n.jsx)(r.strong,{children:"So tell Claude which details to save"}),', for example in your system prompt: "Save each rule and decision for this task in memory."']}),`
`,(0,n.jsxs)(r.p,{children:["Saved details come back because of ",(0,n.jsx)(r.a,{href:"https://platform.claude.com/docs/en/agents-and-tools/tool-use/memory-tool#prompting-guidance",children:"text that the API adds"})," to Claude's system prompt whenever the memory tool is in your ",(0,n.jsx)(r.code,{children:"tools"})," list. The added text starts with this line:"]}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsx)(r.code,{className:"language-text",children:`IMPORTANT: ALWAYS VIEW YOUR MEMORY DIRECTORY BEFORE DOING ANYTHING ELSE.
`})}),`
`,(0,n.jsx)(r.p,{children:"The added text also tells Claude to record progress in memory during the task, because Claude's context window might be reset at any moment."}),`
`,(0,n.jsx)(r.p,{children:"Compaction replaces only the older messages, not the system prompt. So after a compaction, the added text still tells Claude to view the memory folder first. In the codebase example, Claude can then view its note about the payments folder, and your code returns the rule."}),`
`,(0,n.jsx)(o,{question:"Your AI agent plans a conference over many hours and uses compaction and the memory tool. At the start, you tell the agent that the venue needs wheelchair access. After a compaction, the agent suggests a venue that has no wheelchair access. The memory folder has notes about the budget but nothing about access. What should you change?",options:[{label:"Tell Claude which details to save, such as each venue requirement",correct:!0,feedback:"Right: the access rule never reached memory, so the rule was lost when compaction's summary left it out."},{label:"Edit compaction's summary to add the rule",feedback:"The API rejects a summary that you changed. Save the rule in memory instead."},{label:"Wait longer before each compaction",feedback:"A later summary can still leave the rule out, because the rule was never saved in memory."}]}),`
`,(0,n.jsx)(r.h2,{id:"key-takeaways",children:"Key takeaways"}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsx)(r.li,{children:"Details saved in memory survive a compaction, because memory is outside the conversation."}),`
`,(0,n.jsx)(r.li,{children:"The memory tool does no work by itself, so your code saves and reads every note."}),`
`,(0,n.jsx)(r.li,{children:"Check every path in every memory command, because a path can lead out of the memory folder to your other files."}),`
`,(0,n.jsx)(r.li,{children:"Claude knows to look for its notes after a compaction, because the API tells Claude to view the memory folder first."}),`
`,(0,n.jsx)(r.li,{children:"Memory can bring back only what was saved, so tell Claude which details to save."}),`
`]})]})}function i(t={}){let{wrapper:i}={...e(),...t.components};return i?(0,n.jsx)(i,{...t,children:(0,n.jsx)(r,{...t})}):r(t)}function a(e,t){throw Error("Expected "+(t?"component":"object")+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}i.uses=["Callout","QuickCheck","ResourceWidget"];export{i as default};