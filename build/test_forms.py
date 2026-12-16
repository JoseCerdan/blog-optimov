from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(); pg=b.new_page(); hits=[]
    pg.route("**/formsubmit.co/**", lambda r:(hits.append(r.request.post_data), r.fulfill(json={"success":"true"})))
    pg.goto("file:///home/claude/blog-optimov/index.html#home"); pg.wait_for_timeout(400)
    pg.fill("form.nlf input[type=email]","test@example.com"); pg.click("form.nlf button"); pg.wait_for_timeout(500)
    print(hits, pg.inner_text("form.nlf"))
