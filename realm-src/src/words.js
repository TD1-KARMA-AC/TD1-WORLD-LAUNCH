// Only to decide, before posting, whether to offer the Calm Window. The server sorts posts itself.
const FEELING = ['feel', 'overwhelm', 'anxious', 'sad', 'angry', 'lonely', 'depress', 'hurt', 'stress', 'scared', 'afraid', 'cry', 'heartbroken', 'ashamed', 'hopeless', 'worthless'];
const DISTRESS = ['suicide', 'suicidal', 'self-harm', 'self harm', 'kill myself', 'end it all', "can't go on", 'cant go on', 'want to die', 'no reason to live'];

export const hasDistress = (t) => DISTRESS.some((k) => t.toLowerCase().includes(k));
export const isHeavy = (t) => hasDistress(t) || FEELING.filter((k) => t.toLowerCase().includes(k)).length >= 1;

export function ago(at) {
  const s = Math.max(0, (Date.now() - at) / 1000);
  if (s < 60) return 'just now';
  if (s < 3600) return `${Math.floor(s / 60)}m ago`;
  if (s < 86400) return `${Math.floor(s / 3600)}h ago`;
  if (s < 604800) return `${Math.floor(s / 86400)}d ago`;
  return new Date(at).toLocaleDateString();
}

export const buzz = (ms = 8) => { try { navigator.vibrate?.(ms); } catch { /* no haptics */ } };
