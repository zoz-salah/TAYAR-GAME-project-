"""Run with Python 3.10+; serves the GUI and the actual Python AI engine."""
import argparse,json,threading,webbrowser
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from pathlib import Path
from urllib.parse import urlparse,parse_qs
from engine import Environment,benchmark
ROOT=Path(__file__).resolve().parent
class Handler(SimpleHTTPRequestHandler):
    def __init__(self,*args,**kwargs): super().__init__(*args,directory=str(ROOT),**kwargs)
    def reply(self,data,status=200):
        body=json.dumps(data,ensure_ascii=False).encode('utf-8'); self.send_response(status)
        self.send_header('Content-Type','application/json; charset=utf-8'); self.send_header('Content-Length',str(len(body))); self.end_headers(); self.wfile.write(body)
    def do_GET(self):
        url=urlparse(self.path)
        if not url.path.startswith('/api/'): return super().do_GET()
        try:
            q=parse_qs(url.query); day=int(q.get('day',['1'])[0]); size=int(q.get('size',['20'])[0])
            if not 1<=day<=100000 or not 1<=size<=20: raise ValueError('Invalid day or order count')
            if url.path=='/api/shift': return self.reply(Environment(day,size).export())
            if url.path=='/api/compare': return self.reply(benchmark(day,size))
            return self.reply({'error':'Unknown endpoint'},404)
        except (ValueError,TypeError) as e: self.reply({'error':str(e)},400)
    def do_POST(self):
        try:
            if self.path!='/api/move': return self.reply({'error':'Unknown endpoint'},404)
            length=int(self.headers.get('Content-Length','0'))
            if not 0<length<10000: raise ValueError('Invalid request length')
            data=json.loads(self.rfile.read(length)); day=data['day']; size=data['size']; route=data['route']; order=data['order']
            if type(day)!=int or type(size)!=int or not 1<=day<=100000 or not 1<=size<=20: raise ValueError('Invalid shift')
            if not isinstance(route,list) or len(route)>=size or any(type(i)!=int for i in route) or type(order)!=int: raise ValueError('Invalid action')
            env=Environment(day,size); result=env.evaluate(route+[order]); self.reply(result)
        except (ValueError,TypeError,KeyError,IndexError) as e: self.reply({'error':str(e)},400)

def main():
    parser=argparse.ArgumentParser(); parser.add_argument('--port',type=int,default=8765); parser.add_argument('--no-browser',action='store_true'); args=parser.parse_args()
    server=ThreadingHTTPServer(('127.0.0.1',args.port),Handler); url=f'http://127.0.0.1:{args.port}'
    print('TAYAR is running at',url,'\nKeep this window open. Ctrl+C to stop.')
    if not args.no_browser: threading.Timer(.6,lambda:webbrowser.open(url)).start()
    try: server.serve_forever()
    except KeyboardInterrupt: pass
    finally: server.server_close()
if __name__=='__main__': main()
