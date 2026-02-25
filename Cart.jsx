import React, { useContext } from "react";
import { CartContext } from "../Finpro/CartContext";

export default function Cart() {
  const { cart, removeFromCart } = useContext(CartContext);

  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <div className="cart">
      <h2>Shopping Cart</h2>

      {cart.length === 0 && <p>No items added</p>}

      {cart.map((item) => (
        <div key={item.id}>
          <p>
            {item.name} | ₹{item.price} × {item.quantity}
          </p>
          <p>Total: ₹{item.price * item.quantity}</p>

          <button onClick={() => removeFromCart(item.id)}>
            Remove
          </button>
        </div>
      ))}

      {cart.length > 0 && (
        <h3>Grand Total: ₹{totalPrice}</h3>
      )}
    </div>
  );
}