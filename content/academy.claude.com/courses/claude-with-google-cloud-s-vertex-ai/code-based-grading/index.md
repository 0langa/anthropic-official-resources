Lesson 15 of 66 · Claude on Google CloudCode based grading



**This course is retiring soon.**If you’re just starting, we recommend a newer course.Pass its quizzes before it retires to earn the badge.Your badge will stay valid.

See newer courses



# Code based grading

Lesson 1515 min

Sign in to save your progressYou can keep reading without an account, but completed lessons won’t be saved.

Not now[Sign in](https://academy.claude.com/login?returnTo=%2Fcourses%2Fclaude-with-google-cloud-s-vertex-ai%2Fcode-based-grading)

Embedded media: https://www.youtube-nocookie.com/embed/Npo436sR4uY?enablejsapi=1&origin=https%3A%2F%2Facademy.claude.com&rel=0

[Watch on YouTube(opens in new tab)](https://www.youtube.com/watch?v=Npo436sR4uY)

The notebooks for this course aren't available here.

When evaluating AI models that generate code, you need more than just checking if the response makes sense. You also need to verify that the generated code actually has valid syntax and follows the correct format. This is where code-based grading comes in.

## How Code Grading Works[](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/code-based-grading)

Code grading validates two key aspects of AI-generated responses:

![Format and Valid Syntax grouped under the code grader and Task Following under the model grader, described below.](https://academy.claude.com/assets/media/3c6bf7193334cab50f7910cb1452d6040adf5db458aee00aede282f8f941b232.png)

- **Format** - The response should return only the requested code type (Python, JSON, or Regex) without explanations
- **Valid Syntax** - The generated code should actually parse correctly as the intended language
- **Task Following** - The response should directly address what was asked and be accurate

The first two criteria are handled by the code grader, while task following is evaluated by the model grader. Together, they provide a comprehensive evaluation.

## Syntax Validation Functions[](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/code-based-grading)

To check if generated code has valid syntax, you can create three helper functions that attempt to parse the output:

![The three validators below parse output as JSON, parse it to a Python abstract syntax tree, or compile it as a regex.](https://academy.claude.com/assets/media/e7c24c3b0c715e22948139bca5bef571b6ac38282b475fce938b9ae388e77ef5.png)

python

```
import ast
import json
import re

def validate_json(text):
    try:
        json.loads(text.strip())
        return 10
    except json.JSONDecodeError:
        return 0

def validate_python(text):
    try:
        ast.parse(text.strip())
        return 10
    except SyntaxError:
        return 0

def validate_regex(text):
    try:
        re.compile(text.strip())
        return 10
    except re.error:
        return 0
```

Each function tries to parse the text as its respective format. If parsing succeeds, it returns a perfect score of 10. If it fails with an error, the syntax is invalid and returns 0.

## Dataset Format Requirements[](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/code-based-grading)

For the code grader to know which validator to use, your test cases need to specify the expected output format:

json

```
{
    "task": "Create a Python function to validate an AWS IAM username",
    "format": "python"
}
```

You can update your dataset generation prompt to automatically include this format field by adding it to the example output structure.

## Improving Prompt Clarity[](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/code-based-grading)

To get better results from your AI model, make your prompt instructions more specific about the expected output format:

```
* Respond only with Python, JSON, or a plain Regex
* Do not add any comments or commentary or explanation
```



You can also use a pre-filled assistant message with code blocks to encourage the model to return just the raw code:

python

```
add_assistant_message(messages, "```code")
output = chat(messages, stop_sequences=["```"])
```

This tells Claude to start generating code content without having to specify whether it's Python, JSON, or Regex upfront.

## Combining Scores[](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/code-based-grading)

First, pick the validator that matches each test case:

python

```
def grade_syntax(output, test_case):
    if test_case["format"] == "json":
        return validate_json(output)
    if test_case["format"] == "python":
        return validate_python(output)
    return validate_regex(output)
```

The final step is merging the model grader score with the code grader score. A simple approach is to average them inside `run_test_case`:

python

```
model_grade = grade_by_model(test_case, output)
model_score = model_grade["score"]
syntax_score = grade_syntax(output, test_case)

score = (model_score + syntax_score) / 2
```

This gives equal weight to both content quality and technical correctness. You might adjust these weights based on what matters more for your specific use case.

## Testing Your Implementation[](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/code-based-grading)

Once you've implemented code grading, run your evaluation to get a baseline score. The score itself isn't inherently good or bad - what matters is whether you can improve it by refining your prompts. This gives you a quantitative way to measure prompt engineering progress rather than relying on subjective assessment.

Was this helpful?
