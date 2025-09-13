import { useState } from "react";

const ProductCard = ({ item, setOrders }) => {
  const [imageSrc, setImageSrc] = useState(item.imagesrc);
  const [showModal, setShowModal] = useState(false);

  const addCart = () => {
    setOrders((prev) => [...prev, item]);
  };

  return (
    <>
      {/* ✅ Card */}
      <li className="cart" onClick={() => setShowModal(true)}>
        <img
          src={`http://localhost:3000${imageSrc}`}
          alt={item.produitname}
          className="img"
          onMouseEnter={() => item.hoverImage && setImageSrc(item.hoverImage)}
          onMouseLeave={() => setImageSrc(item.imagesrc)}
        />
        <p className="productname">{item.produitname}</p>
        <hr className="divider" />
        <div className="prices">
          {item.oldprice && <span className="old-price">{item.oldprice} DA</span>}
          <span className="new-price">{item.price} DA</span>
        </div>
        <button onClick={(e) => { e.stopPropagation(); addCart(); }} className="addbtn">
          Add to cart
        </button>
      </li>

      {/* ✅ Modal */}
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="close-btn" onClick={() => setShowModal(false)}>✖</button>
            <img
              src={`http://localhost:3000${item.imagesrc}`}
              alt={item.produitname}
              className="modal-img"
            />
            <h2 className="modal-title">{item.produitname}</h2>
            <p className="modal-price">{item.price} DA</p>
            <p className="modal-desc">
              {/* Later we can replace this with real game details */}
              Welcome to the **GameStore DZ** hub! This game is one of the most popular titles 
              selected by our community. Join the fight, unlock achievements, and experience 
              the ultimate gaming adventure.
            </p>
            <button onClick={addCart} className="modal-addbtn">Add to cart</button>
          </div>
        </div>
      )}
    </>
  );
};

export default ProductCard;
