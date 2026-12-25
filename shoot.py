# shoot.py <id> stills 1.2,3.4,...  -> /tmp/film/<id>/sheet*.jpg (each frame labelled with its time)
# shoot.py <id> dump                -> v/<id>/sfx.json (sound cues + length)
# shoot.py <id> clip <from> <to> out.mp4   (frame numbers)
import sys,base64,subprocess,glob,threading,http.server,os,io,json
from playwright.sync_api import sync_playwright
os.chdir('/home/claude/film');ID,mode=sys.argv[1:3]
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a):pass
sv=http.server.ThreadingHTTPServer(('127.0.0.1',0),Q);threading.Thread(target=sv.serve_forever,daemon=True).start();port=sv.server_address[1]
ex=glob.glob('/opt/pw-browsers/chromium-*/chrome-linux*/chrome')[0]
JS="t=>{frame(t);const o=window.O||(window.O=Object.assign(document.createElement('canvas'),{width:720,height:1280}));const c=o.getContext('2d');c.drawImage(document.getElementById('gl'),0,0);c.drawImage(document.getElementById('ui'),0,0);return o.toDataURL('image/jpeg',.93)}"
bad=[]
import fcntl,time
lk=None
while mode!='clip' and lk is None: # at most two at a time on this small machine
    for n in(0,1):
        f=open(f'/tmp/film/lock{n}','w')
        try:fcntl.flock(f,fcntl.LOCK_EX|fcntl.LOCK_NB);lk=f;break
        except OSError:f.close()
    else:time.sleep(.5)
with sync_playwright() as p:
    b=p.chromium.launch(executable_path=ex,args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    g=b.new_page(viewport=dict(width=720,height=1280));g.on('console',lambda m:(bad.append(1),print('ERR',m.text[:400])) if m.type=='error' else None);g.on('pageerror',lambda e:(bad.append(1),print('ERR',e)))
    g.goto(f'http://127.0.0.1:{port}/engine/film.html?id={ID}')
    try:g.wait_for_function('window.READY',timeout=25000)
    except Exception:print('scene did not load');sys.exit(1)
    if mode=='dump':
        d=g.evaluate('''()=>{const e=TIME.end+TAIL,c=GR?[['whoosh',e,.6,{}],['boom',e+.29,.9,{}],['ding',e+.31,1,{f:1568}],['boom',e+.74,1,{}],['sting',e+.76,.8,{}]]:[];return({sfx:[...SFX,...c],mus:MUS,dur:e+(GR?CARD:0),shots:SH.map(s=>[s[0],s[1]])})}''');json.dump(d,open(f'v/{ID}/sfx.json','w'));print('length',round(d['dur'],2),'sounds',len(d['sfx']),'shots',len(d['shots']))
    elif mode=='stills':
        from PIL import Image,ImageDraw
        os.makedirs(f'/tmp/film/{ID}',exist_ok=True);T=[float(x) for x in sys.argv[3].split(',')];big=len(T)<=2;n=1 if len(T)==1 else 2 if big else 5
        w,h=(540,960) if big else (300,533)
        for k in range(0,len(T),10):
            q=T[k:k+10];m=Image.new('RGB',(n*(w+4),(h+4)*((len(q)+n-1)//n)))
            for i,t in enumerate(q):
                im=Image.open(io.BytesIO(base64.b64decode(g.evaluate(JS,t).split(',')[1]))).resize((w,h),Image.LANCZOS);ImageDraw.Draw(im).text((8,6),f'{t:.2f}',fill='white',stroke_width=2,stroke_fill='black');m.paste(im,(i%n*(w+4),i//n*(h+4)))
            f=f'/tmp/film/{ID}/sheet{k//10}.jpg';m.save(f,quality=88);print(f)
    else:
        a,z=int(sys.argv[3]),int(sys.argv[4]);f=subprocess.Popen(['ffmpeg','-y','-v','error','-f','image2pipe','-c:v','mjpeg','-r','30','-i','-','-c:v','libx264','-crf','18','-preset','veryfast','-pix_fmt','yuv420p',sys.argv[5]],stdin=subprocess.PIPE)
        for i in range(a,z): f.stdin.write(base64.b64decode(g.evaluate(JS,i/30).split(',')[1]))
        f.stdin.close();f.wait()
    b.close()
sys.exit(1 if bad else 0)
