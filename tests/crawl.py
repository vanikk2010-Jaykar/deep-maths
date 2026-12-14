# Visits every page of the site and reports any JavaScript error.
# Setup once:  pip install playwright && playwright install chromium
# Run:         python3 tests/crawl.py
import pathlib
ROOT=pathlib.Path(__file__).resolve().parent.parent/'index.html'
import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--no-sandbox','--allow-file-access-from-files'])
        pg=await b.new_page(viewport={'width':1280,'height':900})
        errs=[]
        pg.on('pageerror',lambda e: errs.append('PAGEERR '+pg.url.split('#')[-1]+': '+str(e)))
        pg.on('console',lambda m: errs.append('CONSOLE '+pg.url.split('#')[-1]+': '+m.text) if m.type=='error' and 'ERR_TUNNEL' not in m.text and 'Failed to load resource' not in m.text else None)
        await pg.goto(ROOT.as_uri());await pg.wait_for_timeout(800)
        routes=['trial','observe','explore','report','ready-full','report','start-tools','four-0','four-2','which','which-ang','map','relations','relations-chord','lessons','lessons-3','lessons-7','activities','activities-lab9','qsets','qsets-3-S','qsets-2-T','welcome','about','about-discover','about-journey','about-mistakes','about-tutor','about-sticks','about-exact','about-teachers','chapters','chapter-trig10','topics','home','journey','pretest','review','report','check','mistakes','mistakes-C2-1','asha','start','start-look','start-clues','start-expert','practice','games','videos','lab','teacher','revise','mock','coach','coach-m5c1','coach-m7c11','coach-m2c3','coach-m6c3','deep-m5c1','deep-m3c2','m5-c1','all','revise','ready','practise','explore','start-why','start-figread','start-tools']
        for n in range(1,8):
            ids=await pg.evaluate(f"(()=>{{location.hash='m{n}';return null}})()")
            await pg.wait_for_timeout(300)
            hs=await pg.evaluate(f"screens({n}).map(x=>'m{n}-'+x.id)")
            routes+=hs
        for r in routes:
            await pg.evaluate(f"location.hash='{r}'");await pg.wait_for_timeout(250)
            # scroll to trigger lazy widgets
            await pg.evaluate("window.scrollTo(0,document.body.scrollHeight)");await pg.wait_for_timeout(250)
            # click every Next in movies a few times
            for _ in range(3):
                await pg.evaluate("document.querySelectorAll('.mv [data-a=next]').forEach(b=>b.click())");await pg.wait_for_timeout(60)
            await pg.evaluate("document.querySelectorAll('.mv-dots button:last-child').forEach(b=>b.click())");await pg.wait_for_timeout(100)
            # answer first option of checks and click think buttons
            await pg.evaluate("document.querySelectorAll('.pt .opt').forEach((b,i)=>{if(i%4==0)b.click()})")
            await pg.evaluate("document.querySelectorAll('[data-a=th]').forEach(b=>{b.click();b.click()})")
            await pg.evaluate("document.querySelectorAll('[data-a=ck]').forEach(b=>b.click())")
            await pg.evaluate("document.querySelectorAll('details.ex').forEach(d=>{d.open=true;const b=d.querySelector('button');for(let i=0;i<8;i++)b&&b.click()})")
            await pg.evaluate("document.querySelectorAll('.spfig[data-i],.spopts .opt').forEach((b,i)=>{if(i<2)b.click()})")
            await pg.evaluate("document.querySelectorAll('.hunt .hit').forEach(g=>g.dispatchEvent(new MouseEvent('click',{bubbles:true})))")
            await pg.evaluate("document.querySelectorAll('.rc-card').forEach(b=>b.click())")
            await pg.evaluate("document.querySelectorAll('input[type=range]').forEach(r=>{r.value=r.max;r.dispatchEvent(new Event('input',{bubbles:true}))})")
            await pg.evaluate("document.querySelectorAll('select[data-k]').forEach(s=>{s.selectedIndex=s.options.length-1;s.dispatchEvent(new Event('change',{bubbles:true}))})")
            await pg.wait_for_timeout(120)
        # games tabs
        await pg.evaluate("location.hash='games'");await pg.wait_for_timeout(300)
        for i in range(4):
            await pg.evaluate(f"document.querySelectorAll('#gtabs .pill')[{i}].click()");await pg.wait_for_timeout(200)
            await pg.evaluate("const q=document.querySelector('#qa');if(q){q.value=1;document.querySelector('#qc').click();document.querySelector('#nx')&&document.querySelector('#nx').click()}const n=document.querySelector('[data-n]');if(n){n.click();document.querySelector('#pn')&&document.querySelector('#pn').click()}");await pg.wait_for_timeout(200)
        # videos open
        await pg.evaluate("location.hash='videos'");await pg.wait_for_timeout(300)
        await pg.evaluate("document.querySelectorAll('.vbtn').forEach(b=>b.click())");await pg.wait_for_timeout(1500)
        vs=await pg.evaluate("[...document.querySelectorAll('video')].map(v=>[v.src.split('/').pop(),v.readyState,v.duration])")
        print('videos',vs)
        print('routes',len(routes))
        print('\n'.join(dict.fromkeys(errs)) or 'NO ERRORS')
        await b.close()
asyncio.run(main())
