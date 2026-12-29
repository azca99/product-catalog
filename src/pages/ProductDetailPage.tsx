import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import Title from "../components/Title";
import type { Product } from "../types/products";

export default function ProductDetailPage() {
    const { id } = useParams();
    const [product, setProduct] = useState<Product | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        // Endpoint para obtener los detalles del producto
        fetch(`https://dummyjson.com/products/${id}`)
            .then((response) => {
                if (!response.ok) {
                    throw new Error("Request error");
                }
                return response.json();
            })
            .then((data: Product) => {
                setProduct(data);
            })
            .catch(() => {
                setError("Error fetching product details");
            })
            .finally(() => {
                setLoading(false);
            });
    }, [id]);

    if (loading) return <p>Loading product details...</p>;
    if (error) return <p>{error}</p>;
    if (!product) return <p>Product not found</p>;

    return (
        <main className="products-detail">
            <Title text={product.title} />

            <img src={product.thumbnail} alt={product.title} width={300} />

            <p>Category: {product.category}</p>
            <p>Price: {product.price}</p>
            <p>Description: {product.description}</p>

            <Link to="/products">Back to Products</Link>
        </main>
    );
}