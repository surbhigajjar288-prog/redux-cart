import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { removeFromCart, clearCart } from "../redux/cartSlice";

const Cart = () => {
  const cartItems = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();

  return (
    <div>
      <button onClick={() => dispatch(clearCart())}>Clear Cart</button>
      <h4>Shopping Cart</h4>

      {cartItems.length === 0 ? (
        <p>Your cart is empty</p>
      ) : (
        cartItems.map((item) => (
          <div
            key={item.id}
            style={{
              border: "1px solid black",
              marginBottom: 10,
              padding: 10,
              borderRadius: 6,
            }}
          >
            <h3>{item.name}</h3>
            <h3>{item.price}</h3>
            <button onClick={() => dispatch(removeFromCart(item.id))}>
              Remove
            </button>
          </div>
        ))
      )}
    </div>
  );
};

export default Cart;
