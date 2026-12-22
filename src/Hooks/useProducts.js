import { useState, useEffect } from "react";
import { fetchProducts } from "../api/productsCache";

function useProducts() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;

    fetchProducts()
      .then((products) => {
        if (!cancelled) {
          setData(Array.isArray(products) ? products : []);
          setLoading(false);
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setError(
            err.response?.data?.message ||
              err.message ||
              "Failed to fetch products"
          );
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, []); // runs once; cache supplies subsequent calls

  return { data, loading, error };
}

export default useProducts;
