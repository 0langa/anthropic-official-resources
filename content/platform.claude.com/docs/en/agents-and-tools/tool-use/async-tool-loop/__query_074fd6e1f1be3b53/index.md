---
title: Build an async tool loop
url: https://platform.claude.com/docs/en/agents-and-tools/tool-use/async-tool-loop
description: Write a complete Messages API loop that runs a slow tool in the background, answers wait calls, and ends each call that it stops.
---

In this tutorial, you’ll build a complete loop for [async tools](https://platform.claude.com/docs/en/agents-and-tools/tool-use/async-tools?sdk_languages=ruby) that calls the Messages API directly. You’ll learn how to run a slow tool in the background, answer wait calls, send late results, and end the calls that you stop. It takes about 15 minutes.

Read the async tools page first. Start at [How async tools work](https://platform.claude.com/docs/en/agents-and-tools/tool-use/async-tools?sdk_languages=ruby#how-async-tools-work). The page explains running results, wait calls, and late results, and it lists the [models that support async tools](https://platform.claude.com/docs/en/agents-and-tools/tool-use/async-tools?sdk_languages=ruby#availability-feature-support). The SDK’s [tool runner](https://platform.claude.com/docs/en/agents-and-tools/tool-use/tool-runner?sdk_languages=ruby) doesn’t support async tools, so the loop calls the API itself.

The program has a slow tool, `run_tests`, which it runs in the background. It also has a quick tool, `list_packages`, which it answers right away. Both are stand-ins: the slow one sleeps for 10 seconds and returns a fixed summary. The program sends no [progress updates](https://platform.claude.com/docs/en/agents-and-tools/tool-use/manage-async-tool-calls?sdk_languages=ruby#send-progress-updates).

The five sections from “Declare the tools” to “Start the loop and end the calls” each add one part of a single program. Put the parts for your language in order in one file. Nothing runs until you add the last part, so the earlier parts have no output to check.

## Before you begin

You need the following:

* The [latest version of the SDK](https://platform.claude.com/docs/en/cli-sdks-libraries/overview?sdk_languages=ruby#latest-versions)
* A credential that the SDK can find
* For the C# program, .NET 9 or later

On your own computer, [sign in with the CLI](https://platform.claude.com/docs/en/manage-claude/authentication?sdk_languages=ruby#sign-in-with-the-cli) to get a credential. [Authentication](https://platform.claude.com/docs/en/manage-claude/authentication?sdk_languages=ruby) lists other credentials.

## Declare the tools

Start by creating the client and declaring the tools. The client [retries a failed request](https://platform.claude.com/docs/en/api/errors?sdk_languages=ruby#retries) up to 10 times, where the SDK’s default is 2. That way, a short API overload doesn’t end the loop while a call is running.

The wait tool is the last entry:

<CodeGroup exclude="shell">
  ```ruby Ruby
  require "anthropic"

  CLIENT = Anthropic::Client.new(max_retries: 10)

  MAX_WAIT_SECONDS = 600

  TOOLS = [
    {
      name: "run_tests",
      description: "Run the test suite of one package. A run takes minutes.",
      input_schema: {
        type: "object",
        properties: {package: {type: "string", description: "The name of the package"}},
        required: ["package"]
      }
    },
    {
      name: "list_packages",
      description: "List the packages in the repository.",
      input_schema: {type: "object", properties: {}}
    },
    {type: "wait_20261101", name: "wait", max_wait_seconds: MAX_WAIT_SECONDS}
  ]
  ```
</CodeGroup>

## Track the running calls

Next, add the code that starts the work, keeps track of the running calls, waits until one of them finishes, and collects the final results. It keeps each running call with the package’s name, which goes in the result if the call fails or you stop it:

<CodeGroup exclude="shell">
  ```ruby Ruby
  @running = {}
  @finished = Queue.new

  def run_tests(package)
    sleep 10
    # Real output is untrusted: escape its angle brackets.
    "#{package}: 227 passed, 1 failed (test_login)"
  end

  def start_tests(tool_use_id, input)
    package = input[:package]
    unless package.is_a?(String)
      return {
        type: "tool_result",
        tool_use_id:,
        content: "Missing input: package",
        status: "failed"
      }
    end
    thread = Thread.new do
      @finished << {type: "tool_result", tool_use_id:, content: run_tests(package)}
    rescue StandardError, ScriptError => error
      @finished << {
        type: "tool_result",
        tool_use_id:,
        content: "#{package}: #{error.class}: #{error.message}",
        status: "failed"
      }
    end
    @running[tool_use_id] = [thread, package]
    {
      type: "tool_result",
      tool_use_id:,
      content: "Started the tests of #{package}. They are still running.",
      status: "running"
    }
  end

  def take_finished(seconds)
    results = []
    results << @finished.pop(timeout: seconds) unless @running.empty?
    results << @finished.pop until @finished.empty?
    results.compact.select { |result| @running.delete(result[:tool_use_id]) }
  end
  ```
</CodeGroup>

## Store the conversation history

Next, add two helpers that store the conversation history. One adds a response, and the other adds results. Both follow the rules in [Send a late result](https://platform.claude.com/docs/en/agents-and-tools/tool-use/make-tool-calls-async?sdk_languages=ruby#send-a-late-result). Where the results go depends on the last message:

* If a response from Claude follows the last results, the results helper adds a new `user` message.
* If no response follows them, the results helper puts the new results in that same message. A newer result of a call replaces the older one there.

The second case comes up when [the response was empty](https://platform.claude.com/docs/en/agents-and-tools/tool-use/make-tool-calls-async?sdk_languages=ruby#if-the-response-is-empty). The response helper leaves that response out, so no response follows the results. The loop continues. The second case also comes up when the loop stops before it stores a response: after an error or after a response that stopped early. The last part then ends the running calls.

<CodeGroup exclude="shell">
  ```ruby Ruby
  @messages = [
    {role: "user", content: "Run the tests of the api package and tell me what failed."}
  ]
  @last_results = {}

  def add_response(content)
    return if content.empty?

    @messages << {role: "assistant", content:}
    @last_results.clear
  end

  def add_results(results)
    @messages.pop unless @last_results.empty?
    results.each { |result| @last_results[result[:tool_use_id]] = result }
    @messages << {role: "user", content: @last_results.values}
  end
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
* The time limit of a hold and the wording of the answers to wait calls come from [Answer a wait call](https://platform.claude.com/docs/en/agents-and-tools/tool-use/make-tool-calls-async?sdk_languages=ruby#answer-a-wait-call).
* The loop stores a response only once each of its calls has a result, so an error during a hold can’t leave a call unanswered.

<CodeGroup exclude="shell">
  ```ruby Ruby
  MAX_IDLE_SECONDS = 1800

  def run_loop
    loop do
      response = CLIENT.messages.create(
        model: Anthropic::Model::CLAUDE_OPUS_5_6,
        max_tokens: 1024,
        tools: TOOLS,
        messages: @messages
      )
      response.content.each do |block|
        puts block.text if block.is_a?(Anthropic::Models::TextBlock)
      end
      unless [:tool_use, :end_turn].include?(response.stop_reason)
        puts "Claude stopped early: #{response.stop_reason}"
        return
      end
      calls = response.content.grep(Anthropic::Models::ToolUseBlock)

      if calls.empty?
        add_response(response.content)
        late_results = take_finished(MAX_IDLE_SECONDS)
        return if late_results.empty?

        add_results(late_results)
        next
      end

      limit = 0
      if calls.all? { |call| call.name == "wait" }
        timeouts = calls.map { |call| call.input[:timeout_seconds] }.grep(Integer)
        limit = [MAX_WAIT_SECONDS, *timeouts].min
      end

      hold_start = Process.clock_gettime(Process::CLOCK_MONOTONIC)
      late_results = take_finished(limit)
      held_seconds = (Process.clock_gettime(Process::CLOCK_MONOTONIC) - hold_start).floor
      first_results = []
      calls.each do |call|
        case call.name
        when "run_tests"
          first_results << start_tests(call.id, call.input)
        when "list_packages"
          first_results << {type: "tool_result", tool_use_id: call.id, content: "api, web"}
        when "wait"
          # Answered after every new call has started
        else
          first_results << {
            type: "tool_result",
            tool_use_id: call.id,
            content: "Unknown tool: #{call.name}",
            status: "failed"
          }
        end
      end

      wait_answer =
        if late_results.any?
          "A result arrived."
        elsif @running.any?
          "No news. The wait ended after #{held_seconds} seconds."
        else
          "No call is running."
        end
      calls.each do |call|
        next unless call.name == "wait"

        first_results << {type: "tool_result", tool_use_id: call.id, content: wait_answer}
      end

      add_response(response.content)
      add_results(first_results + late_results)
    end
  end
  ```
</CodeGroup>

## Start the loop and end the calls

Finally, start the loop. When the loop stops, even after a failed request or an error during a wait, this code does two things:

* It adds to `messages` the final results that the loop didn’t send.
* It stops the work of each running call and [ends the call](https://platform.claude.com/docs/en/agents-and-tools/tool-use/manage-async-tool-calls?sdk_languages=ruby#end-a-call-early) with a `failed` result in `messages`.

It sends no request. This program then exits and discards `messages`. The results matter once you save `messages` and send the conversation again later. Your own application might do that.

<CodeGroup exclude="shell">
  ```ruby Ruby
  def end_running_calls
    unsent = take_finished(0)
    stopped_text = "This tool call was stopped before it finished. Its outcome is unknown."
    @running.each do |tool_use_id, (thread, package)|
      thread.kill
      unsent << {
        type: "tool_result",
        tool_use_id:,
        content: "#{package}: #{stopped_text}",
        status: "failed"
      }
    end
    @running.clear
    add_results(unsent) unless unsent.empty?
  end

  begin
    run_loop
  ensure
    end_running_calls
  end
  ```
</CodeGroup>

## Run the program

Run the program. It prints Claude’s `text` blocks. In a typical run, Claude calls `run_tests`, waits for the result, and then reports the failed test. To wait, it calls `wait` or ends its turn, and it might first say that the tests are running. The loop handles both. The stand-in sleeps for 10 seconds, so the report comes after a pause.

The report’s wording differs from run to run. For example:

```text Output wrap
The api test run has finished: 227 tests passed and 1 failed. The failing test is `test_login`. The results didn't include an error message or stack trace, so I can't tell yet why it failed.
```

If the program prints `Claude stopped early: max_tokens` instead, raise `max_tokens` in the loop and run the program again. If the program exits with a 400 error, look up its message in [Async tool errors](https://platform.claude.com/docs/en/agents-and-tools/tool-use/async-tool-errors?sdk_languages=ruby).

## What you built

You built a loop that answers slow calls with running results, holds wait calls, sends late results, and ends the calls that it stops. It keeps going when Claude ends its turn while a call runs.

To use the loop in your own application, change these things:

* **The tools.** Replace `run_tests` and `list_packages` with your own tools.
* **Slow work.** Give slow work a time limit so that every call ends. Check that the last part can still stop that work, child processes included.
* **Risky steps.** If a tool takes a risky step, such as a deploy or a payment, follow [Handle async tool output safely](https://platform.claude.com/docs/en/agents-and-tools/tool-use/handle-async-tool-output-safely?sdk_languages=ruby).
* **The errors.** If a quick tool fails or a slow tool can’t start, answer the call with a `failed` result. Don’t let the error end the loop. The program would lose Claude’s response and any late results that it was about to send. The calls that those results belong to would stay `running`. Sending the conversation again can then return the [`unexpected tool_use_id` error](https://platform.claude.com/docs/en/agents-and-tools/tool-use/async-tool-errors?sdk_languages=ruby#unexpected-tool-use-id-found-in-tool-result-blocks).
* **Failed requests.** The program’s 10 retries usually take under a minute, or longer if the API says how long to wait. If the last one fails too, or the SDK doesn’t retry the error, the loop ends, and the last part stops the running work. If your work has to outlast that, catch overload and connection errors. Then, send the request again while calls are running, with a delay and a limit.
* **The time limits.** The limit on one wait (in [Declare the tools](https://platform.claude.com/docs/en/agents-and-tools/tool-use/async-tool-loop?sdk_languages=ruby#declare-the-tools)) and the limit after Claude ends its turn (in [Write the loop](https://platform.claude.com/docs/en/agents-and-tools/tool-use/async-tool-loop?sdk_languages=ruby#write-the-loop)) are this program’s choices. Set the second one longer than your slowest tool takes.
* **The output.** The output of `run_tests` begins with the package’s name. In your own tools, repeat what identifies the work, in errors too: see [Answer a call with a running result](https://platform.claude.com/docs/en/agents-and-tools/tool-use/make-tool-calls-async?sdk_languages=ruby#answer-a-call-with-a-running-result).
* **Text from outside.** Real output, such as a test log, can carry text from outside your control: follow [Treat tool output as untrusted](https://platform.claude.com/docs/en/agents-and-tools/tool-use/handle-async-tool-output-safely?sdk_languages=ruby#treat-tool-output-as-untrusted).
* **The results.** If you send progress updates, change the code that waits for and collects results. It handles only calls that finish, so make it handle new output too. Then, change the helper that adds results: follow [After a response that you leave out](https://platform.claude.com/docs/en/agents-and-tools/tool-use/manage-async-tool-calls?sdk_languages=ruby#after-a-response-that-you-leave-out). The helper has to tell a call’s first running result from a progress update, and `status` is the same in both. If the helper skips an update, keep its output and send no request.
* **The user’s messages.** The program sends one message from the user at the start. The helper that adds results expects only results in the last message, and it rebuilds that message. To accept more messages, store the user’s text apart from the results. Have the helper build each `user` message and put the text after the results.
* **Waiting.** Stop waiting when the user sends a message. Do this both in a hold and after Claude ends its turn. [Answer a wait call](https://platform.claude.com/docs/en/agents-and-tools/tool-use/make-tool-calls-async?sdk_languages=ruby#answer-a-wait-call) and [Continue after Claude ends its turn](https://platform.claude.com/docs/en/agents-and-tools/tool-use/make-tool-calls-async?sdk_languages=ruby#continue-after-claude-ends-its-turn) say what to send.
* **The conversation.** To send the conversation again later, save `messages` right after the last part ends the calls, even if the loop failed.

## Next steps

<CardGroup cols={3}>
  <Card title="Parallel tool use" icon="grid" href="https://platform.claude.com/docs/en/agents-and-tools/tool-use/parallel-tool-use?sdk_languages=ruby">
    Handle responses in which Claude calls several tools, some of which can be async.
  </Card>

  <Card title="Handle tool calls" icon="wrench" href="https://platform.claude.com/docs/en/agents-and-tools/tool-use/handle-tool-calls?sdk_languages=ruby">
    Read `tool_use` blocks and format `tool_result` blocks for calls that finish right away.
  </Card>

  <Card title="Stop reasons and fallback" icon="hammer" href="https://platform.claude.com/docs/en/build-with-claude/handling-stop-reasons?sdk_languages=ruby">
    Handle the stop reasons that end the loop early, such as `max_tokens` and `refusal`.
  </Card>
</CardGroup>
