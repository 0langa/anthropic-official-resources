Lesson 18 of 67 · Building with the Claude APIStructure with XML tags



**This course is retiring soon.**If you’re just starting, we recommend a newer course.Pass its quizzes before it retires to earn the badge.Your badge will stay valid.

See newer courses



# Structure with XML tags

Lesson 184 min

Sign in to save your progressYou can keep reading without an account, but completed lessons won’t be saved.

Not now[Sign in](https://academy.claude.com/login?returnTo=%2Fcourses%2Fbuilding-with-the-claude-api%2Fstructure-with-xml-tags)

Embedded media: https://www.youtube-nocookie.com/embed/dcxY5LYpRyI?enablejsapi=1&origin=https%3A%2F%2Facademy.claude.com&rel=0

[Watch on YouTube(opens in new tab)](https://www.youtube.com/watch?v=dcxY5LYpRyI)

When you're building prompts that include a lot of content, Claude can sometimes struggle to understand which pieces of text belong together or what different sections are supposed to represent. XML tags provide a simple way to add structure and clarity to your prompts, especially when you're interpolating large amounts of data.

## Why Structure Matters[](https://academy.claude.com/courses/building-with-the-claude-api/structure-with-xml-tags)

Consider a prompt where you need to analyze 20 pages of sales records. Without clear boundaries, Claude might have trouble distinguishing between your instructions and the actual data you want analyzed.

![A prompt with no XML tags: it asks for a decision report, interpolates sales_records, then lists five numbered steps.](https://academy.claude.com/assets/media/31cfcf31ba1bc9fe15a2543c9236fc3509f70793a5414192e4bb642b9ddd5704.png)

The example above shows how unclear boundaries can make it difficult for Claude to parse your intent. By wrapping the sales records in XML tags like `<sales_records>` and `</sales_records>`, you create clear delimiters that help Claude understand the structure of your prompt.

![Prompt for a one page decision report on a 30% sales drop, with the records in sales_records tags and five analysis steps.](https://academy.claude.com/assets/media/36d7ff6d8c95678b923927f86e231dcb43dec2d8cffd63e4c7394e2334c25fd5.png)

## Practical Example: Code and Documentation[](https://academy.claude.com/courses/building-with-the-claude-api/structure-with-xml-tags)

Here's a more dramatic example of why XML tags matter. If you ask Claude to debug code using provided documentation, mixing everything together creates confusion:

![The same debugging prompt twice: "Not Great" with code and docs run together, and "Better" with my_code and docs tags.](https://academy.claude.com/assets/media/06552fb30df1c3da1b204e2c362c55d78c2aa236d4c6a149b1e55bc594752e58.png)

The "Not Great" version makes it nearly impossible to tell what's code versus documentation. The "Better" version uses `<my_code>` and `<docs>` tags to create clear boundaries.

## Custom Tag Names[](https://academy.claude.com/courses/building-with-the-claude-api/structure-with-xml-tags)

You don't need to use official XML tags. Create descriptive names that make sense for your content:

- `<sales_records>` is better than `<data>`
- `<athlete_information>` clearly identifies user details
- `<my_code>` and `<docs>` separate different types of content

The more specific and descriptive your tag names, the better Claude can understand the purpose of each section.

## When to Use XML Tags[](https://academy.claude.com/courses/building-with-the-claude-api/structure-with-xml-tags)

XML tags are most useful when:

- Including large amounts of context or data
- Mixing different types of content (code, documentation, data)
- You want to be extra clear about content boundaries
- Working with complex prompts that interpolate multiple variables

Even for shorter content, XML tags can help serve as delimiters that make your prompt structure more obvious to Claude.

## Real-World Application[](https://academy.claude.com/courses/building-with-the-claude-api/structure-with-xml-tags)

In practice, you might structure a prompt like this:

```
<athlete_information>
- Height: 6'2"
- Weight: 180 lbs
- Goal: Build muscle
- Dietary restrictions: Vegetarian
</athlete_information>

Generate a meal plan based on the athlete information above.
```



This makes it crystal clear that the height, weight, goal, and restrictions are all related athlete data that should be considered together when generating the meal plan.

While you might not see dramatic improvements with simple prompts, XML tags become increasingly valuable as your prompts grow more complex and include larger amounts of varied content.

Was this helpful?
