// Makes ../ebike-dms/index.html and ../ebike-installment/index.html from src/*, each one file that opens with a double click: node build.mjs
import{readFileSync as r,writeFileSync as w,mkdirSync}from'node:fs';const f=n=>r('src/'+n),b=n=>f(n).toString('base64');
const css=`@font-face{font-family:Inter;font-weight:100 900;src:url(data:font/woff2;base64,${b('inter.woff2')})}@font-face{font-family:Archivo;font-weight:900;src:url(data:font/woff2;base64,${b('archivo-900.woff2')})}`+f('style.css');
for(const [mode,title,dir] of [['dms','eBike DMS Demo','ebike-dms'],['inst','eBike Installment Demo','ebike-installment']]){
const js=`const MODE='${mode}';\n`+['data','icons','app','views','actions'].map(n=>f(n+'.js')).join('\n');mkdirSync('../'+dir,{recursive:true});
w(`../${dir}/index.html`,`<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex"><meta name="theme-color" content="#0b1124"><title>${title} | EV Mandi</title><style>${css}</style></head><body><div id="app"></div><div id="modal"></div><script>${js.replace(/<\/script/g,'<\\/script')}</script></body></html>`)}
