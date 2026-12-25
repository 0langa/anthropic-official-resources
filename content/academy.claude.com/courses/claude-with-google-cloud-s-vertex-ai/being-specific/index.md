Lesson 18 of 66 · Claude on Google CloudBeing specific



**This course is retiring soon.**If you’re just starting, we recommend a newer course.Pass its quizzes before it retires to earn the badge.Your badge will stay valid.

See newer courses



# Being specific

Lesson 185 min

Sign in to save your progressYou can keep reading without an account, but completed lessons won’t be saved.

Not now[Sign in](https://academy.claude.com/login?returnTo=%2Fcourses%2Fclaude-with-google-cloud-s-vertex-ai%2Fbeing-specific)

Embedded media: https://www.youtube-nocookie.com/embed/W-gjRwfBVgg?enablejsapi=1&origin=https%3A%2F%2Facademy.claude.com&rel=0

[Watch on YouTube(opens in new tab)](https://www.youtube.com/watch?v=W-gjRwfBVgg)

When working with Claude, one of the most effective ways to improve your results is to be specific about what you want. Instead of leaving everything up to the model's interpretation, you can provide clear guidelines or steps that direct Claude toward the kind of output you're looking for.

Think about it this way: if you ask Claude to "write a short story about a character who discovers a hidden talent," Claude could go in countless directions. The story might be 200 words or 2,000 words. It might have one character or five. It might focus on comedy or drama. Without guidance, you're rolling the dice on what you'll get.

![The same short story prompt labeled "Not Great" beside a "Better!" version that adds three numbered guidelines.](https://academy.claude.com/assets/media/369e6e634eb42154aaf3f7556b6a44d2a40762bf7e657cf5798953211f0236c3.png)

## Two Types of Guidelines[](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/being-specific)

There are two main approaches to being specific in your prompts, and you'll often see them used together in professional applications.

### Quality Guidelines[](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/being-specific)

The first type focuses on listing qualities that your output should have. These guidelines control attributes like:

- Length constraints (keep under 1,000 words)
- Structural requirements (include a clear action that reveals the character's talent)
- Content specifications (include at least one supporting character)

### Process Steps[](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/being-specific)

The second type provides specific steps for the model to follow. This approach makes Claude think through different options and considerations before generating the final response. For example:

1. Brainstorm 3 talents that would create dramatic tension
2. Pick the most interesting talent
3. Outline a pivotal scene that reveals the talent
4. Brainstorm 3 supporting character types that could increase the impact of this discovery

![The same short story prompt twice, once with a list of qualities the output should have and once with four steps to follow.](https://academy.claude.com/assets/media/559eb8d6c6972037d53b153f4d4982147cd2500c28b50a44607ba101d31a0afa.png)

## Real-World Results[](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/being-specific)

The impact of being specific can be dramatic. In testing a meal planning prompt, adding guidelines improved the evaluation score from 3.92 to 7.86 - more than doubling the quality of the output. Here's what that looked like in practice:

```
Generate a one-day meal plan for an athlete that meets their dietary restrictions.

- Height: {prompt_inputs["height"]}
- Weight: {prompt_inputs["weight"]}
- Goal: {prompt_inputs["goal"]}
- Dietary restrictions: {prompt_inputs["restrictions"]}

Guidelines:
1. Include accurate daily calorie amount
2. Show protein, fat, and carb amounts
3. Specify when to eat each meal
4. Use only foods that fit restrictions
5. List all portion sizes in grams
6. Keep budget-friendly if mentioned
```



## When to Use Each Approach[](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/being-specific)

Quality guidelines work well for almost any prompt you write. They're your baseline for ensuring consistent, useful output.

Process steps are particularly valuable when you're dealing with:

- Troubleshooting complex problems
- Decision making scenarios
- Critical thinking tasks
- Situations where you want Claude to consider multiple perspectives

For example, if you're asking Claude to analyze why a sales team's performance dropped 30% last quarter, you might want to force it to consider market conditions, individual performance, organizational changes, and customer feedback - areas it might not naturally explore without specific direction.

![An example prompt asking for a one page decision report on a sales team's 30% drop, with five numbered steps to follow.](https://academy.claude.com/assets/media/b2d486f7abc21edf5eff45f496e925048b9576561ce269c6a8befdf89fd3254c.png)

The key is recognizing that Claude, like any tool, works better when you give it clear instructions about both what you want and how to get there. Being specific isn't about micromanaging the AI - it's about setting up the conditions for success.

Was this helpful?
