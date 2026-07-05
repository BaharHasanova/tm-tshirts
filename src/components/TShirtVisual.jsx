import { useState } from "react";

const accentStyles = {
  heritage: {
    bg: "from-carpet via-ember to-saffron",
    print: "bg-[linear-gradient(135deg,#8f1f24,#d7a846,#183f32)]"
  },
  gold: {
    bg: "from-bone via-saffron to-white",
    print: "bg-[linear-gradient(135deg,#d7a846,#8f1f24)]"
  },
  green: {
    bg: "from-pine via-carpet to-saffron",
    print: "bg-[linear-gradient(135deg,#183f32,#62ff88,#d7a846)]"
  },
  sand: {
    bg: "from-bone via-[#ead5b7] to-[#ffffff]",
    print: "bg-[linear-gradient(135deg,#c93b2f,#d7a846,#183f32)]"
  },
  red: {
    bg: "from-carpet via-[#431016] to-ink",
    print: "bg-[linear-gradient(135deg,#c93b2f,#d7a846)]"
  },
  blue: {
    bg: "from-ink via-[#102233] to-voltage",
    print: "bg-[linear-gradient(135deg,#33d6ff,#62ff88)]"
  },
  violet: {
    bg: "from-ink via-[#211641] to-violet",
    print: "bg-[linear-gradient(135deg,#6d5dfc,#33d6ff,#62ff88)]"
  },
  silver: {
    bg: "from-[#d9dde2] via-white to-[#8e99a5]",
    print: "bg-[linear-gradient(135deg,#111111,#33d6ff)]"
  }
};

export default function TShirtVisual({ product, className = "", imgClassName = "" }) {
  const [hasImageError, setHasImageError] = useState(false);
  const style = accentStyles[product.accent] ?? accentStyles.heritage;

  if (product.image && !hasImageError) {
    return (
      <img
        src={product.image}
        alt={`${product.name} oversized T-shirt mockup`}
        onError={() => setHasImageError(true)}
        className={`h-full w-full object-cover ${imgClassName}`}
      />
    );
  }

  return (
    <div className={`relative flex h-full min-h-[260px] items-center justify-center overflow-hidden bg-gradient-to-br ${style.bg} ${className}`}>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_28%_24%,rgba(255,255,255,.34),transparent_28%),radial-gradient(circle_at_78%_76%,rgba(255,255,255,.16),transparent_28%)]" />
      <div className="absolute left-6 top-8 h-24 w-24 rounded-full bg-white/16 blur-2xl" />
      <div className="relative h-[76%] w-[62%] min-w-[190px] max-w-[340px] drop-shadow-2xl">
        <div className="absolute left-1/2 top-0 h-[18%] w-[28%] -translate-x-1/2 rounded-b-[999px] border-x-[14px] border-b-[12px] border-white/30 bg-black/10" />
        <div className="absolute left-[-22%] top-[15%] h-[28%] w-[34%] -rotate-[18deg] rounded-[32px] bg-white shadow-xl" />
        <div className="absolute right-[-22%] top-[15%] h-[28%] w-[34%] rotate-[18deg] rounded-[32px] bg-white shadow-xl" />
        <div className="absolute inset-x-[7%] top-[8%] h-[88%] rounded-[38px_38px_28px_28px] bg-white shadow-2xl" />
        <div className="absolute left-1/2 top-[35%] h-28 w-28 -translate-x-1/2 rounded-[30px] bg-ink/5 p-3">
          <div className={`h-full w-full rounded-[22px] ${style.print} opacity-95 shadow-inner`} />
        </div>
        <div className="absolute left-1/2 top-[24%] -translate-x-1/2 whitespace-nowrap rounded-full bg-ink px-4 py-1.5 text-[10px] font-black uppercase tracking-[0.24em] text-white">
          Oversized
        </div>
      </div>
    </div>
  );
}
