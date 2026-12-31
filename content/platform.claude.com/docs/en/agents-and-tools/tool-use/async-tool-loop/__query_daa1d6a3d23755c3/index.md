---
title: Build an async tool loop
url: https://platform.claude.com/docs/en/agents-and-tools/tool-use/async-tool-loop
description: Write a complete Messages API loop that runs a slow tool in the background, answers wait calls, and ends each call that it stops.
---

In this tutorial, you’ll build a complete loop for [async tools](https://platform.claude.com/docs/en/agents-and-tools/tool-use/async-tools?sdk_languages=typescript) that calls the Messages API directly. You’ll learn how to run a slow tool in the background, answer wait calls, send late results, and end the calls that you stop. It takes about 15 minutes.

Read the async tools page first. Start at [How async tools work](https://platform.claude.com/docs/en/agents-and-tools/tool-use/async-tools?sdk_languages=typescript#how-async-tools-work). The page explains running results, wait calls, and late results, and it lists the [models that support async tools](https://platform.claude.com/docs/en/agents-and-tools/tool-use/async-tools?sdk_languages=typescript#availability-feature-support). The SDK’s [tool runner](https://platform.claude.com/docs/en/agents-and-tools/tool-use/tool-runner?sdk_languages=typescript) doesn’t support async tools, so the loop calls the API itself.

The program has a slow tool, `run_tests`, which it runs in the background. It also has a quick tool, `list_packages`, which it answers right away. Both are stand-ins: the slow one sleeps for 10 seconds and returns a fixed summary. The program sends no [progress updates](https://platform.claude.com/docs/en/agents-and-tools/tool-use/manage-async-tool-calls?sdk_languages=typescript#send-progress-updates).

The five sections from “Declare the tools” to “Start the loop and end the calls” each add one part of a single program. Put the parts for your language in order in one file. Nothing runs until you add the last part, so the earlier parts have no output to check.

## Before you begin

You need the following:

* The [latest version of the SDK](https://platform.claude.com/docs/en/cli-sdks-libraries/overview?sdk_languages=typescript#latest-versions)
* A credential that the SDK can find
* For the C# program, .NET 9 or later

On your own computer, [sign in with the CLI](https://platform.claude.com/docs/en/manage-claude/authentication?sdk_languages=typescript#sign-in-with-the-cli) to get a credential. [Authentication](https://platform.claude.com/docs/en/manage-claude/authentication?sdk_languages=typescript) lists other credentials.

## Declare the tools

Start by creating the client and declaring the tools. The client [retries a failed request](https://platform.claude.com/docs/en/api/errors?sdk_languages=typescript#retries) up to 10 times, where the SDK’s default is 2. That way, a short API overload doesn’t end the loop while a call is running.

The wait tool is the last entry:

<CodeGroup exclude="shell">
  ```typescript TypeScript
  import Anthropic from "@anthropic-ai/sdk";

  type ToolResult = Anthropic.ToolResultBlockParam;

  const client = new Anthropic({ maxRetries: 10 });

  const MAX_WAIT_SECONDS = 600;

  const tools: Anthropic.ToolUnion[] = [
    {
      name: "run_tests",
      description: "Run the test suite of one package. A run takes minutes.",
      input_schema: {
        type: "object",
        properties: { package: { type: "string", description: "The name of the package" } },
        required: ["package"]
      }
    },
    {
      name: "list_packages",
      description: "List the packages in the repository.",
      input_schema: { type: "object", properties: {} }
    },
    { type: "wait_20261101", name: "wait", max_wait_seconds: MAX_WAIT_SECONDS }
  ];
  ```
</CodeGroup>

## Track the running calls

Next, add the code that starts the work, keeps track of the running calls, waits until one of them finishes, and collects the final results. It keeps each running call with the package’s name, which goes in the result if the call fails or you stop it:

<CodeGroup exclude="shell">
  ```typescript TypeScript
  const running = new Map<string, Promise<void>>();
  const packages = new Map<string, string>();
  const finished: ToolResult[] = [];
  const stop = new AbortController();

  async function runTests(packageName: string): Promise<string> {
    await new Promise<void>((resolve, reject) => {
      const timer = setTimeout(resolve, 10_000);
      stop.signal.addEventListener("abort", () => {
        clearTimeout(timer);
        reject(new Error("The test run was stopped."));
      });
    });
    // Real output is untrusted: escape its angle brackets.
    return `${packageName}: 227 passed, 1 failed (test_login)`;
  }

  function startTests(toolUseId: string, input: unknown): ToolResult {
    const packageName = (input as { package?: unknown }).package;
    if (typeof packageName !== "string") {
      return {
        type: "tool_result",
        tool_use_id: toolUseId,
        content: "Missing input: package",
        status: "failed"
      };
    }
    const settled = runTests(packageName)
      .then(
        (output): ToolResult => ({
          type: "tool_result",
          tool_use_id: toolUseId,
          content: output
        }),
        (error: unknown): ToolResult => ({
          type: "tool_result",
          tool_use_id: toolUseId,
          content: `${packageName}: ${String(error)}`,
          status: "failed"
        })
      )
      .then((result) => {
        if (running.delete(toolUseId)) {
          packages.delete(toolUseId);
          finished.push(result);
        }
      });
    packages.set(toolUseId, packageName);
    running.set(toolUseId, settled);
    return {
      type: "tool_result",
      tool_use_id: toolUseId,
      content: `Started the tests of ${packageName}. They are still running.`,
      status: "running"
    };
  }

  async function waitForResult(seconds: number) {
    if (finished.length > 0 || running.size === 0) {
      return;
    }
    let timer: ReturnType<typeof setTimeout> | undefined;
    const timeout = new Promise<void>((resolve) => {
      timer = setTimeout(resolve, seconds * 1000);
    });
    await Promise.race([...running.values(), timeout]);
    clearTimeout(timer);
  }
  ```
</CodeGroup>

## Store the conversation history

Next, add two helpers that store the conversation history. One adds a response, and the other adds results. Both follow the rules in [Send a late result](https://platform.claude.com/docs/en/agents-and-tools/tool-use/make-tool-calls-async?sdk_languages=typescript#send-a-late-result). Where the results go depends on the last message:

* If a response from Claude follows the last results, the results helper adds a new `user` message.
* If no response follows them, the results helper puts the new results in that same message. A newer result of a call replaces the older one there.

The second case comes up when [the response was empty](https://platform.claude.com/docs/en/agents-and-tools/tool-use/make-tool-calls-async?sdk_languages=typescript#if-the-response-is-empty). The response helper leaves that response out, so no response follows the results. The loop continues. The second case also comes up when the loop stops before it stores a response: after an error or after a response that stopped early. The last part then ends the running calls.

<CodeGroup exclude="shell">
  ```typescript TypeScript
  const messages: Anthropic.MessageParam[] = [
    { role: "user", content: "Run the tests of the api package and tell me what failed." }
  ];
  const lastResults = new Map<string, ToolResult>();

  function addResponse(content: Anthropic.ContentBlock[]) {
    if (content.length > 0) {
      messages.push({ role: "assistant", content });
      lastResults.clear();
    }
  }

  function addResults(results: ToolResult[]) {
    if (lastResults.size > 0) {
      messages.pop();
    }
    for (const result of results) {
      lastResults.set(result.tool_use_id, result);
    }
    messages.push({ role: "user", content: [...lastResults.values()] });
  }
  ```
</CodeGroup>

## Write the loop

Now, write the loop. What it does after each response depends on the response:

| Claude’s response | What the loop does |
| ----- | ----- |
| Calls `run_tests` | Starts the tests and answers right away with a running result. |
| Calls `list_packages` | Answers right away with a final result even while the tests are running. |
| Calls only `wait` with no call running | Answers right away. |
| Calls only `wait` while a call is running | Leaves the wait call unanswered (holds it) until a running call finishes or the time limit passes. Then, it answers the wait call and sends the late results in the same message. |
| Calls `wait` and another tool | Answers every call right away. Holding the wait call would delay the other tool’s first result. |
| Ends its turn while a call is running | Waits up to 30 minutes for a running call to finish and then sends the late results. If none finishes in that time, it ends. |
| Ends its turn with no call running | Ends. |
| Stops for another reason, such as `max_tokens` | Ends and leaves the response out of `messages`. |

These rules also apply:

* When the loop answers calls, late results that are ready go in the same message.
* The time limit of a hold and the wording of the answers to wait calls come from [Answer a wait call](https://platform.claude.com/docs/en/agents-and-tools/tool-use/make-tool-calls-async?sdk_languages=typescript#answer-a-wait-call).
* The loop stores a response only once each of its calls has a result, so an error during a hold can’t leave a call unanswered.

<CodeGroup exclude="shell">
  ```typescript TypeScript
  const MAX_IDLE_SECONDS = 1800;

  async function runLoop() {
    while (true) {
      const response = await client.messages.create({
        model: "claude-opus-5-6",
        max_tokens: 1024,
        tools,
        messages
      });
      for (const block of response.content) {
        if (block.type === "text") {
          console.log(block.text);
        }
      }
      if (response.stop_reason !== "tool_use" && response.stop_reason !== "end_turn") {
        console.log(`Claude stopped early: ${response.stop_reason}`);
        return;
      }
      const calls = response.content.filter((block) => block.type === "tool_use");

      if (calls.length === 0) {
        addResponse(response.content);
        await waitForResult(MAX_IDLE_SECONDS);
        const lateResults = finished.splice(0);
        if (lateResults.length === 0) {
          return;
        }
        addResults(lateResults);
        continue;
      }

      const holdStart = Date.now();
      if (calls.every((call) => call.name === "wait")) {
        let limit = MAX_WAIT_SECONDS;
        for (const call of calls) {
          const { timeout_seconds: timeout } = call.input as { timeout_seconds?: number };
          if (typeof timeout === "number") {
            limit = Math.min(limit, timeout);
          }
        }
        await waitForResult(limit);
      }
      const heldSeconds = Math.floor((Date.now() - holdStart) / 1000);

      const lateResults = finished.splice(0);
      const firstResults: ToolResult[] = [];
      for (const call of calls) {
        switch (call.name) {
          case "run_tests":
            firstResults.push(startTests(call.id, call.input));
            break;
          case "list_packages":
            firstResults.push({
              type: "tool_result",
              tool_use_id: call.id,
              content: "api, web"
            });
            break;
          case "wait":
            break; // Answered after every new call has started
          default:
            firstResults.push({
              type: "tool_result",
              tool_use_id: call.id,
              content: `Unknown tool: ${call.name}`,
              status: "failed"
            });
        }
      }

      let waitAnswer = "No call is running.";
      if (lateResults.length > 0) {
        waitAnswer = "A result arrived.";
      } else if (running.size > 0) {
        waitAnswer = `No news. The wait ended after ${heldSeconds} seconds.`;
      }
      for (const call of calls) {
        if (call.name === "wait") {
          firstResults.push({ type: "tool_result", tool_use_id: call.id, content: waitAnswer });
        }
      }

      addResponse(response.content);
      addResults([...firstResults, ...lateResults]);
    }
  }
  ```
</CodeGroup>

## Start the loop and end the calls

Finally, start the loop. When the loop stops, even after a failed request or an error during a wait, this code does two things:

* It adds to `messages` the final results that the loop didn’t send.
* It stops the work of each running call and [ends the call](https://platform.claude.com/docs/en/agents-and-tools/tool-use/manage-async-tool-calls?sdk_languages=typescript#end-a-call-early) with a `failed` result in `messages`.

It sends no request. This program then exits and discards `messages`. The results matter once you save `messages` and send the conversation again later. Your own application might do that.

<CodeGroup exclude="shell">
  ```typescript TypeScript
  function endRunningCalls() {
    const unsent = finished.splice(0);
    const stoppedText = "This tool call was stopped before it finished. Its outcome is unknown.";
    for (const toolUseId of running.keys()) {
      unsent.push({
        type: "tool_result",
        tool_use_id: toolUseId,
        content: `${packages.get(toolUseId)}: ${stoppedText}`,
        status: "failed"
      });
    }
    running.clear();
    packages.clear();
    stop.abort();
    if (unsent.length > 0) {
      addResults(unsent);
    }
  }

  try {
    await runLoop();
  } finally {
    endRunningCalls();
  }
  ```
</CodeGroup>

## Run the program

Run the program. It prints Claude’s `text` blocks. In a typical run, Claude calls `run_tests`, waits for the result, and then reports the failed test. To wait, it calls `wait` or ends its turn, and it might first say that the tests are running. The loop handles both. The stand-in sleeps for 10 seconds, so the report comes after a pause.

The report’s wording differs from run to run. For example:

```text Output wrap
The api test run has finished: 227 tests passed and 1 failed. The failing test is `test_login`. The results didn't include an error message or stack trace, so I can't tell yet why it failed.
```

If the program prints `Claude stopped early: max_tokens` instead, raise `max_tokens` in the loop and run the program again. If the program exits with a 400 error, look up its message in [Async tool errors](https://platform.claude.com/docs/en/agents-and-tools/tool-use/async-tool-errors?sdk_languages=typescript).

## What you built

You built a loop that answers slow calls with running results, holds wait calls, sends late results, and ends the calls that it stops. It keeps going when Claude ends its turn while a call runs.

To use the loop in your own application, change these things:

* **The tools.** Replace `run_tests` and `list_packages` with your own tools.
* **Slow work.** Give slow work a time limit so that every call ends. Check that the last part can still stop that work, child processes included.
* **Risky steps.** If a tool takes a risky step, such as a deploy or a payment, follow [Handle async tool output safely](https://platform.claude.com/docs/en/agents-and-tools/tool-use/handle-async-tool-output-safely?sdk_languages=typescript).
* **The errors.** If a quick tool fails or a slow tool can’t start, answer the call with a `failed` result. Don’t let the error end the loop. The program would lose Claude’s response and any late results that it was about to send. The calls that those results belong to would stay `running`. Sending the conversation again can then return the [`unexpected tool_use_id` error](https://platform.claude.com/docs/en/agents-and-tools/tool-use/async-tool-errors?sdk_languages=typescript#unexpected-tool-use-id-found-in-tool-result-blocks).
* **Failed requests.** The program’s 10 retries usually take under a minute, or longer if the API says how long to wait. If the last one fails too, or the SDK doesn’t retry the error, the loop ends, and the last part stops the running work. If your work has to outlast that, catch overload and connection errors. Then, send the request again while calls are running, with a delay and a limit.
* **The time limits.** The limit on one wait (in [Declare the tools](https://platform.claude.com/docs/en/agents-and-tools/tool-use/async-tool-loop?sdk_languages=typescript#declare-the-tools)) and the limit after Claude ends its turn (in [Write the loop](https://platform.claude.com/docs/en/agents-and-tools/tool-use/async-tool-loop?sdk_languages=typescript#write-the-loop)) are this program’s choices. Set the second one longer than your slowest tool takes.
* **The output.** The output of `run_tests` begins with the package’s name. In your own tools, repeat what identifies the work, in errors too: see [Answer a call with a running result](https://platform.claude.com/docs/en/agents-and-tools/tool-use/make-tool-calls-async?sdk_languages=typescript#answer-a-call-with-a-running-result).
* **Text from outside.** Real output, such as a test log, can carry text from outside your control: follow [Treat tool output as untrusted](https://platform.claude.com/docs/en/agents-and-tools/tool-use/handle-async-tool-output-safely?sdk_languages=typescript#treat-tool-output-as-untrusted).
* **The results.** If you send progress updates, change the code that waits for and collects results. It handles only calls that finish, so make it handle new output too. Then, change the helper that adds results: follow [After a response that you leave out](https://platform.claude.com/docs/en/agents-and-tools/tool-use/manage-async-tool-calls?sdk_languages=typescript#after-a-response-that-you-leave-out). The helper has to tell a call’s first running result from a progress update, and `status` is the same in both. If the helper skips an update, keep its output and send no request.
* **The user’s messages.** The program sends one message from the user at the start. The helper that adds results expects only results in the last message, and it rebuilds that message. To accept more messages, store the user’s text apart from the results. Have the helper build each `user` message and put the text after the results.
* **Waiting.** Stop waiting when the user sends a message. Do this both in a hold and after Claude ends its turn. [Answer a wait call](https://platform.claude.com/docs/en/agents-and-tools/tool-use/make-tool-calls-async?sdk_languages=typescript#answer-a-wait-call) and [Continue after Claude ends its turn](https://platform.claude.com/docs/en/agents-and-tools/tool-use/make-tool-calls-async?sdk_languages=typescript#continue-after-claude-ends-its-turn) say what to send.
* **The conversation.** To send the conversation again later, save `messages` right after the last part ends the calls, even if the loop failed.

## Next steps

<CardGroup cols={3}>
  <Card title="Parallel tool use" icon="grid" href="https://platform.claude.com/docs/en/agents-and-tools/tool-use/parallel-tool-use?sdk_languages=typescript">
    Handle responses in which Claude calls several tools, some of which can be async.
  </Card>

  <Card title="Handle tool calls" icon="wrench" href="https://platform.claude.com/docs/en/agents-and-tools/tool-use/handle-tool-calls?sdk_languages=typescript">
    Read `tool_use` blocks and format `tool_result` blocks for calls that finish right away.
  </Card>

  <Card title="Stop reasons and fallback" icon="hammer" href="https://platform.claude.com/docs/en/build-with-claude/handling-stop-reasons?sdk_languages=typescript">
    Handle the stop reasons that end the loop early, such as `max_tokens` and `refusal`.
  </Card>
</CardGroup>
