import { useState } from "react";

export default function LicenseGate({
  show,
  message,
  onSubmit,
}: {
  show: boolean;
  message?: string;
  onSubmit: (pin: string) => Promise<string | null>; // return error string or null
}) {
  const [pin, setPin] = useState("");
  const [err, setErr] = useState<string | null>(null);
  if (!show) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-6">
      <div className="w-full max-w-sm rounded-2xl border border-white/10 bg-[#0B0B0E] p-5">
        <div className="mb-3 text-lg font-semibold text-white">
          Enter Access PIN
        </div>
        <p className="mb-4 text-sm text-white/70">
          {message || "This demo requires a PIN."}
        </p>
        <input
          type="password"
          inputMode="numeric"
          placeholder="••••••"
          className="w-full rounded-xl border border-white/10 bg-white/10 px-3 py-2 text-white outline-none focus:ring-2 focus:ring-white/30"
          value={pin}
          onChange={(e) => setPin(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") submit();
          }}
        />
        {err && <div className="mt-2 text-xs text-red-300">{err}</div>}
        <button
          className="mt-4 w-full rounded-xl bg-white px-3 py-2 text-sm font-medium text-black"
          onClick={submit}
        >
          Unlock
        </button>
      </div>
    </div>
  );

  async function submit() {
    const e = await onSubmit(pin);
    setErr(e);
    if (!e) setPin("");
  }
}
