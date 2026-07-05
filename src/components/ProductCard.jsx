import TShirtVisual from "./TShirtVisual.jsx";

export default function ProductCard({ product, onView }) {
  return (
    <article data-product-id={product.id} className="group overflow-hidden rounded-[32px] border border-ink/10 bg-white shadow-sm transition duration-500 hover:-translate-y-2 hover:shadow-soft">
      <div className="relative aspect-[4/5] overflow-hidden bg-bone">
        <TShirtVisual
          product={product}
          imgClassName="transition duration-700 group-hover:scale-110"
        />
        <div className="absolute left-4 top-4 rounded-full bg-white/86 px-3 py-1 text-xs font-black uppercase tracking-[0.16em] text-ink shadow-sm backdrop-blur">
          {product.tag}
        </div>
      </div>

      <div className="space-y-5 p-5 sm:p-6">
        <div>
          <h3 className="text-xl font-black tracking-tight text-ink">{product.name}</h3>
          <p className="mt-2 min-h-[48px] text-sm leading-6 text-ink/62">{product.description}</p>
        </div>

        <div className="flex items-center justify-between gap-4">
          <div className="flex -space-x-2">
            {product.colors.map((color) => (
              <span
                key={color}
                title={color}
                className="h-7 w-7 rounded-full border-2 border-white shadow-sm"
                style={{ background: colorToPaint(color) }}
              />
            ))}
          </div>
          <span className="text-xs font-black uppercase tracking-[0.2em] text-ink/40">Oversized</span>
        </div>

        <button
          type="button"
          onClick={() => onView(product)}
          className="w-full rounded-full bg-ink px-5 py-3 text-sm font-black text-white transition hover:bg-carpet focus:outline-none focus:ring-4 focus:ring-carpet/20"
        >
          View Details
        </button>
      </div>
    </article>
  );
}

function colorToPaint(color) {
  const palette = {
    "Carpet Red": "#8f1f24",
    "Warm Sand": "#e8d1ad",
    "Ink Black": "#111111",
    Bone: "#f6efe4",
    Gold: "#d7a846",
    "Deep Green": "#183f32",
    Saffron: "#d7a846",
    "Warm Beige": "#eadbc2",
    Pine: "#183f32",
    White: "#ffffff",
    Navy: "#17233f",
    "Shark Grey": "#596168",
    Mustard: "#d6a12f",
    Cream: "#f2e5cf",
    Charcoal: "#242428",
    Sand: "#d9bf91",
    Black: "#050505",
    "Electric Blue": "#33d6ff",
    Silver: "#cbd2da",
    "Neon Green": "#62ff88",
    Purple: "#6d5dfc",
    Violet: "#6d5dfc"
  };

  return palette[color] ?? "#cccccc";
}
