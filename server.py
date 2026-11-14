#!/usr/bin/env python3
"""
LPU ReturnLoop · Campus Lost & Found Web Application Server
INT335 Design Thinking Project · P04
Runs a lightweight local web server with automatic port detection.
"""

import http.server
import socketserver
import os
import sys

DEFAULT_PORT = 8000
DIRECTORY = os.path.dirname(os.path.abspath(__file__))

class Handler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=DIRECTORY, **kwargs)

    def end_headers(self):
        # Enable CORS and caching headers for local development
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Cache-Control', 'no-store, no-cache, must-revalidate')
        super().end_headers()

def run_server(port=DEFAULT_PORT):
    while port < 8050:
        try:
            with socketserver.TCPServer(("", port), Handler) as httpd:
                print(f"================================================================")
                print(f"  LPU ReturnLoop · Campus Lost & Found Platform is running!")
                print(f"  INT335 Design Thinking Project Showcase (P04)")
                print(f"  Local URL: http://localhost:{port}")
                print(f"  Directory: {DIRECTORY}")
                print(f"================================================================")
                httpd.serve_forever()
        except OSError:
            print(f"Port {port} in use, trying {port + 1}...")
            port += 1

if __name__ == '__main__':
    port = int(sys.argv[1]) if len(sys.argv) > 1 else DEFAULT_PORT
    run_server(port)
