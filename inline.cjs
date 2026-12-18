const fs=require('fs'),p=require('path');const d='dist';
let html=fs.readFileSync(p.join(d,'index.html'),'utf8');
const css=fs.readFileSync(p.join(d,'assets',fs.readdirSync(d+'/assets').find(f=>f.endsWith('.css'))),'utf8');
const js=fs.readFileSync(p.join(d,'assets',fs.readdirSync(d+'/assets').find(f=>f.endsWith('.js'))),'utf8');
html=html.replace(/<link[^>]*stylesheet[^>]*>/,()=>`<style>${css}</style>`).replace(/<script[^>]*src=[^>]*><\/script>/,'');
html=html.replace('</body>',()=>`<script type="module">${js.replace(/<\/script/g,'<\\/script')}</script></body>`);
fs.writeFileSync(process.argv[2],html);console.log(fs.statSync(process.argv[2]).size);
