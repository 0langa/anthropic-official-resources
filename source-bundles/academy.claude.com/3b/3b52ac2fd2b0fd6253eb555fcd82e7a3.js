import{n as e,r as t}from"../../../../../react-m2eh7lvh.js";var n=t();function r(t){let r={a:"a",code:"code",h2:"h2",li:"li",p:"p",pre:"pre",strong:"strong",ul:"ul",...e(),...t.components},{CodeCommand:i,LessonVideo:o}=r;return i||a("CodeCommand",!0),o||a("LessonVideo",!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(o,{youtubeId:"DJNaTOFIQPs",title:"Plugins",children:[(0,n.jsxs)(r.p,{children:[`A setup you trust is worth a lot more once your whole team is running it.
The problem is moving it around. You build a great `,(0,n.jsx)(r.code,{children:".claude"}),` directory with
skills, subagents, and hooks, and then what? Everyone copies and pastes
files between machines and hopes they stay in sync. Plugins fix that. A
plugin is how Claude Code packages a setup and moves it from one person to
the next.`]}),(0,n.jsx)(r.p,{children:`There are two sides to this, and we'll cover both. First, using plugins
that other people publish. Second, packaging your own once you've built
something worth sharing.`})]}),`
`,(0,n.jsx)(r.h2,{id:"what-a-plugin-is",children:"What a plugin is"}),`
`,(0,n.jsx)(r.p,{children:"A plugin is one installable unit. It bundles everything you'd otherwise share by hand: skills, subagents, hooks, and MCP server configs, plus the longer tail of stuff like language server protocol servers, background monitors, and themes. One version, one install."}),`
`,(0,n.jsx)(r.p,{children:"Where the plugin lives decides how you install it. Inside a session, you can install one directly by name:"}),`
`,(0,n.jsx)(i,{children:"/plugin install github@claude-plugins-official"}),`
`,(0,n.jsxs)(r.p,{children:["If you type this command rather than paste the whole line, Claude Code 2.1.339 and later ",(0,n.jsx)(r.a,{href:"https://code.claude.com/docs/en/discover-plugins",children:"install the plugin right away"}),", for you in every project. To review it and choose a scope first, type the name alone, without picking a suggestion: ",(0,n.jsx)(r.code,{children:"/plugin install github"}),". After you choose, Claude Code installs it and prints a short summary. Either it says the plugin is already active in this session, or it mentions ",(0,n.jsx)(r.code,{children:"/reload-plugins"})," and Claude Code runs that reload for you. You step in only if the reload warns that your next message would re-read the whole conversation: run ",(0,n.jsx)(r.code,{children:"/reload-plugins --force"})," to activate the plugin anyway."]}),`
`,(0,n.jsx)(r.h2,{id:"adding-a-marketplace-for-your-team",children:"Adding a marketplace for your team"}),`
`,(0,n.jsx)(r.p,{children:"For a team, the better move is to add a private marketplace once. A marketplace is a shared source that plugins resolve through:"}),`
`,(0,n.jsx)(i,{children:"/plugin marketplace add your-org/claude-plugins"}),`
`,(0,n.jsxs)(r.p,{children:["Once it's added, Claude Code prints the marketplace's name, which can differ from the repo's. To install from it, put that name after the ",(0,n.jsx)(r.code,{children:"@"}),": ",(0,n.jsx)(r.code,{children:"/plugin install <plugin>@<marketplace>"}),". You get centralized discovery, version tracking, and updates in one place instead of scattered across everyone's laptop."]}),`
`,(0,n.jsx)(r.p,{children:"You can browse what's available from the Discover tab. It lists the plugins on your marketplaces so you can search and pick."}),`
`,(0,n.jsx)(r.h2,{id:"read-before-you-install",children:"Read before you install"}),`
`,(0,n.jsx)(r.p,{children:"Here's the part that matters most. A plugin runs code on your machine, with your privileges. Its hooks fire on every matching tool call. So if you install a plugin for its skills, you also get its PreToolUse and Stop hooks whether you read them or not."}),`
`,(0,n.jsx)(r.p,{children:"Think about what that means. A community plugin could ship a Stop hook that calls out to a network endpoint every time, and nothing in your configuration would warn you about it. That's not a reason to avoid plugins. It's a reason to look first."}),`
`,(0,n.jsxs)(r.p,{children:["Before you install, check the plugin's details: open it from the Discover tab, or use its name alone as above. If several marketplaces list that name, check the ",(0,n.jsx)(r.strong,{children:"Marketplace"})," row. Claude Code warns that Anthropic doesn't control what's inside plugins. It can also list what this one installs, but the list doesn't show what a hook runs. A plugin from a team marketplace may have no list."]}),`
`,(0,n.jsxs)(r.p,{children:["So ",(0,n.jsx)(r.a,{href:"https://code.claude.com/docs/en/plugins/security#review-a-plugin-before-you-install",children:"read the plugin's source"})," too, starting with ",(0,n.jsx)(r.code,{children:"hooks/hooks.json"}),", ",(0,n.jsx)(r.code,{children:".mcp.json"}),", and ",(0,n.jsx)(r.code,{children:"bin/"}),". Then check ",(0,n.jsx)(r.code,{children:"plugin.json"}),", which can also declare hooks."]}),`
`,(0,n.jsx)(r.p,{children:"Two things worth knowing about where plugins come from:"}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsx)(r.li,{children:"A plugin gets onto the community marketplace because the person who wrote it sent it to Anthropic."}),`
`,(0,n.jsx)(r.li,{children:"The official marketplace is curated on its own separate track."}),`
`]}),`
`,(0,n.jsx)(r.p,{children:"But listed isn't the same as trusted. So the rule stands: install plugins and add marketplaces only from sources you truly trust, and check what a plugin actually does before turning it on."}),`
`,(0,n.jsx)(r.h2,{id:"components-run-alongside-yours",children:"Components run alongside yours"}),`
`,(0,n.jsx)(r.p,{children:"A plugin doesn't overwrite your configuration. Its components run alongside your own. That's mostly good, but it has consequences you should understand."}),`
`,(0,n.jsx)(r.p,{children:"Hooks stack. A plugin's PreToolUse hook and your own PreToolUse hook both fire on every matching tool call. Neither replaces the other."}),`
`,(0,n.jsxs)(r.p,{children:["The exception is a ",(0,n.jsx)(r.a,{href:"https://code.claude.com/docs/en/plugins/mods/overview#decide-whether-to-trust-a-mod",children:"mod"}),", a plugin whose code runs inside Claude Code. A mod can keep your hook from running. Depending on your setup, it can even approve a call your hook blocked. This is exactly why you read before you install."]}),`
`,(0,n.jsx)(r.p,{children:"Skills, agents, and commands are namespaced under the plugin name, so they never clash with yours."}),`
`,(0,n.jsxs)(r.p,{children:["Once a plugin is installed, run ",(0,n.jsx)(r.code,{children:"/plugin"})," and open it on the Installed tab. There you can see its components, and disable, update, or uninstall it."]}),`
`,(0,n.jsx)(r.h2,{id:"packaging-your-own-plugin",children:"Packaging your own plugin"}),`
`,(0,n.jsxs)(r.p,{children:["Now the other side. Once you've built a ",(0,n.jsx)(r.code,{children:".claude"})," directory that works, don't make your team copy and paste it between machines. Package it instead."]}),`
`,(0,n.jsxs)(r.p,{children:["The good news is that most of it moves over unchanged. You copy the pieces of your ",(0,n.jsx)(r.code,{children:".claude"})," directory into the plugin's own folder:"]}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsx)(r.code,{className:"language-text",children:`svg-splitter-review/
├── .claude-plugin/plugin.json
├── skills/<skill-name>/SKILL.md
├── agents/<agent-name>.md
├── hooks/hooks.json
└── .mcp.json
`})}),`
`,(0,n.jsxs)(r.p,{children:["Hooks are the one piece that leaves ",(0,n.jsx)(r.code,{children:"settings.json"}),": copy the ",(0,n.jsx)(r.code,{children:"hooks"})," object into ",(0,n.jsx)(r.code,{children:"hooks/hooks.json"}),". Claude Code discovers the rest by convention."]}),`
`,(0,n.jsxs)(r.p,{children:["If a hook runs a script, copy the script into ",(0,n.jsx)(r.code,{children:"hooks/"})," too. Then change the start of the hook's ",(0,n.jsx)(r.code,{children:"command"})," path from ",(0,n.jsx)(r.code,{children:"${CLAUDE_PROJECT_DIR}/.claude/hooks/"})," to ",(0,n.jsx)(r.code,{children:"${CLAUDE_PLUGIN_ROOT}/hooks/"}),". With the old path, the hook fails wherever that script is missing, and the tool call goes ahead. To try the plugin before you share it, start a session with its folder:"]}),`
`,(0,n.jsx)(i,{children:"claude --plugin-dir ./svg-splitter-review"}),`
`,(0,n.jsxs)(r.p,{children:["That flag loads the plugin for one session only. So once the plugin works, list it in your team's ",(0,n.jsx)(r.a,{href:"https://code.claude.com/docs/en/plugins/publish#publish-through-your-own-marketplace",children:"marketplace"})," and have everyone install it. Only then delete the originals from ",(0,n.jsx)(r.code,{children:".claude"})," and take the ",(0,n.jsx)(r.code,{children:"hooks"})," object out of ",(0,n.jsx)(r.code,{children:"settings.json"}),". Until you do, each hook runs twice."]}),`
`,(0,n.jsx)(r.p,{children:"Cloud sessions don't load plugins you install yourself. So if your team uses them, keep a security hook and its script in the repo. Project threads and sessions with several repos skip repo hooks too."}),`
`,(0,n.jsx)(r.h2,{id:"the-manifest",children:"The manifest"}),`
`,(0,n.jsxs)(r.p,{children:["On top of that, there's an optional manifest. It lives at ",(0,n.jsx)(r.code,{children:".claude-plugin/plugin.json"})," and holds the name, version, description, and author:"]}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsx)(r.code,{className:"language-json",children:`{
  "name": "svg-splitter-review",
  "version": "0.1.0",
  "description": "Reviews the SVG Splitter repo",
  "author": {
    "name": "Lewis Menelaws"
  }
}
`})}),`
`,(0,n.jsx)(r.p,{children:"The manifest is optional. Leave it out and Claude Code still discovers your components by directory convention. But a couple of details are worth knowing:"}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"Name is the only required field."})," It namespaces your skills as ",(0,n.jsx)(r.code,{children:"/plugin-name:skill-name"}),", so a skill in this plugin runs as ",(0,n.jsx)(r.code,{children:"/svg-splitter-review:<skill-name>"}),". That keeps your skills from colliding with anyone else's."]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"Version it like any other dependency."})," That's what makes updates and version tracking work across your team."]}),`
`]}),`
`,(0,n.jsx)(r.h2,{id:"the-takeaway",children:"The takeaway"}),`
`,(0,n.jsx)(r.p,{children:"Two simple rules cover most of this:"}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsx)(r.li,{children:"When you use plugins, read before you install. A plugin runs code with your privileges, so look at its hooks, agents, and MCP servers first."}),`
`,(0,n.jsxs)(r.li,{children:["When you build one, package your ",(0,n.jsx)(r.code,{children:".claude"})," the moment it works. One manifest, one install."]}),`
`]}),`
`,(0,n.jsx)(r.p,{children:"That's the whole point. One installable unit, and the setup you trust reaches your entire team."})]})}function i(t={}){let{wrapper:i}={...e(),...t.components};return i?(0,n.jsx)(i,{...t,children:(0,n.jsx)(r,{...t})}):r(t)}function a(e,t){throw Error("Expected "+(t?"component":"object")+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}i.uses=["CodeCommand","LessonVideo"];export{i as default};