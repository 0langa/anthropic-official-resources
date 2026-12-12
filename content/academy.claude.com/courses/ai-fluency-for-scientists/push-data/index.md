Lesson 34 of 40 · AI Fluency for Scientists (beta)Push the data capabilities: bring your data together

# Push the data capabilities: bring your data together

Lesson 343 min

Sign in to save your progressYou can keep reading without an account, but completed lessons won’t be saved.

Not now[Sign in](https://academy.claude.com/login?returnTo=%2Fcourses%2Fai-fluency-for-scientists%2Fpush-data)

One way AI can transform your work is with **data**. It can reconcile different kinds of data, handle huge amounts of it, and work with data that is unorganized, unclean or qualitative.

Many research questions span data that is kept in separate places. Joining it by hand is possible but slow, so those questions often go unanswered.

In this exercise you will give Claude two very different open datasets and ask it to bring them together. Then you will ask what data you should collect next.

## Try it in Claude[](https://academy.claude.com/courses/ai-fluency-for-scientists/push-data)

The two datasets describe the same protein and have little else in common:

- **A 3D structure.** The positions of the atoms in human hemoglobin, measured by X-ray crystallography. It is mostly coordinates.
- **Written notes on genetic variants.** A curated record of the variants found in one of hemoglobin’s two kinds of chain, summarized from published papers. It is mostly text.

1. Download both files: [the 3D structure from the Protein Data Bank(opens in new tab)](https://files.rcsb.org/download/4HHB.pdb) and [the notes on variants from UniProt(opens in new tab)](https://rest.uniprot.org/uniprotkb/P68871.txt). If one opens as text in your browser, save the page as a file.



Sources: RCSB Protein Data Bank, [public domain (CC0)(opens in new tab)](https://www.wwpdb.org/about/usage-policies). UniProt, [CC BY 4.0, credit required(opens in new tab)](https://www.uniprot.org/help/license).

2. Go to your course chat and attach both files. Ask Claude to bring them together.

Send with the two files:

Here are two very different datasets about human hemoglobin: its 3D structure, and notes on the known variants of its beta chain.

Bring them together. Read the note on each variant, group the variants by the effect it describes, and show them on a 3D structure that I can rotate and click. Then tell me what pattern appears that I couldn't see in either dataset alone.

Copy prompt



**Claude can sometimes get the files for you.** To try, paste the two download links into the chat. Some accounts block this. If yours does, attach the files.

3. Explore what Claude made. Then check one variant: find the sickle cell variant and click it. The two datasets number their positions differently, so it is position 7 in the notes and position 6 in the structure. See whether Claude noticed.
4. Ask what to collect next. A new view of existing data is most useful when it points to the next piece of research.

In the same chat:

What data should I go and collect that would build on what this analysis suggests? Give me three options. For each one, say what question it would answer and what result would surprise you.

Copy prompt

## Key takeaway[](https://academy.claude.com/courses/ai-fluency-for-scientists/push-data)

Bringing very different kinds of data together used to be too slow to attempt. Now you can ask for it, look for the pattern that neither dataset shows alone, and use it to decide what to collect next.

Was this helpful?
