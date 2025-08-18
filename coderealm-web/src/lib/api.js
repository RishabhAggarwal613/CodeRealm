/**
 * API helpers for rooms & lists. Respects NEXT_PUBLIC_API_URL.
 */
import { get, post } from "./http.js";

const BASE = process.env.NEXT_PUBLIC_API_URL || "";

export const api = async (method, path, body) => {
  const url = `${BASE}${path}`;
  if (method === "GET") return get(url);
  if (method === "POST") return post(url, body);
  throw new Error("Unsupported method");
};

// Rooms
export async function createRoom(input) {
  return api("POST", "/api/rooms", input);
}
export async function getOpenRooms() {
  return api("GET", "/api/rooms/open");
}
export async function getRecentRooms() {
  return api("GET", "/api/rooms/recent");
}
export async function getRoom(roomId) {
  return api("GET", `/api/rooms/${encodeURIComponent(roomId)}`);
}
