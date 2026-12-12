var e=`---
kind: widget-copy
---

{/* Generated from the widget's COPY object by \`bun run --cwd apps/academy widget-copy-generate\`. Edit COPY in the .tsx, never this file. */}

{/* \`r\` and three digits name one of eight recorded replies by the files it was given:
     notebook, log, protocol. */}

<Copy k="lead">Turn on a piece of context, and watch Claude’s answer change.</Copy>
<Copy k="source">The plate data is made up. Each of the eight answers is a real reply, recorded December 8, 2026, with a word limit. The bars are drawn from the data.</Copy>
<Copy k="file1">Lab notebook</Copy>
<Copy k="file2">Incubator log</Copy>
<Copy k="file3">Protocol</Copy>
<Copy k="title">Failed organoid plates</Copy>
<Copy k="ask">Nine of my 24 organoid plates failed this month (plates 3, 4, 10, 11, 12, 13, 16, 20, 21). Help me work out why.</Copy>
<Copy k="mention1">My notebook lists what went into each plate.</Copy>
<Copy k="mention2">The log shows which incubator each one was in.</Copy>
<Copy k="mention3">My protocol is attached.</Copy>
<Copy k="readOne">Read 1 file</Copy>
<Copy k="readMany">Read {n} files</Copy>
<Copy k="first">What to do first</Copy>
<Copy k="lots">Failed plates by matrix lot</Copy>
<Copy k="lot1">Lot A</Copy>
<Copy k="lot2">Lot B (new)</Copy>
<Copy k="incubators">Failed plates by incubator</Copy>
<Copy k="incubator1">Incubator 1</Copy>
<Copy k="incubator2">Incubator 2</Copy>
<Copy k="failed">{n} of {total}</Copy>
<Copy k="yes">Yes:</Copy>
<Copy k="no">No:</Copy>
<Copy k="cause">Finds the likely cause</Copy>
<Copy k="ruledOut">Rules out the incubator</Copy>
<Copy k="say.notebook">One file was enough to find the likely cause.</Copy>
<Copy k="say.all">Try switching the protocol off. Very little changes.</Copy>
<Copy k="say.more">The notebook does most of the work.</Copy>
<Copy k="say.other">This context is accurate, but it doesn’t hold the answer.</Copy>
<Copy k="say.none">With no context, Claude can only guess from the plate numbers.</Copy>
<Copy k="r000.title">Likely a shared batch or handling step, not random failure</Copy>
<Copy k="r000.why">The failures cluster in consecutive runs (3–4, 10–13, 20–21). That points to a shared reagent lot, passage, seeding day or incubator position.</Copy>
<Copy k="r000.next">Compare matrix and media lots, cell passage, seeding date, operator and incubator shelf for failed versus successful plates.</Copy>
<Copy k="r001.title">Failures cluster in runs, suggesting a shared batch or session</Copy>
<Copy k="r001.why">Failed plates mostly come in consecutive groups (3-4, 10-13, 20-21), which points to a common matrix lot, media batch, or plating session.</Copy>
<Copy k="r001.next">List each plate's matrix lot, media batch, plating date, operator and incubator shelf, then compare failed against healthy plates.</Copy>
<Copy k="r010.title">Incubator isn't the cause; failures cluster by plate number</Copy>
<Copy k="r010.why">Failures split 5/12 in incubator 1 and 4/12 in incubator 2. Failed plates run consecutively (3-4, 10-13, 20-21), suggesting shared batches.</Copy>
<Copy k="r010.next">Check whether plates 3-4, 10-13 and 20-21 shared a seeding day, reagent lot, matrix batch or operator.</Copy>
<Copy k="r011.title">Not the incubator; failures cluster in consecutive plate runs</Copy>
<Copy k="r011.why">Each incubator lost about half (5 of 12 vs 4 of 12). Failures group as plates 3-4, 10-13, 20-21, suggesting shared batch or session.</Copy>
<Copy k="r011.next">Check matrix aliquot or lot, plating day, and cell count for plates 3-4, 10-13, 20-21.</Copy>
<Copy k="r100.title">New matrix lot B is the likely cause</Copy>
<Copy k="r100.why">8 of 12 lot B plates failed versus 1 of 12 lot A. Failures also cluster in runs, so check timing too.</Copy>
<Copy k="r100.next">Plate lot A and lot B side by side, same day and cells, and contact the supplier about lot B.</Copy>
<Copy k="r101.title">New matrix lot B is the likely main cause</Copy>
<Copy k="r101.why">8 of 12 lot B plates failed versus 1 of 12 lot A. It isn't a perfect split, so handling likely contributes.</Copy>
<Copy k="r101.next">Plate lot A and lot B side by side with the same cells, then check lot B protein concentration.</Copy>
<Copy k="r110.title">New matrix lot B is the likely cause, not the incubator</Copy>
<Copy k="r110.why">Lot B failed 8 of 12 plates; lot A failed 1 of 12. Incubator 1 failed 5 of 12, incubator 2 failed 4 of 12.</Copy>
<Copy k="r110.next">Run lot A and lot B side by side in the same incubator to confirm, and contact the supplier.</Copy>
<Copy k="r111.title">New matrix lot B is the likely cause, not incubators</Copy>
<Copy k="r111.why">8 of 9 failures used lot B: 8 of 12 lot B plates failed versus 1 of 12 lot A. Incubators split evenly.</Copy>
<Copy k="r111.next">Check lot B's certificate for protein concentration, then plate lots A and B side by side in one incubator.</Copy>

{/* Written from this widget's copy by \`node apps/academy/scripts/describe-widgets.ts\`, run at the
    repository root. Run it again after you edit its copy. described-from: 66d2c03316782b0f */}
<Copy k="widget.description">
  Simulation: three toggles let a learner attach different pieces of context,
  such as a notebook, a log, and a protocol, to one unchanged question Claude
  is asked about a research problem with failed samples. Switching context on
  or off changes Claude's recorded reply, its supporting charts, and its
  suggested first step, showing which file actually drives the useful answer
  versus which merely confirms something true but unhelpful, and what happens
  with no context at all. A short note below the reply comments on how much
  that particular combination of files changed or helped. The goal is to teach
  that giving an AI the right context, not just more context, determines
  whether its answer is useful, and that relevant information matters more
  than volume.
</Copy>
<Copy k="widget.summary">
  Simulation: toggle which files go with a question about failed lab samples
  and watch Claude's reply, charts, and next step change, showing that the
  right context matters more than the amount given.
</Copy>
`;export{e as default};