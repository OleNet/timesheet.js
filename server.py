#!/usr/bin/env python3
"""
简单的HTTP服务器，用于运行历史事件记录应用
"""

import http.server
import socketserver
import os
import sys
from pathlib import Path

# 设置端口
PORT = 8080

class CustomHTTPRequestHandler(http.server.SimpleHTTPRequestHandler):
    def do_GET(self):
        # 处理根目录请求，重定向到主应用
        if self.path == '/':
            self.path = '/history-timeline.html'
        
        # 添加适当的MIME类型
        if self.path.endswith('.css'):
            self.send_response(200)
            self.send_header('Content-type', 'text/css')
            self.end_headers()
        elif self.path.endswith('.js'):
            self.send_response(200)
            self.send_header('Content-type', 'application/javascript')
            self.end_headers()
        
        return super().do_GET()

def main():
    # 更改到脚本所在目录
    os.chdir(Path(__file__).parent)
    
    handler = CustomHTTPRequestHandler
    
    with socketserver.TCPServer(("", PORT), handler) as httpd:
        print(f"历史事件记录应用已启动")
        print(f"请访问: http://localhost:{PORT}")
        print(f"按 Ctrl+C 停止服务器")
        
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print("\n\n服务器已停止")
            sys.exit(0)

if __name__ == "__main__":
    main()