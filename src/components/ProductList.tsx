import ProductCard from "./ProductCard";
import type { Product } from "../types/products";

type Props = {
    products: Product[];
}

export default function ProductList({ products }: Props) {
    return (
        <div className="products-list">
            {products.map((product) => (
                <ProductCard key={product.id} product={product} />
            ))}
        </div>
    );
}
