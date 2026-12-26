Lesson 23 of 66 · Claude on Google CloudTool functions



**This course is retiring soon.**If you’re just starting, we recommend a newer course.Pass its quizzes before it retires to earn the badge.Your badge will stay valid.

See newer courses



# Tool functions

Lesson 237 min

Sign in to save your progressYou can keep reading without an account, but completed lessons won’t be saved.

Not now[Sign in](https://academy.claude.com/login?returnTo=%2Fcourses%2Fclaude-with-google-cloud-s-vertex-ai%2Ftool-functions)

Embedded media: https://www.youtube-nocookie.com/embed/EaIpUid5lL8?enablejsapi=1&origin=https%3A%2F%2Facademy.claude.com&rel=0

[Watch on YouTube(opens in new tab)](https://www.youtube.com/watch?v=EaIpUid5lL8)

The notebooks for this course aren't available here.

When building AI applications with Claude, you'll often need to give it access to real-time information or the ability to perform actions. This is where tool functions come in - they're Python functions that Claude can call when it needs additional data to help users.

![Claude needs to know the current date and time, isn't perfect with date time addition, and we need a way to set a reminder.](https://academy.claude.com/assets/media/dda5ecca119baaad2ad7715a7b3ff75b3dc2f78c066743b39ee8cf9729a6d999.png)

The image above shows three essential tools we'll be implementing: getting the current date/time, adding duration to dates, and setting reminders. Let's start with the first one.

## What Are Tool Functions?[](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/tool-functions)

A tool function is a plain Python function that gets executed automatically when Claude determines it needs extra information to complete a task. For example, if a user asks "What time is it?", Claude would call your date/time tool to get the current time.

![The get_weather function: it raises a ValueError if location is empty, then calls a weather API and returns JSON.](https://academy.claude.com/assets/media/e09d448523765b2c0c8ad186a307550c52c7030fa50874ed420e3ff6e35080d6.png)

Here's an example of a weather tool function. Notice how it validates inputs and provides clear error messages - these are key best practices we'll follow.

## Best Practices for Tool Functions[](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/tool-functions)

When writing tool functions, keep these guidelines in mind:

- **Use descriptive names:** Both your function name and parameter names should clearly indicate their purpose
- **Validate inputs:** Always check that required parameters are present and valid
- **Provide meaningful error messages:** If Claude gets an error, it might try calling your function again with corrected parameters

The error handling is particularly important because Claude can learn from failures. If you return a clear error message like "Location cannot be empty", Claude might retry the function call with a proper location value.

## Building Your First Tool Function[](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/tool-functions)

Let's create a function to get the current date and time. This function will accept a format string to control how the date appears:

python

```
from datetime import datetime

def get_current_datetime(date_format="%Y-%m-%d %H:%M:%S"):
    if not date_format:
        raise ValueError("date_format cannot be empty")
    return datetime.now().strftime(date_format)
```

The default format string `"%Y-%m-%d %H:%M:%S"` produces output like "2024-03-15 14:30:45". You can customize this by passing different format strings:

python

```
# Get just the time
get_current_datetime("%H:%M")  # Returns "14:30"

# Get a different date format  
get_current_datetime("%B %d, %Y")  # Returns "March 15, 2024"
```

## Input Validation[](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/tool-functions)

The validation check `if not date_format:` ensures we don't try to format a date with an empty string. While Claude rarely makes this mistake, providing clear error messages helps the AI understand what went wrong and how to fix it.

When Claude encounters an error, it sees the exact error message. This feedback loop allows Claude to adjust its approach and try again with corrected parameters.

## Next Steps[](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/tool-functions)

This tool function is just the first step. Next, you'll need to create a JSON schema that describes this function to Claude, then integrate it into your chat system. The function itself is straightforward Python - the complexity comes in properly connecting it to Claude's tool-calling system.

Was this helpful?
