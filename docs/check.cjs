const {chromium}=require('playwright'), assert=require('node:assert/strict'), fs=require('node:fs');
(async()=>{
 const browser=await chromium.launch({channel:'chrome'});
 try{
 const ctx=await browser.newContext({acceptDownloads:true,colorScheme:'light',permissions:['clipboard-read','clipboard-write']});
 const p=await ctx.newPage(), errors=[];
 p.setDefaultTimeout(4000);
 p.on('pageerror',e=>errors.push(e.message));
 p.on('console',m=>{if(m.type()==='error')errors.push(m.text())});
 await p.goto(require('node:url').pathToFileURL(require('node:path').resolve('index.html')).href);
 const click=s=>p.click(s), key=k=>p.keyboard.press(k), visible=()=>p.isVisible('#details');
 const focus=()=>p.evaluate(()=>document.activeElement.id);
 const dark=()=>p.evaluate(()=>document.body.classList.contains('dark'));
 assert(!await dark());
 await click('#theme'); await p.reload();assert(await dark());
 await click('#theme'); await p.reload();assert(!await dark());console.log('themes persist');
 await p.waitForTimeout(650);
 await p.screenshot({path:'docs/desktop.png'});
 for(const width of [1280,768,430,390,320,667]){
   await p.setViewportSize({width,height:width===667?375:800});
   for(let i=0;i<2;i++){
    assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth && document.images[0].naturalWidth>0 && [...document.querySelectorAll('main li,main a,main button')].every(e=>e.scrollWidth<=e.clientWidth)));
    if(width===390 && i){await p.waitForTimeout(400);await p.screenshot({path:'docs/ai-mobile.png'})}
    await click('#contact');assert(await visible());
    assert(await p.evaluate(()=>{const d=document.querySelector('dialog');return d.scrollWidth<=d.clientWidth && d.offsetHeight<=innerHeight}));
    if(width===390 && i) {await p.waitForTimeout(400);await p.screenshot({path:'docs/mobile.png'})}
    await click('#close');assert(!await visible());
    await click('#theme');
   }
   console.log('layout',width);
 }
 await p.setViewportSize({width:1280,height:850});
 await p.focus('#contact');await key('Enter');assert.equal(await focus(),'close');
 for(const id of ['copy','email','mail-app','linkedin']){await key('Tab');assert.equal(await focus(),id)}
 await key('Escape');assert(!await visible());await p.waitForTimeout(80);assert.equal(await focus(),'contact');
 await click('#contact');await p.mouse.click(5,5);assert(!await visible());console.log('keyboard and backdrop');
 const [download]=await Promise.all([p.waitForEvent('download',{timeout:8000}),click('[download]')]);
 assert(fs.readFileSync(await download.path()).equals(fs.readFileSync('assets/resume.pdf')));console.log('CV bytes match');
 await click('#contact');
 await click('#copy'); await p.waitForSelector('#status:text-is("Email copied!")');
 assert.equal(await p.evaluate(()=>navigator.clipboard.readText()),'jayasuriya2811@gmail.com');
 await p.evaluate(()=>Object.defineProperty(navigator,'clipboard',{value:undefined,configurable:true}));
 await click('#copy');assert.equal(await p.evaluate(()=>getSelection().toString()),'jayasuriya2811@gmail.com');
 const url=new URL(await p.locator('#email').getAttribute('href'));
 assert.equal(url.origin,'https://mail.google.com');
 assert.equal(url.searchParams.get('view'),'cm');
 assert.equal(url.searchParams.get('to'),'jayasuriya2811@gmail.com');
 await ctx.route('https://**/*',route=>route.fulfill({status:200,contentType:'text/html',body:'<title>Offline test</title>'}));
 const [compose]=await Promise.all([ctx.waitForEvent('page',{timeout:15000}),click('#email')]);
 assert.equal(compose.url(),url.href);
 console.log('Gmail tab',new URL(compose.url()).hostname);
 await compose.close();
 await p.evaluate(()=>document.addEventListener('click',e=>{const a=e.target.closest('a');if(a){e.preventDefault();window.destination=a.href}}));
 for(const s of ['#email','#mail-app','#linkedin','#close','nav a:first-child','nav a:last-child']){
   await click(s);if(s!=='#close')console.log(s,await p.evaluate(()=>window.destination));
 }
 console.log('errors',errors);assert.equal(errors.length,0);
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});






