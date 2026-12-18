const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1920,height:1080}});
await p.goto('file://'+process.argv[2]);await p.waitForTimeout(300);
const ts=process.argv.slice(3).map(Number);
for(const t of ts){await p.evaluate(t=>render(t),t);await p.screenshot({path:`${process.env.OUT}/p_${t}.jpg`,type:'jpeg',quality:70});}
await b.close();})();
