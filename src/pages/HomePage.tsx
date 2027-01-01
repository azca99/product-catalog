import Title from "../components/Title";
import { Link } from "react-router-dom";

export default function HomePage() {
  return (
    <main className="home-page">
      <Title text="Welcome to Product Catalog" />
      <p>Discover, search and compare products from different categories.</p>
      <Link to="/products">Explore Products</Link>
    </main>
  );
}