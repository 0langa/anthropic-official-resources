Lesson 11 of 65 · Claude with Amazon BedrockA typical eval workflow



**This course is retiring soon.**If you’re just starting, we recommend a newer course.Pass its quizzes before it retires to earn the badge.Your badge will stay valid.

See newer courses



# A typical eval workflow

Lesson 118 min

Sign in to save your progressYou can keep reading without an account, but completed lessons won’t be saved.

Not now[Sign in](https://academy.claude.com/login?returnTo=%2Fcourses%2Fclaude-with-amazon-bedrock%2Fa-typical-eval-workflow)

Embedded media: https://www.youtube-nocookie.com/embed/0yXJsrEoKV4?enablejsapi=1&origin=https%3A%2F%2Facademy.claude.com&rel=0

[Watch on YouTube(opens in new tab)](https://www.youtube.com/watch?v=0yXJsrEoKV4)

A typical prompt evaluation workflow follows a systematic approach to objectively measure and improve your prompts. While there are many different ways to assemble these workflows and various open source and paid tools available, understanding the core process helps you start small and scale up as needed.

![The five steps of the prompt eval workflow, from drafting a prompt to changing the prompt and repeating, described below.](https://academy.claude.com/assets/media/c7dc99eee2300e25b5e601d4873fb6fc50dd72ef7781e054a2da3139d7087179.png)

## Step 1: Draft Your Initial Prompt[](https://academy.claude.com/courses/claude-with-amazon-bedrock/a-typical-eval-workflow)

Start by writing out a basic prompt that you want to improve. For this example, we'll use a simple prompt structure:

python

```
prompt = f"""
Please answer the user's question:

{question}
"""
```

![The initial prompt draft shown above, with a note that we will not know if it is effective until we evaluate it objectively.](https://academy.claude.com/assets/media/1d125564307d10c1fce46b50e731bd38b8ef51381dd330927f826d17d698f007.png)

This gives us a baseline to work from. We won't know if it's effective until we evaluate it with some objective methodology.

## Step 2: Create an Evaluation Dataset[](https://academy.claude.com/courses/claude-with-amazon-bedrock/a-typical-eval-workflow)

Your evaluation dataset contains sample inputs that you'll feed into your prompt. Since our prompt only has one input (the user's question), we need a collection of different questions to test with.

![The eval workflow at the Create an Eval Dataset step: a "Question" column holding the three questions listed below.](https://academy.claude.com/assets/media/204aa70281126d75cbe56bb5b8925018ba22f69d862b09c5d33b05e508dc5620.png)

The dataset contains questions that we will merge with our prompt. You can assemble these datasets by hand or generate them using Claude. In real-world evaluations, you might have tens, hundreds, or even thousands of different records, but we'll start with just three questions for this example:

- What's 2+2?
- How do I make oatmeal?
- How far away is the Moon?

## Step 3: Feed Through Claude[](https://academy.claude.com/courses/claude-with-amazon-bedrock/a-typical-eval-workflow)

Take each question from your dataset and merge it with your prompt template to create complete prompts. Then send each one to Claude and collect the responses.

![A prompt with a question placeholder, three test questions such as "What's 2+2?", and Claude's replies such as "2 + 2 = 4".](https://academy.claude.com/assets/media/cbbc8e6ec17e34a40c891f578de10dbe3642a10e0de6a0a863df5db43759bed3.png)

For example, the first question becomes a complete prompt that Claude can respond to. You'll repeat this process for all records in your dataset, getting back responses like "2 + 2 = 4", detailed oatmeal instructions, and information about the Moon's distance.

## Step 4: Feed Through a Grader[](https://academy.claude.com/courses/claude-with-amazon-bedrock/a-typical-eval-workflow)

Now comes the crucial step: objectively scoring Claude's responses. Take each question-answer pair and feed them into a grader that will evaluate the quality of Claude's response.

![Grader stage of the eval pipeline highlighted: the three question and answer pairs go into a grader, scored 10, 4 and 9.](https://academy.claude.com/assets/media/d78f04e3f2294bee5d220762184603602cb18750c969c3e0c547d017f78a8068.png)

The grader assigns scores (typically 1-10) based on response quality:

- 10 = Perfect answer, no room for improvement
- 4 = Definitely room for improvement
- 1 = Poor or incorrect response

In our example, the responses might score 10, 4, and 9 respectively. Average these scores together to get an overall performance metric: 7.66.

![All four eval stages, with the grader scoring answers such as "Add hot water to dry oatmeal." and averaging the scores.](https://academy.claude.com/assets/media/0e9f812d824c4b31dfaa72e4983983fa9c519b253da93fc2501323e178157ee1.png)

## Step 5: Change Prompt and Repeat[](https://academy.claude.com/courses/claude-with-amazon-bedrock/a-typical-eval-workflow)

With your baseline score established, you can now iterate on your prompt. Try adding more specific instructions to guide Claude's responses:

![The five-step eval workflow with the last step, "Change Prompt and Repeat", highlighted and the revised prompt shown below.](https://academy.claude.com/assets/media/8ea9ee875981cf215a529a826e10a560adeede1df88e88a22c4670ffce24845e.png)

python

```
prompt = f"""
Please answer the user's question:

{question}

Answer the question with ample detail
"""
```

Run this improved prompt through the entire evaluation pipeline again. Compare the scores to see which version performs better.

## Prompt Scoring and Iteration[](https://academy.claude.com/courses/claude-with-amazon-bedrock/a-typical-eval-workflow)

The power of this workflow lies in getting objective measurements for each prompt version. You can compare scores across different iterations and use the version with the best performance, or continue iterating to find even better approaches.

![Prompt v1 scored 7.66, and prompt v2, which adds "Answer the question with ample detail", scored 8.7.](https://academy.claude.com/assets/media/b0a62f4f11b13c7465479f01619c313baac6f88f43b133557f8a3dfd90faccad.png)

In our example:

- Prompt v1 scored 7.66
- Prompt v2 scored 8.7

The higher score for v2 suggests that adding "Answer the question with ample detail" improved the prompt's performance across our test cases.

This systematic approach gives you an objective way to measure prompt improvements rather than relying on subjective judgment. You can start with a simple implementation and gradually add more sophisticated evaluation criteria as your needs grow.

Was this helpful?
