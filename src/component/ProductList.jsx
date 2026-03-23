import React from "react";
import { useDispatch } from "react-redux";
import { addToCart } from "../redux/cartSlice";

const products = [
  { id: 1, name: "laptop", price: 50000 },
  { id: 2, name: "mobile", price: 30000 },
  { id: 3, name: "Computer", price: 80000 },
  { id: 4, name: "iphone", price: 60000 },
];

const ProductList = () => {
  const dispatch = useDispatch();

  const handleAdd = (product) => {
    dispatch(addToCart(product));
  }
  return (
    <div>
      <h2>Product list</h2>
      {products.map((p) => (
        <div
          key={p.id}
          style={{
            border: "1px solid black",
            marginBottom: 10,
            padding: 10,
            borderRadius: 6,
          }}
        >
          <h3>{p.name}</h3>
          <h3>{p.price}</h3>
          <button onClick={() => handleAdd(p)}>Add to Cart</button>
        </div>
      ))}
    </div>
  );
};

export default ProductList;
