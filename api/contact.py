"""
Vercel Python Serverless Function for Jatin Gangani's Portfolio Contact Form.

Features:
- 100% Free Gmail SMTP delivery via Python's built-in smtplib + Google App Password.
- Privacy-First optional phone alerts via Official Telegram Bot API and/or Official Meta WhatsApp Cloud API.
  (Deliberately avoids unofficial third-party WhatsApp scrapers like CallMeBot to protect user privacy & account safety.)
- Strict input sanitization, header-injection prevention, and honeypot spam protection.
"""

from __future__ import annotations

import html
import json
import os
import re
import smtplib
import ssl
import urllib.error
import urllib.request
from email.message import EmailMessage
from email.utils import formatdate, make_msgid
from http.server import BaseHTTPRequestHandler
from typing import Any


EMAIL_RE = re.compile(r"^[^@\s]+@[^@\s]+\.[^@\s]+$")
MAX_BODY_BYTES = 32_768


def _clean_line(value: Any, max_len: int = 160) -> str:
    """Strip CR/LF to prevent SMTP header injection and enforce length caps."""
    text = str(value or "").replace("\r", " ").replace("\n", " ").strip()
    return text[:max_len]


def _clean_multiline(value: Any, max_len: int = 4000) -> str:
    """Normalize line endings and cap multiline message body."""
    text = str(value or "").replace("\r\n", "\n").replace("\r", "\n").strip()
    return text[:max_len]


def _build_html_email(data: dict[str, str]) -> str:
    safe = {k: html.escape(v) for k, v in data.items()}
    msg_html = safe["message"].replace("\n", "<br/>")
    return f"""<!doctype html>
<html>
  <body style="margin:0;padding:20px;background:#ffffff;color:#111827;font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:1.6;">
    <div style="max-width:580px;border:1px solid #e5e7eb;padding:24px;">
      <p style="margin:0 0 8px;font-size:12px;color:#0284c7;text-transform:uppercase;letter-spacing:1px;">New Website Inquiry</p>
      <h2 style="margin:0 0 18px;font-size:18px;color:#0f172a;">{safe["inquiryType"]} from {safe["name"]}</h2>
      <p style="margin:0 0 8px;"><strong>Name:</strong> {safe["name"]}</p>
      <p style="margin:0 0 8px;"><strong>Email:</strong> <a href="mailto:{safe["email"]}" style="color:#0284c7;">{safe["email"]}</a></p>
      <p style="margin:0 0 8px;"><strong>Phone / WhatsApp:</strong> {safe["phone"] or "Not provided"}</p>
      <p style="margin:0 0 16px;"><strong>Scope:</strong> {safe["budget"] or "Not specified"}</p>
      <div style="padding:14px;background:#f8fafc;border-left:3px solid #0284c7;color:#1e293b;">
        {msg_html}
      </div>
      <p style="margin:18px 0 0;font-size:12px;color:#64748b;">
        Reply directly to this email to answer {safe["name"]} at {safe["email"]}.
      </p>
    </div>
  </body>
</html>"""


def _send_gmail_smtp(data: dict[str, str]) -> tuple[bool, str]:
    gmail_user = os.environ.get("GMAIL_USER", "").strip()
    gmail_app_password = os.environ.get("GMAIL_APP_PASSWORD", "").replace(" ", "").strip()
    recipient = os.environ.get("CONTACT_RECIPIENT", "jatin.jg99@gmail.com").strip() or "jatin.jg99@gmail.com"

    if not gmail_user or not gmail_app_password:
        return False, "SMTP not configured (missing GMAIL_USER or GMAIL_APP_PASSWORD)"

    sender_domain = gmail_user.split("@")[-1] if "@" in gmail_user else "gmail.com"
    msg = EmailMessage()
    msg["Subject"] = f"New {data['inquiryType']} inquiry from {data['name']}"
    msg["From"] = f"Jatin Gangani Portfolio <{gmail_user}>"
    msg["To"] = recipient
    msg["Reply-To"] = data["email"]
    msg["Date"] = formatdate(localtime=True)
    msg["Message-ID"] = make_msgid(domain=sender_domain)

    plain_text = (
        f"New Portfolio Inquiry\n"
        f"{'=' * 36}\n"
        f"Name:         {data['name']}\n"
        f"Email:        {data['email']}\n"
        f"Phone/WA:     {data['phone'] or 'Not provided'}\n"
        f"Inquiry Type: {data['inquiryType']}\n"
        f"Scope/Budget: {data['budget'] or 'Not specified'}\n\n"
        f"Message:\n{data['message']}\n"
    )
    msg.set_content(plain_text)
    msg.add_alternative(_build_html_email(data), subtype="html")

    context = ssl.create_default_context()
    with smtplib.SMTP_SSL("smtp.gmail.com", 465, timeout=8, context=context) as server:
        server.login(gmail_user, gmail_app_password)
        server.send_message(msg)
    return True, "sent"


def _send_telegram_alert(data: dict[str, str]) -> bool:
    """Optional official Telegram Bot API alert (TLS encrypted, free forever)."""
    token = os.environ.get("TELEGRAM_BOT_TOKEN", "").strip()
    chat_id = os.environ.get("TELEGRAM_CHAT_ID", "").strip()
    if not token or not chat_id:
        return False

    summary = (
        f"New Portfolio Lead\n"
        f"Type: {data['inquiryType']}\n"
        f"Name: {data['name']}\n"
        f"Email: {data['email']}\n"
        f"Phone: {data['phone'] or '-'}\n"
        f"Scope: {data['budget'] or '-'}\n\n"
        f"{data['message'][:900]}"
    )
    payload = json.dumps({"chat_id": chat_id, "text": summary}).encode("utf-8")
    req = urllib.request.Request(
        f"https://api.telegram.org/bot{token}/sendMessage",
        data=payload,
        headers={"Content-Type": "application/json"},
        method="POST",
    )
    try:
        with urllib.request.urlopen(req, timeout=4) as resp:
            return 200 <= resp.status < 300
    except (urllib.error.URLError, TimeoutError):
        return False


def _send_meta_whatsapp_cloud(data: dict[str, str]) -> bool:
    """Optional Official Meta WhatsApp Cloud API notification (1,000 free service msgs/mo)."""
    token = os.environ.get("WHATSAPP_CLOUD_TOKEN", "").strip()
    phone_id = os.environ.get("WHATSAPP_PHONE_NUMBER_ID", "").strip()
    recipient = os.environ.get("WHATSAPP_RECIPIENT_NUMBER", "").strip()
    if not token or not phone_id or not recipient:
        return False

    text_body = (
        f"Portfolio Inquiry ({data['inquiryType']})\n"
        f"From: {data['name']} ({data['email']})\n"
        f"Phone: {data['phone'] or 'N/A'} | Scope: {data['budget'] or 'N/A'}\n"
        f"Message: {data['message'][:600]}"
    )
    payload = json.dumps(
        {
            "messaging_product": "whatsapp",
            "to": recipient,
            "type": "text",
            "text": {"body": text_body},
        }
    ).encode("utf-8")
    req = urllib.request.Request(
        f"https://graph.facebook.com/v21.0/{phone_id}/messages",
        data=payload,
        headers={
            "Authorization": f"Bearer {token}",
            "Content-Type": "application/json",
        },
        method="POST",
    )
    try:
        with urllib.request.urlopen(req, timeout=4) as resp:
            return 200 <= resp.status < 300
    except (urllib.error.URLError, TimeoutError):
        return False


class handler(BaseHTTPRequestHandler):
    def _send_json(self, status: int, payload: dict[str, Any]) -> None:
        raw = json.dumps(payload).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type")
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(raw)

    def do_OPTIONS(self) -> None:  # noqa: N802
        self._send_json(204, {})

    def do_GET(self) -> None:  # noqa: N802
        smtp_ready = bool(os.environ.get("GMAIL_USER") and os.environ.get("GMAIL_APP_PASSWORD"))
        telegram_ready = bool(os.environ.get("TELEGRAM_BOT_TOKEN") and os.environ.get("TELEGRAM_CHAT_ID"))
        wa_cloud_ready = bool(
            os.environ.get("WHATSAPP_CLOUD_TOKEN")
            and os.environ.get("WHATSAPP_PHONE_NUMBER_ID")
            and os.environ.get("WHATSAPP_RECIPIENT_NUMBER")
        )
        self._send_json(
            200,
            {
                "ok": True,
                "service": "jg-portfolio-contact",
                "channels": {
                    "emailSmtp": smtp_ready,
                    "telegramAlert": telegram_ready,
                    "whatsappCloudOfficial": wa_cloud_ready,
                    "whatsappDirectHandoff": True,
                },
            },
        )

    def do_POST(self) -> None:  # noqa: N802
        try:
            content_length = int(self.headers.get("Content-Length", "0"))
        except ValueError:
            self._send_json(400, {"ok": False, "error": "Invalid Content-Length header."})
            return

        if content_length <= 0 or content_length > MAX_BODY_BYTES:
            self._send_json(400, {"ok": False, "error": "Request body is empty or too large."})
            return

        try:
            raw_body = self.rfile.read(content_length).decode("utf-8")
            body = json.loads(raw_body)
            if not isinstance(body, dict):
                raise ValueError("Payload must be a JSON object")
        except (UnicodeDecodeError, json.JSONDecodeError, ValueError):
            self._send_json(400, {"ok": False, "error": "Malformed JSON payload."})
            return

        # Honeypot field: bots fill hidden fields; return silent 200 without sending email.
        if _clean_line(body.get("website"), 100):
            self._send_json(200, {"ok": True, "emailSent": False, "spamFiltered": True})
            return

        data = {
            "name": _clean_line(body.get("name"), 100),
            "email": _clean_line(body.get("email"), 160),
            "phone": _clean_line(body.get("phone"), 40),
            "inquiryType": _clean_line(body.get("inquiryType") or "Freelance Project", 80),
            "budget": _clean_line(body.get("budget"), 80),
            "message": _clean_multiline(body.get("message"), 4000),
        }

        if len(data["name"]) < 2:
            self._send_json(422, {"ok": False, "error": "Please enter your name (at least 2 characters)."})
            return
        if not EMAIL_RE.match(data["email"]):
            self._send_json(422, {"ok": False, "error": "Please provide a valid email address."})
            return
        if len(data["message"]) < 10:
            self._send_json(422, {"ok": False, "error": "Please add a short note about your project (10+ characters)."})
            return

        try:
            email_sent, smtp_note = _send_gmail_smtp(data)
        except Exception as exc:  # noqa: BLE001
            self._send_json(
                502,
                {
                    "ok": False,
                    "error": f"Email delivery failed ({type(exc).__name__}). You can still send instantly via WhatsApp.",
                },
            )
            return

        telegram_sent = _send_telegram_alert(data)
        wa_cloud_sent = _send_meta_whatsapp_cloud(data)

        if not email_sent and not telegram_sent and not wa_cloud_sent:
            self._send_json(
                503,
                {
                    "ok": False,
                    "code": "NOT_CONFIGURED",
                    "error": (
                        f"{smtp_note}. Add GMAIL_USER and GMAIL_APP_PASSWORD in Vercel Environment Variables, "
                        "or use the direct WhatsApp send button below."
                    ),
                },
            )
            return

        self._send_json(
            200,
            {
                "ok": True,
                "emailSent": email_sent,
                "telegramSent": telegram_sent,
                "whatsappCloudSent": wa_cloud_sent,
                "message": "Message delivered straight to Jatin's inbox!",
            },
        )
