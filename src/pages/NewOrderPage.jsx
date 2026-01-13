import { useEffect, useState } from "react";

function NewOrderPage() {
  const [products, setProducts] = useState([]);
  const [productId, setProductId] = useState("");
  const [qty, setQty] = useState(1);

  useEffect(() => {
    fetch("http://localhost:4000/api/products")
      .then(res => res.json())
      .then(data => setProducts(data.data))
      .catch(() => alert("Error cargando productos"));
  }, []);

  const handleSubmit = async () => {
    try {
      const res = await fetch("http://localhost:4000/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: [{ productId, qty }]
        })
      });

      if (res.status === 409) {
        alert("Stock insuficiente");
        return;
      }

      if (!res.ok) {
        throw new Error("Error al crear la orden");
      }

      alert("Orden creada correctamente");
      setQty(1);
      setProductId("");
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div>
      <h2>Nueva Orden</h2>

      <select
        value={productId}
        onChange={(e) => setProductId(e.target.value)}
      >
        <option value="">Seleccione un producto</option>
        {products.map((p) => (
          <option key={p.id} value={p.id}>
            {p.name} (Stock: {p.stock})
          </option>
        ))}
      </select>

      <input
        type="number"
        min="1"
        value={qty}
        onChange={(e) => setQty(Number(e.target.value))}
      />

      <button disabled={!productId} onClick={handleSubmit}>
        Crear Orden
      </button>
    </div>
  );
}

export default NewOrderPage;
