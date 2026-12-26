Lesson 20 of 66 · Claude on Google CloudProviding examples



**This course is retiring soon.**If you’re just starting, we recommend a newer course.Pass its quizzes before it retires to earn the badge.Your badge will stay valid.

See newer courses



# Providing examples

Lesson 207 min

Sign in to save your progressYou can keep reading without an account, but completed lessons won’t be saved.

Not now[Sign in](https://academy.claude.com/login?returnTo=%2Fcourses%2Fclaude-with-google-cloud-s-vertex-ai%2Fproviding-examples)

Embedded media: https://www.youtube-nocookie.com/embed/a3tIghGk618?enablejsapi=1&origin=https%3A%2F%2Facademy.claude.com&rel=0

[Watch on YouTube(opens in new tab)](https://www.youtube.com/watch?v=a3tIghGk618)

Providing examples in your prompts is one of the most effective prompt engineering techniques you'll use. This approach, known as "one-shot" or "multi-shot" prompting, involves giving Claude sample input/output pairs to guide its responses.

## How Examples Work[](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/providing-examples)

Let's look at a sentiment analysis example. Say you want Claude to categorize whether a tweet is positive or negative:

![The prompt for the tweet quoted below: it wraps the tweet in input_tweet tags and asks for "Positive" or "Negative".](https://academy.claude.com/assets/media/07550ea11708a358f557446c0e1d64478b7bf9bcaf6acb1fa9b1fb1795ad7d3c.png)

The challenge here is sarcasm. A tweet like "Yeah, sure, that was the best movie I've seen since 'Plan 9 from Outer Space'" appears positive on the surface, but it's actually sarcastic and negative (Plan 9 is famously terrible).

## Adding Examples to Your Prompt[](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/providing-examples)

To handle this, you can add examples that show Claude how to respond correctly:

![The sentiment prompt, now with two examples: "Great game tonight!" to "Positive" and a sarcastic tweet to "Negative".](https://academy.claude.com/assets/media/d9149d7ef35a29ea692ee8fb875c5da77a86c357a87aa2cb7f173fd143fa7ef2.png)

The key elements are:

- Clear introduction: "Here is an example input with an ideal response"
- XML tags for structure: `<sample_input>` and `<ideal_output>`
- Concrete examples that demonstrate the desired behavior

## Handling Corner Cases[](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/providing-examples)

Multi-shot prompting shines when dealing with edge cases. For the sarcasm problem, you might add:

```
Be especially careful with tweets that contain sarcasm.
For example:
<sample_input>
Oh yeah, I really needed a flight delay tonight! Excellent!
</sample_input>
<ideal_output>
Negative
</ideal_output>
```



This gives Claude a clear pattern to recognize sarcastic content that might otherwise be misclassified.

## Complex Output Formats[](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/providing-examples)

Examples are especially valuable when you need Claude to produce structured output like JSON objects or detailed reports. Instead of just describing the format, you show exactly what good output looks like.

## Finding Good Examples from Evaluations[](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/providing-examples)

When running prompt evaluations, look for your highest-scoring outputs in the HTML report:

![Prompt Evaluation Report, each row giving a meal plan test case, its criteria, Claude's output and a score, here 10 and 8.](https://academy.claude.com/assets/media/fd159d6bcdc25f88c8a4617225a19ac38d830f70042fd53f7aa8236ec416042b.png)

Find examples that scored 10 (or your highest available score) and use those input/output pairs as examples in your prompt. This helps Claude understand what "perfect" looks like for your specific task.

## Adding Context to Examples[](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/providing-examples)

For even better results, explain why an example is ideal. After showing the sample output, add a brief explanation:

```
</ideal_output>
This meal plan is well-structured, provides detailed information on food choices and quantities, and aligns with the athlete's goals and restrictions.
```



This reinforces the specific qualities that make the output valuable.

## Best Practices[](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/providing-examples)

- **Use XML tags** to clearly structure your examples
- **Start simple** with one-shot prompting, then add more examples as needed
- **Focus on edge cases** that Claude might struggle with
- **Include reasoning** about why examples are good when possible
- **Test iteratively** - add examples based on evaluation results

Examples are particularly powerful because they show rather than tell. Instead of trying to describe every nuance of what you want, you demonstrate it directly. This makes your prompts more reliable and helps Claude understand complex requirements that might be difficult to explain in words alone.

Was this helpful?
