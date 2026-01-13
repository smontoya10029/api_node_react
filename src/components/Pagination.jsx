function Pagination({ page, pageSize, total, onPageChange }) {
  const totalPages = Math.ceil(total / pageSize);

  return (
    <div style={{ marginTop: "10px" }}>
      <button disabled={page === 1} onClick={() => onPageChange(page - 1)}>
        Anterior
      </button>

      <span style={{ margin: "0 10px" }}>
        Página {page} de {totalPages}
      </span>

      <button
        disabled={page === totalPages}
        onClick={() => onPageChange(page + 1)}
      >
        Siguiente
      </button>
    </div>
  );
}

export default Pagination;