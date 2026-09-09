import ts from 'typescript';
import fs from 'node:fs';
const files=['components/portal.tsx','components/portal-workspace.tsx','components/portal-controls.tsx','components/portal-metrics.tsx','components/portal-network.tsx','app/patents/page.tsx','lib/portal-demo.ts'];
const strings=new Set();
for(const file of files){const s=ts.createSourceFile(file,fs.readFileSync(file,'utf8'),ts.ScriptTarget.Latest,true,ts.ScriptKind.TSX);function visit(n){if(ts.isStringLiteralLike(n)||ts.isTemplateHead(n)||ts.isTemplateMiddle(n)||ts.isTemplateTail(n)||ts.isJsxText(n)){let v=n.text;if(ts.isJsxText(n))v=v.split(/\r?\n/).map(l=>l.trim()).filter(Boolean).join(' ');if(/[\u3400-\u9fff]/.test(v)&&!v.includes('import '))strings.add(v);}ts.forEachChild(n,visit);}visit(s);}
fs.mkdirSync('locales',{recursive:true});fs.writeFileSync('locales/source.json',JSON.stringify([...strings],null,2)+'\n');console.log(`${strings.size} source phrases; ${[...strings].join('').length} characters`);
