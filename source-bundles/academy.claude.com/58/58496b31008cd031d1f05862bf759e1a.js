var e=`---
kind: widget-copy
---

{/* Learner-facing copy for BuildAPath.tsx (see academy-web
    src/components/mdx/WidgetCopy.tsx). Keys are machine identifiers:
    translate ONLY the text between the tags. \`{name}\` tokens are runtime
    placeholders and must survive verbatim. Field names, commands and paths
    are product syntax and stay in the widget. */}

<Copy k="aria">A path Claude sends, the checks, and where the path lands</Copy>
<Copy k="scene">Claude sends a command and a path. Your code runs four checks on the path, in order.</Copy>
<Copy k="command">Command</Copy>
<Copy k="pieces">Add to the path</Copy>
<Copy k="add">Add {piece}</Copy>
<Copy k="remove">Remove the last piece</Copy>
<Copy k="startOver">Start over</Copy>
<Copy k="check.1">Must start with {root}</Copy>
<Copy k="check.2">Must not contain {up} or a backslash</Copy>
<Copy k="check.3">Its real location must be inside the memory folder</Copy>
<Copy k="check.4">Must not delete the memory folder itself</Copy>
<Copy k="state.pass">passes</Copy>
<Copy k="state.stop">refuses it</Copy>
<Copy k="state.skip">not reached</Copy>
<Copy k="tree">Example files on your disk. Your agent's code runs in {app}.</Copy>
<Copy k="home">Claude's {root}</Copy>
<Copy k="points">points to {place}</Copy>
<Copy k="line.0">Your code runs the command on {place}.</Copy>
<Copy k="line.1">Refused at the first check. Your code touches no file.</Copy>
<Copy k="line.2">Refused at the second check. Without that check, the path would lead to {place}.</Copy>
<Copy k="line.3">Refused at the third check. The path's real location is {place}, outside the memory folder.</Copy>
<Copy k="line.4">Refused at the fourth check. The command would delete the memory folder and every note in it.</Copy>

{/* Written from this widget's copy by \`node apps/academy/scripts/describe-widgets.ts\`, run at the
    repository root. Run it again after you edit its copy. described-from: 6bb7f60748c2d723 */}
<Copy k="widget.description">
  Simulation: the learner picks a memory tool command, view or delete, and
  builds a path one piece at a time. Four checks run on the path, in order.
  The path must start with /memories. The path must not contain two dots (..)
  or a backslash. The path's real location must be inside the memory folder.
  And the command must not delete the memory folder itself. The simulation
  shows which check refuses an unsafe path, and a file tree shows where the
  path leads. The goal is to see why code for the memory tool must check every
  path. A path that looks safe can still lead outside the memory folder, such
  as through a symbolic link.
</Copy>
<Copy k="widget.summary">
  Simulation: build a path that Claude might send to the memory tool, and
  watch your code run four checks on that path. See where the path really
  leads, even through a symbolic link, and which check refuses an unsafe path.
</Copy>
`;export{e as default};