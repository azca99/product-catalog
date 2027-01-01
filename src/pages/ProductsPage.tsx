import { useEffect, useState } from "react";
import Title from "../components/Title";
import ProductList from "../components/ProductList";
import type { Product, ProductResponse } from "../types/products";

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [categories, setCategories] = useState<string[]>([]);
  const [categoriesLoading, setCategoriesLoading] = useState(true);
  const [categoriesError, setCategoriesError] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  const [search, setSearch] = useState("");

  const [sortOrder, setSortOrder] = useState("asc");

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

  // Segundo endpoint para obtener las categorías
  useEffect(() => {
  fetch("https://dummyjson.com/products/category-list")
    .then((response) => {
      if (!response.ok) {
        throw new Error("Request error");
      }
      return response.json();
    })
    .then((data: string[]) => {
      setCategories(data);
    })
    .catch(() => {
      setCategoriesError("Error fetching categories");
    })
    .finally(() => {
      setCategoriesLoading(false);
    });
}, []);

// Filtrar los productos según la categoría seleccionada y el término de búsqueda
const filteredProducts = products.filter((product) => {
  const matchesCategory = selectedCategory === "all" ||
    product.category === selectedCategory;

  const matchesSearch = product.title.toLowerCase()
    .includes(search.toLowerCase().trim());

  return matchesCategory && matchesSearch;
});

// Ordenar los productos filtrados por precio
const sortedProducts = [...filteredProducts].sort((a, b) => {
  if (sortOrder === "asc") {
    return a.price - b.price;
  }
  return b.price - a.price;
});

//Renderizado
if (loading) return <p>Loading products...</p>;
if (error) return <p>{error}</p>;

return (
  <main>
    <Title text="Products" />
    {categoriesLoading && <p>Loading categories...</p>}
    {categoriesError && <p>{categoriesError}</p>}
    
    <input
      type="text"
      placeholder="Search products..."
      value={search}
      onChange={(event) => setSearch(event.target.value)}
    />

    <select
      value={selectedCategory}
      onChange={(e) => setSelectedCategory(e.target.value)}
    >
      <option value="all">All Categories</option>

      {categories.map((category) => (
        <option key={category} value={category}>
          {category}
        </option>
      ))}
    </select>
    <select
      value={sortOrder}
      onChange={(event) => setSortOrder(event.target.value)}
    >
      <option value="asc">Price: Low to High</option>
      <option value="desc">Price: High to Low</option>
    </select>
    <p> {sortedProducts.length} products found</p>

    {sortedProducts.length === 0 ? (
      <p>No products found</p>
    ) : (
      <ProductList products={sortedProducts} />
    )}
  </main>
);
}