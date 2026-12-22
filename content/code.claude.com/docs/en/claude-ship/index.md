# Claude Ship
Source: https://code.claude.com/docs/en/claude-ship

Meet the Claude Ship agents for GitHub pull requests: Code Review, PR Steward, and Claude Approvals

Claude Ship is a set of agents that help get your team's GitHub pull requests ready to merge:

* [Code Review](/docs/en/code-review): looks for issues such as logic errors, security vulnerabilities, and broken edge cases
* [PR Steward](/docs/en/pr-steward): works on review feedback and failing checks
* [Claude Approvals](/docs/en/approvals): checks pull requests against an approval policy that you write

Together, they can take a pull request through review, fixes, and an approval decision, so your team doesn't have to manage each step manually. Your settings and GitHub branch rules determine what merges. Claude Ship is available on [Team and Enterprise plans](#who-can-use-claude-ship).

To turn on the agents, go to [Set up Claude Ship](#set-up-claude-ship).

> [!NOTE]
>
> To get a review and fixes locally, on one of your own pull requests, run [`/ship`](/docs/en/ship-command) in Claude Code.

## Claude Ship agents

This diagram shows each agent's part in a pull request, and the parts that stay with you and GitHub:

![Diagram of a pull request with all three Claude Ship agents on: Code Review finds problems, PR Steward pushes fixes, and a fix can start another review. Claude Approvals applies your policy, and the merge follows your branch rules.](https://mintcdn.com/claude-code/sMH7RDpTvyWlAkrg/images/claude-ship-overview.svg?fit=max\&auto=format\&n=sMH7RDpTvyWlAkrg\&q=85\&s=6c972cdcb9dfc1c7a9a54e421bcf35a5)

> [!NOTE]
>
> Claude Ship uses AI and may miss bugs, security vulnerabilities, or other issues.

### Code Review finds problems

[Code Review](/docs/en/code-review) reads a change alongside the surrounding code. It posts findings as inline comments on the affected lines, ranked by severity.

### PR Steward pushes fixes

[PR Steward](/docs/en/pr-steward) works on failing checks, merge conflicts, and review comments from human reviewers and from review bots such as Code Review. It pushes commits with its fixes.

Steward is designed not to approve or merge pull requests. Use branch protection to require the approvals you want before anything merges. See [Limits on approvals and merges](/docs/en/pr-steward-security#limits-on-approvals-and-merges).

### Claude Approvals applies your policy

[Claude Approvals](/docs/en/approvals) is a check that reports who still has to approve. You write its policy file, which can set how many people have to approve changes to a path, and where Claude can post an approving review. The check blocks a merge only where you [make it a required check in GitHub](/docs/en/approvals-setup#enforce-your-policy-and-require-claude-approvals), and normally not in observe mode.

> [!WARNING]
>
> If you use GitHub auto-merge or a merge queue with a policy that doesn't require a person's approval, a change can merge without anyone acting. See [Merges without human review](/docs/en/approvals-github-rules#merges-without-human-review).

## Set up Claude Ship

Go to [**Organization settings > Claude Ship**](https://claude.ai/admin-settings/claude-ship) for Claude Ship's settings. You need an [Owner role](/docs/en/server-managed-settings#access-control) or the [Claude Ship Admin permission](#delegate-claude-ship-administration).

Turn on one agent at a time in one repository, in this order:

1. [Set up Code Review](/docs/en/code-review-setup)
2. [Set up PR Steward](/docs/en/pr-steward-setup). At first, set the repository to [**Manual (@claude steward)**](/docs/en/pr-steward-setup#choose-when-pr-steward-starts-in-each-repository). PR Steward has no spend limit of its own until you set one.
3. [Set up Claude Approvals](/docs/en/approvals-setup). A policy file in the repository starts it, so see [who can turn it on](/docs/en/approvals#who-can-turn-approvals-on-or-off). Start in observe mode, where the **Claude Approvals** check reports what your policy would decide. Observe mode is billed. See [what Approvals costs](/docs/en/approvals-setup#what-approvals-costs).

### If you already use Code Review

Code Review's settings moved to [**Organization settings > Claude Ship**](https://claude.ai/admin-settings/claude-ship).

Once `.claude/approvals.yml`, a Claude Approvals policy file, is on the default branch, automatic reviews normally stop on a pull request unless a matching rule names the `claude/code_review` [classifier](/docs/en/approvals-classifiers). That applies to enforced policies and in observe mode. To keep automatic reviews, [add the classifier to a rule](/docs/en/approvals-policy#advisory).

## Delegate Claude Ship administration

On the Enterprise plan, an Owner can let other members manage Claude Ship by giving them the **Claude Ship Admin** permission.

Claude Ship admins can set up and manage Code Review, PR Steward, and Claude Approvals for all repositories and view their analytics. They can't add [usage credits](#plans-and-billing) or change organization spend limits with this permission.

To make a member a Claude Ship admin, follow these steps:

**1. Create a role**

In [**Organization settings > Roles**](https://claude.ai/admin-settings/roles), add a role. Under **Admin permissions**, set **Claude Ship Admin** to **Can manage**.

Under **Capabilities**, leave on only the features that the member uses in their own work, then save.

**2. Assign the role**

In [**Groups**](https://claude.ai/admin-settings/groups), add a group with that role and the member.

**3. Change the member's role to Custom**

In [**Members**](https://claude.ai/admin-settings/members), or your identity provider if it manages roles, set the member's role to **Custom**. They lose their built-in role, such as User or Admin.

## Plans and billing

Claude Ship is for organizations on Team and Enterprise plans.

### Who can use Claude Ship

Code Review is generally available. PR Steward and Claude Approvals are in public beta. The agents aren't available to organizations with [Zero Data Retention](/docs/en/zero-data-retention) enabled, the [HIPAA configuration](/docs/en/hipaa-setup) applied, or customer-managed encryption keys. Approvals has [more limits](/docs/en/approvals#availability).

### How each Claude Ship agent is billed

Each agent is billed on token usage through your organization's [usage credits](https://support.claude.com/en/articles/12429409-extra-usage-for-paid-claude-plans), separately from your plan's included usage. Approvals bills for [classifier](/docs/en/approvals-classifiers) runs and the Code Reviews that a policy asks for.

> [!NOTE]
>
> Eligible Enterprise organizations can claim promotional Claude Ship credits. For who qualifies, the amount, and the dates, see the [credit terms](https://support.claude.com/en/articles/17603594-free-code-review-promotional-credits-for-claude-enterprise).

If you turn off usage credits in [**Organization settings > Usage**](https://claude.ai/admin-settings/usage), an agent that's on keeps running and billing your organization. To stop its charges, follow [Turn off Claude Ship](#turn-off-claude-ship).

See each agent's costs:

* [Code Review](/docs/en/code-review-costs)
* [PR Steward](/docs/en/pr-steward-setup#set-pr-steward’s-spend-limits)
* [Claude Approvals](/docs/en/approvals-setup#what-approvals-costs)

## Turn off Claude Ship

Turn off Approvals before Code Review, because a policy can start billed reviews where Code Review is off:

1. [Turn off Approvals](/docs/en/approvals-setup#turn-off-approvals)
2. [Turn off PR Steward](/docs/en/pr-steward-setup#turn-off-pr-steward)
3. [Turn off Code Review](/docs/en/code-review-setup#turn-off-code-review-or-remove-a-repository)

After you turn off the agents, the `/ship` and `/steward` commands stay on. See [how to turn them off](/docs/en/ship-command#turn-off-%2Fship-and-%2Fsteward-for-your-organization).

## Related resources

* [GitHub Actions](/docs/en/github-actions) and [GitLab CI/CD](/docs/en/gitlab-ci-cd): run Claude Code in your own CI
* [Review code locally](/docs/en/code-review-local): get a review in your terminal before you push
