import { useOutletContext } from 'react-router-dom';
import ProductCard from './productCard';

const ProductSection = ({ title, products }) => {
  const { setOrders } = useOutletContext();

  return (
    <section className="product-section">
      {/* ✅ Section title styled like your image */}
      <h2 className="section-title">{title}</h2>

      <ul className="product-grid">
        {products.map((item, index) => (
          <ProductCard key={`${item.id}-${index}`} item={item} setOrders={setOrders} />
        ))}
      </ul>
    </section>
  );
};

export default ProductSection;
