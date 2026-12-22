var e=`---
kind: widget-copy
---

{/* Learner-facing copy for PickASource.tsx (see academy-web
    src/components/mdx/WidgetCopy.tsx). Keys are machine identifiers:
    translate ONLY the text between the tags. \`{name}\` tokens are runtime
    placeholders and must survive verbatim. Field names
    are data and stay in the widget. */}

<Copy k="aria">An image or PDF block that changes with the file and the source you pick</Copy>
<Copy k="file">File</Copy>
<Copy k="file.image">Image</Copy>
<Copy k="file.pdf">PDF</Copy>
<Copy k="source">Source</Copy>
<Copy k="source.base64">base64</Copy>
<Copy k="source.url">URL</Copy>
<Copy k="source.file">file ID</Copy>
<Copy k="aria.block">The image or PDF block in your request</Copy>
<Copy k="sent">Characters in "{field}"</Copy>
<Copy k="travels.base64">Your request includes the whole file, written as base64 text.</Copy>
<Copy k="travels.url">Your request includes only the URL. The API fetches the file from that URL.</Copy>
<Copy k="travels.file">Your request includes only the file ID, which names a file you uploaded earlier.</Copy>
<Copy k="marked">Blue lines just changed</Copy>
<Copy k="heard">The {field} field has {n} characters.</Copy>

{/* Written from this widget's copy by \`node apps/academy/scripts/describe-widgets.ts\`, run at the
    repository root. Run it again after you edit its copy. described-from: dac3dc31e24a5020 */}
<Copy k="widget.description">
  Explorer: the learner picks an image or a PDF, and a way to send that file:
  base64, a URL, or a file ID. The explorer shows the JSON block for each
  choice, and counts the characters in the base64 text, URL, or file ID. With
  base64, the request includes the whole file, written as text. With a URL,
  the request includes only the URL, and the API fetches the file. With a file
  ID, the request includes only the ID of a file uploaded earlier. The goal is
  to see how each way of sending a file changes the size of the request.
</Copy>
<Copy k="widget.summary">
  Explorer: pick an image or a PDF, then pick a way to send that file: base64,
  a URL, or a file ID. See how each choice changes what your request includes.
</Copy>
`;export{e as default};