// One-time source migration. Domain values and event handlers are deliberately unchanged.
import ts from 'typescript';
import fs from 'node:fs';
const files=['components/portal.tsx','components/portal-workspace.tsx','components/portal-controls.tsx','components/portal-metrics.tsx','components/portal-network.tsx','app/patents/page.tsx'];
const attributes=new Set(['label','placeholder','title','aria-label','alt']);
for(const file of files){
 const original=fs.readFileSync(file,'utf8');
 if(original.includes('/* localized-jsx */'))continue;
 const source=ts.createSourceFile(file,original,ts.ScriptTarget.Latest,true,ts.ScriptKind.TSX);
 const edits=[];
 function walk(node){
   if(ts.isFunctionDeclaration(node)&&node.name&&/^[A-Z]/.test(node.name.text)&&node.body){edits.push([node.body.getStart(source)+1,node.body.getStart(source)+1,'\n const { t, locale, intlLocale } = useLocale();\n']);}
   if(ts.isJsxText(node)&&node.text.trim()){
     const text=node.text.split(/\r?\n/).map(l=>l.trim()).filter(Boolean).join(' ');
     if(/[\p{L}]/u.test(text))edits.push([node.pos,node.end,`{t(${JSON.stringify(text)})}`]);
   }
   if(ts.isJsxExpression(node)&&node.expression){
     const p=node.parent;
     if(ts.isJsxElement(p)||ts.isJsxFragment(p)){edits.push([node.expression.getStart(source),node.expression.getStart(source),'t(']);edits.push([node.expression.end,node.expression.end,')']);}
     if(ts.isJsxAttribute(p)&&attributes.has(p.name.text)){edits.push([node.expression.getStart(source),node.expression.getStart(source),'t(']);edits.push([node.expression.end,node.expression.end,')']);}
   }
   if(ts.isJsxAttribute(node)&&attributes.has(node.name.text)&&node.initializer&&ts.isStringLiteral(node.initializer))edits.push([node.initializer.getStart(source),node.initializer.end,`{t(${JSON.stringify(node.initializer.text)})}`]);
   ts.forEachChild(node,walk);
 }
 walk(source);edits.sort((a,b)=>b[0]-a[0]);let text=original;for(const [a,b,v]of edits)text=text.slice(0,a)+v+text.slice(b);
 const imp="\n/* localized-jsx */\nimport { useLocale } from '@/components/locale-provider';\n";
 text=text.startsWith("'use client';")?text.replace("'use client';","'use client';"+imp):"'use client';"+imp+text;
 fs.writeFileSync(file,text);
}
