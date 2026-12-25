Lesson 13 of 65 · Claude with Amazon BedrockRunning the eval



**This course is retiring soon.**If you’re just starting, we recommend a newer course.Pass its quizzes before it retires to earn the badge.Your badge will stay valid.

See newer courses



# Running the eval

Lesson 1315 min

Sign in to save your progressYou can keep reading without an account, but completed lessons won’t be saved.

Not now[Sign in](https://academy.claude.com/login?returnTo=%2Fcourses%2Fclaude-with-amazon-bedrock%2Frunning-the-eval)

Embedded media: https://www.youtube-nocookie.com/embed/w6YN6IPHio8?enablejsapi=1&origin=https%3A%2F%2Facademy.claude.com&rel=0

[Watch on YouTube(opens in new tab)](https://www.youtube.com/watch?v=w6YN6IPHio8)

Now that we have our evaluation dataset ready, it's time to build the core evaluation pipeline. This involves taking each test case, merging it with our prompt, feeding it to Claude, and then grading the results.

![A prompt with a question placeholder, three test questions such as "What's 2+2?", and Claude's replies such as "2 + 2 = 4".](https://academy.claude.com/assets/media/64d40e95dac4305cfdda9bfc6ab60eee60d2528ac46b4b6674818d9311b900e3.png)

The evaluation process follows a clear workflow: we take our dataset of test cases, combine each one with our prompt template, send it to Claude for processing, and then evaluate the output using a grader system.

## Building the Core Functions[](https://academy.claude.com/courses/claude-with-amazon-bedrock/running-the-eval)

The evaluation pipeline consists of three main functions, each with a specific responsibility. Let's start with the simplest one - the function that handles individual prompt execution.

## The run\_prompt Function[](https://academy.claude.com/courses/claude-with-amazon-bedrock/running-the-eval)

This function takes a test case and merges it with our prompt template:

python

```
def run_prompt(test_case):
    """Merges the prompt and test case input, then returns the result"""
    prompt = f"""
Please solve the following task:

{test_case["task"]}
"""
    
    messages = []
    add_user_message(messages, prompt)
    output = chat(messages)
    return output
```

Right now, we're keeping the prompt extremely simple. We're not including any formatting instructions, which means Claude will likely return more verbose output than we need. We'll refine this later as we iterate on our evaluation process.

## The run\_test\_case Function[](https://academy.claude.com/courses/claude-with-amazon-bedrock/running-the-eval)

This function orchestrates running a single test case and grading the result:

python

```
def run_test_case(test_case):
    """Calls run_prompt, then grades the result"""
    output = run_prompt(test_case)
    
    # TODO - Grading
    score = 10
    
    return {
        "output": output,
        "test_case": test_case,
        "score": score
    }
```

For now, we're using a hardcoded score of 10. The grading logic is where we'll spend significant time in upcoming sections, but this placeholder lets us test the overall pipeline structure.

## The run\_eval Function[](https://academy.claude.com/courses/claude-with-amazon-bedrock/running-the-eval)

This is the main orchestrator that processes the entire dataset:

python

```
def run_eval(dataset):
    """Loads the dataset and calls run_test_case with each case"""
    results = []
    
    for test_case in dataset:
        result = run_test_case(test_case)
        results.append(result)
    
    return results
```

This function loops through every test case in our dataset, processes each one, and collects all the results into a single list.

## Running the Evaluation[](https://academy.claude.com/courses/claude-with-amazon-bedrock/running-the-eval)

To execute our evaluation pipeline, we load the dataset and call our main function:

python

```
with open("dataset.json", "r") as f:
    dataset = json.load(f)

results = run_eval(dataset)
```

The first time you run this, expect it to take some time - even with Claude Haiku, processing a full dataset can take 30+ seconds. We'll cover optimization techniques later, but for now, patience is key.

## Examining the Results[](https://academy.claude.com/courses/claude-with-amazon-bedrock/running-the-eval)

Once the evaluation completes, you can inspect the results with formatted JSON output:

python

```
print(json.dumps(results, indent=2))
```

![A prompt with a question placeholder, three test questions such as "What's 2+2?", and Claude's replies such as "2 + 2 = 4".](https://academy.claude.com/assets/media/732c8965fceec81fbac30b178226d8a7d9567b0aed4572d2f277e63301663aa3.png)

The results structure contains an array of objects, where each object represents one test case execution. You'll see the Claude output (which tends to be quite verbose without formatting constraints), the original test case definition, and the score.

![Grader stage of the eval pipeline highlighted: the three question and answer pairs go into a grader, scored 10, 4 and 9.](https://academy.claude.com/assets/media/540a756ccda5e09456278d435f4a92449606bb5a96b40737918a11a25c3311c4.png)

## What We've Accomplished[](https://academy.claude.com/courses/claude-with-amazon-bedrock/running-the-eval)

At this point, we've successfully implemented the core evaluation pipeline. We can:

- Take test cases from our dataset
- Merge them with prompt templates
- Get responses from Claude
- Collect and organize all the results

The missing piece is intelligent grading - right now we're just assigning a fixed score to every response. The next step is building graders that can actually evaluate whether Claude's outputs are correct, which is where the real sophistication of evaluation systems comes into play.

This pipeline structure might seem simple, but it represents the foundation that most AI evaluation systems are built on. The complexity comes in the grading logic and prompt optimization, not in the basic orchestration of running tests.

Was this helpful?
