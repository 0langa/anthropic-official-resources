Lesson 11 of 13 · Build an MCP serverChoose a sign-in option for your MCP server

# Choose a sign-in option for your MCP server

Lesson 1110 min

Sign in to save your progressYou can keep reading without an account, but completed lessons won’t be saved.

Not now[Sign in](https://academy.claude.com/login?returnTo=%2Fcourses%2Fbuild-an-mcp-server%2Fchoose-how-people-sign-in)

Before you host your MCP server at a public URL, decide who can use it. Sign-in, formally called authentication, keeps outsiders from calling your tools. Some kinds of sign-in also tell your tools which person is using Claude.

For example, a company has an MCP server that lets staff book meeting rooms by asking Claude. The company's developers are about to host it at a public URL. Staff already sign in to the Claude app, but that doesn't protect the MCP server. Anyone who finds the URL can call the MCP server's tools from a script, without going through Claude.

The developers could block outsiders by creating an API key for the MCP server. But the Claude app stores one API key for the whole company, so the MCP server couldn't tell who made each booking.

Instead, the developers choose OAuth, a standard that lets each person sign in with their own account. The company enters the MCP server's URL in the Claude app's organization settings, under Connectors. A staff member then finds the MCP server in their own list of connectors and clicks **Connect**, which opens the company's usual sign-in page. Once the staff member signs in, Claude can book rooms in that person's name.

**Choose an API key when you only need to block outsiders, or OAuth when you also need to know who each user is.**



**The company and its MCP server are made up for this course.** There's nothing to download or run. The examples on this page show choices you can make for your own MCP server.

## How the three sign-in options work[](https://academy.claude.com/courses/build-an-mcp-server/choose-how-people-sign-in)

Claude supports three options: an API key, OAuth, and no sign-in. With no sign-in, your MCP server runs its tools for anyone who has its URL. Choose no sign-in only if all your tools are safe for anyone on the internet to use.

With an API key or OAuth, Claude sends a secret with every request to your MCP server:

1. **An API key** is a long password for your MCP server. You generate it once, for example with Python's `secrets.token_urlsafe()` function, and store it where your MCP server can read it. Whoever sets up your MCP server in the Claude app or Claude Code enters that API key. On Team and Enterprise plans, an Owner enters one API key in the Claude app for all members to share. So don't rely on an API key to identify a person.
2. **An OAuth access token** is a temporary secret that identifies one person. Claude gets the access token after the person signs in through your identity provider, the service that manages your users' accounts.

Claude sends the secret but doesn't check it. Your MCP server must check it on every request and must refuse any request that fails the check:

- **With an API key**, your code reads the key from a [request header(opens in new tab)](https://claude.com/docs/connectors/building/authentication) and compares that key with the copy you stored.
- **With OAuth**, your code checks that your identity provider issued the access token for your MCP server. The MCP Python SDK's [authorization guide(opens in new tab)](https://py.sdk.modelcontextprotocol.io/run/authorization/) shows where to put that check.

With OAuth, your code also decides what each person is allowed to see or change. Many identity providers let anyone sign up, so a staff-only MCP server that uses OAuth must check that each person belongs to a staff group.



**Keep API keys and access tokens out of URLs, logs, and shared files.** Anyone who finds either secret can call your tools.

## Choose a sign-in option[](https://academy.claude.com/courses/build-an-mcp-server/choose-how-people-sign-in)

To choose a sign-in option, answer two questions about your tools:

1. **Are all your tools safe for anyone on the internet to use?** A tool is safe if it reads only public data, changes nothing, and costs you little to run. If all your tools are safe, you can skip sign-in, just like a public website would.
2. **If not, does any tool need to know who each user is?** Choose OAuth if any tool needs to record who did something, show a person's own data, or be limited to some members of an organization. Otherwise, choose an API key, which takes less setup.

Here are the answers for three MCP servers:

<table class="w-full text-body"><thead><tr><th class="border-b border-strong p-sm text-left font-medium">What does the MCP server do?</th><th class="border-b border-strong p-sm text-left font-medium">Safe for anyone?</th><th class="border-b border-strong p-sm text-left font-medium">Needs to know who each user is?</th><th class="border-b border-strong p-sm text-left font-medium">Which option?</th></tr></thead><tbody><tr><td class="border-b p-sm">Searches public help pages</td><td class="border-b p-sm">Yes</td><td class="border-b p-sm">No</td><td class="border-b p-sm">No sign-in</td></tr><tr><td class="border-b p-sm">Searches the staff handbook</td><td class="border-b p-sm">No</td><td class="border-b p-sm">No</td><td class="border-b p-sm">API key</td></tr><tr><td class="border-b p-sm">Books meeting rooms for staff</td><td class="border-b p-sm">No</td><td class="border-b p-sm">Yes</td><td class="border-b p-sm">OAuth</td></tr></tbody></table>

In the room booking example, the company's developers could use an API key and have Claude send each staff member's name as a tool input. But then anyone on staff could ask Claude to book a room in a coworker's name. With OAuth, the access token tells the MCP server who the staff member is.

If you choose OAuth, plan for two things:

1. **An identity provider that works with Claude.** Check yours against the requirements in Claude's [authentication guide(opens in new tab)](https://claude.com/docs/connectors/building/authentication) before you start building. Ideally, your identity provider supports [Client ID Metadata Documents (CIMD)(opens in new tab)](https://modelcontextprotocol.io/specification/2026-07-28/basic/authorization/client-registration), the recommended way to recognize apps like Claude. Dynamic Client Registration is an older way that still works with Claude but is deprecated in the MCP specification.
2. **A separate secret for any other API that your tools call.** The access token that Claude sends is only for your MCP server, and the [MCP specification(opens in new tab)](https://modelcontextprotocol.io/specification/2026-07-28/basic/authorization/security-considerations) forbids passing it on to another API. So when the room booking tools call the company's booking system, the MCP server uses its own API key for that system.



**Choose your sign-in option before anyone enters your MCP server's URL in the Claude app.** After that, the Claude app doesn't let anyone [change the sign-in option or API key(opens in new tab)](https://claude.com/docs/connectors/custom/add-unlisted). To change either one, whoever entered the URL has to remove your MCP server and add it again. Anyone who had signed in then has to connect again.

Quick check

A company's MCP server lets Claude publish posts to the company blog. Only the marketing team should publish posts. The whole company uses the Claude app on a Team plan. Which option should the company's developers choose?

An API key  OAuth  No sign-in

## Ask for sign-in only when a tool needs it[](https://academy.claude.com/courses/build-an-mcp-server/choose-how-people-sign-in)

Your MCP server can let people use its safe tools without signing in. When someone uses a tool that needs sign-in, Claude asks them to sign in first. Many websites work the same way: anyone can browse them, but you sign in to see your account. This setup works only with OAuth.

For example, an online store's MCP server has two tools: one searches products, and the other lists a customer's orders. Here's what happens when a customer uses them:

1. The customer asks Claude about a product. Claude searches products and answers, with no sign-in.
2. The customer asks about an order. Claude calls the tool that lists orders, which needs sign-in.
3. The request has no access token, so the store's MCP server refuses it with a `401` error.
4. The Claude app shows a **Connect** button in the chat, and the customer signs in to the store.
5. Claude calls the tool again, this time with an access token.

Claude's documentation calls this setup [lazy authentication(opens in new tab)](https://claude.com/docs/connectors/building/lazy-authentication). In the Claude app, its setting is **Sign in when needed**. Lazy authentication takes extra code, so choose it only if some of your users may not have an account yet.

In the room booking example, the company's developers require sign-in for every tool, because even the list of available rooms is for staff only.

Quick check

A public library's MCP server has three tools. The `search_catalog` tool finds books, `list_borrowed_books` shows what a member has checked out, and `reserve_book` sets a book aside for a member. Which tools can safely work without sign-in?

Only `search_catalog`  `search_catalog` and `list_borrowed_books`  `search_catalog` and `reserve_book`

## Key takeaways[](https://academy.claude.com/courses/build-an-mcp-server/choose-how-people-sign-in)

- Skip sign-in only for tools that are safe for anyone to use.
- Choose an API key to block outsiders, or OAuth when you also need to know who each user is.
- Make your MCP server check every API key or access token.
- Never pass a person's access token on to another API.

Was this helpful?
