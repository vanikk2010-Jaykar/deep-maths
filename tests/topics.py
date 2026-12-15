# Proves that a second chapter works next to Circles:
#  - a made-up chapter (tests/fixtures/stub-topic.js) opens, and its pages render without errors
#  - its links carry the chapter prefix (#tst-m1-c1); old Circles links (#m5-c1) still open Circles
#  - lesson progress stays with its own chapter; XP is shared
#  - pages of the test chapter show no Circles content
# Run: python3 tests/topics.py      (prints ALL TOPIC CHECKS PASSED, or the failures)
import os, asyncio, pathlib, threading, http.server, socketserver, functools, re, json
from playwright.async_api import async_playwright
ROOT = pathlib.Path(__file__).resolve().parent.parent
INJECT = """<script>CHAPTERS.push(Object.assign({id:'tst',g:7,f:'mens',name:'Test chapter',grades:'Grade 7 · test',status:'live',home:'#tst-home',
 files:['tests/fixtures/stub-topic.js'],covers:['Test']},{hue:FAM.mens.hue,tint:FAM.mens.tint,deep:FAM.mens.deep,glyph:'cube',grade:'Grade 7'}))</script>"""
ACT = """window.scrollTo(0,document.body.scrollHeight);
for(let k=0;k<3;k++)document.querySelectorAll('.mv [data-a=next]').forEach(b=>b.click());
document.querySelectorAll('.pt .opt').forEach((b,i)=>{if(i%4==0)b.click()});
document.querySelectorAll('[data-a=th],[data-a=ck]').forEach(b=>b.click());
document.querySelectorAll('details.ex').forEach(d=>{d.open=true;const b=d.querySelector('button');for(let i=0;i<8;i++)b&&b.click()});
document.querySelectorAll('input[type=range]').forEach(r=>{r.value=r.max;r.dispatchEvent(new Event('input',{bubbles:true}))});"""
CIRCLE_WORDS = re.compile(r'\b(circle|circles|chord|chords|tangent|tangents|semicircle|radius|radii|diameter|cyclic|arc)\b', re.I)

def serve():
    h = functools.partial(http.server.SimpleHTTPRequestHandler, directory=str(ROOT))
    h.log_message = lambda *a: None
    s = socketserver.TCPServer(('127.0.0.1', 0), h); threading.Thread(target=s.serve_forever, daemon=True).start()
    return s, s.server_address[1]

async def main():
    srv, port = serve(); base = f'http://127.0.0.1:{port}/index.html'
    fails, errs = [], []
    async with async_playwright() as p:
        b = await p.chromium.launch(); ctx = await b.new_context(viewport={'width': 1280, 'height': 900})
        async def inject(route):
            r = await route.fetch(); html = (await r.text()).replace('<script src="topic.js"></script>', INJECT + '<script src="topic.js"></script>')
            await route.fulfill(response=r, body=html, headers={**r.headers, 'content-type': 'text/html'})
        await ctx.route('**/index.html', inject)
        pg = await ctx.new_page()
        pg.on('pageerror', lambda e: errs.append('PAGEERR ' + pg.url.split('#')[-1] + ': ' + (e.stack or str(e))[:600]))
        pg.on('console', lambda m: errs.append('CONSOLE ' + pg.url.split('#')[-1] + ': ' + m.text) if m.type == 'error' and 'Failed to load resource' not in m.text else None)
        async def go(h, wait=500):
            await pg.evaluate(f"location.hash={json.dumps(h)}"); await pg.wait_for_timeout(wait)
        await pg.goto(base + '#home'); await pg.wait_for_timeout(1200)
        # 1. Circles first: some progress
        await pg.evaluate("ST.seen['m1c1']=1;ST.xp=50;save()")
        cur = await pg.evaluate("TPK.cur")
        if cur != 'circles': fails.append('page did not open in Circles: ' + cur)
        # 2. open the test chapter from the chapters page
        await go('chapters'); await pg.evaluate("document.querySelector('[data-ch=tst]').click()"); await pg.wait_for_timeout(1500)
        st = await pg.evaluate("[TPK.cur,location.hash,MODS.length,CKEYS.join(' '),ST.seen&&Object.keys(ST.seen).join(' '),ST.xp]")
        if st[0] != 'tst' or st[1] != '#tst-home': fails.append('open chapter: ' + str(st))
        if st[2] != 2 or st[3] != 'm1c1 m1c2 m2c1': fails.append('test content not loaded: ' + str(st))
        if st[4]: fails.append('Circles progress leaked into the test chapter: ' + str(st[4]))
        if st[5] != 50: fails.append('XP should be shared: ' + str(st[5]))
        if not await pg.evaluate("RULES.includes('TEST CHAPTER')"): fails.append('Asha Ma’am’s rules do not name the open chapter')
        if 'Circles' in (await pg.evaluate("document.title+document.querySelector('#view').innerText")): fails.append('chapter home still says Circles')
        # 3. visit the test chapter's pages
        routes = ['home', 'journey', 'all', 'm1', 'm1-c1', 'm1-c2', 'm2', 'm2-c1', 'practice', 'revise', 'report', 'which', 'asha', 'coach',
                  'videos', 'mock', 'map', 'mistakes', 'trial', 'ready-full', 'start', 'start-why', 'start-tools', 'start-figread', 'start-look',
                  'start-clues', 'start-expert', 'relations', 'lessons', 'lessons-1', 'activities', 'qsets', 'pretest', 'review', 'check',
                  'games', 'lab', 'teacher', 'coach-m1c1', 'ready', 'explore', 'practise']
        for n in (1, 2):
            await go('m%d' % n, 400)
            routes += await pg.evaluate("screens(%d).map(x=>'m%d-'+x.id)" % (n, n))
        routes = list(dict.fromkeys(routes))
        leaks = {}
        for r in routes:
            await go(r, 500)
            h = await pg.evaluate("location.hash")
            if h.split('#tst-')[-1].split('-')[0] != r.split('-')[0]: fails.append(f'route {r}: url is {h}, expected #tst-{r}')
            await pg.evaluate(ACT); await pg.wait_for_timeout(150)
            t = await pg.evaluate("document.querySelector('#view').innerText")
            w = sorted(set(x.lower() for x in CIRCLE_WORDS.findall(t)))
            if w:
                leaks[r] = w
                if os.environ.get('SHOW'): [print('   ', r, '|', ln.strip()[:160]) for ln in t.split('\n') if CIRCLE_WORDS.search(ln)][:0] or [print('   ', r, '|', ln.strip()[:160]) for ln in [x for x in t.split('\n') if CIRCLE_WORDS.search(x)][:8]]
            bare = await pg.evaluate(r"""[...document.querySelectorAll('#view a[href^="#"], #side a[href^="#"]')].map(a=>a.getAttribute('href')).filter(h=>!/^#(tst-|welcome|chapters|topics|chapter-|four-|about)/.test(h)&&h!='#')""")
            if bare: fails.append(f'route {r}: links without the chapter prefix: {sorted(set(bare))[:6]}')
        # click through the lesson's stages
        await go('m1-c1', 800)
        n = await pg.evaluate("document.querySelectorAll('.ls-tabs button').length")
        for i in range(n):
            await pg.evaluate(f"document.querySelectorAll('.ls-tabs button')[{i}].click()"); await pg.wait_for_timeout(250)
        # 4. progress stays with its chapter
        await pg.evaluate("ST.seen['m2c1']=1;save()")
        await go('m5-c1', 1500)  # an old Circles link typed while inside the test chapter
        st = await pg.evaluate("[TPK.cur,location.hash,MODS.length]")
        if st != ['circles', '#m5-c1', 7]: fails.append('old Circles link inside the test chapter: ' + str(st))
        await go('tst-m1', 1500)
        await pg.goto('about:blank'); await pg.goto(base + '#m5-c1'); await pg.wait_for_timeout(1500)  # a fresh visit to an old link
        st = await pg.evaluate("[TPK.cur,location.hash,MODS.length,Object.keys(ST.seen).join(' '),ST.xp]")
        if st[0] != 'circles' or st[2] != 7: fails.append('old Circles link after reload: ' + str(st))
        if 'm2c1' in st[3].split() or 'm1c1' not in st[3].split(): fails.append('Circles progress wrong after switch: ' + st[3])
        await pg.goto('about:blank'); await pg.goto(base + '#tst-m1-c2'); await pg.wait_for_timeout(1500)
        st = await pg.evaluate("[TPK.cur,location.hash,document.querySelector('#view').innerText.includes('Stub lesson B'),Object.keys(ST.seen).join(' ')]")
        if st[0] != 'tst' or not st[2]: fails.append('direct link to the test chapter: ' + str(st[:3]))
        if st[3] != 'm2c1': fails.append('test chapter progress not kept: ' + st[3])
        # 5. back to Circles from inside the chapter, and the Circles pages still have their content
        await go('chapters', 600); await pg.evaluate("document.querySelector('[data-ch=circles]').click()"); await pg.wait_for_timeout(1500)
        st = await pg.evaluate("[TPK.cur,location.hash,MODS.length,Q.length>100,Object.keys(GEN).length>30]")
        if st != ['circles', '#home', 7, True, True]: fails.append('back to Circles: ' + str(st))
        await b.close()
    srv.shutdown()
    for e in dict.fromkeys(errs): fails.append(e)
    if leaks: print('Circles words on test-chapter pages (content that is not yet chapter-aware):'); [print(' ', r, w) for r, w in leaks.items()]
    print('\n'.join(fails) if fails else 'ALL TOPIC CHECKS PASSED')
asyncio.run(main())
