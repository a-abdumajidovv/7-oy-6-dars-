import ProductCard from "./components/ProductCard";

export default function App() {
  return (
    <div style={{ display: "flex", gap: 20, padding: 30 }}>

      <ProductCard
        name="iPhone 15"
        price={12500000}
        image="https://via.placeholder.com/200"
        inStock={true}
      />

      <ProductCard
        name="Samsung Galaxy S24"
        price={9800000}
        image="https://via.placeholder.com/200"
        inStock={false}
      />

      <ProductCard
        name="Xiaomi 14"
        price={7600000}
        image="https://via.placeholder.com/200"
        inStock={true}
      />

    </div>
  );
}
