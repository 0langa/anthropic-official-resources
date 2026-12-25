Lesson 1 of 66 · Claude on Google CloudAccessing the API



**This course is retiring soon.**If you’re just starting, we recommend a newer course.Pass its quizzes before it retires to earn the badge.Your badge will stay valid.

See newer courses



# Accessing the API

Lesson 13 min

Sign in to save your progressYou can keep reading without an account, but completed lessons won’t be saved.

Not now[Sign in](https://academy.claude.com/login?returnTo=%2Fcourses%2Fclaude-with-google-cloud-s-vertex-ai%2Faccessing-the-api)

Embedded media: https://www.youtube-nocookie.com/embed/Q6cskbxEQFs?enablejsapi=1&origin=https%3A%2F%2Facademy.claude.com&rel=0

[Watch on YouTube(opens in new tab)](https://www.youtube.com/watch?v=Q6cskbxEQFs)

When building applications with Claude, understanding the complete request lifecycle helps you architect better systems and debug issues more effectively. Let's walk through what happens when a user sends a message to your AI-powered chat application.

![Chat window with a message from "You" reading "What is quantum computing?", a blank input box and a Send button.](https://academy.claude.com/assets/media/2a8244ea430c62fdba1dc04c5a8be19c3521ef69da5867972b57cffa5330668a.png)

## The Complete Request Flow[](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/accessing-the-api)

The journey from user input to AI response involves five distinct steps: Request to Server, Request to Vertex, Model Processing, Response to Server, and Response to Client. Each step plays a crucial role in delivering that "magical" response users expect.

![Request to Server stage: a web or mobile app sends "What is quantum computing?" to your server, not directly to Vertex.](https://academy.claude.com/assets/media/43789ae1571d4b4e2e9dc427f6e91932024bc7ab14ace57c53e085e1255c21bc.png)

## Why You Need a Server[](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/accessing-the-api)

Never make API requests directly from client-side code. Here's why:

- API requests require secret credentials that must stay secure
- Exposing credentials in client code makes them visible to anyone
- Your server acts as a secure intermediary between your app and Vertex

Always route requests through your own server that you control and secure.

## Making the API Request[](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/accessing-the-api)

Your server communicates with Vertex using either Anthropic's SDKs or Google's official Vertex SDKs. Anthropic provides official SDKs for Python, TypeScript, Go, and Ruby.

![Request to Vertex stage: your server's Anthropic SDK, or a plain HTTP request, sends the fields listed below to Vertex.](https://academy.claude.com/assets/media/5093c29c69228f0566456850e9e08e18348e997f3985608544d5838a6ee60693.png)

Every request must include these key fields:

- **Google Cloud Credentials** - Authorize your request on Google Cloud
- **Model** - Name of the specific model to use
- **Messages** - List containing the user's input text
- **Max Tokens** - Limits how many tokens the model can generate

The user's input gets placed inside a "user" message, which then goes into a list of messages sent to the API.

## Inside Claude: Text Generation Process[](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/accessing-the-api)

Once Vertex receives your request, Claude processes it through four stages: Tokenization, Embedding, Contextualization, and Generation.

![Tokenization: the input "What is quantum computing?" split into tokens "What", "is", "quantum", "computing", "?".](https://academy.claude.com/assets/media/69ce6a422e611bb0cad6d36aead21b04cc7f0f0c50641c2fecf3e11c441c6a57.png)

### Tokenization[](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/accessing-the-api)

Claude first breaks down the input text into smaller chunks called tokens. These can be whole words, parts of words, spaces, or symbols. For simplicity, think of each word as one token.

### Embedding[](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/accessing-the-api)

Each token gets converted into an embedding - a long list of numbers that represents all possible meanings of that word. Think of embeddings as number-based definitions.

![Embedding step: tokens "What", "is", "quantum", "computing" and "?" each map to a column of decimals such as -0.34, 0.87.](https://academy.claude.com/assets/media/29e3767c2c97dccb20530cfa0094321b1b7db82c564fe49176669852bcc58a8d.png)

### Contextualization[](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/accessing-the-api)

Since words can have multiple meanings, Claude uses context to determine the right interpretation. The word "quantum" could refer to physics, computing, or just mean "very small" - context from surrounding words clarifies the intended meaning.

![Four meanings branch from "quantum", including a discrete, indivisible unit of a physical quantity, from Latin "quantus".](https://academy.claude.com/assets/media/071c8391eaa772ac2e40d85f6f4c1f576ef00549da6a56ab93cf5fe87d571d03.png)

During contextualization, each embedding gets adjusted based on its neighbors, highlighting the meaning that makes most sense given the context.

![Contextualization highlighted among Claude's four stages, with curved lines linking five columns of embedding numbers.](https://academy.claude.com/assets/media/4039dc65298ec6f64f6a640528c0c913d214c71cf2c9d058835f49756f788fbe.png)

### Generation[](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/accessing-the-api)

The contextualized embeddings pass through an output layer that produces probabilities for each possible next word. Claude doesn't always pick the highest probability word - it uses a mix of probability and randomness to create more natural, varied responses.

![Next-word probabilities from the output layer: 30% "Quantum", 23% "Great", 19% "Are", 10% "What", 10% "This" and 8% "To".](https://academy.claude.com/assets/media/0fbdaf6f0b6335656798e98ae0483007af16163aa2c31b42f7bdbe50bfe568ce.png)

After selecting a word, Claude adds it to the sequence and repeats the entire process for the next word.

## When Generation Stops[](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/accessing-the-api)

After generating each token, Claude checks several conditions to decide whether to continue:

![Output tokens "Quantum mechanics is a form of computing." then an end-of-sequence token, with the three stop checks below.](https://academy.claude.com/assets/media/50b0a7c628d398ab94c2517b42f5f570ab8f0ab2591dc53adfeefca85b2ca1b9.png)

- **Max tokens reached** - Has it hit the limit you specified?
- **Natural ending** - Did it generate an end-of-sequence token?
- **Stop sequence** - Did it encounter a predefined stop phrase?

The end-of-sequence token is a special signal (not visible text) that Claude uses to indicate it has reached a natural conclusion.

## The Response[](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/accessing-the-api)

Once generation completes, Vertex sends a response back to your server containing:

![Vertex sends the response back to the Anthropic SDK on your server, with the output text placed into an "assistant" message.](https://academy.claude.com/assets/media/69c1e66a21bcdc01892e5180df4b99cc5696b97a64ca7efc9e663d62d2d0b2f1.png)

- **Message** - The generated text
- **Usage** - Count of input and output tokens
- **Stop Reason** - Why the model stopped generating

Your server then forwards the generated text to your client application, where it appears in the chat interface.

!["Generated text" arrow from Your Server to the Web or Mobile App, where the AI reply to "Define quantum computing" appears.](https://academy.claude.com/assets/media/95913acc6c7e9c4e29a0dfb69d9ae9c40a12668250054e8a9c854cd126e8d09d.png)

## The Complete Picture[](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/accessing-the-api)

This entire process - from user input through tokenization, embedding, contextualization, generation, and back to the user - happens in seconds. Understanding this flow helps you build more robust applications and troubleshoot issues when they arise.

![A web or mobile app sends "What is quantum computing?" to your server, whose Anthropic SDK requests Vertex and gets a reply.](https://academy.claude.com/assets/media/bce56c24f2cbadc616690f966a1b374838ccd07307ca311feea4e915319e20e5.png)

The key takeaway: always use a server as an intermediary, understand that text generation is an iterative process, and pay attention to the response metadata to monitor usage and understand model behavior.

Was this helpful?
