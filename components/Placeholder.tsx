// Stand-in for imagery/logos that haven't been supplied yet.
export default function Placeholder({
  label,
  className = "",
  tone = "light",
}: {
  label: string;
  className?: string;
  tone?: "light" | "dark";
}) {
  const bg =
    tone === "dark"
      ? "bg-[repeating-linear-gradient(135deg,#1a1a18_0_10px,#222220_10px_20px)] text-white/40"
      : "bg-[repeating-linear-gradient(135deg,#e4e1d8_0_10px,#dbd8ce_10px_20px)] text-black/40";
  return (
    <div
      role="img"
      aria-label={label}
      className={`flex items-center justify-center ${bg} ${className}`}
    >
      <span className="label px-3 text-center">{label}</span>
    </div>
  );
}
