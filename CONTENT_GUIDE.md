# Jatin Gangani Portfolio — Content & Free Vercel Setup Guide

This portfolio is built so **you never have to edit React components or GSAP animations** when adding projects, updating your bio, switching themes, or replacing your resume.

---

## 1. Easy Future Updates (`src/data/`)

| What you want to edit | File to edit |
|---|---|
| Bio, tagline, availability, phone, **Social Links** (LinkedIn, Instagram, YouTube) | `src/data/profile.ts` |
| **Add / edit Projects** & Case Studies | `src/data/projects.ts` |
| **Work Experience, Education, Tech Stack, Collaboration Tracks** | `src/data/experience.ts` |
| **Approach / Services (`01`–`04`)** | `src/data/services.ts` |
| **Color Themes** (5 built-in presets + WebGL colors) | `src/data/themes.ts` |

### Original Resume PDF
Your exact original resume is stored at `public/Jatin_Gangani_Resume.pdf` (copied from `Jatin_Gangani_Resume_Updated-1.pdf`).
Whenever you update your resume later, simply replace `public/Jatin_Gangani_Resume.pdf` with the new PDF using the same filename.

---

## 2. How Free Email Delivery Works (`jatin.jg99@gmail.com` Inbox + Separate Sender Gmail)

You can use a **separate Gmail account strictly for SMTP sending**, while receiving **every visitor inquiry strictly inside `jatin.jg99@gmail.com`**:

| Vercel Env Variable | What to put | Purpose |
|---|---|---|
| `GMAIL_USER` | e.g. `your.mailer@gmail.com` (your secondary Gmail) | Only logs into Google SMTP to send emails |
| `GMAIL_APP_PASSWORD` | 16-char App Password of **that** secondary Gmail | Authenticates SMTP safely without sharing your real password |
| `CONTACT_RECIPIENT` | `jatin.jg99@gmail.com` | **Your main inbox where all form submissions arrive** |

*Note: When a visitor submits the form, `Reply-To` is automatically set to the visitor's email—so clicking Reply in `jatin.jg99@gmail.com` replies directly to them.*

### How to get the 16-char App Password (Free)
1. Log into your sender Gmail (`GMAIL_USER`), enable **2-Step Verification**.
2. Go to **Google Account → Security → App Passwords**, create one named `Portfolio Vercel`, and copy the 16-character code.
3. Add `GMAIL_USER`, `GMAIL_APP_PASSWORD`, and `CONTACT_RECIPIENT` (`jatin.jg99@gmail.com`) inside **Vercel → Project Settings → Environment Variables**, then redeploy.

---

## 3. Privacy-First WhatsApp (No CallMeBot)
* **Direct Official `wa.me` Handoff:** Clicking **Send on WhatsApp** formats the form fields and opens WhatsApp's official encrypted `https://wa.me/919081616831?text=...` chat directly with you—zero third-party servers, zero ban risk, $0 forever.
* **Optional Background Alerts:** `api/contact.py` optionally supports **Official Telegram Bot API** or **Official Meta WhatsApp Cloud API** via Vercel Environment Variables.
