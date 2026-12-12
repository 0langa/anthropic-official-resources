Lesson 33 of 40 · AI Fluency for Scientists (beta)Push the visualization capabilities: ask what it can show you

# Push the visualization capabilities: ask what it can show you

Lesson 335 min

Sign in to save your progressYou can keep reading without an account, but completed lessons won’t be saved.

Not now[Sign in](https://academy.claude.com/login?returnTo=%2Fcourses%2Fai-fluency-for-scientists%2Fpush-visualization)

One way AI can transform your work is **visually**. It can make things you would not have the time or the skills to make yourself, such as detailed 3D renderings, animations and interactive figures.

In this exercise you will pick an open dataset, ask Claude what it could show you that you might not know it can make, and have it build one of its ideas. Then you will ask it to make the figure more interactive.

## See an example[](https://academy.claude.com/courses/ai-fluency-for-scientists/push-visualization)

Simulation: a rotatable, zoomable 3D model of hemoglobin that Claude built from a single structure file, with toggles for an all-atom view, water, individual chains, and spinning, showing how Claude can turn raw scientific data into an interactive figure.

Here is what Claude made from one file.

InboxCalendarClaude

claude.ai



Hemoglobin structure

4HHBPDB

You: Can you visualize this for me?

Read 1 file

Claude: Here’s an interactive 3D viewer of haemoglobin 4HHB: four chains as colored backbone traces with the four haem groups and their iron atoms. Drag to rotate and pinch to zoom. The buttons switch to an all-atom view, show water, or hide chains.

Reply to Claude…

4HHB · Human deoxyhaemoglobin

Drag to rotate · Ctrl+scroll to zoomSwipe sideways to rotate · pinch to zoom Arrow keys rotate it, and the plus and minus keys zoom.

All atomsA α1B β1C α2D β2HemeWaterSpin

A real reply and the viewer Claude built, recorded December 10, 2026, with a word limit and technical limits for the viewer. The viewer was adapted to fit this page. Data: entry 4HHB in the Protein Data Bank (Fermi and Perutz), public domain (CC0).

## Try it in Claude[](https://academy.claude.com/courses/ai-fluency-for-scientists/push-visualization)

1. Pick one of these three open datasets and download it. If it opens as text in your browser, save the page as a file.

### Pick one

Planets around other starsHemoglobin structureRecent earthquakes

Size, mass, orbit and distance.

Every confirmed planet outside our solar system, a spreadsheet file.

[Download from NASA Exoplanet Archive(opens in new tab)](https://exoplanetarchive.ipac.caltech.edu/TAP/sync?query=select+pl_name,hostname,disc_year,discoverymethod,pl_orbper,pl_rade,pl_bmasse,pl_eqt,sy_dist,ra,dec+from+pscomppars&format=csv)

Source: NASA Exoplanet Archive, operated by Caltech. [Credit it(opens in new tab)](https://exoplanetarchive.ipac.caltech.edu/docs/acknowledge.html) if you publish from this data.

3D positions of its atoms.

Entry 4HHB in the Protein Data Bank, a structure file.

[Download from Protein Data Bank(opens in new tab)](https://files.rcsb.org/download/4HHB.pdb)

Source: RCSB Protein Data Bank. [Public domain (CC0)(opens in new tab)](https://www.wwpdb.org/about/usage-policies).

Place, time and size, past 30 days.

The US Geological Survey’s list of earthquakes of magnitude 2.5 and above, a spreadsheet file.

[Download from USGS(opens in new tab)](https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/2.5_month.csv)

Source: US Geological Survey and contributing networks. [Credit them(opens in new tab)](https://www.usgs.gov/information-policies-and-instructions/copyrights-and-credits) if you publish from this data.

2. Go to your course chat and attach the file.

Send with the file:

Tell me in two lines what is in this file.

Copy prompt



**Claude can sometimes get the file for you.** To try, paste the download link into the chat. Some accounts block this. If yours does, attach the file.

3. Ask what Claude could show you.

In the same chat:

What could you show me from this data that I might not know you can make? Give me three ideas, including 3D, animated or interactive figures. For each one, say what I would see that I can't see now.

Copy prompt

4. Pick the idea that interests you most, and ask Claude to build it.

In the same chat:

Build idea number [the number of the idea you picked].

Copy prompt

5. Check three values in the figure against the data they came from. Open the file to see that data. A first version may have faults, such as a wrong label, missing points or a control that does nothing. Tell Claude what you see and ask it to fix it.
6. Now make the figure more interactive.

In the same chat:

Now make this figure more interactive, so that I can explore the data and not only look at it. Let me choose what is shown and what is compared, step or play through it, and click any point to see the values behind it.

Then give me one question about this data that I could only answer by playing with the figure.

Copy prompt

## Key takeaway[](https://academy.claude.com/courses/ai-fluency-for-scientists/push-visualization)

You can’t ask for what you don’t know is possible. Before you tell an AI what to make, ask what it could make.

Was this helpful?
