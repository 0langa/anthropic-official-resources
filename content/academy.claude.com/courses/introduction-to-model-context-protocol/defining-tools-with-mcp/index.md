Lesson 3 of 10 · Introduction to Model Context ProtocolDefining tools with MCP



**This course is retiring soon.**If you’re just starting, we recommend a newer course.Pass its quizzes before it retires to earn the badge.Your badge will stay valid.

See newer courses



# Defining tools with MCP

Lesson 310 min

Sign in to save your progressYou can keep reading without an account, but completed lessons won’t be saved.

Not now[Sign in](https://academy.claude.com/login?returnTo=%2Fcourses%2Fintroduction-to-model-context-protocol%2Fdefining-tools-with-mcp)

Embedded media: https://www.youtube-nocookie.com/embed/HLAVqXveX8w?enablejsapi=1&origin=https%3A%2F%2Facademy.claude.com&rel=0

[Watch on YouTube(opens in new tab)](https://www.youtube.com/watch?v=HLAVqXveX8w)

Building an MCP server becomes much simpler when you use the official Python SDK. Instead of writing complex JSON schemas by hand, you can define tools with decorators and let the SDK handle the heavy lifting.

![Our MCP server's read and update tools connected to four files: document.pdf, spreadsheet.xlsx, report.txt and spec.md.](https://academy.claude.com/assets/media/19aefa6bde860d04e6b71bd38de13b4ef638c4bd9aa2bcd4d385cd8281fe0c20.png)

In this example, we're creating a document management server with two core tools: one to read documents and another to update them. All documents exist in memory as a simple dictionary where keys are document IDs and values are the content.

## Getting the Project[](https://academy.claude.com/courses/introduction-to-model-context-protocol/defining-tools-with-mcp)

The lessons in this course build on a small starter project, a command-line chatbot with an MCP client and an MCP server. Download `cli_project.zip` from the Downloads section at the end of this lesson and extract it to your preferred development directory. Open your code editor in the project folder.

The project includes a README file with setup instructions. Add your Anthropic API key to the `.env` file. Then install dependencies using either uv (recommended) or pip. The project uses version 1 of the MCP Python SDK, and its setup installs that version for you. If you set up your own project, install `"mcp[cli]<2"`. Version 2 renamed `FastMCP` to `MCPServer`, so the import below fails on it.

## Setting Up the MCP Server[](https://academy.claude.com/courses/introduction-to-model-context-protocol/defining-tools-with-mcp)

The MCP Python SDK makes server creation straightforward. Open `mcp_server.py`. It already initializes a server with just one line. The tools below also need the `Field` import:

python

```
from mcp.server.fastmcp import FastMCP
from pydantic import Field

mcp = FastMCP("DocumentMCP", log_level="ERROR")
```

Your documents can be stored in a simple dictionary structure:

python

```
docs = {
    "deposition.md": "This deposition covers the testimony of Angela Smith, P.E.",
    "report.pdf": "The report details the state of a 20m condenser tower.",
    "financials.docx": "These financials outline the project's budget and expenditures",
    "outlook.pdf": "This document presents the projected future performance of the system",
    "plan.md": "The plan outlines the steps for the project's implementation.",
    "spec.txt": "These specifications define the technical requirements for the equipment"
}
```

## Tool Definition with Decorators[](https://academy.claude.com/courses/introduction-to-model-context-protocol/defining-tools-with-mcp)

The SDK uses decorators to define tools. Instead of writing JSON schemas manually, you can use Python type hints and field descriptions. The SDK automatically generates the proper schema that Claude can understand.

## Creating a Document Reader Tool[](https://academy.claude.com/courses/introduction-to-model-context-protocol/defining-tools-with-mcp)

The first tool reads document contents by ID. Here's the complete implementation:

python

```
@mcp.tool(
    name="read_doc_contents",
    description="Read the contents of a document and return it as a string."
)
def read_document(
    doc_id: str = Field(description="Id of the document to read")
):
    if doc_id not in docs:
        raise ValueError(f"Doc with id {doc_id} not found")
    
    return docs[doc_id]
```

The decorator specifies the tool name and description, while the function parameters define the required arguments. The `Field` class from Pydantic provides argument descriptions that help Claude understand what each parameter expects.

## Building a Document Editor Tool[](https://academy.claude.com/courses/introduction-to-model-context-protocol/defining-tools-with-mcp)

The second tool performs simple find-and-replace operations on documents:

python

```
@mcp.tool(
    name="edit_document",
    description="Edit a document by replacing a string in the documents content with a new string."
)
def edit_document(
    doc_id: str = Field(description="Id of the document that will be edited"),
    old_str: str = Field(description="The text to replace. Must match exactly, including whitespace."),
    new_str: str = Field(description="The new text to insert in place of the old text.")
):
    if doc_id not in docs:
        raise ValueError(f"Doc with id {doc_id} not found")
    
    docs[doc_id] = docs[doc_id].replace(old_str, new_str)
```

This tool takes three parameters: the document ID, the text to find, and the replacement text. The implementation includes error handling for missing documents and performs a straightforward string replacement.

## Key Benefits of the SDK Approach[](https://academy.claude.com/courses/introduction-to-model-context-protocol/defining-tools-with-mcp)

- No manual JSON schema writing required
- Type hints provide automatic validation
- Clear parameter descriptions help Claude understand tool usage
- Error handling integrates naturally with Python exceptions
- Tool registration happens automatically through decorators

The MCP Python SDK transforms tool creation from a complex schema-writing exercise into simple Python function definitions. This approach makes it much easier to build and maintain MCP servers while ensuring Claude receives properly formatted tool specifications.

## Downloads

- 

  ### Starter project (cli\_project.zip)

  The chatbot project you build on for the rest of this course.

  [Download](https://academy.claude.com/assets/v1/cli_project-nyyqxfy9.zip)
- 

  ### Completed project (cli\_project\_COMPLETE.zip)

  The finished version, for checking your work.

  [Download](https://academy.claude.com/assets/v1/cli_project_COMPLETE-b23twvys.zip)

Was this helpful?
