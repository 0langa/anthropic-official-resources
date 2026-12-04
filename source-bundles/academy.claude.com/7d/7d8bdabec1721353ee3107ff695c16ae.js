var e=`---
kind: widget-copy
---

{/* Sentences of the NDA review doc that FirstResult.tsx (the whole doc) and
    WorkTogether.tsx (the film of the same doc) both show. {party} and {company}
    are company names and {lawyerChip} is a person's name: all stay as written.
    {label} is the bold lead of its sentence, from the matching .label key, and
    {missing} is the marked words in lawyer.protocol.missing. §7 and §2.1 are
    sections of the agreement, like §6, and "row 6" is a row of the playbook. Translate
    only the text between the tags. */}

<Copy k="title">{party} NDA: playbook review</Copy>
<Copy k="date">Sep 9, 2026</Copy>

<Copy k="recommendation.label">Recommendation: sign with changes.</Copy>
<Copy k="recommendation">
  {label} The draft meets five of our eight playbook positions. §7 and §2.1
  deviate, and our fallback wording covers both. Residuals has no clause, which
  is for {lawyerChip} to decide.
</Copy>

<Copy k="team.heading">What it means for the deal team</Copy>
<Copy k="team.solicit.label">§7:</Copy>
<Copy k="team.solicit">
  {label} as drafted, {company} could not hire anyone from {party} for two
  years.
</Copy>
<Copy k="team.term.label">§2.1:</Copy>
<Copy k="team.term">
  {label} you would protect {party}’s documents until September 2031 instead of
  2029.
</Copy>

<Copy k="team.return.label">§6:</Copy>
<Copy k="team.return">
  {label} on request, you return or destroy {party}’s documents, except archival
  backups.
</Copy>

<Copy k="lawyer.heading">Needs a lawyer’s decision</Copy>
<Copy k="lawyer.solicit.label">§7:</Copy>
<Copy k="lawyer.solicit">{label} approve the row 6 fallback wording.</Copy>
<Copy k="lawyer.residuals.label">Residuals:</Copy>
<Copy k="lawyer.residuals">
  {label} propose a clause as a new §4.4, or leave it out. Schedule A lists
  technical documentation, so row 4 applies.
</Copy>
<Copy k="lawyer.protocol.label">§9:</Copy>
<Copy k="lawyer.protocol">
  {label} it refers to a Data Room Protocol that was {missing}, so I have not
  read it. Ask {party} for it before signing.
</Copy>
<Copy k="lawyer.protocol.missing">not attached</Copy>
`;export{e as default};