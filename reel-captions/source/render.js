const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const caps=JSON.parse(fs.readFileSync('caps.json'));const b=await chromium.launch();
const p=await b.newPage({viewport:{width:720,height:1280}});await p.goto('file://'+process.cwd()+'/overlay.html');
await p.evaluate(c=>{CAPS=c},caps);await p.evaluate(()=>document.fonts.ready);
fs.mkdirSync('ov',{recursive:true});const N=+process.argv[2]||1560;
for(let i=0;i<N;i++){await p.evaluate(t=>setTime(t),i/30);await p.screenshot({path:`ov/${String(i).padStart(5,'0')}.png`,omitBackground:true});}
await b.close()})();
