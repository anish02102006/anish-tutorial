// Frontend runtime configuration. Update API_BASE_URL with your deployed backend URL.
window.__ENV = window.__ENV || {};
window.__ENV.API_BASE_URL =
  window.__ENV.API_BASE_URL || "http://localhost:4000";
// For legacy code that reads window.API_BASE_URL
window.API_BASE_URL = window.__ENV.API_BASE_URL;


