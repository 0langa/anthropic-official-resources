# Draft clinical trial protocols with Claude

See how clinical development teams can use Claude to draft protocols, flag risky endpoints, and trace findings back to their sources.

3 minClaude

Try in ClaudeCopy prompt

![](https://academy.claude.com/assets/v1/thumbnail.light-lbly31hv.png)![](https://academy.claude.com/assets/v1/thumbnail.dark-oe1efi4p.png)

Embedded media: https://www.youtube-nocookie.com/embed/D\_XDZAfQHkg?enablejsapi=1&origin=https%3A%2F%2Facademy.claude.com&rel=0

[Watch on YouTube(opens in new tab)](https://www.youtube.com/watch?v=D_XDZAfQHkg)

*This video is for illustration purposes only.*

## 1. Describe the task[](https://academy.claude.com/use-cases/draft-clinical-trial-protocols-with-claude)

Most of a protocol comes from your company's documents and prior clinical data on the drug. Claude can draft from those files and use similar trials and FDA guidance as references.

Name the drug, the condition and your planned primary endpoint.

Use the Clinical Trial Protocol skill to draft a Phase 2 protocol for [drug] in [condition] from the attached files. Follow our template and save the draft as a Word document.

Our planned primary endpoint is [endpoint]. Before you draft, check it against similar trials and FDA guidance. List any risks and alternatives, and cite your sources. Then wait for me to confirm the endpoint and sample size assumptions.



Open in Claude

## 2. Give Claude context[](https://academy.claude.com/use-cases/draft-clinical-trial-protocols-with-claude)

### Required context[](https://academy.claude.com/use-cases/draft-clinical-trial-protocols-with-claude)

Attach your internal documents on the drug, prior clinical data and all preclinical data, including toxicology. Leave out personal health information. Add your protocol template as a Markdown (.md) file.

Then add the [sample skill(opens in new tab)](https://github.com/anthropics/life-sciences/blob/main/clinical-trial-protocol-skill/README.md) and the Clinical Trials connector, which searches ClinicalTrials.gov. The skill needs [code execution(opens in new tab)](https://support.claude.com/en/articles/12512180-use-skills-in-claude) and [web search(opens in new tab)](https://support.claude.com/en/articles/10684626-enable-and-use-web-search). Review the README section before you use it.

- 

  Clinical Trial Protocol

  Skill

  [Set up](https://academy.claude.com/tutorials/how-to-use-the-clinical-trial-protocol-draft-generation-sample-skill-with-claude)
- 

  Clinical Trials

  Connector

  [Set up](https://academy.claude.com/tutorials/using-the-clinicaltrials-gov-connector-in-claude)

[Browse connectors in Claude](https://claude.ai/customize/connectors)

### Optional context[](https://academy.claude.com/use-cases/draft-clinical-trial-protocols-with-claude)

Add the PubMed connector so Claude can search published studies.

- ![](data:image/svg+xml,%3c?xml%20version='1.0'%20encoding='utf-8'?%3e%3c!--%20PubMed%20book%20mark,%20cropped%20from%20US-NLM-PubMed-Logo.svg%20(public%20domain,%20Wikimedia)%20--%3e%3csvg%20version='1.1'%20xmlns='http://www.w3.org/2000/svg'%20viewBox='48.4%200%2043.7%2043.7'%3e%3cpath%20fill='%23231F1F'%20d='M50.487,2.04v29.034c0,0,11.162-1.299,11.162,9.604V13.201C61.649,2.818,50.487,2.04,50.487,2.04'/%3e%3cpath%20fill='%23AAAAAA'%20d='M55.715,0v25.547c0,0,6.162,1.189,6.162,12.091c0,10.903,0.031-20.283,0.031-26.124%20C61.909,1.132,55.715,0,55.715,0'/%3e%3cpath%20fill='%233978AD'%20d='M62.077,12.941v26.422c0,0,5.359-15.01,27.887,4.328c0-7.008,0.043-24.683,0.043-30.525%20C67.739-3.057,62.077,12.941,62.077,12.941'/%3e%3cpolygon%20fill='%23FFFFFF'%20points='64.2,32.718%2069.192,32.718%2070.805,21.607%2070.856,21.607%2075.286,32.718%2077.284,32.718%2081.918,21.607%2081.969,21.607%2083.377,32.718%2088.399,32.718%2085.477,13.419%2080.485,13.419%2076.336,23.733%2072.418,13.419%2067.477,13.419'/%3e%3c/svg%3e)

  PubMed

  Connector

  [Set up](https://academy.claude.com/tutorials/using-the-pubmed-connector-in-claude)

## 3. What Claude creates[](https://academy.claude.com/use-cases/draft-clinical-trial-protocols-with-claude)

Claude can check your endpoint against similar trials and FDA guidance, then list risks and alternatives.

After you confirm the endpoint and sample size assumptions, Claude can draft the protocol using your company's template.

![The title page and synopsis of a Phase 2 protocol draft](https://academy.claude.com/assets/v1/protocol-draft-eqhjshxw.jpg)

*For illustration purposes only. The company, drug and data are fictional.*

## 4. Follow up prompts[](https://academy.claude.com/use-cases/draft-clinical-trial-protocols-with-claude)

### Compare eligibility criteria[](https://academy.claude.com/use-cases/draft-clinical-trial-protocols-with-claude)

Claude can read each trial's full criteria on ClinicalTrials.gov.

Compare our eligibility criteria with those of the similar trials you found. Show where ours are stricter, and cite each trial's NCT number.



Open in Claude

### Calculate power for a smaller effect[](https://academy.claude.com/use-cases/draft-clinical-trial-protocols-with-claude)

An effect size from a small Phase 1 cohort may be an overestimate.

How does our power change if the effect is smaller than we assumed?



Open in Claude

![Claude shows power of 90%, 77% and 58% for effects of 3.0, 2.5 and 2.0 points](https://academy.claude.com/assets/v1/power-by-effect-size-nl0tg8qa.jpg)

*For illustration purposes only.*

## 5. Tricks, tips, and troubleshooting[](https://academy.claude.com/use-cases/draft-clinical-trial-protocols-with-claude)

### Get the research without a draft[](https://academy.claude.com/use-cases/draft-clinical-trial-protocols-with-claude)

If you haven't chosen a design, ask Claude to use the skill in **Research Only** mode. Claude can summarize its research and suggest a study design. You can continue to a full protocol afterward.

### Ask Claude to link its sources[](https://academy.claude.com/use-cases/draft-clinical-trial-protocols-with-claude)

Ask Claude to link and quote the FDA guidance it uses so you can check the original. Claude may miss relevant documents, so search the [FDA's guidance(opens in new tab)](https://www.fda.gov/regulatory-information/search-fda-guidance-documents) too.

### Have your experts review the draft[](https://academy.claude.com/use-cases/draft-clinical-trial-protocols-with-claude)

The draft is not medical, legal or regulatory advice. Get clinical, regulatory and legal review, and have a biostatistician confirm the sample size.

## 6. Ready to try for yourself?[](https://academy.claude.com/use-cases/draft-clinical-trial-protocols-with-claude)

Attach your files and send the prompt with your own drug, condition and endpoint.

Use the Clinical Trial Protocol skill to draft a Phase 2 protocol for [drug] in [condition] from the attached files. Follow our template and save the draft as a Word document.

Our planned primary endpoint is [endpoint]. Before you draft, check it against similar trials and FDA guidance. List any risks and alternatives, and cite your sources. Then wait for me to confirm the endpoint and sample size assumptions.

Try in Claude

Was this helpful?
