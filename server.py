#!/usr/bin/env python3
"""
IELTS 6.5 Local Mobile & Sync Server
- Serves the PWA static learning hub over LAN Wi-Fi for Android/iOS/PC
- Provides /api/ping and /api/sync endpoints for automatic PC <-> Android two-way progress sync
- Zero third-party Python dependencies (pure standard library)
"""
import http.server
import socketserver
import socket
import json
import os
import sys
import threading
import time

PORT = int(os.environ.get("IELTS_PORT", "8080"))
ROOT_DIR = os.path.dirname(os.path.abspath(__file__))
SYNC_DIR = os.path.join(ROOT_DIR, "sync_data")
SYNC_FILE = os.path.join(SYNC_DIR, "progress.json")
SYNC_LOCK = threading.Lock()


def get_lan_ips():
    """Find real Wi-Fi/Ethernet LAN IPv4 addresses, skipping VPN/TUN (198.18.x.x) and loopback."""
    import re, subprocess
    candidates = []

    # 1. Windows ipconfig scan (most reliable when VPN/TUN is active)
    try:
        out = subprocess.check_output(["ipconfig"], stderr=subprocess.DEVNULL).decode("gbk", errors="ignore")
        for ip in re.findall(r"(?:IPv4[^:]*|IP Address[^:]*):\s*(\d+\.\d+\.\d+\.\d+)", out):
            if ip not in candidates:
                candidates.append(ip)
    except Exception:
        pass

    # 2. Standard socket fallback
    try:
        hostname = socket.gethostname()
        for info in socket.getaddrinfo(hostname, None, socket.AF_INET):
            ip = info[4][0]
            if ip not in candidates:
                candidates.append(ip)
    except Exception:
        pass

    def score(ip):
        if ip.startswith("127.") or ip.startswith("169.254.") or ip.startswith("198.18.") or ip.startswith("198.19."):
            return -1
        if ip.startswith("192.168."):
            return 100
        if ip.startswith("10."):
            return 80
        if ip.startswith("172."):
            parts = ip.split(".")
            if len(parts) == 4 and 16 <= int(parts[1]) <= 31:
                return 70
        return 10

    valid = [ip for ip in candidates if score(ip) > 0]
    valid.sort(key=score, reverse=True)
    return valid or ["127.0.0.1"]


def get_lan_ip():
    return get_lan_ips()[0]


class IeltsSyncHandler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=ROOT_DIR, **kwargs)

    def end_headers(self):
        # Allow PWA & mobile browsers smooth caching/sync behavior
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type")
        super().end_headers()

    def do_OPTIONS(self):
        self.send_response(204)
        self.end_headers()

    def _send_json(self, code, obj):
        body = json.dumps(obj, ensure_ascii=False).encode("utf-8")
        self.send_response(code)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Cache-Control", "no-store")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def do_GET(self):
        path = self.path.split("?", 1)[0]

        if path == "/api/ping":
            lan_ip = get_lan_ip()
            mtime = int(os.path.getmtime(SYNC_FILE) * 1000) if os.path.exists(SYNC_FILE) else 0
            self._send_json(200, {
                "ok": True,
                "lanIp": lan_ip,
                "port": PORT,
                "lanUrl": f"http://{lan_ip}:{PORT}/",
                "lastSyncedAt": mtime
            })
            return

        if path == "/api/sync":
            with SYNC_LOCK:
                if not os.path.exists(SYNC_FILE):
                    self._send_json(200, {"empty": True, "state": None})
                    return
                try:
                    with open(SYNC_FILE, "r", encoding="utf-8") as f:
                        state = json.load(f)
                    self._send_json(200, {"empty": False, "state": state})
                except Exception as e:
                    self._send_json(500, {"error": str(e)})
            return

        # Serve static files normally
        super().do_GET()

    def do_POST(self):
        path = self.path.split("?", 1)[0]
        if path != "/api/sync":
            self._send_json(404, {"error": "Not found"})
            return

        try:
            length = int(self.headers.get("Content-Length", "0"))
            raw = self.rfile.read(length)
            payload = json.loads(raw.decode("utf-8"))
            state = payload.get("state")
            if not isinstance(state, dict):
                self._send_json(400, {"error": "Invalid state object"})
                return

            os.makedirs(SYNC_DIR, exist_ok=True)
            tmp_path = SYNC_FILE + ".tmp"
            with SYNC_LOCK:
                with open(tmp_path, "w", encoding="utf-8") as f:
                    json.dump(state, f, ensure_ascii=False, indent=2)
                os.replace(tmp_path, SYNC_FILE)

            self._send_json(200, {"ok": True, "savedAt": int(time.time() * 1000)})
        except Exception as e:
            self._send_json(500, {"error": str(e)})

    def log_message(self, format, *args):
        # Cleaner console output
        sys.stdout.write(f"[{time.strftime('%H:%M:%S')}] {self.address_string()} - {format % args}\n")
        sys.stdout.flush()


class ReusableThreadingServer(socketserver.ThreadingMixIn, http.server.HTTPServer):
    daemon_threads = True
    allow_reuse_address = True


def main():
    lan_ip = get_lan_ip()
    server = ReusableThreadingServer(("0.0.0.0", PORT), IeltsSyncHandler)
    print("=" * 60)
    print("  IELTS 6.5 科学备考工作台 · 局域网与手机同步服务已启动！")
    print("=" * 60)
    print(f"  电脑本机访问： http://127.0.0.1:{PORT}/")
    print(f"  安卓手机访问： http://{lan_ip}:{PORT}/")
    print("-" * 60)
    print("  使用说明：")
    print("  1. 确保安卓手机和电脑连接在【同一个 Wi-Fi】下；")
    print("  2. 在安卓 Chrome / Edge 浏览器输入上方“安卓手机访问”网址；")
    print("  3. 打开后点击浏览器菜单 -> 「安装应用 / 添加到主屏幕」即可变身独立 App；")
    print("  4. 电脑与手机打卡进度将自动同步至本目录 sync_data\\progress.json。")
    print("  * 若手机暂时打不开，请允许 Windows 防火墙放行 Python 私有网络访问。")
    print("  按 Ctrl+C 停止服务。")
    print("=" * 60)
    sys.stdout.flush()
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\n服务已安全停止。")
        server.server_close()


if __name__ == "__main__":
    main()
