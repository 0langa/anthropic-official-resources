# Add examples to a prompt

Put a few examples in your prompt to show Claude the format and tone you want.

7 minClaude Platform

![](https://academy.claude.com/assets/v1/thumbnail.dark-fekvnpra.png)![](https://academy.claude.com/assets/v1/thumbnail.dark-fekvnpra.png)

Suppose a coworker will answer emails in your name while you're on vacation. You could describe how you write, but it's easier to share a few replies you've sent. Your coworker can read those replies and match your style. Examples in a prompt help Claude in the same way.

A small coffee company has an app that uses Claude to draft replies to customers' reviews. Each reply should sound like Sam, who works for the company and roasts the coffee. Sam checks each reply before it's posted. Sam's own replies are short, like this one to a customer who liked the Kenya coffee but waited nine days for it:

> Nine days is too long. Sorry. Glad the Kenya held up.  
> Sam

At first, the company's prompt only describes Sam's style: "Write two or three short sentences of plain text, signed Sam. Keep it friendly and down to earth." Another customer loved a coffee called Guji, even though the bag split open and spilled beans in the box. Here's Claude's reply to that customer:

> Thanks for giving the Guji a go, and I'm really glad you enjoyed it. Sorry the bag split on the way to you, that's not how it should arrive. I'm taking a hard look at how we seal and pack our bags so it doesn't happen again.
>
> Sam

That reply is friendly, but Sam would say less. The company could keep rewriting the description, but a style is hard to put into words. So the company keeps the description and adds four of Sam's replies to the prompt, each with the review that Sam answered. Now Claude's reply to the same customer sounds like Sam:

> A split bag is on us, and I'm sorry. Glad the Guji still tasted good once you gathered it up.  
> Sam

**To get the format and tone you want, show Claude a few examples of good replies.**



Sam, the coffee company, and its customers are made up

Claude's replies on this page come from Claude Opus 5.5. Yours might look different.

## What examples look like in a prompt[](https://academy.claude.com/tutorials/add-examples-to-a-prompt)

Each example has two parts: a message that Claude might need to answer, and the reply you'd want back. In the coffee company's prompt, each example is a customer's review and Sam's reply.

A good place for examples is between your instructions and the new message that Claude should answer. Here's the part of the coffee company's prompt that comes after the description of Sam's style. The three dots stand for two more examples:

text

```
Each example shows a review and the reply Sam posted. Match Sam's
voice and length.

<examples>
<example>
Product: Kenya AA, ground
Rating: 4 out of 5
Review: Great coffee, but it took nine days to get here.

Nine days is too long. Sorry. Glad the Kenya held up.
Sam
</example>
<example>
Product: House Espresso, ground
Rating: 3 out of 5
Review: Meh.

Fair enough. Tell me how you brew it and I'll point you at a better bag.
Sam
</example>
...
</examples>

Write the reply to this review:

{review}
```

Here's what each part of the prompt does:

- **What to match:** "Match Sam's voice and length" tells Claude which qualities of Sam's replies to copy.
- **Tags:** These labels in angle brackets help Claude tell the examples apart from your instructions. A pair of `<example>` tags goes around each example, and a pair of `<examples>` tags goes around the whole set.
- **Examples:** In each one, the customer's review comes first. Sam's reply comes after a blank line.
- **The new review:** The app replaces `{review}` with the review that Claude should answer.

## Choose your examples[](https://academy.claude.com/tutorials/add-examples-to-a-prompt)

Claude can copy anything your examples have in common. Sam's replies are all short, so Claude's replies come out short too. But if all of Sam's replies ended with a brewing tip, Claude might offer a tip to a customer who didn't ask for one.

So keep the format and tone the same in every example, and vary everything else. Here's how to choose good examples:

- **Use three to five examples.** That's how many [Anthropic's prompting guide(opens in new tab)](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices) recommends. With only one example, Claude might copy that example too closely.
- **Include different kinds of messages.** Choose messages like the ones Claude will answer, such as a complaint, a compliment, and a question. If every example answers a complaint, Claude might apologize to a happy customer.
- **Include an unusual message.** An example can show Claude what to do with a hard case, such as a review that says only "Meh."
- **Take out anything you don't want copied.** Read all the replies together, and look for anything that repeats by accident, such as a brewing tip in every reply.

Pick a set of examples and a new review below to see how Claude's reply changes.

Explorer: Pick a review and a set of examples to see how Claude's reply changes.

Examples in the prompt

NoneOneThree with tipsFour varied

The prompt has instructions but no examples.

<table class="w-full table-fixed border-collapse text-footnote"><thead><tr><th class="text-footnote font-medium text-secondary w-2/5 py-2 pe-3 text-start" scope="col">Review</th><th class="text-footnote font-medium text-secondary py-2 text-start" scope="col">Sam's reply</th></tr></thead><tbody><tr class="border-t align-top"><td class="py-2 pe-3 text-secondary" lang="en">Great coffee, but it took nine days to get here.</td><td class="py-2"><span class="whitespace-pre-line" lang="en">Nine days is too long. Sorry. Glad the Kenya held up.
Sam</span></td></tr></tbody></table>

<table class="w-full table-fixed border-collapse text-footnote"><thead><tr><th class="text-footnote font-medium text-secondary w-2/5 py-2 pe-3 text-start" scope="col">Review</th><th class="text-footnote font-medium text-secondary py-2 text-start" scope="col">Sam's reply</th></tr></thead><tbody><tr class="border-t align-top"><td class="py-2 pe-3 text-secondary" lang="en">Way too bitter for me.</td><td class="py-2"><span class="whitespace-pre-line" lang="en">That's no fun first thing. <mark class="rounded-sm bg-highlight box-decoration-clone text-primary">Try cooler water next time.</mark>
Sam</span></td></tr><tr class="border-t align-top"><td class="py-2 pe-3 text-secondary" lang="en">So smooth. My new favorite.</td><td class="py-2"><span class="whitespace-pre-line" lang="en">Mine too, this month. <mark class="rounded-sm bg-highlight box-decoration-clone text-primary">Try it in a French press.</mark>
Sam</span></td></tr><tr class="border-t align-top"><td class="py-2 pe-3 text-secondary" lang="en">Nice and bright, a little sharp.</td><td class="py-2"><span class="whitespace-pre-line" lang="en">That's Kenya for you. <mark class="rounded-sm bg-highlight box-decoration-clone text-primary">Try a finer grind.</mark>
Sam</span></td></tr></tbody></table>

<table class="w-full table-fixed border-collapse text-footnote"><thead><tr><th class="text-footnote font-medium text-secondary w-2/5 py-2 pe-3 text-start" scope="col">Review</th><th class="text-footnote font-medium text-secondary py-2 text-start" scope="col">Sam's reply</th></tr></thead><tbody><tr class="border-t align-top"><td class="py-2 pe-3 text-secondary" lang="en">Great coffee, but it took nine days to get here.</td><td class="py-2"><span class="whitespace-pre-line" lang="en">Nine days is too long. Sorry. Glad the Kenya held up.
Sam</span></td></tr><tr class="border-t align-top"><td class="py-2 pe-3 text-secondary" lang="en">So smooth. My new favorite.</td><td class="py-2"><span class="whitespace-pre-line" lang="en">Mine too, this month. It came out of the roaster on a good day.
Sam</span></td></tr><tr class="border-t align-top"><td class="py-2 pe-3 text-secondary" lang="en">Nice and bright. What grind for a French press?</td><td class="py-2"><span class="whitespace-pre-line" lang="en">Coarse, like sea salt. Give it four minutes.
Sam</span></td></tr><tr class="border-t align-top"><td class="py-2 pe-3 text-secondary" lang="en">Meh.</td><td class="py-2"><span class="whitespace-pre-line" lang="en">Fair enough. Tell me how you brew it and I'll point you at a better bag.
Sam</span></td></tr></tbody></table>

New review

Five starsSplit bag

Product: Colombia Huila, whole beans
Rating: 5 out of 5
Review: Best coffee I've had at home. Ordering again.

Product: Ethiopia Guji, whole beans
Rating: 3 out of 5
Review: Lovely coffee, but the bag arrived split and half the beans were loose in the box.

Claude's reply as Sam

Thanks so much, this made my day! The Huila is one of my favorites to roast, so I'm really glad it's hitting the spot at home. Looking forward to sending your next bag.
Sam

34 words

Sam's own replies are shorter: 17 words or fewer.

Quick check

A property manager uses Claude to draft replies to tenants' emails. The prompt has four examples of replies that the manager wrote on a phone, so each one ends with "Sent from my phone." Now some of Claude's replies end that way too. What's the best fix?

Tell Claude to leave out "Sent from my phone"  Delete "Sent from my phone" from all four examples  Add a fifth example without "Sent from my phone"

## Where to go next[](https://academy.claude.com/tutorials/add-examples-to-a-prompt)

Now you can add examples to a prompt of your own. Choose a prompt where the format or tone of Claude's reply matters.

1. Write three to five examples. In each one, pair a message that Claude might need to answer with the reply you want.
2. Wrap the examples in tags, and add them to your prompt. Include a line that tells Claude what to match.
3. Send the prompt a few times, each time with a message that isn't in your examples.
4. Check the format and tone of each reply. Also check that Claude didn't make anything up or copy other details from your examples.

Checking a few replies is a good start. To test your prompt on many more messages, use an eval, which is a test that measures Claude's replies against goals you set. The [Introduction to evals(opens in new tab)](https://academy.claude.com/courses/introduction-to-evals) course shows you how.

Was this helpful?
