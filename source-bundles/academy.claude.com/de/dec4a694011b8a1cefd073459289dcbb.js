import{r as e}from"../../../../../../rolldown-runtime-kx061hj1.js";import{i as t,r as n}from"../../../../../../react-dijh7vs2.js";import{d as r}from"../../../../../../WidgetCopy-ehcijvy1.js";import"../../../../../../ResourceWidget-tvjo6jx9.js";import{S as i}from"../../../../../../snap-hfo7uqse.js";var a=e(t(),1),o=n(),s=[{key:"mr",name:"meeting-recap",entries:[{key:"mr-skill",label:"SKILL.md",icon:"file"}]},{key:"bm",name:"board-memo",entries:[{key:"bm-skill",label:"SKILL.md",icon:"file"},{key:"bm-assets",label:"assets/",icon:"folder",leaves:["brand-template.pptx"]},{key:"bm-references",label:"references/",icon:"folder",leaves:["2025-Q4-board-memo.docx","2026-Q1-board-memo.docx"]}]},{key:"va",name:"variance-analysis",entries:[{key:"va-skill",label:"SKILL.md",icon:"file"},{key:"va-scripts",label:"scripts/",icon:"folder",leaves:["variance.py"]}]}],c={"mr-skill":{skill:"meeting-recap",name:"SKILL.md",preview:{type:"code",text:`---
name: meeting-recap
description: Write a recap after any meeting with action items
---
# Meeting recap
## When to use
After any meeting with action items.
## Format
- Decisions
- Action items (owner + date)
- Open questions
## Length
Under 150 words.`}},"bm-skill":{skill:"board-memo",name:"SKILL.md",preview:{type:"code",text:`---
name: board-memo
description: Draft the monthly board memo in our house format
---
# Board memo
## When to use
Monthly close. Quarterly board prep.
## Process
1. Pull variance from the close folder
2. Section order: Variance → Forecast → Risks → Asks
3. Lead with churn-adjusted ARR`}},"bm-assets":{skill:"board-memo",name:"assets/",preview:{type:"asset",fileName:"brand-template.pptx"}},"bm-references":{skill:"board-memo",name:"references/",preview:{type:"refs",files:["2025-Q4-board-memo.docx","2026-Q1-board-memo.docx"]}},"va-skill":{skill:"variance-analysis",name:"SKILL.md",preview:{type:"code",text:`---
name: variance-analysis
description: Compare actuals vs plan and write up material variances
---
# Variance analysis
## Sources
Actuals: Finance/close/{YYYY-MM}/
Plan: Finance/plan/{YYYY}-plan.xlsx
## What counts as material
>5% AND >$50K. Both, not either.
## Run
1. Call scripts/variance.py
2. One paragraph per material line`}},"va-scripts":{skill:"variance-analysis",name:"scripts/",preview:{type:"code",text:`# scripts/variance.py
# Same calculation every month, no rounding drift.
def variance(month):
    actuals  = read_close(month)
    plan     = read_plan(month)
    rows = []
    for line in actuals.lines:
        delta_pct = (line.actual - plan[line.id]) / plan[line.id]
        delta_abs = line.actual - plan[line.id]
        if abs(delta_pct) > 0.05 and abs(delta_abs) > 50_000:
            rows.append((line.name, delta_pct, delta_abs))
    return rows`}}};function l({className:e}){return(0,o.jsx)("svg",{viewBox:"0 0 13 11",fill:"none",stroke:"currentColor",strokeWidth:1.5,strokeLinejoin:"round",className:`w-[13px] shrink-0 ${e??""}`,"aria-hidden":"true",children:(0,o.jsx)("path",{d:"M0.5 2a.5.5 0 0 1 .5-.5h3l1 1h7.5a.5.5 0 0 1 .5.5v6.5a.5.5 0 0 1-.5.5h-11a.5.5 0 0 1-.5-.5z"})})}function u({className:e}){return(0,o.jsxs)("svg",{viewBox:"0 0 11 13",fill:"none",stroke:"currentColor",strokeWidth:1.4,strokeLinejoin:"round",className:`w-[11px] shrink-0 ${e??""}`,"aria-hidden":"true",children:[(0,o.jsx)("path",{d:"M2 1h5l3 3v8H2z"}),(0,o.jsx)("path",{d:"M7 1v3h3"})]})}function d(){return(0,o.jsxs)("div",{className:"relative h-12 w-16 shrink-0 rounded",style:{background:"linear-gradient(135deg, #D97757 0%, #B85A3F 100%)"},"aria-hidden":"true",children:[(0,o.jsx)("div",{className:"absolute left-2 right-3.5 top-2 h-1.5 rounded-[1px]",style:{background:"rgba(255,255,255,0.65)"}}),(0,o.jsx)("div",{className:"absolute left-2 top-[18px] h-4 w-6 rounded-[1px]",style:{background:"rgba(255,255,255,0.4)"}})]})}function f({sectionKey:e}){let t=r(),n=c[e];return(0,o.jsxs)("div",{className:"flex flex-col gap-md",children:[(0,o.jsxs)("div",{className:"flex flex-wrap items-baseline gap-2",children:[(0,o.jsx)("span",{className:"mr-1 text-xs font-semibold uppercase tracking-widest text-accent",children:n.skill}),(0,o.jsx)("span",{className:"font-mono text-sm font-semibold text-primary",children:n.name}),(0,o.jsx)("span",{className:"text-xs font-semibold uppercase tracking-widest text-secondary",children:t(`section.${e}.label`)})]}),(0,o.jsx)("p",{className:"m-0 text-sm leading-relaxed text-primary",children:t(`section.${e}.what`)}),n.preview.type==="code"&&(0,o.jsx)("pre",{className:"m-0 overflow-x-auto whitespace-pre rounded-lg border border-strong bg-surface-2 p-3 font-mono text-xs leading-relaxed text-secondary",children:n.preview.text}),n.preview.type==="asset"&&(0,o.jsxs)("div",{className:"flex items-center gap-3 rounded-lg border border-strong bg-surface-2 p-3",children:[(0,o.jsx)(d,{}),(0,o.jsx)("span",{className:"font-mono text-xs text-secondary",children:n.preview.fileName})]}),n.preview.type==="refs"&&(0,o.jsx)("div",{className:"flex flex-col gap-1.5",children:n.preview.files.map(e=>(0,o.jsxs)("div",{className:"flex items-center gap-2 rounded-md border border-strong bg-surface-2 px-3 py-2 font-mono text-xs text-secondary",children:[(0,o.jsx)(u,{className:"text-secondary"}),(0,o.jsx)("span",{children:e})]},e))}),(0,o.jsxs)("div",{className:"rounded-lg border border-success bg-success p-3 text-sm leading-relaxed text-primary",children:[(0,o.jsx)("span",{className:"mb-1 block text-xs font-semibold uppercase tracking-widest text-success",children:t("useLabel")}),t(`section.${e}.use`)]})]})}function p({Question:e}){let t=r(),[n,c]=(0,a.useState)("mr"),[d,p]=(0,a.useState)(null),[m,h]=(0,a.useState)(!1),g=s.find(e=>e.key===n)??s[0],_=i(),[v,y]=(0,a.useState)(new Set);(0,a.useEffect)(()=>{v.size===s.length&&_()},[v,_]);let b=e=>{c(e.key),p(null),h(!0)};return(0,o.jsxs)("div",{className:"text-primary",children:[(0,o.jsx)("p",{className:"m-0 mb-1 ml-1 text-xs font-semibold uppercase tracking-widest text-secondary",children:t("kicker")}),e&&(0,o.jsx)(e,{answers:["skill","assets","scripts"],onAnswer:()=>{c("bm"),p("bm-assets")}}),(0,o.jsx)("p",{className:"m-0 mx-1 mb-3.5 text-sm leading-relaxed text-secondary",children:t.rich("intro",{lead:e=>(0,o.jsx)("strong",{className:"font-semibold text-primary",children:e})})}),(0,o.jsx)("div",{className:"mb-3 inline-flex rounded-full border border-strong bg-surface-2 p-[3px]",children:s.map(e=>(0,o.jsx)("button",{type:"button","aria-pressed":e.key===n,onClick:()=>b(e),className:`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${e.key===n?"bg-surface-0 text-primary shadow-sm":"text-secondary hover:text-primary"}`,children:e.name},e.key))}),(0,o.jsxs)("div",{className:"grid gap-3.5 sm:grid-cols-[minmax(0,240px)_minmax(0,1fr)]",children:[(0,o.jsxs)("div",{className:"rounded-card border border-strong bg-surface-1 px-3 py-3.5",children:[(0,o.jsxs)("div",{className:"flex items-center gap-2 px-1.5 py-1 font-mono text-xs font-semibold text-primary",children:[(0,o.jsx)(l,{className:"text-accent"}),(0,o.jsxs)("span",{children:[g.name,"/"]})]}),(0,o.jsx)("div",{className:"ml-3 mt-1 border-l border-dashed border-strong pl-2.5",children:g.entries.map(e=>{let t=d===e.key;return(0,o.jsxs)("div",{children:[(0,o.jsxs)("button",{type:"button","aria-pressed":t,onClick:()=>{p(e.key),y(e=>new Set(e).add(g.key))},className:`my-px flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left font-mono text-xs transition-colors ${t?"bg-accent font-medium text-primary":"text-secondary hover:bg-surface-2 hover:text-primary"}`,children:[e.icon==="folder"?(0,o.jsx)(l,{className:"text-accent"}):(0,o.jsx)(u,{className:t?"text-accent":"text-secondary"}),(0,o.jsx)("span",{children:e.label})]}),e.leaves&&(0,o.jsx)("div",{className:"ml-3 border-l border-dashed border-strong pl-2.5",children:e.leaves.map(e=>(0,o.jsxs)("div",{className:"flex items-center gap-2 px-2 py-1 font-mono text-xs text-secondary",children:[(0,o.jsx)(u,{}),(0,o.jsx)("span",{children:e})]},e))})]},e.key)})})]}),(0,o.jsx)("div",{className:"flex min-h-[280px] flex-col rounded-card border border-strong bg-surface-1 p-md",children:d?(0,o.jsx)(f,{sectionKey:d}):(0,o.jsx)("div",{className:"flex flex-1 items-center justify-center px-5 py-8 text-center text-sm italic text-secondary",children:m?t("empty.switch",{name:g.name}):t("empty.initial")})})]})]})}export{p as default};