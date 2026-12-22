var e=`---
kind: widget-copy
---

{/* Learner-facing copy for SwapTheHandbook.tsx (see academy-web
    src/components/mdx/WidgetCopy.tsx). Keys are machine identifiers:
    translate ONLY the text between the tags. \`{name}\` tokens are runtime
    placeholders and must survive verbatim. File IDs are
    product syntax and stay in the widget. */}

<Copy k="aria">An app that answers questions about the employee handbook, and the files it uploaded</Copy>
<Copy k="startOver">Start over</Copy>

<Copy k="app">The company's app</Copy>
<Copy k="question">How many weeks of parental leave do employees get?</Copy>
<Copy k="send">Send the question</Copy>
<Copy k="request">Request {n}</Copy>
<Copy k="requestBefore">Sent before your change</Copy>
<Copy k="reads.1">Claude reads the old handbook.</Copy>
<Copy k="reads.2">Claude reads the new handbook.</Copy>
<Copy k="still">Claude still reads the old handbook, because the company's app still sends the old file ID.</Copy>
<Copy k="fails">This request fails with a 404 error, because its file ID names a deleted file.</Copy>

<Copy k="files">Uploaded files</Copy>
<Copy k="version.1">Old handbook</Copy>
<Copy k="version.2">New handbook</Copy>
<Copy k="leave">Parental leave: {weeks} weeks</Copy>
<Copy k="notYet">Not uploaded</Copy>
<Copy k="gone">Deleted. This file can't be recovered.</Copy>
<Copy k="upload">Upload</Copy>
<Copy k="uploadAgain">Upload new file</Copy>
<Copy k="use">Use this file ID</Copy>
<Copy k="inUse">The company's app sends this file ID</Copy>
<Copy k="delete">Delete</Copy>

<Copy k="heard.upload">Uploaded. Its file ID is {id}.</Copy>
<Copy k="heard.use">The company's app now sends {id}.</Copy>
<Copy k="heard.reset">Back to the start.</Copy>

{/* Written from this widget's copy by \`node apps/academy/scripts/describe-widgets.ts\`, run at the
    repository root. Run it again after you edit its copy. described-from: 421bf2a151048b4d */}
<Copy k="widget.description">
  Simulation: a sample app answers questions about an employee handbook, which
  the app sends to Claude by file ID. The learner can upload a new handbook,
  switch the file ID that the app sends, delete a file, and send a question,
  in any order. Each request shows whether Claude reads the old handbook or
  the new handbook. If the file ID names a deleted file, the request fails
  with a 404 error. The simulation teaches the order for replacing an uploaded
  file: upload the new file, switch the app to the new file ID, and only then
  delete the old file.
</Copy>
<Copy k="widget.summary">
  Simulation: upload a new employee handbook, switch the file ID, and delete
  the old file. Try the steps in different orders, and send a question after
  each step to see which handbook Claude reads, or whether the request fails.
</Copy>
`;export{e as default};