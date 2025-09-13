import { useState } from "react";
import { Gamepad2, ShoppingCart, X } from "lucide-react";

const Navbar = ({ orders = [], setOrders, totalPrice = 0 }) => {
  const [open, setOpen] = useState(false);

  const removeItem = (indexToRemove) => {
    if (!setOrders) return; // failsafe
    setOrders((prevOrders) =>
      prevOrders.filter((_, index) => index !== indexToRemove)
    );
  };

  return (
    <div className="navbar">
      <div className="logo">
        <Gamepad2 className="logo-icon" />
        <span className="logo-text">GameStore</span>
      </div>

      <div className="icons">
        <a href="/">Home</a>
        <a href="/products">Products</a>
        <a href="/about">About</a>
        <a href="/contact">Contact</a>

        <div className="cart-wrapper" onClick={() => setOpen(!open)}>
          <ShoppingCart className="cart-icon" />
          {orders.length > 0 && (
            <span className="cart-count">{orders.length}</span>
          )}

          {open && (
            <div className="cart-dropdown">
              {orders.length === 0 ? (
                <p className="empty-cart">Cart is empty</p>
              ) : (
                <>
                  <ul className="cart-items">
                    {orders.map((item, index) => (
                      <li key={index} className="cart-item">
                        <img
                          src={`http://localhost:3000${item.imagesrc}`}
                          alt={item.produitname}
                        />
                        <span>{item.produitname}</span>
                        <span>{item.price} DA</span>

                        {/* Remove Button */}
                        <button
                          className="remove-btn"
                          onClick={(e) => {
                            e.stopPropagation();
                            removeItem(index);
                          }}
                        >
                          <X size={16} />
                        </button>
                      </li>
                    ))}
                  </ul>
                  <div className="cart-total">
                    <strong>Total:</strong> {totalPrice} DA
                  </div>
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Navbar;