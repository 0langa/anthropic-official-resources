# Claude Enterprise supports Microsoft Purview sensitivity labels (MIP)

- Category [Product updates](https://claude.com/resources/product-updates)
- Product Claude Enterprise, Claude apps
- Date December 9, 2026
- Reading time 5 min
- ShareCopy link

Embedded media: https://assets.claude.com/da7f06bf760eb83562cdb7591ea3a69c80b617e0.mp4

Claude Enterprise now supports Microsoft Purview sensitivity labels (MIP), so you can apply the classification your company already uses for files and email to how your employees use Claude. You can block labeled content in the Microsoft 365 connector and in Claude for Microsoft 365, check files uploaded to chats and projects in real time with inference hooks, and see labels retroactively on uploaded files in the Compliance API.

The security center is also now generally available for Claude Enterprise, and admins can view their organization's connectors through the Admin API and Compliance API in beta.

### Block labeled files and emails in the Microsoft 365 connector and Claude for Microsoft 365

Owners can now choose which Microsoft Purview sensitivity labels to block. Connect your Microsoft Entra tenant in Organization settings, pick your labels, and Claude won’t act on files and email that have them in the Microsoft 365 connector or Claude for Excel, PowerPoint, Word, and Outlook. One list covers both the Microsoft 365 connector and the add-ins for each Office app.

When Claude tries to open a blocked file or email through the Microsoft 365 connector, Claude gets a notice instead of the content. In the add-ins, people see a message that Claude is unavailable for that document or email. Blocking a label doesn't change anyone's access in Microsoft 365.

Label blocking depends on the labels Microsoft reports and doesn't cover all files or surfaces, so review the [Help Center](https://support.claude.com/en/articles/18549037-block-files-and-email-from-claude-by-sensitivity-label) to learn more about its limitations.

### Check files uploaded to chats and projects with inference hooks

[Inference hooks](https://support.claude.com/en/articles/16059458-inference-hooks-overview) connect Claude to the data security tools your organization already uses. With file checks, now in beta, your tools can allow or deny a file based on its Microsoft Purview sensitivity label or its content when someone attaches it in a chat or project, including chats in the unified Claude experience. Denied files aren't stored or passed to Claude.

You set the rules in your own tools. File checks are off by default for existing inference hook customers, and sending file content is a separate setting, so you can check labels without sending the file itself. File checks don't cover every file or every Claude surface. See our [documentation](https://platform.claude.com/docs/en/manage-claude/inference-hooks-file-checks) for what is and isn't checked.

### See labels on uploaded files in the Compliance API

Your team can also see labels after a user uploads a file. For Word, Excel, PowerPoint, and PDF files, the upload event in the Compliance API's Activity Feed can now include the IDs of sensitivity labels read from the file. Not every label or upload is covered. The IDs appear in a new field on upload events, so your SIEM can read them from the same feed, with no new endpoint. For example, you can set an alert for the ID of your Highly Confidential label.

### Review your security posture in the security center

Beyond sensitivity labels, the security center is now generally available for Claude Enterprise customers. It compares your organization's settings for Claude Enterprise with Anthropic's configuration best practices. You can see each control's status, record attestations for controls Claude can't check, and download a PDF report. With role-based access controls, you can now create a custom role, such as a security auditor, that lets people view the security center without making them an Owner. [Learn more](https://support.claude.com/en/articles/18246629-review-your-organization-s-security-posture-with-the-security-center) about the security center.

### View your organization's connectors in the Admin API and Compliance API

Admins can now use the Admin API and Compliance API to see how each connector in their organization is configured, who created it, and who last updated it. This is available in beta for Claude Enterprise, excluding HIPAA-ready organizations.

### Getting started

Label blocking is generally available for Claude Enterprise, while [file checks](https://platform.claude.com/docs/en/manage-claude/inference-hooks-configuration), label IDs in the [Compliance API](https://platform.claude.com/docs/en/manage-claude/compliance-content-data), and [connector visibility](https://platform.claude.com/docs/en/api/beta/organization/connectors) are in beta, with availability varying by organization.

## Keep exploring

Explore more product news and best practices for teams building with Claude.

[Explore all resources](https://claude.com/resources)

[Article Dec 21, 2026

### Claude Opus 5.6 and Claude Sonnet 5.6

More thorough, more perceptive models for the work teams do most. Claude Opus 5.6 brings new depth to complex coding and 3D design, and Claude Sonnet 5.6 can bring higher quality to everyday reports, reviews, and bug fixes.

Claude apps 2 more: Claude Code and Claude PlatformClaude CodeClaude Platform

(opens in new tab)](https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6)[Article Dec 21, 2026

### Turn ideas into physical objects with Claude 3D Builds

Go from idea to 3D model with Claude 3D Builds, now in beta.

Claude apps](https://claude.com/resources/articles/claude-3d-builds)[Article Dec 17, 2026

### Offer zero data retention with Enterprise Frontier Safeguards to your eligible customers

Claude Platform](https://claude.com/resources/articles/offer-zero-data-retention-with-enterprise-frontier-safeguards)[Article Dec 17, 2026

### Talk instead of type with Claude in more apps and languages

Dictate in almost any app on your computer, have Claude help you write, and translate conversations out loud.

Claude apps](https://claude.com/resources/articles/talk-instead-of-type)[Article Dec 16, 2026

### Let users sign up and connect to your plugin with their Claude account

Developers can now add Claude as a sign in option for their plugin. Available today in beta.

Claude apps](https://claude.com/resources/articles/connect-plugins-with-claude-account)[Article Dec 16, 2026

### Advancing Claude for Microsoft 365

Claude Enterprise](https://claude.com/resources/articles/claude-for-microsoft-365-enterprise)

View more

## Transform how your organization operates with Claude

[See pricing](https://claude.com/pricing)[Contact sales](https://claude.com/contact-sales)

### Get the developer newsletter

Product updates, how-tos, community spotlights, and more. Delivered monthly to your inbox.

Please provide your email address if you'd like to receive our monthly developer newsletter. By submitting, you acknowledge the Anthropic [Privacy Policy(opens in new tab)](https://www.anthropic.com/legal/privacy) and can unsubscribe at any time.
