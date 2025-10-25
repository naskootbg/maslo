// src/services/AuthService.js
import { doPost, doPut } from "@/api/rest.js"; // your axios instance

export async function registerUser(username, password) {
  return doPost("auth/register", {
    username,
    passwordHash: password,
  });
}

export async function loginUser(username, password) {
  const res = await doPost("auth/login", {
    username,
    passwordHash: password,
  });

  if (res.token) {
    localStorage.setItem("token", res.token);
    //console.log("✅ JWT saved:", res.token);
  } else {
    console.warn("⚠️ Login response has no token:", res);
  }

  return res;
}


export function logoutUser() {
  localStorage.removeItem("token");
}

export async function editProfile(newUsername, newPassword) {
  const token = localStorage.getItem("token");
  return doPut(
    "auth/edit-profile",
    {
      username: newUsername,
      passwordHash: newPassword,
    },
    {
      headers: { Authorization: `Bearer ${token}` },
    }
  );
}
