Lesson 60 of 66 · Claude on Google CloudAgents and workflows



**This course is retiring soon.**If you’re just starting, we recommend a newer course.Pass its quizzes before it retires to earn the badge.Your badge will stay valid.

See newer courses



# Agents and workflows

Lesson 602 min

Sign in to save your progressYou can keep reading without an account, but completed lessons won’t be saved.

Not now[Sign in](https://academy.claude.com/login?returnTo=%2Fcourses%2Fclaude-with-google-cloud-s-vertex-ai%2Fagents-and-workflows)

Embedded media: https://www.youtube-nocookie.com/embed/c3IUVQlEvaU?enablejsapi=1&origin=https%3A%2F%2Facademy.claude.com&rel=0

[Watch on YouTube(opens in new tab)](https://www.youtube.com/watch?v=c3IUVQlEvaU)

When building applications with Claude, you'll often encounter tasks that can't be completed in a single request. This is where workflows and agents come in - they're strategies for handling complex, multi-step processes.

You've actually been using these concepts throughout this course. Remember when we used tools and let Claude figure out how to complete tasks? That was an agent in action.

## Choosing Between Workflows and Agents[](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/agents-and-workflows)

![Side-by-side definitions of workflows and agents and when to use each, described below.](https://academy.claude.com/assets/media/5a8594e2bfd9b1903d53f7b84a26d691bf089f222d7159d535eebd66fb04c710.png)

The decision comes down to how well you understand the task:

- **Use workflows** when you can picture the exact flow or steps that Claude should go through to solve a problem, or when your app's UX constrains users to a set of tasks
- **Use agents** when you're not sure exactly what task or task parameters you'll give to Claude

Workflows are series of calls to Claude meant to solve a specific problem through a predetermined series of steps. Agents give Claude a goal and a set of tools, expecting Claude to figure out how to complete the goal through the provided tools.

## A Real-World Workflow Example[](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/agents-and-workflows)

![Mock "Image to CAD" web page with a drag and drop box and a photo of a metal bracket turned into a 3D model.](https://academy.claude.com/assets/media/dae5c080943b0201efbb30b30f29f97963c6e3a6b260870836e7848f02fd8bec.png)

Let's look at a practical example: building an "Image to CAD" application. Users drag and drop an image of a metal part, and the app creates a STEP file (an industry standard for 3D models).

![Four Image to CAD workflow steps, feed image to Claude, model with CadQuery, render, then grade and loop back to fix issues.](https://academy.claude.com/assets/media/0715058392b261b4599104d99cbdf1bdda2f2297630a4bc7708b309e5687ef2f.png)

Here's how we might break this down into workflow steps:

1. Feed the image into Claude, asking it to describe the object in detail
2. Based on the description, ask Claude to use the CadQuery library to model the object
3. Create a rendering of the 3D model
4. Ask Claude to grade the rendering against the original image. If there are issues, fix them and repeat

This is a perfect workflow scenario because we have a pretty good idea of exactly what to do when a user supplies an image file, and we can easily write all of this out with code as a predefined series of steps.

## The Evaluator-Optimizer Pattern[](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/agents-and-workflows)

![Evaluator-optimizer workflow in which a Producer and a Grader trade submissions and feedback until output is accepted.](https://academy.claude.com/assets/media/e314a2900b3392c4beecc471887bca82371afb84ea8ba0b9d77560e591bd93da.png)

The CAD example demonstrates a common workflow pattern called the evaluator-optimizer:

- **Producer**: Takes input and creates output (Claude using CadQuery to model and render)
- **Grader**: Evaluates the output against criteria
- **Feedback loop**: If the grader rejects the output, feedback goes back to the producer for improvement
- **Acceptance**: The cycle continues until the grader accepts the output

## Why Learn Workflow Patterns?[](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/agents-and-workflows)

Identifying different workflows gives you a set of repeatable recipes for implementing your own features. The evaluator-optimizer is one workflow pattern that has worked well for other engineers - consider using it in your own applications!

Remember, workflows don't implement themselves. You still need to write the actual code. But having these proven patterns as starting points can save you significant time and help you avoid common pitfalls that others have already solved.

Was this helpful?
