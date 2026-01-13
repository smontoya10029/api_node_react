import { useState } from "react";
import { useFetch } from "../hooks/useFetch";
import ProductTable from "../components/ProductTable";
import Pagination from "../components/Pagination";

function ProductsPage() {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");

  const { data, loading, error } = useFetch(
    `http://localhost:4000/api/products?page=${page}&pageSize=5&search=${search}`
  );

  const products = data?.data ?? [];
  const meta = data?.meta;

  return (
    <div>
      <h2>Productos</h2>

      <input
        placeholder="Buscar"
        value={search}
        onChange={(e) => {
          setSearch(e.target.value);
          setPage(1);
        }}
      />

      {loading && <p>Cargando...</p>}
      {error && <p>Error: {error}</p>}

      {!loading && products.length === 0 && (
        <p>No hay productos</p>
      )}

      {products.length > 0 && meta && (
        <>
          <ProductTable products={products} />
          <Pagination
            page={meta.page}
            pageSize={meta.pageSize}
            total={meta.total}
            onPageChange={setPage}
          />
        </>
      )}
    </div>
  );
}

export default ProductsPage;
