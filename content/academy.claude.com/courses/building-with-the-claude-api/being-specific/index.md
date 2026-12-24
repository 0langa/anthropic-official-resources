Lesson 17 of 67 · Building with the Claude APIBeing specific



**This course is retiring soon.**If you’re just starting, we recommend a newer course.Pass its quizzes before it retires to earn the badge.Your badge will stay valid.

See newer courses



# Being specific

Lesson 175 min

Sign in to save your progressYou can keep reading without an account, but completed lessons won’t be saved.

Not now[Sign in](https://academy.claude.com/login?returnTo=%2Fcourses%2Fbuilding-with-the-claude-api%2Fbeing-specific)

Embedded media: https://www.youtube-nocookie.com/embed/W-gjRwfBVgg?enablejsapi=1&origin=https%3A%2F%2Facademy.claude.com&rel=0

[Watch on YouTube(opens in new tab)](https://www.youtube.com/watch?v=W-gjRwfBVgg)

When working with Claude, one of the most effective ways to improve your results is to be specific about what you want. Instead of leaving everything up to the model's interpretation, you can provide clear guidelines or steps that direct Claude toward the kind of output you're looking for.

Think about it this way: if you ask Claude to "write a short story about a character who discovers a hidden talent," Claude could go in countless directions. The story might be 200 words or 2,000 words. It might have one character or five. It could focus on any type of talent discovery scenario.

![The same short story prompt labeled "Not Great" beside a "Better!" version that adds three numbered guidelines.](https://academy.claude.com/assets/media/369e6e634eb42154aaf3f7556b6a44d2a40762bf7e657cf5798953211f0236c3.png)

By adding specific guidelines, you give Claude a clearer target to aim for. This dramatically improves both the consistency and quality of the output.

## Two Types of Guidelines[](https://academy.claude.com/courses/building-with-the-claude-api/being-specific)

There are two main approaches to being specific in your prompts, and you'll often see them used together in professional applications.

![The same short story prompt twice, once with a list of qualities the output should have and once with four steps to follow.](https://academy.claude.com/assets/media/559eb8d6c6972037d53b153f4d4982147cd2500c28b50a44607ba101d31a0afa.png)

### Output Quality Guidelines[](https://academy.claude.com/courses/building-with-the-claude-api/being-specific)

The first type focuses on listing qualities that your output should have. These guidelines help you control:

- Length of the response
- Structure and format
- Specific attributes or elements to include
- Tone or style requirements

For example, you might specify that a story should be under 1,000 words, include a clear action that reveals the character's talent, and feature at least one supporting character.

### Process Steps[](https://academy.claude.com/courses/building-with-the-claude-api/being-specific)

The second type provides specific steps for Claude to follow. This approach is particularly useful when you want Claude to think through a problem systematically or consider multiple perspectives before arriving at a final answer.

Instead of jumping straight to writing, you might ask Claude to:

1. Brainstorm three talents that would create dramatic tension
2. Pick the most interesting talent
3. Outline a pivotal scene that reveals the talent
4. Brainstorm supporting character types that could increase the impact

## Real-World Impact[](https://academy.claude.com/courses/building-with-the-claude-api/being-specific)

The difference that specificity makes is dramatic. In testing a meal planning prompt, adding guidelines improved the evaluation score from 3.92 to 7.86 - more than doubling the quality of the output simply by telling Claude exactly what elements to include.

```
Guidelines:
1. Include accurate daily calorie amount
2. Show protein, fat, and carb amounts  
3. Specify when to eat each meal
4. Use only foods that fit restrictions
5. List all portion sizes in grams
6. Keep budget-friendly if mentioned
```



## When to Use Each Approach[](https://academy.claude.com/courses/building-with-the-claude-api/being-specific)

Here's a practical guide for when to use each type of specificity:

### Always Use Output Guidelines[](https://academy.claude.com/courses/building-with-the-claude-api/being-specific)

You should include quality guidelines in almost every prompt you write. They're your safety net for getting consistent, useful results.

### Use Process Steps For Complex Problems[](https://academy.claude.com/courses/building-with-the-claude-api/being-specific)

Add step-by-step instructions when you're dealing with:

- Troubleshooting complex problems
- Decision-making scenarios
- Critical thinking tasks
- Any situation where you want Claude to consider multiple angles

![An example prompt asking for a one page decision report on a sales team's 30% drop, with five numbered steps to follow.](https://academy.claude.com/assets/media/b2d486f7abc21edf5eff45f496e925048b9576561ce269c6a8befdf89fd3254c.png)

For instance, if you're asking Claude to analyze why a sales team's performance dropped, you'd want to guide it through examining market metrics, industry changes, individual performance, organizational changes, and customer feedback - rather than letting it focus on just one potential cause.

## Combining Both Approaches[](https://academy.claude.com/courses/building-with-the-claude-api/being-specific)

In professional prompting, you'll often see both techniques used together. You might have guidelines that control the format and content of your output, plus steps that ensure Claude thinks through the problem thoroughly before responding.

This combination gives you both consistency in your results and confidence that Claude has considered all the important factors in reaching its conclusion.

Was this helpful?
