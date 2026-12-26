Lesson 12 of 66 · Claude on Google CloudGenerating test datasets



**This course is retiring soon.**If you’re just starting, we recommend a newer course.Pass its quizzes before it retires to earn the badge.Your badge will stay valid.

See newer courses



# Generating test datasets

Lesson 1215 min

Sign in to save your progressYou can keep reading without an account, but completed lessons won’t be saved.

Not now[Sign in](https://academy.claude.com/login?returnTo=%2Fcourses%2Fclaude-with-google-cloud-s-vertex-ai%2Fgenerating-test-datasets)

Embedded media: https://www.youtube-nocookie.com/embed/mNcw3xvHNGU?enablejsapi=1&origin=https%3A%2F%2Facademy.claude.com&rel=0

[Watch on YouTube(opens in new tab)](https://www.youtube.com/watch?v=mNcw3xvHNGU)

The notebooks for this course aren't available here.

Building a custom prompt evaluation workflow starts with creating a solid prompt and then generating test data to see how well it performs. Let's walk through setting up an evaluation system for a prompt that helps users write AWS-specific code.

## Setting Up the Goal[](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/generating-test-datasets)

Our prompt needs to assist users in writing three specific types of output for AWS use cases:

- Python code
- JSON configuration files
- Regular expressions

The key requirement is that when a user requests help with a task, we return clean output in one of these formats without any extra explanations, headers, or footers.

![The goal, input and output for the AWS code prompt, and the prompt labeled Prompt v1, which is shown in the code below.](https://academy.claude.com/assets/media/6d85c55bc852b848bbb2134be168cea47694efd00ca16c27d916ac5b42d693b3.png)

Here's our initial prompt template:

python

```
prompt = f"""
Please provide a solution to the following task:
{task}
"""
```

## Creating an Evaluation Dataset[](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/generating-test-datasets)

An evaluation dataset contains inputs that we'll feed into our prompt to test its performance. For our case, we need an array of JSON objects where each object has a "task" property describing what we want Claude to accomplish.

![JSON array of task objects, such as "Create a Python function to extract the AWS account ID from an ARN", then many more.](https://academy.claude.com/assets/media/3cd11bc1bff4b671835524c61c0e5d23159f0cc6fe7b91e6a2e89171afd008a2.png)

You can create datasets in two ways:

- Assemble them manually
- Generate them automatically using Claude

For automatic generation, using a faster model like Haiku makes sense since we're generating test data rather than production output.

## Generating Test Data with Code[](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/generating-test-datasets)

Let's build a function that asks Claude to generate test cases for us. The function will create a comprehensive prompt that requests specific types of AWS-related tasks.

![Notebook cell that imports json and defines generate_dataset with the prompt shown in the code below.](https://academy.claude.com/assets/media/29c157757d3f49015a28b462624ce38b16664176ab92ad171af3b4524421ed07.png)

Here's the core function structure:

python

```
import json

def generate_dataset():
    prompt = """
    Generate an evaluation dataset for a prompt evaluation. The dataset will be used to evaluate prompts 
    that generate Python, JSON, or Regex specifically for AWS-related tasks. Generate an array of objects, 
    each representing task that requires Python, JSON, or a Regex to complete.
    
    Example output:
    ```json
    [
        {
            "task": "Description of task",
        },
        ...additional
    ]
    ```
    
    * Focus on tasks that can be solved by writing a single Python function, a single JSON object, or a single regex
    * Focus on tasks that do not require writing much code
    
    Please generate 3 objects.
    """
```

## Implementing the Generation Logic[](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/generating-test-datasets)

To get clean JSON output from Claude, we'll use the pre-filling technique with stop sequences:

python

```
    messages = []
    add_user_message(messages, prompt)
    add_assistant_message(messages, "```json")
    text = chat(messages, stop_sequences=["```"])
    return json.loads(text)
```

This approach ensures Claude starts its response with properly formatted JSON and stops at the closing markdown fence.

## Testing and Saving the Dataset[](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/generating-test-datasets)

After running the generation function, you should get back realistic test cases like:

- Create a Python function to extract the AWS region from an ARN
- Write a JSON configuration for an AWS Lambda function
- Develop a regular expression to validate an AWS S3 bucket name

![Notebook output with the three tasks in full, such as an S3 bucket name that is lowercase, alphanumeric and 3-63 characters.](https://academy.claude.com/assets/media/79ae8e4c4158bc46d55ed44451fdc7f2e6198eb7f2259be9b5c8d5a10a351a60.png)

Save your generated dataset to a file for easy reuse:

python

```
dataset = generate_dataset()

with open('dataset.json', 'w') as f:
    json.dump(dataset, f, indent=2)
```

This creates a `dataset.json` file in your notebook directory containing all your test cases, ready to use for prompt evaluation in the next steps of your workflow.

Was this helpful?
