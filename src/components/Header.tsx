type Props = {
  theme: "light" | "dark";
  // Función para alternar el tema
  onThemeChange: () => void;
};

export default function Header({ theme, onThemeChange }: Props) {
  return (
    <header>
      <h1>Product Catalog</h1>
      <button onClick={onThemeChange} className="theme-button">
        {theme === "light" ? "Dark Mode" : "Light Mode"}
      </button>
    </header>
  );
}