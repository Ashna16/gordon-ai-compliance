const BASE = 'http://localhost:8000';

async function safeFetch(url, options = {}) {
  try {
    const res = await fetch(url, { ...options, headers: { 'Content-Type': 'application/json', ...options.headers } });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } catch {
    return null;
  }
}

export const api = {
  // Inventory
  getInventory: () => safeFetch(`${BASE}/api/inventory`),
  scanBarcode: (barcode) => safeFetch(`${BASE}/api/inventory/scan`, { method: 'POST', body: JSON.stringify({ barcode }) }),
  getRecipes: () => safeFetch(`${BASE}/api/inventory/recipes`),
  calcOrderImpact: (orders) => safeFetch(`${BASE}/api/inventory/order-impact`, { method: 'POST', body: JSON.stringify({ orders }) }),

  // Employees
  getEmployees: () => safeFetch(`${BASE}/api/employees`),
  sickReport: (data) => safeFetch(`${BASE}/api/employees/sick-report`, { method: 'POST', body: JSON.stringify(data) }),

  // Voice
  voiceCommand: (transcript) => safeFetch(`${BASE}/api/voice/command`, { method: 'POST', body: JSON.stringify({ transcript }) }),

  // Compliance
  getComplianceScore: () => safeFetch(`${BASE}/api/compliance/score`),
  resolveAlert: (data) => safeFetch(`${BASE}/api/compliance/resolve`, { method: 'POST', body: JSON.stringify(data) }),

  // Inspection
  getInspectionRadar: () => safeFetch(`${BASE}/api/inspection/radar`),

  // Snaplii
  runLottery: (department) => safeFetch(`${BASE}/api/snaplii/lottery`, { method: 'POST', body: JSON.stringify({ department }) }),
  costcoOrder: (items) => safeFetch(`${BASE}/api/snaplii/costco-order`, { method: 'POST', body: JSON.stringify({ items }) }),
  getRewardsHistory: () => safeFetch(`${BASE}/api/snaplii/rewards-history`),
};

// ─── Mock data (used as fallback when backend isn't running) ──────────────────

export const MOCK = {
  inventory: [
    { item_id: 'INV001', name: 'Salmon fillet', category: 'Protein', quantity: 34, unit: 'portions', expiry_date: '2026-06-28', supplier: 'Ocean Fresh Co.', cost_per_unit: 12.50, par_level: 20, days_left: 2, status: 'CRITICAL' },
    { item_id: 'INV002', name: 'Chicken stock', category: 'Liquid', quantity: 12, unit: 'liters', expiry_date: '2026-06-30', supplier: 'Pacific Kitchen Supply', cost_per_unit: 4.00, par_level: 10, days_left: 4, status: 'WARNING' },
    { item_id: 'INV003', name: 'Romaine lettuce', category: 'Produce', quantity: 8, unit: 'heads', expiry_date: '2026-06-27', supplier: 'Bay Farms', cost_per_unit: 2.50, par_level: 12, days_left: 1, status: 'CRITICAL' },
    { item_id: 'INV004', name: 'Beef tenderloin', category: 'Protein', quantity: 20, unit: 'portions', expiry_date: '2026-07-05', supplier: 'Heritage Prime Meats', cost_per_unit: 28.00, par_level: 15, days_left: 9, status: 'OK' },
    { item_id: 'INV005', name: 'Fryer oil', category: 'Dry goods', quantity: 1, unit: 'containers', expiry_date: 'N/A', supplier: 'Restaurant Depot', cost_per_unit: 45.00, par_level: 2, days_left: null, status: 'WARNING' },
    { item_id: 'INV006', name: 'Parmesan', category: 'Dairy', quantity: 2, unit: 'kg', expiry_date: '2026-07-10', supplier: 'Artisan Dairy SF', cost_per_unit: 18.00, par_level: 1.5, days_left: 14, status: 'OK' },
    { item_id: 'INV007', name: 'Eggs', category: 'Dairy', quantity: 144, unit: 'units', expiry_date: '2026-07-03', supplier: 'Golden Gate Farms', cost_per_unit: 0.35, par_level: 96, days_left: 7, status: 'WARNING' },
    { item_id: 'INV008', name: 'Heavy cream', category: 'Dairy', quantity: 6, unit: 'liters', expiry_date: '2026-07-01', supplier: 'Clover Sonoma', cost_per_unit: 6.50, par_level: 8, days_left: 5, status: 'WARNING' },
    { item_id: 'INV009', name: 'Lemon', category: 'Produce', quantity: 48, unit: 'units', expiry_date: '2026-07-08', supplier: 'Bay Farms', cost_per_unit: 0.40, par_level: 24, days_left: 12, status: 'OK' },
    { item_id: 'INV010', name: 'Olive oil', category: 'Dry goods', quantity: 4, unit: 'liters', expiry_date: '2027-01-01', supplier: 'Cal Olive Co.', cost_per_unit: 22.00, par_level: 2, days_left: 189, status: 'OK' },
  ],

  employees: [
    { employee_id: 'EMP001', name: 'James Thornton', role: 'Head Chef', department: 'Chefs', certification_expiry: '2027-01-15', health_status: 'Active', days_until_return: 0, shift: '6AM–2PM', phone: '(415) 555-0101', cert_status: 'OK' },
    { employee_id: 'EMP002', name: 'Marcus Chen', role: 'Line Cook', department: 'Chefs', certification_expiry: '2026-07-09', health_status: 'Active', days_until_return: 0, shift: '2PM–10PM', phone: '(415) 555-0182', cert_status: 'CRITICAL' },
    { employee_id: 'EMP003', name: 'Sofia Reyes', role: 'Sous Chef', department: 'Sous Chefs', certification_expiry: '2026-12-01', health_status: 'Active', days_until_return: 0, shift: '10AM–6PM', phone: '(415) 555-0163', cert_status: 'OK' },
    { employee_id: 'EMP004', name: 'Priya Nair', role: 'Sous Chef', department: 'Sous Chefs', certification_expiry: '2027-03-20', health_status: 'Sick', days_until_return: 5, shift: 'Redistributed', phone: '(415) 555-0194', cert_status: 'OK' },
    { employee_id: 'EMP005', name: 'Tom Walsh', role: 'Head Waiter', department: 'Waitstaff', certification_expiry: 'N/A', health_status: 'Active', days_until_return: 0, shift: '5PM–11PM', phone: '(415) 555-0125', cert_status: 'OK' },
    { employee_id: 'EMP006', name: 'Amara Osei', role: 'Waiter', department: 'Waitstaff', certification_expiry: 'N/A', health_status: 'Active', days_until_return: 0, shift: '5PM–11PM', phone: '(415) 555-0136', cert_status: 'OK' },
    { employee_id: 'EMP007', name: 'Diego Luna', role: 'Lead Cleaner', department: 'Cleaners', certification_expiry: '2026-09-10', health_status: 'Active', days_until_return: 0, shift: '11PM–7AM', phone: '(415) 555-0147', cert_status: 'OK' },
    { employee_id: 'EMP008', name: 'Yuki Tanaka', role: 'Cleaner', department: 'Cleaners', certification_expiry: '2026-09-10', health_status: 'Active', days_until_return: 0, shift: '7AM–3PM', phone: '(415) 555-0158', cert_status: 'OK' },
  ],

  compliance: {
    overall: 74,
    by_department: { Chefs: 82, 'Sous Chefs': 71, Waitstaff: 90, Cleaners: 68 },
    days_since_inspection: 132,
    overdue_by: 18,
    inspection_risk: 'HIGH',
    predicted_inspection_date: 'July 3, 2026',
    last_inspected: 'February 14, 2026',
  },

  recipes: [
    { name: 'Seared Salmon with Citrus Beurre Blanc', uses_expiring: true, saves_waste: true, description: 'Pan-sear the 34 salmon portions at high heat, finish with lemon-butter sauce. Move 20 portions tonight.', ingredients: ['Salmon fillet', 'Lemon', 'Heavy cream', 'Butter'], image: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=400' },
    { name: 'Salmon Tartare on Blini', uses_expiring: true, saves_waste: true, description: 'Cure remaining salmon in lemon-herb mixture, serve cold as a premium starter.', ingredients: ['Salmon fillet', 'Lemon', 'Capers', 'Crème fraîche'], image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400' },
    { name: 'Chicken Stock Bisque', uses_expiring: true, saves_waste: true, description: 'Reduce the 12L chicken stock into a rich bisque, finish with heavy cream.', ingredients: ['Chicken stock', 'Heavy cream', 'Thyme', 'Shallots'], image: 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=400' },
  ],

  rewardsHistory: [
    { round_id: 'RND-20260601', department: 'Waitstaff', winner_employee: 'Tom Walsh', gift_card_value: 50, date_awarded: '2026-06-01' },
    { round_id: 'RND-20260515', department: 'Chefs', winner_employee: 'James Thornton', gift_card_value: 50, date_awarded: '2026-05-15' },
    { round_id: 'RND-20260501', department: 'Cleaners', winner_employee: 'Diego Luna', gift_card_value: 50, date_awarded: '2026-05-01' },
  ],
};
