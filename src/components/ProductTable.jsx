function ProductTable({ products }) {
  if (products.length === 0) {
    return <p>No hay productos</p>;
  }

  return (
    <table border="1" cellPadding="8">
      <thead>
        <tr>
          <th>SKU</th>
          <th>Nombre</th>
          <th>Precio</th>
          <th>Stock</th>
          <th>Activo</th>
        </tr>
      </thead>
      <tbody>
        {products.map((p) => (
          <tr key={p.id}>
            <td>{p.sku}</td>
            <td>{p.name}</td>
            <td>{p.price}</td>
            <td>{p.stock}</td>
            <td>{p.isActive ? "Sí" : "No"}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default ProductTable;