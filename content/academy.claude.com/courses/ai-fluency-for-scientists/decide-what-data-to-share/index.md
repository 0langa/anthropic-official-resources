Lesson 5 of 40 · AI Fluency for Scientists (beta)Decide what data you can share with AI

# Decide what data you can share with AI

Lesson 55 min

Sign in to save your progressYou can keep reading without an account, but completed lessons won’t be saved.

Not now[Sign in](https://academy.claude.com/login?returnTo=%2Fcourses%2Fai-fluency-for-scientists%2Fdecide-what-data-to-share)

Some decisions about sharing data with AI are easy. Many are not. Three questions help you decide:

- **Whose data is it?**
- **Could the data identify a person?**
- **Does your agreement with this tool cover this data?**

In this exercise you will work through seven cases to develop your own sharing rules.

## Could the data identify a person?[](https://academy.claude.com/courses/ai-fluency-for-scientists/decide-what-data-to-share)

Exercise: select columns in a sample patient spreadsheet to blur or remove them, and watch how many records remain unique. It teaches that removing direct identifiers isn't enough, since combinations of remaining details can still identify someone.

A patient record that is unique can be matched to a specific person. Click a column name to blur it (make it less exact) or remove it, and watch how many records are still unique.

patients.csvYour spreadsheet, before you upload it to Claude

<table class="w-full min-w-110 table-fixed border-collapse text-start text-caption @xl:text-footnote whitespace-nowrap tabular-nums [&amp;_td]:border-t [&amp;_td]:px-1 @xl:[&amp;_td]:px-2 [&amp;_td]:py-1.5 [&amp;_td:not(:first-child)]:border-s [&amp;_th:not(:first-child)]:border-s"><thead class="bg-surface-0 text-start"><tr><th class="p-0 @xl:w-auto w-18" scope="col"><button class="w-full px-1 py-1.5 @xl:px-2 text-start font-semibold text-accent hover:bg-accent focus-visible:outline-2 focus-visible:-outline-offset-2" type="button">Name<span class="block font-normal text-secondary">Shown</span></button></th><th class="p-0 @xl:w-auto w-18" scope="col"><button class="w-full px-1 py-1.5 @xl:px-2 text-start font-semibold text-accent hover:bg-accent focus-visible:outline-2 focus-visible:-outline-offset-2" type="button">Record no.<span class="block font-normal text-secondary">Shown</span></button></th><th class="p-0 @xl:w-auto w-19" scope="col"><button class="w-full px-1 py-1.5 @xl:px-2 text-start font-semibold text-accent hover:bg-accent focus-visible:outline-2 focus-visible:-outline-offset-2" type="button">Birth date<span class="block font-normal text-secondary">Shown</span></button></th><th class="p-0 @xl:w-auto w-15" scope="col"><button class="w-full px-1 py-1.5 @xl:px-2 text-start font-semibold text-accent hover:bg-accent focus-visible:outline-2 focus-visible:-outline-offset-2" type="button">ZIP code<span class="block font-normal text-secondary">Shown</span></button></th><th class="p-0 @xl:w-auto w-14" scope="col"><button class="w-full px-1 py-1.5 @xl:px-2 text-start font-semibold text-accent hover:bg-accent focus-visible:outline-2 focus-visible:-outline-offset-2" type="button">Sex<span class="block font-normal text-secondary">Shown</span></button></th><th class="px-1 text-start font-semibold @xl:px-2" scope="col">Group</th><th class="px-1 text-start font-semibold @xl:px-2" scope="col">Marker</th></tr></thead><tbody><tr class="transition-colors bg-tint-orange forced-colors:font-bold"><td class="border-s-3 border-s-orange-500"><span class="sr-only">Unique record: </span>A. Rivera</td><td class="">4417</td><td class="">1961-03-12</td><td class="">02139</td><td class="">F</td><td>A</td><td>6.1</td></tr><tr class="transition-colors bg-tint-orange forced-colors:font-bold"><td class="border-s-3 border-s-orange-500"><span class="sr-only">Unique record: </span>B. Chen</td><td class="">4452</td><td class="">1964-11-02</td><td class="">02141</td><td class="">F</td><td>B</td><td>5.8</td></tr><tr class="transition-colors bg-tint-orange forced-colors:font-bold"><td class="border-s-3 border-s-orange-500"><span class="sr-only">Unique record: </span>C. Okafor</td><td class="">4463</td><td class="">1968-07-25</td><td class="">02139</td><td class="">F</td><td>A</td><td>6.6</td></tr><tr class="transition-colors bg-tint-orange forced-colors:font-bold"><td class="border-s-3 border-s-orange-500"><span class="sr-only">Unique record: </span>D. Novak</td><td class="">4478</td><td class="">1972-01-30</td><td class="">02142</td><td class="">M</td><td>B</td><td>6.4</td></tr><tr class="transition-colors bg-tint-orange forced-colors:font-bold"><td class="border-s-3 border-s-orange-500"><span class="sr-only">Unique record: </span>E. Haddad</td><td class="">4490</td><td class="">1975-09-14</td><td class="">02138</td><td class="">M</td><td>A</td><td>5.9</td></tr><tr class="transition-colors bg-tint-orange forced-colors:font-bold"><td class="border-s-3 border-s-orange-500"><span class="sr-only">Unique record: </span>F. Lindqvist</td><td class="">4503</td><td class="">1977-05-08</td><td class="">02139</td><td class="">F</td><td>B</td><td>7.0</td></tr><tr class="transition-colors bg-tint-orange forced-colors:font-bold"><td class="border-s-3 border-s-orange-500"><span class="sr-only">Unique record: </span>G. Tanaka</td><td class="">4519</td><td class="">1979-12-19</td><td class="">02141</td><td class="">F</td><td>A</td><td>5.5</td></tr><tr class="transition-colors bg-tint-orange forced-colors:font-bold"><td class="border-s-3 border-s-orange-500"><span class="sr-only">Unique record: </span>H. Moreau</td><td class="">4526</td><td class="">1934-02-27</td><td class="">02139</td><td class="">M</td><td>B</td><td>6.8</td></tr></tbody></table>

Unique records: 8 of 8

Names and record numbers are direct identifiers: each one identifies a patient on its own. Remove both columns first.

Made-up patients. A record counts as unique when no other record shows the same combination of name, record number, birth date, ZIP code and sex.

## Try it in Claude[](https://academy.claude.com/courses/ai-fluency-for-scientists/decide-what-data-to-share)

### Sort seven cases

Assume that your institution has approved using an AI tool for unpublished research, but not for patient data.

Drag each card into a bin, or select a card and then its bin.

- A collaborator’s unpublished data, which they emailed to you
- A screenshot of an error message, with patient sample IDs in the background
- Your lab’s own results from a mouse cell line, with no outside agreements
- Human genomic data that you hold under a controlled-access agreement
- A table from a rare disease study, with names removed but ages and dates kept
- A result that your lab may want to patent
- A script with a password or API key in it

Share it

Change it first

Ask first

Don’t share it

7 cards left to sort.

This is our sort, not a rule. Your institution’s policy and your agreements decide. If you were more cautious than we were, that is fine.

**Have Claude write the analysis, and run it yourself**

1. Open [claude.ai(opens in new tab)](https://claude.ai/) and start a new chat. This prompt describes a sample dataset and gives Claude none of it.

I have a patient dataset that I can't share with you. Each row is one patient. The columns are: age in years, sex, treatment group (A or B), a blood marker at the start, the same marker at 12 weeks, and whether the patient dropped out.

Make up a stand-in file with 40 rows in this format. Then write code that compares the change in the marker between the two groups, and test it on the stand-in file. Tell me how to run the same code on my real file, on my own computer, outside Claude.



Open in Claude

2. Look at what you got. You should have code that runs, and you shared no data to get it. To use this on your own work, replace the list of columns with yours. Run the code outside Claude, and check errors and results for patient or other restricted data before you paste them back.
3. Write your own sharing rules.

In the same chat:

I'm a [your role] and my work focuses on [your research area]. List the kinds of material I probably handle. For each one, suggest whether to share it with an AI tool, change it first, ask first, or not share it, based on three questions: whose is it, could it identify a person, and does my agreement with the tool cover it?

Let me correct the list. Then give it to me as a file called “sharing rules” that I can download.

Copy prompt

4. Correct the list, then download the file. Claude doesn’t know your institution’s policy, so mark anything you aren’t sure of as “ask first.” Keep the file where you can find it, because you will give it to Claude later.

## Key takeaway[](https://academy.claude.com/courses/ai-fluency-for-scientists/decide-what-data-to-share)

Before you share anything with an AI tool, ask whose it is, whether it could identify a person, and whether your agreement with the tool covers it.

Was this helpful?
