import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import useProducts from "../Hooks/useProducts";
import ProductCard from "../components/ProductCard";
import Pagination from "../components/Pagination";
import CategoryFilter from "../components/CategoryFilter";
import "./products.css";

// Sentinel for "no active category".
const ALL_CATEGORIES = "All Categories";

// Convert the first letter of a value to uppercase.
function toLabel(value) {
  const text = String(value ?? "").trim();
  return text.charAt(0).toUpperCase() + text.slice(1);
}

// Convert values to lowercase and remove extra spaces.
function normalize(value) {
  return String(value ?? "").trim().toLowerCase();
}

// Available price range filter options.
const priceOptions = [
  { value: "all", label: "All prices" },
  { value: "under500", label: "Under ₹500" },
  { value: "500to1000", label: "₹500 - ₹1,000" },
  { value: "1000to2000", label: "₹1,000 - ₹2,000" },
  { value: "above2000", label: "Above ₹2,000" },
];

// Available minimum customer rating filter options.
const ratingOptions = [
  { value: "all", label: "All ratings" },
  { value: "4", label: "★★★★☆ 4 stars & above" },
  { value: "3", label: "★★★☆☆ 3 stars & above" },
  { value: "2", label: "★★☆☆☆ 2 stars & above" },
];

function Products() {
  // Uses module-level cache – /products.json is downloaded only once.
  const {
    data: fetchedProducts,
    loading,
    error,
  } = useProducts();

  const products = useMemo(
    () => (Array.isArray(fetchedProducts) ? fetchedProducts : []),
    [fetchedProducts]
  );

  // ── Dynamic category list ────────────────────────────────────────
  const categories = useMemo(() => {
    const firstSeen = new Map();

    products.forEach((product, index) => {
      const key = normalize(product.category);
      if (!key) return;

      const id = Number((product._id || product.id));
      const order = Number.isFinite(id) ? id : 1e9 + index;

      if (!firstSeen.has(key) || order < firstSeen.get(key)) {
        firstSeen.set(key, order);
      }
    });

    return [...firstSeen.entries()]
      .sort((a, b) => a[1] - b[1])
      .map(([key]) => toLabel(key));
  }, [products]);

  // ── URL search parameters ────────────────────────────────────────
  const [searchParams, setSearchParams] = useSearchParams();

  const searchText = (searchParams.get("search") || "").trim();
  const selectedProductId = searchParams.get("productId");
  const categoryFromURL = searchParams.get("category");

  // ── Filter and UI states ─────────────────────────────────────────
  const [selectedCategory, setSelectedCategory] = useState(
    categoryFromURL ? toLabel(categoryFromURL) : ALL_CATEGORIES
  );
  const [selectedSubcategory, setSelectedSubcategory] = useState("");
  const [priceRange, setPriceRange] = useState("all");
  const [minRating, setMinRating] = useState("all");
  const [saleOnly, setSaleOnly] = useState(false);
  const [sortBy, setSortBy] = useState("featured");
  const [currentPage, setCurrentPage] = useState(1);

  // Filter accordion states
  const [showSubcategories, setShowSubcategories] = useState(true);
  const [showPrice, setShowPrice] = useState(false);
  const [showRating, setShowRating] = useState(false);
  const [showFiltersOnMobile, setShowFiltersOnMobile] = useState(false);

  const productsPerPage = 4;

  // ── Sync category with URL ───────────────────────────────────────
  useEffect(() => {
    const category = searchParams.get("category");
    queueMicrotask(() => {
      setSelectedCategory(
        category ? toLabel(category) : ALL_CATEGORIES
      );
      setSelectedSubcategory("");
    });
  }, [searchParams]);

  // ── Dynamic subcategory list ─────────────────────────────────────
  const availableSubcategories = useMemo(() => {
    if (selectedCategory === ALL_CATEGORIES) return [];

    const names = new Set();

    products.forEach((product) => {
      if (normalize(product.category) !== normalize(selectedCategory))
        return;

      const name = String(product.subcategory ?? "").trim();
      if (name) names.add(name);
    });

    return [...names]
      .sort((a, b) => a.localeCompare(b))
      .map((name) => ({ name }));
  }, [products, selectedCategory]);

  // ── Filtering and sorting ────────────────────────────────────────
  const filteredProducts = useMemo(() => {
    let result = products.filter((product) => {
      if (selectedProductId !== null) {
        return String((product._id || product.id)) === selectedProductId;
      }

      const productName = product.title || product.name || "";

      const matchesSearch = [
        productName,
        product.category,
        product.subcategory,
      ].some((value) =>
        normalize(value).includes(normalize(searchText))
      );

      if (!matchesSearch) return false;

      if (
        selectedCategory !== ALL_CATEGORIES &&
        normalize(product.category) !== normalize(selectedCategory)
      ) {
        return false;
      }

      if (
        selectedSubcategory &&
        normalize(product.subcategory) !== normalize(selectedSubcategory)
      ) {
        return false;
      }

      const price = Number(product.price) || 0;

      if (priceRange === "under500" && price >= 500) return false;
      if (
        priceRange === "500to1000" &&
        (price < 500 || price > 1000)
      )
        return false;
      if (
        priceRange === "1000to2000" &&
        (price <= 1000 || price > 2000)
      )
        return false;
      if (priceRange === "above2000" && price <= 2000) return false;

      if (
        minRating !== "all" &&
        (Number(product.rating) || 0) < Number(minRating)
      ) {
        return false;
      }

      if (
        saleOnly &&
        normalize(product.badge) !== "sale" &&
        !(Number(product.originalPrice) > Number(product.price))
      ) {
        return false;
      }

      return true;
    });

    result = [...result];

    if (sortBy === "priceLow")
      result.sort((a, b) => Number(a.price) - Number(b.price));
    else if (sortBy === "priceHigh")
      result.sort((a, b) => Number(b.price) - Number(a.price));
    else if (sortBy === "rating")
      result.sort(
        (a, b) => (Number(b.rating) || 0) - (Number(a.rating) || 0)
      );
    else if (sortBy === "name")
      result.sort((a, b) =>
        String(a.title || a.name || "").localeCompare(
          String(b.title || b.name || "")
        )
      );

    return result;
  }, [
    products,
    searchText,
    selectedProductId,
    selectedCategory,
    selectedSubcategory,
    priceRange,
    minRating,
    saleOnly,
    sortBy,
  ]);

  // ── Pagination ───────────────────────────────────────────────────
  const totalPages = Math.ceil(filteredProducts.length / productsPerPage);

  const currentProducts = filteredProducts.slice(
    (currentPage - 1) * productsPerPage,
    currentPage * productsPerPage
  );

  // Reset to page 1 whenever filters change.
  useEffect(() => {
    queueMicrotask(() => {
      setCurrentPage(1);
    });
  }, [
    searchText,
    selectedProductId,
    selectedCategory,
    selectedSubcategory,
    priceRange,
    minRating,
    saleOnly,
    sortBy,
  ]);

  // ── Event handlers ───────────────────────────────────────────────
  function changeCategory(category) {
    setSelectedCategory(category);
    setSelectedSubcategory("");

    const nextParams = new URLSearchParams(searchParams);
    if (category === ALL_CATEGORIES) {
      nextParams.delete("category");
    } else {
      nextParams.set("category", category.toLowerCase());
    }
    setSearchParams(nextParams);
  }

  function clearFilters() {
    setSelectedCategory(ALL_CATEGORIES);
    setSelectedSubcategory("");
    setPriceRange("all");
    setMinRating("all");
    setSaleOnly(false);
    setSortBy("featured");
    setCurrentPage(1);

    const nextParams = new URLSearchParams(searchParams);
    nextParams.delete("category");
    setSearchParams(nextParams);
  }

  function clearSearch() {
    const nextParams = new URLSearchParams(searchParams);
    nextParams.delete("search");
    nextParams.delete("productId");
    setSearchParams(nextParams);
  }

  // ── Loading state: spinner (fix #1) ─────────────────────────────
  if (loading) {
    return (
      <main className="products-page">
        <div className="products-spinner-wrapper">
          <span className="spinner" aria-label="Loading products" />
        </div>
      </main>
    );
  }

  // ── Error state ──────────────────────────────────────────────────
  if (error) {
    return (
      <main className="products-page">
        <div className="products-message">
          <h2>Unable to load products</h2>
          <p>Please try again later.</p>
        </div>
      </main>
    );
  }

  // ── Main render ──────────────────────────────────────────────────
  return (
    <main className="products-page">
      <div className="products-container">

        {/* Collection heading */}
        <header className="shop-collection-header">
          <p className="products-eyebrow">OUR COLLECTION</p>
          <h1>Featured Products</h1>
          <p>Discover products selected specially for you.</p>
        </header>

        {/* Category buttons */}
        <div
          className="category-pills"
          role="group"
          aria-label="Product categories"
        >
          {[ALL_CATEGORIES, ...categories].map((category) => (
            <button
              type="button"
              key={category}
              className={`category-pill ${
                selectedCategory === category ? "active" : ""
              }`}
              aria-pressed={selectedCategory === category}
              onClick={() => changeCategory(category)}
            >
              {category === ALL_CATEGORIES ? "All" : category}
            </button>
          ))}
        </div>

        {/* Search results heading */}
        {searchText && (
          <div className="search-results-heading">
            <div>
              <h2>Search Results</h2>
              <p>
                Showing results for <strong>"{searchText}"</strong>
              </p>
            </div>

            <button type="button" onClick={clearSearch}>
              Clear Search ×
            </button>
          </div>
        )}

        {/* Selected product heading */}
        {selectedProductId !== null && (
          <div className="search-results-heading">
            <div>
              <h2>Selected Product</h2>
              <p>Showing the product you selected.</p>
            </div>

            <button type="button" onClick={clearSearch}>
              View All Products
            </button>
          </div>
        )}

        {/* Collection toolbar */}
        <div className="products-collection-toolbar">
          <div>
            <h2>
              {selectedSubcategory ||
                (selectedCategory === ALL_CATEGORIES
                  ? "Explore Our Collection"
                  : `${selectedCategory} Collection`)}
            </h2>

            <p>
              {filteredProducts.length}{" "}
              {filteredProducts.length === 1 ? "product" : "products"} to
              explore
            </p>
          </div>

          {/* Sorting dropdown */}
          <label className="products-sort">
            <span>Sort by:</span>

            <select
              value={sortBy}
              onChange={(event) => setSortBy(event.target.value)}
            >
              <option value="featured">Featured</option>
              <option value="priceLow">Price: Low to High</option>
              <option value="priceHigh">Price: High to Low</option>
              <option value="rating">Top Rated</option>
              <option value="name">Name: A to Z</option>
            </select>
          </label>
        </div>

        {/* Main products layout */}
        <div className="products-layout">

          {/* Filter sidebar – extracted to CategoryFilter component (fix #4) */}
          <CategoryFilter
            selectedCategory={selectedCategory}
            selectedSubcategory={selectedSubcategory}
            availableSubcategories={availableSubcategories}
            priceRange={priceRange}
            minRating={minRating}
            saleOnly={saleOnly}
            showFiltersOnMobile={showFiltersOnMobile}
            showSubcategories={showSubcategories}
            showPrice={showPrice}
            showRating={showRating}
            priceOptions={priceOptions}
            ratingOptions={ratingOptions}
            onSubcategoryChange={setSelectedSubcategory}
            onPriceChange={setPriceRange}
            onRatingChange={setMinRating}
            onSaleOnlyChange={setSaleOnly}
            onClearFilters={clearFilters}
            onToggleMobile={() =>
              setShowFiltersOnMobile((v) => !v)
            }
            onToggleSubcategories={() =>
              setShowSubcategories((v) => !v)
            }
            onTogglePrice={() => setShowPrice((v) => !v)}
            onToggleRating={() => setShowRating((v) => !v)}
            ALL_CATEGORIES={ALL_CATEGORIES}
          />

          {/* Product results */}
          <section className="products-results">
            <div className="results-toolbar">
              <span>
                Showing {currentProducts.length} of{" "}
                {filteredProducts.length} products
              </span>
            </div>

            {currentProducts.length > 0 ? (
              <div className="product-grid">
                {currentProducts.map((product) => (
                  <ProductCard key={(product._id || product.id)} product={product} />
                ))}
              </div>
            ) : (
              <div className="no-products">
                <div className="empty-bag">⌕</div>

                <h2>No products found</h2>

                <p>
                  We couldn't find products matching your search or
                  filters. Try changing your selection.
                </p>

                <button
                  type="button"
                  onClick={() => {
                    clearFilters();
                    clearSearch();
                  }}
                >
                  View All Products
                </button>
              </div>
            )}

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="products-pagination">
                <Pagination
                  currentPage={currentPage}
                  totalPages={totalPages}
                  onPageChange={setCurrentPage}
                />
              </div>
            )}
          </section>
        </div>
      </div>
    </main>
  );
}

export default Products;
