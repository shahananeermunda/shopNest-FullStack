import axiosInstance from "./axiosinstance";

let cachedPromise = null;

export function fetchProducts() {
  if (!cachedPromise) {
    cachedPromise = axiosInstance
      .get("/api/products")
      .then((res) => res.data?.data ?? res.data);
  }
  return cachedPromise;
}

/** Clears the cache – useful for testing or forced refresh. */
export function clearProductsCache() {
  cachedPromise = null;
}
