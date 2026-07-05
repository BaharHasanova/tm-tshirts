import { useMemo, useState } from "react";
import Navbar from "./components/Navbar.jsx";
import CollectionTabs from "./components/CollectionTabs.jsx";
import ProductCard from "./components/ProductCard.jsx";
import ProductModal from "./components/ProductModal.jsx";
import TShirtVisual from "./components/TShirtVisual.jsx";
import { collections, products } from "./data/products.js";

const techPhrases = [
  "Deploy Your Dreams",
  "404: Normal Life Not Found",
  "Cloud Native Soul",
  "Debugging My Destiny"
];

export default function App() {
  const [activeCollection, setActiveCollection] = useState("turkmen");
  const [selectedProduct, setSelectedProduct] = useState(null);

  const visibleProducts = useMemo(
    () => products.filter((product) => product.collection === activeCollection),
    [activeCollection]
  );

  const featuredHeritage = products.find((product) => product.id === "map-girl");
  const featuredTech = products.find((product) => product.id === "deploy-your-dreams");

  return (
    <div className="min-h-screen overflow-hidden bg-[#f9f5ed] text-ink">
      <Navbar />

      <main>
        <Hero onSelectCollection={setActiveCollection} />

        <section id="collections" className="bg-[#f9f5ed] px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <div className="mx-auto max-w-7xl">
            <div className="mx-auto max-w-3xl text-center">
              <span className="inline-flex rounded-full bg-carpet/10 px-4 py-2 text-xs font-black uppercase tracking-[0.24em] text-carpet">
                New Drop
              </span>
              <h2 className="mt-5 text-4xl font-black tracking-tight text-ink sm:text-6xl">
                Two identities, one oversized canvas.
              </h2>
              <p className="mt-5 text-lg leading-8 text-ink/62">
                Switch between heritage-rich graphics and clean tech-inspired pieces. Every design is built to feel personal before it feels like product.
              </p>
            </div>

            <div className="mt-12">
              <CollectionTabs
                collections={collections}
                activeCollection={activeCollection}
                onChange={setActiveCollection}
              />
            </div>

            <div className="mt-12 grid gap-6 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
              {visibleProducts.map((product) => (
                <ProductCard key={product.id} product={product} onView={setSelectedProduct} />
              ))}
            </div>
          </div>
        </section>

        <FeaturedHeritage product={featuredHeritage} onView={setSelectedProduct} />
        <TechFeature product={featuredTech} onView={setSelectedProduct} />
        <BrandStory />
      </main>

      <Footer />
      <ProductModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />
    </div>
  );
}

function Hero({ onSelectCollection }) {
  const heroProducts = [
    products.find((product) => product.id === "yadadym") ?? products.find((product) => product.collection === "turkmen"),
    products.find((product) => product.id === "deploy-your-dreams") ?? products.find((product) => product.collection === "tech")
  ];

  return (
    <section id="home" className="noise relative min-h-screen overflow-hidden bg-[#120f0f] px-4 pb-16 pt-32 text-white sm:px-6 lg:px-8 lg:pt-36">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_22%_18%,rgba(201,59,47,.42),transparent_30%),radial-gradient(circle_at_78%_16%,rgba(51,214,255,.28),transparent_28%),linear-gradient(135deg,rgba(246,239,228,.12),transparent_45%)]" />
      <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#f9f5ed] to-transparent" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1fr_.86fr]">
        <div className="max-w-4xl">
          <div className="inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-black uppercase tracking-[0.24em] text-white/78 backdrop-blur">
            <span className="h-2 w-2 rounded-full bg-terminal shadow-[0_0_18px_rgba(98,255,136,.9)]" />
            Coming Soon
          </div>
          <h1 className="mt-8 max-w-5xl text-balance text-5xl font-black tracking-tight sm:text-7xl lg:text-8xl">
            Wear Your Heritage. Code Your Future.
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-white/72 sm:text-xl">
            Oversized T-shirts inspired by Turkmen cultural memory and modern tech identity, made for people who carry both roots and ambition.
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <a
              href="#collections"
              className="rounded-full bg-white px-7 py-4 text-center text-sm font-black text-ink shadow-2xl transition hover:-translate-y-1 hover:bg-bone"
            >
              Explore Designs
            </a>
            <a
              href="#collections"
              onClick={() => onSelectCollection("tech")}
              className="rounded-full border border-white/24 bg-white/8 px-7 py-4 text-center text-sm font-black text-white backdrop-blur transition hover:-translate-y-1 hover:bg-white hover:text-ink"
            >
              View Collections
            </a>
          </div>
        </div>

        <div className="relative min-h-[520px] lg:min-h-[650px]">
          <div className="absolute left-0 top-8 w-[64%] max-w-[360px] overflow-hidden rounded-[34px] bg-white shadow-redglow animate-float">
            <div className="aspect-[4/5]">
              <TShirtVisual product={heroProducts[0]} />
            </div>
            <div className="p-5 text-ink">
              <p className="text-xs font-black uppercase tracking-[0.22em] text-carpet">Heritage Drop</p>
              <p className="mt-1 text-xl font-black">{heroProducts[0].name}</p>
            </div>
          </div>
          <div className="absolute bottom-8 right-0 w-[66%] max-w-[380px] overflow-hidden rounded-[34px] bg-[#111216] shadow-glow animate-float-slow">
            <div className="aspect-[4/5]">
              <TShirtVisual product={heroProducts[1]} />
            </div>
            <div className="p-5 text-white">
              <p className="text-xs font-black uppercase tracking-[0.22em] text-voltage">Tech Drop</p>
              <p className="mt-1 text-xl font-black">{heroProducts[1].name}</p>
            </div>
          </div>
          <div className="absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/18 bg-white/10 px-6 py-4 text-sm font-black uppercase tracking-[0.22em] text-white shadow-2xl backdrop-blur md:block">
            Culture x Code
          </div>
        </div>
      </div>
    </section>
  );
}

function FeaturedHeritage({ product, onView }) {
  return (
    <section className="bg-white px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[1.05fr_.95fr]">
        <div className="relative overflow-hidden rounded-[38px] bg-bone shadow-redglow">
          <div className="absolute left-6 top-6 z-10 rounded-full bg-white/88 px-4 py-2 text-xs font-black uppercase tracking-[0.22em] text-carpet backdrop-blur">
            Featured Heritage
          </div>
          <div className="aspect-[4/5] lg:aspect-[5/4]">
            <TShirtVisual product={product} />
          </div>
        </div>
        <div className="lg:pl-8">
          <span className="text-xs font-black uppercase tracking-[0.24em] text-carpet">Turkmen Culture Collection</span>
          <h2 className="mt-4 text-4xl font-black tracking-tight text-ink sm:text-6xl">
            Streetwear with memory in the thread.
          </h2>
          <p className="mt-6 text-lg leading-9 text-ink/64">
            This collection treats heritage as something alive: patterns that move through cities, reds that feel ceremonial, and details that turn identity into a daily ritual.
          </p>
          <p className="mt-4 text-lg leading-9 text-ink/64">
            The oversized fit keeps it modern, while the visual language stays warm, rooted, and unmistakably personal.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href="#collections" className="rounded-full bg-carpet px-7 py-4 text-center text-sm font-black text-white shadow-redglow transition hover:-translate-y-1 hover:bg-ink">
              See the Collection
            </a>
            <button
              type="button"
              onClick={() => onView(product)}
              className="rounded-full border border-ink/12 bg-white px-7 py-4 text-sm font-black text-ink transition hover:-translate-y-1 hover:border-ink hover:bg-ink hover:text-white"
            >
              View Details
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

function TechFeature({ product, onView }) {
  return (
    <section className="noise relative overflow-hidden bg-[#0d0f14] px-4 py-20 text-white sm:px-6 lg:px-8 lg:py-28">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_16%,rgba(51,214,255,.28),transparent_26%),radial-gradient(circle_at_16%_80%,rgba(109,93,252,.22),transparent_28%)]" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[.95fr_1.05fr]">
        <div>
          <span className="text-xs font-black uppercase tracking-[0.24em] text-terminal">Tech / IT Collection</span>
          <h2 className="mt-4 text-4xl font-black tracking-tight sm:text-6xl">
            Built for people who ship ideas and debug destiny.
          </h2>
          <p className="mt-6 text-lg leading-9 text-white/64">
            Clean, sharp, and developer-friendly without losing fashion energy. These designs speak in commits, cloud dreams, caffeine, and chaos.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            {techPhrases.map((phrase) => (
              <span key={phrase} className="rounded-full border border-white/12 bg-white/8 px-4 py-2 text-sm font-bold text-white/74 backdrop-blur">
                {phrase}
              </span>
            ))}
          </div>
          <button
            type="button"
            onClick={() => onView(product)}
            className="mt-9 rounded-full bg-white px-7 py-4 text-sm font-black text-ink shadow-glow transition hover:-translate-y-1 hover:bg-terminal"
          >
            View Tech Feature
          </button>
        </div>
        <div className="relative overflow-hidden rounded-[38px] border border-white/10 bg-white/5 shadow-glow">
          <div className="absolute right-6 top-6 z-10 rounded-full bg-black/60 px-4 py-2 text-xs font-black uppercase tracking-[0.22em] text-voltage backdrop-blur">
            Developer Drop
          </div>
          <div className="aspect-[4/5] lg:aspect-[5/4]">
            <TShirtVisual product={product} />
          </div>
        </div>
      </div>
    </section>
  );
}

function BrandStory() {
  return (
    <section id="story" className="bg-[#f9f5ed] px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-8 lg:grid-cols-[.8fr_1.2fr]">
          <div>
            <span className="text-xs font-black uppercase tracking-[0.24em] text-carpet">Brand Story</span>
            <h2 className="mt-4 text-4xl font-black tracking-tight text-ink sm:text-6xl">
              Culture carried forward.
            </h2>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="rounded-[32px] bg-white p-7 shadow-sm">
              <p className="text-lg leading-8 text-ink/68">
                Culture Future is a creative T-shirt concept combining Turkmen cultural identity, modern fashion, and tech-inspired self-expression.
              </p>
            </div>
            <div className="rounded-[32px] bg-ink p-7 text-white shadow-soft">
              <p className="text-lg leading-8 text-white/72">
                The brand is for people who are not choosing between where they come from and where they are going. They wear both.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer id="footer" className="bg-ink px-4 py-12 text-white sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-2xl font-black tracking-tight">Culture Future Studio</p>
          <p className="mt-3 max-w-xl text-sm leading-6 text-white/58">
            Designed for people who carry culture and future together.
          </p>
        </div>
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
          <div className="flex gap-2">
            {["IG", "TT", "X"].map((item) => (
              <a
                key={item}
                href="#home"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/14 text-sm font-black text-white/70 transition hover:border-white hover:bg-white hover:text-ink"
              >
                {item}
              </a>
            ))}
          </div>
          <nav className="flex flex-wrap gap-4 text-sm font-bold text-white/58">
            <a href="#home" className="hover:text-white">Home</a>
            <a href="#collections" className="hover:text-white">Collections</a>
            <a href="#story" className="hover:text-white">About</a>
            <a href="#footer" className="hover:text-white">Contact</a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
