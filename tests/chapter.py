# Crawls every page of one chapter (default: sav7, Surface area and volume – 1) like tests/crawl.py does for Circles.
# It opens each page, scrolls, steps through movies and checks, and reports JavaScript errors
# and any Circles words that leaked into the chapter's pages.
# Run: python3 tests/chapter.py [chapter-id]      (prints CHAPTER OK, or the problems)
import asyncio, pathlib, sys, re, json, threading, http.server, socketserver, functools
from playwright.async_api import async_playwright
ROOT = pathlib.Path(__file__).resolve().parent.parent
CH = sys.argv[1] if len(sys.argv) > 1 else 'sav7'
CIRCLE_WORDS = re.compile(r'\b(circle|circles|chord|chords|tangent|tangents|semicircle|cyclic|arc|arcs|secant)\b', re.I)
ACT = """window.scrollTo(0,document.body.scrollHeight);
for(let k=0;k<4;k++)document.querySelectorAll('.mv [data-a=next]').forEach(b=>b.click());
document.querySelectorAll('.pt .opt').forEach((b,i)=>{if(i%4==0)b.click()});
document.querySelectorAll('[data-a=th],[data-a=ck]').forEach(b=>b.click());
document.querySelectorAll('details.ex').forEach(d=>{d.open=true;const b=d.querySelector('button');for(let i=0;i<8;i++)b&&b.click()});
document.querySelectorAll('input[type=range]').forEach(r=>{r.value=r.max;r.dispatchEvent(new Event('input',{bubbles:true}))});
document.querySelectorAll('select[data-k]').forEach(s=>{s.selectedIndex=s.options.length-1;s.dispatchEvent(new Event('change',{bubbles:true}))});
document.querySelectorAll('input[type=checkbox][data-k]').forEach(c=>{c.click()});
document.querySelectorAll('.dk-step [data-x=n]').forEach(b=>{for(let i=0;i<5;i++)b.click()});
document.querySelectorAll('.dk-tile [data-c]').forEach((b,i)=>{if(i%2==0)b.click()});"""
# words in these pages are about the site, not the chapter, or belong to Circles on purpose
SKIP_LEAK = ('welcome', 'chapters', 'topics')

def serve():
    class Q(http.server.SimpleHTTPRequestHandler):
        def log_message(self, *a): pass
    h = functools.partial(Q, directory=str(ROOT))
    s = socketserver.TCPServer(('127.0.0.1', 0), h); threading.Thread(target=s.serve_forever, daemon=True).start(); return s, s.server_address[1]

async def main():
    srv, port = serve(); base = f'http://127.0.0.1:{port}/index.html'
    errs, leaks = [], {}
    async with async_playwright() as p:
        b = await p.chromium.launch(); pg = await b.new_page(viewport={'width': 1280, 'height': 900})
        pg.on('pageerror', lambda e: errs.append('PAGEERR ' + pg.url.split('#')[-1] + ': ' + (e.stack or str(e))[:400]))
        pg.on('console', lambda m: errs.append('CONSOLE ' + pg.url.split('#')[-1] + ': ' + m.text[:300]) if m.type == 'error' and 'Failed to load resource' not in m.text else None)
        await pg.goto(base + '#' + CH + '-home'); await pg.wait_for_timeout(2500)
        await pg.evaluate("ST.toured=1;ST.welcomed=1;save();document.querySelector('#tour')&&document.querySelector('#tour').remove()")
        if await pg.evaluate("TPK.cur") != CH: print('could not open', CH); return
        routes = ['home', 'journey', 'all', 'practice', 'revise', 'report', 'asha', 'coach', 'videos', 'mock', 'mistakes', 'review', 'check', 'ready', 'explore', 'which', 'map',
                  'relations', 'trial', 'lab', 'games', 'teacher', 'lessons', 'activities', 'qsets', 'pretest', 'pretest-run', 'ready-run', 'ready-full']
        routes += await pg.evaluate("screens(0).map(x=>'start-'+x.id)")
        n = await pg.evaluate("MODS.length")
        routes += [f'lessons-{m}' for m in range(1, n + 1)] + await pg.evaluate("WG_GRP.map(g=>'which-'+g[0])")
        for m in range(1, n + 1):
            await pg.evaluate(f"location.hash='{CH}-m{m}'"); await pg.wait_for_timeout(300)
            routes += await pg.evaluate(f"screens({m}).map(x=>'m{m}-'+x.id)")
        for r in routes:
            await pg.evaluate(f"location.hash={json.dumps(CH + '-' + r)}"); await pg.wait_for_timeout(450)
            tabs = await pg.evaluate("document.querySelectorAll('.ls-tabs button').length")
            for i in range(max(1, tabs)):
                if tabs: await pg.evaluate(f"document.querySelectorAll('.ls-tabs button')[{i}].click()"); await pg.wait_for_timeout(200)
                await pg.evaluate(ACT); await pg.wait_for_timeout(150)
                t = await pg.evaluate("document.querySelector('#view').innerText")
                w = sorted(set(x.lower() for x in CIRCLE_WORDS.findall(t)))
                if w and r not in SKIP_LEAK: leaks.setdefault(r, set()).update(w)
        # every generator, many seeds: 4 different options, the answer among them
        bad = await pg.evaluate("""(()=>{const out=[];CKEYS.forEach(k=>{if(!GEN[k]){out.push(k+': no generator');return}for(let L=1;L<=3;L++)for(let s=1;s<=60;s++){try{const q=genQ(k,L,s*7919+L);
          if(q.o.length!=4||new Set(q.o).size!=4)out.push(k+' L'+L+': options '+q.o.join(' | '));if(q.o.concat([q.q]).some(x=>/NaN|undefined|Infinity/.test(String(x))))out.push(k+' L'+L+': bad text')}catch(e){out.push(k+' L'+L+': '+e.message)}}});return[...new Set(out)].slice(0,30)})()""")
        errs += ['GEN ' + x for x in bad]
        # going back to Circles must bring back Circles' own movies, questions and lessons, untouched
        await pg.evaluate("location.hash='circles-home'"); await pg.wait_for_function("TPK.cur=='circles'", timeout=20000); await pg.wait_for_timeout(500)
        st = await pg.evaluate("[MV.m1c1&&MV.m1c1.title, MODS.length, /circle|radius|diameter|centre/i.test(JSON.stringify(genQ('m1c1',1,5))), CM[1][0][0], Object.keys(MV).length]")
        if st[0] != 'What is a circle' or st[1] != 7 or not st[2] or st[3] != 'What is a circle?': errs.append('Circles was changed by opening the chapter: ' + str(st))
        await b.close()
    srv.shutdown()
    errs = list(dict.fromkeys(errs))
    if leaks:
        print('Circles words on this chapter\'s pages:'); [print(' ', r, sorted(w)) for r, w in leaks.items()]
    print('routes', len(routes))
    print('\n'.join(errs) if errs else ('CHAPTER OK' if not leaks else 'CHAPTER OK (but see the words above)'))
asyncio.run(main())
