# Log sales calls to your CRM

Claude in Chrome can read your calendar, match attendees to Salesforce contacts, and draft activity logs for each call. You add notes and approve before anything gets created.

10 minSalesClaude in Chrome

Get Claude in ChromeCopy prompt

![](https://academy.claude.com/assets/v1/thumbnail.light-en74js1a.png)![](https://academy.claude.com/assets/v1/thumbnail.dark-ora2nm1q.png)

![Log sales calls to your CRM result](https://academy.claude.com/assets/media/e70eea5c3a65bb9bf4750a17e84891d7489459b36f00429e36a64ffe615bc511.png)

## 1. Describe the task[](https://academy.claude.com/use-cases/log-sales-calls-to-your-crm)

Claude reads your Google Calendar, finds each meeting's attendees in Salesforce, and drafts activity logs. You provide notes on what was discussed and review everything before Claude creates the records.

This works for logging a single day or catching up on a backlog. Claude handles the cross-referencing and formatting; you add the context that makes the logs useful.

Log my calls from today in Salesforce.

**Steps:**

1. Go to my Google Calendar and find today's external meetings (skip internal)
2. For each meeting, look up the attendees in Salesforce
3. Create an activity log for each call—I'll provide a quick summary of what was discussed
4. Format each log with next steps included

**Do not submit.** Show me everything for review before saving to Salesforce.

Copy prompt

## 2. Give Claude context[](https://academy.claude.com/use-cases/log-sales-calls-to-your-crm)

Claude uses browser use to work across your calendar and CRM through your existing browser sessions. If you're logged into Google Calendar and Salesforce, Claude can read your meetings, look up contacts, and create activity records. No API configuration or IT tickets required.

### Required context[](https://academy.claude.com/use-cases/log-sales-calls-to-your-crm)

Log into Google Calendar and Salesforce in Chrome before starting. Claude navigates between them using your existing sessions.

## 3. What Claude creates[](https://academy.claude.com/use-cases/log-sales-calls-to-your-crm)

Claude shows what it found on your calendar, matches attendees to Salesforce contacts, and drafts activity logs for your review.

**External Meetings Today**

5 found — Here's the status:

**9:00 AM — Intro call - Acme Corp**  
- Salesforce match: Sarah Chen (VP Ops)  
- Status: Ready to log

**10:30 AM — Demo - TechStart**  
- Salesforce match: Marcus Johnson  
- Status: Ready to log

**1:00 PM — Follow-up - Blue Sky**  
- Salesforce match: Rachel Torres  
- Status: Ready to log

**2:30 PM — Pricing - Orion Systems**  
- Salesforce match: James Park  
- Status: Ready to log

**4:00 PM — Discovery - NewCo**  
- Salesforce match: No match found  
- Status: Needs input

**Ready to Log (4 calls)**

Give me a quick summary for each and I'll format the activity log.

**1. Acme Corp — Sarah Chen**

You: "Good discovery call. Evaluating us vs Competitor X. Pain point is reporting—current tool takes 2 hours for what should take 5 minutes. Decision by end of Q1. Next step is technical demo with ops team."

Draft Activity Log:  
- Subject: Discovery Call - Acme Corp  
- Type: Call  
- Related To: Acme Corp - New Business

**Description:**

Discovery call with Sarah Chen (VP Operations).

**Discussion:**  
- Evaluating our solution against Competitor X  
- Primary pain point: reporting inefficiency (2 hours for reports that should take 5 minutes)  
- Decision timeline: End of Q1

**Next Steps:**  
- Schedule technical demo with operations team  
- Send competitive comparison materials

**Needs Your Input**

**5. NewCo Discovery**

No contact found matching the attendee email ([alex@newco.io(opens in new tab)](mailto:alex@newco.io)).

**Options:**  
- Create a new contact record  
- Log the activity against the Account only  
- Skip this one

Once you confirm and give me the remaining summaries, I'll show the complete batch for final review.

## 4. Follow up prompts[](https://academy.claude.com/use-cases/log-sales-calls-to-your-crm)

Continue the conversation with Claude to refine, expand, or explore further.

### Update opportunity stages[](https://academy.claude.com/use-cases/log-sales-calls-to-your-crm)

While logging activities, update the opportunity records based on what you learned.

For Acme Corp, move the opportunity to "Demo Scheduled" and update the close date to end of Q1. Add Competitor X to the competitors field.

Copy prompt

### Catch up on the week[](https://academy.claude.com/use-cases/log-sales-calls-to-your-crm)

Process multiple days of calls at once before a pipeline review.

I've fallen behind on logging. Can you do this for all my external meetings from the past week? I'll review everything before our Monday pipeline meeting.

Copy prompt

### Create missing contacts[](https://academy.claude.com/use-cases/log-sales-calls-to-your-crm)

Add new contacts when attendees don't exist in Salesforce yet. Claude can create them and link the activity in one step.

Go ahead and create a contact for Alex at NewCo. His title is Director of Partnerships—you can pull the rest from his email signature in the calendar invite. Then log the activity against that new record.

Copy prompt

## 5. Tricks, tips, and troubleshooting[](https://academy.claude.com/use-cases/log-sales-calls-to-your-crm)

### Drag Calendar and Salesforce into the same tab group[](https://academy.claude.com/use-cases/log-sales-calls-to-your-crm)

For cross-app workflows, drag both Google Calendar and Salesforce into Claude's tab group. You'll see a tab group highlighting the tabs Claude can access. Now Claude can read calendar attendees and look up Salesforce contacts simultaneously—no tab switching. Whether Claude asks for permission before visiting new sites depends on your [permission mode(opens in new tab)](https://support.claude.com/en/articles/12902446-claude-in-chrome-permissions-guide). You can grant site-level permissions for websites you trust, allowing Claude to work without repeated approvals on those specific domains.

### Permissions before taking actions[](https://academy.claude.com/use-cases/log-sales-calls-to-your-crm)

Whether Claude asks for approval before clicking "send," "publish," "post," "submit," or similar action buttons depends on your request and your [permission mode(opens in new tab)](https://support.claude.com/en/articles/12902446-claude-in-chrome-permissions-guide). These actions include sending emails, posting to social media, submitting forms, or messaging others on your behalf. To review them first, say so in your prompt and consider switching to **Manually approve** (**Ask before acting** in the classic side panel).

### Save your workflow as a skill[](https://academy.claude.com/use-cases/log-sales-calls-to-your-crm)

Once you have an activity log format that works, ask Claude to save the prompt as a [skill(opens in new tab)](https://support.claude.com/en/articles/12512180-use-skills-in-claude). Trigger the workflow by typing "/" and selecting it. If you still have the classic side panel, click the shortcut icon below a successful prompt to save it as a shortcut instead.

To run it on a schedule, open Claude Desktop and set up a [scheduled task(opens in new tab)](https://support.claude.com/en/articles/13854387-schedule-recurring-tasks-in-claude-cowork) with the same prompt, plus a line asking Claude to use Claude in Chrome. Set the task to require your computer. It works only while your computer is awake, with Claude Desktop and Chrome open.

## 6. Ready to try for yourself?[](https://academy.claude.com/use-cases/log-sales-calls-to-your-crm)

Claude in Chrome is available to all paid plan users. Install the extension, log into Google Calendar and Salesforce, and ask Claude to log today's calls. It works with your existing browser sessions—no integrations to configure.

[Try in Claude(opens in new tab)](https://claude.com/download)

Was this helpful?

## Up next

- [Claude 101

  ·Course·13 lessons·1 quiz·2.5 hr

  ·Course](https://academy.claude.com/courses/claude-101)[Start Claude 101](https://academy.claude.com/courses/claude-101)
