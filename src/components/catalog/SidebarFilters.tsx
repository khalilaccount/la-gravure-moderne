import { Product } from "../../../data/products";

interface Props {
  products: Product[];
  category: string;
  setCategory: (value: string) => void;
  subcategory: string | null;
  setSubcategory: (value: string | null) => void;
  maxPrice: number;
  setMaxPrice: (value: number) => void;
}

export default function SidebarFilters({
  products,
  category,
  setCategory,
  subcategory,
  setSubcategory,
  maxPrice,
  setMaxPrice,
}: Props) {
  const categories = Array.from(new Set(products.map((p) => p.category)));

  const subcategories = Array.from(
    new Set(
      products
        .filter((p) => p.category === category)
        .map((p) => p.subcategory)
        .filter(Boolean)
    )
  );

  return (
    <aside className="lg:w-1/4 bg-white border rounded-lg p-6 space-y-6">
      {/* Categories */}
      <div>
        <h3 className="font-semibold mb-3">Catégories</h3>
        <button onClick={() => setCategory("all")}>Tous les produits</button>

        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => {
              setCategory(cat);
              setSubcategory(null);
            }}
            className={`block mt-2 ${
              category === cat ? "font-bold text-emerald-600" : ""
            }`}
          >
            {cat.replace("-", " ")}
          </button>
        ))}
      </div>

      {/* Subcategories */}
      {subcategory && subcategories.length > 0 && (
        <div>
          <h3 className="font-semibold mb-3">Types</h3>
          {subcategories.map((sub) => (
            <button
              key={sub}
              onClick={() => setSubcategory(sub)}
              className="block mt-2 text-sm"
            >
              {sub}
            </button>
          ))}
        </div>
      )}

      {/* Price */}
      <div>
        <h3 className="font-semibold mb-3">Prix max (DT)</h3>
        <input
          type="range"
          min={0}
          max={100}
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
        />
        <p>{maxPrice} DT</p>
      </div>
    </aside>
  );
}
