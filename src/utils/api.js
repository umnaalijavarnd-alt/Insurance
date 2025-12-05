// API utility for handling all backend calls
const API_BASE_URL = process.env.REACT_APP_API_URL || "http://localhost:5000/api"

export const apiCall = async (endpoint, options = {}) => {
  const { method = "GET", body = null, headers = {} } = options

  const config = {
    method,
    headers: {
      "Content-Type": "application/json",
      ...headers,
    },
  }

  if (body) {
    config.body = JSON.stringify(body)
  }

  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, config)

    if (!response.ok) {
      throw new Error(`API Error: ${response.status}`)
    }

    return await response.json()
  } catch (error) {
    console.error("API call failed:", error)
    throw error
  }
}

// Auth endpoints
export const authAPI = {
  register: (userData) => apiCall("/auth/register", { method: "POST", body: userData }),
  login: (credentials) => apiCall("/auth/login", { method: "POST", body: credentials }),
  logout: () => apiCall("/auth/logout", { method: "POST" }),
}

// Policy endpoints
export const policyAPI = {
  getAll: () => apiCall("/policies"),
  getById: (id) => apiCall(`/policies/${id}`),
  search: (query) => apiCall(`/policies/search?q=${query}`),
}

// User endpoints
export const userAPI = {
  getProfile: () => apiCall("/users/profile"),
  updateProfile: (data) => apiCall("/users/profile", { method: "PUT", body: data }),
  getPolicies: () => apiCall("/users/policies"),
  getClaims: () => apiCall("/users/claims"),
}

// Purchase endpoints
export const purchaseAPI = {
  createPurchase: (data) => apiCall("/purchases", { method: "POST", body: data }),
  getPurchaseHistory: () => apiCall("/purchases/history"),
}

// Claims endpoints
export const claimsAPI = {
  fileClaim: (data) => apiCall("/claims", { method: "POST", body: data }),
  getClaims: () => apiCall("/claims"),
  updateClaim: (id, data) => apiCall(`/claims/${id}`, { method: "PUT", body: data }),
}
