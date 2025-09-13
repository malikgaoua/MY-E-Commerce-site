import { useOutletContext } from "react-router-dom";
import ProductSection from "../components/productsection";

const ProductsPage = () => {
  const { data, loading, setOrders } = useOutletContext(); // ✅ use data from App

  const games = data.filter((p) => p.category === "games");
  const accessories = data.filter((p) => p.category === "accessories");

  return (
    <div className="product-container">
      {loading ? (
        <p className="title">Loading products...</p>
      ) : (
        <>
          <ProductSection title="Most wished Videogames" products={games} setOrders={setOrders} />
          <ProductSection title="Popular Accessories" products={accessories} setOrders={setOrders} />
        </>
      )}
    </div>
  );
};

export default ProductsPage;
