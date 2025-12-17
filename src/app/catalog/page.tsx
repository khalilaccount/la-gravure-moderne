"use client";

import { useState } from "react";
import { products } from "../../../data/products";
import SidebarFilters from "../../components/catalog/SidebarFilters";
import ProductGrid from "@/components/catalog/ProductGrid";

export default function CatalogPage() {
  const [category, setCategory] = useState<string>("all");
  const [subcategory, setSubcategory] = useState<string | null>(null);
  const [maxPrice, setMaxPrice] = useState<number>(100);

  const filteredProducts = products.filter((product) => {
    const categoryMatch = category === "all" || product.category === category;

    const subcategoryMatch =
      !subcategory || product.subcategory === subcategory;

    const priceMatch = product.price <= maxPrice;

    return categoryMatch && subcategoryMatch && priceMatch;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-8">Catalogue des produits</h1>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Sidebar */}
        <SidebarFilters
          products={products}
          category={category}
          setCategory={setCategory}
          subcategory={subcategory}
          setSubcategory={setSubcategory}
          maxPrice={maxPrice}
          setMaxPrice={setMaxPrice}
        />

        {/* Products */}
        <ProductGrid products={filteredProducts} />
      </div>
    </div>
  );
}
