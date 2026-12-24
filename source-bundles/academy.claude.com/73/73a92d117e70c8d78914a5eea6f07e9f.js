import{n as e,r as t}from"../../../../react-m2eh7lvh.js";var n=t();function r(t){let r={code:"code",h2:"h2",h3:"h3",img:"img",li:"li",p:"p",pre:"pre",strong:"strong",ul:"ul",...e(),...t.components},{LessonDownloads:i,Video:o}=r;return i||a("LessonDownloads",!0),o||a("Video",!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(o,{youtubeId:"mZSdc4XWI6w",title:"Model based grading"}),`
`,(0,n.jsxs)(r.p,{children:["Download ",(0,n.jsx)(r.code,{children:"notebooks.zip"})," from the Downloads section at the end of this lesson, and unzip it. Put ",(0,n.jsx)(r.code,{children:"001_prompt_evals_grader.ipynb"})," in the same folder as your ",(0,n.jsx)(r.code,{children:".env"})," file."]}),`
`,(0,n.jsxs)(r.p,{children:["The notebook needs an older version of the Anthropic Python SDK. To install that version, run ",(0,n.jsx)(r.code,{children:'%pip install "anthropic<1" python-dotenv'})," in a new cell, then restart the notebook's kernel."]}),`
`,(0,n.jsx)(r.p,{children:"When building prompt evaluation workflows, grading systems provide objective signals about output quality. A grader takes model output and returns some kind of measurable feedback - typically a number between 1 and 10, where 10 represents high quality and 1 represents poor quality."}),`
`,(0,n.jsx)(r.h2,{id:"types-of-graders",children:"Types of Graders"}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.img,{src:"./4ddd6988ba49.png",alt:"Code, model and human graders compared; model and human graders can also compare two versions of an output, described below."})}),`
`,(0,n.jsx)(r.p,{children:"There are three main approaches to grading model outputs:"}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"Code graders"})," - Programmatically evaluate outputs using custom logic"]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"Model graders"})," - Use another AI model to assess the quality"]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"Human graders"})," - Have people manually review and score outputs"]}),`
`]}),`
`,(0,n.jsx)(r.h3,{id:"code-graders",children:"Code Graders"}),`
`,(0,n.jsx)(r.p,{children:"Code graders let you implement any programmatic check you can imagine. Common uses include:"}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsx)(r.li,{children:"Checking output length"}),`
`,(0,n.jsx)(r.li,{children:"Verifying output does/doesn't have certain words"}),`
`,(0,n.jsx)(r.li,{children:"Syntax validation for JSON, Python, or regex"}),`
`,(0,n.jsx)(r.li,{children:"Readability scores"}),`
`]}),`
`,(0,n.jsx)(r.p,{children:"The only requirement is that your code returns some usable signal - usually a number between 1 and 10."}),`
`,(0,n.jsx)(r.h3,{id:"model-graders",children:"Model Graders"}),`
`,(0,n.jsx)(r.p,{children:"Model graders feed your original output into another API call for evaluation. This approach offers tremendous flexibility for assessing:"}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsx)(r.li,{children:"Response quality"}),`
`,(0,n.jsx)(r.li,{children:"Quality of instruction following"}),`
`,(0,n.jsx)(r.li,{children:"Completeness"}),`
`,(0,n.jsx)(r.li,{children:"Helpfulness"}),`
`,(0,n.jsx)(r.li,{children:"Safety"}),`
`]}),`
`,(0,n.jsx)(r.h3,{id:"human-graders",children:"Human Graders"}),`
`,(0,n.jsx)(r.p,{children:"Human graders provide the most flexibility but are time-consuming and tedious. They're useful for evaluating:"}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsx)(r.li,{children:"General response quality"}),`
`,(0,n.jsx)(r.li,{children:"Comprehensiveness"}),`
`,(0,n.jsx)(r.li,{children:"Depth"}),`
`,(0,n.jsx)(r.li,{children:"Conciseness"}),`
`,(0,n.jsx)(r.li,{children:"Relevance"}),`
`]}),`
`,(0,n.jsx)(r.h2,{id:"defining-evaluation-criteria",children:"Defining Evaluation Criteria"}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.img,{src:"./73dbc7e22915.png",alt:'"How will we know if our prompt is producing good outputs?" answered by the three criteria described below.'})}),`
`,(0,n.jsx)(r.p,{children:"Before implementing any grader, you need clear evaluation criteria. For a code generation prompt, you might focus on:"}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"Format"})," - Should return only Python, JSON, or Regex without explanation"]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"Valid Syntax"})," - Produced code should have valid syntax"]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"Task Following"})," - Response should directly address the user's task with accurate code"]}),`
`]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.img,{src:"./f105fac52c91.png",alt:'"Format" and "Valid Syntax" are grouped under a code grader and "Task Following" under a model grader, as explained below.'})}),`
`,(0,n.jsx)(r.p,{children:"The first two criteria work well with code graders, while task following is better suited for model graders due to their flexibility."}),`
`,(0,n.jsx)(r.h2,{id:"implementing-a-model-grader",children:"Implementing a Model Grader"}),`
`,(0,n.jsx)(r.p,{children:"Here's how to build a model grader function:"}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsx)(r.code,{className:"language-python",children:`def grade_by_model(test_case, output):
    # Create evaluation prompt
    eval_prompt = f"""
    You are an expert code reviewer. Evaluate this AI-generated solution.
    
    Task: {test_case["task"]}
    Solution: {output}
    
    Provide your evaluation as a structured JSON object with:
    - "strengths": An array of 1-3 key strengths
    - "weaknesses": An array of 1-3 key areas for improvement  
    - "reasoning": A concise explanation of your assessment
    - "score": A number between 1-10
    """
    
    messages = []
    add_user_message(messages, eval_prompt)
    add_assistant_message(messages, "\`\`\`json")

    eval_text = chat(messages, stop_sequences=["\`\`\`"])
    return json.loads(eval_text)
`})}),`
`,(0,n.jsx)(r.p,{children:"The key insight is asking for strengths, weaknesses, and reasoning alongside the score. Without this context, models tend to default to middling scores around 6."}),`
`,(0,n.jsx)(r.h2,{id:"integrating-grading-into-your-workflow",children:"Integrating Grading into Your Workflow"}),`
`,(0,n.jsx)(r.p,{children:"Update your test case runner to call the grader:"}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsx)(r.code,{className:"language-python",children:`def run_test_case(test_case):
    output = run_prompt(test_case)

    # Grade the output
    model_grade = grade_by_model(test_case, output)
    score = model_grade["score"]
    reasoning = model_grade["reasoning"]

    return {
        "output": output,
        "test_case": test_case,
        "score": score,
        "reasoning": reasoning
    }
`})}),`
`,(0,n.jsx)(r.p,{children:"Finally, calculate an average score across all test cases:"}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsx)(r.code,{className:"language-python",children:`from statistics import mean

def run_eval(dataset):
    results = []

    for test_case in dataset:
        result = run_test_case(test_case)
        results.append(result)

    average_score = mean([result["score"] for result in results])
    print(f"Average score: {average_score}")

    return results
`})}),`
`,(0,n.jsx)(r.p,{children:"This gives you an objective metric to track as you iterate on your prompt. While model graders can be somewhat capricious, they provide a consistent baseline for measuring improvements."}),`
`,(0,n.jsx)(i,{})]})}function i(t={}){let{wrapper:i}={...e(),...t.components};return i?(0,n.jsx)(i,{...t,children:(0,n.jsx)(r,{...t})}):r(t)}function a(e,t){throw Error("Expected "+(t?"component":"object")+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}i.uses=["LessonDownloads","Video"];export{i as default};