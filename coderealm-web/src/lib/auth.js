/**
 * Auth helpers used by login/signup pages.
 */
import { api } from "./api.js";

export async function signInWithEmail({ email, password }) {
  if (!email || !password) throw new Error("Email and password are required");
  return api("POST", "/api/auth/login", { email, password });
}

export async function signUpWithEmail({ name, email, password }) {
  if (!name || !email || !password) throw new Error("All fields are required");
  return api("POST", "/api/auth/signup", { name, email, password });
}

export async function signInWithProvider(provider) {
  if (!provider) throw new Error("Missing provider");
  // Backend should redirect; in SPA we return the URL so caller can navigate.
  return `${process.env.NEXT_PUBLIC_API_URL || ""}/api/auth/${provider}/start`;
}

export async function signInAsGuest() {
  return api("POST", "/api/auth/guest", {});
}

export async function signOut() {
  return api("POST", "/api/auth/logout", {});
}
