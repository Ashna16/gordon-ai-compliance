# GORDÓN — AI Compliance & Operations Agent
### *Yes, Chef.*

> A production-grade AI-powered compliance and operations dashboard for restaurants. Deployed on **AgentBox × GMI Cloud**. Built at **AWS Loft SF**.

---

## Stack

| Layer | Technology |
|---|---|
| Frontend | React + Vite + Tailwind CSS + React Router |
| Backend | Python FastAPI + pandas/openpyxl (Excel storage) |
| AI | GMI Cloud API (OpenAI-compatible, AgentBox deployable) |
| Payments | Snaplii (lottery rewards + Costco ordering) |
| Voice | Web Speech API + Voice Cursor |
| Fonts | Playfair Display, Inter, JetBrains Mono |

---

## Quick Start

### 1. Backend (FastAPI)
```bash
cd backend
pip3 install -r requirements.txt
cp ../.env .env           # edit with real API keys, or leave as "mock"
uvicorn main:app --reload --port 8000
```
Backend runs at **http://localhost:8000**  
API docs at **http://localhost:8000/docs**

### 2. Frontend (React)
```bash
cd frontend
npm install
npm run dev -- --port 5174
```
Frontend runs at **http://localhost:5174**

---

## Environment Variables

Edit `.env` at the project root (or `backend/.env`):

```env
# GMI Cloud — set to "mock" for demo mode (no key needed)
GMI_API_KEY=mock
GMI_BASE_URL=https://api.gmi-serving.com/v1
GMI_MODEL=gpt-4o

# Snaplii — set to "mock" for demo mode
SNAPLII_API_KEY=mock
SNAPLII_MERCHANT_ID=mock_merchant_001
SNAPLII_BASE_URL=https://api.snaplii.com/v1
```

> **Demo mode**: Both `GMI_API_KEY=mock` and `SNAPLII_API_KEY=mock` return realistic hardcoded responses. The full demo runs without any live API keys.

---

## Features

### Dashboard
- Full-bleed scrolling marquee of Michelin-quality dish photography
- Live compliance score (74%) with animated ring gauge
- 5 stat cards: Score, Expiring Items, Staff Issues, Inspection Risk, Rewards
- 6 live alert cards (CRITICAL/WARNING/INFO) with AI suggestion expand
- Inspection Radar with SF health dept data + nearby violations
- Pre-inspection checklist (8 items, expandable)
- Snaplii loyalty rewards progress panel

### Inventory
- Full inventory table with expiry-based color coding
- **Barcode scan modal** — demo scan adds items to Excel store
- **Recipe Engine** — calls GMI to suggest dishes from expiring items
- **Order Impact Calculator** — calculates ingredient consumption, flags reorders
- Auto-order via Snaplii × Costco button

### Employees — "The Brigade"
- Team grid by department (Chefs 🔪 · Sous Chefs 👨‍🍳 · Waitstaff 🍽️ · Cleaners 🧹)
- Certification expiry badges, health status, shift info
- **Sick Report Panel** — GMI recommends days off + auto-redistributes shifts

### Orders
- Multi-line order entry form with ingredient impact calculation
- Order history table with revenue and stock impact
- Snaplii × Costco reorder integration

### Compliance
- Large animated compliance ring (conic-gradient SVG)
- Department scorecards with mini ring gauges
- Full Inspection Intelligence panel (overdue status, predictions, nearby violations)
- GORDÓN's prediction: "Inspection likely within 7 days"
- Expandable pre-inspection checklist with PDF export

### Rewards
- 3-step explainer: Compliance → Win Round → Lottery
- Department leaderboard with live scores
- **Snaplii Lottery Wheel** — slot-machine style spin with confetti winner reveal
- Costco auto-order with 8% cashback calculated and awarded to winning team
- Full rewards history log

### Voice Bar (All Pages)
- Floating bottom bar on every page
- Uses `window.SpeechRecognition` for live voice input
- Sends transcript to `/api/voice/command` (GMI-powered)
- Response typed out with typewriter effect + spoken aloud via `speechSynthesis`
- Quick-query chips for common commands
- "Powered by Voice Cursor" badge

---

## API Endpoints

| Method | Path | Description |
|---|---|---|
| GET | `/health` | Health check + mode status |
| GET | `/api/inventory` | Full inventory with expiry status |
| POST | `/api/inventory/scan` | Barcode scan → add to inventory |
| POST | `/api/inventory/order-impact` | Calculate ingredient usage |
| GET | `/api/inventory/recipes` | GMI-suggested recipes from expiring items |
| GET | `/api/employees` | All staff with cert/health status |
| POST | `/api/employees/sick-report` | GMI recommends days off + redistribution |
| POST | `/api/voice/command` | Natural language command → GMI response |
| GET | `/api/compliance/score` | Scores by department + inspection risk |
| GET | `/api/inspection/radar` | Overdue status, nearby violations |
| POST | `/api/snaplii/lottery` | Run department lottery, issue gift card |
| POST | `/api/snaplii/costco-order` | Place Costco order via Snaplii |
| GET | `/api/snaplii/rewards-history` | Past lottery awards |

---

## Data Storage

Excel files are auto-created in `backend/data/` on first startup:
- `inventory.xlsx` — 10 seed items with expiry dates
- `employees.xlsx` — 8 staff members across 4 departments
- `orders.xlsx` — order history
- `compliance_log.xlsx` — department scores
- `snaplii_rewards.xlsx` — lottery winners log

---

## 3-Minute Demo Script

1. **Dashboard** → Marquee scrolling, 74% score, pulsing "HIGH RISK" badge
2. **CRITICAL salmon alert** → Click "AI Suggest" → Recipe Engine suggests tonight's special
3. **Employees** → Report Priya sick → GORDÓN recommends 5 days + redistributes shifts
4. **Inventory** → Scan barcode demo → Item added with expiry
5. **Voice bar** → Say "What's expiring this week?" → GORDÓN responds aloud
6. **Rewards** → Click lottery for Waitstaff → Slot wheel spins → Tom Walsh wins $50 Snaplii card
7. **Costco order** → Place order → $36 cashback awarded to Waitstaff team

---

## Sponsors

| | |
|---|---|
| **AgentBox × GMI Cloud** | All AI inference + deployment target |
| **Snaplii** | Loyalty rewards lottery + Costco merchant ordering |
| **Voice Cursor** | Browser-native voice command integration |
| **AWS Loft SF** | Built here |
