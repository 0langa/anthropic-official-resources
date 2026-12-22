var e=`---
kind: widget-copy
---

{/* Learner-facing copy for MoveTheDocuments.tsx (see academy-web
    src/components/mdx/WidgetCopy.tsx). Keys are machine identifiers:
    translate ONLY the text between the tags. \`{name}\` tokens are runtime
    placeholders and must survive verbatim. Field names are product syntax
    and stay in the widget. */}

<Copy k="aria">Three documents in two messages, and the citations that point to them</Copy>
<Copy k="scene">The store's app sent the returns policy and the warranty in the first message, and the user manual in a second message. Each citation in Claude's answer carries the number of the document it quotes.</Copy>
<Copy k="message.1">First message</Copy>
<Copy k="message.2">Second message</Copy>
<Copy k="text">The customer's question. Text blocks get no number.</Copy>
<Copy k="doc.policy">Returns policy</Copy>
<Copy k="doc.warranty">Warranty</Copy>
<Copy k="doc.manual">User manual</Copy>
<Copy k="claim.policy">You can return an opened blender only within 15 days.</Copy>
<Copy k="claim.warranty">The blender's motor is covered for two years.</Copy>
<Copy k="claim.manual">The blender's jar can go in the dishwasher.</Copy>
<Copy k="up">Move {doc} up</Copy>
<Copy k="down">Move {doc} down</Copy>
<Copy k="claims">What Claude says</Copy>
<Copy k="line.start">Documents count from 0, and the count doesn't start over in the second message.</Copy>
<Copy k="line.swap">Two documents swapped places, so the numbers in their citations swapped too.</Copy>
<Copy k="line.cross">The document moved to the other message but kept its place in the order, so its number is still {n}.</Copy>

{/* Written from this widget's copy by \`node apps/academy/scripts/describe-widgets.ts\`, run at the
    repository root. Run it again after you edit its copy. described-from: 07efcf9c6ec6748f */}
<Copy k="widget.description">
  Explorer: an app has sent three documents in two messages, and Claude's
  answer cites each document. Each citation has a document_index, which is the
  number of the document that the citation quotes. The learner moves documents
  within a message or to the other message. When two documents swap places,
  the numbers in their citations swap too. When a document moves to the other
  message but keeps its place in the order, its number stays the same. The
  explorer teaches that document_index counts documents from 0, in the order
  they were sent, across all messages. Text blocks get no number.
</Copy>
<Copy k="widget.summary">
  Explorer: move three documents within and between two messages, and see what
  happens to each citation's document_index. Documents count from 0, and the
  count doesn't start over in the second message.
</Copy>
`;export{e as default};