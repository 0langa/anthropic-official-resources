Lesson 65 of 66 · Claude on Google CloudEnvironment inspection



**This course is retiring soon.**If you’re just starting, we recommend a newer course.Pass its quizzes before it retires to earn the badge.Your badge will stay valid.

See newer courses



# Environment inspection

Lesson 652 min

Sign in to save your progressYou can keep reading without an account, but completed lessons won’t be saved.

Not now[Sign in](https://academy.claude.com/login?returnTo=%2Fcourses%2Fclaude-with-google-cloud-s-vertex-ai%2Fenvironment-inspection)

Embedded media: https://www.youtube-nocookie.com/embed/Q0DK7drUKJA?enablejsapi=1&origin=https%3A%2F%2Facademy.claude.com&rel=0

[Watch on YouTube(opens in new tab)](https://www.youtube.com/watch?v=Q0DK7drUKJA)

Claude operates blindly - it needs to be able to observe the environment around it to understand the results of its actions. This concept, called environment inspection, is crucial for building effective AI agents.

## Why Environment Inspection Matters[](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/environment-inspection)

Think about Claude's perspective when using computer tools. When it clicks a button or types text, the interface changes, but Claude doesn't inherently know how. A button click might navigate to a new page or open a menu. Without being able to "see" what happened, Claude can't determine if its action was successful or plan its next move effectively.

![A computer tool call typing "Did you read @", then the returned screenshot showing "Did you re" in a browser text box.](https://academy.claude.com/assets/media/440d67695a4fdb0a9333718ff71a2563bc43f5d4822dab26062ca6a45c0ed94f.png)

This is why computer use tools automatically return screenshots after each action. Claude uses these visual snapshots to understand the new state of the environment and gauge its progress toward completing tasks.

## Reading Before Writing[](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/environment-inspection)

The same principle applies to file operations. Before Claude can modify code, it needs to understand what currently exists in the file. This might seem obvious, but it's a critical step that many developers overlook when building agents.

![In a terminal, Claude reads 31 lines of main.py, then updates it with 5 additions adding an "/items" route returning items.](https://academy.claude.com/assets/media/6fc74c29ee61fe153cde28fb9977be93390b8969c1842e97305696114bbcbf5b.png)

In this example, Claude first reads the contents of `main.py` to understand the current structure before safely adding new routes. This inspection step prevents errors and ensures the modifications fit properly with existing code.

## Practical Applications[](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/environment-inspection)

Environment inspection becomes especially valuable in complex workflows. Consider an agent that creates videos and posts them to social media. The agent might need to:

- Generate video content using various tools
- Verify the output quality and timing
- Check that audio and visual elements align correctly
- Confirm successful posting to social platforms

## System Prompts for Inspection[](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/environment-inspection)

You can guide Claude to inspect its environment through system prompts. For a video creation agent, you might include instructions like:

- Use the bash tool to run whisper.cpp and generate caption files with timestamps to verify dialog placement
- Use FFmpeg to extract screenshots from the video at regular intervals to confirm visual quality
- Check file sizes and formats before attempting uploads

These inspection steps help Claude catch errors early and ensure the final output meets expectations. By building environment inspection into your agents, you create more reliable and self-correcting systems that can handle unexpected results gracefully.

Remember: every action an agent takes should be followed by some form of verification or inspection to confirm the desired outcome was achieved.

Was this helpful?
