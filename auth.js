// auth.js

const ADMIN_USER = "admin";
const ADMIN_PASS = "12345";

// Login
export function login(username, password) {
  if (username === ADMIN_USER && password === ADMIN_PASS) {
    localStorage.setItem("isAuthenticated", "true");
    return true;
  }
  return false;
}

// Logout
export function logout() {
  localStorage.removeItem("isAuthenticated");
  window.location.href = "index.html";
}

// Protect routes
export function checkAuth() {
  const isAuth = localStorage.getItem("isAuthenticated");
  if (!isAuth) {
    window.location.href = "index.html";
  }
}
