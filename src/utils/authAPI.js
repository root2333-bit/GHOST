// Static auth API — always authenticated
const STATIC_USER = {
  id: 1,
  username: "operative",
  role: "admin",
  created_at: "2025-11-01T00:00:00.000Z",
};

export const authAPI = {
  login: async () => ({ authenticated: true, user: STATIC_USER }),
  logout: async () => ({ success: true }),
  getSession: async () => ({ authenticated: true, user: STATIC_USER }),
  getCurrentUser: async () => STATIC_USER,
  updateProfile: async (data) => ({ ...STATIC_USER, ...data }),
};

export const usersAPI = {
  getAll: async () => [{ ...STATIC_USER }],
  getById: async () => STATIC_USER,
  create: async (data) => ({ id: 2, ...data }),
  update: async (id, data) => ({ ...STATIC_USER, ...data }),
  delete: async () => ({ success: true }),
};

export const auditLogsAPI = {
  getAll: async () => [],
  getForEntity: async () => [],
  getStats: async () => ({ total: 0, byAction: {}, byUser: {} }),
};
