export default function CollectionTabs({ collections, activeCollection, onChange }) {
  return (
    <div className="mx-auto grid max-w-2xl grid-cols-2 gap-2 rounded-[26px] border border-ink/10 bg-white p-2 shadow-soft">
      {collections.map((collection) => {
        const active = activeCollection === collection.id;
        return (
          <button
            key={collection.id}
            type="button"
            onClick={() => onChange(collection.id)}
            className={`rounded-[20px] px-4 py-4 text-left transition duration-300 sm:px-6 ${
              active
                ? "bg-ink text-white shadow-lg"
                : "bg-transparent text-ink/55 hover:bg-ink/5 hover:text-ink"
            }`}
          >
            <span className="block text-xs font-black uppercase tracking-[0.22em] opacity-70">
              {collection.shortLabel}
            </span>
            <span className="mt-1 block text-base font-black sm:text-lg">{collection.label}</span>
          </button>
        );
      })}
    </div>
  );
}
