import http.server
import socketserver
import threading
import os
import sys

PORT = 8000

class Handler(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        # Impedisce al browser di mettere in cache qualsiasi risorsa
        self.send_header('Cache-Control', 'no-store, no-cache, must-revalidate, max-age=0')
        self.send_header('Pragma', 'no-cache')
        self.send_header('Expires', '0')
        super().end_headers()

    def _rispondi_shutdown(self):
        self.send_response(200)
        self.send_header('Content-Length', '2')
        self.send_header('Connection', 'close')
        self.end_headers()
        self.wfile.write(b'OK')
        self.wfile.flush()
        threading.Timer(0.3, self.server.shutdown).start()

    def do_POST(self):
        if self.path == '/shutdown':
            self._rispondi_shutdown()
        else:
            self.send_error(404)

    def do_GET(self):
        if self.path == '/shutdown':
            self._rispondi_shutdown()
        else:
            super().do_GET()

    def log_message(self, fmt, *args):
        pass


class Server(socketserver.ThreadingTCPServer):
    allow_reuse_address = True
    daemon_threads = True


os.chdir(os.path.dirname(os.path.abspath(__file__)))

server = Server(("", PORT), Handler)
print(f"Server in ascolto su http://localhost:{PORT}")
print("Chiusura automatica alla chiusura del browser.\n")
try:
    server.serve_forever()
except KeyboardInterrupt:
    pass
finally:
    server.server_close()

print("Richiesta di chiusura ricevuta. Il server sta per terminare...")
sys.exit(0)