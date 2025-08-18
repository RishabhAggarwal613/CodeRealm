/**
 * Small WebRTC helpers.
 */
import { getIceServers } from "./turn.js";

export async function createPeerConnection() {
  const iceServers = await getIceServers();
  return new RTCPeerConnection({ iceServers });
}

export async function attachLocalAudio(pc) {
  const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
  stream.getTracks().forEach((t) => pc.addTrack(t, stream));
  return stream;
}

export async function makeOffer(pc) {
  const offer = await pc.createOffer();
  await pc.setLocalDescription(offer);
  return offer;
}

export async function acceptOffer(pc, offer) {
  await pc.setRemoteDescription(offer);
  const answer = await pc.createAnswer();
  await pc.setLocalDescription(answer);
  return answer;
}

export async function acceptAnswer(pc, answer) {
  await pc.setRemoteDescription(answer);
}

export async function addRemoteIce(pc, candidate) {
  if (candidate) await pc.addIceCandidate(candidate);
}
