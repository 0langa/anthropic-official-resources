Lesson 46 of 67 · Building with the Claude APICode execution and the Files API



**This course is retiring soon.**If you’re just starting, we recommend a newer course.Pass its quizzes before it retires to earn the badge.Your badge will stay valid.

See newer courses



# Code execution and the Files API

Lesson 4610 min

Sign in to save your progressYou can keep reading without an account, but completed lessons won’t be saved.

Not now[Sign in](https://academy.claude.com/login?returnTo=%2Fcourses%2Fbuilding-with-the-claude-api%2Fcode-execution-and-the-files-api)

Embedded media: https://www.youtube-nocookie.com/embed/5gJJLsgr\_ok?enablejsapi=1&origin=https%3A%2F%2Facademy.claude.com&rel=0

[Watch on YouTube(opens in new tab)](https://www.youtube.com/watch?v=5gJJLsgr_ok)

Download `notebooks.zip` and `streaming.zip` from the Downloads section at the end of this lesson, and unzip them. Put `005_code_execution.ipynb` and `streaming.csv` in the same folder as your `.env` file.

The notebook needs an older version of the Anthropic Python SDK. To install that version, run `%pip install "anthropic<1" python-dotenv` in a new cell, then restart the notebook's kernel.

The Anthropic API offers two powerful features that work exceptionally well together: the Files API and Code Execution. While they might seem separate at first, combining them opens up some really interesting possibilities for delegating complex tasks to Claude.

## Files API[](https://academy.claude.com/courses/building-with-the-claude-api/code-execution-and-the-files-api)

The Files API provides an alternative way to handle file uploads. Instead of encoding images or PDFs directly in your messages as base64 data, you can upload files ahead of time and reference them later.

![Our server sends Claude raw image data and the text "What do you see in this image?", and Claude replies "I see a tall tree".](https://academy.claude.com/assets/media/ee042cc9aaaaf3d0ce0177dd43d9c26aca27190fbac45d51f37c4318f7b22e07.jpg)

Here's how it works:

- Upload your file (image, PDF, text, etc.) to Claude using a separate API call
- Receive a file metadata object containing a unique file ID
- Reference that file ID in future messages instead of including raw file data

![Our server sends the file ID in an image block plus "What do you see in this image?", and Claude replies "I see a tall tree".](https://academy.claude.com/assets/media/96059a1704f4b5ec3f88bcd6519f2bf178558676fcabf3fdd4e5dc2d66912f6b.jpg)

This approach is particularly useful when you want to reference the same file multiple times or when working with larger files that would be cumbersome to include in every request.

## Code Execution Tool[](https://academy.claude.com/courses/building-with-the-claude-api/code-execution-and-the-files-api)

Code execution is a server-based tool that doesn't require you to provide an implementation. You simply include a predefined tool schema in your request, and Claude can optionally execute Python code in an isolated Docker container.

![Our server asks Claude for PI to the 50th decimal place; Claude returns code, the result "3.1415926535" and a text answer.](https://academy.claude.com/assets/media/1d10a3e11cdf7df719894139c9797e7aaa5d19634fbdf4ff35f36937fd8a1cde.jpg)

Key characteristics of the code execution environment:

- Runs in an isolated Docker container
- No network access (can't make external API calls)
- Claude can execute code multiple times during a single conversation
- Results are captured and interpreted by Claude for the final response

## Combining Files API and Code Execution[](https://academy.claude.com/courses/building-with-the-claude-api/code-execution-and-the-files-api)

The real power comes from using these features together. Since the Docker containers have no network access, the Files API becomes the primary way to get data in and out of the execution environment.

![Workflow listed below: a user message with a container upload block and text, then Claude's reply of code, results and text.](https://academy.claude.com/assets/media/f680a4ba00bc0efa3ab86156263d34ed95e0fb7d7181341677e9b386a246ee33.jpg)

Here's a typical workflow:

1. Upload your data file (like a CSV) using the Files API
2. Include a container upload block in your message with the file ID
3. Ask Claude to analyze the data
4. Claude writes and executes code to process your file
5. Claude can generate outputs (like plots) that you can download

## Practical Example[](https://academy.claude.com/courses/building-with-the-claude-api/code-execution-and-the-files-api)

Let's look at a real example using streaming service data. The CSV file contains user information including subscription tiers, viewing habits, and whether they've churned (canceled their subscription).

![streaming.csv file with columns such as UserID, SubscriptionTier and TotalViewingHoursLastMonth, and rows from USER_00001.](https://academy.claude.com/assets/media/37896049b6036071a0c10181dfa7468260b1c071ebd49e15223861d9918581b0.jpg)

First, upload the file using a helper function:

python

```
from pathlib import Path

def upload(file_path):
    return client.beta.files.upload(file=Path(file_path))

file_metadata = upload('streaming.csv')
```

Raise `max_tokens` in your `chat` function to 10000, so Claude has room to write its code. Then create a message that includes both the uploaded file and a request for analysis:

python

```
messages = []
add_user_message(
    messages,
    [
        {
            "type": "text",
            "text": """Run a detailed analysis to determine major drivers of churn.
            Your final output should include at least one detailed plot summarizing your findings."""
        },
        {"type": "container_upload", "file_id": file_metadata.id},
    ],
)

chat(
    messages,
    tools=[{"type": "code_execution_20250825", "name": "code_execution"}]
)
```

## Understanding the Response[](https://academy.claude.com/courses/building-with-the-claude-api/code-execution-and-the-files-api)

When Claude uses code execution, the response contains multiple types of blocks:

- **Text blocks** - Claude's analysis and explanations
- **Server tool use blocks** - The actual code Claude decided to run
- **Code execution tool result blocks** - Output from running the code

![Printed response: a text block about churn drivers, a server tool use block whose code imports pandas, then a tool result.](https://academy.claude.com/assets/media/532b74fcf5245797a3f537305a22a033db55c59faf5995bca4834ad517066a4d.jpg)

Claude might execute code multiple times during a single response, iteratively building up its analysis. Each execution cycle includes the code and its results.

## Downloading Generated Files[](https://academy.claude.com/courses/building-with-the-claude-api/code-execution-and-the-files-api)

One of the most powerful features is Claude's ability to generate files (like plots or reports) and make them available for download. When Claude creates a visualization, it gets stored in the container and you can download it using the Files API.

Look for blocks with `type: "bash_code_execution_output"` in the response - these contain file IDs for generated content:

python

```
def download_file(file_id):
    filename = client.beta.files.retrieve_metadata(file_id).filename
    client.beta.files.download(file_id).write_to_file(Path(filename).name)

download_file("file_id_from_response")
```

![Downloaded multi-panel churn analysis plot: 500 users, 38.6% churn rate, top churn driver customer service interactions.](https://academy.claude.com/assets/media/8c86d9737bcc9bcf07c7a91c64fe2311e8878e713e0c5fab8471de65cc71907b.jpg)

The result is a comprehensive analysis with professional visualizations that would have taken significant manual coding to produce.

## Beyond Data Analysis[](https://academy.claude.com/courses/building-with-the-claude-api/code-execution-and-the-files-api)

While data analysis is a natural fit, the combination of Files API and code execution opens up many possibilities:

- Image processing and manipulation
- Document parsing and transformation
- Mathematical computations and modeling
- Report generation with custom formatting

The key is that you can delegate complex, computational tasks to Claude while maintaining control over the inputs and outputs through the Files API. This creates a powerful workflow where Claude becomes your coding assistant that can actually execute and iterate on solutions.

## Downloads

- 

  ### Notebooks (notebooks.zip)

  Includes 005\_code\_execution.ipynb, the notebook for this lesson.

  [Download](https://academy.claude.com/assets/v1/notebooks-gcmbb3fl.zip)
- 

  ### Sample data (streaming.zip)

  Contains streaming.csv, the streaming service data this lesson analyzes.

  [Download](https://academy.claude.com/assets/v1/streaming-msdihdug.zip)

Was this helpful?
