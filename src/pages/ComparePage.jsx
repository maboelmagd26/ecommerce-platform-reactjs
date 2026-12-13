import { useState, useEffect } from "react";
import { getProducts } from "../features/products/services/productService";
import useCompareStore from "../features/compare/hooks/useCompareStore";

export default function ComparePage() {
  const [products, setProducts] = useState([]);
  const compareList = useCompareStore((s) => s.cmpIdsList);
  const setProductAtStore = useCompareStore((s) => s.setProductAtIndex);
  const swapCompare = useCompareStore((s) => s.swapCompare);
  const clearCompare = useCompareStore((s) => s.clearCompare);

  useEffect(() => {
    async function load() {
      const allProducts = await getProducts();
      setProducts(allProducts);
    }
    load();
  }, []);

  // Comparison logic not implemented — student task
  const productA = products.find((p) => p.id === Number(compareList[0]));
  console.log(productA);
  const productB = products.find((p) => p.id === Number(compareList[1]));

  const comparisonFields = [
    {
      label: "Price",
      key: "price",
      format: (v) => `$${v?.toFixed(2) || "—"}`,
      better: "low",
    },
    {
      label: "Category",
      key: "category",
      format: (v) => v || "—",
      better: null,
    },
    {
      label: "Rating",
      key: "rating",
      format: (v) => (v ? `${v} / 5` : "—"),
      better: "high",
    },
    {
      label: "Stock",
      key: "stock",
      format: (v) => (v != null ? `${v} units` : "—"),
      better: "high",
    },
  ];

  function getWinner(field, prodA, prodB) {
    // edge cases : field.better, prodA, prodB
    if (!field.better || !prodA || !prodB) return null;
    const valA = prodA[field.key];
    const valB = prodB[field.key];
    if (!valA || !valB) return null;
    if (field.better === "low") {
      return valA < valB ? "A" : "B";
    }
    if (field.better === "high") {
      return valA > valB ? "A" : "B";
    }

    return null;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Compare Products</h1>
        <p className="text-gray-500 mt-1">
          Select two products to compare them side by side
        </p>
      </div>

      {/* Product Selectors */}
      <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] items-end gap-4 mb-10">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Product A
          </label>
          <select
            value={compareList[0] ?? ""}
            onChange={(e) => {
              const val = e.target.value ? Number(e.target.value) : null;
              setProductAtStore(val, 0);
            }}
            className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 bg-white"
          >
            <option value="">Select a product...</option>
            {products.map((p) => (
              <option
                key={p.id}
                value={p.id}
                disabled={compareList.includes(p.id)}
                className="disabled:text-accent-600 disabled:bg-red-100 disabled:cursor-not-allowed"
              >
                {p.title}
                {p.id === Number(compareList[1]) ? " (Selected In B)" : ""}
              </option>
            ))}
          </select>
        </div>

        <button
          type="button"
          onClick={swapCompare}
          disabled={!productA || !productB}
          title="Swap products"
          aria-label="Swap products"
          className="mx-auto h-11.5 px-3.5 inline-flex items-center justify-center gap-2 border border-gray-200 rounded-xl bg-white text-gray-600 hover:text-primary-600 hover:border-primary-300 hover:bg-primary-50 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-white disabled:hover:text-gray-600 disabled:hover:border-gray-200 transition-all cursor-pointer"
        >
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4"
            />
          </svg>
          <span className="md:hidden text-sm font-medium">Swap Products</span>
        </button>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Product B
          </label>
          <select
            value={compareList[1] ?? ""}
            onChange={(e) => {
              const value = e.target.value ? Number(e.target.value) : null;
              setProductAtStore(value, 1);
            }}
            className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 bg-white"
          >
            <option value="">Select a product...</option>
            {products.map((p) => (
              <option
                key={p.id}
                value={p.id}
                disabled={compareList.includes(p.id)}
                className="disabled:text-accent-600 disabled:bg-red-100 disabled:cursor-not-allowed"
              >
                {p.title}
                {p.id === Number(compareList[0]) ? " (Selected In A)" : ""}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Comparison Table */}
      {productA || productB ? (
        <>
          <div className="flex justify-end mb-3">
            <button
              type="button"
              onClick={clearCompare}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-medium text-red-500 hover:text-red-600 hover:bg-red-50 border border-gray-200 hover:border-red-200 rounded-xl bg-white transition-all cursor-pointer"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                />
              </svg>
              <span>Clear Compare</span>
            </button>
          </div>
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            {/* Product Headers */}
            <div className="grid grid-cols-3 border-b border-gray-100">
              <div className="p-4 bg-gray-50 font-medium text-sm text-gray-500">
                Feature
              </div>
              <div className="p-4 text-center border-l border-gray-100">
                {productA ? (
                  <div>
                    <img
                      src={productA.thumbnail}
                      alt={productA.title}
                      className="w-20 h-20 object-cover rounded-xl mx-auto mb-2"
                    />
                    <p className="text-sm font-semibold text-gray-800 line-clamp-2">
                      {productA.title}
                    </p>
                  </div>
                ) : (
                  <p className="text-sm text-gray-400 py-8">Select Product A</p>
                )}
              </div>
              <div className="p-4 text-center border-l border-gray-100">
                {productB ? (
                  <div>
                    <img
                      src={productB.thumbnail}
                      alt={productB.title}
                      className="w-20 h-20 object-cover rounded-xl mx-auto mb-2"
                    />
                    <p className="text-sm font-semibold text-gray-800 line-clamp-2">
                      {productB.title}
                    </p>
                  </div>
                ) : (
                  <p className="text-sm text-gray-400 py-8">Select Product B</p>
                )}
              </div>
            </div>

            {/* Comparison Rows */}
            {comparisonFields.map((field) => {
              const winner = getWinner(field, productA, productB);
              return (
                <div
                  key={field.key}
                  className="grid grid-cols-3 border-b border-gray-50 last:border-0"
                >
                  <div className="p-4 bg-gray-50 text-sm font-medium text-gray-600">
                    {field.label}
                  </div>
                  <div
                    className={`p-4 text-center text-sm text-gray-800 border-l border-gray-100 ${winner === "A" && "bg-green-600"}`}
                  >
                    {productA ? field.format(productA[field.key]) : "—"}
                    {winner === "A" && (
                      <span className="ml-1.5 text-xs">✔️</span>
                    )}
                  </div>
                  <div
                    className={`p-4 text-center text-sm text-gray-800 border-l border-gray-100 ${winner === "B" && "bg-green-600"}`}
                  >
                    {productB ? field.format(productB[field.key]) : "—"}
                    {winner === "B" && (
                      <span className="ml-1.5 text-xs">✔️</span>
                    )}
                  </div>
                </div>
              );
            })}

            {/* Description */}
            <div className="grid grid-cols-3 border-t border-gray-100">
              <div className="p-4 bg-gray-50 text-sm font-medium text-gray-600">
                Description
              </div>
              <div className="p-4 text-sm text-gray-600 border-l border-gray-100 leading-relaxed">
                {productA?.description || "—"}
              </div>
              <div className="p-4 text-sm text-gray-600 border-l border-gray-100 leading-relaxed">
                {productB?.description || "—"}
              </div>
            </div>
          </div>
        </>
      ) : (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-16 text-center">
          <svg
            className="w-20 h-20 text-gray-200 mx-auto mb-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1}
              d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3"
            />
          </svg>
          <h3 className="text-lg font-semibold text-gray-700 mb-2">
            Select Products to Compare
          </h3>
          <p className="text-gray-400 text-sm max-w-sm mx-auto">
            Choose two products from the dropdowns above to see a detailed
            side-by-side comparison.
          </p>
        </div>
      )}
    </div>
  );
}
