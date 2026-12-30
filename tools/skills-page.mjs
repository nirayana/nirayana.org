// SPDX-License-Identifier: MIT
// The collection index and six public Markdown skills are the single source.
import {readFileSync,writeFileSync} from "node:fs";
import {resolve,dirname} from "node:path";
import {fileURLToPath} from "node:url";
const root=resolve(dirname(fileURLToPath(import.meta.url)),"..");
const read=p=>readFileSync(resolve(root,p),"utf8");
const esc=s=>s.replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function inline(s){return esc(s).replace(/\[([^\]]+)\]\((https:\/\/[^)\s]+)\)/g,'<a href="$2">$1</a>')}
const md=read("docs/skills/index.md");
const blocks=md.trim().split(/\n\s*\n/);
const title=blocks.shift().slice(2),intro=blocks.shift().slice(2),version=blocks.shift();
let content="", current=null, count=0;
for(const block of blocks){
 if(block.startsWith("## ")){
  if(current)content+="</section>\n";
  current=block.slice(3); const id=current.toLowerCase().replace(/[^a-z0-9]+/g,"-");
  content+=`<section aria-labelledby="${id}"><h2 id="${id}">${esc(current)}</h2>\n`;
 } else if(block.startsWith("- ")){
  const matches=block.split("\n").map(s=>s.match(/^- \[([^\]]+)\]\((https:\/\/[^)]+)\)(?:: (.*))?$/));
  if(matches.some(x=>!x))throw Error("Invalid link list");
  if(current.startsWith("Choose your")){
   content+='<div class="skill-grid">\n';
   for(const [,name,url,summary] of matches){
    const path=new URL(url).pathname; if(!/^\/skills\/[a-z-]+\.md$/.test(path))throw Error("Unexpected skill path");
    const source=read("docs"+path);
    const version = ["/skills/birth-chart.md", "/skills/periods-transits.md"].includes(path) ? "v0.3 · 30 December 2026" : "v0.1 · 29 December 2026";
    if(!source.startsWith("# "+name+"\n")||!source.includes(version))throw Error("Skill metadata mismatch: "+path);
    ++count;
    content+=`<article class="skill-card"><h3>${esc(name)}</h3><p>${esc(summary)}</p><div class="skill-actions"><a href="${esc(path)}" type="text/markdown">Read Markdown<span class="sr-only"> for ${esc(name)}</span></a><button type="button" hidden data-copy="${esc(path)}" aria-label="Copy ${esc(name)} skill">Copy skill</button></div></article>\n`;
   }
   content+="</div>\n";
  } else content+="<ul>"+matches.map(([,name,url])=>`<li><a href="${esc(url)}">${esc(name)}</a></li>`).join("")+"</ul>\n";
 } else content+=`<p>${inline(block.replace(/\n/g," "))}</p>\n`;
}
if(current)content+="</section>\n";
if(count!==6)throw Error("Expected six skills");
const html=`<!doctype html>
<html lang="en"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Nirayana Skills | Choose how you explore the sky</title>
<meta name="description" content="Six optional, composable, user-selected Markdown skills for exploring the sky, birth charts, Jyotish and traditional timing at your preferred level of depth.">
<meta name="color-scheme" content="light dark">
<link rel="canonical" href="https://nirayana.org/skills/"><link rel="alternate" type="text/markdown" href="https://nirayana.org/skills/index.md">
<link rel="describedby" href="/llms.txt"><link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="/agents/agent.css?v=1"><link rel="stylesheet" href="/skills/skills.css?v=1">
<script src="/skills/copy.js" defer></script>
</head><body>
<a class="skip-link" href="#skills">Skip to skills</a>
<header class="masthead"><div class="frame mast-inner"><a class="wordmark" href="/" aria-label="Nirayana home">Nirayana<span aria-hidden="true">.</span></a><nav class="mode" aria-label="Site mode"><a href="/">Human site</a><a href="/agents/">Agent mode</a><a href="/skills/" aria-current="page">Skills</a></nav><a class="raw-link" href="/skills/index.md" type="text/markdown">Raw Markdown</a></div></header>
<main class="frame skills" id="skills"><div class="skills-hero"><p class="eyebrow">Optional reading guidance</p><h1>${esc(title)}</h1><p class="skills-intro">${esc(intro)}</p><p class="format-note">${esc(version)}</p></div>
${content}
<p id="copy-status" role="status" class="sr-only"></p>
</main><footer class="frame reference-footer"><nav aria-label="Other resources"><a href="/">Human site</a> · <a href="/agents/">Agent mode</a> · <a href="/playground/">Playground</a> · <a href="https://github.com/nirayana/nirayana">Source</a></nav></footer>
</body></html>\n`;
const out=resolve(root,"docs/skills/index.html");
if(process.argv.includes("--check")){if(readFileSync(out,"utf8")!==html)throw Error("Stale generated skills page");console.log("Skills page matches Markdown source");}else writeFileSync(out,html);
