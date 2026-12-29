// SPDX-License-Identifier: MIT
// Generate the semantic HTML and plain-text mirror from one authored Markdown reference.
// Supports this reference's deliberately simple syntax, not arbitrary Markdown input.
import { readFileSync, writeFileSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

function escapeHtml(s){return s.replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function inline(s){
 const pattern=/`([^`]+)`|\*\*([^*]+)\*\*|\[([^\]]+)\]\((https:\/\/[^)\s]+|\/[^)\s]+)\)/g;let result="",at=0;
 for(const m of s.matchAll(pattern)){
  result+=escapeHtml(s.slice(at,m.index));
  if(m[1]!==undefined)result+=`<code>${escapeHtml(m[1])}</code>`;
  else if(m[2]!==undefined)result+=`<strong>${escapeHtml(m[2])}</strong>`;
  else result+=`<a href="${escapeHtml(m[4])}">${escapeHtml(m[3])}</a>`;
  at=m.index+m[0].length;
 }
 return result+escapeHtml(s.slice(at));
}
function render(md){
 const blocks=md.trim().split(/\r?\n\s*\r?\n/); const headings=[], sections=[];
 if(!blocks[0]?.startsWith("# "))throw Error("Agent reference requires a title");
 let title=blocks.shift().slice(2), seen=new Set();
 for(const block of blocks){
  if(block.startsWith("## ")){
    const text=block.slice(3), id=text.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
    if(!id||seen.has(id))throw Error("Duplicate or empty anchor: "+id);seen.add(id);headings.push({text,id});
    sections.push(`<h2 id="${id}">${inline(text)}</h2>`);
  } else if(block.startsWith("> ")) sections.push(`<blockquote><p>${inline(block.slice(2).replace(/\r?\n> ?/g," "))}</p></blockquote>`);
  else if(block.startsWith("- ")){
    const items=block.split(/\r?\n/);
    if(items.some(x=>!x.startsWith("- ")))throw Error("Only one-line link lists are supported");
    sections.push(`<ul>\n${items.map(x=>`  <li>${inline(x.slice(2))}</li>`).join("\n")}\n</ul>`);
  } else sections.push(`<p>${inline(block.replace(/\r?\n/g," "))}</p>`);
 }
 const data=JSON.stringify({"@context":"https://schema.org","@type":"WebPage","@id":"https://nirayana.org/agents/#page","url":"https://nirayana.org/agents/","name":"Nirayana Agent mode","description":"Public factual reference for the open-source Nirayana sidereal and tropical ephemeris: data, package installation, MCP connection, accuracy and limitations.","isPartOf":{"@type":"WebSite","url":"https://nirayana.org/","name":"Nirayana"},"about":{"@id":"https://nirayana.org/#software"}},null,2);
 return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Nirayana Agent mode | Open-source ephemeris reference</title>
<meta name="description" content="A read-only, source-linked reference for the open-source Nirayana sidereal and tropical ephemeris: packages, MCP, astronomical data, accuracy and limitations.">
<meta name="color-scheme" content="light dark">
<link rel="canonical" href="https://nirayana.org/agents/">
<link rel="alternate" type="text/markdown" href="https://nirayana.org/agents/index.md" title="Nirayana raw Markdown reference">
<link rel="describedby" href="https://nirayana.org/llms.txt">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="agent.css?v=1">
<meta property="og:type" content="website">
<meta property="og:url" content="https://nirayana.org/agents/">
<meta property="og:title" content="Nirayana: Agent mode">
<meta property="og:description" content="Read the facts, versions, data sources and limitations, without the demo.">
<meta property="og:image" content="https://nirayana.org/og.jpg">
<script type="application/ld+json">
${data}
</script>
</head>
<body>
<a class="skip-link" href="#reference">Skip to reference</a>
<header class="masthead">
  <div class="frame mast-inner">
    <a class="wordmark" href="/" aria-label="Nirayana home">Nirayana<span aria-hidden="true">.</span></a>
    <nav class="mode" aria-label="Site mode"><a href="/">Human site</a><a href="/agents/" aria-current="page">Agent mode</a></nav>
    <a class="raw-link" href="/agents/index.md" type="text/markdown">Raw Markdown <span aria-hidden="true">↗</span></a>
  </div>
</header>
<main id="reference" class="frame reference">
  <article>
    <p class="eyebrow">Public reference · read-only</p>
    <h1>${inline(title)}</h1>
    <p class="format-note">Reference formats: <a href="/agents/index.md" type="text/markdown">Markdown</a> · <a href="/llms-full.txt">Full plain text</a>. <a href="/llms.txt">Resource index</a>.</p>
${sections.join("\n\n")}
  </article>
  <aside class="reference-aside">
    <nav aria-label="On this page"><p>On this page</p><ul>
${headings.map(({text,id})=>`      <li><a href="#${id}">${escapeHtml(text)}</a></li>`).join("\n")}
    </ul></nav>
  </aside>
</main>
<footer class="frame reference-footer">
  <p>Generated from the public Markdown reference. No script or account is required to read it.</p>
  <nav aria-label="Other resources"><a href="/">Human site</a> · <a href="/playground/">Playground</a> · <a href="https://github.com/nirayana/nirayana">Source</a></nav>
</footer>
</body>
</html>
`;
}

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const md = readFileSync(resolve(root, "docs/agents/index.md"), "utf8");
const files = {"docs/agents/index.html": render(md), "docs/llms-full.txt": md};
for (const [path, content] of Object.entries(files)) {
  const file = resolve(root, path);
  if (process.argv.includes("--check")) {
    if (readFileSync(file, "utf8") !== content) throw Error("Stale generated reference: " + path);
  } else writeFileSync(file, content);
}
console.log(process.argv.includes("--check") ? "Agent reference matches Markdown source" : "Agent reference generated");
