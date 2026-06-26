import os
import json
import random
import uuid
from datetime import datetime, timedelta
from pathlib import Path

import httpx
import pandas as pd
from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional

load_dotenv()

app = FastAPI(title="GORDÓN API", version="2.4.1")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:5174", "*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

DATA_DIR = Path("data")
DATA_DIR.mkdir(exist_ok=True)

GMI_API_KEY = os.getenv("GMI_API_KEY", "mock")
GMI_BASE_URL = os.getenv("GMI_BASE_URL", "https://api.gmi-serving.com/v1")
GMI_MODEL = os.getenv("GMI_MODEL", "gpt-4o")
SNAPLII_API_KEY = os.getenv("SNAPLII_API_KEY", "mock")
SNAPLII_BASE_URL = os.getenv("SNAPLII_BASE_URL", "https://api.snaplii.com/v1")
SNAPLII_MERCHANT_ID = os.getenv("SNAPLII_MERCHANT_ID", "mock_merchant_001")

RECIPE_INGREDIENTS = {
    "Grilled Salmon with Citrus Beurre Blanc": {"salmon": 0.2, "lemon": 0.5, "olive_oil": 0.05, "heavy_cream": 0.1},
    "Caesar Salad": {"romaine": 0.15, "parmesan": 0.03, "eggs": 2},
    "Beef Tenderloin au Poivre": {"beef_tenderloin": 0.25, "heavy_cream": 0.1},
    "Chicken Stock Bisque": {"chicken_stock": 0.3, "heavy_cream": 0.15},
    "Eggs Benedict": {"eggs": 3, "heavy_cream": 0.05},
    "Salmon Tartare": {"salmon": 0.15, "lemon": 0.3},
    "Pan-Seared Duck Breast": {"beef_tenderloin": 0.2},
    "Romaine & Parmesan Flatbread": {"romaine": 0.1, "parmesan": 0.05},
    "Cream of Mushroom Soup": {"heavy_cream": 0.2, "chicken_stock": 0.2},
    "Seared Tuna Tataki": {"salmon": 0.18, "lemon": 0.4},
}

INVENTORY_SEED = [
    {"item_id": "INV001", "name": "Salmon fillet", "category": "Protein", "quantity": 34, "unit": "portions",
     "expiry_date": "2026-06-28", "supplier": "Ocean Fresh Co.", "cost_per_unit": 12.50, "par_level": 20, "last_updated": datetime.now().isoformat()},
    {"item_id": "INV002", "name": "Chicken stock", "category": "Liquid", "quantity": 12, "unit": "liters",
     "expiry_date": "2026-06-30", "supplier": "Pacific Kitchen Supply", "cost_per_unit": 4.00, "par_level": 10, "last_updated": datetime.now().isoformat()},
    {"item_id": "INV003", "name": "Romaine lettuce", "category": "Produce", "quantity": 8, "unit": "heads",
     "expiry_date": "2026-06-27", "supplier": "Bay Farms", "cost_per_unit": 2.50, "par_level": 12, "last_updated": datetime.now().isoformat()},
    {"item_id": "INV004", "name": "Beef tenderloin", "category": "Protein", "quantity": 20, "unit": "portions",
     "expiry_date": "2026-07-05", "supplier": "Heritage Prime Meats", "cost_per_unit": 28.00, "par_level": 15, "last_updated": datetime.now().isoformat()},
    {"item_id": "INV005", "name": "Fryer oil", "category": "Dry goods", "quantity": 1, "unit": "containers",
     "expiry_date": "N/A", "supplier": "Restaurant Depot", "cost_per_unit": 45.00, "par_level": 2, "last_updated": "2026-06-10"},
    {"item_id": "INV006", "name": "Parmesan", "category": "Dairy", "quantity": 2, "unit": "kg",
     "expiry_date": "2026-07-10", "supplier": "Artisan Dairy SF", "cost_per_unit": 18.00, "par_level": 1.5, "last_updated": datetime.now().isoformat()},
    {"item_id": "INV007", "name": "Eggs", "category": "Dairy", "quantity": 144, "unit": "units",
     "expiry_date": "2026-07-03", "supplier": "Golden Gate Farms", "cost_per_unit": 0.35, "par_level": 96, "last_updated": datetime.now().isoformat()},
    {"item_id": "INV008", "name": "Heavy cream", "category": "Dairy", "quantity": 6, "unit": "liters",
     "expiry_date": "2026-07-01", "supplier": "Clover Sonoma", "cost_per_unit": 6.50, "par_level": 8, "last_updated": datetime.now().isoformat()},
    {"item_id": "INV009", "name": "Lemon", "category": "Produce", "quantity": 48, "unit": "units",
     "expiry_date": "2026-07-08", "supplier": "Bay Farms", "cost_per_unit": 0.40, "par_level": 24, "last_updated": datetime.now().isoformat()},
    {"item_id": "INV010", "name": "Olive oil", "category": "Dry goods", "quantity": 4, "unit": "liters",
     "expiry_date": "2027-01-01", "supplier": "Cal Olive Co.", "cost_per_unit": 22.00, "par_level": 2, "last_updated": datetime.now().isoformat()},
]

EMPLOYEE_SEED = [
    {"employee_id": "EMP001", "name": "James Thornton", "role": "Head Chef", "department": "Chefs",
     "certification_expiry": "2027-01-15", "health_status": "Active", "days_until_return": 0, "shift": "6AM–2PM", "phone": "(415) 555-0101"},
    {"employee_id": "EMP002", "name": "Marcus Chen", "role": "Line Cook", "department": "Chefs",
     "certification_expiry": "2026-07-09", "health_status": "Active", "days_until_return": 0, "shift": "2PM–10PM", "phone": "(415) 555-0182"},
    {"employee_id": "EMP003", "name": "Sofia Reyes", "role": "Sous Chef", "department": "Sous Chefs",
     "certification_expiry": "2026-12-01", "health_status": "Active", "days_until_return": 0, "shift": "10AM–6PM", "phone": "(415) 555-0163"},
    {"employee_id": "EMP004", "name": "Priya Nair", "role": "Sous Chef", "department": "Sous Chefs",
     "certification_expiry": "2027-03-20", "health_status": "Sick", "days_until_return": 5, "shift": "Redistributed", "phone": "(415) 555-0194"},
    {"employee_id": "EMP005", "name": "Tom Walsh", "role": "Head Waiter", "department": "Waitstaff",
     "certification_expiry": "N/A", "health_status": "Active", "days_until_return": 0, "shift": "5PM–11PM", "phone": "(415) 555-0125"},
    {"employee_id": "EMP006", "name": "Amara Osei", "role": "Waiter", "department": "Waitstaff",
     "certification_expiry": "N/A", "health_status": "Active", "days_until_return": 0, "shift": "5PM–11PM", "phone": "(415) 555-0136"},
    {"employee_id": "EMP007", "name": "Diego Luna", "role": "Lead Cleaner", "department": "Cleaners",
     "certification_expiry": "2026-09-10", "health_status": "Active", "days_until_return": 0, "shift": "11PM–7AM", "phone": "(415) 555-0147"},
    {"employee_id": "EMP008", "name": "Yuki Tanaka", "role": "Cleaner", "department": "Cleaners",
     "certification_expiry": "2026-09-10", "health_status": "Active", "days_until_return": 0, "shift": "7AM–3PM", "phone": "(415) 555-0158"},
]

COMPLIANCE_SEED = [
    {"date": "2026-06-26", "department": "Chefs", "score": 82, "violations": "Fryer oil overdue", "resolved": False},
    {"date": "2026-06-26", "department": "Sous Chefs", "score": 71, "violations": "Certification expiring, temp violation", "resolved": False},
    {"date": "2026-06-26", "department": "Waitstaff", "score": 90, "violations": "", "resolved": True},
    {"date": "2026-06-26", "department": "Cleaners", "score": 68, "violations": "Hood cleaning schedule overdue", "resolved": False},
]


def init_excel_files():
    inv_path = DATA_DIR / "inventory.xlsx"
    if not inv_path.exists():
        pd.DataFrame(INVENTORY_SEED).to_excel(inv_path, index=False)

    emp_path = DATA_DIR / "employees.xlsx"
    if not emp_path.exists():
        pd.DataFrame(EMPLOYEE_SEED).to_excel(emp_path, index=False)

    orders_path = DATA_DIR / "orders.xlsx"
    if not orders_path.exists():
        pd.DataFrame(columns=["order_id", "date", "items_json", "total_covers", "table_count", "revenue"]).to_excel(orders_path, index=False)

    compliance_path = DATA_DIR / "compliance_log.xlsx"
    if not compliance_path.exists():
        pd.DataFrame(COMPLIANCE_SEED).to_excel(compliance_path, index=False)

    rewards_path = DATA_DIR / "snaplii_rewards.xlsx"
    if not rewards_path.exists():
        pd.DataFrame(columns=["round_id", "department", "winner_employee", "gift_card_value", "date_awarded"]).to_excel(rewards_path, index=False)


init_excel_files()


async def call_gmi(system_prompt: str, user_message: str) -> str:
    if GMI_API_KEY == "mock" or not GMI_API_KEY:
        return get_mock_gmi_response(user_message)
    try:
        async with httpx.AsyncClient(timeout=30.0) as client:
            resp = await client.post(
                f"{GMI_BASE_URL}/chat/completions",
                headers={"Authorization": f"Bearer {GMI_API_KEY}", "Content-Type": "application/json"},
                json={
                    "model": GMI_MODEL,
                    "messages": [
                        {"role": "system", "content": system_prompt},
                        {"role": "user", "content": user_message}
                    ],
                    "max_tokens": 500,
                    "temperature": 0.7,
                }
            )
            data = resp.json()
            return data["choices"][0]["message"]["content"]
    except Exception as e:
        return get_mock_gmi_response(user_message)


def get_mock_gmi_response(prompt: str) -> str:
    p = prompt.lower()
    if "expir" in p or "expiring" in p or "week" in p:
        return "Chef, you have salmon expiring June 28th and chicken stock June 30th. Marcus Chen's food handler card is also due July 9th. Shall I send him a reminder now?"
    if "sick" in p or "fever" in p or "ill" in p:
        return json.dumps({
            "days_off": 5,
            "return_date": "July 1, 2026",
            "reasoning": "Given the reported symptoms of fever and fatigue, GORDÓN recommends 5 days of rest to prevent kitchen cross-contamination per SF Health Code §4.5.",
            "redistribution": [
                {"shift": "Morning prep", "originally": "Priya Nair", "covered_by": "Sofia Reyes", "notes": "1.5hr overlap required"},
                {"shift": "Afternoon mise en place", "originally": "Priya Nair", "covered_by": "James Thornton", "notes": "OT pay applies"}
            ]
        })
    if "recipe" in p or "cook" in p or "menu" in p:
        return json.dumps([
            {"name": "Seared Salmon with Citrus Beurre Blanc", "uses_expiring": True, "description": "Pan-sear the 34 portions at high heat, finish with lemon butter sauce.", "ingredients": ["Salmon fillet", "Lemon", "Heavy cream", "Butter"], "saves_waste": True},
            {"name": "Salmon Tartare on Blini", "uses_expiring": True, "description": "Cure 12 portions in lemon-herb mixture, serve cold as a starter special.", "ingredients": ["Salmon fillet", "Lemon", "Capers", "Crème fraîche"], "saves_waste": True},
            {"name": "Chicken Stock Bisque", "uses_expiring": True, "description": "Reduce the 12L chicken stock into a rich bisque, finish with heavy cream.", "ingredients": ["Chicken stock", "Heavy cream", "Thyme", "Shallots"], "saves_waste": True},
        ])
    if "compliance" in p or "score" in p:
        return "Current overall compliance score is 74%. Main risks: Walk-in cooler temperature (42.1°F, limit 41°F), fryer oil overdue by 2 days, and Marcus Chen's food handler cert expiring in 13 days. I predict an SF Health Department inspection within 7 days based on the 4.2-month cycle."
    if "salmon" in p:
        return "Chef, there are 34 portions of Atlantic salmon on hand. They expire June 28th — that's 2 days. Recommend running a salmon special tonight to move at least 20 portions. Shall I add it to the feature board?"
    if "lottery" in p or "waitstaff" in p:
        return "The Waitstaff team hit 90% compliance this round — they're eligible for the Snaplii lottery. Tom Walsh and Amara Osei are in the draw. Shall I run it now?"
    return "Chef, I've reviewed the current kitchen status. Compliance score is 74%. Three critical items need your attention: salmon expiry, liquor license renewal, and walk-in cooler temperature. Say 'give me details' for a full briefing."


async def call_snaplii(endpoint: str, payload: dict) -> dict:
    if SNAPLII_API_KEY == "mock" or not SNAPLII_API_KEY:
        return get_mock_snaplii_response(endpoint, payload)
    try:
        async with httpx.AsyncClient(timeout=15.0) as client:
            resp = await client.post(
                f"{SNAPLII_BASE_URL}/{endpoint}",
                headers={"Authorization": f"Bearer {SNAPLII_API_KEY}", "X-Merchant-ID": SNAPLII_MERCHANT_ID},
                json=payload
            )
            return resp.json()
    except Exception:
        return get_mock_snaplii_response(endpoint, payload)


def get_mock_snaplii_response(endpoint: str, payload: dict) -> dict:
    if "lottery" in endpoint or "gift" in endpoint:
        return {
            "success": True,
            "transaction_id": f"SNPL-{uuid.uuid4().hex[:8].upper()}",
            "gift_card_value": payload.get("value", 50),
            "recipient": payload.get("recipient", "Tom Walsh"),
            "message": "Gift card issued successfully via Snaplii.",
            "cashback_applied": True
        }
    if "order" in endpoint or "costco" in endpoint:
        total = payload.get("estimated_total", 847)
        cashback = round(total * 0.08, 2)
        return {
            "success": True,
            "order_id": f"COSTCO-{uuid.uuid4().hex[:8].upper()}",
            "total_spend": total,
            "cashback_earned": cashback,
            "estimated_delivery": "June 28, 2026",
            "message": f"Order placed via Snaplii × Costco. ${cashback} cashback earned."
        }
    return {"success": True, "transaction_id": f"SNPL-{uuid.uuid4().hex[:8].upper()}"}


# ─── Pydantic Models ──────────────────────────────────────────────────────────

class BarcodeScanRequest(BaseModel):
    barcode: str

class OrderImpactRequest(BaseModel):
    orders: List[dict]

class SickReportRequest(BaseModel):
    employee_id: str
    symptoms: str
    severity: str

class VoiceCommandRequest(BaseModel):
    transcript: str

class ResolveRequest(BaseModel):
    alert_id: str
    resolved_by: str

class LotteryRequest(BaseModel):
    department: str

class CostcoOrderRequest(BaseModel):
    items: List[dict]


# ─── Inventory Endpoints ──────────────────────────────────────────────────────

@app.post("/api/inventory/scan")
async def scan_barcode(req: BarcodeScanRequest):
    MOCK_PRODUCTS = {
        "012345678901": {"name": "Salmon fillet", "category": "Protein", "expiry_days": 3, "unit": "portions", "supplier": "Ocean Fresh Co.", "cost_per_unit": 12.50},
        "098765432109": {"name": "Heavy cream", "category": "Dairy", "expiry_days": 7, "unit": "liters", "supplier": "Clover Sonoma", "cost_per_unit": 6.50},
        "111222333444": {"name": "Romaine lettuce", "category": "Produce", "expiry_days": 2, "unit": "heads", "supplier": "Bay Farms", "cost_per_unit": 2.50},
        "555666777888": {"name": "Parmesan", "category": "Dairy", "expiry_days": 14, "unit": "kg", "supplier": "Artisan Dairy SF", "cost_per_unit": 18.00},
    }
    demo_barcodes = list(MOCK_PRODUCTS.keys())
    barcode = req.barcode if req.barcode in MOCK_PRODUCTS else random.choice(demo_barcodes)
    product = MOCK_PRODUCTS[barcode]
    expiry = datetime.now() + timedelta(days=product["expiry_days"])
    expiry_str = expiry.strftime("%Y-%m-%d")
    quantity_added = random.randint(6, 24)
    df = pd.read_excel(DATA_DIR / "inventory.xlsx")
    mask = df["name"].str.lower() == product["name"].lower()
    if mask.any():
        df.loc[mask, "quantity"] = df.loc[mask, "quantity"] + quantity_added
        df.loc[mask, "expiry_date"] = expiry_str
        df.loc[mask, "last_updated"] = datetime.now().isoformat()
    else:
        new_row = {"item_id": f"INV{len(df)+1:03d}", "name": product["name"], "category": product["category"],
                   "quantity": quantity_added, "unit": product["unit"], "expiry_date": expiry_str,
                   "supplier": product["supplier"], "cost_per_unit": product["cost_per_unit"],
                   "par_level": quantity_added // 2, "last_updated": datetime.now().isoformat()}
        df = pd.concat([df, pd.DataFrame([new_row])], ignore_index=True)
    df.to_excel(DATA_DIR / "inventory.xlsx", index=False)
    return {"item": product["name"], "expiry": expiry_str, "quantity_added": quantity_added, "days_until_expiry": product["expiry_days"]}


def sanitize(val):
    """Convert NaN/inf to None for JSON safety."""
    import math
    if isinstance(val, float) and (math.isnan(val) or math.isinf(val)):
        return None
    return val

@app.get("/api/inventory")
def get_inventory():
    df = pd.read_excel(DATA_DIR / "inventory.xlsx")
    today = datetime.now().date()
    items = []
    for _, row in df.iterrows():
        item = {k: sanitize(v) for k, v in row.to_dict().items()}
        days_left = None
        status = "OK"
        expiry_str = str(item.get("expiry_date") or "")
        try:
            if expiry_str not in ("N/A", "nan", "", "None"):
                exp = datetime.strptime(expiry_str[:10], "%Y-%m-%d").date()
                days_left = (exp - today).days
                if days_left <= 0: status = "EXPIRED"
                elif days_left <= 3: status = "CRITICAL"
                elif days_left <= 7: status = "WARNING"
        except Exception:
            pass
        item["days_left"] = days_left
        item["status"] = status
        items.append(item)
    items.sort(key=lambda x: (x["days_left"] is None, x["days_left"] or 999))
    return {"items": items}


@app.post("/api/inventory/order-impact")
async def order_impact(req: OrderImpactRequest):
    df = pd.read_excel(DATA_DIR / "inventory.xlsx")
    items_used = []
    to_reorder = []
    for order in req.orders:
        menu_item = order.get("menu_item", "")
        qty = order.get("quantity", 1)
        if menu_item in RECIPE_INGREDIENTS:
            for ingredient, amount_per in RECIPE_INGREDIENTS[menu_item].items():
                used = round(amount_per * qty, 3)
                items_used.append({"ingredient": ingredient, "used": used, "for_dish": menu_item})
                mask = df["name"].str.lower().str.contains(ingredient.lower(), na=False)
                if mask.any():
                    df.loc[mask, "quantity"] = (df.loc[mask, "quantity"] - used).clip(lower=0)
                    remaining = float(df.loc[mask, "quantity"].iloc[0])
                    par = float(df.loc[mask, "par_level"].iloc[0])
                    if remaining < par:
                        to_reorder.append({"ingredient": ingredient, "remaining": remaining, "par_level": par})
    df.to_excel(DATA_DIR / "inventory.xlsx", index=False)
    remaining_stock = df[["name", "quantity", "unit", "par_level"]].to_dict(orient="records")
    return {"items_used": items_used, "remaining_stock": remaining_stock, "items_to_reorder": to_reorder}


@app.get("/api/inventory/recipes")
async def get_recipes():
    df = pd.read_excel(DATA_DIR / "inventory.xlsx")
    today = datetime.now().date()
    expiring_items = []
    for _, row in df.iterrows():
        try:
            if str(row.get("expiry_date", "")) not in ("N/A", "nan", ""):
                exp = datetime.strptime(str(row["expiry_date"])[:10], "%Y-%m-%d").date()
                if (exp - today).days <= 7:
                    expiring_items.append(row["name"].lower())
        except Exception:
            pass
    inventory_summary = ", ".join(f"{r['name']} ({r['quantity']} {r['unit']})" for _, r in df.iterrows())
    expiring_summary = ", ".join(expiring_items) or "none"
    system = "You are GORDÓN, a Michelin-star level AI chef. Respond ONLY with a JSON array of 3 recipe objects with fields: name, uses_expiring (bool), description, ingredients (array), saves_waste (bool)."
    prompt = f"Current inventory: {inventory_summary}. Items expiring soon: {expiring_summary}. Suggest 3 recipes that prioritize using expiring items."
    raw = await call_gmi(system, prompt)
    try:
        recipes = json.loads(raw)
    except Exception:
        recipes = [
            {"name": "Seared Salmon with Citrus Beurre Blanc", "uses_expiring": True, "description": "Pan-sear the salmon portions at high heat, finish with lemon butter sauce. Move 20 portions tonight.", "ingredients": ["Salmon fillet", "Lemon", "Heavy cream", "Butter"], "saves_waste": True},
            {"name": "Salmon Tartare on Blini", "uses_expiring": True, "description": "Cure remaining salmon in lemon-herb mixture, serve cold as a premium starter.", "ingredients": ["Salmon fillet", "Lemon", "Capers", "Crème fraîche"], "saves_waste": True},
            {"name": "Chicken Stock Bisque", "uses_expiring": True, "description": "Reduce the 12L chicken stock into a rich bisque, finish with heavy cream.", "ingredients": ["Chicken stock", "Heavy cream", "Thyme", "Shallots"], "saves_waste": True},
        ]
    return {"recipes": recipes, "expiring_items": expiring_items}


# ─── Employee Endpoints ───────────────────────────────────────────────────────

@app.get("/api/employees")
def get_employees():
    df = pd.read_excel(DATA_DIR / "employees.xlsx")
    today = datetime.now().date()
    employees = []
    for _, row in df.iterrows():
        emp = {k: sanitize(v) for k, v in row.to_dict().items()}
        cert_status = "OK"
        days_to_cert = None
        try:
            if str(emp.get("certification_expiry", "")) not in ("N/A", "nan", ""):
                exp = datetime.strptime(str(emp["certification_expiry"])[:10], "%Y-%m-%d").date()
                days_to_cert = (exp - today).days
                if days_to_cert <= 0: cert_status = "EXPIRED"
                elif days_to_cert <= 14: cert_status = "CRITICAL"
                elif days_to_cert <= 30: cert_status = "WARNING"
        except Exception:
            pass
        emp["cert_status"] = cert_status
        emp["days_to_cert"] = days_to_cert
        employees.append(emp)
    return {"employees": employees}


@app.post("/api/employees/sick-report")
async def sick_report(req: SickReportRequest):
    df = pd.read_excel(DATA_DIR / "employees.xlsx")
    mask = df["employee_id"] == req.employee_id
    if not mask.any():
        raise HTTPException(status_code=404, detail="Employee not found")
    emp_name = df.loc[mask, "name"].iloc[0]
    emp_dept = df.loc[mask, "department"].iloc[0]
    system = "You are GORDÓN, an AI operations manager for a restaurant. Respond ONLY with valid JSON containing: days_off (int), return_date (string), reasoning (string), redistribution (array of {shift, originally, covered_by, notes})."
    prompt = f"Employee: {emp_name}, Department: {emp_dept}, Symptoms: {req.symptoms}, Severity: {req.severity}. Recommend days off and shift redistribution."
    raw = await call_gmi(system, prompt)
    try:
        result = json.loads(raw)
    except Exception:
        severity_days = {"mild": 2, "moderate": 5, "severe": 7}
        days_off = severity_days.get(req.severity.lower(), 3)
        return_date = (datetime.now() + timedelta(days=days_off)).strftime("%B %d, %Y")
        result = {
            "days_off": days_off,
            "return_date": return_date,
            "reasoning": f"Given {req.severity} symptoms ({req.symptoms}), GORDÓN recommends {days_off} days of rest to prevent kitchen cross-contamination per SF Health Code §4.5.",
            "redistribution": [
                {"shift": "Morning prep", "originally": emp_name, "covered_by": "James Thornton", "notes": "1.5hr overlap required"},
                {"shift": "Afternoon station", "originally": emp_name, "covered_by": "Sofia Reyes", "notes": "OT pay applies after 8hrs"}
            ]
        }
    return_dt = datetime.now() + timedelta(days=result.get("days_off", 3))
    df.loc[mask, "health_status"] = "Sick"
    df.loc[mask, "days_until_return"] = result.get("days_off", 3)
    df.loc[mask, "shift"] = "Redistributed"
    df.to_excel(DATA_DIR / "employees.xlsx", index=False)
    return {"employee": emp_name, **result}


# ─── Voice Endpoint ───────────────────────────────────────────────────────────

@app.post("/api/voice/command")
async def voice_command(req: VoiceCommandRequest):
    inv_df = pd.read_excel(DATA_DIR / "inventory.xlsx")
    emp_df = pd.read_excel(DATA_DIR / "employees.xlsx")
    comp_df = pd.read_excel(DATA_DIR / "compliance_log.xlsx")
    context = f"""
    Restaurant: Hell's Kitchen SF, 123 Polk St San Francisco.
    Inventory summary: {inv_df[['name','quantity','expiry_date']].head(5).to_string(index=False)}
    Staff: {emp_df[['name','role','health_status']].to_string(index=False)}
    Compliance scores: {comp_df[['department','score']].to_string(index=False)}
    Current date: {datetime.now().strftime('%B %d, %Y')}
    """
    system = f"You are GORDÓN, the AI compliance and operations agent for Hell's Kitchen SF. Be concise, direct, and speak like a trusted kitchen manager. Context:\n{context}"
    response = await call_gmi(system, req.transcript)
    actions = []
    t = req.transcript.lower()
    if "sick" in t or "ill" in t:
        actions.append({"type": "navigate", "to": "employees", "label": "Go to Employees"})
    elif "expir" in t or "inventory" in t:
        actions.append({"type": "navigate", "to": "inventory", "label": "View Inventory"})
    elif "recipe" in t or "cook" in t:
        actions.append({"type": "navigate", "to": "inventory", "label": "View Recipes"})
    elif "lottery" in t or "reward" in t:
        actions.append({"type": "navigate", "to": "rewards", "label": "Go to Rewards"})
    return {"response_text": response, "actions": actions, "data_changed": False}


# ─── Compliance Endpoints ─────────────────────────────────────────────────────

@app.get("/api/compliance/score")
def get_compliance_score():
    df = pd.read_excel(DATA_DIR / "compliance_log.xlsx")
    by_dept = df.groupby("department")["score"].mean().round(1).to_dict()
    overall = round(df["score"].mean(), 1)
    today = datetime.now()
    last_inspected = datetime(2026, 2, 14)
    days_since = (today - last_inspected).days
    avg_frequency_days = 127
    overdue_by = max(0, days_since - avg_frequency_days)
    predicted_date = (last_inspected + timedelta(days=avg_frequency_days + overdue_by + 7)).strftime("%B %d, %Y")
    risk = "HIGH" if overdue_by > 10 else "MEDIUM" if overdue_by > 0 else "LOW"
    return {
        "overall": overall,
        "by_department": by_dept,
        "days_since_inspection": days_since,
        "overdue_by": overdue_by,
        "inspection_risk": risk,
        "predicted_inspection_date": predicted_date,
        "last_inspected": last_inspected.strftime("%B %d, %Y")
    }


@app.post("/api/compliance/resolve")
async def resolve_alert(req: ResolveRequest):
    df = pd.read_excel(DATA_DIR / "compliance_log.xlsx")
    dept_scores = df.groupby("department")["score"].mean()
    lottery_triggered = None
    for dept, score in dept_scores.items():
        if score >= 100:
            lottery_triggered = dept
    return {"success": True, "alert_id": req.alert_id, "resolved_by": req.resolved_by, "lottery_triggered": lottery_triggered}


# ─── Snaplii Endpoints ────────────────────────────────────────────────────────

@app.post("/api/snaplii/lottery")
async def run_lottery(req: LotteryRequest):
    emp_df = pd.read_excel(DATA_DIR / "employees.xlsx")
    dept_employees = emp_df[emp_df["department"].str.lower() == req.department.lower()]
    active_employees = dept_employees[dept_employees["health_status"] == "Active"]
    if active_employees.empty:
        raise HTTPException(status_code=400, detail="No eligible employees in this department")
    winner = active_employees.sample(1).iloc[0]
    gift_card_value = 50
    snaplii_result = await call_snaplii("gift-cards/issue", {
        "recipient": winner["name"],
        "value": gift_card_value,
        "department": req.department,
        "merchant_id": SNAPLII_MERCHANT_ID
    })
    rewards_df = pd.read_excel(DATA_DIR / "snaplii_rewards.xlsx")
    new_row = {
        "round_id": f"RND-{datetime.now().strftime('%Y%m%d-%H%M%S')}",
        "department": req.department,
        "winner_employee": winner["name"],
        "gift_card_value": gift_card_value,
        "date_awarded": datetime.now().strftime("%Y-%m-%d")
    }
    rewards_df = pd.concat([rewards_df, pd.DataFrame([new_row])], ignore_index=True)
    rewards_df.to_excel(DATA_DIR / "snaplii_rewards.xlsx", index=False)
    return {
        "winner": winner["name"],
        "winner_role": winner["role"],
        "gift_card_value": gift_card_value,
        "department": req.department,
        "snaplii_transaction_id": snaplii_result.get("transaction_id"),
        "message": f"🎉 {winner['name']} wins a ${gift_card_value} Snaplii gift card!"
    }


@app.post("/api/snaplii/costco-order")
async def costco_order(req: CostcoOrderRequest):
    estimated_total = sum(item.get("estimated_cost", 50) for item in req.items)
    if estimated_total == 0:
        estimated_total = 847
    result = await call_snaplii("merchant/orders/costco", {
        "items": req.items,
        "merchant_id": SNAPLII_MERCHANT_ID,
        "estimated_total": estimated_total
    })
    comp_df = pd.read_excel(DATA_DIR / "compliance_log.xlsx")
    best_dept = comp_df.groupby("department")["score"].mean().idxmax()
    return {
        **result,
        "cashback_awarded_to": best_dept,
        "items_ordered": req.items,
    }


@app.get("/api/snaplii/rewards-history")
def get_rewards_history():
    df = pd.read_excel(DATA_DIR / "snaplii_rewards.xlsx")
    return {"rewards": df.to_dict(orient="records")}


# ─── Inspection Radar ─────────────────────────────────────────────────────────

@app.get("/api/inspection/radar")
def inspection_radar():
    today = datetime.now()
    last_inspected = datetime(2026, 2, 14)
    days_since = (today - last_inspected).days
    avg_frequency = 127
    overdue_by = max(0, days_since - avg_frequency)
    predicted = (last_inspected + timedelta(days=avg_frequency + max(overdue_by, 0) + 7)).strftime("%B %d, %Y")
    return {
        "last_inspected": last_inspected.strftime("%B %d, %Y"),
        "days_since_inspection": days_since,
        "avg_frequency_days": avg_frequency,
        "overdue_by": overdue_by,
        "risk_level": "HIGH",
        "predicted_date": predicted,
        "nearby_violations": [
            {"restaurant": "Nopa", "distance": "3 blocks", "violation": "Improper food storage temps", "severity": "WARNING", "date": "Jun 24"},
            {"restaurant": "RT Rotisserie", "distance": "1 block", "violation": "Employee certification lapse", "severity": "WARNING", "date": "Jun 23"},
            {"restaurant": "Rich Table", "distance": "4 blocks", "violation": "Pest evidence in dry storage", "severity": "CRITICAL", "date": "Jun 22"},
        ]
    }


# ─── Health check ─────────────────────────────────────────────────────────────

@app.get("/health")
def health():
    return {"status": "ok", "version": "2.4.1", "restaurant": "Hell's Kitchen SF", "gmi_mode": "mock" if GMI_API_KEY == "mock" else "live", "snaplii_mode": "mock" if SNAPLII_API_KEY == "mock" else "live"}
