# Claude Enterprise: Seat type migration guide

## Overview

Anthropic is retiring the Standard and Premium seat types for Claude Enterprise and replacing them with a single Claude Enterprise seat with usage billed at API sticker price. Anthropic will manually migrate you to the new seat structure.

**Warning:** There will be a disruption at the time of transition. Your users may not be able to access Claude while Anthropic is migrating you to the new consumption model.

**Key facts for this migration**

- With single-SKU consumption, seat tiers are no longer used to control which tools users can access. Instead, admins manage access through role-based access controls (RBAC). If your organization needs to restrict specific users' access to tools like Claude Code or Cowork, we recommend **[configuring your RBAC policies](https://support.claude.com/en/articles/13930458-set-up-role-based-permissions-on-enterprise-plans)** before migrating.

- Seats will flip from Standard/Premium to Claude Enterprise. No admin action is required to trigger the change.

- Same org, same account — Your company’s Claude Enterprise org (UUID) stays the same. No new org is created.

- If your organization uses SCIM, see the **[SCIM provisioning section](#h_2cea54d1d4)** below for important considerations prior to migrating.

- After the migration is complete, all employees (Primary Owner + Owners + Users) should log out and log back in to refresh the experience and ensure legacy settings are not cached.

- Admin action recommended — review spend limits before migration, and SCIM group mappings and seat counts after the flip (see sections below).

**Docs: [Billing for Enterprise plans](https://support.claude.com/en/articles/11526368-how-am-i-billed-for-my-enterprise-plan)**, **[Purchasing and managing seats](https://support.claude.com/en/articles/13393991-purchasing-and-managing-seats-on-enterprise-plans)**

---

## What happens on migration date

On the day of migration, Anthropic will convert all Standard and Premium seats in your Claude Enterprise org to Claude Enterprise seats. Here is what will and will not change:

| **What changes**                                                                                                                                                                       | **What stays the same**                                                                                                                                                                                                                       |
| -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| • Seat type labels: Standard/Premium → Claude Enterprise<br>• Billing line items will use new Claude Enterprise seat name<br>• SCIM group mapping labels may need updating (see below) | ✅ Organization ID and UUID<br>✅ All user accounts and sessions<br>✅ SSO and domain verification<br>✅ Conversations, projects, memories<br>✅ Compliance API access and keys<br>✅ Admin roles and permissions<br>✅ Feature / capability toggles |

---

## Important: Review spend limits before migration

Spend limit behavior changes after migration in a few ways that admins should be aware of:

**Org-level limits carry over.** If your org had a spend limit on usage credits (e.g., $10,000), that limit stays in place after migration—but it now applies to all consumption, not just usage credits. Because of this, you may want to increase your limit before migration, especially if it was set to a low cap. When the org-level limit is hit, all users lose access. Think of this as your hard ceiling for spend controls.

**A $0 org-level limit will block all access.** If an admin previously set a $0 limit on usage credits, that $0 will persist—meaning users may be blocked immediately after migration. If users lose access unexpectedly, check your org-level spend limit settings first.

**Per-user limits carry over and apply to all usage.** Any spend limit set for an individual user stays in place after migration. On Standard and Premium seats, that limit only counts usage credits (called "extra usage" in your settings). On usage-based seats, it counts all of the user's usage. A user with a $0 limit will be blocked right after migration, and a user with a very low limit, such as $1, can be blocked soon after. Before migrating, go to **Organization settings → Usage**, review the limits under **Spend limits by user**, and raise any that won't cover a user's full usage. Group spend limits also stay in place and apply to all usage, so review those at the same time. If you've set a spend limit for the usage-based seat type, check that too.

Manage settings in **[Organization settings → Usage](https://claude.ai/admin-settings/usage)**.

---

## Do admins need to reissue seats?

**Short answer: No.**

Seats convert in place. No invites need to be re-sent and seats do not need to be manually removed and re-added.

However, admins should verify the following after the flip:

**1. Seat counts are correct** — Go to **[Organization settings → Billing](https://claude.ai/admin-settings/billing)** and confirm the number of Claude Enterprise seats matches your expectations.

**2. User assignments are correct** — Go to **[Organization settings → Members](https://claude.ai/admin-settings/members)** and spot-check that users are assigned the Claude Enterprise seat.

**3. Budget caps carried over** — Go to **[Organization settings → Usage](https://claude.ai/admin-settings/usage)** and verify org-level and individual spend caps.

**4. SCIM mappings are updated** — If using SCIM with group mappings enabled, confirm group assignments reference the new seat type. (See **[SCIM section](#h_2cea54d1d4)** below.)

**Docs: [Managing Members](https://support.claude.com/en/articles/13133750-managing-members-on-team-and-enterprise-plans)**, **[Purchasing and managing seats](https://support.claude.com/en/articles/13393991-purchasing-and-managing-seats-on-enterprise-plans)**

---

## Assigning seats after the migration

Instructions below on how to purchase and manage seats.

**Docs: [Purchasing and managing seats](https://support.claude.com/en/articles/13393991-purchasing-and-managing-seats-on-enterprise-plans)**, **[Roles and Permissions](https://support.claude.com/en/articles/9267276-roles-and-permissions)**

---

## SCIM provisioning

Before you migrate, confirm that all of your Claude Enterprise users are listed in your IdP. Once SCIM is enabled, the IdP is the source of truth for user accounts. Be mindful that Claude accounts are associated with user emails. If a user's email has changed in the IdP, they could lose Claude access.

Additionally, make sure every group that needs seats under the new consumption model is listed in the **Enable group mapping** table. You can find this at Organization settings → Organization and access → User provisioning → SCIM directory sync.

If you rename a group in your IdP, you must re-sync it in Organization settings → Organization and access → User provisioning → SCIM directory sync → Sync. If the group name in your IdP no longer matches what's configured in Claude.ai, members of that group will lose access to the organization until the group mappings are updated.

Detailed instructions on enabling SCIM **[here](https://support.claude.com/en/articles/13133195-setting-up-jit-or-scim-provisioning#h_0178209cfa)**.

**Docs: [Setting up JIT or SCIM provisioning](https://support.claude.com/en/articles/13133195-setting-up-jit-or-scim-provisioning)**, **[Important Considerations Before Enabling SSO](https://support.claude.com/en/articles/10276682-important-considerations-before-enabling-single-sign-on-sso-and-jit-scim-provisioning)**

---

## Spend limits

Claude Enterprise plans offer a hierarchical spend control system with three levels. Limits cascade — a user can never exceed the org level limits.

| **Level**             | **Scope**                    | **Who sets it**       |
| --------------------- | ---------------------------- | --------------------- |
| **1. Organization**   | Entire Claude Enterprise org | Primary Owner / Owner |
| **2. Group controls** | Groups with RBAC             | Primary Owner / Owner |
| **3. Individual**     | Specific user                | Primary Owner / Owner |

Make sure to implement spend limits at the organization, group, and individual levels. However, be careful with the Organization level, given all accounts will lose access to Claude Enterprise once that limit is hit.

**Docs: [Configuring spend limits](https://support.claude.com/en/articles/11526368-how-am-i-billed-for-my-enterprise-plan)**, **[Manage groups and group spend limits](https://support.claude.com/en/articles/13799932-manage-groups-and-group-spend-limits-on-enterprise-plans)**

---

## End user experience

This migration is designed to be seamless for end users. Here is what they will and will not experience:

| **What users will notice**                                                                                                                                                                                                                                                                                                                 | **What users will NOT experience**                                                                         |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------- |
| Disruption at the time of transition. Users will not be able to access Claude while Anthropic is migrating you to the new model<br>Login/logout required post-migration<br>Their seat type label in their profile may say “Claude Enterprise” instead of “Standard” or “Premium”<br>No other visible changes to their Claude.ai experience | Loss of conversation history<br>Change to their projects or files<br>Change to active Claude Code sessions |

---

## Admin capabilities quick reference

Below is a breakdown of important admin features and capabilities.

| **Category**          | **Capability**                    | **Documentation**                                                                                                                                                  |
| --------------------- | --------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Organization          | Roles & permissions               | **[Roles and Permissions](https://support.claude.com/en/articles/9267276-roles-and-permissions)**                                                                  |
| Data & Privacy        | Data retention controls           | **[Custom Data Retention](https://support.claude.com/en/articles/10440198-custom-data-retention-controls-for-enterprise-plans)**                                   |
| Data & Privacy        | Audit logs                        | **[Access Audit Logs](https://support.claude.com/en/articles/9970975-how-to-access-audit-logs)**                                                                   |
| Data & Privacy        | Usage analytics                   | **[Usage Analytics](https://support.claude.com/en/articles/12883420-usage-analytics-for-team-and-enterprise-plans)**                                               |
| Data & Privacy        | Analytics API                     | **[Analytics API](https://platform.claude.com/docs/en/manage-claude/analytics-api)**                                                                               |
| Data & Privacy        | Analytics API reference guide     | **[Analytics API reference guide](https://platform.claude.com/docs/en/api/admin/analytics)**                                                                       |
| Compliance            | Compliance API                    | **[Compliance API](https://support.claude.com/en/articles/13015708-how-can-i-access-the-compliance-api)**                                                          |
| Identity              | SSO configuration                 | **[Setting Up SSO](https://support.claude.com/en/articles/13132885-setting-up-single-sign-on-sso)**                                                                |
| Identity              | SCIM provisioning                 | **[Setting Up SCIM](https://support.claude.com/en/articles/13133195-setting-up-jit-or-scim-provisioning)**                                                         |
| Roles and permissions | RBAC                              | **[Set up role-based permissions](https://support.claude.com/en/articles/13930458-set-up-role-based-permissions-on-enterprise-plans)**                             |
| Roles and permissions | RBAC                              | **[Manage groups and group spend limits](https://support.claude.com/en/articles/13799932-manage-groups-and-group-spend-limits-on-enterprise-plans)**               |
| Roles and permissions | RBAC                              | **[Manage custom roles](https://support.claude.com/en/articles/13930452-manage-custom-roles-on-enterprise-plans)**                                                 |
| Capabilities          | Web search                        | **[Web Search](https://support.claude.com/en/articles/10684626-enabling-and-using-web-search)**                                                                    |
| Capabilities          | Code execution & file creation    | **[Code Execution](https://support.claude.com/en/articles/12111783-create-and-edit-files-with-claude)**                                                            |
| Capabilities          | Enterprise Search                 | **[Enterprise Search](https://support.claude.com/en/articles/12489464-using-enterprise-search)**                                                                   |
| Capabilities          | Claude in Chrome                  | **[Claude in Chrome](https://support.claude.com/en/articles/13065128-claude-in-chrome-admin-controls)**                                                            |
| Capabilities          | Claude for Excel                  | **[Claude for Excel](https://support.claude.com/en/articles/12650343-claude-in-excel)**                                                                            |
| Capabilities          | Claude for PowerPoint             | **[Claude for PowerPoint](https://support.claude.com/en/articles/13521390-using-claude-in-powerpoint)**                                                            |
| Capabilities          | Cowork                            | **[Cowork for Enterprise plans](https://support.claude.com/en/articles/13455879-cowork-for-team-and-enterprise-plans)**                                            |
| Capabilities          | Cowork plugins                    | **[Usage plugins in Cowork](https://support.claude.com/en/articles/13837440-use-plugins-in-cowork)**                                                               |
| Capabilities          | Connectors                        | **[Connectors overview](https://support.claude.com/en/articles/11176164-use-connectors-to-extend-claude-s-capabilities')**                                         |
| Connectors            | Custom connectors with Remote MCP | **[Get started with custom connectors using remote MCP](https://support.claude.com/en/articles/11175166-getting-started-with-custom-connectors-using-remote-mcp)** |

---

## Frequently asked questions

### Will users lose their conversation history or projects?

No. All data—conversations, projects, memories, and uploaded files—is preserved through the migration.

### Do users need to log out and back in?

Yes. After the migration is complete, all employees should log out and log back in to refresh the experience and ensure legacy settings are not cached.

### Will our Compliance API keys stop working?

No. Compliance API access and all existing API keys continue to function. The Compliance API does not reference seat types.

### Will our SSO or domain verification be affected?

No. SSO configuration and domain verification are org-level settings that are completely unaffected by the seat type rename.

### How does this impact billing?

Billing line items will reflect the new seat type name (Claude Enterprise).