import fs from "node:fs";
import path from "node:path";
import katex from "katex";
import {Marked} from "marked";
const source="content/freshman-math", output="public/freshman-math/articles";
fs.mkdirSync(output,{recursive:true});
const issues=[],report={articles:0,formulae:0};
const esc=s=>s.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;");
const files=fs.readdirSync(source).filter(f=>/^mth02[68]-[a-z0-9-]+\.md$/.test(f)).sort();
for(const file of files){
 const id=file.slice(0,-3);
 let text=fs.readFileSync(path.join(source,file),"utf8").replace(/^\uFEFF/,"").replace(/<!--[^]*?-->/g,"").trim();
 // Site header provides course and title. Remove only the redundant initial title/ID, keeping the complete teaching content.
 text=text.replace(/^# [^\n]+\n/,"").replace(/^\s*[^\n]*MTH02[68]\s*(?:\/|·)\s*§[^\n]*\n/i,"\n").replace(/^\s*(?:\*\*Node ID:\*\*|Node ID:)?\s*`mth02[68]-[a-z0-9-]+`[^\n]*\n/im,"\n");
 const tokens=[];function hold(html){const token="ZHMATHTOKEN"+tokens.length+"END";tokens.push([token,html]);return token;}
 // Keep fenced diagrams and literal code away from the math scanner.
 text=text.replace(/^```[^\n]*\n([\s\S]*?)^```[ \t]*$/gm,(_,s)=>"\n\n"+hold("<pre><code>"+esc(s)+"</code></pre>")+"\n\n")
          .replace(/`([^`\n]+)`/g,(_,s)=>hold("<code>"+esc(s)+"</code>"));
 function formula(tex,display){
  try{
   const rendered=katex.renderToString(tex.trim(),{displayMode:display,throwOnError:true,trust:false,strict:"ignore",output:"htmlAndMathml"});
   report.formulae++;return hold(display?'<div class="physics-equation">'+rendered+'</div>':rendered);
  }catch(e){issues.push(id+" | "+e.message+" | "+tex.slice(0,200));return hold('<span class="physics-math-fallback">'+esc(tex)+'</span>');}
 }
 text=text.replace(/(?<!\\)\\\[([\s\S]*?)(?<!\\)\\\]/g,(_,tex)=>"\n\n"+formula(tex,true)+"\n\n")
          .replace(/\$\$([\s\S]*?)\$\$/g,(_,tex)=>"\n\n"+formula(tex,true)+"\n\n")
          .replace(/(?<!\\)\\\(([\s\S]*?)(?<!\\)\\\)/g,(_,tex)=>formula(tex,false))
          .replace(/(?<![\\$])\$([^\n$]+?)\$(?!\$)/g,(_,tex)=>formula(tex,false));
 if(/(?<!\\)\\[\[\]()]/.test(text)||/\$\$/.test(text))issues.push(id+" unmatched math delimiter");
 const renderer={
  html(token){return esc(token.text);},
  image({text}){return esc(text);},
  link({href,tokens}){const label=this.parser.parseInline(tokens);return /^\/study\?concept=mth02[68]-[a-z0-9-]+$/.test(href)?'<a href="'+esc(href)+'">'+label+'</a>':label;},
  heading({tokens,depth}){const level=Math.max(2,depth);return '<h'+level+'>'+this.parser.parseInline(tokens)+'</h'+level+'>';},
 };
 const marked=new Marked({gfm:true,renderer});
 let rendered=marked.parse(text);
 for(const [key,html] of tokens)rendered=rendered.replaceAll("<p>"+key+"</p>",html.startsWith("<div")||html.startsWith("<pre")?html:"<p>"+html+"</p>").replaceAll(key,html);
 rendered=rendered.replace(/<table>/g,'<div class="lesson-table-scroll"><table>').replace(/<\/table>/g,'</table></div>');
 if(/ZHMATHTOKEN\d+END|||/.test(rendered))issues.push(id+" leaked placeholder");
 if(/<script\b|<style\b|\son\w+=|javascript:/i.test(rendered))issues.push(id+" unsafe markup");
 if(rendered.length<2000||!rendered.includes("<p>"))issues.push(id+" empty article");
 fs.writeFileSync(path.join(output,id+".html"),rendered.trimStart());report.articles++;
}
console.log(JSON.stringify({...report,issues},null,2));if(issues.length)process.exitCode=1;
