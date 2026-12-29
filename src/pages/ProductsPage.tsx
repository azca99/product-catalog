import { useEffect, useState } from "react";
import Title from "../components/Title";
import ProductList from "../components/ProductList";
import type { Product, ProductResponse } from "../types/products";

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    // Primer endpoint
    fetch("https://dummyjson.com/products?limit=0")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Request error")
          }
          return response.json();
      })
      //Guardar los productos en el estado products
      .then((data: ProductResponse) => {
        setProducts(data.products);
      })
      .catch(() => {
        setError("Error fetching products");
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  //Renderizado
  if (loading) return <p>Loading products...</p>;
  if (error) return <p>{error}</p>;

  return (
    <main>
      <Title text="Products" />
      <ProductList products={products} />
    </main>
  );
}