import React from "react";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";

const CartPage = () => {
  const {
    cart,
    updateQuantity,
    removeFromCart,
    totalItems,
    totalPrice,
    clearCart,
  } = useContext(CartContext);

  if (!cart.length) return <p>Your cart is empty</p>;
  return (
    <div>
      <h2>Your Cart ({totalItems})</h2>
      <ul>
        {cart.map((item) => (
          <li key={item.id}>
            <img src={item.image} alt={item.name} width={80} />
            <div>{item.name}</div>
            <div>৳{item.discountPrice}</div>
            <div>
              <button
                onClick={() =>
                  updateQuantity(item.id, (item.quantity || 1) - 1)
                }
              >
                -
              </button>
              <span>{item.quantity || 1}</span>
              <button
                onClick={() =>
                  updateQuantity(item.id, (item.quantity || 1) + 1)
                }
              >
                +
              </button>
            </div>
            <button onClick={() => removeFromCart(item.id)}>Remove</button>
          </li>
        ))}
      </ul>

      <div>
        <strong>Total:</strong> ৳{totalPrice}
      </div>

      <button onClick={clearCart}>Clear Cart</button>
    </div>
  );
};

export default CartPage;
