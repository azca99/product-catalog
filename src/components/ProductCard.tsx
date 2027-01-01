import type { Product } from "../types/products";
import { Link } from "react-router-dom";

// Definir las propiedades
type Props = {
    product: Product;
}


// Funcion ProductCard que recibe un objeto Props con una propiedad product
// de tipo Product. Renderiza una tarjeta de product.
export default function ProductCard({ product }: Props) {
    return (
        <div className="product-card">
            <img src={product.thumbnail} alt={product.title} width={180} />
            <h3>
                <Link to={`/products/${product.id}`}>
                    {product.title}
                </Link>
            </h3>
            <p>{product.category}</p>
            <p>{product.price}</p>
        </div>
    );
}