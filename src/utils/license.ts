export type LicenseFile = {
  version: number;
  active: boolean;
  message?: string;
  pin_sha256: string;
  expires_at?: string; // ISO
  allow_offline_days?: number; // default 7
  grace_days?: number; // default 0-3
};

export type CachedLicense = {
  lastSeenAt: string; // ISO
  file: LicenseFile;
  granted?: {
    at: string; // ISO
  };
};

export type LockReason = "expired" | "inactive" | "pin-required";

const now = () => new Date();
const addDays = (d: Date, n: number) => new Date(d.getTime() + n * 864e5);

export async function fetchLicense(url: string): Promise<LicenseFile> {
  const r = await fetch(url, { cache: "no-store" }); // prefer fresh
  if (!r.ok) throw new Error("license fetch failed");
  return r.json();
}

export function loadCached(lsKey: string): CachedLicense | null {
  const s = localStorage.getItem(lsKey);
  if (!s) return null;
  try {
    return JSON.parse(s);
  } catch {
    return null;
  }
}

export function saveCached(lsKey: string, data: CachedLicense) {
  localStorage.setItem(lsKey, JSON.stringify(data));
}

export function shouldLock(lic: CachedLicense): {
  locked: boolean;
  reason?: "expired" | "inactive" | "pin-required";
} {
  const file = lic.file;
  const nowT = now();

  // 1) Hard stop by expiry (works offline)
  const exp = file.expires_at ? new Date(file.expires_at) : null;
  const graceDays = file.grace_days ?? 0;
  const hardStop = exp ? addDays(exp, graceDays) : null;
  if (hardStop && nowT > hardStop) {
    return { locked: true, reason: "expired" };
  }

  const hasPin = !!file.pin_sha256;
  const hasGrant = !!lic.granted;

  // 2) Inactive lifecycle
  //    If inactive + PIN set => ask for PIN (lets you unlock immediately after payment).
  //    If inactive + no PIN => hard lock.
  if (file.active === false) {
    if (hasPin) {
      if (!hasGrant) return { locked: true, reason: "pin-required" };
      return { locked: false };
    }
    return { locked: true, reason: "inactive" };
  }

  // 3) Active lifecycle
  //    If a startup PIN is configured for this client and hasn't been entered, ask for it once.
  if (hasPin && !hasGrant) {
    return { locked: true, reason: "pin-required" };
  }

  // 4) Otherwise unlocked; no weekly re-check.
  return { locked: false };
}

export async function sha256Hex(s: string) {
  const enc = new TextEncoder().encode(s);
  const buf = await crypto.subtle.digest("SHA-256", enc);
  return [...new Uint8Array(buf)]
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}
