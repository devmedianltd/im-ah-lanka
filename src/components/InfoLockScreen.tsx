export default function InfoLockScreen({
  title,
  body,
}: {
  title: string;
  body: string;
}) {
  return (
    <div className="fixed inset-0 z-[100] grid place-items-center bg-black/70 p-6">
      <div className="max-w-sm rounded-2xl border border-white/10 bg-[#0B0B0E] p-5 text-white">
        <div className="mb-2 text-lg font-semibold">{title}</div>
        <p className="mb-4 text-white/70 text-sm">{body}</p>
      </div>
    </div>
  );
}
