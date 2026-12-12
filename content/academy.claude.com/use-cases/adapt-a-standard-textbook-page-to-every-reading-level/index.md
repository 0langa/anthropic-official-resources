# Adapt a standard textbook page to every reading level

Claude Opus 5.5 reads a single source page in detail and returns a finished file for each audience that needs it. Here, one textbook spread becomes a slide deck and reading handouts at three levels.

15 minEducationClaude Cowork

Try in ClaudeCopy prompt

![](https://academy.claude.com/assets/v1/thumbnail.light-nij2xg3n.png)![](https://academy.claude.com/assets/v1/thumbnail.dark-ipcuvz2b.png)

![Adapt a standard textbook page to every reading level result](https://academy.claude.com/assets/media/993143bb33adbadc09249b8847543bb5f1f507d001bf7b8b8bc6085415c7abb5.png)

## 1. Describe the task[](https://academy.claude.com/use-cases/adapt-a-standard-textbook-page-to-every-reading-level)

Claude Opus 5.5 reads a photographed or scanned page closely enough to pick up the small text, diagram labels, and captions, and produces several versions of the materials the way you describe. That applies whether it's a lesson at three reading levels, a training doc for different experience levels, onboarding guides for different roles, or customer docs for different audiences. And Opus 5.5 is stronger at producing and reviewing its own document and slide output, so the files come back more complete and correct on the first pass.

Here, a single textbook spread on plate tectonics becomes a slide deck and three reading handouts for one class period.

I've attached:

- tectonics-textbook-p214-215.jpg (the source spread, including the diagram and sidebar)
- state-standards-ess2.txt (the standards these need to map to)
- my-class-roster-levels.csv (which students are at which reading level — A below grade, B at grade, C above)

From the textbook spread, build me:

1. One slide deck (8–10 slides) covering the core ideas, with the diagram redrawn simply on its own slide
2. Three versions of a one-page reading handout — Level A, B, C — same concepts, different vocabulary and sentence length
3. A short exit-ticket worksheet (3 questions) that checks the standard, same questions for everyone

Keep every version on the same concepts and the same standard. List the vocabulary you simplified for Level A.



Open in Claude

## 2. Give Claude context[](https://academy.claude.com/use-cases/adapt-a-standard-textbook-page-to-every-reading-level)

Attach the page as a photo or scan, the standards or learning objectives it needs to map to, and your rules for each version. Opus 5.5 reads the small text and diagram labels reliably at this resolution, so the full spread works without cropping to the section you want.

Make sure the model picker is set to Opus 5.5. With [file creation(opens in new tab)](https://support.claude.com/en/articles/12111783-create-and-edit-files-with-claude), the deck and handouts come back as real .pptx and .docx files.

### Required context[](https://academy.claude.com/use-cases/adapt-a-standard-textbook-page-to-every-reading-level)

- The page as a photo, scan, or PDF
- The standards or learning objectives the materials should map to
- In the prompt, your rules for each version: how many, what changes, what stays the same

## 3. What Claude creates[](https://academy.claude.com/use-cases/adapt-a-standard-textbook-page-to-every-reading-level)

Claude reads the page, including the diagram and any sidebar text, and builds the materials the way you described. You get a slide deck, the three reading handouts as separate .docx files, and the exit ticket — each mapped to the standard you named. A short note lists what vocabulary was simplified at each level and anything from the page that didn't fit.

Built from tectonics-textbook-p214-215.jpg, mapped to ESS2-1 and ESS2-2.

Attached: tectonics-slides.pptx (9 slides) · tectonics-reading-A.docx · tectonics-reading-B.docx · tectonics-reading-C.docx · tectonics-exit-ticket.docx

All three handouts cover: plate boundaries (convergent, divergent, transform), what drives plate motion, two surface results (mountains, trenches). Level C adds the mantle-convection sidebar; A and B leave it out.

Vocabulary simplified for Level A: lithosphere → "Earth's outer shell" · asthenosphere → "the softer layer below" · subduction → "one plate slides under another." Sentence length kept under 15 words.

Left out of all versions: the textbook's "Careers in Geology" box (not part of the standard you named).

The diagram on slide 4 is a simplified redraw — three boundary types, labeled, no extra annotation. The original's small inset map didn't reproduce clearly enough to include.

## 4. Follow up prompts[](https://academy.claude.com/use-cases/adapt-a-standard-textbook-page-to-every-reading-level)

Continue the conversation with Claude to refine, expand, or explore further.

### Add additional versions for more learners[](https://academy.claude.com/use-cases/adapt-a-standard-textbook-page-to-every-reading-level)

The rules for each version are already stated, so adding a fourth is one line. Opus 5.5 keeps to your earlier rules while adding the new version.

Add a Level A-EL version: same as Level A, with a glossary box of the five key terms in both English and Spanish, and one labeled-diagram question instead of question 3.



Open in Claude

### Rebuild the deck with a different emphasis[](https://academy.claude.com/use-cases/adapt-a-standard-textbook-page-to-every-reading-level)

When the slides need to lead with a different idea, ask for the reorder. The file output stays complete on the rebuild.

Rebuild the slide deck so it opens with the surface results (mountains, trenches, earthquakes) and gets to boundary types second. Keep it to 9 slides.



Open in Claude

### Set it up to repeat[](https://academy.claude.com/use-cases/adapt-a-standard-textbook-page-to-every-reading-level)

Without a project, you upload the page and restate your rules in each new conversation. In a [project(opens in new tab)](https://academy.claude.com/tutorials/customize-claude-cowork), the rules sit in project instructions and the unit's files stay with the project. You can drag the files in, and if you use the desktop app, you can also point the project at the unit's folder so Claude reads from your computer. Write the standards and version rules into project instructions once, and every page in that unit is one short prompt away from the full set of files.

Build the deck, three reading handouts, and exit ticket for tectonics-textbook-p218-219.jpg. Use the standards and version rules in project instructions.



Open in Claude

## 5. Tricks, tips, and troubleshooting[](https://academy.claude.com/use-cases/adapt-a-standard-textbook-page-to-every-reading-level)

**Match the model to the work**

Opus models are built for tasks that need close reading and a finished file at the end, like this one. Sonnet models are the everyday choice for drafting, planning, and back-and-forth on a lesson idea. Haiku models are the quick option for a fast answer or a simple rewrite. Here, the input is a dense page image and the output is a set of documents, so Opus 5.5 is the fit.

**For more than one lesson, point a project at the folder**

Without a project, you repeat your instructions and attach your files in every new conversation. In a project, your standards and version rules go in the project instructions, and the unit's source pages go in the project's files. Drag the pages in, or use the desktop app to point the project at their folder. The same prompt then produces the deck and handouts for every page.

**Ask Claude to list its changes alongside the output**

Whenever Claude is rewriting, simplifying, or adapting something you gave it, add a line to the prompt asking for a list of what it changed and what it left out. That list is what you review. You check the decisions Claude made rather than comparing every output to the original yourself.

## 6. Ready to try for yourself?[](https://academy.claude.com/use-cases/adapt-a-standard-textbook-page-to-every-reading-level)

I've attached:

- tectonics-textbook-p214-215.jpg (the source spread, including the diagram and sidebar)
- state-standards-ess2.txt (the standards these need to map to)
- my-class-roster-levels.csv (which students are at which reading level — A below grade, B at grade, C above)

From the textbook spread, build me:

1. One slide deck (8–10 slides) covering the core ideas, with the diagram redrawn simply on its own slide
2. Three versions of a one-page reading handout — Level A, B, C — same concepts, different vocabulary and sentence length
3. A short exit-ticket worksheet (3 questions) that checks the standard, same questions for everyone

Keep every version on the same concepts and the same standard. List the vocabulary you simplified for Level A.

Try in Claude

Was this helpful?

## Up next

- [Claude 101

  ·Course·13 lessons·1 quiz·2.5 hr

  ·Course](https://academy.claude.com/courses/claude-101)[Start Claude 101](https://academy.claude.com/courses/claude-101)
