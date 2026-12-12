// Persistence adapter for HCX.
// Currently uses browser localStorage for zero-config local execution.

const STORAGE_KEY = 'hcx_nimbus_retail_state_v1';

export function isFirestoreSdkActive() {
  return false; // Firestore client SDK not bundled in local hackathon build
}

export function loadPersistedState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export function savePersistedState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota issues in restricted browsers
  }
}

export function clearPersistedState() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore
  }
}
