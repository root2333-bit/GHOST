// Static API — replaces fetch-based backend with in-memory localStorage store
import { store } from "./staticStore";

const API_BASE_URL = "";

const delay = (ms = 30) => new Promise((r) => setTimeout(r, ms));

const wrap = (fn) => async (...args) => {
  await delay(20 + Math.random() * 40);
  try {
    return fn(...args);
  } catch (e) {
    console.warn("Static API error:", e);
    throw e;
  }
};

// ── People API ──────────────────────────────────────────────────
export const peopleAPI = {
  getAll: wrap(({ limit = 100, offset = 0 } = {}) =>
    store.getPaginated("people", { limit, offset })
  ),
  create: wrap((data) => store.create("people", data)),
  update: wrap((id, data) => store.update("people", id, data)),
  delete: wrap((id) => {
    store.delete("people", id);
    return { success: true };
  }),
};

// ── Businesses API ──────────────────────────────────────────────
export const businessesAPI = {
  getAll: wrap(() => store.getAll("businesses")),
  create: wrap((data) => store.create("businesses", data)),
  update: wrap((id, data) => store.update("businesses", id, data)),
  delete: wrap((id) => {
    store.delete("businesses", id);
    return { success: true };
  }),
};

// ── Tools API ───────────────────────────────────────────────────
export const toolsAPI = {
  getAll: wrap(() => store.getAll("tools")),
  create: wrap((data) => store.create("tools", data)),
  update: wrap((id, data) => store.update("tools", id, data)),
  delete: wrap((id) => {
    store.delete("tools", id);
    return { success: true };
  }),
};

// ── Todos API ───────────────────────────────────────────────────
export const todosAPI = {
  getAll: wrap(() => store.getAll("todos")),
  create: wrap((data) => store.create("todos", data)),
  update: wrap((id, data) => store.update("todos", id, data)),
  delete: wrap((id) => {
    store.delete("todos", id);
    return { success: true };
  }),
};

// ── Cases API ───────────────────────────────────────────────────
export const casesAPI = {
  getAll: wrap(() => store.getAll("cases")),
  create: wrap((data) => store.create("cases", data)),
  update: wrap((id, data) => store.update("cases", id, data)),
  delete: wrap((id) => {
    store.delete("cases", id);
    return { success: true };
  }),
};

// ── Custom Fields API ──────────────────────────────────────────
export const customFieldsAPI = {
  getAll: wrap(() => store.getAll("custom_fields")),
  create: wrap((data) => store.create("custom_fields", data)),
  update: wrap((id, data) => store.update("custom_fields", id, data)),
  delete: wrap((id) => {
    store.delete("custom_fields", id);
    return { success: true };
  }),
};

// ── Model Options API ──────────────────────────────────────────
export const modelOptionsAPI = {
  getAll: wrap(() => store.getModelOptions()),
  create: wrap((data) => store.create("model_options", data)),
  update: wrap((id, data) => store.update("model_options", id, data)),
  delete: wrap((id) => {
    store.delete("model_options", id);
    return { success: true };
  }),
};

// ── Audit Logs API ─────────────────────────────────────────────
export const auditAPI = {
  getAll: wrap(() => []),
};

// ── Export API ──────────────────────────────────────────────────
export const exportAPI = {
  export: wrap(() => store.exportAll()),
};

// ── Import API ──────────────────────────────────────────────────
export const importAPI = {
  import: wrap((data) => {
    store.importAll(data);
    return { success: true };
  }),
};

// ── Logo Upload (stub) ─────────────────────────────────────────
export const uploadLogo = wrap(async (file) => {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.readAsDataURL(file);
  });
});

// ── Locations API ──────────────────────────────────────────────
export const locationsAPI = {
  getAll: wrap(() => {
    const people = store.getAll("people");
    return people.flatMap((p) =>
      (p.locations || []).map((l) => ({ ...l, person_name: `${p.first_name} ${p.last_name}`, person_id: p.id }))
    );
  }),
};

// ── Advanced Search API ──────────────────────────────────────────
export const searchAPI = {
  advanced: wrap((params) => {
    const people = store.getAll("people");
    let results = [...people];
    if (params.query) {
      const q = params.query.toLowerCase();
      results = results.filter(
        (p) =>
          `${p.first_name} ${p.last_name}`.toLowerCase().includes(q) ||
          (p.notes || "").toLowerCase().includes(q) ||
          (p.alias || "").toLowerCase().includes(q)
      );
    }
    if (params.category) {
      results = results.filter((p) => p.category === params.category);
    }
    if (params.status) {
      results = results.filter((p) => p.status === params.status);
    }
    return results.slice(0, 50);
  }),
};

// ── Travel History API ──────────────────────────────────────────
export const travelHistoryAPI = {
  getByPerson: wrap((personId) => {
    const person = store.getById("people", personId);
    if (!person) return [];
    const locations = person.locations || [];
    return locations.map((l, i) => ({
      id: i + 1,
      person_id: personId,
      location: `${l.city}, ${l.state || ""} ${l.country}`,
      purpose: l.type || "unknown",
      date_from: "2025-03-01",
      date_to: "2025-03-05",
      transportation: "unknown",
      notes: l.notes || "",
    }));
  }),
  create: wrap((personId, data) => {
    const person = store.getById("people", personId);
    if (!person) return null;
    const locations = person.locations || [];
    const loc = { type: data.purpose || "other", address: data.location || "", notes: data.notes || "" };
    locations.push(loc);
    store.update("people", personId, { locations });
    return { id: Date.now(), ...data };
  }),
  update: wrap((id, data) => data),
  delete: wrap(() => ({ success: true })),
  analyze: wrap(() => ({ patterns: [], anomalies: [], risk_score: 0 })),
};

// ── Business API (dedicated) ────────────────────────────────────
export const businessAPI = {
  getAll: wrap(() => store.getAll("businesses")),
  getById: wrap((id) => store.getById("businesses", id)),
  create: wrap((data) => store.create("businesses", data)),
  update: wrap((id, data) => store.update("businesses", id, data)),
  delete: wrap((id) => {
    store.delete("businesses", id);
    return { success: true };
  }),
};

// ── System Health API ──────────────────────────────────────────
export const systemAPI = {
  getHealth: wrap(() => store.getHealth()),
};

// ── Wireless Networks API ────────────────────────────────────────
export const wirelessNetworksAPI = {
  getAll: wrap((params) => {
    const networks = store.getAll("wireless");
    if (!params) return networks;
    let results = [...networks];
    if (params.ssid) {
      const q = params.ssid.toLowerCase();
      results = results.filter((n) => n.ssid.toLowerCase().includes(q));
    }
    return results;
  }),
  getById: wrap((id) => store.getById("wireless", id)),
  create: wrap((data) => store.create("wireless", data)),
  update: wrap((id, data) => store.update("wireless", id, data)),
  delete: wrap((id) => {
    store.delete("wireless", id);
    return { success: true };
  }),
  bulkDelete: wrap((ids) => {
    store.bulkDelete("wireless", ids);
    return { success: true };
  }),
  importKML: wrap(async () => ({ imported: 0, message: "KML import not available in static mode" })),
  getStats: wrap(() => {
    const networks = store.getAll("wireless");
    return { total: networks.length, byEncryption: {}, byBand: {} };
  }),
  getNearby: wrap(() => []),
  associate: wrap((id, personId, note, confidence) => store.update("wireless", id, {
    person_ids: [...(store.getById("wireless", id)?.person_ids || []), personId],
  })),
  removeAssociation: wrap(() => ({ success: true })),
};

// ── Properties API ──────────────────────────────────────────────
export const propertiesAPI = {
  getAll: wrap((params) => {
    const items = store.getAll("properties");
    if (!params) return { data: items, meta: { total: items.length, hasMore: false } };
    return { data: items, meta: { total: items.length, hasMore: false } };
  }),
  getById: wrap((id) => store.getById("properties", id)),
  create: wrap((data) => store.create("properties", data)),
  update: wrap((id, data) => store.update("properties", id, data)),
  remove: wrap((id) => {
    store.delete("properties", id);
    return { success: true };
  }),
  getTransactions: wrap(() => ({ data: [], meta: { total: 0 } })),
  getLedger: wrap(() => ({ data: [], meta: { total: 0 } })),
};

// ── Assets API ───────────────────────────────────────────────────
export const assetsAPI = {
  getAll: wrap((params) => {
    const items = store.getAll("assets");
    return { data: items, meta: { total: items.length, hasMore: false } };
  }),
  getById: wrap((id) => store.getById("assets", id)),
  create: wrap((data) => store.create("assets", data)),
  update: wrap((id, data) => store.update("assets", id, data)),
  remove: wrap((id) => {
    store.delete("assets", id);
    return { success: true };
  }),
  getByPerson: wrap((personId) => {
    const assets = store.getAll("assets");
    return { data: assets.filter((a) => (a.person_ids || []).includes(personId)), meta: { total: 0 } };
  }),
};

// ── Transactions API ────────────────────────────────────────────
export const transactionsAPI = {
  getAll: wrap((params) => {
    const items = store.getAll("transactions");
    return { data: items, meta: { total: items.length, hasMore: false } };
  }),
  getById: wrap((id) => store.getById("transactions", id)),
  create: wrap((data) => store.create("transactions", data)),
  update: wrap((id, data) => store.update("transactions", id, data)),
  remove: wrap((id) => {
    store.delete("transactions", id);
    return { success: true };
  }),
  getByPerson: wrap(() => ({ data: [], meta: { total: 0 } })),
  getByBusiness: wrap(() => ({ data: [], meta: { total: 0 } })),
  getByProperty: wrap(() => ({ data: [], meta: { total: 0 } })),
};

// ── Entity Ledger + Venue Analytics ─────────────────────────────
export const ledgerAPI = {
  get: wrap(() => ({ data: [], meta: { total: 0 } })),
  venueStats: wrap(() => ({ visits: 0, total_spent: 0, avg_spend: 0 })),
};

export { API_BASE_URL };
