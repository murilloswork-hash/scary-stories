import sys,http.server,threading,base64,subprocess,time,json,os
from playwright.sync_api import sync_playwright
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a):pass
S=http.server.ThreadingHTTPServer(('127.0.0.1',0),H);threading.Thread(target=S.serve_forever,daemon=True).start()
U=f'http://127.0.0.1:{S.server_port}/index.html'
os.makedirs('st',exist_ok=True)
def page(p):
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);g=b.new_page(viewport=dict(width=400,height=400))
    g.on('console',lambda m:m.type=='error' and print('JS',m.text[:300]));g.on('pageerror',lambda e:print('ERR',e));g.goto(U);g.wait_for_function('window.ready',timeout=60000);return b,g
with sync_playwright() as p:
    b,g=page(p)
    if sys.argv[1]=='still':
        for t in sys.argv[2:]:
            s=time.time();open(f'st/{float(t):05.2f}.jpg','wb').write(base64.b64decode(g.evaluate(f'jpg({t})')));print(t,round(time.time()-s,2))
    else:
        a,z,out=int(sys.argv[2]),int(sys.argv[3]),sys.argv[4]
        f=subprocess.Popen(f'ffmpeg -y -v error -f image2pipe -framerate 30 -c:v mjpeg -i - -c:v libx264 -crf 18 -preset veryfast -pix_fmt yuv420p tmp_{out}'.split(),stdin=subprocess.PIPE)
        for i in range(a,z): f.stdin.write(base64.b64decode(g.evaluate(f'jpg({i/30})')))
        f.stdin.close()
        if f.wait()==0: os.rename('tmp_'+out,out);print('ok',out)
    b.close()
