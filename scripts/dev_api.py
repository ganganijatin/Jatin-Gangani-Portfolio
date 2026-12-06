"""
Local development server for testing /api/contact alongside `npm run dev`.
Loads `.env` / `.env.local` if present and delegates to `api/contact.py`.
"""

from __future__ import annotations

import os
import sys
from http.server import HTTPServer
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT))

from api.contact import handler  # noqa: E402


def _load_env_file(path: Path) -> None:
    if not path.exists():
        return
    for raw_line in path.read_text(encoding="utf-8").splitlines():
        line = raw_line.strip()
        if not line or line.startswith("#") or "=" not in line:
            continue
        key, val = line.split("=", 1)
        key = key.strip()
        val = val.strip().strip('"').strip("'")
        if key and key not in os.environ:
            os.environ[key] = val


def main() -> None:
    _load_env_file(ROOT / ".env")
    _load_env_file(ROOT / ".env.local")
    port = int(os.environ.get("DEV_API_PORT", "8000"))
    server = HTTPServer(("127.0.0.1", port), handler)
    print(f"[dev_api] Listening on http://127.0.0.1:{port}/api/contact")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\n[dev_api] Stopped.")
        server.server_close()


if __name__ == "__main__":
    main()
