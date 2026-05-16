export default function ProductCard({ name, price, image, inStock }) {
  return (
    <div style={{ border: "1px solid #ccc", padding: 16, width: 200, textAlign: "center" }}>
      <img src={image} alt={name} style={{ width: "100%" }} />
      <h3>{name}</h3>
      <p>{price} so'm</p>
      {inStock ? <p style={{ color: "green" }}>✅ Mavjud</p> : <p style={{ color: "red" }}>❌ Tugagan</p>}
    </div>
  );
}
