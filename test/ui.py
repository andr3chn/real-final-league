import sys,os,json,subprocess,time,pathlib
from playwright.sync_api import sync_playwright
ex=next((str(x) for b in("/opt/pw-browsers",os.path.expanduser("~/.cache/ms-playwright")) for x in pathlib.Path(b).glob("chromium-*/chrome-linux*/chrome")),None)
scene=sys.argv[1];out=sys.argv[2];os.makedirs(out,exist_ok=True)
sv=subprocess.Popen(["node","test/dev.js",scene],env={**os.environ,"PORT":"4100"});time.sleep(9 if scene!='x' else 3)
try:
  L=json.load(open("test/links.json"))
  with sync_playwright() as p:
    b=p.chromium.launch(executable_path=ex,args=["--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"])
    def user(n,w=390,h=844):
        c=b.new_context(viewport=dict(width=w,height=h),device_scale_factor=1,has_touch=True);g=c.new_page()
        g.on("console",lambda m:print(n,"C",m.text[:200]) if m.type=="error" else None);g.on("pageerror",lambda e:print(n,"ERR",e))
        g.goto("http://localhost:4100/"+(f"?k={L[n]}" if n in L else ""));return g
    exec(open(sys.argv[3]).read())
finally: sv.kill()
