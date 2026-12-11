Lesson 9 of 14 · Deploying Claude Enterprise with confidence: The five decisions that shape your rolloutSpend caps

# Spend caps

Lesson 99 min

In this lessonBy the end, you’ll be able to

- Describe the three spend cap levels and predict which one applies to a given member
- Explain what a member experiences at a cap and who can approve their request for more
- Decide where caps sit for your organization and who owns the escalation

Sign in to save your progressYou can keep reading without an account, but completed lessons won’t be saved.

Not now[Sign in](https://academy.claude.com/login?returnTo=%2Fcourses%2Fdeploying-claude-enterprise-with-confidence%2Fspend-caps)

This is the fourth of the five decisions, Spend. You’ve set the rules for what members build. This lesson covers spend caps: the three levels they sit at, what happens when a member hits one, and who owns the escalation.

## What caps are and where they sit[](https://academy.claude.com/courses/deploying-claude-enterprise-with-confidence/spend-caps)

Spend caps come in three levels, from widest to narrowest:

1. **The organization ceiling:** the total your organization can draw in a given month; no group cap or per-member override lets anyone draw beyond it.
2. **Group caps: per-member limits that every member of a group inherits, sized to that group’s typical usage.**
3. **Per-member overrides**: a specific member’s own limit, set individually, above or below their group’s number.

Under the group caps sits a seat default limit, set under Spending defaults — the number a member gets before setting any group cap or override. When a member belongs to two groups that both carry a cap, one organization-wide setting (Member limit from groups, under Spending defaults) decides which applies, and you choose whether the higher or the lower group cap wins. The seat default can count too, even for a member of one group. With “Higher group limit”, a member gets the seat default if it’s above the group cap that wins. With “Lower group limit”, a member can get the seat default if it’s below the group cap that wins. Choose this setting deliberately, because unlike the permissions union rule from Lesson 5, where the broader grant always wins, here the decision is yours.

## How caps work in practice[](https://academy.claude.com/courses/deploying-claude-enterprise-with-confidence/spend-caps)

When a member hits their cap, their usage is paused. A pause is not an outage, and no work is queued to run later. The member can’t use Claude beyond the cap until their limit resets with the new month, or until an approved request lifts it. The member also sees an in-app prompt to request more. The request lands on the Usage page in Organization settings, where Owners, Primary Owners, and anyone whose custom role has Billing set to “Can manage” can approve or deny it.

One thing to watch for at scale: the people who can approve requests often aren’t the people who own the budget, so in-product requests can sometimes wait days for a decision. If your budget owner is on a custom role, a role with Billing set to “Can manage” lets them decide directly; give that permission only to a role held by the people who should approve spend. Large organizations commonly route cap increase requests through their own ticketing instead — the Spend Limits API can list, approve, and deny requests as well as set limits.

Rather than setting caps one member at a time, use the group cap as your scale mechanism: size it to the group’s typical usage and let membership do the assignment. A group cap is not a pooled budget the group shares, and it is not necessarily proportional to headcount — it answers “how much does one member of this group typically need?” Overrides are for specific exceptions, such as the analyst who runs a heavy monthly data analysis job with Claude Code. This gives the analyst what they need without raising the cap for the entire group that contains them.

Where per-member overrides multiply, the Spend Limits API, part of the Claude Enterprise Admin API (in public beta), sets them programmatically, so a platform team doesn’t have to set each one by hand. Group caps stay in your organization settings. If the list of overrides keeps growing, treat that as a signal that those members need a group of their own, not a longer exception list.

## Pluto’s caps[](https://academy.claude.com/courses/deploying-claude-enterprise-with-confidence/spend-caps)

Pluto set an organization ceiling from the budget owner’s number and group caps sized to each unit’s typical member. After the first month’s usage review, the handful of Platform engineers whose Claude Code work ran well above the group’s typical usage got per-member overrides rather than a higher Platform cap. Raising the group cap would have lifted the ceiling for every engineer, including the ones already well within it, so the overrides target just the outliers who need the extra room. Payments & Trust reviews every request that touches its group.

The interactive widget below shows how a group cap and a per-member override combine for one member, and which cap your Member limit from groups setting applies when she belongs to two groups.

Exercise: the learner selects among four cases to see how a member's spending limit bar moves against fixed group-cap ticks, with or without an override, or across two groups. It teaches that group caps are per-member limits inherited through membership, not shared budgets.

The bar is one member’s spending limit; the two ticks are the group caps. **Pick a case** and watch the bar move against them.

No override — group cap appliesDevin · EngineeringOverride below the capSam · contractor, EngineeringOverride above the capPriya · PlatformIn two groups — your Member limit from groups setting decidesMaya · Engineering + Platform

Engineering cap$400

Platform cap$600

$400

No override, so his limit is the Engineering cap: $400.

member’s spending limitadded by an overrideremoved by an override

Illustrative numbers, not a forecast. A group cap is a per-member limit each member inherits, never a shared budget.

## 1 · Your decision[](https://academy.claude.com/courses/deploying-claude-enterprise-with-confidence/spend-caps)

Where do caps sit for your organization (the ceiling, the group caps, any day-one overrides), and who owns the escalation when a member hits one?

## 2 · The choices you can make[](https://academy.claude.com/courses/deploying-claude-enterprise-with-confidence/spend-caps)

This decision is a judgment call, not a toggle. You have to make the call on both how you set your caps and who owns the escalation once they’re set. Weigh the considerations under each together.

You can lean on the [Claude Enterprise consumption guide(opens in new tab)](https://support.claude.com/en/articles/14782391-claude-enterprise-consumption-guide)’s tier structure rather than inventing your own. It recommends defining consumption tiers by role type before rollout (light, standard, and power) so caps are assigned and adjusted consistently. Agentic work can consume more per session than a quick chat: Claude Code, Cowork, and a chat in the [unified Claude experience(opens in new tab)](https://support.claude.com/en/articles/17444462-set-up-and-manage-the-new-unified-claude-experience-for-your-enterprise-organization) that moves into a Cowork cloud session.

Put a number on each tier from your own usage history or your account team’s sizing guidance if you have one, record the date you set it, and treat it as the opening number you adjust against your own usage rather than a target. Two things bound the number you land on: the organization ceiling your budget owner holds, and the surfaces each group actually gets from Lesson 6.

Setting a cap comes down to three considerations, plus one constraint if you prepay, each weighed against how much usage history you have and the shape of the group’s work:

1. **Sized to typical usage:** the typical fit. Group caps sized to each group’s typical member, with membership doing the assignment.
2. **Tight, raised on evidence:** when usage is genuinely unknown (no history, new surfaces), start tight and treat each request as the usage evidence you need to rightsize the budget. Raising on evidence means re-basing a group’s cap to observed usage once the first month backs it up, rather than approving small increments repeatedly.
3. **Planned room for spiky work:** a group with month-end analyses or seasonal load gets a higher cap or overrides you set for the spike and remove afterward, instead of repeated emergency approvals.
4. **If you prepay usage credits:** the ceiling is your remaining prepaid credit. At zero, usage pauses organization-wide until credits are added, so the budget owner is on every ceiling change.

Decide the escalation split when you set the caps, not after the first request lands. Name who approves routine requests, from the approvers listed above, and agree on the approval range with the budget owner up front; anything that would move a group cap or the ceiling is the budget owner’s call, with your usage story attached. Members knowing the loop exists matters more than the exact split.

## 3 · If you change this later[](https://academy.claude.com/courses/deploying-claude-enterprise-with-confidence/spend-caps)

Caps can be changed freely; each change applies from that point.

## Set up resources[](https://academy.claude.com/courses/deploying-claude-enterprise-with-confidence/spend-caps)

When you’ve made the call, you’ll set the ceiling, group caps, and any overrides in your organization settings.

- **[Manage groups and group spend limits on Enterprise plans(opens in new tab)](https://support.claude.com/en/articles/13799932-manage-groups-and-group-spend-limits-on-enterprise-plans)**: setting a cap on a group, and where that cap sits.
- **[Manage usage credits for Team and seat-based Enterprise plans(opens in new tab)](https://support.claude.com/en/articles/12005970-manage-usage-credits-for-team-and-seat-based-enterprise-plans)**: the organization-wide credit pool your caps draw against if you prepay credits.
- **[How usage and length limits work(opens in new tab)](https://support.claude.com/en/articles/11647753-how-do-usage-and-length-limits-work)**: the model- and plan-level limits that sit under any cap you set.
- **[Ask your account advisor(opens in new tab)](https://claude.ai/admin-settings/account-advisor?subject=topic.spend_limits&source=academy)**: help with setting your limits from the AI assistant in your organization settings, if your organization has it.

## Lesson activity[](https://academy.claude.com/courses/deploying-claude-enterprise-with-confidence/spend-caps)

In many organizations the budget owner commits these numbers; if that’s your case, the companion section doubles as the brief you hand the budget owner. In your companion, draft:

- The cap table: the ceiling, the per-group numbers, and the tier you picked for each group, with why that tier.
- The members, if any, you already expect will need overrides.
- The escalation split: what you approve same-day, what goes to the budget owner.
- Which cap wins when a member is in two capped groups.
- Your organization’s usage history (if available), shared alongside the table so the reasoning behind each cap arrives with the ask.

**What to bring your budget owner**: the cap table, the overrides you expect, the escalation split, and the usage history behind them.

→ Record this in the work-along companion, section Lesson 9.

## Downloads

- 

  ### Work-along companion (Word)

  The editable Word version of the rollout plan you fill in lesson by lesson.

  [Download](https://academy.claude.com/assets/v1/work-along-companion-bk4suxux.docx)
- 

  ### Work-along companion (PDF)

  The same rollout plan as a fillable PDF.

  [Download](https://academy.claude.com/assets/v1/work-along-companion-c5lkvz0n.pdf)

## What’s next[](https://academy.claude.com/courses/deploying-claude-enterprise-with-confidence/spend-caps)

The next lesson covers how you’re billed and the settings that move spend without touching a single cap, so that when a request lands, raising the number is your last option instead of your first.

Was this helpful?
