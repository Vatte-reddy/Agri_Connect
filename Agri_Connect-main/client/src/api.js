// Centralized, safe backend base URL.
// Strips any trailing slash so URLs like `${API}/auth/...` never produce `//`.
const API = (import.meta.env.VITE_BACK_END || "http://localhost:5000").replace(/\/+$/, "");

export default API;
