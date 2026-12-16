from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch()
    for loc in ["en-US","es-ES"]:
        ctx=b.new_context(locale=loc,viewport={"width":1280,"height":900}); pg=ctx.new_page(); errs=[]
        pg.on("pageerror",lambda e:errs.append(str(e)))
        for v in ["home","work","about","articles","physio"]:
            pg.goto(f"file:///home/claude/blog-optimov/index.html#{v}"); pg.wait_for_timeout(500)
            pg.screenshot(path=f"/tmp/d_{loc}_{v}.png",full_page=True)
        print(loc, pg.title(), errs)
