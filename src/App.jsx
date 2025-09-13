import { useState, useEffect } from "react";
import { Outlet, useLocation } from "react-router";
import Navbar from "./components/navbar";
import Footer from "./components/footer";
import Banner from "./components/banner";

function App() {
  const location = useLocation();

  const [orders, setOrders] = useState([]);
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  const totalPrice = orders.reduce((sum, item) => sum + item.price, 0);

  const hideFooter = location.pathname === "/";
  const hideBanner = location.pathname === "/";

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const res = await fetch("http://localhost:3000/products");
        const result = await res.json();
        setData(Array.isArray(result) ? result : result.products ?? []);
      } catch (error) {
        console.error("Error fetching products:", error);
        setData([]);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  return (
    <div className="container">
      <Navbar orders={orders} totalPrice={totalPrice} setOrders={setOrders} />
      {!hideBanner && <Banner products={data} loading={loading} />}
      <div className="main">
        <Outlet context={{ data, loading, setOrders }} />
      </div>
      {!hideFooter && <Footer />}
    </div>
  );
}

export default App;
