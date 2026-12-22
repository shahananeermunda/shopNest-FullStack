/**
 * CategoryFilter – standalone filter sidebar for the Products page.
 *
 * Extracts all subcategory / price / rating / sale filter JSX that
 * previously lived inline in Products.jsx, keeping that file lean.
 *
 * Props
 * ─────
 * selectedCategory       – currently active category label
 * selectedSubcategory    – currently active subcategory name (or "")
 * availableSubcategories – [{ name }] list for the active category
 * priceRange             – current price range value key
 * minRating              – current minimum rating value key
 * saleOnly               – boolean
 * showFiltersOnMobile    – boolean controlling mobile drawer
 * showSubcategories      – boolean for subcategory accordion
 * showPrice              – boolean for price accordion
 * showRating             – boolean for rating accordion
 * priceOptions           – [{ value, label }] list
 * ratingOptions          – [{ value, label }] list
 * onSubcategoryChange(name)
 * onPriceChange(value)
 * onRatingChange(value)
 * onSaleOnlyChange(checked)
 * onClearFilters()
 * onToggleMobile()
 * onToggleSubcategories()
 * onTogglePrice()
 * onToggleRating()
 * ALL_CATEGORIES         – the sentinel string for "no category"
 */
function CategoryFilter({
  selectedCategory,
  selectedSubcategory,
  availableSubcategories,
  priceRange,
  minRating,
  saleOnly,
  showFiltersOnMobile,
  showSubcategories,
  showPrice,
  showRating,
  priceOptions,
  ratingOptions,
  onSubcategoryChange,
  onPriceChange,
  onRatingChange,
  onSaleOnlyChange,
  onClearFilters,
  onToggleMobile,
  onToggleSubcategories,
  onTogglePrice,
  onToggleRating,
  ALL_CATEGORIES,
}) {
  return (
    <aside className="product-filters">
      <div className="filter-heading">
        <h3>Filter Products</h3>

        <button type="button" onClick={onClearFilters}>
          Clear All
        </button>
      </div>

      {/* Mobile filter toggle */}
      <button
        type="button"
        className="mobile-filter-toggle"
        aria-expanded={showFiltersOnMobile}
        onClick={onToggleMobile}
      >
        {showFiltersOnMobile ? "Hide Filters −" : "Show Filters +"}
      </button>

      <div
        className={`filter-content ${
          showFiltersOnMobile ? "filter-content-open" : ""
        }`}
      >
        {/* Subcategory filter */}
        {selectedCategory !== ALL_CATEGORIES && (
          <section className="filter-group">
            <button
              type="button"
              className="filter-toggle"
              aria-expanded={showSubcategories}
              onClick={onToggleSubcategories}
            >
              <span>Subcategories</span>
              <span className="filter-toggle-icon">
                {showSubcategories ? "−" : "+"}
              </span>
            </button>

            {showSubcategories && (
              <div className="filter-options">
                <label className="filter-option">
                  <input
                    type="radio"
                    name="shop-subcategory"
                    checked={!selectedSubcategory}
                    onChange={() => onSubcategoryChange("")}
                  />
                  <span>All {selectedCategory}</span>
                </label>

                {availableSubcategories.map((sub) => (
                  <label className="filter-option" key={sub.name}>
                    <input
                      type="radio"
                      name="shop-subcategory"
                      checked={selectedSubcategory === sub.name}
                      onChange={() => onSubcategoryChange(sub.name)}
                    />
                    <span>{sub.name}</span>
                  </label>
                ))}
              </div>
            )}
          </section>
        )}

        {/* Price range filter */}
        <section className="filter-group">
          <button
            type="button"
            className="filter-toggle"
            aria-expanded={showPrice}
            onClick={onTogglePrice}
          >
            <span>Price Range</span>
            <span className="filter-toggle-icon">{showPrice ? "−" : "+"}</span>
          </button>

          {showPrice && (
            <div className="filter-options">
              {priceOptions.map((option) => (
                <label className="filter-option" key={option.value}>
                  <input
                    type="radio"
                    name="shop-price"
                    checked={priceRange === option.value}
                    onChange={() => onPriceChange(option.value)}
                  />
                  <span>{option.label}</span>
                </label>
              ))}
            </div>
          )}
        </section>

        {/* Customer rating filter */}
        <section className="filter-group">
          <button
            type="button"
            className="filter-toggle"
            aria-expanded={showRating}
            onClick={onToggleRating}
          >
            <span>Customer Rating</span>
            <span className="filter-toggle-icon">
              {showRating ? "−" : "+"}
            </span>
          </button>

          {showRating && (
            <div className="filter-options">
              {ratingOptions.map((option) => (
                <label className="filter-option" key={option.value}>
                  <input
                    type="radio"
                    name="shop-rating"
                    checked={minRating === option.value}
                    onChange={() => onRatingChange(option.value)}
                  />
                  <span>{option.label}</span>
                </label>
              ))}
            </div>
          )}
        </section>

        {/* Sale filter */}
        <section className="filter-group">
          <label className="filter-option filter-sale">
            <input
              type="checkbox"
              checked={saleOnly}
              onChange={(e) => onSaleOnlyChange(e.target.checked)}
            />
            <span>Sale items only</span>
          </label>
        </section>
      </div>
    </aside>
  );
}

export default CategoryFilter;
