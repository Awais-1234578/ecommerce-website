const BASE_URL = "http://localhost:5000/api";
const IMAGE_BASE_URL = "http://localhost:5000";

export const getImageUrl = (path) => {
  if (!path) return "";
  if (path.startsWith("http")) return path;
  // Ensure we don't have double slashes
  const cleanPath = path.startsWith("/") ? path : `/${path}`;
  return `${IMAGE_BASE_URL}${cleanPath}`;
};

const request = async (endpoint, options = {}) => {
  const token = localStorage.getItem("token");
  const headers = { ...options.headers };

  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }

  if (options.body instanceof FormData) {
    delete headers["Content-Type"]; 
  } else {
    headers["Content-Type"] = "application/json";
    if (options.body) {
      options.body = JSON.stringify(options.body);
    }
  }

  try {
    const response = await fetch(`${BASE_URL}${endpoint}`, {
      ...options,
      headers,
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Something went wrong");
    }
    return data;
  } catch (error) {
    console.error(`API Error (${endpoint}):`, error.message);
    throw error;
  }
};

export const api = {
  register: (userData) => request("/auth/register", { method: "POST", body: userData }),
  login: async (credentials) => {
    const data = await request("/auth/login", { method: "POST", body: credentials });
    if (data && data.token) {
      localStorage.setItem("token", data.token);
      localStorage.setItem("role", data.role || "user");
      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem("userName", data.user?.name || "User");
      localStorage.setItem("userEmail", data.user?.email || "");
    }
    return data;
  },

  logout: async () => {
    try {
      await request("/auth/logout", { method: "POST" });
    } catch (error) {
      console.error("Logout failed", error);
    } finally {
      localStorage.clear();
      window.location.href = "/login";
    }
  },

  getProducts: () => request("/products", { method: "GET" }),
  getHomeProducts: () => request("/products/home", { method: "GET" }),
  getProductById: (id) => request(`/products/${id}`, { method: "GET" }),

  createProduct: (formData) => request("/products", { method: "POST", body: formData }),
  updateProduct: (id, formData) => request(`/products/${id}`, { method: "PUT", body: formData }),
  deleteProduct: (id) => request(`/products/${id}`, { method: "DELETE" }),

  createOrder: (orderData) => request("/orders", { method: "POST", body: orderData }),
  getAllOrders: () => request("/orders", { method: "GET" }),
};