import fs from "node:fs";
import path from "node:path";
import katex from "katex";
import {Marked} from "marked";
const source="content/physics", output="public/physics/articles", publicDir="public";
fs.mkdirSync(output,{recursive:true});
const issues=[], report={articles:0,formulae:0,figures:0,interactions:0};
const esc=s=>s.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;");
const files=fs.readdirSync(source).filter(f=>/^HS-PHY-(?:\d\d-\d\d|E05)\.md$/.test(f)).sort();
for(const file of files){
 const id=file.slice(0,-3); let text=fs.readFileSync(path.join(source,file),"utf8");
 const tokens=[]; function hold(html){const key="ZHPHYTOKEN"+tokens.length+"END";tokens.push([key,html]);return key;}
 function formula(tex,display){
  try{ const rendered=katex.renderToString(tex.trim(),{displayMode:display,throwOnError:true,trust:false,strict:"ignore",output:"htmlAndMathml"});
   report.formulae++; return hold(display?'<div class="physics-equation">'+rendered+'</div>':rendered);
  }catch(e){issues.push(id+" | "+e.message+" | "+tex.slice(0,150));return hold('<span class="physics-math-fallback">'+esc(tex)+'</span>');}
 }
 text=text.replace(/(?<!\\)\\\[([\s\S]*?)(?<!\\)\\\]/g,(_,tex)=>"\n\n"+formula(tex,true)+"\n\n")
          .replace(/\$\$([\s\S]*?)\$\$/g,(_,tex)=>"\n\n"+formula(tex,true)+"\n\n")
          .replace(/(?<!\\)\\\(([\s\S]*?)(?<!\\)\\\)/g,(_,tex)=>formula(tex,false))
          .replace(/(?<![\\$])\$([^\n$]+?)\$(?!\$)/g,(_,tex)=>formula(tex,false));
 text=text.replace(/^PHYSICS_INTERACTION_(HS-PHY-[\w-]+\.html)$/gm,(_,name)=>{
  if(!fs.existsSync(path.join(publicDir,"physics/interactions",name)))issues.push(id+" missing interaction "+name);
  report.interactions++;
  return hold('<details class="physics-interaction"><summary>打开交互演示</summary><iframe src="/physics/interactions/'+name+'" title="物理交互演示" loading="lazy" sandbox="allow-scripts" referrerpolicy="no-referrer"></iframe><a href="/physics/interactions/'+name+'" target="_blank" rel="noopener noreferrer">在独立页面打开演示</a></details>');
 });
 if(/(?<!\\)\\[\[\]()]/.test(text)||/\$\$/.test(text))issues.push(id+" unmatched math delimiter");
 const renderer={
  html(token){return esc(token.text);},
  image({href,text}){
   if(!/^\/physics\/figures\/[\w.-]+\.svg$/.test(href)||!fs.existsSync(path.join(publicDir,href.slice(1)))){issues.push(id+" invalid/missing image "+href);return esc(text);}
   report.figures++;
   return '<img class="physics-figure" src="'+href+'" alt="'+esc(text)+'" loading="lazy" decoding="async">';
  },
  link({href,tokens}){
   const label=this.parser.parseInline(tokens);
   return /^\/study\?concept=HS-PHY-[\w-]+$/.test(href)?'<a href="'+esc(href)+'">'+label+'</a>':label;
  },
  table(token){return false;},
  heading({tokens,depth}){const level=Math.max(2,depth);return '<h'+level+'>'+this.parser.parseInline(tokens)+'</h'+level+'>';},
 };
 const marked=new Marked({gfm:true,renderer});
 let rendered=marked.parse(text);
 for(const [key,html] of tokens) {
  rendered=rendered.replaceAll("<p>"+key+"</p>",html.startsWith("<div")||html.startsWith("<details")?html:"<p>"+html+"</p>").replaceAll(key,html);
 }
 rendered=rendered.replace(/<table>/g,'<div class="lesson-table-scroll"><table>').replace(/<\/table>/g,'</table></div>');
 // All HTML from the source is escaped; only vetted images, local links, fixed iframe markup, and KaTeX are emitted.
 if(/ZHPHYTOKEN\d+END|PHYSICS_INTERACTION_|||/.test(rendered))issues.push(id+" leaked placeholder");
 if(/<script\b|<style\b|\son\w+=|javascript:/i.test(rendered))issues.push(id+" unsafe markup");
 fs.writeFileSync(path.join(output,id+".html"),rendered);
 report.articles++;
}
console.log(JSON.stringify({...report,issues},null,2));if(issues.length)process.exitCode=1;
