// In-memory data store backed by localStorage
// Replaces the backend API for static deployment
import { initStaticData } from "../staticData";

const STORE_VERSION = "ghost_v1";

const load = (key) => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
};

const save = (key, data) => {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch (e) {
    console.warn("localStorage full, clearing old data");
  }
};

let nextId = (() => {
  const saved = parseInt(localStorage.getItem("ghost_next_id"), 10);
  return saved > 1000 ? saved : 1000;
})();

const genId = () => {
  nextId += 1;
  localStorage.setItem("ghost_next_id", String(nextId));
  return nextId;
};

const now = () => new Date().toISOString();

export const initStore = () => {
  initStaticData();
};

export const store = {
  // ── Generic helpers ──────────────────────────────────────────
  getAll(key) {
    return load(`ghost_${key}`);
  },

  getById(key, id) {
    const items = load(`ghost_${key}`);
    return items.find((item) => item.id === id) || null;
  },

  create(key, data) {
    const items = load(`ghost_${key}`);
    const item = { ...data, id: genId(), created_at: now(), updated_at: now() };
    items.unshift(item);
    save(`ghost_${key}`, items);
    return item;
  },

  update(key, id, updates) {
    const items = load(`ghost_${key}`);
    const idx = items.findIndex((item) => item.id === id);
    if (idx === -1) return null;
    items[idx] = { ...items[idx], ...updates, id, updated_at: now() };
    save(`ghost_${key}`, items);
    return items[idx];
  },

  delete(key, id) {
    const items = load(`ghost_${key}`);
    const filtered = items.filter((item) => item.id !== id);
    if (filtered.length === items.length) return false;
    save(`ghost_${key}`, filtered);
    return true;
  },

  // ── Paginated list ──────────────────────────────────────────
  getPaginated(key, { limit = 100, offset = 0 } = {}) {
    const items = load(`ghost_${key}`);
    const slice = items.slice(offset, offset + limit);
    return {
      data: slice,
      meta: {
        total: items.length,
        hasMore: offset + limit < items.length,
      },
    };
  },

  // ── Bulk delete ─────────────────────────────────────────────
  bulkDelete(key, ids) {
    const items = load(`ghost_${key}`);
    const idSet = new Set(ids);
    const kept = items.filter((item) => !idSet.has(item.id));
    save(`ghost_${key}`, kept);
  },

  // ── Health check ────────────────────────────────────────────
  getHealth() {
    return {
      status: "healthy",
      storage: "localStorage",
      mode: "static",
      version: STORE_VERSION,
    };
  },

  // ── Export ──────────────────────────────────────────────────
  exportAll() {
    return {
      people: load("ghost_people"),
      cases: load("ghost_cases"),
      businesses: load("ghost_businesses"),
      tools: load("ghost_tools"),
      todos: load("ghost_todos"),
      wireless_networks: load("ghost_wireless"),
      properties: load("ghost_properties"),
      assets: load("ghost_assets"),
      transactions: load("ghost_transactions"),
      custom_fields: load("ghost_custom_fields"),
      exported_at: now(),
    };
  },

  // ── Import ──────────────────────────────────────────────────
  importAll(data) {
    if (data.people) save("ghost_people", data.people);
    if (data.cases) save("ghost_cases", data.cases);
    if (data.businesses) save("ghost_businesses", data.businesses);
    if (data.tools) save("ghost_tools", data.tools);
    if (data.todos) save("ghost_todos", data.todos);
    if (data.wireless_networks) save("ghost_wireless", data.wireless_networks);
    if (data.properties) save("ghost_properties", data.properties);
    if (data.assets) save("ghost_assets", data.assets);
    if (data.transactions) save("ghost_transactions", data.transactions);
    if (data.custom_fields) save("ghost_custom_fields", data.custom_fields);
  },

  // ── Model options (entity-specific relationships) ───────────
  getModelOptions() {
    return [
      { id: 1, model_type: "connection_type", option_value: "associate", option_label: "Associate", is_active: true, display_order: 1 },
      { id: 2, model_type: "connection_type", option_value: "family", option_label: "Family", is_active: true, display_order: 2 },
      { id: 3, model_type: "connection_type", option_value: "friend", option_label: "Friend", is_active: true, display_order: 3 },
      { id: 4, model_type: "connection_type", option_value: "enemy", option_label: "Enemy", is_active: true, display_order: 4 },
      { id: 5, model_type: "connection_type", option_value: "employer", option_label: "Employer/Employee", is_active: true, display_order: 5 },
      { id: 6, model_type: "connection_type", option_value: "suspect", option_label: "Suspect Connection", is_active: true, display_order: 6 },
      { id: 7, model_type: "connection_type", option_value: "witness", option_label: "Witness", is_active: true, display_order: 7 },
      { id: 8, model_type: "connection_type", option_value: "victim", option_label: "Victim", is_active: true, display_order: 8 },
      { id: 9, model_type: "connection_type", option_value: "other", option_label: "Other", is_active: true, display_order: 9 },
      { id: 10, model_type: "crm_status", option_value: "new_lead", option_label: "New Lead", is_active: true, display_order: 1 },
      { id: 11, model_type: "crm_status", option_value: "attempted_engage", option_label: "Attempted to Engage", is_active: true, display_order: 2 },
      { id: 12, model_type: "crm_status", option_value: "engaged", option_label: "Engaged", is_active: true, display_order: 3 },
      { id: 13, model_type: "crm_status", option_value: "qualified", option_label: "Qualified", is_active: true, display_order: 4 },
      { id: 14, model_type: "osint_data_type", option_value: "Email", option_label: "Email", is_active: true, display_order: 1 },
      { id: 15, model_type: "osint_data_type", option_value: "Phone", option_label: "Phone", is_active: true, display_order: 2 },
      { id: 16, model_type: "osint_data_type", option_value: "Social Media", option_label: "Social Media", is_active: true, display_order: 3 },
    ];
  },
};
