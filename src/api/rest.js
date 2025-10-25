import axios from "axios";

const api = axios.create({
  baseURL: "https://maslo1.com/api/api/", // now goes through your HTTPS proxy
});


// --- Token injection ---
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// --- Redirect to login on expired/invalid token ---
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("token");
      window.location.href = "/login"; // redirect to login
    }
    return Promise.reject(error);
  }
);

// --- Helpers ---
function isAbsoluteUrl(url) {
  return /^https?:\/\//i.test(url);
}

function getAuthHeader() {
  const token = localStorage.getItem("token");
  return token ? { Authorization: `Bearer ${token}` } : {};
}

function detectHeaders(data, customHeaders = {}) {
  if (data instanceof FormData) {
    return { "Content-Type": "multipart/form-data", ...getAuthHeader(), ...customHeaders };
  }

  if (data instanceof URLSearchParams) {
    return { "Content-Type": "application/x-www-form-urlencoded", ...getAuthHeader(), ...customHeaders };
  }

  if (typeof data === "string") {
    return { "Content-Type": "text/plain", ...getAuthHeader(), ...customHeaders };
  }

  // Default JSON
  return { "Content-Type": "application/json", ...getAuthHeader(), ...customHeaders };
}

// --- Unified request handler ---
async function handleRequest(request) {
  try {
    const response = await request;
    return response.data;
  } catch (error) {
    let msg = "";

    if (error.response) {
      const { status, statusText, data } = error.response;
      const details = typeof data === "string" ? data : JSON.stringify(data, null, 2);
      msg = `[${status} ${statusText}] ${details}`;
    } else if (error.request) {
      msg = "No response from server.";
    } else {
      msg = error.message;
    }

    throw new Error(`Request failed: ${msg}`);
  }
}

// --- Composable methods ---
export function doGet(url, headers = {}) {
  return handleRequest(
    api.get(url, {
      baseURL: isAbsoluteUrl(url) ? undefined : api.defaults.baseURL,
      headers: { ...getAuthHeader(), ...headers },
    })
  );
}

export function doPost(url, data, headers = {}) {
  return handleRequest(
    api.post(url, data, {
      baseURL: isAbsoluteUrl(url) ? undefined : api.defaults.baseURL,
      headers: detectHeaders(data, headers),
    })
  );
}

export function doPut(url, data, headers = {}) {
  return handleRequest(
    api.put(url, data, {
      baseURL: isAbsoluteUrl(url) ? undefined : api.defaults.baseURL,
      headers: detectHeaders(data, headers),
    })
  );
}

export function doDelete(url, headers = {}) {
  return handleRequest(
    api.delete(url, {
      baseURL: isAbsoluteUrl(url) ? undefined : api.defaults.baseURL,
      headers: { ...getAuthHeader(), ...headers },
    })
  );
}

export { api };

// USAGE

// import { doPost } from "@/api/rest.js";

// JSON / [FromBody]
//await doPost("products", { name: "Tire", price: 100 });

//// FormData / [FromForm]
//const form = new FormData();
//form.append("file", file);
//await doPost("upload", form);

//// URLSearchParams / [FromQuery]
//const params = new URLSearchParams({ username: "john", password: "123" });
//await doPost("login", params);

//// Raw string
//await doPost("raw-endpoint", "<xml>test</xml>");
