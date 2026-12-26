Lesson 47 of 66 · Claude on Google CloudRules of prompt caching



**This course is retiring soon.**If you’re just starting, we recommend a newer course.Pass its quizzes before it retires to earn the badge.Your badge will stay valid.

See newer courses



# Rules of prompt caching

Lesson 477 min

Sign in to save your progressYou can keep reading without an account, but completed lessons won’t be saved.

Not now[Sign in](https://academy.claude.com/login?returnTo=%2Fcourses%2Fclaude-with-google-cloud-s-vertex-ai%2Frules-of-prompt-caching)

Embedded media: https://www.youtube-nocookie.com/embed/z8rfsTT3qow?enablejsapi=1&origin=https%3A%2F%2Facademy.claude.com&rel=0

[Watch on YouTube(opens in new tab)](https://www.youtube.com/watch?v=z8rfsTT3qow)

Prompt caching in Claude works by storing the computational work done on messages so it can be reused in follow-up requests. This makes requests that use cached content both cheaper and faster to execute.

![Claude writes the work done on the prompt "Please summarize this" to the cache, then reads it on the follow-up request.](https://academy.claude.com/assets/media/8d1b4733699fd5da71578c905364b67e3195daa0b2911db411b5ebdcd5bfc7c9.png)

The process follows a simple pattern: your initial request will write to the cache, and follow-up requests can read from the cache. The cache lives for 5 minutes, so this feature is only useful if you're repeatedly sending the same content - but this happens extremely frequently in real applications.

## Cache Breakpoints[](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/rules-of-prompt-caching)

Work done on messages is not cached automatically. We have to manually add a 'cache breakpoint' to a block. Work done for everything before the breakpoint will be cached, and the cache will only be used on follow-up requests if the content up to and including the breakpoint is identical.

![A user message text block holding a long prompt, with its "cache_control" type "ephemeral" labeled the cache breakpoint.](https://academy.claude.com/assets/media/906762a605b648e4263d0c6e4c3238d2094c73e8ac5eae76aa9e62e4fd720420.png)

When you need to add cache breakpoints, you must use the longhand form for writing text blocks instead of the shorthand. Here's the difference:

python

```
# Shorthand - can't add cache breakpoints
user_message = {
  "role": "user",
  "content": "Hi there!"
}

# Longhand - required for cache breakpoints
user_message = {
  "role": "user", 
  "content": [
    {
      "type": "text",
      "text": "Hi there!",
      "cache_control": {
        "type": "ephemeral"
      }
    }
  ]
}
```

## How Cache Breakpoints Work[](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/rules-of-prompt-caching)

Cache breakpoints span messages and can cache assistant messages too. When you place a breakpoint, everything up to that point gets cached. Remember, content must be identical to use the cache!

![Work done in Claude for each of four text blocks, with the dotted breakpoint line after the first and the Cache box empty.](https://academy.claude.com/assets/media/f26074e6edace5f7a8f23c55ee4cb6a33a5facf59a5f282bacb56e1d7b02fafa.png)

In a follow-up request, Claude reads the previously processed work from the cache instead of reprocessing it:

![Claude reads cached work for three blocks of a follow-up request whose last block "Focus the summary on" has the breakpoint.](https://academy.claude.com/assets/media/98248c8f00b28be277042501f40d864c9d14092cd7b0fe29267526cb76010b26.png)

## Breakpoint Location[](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/rules-of-prompt-caching)

You're not restricted to text blocks! You can add cache breakpoints to system prompts and tool definitions. These are actually the most common caching opportunities since they rarely change between requests.

python

```
# Tool definitions with cache breakpoint
tools = [
  add_duration_to_datetime_schema,
  get_current_datetime_schema,
  {
    "name": "set_reminder",
    "description": "Sets a reminder...",
    "input_schema": { ... },
    "cache_control": {"type": "ephemeral"}
  }
]

# System prompt with cache breakpoint  
system = [
  {
    "type": "text",
    "text": "You are a senior software...",
    "cache_control": {"type": "ephemeral"}
  }
]
```

## Cache Ordering[](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/rules-of-prompt-caching)

Behind the scenes, tools, system prompts, and messages get joined together in that specific order when fed into Claude. This affects how your cache breakpoints work.

![In both requests the cache breakpoint is on Tool 3, before system prompt and messages; Request 2's assistant message changed.](https://academy.claude.com/assets/media/4375507b36ee06a44d5b11844e9591dd7d995a79396779530f5e48859c63b436.png)

You can add up to four cache breakpoints total. If you place a breakpoint on your last tool, everything up to that tool gets cached, but the system prompt and messages won't be. This gives you fine-grained control over what gets cached based on what changes in your application.

## Minimum Content Length[](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/rules-of-prompt-caching)

There's a minimum length for caching, and it depends on the model. For Claude Haiku 4.5, the model this course uses, content must be at least 4,096 tokens long to be cached. This is the sum of all messages and blocks you're trying to cache, not individual blocks.

A message like "Hi there!" is far too short to be cached, but a genuinely long prompt reaches the minimum. Content under the minimum is simply processed without caching, and no error comes back. To tell, look at the response's usage: `cache_creation_input_tokens` and `cache_read_input_tokens` will both be 0.

The key to effective prompt caching is identifying the parts of your requests that stay consistent - usually your system prompts and tool definitions - and placing breakpoints strategically to maximize cache hits while minimizing reprocessing.

Was this helpful?
