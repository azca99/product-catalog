import type { Product } from "../types/products";
import { Link } from "react-router-dom";

// Definir las propiedades
type Props = {
    product: Product;
}


// Funcion ProductsCard que recibe un objeto Props con una propiedad product
// de tipo Product. Renderiza una tarjeta de product.
export default function ProductsCard({ product }: Props) {
    return (
        <div className="products-card">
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