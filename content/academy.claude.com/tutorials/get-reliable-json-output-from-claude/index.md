# Get reliable JSON output from Claude

Tell Claude exactly what JSON you need, and check that Claude finished writing it.

8 minClaude Platform

![](https://academy.claude.com/assets/v1/thumbnail.dark-i892kb8s.png)![](https://academy.claude.com/assets/v1/thumbnail.dark-i892kb8s.png)

When you ask for JSON in a prompt, Claude might use different field names from one reply to the next. But your app needs the same fields every time.

For example, a company that manages apartments has an app where tenants report problems. A tenant writes, "I'm in apartment 4B, and the pipe under my kitchen sink is leaking." The app asks Claude to turn the tenant's message into a repair ticket:

json

```
{
  "unit": "4B",
  "trade": "plumbing",
  "urgent": true,
  "summary": "The pipe under the kitchen sink is leaking."
}
```

The app then reads the ticket and sends a plumber to apartment 4B. To help each tenant, the app needs these four fields in every ticket.

**To get the same fields every time, list the fields in a JSON schema, and send the schema with your request. Then check that Claude finished the reply.**

## Write a JSON schema[](https://academy.claude.com/tutorials/get-reliable-json-output-from-claude)

A JSON schema lists the fields that you want from Claude and the type of value that goes in each field, such as text or a number. **Include only the fields that your app needs**, because extra fields make Claude's replies slower and more expensive.

For example, the repair app needs four fields in each ticket:

- **`unit`:** the apartment that needs a repair
- **`trade`:** the kind of worker to send
- **`urgent`:** whether the worker needs to come right away
- **`summary`:** a short description of the problem

Here's the JSON schema for a repair ticket:

python

```
TICKET_SCHEMA = {
    "type": "object",
    "properties": {
        "unit": {"type": "string"},
        "trade": {
            "type": "string",
            "enum": ["plumbing", "electrical", "heating", "other"],
        },
        "urgent": {"type": "boolean"},
        "summary": {"type": "string"},
    },
    "required": ["unit", "trade", "urgent", "summary"],
    "additionalProperties": False,
}
```

The schema has three main parts:

- **`properties`** lists each field and its type. For example, `urgent` is a Boolean, so the value is always true or false. For `trade`, the `enum` list gives the values that Claude can choose from. Claude might change a value's capitalization, so your app should ignore capitalization when it reads the value.
- **`required`** lists the fields that every ticket must include.
- **`additionalProperties`** is set to `False` so that Claude doesn't add other fields. The API requires this setting.



**If some information might be missing, let the field be `null`.** For example, a tenant might forget to give an apartment number. If you change `unit` to `{"type": ["string", "null"]}`, Claude can write `null`, and then your app can ask the tenant for the number. Otherwise, Claude has to write something for `unit` and might guess.

## Send the schema with your request[](https://academy.claude.com/tutorials/get-reliable-json-output-from-claude)

**To send your JSON schema to Claude, add the schema to `output_config` in your request.** With Claude Opus 5, the finished reply then follows the schema. This feature of the Claude API is called [structured outputs(opens in new tab)](https://platform.claude.com/docs/en/build-with-claude/structured-outputs).

For example, here's how the repair app sends Claude a tenant's message and the schema:

python

```
import anthropic

client = anthropic.Anthropic()


def ask_claude(message, max_tokens):
    return client.messages.create(
        model="claude-opus-5",
        max_tokens=max_tokens,
        messages=[{
            "role": "user",
            "content": f"Write a repair ticket for this message: {message}",
        }],
        output_config={  # send the schema
            "format": {"type": "json_schema", "schema": TICKET_SCHEMA}
        },
    )
```

The prompt doesn't need to list the fields, because the schema already does.



**If you've been using prefill to get JSON, use a JSON schema instead.** With prefill, you write the start of Claude's reply, and Claude continues from there. Prefill doesn't work with structured outputs. On Claude 4.6 and later models, any request with prefill returns a 400 error.

Quick check

A calendar app asks Claude to find the name and date of an event in an email. The app needs fields called `name` and `date`, but Claude sometimes calls the first field `title`. How can the app's developers get the same fields every time?

Add an example of the JSON to the prompt  Send Claude a JSON schema that requires both fields  Make the app look for `title`, too

## Check that Claude finished the reply[](https://academy.claude.com/tutorials/get-reliable-json-output-from-claude)

Even with a JSON schema, Claude might stop before the JSON is complete. And on [models later than Claude 5.5(opens in new tab)](https://platform.claude.com/docs/en/build-with-claude/structured-outputs/later-models), the reply might not follow the schema. **Before your app uses the JSON, check [`stop_reason`(opens in new tab)](https://platform.claude.com/docs/en/build-with-claude/handling-stop-reasons) in the API response.** The `stop_reason` value tells you why Claude stopped, so your app can catch both problems:

<table class="w-full text-body"><thead><tr><th class="border-b border-strong p-sm text-left font-medium"><code class="cds-inline-code">stop_reason</code></th><th class="border-b border-strong p-sm text-left font-medium">What it means</th><th class="border-b border-strong p-sm text-left font-medium">What to do</th></tr></thead><tbody><tr><td class="border-b p-sm"><code class="cds-inline-code">end_turn</code></td><td class="border-b p-sm">Claude finished the reply</td><td class="border-b p-sm">Use the JSON</td></tr><tr><td class="border-b p-sm"><code class="cds-inline-code">max_tokens</code></td><td class="border-b p-sm">Claude reached the <code class="cds-inline-code">max_tokens</code> limit in your request</td><td class="border-b p-sm">Try again with a higher limit</td></tr><tr><td class="border-b p-sm"><code class="cds-inline-code">refusal</code></td><td class="border-b p-sm">Claude declined to reply</td><td class="border-b p-sm">Have a person handle the request</td></tr><tr><td class="border-b p-sm"><code class="cds-inline-code">schema_<wbr class="sm:hidden"/>enforcement_<wbr class="sm:hidden"/>failed</code></td><td class="border-b p-sm">Claude's reply didn't follow the schema</td><td class="border-b p-sm">Try again once, or have a person handle the request</td></tr><tr><td class="border-b p-sm">Any other value</td><td class="border-b p-sm">Claude stopped for another reason</td><td class="border-b p-sm">Don't use the JSON</td></tr></tbody></table>

For example, the `max_tokens` value in your request limits how much Claude can think and write. If Claude reaches the limit in the middle of a repair ticket, the ticket gets cut off:

plaintext

```
{
  "unit": "4B",
  "trade": "plumbing",
  "urgent": true,
  "summary": "The pipe under the
```

The API doesn't return an error when a reply gets cut off, so your app needs to check `stop_reason` every time. Here's how the repair app checks:

python

```
import json


def handle_message(message):
    response = ask_claude(message, max_tokens=4000)
    if response.stop_reason == "max_tokens":  # cut off, so try again
        response = ask_claude(message, max_tokens=16000)

    if response.stop_reason == "end_turn":  # finished, so use the JSON
        text = next(b.text for b in response.content if b.type == "text")
        send_worker(json.loads(text))
    else:  # anything else, so ask a person
        send_to_manager(message)
```

If Claude finished the ticket, the app sends a worker. If the ticket is cut off twice or Claude stops for any other reason, the app sends the tenant's message to the building's manager.

The code above doesn't handle API errors, such as a rate limit error. In your own app, [handle those errors(opens in new tab)](https://platform.claude.com/docs/en/api/handle-errors) too, so that no message gets lost.

A finished ticket can still have a wrong detail, such as the wrong apartment. So before the app sends a worker, it should check that the tenant lives in the apartment on the ticket.

Explorer: choose how Claude's reply ends, then compare an app that checks stop\_reason with one that doesn't. The check lets an app recover when Claude gets cut off or declines.

See why your app should check `stop_reason`

A tenant sends a message about a leak, and two apps each ask Claude to write a repair ticket. One app checks `stop_reason`, which says why Claude stopped writing. The other app doesn't.

1. 1Choose how Claude's reply ends

   FinishedCut offDeclined
2. 2See what Claude sends both apps

   stop\_reason: **"max\_tokens"**

   ```
   {
     "unit": "4B",
     "trade": "plumbing",
     "urgent": true,
     "summary": "The pipe under the kitchen sink is leaking."
   }
   ```

   ```
   {
     "unit": "4B",
     "trade": "plumbing",
     "urgent": true,
     "summary": "The pipe under the cut off here
   ```
3. 3Compare what the apps do

   App that doesn't check `stop_reason`

   

   Sends a plumber

   The ticket is complete, so the app can use it.

   

   Stops with an error

   The app tries to use the ticket, but there isn't one, so nobody fixes the leak.

   

   Stops with an error

   The app tries to use the ticket, but it's incomplete, so nobody fixes the leak.

   App that checks `stop_reason`

   

   Sends a plumber

   The app sees `end_turn`, so it uses the ticket.

   

   Asks a person for help

   The app sees `refusal`, so it sends the tenant's message to the building's manager, who sends a plumber.

   

   Asks Claude again

   The app sees `max_tokens`, so it raises the limit on how much Claude can write. Claude then writes a complete ticket, and the app sends a plumber.

   Both apps help the tenant.

   Only the app that checks `stop_reason` helps the tenant.

## Try it in your own app[](https://academy.claude.com/tutorials/get-reliable-json-output-from-claude)

Choose a request in your own app that needs JSON from Claude. Then follow these steps:

1. Write a JSON schema with the fields that your app needs.
2. Add the schema to `output_config` in your request.
3. Check `stop_reason` before your app uses the JSON. If the reply was cut off, try again with a higher limit.
4. Test your code by setting `max_tokens` to 20 in your first request. Claude's reply should get cut off, and then your app should try again.
5. Change `max_tokens` back.

Was this helpful?
