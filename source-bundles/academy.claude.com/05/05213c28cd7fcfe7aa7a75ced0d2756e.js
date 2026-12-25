import{n as e,r as t}from"../../../../../react-m2eh7lvh.js";var n=t(),r=`# Installing Claude Code

Correction: The video's list of plans leaves out Ultra and Team. The words in brackets, at 0:42, correct what the video says.

Claude Code is simple to install whether you want to use it in your terminal, the web, or your IDE.

If you're on macOS, Linux, or WSL, use this curl command to install it in one go. If you prefer to use Homebrew, you can also use brew install to install it, but note that this doesn't have auto-update capabilities. For Windows, there's also a couple ways. In PowerShell, use the Invoke-RestMethod command. If you're on CMD, you can also use this curl command. We also have a winget command as well if you'd prefer, but just like Homebrew, it won't auto-update.

Now go to your project directory and run Claude. You will go through some initial instructions like choosing your color theme and signing in with your Claude account, which could be the Pro, Max, [Ultra, Team,] or Enterprise. Or you can use an API key. If your organization has a Claude Enterprise account, be sure to select that option. Whatever directory you decide to run Claude in, it will have access to that directory and all of its subfolders.

In Visual Studio Code, open up your extensions panel and search for Claude Code. You will see the extension by Anthropic. Make sure it has the blue check and hit Install. After installation, you might need to restart VS Code. After that, you can open up the Command Palette with Control or Command and Shift and P and search "Claude Code: Open in New Tab". You can also click on the Claude logo if you see it when a file is open. You can also opt out of the UI and just use the terminal experience directly in your settings file.

For JetBrains IDEs, you can install the Claude Code plugin from the JetBrains Marketplace. Once you install, restart your IDE. And when you reopen, you'll see the Claude logo. This will open up a pane where you can see the terminal experience. And this will work alongside you.

On Claude Desktop, you can also run Claude Code. After you installed Claude Desktop and signed in, you will see a toggle at the top that says Code. The look and feel is similar to Claude Chat side of things, but allows you to work in a specific folder, change permissions, and even work in a cloud environment.

On the web, you can access Claude Code by going to claude.ai/code. This works very similar to the desktop app. However, you're restricted to GitHub repositories only.

If you want to constantly keep up to date with everything, the terminal is the best bet. Features ship there the fastest. For the most part, you'll have extremely similar experiences with the IDE integrations if you'd like Claude Code to feel more intertwined with your favorite code editor. Desktop is great for letting Claude run in the background while you run other tasks. Claude Code on the web is a great option if you want to remotely work on a project through a GitHub repository or have multiple sessions work in parallel. However you want to use Claude Code, it's up to you.
`;function i(t){let i={a:"a",code:"code",h2:"h2",img:"img",p:"p",strong:"strong",...e(),...t.components},{CodeCommand:a,LessonVideo:s}=i;return a||o("CodeCommand",!0),s||o("LessonVideo",!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(s,{youtubeId:"0kILa02vKuI",title:"Installing Claude Code",transcript:r,children:(0,n.jsx)(i.p,{children:`Claude Code is simple to install whether you want to use it in your
terminal, on the web, or in your IDE.`})}),`
`,(0,n.jsx)(i.p,{children:"You need a Pro, Max, Ultra, Team, or Enterprise plan, a Claude Console account, or access through a supported cloud provider such as Amazon Bedrock. The free plan doesn't include Claude Code."}),`
`,(0,n.jsx)(i.h2,{id:"terminal",children:"Terminal"}),`
`,(0,n.jsxs)(i.p,{children:["On ",(0,n.jsx)(i.strong,{children:"macOS, Linux, or WSL"}),", run this in your terminal:"]}),`
`,(0,n.jsx)(a,{children:"curl -fsSL https://claude.ai/install.sh | bash"}),`
`,(0,n.jsxs)(i.p,{children:["If you prefer Homebrew, run ",(0,n.jsx)(i.code,{children:"brew install --cask claude-code"}),", but note that this method doesn't auto-update by default."]}),`
`,(0,n.jsxs)(i.p,{children:["On ",(0,n.jsx)(i.strong,{children:"Windows"}),", run this in PowerShell, where your prompt starts with ",(0,n.jsx)(i.code,{children:"PS"}),":"]}),`
`,(0,n.jsx)(a,{children:"irm https://claude.ai/install.ps1 | iex"}),`
`,(0,n.jsx)(i.p,{children:"In CMD, run this instead:"}),`
`,(0,n.jsx)(a,{children:"curl -fsSL https://claude.ai/install.cmd -o install.cmd && install.cmd && del install.cmd"}),`
`,(0,n.jsxs)(i.p,{children:["You can also run ",(0,n.jsx)(i.code,{children:"winget install Anthropic.ClaudeCode"}),", though like Homebrew, it won't auto-update by default."]}),`
`,(0,n.jsx)(i.p,{children:(0,n.jsx)(i.img,{src:"./1d77aec52405.jpg",alt:"Terminal showing Claude Code successfully installed via curl"})}),`
`,(0,n.jsxs)(i.p,{children:["After installation, you should be able to run the ",(0,n.jsx)(i.code,{children:"claude"})," command. If not, open a new terminal window, and if that doesn't help, look up the error in ",(0,n.jsx)(i.a,{href:"https://code.claude.com/docs/en/troubleshoot-install",children:"Troubleshoot installation and login"}),". Navigate to your project directory and run:"]}),`
`,(0,n.jsx)(a,{children:"claude"}),`
`,(0,n.jsx)(i.p,{children:"You'll go through some initial setup steps like choosing your color theme and signing in with your Claude account (Pro, Max, Ultra, Team, or Enterprise) or using an API key. If your organization has a Claude Enterprise account, be sure to select that option."}),`
`,(0,n.jsx)(i.p,{children:(0,n.jsx)(i.img,{src:"./600079678676.jpg",alt:"Claude Code login method selection: subscription, API, or third-party platform"})}),`
`,(0,n.jsxs)(i.p,{children:["Whatever directory you run ",(0,n.jsx)(i.code,{children:"claude"})," in, it will have access to that directory and all of its subfolders. Depending on your ",(0,n.jsx)(i.a,{href:"https://code.claude.com/docs/en/permission-modes",children:"permission mode"}),", Claude can also work with files outside that directory without asking."]}),`
`,(0,n.jsx)(i.h2,{id:"visual-studio-code",children:"Visual Studio Code"}),`
`,(0,n.jsx)(i.p,{children:'Open your Extensions panel and search for "Claude Code." Look for the extension by Anthropic with the blue verification check. Hit install.'}),`
`,(0,n.jsxs)(i.p,{children:["After installation, you may need to restart VS Code. Once it's running, open the command palette with ",(0,n.jsx)(i.code,{children:"Ctrl/Cmd + Shift + P"}),` and search for "Claude Code Open in New Tab." You can also click the Claude logo if it's visible in your sidebar.`]}),`
`,(0,n.jsx)(i.p,{children:(0,n.jsx)(i.img,{src:"./1a09d51136d3.jpg",alt:"Claude Code extension page in VS Code marketplace"})}),`
`,(0,n.jsx)(i.p,{children:"The VS Code extension provides a very similar experience to the terminal. You can also opt out of the UI and use the terminal experience directly in your settings."}),`
`,(0,n.jsx)(i.h2,{id:"jetbrains",children:"JetBrains"}),`
`,(0,n.jsxs)(i.p,{children:["The plugin runs the ",(0,n.jsx)(i.code,{children:"claude"})," command, so install Claude Code in your terminal first. Then install the ",(0,n.jsx)(i.a,{href:"https://plugins.jetbrains.com/plugin/27310-claude-code-beta-",children:"Claude Code plugin"})," from the JetBrains Marketplace and restart your IDE. When you reopen it, you'll see the Claude logo. Clicking it opens a pane with the terminal experience that works alongside your editor."]}),`
`,(0,n.jsx)(i.p,{children:(0,n.jsx)(i.img,{src:"./a7656728ab6c.jpg",alt:"Claude Code plugin in the JetBrains Marketplace"})}),`
`,(0,n.jsx)(i.h2,{id:"desktop",children:"Desktop"}),`
`,(0,n.jsxs)(i.p,{children:["If your organization manages your computer, the Claude desktop app may already be installed. If it isn't, ask your IT team how to get it. On your own computer, ",(0,n.jsx)(i.a,{href:"https://claude.ai/claude-code/desktop-download?utm_source=claude_code&utm_medium=academy",children:"download the desktop app"})," for macOS, Windows, or Linux (beta). The desktop app includes Claude Code, so you don't need the terminal install above to use it. The Code tab needs a paid plan: Pro, Max, Ultra, Team, or Enterprise."]}),`
`,(0,n.jsx)(i.p,{children:'After installing and signing into Claude Desktop, open the "Code" tab at the top of the sidebar. The look and feel is similar to the chat side of things, but it lets you work in a specific folder, change permissions, and even work in a cloud environment.'}),`
`,(0,n.jsx)(i.p,{children:(0,n.jsx)(i.img,{src:"./dbd3386c65f2.jpg",alt:"Claude Desktop Code view showing recent project folders"})}),`
`,(0,n.jsx)(i.h2,{id:"web",children:"Web"}),`
`,(0,n.jsxs)(i.p,{children:["On the web, access Claude Code by going to ",(0,n.jsx)(i.code,{children:"claude.ai/code"}),`, or by clicking the "Code" label in the sidebar of the chat app. This works similarly to the desktop app, but you're restricted to GitHub repositories.`]}),`
`,(0,n.jsx)(i.p,{children:(0,n.jsx)(i.img,{src:"./3c3609161934.jpg",alt:"Claude Code on the web at claude.ai/code with repository selection"})}),`
`,(0,n.jsx)(i.h2,{id:"which-one-should-i-use",children:"Which One Should I Use?"}),`
`,(0,n.jsxs)(i.p,{children:["If you want to stay on the cutting edge, the ",(0,n.jsx)(i.strong,{children:"terminal"})," is your best bet — features ship there first. The IDE integrations offer a nearly identical experience if you prefer Claude Code to feel more intertwined with your code editor."]}),`
`,(0,n.jsxs)(i.p,{children:[(0,n.jsx)(i.strong,{children:"Desktop"})," is great for letting Claude run in the background while you handle other tasks."]}),`
`,(0,n.jsxs)(i.p,{children:[(0,n.jsx)(i.strong,{children:"Claude Code on the web"})," is a solid option if you want to remotely work on projects through a GitHub repository."]}),`
`,(0,n.jsx)(i.p,{children:"However you want to use Claude Code is up to you."})]})}function a(t={}){let{wrapper:r}={...e(),...t.components};return r?(0,n.jsx)(r,{...t,children:(0,n.jsx)(i,{...t})}):i(t)}function o(e,t){throw Error("Expected "+(t?"component":"object")+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}a.uses=["CodeCommand","LessonVideo"];export{a as default};