import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import ProductsPage from "./pages/ProductsPage";
import NewOrderPage from "./pages/NewOrderPage";

function App() {
  return (
    <BrowserRouter>
      <nav style={{ padding: "10px", borderBottom: "1px solid #ccc" }}>
        <Link to="/products">Productos</Link> |{" "}
        <Link to="/orders/new">Nueva Orden</Link>
      </nav>

      <Routes>
        <Route path="/products" element={<ProductsPage />} />
        <Route path="/orders/new" element={<NewOrderPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;