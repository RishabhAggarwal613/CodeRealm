/**
 * Create a Yjs doc + websocket provider for a room.
 */
import * as Y from "yjs";
import { WebsocketProvider } from "y-websocket";

export function createYClient(roomId) {
  if (!roomId) throw new Error("roomId required");
  const url = process.env.NEXT_PUBLIC_YWS_URL || "wss://yjs.yjs.dev";
  const doc = new Y.Doc();
  const provider = new WebsocketProvider(url, roomId, doc, { connect: true });
  const awareness = provider.awareness;
  return { doc, provider, awareness };
}
