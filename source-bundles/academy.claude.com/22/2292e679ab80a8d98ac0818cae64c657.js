var e=`---
kind: widget-copy
---

{/* Generated from the widget's COPY object by \`bun run --cwd apps/academy widget-copy-generate\`. Edit COPY in the .tsx, never this file. */}

{/* Pressing a column's name blurs or removes the column. Screen readers hear \`heard\`. */}

<Copy k="lead">A patient record that is unique can be matched to a specific person. Click a column name to blur it (make it less exact) or remove it, and watch how many records are still unique.</Copy>
<Copy k="source">Made-up patients. A record counts as unique when no other record shows the same combination of name, record number, birth date, ZIP code and sex.</Copy>
<Copy k="note">Your spreadsheet, before you upload it to Claude</Copy>
<Copy k="column1">Name</Copy>
<Copy k="column2">Record no.</Copy>
<Copy k="column3">Birth date</Copy>
<Copy k="column4">ZIP code</Copy>
<Copy k="column5">Sex</Copy>
<Copy k="group">Group</Copy>
<Copy k="marker">Marker</Copy>
<Copy k="shown">Shown</Copy>
<Copy k="blurred">Blurred</Copy>
<Copy k="removed">Removed</Copy>
<Copy k="heard">{column}: {state}.</Copy>
<Copy k="marked">Unique record:</Copy>
<Copy k="count">Unique records: {n} of {total}</Copy>
<Copy k="say.direct">Names and record numbers are direct identifiers: each one identifies a patient on its own. Remove both columns first.</Copy>
<Copy k="say.dates">The direct identifiers are removed, but each patient has a different birth date, so every record is still unique.</Copy>
<Copy k="say.oldest">Only one patient was born in the 1930s, so that record is still unique.</Copy>
<Copy k="say.some">The highlighted records are still unique: no other patient has the same combination of remaining values.</Copy>
<Copy k="say.none">No record is unique on these five columns, but that doesn’t mean the data is de-identified. You still need to know whose data it is, and whether your agreement covers it. Check with your privacy office before you upload it.</Copy>

{/* Written from this widget's copy by \`node apps/academy/scripts/describe-widgets.ts\`, run at the
    repository root. Run it again after you edit its copy. described-from: 75c06343f7f4ce07 */}
<Copy k="widget.description">
  Exercise: a spreadsheet of made-up patient records shows five columns (name,
  record number, birth date, ZIP code, sex), and a record is unique when no
  other row shares the same combination of values across these columns. The
  learner selects a column name to cycle it through shown, blurred (less
  exact), or removed, and watches how many records stay unique as identifiers
  are obscured. It teaches that names and record numbers are direct
  identifiers that must be removed first, but that even after removing them,
  combinations of remaining details like birth date can still make a record
  unique and potentially identifiable, so removing obvious identifiers alone
  doesn't guarantee de-identification.
</Copy>
<Copy k="widget.summary">
  Exercise: select columns in a sample patient spreadsheet to blur or remove
  them, and watch how many records remain unique. It teaches that removing
  direct identifiers isn't enough, since combinations of remaining details can
  still identify someone.
</Copy>
`;export{e as default};