Lesson 24 of 66 · Claude on Google CloudTool schemas



**This course is retiring soon.**If you’re just starting, we recommend a newer course.Pass its quizzes before it retires to earn the badge.Your badge will stay valid.

See newer courses



# Tool schemas

Lesson 247 min

Sign in to save your progressYou can keep reading without an account, but completed lessons won’t be saved.

Not now[Sign in](https://academy.claude.com/login?returnTo=%2Fcourses%2Fclaude-with-google-cloud-s-vertex-ai%2Ftool-schemas)

Embedded media: https://www.youtube-nocookie.com/embed/iVjHwM5QBY4?enablejsapi=1&origin=https%3A%2F%2Facademy.claude.com&rel=0

[Watch on YouTube(opens in new tab)](https://www.youtube.com/watch?v=iVjHwM5QBY4)

After writing your tool function, the next step is creating a JSON schema that tells Claude what arguments your function expects and how to use it. This schema acts as documentation that Claude reads to understand when and how to call your tools.

## Understanding JSON Schema[](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/tool-schemas)

JSON Schema isn't specific to AI or tool calling - it's a widely-used data validation specification that's been around for years. The AI community adopted it because it's a convenient way to describe function parameters and validate data.

![JSON schema for a get_weather tool: input_schema is an object with a required string property "location".](https://academy.claude.com/assets/media/7b614d403e976e500c5742d8337001a444f956a6cb079c01805d5d0da71d85d6.png)

The complete tool specification has three main parts:

- **name** - The function name (like "get\_weather")
- **description** - What the tool does and when to use it
- **input\_schema** - The actual JSON schema describing the arguments

## Writing Effective Descriptions[](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/tool-schemas)

![Annotated get_weather tool schema with name, description and an input_schema describing a required location string.](https://academy.claude.com/assets/media/770cad2cbde390cb5fabe30c8dd46046297c7491efdac77dce485f94c6580a5c.png)

The description field is crucial for helping Claude understand your tool. Follow these best practices:

- Explain what the tool does, when to use it, and what it returns
- Aim for 3-4 sentences
- Provide detailed descriptions for each argument as well

The input\_schema section describes your function's parameters using standard JSON Schema format, including type information and detailed descriptions for each argument.

## The Easy Way: Let Claude Write Your Schema[](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/tool-schemas)

Instead of writing JSON schemas from scratch, you can use Claude itself to generate them. Here's the process:

1. Copy your tool function
2. Go to Claude and ask it to write a JSON schema for tool calling
3. Include the Anthropic documentation on tool use as context
4. Let Claude generate a properly formatted schema following best practices

![Claude.ai new chat with the prompt and get_current_datetime function in the message box, and a tool use documentation tab.](https://academy.claude.com/assets/media/99b70132340d9f18a0c4e56a6bcc5e1aae1e2d4625b4dc159ebc69131fad56f0.png)

The prompt should be something like: "Write a valid JSON schema spec for the purposes of tool calling for this function. Follow the best practices listed in the attached documentation."

## Implementing the Schema in Code[](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/tool-schemas)

Once Claude generates your schema, copy it into your code file. Use a consistent naming pattern like `function_name_schema` to keep things organized:

python

```
get_current_datetime_schema = {
    "name": "get_current_datetime",
    "description": "Returns the current date and time formatted according to the specified format",
    "input_schema": {
        "type": "object",
        "properties": {
            "date_format": {
                "type": "string",
                "description": "A string specifying the format of the returned datetime. Uses Python's strftime format codes.",
                "default": "%Y-%m-%d %H:%M:%S"
            }
        },
        "required": []
    }
}
```

## Adding Type Safety[](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/tool-schemas)

For better type checking, import and use the `ToolParam` type from the Anthropic library:

python

```
from anthropic.types import ToolParam

get_current_datetime_schema = ToolParam({
    # your schema dictionary here
})
```

This isn't strictly necessary for functionality, but it prevents type errors when you use the schema later in your code.

The combination of a well-written tool function and a detailed JSON schema gives Claude everything it needs to understand and properly use your tools in conversations.

Was this helpful?
